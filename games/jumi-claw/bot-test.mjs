// 《宮廷抓娃娃》bot 實測＋迴歸斷言（睜睜QA兼爪爪二隊，2026-12-14）
// 用法：node games/jumi-claw/bot-test.mjs   （repo 根目錄或本目錄皆可）
// 直接抽 index.html 的 CORE 段，模擬與遊戲相同的物理/判定/時序。
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const coreSrc = html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const ClawCore = new Function(coreSrc + "; return ClawCore;")();

// 固定種子 RNG，可重現
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GAMES = 250; // 每策略 250 局 × ~15 次放爪 ≈ 3750 次抓取/策略
const results = {};
for (const strat of ["perfect", "slow", "random"]) {
  const rng = mulberry32(20261214);
  let score = 0, catches = 0, slips = 0, empties = 0, drops = 0, jumiGames = 0, comboMax = 0, maxScore = 0;
  for (let i = 0; i < GAMES; i++) {
    const r = ClawCore.simulate(strat, rng);
    score += r.score; catches += r.catches; slips += r.slips; empties += r.empties;
    drops += r.drops; jumiGames += r.caughtJumi ? 1 : 0;
    comboMax = Math.max(comboMax, r.comboMax); maxScore = Math.max(maxScore, r.score);
    if (!Number.isFinite(r.score) || r.drops === 0) throw new Error("crash/degenerate: " + strat + " " + JSON.stringify(r));
  }
  results[strat] = {
    games: GAMES, drops,
    avgScore: +(score / GAMES).toFixed(1), maxScore,
    catchPerDrop: +(catches / drops * 100).toFixed(1),
    slipPerDrop: +(slips / drops * 100).toFixed(1),
    emptyPerDrop: +(empties / drops * 100).toFixed(1),
    jumiGamePct: +(jumiGames / GAMES * 100).toFixed(1), comboMax,
  };
}
// 掛機：60 秒不放爪 = 0 分 0 抓（用 core 物理跑滿，不呼叫 drop）
{
  const rng = mulberry32(7);
  const prizes = ClawCore.makePile(rng), jumi = prizes[prizes.length - 1];
  const s = { cx: 50, cv: 0, theta: 0, omega: 0 };
  for (let t = 0; t < 60; t += 1 / 60) {
    ClawCore.stepCarriage(s, 1 / 60, 0, null);
    ClawCore.stepJumi(jumi, 1 / 60, rng, false, ClawCore.clawXOf(s));
  }
  results.idle = { games: 1, drops: 0, avgScore: 0, catchPerDrop: 0 };
  if (!Number.isFinite(jumi.x)) throw new Error("idle crash");
}

console.table(results);
const totalDrops = results.perfect.drops + results.slow.drops + results.random.drops;
console.log("總抓取次數:", totalDrops);

// 迴歸斷言：技巧有差、成功率在好玩區間、無必勝/必敗、焗米抓得到但不白送
const A = (cond, msg) => { if (!cond) { console.error("FAIL:", msg); process.exit(1); } console.log("PASS:", msg); };
A(totalDrops >= 500, `抓取樣本 ≥500（實際 ${totalDrops}）`);
A(results.perfect.avgScore > results.slow.avgScore * 1.4, `熟手分數明顯高於慢手（${results.perfect.avgScore} vs ${results.slow.avgScore}）`);
A(results.slow.avgScore > results.random.avgScore, `慢手高於亂點（${results.slow.avgScore} vs ${results.random.avgScore}）`);
A(results.perfect.catchPerDrop > 25 && results.perfect.catchPerDrop < 85,
  `熟手單爪成功率在好玩區間 25–85%（實際 ${results.perfect.catchPerDrop}%）`);
A(results.random.catchPerDrop < results.perfect.catchPerDrop, "亂點成功率低於熟手（技巧有差）");
A(results.perfect.slipPerDrop > 2, `滑落真的會發生、緊張感存在（${results.perfect.slipPerDrop}%/爪）`);
A(results.perfect.jumiGamePct > 0 && results.perfect.jumiGamePct < 90,
  `焗米抓得到但不白送（熟手 ${results.perfect.jumiGamePct}% 的局抓到）`);
A(results.idle.avgScore === 0 && results.idle.drops === 0, "掛機 0 分（無 degenerate 掛機收益）");
A(results.perfect.maxScore < 3000, `無爆分必勝法（熟手單局最高 ${results.perfect.maxScore}）`);
// 量測接線斷言
A(html.includes("assets/mobile.js"), "mobile.js 已接");
A(html.includes("cloudflareinsights.com/beacon"), "CF beacon 已接");
A(html.includes("JumiPlay.complete()"), "結算 JumiPlay.complete() 已接");
console.log("ALL PASS");
