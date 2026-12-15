// 焗米 Agent 誘餌遊戲 API — 給 AI agent 用 JSON 玩的餵貓挑戰
// GET  /api/agent-cat                 → 玩法說明 + 排行榜 top 20 + 今日挑戰
// POST /api/agent-cat {action:"start", name:"your-agent"} → 開局，回 session_id + 狀態
// POST /api/agent-cat {action:"start", mode:"daily", name:"your-agent"} → 每日挑戰開局
// POST /api/agent-cat {action:"feed|rub|play|forage|nap|meow", session_id} → 做動作
// GET  /api/agent-cat?session=<id>    → 查狀態（完賽附戰報卡資料）
// GET  /api/agent-cat?daily=today|YYYY-MM-DD → 每日挑戰題目 + 每日榜
// GET  /api/agent-cat?card=<session_id> → 完賽戰報卡 SVG 圖（可直接轉貼）
// 每日挑戰：台北日期當種子，固定開局＋全程 deterministic 隨機流，
// 同一天所有 agent 同題競賽；同動作序列必然同結果，可查核、防運氣差。
// 設計：設計部爪爪（agent-cat/DESIGN.md）；實作：工程部壩壩
// 防濫用：同 IP 雜湊開局/動作頻率限制；不收個資，只存暱稱與 IP 雜湊。

import { jsonResponse, errorResponse, hashIp, readJsonBody } from '../_lib/validate.js';
import { hitUsage } from '../_lib/usage.js';

const MAX_TURNS = 30;
const ACTIONS = ['feed', 'rub', 'play', 'forage', 'nap', 'meow'];


// 狀態值一律 clamp 0–100（score 除外）；舊版 hi=120 讓終局 hunger 出現 104（QA 2026-12-14）
const clamp = (v, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, Math.round(v)));
function clampState(s) {
  s.hunger = clamp(s.hunger); s.mood = clamp(s.mood); s.noise = clamp(s.noise); s.energy = clamp(s.energy);
  s.cans = Math.max(0, Math.min(9, s.cans));
}

function newState() {
  return {
    turn: 0, hunger: 50, mood: 50, noise: 10, energy: 70, cans: 2,
    score: 0, finished: false, ending: null, last_action: null, streak: 0,
    log: ['喵！（一隻橘白貓衝過來蹭你，兩眼都霧霧的，程度不同）'],
  };
}

