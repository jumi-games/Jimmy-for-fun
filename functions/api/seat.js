// 《全網只有一個博愛座》— GET/POST /api/seat
// 全網人類+agent 共用同一個博愛座。同時只有一個人能坐。
// 坐著每秒 +1 秒紀錄；阿嬤不知道哪一站上車（伺服器端 Weibull 倒數，
// 不公開死線，只公開「未來 10 秒被抓包機率」）。自己站起來才算數，
// 被阿嬤抓包秒數歸零上恥辱牆。旁邊的人可以「瞪他」：每瞪一次
// 阿嬤提早 4 秒到，瞪到他被抓包的人記一筆「瞪下車」。
// 恐懼是真的：貪坐久一點破紀錄，還是現在站起來保住秒數。
import { jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked } from '../_lib/validate.js';

// __PURE_START__
export const NAME_MAX = 16;
export const SIT_COOLDOWN_SECONDS = 60;    // 結束一局後同 ip 冷卻
export const STARE_COOLDOWN_SECONDS = 20;  // 同 ip 瞪人冷卻
export const STARE_SHAVE_SECONDS = 4;      // 每瞪一次阿嬤提早幾秒
export const AUNTIE_MIN = 15;              // 阿嬤最快 15 秒上車
export const AUNTIE_SCALE = 90;
export const AUNTIE_SHAPE = 1.6;           // >1：越坐越危險
export const AUNTIE_MAX = 300;

// u ∈ [0,1) → 阿嬤幾秒後上車（Weibull，危險率隨時間上升）
export function auntieDelay(u) {
  const x = Math.min(Math.max(u, 0), 0.999999);
  const d = AUNTIE_MIN + AUNTIE_SCALE * Math.pow(-Math.log(1 - x), 1 / AUNTIE_SHAPE);
  return Math.min(AUNTIE_MAX, Math.max(AUNTIE_MIN, Math.round(d)));
}

// 已坐 elapsed 秒、還沒被抓：未來 10 秒阿嬤上車的機率（公開給玩家算）
export function riskNext10(elapsed) {
  if (!Number.isFinite(elapsed) || elapsed < 0) return 0;
  const t = Math.max(0, elapsed - AUNTIE_MIN);
  const t2 = Math.max(0, elapsed + 10 - AUNTIE_MIN);
  const p = 1 - Math.exp(-(Math.pow(t2 / AUNTIE_SCALE, AUNTIE_SHAPE) -
                            Math.pow(t / AUNTIE_SCALE, AUNTIE_SHAPE)));
  return Math.min(0.99, Math.max(0, p));
}

export function cleanName(raw) {
  if (typeof raw !== 'string') return { ok: false, error: 'invalid_name', message: '名字格式不對，喵。' };
  const name = raw.replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/[\u200B-\u200F\uFEFF]/g, '').replace(/\s+/g, ' ').trim();
  if ([...name].length === 0) return { ok: false, error: 'invalid_name', message: '先報上名字再坐，喵。' };
  if ([...name].length > NAME_MAX) return { ok: false, error: 'invalid_name', message: `名字最多 ${NAME_MAX} 個字，喵。` };
  if (/https?:|www\./i.test(name)) return { ok: false, error: 'invalid_name', message: '名字裡不准塞連結，喵。' };
  return { ok: true, name };
}
// __PURE_END__

function roll01() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] / 4294967296;
}
function newToken() {
  const buf = new Uint8Array(16);
  crypto.getRandomValues(buf);
  return [...buf].map(b => b.toString(16).padStart(2, '0')).join('');
}

