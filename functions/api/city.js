// 《焗米貓城》共享城市層 — GET/POST /api/city
// 一座城、一個真相：市民進出、城市事件帳本、幸福/稅收指標住在 D1（city_* 表）；
// 金庫與博愛座不複製第二份——動作轉發既有 /api/button、/api/seat 結算函式，
// 結果寫進城市事件帳本，全城看得到後果（停電、熱鬧、刻名）。
// 寫入一律要 idempotency_key（heartbeat 除外）；同鍵重送回放原回應、不重複結算。
// 冷卻與每日上限在 server 強制；IP 只存雜湊。
import { jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked } from '../_lib/validate.js';
import { onRequestPost as buttonPost, onRequestGet as buttonGet, cleanName as buttonCleanName } from './button.js';
import { onRequestPost as seatPost, onRequestGet as seatGet } from './seat.js';
import { onRequestGet as canLeaderboardGet } from './can/leaderboard.js';

// __PURE_START__（純函數，單元測試直接抽這段跑）
export const DISTRICTS = ['vault', 'station', 'arena', 'housing', 'market', 'harbor', 'nightmarket', 'nest'];
export const RESERVED_NAMES = ['焗米', '市長', 'jumi', 'admin', 'official', 'system', '官方', '管理員'];
export const COOLDOWNS = { // 秒，同市民同動作
  enter: 300, leave: 60, rub: 45, fish: 25, market_buy: 15,
  nightmarket_buy: 15, nest_sleep: 600, house_visit: 3600, vault_press: 600, vault_plant: 3600,
};
export const DAILY_CAPS = { rub_cans: 60, fish: 24, market_buy: 20, nightmarket_buy: 20, house_visit: 10 };

export function taipeiParts(nowSec) {
  const d = new Date((nowSec + 8 * 3600) * 1000);
  const date = d.toISOString().slice(0, 10);
  return { date, hour: d.getUTCHours(), minute: d.getUTCMinutes() };
}
// 天氣：seed(台北日期+時段)+真實時間程序生成。誠實標示來源，不是即時氣象。
export function weatherFor(dateTaipei, hour) {
  let h = 2166136261;
  const s = `jumi-city-weather:${dateTaipei}:${Math.floor(hour / 3)}`;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  const r = ((h >>> 0) % 1000) / 1000;
  const condition = r < 0.45 ? 'clear' : r < 0.7 ? 'cloud' : r < 0.88 ? 'rain' : 'wind';
  const wave = condition === 'wind' ? 3 : condition === 'rain' ? 2 : condition === 'cloud' ? 1 : 0;
  return { condition, wave, source: 'seed+台北時間程序生成（非即時氣象）' };
}
export function nightMarketOpen(hour) { return hour >= 17 || hour < 1; }
// 市場物價隨金庫池走：池越滿全城越有錢、物價越貴（真連動，不是裝飾數字）
export function marketPrice(pool) {
  const p = Number.isFinite(pool) ? Math.max(0, pool) : 0;
  return Math.max(2, Math.min(30, 2 + Math.floor(p / 3000)));
}
export function nightMarketPrice(pool) { return Math.max(1, marketPrice(pool) - 2); }
// 班次結算：server 算幸福變化與稅收，不信 client 自報 delta
export function rubSettlement(satisfied, left) {
  const s = Math.max(0, Math.min(26, Math.floor(satisfied) || 0));
  const l = Math.max(0, Math.min(20, Math.floor(left) || 0));
  return {
    satisfied: s, left: l,
    happiness_delta: Math.max(-10, Math.min(10, s * 2 - l * 3)),
    cans: s, tax: Math.floor(s / 5),
  };
}
export function decayHappiness(h, updatedAt, now) {
  const hours = Math.max(0, (now - updatedAt) / 3600);
  const moved = h + Math.sign(50 - h) * Math.min(Math.abs(50 - h), hours * 2);
  return Math.round(Math.max(0, Math.min(100, moved)));
}
export function cleanCityName(raw) {
  const c = buttonCleanName(raw);
  if (!c.ok) return c;
  const lower = c.name.toLowerCase();
  if (RESERVED_NAMES.some(w => lower.startsWith(w))) {
    return { ok: false, error: 'reserved_name', message: '這個名字是市長的，換一個，喵。' };
  }
  return c;
}
export function fishCatchChance(wave) { return [0.75, 0.65, 0.5, 0.35][Math.max(0, Math.min(3, wave | 0))]; }
// __PURE_END__

