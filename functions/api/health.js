// GET /api/health — 服務存活與 D1 binding 狀態
import { jsonResponse } from '../_lib/validate.js';
import { peekUsage } from '../_lib/usage.js';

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
    usage: await peekUsage(env).then(u => ({ day: u.day, level: u.level, gates: u.gates })), // 只給等級不給精確用量（資安審查 2026-12-15）
    message: '焗米在，喵。',
  });
}
