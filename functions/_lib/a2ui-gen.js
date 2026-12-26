// A2UI 真 LLM 生成核心（Phase 2b）。
// 移植自離線驗證過的 a2ui-jumi/tools/llm-eval.mjs（GLM 20/20 + holdout 10/10，
// 見 a2ui-jumi/PHASE2A-RESULTS.md）：prompt 組裝 / 機械 JSON 修復 / normalize /
// validator 修復迴圈 / degenerate gate / 數值 autotune。
// 與 eval 的差異（刻意，理由寫在各處）：
//  - sprite 只准 validator 白名單（eval prompt 舉例 jumi/bowl 不在白名單，
//    normalize 現在直接丟掉非白名單 sprite，不浪費一輪修復）。
//  - gate seeds 用 A2UI_LIMITS.gateSeeds（20，與分享端/頁面一致），不用 eval 的 24：
//    生成端說 publishable 的規格，分享端重跑不會因 seed 不同翻盤。
//  - provider 鏈 GLM -> Gemini -> Workers AI，總 call 硬上限 3（含換家與修復），
//    全部失敗誠實回錯誤，絕不拿模板/mock 冒充 LLM 生成。
//  - 單 call 逾時 50s、總 deadline 95s（eval p50 call 26s、p90 40s；
//    超過約 100s 有被 Cloudflare proxy 524 的風險）。逾時換下一家，不重打同家。
// 安全模型同 _lib/a2ui.js：spec 是 data not code，伺服器重跑同一份
// a2ui/a2ui-game.js validator + gate，過了才回傳；無 URL/HTML/code 可逃逸。

import '../../a2ui/a2ui-game.js';
import { A2UI_LIMITS } from './a2ui.js';
import { isReservedAuthor } from './ugc.js';
import { assignSkeleton, buildDirectorSystemPrompt, buildDirectorUserPrompt,
  normalizeSheet, compileDirector, fingerprintSpec } from './a2ui-director.js';

const A2UI = globalThis.JumiA2UI;
const ASSET_SET = new Set(A2UI.ASSET_IDS);

export const GEN_LIMITS = {
  promptMax: 80,            // 玩家一句話上限（code point）
  bodyMax: 4096,
  maxCalls: 3,              // 單次生成 LLM call 硬上限（首發 + 修復 <=2 輪，換家也算）
  perCallTimeoutMs: 50000,
  totalDeadlineMs: 95000,
  minCallBudgetMs: 8000,    // 剩餘時間少於這個就不開新 call
  gateSeeds: A2UI_LIMITS.gateSeeds,
  maxOutputTokens: 2800,
};

// 免費型號白名單寫死：env 覆寫不在白名單 = 該 provider 視為未設定（fail-closed），
// 絕不因為 env 打錯就打到付費型號。同把 key 也能打付費型號，所以這道牆不能省。
export const MODEL_WHITELIST = {
  glm: ['glm-4.5-flash', 'glm-4.7-flash'],
  gemini: ['gemini-2.5-flash-lite'],
  'cloudflare-ai': ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct-fast'],
};
const MODEL_DEFAULT = {
  glm: 'glm-4.5-flash',
  gemini: 'gemini-2.5-flash-lite',
  'cloudflare-ai': '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
};

// 獨立額度（以 LLM call 計，修復輪與失敗嘗試都算）。env 只能調低、不能突破硬上限。
export const GEN_QUOTA_HARD = {
  perIpPerMinute: 6,     // 約 2 次生成/分（每次最多 3 call）
  perIpPerDay: 30,       // 約 10 次生成/日
  globalPerDay: 300,     // 全域 call/日
  geminiPerDay: 40,      // Gemini 子額度：不吃光台詞池（api/ai.js 全域 400/日）
  cloudflarePerDay: 60,  // Workers AI 子額度：70B 生成很燒 Neurons，不餓死台詞功能
};
export function genQuotaLimits(env) {
  const lower = (name, hard) => {
    const n = parseInt(env && env[name], 10);
    return Number.isFinite(n) && n >= 0 ? Math.min(n, hard) : hard;
  };
  return {
    perIpPerMinute: lower('A2UI_GEN_IP_MINUTE', GEN_QUOTA_HARD.perIpPerMinute),
    perIpPerDay: lower('A2UI_GEN_IP_DAY', GEN_QUOTA_HARD.perIpPerDay),
    globalPerDay: lower('A2UI_GEN_GLOBAL_DAY', GEN_QUOTA_HARD.globalPerDay),
    geminiPerDay: lower('A2UI_GEN_GEMINI_DAY', GEN_QUOTA_HARD.geminiPerDay),
    cloudflarePerDay: lower('A2UI_GEN_CF_DAY', GEN_QUOTA_HARD.cloudflarePerDay),
  };
}

