// Assembles geometry.bin from two gzip parts (each under the 5MB file budget).
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (!url.pathname.endsWith('/games/fog-forest/world/geometry.bin')) return;
  e.respondWith((async () => {
    const parts = [];
    for (const n of ['geometry.part1.gz', 'geometry.part2.gz']) {
      const r = await fetch(new URL(n, e.request.url));
      if (!r.ok) throw new Error('part ' + n + ' ' + r.status);
      const buf = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      parts.push(new Uint8Array(buf));
    }
    const total = parts[0].length + parts[1].length;
    const out = new Uint8Array(total);
    out.set(parts[0], 0); out.set(parts[1], parts[0].length);
    return new Response(out, { headers: { 'content-type': 'application/octet-stream' } });
  })());
});
