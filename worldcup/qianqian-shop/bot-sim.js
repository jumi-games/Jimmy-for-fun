/* Bot 模擬：直接抽 index.html 的 <script id="logic"> 純邏輯來跑，
   保證模擬的規則跟玩家玩到的完全同一份，不會兩邊漂移。
   跑法：node bot-sim.js [每策略局數，預設 20000] */
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const logic = html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const m = { exports: {} };
new Function('module', 'exports', logic)(m, m.exports);
const { QUOTA, REP_START, makeRound, resolve, legalActions, score, markupChance, applyBoss } = m.exports;

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* 策略簽名：(state, customer, index, remainingAfterThis, rng) -> action */
const strategies = {
  // 永遠照單全收，額度不夠才少蹭：不做分配決策的基準線
  greedyFull: (s, c) => {
    const L = legalActions(s, c);
    return L.includes('full') ? 'full' : L.includes('discount') ? 'discount' : 'refuse';
  },
  // 永遠少蹭一點：省額度、拿滿食物與口碑，但蹭收入低
  discountAll: (s, c) => legalActions(s, c).includes('discount') ? 'discount' : 'refuse',
  // 臉色不差就加價：賭成功率
  markupHappy: (s, c) => {
    const L = legalActions(s, c);
    if (L.includes('markup') && markupChance(c) >= 0.55) return 'markup';
    if (L.includes('full')) return 'full';
    return L.includes('discount') ? 'discount' : 'refuse';
  },
  // 無腦永遠加價：檢查加價是不是退化必勝策略
  markupAlways: (s, c) => {
    const L = legalActions(s, c);
    return L.includes('markup') ? 'markup' : L.includes('discount') ? 'discount' : 'refuse';
  },
  // 只做一件事：送走奧客，其餘全收
  refuseAokerFull: (s, c) => {
    if (c.type === 'aoker') return 'refuse';
    const L = legalActions(s, c);
    return L.includes('full') ? 'full' : L.includes('discount') ? 'discount' : 'refuse';
  },
  // 財務部平衡策略：奧客送走；食物多付蹭少就少蹭省額度；
  // 眼睛發亮的豪客才加價；全收前先留額度給後面的客人（機會成本）
  balanced: (s, c, i, left) => {
    const L = legalActions(s, c);
    if (c.type === 'aoker') return 'refuse';
    // 打烊大客：口碑養到發亮就加價賭 17 蹭，普通就全收，皺眉少蹭保底
    if (c.type === 'boss') {
      if (L.includes('markup') && markupChance(c) >= 0.8) return 'markup';
      if (L.includes('full') && markupChance(c) >= 0.55) return 'full';
      return L.includes('discount') ? 'discount' : 'refuse';
    }
    // 大客要留 6 額度：最後一位之前，預留額度以 6 為底
    const reserve = Math.max(left * 2.2, left >= 1 ? 6 : 0);
    const density = (c.pay * 10 + c.food * 7) / c.cost;
    if (L.includes('markup') && markupChance(c) >= 0.8 && c.pay >= 7) return 'markup';
    if (c.food >= 4 && c.pay <= 5 && L.includes('discount')) return 'discount';
    if (L.includes('full') && (s.quota - c.cost >= reserve || density >= 26 || left === 0)) return 'full';
    if (L.includes('discount') && density >= 18) return 'discount';
    if (left === 0 && L.includes('markup')) return 'markup';
    return L.includes('discount') && s.quota > reserve ? 'discount' : 'refuse';
  },
  // 亂按：下限基準，決策應該要明顯贏過它
  random: (s, c, i, left, rng) => {
    const L = legalActions(s, c);
    return L[Math.floor(rng() * L.length)];
  },
};

const N = parseInt(process.argv[2] || '20000', 10);
for (const [name, strat] of Object.entries(strategies)) {
  const rng = mulberry32(12345); // 同種子：每策略面對同一批客人，公平比較
  let tot = 0, pay = 0, food = 0, rep = 0, leftQ = 0;
  const scores = [];
  for (let g = 0; g < N; g++) {
    const s = { quota: QUOTA, pay: 0, food: 0, rep: REP_START };
    makeRound(rng).forEach((c, i) => {
      applyBoss(c, s.rep); // 大客臉色由進門時的口碑決定，與 UI 同一條規則
      const r = resolve(s, c, strat(s, c, i, 9 - i, rng), rng);
      s.quota -= r.cost; s.pay += r.pay; s.food += r.food; s.rep += r.rep;
      if (s.quota < 0) throw new Error('quota went negative');
    });
    const sc = score(s);
    scores.push(sc); tot += sc; pay += s.pay; food += s.food; rep += s.rep; leftQ += s.quota;
  }
  scores.sort((a, b) => a - b);
  const pct = p => scores[Math.floor(p * N)];
  console.log(
    `${name.padEnd(16)} avg=${(tot / N).toFixed(1)} p10=${pct(.1)} p50=${pct(.5)} p90=${pct(.9)} ` +
    `pay=${(pay / N).toFixed(1)} food=${(food / N).toFixed(1)} rep=${(rep / N).toFixed(1)} quotaLeft=${(leftQ / N).toFixed(1)}`
  );
}
// 不變量檢查：每輪 10 位、至少 1 位奧客
const rng = mulberry32(999);
let aokerRounds = 0;
for (let g = 0; g < 5000; g++) {
  const cs = makeRound(rng);
  if (cs.length !== 10) throw new Error('round length != 10');
  if (cs.some(c => c.type === 'aoker')) aokerRounds++;
}
console.log(`rounds with >=1 aoker: ${aokerRounds}/5000`);
