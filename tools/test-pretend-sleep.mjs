import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const L = require('../games/pretend-sleep/logic.js');
let fail = 0;
function ok(cond, name) { console.log((cond ? 'PASS' : 'FAIL') + ' ' + name); if (!cond) fail++; }
function avg(policy, n = 100) {
  let e = 0, c = 0, sc = 0;
  for (let i = 0; i < n; i++) { const s = L.simulate('seed' + i, policy); e += s.eaten; c += s.caught ? 1 : 0; sc += L.score(s); }
  return { eaten: e / n, caught: c / n, score: sc / n };
}
const always = avg(() => true);
const never = avg(() => false);
const spam = avg(s => Math.floor(s.t * 5) % 2 === 0);
const cautious = avg((s, seg) => seg.phase === 'safe' || seg.phase === 'dog');
const smart = avg((s, seg) => seg.phase === 'safe' || seg.phase === 'dog' || (seg.phase === 'warn' && seg.fake) || seg.phase === 'retreat');
console.log({ always, never, spam, cautious, smart });
ok(always.caught > 0.9, 'always-hold gets caught');
ok(never.eaten === 0 && never.score === 0, 'never-hold eats nothing');
ok(spam.score < cautious.score * 0.4, 'tap-spam is degenerate');
ok(cautious.caught < 0.1 && cautious.eaten > 55, 'cautious survives and eats');
ok(smart.eaten > cautious.eaten + 8, 'reading fake footsteps beats cautious');
ok(smart.score > cautious.score, 'smart score beats cautious');
// 每日種子同一串腳步
const a = JSON.stringify(L.makeTimeline('2026-12-20'));
const b = JSON.stringify(L.makeTimeline('2026-12-20'));
ok(a === b, 'same seed same footsteps');
ok(JSON.stringify(L.makeTimeline('2026-12-21')) !== a, 'different seed different footsteps');
// 被抓分數砍半
const caught = L.createGame('x'); caught.eaten = 80; caught.result = 'caught';
ok(L.score(caught) === 400, 'caught halves score');
console.log(fail ? fail + ' FAIL' : 'ALL PASS');
process.exit(fail ? 1 : 0);
