# 霧眼森林：回家燈快滅了

90 秒：進黑暗森林撿發光罐頭，背越多走越慢、霧越濃；霧滿迷路全丟歸零，
回家燈 5 盞依序熄滅，衝回老樹燈圈結算。恐懼=迷路回不了家、貪心歸零。

## 用到的外部工具（遊戲畫面不標，出處寫這裡）
- 世界由 [Vision PCG](https://visionpcg.com)（Vision Party）匯出 Dark Forest
  seed 2068377897，授權見 `world/LICENSE.txt`（商用/遊戲/修改允許，禁單獨轉售）。
  匯出時用極低負載設定（rivers/roads/mushrooms=0），所以橋/河/發光菇改綁
  eldertree 老樹 + 自放回家燈圈。
- `world/VisionPCG.js`、`world/ForestMaterials.js` 為其 proprietary runtime，
  原樣使用未修改；靜態掃描（bwrap 無網路沙盒）：無 eval、無外部 URL、
  無 cookie/localStorage/WebSocket，fetch 只載同目錄 world.json/geometry.bin。
- Three.js 0.187（MIT）vendor 在本目錄，CSP `default-src 'self'` 鎖本遊戲。
- geometry 切兩塊 gzip（15.1MB→7.6MB，每塊 <5MB 檔案預算），
  `sw.js` Service Worker 攔截 geometry.bin 請求、解壓組裝後回傳。
- 焗米是真 3D 程序化模型（`jumi3d.js`）：骨架階層（頭/耳/四腿三關節/七節尾巴鏈）、
  頂點色橘虎斑+白胸白臉白爪、雙眼都霧程度不同（左眼整顆奶霧、右眼小塊霧斑）、
  對角小跑步態、歪頭、眨眼、耳抖、背上罐頭堆隨負重長高。不是 billboard 貼圖。
