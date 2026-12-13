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
          rows.push({ game: args[0], event: args[1], ip_hash: args[2], utm_source: args[3], utm_campaign: args[4], created_at: args[5] });
        }
        return { success: true };
      },
      async first() {
        const now = Math.floor(Date.now() / 1000);
        if (sql.includes('ip_hash = ? AND game = ?')) {
          return { c: rows.filter(r => r.ip_hash === args[0] && r.game === args[1] && r.event === args[2] && r.created_at > args[3]).length };
        }
        if (sql.includes('ip_hash = ? AND created_at')) {
          return { c: rows.filter(r => r.ip_hash === args[0] && r.created_at > args[1]).length };
        }
        if (sql.includes('COUNT(DISTINCT')) {
          const rs = rows.filter(r => r.created_at >= args[0]);
          return { events: rs.length, ips: new Set(rs.map(r => r.ip_hash)).size, ip_game: new Set(rs.map(r => r.ip_hash + ':' + r.game)).size };
        }
        return null;
      },
      async all() {
        const rs = rows.filter(r => r.created_at >= args[0]);
        const key = sql.includes('GROUP BY game') ? 'game' : 'utm_source';
        const groups = {};
        rs.forEach(r => { (groups[r[key]] ||= []).push(r); });
        return { results: Object.entries(groups).map(([k, v]) => ({ [key]: k, events: v.length, ips: new Set(v.map(r => r.ip_hash)).size })).sort((a, b) => b.events - a.events) };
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

// rate limit: 同 ip 一小時 60 筆後 429
const now = Math.floor(Date.now() / 1000);
for (let i = 0; i < 60; i++) rows.push({ game: 'g' + i, event: 'complete', ip_hash: rows[0].ip_hash, utm_source: '', utm_campaign: '', created_at: now });
check('rate limit 60/h -> 429', (await post({ game: 'racing', event: 'complete' })).status === 429);

r = await onRequestGet({ request: new Request('http://x/api/play?days=999'), env });
const agg = await r.json();
check('GET days clamped 30', agg.days === 30);
check('GET totals', agg.events === rows.length && agg.ips === 2, JSON.stringify({ events: agg.events, ips: agg.ips, ip_game: agg.ip_game }));
check('GET byGame/bySource present', Array.isArray(agg.byGame) && Array.isArray(agg.bySource) && agg.byGame[0].events >= agg.byGame.at(-1).events);
check('GET no ip_hash leak', !JSON.stringify(agg).includes(rows[0].ip_hash));

console.log(`\n${pass} pass / ${fail} fail`);
process.exit(fail ? 1 : 0);
