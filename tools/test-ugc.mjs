// UGC 後端測試：純函數單元 + node:sqlite 模擬 D1 跑完整端點流程
// 跑法：node tools/test-ugc.mjs
import { DatabaseSync } from 'node:sqlite';
import {
  validateUgcSubmission, scanHtml, isValidUgcId, newUgcId, timingSafeEqualStr,
} from '../functions/_lib/ugc.js';
import { onRequestPost as submit } from '../functions/api/ugc/submit.js';
import { onRequestGet as list } from '../functions/api/ugc/list.js';
import { onRequestGet as game } from '../functions/api/ugc/game.js';
import {
  onRequestGet as reviewList, onRequestPost as reviewAct,
} from '../functions/api/ugc/review.js';

let pass = 0, fail = 0;
const t = (name, cond) => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name); };

const pad = '喵'.repeat(80); // 撐過 200B 下限（UTF-8 每字 3B）
const goodHtml = `<!doctype html><html><body><canvas id="c"></canvas>`
  + `<script>const x=1;/*${pad}*/</script></body></html>`;
const good = { title: '接罐頭大師', author: '小明', source: 'claude-skill', html: goodHtml };

// --- 單元：正常提交驗證 ---
const v = validateUgcSubmission(good);
t('normal submission ok', v.ok && v.title === '接罐頭大師' && v.flags.length === 0);
for (const s of ['gemini-skill', 'claude-skill', 'codex', 'other']) {
  t(`source ${s} ok`, validateUgcSubmission({ ...good, source: s }).ok);
}
t('source whitelist rejects unknown', !validateUgcSubmission({ ...good, source: 'chatgpt' }).ok);
t('source whitelist rejects __proto__/constructor',
  !validateUgcSubmission({ ...good, source: '__proto__' }).ok
  && !validateUgcSubmission({ ...good, source: 'constructor' }).ok);
t('proto key in body rejected',
  !validateUgcSubmission(JSON.parse('{"__proto__":{},"title":"a","author":"b","source":"other","html":"' + 'x'.repeat(10) + '"}')).ok);
t('non-object body rejected', !validateUgcSubmission(null).ok && !validateUgcSubmission([]).ok);

// --- 單元：title/author ---
t('title empty rejected', !validateUgcSubmission({ ...good, title: '   ' }).ok);
t('title 41 chars rejected', !validateUgcSubmission({ ...good, title: '貓'.repeat(41) }).ok);
t('title 40 chars ok', validateUgcSubmission({ ...good, title: '貓'.repeat(40) }).ok);
const xss = validateUgcSubmission({ ...good, title: '<script>alert(1)</script>好玩' });
t('XSS title sanitized (no <>)', xss.ok && !/[<>]/.test(xss.title) && xss.title.includes('好玩'));
const ctrl = validateUgcSubmission({ ...good, author: '小\u0000明\u001F' });
t('author control chars stripped', ctrl.ok && ctrl.author === '小明');
t('author 21 chars rejected', !validateUgcSubmission({ ...good, author: 'a'.repeat(21) }).ok);
for (const name of ['焗米', '焗米本人', 'JUMI', 'JuMi Games', 'j u m i', 'ＪＵＭＩ',
  '官方小編', 'admin', 'Admin123', 'official', '管理員']) {
  t(`reserved author rejected: ${name}`,
    validateUgcSubmission({ ...good, author: name }).error === 'reserved_author');
}
t('normal author ok', validateUgcSubmission({ ...good, author: '橘貓愛好者' }).ok);

// --- 單元：html 大小與形狀 ---
const bigHtml = '<html><script>/*' + 'x'.repeat(201 * 1024) + '*/</script></html>';
t('oversize html rejected', validateUgcSubmission({ ...good, html: bigHtml }).error === 'html_too_large');
t('tiny html rejected', validateUgcSubmission({ ...good, html: '<html></html>' }).error === 'html_too_small');
t('non-html rejected', validateUgcSubmission({ ...good, html: 'x'.repeat(500) }).error === 'invalid_html');
t('canvas fragment ok', validateUgcSubmission({
  ...good, html: `<canvas></canvas><script>/*${pad}*/</script>`,
}).ok);

