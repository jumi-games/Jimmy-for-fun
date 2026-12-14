#!/usr/bin/env node
/* 焗米擠捷運 bot 模擬 — empirically 證明好玩結構，不是只說 works。
   3 策略 × N 局（預設 2000）：
     skilled   抓準時機：挑最擠的門拚高分（風險/報酬），瞄綠區中心、反應誤差小
     emptiest  只選最空門：同樣手速，但永遠挑最空 — 證明保守策略分數被封頂（退化策略不成立）
     random    亂選門+亂點：證明亂玩拿不到分
   斷言：skilled > emptiest > random、差距顯著、無死局（60 秒必結束、狀態不爆）、
   skilled 成功率在好玩區間（不是必勝也不是必敗）。
   跑法：node games/jumi-metro/sim.mjs [局數]   失敗 exit 1。 */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { createGame } = require('./logic.js');

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function gauss(rng) { // Box-Muller
  const u = Math.max(1e-9, rng()), v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

const STRATEGIES = {
  // reactErr: 瞄準中心後實際出手的時間誤差 sd（秒）；aim: 瞄準帶寬（zoneHalf 的比例）
  skilled:  { door: 'crowded', reactErr: 0.045, aim: 0.25, chooseDelay: 0.45 },
  emptiest: { door: 'empty',   reactErr: 0.045, aim: 0.25, chooseDelay: 0.45 },
  random:   { door: 'random',  reactErr: 0,     aim: 0,    chooseDelay: 0.3 }
};

function playOne(name, seed) {
  const cfg = STRATEGIES[name];
  const rng = mulberry32(seed);
  const g = createGame(rng);
  const s = g.state;
  const DT = 0.01;
  let phaseSeenAt = 0, lastPhase = s.phase, pendingTapAt = -1, nextRandomTap = 0;

  while (!s.over) {
    g.tick(DT);
    // property checks every tick — bug 變 property test
    if (s.t > 61) throw new Error(`deadlock t=${s.t} seed=${seed}`);
    if (!Number.isFinite(s.score) || s.score < 0) throw new Error(`score=${s.score} seed=${seed}`);
    if (s.doors.length !== 3) throw new Error(`doors=${s.doors.length} seed=${seed}`);
    if (s.phase === 'squeeze' && (s.needle < -0.01 || s.needle > 1.01))
      throw new Error(`needle=${s.needle} seed=${seed}`);
    if (s.progress < 0 || s.progress > s.need + 1) throw new Error(`progress=${s.progress}/${s.need} seed=${seed}`);
    if (s.combo < 0 || s.combo > s.boarded) throw new Error(`combo=${s.combo} seed=${seed}`);

    if (s.phase !== lastPhase) { lastPhase = s.phase; phaseSeenAt = s.t; pendingTapAt = -1; }

    if (s.phase === 'choose' && s.t - phaseSeenAt >= cfg.chooseDelay) {
      let idx;
      if (cfg.door === 'random') idx = (rng() * 3) | 0;
      else if (cfg.door === 'empty') idx = s.doors.indexOf(s.doors.reduce((a, b) => (b.crowd < a.crowd ? b : a)));
      else idx = s.doors.indexOf(s.doors.reduce((a, b) => (b.crowd > a.crowd ? b : a)));
      g.chooseDoor(idx);
    }

    if (s.phase === 'squeeze') {
      if (name === 'random') {
        if (s.t >= nextRandomTap) { g.tap(); nextRandomTap = s.t + 0.28 + rng() * 0.25; }
      } else {
        // 瞄準：針進入中心帶就排程出手，帶人類反應誤差
        if (pendingTapAt < 0 && s.tapCooldown <= 0 &&
            Math.abs(s.needle - s.zoneCenter) <= s.zoneHalf * cfg.aim) {
          pendingTapAt = s.t + Math.max(0, 0.03 + gauss(rng) * cfg.reactErr);
        }
        if (pendingTapAt >= 0 && s.t >= pendingTapAt) { g.tap(); pendingTapAt = -1; }
      }
    }
  }
  return s;
}

const N = parseInt(process.argv[2] || '2000', 10);
const results = {};
for (const name of Object.keys(STRATEGIES)) {
  let score = 0, boarded = 0, ejected = 0, missed = 0, trains = 0, best = 0, events = {};
  for (let i = 0; i < N; i++) {
    const s = playOne(name, 100000 + i * 7919);
    score += s.score; boarded += s.boarded; ejected += s.ejected;
    missed += s.missed; trains += s.trains; best = Math.max(best, s.bestCombo);
    for (const k in s.eventsSeen) events[k] = (events[k] || 0) + s.eventsSeen[k];
  }
  results[name] = {
    avgScore: score / N, avgBoarded: boarded / N, avgEjected: ejected / N,
    avgMissed: missed / N, avgTrains: trains / N, bestCombo: best,
    successRate: boarded / Math.max(1, trains), events
  };
  const r = results[name];
  console.log(
    `${name.padEnd(9)} avgScore=${r.avgScore.toFixed(0).padStart(6)} boarded=${r.avgBoarded.toFixed(1)} ` +
    `ejected=${r.avgEjected.toFixed(1)} missed=${r.avgMissed.toFixed(1)} trains=${r.avgTrains.toFixed(1)} ` +
    `success=${(r.successRate * 100).toFixed(0)}% bestCombo=${r.bestCombo}`);
}
console.log('events seen (skilled):', JSON.stringify(results.skilled.events));

const sk = results.skilled, em = results.emptiest, ra = results.random;
const checks = [
  ['skilled > emptiest x1.35（挑擠門拚分有報酬，保守被封頂）', sk.avgScore > em.avgScore * 1.35],
  ['emptiest > random x2（手速有用，亂點沒分）', em.avgScore > ra.avgScore * 2],
  ['skilled 成功率 45%~92%（不是必勝退化、也不是必敗）', sk.successRate > 0.45 && sk.successRate < 0.92],
  ['random 成功率 < 45%', ra.successRate < 0.45],
  ['每局班次 8~25（60 秒節奏合理、無死局）', sk.avgTrains >= 8 && sk.avgTrains <= 25],
  ['7 種事件全出現', Object.keys(sk.events).length === 7]
];
let fail = 0;
for (const [label, ok] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`); if (!ok) fail++; }
if (fail) { console.error(`sim FAILED: ${fail} checks`); process.exit(1); }
console.log(`sim OK: ${N} 局 × 3 策略，全部斷言通過`);
