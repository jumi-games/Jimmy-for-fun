// A2UI 真 LLM 生成 — Phase 2b
// POST /api/a2ui/generate {prompt, inputMode?, durationSec?, difficulty?, author?}
//   -> {ok, spec, a2ui, source, model, attempts, providerAttempts, repairs,
//       gate, publishable, degraded, latencyMs}
//   spec 是唯一完整規格；a2ui 是宣告式 surface 骨架，JumiGameStage 的
//   spec 為引用 {"$ref":"#/spec"}（指回頂層 spec，不內嵌第二份，防 body
//   過大經 proxy 截斷；契約見 _lib/a2ui-gen.js slimA2UIMessage）。
//   provider 鏈：GLM (env.ZAI_API_KEY) -> Gemini (env.GEMINI_API_KEY)
//                -> Workers AI (env.AI)，哪個有就用哪個，回應誠實標 source/model。
//   全部失敗回誠實錯誤（429/502/503/504），絕不拿模板/mock 冒充生成。
// GET  /api/a2ui/generate -> 狀態（只回有沒有設定與型號，絕不回 key）
// 防濫用：origin 檢查、prompt <=80 字、D1 獨立額度 a2ui_gen_usage（以 LLM call 計、
// 預留先行、fail-closed，見 _lib/a2ui-gen.js）、爆紅 50% 熔斷 aiAllowed。
// key 只放 CF Secret，永遠不進前端/repo。

import {
  jsonResponse, errorResponse, readJsonBody, browserOriginBlocked, hashIpScoped,
} from '../../_lib/validate.js';
import {
  GEN_LIMITS, genEnabled, genQuotaLimits, configuredProviders,
  validateGenRequest, reserveGenCall, generateGame,
} from '../../_lib/a2ui-gen.js';
import { aiAllowed } from '../../_lib/usage.js';

export async function onRequestGet({ env }) {
  const providers = configuredProviders(env);
  return jsonResponse({
    ok: true,
    service: 'jumi-a2ui-gen',
    enabled: genEnabled(env),
    configured: {
      glm: providers.some(p => p.source === 'glm'),
      gemini: providers.some(p => p.source === 'gemini'),
      'cloudflare-ai': providers.some(p => p.source === 'cloudflare-ai'),
    },
    providers,
    catalog: 'jumi-game/v1',
    limits: {
      promptMax: GEN_LIMITS.promptMax,
      maxCalls: GEN_LIMITS.maxCalls,
      quotaPerIpPerMinute: genQuotaLimits(env).perIpPerMinute,
      quotaPerIpPerDay: genQuotaLimits(env).perIpPerDay,
      quotaGlobalPerDay: genQuotaLimits(env).globalPerDay,
    },
  });
}

export async function onRequestPost({ request, env }) {
  if (browserOriginBlocked(request)) {
    return errorResponse(403, 'origin_blocked', '別站的網頁不准借焗米的 LLM 額度，喵。');
  }
  if (!genEnabled(env)) {
    return errorResponse(503, 'gen_disabled', '生成器被焗米暫時關掉了，先玩模板試玩，喵。');
  }
  const parsed = await readJsonBody(request, GEN_LIMITS.bodyMax);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const req = validateGenRequest(parsed.body);
  if (!req.ok) return errorResponse(400, req.error, req.message);

  if (!configuredProviders(env).length) {
    return errorResponse(503, 'no_provider_configured',
      '生成器還沒接上 LLM（沒有可用的 provider），先玩模板試玩，喵。');
  }
  // fail-closed：無 DB 就不打 LLM（額度計不了就不燒錢）
  if (!env.DB) {
    return errorResponse(503, 'db_not_bound', '額度計數還沒開張，焗米不敢亂打 LLM，晚點再來，喵。');
  }
  // 爆紅熔斷 50%：用量過半 AI 讓路（同 api/ai.js）
  if (!(await aiAllowed(env))) {
    return errorResponse(503, 'usage_circuit_open', '站上太忙了，生成先讓路，晚點再試，喵。');
  }

  let ipHash;
  try {
    ipHash = await hashIpScoped(env.DB, env,
      request.headers.get('cf-connecting-ip') || '', 'a2ui-gen');
  } catch {
    return errorResponse(503, 'quota_unavailable', '額度計數壞了，焗米不敢亂打 LLM，晚點再試，喵。');
  }
  const limits = genQuotaLimits(env);
  const reserve = (provider) =>
    reserveGenCall(env.DB, ipHash, provider.source, Math.floor(Date.now() / 1000), limits);

  const result = await generateGame({ env, req, reserve });
  if (!result.ok) {
    return jsonResponse({
      ok: false, error: result.error, message: result.message,
      attempts: result.attempts, providerAttempts: result.providerAttempts,
      ...(result.repairs && result.repairs.length ? { repairs: result.repairs } : {}),
      latencyMs: result.latencyMs,
    }, result.status, result.status === 429 ? { 'retry-after': '60' } : {});
  }
  return jsonResponse(result);
}
