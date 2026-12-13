/* 《夜市收音戰》灰盒 A/B bot 模擬 — node sim.js [局數]
 * 兩版各 30 秒。驗證：站著不動/亂玩不能贏、貪心被懲罰、
 * 謹慎（懂機制）勝率在可玩區間、拿掉核心決策（A 不等掩護亂喵／B 不看打烊）明顯變差。
 */
'use strict';
const L = require('./logic.js');

function moveToward(s, x, y) {
  const dx = x - s.px, dy = y - s.py, d = Math.hypot(dx, dy);
  if (d < 6) return { mx: 0, my: 0 };
  return { mx: dx / d, my: dy / d };
}
function stallFront(st) {
  return { x: st.x < L.W / 2 ? st.x + 62 : st.x - 62, y: st.y };
}
function pickTarget(s, opts) {
  const cfg = s.cfg;
  const inRare = s.stalls.findIndex(st => st.rareTimer > 0);
  if (inRare >= 0) return inRare;
  let target = -1, best = 1e9;
  s.stalls.forEach((st, i) => {
    if (st.locked || st.completeness >= cfg.collectAt + 3) return;
    let cost = Math.hypot(st.x - s.px, st.y - s.py);
    if (opts.watchClosing && st.closeAt > 0) cost -= Math.max(0, 30 - (st.closeAt - s.t)) * 22;
    if (cost < best) { best = cost; target = i; }
  });
  if (target < 0) { // 全收到但稀有不夠：找最安全未稀有攤
    s.stalls.forEach((st, i) => {
      if (st.locked || st.rare || st.completeness >= 92) return;
      const cost = Math.hypot(st.x - s.px, st.y - s.py) - st.patience;
      if (cost < best) { best = cost; target = i; }
    });
  }
  return target;
}

function botRandom(s, rng, mem) {
  mem.t = (mem.t || 0) - 1 / 30;
  if (mem.t <= 0 || mem.target == null) {
    mem.t = 2 + rng() * 2.5;
    mem.target = Math.floor(rng() * 8);
  }
  const f = stallFront(s.stalls[mem.target]);
  return { ...moveToward(s, f.x, f.y), meow: rng() < 0.02 };
}
function botIdle(s, rng, mem) {
  if (!mem.there) {
    const f = stallFront(s.stalls[0]);
    const mv = moveToward(s, f.x, f.y);
    if (mv.mx === 0 && mv.my === 0) mem.there = true;
    return { ...mv, meow: false };
  }
  return { mx: 0, my: 0, meow: false };
}
function botGreedy(s) { // 每攤收到 99.5 才走、能喵就喵、無視耐心與打烊
  const target = s.stalls.findIndex(st => !st.locked && st.completeness < 99.5);
  if (target < 0) return { mx: 0, my: 0, meow: false };
  const st = s.stalls[target], f = stallFront(st);
  const inRange = s.activeIdx === target;
  return { ...moveToward(s, f.x, f.y),
           meow: s.mode === 'A' ? (inRange && !st.rare && st.rareTimer <= 0 && st.completeness > 15)
                                : (Math.hypot(f.x - s.px, f.y - s.py) > 150) };
}
// 謹慎（懂機制）：A 只在掩護中喵催稀有、B 看打烊順序+遠距離暴衝；耐心低先撤
function makeCautious(opts) {
  return function (s) {
    const cfg = s.cfg;
    const target = pickTarget(s, opts);
    if (target < 0) return { mx: 0, my: 0, meow: false };
    const st = s.stalls[target];
    if (st.patience < 22 && !(st.rareTimer > 0 && st.rareTimer < 0.7)) {
      return { ...moveToward(s, L.W / 2, st.y), meow: false };
    }
    const f = stallFront(st);
    const mv = moveToward(s, f.x, f.y);
    let meow = false;
    if (s.mode === 'A') {
      const wantRare = L.rareCount(s) < cfg.goalRare && !st.rare;
      const coverOk = opts.waitCover ? (L.coverNow(s) || s.timeLeft < 6) : true;
      meow = s.activeIdx === target && wantRare && st.rareTimer <= 0 &&
             st.completeness >= 15 && st.patience > 35 && coverOk;
    } else {
      meow = opts.dash && Math.hypot(f.x - s.px, f.y - s.py) > 150 && s.activeIdx < 0;
    }
    return { ...mv, meow };
  };
}

