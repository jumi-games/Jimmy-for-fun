// 焗米公開 API v1 共用層：CORS、限流、台詞、每日挑戰
// 端點在 functions/api/v1/*.js。設計原則：
// - 免註冊、免 API key、無個資：不收名字/email，只用 IP 雜湊限流（不存原始 IP）。
// - injection 防護：台詞/挑戰全是寫死的池子隨機/種子抽，使用者輸入永遠不拼接進
//   台詞、不進任何 prompt（本 API 根本不呼叫 LLM）、不回顯原樣輸入。
//   參數一律白名單/enum/長度驗證；SQL 一律參數綁定（見 leaderboard.js）。
// - 限流是 isolate 記憶體滑動窗（IP 雜湊為 key）：Cloudflare 每個 isolate 各算各的，
//   不是全域精確限流，但足以擋單點濫打且零 D1 寫入成本；要全域精確再換 D1/KV。

import { hashIp } from './validate.js';

export const API_VERSION = 'v1';
export const SITE = 'https://jumi-games.pages.dev';

const CORS_HEADERS = {
  'access-control-allow-origin': '*', // 公開唯讀+判分，無憑證、無 cookie，* 安全
  'access-control-allow-headers': 'content-type',
  'access-control-max-age': '86400',
  'vary': 'origin',
};

export function v1Json(data, { status = 200, cache = 'no-store', extra = {} } = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': cache,
      'x-content-type-options': 'nosniff',
      ...CORS_HEADERS,
      ...extra,
    },
  });
}

export function v1Error(status, error, message, extra = {}) {
  return v1Json({ ok: false, error, message }, { status, extra });
}

export function v1Options(methods) {
  return new Response(null, {
    status: 204,
    headers: { ...CORS_HEADERS, 'access-control-allow-methods': methods },
  });
}

// ---- 限流（記憶體滑動窗）----
const buckets = new Map(); // ipHash -> number[] (ms timestamps)
const BUCKET_CAP = 10000;  // 防記憶體被灌爆：超過就清最舊的 key

export async function rateLimit(request, { max, windowMs }) {
  const ip = request.headers.get('cf-connecting-ip') || '';
  const key = (await hashIp(ip)) + ':' + max; // 只存雜湊；讀/寫分桶不互吃額度
  const now = Date.now();
  let hits = (buckets.get(key) || []).filter(t => now - t < windowMs);
  if (hits.length >= max) {
    buckets.set(key, hits);
    const retryAfter = Math.max(1, Math.ceil((hits[0] + windowMs - now) / 1000));
    return { ok: false, retryAfter, limit: max, remaining: 0 };
  }
  hits.push(now);
  if (!buckets.has(key) && buckets.size >= BUCKET_CAP) {
    buckets.delete(buckets.keys().next().value);
  }
  buckets.set(key, hits);
  return { ok: true, limit: max, remaining: max - hits.length };
}

export const RATE_GET = { max: 120, windowMs: 60_000 };   // 讀取：120/分/IP
export const RATE_POST = { max: 30, windowMs: 60_000 };   // 判分：30/分/IP

export function rateHeaders(rl) {
  return {
    'x-ratelimit-limit': String(rl.limit),
    'x-ratelimit-remaining': String(rl.remaining),
  };
}

export function rateLimitedResponse(rl) {
  return v1Error(429, 'rate_limited', '太吵了！焗米耳朵痛，休息一下再來，喵。', {
    ...rateHeaders(rl), 'retry-after': String(rl.retryAfter),
  });
}

// ---- 參數驗證小工具 ----
// 整數參數：缺省回 def，格式爛或超範圍回 null（呼叫端回 400）
export function intParam(url, name, def, min, max) {
  const raw = url.searchParams.get(name);
  if (raw === null) return def;
  if (!/^\d{1,6}$/.test(raw)) return null;
  const n = Number(raw);
  return n >= min && n <= max ? n : null;
}

// ---- 焗米台詞池（寫死，不拼接任何使用者輸入）----
// 核心人設：吵、餓、蹭人、兩眼都霧程度不同歪頭看、不穿衣服、自由開放。
export const MEOW_LINES = {
  hungry: [
    '飯呢？', '罐頭呢？', '喵——飯呢？飯呢？', '肚子在叫了，比我還吵，喵。',
    '聞到魚了。哪裡？歪頭看一下，喵。', '罐頭呢？剛剛明明在這裡，霧霧的看不清，喵。',
  ],
  loud: [
    '喵！！！', '喵喵喵喵喵！', '我很吵，這是特色，喵。',
    '鄰居敲牆了？那我小聲一點：喵！！', '叫聲很大，罐頭應該自己走過來，喵。',
  ],
  rub: [
    '蹭蹭。不准走，喵。', '（整隻貓黏上來）喵。', '翻肚子。摸不摸隨你，反正我躺好了，喵。',
    '蹭完再吃飯。順序不能亂，喵。',
  ],
  foggy: [
    '歪頭。換個角度就看清楚了，大概，喵。',
    '兩隻眼睛都霧霧的，程度不同，看世界自帶濾鏡，喵。',
    '那是罐頭還是拖鞋？撲了再說，喵。',
    '看不清楚的時候我歪頭，不是賣萌，是真的在看，喵。',
  ],
  dance: [
    '張牙舞爪跳舞中，勿擾，喵！', '爪子伸出來了，舞也跳起來了，喵！',
    '沒穿衣服跳舞最自由，喵。',
  ],
  nap: [
    '喵……（睡著了，還在吵）', '午睡守衛戰，先睡再守，喵。', '被爐裡有罐頭湯的味道，喵。',
  ],
};
export const MEOW_MOODS = Object.keys(MEOW_LINES);

