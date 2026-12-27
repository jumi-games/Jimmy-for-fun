// /api/play 本地邏輯測試（mock D1，不碰正式庫）：node tools/test-play-api.mjs
import { onRequestPost, onRequestGet } from '../functions/api/play.js';
import { hashIp } from '../functions/_lib/validate.js';

let rows = [];
let gaps = [];
let usageDaily = {};
let jumiMeta = {}; // ip_hash_secret 自動生成（2026-12-20 分表 HMAC）
const db = {
  prepare(sql) {
    let args = [];
    const stmt = {
      bind(...a) { args = a; return stmt; },
      async run() {
        if (sql.includes('INSERT OR IGNORE INTO jumi_meta')) {
          jumiMeta.ip_hash_secret ??= args[0];
        }
        if (sql.includes('INSERT INTO play_gaps')) {
          const g = gaps.find(x => x.bucket_hour === args[0] && x.reason === 'usage_70');
          if (g) g.dropped += args[1]; else gaps.push({ bucket_hour: args[0], reason: 'usage_70', dropped: args[1] });
        }
        return { success: true };
      },
      async first() {
        if (sql.includes('FROM jumi_meta')) {
          return jumiMeta.ip_hash_secret ? { v: jumiMeta.ip_hash_secret } : null;
        }
        if (sql.includes('usage_daily')) { // usage counter store
          if (sql.includes('INSERT')) usageDaily[args[0]] = (usageDaily[args[0]] || 0) + args[1];
          return { requests: usageDaily[args[0]] || 0 };
        }
        // 原子去重 INSERT ... SELECT ... WHERE NOT EXISTS ... RETURNING id
        if (sql.includes('INSERT INTO play_events')) {
          const cols = sql.match(/play_events \(([^)]+)\)/)[1].split(',').map(x => x.trim());
          const row = { position: -1, medium: '', anon_hash: '' };
          cols.forEach((c, i) => { row[c] = args[i]; });
          const d = args.slice(cols.length);
          let dup;
          if (sql.includes('anon_hash = ? AND event = ?')) {
            dup = rows.some(r => r.anon_hash === d[0] && r.event === d[1] && r.created_at > d[2]);
          } else if (sql.includes('AND position = ?')) {
            dup = rows.some(r => r.ip_hash === d[0] && r.game === d[1] && r.event === d[2] && r.position === d[3] && r.created_at > d[4]);
          } else if (sql.includes('AND medium = ?')) {
            dup = rows.some(r => r.ip_hash === d[0] && r.game === d[1] && r.event === d[2] && (r.medium || '') === d[3] && r.created_at > d[4]);
          } else {
            dup = rows.some(r => r.ip_hash === d[0] && r.game === d[1] && r.event === d[2] && r.created_at > d[3]);
          }
          if (dup) return null;
          rows.push(row);
          return { id: rows.length };
        }
        if (sql.includes('ip_hash = ? AND event = ?')) { // rate limit count
          return { c: rows.filter(r => r.ip_hash === args[0] && r.event === args[1] && r.created_at > args[2]).length };
        }
        if (sql.includes('external_share_clicked')) { // summary=share 輕量摘要
          // arena 謂詞從 SQL 原文解析：SQL 退回 game='arena' 時 mock 跟著退，
          // 測試會真的紅，不准 mock 自己寫死正確答案掩護 SQL。
          const inMatch = sql.match(/game IN \(([^)]+)\)/);
          const arenaGames = inMatch
            ? inMatch[1].split(',').map(x => x.trim().replace(/^'|'$/g, ''))
            : (sql.includes("game = 'arena'") ? ['arena'] : []);
          const rs = rows.filter(r => r.created_at >= args[0] && r.traffic_class === 'external');
          const shares = rs.filter(r => r.event === 'share_clicked');
          const arenaShares = shares.filter(r => arenaGames.includes(r.game));
          return {
            external_share_clicked: shares.length,
            arena_share_clicked: arenaShares.length,
            external_first_share_at: shares.length ? Math.min(...shares.map(r => r.created_at)) : null,
            arena_first_share_at: arenaShares.length ? Math.min(...arenaShares.map(r => r.created_at)) : null,
          };
        }
        if (sql.includes('started_anons')) { // anon cohort（2026-12-19）
          let rs = rows.filter(r => r.created_at >= args[0] && r.anon_hash);
          if (sql.includes('traffic_class = ?')) rs = rs.filter(r => r.traffic_class === args[1]);
          const byAnon = {};
          rs.forEach(r => { (byAnon[r.anon_hash] ||= new Set()).add(r.event); });
          const started = Object.values(byAnon).filter(e => e.has('game_started'));
          return { started_anons: started.length,
            stay30_anons: started.filter(e => e.has('stay30')).length,
            complete_anons: started.filter(e => e.has('complete')).length,
            share_anons: started.filter(e => e.has('share_clicked')).length,
            stay30_complete_anons: started.filter(e => e.has('stay30') && e.has('complete')).length };
        }
        if (sql.includes("anon_hash = ''")) { // cohort 無 anon 缺口
          let rs = rows.filter(r => r.created_at >= args[0] && r.event === 'game_started' && !r.anon_hash);
          if (sql.includes('traffic_class = ?')) rs = rs.filter(r => r.traffic_class === args[1]);
          return { c: rs.length };
        }
        if (sql.includes('COUNT(DISTINCT')) {
          let rs = rows.filter(r => r.created_at >= args[0]);
          if (sql.includes('traffic_class = ?')) rs = rs.filter(r => r.traffic_class === args[1]);
          if (sql.includes("traffic_class = 'external'")) rs = rs.filter(r => r.traffic_class === 'external');
          const out = { events: rs.length, ips: new Set(rs.map(r => r.ip_hash)).size,
            ip_game: new Set(rs.map(r => r.ip_hash + ':' + r.game)).size };
          if (sql.includes('game_started')) {
            out.game_started = rs.filter(r => r.event === 'game_started').length;
            out.complete = rs.filter(r => r.event === 'complete').length;
            out.share_clicked = rs.filter(r => r.event === 'share_clicked').length;
          }
          return out;
        }
        return null;
      },
      async all() {
        if (sql.includes('FROM play_gaps')) {
          return { results: gaps.filter(g => g.bucket_hour >= args[0]) };
        }
        let rs = rows.filter(r => r.created_at >= args[0]);
        if (sql.includes('traffic_class = ?')) rs = rs.filter(r => r.traffic_class === args[1]);
        if (sql.includes('GROUP BY utm_source, referrer_host, event')) { // bySourceEvent 交叉表
          const g = {};
          rs.forEach(r => { (g[[r.utm_source || '', r.referrer_host || '', r.event].join('|')] ||= []).push(r); });
          return { results: Object.entries(g).map(([k, v]) => {
            const [utm_source, referrer_host, event] = k.split('|');
            return { utm_source, referrer_host, event, events: v.length,
              ips: new Set(v.map(r => r.ip_hash)).size,
              anons: new Set(v.map(r => r.anon_hash).filter(Boolean)).size };
          }).sort((a, b) => b.events - a.events) };
        }
        const key = sql.includes('GROUP BY game') ? 'game'
          : sql.includes('GROUP BY event') ? 'event'
          : sql.includes('GROUP BY traffic_class') ? 'traffic_class' : 'utm_source';
        const groups = {};
        rs.forEach(r => { (groups[r[key]] ||= []).push(r); });
        const EVS = ['card_viewed', 'card_clicked', 'game_started', 'stay30', 'complete', 'share_clicked', 'visitor_returned',
          'a2ui_viewed', 'a2ui_prompt_submitted', 'a2ui_gen_succeeded', 'a2ui_gen_failed'];
        return { results: Object.entries(groups).map(([k, v]) => {
          const out = { [key]: k, events: v.length, ips: new Set(v.map(r => r.ip_hash)).size };
          if (key === 'event') out.anons = new Set(v.map(r => r.anon_hash).filter(Boolean)).size;
          if (key === 'game') { EVS.forEach(e => { out[e] = v.filter(r => r.event === e).length; });
            if (sql.includes('a2ui_second_prompt'))
              out.a2ui_second_prompt = v.filter(r => r.event === 'a2ui_prompt_submitted' && r.position >= 2).length;
            if (sql.includes('a2ui_gen_publishable'))
              out.a2ui_gen_publishable = v.filter(r => r.event === 'a2ui_gen_succeeded' && r.medium === 'publishable').length; }
          if (key === 'utm_source') { out.utm_medium = v[0].utm_medium || ''; out.referrer_host = v[0].referrer_host || ''; }
          return out;
        }).sort((a, b) => b.events - a.events) };
      },
    };
    return stmt;
  },
};
const env = { DB: db, SESSION_SECRET: 'test-secret' };
// complete 必須帶 session token：用測試祕密簽一張「10 秒前開頁」的 token
// （格式同 functions/_lib/session.js；不碰正式庫、不打線上）
const b64url = (buf) => Buffer.from(buf).toString('base64url');
async function sessionToken(game, ip = '1.2.3.4', ageSec = 10) {
  const now = Math.floor(Date.now() / 1000);
  const payload = b64url(JSON.stringify({
    g: game, ip: (await hashIp(ip)).slice(0, 16),
    iat: now - ageSec, exp: now + 7200, n: 'testnonce',
  }));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.SESSION_SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = b64url(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)));
  return payload + '.' + sig;
}
const post = (body, ip = '1.2.3.4', ua = 'Mozilla/5.0') => onRequestPost({
  request: new Request('http://x/api/play', { method: 'POST', headers: { 'cf-connecting-ip': ip, 'content-type': 'application/json', 'user-agent': ua }, body: typeof body === 'string' ? body : JSON.stringify(body) }),
  env,
});
let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' ' + extra : '')); };

