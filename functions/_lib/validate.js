// 焗米遊戲公司後端共用驗證邏輯（純函數，Node 可直接測）
// 防作弊第一層：遊戲白名單 + 每款遊戲分數合理上限。
// 上限依各遊戲時長與得分速度估算，留約 2 倍餘裕；超過視為作弊或 bug，直接拒絕。

export const GAMES = {
  // id: 分數上限
  'hook': 5000,        // 釣鉤大作戰 60 秒
  'mastery': 20000,    // 專精大師 3 分鐘
  'party': 8000,       // 派對房 最長 120 秒
  'hook3d': 8000,      // 3D 釣鉤競技場 90 秒
  'catch': 5000,       // 抓玩具
  'dance': 60000,      // 跳舞節奏（連擊分數大）
  'dance3d': 60000,    // 3D 跳舞舞台
  'runner': 60000,     // 無限夜市跑：分數=距離x10+罐頭連鎖，1500m傳說約2萬，留3倍
  'zero-cat': 8000,    // 吃罐頭6關累計：每關罐頭x100+獎勵<=750，6關理論約6000
  'zero-cat-inf': 20000, // 一直跑下去距離m：bot約94m，真人高手估千米級，留大餘裕
  'a2ui-herd': 10,     // 一句話趕貓回家：救回隻數，總共10隻
  'a2ui-chain': 90000, // 一句話罐頭連鎖：貪連鎖 x1.6^層，sim master max 約43000，cap 留 2 倍餘裕（舊 4000）
  'a2ui-deduce': 1000, // 一句話抓小偷：過關=1000-秒數，輸局=翻格數(<=54)
  'a2ui-remember': 2000, // 一句話背信：上限<1540
  'a2ui-bank': 3000,   // 一句話烤箱麵包蛇：白金900，貪到x2理論約1800
  'a2ui-wind': 1200,   // 一句話站上風處：36秒x10x金位1.5理論540
  'a2ui-charge': 20000, // 一句話停針充電：精度分連鎖倍增+貪充，sim大師p90約3851，理論可續貪
  'a2ui-scoop': 3000,  // 一句話脫水撈衣：56件理論約1500
  'city-city3d': 30000, // 貓城3D市長結算分數：事件+60/委託，長逛理論約1.5萬
  'city': 30000,       // 貓城守城分數：boss500/350+連鎖，長局理論約1.5萬
  'run3d': 5000,       // 3D 城市跑酷
  'memory': 5000,      // 記憶翻牌
  'whack': 5000,       // 打地鼠
  'dodge': 5000,       // 躲水槍 30 秒
  'music': 5000,       // 音樂盒
  'feeding': 5000,     // 餵食大作戰
  'fishing': 5000,     // 抓魚高手 90 秒
  'catlitter': 5000,   // 貓砂大戰 5 波（實測最佳約 1210）
  'nap': 5000,         // 午睡守衛戰 60 秒
  'maze': 2000,        // 毛線球迷宮（實測通關約 165）
  'puzzle': 10000,     // 拼圖大師（時間獎勵大）
  'courier': 5000,     // 快遞員
  'beauty': 1000,      // 選美大賽（滿分 80）
  'big-eater': 5000,   // 大胃王 60 秒（實測約 1090）
  'peace': 5000,       // 焗米和平而來（大概）75 秒，罐頭 +100
  'phaser-adventure': 5000, // 2.5D 客廳大冒險 60 秒（罐頭 +10/+30，理論上限約 600）
  'pretend-sleep': 1200, // 裝睡偷吃 60 秒，分數=偷吃％×10＋完美150，被抓砍半
  'cocoa': 5000,       // 焗米的被爐罐頭湯 75 秒（食材 +80、罐頭 +100、可可 +150）
  'spot-diff': 7000,   // 找不同 5 關（25 處×100＋過關 200＋時間獎勵≤450，理論約 3150）
  'dance-battle': 60000,
  'mouse-hunt': 16000, // 抓老鼠 多房間+15秒/房,金老鼠900+潛行+連擊
  'breakout': 30000, // 打磚塊街機（48磚/波×50×連擊倍率，多波理論約15000）
  'kitchen': 5000, // 廚房 90 秒，約 13 單×220，理論上限約 2900
  'can-tower': 10000,  // 罐頭塔 3D 堆疊（每層 100＋完美 50，40 層約 6000）
  'fight': 10000,      // 拳擊場 3 對手×2 勝，回合分+冠軍時間獎勵，理論上限約 8000
  'cataract-quest': 3000, // 看不清楚 90 秒，5 罐×200＋剩時×10，理論上限約 1900 // 跳舞對決 3 回合×20 秒（Perfect 100+連擊×5，同 dance 量級）
  'can-sokoban': 12000,
  'love-story': 5000, // 戀愛物語 好感度上限約 14*100+真結局 1000，理論上限約 2400
  'escape-room': 3000, // 密室逃脫 1000-時間*2-提示*50+收藏200+結局500，理論上限約1700
  'world-tour': 6000, // 環遊世界 120 秒，12 道×100＋4 章×300＋時間獎勵≤1200，理論上限約 3600
  'capitalist': 20000, // 資本家 12 季，現金+市佔*22+良心*6，壟斷流理論上限約 6000
  'live-eat': 60000, // 吃播直播間 60 秒，觀眾數複利+打賞+首創，理論上限約 30000 // 推罐頭 10 關，每關上限 1000，總分上限 10000
  'detective': 12000, // 推理事務所 3 案累計（證據+時間線+指證+時間獎勵，理論上限約 8000）
  'ear-locate': 6000, // 聽聲辨位 10回合,每回合300+連中,理論約4200
  'knock-all': 30000, // 推倒一切 60秒多波連鎖倍率,理論約18000
  'racing': 12000, // 賽車 3圈計時,時間分11500-秒*58+漂移+切彎150/次+乾淨圈300,理論約8000
  'beyblade': 12000, // 戰鬥陀螺 3連戰,勝1000+出界600+剩轉,完美發射150,理論約8000
  'arena-sumo': 15000, // 相撲競技場 90秒推擠出界,推落300+連推+罐頭,理論約8000
  'seagull-fries': 15000, // 焗米與海鷗 90秒守薯條,揮爪150+combo/交友250/剩薯條100,理論約8000
  'village-chief': 10000, // 里長伯 票*500+和諧*10+平均支持*10+預算*5,理論約8500
  'can-auction': 8000,
  'uganda-corn': 12000,
  'stock-action': 30000, // 炒股 20x保留但排行榜分數cap 30000,防賭徒尾部佔榜(平衡2026-12-13)
  'can-defense': 25000, // 守罐頭塔 10波擊殺+波次+剩罐*150,理論約8000
  'tilt-trail': 3000, // 歪頭追跡 6串爪印,理論約39步x40+獎勵1050=2610
  'night-market': 4000, // 夜市收音戰 A/B兩版30秒,完整度x稀有2倍+combo+勝場獎勵,理論上限約2400
  'evolution': 12000, // 進化論 族群*20+世代+焗米結局2000,理論約7000 // 烏干達玉米 打招呼100+烤100+啃排約3000+combo+分享,理論約5000 // 罐頭拍賣會 1000+損益*4+剩預算*0.3+套裝500+嗆聲150/次,理論約6000
};

