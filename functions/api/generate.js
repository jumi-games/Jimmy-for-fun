import { fakeJson, fakeOptions, ollamaGenerate, readBodyStats, guard } from '../_lib/fake-llm.js';
export async function onRequestPost({ request }) {
  const blocked = await guard(request); if (blocked) return blocked;
  const { chars, json } = await readBodyStats(request);
  return fakeJson(ollamaGenerate({ model: json?.model || '', chars }));
}
export function onRequestOptions() { return fakeOptions(); }
