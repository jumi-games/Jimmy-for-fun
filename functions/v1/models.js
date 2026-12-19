// GET /v1/models — 假 LLM 模型清單（貓）。見 _lib/fake-llm.js 安全紅線。
import { fakeJson, fakeOptions, modelsList } from '../_lib/fake-llm.js';
export function onRequestGet() { return fakeJson(modelsList()); }
export function onRequestOptions() { return fakeOptions('GET, OPTIONS'); }
