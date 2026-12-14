// GET /api/can/leaderboard → 前 20 名已結束局（伺服器算分）
import { ensureCanTables, leaderboard, jsonResponse, errorResponse } from '../../_lib/can-store.js';

export async function onRequestGet({ env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureCanTables(env.DB);
  return jsonResponse({ ok: true, game: 'foggy-can', leaderboard: await leaderboard(env.DB) });
}
