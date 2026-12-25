// POST /api/can/act {game_id, action} → MCP/OpenAPI 相容別名（up/down/left/right/tilt/meow/wait）
// 正式端點是 POST /api/can/:id/act，兩者共用同一套邏輯。
import { ensureCanTables, handleAct, errorResponse } from '../../_lib/can-store.js';
import { hitUsage } from '../../_lib/usage.js';
import { readJsonBody } from '../../_lib/validate.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  // 爆紅用量計數 §8.7（P0-8 尾巴）：act 是寫入類（一局最多 40 步，是 can 流量主體），
  // 計 1、只計數不擋、fail-open，理由同 agent-cat.js。與 [id]/act 是同一邏輯的
  // 兩個入口，一次請求只會進其中一個，不會重複計。
  await hitUsage(env);
  await ensureCanTables(env.DB);
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || !body.game_id) return errorResponse(400, 'missing_game_id', '要給 game_id，喵。');
  return handleAct(env.DB, env, request, body.game_id, body.action);
}
