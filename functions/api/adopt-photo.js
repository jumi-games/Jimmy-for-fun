// GET /api/adopt-photo?u=<pet.gov.tw 照片網址>
// 等家貓照片同源代理：pet.gov.tw 無 CORS，3D TextureLoader 跨域載入失敗會變黑臉。
// 白名單只准農業部寵物登記網 upload/pic 下的圖片，不開放任意網址（防 SSRF/開放代理）。
// 上游對海外/機房 IP 慢且挑剔：依序試 www/https、無 www、http，任一成功就回。
const ALLOWED = /^https:\/\/(www\.)?pet\.gov\.tw\/upload\/pic\/[A-Za-z0-9._-]+\.(png|jpe?g|gif|webp)$/i;

export async function onRequestGet({ request }) {
  const u = new URL(request.url).searchParams.get('u') || '';
  if (!ALLOWED.test(u)) {
    return new Response(JSON.stringify({ error: 'photo url not allowed' }), {
      status: 400,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' },
    });
  }
  const path = new URL(u).pathname;
  const variants = [
    'https://www.pet.gov.tw' + path,
    'https://pet.gov.tw' + path,
    'http://www.pet.gov.tw' + path,
  ];
  const errs = [];
  for (const v of variants) {
    try {
      const r = await fetch(v, {
        headers: {
          'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
          referer: 'https://www.pet.gov.tw/',
          accept: 'image/avif,image/webp,image/png,image/jpeg,*/*',
          'accept-language': 'zh-TW,zh;q=0.9',
        },
        cf: { cacheTtl: 86400, cacheEverything: true },
      });
      const type = r.headers.get('content-type') || '';
      if (!r.ok || !type.startsWith('image/')) { errs.push(v.split('/')[2] + ':' + r.status + ':' + type); continue; }
      return new Response(r.body, {
        status: 200,
        headers: {
          'content-type': type,
          'access-control-allow-origin': '*',
          'cache-control': 'public, max-age=86400',
        },
      });
    } catch (e) {
      errs.push(v.split('/')[2] + ':' + String(e && e.message || e).slice(0, 80));
    }
  }
  return new Response(JSON.stringify({ error: 'photo upstream failed', detail: errs }), {
    status: 502,
    headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' },
  });
}
