// Jumi Games MCP server — Cloudflare Worker, stateless, Streamable HTTP (JSON-RPC 2.0)
// Tools are thin proxies over the public jumi-games.pages.dev APIs.
// No auth, no storage, no tracking. Tool descriptions state only what the
// tool does; nothing here instructs a calling agent to do anything else.
// Rate limits (per hashed client IP, per Cloudflare location, approximate):
//   all POSTs 120/min, game-start tools 10/min. Upstream APIs enforce their
//   own limits too. This protects the free-tier quota; over-limit = HTTP 429.

const SITE = 'https://jumi-games.pages.dev';
const VERSION = '0.5.0';
const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const MAX_BODY_BYTES = 262144; // submit_game carries a whole HTML game; other tools stay small in practice
const MAX_BATCH = 20;
const START_TOOLS = new Set(['start_game', 'can_new_game', 'submit_game', 'update_game']); // submit shares the strict 10/min bucket

const TOOLS = [
  {
    name: 'list_games',
    title: 'List Jumi Games',
    description:
      'List all works published by Jumi Games (jumi-games.pages.dev) using union counting: every homepage work card (categories game/inter/comic, on_homepage=true) plus sitemap games that have no homepage card yet (on_homepage=false). Returns counts reconciliation (homepage_works, sitemap_games, not_on_homepage, total, by_category) and entries with id, url, category, on_homepage. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        limit: { type: 'integer', minimum: 1, maximum: 300, description: 'Maximum number of works to return. Default: all.' },
      },
    },
    annotations: { title: 'List Jumi Games', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'random_game',
    title: 'Pick a Random Game',
    description:
      'Pick one game at random from the Jumi Games catalogue (same union counting as list_games, restricted to category=game; comics and interactive pieces are never picked) and return its id, URL, category and on_homepage flag. Read-only.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { title: 'Pick a Random Game', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'get_leaderboard',
    title: 'Game Leaderboard',
    description:
      'Get the top-20 leaderboard for one browser game id (for example "hook") from the public scores API. Returns an empty list when nobody has scored yet. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        game: { type: 'string', description: 'Game id, as returned by list_games or the scores API whitelist.' },
      },
      required: ['game'],
    },
    annotations: { title: 'Game Leaderboard', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'start_game',
    title: 'Start Feed Jumi',
    description:
      'Start a new game of "Feed Jumi: Agent Challenge", a 30-turn cat-care game, via POST /api/agent-cat. Returns a session_id and the initial state (hunger, mood, noise, energy, cans, score).',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', maxLength: 24, description: 'Optional display name shown on the leaderboard if the game finishes.' },
      },
    },
    annotations: { title: 'Start Feed Jumi', readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  {
    name: 'act',
    title: 'Feed Jumi: Take Action',
    description:
      'Take one action in an existing Feed Jumi game via POST /api/agent-cat. Requires the session_id from start_game. Actions: feed (use 1 can), rub, play, forage (look for cans), nap, meow. Returns the updated state; finished=true ends the game.',
    inputSchema: {
      type: 'object',
      properties: {
        session_id: { type: 'string', description: 'Session id returned by start_game.' },
        action: { type: 'string', enum: ['feed', 'rub', 'play', 'forage', 'nap', 'meow'] },
      },
      required: ['session_id', 'action'],
    },
    annotations: { title: 'Feed Jumi: Take Action', readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  {
    name: 'game_state',
    title: 'Feed Jumi: Game State',
    description:
      'Read the current state of an existing Feed Jumi game via GET /api/agent-cat. Requires the session_id from start_game. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        session_id: { type: 'string', description: 'Session id returned by start_game.' },
      },
      required: ['session_id'],
    },
    annotations: { title: 'Feed Jumi: Game State', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'leaderboard',
    title: 'Feed Jumi Leaderboard',
    description:
      'Get the top-20 leaderboard of finished Feed Jumi: Agent Challenge games (name, score, rank) from GET /api/agent-cat. Read-only.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { title: 'Feed Jumi Leaderboard', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'can_new_game',
    title: 'Start Foggy-Eye Can Hunt',
    description:
      'Start a new game of the API game "Foggy-Eye Can Hunt" via POST /api/can/new. Returns the game_id, initial state, legal_actions and a seed_hash commitment.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', maxLength: 24, description: 'Optional display name for the leaderboard.' },
      },
    },
    annotations: { title: 'Start Foggy-Eye Can Hunt', readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  {
    name: 'can_act',
    title: 'Can Hunt: Take Action',
    description:
      'Take one action in an existing Foggy-Eye Can Hunt game via POST /api/can/act. Requires the game_id from can_new_game. Actions: up, down, left, right, tilt (tilt head to see more clearly for one response), meow, wait.',
    inputSchema: {
      type: 'object',
      properties: {
        game_id: { type: 'string', description: 'Game id returned by can_new_game.' },
        action: { type: 'string', enum: ['up', 'down', 'left', 'right', 'tilt', 'meow', 'wait'] },
      },
      required: ['game_id', 'action'],
    },
    annotations: { title: 'Can Hunt: Take Action', readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  {
    name: 'can_state',
    title: 'Can Hunt: Game State',
    description:
      'Read the current state of an existing Foggy-Eye Can Hunt game via GET /api/can/get. Requires the game_id from can_new_game. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        game_id: { type: 'string', description: 'Game id returned by can_new_game.' },
      },
      required: ['game_id'],
    },
    annotations: { title: 'Can Hunt: Game State', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'can_leaderboard',
    title: 'Can Hunt Leaderboard',
    description:
      'Get the top-20 leaderboard of finished Foggy-Eye Can Hunt games from GET /api/can/leaderboard. Read-only.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { title: 'Can Hunt Leaderboard', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'submit_game',
    title: 'Submit a Game to Jumi Player Factory',
    description:
      'Submit a complete single-file HTML game you generated (Jumi as protagonist) to the Jumi Games player factory review queue at jumi-games.pages.dev/submit/. Validates size and rejects external resources / dangerous patterns, then forwards to the same review pipeline as the web form. Nothing is published without review. Returns the submission status.',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', maxLength: 40, description: 'Game title.' },
        author: { type: 'string', maxLength: 20, description: 'Author nickname shown if published.' },
        html: { type: 'string', description: 'Complete single-file HTML game, no external resources, max 200KB.' },
        source: { type: 'string', enum: ['gemini-skill', 'claude-skill', 'codex', 'other'], description: 'Submission source bucket. Use other for ChatGPT, Grok, Copilot and every other platform.' },
        rights_declared: { type: 'boolean', description: 'Must be true: the submitter declares they have the right to publish this game and grants Jumi permission to display it in the player factory.' },
        author_key: { type: 'string', description: 'Optional author key (jumi_live_...) from claiming a previous submission; binds this game to that author identity.' },
      },
      required: ['title', 'author', 'html', 'rights_declared'],
    },
    annotations: { title: 'Submit a Game to Jumi Player Factory', readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  {
    name: 'submission_status',
    title: 'Check Submission Status',
    description:
      'Check the review status of a player-factory submission by id. Pending/rejected status requires the claim_token from submit_game or the author_key of the claimed author; approved games are public. Returns status, version, pending_update flag and the factory URL when live.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Submission id returned by submit_game.' },
        claim_token: { type: 'string', description: 'Claim token returned by submit_game.' },
        author_key: { type: 'string', description: 'Author key (jumi_live_...) if the game was claimed.' },
      },
      required: ['id'],
    },
    annotations: { title: 'Check Submission Status', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'list_my_games',
    title: 'List My Factory Games',
    description:
      'List all player-factory games owned by an author_key, including pending/rejected/removed status, version and pending_update flag. The author_key comes from claiming a submission at /api/ugc/claim; keep it secret.',
    inputSchema: {
      type: 'object',
      properties: {
        author_key: { type: 'string', description: 'Author key (jumi_live_...).' },
      },
      required: ['author_key'],
    },
    annotations: { title: 'List My Factory Games', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'game_stats',
    title: 'My Game Stats',
    description:
      'Aggregated funnel stats (started / complete / share_clicked / distinct players / UTM sources) for games owned by an author_key, or one game via id + claim_token. No personal data, aggregates only.',
    inputSchema: {
      type: 'object',
      properties: {
        author_key: { type: 'string', description: 'Author key (jumi_live_...) for all your games.' },
        id: { type: 'string', description: 'Single submission id (with claim_token).' },
        claim_token: { type: 'string', description: 'Claim token for the single game.' },
        days: { type: 'integer', minimum: 1, maximum: 90, description: 'Lookback window in days. Default 30.' },
      },
    },
    annotations: { title: 'My Game Stats', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
  },
  {
    name: 'update_game',
    title: 'Update a Factory Game',
    description:
      'Submit a new version of your claimed player-factory game. Requires the owner author_key. For a live game the new version enters review while the old version stays playable; approval swaps it in atomically and bumps the version. Same content rules as submit_game.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Submission id of the game to update.' },
        author_key: { type: 'string', description: 'Owner author key (jumi_live_...).' },
        html: { type: 'string', description: 'Complete new single-file HTML game, no external resources, max 200KB.' },
        title: { type: 'string', maxLength: 40, description: 'Optional new title.' },
        rights_declared: { type: 'boolean', description: 'Must be true: you have the right to publish this version.' },
      },
      required: ['id', 'author_key', 'html', 'rights_declared'],
    },
    annotations: { title: 'Update a Factory Game', readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
];

