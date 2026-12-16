// UGC 作者數據 — POST /api/ugc/stats {author_key, days?} 或 {id, claim_token, days?}
// 只回聚合漏斗（開始/完成/分享 + UTM 來源），不回 IP/anon 明細。
// 事件由 factory 頁埋：game='ugc-<id>'，game_started/complete/share_clicked。
import {
  jsonResponse, errorResponse, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  ensureUgcTable, isValidUgcId, hashSecret, timingSafeEqualStr, authorByKey,
} from '../../_lib/ugc.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准查，喵。');
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body || {};
  const days = Math.min(90, Math.max(1, parseInt(body.days, 10) || 30));
  const since = Math.floor(Date.now() / 1000) - days * 86400;
  try {
    await ensureUgcTable(env.DB);
    let games;
    if (body.author_key !== undefined) {
      const author = await authorByKey(env.DB, body.author_key);
      if (!author) return errorResponse(401, 'invalid_author_key', '作者鑰匙不對，喵。');
      games = (await env.DB.prepare(
        'SELECT id, title, status FROM ugc_games WHERE author_code = ? ORDER BY created_at DESC LIMIT 50'
      ).bind(author.code).all()).results;
    } else if (isValidUgcId(body.id) && typeof body.claim_token === 'string' && body.claim_token.length <= 80) {
      const g = await env.DB.prepare(
        'SELECT id, title, status, claim_hash FROM ugc_games WHERE id = ?'
      ).bind(body.id).first();
      if (!g || !g.claim_hash
          || !(await timingSafeEqualStr(await hashSecret(body.claim_token), g.claim_hash))) {
        return errorResponse(403, 'unauthorized', '認領碼不對，喵。');
      }
      games = [g];
    } else {
      return errorResponse(400, 'invalid_stats', '要作者鑰匙，或作品編號加認領碼，喵。');
    }

    // play_events 可能還沒建（沒人埋過事件）；兜底建表，查不到就是全 0
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS play_events (
         id INTEGER PRIMARY KEY AUTOINCREMENT, game TEXT NOT NULL, event TEXT NOT NULL,
         ip_hash TEXT NOT NULL DEFAULT '', utm_source TEXT NOT NULL DEFAULT '',
         utm_campaign TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL)`
    ).run();

    const out = [];
    for (const g of games) {
      const key = 'ugc-' + g.id;
      const agg = await env.DB.prepare(
        `SELECT
           SUM(CASE WHEN event = 'game_started' THEN 1 ELSE 0 END) AS started,
           SUM(CASE WHEN event = 'complete' THEN 1 ELSE 0 END) AS complete,
           SUM(CASE WHEN event = 'share_clicked' THEN 1 ELSE 0 END) AS share_clicked,
           COUNT(DISTINCT ip_hash) AS players
         FROM play_events WHERE game = ? AND created_at >= ?`
      ).bind(key, since).first();
      const sources = (await env.DB.prepare(
        `SELECT utm_source, COUNT(*) AS events FROM play_events
         WHERE game = ? AND created_at >= ? AND utm_source != ''
         GROUP BY utm_source ORDER BY events DESC LIMIT 10`
      ).bind(key, since).all()).results;
      out.push({
        id: g.id, title: g.title, status: g.status,
        started: agg?.started || 0,
        complete: agg?.complete || 0,
        share_clicked: agg?.share_clicked || 0,
        players: agg?.players || 0,
        by_utm_source: sources,
      });
    }
    return jsonResponse({ ok: true, days, games: out });
  } catch (e) {
    return errorResponse(500, 'db_error', '數據讀取失敗，喵。');
  }
}
