// UGC 投稿 — POST /api/ugc/submit {title, author, source, html}
// 一律 pending 待人工過審（見 review.js），不回顯 html。
// 防洪（2026-12-27）：同 IP 24h 3 件、同作者 24h 10 件且同時待審 ≤5、
// 全域待審 200、訊息型待審子上限 40（真遊戲保留 160 格）；
// 精確重複（正規化內容雜湊）與同作者/IP 近 7 天近似重複（Jaccard ≥0.85）直接擋。
// 上限檢查全在單一 INSERT ... SELECT ... WHERE 原子執行，避免併發競態灌爆。

import {
  jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  validateUgcSubmission, newUgcId, ensureUgcTable, UGC_LIMITS,
  newClaimToken, hashSecret, authorByKey,
  normalizeAuthorKey, classifyKind, contentHash, htmlSimilarity,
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
  const authorKey = normalizeAuthorKey(v.author);
  const kind = classifyKind(v.title, v.html);
  const hash = await contentHash(v.html);

  try {
    await ensureUgcTable(env.DB);
    // 帶 author_key 投稿直接綁作者身分；鑰匙不對就擋（不默默降級匿名，免作者以為綁上了）
    let authorCode = null;
    if (parsed.body.author_key !== undefined) {
      const author = await authorByKey(env.DB, parsed.body.author_key);
      if (!author) return errorResponse(401, 'invalid_author_key', '作者鑰匙不對，喵。');
      authorCode = author.code;
    }

    // 精確重複：同一份正規化內容已在待審/上架（含被下架，防換名重投繞下架）→ 擋。
    // 已退回的允許重投（作者改好再來，內容通常也變了）。
    const dup = await env.DB.prepare(
      `SELECT id, status FROM ugc_games WHERE content_hash = ?
       AND status IN ('pending', 'approved') LIMIT 1`
    ).bind(hash).first();
    if (dup) {
      return errorResponse(409, 'duplicate_content',
        dup.status === 'approved'
          ? `這款已經在工廠裡了（${dup.id}），不用重投，喵。`
          : '一模一樣的投稿已經在待審箱裡了，喵。');
    }
    // 近似重複：同作者（正規化名/code）或同 IP 近 7 天待審/上架作品，
    // 模板換文案的連續訊息在這裡擋下；真改版請用 update 更新原作品。
    const recent = await env.DB.prepare(
      `SELECT id, html FROM ugc_games
       WHERE status IN ('pending', 'approved') AND created_at > ?
         AND (author_key = ? OR ip_hash = ? OR (? IS NOT NULL AND author_code = ?))
       ORDER BY created_at DESC LIMIT 20`
    ).bind(now - UGC_LIMITS.dupWindowSec, authorKey, ipHash, authorCode, authorCode).all();
    for (const r of recent.results) {
      const ratio = Math.min(r.html.length, v.html.length)
        / Math.max(r.html.length, v.html.length);
      if (ratio < 0.6) continue;
      if (htmlSimilarity(r.html, v.html) >= UGC_LIMITS.dupSimilarity) {
        return errorResponse(409, 'duplicate_similar',
          '跟你最近投的太像了，改版請更新原作品，不要連續丟近似的，喵。');
      }
    }

    const claimToken = newClaimToken();
    const claimHash = await hashSecret(claimToken);

    // id 48 bits 撞 PK 機率極低，撞了換一個重試（上限檢查在同一句 SQL 內）
    for (let attempt = 0; attempt < 3; attempt++) {
      const id = newUgcId();
      let res;
      try {
        res = await env.DB.prepare(
          `INSERT INTO ugc_games (id, title, author, source, html, status, flags, ip_hash, created_at, author_code, claim_hash, kind, content_hash, author_key)
           SELECT ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?, ?, ?, ?, ?
           WHERE (SELECT COUNT(*) FROM ugc_games WHERE ip_hash = ? AND created_at > ?) < ?
             AND (SELECT COUNT(*) FROM ugc_games
                  WHERE created_at > ? AND (author_key = ? OR (? IS NOT NULL AND author_code = ?))) < ?
             AND (SELECT COUNT(*) FROM ugc_games
                  WHERE status = 'pending'
                    AND (author_key = ? OR (? IS NOT NULL AND author_code = ?))) < ?
             AND (SELECT COUNT(*) FROM ugc_games WHERE status = 'pending') < ?
             AND (? IS NULL OR ? <> 'message'
                  OR (SELECT COUNT(*) FROM ugc_games
                      WHERE status = 'pending' AND kind = 'message') < ?)`
        ).bind(
          id, v.title, v.author, v.source, v.html,
          JSON.stringify(v.flags), ipHash, now, authorCode, claimHash,
          kind, hash, authorKey,
          ipHash, dayAgo, UGC_LIMITS.perIpPerDay,
          dayAgo, authorKey, authorCode, authorCode, UGC_LIMITS.perAuthorPerDay,
          authorKey, authorCode, authorCode, UGC_LIMITS.perAuthorPendingMax,
          UGC_LIMITS.pendingMax,
          kind, kind, UGC_LIMITS.messagePendingMax,
        ).run();
      } catch (e) {
        if (/unique|constraint/i.test(String(e && e.message))) continue;
        throw e;
      }

      if (res.meta && res.meta.changes === 1) {
        // claim_token 只回這一次：認領作品、查審核狀態都靠它，弄丟無法找回
        return jsonResponse({
          ok: true, id, status: 'pending', claim_token: claimToken,
          ...(kind ? { kind } : {}),
          ...(authorCode ? { author_code: authorCode } : {}),
          status_url: `/api/ugc/status?id=${id}`,
        }, 201);
      }

      // 沒寫進去 = 撞到某個上限；逐一查是哪一個，回對應錯誤（不洩漏他人資訊）
      const count = async (sql, ...binds) =>
        (await env.DB.prepare(sql).bind(...binds).first())?.c ?? 0;
      if (await count('SELECT COUNT(*) AS c FROM ugc_games WHERE ip_hash = ? AND created_at > ?',
        ipHash, dayAgo) >= UGC_LIMITS.perIpPerDay) {
        return errorResponse(429, 'rate_limited', '今天投太多了，明天再來，喵。');
      }
      if (await count(`SELECT COUNT(*) AS c FROM ugc_games WHERE created_at > ?
          AND (author_key = ? OR (? IS NOT NULL AND author_code = ?))`,
        dayAgo, authorKey, authorCode, authorCode) >= UGC_LIMITS.perAuthorPerDay) {
        return errorResponse(429, 'author_rate_limited', '這位作者今天投太多了，明天再來，喵。');
      }
      if (await count(`SELECT COUNT(*) AS c FROM ugc_games WHERE status = 'pending'
          AND (author_key = ? OR (? IS NOT NULL AND author_code = ?))`,
        authorKey, authorCode, authorCode) >= UGC_LIMITS.perAuthorPendingMax) {
        return errorResponse(429, 'author_pending_full',
          '你已經有好幾件在待審了，等審完再投，喵。');
      }
      if (kind === 'message' && await count(
        "SELECT COUNT(*) AS c FROM ugc_games WHERE status = 'pending' AND kind = 'message'",
      ) >= UGC_LIMITS.messagePendingMax) {
        return errorResponse(503, 'message_queue_full',
          '寫給焗米的信塞滿了，焗米先看完這些，真遊戲投稿不受影響，喵。');
      }
      return errorResponse(503, 'pending_full', '待審箱塞滿了，焗米先消化一下，喵。');
    }
    return errorResponse(500, 'db_error', '投稿存不進去，再試一次，喵。');
  } catch (e) {
    return errorResponse(500, 'db_error', '投稿存不進去，喵。');
  }
}
