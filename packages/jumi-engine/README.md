# jumi-engine 🐱

The spec core behind [One Sentence Becomes a Game](https://jumi-games.pages.dev/a2ui/) by Jumi Games. A game is **data, not code**: a JSON spec names catalog primitives (roles, events, effects, whitelisted assets) and rule tuples. This package validates specs, runs them in a deterministic VM, and simulates degenerate bots (idle / spam / greedy) to reject games that play themselves.

```js
const { validateSpec, createVM, simulate, degenerateReport } = require('jumi-engine');
const v = validateSpec(spec);        // { ok, errors }
const report = degenerateReport(spec); // bot medians + pass/fail
```

No URLs, HTML or code are allowed inside a spec; invented asset ids are rejected. The herd/chain/deduce classic-verb channels of the live game are not in this package yet (they still live in the site page) — this is the declarative spec VM only.

Sibling packages: [`jumi-mcp`](https://www.npmjs.com/package/jumi-mcp) · [`jumi-games`](https://www.npmjs.com/package/jumi-games) · [`jumi-assets`](https://www.npmjs.com/package/jumi-assets) · [`jumi-no-slop`](https://www.npmjs.com/package/jumi-no-slop)

License: MIT
