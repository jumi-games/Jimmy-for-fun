// 即時分析儀表板資料 — GET /api/stats?days=7（1–30，預設 7）
// 口徑（2026-12-18 P1 漏斗非 cohort 修復）：
//   預設 traffic=external——所有聚合（總量/byEvent/byGame/byFactory/bySource/
//   returning/hourly/daily/recent/pulse）只算外部流量；bot/internal/unknown
//   （schema v2 前歷史列）不混入。?traffic=all|bot|internal|unknown 可切換，
//   回應 scope 欄明標目前口徑。byTraffic 與 all_traffic 永遠是全流量，
//   供對帳（byTraffic 總和 == all_traffic.events）。
//   漏斗各段是「事件量」不是 cohort：game_started 是遊戲頁載入即送、
//   stay30/visitor_returned 全站頁都送、card_* 只在首頁——各段不是同一批人，
//   段間比值不是轉換率，scope.cohort=false 明標，儀表板照此呈現。
//   recent 只給小時級 bucket（bucket_hour），不給精確 created_at：
//   低流量時「遊戲+事件+來源+精確秒」足以認人。last_event 同理只到小時。
//   data_quality.gaps：用量熔斷（>=70%）停寫期間的缺口標記（play_gaps），
//   有缺口時數字是下限，不准默默當完整量。byGame/byFactory 有 LIMIT，
//   truncated 旗標明標截斷，不准用列總和當全站量。
// 只回聚合，不回 ip_hash / anon_hash 任何明細。
// 樣本目前很小（個位數到數十 IP），前端必須連同 n 一起顯示，別只秀百分比。
import { jsonResponse, errorResponse } from '../_lib/validate.js';
import { edgeCacheGet, edgeCachePut } from '../_lib/edge-cache.js';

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
  // 2027-01-01 D1 用量修復：刪掉舊列回填 UPDATE。它在每個冷 isolate
  // 全表掃 play_events（lower()+LIKE 用不到索引），回填 2026-12-19 上線後
  // 早已跑完、新列寫入時就分類正確，留著只是每冷啟動燒 rows-read。
  // ip_hash 複合索引：play 限流/去重以 ip_hash 為鍵，沒有它就掃近一小時
  // 全部事件；created 索引給視窗聚合用（stats 冷啟動先到也要建）。
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_play_created ON play_events (created_at)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_play_ip_game_event ON play_events (ip_hash, game, event, created_at DESC)').run();
  // 缺口標記：/api/play 熔斷停寫時寫入（bucket_hour 小時級，dropped 為下限）
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS play_gaps (
       bucket_hour INTEGER NOT NULL, reason TEXT NOT NULL,
       dropped INTEGER NOT NULL DEFAULT 0,
       PRIMARY KEY (bucket_hour, reason))`
  ).run();
}

const FUNNEL_SUMS = `
  SUM(CASE WHEN event = 'card_viewed' THEN 1 ELSE 0 END) AS card_viewed,
  SUM(CASE WHEN event = 'card_clicked' THEN 1 ELSE 0 END) AS card_clicked,
  SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started,
  SUM(CASE WHEN event = 'stay30' THEN 1 ELSE 0 END) AS stay30,
  SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete,
  SUM(CASE WHEN event = 'share_clicked' THEN 1 ELSE 0 END) AS share_clicked,
  SUM(CASE WHEN event = 'visitor_returned' THEN 1 ELSE 0 END) AS visitor_returned,
  SUM(CASE WHEN event = 'probe_viewed' THEN 1 ELSE 0 END) AS probe_viewed`;

const TRAFFIC_SCOPES = new Set(['external', 'all', 'bot', 'internal', 'unknown']);
const BY_GAME_LIMIT = 30;
const BY_FACTORY_LIMIT = 100;

export async function onRequestGet(ctx) {
  const { request, env } = ctx;
  const waitUntil = ctx.waitUntil ? ctx.waitUntil.bind(ctx) : undefined;
  if (!env.DB) return errorResponse(503, 'db_not_bound', '量測還沒開張，喵。');
  const params = new URL(request.url).searchParams;
  const days = Math.min(30, Math.max(1, parseInt(params.get('days') || '7', 10) || 7));
  const traffic = params.get('traffic') || 'external';
  if (!TRAFFIC_SCOPES.has(traffic)) {
    return errorResponse(400, 'invalid_traffic', 'traffic 只准 external/all/bot/internal/unknown，喵。');
  }
  // 口徑過濾片段：all 不過濾，其餘綁 traffic_class。未知口徑不准默默當 external。
  // 邊緣快取：TTL 內重複輪詢零 D1 查詢（一次未快取約 18 條視窗掃描）。
  // generated_at 在 body 裡，讀者看得到資料年齡，不假裝即時。
  const cached = await edgeCacheGet(request);
  if (cached) return cached;
  const scopeSql = traffic === 'all' ? '' : ' AND traffic_class = ?';
  const scopeArgs = traffic === 'all' ? [] : [traffic];
  const now = Math.floor(Date.now() / 1000);
  const since = now - days * 86400;
  try {
    await ensureTable(env.DB);
    const total = await env.DB.prepare(
      `SELECT COUNT(*) AS events,
              COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash, '')) AS anons,
              COUNT(DISTINCT game) AS games,
              CAST(MAX(created_at) / 3600 AS INTEGER) * 3600 AS last_event_hour
       FROM play_events WHERE created_at >= ?${scopeSql}`).bind(since, ...scopeArgs).first();
    const allTraffic = await env.DB.prepare(
      `SELECT COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips
       FROM play_events WHERE created_at >= ?`).bind(since).first();
    const pulse = await env.DB.prepare(
      `SELECT COUNT(*) AS events_1h, COUNT(DISTINCT ip_hash) AS ips_1h
       FROM play_events WHERE created_at >= ?${scopeSql}`).bind(now - 3600, ...scopeArgs).first();
    const byEvent = (await env.DB.prepare(
      `SELECT event, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash, '')) AS anons
       FROM play_events WHERE created_at >= ?${scopeSql} GROUP BY event ORDER BY events DESC`
    ).bind(since, ...scopeArgs).all()).results;
    // 熱門遊戲：以 game_started 排（真的有人開玩），曝光灌水排不進來。
    // LIMIT 截斷必須明標：total.games 是口徑內不重複遊戲數，超過 limit 即 truncated。
    const byGame = (await env.DB.prepare(
      `SELECT game, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips, ${FUNNEL_SUMS}
       FROM play_events WHERE created_at >= ?${scopeSql} GROUP BY game
       ORDER BY game_started DESC, events DESC LIMIT ${BY_GAME_LIMIT}`
    ).bind(since, ...scopeArgs).all()).results;
    // 玩家投稿卡漏斗專區：factory-* 卡只有 card_viewed/clicked、game_started
    // 永遠 0（真開玩記在 ugc-<id>），在 byGame 裡結構性被截掉，獨立撈。
    const byFactory = (await env.DB.prepare(
      `SELECT game, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips, ${FUNNEL_SUMS}
       FROM play_events WHERE created_at >= ?${scopeSql} AND (game LIKE 'factory-%' OR game LIKE 'ugc-%')
       GROUP BY game ORDER BY events DESC LIMIT ${BY_FACTORY_LIMIT}`
    ).bind(since, ...scopeArgs).all()).results;
    const factoryGames = await env.DB.prepare(
      `SELECT COUNT(DISTINCT game) AS games FROM play_events
       WHERE created_at >= ?${scopeSql} AND (game LIKE 'factory-%' OR game LIKE 'ugc-%')`
    ).bind(since, ...scopeArgs).first();
    // 來源：utm_source × utm_campaign（空字串 = direct / 沒帶參數，前端標明）。
    // 來源成效只認 external：非 external 口徑時 bySource 跟著口徑走並由 scope 明標，
    // 不准拿 bot/internal 來源當推廣成效（metrics_gate 對非 external scope 直接 FAIL）。
    const bySource = (await env.DB.prepare(
      `SELECT utm_source, utm_medium, utm_campaign, referrer_host, COUNT(*) AS events,
              COUNT(DISTINCT ip_hash) AS ips,
              SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started,
              SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete
       FROM play_events WHERE created_at >= ?${scopeSql}
       GROUP BY utm_source, utm_medium, utm_campaign, referrer_host ORDER BY events DESC LIMIT 20`
    ).bind(since, ...scopeArgs).all()).results;
    // 回訪：分母是「視窗內帶 anon_id 出現過的人」，只有接 mobile.js 的頁量得到，
    // 不是全部訪客——前端要把這個偏差寫出來，不准當成全站回訪率。
    const returning = await env.DB.prepare(
      `SELECT COUNT(DISTINCT NULLIF(anon_hash, '')) AS known_anons,
              COUNT(DISTINCT CASE WHEN event = 'visitor_returned'
                                  THEN NULLIF(anon_hash, '') END) AS returned_anons,
              COALESCE(SUM(CASE WHEN event = 'visitor_returned' THEN 1 ELSE 0 END), 0) AS returned_events
       FROM play_events WHERE created_at >= ?${scopeSql}`).bind(since, ...scopeArgs).first();
    const hourly = (await env.DB.prepare(
      `SELECT CAST(created_at / 3600 AS INTEGER) * 3600 AS bucket,
              COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started
       FROM play_events WHERE created_at >= ?${scopeSql} GROUP BY bucket ORDER BY bucket`
    ).bind(now - 24 * 3600, ...scopeArgs).all()).results;
    // 台北日切分：+28800 後除 86400 再還原，bucket 是該台北日 00:00 的 Unix 秒
    const daily = (await env.DB.prepare(
      `SELECT CAST((created_at + 28800) / 86400 AS INTEGER) * 86400 - 28800 AS bucket,
              COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS game_started,
              SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete
       FROM play_events WHERE created_at >= ?${scopeSql} GROUP BY bucket ORDER BY bucket`
    ).bind(since, ...scopeArgs).all()).results;
    const byTraffic = (await env.DB.prepare(
      `SELECT traffic_class, COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips
       FROM play_events WHERE created_at >= ? GROUP BY traffic_class ORDER BY events DESC`
    ).bind(since).all()).results;
    const external = await env.DB.prepare(
      `SELECT COUNT(*) AS events, COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash, '')) AS anons,
              COALESCE(SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END), 0) AS game_started,
              COALESCE(SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END), 0) AS complete,
              COALESCE(SUM(CASE WHEN event = 'share_clicked' THEN 1 ELSE 0 END), 0) AS share_clicked
       FROM play_events WHERE created_at >= ? AND traffic_class = 'external'`).bind(since).first();
    // recent：口徑內最近 30 筆，時間只到小時、來源只到 utm_source
    // （campaign 可能唯一標識一波推廣的個位數點擊，精確組合可認人）。
    const recent = (await env.DB.prepare(
      `SELECT game, event, utm_source,
              CAST(created_at / 3600 AS INTEGER) * 3600 AS bucket_hour
       FROM play_events WHERE 1 = 1${scopeSql} ORDER BY created_at DESC, id DESC LIMIT 30`
    ).bind(...scopeArgs).all()).results;
    // anon cohort 漏斗＋來源×事件交叉表（2026-12-19 稽核修復，同 /api/play
    // 口徑）：cohort 同 anon_hash started→stay30→complete→share，只有此口徑
    // 可算轉換率；bySourceEvent 為事件量交叉，非 cohort。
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
    const bySourceEvent = (await env.DB.prepare(
      `SELECT utm_source, referrer_host, event, COUNT(*) AS events,
              COUNT(DISTINCT ip_hash) AS ips,
              COUNT(DISTINCT NULLIF(anon_hash,'')) AS anons
       FROM play_events WHERE created_at >= ?${scopeSql}
       GROUP BY utm_source, referrer_host, event ORDER BY events DESC LIMIT 100`
    ).bind(since, ...scopeArgs).all()).results;
    const gaps = (await env.DB.prepare(
      `SELECT bucket_hour, reason, dropped FROM play_gaps
       WHERE bucket_hour >= ? ORDER BY bucket_hour`
    ).bind(since).all()).results;
    // 蜜罐上鉤計數（bait_hits）：只回 day/kind/n 聚合，表還沒建就空陣列，不擋儀表板。
    let baitHits = [];
    try {
      baitHits = (await env.DB.prepare(
        `SELECT day, kind, n FROM bait_hits WHERE day >= date('now', ?) ORDER BY day, kind`
      ).bind(`-${days} days`).all()).results;
    } catch { baitHits = []; }
    return edgeCachePut(request, jsonResponse(
      {
        ok: true, days, generated_at: now, bait_hits: baitHits,
        scope: {
          traffic, cohort: false, basis: 'event_counts',
          note: 'byEvent/byGame/bySource/bySourceEvent 為事件量、不是同一批人，段間比值不得算轉換率；轉換率只准用 cohort（anon_cohort）。預設只算 external，unknown 為 schema v2 前歷史列不混算。',
        },
        ...total, ...pulse,
        all_traffic: allTraffic, external, byTraffic, byEvent, byGame, byFactory, bySource,
        bySourceEvent, cohort,
        returning, hourly, daily, recent,
        truncation: {
          by_game_limit: BY_GAME_LIMIT, by_game_total_games: total.games,
          by_game_truncated: total.games > BY_GAME_LIMIT,
          by_factory_limit: BY_FACTORY_LIMIT, by_factory_total_games: factoryGames.games,
          by_factory_truncated: factoryGames.games > BY_FACTORY_LIMIT,
          by_source_limit: 20,
        },
        data_quality: {
          gaps, gap_dropped_min: gaps.reduce((a, g) => a + (g.dropped || 0), 0),
          note: gaps.length ? '視窗內有用量熔斷停寫缺口，事件量為下限。' : '視窗內無已知停寫缺口。',
        },
      },
      200, { 'cache-control': 'public, max-age=600' }), 600, waitUntil);
  } catch { return errorResponse(500, 'db_error', '量測讀取失敗，喵。'); }
}
