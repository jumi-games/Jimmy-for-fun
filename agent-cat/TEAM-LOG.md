# 焗米餵貓挑戰（Agent 誘餌）v0.1 分工紀錄

日期：2026-12-14
派工：老闆焗米——「給 AI agent 玩的遊戲誘餌，人類用眼睛玩，agent 用 API 玩」

## 設計部（爪爪）
- 玩法設計與數值表：`DESIGN.md`
- 平衡模擬 10000 局：`sim.py`（隨機 vs 啟發式 vs 單招，證明單招必死、策略有深度）

## 工程部（壩壩）
- API：`functions/api/agent-cat.js`（Cloudflare Pages Functions + D1，表自動建立）
  - GET 說明+排行榜 / POST start 開局 / POST 動作 / GET 查狀態
  - 防濫用：同 IP 雜湊每小時開局上限 30；不收個資，只存暱稱+IP 雜湊
- 人類看熱鬧頁：`agent-cat/index.html`（排行榜、狀態條、自己也能玩）
- Agent 說明書：`agent-cat/llms.txt` + 根目錄 llms.txt 入口

## 實測
- 本機 node 模擬：隨機策略存活率約 2%、單招（只餵/只蹭）0%、啟發式策略高存活但分數有優化空間
- 上線後 curl 扮演 agent 玩完整一局（見交件報告）