check('no DB -> 503', (await onRequestPost({ request: new Request('http://x/api/play', { method: 'POST', body: '{}' }), env: {} })).status === 503);
check('invalid json -> 400', (await post('{oops')).status === 400);
check('bad game -> 400', (await post({ game: 'BAD GAME!', event: 'complete' })).status === 400);
check('bad event -> 400', (await post({ game: 'hook', event: 'cheat' })).status === 400);

check('complete without session token -> 403',
  (await post({ game: 'night-market', event: 'complete' })).status === 403);
check('complete with forged token -> 403',
  (await post({ game: 'night-market', event: 'complete', session_token: 'aaaa.bbbb' })).status === 403);
check('complete with too-young token -> 403',
  (await post({ game: 'night-market', event: 'complete', session_token: await sessionToken('night-market', '1.2.3.4', 0) })).status === 403);
check('complete with other-game token -> 403',
  (await post({ game: 'night-market', event: 'complete', session_token: await sessionToken('hook') })).status === 403);
check('rejected completes wrote no rows', rows.length === 0);
let r = await post({ game: 'night-market', event: 'complete', utm_source: 'threads', utm_medium: 'social', referrer_host: 'www.threads.net', utm_campaign: 'launch<script>', session_token: await sessionToken('night-market') });
check('complete with valid token -> 201', r.status === 201);
check('utm_medium/referrer stored', rows[0].utm_medium === 'social' && rows[0].referrer_host === 'www.threads.net');
check('external traffic_class', rows[0].traffic_class === 'external');
check('utm cleaned', rows[0].utm_campaign === 'launchscript', rows[0].utm_campaign);
check('ip stored hashed only', rows[0].ip_hash.length === 64 && !rows[0].ip_hash.includes('1.2.3.4'));

