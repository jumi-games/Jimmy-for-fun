// 素材存庫測試：node tools/test-asset-vault.mjs
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

let pass = 0, fail = 0;
const check = (n, c, x = '') => { c ? pass++ : fail++; console.log(`${c ? 'PASS' : 'FAIL'} ${n} ${c ? '' : x}`); };
const root = new URL('..', import.meta.url).pathname;

execFileSync('python3', ['tools/asset_vault.py', 'scan'], { cwd: root, stdio: 'pipe' });
const c = JSON.parse(readFileSync(root + 'assets/vault/catalog.json', 'utf8'));

check('catalog total matches items', c.total === c.items.length && c.total > 300, String(c.total));
check('unique ids', new Set(c.items.map(i => i.id)).size === c.total);
check('all files exist', c.items.every(i => existsSync(root + i.id)));
check('every item has license+tags+hash', c.items.every(i => i.license && i.tags.length && i.sha256_16.length === 16));
check('used+idle=total', c.used + c.idle === c.total);
check('categories cover reuse kinds', ['jumi', 'enemy', 'background', 'texture', 'music', 'meow', 'prop'].every(k => c.categories[k] > 0));
check('world plans catalogued', (c.categories['world-plan'] || 0) >= 1);
check('zh tags present', c.items.some(i => i.tags.includes('夜市')) && c.items.some(i => i.tags.includes('罐頭')));

const sug = execFileSync('python3', ['tools/asset_vault.py', 'suggest', '--brief', '夜市 敵人 罐頭', '--limit', '8'],
  { cwd: root, encoding: 'utf8' });
check('suggest hits', /命中 [1-9]/.test(sug), sug);
check('suggest excludes covers', !sug.includes('assets/covers/'), sug);

let dupCode = 0, dupOut = '';
try {
  dupOut = execFileSync('python3', ['tools/asset_vault.py', 'import', 'assets/sprites/can.webp'],
    { cwd: root, encoding: 'utf8' });
} catch (e) { dupCode = e.status; dupOut = String(e.stdout || ''); }
check('import duplicate refused (no second copy)', dupCode === 2 && dupOut.includes('DUPLICATE'), dupOut);

const page = readFileSync(root + 'asset-vault/index.html', 'utf8');
check('vault page loads catalog + mobile layer', page.includes('assets/vault/catalog.json') && page.includes('assets/mobile.js'));

console.log(fail ? `FAIL ${fail}/${pass + fail}` : `ALL PASS ${pass}/${pass}`);
process.exit(fail ? 1 : 0);
