// UGC 玩家投稿遊戲：驗證與 HTML 掃描（純函數，Node 可直接測；
// 唯一例外 ensureUgcTable 只吃傳入的 db 物件，不碰全域狀態）。
//
// 安全模型（2026-12-16 資安審計教訓）：
// - 投稿一律 pending，人工過審（/api/ugc/review）才公開；scanHtml 只是標記，
//   不是防線本體。真正的隔離是 game.js 回應的 CSP sandbox（connect-src 'none'
//   + opaque origin），就算掃描被混淆繞過，遊戲也連不出去、碰不到主站。
// - 唯一直接拒絕的組合：external_ref + network_api 同時出現（載入外部資源
//   又能發網路請求 = 資料外送通道），不進待審佇列。
// - title/author 入庫前就去 <> 與控制字元（不靠前端跳脫）；
//   SQL 全 bind、IP 只存雜湊（hashIp）、body 有串流上限（readJsonBody）。

export const UGC_SOURCES = new Set(['gemini-skill', 'claude-skill', 'codex', 'chrome-extension', 'other']);

export const UGC_LIMITS = {
  titleMax: 40,        // Unicode code point
  authorMax: 20,
  htmlMinBytes: 200,
  htmlMaxBytes: 200 * 1024,
  perIpPerDay: 3,      // 同 ip_hash 滾動 24 小時
  pendingMax: 200,     // 全域待審上限，防灌爆佇列
  listMax: 50,
  // --- 防洪（2026-12-27：一萬個顧問投稿丟訊息也不能洗版）---
  perAuthorPerDay: 10,       // 同作者（正規化名或 author_code）滾動 24h 投稿上限
  perAuthorPendingMax: 5,    // 同作者同時待審上限，佇列不被單一作者佔滿
  messagePendingMax: 40,     // 訊息型待審子上限（pendingMax 的 20%），真遊戲保留 160 格
  perAuthorUpdatesPerDay: 5, // 同作者滾動 24h 更新上限（update 原本完全不限流）
  perGameUpdatesPerDay: 3,   // 同作品滾動 24h 更新上限，防審核 churn
  listPerAuthorMax: 3,       // 工廠列表同作者曝光上限
  listMessageMax: 5,         // include=message 時訊息型曝光絕對上限
  listMessageShare: 0.2,     // include=message 時訊息型佔比上限
  dupWindowSec: 7 * 86400,   // 近似重複比對窗（同作者/IP 近 7 天）
  dupSimilarity: 0.85,       // shingle Jaccard ≥ 此值視為近似重複
};

// 冒名保留名（正規化後子字串比對，大小寫不敏感）：焗米本人與官方身分。
const RESERVED_AUTHOR = [
  '焗米', 'jumi', '官方', '管理員', '系統公告', '站長',
  'admin', 'administrator', 'official', 'moderator', 'system', 'staff',
];

