// 退化模擬：直接抽 index.html 的 CORE 段跑真規則（不是複製參數）。
// 用法：node sim.mjs [每策略場數]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const core = html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const HP = new Function(core + "; return HP;")();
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

// 合理的放水邏輯（給「永遠讓/永遠不讓」當對照，隔離讓座判斷本身的價值）
function sensibleRelease(g) {
  if (!g.passenger && g.pressure > 48 && g.releaseCd <= 0) return "release";
  if (g.pressure > 91 && g.releaseCd <= 0) return "release";
  return null;
}

const strategies = {
  "亂按兩鈕(退化)": (rnd) => () => (rnd() < 0.06 ? (rnd() < 0.5 ? "give" : "release") : null),
  "永遠不動(退化)": () => () => null,
  "永遠讓座+合理放水(退化)": () => (g) => {
    const p = g.passenger;
    if (p && p.state === "standing" && p.t > 0.3) return "give";
    return sensibleRelease(g);
  },
  "永遠不讓+合理放水(退化)": () => (g) => sensibleRelease(g),
  "狂按放水+懂讓座(退化)": () => (g) => {
    const p = g.passenger;
    if (p && p.state === "standing" && p.needy && p.t > 0.3) return "give";
    return "release";
  },
  "固定節奏每2秒讓座(退化)": () => {
    let next = 2;
    return (g) => {
      if (g.t >= next) { next += 2; return "give"; }
      return sensibleRelease(g);
    };
  },
  "懂讓座但從不放水(退化)": () => (g) => {
    const p = g.passenger;
    if (p && p.state === "standing" && p.needy && p.t > 0.3) return "give";
    return null;
  },
  "懂玩(判人+空檔放水)": () => (g) => {
    const p = g.passenger;
    if (p && p.state === "standing" && p.needy && p.t > 0.3) return "give";
    return sensibleRelease(g);
  },
  "人類-ish(看錯+反應慢+放水猶豫)": (rnd) => {
    let seen = null, giveAt = Infinity, willGive = false;
    return (g) => {
      const p = g.passenger;
      if (p && p.state === "standing" && seen !== p) {
        seen = p;
        const misread = rnd() < 0.14; // 14% 把需要/不需要看反
        willGive = misread ? !p.needy : p.needy;
        giveAt = 0.6 + rnd() * 1.6;
      }
      if (!p || p.state !== "standing") { seen = null; willGive = false; }
      if (p && p.state === "standing" && willGive && p.t > giveAt) return "give";
      if (!p && g.pressure > 52 + rnd() * 14 && g.releaseCd <= 0 && rnd() < 0.06) return "release";
      if (g.pressure > 93 && g.releaseCd <= 0) return "release";
      return null;
    };
  },
};

console.log(`每策略 ${N} 場，跑 index.html 真核心（seed 逐場不同）\n`);
for (const [name, make] of Object.entries(strategies)) {
  let wins = 0, secSum = 0, scoreSum = 0;
  const reasons = {};
  for (let i = 0; i < N; i++) {
    const g = HP.createGame(2026122309 + i * 7919);
    const act = make(mulberry(999 + i));
    let steps = 0;
    while (g.phase === "play" && steps++ < 60 * 300) HP.step(g, DT, act(g));
    if (g.phase === "win") wins++;
    else reasons[g.loseReason || "timeout"] = (reasons[g.loseReason || "timeout"] || 0) + 1;
    secSum += g.t; scoreSum += g.score;
  }
  const pct = ((wins / N) * 100).toFixed(1);
  const why = Object.entries(reasons).map(([k, v]) => `${k}:${v}`).join(" ");
  console.log(`${name.padEnd(28)} 勝率 ${pct.padStart(5)}%  平均 ${(secSum / N).toFixed(1)}s  平均分 ${Math.round(scoreSum / N)}  輸因 ${why}`);
}