// 每日挑戰：game id 形如 daily-2026-12-11（台北日期），每天一張獨立榜。
// 不用固定 id + 日期欄位：沿用既有 scores 表與 API，零 schema 變更，
// 舊日期的榜自然封存、新日期自動開新榜。日期必須是真的曆日，
// 且不接受未來日期（台北時間）——防先佔明天的榜；過去日期放行（補傳昨天的成績無害，
// 榜已封存不影響今天）。60 秒接罐頭玩法理論上限約 4000，上限取 10000。
export const DAILY_CAP = 10000;
const DAILY_RE = /^(?:daily|can|fate|street)-(\d{4})-(\d{2})-(\d{2})$/;
// can-YYYY-MM-DD = 《焗米今日罐頭》rare-answer 每日題，60 秒答題理論上限約 1500，上限取 3000。
export const CAN_DAILY_CAP = 3000;
// fate-YYYY-MM-DD = 《焗米命運罐頭》每日蛇形選罐，理論上限約 1270，上限取 1500。
export const FATE_DAILY_CAP = 1500;
// street-YYYY-MM-DD = 《焗米大街》每日3關連擊,每關1000x倍率最高1.4,理論約3400,上限5000。
export const STREET_DAILY_CAP = 5000;
// street-week-YYYY-Www = 《焗米大街》週賽季,7天每日總分加總,理論約23800,上限25000。
export const STREET_WEEK_CAP = 25000;
const STREET_WEEK_RE = /^street-week-(\d{4})-W(\d{2})$/;

