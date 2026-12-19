// GET /cdn/adopt-photo?w=640&u=<pet.gov.tw 照片網址>
// 等家貓照片 CDN 代理：pet.gov.tw 無 CORS 且上游超慢（原圖常是 MB 級 PNG）。
// 三層加速：① Cloudflare 邊緣 Cache API 長快取（同 colo 後續全 HIT，不再打上游）
// ② cf.image 邊緣壓縮轉 WebP 縮寬（未開通 Image Resizing 時自動退回原圖，不假裝）
// ③ 上游多變體競速 + timeout，不再依序等三個慢請求。
// 白名單只准農業部寵物登記網 upload/pic 下的圖片，不開放任意網址（防 SSRF/開放代理）。
const ALLOWED = /^https:\/\/(www\.)?pet\.gov\.tw\/upload\/pic\/[A-Za-z0-9._-]+\.(png|jpe?g|gif|webp)$/i;
const WIDTHS = [320, 512, 640, 1024];
const YEAR = 31536000;

function jsonErr(status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' },
  });
}

async function fetchUpstream(variant, width, resize) {
  const cf = { cacheEverything: true, cacheTtl: 2592000 };
  if (resize) cf.image = { width, quality: 70, format: 'webp', fit: 'scale-down' };
  const r = await fetch(variant, {
    headers: {
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      referer: 'https://www.pet.gov.tw/',
      accept: 'image/avif,image/webp,image/png,image/jpeg,*/*',
      'accept-language': 'zh-TW,zh;q=0.9',
    },
    cf,
    signal: AbortSignal.timeout(resize?5000:6000),
  });
  const type = r.headers.get('content-type') || '';
  if (!r.ok || !type.startsWith('image/')) throw new Error(variant.split('/')[2] + ':' + r.status + ':' + type);
  return r;
}

export async function onRequestGet(ctx) {
  const url = new URL(ctx.request.url);
  const u = url.searchParams.get('u') || '';
  if (!ALLOWED.test(u)) return jsonErr(400, { error: 'photo url not allowed' });
  const want = parseInt(url.searchParams.get('w') || '640', 10);
  const width = WIDTHS.reduce((a, b) => (Math.abs(b - want) < Math.abs(a - want) ? b : a), 640);
  const path = new URL(u).pathname;

  // 邊緣快取：key 只含路徑+寬度，同圖不同 u 寫法共用一份
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const cacheKey = new Request('https://jumi-games.pages.dev/cdn/adopt-photo' + path + '?w=' + width);
  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit && hit.status === 200) {
      const h = new Headers(hit.headers);
      h.set('x-jumi-cache', 'HIT');
      return new Response(hit.body, { status: 200, headers: h });
    }
    if (hit && Date.now() - Number(hit.headers.get('x-cached-at') || 0) < 60000) {
      const h = new Headers(hit.headers);
      h.set('x-jumi-cache', 'NEG-HIT');
      return new Response(hit.body, { status: 502, headers: h });
    }
  }

  const variants = [
    'https://www.pet.gov.tw' + path,
    'https://pet.gov.tw' + path,
    'http://www.pet.gov.tw' + path,
  ];
  let upstream = null;
  const errs = [];
  // 先試邊緣壓縮版（成功就是 WebP 小圖）；失敗快速退回原圖競速
  try {
    upstream = await fetchUpstream(variants[0], width, true);
  } catch (e) {
    errs.push('resize:' + String(e && e.message || e).slice(0, 80));
  }
  if (!upstream) {
    try {
      upstream = await Promise.any(variants.map(v => fetchUpstream(v, width, false)));
    } catch (e) {
      const list = (e && e.errors) || [e];
      list.forEach(x => errs.push(String(x && x.message || x).slice(0, 80)));
      const neg = new Response(JSON.stringify({ error: 'photo upstream failed', detail: errs }), {
        status: 502,
        headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*',
          'cache-control': 'public, max-age=60', 'x-cached-at': String(Date.now()), 'x-jumi-cache': 'MISS' },
      });
      if (cache && ctx.waitUntil) ctx.waitUntil(cache.put(cacheKey, neg.clone()));
      return neg;
    }
  }

  const type = upstream.headers.get('content-type') || 'image/jpeg';
  const res = new Response(upstream.body, {
    status: 200,
    headers: {
      'content-type': type,
      'access-control-allow-origin': '*',
      // 照片檔名即內容識別，不會換圖：瀏覽器+CDN 長快取 immutable
      'cache-control': 'public, max-age=' + YEAR + ', s-maxage=' + YEAR + ', immutable',
      'x-jumi-cache': 'MISS',
      'x-jumi-resized': type === 'image/webp' ? 'webp-' + width : 'original',
    },
  });
  if (cache && ctx.waitUntil) ctx.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
}
