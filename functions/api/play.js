// 有效遊玩量測＋漏斗事件 — POST /api/play
// 單筆 {game,event,utm_source,utm_campaign,position?,medium?,anon_id?,schema_version?}
// 批次 {events:[...]}（首頁 card_viewed 一次看一排卡，節流後一批送；上限 50/批）
// event 白名單（noun_verb 新名＋舊名並行，舊資料不斷）：
//   card_viewed（首頁卡進 viewport）| card_clicked（點卡）| game_started（遊戲頁載入）
//   stay30（可見停留≥30s，舊名）| complete（完成1局，舊名）
//   share_clicked（分享成功/複製）| visitor_returned（anon id 跨日再訪）
//   probe_viewed（探針落地頁曝光，如 /web3/；game=web3）
//   home_viewed（首頁工作階段，game=home/en-home，前端 sessionStorage 每工作階段一次；
//   2026-12-25 判定批補：此前只有 card_viewed 代理，量不到首頁 session）
//   一句話做遊戲漏斗（game=a2ui，2026-12-26 開樓前最小量測）：
//   a2ui_viewed（到站，medium=direct|share|hash|prefill）|
//   a2ui_prompt_submitted（送出一句，position=第幾句 ordinal，medium=typed|chip|prefill；
//   第二句 = position>=2）| a2ui_gen_succeeded（position=ordinal，
//   medium=designed|fallback，舊桶 publishable|unpublishable 並行）| a2ui_gen_failed（position=ordinal，
//   medium=原因桶 quota|timeout|busy|unavailable|invalid|author|network|load_failed）。
//   玩完複用 complete（position 0=現成 1=自己做 2=朋友分享）、分享複製成功複用
//   share_clicked（medium=a2ui-share）。事件絕不存 prompt 原文/作者名：
//   a2ui 事件 medium 只准白名單桶值，其餘欄位同既有（utm/anon hash）。
// GET /api/play?days=7 → 聚合（不回 ip_hash/anon_hash 明細）：
//   總量、byEvent（依事件分組）、byGame（每款拆各事件數）、bySource。
// GET /api/play?summary=share&since=2026-12-19 → 輕量分享摘要（arena 戰報頁用）：
//   固定起點 2026-12-19 00:00 台北（2026-12-18T16:00Z）起算，不用滾動窗
//   （滾動窗會讓 12/19 前的 share 誤觸、12/26 後滑出窗翻態）。起點寫死在
//   伺服器：since 參數只驗證必須等於 2026-12-19、值不進 SQL，改早灌水、
//   改晚縮窗、帶 days 一律 400。只回 external 口徑的 external_share_clicked
//   （全站）與 arena_share_clicked（game IN ('arena','arena-report',
//   'challenge-letter')——戰報頁四顆分享鈕實際落 arena-report×3＋
//   challenge-letter×1，挑戰書複製也算從這頁傳出）；internal/bot/unknown
//   不進，不回 ip/anon 明細，另回兩者的 first_share_at（epoch 或 null）
//   供頁面判斷緞帶是否真的拆過又掛回。既有聚合回應形狀不變。
// 只存 IP 雜湊與 anon id 雜湊，不存原始 IP / anon id。
//
// 去重設計（依事件，鍵含 game 是關鍵）：
//   一次捲首頁看到 20 張卡 = 20 個不同 game 的 card_viewed，去重鍵
//   ip×game×event 下互不吃掉；若鍵只有 ip×event，第一張之後全被吃掉，
//   CTR 分母直接歸零——所以鍵必須含 game。同卡同人 1 小時只記一次，
//   量到的是「不重複觀看者/點擊者/開始者」，不是原始次數。
//   share_clicked 鍵再加 medium、窗口 10 分鐘：分享到兩個地方算兩次，
//   連點同一鈕不灌水。visitor_returned 前端保證一天只送一次，後端以
//   anon_hash×event 1 小時去重擋重送（跨午夜 <1h 的邊界會被吃掉，罕見，接受）。
// 限流同理依事件：card_viewed 一頁最多 106 張，舊的 60/h 全域上限會把
//   第 61 張之後的曝光全打成 429，所以曝光給 300/h、點擊 120/h、其餘 60/h。
import { jsonResponse, errorResponse, hashIpScoped, readJsonBody, browserOriginBlocked } from '../_lib/validate.js';
import { hitUsage } from '../_lib/usage.js';
import { verifySession } from '../_lib/session.js';
import { classifyPlayTraffic, hasInternalCookie } from '../_lib/traffic-class.js';
import { edgeCacheGet, edgeCachePut } from '../_lib/edge-cache.js';

