// UGC 更新作品 — POST /api/ugc/update {id, author_key, html, title?, rights_declared:true}
// 只有認領作者能更新。已上架作品的新版先進 pending_html 待審，過審才原子切換
// version+1（舊版在審核期間照常玩）；還在待審的作品直接換本體。
import {
  jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  validateUgcSubmission, ensureUgcTable, isValidUgcId, authorByKey,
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
    if (game.status === 'pending') {
      await env.DB.prepare(
        'UPDATE ugc_games SET title = ?, html = ?, flags = ?, updated_at = ? WHERE id = ?'
      ).bind(v.title, v.html, JSON.stringify(v.flags), now, game.id).run();
      return jsonResponse({ ok: true, id: game.id, status: 'pending', version: game.version || 1 });
    }
    if (game.status === 'rejected') {
      // 退回的作品更新後重新進待審
      await env.DB.prepare(
        `UPDATE ugc_games SET title = ?, html = ?, flags = ?, status = 'pending',
         reviewed_at = NULL, updated_at = ? WHERE id = ?`
      ).bind(v.title, v.html, JSON.stringify(v.flags), now, game.id).run();
      return jsonResponse({ ok: true, id: game.id, status: 'pending', version: game.version || 1 });
    }
    // approved：新版待審，舊版照常上架
    await env.DB.prepare(
      'UPDATE ugc_games SET pending_html = ?, pending_flags = ?, pending_at = ?, title = ?, updated_at = ? WHERE id = ?'
    ).bind(v.html, JSON.stringify(v.flags), now, v.title, now, game.id).run();
    return jsonResponse({
      ok: true, id: game.id, status: 'approved',
      version: game.version || 1, pending_update: true,
      message: '新版待審中，過審自動切換，喵。',
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '更新失敗，喵。');
  }
}
