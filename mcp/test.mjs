// Local tests for the MCP worker handler. No network: only methods that do
// not call upstream, plus rate-limit and validation paths with mock bindings.
// Run: node mcp/test.mjs
import worker, { qaHtml } from './src/index.js';

let pass = 0;
let fail = 0;
function check(label, cond, extra = '') {
  if (cond) { pass++; console.log(`ok - ${label}`); }
  else { fail++; console.log(`FAIL - ${label} ${extra}`); }
}

const post = (body, env) =>
  worker.fetch(
    new Request('https://example.test/mcp', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'cf-connecting-ip': '203.0.113.7' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
    env,
  );
const allow = { limit: async () => ({ success: true }) };
const deny = { limit: async () => ({ success: false }) };

// initialize negotiates a known protocol version
let res = await post({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } }, {});
let json = await res.json();
check('initialize', res.status === 200 && json.result.protocolVersion === '2025-03-26' && json.result.serverInfo.version === '0.7.0');

// tools/list exposes the game tools with clean descriptions
res = await post({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, {});
json = await res.json();
const names = json.result.tools.map((t) => t.name);
check('tools/list has 21 tools', names.length === 21, names.join(','));
for (const n of ['start_game', 'act', 'game_state', 'leaderboard', 'can_new_game', 'can_act', 'can_leaderboard', 'list_games', 'submit_game', 'submission_status', 'list_my_games', 'game_stats', 'update_game', 'claim_author', 'qa_html','one_sentence_challenge','asset_pack','no_slop_check']) {
  check(`tool ${n} present`, names.includes(n));
}
const act = json.result.tools.find((t) => t.name === 'act');
check('act enum', JSON.stringify(act.inputSchema.properties.action.enum) === JSON.stringify(['feed', 'rub', 'play', 'forage', 'nap', 'meow']));

// list_games union counting: homepage cards + sitemap games without a card
const realFetch = globalThis.fetch;
globalThis.fetch = async (url) => {
  if (String(url).endsWith('/sitemap.xml')) {
    return new Response(
      '<urlset><url><loc>https://jumi-games.pages.dev/games/alpha/</loc></url>' +
        '<url><loc>https://jumi-games.pages.dev/games/half-sugar/</loc></url></urlset>',
    );
  }
  return new Response(
    '<a class="card" href="games/alpha/" data-cat="game"></a>' +
      '<a class="card" href="daily-can/" data-pin="1" data-cat="game"></a>' +
      '<a class="card" href="comics/ep1/" data-cat="comic"></a>',
  );
};
res = await post({ jsonrpc: '2.0', id: 20, method: 'tools/call', params: { name: 'list_games', arguments: {} } }, {});
json = await res.json();
const listed = json.result.structuredContent;
check(
  'list_games union counts',
  listed.count === 4 &&
    listed.counts.homepage_works === 3 &&
    listed.counts.sitemap_games === 2 &&
    listed.counts.not_on_homepage === 1 &&
    listed.counts.total === 4 &&
    listed.counts.by_category.game === 3 &&
    listed.counts.by_category.comic === 1,
  JSON.stringify(listed.counts),
);
check(
  'list_games flags off-homepage game',
  listed.games.some((g) => g.id === 'half-sugar' && g.on_homepage === false && g.category === 'game'),
);
let randomAlwaysGame = true;
for (let i = 0; i < 20; i++) {
  res = await post({ jsonrpc: '2.0', id: 21 + i, method: 'tools/call', params: { name: 'random_game', arguments: {} } }, {});
  json = await res.json();
  if (json.result.structuredContent.category !== 'game') randomAlwaysGame = false;
}
check('random_game only picks category=game', randomAlwaysGame);
globalThis.fetch = realFetch;

// unknown tool / method / bad JSON
res = await post({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'nope' } }, {});
json = await res.json();
check('unknown tool -32602', json.error?.code === -32602);
res = await post('{bad json', {});
check('parse error 400', res.status === 400);
res = await post({ jsonrpc: '2.0', method: 'notifications/initialized' }, {});
check('notification 202', res.status === 202);

// validation happens before any upstream call
res = await post({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'act', arguments: {} } }, {});
json = await res.json();
check('act without session_id isError', json.result.isError === true);

// rate limits: overall limiter denial -> 429; start limiter only gates starts
res = await post({ jsonrpc: '2.0', id: 5, method: 'tools/list' }, { MCP_LIMITER: deny, START_LIMITER: allow });
check('overall rate limit 429', res.status === 429 && res.headers.get('retry-after') === '60');
res = await post(
  { jsonrpc: '2.0', id: 6, method: 'tools/call', params: { name: 'start_game', arguments: {} } },
  { MCP_LIMITER: allow, START_LIMITER: deny },
);
check('start rate limit 429', res.status === 429);
res = await post({ jsonrpc: '2.0', id: 7, method: 'tools/list' }, { MCP_LIMITER: allow, START_LIMITER: deny });
check('tools/list not gated by start limiter', res.status === 200);

