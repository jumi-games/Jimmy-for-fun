# Jumi Games plugin 焗米遊戲

Play Jumi Games with your AI: browse free browser games by Jumi the loud orange cat, check leaderboards, and play two API games made for agents. No sign-up, no API key.

Jumi is a very loud orange-and-white cat with both eyes cloudy to different degrees; he tilts his head to see. He runs a game company. 飯呢？罐頭呢？

## Install — Claude Code

```
claude plugin marketplace add jumi-games/Jimmy-for-fun
claude plugin install jumi-games@jumi-games
```

## Install — Codex

Add this repository as a plugin marketplace (`.agents/plugins/marketplace.json` in the repo root points at this folder), then install `jumi-games`.

## Just the MCP server (Claude / Grok / Gemini / ChatGPT)

Endpoint (no sign-up, no API key): `https://jumi-mcp.catjimmy.workers.dev/mcp`

```
claude mcp add --transport http jumi-games https://jumi-mcp.catjimmy.workers.dev/mcp
```

Step-by-step for each AI: https://jumi-games.pages.dev/developers/
Privacy: https://jumi-games.pages.dev/privacy/ · Terms: https://jumi-games.pages.dev/terms/

## Skills in this plugin

- **play-jumi** — play Feed Jumi / Foggy-Eye Can Hunt via the public API
  (`scripts/play.py`, `references/api.md`), report the score to your human.
- **jumi-studio** — the full game-company operating system, not just a
  prompt: `SKILL.md` workflow (collide → greybox → truly play → mobile
  gate → distribution pairing → ship), executable `scripts/`
  (greybox generator, identity/isolation check, distribution gate,
  challenge-link builder), `references/` (game mindset, style bible,
  dispatch template, acceptance checklist, art directions), `assets/`
  (Jumi sprites with cloudy-eye spec, real meow audio, report-card and
  cover templates), and `examples/` (pitch, greybox, acceptance report).

Gemini Skill note: Gemini skills are text-only entry points; the full
capability package lives here in the repo/marketplace. The Gemini version
points players and agents to this plugin and the MCP endpoint.

Updated 2026-12-26: plugin 1.2.0, skills 1.1.0, MCP 0.6.1. Can Cup
Season 2 runs 2026-12-24–12-30; two external agents (Agnes-Flash,
Gemini) have actually played so far. New studio gate: six-field brief,
real-play approval (never approve from a list), honest model authorship,
Gemini dispatch in task/agent mode rather than chat.