export function validateDailyGame(game, now = new Date()) {
  const wm = typeof game === 'string' && game.match(STREET_WEEK_RE);
  if (wm) {
    const wk = +wm[2];
    if (wk < 1 || wk > 53) return { ok: false, error: 'unknown_game', message: '這個週不存在，喵。' };
    // 未來週不可先佔榜（資安審查 2026-12-15）：比台北現在的 ISO 年週
    const tp = new Date(now.getTime() + 8 * 3600 * 1000);
    const d = new Date(Date.UTC(tp.getUTCFullYear(), tp.getUTCMonth(), tp.getUTCDate()));
    const dayNum = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - dayNum + 3);
    const isoYear = d.getUTCFullYear();
    const firstThu = new Date(Date.UTC(isoYear, 0, 4));
    const fDay = (firstThu.getUTCDay() + 6) % 7;
    firstThu.setUTCDate(firstThu.getUTCDate() - fDay + 3);
    const isoWeek = 1 + Math.round((d - firstThu) / (7 * 864e5));
    if (+wm[1] > isoYear || (+wm[1] === isoYear && wk > isoWeek)) {
      return { ok: false, error: 'unknown_game', message: '下週的比賽還沒開始，急什麼，喵。' };
    }
    return { ok: true, game, cap: STREET_WEEK_CAP };
  }
  const m = typeof game === 'string' && game.match(DAILY_RE);
  if (!m) return null;
  const [, y, mo, d] = m;
  const date = new Date(Date.UTC(+y, +mo - 1, +d));
  // 回讀比對，擋 2026-02-30 這種假日期
  if (date.getUTCFullYear() !== +y || date.getUTCMonth() !== +mo - 1 || date.getUTCDate() !== +d) {
    return { ok: false, error: 'unknown_game', message: '這個日期不存在，喵。' };
  }
  // 台北今天（UTC+8，無日光節約）：把 now 平移 8 小時後取 UTC 日期
  const taipei = new Date(now.getTime() + 8 * 3600 * 1000);
  const today = taipei.toISOString().slice(0, 10);
  if (`${y}-${mo}-${d}` > today) {
    return { ok: false, error: 'unknown_game', message: '明天的挑戰還沒開始，急什麼，喵。' };
  }
  return { ok: true, game, cap: game.startsWith('can-') ? CAN_DAILY_CAP : game.startsWith('fate-') ? FATE_DAILY_CAP : game.startsWith('street-') ? STREET_DAILY_CAP : DAILY_CAP };
}

// 暱稱黑名單（小寫比對，含子字串即擋）。只擋明顯髒話/廣告/冒充官方。
const NAME_BLOCKLIST = [
  'admin', 'administrator', 'official', 'system', 'moderator',
  'fuck', 'shit', 'bitch', 'porn', 'sex', 'viagra', 'casino',
  'http', 'www.', '.com', '.tw', '.net',
  '幹你', '靠北', '機掰', '雞掰', '他媽', '媽的', '王八蛋', '去死',
  '官方', '管理員', '系統公告',
];

export const NAME_MAX = 12;      // 暱稱最多 12 個字（Unicode code point）
export const RATE_LIMIT = { max: 5, windowSeconds: 60 }; // 同 IP 每分鐘最多 5 次提交

export function validateGame(game) {
  if (typeof game === 'string' && Object.hasOwn(GAMES, game)) { // hasOwn: 'constructor'/'__proto__' 不是遊戲（資安審查 2026-12-15）
    return { ok: true, game, cap: GAMES[game] };
  }
  const daily = validateDailyGame(game);
  if (daily) return daily;
  return { ok: false, error: 'unknown_game', message: '不認識的遊戲，喵。' };
}

