// GET /api/open-data?kind=weather|quake — 公開資料同源代理（白名單，不開放任意網址）
// 讓真玩家瀏覽器穩定抓到真天氣/真地震；邊緣快取，失敗回 502 前端退示範。
const CITIES = [
  [25.03,121.56],[25.01,121.46],[24.99,121.30],[24.80,120.97],[24.14,120.68],
  [24.08,120.54],[23.48,120.45],[22.99,120.21],[22.62,120.31],[22.67,120.49],
  [24.70,121.74],[23.99,121.60],[22.75,121.15],
];
function upstream(kind, q) {
  if (kind === 'forecast') {
    const ok = v => v && v.split(',').length <= 20 && v.split(',').every(x => /^-?\d+(\.\d+)?$/.test(x));
    if (!ok(q.get('lat')) || !ok(q.get('lon'))) return null;
    return `https://api.open-meteo.com/v1/forecast?latitude=${q.get('lat')}&longitude=${q.get('lon')}&current=temperature_2m,precipitation,wind_speed_10m,relative_humidity_2m&hourly=precipitation_probability,relative_humidity_2m,wind_speed_10m,temperature_2m,precipitation&timezone=Asia%2FTaipei&forecast_days=4`;
  }
  if (kind === 'geo') {
    const name = (q.get('name') || '').slice(0, 60);
    if (!name) return null;
    return `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=zh&format=json`;
  }
  if (kind === 'quake90') {
    const start = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);
    return `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${start}&minlatitude=21.5&maxlatitude=25.5&minlongitude=119&maxlongitude=122.5&minmagnitude=3&limit=300&orderby=time`;
  }
  if (kind === 'weather') {
    const lat = CITIES.map(c => c[0]).join(','), lon = CITIES.map(c => c[1]).join(',');
    return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=precipitation_probability,temperature_2m,relative_humidity_2m,wind_speed_10m&forecast_days=3&timezone=Asia%2FTaipei`;
  }
  if (kind === 'quake') {
    const start = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    return `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${start}&minlatitude=21.5&maxlatitude=25.5&minlongitude=119.5&maxlongitude=122.5&minmagnitude=3.0&orderby=time&limit=200`;
  }
  return null;
}
export async function onRequestGet({ request }) {
  const kind = new URL(request.url).searchParams.get('kind');
  const url = upstream(kind, new URL(request.url).searchParams);
  if (!url) return new Response(JSON.stringify({ error: 'unknown kind' }), { status: 400, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } });
  const ttl = kind === 'weather' ? 900 : 1800;
  const cache = caches.default;
  const key = new Request(request.url);
  const hit = await cache.match(key);
  if (hit) return hit;
  try {
    const r = await fetch(url, { cf: { cacheTtl: ttl, cacheEverything: true } });
    if (!r.ok) throw new Error('upstream ' + r.status);
    const body = await r.text();
    const res = new Response(body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': `public, max-age=${ttl}`, 'x-jumi-source': kind, 'access-control-allow-origin': '*' } });
    await cache.put(key, res.clone());
    return res;
  } catch (e) {
    return new Response(JSON.stringify({ error: 'upstream unavailable' }), { status: 502, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } });
  }
}
