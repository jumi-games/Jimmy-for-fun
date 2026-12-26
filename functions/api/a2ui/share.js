// A2UI 短 id 分享 — Phase 1
// POST /api/a2ui/share {spec}      → {ok,id,url,deduped?}（validator+退化閘門過才存）
// GET  /api/a2ui/share?id=<12hex>  → {ok,id,title,author,plays,spec}
// 規格存 D1 a2ui_shares，分享 URL 是 /a2ui/?g=<id>，不把 spec 塞 URL。
// 限流：同 ip_hash 滾動 24h 新建 30 件（去重命中不計）、全域上限見 _lib/a2ui.js。

import {
  jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked,
} from '../../_lib/validate.js';
import {
  A2UI_LIMITS, isValidA2uiId, newA2uiId, canonicalSpec, specHash,
  templateNameForHash, validateShareSpec, degenerateGate, authorBlocked, ensureA2uiTable,
} from '../../_lib/a2ui.js';

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '分享箱還沒開張，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准借焗米存遊戲，喵。');

  const parsed = await readJsonBody(request, A2UI_LIMITS.bodyMax);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const spec = parsed.body && parsed.body.spec;

  const v = validateShareSpec(spec);
  if (!v.ok) {
    return jsonResponse({
      ok: false, error: v.error, message: v.message,
      ...(v.errors ? { errors: v.errors } : {}),
    }, 400);
  }

  const hash = await specHash(spec);
  const official = await templateNameForHash(hash);
  if (authorBlocked(spec, !!official)) {
    return errorResponse(400, 'reserved_author', '這個作者名是焗米的，不准冒名，喵。');
  }

  const gate = degenerateGate(spec);
  if (!gate.ok) {
    return jsonResponse({
      ok: false, error: gate.error, message: gate.message, gate: gate.gate,
    }, 400);
  }

  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  const now = Math.floor(Date.now() / 1000);
  const dayAgo = now - 86400;
  const title = spec.meta.title;
  const author = spec.meta.author || '';

  try {
    await ensureA2uiTable(env.DB);

    // 去重：同規格回同 id，不重複佔列、不吃限流
    const existing = await env.DB.prepare(
      'SELECT id FROM a2ui_shares WHERE spec_hash = ?').bind(hash).first();
    if (existing) {
      return jsonResponse({ ok: true, id: existing.id, url: `/a2ui/?g=${existing.id}`, deduped: true });
    }

    for (let attempt = 0; attempt < 3; attempt++) {
      const id = newA2uiId();
      let res;
      try {
        res = await env.DB.prepare(
          `INSERT INTO a2ui_shares (id, spec_hash, title, author, spec, ip_hash, created_at)
           SELECT ?, ?, ?, ?, ?, ?, ?
           WHERE (SELECT COUNT(*) FROM a2ui_shares WHERE ip_hash = ? AND created_at > ?) < ?
             AND (SELECT COUNT(*) FROM a2ui_shares) < ?`
        ).bind(
          id, hash, title, author, canonicalSpec(spec), ipHash, now,
          ipHash, dayAgo, A2UI_LIMITS.perIpPerDay, A2UI_LIMITS.totalMax,
        ).run();
      } catch (e) {
        if (/unique|constraint/i.test(String(e && e.message))) {
          // 併發同規格或 id 撞碼：先查去重，查不到就換 id 重試
          const again = await env.DB.prepare(
            'SELECT id FROM a2ui_shares WHERE spec_hash = ?').bind(hash).first();
          if (again) {
            return jsonResponse({ ok: true, id: again.id, url: `/a2ui/?g=${again.id}`, deduped: true });
          }
          continue;
        }
        throw e;
      }
      if (res.meta && res.meta.changes === 1) {
        return jsonResponse({ ok: true, id, url: `/a2ui/?g=${id}` }, 201);
      }
      const mine = await env.DB.prepare(
        'SELECT COUNT(*) AS c FROM a2ui_shares WHERE ip_hash = ? AND created_at > ?'
      ).bind(ipHash, dayAgo).first();
      if (mine && mine.c >= A2UI_LIMITS.perIpPerDay) {
        return errorResponse(429, 'rate_limited', '今天分享太多了，明天再來，喵。');
      }
      return errorResponse(503, 'shares_full', '分享箱塞滿了，焗米先消化一下，喵。');
    }
    return errorResponse(500, 'db_error', '分享存不進去，再試一次，喵。');
  } catch (e) {
    return errorResponse(500, 'db_error', '分享存不進去，喵。');
  }
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '分享箱還沒開張，晚點再來，喵。');
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!isValidA2uiId(id)) return errorResponse(400, 'invalid_id', '短連結格式不對，喵。');
  try {
    await ensureA2uiTable(env.DB);
    const row = await env.DB.prepare(
      'SELECT id, title, author, spec, plays, created_at FROM a2ui_shares WHERE id = ?'
    ).bind(id).first();
    if (!row) return errorResponse(404, 'not_found', '找不到這款遊戲，連結可能打錯了，喵。');
    await env.DB.prepare(
      'UPDATE a2ui_shares SET plays = plays + 1 WHERE id = ?').bind(id).run();
    let spec;
    try { spec = JSON.parse(row.spec); } catch {
      return errorResponse(500, 'db_error', '這款遊戲的規格壞了，喵。');
    }
    return jsonResponse({
      ok: true, id: row.id, title: row.title, author: row.author,
      plays: row.plays + 1, created_at: row.created_at, spec,
    });
  } catch (e) {
    return errorResponse(500, 'db_error', '讀不到這款遊戲，喵。');
  }
}
