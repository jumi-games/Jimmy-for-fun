// POST /api/can/:id/act {action} → 做一步，回新狀態（伺服器算分，不接受自報分數）
import { ensureCanTables, handleAct, errorResponse } from '../../../_lib/can-store.js';
import { hitUsage } from '../../../_lib/usage.js';
import { readJsonBody } from '../../../_lib/validate.js';

export async function onRequestPost({ request, params, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  // 爆紅用量計數 §8.7（P0-8 尾巴）：act 是寫入類（一局最多 40 步，是 can 流量主體），
  // 計 1、只計數不擋、fail-open，理由同 agent-cat.js。與 can/act 別名共用邏輯，
  // 一次請求只進一個入口，不重複計。
  await hitUsage(env);
  await ensureCanTables(env.DB);
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  return handleAct(env.DB, env, request, params.id, body && body.action);
}
