# 夜市收音戰

30 秒手機像素遊戲（灰盒版翻修）：焗米拿收音麥克風逛夜市，拖近攤位自動收音。
A 版「噪音掩護」等夜市廣播窗口喵催稀有叫賣（窗口外硬喵耐心大扣）；
B 版「凌晨暴衝」趕在攤位逐攤打烊前收滿、喵衝加速拚 combo。
攤販耐心見底會被趕鎖攤且錄音受損，被趕 3 次（B 版 2 次）出局。
每日同題（台北日期種子）、A/B 投票與本地紀錄、結算講清死因＋分享戰報。

玩法邏輯與灰盒版共用同一份 `logic.js`（數值未改），`node sim.js` 繼續驗
站著不動不能贏、貪心被懲罰、核心決策有用。

## 技術出處

畫面用 [pixelcore](https://github.com/xikhar/pixelcore)（MIT，作者 Shikhar）的
方法與 WebGL2 引擎做的：平面分層、shape/form/material 分開、光全部算出來
（deferred 2D light + palette snap）、無 sprite sheet。夜市燈泡串與招牌是
真光源、濕走道反射、焗米是 quadruped 橘白貓（雙眼霧程度不同、不穿衣服）。
遊戲畫面不標工具名，出處寫在這裡。

- `main.js` + `plan.json` + `brief.json`：遊戲原始碼（plan 是畫面構成，main 是玩法接線）
- `logic.js` / `sim.js`：玩法邏輯與 bot 模擬（灰盒版原檔未改）
- `DECISIONS.md`：畫面規格（planes / shapes / forms / materials / light / motion）
- `bundle.js`：上線用的打包檔（引擎 + main + plan + logic 一包）
- `shots/`：390px 驗收截圖

## 重打包

在本目錄直接跑：

```sh
npx esbuild main.js --bundle --minify --format=esm --outfile=bundle.js
```

引擎原始碼也在本目錄 `engine/`（授權見 `ENGINE-LICENSE`），頁面載入打包後的 `bundle.js`。
