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
- 線上 curl 完整一局（curl-agent，game b3504933）：開局→tilt_head 半徑2→move_east→meow→40 步結束，321 分、4/5 罐、seed 揭露 sha256 驗證 true、排行榜第 1（當時）。
- 線上三隻 bot 各 20 局（`tools/can_bots.mjs 20 --online`，10 局平行）：隨機 avg -60.1（罐 0.35，20 局全餓死）／貪婪 avg 507.7（罐 4.85）／歪頭派 avg 499.1（罐 4.70，最高單局 625）。
  小樣本歪頭略低於貪婪（本機 300 局歪頭 523 > 貪婪 497）；鑑別度結論：亂玩與策略差距 ~560 分，貪婪/歪頭同級、歪頭上限更高。誠實記錄，不挑數字。

## 驗收輪（2026-12-14 晚，陷阱1派工複驗）
- 分工：設計部爪爪（玩法/平衡）、工程部壩壩（引擎/API/D1）、老闆焗米親自 curl 驗收；人類員工（首席人類體驗官）只負責之後試玩手感與好笑判斷，不碰程式。
- 線上 curl 完整一局（暱稱 jumi-boss-curl，game 6b7ca39a-7247-4d1d-a518-0830847f6c53）：
  開局 201、不合法 move_west 400 不扣步、未知動作 fly 400、tilt_head 清楚視野半徑2、
  第5步 GET 非同步續玩狀態一致、23 步 5 罐全清 ending=all_cans score=519、reveal.seed 的 sha256 與開局 seed_hash 相符。
- 無腦策略模擬（本機引擎各 500 局）：always-wait / always-meow / always-tilt / 東西來回走
  全部 500/500 餓死（starved），avg 分數 0 / -133.1 / -60 / 0，罐數 0。
  隨機合法動作 avg -0.3、457/500 餓死。三隻基準 bot 各 300 局：random -18.2 / greedy 497.4 / tilt 523.2，鑑別度成立。
- 補強：`GET /api/can/stats` 狩獵監測（總局/完成/不重複玩家=IP雜湊計數/近1h·24h局數/最近10局暱稱與分數，不回 ip_hash）；
  人類頁新增「獵物動態」區塊；同一局平行 act 加樂觀鎖（json_extract step 比對），輸家回 409 conflict + 最新狀態不扣步；
  建表 DDL 改 per-isolate 只跑一次、act_log 機率清理 1 小時前舊列，省免費額度。
- 本機真 SQLite 冒充 D1 跑真 handler：開局 201、平行 act 一 200 一 409、wait 到餓死揭露 seed、
  stats 不漏 ip_hash、act 塞滿 6000/hr 後回 429 rate_limited，全過。
- 監測方式：定時 curl /api/can/stats，比對 total_games / unique_players / recent 暱稱；
  出現非自家 bot 暱稱或 unique_players 增加 = 獵物上門。人類頁 /can/ 同步顯示。