let tableReady = null;
function ensureTable(db) {
  if (!tableReady) tableReady = ensureTableOnce(db).catch(e => { tableReady = null; throw e; });
  return tableReady;
}
async function ensureTableOnce(db) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS city_citizens (
    name_key TEXT PRIMARY KEY, name TEXT NOT NULL,
    kind TEXT NOT NULL DEFAULT 'human' CHECK (kind IN ('human','agent')),
    cans INTEGER NOT NULL DEFAULT 0, visits INTEGER NOT NULL DEFAULT 0,
    rubs INTEGER NOT NULL DEFAULT 0, district TEXT NOT NULL DEFAULT 'vault',
    first_seen_at INTEGER NOT NULL, last_seen_at INTEGER NOT NULL)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS city_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT NOT NULL,
    actor TEXT NOT NULL DEFAULT '', district TEXT NOT NULL DEFAULT '',
    detail TEXT NOT NULL DEFAULT '{}', ip_hash TEXT NOT NULL DEFAULT '',
    idem_key TEXT UNIQUE, created_at INTEGER NOT NULL)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS city_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    happiness INTEGER NOT NULL DEFAULT 50, tax_cans INTEGER NOT NULL DEFAULT 0,
    blackout_until INTEGER, version INTEGER NOT NULL DEFAULT 1,
    updated_at INTEGER NOT NULL DEFAULT 0)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS city_idem (
    key TEXT PRIMARY KEY, response TEXT NOT NULL, created_at INTEGER NOT NULL)`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_city_events_time ON city_events (created_at DESC)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_city_events_actor ON city_events (actor, type, created_at DESC)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_city_citizens_seen ON city_citizens (last_seen_at DESC)').run();
  await db.prepare('INSERT OR IGNORE INTO city_state (id, updated_at) VALUES (1, ?)')
    .bind(Math.floor(Date.now() / 1000)).run();
}

async function readCityState(db, now) {
  let row = await db.prepare('SELECT * FROM city_state WHERE id = 1').first();
  if (!row) {
    await db.prepare('INSERT OR IGNORE INTO city_state (id, updated_at) VALUES (1, ?)').bind(now).run();
    row = await db.prepare('SELECT * FROM city_state WHERE id = 1').first();
  }
  return row;
}

// 套用城市指標變化（幸福先衰減再加減、稅收累計、停電截止、version+1）
async function applyCityDelta(db, now, { happiness = 0, tax = 0, blackoutUntil = undefined } = {}) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const row = await readCityState(db, now);
    const h = Math.max(0, Math.min(100, decayHappiness(row.happiness, row.updated_at, now) + happiness));
    const blackout = blackoutUntil === undefined ? row.blackout_until : blackoutUntil;
    const r = await db.prepare(
      `UPDATE city_state SET happiness = ?, tax_cans = tax_cans + ?, blackout_until = ?,
         version = version + 1, updated_at = ? WHERE id = 1 AND version = ?`
    ).bind(h, tax, blackout, now, row.version).run();
    if (r && r.meta && r.meta.changes > 0) return readCityState(db, now);
    // version 被別人搶先改了：重讀重算，不假裝 delta 已套用
  }
  return readCityState(db, now);
}

async function logEvent(db, now, type, actor, district, detail, ipHash, idemKey) {
  const r = await db.prepare(
    `INSERT INTO city_events (type, actor, district, detail, ip_hash, idem_key, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).bind(type, actor, district || '', JSON.stringify(detail || {}), ipHash || '', idemKey || null, now).run();
  return r && r.meta ? r.meta.last_row_id : null;
}

