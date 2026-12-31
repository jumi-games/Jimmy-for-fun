// GET /api/can/stats → 狩獵監測：總局數/完成數/不重複玩家（IP雜湊計數）/最近戰況
// 只回計數與暱稱，絕不回 ip_hash 或任何個資。
// 邊緣快取 60 秒（2027-01-01 D1 用量修復）：canStats 是全表聚合，
// 輪詢不該每次重掃 can_games。
import { ensureCanTables, canStats, jsonResponse, errorResponse } from '../../_lib/can-store.js';
import { edgeCacheGet, edgeCachePut } from '../../_lib/edge-cache.js';

export async function onRequestGet(ctx) {
  const { request, env } = ctx;
  const waitUntil = ctx.waitUntil ? ctx.waitUntil.bind(ctx) : undefined;
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  const cached = request ? await edgeCacheGet(request) : null;
  if (cached) return cached;
  await ensureCanTables(env.DB);
  const res = jsonResponse(await canStats(env.DB), 200, { 'cache-control': 'public, max-age=60' });
  return request ? edgeCachePut(request, res, 60, waitUntil) : res;
}

export async function onRequestHead(ctx){ const r=await onRequestGet(ctx); return new Response(null,{status:r.status,headers:r.headers}); }
