// 每日挑戰 + 戰報卡測試：node tools/test-agent-cat-daily.mjs
import { applyAction, newDailyState, dailyOpening, nextRand, reportCard, cardSvg } from '../functions/api/agent-cat.js';

let pass = 0, fail = 0;
const ok = (cond, label) => { cond ? pass++ : fail++; console.log(`${cond ? 'PASS' : 'FAIL'} ${label}`); };

// 啟發式 bot：看狀態選招，避開連打同招
function botAction(s) {
  const cands = [];
  if (s.cans > 0 && s.hunger >= 45) cands.push('feed');
  if (s.noise >= 60) cands.push('nap', 'rub');
  if (s.energy <= 30 && s.hunger < 75) cands.push('nap');
  if (s.cans === 0) cands.push('forage');
  if (s.mood <= 45) cands.push('play', 'rub');
  cands.push('rub', 'forage', 'play', 'nap', 'feed');
  return cands.find(a => a !== s.last_action && (a !== 'feed' || s.cans > 0)) || 'rub';
}
function playDaily(date, choose = botAction) {
  const s = newDailyState(date);
  const seq = [];
  while (!s.finished) { const a = choose(s); seq.push(a); applyAction(s, a, () => nextRand(s)); }
  return { s, seq };
}

// 1. 同日固定開局
const o1 = dailyOpening('2026-12-14'), o2 = dailyOpening('2026-12-14');
ok(JSON.stringify(o1) === JSON.stringify(o2), '同日開局完全相同');
ok(o1.hunger >= 42 && o1.hunger <= 65 && o1.cans >= 1 && o1.cans <= 3, `開局數值在範圍內 ${JSON.stringify(o1)}`);

// 2. 同日同動作序列 → 同結果（可查核）
const fixed = ['forage', 'rub', 'play', 'nap', 'feed', 'meow'];
const runFixed = date => {
  const s = newDailyState(date);
  for (let i = 0; !s.finished && i < 30; i++) applyAction(s, fixed[i % fixed.length], () => nextRand(s));
  return s;
};
const a = runFixed('2026-12-14'), b = runFixed('2026-12-14');
ok(a.score === b.score && a.ending === b.ending && a.turn === b.turn
  && JSON.stringify(a.log) === JSON.stringify(b.log),
  `同日同序列同結果 score=${a.score} ending=${a.ending} turn=${a.turn}`);

// 3. 不同日期題目不同（抽 14 天至少 10 種開局）
const openings = new Set();
for (let d = 1; d <= 14; d++) openings.add(JSON.stringify(dailyOpening(`2026-12-${String(d).padStart(2, '0')}`)));
ok(openings.size >= 10, `14 天有 ${openings.size} 種開局`);

// 4. bot 跑 60 天：完賽率與分數分佈（評級門檻校準證據）
const scores = []; let survived = 0;
for (let d = 0; d < 60; d++) {
  const date = new Date(Date.UTC(2026, 11, 1 + d)).toISOString().slice(0, 10);
  const { s } = playDaily(date);
  scores.push(s.score); if (s.ending === 'survived') survived++;
}
scores.sort((x, y) => x - y);
console.log(`bot 60 天: survived ${survived}/60, score min=${scores[0]} median=${scores[30]} p90=${scores[54]} max=${scores[59]}`);
ok(survived >= 30, 'bot 多數天能撐滿（每日題可玩、不必死）');

// 5. 戰報卡資料 + SVG
const { s } = playDaily('2026-12-14');
const card = reportCard('test-session', 'evil<script>', s);
ok(card.score === s.score && card.death_cause && card.jumi_quote && card.share_text.includes(String(s.score)),
  `戰報卡含分數/死因/台詞: ${card.ending_title} ${card.score}分 ${card.grade}`);
ok(card.card_url.endsWith('?card=test-session') && card.share_text.includes('utm_campaign=agent-daily'),
  '戰報卡連結 + UTM');
const svg = cardSvg('evil<script>', s);
ok(svg.startsWith('<svg') && svg.includes('evil&lt;script&gt;') && !svg.includes('<script>'),
  'SVG 戰報卡產生且名字有跳脫');
ok(svg.includes(String(s.score)) && svg.includes('焗米戰報'), 'SVG 含分數與標題');

console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
