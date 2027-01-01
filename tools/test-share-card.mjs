#!/usr/bin/env node
/* 戰書圖卡測試：derive 攻擊文案 + 全站接線 + OG 尺寸（零依賴） */
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';
let pass = 0;
const ok = (n, c) => { assert(c, n); pass++; console.log('ok -', n); };

const src = readFileSync(new URL('../assets/share-card.js', import.meta.url), 'utf8');
const win = { console, Promise, Date, Math, JSON, Object, URL,
  document: { readyState: 'loading', addEventListener() {}, currentScript: { src: 'https://x/assets/share-card.js' } },
  navigator: {} };
win.window = win;
vm.createContext(win);
vm.runInContext(src, win);
const C = win.JumiCard;
ok('JumiCard exposed', !!C && typeof C.derive === 'function' && typeof C.draw === 'function');

// 點名句：分數/死亡/勝利/泛用，各有嗆法
let d = C.derive({ text: '我在《霧眼罐頭盃》619 分', campaign: 'can' });
ok('score dare lines', d.kind === 'score' && d.lines[0].includes('619') && d.lines[1] === '你呢？');
d = C.derive({ text: '黑暗把我吞了，37 分就死了', campaign: 'pixel' });
ok('death lines', d.kind === 'death' && d.lines[1] === '換你死');
d = C.derive({ text: '破紀錄！1200 分通關', campaign: 'x' });
ok('win lines', d.kind === 'win');
d = C.derive({ title: '焗米毒舌｜Jumi', campaign: 'roast' });
ok('generic dare', d.kind === 'dare' && d.lines[1] === '敢點嗎？');
// 四件必備：印章/下一手/kicker/配色，確定性（同局同卡）
const a = C.derive({ text: '我 619 分', campaign: 'can' });
const b = C.derive({ text: '我 619 分', campaign: 'can' });
ok('stamp+dare+kicker present', !!a.stamp && a.dare.includes('請罐頭') && a.kicker.includes('戰書'));
ok('deterministic same card', a.stamp === b.stamp && a.scheme.bg === b.scheme.bg);
ok('custom lines pass through', C.derive({ lines: ['A', 'B'], stamp: 'S' }).lines[0] === 'A');
ok('score from opts wins', C.derive({ text: '沒分數', score: 42 }).lines[0].includes('42'));
ok('asset url from script src', C._assetUrl('jumi-sit-trim.webp') === 'https://x/assets/jumi-sit-trim.webp');

// 圖卡 payload 連結存活（2027-01-01）：帶 files 時分享目標常丟 url 欄位，
// text 必須自帶完整同一局連結；已含不重複、無 url 不炸、空 text 只剩連結
const challengeUrl = 'https://jumi-games.pages.dev/a2ui/?seed=42&p=x&vs=619&vw=1';
ok('share text embeds full url', C._shareText('我 619 分，換你', challengeUrl) === '我 619 分，換你 ' + challengeUrl);
const already = '我 619 分 ' + challengeUrl;
ok('share text no duplicate url', C._shareText(already, challengeUrl) === already &&
  C._shareText(already, challengeUrl).split(challengeUrl).length === 2);
ok('share text without url does not crash', C._shareText('我 619 分', undefined) === '我 619 分' &&
  C._shareText('我 619 分', '') === '我 619 分' && C._shareText(undefined, undefined) === '');
ok('share text empty text is just url', C._shareText('', challengeUrl) === challengeUrl);
// 行為守衛綁住 share() 本體：payload 的 text 必須走 shareText，退回 opts.text 原樣就紅
ok('share payload text goes through shareText', /text:\s*shareText\(opts\.text,\s*opts\.url\)/.test(src));

// 預渲染圖卡同步分享（2027-01-01）：opts.file 就緒時 navigator.share 必須在
// share() 回傳前就被呼叫（click handler 同步 tick），不經 draw/toBlob 的
// Promise 鏈吃 user activation。拿掉預渲染路徑（突變）此守衛必須紅。
function loadCard(srcText) {
  const calls = [];
  const w = { console, Promise, Date, Math, JSON, Object, URL,
    document: { readyState: 'loading', addEventListener() {}, title: 'T',
      currentScript: { src: 'https://x/assets/share-card.js' } },
    navigator: {
      canShare: () => true,
      share: (p) => { calls.push(p); return Promise.resolve(); },
    } };
  w.window = w;
  vm.createContext(w);
  vm.runInContext(srcText, w);
  return { C: w.JumiCard, calls };
}
{
  const fakeFile = { name: 'jumi-challenge.png', type: 'image/png', size: 123 };
  const { C: C2, calls } = loadCard(src);
  const p = C2.share({ file: fakeFile, text: '我 619 分，換你', url: challengeUrl, title: 'T' });
  ok('prerendered file: navigator.share called synchronously', calls.length === 1);
  ok('prerendered payload carries file + full url in text',
    calls[0].files[0] === fakeFile && calls[0].text.includes(challengeUrl) && calls[0].url === challengeUrl);
  ok('prerendered share resolves shared', (await p) === 'shared');
  const mutated = src.replace('if (opts.file) {', 'if (false) {');
  assert(mutated !== src, 'mutation anchor exists');
  const m = loadCard(mutated);
  m.C.share({ file: fakeFile, text: '我 619 分，換你', url: challengeUrl });
  ok('negative: dropping prerender path breaks sync share', m.calls.length === 0);
}

