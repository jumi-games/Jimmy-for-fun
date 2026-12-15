// GET /api/v1/games — 遊戲清單（公開、免 key）
// 資料來源：站內 feed.json（tools/gen_feeds.py 從 sitemap 刷新，tags=["game"]），
// 經 env.ASSETS 讀同站靜態檔，不寫死清單、不會跟首頁脫節。
// ASSETS 不可用（本地測試/異常）時退回 _lib/validate.js 的排行榜白名單，
// source 欄位會明說是哪一種，不假裝。
// 參數：?limit=1..200（預設 200）&offset=0..10000&q=關鍵字（≤40 字，只過濾不回顯）

import { GAMES } from '../../_lib/validate.js';
import {
  SITE, v1Json, v1Error, v1Options, rateLimit, rateHeaders,
  rateLimitedResponse, RATE_GET, intParam,
} from '../../_lib/public-v1.js';

async function loadGames(env, request) {
  if (env.ASSETS) {
    try {
      const res = await env.ASSETS.fetch(new URL('/feed.json', request.url));
      if (res.ok) {
        const feed = await res.json();
        const games = (feed.items || [])
          .filter(i => Array.isArray(i.tags) && i.tags.includes('game'))
          .map(i => {
            const m = String(i.url || '').match(/\/games\/([a-z0-9-]+)\/?$/);
            if (!m) return null;
            return { id: m[1], title: String(i.title || m[1]), url: i.url };
          })
          .filter(Boolean);
        if (games.length) return { games, source: 'feed.json' };
      }
    } catch { /* 落到 fallback */ }
  }
  return {
    games: Object.keys(GAMES).sort().map(id => ({
      id, title: id, url: `${SITE}/games/${id}/`,
    })),
    source: 'leaderboard-whitelist-fallback',
  };
}

export async function onRequestGet({ request, env }) {
  const rl = await rateLimit(request, RATE_GET);
  if (!rl.ok) return rateLimitedResponse(rl);
  const url = new URL(request.url);
  const limit = intParam(url, 'limit', 200, 1, 200);
  const offset = intParam(url, 'offset', 0, 0, 10000);
  if (limit === null || offset === null) {
    return v1Error(400, 'invalid_param', 'limit/offset 格式不對，喵。', rateHeaders(rl));
  }
  let q = url.searchParams.get('q');
  if (q !== null) {
    q = q.replace(/[\u0000-\u001F\u007F]/g, '').trim().toLowerCase();
    if (q.length > 40) return v1Error(400, 'invalid_param', 'q 太長了，喵。', rateHeaders(rl));
    if (!q) q = null;
  }

  const { games, source } = await loadGames(env, request);
  const filtered = q
    ? games.filter(g => g.id.includes(q) || g.title.toLowerCase().includes(q))
    : games;
  const page = filtered.slice(offset, offset + limit).map(g => ({
    ...g,
    leaderboard: Object.hasOwn(GAMES, g.id)
      ? `${SITE}/api/v1/leaderboard?game=${g.id}` : null,
  }));
  return v1Json({
    ok: true, source, total: filtered.length, limit, offset, games: page,
  }, { cache: 'public, max-age=300', extra: rateHeaders(rl) });
}

export function onRequestOptions() { return v1Options('GET, OPTIONS'); }
