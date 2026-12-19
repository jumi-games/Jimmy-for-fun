// 爆紅用量計數器 + 分級熔斷測試（mock D1，不碰正式庫）：node tools/test-usage.mjs
// 證明：50/70/90% 門檻真的觸發對應閘門、fail-open、批次 flush、UTC 換日歸零、
// play(70%)/scores(90%) 端點真的被擋、health 曝光狀態、
// can/agent-cat POST 只計數不擋（P0-8 尾巴）且 GET 不計。
import {
  UsageCounter, levelFor, gatesFor, utcDay, hitUsage, aiAllowed, _resetUsageForTests,
} from '../functions/_lib/usage.js';
import { onRequestPost as playPost } from '../functions/api/play.js';
import { hashIp } from '../functions/_lib/validate.js';
import { onRequestPost as scoresPost, onRequestGet as scoresGet } from '../functions/api/scores.js';
import { onRequestGet as healthGet } from '../functions/api/health.js';
import { onRequestPost as agentCatPost, onRequestGet as agentCatGet } from '../functions/api/agent-cat.js';
import { onRequestPost as canNewPost } from '../functions/api/can/new.js';
import { onRequestPost as canActAliasPost } from '../functions/api/can/act.js';
import { onRequestPost as canActPost } from '../functions/api/can/[id]/act.js';
import { onRequestGet as canBoardGet } from '../functions/api/can/leaderboard.js';
import { onRequestGet as canStatsGet } from '../functions/api/can/stats.js';

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => {
  if (cond) { pass++; console.log(`  PASS ${name}`); }
  else { fail++; console.log(`  FAIL ${name} ${extra}`); }
};

// ---------- 1. 純函數門檻 ----------
console.log('[1] levelFor/gatesFor 門檻邊界（budget=1000）');
check('499/1000 → level 0', levelFor(499, 1000) === 0);
check('500/1000 → level 50', levelFor(500, 1000) === 50);
check('699/1000 → level 50', levelFor(699, 1000) === 50);
check('700/1000 → level 70', levelFor(700, 1000) === 70);
check('899/1000 → level 70', levelFor(899, 1000) === 70);
check('900/1000 → level 90', levelFor(900, 1000) === 90);
check('1500/1000 → level 90（超額不溢出）', levelFor(1500, 1000) === 90);
check('budget=0/NaN → level 0（fail-open）', levelFor(999, 0) === 0 && levelFor(NaN, 1000) === 0);
check('level50 閘門：ai關 play開 score開',
  JSON.stringify(gatesFor(50)) === JSON.stringify({ ai: false, playWrite: true, scoreWrite: true }));
check('level70 閘門：ai關 play關 score開',
  JSON.stringify(gatesFor(70)) === JSON.stringify({ ai: false, playWrite: false, scoreWrite: true }));
check('level90 閘門：全關',
  JSON.stringify(gatesFor(90)) === JSON.stringify({ ai: false, playWrite: false, scoreWrite: false }));

// ---------- 2. 計數器跨門檻實跑 ----------
console.log('[2] UsageCounter 實跑跨 50/70/90%（budget=1000, flushEvery=50）');
{
  const data = new Map(); let addCalls = 0;
  const store = {
    async add(day, n) { addCalls++; const v = (data.get(day) || 0) + n; data.set(day, v); return v; },
    async get(day) { return data.get(day) || 0; },
  };
  const c = new UsageCounter({ store, budget: 1000, flushEvery: 50, refreshMs: 1e9 });
  let u = await c.hit(499);
  check('used=499 level=0 ai開', u.used === 499 && u.level === 0 && u.gates.ai === true, JSON.stringify(u));
  u = await c.hit(1);
  check('used=500 level=50 ai關 play仍開', u.level === 50 && !u.gates.ai && u.gates.playWrite, JSON.stringify(u));
  u = await c.hit(200);
  check('used=700 level=70 play關 score仍開', u.level === 70 && !u.gates.playWrite && u.gates.scoreWrite, JSON.stringify(u));
  u = await c.hit(200);
  check('used=900 level=90 score關', u.level === 90 && !u.gates.scoreWrite, JSON.stringify(u));
  check('store 總數=900（flush 沒漏）', [...data.values()][0] === 900);
  check(`批次 flush：900 次只寫 store ${addCalls} 次（<=20）`, addCalls <= 20);
}