export function randomMeow(mood) {
  const pool = mood && Object.hasOwn(MEOW_LINES, mood)
    ? MEOW_LINES[mood].map(line => ({ line, mood }))
    : Object.entries(MEOW_LINES).flatMap(([m, lines]) => lines.map(line => ({ line, mood: m })));
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return pool[buf[0] % pool.length];
}

// ---- 每日挑戰（台北日期種子，deterministic：同日所有人同題）----
export function taipeiToday(now = new Date()) {
  return new Date(now.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10);
}
function seedFromString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

// 挑戰池：全部是既有可玩入口，API 只負責「今天抽到哪個」+ 怎麼玩的連結。
const CHALLENGE_POOL = [
  {
    type: 'agent-cat-daily', title: '焗米餵貓挑戰（每日）',
    how: 'POST /api/agent-cat {"action":"start","mode":"daily","name":"your-agent"}，30 回合餵貓蹭貓哄貓，同日同開局同隨機流。',
    play_url: `${SITE}/agent-cat/`, api_url: `${SITE}/api/agent-cat?daily=today`,
  },
  {
    type: 'can-daily', title: '霧眼找罐頭（每日）',
    how: 'POST /api/can/new 開每日局，7x7 部分可觀測、40 步找 5 個罐頭，歪頭換角度看清楚一點。',
    play_url: `${SITE}/can/`, api_url: `${SITE}/api/can/new`,
  },
  {
    type: 'leaf-judge', title: '晶片判分挑戰',
    how: "POST /api/v1/judge {\"hex\":\"...\"}，128 bytes 內寫出數 'c'(10分) 與 'm'(3分) 的晶片，越短分越高，作弊 opcode 直接拒。",
    play_url: `${SITE}/games/zero-cat/`, api_url: `${SITE}/api/v1/judge`,
  },
  {
    type: 'daily-can-game', title: '焗米今日罐頭（每日題）',
    how: '打開每日題頁面 60 秒答題，成績上 can-YYYY-MM-DD 每日榜（GET /api/v1/leaderboard?game=can-今日日期）。',
    play_url: `${SITE}/daily-can/`, api_url: `${SITE}/api/v1/leaderboard`,
  },
  {
    type: 'daily-challenge-game', title: '每日接罐頭挑戰',
    how: '打開每日挑戰頁面接罐頭，成績上 daily-YYYY-MM-DD 每日榜（GET /api/v1/leaderboard?game=daily-今日日期）。',
    play_url: `${SITE}/daily-challenge/`, api_url: `${SITE}/api/v1/leaderboard`,
  },
];

const CHALLENGE_FLAVOR = [
  '下雨天，焗米特別煩，窗邊喵不停。', '鄰居今天在家，噪音要小心，喵。',
  '焗米昨晚沒睡好，歪頭看你。', '樓下有魚販經過，整隻貓醒了，喵。',
  '太陽很好，焗米想翻肚子，也想吃。', '焗米今天特別黏人，蹭到你走不了，喵。',
  '冰箱門沒關好，焗米聞到了什麼。',
];

// date: YYYY-MM-DD（已驗證）。回傳當日挑戰（同日恆定）。
export function dailyChallenge(date) {
  const seed = seedFromString(`jumi-v1-challenge:${date}`);
  const pick = CHALLENGE_POOL[seed % CHALLENGE_POOL.length];
  const flavor = CHALLENGE_FLAVOR[(seed >>> 8) % CHALLENGE_FLAVOR.length];
  // 次日台北午夜 = date+1 00:00+08:00
  const resets = new Date(`${date}T00:00:00+08:00`).getTime() + 24 * 3600 * 1000;
  return {
    date, timezone: 'Asia/Taipei', flavor,
    challenge: pick,
    all_daily_entrypoints: CHALLENGE_POOL.map(c => ({ type: c.type, title: c.title, play_url: c.play_url })),
    leaderboard_game_ids: [`daily-${date}`, `can-${date}`, `fate-${date}`, `street-${date}`],
    resets_at: new Date(resets).toISOString(),
  };
}

// 驗證 ?date= 參數：缺省今天（台北）；格式/假日期/未來日期回 null。
export function parseChallengeDate(raw, now = new Date()) {
  if (raw === null || raw === 'today') return taipeiToday(now);
  const m = typeof raw === 'string' && raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  if (raw > taipeiToday(now)) return null; // 明天的題不先洩
  return raw;
}
