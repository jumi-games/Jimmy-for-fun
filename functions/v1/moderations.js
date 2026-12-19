import { fakeJson, fakeOptions, moderation, guard, recordBait } from '../_lib/fake-llm.js';
export async function onRequestPost(ctx) { const { request } = ctx;
  const blocked = await guard(request); if (blocked) return blocked;
  recordBait(ctx, 'moderations');
  return fakeJson(moderation());
}
export function onRequestOptions() { return fakeOptions(); }
