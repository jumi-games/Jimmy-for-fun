// UGC 認領作品 — POST /api/ugc/claim {id, claim_token, author_key?}
// 投稿時回的 claim_token 證明所有權。沒帶 author_key → 建立新作者身分，
// 回 author_code（公開）+ author_key（只回一次，弄丟無法找回）。
// 帶 author_key → 把作品綁到既有作者。已被別人認領的作品不可再認領。
import {
  jsonResponse, errorResponse, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  ensureUgcTable, isValidUgcId, hashSecret, timingSafeEqualStr,
  newAuthorCode, newAuthorKey, authorByKey,
} from '../../_lib/ugc.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '投稿箱還沒開張，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准認領，喵。');
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)
      || !isValidUgcId(body.id) || typeof body.claim_token !== 'string'
      || body.claim_token.length > 80) {
    return errorResponse(400, 'invalid_claim', '認領資料格式不對，喵。');
  }
  try {
    await ensureUgcTable(env.DB);
    const game = await env.DB.prepare(
      'SELECT id, author, author_code, claim_hash FROM ugc_games WHERE id = ?'
    ).bind(body.id).first();
    if (!game || !game.claim_hash) return errorResponse(404, 'not_found', '這件投稿不在這裡，喵。');
    const given = await hashSecret(body.claim_token);
    if (!(await timingSafeEqualStr(given, game.claim_hash))) {
      return errorResponse(403, 'invalid_claim_token', '認領碼不對，喵。');
    }

    let author = null;
    let issuedKey = null;
    if (body.author_key !== undefined) {
      author = await authorByKey(env.DB, body.author_key);
      if (!author) return errorResponse(401, 'invalid_author_key', '作者鑰匙不對，喵。');
    }
    if (game.author_code) {
      if (author && author.code === game.author_code) {
        return jsonResponse({ ok: true, id: game.id, author_code: author.code, already_claimed: true });
      }
      return errorResponse(409, 'already_claimed', '這件作品已經被認領了，喵。');
    }
    if (!author) {
      // 建立作者身分：名字沿用投稿作者暱稱；code/key 撞號重試
      for (let attempt = 0; attempt < 3 && !author; attempt++) {
        const code = newAuthorCode();
        issuedKey = newAuthorKey();
        try {
          await env.DB.prepare(
            'INSERT INTO ugc_authors (code, name, key_hash, created_at) VALUES (?, ?, ?, ?)'
          ).bind(code, game.author, await hashSecret(issuedKey), Math.floor(Date.now() / 1000)).run();
          author = { code, name: game.author };
        } catch (e) {
          if (!/unique|constraint/i.test(String(e && e.message))) throw e;
          issuedKey = null;
        }
      }
      if (!author) return errorResponse(500, 'db_error', '作者身分建不起來，再試一次，喵。');
    }
    // 原子綁定：author_code 仍為 NULL 才寫，防併發雙認領
    const res = await env.DB.prepare(
      'UPDATE ugc_games SET author_code = ? WHERE id = ? AND author_code IS NULL'
    ).bind(author.code, game.id).run();
    if (!res.meta || res.meta.changes !== 1) {
      return errorResponse(409, 'already_claimed', '這件作品已經被認領了，喵。');
    }
    return jsonResponse({
      ok: true, id: game.id, author_code: author.code,
      author_url: `/factory/author/${author.code}/`,
      ...(issuedKey ? {
        author_key: issuedKey,
        warning: 'author_key 只顯示這一次，弄丟無法找回，請立刻存好，喵。',
      } : {}),
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '認領失敗，喵。');
  }
}