// 去 <>、控制字元（含 DEL 與 C1）、壓空白。title/author 共用。
function sanitizeText(raw) {
  return raw
    .replace(/[\u0000-\u001F\u007F-\u009F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isReservedAuthor(author) {
  // NFKC 折全形（ＪＵＭＩ→jumi）、去分隔符（j u m i / j.u.m.i 擋不住就白擋）
  const norm = author.normalize('NFKC').toLowerCase().replace(/[\s\-_.\u00B7·]/g, '');
  return RESERVED_AUTHOR.some(w => norm.includes(w));
}

// --- HTML 掃描 -------------------------------------------------------------
// 只做標記不做判決（external+network 組合除外，見 validateUgcSubmission）。
// 混淆寫法（'ev'+'al'、String.fromCharCode 拼字）掃不到——這是預期內的，
// 待審人工看 flags + CSP sandbox 才是防線，不要把這裡當 WAF 擴充。
const SCAN_RULES = [
  ['external_ref', [
    // src/href/action/poster/data/srcset 指向 http(s):// 或 protocol-relative //
    /\b(?:src|href|action|poster|data|srcset)\s*=\s*["']?\s*(?:https?:)?\/\//i,
    /\burl\(\s*["']?\s*(?:https?:)?\/\//i,
    /@import\s+(?:url\(\s*)?["']?\s*(?:https?:)?\/\//i,
    /\bimport\s*\(\s*["']\s*(?:https?:)?\/\//i, // dynamic import 外部模組
  ]],
  ['network_api', [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\bWebSocket\b/,
    /\bEventSource\b/,
    /\bsendBeacon\b/,
    /\bimportScripts\s*\(/,
  ]],
  // storage 與 dangerous 分離（2026-12-26 審核標準修正）：localStorage 存最高分
  // 是正常遊戲行為，且 CSP sandbox opaque origin 下碰不到主站 storage、
  // 存取還會 throw（沒 try/catch 的遊戲在沙盒裡會死，審核時真玩驗證）。
  // 混在 dangerous 裡會讓每款存分遊戲都像惡意程式，審核員反而看不見真危險。
  ['storage', [
    /\blocalStorage\b/,
    /\bsessionStorage\b/,
  ]],
  ['dangerous', [
    /\beval\s*\(/,
    /\bFunction\s*\(/,
    /\bdocument\s*\.\s*cookie\b/,
    /\bwindow\s*\.\s*open\s*\(/,
    // location = / location.href = / location.assign( / window.location =
    /\blocation\s*(?:\.\s*(?:href|assign|replace)\s*)?[=(]/,
    /\btop\s*\.\s*location\b/,
    /\bparent\s*\./,
  ]],
  ['form', [/<form\b/i]],
  // iframe/object/embed：嵌入外部內容或外掛，同類標記
  ['iframe_embed', [/<(?:iframe|object|embed)\b/i]],
];

export function scanHtml(html) {
  if (typeof html !== 'string') return [];
  // 官方素材包 hotlink（/asset-pack/ 公開素材）不算外部資源；
  // 先剝掉官方 /assets/ URL 再掃，其餘外部引用照常標記。
  const scrubbed = html.replace(/https:\/\/jumi-games\.pages\.dev\/assets\/[A-Za-z0-9._~%/-]+/g, '');
  const flags = [];
  for (const [flag, patterns] of SCAN_RULES) {
    if (patterns.some(re => re.test(scrubbed))) flags.push(flag);
  }
  return flags;
}

// --- 投稿驗證 ---------------------------------------------------------------
const fail = (error, message) => ({ ok: false, error, message });

export function validateUgcSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return fail('invalid_body', '資料格式不對，喵。');
  }
  // 原型鏈鍵直接拒（資安審查 2026-12-15）：只讀已知欄位本已安全，
  // 明確拒絕讓攻擊嘗試在 log 裡看得見，也不給下游合併物件的機會。
  for (const k of Object.keys(body)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') {
      return fail('invalid_body', '資料格式不對，喵。');
    }
  }

  if (typeof body.title !== 'string') return fail('invalid_title', '遊戲名字格式不對，喵。');
  const title = sanitizeText(body.title);
  const titleLen = [...title].length;
  if (titleLen === 0) return fail('invalid_title', '遊戲名字不能空白，喵。');
  if (titleLen > UGC_LIMITS.titleMax) {
    return fail('invalid_title', `遊戲名字最多 ${UGC_LIMITS.titleMax} 個字，喵。`);
  }

  if (typeof body.author !== 'string') return fail('invalid_author', '作者名字格式不對，喵。');
  const author = sanitizeText(body.author);
  const authorLen = [...author].length;
  if (authorLen === 0) return fail('invalid_author', '作者名字不能空白，喵。');
  if (authorLen > UGC_LIMITS.authorMax) {
    return fail('invalid_author', `作者名字最多 ${UGC_LIMITS.authorMax} 個字，喵。`);
  }
  if (isReservedAuthor(author)) {
    return fail('reserved_author', '這個名字是焗米的，不准冒名，喵。');
  }

  // Set.has：'constructor' 等原型鍵不是合法 source
  if (typeof body.source !== 'string' || !UGC_SOURCES.has(body.source)) {
    return fail('invalid_source', '投稿來源不認識，喵。');
  }

  if (body.rights_declared !== true) {
    return fail('rights_not_declared', '先聲明你有權投稿這款遊戲，喵。');
  }

  if (typeof body.html !== 'string') return fail('invalid_html', '遊戲本體格式不對，喵。');
  const htmlBytes = new TextEncoder().encode(body.html).length;
  if (htmlBytes < UGC_LIMITS.htmlMinBytes) {
    return fail('html_too_small', '遊戲太小了，至少要像一款遊戲，喵。');
  }
  if (htmlBytes > UGC_LIMITS.htmlMaxBytes) {
    return fail('html_too_large', '遊戲太大了，上限 200KB，喵。');
  }
  // 至少要像一份能跑的 HTML：完整文件或 canvas/script 片段
  if (!/(?:<html[\s>]|<!doctype\s+html|<canvas[\s>]|<script[\s>])/i.test(body.html)) {
    return fail('invalid_html', '這看起來不像 HTML 遊戲，喵。');
  }

  const flags = scanHtml(body.html);
  if (flags.includes('external_ref') && flags.includes('network_api')) {
    return fail('external_network', '外部資源加網路請求不收，遊戲要自給自足，喵。');
  }

  return { ok: true, title, author, source: body.source, html: body.html, htmlBytes, flags };
}

// --- 防洪：作者正規化 / 訊息型分類 / 重複偵測 --------------------------------
// 作者名正規化（NFKC、去分隔符、小寫）：Advisor-Gemini / advisor gemini 同一人，
// 換標點不能重置額度。換名字本身擋不住，靠 pending 子上限與列表封頂兜底。
export function normalizeAuthorKey(author) {
  return String(author || '').normalize('NFKC').toLowerCase()
    .replace(/[\s\-_.\u00B7·]/g, '');
}

// 訊息型啟發式（陌生人測試的機器版）：寫給焗米的信充滿內部黑話，
// 真人三秒看不懂。命中 ≥3 個不同黑話詞 → kind='message'：不進工廠預設列表、
// 待審排後、佇列子上限。只是預分類，審核員 approve 時可覆寫、事後可 classify 改。
// 誤判代價低（直接連結照常玩、審核可改回 game），漏判靠審核員 classify。
const MESSAGE_JARGON = [
  'staff-idle', '文件孤島', '監測中心', '戰報', '待審', '審核通過率',
  '假綠', '全紅', '佇列', '外部參與', '顧問戰', 'kg全紅', 'kg 全紅',
  'knowledge graph', 'core_gate', 'principle_gate', 'schedule-outputs',
  'eval隔離', 'eval 隔離', '灌水', '球門', '邊緣人日記',
];
export function classifyKind(title, html) {
  const text = (String(title || '') + '\n' + String(html || '')).toLowerCase();
  let hits = 0;
  for (const w of MESSAGE_JARGON) if (text.includes(w)) hits++;
  // KG 單獨出現太常見（遊戲裡可能有縮寫），與黑話共現才算
  if (hits >= 2 && /\bkg\b/.test(text)) hits++;
  return hits >= 3 ? 'message' : null;
}

// 內容正規化：去註解、去數字（分數/日期換掉不算新作）、壓空白。
export function normalizeHtml(html) {
  return String(html || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\d+/g, '#')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
export async function contentHash(html) {
  const digest = await crypto.subtle.digest(
    'SHA-256', new TextEncoder().encode(normalizeHtml(html)));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}
// token 3-gram shingle Jaccard：同模板換文案的訊息型投稿相似度高，
// 真改版（新機制/新關卡）相似度自然掉下來。只比同作者/IP 近窗作品，成本有界。
function shingles(html) {
  const tokens = normalizeHtml(html).split(/[^a-z\u4e00-\u9fff]+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 2 < tokens.length; i++) {
    set.add(tokens[i] + '|' + tokens[i + 1] + '|' + tokens[i + 2]);
  }
  if (set.size === 0) for (const tok of tokens) set.add(tok);
  return set;
}
export function htmlSimilarity(a, b) {
  const sa = shingles(a), sb = shingles(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  for (const s of sa) if (sb.has(s)) inter++;
  return inter / (sa.size + sb.size - inter);
}

// --- id ---------------------------------------------------------------------
// crypto.randomUUID 去 dash 取前 12 hex（48 bits）；PK 衝突由 submit 重試。
const UGC_ID_RE = /^[a-f0-9]{12}$/;
export function newUgcId() {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 12);
}
export function isValidUgcId(id) {
  return typeof id === 'string' && UGC_ID_RE.test(id);
}

// --- admin token timing-safe 比較 -------------------------------------------
// 兩邊先 SHA-256 再 XOR 全長比對：不因長度不同或前綴相同洩漏時間差。
export async function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length === 0 || b.length === 0) {
    return false;
  }
  const enc = new TextEncoder();
  const [da, db] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const va = new Uint8Array(da);
  const vb = new Uint8Array(db);
  let diff = 0;
  for (let i = 0; i < va.length; i++) diff |= va[i] ^ vb[i];
  return diff === 0;
}

// --- P1 作者身分：作者代碼 + 認領碼（輕量，不綁真名/OAuth） -----------------
// 投稿回一次性 claim_token（DB 只存 SHA-256 雜湊）；認領時建立作者身分，
// 回 author_code（公開）+ author_key（只回一次，DB 只存雜湊）。
// author_key 是 update/list/stats 的唯一授權依據；弄丟無法找回（無 email 綁定），
// 文件與回應都要明講。GitHub OAuth 留 P1.5（需註冊 OAuth App + Secret）。
export function newClaimToken() {
  return 'jumi_claim_' + crypto.randomUUID().replace(/-/g, '');
}
export function newAuthorKey() {
  return 'jumi_live_' + crypto.randomUUID().replace(/-/g, '') + crypto.randomUUID().replace(/-/g, '').slice(0, 16);
}
export function newAuthorCode() {
  return 'a-' + crypto.randomUUID().replace(/-/g, '').slice(0, 8);
}
const AUTHOR_CODE_RE = /^a-[a-f0-9]{8}$/;
export function isValidAuthorCode(code) {
  return typeof code === 'string' && AUTHOR_CODE_RE.test(code);
}
export async function hashSecret(secret) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('jumi-ugc:' + secret));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}
// 用 author_key 查作者；查不到回 null。不洩漏 key 是否存在以外的資訊。
export async function authorByKey(db, authorKey) {
  if (typeof authorKey !== 'string' || !authorKey.startsWith('jumi_live_') || authorKey.length > 80) return null;
  const hash = await hashSecret(authorKey);
  return db.prepare('SELECT code, name, created_at FROM ugc_authors WHERE key_hash = ?').bind(hash).first();
}

// --- schema 兜底 --------------------------------------------------------------
// 與 functions/schema.sql 同步；正式環境就算沒跑 schema，第一次請求也會建表。
// P1 欄位用 ALTER 兜底（舊表已存在）；status CHECK 不含 'removed'，
// 下架用 removed_at 欄位表達，不重建表（避免正式環境遷移風險）。
export const UGC_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS ugc_games (
    id          TEXT PRIMARY KEY,
    title       TEXT NOT NULL,
    author      TEXT NOT NULL,
    source      TEXT NOT NULL,
    html        TEXT NOT NULL,
    status      TEXT NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'approved', 'rejected')),
    flags       TEXT NOT NULL DEFAULT '[]',
    ip_hash     TEXT NOT NULL DEFAULT '',
    created_at  INTEGER NOT NULL,
    reviewed_at INTEGER
  )`,
  'CREATE INDEX IF NOT EXISTS idx_ugc_status_created ON ugc_games (status, created_at DESC)',
  'CREATE INDEX IF NOT EXISTS idx_ugc_ip_time ON ugc_games (ip_hash, created_at DESC)',
  `CREATE TABLE IF NOT EXISTS ugc_authors (
    code       TEXT PRIMARY KEY,
    name       TEXT NOT NULL,
    key_hash   TEXT NOT NULL UNIQUE,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS ugc_reports (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id    TEXT NOT NULL,
    reason     TEXT NOT NULL DEFAULT '',
    ip_hash    TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL,
    resolved_at INTEGER
  )`,
  'CREATE INDEX IF NOT EXISTS idx_ugc_reports_game ON ugc_reports (game_id, created_at DESC)',
  'CREATE INDEX IF NOT EXISTS idx_ugc_reports_ip ON ugc_reports (ip_hash, created_at DESC)',
  // admin 取待審全文的 audit log（review-html）：只記件號/結果/ip 雜湊，
  // 不存 token、原始 IP 或 html；同時當 rate limit 計數來源。
  `CREATE TABLE IF NOT EXISTS ugc_admin_audit (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id    TEXT NOT NULL DEFAULT '',
    action     TEXT NOT NULL,
    result     TEXT NOT NULL,
    ip_hash    TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL
  )`,
  'CREATE INDEX IF NOT EXISTS idx_ugc_audit_ip_time ON ugc_admin_audit (ip_hash, action, created_at DESC)',
  // 防洪：更新限流計數（update 原本不限流，作者可無限 churn 待審）
  `CREATE TABLE IF NOT EXISTS ugc_update_log (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id     TEXT NOT NULL,
    author_code TEXT NOT NULL DEFAULT '',
    created_at  INTEGER NOT NULL
  )`,
  'CREATE INDEX IF NOT EXISTS idx_ugc_update_author ON ugc_update_log (author_code, created_at DESC)',
  'CREATE INDEX IF NOT EXISTS idx_ugc_update_game ON ugc_update_log (game_id, created_at DESC)',
];

const UGC_ALTER_COLUMNS = [
  'author_code TEXT',
  'claim_hash TEXT',
  'version INTEGER NOT NULL DEFAULT 1',
  'pending_html TEXT',
  'pending_flags TEXT',
  'pending_at INTEGER',
  'removed_at INTEGER',
  'updated_at INTEGER',
  // 防洪（2026-12-27）：kind=game|message|null（未分類視同 game 曝光，
  // 新投稿由 classifyKind 預分類、審核員可覆寫）；pending_kind 新版待審分類；
  // content_hash 正規化內容雜湊（精確重複偵測）；author_key 正規化作者名（額度計數）
  'kind TEXT',
  'pending_kind TEXT',
  'content_hash TEXT',
  'author_key TEXT',
];

const ugcReadyDbs = new WeakMap();
export function ensureUgcTable(db) {
  let p = ugcReadyDbs.get(db);
  if (!p) {
    p = ensureUgcTableOnce(db).catch(e => { ugcReadyDbs.delete(db); throw e; });
    ugcReadyDbs.set(db, p);
  }
  return p;
}
async function ensureUgcTableOnce(db) {
  for (const sql of UGC_SCHEMA_STATEMENTS) {
    await db.prepare(sql).run();
  }
  for (const col of UGC_ALTER_COLUMNS) {
    try { await db.prepare(`ALTER TABLE ugc_games ADD COLUMN ${col}`).run(); } catch { /* 已有此欄 */ }
  }
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_ugc_author ON ugc_games (author_code, created_at DESC)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_ugc_author_key ON ugc_games (author_key, created_at DESC)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_ugc_content_hash ON ugc_games (content_hash)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_ugc_kind_status ON ugc_games (kind, status)').run();
  // 防洪欄位懶回填：舊作品補 content_hash / author_key（每冷啟動最多 200 件，
  // 補完就不再掃）。kind 不自動回填——分類是陌生人測試人工判定，
  // 舊作由審核員 classify（新投稿才有機器預分類）。
  const { results } = await db.prepare(
    `SELECT id, author, html FROM ugc_games
     WHERE content_hash IS NULL OR author_key IS NULL LIMIT 200`
  ).all();
  for (const r of results) {
    await db.prepare('UPDATE ugc_games SET content_hash = ?, author_key = ? WHERE id = ?')
      .bind(await contentHash(r.html), normalizeAuthorKey(r.author), r.id).run();
  }
}