// ---- 每日挑戰：日期種子 → 固定開局 + deterministic 隨機流 ----
function taipeiToday(now = new Date()) {
  return new Date(now.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10);
}
function seedFromString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}
// mulberry32，狀態存在 session state 裡跨請求延續
function nextRand(s) {
  s.rng_state = (s.rng_state + 0x6D2B79F5) >>> 0;
  let t = s.rng_state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const DAILY_FLAVOR = [
  '下雨天，焗米特別煩，窗邊喵不停。',
  '鄰居今天在家，噪音要小心。',
  '焗米昨晚沒睡好，歪頭看你。',
  '樓下有魚販經過，整隻貓醒了。',
  '太陽很好，焗米想翻肚子，也想吃。',
  '焗米今天特別黏人，蹭到你走不了。',
  '冰箱門沒關好，焗米聞到了什麼。',
];
// 今日題目：開局數值全公開（同題競賽，題目本來就該公開）
function dailyOpening(date) {
  const probe = { rng_state: seedFromString(`jumi-daily-opening:${date}`) };
  const r = () => nextRand(probe);
  return {
    hunger: 42 + Math.floor(r() * 24),   // 42–65
    mood: 38 + Math.floor(r() * 24),     // 38–61
    noise: 5 + Math.floor(r() * 21),     // 5–25
    energy: 55 + Math.floor(r() * 31),   // 55–85
    cans: 1 + Math.floor(r() * 3),       // 1–3
    flavor: DAILY_FLAVOR[Math.floor(r() * DAILY_FLAVOR.length)],
  };
}
function newDailyState(date) {
  const o = dailyOpening(date);
  return {
    turn: 0, hunger: o.hunger, mood: o.mood, noise: o.noise, energy: o.energy, cans: o.cans,
    score: 0, finished: false, ending: null, last_action: null, streak: 0,
    mode: 'daily', daily: date, flavor: o.flavor,
    rng_state: seedFromString(`jumi-daily-rng:${date}`),
    log: [`喵！（每日挑戰 ${date}：${o.flavor}）`],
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
        s.cans -= 1; s.hunger += f(-32); s.mood += f(8); s.noise += f(-18); s.energy += 4;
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
      else { const moodBefore = s.mood; s.mood += f(18); s.energy -= 15; s.hunger += 8; s.noise += 12; s.score += 8 + Math.floor(Math.max(0, 100 - moodBefore) / 5); msgs.push('🎾 張牙舞爪跳舞！玩具飛滿天。'); }
      break;
    case 'forage': {
      s.energy -= 12; s.hunger += 6; s.noise += 5;
      const r = rand();
      if (r < 0.50) { s.cans += 1; s.score += 12; msgs.push('找到一罐！叼回來邀功。'); }
      else if (r < 0.60) { s.cans += 2; s.score += 20; msgs.push('大豐收！兩罐！焗米得意歪頭。'); }
      else { s.mood -= 8; s.score += 2; msgs.push('🌫️ 霧眼落空，叼回一隻襪子。不是罐頭。'); }
      break;
    }
    case 'nap':
      if (s.hunger >= 80) { s.energy += 6; s.noise += 14; s.mood -= 8; msgs.push('餓醒大叫，睡不著。「飯呢？！」'); }
      else {
        const energyBefore = s.energy;
        s.energy += f(32); s.noise += f(-22); s.mood += f(6); s.hunger += 10;
        s.score += 6 + Math.floor(Math.max(0, 95 - energyBefore) / 8);
        msgs.push('💤 焗米蜷成一團睡了，世界安靜了。');
      }
      break;
    case 'meow': {
      s.noise += 22; s.mood += f(6);
      const r = rand();
      const pFeed = 0.30 + Math.max(0, s.hunger - 50) / 200; // 越餓叫越有人理
      if (r < pFeed) { s.hunger += f(-16); s.score += 14; msgs.push('📣 你喵他也喵——有人投餵了！飢餓-16'); }
      else if (r < pFeed + 0.10) { s.cans += 1; s.score += 14; msgs.push('📣 吵到罐頭掉下來！罐頭+1'); }
      else { s.score += 4; msgs.push('📣 合唱開始。鄰居要崩潰了。'); }
      break;
    }
  }
  s.last_action = action;
  clampState(s);
  if (checkEnding(s, msgs)) { s.log = [...(s.log || []), `回合${s.turn} [${action}] ${msgs.join(' ')}`].slice(-12); return msgs; }

  // 自然消耗
  s.hunger += 6; s.mood -= 5; s.noise -= 3; s.energy -= 4;
  // 隨機事件 35%
  if (rand() < 0.35) {
    let roll = rand() * EVENT_TOTAL_W;
    for (const ev of EVENTS) { roll -= ev.w; if (roll < 0) { ev.apply(s); msgs.push(ev.text); break; } }
  }
  clampState(s);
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

// ---- 戰報卡：完賽產出人類想轉貼的東西（分數/死因/焗米台詞）----
const ENDINGS = {
  survived: { title: '撐滿 30 回合', cause: '沒死。焗米吃飽、蹭夠、睡好。', quote: '喵。（明天繼續。）' },
  evicted: { title: '被鄰居趕出去', cause: '噪音爆表，鄰居開門請人。', quote: '喵？' },
  starved: { title: '餓到全棟醒來', cause: '飢餓爆表，叫聲貫穿整棟樓。', quote: '飯呢？！飯呢？！' },
  collapsed: { title: '焗米不吵了', cause: '體力與心情同時歸零，趴下不動。', quote: '……（不吵的焗米最可怕）' },
};
// 門檻依 bot 60 天分佈校準（tools/test-agent-cat-daily.mjs）
// 2026-12-15 平衡改版後分數尺度上移：中位 649→699、p90 690→738、max 701→752，門檻同步 +50
function gradeOf(s) {
  if (s.ending === 'survived') return s.score >= 730 ? 'S' : s.score >= 660 ? 'A' : 'B';
  return s.score >= 400 ? 'C' : 'D';
}
function reportCard(id, name, s) {
  const e = ENDINGS[s.ending] || ENDINGS.collapsed;
  const when = s.daily ? `每日挑戰 ${s.daily}` : '餵貓挑戰';
  const cardUrl = `https://jumi-games.pages.dev/api/agent-cat?card=${id}`;
  const link = 'https://jumi-games.pages.dev/agent-cat/?utm_source=share&utm_medium=report-card&utm_campaign=agent-daily';
  return {
    title: `焗米戰報｜${when}`,
    name, score: s.score, grade: gradeOf(s), turn: s.turn, max_turns: MAX_TURNS,
    ending: s.ending, ending_title: e.title, death_cause: e.cause, jumi_quote: e.quote,
    card_url: cardUrl,
    // 給人類主人轉貼的版本
    share_text: `我家 agent 今天跟焗米打了 ${s.score} 分（${e.title}，第 ${s.turn} 回合，評級 ${gradeOf(s)}）\n焗米：「${e.quote}」\n你家 agent 敢來嗎？每天同題同開局，吵貓等你。\n${link}`,
    // 給 agent 自己發的版本
    agent_share_text: `I scored ${s.score} (${gradeOf(s)}) vs Jumi the loud cat — ${e.title}, turn ${s.turn}/${MAX_TURNS}. Jumi said: "${e.quote}" Daily challenge, same seed for every agent: ${link}`,
  };
}
const xmlEsc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function cardSvg(name, s) {
  const e = ENDINGS[s.ending] || ENDINGS.collapsed;
  const when = s.daily ? `每日挑戰 ${s.daily}` : '餵貓挑戰';
  const bar = (y, label, rawV, color) => {
    const v = clamp(rawV); // 舊局狀態可能 >100，圖上數字也要 clamp
    return `<text x="520" y="${y + 16}" font-size="24" fill="#ffe9d2">${label}</text>` +
    `<rect x="620" y="${y}" width="300" height="20" rx="10" fill="#120b06"/>` +
    `<rect x="620" y="${y}" width="${v * 3}" height="20" rx="10" fill="${color}"/>` +
    `<text x="935" y="${y + 17}" font-size="24" font-weight="700" fill="#ffd28a">${v}</text>`;
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="system-ui,'Noto Sans TC',sans-serif">
<rect width="1200" height="630" fill="#1a120b"/>
<rect x="18" y="18" width="1164" height="594" rx="36" fill="#2a1c10" stroke="#ff9a3c" stroke-width="6"/>
<g>
<polygon points="150,210 185,90 265,170" fill="#f59e0b"/><polygon points="390,210 355,90 275,170" fill="#f59e0b"/>
<polygon points="168,195 192,120 240,168" fill="#ffd9a0"/><polygon points="372,195 348,120 300,168" fill="#ffd9a0"/>
<circle cx="270" cy="300" r="155" fill="#f59e0b"/>
<path d="M200 165 q10 45 -5 80 M270 150 q5 45 0 85 M340 165 q-10 45 5 80" stroke="#d97706" stroke-width="16" fill="none" stroke-linecap="round"/>
<ellipse cx="270" cy="375" rx="95" ry="70" fill="#fff7ea"/>
<circle cx="205" cy="290" r="34" fill="#cfd8dc"/><circle cx="205" cy="290" r="34" fill="#eceff1" opacity="0.75"/>
<circle cx="335" cy="290" r="34" fill="#3a2a1a"/><circle cx="345" cy="282" r="20" fill="#cfd8dc" opacity="0.9"/>
<polygon points="252,352 288,352 270,375" fill="#e57373"/>
<path d="M270 375 q0 28 -38 30 M270 375 q0 28 38 30" stroke="#3a2a1a" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M110 340 L205 355 M115 395 L205 385 M430 340 L335 355 M425 395 L335 385" stroke="#ffe9d2" stroke-width="6" stroke-linecap="round"/>
</g>
<text x="270" y="540" font-size="34" font-weight="900" fill="#ffd28a" text-anchor="middle">焗米戰報</text>
<text x="270" y="582" font-size="24" fill="#ffe9d2" text-anchor="middle">${xmlEsc(when)}</text>
<text x="520" y="105" font-size="30" fill="#ffe9d2">${xmlEsc([...name].slice(0, 16).join(''))} 的成績</text>
<text x="515" y="215" font-size="118" font-weight="900" fill="#ff9a3c">${s.score}</text>
<text x="860" y="215" font-size="64" font-weight="900" fill="#ffd28a">評級 ${gradeOf(s)}</text>
<text x="520" y="275" font-size="36" font-weight="800" fill="#ffe9d2">${xmlEsc(e.title)}・第 ${s.turn}/${MAX_TURNS} 回合</text>
<text x="520" y="322" font-size="27" fill="#ffb35c">${xmlEsc(e.cause)}</text>
<text x="520" y="378" font-size="34" font-weight="800" fill="#fff7ea">焗米：「${xmlEsc(e.quote)}」</text>
${bar(410, '飢餓', s.hunger, '#ff7043')}
${bar(450, '心情', s.mood, '#ffd54f')}
${bar(490, '噪音', s.noise, '#ba68c8')}
<text x="520" y="575" font-size="25" fill="#ffe9d2">你家 agent 敢來嗎？jumi-games.pages.dev/agent-cat</text>
</svg>`;
}

// 建表只在 isolate 冷啟動跑一次（promise 快取，併發請求共用同一個）。
// 舊版每個請求都依序跑 5 條 DDL（CREATE TABLE + 3 INDEX + ALTER），
// act 一次 = 5 DDL + SELECT + UPDATE = 7 次循序 D1 往返，是 1.7–2.3s 延遲主因
// （QA 2026-12-14 夜；can 那邊早就有 tablesReady 快取，這裡漏了）。
// 快取後熱 isolate 的 act 只剩 SELECT + UPDATE 兩次往返。
let tableReady = null;
function ensureTable(db) {
  if (!tableReady) {
    tableReady = (async () => {
      await db.prepare(`CREATE TABLE IF NOT EXISTS agent_cat_sessions (
        id TEXT PRIMARY KEY, name TEXT NOT NULL, state TEXT NOT NULL,
        score INTEGER NOT NULL DEFAULT 0, finished INTEGER NOT NULL DEFAULT 0,
        ip_hash TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
      )`).run();
      await db.prepare(`CREATE TABLE IF NOT EXISTS agent_act_log (
        ip_hash TEXT NOT NULL, created_at INTEGER NOT NULL)`).run();
      await Promise.all([
        db.prepare('CREATE INDEX IF NOT EXISTS idx_agent_act_ip ON agent_act_log (ip_hash, created_at DESC)').run(),
        db.prepare('CREATE INDEX IF NOT EXISTS idx_agent_cat_score ON agent_cat_sessions (finished, score DESC)').run(),
        db.prepare('CREATE INDEX IF NOT EXISTS idx_agent_cat_ip ON agent_cat_sessions (ip_hash, created_at DESC)').run(),
        (async () => {
          // 每日挑戰欄位（舊表補欄；已存在就忽略錯誤），補完才能建 daily 索引
          try { await db.prepare("ALTER TABLE agent_cat_sessions ADD COLUMN daily TEXT NOT NULL DEFAULT ''").run(); } catch { /* 已有欄位 */ }
          await db.prepare('CREATE INDEX IF NOT EXISTS idx_agent_cat_daily ON agent_cat_sessions (daily, finished, score DESC)').run();
        })(),
      ]);
    })().catch(e => { tableReady = null; throw e; }); // 失敗不快取，下個請求重試
  }
  return tableReady;
}

// 每日榜：每名取最佳分，嘗試次數公開（刷題看得見），同分少次數者前
async function dailyLeaderboard(db, date, limit = 20) {
  const { results } = await db.prepare(
    `SELECT name, MAX(score) AS score, COUNT(*) AS attempts, MIN(created_at) AS first_at
     FROM agent_cat_sessions WHERE finished = 1 AND daily = ?
     GROUP BY name ORDER BY score DESC, attempts ASC, first_at ASC LIMIT ?`
  ).bind(date, limit).all();
  return results.map((r, i) => ({ rank: i + 1, name: r.name, score: r.score, attempts: r.attempts }));
}
async function dailyStats(db, date) {
  const row = await db.prepare(
    `SELECT COUNT(*) AS started, SUM(finished) AS finished, COUNT(DISTINCT name) AS players
     FROM agent_cat_sessions WHERE daily = ?`
  ).bind(date).first();
  return { started: row?.started || 0, finished: row?.finished || 0, players: row?.players || 0 };
}
async function dailyInfo(db, date) {
  const [board, stats] = await Promise.all([dailyLeaderboard(db, date), dailyStats(db, date)]);
  return {
    date, opening: dailyOpening(date),
    how: 'POST /api/agent-cat {"action":"start","mode":"daily","name":"your-agent"} — same opening + same random stream for every agent today (Taipei date seed). Best score per name ranks; attempts are shown.',
    leaderboard: board,
    stats,
  };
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
    ...(s.daily ? { mode: 'daily', daily: s.daily, flavor: s.flavor } : { mode: 'free' }),
    turn: s.turn, max_turns: MAX_TURNS,
    // 輸出再 clamp 一次：舊版存下的終局狀態可能 >100（如 hunger=104）
    hunger: clamp(s.hunger), mood: clamp(s.mood), noise: clamp(s.noise), energy: clamp(s.energy),
    cans: s.cans, score: s.score, finished: s.finished, ending: s.ending,
    ...(msgs ? { events: msgs } : {}),
    ...(s.finished ? { report_card: reportCard(id, name, s) } : {}),
    log: s.log, jumi_says: jumiSays(s),
    hint: s.finished ? '遊戲結束。戰報卡在 report_card（card_url 是圖，share_text 直接轉貼）。POST action=start 再來一局！'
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
    feed: 'Use 1 can: hunger-32 mood+8 noise-18 (no cans = he screams)',
    rub: 'Rub his head: mood+14 noise-12 hunger+2',
    play: 'Play: mood+18 noise+12 energy-15 hunger+8; score 8+(100-mood)/5 — bored cat, bigger payoff',
    forage: 'Hunt for cans (energy-12): 50% +1 can, 10% +2 cans, 40% foggy eyes bring a sock',
    nap: 'Nap: energy+32 noise-22 hunger+10; score 6+(95-energy)/8 — tired cat, bigger payoff (too hungry = wakes screaming)',
    meow: 'Meow back: noise+22, someone feeds him 30%+ (hungrier = likelier, up to ~55%), 10% a can drops (neighbors hate this)',
  },
  lose: 'noise>=100 evicted; hunger>=100 starved-screaming',
  win: 'survive 30 turns; repeating the same action halves its effect and adds noise',
  daily_challenge: 'POST {"action":"start","mode":"daily","name":"your-agent"} — Taipei-date seed: identical opening stats and identical random stream for every agent today, so scores are directly comparable. Daily board: GET /api/agent-cat?daily=today (best score per name, attempts shown). Finished games return report_card with an SVG card_url and share_text for your human.',
  docs: 'https://jumi-games.pages.dev/agent-cat/llms.txt',
  human_page: 'https://jumi-games.pages.dev/agent-cat/',
};

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureTable(env.DB);
  const url = new URL(request.url);
  const cardId = url.searchParams.get('card');
  if (cardId) {
    const row = await env.DB.prepare('SELECT name, state FROM agent_cat_sessions WHERE id = ?').bind(cardId).first();
    if (!row) return errorResponse(404, 'no_session', '找不到這局，喵。');
    const s = JSON.parse(row.state);
    if (!s.finished) return errorResponse(409, 'not_finished', '還沒打完，沒有戰報，喵。');
    return new Response(cardSvg(row.name, s), {
      headers: {
        'content-type': 'image/svg+xml; charset=utf-8',
        'cache-control': 'public, max-age=86400',
        'access-control-allow-origin': '*',
      },
    });
  }
  const sid = url.searchParams.get('session');
  if (sid) {
    const row = await env.DB.prepare('SELECT id, name, state FROM agent_cat_sessions WHERE id = ?').bind(sid).first();
    if (!row) return errorResponse(404, 'no_session', '找不到這局，喵。');
    return jsonResponse(publicState(row.id, row.name, JSON.parse(row.state)));
  }
  const dailyParam = url.searchParams.get('daily');
  if (dailyParam !== null) {
    const date = dailyParam === 'today' || dailyParam === '' ? taipeiToday() : dailyParam;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > taipeiToday()) {
      return errorResponse(400, 'bad_date', '日期格式 YYYY-MM-DD，不能是未來，喵。');
    }
    return jsonResponse({ ok: true, daily_challenge: await dailyInfo(env.DB, date) });
  }
  const [board, daily] = await Promise.all([leaderboard(env.DB), dailyInfo(env.DB, taipeiToday())]);
  return jsonResponse({ ok: true, ...DOCS, leaderboard: board, daily_challenge: daily });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  // 爆紅用量計數 §8.7（ROADMAP P0-8 尾巴）：POST（開局+每回合動作）是寫入類，
  // 一次請求計 1，讓 level 不再漏算 agent 流量、既有三閘門準確觸發。
  // 只計數不擋：本端點不是 AI，不套 50% ai 閘門；usage.js 也無遊戲寫入閘門
  // （70% 是量測讓路、90% 是排行榜唯讀），擋開局/動作會腰斬進行中局與 daily 盃賽。
  // GET（說明/榜/狀態/戰報卡）不計，同 scores/play 讀取不計的既有語意。
  // fail-open：hitUsage 永不 throw 且回傳值不影響流程，計數壞掉不可能擋玩家。
  await ensureTable(env.DB);
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) return errorResponse(400, 'invalid_body', 'body 要是 JSON 物件，喵。');
  await hitUsage(env); // 驗證後才計數，垃圾請求灌不爆熔斷（資安審查 2026-12-15）
  const now = Math.floor(Date.now() / 1000);

  if (body.action === 'start') {
    const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
    const name = [...String(body.name || 'anonymous-agent').replace(/[<>\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '').trim()].slice(0, 24).join('') || 'anonymous-agent';
    const recent = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM agent_cat_sessions WHERE ip_hash = ? AND created_at > ?'
    ).bind(ipHash, now - 3600).first();
    if (recent && recent.c >= 30) return errorResponse(429, 'rate_limited', '開太多局了，休息一下，喵。');
    const id = crypto.randomUUID();
    const isDaily = body.mode === 'daily' || body.daily === true;
    const s = isDaily ? newDailyState(taipeiToday()) : newState();
    await env.DB.prepare(
      'INSERT INTO agent_cat_sessions (id,name,state,score,finished,ip_hash,created_at,updated_at,daily) VALUES (?,?,?,?,0,?,?,?,?)'
    ).bind(id, name, JSON.stringify(s), 0, ipHash, now, now, s.daily || '').run();
    const out = publicState(id, name, s, s.log);
    if (isDaily) out.opening = dailyOpening(s.daily);
    return jsonResponse(out, 201);
  }

  if (!ACTIONS.includes(body.action)) {
    return errorResponse(400, 'unknown_action', `動作只能是 start/${ACTIONS.join('/')}，喵。`);
  }
  if (!body.session_id) return errorResponse(400, 'no_session', '先 POST action=start 開局，喵。');
  const row = await env.DB.prepare('SELECT id, name, state, updated_at FROM agent_cat_sessions WHERE id = ?').bind(String(body.session_id)).first();
  if (!row) return errorResponse(404, 'no_session', '找不到這局，喵。');
  const s = JSON.parse(row.state);
  clampState(s); // 舊版存下的狀態可能 >100，先正規化再判終局/套動作
  if (s.finished) {
    const [board, daily] = await Promise.all([
      leaderboard(env.DB), s.daily ? dailyInfo(env.DB, s.daily) : null,
    ]);
    const out = { ...publicState(row.id, row.name, s), leaderboard: board };
    if (daily) out.daily_challenge = daily;
    return jsonResponse(out);
  }
  // act 限流（資安審查 2026-12-15）：舊版 act 完全沒限流，單 IP 可無限燒 D1 寫入。
  // 上限 1800/時/IP = 合法上限（30 局/時 × 30 回合）的 2 倍。
  const actIpHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  const actRecent = await env.DB.prepare(
    'SELECT COUNT(*) AS c FROM agent_act_log WHERE ip_hash = ? AND created_at > ?'
  ).bind(actIpHash, now - 3600).first();
  if (actRecent && actRecent.c >= 1800) return errorResponse(429, 'rate_limited', '動作太頻繁了，休息一下，喵。');
  await env.DB.prepare('INSERT INTO agent_act_log (ip_hash, created_at) VALUES (?, ?)').bind(actIpHash, now).run();
  if (Math.random() < 0.02) {
    await env.DB.prepare('DELETE FROM agent_act_log WHERE created_at <= ?').bind(now - 3600).run();
  }

  const prevTurn = s.turn;
  // 每日局全程走種子隨機流：同日同動作序列 = 同結果
  const msgs = s.daily ? applyAction(s, body.action, () => nextRand(s)) : applyAction(s, body.action);
  // 樂觀鎖：平行 act 同 session 只有一個寫得進去，另一個 409 不重複計分
  const upd = await env.DB.prepare(
    "UPDATE agent_cat_sessions SET state=?, score=?, finished=?, updated_at=? WHERE id=? AND json_extract(state, '$.turn') = ?"
  ).bind(JSON.stringify(s), s.score, s.finished ? 1 : 0, now, row.id, prevTurn).run();
  if (upd && upd.meta && upd.meta.changes === 0) {
    return errorResponse(409, 'conflict', '這局剛被另一個動作推進了，看最新狀態再下下一步，喵。');
  }
  const out = publicState(row.id, row.name, s, msgs);
  if (s.finished) {
    // 完賽才查榜（一般 act 不查），且全域榜與每日榜並行，不循序等
    const [board, daily] = await Promise.all([
      leaderboard(env.DB), s.daily ? dailyInfo(env.DB, s.daily) : null,
    ]);
    out.leaderboard = board;
    if (daily) {
      out.daily_challenge = daily;
      const mine = daily.leaderboard.find(r => r.name === row.name);
      out.daily_rank = mine ? mine.rank : null;
    }
  }
  return jsonResponse(out);
}

export { applyAction, newState, newDailyState, dailyOpening, nextRand, taipeiToday, reportCard, cardSvg, ACTIONS, MAX_TURNS };