async function lastEventAt(db, actor, type) {
  const row = await db.prepare(
    'SELECT created_at FROM city_events WHERE LOWER(actor) = LOWER(?) AND type = ? ORDER BY created_at DESC LIMIT 1'
  ).bind(actor, type).first();
  return row ? row.created_at : 0;
}
async function todayCount(db, actor, type, dayStart) {
  const row = await db.prepare(
    'SELECT COUNT(*) AS n FROM city_events WHERE LOWER(actor) = LOWER(?) AND type = ? AND created_at >= ?'
  ).bind(actor, type, dayStart).first();
  return row ? row.n : 0;
}
function taipeiDayStart(now) {
  const { date } = taipeiParts(now);
  return Math.floor(Date.parse(date + 'T00:00:00+08:00') / 1000);
}

async function upsertCitizen(db, now, name, kind, district) {
  const key = name.toLowerCase();
  const prev = await db.prepare('SELECT * FROM city_citizens WHERE name_key = ?').bind(key).first();
  await db.prepare(
    `INSERT INTO city_citizens (name_key, name, kind, visits, district, first_seen_at, last_seen_at)
     VALUES (?, ?, ?, 1, ?, ?, ?)
     ON CONFLICT(name_key) DO UPDATE SET
       district = excluded.district, last_seen_at = excluded.last_seen_at`
  ).bind(key, name, kind, district || 'vault', now, now).run();
  const citizen = await db.prepare('SELECT * FROM city_citizens WHERE name_key = ?').bind(key).first();
  return { citizen, prevLastSeen: prev ? prev.last_seen_at : null };
}

async function subJson(handler, request, env) {
  try {
    const res = await handler({ request, env });
    return { status: res.status, data: await res.json() };
  } catch { return { status: 503, data: { ok: false, error: 'adapter_unavailable' } }; }
}
function syntheticPost(url, body, origRequest) {
  const headers = { 'content-type': 'application/json' };
  const ip = origRequest.headers.get('cf-connecting-ip');
  if (ip) headers['cf-connecting-ip'] = ip;
  const origin = origRequest.headers.get('origin');
  if (origin) headers['origin'] = origin;
  return new Request(url, { method: 'POST', headers, body: JSON.stringify(body) });
}

