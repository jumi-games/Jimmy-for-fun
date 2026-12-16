// UGC 待審 html 全文取件 — 焗米審核專用（事前沙箱掃描用，2026-12-16）
// GET /api/ugc/review-html?id=<12hex>
//   header x-ugc-admin-token 必須等於 env.UGC_ADMIN_TOKEN（與 review 同一把鑰匙）。
//   只回「待審」本體：status='pending' 的 html，或已上架作品的 pending_html（新版待審）。
//   已核准/已駁回/不存在一律不回全文（核准版走公開 /api/ugc/game）。
//
// 防護（全文端點是高價值目標，逐層）：
// - 無 token → 401；錯 token → 403（timing-safe 比較）；跨站 Origin → 403。
// - rate limit：同 ip_hash 60 秒內取件嘗試（成功+失敗都算）≥30 次 → 429。
// - audit log：每次嘗試寫 ugc_admin_audit（game_id、結果、ip_hash、時間），
//   不存 token、不存原始 IP、不存 html。token 外洩時可追取了哪些件。
// - 回 JSON 不回 text/html：瀏覽器直接開也不會執行投稿程式。
// - cache-control no-store（jsonResponse 預設）。

import {
  jsonResponse, errorResponse, browserOriginBlocked, hashIp,
} from '../../_lib/validate.js';
import {
  ensureUgcTable, isValidUgcId, timingSafeEqualStr,
} from '../../_lib/ugc.js';

const RATE_MAX = 30;        // 同 ip_hash 每分鐘取件嘗試上限
const RATE_WINDOW = 60;     // 秒

async function audit(db, gameId, result, ipHash, now) {
  try {
    await db.prepare(
      'INSERT INTO ugc_admin_audit (game_id, action, result, ip_hash, created_at) VALUES (?, ?, ?, ?, ?)'
    ).bind(gameId || '', 'fetch_pending_html', result, ipHash, now).run();
  } catch { /* audit 寫失敗不擋審核，但成功取件前會先檢查表存在（ensureUgcTable） */ }
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  if (!env.UGC_ADMIN_TOKEN) {
    return errorResponse(503, 'review_not_configured', '過審還沒設定，焗米先去設 Secret，喵。');
  }
  const now = Math.floor(Date.now() / 1000);
  const url = new URL(request.url);
  const id = url.searchParams.get('id') || '';
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');

  try {
    await ensureUgcTable(env.DB);

    // rate limit 先於 token 驗證：暴力猜 token 也吃額度
    const recent = await env.DB.prepare(
      `SELECT COUNT(*) AS n FROM ugc_admin_audit
       WHERE ip_hash = ? AND action = 'fetch_pending_html' AND created_at > ?`
    ).bind(ipHash, now - RATE_WINDOW).first();
    if (recent && recent.n >= RATE_MAX) {
      return errorResponse(429, 'rate_limited', '取太快了，休息一下，喵。');
    }

    if (browserOriginBlocked(request)) {
      await audit(env.DB, id, 'origin_blocked', ipHash, now);
      return errorResponse(403, 'origin_blocked', '別站的網頁不准取件，喵。');
    }
    const token = request.headers.get('x-ugc-admin-token') || '';
    if (!token) {
      await audit(env.DB, id, 'no_token', ipHash, now);
      return errorResponse(401, 'unauthorized', '沒帶鑰匙，喵。');
    }
    if (!(await timingSafeEqualStr(token, env.UGC_ADMIN_TOKEN))) {
      await audit(env.DB, id, 'bad_token', ipHash, now);
      return errorResponse(403, 'forbidden', '鑰匙不對，喵。');
    }
    if (!isValidUgcId(id)) {
      await audit(env.DB, id.slice(0, 32), 'bad_id', ipHash, now);
      return errorResponse(400, 'invalid_id', '投稿編號格式不對，喵。');
    }

    const row = await env.DB.prepare(
      `SELECT id, title, author, source, status, version, flags, pending_flags,
              html, pending_html, created_at, pending_at
       FROM ugc_games WHERE id = ?`
    ).bind(id).first();
    if (!row) {
      await audit(env.DB, id, 'not_found', ipHash, now);
      return errorResponse(404, 'not_found', '這件投稿不在這裡，喵。');
    }
    let kind, html, flagsRaw;
    if (row.status === 'pending') {
      kind = 'new'; html = row.html; flagsRaw = row.flags;
    } else if (row.status === 'approved' && row.pending_html) {
      kind = 'update'; html = row.pending_html; flagsRaw = row.pending_flags;
    } else {
      await audit(env.DB, id, 'not_pending', ipHash, now);
      return errorResponse(409, 'not_pending', '這件不在待審，全文不給，喵。');
    }
    let flags;
    try { flags = JSON.parse(flagsRaw || '[]'); } catch { flags = ['unparseable']; }
    await audit(env.DB, id, 'ok', ipHash, now);
    return jsonResponse({
      ok: true, id: row.id, kind, title: row.title, author: row.author,
      source: row.source, version: row.version || 1, flags,
      size: new TextEncoder().encode(html).length,
      created_at: row.created_at, pending_at: row.pending_at,
      html,
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '取件失敗，喵。');
  }
}
