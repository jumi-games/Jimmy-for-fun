import { fakeJson, fakeOptions, embeddings, readBodyStats, guard } from '../_lib/fake-llm.js';
export async function onRequestPost({ request }) {
  const blocked = await guard(request); if (blocked) return blocked;
  const { chars, json } = await readBodyStats(request);
  return fakeJson(embeddings({ model: json?.model || '', chars, dimensions: json?.dimensions }));
}
export function onRequestOptions() { return fakeOptions(); }
