// 遊玩 session token：伺服器簽發、綁 game + ip_hash + 簽發時間。
// complete / 高分提交必須帶 token，擋掉無遊玩過程的直接灌數。
// 祕密存 D1 meta 表（首次自動生成），不進 repo、不回傳給前端。
import { hashIp } from './validate.js';

const enc = new TextEncoder();
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s) => {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return Uint8Array.from(atob(s), c => c.charCodeAt(0));
};

let secretCache = null;
async function getSecret(db, env) {
  if (env && env.SESSION_SECRET) return env.SESSION_SECRET;
  if (secretCache) return secretCache;
  await db.prepare('CREATE TABLE IF NOT EXISTS jumi_meta (k TEXT PRIMARY KEY, v TEXT NOT NULL)').run();
  const row = await db.prepare("SELECT v FROM jumi_meta WHERE k = 'session_secret'").first();
  if (row && row.v) { secretCache = row.v; return secretCache; }
  const fresh = b64url(crypto.getRandomValues(new Uint8Array(32)).buffer);
  await db.prepare("INSERT OR IGNORE INTO jumi_meta (k, v) VALUES ('session_secret', ?)").bind(fresh).run();
  const again = await db.prepare("SELECT v FROM jumi_meta WHERE k = 'session_secret'").first();
  secretCache = again.v;
  return secretCache;
}

async function hmac(db, env, data) {
  const secret = await getSecret(db, env);
  const key = await crypto.subtle.importKey('raw', enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

export async function issueSession(db, env, request, game) {
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  const now = Math.floor(Date.now() / 1000);
  const payload = b64url(enc.encode(JSON.stringify({
    g: game, ip: ipHash.slice(0, 16), iat: now, exp: now + 7200,
    n: b64url(crypto.getRandomValues(new Uint8Array(9)).buffer),
  })).buffer);
  return payload + '.' + await hmac(db, env, payload);
}

// 回 {ok} 或 {ok:false,error}；minAgeSec：簽發後至少經過幾秒（防秒灌）
export async function verifySession(db, env, request, game, token, minAgeSec = 3) {
  if (typeof token !== 'string' || !token.includes('.')) return { ok: false, error: 'session_required' };
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return { ok: false, error: 'session_invalid' };
  const expect = await hmac(db, env, payload);
  if (expect.length !== sig.length) return { ok: false, error: 'session_invalid' };
  let diff = 0;
  for (let i = 0; i < expect.length; i++) diff |= expect.charCodeAt(i) ^ sig.charCodeAt(i);
  if (diff !== 0) return { ok: false, error: 'session_invalid' };
  let data;
  try { data = JSON.parse(new TextDecoder().decode(unb64url(payload))); }
  catch { return { ok: false, error: 'session_invalid' }; }
  const now = Math.floor(Date.now() / 1000);
  // 同頁多榜（a2ui 五種玩法、zero-cat 兩模式）：token 綁頁面家族，
  // 榜 id = 頁面 slug 或 slug-子榜，證明真的開過那頁即可。
  if (!(data.g === game || game.startsWith(data.g + '-'))) return { ok: false, error: 'session_game_mismatch' };
  if (!data.exp || data.exp < now) return { ok: false, error: 'session_expired' };
  if (now - (data.iat || 0) < minAgeSec) return { ok: false, error: 'session_too_young' };
  const ipHash = await hashIp(request.headers.get('cf-connecting-ip') || '');
  if (data.ip !== ipHash.slice(0, 16)) return { ok: false, error: 'session_ip_mismatch' };
  return { ok: true };
}
