// 《霧眼找罐頭》daily 同種子/group/分榜 本機測試 (node:sqlite 模擬 D1, 真 SQL 真 handler)
// 跑法: node tools/test-can-daily.mjs
import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert';
import { createGame, publicState, taipeiToday } from '../functions/_lib/can-game.js';
import { cleanName } from '../functions/_lib/can-store.js';
import { onRequestPost as newGame } from '../functions/api/can/new.js';
import { onRequestPost as actGame } from '../functions/api/can/[id]/act.js';
import { onRequestGet as getBoard } from '../functions/api/can/leaderboard.js';

// --- D1 shim over node:sqlite ---
const raw = new DatabaseSync(':memory:');
// 先建「舊版」schema (無 mode/group/date 欄位) 驗證遷移不弄壞舊資料
raw.prepare(`CREATE TABLE can_games (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, seed TEXT NOT NULL, seed_hash TEXT NOT NULL,
  state TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0, finished INTEGER NOT NULL DEFAULT 0,
  ip_hash TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
)`).run();
const oldState = createGame('old-seed'); oldState.finished = true; oldState.score = 123; oldState.cans_found = 1;
raw.prepare(`INSERT INTO can_games VALUES ('old-1','old-timer','old-seed','h',?,123,1,'x',1,1)`)
  .run(JSON.stringify(oldState));

const db = {
  prepare(sql) {
    const stmt = raw.prepare(sql);
    const wrap = args => ({
      async run() { const r = stmt.run(...args); return { meta: { changes: Number(r.changes) } }; },
      async first() { return stmt.get(...args) ?? null; },
      async all() { return { results: stmt.all(...args) }; },
    });
    return { ...wrap([]), bind: (...args) => wrap(args) };
  },
};
const env = { DB: db };
const req = (body, ip = '1.2.3.4') => new Request('https://x/api/can/new', {
  method: 'POST', headers: { 'cf-connecting-ip': ip, 'content-type': 'application/json' },
  body: JSON.stringify(body),
});
const act = async (id, action, ip = '1.2.3.4') => {
  const r = await actGame({ request: req({ action }, ip), params: { id }, env });
  return { status: r.status, body: await r.json() };
};
const finishByWaiting = async (id, ip) => {
  let out;
  for (let i = 0; i < 45; i++) { out = await act(id, 'wait', ip); if (out.body.finished) break; }
  assert.equal(out.body.finished, true, 'game should finish');
  return out.body;
};
let passed = 0;
const ok = (name, cond) => { assert.ok(cond, name); passed++; console.log(`  PASS ${name}`); };

// 1. free 模式相容 + 舊資料還在全域榜
let r = await newGame({ request: req({ name: 'free-cat' }), env });
let free = await r.json();
ok('free 開局 201 mode=free', r.status === 201 && free.mode === 'free');
const freeEnd = await finishByWaiting(free.game_id);
ok('free 完賽立刻 reveal', !!freeEnd.reveal?.seed);
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))]
  .map(b => b.toString(16).padStart(2, '0')).join('');
ok('free reveal sha256(seed)==seed_hash', await sha(freeEnd.reveal.seed) === free.seed_hash);
r = await newGame({ request: req({ name: 'x', seed: 'can-cup-2026-12-17' }), env });
ok('free 自帶 seed 被拒 400', r.status === 400 && (await r.json()).error === 'seed_not_accepted');

// 2. daily 同種子: 不同人/不同組, seed_hash 相同、開局盤面線索相同
const d1 = await (await newGame({ request: req({ name: 'agent-a', mode: 'daily', group: 'llm-agent' }, '10.0.0.1'), env })).json();
const d2 = await (await newGame({ request: req({ name: 'bot-b', mode: 'daily', group: 'script-bot' }, '10.0.0.2'), env })).json();
ok('daily seed_hash 全員相同', d1.seed_hash === d2.seed_hash && d1.seed_hash.length === 64);
ok('daily 開局 visible/scent 相同', JSON.stringify(d1.visible_cells) === JSON.stringify(d2.visible_cells)
  && JSON.stringify(d1.scent) === JSON.stringify(d2.scent));
