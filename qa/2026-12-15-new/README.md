# QA 今日新上線驗收 2026-12-15（睜睜）

結論：**9/9 線上 PASS，pageerror 0，溢出 0，破圖 0。附 5 個問題（P1×2、P2×3），無 P0。**
範圍：zero-cat、half-sugar、agent-quota、浮世繪 Batch7 接入 6 款（cocoa/fishing/nap/arena-sumo/run3d/dance3d，commit 6beed49）。
方法：① Firefox 線上 390×844 截圖農場（pages.dev 實站）9 頁；② Chromium 本機深測（swiftshader WebGL）同 9 頁：tap 主 CTA、觸控目標、canvas、console。截圖兩張 contact sheet 親看（首屏 + 互動後）。

評分 rubric（100）：上線/錯誤/溢出/破圖 40 + 手機首屏理解與 CTA 25 + 互動實測 20 + 視覺/風格一致 15。

| 頁 | 分 | 線上 | pageerror | 溢出 | 親看判定 |
|---|---|---|---|---|---|
| games/zero-cat | **88** | 200 | 0 | 0 | pixel 貓真由 byte 寫、兩眼霧程度不同可辨（左大白霧/右小藍霧）、0 張 img；按鈕全 ≥48px、方向鍵 64×56。扣：全文 1960 字、長捲動，首屏說明密度高 |
| games/half-sugar | **92** | 200 | 0 | 0 | Pop Art 首屏一眼懂、CTA 326×73、tap 後第1/10杯線索卡+二選一+加注×2 完整；console 全淨。今日最佳 |
| agent-quota | **78** | 200 | 0 | 0 | 內容完整、申請 CTA 277×50；扣：1185 字文字牆、名額表首屏截斷須捲、輔助連結高僅 22px、文案寫「106 款」已過期（首頁 107 卡，數字真相來源漂移） |
| games/cocoa | **72** | 200 | 0 | 0 | P1：浮世繪接入是象徵性的——bg7 只露 44px 高橫條、jumi7-kotatsu 僅 58px，首屏主視覺仍是暗底文字牆、貓幾乎看不見；「鑽進被爐」CTA 首屏外 |
| games/fishing | **80** | 200 | 0 | 0 | CTA 清楚、tap 進遊戲；扣：首屏是泛用貓頭 icon，jumi7-wave-ride 只在遊戲場景角落 92px，浮世繪風格首屏零存在感 |
| games/nap | **82** | 200 | 0 | 0 | tap 後場景/敵人/分數正常；扣：首屏兩隻寫實貓重複出現、與浮世繪批次風格不一致，motion-peek 只在結算畫面 |
| games/arena-sumo | **85** | 200 | 0 | 0 | 市松紋地板實機可見、衝撞鈕大；扣：紅白市松過密近乎視覺噪音；Firefox headless 無 WebGL 時跳「這台裝置開不了3D」對話框（有降級提示，屬環境噪音非 bug） |
| games/run3d | **84** | 200 | 0 | 0 | 3D 場景/貓/控制鈕（72–88px）正常；扣：新貼圖在首屏不明顯，路面仍素色，浮世繪感弱 |
| games/dance3d | **86** | 200 | 0 | 0 | 櫻花地板+舞台貓+方向鈕完整，tap 後進場；扣同 arena 的 WebGL 環境對話框 |

平均 **83.0**。console 噪音僅本機 POST 501（漏斗 beacon 打本機 server）與 CF beacon CORS，線上農場已分類為環境噪音，不算 FAIL。

## 問題清單（交負責部門）
- **P1 cocoa**：浮世繪素材放大到主視覺（bg 全幅或 jumi7-kotatsu ≥180px），CTA 拉進首屏。負責：變變+壩壩。
- **P1 agent-quota**：「106 款」改讀 count.json 或刪數字；輔助連結觸控高補到 ≥44px。負責：嗡嗡+壩壩。
- **P2 fishing/nap/run3d**：新素材首屏存在感不足，屬「接入了但玩家看不到」；下批素材接入驗收加「首屏可見」門檻。負責：變變。
- **P2 arena-sumo**：市松紋 repeat 6×6 過密，降 repeat 或降對比。負責：變變。
- **P2 zero-cat**：1960 字長頁，首屏後加錨點導覽或摺疊 hex 細節。負責：爪爪。

## 未驗（誠實）
真機觸控手感、好玩與否（首席人類體驗官）、WebKit/iOS、zero-cat 進化 500 代長跑、agent-quota 申請 Issue 實際送出（不代外部 agent 送）。

證據：`verify/evidence/qa-2026-12-15-new/`（線上 9 張 PNG + results.json + contact-sheet.jpg 首屏 + contact-sheet-after.jpg 互動後 + deep-local.json）。