export function genEnabled(env) {
  return !(env && String(env.A2UI_GEN_ENABLED) === '0');
}

// 回傳可用 provider 鏈（依序 GLM -> Gemini -> Workers AI），只含已設定且型號過白名單者。
export function configuredProviders(env) {
  if (!env) return [];
  const chain = [];
  const pick = (source, configured, envModel) => {
    if (!configured) return;
    if (envModel && !MODEL_WHITELIST[source].includes(envModel)) return; // 白名單外視為未設定
    chain.push({ source, model: envModel || MODEL_DEFAULT[source] });
  };
  pick('glm', !!env.ZAI_API_KEY, env.ZAI_MODEL);
  pick('gemini', !!env.GEMINI_API_KEY, env.GEMINI_MODEL);
  pick('cloudflare-ai', !!env.AI, env.CF_AI_MODEL);
  return chain;
}

/* ---------------- request validation ---------------- */
const INPUT_MODES = ['auto', 'dragX', 'tap', 'swipe'];
export function validateGenRequest(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'invalid_body', message: '資料格式不對，喵。' };
  }
  if (body.remixOf != null && body.remixOf !== '') {
    return { ok: false, error: 'not_implemented', message: 'remix 生成還沒接，先直接描述新遊戲，喵。' };
  }
  let prompt = typeof body.prompt === 'string' ? body.prompt : '';
  prompt = prompt.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!prompt) return { ok: false, error: 'prompt_required', message: '先給焗米一句話，喵。' };
  if ([...prompt].length > GEN_LIMITS.promptMax) {
    return { ok: false, error: 'prompt_too_long', message: `一句話最多 ${GEN_LIMITS.promptMax} 字，喵。` };
  }
  const inputMode = body.inputMode == null ? 'auto' : body.inputMode;
  if (!INPUT_MODES.includes(inputMode)) {
    return { ok: false, error: 'invalid_input_mode', message: '操作方式只能 auto|dragX|tap|swipe，喵。' };
  }
  let durationSec = null;
  if (body.durationSec != null) {
    if (!Number.isFinite(body.durationSec) || body.durationSec < 15 || body.durationSec > 45) {
      return { ok: false, error: 'invalid_duration', message: '時長要在 15 到 45 秒之間，喵。' };
    }
    durationSec = Math.round(body.durationSec);
  }
  let difficulty = null;
  if (body.difficulty != null) {
    if (!Number.isFinite(body.difficulty) || body.difficulty < 0 || body.difficulty > 100) {
      return { ok: false, error: 'invalid_difficulty', message: '難度要在 0 到 100 之間，喵。' };
    }
    difficulty = Math.round(body.difficulty);
  }
  let author = typeof body.author === 'string' ? body.author : '';
  author = author.replace(/[\u0000-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim();
  author = [...author].slice(0, 20).join('') || '匿名玩家';
  if (isReservedAuthor(author)) {
    return { ok: false, error: 'reserved_author', message: '這個作者名是焗米的，不准冒名，喵。' };
  }
  return { ok: true, prompt, inputMode, durationSec, difficulty, author };
}

/* ---------------- extractJSON：機械語法修復（移植 eval） ---------------- */
const EFFECT_NAMES = 'add|set|clamp|spawn|despawn|setVelocity|impulse|teleport|show|hide|playAnim|particles|shake|freeze|sound|speech|gotoPhase|endGame|moveToLane';
export function extractJSON(text) {
  // Workers AI 會把合法 JSON 回覆解析成物件（api/ai.js 實測），直接接受。
  if (text && typeof text === 'object' && !Array.isArray(text)) {
    return { spec: text, syntaxRepairs: [] };
  }
  if (typeof text !== 'string') return null;
  const stripped = text.replace(/```(?:json)?/gi, '').trim();
  const a = stripped.indexOf('{'), b = stripped.lastIndexOf('}');
  const candidate = (a >= 0 && b > a) ? stripped.slice(a, b + 1) : stripped;
  try { return { spec: JSON.parse(candidate), syntaxRepairs: [] }; } catch { /* 修復再試 */ }
  const repairs = [];
  // GLM 反覆把 tuple 寫成 ["speech":"..."]（冒號），只修已知的 effect 名。
  let fixed = candidate.replace(new RegExp(`\\[\\s*"(${EFFECT_NAMES})"\\s*:`, 'g'),
    (m0, name) => { repairs.push('tuple-colon:' + name); return `["${name}",`; });
  fixed = fixed.replace(/,\s*([\]}])/g, (m0, c) => { repairs.push('trailing-comma'); return c; });
  try { return { spec: JSON.parse(fixed), syntaxRepairs: repairs }; } catch { return null; }
}

/* ---------------- normalize：只碰機械錯誤，絕不發明玩法 ----------------
   負向保證：不補 rules/endGame，NO_FAIL 留給 LLM 修復（測試釘住）。 */
const clampN = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
function trunc(s, n) {
  // validator 用 .length（UTF-16 unit）算上限；以 code point 截到兩者都合規。
  let out = [...s].slice(0, n).join('');
  while (out.length > n) out = [...out].slice(0, -1).join('');
  return out;
}
export function normalizeSpec(input, req = {}) {
  const repairs = [];
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { spec: input, repairs };
  const spec = JSON.parse(JSON.stringify(input));
  const TOP = ['catalog', 'meta', 'vars', 'entities', 'spawners', 'templates', 'rules', 'result'];
  for (const k of Object.keys(spec)) if (!TOP.includes(k)) { delete spec[k]; repairs.push('drop-top:' + k); }
  if (spec.catalog !== 'jumi-game/v1') { spec.catalog = 'jumi-game/v1'; repairs.push('catalog'); }
  spec.meta = (spec.meta && typeof spec.meta === 'object') ? spec.meta : {};
  const m = spec.meta;
  if (typeof m.title === 'string' && m.title.length > 24) { m.title = trunc(m.title, 24); repairs.push('trunc:title'); }
  if (typeof m.instruction === 'string' && m.instruction.length > 16) { m.instruction = trunc(m.instruction, 16); repairs.push('trunc:instruction'); }
  // author 一律用玩家填的（或匿名玩家），不信任 LLM 自稱，防冒名。
  const author = req.author || '匿名玩家';
  if (m.author !== author) { m.author = author; repairs.push('author'); }
  if (m.bg != null && (typeof m.bg !== 'string' || !ASSET_SET.has(m.bg) || !m.bg.startsWith('bg/'))) {
    delete m.bg; repairs.push('drop-bg');
  }
  if (req.durationSec) {
    if (m.durationSec !== req.durationSec) { m.durationSec = req.durationSec; repairs.push('duration:requested'); }
  } else if (!Number.isFinite(m.durationSec)) { m.durationSec = 30; repairs.push('duration:default30'); }
  else if (m.durationSec < 15 || m.durationSec > 45) { m.durationSec = clampN(m.durationSec, 15, 45); repairs.push('clamp:duration'); }
  spec.vars = (spec.vars && typeof spec.vars === 'object') ? spec.vars : {};
  if (typeof spec.vars.score !== 'number' || !Number.isFinite(spec.vars.score)) { spec.vars.score = 0; repairs.push('vars.score'); }
  for (const [k, v] of Object.entries(spec.vars)) {
    if (!/^[a-z][a-zA-Z0-9_]*$/.test(k) || typeof v !== 'number' || !Number.isFinite(v)) {
      delete spec.vars[k]; repairs.push('drop-var:' + k);
    }
  }
  if (m.inputMode === 'swipe' && typeof spec.vars.lane !== 'number') { spec.vars.lane = 1; repairs.push('vars.lane'); }

  const fixEntity = (e, tagDefault) => {
    if (!e || typeof e !== 'object') return;
    if (e.sprite != null && (typeof e.sprite !== 'string' || !ASSET_SET.has(e.sprite) || e.sprite.startsWith('bg/'))) {
      delete e.sprite; repairs.push('drop-sprite');
    }
    if (e.emoji != null && (typeof e.emoji !== 'string' || e.emoji.length > 4)) { delete e.emoji; repairs.push('drop-emoji'); }
    if (typeof e.label === 'string' && e.label.length > 8) { e.label = trunc(e.label, 8); repairs.push('trunc:label'); }
    for (const d of ['w', 'h']) {
      if (!Number.isFinite(e[d])) { e[d] = 56; repairs.push('size-default'); }
      else if (e[d] < 24 || e[d] > 220) { e[d] = clampN(e[d], 24, 220); repairs.push('clamp:size'); }
    }
    if (e.x != null && Number.isFinite(e.x)) e.x = clampN(e.x, -200, 560);
    if (e.y != null && Number.isFinite(e.y)) e.y = clampN(e.y, -300, 900);
    let tags = e.hitbox && e.hitbox.tags;
    if (Array.isArray(tags)) tags = tags.filter(t => typeof t === 'string' && /^[a-z][a-z0-9-]*$/.test(t));
    if (!Array.isArray(tags) || !tags.length) {
      e.hitbox = { ...(e.hitbox || {}), tags: [tagDefault] };
      repairs.push('hitbox-tags:' + tagDefault);
    } else if (JSON.stringify(tags) !== JSON.stringify(e.hitbox.tags)) {
      e.hitbox = { ...e.hitbox, tags }; repairs.push('hitbox-tags-filter');
    }
  };
  if (Array.isArray(spec.entities)) spec.entities.forEach(e => {
    fixEntity(e, e && e.role === 'player' ? 'player'
      : ((e && e.id && /^[a-z][a-z0-9-]*$/.test(e.id)) ? e.id : 'decor'));
    if (e && e.role === 'player') {
      if (!Number.isFinite(e.x)) e.x = 180;
      if (!Number.isFinite(e.y)) e.y = m.inputMode === 'tap' ? 150 : 540;
      e.move = (e.move && typeof e.move === 'object') ? e.move : {};
      if (m.inputMode === 'dragX' && !e.move.followPointerX) { e.move.followPointerX = true; e.move.bounds = [44, 316]; repairs.push('player-followPointerX'); }
      if (m.inputMode === 'swipe' && !Array.isArray(e.move.lanes)) { e.move.lanes = [70, 180, 290]; repairs.push('player-lanes'); }
    }
  });
  if (spec.templates && typeof spec.templates === 'object') {
    Object.entries(spec.templates).forEach(([k, t]) =>
      fixEntity(t, /^[a-z][a-z0-9-]*$/.test(k) ? k : 'item'));
  }
  if (Array.isArray(spec.spawners)) spec.spawners.forEach(sp => {
    if (!sp || typeof sp !== 'object') return;
    if (!Number.isFinite(sp.everyMs) || sp.everyMs < 500) { sp.everyMs = Math.max(500, sp.everyMs || 0); repairs.push('spawner-everyMs>=500'); }
    if (typeof sp.vy === 'number') sp.vy = clampN(sp.vy, 0, 900);
    if (Array.isArray(sp.vy) && sp.vy[0] === 'ramp') { sp.vy[1] = clampN(sp.vy[1] || 0, 0, 900); sp.vy[2] = clampN(sp.vy[2] || 0, 0, 900); }
    if (m.inputMode === 'dragX' && !sp.zone && !sp.lanePick) {
      if (sp.x == null) { sp.x = ['rand', 30, 330]; repairs.push('spawner-x-rand'); }
      if (sp.y == null) sp.y = -30;
      if (sp.vy == null) { sp.vy = ['ramp', 260, 420]; repairs.push('spawner-vy'); }
    }
    if (sp.zone === 'safeArea' && sp.ttlMs == null) { sp.ttlMs = 2600; repairs.push('spawner-ttl'); }
  });
  if (Array.isArray(spec.rules)) spec.rules.forEach(r => {
    if (r && Array.isArray(r.do)) r.do.forEach(fx => {
      if (Array.isArray(fx) && fx[0] === 'speech' && typeof fx[1] === 'string' && fx[1].length > 14) {
        fx[1] = trunc(fx[1], 14); repairs.push('trunc:speech');
      }
    });
  });
  const res = spec.result;
  if (res && Array.isArray(res.titles)) {
    res.titles.forEach(t => {
      if (t && typeof t.title === 'string' && t.title.length > 16) { t.title = trunc(t.title, 16); repairs.push('trunc:result-title'); }
      if (t && typeof t.caption === 'string' && t.caption.length > 30) { t.caption = trunc(t.caption, 30); repairs.push('trunc:caption'); }
    });
    if (res.titles.every(t => t && Number.isFinite(t.minScore))) {
      const sorted = [...res.titles].sort((a, b) => b.minScore - a.minScore);
      if (JSON.stringify(sorted) !== JSON.stringify(res.titles)) { res.titles = sorted; repairs.push('titles-sort'); }
    }
  }
  if (res && res.failTitles && typeof res.failTitles === 'object') {
    Object.values(res.failTitles).forEach(v => {
      if (v && typeof v.title === 'string' && v.title.length > 16) { v.title = trunc(v.title, 16); repairs.push('trunc:fail-title'); }
      if (v && typeof v.caption === 'string' && v.caption.length > 30) { v.caption = trunc(v.caption, 30); repairs.push('trunc:fail-caption'); }
    });
  }
  return { spec, repairs };
}

/* ---------------- gate + autotune（移植 eval，seeds 改 20） ---------------- */
export function gateSummary(gate) {
  return {
    pass: gate.pass, seeds: GEN_LIMITS.gateSeeds,
    idle: gate.idle.median, spamCenter: gate.spamCenter.median,
    holdLeft: gate.holdLeft.median, greedy: gate.greedy.median,
  };
}
function gateScore(g) {
  return (g.pass ? 10000 : 0) + g.greedy.median
    - Math.max(g.idle.median, g.spamCenter.median, g.holdLeft.median);
}
export function autotuneSpec(specIn, gateIn) {
  let best = { spec: JSON.parse(JSON.stringify(specIn)), gate: gateIn };
  const tunes = [];
  for (let round = 0; round < 3 && !best.gate.pass; round++) {
    const spec = JSON.parse(JSON.stringify(best.spec));
    const g = best.gate;
    const cap = Math.max(2, g.greedy.median * 0.4);
    const degenerateHigh = Math.max(g.idle.median, g.spamCenter.median, g.holdLeft.median) > cap;
    const roleOf = key => spec.templates && spec.templates[key] && spec.templates[key].role;
    (spec.spawners || []).forEach(sp => {
      if (Array.isArray(sp.pick)) sp.pick.forEach(pk => {
        if (degenerateHigh && roleOf(pk.template) === 'collectible') pk.weight = Math.max(1, Math.round(pk.weight * 0.7));
        if (degenerateHigh && roleOf(pk.template) === 'hazard') pk.weight = Math.min(1000, Math.round(pk.weight * 1.5));
        if (!degenerateHigh && roleOf(pk.template) === 'hazard') pk.weight = Math.max(1, Math.round(pk.weight * 0.7));
      });
      const singleRole = sp.template ? roleOf(sp.template) : null;
      if (degenerateHigh && singleRole === 'collectible') sp.everyMs = Math.round(sp.everyMs * 1.25);
      if (degenerateHigh && singleRole === 'hazard') sp.everyMs = Math.max(500, Math.round(sp.everyMs * 0.85));
      if (!degenerateHigh && singleRole === 'collectible') sp.everyMs = Math.max(500, Math.round(sp.everyMs * 0.8));
      if (!degenerateHigh && singleRole === 'hazard') sp.everyMs = Math.round(sp.everyMs * 1.25);
    });
    if (degenerateHigh && spec.meta.inputMode === 'dragX') {
      const p = (spec.entities || []).find(e => e.role === 'player');
      if (p && p.w > 48) { p.w = Math.max(48, Math.round(p.w * 0.85)); p.h = p.w; }
    }
    if (!A2UI.validateSpec(spec).ok) break;
    const gate = A2UI.degenerateReport(spec, GEN_LIMITS.gateSeeds);
    tunes.push({ round: round + 1, degenerateHigh, gate: gateSummary(gate) });
    if (gateScore(gate) >= gateScore(best.gate)) best = { spec, gate };
    else break;
  }
  return { ...best, tunes };
}

/* ---------------- 額度：D1 原子預留（沿用 api/ai.js INSERT...SELECT 模式） ----------------
   一列 = 一次 LLM call，預留先行：超額就不打 provider。fail-closed：
   無 DB / 計數失敗一律不打（生成成本比台詞高一個數量級，寧可誠實報錯）。 */
export const A2UI_GEN_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS a2ui_gen_usage (
    ip_hash    TEXT NOT NULL,
    provider   TEXT NOT NULL,   -- glm | gemini | cloudflare-ai
    created_at INTEGER NOT NULL -- Unix 秒；一列 = 一次 LLM call（含修復、含失敗嘗試）
  )`,
  'CREATE INDEX IF NOT EXISTS idx_a2ui_gen_ip_time ON a2ui_gen_usage (ip_hash, created_at DESC)',
  'CREATE INDEX IF NOT EXISTS idx_a2ui_gen_time ON a2ui_gen_usage (created_at DESC)',
];
const readyDbs = new WeakMap();
export function ensureA2uiGenTable(db) {
  let p = readyDbs.get(db);
  if (!p) {
    p = (async () => {
      for (const sql of A2UI_GEN_SCHEMA_STATEMENTS) await db.prepare(sql).run();
    })().catch(e => { readyDbs.delete(db); throw e; });
    readyDbs.set(db, p);
  }
  return p;
}

export async function reserveGenCall(db, ipHash, source, nowSec, limits) {
  if (!db) return { ok: false, reason: 'quota_unavailable' };
  const dayStart = nowSec - (nowSec % 86400); // UTC 日界，同 ai_usage
  const providerCap = source === 'gemini' ? limits.geminiPerDay
    : source === 'cloudflare-ai' ? limits.cloudflarePerDay : limits.globalPerDay;
  try {
    await ensureA2uiGenTable(db);
    const ins = await db.prepare(
      `INSERT INTO a2ui_gen_usage (ip_hash, provider, created_at) SELECT ?, ?, ?
       WHERE (SELECT COUNT(*) FROM a2ui_gen_usage WHERE ip_hash = ? AND created_at > ?) < ?
         AND (SELECT COUNT(*) FROM a2ui_gen_usage WHERE ip_hash = ? AND created_at >= ?) < ?
         AND (SELECT COUNT(*) FROM a2ui_gen_usage WHERE created_at >= ?) < ?
         AND (SELECT COUNT(*) FROM a2ui_gen_usage WHERE provider = ? AND created_at >= ?) < ?`
    ).bind(ipHash, source, nowSec,
      ipHash, nowSec - 60, limits.perIpPerMinute,
      ipHash, dayStart, limits.perIpPerDay,
      dayStart, limits.globalPerDay,
      source, dayStart, providerCap).run();
    if (ins.meta && ins.meta.changes === 1) {
      if (nowSec % 50 === 0) { // 順手清舊資料，約 1/50 機率
        await db.prepare('DELETE FROM a2ui_gen_usage WHERE created_at < ?')
          .bind(dayStart - 86400).run().catch(() => {});
      }
      return { ok: true };
    }
    // 沒預留到：查是哪一層滿了，給前端講人話（不回 provider 細節）
    const counts = await db.prepare(
      `SELECT
         (SELECT COUNT(*) FROM a2ui_gen_usage WHERE ip_hash = ? AND created_at > ?) AS ip_minute,
         (SELECT COUNT(*) FROM a2ui_gen_usage WHERE ip_hash = ? AND created_at >= ?) AS ip_day,
         (SELECT COUNT(*) FROM a2ui_gen_usage WHERE created_at >= ?) AS global_day,
         (SELECT COUNT(*) FROM a2ui_gen_usage WHERE provider = ? AND created_at >= ?) AS provider_day`
    ).bind(ipHash, nowSec - 60, ipHash, dayStart, dayStart, source, dayStart).first();
    if (counts && counts.ip_minute >= limits.perIpPerMinute) return { ok: false, reason: 'ip_minute' };
    if (counts && counts.ip_day >= limits.perIpPerDay) return { ok: false, reason: 'ip_day' };
    if (counts && counts.global_day >= limits.globalPerDay) return { ok: false, reason: 'global_day' };
    return { ok: false, reason: 'provider_day' };
  } catch {
    return { ok: false, reason: 'quota_unavailable' };
  }
}

/* ---------------- provider 呼叫 ---------------- */
export class ProviderError extends Error {
  constructor(code, status) { super(code); this.code = code; this.status = status || null; }
}

async function fetchWithTimeout(fetchImpl, url, options, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { ...options, signal: ctrl.signal });
  } catch (e) {
    if (e && (e.name === 'AbortError' || e.name === 'TimeoutError')) throw new ProviderError('timeout');
    throw new ProviderError('network');
  } finally {
    clearTimeout(timer);
  }
}

// 回 {text, usage}；失敗 throw ProviderError（code 不含 key、不含 provider 原始錯誤文）。
export async function callProvider(env, provider, system, user, opts = {}) {
  const temperature = opts.temperature != null ? opts.temperature : 0.8;
  const timeoutMs = opts.timeoutMs || GEN_LIMITS.perCallTimeoutMs;
  const fetchImpl = opts.fetchImpl || fetch;
  const { source, model } = provider;

  if (source === 'glm') {
    const res = await fetchWithTimeout(fetchImpl, 'https://api.z.ai/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + env.ZAI_API_KEY },
      body: JSON.stringify({
        model, max_tokens: opts.maxTokens || GEN_LIMITS.maxOutputTokens, temperature,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
      }),
    }, timeoutMs);
    if (!res.ok) throw new ProviderError(res.status === 402 ? 'billing' : 'http_' + res.status, res.status);
    const data = await res.json().catch(() => null);
    const content = data && data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content : null;
    const text = Array.isArray(content)
      ? content.map(p => (p && p.text) || '').join('') : content;
    if (!text) throw new ProviderError('empty');
    return { text, usage: data.usage || null };
  }

  if (source === 'gemini') {
    const res = await fetchWithTimeout(fetchImpl,
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text: user }] }],
          generationConfig: {
            maxOutputTokens: opts.maxTokens || GEN_LIMITS.maxOutputTokens, temperature,
            responseMimeType: 'application/json',
          },
        }),
      }, timeoutMs);
    if (!res.ok) throw new ProviderError(res.status === 402 ? 'billing' : 'http_' + res.status, res.status);
    const data = await res.json().catch(() => null);
    const parts = data && data.candidates && data.candidates[0]
      && data.candidates[0].content && data.candidates[0].content.parts;
    const text = Array.isArray(parts) ? parts.map(p => p.text || '').join('') : null;
    if (!text) throw new ProviderError('empty');
    return { text, usage: data.usageMetadata || null };
  }

  if (source === 'cloudflare-ai') {
    // env.AI.run 無 abort signal 可傳，用 race 逾時；底層呼叫可能還在跑（已知限制）。
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new ProviderError('timeout')), timeoutMs);
    });
    let out;
    try {
      out = await Promise.race([
        env.AI.run(model, {
          max_tokens: opts.maxTokens || GEN_LIMITS.maxOutputTokens, temperature,
          messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        }),
        timeout,
      ]);
    } catch (e) {
      if (e instanceof ProviderError) throw e;
      throw new ProviderError('cf_ai_error');
    } finally {
      clearTimeout(timer);
    }
    const text = (out && (out.response != null ? out.response
      : out.choices && out.choices[0] && out.choices[0].message
        ? out.choices[0].message.content : null));
    if (!text) throw new ProviderError('empty');
    return { text, usage: (out && out.usage) || null };
  }

  throw new ProviderError('unknown_provider');
}

