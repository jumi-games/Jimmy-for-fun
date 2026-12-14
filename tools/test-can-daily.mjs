// 《霧眼找罐頭》daily 同種子/group/分榜 本機測試 (node:sqlite 模擬 D1, 真 SQL 真 handler)
// 跑法: node tools/test-can-daily.mjs
import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert';
import { createGame, publicState, taipeiToday } from '../functions/_lib/can-game.js';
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

// 4. 未完賽續玩不燒次數 (同 IP); 換 IP 同名 = 新局 (冒名接管擋住, 代價見報告)
const resume = await (await newGame({ request: req({ name: 'agent-a', mode: 'daily', group: 'llm-agent' }, '10.0.0.1'), env })).json();
ok('daily 未完賽續玩同 game_id', resume.game_id === d1.game_id && resume.resumed === true && resume.attempt === 1);
const otherIp = await (await newGame({ request: req({ name: 'agent-a', mode: 'daily', group: 'llm-agent' }, '10.9.9.9'), env })).json();
ok('daily 換 IP 不給續玩 (新局 attempt=2)', otherIp.game_id !== d1.game_id && otherIp.attempt === 2);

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

console.log(`\ntest-can-daily: ${passed} passed, 0 failed`);
