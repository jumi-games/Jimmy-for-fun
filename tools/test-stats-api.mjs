// /api/stats 本地邏輯測試（node:sqlite 真跑 SQL，不碰正式庫）：
//   node tools/test-stats-api.mjs
import { DatabaseSync } from 'node:sqlite';
import { onRequestGet } from '../functions/api/stats.js';

const sqlite = new DatabaseSync(':memory:');
// D1 介面薄包裝：prepare().bind().first()/all()/run()
const db = {
  prepare(sql) {
    let args = [];
    const stmt = {
      bind(...a) { args = a; return stmt; },
      async run() { sqlite.prepare(sql).run(...args); return { success: true }; },
      async first() { return sqlite.prepare(sql).get(...args) ?? null; },
      async all() { return { results: sqlite.prepare(sql).all(...args) }; },
    };
    return stmt;
  },
};

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' ' + extra : '')); };

check('no DB -> 503', (await onRequestGet({ request: new Request('http://x/api/stats'), env: {} })).status === 503);

// 先打一次讓 ensureTable 建表，再塞種子資料
await onRequestGet({ request: new Request('http://x/api/stats'), env: { DB: db } });
const now = Math.floor(Date.now() / 1000);
const ins = sqlite.prepare(
  'INSERT INTO play_events (game,event,ip_hash,utm_source,utm_medium,utm_campaign,referrer_host,traffic_class,anon_hash,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)');
const seed = [
  // 近 1 小時內：threads 來源玩 hook 完成
  ['hook', 'card_viewed', 'ipA', 'threads', 'social', 'launch', 'www.threads.net', 'external', 'anonA', now - 600],
  ['hook', 'game_started', 'ipA', 'threads', 'social', 'launch', 'www.threads.net', 'external', 'anonA', now - 590],
  ['hook', 'complete', 'ipA', 'threads', 'social', 'launch', 'www.threads.net', 'external', 'anonA', now - 300],
  // 2 小時前：direct 玩 dont-press 沒完成
  ['dont-press', 'game_started', 'ipB', '', '', '', '', 'external', 'anonB', now - 7200],
  // 1 天前：回訪者
  ['hook', 'visitor_returned', 'ipA', '', '', '', '', 'external', 'anonA', now - 86400],
  // 40 天前：超出 30 天視窗，不該被算進來（recent 也不該排前面）
  ['hook', 'game_started', 'ipOld', 'old', '', 'old', '', 'external', 'anonOld', now - 40 * 86400],
];
seed.forEach(r => ins.run(...r));

const res = await onRequestGet({ request: new Request('http://x/api/stats?days=7'), env: { DB: db } });
check('GET -> 200', res.status === 200);
check('cache max-age=600 (edge cache TTL, D1 rows-read fix)', (res.headers.get('cache-control') || '').includes('max-age=600'));
const d = await res.json();
check('events in window = 5 (40d excluded)', d.events === 5, 'got ' + d.events);
check('ips = 2', d.ips === 2, 'got ' + d.ips);
check('pulse events_1h = 3', d.events_1h === 3, 'got ' + d.events_1h);
check('byGame hook first with complete=1', d.byGame[0].game === 'hook' && d.byGame[0].complete === 1 && d.byGame[0].game_started === 1);
const threads = d.bySource.find(s => s.utm_source === 'threads');
check('bySource threads/launch split', !!threads && threads.utm_campaign === 'launch' && threads.events === 3 && threads.complete === 1);
check('bySource carries utm_medium/referrer', !!threads && threads.utm_medium === 'social' && threads.referrer_host === 'www.threads.net');
check('external block present', !!d.external && d.external.events === 5 && d.external.complete === 1, JSON.stringify(d.external));
check('byTraffic external=5', (d.byTraffic || []).some(t => t.traffic_class === 'external' && t.events === 5), JSON.stringify(d.byTraffic));
check('bySource direct bucket present', d.bySource.some(s => s.utm_source === ''));
check('returning 1/2 known anons', d.returning.returned_anons === 1 && d.returning.known_anons === 2,
  JSON.stringify(d.returning));
check('hourly buckets within 24h only', d.hourly.length >= 2 && d.hourly.every(h => h.bucket >= now - 25 * 3600));
check('daily sums to window events', d.daily.reduce((a, r) => a + r.events, 0) === 5);
check('recent newest first, hour bucket only (no exact timestamp: low-traffic re-identification)',
  d.recent[0].event === 'complete' && d.recent[0].bucket_hour === Math.floor((now - 300) / 3600) * 3600 &&
  d.recent.every(r => !('created_at' in r) && !('utm_campaign' in r) && r.bucket_hour % 3600 === 0));
check('scope defaults external, cohort=false event_counts',
  d.scope.traffic === 'external' && d.scope.cohort === false && d.scope.basis === 'event_counts');
check('all_traffic reconciles with byTraffic',
  d.all_traffic.events === d.byTraffic.reduce((a, t) => a + t.events, 0));
