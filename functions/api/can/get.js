// GET /api/can/get?game_id=... → MCP/OpenAPI 相容別名；正式端點 GET /api/can/:id
import { publicState } from '../../_lib/can-game.js';
import { ensureCanTables, loadGame, jsonResponse, errorResponse } from '../../_lib/can-store.js';

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureCanTables(env.DB);
  const id = new URL(request.url).searchParams.get('game_id');
  if (!id) return errorResponse(400, 'missing_game_id', '要給 ?game_id=，喵。');
  const row = await loadGame(env.DB, id);
  if (!row) return errorResponse(404, 'no_game', '找不到這局，喵。先 POST /api/can/new 開局。');
  return jsonResponse(publicState(JSON.parse(row.state), row.id, row.name, row.seed_hash));
}
