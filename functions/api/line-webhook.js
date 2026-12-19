// 《先不要傳》LINE bot webhook — POST /api/line-webhook
// 失戀的人把想傳給前任的話傳給焗米，封存 12 小時，期間看不到、傳不出去。
// 指令：陪我（呼吸陪伴）／查看（12 小時後才給看）／刪掉（立刻全刪）／說明
// 需要環境變數（Cloudflare Pages secrets，不進 repo）：
//   LINE_CHANNEL_SECRET       Messaging API channel secret（驗簽章）
//   LINE_CHANNEL_ACCESS_TOKEN Messaging API channel access token（回覆）
// 沒設定時回 503，不假裝通。訊息只存 D1 hold_messages，7 天自動清，刪掉即刪。
export const HOLD_SECONDS = 12 * 3600;
export const RETAIN_SECONDS = 7 * 24 * 3600;
export const TEXT_MAX = 2000;

const QUICK = {
  items: [
    { type: 'action', action: { type: 'message', label: '陪我待著', text: '陪我' } },
    { type: 'action', action: { type: 'message', label: '查看封存', text: '查看' } },
    { type: 'action', action: { type: 'message', label: '全部刪掉', text: '刪掉' } },
  ],
};
const msg = (text, quick = true) => ({ type: 'text', text, ...(quick ? { quickReply: QUICK } : {}) });

export function classify(text) {
  const t = (text || '').trim();
  if (/^(陪我|陪我待著|陪陪我)$/.test(t)) return 'stay';
  if (/^(查看|查看封存|我的封存|打開)$/.test(t)) return 'view';
  if (/^(刪掉|全部刪掉|刪除|清空)$/.test(t)) return 'delete';
  if (/^(說明|help|你好|嗨|hi)$/i.test(t)) return 'help';
  return 'seal';
}

export function remainingText(sec) {
  if (sec <= 0) return '時間到了';
  const h = Math.floor(sec / 3600), m = Math.ceil((sec % 3600) / 60);
  return h > 0 ? `還剩約 ${h} 小時 ${m} 分` : `還剩約 ${m} 分鐘`;
}

export async function verifySignature(secret, bodyText, signature) {
  if (!secret || !signature) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(bodyText));
  const expected = btoa(String.fromCharCode(...new Uint8Array(mac)));
  if (expected.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}

async function ensureTable(db) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS hold_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL, body TEXT NOT NULL,
    sealed_at INTEGER NOT NULL, unlock_at INTEGER NOT NULL)`).run();
}

async function reply(env, replyToken, messages, fetchFn) {
  if (!replyToken) return;
  await fetchFn('https://api.line.me/v2/bot/message/reply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}` },
    body: JSON.stringify({ replyToken, messages: messages.slice(0, 5) }),
  });
}

export async function handleEvent(env, event, now, fetchFn = fetch) {
  const userId = event?.source?.userId;
  if (!userId) return;
  if (event.type === 'follow') {
    return reply(env, event.replyToken, [msg(
      '喵，我是焗米。\n想傳給他的話，先傳給我，我幫你封存 12 小時。\n哭可以，罵可以。先不要傳。')], fetchFn);
  }
  if (event.type !== 'message' || event.message?.type !== 'text') {
    if (event.replyToken) return reply(env, event.replyToken,
      [msg('我只收文字。想說的話打給我，我幫你封起來。')], fetchFn);
    return;
  }
  const text = event.message.text || '';
  const db = env.DB;
  await db.prepare('DELETE FROM hold_messages WHERE sealed_at < ?').bind(now - RETAIN_SECONDS).run();
  const kind = classify(text);
  if (kind === 'help') return reply(env, event.replyToken, [msg(
    '把想傳給他的話直接傳給我，我封存 12 小時，期間你看不到。\n「陪我」我陪你待著；「查看」時間到才打開；「刪掉」立刻全刪，不留。')], fetchFn);
  if (kind === 'stay') return reply(env, event.replyToken, [msg(
    '好，我在。不用回我。\n慢慢吸氣……吐氣……先喝一口水。\n想罵人就打給我，我封起來，他看不到。')], fetchFn);
  if (kind === 'delete') {
    const r = await db.prepare('DELETE FROM hold_messages WHERE user_id = ?').bind(userId).run();
    const n = r?.meta?.changes ?? 0;
    return reply(env, event.replyToken, [msg(n > 0
      ? `刪了，${n} 封全刪乾淨。喵，你做到了。`
      : '這裡沒有封存的東西。乾淨的，喵。')], fetchFn);
  }
  if (kind === 'view') {
    const rows = (await db.prepare(
      'SELECT body, unlock_at FROM hold_messages WHERE user_id = ? ORDER BY sealed_at ASC')
      .bind(userId).all()).results || [];
    if (!rows.length) return reply(env, event.replyToken, [msg('沒有封存的東西。今晚先好好睡，喵。')], fetchFn);
    const locked = rows.filter(r => r.unlock_at > now);
    if (locked.length) return reply(env, event.replyToken, [msg(
      `還不能看，${remainingText(Math.max(...locked.map(r => r.unlock_at)) - now)}。\n這是昨晚的你拜託我的。先陪我待著，或直接刪掉。`)], fetchFn);
    const out = [msg('時間到了。這是你昨晚想傳的話：', false)];
    for (const r of rows.slice(0, 3)) out.push(msg(r.body.slice(0, 1000), false));
    out.push(msg('看完自己決定：刪掉、明天再看、或改傳給朋友。我不幫你傳給他，喵。'));
    return reply(env, event.replyToken, out, fetchFn);
  }
  // seal
  if ([...text].length > TEXT_MAX) return reply(env, event.replyToken,
    [msg(`太長了，我一次封 ${TEXT_MAX} 字。分段傳給我也可以。`)], fetchFn);
  await db.prepare('INSERT INTO hold_messages (user_id, body, sealed_at, unlock_at) VALUES (?, ?, ?, ?)')
    .bind(userId, text, now, now + HOLD_SECONDS).run();
  return reply(env, event.replyToken, [msg(
    '封好了，12 小時後才打得開。他看不到，我也不會傳。\n先喝水、吃點東西。想哭就哭，我陪你待著，喵。')], fetchFn);
}

export async function onRequestPost({ request, env }) {
  if (!env.LINE_CHANNEL_SECRET || !env.LINE_CHANNEL_ACCESS_TOKEN || !env.DB) {
    return new Response(JSON.stringify({ ok: false, error: 'line_not_configured' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } });
  }
  const bodyText = await request.text();
  const ok = await verifySignature(env.LINE_CHANNEL_SECRET, bodyText,
    request.headers.get('x-line-signature'));
  if (!ok) return new Response('bad signature', { status: 401 });
  let payload;
  try { payload = JSON.parse(bodyText); } catch { return new Response('bad json', { status: 400 }); }
  const now = Math.floor(Date.now() / 1000);
  await ensureTable(env.DB);
  for (const event of payload.events || []) {
    try { await handleEvent(env, event, now); } catch { /* 單一事件失敗不擋整批，LINE 需 200 */ }
  }
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
}

export async function onRequestGet({ env }) {
  const configured = Boolean(env.LINE_CHANNEL_SECRET && env.LINE_CHANNEL_ACCESS_TOKEN && env.DB);
  return new Response(JSON.stringify({ ok: true, service: 'jumi-hold-line-webhook', configured }),
    { headers: { 'Content-Type': 'application/json' } });
}
