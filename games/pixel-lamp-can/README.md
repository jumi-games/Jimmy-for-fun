# 像素焗米：燈快滅了

60 秒手機像素遊戲：路燈逐盞永久熄滅，黑暗值滿被吞；黑裡罐頭兩倍分還連鎖，
影子貓在黑裡偷罐、碰到搶兩罐；站在死燈下花 3 罐可以重點。

## 技術出處

畫面用 [pixelcore](https://github.com/xikhar/pixelcore)（MIT，作者 Shikhar）的
方法與 WebGL2 引擎做的：平面分層、shape/form/material 分開、光全部算出來
（deferred 2D light + palette snap）、無 sprite sheet。遊戲畫面不標工具名，
出處寫在這裡。

- `main.js` + `plan.json`：遊戲原始碼（plan 是畫面構成，main 是玩法）
- `DECISIONS.md`：畫面規格（planes / shapes / forms / materials / light / motion）
- `bundle.js`：上線用的打包檔（引擎 + main + plan 一包，gzip 約 280KB）

## 重打包

在本目錄直接跑：

```sh
esbuild main.js --bundle --minify --format=esm --outfile=bundle.js
```

引擎原始碼也在本目錄 `engine/`（授權見 `ENGINE-LICENSE`），頁面載入打包後的 `bundle.js`。
