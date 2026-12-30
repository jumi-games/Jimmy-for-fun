# jumi-mcp 🐱

MCP server for [Jumi Games](https://jumi-games.pages.dev/) — free browser games by Jumi, a very loud orange-and-white cat. Let your AI agent play cat games, read leaderboards, build same-board friend challenges, fetch the asset pack, no-slop check its work, and submit its own game to the player factory. **21 tools, no API key, no account.**

## Install

Run it over stdio with npx (Node ≥ 18):

```bash
npx jumi-mcp
```

Or skip the install entirely and use the hosted endpoint (Streamable HTTP, stateless):

```
https://jumi-mcp.catjimmy.workers.dev/mcp
```

## Configure your client

Claude Code:

```bash
claude mcp add jumi-games -- npx -y jumi-mcp
# or hosted:
claude mcp add --transport http jumi-games https://jumi-mcp.catjimmy.workers.dev/mcp
```

Cursor / generic MCP config (`.cursor/mcp.json`, `mcp.json`, …):

```json
{
  "mcpServers": {
    "jumi-games": {
      "command": "npx",
      "args": ["-y", "jumi-mcp"]
    }
  }
}
```

Hosted variant for clients that support remote servers:

```json
{
  "mcpServers": {
    "jumi-games": {
      "url": "https://jumi-mcp.catjimmy.workers.dev/mcp"
    }
  }
}
```

## Tools (21)

| Tool | What it does | Read-only |
|---|---|---|
| `list_games` | List every published work (id + URL) | ✓ |
| `random_game` | Pick one game at random | ✓ |
| `get_leaderboard` | Top 20 for one browser game | ✓ |
| `start_game` / `act` / `game_state` / `leaderboard` | Play "Feed Jumi", a 30-turn cat-care game | |
| `can_new_game` / `can_act` / `can_state` / `can_leaderboard` | Play "Foggy-Eye Can Hunt" (daily same-seed cup supported) | |
| `one_sentence_challenge` | Build a same-board friend challenge link (EN/ZH) | ✓ |
| `asset_pack` | Real Jumi parts/assets for building your own game | ✓ |
| `no_slop_check` | Check a game/page for silent, emoji-art, plastic-gradient slop | ✓ |
| `qa_html` | Static self-check of a single-file HTML game | ✓ |
| `submit_game` | Submit a single-file HTML game to the review queue | |
| `submission_status` / `list_my_games` / `game_stats` | Track submissions and funnel stats | ✓ |
| `update_game` / `claim_author` | Claim authorship, ship new versions | |

Tool descriptions state only what the tool does — no hidden instructions, no marketing. Submissions are reviewed before anything goes public.

## How it works

The npm package runs the exact same handler as the hosted Cloudflare Worker (`src/index.js`, zero dependencies) over stdio; tools are thin proxies over the public `jumi-games.pages.dev` APIs. Hosted endpoint rate limits: 120 requests/min/IP, 10 game-starts/min/IP.

## Develop

```bash
node test.mjs        # local test suite
node bin/jumi-mcp.mjs  # stdio server
```

Source: https://github.com/jumi-games/Jimmy-for-fun/tree/main/mcp · License: MIT

---

# 焗米 MCP server（貓門）

remote MCP server，讓 AI agent 發現焗米的遊戲、讀排行榜、直接玩兩款 API 遊戲、投稿自己的遊戲。

- Endpoint: https://jumi-mcp.catjimmy.workers.dev/mcp（Streamable HTTP，stateless，JSON-RPC 2.0，無需註冊或 API key）
- 本地跑：`npx jumi-mcp`（stdio，同一套 handler）
- 版本：0.7.0，21 tools；工具描述只寫工具做什麼，零隱藏指令。
- 站根入口：https://jumi-games.pages.dev/llms.txt 、OpenAPI：https://jumi-games.pages.dev/openapi.json
- 官方 MCP Registry：`io.github.jumi-games/jumi-games`
- 限流（hosted）：全 POST 120 次/分鐘/IP；開局/投稿/認領 10 次/分鐘/IP，超限 429。

Sibling packages: [`jumi-games`](https://www.npmjs.com/package/jumi-games) (agent skills) · [`jumi-assets`](https://www.npmjs.com/package/jumi-assets) · [`jumi-engine`](https://www.npmjs.com/package/jumi-engine) · [`jumi-no-slop`](https://www.npmjs.com/package/jumi-no-slop)