// 全站接線：core + mobile 都自動帶圖，copy 不帶
const core = readFileSync(new URL('../assets/jumi-core.js', import.meta.url), 'utf8');
const mobile = readFileSync(new URL('../assets/mobile.js', import.meta.url), 'utf8');
ok('core auto-card', core.includes('JumiCard.share') && core.includes("opts.via !== 'copy'"));
ok('core lazy-loads engine', core.includes('share-card.js'));
ok('mobile fallback auto-card', mobile.includes('JumiCard.share') && mobile.includes('share-card.js'));
ok('floating button is challenge', mobile.includes('下戰書'));
// 呼叫端圖卡字轉送：a2ui 救貓隻數/英文圖卡靠這個，斷了就退回「我 N 分」中文卡
const fwd = (src) => src.includes("opts.card[k]") && src.includes("JumiCard.share(cardOpts)");
ok('mobile forwards caller card lines', fwd(mobile));
ok('core forwards caller card lines', fwd(core));
ok('negative: dropping card forward is caught', !fwd(mobile.replace('JumiCard.share(cardOpts)', 'JumiCard.share({})')));
const enCard = C.derive({ text: 'I only saved 0/10.', score: 0, campaign: 'a2ui-en',
  lines: ['I saved 0/10 cats', 'Your turn'], game: 'One Sentence Game',
  kicker: 'SAME BOARD', stamp: 'No hiding',
  dare: 'Loser buys cans · Winner passes it on' });
ok('english caller card has no CJK anywhere',
  !/[\u3400-\u9fff]/.test(JSON.stringify(enCard)) && enCard.lines[0].includes('0/10 cats'));
// 預渲染 plumbing：core/mobile 收 cardFile 轉 file 給圖卡引擎，未就緒
// （cardFile:null）同步退純文字；a2ui 結算當下預渲染、點擊傳 cardFile
ok('core forwards prerendered cardFile', core.includes('cardOpts.file = opts.cardFile') &&
  core.includes("hasOwnProperty.call(opts, 'cardFile')"));
ok('mobile forwards prerendered cardFile', mobile.includes('cardOpts.file=opts.cardFile') &&
  mobile.includes("hasOwnProperty.call(opts,'cardFile')"));
const a2ui = readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
ok('a2ui prerenders card at finish and passes cardFile',
  a2ui.includes('JumiCard.file({') && a2ui.includes('prerenderCard(5)') &&
  a2ui.includes('card,cardFile,'));
const arena = readFileSync(new URL('../arena/index.html', import.meta.url), 'utf8');
ok('arena uses engine, no old polite card', arena.includes('JumiCard.file') && !arena.includes('function drawCard'));
ok('arena absence taunt', arena.includes('連路過都不敢'));
const roast = readFileSync(new URL('../roast/index.html', import.meta.url), 'utf8');
ok('roast uses engine', roast.includes('JumiCard.draw') && roast.includes('被貓罵了'));
// OG 圖：1200x630 JPEG
const og = readFileSync(new URL('../assets/og-jumi.jpg', import.meta.url));
ok('og is jpeg', og[0] === 0xff && og[1] === 0xd8);
let dims = null;
for (let i = 2; i < og.length - 9; i++) {
  if (og[i] === 0xff && (og[i+1] === 0xc0 || og[i+1] === 0xc2)) {
    dims = [og.readUInt16BE(i + 7), og.readUInt16BE(i + 5)]; break;
  }
}
ok('og 1200x630', dims && dims[0] === 1200 && dims[1] === 630);
ok('cat asset exists', existsSync(new URL('../assets/jumi-sit-trim.webp', import.meta.url)));
console.log(`ALL PASS (${pass})`);
