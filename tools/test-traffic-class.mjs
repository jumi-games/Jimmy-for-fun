// 流量分類回歸測試（2026-12-19 TRAFFIC-AUDIT 三項修復，node:sqlite 真 SQL）：
//   node tools/test-traffic-class.mjs
// 證明：eval/自測/自家 referrer 不進 external；can 舊列 unknown/eval/internal
// 回填不假裝 external；漏斗 cohort 同 anon 才算轉換；bySource×byEvent 交叉表。
import { DatabaseSync } from 'node:sqlite';
import { classifyPlayTraffic, classifyCanTraffic, isEvalName, isOwnHost } from '../functions/_lib/traffic-class.js';
import { onRequestPost as playPost, onRequestGet as playGet } from '../functions/api/play.js';
import { onRequestPost as canNew } from '../functions/api/can/new.js';
import { ensureCanTables, canStats } from '../functions/_lib/can-store.js';

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' ' + extra : '')); };

const raw = new DatabaseSync(':memory:');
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
const env = { DB: db, SESSION_SECRET: 'test-secret' };

// ---- 純分類規則 ----
check('own host exact', isOwnHost('jumi-saas.pages.dev'));
check('own host subdomain', isOwnHost('x.jumi-games.pages.dev'));
check('other pages.dev not own', !isOwnHost('someone.pages.dev'));
check('play own referrer -> internal', classifyPlayTraffic({ referrerHost: 'jumi-saas.pages.dev' }) === 'internal');
check('play own utm -> internal', classifyPlayTraffic({ utmSource: 'jumi-saas' }) === 'internal');
check('play cookie -> internal', classifyPlayTraffic({ internalCookie: true }) === 'internal');
check('play bot ua wins over internal', classifyPlayTraffic({ isBotUa: true, internalFlag: true }) === 'bot');
check('play plain -> external', classifyPlayTraffic({ referrerHost: 'www.threads.net', utmSource: 'threads' }) === 'external');
check('eval name agnes-eval-3', isEvalName('agnes-eval-3'));
check('eval name probe', isEvalName('agnes-reveal-probe'));
check('retrieval-cat not eval', !isEvalName('retrieval-cat'));
check('can declared external cannot override eval name',
  classifyCanTraffic({ name: 'agnes-eval', declared: 'external' }) === 'eval');
check('can declared eval self-excludes', classifyCanTraffic({ name: 'real-cat', declared: 'eval' }) === 'eval');
check('can jumi-internal group -> internal', classifyCanTraffic({ group: 'jumi-internal', name: 'x' }) === 'internal');
check('can plain -> external', classifyCanTraffic({ group: 'human', name: 'agnes-flash' }) === 'external');

// ---- can 舊列回填（legacy schema 無 traffic_class）----
raw.prepare(`CREATE TABLE can_games (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, seed TEXT NOT NULL, seed_hash TEXT NOT NULL,
  state TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0, finished INTEGER NOT NULL DEFAULT 0,
  ip_hash TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL,
  mode TEXT NOT NULL DEFAULT 'free', group_name TEXT NOT NULL DEFAULT '',
  date_taipei TEXT NOT NULL DEFAULT '', finished_at INTEGER NOT NULL DEFAULT 0)`).run();
const now = Math.floor(Date.now() / 1000);
const legacy = [
  ['old-eval', 'agnes-eval-7', 'ipEval', 'free', ''],
  ['old-probe', 'agnes-reveal-probe', 'ipEval', 'free', ''],
  ['old-internal', 'boss-cat', 'ipSelf', 'daily', 'jumi-internal'],
  ['old-unknown', 'mystery-cat', 'ipOld', 'free', ''],
  ['old-retrieval', 'retrieval-cat', 'ipOld2', 'free', ''],
];
for (const [id, name, ip, mode, group] of legacy) {
  raw.prepare(`INSERT INTO can_games (id,name,seed,seed_hash,state,score,finished,ip_hash,created_at,updated_at,mode,group_name)
               VALUES (?,?, 's','h','{}',0,1,?,?,?,?,?)`).run(id, name, ip, now - 86400, now - 86400, mode, group);
}
await ensureCanTables(db);
const cls = id => raw.prepare('SELECT traffic_class FROM can_games WHERE id=?').get(id).traffic_class;
// 2027-01-01 D1 用量修復：回填 UPDATE 已刪（每冷 isolate 全表掃）。
// 正式庫舊列在 2026-12-19 回填上線後早已補完；本地 legacy 種子
// 模擬「從未回填」的最壞情況，期望是維持 unknown、不假裝 external，
// 且 ensure 不再掃表改列。新局分類（下方）不受影響。
check('legacy rows stay unknown after backfill removal (no full-scan UPDATE)',
  cls('old-eval') === 'unknown' && cls('old-probe') === 'unknown' &&
  cls('old-internal') === 'unknown' && cls('old-unknown') === 'unknown' &&
  cls('old-retrieval') === 'unknown');

