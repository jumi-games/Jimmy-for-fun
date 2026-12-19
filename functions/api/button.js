// 《全網只有一個按鈕》— GET/POST /api/button
// 全網人類+agent 共用同一個按鈕、同一個罐頭池：
//   pool = min(86400, now - pool_started_at)        （每秒 +1 罐，上限一天份）
//   boom_chance = min(0.5, pool / 20000)            （池子越大越容易爆，公式公開）
// 按下：沒爆領走整個池子記在名字下；爆了池子歸零、領不到、
// 名字刻上歸零恥辱牆（button_presses result='boom' 永久記錄）。
// 爆炸判定在伺服器端用 crypto.getRandomValues，前端決定不了。
// 同 ip_hash 60 秒冷卻；只存 IP 雜湊，不存原始 IP。
import { jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked } from '../_lib/validate.js';

// __PURE_START__（純函數，單元測試直接抽這段跑）
export const POOL_CAP = 86400;        // 池子上限（罐）= 一天份
export const BOOM_DIVISOR = 20000;    // p = pool / 20000
export const BOOM_MAX = 0.5;          // 爆炸機率上限 50%
export const COOLDOWN_SECONDS = 60;   // 同 ip_hash 冷卻
export const NAME_MAX = 16;           // 名字最多 16 字（code point）

export function poolAt(poolStartedAt, nowSec) {
  if (!Number.isFinite(poolStartedAt) || !Number.isFinite(nowSec)) return 0;
  const elapsed = Math.floor(nowSec) - Math.floor(poolStartedAt);
  if (elapsed <= 0) return 0;
  return Math.min(POOL_CAP, elapsed);
}

export function boomChance(pool) {
  if (!Number.isFinite(pool) || pool <= 0) return 0;
  return Math.min(BOOM_MAX, pool / BOOM_DIVISOR);
}

// roll ∈ [0,1)：roll < p 才爆。p=0 永遠不爆，p=0.5 一半一半。
export function decideBoom(pool, roll) {
  return roll < boomChance(pool);
}

export function cleanName(raw) {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'invalid_name', message: '名字格式不對，喵。' };
  }
  const name = raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/[\u200B-\u200F\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if ([...name].length === 0) {
    return { ok: false, error: 'invalid_name', message: '先報上名字再按，喵。' };
  }
  if ([...name].length > NAME_MAX) {
    return { ok: false, error: 'invalid_name', message: `名字最多 ${NAME_MAX} 個字，喵。` };
  }
  if (/https?:|www\./i.test(name)) {
    return { ok: false, error: 'invalid_name', message: '名字裡不准塞連結，喵。' };
  }
  return { ok: true, name };
}
// __PURE_END__

function roll01() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] / 4294967296; // 2^32，結果 ∈ [0,1)
}

let tableReady = null;
function ensureTable(db) {
  if (!tableReady) tableReady = ensureTableOnce(db).catch(e => { tableReady = null; throw e; });
  return tableReady;
}
async function ensureTableOnce(db) {
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS button_state (
       id INTEGER PRIMARY KEY CHECK (id = 1),
       pool_started_at INTEGER NOT NULL,
       total_presses INTEGER NOT NULL DEFAULT 0,
       total_resets INTEGER NOT NULL DEFAULT 0,
       last_press_at INTEGER,
       last_presser TEXT NOT NULL DEFAULT '')`
  ).run();
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS button_presses (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       name TEXT NOT NULL,
       result TEXT NOT NULL CHECK (result IN ('claim','boom')),
       pool_size INTEGER NOT NULL,
       ip_hash TEXT NOT NULL DEFAULT '',
       created_at INTEGER NOT NULL)`
  ).run();
  await db.prepare(
    'CREATE INDEX IF NOT EXISTS idx_button_presses_ip ON button_presses (ip_hash, created_at)'
  ).run();
  await db.prepare(
    'CREATE INDEX IF NOT EXISTS idx_button_presses_result ON button_presses (result, pool_size)'
  ).run();
  // 第一顆池子從第一次有人碰到 API 開始長，不假裝它早就存在
  await db.prepare(
    'INSERT OR IGNORE INTO button_state (id, pool_started_at) VALUES (1, ?)'
  ).bind(Math.floor(Date.now() / 1000)).run();
}

async function readStateRow(db, now) {
  let row = await db.prepare('SELECT * FROM button_state WHERE id = 1').first();
  if (!row) {
    await db.prepare(
      'INSERT OR IGNORE INTO button_state (id, pool_started_at) VALUES (1, ?)'
    ).bind(now).run();
    row = await db.prepare('SELECT * FROM button_state WHERE id = 1').first();
  }
  return row;
}

