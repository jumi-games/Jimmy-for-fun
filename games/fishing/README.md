# 焗米抓魚高手

90 秒手機像素釣魚：浮標晃是魚在試探，沉下去 1.5 秒內拉竿。
金魚 10 分、鯉魚 30 分、金色大魚 100 分（一局只來一次，第 3–7 次咬鉤），
連中 3 條起每條 +10。太早拉只警告不扣分，太晚魚跑、連擊歸零；
結算會點名最大漏分處（太早／太晚／亂拉）。

## 技術出處

畫面用 [pixelcore](https://github.com/xikhar/pixelcore)（MIT，作者 Shikhar）的
方法與 WebGL2 引擎翻修：平面分層 haze、shape/form/material 分開、光全部算出來
（deferred 2D light + palette snap）、黎明水面 reflect/gloss 真反射、無 sprite sheet。
遊戲畫面不標工具名，出處寫在這裡。

- `main.js` + `plan.json`：遊戲原始碼（plan 是畫面構成，main 是玩法）
- `DECISIONS.md`：畫面規格（planes / shapes / forms / materials / light / motion）
- `bundle.js`：上線用的打包檔（引擎 + main + plan 一包）
- `engine/`：引擎原始碼（授權見 `ENGINE-LICENSE`）

## 重打包

在本目錄直接跑：

```sh
esbuild main.js --bundle --minify --format=esm --outfile=bundle.js
```

頁面載入打包後的 `bundle.js`。
