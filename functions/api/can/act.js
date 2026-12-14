// POST /api/can/act {game_id, action} → MCP/OpenAPI 相容別名（up/down/left/right/tilt/meow/wait）
// 正式端點是 POST /api/can/:id/act，兩者共用同一套邏輯。
import { ensureCanTables, handleAct, errorResponse } from '../../_lib/can-store.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureCanTables(env.DB);
  let body;
  try { body = await request.json(); } catch {
    return errorResponse(400, 'invalid_json', 'JSON 格式不對，喵。');
  }
  if (!body || !body.game_id) return errorResponse(400, 'no_game', '要給 game_id，喵。');
  return handleAct(env.DB, request, body.game_id, body.action);
}