// ---- can 新局分類 ----
const canReq = (body, ip, headers = {}) => new Request('https://x/api/can/new', {
  method: 'POST', headers: { 'cf-connecting-ip': ip, 'content-type': 'application/json', ...headers },
  body: JSON.stringify(body),
});
check('can free external 201', (await canNew({ request: canReq({ name: 'real-player' }, '9.9.9.1'), env })).status === 201);
check('can free eval-name 201', (await canNew({ request: canReq({ name: 'agnes-eval-99', traffic_class: 'external' }, '9.9.9.2'), env })).status === 201);
check('can free internal flag 201', (await canNew({ request: canReq({ name: 'selftest', internal: true }, '9.9.9.3'), env })).status === 201);
check('can free cookie internal 201', (await canNew({ request: canReq({ name: 'cookie-cat' }, '9.9.9.4', { cookie: 'jumi_internal=1' }), env })).status === 201);
check('can daily human 201', (await canNew({ request: canReq({ name: 'daily-human', mode: 'daily', group: 'human' }, '9.9.9.5'), env })).status === 201);
const byName = n => raw.prepare('SELECT traffic_class FROM can_games WHERE name=?').get(n)?.traffic_class;
check('new external written', byName('real-player') === 'external' && byName('daily-human') === 'external');
check('new eval written despite declared external', byName('agnes-eval-99') === 'eval');
check('new internal flag written', byName('selftest') === 'internal');
check('new cookie internal written', byName('cookie-cat') === 'internal');

const cs = await canStats(db);
const tc = Object.fromEntries(cs.byTrafficClass.map(r => [r.traffic_class, r]));
check('can stats byTrafficClass external=2 only', tc.external?.games === 2, JSON.stringify(cs.byTrafficClass));
check('can stats eval/internal/unknown separate',
  tc.eval?.games === 1 && tc.internal?.games === 2 && tc.unknown?.games === 5,
  JSON.stringify(cs.byTrafficClass));
check('unique_ip_hashes present + unique_players deprecated alias',
  cs.unique_ip_hashes === cs.unique_players && /deprecated|use unique_ip_hashes/.test(cs.unique_players_deprecated));
check('can stats byGroup present', Array.isArray(cs.byGroup) && cs.byGroup.some(g => g.group === 'human'));
check('recent carries traffic_class', cs.recent.every(r => 'traffic_class' in r));

// ---- play 分類（真 handler）----
const playReq = (body, ip, headers = {}) => new Request('https://x/api/play', {
  method: 'POST', headers: { 'cf-connecting-ip': ip, 'content-type': 'application/json', 'user-agent': 'Mozilla/5.0', ...headers },
  body: JSON.stringify(body),
});
await playPost({ request: playReq({ game: 'hook', event: 'game_started', anon_id: 'anon-ext-1', utm_source: 'threads', referrer_host: 'www.threads.net' }, '8.8.8.1'), env });
await playPost({ request: playReq({ game: 'hook', event: 'game_started', anon_id: 'anon-self-1', referrer_host: 'jumi-saas.pages.dev' }, '8.8.8.2'), env });
await playPost({ request: playReq({ game: 'hook', event: 'game_started', anon_id: 'anon-self-2' }, '8.8.8.3', { cookie: 'jumi_internal=1' }), env });
await playPost({ request: playReq({ game: 'hook', event: 'game_started', anon_id: 'anon-bot-1', webdriver: true }, '8.8.8.4'), env });
const playRows = raw.prepare('SELECT traffic_class, referrer_host FROM play_events ORDER BY id').all();
check('play external/internal-referrer/internal-cookie/bot split',
  JSON.stringify(playRows.map(r => r.traffic_class)) === JSON.stringify(['external', 'internal', 'internal', 'bot']),
  JSON.stringify(playRows));

