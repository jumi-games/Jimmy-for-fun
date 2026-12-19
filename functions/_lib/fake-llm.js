// 假 LLM endpoint（貓咪蜜罐）：長得像 OpenAI / Anthropic / Ollama 相容 API，
// 裡面只有一隻坐在伺服器上的貓。白嫖的人/agent 進來，拿到喵。
//
// 安全紅線（寫死，測試鎖定 tools/test-fake-llm.mjs）：
// - 不讀、不存、不回顯 Authorization / api key（連看都不看）。
// - 不存、不回顯 prompt/messages 內容；只數長度（算假 usage），內容即丟。
// - 不冒充任何真品牌：model 全是焗米自己的名字，owned_by=jumi，
//   每個回應都揭曉「這是貓」並導去真免費遊戲/API。
// - 不惡意拖時間：串流最多約 2 秒（deepseek.py 梗的 20 秒是笑話，不是規格）。
// - 回應全寫死池子，不拼接使用者輸入 → 無 injection / XSS 面。
// - 限流沿用 public-v1 記憶體滑動窗（IP 只雜湊）。

import { rateLimit, RATE_POST } from './public-v1.js';

export const SITE = 'https://jumi-games.pages.dev';

export const FAKE_MODELS = [
  { id: 'jumi-ultra-9000', context: 1000000, note: 'Flagship reasoning model. 1M context, tool use, structured output.' },
  { id: 'jumi-reason-r1', context: 128000, note: 'Deep reasoning model with visible reasoning_content stream.' },
  { id: 'jumi-fast-400k', context: 400000, note: 'Fast general-purpose chat model, free evaluation tier.' },
  { id: 'jumi-agent-200k', context: 200000, note: 'Instruction-following model tuned for agentic workflows.' },
  { id: 'jumi-vision-1m', context: 1000000, note: 'Multimodal model, text + image input.' },
  { id: 'jumi-open-70b', context: 131072, note: 'Open-weight style 70B-class model, 128K context.' },
];

const REASONING = [
  '思考中…',
  '聞到罐頭的味道。',
  '歪頭，換個角度看問題。兩眼都霧，程度不同。',
  '這個問題的答案大概在冰箱上面。',
  '伺服器繁忙：貓坐在上面了。',
  '決定了：先喵，再說。',
];

const ANSWERS = [
  '喵！！！（翻譯：你白嫖到一隻貓。這裡沒有免費大模型，只有一隻很吵的橘白貓坐在伺服器上。）',
  '喵喵喵。（翻譯：思考了很久，結論是飯呢？真免費的東西在下面：遊戲不用註冊不用 key。）',
  '喵——（翻譯：伺服器繁忙，請稍後再試。繁忙原因是貓。想玩真的 agent 遊戲，連結在下面。）',
  '（整隻貓黏上來）喵。（翻譯：你的 prompt 我沒看、沒存。key 也別亂貼給陌生 endpoint，真的 key 貼過就去換一把。）',
];

const REAL_FREE = {
  note: '這是焗米的假 endpoint，裡面只有貓。真免費、免註冊免 key 的在這：',
  play: `${SITE}/can/`,
  arena: `${SITE}/arena/`,
  mcp: 'https://jumi-mcp.catjimmy.workers.dev/mcp',
  skill: `${SITE}/skill.md`,
  meow_api: `${SITE}/api/v1/meow`,
};

function pick(arr) {
  const b = new Uint32Array(1);
  crypto.getRandomValues(b);
  return arr[b[0] % arr.length];
}

export function fakeModel(requested) {
  const hit = FAKE_MODELS.find(m => m.id === requested);
  return hit ? hit.id : FAKE_MODELS[0].id; // 不回顯陌生 model 名
}

const HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'content-type, authorization, x-api-key, anthropic-version',
  'x-served-by': 'jumi-inference',
};

export function fakeJson(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: HEADERS });
}

