// UGC 人工過審 — 焗米專用，header x-ugc-admin-token 必須等於 env.UGC_ADMIN_TOKEN
// GET  /api/ugc/review                 → 待審清單（不含 html 全文，含 flags 與大小）
// POST /api/ugc/review {id, action}    → action: 'approve' | 'reject'
//
// 手動過審流程（焗米照做）：
// 1. 設定 Secret（只做一次，token 自己生一串長隨機字，不要進 repo/聊天紀錄）：
//      wrangler pages secret put UGC_ADMIN_TOKEN --project-name jumi-games
//    或 CF 後台 → Workers & Pages → jumi-games → Settings →
//    Variables and Secrets → 新增 Secret UGC_ADMIN_TOKEN（Production）。
//    沒設之前本端點一律回 503 review_not_configured（投稿照收、只是不能審）。
// 2. 看待審清單：
//      curl -H "x-ugc-admin-token: $UGC_ADMIN_TOKEN" \
//        https://jumi-games.pages.dev/api/ugc/review
//    flags 非空的先看：external_ref/network_api/dangerous/form/iframe_embed。
//    要看 html 全文去 D1 console 查（SELECT html FROM ugc_games WHERE id='...';），
//    本端點故意不回全文，避免 token 外洩時一次倒出全部投稿。
// 3. 過審 / 退回：
//      curl -X POST -H "x-ugc-admin-token: $UGC_ADMIN_TOKEN" \
//        -H 'content-type: application/json' \
//        -d '{"id":"<12hex>","action":"approve"}' \
//        https://jumi-games.pages.dev/api/ugc/review
//    approve 後出現在 /api/ugc/list，遊戲本體在 /api/ugc/game?id=<id>（CSP 沙盒）。
//    reject 保留紀錄（佔投稿者當日額度、防反覆投同一份），不公開。

import {
  jsonResponse, errorResponse, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  ensureUgcTable, isValidUgcId, timingSafeEqualStr, UGC_LIMITS,
} from '../../_lib/ugc.js';

const ACTIONS = new Map([['approve', 'approved'], ['reject', 'rejected']]);

// 回 null = 通過；否則回錯誤 Response
async function requireAdmin(request, env) {
  if (!env.UGC_ADMIN_TOKEN) {
    return errorResponse(503, 'review_not_configured', '過審還沒設定，焗米先去設 Secret，喵。');
  }
  if (browserOriginBlocked(request)) {
    return errorResponse(403, 'origin_blocked', '別站的網頁不准過審，喵。');
  }
  const token = request.headers.get('x-ugc-admin-token') || '';
  if (!(await timingSafeEqualStr(token, env.UGC_ADMIN_TOKEN))) {
    return errorResponse(401, 'unauthorized', '鑰匙不對，喵。');
  }
  return null;
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  const denied = await requireAdmin(request, env);
  if (denied) return denied;
  try {
    await ensureUgcTable(env.DB);
    const { results } = await env.DB.prepare(
      `SELECT id, title, author, source, flags,
              length(CAST(html AS BLOB)) AS size, created_at
       FROM ugc_games WHERE status = 'pending'
       ORDER BY created_at ASC LIMIT ?`
    ).bind(UGC_LIMITS.listMax).all();
    const pending = results.map(r => {
      let flags = [];
      try { flags = JSON.parse(r.flags); } catch { flags = ['unparseable']; }
      return {
        id: r.id, title: r.title, author: r.author, source: r.source,
        flags, size: r.size, created_at: r.created_at,
      };
    });
    return jsonResponse({ ok: true, pending });
  } catch (e) {
    return errorResponse(500, 'db_error', '待審清單讀取失敗，喵。');
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)
      || !isValidUgcId(body.id) || !ACTIONS.has(body.action)) {
    return errorResponse(400, 'invalid_review', '過審資料格式不對，喵。');
  }
  const status = ACTIONS.get(body.action);
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureUgcTable(env.DB);
    const res = await env.DB.prepare(
      "UPDATE ugc_games SET status = ?, reviewed_at = ? WHERE id = ? AND status = 'pending'"
    ).bind(status, now, body.id).run();
    if (res.meta && res.meta.changes === 1) {
      return jsonResponse({ ok: true, id: body.id, status });
    }
    const row = await env.DB.prepare(
      'SELECT status FROM ugc_games WHERE id = ?'
    ).bind(body.id).first();
    if (!row) return errorResponse(404, 'not_found', '這件投稿不在這裡，喵。');
    return errorResponse(409, 'already_reviewed', '這件已經審過了，喵。');
  } catch (e) {
    return errorResponse(500, 'db_error', '過審失敗，喵。');
  }
}
