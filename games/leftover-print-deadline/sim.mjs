// 退化模擬：直接抽 index.html 的 CORE 段跑真規則（不是複製參數）。
// 用法：node sim.mjs [每策略場數]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const core = html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const LP = new Function(core + "; return LP;")();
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
function gauss(r) {
  const u = Math.max(1e-9, r()), v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// 還需要多少飽足才撐得到印完（排隊剩餘時間＋列印時間，含緩衝）
function hungerNeeded(g, buffer) {
  const queueT = g.stage === "print" ? 0 : (100 - g.progress) / LP.queueSpeed(g);
  return LP.C.hungerDecay * (queueT + g.printLeft) + buffer;
}

// 懂玩：飽足夠撐到印完就專心排隊；不夠才處理剩菜——
// 估計在安全線附近（最不確定）才花 2 秒聞，聞完再決定吃/丟；
// 明顯新鮮直接吃、明顯過期直接丟，不浪費隊伍時間。
function smart(g) {
  if (g.lock > 0) return;
  if (g.hunger > hungerNeeded(g, 8)) return;
  const safe = g.box.dish.safe, est = g.box.est;
  if (!g.box.sniffed && est > safe - 0.9 && est < safe + 0.4 && g.timeLeft > 25) {
    return LP.pressSniff(g);
  }
  if (est <= safe - (g.box.sniffed ? 0.1 : 0.35)) LP.pressEat(g);
  else LP.pressToss(g);
}

// 人類-ish：決策有反應延遲、安全天數會記錯、估計門檻每盒都飄、
// 該聞的時候有時偷懶直接賭、飽足夠了有時還嘴饞多吃一盒、
// 快餓昏時慌張亂吃。
function makeHuman(seed) {
  const r = mulberry(seed * 7919 + 13);
  let decideT = 0, threshErr = gauss(r) * 0.55, safeErr = 0;
  let lastBox = -1;
  return (g) => {
    decideT -= DT;
    if (decideT > 0 || g.lock > 0) return;
    decideT = 0.35;
    if (g.boxNo !== lastBox) {
      lastBox = g.boxNo;
      threshErr = gauss(r) * 0.55;
      safeErr = r() < 0.18 ? (r() < 0.5 ? -1 : 1) : 0; // 安全天數記錯
    }
    const hungryPanic = g.hunger < 20;
    if (!hungryPanic && g.hunger > hungerNeeded(g, 6) && g.hunger > 50 && r() > 0.12) return;
    const safe = g.box.dish.safe + safeErr, est = g.box.est;
    const ambiguous = est > safe - 0.9 && est < safe + 0.4;
    if (!g.box.sniffed && ambiguous && g.timeLeft > 22 && r() < 0.62) {
      return LP.pressSniff(g);
    }
    const eatLine = safe - (g.box.sniffed ? 0.1 : 0.35) + threshErr + (hungryPanic ? 0.8 : 0);
    if (est <= eatLine) LP.pressEat(g);
    else LP.pressToss(g);
  };
}

const strategies = {
  "亂點(隨機聞/吃/丟)": (seed) => {
    const r = mulberry(seed * 31 + 7);
    let t = 0;
    return (g) => {
      t -= DT;
      if (t > 0) return;
      t = 0.4;
      const a = r();
      if (a < 0.4) LP.pressEat(g);
      else if (a < 0.7) LP.pressToss(g);
      else LP.pressSniff(g);
    };
  },
  "不動(餓著排隊)": () => () => {},
  "永遠賭最大(見盒就吃)": () => (g) => LP.pressEat(g),
  "永遠最安全(見盒就丟)": () => (g) => LP.pressToss(g),
  "全聞才吃(每盒聞+估計≤安全線才吃)": () => (g) => {
    if (g.lock > 0) return;
    if (!g.box.sniffed) return LP.pressSniff(g);
    if (g.box.est <= g.box.dish.safe) LP.pressEat(g);
    else LP.pressToss(g);
  },
  "不聞只看估計(≤安全線就吃)": () => (g) => {
    if (g.lock > 0) return;
    if (g.box.est <= g.box.dish.safe) LP.pressEat(g);
    else LP.pressToss(g);
  },
  "懂玩(smart)": () => smart,
  "人類-ish(記錯天數+門檻飄+偷懶不聞)": (seed) => makeHuman(seed),
};

for (const [name, make] of Object.entries(strategies)) {
  let wins = 0, timeSum = 0, scoreSum = 0;
  const reasons = {};
  for (let i = 0; i < N; i++) {
    const seed = 1000 + i * 17;
    const g = LP.createGame(seed);
    const policy = make(seed);
    let steps = 0;
    while (g.phase === "play" && steps < 90 * 60) {
      policy(g);
      LP.tick(g, DT);
      g.events.length = 0;
      steps++;
    }
    if (g.phase === "win") wins++;
    else reasons[g.loseReason || g.phase] = (reasons[g.loseReason || g.phase] || 0) + 1;
    timeSum += g.t;
    scoreSum += g.score;
  }
  console.log(
    `${name}: 勝率 ${(wins / N * 100).toFixed(1)}% (${wins}/${N}) 平均 ${(timeSum / N).toFixed(1)}s 平均分 ${Math.round(scoreSum / N)}` +
    (Object.keys(reasons).length ? ` 輸因 ${JSON.stringify(reasons)}` : "")
  );
}
