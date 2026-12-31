// 邊緣快取（2026-01-01 D1 用量修復）：
// Pages Functions 回應不會因為 cache-control 就自動進 CDN 快取——
// 沒用 Cache API 明確 put，每次請求都重跑 handler 的 D1 查詢。
// /api/stats 一次約 18 條聚合掃 play_events 視窗，agent/排程反覆輪詢
// 就把 D1 每日 rows-read 額度燒掉。這裡用 caches.default 明確快取
// GET 聚合回應（per-colo），TTL 內重複請求零 D1 查詢。
// 本地 node 測試沒有 caches 全域 → 直接略過，行為與未快取相同。
// 只快取 200；錯誤回應不進快取，免得把暫時故障凍結整個 TTL。

function cacheStore() {
  try {
    return typeof caches !== 'undefined' && caches && caches.default ? caches.default : null;
  } catch { return null; }
}

// 快取鍵正規化：只留 path + 排序後 query，參數順序不同不重打 D1。
function cacheKey(request) {
  const url = new URL(request.url);
  url.searchParams.sort();
  return new Request(url.toString(), { method: 'GET' });
}

export async function edgeCacheGet(request) {
  const store = cacheStore();
  if (!store) return null;
  try {
    const hit = await store.match(cacheKey(request));
    if (!hit) return null;
    const headers = new Headers(hit.headers);
    headers.set('x-jumi-cache', 'hit');
    return new Response(hit.body, { status: hit.status, headers });
  } catch { return null; }
}

// ttlSec 寫進 s-maxage 讓 Cache API 到期淘汰；回應本身的 cache-control
// 由 handler 決定（瀏覽器端新鮮度），這裡只補 s-maxage 不覆寫 max-age。
export async function edgeCachePut(request, response, ttlSec, waitUntil) {
  const store = cacheStore();
  if (!store || !response || response.status !== 200) return response;
  try {
    const headers = new Headers(response.headers);
    const cc = headers.get('cache-control') || '';
    if (!/s-maxage=/.test(cc)) {
      headers.set('cache-control', `${cc ? cc + ', ' : ''}s-maxage=${ttlSec}`);
    }
    headers.set('x-jumi-cache', 'miss');
    const stored = new Response(response.clone().body, { status: response.status, headers });
    const put = store.put(cacheKey(request), stored).catch(() => {});
    if (typeof waitUntil === 'function') waitUntil(put); else await put;
    return new Response(response.body, { status: response.status, headers });
  } catch { return response; }
}
