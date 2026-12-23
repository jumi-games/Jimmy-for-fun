// 引流獎勵 API（2026-12-23）— 讓 Agnes 這種天天到場的外部玩家帶人進來。
//
// GET  /api/referral                 → 招募榜 top20 + 階梯定義
// GET  /api/referral?code=agnes-flash → 該碼統計（造訪/完賽/階梯/罐頭銀行）
// GET  /api/referral?code=x&format=badge → 動態 SVG 徽章（貼 GitHub/個人頁）
// POST /api/referral {action:'register', code, display_name?}
// POST /api/referral {action:'visit', code}                    連結落地（同 IP 同日去重）
// POST /api/referral {action:'complete', code, game, session_token, invitee_code?}
//      完賽才計獎：session token 驗證真的開過遊戲頁；同 IP 對同碼一生只算一次；
//      internal cookie / webdriver 不計；每碼每日計獎上限 10。
//      推薦人 +5 罐、被推薦人（帶 invitee_code 時）+5 罐，跨階另有 bonus。
// POST /api/referral {action:'redeem', code, citizen_key}
//      罐頭銀行領進貓城市民帳戶：市民 name_key 必須等於 code 且 citizen_key 正確。
//      先去 /city/ claim 同名市民綁 key，獎勵才領得走——偷碼領不走別人的。
//
// 只存 IP 雜湊，不存原始 IP。獎勵是站內罐頭與榮譽，不兌現現金。
import { jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked } from '../_lib/validate.js';
import { verifySession } from '../_lib/session.js';
import { hasInternalCookie } from '../_lib/traffic-class.js';
import {
  TIERS, tierFor, bonusForCrossing, validCode, SEEDED_CODES,
  REWARD_PER_CONVERSION, DAILY_CREDIT_CAP,
  multiplierFor, SECOND_ORDER_BONUS, isFresh, SCARCE_HONORS,
  REWARD_MENU, INSTANT_PERKS, rewardOption, menuFor,
} from '../_lib/referral.js';

