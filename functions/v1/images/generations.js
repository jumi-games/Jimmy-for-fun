import { fakeJson, fakeOptions, imageGeneration, guard } from '../../_lib/fake-llm.js';
export async function onRequestPost({ request }) {
  const blocked = await guard(request); if (blocked) return blocked;
  return fakeJson(imageGeneration());
}
export function onRequestOptions() { return fakeOptions(); }
