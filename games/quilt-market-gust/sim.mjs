// 退化模擬：直接抽 index.html 的 CORE 段跑真規則（不是複製參數）。
// 用法：node sim.mjs [每策略場數]
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");
const core = html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const QM = new Function(core + "; return QM;")();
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

// 懂玩：看風鈴預告（等級可能 ±1、時機有抖）決定抓/吃/放風曬。
// - 風陣中強/狂或 lift 高：抓緊；微風且 lift 不高：放著鼓起曬乾。
// - 伸爪前算：預告下一陣強以上且快到、或正在颳強風，不伸爪（除非快沒時間又缺這一種）。
// - 老闆異常熱情：多半是推銷，除非平靜＋缺這一種＋時間緊才賭。
function makeSmart(opts = {}) {
  const o = Object.assign({ greedyRare: false, misread: 0, warmErr: 0, delay: 0, forgetRelease: 0, seed: 1 }, opts);
  const r = mulberry(o.seed * 7919 + 13);
  let decideT = 0, holdUntil = 0;
  return (g) => {
    decideT -= DT;
    if (decideT > 0) return;
    decideT = o.delay;
    const fc = g.forecast;
    let shown = fc ? fc.shownLevel : 0;
    if (fc && o.misread && r() < o.misread) shown = Math.max(1, shown - 1); // 把風看小
    const eta = fc ? Math.max(0, fc.etaAt - g.t) : 99;
    const gustLvl = g.gust ? g.gust.level : 0;
    const need = g.offer && !g.got[g.offer.kind];
    const rare = g.offer && QM.KINDS[g.offer.kind].rare;

    // 要不要伸爪
    if (g.offer && g.reach <= 0 && g.entangle <= 0) {
      let warm = g.offer.warm;
      if (o.warmErr && r() < o.warmErr) warm = !warm;
      const desperate = g.timeLeft < 16 && need;
      const windRisk = gustLvl >= 2 || (shown >= 2 && eta < 1.9) || g.lift > 52;
      const mildRisk = gustLvl >= 1 && g.lift > 62;
      let eat = false;
      if (need && !warm && !windRisk && !mildRisk) eat = true;
      if (need && !warm && desperate && gustLvl < 3 && g.lift < 48) eat = true;
      if (need && warm && desperate && gustLvl === 0 && shown < 2 && g.lift < 26) eat = true;
      if (!need && !warm && gustLvl === 0 && shown < 2 && eta > 2.6 && g.lift < 22 && g.gotCount >= 5) eat = true;
      if (o.greedyRare && rare && need && gustLvl < 3 && g.lift < 55) eat = true; // 烏魚子當前顧不了風
      if (eat) { QM.setHold(g, false); QM.pressEat(g); return; }
    }
    // 抓不抓
    let hold = false;
    if (gustLvl >= 2) hold = true;
    if (gustLvl === 1 && g.lift > 58) hold = true;
    if (g.lift > 66) hold = true;
    if (shown >= 3 && eta < 0.5 && g.lift > 34) hold = true;
    if (shown >= 2 && eta < 0.35 && g.lift > 48) hold = true;
    if (g.reach > 0 || g.entangle > 0) hold = false;
    if (o.forgetRelease && hold) holdUntil = g.t + 0.8 + r() * 1.6; // 抓了忘記放，曬得慢
    if (o.forgetRelease && g.t < holdUntil && gustLvl === 0 && g.lift < 40 && !(g.offer && need)) hold = true;
    QM.setHold(g, hold);
  };
}

const strategies = {
  "亂按(亂抓亂伸爪)": (seed) => {
    const r = mulberry(seed * 31 + 7);
    let t = 0;
    return (g) => {
      t -= DT;
      if (t > 0) return;
      t = 0.4;
      QM.setHold(g, r() < 0.5);
      if (r() < 0.35) QM.pressEat(g);
    };
  },
  "不動(看棉被飛)": () => () => {},
  "全抓不吃(抓死棉被)": () => (g) => QM.setHold(g, true),
  "全吃不抓(見試吃就伸爪)": () => (g) => { QM.setHold(g, false); if (g.offer) QM.pressEat(g); },
  "見試吃就吃+平常抓(貪吃)": () => (g) => {
    if (g.offer && g.reach <= 0) { QM.setHold(g, false); QM.pressEat(g); }
    else QM.setHold(g, true);
  },
  "只顧棉被放風曬(不吃)": () => (g) => {
    QM.setHold(g, (!!g.gust && g.gust.level >= 2) || g.lift > 62);
  },
  "只吃平靜的(不看風鈴不挑熱情)": () => (g) => {
    if (g.offer && !g.gust && g.reach <= 0 && !g.got[g.offer.kind]) {
      QM.setHold(g, false); QM.pressEat(g); return;
    }
    QM.setHold(g, !!g.gust && g.gust.level >= 2 || g.lift > 62);
  },
  "懂玩(smart)": (seed) => makeSmart({ seed }),
  "人類-ish(看小風+熱情看錯+反應慢+忘記放+貪烏魚子)": (seed) =>
    makeSmart({ seed, misread: 0.22, warmErr: 0.22, delay: 0.35, forgetRelease: 1, greedyRare: true }),
};

for (const [name, make] of Object.entries(strategies)) {
  let wins = 0, timeSum = 0, scoreSum = 0, eatSum = 0, drySum = 0, gotSum = 0;
  const reasons = {};
  for (let i = 0; i < N; i++) {
    const seed = 1000 + i * 17;
    const g = QM.createGame(seed);
    const policy = make(seed);
    let steps = 0;
    while (g.phase === "play" && steps < 100 * 60) {
      policy(g);
      QM.tick(g, DT);
      g.events.length = 0;
      steps++;
    }
    if (g.phase === "win") wins++;
    else reasons[g.loseReason || g.phase] = (reasons[g.loseReason || g.phase] || 0) + 1;
    timeSum += g.t;
    scoreSum += g.score;
    eatSum += g.eaten;
    drySum += g.dry;
    gotSum += g.gotCount;
  }
  console.log(
    `${name}: 勝率 ${(wins / N * 100).toFixed(1)}% (${wins}/${N}) 平均 ${(timeSum / N).toFixed(1)}s 平均分 ${Math.round(scoreSum / N)}` +
    ` 平均吃 ${ (eatSum / N).toFixed(1)} 種齊 ${(gotSum / N).toFixed(1)}/5 曬乾 ${(drySum / N).toFixed(0)}%` +
    (Object.keys(reasons).length ? ` 輸因 ${JSON.stringify(reasons)}` : "")
  );
}
