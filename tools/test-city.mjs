// 《焗米貓城》後端測試：純函數 + 本機真 D1 語意（node:sqlite 假 D1 adapter）
// 跑完整 handler：進城/離城/冪等/冷卻/班次結算/市場/釣魚/拜訪/金庫與車站轉發結算。
// 全部在本機記憶體 DB，不碰生產池。
import assert from 'node:assert';
import { DatabaseSync } from 'node:sqlite';
import {
  onRequestGet, onRequestPost, onRequestOptions, weatherFor, marketPrice, nightMarketPrice,
  nightMarketOpen, rubSettlement, decayHappiness, cleanCityName, taipeiParts,
} from '../functions/api/city.js';

// 純函數
assert.equal(weatherFor('2026-12-22', 3).condition, weatherFor('2026-12-22', 4).condition, '同時段同天氣');
assert.ok(marketPrice(0) >= 2 && marketPrice(86400) > marketPrice(0), '物價隨池上升');
assert.ok(nightMarketPrice(86400) < marketPrice(86400), '夜市比較便宜');
assert.equal(nightMarketOpen(18), true); assert.equal(nightMarketOpen(12), false);
assert.equal(nightMarketOpen(0), true); assert.equal(nightMarketOpen(2), false);
assert.deepEqual(rubSettlement(10, 0), { satisfied: 10, left: 0, happiness_delta: 10, cans: 10, tax: 2 });
assert.equal(rubSettlement(0, 10).happiness_delta, -10);
assert.equal(rubSettlement(999, 999).satisfied, 26, '自報灌水被裁剪');
assert.equal(decayHappiness(90, 0, 3600 * 5), 80);
assert.equal(cleanCityName('焗米').ok, false, '保留名擋下');
assert.equal(cleanCityName('路人甲').ok, true);
assert.equal(cleanCityName('焗米喵').ok, false, '保留名前綴冒充擋下');
assert.equal(cleanCityName('jumi123').ok, false, 'jumi 前綴擋下');
assert.equal(cleanCityName('市長大人').ok, false, '市長前綴擋下');
assert.equal(taipeiParts(Date.parse('2026-12-21T16:30:00Z') / 1000).date, '2026-12-22');

// 假 D1（prepare/bind/first/all/run/batch，語意比照 Cloudflare D1）
function fakeD1() {
  const raw = new DatabaseSync(':memory:');
  const wrap = (sql, params = []) => ({
    bind: (...p) => wrap(sql, p),
    async first() { return raw.prepare(sql).get(...params) ?? null; },
    async all() { return { results: raw.prepare(sql).all(...params) }; },
    async run() {
      const r = raw.prepare(sql).run(...params);
      return { meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
    },
    _sql: sql, _params: params,
  });
  return {
    prepare: sql => wrap(sql),
    async batch(stmts) {
      raw.exec('BEGIN');
      try {
        const out = [];
        for (const s of stmts) out.push(await s.run());
        raw.exec('COMMIT');
        return out;
      } catch (e) { raw.exec('ROLLBACK'); throw e; }
    },
    _raw: raw,
  };
}
const env = { DB: fakeD1() };
let seq = 0;
const post = async (body, ip = '1.2.3.4') => {
  const res = await onRequestPost({
    request: new Request('https://jumi-games.pages.dev/api/city', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip, origin: 'https://jumi-games.pages.dev' },
      body: JSON.stringify(body),
    }), env,
  });
  return { status: res.status, data: await res.json() };
};
const key = () => `test-${++seq}-${Date.now()}`;

// dry-run 不寫入、不轉發
let r = await post({ action: 'vault_press', name: '測試市民', dry_run: true });
assert.equal(r.data.ok, true); assert.equal(r.data.would_forward.url, '/api/button');
r = await post({ action: 'enter', name: '測試市民' }); // 缺冪等鍵
assert.equal(r.status, 400); assert.equal(r.data.error, 'idempotency_key_required');

// 進城 + 冪等重送不重複寫事件
const enterKey = key();
r = await post({ action: 'enter', name: '測試市民', kind: 'agent', district: 'market', idempotency_key: enterKey });
assert.equal(r.data.ok, true); assert.equal(r.data.me.name, '測試市民');
const dup = await post({ action: 'enter', name: '測試市民', kind: 'agent', district: 'market', idempotency_key: enterKey });
assert.equal(dup.data.duplicate, true);
let n = env.DB._raw.prepare("SELECT COUNT(*) n FROM city_events WHERE type='citizen_entered'").get().n;
assert.equal(n, 1, '冪等重送只寫一筆');
// 進城冷卻真的生效（事件名 citizen_entered，不是 enter）
r = await post({ action: 'enter', name: '測試市民', kind: 'agent', district: 'market', idempotency_key: key() });
assert.equal(r.data.throttled, true, '進城冷卻 throttled');
n = env.DB._raw.prepare("SELECT COUNT(*) n FROM city_events WHERE type='citizen_entered'").get().n;
assert.equal(n, 1, '冷卻中不重複寫進城事件');
// 同冪等鍵跨動作/跨人重用 -> 409，不回放別人的回應
r = await post({ action: 'fish', name: '別人', idempotency_key: enterKey });
assert.equal(r.status, 409); assert.equal(r.data.error, 'idempotency_key_conflict');
// 心跳不能憑空建市民；已進城者心跳 ok
r = await post({ action: 'heartbeat', name: '沒進城的人' });
assert.equal(r.status, 409); assert.equal(r.data.error, 'not_entered');
r = await post({ action: 'heartbeat', name: '測試市民', district: 'vault' });
assert.equal(r.data.ok, true);
// OPTIONS preflight：github.io 放行、evil origin 擋
let opt = await onRequestOptions({ request: new Request('https://jumi-games.pages.dev/api/city', {
  method: 'OPTIONS', headers: { origin: 'https://jumi-games.github.io',
    'access-control-request-method': 'POST', 'access-control-request-headers': 'content-type' } }), env });