check('no last_event_at exact timestamp', !('last_event_at' in d) && d.last_event_hour % 3600 === 0);
check('truncation flags present, not truncated on small data',
  d.truncation.by_game_truncated === false && d.truncation.by_game_limit === 30);
check('data_quality gaps empty initially', Array.isArray(d.data_quality.gaps) && d.data_quality.gap_dropped_min === 0);
check('recent leaks no hashes', d.recent.every(r => !('ip_hash' in r) && !('anon_hash' in r)));
check('recent capped at 30', d.recent.length <= 30);

// bot/internal 列不進 bySource/external（自測不灌外部漏斗）
ins.run('hook', 'complete', 'ipBot', 'threads', 'social', 'launch', 'www.threads.net', 'bot', 'anonBot', now - 200);
ins.run('hook', 'complete', 'ipSelf', 'threads', 'social', 'launch', 'www.threads.net', 'internal', 'anonSelf', now - 100);
const d2 = await (await onRequestGet({ request: new Request('http://x/api/stats?days=7'), env: { DB: db } })).json();
const threads2 = d2.bySource.find(s2 => s2.utm_source === 'threads');
check('bot/internal excluded from bySource', !!threads2 && threads2.events === 3 && threads2.complete === 1);
check('bot/internal excluded from external', d2.external.events === 5 && d2.external.complete === 1);
check('default scope excludes bot/internal from totals/byEvent/byGame/recent',
  d2.events === 5 && d2.byEvent.find(e => e.event === 'complete').events === 1 &&
  d2.byGame.find(g => g.game === 'hook').complete === 1 &&
  d2.recent.every(r => r.bucket_hour <= Math.floor((now - 300) / 3600) * 3600) &&
  d2.all_traffic.events === 7, JSON.stringify({ events: d2.events, all: d2.all_traffic }));
check('byTraffic separates bot/internal',
  d2.byTraffic.some(t => t.traffic_class === 'bot' && t.events === 1) &&
  d2.byTraffic.some(t => t.traffic_class === 'internal' && t.events === 1),
  JSON.stringify(d2.byTraffic));

// days 夾制：days=999 -> 30（40 天前那筆仍排除），days=abc -> 7
const d30 = await (await onRequestGet({ request: new Request('http://x/api/stats?days=999'), env: { DB: db } })).json();
check('days clamped to 30 (external scope, 40d row still out)', d30.days === 30 && d30.events === 5 && d30.all_traffic.events === 7);
const dBad = await (await onRequestGet({ request: new Request('http://x/api/stats?days=abc'), env: { DB: db } })).json();
check('days invalid -> 7', dBad.days === 7);


// traffic=all 明確切換才看全流量；非法口徑 400 不默默當 external
const dAll = await (await onRequestGet({ request: new Request('http://x/api/stats?days=7&traffic=all'), env: { DB: db } })).json();
check('traffic=all sees bot/internal', dAll.scope.traffic === 'all' && dAll.events === 7);
check('invalid traffic -> 400',
  (await onRequestGet({ request: new Request('http://x/api/stats?traffic=everyone'), env: { DB: db } })).status === 400);
// byFactory：投稿卡獨立撈得到（byGame 以 game_started 排序會截掉）
ins.run('factory-abc', 'card_viewed', 'ipC', '', '', '', '', 'external', 'anonC', now - 120);
ins.run('factory-abc', 'card_clicked', 'ipC', '', '', '', '', 'external', 'anonC', now - 110);
ins.run('ugc-42', 'game_started', 'ipC', '', '', '', '', 'external', 'anonC', now - 100);
const dF = await (await onRequestGet({ request: new Request('http://x/api/stats?days=7'), env: { DB: db } })).json();
check('byFactory carries factory/ugc rows',
  dF.byFactory.some(g => g.game === 'factory-abc' && g.card_clicked === 1) &&
  dF.byFactory.some(g => g.game === 'ugc-42' && g.game_started === 1), JSON.stringify(dF.byFactory));
// 缺口標記：play_gaps 有列時 data_quality 明標下限
sqlite.prepare('INSERT INTO play_gaps (bucket_hour, reason, dropped) VALUES (?,?,?)')
  .run(Math.floor(now / 3600) * 3600, 'usage_70', 17);
const dG = await (await onRequestGet({ request: new Request('http://x/api/stats?days=7'), env: { DB: db } })).json();
check('gap marker surfaced with dropped lower bound',
  dG.data_quality.gaps.length === 1 && dG.data_quality.gap_dropped_min === 17 &&
  dG.data_quality.note.includes('下限'), JSON.stringify(dG.data_quality));
// unknown 歷史列不混算 external 預設口徑
ins.run('hook', 'game_started', 'ipOld2', '', '', '', '', 'unknown', '', now - 90);
const dU = await (await onRequestGet({ request: new Request('http://x/api/stats?days=7'), env: { DB: db } })).json();
check('unknown history excluded from default scope but in byTraffic/all_traffic',
  dU.events === dG.events && dU.byTraffic.some(t => t.traffic_class === 'unknown' && t.events === 1) &&
  dU.all_traffic.events === dG.all_traffic.events + 1);
console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