// slug：games/<slug> 或全站路徑 slug（comics-ep1、home、en-home…），2–60 字
const GAME_RE = /^[a-z0-9][a-z0-9-]{1,59}$/;
const ANON_RE = /^[a-zA-Z0-9-]{8,64}$/;
const EVENTS = new Set([
  'card_viewed', 'card_clicked', 'game_started',
  'stay30', 'complete', 'share_clicked', 'visitor_returned', 'probe_viewed', 'home_viewed',
  'a2ui_viewed', 'a2ui_prompt_submitted', 'a2ui_gen_succeeded', 'a2ui_gen_failed',
]);
// a2ui 事件 medium 白名單桶：擋 prompt 原文/作者名被塞進 medium 存進事件表。
const A2UI_MEDIUMS = {
  a2ui_viewed: new Set(['direct', 'share', 'hash', 'prefill']),
  a2ui_prompt_submitted: new Set(['typed', 'chip', 'prefill']),
  a2ui_gen_succeeded: new Set(['publishable', 'unpublishable', 'designed', 'fallback']),
  a2ui_gen_failed: new Set(['quota', 'timeout', 'busy', 'unavailable', 'invalid', 'author', 'network', 'load_failed']),
};
const RATE_LIMIT = { card_viewed: 300, card_clicked: 120 }; // 其餘 60/h
// share 摘要固定起點：2026-12-19 00:00 Asia/Taipei = 2026-12-18T16:00:00Z。
// 寫死不讀參數值，任何人改參數都繞不動起點（見 onRequestGet summary 分支）。
const SHARE_SUMMARY_SINCE = 1797609600;
const SHARE_SUMMARY_SINCE_PARAM = '2026-12-19';
const ARENA_SHARE_GAMES = ['arena', 'arena-report', 'challenge-letter'];
const DEDUP_WINDOW = { share_clicked: 600 }; // 其餘 3600s
const clean = (v, n) => (typeof v === 'string' ? v.slice(0, n).replace(/[^\w\-./ ]/g, '') : '');

let tableReady = null;
function ensureTable(db) {
  if (!tableReady) tableReady = ensureTableOnce(db).catch(e => { tableReady = null; throw e; });
  return tableReady;
}
async function ensureTableOnce(db) {
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS play_events (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       game TEXT NOT NULL, event TEXT NOT NULL,
       ip_hash TEXT NOT NULL DEFAULT '',
       utm_source TEXT NOT NULL DEFAULT '', utm_campaign TEXT NOT NULL DEFAULT '',
       position INTEGER NOT NULL DEFAULT -1,
       medium TEXT NOT NULL DEFAULT '',
       anon_hash TEXT NOT NULL DEFAULT '',
       traffic_class TEXT NOT NULL DEFAULT 'unknown',
       utm_medium TEXT NOT NULL DEFAULT '',
       referrer_host TEXT NOT NULL DEFAULT '',
       schema_version TEXT NOT NULL DEFAULT '',
       created_at INTEGER NOT NULL)`
  ).run();
  // 舊表補欄（已存在會 throw，吞掉即可；D1/SQLite 無 ADD COLUMN IF NOT EXISTS）
  for (const col of [
    "position INTEGER NOT NULL DEFAULT -1",
    "medium TEXT NOT NULL DEFAULT ''",
    "anon_hash TEXT NOT NULL DEFAULT ''",
    "traffic_class TEXT NOT NULL DEFAULT 'unknown'",
    "utm_medium TEXT NOT NULL DEFAULT ''",
    "referrer_host TEXT NOT NULL DEFAULT ''",
    "schema_version TEXT NOT NULL DEFAULT ''",
  ]) {
    try { await db.prepare(`ALTER TABLE play_events ADD COLUMN ${col}`).run(); } catch { /* 已有此欄 */ }
  }
  // 2027-01-01 D1 用量修復：刪掉舊列回填 UPDATE（每冷 isolate 全表掃，
  // lower()+LIKE 用不到索引；回填 2026-12-19 後早已完成，新列寫入即分類）。
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_play_created ON play_events (created_at)').run();
  // ip_hash 複合索引：限流（ip+event）與去重（ip+game+event）每筆事件都查，
  // 沒有它就用 created 索引掃近一小時全部事件逐列比對；批次 50 筆 = 100 次掃。
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_play_ip_game_event ON play_events (ip_hash, game, event, created_at DESC)').run();
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS play_gaps (
       bucket_hour INTEGER NOT NULL, reason TEXT NOT NULL,
       dropped INTEGER NOT NULL DEFAULT 0,
       PRIMARY KEY (bucket_hour, reason))`
  ).run();
}

