// 退化模擬：直接抽 index.html 的 CORE 段跑真規則（不是複製參數）。
// 用法：node sim.mjs [每策略場數]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const core = html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const MH = new Function(core + "; return MH;")();
const C = MH.C;
const N = Number(process.argv[2] || 4000);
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

// 每個策略是一個 (g, t, rnd, mem) => action 工廠
const strategies = {
  "亂按兩鈕(退化)": (rnd) => () => (rnd() < 0.09 ? (rnd() < 0.5 ? "catch" : "go") : null),
  "狂按抓灌水(退化)": () => () => "catch",
  "狂按左轉(退化)": () => () => "go",
  "永遠不按(退化)": () => () => null,
  "固定節奏每1秒抓(退化)": () => {
    let next = 1;
    return (g) => { if (g.t >= next) { next += 1; return "catch"; } return null; };
  },
  "固定節奏每0.5秒抓(退化)": () => {
    let next = 0.5;
    return (g) => { if (g.t >= next) { next += 0.5; return "catch"; } return null; };
  },
  "只看車不抓秤(退化)": () => (g) => (g.unlocked ? "go" : null),
  "懂玩(反應0.25s+判空檔)": () => (g) => {
    if (g.cheat.state === "pressing" && g.cheat.t > 0.25) return "catch";
    if (g.unlocked && !g.crossing.active) {
      const clear = g.cars.every(
        (c) => c.x > C.zoneX1 + c.speed * C.crossTime + 26 || c.x + C.carW < C.zoneX0
      );
      if (clear) return "go";
    }
    return null;
  },
  "人類-ish(反應慢+會漏抓+判空檔誤差)": (rnd) => {
    let reactAt = null, seenCheat = false;
    return (g) => {
      if (g.cheat.state === "pressing" && !seenCheat) {
        seenCheat = true;
        reactAt = rnd() < 0.18 ? Infinity : 0.3 + rnd() * 0.3; // 18% 沒注意到
      }
      if (g.cheat.state !== "pressing") { seenCheat = false; reactAt = null; }
      if (g.cheat.state === "pressing" && reactAt !== null && g.cheat.t > reactAt) return "catch";
      if (rnd() < 0.0006) return "catch"; // 偶爾手滑誤抓
      if (g.unlocked && !g.crossing.active) {
        const margin = 26 - rnd() * 70; // 判空檔有誤差，有時太貪
        const clear = g.cars.every(
          (c) => c.x > C.zoneX1 + c.speed * C.crossTime + margin || c.x + C.carW < C.zoneX0
        );
        if (clear) return "go";
      }
      return null;
    };
  },
};

console.log(`每策略 ${N} 場，跑 index.html 真核心（seed 逐場不同）\n`);
for (const [name, make] of Object.entries(strategies)) {
  let wins = 0, secSum = 0;
  const reasons = {};
  for (let i = 0; i < N; i++) {
    const g = MH.createGame(2026122220 + i * 7919);
    const act = make(mulberry(999 + i));
    let steps = 0;
    while (g.phase === "play" && steps++ < 60 * 240) MH.step(g, DT, act(g));
    if (g.phase === "win") wins++;
    else reasons[g.loseReason || "timeout"] = (reasons[g.loseReason || "timeout"] || 0) + 1;
    secSum += g.t;
  }
  const pct = ((wins / N) * 100).toFixed(1);
  const why = Object.entries(reasons).map(([k, v]) => `${k}:${v}`).join(" ");
  console.log(`${name.padEnd(26)} 勝率 ${pct.padStart(5)}%  平均 ${(secSum / N).toFixed(1)}s  輸因 ${why}`);
}
