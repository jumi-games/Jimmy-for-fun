// 動作幀救援測試：48 張 jumi-motion 幀必須被 helper 列全且檔案存在，
// 六組動作都要有遊戲真的在用（不是只進素材庫）。
import { existsSync, readFileSync } from 'node:fs';
let pass = 0, fail = 0;
const check = (n, c, x = '') => { c ? pass++ : fail++; console.log(`${c ? 'PASS' : 'FAIL'} ${n} ${c ? '' : x}`); };
const root = new URL('..', import.meta.url).pathname;
const helper = readFileSync(root + 'assets/jumi-motion.js', 'utf8');

const sets = ['peek', 'reach', 'roll', 'stare', 'swat', 'tumble'];
for (const s of sets) {
  const frames = [...helper.matchAll(new RegExp(`jumi-motion-${s}-(\\d)\\.png`, 'g'))].map(m => +m[1]);
  check(`${s} 8 frames listed`, frames.length === 8 && new Set(frames).size === 8, frames.join(','));
  check(`${s} frame files exist`, frames.every(i => existsSync(`${root}assets/sprites/jumi-motion-${s}-${i}.png`)));
}
const wiring = {
  roll: 'games/belly-rub/index.html',
  stare: 'games/dont-wake/index.html',
  reach: 'games/meow-shout/index.html',
  swat: 'games/mouse-hunt/index.html',
  tumble: 'games/cat-stack/index.html',
  peek: 'games/cat-stack/index.html',
};
for (const [set, file] of Object.entries(wiring)) {
  const html = readFileSync(root + file, 'utf8');
  check(`${set} wired in ${file}`, html.includes('jumi-motion.js') && html.includes(`'${set}'`) || html.includes(`"${set}"`));
}
// 本批一起救的 idle sprite：新敵人/新菜/新姿勢/新疊件要在遊戲裡
const rescued = [
  ['games/can-defense/index.html', ['enemy-plasticbag.png', 'enemy-boxtrap.png', 'enemy-thundercloud.png', 'enemy-laserbot.png', 'enemy-tape.png', 'dust-monster.png']],
  ['games/kitchen/index.html', ['dish-soup', 'dish-salad', 'food6-dumpling', 'food7-oden', 'food6-mochi']],
  ['games/box-fit/index.html', ['jumi3-knead.png', 'jumi3-stretch.png', 'jumi6-peekbox.png', 'jumi6-sunbathe.png']],
  ['games/cat-stack/index.html', ['furn3-tunnel.png', 'furn2-cathouse.png', 'jumi6-peekbox.png']],
];
for (const [file, names] of rescued) {
  const html = readFileSync(root + file, 'utf8');
  check(`${file} rescued sprites`, names.every(n => html.includes(n)), names.filter(n => !html.includes(n)).join(','));
}
console.log(fail ? `FAIL ${fail}/${pass + fail}` : `ALL PASS ${pass}/${pass}`);
process.exit(fail ? 1 : 0);
