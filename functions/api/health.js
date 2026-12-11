// GET /api/health — 服務存活與 D1 binding 狀態
import { jsonResponse } from '../_lib/validate.js';

export async function onRequestGet({ env }) {
  let db = 'not_bound';
  if (env.DB) {
    try {
      await env.DB.prepare('SELECT 1').first();
      db = 'ok';
    } catch {
      db = 'error';
    }
  }
  return jsonResponse({
    ok: true,
    service: 'jumi-games-api',
    db,
    ai: !!(env.GEMINI_API_KEY || env.OPENROUTER_API_KEY || env.AI),
    time: new Date().toISOString(),
    message: '焗米在，喵。',
  });
}
