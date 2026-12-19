// 等家貓 CDN 代理測試：邊緣快取 HIT 不再打上游、壓縮失敗退原圖、白名單、資料瘦身+快取
import assert from 'node:assert';

const store = new Map();
globalThis.caches = {
  default: {
    async match(req) { const r = store.get(req.url); return r ? r.clone() : undefined; },
    async put(req, res) { store.set(req.url, res.clone()); },
  },
};
let upstreamCalls = 0;
let resizeFails = false;
globalThis.fetch = async (url, opts = {}) => {
  upstreamCalls++;
  const u = String(url);
  if (u.includes('data.moa.gov.tw')) {
    return Response.json([
      { animal_kind: '貓', animal_status: 'OPEN', animal_id: 1, album_file: 'https://www.pet.gov.tw/upload/pic/1.png', secret_junk: 'x'.repeat(500) },
      { animal_kind: '狗', animal_status: 'OPEN', animal_id: 2 },
      { animal_kind: '貓', animal_status: 'CLOSED', animal_id: 3 },
    ]);
  }
  if (opts.cf && opts.cf.image) {
    if (resizeFails) return new Response('no resizing', { status: 403, headers: { 'content-type': 'text/plain' } });
    return new Response(new Uint8Array([1, 2, 3]), { status: 200, headers: { 'content-type': 'image/webp' } });
  }
  return new Response(new Uint8Array([9, 9, 9, 9]), { status: 200, headers: { 'content-type': 'image/png' } });
};
const ctx = req => ({ request: req, waitUntil: p => p });

const { onRequestGet: photo } = await import('../functions/cdn/adopt-photo.js');
const { onRequestGet: cats } = await import('../functions/cdn/adopt-cats.js');

const good = 'https://www.pet.gov.tw/upload/pic/123.png';
let r = await photo(ctx(new Request('https://x/cdn/adopt-photo?w=640&u=' + encodeURIComponent(good))));
assert.equal(r.status, 200);
assert.equal(r.headers.get('x-jumi-cache'), 'MISS');
assert.equal(r.headers.get('x-jumi-resized'), 'webp-640');
assert.match(r.headers.get('cache-control'), /immutable/);
const callsAfterFirst = upstreamCalls;
r = await photo(ctx(new Request('https://x/cdn/adopt-photo?w=640&u=' + encodeURIComponent(good))));
assert.equal(r.headers.get('x-jumi-cache'), 'HIT');
assert.equal(upstreamCalls, callsAfterFirst, 'HIT 不准再打上游');

// 壓縮未開通 -> 退回原圖仍成功
resizeFails = true;
r = await photo(ctx(new Request('https://x/cdn/adopt-photo?w=320&u=' + encodeURIComponent('https://www.pet.gov.tw/upload/pic/456.jpg'))));
assert.equal(r.status, 200);
assert.equal(r.headers.get('x-jumi-resized'), 'original');

// 白名單外一律 400（防開放代理）
for (const bad of ['https://evil.com/upload/pic/1.png', 'https://www.pet.gov.tw.evil.com/upload/pic/1.png',
  'https://www.pet.gov.tw/upload/pic/../secret.png', 'https://www.pet.gov.tw/other/1.png']) {
  r = await photo(ctx(new Request('https://x/cdn/adopt-photo?u=' + encodeURIComponent(bad))));
  assert.equal(r.status, 400, bad);
}

// 資料瘦身 + 快取
const before = upstreamCalls;
r = await cats(ctx(new Request('https://x/cdn/adopt-cats')));
assert.equal(r.status, 200);
const body = await r.json();
assert.equal(body.length, 1, '只留 OPEN 貓');
assert.equal(body[0].animal_id, 1);
assert.ok(!('secret_junk' in body[0]), '肥欄位要砍掉');
r = await cats(ctx(new Request('https://x/cdn/adopt-cats')));
assert.equal(r.headers.get('x-jumi-cache'), 'HIT');
assert.equal(upstreamCalls, before + 1, '第二次不准再打農業部');

// D1 全球共享快取：邊緣清掉後仍 D1-HIT、不打上游
const d1rows = new Map();
const fakeDB = { prepare(sql) { return { bind(...a) { this.a = a; return this; },
  async first() { return d1rows.get(this.a[0]) || null; },
  async run() { if (sql.startsWith('INSERT')) d1rows.set(this.a[0], { content_type: this.a[1], body: this.a[2], at: this.a[3] }); return {}; } }; } };
const ctxDB = req => ({ request: req, env: { DB: fakeDB }, waitUntil: p => p });
const u2 = 'https://www.pet.gov.tw/upload/pic/789.png';
r = await photo(ctxDB(new Request('https://x/cdn/adopt-photo?w=512&u=' + encodeURIComponent(u2))));
assert.equal(r.headers.get('x-jumi-cache'), 'MISS');
await new Promise(res => setTimeout(res, 10));
store.clear();
const callsBeforeD1 = upstreamCalls;
r = await photo(ctxDB(new Request('https://x/cdn/adopt-photo?w=512&u=' + encodeURIComponent(u2))));
assert.equal(r.headers.get('x-jumi-cache'), 'D1-HIT');
assert.equal(upstreamCalls, callsBeforeD1, 'D1-HIT 不准打上游');

console.log('test-adopt-cdn PASS');
