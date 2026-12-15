// GET /api/v1/meow — 焗米台詞隨機一句（公開、免 key）
// 參數：?mood=hungry|loud|rub|foggy|dance|nap（選填，enum 白名單）
// injection 防護：台詞全來自寫死池子，使用者輸入不拼接、不進 prompt、不回顯；
// mood 以外參數一律忽略。

import {
  v1Json, v1Error, v1Options, rateLimit, rateHeaders,
  rateLimitedResponse, RATE_GET, randomMeow, MEOW_MOODS,
} from '../../_lib/public-v1.js';

export async function onRequestGet({ request }) {
  const rl = await rateLimit(request, RATE_GET);
  if (!rl.ok) return rateLimitedResponse(rl);
  const mood = new URL(request.url).searchParams.get('mood');
  if (mood !== null && !MEOW_MOODS.includes(mood)) {
    return v1Error(400, 'invalid_mood',
      `mood 只能是 ${MEOW_MOODS.join('/')}，喵。`, rateHeaders(rl));
  }
  const { line, mood: picked } = randomMeow(mood);
  return v1Json({
    ok: true, cat: '焗米', line, mood: picked, moods: MEOW_MOODS,
  }, { extra: rateHeaders(rl) });
}

export function onRequestOptions() { return v1Options('GET, OPTIONS'); }
