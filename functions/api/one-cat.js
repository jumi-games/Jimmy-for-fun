// 《十萬人搶一隻貓》— 全網只有一隻焗米，所有訪客同時下指令拔河。
// 真相住 D1：one_cat_state 單列（位置/罐頭塔/總指令/搶到次數）、
// one_cat_log 最近指令帳本。貓有自己的意志：每 7 秒若沒人下令或
// 指令太單調，她自己亂走一步（server 在 GET/POST 時結算，誠實標示）。
// 限流：同 IP 雜湊 800ms 冷卻（log 表查），不存原始 IP。
// 2026-12-30 讀開源碼學：nolenroyalty/one-million-checkboxes (MIT) 原子真相觀念——
// 移動改 CAS（UPDATE ... WHERE seq=舊值，changes=0 就重讀重算），
// 兩隻手同時推不會互相覆蓋丟指令；state 附 seq 版本號供前端條件同步。觀念致謝，不抄碼。
import { jsonResponse, errorResponse, hashIp, readJsonBody, browserOriginBlocked } from '../_lib/validate.js';

export const W = 24, H = 14;
export const DIRS = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
export const CMDS = ['left', 'right', 'up', 'down', 'meow', 'can'];
const COOLDOWN_MS = 800;

let ready = false;
async function ensure(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS one_cat_state(
      id INTEGER PRIMARY KEY CHECK(id=1), x INTEGER, y INTEGER,
      tx INTEGER, ty INTEGER, total INTEGER DEFAULT 0, grabs INTEGER DEFAULT 0,
      meows INTEGER DEFAULT 0, cans INTEGER DEFAULT 0, rebels INTEGER DEFAULT 0,
      updated_at INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS one_cat_log(
      id INTEGER PRIMARY KEY AUTOINCREMENT, cmd TEXT, ip_hash TEXT,
      x INTEGER, y INTEGER, at INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS one_cat_grabs(
      id INTEGER PRIMARY KEY AUTOINCREMENT, hand TEXT, total INTEGER, at INTEGER)`),
    db.prepare(`INSERT OR IGNORE INTO one_cat_state(id,x,y,tx,ty,total,grabs,meows,cans,rebels,updated_at)
      VALUES(1,12,7,20,3,0,0,0,0,0,?)`).bind(Date.now()),
  ]);
  ready = true;
}

function targetFrom(seed) {
  // deterministic-ish new can tower away from center
  const x = 2 + (seed * 7919) % (W - 4);
  const y = 1 + (seed * 104729) % (H - 2);
  return [x, y];
}

async function state(db) {
  const s = await db.prepare('SELECT * FROM one_cat_state WHERE id=1').first();
  const log = await db.prepare(
    'SELECT cmd,x,y,at,substr(ip_hash,1,4) hand FROM one_cat_log ORDER BY id DESC LIMIT 24').all();
  const online = await db.prepare(
    'SELECT COUNT(DISTINCT ip_hash) c FROM one_cat_log WHERE at>?')
    .bind(Date.now() - 60000).first();
  const wall = await db.prepare('SELECT hand,total,at FROM one_cat_grabs ORDER BY id DESC LIMIT 8').all().catch(()=>({results:[]}));
  const fac = await db.prepare("SELECT cmd,COUNT(*) c FROM one_cat_log WHERE at>? AND cmd IN ('left','right','up','down') GROUP BY cmd")
    .bind(Date.now()-300000).all().catch(()=>({results:[]}));
  return { ...s, seq: (s.total || 0) + (s.rebels || 0), w: W, h: H, log: log.results || [], hands: online ? online.c : 0,
    wall: wall.results||[], factions: fac.results||[] };
}

// 貓的意志：距上次更新 >7 秒，她自己走一步（朝罐頭塔反方向或隨機），
// rebels+1。GET 時結算，讓沒人時貓也在動——誠實寫在頁面上。
async function maybeRebel(db) {
  const now = Date.now();
  const s = await db.prepare('SELECT * FROM one_cat_state WHERE id=1').first();
  if (!s || now - s.updated_at < 7000) return;
  const dirs = Object.values(DIRS);
  const d = dirs[Math.floor(now / 7000) % 4];
  const nx = Math.max(0, Math.min(W - 1, s.x + d[0]));
  const ny = Math.max(0, Math.min(H - 1, s.y + d[1]));
  await db.batch([
    db.prepare('UPDATE one_cat_state SET x=?,y=?,rebels=rebels+1,updated_at=? WHERE id=1 AND updated_at=?')
      .bind(nx, ny, now, s.updated_at),
    db.prepare('INSERT INTO one_cat_log(cmd,ip_hash,x,y,at) VALUES(?,?,?,?,?)')
      .bind('rebel', 'cat', nx, ny, now),
  ]);
}

export async function onRequestGet({ env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', 'D1 未綁');
  await ensure(env.DB);
  await maybeRebel(env.DB);
  return jsonResponse(await state(env.DB));
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', 'D1 未綁');
  if (browserOriginBlocked(request)) return errorResponse(403, 'origin', '來源不對');
  await ensure(env.DB);
  const parsed = await readJsonBody(request).catch(() => null);
  const cmd = parsed && parsed.ok && parsed.body && parsed.body.cmd;
  if (!CMDS.includes(cmd)) return errorResponse(400, 'bad_cmd', '指令只有上下左右喵罐頭');
  const ip = request.headers.get('cf-connecting-ip') || 'local';
  const ipHash = await hashIp(ip);
  const now = Date.now();
  const last = await env.DB.prepare(
    'SELECT at FROM one_cat_log WHERE ip_hash=? ORDER BY id DESC LIMIT 1').bind(ipHash).first();
  if (last && now - last.at < COOLDOWN_MS) {
    return jsonResponse({ ...(await state(env.DB)), cooldown: true });
  }
  // CAS：以讀到的 total+rebels（seq）為版本，搶輸（changes=0）就重讀重算，最多 3 次。
  for (let attempt = 0; attempt < 3; attempt++) {
    const s = await env.DB.prepare('SELECT * FROM one_cat_state WHERE id=1').first();
    let { x, y, tx, ty } = s;
    let grabbed = false;
    if (DIRS[cmd]) {
      x = Math.max(0, Math.min(W - 1, x + DIRS[cmd][0]));
      y = Math.max(0, Math.min(H - 1, y + DIRS[cmd][1]));
    }
    if (x === tx && y === ty) {
      grabbed = true;
      [tx, ty] = targetFrom(s.grabs + 1 + Math.floor(now / 1000));
      if (tx === x && ty === y) tx = (tx + 5) % W;
    }
    const upd = await env.DB.prepare(`UPDATE one_cat_state SET x=?,y=?,tx=?,ty=?,total=total+1,
        grabs=grabs+?,meows=meows+?,cans=cans+?,updated_at=? WHERE id=1 AND total=? AND rebels=?`)
      .bind(x, y, tx, ty, grabbed ? 1 : 0, cmd === 'meow' ? 1 : 0, cmd === 'can' ? 1 : 0, now, s.total, s.rebels)
      .run();
    if (!upd.meta || upd.meta.changes === 0) continue; // 別人先推了，重算
    await env.DB.batch([
      env.DB.prepare('INSERT INTO one_cat_log(cmd,ip_hash,x,y,at) VALUES(?,?,?,?,?)')
        .bind(cmd, ipHash, x, y, now),
      ...(grabbed ? [env.DB.prepare('INSERT INTO one_cat_grabs(hand,total,at) VALUES(?,?,?)')
        .bind(ipHash.slice(0, 4), s.total + 1, now)] : []),
      env.DB.prepare('DELETE FROM one_cat_log WHERE id NOT IN (SELECT id FROM one_cat_log ORDER BY id DESC LIMIT 500)'),
    ]);
    return jsonResponse({ ...(await state(env.DB)), grabbed, yourCmd: cmd });
  }
  return jsonResponse({ ...(await state(env.DB)), busy: true, yourCmd: cmd });
}
