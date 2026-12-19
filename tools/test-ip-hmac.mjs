// 分表 HMAC IP 雜湊回歸測試（2026-12-20，TRAFFIC-AUDIT-2026-12-19 修復4，node:sqlite 真 SQL）：
//   node tools/test-ip-hmac.mjs
// 證明：同 IP can≠play、兩者皆≠舊固定前綴 hashIp、不同密鑰結果不同、
// 無 env 時密鑰在 D1 jumi_meta 自動生成且持久（新 wrapper 讀回同結果）、
// scope/domain 非法 throw、anon 分域≠同字串 ip、can/play handler 真寫入分表值、
// stats/play GET 有斷代標記。測試密鑰僅為本檔假值，不是真密鑰。
import { DatabaseSync } from 'node:sqlite';
import { hashIp, hashIpScoped } from '../functions/_lib/validate.js';
import { onRequestPost as playPost, onRequestGet as playGet } from '../functions/api/play.js';
import { onRequestPost as canNew } from '../functions/api/can/new.js';
import { canStats } from '../functions/_lib/can-store.js';

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' ' + extra : '')); };

const makeDb = raw => ({
  prepare(sql) {
    const stmt = raw.prepare(sql);
    const wrap = args => ({
      async run() { const r = stmt.run(...args); return { meta: { changes: Number(r.changes) } }; },
      async first() { return stmt.get(...args) ?? null; },
      async all() { return { results: stmt.all(...args) }; },
    });
    return { ...wrap([]), bind: (...args) => wrap(args) };
  },
});

const IP = '203.0.113.7';
const legacy = await hashIp(IP);
const envA = { IP_HASH_SECRET: 'test-secret-a' };
const envB = { IP_HASH_SECRET: 'test-secret-b' };

// ---- env 密鑰：分表 / 分域 / 格式 ----
const canA = await hashIpScoped(null, envA, IP, 'can');
const playA = await hashIpScoped(null, envA, IP, 'play');
check('hex 64 output', /^[0-9a-f]{64}$/.test(canA) && /^[0-9a-f]{64}$/.test(playA));
check('same IP can != play', canA !== playA);
check('can != legacy hashIp', canA !== legacy);
check('play != legacy hashIp', playA !== legacy);
check('deterministic same secret+scope', canA === await hashIpScoped(null, envA, IP, 'can'));
check('different secret different result',
  canA !== await hashIpScoped(null, envB, IP, 'can')
  && playA !== await hashIpScoped(null, envB, IP, 'play'));
check('different IP different result', canA !== await hashIpScoped(null, envA, '203.0.113.8', 'can'));
const anonA = await hashIpScoped(null, envA, IP, 'play', 'anon');
check('anon domain != ip same string', anonA !== playA);
check('anon != legacy hashIp(anon:id)', anonA !== await hashIp('anon:' + IP));

// ---- 非法輸入 throw（不默默落預設桶、不退回固定字串）----
for (const [name, fn] of [
  ['illegal scope throws', () => hashIpScoped(null, envA, IP, 'scores')],
  ['empty scope throws', () => hashIpScoped(null, envA, IP, '')],
  ['illegal domain throws', () => hashIpScoped(null, envA, IP, 'play', 'session')],
  ['no env secret and no db throws', () => hashIpScoped(null, {}, IP, 'can')],
]) {
  let threw = false;
  try { await fn(); } catch { threw = true; }
  check(name, threw);
}

// ---- 無 env：D1 jumi_meta 自動生成 + 持久 ----
const raw1 = new DatabaseSync(':memory:');
const db1 = makeDb(raw1);
const auto1 = await hashIpScoped(db1, {}, IP, 'can');
const auto2 = await hashIpScoped(db1, {}, IP, 'can');
check('auto-generated secret: second call same result', auto1 === auto2);
const meta = raw1.prepare("SELECT v FROM jumi_meta WHERE k='ip_hash_secret'").get();
check('secret persisted in jumi_meta as 32-byte hex', !!meta && /^[0-9a-f]{64}$/.test(meta.v));
const db1FreshWrapper = makeDb(raw1); // 繞過 per-db 快取，證明讀回的是同一把
check('fresh wrapper reads persisted secret, same result',
  auto1 === await hashIpScoped(db1FreshWrapper, {}, IP, 'can'));
