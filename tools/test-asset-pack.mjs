// 公開素材包測試：node tools/test-asset-pack.mjs
import { existsSync, readFileSync } from 'node:fs';
import { ASSETS, ASSET_LICENSES } from '../functions/_lib/asset-pack.js';
import { onRequestGet } from '../functions/api/v1/assets.js';
import { scanHtml, validateUgcSubmission } from '../functions/_lib/ugc.js';

let pass = 0, fail = 0;
const check = (n, c, x = '') => { c ? pass++ : fail++; console.log(`${c ? 'PASS' : 'FAIL'} ${n} ${c ? '' : x}`); };
const req = p => new Request(`http://x${p}`, { headers: { 'cf-connecting-ip': '10.9.0.1' } });

check('catalog non-empty unique ids', ASSETS.length >= 30 && new Set(ASSETS.map(a => a.id)).size === ASSETS.length);
check('all asset files exist', ASSETS.every(a => existsSync(new URL(`../${a.path}`, import.meta.url))));
check('no real photo/recording/lyria in pack',
  ASSETS.every(a => !/jumi-(sit|stand|photo|play|toy)|meow-\d|purr-|human-call|lyria-/.test(a.path)));
check('jumi sprites limited license', ASSETS.filter(a => a.category === 'jumi').every(a => a.license === 'jumi-limited'));
check('non-jumi cc-by', ASSETS.filter(a => a.category !== 'jumi').every(a => a.license === 'cc-by-4.0'));
check('licenses documented', Object.keys(ASSET_LICENSES).length === 2);

let res = await onRequestGet({ request: req('/api/v1/assets'), env: {} });
let body = await res.json();
check('API manifest', res.status === 200 && body.total === ASSETS.length && body.download_zip.endsWith('.zip'));
res = await onRequestGet({ request: req('/api/v1/assets?category=jumi'), env: {} });
body = await res.json();
check('API category filter', body.total === 8 && body.assets.every(a => a.category === 'jumi'));
res = await onRequestGet({ request: req('/api/v1/assets?q=vacuum'), env: {} });
check('API search', (await res.json()).assets.some(a => a.id === 'enemy-vacuum'));
res = await onRequestGet({ request: req('/api/v1/assets?category=../etc'), env: {} });
check('API bad category 400', res.status === 400);

const official = '<html><body><img src="https://jumi-games.pages.dev/assets/sprites/jumi2-beg.webp">' +
  '<script>fetch("/x")</script>' + 'x'.repeat(220) + '</body></html>';
check('official asset not external_ref', !scanHtml(official).includes('external_ref'));
check('official asset + fetch still submittable',
  validateUgcSubmission({ title: 't', author: 'a', source: 'other', rights_declared: true, html: official }).ok);
const evil = official.replace('jumi-games.pages.dev/assets', 'evil.example/assets');
check('non-official external still flagged', scanHtml(evil).includes('external_ref'));

const csp = readFileSync(new URL('../functions/api/ugc/game.js', import.meta.url), 'utf8');
check('CSP allowlists official assets only',
  csp.includes("img-src data: blob: https://jumi-games.pages.dev/assets/") &&
  csp.includes("connect-src 'none'"));
check('zip + manifest + starter exist',
  ['asset-pack/jumi-starter-pack.zip', 'asset-pack/manifest.json', 'asset-pack/starter.html', 'asset-pack/index.html']
    .every(p => existsSync(new URL(`../${p}`, import.meta.url))));

console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
