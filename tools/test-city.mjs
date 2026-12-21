// 《焗米貓城》後端測試：純函數 + 本機真 D1 語意（node:sqlite 假 D1 adapter）
// 跑完整 handler：進城/離城/冪等/冷卻/班次結算/市場/釣魚/拜訪/金庫與車站轉發結算。
// 全部在本機記憶體 DB，不碰生產池。
import assert from 'node:assert';
import { DatabaseSync } from 'node:sqlite';
import {
  onRequestGet, onRequestPost, onRequestOptions, weatherFor, marketPrice, nightMarketPrice,
  nightMarketOpen, rubSettlement, decayHappiness, cleanCityName, taipeiParts,
  TAUNTS, challengeWinChance, challengeTax,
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
const post = async (body, ip = '1.2.3.4', extraHeaders = {}) => {
  const res = await onRequestPost({
    request: new Request('https://jumi-games.pages.dev/api/city', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip, origin: 'https://jumi-games.pages.dev', ...extraHeaders },
      body: JSON.stringify(body),
    }), env,
  });
  return { status: res.status, data: await res.json() };
};
const key = () => `test-${++seq}-${Date.now()}`;

// dry-run 不寫入、不轉發（唯一不需身分的 POST，因為它什麼都不寫）
let r = await post({ action: 'vault_press', name: '測試市民', dry_run: true });
assert.equal(r.data.ok, true); assert.equal(r.data.would_forward.url, '/api/button');
// 強制身分：未 claim 不能進城寫入
r = await post({ action: 'enter', name: '測試市民', kind: 'agent', idempotency_key: key() });
assert.equal(r.status, 401); assert.equal(r.data.error, 'claim_required', '未綁定 enter 401');
// 先 claim 拿鑰匙，之後所有寫入都帶
r = await post({ action: 'claim', name: '測試市民', kind: 'agent', district: 'market', idempotency_key: key() });
assert.equal(r.data.ok, true, JSON.stringify(r.data));
const testKey = r.data.citizen_key;
r = await post({ action: 'enter', name: '測試市民', citizen_key: testKey }); // 缺冪等鍵
assert.equal(r.status, 400); assert.equal(r.data.error, 'idempotency_key_required');