async function buildState(db, env, request, now) {
  const row = await readCityState(db, now);
  const tp = taipeiParts(now);
  const weather = weatherFor(tp.date, tp.hour);
  const [vault, seat, champAgent, champHuman] = await Promise.all([
    subJson(buttonGet, new Request('https://city.internal/api/button'), env),
    subJson(seatGet, new Request('https://city.internal/api/seat'), env),
    subJson(canLeaderboardGet, new Request(
      `https://city.internal/api/can/leaderboard?mode=daily&date=${tp.date}&group=llm-agent`), env),
    subJson(canLeaderboardGet, new Request(
      `https://city.internal/api/can/leaderboard?mode=daily&date=${tp.date}&group=human`), env),
  ]);
  const pool = vault.data && vault.data.ok ? vault.data.pool : 0;
  const events = (await db.prepare(
    'SELECT id, type, actor, district, detail, created_at FROM city_events ORDER BY id DESC LIMIT 20'
  ).all()).results.map(e => {
    let detail = {}; try { detail = JSON.parse(e.detail); } catch {}
    return { id: e.id, type: e.type, actor: e.actor, district: e.district, detail, at: e.created_at };
  });
  const citizens = (await db.prepare(
    `SELECT name, kind, cans, visits, district, last_seen_at FROM city_citizens
     ORDER BY last_seen_at DESC LIMIT 12`
  ).all()).results;
  const total = await db.prepare('SELECT COUNT(*) AS n FROM city_citizens').first();
  const todayEvents = await db.prepare(
    'SELECT COUNT(*) AS n FROM city_events WHERE created_at >= ?'
  ).bind(taipeiDayStart(now)).first();
  const champOf = r => (r.data && r.data.leaderboard && r.data.leaderboard[0])
    ? { name: r.data.leaderboard[0].name, score: r.data.leaderboard[0].score } : null;
  return {
    ok: true, server_now: now, date_taipei: tp.date, taipei_hour: tp.hour,
    seed_label: `jumi-city-${tp.date}`,
    happiness: decayHappiness(row.happiness, row.updated_at, now),
    tax_cans: row.tax_cans, city_version: row.version,
    blackout_until: row.blackout_until && row.blackout_until > now ? row.blackout_until : null,
    weather, nightmarket_open: nightMarketOpen(tp.hour),
    market_price: marketPrice(pool), nightmarket_price: nightMarketPrice(pool),
    vault: vault.data && vault.data.ok ? {
      pool: vault.data.pool, press_chance: vault.data.press_chance,
      bomb: vault.data.bomb ? { planter: vault.data.bomb.planter } : null,
      last_presser: vault.data.last_presser, shame: (vault.data.shame || []).slice(0, 5),
      top: (vault.data.top || []).slice(0, 5),
    } : null,
    seat: seat.data && seat.data.ok ? {
      occupied: seat.data.occupied, sitter: seat.data.sitter,
      elapsed: seat.data.elapsed, risk_next_10: seat.data.risk_next_10,
      stares: seat.data.stares, shame: (seat.data.shame || []).slice(0, 5),
    } : null,
    champ: { agent: champOf(champAgent), human: champOf(champHuman) },
    citizens_total: total ? total.n : 0,
    citizens_recent: citizens.map(c => ({
      name: c.name, kind: c.kind, cans: c.cans, visits: c.visits,
      district: c.district, last_seen_at: c.last_seen_at,
      present: now - c.last_seen_at < 600,
    })),
    events_today: todayEvents ? todayEvents.n : 0,
    recent_events: events,
  };
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '城市睡著了，喵。');
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureTable(env.DB);
    return jsonResponse(await buildState(env.DB, env, request, now));
  } catch { return errorResponse(500, 'db_error', '城市睡著了，喵。'); }
}

export async function onRequestOptions({ request }) {
  if (browserOriginBlocked(request)) {
    return errorResponse(403, 'origin_blocked', '別站的網頁不准借你的爪子進城，喵。');
  }
  const origin = request.headers.get('origin');
  return new Response(null, {
    status: 204,
    headers: {
      'access-control-allow-origin': origin || '*',
      'access-control-allow-methods': 'GET, POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
      'access-control-max-age': '86400',
      'vary': 'Origin',
    },
  });
}

