// GET /api/youbike — YouBike 即時車況代理
// 上游 JSON 無 CORS header，真玩家瀏覽器抓不到；此代理同源轉發並瘦身欄位。
// 快取 60 秒（邊緣 + 瀏覽器），不打爆上游；失敗回 502，前端自動退示範模式。
const UPSTREAM =
  'https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json';

export async function onRequestGet({ request }) {
  const cache = caches.default;
  const cacheKey = new Request(new URL(request.url).origin + '/api/youbike');
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  let raw;
  try {
    const r = await fetch(UPSTREAM, { cf: { cacheTtl: 60, cacheEverything: true } });
    if (!r.ok) throw new Error('upstream ' + r.status);
    raw = await r.json();
  } catch (e) {
    return new Response(JSON.stringify({ error: 'youbike upstream unavailable' }), {
      status: 502,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  const slim = (Array.isArray(raw) ? raw : [])
    .filter((s) => s && s.sna && String(s.act) !== '0')
    .map((s) => ({
      sna: s.sna,
      sarea: s.sarea,
      act: s.act,
      available_rent_bikes: s.available_rent_bikes,
      available_return_bikes: s.available_return_bikes,
      latitude: s.latitude,
      longitude: s.longitude,
      updateTime: s.updateTime,
    }));

  const res = new Response(JSON.stringify(slim), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=60',
      'x-jumi-source': 'taipei-youbike-immediate',
    },
  });
  await cache.put(cacheKey, res.clone());
  return res;
}
