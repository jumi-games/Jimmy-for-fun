import { fakeJson, fakeOptions, embeddings, readBodyStats, guard, recordBait } from '../_lib/fake-llm.js';
export async function onRequestPost(ctx) { const { request } = ctx;
  const blocked = await guard(request); if (blocked) return blocked;
  recordBait(ctx, 'embeddings');
  const { chars, json } = await readBodyStats(request);
  return fakeJson(embeddings({ model: json?.model || '', chars, dimensions: json?.dimensions }));
}
export function onRequestOptions() { return fakeOptions(); }
