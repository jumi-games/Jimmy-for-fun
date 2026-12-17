// UGC 遊戲本體 — GET /api/ugc/game?id=<12 hex>
// 只回 approved；pending/rejected/不存在一律 404（不洩漏審核狀態）。
//
// 隔離防線（這支的重點）：CSP sandbox 不給 allow-same-origin → opaque origin，
// 遊戲碰不到主站 cookie/localStorage/DOM；connect-src 'none' 斷所有網路外送；
// img/media 只准 data:/blob: + 官方素材包 /assets/（白名單 hotlink）；font data:；form-action 'none'。
// 前端請用 <iframe sandbox="allow-scripts" src="/api/ugc/game?id=..."> 嵌入，
// 雙層沙盒。scanHtml 標記只是輔助，這裡才是真的牆。

import { errorResponse } from '../../_lib/validate.js';
import { ensureUgcTable, isValidUgcId } from '../../_lib/ugc.js';

const CSP = "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; "
  + "style-src 'unsafe-inline'; img-src data: blob: https://jumi-games.pages.dev/assets/; "
  + "media-src data: blob: https://jumi-games.pages.dev/assets/; "
  + "font-src data:; connect-src 'none'; frame-ancestors 'self'; "
  + "base-uri 'none'; form-action 'none'";

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  const id = new URL(request.url).searchParams.get('id');
  if (!isValidUgcId(id)) return errorResponse(400, 'invalid_id', '遊戲編號格式不對，喵。');
  try {
    await ensureUgcTable(env.DB);
    const row = await env.DB.prepare(
      "SELECT html FROM ugc_games WHERE id = ? AND status = 'approved' AND removed_at IS NULL"
    ).bind(id).first();
    if (!row) return errorResponse(404, 'not_found', '這款遊戲不在這裡，喵。');
    return new Response(row.html, {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'content-security-policy': CSP,
        'x-content-type-options': 'nosniff',
        'cache-control': 'public, max-age=300',
        'x-robots-tag': 'noindex',
      },
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '遊戲讀取失敗，喵。');
  }
}