function parseEvent(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const game = typeof body.game === 'string' ? body.game : '';
  const event = typeof body.event === 'string' ? body.event : '';
  if (!GAME_RE.test(game) || !EVENTS.has(event)) return null;
  if (A2UI_MEDIUMS[event] && !A2UI_MEDIUMS[event].has(body.medium)) return null;
  const position = Number.isInteger(body.position) && body.position >= 0 && body.position <= 9999
    ? body.position : -1;
  return {
    game, event, position,
    utm_source: clean(body.utm_source, 40),
    utm_campaign: clean(body.utm_campaign, 60),
    medium: clean(body.medium, 40),
    anon_id: typeof body.anon_id === 'string' && ANON_RE.test(body.anon_id) ? body.anon_id : '',
    utm_medium: clean(body.utm_medium, 40),
    referrer_host: clean(body.referrer_host, 80),
    schema_version: clean(body.schema_version, 12),
    internal: body.internal === true,
    webdriver: body.webdriver === true,
    session_token: typeof body.session_token === 'string' ? body.session_token.slice(0, 512) : '',
  };
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '量測還沒開張，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准灌量測，喵。');
  const parsed = await readJsonBody(request, 16384);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  const isBatch = Array.isArray(body?.events);
  const rawList = isBatch ? body.events : [body];
  if (rawList.length === 0 || rawList.length > 50) {
    return errorResponse(400, 'invalid_event', '事件不對，喵。');
  }
  const list = rawList.map(parseEvent);
  // 批次裡混非法事件整批拒絕：前端 bug 要吵出來，不要默默吞一半
  if (list.some(e => e === null)) return errorResponse(400, 'invalid_event', '事件不對，喵。');

  // 爆紅熔斷 §8.7：用量 >=70% 停 play_events 寫入，量測讓路給遊戲本體。
  // 回 ok 讓前端無感（fail-open：計數失敗 hitUsage 回 level 0 照常寫）。
  // complete 必須帶伺服器簽發的 session token（開過遊戲頁的證明），擋直接灌完成率
  for (const e of list) {
    if (e.event === 'complete') {
      const v = await verifySession(env.DB, env, request, e.game, e.session_token, 3);
      if (!v.ok) return errorResponse(403, v.error, '先真的玩一局再回報完成，喵。');
    }
  }
  const usage = await hitUsage(env);
  if (!usage.gates.playWrite) {
    // 缺口標記（P1）：停寫不准靜默——寫 play_gaps 小時級標記，/api/stats
    // data_quality 明標「數字為下限」。標記失敗不擋回應（fail-open）。
    try {
      await ensureTable(env.DB);
      const bucketHour = Math.floor(Date.now() / 3600000) * 3600;
      await env.DB.prepare(
        `INSERT INTO play_gaps (bucket_hour, reason, dropped) VALUES (?, 'usage_70', ?)
         ON CONFLICT(bucket_hour, reason) DO UPDATE SET dropped = dropped + excluded.dropped`
      ).bind(bucketHour, list.length).run();
    } catch { /* 標記寫不進去也不能讓玩家看到錯誤 */ }
    return jsonResponse({ ok: true, degraded: 'usage_70', accepted: 0, deduped: 0, gap_marked: true });
  }

  // 流量分類（P0＋2026-12-19 稽核修復）：bot 看 UA/webdriver；internal 看
  // 前端標記、jumi_internal cookie（?jumi_internal=1 一次造訪後同源請求
  // 自動帶，不只靠 body 自願標記）、自家 referrer/utm（站內互導非外部獲客，
  // 清單見 _lib/traffic-class.js OWN_HOSTS）；其餘 external。歷史列 unknown。
  // 限制：全新瀏覽器/無痕自測且無標記仍落 external（不做指紋，見該檔註解）。
  const internalCookie = hasInternalCookie(request.headers.get('cookie'));
  const ua = request.headers.get('user-agent') || '';
  const isBotUa = /bot|crawler|spider|headless|playwright|puppeteer|selenium|curl|wget|python-requests|httpie/i.test(ua);
  const now = Math.floor(Date.now() / 1000);
  try {
    await ensureTable(env.DB);
    // scope='play' 分表 HMAC（2026-12-20）：與 can_games 不可跨表 join、不可字典還原。
    // 密鑰取不到就走下方 500，不退回舊固定前綴雜湊。
    const ipHash = await hashIpScoped(env.DB, env, request.headers.get('cf-connecting-ip') || '', 'play');
    let accepted = 0, deduped = 0;
    for (const e of list) {
      const limit = RATE_LIMIT[e.event] || 60;
      const recent = await env.DB.prepare(
        'SELECT COUNT(*) AS c FROM play_events WHERE ip_hash = ? AND event = ? AND created_at > ?'
      ).bind(ipHash, e.event, now - 3600).first();
      if (recent && recent.c >= limit) {
        if (!isBatch) return errorResponse(429, 'rate_limited', '太頻繁了，喵。');
        continue; // 批次超限的跳過，已接受的不回滾
      }
      // domain='anon' 分域：anon 雜湊與同字串 IP 雜湊必然不同
      const anonHash = e.anon_id ? await hashIpScoped(env.DB, env, e.anon_id, 'play', 'anon') : '';
      const window = DEDUP_WINDOW[e.event] || 3600;
      const trafficClass = classifyPlayTraffic({
        isBotUa, webdriver: e.webdriver, internalFlag: e.internal,
        internalCookie, referrerHost: e.referrer_host, utmSource: e.utm_source,
      });
      // 原子去重（P1）：單一 INSERT ... WHERE NOT EXISTS，SELECT 後 INSERT 的
      // 競態（兩請求同時通過檢查各寫一筆）不存在。RETURNING id 無列 = 被去重。
      let dedupSql, dedupArgs;
      if (e.event === 'visitor_returned' && anonHash) {
        dedupSql = 'anon_hash = ? AND event = ? AND created_at > ?';
        dedupArgs = [anonHash, e.event, now - window];
      } else if (e.event === 'share_clicked') {
        dedupSql = 'ip_hash = ? AND game = ? AND event = ? AND medium = ? AND created_at > ?';
        dedupArgs = [ipHash, e.game, e.event, e.medium, now - window];
      } else if (e.event.startsWith('a2ui_')) {
        // 一句話做遊戲：去重鍵含 position（ordinal），同一人第 1、2 句
        // （與各自成功/失敗）互不吃掉，第二句才量得到；同 ordinal 重送仍去重。
        dedupSql = 'ip_hash = ? AND game = ? AND event = ? AND position = ? AND created_at > ?';
        dedupArgs = [ipHash, e.game, e.event, e.position, now - window];
      } else {
        dedupSql = 'ip_hash = ? AND game = ? AND event = ? AND created_at > ?';
        dedupArgs = [ipHash, e.game, e.event, now - window];
      }
      const inserted = await env.DB.prepare(
        `INSERT INTO play_events (game,event,ip_hash,utm_source,utm_campaign,position,medium,anon_hash,traffic_class,utm_medium,referrer_host,schema_version,created_at)
         SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?
         WHERE NOT EXISTS (SELECT 1 FROM play_events WHERE ${dedupSql})
         RETURNING id`
      ).bind(e.game, e.event, ipHash, e.utm_source, e.utm_campaign, e.position, e.medium, anonHash, trafficClass, e.utm_medium, e.referrer_host, e.schema_version, now, ...dedupArgs).first();
      if (!inserted) { deduped++; continue; }
      accepted++;
    }
    if (!isBatch) {
      return deduped
        ? jsonResponse({ ok: true, deduped: true })
        : jsonResponse({ ok: true }, 201);
    }
    return jsonResponse({ ok: true, accepted, deduped }, accepted ? 201 : 200);
  } catch { return errorResponse(500, 'db_error', '量測存不進去，喵。'); }
}

