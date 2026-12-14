// 爆紅用量計數器 + 分級熔斷測試（mock D1，不碰正式庫）：node tools/test-usage.mjs
// 證明：50/70/90% 門檻真的觸發對應閘門、fail-open、批次 flush、UTC 換日歸零、
// play(70%)/scores(90%) 端點真的被擋、health 曝光狀態。
import {
  UsageCounter, levelFor, gatesFor, utcDay, hitUsage, aiAllowed, _resetUsageForTests,
} from '../functions/_lib/usage.js';
import { onRequestPost as playPost } from '../functions/api/play.js';
import { onRequestPost as scoresPost, onRequestGet as scoresGet } from '../functions/api/scores.js';
import { onRequestGet as healthGet } from '../functions/api/health.js';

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
  return {
    usage, playRows, scoreRows,
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...a) { args = a; return stmt; },
        async run() {
          if (sql.includes('INSERT INTO play_events')) playRows.push(args);
          if (sql.includes('INSERT INTO scores')) scoreRows.push(args);
          return { success: true };
        },
        async first() {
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
  url: 'https://x/api', headers: { get: () => '1.2.3.4' },
  json: async () => body,
});
const envFor = (db) => ({ DB: db, USAGE_DAILY_BUDGET: '1000' });

{ // 69.9%：play 照常寫
  _resetUsageForTests();
  const db = mockDb(698);
  const r = await playPost({ request: req({ game: 'hook', event: 'complete' }), env: envFor(db) });
  const j = await r.json();
  check('used~699 play 正常寫入（201, rows=1）', r.status === 201 && db.playRows.length === 1, JSON.stringify(j));
}
{ // 70%：play 停寫但回 ok
  _resetUsageForTests();
  const db = mockDb(699); // +1 hit = 700 = 70%
  const r = await playPost({ request: req({ game: 'hook', event: 'complete' }), env: envFor(db) });
  const j = await r.json();
  check('used=700 play 熔斷（200 degraded=usage_70, rows=0）',
    r.status === 200 && j.ok === true && j.degraded === 'usage_70' && db.playRows.length === 0, JSON.stringify(j));
}
{ // 89.9%：scores 照常收
  _resetUsageForTests();
  const db = mockDb(898);
  const r = await scoresPost({ request: req({ game: 'hook', name: '喵', score: 100 }), env: envFor(db) });
  check('used~899 scores 正常收分（201, rows=1）', r.status === 201 && db.scoreRows.length === 1, `status=${r.status}`);
}
{ // 90%：scores 唯讀，GET 照常
  _resetUsageForTests();
  const db = mockDb(899); // +1 = 900 = 90%
  const r = await scoresPost({ request: req({ game: 'hook', name: '喵', score: 100 }), env: envFor(db) });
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
    j.usage && j.usage.level === 70 && j.usage.budget === 1000 &&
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
  const r = await playPost({ request: req({ game: 'hook', event: 'complete' }), env: envFor(db) });
  check('usage 表壞掉 → play 照常寫入（fail-open, rows=1）',
    r.status === 201 && db.playRows.length === 1, `status=${r.status}`);
}

console.log(`\nusage 熔斷測試：${pass}/${pass + fail} PASS`);
process.exit(fail ? 1 : 0);
