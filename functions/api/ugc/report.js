// UGC 檢舉 — POST /api/ugc/report {id, reason?}
// 只收已上架作品；同 IP 同作品 24h 一次、同 IP 每日上限 10。
// 檢舉不自動下架（防惡意檢舉戰），進管理佇列由焗米 review takedown。
import {
  jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import { ensureUgcTable, isValidUgcId } from '../../_lib/ugc.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准檢舉，喵。');
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body || {};
  if (!isValidUgcId(body.id)) return errorResponse(400, 'invalid_id', '遊戲編號格式不對，喵。');
  const reason = typeof body.reason === 'string'
    ? body.reason.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, 200) : '';
  try {
    await ensureUgcTable(env.DB);
    const game = await env.DB.prepare(
      "SELECT id FROM ugc_games WHERE id = ? AND status = 'approved' AND removed_at IS NULL"
    ).bind(body.id).first();
    if (!game) return errorResponse(404, 'not_found', '這款遊戲不在這裡，喵。');
    const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
    const now = Math.floor(Date.now() / 1000);
    const dup = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM ugc_reports WHERE ip_hash = ? AND game_id = ? AND created_at > ?'
    ).bind(ipHash, body.id, now - 86400).first();
    if (dup && dup.c > 0) return jsonResponse({ ok: true, already_reported: true });
    const mine = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM ugc_reports WHERE ip_hash = ? AND created_at > ?'
    ).bind(ipHash, now - 86400).first();
    if (mine && mine.c >= 10) return errorResponse(429, 'rate_limited', '今天檢舉太多了，喵。');
    await env.DB.prepare(
      'INSERT INTO ugc_reports (game_id, reason, ip_hash, created_at) VALUES (?, ?, ?, ?)'
    ).bind(body.id, reason, ipHash, now).run();
    return jsonResponse({ ok: true, reported: true }, 201);
  } catch (e) {
    return errorResponse(500, 'db_error', '檢舉送不出去，喵。');
  }
}