ok('daily meta: label/日期/attempt', d1.seed_label === `can-cup-${taipeiToday()}`
  && d1.date_taipei === taipeiToday() && d1.attempt === 1 && d1.attempts_left_today === 2);
ok('daily 開局不洩真 seed', !JSON.stringify(d1).includes('"seed":'));

// 3. 驗證錯誤
for (const [body, err] of [
  [{ name: 'x', mode: 'daily' }, 'group_required'],
  [{ name: 'x', mode: 'daily', group: 'alien' }, 'bad_group'],
  [{ name: 'x', mode: 'daily', group: 'human', seed: 'can-cup-2026-12-17' }, 'seed_not_accepted'],
  [{ name: 'x', mode: 'weekly', group: 'human' }, 'bad_mode'],
]) {
  const rr = await newGame({ request: req(body, '10.0.0.9'), env });
  ok(`daily 拒絕 ${err}`, rr.status === 400 && (await rr.json()).error === err);
}
// 帶正確當日 label 可接受 (公布文規格相容)
const dLabel = await newGame({ request: req(
  { name: 'label-cat', mode: 'daily', group: 'human', seed: `can-cup-${taipeiToday()}` }, '10.0.0.3'), env });
ok('daily 帶當日 seed_label 接受', dLabel.status === 201);

// 4. 未完賽續玩不燒次數: 續玩鍵 = name+group+日期, 不綁 IP
// (2026-12-15 修: 外部 agent 出口 IP 輪換, 綁 IP 續玩永遠對不上、重打燒次數)
const resume = await (await newGame({ request: req({ name: 'agent-a', mode: 'daily', group: 'llm-agent' }, '10.0.0.1'), env })).json();
ok('daily 未完賽續玩同 game_id', resume.game_id === d1.game_id && resume.resumed === true && resume.attempt === 1);
const otherIp = await (await newGame({ request: req({ name: 'agent-a', mode: 'daily', group: 'llm-agent' }, '10.9.9.9'), env })).json();
ok('daily 換 IP 同名同組仍續玩不燒 (attempt=1)', otherIp.game_id === d1.game_id
  && otherIp.resumed === true && otherIp.attempt === 1 && otherIp.attempts_left_today === 2);

// 5. daily 完賽當日不 reveal; 分榜分組
const d1End = await finishByWaiting(d1.game_id, '10.0.0.1');
ok('daily 完賽 reveal_pending 無真 seed', !d1End.reveal && !!d1End.reveal_pending);
ok('daily 完賽回同組分榜', Array.isArray(d1End.leaderboard)
  && d1End.leaderboard.every(x => x.group === 'llm-agent'));
await finishByWaiting(d2.game_id, '10.0.0.2');
const boardReq = qs => getBoard({ request: new Request(`https://x/api/can/leaderboard${qs}`), env });
let board = await (await boardReq('?mode=daily&date=today&group=script-bot')).json();
ok('分榜 script-bot 只有 bot-b', board.leaderboard.length === 1 && board.leaderboard[0].name === 'bot-b');
ok('分榜附 seed_hash 且當日不揭露 seed', board.daily_seed.seed_hash === d1.seed_hash && !board.daily_seed.seed);
board = await (await boardReq('')).json();
ok('全域榜相容 (含舊資料 old-timer)', board.leaderboard.some(x => x.name === 'old-timer'));
const badBoard = await boardReq('?mode=daily&group=alien');
ok('分榜壞 group 400', badBoard.status === 400);

// 6. 每名每日 3 局上限
for (let i = 1; i <= 3; i++) {
  const g = await (await newGame({ request: req({ name: 'cap-cat', mode: 'daily', group: 'human' }, '10.0.1.1'), env })).json();
  assert.equal(g.attempt, i);
  await finishByWaiting(g.game_id, '10.0.1.1');
}
const cap4 = await newGame({ request: req({ name: 'cap-cat', mode: 'daily', group: 'human' }, '10.0.1.1'), env });
ok('daily 第 4 局 429 daily_attempts_used', cap4.status === 429
  && (await cap4.json()).error === 'daily_attempts_used');