// --- 單元：scanHtml flags ---
t('scan clean html no flags', scanHtml(goodHtml).length === 0);
t('scan external_ref src', scanHtml('<img src="https://evil.example/x.png">').includes('external_ref'));
t('scan external_ref protocol-relative', scanHtml("<script src='//evil.example/x.js'>").includes('external_ref'));
t('scan external_ref css url/@import',
  scanHtml('<style>@import "https://evil.example/a.css";</style>').includes('external_ref')
  && scanHtml('<style>a{background:url(https://evil.example/b.png)}</style>').includes('external_ref'));
t('scan plain https text not external_ref', !scanHtml('<p>see https://example.com</p>').includes('external_ref'));
t('scan network_api fetch/ws/beacon',
  scanHtml("fetch('/x')").includes('network_api')
  && scanHtml('new WebSocket(u)').includes('network_api')
  && scanHtml('navigator.sendBeacon(u)').includes('network_api')
  && scanHtml('new XMLHttpRequest()').includes('network_api'));
t('scan dangerous eval/cookie/storage/open/location/parent',
  scanHtml('eval(x)').includes('dangerous')
  && scanHtml('document.cookie').includes('dangerous')
  && scanHtml('localStorage.getItem(1)').includes('dangerous')
  && scanHtml('window.open(u)').includes('dangerous')
  && scanHtml("location='https://evil.example'").includes('dangerous')
  && scanHtml('top.location.href=u').includes('dangerous')
  && scanHtml('parent.postMessage(1)').includes('dangerous'));
t('scan form', scanHtml('<FORM action="/x">').includes('form'));
t('scan iframe/object/embed',
  scanHtml('<iframe src="x">').includes('iframe_embed')
  && scanHtml('<object data="x">').includes('iframe_embed')
  && scanHtml('<embed src="x">').includes('iframe_embed'));

// flags 非空不直接拒；external+network 同時出現直接拒
const extOnly = validateUgcSubmission({
  ...good, html: goodHtml.replace('</body>', '<img src="https://cdn.example/cat.png"></body>'),
});
t('external_ref alone pending-flagged not rejected', extOnly.ok && extOnly.flags.includes('external_ref'));
const netOnly = validateUgcSubmission({
  ...good, html: goodHtml.replace('const x=1;', "fetch('/api/scores')"),
});
t('network_api alone pending-flagged not rejected', netOnly.ok && netOnly.flags.includes('network_api'));
const combo = validateUgcSubmission({
  ...good,
  html: goodHtml.replace('const x=1;', "fetch('https://evil.example/collect')")
    .replace('</body>', '<img src="https://evil.example/p.png"></body>'),
});
t('external+network rejected', !combo.ok && combo.error === 'external_network');

// --- 單元：id 格式 / timing-safe ---
t('newUgcId format valid', isValidUgcId(newUgcId()) && newUgcId().length === 12);
for (const bad of ['', 'xyz', 'ABCDEF012345', 'abcdef01234', 'abcdef0123456',
  "abcdef012345' OR '1'='1", '../etc/passwd', null, 123]) {
  t(`invalid id rejected: ${JSON.stringify(bad)}`, !isValidUgcId(bad));
}
t('timingSafeEqualStr', await timingSafeEqualStr('secret-token', 'secret-token')
  && !(await timingSafeEqualStr('secret-token', 'secret-tokeX'))
  && !(await timingSafeEqualStr('short', 'much-longer-token'))
  && !(await timingSafeEqualStr('', '')));

