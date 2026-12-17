// 焗米 PWA service worker：離線可玩（2026-12-12）
const V='jumi-v9'; // v9: 首頁卡片拉長修復+玩家投稿封面清舊快取; v8: fullscreen鈕SVG正圓版清舊快取(首席親眼抓到舊⛶字形還在); v7: P0-3 sprite PNG->WebP 132張省12.76MB+mobile.css補28頁; v6: P0-5 預快取補 hero/motion 真實資產+mobile.css 無障礙層; v5: Live2D斷頭修復清舊快取; v4: 手機QA juice/mobile.css更新; v3: 安裝鈕只首頁; v2: /assets/ stale-while-revalidate, HTML network-first
// hero/motion 資產依 index.html 實際引用：motion.css/motion.js、hero 圖 jumi-head-keyed.webp（逐一確認檔案存在才加入，addAll 任一 404 全掛）
// 未加 assets/sprites/jumi3-boss.webp（轉WebP後約30KB、手機版 display:none），避免預快取灌水；造訪首頁時仍會經 /assets/ SWR 進快取
const CORE=['/','/index.html','/manifest.webmanifest','/assets/mobile.css','/assets/mobile.js','/assets/motion.css','/assets/motion.js','/assets/jumi-head-keyed.webp','/assets/icon-192.png','/assets/icon-512.png','/assets/favicon.png','/assets/jumi-head.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  if(u.pathname.startsWith('/assets/')){ // 大檔先用快取秒開,背景更新
    e.respondWith(caches.open(V).then(async cache=>{
      const hit=await cache.match(e.request);
      const net=fetch(e.request).then(r=>{if(r.ok)cache.put(e.request,r.clone());return r;}).catch(()=>hit||Response.error());
      return hit||net;
    }));
    return;
  }
  e.respondWith(
    fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c));}return r;})
    .catch(()=>caches.match(e.request).then(m=>m||(e.request.mode==='navigate'?caches.match('/index.html'):Response.error())))
  );
});
