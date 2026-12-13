/* 《夜市收音戰》灰盒 bot 模擬 — node sim.js [局數]
 * 四策略驗證支配策略：亂玩 / 站著不動 / 貪心 / 謹慎。
 * 砍掉條件對照：站著不動若能贏或分數接近謹慎 = 機制失敗。
 */
'use strict';
const L = require('./logic.js');

function moveToward(s, x, y) {
  const dx = x - s.px, dy = y - s.py, d = Math.hypot(dx, dy);
  if (d < 6) return { mx: 0, my: 0 };
  return { mx: dx / d, my: dy / d };
}
function stallFront(st) { // 站在攤前走道側
  return { x: st.x < L.W / 2 ? st.x + 62 : st.x - 62, y: st.y };
}

// 亂玩：隨機換目標、隨機喵
function botRandom(s, rng, mem) {
  mem.t = (mem.t || 0) - 1 / 30;
  if (mem.t <= 0 || mem.target == null) {
    mem.t = 2 + rng() * 2.5;
    mem.target = Math.floor(rng() * 8);
  }
  const f = stallFront(s.stalls[mem.target]);
  const mv = moveToward(s, f.x, f.y);
  return { ...mv, meow: rng() < 0.02 };
}
// 站著不動：走到第一攤前就站死，不喵（砍掉條件主角）
function botIdle(s, rng, mem) {
  if (!mem.there) {
    const f = stallFront(s.stalls[0]);
    const mv = moveToward(s, f.x, f.y);
    if (mv.mx === 0 && mv.my === 0) mem.there = true;
    return { ...mv, meow: false };
  }
  return { mx: 0, my: 0, meow: false };
}
// 貪心：每攤收到 100 才走，喵催稀有，無視耐心
function botGreedy(s) {
  const target = s.stalls.findIndex(st => !st.locked && st.completeness < 99.5);
  if (target < 0) return { mx: 0, my: 0, meow: false };
  const st = s.stalls[target], f = stallFront(st);
  const mv = moveToward(s, f.x, f.y);
  const inRange = s.activeIdx === target;
  return { ...mv, meow: inRange && !st.rare && st.rareTimer <= 0 && st.completeness > 20 };
}
// 謹慎：收到門檻+4 就走、需要稀有才喵、耐心低就撤、鎖攤未收滿就改刷分
function botCautious(s) {
  const rareNeed = L.rareCount(s) < L.RARE_NEED + 1; // 多備一顆
  let target = -1, bd = 1e9;
  const inRare = s.stalls.findIndex(st => st.rareTimer > 0);
  if (inRare >= 0) target = inRare;
  s.stalls.forEach((st, i) => {
    if (target >= 0 || st.locked || st.completeness >= L.COLLECT_AT + 4) return;
    let d = Math.hypot(st.x - s.px, st.y - s.py);
    if (s.crowdRow >= 0 && Math.floor(i / 2) === s.crowdRow) d += 260;
    if (d < bd) { bd = d; target = i; }
  });
  if (target < 0) { // 全收滿但稀有不夠，或有攤被鎖：找最安全未稀有攤補稀有/刷完整度
    s.stalls.forEach((st, i) => {
      if (st.locked) return;
      if (L.rareCount(s) < L.RARE_NEED && st.rare) return;
      if (st.completeness >= 92) return;
      const d = Math.hypot(st.x - s.px, st.y - s.py) - st.patience;
      if (d < bd) { bd = d; target = i; }
    });
  }
  if (target < 0) return { mx: 0, my: 0, meow: false };
  const st = s.stalls[target];
  // 耐心太低先撤到走道等回覆（除非稀有窗進行中且快結束）
  if (st.patience < 22 && !(st.rareTimer > 0 && st.rareTimer < 0.7)) {
    return { ...moveToward(s, L.W / 2, st.y), meow: false };
  }
  const f = stallFront(st);
  const mv = moveToward(s, f.x, f.y);
  const wantRare = (rareNeed || L.rareCount(s) < L.RARE_NEED) && !st.rare;
  const meow = s.activeIdx === target && wantRare && st.rareTimer <= 0 &&
               st.completeness >= 18 && st.patience > 42;
  return { ...mv, meow };
}

const BOTS = { '亂玩': botRandom, '站著不動': botIdle, '貪心': botGreedy, '謹慎': botCautious };

function runOne(botFn, seed) {
  const s = L.createGame(seed);
  let a = (seed * 2654435761) >>> 0;
  const rng = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  const mem = {};
  const dt = 1 / 30;
  while (!s.over && s.t < 200) L.step(s, botFn(s, rng, mem), dt);
  return {
    win: s.win, score: L.score(s), kicks: s.kicks,
    collected: L.collectedCount(s), rare: L.rareCount(s),
    timeUsed: Math.min(s.t, L.TIME_LIMIT), reason: s.reason
  };
}

const N = parseInt(process.argv[2] || '300', 10);
console.log(`《夜市收音戰》灰盒 sim：每策略 ${N} 局（seed 1..${N}，90 秒/局）`);
console.log('策略\t勝率\t平均分\t中位分\t平均被趕\t平均收到\t平均稀有\t平均用時');
const results = {};
for (const [name, fn] of Object.entries(BOTS)) {
  const rs = [];
  for (let seed = 1; seed <= N; seed++) rs.push(runOne(fn, seed));
  const avg = k => rs.reduce((a, r) => a + r[k], 0) / N;
  const scores = rs.map(r => r.score).sort((x, y) => x - y);
  const row = {
    winRate: rs.filter(r => r.win).length / N,
    avgScore: avg('score'), medScore: scores[N >> 1],
    avgKicks: avg('kicks'), avgCollected: avg('collected'),
    avgRare: avg('rare'), avgTime: avg('timeUsed')
  };
  results[name] = row;
  console.log(`${name}\t${(row.winRate * 100).toFixed(1)}%\t${row.avgScore.toFixed(0)}\t${row.medScore}\t${row.avgKicks.toFixed(2)}\t${row.avgCollected.toFixed(2)}/8\t${row.avgRare.toFixed(2)}\t${row.avgTime.toFixed(1)}s`);
}
// 砍掉條件自動判定
const idle = results['站著不動'], cautious = results['謹慎'], greedy = results['貪心'];
console.log('\n砍掉條件對照：');
console.log(`- 站著不動勝率 ${(idle.winRate * 100).toFixed(1)}%（須 =0%）、平均分 ${idle.avgScore.toFixed(0)} vs 謹慎 ${cautious.avgScore.toFixed(0)}（須 <50%）→ ${idle.winRate === 0 && idle.avgScore < cautious.avgScore * 0.5 ? 'PASS' : 'FAIL'}`);
console.log(`- 謹慎勝率 ${(cautious.winRate * 100).toFixed(1)}%（目標 40–95%；謹慎 bot=完美操作上限，真人勝率應低於此）→ ${cautious.winRate >= 0.4 && cautious.winRate <= 0.95 ? 'PASS' : 'CHECK'}`);
console.log(`- 貪心平均被趕 ${greedy.avgKicks.toFixed(2)} 次 vs 謹慎 ${cautious.avgKicks.toFixed(2)} 次（貪心須明顯被懲罰）→ ${greedy.avgKicks > cautious.avgKicks + 0.5 ? 'PASS' : 'CHECK'}`);