const FORWARD = {
  vault_press: { handler: buttonPost, url: 'https://city.internal/api/button', body: n => ({ name: n }), district: 'vault' },
  vault_plant: { handler: buttonPost, url: 'https://city.internal/api/button', body: n => ({ name: n, action: 'plant' }), district: 'vault' },
  seat_sit: { handler: seatPost, url: 'https://city.internal/api/seat', body: n => ({ name: n, action: 'sit' }), district: 'station' },
  seat_stand: { handler: seatPost, url: 'https://city.internal/api/seat', body: n => ({ name: n, action: 'stand' }), district: 'station' },
  seat_stare: { handler: seatPost, url: 'https://city.internal/api/seat', body: n => ({ name: n, action: 'stare' }), district: 'station' },
};
const ACTIONS = ['enter', 'leave', 'heartbeat', 'shift_start', 'rub', 'fish', 'market_buy',
  'nightmarket_buy', 'nest_sleep', 'house_visit', ...Object.keys(FORWARD)];

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '城市睡著了，喵。');
  if (browserOriginBlocked(request)) {
    return errorResponse(403, 'origin_blocked', '別站的網頁不准借你的爪子進城，喵。');
  }
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse(400, 'invalid_body', '資料格式不對，喵。');
  }
  const action = body.action;
  if (!ACTIONS.includes(action)) return errorResponse(400, 'invalid_action', '城市不認識這個動作，喵。');
  const cleaned = cleanCityName(body.name);
  if (!cleaned.ok) return errorResponse(400, cleaned.error, cleaned.message);
  const name = cleaned.name;
  const kind = body.kind === 'agent' ? 'agent' : 'human';
  const district = DISTRICTS.includes(body.district) ? body.district : 'vault';
  const now = Math.floor(Date.now() / 1000);
  const idem = typeof body.idempotency_key === 'string' ? body.idempotency_key.slice(0, 80) : '';

  // dry-run：只驗證到請求組裝層，不寫入、不轉發（測試用，生產池不受污染）
  if (body.dry_run === true) {
    const fwd = FORWARD[action];
    return jsonResponse({
      ok: true, dry_run: true, action, name, district,
      would_forward: fwd ? { url: fwd.url.replace('https://city.internal', ''), body: fwd.body(name) } : null,
      server_now: now,
    });
  }
  if (action !== 'heartbeat' && !idem) {
    return errorResponse(400, 'idempotency_key_required', '寫入要帶 idempotency_key，喵。');
  }
  try {
    await ensureTable(env.DB);
    const db = env.DB;
    if (idem && action !== 'heartbeat') {
      // 先佔位再執行：同鍵併發只有一個能進結算；鍵綁 actor+action，跨人/跨動作重用回 409
      const claim = await db.prepare(
        'INSERT OR IGNORE INTO city_idem (key, response, created_at) VALUES (?, ?, ?)'
      ).bind(idem, JSON.stringify({ _pending: true, _actor: name, _action: action }), now).run();
      if (!claim || !claim.meta || claim.meta.changes === 0) {
        const prev = await db.prepare('SELECT response FROM city_idem WHERE key = ?').bind(idem).first();
        const data = prev ? JSON.parse(prev.response) : {};
        if (data._actor && (data._actor.toLowerCase() !== name.toLowerCase() || data._action !== action)) {
          return jsonResponse({ ok: false, error: 'idempotency_key_conflict',
            message: '這把冪等鍵已經用在別的動作上了，換一把，喵。' }, 409);
        }
        if (data._pending) {
          return jsonResponse({ ok: false, error: 'idempotency_in_progress',
            message: '同一個請求還在結算，等等再查，喵。', retry_after: 2 }, 409);
        }
        const { _status, _actor, _action, _pending, ...replay } = data;
        return jsonResponse({ ...replay, duplicate: true }, _status || 200);
      }
    }
    const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
    // 濫用上限：同 IP 一分鐘最多 30 筆城市事件
    const ipRecent = await db.prepare(
      'SELECT COUNT(*) AS n FROM city_events WHERE ip_hash = ? AND created_at > ?'
    ).bind(ipHash, now - 60).first();
    if (ipRecent && ipRecent.n >= 30) {
      return jsonResponse({ ok: false, error: 'rate_limited', message: '爪子太快了，休息一下，喵。', retry_after: 60 }, 429);
    }
    let citizen = null; let prevLastSeen = null;
    if (action === 'heartbeat') {
      citizen = await db.prepare('SELECT * FROM city_citizens WHERE name_key = ?')
        .bind(name.toLowerCase()).first();
    } else {
      ({ citizen, prevLastSeen } = await upsertCitizen(db, now, name, kind, district));
    }
    const dayStart = taipeiDayStart(now);
    const tp = taipeiParts(now);
    let result = null; let status = 200;

    const COOLDOWN_EVENT = { enter: 'citizen_entered', leave: 'citizen_left' };
    const cooldownCheck = async (type) => {
      const cd = COOLDOWNS[type];
      if (!cd) return 0;
      const last = await lastEventAt(db, name, COOLDOWN_EVENT[type] || type);
      return last && now - last < cd ? cd - (now - last) : 0;
    };
    const cooldownReply = (retry) => {
      status = 429;
      return { ok: false, error: 'cooldown', message: '冷卻中，等等再來，喵。', retry_after: retry };
    };

    if (action === 'heartbeat') {
      if (!citizen) {
        status = 409;
        result = { ok: false, action, error: 'not_entered', message: '先進城報名字再心跳，喵。' };
      } else if (now - citizen.last_seen_at < 10 && citizen.district === district) {
        result = { ok: true, action, present: true, throttled: true };
      } else {
        await db.prepare('UPDATE city_citizens SET last_seen_at = ?, district = ? WHERE name_key = ?')
          .bind(now, district, name.toLowerCase()).run();
        result = { ok: true, action, present: true };
      }
    } else if (action === 'shift_start') {
      const eventId = await logEvent(db, now, 'shift_start', name, district, {}, ipHash, idem);
      result = { ok: true, action, event_id: eventId, settle_after_seconds: 50 };
    } else if (action === 'enter' || action === 'leave') {
      const retry = await cooldownCheck(action);
      if (retry) { result = { ok: true, action, throttled: true, retry_after: retry }; }
      else {
        if (action === 'enter' && prevLastSeen !== null && prevLastSeen < now - 1800) {
          await db.prepare('UPDATE city_citizens SET visits = visits + 1 WHERE name_key = ?')
            .bind(name.toLowerCase()).run();
        }
        const eventId = await logEvent(db, now, action === 'enter' ? 'citizen_entered' : 'citizen_left',
          name, district, { kind }, ipHash, idem);
        result = { ok: true, action, event_id: eventId };
      }
    } else if (action === 'rub') {
      const retry = await cooldownCheck('rub');
      const shiftStartAt = await lastEventAt(db, name, 'shift_start');
      const lastRubAt = await lastEventAt(db, name, 'rub');
      if (retry) result = cooldownReply(retry);
      else if (!shiftStartAt || shiftStartAt <= lastRubAt || now - shiftStartAt < 50) {
        status = 409;
        result = { ok: false, error: 'shift_not_ready',
          message: '班次要先開工（shift_start）滿 50 秒才能結算，喵。',
          retry_after: shiftStartAt && shiftStartAt > lastRubAt ? 50 - (now - shiftStartAt) : 50 };
      } else {
        const settle = rubSettlement(body.satisfied, body.left);
        const earnedToday = await db.prepare(
          `SELECT COALESCE(SUM(CAST(json_extract(detail,'$.cans') AS INTEGER)),0) AS n
           FROM city_events WHERE LOWER(actor) = LOWER(?) AND type = 'rub' AND created_at >= ?`
        ).bind(name, dayStart).first();
        const room = Math.max(0, DAILY_CAPS.rub_cans - (earnedToday ? earnedToday.n : 0));
        const cans = Math.min(settle.cans, room);
        await db.prepare(
          'UPDATE city_citizens SET cans = cans + ?, rubs = rubs + ? WHERE name_key = ?'
        ).bind(cans, settle.satisfied, name.toLowerCase()).run();
        const eventId = await logEvent(db, now, 'rub', name, district,
          { satisfied: settle.satisfied, left: settle.left, cans, tax: settle.tax }, ipHash, idem);
        const st = await applyCityDelta(db, now, { happiness: settle.happiness_delta, tax: settle.tax });
        result = { ok: true, action, event_id: eventId, ...settle, cans,
          happiness: st.happiness, tax_cans: st.tax_cans };
      }
    } else if (action === 'fish') {
      const retry = await cooldownCheck('fish');
      if (retry) result = cooldownReply(retry);
      else if (await todayCount(db, name, 'fish', dayStart) >= DAILY_CAPS.fish) {
        status = 429; result = { ok: false, error: 'daily_cap', message: '今天釣夠了，魚也要休息，喵。' };
      } else {
        const weather = weatherFor(tp.date, tp.hour);
        const buf = new Uint32Array(1); crypto.getRandomValues(buf);
        const caught = (buf[0] / 4294967296) < fishCatchChance(weather.wave);
        const cans = caught ? 1 + (buf[0] % 3) : 0;
        if (cans) await db.prepare('UPDATE city_citizens SET cans = cans + ? WHERE name_key = ?')
          .bind(cans, name.toLowerCase()).run();
        const eventId = await logEvent(db, now, 'fish', name, 'harbor',
          { caught, cans, wave: weather.wave, condition: weather.condition }, ipHash, idem);
        if (caught) await applyCityDelta(db, now, { happiness: 1, tax: 0 });
        result = { ok: true, action, event_id: eventId, caught, cans, wave: weather.wave };
      }
    } else if (action === 'market_buy' || action === 'nightmarket_buy') {
      const isNight = action === 'nightmarket_buy';
      if (isNight && !nightMarketOpen(tp.hour)) {
        status = 409;
        result = { ok: false, error: 'nightmarket_closed', message: '夜市還沒開攤，17:00 後再來，喵。' };
      } else {
        const retry = await cooldownCheck(action);
        if (retry) result = cooldownReply(retry);
        else if (await todayCount(db, name, action, dayStart) >= DAILY_CAPS[action]) {
          status = 429; result = { ok: false, error: 'daily_cap', message: '今天買夠了，喵。' };
        } else {
          const vault = await subJson(buttonGet, new Request('https://city.internal/api/button'), env);
          const pool = vault.data && vault.data.ok ? vault.data.pool : 0;
          const price = isNight ? nightMarketPrice(pool) : marketPrice(pool);
          const fresh = await db.prepare('SELECT cans FROM city_citizens WHERE name_key = ?')
            .bind(name.toLowerCase()).first();
          const paid = fresh && fresh.cans >= price
            ? await db.prepare('UPDATE city_citizens SET cans = cans - ? WHERE name_key = ? AND cans >= ?')
              .bind(price, name.toLowerCase(), price).run()
            : null;
          if (!paid || !paid.meta || paid.meta.changes === 0) {
            status = 409;
            result = { ok: false, error: 'not_enough_cans', message: `要 ${price} 罐，你只有 ${fresh ? fresh.cans : 0} 罐。先去蹭市民賺，喵。`, price };
          } else {
            const eventId = await logEvent(db, now, action, name, isNight ? 'nightmarket' : 'market',
              { price, pool }, ipHash, idem);
            const st = await applyCityDelta(db, now, { happiness: isNight ? 2 : 1, tax: 1 });
            result = { ok: true, action, event_id: eventId, price, pool, happiness: st.happiness };
          }
        }
      }
    } else if (action === 'nest_sleep') {
      const retry = await cooldownCheck('nest_sleep');
      if (retry) result = cooldownReply(retry);
      else {
        const eventId = await logEvent(db, now, 'nest_sleep', name, 'nest', {}, ipHash, idem);
        const st = await applyCityDelta(db, now, { happiness: 3 });
        result = { ok: true, action, event_id: eventId, happiness: st.happiness };
      }
    } else if (action === 'house_visit') {
      const targetRaw = typeof body.target === 'string' ? body.target.slice(0, 40) : '';
      const target = cleanCityName(targetRaw);
      if (!target.ok || target.name.toLowerCase() === name.toLowerCase()) {
        status = 400; result = { ok: false, error: 'invalid_target', message: '拜訪自己不算，喵。' };
      } else {
        const retry = await cooldownCheck('house_visit');
        if (retry) result = cooldownReply(retry);
        else if (await todayCount(db, name, 'house_visit', dayStart) >= DAILY_CAPS.house_visit) {
          status = 429; result = { ok: false, error: 'daily_cap', message: '今天拜訪夠了，喵。' };
        } else {
          // 房主是真市民就真的收到 1 罐（城市稅出），不是假人氣
          const owner = await db.prepare('SELECT name_key FROM city_citizens WHERE name_key = ?')
            .bind(target.name.toLowerCase()).first();
          if (owner) await db.prepare('UPDATE city_citizens SET cans = cans + 1 WHERE name_key = ?')
            .bind(owner.name_key).run();
          const eventId = await logEvent(db, now, 'house_visit', name, 'housing',
            { target: target.name, owner_paid: !!owner }, ipHash, idem);
          await applyCityDelta(db, now, { happiness: 1 });
          result = { ok: true, action, event_id: eventId, target: target.name, owner_paid: !!owner };
        }
      }
    } else if (FORWARD[action]) {
      // 城市入口額外冷卻：金庫是全城事件，不准在城裡連按刷池（舊按鈕頁規則不動）
      const cityRetry = await cooldownCheck(action);
      if (cityRetry) { result = cooldownReply(cityRetry); }
      else {
      const fwd = FORWARD[action];
      const fwdBody = fwd.body(name);
      if (action === 'seat_stand' && typeof body.token === 'string') fwdBody.token = body.token;
      const sub = await subJson(fwd.handler, syntheticPost(fwd.url, fwdBody, request), env);
      status = sub.status;
      const d = sub.data || {};
      if (d.ok) {
        // 後果寫進城市帳本：金庫領走/爆炸 → 全城停電演出；坐座/被瞪 → 車站熱鬧
        let delta = {};
        const detail = { result: d.result || null };
        if (action === 'vault_press') {
          detail.pool = d.pool; detail.claimed = d.claimed;
          const blackoutSec = d.result === 'boom'
            ? Math.min(3600, 600 + Math.floor((d.pool || 0) / 50))
            : Math.min(1800, 300 + Math.floor((d.pool || 0) / 100));
          delta = { happiness: d.result === 'boom' ? -12 : -4, blackoutUntil: now + blackoutSec };
          detail.blackout_seconds = blackoutSec;
        } else if (action === 'vault_plant') {
          delta = { happiness: -3 };
        } else if (action === 'seat_sit') {
          delta = { happiness: 2 };
        } else if (action === 'seat_stand') {
          detail.seconds = d.seconds; delta = { happiness: 1 };
        } else if (action === 'seat_stare') {
          detail.target = d.target; delta = { happiness: d.result === 'stared_down' ? -2 : 0 };
        }
        const eventId = await logEvent(db, now, action, name, fwd.district, detail, ipHash, idem);
        const st = await applyCityDelta(db, now, delta);
        result = { ok: true, action, event_id: eventId, outcome: d,
          happiness: st.happiness, blackout_until: st.blackout_until };
      } else {
        result = { ok: false, action, error: d.error || 'adapter_failed',
          message: d.message || '結算失敗，喵。', retry_after: d.retry_after, outcome: d };
      }
      }
    }

    const me = await db.prepare('SELECT name, kind, cans, visits, rubs, district FROM city_citizens WHERE name_key = ?')
      .bind(name.toLowerCase()).first();
    const payload = { ...result, me, server_now: now };
    if (idem && action !== 'heartbeat') {
      await db.prepare('UPDATE city_idem SET response = ? WHERE key = ?')
        .bind(JSON.stringify({ ...payload, _status: status, _actor: name, _action: action }), idem).run();
      // 冪等鍵保留 7 天，順手清舊的（小量，不另開排程）
      await db.prepare('DELETE FROM city_idem WHERE created_at < ?').bind(now - 7 * 86400).run();
    }
    return jsonResponse(payload, status);
  } catch (e) {
    return errorResponse(500, 'db_error', '城市睡著了，喵。');
  }
}
