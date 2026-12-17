// 公開素材包目錄：給別的 AI app / 人類做焗米遊戲時直接拿官方素材。
// 授權分兩層（老闆 2026-12-17 授權決定）：
// - jumi-limited：焗米角色 sprite 限定授權（免費粉絲遊戲可用、要標示、
//   不可單獨販售/周邊/冒充官方、不可修眼睛）。
// - cc-by-4.0：道具/敵人/背景/UI/程序合成音樂/合成喵，標示出處即可商用。
// 真焗米照片、真錄音、Lyria 音樂不在包內（保留權利/授權待確認）。

export const ASSET_PACK_VERSION = '1.0.0';
export const ASSET_SITE = 'https://jumi-games.pages.dev';

export const ASSET_LICENSES = {
  'jumi-limited': {
    id: 'jumi-limited',
    name: '焗米角色限定授權 Jumi Character Limited License',
    url: `${ASSET_SITE}/asset-pack/#license`,
    summary: '免費遊戲/粉絲創作可用（含投稿玩家工廠與分享戰報）；須標示「焗米 Jumi · 焗米遊戲公司」；不可單獨販售素材、做周邊商品、冒充官方或暗示背書；不可把眼睛修好/對稱化、不可穿衣服改版宣稱官方造型。商業遊戲或商品請先取得書面許可。',
    commercial: 'ask-first',
    attribution_required: true,
  },
  'cc-by-4.0': {
    id: 'cc-by-4.0',
    name: 'Creative Commons Attribution 4.0 International',
    url: 'https://creativecommons.org/licenses/by/4.0/',
    summary: '可自由使用、改作、商用；須標示「焗米遊戲公司 Jumi Games」並附授權連結。',
    commercial: true,
    attribution_required: true,
  },
};

// [id, category, path, name, license, tags]
const ROWS = [
  ['jumi-beg', 'jumi', 'assets/sprites/jumi2-beg.webp', '焗米討飯', 'jumi-limited', 'beg hungry 討飯'],
  ['jumi-cheer', 'jumi', 'assets/sprites/jumi2-cheer.webp', '焗米歡呼', 'jumi-limited', 'cheer win 歡呼'],
  ['jumi-eatcan', 'jumi', 'assets/sprites/jumi2-eatcan.webp', '焗米吃罐頭', 'jumi-limited', 'eat can 吃'],
  ['jumi-pounce', 'jumi', 'assets/sprites/jumi2-pounce.webp', '焗米撲', 'jumi-limited', 'pounce jump 撲'],
  ['jumi-dizzy', 'jumi', 'assets/sprites/jumi2-dizzy.webp', '焗米暈', 'jumi-limited', 'dizzy fail 暈'],
  ['jumi-hiss', 'jumi', 'assets/sprites/jumi2-hiss.webp', '焗米哈氣', 'jumi-limited', 'hiss angry 哈氣'],
  ['jumi-belly', 'jumi', 'assets/sprites/jumi2-belly.webp', '焗米翻肚', 'jumi-limited', 'belly rub 翻肚'],
  ['jumi-curl', 'jumi', 'assets/sprites/jumi2-curl.webp', '焗米蜷睡', 'jumi-limited', 'sleep curl 睡'],
  ['can', 'prop', 'assets/sprites/can.webp', '罐頭', 'cc-by-4.0', 'can food 罐頭'],
  ['can-gold', 'prop', 'assets/sprites/can-gold.webp', '金罐頭', 'cc-by-4.0', 'gold can 金'],
  ['bowl', 'prop', 'assets/sprites/bowl.webp', '飯碗', 'cc-by-4.0', 'bowl 碗'],
  ['box', 'prop', 'assets/sprites/box.webp', '紙箱', 'cc-by-4.0', 'box 紙箱'],
  ['fish', 'prop', 'assets/sprites/fish.webp', '魚', 'cc-by-4.0', 'fish 魚'],
  ['heart', 'prop', 'assets/sprites/heart.webp', '愛心', 'cc-by-4.0', 'heart 愛心'],
  ['paw', 'prop', 'assets/sprites/paw.webp', '貓掌', 'cc-by-4.0', 'paw 掌'],
  ['star', 'prop', 'assets/sprites/star.webp', '星星', 'cc-by-4.0', 'star 星'],
  ['yarn', 'prop', 'assets/sprites/yarn-green.webp', '毛線球', 'cc-by-4.0', 'yarn 毛線'],
  ['enemy-vacuum', 'enemy', 'assets/sprites/vacuum.webp', '吸塵器', 'cc-by-4.0', 'vacuum 吸塵器'],
  ['enemy-toaster', 'enemy', 'assets/sprites/enemy-toaster.png', '烤麵包機', 'cc-by-4.0', 'toaster 烤麵包'],
  ['enemy-cucumber', 'enemy', 'assets/sprites/enemy-cucumber.webp', '小黃瓜', 'cc-by-4.0', 'cucumber 小黃瓜'],
  ['enemy-slipper', 'enemy', 'assets/sprites/enemy-slipper.webp', '拖鞋', 'cc-by-4.0', 'slipper 拖鞋'],
  ['enemy-hairdryer', 'enemy', 'assets/sprites/enemy-hairdryer.webp', '吹風機', 'cc-by-4.0', 'hairdryer 吹風機'],
  ['enemy-seagull', 'enemy', 'assets/sprites/seagull.webp', '海鷗', 'cc-by-4.0', 'seagull 海鷗'],
  ['bg-nightmarket', 'background', 'assets/sprites/bg2-nightmarket.webp', '夜市場景', 'cc-by-4.0', 'night market 夜市'],
  ['bg-convenience', 'background', 'assets/sprites/bg2-convenience.webp', '便利商店', 'cc-by-4.0', 'convenience store 超商'],
  ['bg-park', 'background', 'assets/sprites/bg3-park.webp', '公園', 'cc-by-4.0', 'park 公園'],
  ['bg-livingroom', 'background', 'assets/sprites/bg4-livingroom.webp', '客廳', 'cc-by-4.0', 'living room 客廳'],
  ['ui-heart', 'ui', 'assets/sprites/ui2-heart.png', 'UI 愛心', 'cc-by-4.0', 'ui heart'],
  ['ui-star', 'ui', 'assets/sprites/ui2-star.png', 'UI 星星', 'cc-by-4.0', 'ui star'],
  ['ui-paw', 'ui', 'assets/sprites/ui2-paw.png', 'UI 貓掌', 'cc-by-4.0', 'ui paw'],
  ['ui-trophy', 'ui', 'assets/sprites/ui2-trophy.png', 'UI 獎盃', 'cc-by-4.0', 'ui trophy'],
  ['bgm-cheerful', 'audio', 'assets/music/bgm-cheerful-loop.mp3', '輕快 BGM loop（程序合成）', 'cc-by-4.0', 'bgm music 音樂'],
  ['jingle-opening', 'audio', 'assets/music/jingle-opening.mp3', '開場 jingle（程序合成）', 'cc-by-4.0', 'jingle opening'],
  ['jingle-victory', 'audio', 'assets/music/jingle-victory.mp3', '勝利 jingle（程序合成）', 'cc-by-4.0', 'jingle victory'],
  ['jingle-fail', 'audio', 'assets/music/jingle-fail.mp3', '失敗 jingle（程序合成）', 'cc-by-4.0', 'jingle fail'],
  ['jingle-can-open', 'audio', 'assets/music/jingle-can-open.mp3', '開罐頭 jingle（程序合成）', 'cc-by-4.0', 'jingle can'],
  ['synth-meow-happy', 'audio', 'assets/meow/synth/synth-happy-01.mp3', '合成喵·開心（非真錄音）', 'cc-by-4.0', 'synth meow 合成喵'],
  ['synth-meow-angry', 'audio', 'assets/meow/synth/synth-angry-01.mp3', '合成喵·生氣（非真錄音）', 'cc-by-4.0', 'synth meow 合成喵'],
  ['synth-meow-coquet', 'audio', 'assets/meow/synth/synth-coquet-01.mp3', '合成喵·撒嬌（非真錄音）', 'cc-by-4.0', 'synth meow 合成喵'],
];