/* ---------------- 回應瘦身：a2ui surface 骨架 + spec 引用 ----------------
   線上實測（2026-12-26，20 句驗證）：回應把 spec 重複兩份（頂層 spec +
   a2ui.createSurface.components 的 JumiGameStage.spec），body ~4.5KB，
   經 proxy 傳輸有截斷風險（8/20 HTTP 200 但 body 不完整）。
   契約：頂層 spec 是唯一完整規格；a2ui 保留宣告式 surface 骨架
   （catalogId / dataModel 初值 / Column>Text,Text,JumiGameStage,ScoreBoard），
   但 stage 的 spec 改為引用 {"$ref":"#/spec"}——指向同一回應文件根的
   /spec，消費者自行解析，不內嵌第二份。前端本來就只讀 d.spec、在本地
   用 toA2UIMessage 重建完整 surface（a2ui/index.html），不受影響；
   toA2UIMessage 本身（獨立 A2UI 訊息、內嵌 spec）不改。 */
export function slimA2UIMessage(spec) {
  const msg = A2UI.toA2UIMessage(spec);
  for (const c of msg.createSurface.components) {
    if (c.component === 'JumiGameStage') c.spec = { $ref: '#/spec' };
  }
  return msg;
}

/* ---------------- 生成管線 ----------------
   reserve(provider) -> {ok} | {ok:false, reason}：每次 call 前預留額度。
   回 {ok:true, spec, a2ui（骨架，stage.spec={"$ref":"#/spec"} 見上）,
       source, model, attempts, providerAttempts, repairs,
       normalizeRepairs, syntaxRepairs, autotunes, gate, publishable, degraded, latencyMs}
   或 {ok:false, status, error, message, attempts, providerAttempts}。絕不回模板冒充。 */