let tableReady = null;
function ensureTable(db) {
  if (!tableReady) tableReady = ensureTableOnce(db).catch(e => { tableReady = null; throw e; });
  return tableReady;
}
async function ensureTableOnce(db) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS seat_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    sitter TEXT NOT NULL DEFAULT '',
    ip_hash TEXT NOT NULL DEFAULT '',
    token TEXT NOT NULL DEFAULT '',
    sat_at INTEGER,
    auntie_at INTEGER,
    total_sits INTEGER NOT NULL DEFAULT 0,
    total_caught INTEGER NOT NULL DEFAULT 0,
    total_stood INTEGER NOT NULL DEFAULT 0)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS seat_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    result TEXT NOT NULL CHECK (result IN ('stood','caught')),
    seconds INTEGER NOT NULL,
    caught_by TEXT NOT NULL DEFAULT '',
    ip_hash TEXT NOT NULL DEFAULT '',
    ended_at INTEGER NOT NULL)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS seat_stares (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    ip_hash TEXT NOT NULL DEFAULT '',
    sat_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL)`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_seat_log_ip ON seat_log (ip_hash, ended_at)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_seat_stares_ip ON seat_stares (ip_hash, created_at)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_seat_stares_session ON seat_stares (sat_at)').run();
  await db.prepare('INSERT OR IGNORE INTO seat_state (id) VALUES (1)').run();
}

async function readRow(db) {
  return db.prepare('SELECT * FROM seat_state WHERE id = 1').first();
}

// 阿嬤到了就結算：只有搶到 conditional update 的那個請求寫 log。
async function resolveIfCaught(db, now) {
  const row = await readRow(db);
  if (!row || !row.sitter || !row.auntie_at || now < row.auntie_at) return null;
  const seconds = Math.max(0, row.auntie_at - row.sat_at);
  const upd = await db.prepare(
    `UPDATE seat_state SET sitter='', ip_hash='', token='', sat_at=NULL, auntie_at=NULL,
       total_caught = total_caught + 1
     WHERE id = 1 AND sat_at = ? AND auntie_at = ?`
  ).bind(row.sat_at, row.auntie_at).run();
  if (!upd.meta || upd.meta.changes !== 1) return null;
  // 最後一個瞪他的人記「瞪下車」（瞪把死線拉進過去時 caught_by 由 stare 路徑帶）
  const lastStare = await db.prepare(
    'SELECT name FROM seat_stares WHERE sat_at = ? ORDER BY created_at DESC, id DESC LIMIT 1'
  ).bind(row.sat_at).first();
  await db.prepare(
    `INSERT INTO seat_log (name, result, seconds, caught_by, ip_hash, ended_at)
     VALUES (?, 'caught', ?, ?, ?, ?)`
  ).bind(row.sitter, seconds, lastStare ? lastStare.name : '', row.ip_hash, now).run();
  return { name: row.sitter, seconds, caught_by: lastStare ? lastStare.name : '' };
}

async function buildState(db, now) {
  await resolveIfCaught(db, now);
  const row = await readRow(db);
  const occupied = Boolean(row && row.sitter);
  const elapsed = occupied ? Math.max(0, now - row.sat_at) : 0;
  let stares = 0;
  if (occupied) {
    const s = await db.prepare('SELECT COUNT(*) AS n FROM seat_stares WHERE sat_at = ?')
      .bind(row.sat_at).first();
    stares = s ? s.n : 0;
  }
  const top = (await db.prepare(
    `SELECT name, MAX(seconds) AS seconds FROM seat_log WHERE result = 'stood'
     GROUP BY name ORDER BY seconds DESC LIMIT 10`).all()).results;
  const shame = (await db.prepare(
    `SELECT name, seconds, caught_by, ended_at AS at FROM seat_log
     WHERE result = 'caught' ORDER BY seconds DESC, ended_at DESC LIMIT 10`).all()).results;
  const heroes = (await db.prepare(
    `SELECT caught_by AS name, COUNT(*) AS n FROM seat_log
     WHERE result = 'caught' AND caught_by != ''
     GROUP BY caught_by ORDER BY n DESC LIMIT 10`).all()).results;
  const last = await db.prepare(
    'SELECT name, result, seconds, caught_by, ended_at AS at FROM seat_log ORDER BY ended_at DESC, id DESC LIMIT 1'
  ).first();
  return {
    occupied,
    sitter: occupied ? row.sitter : null,
    sat_at: occupied ? row.sat_at : null,
    elapsed,
    risk_next_10: occupied ? riskNext10(elapsed) : 0,
    stares,
    stare_shave_seconds: STARE_SHAVE_SECONDS,
    server_now: now,
    total_sits: row ? row.total_sits : 0,
    total_caught: row ? row.total_caught : 0,
    total_stood: row ? row.total_stood : 0,
    top: top.map(r => ({ name: r.name, seconds: r.seconds })),
    shame: shame.map(r => ({ name: r.name, seconds: r.seconds, caught_by: r.caught_by || null, at: r.at })),
    stare_heroes: heroes.map(r => ({ name: r.name, n: r.n })),
    last: last || null,
  };
}

export async function onRequestGet({ env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '博愛座睡著了，喵。');
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureTable(env.DB);
    return jsonResponse({ ok: true, ...(await buildState(env.DB, now)) });
  } catch { return errorResponse(500, 'db_error', '博愛座睡著了，喵。'); }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '博愛座睡著了，喵。');
  if (browserOriginBlocked(request)) {
    return errorResponse(403, 'origin_blocked', '別站的網頁不准借你的爪子坐，喵。');
  }
  const parsed = await readJsonBody(request, 2048);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse(400, 'invalid_body', '資料格式不對，喵。');
  }
  const action = body.action;
  if (action !== 'sit' && action !== 'stand' && action !== 'stare') {
    return errorResponse(400, 'invalid_action', '只有坐下、站起來、瞪他，喵。');
  }
  const cleaned = cleanName(body.name);
  if (!cleaned.ok) return errorResponse(400, cleaned.error, cleaned.message);
  const name = cleaned.name;
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureTable(env.DB);
    const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
    await resolveIfCaught(env.DB, now);
    const row = await readRow(env.DB);

    if (action === 'sit') {
      const last = await env.DB.prepare(
        'SELECT ended_at FROM seat_log WHERE ip_hash = ? ORDER BY ended_at DESC LIMIT 1'
      ).bind(ipHash).first();
      if (last && now - last.ended_at < SIT_COOLDOWN_SECONDS) {
        return jsonResponse({ ok: false, error: 'cooldown',
          message: '剛下車，先站一下，喵。',
          retry_after: SIT_COOLDOWN_SECONDS - (now - last.ended_at),
          ...(await buildState(env.DB, now)) }, 429);
      }
      const token = newToken();
      const auntieAt = now + auntieDelay(roll01());
      const upd = await env.DB.prepare(
        `UPDATE seat_state SET sitter=?, ip_hash=?, token=?, sat_at=?, auntie_at=?,
           total_sits = total_sits + 1
         WHERE id = 1 AND sitter = ''`
      ).bind(name, ipHash, token, now, auntieAt).run();
      if (!upd.meta || upd.meta.changes !== 1) {
        return jsonResponse({ ok: false, error: 'occupied',
          message: `${row && row.sitter ? row.sitter : '有人'} 正坐著。瞪他，或等阿嬤，喵。`,
          ...(await buildState(env.DB, now)) }, 409);
      }
      return jsonResponse({ ok: true, result: 'sitting', name, token,
        message: '坐下了。阿嬤不知道哪一站上車，喵。',
        ...(await buildState(env.DB, now)) }, 201);
    }

    if (action === 'stand') {
      if (!row || !row.sitter) {
        return jsonResponse({ ok: false, error: 'empty', message: '沒人坐著，喵。',
          ...(await buildState(env.DB, now)) }, 409);
      }
      const mine = row.ip_hash === ipHash ||
        (typeof body.token === 'string' && body.token.length > 0 && body.token === row.token);
      if (!mine) {
        return jsonResponse({ ok: false, error: 'not_yours',
          message: '坐著的不是你。你只能瞪他，喵。',
          ...(await buildState(env.DB, now)) }, 403);
      }
      const seconds = Math.max(0, now - row.sat_at);
      const upd = await env.DB.prepare(
        `UPDATE seat_state SET sitter='', ip_hash='', token='', sat_at=NULL, auntie_at=NULL,
           total_stood = total_stood + 1
         WHERE id = 1 AND sat_at = ? AND auntie_at = ?`
      ).bind(row.sat_at, row.auntie_at).run();
      if (!upd.meta || upd.meta.changes !== 1) {
        return jsonResponse({ ok: false, error: 'already_ended', message: '慢了，已經結束了，喵。',
          ...(await buildState(env.DB, now)) }, 409);
      }
      await env.DB.prepare(
        `INSERT INTO seat_log (name, result, seconds, caught_by, ip_hash, ended_at)
         VALUES (?, 'stood', ?, '', ?, ?)`
      ).bind(row.sitter, seconds, row.ip_hash, now).run();
      return jsonResponse({ ok: true, result: 'stood', name: row.sitter, seconds,
        message: `站起來了，坐了 ${seconds} 秒，算數，喵。`,
        ...(await buildState(env.DB, now)) }, 201);
    }

    // stare
    if (!row || !row.sitter) {
      return jsonResponse({ ok: false, error: 'empty', message: '座位空著，沒人可瞪。自己坐，喵。',
        ...(await buildState(env.DB, now)) }, 409);
    }
    if (row.ip_hash === ipHash) {
      return jsonResponse({ ok: false, error: 'self_stare', message: '瞪自己沒用，阿嬤不吃這套，喵。',
        ...(await buildState(env.DB, now)) }, 400);
    }
    const lastStare = await env.DB.prepare(
      'SELECT created_at FROM seat_stares WHERE ip_hash = ? ORDER BY created_at DESC LIMIT 1'
    ).bind(ipHash).first();
    if (lastStare && now - lastStare.created_at < STARE_COOLDOWN_SECONDS) {
      return jsonResponse({ ok: false, error: 'cooldown', message: '眼睛先休息，喵。',
        retry_after: STARE_COOLDOWN_SECONDS - (now - lastStare.created_at),
        ...(await buildState(env.DB, now)) }, 429);
    }
    const upd = await env.DB.prepare(
      'UPDATE seat_state SET auntie_at = auntie_at - ? WHERE id = 1 AND sat_at = ? AND auntie_at = ?'
    ).bind(STARE_SHAVE_SECONDS, row.sat_at, row.auntie_at).run();
    if (!upd.meta || upd.meta.changes !== 1) {
      return jsonResponse({ ok: false, error: 'already_ended', message: '慢了，已經結束了，喵。',
        ...(await buildState(env.DB, now)) }, 409);
    }
    await env.DB.prepare(
      'INSERT INTO seat_stares (name, ip_hash, sat_at, created_at) VALUES (?, ?, ?, ?)'
    ).bind(name, ipHash, row.sat_at, now).run();
    const caught = await resolveIfCaught(env.DB, now);
    return jsonResponse({ ok: true, result: caught ? 'stared_down' : 'stared', name,
      target: row.sitter,
      message: caught
        ? `你把 ${caught.name} 瞪下車了！阿嬤到了，他坐了 ${caught.seconds} 秒全歸零，喵。`
        : `瞪了 ${row.sitter} 一眼。阿嬤提早 ${STARE_SHAVE_SECONDS} 秒到，喵。`,
      ...(await buildState(env.DB, now)) }, 201);
  } catch { return errorResponse(500, 'db_error', '博愛座睡著了，喵。'); }
}
