// 一句話做遊戲 — LLM 關卡設計師（經典動詞版）
// POST /api/a2ui/level {sentence}
//   -> {ok:true, source:'llm'|'fallback-hash', channel:'herd'|'chain'|'deduce',
//       sentence, seed, theme:{nouns:[...]}, title, law, params:{...},
//       model?, providerAttempts, repairs, fallbackReason?, latencyMs}
// LLM 只當關卡設計師：選 channel、從句子抽主題名詞、填參數、寫標題與法則白話。
// 不發明機制——三個 channel 是原型驗證過的經典動詞（herd=Lemmings 間接指揮、
// chain=Puyo 連鎖、deduce=Minesweeper 推理，見 proactivity/unbounded-phase0）。
// 參數一律 clamp 在原型實際出現過的範圍（LEVEL_PARAMS，逐項註明出處）。
// LLM 失敗/輸出不合法/額度滿/熔斷：回 fallback-hash（原型現行 hash 填參數，
// 逐位元複刻 sentenceToProgram+deriveVariant），source 明確標示，前端必須
// 誠實顯示「這關是 hash 填的，不是 AI 設計的」，絕不冒充 AI 生成。
// 與 generate.js 的差異（刻意）：那邊失敗回錯誤（沒有可玩的東西）；這邊 hash
// 關卡本身可玩，所以失敗降級為標示清楚的 fallback，不讓玩家卡在錯誤畫面。
// 但 origin 擋（403）與句子不合法（400）照樣是錯誤，不給 fallback。
// 防濫用全重用既有管線：origin 檢查、provider chain + 免費模型白名單牆
// （configuredProviders）、D1 配額預留（reserveGenCall，與 generate 共用
// a2ui_gen_usage 池）、爆紅 50% 熔斷 aiAllowed。key 只放 CF Secret。

import {
  jsonResponse, errorResponse, readJsonBody, browserOriginBlocked, hashIpScoped,
} from '../../_lib/validate.js';
import {
  GEN_LIMITS, genEnabled, genQuotaLimits, configuredProviders,
  reserveGenCall, callProvider, extractJSON, ProviderError,
} from '../../_lib/a2ui-gen.js';
import { aiAllowed } from '../../_lib/usage.js';

/* ---------------- 參數合法範圍（原型驗證過的區間） ----------------
   出處：unbounded-phase0/index.html PROGRAMS 基準值 + deriveVariant 變體值，
   bot 親玩驗證見 qa-fun/RESULTS.md。範圍 = 原型實際出現過的值的聯集；
   原型只出現過單一值的參數（build/dig/float/bomb/timeSec/size/total）
   鎖死該值，不因為「多給一點應該沒事」就放寬未驗證區間。
   step：clamp 後吸附的步距（原型出現值的間距）。 */
export const LEVEL_PARAMS = {
  herd: {
    // total 10、timeSec 75：PROGRAMS 基準，deriveVariant 不改，鎖死。
    quota:   { min: 6,   max: 8,    step: 1,   def: 7,   note: '難度分級 6簡單/7普通/8困難，非玩家配額；前端 applyLevel 依原型 ranges 映射（cliff 校準後 4..5、turn/bomb 6..8）' },
    spawnMs: { min: 800, max: 1000, step: 100, def: 900, note: '出貓間隔 ms；derive 800/900/1000' },
    pitW:    { min: 3,   max: 4,    step: 1,   def: 4,   note: '水坑寬（格）；derive 3..4，基準 hazards 寬 4' },
    exitY:   { min: 15,  max: 16,   step: 1,   def: 16,  note: '出口平台 y；derive 15..16，基準 terrain y=16' },
    tools: {
      block: { min: 1, max: 3, step: 1, def: 2, note: '擋路次數；derive 1..3，基準 2' },
      build: { min: 2, max: 2, step: 1, def: 2, note: '搭橋次數；原型恆 2（QA：完美解需搭兩次），鎖死' },
      dig:   { min: 2, max: 2, step: 1, def: 2, note: '挖洞次數；原型恆 2，鎖死' },
      float: { min: 2, max: 2, step: 1, def: 2, note: '傘次數；原型恆 2，鎖死' },
      bomb:  { min: 1, max: 1, step: 1, def: 1, note: '屁爆次數；原型恆 1，鎖死' },
    },
    fixed: { total: 10, timeSec: 75 },
  },
  chain: {
    // derive 會產生 5，但原型 flavors 只有 4 種、抽到第 5 色 drawCan 會炸
    // （2026-12-27 builder B 發現的原型既有 bug），5 從未被驗證過，上限收 4；
    // 前端補第 5 種口味並驗證後再放寬。
    colors:       { min: 3,   max: 4,    step: 1,  def: 4,   note: '口味數；derive 3..5 但原型 flavors 僅 4 種，5 未驗證，上限 4' },
    quota:        { min: 350, max: 450, step: 50, def: 400, note: '分數配額（另需 ≥2 連鎖）；derive 350/400/450（2026-12-28 夜 live 實測 LLM 必填最大值 500，貪婪 bot 20 對勝率僅 13-15%、450 有 35%，上限收 450 不靠 prompt 自律；舊 650-1100 勝率 1.5-6.5%），吸附 50' },
    garbageEvery: { min: 5,   max: 7,    step: 1,  def: 6,   note: '每幾對掉灰罐頭；derive 5..7，基準 6' },
    fixed: { timeSec: 60 },
  },
  deduce: {
    mines: { min: 7, max: 10, step: 1, def: 10, note: '目擊者數；derive 7..10，基準 10（QA 8x8/10 推理可贏）' },
    fixed: { size: 8 },
  },
};
export const CHANNELS = Object.keys(LEVEL_PARAMS);
const MAX_CALLS = 3;          // 同 GEN_LIMITS.maxCalls，配額池假設一致
const PER_CALL_TIMEOUT_MS = 30000; // 輸出小（<500 tokens），比 spec 生成的 50s 緊
const TOTAL_DEADLINE_MS = 70000;
const SENTENCE_MAX = GEN_LIMITS.promptMax; // 80 code point，同 generate