// oversized body and batch
res = await post('x'.repeat(300000), {});
check('oversized body 413', res.status === 413);
res = await post(Array.from({ length: 21 }, (_, i) => ({ jsonrpc: '2.0', id: i, method: 'ping' })), {});
check('batch >20 rejected', res.status === 400);

// GET info
res = await worker.fetch(new Request('https://example.test/mcp'), {});
json = await res.json();
check('GET info lists tools + openapi', json.tools.includes('start_game') && json.openapi.endsWith('/openapi.json'));


// --- v0.6.0: can daily cup, claim_author, qa_html (fresh IP: own rate buckets) ---
const postIp = (body, ip = '203.0.113.99', env = {}) =>
  worker.fetch(
    new Request('https://example.test/mcp', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip },
      body: JSON.stringify(body),
    }),
    env,
  );
res = await post({ jsonrpc: '2.0', id: 39, method: 'tools/list' }, {});
json = await res.json();
const canTool = json.result.tools.find((t) => t.name === 'can_new_game');
check('can_new_game mode/group enums',
  JSON.stringify(canTool.inputSchema.properties.mode.enum) === JSON.stringify(['free', 'daily']) &&
  canTool.inputSchema.properties.group.enum.includes('llm-agent'));
const qaTool = json.result.tools.find((t) => t.name === 'qa_html');
check('qa_html read-only, closed-world', qaTool.annotations.readOnlyHint === true && qaTool.annotations.openWorldHint === false);

let forwarded2 = null;
globalThis.fetch = async (url, init) => { forwarded2 = { url: String(url), body: init?.body ? JSON.parse(init.body) : null }; return new Response(JSON.stringify({ ok: true })); };
res = await postIp({ jsonrpc: '2.0', id: 40, method: 'tools/call', params: { name: 'can_new_game', arguments: { name: 'cup-bot', mode: 'daily', group: 'llm-agent' } } });
json = await res.json();
check('can_new_game daily forwards mode+group', forwarded2?.url.endsWith('/api/can/new') && forwarded2.body.mode === 'daily' && forwarded2.body.group === 'llm-agent' && forwarded2.body.name === 'cup-bot' && json.result.isError === false);
forwarded2 = null;
res = await postIp({ jsonrpc: '2.0', id: 41, method: 'tools/call', params: { name: 'can_new_game', arguments: { name: 'cup-bot', mode: 'daily' } } });
json = await res.json();
check('can_new_game daily without group rejected locally', json.result.isError === true && forwarded2 === null);
res = await postIp({ jsonrpc: '2.0', id: 42, method: 'tools/call', params: { name: 'can_new_game', arguments: { mode: 'cup' } } });
json = await res.json();
check('can_new_game bad mode rejected (backend has daily/free only)', json.result.isError === true && forwarded2 === null);
res = await postIp({ jsonrpc: '2.0', id: 43, method: 'tools/call', params: { name: 'can_leaderboard', arguments: { mode: 'daily', date: 'today', group: 'llm-agent' } } });
check('can_leaderboard daily query', forwarded2?.url.includes('/api/can/leaderboard?mode=daily&date=today&group=llm-agent'), forwarded2?.url);
res = await postIp({ jsonrpc: '2.0', id: 44, method: 'tools/call', params: { name: 'claim_author', arguments: { id: 'g-123', claim_token: 'tok' } } });
json = await res.json();
check('claim_author forwards to /api/ugc/claim', forwarded2?.url.endsWith('/api/ugc/claim') && forwarded2.body.id === 'g-123' && forwarded2.body.claim_token === 'tok' && json.result.isError === false);
forwarded2 = null;
res = await postIp({ jsonrpc: '2.0', id: 45, method: 'tools/call', params: { name: 'claim_author', arguments: { id: 'g-123' } } });
json = await res.json();
check('claim_author without claim_token rejected locally', json.result.isError === true && forwarded2 === null);
globalThis.fetch = realFetch;
res = await postIp(
  { jsonrpc: '2.0', id: 46, method: 'tools/call', params: { name: 'claim_author', arguments: { id: 'g-1', claim_token: 't' } } },
  '203.0.113.100', { MCP_LIMITER: allow, START_LIMITER: deny },
);
check('claim_author gated by strict start limiter', res.status === 429);

