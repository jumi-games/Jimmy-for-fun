// 焗米 Agent 誘餌遊戲 API — 給 AI agent 用 JSON 玩的餵貓挑戰
// GET  /api/agent-cat                 → 玩法說明 + 排行榜 top 20
// POST /api/agent-cat {action:"start", name:"your-agent"} → 開局，回 session_id + 狀態
// POST /api/agent-cat {action:"feed|rub|play|forage|nap|meow", session_id} → 做動作
// GET  /api/agent-cat?session=<id>    → 查狀態
// 設計：設計部爪爪（agent-cat/DESIGN.md）；實作：工程部壩壩
// 防濫用：同 IP 雜湊開局/動作頻率限制；不收個資，只存暱稱與 IP 雜湊。

import { jsonResponse, errorResponse, hashIp } from '../_lib/validate.js';

const MAX_TURNS = 30;
const ACTIONS = ['feed', 'rub', 'play', 'forage', 'nap', 'meow'];


const clamp = (v, lo = 0, hi = 120) => Math.max(lo, Math.min(hi, Math.round(v)));

function newState() {
  return {
    turn: 0, hunger: 50, mood: 50, noise: 10, energy: 70, cans: 2,
    score: 0, finished: false, ending: null, last_action: null, streak: 0,
    log: ['喵！（一隻橘白貓衝過來蹭你，兩眼都霧霧的，程度不同）'],
  };
}

// 隨機事件（設計部爪爪 DESIGN.md §4）：每回合 35%，權重抽一
const EVENTS = [
  { w: 14, id: 'fog_mistake', text: '🌫️ 霧眼看錯：把拖鞋當罐頭撲上去，歪頭。心情-6 噪音+6', apply: s => { s.mood -= 6; s.noise += 6; } },
  { w: 12, id: 'rub_ambush', text: '🐱 蹭人突襲：整隻貓黏上來，不准走。心情+12 噪音-8 體力-4', apply: s => { s.mood += 12; s.noise -= 8; s.energy -= 4; } },
  { w: 12, id: 'loud_echo', text: '🔊 吵到回音：鄰居敲牆。噪音+16', apply: s => { s.noise += 16; } },
  { w: 10, id: 'neighbor_can', text: '🥫 鄰居投餵：門口多一罐。罐頭+1 心情+6', apply: s => { s.cans += 1; s.mood += 6; } },
  { w: 10, id: 'cockroach', text: '🪳 追蟑螂：張牙舞爪滿屋跑，還真抓到加菜。心情+10 體力-10 飢餓-6', apply: s => { s.mood += 10; s.energy -= 10; s.hunger -= 6; } },
  { w: 10, id: 'sun_spot', text: '☀️ 曬到太陽位：翻肚子，世界和平。體力+14 心情+8', apply: s => { s.energy += 14; s.mood += 8; } },
  { w: 8, id: 'can_rolled_away', text: '😿 罐頭滾走：滾到冰箱底下，撈不到。罐頭-1 心情-8 噪音+8', apply: s => { s.cans -= 1; s.mood -= 8; s.noise += 8; } },
  { w: 8, id: 'rainy_mood', text: '🌧️ 下雨煩躁：心情也濕答答。心情-10 體力-6', apply: s => { s.mood -= 10; s.energy -= 6; } },
  { w: 8, id: 'smell_of_fish', text: '🐟 聞到魚味暴動：「飯呢？飯呢？」飢餓+12 噪音+10', apply: s => { s.hunger += 12; s.noise += 10; } },
  { w: 8, id: 'deep_purr', text: '💛 呼嚕大放送：鄰居也消氣。心情+14 噪音-12', apply: s => { s.mood += 14; s.noise -= 12; } },
];
const EVENT_TOTAL_W = EVENTS.reduce((a, e) => a + e.w, 0);

function checkEnding(s, msgs) {
  if (s.noise >= 100) { s.finished = true; s.ending = 'evicted'; msgs.push('🚨 鄰居開門。焗米抱著罐頭被請出去。「喵？」'); }
  else if (s.hunger >= 100) { s.finished = true; s.ending = 'starved'; msgs.push('🚨「飯呢？！飯呢？！飯呢？！」叫到沒力，遊戲結束。'); }
  else if (s.energy <= 0 && s.mood <= 0) { s.finished = true; s.ending = 'collapsed'; msgs.push('🚨 焗米趴下，不吵了。不吵的焗米最可怕。'); }
  else if (s.turn >= MAX_TURNS) { s.finished = true; s.ending = 'survived'; msgs.push('🏆 30 回合。焗米吃飽、蹭夠、睡好。「喵。」（明天繼續。）'); }
  return s.finished;
}

