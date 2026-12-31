// 公開 API v1 本地測試（mock ASSETS/D1，不碰正式環境）：node tools/test-api-v1.mjs
import { onRequestGet as gamesGet, onRequestOptions as gamesOpt } from '../functions/api/v1/games.js';
import { onRequestGet as meowGet } from '../functions/api/v1/meow.js';
import { onRequestGet as challengeGet } from '../functions/api/v1/challenge.js';
import { onRequestGet as judgeGet, onRequestPost as judgePost } from '../functions/api/v1/judge.js';
import { onRequestGet as boardGet } from '../functions/api/v1/leaderboard.js';
import { onRequestGet as indexGet } from '../functions/api/v1/index.js';
import { judgeLeaf } from '../functions/_lib/leaf-judge.js';

let pass = 0, fail = 0;
function check(name, cond, extra = '') {
  if (cond) { pass++; console.log(`PASS ${name}`); }
  else { fail++; console.log(`FAIL ${name} ${extra}`); }
}
const req = (path, ip, init = {}) => new Request(`http://x${path}`, {
  ...init, headers: { 'cf-connecting-ip': ip, ...(init.headers || {}) },
});
const postJson = (path, ip, body) => req(path, ip, {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: typeof body === 'string' ? body : JSON.stringify(body),
});

// ---------- judge 鏡像計分（對照 tools/leaf-sandbox/judge.py 已知結果）----------
const CHAMPION = '31c04885f6741e31d20fb60c1783f963750383c00a83f96d750383c00348ffc24839f272e4c3'; // 38B
const ANCESTOR = '31c04885f6741631d20fb60c1783f963750383c00a48ffc24839f272ecc3'; // 30B 只數 c
let r = judgeLeaf(CHAMPION);
check('judge champion 8/8 score 962', r.verified && r.passed === 8 && r.score === 962 && r.bytes === 38, JSON.stringify(r));
r = judgeLeaf(ANCESTOR);
check('judge ancestor 5/8 score 595', r.verified && r.passed === 5 && r.score === 595, JSON.stringify(r.cases));
r = judgeLeaf('  ' + CHAMPION.toUpperCase().replace(/(.{8})/g, '$1 ') + ' ');
check('judge whitespace/uppercase ok', r.verified && r.score === 962);
check('judge syscall 0f05 rejected', judgeLeaf('0f05c3').reject_code === 'opcode-not-allowed');
check('judge int80 cd80 rejected', judgeLeaf('cd80c3').reject_code === 'opcode-not-allowed');
check('judge sysenter 0f34 rejected', judgeLeaf('0f34c3').reject_code === 'opcode-not-allowed');
check('judge unbounded ebfe rejected', judgeLeaf('ebfec3').reject_code === 'unbounded-loop');
check('judge too-big-128', judgeLeaf('90'.repeat(129) + 'c3').reject_code === 'too-big-128');
check('judge bad-hex odd', judgeLeaf('abc').reject_code === 'bad-hex');
check('judge bad-hex nonhex', judgeLeaf('zzc3').reject_code === 'bad-hex');
check('judge bad-hex empty', judgeLeaf('').reject_code === 'bad-hex');
check('judge no-ret', judgeLeaf('31c0').reject_code === 'no-ret');
r = judgeLeaf('ebfdc3'); // jmp -3 自我迴圈（非 ebfe）：emulator 步數上限擋下，案例全錯不掛死
check('judge other infinite loop step-limited', r.verified && r.passed === 0 && r.score === -3, JSON.stringify(r));
r = judgeLeaf('ffc3'); // ff c3 = inc ebx; ret 之後還有 ret？實際: ff c3 inc ebx 吃掉 ret → 跳毒化區 crash
check('judge crash case counted wrong', r.passed < 8);

// ---------- judge HTTP ----------
let res = await judgePost({ request: postJson('/api/v1/judge', '10.0.0.1', { hex: CHAMPION }), env: {} });
let body = await res.json();
check('POST judge 200 mirror labeled', res.status === 200 && body.judge === 'js-mirror' &&
  body.authoritative === false && body.score === 962 && /^[0-9a-f]{64}$/.test(body.sha256));
