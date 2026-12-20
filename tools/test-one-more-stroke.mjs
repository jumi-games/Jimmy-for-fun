import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const L = require('../games/one-more-stroke/logic.js');
let fail = 0;
function ok(cond, name) { console.log((cond ? 'PASS' : 'FAIL') + ' ' + name); if (!cond) fail++; }
function avg(policy, dtMs = 900, n = 400) {
  let banked = 0, bites = 0, hands = 0;
  for (let i = 0; i < n; i++) {
    const s = L.simulate('seed' + i, policy, dtMs);
    banked += s.banked; bites += s.bites; hands += s.hands;
  }
  return { banked: banked / n, bites: bites / n, hands: hands / n };
}
// 退化策略：一直摸 / 不摸 / 狂滑 / 只摸一下 / 固定下數 / 亂收 / 讀訊號
const neverBank = avg(() => 'stroke');
const idle = avg(() => 'stop');
const bank1 = avg(s => s.strokes >= 1 ? 'bank' : 'stroke');
const fixed5 = avg(s => s.strokes >= 5 ? 'bank' : 'stroke');
const greedy7 = avg(s => s.strokes >= 7 ? 'bank' : 'stroke');
const spam = avg(s => (s.strokes > 0 && s.signal >= 0.65) ? 'bank' : 'stroke', 120);
const reader = avg(s => (s.strokes > 0 && s.signal >= 0.65) ? 'bank' : 'stroke');
const timid = avg(s => (s.strokes > 0 && s.signal >= 0.5) ? 'bank' : 'stroke');
const reckless = avg(s => (s.strokes > 0 && s.signal >= 0.95) ? 'bank' : 'stroke');
console.log({ neverBank, idle, bank1, fixed5, greedy7, spam, reader, timid, reckless });
ok(neverBank.banked === 0 && neverBank.hands === 0, 'never-bank: bitten to 0 hands, banked 0');
ok(idle.banked === 0 && idle.bites === 0, 'idle: nothing happens, 0');
ok(spam.banked < reader.banked * 0.45, 'fast spam is degenerate vs paced stroking');
ok(bank1.banked < reader.banked * 0.15, 'bank-after-1 is safe but poor');
ok(reader.banked > fixed5.banked * 1.15, 'reading tail/ear signal beats fixed stroke count');
ok(reader.banked > timid.banked && reader.banked > reckless.banked, 'signal ~0.65 is the sweet spot, timid/reckless worse');
ok(greedy7.bites > 2, 'greedy fixed-7 gets bitten a lot');
ok(reader.bites > 0.1 && reader.bites < 1.2, 'even good readers sometimes get bitten (unpredictable cat)');
// 被咬歸零＋少一隻手（單局精確檢查）
const g = L.createGame('bite-check');
g.tolerance = 2.5;
L.stroke(g, 900); L.stroke(g, 900);
const before = g.unbanked;
const ev = L.stroke(g, 900);
ok(before > 0 && ev.type === 'bite' && ev.lost === before && g.unbanked === 0 && g.hands === 2,
  'bite zeroes unbanked hearts and costs a hand');
// 收手入袋＋風險獎金
const g2 = L.createGame('bank-check');
g2.tolerance = 99;
L.stroke(g2, 900); L.stroke(g2, 900); L.stroke(g2, 900);
const un = g2.unbanked, sig = g2.signal;
const bev = L.bank(g2);
ok(bev.type === 'bank' && g2.banked === bev.got && bev.got >= un && bev.bonus === Math.round(un * Math.min(1, sig) * 0.6),
  'banking pays unbanked + risk bonus');
// 空收手不算一輪
const g3 = L.createGame('empty-check');
ok(L.bank(g3).type === 'empty' && g3.round === 0, 'banking with 0 strokes does nothing');
// 同種子同忍耐/演技（可重現）
const a = L.createGame('2026-12-20'), b = L.createGame('2026-12-20');
ok(a.tolerance === b.tolerance && a.mood === b.mood, 'same seed same cat');
// 頁面檢查：首屏少字、霧眼與收手都在、無說明書牆
const html = readFileSync(new URL('../games/one-more-stroke/index.html', import.meta.url), 'utf8');
ok(html.includes('再摸一下就好') && html.includes('收手'), 'page has title and bank button');
ok(html.includes('左眼：濃霧') && html.includes('小塊霧'), 'both-eyes-cloudy drawing present');
ok(!/verifier|bytes|leaf/.test(html), 'no engineering words on player screen');
console.log(fail ? fail + ' FAIL' : 'ALL PASS');
process.exit(fail ? 1 : 0);