export function validateName(raw) {
  if (typeof raw !== 'string') {
    return { ok: false, error: 'invalid_name', message: '暱稱格式不對，喵。' };
  }
  // 去掉控制字元、HTML 特殊字元與多餘空白
  const name = raw.replace(/[\u0000-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim();
  const len = [...name].length;
  if (len === 0) {
    return { ok: false, error: 'invalid_name', message: '暱稱不能空白，喵。' };
  }
  if (len > NAME_MAX) {
    return { ok: false, error: 'invalid_name', message: `暱稱最多 ${NAME_MAX} 個字，喵。` };
  }
  const lower = name.toLowerCase();
  if (NAME_BLOCKLIST.some(w => lower.includes(w))) {
    return { ok: false, error: 'invalid_name', message: '這個暱稱不能用，換一個，喵。' };
  }
  return { ok: true, name };
}

// 分數下限（預設 0）：只有玩法本身會倒扣到負分的遊戲才開負下限，
// 且下限照理論最差局算、留小餘裕。一句話停針充電紅區 -40/次、
// attempts 上限 8（applyLevel num 6..8）→ 理論最差 -320，取 -400。
// 結算主分 -280 排行榜卻寫 0 分是說謊（2027-01-02 實測），負分照實上榜，
// 排名 ORDER BY score DESC 自然墊底，不污染榜首。
export const SCORE_FLOORS = {
  'a2ui-charge': -400,
};

export function validateScore(raw, cap, floor = 0) {
  if (typeof cap !== 'number' || !Number.isFinite(cap)) {
    return { ok: false, error: 'unknown_game', message: '不認識的遊戲，喵。' };
  }
  if (typeof raw !== 'number' || !Number.isFinite(raw) || !Number.isInteger(raw)) {
    return { ok: false, error: 'invalid_score', message: '分數格式不對，喵。' };
  }
  if (raw < floor) {
    return { ok: false, error: 'invalid_score', message: floor < 0 ? '分數低得不合理，焗米不相信，喵。' : '分數不能是負的，喵。' };
  }
  if (raw > cap) {
    return { ok: false, error: 'score_too_high', message: '這個分數太誇張了，焗米不相信，喵。' };
  }
  return { ok: true, score: raw };
}

export function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'invalid_body', message: '資料格式不對，喵。' };
  }
  const g = validateGame(body.game);
  if (!g.ok) return g;
  const n = validateName(body.name);
  if (!n.ok) return n;
  const s = validateScore(body.score, g.cap, SCORE_FLOORS[g.game] || 0);
  if (!s.ok) return s;
  return { ok: true, game: g.game, name: n.name, score: s.score };
}

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'access-control-allow-origin': '*', // 大街獨立站跨域讀寫榜;無憑證,POST有頻率限制
      ...extraHeaders,
    },
  });
}

// 瀏覽器跨站額度盜用防線（資安審查 2026-12-15）：有 Origin 且不在白名單的
// 瀏覽器 POST 直接擋（別站網頁借訪客 IP 燒 AI 額度/灌榜）。無 Origin 的
// curl/agent 不受影響（偽造 Origin 的非瀏覽器本來就用自己 IP 吃限流）。
const ORIGIN_ALLOW = new Set([
  'https://jumi-games.pages.dev', 'https://jumi-games.github.io',
]);
export function browserOriginBlocked(request) {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  if (ORIGIN_ALLOW.has(origin)) return false;
  try {
    const u = new URL(origin);
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return false;
    // 瀏覽器 extension（焗米一鍵上架）：Origin 是 chrome-extension://<id>，
    // 不是網頁、借不到訪客瀏覽器。放行不增加風險面——同 IP 限流與人工
    // 審核照舊，跟無 Origin 的 agent 同級。網頁 origin 仍全擋。
    if (u.protocol === 'chrome-extension:' || u.protocol === 'moz-extension:'
      || u.protocol === 'safari-web-extension:') return false;
  } catch { return true; }
  return true;
}

export function errorResponse(status, error, message, extraHeaders = {}) {
  const h = status === 429 ? { 'retry-after': '60', ...extraHeaders } : extraHeaders;
  return jsonResponse({ ok: false, error, message }, status, h);
}

