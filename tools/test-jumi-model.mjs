// 焗米模型閘門（2026-12-20 使用者判引擎貓正面側面都噁心，令換參考 sprite、四款退役引擎貓）。
// 四款 pixelcore 遊戲（pixel-lamp-can/night-market/fridge-door/fishing）的焗米必須是
// 多動作 sprite（jumi.js 內 RLE 資料，12 動作），不准再用 createQuadruped 畫焗米。
// 影子貓等敵人不在此閘門內。
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const GAMES = ['pixel-lamp-can', 'night-market', 'fridge-door', 'fishing'];
let fails = 0;
const check = (n, ok, d = '') => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + n + (d ? ' ' + d : '')); if (!ok) fails++; };

for (const game of GAMES) {
  const main = await readFile(path.join(root, 'games', game, 'main.js'), 'utf8');
  const jumi = await readFile(path.join(root, 'games', game, 'jumi.js'), 'utf8');
  check(`jumi-sprite:${game}:no-engine-cat`, !/createQuadruped\s*\(/.test(jumi), 'jumi.js 不准有 createQuadruped');
  check(`jumi-sprite:${game}:makeJumi`, /export function makeJumi/.test(jumi) && /makeJumi\(/.test(main));
  check(`jumi-sprite:${game}:source`, /reference-sheet/.test(jumi) && /jumi-actions-sheet\.png/.test(jumi));
  // sprite 資料可解碼：rows 數 = h、每列 run 總長 = w、palette 含霧眼藍
  const m = jumi.match(/const SPRITES = (\{.*\});/);
  let ok = false, detail = 'no SPRITES';
  if (m) {
    try {
      const sp = JSON.parse(m[1]);
      const CS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~';
      const ACT = ['walk1','walk2','walk3','walk4','crouch','jump','fall','land','sit','lie','swipe','dance'];
      ok = ACT.every((k) => sp[k] && sp[k].rows.length === sp[k].h &&
        sp[k].rows.every((row) => { let n = 0; for (let i = 0; i < row.length; i += 2) n += CS.indexOf(row[i]) + 1; return n === sp[k].w; }));
      detail = `walk=${sp.walk1.w}x${sp.walk1.h} sit=${sp.sit.w}x${sp.sit.h} actions=12`;
    } catch (e) { detail = String(e); }
  }
  check(`jumi-sprite:${game}:decode`, ok, detail);
  const pal = [...jumi.matchAll(/0x([0-9a-f]{6})/g)].map((m) => parseInt(m[1], 16));
  const fog = pal.some((c) => { const r = c >> 16, g = (c >> 8) & 255, b = c & 255; return b >= g && g > r + 15 && b > 150; });
  check(`jumi-sprite:${game}:fog-eye-palette`, fog, 'palette 要有霧眼藍灰');
}
console.log(fails ? `FAILURES ${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
