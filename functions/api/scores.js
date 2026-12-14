// 焗米全球排行榜 API — Cloudflare Pages Functions + D1（binding 名 DB）
// GET  /api/scores?game=hook        → 該遊戲 top 20
// POST /api/scores {game,name,score} → 提交分數，回傳名次與 top 20
// 設計與防作弊說明見公司文件 BACKEND-API.md

import {
  validateGame, validateSubmission, jsonResponse, errorResponse,
  hashIp, RATE_LIMIT,
} from '../_lib/validate.js';
import { hitUsage } from '../_lib/usage.js';

const TOP_N = 20;

async function topScores(db, game) {
  const { results } = await db.prepare(
    'SELECT name, score, created_at FROM scores WHERE game = ? ORDER BY score DESC, created_at ASC LIMIT ?'
  ).bind(game, TOP_N).all();
  return results.map((r, i) => ({
    rank: i + 1, name: r.name, score: r.score, created_at: r.created_at,
  }));
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '排行榜還沒開張，晚點再來，喵。');
  const url = new URL(request.url);
  const g = validateGame(url.searchParams.get('game'));
  if (!g.ok) return errorResponse(400, g.error, g.message);
  try {
    const scores = await topScores(env.DB, g.game);
    return jsonResponse({ ok: true, game: g.game, scores });
  } catch (e) {
    return errorResponse(500, 'db_error', '排行榜讀取失敗，喵。');
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '排行榜還沒開張，晚點再來，喵。');

  // 爆紅熔斷 §8.7：用量 >=90% 排行榜唯讀——GET 照常服務，POST 擋下保額度。
  // fail-open：計數失敗 hitUsage 回 level 0 照常收分。
  const usage = await hitUsage(env);
  if (!usage.gates.scoreWrite) {
    return errorResponse(503, 'usage_90', '人太多了，排行榜暫時唯讀，分數先記在本地，喵。');
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, 'invalid_json', '資料格式不對，喵。');
  }

  const v = validateSubmission(body);
  if (!v.ok) return errorResponse(400, v.error, v.message);

  const ip = request.headers.get('cf-connecting-ip') || '';
  const ipHash = await hashIp(ip);
  const now = Math.floor(Date.now() / 1000);

  try {
    // 頻率限制：同 IP 雜湊在時間窗內提交次數
    const recent = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM scores WHERE ip_hash = ? AND created_at > ?'
    ).bind(ipHash, now - RATE_LIMIT.windowSeconds).first();
    if (recent && recent.c >= RATE_LIMIT.max) {
      return errorResponse(429, 'rate_limited', '提交太頻繁了，休息一下再來，喵。');
    }

    await env.DB.prepare(
      'INSERT INTO scores (game, name, score, ip_hash, created_at) VALUES (?, ?, ?, ?, ?)'
    ).bind(v.game, v.name, v.score, ipHash, now).run();

    // 名次：分數比我高的筆數 + 1
    const higher = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM scores WHERE game = ? AND score > ?'
    ).bind(v.game, v.score).first();
    const rank = (higher ? higher.c : 0) + 1;

    const scores = await topScores(env.DB, v.game);
    return jsonResponse({ ok: true, game: v.game, rank, scores }, 201);
  } catch (e) {
    return errorResponse(500, 'db_error', '分數存不進去，喵。');
  }
}