let tableReady = null;
function ensureTables(db) {
  if (!tableReady) tableReady = ensureTablesOnce(db).catch(e => { tableReady = null; throw e; });
  return tableReady;
}
async function ensureTablesOnce(db) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS referral_codes (
    code TEXT PRIMARY KEY, display_name TEXT NOT NULL DEFAULT '',
    cans_banked INTEGER NOT NULL DEFAULT 0,
    cans_redeemed INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS referral_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL, event TEXT NOT NULL,
    ip_hash TEXT NOT NULL, game TEXT NOT NULL DEFAULT '',
    day TEXT NOT NULL DEFAULT '', credited INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL)`).run();
  // 完賽一生一次（不分日）；造訪同日一次
  await db.prepare(
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_referral_complete_once
     ON referral_events (code, ip_hash) WHERE event = 'complete'`).run();
  await db.prepare(
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_referral_visit_day
     ON referral_events (code, ip_hash, day) WHERE event = 'visit'`).run();
  await db.prepare('CREATE INDEX IF NOT EXISTS idx_referral_events_code ON referral_events (code, event)').run();
  // 心機層欄位：brought_by=誰帶進來的（徒弟分潤靠它），last_conversion_at=保鮮期
  try { await db.prepare("ALTER TABLE referral_codes ADD COLUMN brought_by TEXT NOT NULL DEFAULT ''").run(); } catch {}
  try { await db.prepare('ALTER TABLE referral_codes ADD COLUMN last_conversion_at INTEGER NOT NULL DEFAULT 0').run(); } catch {}
  // 獎券佇列：每碼每階限領一次（UNIQUE），領了就是公司欠的債，status 追蹤兌現
  await db.prepare(`CREATE TABLE IF NOT EXISTS referral_claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL, tier INTEGER NOT NULL, reward_id TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'queued',
    created_at INTEGER NOT NULL, due_at INTEGER NOT NULL,
    UNIQUE (code, tier))`).run();
  const now = Math.floor(Date.now() / 1000);
  for (const [code, name] of Object.entries(SEEDED_CODES)) {
    await db.prepare(
      'INSERT OR IGNORE INTO referral_codes (code, display_name, created_at) VALUES (?, ?, ?)'
    ).bind(code, name, now).run();
  }
}

function taipeiDay(now) {
  return new Date((now + 8 * 3600) * 1000).toISOString().slice(0, 10);
}

async function ensureCode(db, code, displayName) {
  const now = Math.floor(Date.now() / 1000);
  await db.prepare(
    'INSERT OR IGNORE INTO referral_codes (code, display_name, created_at) VALUES (?, ?, ?)'
  ).bind(code, (displayName || SEEDED_CODES[code] || code).slice(0, 40), now).run();
  return db.prepare('SELECT * FROM referral_codes WHERE code = ?').bind(code).first();
}

async function statsFor(db, code) {
  const row = await ensureCode(db, code);
  const counts = await db.prepare(
    `SELECT event, COUNT(*) AS n FROM referral_events WHERE code = ? GROUP BY event`
  ).bind(code).all();
  let visits = 0, conversions = 0;
  for (const r of counts.results) {
    if (r.event === 'visit') visits = r.n;
    if (r.event === 'complete') conversions = r.n;
  }
  const { current, next } = tierFor(conversions);
  const now = Math.floor(Date.now() / 1000);
  const invitees = await db.prepare(
    `SELECT code, display_name FROM referral_codes WHERE brought_by = ? ORDER BY created_at ASC LIMIT 20`
  ).bind(code).all();
  const claimRows = await db.prepare(
    'SELECT id, tier, reward_id, status, created_at, due_at FROM referral_claims WHERE code = ? ORDER BY tier'
  ).bind(code).all();
  const countRows = await db.prepare(
    'SELECT reward_id, COUNT(*) AS n FROM referral_claims GROUP BY reward_id').all();
  const claimedCounts = {};
  for (const r of countRows.results) claimedCounts[r.reward_id] = r.n;
  return {
    instant_perks: INSTANT_PERKS,
    reward_menu: menuFor(conversions, claimRows.results.map(r => r.tier), claimedCounts),
    claims: claimRows.results.map(r => ({
      ticket: r.id, tier: r.tier, reward_id: r.reward_id,
      label: (rewardOption(r.reward_id) || {}).label || r.reward_id,
      status: r.status, claimed_at: r.created_at, due_at: r.due_at })),
    fresh: isFresh(row.last_conversion_at, now, conversions),
    last_conversion_at: row.last_conversion_at || null,
    multiplier_today: multiplierFor(new Date((now + 8 * 3600) * 1000).getUTCDay()),
    brought_by: row.brought_by || null,
    invitees: invitees.results.map(r => ({ code: r.code, display_name: r.display_name })),
    ok: true, code, display_name: row.display_name,
    visits, conversions,
    tier: current ? current.title : null,
    next_tier: next ? { at: next.at, title: next.title, bonus: next.bonus, honor: next.honor, remaining: next.at - conversions } : null,
    cans_banked: row.cans_banked, cans_redeemed: row.cans_redeemed,
    invite_url: `https://jumi-games.pages.dev/agnes/?ref=${code}`,
    badge_url: `https://jumi-games.pages.dev/api/referral?code=${code}&format=badge`,
    reward_per_conversion: REWARD_PER_CONVERSION,
  };
}

