// UGC 更新作品 — POST /api/ugc/update {id, author_key, html, title?, rights_declared:true}
// 只有認領作者能更新。已上架作品的新版先進 pending_html 待審，過審才原子切換
// version+1（舊版在審核期間照常玩）；還在待審的作品直接換本體。
// 防洪（2026-12-27）：同作者 24h 更新 ≤5、同作品 24h ≤3（ugc_update_log 計數）；
// 內容沒變擋下；退回作品重新進待審也要過佇列上限（全域/訊息型/同作者待審）。
import {
  jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  validateUgcSubmission, ensureUgcTable, isValidUgcId, authorByKey,
  UGC_LIMITS, classifyKind, contentHash, normalizeAuthorKey,
} from '../../_lib/ugc.js';

const BODY_MAX = 262144;

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准更新，喵。');
  const parsed = await readJsonBody(request, BODY_MAX);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body) || !isValidUgcId(body.id)) {
    return errorResponse(400, 'invalid_update', '更新資料格式不對，喵。');
  }
  try {
    await ensureUgcTable(env.DB);
    const author = await authorByKey(env.DB, body.author_key);
    if (!author) return errorResponse(401, 'invalid_author_key', '作者鑰匙不對，喵。');
    const game = await env.DB.prepare(
      'SELECT id, title, author, source, status, author_code, version, removed_at FROM ugc_games WHERE id = ?'
    ).bind(body.id).first();
    if (!game) return errorResponse(404, 'not_found', '這件投稿不在這裡，喵。');
    if (!game.author_code || game.author_code !== author.code) {
      return errorResponse(403, 'not_owner', '這不是你的作品，不准改，喵。');
    }
    if (game.removed_at) return errorResponse(409, 'removed', '作品已被下架，先申訴再更新，喵。');

    const v = validateUgcSubmission({
      title: body.title !== undefined ? body.title : game.title,
      author: game.author,
      source: game.source,
      html: body.html,
      rights_declared: body.rights_declared,
    });
    if (!v.ok) return errorResponse(400, v.error, v.message);

    const now = Math.floor(Date.now() / 1000);
    const dayAgo = now - 86400;
    // 更新限流：防同一作者/作品無限 churn 待審佇列
    const updCount = async (sql, ...binds) =>
      (await env.DB.prepare(sql).bind(...binds).first())?.c ?? 0;
    if (await updCount(
      'SELECT COUNT(*) AS c FROM ugc_update_log WHERE author_code = ? AND created_at > ?',
      author.code, dayAgo) >= UGC_LIMITS.perAuthorUpdatesPerDay) {
      return errorResponse(429, 'update_rate_limited', '今天更新太多次了，明天再來，喵。');
    }
    if (await updCount(
      'SELECT COUNT(*) AS c FROM ugc_update_log WHERE game_id = ? AND created_at > ?',
      game.id, dayAgo) >= UGC_LIMITS.perGameUpdatesPerDay) {
      return errorResponse(429, 'update_rate_limited', '這款今天更新太多次了，明天再來，喵。');
    }
    const hash = await contentHash(v.html);
    const kind = classifyKind(v.title, v.html);
    const cur = await env.DB.prepare(
      'SELECT content_hash FROM ugc_games WHERE id = ?').bind(game.id).first();
    if (cur && cur.content_hash && cur.content_hash === hash && game.status !== 'rejected') {
      return errorResponse(409, 'no_change', '內容跟現在一樣，不用更新，喵。');
    }
    const logUpdate = () => env.DB.prepare(
      'INSERT INTO ugc_update_log (game_id, author_code, created_at) VALUES (?, ?, ?)'
    ).bind(game.id, author.code, now).run();

    if (game.status === 'pending') {
      await env.DB.prepare(
        'UPDATE ugc_games SET title = ?, html = ?, flags = ?, kind = ?, content_hash = ?, updated_at = ? WHERE id = ?'
      ).bind(v.title, v.html, JSON.stringify(v.flags), kind, hash, now, game.id).run();
      await logUpdate();
      return jsonResponse({ ok: true, id: game.id, status: 'pending', version: game.version || 1 });
    }
    if (game.status === 'rejected') {
      // 退回的作品更新後重新進待審——也要過佇列上限，不能繞防洪
      const authorKey = normalizeAuthorKey(game.author);
      const res = await env.DB.prepare(
        `UPDATE ugc_games SET title = ?, html = ?, flags = ?, kind = ?, content_hash = ?,
         status = 'pending', reviewed_at = NULL, updated_at = ?
         WHERE id = ? AND status = 'rejected'
           AND (SELECT COUNT(*) FROM ugc_games WHERE status = 'pending') < ?
           AND (SELECT COUNT(*) FROM ugc_games WHERE status = 'pending'
                AND (author_key = ? OR author_code = ?)) < ?
           AND (? IS NULL OR ? <> 'message'
                OR (SELECT COUNT(*) FROM ugc_games
                    WHERE status = 'pending' AND kind = 'message') < ?)`
      ).bind(v.title, v.html, JSON.stringify(v.flags), kind, hash, now, game.id,
        UGC_LIMITS.pendingMax, authorKey, author.code, UGC_LIMITS.perAuthorPendingMax,
        kind, kind, UGC_LIMITS.messagePendingMax).run();
      if (!res.meta || res.meta.changes !== 1) {
        return errorResponse(503, 'pending_full', '待審箱塞滿了，晚點再送，喵。');
      }
      await logUpdate();
      return jsonResponse({ ok: true, id: game.id, status: 'pending', version: game.version || 1 });
    }
    // approved：新版待審，舊版照常上架；新版分類進 pending_kind，過審才套用
    await env.DB.prepare(
      'UPDATE ugc_games SET pending_html = ?, pending_flags = ?, pending_kind = ?, pending_at = ?, title = ?, updated_at = ? WHERE id = ?'
    ).bind(v.html, JSON.stringify(v.flags), kind, now, v.title, now, game.id).run();
    await logUpdate();
    return jsonResponse({
      ok: true, id: game.id, status: 'approved',
      version: game.version || 1, pending_update: true,
      message: '新版待審中，過審自動切換，喵。',
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '更新失敗，喵。');
  }
}