assert.equal(opt.status, 204);
assert.equal(opt.headers.get('access-control-allow-origin'), 'https://jumi-games.github.io');
assert.ok((opt.headers.get('access-control-allow-headers') || '').includes('content-type'));
opt = await onRequestOptions({ request: new Request('https://jumi-games.pages.dev/api/city', {
  method: 'OPTIONS', headers: { origin: 'https://evil.example' } }), env });
assert.equal(opt.status, 403);

// 班次結算：沒開工/開工未滿 50 秒不准自報結算
r = await post({ action: 'rub', name: '測試市民', satisfied: 10, left: 1, idempotency_key: key() });
assert.equal(r.status, 409); assert.equal(r.data.error, 'shift_not_ready');
r = await post({ action: 'shift_start', name: '測試市民', idempotency_key: key() });
assert.equal(r.data.ok, true);
r = await post({ action: 'rub', name: '測試市民', satisfied: 10, left: 1, idempotency_key: key() });
assert.equal(r.status, 409, '開工未滿 50 秒擋下');
// 測試時鐘快轉：把 shift_start 事件回撥 60 秒，模擬真的站滿一班
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 60 WHERE type='shift_start'").run();
r = await post({ action: 'rub', name: '測試市民', satisfied: 10, left: 1, idempotency_key: key() });
assert.equal(r.data.ok, true); assert.equal(r.data.cans, 10); assert.equal(r.data.me.cans, 10);
assert.ok(r.data.tax_cans >= 2);
r = await post({ action: 'rub', name: '測試市民', satisfied: 10, left: 0, idempotency_key: key() });
assert.equal(r.status, 429, '班次冷卻擋連刷');
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 120 WHERE type IN ('rub','shift_start')").run();
r = await post({ action: 'rub', name: '測試市民', satisfied: 10, left: 0, idempotency_key: key() });
assert.equal(r.status, 409, '同一班不能結算兩次');

// 市場買東西：真扣罐、物價來自真池
r = await post({ action: 'market_buy', name: '測試市民', idempotency_key: key() });
assert.equal(r.data.ok, true); assert.ok(r.data.price >= 2);
assert.equal(r.data.me.cans, 10 - r.data.price);

// 釣魚 + 睡窩 + 拜訪真市民（房主真收到罐）
r = await post({ action: 'fish', name: '測試市民', idempotency_key: key() });
assert.equal(r.data.ok, true); assert.equal(typeof r.data.caught, 'boolean');
await post({ action: 'enter', name: '鄰居阿姨', idempotency_key: key() }, '5.6.7.8');
const before = env.DB._raw.prepare("SELECT cans FROM city_citizens WHERE name='鄰居阿姨'").get().cans;
r = await post({ action: 'house_visit', name: '測試市民', target: '鄰居阿姨', idempotency_key: key() });
assert.equal(r.data.owner_paid, true);
assert.equal(env.DB._raw.prepare("SELECT cans FROM city_citizens WHERE name='鄰居阿姨'").get().cans, before + 1);
r = await post({ action: 'nest_sleep', name: '測試市民', idempotency_key: key() });
assert.equal(r.data.ok, true);
r = await post({ action: 'nest_sleep', name: '測試市民', idempotency_key: key() });
assert.equal(r.status, 429, '睡窩冷卻');

// 車站真坐真站（轉發 seat 結算，城市帳本有紀錄）
r = await post({ action: 'seat_sit', name: '測試市民', idempotency_key: key() });
assert.equal(r.data.ok, true, JSON.stringify(r.data)); assert.equal(r.data.outcome.result, 'sitting');
r = await post({ action: 'seat_sit', name: '鄰居阿姨', idempotency_key: key() }, '5.6.7.8');
assert.equal(r.data.ok, false, '座位有人擋下');
r = await post({ action: 'seat_stand', name: '測試市民', idempotency_key: key() });
assert.equal(r.data.ok, true); assert.equal(r.data.outcome.result, 'stood');

// 金庫真按（本機池）：結算後停電寫入城市狀態、事件帳本有紀錄
r = await post({ action: 'vault_press', name: '測試市民', idempotency_key: key() });
assert.equal(r.data.ok, true, JSON.stringify(r.data));
assert.ok(['claim', 'boom'].includes(r.data.outcome.result));
assert.ok(r.data.blackout_until > Math.floor(Date.now() / 1000), '按完金庫全城停電演出');
n = env.DB._raw.prepare("SELECT COUNT(*) n FROM city_events WHERE type='vault_press'").get().n;
assert.equal(n, 1);

// 離城 + 全城狀態讀取
r = await post({ action: 'leave', name: '測試市民', idempotency_key: key() });
assert.equal(r.data.ok, true);
const stateRes = await onRequestGet({ request: new Request('https://jumi-games.pages.dev/api/city'), env });
const state = await stateRes.json();
assert.equal(state.ok, true);
assert.ok(state.citizens_total >= 2);
assert.ok(state.recent_events.length >= 8);
assert.ok(state.vault && typeof state.vault.pool === 'number');
assert.ok(state.seat && state.seat.occupied === false);
assert.ok(state.weather.source.includes('非即時氣象'));
assert.ok(state.blackout_until, '停電全城可見');

console.log(`test-city ALL PASS (citizens=${state.citizens_total} events=${state.recent_events.length} happiness=${state.happiness} tax=${state.tax_cans})`);