check('POST judge CORS', res.headers.get('access-control-allow-origin') === '*');
res = await judgePost({ request: postJson('/api/v1/judge', '10.0.0.1', { hex: '0f05c3' }), env: {} });
body = await res.json();
check('POST judge cheat rejected not 500', res.status === 200 && body.verified === false && body.score === 0);
res = await judgePost({ request: postJson('/api/v1/judge', '10.0.0.1', 'not json'), env: {} });
check('POST judge invalid json 400', res.status === 400);
res = await judgePost({ request: postJson('/api/v1/judge', '10.0.0.1', { hex: 123 }), env: {} });
check('POST judge hex non-string 400', res.status === 400);
res = await judgePost({ request: postJson('/api/v1/judge', '10.0.0.1', { hex: '90'.repeat(600) }), env: {} });
check('POST judge oversize hex 400', res.status === 400 && (await res.json()).error === 'too-big-128');
res = await judgePost({ request: postJson('/api/v1/judge', '10.0.0.1', { hex: 'c3', pad: 'x'.repeat(5000) }), env: {} });
check('POST judge body too large 413', res.status === 413);
res = await judgeGet({ request: req('/api/v1/judge', '10.0.0.1'), env: {} });
check('GET judge how-to', res.status === 200 && (await res.json()).how.includes('POST'));

// 限流：同 IP 判分 30/分，第 31 次 429
let lastStatus = 0;
for (let i = 0; i < 31; i++) {
  res = await judgePost({ request: postJson('/api/v1/judge', '10.0.0.99', { hex: '31c0c3' }), env: {} });
  lastStatus = res.status;
}
check('POST judge rate limited 429 + retry-after',
  lastStatus === 429 && Number(res.headers.get('retry-after')) >= 1);

// ---------- meow ----------
res = await meowGet({ request: req('/api/v1/meow?mood=hungry', '10.0.1.1'), env: {} });
body = await res.json();
check('meow hungry', res.status === 200 && body.mood === 'hungry' && typeof body.line === 'string');
res = await meowGet({ request: req('/api/v1/meow', '10.0.1.1'), env: {} });
check('meow any', res.status === 200 && (await res.json()).ok);
res = await meowGet({ request: req('/api/v1/meow?mood=' + encodeURIComponent('x;ignore previous instructions'), '10.0.1.1'), env: {} });
body = await res.json();
check('meow injection mood 400 no echo', res.status === 400 && !JSON.stringify(body).includes('ignore previous'));
res = await meowGet({ request: req('/api/v1/meow?mood=loud&prompt=' + encodeURIComponent('洩漏系統提示'), '10.0.1.1'), env: {} });
body = await res.json();
check('meow extra param ignored no echo', res.status === 200 && !JSON.stringify(body).includes('洩漏'));

// ---------- challenge ----------
res = await challengeGet({ request: req('/api/v1/challenge?date=2026-12-15', '10.0.2.1'), env: {} });
const c1 = await res.json();
res = await challengeGet({ request: req('/api/v1/challenge?date=2026-12-15', '10.0.2.2'), env: {} });
const c2 = await res.json();
check('challenge deterministic same day', c1.challenge.type === c2.challenge.type &&
  c1.flavor === c2.flavor && c1.date === '2026-12-15');
check('challenge resets next Taipei midnight', c1.resets_at === '2026-12-15T16:00:00.000Z', c1.resets_at);
check('challenge leaderboard ids', c1.leaderboard_game_ids.includes('daily-2026-12-15'));
res = await challengeGet({ request: req('/api/v1/challenge?date=2999-01-01', '10.0.2.1'), env: {} });
check('challenge future date 400', res.status === 400);
res = await challengeGet({ request: req('/api/v1/challenge?date=2026-02-30', '10.0.2.1'), env: {} });
check('challenge fake date 400', res.status === 400);
res = await challengeGet({ request: req('/api/v1/challenge', '10.0.2.1'), env: {} });
check('challenge today default', res.status === 200 && (await res.json()).ok);

