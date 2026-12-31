// D1 全表掃描修復回歸測試（2027-01-01，node:sqlite 真 SQL，不碰正式庫）：
//   node tools/test-d1-scan.mjs
// 證明三件事：
//  1. 冷啟動 ensure 不再跑回填 UPDATE（每冷 isolate 全表掃的元兇）
//  2. play 限流/去重查詢走 ip_hash 複合索引（SEARCH 不是 SCAN）
//  3. /api/stats 邊緣快取命中時零 D1 查詢（未快取一次約 18 條視窗掃描）
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' ' + extra : '')); };

// ---- 1. 原始碼守衛：回填 UPDATE 不准回來 ----
const root = new URL('..', import.meta.url).pathname;
const src = f => readFileSync(root + f, 'utf8');
check('no play_events backfill UPDATE', !/UPDATE play_events SET traffic_class/.test(src('functions/api/play.js') + src('functions/api/stats.js')));
check('no can_games backfill UPDATE', !/UPDATE can_games SET traffic_class/.test(src('functions/_lib/can-store.js')));
check('no ugc lazy backfill scan', !/content_hash IS NULL OR author_key IS NULL/.test(src('functions/_lib/ugc.js')));
check('no city claim seed INSERT...SELECT', !/INSERT INTO city_claim_ip_counts \(ip_hash, date, count\)\s*\n\s*SELECT/.test(src('functions/api/city.js')));
check('ip_hash index declared (play)', src('functions/api/play.js').includes('idx_play_ip_game_event ON play_events (ip_hash, game, event, created_at DESC)'));
check('ip_hash index declared (city)', src('functions/api/city.js').includes('idx_city_events_ip ON city_events (ip_hash, created_at DESC)'));

// ---- 2+3. 真 SQL：種子 20000 列，量查詢計畫與快取前後 D1 查詢數 ----
const sqlite = new DatabaseSync(':memory:');
let prepareCount = 0;
const sqlLog = [];
const db = {
  prepare(sql) {
    prepareCount++; sqlLog.push(sql);
    let args = [];
    const stmt = {
      bind(...a) { args = a; return stmt; },
      async run() { const r = sqlite.prepare(sql).run(...args); return { success: true, meta: { changes: Number(r.changes) } }; },
      async first() { return sqlite.prepare(sql).get(...args) ?? null; },
      async all() { return { results: sqlite.prepare(sql).all(...args) }; },
    };
    return stmt;
  },
};

// mock Cache API（prod 是 Cloudflare caches.default，per-colo）
const store = new Map();
globalThis.caches = {
  default: {
    async match(req) { const r = store.get(req.url); return r ? r.clone() : undefined; },
    async put(req, res) { store.set(req.url, res.clone()); },
  },
};

const { onRequestGet: statsGet } = await import('../functions/api/stats.js?d1scan=1');
const req = () => new Request('http://x/api/stats?days=30');
await statsGet({ request: req(), env: { DB: db } }); // 建表+索引（冷啟動）
check('cold ensure runs zero UPDATE statements',
  sqlLog.filter(s => /^\s*UPDATE/i.test(s)).length === 0,
  JSON.stringify(sqlLog.filter(s => /UPDATE/i.test(s))));

const now = Math.floor(Date.now() / 1000);
const ins = sqlite.prepare(
  `INSERT INTO play_events (game,event,ip_hash,utm_source,referrer_host,anon_hash,traffic_class,created_at)
   VALUES (?,?,?,?,?,?,?,?)`);
sqlite.exec('BEGIN');
for (let i = 0; i < 20000; i++) {
  ins.run('game-' + (i % 200), i % 3 ? 'card_viewed' : 'game_started',
    'ip' + (i % 500), i % 5 ? '' : 'threads', '', 'anon' + (i % 500),
    'external', now - (i % (29 * 86400)));
}
sqlite.exec('COMMIT');
sqlite.exec('ANALYZE');

// 限流查詢（ip+event+近一小時）與去重查詢（ip+game+event+近一小時）
for (const [name, sql, args] of [
  ['rate-limit query uses ip index',
    'SELECT COUNT(*) AS c FROM play_events WHERE ip_hash = ? AND event = ? AND created_at > ?',
    ['ip7', 'card_viewed', now - 3600]],
  ['dedup query uses ip index',
    'SELECT 1 FROM play_events WHERE ip_hash = ? AND game = ? AND event = ? AND created_at > ?',
    ['ip7', 'game-7', 'card_viewed', now - 3600]],
]) {
  const plan = sqlite.prepare('EXPLAIN QUERY PLAN ' + sql).all(...args)
    .map(r => r.detail).join(' | ');
  check(name, /SEARCH play_events USING (COVERING )?INDEX idx_play_ip_game_event/.test(plan), plan);
}

// stats 未快取 vs 快取命中：D1 prepare 數
store.clear();
prepareCount = 0;
const r1 = await statsGet({ request: req(), env: { DB: db } });
const coldQueries = prepareCount;
const body1 = await r1.json();
prepareCount = 0;
const r2 = await statsGet({ request: req(), env: { DB: db } });
const body2 = await r2.json();
check('stats cold call queries D1 (>10 aggregate scans)', coldQueries > 10, 'queries=' + coldQueries);
check('stats cache hit runs zero D1 queries', prepareCount === 0, 'queries=' + prepareCount);
check('cache hit header + identical body (generated_at preserved)',
  r2.headers.get('x-jumi-cache') === 'hit' && body2.generated_at === body1.generated_at &&
  body2.events === body1.events);
check('stats counts seeded window', body1.events === 20000, 'events=' + body1.events);
// 不同參數不吃錯快取
prepareCount = 0;
await statsGet({ request: new Request('http://x/api/stats?days=7'), env: { DB: db } });
check('different days param misses cache', prepareCount > 10, 'queries=' + prepareCount);

console.log(`\n${pass} PASS / ${fail} FAIL`);
console.log(`rows-read estimate per stats poll: cold ~${coldQueries} scans x window rows; cached 0`);
process.exit(fail ? 1 : 0);
