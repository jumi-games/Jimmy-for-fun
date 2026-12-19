// 霧眼森林：CSP 存在、geometry 預壓、390px 真玩會動、無外部請求
import { readFile, stat } from 'node:fs/promises';
import http from 'node:http'; import path from 'node:path';
import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
let fails = 0; const check = (n, ok, d = '') => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + n + ' ' + d); if (!ok) fails++; };
const html = await readFile(path.join(root, 'games/fog-forest/index.html'), 'utf8');
const headers = await readFile(path.join(root, '_headers'), 'utf8');
check('csp-meta', html.includes('Content-Security-Policy') && html.includes("default-src 'self'"));
check('csp-header', headers.includes('/games/fog-forest/*') && headers.includes('Content-Security-Policy'));
check('gzip-parts-header', headers.includes('geometry.part*.gz'));
const g1 = await stat(path.join(root, 'games/fog-forest/world/geometry.part1.gz'));
const g2 = await stat(path.join(root, 'games/fog-forest/world/geometry.part2.gz'));
check('geometry-compressed-split', g1.size < 5_000_000 && g2.size < 5_000_000 && g1.size + g2.size < 8_000_000,
  (g1.size + g2.size) + ' bytes in 2 parts (raw 15124140)');
check('no-tool-label-in-game', !/visionpcg/i.test(html));
// 焗米真 3D 模型閘門（2026-12-19 使用者判 billboard 貼圖敷衍）：不准 Sprite 貼圖交差
const gameSrc = await readFile(path.join(root, 'games/fog-forest/game.js'), 'utf8');
const modelSrc = await readFile(path.join(root, 'games/fog-forest/jumi3d.js'), 'utf8');
check('cat-not-sprite', !/THREE\.Sprite|jumi-jump/.test(gameSrc) && gameSrc.includes('createJumi3D'));
check('cat-model-parts', ['eye-fog','ear-inner','whisker','tail-','paw-bean','can-pile'].every(k => modelSrc.includes(k)));
let chromium;
for (const p of ['playwright', '/home/hatch/workspace/jumi-games-test/node_modules/playwright']) {
  try { ({ chromium } = require(p)); break; } catch {}
}
if (!chromium) { console.log('SKIP browser'); process.exit(fails ? 1 : 0); }
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.txt': 'text/plain' };
const server = http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const d = await readFile(path.join(root, p));
    const h = { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' };
    res.writeHead(200, h); res.end(d);
  } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/games/fog-forest/`;
const exe = process.env.CHROME || '/home/hatch/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
const page = await browser.newPage({ bypassCSP: true, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const errs = [], external = [];
page.on('pageerror', e => errs.push(String(e)));
page.on('request', r => { if (!r.url().startsWith('http://127.0.0.1')) external.push(r.url()); });
await page.goto(base, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => window.__fogForest && !document.getElementById('startBtn').disabled, null, { timeout: 120000 });
check('world-loaded', true);
const catInfo = await page.evaluate(() => window.__fogForest.catInfo());
check('cat-3d-meshes', catInfo.meshes >= 60 && catInfo.verts > 15000 && !catInfo.names.includes('SPRITE!'),
  `meshes=${catInfo.meshes} verts=${catInfo.verts}`);
check('cat-eyes-both-cloudy-unequal', catInfo.eyeCloud.left > 0.8 && catInfo.eyeCloud.right > 0.15 && catInfo.eyeCloud.right < catInfo.eyeCloud.left,
  JSON.stringify(catInfo.eyeCloud));
await page.screenshot({ path: '/tmp/fog-forest-start.png', timeout: 90000 }).catch(()=>{});
await page.click('#startBtn');
const s0 = await page.evaluate(() => window.__fogForest.state());
await page.keyboard.down('ArrowUp');
await page.waitForFunction(s => Math.hypot(window.__fogForest.state().x - s.x, window.__fogForest.state().z - s.z) > 9, s0, { timeout: 60000 }).catch(() => {});
const catAfter = await page.evaluate(() => window.__fogForest.catInfo());
await page.keyboard.up('ArrowUp');
const s1 = await page.evaluate(() => window.__fogForest.state());
check('player-moves', Math.hypot(s1.x - s0.x, s1.z - s0.z) > 9, JSON.stringify(s1));
check('fog-rises-away', s1.fog > 0, 'fog=' + s1.fog.toFixed(2));
check('cat-gait-animates', catAfter.gait > 0 && catAfter.maxLegSwing > 0.2,
  'gait=' + catAfter.gait.toFixed(2) + ' maxLegSwing=' + catAfter.maxLegSwing + ' legs=' + catAfter.legAngles.join(','));
await page.screenshot({ path: '/tmp/fog-forest-play.png', timeout: 90000 }).catch(()=>{});
check('no-external-requests', external.length === 0, external.slice(0, 3).join(','));
check('pageerror-0', errs.length === 0, errs.slice(0, 2).join(' | '));
await browser.close(); server.close();
console.log(fails ? `FAILURES ${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
