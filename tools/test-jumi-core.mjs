#!/usr/bin/env node
/* jumi-core.js 單元測試（零依賴，node tools/test-jumi-core.mjs）
   用 vm + 假 window/document/navigator 跑真檔案，驗分享/UTM/結算/儲存降級。 */
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';

const src = readFileSync(new URL('../assets/jumi-core.js', import.meta.url), 'utf8');
let pass = 0;
const ok = (name, cond) => { assert(cond, name); pass++; console.log('ok -', name); };

function makeEnv({ pathname = '/games/catch/', search = '', share, clipboard, storageThrows = false } = {}) {
  const mem = new Map(), sess = new Map();
  const store = (m) => ({
    getItem: (k) => { if (storageThrows) throw new Error('denied'); return m.has(k) ? m.get(k) : null; },
    setItem: (k, v) => { if (storageThrows) throw new Error('denied'); m.set(k, String(v)); },
    removeItem: (k) => m.delete(k),
  });
  const win = {
    console, URL, URLSearchParams, Promise, Date, Math, JSON, Object,
    location: { pathname, search, origin: 'https://jumi-games.pages.dev', href: 'https://jumi-games.pages.dev' + pathname + search },
    document: {
      title: '焗米接罐頭｜Jumi', querySelector: () => null,
      createElement: () => ({ style: {}, select() {}, remove() {} }),
      body: { appendChild() {} }, execCommand: () => true,
    },
    navigator: {},
    localStorage: store(mem), sessionStorage: store(sess),
    setTimeout,
  };
  if (share) win.navigator.share = share;
  if (clipboard) win.navigator.clipboard = clipboard;
  win.window = win;
  vm.createContext(win);
  vm.runInContext(src, win);
  return { win, mem, sess, core: win.JumiCore };
}

// 基本 + slug + UTM capture/url
{
  const { core, sess } = makeEnv({ search: '?utm_source=threads&utm_campaign=launch' });
  ok('version', core.version === '1.0.0');
  ok('slug from games path', core.slug() === 'catch');
  ok('utm capture to session (mobile.js 同 key)', sess.get('jumi-utm_source') === 'threads');
  ok('utm.get', core.utm.get().campaign === 'launch');
  const u = core.utm.url('result', 'catch');
  ok('utm.url share params', u.includes('utm_source=share') && u.includes('utm_medium=result') && u.includes('utm_campaign=catch'));
  ok('today format', /^\d{4}-\d{2}-\d{2}$/.test(core.today()));
  ok('clamp NaN safe', core.clamp('x', 0, 10) === 0 && core.clamp(99, 0, 10) === 10);
  ok('JumiShare shim when no mobile.js', typeof core.share === 'function');
}

// 儲存 + best + settle
{
  const { core, win } = makeEnv();
  let completed = 0; win.JumiPlay = { complete: () => completed++ };
  core.store.set('k', 'v'); ok('store get/set', core.store.get('k') === 'v');
  ok('store num NaN safe', core.store.num('missing', 7) === 7);
  core.store.setJSON('o', { a: 1 }); ok('store JSON', core.store.getJSON('o', {}).a === 1);
  ok('store getJSON corrupt fallback', (core.store.set('bad', '{x'), core.store.getJSON('bad', { d: 1 }).d === 1));
  const r1 = core.settle({ game: 'catch', score: 100, bestKey: 'jumi-catch-best' });
  ok('settle new best', r1.isNew && r1.best === 100 && completed === 1);
  const r2 = core.settle({ game: 'catch', score: 50, bestKey: 'jumi-catch-best' });
  ok('settle keeps best', !r2.isNew && r2.best === 100 && r2.prevBest === 100);
  ok('best read-only', core.store.best('jumi-catch-best').best === 100);
}

// 儲存 throw（隱私模式）永不炸
{
  const { core } = makeEnv({ storageThrows: true });
  ok('throwing storage: get fallback', core.store.get('k', 'fb') === 'fb');
  ok('throwing storage: set false', core.store.set('k', 'v') === false);
  ok('throwing storage: settle survives', core.settle({ game: 'x', score: 5, bestKey: 'b' }).best === 5);
}

// 分享三段：native / abort / clipboard
{
  let shared = null;
  const { core } = makeEnv({ share: async (o) => { shared = o; } });
  ok('share native', (await core.share({ text: 'hi', medium: 'result', campaign: 'catch' })) === 'shared'
    && shared.url.includes('utm_campaign=catch'));
}
{
  const abort = Object.assign(new Error('cancel'), { name: 'AbortError' });
  const { core } = makeEnv({ share: async () => { throw abort; } });
  ok('share abort is cancelled, not shared', (await core.share({ text: 'hi' })) === 'cancelled');
}
{
  let copied = '';
  const { core } = makeEnv({ clipboard: { writeText: async (t) => { copied = t; } } });
  ok('share falls back to clipboard', (await core.share({ text: 'hi', campaign: 'catch' })) === 'copied'
    && copied.includes('hi') && copied.includes('utm_source=share'));
  ok('copy()', (await core.copy('x')) === true);
}

// 預渲染圖卡（2027-01-01）：cardFile 就緒→同步把 file 交給圖卡引擎
// （引擎同步呼叫 navigator.share，守衛在 test-share-card）；
// cardFile:null（未就緒）→同步純文字 share，不等現畫吃 activation
{
  const fakeFile = { name: 'jumi-challenge.png', type: 'image/png' };
  let cardOpts = null, nativeCalls = 0;
  const { win, core } = makeEnv({ share: async () => { nativeCalls++; } });
  win.navigator.canShare = () => true;
  win.JumiCard = { share: (o) => { cardOpts = o; return Promise.resolve('shared'); } };
  const p = core.share({ text: 'hi', url: 'https://x/a2ui/?seed=1', cardFile: fakeFile });
  ok('cardFile ready: card engine called synchronously with file',
    !!cardOpts && cardOpts.file === fakeFile && nativeCalls === 0);
  ok('cardFile ready: resolves shared', (await p) === 'shared');
}
{
  let shared = null;
  const { win, core } = makeEnv({ share: (o) => { shared = o; return Promise.resolve(); } });
  win.navigator.canShare = () => true;
  win.JumiCard = { share: () => Promise.resolve('shared') };
  const p = core.share({ text: 'hi', url: 'https://x/a2ui/?seed=1', cardFile: null });
  ok('cardFile null: plain share called synchronously, no card wait',
    !!shared && shared.text === 'hi' && shared.url.includes('seed=1'));
  ok('cardFile null: resolves shared', (await p) === 'shared');
}
{
  // 取消不送 share_clicked：trackShare 只在 shared/copied 送
  const abort = Object.assign(new Error('cancel'), { name: 'AbortError' });
  let tracked = 0;
  const { win, core } = makeEnv({ share: async () => { throw abort; } });
  win.navigator.canShare = () => true;
  win.JumiPlay = { shareClicked: () => { tracked++; } };
  ok('cardFile null + abort: cancelled, no share_clicked',
    (await core.share({ text: 'hi', cardFile: null })) === 'cancelled' && tracked === 0);
}

// 重複 include 不重定義
{
  const { win, core } = makeEnv();
  vm.runInContext(src, win);
  ok('double include guarded', win.JumiCore === core);
}

console.log(`\njumi-core: ${pass}/${pass} PASS`);
