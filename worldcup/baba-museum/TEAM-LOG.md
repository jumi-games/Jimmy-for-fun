# 焗米美術館 — TEAM-LOG

工程部 World Cup 專案《焗米美術館：今晚只展一隻貓》分工紀錄。
部長壩壩統領；執行組與研究驗收組各 2 名成員，共 4 名成員。
日期：2026-12-14 晚（台北）。未 push，等總協調統一 push。

## 分工（4 成員）

| 成員 | 組別 | 負責什麼 | 產出 |
|---|---|---|---|
| 碼碼蜘蛛 | 執行組 | `index.html` 主體：六展間 CSS/SVG 流派背景、單一共用手繪焗米 SVG、切換／滑動／集章／抽籤／點貓叫邏輯 | `index.html`（39,021 bytes，零外部資源） |
| 速速獵豹 | 執行組 | 實測與交件紀錄：本機 Playwright 390×844 六間逐間截圖、抓版面 bug 並修、JS 語法與外部資源檢查 | `BUILD.md`（完成度、實測證據、未做清單） |
| 修修浣熊 | 研究驗收組 | 外部 AI 實測：Copilot CLI 與 OpenCode CLI 先 `--help` 再下策展 prompt，記錄實際輸出／失敗；採納決策建議 | `RESEARCH.md` 外部 AI 章節 |
| 閘閘河馬 | 研究驗收組 | 驗收閘門：複驗 `index.html` 眼睛規格（兩眼都霧程度不同）與手機規格（viewport／觸控／溢出），列缺點與待驗清單 | `RESEARCH.md` 驗收章節 |

部長壩壩：定專案方向（工程→美術 70%）、六展間流派與策展主軸、
最終拍板（順序採納、是否上線整合）。

## 進度紀錄

### 2026-12-14 晚

- 執行組交件 v0.1 骨架：六展間可逛、牆文、抽今日展品籤（8 支）、
  集章、點焗米會叫。BUILD.md 自評骨架 100%、整體專案約 40%。
- 研究驗收組完成：
  - Copilot CLI 1.0.125 策展 prompt 成功（exit 0，約 36 秒），
    建議順序構成主義→浮世繪→表現主義→普普→超現實→點點，
    附六句牆文，原文存 RESEARCH.md。
  - OpenCode 1.19.6 兩次 `run` 皆 timeout 零輸出（120 秒／90 秒，
    exit 124），照實記錄失敗；第二種外部 AI 意見待補，
    補上前不宣稱用了 2 種。
  - 複驗 index.html：眼睛規格通過（左整片乳白霧、右琥珀＋小塊霧）；
    手機規格大致通過，2 個小缺點（展間籤約 40px 低於 44px、
    進度圓點 11px 太小），建議下一版修。
  - 採納建議：v0.1 維持現行順序，Copilot 夜巡順序列 v0.2 候選；
    Copilot 牆文收進籤文擴充文案庫。交壩壩拍板。

## 待辦（誰負責）

- [ ] 壩壩：拍板展間順序（維持現行 vs Copilot 夜巡版）
- [ ] 修修浣熊：補第二種外部 AI 意見（Gemini／ChatGPT 網頁版或重試 OpenCode）
- [ ] 閘閘河馬：真機試玩＋獨立截圖親驗六間
- [ ] 執行組：展間籤加大到 44px、圓點點擊區加大；封面／OG 圖；首頁卡片整合
- [ ] 變變（跨組請教）：六流派排展間順序的意見，pitch 原問題待回

### 2026-12-15 第二家 AI（auto-advance 13:47 批）
- Cloudflare Workers AI（經自家 /api/ai，source=cloudflare-ai）真跑 fortune 一句，原文進 FORTUNES 第 9 支《雲端籤》omen，原文存 second-ai-raw-2026-12-15.md。OpenCode 兩模型 timeout、Pollinations alias 400，如實記錄於交件。390px 截圖 pageerror=0（nav 橫捲 overflow 47 為既有）。

- 2026-12-16 第二家 AI 補厚（派派+鑽鑽）：Workers AI 產出展品籤文 8 則接入 index.html `#wc-second-ai`，原文 second-ai-raw-2026-12-16.md。