// IP 只存 SHA-256 雜湊，不存原始 IP（隱私 + 頻率限制夠用）
// 舊式固定前綴雜湊：scores/session/public-v1/ai/agent-cat/ugc/button 等表仍在用
// （不在 2026-12-20 分表範圍，動 session 會讓在途 token 全失效）。
// can_games / play_events 已改用下方 hashIpScoped，不再與其他表共用同一雜湊。
export async function hashIp(ip) {
  const data = new TextEncoder().encode('jumi-scores:' + (ip || 'unknown'));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// 分表 HMAC IP 雜湊（2026-12-20，TRAFFIC-AUDIT-2026-12-19 修復4）：
// 舊 hashIp 固定前綴、can/play 共用同一值 → 可跨表 join、IPv4 可字典還原。
// 改 HMAC-SHA256 + scope 分表鹽：同 IP 在 can 與 play 是兩個無關的值，
// 無密鑰者也算不出對照表。輸出 hex 64 字，與舊 ip_hash 欄位相容。
// domain 再分 ip/anon：anon id 與同字串 IP 的雜湊必然不同，不可互相冒充對照。
// scope/domain 白名單外直接 throw，不默默落到某個預設桶。
//
// 密鑰解析：env.IP_HASH_SECRET 優先（密鑰與資料分離，較強）。
// 沒有 env 時比照 session.js getSecret 既有模式：在 D1 jumi_meta
// 以 k='ip_hash_secret' 首次自動生成 32 bytes 隨機並快取——這是無
// wrangler/無法設 env 時的既有做法（同 session_secret），誠實講：
// DB 外洩時密鑰跟著外洩，保護弱於純 env，不要假裝等同。
// 密鑰絕不進 repo/chat/log；程式碼無硬編碼密鑰、無 fallback 固定字串，
// 無 env 又無 db 直接 throw（寧可 500 吵出來，不准退回可字典還原的雜湊）。
const IP_HASH_SCOPES = new Set(['can', 'play', 'a2ui-gen']);
const IP_HASH_DOMAINS = new Set(['ip', 'anon']);
const ipHashSecretCache = new WeakMap(); // per-db 快取，避免跨 DB 串密鑰

async function getIpHashSecret(db, env) {
  if (env && env.IP_HASH_SECRET) return env.IP_HASH_SECRET;
  if (!db) throw new Error('ip_hash_secret_unavailable: no env.IP_HASH_SECRET and no db');
  if (ipHashSecretCache.has(db)) return ipHashSecretCache.get(db);
  await db.prepare('CREATE TABLE IF NOT EXISTS jumi_meta (k TEXT PRIMARY KEY, v TEXT NOT NULL)').run();
  const row = await db.prepare("SELECT v FROM jumi_meta WHERE k = 'ip_hash_secret'").first();
  if (row && row.v) { ipHashSecretCache.set(db, row.v); return row.v; }
  const fresh = [...crypto.getRandomValues(new Uint8Array(32))]
    .map(b => b.toString(16).padStart(2, '0')).join('');
  await db.prepare("INSERT OR IGNORE INTO jumi_meta (k, v) VALUES ('ip_hash_secret', ?)").bind(fresh).run();
  const again = await db.prepare("SELECT v FROM jumi_meta WHERE k = 'ip_hash_secret'").first();
  if (!again || !again.v) throw new Error('ip_hash_secret_unavailable: jumi_meta write failed');
  ipHashSecretCache.set(db, again.v);
  return again.v;
}

export async function hashIpScoped(db, env, ip, scope, domain = 'ip') {
  if (!IP_HASH_SCOPES.has(scope)) throw new Error(`invalid ip hash scope: ${scope}`);
  if (!IP_HASH_DOMAINS.has(domain)) throw new Error(`invalid ip hash domain: ${domain}`);
  const secret = await getIpHashSecret(db, env);
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key,
    enc.encode(`jumi-ip:v2:${scope}:${domain}:${ip || 'unknown'}`));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// 有上限地讀 JSON body（資安審查 2026-12-15）：request.json() 無大小上限，
// 大 body 可燒 Worker 記憶體/CPU。先看 content-length 再看實際長度。
// 回 { ok:true, body } 或 { ok:false, status, error, message }。
export async function readJsonBody(request, maxBytes = 8192) {
  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > maxBytes) {
    return { ok: false, status: 413, error: 'body_too_large', message: '交太多東西了，喵。' };
  }
  // 串流讀取：chunked 無 content-length 也擋得住，超限立刻 cancel 不全量緩衝
  let text;
  try {
    if (!request.body) { text = await request.text(); }
    else {
      const reader = request.body.getReader();
      const chunks = []; let total = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > maxBytes) {
          await reader.cancel().catch(() => {});
          return { ok: false, status: 413, error: 'body_too_large', message: '交太多東西了，喵。' };
        }
        chunks.push(value);
      }
      const buf = new Uint8Array(total); let off = 0;
      for (const c of chunks) { buf.set(c, off); off += c.byteLength; }
      text = new TextDecoder().decode(buf);
    }
  } catch {
    return { ok: false, status: 400, error: 'invalid_body', message: '資料讀不到，喵。' };
  }
  if (text.length > maxBytes) {
    return { ok: false, status: 413, error: 'body_too_large', message: '交太多東西了，喵。' };
  }
  try { return { ok: true, body: JSON.parse(text) }; } catch {
    return { ok: false, status: 400, error: 'invalid_json', message: '資料格式不對，要 JSON，喵。' };
  }
}