const BOTS = {
  A: { '亂玩': botRandom, '站著不動': botIdle, '貪心': botGreedy,
       '謹慎(等掩護)': makeCautious({ waitCover: true }),
       '謹慎但亂喵': makeCautious({ waitCover: false }) },
  B: { '亂玩': botRandom, '站著不動': botIdle, '貪心': botGreedy,
       '謹慎(看打烊+暴衝)': makeCautious({ watchClosing: true, dash: true }),
       '謹慎但不看打烊': makeCautious({ watchClosing: false, dash: true }) }
};

function runOne(botFn, seed, mode) {
  const s = L.createGame(seed, mode);
  let a = (seed * 2654435761) >>> 0;
  const rng = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  const mem = {}, dt = 1 / 30;
  while (!s.over && s.t < 60) L.step(s, botFn(s, rng, mem), dt);
  return { win: s.win, score: L.score(s), kicks: s.kicks, meows: s.meows,
           collected: L.collectedCount(s), rare: L.rareCount(s),
           maxCombo: s.maxCombo, timeUsed: Math.min(s.t, 30), reason: s.reason };
}

const N = parseInt(process.argv[2] || '500', 10);
let allPass = true;
for (const mode of ['A', 'B']) {
  const cfg = L.MODES[mode];
  console.log(`\n=== 模式${mode}「${cfg.name}」30秒/局 目標收${cfg.goalCollect}種${cfg.goalRare ? '+稀有' + cfg.goalRare : ''}，每策略 ${N} 局 ===`);
  console.log('策略\t勝率\t平均分\t中位分\t平均被趕\t平均收到\t平均稀有\t平均用時');
  const results = {};
  for (const [name, fn] of Object.entries(BOTS[mode])) {
    const rs = [];
    for (let seed = 1; seed <= N; seed++) rs.push(runOne(fn, seed, mode));
    const avg = k => rs.reduce((x, r) => x + r[k], 0) / N;
    const scores = rs.map(r => r.score).sort((x, y) => x - y);
    const row = { winRate: rs.filter(r => r.win).length / N, avgScore: avg('score'),
      medScore: scores[N >> 1], avgKicks: avg('kicks'), avgCollected: avg('collected'),
      avgRare: avg('rare'), avgTime: avg('timeUsed') };
    results[name] = row;
    console.log(`${name}\t${(row.winRate * 100).toFixed(1)}%\t${row.avgScore.toFixed(0)}\t${row.medScore}\t${row.avgKicks.toFixed(2)}\t${row.avgCollected.toFixed(2)}/${cfg.goalCollect}\t${row.avgRare.toFixed(2)}\t${row.avgTime.toFixed(1)}s`);
  }
  const idle = results['站著不動'], greedy = results['貪心'];
  const smartName = Object.keys(results).find(k => k.includes('等掩護') || k.includes('看打烊'));
  const ablationName = Object.keys(results).find(k => k.includes('亂喵') || k.includes('不看打烊'));
  const smart = results[smartName], ablation = results[ablationName];
  const checks = [
    [`站著不動勝率 0% 且分數 < 謹慎 50%`, idle.winRate === 0 && idle.avgScore < smart.avgScore * 0.5],
    [`謹慎勝率 >=70% 且平均用時 >=15s（bot=完美操作上限，真人更慢；不能秒贏）`, smart.winRate >= 0.7 && smart.avgTime >= 15],
    [`亂玩勝率 <=15%`, results['亂玩'].winRate <= 0.15],
    [`貪心被懲罰（被趕 > 謹慎+0.3 或勝率 < 謹慎-20pt）`,
      greedy.avgKicks > smart.avgKicks + 0.3 || greedy.winRate < smart.winRate - 0.2],
    [`核心決策有用：${smartName} 勝率/分數 > ${ablationName}`,
      smart.winRate > ablation.winRate + 0.03 || smart.avgScore > ablation.avgScore * 1.05]
  ];
  checks.forEach(([label, ok]) => {
    console.log(`${ok ? 'PASS' : 'FAIL'} 模式${mode} ${label}`);
    if (!ok) allPass = false;
  });
}
console.log(allPass ? '\n全部 PASS：兩版都不能站著贏、貪心被懲罰、核心決策真的有用。'
                    : '\n有 FAIL：調參或砍掉該模式。');
process.exit(allPass ? 0 : 1);
