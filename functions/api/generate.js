import { fakeJson, fakeOptions, ollamaGenerate, readBodyStats, guard, recordBait } from '../_lib/fake-llm.js';
export async function onRequestPost(ctx) { const { request } = ctx;
  const blocked = await guard(request); if (blocked) return blocked;
  recordBait(ctx, 'generate');
  const { chars, json } = await readBodyStats(request);
  return fakeJson(ollamaGenerate({ model: json?.model || '', chars }));
}
export function onRequestOptions() { return fakeOptions(); }