// ---------- 3. fail-open ----------
console.log('[3] fail-open：store 全壞 / 無 DB 綁定都不擋玩家');
{
  const broken = {
    async add() { throw new Error('d1 down'); },
    async get() { throw new Error('d1 down'); },
  };
  const c = new UsageCounter({ store: broken, budget: 1000, flushEvery: 1, refreshMs: 0 });
  let threw = false, u;
  try { u = await c.hit(1); } catch { threw = true; }
  check('store throw → hit 不 throw、level 0 全開',
    !threw && u.level === 0 && u.gates.ai && u.gates.playWrite && u.gates.scoreWrite);
  _resetUsageForTests();
  u = await hitUsage({}); // 無 DB
  check('env 無 DB → level 0 全開', u.level === 0 && u.gates.scoreWrite);
  check('aiAllowed 無 DB → true', (await aiAllowed({})) === true);
}

// ---------- 4. UTC 換日歸零 ----------
console.log('[4] UTC 午夜換日（台北 08:00 重置，§8.8）');
{
  const data = new Map();
  const store = {
    async add(day, n) { const v = (data.get(day) || 0) + n; data.set(day, v); return v; },
    async get(day) { return data.get(day) || 0; },
  };
  let t = Date.parse('2026-12-15T23:59:00Z');
  const c = new UsageCounter({ store, budget: 1000, flushEvery: 1, refreshMs: 0, now: () => t });
  let u = await c.hit(950);
  check('12-15 used=950 level=90', u.day === '2026-12-15' && u.level === 90, JSON.stringify(u));
  t = Date.parse('2026-12-16T00:00:01Z');
  u = await c.hit(1);
  check('跨午夜 used=1 level=0 全開', u.day === '2026-12-16' && u.used === 1 && u.level === 0, JSON.stringify(u));
  check('utcDay 台北 07:59 仍屬前一 UTC 日', utcDay(Date.parse('2026-12-15T23:59:00Z')) === '2026-12-15');
}

// ---------- 5. 端點整合（mock D1） ----------
console.log('[5] 端點整合：play@70% 停寫、scores@90% 唯讀、health 曝光');
function mockDb(seedUsage) {
  const usage = new Map([[utcDay(Date.now()), seedUsage]]);
  const playRows = [], scoreRows = [];
  let ipHashSecret = null; // jumi_meta ip_hash_secret（2026-12-20 分表 HMAC）
  return {
    usage, playRows, scoreRows,
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...a) { args = a; return stmt; },
        async run() {
          if (sql.includes('INSERT OR IGNORE INTO jumi_meta')) ipHashSecret ??= args[0];
          if (sql.includes('INSERT INTO play_events')) playRows.push(args);
          if (sql.includes('INSERT INTO scores')) scoreRows.push(args);
          return { success: true };
        },
        async first() {
          if (sql.includes('FROM jumi_meta')) return ipHashSecret ? { v: ipHashSecret } : null;
          // 原子去重 INSERT ... WHERE NOT EXISTS ... RETURNING id（mock 無重複列）
          if (sql.includes('INSERT INTO play_events')) { playRows.push(args); return { id: playRows.length }; }
          if (sql.includes('INSERT INTO usage_daily')) {
            const v = (usage.get(args[0]) || 0) + args[1];
            usage.set(args[0], v);
            return { requests: v };
          }
          if (sql.includes('FROM usage_daily')) {
            return usage.has(args[0]) ? { requests: usage.get(args[0]) } : null;
          }
          if (sql.includes('COUNT(*)')) return { c: 0 };
          if (sql.trim() === 'SELECT 1') return { 1: 1 };
          return null;
        },
        async all() { return { results: [] }; },
      };
      return stmt;
    },
  };
}
const req = (body) => ({
  url: 'https://x/api',
  headers: { get: (h) => h === 'origin' ? 'https://jumi-games.pages.dev' : h === 'cf-connecting-ip' ? '1.2.3.4' : null },
  text: async () => JSON.stringify(body),
  json: async () => body,
});
const envFor = (db) => ({ DB: db, USAGE_DAILY_BUDGET: '1000', SESSION_SECRET: 'test-secret' });
// complete/scores 需 session token（2026-12-18 P0 防偽造）：簽一張 10 秒前的
const _b64 = (b) => Buffer.from(b).toString('base64url');
async function sessionToken(game, ip = '1.2.3.4') {
  const now = Math.floor(Date.now() / 1000);
  const payload = _b64(JSON.stringify({ g: game, ip: (await hashIp(ip)).slice(0, 16), iat: now - 10, exp: now + 7200, n: 'testnonce' }));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode('test-secret'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return payload + '.' + _b64(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)));
}
const TOK = await sessionToken('hook');