board = await (await boardReq('?mode=daily&date=today&group=human')).json();
const capRow = board.leaderboard.find(x => x.name === 'cap-cat');
ok('分榜 cap-cat counted=3 finished=3', capRow.counted_games === 3 && capRow.finished_games === 3);

// 7. 同 IP 每日 12 局上限 (換名刷局)
let ipStatus = 0;
for (let i = 0; i < 14; i++) {
  const rr = await newGame({ request: req({ name: `rot-${i}`, mode: 'daily', group: 'script-bot' }, '10.0.2.2'), env });
  ipStatus = rr.status;
  if (rr.status === 429) { ok(`同 IP 第 ${i + 1} 局起 429`, (await rr.json()).error === 'daily_ip_limit'); break; }
}
ok('同 IP 上限有觸發', ipStatus === 429);

// 8. 翻日後 reveal (publicState 注入日期) + 過去日期分榜揭露真 seed
const s = createGame('past-seed');
s.finished = true; s.meta = { mode: 'daily', group: 'human', date_taipei: '2026-12-17', seed_label: 'can-cup-2026-12-17', attempt: 1 };
ok('當日 publicState 不 reveal', !publicState(s, 'g', 'n', 'h', null, { today_taipei: '2026-12-17' }).reveal);
ok('翻日後 publicState reveal', publicState(s, 'g', 'n', 'h', null, { today_taipei: '2026-12-18' }).reveal.seed === 'past-seed');
raw.prepare(`INSERT INTO can_daily VALUES ('2020-01-01','past-seed',?,1)`).run(await sha('past-seed'));
board = await (await boardReq('?mode=daily&date=2020-01-01')).json();
ok('過去日期分榜揭露 seed 可驗證', board.daily_seed.seed === 'past-seed'
  && await sha(board.daily_seed.seed) === board.daily_seed.seed_hash);

// 9. 引擎確定性 (同種子同盤的根基)
const b1 = createGame('same'), b2 = createGame('same');
ok('createGame 同 seed 同盤面', JSON.stringify(b1.cans) === JSON.stringify(b2.cans)
  && JSON.stringify(b1.dogs) === JSON.stringify(b2.dogs));

// 10. 對抗驗收修復 (2026-12-15 壩壩+睜睜): 平行競態/翻日晚完成/分榜洪水/嚴格輸入
const post2 = async (body, ip) => {
  const rr = await newGame({ request: req(body, ip), env });
  return { status: rr.status, body: await rr.json() };
};
// 10a 平行同名同組 10 開 (全不同 IP): 只開 1 局, 其餘續玩同一局 (原子 INSERT,
// 防探盤挑局 + 換 IP 燒次數)。attempt 上限的平行證明在 11 節 (2 完賽+平行搶第 3 局)。
const race = await Promise.all(Array.from({ length: 10 }, (_, i) =>
  post2({ name: 'race-cat', mode: 'daily', group: 'llm-agent' }, `10.9.0.${i + 1}`)));
ok('平行同名10開(不同IP)只開1局其餘續玩', new Set(race.map(x => x.body.game_id)).size === 1
  && race.filter(x => x.status === 201).length === 1
  && race.filter(x => x.body.resumed === true).length === 9
  && race.every(x => x.body.attempt === 1));
// 10b 平行同 IP 換名 20 開只准 12
const raceIp = await Promise.all(Array.from({ length: 20 }, (_, i) =>
  post2({ name: `race-ip-${i}`, mode: 'daily', group: 'script-bot' }, '10.9.1.1')));
ok('平行同IP換名20開只准12', raceIp.filter(x => x.status === 201).length === 12);
// 10c 平行同名同 IP 續玩只開 1 局
const raceResume = await Promise.all(Array.from({ length: 5 }, () =>
  post2({ name: 'race-resume', mode: 'daily', group: 'human' }, '10.9.2.1')));