r = await post({ game: 'night-market', event: 'complete', session_token: await sessionToken('night-market') });
check('same ip/game/event 1h dedupe', r.status === 200 && (await r.json()).deduped === true && rows.length === 1);
check('stay30 same game -> 201', (await post({ game: 'night-market', event: 'stay30' })).status === 201);
check('other game -> 201', (await post({ game: 'hook', event: 'complete', session_token: await sessionToken('hook') })).status === 201);
check('other ip same game/event -> 201', (await post({ game: 'night-market', event: 'complete', session_token: await sessionToken('night-market', '5.6.7.8') }, '5.6.7.8')).status === 201);
// traffic_class 分離：bot UA / webdriver -> bot，internal 標記 -> internal
await post({ game: 'bot-game', event: 'game_started' }, '9.9.9.1', 'Mozilla/5.0 (compatible; SomeBot/1.0)');
await post({ game: 'wd-game', event: 'game_started', webdriver: true }, '9.9.9.2');
await post({ game: 'self-game', event: 'game_started', internal: true }, '9.9.9.3');
check('bot UA -> traffic_class bot', rows.find(x => x.game === 'bot-game').traffic_class === 'bot');
check('webdriver -> traffic_class bot', rows.find(x => x.game === 'wd-game').traffic_class === 'bot');
check('internal flag -> traffic_class internal', rows.find(x => x.game === 'self-game').traffic_class === 'internal');

