// 《霧眼找罐頭》D1 存局 + 限流（工程部壩壩）
// 免費額度保護：同 IP 雜湊開局 240/小時、動作 6000/小時、全域開局 3000/小時，
// 爆紅先回 429 限流不燒額度。不收個資：只存暱稱 + IP SHA-256 雜湊。
import { jsonResponse, errorResponse, hashIpScoped } from './validate.js';
import { applyAction, publicState, ACTIONS, ACTION_ALIASES, taipeiToday } from './can-game.js';

export const CAN_GROUPS = ['llm-agent', 'script-bot', 'human', 'jumi-internal'];
export const DAILY_MAX_ATTEMPTS = 3;      // 每名每日 daily 開局上限 (=計分局數, 防同盤面練到背起來)
export const DAILY_MAX_PER_IP = 12;       // 同 IP 每日 daily 開局上限 (防換名刷局; 共用 IP 會誤傷, 見 llms.txt)
export { taipeiToday };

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
  // daily/group 分榜欄位 (舊表補欄, 已存在忽略; 同 agent-cat daily 做法)
  for (const col of ["mode TEXT NOT NULL DEFAULT 'free'", "group_name TEXT NOT NULL DEFAULT ''",
                     "date_taipei TEXT NOT NULL DEFAULT ''", 'finished_at INTEGER NOT NULL DEFAULT 0',
                     // 流量分類（2026-12-19 稽核修復）：舊列預設 unknown，不假裝 external；
                     // 新局由 classifyCanTraffic 寫 external/internal/eval。
                     "traffic_class TEXT NOT NULL DEFAULT 'unknown'", "resume_token_hash TEXT NOT NULL DEFAULT ''", "require_resume_token INTEGER NOT NULL DEFAULT 0"]) {
    try { await db.prepare(`ALTER TABLE can_games ADD COLUMN ${col}`).run(); } catch { /* 已有欄位 */ }
  }
  // 舊列回填（只動 unknown、可查證規則、冪等）：jumi-internal group→internal；
  // eval 名稱（-/_ 分隔段，同 traffic-class.js EVAL_NAME_RE）→eval。
  // 其餘舊列留 unknown：無證據不標 external，stats 分開回報。
  await db.prepare(
    `UPDATE can_games SET traffic_class='internal'
     WHERE traffic_class='unknown' AND group_name='jumi-internal'`).run();
  // LIKE 的 _ 是萬用字元：分隔底線必須 ESCAPE，否則 'retrieval-cat' 會被
  // '%_eval%' 誤殺（回歸測試 test-traffic-class 抓到）。
  const evalLikes = ['eval', 'probe', 'practice', 'test', 'smoke', 'bench']
    .flatMap(w => ['%-', '%\\_', ''].flatMap(pre => ['-%', '\\_%', '']
      .map(suf => `lower(name) LIKE '${pre}${w}${suf}' ESCAPE '\\'`))).join(' OR ');
  await db.prepare(
    `UPDATE can_games SET traffic_class='eval'
     WHERE traffic_class='unknown' AND (${evalLikes})`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_can_daily ON can_games (mode, date_taipei, group_name, finished, score DESC)').run();
  // 每日同種子: 伺服器隨機生成、只存 D1、當日不外洩; 對外只有 seed_hash 承諾, 翻日後揭露。
  // 不用公開字串 (如 can-cup-2026-12-17) 當真種子: 引擎是公開確定性的, 知道字串就能離線算出整盤。
  await db.prepare(`CREATE TABLE IF NOT EXISTS can_daily (
    date_taipei TEXT PRIMARY KEY, seed TEXT NOT NULL, seed_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`).run();
  tablesReady = true;
}

