// 退化模擬：直接抽 index.html 的 CORE 段跑真規則（不是複製參數）。
// 用法：node sim.mjs [每策略場數]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const core = html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const SR = new Function(core + "; return SR;")();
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

// 懂玩的深蹲：指針進完美區才按
function smartSquat(g) {
  return g.needle >= 0.475 && g.needle <= 0.525 ? { type: "squat" } : null;
}
// 懂玩的衝刺：只衝真空、且算過衝刺時間趕得上（位置/時機判斷）
function smartPounce(g) {
  if (g.dash || g.pretend > 0) return null;
  for (let i = 0; i < g.racks.length; i++) {
    const rk = g.racks[i];
    if (rk.state === "free") {
      const dist = Math.abs(SR.catX(g) - SR.RACK_X[i]);
      const dashT = SR.C.dashBase + dist * SR.C.dashPerPx;
      if (rk.t + dashT < rk.dur - 0.05) return { type: "pounce", rack: i };
    }
  }
  return null;
}

const strategies = {
  "亂點架子(退化)": (rnd) => (g) => {
    if (g.squatting) return rnd() < 0.05 ? { type: "squat" } : null;
    return rnd() < 0.03 ? { type: "pounce", rack: Math.floor(rnd() * 4) } : null;
  },
  "永遠不點(退化)": () => () => null,
  "只裝沒事滑手機(退化)": () => (g) => {
    if (g.squatting) return smartSquat(g);
    if (g.pretendCd <= 0 && g.pretend <= 0) return { type: "pretend" };
    return null;
  },
  "永遠加速繞圈不衝(退化)": () => {
    let on = false;
    return (g) => {
      if (!on && !g.squatting) { on = true; return { type: "speed" }; }
      return null;
    };
  },
  "看到空就衝含毛巾(退化)": () => (g) => {
    if (g.squatting) return smartSquat(g);
    if (g.dash) return null;
    for (let i = 0; i < 4; i++)
      if (g.racks[i].state === "free" || g.racks[i].state === "fake")
        return { type: "pounce", rack: i };
    return null;
  },
  "只衝真空但不算距離(半懂)": () => (g) => {
    if (g.squatting) return smartSquat(g);
    if (g.dash) return null;
    for (let i = 0; i < 4; i++)
      if (g.racks[i].state === "free") return { type: "pounce", rack: i };
    return null;
  },
  "懂玩(只衝真空+算距離+裝沒事)": () => (g) => {
    if (g.squatting) return smartSquat(g);
    const p = smartPounce(g);
    if (p) return p;
    if (g.patience < 34 && g.pretendCd <= 0 && !g.dash) return { type: "pretend" };
    return null;
  },
  "人類-ish(看錯毛巾+反應慢+蹲歪)": (rnd) => {
    let reactAt = Infinity, target = -1, seenFree = new Set();
    return (g) => {
      if (g.squatting) {
        // 人類時機誤差：想按在 0.5，實際偏差 ±0.13
        if (Math.abs(g.needle - 0.5) < 0.02 && rnd() < 0.5)
          return { type: "squat" };
        if (rnd() < 0.012) return { type: "squat" }; // 手滑
        return null;
      }
      if (g.dash || g.pretend > 0) return null;
      // 新出現的「看起來空」：真空必看見，毛巾假空 18% 看錯成真空
      for (let i = 0; i < 4; i++) {
        const rk = g.racks[i];
        const key = i + ":" + rk.state + ":" + Math.round(rk.freeAt * 10) + ":" + Math.floor(g.t / 9);
        if ((rk.state === "free" || rk.state === "fake") && !seenFree.has(key)) {
          seenFree.add(key);
          const misread = rk.state === "fake" && rnd() < 0.18;
          if (rk.state === "free" || misread) {
            target = i;
            reactAt = g.t + 0.35 + rnd() * 0.6; // 反應延遲
          }
        }
      }
      if (target >= 0 && g.t >= reactAt) {
        const i = target; target = -1; reactAt = Infinity;
        return { type: "pounce", rack: i };
      }
      if (g.patience < 30 && g.pretendCd <= 0 && rnd() < 0.02)
        return { type: "pretend" };
      return null;
    };
  },
};

console.log(`每策略 ${N} 場，跑 index.html 真核心（seed 逐場不同）\n`);
for (const [name, make] of Object.entries(strategies)) {
  let wins = 0, secSum = 0, scoreSum = 0, lapSum = 0;
  const reasons = {};
  for (let i = 0; i < N; i++) {
    const g = SR.createGame(2026122323 + i * 7919);
    const act = make(mulberry(999 + i));
    let steps = 0;
    while (g.phase === "play" && steps++ < 60 * 300) SR.step(g, DT, act(g));
    if (g.phase === "win") wins++;
    else reasons[g.loseReason || "timeout"] = (reasons[g.loseReason || "timeout"] || 0) + 1;
    secSum += g.t; scoreSum += g.score; lapSum += g.laps;
  }
  const pct = ((wins / N) * 100).toFixed(1);
  const why = Object.entries(reasons).map(([k, v]) => `${k}:${v}`).join(" ");
  console.log(`${name.padEnd(30)} 勝率 ${pct.padStart(5)}%  平均 ${(secSum / N).toFixed(1)}s  平均 ${(lapSum / N).toFixed(1)} 圈  平均分 ${Math.round(scoreSum / N)}  輸因 ${why}`);
}
