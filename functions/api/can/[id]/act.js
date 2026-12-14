// POST /api/can/:id/act {action} → 做一步，回新狀態（伺服器算分，不接受自報分數）
import { ensureCanTables, handleAct, errorResponse } from '../../../_lib/can-store.js';

export async function onRequestPost({ request, params, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureCanTables(env.DB);
  let body;
  try { body = await request.json(); } catch {
    return errorResponse(400, 'invalid_json', 'JSON 格式不對，喵。');
  }
  return handleAct(env.DB, request, params.id, body && body.action);
}
