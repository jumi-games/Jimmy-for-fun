// 蹭人逼迫器行為回歸測試（2026-12-17 三修，睜睜QA）
// 首席抓包兩 bug 的防再犯：
//  1. 引誘時貓還遮報告卻能打字 -> 遮擋必須量實際重疊面積
//  2. fullscreen button 歪掉 -> 遊戲 button padding 漏進 #jumi-fs
// 跑法：node tools/test-rub-blocker.mjs（playwright 從
// ~/workspace/jumi-games-test/node_modules 或 PLAYWRIGHT_PATH 載入）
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
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
await page.goto(url);
await page.waitForTimeout(600);

// Bug2: fullscreen button must be a true 48x48 circle, no leaked padding/shadow
const fs = await page.evaluate(() => {
  const el = document.getElementById('jumi-fs');
  const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
  return { w: r.width, h: r.height, padding: cs.padding, shadow: cs.boxShadow };
});
check('fs-circle', fs.w === 48 && fs.h === 48, JSON.stringify(fs));
check('fs-no-leak', fs.padding === '0px' && fs.shadow === 'none', JSON.stringify(fs));

await page.click('#startBtn');
await page.waitForTimeout(500);

// Cat on report: covered, progress must not grow
const s1 = await page.evaluate(() => window.__jumiRub.state());
await page.waitForTimeout(1500);
const s2 = await page.evaluate(() => window.__jumiRub.state());
check('covered-on-doc', s1.overlap > 0.10 && s1.covered,
  'overlap=' + s1.overlap.toFixed(3));
check('no-typing-while-covered', s2.progress - s1.progress < 0.01,
  'progress ' + s1.progress.toFixed(2) + '->' + s2.progress.toFixed(2));

// Lure (retry past the pretend-not-hearing chance): cat crouches in a
// corner, overlap must drop under threshold and typing resume
let lured = false;
for (let i = 0; i < 10 && !lured; i++) {
  await page.evaluate(() => window.__jumiRub.lure(60, 140, 0));
  await page.waitForTimeout(400);
  lured = await page.evaluate(() =>
    window.__jumiRub.state().lureUntil > performance.now());
  if (!lured) await page.waitForTimeout(3200);
}
check('lure-accepted', lured, '');
await page.waitForTimeout(2600);
const s3 = await page.evaluate(() => {
  const cat = document.getElementById('cat').getBoundingClientRect();
  const doc = document.getElementById('doc').getBoundingClientRect();
  const ox = Math.max(0, Math.min(cat.right, doc.right) - Math.max(cat.left, doc.left));
  const oy = Math.max(0, Math.min(cat.bottom, doc.bottom) - Math.max(cat.top, doc.top));
  return { domOverlap: ox * oy / (doc.width * doc.height),
           state: window.__jumiRub.state() };
});
check('lured-overlap-small', s3.domOverlap <= 0.10,
  'domOverlap=' + s3.domOverlap.toFixed(3) +
  ' hookOverlap=' + s3.state.overlap.toFixed(3));
check('hook-matches-dom', Math.abs(s3.domOverlap - s3.state.overlap) < 0.03,
  'diff=' + Math.abs(s3.domOverlap - s3.state.overlap).toFixed(3));
const p1 = s3.state.progress;
await page.waitForTimeout(1500);
const p2 = await page.evaluate(() => window.__jumiRub.state().progress);
check('typing-resumes-when-clear', p2 - p1 > 2,
  'progress ' + p1.toFixed(2) + '->' + p2.toFixed(2));
check('pageerror-0', errors.length === 0, errors.join(';'));
await browser.close();
console.log(fails ? `RESULT FAIL ${fails}` : 'RESULT PASS');
process.exit(fails ? 1 : 0);
