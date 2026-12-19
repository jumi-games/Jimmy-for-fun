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
// 存罐迴圈閘門（2026-12-20：撿一罐回家等 87 秒就贏的退化玩法）：背著全丟、存了才算、可收工
check('bank-loop', gameSrc.includes('bankedScore') && gameSrc.includes('bankBtn') && !/回老樹|找老樹|老樹在/.test(gameSrc));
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
// 穿模閘門（2026-12-20 使用者：一直穿模）：碰撞體存在、撞樹不進幹、爬崖被擋、罐頭可達緩坡
const cols = await page.evaluate(() => window.__fogForest.colliders());
check('colliders-exist', cols.length >= 12, 'n=' + cols.length + ' ' + cols.map(c=>c.name).join(','));
const tree = cols.find(c => c.name.startsWith('trees/'));
const intoTree = await page.evaluate(t => {
  const [x, z] = window.__fogForest.resolveMove(t.x - 4, t.z, 8, 0);
  return Math.hypot(x - t.x, z - t.z);
}, tree);
check('no-clip-into-trunk', intoTree >= tree.r + 0.7, 'dist=' + intoTree.toFixed(2) + ' r=' + tree.r.toFixed(2));
const elder = cols.find(c => c.name.includes('eldertree'));
check('eldertree-collider', !!elder && elder.r >= 2, JSON.stringify(elder));
const cliff = await page.evaluate(() => { // 家(58,76,y~32)往老樹崖下(58,61,y3.3)衝，不准一步穿下崖
  const [x, z] = window.__fogForest.resolveMove(58, 76, 0, -15);
  return { x, z, y: window.__fogForest.groundY(x, z) };
});
check('no-clip-down-cliff', cliff.y > 20, JSON.stringify(cliff));
const canInfo = await page.evaluate(() => window.__fogForest.cans());
check('cans-reachable-gentle', canInfo.every(c => c.reachable && c.slope < 0.9),
  'bad=' + canInfo.filter(c => !c.reachable || c.slope >= 0.9).length + '/' + canInfo.length);
await page.screenshot({ path: '/tmp/fog-forest-start.png', timeout: 90000 }).catch(()=>{});
await page.click('#startBtn');
const s0 = await page.evaluate(() => window.__fogForest.state());
await page.keyboard.down('ArrowUp');
await page.waitForFunction(s => Math.hypot(window.__fogForest.state().x - s.x, window.__fogForest.state().z - s.z) > 7.5, s0, { timeout: 60000 }).catch(() => {});
const catAfter = await page.evaluate(() => window.__fogForest.catInfo());
await page.keyboard.up('ArrowUp');
const s1 = await page.evaluate(() => window.__fogForest.state());
check('player-moves', Math.hypot(s1.x - s0.x, s1.z - s0.z) > 7.5, JSON.stringify(s1));
check('fog-rises-away', s1.fog > 0, 'fog=' + s1.fog.toFixed(2));
check('cat-gait-animates', catAfter.gait > 0 && catAfter.maxLegSwing > 0.2,
  'gait=' + catAfter.gait.toFixed(2) + ' maxLegSwing=' + catAfter.maxLegSwing + ' legs=' + catAfter.legAngles.join(','));
await page.screenshot({ path: '/tmp/fog-forest-play.png', timeout: 90000 }).catch(()=>{});
check('cat-ground-snap', Math.abs(s1.y - s1.ground) < 0.05, `y=${s1.y.toFixed(2)} ground=${s1.ground.toFixed(2)}`);
const cam = await page.evaluate(() => window.__fogForest.camInfo());
check('camera-above-ground', cam.y >= cam.ground + 0.7, JSON.stringify(cam));
// 操作閘門（2026-12-20 使用者：操作很奇怪）：搖桿上=往畫面深處走、右=往畫面右走、鏡頭不自動打轉、右半邊拖轉鏡頭
await page.evaluate(() => window.__fogForest.warp(58, 76));
await page.mouse.move(80, 620); await page.mouse.down(); await page.mouse.move(80, 545, { steps: 6 });
await page.waitForFunction(() => window.__fogForest.state().z > 78.5, null, { timeout: 60000 }).catch(() => {});
await page.mouse.up();
const joyUp = await page.evaluate(() => window.__fogForest.state());
check('joystick-up-goes-away', joyUp.z > 78.5 && Math.abs(joyUp.x - 58) < 2.5, JSON.stringify(joyUp));
await page.evaluate(() => window.__fogForest.warp(58, 76));
await page.mouse.move(80, 620); await page.mouse.down(); await page.mouse.move(155, 620, { steps: 6 });
await page.waitForFunction(() => window.__fogForest.state().x < 55.5, null, { timeout: 60000 }).catch(() => {});
const joyRight = await page.evaluate(() => window.__fogForest.state());
await page.mouse.up();
check('joystick-right-goes-screen-right', joyRight.x < 55.5, JSON.stringify(joyRight));
check('camera-no-auto-spin', Math.abs(joyRight.camHeading) < 0.01 && Math.abs(joyRight.heading + Math.PI / 2) < 0.7,
  `cam=${joyRight.camHeading} heading=${joyRight.heading}`);
await page.mouse.move(310, 420); await page.mouse.down(); await page.mouse.move(380, 420, { steps: 6 }); await page.mouse.up();
const camDrag = await page.evaluate(() => window.__fogForest.state());
check('drag-right-side-rotates-camera', camDrag.camHeading < -0.2, 'cam=' + camDrag.camHeading);
check('no-external-requests', external.length === 0, external.slice(0, 3).join(','));
check('pageerror-0', errs.length === 0, errs.slice(0, 2).join(' | '));
// 真玩存罐：瞬移到最近罐頭撿起 -> 回燈圈存入 -> 收工結算
await page.evaluate(() => { const c = window.__fogForest.cans().sort((a,b)=>Math.hypot(a.x-58,a.z-76)-Math.hypot(b.x-58,b.z-76))[0]; window.__fogForest.warp(c.x, c.z); });
await page.waitForFunction(() => window.__fogForest.state().cans > 0, null, { timeout: 30000 }).catch(() => {});
const carried = await page.evaluate(() => window.__fogForest.state());
check('can-carried', carried.cans > 0 && carried.bankedScore === 0, JSON.stringify(carried));
await page.evaluate(() => window.__fogForest.warp(58, 76));
await page.waitForFunction(() => window.__fogForest.state().bankedScore > 0, null, { timeout: 30000 }).catch(() => {});
const banked = await page.evaluate(() => ({ ...window.__fogForest.state(), btn: document.getElementById('bankBtn').style.display }));
check('can-banked-at-home', banked.bankedScore > 0 && banked.cans === 0 && banked.btn === 'block', JSON.stringify(banked));
await page.click('#bankBtn');
const ended = await page.evaluate(() => ({ state: window.__fogForest.state().state, txt: document.getElementById('endTxt').textContent }));
check('bank-settle-early', ended.state === 'end' && /已存/.test(ended.txt), JSON.stringify(ended));
await browser.close(); server.close();
console.log(fails ? `FAILURES ${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
