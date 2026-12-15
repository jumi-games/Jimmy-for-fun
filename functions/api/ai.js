// POST /api/ai {task, input} → {ok, task, text, source}
// GET  /api/ai → 狀態（只回有沒有設定，絕不回 key）
// 降級鏈：Gemini Flash-Lite → Cloudflare Workers AI（有 binding 才）→ OpenRouter（有 key 才）→ 罐頭台詞
// 順序理由（2026-12-14 壩壩）：Workers AI 免費 10,000 Neurons/天比 OpenRouter :free 50 次/天寬裕，
// 先燒寬裕的、把稀缺的 OpenRouter 留給前兩家都掛的時候；三家全掛才罐頭，永不報錯給玩家。
// 設計與設定步驟見 repo 根目錄 API-AI.md。key 只放 CF Secret，永遠不進前端/repo。

import { AI_TASKS, AI_LIMITS, validateAiRequest, buildPrompt, sanitizeOutput, pickCanned } from '../_lib/ai.js';
import { jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked } from '../_lib/validate.js';
import { aiAllowed } from '../_lib/usage.js';

const TIMEOUT_MS = 6000;

function providers(env) {
  const list = [];
  if (env.GEMINI_API_KEY) list.push('gemini');
  if (env.AI) list.push('cloudflare-ai');
  if (env.OPENROUTER_API_KEY) list.push('openrouter');
  return list;
}

export async function onRequestGet({ env }) {
  return jsonResponse({
    ok: true,
    service: 'jumi-ai',
    configured: providers(env).length > 0,
    providers: providers(env),
    tasks: Object.keys(AI_TASKS),
    message: '喵。飯呢？',
  });
}

async function fetchWithTimeout(url, options) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function callGemini(env, system, user) {
  const model = env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
  const res = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: user }] }],
        generationConfig: { maxOutputTokens: 160, temperature: 0.9 },
      }),
    },
  );
  if (!res.ok) throw new Error('gemini_' + res.status);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || null;
}

async function callOpenRouter(env, system, user) {
  const res = await fetchWithTimeout('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: 'Bearer ' + env.OPENROUTER_API_KEY,
    },
    body: JSON.stringify({
      model: env.OPENROUTER_MODEL || 'openrouter/free',
      max_tokens: 160,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });
  if (!res.ok) throw new Error('openrouter_' + res.status);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content || null;
}

async function callCloudflareAi(env, system, user, spec) {
  // 注意：@cf/meta/llama-3.1-8b-instruct 已於 2026-05-30 停用（410/5028），
  // -fast 版仍在線。主模型掛了自動換備援，不要再寫死單一模型。
  const models = env.CF_AI_MODEL
    ? [env.CF_AI_MODEL]
    : (spec && spec.cfModels) || ['@cf/meta/llama-3.1-8b-instruct-fast', '@cf/meta/llama-3.3-70b-instruct-fp8-fast'];
  let lastErr;
  for (const model of models) {
    try {
      const out = await env.AI.run(model, {
        max_tokens: spec && spec.cfModels ? 220 : 160,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
      });
      const text = out?.response || out?.choices?.[0]?.message?.content || null;
      if (text) return text;
      lastErr = new Error('cf_ai_empty:' + model);
    } catch (e) {
      lastErr = e;
      console.error('cf-ai model failed', model, String(e?.message || e).slice(0, 200));
    }
  }
  throw lastErr || new Error('cf_ai_failed');
}

// 額度保護：D1 ai_usage 計數。DB 沒綁/表沒建 → 不擋（但全域額度靠 provider 自己爆了降級）。
// 回 true = 可以打 provider；false = 超額，直接罐頭。
async function checkAndRecordUsage(env, ipHash) {
  if (!env.DB) return true; // 無 DB 只能靠 provider 額度（線上 DB 已綁）
  const now = Math.floor(Date.now() / 1000);
  const dayStart = now - (now % 86400);
  try {
    await env.DB.prepare(
      'CREATE TABLE IF NOT EXISTS ai_usage (ip_hash TEXT NOT NULL, created_at INTEGER NOT NULL)'
    ).run();
    // 原子檢查+記錄（資安審查 2026-12-15）：舊版先查後寫，平行請求全過檢查
    // 可繞過每分/每日/全域額度燒成本。單一 INSERT...SELECT WHERE 讓 D1 串行判定。
    const ins = await env.DB.prepare(
      `INSERT INTO ai_usage (ip_hash, created_at) SELECT ?, ?
       WHERE (SELECT COUNT(*) FROM ai_usage WHERE ip_hash = ? AND created_at > ?) < ?
         AND (SELECT COUNT(*) FROM ai_usage WHERE ip_hash = ? AND created_at >= ?) < ?
         AND (SELECT COUNT(*) FROM ai_usage WHERE created_at >= ?) < ?`
    ).bind(ipHash, now,
      ipHash, now - 60, AI_LIMITS.perIpPerMinute,
      ipHash, dayStart, AI_LIMITS.perIpPerDay,
      dayStart, AI_LIMITS.globalPerDay).run();
    if (!ins.meta || ins.meta.changes !== 1) return false;
    // 順手清舊資料（約 1/50 機率觸發，不每筆都刪）
    if (now % 50 === 0) {
      await env.DB.prepare('DELETE FROM ai_usage WHERE created_at < ?')
        .bind(dayStart - 86400).run();
    }
    return true;
  } catch {
    return false; // 計數壞了改 fail-closed 降級罐頭：玩家照玩，成本不失控（資安審查 2026-12-15）
  }
}

export async function onRequestPost({ request, env }) {
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准借別人的額度，喵。');
  const parsed = await readJsonBody(request, 8192);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  const v = validateAiRequest(body);
  if (!v.ok) return errorResponse(400, v.error, v.message);

  const canned = () =>
    jsonResponse({ ok: true, task: v.task, text: pickCanned(v.task, v.input), source: 'canned' });

  const chain = providers(env);
  if (chain.length === 0) return canned();
  // 爆紅熔斷 50%：用量過半 AI 讓路降級罐頭（usage.js 閘門接線，資安審查 2026-12-15）
  if (!(await aiAllowed(env))) return canned();

  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  if (!(await checkAndRecordUsage(env, ipHash))) return canned();

  const { system, user } = buildPrompt(v.task, v.input);
  const callers = { gemini: callGemini, openrouter: callOpenRouter, 'cloudflare-ai': callCloudflareAi };
  for (const name of chain) {
    try {
      const text = sanitizeOutput(await callers[name](env, system, user, v.spec), v.spec.maxOutput);
      if (text) return jsonResponse({ ok: true, task: v.task, text, source: name });
    } catch (e) {
      // 下一家；全部失敗就罐頭，永遠不報錯給玩家。log 留證據方便查（不含 key）。
      console.error('ai provider failed', name, String(e?.message || e).slice(0, 200));
    }
  }
  return canned();
}
