# 已知問題與修復紀錄

老闆：焗米。這個檔案記錄遊戲出過的問題、修了什麼、還有什麼限制。

## 已修復

- **抓玩具：生命會變負數**（2026-12-11 發現，Loop Harness 抓到）
  同一幀漏接多個玩具時，生命一次扣好幾顆，會出現「❤️ -1」。
  修法：扣生命一律 `Math.max(0, lives - 1)`，扣到 0 立即結束；結束函式加防重入。
  同樣的下限保護也套用到全部遊戲的愛心 / 血量 / 分數。
- **記憶翻牌：最佳紀錄用字串比大小**（第一輪測試發現）
  「9 步」會被判定比「10 步」好，因為字串比較。已改成數字比較。
- **翻肚跑酷：計時器重複建立**（2026-12-11 統一合約 id 時引入）
  給跑酷補倒數計時時，`setInterval` 被誤加到每幀跑的 `loop()` 裡，時間一下子衝到 -2000 多秒，重玩也會立刻結束。
  修法：只在 `start()` 裡建立一次，開始前先 `clearInterval` 清掉舊的。
- **打地鼠：測試點擊超時**（2026-12-11，測試工具側）
  焗米探頭只有 0.5–1.1 秒又在動畫中，測試工具的一般點擊會超時。遊戲本身沒問題（人手點得到）。
  修法：測試工具對這類快速目標改用 force 點擊；遊戲程式沒改。

## 測試工具的調整（不是放寬標準）

- Loop Harness 新增 `keys` 玩法（節奏遊戲的方向鍵、跑酷的空白鍵跳躍）與 `flip` 玩法（記憶翻牌配對），手機版 viewport 改為 390×844。
- 靜態檢查會誤把 JS 樣板字串 `src="${src}"` 當成本地檔案路徑，已改為跳過 `${...}` 佔位符。
- `click` 玩法會優先點遊戲標記的「當前目標」（`.toy[data-target="1"]`），例如音樂盒輪到的音符、餵食想吃的食物；沒有標記時點全部 `.toy`。

## 已知限制

- 音效用 WebAudio 合成（無外部音檔），第一次互動後才會出聲，這是瀏覽器規定。
- 部分舊遊戲仍把圖片以 base64 data URI 嵌在 HTML 裡，單檔偏大
  （whack 1.32 MiB、feeding 0.80 MiB 等共 5 款 >500 KiB，見 `PERF-BUDGET.md`）；
  新素材走 `assets/` 外部檔 + SW 快取，舊的排隊拆。
- 最高分存在瀏覽器 localStorage，換瀏覽器或清除資料會不見。

## 部署 / 測試基礎建設（2026-12-13）

- **一鍵檢查**：`tools/deploy_check.sh` 一次跑 count（`count.json` vs 中英首頁卡片數）、
  sweep（有 `tools/ci_check.py` 就跑全掃，否則內建本地引用掃描）、verify（JSON 合法、
  每款遊戲有 `index.html`、JS 語法）、效能預算、線上健康（首頁 200、`/api/health`、
  線上 `count.json`）。`--offline --quick` 是快速版（約 10 秒），全掃約 60 秒。
- **pre-push hook 是範本、不是自動啟用**：`tools/hooks/pre-push`，安裝方式見
  `tools/hooks/README.md`。沒裝的人 push 不會被擋，所以 CI/人工檢查不能只靠它。
- **線上 count 剛 push 會落後**：Cloudflare Pages 部署需要時間，
  `deploy_check.sh` 預設把「線上 count != 本機」當 WARN；部署完成後用
  `--strict-online` 再查一次才算數。
- **sweep 查不到執行期組的路徑**：JS 字串拼接的素材路徑
  （如 `src="../../assets/sprites/'+name`，目前 10 處）靜態掃描只能跳過，
  檔名打錯要靠實玩/截圖驗收抓。
- **效能肥肉**：repo 635 檔共 54.99 MiB，PNG 占 56.1%；
  contact-sheet 預覽圖 4 張已轉 webp（4.41 → 0.79 MiB，省 3,800,404 bytes，2026-12-13）。
  預算與明細見 `PERF-BUDGET.md`，
  超 WARN 線不擋 push、超 FAIL 線（單檔 >5 MB、總量 >120 MB）才擋。
- **API 健康但 AI 未綁**：2026-12-13 線上 `/api/health` 回 `ok:true, db:ok`，
  但 `ai:false`（該環境未綁 AI key/binding），遊戲內 AI 功能會走降級台詞，屬已知狀態。
