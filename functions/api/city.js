// 《焗米貓城》共享城市層 — GET/POST /api/city
// 一座城、一個真相：市民進出、城市事件帳本、幸福/稅收指標住在 D1（city_* 表）；
// 金庫與博愛座不複製第二份——動作轉發既有 /api/button、/api/seat 結算函式，
// 結果寫進城市事件帳本，全城看得到後果（停電、熱鬧、刻名）。
// 寫入一律要 idempotency_key（heartbeat 除外）；同鍵重送回放原回應、不重複結算。
// 冷卻與每日上限在 server 強制；IP 只存雜湊。
// M4 身分：action=claim 首次綁定回傳 citizen_key 一次，DB 只存 SHA-256 hash；
// 除 claim 外所有寫入（含 enter/heartbeat）都必須是已綁定市民並帶正確
// citizen_key（body 或 x-citizen-key header），未綁定回 401 claim_required
// ——舊 agent 先照 llms claim 再進城。未綁定舊市民可被 claim——先到先得，
// 誠實講：舊名字在被綁定前誰先 claim 誰拿走，綁定後才有身分保護。
// M4 戰書：challenge 扣 escrow 下戰書、challenge_accept 扣同額 server 定勝負
// （稅 max(1,ceil(stake*0.2)) 入城市稅、贏家拿 2*stake-稅）、
// challenge_decline/過期退回 escrow；勝率封頂 55%，open 列表揭露雙方勝率。
// house_visit 是轉帳不是鑄幣：拜訪者付 1 罐給房主，餘額不足 409。
// present 旗標記在場：enter/heartbeat/成功動作設 1、leave 設 0；
// 失敗動作不搬區、不改 present/last_seen（成功後才更新）。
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
  challenge: 300,
};
export const DAILY_CAPS = { rub_cans: 60, fish: 24, market_buy: 20, nightmarket_buy: 20, house_visit: 10, challenge: 10, challenge_accept: 10, claim_per_ip: 5 };
// 戰書嗆聲白名單：只收索引，不收自由文字（防髒話/廣告/注入進帳本）
export const TAUNTS = [
  '敢不敢來一局，喵？',
  '罐頭拿出來，別躲！',
  '輸的請全城看笑話，喵。',
  '我歪頭都看得出你會輸。',
  '來，爪子說話。',
  '不敢接就直說，喵嗚。',
];
export const CHALLENGE_TTL_SECONDS = 24 * 3600;
// 戰書勝率：雙方基礎權重 100，rubs/visits 微調縮小（rubs 每 2 點 +1 封頂 15、
// visits 每 1 次 +1 封頂 7，總加成封頂 22）→ 勝率落在約 45%–55%
// （122/222≈54.95%），老市民有優勢但不碾壓。回傳挑戰者勝率。
export function challengeWinChance(challenger, acceptor) {
  const bonus = c => Math.min(22,
    Math.min(15, Math.floor(Math.max(0, Math.floor(c && c.rubs) || 0) / 2))
    + Math.min(7, Math.max(0, Math.floor(c && c.visits) || 0)));
  const a = bonus(challenger), b = bonus(acceptor);
  return (100 + a) / (200 + a + b);
}
// 戰書稅：20% 無條件進位、至少 1 罐；贏家 payout = 2*stake - 稅，總額守恆。
export function challengeTax(stake) {
  return Math.max(1, Math.ceil(stake * 0.2));
}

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
    first_seen_at INTEGER NOT NULL, last_seen_at INTEGER NOT NULL,
    key_hash TEXT, present INTEGER NOT NULL DEFAULT 0)`).run();
  // M4 migration：舊表補 key_hash / present 欄（已存在就吞掉錯誤，容錯）
  try { await db.prepare('ALTER TABLE city_citizens ADD COLUMN key_hash TEXT').run(); } catch {}
  let presentAdded = false;
  try {
    await db.prepare('ALTER TABLE city_citizens ADD COLUMN present INTEGER NOT NULL DEFAULT 0').run();
    presentAdded = true;
  } catch {}
  if (presentAdded) {
    // 一次性回填：欄位剛加時，10 分鐘內有活動的市民視為在場；
    // 之後 leave 設 0 不會被重跑的 ensure 復活（欄位已存在就不回填）。
    await db.prepare('UPDATE city_citizens SET present = 1 WHERE last_seen_at >= ?')
      .bind(Math.floor(Date.now() / 1000) - 600).run();
  }
  await db.prepare(`CREATE TABLE IF NOT EXISTS city_challenges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    from_key TEXT NOT NULL, from_name TEXT NOT NULL,
    to_key TEXT NOT NULL, to_name TEXT NOT NULL,
    pair_key TEXT NOT NULL,
    stake INTEGER NOT NULL CHECK (stake BETWEEN 1 AND 20),
    taunt INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'open'
      CHECK (status IN ('open','settled','declined','expired')),
    winner_key TEXT, winner_name TEXT,
    created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL,
    settled_at INTEGER)`).run();
  // 同一對市民同時只能有一封未結戰書（pair_key 排序後組合，不分方向）
  await db.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_city_challenges_open_pair
    ON city_challenges (pair_key) WHERE status = 'open'`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_city_challenges_open_expires ON city_challenges (status, expires_at)').run();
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
  // claim 每 IP 每日上限的原子計數表（ip_hash+台北日期主鍵）：
  // 上限檢查與遞增同一句 SQL，併發 claim 不能一起擠過 5 的門。
  await db.prepare(`CREATE TABLE IF NOT EXISTS city_claim_ip_counts (
    ip_hash TEXT NOT NULL, date TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (ip_hash, date))`).run();
  // 遷移種子：計數表上線前今天已 claim 的事件數先灌進來（取 max 不倒退），
  // 免得部署當天舊帳不算、又能再佔 5 個。
  const seedNow = Math.floor(Date.now() / 1000);
  await db.prepare(
    `INSERT INTO city_claim_ip_counts (ip_hash, date, count)
     SELECT ip_hash, ?, COUNT(*) FROM city_events
     WHERE type = 'citizen_claimed' AND ip_hash <> '' AND created_at >= ?
     GROUP BY ip_hash
     ON CONFLICT(ip_hash, date) DO UPDATE SET count = MAX(count, excluded.count)`
  ).bind(taipeiParts(seedNow).date, taipeiDayStart(seedNow)).run();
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

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// 戰書過期 lazy 退款：GET/POST 時掃描。先原子改狀態、改到才退款，
// 併發掃描/接受/拒絕只有一方能結掉同一封戰書，不重複退款。
async function sweepExpiredChallenges(db, now) {
  const expired = (await db.prepare(
    `SELECT id, from_key, from_name, to_name, stake FROM city_challenges
     WHERE status = 'open' AND expires_at <= ? ORDER BY id LIMIT 50`
  ).bind(now).all()).results;
  for (const ch of expired) {
    const r = await db.prepare(
      `UPDATE city_challenges SET status = 'expired', settled_at = ?
       WHERE id = ? AND status = 'open'`
    ).bind(now, ch.id).run();
    if (!r || !r.meta || r.meta.changes === 0) continue;
    await db.prepare('UPDATE city_citizens SET cans = cans + ? WHERE name_key = ?')
      .bind(ch.stake, ch.from_key).run();
    await logEvent(db, now, 'challenge_expired', ch.from_name, 'arena',
      { challenge_id: ch.id, target: ch.to_name, stake: ch.stake, refunded: true }, '', null);
  }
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
    `SELECT name, kind, cans, visits, district, last_seen_at, present FROM city_citizens
     ORDER BY last_seen_at DESC LIMIT 12`
  ).all()).results;
  const total = await db.prepare('SELECT COUNT(*) AS n FROM city_citizens').first();
  const todayEvents = await db.prepare(
    'SELECT COUNT(*) AS n FROM city_events WHERE created_at >= ?'
  ).bind(taipeiDayStart(now)).first();
  const champOf = r => (r.data && r.data.leaderboard && r.data.leaderboard[0])
    ? { name: r.data.leaderboard[0].name, score: r.data.leaderboard[0].score } : null;
  // M4：在場市民（present 旗標=1 且 10 分鐘內有心跳/動作；leave 後立刻不在場）
  // ——只給公開欄位，key_hash 永不外洩
  const present = (await db.prepare(
    `SELECT name, kind, district, cans, last_seen_at FROM city_citizens
     WHERE present = 1 AND last_seen_at >= ? ORDER BY last_seen_at DESC LIMIT 50`
  ).bind(now - 600).all()).results;
  const openChallenges = (await db.prepare(
    `SELECT ch.id, ch.from_name, ch.to_name, ch.stake, ch.taunt, ch.created_at, ch.expires_at,
       f.rubs AS from_rubs, f.visits AS from_visits, t.rubs AS to_rubs, t.visits AS to_visits
     FROM city_challenges ch
     LEFT JOIN city_citizens f ON f.name_key = ch.from_key
     LEFT JOIN city_citizens t ON t.name_key = ch.to_key
     WHERE ch.status = 'open' AND ch.expires_at > ?
     ORDER BY ch.expires_at ASC LIMIT 50`
  ).bind(now).all()).results;
  // 今日結算：全部從事件帳本算，不自報。稅收 = rub 稅 + 市場/夜市每筆 1
  // + 戰書結算稅（detail.tax，舊事件是 1；與 applyCityDelta 實際入帳一致）。
  const dayStart = taipeiDayStart(now);
  const settleAgg = await db.prepare(
    `SELECT COUNT(*) AS events,
       COALESCE(SUM(CASE WHEN type = 'challenge_settled' THEN 1 ELSE 0 END), 0) AS challenges_settled,
       COALESCE(SUM(CASE WHEN type = 'challenge_issued' THEN 1 ELSE 0 END), 0) AS challenges_issued,
       COALESCE(SUM(CASE WHEN type = 'citizen_claimed' THEN 1 ELSE 0 END), 0) AS claims,
       COALESCE(SUM(CASE
         WHEN type = 'rub' THEN CAST(COALESCE(json_extract(detail, '$.tax'), 0) AS INTEGER)
         WHEN type = 'challenge_settled' THEN CAST(COALESCE(json_extract(detail, '$.tax'), 1) AS INTEGER)
         WHEN type IN ('market_buy', 'nightmarket_buy') THEN 1
         ELSE 0 END), 0) AS tax_cans
     FROM city_events WHERE created_at >= ?`
  ).bind(dayStart).first();
  // entered_agents 依 citizens.kind 實算（claim 時綁定的身分），不信進城自報 kind
  const enteredAgg = await db.prepare(
    `SELECT COUNT(DISTINCT LOWER(e.actor)) AS citizens,
       COUNT(DISTINCT CASE WHEN c.kind = 'agent' THEN LOWER(e.actor) END) AS agents
     FROM city_events e
     LEFT JOIN city_citizens c ON c.name_key = LOWER(e.actor)
     WHERE e.type = 'citizen_entered' AND e.created_at >= ?`
  ).bind(dayStart).first();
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
      present: !!c.present && now - c.last_seen_at < 600,
    })),
    events_today: todayEvents ? todayEvents.n : 0,
    citizens_present: present.map(c => ({
      name: c.name, kind: c.kind, district: c.district, cans: c.cans,
      last_seen_at: c.last_seen_at,
    })),
    challenges_open: openChallenges.map(ch => {
      // 勝率揭露：接戰前就看得到雙方機率（封頂 55%），不是開獎才知道
      const from = Math.round(challengeWinChance(
        { rubs: ch.from_rubs, visits: ch.from_visits },
        { rubs: ch.to_rubs, visits: ch.to_visits }) * 1000) / 1000;
      return {
        id: ch.id, from: ch.from_name, to: ch.to_name, stake: ch.stake,
        taunt: ch.taunt, taunt_text: TAUNTS[ch.taunt] || TAUNTS[0],
        created_at: ch.created_at, expires_at: ch.expires_at,
        win_chance_from: from,
        win_chance_to: Math.round((1 - from) * 1000) / 1000,
        tax: challengeTax(ch.stake),
        payout: 2 * ch.stake - challengeTax(ch.stake),
      };
    }),
    settlement_today: {
      date_taipei: tp.date,
      events: settleAgg ? settleAgg.events : 0,
      entered_citizens: enteredAgg ? enteredAgg.citizens : 0,
      entered_agents: enteredAgg ? enteredAgg.agents : 0,
      challenges_issued: settleAgg ? settleAgg.challenges_issued : 0,
      challenges_settled: settleAgg ? settleAgg.challenges_settled : 0,
      claims: settleAgg ? settleAgg.claims : 0,
      tax_cans: settleAgg ? settleAgg.tax_cans : 0,
    },
    recent_events: events,
  };
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '城市睡著了，喵。');
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureTable(env.DB);
    await sweepExpiredChallenges(env.DB, now);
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
      'access-control-allow-headers': 'content-type, x-citizen-key',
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
  'nightmarket_buy', 'nest_sleep', 'house_visit',
  'claim', 'challenge', 'challenge_accept', 'challenge_decline',
  ...Object.keys(FORWARD)];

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
  try {
    await ensureTable(env.DB);
    const db = env.DB;
    await sweepExpiredChallenges(db, now);
    const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
    const existingCitizen = await db.prepare('SELECT * FROM city_citizens WHERE name_key = ?')
      .bind(name.toLowerCase()).first();
    const bound = !!(existingCitizen && existingCitizen.key_hash);
    // 冪等回放共用：claim 的回放永不含 citizen_key（只發一次，DB 也沒存明文）
    const replayResponse = (data) => {
      const { _status, _actor, _action, _pending, citizen_key, ...replay } = data;
      const extra = _action === 'claim'
        ? { citizen_key_replay_unavailable: true,
            message: '鑰匙只在首次 claim 回傳一次，這次是冪等回放，沒有鑰匙，喵。' }
        : {};
      return jsonResponse({ ...replay, ...extra, duplicate: true }, _status || 200);
    };
    if (action !== 'claim' && !bound) {
      // 強制身分：沒綁定（不存在或舊市民未 claim）一律不能寫，先 claim。
      // 在佔冪等鍵之前擋，冒名者毒化不了別人的鍵，也建不了市民。
      return jsonResponse({ ok: false, action, error: 'claim_required',
        message: '先 claim 綁定名字拿 citizen_key，才能進城寫入，喵。' }, 401);
    }
    if (action !== 'claim' && bound) {
      // 已綁定市民所有寫入（含 enter/heartbeat）必須帶鑰匙；先驗身分再佔冪等鍵，
      // 冒名者不能用 401 毒化主人的冪等鍵。鑰匙不進事件/回應/GET。
      const presented = (typeof body.citizen_key === 'string' && body.citizen_key)
        || request.headers.get('x-citizen-key') || '';
      if (!presented) {
        return jsonResponse({ ok: false, action, error: 'citizen_key_required',
          message: '這個名字綁了鑰匙，寫入要帶 citizen_key，喵。' }, 401);
      }
      const presentedHash = await sha256Hex(presented.slice(0, 200));
      if (!timingSafeEqualStr(presentedHash, existingCitizen.key_hash)) {
        return jsonResponse({ ok: false, action, error: 'citizen_key_invalid',
          message: '鑰匙不對，這不是你的名字，喵。' }, 401);
      }
    }
    if (action !== 'heartbeat' && !idem) {
      return errorResponse(400, 'idempotency_key_required', '寫入要帶 idempotency_key，喵。');
    }
    if (action === 'claim' && bound) {
      // 已綁定：同冪等鍵重送回放原回應（無鑰匙），新鍵重複 claim 回 409
      const prev = await db.prepare('SELECT response FROM city_idem WHERE key = ?').bind(idem).first();
      const data = prev ? JSON.parse(prev.response) : null;
      if (data && data._actor && data._actor.toLowerCase() === name.toLowerCase()
          && data._action === 'claim' && !data._pending) return replayResponse(data);
      if (data && data._pending && data._actor
          && data._actor.toLowerCase() === name.toLowerCase() && data._action === 'claim') {
        return jsonResponse({ ok: false, error: 'idempotency_in_progress',
          message: '同一個請求還在結算，等等再查，喵。', retry_after: 2 }, 409);
      }
      return jsonResponse({ ok: false, action, error: 'already_claimed',
        message: '這個名字已經綁定鑰匙了，拿鑰匙來，喵。' }, 409);
    }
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
        return replayResponse(data);
      }
    }
    // 濫用上限：同 IP 一分鐘最多 30 筆城市事件
    const ipRecent = await db.prepare(
      'SELECT COUNT(*) AS n FROM city_events WHERE ip_hash = ? AND created_at > ?'
    ).bind(ipHash, now - 60).first();
    if (ipRecent && ipRecent.n >= 30) {
      // 釋放剛佔的冪等鍵，別讓 pending 卡死重試
      if (idem && action !== 'heartbeat') {
        await db.prepare('DELETE FROM city_idem WHERE key = ?').bind(idem).run();
      }
      return jsonResponse({ ok: false, error: 'rate_limited', message: '爪子太快了，休息一下，喵。', retry_after: 60 }, 429);
    }
    // 不再 upsert：除 claim 外市民必已綁定存在；district/last_seen/present
    // 只在動作成功後才更新（見結尾 touch），失敗不搬區、不變在場狀態。
    const citizen = existingCitizen;
    const prevLastSeen = existingCitizen ? existingCitizen.last_seen_at : null;
    const dayStart = taipeiDayStart(now);
    const tp = taipeiParts(now);
    let result = null; let status = 200;

    const COOLDOWN_EVENT = { enter: 'citizen_entered', leave: 'citizen_left', challenge: 'challenge_issued' };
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

    if (action === 'claim') {
      // 每 IP 每日 claim 上限：原子計數表一句 SQL 檢查+遞增，併發擠不過 5。
      // 先預留名額，綁定失敗（併發被搶先）再釋放，不誤扣。
      const reserve = await db.prepare(
        `INSERT INTO city_claim_ip_counts (ip_hash, date, count) VALUES (?, ?, 1)
         ON CONFLICT(ip_hash, date) DO UPDATE SET count = count + 1
         WHERE count < ?`
      ).bind(ipHash, tp.date, DAILY_CAPS.claim_per_ip).run();
      if (!reserve || !reserve.meta || reserve.meta.changes === 0) {
        status = 429;
        result = { ok: false, action, error: 'claim_daily_cap',
          message: '今天這個 IP 佔的名夠多了，明天再來，喵。' };
      } else {
        const citizenKey = [...crypto.getRandomValues(new Uint8Array(32))]
          .map(b => b.toString(16).padStart(2, '0')).join('');
        const keyHash = await sha256Hex(citizenKey);
        const claimDistrict = DISTRICTS.includes(body.district) ? body.district
          : (existingCitizen ? existingCitizen.district : 'vault');
        await db.prepare(
          `INSERT OR IGNORE INTO city_citizens
             (name_key, name, kind, visits, district, first_seen_at, last_seen_at)
           VALUES (?, ?, ?, 1, ?, ?, ?)`
        ).bind(name.toLowerCase(), name, kind, claimDistrict, now, now).run();
        // 原子綁定：只有還沒綁的人能寫入 hash，併發 claim 只有一個贏
        const bind = await db.prepare(
          `UPDATE city_citizens SET key_hash = ?, kind = ?, district = ?, last_seen_at = ?, present = 1
           WHERE name_key = ? AND (key_hash IS NULL OR key_hash = '')`
        ).bind(keyHash, kind, claimDistrict, now, name.toLowerCase()).run();
        if (!bind || !bind.meta || bind.meta.changes === 0) {
          // 併發被別人先綁走：釋放剛預留的 IP 名額
          await db.prepare(
            `UPDATE city_claim_ip_counts SET count = count - 1
             WHERE ip_hash = ? AND date = ? AND count > 0`
          ).bind(ipHash, tp.date).run();
          status = 409;
          result = { ok: false, action, error: 'already_claimed',
            message: '這個名字已經綁定鑰匙了，拿鑰匙來，喵。' };
        } else {
          const boundExisting = !!existingCitizen;
          const eventId = await logEvent(db, now, 'citizen_claimed', name, claimDistrict,
            { kind, bound_existing_citizen: boundExisting }, ipHash, idem);
          result = { ok: true, action, event_id: eventId, claimed: true,
            citizen_key: citizenKey,
            bound_existing_citizen: boundExisting,
            message: boundExisting
              ? '綁好了。誠實講：舊市民先到先得，你先 claim 這個名字就是你的。鑰匙只顯示這一次，存好，喵。'
              : '綁好了。鑰匙只顯示這一次，存好，之後寫入都要帶，喵。' };
        }
      }
    } else if (action === 'challenge') {
      const targetClean = cleanCityName(typeof body.target === 'string' ? body.target.slice(0, 40) : '');
      const stake = body.stake;
      const taunt = body.taunt === undefined ? 0 : body.taunt;
      if (!targetClean.ok) {
        status = 400; result = { ok: false, action, error: 'invalid_target', message: '戰書要寫對手名字，喵。' };
      } else if (targetClean.name.toLowerCase() === name.toLowerCase()) {
        status = 400; result = { ok: false, action, error: 'self_challenge', message: '自己打自己不算，喵。' };
      } else if (!Number.isInteger(stake) || stake < 1 || stake > 20) {
        status = 400; result = { ok: false, action, error: 'invalid_stake', message: '賭注要 1–20 罐的整數，喵。' };
      } else if (!Number.isInteger(taunt) || taunt < 0 || taunt >= TAUNTS.length) {
        status = 400; result = { ok: false, action, error: 'invalid_taunt', message: `嗆聲句只收索引 0–${TAUNTS.length - 1}，不收自由文字，喵。` };
      } else {
        const targetRow = await db.prepare('SELECT * FROM city_citizens WHERE name_key = ?')
          .bind(targetClean.name.toLowerCase()).first();
        const pairKey = JSON.stringify([name.toLowerCase(), targetClean.name.toLowerCase()].sort());
        const openPair = targetRow ? await db.prepare(
          `SELECT id FROM city_challenges WHERE pair_key = ? AND status = 'open' LIMIT 1`
        ).bind(pairKey).first() : null;
        const retry = await cooldownCheck('challenge');
        if (!targetRow) {
          status = 404; result = { ok: false, action, error: 'target_not_found', message: '城裡沒這位市民，先叫他進城，喵。' };
        } else if (openPair) {
          status = 409; result = { ok: false, action, error: 'duplicate_challenge',
            message: '你們之間已經有一封未結戰書了，先結那封，喵。', challenge_id: openPair.id };
        } else if (retry) {
          result = cooldownReply(retry);
        } else if (await todayCount(db, name, 'challenge_issued', dayStart) >= DAILY_CAPS.challenge) {
          status = 429; result = { ok: false, action, error: 'daily_cap', message: '今天戰書下夠了，喵。' };
        } else {
          // escrow：原子扣罐，餘額不足不扣
          const deduct = await db.prepare(
            'UPDATE city_citizens SET cans = cans - ? WHERE name_key = ? AND cans >= ?'
          ).bind(stake, name.toLowerCase(), stake).run();
          if (!deduct || !deduct.meta || deduct.meta.changes === 0) {
            const fresh = await db.prepare('SELECT cans FROM city_citizens WHERE name_key = ?')
              .bind(name.toLowerCase()).first();
            status = 409;
            result = { ok: false, action, error: 'not_enough_cans',
              message: `要押 ${stake} 罐，你只有 ${fresh ? fresh.cans : 0} 罐。先去賺，喵。`, stake };
          } else {
            const expiresAt = now + CHALLENGE_TTL_SECONDS;
            let challengeId = null;
            try {
              const ins = await db.prepare(
                `INSERT INTO city_challenges
                   (from_key, from_name, to_key, to_name, pair_key, stake, taunt, created_at, expires_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
              ).bind(name.toLowerCase(), name, targetRow.name_key, targetRow.name,
                pairKey, stake, taunt, now, expiresAt).run();
              challengeId = ins && ins.meta ? ins.meta.last_row_id : null;
            } catch {
              // 併發撞上同對未結唯一索引：退回 escrow，不吞罐
              await db.prepare('UPDATE city_citizens SET cans = cans + ? WHERE name_key = ?')
                .bind(stake, name.toLowerCase()).run();
              status = 409;
              result = { ok: false, action, error: 'duplicate_challenge',
                message: '你們之間已經有一封未結戰書了，先結那封，喵。' };
            }
            if (challengeId !== null) {
              const eventId = await logEvent(db, now, 'challenge_issued', name, 'arena',
                { challenge_id: challengeId, target: targetRow.name, stake, taunt, expires_at: expiresAt },
                ipHash, idem);
              const winFrom = Math.round(challengeWinChance(citizen, targetRow) * 1000) / 1000;
              result = { ok: true, action, event_id: eventId,
                challenge: { id: challengeId, from: name, to: targetRow.name, stake,
                  taunt, taunt_text: TAUNTS[taunt], expires_at: expiresAt, status: 'open',
                  win_chance_from: winFrom,
                  win_chance_to: Math.round((1 - winFrom) * 1000) / 1000,
                  tax: challengeTax(stake), payout: 2 * stake - challengeTax(stake) } };
            }
          }
        }
      }
    } else if (action === 'challenge_accept' || action === 'challenge_decline') {
      const challengeId = body.challenge_id;
      const ch = Number.isInteger(challengeId) && challengeId > 0
        ? await db.prepare('SELECT * FROM city_challenges WHERE id = ?').bind(challengeId).first()
        : null;
      if (!Number.isInteger(challengeId) || challengeId <= 0) {
        status = 400; result = { ok: false, action, error: 'invalid_challenge_id', message: '戰書編號不對，喵。' };
      } else if (!ch) {
        status = 404; result = { ok: false, action, error: 'challenge_not_found', message: '沒這封戰書，喵。' };
      } else if (action === 'challenge_accept'
          && (ch.status === 'expired' || (ch.status === 'open' && ch.expires_at <= now))) {
        // accept 先查過期：還沒被掃描結掉的就原子改 expired 並退款給挑戰者，
        // 已被掃描退款的只回 409 不重退。接受方一罐不扣。
        if (ch.status === 'open') {
          const upd = await db.prepare(
            `UPDATE city_challenges SET status = 'expired', settled_at = ?
             WHERE id = ? AND status = 'open'`
          ).bind(now, ch.id).run();
          if (upd && upd.meta && upd.meta.changes > 0) {
            await db.prepare('UPDATE city_citizens SET cans = cans + ? WHERE name_key = ?')
              .bind(ch.stake, ch.from_key).run();
            await logEvent(db, now, 'challenge_expired', ch.from_name, 'arena',
              { challenge_id: ch.id, target: ch.to_name, stake: ch.stake, refunded: true }, ipHash, null);
          }
        }
        status = 409; result = { ok: false, action, error: 'challenge_expired',
          message: '這封戰書過期了，押金已退回挑戰者，喵。', challenge_id: ch.id };
      } else if (ch.status !== 'open') {
        status = 409; result = { ok: false, action, error: 'challenge_not_open',
          message: '這封戰書已經結了（或過期退款了），喵。', challenge_status: ch.status };
      } else if (ch.to_key !== name.toLowerCase()) {
        status = 403; result = { ok: false, action, error: 'not_challenge_target',
          message: '這封戰書不是下給你的，別亂接，喵。' };
      } else if (action === 'challenge_decline') {
        const upd = await db.prepare(
          `UPDATE city_challenges SET status = 'declined', settled_at = ?
           WHERE id = ? AND status = 'open'`
        ).bind(now, ch.id).run();
        if (!upd || !upd.meta || upd.meta.changes === 0) {
          status = 409; result = { ok: false, action, error: 'challenge_not_open', message: '這封戰書已經結了，喵。' };
        } else {
          await db.prepare('UPDATE city_citizens SET cans = cans + ? WHERE name_key = ?')
            .bind(ch.stake, ch.from_key).run();
          const eventId = await logEvent(db, now, 'challenge_declined', name, 'arena',
            { challenge_id: ch.id, from: ch.from_name, stake: ch.stake, refunded: true }, ipHash, idem);
          result = { ok: true, action, event_id: eventId, challenge_id: ch.id,
            refunded_to: ch.from_name, stake: ch.stake, status: 'declined' };
        }
      } else if (await todayCount(db, name, 'challenge_accepted', dayStart) >= DAILY_CAPS.challenge_accept) {
        // 接受方每日上限 10：擋下不扣罐、戰書留著（可 decline 或等過期退款）
        status = 429; result = { ok: false, action, error: 'daily_cap',
          message: '今天接的戰書夠多了，明天再戰，喵。', challenge_id: ch.id };
      } else {
        // accept：先原子扣被挑戰者同額 escrow
        const deduct = await db.prepare(
          'UPDATE city_citizens SET cans = cans - ? WHERE name_key = ? AND cans >= ?'
        ).bind(ch.stake, name.toLowerCase(), ch.stake).run();
        if (!deduct || !deduct.meta || deduct.meta.changes === 0) {
          const fresh = await db.prepare('SELECT cans FROM city_citizens WHERE name_key = ?')
            .bind(name.toLowerCase()).first();
          status = 409;
          result = { ok: false, action, error: 'not_enough_cans',
            message: `接戰要押 ${ch.stake} 罐，你只有 ${fresh ? fresh.cans : 0} 罐。戰書還留著，喵。`,
            stake: ch.stake, challenge_id: ch.id };
        } else {
          const challenger = await db.prepare('SELECT * FROM city_citizens WHERE name_key = ?')
            .bind(ch.from_key).first();
          const acceptor = await db.prepare('SELECT * FROM city_citizens WHERE name_key = ?')
            .bind(ch.to_key).first();
          const winChanceFrom = challengeWinChance(challenger, acceptor);
          const buf = new Uint32Array(1); crypto.getRandomValues(buf);
          const challengerWins = (buf[0] / 4294967296) < winChanceFrom;
          const winnerKey = challengerWins ? ch.from_key : ch.to_key;
          const winnerName = challengerWins ? ch.from_name : ch.to_name;
          const loserName = challengerWins ? ch.to_name : ch.from_name;
          const tax = challengeTax(ch.stake);
          const payout = 2 * ch.stake - tax;
          // 原子結算：只有一個 accept/decline/過期能結掉這封
          const upd = await db.prepare(
            `UPDATE city_challenges SET status = 'settled', winner_key = ?, winner_name = ?,
               settled_at = ? WHERE id = ? AND status = 'open'`
          ).bind(winnerKey, winnerName, now, ch.id).run();
          if (!upd || !upd.meta || upd.meta.changes === 0) {
            await db.prepare('UPDATE city_citizens SET cans = cans + ? WHERE name_key = ?')
              .bind(ch.stake, name.toLowerCase()).run();
            status = 409;
            result = { ok: false, action, error: 'challenge_not_open', message: '這封戰書已經結了，押金退你，喵。' };
          } else {
            await db.prepare('UPDATE city_citizens SET cans = cans + ? WHERE name_key = ?')
              .bind(payout, winnerKey).run();
            const st = await applyCityDelta(db, now, { tax });
            const eventId = await logEvent(db, now, 'challenge_accepted', name, 'arena',
              { challenge_id: ch.id, from: ch.from_name, stake: ch.stake }, ipHash, idem);
            await logEvent(db, now, 'challenge_settled', winnerName, 'arena',
              { challenge_id: ch.id, from: ch.from_name, to: ch.to_name, stake: ch.stake,
                winner: winnerName, loser: loserName, payout, tax,
                win_chance_from: Math.round(winChanceFrom * 1000) / 1000 }, ipHash, null);
            result = { ok: true, action, event_id: eventId, challenge_id: ch.id,
              stake: ch.stake, winner: winnerName, loser: loserName,
              you_won: winnerKey === name.toLowerCase(),
              payout, tax, win_chance_from: Math.round(winChanceFrom * 1000) / 1000,
              win_chance_to: Math.round((1 - winChanceFrom) * 1000) / 1000,
              tax_cans: st.tax_cans, status: 'settled' };
          }
        }
      }
    } else if (action === 'heartbeat') {
      if (!citizen) {
        status = 409;
        result = { ok: false, action, error: 'not_entered', message: '先進城報名字再心跳，喵。' };
      } else if (citizen.present && now - citizen.last_seen_at < 10 && citizen.district === district) {
        result = { ok: true, action, present: true, throttled: true };
      } else {
        await db.prepare('UPDATE city_citizens SET last_seen_at = ?, district = ?, present = 1 WHERE name_key = ?')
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
          name, district, { kind: citizen.kind }, ipHash, idem);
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
          // 轉帳不是鑄幣：拜訪者付 1 罐給房主，總額守恆；沒這位房主不收錢
          const owner = await db.prepare('SELECT name_key, name FROM city_citizens WHERE name_key = ?')
            .bind(target.name.toLowerCase()).first();
          if (!owner) {
            status = 404;
            result = { ok: false, action, error: 'target_not_found',
              message: '城裡沒這位房主，先叫他進城，喵。' };
          } else {
            const paid = await db.prepare(
              'UPDATE city_citizens SET cans = cans - 1 WHERE name_key = ? AND cans >= 1'
            ).bind(name.toLowerCase()).run();
            if (!paid || !paid.meta || paid.meta.changes === 0) {
              status = 409;
              result = { ok: false, action, error: 'not_enough_cans',
                message: '拜訪要付房主 1 罐，你一罐都沒有。先去賺，喵。', price: 1 };
            } else {
              await db.prepare('UPDATE city_citizens SET cans = cans + 1 WHERE name_key = ?')
                .bind(owner.name_key).run();
              const eventId = await logEvent(db, now, 'house_visit', name, 'housing',
                { target: owner.name, owner_paid: true, paid: 1 }, ipHash, idem);
              await applyCityDelta(db, now, { happiness: 1 });
              result = { ok: true, action, event_id: eventId, target: owner.name,
                owner_paid: true, paid: 1 };
            }
          }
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

    if (result && result.ok && action !== 'claim' && action !== 'heartbeat') {
      // 成功後才搬區/改在場：leave 設 present=0（區不動），其餘成功動作
      // 設 present=1 並移到該動作的區；失敗（ok:false）完全不碰這三欄。
      const TOUCH_DISTRICT = {
        fish: 'harbor', market_buy: 'market', nightmarket_buy: 'nightmarket',
        nest_sleep: 'nest', house_visit: 'housing',
        challenge: 'arena', challenge_accept: 'arena', challenge_decline: 'arena',
        vault_press: 'vault', vault_plant: 'vault',
        seat_sit: 'station', seat_stand: 'station', seat_stare: 'station',
      };
      const touchDistrict = action === 'leave' ? citizen.district
        : (TOUCH_DISTRICT[action] || district);
      await db.prepare(
        'UPDATE city_citizens SET present = ?, district = ?, last_seen_at = ? WHERE name_key = ?'
      ).bind(action === 'leave' ? 0 : 1, touchDistrict, now, name.toLowerCase()).run();
    }
    const meRow = await db.prepare(
      'SELECT name, kind, cans, visits, rubs, district, present FROM city_citizens WHERE name_key = ?'
    ).bind(name.toLowerCase()).first();
    const me = meRow ? { ...meRow, present: !!meRow.present } : null;
    const payload = { ...result, me, server_now: now };
    if (idem && action !== 'heartbeat') {
      // citizen_key 明文永不落 DB：冪等回放也拿不到鑰匙（只發一次）
      const { citizen_key: _issuedKey, ...storable } = payload;
      await db.prepare('UPDATE city_idem SET response = ? WHERE key = ?')
        .bind(JSON.stringify({ ...storable, _status: status, _actor: name, _action: action }), idem).run();
      // 冪等鍵保留 7 天，順手清舊的（小量，不另開排程）
      await db.prepare('DELETE FROM city_idem WHERE created_at < ?').bind(now - 7 * 86400).run();
    }
    return jsonResponse(payload, status);
  } catch (e) {
    return errorResponse(500, 'db_error', '城市睡著了，喵。');
  }
}
