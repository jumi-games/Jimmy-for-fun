// /api/play 本地邏輯測試（mock D1，不碰正式庫）：node tools/test-play-api.mjs
import { onRequestPost, onRequestGet } from '../functions/api/play.js';

let rows = [];
const db = {
  prepare(sql) {
    let args = [];
    const stmt = {
      bind(...a) { args = a; return stmt; },
      async run() {
        if (sql.startsWith('INSERT')) {
          const cols = sql.match(/\(([^)]+)\) VALUES/)[1].split(',').map(s => s.trim());
          const row = { position: -1, medium: '', anon_hash: '' };
          cols.forEach((c, i) => { row[c] = args[i]; });
          rows.push(row);
        }
        return { success: true };
      },
      async first() {
        if (sql.includes('anon_hash = ? AND event = ?')) {
          return { c: rows.filter(r => r.anon_hash === args[0] && r.event === args[1] && r.created_at > args[2]).length };
        }
        if (sql.includes('AND medium = ?')) {
          return { c: rows.filter(r => r.ip_hash === args[0] && r.game === args[1] && r.event === args[2] && (r.medium || '') === args[3] && r.created_at > args[4]).length };
        }
        if (sql.includes('ip_hash = ? AND game = ?')) {
          return { c: rows.filter(r => r.ip_hash === args[0] && r.game === args[1] && r.event === args[2] && r.created_at > args[3]).length };
        }
        if (sql.includes('ip_hash = ? AND event = ?')) {
          return { c: rows.filter(r => r.ip_hash === args[0] && r.event === args[1] && r.created_at > args[2]).length };
        }
        if (sql.includes('COUNT(DISTINCT')) {
          const rs = rows.filter(r => r.created_at >= args[0]);
          return { events: rs.length, ips: new Set(rs.map(r => r.ip_hash)).size, ip_game: new Set(rs.map(r => r.ip_hash + ':' + r.game)).size };
        }
        return null;
      },
      async all() {
        const rs = rows.filter(r => r.created_at >= args[0]);
        const key = sql.includes('GROUP BY game') ? 'game'
          : sql.includes('GROUP BY event') ? 'event' : 'utm_source';
        const groups = {};
        rs.forEach(r => { (groups[r[key]] ||= []).push(r); });
        const EVS = ['card_viewed', 'card_clicked', 'game_started', 'stay30', 'complete', 'share_clicked', 'visitor_returned'];
        return { results: Object.entries(groups).map(([k, v]) => {
          const out = { [key]: k, events: v.length, ips: new Set(v.map(r => r.ip_hash)).size };
          if (key === 'event') out.anons = new Set(v.map(r => r.anon_hash).filter(Boolean)).size;
          if (key === 'game') EVS.forEach(e => { out[e] = v.filter(r => r.event === e).length; });
          return out;
        }).sort((a, b) => b.events - a.events) };
      },
    };
    return stmt;
  },
};
const env = { DB: db };
const post = (body, ip = '1.2.3.4') => onRequestPost({
  request: new Request('http://x/api/play', { method: 'POST', headers: { 'cf-connecting-ip': ip, 'content-type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) }),
  env,
});
let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' ' + extra : '')); };

check('no DB -> 503', (await onRequestPost({ request: new Request('http://x/api/play', { method: 'POST', body: '{}' }), env: {} })).status === 503);
check('invalid json -> 400', (await post('{oops')).status === 400);
check('bad game -> 400', (await post({ game: 'BAD GAME!', event: 'complete' })).status === 400);
check('bad event -> 400', (await post({ game: 'hook', event: 'cheat' })).status === 400);

let r = await post({ game: 'night-market', event: 'complete', utm_source: 'threads', utm_campaign: 'launch<script>' });
check('complete -> 201', r.status === 201);
check('utm cleaned', rows[0].utm_campaign === 'launchscript', rows[0].utm_campaign);
check('ip stored hashed only', rows[0].ip_hash.length === 64 && !rows[0].ip_hash.includes('1.2.3.4'));

r = await post({ game: 'night-market', event: 'complete' });
check('same ip/game/event 1h dedupe', r.status === 200 && (await r.json()).deduped === true && rows.length === 1);
check('stay30 same game -> 201', (await post({ game: 'night-market', event: 'stay30' })).status === 201);
check('other game -> 201', (await post({ game: 'hook', event: 'complete' })).status === 201);
check('other ip same game/event -> 201', (await post({ game: 'night-market', event: 'complete' }, '5.6.7.8')).status === 201);

// --- 漏斗新事件 property test（2026-12-14）---
// 白名單：五個新事件都收；全站 slug（home/comics-ep1）也收
for (const [game, event, extra] of [
  ['draw-feed-jumi', 'card_clicked', { position: 2 }],
  ['draw-feed-jumi', 'game_started', {}],
  ['draw-feed-jumi', 'share_clicked', { medium: 'page' }],
  ['home', 'visitor_returned', { anon_id: 'anon-test-1234' }],
  ['comics-ep1', 'stay30', {}],
]) {
  check(`new event ${event} (${game}) -> 201`,
    (await post({ game, event, schema_version: 'v1', ...extra })).status === 201);
}
const shareRow = rows.find(r => r.event === 'share_clicked');
check('share medium stored', shareRow.medium === 'page');
const anonRow = rows.find(r => r.event === 'visitor_returned');
check('anon_id stored hashed only',
  anonRow.anon_hash.length === 64 && !JSON.stringify(rows).includes('anon-test-1234'));
