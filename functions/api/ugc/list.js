// UGC 已過審清單 — GET /api/ugc/list?limit=50（上限 50）
// 只回 approved 的公開欄位，不含 html / ip_hash / flags。

import { jsonResponse, errorResponse } from '../../_lib/validate.js';
import { ensureUgcTable, UGC_LIMITS } from '../../_lib/ugc.js';

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  const url = new URL(request.url);
  const raw = Number(url.searchParams.get('limit'));
  const limit = Number.isFinite(raw) && raw > 0
    ? Math.min(Math.floor(raw), UGC_LIMITS.listMax)
    : UGC_LIMITS.listMax;
  try {
    await ensureUgcTable(env.DB);
    const { results } = await env.DB.prepare(
      `SELECT id, title, author, author_code, source, version, created_at FROM ugc_games
       WHERE status = 'approved' AND removed_at IS NULL ORDER BY created_at DESC LIMIT ?`
    ).bind(limit).all();
    return jsonResponse({ ok: true, games: results }, 200, {
      'cache-control': 'public, max-age=60',
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '清單讀取失敗，喵。');
  }
}
