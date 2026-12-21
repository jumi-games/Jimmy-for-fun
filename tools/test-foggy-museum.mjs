// 霧眼看名畫載入回歸測試（2026-12-17，壩壩工程/變變美術）
// 首席抓包：圖片載入太慢、下一關還顯示上一關圖片。
// 跑法：node tools/test-foggy-museum.mjs
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
let chromium;
for (const p of [process.env.PLAYWRIGHT_PATH, 'playwright',
  '/home/hatch/workspace/jumi-games-test/node_modules/playwright']) {
  if (!p) continue;
  try { ({ chromium } = require(p)); break; } catch {}
}
if (!chromium) { console.error('FAIL playwright not found'); process.exit(2); }
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const url = 'file://' + path.join(root, 'games/foggy-museum/index.html');
let fails = 0;
const check = (name, ok, detail) => {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + ' ' + detail);
  if (!ok) fails++;
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
// 把每張畫擋在閘門後，模擬慢網路（不用固定延遲：遊戲會在 idle 時
// 預載全部畫作，快機器上 900ms 在點開始前就被預載吃完、圖已快取，
// 載入中檢查會誤判 FAIL——2026-12-21 CI run 50863713489 即此 flaky）
let releaseArt;
const artGate = new Promise(r => { releaseArt = r; });
await page.route('**/art/*.webp', async route => {
  await artGate;
  await route.continue().catch(() => {});
});
await page.goto(url);
await page.waitForTimeout(300);
const t0 = Date.now();
await page.click('#startBtn');
await page.waitForTimeout(250);
// 載入中：佔位可見、舊圖 src 已清、選項鎖住
let st = await page.evaluate(() => ({
  loading: document.getElementById('frame').classList.contains('loading'),
  note: getComputedStyle(document.getElementById('loadingNote')).display,
  src: document.getElementById('painting').getAttribute('src'),
  choicesDisabled: [...document.querySelectorAll('.choice')].every(b => b.disabled),
  clearDisabled: document.getElementById('clearBtn').disabled,
}));
check('loading-placeholder', st.loading && st.note !== 'none', JSON.stringify(st));
check('no-stale-src', !st.src, JSON.stringify(st));
check('choices-locked-while-loading', st.choicesDisabled && st.clearDisabled, JSON.stringify(st));
fs.mkdirSync('/tmp/foggy-verify', { recursive: true });
await page.screenshot({ path: '/tmp/foggy-verify/1-loading.png' });
// 放行閘門，等載完
releaseArt();
await page.waitForFunction(() =>
  !document.getElementById('frame').classList.contains('loading') &&
  document.getElementById('painting').naturalWidth > 0, null, { timeout: 8000 });
const firstSrc = await page.evaluate(() => document.getElementById('painting').getAttribute('src'));
st = await page.evaluate(() => ({
  choicesEnabled: [...document.querySelectorAll('.choice')].every(b => !b.disabled),
}));
check('loaded-unlocks', st.choicesEnabled && !!firstSrc, firstSrc + ' ' + JSON.stringify(st));
await page.screenshot({ path: '/tmp/foggy-verify/2-loaded.png' });
// 猜一題 -> 下一幅：換關瞬間不准顯示上一關
await page.click('.choice');
await page.waitForTimeout(200);
await page.click('#nextBtn');
await page.waitForTimeout(250);
st = await page.evaluate(() => ({
  loading: document.getElementById('frame').classList.contains('loading'),
  src: document.getElementById('painting').getAttribute('src'),
  round: document.getElementById('round').textContent,
}));
check('next-round-no-previous-image', st.src !== firstSrc && (st.loading || !st.src || st.src),
  'first=' + firstSrc + ' now=' + JSON.stringify(st));
check('next-round-placeholder-or-new', st.loading ? !st.src : st.src !== firstSrc, JSON.stringify(st));
await page.screenshot({ path: '/tmp/foggy-verify/3-next-loading.png' });
await page.waitForFunction(() =>
  !document.getElementById('frame').classList.contains('loading') &&
  document.getElementById('painting').naturalWidth > 0, null, { timeout: 8000 });
const secondSrc = await page.evaluate(() => document.getElementById('painting').getAttribute('src'));
check('second-image-differs', secondSrc !== firstSrc, firstSrc + ' -> ' + secondSrc);
check('pageerror-0', errors.length === 0, errors.join(';'));
console.log('elapsed-to-second-loaded-ms', Date.now() - t0);
await browser.close();
process.exit(fails ? 1 : 0);
