// 前端量測重試測試（P1：fire-and-forget 失敗默默丟數）
//   node tools/test-play-transport.mjs
// 用 vm + stub 跑 assets/mobile.js 與 assets/jumi-play-transport.js 真碼，
// setTimeout 手動 flush，不等真實退避時間。
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' ' + extra : '')); };
const tick = () => new Promise(r => setImmediate(r));

function makeWorld(fetchImpl, opts = {}) {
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
    location: { pathname: opts.pathname || '/games/hook/', search: opts.search || '', hostname: 'x', origin: 'http://x', href: 'http://x' + (opts.pathname || '/games/hook/') + (opts.search || '') },
    localStorage, sessionStorage,
    document: {
      visibilityState: 'visible', referrer: opts.referrer || '', title: 't',
      addEventListener() {}, querySelector: () => null, querySelectorAll: () => [],
      createElement: el, body: el(), head: el(),
    },
  };
  if (opts.attr) localStorage.setItem('jumi-attr', JSON.stringify(opts.attr));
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

// 6. ?src= 入口標記（2026-12-31，4388 雙入口歸因）：門戶剝 utm 只剩 src，
//    落地頁全部事件（game_started/complete/share_clicked/a2ui_*）都要帶
//    utm_campaign=src；亂填忽略；first-touch/URL campaign 不被覆寫。
{
  const runSrc = async (opts, act) => {
    const payloads = [];
    const w = makeWorld((url, o) => {
      if (String(url).includes('/api/session'))
        return Promise.resolve({ json: async () => ({ session_token: 'tok' }) });
      if (o && o.body) payloads.push(JSON.parse(o.body));
      return Promise.resolve({ ok: true, status: 201 });
    }, opts);
    vm.runInContext(mobile, w.sandbox);
    await tick(); await tick();
    if (act) act(w.sandbox);
    await tick(); await tick(); await w.flush();
    return payloads;
  };
  const byEvent = (ps, ev) => ps.find(p => p.event === ev);
  const actAll = (sb) => {
    sb.JumiPlay.track('a2ui_viewed', { game: 'a2ui', position: 3, medium: 'prefill' }, false);
    sb.JumiPlay.complete({ game: 'a2ui', position: 0, medium: 'scoop-win' });
    sb.JumiPlay.shareClicked('a2ui-share', 'a2ui');
  };
  // 合法 src + 門戶 referrer（attr campaign 為空）：四事件全帶 src
  let ps = await runSrc({ pathname: '/a2ui/', search: '?autostart=1&src=4388-scoop',
    referrer: 'https://4388.fun/g/61572' }, actAll);
  check('src: game_started/complete/share_clicked/a2ui_viewed all carry utm_campaign=src',
    ['game_started', 'complete', 'share_clicked', 'a2ui_viewed']
      .every(ev => byEvent(ps, ev) && byEvent(ps, ev).utm_campaign === '4388-scoop'),
    JSON.stringify(ps.map(p => [p.event, p.utm_campaign])));
  check('src: referrer_host still recorded alongside src',
    byEvent(ps, 'complete').referrer_host === '4388.fun');
  // 另一入口分得開
  ps = await runSrc({ pathname: '/a2ui/', search: '?src=4388-main' }, actAll);
  check('src: second entry carries its own tag (4388-main != 4388-scoop)',
    byEvent(ps, 'complete').utm_campaign === '4388-main'
    && byEvent(ps, 'share_clicked').utm_campaign === '4388-main');
  // 亂填 src：注入字元 / 過長 / 空白 全忽略，行為同舊連結（campaign 空）
  for (const bad of ['x%22%3E%3Cscript%3E', 'a'.repeat(33), 'has%20space', 'under_score', '']) {
    ps = await runSrc({ pathname: '/a2ui/', search: '?src=' + bad }, actAll);
    check('src: invalid src ignored (' + (bad.slice(0, 12) || 'empty') + ')',
      ps.length >= 4 && ps.every(p => p.utm_campaign === ''));
  }
  // 大寫正規化為小寫（與舊 a2ui srcTag 同規則）
  ps = await runSrc({ pathname: '/a2ui/', search: '?src=4388-SCOOP' }, actAll);
  check('src: uppercase normalized to lowercase',
    byEvent(ps, 'complete').utm_campaign === '4388-scoop');
  // URL 已帶 utm_campaign：src 不搶（有 utm_source 時 first-touch 收 utm）
  ps = await runSrc({ pathname: '/a2ui/',
    search: '?src=4388-scoop&utm_source=bluesky&utm_campaign=real-camp' }, actAll);
  check('src: URL utm_campaign wins over src',
    ps.every(p => p.utm_campaign === 'real-camp'));
  // first-touch 已有 campaign：後來 src 連結不覆寫歸因
  ps = await runSrc({ pathname: '/a2ui/', search: '?src=4388-scoop',
    attr: { utm_source: 'bluesky', utm_medium: 'post', utm_campaign: 'first-camp',
            referrer_host: '', ts: Date.now() } }, actAll);
  check('src: existing first-touch campaign not overwritten by later src link',
    ps.length >= 4 && ps.every(p => p.utm_campaign === 'first-camp'));
  // 無 src 舊連結：行為不變
  ps = await runSrc({ pathname: '/a2ui/', search: '?autostart=1' }, actAll);
  check('src: no src, campaign stays empty (legacy links unchanged)',
    ps.length >= 4 && ps.every(p => p.utm_campaign === ''));
  // 呼叫端 extra 明給 campaign：不被 src 蓋
  ps = await runSrc({ pathname: '/a2ui/', search: '?src=4388-scoop' },
    (sb) => sb.JumiPlay.track('a2ui_viewed',
      { game: 'a2ui', position: 0, medium: 'direct', utm_campaign: 'explicit' }, false));
  check('src: explicit extra utm_campaign wins over src',
    byEvent(ps, 'a2ui_viewed').utm_campaign === 'explicit');
}

console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
