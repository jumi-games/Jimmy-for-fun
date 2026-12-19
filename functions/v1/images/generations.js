import { fakeJson, fakeOptions, imageGeneration, guard, recordBait } from '../../_lib/fake-llm.js';
export async function onRequestPost(ctx) { const { request } = ctx;
  const blocked = await guard(request); if (blocked) return blocked;
  recordBait(ctx, 'images');
  return fakeJson(imageGeneration());
}
export function onRequestOptions() { return fakeOptions(); }