// Union counting (fixed 2026-12-16): the homepage shows work cards
// (game/inter/comic, some external or at site root), while the sitemap
// only lists /games/<id>/ paths. Counting either alone understates the
// catalogue and the two numbers look contradictory. list_games returns
// the union with a counts reconciliation so callers can verify the math:
// total = homepage_works + not_on_homepage.
function cardId(href) {
  const game = href.match(/^games\/([a-z0-9-]+)\//);
  if (game) return game[1];
  try {
    const u = new URL(href, `${SITE}/`);
    const path = u.pathname.replace(/^\/+|\/+$/g, '').replace(/\//g, '-');
    return path || u.hostname.split('.')[0];
  } catch {
    return href.replace(/[^a-z0-9-]/gi, '-');
  }
}

async function fetchWorks() {
  const [homeRes, mapRes] = await Promise.all([fetch(`${SITE}/`), fetch(`${SITE}/sitemap.xml`)]);
  if (!homeRes.ok) throw new Error(`homepage fetch failed: HTTP ${homeRes.status}`);
  if (!mapRes.ok) throw new Error(`sitemap fetch failed: HTTP ${mapRes.status}`);
  const [html, xml] = await Promise.all([homeRes.text(), mapRes.text()]);

  const works = [];
  const seen = new Set();
  for (const tag of html.matchAll(/<a class="card"[^>]*>/g)) {
    const href = tag[0].match(/href="([^"]+)"/)?.[1];
    const category = tag[0].match(/data-cat="([^"]+)"/)?.[1] ?? 'game';
    if (!href) continue;
    const url = new URL(href, `${SITE}/`).href;
    if (seen.has(url)) continue;
    seen.add(url);
    works.push({ id: cardId(href), url, category, on_homepage: true });
  }
  const homepageWorks = works.length;
  const cardGameIds = new Set(works.filter((w) => w.url.startsWith(`${SITE}/games/`)).map((w) => w.id));

  const sitemapIds = [...new Set([...xml.matchAll(/\/games\/([a-z0-9-]+)\//g)].map((m) => m[1]))].sort();
  let notOnHomepage = 0;
  for (const id of sitemapIds) {
    if (cardGameIds.has(id)) continue;
    works.push({ id, url: `${SITE}/games/${id}/`, category: 'game', on_homepage: false });
    notOnHomepage++;
  }

  const byCategory = {};
  for (const w of works) byCategory[w.category] = (byCategory[w.category] ?? 0) + 1;
  return {
    works,
    counts: {
      homepage_works: homepageWorks,
      sitemap_games: sitemapIds.length,
      not_on_homepage: notOnHomepage,
      total: works.length,
      by_category: byCategory,
    },
  };
}

async function proxyJson(url, init) {
  const res = await fetch(url, init);
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = null; }
  if (!res.ok || data === null) {
    return {
      isError: true,
      text: `Upstream ${url} returned HTTP ${res.status}${data === null ? ' with a non-JSON body' : ''}: ${text.slice(0, 300)}`,
    };
  }
  return { isError: false, text: JSON.stringify(data) };
}

const postJson = (url, body) =>
  proxyJson(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

async function callTool(name, args = {}) {
  switch (name) {
    case 'list_games': {
      const { works, counts } = await fetchWorks();
      const limit = Number.isInteger(args.limit) ? Math.min(Math.max(args.limit, 1), 300) : works.length;
      return { text: JSON.stringify({ count: counts.total, counts, games: works.slice(0, limit) }) };
    }
    case 'random_game': {
      const { works } = await fetchWorks();
      const games = works.filter((w) => w.category === 'game');
      return { text: JSON.stringify(games[Math.floor(Math.random() * games.length)]) };
    }
    case 'get_leaderboard': {
      if (typeof args.game !== 'string' || !args.game) return { isError: true, text: 'game (string) is required.' };
      return proxyJson(`${SITE}/api/scores?game=${encodeURIComponent(args.game)}`);
    }
    case 'start_game':
      return postJson(`${SITE}/api/agent-cat`, {
        action: 'start',
        ...(args.name ? { name: String(args.name).slice(0, 24) } : {}),
      });
    case 'act': {
      if (!args.session_id || !args.action) return { isError: true, text: 'session_id and action are required.' };
      return postJson(`${SITE}/api/agent-cat`, {
        action: String(args.action),
        session_id: String(args.session_id),
      });
    }
    case 'game_state': {
      if (!args.session_id) return { isError: true, text: 'session_id is required.' };
      return proxyJson(`${SITE}/api/agent-cat?session=${encodeURIComponent(String(args.session_id))}`);
    }
    case 'leaderboard': {
      const out = await proxyJson(`${SITE}/api/agent-cat`);
      if (out.isError) return out;
      const data = JSON.parse(out.text);
      return { text: JSON.stringify({ game: 'agent-cat', leaderboard: data.leaderboard ?? [] }) };
    }
    case 'can_new_game':
      return postJson(`${SITE}/api/can/new`, args.name ? { name: String(args.name).slice(0, 24) } : {});
    case 'can_act': {
      if (!args.game_id || !args.action) return { isError: true, text: 'game_id and action are required.' };
      return postJson(`${SITE}/api/can/act`, { game_id: String(args.game_id), action: String(args.action) });
    }
    case 'can_state': {
      if (!args.game_id) return { isError: true, text: 'game_id is required.' };
      return proxyJson(`${SITE}/api/can/get?game_id=${encodeURIComponent(String(args.game_id))}`);
    }
    case 'can_leaderboard':
      return proxyJson(`${SITE}/api/can/leaderboard`);
    case 'submit_game': {
      const title = [...String(args.title ?? '').trim()].slice(0, 40).join('');
      const author = [...String(args.author ?? '').trim()].slice(0, 20).join('');
      const html = String(args.html ?? '');
      if (!title || !author || !html) return { isError: true, text: 'title, author and html are required.' };
      if (args.rights_declared !== true) return { isError: true, text: 'rights_declared must be true: only submit games you have the right to publish.' };
      if (html.length > 200000) return { isError: true, text: 'html too large (max 200KB).' };
      if (!/<html[\s>]/i.test(html) && !/<!doctype html/i.test(html)) return { isError: true, text: 'html must be a complete HTML document.' };
      const banned = [
        [/<script[^>]+src\s*=/i, 'external script'],
        [/<link[^>]+href\s*=\s*["']https?:/i, 'external stylesheet'],
        [/<iframe/i, 'iframe'],
        [/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon/i, 'network call'],
        [/document\.cookie|localStorage|sessionStorage/i, 'storage/cookie access'],
        [/window\.open|location\s*\.\s*href\s*=/i, 'navigation'],
      ];
      for (const [re, label] of banned) if (re.test(html)) return { isError: true, text: `Rejected: ${label} is not allowed in submitted games.` };
      const source = ['gemini-skill', 'claude-skill', 'codex', 'other'].includes(args.source) ? args.source : 'other';
      return proxyJson(`${SITE}/api/ugc/submit`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ title, author, html, source, rights_declared: true, ...(args.author_key ? { author_key: String(args.author_key) } : {}) }),
      });
    }
    case 'submission_status': {
      if (!args.id) return { isError: true, text: 'id is required.' };
      return postJson(`${SITE}/api/ugc/status`, {
        id: String(args.id),
        ...(args.claim_token ? { claim_token: String(args.claim_token) } : {}),
        ...(args.author_key ? { author_key: String(args.author_key) } : {}),
      });
    }
    case 'list_my_games': {
      if (!args.author_key) return { isError: true, text: 'author_key is required.' };
      return postJson(`${SITE}/api/ugc/author`, { author_key: String(args.author_key) });
    }
    case 'game_stats': {
      if (!args.author_key && !(args.id && args.claim_token)) {
        return { isError: true, text: 'author_key, or id + claim_token, is required.' };
      }
      return postJson(`${SITE}/api/ugc/stats`, {
        ...(args.author_key ? { author_key: String(args.author_key) } : {}),
        ...(args.id ? { id: String(args.id) } : {}),
        ...(args.claim_token ? { claim_token: String(args.claim_token) } : {}),
        ...(Number.isInteger(args.days) ? { days: args.days } : {}),
      });
    }
    case 'update_game': {
      if (!args.id || !args.author_key || !args.html) return { isError: true, text: 'id, author_key and html are required.' };
      if (args.rights_declared !== true) return { isError: true, text: 'rights_declared must be true.' };
      const html = String(args.html);
      if (html.length > 200000) return { isError: true, text: 'html too large (max 200KB).' };
      return postJson(`${SITE}/api/ugc/update`, {
        id: String(args.id), author_key: String(args.author_key), html,
        rights_declared: true,
        ...(args.title ? { title: [...String(args.title).trim()].slice(0, 40).join('') } : {}),
      });
    }
    default:
      return null;
  }
}

function rpcResult(id, result) {
  return { jsonrpc: '2.0', id, result };
}
function rpcError(id, code, message) {
  return { jsonrpc: '2.0', id, error: { code, message } };
}

async function handleRpc(msg) {
  const { id, method, params } = msg ?? {};
  if (typeof method !== 'string') return rpcError(id ?? null, -32600, 'Invalid Request');
  if (method.startsWith('notifications/')) return null; // no response
  switch (method) {
    case 'initialize': {
      const asked = params?.protocolVersion;
      return rpcResult(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[1],
        capabilities: { tools: {} },
        serverInfo: { name: 'jumi-games', title: 'Jumi Games', version: VERSION },
        instructions:
          'Tools list the free browser games at jumi-games.pages.dev, read public leaderboards, and play two API games: Feed Jumi (start_game, act) and Foggy-Eye Can Hunt (can_new_game, can_act).',
      });
    }
    case 'ping':
      return rpcResult(id, {});
    case 'tools/list':
      return rpcResult(id, { tools: TOOLS });
    case 'tools/call': {
      const name = params?.name;
      if (!TOOLS.some((t) => t.name === name)) return rpcError(id, -32602, `Unknown tool: ${name}`);
      try {
        const out = await callTool(name, params?.arguments ?? {});
        let structured;
        try { structured = JSON.parse(out.text); } catch { structured = undefined; }
        return rpcResult(id, {
          content: [{ type: 'text', text: out.text }],
          ...(structured !== undefined && !out.isError ? { structuredContent: structured } : {}),
          isError: Boolean(out.isError),
        });
      } catch (e) {
        return rpcResult(id, {
          content: [{ type: 'text', text: `Tool ${name} failed: ${e.message}` }],
          isError: true,
        });
      }
    }
    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'content-type, mcp-protocol-version, mcp-session-id',
};

async function clientKey(request) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

// The Cloudflare rate-limit binding is approximate and per-location (counts
// sync in the background, bursts can exceed the threshold). A small
// in-isolate sliding-window counter sits in front of it so a burst handled
// by one isolate is strictly capped; the binding still covers the rest.
const localWindows = new Map(); // `${bucket}:${key}` -> timestamps (ms)
function withinLocalLimit(bucket, key, limit, times) {
  const now = Date.now();
  const id = `${bucket}:${key}`;
  const hits = (localWindows.get(id) ?? []).filter((t) => now - t < 60000);
  if (hits.length + times > limit) {
    localWindows.set(id, hits);
    return false;
  }
  for (let i = 0; i < times; i++) hits.push(now);
  localWindows.set(id, hits);
  if (localWindows.size > 10000) localWindows.delete(localWindows.keys().next().value);
  return true;
}

// Returns true when the request may proceed. Missing binding (local dev) = allow.
async function withinLimit(limiter, key, times) {
  if (!limiter) return true;
  const { success } = await limiter.limit({ key, delta: times });
  return success;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (url.pathname !== '/' && url.pathname !== '/mcp') {
      return new Response('Not found. MCP endpoint is POST /mcp', { status: 404, headers: CORS });
    }
    if (request.method === 'GET') {
      return Response.json(
        {
          name: 'jumi-games MCP server',
          version: VERSION,
          transport: 'Streamable HTTP (stateless), POST JSON-RPC 2.0 to /mcp',
          tools: TOOLS.map((t) => t.name),
          rate_limits: '120 requests/min and 10 game starts/min per client IP (approximate, per Cloudflare location); upstream APIs enforce their own limits',
          site: SITE,
          llms_txt: `${SITE}/llms.txt`,
          openapi: `${SITE}/openapi.json`,
        },
        { headers: CORS },
      );
    }
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: CORS });
    const declared = Number(request.headers.get('content-length') || 0);
    if (declared > MAX_BODY_BYTES) {
      return Response.json(rpcError(null, -32600, 'Request body too large'), { status: 413, headers: CORS });
    }
    let body;
    try {
      const text = await request.text();
      if (text.length > MAX_BODY_BYTES) {
        return Response.json(rpcError(null, -32600, 'Request body too large'), { status: 413, headers: CORS });
      }
      body = JSON.parse(text);
    } catch {
      return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400, headers: CORS });
    }
    const messages = Array.isArray(body) ? body : [body];
    if (messages.length > MAX_BATCH) {
      return Response.json(rpcError(null, -32600, `Batch too large (max ${MAX_BATCH})`), { status: 400, headers: CORS });
    }
    const key = await clientKey(request);
    const starts = messages.filter(
      (m) => m?.method === 'tools/call' && START_TOOLS.has(m?.params?.name),
    ).length;
    if (
      !withinLocalLimit('all', key, 120, messages.length) ||
      (starts > 0 && !withinLocalLimit('start', key, 10, starts)) ||
      !(await withinLimit(env.MCP_LIMITER, key, messages.length)) ||
      (starts > 0 && !(await withinLimit(env.START_LIMITER, key, starts)))
    ) {
      return Response.json(rpcError(null, -32000, 'Rate limited. Slow down and retry in a minute.'), {
        status: 429,
        headers: { ...CORS, 'retry-after': '60' },
      });
    }
    const replies = [];
    for (const msg of messages) {
      const reply = await handleRpc(msg);
      if (reply) replies.push(reply);
    }
    if (replies.length === 0) return new Response(null, { status: 202, headers: CORS });
    return Response.json(Array.isArray(body) ? replies : replies[0], { headers: CORS });
  },
};