export async function generateGame({ env, req, reserve, fetchImpl, now = () => Date.now() }) {
  const t0 = now();
  const chain = configuredProviders(env);
  const providerAttempts = [];
  const repairs = [], normalizeRepairs = [], syntaxRepairs = [], autotunes = [];
  if (!chain.length) {
    return {
      ok: false, status: 503, error: 'no_provider_configured',
      message: '生成器還沒接上 LLM（沒有可用的 provider），先玩模板試玩，喵。',
      attempts: 0, providerAttempts,
    };
  }
  // 導演／編譯器：host 指派骨架，LLM 只寫導演本（見 a2ui-director.js）。
  const skeleton = assignSkeleton(req.prompt, req.inputMode);
  const system = buildDirectorSystemPrompt(skeleton);
  let user = buildDirectorUserPrompt(req, skeleton);
  let lastSheet = null;
  let temperature = 0.8;
  let attempts = 0;
  let providerIdx = 0;
  let lastGood = null; // {spec, gate, source, model} validator 過但 gate 未過的最佳版本

  const finish = (spec, gate, provider, degraded) => ({
    ok: true, spec, a2ui: slimA2UIMessage(spec),
    source: provider.source, model: provider.model,
    attempts, providerAttempts, repairs, normalizeRepairs, syntaxRepairs, autotunes,
    gate: gateSummary(gate), publishable: gate.pass,
    skeleton, fingerprint: fingerprintSpec(spec).fingerprint,
    director: lastSheet ? { hook: lastSheet.hook, taboo: lastSheet.taboo } : null,
    degraded: degraded || (gate.pass ? null : 'gate_failed'),
    latencyMs: now() - t0,
  });
  const fail = (status, error, message) => ({
    ok: false, status, error, message, attempts, providerAttempts,
    repairs, latencyMs: now() - t0,
  });

  while (attempts < GEN_LIMITS.maxCalls) {
    if (providerIdx >= chain.length) break;
    const remaining = GEN_LIMITS.totalDeadlineMs - (now() - t0);
    if (attempts > 0 && remaining < GEN_LIMITS.minCallBudgetMs) {
      if (lastGood) return finish(lastGood.spec, lastGood.gate, lastGood.provider, 'deadline');
      return fail(504, 'generation_timeout', '生成太久了，焗米先停下。按重試再來一次，喵。');
    }
    const provider = chain[providerIdx];
    const reserved = await reserve(provider);
    if (!reserved.ok) {
      providerAttempts.push({ source: provider.source, model: provider.model, outcome: 'quota:' + reserved.reason });
      if (reserved.reason === 'provider_day' && providerIdx < chain.length - 1) {
        providerIdx++; continue; // 這家子額度滿了，換下一家（不算 call）
      }
      if (lastGood) return finish(lastGood.spec, lastGood.gate, lastGood.provider, 'quota');
      if (reserved.reason === 'quota_unavailable') {
        return fail(503, 'quota_unavailable', '額度計數壞了，焗米不敢亂打 LLM，晚點再試，喵。');
      }
      return fail(429, 'rate_limited',
        (reserved.reason === 'global_day' || reserved.reason === 'provider_day')
          ? '今天生成額度用完了，明天再來，先玩模板試玩，喵。'
          : '你生成太快/太多了，休息一下再來，喵。');
    }

    attempts++;
    const callT0 = now();
    let content;
    try {
      const out = await callProvider(env, provider, system, user, {
        temperature, maxTokens: 900,
        timeoutMs: Math.min(GEN_LIMITS.perCallTimeoutMs, Math.max(remaining, GEN_LIMITS.minCallBudgetMs)),
        fetchImpl,
      });
      content = out.text;
    } catch (e) {
      const code = e instanceof ProviderError ? e.code : 'provider_error';
      providerAttempts.push({
        source: provider.source, model: provider.model, outcome: code, ms: now() - callT0,
      });
      console.error('a2ui-gen provider failed', provider.source, provider.model, code);
      providerIdx++; // 傳輸層失敗/429/402/逾時：這家本次停用，換下一家（同 prompt）
      continue;
    }

    const extracted = extractJSON(content);
    if (!extracted || !extracted.spec || typeof extracted.spec !== 'object') {
      providerAttempts.push({ source: provider.source, model: provider.model, outcome: 'not_json', ms: now() - callT0 });
      repairs.push('NOT_JSON');
      if (attempts >= GEN_LIMITS.maxCalls) break;
      user = `玩家的一句話：「${req.prompt}」\n你上次回的不是合法 JSON。只回一個完整導演本 JSON 物件，依 system 的結構。`;
      temperature = 0.3;
      continue; // 同一家修復（它有上下文）
    }
    syntaxRepairs.push(...extracted.syntaxRepairs);
    const norm = normalizeSheet(extracted.spec, skeleton, req.prompt);
    normalizeRepairs.push('skeleton:' + skeleton);
    if (!norm.sheet) {
      providerAttempts.push({
        source: provider.source, model: provider.model, outcome: 'invalid_sheet', ms: now() - callT0,
        codes: norm.errors.map(e => e.code),
      });
      repairs.push(...norm.errors.map(e => e.code));
      if (attempts >= GEN_LIMITS.maxCalls) break;
      user = `玩家的一句話：「${req.prompt}」\n導演本缺 cast 標籤（${norm.errors.map(e => e.code).join(',')}）。cast 要恰好依序給每個角色槽 label 與 emoji，回完整導演本 JSON。`;
      temperature = 0.3;
      continue;
    }
    lastSheet = norm.sheet;
    const spec = compileDirector(norm.sheet, skeleton, req);
    const v = A2UI.validateSpec(spec);
    if (!v.ok) { // 導演本內容觸發 validator（如禁用字串）：重問導演本，不誤報 provider
      providerAttempts.push({
        source: provider.source, model: provider.model, outcome: 'invalid_sheet', ms: now() - callT0,
        codes: v.errors.slice(0, 8).map(e => e.code),
      });
      repairs.push(...v.errors.map(e => e.code));
      if (attempts >= GEN_LIMITS.maxCalls) break;
      user = `玩家的一句話：「${req.prompt}」\n導演本有禁用內容（${v.errors.map(e => e.code).join(',')}）。拿掉連結/程式字串，回完整導演本 JSON。`;
      temperature = 0.3;
      continue;
    }
    let gate = A2UI.degenerateReport(spec, GEN_LIMITS.gateSeeds);
    let finalSpec = spec;
    if (!gate.pass) {
      const tuned = autotuneSpec(spec, gate);
      autotunes.push(...tuned.tunes);
      finalSpec = tuned.spec; gate = tuned.gate;
    }
    providerAttempts.push({
      source: provider.source, model: provider.model,
      outcome: gate.pass ? 'ok' : 'gate_fail', ms: now() - callT0,
    });
    if (gate.pass) return finish(finalSpec, gate, provider, null);
    lastGood = { spec: finalSpec, gate, provider };
    repairs.push('GATE_FAIL');
    break; // 數值是 compiler 的，gate 不過是自家拓撲問題，不叫 LLM 改 spec
  }

  if (lastGood) return finish(lastGood.spec, lastGood.gate, lastGood.provider, 'gate_failed');
  const anyContent = providerAttempts.some(p => ['not_json', 'invalid_sheet'].includes(p.outcome));
  if (anyContent) {
    return fail(502, 'generation_invalid',
      'LLM 生成了，但導演本修了幾輪還是缺角色，焗米不拿爛的充數。換句話或按重試，喵。');
  }
  return fail(502, 'provider_unavailable',
    'LLM provider 全部沒回應（或額度/逾時），生成失敗。按重試，或先玩模板試玩，喵。');
}
