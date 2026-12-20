// 焗米模型閘門（2026-12-20 使用者判引擎貓正面側面都噁心，令換參考 sprite、四款退役引擎貓）。
// 四款 pixelcore 遊戲（pixel-lamp-can/night-market/fridge-door/fishing）的焗米必須是
// 使用者參考圖裁切的 sprite（jumi.js 內 RLE 資料），不准再用 createQuadruped 畫焗米。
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
  check(`jumi-sprite:${game}:source`, /reference-sheet/.test(jumi) && /jumi-ref-front\.png/.test(jumi));
  // sprite 資料可解碼：rows 數 = h、每列 run 總長 = w、palette 含霧眼藍
  const m = jumi.match(/const SPRITES = (\{.*\});/);
  let ok = false, detail = 'no SPRITES';
  if (m) {
    try {
      const sp = JSON.parse(m[1]);
      const CS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~';
      ok = ['side', 'front'].every((k) => sp[k].rows.length === sp[k].h &&
        sp[k].rows.every((row) => { let n = 0; for (let i = 0; i < row.length; i += 2) n += CS.indexOf(row[i]) + 1; return n === sp[k].w; }));
      detail = `side=${sp.side.w}x${sp.side.h} front=${sp.front.w}x${sp.front.h}`;
    } catch (e) { detail = String(e); }
  }
  check(`jumi-sprite:${game}:decode`, ok, detail);
  check(`jumi-sprite:${game}:fog-eye-palette`, /0x8fb4c8/.test(jumi), 'palette 要有霧眼藍');
}
console.log(fails ? `FAILURES ${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
