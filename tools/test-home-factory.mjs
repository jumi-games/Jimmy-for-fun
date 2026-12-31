// 首頁工廠投稿自動進列表回歸測試（2026-12-17）
// approved 外部投稿 fetch 後插卡、標外部作者、進篩選/搜尋/首屏探索席；
// 自測 pipeline-test 不進；投稿者字串不進 innerHTML（XSS 標題原樣顯示）。
// 跑法：node tools/test-home-factory.mjs [outDir]
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
let chromium;
for (const p of [process.env.PLAYWRIGHT_PATH, 'playwright',
  '/home/hatch/workspace/jumi-games-test/node_modules/playwright']) {
  if (!p) continue;
  try { ({ chromium } = require(p)); break; } catch {}
}
if (!chromium) { console.error('FAIL playwright not found'); process.exit(2); }
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = process.argv[2] || '/tmp/home-factory';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const data = await readFile(path.join(root, p));
    res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end('nf'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const now = Math.floor(Date.now() / 1000);
const fixture = { ok: true, games: [
  { id: 'aaaa1111bbbb', title: '焗米罐頭狂熱', author: '深夜開罐器', author_code: null, source: 'claude-skill', version: 1, created_at: now - 3600 },
  { id: 'cccc2222dddd', title: '喵尾螢光圈', author: '夜貓畫圈研究所', author_code: null, source: 'claude-skill', version: 1, created_at: now - 7200 },
  { id: 'eeee3333ffff', title: '<img src=x onerror=window.__xss=1>', author: '<b>壞人</b>', author_code: null, source: 'web', version: 1, created_at: now - 8000 },
  { id: '9066eb3bb954', title: '管線測試罐頭', author: 'pipeline-test', author_code: null, source: 'other', version: 1, created_at: now - 90000 },
]};
let fails = 0;
const check = (name, ok, detail = '') => {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + ' ' + detail);
  if (!ok) fails++;
};
const browser = await chromium.launch();
for (const vp of [{ name: 'desktop', width: 1280, height: 900 },
                  { name: 'mobile390', width: 390, height: 844, isMobile: true, hasTouch: true }]) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height },
    isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route('**/api/ugc/list**', r => r.fulfill({ contentType: 'application/json', body: JSON.stringify(fixture) }));
  await page.route('**/api/play**', r => r.fulfill({ contentType: 'application/json', body: '{"ok":true}' }));
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('a.card[data-factory="1"]', { timeout: 8000 });
  await page.waitForTimeout(400);
  const info = await page.evaluate(() => {
    const fc = [...document.querySelectorAll('a.card[data-factory="1"]')];
    const all = [...document.querySelectorAll('#grid a.card')];
    return {
      factory: fc.length,
      titles: fc.map(c => c.querySelector('h3').textContent),
      authors: fc.map(c => c.querySelector('.author-line')?.textContent || ''),
      badges: fc.map(c => c.querySelector('.factory-badge')?.textContent || ''),
      hrefs: fc.map(c => c.getAttribute('href')),
      total: all.length,
      gameTotal: all.filter(c => c.dataset.cat === 'game').length,
      count: document.getElementById('count').textContent,
      pipelineInGrid: all.some(c => c.textContent.includes('管線測試罐頭')),
      xss: !!window.__xss,
      xssImg: !!document.querySelector('a.card[data-factory-id="eeee3333ffff"] img[src="x"]'),
      featFactory: [...document.querySelectorAll('#todayCard a.feat-card')]
        .filter(a => a.href.includes('factory/?game=')).length,
      featBadges: [...document.querySelectorAll('#todayCard .feat-badge')].map(b => b.textContent),
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
  check(vp.name + ' factory cards=3 (pipeline excluded)', info.factory === 3 && !info.pipelineInGrid, JSON.stringify(info.titles));
  check(vp.name + ' author marked', info.authors.every(a => a.startsWith('作者：')), JSON.stringify(info.authors));
  check(vp.name + ' badge', info.badges.every(b => b.includes('玩家投稿')), '');
  check(vp.name + ' href to factory game', info.hrefs.every(h => h.startsWith('factory/?game=')), JSON.stringify(info.hrefs));
  check(vp.name + ' xss inert', !info.xss && !info.xssImg, '');
  check(vp.name + ' count includes factory', info.count.endsWith('/ ' + info.gameTotal) && info.gameTotal >= info.factory, info.count + ' gameTotal=' + info.gameTotal + ' total=' + info.total);
  check(vp.name + ' featured explore has factory', info.featFactory >= 1, 'featFactory=' + info.featFactory + ' ' + JSON.stringify(info.featBadges));
  check(vp.name + ' no overflow', info.overflow <= 0, 'overflow=' + info.overflow);
  check(vp.name + ' pageerror 0', errors.length === 0, errors.join(';'));
  // 篩選 chip
  await page.click('button.chip[data-filter="factory"]');
  await page.waitForTimeout(300);
  const filtered = await page.evaluate(() => {
    const vis = [...document.querySelectorAll('#grid a.card')].filter(c => c.style.display !== 'none');
    return { n: vis.length, allFactory: vis.every(c => c.dataset.factory === '1'),
             count: document.getElementById('count').textContent };
  });
  check(vp.name + ' factory filter', filtered.n === 3 && filtered.allFactory, JSON.stringify(filtered));
  await page.screenshot({ path: `${outDir}-${vp.name}-factory-filter.png` });
  // 搜尋作者
  await page.click('button.chip[data-filter="all"]');
  await page.fill('#q', '深夜開罐器');
  await page.waitForTimeout(300);
  const searched = await page.evaluate(() =>
    [...document.querySelectorAll('#grid a.card')].filter(c => c.style.display !== 'none')
      .map(c => c.querySelector('h3').textContent));
  check(vp.name + ' search by author', searched.length === 1 && searched[0] === '焗米罐頭狂熱', JSON.stringify(searched));
  await page.fill('#q', '');
  await page.waitForTimeout(200);
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${outDir}-${vp.name}-top.png` });
  await page.close();
}
await browser.close();
server.close();
console.log(fails ? `FAILURES=${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