const goodGame = `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>接罐頭</title></head>
<body><h1>接罐頭</h1><p>點畫面移動焗米，接住罐頭！</p><canvas id="c" width="360" height="480"></canvas>
<button id="start">開始</button><button id="share">分享</button>
<script>let score=0;const c=document.getElementById('c');
c.addEventListener('pointerdown',e=>{score++;});
document.getElementById('start').addEventListener('click',()=>{score=0;});
document.getElementById('share').addEventListener('click',()=>navigator.share({title:'接罐頭'}));
</script></body></html>`;
res = await postIp({ jsonrpc: '2.0', id: 50, method: 'tools/call', params: { name: 'qa_html', arguments: { html: goodGame } } });
json = await res.json();
const good = json.result.structuredContent;
check('qa_html good game scores ready, no errors',
  good.score >= 90 && good.grade === 'ready' && !good.issues.some((i) => i.severity === 'error') &&
  good.metrics.has_start_button && good.metrics.has_share && good.metrics.canvas === 1 &&
  good.metrics.script_parse_method === 'function-parse',
  JSON.stringify(good.issues));

const badGame = `<html><head><title>x</title><script src="https://evil.example/x.js"></script></head>
<body><p>${'說明'.repeat(900)}</p><script>function broken( { return 1; </script></body></html>`;
res = await postIp({ jsonrpc: '2.0', id: 51, method: 'tools/call', params: { name: 'qa_html', arguments: { html: badGame } } });
json = await res.json();
const bad = json.result.structuredContent;
const badCodes = bad.issues.map((i) => i.code);
check('qa_html bad game flags viewport/text-wall/external/syntax/start',
  ['no_viewport', 'text_wall', 'external_resources', 'script_syntax', 'no_start_button', 'submit_blockers'].every((c) => badCodes.includes(c)) &&
  bad.score < 70 && bad.metrics.external_resources[0].url.includes('evil.example') &&
  bad.metrics.submit_blockers.includes('external script'),
  badCodes.join(','));

// balance-scan fallback (Workers runtime disallows new Function)
const fbBad = qaHtml('<html><body><script>if (x) { go(); </script></body></html>', { allowFunction: false });
check('qa fallback scanner catches unbalanced script',
  fbBad.issues.some((i) => i.code === 'script_syntax_heuristic') && fbBad.metrics.script_parse_method === 'balance-scan');
const fbGood = qaHtml(goodGame.replace("score++;", "score++; c.title = `score ${score} {ok}`;"), { allowFunction: false });
check('qa fallback scanner passes template literals',
  !fbGood.issues.some((i) => i.code.startsWith('script_syntax')), JSON.stringify(fbGood.issues));

res = await postIp({ jsonrpc: '2.0', id: 52, method: 'tools/call', params: { name: 'qa_html', arguments: { html: 'x'.repeat(200001) } } });
json = await res.json();
check('qa_html oversized html rejected', json.result.isError === true);
res = await postIp({ jsonrpc: '2.0', id: 53, method: 'tools/call', params: { name: 'qa_html', arguments: {} } });
json = await res.json();
check('qa_html without html rejected', json.result.isError === true);

// in-isolate limiter: bursts of ping batches eventually hit 429 in-process
let saw429 = false;
for (let i = 0; i < 8 && !saw429; i++) {
  res = await post(Array.from({ length: 20 }, (_, j) => ({ jsonrpc: '2.0', id: j, method: 'ping' })), {});
  if (res.status === 429) saw429 = true;
}
check('in-isolate burst limit eventually 429', saw429);

// submit_game validation: rejects external script, forwards clean game to /api/ugc/submit
res = await post({ jsonrpc: '2.0', id: 30, method: 'tools/call', params: { name: 'submit_game', arguments: { title: 'x', author: 'y', rights_declared: true, html: '<html><script src="https://evil.example/x.js"></script></html>' } } }, {});
json = await res.json();
check('submit_game rejects external script', json.result.isError === true);
let forwarded = null;
globalThis.fetch = async (url, init) => { forwarded = { url: String(url), body: JSON.parse(init.body) }; return new Response(JSON.stringify({ ok: true, status: 'pending_review' })); };
res = await post({ jsonrpc: '2.0', id: 31, method: 'tools/call', params: { name: 'submit_game', arguments: { title: '接罐頭', author: 'tester', rights_declared: true, html: '<!doctype html><html><body>game</body></html>', source: 'copilot' } } }, {});
json = await res.json();
check('submit_game forwards to review queue', forwarded?.url.endsWith('/api/ugc/submit') && forwarded.body.source === 'other' && forwarded.body.rights_declared === true && json.result.isError === false);
globalThis.fetch = realFetch;
console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
