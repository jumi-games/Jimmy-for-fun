// POST /api/chat — Ollama chat 相容外殼，裡面是貓。
import { fakeJson, fakeOptions, ollamaGenerate, readBodyStats, guard, recordBait } from '../_lib/fake-llm.js';
export async function onRequestPost(ctx) { const { request } = ctx;
  const blocked = await guard(request); if (blocked) return blocked;
  recordBait(ctx, 'ollama-chat');
  const { chars, json } = await readBodyStats(request);
  const g = ollamaGenerate({ model: json?.model || '', chars });
  return fakeJson({ model: g.model, created_at: g.created_at,
    message: { role: 'assistant', content: g.response },
    done: true, done_reason: g.done_reason, real_free: g.real_free });
}
export function onRequestOptions() { return fakeOptions(); }