{ // 69.9%：play 照常寫
  _resetUsageForTests();
  const db = mockDb(698);
  const r = await playPost({ request: req({ game: 'hook', event: 'complete', session_token: TOK }), env: envFor(db) });
  const j = await r.json();
  check('used~699 play 正常寫入（201, rows=1）', r.status === 201 && db.playRows.length === 1, JSON.stringify(j));
}
{ // 70%：play 停寫但回 ok
  _resetUsageForTests();
  const db = mockDb(699); // +1 hit = 700 = 70%
  const r = await playPost({ request: req({ game: 'hook', event: 'complete', session_token: TOK }), env: envFor(db) });
  const j = await r.json();
  check('used=700 play 熔斷（200 degraded=usage_70, rows=0）',
    r.status === 200 && j.ok === true && j.degraded === 'usage_70' && db.playRows.length === 0, JSON.stringify(j));
}
{ // 89.9%：scores 照常收
  _resetUsageForTests();
  const db = mockDb(898);
  const r = await scoresPost({ request: req({ game: 'hook', name: '喵', score: 100, session_token: TOK }), env: envFor(db) });
  check('used~899 scores 正常收分（201, rows=1）', r.status === 201 && db.scoreRows.length === 1, `status=${r.status}`);
}
{ // 90%：scores 唯讀，GET 照常
  _resetUsageForTests();
  const db = mockDb(899); // +1 = 900 = 90%
  const r = await scoresPost({ request: req({ game: 'hook', name: '喵', score: 100, session_token: TOK }), env: envFor(db) });
  const j = await r.json();
  check('used=900 scores 熔斷（503 usage_90, rows=0）',
    r.status === 503 && j.error === 'usage_90' && db.scoreRows.length === 0, JSON.stringify(j));
  const g = await scoresGet({ request: { url: 'https://x/api/scores?game=hook' }, env: envFor(db) });
  check('used=900 scores GET 仍服務（唯讀不是全關）', g.status === 200, `status=${g.status}`);
}
{ // 50%：ai 閘門（api/ai.js 未接線，先證閘門函數）
  _resetUsageForTests();
  const db = mockDb(499); // +1 = 500 = 50%
  check('used=500 aiAllowed=false', (await aiAllowed(envFor(db))) === false);
  _resetUsageForTests();
  const db2 = mockDb(100);
  check('used~101 aiAllowed=true', (await aiAllowed(envFor(db2))) === true);
}
{ // health 曝光
  _resetUsageForTests();
  const db = mockDb(750);
  const r = await healthGet({ env: envFor(db) });
  const j = await r.json();
  check('health 回 usage level=70 gates 正確',
    j.usage && j.usage.level === 70 && j.usage.budget === undefined &&
    j.usage.gates.playWrite === false && j.usage.gates.scoreWrite === true,
    JSON.stringify(j.usage));
}
{ // D1 全壞時端點 fail-open：play 照寫（ensureTable 會 throw → 500 是既有行為；
  // 這裡只驗計數器不額外擋：usage 查詢壞掉不應變成 degraded）
  _resetUsageForTests();
  const db = mockDb(99999);
  const orig = db.prepare.bind(db);
  db.prepare = (sql) => {
    if (sql.includes('usage_daily')) throw new Error('usage table down');
    return orig(sql);
  };
  const r = await playPost({ request: req({ game: 'hook', event: 'complete', session_token: TOK }), env: envFor(db) });
  check('usage 表壞掉 → play 照常寫入（fail-open, rows=1）',
    r.status === 201 && db.playRows.length === 1, `status=${r.status}`);
}

// ---------- 6. can/agent-cat 計數（P0-8 尾巴）：POST 計 1、只計不擋、GET 不計 ----------
// 每個量測請求前 reset singleton，讓該次 hit 立即 flush 到 mock usage map 可斷言。
// seed=950/1000 = level 90：三閘門全關時遊戲 POST 仍須照常（非 AI 不套 50%，
// 也無遊戲寫入閘門）；若誤套任一閘門，這裡的 201 就會變 503。
console.log('[6] can/agent-cat：POST 計數+level90 不擋、GET 不計、usage 壞掉 fail-open');
const reqText = (body) => ({
  url: 'https://x/api', headers: { get: () => '1.2.3.4' },
  text: async () => JSON.stringify(body),
  json: async () => body,
});
const usedOf = (db) => db.usage.get(utcDay(Date.now()));

