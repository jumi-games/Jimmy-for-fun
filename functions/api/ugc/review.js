// UGC 人工過審 — 焗米專用，header x-ugc-admin-token 必須等於 env.UGC_ADMIN_TOKEN
// GET  /api/ugc/review                 → 待審清單（不含 html 全文，含 flags 與大小）
// POST /api/ugc/review {id, action}    → approve|reject|takedown|restore
// approve 同時處理新版待審（pending_html → 原子切換 version+1）；
// takedown 下架已上架作品（removed_at），restore 恢復。GET 附檢舉清單。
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
//    storage（localStorage 存分）已與 dangerous 分離：沙盒 opaque origin 碰不到
//    主站 storage，只需真玩確認有 try/catch、不會在沙盒裡 throw 死掉。
//    要看 html 全文（事前沙箱掃描）走 GET /api/ugc/review-html?id=<id>，
//    同一把 admin token、rate limit + audit log，只回待審本體逐件取；
//    本端點仍不回全文，避免 token 外洩時一次倒出全部投稿。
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
  ensureUgcTable, isValidUgcId, timingSafeEqualStr, UGC_LIMITS, contentHash,
} from '../../_lib/ugc.js';

const ACTIONS = new Set(['approve', 'reject', 'takedown', 'restore', 'classify']);
const KINDS = new Set(['game', 'message']);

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
      `SELECT id, title, author, author_code, source, flags, status, version, pending_flags,
              kind, pending_kind,
              length(CAST(html AS BLOB)) AS size,
              length(CAST(pending_html AS BLOB)) AS pending_size,
              created_at, pending_at
       FROM ugc_games WHERE status = 'pending' OR pending_html IS NOT NULL
       ORDER BY CASE WHEN COALESCE(pending_kind, kind) = 'message' THEN 1 ELSE 0 END,
                created_at ASC LIMIT ?`
    ).bind(UGC_LIMITS.pendingMax).all();
    const parseFlags = raw => {
      try { return JSON.parse(raw || '[]'); } catch { return ['unparseable']; }
    };
    const pending = results.map(r => ({
      id: r.id, title: r.title, author: r.author, author_code: r.author_code,
      source: r.source,
      kind: r.status === 'pending' ? 'new' : 'update',
      // 陌生人測試分類：message=寫給焗米的信（排後、不進預設列表），null=未分類
      content_kind: (r.status === 'pending' ? r.kind : (r.pending_kind ?? r.kind)) || null,
      version: r.version || 1,
      flags: parseFlags(r.status === 'pending' ? r.flags : r.pending_flags),
      size: r.status === 'pending' ? r.size : r.pending_size,
      created_at: r.created_at, pending_at: r.pending_at,
    }));
    const queue = {
      pending_total: pending.length,
      game_first: pending.filter(x => x.content_kind !== 'message').length,
      message_last: pending.filter(x => x.content_kind === 'message').length,
      pending_max: UGC_LIMITS.pendingMax,
      message_pending_max: UGC_LIMITS.messagePendingMax,
    };
    const reports = (await env.DB.prepare(
      `SELECT r.id, r.game_id, r.reason, r.created_at, g.title, g.removed_at
       FROM ugc_reports r JOIN ugc_games g ON g.id = r.game_id
       WHERE r.resolved_at IS NULL ORDER BY r.created_at ASC LIMIT ?`
    ).bind(UGC_LIMITS.listMax).all()).results;
    return jsonResponse({ ok: true, pending, reports, queue });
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
      || !isValidUgcId(body.id) || !ACTIONS.has(body.action)
      || (body.kind !== undefined && !KINDS.has(body.kind))
      || (body.action === 'classify' && !KINDS.has(body.kind))) {
    return errorResponse(400, 'invalid_review', '過審資料格式不對，喵。');
  }
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureUgcTable(env.DB);
    const row = await env.DB.prepare(
      'SELECT status, version, pending_html, pending_flags, pending_kind, kind, removed_at FROM ugc_games WHERE id = ?'
    ).bind(body.id).first();
    if (!row) return errorResponse(404, 'not_found', '這件投稿不在這裡，喵。');

    if (body.action === 'classify') {
      // 陌生人測試人工分類：message 不進工廠預設列表（直接連結照常），game 恢復曝光
      await env.DB.prepare('UPDATE ugc_games SET kind = ? WHERE id = ?')
        .bind(body.kind, body.id).run();
      return jsonResponse({ ok: true, id: body.id, status: row.status, content_kind: body.kind });
    }

    if (body.action === 'takedown') {
      if (row.status !== 'approved' || row.removed_at) {
        return errorResponse(409, 'not_live', '這件作品沒在上架中，喵。');
      }
      await env.DB.prepare('UPDATE ugc_games SET removed_at = ? WHERE id = ?').bind(now, body.id).run();
      await env.DB.prepare(
        'UPDATE ugc_reports SET resolved_at = ? WHERE game_id = ? AND resolved_at IS NULL'
      ).bind(now, body.id).run();
      return jsonResponse({ ok: true, id: body.id, status: 'removed' });
    }
    if (body.action === 'restore') {
      if (!row.removed_at) return errorResponse(409, 'not_removed', '這件作品沒被下架，喵。');
      await env.DB.prepare('UPDATE ugc_games SET removed_at = NULL WHERE id = ?').bind(body.id).run();
      return jsonResponse({ ok: true, id: body.id, status: row.status });
    }
    if (body.action === 'approve' && row.status === 'approved' && row.pending_html) {
      // 新版切換：pending_html → html，version+1，舊版被取代（分享連結不變）；
      // 分類套用 pending_kind（審核員 body.kind 覆寫優先），content_hash 同步新版
      const newKind = body.kind || row.pending_kind || row.kind || null;
      const newHash = await contentHash(row.pending_html);
      await env.DB.prepare(
        `UPDATE ugc_games SET html = pending_html, flags = pending_flags,
         kind = ?, content_hash = ?,
         pending_html = NULL, pending_flags = NULL, pending_kind = NULL, pending_at = NULL,
         version = version + 1, reviewed_at = ?, updated_at = ?
         WHERE id = ? AND pending_html IS NOT NULL`
      ).bind(newKind, newHash, now, now, body.id).run();
      return jsonResponse({ ok: true, id: body.id, status: 'approved', version: (row.version || 1) + 1, content_kind: newKind });
    }
    if (body.action === 'reject' && row.status === 'approved' && row.pending_html) {
      await env.DB.prepare(
        `UPDATE ugc_games SET pending_html = NULL, pending_flags = NULL,
         pending_kind = NULL, pending_at = NULL, reviewed_at = ? WHERE id = ?`
      ).bind(now, body.id).run();
      return jsonResponse({ ok: true, id: body.id, status: 'approved', version: row.version || 1, update_rejected: true });
    }
    if (row.status !== 'pending') {
      return errorResponse(409, 'already_reviewed', '這件已經審過了，喵。');
    }
    const status = body.action === 'approve' ? 'approved' : 'rejected';
    // approve 可帶 kind 覆寫機器預分類（陌生人測試人工判定優先）
    const res = body.kind
      ? await env.DB.prepare(
        "UPDATE ugc_games SET status = ?, kind = ?, reviewed_at = ? WHERE id = ? AND status = 'pending'"
      ).bind(status, body.kind, now, body.id).run()
      : await env.DB.prepare(
        "UPDATE ugc_games SET status = ?, reviewed_at = ? WHERE id = ? AND status = 'pending'"
      ).bind(status, now, body.id).run();
    if (res.meta && res.meta.changes === 1) {
      return jsonResponse({ ok: true, id: body.id, status, ...(body.kind ? { content_kind: body.kind } : {}) });
    }
    return errorResponse(409, 'already_reviewed', '這件已經審過了，喵。');
  } catch (e) {
    return errorResponse(500, 'db_error', '過審失敗，喵。');
  }
}
