# 焗米 MCP server（貓門）

唯讀優先的 remote MCP server，讓 AI agent 發現焗米的遊戲、讀排行榜、玩 API 遊戲《霧眼找罐頭》。

- Endpoint: https://jumi-mcp.catjimmy.workers.dev/mcp（Streamable HTTP，stateless，JSON-RPC 2.0，無需註冊或 API key）
- Tools: `list_games`、`random_game`、`get_leaderboard`（唯讀）、`can_new_game`、`can_act`（需 game_id）、`can_state`（唯讀）
- 工具描述只寫工具做什麼，零隱藏指令、零行銷話術（tool poisoning 紅線）。
- can 三工具代理主站 `/api/can/*`（B 組開發中）；端點未上線前誠實回 isError，不假裝能玩。
- 站根入口：https://jumi-games.pages.dev/llms.txt 、OpenAPI：https://jumi-games.pages.dev/openapi.json

## 部署

```bash
cd mcp
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... wrangler deploy
```

## 實測（2026-12-14，鑽鑽）

curl JSON-RPC：`initialize`（protocolVersion 2025-03-26）✓、`tools/list` 6 tools ✓、
`tools/call list_games` count=76 ✓、`random_game` ✓、`get_leaderboard hook` ✓、
`can_new_game`/`can_state` 誠實 isError（B 組未上線）✓、`notifications/initialized` → 202 ✓。

## MCP Registry

`server.json`（namespace `io.github.jumi-games/jumi-games`，remote-only）。
發布：`mcp-publisher login github`（jumi-games 帳號）→ `mcp-publisher publish`（在 mcp/ 目錄）。