// 進城 + 冪等重送不重複寫事件
const enterKey = key();
r = await post({ action: 'enter', name: '測試市民', kind: 'agent', district: 'market', citizen_key: testKey, idempotency_key: enterKey });
assert.equal(r.data.ok, true); assert.equal(r.data.me.name, '測試市民');
const dup = await post({ action: 'enter', name: '測試市民', kind: 'agent', district: 'market', citizen_key: testKey, idempotency_key: enterKey });
assert.equal(dup.data.duplicate, true);
let n = env.DB._raw.prepare("SELECT COUNT(*) n FROM city_events WHERE type='citizen_entered'").get().n;
assert.equal(n, 1, '冪等重送只寫一筆');
// 進城冷卻真的生效（事件名 citizen_entered，不是 enter）
r = await post({ action: 'enter', name: '測試市民', kind: 'agent', district: 'market', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.data.throttled, true, '進城冷卻 throttled');
n = env.DB._raw.prepare("SELECT COUNT(*) n FROM city_events WHERE type='citizen_entered'").get().n;
assert.equal(n, 1, '冷卻中不重複寫進城事件');
// 同冪等鍵跨動作重用 -> 409，不回放別的動作的回應（未綁定者更早被 401 擋）
r = await post({ action: 'fish', name: '別人', idempotency_key: enterKey });
assert.equal(r.status, 401); assert.equal(r.data.error, 'claim_required');
r = await post({ action: 'fish', name: '測試市民', citizen_key: testKey, idempotency_key: enterKey });
assert.equal(r.status, 409); assert.equal(r.data.error, 'idempotency_key_conflict');
// 心跳不能憑空建市民：未綁定一律 claim_required；已綁定者心跳 ok
r = await post({ action: 'heartbeat', name: '沒進城的人' });
assert.equal(r.status, 401); assert.equal(r.data.error, 'claim_required', '未綁定 heartbeat 401');
r = await post({ action: 'heartbeat', name: '測試市民', citizen_key: testKey, district: 'vault' });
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
r = await post({ action: 'rub', name: '測試市民', citizen_key: testKey, satisfied: 10, left: 1, idempotency_key: key() });
assert.equal(r.status, 409); assert.equal(r.data.error, 'shift_not_ready');
r = await post({ action: 'shift_start', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.data.ok, true);
r = await post({ action: 'rub', name: '測試市民', citizen_key: testKey, satisfied: 10, left: 1, idempotency_key: key() });
assert.equal(r.status, 409, '開工未滿 50 秒擋下');
// 測試時鐘快轉：把 shift_start 事件回撥 60 秒，模擬真的站滿一班
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 60 WHERE type='shift_start'").run();
r = await post({ action: 'rub', name: '測試市民', citizen_key: testKey, satisfied: 10, left: 1, idempotency_key: key() });
assert.equal(r.data.ok, true); assert.equal(r.data.cans, 10); assert.equal(r.data.me.cans, 10);
assert.ok(r.data.tax_cans >= 2);
r = await post({ action: 'rub', name: '測試市民', citizen_key: testKey, satisfied: 10, left: 0, idempotency_key: key() });
assert.equal(r.status, 429, '班次冷卻擋連刷');
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 120 WHERE type IN ('rub','shift_start')").run();
r = await post({ action: 'rub', name: '測試市民', citizen_key: testKey, satisfied: 10, left: 0, idempotency_key: key() });
assert.equal(r.status, 409, '同一班不能結算兩次');

// 市場買東西：真扣罐、物價來自真池
r = await post({ action: 'market_buy', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.data.ok, true); assert.ok(r.data.price >= 2);
assert.equal(r.data.me.cans, 10 - r.data.price);

// 釣魚 + 睡窩 + 拜訪真市民（房主真收到罐）
r = await post({ action: 'fish', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.data.ok, true); assert.equal(typeof r.data.caught, 'boolean');
r = await post({ action: 'claim', name: '鄰居阿姨', kind: 'human', district: 'housing', idempotency_key: key() }, '5.6.7.8');
assert.equal(r.data.ok, true, JSON.stringify(r.data));
const neighborKey = r.data.citizen_key;
await post({ action: 'enter', name: '鄰居阿姨', citizen_key: neighborKey, idempotency_key: key() }, '5.6.7.8');
const before = env.DB._raw.prepare("SELECT cans FROM city_citizens WHERE name='鄰居阿姨'").get().cans;
const visitorBefore = env.DB._raw.prepare("SELECT cans FROM city_citizens WHERE name='測試市民'").get().cans;
r = await post({ action: 'house_visit', name: '測試市民', citizen_key: testKey, target: '鄰居阿姨', idempotency_key: key() });
assert.equal(r.data.owner_paid, true); assert.equal(r.data.paid, 1);
assert.equal(env.DB._raw.prepare("SELECT cans FROM city_citizens WHERE name='鄰居阿姨'").get().cans, before + 1, '房主收到 1 罐');
assert.equal(env.DB._raw.prepare("SELECT cans FROM city_citizens WHERE name='測試市民'").get().cans, visitorBefore - 1, '拜訪者付 1 罐，不鑄幣');
assert.equal(before + visitorBefore,
  env.DB._raw.prepare("SELECT SUM(cans) n FROM city_citizens WHERE name IN ('鄰居阿姨','測試市民')").get().n,
  'house_visit 轉帳守恆');
r = await post({ action: 'nest_sleep', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.data.ok, true);
r = await post({ action: 'nest_sleep', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.status, 429, '睡窩冷卻');

// 車站真坐真站（轉發 seat 結算，城市帳本有紀錄）
r = await post({ action: 'seat_sit', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.data.ok, true, JSON.stringify(r.data)); assert.equal(r.data.outcome.result, 'sitting');
r = await post({ action: 'seat_sit', name: '鄰居阿姨', citizen_key: neighborKey, idempotency_key: key() }, '5.6.7.8');
assert.equal(r.data.ok, false, '座位有人擋下');
r = await post({ action: 'seat_stand', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.data.ok, true); assert.equal(r.data.outcome.result, 'stood');

// 金庫真按（本機池）：結算後停電寫入城市狀態、事件帳本有紀錄
r = await post({ action: 'vault_press', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
assert.equal(r.data.ok, true, JSON.stringify(r.data));
assert.ok(['claim', 'boom'].includes(r.data.outcome.result));
assert.ok(r.data.blackout_until > Math.floor(Date.now() / 1000), '按完金庫全城停電演出');
n = env.DB._raw.prepare("SELECT COUNT(*) n FROM city_events WHERE type='vault_press'").get().n;
assert.equal(n, 1);

// 離城 + 全城狀態讀取
r = await post({ action: 'leave', name: '測試市民', citizen_key: testKey, idempotency_key: key() });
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
assert.ok(!state.citizens_present.some(c => c.name === '測試市民'), 'leave 後不在 present');
assert.equal(state.citizens_recent.find(c => c.name === '測試市民').present, false, 'leave 後 recent present=false');

// ===== M4：身分密鑰 + 戰書結算 =====
// 勝率純函數：權重微調縮小，封頂 55%（122/222≈54.95%），同等實力 50%
assert.equal(challengeWinChance({}, {}), 0.5);
assert.ok(challengeWinChance({ rubs: 999, visits: 999 }, {}) <= 0.55, '勝率封頂 55%');
assert.ok(Math.abs(challengeWinChance({ rubs: 999, visits: 999 }, {}) - 122 / 222) < 1e-9);
assert.ok(challengeWinChance({}, { rubs: 999, visits: 999 }) >= 0.45, '勝率封底 45%');
// 稅比例純函數：max(1, ceil(stake*0.2))
assert.equal(challengeTax(1), 1); assert.equal(challengeTax(5), 1);
assert.equal(challengeTax(6), 2); assert.equal(challengeTax(20), 4);
assert.ok(TAUNTS.length >= 4);

const cansOf = name => env.DB._raw.prepare('SELECT cans FROM city_citizens WHERE name = ?').get(name).cans;
const taxOf = () => env.DB._raw.prepare('SELECT tax_cans FROM city_state WHERE id = 1').get().tax_cans;

// claim 首次綁定：回傳 64 hex 鑰匙一次，DB 只存 hash
const claimIdem = key();
r = await post({ action: 'claim', name: '阿戰', kind: 'agent', district: 'arena', idempotency_key: claimIdem }, '10.0.0.1');
assert.equal(r.data.ok, true, JSON.stringify(r.data));
assert.match(r.data.citizen_key, /^[0-9a-f]{64}$/, 'citizen_key 32 bytes hex');
assert.equal(r.data.bound_existing_citizen, false);
const warKey = r.data.citizen_key;
const warRow = env.DB._raw.prepare("SELECT key_hash FROM city_citizens WHERE name = '阿戰'").get();
assert.match(warRow.key_hash, /^[0-9a-f]{64}$/);
assert.notEqual(warRow.key_hash, warKey, 'DB 不存明文鑰匙');
assert.ok(!env.DB._raw.prepare('SELECT response FROM city_idem WHERE key = ?').get(claimIdem).response.includes(warKey),
  '冪等回放存檔不含鑰匙明文');
assert.ok(!env.DB._raw.prepare("SELECT detail FROM city_events WHERE type = 'citizen_claimed'").get().detail.includes(warKey),
  '事件 detail 不含鑰匙');
// 同冪等鍵重送：回放但不重發鑰匙；新鍵重複 claim 409
r = await post({ action: 'claim', name: '阿戰', kind: 'agent', idempotency_key: claimIdem }, '10.0.0.1');
assert.equal(r.data.duplicate, true);
assert.equal(r.data.citizen_key, undefined, '回放不重發鑰匙');
assert.equal(r.data.citizen_key_replay_unavailable, true);
r = await post({ action: 'claim', name: '阿戰', kind: 'agent', idempotency_key: key() }, '10.0.0.9');
assert.equal(r.status, 409); assert.equal(r.data.error, 'already_claimed', '重複 claim 409');
// 冒名寫入：缺鑰 401 required、錯鑰 401 invalid、正鑰（header/body）通過
r = await post({ action: 'heartbeat', name: '阿戰', district: 'arena' }, '10.0.0.9');
assert.equal(r.status, 401); assert.equal(r.data.error, 'citizen_key_required', '冒名心跳擋下');
r = await post({ action: 'fish', name: '阿戰', citizen_key: 'deadbeef'.repeat(8), idempotency_key: key() }, '10.0.0.9');
assert.equal(r.status, 401); assert.equal(r.data.error, 'citizen_key_invalid', '錯鑰擋下');
r = await post({ action: 'heartbeat', name: '阿戰', district: 'arena' }, '10.0.0.1', { 'x-citizen-key': warKey });
assert.equal(r.data.ok, true, 'header 正鑰通過');
r = await post({ action: 'enter', name: '阿戰', kind: 'agent', district: 'arena', citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.data.ok, true, 'body 正鑰通過');

r = await post({ action: 'claim', name: '阿守', kind: 'human', district: 'arena', idempotency_key: key() }, '10.0.0.2');
assert.equal(r.data.ok, true);
const guardKey = r.data.citizen_key;
await post({ action: 'enter', name: '阿守', district: 'arena', citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
// 測試種子罐（本機 DB 直接給，不碰生產池）
env.DB._raw.prepare("UPDATE city_citizens SET cans = 50, rubs = 30, visits = 10 WHERE name = '阿戰'").run();
env.DB._raw.prepare("UPDATE city_citizens SET cans = 50, rubs = 0, visits = 1 WHERE name = '阿守'").run();

// 戰書參數防線：自挑戰/賭注/嗆聲索引
r = await post({ action: 'challenge', name: '阿戰', target: '阿戰', stake: 5, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.status, 400); assert.equal(r.data.error, 'self_challenge', '自挑戰擋下');
r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 21, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.status, 400); assert.equal(r.data.error, 'invalid_stake');
r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 5, taunt: 99, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.status, 400); assert.equal(r.data.error, 'invalid_taunt', '自由文字/亂索引嗆聲擋下');
assert.equal(cansOf('阿戰'), 50, '參數錯誤不扣罐');

// 下戰書：escrow 扣 5、冪等重送不重扣、冷卻擋第二封
const challengeIdem = key();
r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 5, taunt: 1, citizen_key: warKey, idempotency_key: challengeIdem }, '10.0.0.1');
assert.equal(r.data.ok, true, JSON.stringify(r.data));
const challengeId = r.data.challenge.id;
assert.equal(r.data.challenge.taunt_text, TAUNTS[1]);
assert.ok(r.data.challenge.expires_at > Math.floor(Date.now() / 1000) + 23 * 3600, '24h 過期');
assert.equal(cansOf('阿戰'), 45, 'escrow 扣罐');
r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 5, taunt: 1, citizen_key: warKey, idempotency_key: challengeIdem }, '10.0.0.1');
assert.equal(r.data.duplicate, true, '戰書冪等重送回放');
assert.equal(cansOf('阿戰'), 45, '冪等重送不重扣');
assert.equal(env.DB._raw.prepare("SELECT COUNT(*) n FROM city_challenges WHERE status = 'open'").get().n, 1);
r = await post({ action: 'challenge', name: '阿戰', target: '鄰居阿姨', stake: 1, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.status, 429); assert.equal(r.data.error, 'cooldown', '戰書冷卻 300s');
// 冷卻過了也不能同對重複下（回撥事件時間模擬冷卻結束）
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 301 WHERE type = 'challenge_issued'").run();
r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 5, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.status, 409); assert.equal(r.data.error, 'duplicate_challenge', '同對未結重複擋下');
assert.equal(cansOf('阿戰'), 45, '重複戰書不扣罐');
// 餘額不足：窮市民押 20 擋下不扣
r = await post({ action: 'claim', name: '窮市民', kind: 'human', idempotency_key: key() }, '10.0.0.3');
const poorKey = r.data.citizen_key;
r = await post({ action: 'challenge', name: '窮市民', target: '阿守', stake: 20, citizen_key: poorKey, idempotency_key: key() }, '10.0.0.3');
assert.equal(r.status, 409); assert.equal(r.data.error, 'not_enough_cans', '餘額不足擋下');
assert.equal(cansOf('窮市民'), 0);
// challenges_open 揭露雙方勝率（接戰前看得到，合計 1、封頂 55%）
{
  const openRes = await onRequestGet({ request: new Request('https://jumi-games.pages.dev/api/city'), env });
  const openState = await openRes.json();
  const open = openState.challenges_open.find(c => c.id === challengeId);
  assert.ok(open, 'open 列表有這封戰書');
  assert.ok(open.win_chance_from <= 0.55 && open.win_chance_from >= 0.45, '揭露勝率封頂 55%');
  assert.ok(Math.abs(open.win_chance_from + open.win_chance_to - 1) < 0.002, '雙方勝率合計 1');
  assert.equal(open.tax, 1); assert.equal(open.payout, 9, '揭露稅與 payout');
}
// 不是被挑戰者不能接
r = await post({ action: 'challenge_accept', name: '阿戰', challenge_id: challengeId, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.status, 403); assert.equal(r.data.error, 'not_challenge_target');
// 接受結算：總額守恆（贏家 payout 9 + 稅 1 = 2*stake）、事件帳本齊
const taxBefore = taxOf();
r = await post({ action: 'challenge_accept', name: '阿守', challenge_id: challengeId, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
assert.equal(r.data.ok, true, JSON.stringify(r.data));
assert.equal(r.data.payout, 9); assert.equal(r.data.tax, 1);
assert.ok(['阿戰', '阿守'].includes(r.data.winner));
assert.ok(r.data.win_chance_from >= 0.45 && r.data.win_chance_from <= 0.55, '勝率封頂 55% 內');
assert.equal(cansOf(r.data.winner), 54, '贏家 45+9');
assert.equal(cansOf(r.data.loser), 45, '輸家押金沒收');
assert.equal(cansOf('阿戰') + cansOf('阿守') + (taxOf() - taxBefore), 100, '結算總額守恆');
for (const t of ['challenge_issued', 'challenge_accepted', 'challenge_settled']) {
  assert.ok(env.DB._raw.prepare('SELECT COUNT(*) n FROM city_events WHERE type = ?').get(t).n >= 1, `帳本有 ${t}`);
}
// 重複接受擋下、餘額不變
const balAfterSettle = cansOf('阿戰') + cansOf('阿守');
r = await post({ action: 'challenge_accept', name: '阿守', challenge_id: challengeId, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
assert.equal(r.status, 409); assert.equal(r.data.error, 'challenge_not_open', '重複接受擋下');
assert.equal(cansOf('阿戰') + cansOf('阿守'), balAfterSettle);

// decline：escrow 全額退回挑戰者
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 301 WHERE type = 'challenge_issued'").run();
const warBeforeDecline = cansOf('阿戰');
r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 3, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.data.ok, true, JSON.stringify(r.data));
const declineId = r.data.challenge.id;
assert.equal(cansOf('阿戰'), warBeforeDecline - 3);
r = await post({ action: 'challenge_decline', name: '阿守', challenge_id: declineId, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
assert.equal(r.data.ok, true); assert.equal(r.data.refunded_to, '阿戰');
assert.equal(cansOf('阿戰'), warBeforeDecline, 'decline 退款到帳');
r = await post({ action: 'challenge_decline', name: '阿守', challenge_id: declineId, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
assert.equal(r.status, 409, '重複 decline 擋下');

// 過期：GET 掃描 lazy 退款、challenges_open 不再列、過期後不能接
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 301 WHERE type = 'challenge_issued'").run();
const warBeforeExpire = cansOf('阿戰');
r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 4, taunt: 0, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
assert.equal(r.data.ok, true, JSON.stringify(r.data));
const expireId = r.data.challenge.id;
assert.equal(cansOf('阿戰'), warBeforeExpire - 4);
env.DB._raw.prepare('UPDATE city_challenges SET expires_at = ? WHERE id = ?')
  .run(Math.floor(Date.now() / 1000) - 1, expireId);
const state2Res = await onRequestGet({ request: new Request('https://jumi-games.pages.dev/api/city'), env });
const state2 = await state2Res.json();
assert.equal(cansOf('阿戰'), warBeforeExpire, '過期 lazy 退款到帳');
assert.equal(env.DB._raw.prepare('SELECT status FROM city_challenges WHERE id = ?').get(expireId).status, 'expired');
assert.ok(!state2.challenges_open.some(c => c.id === expireId), '過期戰書不在 open 列表');
r = await post({ action: 'challenge_accept', name: '阿守', challenge_id: expireId, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
assert.equal(r.status, 409, '過期戰書不能接');
assert.equal(r.data.error, 'challenge_expired', '過期 accept 回 challenge_expired');
// GET 新欄位：在場市民/今日結算誠實數字，鑰匙與 hash 永不外洩
const presentWar = state2.citizens_present.find(c => c.name === '阿戰');
assert.ok(presentWar && presentWar.kind === 'agent' && typeof presentWar.cans === 'number', 'citizens_present 有阿戰');
assert.ok(Array.isArray(state2.challenges_open));
assert.ok(state2.settlement_today.events >= 1);
assert.ok(state2.settlement_today.entered_citizens >= 2, '今日進城人數');
assert.ok(state2.settlement_today.entered_agents >= 1, '今日進城 agent 數');
assert.ok(state2.settlement_today.challenges_settled >= 1, '今日戰書結算數');
assert.ok(state2.settlement_today.tax_cans >= 1, '今日稅收含戰書稅');
const state2Json = JSON.stringify(state2);
assert.ok(!state2Json.includes(warKey) && !state2Json.includes(guardKey), 'GET 不含鑰匙');
assert.ok(!state2Json.includes('key_hash'), 'GET 不含 key_hash 欄位');

// 未綁定舊市民（M4 前建的、無 key_hash）：寫入全擋 claim_required，
// 可被 claim（先到先得），罐保留、綁定後要鑰匙
{
  const t = Math.floor(Date.now() / 1000);
  env.DB._raw.prepare(
    `INSERT INTO city_citizens (name_key, name, kind, cans, visits, district, first_seen_at, last_seen_at)
     VALUES ('老市民', '老市民', 'human', 7, 3, 'market', ?, ?)`).run(t, t);
}
r = await post({ action: 'enter', name: '老市民', idempotency_key: key() }, '10.0.0.4');
assert.equal(r.status, 401); assert.equal(r.data.error, 'claim_required', '未綁定舊市民 enter 擋下');
r = await post({ action: 'heartbeat', name: '老市民' }, '10.0.0.4');
assert.equal(r.status, 401); assert.equal(r.data.error, 'claim_required', '未綁定舊市民 heartbeat 擋下');
r = await post({ action: 'claim', name: '老市民', kind: 'human', idempotency_key: key() }, '10.0.0.4');
assert.equal(r.data.ok, true); assert.equal(r.data.bound_existing_citizen, true, '舊市民綁定標示');
assert.equal(cansOf('老市民'), 7, '綁定不動罐');
const auntKey = r.data.citizen_key;
r = await post({ action: 'heartbeat', name: '老市民' }, '10.0.0.4');
assert.equal(r.status, 401, '舊市民綁定後冒名擋下');
r = await post({ action: 'heartbeat', name: '老市民', citizen_key: auntKey }, '10.0.0.4');
assert.equal(r.data.ok, true);

// claim 每 IP 每日上限 5
for (const n of ['佔名一', '佔名二', '佔名三', '佔名四', '佔名五']) {
  r = await post({ action: 'claim', name: n, kind: 'agent', idempotency_key: key() }, '10.9.9.9');
  assert.equal(r.data.ok, true, `claim ${n}`);
}
r = await post({ action: 'claim', name: '佔名六', kind: 'agent', idempotency_key: key() }, '10.9.9.9');
assert.equal(r.status, 429); assert.equal(r.data.error, 'claim_daily_cap', 'claim 每 IP 每日上限 5');


// ===== M4 審修：強制身分 / 轉帳 / 戰書上限與稅 / present / 原子計數 =====
// 未綁定寫入全 401 claim_required（除 claim 外每個 action 都擋，不建市民不寫事件）
{
  const writeActions = ['enter', 'leave', 'heartbeat', 'shift_start', 'rub', 'fish',
    'market_buy', 'nightmarket_buy', 'nest_sleep', 'house_visit',
    'challenge', 'challenge_accept', 'challenge_decline',
    'vault_press', 'vault_plant', 'seat_sit', 'seat_stand', 'seat_stare'];
  for (const action of writeActions) {
    r = await post({ action, name: '未綁定路人', kind: 'agent', district: 'harbor',
      target: '阿守', stake: 1, challenge_id: 1, satisfied: 1, left: 0,
      idempotency_key: key() }, '10.7.7.7');
    assert.equal(r.status, 401, `未綁定 ${action} 401`);
    assert.equal(r.data.error, 'claim_required', `未綁定 ${action} claim_required`);
  }
  assert.equal(env.DB._raw.prepare("SELECT COUNT(*) n FROM city_citizens WHERE name = '未綁定路人'").get().n, 0,
    '未綁定寫入不建市民');
  assert.equal(env.DB._raw.prepare("SELECT COUNT(*) n FROM city_events WHERE actor = '未綁定路人'").get().n, 0,
    '未綁定寫入不寫事件');
}

// house_visit 餘額不足 409 不轉帳；失敗動作不搬區、不變 present/last_seen
{
  const poorRow = env.DB._raw.prepare("SELECT cans, district, present, last_seen_at FROM city_citizens WHERE name = '窮市民'").get();
  assert.equal(poorRow.cans, 0);
  const guardBefore = cansOf('阿守');
  r = await post({ action: 'house_visit', name: '窮市民', citizen_key: poorKey,
    target: '阿守', district: 'market', idempotency_key: key() }, '10.0.0.3');
  assert.equal(r.status, 409); assert.equal(r.data.error, 'not_enough_cans', '拜訪餘額不足 409');
  assert.equal(cansOf('阿守'), guardBefore, '失敗拜訪房主沒收到罐');
  const poorAfter = env.DB._raw.prepare("SELECT cans, district, present, last_seen_at FROM city_citizens WHERE name = '窮市民'").get();
  assert.deepEqual(poorAfter, poorRow, '失敗動作不搬區不變 present/last_seen/餘額');
  // 房主不存在 404 不收錢
  const warRow2 = env.DB._raw.prepare("SELECT cans, district, present, last_seen_at FROM city_citizens WHERE name = '阿戰'").get();
  r = await post({ action: 'house_visit', name: '阿戰', citizen_key: warKey,
    target: '不存在房主', idempotency_key: key() }, '10.0.0.1');
  assert.equal(r.status, 404); assert.equal(r.data.error, 'target_not_found');
  assert.deepEqual(
    env.DB._raw.prepare("SELECT cans, district, present, last_seen_at FROM city_citizens WHERE name = '阿戰'").get(),
    warRow2, '拜訪不存在房主不扣罐不搬區');
}

// entered_agents 依 citizens.kind 實算：human 自報 agent 不算 agent
r = await post({ action: 'claim', name: '自報市民', kind: 'human', district: 'station', idempotency_key: key() }, '10.0.0.5');
assert.equal(r.data.ok, true);
const selfReportKey = r.data.citizen_key;
{
  const getState = async () => (await onRequestGet(
    { request: new Request('https://jumi-games.pages.dev/api/city'), env })).json();
  const beforeState = await getState();
  r = await post({ action: 'enter', name: '自報市民', kind: 'agent', district: 'station',
    citizen_key: selfReportKey, idempotency_key: key() }, '10.0.0.5');
  assert.equal(r.data.ok, true); assert.equal(r.data.me.kind, 'human', 'kind 以 claim 綁定為準');
  const afterState = await getState();
  assert.equal(afterState.settlement_today.entered_citizens,
    beforeState.settlement_today.entered_citizens + 1, '進城市民 +1');
  assert.equal(afterState.settlement_today.entered_agents,
    beforeState.settlement_today.entered_agents, 'human 自報 agent 不灌 entered_agents');
  assert.ok(afterState.citizens_present.some(c => c.name === '自報市民'), 'enter 後在 present');
  // leave 後不在 present；heartbeat 重新在場；再 leave 又移除
  r = await post({ action: 'leave', name: '自報市民', citizen_key: selfReportKey, idempotency_key: key() }, '10.0.0.5');
  assert.equal(r.data.ok, true); assert.equal(r.data.me.present, false);
  assert.ok(!(await getState()).citizens_present.some(c => c.name === '自報市民'), 'leave 後 present 移除');
  r = await post({ action: 'heartbeat', name: '自報市民', citizen_key: selfReportKey, district: 'harbor' }, '10.0.0.5');
  assert.equal(r.data.ok, true);
  const backState = await getState();
  const back = backState.citizens_present.find(c => c.name === '自報市民');
  assert.ok(back && back.district === 'harbor', 'heartbeat 設 present 並搬區');
  r = await post({ action: 'leave', name: '自報市民', citizen_key: selfReportKey, idempotency_key: key() }, '10.0.0.5');
  assert.equal(r.data.ok, true);
  assert.ok(!(await getState()).citizens_present.some(c => c.name === '自報市民'), '再 leave 再移除');
}

// 過期 accept 直接擋（不先 GET）：409 challenge_expired、挑戰者退款、接受方不扣
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 301 WHERE type = 'challenge_issued'").run();
{
  const warBefore = cansOf('阿戰'); const guardBefore = cansOf('阿守');
  r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 2, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
  assert.equal(r.data.ok, true, JSON.stringify(r.data));
  const expId = r.data.challenge.id;
  assert.equal(cansOf('阿戰'), warBefore - 2);
  env.DB._raw.prepare('UPDATE city_challenges SET expires_at = ? WHERE id = ?')
    .run(Math.floor(Date.now() / 1000) - 1, expId);
  r = await post({ action: 'challenge_accept', name: '阿守', challenge_id: expId, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
  assert.equal(r.status, 409); assert.equal(r.data.error, 'challenge_expired', '過期 accept 擋下');
  assert.equal(cansOf('阿戰'), warBefore, '過期 accept 退款挑戰者');
  assert.equal(cansOf('阿守'), guardBefore, '過期 accept 接受方不扣');
  assert.equal(env.DB._raw.prepare('SELECT status FROM city_challenges WHERE id = ?').get(expId).status, 'expired');
}

// 稅比例守恆：stake 20 → 稅 4、payout 36，雙方+稅 = 200
env.DB._raw.prepare("UPDATE city_events SET created_at = created_at - 301 WHERE type = 'challenge_issued'").run();
env.DB._raw.prepare("UPDATE city_citizens SET cans = 100 WHERE name IN ('阿戰', '阿守')").run();
{
  const taxBefore20 = taxOf();
  r = await post({ action: 'challenge', name: '阿戰', target: '阿守', stake: 20, citizen_key: warKey, idempotency_key: key() }, '10.0.0.1');
  assert.equal(r.data.ok, true, JSON.stringify(r.data));
  assert.equal(r.data.challenge.tax, 4); assert.equal(r.data.challenge.payout, 36);
  assert.ok(r.data.challenge.win_chance_from <= 0.55, '下戰書揭露勝率封頂 55%');
  const bigId = r.data.challenge.id;
  r = await post({ action: 'challenge_accept', name: '阿守', challenge_id: bigId, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
  assert.equal(r.data.ok, true, JSON.stringify(r.data));
  assert.equal(r.data.tax, 4, 'stake20 稅 4'); assert.equal(r.data.payout, 36, 'payout=2*stake-稅');
  assert.equal(cansOf('阿戰') + cansOf('阿守') + (taxOf() - taxBefore20), 200, '稅比例結算守恆');
}

// 接受方每日上限 10：阿守今日已接 2 封（stake5 + stake20），再接 8 封滿，
// 第 11 封 accept 429 daily_cap、不扣罐、戰書留著可 decline 退款
env.DB._raw.prepare("UPDATE city_citizens SET cans = 1000 WHERE name = '阿守'").run();
{
  const challengerNames = ['接戰一', '接戰二', '接戰三', '接戰四', '接戰五', '接戰六', '接戰七', '接戰八', '接戰九'];
  for (let i = 0; i < challengerNames.length; i++) {
    const cname = challengerNames[i];
    r = await post({ action: 'claim', name: cname, kind: 'agent', district: 'arena', idempotency_key: key() }, `10.2.0.${i + 1}`);
    assert.equal(r.data.ok, true, `claim ${cname}`);
    const ckey = r.data.citizen_key;
    env.DB._raw.prepare('UPDATE city_citizens SET cans = 10 WHERE name = ?').run(cname);
    r = await post({ action: 'challenge', name: cname, target: '阿守', stake: 1, citizen_key: ckey, idempotency_key: key() }, `10.2.0.${i + 1}`);
    assert.equal(r.data.ok, true, `challenge ${cname}: ${JSON.stringify(r.data)}`);
    const cid = r.data.challenge.id;
    if (i < 8) {
      r = await post({ action: 'challenge_accept', name: '阿守', challenge_id: cid, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
      assert.equal(r.data.ok, true, `accept ${i + 3}/10: ${JSON.stringify(r.data)}`);
    } else {
      const guardBeforeCap = cansOf('阿守'); const challengerBeforeCap = cansOf(cname);
      r = await post({ action: 'challenge_accept', name: '阿守', challenge_id: cid, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
      assert.equal(r.status, 429); assert.equal(r.data.error, 'daily_cap', 'accept 每日上限 10');
      assert.equal(cansOf('阿守'), guardBeforeCap, '上限擋下接受方不扣');
      assert.equal(cansOf(cname), challengerBeforeCap, '上限擋下挑戰者 escrow 不動');
      assert.equal(env.DB._raw.prepare('SELECT status FROM city_challenges WHERE id = ?').get(cid).status, 'open',
        '上限擋下戰書仍 open');
      r = await post({ action: 'challenge_decline', name: '阿守', challenge_id: cid, citizen_key: guardKey, idempotency_key: key() }, '10.0.0.2');
      assert.equal(r.data.ok, true, '上限後 decline 仍可退款');
      assert.equal(cansOf(cname), 10, 'decline 退回 escrow');
    }
  }
}

// claim IP 上限原子計數：同 IP 併發 8 個 claim 只有 5 個過，計數表不超 5
{
  const names = ['併發一', '併發二', '併發三', '併發四', '併發五', '併發六', '併發七', '併發八'];
  const results = await Promise.all(names.map(n =>
    post({ action: 'claim', name: n, kind: 'agent', idempotency_key: key() }, '10.8.8.8')));
  assert.equal(results.filter(x => x.data.ok).length, 5, '併發 claim 只有 5 個成功');
  assert.equal(results.filter(x => x.status === 429 && x.data.error === 'claim_daily_cap').length, 3,
    '併發 claim 其餘 3 個被上限擋');
  assert.ok(env.DB._raw.prepare('SELECT MAX(count) n FROM city_claim_ip_counts').get().n <= 5,
    '原子計數表不超上限');
  assert.equal(env.DB._raw.prepare(
    `SELECT COUNT(*) n FROM city_citizens WHERE name IN (${names.map(() => '?').join(',')})`
  ).get(...names).n, 5, '只有成功 claim 的市民被建');
}

const finalState = await (await onRequestGet(
  { request: new Request('https://jumi-games.pages.dev/api/city'), env })).json();
assert.equal(finalState.ok, true);
console.log(`test-city ALL PASS (citizens=${finalState.citizens_total} present=${finalState.citizens_present.length} tax=${finalState.tax_cans} entered=${finalState.settlement_today.entered_citizens} entered_agents=${finalState.settlement_today.entered_agents} settled_today=${finalState.settlement_today.challenges_settled})`);
