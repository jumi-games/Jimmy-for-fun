// UGC 投稿 — POST /api/ugc/submit {title, author, source, html}
// 一律 pending 待人工過審（見 review.js），不回顯 html。
// 限流：同 ip_hash 滾動 24h 3 件、全域 pending 上限 200——
// 用單一 INSERT ... SELECT ... WHERE 原子檢查，避免併發競態灌爆。

import {
  jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  validateUgcSubmission, newUgcId, ensureUgcTable, UGC_LIMITS,
  newClaimToken, hashSecret, authorByKey,
} from '../../_lib/ugc.js';

const BODY_MAX = 262144; // 256KB：html 上限 200KB + JSON 逸出與欄位餘裕

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准投稿，喵。');

  const parsed = await readJsonBody(request, BODY_MAX);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);

  const v = validateUgcSubmission(parsed.body);
  if (!v.ok) return errorResponse(400, v.error, v.message);

  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  const now = Math.floor(Date.now() / 1000);
  const dayAgo = now - 86400;

  try {
    await ensureUgcTable(env.DB);
    // 帶 author_key 投稿直接綁作者身分；鑰匙不對就擋（不默默降級匿名，免作者以為綁上了）
    let authorCode = null;
    if (parsed.body.author_key !== undefined) {
      const author = await authorByKey(env.DB, parsed.body.author_key);
      if (!author) return errorResponse(401, 'invalid_author_key', '作者鑰匙不對，喵。');
      authorCode = author.code;
    }
    const claimToken = newClaimToken();
    const claimHash = await hashSecret(claimToken);

    // id 48 bits 撞 PK 機率極低，撞了換一個重試（上限檢查在同一句 SQL 內）
    for (let attempt = 0; attempt < 3; attempt++) {
      const id = newUgcId();
      let res;
      try {
        res = await env.DB.prepare(
          `INSERT INTO ugc_games (id, title, author, source, html, status, flags, ip_hash, created_at, author_code, claim_hash)
           SELECT ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?
           WHERE (SELECT COUNT(*) FROM ugc_games WHERE ip_hash = ? AND created_at > ?) < ?
             AND (SELECT COUNT(*) FROM ugc_games WHERE status = 'pending') < ?`
        ).bind(
          id, v.title, v.author, v.source, v.html,
          JSON.stringify(v.flags), ipHash, now, authorCode, claimHash,
          ipHash, dayAgo, UGC_LIMITS.perIpPerDay, UGC_LIMITS.pendingMax,
        ).run();
      } catch (e) {
        if (/unique|constraint/i.test(String(e && e.message))) continue;
        throw e;
      }

      if (res.meta && res.meta.changes === 1) {
        // claim_token 只回這一次：認領作品、查審核狀態都靠它，弄丟無法找回
        return jsonResponse({
          ok: true, id, status: 'pending', claim_token: claimToken,
          ...(authorCode ? { author_code: authorCode } : {}),
          status_url: `/api/ugc/status?id=${id}`,
        }, 201);
      }

      // 沒寫進去 = 撞到上限；查是哪一個，回對應錯誤（不洩漏他人資訊）
      const mine = await env.DB.prepare(
        'SELECT COUNT(*) AS c FROM ugc_games WHERE ip_hash = ? AND created_at > ?'
      ).bind(ipHash, dayAgo).first();
      if (mine && mine.c >= UGC_LIMITS.perIpPerDay) {
        return errorResponse(429, 'rate_limited', '今天投太多了，明天再來，喵。');
      }
      return errorResponse(503, 'pending_full', '待審箱塞滿了，焗米先消化一下，喵。');
    }
    return errorResponse(500, 'db_error', '投稿存不進去，再試一次，喵。');
  } catch (e) {
    return errorResponse(500, 'db_error', '投稿存不進去，喵。');
  }
}
