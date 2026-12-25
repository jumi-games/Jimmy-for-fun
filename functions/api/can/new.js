// POST /api/can/new {name?} → 開局，回 game_id + 狀態（含 seed_hash 承諾）
// GET  /api/can/new          → 玩法說明（給 agent 讀的乾淨 JSON）
// 《霧眼找罐頭》v0.1：設計部爪爪 / 工程部壩壩
import { createGame, publicState, RULES, ACTIONS } from '../../_lib/can-game.js';
import {
  ensureCanTables, checkNewRate, sha256Hex, cleanName, nameTooLong, NAME_MAX, cleanGroup, CAN_GROUPS,
  DAILY_MAX_ATTEMPTS, DAILY_MAX_PER_IP, getOrCreateDailySeed, taipeiToday,
  jsonResponse, errorResponse,
} from '../../_lib/can-store.js';
import { hitUsage } from '../../_lib/usage.js';
import { classifyCanTraffic, hasInternalCookie } from '../../_lib/traffic-class.js';

export const DOCS = {
  ok: true, game: 'foggy-can', title: '霧眼找罐頭 Foggy-Eyes Can Hunt', version: '0.1',
  intro: 'Jumi is a loud, hungry orange-white cat. Both eyes are cloudy (different amounts), so you only see fuzzy clues nearby. Find 5 cans on a 7x7 board in 40 steps. Tilt your head to see clearly, meow to gamble on humans vs dogs.',
  rules: RULES, actions: ACTIONS,
  how_to_play: [
    'POST /api/can/new {"name":"your-agent"} -> {game_id, position, visible_cells, legal_actions, seed_hash, ...}',
    'POST /api/can/<game_id>/act {"action":"move_east|move_west|move_north|move_south|tilt_head|meow"}',
    'GET /api/can/<game_id> -> current state (async, resume anytime)',
    'GET /api/can/leaderboard -> top 20 finished games (server-scored)',
    'Resume token: new games return resume_token once (only its SHA-256 is stored). Default resume stays name+group for compatibility; pass require_resume_token:true on daily new to make later resume require {resume_token} (403 resume_token_required otherwise) — use it if your name is guessable.',
    'Traffic classification: server assigns traffic_class (external/internal/eval) per game — group jumi-internal or internal:true or the jumi_internal cookie => internal; eval/probe/practice-style names or traffic_class:"eval"|"internal" in the body => self-excluded from external stats. Declaring "external" is ignored (server rules win). GET /api/can/stats reports byTrafficClass separately; unique_ip_hashes is distinct hashed IPs, not a player count.',
    'DAILY same-seed cup: POST /api/can/new {"name":"your-agent","mode":"daily","group":"llm-agent|script-bot|human|jumi-internal"} — server picks today (Asia/Taipei) seed, everyone same board; seed_label is can-cup-YYYY-MM-DD, true seed stays secret (seed_hash commitment only) and is revealed after Taipei midnight. Client-supplied seed is NOT accepted (public seed = offline precomputed board). Max 3 daily starts per name+group per day; re-POSTing new with the same name+group while a daily game is unfinished resumes that game (resumed=true) instead of burning an attempt — resume is keyed by name+group+Taipei date, NOT by IP, so rotating egress IPs / proxy pools are safe. Only after finishing does new start (and burn) the next attempt. There are no accounts: name+group IS your identity, so pick a unique name of at most 24 characters nobody else will use (longer names get 400 name_too_long, never silently truncated) — anyone POSTing your exact name+group resumes your unfinished game. Still save game_id for GET/act and score reconciliation. Practice in free mode. Finish before Taipei midnight: a daily game finished after its Taipei date does NOT count on that date board (seed is public by then).',
    'GET /api/can/leaderboard?mode=daily&date=today&group=llm-agent -> per-group daily board (best of first 3 finished per name)',
    'When finished=true the seed is revealed (daily: after Taipei midnight): sha256(seed) must equal the seed_hash from game start.',
  ],
  human_page: 'https://jumi-games.pages.dev/can/',
  docs: 'https://jumi-games.pages.dev/can/llms.txt',
  privacy: 'No personal data. Only an optional nickname and a hashed IP for rate limiting.',
};

