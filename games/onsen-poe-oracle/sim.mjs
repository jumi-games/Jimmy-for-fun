// 退化模擬：直接抽 index.html 的 CORE 段跑真規則（不是複製參數）。
// 用法：node sim.mjs [每策略場數]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const core = html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const OP = new Function(core + "; return OP;")();
const N = Number(process.argv[2] || 2000);
const DT = 1 / 60;

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function gauss(r) { // Box-Muller
  const u = Math.max(1e-9, r()), v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// 懂玩：泡到誠意夠、溫度未進手抖區、指針進中心才擲；太燙就起身透氣
function smart(g) {
  const canThrow = g.soaking && g.sincerity >= OP.need(g) + 4 && g.heat < 76 &&
    g.needle > 0.47 && g.needle < 0.53 && g.cooldown <= 0;
  if (canThrow) return OP.pressThrow(g);
  if (g.soaking && g.heat > 80) return OP.pressToggle(g);
  if (!g.soaking && g.heat < 55) return OP.pressToggle(g);
}

// 人類-ish：瞄準有誤差、誠意門檻會看錯、偶爾泡過頭才起身、決策有反應延遲
function makeHuman(seed) {
  const r = mulberry(seed * 7919 + 13);
  let aimErr = gauss(r) * 0.085;      // 這一擲想按的位置偏移
  let needErr = gauss(r) * 6;         // 以為的誠意門檻誤差
  let heatPanic = 80 + r() * 10;      // 多燙才想到起身
  let decideT = 0;
  return (g) => {
    decideT -= DT;
    if (decideT > 0) return;
    decideT = 0.12; // 反應延遲
    const wantThrow = g.soaking && g.cooldown <= 0 &&
      g.sincerity >= OP.need(g) + needErr &&
      Math.abs(g.needle - (0.5 + aimErr)) < 0.02;
    if (wantThrow) {
      OP.pressThrow(g);
      aimErr = gauss(r) * 0.085;
      needErr = gauss(r) * 6;
      heatPanic = 80 + r() * 10;
      return;
    }
    if (g.soaking && g.heat > heatPanic) OP.pressToggle(g);
    else if (!g.soaking && g.heat < 58) OP.pressToggle(g);
  };
}

const strategies = {
  "亂點(隨機下水/起身/擲筊)": (seed) => {
    const r = mulberry(seed * 31 + 7);
    let t = 0;
    return (g) => {
      t -= DT;
      if (t > 0) return;
      t = 0.35;
      const a = r();
      if (a < 0.4) OP.pressThrow(g);
      else if (a < 0.7) OP.pressToggle(g);
    };
  },
  "不動(站池邊看)": () => () => {},
  "只擲筊(不下水)": () => (g) => OP.pressThrow(g),
  "只泡不擲": () => (g) => { if (!g.soaking) OP.pressToggle(g); },
  "下水狂擲(不看誠意/指針)": () => (g) => {
    if (!g.soaking) OP.pressToggle(g);
    else OP.pressThrow(g);
  },
  "懂玩(smart)": () => smart,
  "人類-ish(瞄準誤差+看錯門檻)": (seed) => makeHuman(seed),
};

for (const [name, make] of Object.entries(strategies)) {
  let wins = 0, timeSum = 0;
  const reasons = {};
  for (let i = 0; i < N; i++) {
    const seed = 1000 + i * 17;
    const g = OP.createGame(seed);
    const policy = make(seed);
    let steps = 0;
    while (g.phase === "play" && steps < 80 * 60) {
      policy(g);
      OP.tick(g, DT);
      g.events.length = 0;
      steps++;
    }
    if (g.phase === "win") wins++;
    else reasons[g.loseReason || g.phase] = (reasons[g.loseReason || g.phase] || 0) + 1;
    timeSum += g.t;
  }
  console.log(
    `${name}: 勝率 ${(wins / N * 100).toFixed(1)}% (${wins}/${N}) 平均 ${(timeSum / N).toFixed(1)}s` +
    (Object.keys(reasons).length ? ` 輸因 ${JSON.stringify(reasons)}` : "")
  );
}