// ---- cohort 漏斗（種子：同 anon started→stay30→complete；另一 anon 只 started；
//      第三 anon 只有 stay30 無 started 不進分母；無 anon started 計缺口）----
const ins = raw.prepare(`INSERT INTO play_events (game,event,ip_hash,utm_source,referrer_host,anon_hash,traffic_class,created_at)
                         VALUES (?,?,?,?,?,?,?,?)`);
const seed = [
  ['hook', 'game_started', 'ipA', 'threads', 'www.threads.net', 'anonA', 'external', now - 500],
  ['hook', 'stay30', 'ipA', 'threads', 'www.threads.net', 'anonA', 'external', now - 460],
  ['hook', 'complete', 'ipA', 'threads', 'www.threads.net', 'anonA', 'external', now - 400],
  ['hook', 'game_started', 'ipB', 'github', 'github.com', 'anonB', 'external', now - 500],
  ['hook', 'stay30', 'ipC', '', '', 'anonC', 'external', now - 500],
  ['hook', 'game_started', 'ipD', '', '', '', 'external', now - 500],
  // internal 同 anon 全程完成：external cohort 不准被灌
  ['hook', 'game_started', 'ipS', '', 'jumi-saas.pages.dev', 'anonS', 'internal', now - 500],
  ['hook', 'stay30', 'ipS', '', 'jumi-saas.pages.dev', 'anonS', 'internal', now - 460],
  ['hook', 'complete', 'ipS', '', 'jumi-saas.pages.dev', 'anonS', 'internal', now - 400],
];
seed.forEach(r => ins.run(...r));
const res = await playGet({ request: new Request('https://x/api/play?days=7'), env });
check('play GET 200', res.status === 200);
const d = await res.json();
// external cohort: anon-ext-1(POST) + anonA + anonB started = 3；stay30/complete 只 anonA
check('cohort started_anons=3 (internal excluded)', d.cohort.started_anons === 3, JSON.stringify(d.cohort));
check('cohort stay30=1 complete=1 stay30_complete=1',
  d.cohort.stay30_anons === 1 && d.cohort.complete_anons === 1 && d.cohort.stay30_complete_anons === 1);
check('cohort basis anon_cohort + no-anon gap counted',
  d.cohort.basis === 'anon_cohort' && d.cohort.started_events_without_anon === 1);
check('scope note forbids event-count conversion',
  d.scope.cohort === false && d.scope.note.includes('不得算轉換率'));
const cross = d.bySourceEvent.find(r => r.utm_source === 'threads' && r.event === 'complete');
check('bySourceEvent threads×complete=1', !!cross && cross.events === 1, JSON.stringify(d.bySourceEvent));
check('bySourceEvent external scope only (no jumi-saas rows)',
  d.bySourceEvent.every(r => r.referrer_host !== 'jumi-saas.pages.dev'));
check('external block excludes internal complete', d.external.complete === 1, JSON.stringify(d.external));

// ---- play 舊列回填：誤判 external 的自家 referrer 列改 internal ----
// fresh import（query string 繞 module cache）讓 ensureTable 重跑回填
ins.run('hook', 'card_viewed', 'ipLegacy', '', 'jumi-saas.pages.dev', 'anonLegacy', 'external', now - 300);
ins.run('hook', 'card_viewed', 'ipLegacy2', 'threads', 'www.threads.net', 'anonLegacy2', 'external', now - 300);
const fresh = await import('../functions/api/play.js?backfill=1');
await fresh.onRequestGet({ request: new Request('https://x/api/play?days=7'), env });
const legacyCls = anon => raw.prepare('SELECT traffic_class FROM play_events WHERE anon_hash=?').get(anon).traffic_class;
// 回填 UPDATE 已刪（D1 全表掃修復）：正式庫誤判列 2026-12-19 後早已修正，
// ensure 不再掃表；本地新塞的 legacy 列維持原分類，新寫入分類照常（上方已驗）。
check('legacy rows untouched after backfill removal (no full-scan UPDATE)',
  legacyCls('anonLegacy') === 'external' && legacyCls('anonLegacy2') === 'external');

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