check('auto can != auto play (same db secret)',
  auto1 !== await hashIpScoped(db1, {}, IP, 'play'));
check('auto != legacy', auto1 !== legacy);
// env 優先於 D1：有 env 時不該用 DB 裡那把
check('env secret takes precedence over D1 secret',
  await hashIpScoped(db1, envA, IP, 'can') === canA);
// 另一顆 DB 自動生成的是另一把密鑰（隨機，非固定字串）
const raw2 = new DatabaseSync(':memory:');
check('separate db auto-generates different secret/result',
  auto1 !== await hashIpScoped(makeDb(raw2), {}, IP, 'can'));

// ---- handler 真寫入：同 IP 開 can 局 + 送 play 事件，兩表值分表 ----
const raw3 = new DatabaseSync(':memory:');
const db3 = makeDb(raw3);
const env3 = { DB: db3, SESSION_SECRET: 'test-secret' }; // 無 IP_HASH_SECRET，走 D1 自動生成
const canRes = await canNew({ request: new Request('https://x/api/can/new', {
  method: 'POST', headers: { 'cf-connecting-ip': IP, 'content-type': 'application/json' },
  body: JSON.stringify({ name: 'hmac-cat' }),
}), env: env3 });
check('can new 201', canRes.status === 201, String(canRes.status));
const playRes = await playPost({ request: new Request('https://x/api/play', {
  method: 'POST',
  headers: { 'cf-connecting-ip': IP, 'content-type': 'application/json', 'user-agent': 'Mozilla/5.0' },
  body: JSON.stringify({ game: 'hook', event: 'game_started', anon_id: 'anon-hmac-1' }),
}), env: env3 });
check('play post 201', playRes.status === 201, String(playRes.status));
const canRow = raw3.prepare('SELECT ip_hash FROM can_games').get();
const playRow = raw3.prepare('SELECT ip_hash, anon_hash FROM play_events').get();
check('stored can ip_hash hex64 != legacy', /^[0-9a-f]{64}$/.test(canRow.ip_hash) && canRow.ip_hash !== legacy);
check('stored play ip_hash hex64 != legacy', /^[0-9a-f]{64}$/.test(playRow.ip_hash) && playRow.ip_hash !== legacy);
check('stored can != play for same IP (no cross-table join)', canRow.ip_hash !== playRow.ip_hash);
check('stored anon_hash hex64 != legacy anon hash',
  /^[0-9a-f]{64}$/.test(playRow.anon_hash) && playRow.anon_hash !== await hashIp('anon:anon-hmac-1'));
check('stored values match hashIpScoped with db secret',
  canRow.ip_hash === await hashIpScoped(db3, {}, IP, 'can')
  && playRow.ip_hash === await hashIpScoped(db3, {}, IP, 'play'));

// ---- 斷代標記 ----
const cs = await canStats(db3);
check('can stats ip_hash_era marks 2026-12-20 break',
  typeof cs.ip_hash_era === 'string' && cs.ip_hash_era.includes('2026-12-20'));
check('can stats note warns double-count + no cross-table join',
  cs.note.includes('double-counts') && cs.note.includes('must not be joined'));
const getRes = await playGet({ request: new Request('https://x/api/play?days=7'), env: env3 });
check('play GET 200', getRes.status === 200);
const d = await getRes.json();
check('play GET ip_hash_era marks 2026-12-20 break',
  typeof d.ip_hash_era === 'string' && d.ip_hash_era.includes('2026-12-20'));
check('play GET scope note warns double-count + no cross-table join',
  d.scope.note.includes('double-count') && d.scope.note.includes('must not be joined'));

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