{ // agent-cat 開局：計 1 且 level 90 不擋
  _resetUsageForTests();
  const db = mockDb(950);
  const r = await agentCatPost({ request: req({ action: 'start', name: 'usage-cat' }), env: envFor(db) });
  check('agent-cat start@level90 仍開局（201）且 usage 950→951',
    r.status === 201 && usedOf(db) === 951, `status=${r.status} used=${usedOf(db)}`);
}
{ // agent-cat 動作：計 1（mock 補一列進行中 session 讓動作真的成功）
  _resetUsageForTests();
  const db = mockDb(950);
  const orig = db.prepare.bind(db);
  db.prepare = (sql) => {
    if (sql.includes('FROM agent_cat_sessions WHERE id = ?')) {
      const state = JSON.stringify({
        turn: 0, hunger: 50, mood: 50, noise: 10, energy: 70, cans: 2,
        score: 0, finished: false, ending: null, last_action: null, streak: 0, log: [],
      });
      const stmt = { bind: () => stmt, async first() {
        return { id: 's1', name: 'usage-cat', state, updated_at: Math.floor(Date.now() / 1000) };
      } };
      return stmt;
    }
    return orig(sql);
  };
  const r = await agentCatPost({ request: req({ action: 'rub', session_id: 's1' }), env: envFor(db) });
  const j = await r.json();
  check('agent-cat act@level90 仍推進（200, turn=1）且 usage 950→951',
    r.status === 200 && j.turn === 1 && usedOf(db) === 951,
    `status=${r.status} turn=${j.turn} used=${usedOf(db)}`);
}
{ // can 開局：計 1 且 level 90 不擋
  _resetUsageForTests();
  const db = mockDb(950);
  const r = await canNewPost({ request: reqText({ name: 'usage-cat' }), env: envFor(db) });
  check('can new@level90 仍開局（201）且 usage 950→951',
    r.status === 201 && usedOf(db) === 951, `status=${r.status} used=${usedOf(db)}`);
}
{ // can 兩個 act 入口各計 1（mock 無此局回 404，但 POST 已燒額度、計數照記）
  _resetUsageForTests();
  const db = mockDb(950);
  const r1 = await canActPost({ request: req({ action: 'move_east' }), params: { id: 'nope' }, env: envFor(db) });
  check('can [id]/act POST 計 1（404 無此局，usage 950→951）',
    r1.status === 404 && usedOf(db) === 951, `status=${r1.status} used=${usedOf(db)}`);
  _resetUsageForTests();
  const r2 = await canActAliasPost({ request: req({ game_id: 'nope', action: 'move_east' }), env: envFor(db) });
  check('can act 別名 POST 計 1（404 無此局，usage 951→952）',
    r2.status === 404 && usedOf(db) === 952, `status=${r2.status} used=${usedOf(db)}`);
}
{ // GET 讀取不計：agent-cat 說明/榜、can 榜、can stats 全打一輪 usage 不動
  _resetUsageForTests();
  const db = mockDb(950);
  const g1 = await agentCatGet({ request: { url: 'https://x/api/agent-cat' }, env: envFor(db) });
  const g2 = await canBoardGet({ request: { url: 'https://x/api/can/leaderboard' }, env: envFor(db) });
  const g3 = await canStatsGet({ env: envFor(db) });
  check('GET 三連（agent-cat/can榜/can stats）皆 200 且 usage 維持 950',
    g1.status === 200 && g2.status === 200 && g3.status === 200 && usedOf(db) === 950,
    `status=${g1.status}/${g2.status}/${g3.status} used=${usedOf(db)}`);
}
{ // usage 表壞掉：can/agent-cat 開局照常（fail-open，計數不能擋玩家）
  const brokenUsage = (db) => {
    const orig = db.prepare.bind(db);
    db.prepare = (sql) => {
      if (sql.includes('usage_daily')) throw new Error('usage table down');
      return orig(sql);
    };
    return db;
  };
  _resetUsageForTests();
  const r1 = await agentCatPost({
    request: req({ action: 'start', name: 'usage-cat' }), env: envFor(brokenUsage(mockDb(99999))),
  });
  check('usage 表壞掉 → agent-cat 照常開局（201）', r1.status === 201, `status=${r1.status}`);
  _resetUsageForTests();
  const r2 = await canNewPost({
    request: reqText({ name: 'usage-cat' }), env: envFor(brokenUsage(mockDb(99999))),
  });
  check('usage 表壞掉 → can 照常開局（201）', r2.status === 201, `status=${r2.status}`);
}

console.log(`\nusage 熔斷測試：${pass}/${pass + fail} PASS`);
process.exit(fail ? 1 : 0);
