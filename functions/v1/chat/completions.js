// POST /v1/chat/completions — OpenAI 相容外殼，裡面是貓。
import { fakeJson, fakeOptions, chatCompletion, chatStream, readBodyStats, guard, recordBait } from '../../_lib/fake-llm.js';
export async function onRequestPost(ctx) { const { request } = ctx;
  const blocked = await guard(request); if (blocked) return blocked;
  recordBait(ctx, 'chat');
  const { chars, json } = await readBodyStats(request);
  const model = json && typeof json.model === 'string' ? json.model : '';
  if (json && json.stream === true) return chatStream({ model, chars });
  return fakeJson(chatCompletion({ model, chars }));
}
export function onRequestGet() {
  return fakeJson({ error: { message: '用 POST 來，喵。或者直接去玩真免費遊戲。', type: 'cat_method' } }, 405);
}
export function onRequestOptions() { return fakeOptions(); }