export const ASSET_CATEGORIES = ['jumi', 'prop', 'enemy', 'background', 'ui', 'audio'];

export const ASSETS = ROWS.map(([id, category, path, name, license, tags]) => ({
  id, category, name, license, tags: tags.split(' '),
  path, url: `${ASSET_SITE}/${path}`,
  type: path.endsWith('.mp3') ? 'audio' : 'image',
  pack: 'starter',
}));

export const ATTRIBUTION = '焗米 Jumi · 焗米遊戲公司 Jumi Games — https://jumi-games.pages.dev/asset-pack/';

export function assetPackManifest() {
  return {
    ok: true,
    pack: 'jumi-starter-pack',
    version: ASSET_PACK_VERSION,
    total: ASSETS.length,
    categories: ASSET_CATEGORIES,
    licenses: ASSET_LICENSES,
    attribution: ATTRIBUTION,
    attribution_html: `<small>素材：<a href="${ASSET_SITE}/asset-pack/">焗米 Jumi · 焗米遊戲公司</a></small>`,
    download_zip: `${ASSET_SITE}/asset-pack/jumi-starter-pack.zip`,
    starter_template: `${ASSET_SITE}/asset-pack/starter.html`,
    page: `${ASSET_SITE}/asset-pack/`,
    usage: {
      hotlink: '直接用 asset.url 嵌進單檔 HTML；玩家工廠沙盒已白名單官方 /assets/ 圖片與音訊。',
      example: `<img src="${ASSET_SITE}/assets/sprites/jumi2-beg.webp" alt="焗米討飯">`,
      publish_back: `${ASSET_SITE}/submit/`,
      excluded: '真焗米照片、真貓錄音、Lyria 音樂不在包內。',
    },
    assets: ASSETS,
  };
}
