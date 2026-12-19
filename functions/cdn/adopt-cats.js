// GET /cdn/adopt-cats
// 等家貓資料 CDN 快取：農業部原始 JSON 600 筆全欄位約 645KB、還慢。
// 這裡邊緣快取 1 小時（stale-while-revalidate，過期先給舊的背景刷新），
// 且只留頁面用得到的欄位、只留 OPEN 的貓，體積砍到一成左右。
const MOA = 'https://data.moa.gov.tw/Service/OpenData/TransService.aspx?UnitId=QcbUEzN6E6DL&IsTransData=1&$top=600';
const FIELDS = ['animal_id', 'animal_subid', 'animal_kind', 'animal_status', 'animal_Variety',
  'animal_colour', 'animal_sex', 'animal_age', 'animal_place', 'animal_opendate',
  'animal_createtime', 'album_file', 'shelter_name', 'shelter_address', 'shelter_tel'];
const FRESH_MS = 3600 * 1000;

async function fetchSlim() {
  const r = await fetch(MOA, {
    headers: { accept: 'application/json' },
    cf: { cacheEverything: true, cacheTtl: 3600 },
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw new Error('moa ' + r.status);
  const data = await r.json();
  if (!Array.isArray(data)) throw new Error('moa not array');
  return data
    .filter(c => c.animal_kind === '貓' && (!c.animal_status || c.animal_status === 'OPEN'))
    .map(c => Object.fromEntries(FIELDS.map(f => [f, c[f] ?? ''])));
}

function buildResponse(cats, cacheState) {
  return new Response(JSON.stringify(cats), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': '*',
      'cache-control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
      'x-jumi-cache': cacheState,
      'x-cached-at': String(Date.now()),
    },
  });
}

let tableReady = false;
async function db(ctx) {
  const d = ctx.env && ctx.env.DB;
  if (!d) return null;
  if (!tableReady) {
    await d.prepare(`CREATE TABLE IF NOT EXISTS adopt_cats_cache
      (k TEXT PRIMARY KEY, body TEXT, at INTEGER)`).run();
    tableReady = true;
  }
  return d;
}

export async function onRequestGet(ctx) {
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const cacheKey = new Request('https://jumi-games.pages.dev/cdn/adopt-cats');
  let stale = null;
  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit) {
      const age = Date.now() - Number(hit.headers.get('x-cached-at') || 0);
      if (age < FRESH_MS) {
        const h = new Headers(hit.headers);
        h.set('x-jumi-cache', 'HIT');
        return new Response(hit.body, { status: 200, headers: h });
      }
      stale = hit;
    }
  }
  const d1 = await db(ctx).catch(() => null);
  if (!stale && d1) {
    try {
      const row = await d1.prepare('SELECT body, at FROM adopt_cats_cache WHERE k=?').bind('cats').first();
      if (row && row.body) {
        const res = new Response(row.body, { status: 200, headers: {
          'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*',
          'cache-control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
          'x-jumi-cache': Date.now() - row.at < FRESH_MS ? 'D1-HIT' : 'D1-STALE',
          'x-cached-at': String(row.at) } });
        if (cache && ctx.waitUntil) ctx.waitUntil(cache.put(cacheKey, res.clone()));
        if (Date.now() - row.at >= FRESH_MS && ctx.waitUntil) {
          ctx.waitUntil((async () => {
            const cats = await fetchSlim();
            await d1.prepare('INSERT OR REPLACE INTO adopt_cats_cache(k,body,at) VALUES(?,?,?)')
              .bind('cats', JSON.stringify(cats), Date.now()).run();
          })().catch(() => {}));
        }
        return res;
      }
    } catch (e) { /* 走上游 */ }
  }
  const refresh = async () => {
    const cats = await fetchSlim();
    const res = buildResponse(cats, 'MISS');
    if (cache) await cache.put(cacheKey, res.clone());
    if (d1) await d1.prepare('INSERT OR REPLACE INTO adopt_cats_cache(k,body,at) VALUES(?,?,?)')
      .bind('cats', JSON.stringify(cats), Date.now()).run().catch(() => {});
    return res;
  };
  if (stale) {
    // 先給舊資料（快），背景刷新；上游掛了也不影響訪客
    if (ctx.waitUntil) ctx.waitUntil(refresh().catch(() => {}));
    const h = new Headers(stale.headers);
    h.set('x-jumi-cache', 'STALE');
    return new Response(stale.body, { status: 200, headers: h });
  }
  try {
    return await refresh();
  } catch (e) {
    return new Response(JSON.stringify({ error: 'moa upstream failed', detail: String(e && e.message || e).slice(0, 80) }), {
      status: 502,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' },
    });
  }
}
