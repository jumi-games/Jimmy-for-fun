// GET /api/session?game=<slug> → 簽發遊玩 session token（綁 game+IP，2 小時）
// complete 事件與高分提交必須帶此 token，證明真的開過遊戲頁。
import { jsonResponse, errorResponse, browserOriginBlocked } from '../_lib/validate.js';
import { issueSession } from '../_lib/session.js';

const GAME_RE = /^[a-z0-9][a-z0-9-]{1,59}$/;

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '量測還沒開張，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准領 token，喵。');
  const game = new URL(request.url).searchParams.get('game') || '';
  if (!GAME_RE.test(game)) return errorResponse(400, 'invalid_game', '遊戲名不對，喵。');
  try {
    const token = await issueSession(env.DB, env, request, game);
    return jsonResponse({ ok: true, game, session_token: token, expires_in: 7200 });
  } catch { return errorResponse(500, 'db_error', 'token 簽不出來，喵。'); }
}