// --- 漏斗新事件 property test（2026-12-14）---
// 白名單：五個新事件都收；全站 slug（home/comics-ep1）也收
for (const [game, event, extra] of [
  ['draw-feed-jumi', 'card_clicked', { position: 2 }],
  ['draw-feed-jumi', 'game_started', {}],
  ['draw-feed-jumi', 'share_clicked', { medium: 'page' }],
  ['home', 'visitor_returned', { anon_id: 'anon-test-1234' }],
  ['comics-ep1', 'stay30', {}],
  ['web3', 'probe_viewed', { utm_source: 'farcaster', utm_medium: 'miniapp', utm_campaign: 'web3-probe-20261219' }],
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
for (let i = 0; i < 60; i++) rows.push({ game: 'g' + i, event: 'complete', ip_hash: rows[0].ip_hash, utm_source: '', utm_campaign: '', traffic_class: 'unknown', created_at: now });
check('rate limit 60/h -> 429', (await post({ game: 'racing', event: 'complete', session_token: await sessionToken('racing') })).status === 429);

r = await onRequestGet({ request: new Request('http://x/api/play?days=999'), env });
const agg = await r.json();
check('GET days clamped 30', agg.days === 30);
check('GET default scope external (bot/internal/unknown excluded from totals)',
  agg.scope.traffic === 'external' && agg.scope.cohort === false &&
  agg.events === rows.filter(x => x.traffic_class === 'external').length &&
  agg.all_traffic.events === rows.length,
  JSON.stringify({ events: agg.events, all: agg.all_traffic, rows: rows.length }));
const aggAll = await (await onRequestGet({ request: new Request('http://x/api/play?days=30&traffic=all'), env })).json();
check('GET traffic=all totals', aggAll.events === rows.length && aggAll.ips === 5,
  JSON.stringify({ events: aggAll.events, ips: aggAll.ips }));
check('GET invalid traffic -> 400',
  (await onRequestGet({ request: new Request('http://x/api/play?traffic=nope'), env })).status === 400);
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
const trafficMap = Object.fromEntries((agg.byTraffic || []).map(t => [t.traffic_class, t.events]));
check('GET byTraffic separates bot/internal/external',
  trafficMap.bot === 2 && trafficMap.internal === 1 && trafficMap.external > 0,
  JSON.stringify(trafficMap));
check('GET bySource external only (no bot/internal rows)',
  agg.bySource.every(s2 => s2.utm_source !== undefined));
// byGame 拆事件：逐款六段數字加總 = 該款 events
const df = agg.byGame.find(g => g.game === 'draw-feed-jumi');
check('GET byGame per-event split',
  !!df && df.card_clicked === 1 && df.game_started === 1 && df.share_clicked === 2 &&
  df.card_viewed + df.card_clicked + df.game_started + df.stay30 + df.complete +
  df.share_clicked + df.visitor_returned === df.events, JSON.stringify(df));

// 缺口標記：用量熔斷停寫不靜默，play_gaps 有列且 GET data_quality 明標
{
  const { _resetUsageForTests } = await import('../functions/_lib/usage.js');
  _resetUsageForTests();
  const gapEnv = { DB: db, SESSION_SECRET: 'test-secret', USAGE_DAILY_BUDGET: '1' };
  // budget=1：第 1 筆 hit 後 level>=90，playWrite 關閉
  const gr = await onRequestPost({ request: new Request('http://x/api/play', {
    method: 'POST', headers: { 'cf-connecting-ip': '7.7.7.7', 'content-type': 'application/json', 'user-agent': 'Mozilla/5.0' },
    body: JSON.stringify({ events: [
      { game: 'gap-a', event: 'game_started' }, { game: 'gap-b', event: 'game_started' }] }),
  }), env: gapEnv });
  const gj = await gr.json();
  check('usage degraded response marks gap', gj.degraded === 'usage_70' && gj.accepted === 0 && gj.gap_marked === true,
    JSON.stringify(gj));
  check('gap row written with dropped count', gaps.length === 1 && gaps[0].dropped === 2,
    JSON.stringify(gaps));
  check('degraded events not in play_events', !rows.some(x => x.game.startsWith('gap-')));
  const aggGap = await (await onRequestGet({ request: new Request('http://x/api/play?days=7'), env })).json();
  check('GET data_quality surfaces gap', aggGap.data_quality.gap_dropped_min === 2,
    JSON.stringify(aggGap.data_quality));
  _resetUsageForTests();
}

// summary=share：固定起點 2026-12-19 00:00 台北、只算 external、
// arena 算三 slug（arena/arena-report/challenge-letter）、internal/bot/unknown 不進。
// 種子用四顆分享鈕的真實落點 arena-report／challenge-letter 各一，
// 合成 arena 不當證據；12/19 前 external 列驗證不計入（固定起點，非滾動窗）。
{
  const SINCE = 1797609600; // 2026-12-18T16:00:00Z = 2026-12-19 00:00 Asia/Taipei
  // 12/19 前的 external share（arena-report）：固定起點下總數與 arena 都不准計
  rows.push({ game: 'arena-report', event: 'share_clicked', medium: 'battle-report', ip_hash: 'presincehash',
    utm_source: '', utm_campaign: '', traffic_class: 'external', created_at: SINCE - 3600 });
  check('summary arena-report external share (real slug) -> 201',
    (await post({ game: 'arena-report', event: 'share_clicked', medium: 'battle-report' }, '8.8.8.1')).status === 201);
  check('summary challenge-letter external share (real slug) -> 201',
    (await post({ game: 'challenge-letter', event: 'share_clicked', medium: 'agent-challenge' }, '8.8.8.2')).status === 201);
  check('summary other-page external share -> 201',
    (await post({ game: 'pixel-lamp-can', event: 'share_clicked', medium: 'page' }, '8.8.8.3')).status === 201);
  await post({ game: 'arena-report', event: 'share_clicked', medium: 'battle-card', internal: true }, '8.8.8.4');
  await post({ game: 'challenge-letter', event: 'share_clicked', medium: 'agent-challenge' }, '8.8.8.5',
    'Mozilla/5.0 (compatible; SomeBot/1.0)');
  rows.push({ game: 'arena-report', event: 'share_clicked', medium: 'legacy', ip_hash: 'legacyhash',
    utm_source: '', utm_campaign: '', traffic_class: 'unknown', created_at: Math.floor(Date.now() / 1000) });
  const sr = await onRequestGet({ request: new Request('http://x/api/play?summary=share&since=2026-12-19'), env });
  const sj = await sr.json();
  // 既有 external share：draw-feed-jumi 2 筆（起點後）；本段 external 新增
  // arena-report 1 + challenge-letter 1 + pixel-lamp-can 1 = 5。
  // 12/19 前那列若被計入會變 6，internal/bot/unknown 計入也會超。
  check('summary=share external total excludes internal/bot/unknown + pre-2026-12-19 row',
    sr.status === 200 && sj.external_share_clicked === 5, JSON.stringify(sj));
  check('summary=share arena = arena-report + challenge-letter (real slugs, other pages excluded)',
    sj.arena_share_clicked === 2, JSON.stringify(sj));
  check('summary=share fixed since + scope honest (3 slugs, start labeled), no days window, no ip/anon leak',
    sj.ok === true && sj.summary === 'share' && sj.days === undefined &&
    sj.since === SINCE && sj.since_taipei === '2026-12-19 00:00 Asia/Taipei' &&
    Number.isInteger(sj.generated_at) && sj.scope.traffic === 'external' &&
    JSON.stringify(sj.scope.arena_games) === JSON.stringify(['arena', 'arena-report', 'challenge-letter']) &&
    sj.scope.since === SINCE &&
    Number.isInteger(sj.external_first_share_at) && sj.external_first_share_at >= SINCE &&
    Number.isInteger(sj.arena_first_share_at) && sj.arena_first_share_at >= SINCE &&
    !('byGame' in sj) && !JSON.stringify(sj).includes('ip_hash') &&
    !JSON.stringify(sj).includes('anon') && !JSON.stringify(sj).includes(rows[0].ip_hash),
    JSON.stringify(sj));
  // 參數攻擊：改早灌水／改晚縮窗／亂寫 since、帶滾動窗 days 一律 400；
  // traffic=all/internal 繞不動固定 external 口徑，數字不變。
  for (const [name, qs] of [
    ['since earlier (inflate) -> 400', 'summary=share&since=2026-12-01'],
    ['since later (shrink) -> 400', 'summary=share&since=2026-12-25'],
    ['since garbage -> 400', 'summary=share&since=nope'],
    ['days rolling window -> 400', 'summary=share&days=30'],
    ['days=8 old rolling window -> 400', 'summary=share&days=8'],
  ]) {
    check('summary attack: ' + name,
      (await onRequestGet({ request: new Request('http://x/api/play?' + qs), env })).status === 400);
  }
  for (const t of ['all', 'internal', 'bot', 'unknown']) {
    const tj = await (await onRequestGet({
      request: new Request('http://x/api/play?summary=share&since=2026-12-19&traffic=' + t), env })).json();
    check(`summary attack: traffic=${t} cannot bypass external scope`,
      tj.external_share_clicked === 5 && tj.arena_share_clicked === 2 &&
      tj.scope.traffic === 'external', JSON.stringify(tj));
  }
  check('summary invalid -> 400',
    (await onRequestGet({ request: new Request('http://x/api/play?summary=nope'), env })).status === 400);
}

// --- 一句話做遊戲漏斗（2026-12-26）：a2ui 事件白名單/桶/去重含 position ---
{
  const ip = '7.7.7.7';
  check('a2ui_viewed -> 201', (await post({ game: 'a2ui', event: 'a2ui_viewed', position: 3, medium: 'prefill', utm_source: 'threads', utm_campaign: 'a2ui-open' }, ip)).status === 201);
  check('a2ui first prompt (typed) -> 201',
    (await post({ game: 'a2ui', event: 'a2ui_prompt_submitted', position: 1, medium: 'typed' }, ip)).status === 201);
  check('a2ui second prompt same ip not deduped (position in key) -> 201',
    (await post({ game: 'a2ui', event: 'a2ui_prompt_submitted', position: 2, medium: 'chip' }, ip)).status === 201);
  const dup = await post({ game: 'a2ui', event: 'a2ui_prompt_submitted', position: 2, medium: 'chip' }, ip);
  check('a2ui same ordinal resend deduped', dup.status === 200 && (await dup.json()).deduped === true);
  check('a2ui gen succeeded publishable -> 201',
    (await post({ game: 'a2ui', event: 'a2ui_gen_succeeded', position: 1, medium: 'publishable' }, ip)).status === 201);
  check('a2ui gen succeeded unpublishable ordinal 2 -> 201',
    (await post({ game: 'a2ui', event: 'a2ui_gen_succeeded', position: 2, medium: 'unpublishable' }, ip)).status === 201);
  // 前端實際送的桶（llm 設計=designed／hash 備援=fallback）必須在白名單，否則整筆 400 漏斗斷掉
  check('a2ui gen succeeded designed (frontend bucket) -> 201',
    (await post({ game: 'a2ui', event: 'a2ui_gen_succeeded', position: 3, medium: 'designed' }, ip)).status === 201);
  check('a2ui gen succeeded fallback (frontend bucket) -> 201',
    (await post({ game: 'a2ui', event: 'a2ui_gen_succeeded', position: 4, medium: 'fallback' }, ip)).status === 201);
  check('a2ui gen failed quota bucket -> 201',
    (await post({ game: 'a2ui', event: 'a2ui_gen_failed', position: 3, medium: 'quota' }, ip)).status === 201);
  // prompt 原文/作者名不准塞進 medium：非白名單桶整筆拒絕、不寫列
  const before = rows.length;
  check('a2ui medium smuggling prompt text -> 400, no row',
    (await post({ game: 'a2ui', event: 'a2ui_prompt_submitted', position: 4, medium: '接罐頭但辣椒超多' }, ip)).status === 400
    && rows.length === before);
  check('a2ui medium missing -> 400',
    (await post({ game: 'a2ui', event: 'a2ui_gen_failed', position: 4 }, ip)).status === 400);
  const gj = await (await onRequestGet({ request: new Request('http://x/api/play?days=7'), env })).json();
  const a2 = gj.byGame.find(g => g.game === 'a2ui');
  check('byGame a2ui funnel columns (viewed/submitted/second/succeeded/publishable/failed)',
    a2 && a2.a2ui_viewed === 1 && a2.a2ui_prompt_submitted === 2 && a2.a2ui_second_prompt === 1
    && a2.a2ui_gen_succeeded === 4 && a2.a2ui_gen_publishable === 1 && a2.a2ui_gen_failed === 1,
    JSON.stringify(a2));
}

console.log(`\n${pass} pass / ${fail} fail`);
process.exit(fail ? 1 : 0);
