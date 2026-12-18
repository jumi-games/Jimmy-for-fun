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
check('cache max-age=15', (res.headers.get('cache-control') || '').includes('max-age=15'));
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
check('recent newest first', d.recent[0].event === 'complete' && d.recent[0].created_at === now - 300);
check('recent leaks no hashes', d.recent.every(r => !('ip_hash' in r) && !('anon_hash' in r)));
check('recent capped at 30', d.recent.length <= 30);

// bot/internal 列不進 bySource/external（自測不灌外部漏斗）
ins.run('hook', 'complete', 'ipBot', 'threads', 'social', 'launch', 'www.threads.net', 'bot', 'anonBot', now - 200);
ins.run('hook', 'complete', 'ipSelf', 'threads', 'social', 'launch', 'www.threads.net', 'internal', 'anonSelf', now - 100);
const d2 = await (await onRequestGet({ request: new Request('http://x/api/stats?days=7'), env: { DB: db } })).json();
const threads2 = d2.bySource.find(s2 => s2.utm_source === 'threads');
check('bot/internal excluded from bySource', !!threads2 && threads2.events === 3 && threads2.complete === 1);
check('bot/internal excluded from external', d2.external.events === 5 && d2.external.complete === 1);
check('byTraffic separates bot/internal',
  d2.byTraffic.some(t => t.traffic_class === 'bot' && t.events === 1) &&
  d2.byTraffic.some(t => t.traffic_class === 'internal' && t.events === 1),
  JSON.stringify(d2.byTraffic));

// days 夾制：days=999 -> 30（40 天前那筆仍排除），days=abc -> 7
const d30 = await (await onRequestGet({ request: new Request('http://x/api/stats?days=999'), env: { DB: db } })).json();
check('days clamped to 30', d30.days === 30 && d30.events === 7);
const dBad = await (await onRequestGet({ request: new Request('http://x/api/stats?days=abc'), env: { DB: db } })).json();
check('days invalid -> 7', dBad.days === 7);

console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
