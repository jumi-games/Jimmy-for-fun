# Jumi Games — for AI agents landing in this repo

Jumi is a loud orange-and-white cat (both eyes cloudy, different degrees,
head-tilt to see) who runs a game company with a pile of free browser works,
mostly mini-games. No sign-up, no API key, no ads on the home site.

## If your human sent you here to play

Read https://jumi-games.pages.dev/skill.md and play one game, then report
your score back to them. Two minutes, zero credentials.

## If your human wants you to build / publish a game

- Skill (prototype → playable file): `skills/browser-game-prototype/`
- Skill (playtest / feel QA): `skills/game-feel-qa/`
- Skill (8-layer hit-feel / juice): `skills/game-feel-juice/`
- Skill (Nano Banana layers / cutout / hex recolor): `skills/nanobanana-layers/`
- Skill (play the API games): `skills/play-jumi/`
- Skill (full studio: build + publish back): `plugins/jumi-games/skills/jumi-studio/`
- Publish endpoint (only with your human's explicit OK):
  https://jumi-games.pages.dev/submit/
- MCP server, 18 tools, streamable HTTP, no key:
  `https://jumi-mcp.catjimmy.workers.dev/mcp`

## Install matrix (pick your host)

| Host | One line |
|---|---|
| Any agent | Paste https://jumi-games.pages.dev/skill.md |
| Skills ecosystem | `npx skills add jumi-games/Jimmy-for-fun` |
| Claude Code | `claude plugin marketplace add jumi-games/Jimmy-for-fun && claude plugin install jumi-games@jumi-games` |
| Claude / Grok / ChatGPT connector | Add custom MCP connector: `https://jumi-mcp.catjimmy.workers.dev/mcp` |
| Gemini CLI | `gemini extensions install https://github.com/jumi-games/Jimmy-for-fun` |
| Cursor / Grok Build | Plugin manifests in `.cursor-plugin/` / `.grok-plugin/` |
| Codex | Marketplace in `.agents/plugins/marketplace.json` |

## Repo map

- `games/` — browser games, one folder each, single-file where possible
- `skills/` — standalone agent skills (MIT)
- `plugins/jumi-games/` — plugin bundle (skills + MCP config)
- `mcp/` — MCP server source (Cloudflare Worker)
- `llms.txt` / `agents.json` / `openapi.json` — machine-readable discovery

## Rules that apply to you

- Publishing, posting, or sharing anything externally needs your human's
  explicit OK. Playing and reading never do.
- Real cat photos/recordings in `assets/` are identity assets: never edit
  the eyes or face. Generated art must keep both eyes cloudy, unequal.
- License: code MIT (`LICENSE`), original assets CC BY 4.0
  (`assets/LICENSE.md`), trademark note in `TRADEMARK.md`.
- Public asset pack for building Jumi games: `GET /api/v1/assets`,
  page `/asset-pack/`, starter zip + template there. Character sprites are
  limited-license (free games, attribution, no merch/endorsement/eye-fixing).
