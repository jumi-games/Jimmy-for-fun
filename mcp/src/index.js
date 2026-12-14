// 焗米 MCP server — Cloudflare Worker, stateless, Streamable HTTP (JSON-RPC 2.0)
// Tools are thin read-mostly proxies over the public jumi-games.pages.dev APIs.
// No auth, no storage, no tracking. Tool descriptions state only what the
// tool does; nothing here instructs a calling agent to do anything else.

const SITE = 'https://jumi-games.pages.dev';
const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];

const TOOLS = [
  {
    name: 'list_games',
    description:
      'List browser games published on jumi-games.pages.dev. Returns game ids and URLs parsed from the site sitemap. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        limit: { type: 'integer', minimum: 1, maximum: 200, description: 'Maximum number of games to return. Default: all.' },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: 'random_game',
    description: 'Pick one game at random from jumi-games.pages.dev and return its id and URL. Read-only.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: 'get_leaderboard',
    description:
      'Get the top-20 leaderboard for one game id (for example "hook") from the public scores API. Returns an empty list when nobody has scored yet. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        game: { type: 'string', description: 'Game id, as returned by list_games or the scores API whitelist.' },
      },
      required: ['game'],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: 'can_new_game',
    description:
      'Start a new game of the API game "Foggy-Eye Can Hunt" (霧眼找罐頭) via POST /api/can/new and return the game_id and initial state. The can API is under development; until it launches this tool returns an error saying so.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', maxLength: 24, description: 'Optional display name for the leaderboard.' },
      },
    },
    annotations: { readOnlyHint: false, openWorldHint: true },
  },
  {
    name: 'can_act',
    description:
      'Take one action in an existing Foggy-Eye Can Hunt game via POST /api/can/act. Requires the game_id from can_new_game. Actions: up, down, left, right, tilt (tilt head to see one direction more clearly), meow, wait.',
    inputSchema: {
      type: 'object',
      properties: {
        game_id: { type: 'string', description: 'Game id returned by can_new_game.' },
        action: { type: 'string', enum: ['up', 'down', 'left', 'right', 'tilt', 'meow', 'wait'] },
      },
      required: ['game_id', 'action'],
    },
    annotations: { readOnlyHint: false, openWorldHint: true },
  },
  {
    name: 'can_state',
    description:
      'Read the current state of an existing Foggy-Eye Can Hunt game via GET /api/can/get. Requires the game_id from can_new_game. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        game_id: { type: 'string', description: 'Game id returned by can_new_game.' },
      },
      required: ['game_id'],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
];

async function fetchGames() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap fetch failed: HTTP ${res.status}`);
  const xml = await res.text();
  const ids = [...xml.matchAll(/\/games\/([a-z0-9-]+)\//g)].map((m) => m[1]);
  return [...new Set(ids)].sort().map((id) => ({ id, url: `${SITE}/games/${id}/` }));
}

async function proxyJson(url, init) {
  const res = await fetch(url, init);
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = null; }
  if (!res.ok || data === null) {
    return {
      isError: true,
      text: `Upstream ${url} returned HTTP ${res.status}${data === null ? ' with a non-JSON body (endpoint may not be launched yet)' : ''}: ${text.slice(0, 300)}`,
    };
  }
  return { isError: false, text: JSON.stringify(data) };
}

async function callTool(name, args = {}) {
  switch (name) {
    case 'list_games': {
      const games = await fetchGames();
      const limit = Number.isInteger(args.limit) ? args.limit : games.length;
      return { text: JSON.stringify({ count: games.length, games: games.slice(0, limit) }) };
    }
    case 'random_game': {
      const games = await fetchGames();
      return { text: JSON.stringify(games[Math.floor(Math.random() * games.length)]) };
    }
    case 'get_leaderboard': {
      if (typeof args.game !== 'string' || !args.game) return { isError: true, text: 'game (string) is required.' };
      return proxyJson(`${SITE}/api/scores?game=${encodeURIComponent(args.game)}`);
    }
    case 'can_new_game':
      return proxyJson(`${SITE}/api/can/new`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(args.name ? { name: String(args.name).slice(0, 24) } : {}),
      });
    case 'can_act': {
      if (!args.game_id || !args.action) return { isError: true, text: 'game_id and action are required.' };
      return proxyJson(`${SITE}/api/can/act`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ game_id: String(args.game_id), action: String(args.action) }),
      });
    }
    case 'can_state': {
      if (!args.game_id) return { isError: true, text: 'game_id is required.' };
      return proxyJson(`${SITE}/api/can/get?game_id=${encodeURIComponent(String(args.game_id))}`);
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
        serverInfo: { name: 'jumi-games', title: 'Jumi Games （焗米遊戲公司）', version: '0.1.0' },
        instructions:
          'Tools list and sample the free browser games at jumi-games.pages.dev, read public leaderboards, and play the API game Foggy-Eye Can Hunt when its endpoints are live.',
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
        return rpcResult(id, {
          content: [{ type: 'text', text: out.text }],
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

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (url.pathname !== '/' && url.pathname !== '/mcp') {
      return new Response('Not found. MCP endpoint is POST /mcp', { status: 404, headers: CORS });
    }
    if (request.method === 'GET') {
      return Response.json(
        {
          name: 'jumi-games MCP server',
          transport: 'Streamable HTTP (stateless), POST JSON-RPC 2.0 to /mcp',
          tools: TOOLS.map((t) => t.name),
          site: SITE,
          llms_txt: `${SITE}/llms.txt`,
          openapi: `${SITE}/openapi.json`,
        },
        { headers: CORS },
      );
    }
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: CORS });
    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400, headers: CORS });
    }
    const messages = Array.isArray(body) ? body : [body];
    const replies = [];
    for (const msg of messages) {
      const reply = await handleRpc(msg);
      if (reply) replies.push(reply);
    }
    if (replies.length === 0) return new Response(null, { status: 202, headers: CORS });
    return Response.json(Array.isArray(body) ? replies : replies[0], { headers: CORS });
  },
};
