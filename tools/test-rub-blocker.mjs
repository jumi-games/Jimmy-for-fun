// 蹭人逼迫器行為回歸測試（2026-12-17 四修簡化，睜睜QA）
// 首席抓包：
//  1. fullscreen button 不是正圓 -> 量測 48x48 + SVG 圖示 + 放大截圖
//  2. 貓跑掉卻沒繼續打字 -> 拖邊/引誘角落/餵罐頭三情境都必須漲進度
//  3. 太複雜手感差 -> 簡化三招，拖曳 1:1 跟手
// 跑法：node tools/test-rub-blocker.mjs
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url);
let chromium;
for (const p of [process.env.PLAYWRIGHT_PATH, 'playwright',
  '/home/hatch/workspace/jumi-games-test/node_modules/playwright']) {
  if (!p) continue;
  try { ({ chromium } = require(p)); break; } catch {}
}
if (!chromium) { console.error('FAIL playwright not found'); process.exit(2); }
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const url = 'file://' + path.join(root, 'games/rub-blocker/index.html');
let fails = 0;
const check = (name, ok, detail) => {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + ' ' + detail);
  if (!ok) fails++;
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
await page.goto(url);
await page.waitForTimeout(600);

// Bug1: fullscreen button true circle, SVG icon, no leaked padding/shadow
const fs = await page.evaluate(() => {
  const el = document.getElementById('jumi-fs');
  const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
  return { w: r.width, h: r.height, x: r.x, y: r.y, padding: cs.padding,
           shadow: cs.boxShadow, radius: cs.borderRadius,
           svg: !!el.querySelector('svg'), glyph: el.textContent.trim() };
});
check('fs-circle', fs.w === 48 && fs.h === 48 && fs.radius === '50%', JSON.stringify(fs));
check('fs-svg-no-glyph', fs.svg && fs.glyph === '', JSON.stringify(fs));
check('fs-no-leak', fs.padding === '0px' && fs.shadow === 'none', JSON.stringify(fs));
// 放大截圖證據：裁按鈕周圍 3 倍
await page.screenshot({ path: '/tmp/rub-fs-zoom.png',
  clip: { x: Math.max(0, fs.x - 16), y: Math.max(0, fs.y - 16), width: 80, height: 80 } });

await page.click('#startBtn');
await page.waitForTimeout(2200); // cat walks in onto the doc
const state = () => page.evaluate(() => window.__jumiRub.state());
let s = await state();
check('covered-on-doc', s.covered, JSON.stringify(s));
let p1 = s.progress;
await page.waitForTimeout(1500);
s = await state();
check('no-typing-while-covered', s.progress - p1 < 0.01,
  'progress ' + p1.toFixed(2) + '->' + s.progress.toFixed(2));

// Bug2a: drag cat to bottom-left edge, release -> typing must resume
const box = await page.evaluate(() => {
  const r = document.getElementById('cat').getBoundingClientRect();
  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
});
await page.mouse.move(box.x, box.y); await page.mouse.down();
await page.mouse.move(36, 820, { steps: 14 });
const during = await state();
check('drag-follows-finger', during.cy > 740 && during.cx < 80,
  'cx=' + during.cx.toFixed(0) + ' cy=' + during.cy.toFixed(0));
await page.mouse.up();
await page.waitForTimeout(400);
s = await state(); p1 = s.progress;
check('dragged-clear', !s.covered, JSON.stringify(s));
await page.waitForTimeout(1800);
s = await state();
check('typing-after-drag', s.progress - p1 > 3,
  'progress ' + p1.toFixed(2) + '->' + s.progress.toFixed(2));

// Bug2b: lure to corner -> cat goes, typing resumes, then he rubs back
await page.waitForTimeout(3500); // let him return onto doc
await page.evaluate(() => window.__jumiRub.lure(40, 120));
await page.waitForTimeout(1600);
s = await state(); p1 = s.progress;
check('lured-clear', !s.covered && s.mode === 'lure', JSON.stringify(s));
await page.waitForTimeout(1800);
s = await state();
check('typing-after-lure', s.progress - p1 > 3,
  'progress ' + p1.toFixed(2) + '->' + s.progress.toFixed(2));
await page.screenshot({ path: '/tmp/rub-lured.png' });

// Bug2c: feed can -> cat runs off, typing resumes
await page.click('#feed');
await page.waitForTimeout(1200);
s = await state(); p1 = s.progress;
check('fed-clear', !s.covered && s.mode === 'away', JSON.stringify(s));
await page.waitForTimeout(1800);
s = await state();
check('typing-after-feed', s.progress - p1 > 3,
  'progress ' + p1.toFixed(2) + '->' + s.progress.toFixed(2));
check('pageerror-0', errors.length === 0, errors.join(';'));
await browser.close();
console.log(fails ? `RESULT FAIL ${fails}` : 'RESULT PASS');
process.exit(fails ? 1 : 0);