// --- 整合：node:sqlite 模擬 D1 binding ---
function fakeD1() {
  const db = new DatabaseSync(':memory:');
  return {
    raw: db,
    prepare(sql) {
      const stmt = db.prepare(sql);
      const wrap = (args) => ({
        bind: (...a) => wrap(a),
        first: async () => stmt.get(...args) ?? null,
        all: async () => ({ results: stmt.all(...args) }),
        run: async () => ({ meta: { changes: Number(stmt.run(...args).changes) } }),
      });
      return wrap([]);
    },
  };
}
const req = (path, { method = 'GET', body, headers = {} } = {}) => new Request(
  'https://jumi-games.pages.dev' + path,
  { method, headers, body: body === undefined ? undefined : JSON.stringify(body) },
);
const ip = (n) => ({ 'cf-connecting-ip': `203.0.113.${n}` });

const DB = fakeD1();
const env = { DB };
const envAdmin = { DB, UGC_ADMIN_TOKEN: 'test-admin-token-0123456789' };

// submit 正常 + 不回顯 html
let res = await submit({ request: req('/api/ugc/submit', { method: 'POST', body: good, headers: ip(1) }), env });
let data = await res.json();
t('submit 201 pending', res.status === 201 && data.ok && data.status === 'pending' && isValidUgcId(data.id));
t('submit does not echo html', !JSON.stringify(data).includes('canvas'));
const firstId = data.id;

// 同 IP 每日 3 件：第 2、3 件 ok，第 4 件 429
for (let i = 2; i <= 3; i++) {
  res = await submit({ request: req('/api/ugc/submit', { method: 'POST', body: good, headers: ip(1) }), env });
  t(`submit #${i} same ip ok`, res.status === 201);
}
res = await submit({ request: req('/api/ugc/submit', { method: 'POST', body: good, headers: ip(1) }), env });
t('submit #4 same ip 429', res.status === 429 && (await res.json()).error === 'rate_limited');
res = await submit({ request: req('/api/ugc/submit', { method: 'POST', body: good, headers: ip(2) }), env });
t('submit other ip ok', res.status === 201);
const secondId = (await res.json()).id;

// Origin 白名單 / body 上限 / 冒名（端點層）
res = await submit({ request: req('/api/ugc/submit', {
  method: 'POST', body: good, headers: { ...ip(3), origin: 'https://evil.example' },
}), env });
t('cross-origin submit 403', res.status === 403);
res = await submit({ request: req('/api/ugc/submit', {
  method: 'POST', body: { ...good, html: bigHtml }, headers: ip(3),
}), env });
t('oversize html endpoint 400', res.status === 400);
res = await submit({ request: req('/api/ugc/submit', {
  method: 'POST', body: { ...good, html: '<html>' + 'x'.repeat(300 * 1024) + '</html>' }, headers: ip(3),
}), env });
t('body over 262144 endpoint 413', res.status === 413);
res = await submit({ request: req('/api/ugc/submit', {
  method: 'POST', body: { ...good, author: '焗米' }, headers: ip(3),
}), env });
t('impersonation endpoint 400', res.status === 400 && (await res.json()).error === 'reserved_author');

// pending 不公開：list 空、game 404、壞 id 400
res = await list({ request: req('/api/ugc/list'), env });
data = await res.json();
t('list empty before approval', res.status === 200 && data.games.length === 0);
res = await game({ request: req(`/api/ugc/game?id=${firstId}`), env });
t('pending game 404', res.status === 404);
res = await game({ request: req(`/api/ugc/game?id=${encodeURIComponent("x' OR '1'='1")}`), env });
t('injection id 400', res.status === 400);

// review：未設 token 503 / 錯 token 401 / 對 token 看清單（無 html 全文）
res = await reviewList({ request: req('/api/ugc/review'), env });
t('review unconfigured 503', res.status === 503 && (await res.json()).error === 'review_not_configured');
res = await reviewList({ request: req('/api/ugc/review', { headers: { 'x-ugc-admin-token': 'wrong' } }), env: envAdmin });
t('review wrong token 401', res.status === 401);
res = await reviewList({
  request: req('/api/ugc/review', { headers: { 'x-ugc-admin-token': envAdmin.UGC_ADMIN_TOKEN } }),
  env: envAdmin,
});
data = await res.json();
t('review list pending with flags/size, no html',
  res.status === 200 && data.pending.length === 4
  && data.pending.every(p => Array.isArray(p.flags) && p.size > 200 && !('html' in p) && !('ip_hash' in p)));