ok('平行同名同IP只開1局', new Set(raceResume.map(x => x.body.game_id)).size === 1);
// 10d 翻日後完成不計入昨日榜 (seed 已揭露=開卷考), 當日完成照計
const todayStr = taipeiToday();
const t0 = Math.floor(Date.parse(todayStr + 'T00:00:00+08:00') / 1000);
const ydayStr = new Date((t0 - 86400 + 8 * 3600) * 1000).toISOString().slice(0, 10);
const insFin = (id, name, group, date, score, finAt) => {
  const st = createGame('x-' + id); st.finished = true; st.score = score; st.step = 20;
  st.meta = { mode: 'daily', group, date_taipei: date, seed_label: `can-cup-${date}`, attempt: 1 };
  raw.prepare(`INSERT INTO can_games (id,name,seed,seed_hash,state,score,finished,ip_hash,created_at,updated_at,mode,group_name,date_taipei,finished_at)
    VALUES (?,?, 'sd','h',?,?,1,'ip',?,?, 'daily',?,?,?)`)
    .run(id, name, JSON.stringify(st), score, finAt - 10, finAt, group, date, finAt);
};
insFin('late-1', 'late-cat', 'human', ydayStr, 999, t0 + 3600);
insFin('ontime-1', 'ontime-cat', 'human', ydayStr, 100, t0 - 3600);
board = await (await boardReq(`?mode=daily&date=${ydayStr}&group=human`)).json();
ok('翻日後完成999不入昨日榜/當日完成照計',
  !board.leaderboard.some(x => x.name === 'late-cat')
  && board.leaderboard.some(x => x.name === 'ontime-cat' && x.score === 100));
const expState = createGame('exp'); expState.meta = { mode: 'daily', group: 'human', date_taipei: ydayStr, seed_label: 'x', attempt: 1 };
ok('未完賽翻日標 board_expired', publicState(expState, 'g', 'n', 'h').board_expired === true);
// 10e 分榜 >1000 局洪水: 晚到高分仍上榜 (window function, 無 LIMIT 1000 截斷)
const noon = t0 + 12 * 3600;
for (let i = 0; i < 1005; i++) insFin(`flood-${i}`, `flood-${i}`, 'jumi-internal', todayStr, 1, noon + i);
insFin('flood-late', 'late-legit', 'jumi-internal', todayStr, 500, noon + 2000);
board = await (await boardReq('?mode=daily&date=today&group=jumi-internal')).json();
ok('分榜1005局洪水後晚到高分仍第一', board.leaderboard[0].name === 'late-legit'
  && board.leaderboard[0].score === 500);
// 10f 嚴格輸入: mode 假值/壞 JSON/非物件 body 400, 空 body 相容 free
ok('mode=null 400 bad_mode', (await post2({ name: 'fz', mode: null }, '10.9.3.1')).status === 400);
const rawReq = body => new Request('https://x/api/can/new', { method: 'POST',
  headers: { 'cf-connecting-ip': '10.9.3.2', 'content-type': 'application/json' }, body });
ok('壞JSON 400 invalid_json',
  (await newGame({ request: rawReq('{oops'), env })).status === 400);
ok('array body 400 invalid_body',
  (await newGame({ request: rawReq('[{"mode":"daily"}]'), env })).status === 400);
const emptyBody = await newGame({ request: rawReq(''), env });
ok('空body相容 free 201', emptyBody.status === 201 && (await emptyBody.json()).mode === 'free');
// 10g name 邊界: emoji 不切半/zero-width 同名合併/物件名匿名
const emojiName = cleanName('a'.repeat(23) + '🐱🐱');
ok('cleanName emoji截斷無lone surrogate', [...emojiName].length === 24 && emojiName.endsWith('🐱'));
// 10i daily 長名不截斷撞名 (2026-12-15 罐頭盃實打: 29字名被截24, 尾巴不同也續到同一局)
const longA = await post2({ name: 'jumi-internal-cup1747-1zcdoga', mode: 'daily', group: 'jumi-internal' }, '10.9.5.1');
const longB = await post2({ name: 'jumi-internal-cup1747-1zcdogb', mode: 'daily', group: 'jumi-internal' }, '10.9.5.1');
ok('daily 超24字名 400 name_too_long 不撞名續局',
  longA.status === 400 && longA.body.error === 'name_too_long' && longB.status === 400);