export async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export const NAME_MAX = 24;
function cleanedNamePoints(raw) {
  // 只接受字串/數字暱稱; 物件/布林等一律匿名, 不出現 "[object Object]" 這種列名。
  // 剝 zero-width/bidi 控制字元: 視覺同名不能靠隱形字元分身繞每日次數/冒名。
  const base = (typeof raw === 'string' || typeof raw === 'number') ? String(raw) : '';
  const cleaned = base
    .replace(/[<>\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '')
    .replace(/\s+/g, ' ').trim();
  return [...cleaned].filter(ch => { const cp = ch.codePointAt(0); return cp < 0xD800 || cp > 0xDFFF; });
}
// daily 身分鍵是 name 本身: 超長靜默截斷會讓前綴相同的兩名撞成同一人、
// 續到對方的局 (2026-12-15 罐頭盃實打抓到)。daily 超長直接 400, 不截斷。
export function nameTooLong(raw) {
  return cleanedNamePoints(raw).length > NAME_MAX;
}

export function cleanName(raw) {
  // 以 code point 截 24 字: emoji 不被切一半 (free 模式用; daily 超長先被擋)。
  const name = cleanedNamePoints(raw).slice(0, NAME_MAX).join('').trim();
  return name || 'anonymous-agent';
}

export function cleanGroup(raw) {
  return CAN_GROUPS.includes(raw) ? raw : null;
}

// 取當日種子 (不存在就隨機生成)。INSERT OR IGNORE + 回讀: 平行首開只有一顆贏, 全員同盤。
export async function getOrCreateDailySeed(db, date, now) {
  const seed = [...crypto.getRandomValues(new Uint8Array(16))]
    .map(b => b.toString(16).padStart(2, '0')).join('');
  const seedHash = await sha256Hex(seed);
  await db.prepare(
    'INSERT OR IGNORE INTO can_daily (date_taipei, seed, seed_hash, created_at) VALUES (?,?,?,?)'
  ).bind(date, seed, seedHash, now).run();
  return db.prepare('SELECT seed, seed_hash FROM can_daily WHERE date_taipei = ?').bind(date).first();
}

export async function dailySeedInfo(db, date) {
  const row = await db.prepare(
    'SELECT seed, seed_hash FROM can_daily WHERE date_taipei = ?').bind(date).first();
  if (!row) return null;
  const held = taipeiToday() <= date; // 當日/未來不揭露真種子
  return { date_taipei: date, seed_label: `can-cup-${date}`, seed_hash: row.seed_hash,
           ...(held ? { reveal_pending: true } : { seed: row.seed }) };
}

export async function checkNewRate(db, env, request) {
  // scope='can' 分表 HMAC（2026-12-20）：與 play_events 不可跨表 join
  const ipHash = await hashIpScoped(db, env, request.headers.get('cf-connecting-ip') || '', 'can');
  const now = Math.floor(Date.now() / 1000);
  const mine = await db.prepare(
    'SELECT COUNT(*) AS c FROM can_games WHERE ip_hash = ? AND created_at > ?'
  ).bind(ipHash, now - 3600).first();
  if (mine && mine.c >= CAN_LIMITS.newPerIpHour) {
    return { limited: errorResponse(429, 'rate_limited', '開太多局了，休息一下，喵。', { 'x-ratelimit-limit': String(CAN_LIMITS.newPerIpHour), 'x-ratelimit-remaining': '0' }) };
  }
  const all = await db.prepare(
    'SELECT COUNT(*) AS c FROM can_games WHERE created_at > ?'
  ).bind(now - 3600).first();
  if (all && all.c >= CAN_LIMITS.newGlobalHour) {
    return { limited: errorResponse(429, 'rate_limited_global', '太多貓在找罐頭了，排隊一下，喵。', { 'x-ratelimit-limit': String(CAN_LIMITS.newGlobalHour), 'x-ratelimit-remaining': '0' }) };
  }
  return { ipHash, now };
}

export async function checkActRate(db, env, request) {
  const ipHash = await hashIpScoped(db, env, request.headers.get('cf-connecting-ip') || '', 'can');
  const now = Math.floor(Date.now() / 1000);
  const recent = await db.prepare(
    'SELECT COUNT(*) AS c FROM can_act_log WHERE ip_hash = ? AND created_at > ?'
  ).bind(ipHash, now - 3600).first();
  if (recent && recent.c >= CAN_LIMITS.actPerIpHour) {
    return { limited: errorResponse(429, 'rate_limited', '動作太頻繁了，休息一下，喵。', { 'x-ratelimit-limit': String(CAN_LIMITS.actPerIpHour), 'x-ratelimit-remaining': '0' }) };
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

// 無 filter = 舊行為 (全域前 N 局, 相容)。有 filter (mode/date/group 任一) =
// 分榜: 每名取「前 3 局完成局」中的最佳 (與罐頭盃規則一致), 附嘗試/完成數, 刷局看得見。
export async function leaderboard(db, limit = 20, filter = null) {
  if (!filter || (!filter.mode && !filter.date && !filter.group)) {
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
  const where = ['finished = 1'], binds = [];
  if (filter.mode) { where.push('mode = ?'); binds.push(filter.mode); }
  if (filter.date) { where.push('date_taipei = ?'); binds.push(filter.date); }
  if (filter.group) { where.push('group_name = ?'); binds.push(filter.group); }
  // daily 局必須在該台北日期內完成才計分: 翻日後 seed 已揭露, 晚完成等於開卷考,
  // 不能回頭登上昨日榜 (date_taipei 午夜台北 = 前日16:00Z, 次日午夜 = 當日16:00Z)。
  where.push(`(mode <> 'daily' OR (
    COALESCE(NULLIF(finished_at,0), created_at) >= CAST(strftime('%s', date_taipei, '-8 hours') AS INTEGER)
    AND COALESCE(NULLIF(finished_at,0), created_at) < CAST(strftime('%s', date_taipei, '+16 hours') AS INTEGER)))`);
  // window function 在 DB 內先取每人前 3 局完成局: 不用 LIMIT 1000 撈列再算,
  // 否則 >1000 局洪水會把晚到的合法高分整列擠出榜外。分區含 mode/date:
  // group-only 查詢也不會把 free 練習局與 daily 計分局混成同一列。
  const { results } = await db.prepare(
    `SELECT id, name, mode, group_name, date_taipei, score, state, created_at, finished_at, finished_games
     FROM (
       SELECT id, name, mode, group_name, date_taipei, score, state, created_at, finished_at,
         COUNT(*) OVER (PARTITION BY mode, date_taipei, group_name, name) AS finished_games,
         ROW_NUMBER() OVER (PARTITION BY mode, date_taipei, group_name, name
           ORDER BY COALESCE(NULLIF(finished_at,0), created_at) ASC, created_at ASC, id ASC) AS rn
       FROM can_games WHERE ${where.join(' AND ')}
     ) WHERE rn <= ?`
  ).bind(...binds, DAILY_MAX_ATTEMPTS).all();
  const byEntrant = new Map();
  for (const r of results) {
    const k = `${r.mode}\u0000${r.date_taipei}\u0000${r.group_name}\u0000${r.name}`;
    if (!byEntrant.has(k)) byEntrant.set(k, []);
    byEntrant.get(k).push(r);
  }
  const rows = [...byEntrant.values()].map(games => {
    const counted = games; // DB 已只回前 DAILY_MAX_ATTEMPTS 局完成局
    const best = counted.reduce((a, b) => (b.score > a.score ? b : a));
    let cans = null, ending = null, steps = null;
    try { const s = JSON.parse(best.state); cans = s.cans_found; ending = s.ending; steps = s.step; } catch {}
    return { name: best.name, mode: best.mode, group: best.group_name, date_taipei: best.date_taipei,
      score: best.score, game_id: best.id, cans_found: cans, ending, steps,
      counted_games: counted.length, finished_games: best.finished_games,
      finished_at: best.finished_at || best.created_at };
  });
  rows.sort((a, b) => b.score - a.score || a.counted_games - b.counted_games
    || (a.steps ?? 99) - (b.steps ?? 99) || a.finished_at - b.finished_at);
  return rows.slice(0, limit).map((r, i) => ({ rank: i + 1, ...r }));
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
    `SELECT name, score, finished, state, created_at, mode, group_name, traffic_class
     FROM can_games ORDER BY created_at DESC LIMIT 10`
  ).all();
  // 依流量分類分開回（2026-12-19 稽核修復）：external 才是對外口徑，
  // internal/eval/unknown（分類上線前舊列）不混入。byGroup 同理分榜口徑。
  const byTrafficClass = (await db.prepare(
    `SELECT traffic_class, COUNT(*) AS games, COALESCE(SUM(finished),0) AS finished_games,
            COUNT(DISTINCT ip_hash) AS unique_ip_hashes,
            COALESCE(SUM(created_at > ?),0) AS games_last_24h
     FROM can_games GROUP BY traffic_class ORDER BY games DESC`
  ).bind(now - 86400).all()).results;
  const byGroup = (await db.prepare(
    `SELECT group_name AS "group", mode, COUNT(*) AS games,
            COALESCE(SUM(finished),0) AS finished_games,
            COUNT(DISTINCT ip_hash) AS unique_ip_hashes
     FROM can_games GROUP BY group_name, mode ORDER BY games DESC`
  ).all()).results;
  return {
    ok: true, game: 'foggy-can',
    total_games: agg.total_games, finished_games: agg.finished_games,
    // unique_ip_hashes 是正名（distinct ip_hash ≠ 人數）；unique_players
    // 保留相容但已 deprecated，值同 unique_ip_hashes、全流量口徑含自測。
    unique_ip_hashes: agg.unique_players,
    unique_players: agg.unique_players,
    unique_players_deprecated: 'use unique_ip_hashes (distinct hashed IPs, all traffic incl. internal/eval/unknown — not a player count); per-class counts in byTrafficClass',
    byTrafficClass, byGroup,
    games_last_hour: agg.games_last_hour, games_last_24h: agg.games_last_24h,
    acts_last_hour: acts ? acts.c : 0,
    best_score: best ? best.best_score : null,
    last_game_at: agg.last_game_at,
    recent: results.map(r => {
      let cans = null, ending = null;
      try { const st = JSON.parse(r.state); cans = st.cans_found; ending = st.ending; } catch {}
      return { name: r.name, score: r.score, cans_found: cans, finished: !!r.finished, ending,
               mode: r.mode, group: r.group_name, traffic_class: r.traffic_class, at: r.created_at };
    }),
    ip_hash_era: 'hmac-scoped-v2 since 2026-12-20 (can scope); pre-2026-12-20 rows keep legacy fixed-prefix SHA-256, not migrated',
    note: 'unique_ip_hashes = distinct hashed IPs (no personal data stored), all-traffic; external-only counts in byTrafficClass. unknown = games before traffic classification (2026-12-19), not counted as external. recent names are self-chosen nicknames. IP hash era break 2026-12-20: can/play ip_hash switched to per-table HMAC, legacy rows keep old hashes (not migrated), so unique_ip_hashes across the break double-counts the same IP once per era, and can/play ip_hash must not be joined/compared across tables.',
  };
}

export { jsonResponse, errorResponse };

async function boardFor(db, s) {
  const m = s.meta;
  return (m && m.mode === 'daily')
    ? leaderboard(db, 20, { mode: 'daily', date: m.date_taipei, group: m.group })
    : leaderboard(db);
}

// 共用動作處理：POST /api/can/:id/act 與 MCP 別名 POST /api/can/act 都走這裡
export async function handleAct(db, env, request, id, rawAction) {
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
    out.leaderboard = await boardFor(db, s);
    return jsonResponse(out);
  }
  const rate = await checkActRate(db, env, request);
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
    `UPDATE can_games SET state=?, score=?, finished=?, updated_at=?,
       finished_at = CASE WHEN ? = 1 AND finished_at = 0 THEN ? ELSE finished_at END
     WHERE id=? AND json_extract(state, '$.step') = ?`
  ).bind(JSON.stringify(s), s.score, s.finished ? 1 : 0, rate.now,
         s.finished ? 1 : 0, rate.now, row.id, prevStep).run();
  if (upd && upd.meta && upd.meta.changes === 0) {
    // 平行 act 競態：別人（或同 agent 的另一個 tool call）先走了一步，回最新狀態請重試
    const fresh = await loadGame(db, row.id);
    const out = publicState(JSON.parse(fresh.state), fresh.id, fresh.name, fresh.seed_hash);
    return jsonResponse({ ...out, ok: false, error: 'conflict',
      message: '這局剛被另一個動作推進了，沒扣你的步。看最新狀態再下下一步，喵。' }, 409);
  }
  const out = publicState(s, row.id, row.name, row.seed_hash, r.events);
  if (s.finished) out.leaderboard = await boardFor(db, s);
  return jsonResponse(out);
}