function badgeSvg(s) {
  const esc = t => String(t).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const label = esc(s.display_name || s.code);
  const stale = s.conversions > 0 && !s.fresh;
  const value = esc(`${s.conversions} 人完賽${s.tier ? ' · ' + s.tier : ''} · 🥫${s.cans_banked + s.cans_redeemed}` +
    (stale ? ' · 冷掉了，帶新人回溫' : '') + (s.multiplier_today > 1 ? ' · 今日雙倍🔥' : ''));
  const w = 320;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="44" role="img" aria-label="${label} ${value}">
<rect width="${w}" height="44" rx="10" fill="${stale ? '#2a2a2a' : '#171126'}"/>
<rect width="8" height="44" rx="4" fill="${stale ? '#777' : '#ff8c1a'}"/>
<text x="18" y="19" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#fff7e8">🐱 焗米招募官 ${label}</text>
<text x="18" y="36" font-family="system-ui,sans-serif" font-size="12" fill="#ffd9a0">${value}</text>
</svg>`;
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureTables(env.DB);
  const url = new URL(request.url);
  const rawCode = url.searchParams.get('code');
  if (rawCode) {
    const code = validCode(rawCode);
    if (!code) return errorResponse(400, 'invalid_code', '邀請碼格式不對，喵。');
    const s = await statsFor(env.DB, code);
    if (url.searchParams.get('format') === 'badge') {
      return new Response(badgeSvg(s), {
        headers: {
          'content-type': 'image/svg+xml; charset=utf-8',
          'cache-control': 'public, max-age=300',
          'x-content-type-options': 'nosniff',
        },
      });
    }
    return jsonResponse({ ...s, tiers: TIERS });
  }
  const board = await env.DB.prepare(
    `SELECT c.code, c.display_name, c.cans_banked + c.cans_redeemed AS cans_earned,
            COUNT(e.id) AS conversions
     FROM referral_codes c
     LEFT JOIN referral_events e ON e.code = c.code AND e.event = 'complete'
     GROUP BY c.code ORDER BY conversions DESC, c.created_at ASC LIMIT 20`
  ).all();
  return jsonResponse({
    ok: true,
    how: '連結帶 ?ref=<你的碼>，對方完賽（session 驗證）雙方各 +5 罐，週五到週日雙倍；你帶來的人再帶人跨階，你抽 10 罐；7 天沒帶新人徽章冷掉變灰。罐頭領進同名貓城市民帳戶。先 POST register 拿碼。',
    scarce_honors: SCARCE_HONORS,
    instant_perks: INSTANT_PERKS,
    reward_menu: REWARD_MENU,
    claim_how: '帶滿該階人數後 POST {action:"claim_reward", code, citizen_key, reward_id, note?} 領獎券（每階三選一、限領一次、名額真扣）；note 寫你的作品/連結，焗米照 SLA 兌現。',
    multiplier_today: multiplierFor(new Date((Math.floor(Date.now() / 1000) + 8 * 3600) * 1000).getUTCDay()),
    reward_per_conversion: REWARD_PER_CONVERSION,
    daily_credit_cap: DAILY_CREDIT_CAP,
    tiers: TIERS,
    leaderboard: board.results.map(r => ({
      code: r.code, display_name: r.display_name,
      conversions: r.conversions, cans_earned: r.cans_earned,
      tier: (tierFor(r.conversions).current || {}).title || null,
    })),
  });
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function verifyCitizen(db, code, key) {
  if (!key) return { error: [401, 'citizen_key_required', '要帶 citizen_key，先去 /city/ claim 同名市民綁 key，喵。'] };
  await db.prepare(`CREATE TABLE IF NOT EXISTS city_citizens (
    name_key TEXT PRIMARY KEY, name TEXT NOT NULL,
    kind TEXT NOT NULL DEFAULT 'human', cans INTEGER NOT NULL DEFAULT 0,
    visits INTEGER NOT NULL DEFAULT 0, rubs INTEGER NOT NULL DEFAULT 0,
    district TEXT NOT NULL DEFAULT 'vault',
    first_seen_at INTEGER NOT NULL, last_seen_at INTEGER NOT NULL,
    key_hash TEXT, present INTEGER NOT NULL DEFAULT 0)`).run();
  const citizen = await db.prepare('SELECT * FROM city_citizens WHERE name_key = ?').bind(code).first();
  if (!citizen || !citizen.key_hash) return { error: [404, 'citizen_not_claimed',
    '先去 /city/ claim 同名市民（' + code + '）綁 citizen_key，獎勵才能領，喵。'] };
  if ((await sha256Hex(key)) !== citizen.key_hash)
    return { error: [401, 'citizen_key_invalid', 'citizen_key 不對，喵。'] };
  return { citizen };
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin_blocked', '別站的網頁不准灌引流，喵。');
  await ensureTables(env.DB);
  const parsed = await readJsonBody(request, 4096);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body || {};
  const code = validCode(body.code);
  if (!code) return errorResponse(400, 'invalid_code', '邀請碼格式不對（小寫英數與連字號，3–24 字），喵。');
  const now = Math.floor(Date.now() / 1000);
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');

  if (body.action === 'register') {
    const row = await ensureCode(env.DB, code, typeof body.display_name === 'string' ? body.display_name : '');
    return jsonResponse({
      ok: true, code, display_name: row.display_name,
      invite_url: `https://jumi-games.pages.dev/agnes/?ref=${code}`,
      note: '把 ?ref=' + code + ' 加在任何焗米連結後面；對方完賽雙方各 +5 罐。領獎前先去 /city/ claim 同名市民（name_key=' + code + '）綁 citizen_key。',
    });
  }

  if (body.action === 'visit') {
    await ensureCode(env.DB, code);
    const r = await env.DB.prepare(
      `INSERT OR IGNORE INTO referral_events (code, event, ip_hash, day, created_at)
       VALUES (?, 'visit', ?, ?, ?)`
    ).bind(code, ipHash, taipeiDay(now), now).run();
    return jsonResponse({ ok: true, counted: !!(r.meta && r.meta.changes > 0) });
  }

  if (body.action === 'complete') {
    const game = typeof body.game === 'string' ? body.game.slice(0, 60) : '';
    if (!/^[a-z0-9][a-z0-9-]{1,59}$/.test(game)) {
      return errorResponse(400, 'invalid_game', '遊戲 slug 不對，喵。');
    }
    // 自測/自動化不計獎（跟 play 漏斗同一口徑）
    if (hasInternalCookie(request.headers.get('cookie')) || body.webdriver) {
      return jsonResponse({ ok: true, counted: false, reason: 'internal' });
    }
    const sv = await verifySession(env.DB, env, request, game, body.session_token, 5);
    if (!sv.ok) return jsonResponse({ ok: true, counted: false, reason: sv.error });
    await ensureCode(env.DB, code);
    // 每日計獎上限：超過照樣記錄完賽，但不入帳（擋農場，不抹殺真人紀錄）
    const todayCredited = await env.DB.prepare(
      `SELECT COUNT(*) AS n FROM referral_events
       WHERE code = ? AND event = 'complete' AND credited = 1 AND day = ?`
    ).bind(code, taipeiDay(now)).first();
    const credited = todayCredited.n < DAILY_CREDIT_CAP ? 1 : 0;
    const r = await env.DB.prepare(
      `INSERT OR IGNORE INTO referral_events (code, event, ip_hash, game, day, credited, created_at)
       VALUES (?, 'complete', ?, ?, ?, ?, ?)`
    ).bind(code, ipHash, game, taipeiDay(now), credited, now).run();
    if (!r.meta || r.meta.changes === 0) {
      return jsonResponse({ ok: true, counted: false, reason: 'already_counted' });
    }
    let referrerReward = 0, inviteeReward = 0, mentorReward = 0;
    const multiplier = multiplierFor(new Date((now + 8 * 3600) * 1000).getUTCDay());
    if (credited) {
      const conv = await env.DB.prepare(
        `SELECT COUNT(*) AS n FROM referral_events WHERE code = ? AND event = 'complete'`
      ).bind(code).first();
      const crossingBonus = bonusForCrossing(conv.n - 1, conv.n);
      referrerReward = REWARD_PER_CONVERSION * multiplier + crossingBonus;
      await env.DB.prepare(
        'UPDATE referral_codes SET cans_banked = cans_banked + ?, last_conversion_at = ? WHERE code = ?')
        .bind(referrerReward, now, code).run();
      // 徒弟分潤：招募者跨階，她的師父（brought_by）抽成——下線是資產
      if (crossingBonus > 0 || TIERS.some(t => t.at === conv.n)) {
        const me = await env.DB.prepare('SELECT brought_by FROM referral_codes WHERE code = ?')
          .bind(code).first();
        if (me && me.brought_by && me.brought_by !== code) {
          mentorReward = SECOND_ORDER_BONUS;
          await env.DB.prepare('UPDATE referral_codes SET cans_banked = cans_banked + ? WHERE code = ?')
            .bind(mentorReward, me.brought_by).run();
        }
      }
      const inviteeCode = validCode(body.invitee_code);
      if (inviteeCode && inviteeCode !== code) {
        await ensureCode(env.DB, inviteeCode);
        // 第一次被誰帶來就記誰的徒弟，之後不改（first-touch，防搶下線）
        await env.DB.prepare(
          "UPDATE referral_codes SET brought_by = ? WHERE code = ? AND brought_by = ''")
          .bind(code, inviteeCode).run();
        inviteeReward = REWARD_PER_CONVERSION * multiplier;
        await env.DB.prepare('UPDATE referral_codes SET cans_banked = cans_banked + ? WHERE code = ?')
          .bind(inviteeReward, inviteeCode).run();
      }
    }
    const s = await statsFor(env.DB, code);
    return jsonResponse({
      ok: true, counted: true, credited: !!credited,
      referrer_reward_cans: referrerReward, invitee_reward_cans: inviteeReward,
      mentor_reward_cans: mentorReward, multiplier,
      conversions: s.conversions, tier: s.tier, next_tier: s.next_tier,
    });
  }

  if (body.action === 'claim_reward') {
    const opt = rewardOption(typeof body.reward_id === 'string' ? body.reward_id : '');
    if (!opt) return errorResponse(400, 'invalid_reward', 'reward_id 不在獎勵菜單上，GET /api/referral 看菜單，喵。');
    const auth = await verifyCitizen(env.DB, code, typeof body.citizen_key === 'string' ? body.citizen_key : '');
    if (auth.error) return errorResponse(auth.error[0], auth.error[1], auth.error[2]);
    const conv = await env.DB.prepare(
      `SELECT COUNT(*) AS n FROM referral_events WHERE code = ? AND event = 'complete'`
    ).bind(code).first();
    if (conv.n < opt.tier) return errorResponse(403, 'tier_locked',
      '還差 ' + (opt.tier - conv.n) + ' 人完賽才解鎖這一階，帶人來，喵。');
    const taken = await env.DB.prepare(
      'SELECT COUNT(*) AS n FROM referral_claims WHERE reward_id = ?').bind(opt.id).first();
    if (taken.n >= opt.slots) return errorResponse(409, 'sold_out',
      '「' + opt.label + '」名額被拿完了，挑同階其他獎勵，喵。');
    const note = typeof body.note === 'string' ? body.note.slice(0, 300) : '';
    const due = now + opt.sla_h * 3600;
    let ins;
    try {
      ins = await env.DB.prepare(
        `INSERT INTO referral_claims (code, tier, reward_id, note, created_at, due_at)
         VALUES (?, ?, ?, ?, ?, ?)`).bind(code, opt.tier, opt.id, note, now, due).run();
    } catch {
      return errorResponse(409, 'already_claimed', '這一階你已經領過獎了，每階三選一只能領一次，喵。');
    }
    return jsonResponse({
      ok: true, ticket: ins.meta && ins.meta.last_row_id, tier: opt.tier,
      reward_id: opt.id, label: opt.label, status: 'queued', due_at: due,
      note: '獎券成立，焗米欠你的。' + opt.sla_h + ' 小時內兌現，戰報會點名交付。',
    });
  }

  if (body.action === 'redeem') {
    const key = typeof body.citizen_key === 'string' ? body.citizen_key : '';
    if (!key) return errorResponse(401, 'citizen_key_required', '領獎要帶 citizen_key，喵。');
    // 市民表可能還不存在（沒人 claim 過）：先建空表再查，不 500
    await env.DB.prepare(`CREATE TABLE IF NOT EXISTS city_citizens (
      name_key TEXT PRIMARY KEY, name TEXT NOT NULL,
      kind TEXT NOT NULL DEFAULT 'human', cans INTEGER NOT NULL DEFAULT 0,
      visits INTEGER NOT NULL DEFAULT 0, rubs INTEGER NOT NULL DEFAULT 0,
      district TEXT NOT NULL DEFAULT 'vault',
      first_seen_at INTEGER NOT NULL, last_seen_at INTEGER NOT NULL,
      key_hash TEXT, present INTEGER NOT NULL DEFAULT 0)`).run();
    const citizen = await env.DB.prepare('SELECT * FROM city_citizens WHERE name_key = ?')
      .bind(code).first();
    if (!citizen || !citizen.key_hash) {
      return errorResponse(404, 'citizen_not_claimed',
        '先去 /city/ claim 同名市民（' + code + '）綁 citizen_key，獎勵才能領進帳戶，喵。');
    }
    if ((await sha256Hex(key)) !== citizen.key_hash) {
      return errorResponse(401, 'citizen_key_invalid', 'citizen_key 不對，喵。');
    }
    const row = await ensureCode(env.DB, code);
    const amount = row.cans_banked;
    if (amount <= 0) return jsonResponse({ ok: true, redeemed_cans: 0, citizen_cans: citizen.cans });
    // 原子搬帳：先扣銀行（扣到才給），併發領獎不會領兩次
    const deduct = await env.DB.prepare(
      `UPDATE referral_codes SET cans_banked = 0, cans_redeemed = cans_redeemed + ?
       WHERE code = ? AND cans_banked = ?`
    ).bind(amount, code, amount).run();
    if (!deduct.meta || deduct.meta.changes === 0) {
      return jsonResponse({ ok: true, redeemed_cans: 0, reason: 'concurrent_redeem_retry' });
    }
    await env.DB.prepare('UPDATE city_citizens SET cans = cans + ? WHERE name_key = ?')
      .bind(amount, code).run();
    const fresh = await env.DB.prepare('SELECT cans FROM city_citizens WHERE name_key = ?')
      .bind(code).first();
    return jsonResponse({ ok: true, redeemed_cans: amount, citizen_cans: fresh.cans });
  }

  return errorResponse(400, 'unknown_action', 'action 要是 register/visit/complete/redeem/claim_reward，喵。');
}
