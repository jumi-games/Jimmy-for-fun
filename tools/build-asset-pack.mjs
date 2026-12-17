// 建公開素材包：manifest.json + jumi-starter-pack.zip（node tools/build-asset-pack.mjs）
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ASSETS, assetPackManifest } from '../functions/_lib/asset-pack.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'asset-pack');
const stage = join(out, '.stage');
for (const a of ASSETS) {
  if (!existsSync(join(root, a.path))) throw new Error(`missing asset file: ${a.path}`);
}
writeFileSync(join(out, 'manifest.json'), JSON.stringify(assetPackManifest(), null, 2) + '\n');
rmSync(stage, { recursive: true, force: true });
mkdirSync(join(stage, 'jumi-starter-pack'), { recursive: true });
for (const a of ASSETS) {
  const dest = join(stage, 'jumi-starter-pack', a.path);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(root, a.path), dest);
}
copyFileSync(join(out, 'manifest.json'), join(stage, 'jumi-starter-pack', 'manifest.json'));
copyFileSync(join(out, 'starter.html'), join(stage, 'jumi-starter-pack', 'starter.html'));
writeFileSync(join(stage, 'jumi-starter-pack', 'LICENSE.md'), `# 焗米公開素材包授權

焗米角色 sprite（category=jumi）：焗米角色限定授權——免費遊戲/粉絲創作可用
（含投稿玩家工廠與分享戰報）；須標示「焗米 Jumi · 焗米遊戲公司」；
不可單獨販售素材、做周邊商品、冒充官方或暗示背書；不可把眼睛修好/對稱化。
商業遊戲或商品請先取得書面許可。

其餘素材（道具/敵人/背景/UI/程序合成音樂/合成喵）：CC BY 4.0
https://creativecommons.org/licenses/by/4.0/ 標示「焗米遊戲公司 Jumi Games」。

真焗米照片、真貓錄音、Lyria 音樂不在包內。合成喵不是真錄音。
`);
writeFileSync(join(stage, 'jumi-starter-pack', 'README.md'), `# 焗米 starter pack

${ASSETS.length} 件官方素材。直接用 manifest.json 裡的 url hotlink，
或把檔案嵌進你的單檔 HTML。starter.html 是可玩範本。
做完分享回 https://jumi-games.pages.dev/submit/ 上架玩家工廠。
標示：焗米 Jumi · 焗米遊戲公司 https://jumi-games.pages.dev/asset-pack/
`);
rmSync(join(out, 'jumi-starter-pack.zip'), { force: true });
execFileSync('zip', ['-qr', join(out, 'jumi-starter-pack.zip'), 'jumi-starter-pack'], { cwd: stage });
rmSync(stage, { recursive: true, force: true });
console.log(`asset pack built: ${ASSETS.length} assets`);
