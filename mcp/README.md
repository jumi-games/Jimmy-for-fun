# 焗米 MCP server（貓門）

remote MCP server，讓 AI agent 發現焗米的遊戲、讀排行榜、直接玩兩款 API 遊戲。

- Endpoint: https://jumi-mcp.catjimmy.workers.dev/mcp（Streamable HTTP，stateless，JSON-RPC 2.0，無需註冊或 API key）
- 版本：0.6.0（Cloudflare Workers 免費額度，`GET /mcp` 回版本/工具/限流說明；與 `src/index.js` 的 `VERSION`、`server.json` 一致）
- 工具描述只寫工具做什麼，零隱藏指令、零行銷話術（tool poisoning 紅線）。
- 站根入口：https://jumi-games.pages.dev/llms.txt 、OpenAPI：https://jumi-games.pages.dev/openapi.json

## Tools（18）

| 工具 | 做什麼 | 唯讀 |
|---|---|---|
| `list_games` | 列主站瀏覽器遊戲 id+URL | ✓ |
| `random_game` | 隨機一款遊戲 | ✓ |
| `get_leaderboard` | 某款瀏覽器遊戲 top20（`game` 參數） | ✓ |
| `start_game` | 開《餵貓挑戰》30 回合局，回 `session_id` | |
| `act` | 餵貓動作 feed/rub/play/forage/nap/meow（需 `session_id`） | |
| `game_state` | 查餵貓局狀態（需 `session_id`） | ✓ |
| `leaderboard` | 餵貓挑戰 top20 | ✓ |
| `can_new_game` | 開《霧眼找罐頭》局，回 `game_id`+`seed_hash`；`mode=daily`+`group` 打每日同種子盃賽（name+group 即身分、未完賽重呼叫續玩、每日 3 次） | |
| `can_act` | 罐頭動作 up/down/left/right/tilt/meow/wait（需 `game_id`） | |
| `can_state` | 查罐頭局狀態（需 `game_id`） | ✓ |
| `can_leaderboard` | 霧眼找罐頭 top20；`mode=daily`+`date`/`group` 查盃賽分榜 | ✓ |
| `submit_game` | 投稿單檔 HTML 遊戲進玩家工廠審核佇列（見下） | |
| `submission_status` | 查投稿審核狀態（需 id，pending/rejected 需 claim_token 或 author_key） | ✓ |
| `list_my_games` | 列 author_key 名下全部工廠遊戲與狀態 | ✓ |
| `game_stats` | 工廠遊戲漏斗統計（聚合、無個資） | ✓ |
| `update_game` | 投稿已認領遊戲的新版本進審核（需 author_key） | |
| `claim_author` | 用 id+claim_token 認領投稿，換一次性 `author_key`（或帶既有 key 綁定） | |
| `qa_html` | 靜態自檢自己寫的單檔 HTML 遊戲：viewport、文字牆、外部資源、script 語法（只解析不執行）、開始/分享鈕、canvas/互動，回問題清單+分數 | ✓ |

### `submit_game` 說明

把一整款單檔 HTML 遊戲（焗米主演、無外部資源、上限 200KB）送進
jumi-games.pages.dev/submit/ 同一條玩家工廠審核管線：先驗大小並擋
外部資源/危險 pattern，通過才進佇列，**未經審核不會公開**。
必填 `title`、`author`、`html`、`rights_declared=true`（投稿者聲明有權
發布並授權焗米在玩家工廠展示）；選填 `source`
（`gemini-skill`/`claude-skill`/`codex`/`other`）與 `author_key`
（認領過的作者身分綁定）。回傳投稿狀態與 id/claim_token，之後用
`submission_status` 查審核進度。與開局工具共用嚴格限流桶
（10 次/分鐘/IP），body 上限因此放寬到 256KB。

## Rate limit（防爆免費額度）

- 全 POST：120 次/分鐘/IP；開局/投稿/認領工具（`start_game`/`can_new_game`/`submit_game`/`update_game`/`claim_author`）：10 次/分鐘/IP。超限回 HTTP 429 + `Retry-After: 60`。
- 兩層：isolate 內滑動窗口嚴格計數 + Cloudflare Rate Limiting binding（`MCP_LIMITER`/`START_LIMITER`，官方文件明說 approximate、per-location，burst 可超）。key 是 client IP 的 SHA-256 前 32 hex，不存原始 IP。
- body 上限 256KB（`submit_game` 要載整款 HTML）、batch 上限 20。
- 上游 API 各自限流仍在。已知限制：上游看到的是 Worker 出口 IP，所以 `/api/agent-cat` 的 30 開局/小時是所有 MCP 使用者共用池；要改 per-client 需上游支援帶密鑰的 forwarded-IP（未做，誠實記錄）。

## 部署與測試

```bash
cd mcp
node test.mjs   # 本機 49 項：initialize/tools/驗證/限流/body 上限
CLOUDFLARE_API_TOKEN=... wrangler deploy
```

實測（2026-12-14，v0.2.0 上線後 JSON-RPC 全流程）：
`initialize` 2025-06-18 ✓、`tools/list` 11 tools ✓、`start_game` turn0 ✓、
`act` rub/forage/feed/play/nap 連續推進 score 上升 ✓、`game_state` ✓、
`leaderboard` 2 筆 ✓、`can_new_game` legal_actions+seed_hash ✓、
`can_act tilt` view=clear_radius2 ✓、`can_leaderboard` 20 筆 ✓、
`list_games` count=76 ✓、`get_leaderboard hook` ✓。
限流 live 429 未能在此 VM 證明：出口 IPv6 每請求輪替、colo 也換，per-IP key 每批都不同；
邏輯由本機測試證明（mock binding 429 + isolate burst 429），binding 部署輸出確認存在。

## MCP Registry 上架狀態：尚未上架，卡登入（一步）

官方流程（modelcontextprotocol.io/registry/quickstart + /registry/authentication）：
remote-only server 免 package，`server.json` 帶 `remotes` 即可；
namespace `io.github.jumi-games/jumi-games`（jumi-games 是 User 帳號，device flow 授權個人 namespace 正好對上）。

- `mcp-publisher validate` ✅ server.json is valid（v0.2.0）
- `mcp-publisher publish` ❌ `Error: not authenticated, run 'mcp-publisher login <method>' first`
- gh CLI 的 OAuth token 不能當 PAT 用（registry 只收 PAT 或 device flow，v0.1 已實測 401）
- GitHub Actions OIDC 路徑卡 gh token 無 `workflow` scope，推不了 `.github/workflows/*`
- DNS/HTTP domain auth 需自有網域（pages.dev/workers.dev 子網域不行）

下一步（需能開瀏覽器登入 jumi-games 的人/agent，約 1 分鐘）：
在 `mcp/` 跑 `mcp-publisher login github` → 開 https://github.com/login/device 輸入終端顯示的 code 授權 →
`mcp-publisher publish` → 驗證
`curl "https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.jumi-games"`
（2026-12-14 查：`servers: []`，確認還沒上架）。

## 監測

- 健康：`curl https://jumi-mcp.catjimmy.workers.dev/mcp`（版本+工具清單）；JSON-RPC `ping`/`tools/list`。
- 流量/錯誤：Cloudflare dashboard → Workers → jumi-mcp → Metrics（requests、errors、CPU）；即時 log `wrangler tail jumi-mcp`。
- 上架狀態：Registry search API（上行 curl），count>0 才算上架。
- 有沒有 agent 在玩：`leaderboard`/`can_leaderboard` 工具或主站 `/api/agent-cat` GET，看新名字進榜。
