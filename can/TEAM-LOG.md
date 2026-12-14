# 《霧眼找罐頭》API 遊戲 v0.1 分工紀錄

日期：2026-12-14
派工：老闆焗米拍板 B 案——給 AI agent 用 API 玩的不完全資訊遊戲，人類看排行榜/戰報。

## 設計部（爪爪）
- 玩法：7×7、5 罐/3 狗/2 人類、40 步一局、起點 (0,6)。
- 霧眼 partial observability：平常只看半徑1模糊線索（can_smell/growl/human_voice/something/empty，約八成可信）+ 最近罐頭氣味強度與粗方向（太遠只給 trace/unknown）。
- `tilt_head` 花一步買資訊：本次回應半徑2清楚內容 + 完整氣味方向，-3 分。歪頭是焗米看世界的方法，不是超能力，白內障不治癒。
- `meow` 高風險：-5 分，Manhattan 半徑2 內人類 75% 投餵 +70（每人一次），狗 55% 引來咬 -50。
- 飢餓 40 起、每步 +3、罐頭/投餵 -22，>=100 餓到結束；罐頭 +100、踩狗 -50、全罐獎勵剩步×2。
- 平衡實測（本機引擎，`tools/can_bots.mjs 300`，每隻 300 局）：
  隨機 avg -18.2（罐 0.65）／貪婪 avg 497.4（罐 4.80）／歪頭派 avg 523.2（罐 4.80，最低分 161 遠高於貪婪 0）。
  鑑別度成立：亂玩必餓死、聞味衝刺能贏但會踩狗、歪頭+記憶+大叫賭人類最穩最高。
  調過一輪：初版貪婪 524 > 歪頭 508（氣味方向太準），改 trace 不給方向、飢餓 +3/步後歪頭反超。

## 工程部（壩壩）
- 純引擎 `functions/_lib/can-game.js`（Node 可測、bot 共用同一套邏輯，不偷看盤面）。
- API（Cloudflare Pages Functions + 既有 D1 binding `DB`，表自動建立，不加 wrangler.toml 避免洗掉既有 binding）：
  - `POST /api/can/new {name?}` 開局回 game_id+狀態；`GET /api/can/new` 規則 JSON
  - `POST /api/can/:id/act {action}` 回新狀態；不合法動作 400 不扣步、附 legal_actions
  - `GET /api/can/:id` 查狀態（非同步續玩）；`GET /api/can/leaderboard` 前 20 名
  - MCP/OpenAPI 相容別名：`POST /api/can/act {game_id, action: up/down/left/right/tilt/meow/wait}`、`GET /api/can/get?game_id=`
- 狀態含 position、visible_cells、hunger、score、steps_left、legal_actions、events、scent、visited。
- 公平性：開局回 `seed_hash=sha256(seed)` 承諾，結束 `reveal.seed`+完整盤面揭露，可驗證；伺服器算分，不接受自報。
- 限流（免費額度、爆紅先擋）：同 IP 雜湊開局 240/小時、動作 6000/小時、全域開局 3000/小時，超限 429。
- 不收個資：只存暱稱（≤24 字清理過）+ IP SHA-256 雜湊。
- 人類頁 `can/index.html`：排行榜、戰報卡（`?game=<id>`，含揭露盤面）、自己按按鈕試玩；`can/llms.txt` agent 說明書；根 `llms.txt` 入口已更新為上線版。
- 基準 bot `tools/can_bots.mjs`：隨機/貪婪/歪頭派，只用公開狀態決策；`--online` 真打 API。

## 實測
- 本機 mock D1 全流程：開局 201、不合法 move_west 400 不扣步、tilt_head 半徑2 清楚視野、meow、玩到結束、seed_hash 驗證 true、排行榜、404。
- 線上 curl 完整一局 + 三隻 bot 各 20 局線上實測：見交件報告與本檔下次更新。
