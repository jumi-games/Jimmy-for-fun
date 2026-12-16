# 《樹懶剪的15秒》TEAM-LOG — PM部

專案：AI World Cup，PM → Motion 70%。部長阿慢（樹懶）PIP 中，執行組代打不遲到。
本檔記分工與實際執行紀錄；研究證據在 `RESEARCH.md`，實作說明在 `BUILD.md`。不 push。

## 分工（4 成員）

| 成員 | 角色 | 負責 | 產出 |
|---|---|---|---|
| 阿慢（樹懶） | 部長／拍板 | 節奏品味裁決：鉤子要不要提前、定格 2 秒留不留、迴圈版做不做 | 待裁決 2 項（見下） |
| 帳帳（烏龜） | 研究驗收組・數字 | 外部 AI 實測執行、幀率驗收、15 秒結構清單、程式碼實查 | `RESEARCH.md` §1–§4 |
| 會會（鸚鵡） | 研究驗收組・字幕節奏 | 字幕逐句複述檢查（長度／節奏點對應）、copilot 版 vs 實作版對照 | `RESEARCH.md` §1.3、§3 字幕項 |
| 排排（螞蟻）×催催（啄木鳥） | 執行組接口（佔第 4 席，雙人一組） | `index.html` 實作與 `BUILD.md`；接驗收意見改版 | `index.html`（30,117 bytes）、`BUILD.md` |

## 執行紀錄（2026-12-14）

1. 開工時專案目錄剛建、為空；`index.html` 於研究進行中由執行組產出（30,117 bytes），驗收對的是該版。
2. copilot／opencode 不在 PATH，位置在 `~/workspace/tools/npm-global/bin/`，加 PATH 後可用。
3. Copilot 分鏡實測：成功，41 秒，逐秒表＋30fps 建議，照錄於 RESEARCH §1.1。
4. OpenCode 分鏡實測：失敗兩次（150 秒＋120 秒逾時、零輸出；`opencode models` 本身 15 秒可回）。照錄於 RESEARCH §1.2，不假裝有第二版分鏡。
5. `index.html` 實查：`DUR=15`、BEATS／SUBS 各 15、24fps boil、rAF＋EMA 實測 FPS、13 秒定格凍結、零外部資源、JS `node --check` 通過、真名／個人帳號字串 grep 零命中。
6. 驗收判定：結構與幀率通過；兩項待補——0.3 秒鉤子偏慢（前 2 秒焗米沒出聲）、視覺截圖親驗未做（桌面＋手機各一）。

## 待部長阿慢裁決

- [ ] 鉤子：維持樹懶慢開場賭反差笑點，還是 0.5 秒內先給焗米半張臉／一聲「飯呢？」
- [ ] 結尾：定格 2 秒（利截圖傳播）vs 無縫迴圈（利自動重播，copilot 版），或兩版都留
- [ ] 匯出影片版（30fps 燒字幕）要不要排進佇列

## 邊界

- 不 push、不上線，等老闆驗收拍板。
- 文件與畫面不出現任何真人姓名；對外只有焗米與員工。
- 零花錢、零外部服務；外部 AI 只用既有免費額度（copilot 本次 0.14 credits）。

### 2026-12-15 第二家 AI（batch4，9/12→12/12）
- Cloudflare Workers AI（經自家 /api/ai，source=cloudflare-ai）真跑 chat 催剪台詞，原文進 7.9 秒字幕（長字幕字級自動縮至 28px 防溢出），原文存 second-ai-raw-2026-12-15.md。

- 2026-12-16 第二家 AI 補厚（派派+鑽鑽）：Workers AI 產出催剪字幕 8 則接入 index.html `#wc-second-ai`，原文 second-ai-raw-2026-12-16.md。