// approve → list 出現、game 200 + CSP 沙盒 headers
res = await reviewAct({
  request: req('/api/ugc/review', {
    method: 'POST', body: { id: firstId, action: 'approve' },
    headers: { 'x-ugc-admin-token': envAdmin.UGC_ADMIN_TOKEN },
  }),
  env: envAdmin,
});
t('approve ok', res.status === 200 && (await res.json()).status === 'approved');
res = await reviewAct({
  request: req('/api/ugc/review', {
    method: 'POST', body: { id: firstId, action: 'approve' },
    headers: { 'x-ugc-admin-token': envAdmin.UGC_ADMIN_TOKEN },
  }),
  env: envAdmin,
});
t('re-approve 409', res.status === 409);
res = await list({ request: req('/api/ugc/list?limit=999'), env });
data = await res.json();
t('list shows approved only, no html/ip_hash',
  data.games.length === 1 && data.games[0].id === firstId
  && !('html' in data.games[0]) && !('ip_hash' in data.games[0]));
res = await game({ request: req(`/api/ugc/game?id=${firstId}`), env });
const csp = res.headers.get('content-security-policy') || '';
t('approved game 200 html', res.status === 200 && (await res.text()).includes('<canvas'));
t('game CSP sandbox + connect-src none',
  csp.includes('sandbox allow-scripts') && csp.includes("connect-src 'none'")
  && csp.includes("default-src 'none'") && csp.includes("form-action 'none'")
  && !csp.includes('allow-same-origin'));
t('game headers nosniff/cache/content-type',
  res.headers.get('x-content-type-options') === 'nosniff'
  && res.headers.get('cache-control') === 'public, max-age=300'
  && res.headers.get('content-type').startsWith('text/html'));

// reject → 不公開
res = await reviewAct({
  request: req('/api/ugc/review', {
    method: 'POST', body: { id: secondId, action: 'reject' },
    headers: { 'x-ugc-admin-token': envAdmin.UGC_ADMIN_TOKEN },
  }),
  env: envAdmin,
});
t('reject ok', res.status === 200 && (await res.json()).status === 'rejected');
res = await game({ request: req(`/api/ugc/game?id=${secondId}`), env });
t('rejected game 404', res.status === 404);
res = await reviewAct({
  request: req('/api/ugc/review', {
    method: 'POST', body: { id: secondId, action: 'delete' },
    headers: { 'x-ugc-admin-token': envAdmin.UGC_ADMIN_TOKEN },
  }),
  env: envAdmin,
});
t('invalid action 400', res.status === 400);

// 全域 pending 上限 200（新 DB 灌滿）
const DB2 = fakeD1();
const env2 = { DB: DB2 };
res = await submit({ request: req('/api/ugc/submit', { method: 'POST', body: good, headers: ip(9) }), env: env2 });
t('cap-test first submit ok', res.status === 201);
const ins = DB2.raw.prepare(
  "INSERT INTO ugc_games (id,title,author,source,html,status,flags,ip_hash,created_at) VALUES (?,?,?,?,?,'pending','[]','x',?)",
);
for (let i = 0; i < 199; i++) {
  ins.run('f' + i.toString(16).padStart(11, '0'), 't', 'a', 'other', goodHtml, Math.floor(Date.now() / 1000));
}
res = await submit({ request: req('/api/ugc/submit', { method: 'POST', body: good, headers: ip(10) }), env: env2 });
t('pending cap 200 -> 503', res.status === 503 && (await res.json()).error === 'pending_full');

console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
