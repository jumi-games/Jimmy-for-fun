// GET /api/can/:id → 查狀態（非同步回合，隨時回來續玩）
import { publicState } from '../../_lib/can-game.js';
import { ensureCanTables, loadGame, jsonResponse, errorResponse } from '../../_lib/can-store.js';

export async function onRequestGet({ params, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureCanTables(env.DB);
  const row = await loadGame(env.DB, params.id);
  if (!row) return errorResponse(404, 'no_game', '找不到這局，喵。先 POST /api/can/new 開局。');
  return jsonResponse(publicState(JSON.parse(row.state), row.id, row.name, row.seed_hash));
}
