// UGC 作者 — GET /api/ugc/author?code=a-xxxxxxxx（公開作品牆）
//             POST /api/ugc/author {author_key}（我的作品，含待審/退回狀態）
import {
  jsonResponse, errorResponse, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  ensureUgcTable, isValidAuthorCode, authorByKey, UGC_LIMITS,
} from '../../_lib/ugc.js';

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  const code = new URL(request.url).searchParams.get('code');
  if (!isValidAuthorCode(code)) return errorResponse(400, 'invalid_author_code', '作者代碼格式不對，喵。');
  try {
    await ensureUgcTable(env.DB);
    const author = await env.DB.prepare(
      'SELECT code, name, created_at FROM ugc_authors WHERE code = ?'
    ).bind(code).first();
    if (!author) return errorResponse(404, 'not_found', '這位作者不在這裡，喵。');
    const { results } = await env.DB.prepare(
      `SELECT id, title, author, source, version, created_at FROM ugc_games
       WHERE author_code = ? AND status = 'approved' AND removed_at IS NULL
       ORDER BY created_at DESC LIMIT ?`
    ).bind(code, UGC_LIMITS.listMax).all();
    return jsonResponse(
      { ok: true, author, games: results },
      200, { 'cache-control': 'public, max-age=60' },
    );
  } catch (e) {
    return errorResponse(500, 'db_error', '作者頁讀取失敗，喵。');
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准查，喵。');
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  try {
    await ensureUgcTable(env.DB);
    const author = await authorByKey(env.DB, parsed.body && parsed.body.author_key);
    if (!author) return errorResponse(401, 'invalid_author_key', '作者鑰匙不對，喵。');
    const { results } = await env.DB.prepare(
      `SELECT id, title, author, source, status, version, pending_at, removed_at,
              created_at, reviewed_at
       FROM ugc_games WHERE author_code = ?
       ORDER BY created_at DESC LIMIT ?`
    ).bind(author.code, UGC_LIMITS.listMax).all();
    const games = results.map(g => ({
      id: g.id, title: g.title, author: g.author, source: g.source,
      status: g.removed_at ? 'removed' : g.status,
      version: g.version || 1,
      pending_update: Boolean(g.pending_at),
      created_at: g.created_at, reviewed_at: g.reviewed_at,
      ...(g.status === 'approved' && !g.removed_at ? { url: `/factory/?game=${g.id}` } : {}),
    }));
    return jsonResponse({
      ok: true,
      author: { code: author.code, name: author.name, created_at: author.created_at },
      author_url: `/factory/author/${author.code}/`,
      games,
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '作品清單讀取失敗，喵。');
  }
}