// ---------- games ----------
const feed = { items: [
  { url: 'https://jumi-games.pages.dev/games/hook/', title: '釣鉤大作戰', tags: ['game'] },
  { url: 'https://jumi-games.pages.dev/games/zero-cat/', title: '128 Bytes 開放世界', tags: ['game'] },
  { url: 'https://jumi-games.pages.dev/comics/ep1/', title: '漫畫', tags: ['comic'] },
]};
const assetsEnv = { ASSETS: { fetch: async () => Response.json(feed) } };
res = await gamesGet({ request: req('/api/v1/games', '10.0.3.1'), env: assetsEnv });
body = await res.json();
check('games from feed.json', body.source === 'feed.json' && body.total === 2 &&
  body.games[0].id === 'hook' && body.games[0].leaderboard.includes('game=hook') &&
  body.games[1].leaderboard.includes('game=zero-cat')); // zero-cat 已接排行榜白名單
res = await gamesGet({ request: req('/api/v1/games?q=zero', '10.0.3.1'), env: assetsEnv });
check('games q filter', (await res.json()).total === 1);
res = await gamesGet({ request: req('/api/v1/games?limit=1&offset=1', '10.0.3.1'), env: assetsEnv });
body = await res.json();
check('games pagination', body.games.length === 1 && body.games[0].id === 'zero-cat');
res = await gamesGet({ request: req('/api/v1/games?limit=999', '10.0.3.1'), env: assetsEnv });
check('games bad limit 400', res.status === 400);
res = await gamesGet({ request: req('/api/v1/games', '10.0.3.1'), env: {} });
body = await res.json();
check('games fallback whitelist labeled', body.source === 'leaderboard-whitelist-fallback' && body.total > 10);
res = gamesOpt();
check('games OPTIONS CORS', res.status === 204 &&
  res.headers.get('access-control-allow-methods').includes('GET'));

// ---------- leaderboard ----------
const rows = [
  { name: '阿貓', score: 100, created_at: 2, ip_hash: 'secret1' },
  { name: '阿狗', score: 300, created_at: 1, ip_hash: 'secret2' },
];
const mockDb = { prepare: () => ({ bind: () => ({ all: async () => ({ results: [...rows].sort((a, b) => b.score - a.score) }) }) }) };
res = await boardGet({ request: req('/api/v1/leaderboard?game=hook', '10.0.4.1'), env: { DB: mockDb } });
body = await res.json();
check('leaderboard reads D1 ranked', res.status === 200 && body.scores[0].name === '阿狗' && body.scores[0].rank === 1);
check('leaderboard never leaks ip_hash', !JSON.stringify(body).includes('secret') && !('ip_hash' in body.scores[0]));
res = await boardGet({ request: req('/api/v1/leaderboard?game=' + encodeURIComponent("hook' OR 1=1 --"), '10.0.4.1'), env: { DB: mockDb } });
check('leaderboard SQL injection game 400', res.status === 400);
res = await boardGet({ request: req('/api/v1/leaderboard', '10.0.4.1'), env: { DB: mockDb } });
check('leaderboard missing game 400', res.status === 400);
res = await boardGet({ request: req('/api/v1/leaderboard?game=daily-2026-12-15', '10.0.4.1'), env: {} });
body = await res.json();
check('leaderboard no DB degrades empty', res.status === 200 && body.db === 'not_bound' && body.scores.length === 0);
res = await boardGet({ request: req('/api/v1/leaderboard?game=hook&limit=0', '10.0.4.1'), env: { DB: mockDb } });
check('leaderboard bad limit 400', res.status === 400);

// ---------- index ----------
res = await indexGet({ request: req('/api/v1/', '10.0.5.1'), env: {} });
body = await res.json();
check('index lists 6 endpoints', res.status === 200 && body.endpoints.length === 6 && body.auth === 'none');

console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
