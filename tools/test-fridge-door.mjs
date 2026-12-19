// 冰箱門關好 pixel 翻修：遊戲畫面不標 skill 名、README 有註明、plan 合法、真玩門會開/關/掉溫/結算講死因
import { readFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
let fails = 0; const check = (n, ok, d = '') => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + n + ' ' + d); if (!ok) fails++; };
const gameHtml = await readFile(path.join(root, 'games/fridge-door/index.html'), 'utf8');
const readme = await readFile(path.join(root, 'games/fridge-door/README.md'), 'utf8');
check('game-no-skill-label', !/pixelcore/i.test(gameHtml));
check('readme-credits-skill', readme.includes('github.com/xikhar/pixelcore'));
const plan = JSON.parse(await readFile(path.join(root, 'games/fridge-door/plan.json'), 'utf8'));
check('plan-cold-lamp', plan.light.lamps.length === 1 && plan.light.lamps[0].color === 0xbfeaff);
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
const base = `http://127.0.0.1:${server.address().port}/games/fridge-door/?q=low`;
const exe = process.env.CHROME || '/home/hatch/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
await page.goto(base, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => window.__fridge && window.__px?.ready, null, { timeout: 90000 });
await page.tap('#startBtn');
await page.evaluate(() => window.__px.step(40));
let st = await page.evaluate(() => window.__fridge.state());
check('playing-closed', st.state === 'play' && st.door === 'closed', JSON.stringify(st));
check('phone-view-fills-width', st.viewFill >= 0.98 && st.viewFill <= 1.02, 'fill=' + st.viewFill);
await page.evaluate(() => window.__px.step(160)); // 預警 -> 開門
st = await page.evaluate(() => window.__fridge.state());
check('door-opens', st.door === 'open' && st.openness > 0.8, JSON.stringify(st));
const tempOpen = st.temp;
await page.evaluate(() => window.__px.step(120)); // 開著 2 秒掉溫
st = await page.evaluate(() => window.__fridge.state());
check('temp-drops-open', st.temp < tempOpen - 1, `temp ${tempOpen} -> ${st.temp}`);
await page.touchscreen.tap(195, 420); // 點畫面關門
await page.evaluate(() => window.__px.step(30));
st = await page.evaluate(() => window.__fridge.state());
check('tap-closes', st.door === 'closed' && st.closes >= 1, JSON.stringify(st));
// 不關門放到凍死：死因要講清楚
await page.evaluate(() => { window.__fridge.start(); window.__px.step(60 * 45); });
st = await page.evaluate(() => window.__fridge.state());
check('froze-end', st.state === 'end' && st.temp <= 11, JSON.stringify(st));
check('death-cause-clear', st.endText.includes('死因') && st.endText.includes('11°C'), st.endText.slice(0, 60));
check('pageerror0', errs.length === 0, errs.join(';'));
await page.screenshot({ path: '/tmp/fridge-door-390.png', timeout: 90000 });
await browser.close(); server.close();
console.log(fails ? 'FAILURES ' + fails : 'ALL PASS');
process.exit(fails ? 1 : 0);
