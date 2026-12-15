// GET /api/v1/leaderboard?game=<id> — 排行榜（公開、免 key，唯讀）
// 讀 D1 scores 表（binding DB，schema 見 functions/schema.sql）。
// 安全：game 先過 validateGame 白名單（含 daily-YYYY-MM-DD 等每日榜），
// SQL 參數綁定、只選 name/score/created_at——ip_hash 永遠不出門。
// 參數：game 必填；limit=1..50（預設 20）。
// DB 未綁定時降級回空榜 + db:"not_bound"（公開 API 不硬掛），真錯誤才 500。

import { validateGame } from '../../_lib/validate.js';
import {
  v1Json, v1Error, v1Options, rateLimit, rateHeaders,
  rateLimitedResponse, RATE_GET, intParam,
} from '../../_lib/public-v1.js';

export async function onRequestGet({ request, env }) {
  const rl = await rateLimit(request, RATE_GET);
  if (!rl.ok) return rateLimitedResponse(rl);
  const url = new URL(request.url);
  const g = validateGame(url.searchParams.get('game'));
  if (!g.ok) return v1Error(400, g.error, g.message, rateHeaders(rl));
  const limit = intParam(url, 'limit', 20, 1, 50);
  if (limit === null) {
    return v1Error(400, 'invalid_param', 'limit 格式不對，喵。', rateHeaders(rl));
  }
  if (!env.DB) {
    return v1Json({
      ok: true, game: g.game, db: 'not_bound', scores: [],
      message: '排行榜還沒開張，先玩遊戲，喵。',
    }, { extra: rateHeaders(rl) });
  }
  try {
    const { results } = await env.DB.prepare(
      'SELECT name, score, created_at FROM scores WHERE game = ? ORDER BY score DESC, created_at ASC LIMIT ?'
    ).bind(g.game, limit).all();
    return v1Json({
      ok: true, game: g.game, db: 'ok',
      scores: results.map((r, i) => ({
        rank: i + 1, name: r.name, score: r.score, created_at: r.created_at,
      })),
    }, { cache: 'public, max-age=30', extra: rateHeaders(rl) });
  } catch {
    return v1Error(500, 'db_error', '排行榜讀取失敗，喵。', rateHeaders(rl));
  }
}

export function onRequestOptions() { return v1Options('GET, OPTIONS'); }
