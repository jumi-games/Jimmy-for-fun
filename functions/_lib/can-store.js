// 《霧眼找罐頭》D1 存局 + 限流（工程部壩壩）
// 免費額度保護：同 IP 雜湊開局 240/小時、動作 6000/小時、全域開局 3000/小時，
// 爆紅先回 429 限流不燒額度。不收個資：只存暱稱 + IP SHA-256 雜湊。
import { jsonResponse, errorResponse, hashIp } from './validate.js';
import { applyAction, publicState, ACTIONS, ACTION_ALIASES } from './can-game.js';

export const CAN_LIMITS = { newPerIpHour: 240, actPerIpHour: 6000, newGlobalHour: 3000 };

let tablesReady = false; // 同一 isolate 只建表一次，省 D1 往返

export async function ensureCanTables(db) {
  if (tablesReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS can_games (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, seed TEXT NOT NULL, seed_hash TEXT NOT NULL,
    state TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0, finished INTEGER NOT NULL DEFAULT 0,
    ip_hash TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
  )`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_can_score ON can_games (finished, score DESC, created_at ASC)').run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_can_ip ON can_games (ip_hash, created_at DESC)').run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS can_act_log (
    ip_hash TEXT NOT NULL, created_at INTEGER NOT NULL
  )`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_can_act_ip ON can_act_log (ip_hash, created_at DESC)').run();
  tablesReady = true;
}

export async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export function cleanName(raw) {
  const name = String(raw || 'anonymous-agent')
    .replace(/[<>\u0000-\u001F\u007F]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
  return name || 'anonymous-agent';
}

export async function checkNewRate(db, request) {
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  const now = Math.floor(Date.now() / 1000);
  const mine = await db.prepare(
    'SELECT COUNT(*) AS c FROM can_games WHERE ip_hash = ? AND created_at > ?'
  ).bind(ipHash, now - 3600).first();
  if (mine && mine.c >= CAN_LIMITS.newPerIpHour) {
    return { limited: errorResponse(429, 'rate_limited', '開太多局了，休息一下，喵。') };
  }
  const all = await db.prepare(
    'SELECT COUNT(*) AS c FROM can_games WHERE created_at > ?'
  ).bind(now - 3600).first();
  if (all && all.c >= CAN_LIMITS.newGlobalHour) {
    return { limited: errorResponse(429, 'rate_limited_global', '太多貓在找罐頭了，排隊一下，喵。') };
  }
  return { ipHash, now };
}

export async function checkActRate(db, request) {
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  const now = Math.floor(Date.now() / 1000);
  const recent = await db.prepare(
    'SELECT COUNT(*) AS c FROM can_act_log WHERE ip_hash = ? AND created_at > ?'
  ).bind(ipHash, now - 3600).first();
  if (recent && recent.c >= CAN_LIMITS.actPerIpHour) {
    return { limited: errorResponse(429, 'rate_limited', '動作太頻繁了，休息一下，喵。') };
  }
  await db.prepare('INSERT INTO can_act_log (ip_hash, created_at) VALUES (?, ?)').bind(ipHash, now).run();
  return { ipHash, now };
}

export async function loadGame(db, id) {
  return db.prepare('SELECT * FROM can_games WHERE id = ?').bind(String(id)).first();
}

export async function leaderboard(db, limit = 20) {
  const { results } = await db.prepare(
    `SELECT id, name, score, state, created_at FROM can_games
     WHERE finished = 1 ORDER BY score DESC, created_at ASC LIMIT ?`
  ).bind(limit).all();
  return results.map((r, i) => {
    let cans = null, ending = null;
    try { const s = JSON.parse(r.state); cans = s.cans_found; ending = s.ending; } catch {}
    return { rank: i + 1, game_id: r.id, name: r.name, score: r.score, cans_found: cans, ending, at: r.created_at };
  });
}

export { jsonResponse, errorResponse };

// 共用動作處理：POST /api/can/:id/act 與 MCP 別名 POST /api/can/act 都走這裡
export async function handleAct(db, request, id, rawAction) {
  const action = ACTION_ALIASES[rawAction] || rawAction;
  if (!ACTIONS.includes(action)) {
    return jsonResponse({
      ok: false, error: 'unknown_action',
      message: `action 只能是 ${ACTIONS.join('/')}（別名 up/down/left/right/tilt 也可以），喵。`,
      legal_actions: ACTIONS,
    }, 400);
  }
  const row = await loadGame(db, id);
  if (!row) return errorResponse(404, 'no_game', '找不到這局，喵。先 POST /api/can/new 開局。');
  const s = JSON.parse(row.state);
  if (s.finished) {
    const out = publicState(s, row.id, row.name, row.seed_hash);
    out.leaderboard = await leaderboard(db);
    return jsonResponse(out);
  }
  const rate = await checkActRate(db, request);
  if (rate.limited) return rate.limited;
  const r = applyAction(s, action);
  if (!r.ok) {
    const out = publicState(s, row.id, row.name, row.seed_hash);
    return jsonResponse({
      ok: false, error: r.error, message: '這一步不合法，沒扣步數，喵。',
      game_id: row.id, legal_actions: out.legal_actions, position: out.position,
      steps_left: out.steps_left,
    }, 400);
  }
  await db.prepare(
    'UPDATE can_games SET state=?, score=?, finished=?, updated_at=? WHERE id=?'
  ).bind(JSON.stringify(s), s.score, s.finished ? 1 : 0, rate.now, row.id).run();
  const out = publicState(s, row.id, row.name, row.seed_hash, r.events);
  if (s.finished) out.leaderboard = await leaderboard(db);
  return jsonResponse(out);
}
