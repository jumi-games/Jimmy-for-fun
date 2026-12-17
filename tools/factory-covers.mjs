// 玩家工廠封面產生器（2026-12-17 首席令：審稿通過要幫投稿作品加封面）
//
// 流程寫死（審稿巡邏每批照做，不可跳步）：
//   1. 投稿 approve 上架後，跑 `node tools/factory-covers.mjs`
//   2. 本腳本抓 approved 清單，對缺封面的作品實機截圖（800x500，
//      點開始鈕進遊戲畫面再拍，不拍空白/說明牆），存 factory/covers/<id>.webp
//   3. 截圖親眼看過（不空白、不破圖、是該遊戲畫面）才 commit + push
//   4. 首頁/工廠頁自動用 factory/covers/<id>.webp 當封面；沒封面前退回貓圖，
//      所以封面晚到不擋上架，但巡邏結束前必須補齊，不准長期缺封面。
//   作品改版（version 變）或封面與實際畫面不符：`--force <id>` 重拍。
//
// 用法：node tools/factory-covers.mjs [--force <id>] [--base https://jumi-games.pages.dev]
import { createRequire } from 'node:module';
import http from 'node:http';
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const require = createRequire(import.meta.url);
let chromium;
for (const p of ['playwright', '/home/hatch/workspace/jumi-games-test/node_modules/playwright']) {
  try { ({ chromium } = require(p)); break; } catch {}
}
if (!chromium) { console.error('FAIL playwright not found'); process.exit(1); }

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const forceId = args.includes('--force') ? args[args.indexOf('--force') + 1] : null;
const base = (args.includes('--base') ? args[args.indexOf('--base') + 1] : 'https://jumi-games.pages.dev').replace(/\/$/, '');
const SELF_TEST = new Set(['pipeline-test', 'jumi-skill-test']);
const outDir = path.join(root, 'factory', 'covers');
await mkdir(outDir, { recursive: true });

const list = await (await fetch(base + '/api/ugc/list?limit=50')).json();
const games = (list.games || []).filter(g => g && g.id && !SELF_TEST.has(g.author));
if (!games.length) { console.log('no approved external games'); process.exit(0); }

// 本地 server 供官方素材；遊戲 html 從線上抓，素材 URL 攔截改供 repo 內檔案
// （VM 連外 tunnel 不穩，官方素材在 repo 都有，畫面與線上一致）。
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
const server = http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const d = await readFile(path.join(root, p));
    res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
    res.end(d);
  } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const local = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
let made = 0, skipped = 0, failed = 0;
const manifestPath = path.join(outDir, 'manifest.json');
let manifest = {};
try { manifest = JSON.parse(await readFile(manifestPath, 'utf8')); } catch {}

for (const g of games) {
  const out = path.join(outDir, g.id + '.webp');
  const exists = await access(out).then(() => true, () => false);
  if (exists && forceId !== g.id && forceId !== 'all') { skipped++; continue; }
  try {
    const html = await (await fetch(`${base}/api/ugc/game?id=${encodeURIComponent(g.id)}`)).text();
    if (!html || html.length < 200) throw new Error('game html too short');
    const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
    await page.route('**://jumi-games.pages.dev/**', async r => {
      const u = new URL(r.request().url());
      try {
        const d = await readFile(path.join(root, decodeURIComponent(u.pathname)));
        await r.fulfill({ contentType: MIME[path.extname(u.pathname)] || 'application/octet-stream', body: d });
      } catch { await r.fulfill({ status: 404, body: 'nf' }); }
    });
    await page.route('**/api/ugc/game**', r => r.fulfill({ contentType: 'text/html', body: html }));
    await page.goto(`${local}/api/ugc/game?id=${g.id}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1600);
    // 進遊戲畫面再拍：找開始類按鈕點下去（找不到就拍首屏，那也是實際畫面）
    const clicked = await page.evaluate(() => {
      const els = [...document.querySelectorAll('button,a,[role=button]')];
      const b = els.find(e => /開始|開吃|開玩|play|start/i.test(e.textContent || '') && e.offsetParent !== null);
      if (b) { b.click(); return (b.textContent || '').trim().slice(0, 20); }
      return '';
    });
    await page.waitForTimeout(clicked ? 1400 : 400);
    const png = await page.screenshot({ type: 'png' });
    await page.close();
    // 轉 webp 640x400 + 空白檢查（像素標準差太低=空白頁，不准當封面）
    const stats = execFileSync('python3', ['-c', `
import sys, io
from PIL import Image, ImageStat
im = Image.open(io.BytesIO(sys.stdin.buffer.read())).convert('RGB')
std = sum(ImageStat.Stat(im).stddev) / 3
im.resize((640, 400)).save(sys.argv[1], 'WEBP', quality=82)
print(f'{std:.1f}')
`, out], { input: png }).toString().trim();
    if (parseFloat(stats) < 8) throw new Error('screenshot looks blank, std=' + stats);
    manifest[g.id] = { title: g.title, author: g.author, version: g.version || 1, cover: g.id + '.webp', shot_at: new Date().toISOString(), start_clicked: clicked || null };
    made++;
    console.log(`COVER ${g.id} ${g.title} by ${g.author} std=${stats} clicked=${clicked || '-'}`);
  } catch (e) {
    failed++;
    console.error(`FAIL ${g.id} ${g.title}: ${e.message}`);
  }
}
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
await browser.close();
server.close();
console.log(`done made=${made} skipped=${skipped} failed=${failed}`);
process.exit(failed ? 1 : 0);
