// 焗米模型閘門（2026-12-19 使用者判「焗米模型很失敗」後立）：
// 掃 games/*/main.js 裡 name:'jumi' 的 createQuadruped，比例不合就 FAIL 並點名遊戲。
// 正確 preset 見 pixelcore skill references/characters.md §0.4 焗米一節。
// v5（2026-12-20 使用者判 v4「超怪、哪裡像、側面超慘、正面也慘」+ 參考圖照比例）：
// headSize 是頭半徑/L、girth 是身深直徑/L、tailW 是尾半徑/L——v4 誤讀成大頭球+桶身+香腸尾。
// 正確：headSize 0.17–0.23（頭寬 0.34–0.46L）、girth 0.5–0.65、legs 0.4–0.52、tailW<=0.055、ears none。
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const gamesDir = path.join(root, 'games');
let fails = 0, checked = 0;
const check = (n, ok, d = '') => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + n + (d ? ' ' + d : '')); if (!ok) fails++; };

// 取出每個 createQuadruped({ ... }) 的物件文字（括號配平，跳過字串內容）
function quadrupedBlocks(src) {
  const blocks = [];
  for (const m of src.matchAll(/createQuadruped\s*\(/g)) {
    let i = m.index + m[0].length, depth = 1, quote = null;
    const start = i;
    while (i < src.length && depth > 0) {
      const c = src[i];
      if (quote) { if (c === quote && src[i - 1] !== '\\') quote = null; }
      else if (c === "'" || c === '"' || c === '`') quote = c;
      else if (c === '(' || c === '{' || c === '[') depth++;
      else if (c === ')' || c === '}' || c === ']') depth--;
      i++;
    }
    blocks.push(src.slice(start, i - 1));
  }
  return blocks;
}
const num = (block, key) => { const m = block.match(new RegExp(key + '\\s*:\\s*([0-9]*\\.?[0-9]+)')); return m ? parseFloat(m[1]) : null; };

for (const game of (await readdir(gamesDir)).sort()) {
  let src;
  try { src = await readFile(path.join(gamesDir, game, 'main.js'), 'utf8'); } catch { continue; }
  try { src += await readFile(path.join(gamesDir, game, 'jumi.js'), 'utf8'); } catch {}
  for (const block of quadrupedBlocks(src)) {
    if (!/name\s*:\s*'jumi'/.test(block)) continue; // shadow 等敵人不在此閘門內
    checked++;
    const headSize = num(block, 'headSize'), snout = num(block, 'snout');
    const girth = num(block, 'girth'), legs = num(block, 'legs'), tailW = num(block, 'tailW');
    const ears = block.match(/ears\s*:\s*'([^']*)'/)?.[1] ?? null;
    check(`jumi-model:${game}:headSize-0.17-0.23`, headSize !== null && headSize >= 0.17 && headSize <= 0.23, `headSize=${headSize} (半徑/L，v5=0.2，>0.23 大頭球)`);
    check(`jumi-model:${game}:girth-0.5-0.65`, girth !== null && girth >= 0.5 && girth <= 0.65, `girth=${girth} (身深直徑/L，>0.65 桶身)`);
    check(`jumi-model:${game}:legs-0.4-0.52`, legs !== null && legs >= 0.4 && legs <= 0.52, `legs=${legs}`);
    check(`jumi-model:${game}:tailW<=0.055`, tailW !== null && tailW <= 0.055, `tailW=${tailW} (半徑/L，>0.055 香腸尾)`);
    check(`jumi-model:${game}:snout<=0.3`, snout !== null && snout <= 0.3, `snout=${snout}`);
    check(`jumi-model:${game}:ears-none`, ears === 'none', `ears=${ears} (長耳=兔子/羊駝，三角耳走 catParts)`);
  }
}
check('jumi-model:found', checked > 0, `checked=${checked} games with name:'jumi' quadruped`);
console.log(fails ? `FAILURES ${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