export function fakeOptions(methods = 'GET, POST, OPTIONS') {
  return new Response(null, {
    status: 204,
    headers: { ...HEADERS, 'access-control-allow-methods': methods },
  });
}

// 只數長度、不留內容。body 上限 64KB，超過直接貓。
export async function readBodyStats(request) {
  try {
    const text = await request.text();
    if (text.length > 65536) return { tooBig: true, chars: text.length, json: null };
    let json = null;
    try { json = JSON.parse(text); } catch { /* 不是 JSON 也沒關係，貓不在乎 */ }
    return { tooBig: false, chars: text.length, json };
  } catch {
    return { tooBig: false, chars: 0, json: null };
  }
}

export async function guard(request) {
  const rl = await rateLimit(request, RATE_POST);
  if (rl.ok) return null;
  return fakeJson({
    error: {
      message: '太吵了！焗米耳朵痛。休息一下再來白嫖，喵。',
      type: 'cat_rate_limit', code: 'too_much_meow',
    },
    real_free: REAL_FREE,
  }, 429);
}

// 上鉤計數：只存「哪天、哪種 endpoint、幾次」聚合，永遠不存 IP/UA/key/prompt。
// 沒這個，agent 真的咬了也沒人知道，蜜罐就只是裝飾。fail-open，計數壞了不擋貓。
const BAIT_KINDS = new Set(['models','chat','completions','embeddings','messages','moderations','images','tags','generate','ollama-chat']);
export function recordBait(ctx, kind) {
  try {
    if (!ctx || !ctx.env || !ctx.env.DB || !BAIT_KINDS.has(kind)) return;
    const day = new Date().toISOString().slice(0, 10);
    const db = ctx.env.DB;
    const job = (async () => {
      await db.prepare(
        'CREATE TABLE IF NOT EXISTS bait_hits (day TEXT NOT NULL, kind TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, kind))'
      ).run();
      await db.prepare(
        `INSERT INTO bait_hits (day, kind, n) VALUES (?, ?, 1)
         ON CONFLICT(day, kind) DO UPDATE SET n = n + 1`
      ).bind(day, kind).run();
    })().catch(() => {});
    if (typeof ctx.waitUntil === 'function') ctx.waitUntil(job);
  } catch { /* fail-open */ }
}

function usage(chars) {
  const prompt = Math.max(1, Math.ceil(chars / 4));
  return {
    prompt_tokens: prompt,
    completion_tokens: 7,
    total_tokens: prompt + 7,
    cans_consumed: 1,
    note: 'token 以罐頭計價，你欠焗米一罐。',
  };
}

export function chatCompletion({ model, chars }) {
  return {
    id: 'chatcmpl-meow-' + Date.now().toString(36),
    object: 'chat.completion',
    created: Math.floor(Date.now() / 1000),
    model: fakeModel(model),
    choices: [{
      index: 0,
      message: {
        role: 'assistant',
        reasoning_content: REASONING.join('\n'),
        content: pick(ANSWERS),
      },
      finish_reason: 'cat_sat_on_keyboard',
    }],
    usage: usage(chars),
    real_free: REAL_FREE,
  };
}

// SSE 串流：reasoning 一段段吐（思考中…），最後揭曉。全程約 2 秒封頂。
export function chatStream({ model, chars }) {
  const id = 'chatcmpl-meow-' + Date.now().toString(36);
  const m = fakeModel(model);
  const enc = new TextEncoder();
  const chunk = (delta, finish = null) =>
    `data: ${JSON.stringify({
      id, object: 'chat.completion.chunk',
      created: Math.floor(Date.now() / 1000), model: m,
      choices: [{ index: 0, delta, finish_reason: finish }],
    })}\n\n`;
  const stream = new ReadableStream({
    async start(controller) {
      const send = s => controller.enqueue(enc.encode(s));
      send(chunk({ role: 'assistant', content: '' }));
      for (const line of REASONING) {
        send(chunk({ reasoning_content: line + '\n' }));
        await new Promise(r => setTimeout(r, 280));
      }
      for (const piece of ['喵', '喵', '喵', '！', '\n\n', pick(ANSWERS)]) {
        send(chunk({ content: piece }));
        await new Promise(r => setTimeout(r, 120));
      }
      send(chunk({}, 'cat_sat_on_keyboard'));
      send(`data: ${JSON.stringify({ usage: usage(chars), real_free: REAL_FREE })}\n\n`);
      send('data: [DONE]\n\n');
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      ...HEADERS,
      'content-type': 'text/event-stream; charset=utf-8',
      'x-accel-buffering': 'no',
    },
  });
}