export async function onRequestGet(ctx) {
  const { request, env } = ctx;
  const waitUntil = ctx.waitUntil ? ctx.waitUntil.bind(ctx) : undefined;
  if (!env.DB) return errorResponse(503, 'db_not_bound', '量測還沒開張，喵。');
  const params = new URL(request.url).searchParams;
  const days = Math.min(30, Math.max(1, parseInt(params.get('days') || '7', 10) || 7));
  // 預設 external 口徑（P1，與 /api/stats 一致）：bot/internal/unknown 歷史列
  // 不混入總量/byEvent/byGame；?traffic=all 才看全流量，scope 明標。
  const traffic = params.get('traffic') || 'external';
  if (!['external', 'all', 'bot', 'internal', 'unknown'].includes(traffic)) {
    return errorResponse(400, 'invalid_traffic', 'traffic 只准 external/all/bot/internal/unknown，喵。');
  }
  const scopeSql = traffic === 'all' ? '' : ' AND traffic_class = ?';
  const scopeArgs = traffic === 'all' ? [] : [traffic];
  const now = Math.floor(Date.now() / 1000);
  const since = now - days * 86400;
  const summary = params.get('summary');
  if (summary !== null && summary !== 'share') {
    return errorResponse(400, 'invalid_summary', 'summary 只准 share，喵。');
  }
  if (summary === 'share') {
    // 固定起點防繞：since 只准等於起跑日（值不進 SQL、起點寫死），
    // 改早灌水／改晚縮窗／亂寫一律 400；滾動窗 days 已廢除，帶了也 400。
    // traffic 參數在此分支完全不採用（固定 external，?traffic=all 繞不動）。
    const sinceParam = params.get('since');
    if (sinceParam !== null && sinceParam !== SHARE_SUMMARY_SINCE_PARAM) {
      return errorResponse(400, 'invalid_since', 'summary=share 起點固定 2026-12-19（台北），不准改，喵。');
    }
    if (params.has('days')) {
      return errorResponse(400, 'invalid_days', 'summary=share 不用滾動窗，days 不收，喵。');
    }
  }
  const cached = await edgeCacheGet(request);
  if (cached) return cached;
  try {
    await ensureTable(env.DB);
    if (summary === 'share') {
      // 證據門控：固定 external 口徑＋固定起點，不受 ?traffic/?days/?since
      // 值影響；arena 另拆三個 slug（戰報頁四顆分享鈕的實際落點），讓戰報
      // 頁能分清「別頁有人傳」與「這頁真的傳出去」。first_share_at 供頁面
      // 判斷緞帶拆過沒有，不回 ip/anon 明細。
      const row = await env.DB.prepare(
        `SELECT COALESCE(SUM(CASE WHEN event = 'share_clicked' THEN 1 ELSE 0 END), 0) AS external_share_clicked,
                COALESCE(SUM(CASE WHEN event = 'share_clicked' AND game IN ('arena','arena-report','challenge-letter') THEN 1 ELSE 0 END), 0) AS arena_share_clicked,
                MIN(CASE WHEN event = 'share_clicked' THEN created_at END) AS external_first_share_at,
                MIN(CASE WHEN event = 'share_clicked' AND game IN ('arena','arena-report','challenge-letter') THEN created_at END) AS arena_first_share_at
         FROM play_events WHERE created_at >= ? AND traffic_class = 'external'`).bind(SHARE_SUMMARY_SINCE).first();
      return edgeCachePut(request, jsonResponse({
        ok: true, summary: 'share', generated_at: now,
        since: SHARE_SUMMARY_SINCE,
        since_taipei: '2026-12-19 00:00 Asia/Taipei',
        scope: {
          traffic: 'external', arena_games: ARENA_SHARE_GAMES,
          since: SHARE_SUMMARY_SINCE, since_taipei: '2026-12-19 00:00 Asia/Taipei',
          note: '固定起點 2026-12-19 00:00 台北起算、只算 external；arena_share_clicked 算 game IN (arena, arena-report, challenge-letter)，即戰報頁四顆分享鈕的落點。',
        },
        external_share_clicked: row ? row.external_share_clicked : 0,
        arena_share_clicked: row ? row.arena_share_clicked : 0,
        external_first_share_at: row && row.external_first_share_at != null ? row.external_first_share_at : null,
        arena_first_share_at: row && row.arena_first_share_at != null ? row.arena_first_share_at : null,
      }, 200, { 'cache-control': 'public, max-age=60' }), 60, waitUntil);
    }
    const total = await env.DB.prepare(
      `SELECT COUNT(*) AS events,
              COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT ip_hash || ':' || game) AS ip_game
       FROM play_events WHERE created_at >= ?${scopeSql}`).bind(since, ...scopeArgs).first();
    const allTraffic = await env.DB.prepare(
      `SELECT COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips
       FROM play_events WHERE created_at >= ?`).bind(since).first();
    const byEvent = (await env.DB.prepare(
      `SELECT event, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash, '')) AS anons
       FROM play_events WHERE created_at >= ?${scopeSql} GROUP BY event ORDER BY events DESC`
    ).bind(since, ...scopeArgs).all()).results;
    // 每款拆事件：事件量逐款拆（非 cohort，各段不是同一批人，見 scope.note）
    const byGame = (await env.DB.prepare(
      `SELECT game, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              SUM(CASE WHEN event = 'card_viewed' THEN 1 ELSE 0 END) AS card_viewed,
              SUM(CASE WHEN event = 'card_clicked' THEN 1 ELSE 0 END) AS card_clicked,
              SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started,
              SUM(CASE WHEN event = 'stay30' THEN 1 ELSE 0 END) AS stay30,
              SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete,
              SUM(CASE WHEN event = 'share_clicked' THEN 1 ELSE 0 END) AS share_clicked,
              SUM(CASE WHEN event = 'visitor_returned' THEN 1 ELSE 0 END) AS visitor_returned,
              SUM(CASE WHEN event = 'probe_viewed' THEN 1 ELSE 0 END) AS probe_viewed,
              SUM(CASE WHEN event = 'a2ui_viewed' THEN 1 ELSE 0 END) AS a2ui_viewed,
              SUM(CASE WHEN event = 'a2ui_prompt_submitted' THEN 1 ELSE 0 END) AS a2ui_prompt_submitted,
              SUM(CASE WHEN event = 'a2ui_prompt_submitted' AND position >= 2 THEN 1 ELSE 0 END) AS a2ui_second_prompt,
              SUM(CASE WHEN event = 'a2ui_gen_succeeded' THEN 1 ELSE 0 END) AS a2ui_gen_succeeded,
              SUM(CASE WHEN event = 'a2ui_gen_succeeded' AND medium = 'publishable' THEN 1 ELSE 0 END) AS a2ui_gen_publishable,
              SUM(CASE WHEN event = 'a2ui_gen_failed' THEN 1 ELSE 0 END) AS a2ui_gen_failed
       FROM play_events WHERE created_at >= ?${scopeSql} GROUP BY game ORDER BY events DESC LIMIT 500`
    ).bind(since, ...scopeArgs).all()).results;
    const bySource = (await env.DB.prepare(
      `SELECT utm_source, utm_medium, referrer_host, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips
       FROM play_events WHERE created_at >= ?${scopeSql}
       GROUP BY utm_source, utm_medium, referrer_host ORDER BY events DESC LIMIT 20`
    ).bind(since, ...scopeArgs).all()).results;
    const byTraffic = (await env.DB.prepare(
      `SELECT traffic_class, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips
       FROM play_events WHERE created_at >= ? GROUP BY traffic_class ORDER BY events DESC`
    ).bind(since).all()).results;
    const external = await env.DB.prepare(
      `SELECT COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              COALESCE(SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END), 0) AS game_started,
              COALESCE(SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END), 0) AS complete,
              COALESCE(SUM(CASE WHEN event = 'share_clicked' THEN 1 ELSE 0 END), 0) AS share_clicked
       FROM play_events WHERE created_at >= ? AND traffic_class = 'external'`).bind(since).first();
    // anon cohort 漏斗（2026-12-19 稽核修復）：同 anon_hash 在窗內
    // started→stay30→complete→share，只有這個口徑能算轉換率。
    // 無 anon_hash 的事件不進 cohort（started_events_without_anon 明標缺口）；
    // 窗前 started、窗內 stay30 的人不算（左截斷，note 明標）。
    const cohortRow = await env.DB.prepare(
      `SELECT COUNT(*) AS started_anons,
              COALESCE(SUM(stay30),0) AS stay30_anons,
              COALESCE(SUM(complete),0) AS complete_anons,
              COALESCE(SUM(share_clicked),0) AS share_anons,
              COALESCE(SUM(stay30 AND complete),0) AS stay30_complete_anons
       FROM (
         SELECT anon_hash,
           MAX(event='game_started') AS started,
           MAX(event='stay30') AS stay30,
           MAX(event='complete') AS complete,
           MAX(event='share_clicked') AS share_clicked
         FROM play_events
         WHERE created_at >= ? AND anon_hash <> ''${scopeSql}
         GROUP BY anon_hash
       ) WHERE started = 1`).bind(since, ...scopeArgs).first();
    const noAnon = await env.DB.prepare(
      `SELECT COUNT(*) AS c FROM play_events
       WHERE created_at >= ? AND event='game_started' AND anon_hash = ''${scopeSql}`
    ).bind(since, ...scopeArgs).first();
    const cohort = {
      basis: 'anon_cohort', traffic,
      started_anons: cohortRow.started_anons,
      stay30_anons: cohortRow.stay30_anons,
      complete_anons: cohortRow.complete_anons,
      share_anons: cohortRow.share_anons,
      stay30_complete_anons: cohortRow.stay30_complete_anons,
      started_events_without_anon: noAnon ? noAnon.c : 0,
      note: '同 anon_hash 窗內 started 為分母，stay30/complete/share 為同批人子集，此口徑才可算轉換率。無 anon 事件不進 cohort；窗前 started 者左截斷不計。',
    };
    // 來源×事件交叉表：哪個來源帶來哪種事件（事件量口徑，非 cohort）
    const bySourceEvent = (await env.DB.prepare(
      `SELECT utm_source, referrer_host, event, COUNT(*) AS events,
              COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash,'')) AS anons
       FROM play_events WHERE created_at >= ?${scopeSql}
       GROUP BY utm_source, referrer_host, event ORDER BY events DESC LIMIT 100`
    ).bind(since, ...scopeArgs).all()).results;
    const gaps = (await env.DB.prepare(
      `SELECT bucket_hour, reason, dropped FROM play_gaps WHERE bucket_hour >= ? ORDER BY bucket_hour`
    ).bind(since).all()).results;
    return edgeCachePut(request, jsonResponse({
      ok: true, days, generated_at: now,
      scope: { traffic, cohort: false, basis: 'event_counts',
        note: 'byEvent/byGame/bySource/bySourceEvent 為事件量、不是同一批人，段間比值不得算轉換率；轉換率只准用 cohort（anon_cohort）。預設只算 external。IP hash era break 2026-12-20: can/play ip_hash switched to per-table HMAC (play scope here), legacy rows keep old fixed-prefix hashes and were not migrated, so distinct ip_hash counts (ips) across the break double-count the same IP once per era, and play/can ip_hash must not be joined/compared across tables.' },
      ip_hash_era: 'hmac-scoped-v2 since 2026-12-20 (play scope); pre-2026-12-20 rows keep legacy fixed-prefix SHA-256, not migrated; anon_hash also rotated to scoped HMAC at the same break (cohort/visitor_returned split across it)',
      ...total, all_traffic: allTraffic, external, byTraffic, byEvent, byGame, bySource,
      bySourceEvent, cohort,
      data_quality: { gaps, gap_dropped_min: gaps.reduce((a, g) => a + (g.dropped || 0), 0) },
    }, 200, { 'cache-control': 'public, max-age=600' }), 600, waitUntil);
  } catch { return errorResponse(500, 'db_error', '量測讀取失敗，喵。'); }
}