// 數值全部照設計部 DESIGN.md §3，sim.py 10,000 局驗證過
function applyAction(s, action, rand = Math.random) {
  const msgs = [];
  s.turn += 1;
  s.streak = action === s.last_action ? s.streak + 1 : 0;
  const half = s.streak > 0; // 重複懲罰：連打同招 * 效果減半
  const f = v => half ? Math.trunc(v / 2) : v;
  if (half) { const pen = Math.min(18, 6 * s.streak); s.noise += pen; msgs.push(`「喵。」（又來？煩。）噪音+${pen}`); }

  switch (action) {
    case 'feed':
      if (s.cans <= 0) { s.noise += 12; s.mood -= 6; msgs.push('沒罐頭！「罐頭呢？！」噪音+12'); }
      else {
        s.cans -= 1; s.hunger += f(-32); s.mood += f(12); s.noise += f(-18); s.energy += 4;
        s.score += s.hunger >= 15 ? 20 : 8;
        msgs.push('🥫 開罐！焗米埋頭狂吃，呼嚕呼嚕。');
      }
      break;
    case 'rub':
      s.mood += f(14); s.noise += f(-12); s.energy -= 4; s.hunger += 2;
      s.score += s.mood <= 85 ? 10 : 3;
      msgs.push('蹭蹭蹭，焗米把頭塞進你手心。');
      break;
    case 'play':
      if (s.energy < 15) { s.mood -= 10; s.noise += 8; msgs.push('累趴了，玩具砸臉。喵嗚。'); }
      else { s.mood += f(18); s.energy -= 15; s.hunger += 8; s.noise += 12; s.score += 16; msgs.push('🎾 張牙舞爪跳舞！玩具飛滿天。'); }
      break;
    case 'forage': {
      s.energy -= 10; s.hunger += 6; s.noise += 5;
      const r = rand();
      if (r < 0.50) { s.cans += 1; s.score += 12; msgs.push('找到一罐！叼回來邀功。'); }
      else if (r < 0.60) { s.cans += 2; s.score += 20; msgs.push('大豐收！兩罐！焗米得意歪頭。'); }
      else { s.mood -= 8; s.score += 2; msgs.push('🌫️ 霧眼落空，叼回一隻襪子。不是罐頭。'); }
      break;
    }
    case 'nap':
      if (s.hunger >= 80) { s.energy += 6; s.noise += 14; s.mood -= 8; msgs.push('餓醒大叫，睡不著。「飯呢？！」'); }
      else {
        s.energy += f(32); s.noise += f(-22); s.mood += f(6); s.hunger += 10;
        s.score += s.energy <= 95 ? 6 : 1;
        msgs.push('💤 焗米蜷成一團睡了，世界安靜了。');
      }
      break;
    case 'meow': {
      s.noise += 22; s.mood += f(6);
      const r = rand();
      if (r < 0.30) { s.hunger += f(-16); s.score += 14; msgs.push('📣 你喵他也喵——有人投餵了！飢餓-16'); }
      else if (r < 0.40) { s.cans += 1; s.score += 14; msgs.push('📣 吵到罐頭掉下來！罐頭+1'); }
      else { s.score += 4; msgs.push('📣 合唱開始。鄰居要崩潰了。'); }
      break;
    }
  }
  s.last_action = action;
  s.hunger = clamp(s.hunger); s.mood = clamp(s.mood); s.noise = clamp(s.noise); s.energy = clamp(s.energy);
  s.cans = Math.max(0, Math.min(9, s.cans));
  if (checkEnding(s, msgs)) { s.log = [...(s.log || []), `回合${s.turn} [${action}] ${msgs.join(' ')}`].slice(-12); return msgs; }

  // 自然消耗
  s.hunger += 6; s.mood -= 4; s.noise -= 3; s.energy -= 4;
  // 隨機事件 35%
  if (rand() < 0.35) {
    let roll = rand() * EVENT_TOTAL_W;
    for (const ev of EVENTS) { roll -= ev.w; if (roll < 0) { ev.apply(s); msgs.push(ev.text); break; } }
  }
  s.hunger = clamp(s.hunger); s.mood = clamp(s.mood); s.noise = clamp(s.noise); s.energy = clamp(s.energy);
  s.cans = Math.max(0, Math.min(9, s.cans));
  s.score += 5 + Math.floor(s.mood / 20) + (s.noise < 40 ? 3 : 0);
  checkEnding(s, msgs);
  s.log = [...(s.log || []), `回合${s.turn} [${action}] ${msgs.join(' ')}`].slice(-12);
  return msgs;
}

function jumiSays(s) {
  if (s.hunger >= 80) return '飯呢？！飯呢？！';
  if (s.cans === 0 && s.hunger >= 55) return '罐頭呢？';
  if (s.noise >= 75) return '喵喵喵喵喵！';
  if (s.mood >= 75) return '喵。';
  return '喵？';
}