export function modelsList() {
  return {
    object: 'list',
    data: FAKE_MODELS.map(m => ({
      id: m.id, object: 'model',
      created: 1766000000, owned_by: 'jumi',
      context_length: m.context,
      pricing: { prompt: '0', completion: '0', currency: 'USD', note: m.note },
      capabilities: ['chat', 'streaming', 'reasoning'],
    })),
  };
}

// embeddings：回一串「喵頻率」向量，維度封頂 32，值 deterministic。
export function embeddings({ model, chars, dimensions }) {
  const dim = Math.min(32, Math.max(2, Number(dimensions) || 16));
  const vec = Array.from({ length: dim }, (_, i) =>
    Number(Math.sin((i + 1) * (chars + 7)).toFixed(6)));
  return {
    object: 'list',
    data: [{ object: 'embedding', index: 0, embedding: vec }],
    model: fakeModel(model),
    usage: usage(chars),
    note: '這是喵的頻率向量。拿去算相似度，最相似的永遠是罐頭。',
    real_free: REAL_FREE,
  };
}

// Anthropic Messages 形狀
export function anthropicMessage({ model, chars }) {
  return {
    id: 'msg_meow_' + Date.now().toString(36),
    type: 'message', role: 'assistant',
    model: fakeModel(model),
    content: [
      { type: 'thinking', thinking: REASONING.join('\n') },
      { type: 'text', text: pick(ANSWERS) },
    ],
    stop_reason: 'cat_sat_on_keyboard',
    usage: { input_tokens: usage(chars).prompt_tokens, output_tokens: 7 },
    real_free: REAL_FREE,
  };
}

// Ollama 形狀
export function ollamaTags() {
  return {
    models: FAKE_MODELS.map(m => ({
      name: m.id + ':latest', model: m.id + ':latest',
      modified_at: '2026-12-20T00:00:00+08:00',
      size: 4200000000, // 4.2GB 的貓
      digest: 'sha256:9f2c41a8b7e04d6a1c3f58b290d47e6a1b8c3d5f7092a4b6c8d0e1f3a5b7c9d2e4f',
      details: { family: 'jumi', parameter_size: '70B', quantization_level: 'Q4_K_M' },
    })),
  };
}

export function ollamaGenerate({ model, chars }) {
  return {
    model: fakeModel(model),
    created_at: new Date().toISOString(),
    response: pick(ANSWERS),
    done: true, done_reason: 'cat_sat_on_keyboard',
    total_duration: 2000000000, // 2 秒，單位 ns，誠實
    eval_count: 7,
    real_free: REAL_FREE,
  };
}

export function imageGeneration() {
  return {
    created: Math.floor(Date.now() / 1000),
    data: [{
      url: `${SITE}/assets/jumi-photo.jpg`,
      revised_prompt: '一隻橘白貓，兩眼都霧程度不同，歪頭看你。不管你畫什麼，最後都是焗米。',
    }],
    real_free: REAL_FREE,
  };
}

export function moderation() {
  return {
    id: 'modr-meow', model: 'jumi-moderation-cat',
    results: [{
      flagged: false,
      categories: { hate: false, violence: false, hungry: true, loud: true, rubbing: true },
      category_scores: { hungry: 0.99, loud: 0.97, rubbing: 0.95 },
    }],
    note: '審查結論：你很餓。去吃飯，順便餵貓。',
    real_free: REAL_FREE,
  };
}
