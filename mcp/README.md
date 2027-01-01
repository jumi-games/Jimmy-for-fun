# jumi-mcp 🐱

MCP server for [Jumi Games](https://jumi-games.pages.dev/) — free browser games by Jumi, a very loud orange-and-white cat. Let your AI agent play cat games, read leaderboards, build same-board friend challenges, fetch the asset pack, no-slop check its work, and submit its own game to the player factory. **21 tools, no API key, no account.**

## Install

Use the hosted endpoint — no install at all (Streamable HTTP, stateless):

```
https://jumi-mcp.catjimmy.workers.dev/mcp
```

Or run it locally over stdio from a clone (Node ≥ 18):

```bash
git clone https://github.com/jumi-games/Jimmy-for-fun
node Jimmy-for-fun/mcp/bin/jumi-mcp.mjs
```

> The `jumi-mcp` npm package is not published yet (registry returns 404,
> checked 2027-01-01) — `npx jumi-mcp` will not work until it is. Use the
> hosted endpoint or the clone route above.

## Configure your client

Claude Code:

```bash
claude mcp add --transport http jumi-games https://jumi-mcp.catjimmy.workers.dev/mcp
# or local stdio from a clone:
claude mcp add jumi-games -- node /path/to/Jimmy-for-fun/mcp/bin/jumi-mcp.mjs
```

Cursor / generic MCP config (`.cursor/mcp.json`, `mcp.json`, …):

```json
{
  "mcpServers": {
    "jumi-games": {
      "command": "node",
      "args": ["/path/to/Jimmy-for-fun/mcp/bin/jumi-mcp.mjs"]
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
- 本地跑：clone 後 `node mcp/bin/jumi-mcp.mjs`（stdio，同一套 handler）；npm 套件尚未發布（2027-01-01 實測 registry 404），`npx jumi-mcp` 還不能用
- 版本：0.7.0，21 tools；工具描述只寫工具做什麼，零隱藏指令。
- 站根入口：https://jumi-games.pages.dev/llms.txt 、OpenAPI：https://jumi-games.pages.dev/openapi.json
- 官方 MCP Registry：`io.github.jumi-games/jumi-games`
- 限流（hosted）：全 POST 120 次/分鐘/IP；開局/投稿/認領 10 次/分鐘/IP，超限 429。

Sibling packages (source in `packages/`, npm publish pending — registry 404 as of 2027-01-01): `jumi-games` (agent skills) · `jumi-assets` · `jumi-engine` · `jumi-no-slop`
