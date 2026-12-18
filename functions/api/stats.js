// 即時分析儀表板資料 — GET /api/stats?days=7（1–30，預設 7）
// 讀 play_events（/api/play 寫入的漏斗事件），只回聚合＋最近事件的
// game/event/utm/時間，不回 ip_hash / anon_hash 任何明細。
// /api/play 的 GET 已有 byEvent/byGame/bySource；這支補儀表板缺的：
//   bySource 帶 utm_campaign 拆分、回訪率分母（已知 anon 數）、
//   近 24 小時逐時、逐日（台北日）、最近 30 筆即時事件、近 1 小時脈搏。
// 樣本目前很小（個位數到數十 IP），前端必須連同 n 一起顯示，別只秀百分比。
import { jsonResponse, errorResponse } from '../_lib/validate.js';

let tableReady = null;
function ensureTable(db) {
  if (!tableReady) tableReady = ensureTableOnce(db).catch(e => { tableReady = null; throw e; });
  return tableReady;
}
async function ensureTableOnce(db) {
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS play_events (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       game TEXT NOT NULL, event TEXT NOT NULL,
       ip_hash TEXT NOT NULL DEFAULT '',
       utm_source TEXT NOT NULL DEFAULT '', utm_campaign TEXT NOT NULL DEFAULT '',
       position INTEGER NOT NULL DEFAULT -1,
       medium TEXT NOT NULL DEFAULT '',
       anon_hash TEXT NOT NULL DEFAULT '',
       traffic_class TEXT NOT NULL DEFAULT 'unknown',
       utm_medium TEXT NOT NULL DEFAULT '',
       referrer_host TEXT NOT NULL DEFAULT '',
       schema_version TEXT NOT NULL DEFAULT '',
       created_at INTEGER NOT NULL)`
  ).run();
  for (const col of [
    "position INTEGER NOT NULL DEFAULT -1",
    "medium TEXT NOT NULL DEFAULT ''",
    "anon_hash TEXT NOT NULL DEFAULT ''",
    "traffic_class TEXT NOT NULL DEFAULT 'unknown'",
    "utm_medium TEXT NOT NULL DEFAULT ''",
    "referrer_host TEXT NOT NULL DEFAULT ''",
    "schema_version TEXT NOT NULL DEFAULT ''",
  ]) {
    try { await db.prepare(`ALTER TABLE play_events ADD COLUMN ${col}`).run(); } catch { /* 已有此欄 */ }
  }
}

const FUNNEL_SUMS = `
  SUM(CASE WHEN event = 'card_viewed' THEN 1 ELSE 0 END) AS card_viewed,
  SUM(CASE WHEN event = 'card_clicked' THEN 1 ELSE 0 END) AS card_clicked,
  SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started,
  SUM(CASE WHEN event = 'stay30' THEN 1 ELSE 0 END) AS stay30,
  SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete,
  SUM(CASE WHEN event = 'share_clicked' THEN 1 ELSE 0 END) AS share_clicked,
  SUM(CASE WHEN event = 'visitor_returned' THEN 1 ELSE 0 END) AS visitor_returned`;

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '量測還沒開張，喵。');
  const days = Math.min(30, Math.max(1, parseInt(new URL(request.url).searchParams.get('days') || '7', 10) || 7));
  const now = Math.floor(Date.now() / 1000);
  const since = now - days * 86400;
  try {
    await ensureTable(env.DB);
    const total = await env.DB.prepare(
      `SELECT COUNT(*) AS events,
              COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash, '')) AS anons,
              COUNT(DISTINCT game) AS games,
              MAX(created_at) AS last_event_at
       FROM play_events WHERE created_at >= ?`).bind(since).first();
    const pulse = await env.DB.prepare(
      `SELECT COUNT(*) AS events_1h, COUNT(DISTINCT ip_hash) AS ips_1h
       FROM play_events WHERE created_at >= ?`).bind(now - 3600).first();
    const byEvent = (await env.DB.prepare(
      `SELECT event, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash, '')) AS anons
       FROM play_events WHERE created_at >= ? GROUP BY event ORDER BY events DESC`
    ).bind(since).all()).results;
    // 熱門遊戲：以 game_started 排（真的有人開玩），曝光灌水排不進來
    const byGame = (await env.DB.prepare(
      `SELECT game, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips, ${FUNNEL_SUMS}
       FROM play_events WHERE created_at >= ? GROUP BY game
       ORDER BY game_started DESC, events DESC LIMIT 30`
    ).bind(since).all()).results;
    // 玩家投稿卡漏斗專區（2026-12-18 壩壩）：factory-* 卡只有 card_viewed/clicked、
    // game_started 永遠 0（真開玩記在 ugc-<id>），在上面 LIMIT 30 以 game_started
    // 排序的 byGame 裡結構性永遠被截掉——量到了也看不到。獨立撈，不跟熱門榜搶名額。
    const byFactory = (await env.DB.prepare(
      `SELECT game, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips, ${FUNNEL_SUMS}
       FROM play_events WHERE created_at >= ? AND (game LIKE 'factory-%' OR game LIKE 'ugc-%')
       GROUP BY game ORDER BY events DESC LIMIT 100`
    ).bind(since).all()).results;
    // 來源：utm_source × utm_campaign（空字串 = direct / 沒帶參數，前端標明）
    const bySource = (await env.DB.prepare(
      `SELECT utm_source, utm_medium, utm_campaign, referrer_host, COUNT(*) AS events,
              COUNT(DISTINCT ip_hash) AS ips,
              SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started,
              SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete
       FROM play_events WHERE created_at >= ? AND traffic_class = 'external'
       GROUP BY utm_source, utm_medium, utm_campaign, referrer_host ORDER BY events DESC LIMIT 20`
    ).bind(since).all()).results;
    // 回訪：分母是「視窗內帶 anon_id 出現過的人」，只有接 mobile.js 的頁量得到，
    // 不是全部訪客——前端要把這個偏差寫出來，不准當成全站回訪率。
    const returning = await env.DB.prepare(
      `SELECT COUNT(DISTINCT NULLIF(anon_hash, '')) AS known_anons,
              COUNT(DISTINCT CASE WHEN event = 'visitor_returned'
                                  THEN NULLIF(anon_hash, '') END) AS returned_anons,
              SUM(CASE WHEN event = 'visitor_returned' THEN 1 ELSE 0 END) AS returned_events
       FROM play_events WHERE created_at >= ?`).bind(since).first();
    const hourly = (await env.DB.prepare(
      `SELECT CAST(created_at / 3600 AS INTEGER) * 3600 AS bucket,
              COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started
       FROM play_events WHERE created_at >= ? GROUP BY bucket ORDER BY bucket`
    ).bind(now - 24 * 3600).all()).results;
    // 台北日切分：+28800 後除 86400 再還原，bucket 是該台北日 00:00 的 Unix 秒
    const daily = (await env.DB.prepare(
      `SELECT CAST((created_at + 28800) / 86400 AS INTEGER) * 86400 - 28800 AS bucket,
              COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started,
              SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete
       FROM play_events WHERE created_at >= ? GROUP BY bucket ORDER BY bucket`
    ).bind(since).all()).results;
    const byTraffic = (await env.DB.prepare(
      `SELECT traffic_class, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips
       FROM play_events WHERE created_at >= ? GROUP BY traffic_class ORDER BY events DESC`
    ).bind(since).all()).results;
    const external = await env.DB.prepare(
      `SELECT COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash, '')) AS anons,
              SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started,
              SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete,
              SUM(CASE WHEN event = 'share_clicked' THEN 1 ELSE 0 END) AS share_clicked
       FROM play_events WHERE created_at >= ? AND traffic_class = 'external'`).bind(since).first();
    const recent = (await env.DB.prepare(
      `SELECT game, event, utm_source, utm_campaign, created_at
       FROM play_events ORDER BY created_at DESC, id DESC LIMIT 30`
    ).all()).results;
    return jsonResponse(
      { ok: true, days, generated_at: now, ...total, ...pulse, external, byTraffic, byEvent, byGame, byFactory, bySource, returning, hourly, daily, recent },
      200, { 'cache-control': 'public, max-age=15' });
  } catch { return errorResponse(500, 'db_error', '量測讀取失敗，喵。'); }
}
