// 焗米 PWA service worker：離線可玩（2026-12-12）
const V='jumi-v5'; // v5: Live2D斷頭修復清舊快取; v4: 手機QA juice/mobile.css更新; v3: 安裝鈕只首頁; v2: /assets/ stale-while-revalidate, HTML network-first
const CORE=['/','/index.html','/manifest.webmanifest','/assets/mobile.css','/assets/mobile.js','/assets/icon-192.png','/assets/icon-512.png','/assets/favicon.png','/assets/jumi-head.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  if(u.pathname.startsWith('/assets/')){ // 大檔先用快取秒開,背景更新
    e.respondWith(caches.open(V).then(async cache=>{
      const hit=await cache.match(e.request);
      const net=fetch(e.request).then(r=>{if(r.ok)cache.put(e.request,r.clone());return r;}).catch(()=>hit);
      return hit||net;
    }));
    return;
  }
  e.respondWith(
    fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(k=>k.put(e.request,c));return r;})
    .catch(()=>caches.match(e.request).then(m=>m||(e.request.mode==='navigate'?caches.match('/index.html'):Response.error())))
  );
});
