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
  if (Math.random() < 0.02) { // 機率清理，表不會無限長大
    await db.prepare('DELETE FROM can_act_log WHERE created_at <= ?').bind(now - 3600).run();
  }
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

// 狩獵監測：只回計數與最近暱稱/分數，絕不回 ip_hash
export async function canStats(db) {
  const now = Math.floor(Date.now() / 1000);
  const agg = await db.prepare(
    `SELECT COUNT(*) AS total_games,
            COALESCE(SUM(finished), 0) AS finished_games,
            COUNT(DISTINCT ip_hash) AS unique_players,
            COALESCE(SUM(created_at > ?), 0) AS games_last_hour,
            COALESCE(SUM(created_at > ?), 0) AS games_last_24h,
            MAX(created_at) AS last_game_at
     FROM can_games`
  ).bind(now - 3600, now - 86400).first();
  const best = await db.prepare(
    'SELECT MAX(score) AS best_score FROM can_games WHERE finished = 1'
  ).first();
  const acts = await db.prepare(
    'SELECT COUNT(*) AS c FROM can_act_log WHERE created_at > ?'
  ).bind(now - 3600).first();
  const { results } = await db.prepare(
    `SELECT name, score, finished, state, created_at FROM can_games
     ORDER BY created_at DESC LIMIT 10`
  ).all();
  return {
    ok: true, game: 'foggy-can',
    total_games: agg.total_games, finished_games: agg.finished_games,
    unique_players: agg.unique_players,
    games_last_hour: agg.games_last_hour, games_last_24h: agg.games_last_24h,
    acts_last_hour: acts ? acts.c : 0,
    best_score: best ? best.best_score : null,
    last_game_at: agg.last_game_at,
    recent: results.map(r => {
      let cans = null, ending = null;
      try { const st = JSON.parse(r.state); cans = st.cans_found; ending = st.ending; } catch {}
      return { name: r.name, score: r.score, cans_found: cans, finished: !!r.finished, ending, at: r.created_at };
    }),
    note: 'unique_players = distinct hashed IPs (no personal data stored); recent names are self-chosen nicknames',
  };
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
  const prevStep = s.step;
  const r = applyAction(s, action);
  if (!r.ok) {
    const out = publicState(s, row.id, row.name, row.seed_hash);
    return jsonResponse({
      ok: false, error: r.error, message: '這一步不合法，沒扣步數，喵。',
      game_id: row.id, legal_actions: out.legal_actions, position: out.position,
      steps_left: out.steps_left,
    }, 400);
  }
  const upd = await db.prepare(
    `UPDATE can_games SET state=?, score=?, finished=?, updated_at=?
     WHERE id=? AND json_extract(state, '$.step') = ?`
  ).bind(JSON.stringify(s), s.score, s.finished ? 1 : 0, rate.now, row.id, prevStep).run();
  if (upd && upd.meta && upd.meta.changes === 0) {
    // 平行 act 競態：別人（或同 agent 的另一個 tool call）先走了一步，回最新狀態請重試
    const fresh = await loadGame(db, row.id);
    const out = publicState(JSON.parse(fresh.state), fresh.id, fresh.name, fresh.seed_hash);
    return jsonResponse({ ...out, ok: false, error: 'conflict',
      message: '這局剛被另一個動作推進了，沒扣你的步。看最新狀態再下下一步，喵。' }, 409);
  }
  const out = publicState(s, row.id, row.name, row.seed_hash, r.events);
  if (s.finished) out.leaderboard = await leaderboard(db);
  return jsonResponse(out);
}