const exact24 = await post2({ name: 'x'.repeat(24), mode: 'daily', group: 'jumi-internal' }, '10.9.5.2');
ok('daily 剛好24字名可開局', exact24.status === 201);
ok('cleanName zero-width同名合併/物件匿名',
  cleanName('agent\u200b') === 'agent' && cleanName({}) === 'anonymous-agent');
// 10h 不存在日期 400; group-only 查詢 free/daily 分列不混
ok('分榜 2026-02-30 400', (await boardReq('?mode=daily&date=2026-02-30')).status === 400);
const mixFree = await post2({ name: 'mix-cat', group: 'human' }, '10.9.4.1');
await finishByWaiting(mixFree.body.game_id, '10.9.4.1');
const mixDaily = await post2({ name: 'mix-cat', mode: 'daily', group: 'human' }, '10.9.4.1');
await finishByWaiting(mixDaily.body.game_id, '10.9.4.1');
board = await (await boardReq('?group=human')).json();
const mixRows = board.leaderboard.filter(x => x.name === 'mix-cat');
ok('group-only free/daily分列', mixRows.length === 2
  && mixRows.some(x => x.mode === 'free') && mixRows.some(x => x.mode === 'daily'));

// 11. 續玩鐵壁 property test (2026-12-15 壩壩): 外部 agent 怎麼亂打都燒不掉
// 自己次數、也作不了弊。bug 本體: 未完賽重打 new 燒 attempt (IP 輪換對不上續玩鍵)。
const rowCount = (name, group) => raw.prepare(
  `SELECT COUNT(*) AS c FROM can_games WHERE mode='daily' AND date_taipei=? AND group_name=? AND name=?`
).get(taipeiToday(), group, name).c;
// 11a property: 任意多次、任意 IP 重打 new, 未完賽永遠同一局、attempt 不動、DB 不多列
for (let trial = 0; trial < 3; trial++) {
  const name = `prop-cat-${trial}`;
  const first = await post2({ name, mode: 'daily', group: 'llm-agent' }, `10.11.${trial}.1`);
  assert.equal(first.status, 201);
  let allSame = true;
  for (let i = 0; i < 6; i++) {
    const again = await post2({ name, mode: 'daily', group: 'llm-agent' },
      `10.11.${trial}.${10 + i * 37 % 200}`); // 亂跳 IP 模擬 proxy 池
    allSame &&= again.status === 200 && again.body.resumed === true
      && again.body.game_id === first.body.game_id && again.body.attempt === 1
      && again.body.attempts_left_today === 2 && !('seed' in again.body);
  }
  ok(`property 續玩不燒 trial${trial}: 6 次亂IP重打同局 attempt=1 DB=1列`,
    allSame && rowCount(name, 'llm-agent') === 1);
}
// 11b 完賽後再 new 才開新局燒次數; 新局未完賽重打又續玩
const propEnd = await finishByWaiting(
  (await post2({ name: 'prop-cat-0', mode: 'daily', group: 'llm-agent' }, '10.11.9.1')).body.game_id, '10.11.9.1');
ok('property 續玩局可完賽', propEnd.finished === true);
const second = await post2({ name: 'prop-cat-0', mode: 'daily', group: 'llm-agent' }, '10.11.9.2');
ok('完賽後 new 開新局 attempt=2', second.status === 201 && second.body.attempt === 2
  && !second.body.resumed && rowCount('prop-cat-0', 'llm-agent') === 2);
const secondAgain = await post2({ name: 'prop-cat-0', mode: 'daily', group: 'llm-agent' }, '10.11.9.3');
ok('第2局未完賽重打續玩不燒', secondAgain.body.game_id === second.body.game_id
  && secondAgain.body.resumed === true && secondAgain.body.attempt === 2);
