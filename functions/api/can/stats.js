// GET /api/can/stats → 狩獵監測：總局數/完成數/不重複玩家（IP雜湊計數）/最近戰況
// 只回計數與暱稱，絕不回 ip_hash 或任何個資。
import { ensureCanTables, canStats, jsonResponse, errorResponse } from '../../_lib/can-store.js';

export async function onRequestGet({ env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureCanTables(env.DB);
  return jsonResponse(await canStats(env.DB));
}

export async function onRequestHead(ctx){ const r=await onRequestGet(ctx); return new Response(null,{status:r.status,headers:r.headers}); }
