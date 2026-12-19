// GET /api/adopt-photo?u=<pet.gov.tw 照片網址>
// 等家貓照片同源代理：pet.gov.tw 無 CORS，3D TextureLoader 跨域載入失敗會變黑臉。
// 白名單只准農業部寵物登記網 upload/pic 下的圖片，不開放任意網址（防 SSRF/開放代理）。
const ALLOWED = /^https:\/\/(www\.)?pet\.gov\.tw\/upload\/pic\/[A-Za-z0-9._-]+\.(png|jpe?g|gif|webp)$/i;

export async function onRequestGet({ request }) {
  const u = new URL(request.url).searchParams.get('u') || '';
  if (!ALLOWED.test(u)) {
    return new Response(JSON.stringify({ error: 'photo url not allowed' }), {
      status: 400,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' },
    });
  }
  try {
    const r = await fetch(u, {
      headers: {
        'user-agent': 'Mozilla/5.0 (compatible; JumiGames/1.0; +https://jumi-games.pages.dev/adopt/)',
        referer: 'https://www.pet.gov.tw/',
        accept: 'image/*',
      },
      cf: { cacheTtl: 86400, cacheEverything: true },
    });
    const type = r.headers.get('content-type') || '';
    if (!r.ok || !type.startsWith('image/')) throw new Error('upstream ' + r.status + ' ' + type);
    return new Response(r.body, {
      status: 200,
      headers: {
        'content-type': type,
        'access-control-allow-origin': '*',
        'cache-control': 'public, max-age=86400',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'photo upstream failed' }), {
      status: 502,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' },
    });
  }
}
