// GET /api/v1/challenge — 每日挑戰（公開、免 key）
// 台北日期種子 deterministic：同日所有人同題，午夜（台北）換題。
// 參數：?date=today|YYYY-MM-DD（選填；未來日期拒絕，防先看明天的題）

import {
  v1Json, v1Error, v1Options, rateLimit, rateHeaders,
  rateLimitedResponse, RATE_GET, dailyChallenge, parseChallengeDate,
} from '../../_lib/public-v1.js';

export async function onRequestGet({ request }) {
  const rl = await rateLimit(request, RATE_GET);
  if (!rl.ok) return rateLimitedResponse(rl);
  const date = parseChallengeDate(new URL(request.url).searchParams.get('date'));
  if (!date) {
    return v1Error(400, 'invalid_date', 'date 格式不對，或明天的題還沒出，急什麼，喵。',
      rateHeaders(rl));
  }
  return v1Json({ ok: true, ...dailyChallenge(date) },
    { cache: 'public, max-age=300', extra: rateHeaders(rl) });
}

export function onRequestOptions() { return v1Options('GET, OPTIONS'); }
