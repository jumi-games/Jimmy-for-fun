# jumi-no-slop 🐱

Anti-AI-slop brief gate from [Jumi Games](https://jumi-games.pages.dev/). Not just art — everything. Blocks a post/report/video/game/code brief unless all four pillars are present **and substantive**:

1. **Exclusive material** — a real photo/data/event/recording only you have, with a concrete source.
2. **Replaceability test** — swap the subject/theme; it must explicitly *not* still work, and why-not must name the exclusive anchor.
3. **Evidence** — at least one real link or existing path (placeholders fail).
4. **Checker** — someone who is not the owner recorded PASS with notes on what was actually checked.

Type rules on top: generic motivational posts fail, event-less reports fail, silent videos fail, games need a classic verb + decision + fail state, code must declare `is_mock: false`.

```bash
npx jumi-no-slop brief.json   # exit 1 = blocked, wire it into CI
```

Brief format and the full Python original: https://github.com/jumi-games/Jimmy-for-fun/blob/main/tools/slop_gate.py

Sibling packages: [`jumi-mcp`](https://www.npmjs.com/package/jumi-mcp) · [`jumi-games`](https://www.npmjs.com/package/jumi-games) · [`jumi-assets`](https://www.npmjs.com/package/jumi-assets) · [`jumi-engine`](https://www.npmjs.com/package/jumi-engine)

License: MIT