check('card_clicked position stored',
  rows.find(r => r.event === 'card_clicked').position === 2);
// 非法事件/批次形狀
check('illegal event in batch -> 400',
  (await post({ events: [{ game: 'hook', event: 'card_viewed' }, { game: 'hook', event: 'cheat' }] })).status === 400);
check('empty batch -> 400', (await post({ events: [] })).status === 400);
check('batch >50 -> 400', (await post({
  events: Array.from({ length: 51 }, (_, i) => ({ game: 'card-' + i, event: 'card_viewed' })),
})).status === 400);
// 曝光批次：一次看 106 張卡，去重（鍵含 game）+ 限流（曝光 300/h）都不准吃掉
let acceptedTotal = 0;
for (let start = 0; start < 106; start += 50) {
  const batch = Array.from({ length: Math.min(50, 106 - start) }, (_, i) => ({
    game: 'card-' + (start + i), event: 'card_viewed', position: 1001 + start + i,
  }));
  const br = await post({ events: batch });
  const bj = await br.json();
  check(`card_viewed batch @${start} -> 201 all accepted`,
    br.status === 201 && bj.accepted === batch.length && bj.deduped === 0,
    JSON.stringify(bj));
  acceptedTotal += bj.accepted;
}
check('106 card_viewed all landed (>60/h old limit)', acceptedTotal === 106);
// 同批重送：全 deduped、零新增（防重整灌水，但不誤殺不同卡）
const beforeResend = rows.length;
r = await post({ events: Array.from({ length: 20 }, (_, i) => ({ game: 'card-' + i, event: 'card_viewed' })) });
const resend = await r.json();
check('card_viewed resend deduped, no new rows',
  resend.accepted === 0 && resend.deduped === 20 && rows.length === beforeResend);
// share 去重鍵含 medium：同 medium 連點 dedup、換 medium 算新分享
r = await post({ game: 'draw-feed-jumi', event: 'share_clicked', medium: 'page' });
check('share same medium deduped', (await r.json()).deduped === true);
check('share other medium -> 201',
  (await post({ game: 'draw-feed-jumi', event: 'share_clicked', medium: 'result' })).status === 201);
// visitor_returned 以 anon 去重：同 anon dedup、不同 anon 放行
r = await post({ game: 'home', event: 'visitor_returned', anon_id: 'anon-test-1234' });
check('visitor_returned same anon deduped', (await r.json()).deduped === true);
check('visitor_returned other anon -> 201',
  (await post({ game: 'home', event: 'visitor_returned', anon_id: 'anon-test-5678' })).status === 201);

// rate limit: 同 ip 一小時 60 筆後 429（complete 等一般事件；曝光/點擊另有高額度）
const now = Math.floor(Date.now() / 1000);
for (let i = 0; i < 60; i++) rows.push({ game: 'g' + i, event: 'complete', ip_hash: rows[0].ip_hash, utm_source: '', utm_campaign: '', created_at: now });
check('rate limit 60/h -> 429', (await post({ game: 'racing', event: 'complete' })).status === 429);

r = await onRequestGet({ request: new Request('http://x/api/play?days=999'), env });
const agg = await r.json();
check('GET days clamped 30', agg.days === 30);
check('GET totals', agg.events === rows.length && agg.ips === 2, JSON.stringify({ events: agg.events, ips: agg.ips, ip_game: agg.ip_game }));
check('GET byGame/bySource present', Array.isArray(agg.byGame) && Array.isArray(agg.bySource) && agg.byGame[0].events >= agg.byGame.at(-1).events);
check('GET no ip_hash leak', !JSON.stringify(agg).includes(rows[0].ip_hash));
check('GET no anon_hash leak', !JSON.stringify(agg).includes(anonRow.anon_hash));
// byEvent：七種事件分得出來，總和 = 總事件數
const byEventMap = Object.fromEntries((agg.byEvent || []).map(e => [e.event, e.events]));
check('GET byEvent covers funnel events',
  ['card_viewed', 'card_clicked', 'game_started', 'stay30', 'complete', 'share_clicked', 'visitor_returned']
    .every(e => byEventMap[e] > 0), JSON.stringify(byEventMap));
check('GET byEvent sum = total',
  Object.values(byEventMap).reduce((a, b) => a + b, 0) === agg.events);
check('GET byEvent card_viewed = 106', byEventMap.card_viewed === 106);
// byGame 拆事件：逐款六段數字加總 = 該款 events
const df = agg.byGame.find(g => g.game === 'draw-feed-jumi');
check('GET byGame per-event split',
  !!df && df.card_clicked === 1 && df.game_started === 1 && df.share_clicked === 2 &&
  df.card_viewed + df.card_clicked + df.game_started + df.stay30 + df.complete +
  df.share_clicked + df.visitor_returned === df.events, JSON.stringify(df));

console.log(`\n${pass} pass / ${fail} fail`);
process.exit(fail ? 1 : 0);
