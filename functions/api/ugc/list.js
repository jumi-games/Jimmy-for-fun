// UGC 已過審清單 — GET /api/ugc/list?limit=50（上限 50）
// 只回 approved 的公開欄位，不含 html / ip_hash / flags。
// 防洪曝光（2026-12-27）：
// - 訊息型（kind='message'，寫給焗米的信）預設不進列表，只留直接連結
//   （/factory/?game=<id> 與 /api/ugc/game 照常）；?include=message 才回，
//   且封頂 min(5, limit 的 20%)、排在真遊戲後面。
// - 同作者曝光上限 3 件，單一作者核准再多也洗不了版。

import { jsonResponse, errorResponse } from '../../_lib/validate.js';
import { ensureUgcTable, UGC_LIMITS, normalizeAuthorKey } from '../../_lib/ugc.js';

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  const url = new URL(request.url);
  const raw = Number(url.searchParams.get('limit'));
  const limit = Number.isFinite(raw) && raw > 0
    ? Math.min(Math.floor(raw), UGC_LIMITS.listMax)
    : UGC_LIMITS.listMax;
  const includeMessage = url.searchParams.get('include') === 'message';
  try {
    await ensureUgcTable(env.DB);
    // 多抓一些再套曝光上限（同作者封頂會濾掉一部分）；2000 件內完整，
    // 超過代表工廠已大到需要分頁，屆時再改 keyset 分頁。
    const { results } = await env.DB.prepare(
      `SELECT id, title, author, author_code, source, version, kind, created_at
       FROM ugc_games
       WHERE status = 'approved' AND removed_at IS NULL
       ORDER BY created_at DESC LIMIT 2000`
    ).all();

    const perAuthor = new Map();
    const take = (rows, cap) => {
      const out = [];
      for (const r of rows) {
        if (out.length >= cap) break;
        const key = r.author_code || normalizeAuthorKey(r.author);
        const n = perAuthor.get(key) || 0;
        if (n >= UGC_LIMITS.listPerAuthorMax) continue;
        perAuthor.set(key, n + 1);
        out.push({
          id: r.id, title: r.title, author: r.author, author_code: r.author_code,
          source: r.source, version: r.version, kind: r.kind || 'game',
          created_at: r.created_at,
        });
      }
      return out;
    };

    const gameRows = results.filter(r => r.kind !== 'message');
    const messageRows = results.filter(r => r.kind === 'message');
    let games = take(gameRows, limit);
    let messageIncluded = 0;
    if (includeMessage && games.length < limit) {
      const msgCap = Math.min(
        UGC_LIMITS.listMessageMax,
        Math.floor(limit * UGC_LIMITS.listMessageShare),
        limit - games.length,
      );
      const msgs = take(messageRows, msgCap);
      messageIncluded = msgs.length;
      games = games.concat(msgs);
    }
    return jsonResponse({
      ok: true,
      games,
      // 讓前端知道有信被收起來（可顯示「寫給焗米的信 N 封」入口），不洩漏內容
      message_total: messageRows.length,
      message_included: messageIncluded,
    }, 200, {
      'cache-control': 'public, max-age=60',
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '清單讀取失敗，喵。');
  }
}
