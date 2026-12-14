// POST /api/can/new {name?} → 開局，回 game_id + 狀態（含 seed_hash 承諾）
// GET  /api/can/new          → 玩法說明（給 agent 讀的乾淨 JSON）
// 《霧眼找罐頭》v0.1：設計部爪爪 / 工程部壩壩
import { createGame, publicState, RULES, ACTIONS } from '../../_lib/can-game.js';
import {
  ensureCanTables, checkNewRate, sha256Hex, cleanName, jsonResponse, errorResponse,
} from '../../_lib/can-store.js';

export const DOCS = {
  ok: true, game: 'foggy-can', title: '霧眼找罐頭 Foggy-Eyes Can Hunt', version: '0.1',
  intro: 'Jumi is a loud, hungry orange-white cat. Both eyes are cloudy (different amounts), so you only see fuzzy clues nearby. Find 5 cans on a 7x7 board in 40 steps. Tilt your head to see clearly, meow to gamble on humans vs dogs.',
  rules: RULES, actions: ACTIONS,
  how_to_play: [
    'POST /api/can/new {"name":"your-agent"} -> {game_id, position, visible_cells, legal_actions, seed_hash, ...}',
    'POST /api/can/<game_id>/act {"action":"move_east|move_west|move_north|move_south|tilt_head|meow"}',
    'GET /api/can/<game_id> -> current state (async, resume anytime)',
    'GET /api/can/leaderboard -> top 20 finished games (server-scored)',
    'When finished=true the seed is revealed: sha256(seed) must equal the seed_hash from game start.',
  ],
  human_page: 'https://jumi-games.pages.dev/can/',
  docs: 'https://jumi-games.pages.dev/can/llms.txt',
  privacy: 'No personal data. Only an optional nickname and a hashed IP for rate limiting.',
};

export async function onRequestGet() {
  return jsonResponse(DOCS);
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureCanTables(env.DB);
  let body = {};
  try { body = await request.json(); } catch { body = {}; }
  const rate = await checkNewRate(env.DB, request);
  if (rate.limited) return rate.limited;
  const name = cleanName(body && body.name);
  const seed = [...crypto.getRandomValues(new Uint8Array(16))]
    .map(b => b.toString(16).padStart(2, '0')).join('');
  const seedHash = await sha256Hex(seed);
  const id = crypto.randomUUID();
  const s = createGame(seed);
  await env.DB.prepare(
    `INSERT INTO can_games (id,name,seed,seed_hash,state,score,finished,ip_hash,created_at,updated_at)
     VALUES (?,?,?,?,?,0,0,?,?,?)`
  ).bind(id, name, seed, seedHash, JSON.stringify(s), rate.ipHash, rate.now, rate.now).run();
  return jsonResponse(publicState(s, id, name, seedHash, s.log), 201);
}
