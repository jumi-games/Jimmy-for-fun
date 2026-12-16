// UGC 審核狀態 — POST /api/ugc/status {id, claim_token? | author_key?}
// pending/rejected 狀態只給持有 claim_token 或作者鑰匙的人（不洩漏審核進度給路人）；
// approved 且未下架的作品狀態公開可查。GET ?id= 同理但只回公開狀態。
import {
  jsonResponse, errorResponse, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  ensureUgcTable, isValidUgcId, hashSecret, timingSafeEqualStr, authorByKey,
} from '../../_lib/ugc.js';

function publicView(g) {
  return {
    ok: true, id: g.id, title: g.title, author: g.author,
    author_code: g.author_code || null,
    status: g.removed_at ? 'removed' : g.status,
    version: g.version || 1,
    pending_update: Boolean(g.pending_html),
    created_at: g.created_at, reviewed_at: g.reviewed_at,
    ...(g.status === 'approved' && !g.removed_at
      ? { url: `/factory/?game=${g.id}` } : {}),
  };
}

async function loadGame(env, id) {
  await ensureUgcTable(env.DB);
  return env.DB.prepare(
    `SELECT id, title, author, author_code, claim_hash, status, version,
            pending_html, removed_at, created_at, reviewed_at
     FROM ugc_games WHERE id = ?`
  ).bind(id).first();
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  const id = new URL(request.url).searchParams.get('id');
  if (!isValidUgcId(id)) return errorResponse(400, 'invalid_id', '遊戲編號格式不對，喵。');
  try {
    const g = await loadGame(env, id);
    if (!g || g.status !== 'approved' || g.removed_at) {
      return errorResponse(404, 'not_found', '這款遊戲不在這裡，喵。');
    }
    const { pending_html, claim_hash, ...view } = publicView(g);
    return jsonResponse(view);
  } catch (e) {
    return errorResponse(500, 'db_error', '狀態讀取失敗，喵。');
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准查，喵。');
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body) || !isValidUgcId(body.id)) {
    return errorResponse(400, 'invalid_status', '查詢資料格式不對，喵。');
  }
  try {
    const g = await loadGame(env, body.id);
    if (!g) return errorResponse(404, 'not_found', '這件投稿不在這裡，喵。');
    let authorized = g.status === 'approved' && !g.removed_at;
    if (!authorized && typeof body.claim_token === 'string' && body.claim_token.length <= 80 && g.claim_hash) {
      authorized = await timingSafeEqualStr(await hashSecret(body.claim_token), g.claim_hash);
    }
    if (!authorized && body.author_key !== undefined) {
      const author = await authorByKey(env.DB, body.author_key);
      authorized = Boolean(author && g.author_code && author.code === g.author_code);
    }
    if (!authorized) return errorResponse(403, 'unauthorized', '要認領碼或作者鑰匙才看得到，喵。');
    return jsonResponse(publicView(g));
  } catch (e) {
    return errorResponse(500, 'db_error', '狀態讀取失敗，喵。');
  }
}