// 11c 隔離: 不同 group 同名、不同 name 同組都不互串 (各開各的 attempt=1)
const isoGroup = await post2({ name: 'prop-cat-1', mode: 'daily', group: 'script-bot' }, '10.11.10.1');
ok('不同group同名不互串', isoGroup.status === 201 && isoGroup.body.attempt === 1
  && rowCount('prop-cat-1', 'script-bot') === 1 && rowCount('prop-cat-1', 'llm-agent') === 1);
const isoName = await post2({ name: 'prop-cat-other', mode: 'daily', group: 'llm-agent' }, '10.11.10.2');
ok('不同name同組不互串', isoName.status === 201 && isoName.body.attempt === 1
  && isoName.body.game_id !== isoGroup.body.game_id);
// 11d 作弊面不放寬: 有未完賽局也不能靠壞 group/缺 group/自帶 seed 繞過或探盤
ok('亂填group 400 (有未完賽局也一樣)',
  (await post2({ name: 'prop-cat-1', mode: 'daily', group: 'bogus' }, '10.11.11.1')).status === 400);
ok('缺group 400 (有未完賽局也一樣)',
  (await post2({ name: 'prop-cat-1', mode: 'daily' }, '10.11.11.2')).status === 400);
const seedTry = await post2(
  { name: 'prop-cat-1', mode: 'daily', group: 'llm-agent', seed: 'can-cup-2026-12-17' }, '10.11.11.3');
ok('自帶seed 400 不給續玩捷徑', seedTry.status === 400 && seedTry.body.error === 'seed_not_accepted'
  && rowCount('prop-cat-1', 'llm-agent') === 1);
// 11e 上限邊界: 2 完賽 + 第 3 局未完賽 -> 重打續玩不 429; 完賽後第 4 局 429
await finishByWaiting(second.body.game_id, '10.11.9.2');
const third = await post2({ name: 'prop-cat-0', mode: 'daily', group: 'llm-agent' }, '10.11.9.4');
ok('第3局 attempt=3 attempts_left=0', third.status === 201 && third.body.attempt === 3
  && third.body.attempts_left_today === 0);
const thirdAgain = await post2({ name: 'prop-cat-0', mode: 'daily', group: 'llm-agent' }, '10.11.9.5');
ok('第3局未完賽重打續玩不429', thirdAgain.status === 200 && thirdAgain.body.resumed === true
  && thirdAgain.body.game_id === third.body.game_id && thirdAgain.body.attempts_left_today === 0);
await finishByWaiting(third.body.game_id, '10.11.9.4');
const fourth = await post2({ name: 'prop-cat-0', mode: 'daily', group: 'llm-agent' }, '10.11.9.6');
ok('3局完賽後第4局429', fourth.status === 429 && fourth.body.error === 'daily_attempts_used'
  && rowCount('prop-cat-0', 'llm-agent') === 3);
// 11f 平行搶最後名額: 已完賽 2 局, 平行 10 開 (不同 IP) 只准 1 局 attempt=3, 其餘續玩
for (let i = 0; i < 2; i++) {
  const g = await post2({ name: 'prop-race', mode: 'daily', group: 'human' }, `10.11.12.${i + 1}`);
  await finishByWaiting(g.body.game_id, `10.11.12.${i + 1}`);
}
const raceLast = await Promise.all(Array.from({ length: 10 }, (_, i) =>
  post2({ name: 'prop-race', mode: 'daily', group: 'human' }, `10.11.13.${i + 1}`)));
ok('平行搶第3局只開1局其餘續玩 attempt全=3',
  new Set(raceLast.map(x => x.body.game_id)).size === 1
  && raceLast.filter(x => x.status === 201).length === 1
  && raceLast.every(x => x.body.attempt === 3)
  && rowCount('prop-race', 'human') === 3);

console.log(`\ntest-can-daily: ${passed} passed, 0 failed`);
