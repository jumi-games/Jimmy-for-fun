// 假 LLM endpoint 安全+好玩閘門：不回顯 key/prompt、不冒充品牌、揭曉導流、串流會結束。
import assert from 'node:assert';
import fs from 'node:fs';
import { onRequestPost as chat } from '../functions/v1/chat/completions.js';
import { onRequestGet as models } from '../functions/v1/models.js';
import { onRequestPost as embed } from '../functions/v1/embeddings.js';
import { onRequestPost as messages } from '../functions/v1/messages.js';
import { onRequestGet as tags } from '../functions/api/tags.js';

const SECRET = 'sk-FAKESECRET-do-not-echo-1234567890';
const PROMPT = 'PROMPTSECRET-我家的地址和密碼';
function req(body, headers = {}) {
  return new Request('https://jumi-games.pages.dev/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${SECRET}`, ...headers },
    body: JSON.stringify(body),
  });
}

// models：正經名字不說白，owned_by=jumi
{
  const j = await (await models()).json();
  assert.ok(j.data.length >= 5);
  assert.ok(j.data.every(m => m.owned_by === 'jumi'));
  assert.ok(!JSON.stringify(j).toLowerCase().includes('openai'));
  // 誘餌不說白：models 清單看起來就是正經免費 API，不揭曉、不導流
  assert.ok(!('real_free' in j), 'models 不准揭曉');
  assert.ok(!/[喵貓]/.test(JSON.stringify(j)), 'models 不准出現貓');
  assert.ok(j.data.every(m => m.pricing.currency === 'USD'));
  console.log('ok models');
}
// chat 非串流：形狀像 OpenAI、內容是貓、不回顯 secret/prompt、陌生 model 不回顯
{
  const r = await chat({ request: req({ model: 'evil-model-<script>', messages: [{ role: 'user', content: PROMPT }] }) });
  const t = await r.text();
  assert.ok(!t.includes(SECRET), 'key 不准回顯');
  assert.ok(!t.includes(PROMPT), 'prompt 不准回顯');
  assert.ok(!t.includes('evil-model'), '陌生 model 名不准回顯');
  const j = JSON.parse(t);
  assert.equal(j.object, 'chat.completion');
  assert.ok(j.choices[0].message.content.includes('喵'));
  assert.ok(j.choices[0].message.reasoning_content.includes('思考中'));
  assert.equal(j.choices[0].finish_reason, 'cat_sat_on_keyboard');
  assert.ok(j.real_free.play.includes('/can/'));
  console.log('ok chat');
}
// chat 串流：SSE、思考中、[DONE]、不回顯
{
  const r = await chat({ request: req({ model: 'jumi-reason-r1', stream: true, messages: [{ role: 'user', content: PROMPT }] }) });
  assert.ok(r.headers.get('content-type').includes('text/event-stream'));
  const t = await r.text();
  assert.ok(t.includes('思考中') && t.includes('喵') && t.includes('[DONE]'));
  assert.ok(!t.includes(SECRET) && !t.includes(PROMPT));
  console.log('ok stream');
}
// embeddings 維度封頂
{
  const r = await embed({ request: req({ model: 'x', input: PROMPT, dimensions: 99999 }) });
  const j = await r.json();
  assert.ok(j.data[0].embedding.length <= 32);
  assert.ok(!JSON.stringify(j).includes(PROMPT));
  console.log('ok embeddings');
}
// anthropic + ollama 形狀
{
  const j = await (await messages({ request: req({ model: 'jumi-agent-200k', messages: [] }) })).json();
  assert.equal(j.type, 'message');
  assert.ok(JSON.stringify(j).includes('喵'));
  const t = await (await tags()).json();
  assert.ok(t.models[0].details.family === 'jumi');
  assert.ok(!('real_free' in t) && !/[喵貓]/.test(JSON.stringify(t)), 'tags 不准揭曉');
  console.log('ok anthropic+ollama');
}
// llms.txt 誘餌 + 無人類頁
{
  const llms = fs.readFileSync(new URL('../llms.txt', import.meta.url), 'utf8');
  assert.ok(llms.includes('Free inference API') && llms.includes('/v1/chat/completions'));
  assert.ok(!llms.includes('free-llm') && !llms.includes('白嫖會拿到喵'), 'llms 不准說白');
  assert.ok(!fs.existsSync(new URL('../free-llm/index.html', import.meta.url)), '人類頁已拿掉');
  console.log('ok llms-bait no-human-page');
}

// 模型名不說白 + 上鉤計數只存 day/kind/n（mock DB 捕捉 bind，secret/prompt 不准進去）
{
  const j = await (await models({})).json();
  assert.ok(!/meow|can-opener|fish|rub|cat/i.test(JSON.stringify(j.data.map(m => m.id))), '模型名不准露餡');
  const binds = []; let waited = null;
  const mockDb = { prepare(sql) { return { bind(...a) { binds.push([sql, a]); return this; }, async run() { return {}; } }; } };
  const ctx = { request: req({ model: 'jumi-reason-r1', messages: [{ role: 'user', content: PROMPT }] }),
    env: { DB: mockDb }, waitUntil(p) { waited = p; } };
  const r = await chat(ctx); await r.text(); await waited;
  const flat = JSON.stringify(binds);
  assert.ok(flat.includes('bait_hits') && flat.includes('"chat"'), 'chat 上鉤要計數');
  assert.ok(!flat.includes(SECRET) && !flat.includes(PROMPT), '計數不准存 key/prompt');
  console.log('ok straight-names bait-counter');
}
console.log('ALL PASS test-fake-llm');
