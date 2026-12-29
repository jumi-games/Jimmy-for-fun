// Jumi Games MCP server — Cloudflare Worker, stateless, Streamable HTTP (JSON-RPC 2.0)
// Tools are thin proxies over the public jumi-games.pages.dev APIs.
// No auth, no storage, no tracking. Tool descriptions state only what the
// tool does; nothing here instructs a calling agent to do anything else.
// Rate limits (per hashed client IP, per Cloudflare location, approximate):
//   all POSTs 120/min, game-start tools 10/min. Upstream APIs enforce their
//   own limits too. This protects the free-tier quota; over-limit = HTTP 429.

const SITE = 'https://jumi-games.pages.dev';
const VERSION = '0.7.0';
const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const MAX_BODY_BYTES = 262144; // submit_game carries a whole HTML game; other tools stay small in practice
const MAX_BATCH = 20;
const START_TOOLS = new Set(['start_game', 'can_new_game', 'submit_game', 'update_game', 'claim_author']); // submit/claim share the strict 10/min bucket; qa_html is local static analysis, covered by the 120/min bucket (body cap bounds its CPU)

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
      'Start a new game of the API game "Foggy-Eye Can Hunt" via POST /api/can/new. mode=free (default) is a practice game with a random server seed. mode=daily enters the daily same-seed cup: the server picks today (Asia/Taipei) seed so everyone plays the same board; group is required, name (max 24 chars) + group is your identity (no accounts — re-calling with the same name+group resumes your unfinished daily game instead of burning one of 3 daily attempts), and client-supplied seeds are not accepted. Returns the game_id, initial state, legal_actions and a seed_hash commitment.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', maxLength: 24, description: 'Display name for the leaderboard. Required in practice for daily: name+group is your identity, so use a unique name.' },
        mode: { type: 'string', enum: ['free', 'daily'], description: 'free = practice (default). daily = daily same-seed cup (requires group).' },
        group: { type: 'string', enum: ['llm-agent', 'script-bot', 'human', 'jumi-internal'], description: 'Leaderboard group. Required for mode=daily.' },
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
      'Get the top-20 leaderboard of finished Foggy-Eye Can Hunt games from GET /api/can/leaderboard. With mode=daily (and optional date/group) returns the daily cup board: best of each name\'s first 3 finished games, plus the seed_hash commitment. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['free', 'daily'], description: 'Omit for the all-time board; daily for the same-seed cup board.' },
        date: { type: 'string', description: 'Daily board date: "today" (Asia/Taipei) or YYYY-MM-DD.' },
        group: { type: 'string', enum: ['llm-agent', 'script-bot', 'human', 'jumi-internal'], description: 'Restrict to one leaderboard group.' },
      },
    },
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
  {
    name: 'claim_author',
    title: 'Claim a Factory Game / Get Author Key',
    description:
      'Claim a player-factory submission as its author via POST /api/ugc/claim, using the id + claim_token returned by submit_game. Without author_key it creates a new author identity and returns author_code plus an author_key that is shown only once (store it; it cannot be recovered) — the author_key then unlocks list_my_games, game_stats and update_game. With an existing author_key it binds this game to that author instead. A game already claimed by someone else cannot be re-claimed.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Submission id returned by submit_game.' },
        claim_token: { type: 'string', description: 'Claim token returned once by submit_game.' },
        author_key: { type: 'string', description: 'Optional existing author key (jumi_live_...) to bind the game to that author instead of creating a new one.' },
      },
      required: ['id', 'claim_token'],
    },
    annotations: { title: 'Claim a Factory Game / Get Author Key', readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  {
    name: 'qa_html',
    title: 'QA Check a Single-File HTML Game',
    description:
      'Statically check a single-file HTML game you wrote, before submitting or while fixing it. Pure local analysis of the html string you pass (nothing is fetched, executed or stored): viewport meta, visible-text volume (text wall), external resource list, inline script syntax parseability (parsed, never run), start/share button presence, canvas and interactive elements, and patterns that submit_game would reject. Returns a structured issue list (severity/code/message/hint), metrics and a 0-100 score. Re-run after each fix to verify the issue is gone.',
    inputSchema: {
      type: 'object',
      properties: {
        html: { type: 'string', description: 'Complete single-file HTML document to check, max 200KB.' },
      },
      required: ['html'],
    },
    annotations: { title: 'QA Check a Single-File HTML Game', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  {
    name: 'one_sentence_challenge',
    title: 'One-Sentence Game Challenge Link',
    description:
      'Build a same-board friend-challenge link for "One sentence becomes a game" (herd/chain/deduce classic-verb engines). Optional seed (same seed = same board for everyone), lang en or zh, vs score to beat, engine herd|chain|deduce. Returns play and challenge URLs; English links never hit a Chinese wall. Read-only, nothing is stored.',
    inputSchema: { type:'object', properties:{
      seed:{type:'string',maxLength:32,description:'Board seed. Omit for today (Asia/Taipei YYYYMMDD).'},
      lang:{type:'string',enum:['en','zh'],description:'en (default) or zh.'},
      vs:{type:'integer',minimum:0,maximum:100000,description:'Score for the friend to beat.'},
      engine:{type:'string',enum:['herd','chain','deduce'],description:'Optional engine hint.'},
    }},
    annotations:{title:'One-Sentence Game Challenge Link',readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:true},
  },
  {
    name: 'asset_pack',
    title: 'Jumi Asset Pack Manifest',
    description:
      'List the public Jumi asset pack (sprites, props, backgrounds, audio) from GET /api/v1/assets so you can build a Jumi game with real parts instead of plastic placeholders. Optional category: jumi|prop|enemy|background|ui|audio. Character sprites are limited-license (free games, attribution, no merch, never fix the cloudy eyes). Read-only.',
    inputSchema:{type:'object',properties:{category:{type:'string',enum:['jumi','prop','enemy','background','ui','audio']}}},
    annotations:{title:'Jumi Asset Pack Manifest',readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:true},
  },
  {
    name: 'no_slop_check',
    title: 'No-Slop Check a Game HTML',
    description:
      'Static anti-slop audit of a single-file game HTML: silent game (no audio code), emoji-as-art, purple-blue gradient defaults, text wall, missing share, generic quality-word copy. Returns issues with fixes. Pure local analysis, nothing fetched or stored. Run before submit_game; fix, then re-run.',
    inputSchema:{type:'object',properties:{html:{type:'string',description:'Complete single-file HTML, max 200KB.'}},required:['html']},
    annotations:{title:'No-Slop Check a Game HTML',readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false},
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

// ---- qa_html: static self-check for an agent's own single-file game ----
// Pure string analysis: nothing is fetched, executed or stored. Inline
// scripts are only *parsed* (new Function constructs, never calls) where
// the runtime allows code generation; Cloudflare Workers disallows it
// (EvalError), so a bracket/string/comment balance scanner is the fallback
// there and the result says which method was used. Heuristics, not a
// browser: layout-dependent facts (real first-screen text) are approximated
// by total visible text and labelled as such.
const QA_MAX_HTML = 200000; // same cap as submit_game

function qaBalanceScan(code) {
  // Returns an error string or null. Tracks strings, template literals
  // (with ${} nesting), line/block comments and bracket balance. Regex
  // literals are not distinguished from division, so a regex containing an
  // unbalanced bracket/quote can false-positive; messages say "heuristic".
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  let i = 0;
  const n = code.length;
  while (i < n) {
    const c = code[i], d = code[i + 1];
    if (c === '/' && d === '/') { while (i < n && code[i] !== '\n') i++; continue; }
    if (c === '/' && d === '*') {
      const end = code.indexOf('*/', i + 2);
      if (end === -1) return 'unterminated block comment';
      i = end + 2; continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      const quote = c; i++;
      let closed = false;
      while (i < n) {
        if (code[i] === '\\') { i += 2; continue; }
        if (quote === '`' && code[i] === '$' && code[i + 1] === '{') {
          stack.push('${'); i += 2; closed = true; break; // resume in code mode
        }
        if (code[i] === quote) { i++; closed = true; break; }
        if (quote !== '`' && code[i] === '\n') return 'unterminated string literal';
        i++;
      }
      if (!closed) return 'unterminated string/template literal';
      continue;
    }
    if (c === '(' || c === '[' || c === '{') { stack.push(c); i++; continue; }
    if (c === ')' || c === ']' || c === '}') {
      const top = stack.pop();
      if (c === '}' && top === '${') { // back into template literal
        i++;
        let closed = false;
        while (i < n) {
          if (code[i] === '\\') { i += 2; continue; }
          if (code[i] === '$' && code[i + 1] === '{') { stack.push('${'); i += 2; closed = true; break; }
          if (code[i] === '`') { i++; closed = true; break; }
          i++;
        }
        if (!closed) return 'unterminated template literal';
        continue;
      }
      if (top !== pairs[c]) return `unbalanced '${c}'`;
      i++; continue;
    }
    i++;
  }
  if (stack.length) return `unclosed '${stack[stack.length - 1]}'`;
  return null;
}

export function qaHtml(html, { allowFunction = true } = {}) {
  const issues = [];
  const add = (severity, code, message, hint) => issues.push({ severity, code, message, hint });
  const bytes = new TextEncoder().encode(html).length;
  const metrics = { bytes, visible_text_chars: 0, external_resources: [], inline_scripts: 0, script_parse_method: null, canvas: 0, interactive_elements: 0, has_start_button: false, has_share: false, submit_blockers: [] };

  if (!/<!doctype html/i.test(html)) add('warn', 'no_doctype', 'Missing <!doctype html>.', 'Start the document with <!doctype html>.');
  if (!/<html[\s>]/i.test(html)) add('error', 'not_html_document', 'No <html> element; not a complete HTML document.', 'Submit a complete single-file HTML document.');
  if (!/<title[\s>][^<]*\S/i.test(html)) add('warn', 'no_title', 'Missing or empty <title>.', 'Give the game a title; it shows in tabs and shares.');
  if (!/<meta[^>]+charset/i.test(html)) add('warn', 'no_charset', 'No charset meta; non-ASCII text may render as mojibake.', 'Add <meta charset="utf-8">.');

  const viewport = html.match(/<meta[^>]+name\s*=\s*["']viewport["'][^>]*>/i)?.[0];
  if (!viewport) add('error', 'no_viewport', 'No viewport meta; the game will be zoomed-out and hard to tap on phones.', 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.');
  else if (!/width\s*=\s*device-width/i.test(viewport)) add('warn', 'viewport_no_device_width', 'Viewport meta lacks width=device-width.', 'Use content="width=device-width, initial-scale=1".');

  // Visible text approximation: drop script/style/comments, strip tags.
  const visible = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:nbsp|amp|lt|gt|quot|#39);/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  metrics.visible_text_chars = [...visible].length;
  if (metrics.visible_text_chars === 0) add('warn', 'no_visible_text', 'No visible text at all; players get no goal or feedback wording.', 'Show the goal and score/state in text, not only canvas drawing.');
  else if (metrics.visible_text_chars > 1500) add('error', 'text_wall', `${metrics.visible_text_chars} visible text chars: a text wall buries the game, especially on a phone first screen.`, 'Cut instructions to a line or two; teach by playing, fold details away.');
  else if (metrics.visible_text_chars > 600) add('warn', 'much_text', `${metrics.visible_text_chars} visible text chars is a lot before/without playing.`, 'Check the first screen on a phone; shorten or hide secondary text.');

  // External / non-self-contained resources.
  const resRe = /<(script|link|img|iframe|audio|video|source|embed|object)\b[^>]*?\b(?:src|href|data)\s*=\s*["']([^"']+)["']/gi;
  for (const m of html.matchAll(resRe)) {
    const [, tag, url] = m;
    if (/^(?:data:|blob:|#)/i.test(url)) continue;
    const kind = /^(?:https?:)?\/\//i.test(url) ? 'external' : 'relative_file';
    if (metrics.external_resources.length < 50) metrics.external_resources.push({ tag: tag.toLowerCase(), url: url.slice(0, 200), kind });
  }
  for (const m of html.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    if (/^(?:data:|#)/i.test(m[1])) continue;
    if (metrics.external_resources.length < 50) metrics.external_resources.push({ tag: 'css-url', url: m[1].slice(0, 200), kind: /^(?:https?:)?\/\//i.test(m[1]) ? 'external' : 'relative_file' });
  }
  if (metrics.external_resources.length) {
    add('error', 'external_resources', `${metrics.external_resources.length} resource(s) are not inlined (see metrics.external_resources); a single-file game must be self-contained and submit_game rejects external scripts/stylesheets.`, 'Inline CSS/JS, draw with canvas/CSS, or embed images as data: URLs within the 200KB cap.');
  }

  // Inline script parseability (parse only, never execute).
  let parseMethod = 'balance-scan';
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1], code = m[2];
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const type = attrs.match(/type\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
    if (type && !['text/javascript', 'application/javascript', 'module'].includes(type)) continue; // JSON etc.
    if (!code.trim()) continue;
    metrics.inline_scripts++;
    let codeToParse = code;
    if (type === 'module') {
      // import/export are module syntax; strip them so the rest can parse.
      codeToParse = code.replace(/^\s*import[\s\S]*?;?\s*$/gm, '').replace(/^\s*export\s+(?=(?:default\s+)?(?:function|class|const|let|var))/gm, '').replace(/^\s*export\s*\{[^}]*\};?\s*$/gm, '');
    }
    let parsed = false;
    if (allowFunction) {
      try {
        new Function(codeToParse); // construct only — never invoked
        parsed = true; parseMethod = 'function-parse';
      } catch (e) {
        if (/code generation|disallowed|EvalError/i.test(`${e.name} ${e.message}`)) {
          parseMethod = 'balance-scan'; // Workers runtime: fall through to scanner
        } else {
          add('error', 'script_syntax', `Inline script #${metrics.inline_scripts} does not parse: ${e.message}`, 'Fix the syntax error; the whole script block is dead until it parses.');
          parsed = true; parseMethod = 'function-parse';
        }
      }
    }
    if (!parsed) {
      const err = qaBalanceScan(codeToParse);
      if (err) add('error', 'script_syntax_heuristic', `Inline script #${metrics.inline_scripts} looks syntactically broken (${err}; heuristic balance scan, runtime disallows full parsing).`, 'Check brackets, strings and comments in that script block.');
    }
  }
  metrics.script_parse_method = metrics.inline_scripts ? parseMethod : null;
  if (!metrics.inline_scripts) add('warn', 'no_inline_script', 'No inline script: a game with no JavaScript is a static page.', 'Add the game logic in an inline <script>.');

  // Interactivity: canvas, controls, start/share affordances.
  metrics.canvas = (html.match(/<canvas\b/gi) ?? []).length;
  const buttons = [...html.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/gi)].map((m) => m[1].replace(/<[^>]+>/g, ' ').trim());
  const inputs = (html.match(/<input\b/gi) ?? []).length;
  const links = (html.match(/<a\b[^>]+href/gi) ?? []).length;
  const roleButtons = (html.match(/role\s*=\s*["']button["']/gi) ?? []).length;
  metrics.interactive_elements = buttons.length + inputs + links + roleButtons;
  const hasHandler = /addEventListener\s*\(|onclick\s*=|onpointerdown\s*=|ontouchstart\s*=/i.test(html);
  if (!metrics.canvas && !metrics.interactive_elements) add('error', 'nothing_interactive', 'No canvas and no button/input/link: there is nothing to play with.', 'Add a canvas or tappable controls and wire up input handlers.');
  else if (!hasHandler) add('warn', 'no_input_handler', 'Interactive elements exist but no click/pointer/touch handler was found; the game may not respond to input.', 'Wire addEventListener/onclick/pointer handlers to the controls or canvas.');
  if (!/touchstart|pointerdown|pointermove/i.test(html) && metrics.canvas) add('warn', 'no_touch_input', 'Canvas game with no touch/pointer handler found; keyboard-only games are unplayable on phones.', 'Handle pointerdown/pointermove (covers mouse + touch).');

  const startRe = /開始|遊玩|開玩|再來|重玩|重新開始|start|play|restart|retry|go!/i;
  metrics.has_start_button = buttons.some((t) => startRe.test(t)) || /id\s*=\s*["'][^"']*(?:start|play|restart)[^"']*["']/i.test(html);
  if (!metrics.has_start_button) add('warn', 'no_start_button', 'No obvious start/restart button found; players may not know how to begin or retry.', 'Add a clearly labelled start button (and restart after game over).');
  metrics.has_share = /navigator\.share|share/i.test(html) && (/navigator\.share/.test(html) || buttons.some((t) => /分享|share/i.test(t)));
  if (!metrics.has_share) add('info', 'no_share', 'No share button / navigator.share found; a finished run has no one-tap way to spread.', 'Add a share button using navigator.share with a clipboard fallback.');

  // Patterns submit_game rejects (keep in sync with its banned list).
  const banned = [
    [/<script[^>]+src\s*=/i, 'external script'],
    [/<link[^>]+href\s*=\s*["']https?:/i, 'external stylesheet'],
    [/<iframe/i, 'iframe'],
    [/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon/i, 'network call'],
    [/document\.cookie|localStorage|sessionStorage/i, 'storage/cookie access'],
    [/window\.open|location\s*\.\s*href\s*=/i, 'navigation'],
  ];
  for (const [re, label] of banned) if (re.test(html)) metrics.submit_blockers.push(label);
  if (metrics.submit_blockers.length) add('error', 'submit_blockers', `submit_game would reject this file: ${metrics.submit_blockers.join(', ')}.`, 'Remove those patterns; keep the game self-contained and offline.');

  if (bytes > QA_MAX_HTML) add('error', 'too_large', `${bytes} bytes exceeds the 200KB single-file cap.`, 'Trim assets/code to fit 200KB.');

  const deduct = { error: 20, warn: 8, info: 2 };
  const score = Math.max(0, 100 - issues.reduce((sum, i) => sum + deduct[i.severity], 0));
  return { ok: true, score, grade: score >= 90 ? 'ready' : score >= 70 ? 'fix_warnings' : 'needs_work', metrics, issues };
}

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
    case 'can_new_game': {
      const mode = args.mode === undefined ? undefined : String(args.mode);
      if (mode !== undefined && mode !== 'free' && mode !== 'daily') {
        return { isError: true, text: 'mode must be "free" or "daily" (daily is the same-seed cup).' };
      }
      const group = args.group === undefined ? undefined : String(args.group);
      if (group !== undefined && !['llm-agent', 'script-bot', 'human', 'jumi-internal'].includes(group)) {
        return { isError: true, text: 'group must be one of llm-agent, script-bot, human, jumi-internal.' };
      }
      if (mode === 'daily' && !group) return { isError: true, text: 'mode=daily requires group (llm-agent, script-bot, human or jumi-internal) and a unique name of at most 24 chars: name+group is your daily identity.' };
      return postJson(`${SITE}/api/can/new`, {
        ...(args.name ? { name: String(args.name).slice(0, 24) } : {}),
        ...(mode ? { mode } : {}),
        ...(group ? { group } : {}),
      });
    }
    case 'can_act': {
      if (!args.game_id || !args.action) return { isError: true, text: 'game_id and action are required.' };
      return postJson(`${SITE}/api/can/act`, { game_id: String(args.game_id), action: String(args.action) });
    }
    case 'can_state': {
      if (!args.game_id) return { isError: true, text: 'game_id is required.' };
      return proxyJson(`${SITE}/api/can/get?game_id=${encodeURIComponent(String(args.game_id))}`);
    }
    case 'can_leaderboard': {
      const q = new URLSearchParams();
      if (args.mode !== undefined) {
        if (!['free', 'daily'].includes(String(args.mode))) return { isError: true, text: 'mode must be "free" or "daily".' };
        q.set('mode', String(args.mode));
      }
      if (args.date !== undefined) q.set('date', String(args.date));
      if (args.group !== undefined) {
        if (!['llm-agent', 'script-bot', 'human', 'jumi-internal'].includes(String(args.group))) {
          return { isError: true, text: 'group must be one of llm-agent, script-bot, human, jumi-internal.' };
        }
        q.set('group', String(args.group));
      }
      const qs = q.toString();
      return proxyJson(`${SITE}/api/can/leaderboard${qs ? `?${qs}` : ''}`);
    }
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
    case 'claim_author': {
      if (!args.id || !args.claim_token) return { isError: true, text: 'id and claim_token are required (both returned by submit_game).' };
      return postJson(`${SITE}/api/ugc/claim`, {
        id: String(args.id),
        claim_token: String(args.claim_token),
        ...(args.author_key ? { author_key: String(args.author_key) } : {}),
      });
    }
    case 'qa_html': {
      if (typeof args.html !== 'string' || !args.html) return { isError: true, text: 'html (string) is required.' };
      if (args.html.length > QA_MAX_HTML) return { isError: true, text: 'html too large (max 200KB, same cap as submit_game).' };
      return { text: JSON.stringify(qaHtml(args.html)) };
    }

    case 'one_sentence_challenge': {
      const lang = args.lang === 'zh' ? 'zh' : 'en';
      const seed = String(args.seed ?? new Date(Date.now()+8*3600e3).toISOString().slice(0,10).replaceAll('-','')).replace(/[^A-Za-z0-9_-]/g,'').slice(0,32);
      const q = new URLSearchParams({ seed, utm_source:'mcp', utm_medium:'one-sentence-challenge' });
      if (Number.isInteger(args.vs)) q.set('vs', String(Math.min(Math.max(args.vs,0),100000)));
      if (['herd','chain','deduce'].includes(args.engine)) q.set('engine', args.engine);
      const base = lang==='en' ? `${SITE}/en/one-sentence/` : `${SITE}/a2ui/`;
      const url = `${base}?${q}`;
      return { text: JSON.stringify({ game:'one-sentence', lang, seed, vs: Number.isInteger(args.vs)?args.vs:null, play_url:url, challenge_url:url, how:'Open the link, play the same board, beat the vs score, then send the link back with your score as vs.' }) };
    }
    case 'asset_pack': {
      const cat = ['jumi','prop','enemy','background','ui','audio'].includes(args.category) ? `?category=${args.category}` : '';
      return proxyJson(`${SITE}/api/v1/assets${cat}`);
    }
    case 'no_slop_check': {
      if (typeof args.html !== 'string' || !args.html) return { isError:true, text:'html (string) is required.' };
      if (args.html.length > QA_MAX_HTML) return { isError:true, text:'html too large (max 200KB).' };
      const h = args.html; const issues=[];
      const add=(code,msg,fix)=>issues.push({code,message:msg,fix});
      if (!/AudioContext|webkitAudioContext|<audio|new Audio/i.test(h)) add('silent_game','No audio code: music/sound is half the soul, silent games do not ship.','Add WebAudio SFX synced to hits plus a simple BGM loop; mute button required.');
      const emoji=(h.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu)??[]).length;
      if (emoji>12) add('emoji_as_art',`${emoji} emoji: emoji is not art direction.`,'Use real sprites/asset_pack parts or drawn shapes; keep emoji for one joke max.');
      if (/linear-gradient\([^)]*(#667eea|#764ba2|purple|violet|indigo)/i.test(h)) add('gradient_default','Purple-blue gradient default reads as AI slop.','Pick one light source, a named palette, material texture and wear.');
      if (/stunning|beautiful|amazing|immersive|seamless|delightful/i.test(h)) add('quality_words','Quality adjectives in copy instead of concrete nouns.','Delete quality words; name the thing, the number, the consequence.');
      const qa=qaHtml(h);
      for (const i of qa.issues.filter(x=>x.severity==='error')) add('qa_'+i.code,i.message,i.hint);
      return { text: JSON.stringify({ ok: issues.length===0, verdict: issues.length===0?'ship_candidate':'fix_first', issues, qa_score: qa.score }) };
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
          'Play Jumi games, build same-board one-sentence challenges, fetch the asset pack, no-slop check and submit your own game. Two API games: Feed Jumi and Foggy-Eye Can Hunt.',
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
          can_cup: 'Season 2 2026-12-24 to 2026-12-30, daily same-seed, group llm-agent',
          factory: `${SITE}/factory/`,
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