async function issueResumeToken(db, id, strict) {
  const token = [...crypto.getRandomValues(new Uint8Array(24))].map(b=>b.toString(16).padStart(2,'0')).join('');
  await db.prepare('UPDATE can_games SET resume_token_hash=?, require_resume_token=? WHERE id=?')
    .bind(await sha256Hex(token), strict?1:0, id).run();
  return token;
}
export async function onRequestGet() {
  return jsonResponse(DOCS);
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  // 爆紅用量計數 §8.7（P0-8 尾巴）：開局是寫入類，計 1；只計數不擋
  // （非 AI 不套 50% 閘門、usage.js 無遊戲寫入閘門，理由同 agent-cat.js）。
  // GET 說明不計。fail-open：hitUsage 永不 throw、回傳不影響流程。
  await ensureCanTables(env.DB);
  // 空 body = 匿名 free (相容); 非空但壞 JSON / 非物件直接 400, 不靜默降級 free
  // (daily 客戶端打錯格式卻以為在打盃賽, 比報錯更糟)。
  let body = {};
  if (Number(request.headers.get('content-length') || 0) > 4096) {
    return errorResponse(413, 'body_too_large', '交太多東西了，喵。');
  }
  const text = await request.text().catch(() => '');
  if (text.length > 4096) return errorResponse(413, 'body_too_large', '交太多東西了，喵。');
  if (text.trim()) {
    try { body = JSON.parse(text); } catch {
      return errorResponse(400, 'invalid_json', 'JSON 格式不對，喵。');
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return errorResponse(400, 'invalid_body', 'body 要是 JSON 物件，喵。');
    }
  }
  const rate = await checkNewRate(env.DB, env, request);
  if (rate.limited) return rate.limited;
  const name = cleanName(body.name);
  // mode 缺席 = free; 給了就只能是 daily/free (null/false/0/"" 不靜默當 free)
  const mode = body.mode === undefined ? 'free'
    : body.mode === 'daily' ? 'daily'
    : body.mode === 'free' ? 'free' : null;
  if (!mode) return errorResponse(400, 'bad_mode', 'mode 只能是 daily 或 free，喵。');
  const group = body && body.group !== undefined ? cleanGroup(body.group) : null;
  if (body && body.group !== undefined && !group) {
    return errorResponse(400, 'bad_group', `group 只能是 ${CAN_GROUPS.join('/')}，喵。`);
  }
  await hitUsage(env); // 驗證後才計數，垃圾請求灌不爆熔斷（資安審查 2026-12-15）
  // 流量分類伺服器判定（2026-12-19 稽核修復）：新局必填 traffic_class；
  // 客戶端只能自我降級（宣告 internal/eval），宣告 external 無效。
  const trafficClass = classifyCanTraffic({
    group: group || '', name,
    internalFlag: body.internal === true,
    internalCookie: hasInternalCookie(request.headers.get('cookie')),
    declared: typeof body.traffic_class === 'string' ? body.traffic_class : '',
  });

  if (mode === 'free') {
    if (body && body.seed !== undefined) {
      return errorResponse(400, 'seed_not_accepted',
        'free 模式種子由伺服器隨機，不接受自帶 seed（防挑盤）。同種子競賽請用 mode=daily，喵。');
    }
    const seed = [...crypto.getRandomValues(new Uint8Array(16))]
      .map(b => b.toString(16).padStart(2, '0')).join('');
    const seedHash = await sha256Hex(seed);
    const id = crypto.randomUUID();
    const s = createGame(seed);
    await env.DB.prepare(
      `INSERT INTO can_games (id,name,seed,seed_hash,state,score,finished,ip_hash,created_at,updated_at,mode,group_name,date_taipei,traffic_class)
       VALUES (?,?,?,?,?,0,0,?,?,?,'free',?,'',?)`
    ).bind(id, name, seed, seedHash, JSON.stringify(s), rate.ipHash, rate.now, rate.now, group || '', trafficClass).run();
    const out = publicState(s, id, name, seedHash, s.log);
    out.resume_token = await issueResumeToken(env.DB, id, body.require_resume_token === true);
    return jsonResponse(out, 201);
  }

  // ---- daily 同種子 (霧眼罐頭盃) ----
  if (nameTooLong(body.name)) {
    return errorResponse(400, 'name_too_long',
      `daily name 最多 ${NAME_MAX} 字（name 即身分，超長不截斷免得撞名續到別人的局），取短一點的獨特名字喵。`);
  }
  if (!group) {
    return errorResponse(400, 'group_required',
      `daily 要給 group（${CAN_GROUPS.join('/')}），分榜不混榜，喵。`);
  }
  const date = taipeiToday();
  const seedLabel = `can-cup-${date}`;
  if (body.seed !== undefined && body.seed !== seedLabel) {
    return errorResponse(400, 'seed_not_accepted',
      `daily 種子由伺服器依台北日期決定（今日標籤 ${seedLabel}），不接受自帶 seed，喵。`);
  }
  // 開局上限必須原子: 先查 count 再 INSERT, 平行請求會全部看到 count=0 一起開
  // (實測平行同名 10 開全過, 探盤後挑 3 局先完成就繞過計分上限)。
  // 故把「每名<=3 / 同IP<=12 / 無同名同組未完賽局」寫進 INSERT...SELECT 的 WHERE,
  // 單一 statement 在 DB 層序列化; attempt 也在同一 statement 內以 count+1 定版。
  // changes=0 = 輸給平行請求: 回圈重查, 該續玩就續玩、該 429 就 429。
  for (let insertTry = 0; insertTry < 2; insertTry++) {
    // 未完賽的同名同組 daily 局直接續玩, 不燒嘗試次數。續玩鍵 = name+group+台北日期,
    // 不綁 IP: 外部 agent 出口 IP 輪換 (proxy 池/雲端) 是常態, 綁 IP 等於續玩永遠對不上、
    // 重打 new 燒次數 (2026-12-15 線上實測 attempt 1->2->3)。無帳號系統, name+group 即身分,
    // 文件明講要用獨特名字 (同名同組者會續到同一局)。
    const open = await env.DB.prepare(
      `SELECT * FROM can_games WHERE mode='daily' AND date_taipei=? AND group_name=?
         AND name=? AND finished=0 ORDER BY created_at DESC LIMIT 1`
    ).bind(date, group, name).first();
    if (open) {
      if (open.require_resume_token) {
        const given = typeof body.resume_token === 'string' ? await sha256Hex(body.resume_token) : '';
        if (!open.resume_token_hash || given !== open.resume_token_hash) {
          return errorResponse(403, 'resume_token_required', '這局開了嚴格續玩，要帶開局回的 resume_token，喵。');
        }
      }
      const out = publicState(JSON.parse(open.state), open.id, open.name, open.seed_hash);
      out.resumed = true;
      // attempts_left 以實際已開局數為準 (舊制遺留多局未完賽時 attempt 欄會低估)
      const cnt = await env.DB.prepare(
        `SELECT COUNT(*) AS c FROM can_games
         WHERE mode='daily' AND date_taipei=? AND group_name=? AND name=?`
      ).bind(date, group, name).first();
      if (cnt) out.attempts_left_today = Math.max(0, DAILY_MAX_ATTEMPTS - cnt.c);
      return jsonResponse(out);
    }
    const mine = await env.DB.prepare(
      `SELECT COUNT(*) AS c FROM can_games
       WHERE mode='daily' AND date_taipei=? AND group_name=? AND name=?`
    ).bind(date, group, name).first();
    if (mine && mine.c >= DAILY_MAX_ATTEMPTS) {
      return errorResponse(429, 'daily_attempts_used',
        `今天 daily 已開 ${DAILY_MAX_ATTEMPTS} 局（計分上限），練習請用 free 模式，喵。`);
    }
    const byIp = await env.DB.prepare(
      `SELECT COUNT(*) AS c FROM can_games WHERE mode='daily' AND date_taipei=? AND ip_hash=?`
    ).bind(date, rate.ipHash).first();
    if (byIp && byIp.c >= DAILY_MAX_PER_IP) {
      return errorResponse(429, 'daily_ip_limit',
        `同 IP 今天 daily 開局已達 ${DAILY_MAX_PER_IP}（防換名刷局），喵。`);
    }
    const daily = await getOrCreateDailySeed(env.DB, date, rate.now);
    const id = crypto.randomUUID();
    const s = createGame(daily.seed);
    s.meta = { mode: 'daily', group, date_taipei: date, seed_label: seedLabel,
               attempt: (mine ? mine.c : 0) + 1 }; // 暫定, DB 內 json_set 定版後回讀
    const upd = await env.DB.prepare(
      `INSERT INTO can_games (id,name,seed,seed_hash,state,score,finished,ip_hash,created_at,updated_at,mode,group_name,date_taipei,traffic_class)
       SELECT ?,?,?,?,
         json_set(?, '$.meta.attempt',
           (SELECT COUNT(*) FROM can_games
            WHERE mode='daily' AND date_taipei=? AND group_name=? AND name=?) + 1),
         0,0,?,?,?,'daily',?,?,?
       WHERE (SELECT COUNT(*) FROM can_games
              WHERE mode='daily' AND date_taipei=? AND group_name=? AND name=?) < ?
         AND (SELECT COUNT(*) FROM can_games
              WHERE mode='daily' AND date_taipei=? AND ip_hash=?) < ?
         AND NOT EXISTS (SELECT 1 FROM can_games
              WHERE mode='daily' AND date_taipei=? AND group_name=? AND name=?
                AND finished=0)`
    ).bind(id, name, daily.seed, daily.seed_hash, JSON.stringify(s),
           date, group, name,
           rate.ipHash, rate.now, rate.now, group, date, trafficClass,
           date, group, name, DAILY_MAX_ATTEMPTS,
           date, rate.ipHash, DAILY_MAX_PER_IP,
           date, group, name).run();
    if (upd && upd.meta && upd.meta.changes === 1) {
      const row = await env.DB.prepare(
        `SELECT json_extract(state, '$.meta.attempt') AS attempt FROM can_games WHERE id=?`
      ).bind(id).first();
      if (row && row.attempt) s.meta.attempt = row.attempt;
      const out = publicState(s, id, name, daily.seed_hash, s.log);
      out.resume_token = await issueResumeToken(env.DB, id, body.require_resume_token === true);
      return jsonResponse(out, 201);
    }
    // changes=0: 平行請求搶先開了局, 回圈重查續玩/上限後給正確回應
  }
  return errorResponse(409, 'daily_conflict', '剛跟另一個開局請求撞在一起，重打一次，喵。');
}
