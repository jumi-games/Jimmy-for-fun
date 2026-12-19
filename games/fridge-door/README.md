# 冰箱門關好！

30 秒手機像素遊戲：半夜廚房，冰箱門一直自己開，冷光溢出來、室溫一直掉。
門先抖預警再開，點任何地方砰地關門；室溫掉到 11°C 焗米凍成冰棒。
罐頭會滾出來，撿的時候門還開著——貪罐頭還是先關門，你決定。

## 技術出處

畫面用 [pixelcore](https://github.com/xikhar/pixelcore)（MIT，作者 Shikhar）的
方法與 WebGL2 引擎做的：平面分層、shape/form/material 分開、光全部算出來
（deferred 2D light + palette snap）、無 sprite sheet。冰箱內冷光是核心光源：
門開合直接控制 point light 強度與半徑，冷光溢出照地板與焗米。
遊戲畫面不標工具名，出處寫在這裡。

- `main.js` + `brief.json` + `plan.json`：遊戲原始碼（brief/plan 是畫面構成，main 是玩法）
- `DECISIONS.md`：畫面規格（planes / shapes / forms / materials / light / motion）
- `bundle.js`：上線用的打包檔（引擎 + main + plan 一包）

## 重打包

在本目錄直接跑：

```sh
esbuild main.js --bundle --minify --format=esm --outfile=bundle.js
```

引擎原始碼也在本目錄 `engine/`（授權見 `ENGINE-LICENSE`），頁面載入打包後的 `bundle.js`。
