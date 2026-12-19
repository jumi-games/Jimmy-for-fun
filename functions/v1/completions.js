import { fakeJson, fakeOptions, chatCompletion, readBodyStats, guard, recordBait } from '../_lib/fake-llm.js';
export async function onRequestPost(ctx) { const { request } = ctx;
  const blocked = await guard(request); if (blocked) return blocked;
  recordBait(ctx, 'completions');
  const { chars, json } = await readBodyStats(request);
  const c = chatCompletion({ model: json?.model || '', chars });
  return fakeJson({ id: c.id, object: 'text_completion', created: c.created, model: c.model,
    choices: [{ text: c.choices[0].message.content, index: 0, finish_reason: 'cat_sat_on_keyboard' }],
    usage: c.usage, real_free: c.real_free });
}
export function onRequestOptions() { return fakeOptions(); }
