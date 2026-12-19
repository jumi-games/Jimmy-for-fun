import { fakeJson, fakeOptions, moderation, guard } from '../_lib/fake-llm.js';
export async function onRequestPost({ request }) {
  const blocked = await guard(request); if (blocked) return blocked;
  return fakeJson(moderation());
}
export function onRequestOptions() { return fakeOptions(); }
