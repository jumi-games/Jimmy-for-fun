// POST /v1/messages — Anthropic 相容外殼，裡面是貓。
import { fakeJson, fakeOptions, anthropicMessage, readBodyStats, guard } from '../_lib/fake-llm.js';
export async function onRequestPost({ request }) {
  const blocked = await guard(request); if (blocked) return blocked;
  const { chars, json } = await readBodyStats(request);
  return fakeJson(anthropicMessage({ model: json?.model || '', chars }));
}
export function onRequestOptions() { return fakeOptions(); }
