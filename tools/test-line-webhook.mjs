// 《先不要傳》LINE webhook 離線測試：假 D1 + 假 reply，不打真 LINE。
import assert from 'node:assert';
import { classify, remainingText, verifySignature, handleEvent, HOLD_SECONDS }
  from '../functions/api/line-webhook.js';

assert.equal(classify('陪我'), 'stay');
assert.equal(classify('查看'), 'view');
assert.equal(classify('刪掉'), 'delete');
assert.equal(classify('說明'), 'help');
assert.equal(classify('我好想他'), 'seal');
assert.match(remainingText(3661), /1 小時/);

// 簽章：正確通過、竄改拒絕
const secret = 'test-secret', body = '{"events":[]}';
const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret),
  { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
const sig = btoa(String.fromCharCode(...new Uint8Array(
  await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body)))));
assert.equal(await verifySignature(secret, body, sig), true);
assert.equal(await verifySignature(secret, body + 'x', sig), false);
assert.equal(await verifySignature(secret, body, null), false);

// 假 D1（只支援本檔用到的 SQL 形狀）
function fakeDb() {
  const rows = [];
  return {
    rows,
    prepare(sql) {
      return {
        _args: [],
        bind(...a) { this._args = a; return this; },
        async run() {
          if (sql.startsWith('INSERT')) {
            rows.push({ user_id: this._args[0], body: this._args[1], sealed_at: this._args[2], unlock_at: this._args[3] });
            return { meta: { changes: 1 } };
          }
          if (sql.includes('sealed_at <')) {
            const before = rows.length;
            for (let i = rows.length - 1; i >= 0; i--) if (rows[i].sealed_at < this._args[0]) rows.splice(i, 1);
            return { meta: { changes: before - rows.length } };
          }
          if (sql.startsWith('DELETE')) {
            const before = rows.length;
            for (let i = rows.length - 1; i >= 0; i--) if (rows[i].user_id === this._args[0]) rows.splice(i, 1);
            return { meta: { changes: before - rows.length } };
          }
          return { meta: { changes: 0 } };
        },
        async all() { return { results: rows.filter(r => r.user_id === this._args[0]) }; },
      };
    },
  };
}
const sent = [];
const fetchFn = async (url, opts) => { sent.push(JSON.parse(opts.body)); return { ok: true }; };
const env = { DB: fakeDb(), LINE_CHANNEL_ACCESS_TOKEN: 'x' };
const ev = (text) => ({ type: 'message', replyToken: 'tok', source: { userId: 'U1' }, message: { type: 'text', text } });
const now = 1_800_000_000;

await handleEvent(env, ev('我好想傳給他'), now, fetchFn);
assert.equal(env.DB.rows.length, 1);
assert.equal(env.DB.rows[0].unlock_at, now + HOLD_SECONDS);
assert.match(sent.at(-1).messages[0].text, /封好了/);

await handleEvent(env, ev('查看'), now + 60, fetchFn);           // 未到 12 小時看不到
assert.match(sent.at(-1).messages[0].text, /還不能看/);
assert.ok(!sent.at(-1).messages.some(m => m.text.includes('我好想傳給他')));

await handleEvent(env, ev('查看'), now + HOLD_SECONDS + 1, fetchFn); // 到期才給看
assert.ok(sent.at(-1).messages.some(m => m.text.includes('我好想傳給他')));

await handleEvent(env, ev('陪我'), now, fetchFn);
assert.match(sent.at(-1).messages[0].text, /我在/);

await handleEvent(env, ev('刪掉'), now, fetchFn);
assert.equal(env.DB.rows.length, 0);
assert.match(sent.at(-1).messages[0].text, /刪了/);

console.log('test-line-webhook PASS');
