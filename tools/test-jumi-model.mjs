// 焗米模型閘門（2026-12-19 使用者判「焗米模型很失敗」後立）：
// 掃 games/*/main.js 裡 name:'jumi' 的 createQuadruped，比例不合就 FAIL 並點名遊戲。
// 正確 preset 見 pixelcore skill references/characters.md §0.4 焗米一節。
// v6（2026-12-20 使用者判 v5「側面超級噁心、正面也噁心」）：引擎只當骨架/pose，整隻貓在
// add() 手繪覆蓋。骨架比例只決定 grid 與藏身：girth 0.32–0.42、legs 0.38–0.46、
// headSize 0.17–0.21、snout 0（引擎鼻子黑點）、tailLen 0（自己的尾巴）、ears none。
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
    check(`jumi-model:${game}:girth-0.32-0.42`, girth !== null && girth >= 0.32 && girth <= 0.42, `girth=${girth} (骨架身深/L，v6=0.36)`);
    check(`jumi-model:${game}:legs-0.38-0.46`, legs !== null && legs >= 0.38 && legs <= 0.46, `legs=${legs}`);
    check(`jumi-model:${game}:tailW<=0.055`, tailW !== null && tailW <= 0.055, `tailW=${tailW} (半徑/L，>0.055 香腸尾)`);
    check(`jumi-model:${game}:snout-0`, snout === 0, `snout=${snout} (引擎鼻子黑點)`);
    const tailLen = num(block, 'tailLen');
    check(`jumi-model:${game}:tailLen-0`, tailLen === 0, `tailLen=${tailLen} (自己的尾巴)`);
    check(`jumi-model:${game}:ears-none`, ears === 'none', `ears=${ears} (長耳=兔子/羊駝，三角耳走 catParts)`);
  }
}
check('jumi-model:found', checked > 0, `checked=${checked} games with name:'jumi' quadruped`);
console.log(fails ? `FAILURES ${fails}` : 'ALL PASS');
process.exit(fails ? 1 : 0);
