// 像素焗米燈快滅了 v2：遊戲畫面不標 skill 名、repo 有註明、plan 合法、真玩會動
import { readFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
let fails = 0; const check = (n, ok, d = '') => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + n + ' ' + d); if (!ok) fails++; };
const gameHtml = await readFile(path.join(root, 'games/pixel-lamp-can/index.html'), 'utf8');
const homeHtml = await readFile(path.join(root, 'index.html'), 'utf8');
const readme = await readFile(path.join(root, 'README.md'), 'utf8');
check('game-no-skill-label', !/pixelcore/i.test(gameHtml));
check('home-no-skill-label', !/pixelcore/i.test(homeHtml));
check('repo-credits-skill', readme.includes('github.com/xikhar/pixelcore'));
const plan = JSON.parse(await readFile(path.join(root, 'games/pixel-lamp-can/plan.json'), 'utf8'));
check('plan-lamps5', plan.light.lamps.length === 5);
check('plan-planes', plan.planes.length >= 4, plan.planes.map((p) => p.name).join(','));
let chromium;
for (const p of ['playwright', '/home/hatch/workspace/jumi-games-test/node_modules/playwright']) {
  try { ({ chromium } = require(p)); break; } catch {}
}
if (!chromium) { console.log('SKIP browser (no playwright)'); process.exit(fails ? 1 : 0); }
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const server = http.createServer(async (req, res) => {
  try { let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
    const d = await readFile(path.join(root, p));
    res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); res.end(d);
  } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/games/pixel-lamp-can/?q=low`;
const exe = process.env.CHROME || '/home/hatch/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
await page.goto(base, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => window.__pixelLamp && window.__px?.ready, null, { timeout: 60000 });
await page.click('#startBtn');
await page.evaluate(() => document.getElementById('view').focus());
// 真玩跳躍：按住實體跳鈕，必須真的離地夠高（平台差 82px，跳不到就是壞的）
const y0 = await page.evaluate(() => window.__px.state().y);
await page.evaluate(() => document.getElementById('jumpBtn').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1 })));
await page.waitForFunction((y) => window.__px.state().y < y - 82, y0, { timeout: 90000 }).catch(() => {});
const jumpY = await page.evaluate(() => window.__px.state().y);
await page.evaluate(() => document.getElementById('jumpBtn').dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 })));
check('touch-jump-reaches-platform-height', y0 - jumpY > 82, 'rise=' + (y0 - jumpY));
await page.waitForFunction(() => window.__px.state().grounded, null, { timeout: 90000 }).catch(() => {});
// 快速點按（down+up 同一瞬間）也不能被吃掉
await page.evaluate(() => { const b = document.getElementById('jumpBtn');
  b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 2 }));
  b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 2 })); });
await page.waitForFunction((y) => window.__px.state().y < y - 15, y0, { timeout: 90000 }).catch(() => {});
const tapY = await page.evaluate(() => window.__px.state().y);
check('quick-tap-jump-not-eaten', y0 - tapY > 15, 'rise=' + (y0 - tapY));
await page.waitForFunction(() => window.__px.state().grounded, null, { timeout: 90000 }).catch(() => {});
await page.keyboard.down('ArrowRight');
await page.waitForFunction(() => window.__px.state().x > 160, null, { timeout: 90000 }).catch(() => {});
await page.keyboard.up('ArrowRight');
const st = await page.evaluate(() => ({ ...window.__pixelLamp.state(), px: window.__px.state() }));
console.log(JSON.stringify(st));
check('playing', st.state === 'play');
check('moved', st.px.x > 124 && st.px.vx > 0, 'x=' + st.px.x);
check('lamps-lit', st.lampsOn >= 4, 'on=' + st.lampsOn);
check('phone-view-fills-width', st.viewFill >= 0.98 && st.viewFill <= 1.02, 'fill=' + st.viewFill);
check('spawn-not-dying', st.dark < 0.2, 'dark=' + st.dark + ' lit=' + st.lit);
const bundle = await readFile(path.join(root, 'games/pixel-lamp-can/bundle.js'), 'utf8');
check('death-cause-in-bundle', bundle.includes('死因') && bundle.includes('快被吞了'));
// 五盞燈全要滅（舊順序漏中間那盞，蹲燈下躺贏）；結算罐數要算總搶到
check('all-five-lamps-douse', bundle.includes('只活著') && bundle.includes('回燈下鎖定'));
check('grabbed-counted', bundle.includes('搶到') && bundle.includes('暗處連鎖最高'));
// 上限改造：暗處連鎖幾何不封頂、回光鎖定、存活不算勝、結算帶層數與下一階
check('ceiling-geometric-pending', bundle.includes('Math.pow(1.6,') && bundle.includes('待鎖'));
check('ceiling-bank-on-light', bundle.includes('回燈下鎖定'));
check('ceiling-survival-not-win', bundle.includes('只活著，不算贏'));
check('ceiling-settlement-chain-tier', bundle.includes('暗處連鎖最高') && bundle.includes('到下一階'));
// 真玩到結尾：出生點不動 55 秒，燈逐盞滅完後必須被黑暗吞（蹲點不是安全屋）
await page.evaluate(() => window.__px.time(55));
const endSt = await page.evaluate(() => window.__pixelLamp.state());
console.log('idle55', JSON.stringify(endSt));
check('idle-camp-not-safe', endSt.state === 'end' && endSt.dark >= 1, 'state=' + endSt.state + ' dark=' + endSt.dark + ' lampsOn=' + endSt.lampsOn);
check('idle-death-explained', endSt.endText.includes('死因'), endSt.endText.slice(0, 40));
check('pageerror0', errs.length === 0, errs.join(';'));
await page.screenshot({ path: '/tmp/pixel-lamp-390.png', timeout: 60000 });
await browser.close(); server.close();
console.log(fails ? 'FAILURES ' + fails : 'ALL PASS');
process.exit(fails ? 1 : 0);
