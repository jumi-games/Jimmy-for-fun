// 前端量測重試測試（P1：fire-and-forget 失敗默默丟數）
//   node tools/test-play-transport.mjs
// 用 vm + stub 跑 assets/mobile.js 與 assets/jumi-play-transport.js 真碼，
// setTimeout 手動 flush，不等真實退避時間。
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' ' + extra : '')); };
const tick = () => new Promise(r => setImmediate(r));

function makeWorld(fetchImpl) {
  const timers = [];
  const store = () => {
    const m = new Map();
    return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)),
             removeItem: k => m.delete(k), _m: m };
  };
  const localStorage = store(), sessionStorage = store();
  const el = () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {},
                      querySelector: () => null, closest: () => null });
  const sandbox = {
    console, URL, URLSearchParams, Blob, Promise, JSON, Math, Date,
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    setInterval: () => 0, clearInterval: () => {},
    MutationObserver: class { observe() {} },
    getComputedStyle: () => ({ position: 'static' }),
    fetch: fetchImpl,
    navigator: { webdriver: false, sendBeacon: () => false },
    location: { pathname: '/games/hook/', search: '', hostname: 'x', origin: 'http://x', href: 'http://x/games/hook/' },
    localStorage, sessionStorage,
    document: {
      visibilityState: 'visible', referrer: '', title: 't',
      addEventListener() {}, querySelector: () => null, querySelectorAll: () => [],
      createElement: el, body: el(), head: el(),
    },
  };
  sandbox.addEventListener = () => {};
  sandbox.window = sandbox;
  sandbox.window.crypto = { randomUUID: () => 'anon-test-1234' };
  vm.createContext(sandbox);
  return { sandbox, timers, localStorage, sessionStorage,
           flush: async () => { while (timers.length) { timers.shift()(); await tick(); await tick(); } } };
}

const mobile = readFileSync(new URL('../assets/mobile.js', import.meta.url), 'utf8');
const transport = readFileSync(new URL('../assets/jumi-play-transport.js', import.meta.url), 'utf8');

// 1. 網路失敗兩次、第三次成功：game_started 共送 3 次、最後成功不重送
{
  let calls = 0;
  const w = makeWorld((url) => {
    if (String(url).includes('/api/session')) return Promise.resolve({ json: async () => ({}) });
    calls++;
    return calls < 3 ? Promise.reject(new Error('net')) : Promise.resolve({ ok: true, status: 201 });
  });
  vm.runInContext(mobile, w.sandbox);
  await tick(); await w.flush();
  check('mobile: retries network failures then succeeds (3 attempts)', calls === 3, 'calls=' + calls);
  check('mobile: sent flag kept after success',
    w.sessionStorage.getItem('jumi-play-hook-game_started') === '1');
}

// 2. 全滅：3 次後退 sendBeacon（stub 回 false）→ 清已送標記，之後還能再送
{
  let calls = 0;
  const w = makeWorld((url) => {
    if (String(url).includes('/api/session')) return Promise.resolve({ json: async () => ({}) });
    calls++;
    return Promise.reject(new Error('net'));
  });
  vm.runInContext(mobile, w.sandbox);
  await tick(); await w.flush();
  check('mobile: gives up after 3 attempts', calls === 3, 'calls=' + calls);
  check('mobile: sent flag cleared on total failure (resend possible later)',
    w.sessionStorage.getItem('jumi-play-hook-game_started') === null);
}

// 3. 4xx 不重試（非法事件/限流重送只會更糟）
{
  let calls = 0;
  const w = makeWorld((url) => {
    if (String(url).includes('/api/session')) return Promise.resolve({ json: async () => ({}) });
    calls++;
    return Promise.resolve({ ok: false, status: 429 });
  });
  vm.runInContext(mobile, w.sandbox);
  await tick(); await w.flush();
  check('mobile: 4xx not retried', calls === 1, 'calls=' + calls);
}

// 4. 5xx 重試
{
  let calls = 0;
  const w = makeWorld((url) => {
    if (String(url).includes('/api/session')) return Promise.resolve({ json: async () => ({}) });
    calls++;
    return Promise.resolve(calls < 2 ? { ok: false, status: 503 } : { ok: true, status: 201 });
  });
  vm.runInContext(mobile, w.sandbox);
  await tick(); await w.flush();
  check('mobile: 5xx retried', calls === 2, 'calls=' + calls);
}

// 5. transport（share_clicked 備援層）同策略
{
  let calls = 0;
  const w = makeWorld(() => { calls++; return calls < 3 ? Promise.reject(new Error('net')) : Promise.resolve({ ok: true, status: 201 }); });
  vm.runInContext(transport, w.sandbox);
  w.sandbox.JumiPlay.shareClicked('page', 'hook');
  await tick(); await w.flush();
  check('transport: share_clicked retries then succeeds', calls === 3, 'calls=' + calls);
}

console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
