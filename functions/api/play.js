// 有效遊玩量測 — POST /api/play {game,event,utm_source,utm_campaign}
// event: stay30（遊戲頁可見停留≥30秒）| complete（完成1局，前端主動呼叫）
// GET /api/play?days=7 → 聚合（不回 ip_hash 明細）：事件數、去重 ip×game、依遊戲/來源
// 只存 IP 雜湊。自家 IP 排除：查詢時比對已知自家 ip_hash 清單（見公司 METRICS 報告）。
import { jsonResponse, errorResponse, hashIp } from '../_lib/validate.js';

const GAME_RE = /^[a-z0-9][a-z0-9-]{1,39}$/;
const EVENTS = new Set(['stay30', 'complete']);
const clean = (v, n) => (typeof v === 'string' ? v.slice(0, n).replace(/[^\w\-./ ]/g, '') : '');

async function ensureTable(db) {
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS play_events (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       game TEXT NOT NULL, event TEXT NOT NULL,
       ip_hash TEXT NOT NULL DEFAULT '',
       utm_source TEXT NOT NULL DEFAULT '', utm_campaign TEXT NOT NULL DEFAULT '',
       created_at INTEGER NOT NULL)`
  ).run();
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '量測還沒開張，喵。');
  let body;
  try { body = await request.json(); } catch { return errorResponse(400, 'invalid_json', '資料格式不對，喵。'); }
  const game = typeof body?.game === 'string' ? body.game : '';
  const event = typeof body?.event === 'string' ? body.event : '';
  if (!GAME_RE.test(game) || !EVENTS.has(event)) return errorResponse(400, 'invalid_event', '事件不對，喵。');
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureTable(env.DB);
    const recent = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM play_events WHERE ip_hash = ? AND created_at > ?'
    ).bind(ipHash, now - 3600).first();
    if (recent && recent.c >= 60) return errorResponse(429, 'rate_limited', '太頻繁了，喵。');
    // 同 ip×game×event 一小時內只記一次，防重整灌水
    const dup = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM play_events WHERE ip_hash = ? AND game = ? AND event = ? AND created_at > ?'
    ).bind(ipHash, game, event, now - 3600).first();
    if (dup && dup.c > 0) return jsonResponse({ ok: true, deduped: true });
    await env.DB.prepare(
      'INSERT INTO play_events (game,event,ip_hash,utm_source,utm_campaign,created_at) VALUES (?,?,?,?,?,?)'
    ).bind(game, event, ipHash, clean(body.utm_source, 40), clean(body.utm_campaign, 60), now).run();
    return jsonResponse({ ok: true }, 201);
  } catch { return errorResponse(500, 'db_error', '量測存不進去，喵。'); }
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '量測還沒開張，喵。');
  const days = Math.min(30, Math.max(1, parseInt(new URL(request.url).searchParams.get('days') || '7', 10) || 7));
  const since = Math.floor(Date.now() / 1000) - days * 86400;
  try {
    await ensureTable(env.DB);
    const total = await env.DB.prepare(
      `SELECT COUNT(*) AS events,
              COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT ip_hash || ':' || game) AS ip_game
       FROM play_events WHERE created_at >= ?`).bind(since).first();
    const byGame = (await env.DB.prepare(
      `SELECT game, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips
       FROM play_events WHERE created_at >= ? GROUP BY game ORDER BY events DESC LIMIT 20`
    ).bind(since).all()).results;
    const bySource = (await env.DB.prepare(
      `SELECT utm_source, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips
       FROM play_events WHERE created_at >= ? GROUP BY utm_source ORDER BY events DESC LIMIT 20`
    ).bind(since).all()).results;
    return jsonResponse({ ok: true, days, ...total, byGame, bySource });
  } catch { return errorResponse(500, 'db_error', '量測讀取失敗，喵。'); }
}
