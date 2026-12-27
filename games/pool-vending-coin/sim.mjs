// 退化模擬：直接抽 index.html 的 CORE 段跑真規則（不是複製參數）。
// 用法：node sim.mjs [每策略場數]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const core = html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const PC = new Function(core + "; return PC;")();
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

// 懂玩：左右交替、間隔 ~0.4s；卡幣時等節奏相位進綠區中心才拍。
// 人類-ish：間隔抖動、偶爾同爪、拍機時機有誤差、偶爾手滑多拍。
function makeSmart(opts = {}) {
  const o = Object.assign({ jitter: 0, sameMistake: 0, slapErr: 0, extraSlap: 0, seed: 1 }, opts);
  const r = mulberry(o.seed * 7919 + 13);
  let nextStroke = 0, side = 0, slappedThisBeat = -1;
  return (g) => {
    if (g.mode === "jam") {
      const beatIdx = Math.floor(g.beatT / PC.BEAT);
      const ph = (g.beatT % PC.BEAT) / PC.BEAT;
      const aim = 0.5 + (o.slapErr ? (r() - 0.5) * 2 * o.slapErr : 0);
      if (beatIdx !== slappedThisBeat && ph >= aim) {
        slappedThisBeat = beatIdx;
        PC.press(g, side); side = 1 - side;
        if (o.extraSlap && r() < o.extraSlap) {
          // 手滑：0.25s 後再亂拍一下（多半在綠區外）
          setTimeout; // sim 無計時器，改用旗標
          g.__extraAt = g.t + 0.25;
        }
      }
      if (g.__extraAt && g.t >= g.__extraAt) { g.__extraAt = 0; PC.press(g, side); }
      return;
    }
    if (g.mode !== "swim") return;
    if (g.t >= nextStroke) {
      let s = side;
      if (o.sameMistake && r() < o.sameMistake) s = 1 - side; // 按錯爪（變同爪）
      PC.press(g, s);
      side = 1 - s;
      nextStroke = g.t + 0.4 + (o.jitter ? (r() - 0.5) * 2 * o.jitter : 0);
    }
  };
}

const strategies = {
  "閒置(不動)": () => () => {},
  "亂按(隨機爪 0.12~0.3s)": (seed) => {
    const r = mulberry(seed * 31 + 7);
    let next = 0;
    return (g) => {
      if (g.t >= next) { PC.press(g, r() < 0.5 ? 0 : 1); next = g.t + 0.12 + r() * 0.18; }
    };
  },
  "單鈕(只按左爪)": () => {
    let next = 0;
    return (g) => { if (g.t >= next) { PC.press(g, 0); next = g.t + 0.4; } };
  },
  "只拍不游(雙爪齊拍)": () => {
    let next = 0;
    return (g) => {
      if (g.t >= next) { PC.press(g, 0); PC.press(g, 1); next = g.t + 0.85; }
    };
  },
  "狂拍機台(卡幣就連打)": (seed) => {
    // 會游，但卡幣時不等節奏狂拍
    const smart = makeSmart({ seed });
    let next = 0;
    return (g) => {
      if (g.mode === "jam") {
        if (g.t >= next) { PC.press(g, 0); next = g.t + 0.17; }
        return;
      }
      smart(g);
    };
  },
  "懂玩(smart)": (seed) => makeSmart({ seed }),
  "人類-ish(抖動+按錯爪+拍機誤差+手滑)": (seed) =>
    makeSmart({ seed, jitter: 0.11, sameMistake: 0.09, slapErr: 0.16, extraSlap: 0.18 }),
};

for (const [name, make] of Object.entries(strategies)) {
  let wins = 0, timeSum = 0, scoreSum = 0, overSum = 0, jamSum = 0, alarmSum = 0, passedSum = 0;
  const reasons = {};
  for (let i = 0; i < N; i++) {
    const seed = 1000 + i * 17;
    const g = PC.createGame(seed);
    const policy = make(seed);
    let steps = 0;
    while (g.phase === "play" && steps < 200 * 60) {
      policy(g);
      PC.tick(g, DT);
      g.events.length = 0;
      steps++;
    }
    if (g.phase === "win") wins++;
    else reasons[g.loseReason || g.phase] = (reasons[g.loseReason || g.phase] || 0) + 1;
    timeSum += g.t;
    scoreSum += PC.score(g);
    overSum += g.overtakes;
    jamSum += g.jams;
    alarmSum += g.alarms;
    passedSum += g.passedBy;
  }
  console.log(
    `${name}: 勝率 ${(wins / N * 100).toFixed(1)}% (${wins}/${N}) 平均 ${(timeSum / N).toFixed(1)}s 平均分 ${Math.round(scoreSum / N)}` +
    ` 平均超車 ${(overSum / N).toFixed(1)}/${PC.TARGET} 卡幣 ${(jamSum / N).toFixed(1)} 警報 ${(alarmSum / N).toFixed(1)} 被超 ${(passedSum / N).toFixed(1)}` +
    (Object.keys(reasons).length ? ` 輸因 ${JSON.stringify(reasons)}` : "")
  );
}