/* ---------------- fallback-hash：逐位元複刻原型 ----------------
   sentenceToProgram（FNV-1a hash + 關鍵字選 channel）+ deriveVariant
   （hashN 填參數）。同句同關卡，朋友挑戰連結 seed 才成立。 */
export function sentenceSeed(text) {
  let h = 2166136261;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function hashN(n) {
  let t = (n ^ 0x9e3779b9) >>> 0;
  t = Math.imul(t ^ t >>> 15, 0x85ebca6b); t ^= t >>> 13; return t >>> 0;
}
const FALLBACK_LAW = {
  herd: '法則：牠們不停下來等你。你只能把有限的工具貼到對的貓身上——擋路、搭橋、挖洞、傘、屁股爆炸。',
  chain: '法則：同味四罐相連就爆，上面的掉下來再爆就是連鎖。急著爆沒分，疊太高會被自己的罐頭埋掉。',
  deduce: '法則：數字是周圍八格藏著幾個目擊者。第一下保證安全，之後全靠推理——推不出來的地方，你要下注。',
};
export function fallbackLevel(sentence, reason) {
  const seed = sentenceSeed(sentence);
  let channel;
  if (/貓|救|走|跟|隊|回家|掉/.test(sentence)) channel = 'herd';
  else if (/堆|爆|冰箱|罐頭|滿|疊|連/.test(sentence)) channel = 'chain';
  else if (/藏|找|誰|躲|秘密|目擊/.test(sentence)) channel = 'deduce';
  else channel = CHANNELS[seed % 3];
  const h = hashN(seed);
  let params;
  if (channel === 'herd') {
    params = {
      ...LEVEL_PARAMS.herd.fixed,
      quota: 6 + (h >>> 5) % 3,
      spawnMs: 800 + (h >>> 7) % 3 * 100,
      pitW: 3 + h % 2,
      exitY: 15 + (h >>> 3) % 2,
      tools: { block: 1 + (h >>> 9) % 3, build: 2, dig: 2, float: 2, bomb: 1 },
    };
  } else if (channel === 'chain') {
    params = {
      ...LEVEL_PARAMS.chain.fixed,
      colors: Math.min(4, 3 + h % 3), // 唯一偏離複刻處：原型 flavors 僅 4 種，5 會炸前端
      quota: 350 + (h >>> 3) % 3 * 50,
      garbageEvery: 5 + (h >>> 5) % 3,
    };
  } else {
    params = { ...LEVEL_PARAMS.deduce.fixed, mines: 7 + h % 4 };
  }
  return {
    ok: true, source: 'fallback-hash', channel, sentence, seed,
    theme: { nouns: [] }, // hash 不抽名詞，誠實留空，不假裝懂句子
    title: [...sentence].slice(0, 16).join(''),
    law: FALLBACK_LAW[channel],
    params, repairs: [], fallbackReason: reason || 'llm_unavailable',
  };
}

/* ---------------- LLM 輸出驗證 + clamp ----------------
   硬性不合法（channel 不在三選一、沒有一個名詞真的來自句子、標題/法則缺失）
   -> {ok:false, codes} 觸發修復輪；參數越界/缺失 -> clamp/預設並記 repairs，
   不浪費一輪。名詞「來自句子」是機械檢查：必須是句子的子字串。 */
function clampParam(spec, value, name, repairs) {
  if (spec.min === spec.max) return spec.min; // 鎖死參數：不信任 LLM 值，也不記 repair 噪音
  if (!Number.isFinite(value)) { repairs.push('default:' + name); return spec.def; }
  let v = Math.round(value / spec.step) * spec.step;
  v = Math.max(spec.min, Math.min(spec.max, v));
  if (v !== value) repairs.push(`clamp:${name}:${value}->${v}`);
  return v;
}
function cleanText(s, maxCp) {
  if (typeof s !== 'string') return '';
  return [...s.replace(/[\u0000-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim()]
    .slice(0, maxCp).join('');
}
export function validateLevelOutput(raw, sentence) {
  const codes = [], repairs = [];
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, codes: ['NOT_OBJECT'] };
  }
  const channel = raw.channel;
  if (!CHANNELS.includes(channel)) codes.push('BAD_CHANNEL');

  const rawNouns = Array.isArray(raw.nouns) ? raw.nouns
    : (raw.theme && Array.isArray(raw.theme.nouns) ? raw.theme.nouns : []);
  const nouns = [];
  for (const n of rawNouns) {
    const noun = cleanText(n, 6);
    if (!noun) continue;
    if (!sentence.includes(noun)) { repairs.push('drop-noun-not-in-sentence:' + noun); continue; }
    if (!nouns.includes(noun)) nouns.push(noun);
    if (nouns.length >= 3) break;
  }
  if (!nouns.length) codes.push('NO_NOUN_FROM_SENTENCE');

  const title = cleanText(raw.title, 16);
  if (!title) codes.push('NO_TITLE');
  const law = cleanText(raw.law, 72);
  if (!law) codes.push('NO_LAW');
  if (codes.length) return { ok: false, codes, repairs };

  const spec = LEVEL_PARAMS[channel];
  const src = (raw.params && typeof raw.params === 'object') ? raw.params : {};
  const params = { ...spec.fixed };
  for (const [name, ps] of Object.entries(spec)) {
    if (name === 'fixed' || name === 'tools') continue;
    params[name] = clampParam(ps, src[name], name, repairs);
  }
  if (spec.tools) {
    const tsrc = (src.tools && typeof src.tools === 'object') ? src.tools : {};
    params.tools = {};
    for (const [name, ps] of Object.entries(spec.tools)) {
      params.tools[name] = clampParam(ps, tsrc[name], 'tools.' + name, repairs);
    }
  }
  return { ok: true, channel, nouns, title, law, params, repairs };
}

/* ---------------- prompt：LLM 只當關卡設計師 ---------------- */
export function buildLevelPrompts(sentence) {
  const range = (ch) => Object.entries(LEVEL_PARAMS[ch])
    .filter(([k]) => k !== 'fixed' && k !== 'tools')
    .map(([k, v]) => `${k} ${v.min}..${v.max}`).join('、')
    + (LEVEL_PARAMS[ch].tools
      ? '、tools.block ' + LEVEL_PARAMS[ch].tools.block.min + '..' + LEVEL_PARAMS[ch].tools.block.max
        + '（build/dig/float/bomb 固定 2/2/2/1，不要改）' : '');
  const system = [
    '你是焗米（一隻橘白貓）的關卡設計師。玩家給一句話，你把它變成一個經典動詞遊戲的關卡設定。',
    '你不發明機制，只能三選一 channel，並填參數：',
    '- herd（小旅鼠式間接指揮）：一群小貓自己不停往危險走，玩家只能把有限工具貼到貓身上救牠們回家。句子在講一群東西自己移動、跟隨、逃跑、回家、需要被救/被帶領時選它。參數：' + range('herd') + '。quota 越高越難，spawnMs 越小出貓越快越慌，pitW 4 比 3 難。',
    '- chain（Puyo 式連鎖）：同類東西四個相連就爆，掉下來再爆是連鎖，堆太高被埋。句子在講堆積、越堆越多、爆炸、連鎖、整理爆掉時選它。參數：' + range('chain') + '。colors 越多越難湊，quota 越高越難，garbageEvery 越小搗亂越頻繁。',
    '- deduce（踩地雷式推理）：翻格子，數字是周圍八格藏幾個危險，靠推理避開。句子在講藏、躲、找誰、秘密、推理、別被發現時選它。參數：' + range('deduce') + '。mines 越多越難。',
    '參數要反映句子的情緒強度，先判斷這句是輕鬆日常、普通、還是危急誇張，再填對應端：',
    '  輕鬆日常（搬家、種菜、過馬路）→ 簡單端：herd quota 6、spawnMs 1000、pitW 3；chain colors 3、quota 350；deduce mines 7。',
    '  普通（堆積、藏東西、跟著跑）→ 中間：herd quota 7、spawnMs 900；chain colors 3..4、quota 400；deduce mines 8。',
    '  危急誇張（殭屍、一百隻、快爆了、全部衝）→ 困難端：herd quota 8、spawnMs 800、pitW 4；chain colors 4、quota 450、garbageEvery 5；deduce mines 9..10。',
    '不要預設填最大值；不同句子應該填出不同參數。',
    'nouns：從句子裡「逐字複製」1..3 個名詞（必須是句子裡真的出現的詞，不准自己發明或改寫；只要名詞，不要動詞、代詞、形容詞），遊戲畫面會用這些名詞當主題。',
    'title：≤12 字的關卡名，要用到 nouns 裡的詞，讓玩家一眼認出是他的句子。不要把整句抄進標題。',
    'law：一句白話法則（≤72 字），用 nouns 的詞講清楚這關怎麼玩、輸了會怎樣，像朋友在旁邊講，不要技術名詞。law 只能描述所選 channel 真正的機制，不准發明機制裡沒有的輸贏條件：',
    '  herd 的 law 必須是：牠們自己一直走不停、你把有限工具貼到牠們身上、救回夠多隻回家、掉進坑裡就沒了。',
    '  chain 的 law 必須是：同類四個相連就爆、掉下來再爆是連鎖、堆太高被埋住就輸。',
    '  deduce 的 law 必須是：翻格子、數字是周圍八格藏幾個危險、翻到危險就輸、翻完所有安全格才贏（不是找出全部危險）。',
    '只回一個 JSON 物件，不要 markdown、不要解釋：',
    '{"channel":"herd|chain|deduce","nouns":["..."],"title":"...","law":"...","params":{...}}',
    'params 只填所選 channel 的參數，數字必須在上面範圍內。',
  ].join('\n');
  const user = `玩家的一句話：「${sentence}」\n設計這一關，只回 JSON。`;
  return { system, user };
}

/* ---------------- 核心：provider chain + 修復輪 + 誠實 fallback ----------------
   reserve(provider) 同 generateGame 契約；測試可注入。任何失敗都回
   fallbackLevel 並帶 fallbackReason，不 throw、不冒充。 */
export async function designLevel({ env, sentence, reserve, fetchImpl, now = () => Date.now() }) {
  const t0 = now();
  const chain = configuredProviders(env);
  const providerAttempts = [];
  const done = (level) => ({ ...level, providerAttempts, latencyMs: now() - t0 });
  if (!chain.length) return done(fallbackLevel(sentence, 'no_provider_configured'));

  const { system, user: firstUser } = buildLevelPrompts(sentence);
  let user = firstUser, temperature = 0.7, attempts = 0, providerIdx = 0;

  while (attempts < MAX_CALLS && providerIdx < chain.length) {
    if (attempts > 0 && now() - t0 > TOTAL_DEADLINE_MS) {
      return done(fallbackLevel(sentence, 'deadline'));
    }
    const provider = chain[providerIdx];
    const reserved = await reserve(provider);
    if (!reserved.ok) {
      providerAttempts.push({ source: provider.source, model: provider.model, outcome: 'quota:' + reserved.reason });
      if (reserved.reason === 'provider_day' && providerIdx < chain.length - 1) {
        providerIdx++; continue; // 子額度滿換下一家，不算 call
      }
      return done(fallbackLevel(sentence, 'quota:' + reserved.reason));
    }
    attempts++;
    const callT0 = now();
    let content;
    try {
      const out = await callProvider(env, provider, system, user, {
        temperature, maxTokens: 500, timeoutMs: PER_CALL_TIMEOUT_MS, fetchImpl,
      });
      content = out.text;
    } catch (e) {
      const code = e instanceof ProviderError ? e.code : 'provider_error';
      providerAttempts.push({ source: provider.source, model: provider.model, outcome: code, ms: now() - callT0 });
      console.error('a2ui-level provider failed', provider.source, provider.model, code);
      providerIdx++; // 傳輸層失敗換下一家，同 prompt
      continue;
    }
    const extracted = extractJSON(content);
    const v = extracted ? validateLevelOutput(extracted.spec, sentence)
      : { ok: false, codes: ['NOT_JSON'] };
    if (!v.ok) {
      providerAttempts.push({
        source: provider.source, model: provider.model, outcome: 'invalid_output',
        codes: v.codes, ms: now() - callT0,
      });
      if (attempts >= MAX_CALLS) break;
      user = `玩家的一句話：「${sentence}」\n你上次的 JSON 不合格（${v.codes.join(',')}）。`
        + '記住：channel 只能 herd/chain/deduce；nouns 必須逐字複製句子裡真的出現的名詞；'
        + 'title 與 law 不能空；params 數字要在範圍內。只回修正後的完整 JSON。';
      temperature = 0.3;
      continue; // 同一家修復
    }
    providerAttempts.push({ source: provider.source, model: provider.model, outcome: 'ok', ms: now() - callT0 });
    return done({
      ok: true, source: 'llm', channel: v.channel, sentence,
      seed: sentenceSeed(sentence),
      theme: { nouns: v.nouns }, title: v.title, law: v.law, params: v.params,
      model: provider.model, provider: provider.source,
      repairs: v.repairs, attempts,
    });
  }
  return done(fallbackLevel(sentence, 'llm_invalid_output'));
}

/* ---------------- HTTP ---------------- */
export async function onRequestGet({ env }) {
  const providers = configuredProviders(env);
  return jsonResponse({
    ok: true, service: 'jumi-a2ui-level', enabled: genEnabled(env),
    channels: CHANNELS,
    configured: {
      glm: providers.some(p => p.source === 'glm'),
      gemini: providers.some(p => p.source === 'gemini'),
      'cloudflare-ai': providers.some(p => p.source === 'cloudflare-ai'),
    },
    providers,
    params: LEVEL_PARAMS,
    limits: {
      sentenceMax: SENTENCE_MAX, maxCalls: MAX_CALLS,
      quotaPerIpPerMinute: genQuotaLimits(env).perIpPerMinute,
      quotaPerIpPerDay: genQuotaLimits(env).perIpPerDay,
      quotaGlobalPerDay: genQuotaLimits(env).globalPerDay,
    },
  });
}

export async function onRequestPost({ request, env }) {
  if (browserOriginBlocked(request)) {
    return errorResponse(403, 'origin_blocked', '別站的網頁不准借焗米做遊戲，喵。');
  }
  const parsed = await readJsonBody(request, GEN_LIMITS.bodyMax);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse(400, 'invalid_body', '資料格式不對，喵。');
  }
  let sentence = typeof body.sentence === 'string' ? body.sentence : '';
  sentence = sentence.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!sentence) return errorResponse(400, 'sentence_required', '先給焗米一句話，喵。');
  if ([...sentence].length > SENTENCE_MAX) {
    return errorResponse(400, 'sentence_too_long', `一句話最多 ${SENTENCE_MAX} 字，喵。`);
  }

  // 以下任何「做不出 AI 關卡」的狀況都降級 fallback-hash（標示清楚），不回錯誤：
  // 生成被關、無 provider、無 DB（額度計不了就不燒錢）、熔斷、額度滿、LLM 壞掉。
  if (!genEnabled(env)) return jsonResponse(fallbackLevel(sentence, 'gen_disabled'));
  if (!configuredProviders(env).length) {
    return jsonResponse(fallbackLevel(sentence, 'no_provider_configured'));
  }
  if (!env.DB) return jsonResponse(fallbackLevel(sentence, 'db_not_bound'));
  if (!(await aiAllowed(env))) {
    return jsonResponse(fallbackLevel(sentence, 'usage_circuit_open'));
  }
  let ipHash;
  try {
    ipHash = await hashIpScoped(env.DB, env,
      request.headers.get('cf-connecting-ip') || '', 'a2ui-gen');
  } catch {
    return jsonResponse(fallbackLevel(sentence, 'quota_unavailable'));
  }
  const limits = genQuotaLimits(env);
  const reserve = (provider) =>
    reserveGenCall(env.DB, ipHash, provider.source, Math.floor(Date.now() / 1000), limits);
  return jsonResponse(await designLevel({ env, sentence, reserve }));
}
