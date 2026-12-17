// GET /api/v1/ — 焗米公開 API v1 索引（免註冊、免 API key、無個資）

import {
  API_VERSION, SITE, v1Json, v1Options, rateLimit, rateHeaders,
  rateLimitedResponse, RATE_GET,
} from '../../_lib/public-v1.js';

export async function onRequestGet({ request }) {
  const rl = await rateLimit(request, RATE_GET);
  if (!rl.ok) return rateLimitedResponse(rl);
  return v1Json({
    ok: true,
    api: 'jumi-public-api',
    version: API_VERSION,
    cat: '焗米，橘白貓，很吵，兩眼都霧霧的程度不同，不穿衣服。飯呢？',
    auth: 'none',
    rate_limit: 'GET 120/min/IP, POST /judge 30/min/IP (429 + Retry-After)',
    endpoints: [
      { method: 'GET', path: '/api/v1/games', desc: '遊戲清單 ?limit&offset&q',
        url: `${SITE}/api/v1/games` },
      { method: 'GET', path: '/api/v1/meow', desc: '焗米台詞隨機一句 ?mood=hungry|loud|rub|foggy|dance|nap',
        url: `${SITE}/api/v1/meow` },
      { method: 'GET', path: '/api/v1/challenge', desc: '每日挑戰（台北日期種子，同日同題）?date=today|YYYY-MM-DD',
        url: `${SITE}/api/v1/challenge` },
      { method: 'POST', path: '/api/v1/judge', desc: '晶片判分 JS 鏡像 {"hex":"..."}，≤128 bytes，作弊 opcode 拒',
        url: `${SITE}/api/v1/judge` },
      { method: 'GET', path: '/api/v1/leaderboard', desc: '排行榜 ?game=<id>&limit=1..50',
        url: `${SITE}/api/v1/leaderboard?game=hook` },
      { method: 'GET', path: '/api/v1/assets', desc: '公開素材包 manifest ?category=jumi|prop|enemy|background|ui|audio',
        url: `${SITE}/api/v1/assets` },
    ],
    docs: `${SITE}/llms.txt`,
    openapi: `${SITE}/openapi.json`,
  }, { cache: 'public, max-age=300', extra: rateHeaders(rl) });
}

export function onRequestOptions() { return v1Options('GET, OPTIONS'); }
