#!/usr/bin/env node
/* 焗米便利商店 bot 模擬 — empirically 證明好玩結構，不是只說 works。
   3 策略 × N 局（預設 2000），斷言：完美 > 慢半拍 > 亂給、差距 ≥1.8 倍、
   無死局（每局 60 秒內結束、佇列永遠有人、托盤/分數不爆）。
   跑法：node games/jumi-store/sim.mjs [局數]   失敗 exit 1。 */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { createGame, PRODUCTS } = require('./logic.js');

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* 策略 = 一個「人類手速/腦速」模型：每隔 actEvery 秒做一個動作。
   perfect: 看懂訂單、缺貨就等、事件立刻處理
   slow:    看懂訂單但慢半拍、事件晚 2.5 秒才反應、偶爾拿錯再放回去
   random:  亂拿湊滿訂單數量就結帳、完全不管焗米 */
const STRATEGIES = {
  perfect: { actEvery: 0.78, eventReact: 0.4, mistakeRate: 0, think: 0.55 },
  slow:    { actEvery: 1.6, eventReact: 2.5, mistakeRate: 0.18, think: 1.3 },
  random:  { actEvery: 0.65, eventReact: Infinity, mistakeRate: 0, think: 0 },
  idle:    { actEvery: 999, eventReact: Infinity, mistakeRate: 0, think: 999 } // 掛機:什麼都不做
};

function playOne(strategyName, seed) {
  const cfg = STRATEGIES[strategyName];
  const rng = mulberry32(seed);
  const g = createGame(rng);
  const s = g.state;
  const DT = 0.05;
  let nextAct = 0.3, eventSeenAt = null, fixTray = false, seenCust = null;

  while (!s.over) {
    g.tick(DT);
    // property checks every tick — bug 變 property test
    if (s.queue.length !== 3) throw new Error(`queue=${s.queue.length} seed=${seed}`);
    if (s.tray.length > 6) throw new Error(`tray overflow seed=${seed}`);
    if (s.score < 0 || !Number.isFinite(s.score)) throw new Error(`score=${s.score} seed=${seed}`);
    if (s.t > 61) throw new Error(`deadlock: t=${s.t} seed=${seed}`);

    if (s.event && eventSeenAt === null) eventSeenAt = s.t;
    if (!s.event) eventSeenAt = null;

    const fid = g.front() ? g.front().id : null;
    if (fid !== seenCust) { seenCust = fid; nextAct = Math.max(nextAct, s.t + cfg.think); }
    if (s.t < nextAct || s.checkoutLeft > 0) continue;
    nextAct = s.t + cfg.actEvery;

    // 事件處理（random 永遠不管焗米）
    if (s.event && eventSeenAt !== null && s.t - eventSeenAt >= cfg.eventReact) {
      if (s.event.type === 'scanner' || s.event.type === 'sleep') { g.tapJumi(); continue; }
      if (s.event.type === 'beg') { g.giveCan(); continue; }
    }
    if (s.event && s.event.type === 'scanner' && strategyName !== 'random') continue; // 等反應時間

    const cust = g.front();
    if (!cust) continue;

    if (strategyName === 'random') {
      if (s.tray.length >= cust.order.length) { if (!g.checkout()) g.clearTray(); }
      else g.addItem(PRODUCTS[(rng() * PRODUCTS.length) | 0].id) || g.clearTray();
      continue;
    }

    // perfect / slow：照訂單拿（扣掉托盤已有的）
    if (fixTray) { g.clearTray(); fixTray = false; continue; }
    const need = cust.order.slice();
    for (const id of s.tray) { const i = need.indexOf(id); if (i >= 0) need.splice(i, 1); }
    if (s.tray.length > cust.order.length) { fixTray = true; continue; }
    if (need.length === 0) { g.checkout(); continue; }
    const target = need.find(id => !g.isOut(id));
    if (!target) continue; // 需要的缺貨，等補貨（耐心照扣，夠真實）
    if (rng() < cfg.mistakeRate) { // 拿錯，下一拍放回去重來
      const wrong = PRODUCTS[(rng() * PRODUCTS.length) | 0].id;
      if (g.addItem(wrong)) fixTray = true;
      continue;
    }
    g.addItem(target);
  }
  return { score: s.score, served: s.served, lost: s.lost, wrong: s.wrong,
           bestCombo: s.bestCombo, funny: s.funny, events: s.eventsSeen };
}

const N = parseInt(process.argv[2] || '2000', 10);
const results = {};
for (const name of Object.keys(STRATEGIES)) {
  let score = 0, served = 0, lost = 0, wrong = 0, combo = 0, min = 1e9, max = 0;
  const events = {};
  for (let i = 0; i < N; i++) {
    const r = playOne(name, 1000003 * (i + 1) + name.length * 7919);
    score += r.score; served += r.served; lost += r.lost; wrong += r.wrong; combo += r.bestCombo;
    min = Math.min(min, r.score); max = Math.max(max, r.score);
    for (const k in r.events) events[k] = (events[k] || 0) + r.events[k];
  }
  results[name] = { avg: score / N, served: served / N, lost: lost / N,
                    wrong: wrong / N, combo: combo / N, min, max, events };
  const r = results[name];
  console.log(`${name.padEnd(8)} avg=${r.avg.toFixed(1)} served=${r.served.toFixed(2)} ` +
    `lost=${r.lost.toFixed(2)} wrong=${r.wrong.toFixed(2)} bestCombo=${r.combo.toFixed(2)} ` +
    `min=${r.min} max=${r.max} events=${JSON.stringify(r.events)}`);
}

const p = results.perfect.avg, sl = results.slow.avg, ra = results.random.avg;
console.log(`ratios: perfect/slow=${(p / sl).toFixed(2)}x slow/random=${(sl / Math.max(ra, 1)).toFixed(2)}x perfect/random=${(p / Math.max(ra, 1)).toFixed(2)}x`);

let fail = 0;
const assert = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) fail++; };
assert(p > sl && sl > ra, 'ordering perfect > slow > random');
assert(p / sl >= 1.8, `perfect/slow >= 1.8x (got ${(p / sl).toFixed(2)})`);
assert(sl / Math.max(ra, 1) >= 1.8, `slow/random >= 1.8x (got ${(sl / Math.max(ra, 1)).toFixed(2)})`);
assert(results.idle.avg <= 60 && results.idle.served === 0, `idle cannot win: avg=${results.idle.avg.toFixed(1)} served=${results.idle.served}`);
assert(results.perfect.avg >= 5 * Math.max(results.random.avg,1), 'serious >> random (>=5x)');
assert(results.perfect.served >= 8, `perfect serves >=8 customers (got ${results.perfect.served.toFixed(2)})`);
const ev = results.perfect.events;
assert(['scanner', 'knock', 'beg', 'sleep', 'rub'].every(k => (ev[k] || 0) > 0),
  'all 5 jumi events fire in sim');
console.log(fail ? `\n${fail} assertion(s) FAILED` : '\nALL ASSERTIONS PASS — no deadlocks in ' + (N * 3) + ' games');
process.exit(fail ? 1 : 0);
