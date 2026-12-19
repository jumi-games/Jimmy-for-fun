// GET /api/tags — Ollama 相容外殼，裡面是貓。
import { fakeJson, fakeOptions, ollamaTags, recordBait } from '../_lib/fake-llm.js';
export function onRequestGet(ctx) { recordBait(ctx, 'tags'); return fakeJson(ollamaTags()); }
export function onRequestOptions() { return fakeOptions('GET, OPTIONS'); }