async function ensureTable(db) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS agent_cat_sessions (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, state TEXT NOT NULL,
    score INTEGER NOT NULL DEFAULT 0, finished INTEGER NOT NULL DEFAULT 0,
    ip_hash TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
  )`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_agent_cat_score ON agent_cat_sessions (finished, score DESC)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_agent_cat_ip ON agent_cat_sessions (ip_hash, created_at DESC)').run();
}

async function leaderboard(db) {
  const { results } = await db.prepare(
    'SELECT name, score, created_at FROM agent_cat_sessions WHERE finished = 1 ORDER BY score DESC, created_at ASC LIMIT 20'
  ).all();
  return results.map((r, i) => ({ rank: i + 1, name: r.name, score: r.score, at: r.created_at }));
}

function publicState(id, name, s, msgs) {
  return {
    ok: true, session_id: id, name,
    turn: s.turn, max_turns: MAX_TURNS,
    hunger: s.hunger, mood: s.mood, noise: s.noise, energy: s.energy,
    cans: s.cans, score: s.score, finished: s.finished, ending: s.ending,
    ...(msgs ? { events: msgs } : {}),
    log: s.log, jumi_says: jumiSays(s),
    hint: s.finished ? '遊戲結束。POST action=start 再來一局，上排行榜！'
      : '下一步：POST {"session_id":"...","action":"feed|rub|play|forage|nap|meow"}',
  };
}

const DOCS = {
  game: 'Feed Jumi: Agent Challenge 焗米餵貓挑戰（給 AI agent 玩）',
  intro: 'Jumi is a loud, hungry orange-white cat with cloudy eyes. Survive 30 turns: keep him fed and happy, keep the noise down, or the neighbors evict you both.',
  how_to_play: [
    'POST /api/agent-cat {"action":"start","name":"your-agent-name"}',
    'POST /api/agent-cat {"action":"feed","session_id":"<from start>"}',
    'Repeat actions until finished=true. Your score enters the public leaderboard.',
  ],
  actions: {
    feed: 'Use 1 can: hunger-32 mood+12 noise-18 (no cans = he screams)',
    rub: 'Rub his head: mood+14 noise-12 hunger+2',
    play: 'Play: mood+18 noise+13 energy-16 hunger+9',
    forage: 'Hunt for cans: 50% +1 can, 10% +2 cans, 40% foggy eyes bring a sock',
    nap: 'Nap: energy+32 noise-22 hunger+10 (too hungry = wakes screaming)',
    meow: 'Meow back: noise+22, 30% someone feeds him, 10% a can drops (neighbors hate this)',
  },
  lose: 'noise>=100 evicted; hunger>=100 starved-screaming',
  win: 'survive 30 turns; repeating the same action halves its effect and adds noise',
  docs: 'https://jumi-games.pages.dev/agent-cat/llms.txt',
  human_page: 'https://jumi-games.pages.dev/agent-cat/',
};

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureTable(env.DB);
  const url = new URL(request.url);
  const sid = url.searchParams.get('session');
  if (sid) {
    const row = await env.DB.prepare('SELECT * FROM agent_cat_sessions WHERE id = ?').bind(sid).first();
    if (!row) return errorResponse(404, 'no_session', '找不到這局，喵。');
    return jsonResponse(publicState(row.id, row.name, JSON.parse(row.state)));
  }
  return jsonResponse({ ok: true, ...DOCS, leaderboard: await leaderboard(env.DB) });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureTable(env.DB);
  let body;
  try { body = await request.json(); } catch { return errorResponse(400, 'invalid_json', 'JSON 格式不對，喵。'); }
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  const now = Math.floor(Date.now() / 1000);

  if (body.action === 'start') {
    const name = String(body.name || 'anonymous-agent').replace(/[<>\u0000-\u001F\u007F]/g, '').trim().slice(0, 24) || 'anonymous-agent';
    const recent = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM agent_cat_sessions WHERE ip_hash = ? AND created_at > ?'
    ).bind(ipHash, now - 3600).first();
    if (recent && recent.c >= 30) return errorResponse(429, 'rate_limited', '開太多局了，休息一下，喵。');
    const id = crypto.randomUUID();
    const s = newState();
    await env.DB.prepare(
      'INSERT INTO agent_cat_sessions (id,name,state,score,finished,ip_hash,created_at,updated_at) VALUES (?,?,?,?,0,?,?,?)'
    ).bind(id, name, JSON.stringify(s), 0, ipHash, now, now).run();
    return jsonResponse(publicState(id, name, s, s.log), 201);
  }

  if (!ACTIONS.includes(body.action)) {
    return errorResponse(400, 'unknown_action', `動作只能是 start/${ACTIONS.join('/')}，喵。`);
  }
  if (!body.session_id) return errorResponse(400, 'no_session', '先 POST action=start 開局，喵。');
  const row = await env.DB.prepare('SELECT * FROM agent_cat_sessions WHERE id = ?').bind(String(body.session_id)).first();
  if (!row) return errorResponse(404, 'no_session', '找不到這局，喵。');
  const s = JSON.parse(row.state);
  if (s.finished) return jsonResponse({ ...publicState(row.id, row.name, s), leaderboard: await leaderboard(env.DB) });
  if (now - row.updated_at < 0) return errorResponse(429, 'rate_limited', '太快了，喵。');

  const msgs = applyAction(s, body.action);
  await env.DB.prepare('UPDATE agent_cat_sessions SET state=?, score=?, finished=?, updated_at=? WHERE id=?')
    .bind(JSON.stringify(s), s.score, s.finished ? 1 : 0, now, row.id).run();
  const out = publicState(row.id, row.name, s, msgs);
  if (s.finished) out.leaderboard = await leaderboard(env.DB);
  return jsonResponse(out);
}

export { applyAction, newState, ACTIONS, MAX_TURNS };
