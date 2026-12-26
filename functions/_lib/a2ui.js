// A2UI Phase 1 短 id 分享：規格存 D1，URL 只帶 12 hex 短碼。
// 安全模型：spec 是 data, not code。伺服器重跑同一份 validator
// （a2ui/a2ui-game.js，瀏覽器與伺服器共用單一來源，不複製貼上漂移）
// + 退化模擬閘門，過了才入庫；renderer 只認 catalog 白名單 assetId，
// 沒有 URL/HTML/code 可以逃逸，所以不需人工審核佇列（與 UGC HTML 不同）。
// 內容層防線：title/author/speech 全有長度上限、冒名保留名照擋
// （官方模板原樣分享除外，用規格雜湊比對，不靠自稱）。

import '../../a2ui/a2ui-game.js';
import '../../a2ui/templates.js';
import { isReservedAuthor } from './ugc.js';

const A2UI = globalThis.JumiA2UI;
const TEMPLATES = globalThis.JUMI_TEMPLATES || {};

export const A2UI_LIMITS = {
  perIpPerDay: 30,     // 同 ip_hash 滾動 24h 新建上限（去重命中不計）
  totalMax: 50000,     // 全域列數上限，防灌爆
  gateSeeds: 20,       // 退化閘門 seed 數（頁面端同值，判定一致）
  bodyMax: 81920,      // spec 上限 64KB + JSON 包裝餘裕
};

const ID_RE = /^[a-f0-9]{12}$/;
export function isValidA2uiId(id) {
  return typeof id === 'string' && ID_RE.test(id);
}
export function newA2uiId() {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 12);
}

// 穩定序列化（鍵排序）→ 同規格不同鍵序也去重成同 id
export function canonicalSpec(spec) {
  const sort = (v) => {
    if (Array.isArray(v)) return v.map(sort);
    if (v && typeof v === 'object') {
      const out = {};
      for (const k of Object.keys(v).sort()) out[k] = sort(v[k]);
      return out;
    }
    return v;
  };
  return JSON.stringify(sort(spec));
}

export async function specHash(spec) {
  const digest = await crypto.subtle.digest(
    'SHA-256', new TextEncoder().encode('jumi-a2ui:' + canonicalSpec(spec)));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

const templateHashes = new Map(); // hash -> template name（官方模板原樣）
export async function templateNameForHash(hash) {
  if (!templateHashes.size) {
    for (const [name, spec] of Object.entries(TEMPLATES)) {
      templateHashes.set(await specHash(spec), name);
    }
  }
  return templateHashes.get(hash) || null;
}

// 靜態驗證（便宜，先跑）。回 {ok} 或 {ok:false,error,message,errors?}
export function validateShareSpec(spec) {
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
    return { ok: false, error: 'invalid_spec', message: '規格格式不對，喵。' };
  }
  const v = A2UI.validateSpec(spec);
  if (!v.ok) {
    return {
      ok: false, error: 'invalid_spec',
      message: '規格沒過 validator，喵。', errors: v.errors.slice(0, 8),
    };
  }
  return { ok: true };
}

// 退化模擬閘門（較貴，冒名等便宜檢查過了才跑；seed 數與頁面端一致，
// 頁面說 PASS 的規格伺服器不會因 seed 不同翻盤）。
export function degenerateGate(spec) {
  const gate = A2UI.degenerateReport(spec, A2UI_LIMITS.gateSeeds);
  if (!gate.pass) {
    return {
      ok: false, error: 'degenerate_gate',
      message: '退化閘門沒過：不動或亂點也能贏的遊戲不收，喵。',
      gate: {
        idle: gate.idle.median, spamCenter: gate.spamCenter.median,
        holdLeft: gate.holdLeft.median, greedy: gate.greedy.median,
      },
    };
  }
  return { ok: true, gate };
}

export function authorBlocked(spec, isOfficialTemplate) {
  const author = (spec.meta && spec.meta.author) || '';
  if (!author) return false;
  if (isOfficialTemplate) return false; // 官方模板原樣，作者欄本來就是 jumi-template
  return isReservedAuthor(author);
}

export const A2UI_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS a2ui_shares (
    id         TEXT PRIMARY KEY,  -- 12 hex 短碼
    spec_hash  TEXT NOT NULL UNIQUE,
    title      TEXT NOT NULL,
    author     TEXT NOT NULL DEFAULT '',
    spec       TEXT NOT NULL,     -- jumi-game/v1 JSON（<=64KB，validator 過）
    ip_hash    TEXT NOT NULL DEFAULT '',
    plays      INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL   -- Unix 秒
  )`,
  'CREATE INDEX IF NOT EXISTS idx_a2ui_ip_time ON a2ui_shares (ip_hash, created_at DESC)',
];

const readyDbs = new WeakMap();
export function ensureA2uiTable(db) {
  let p = readyDbs.get(db);
  if (!p) {
    p = (async () => {
      for (const sql of A2UI_SCHEMA_STATEMENTS) await db.prepare(sql).run();
    })().catch(e => { readyDbs.delete(db); throw e; });
    readyDbs.set(db, p);
  }
  return p;
}