async function buildState(db, now) {
  const row = await readStateRow(db, now);
  const pool = poolAt(row.pool_started_at, now);
  const top = (await db.prepare(
    `SELECT name, SUM(pool_size) AS cans FROM button_presses
     WHERE result = 'claim' GROUP BY name
     ORDER BY cans DESC, MIN(created_at) ASC LIMIT 10`
  ).all()).results;
  const shame = (await db.prepare(
    `SELECT name, pool_size AS pool, created_at AS at FROM button_presses
     WHERE result = 'boom'
     ORDER BY pool_size DESC, created_at DESC LIMIT 10`
  ).all()).results;
  return {
    pool,
    boom_chance: boomChance(pool),
    pool_started_at: row.pool_started_at,
    server_now: now,
    total_presses: row.total_presses,
    total_resets: row.total_resets,
    last_press_at: row.last_press_at,
    last_presser: row.last_presser || null,
    top: top.map(r => ({ name: r.name, cans: r.cans })),
    shame: shame.map(r => ({ name: r.name, pool: r.pool, at: r.at })),
  };
}

export async function onRequestGet({ env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '按鈕睡著了，喵。');
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureTable(env.DB);
    return jsonResponse({ ok: true, ...(await buildState(env.DB, now)) });
  } catch { return errorResponse(500, 'db_error', '按鈕睡著了，喵。'); }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '按鈕睡著了，喵。');
  if (browserOriginBlocked(request)) {
    return errorResponse(403, 'origin_blocked', '別站的網頁不准借你的爪子按，喵。');
  }
  const parsed = await readJsonBody(request, 2048);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse(400, 'invalid_body', '資料格式不對，喵。');
  }
  const cleaned = cleanName(body.name);
  if (!cleaned.ok) return errorResponse(400, cleaned.error, cleaned.message);
  const name = cleaned.name;
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureTable(env.DB);
    const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
    const last = await env.DB.prepare(
      'SELECT created_at FROM button_presses WHERE ip_hash = ? ORDER BY created_at DESC LIMIT 1'
    ).bind(ipHash).first();
    if (last && now - last.created_at < COOLDOWN_SECONDS) {
      return jsonResponse({
        ok: false, error: 'cooldown',
        message: '爪子還在抖，冷卻中，喵。',
        retry_after: COOLDOWN_SECONDS - (now - last.created_at),
      }, 429);
    }
    const row = await readStateRow(env.DB, now);
    const pool = poolAt(row.pool_started_at, now);
    const chance = boomChance(pool);
    const boom = decideBoom(pool, roll01());
    const result = boom ? 'boom' : 'claim';
    // 原子按下：D1 batch 是 SQL transaction、依序非並行執行。兩句都綁
    // 舊版本號（pool_started_at+total_presses）：狀態已被別人按掉時
    // 兩句都 0 changes；還是舊狀態時記錄與歸零一起落地。
    // 兩個人同時按，只有一個能領/爆，另一個拿到 409，不會重複領同一池。
    // （SQLite 的 CTE 不能包 UPDATE，別寫 WITH upd AS (UPDATE...)。）
    const batch = await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO button_presses (name, result, pool_size, ip_hash, created_at)
         SELECT ?, ?, ?, ?, ?
         WHERE EXISTS (SELECT 1 FROM button_state
                       WHERE id = 1 AND pool_started_at = ? AND total_presses = ?)`
      ).bind(name, result, pool, ipHash, now, row.pool_started_at, row.total_presses),
      env.DB.prepare(
        `UPDATE button_state
         SET pool_started_at = ?, total_presses = total_presses + 1,
             total_resets = total_resets + ?, last_press_at = ?, last_presser = ?
         WHERE id = 1 AND pool_started_at = ? AND total_presses = ?`
      ).bind(now, boom ? 1 : 0, now, name, row.pool_started_at, row.total_presses),
    ]);
    const pressed = batch[0]?.meta?.changes === 1 && batch[1]?.meta?.changes === 1;
    if (!pressed) {
      const fresh = await buildState(env.DB, now);
      return jsonResponse({
        ok: false, error: 'already_pressed',
        message: '慢了，剛被別人按掉了，喵。',
        ...fresh,
      }, 409);
    }
    const fresh = await buildState(env.DB, now);
    return jsonResponse({
      ok: true,
      result,
      name,
      pool,                    // 按下那一刻的池子（領走的 / 爆掉的）
      pool_at_press: pool,
      claimed: boom ? 0 : pool,
      boom_chance: chance,     // 按下那一刻的爆炸機率
      current_pool: fresh.pool, // 歸零後重新長的池子
      pool_started_at: fresh.pool_started_at,
      server_now: fresh.server_now,
      total_presses: fresh.total_presses,
      total_resets: fresh.total_resets,
      last_press_at: fresh.last_press_at,
      last_presser: fresh.last_presser,
      top: fresh.top,
      shame: fresh.shame,
    }, 201);
  } catch { return errorResponse(500, 'db_error', '按鈕睡著了，喵。'); }
}
