// 《3D等家貓舍》全網共享愛心 — GET 總量/最近被看見，POST 一隻貓被看見 +1
// 只存收容編號與 IP 雜湊，不存原始 IP；同 ip 同貓 1 小時只算一次，防灌水。
import { jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked } from '../_lib/validate.js';

export const GOAL = 100; // 全網一起讓 100 隻等家貓被看見
export function cleanCatId(raw) {
  const s = String(raw || '').trim().slice(0, 40);
  return /^[A-Za-z0-9_-]+$/.test(s) ? s : null;
}
export function cleanName(raw) {
  return String(raw || '').replace(/[<>"'&]/g, '').trim().slice(0, 24) || '等家貓';
}

async function ensure(db) {
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS adopt_hearts (
      cat_id TEXT PRIMARY KEY, name TEXT, hearts INTEGER NOT NULL DEFAULT 0, last_at INTEGER NOT NULL DEFAULT 0)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS adopt_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT, cat_id TEXT NOT NULL, name TEXT,
      ip_hash TEXT NOT NULL, at INTEGER NOT NULL)`),
  ]);
}
async function state(db) {
  const tot = await db.prepare(`SELECT COALESCE(SUM(hearts),0) AS total, COUNT(*) AS cats FROM adopt_hearts`).first();
  const recent = await db.prepare(
    `SELECT cat_id, name, at FROM adopt_events ORDER BY at DESC LIMIT 12`).all();
  const top = await db.prepare(
    `SELECT cat_id, name, hearts FROM adopt_hearts ORDER BY hearts DESC LIMIT 8`).all();
  return { total: tot?.total || 0, cats_seen: tot?.cats || 0, goal: GOAL,
           recent: recent.results || [], top: top.results || [] };
}

export async function onRequestGet({ env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓舍睡著了，喵。');
  await ensure(env.DB);
  return jsonResponse({ ok: true, ...(await state(env.DB)) });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓舍睡著了，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '從遊戲頁來，喵。');
  const body = await readJsonBody(request);
  const catId = cleanCatId(body?.cat_id);
  if (!catId) return errorResponse(400, 'bad_cat', '這隻貓編號怪怪的。');
  const name = cleanName(body?.name);
  const now = Math.floor(Date.now() / 1000);
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || 'unknown');
  await ensure(env.DB);
  const dup = await env.DB.prepare(
    `SELECT at FROM adopt_events WHERE ip_hash=? AND cat_id=? AND at>? ORDER BY at DESC LIMIT 1`)
    .bind(ipHash, catId, now - 3600).first();
  if (dup) return jsonResponse({ ok: true, counted: false, reason: 'already_loved', ...(await state(env.DB)) });
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO adopt_hearts(cat_id,name,hearts,last_at) VALUES(?,?,1,?)
      ON CONFLICT(cat_id) DO UPDATE SET hearts=hearts+1, name=excluded.name, last_at=excluded.last_at`)
      .bind(catId, name, now),
    env.DB.prepare(`INSERT INTO adopt_events(cat_id,name,ip_hash,at) VALUES(?,?,?,?)`)
      .bind(catId, name, ipHash, now),
  ]);
  return jsonResponse({ ok: true, counted: true, ...(await state(env.DB)) });
}
