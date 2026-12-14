// 《霧眼找罐頭》三隻基準 bot：隨機 / 貪婪 / 歪頭派
// 本機引擎模擬： node tools/can_bots.mjs [局數]        （預設每隻 200 局調平衡）
// 線上 API 實測： node tools/can_bots.mjs 20 --online [baseUrl]  （每隻 20 局真打 API）
// bot 只用公開狀態（visible_cells/scent/legal_actions）決策，不偷看盤面。
import { createGame, applyAction, publicState } from '../functions/_lib/can-game.js';

const DIRS = { move_north: [0, -1], move_south: [0, 1], move_east: [1, 0], move_west: [-1, 0] };
const DIR_NAME = { north: 'move_north', south: 'move_south', east: 'move_east', west: 'move_west' };
function mulberry(a) {
  return () => {
    a = (a + 0x6D2B79F5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const adj = (s, c) => Math.abs(c.x - s.position.x) + Math.abs(c.y - s.position.y) === 1;
function moveToward(s, tx, ty, avoid = new Set()) {
  const opts = s.legal_actions.filter(a => DIRS[a]).map(a => {
    const [dx, dy] = DIRS[a];
    const x = s.position.x + dx, y = s.position.y + dy;
    return { a, d: Math.abs(tx - x) + Math.abs(ty - y), bad: avoid.has(`${x},${y}`), seen: s.visited.includes(`${x},${y}`) };
  }).sort((p, q) => (p.bad - q.bad) || (p.d - q.d) || (p.seen - q.seen));
  return opts[0]?.a;
}
function explore(s, avoid = new Set()) {
  // 往沒去過的格走，並朝 scent 方向偏；全去過就朝 scent
  const want = DIR_NAME[s.scent.direction.replace(/north|south|east|west/g, m => m)] // 粗方向
    || ['north', 'south', 'east', 'west'].map(d => DIR_NAME[d]).find(a => s.scent.direction.includes(a.slice(5)));
  const opts = s.legal_actions.filter(a => DIRS[a]).map(a => {
    const [dx, dy] = DIRS[a];
    const x = s.position.x + dx, y = s.position.y + dy;
    return { a, bad: avoid.has(`${x},${y}`), seen: s.visited.includes(`${x},${y}`), want: a === want ? 0 : 1 };
  }).sort((p, q) => (p.bad - q.bad) || (p.seen - q.seen) || (p.want - q.want));
  return opts[0]?.a || 'meow';
}

export function makeBot(kind, seedInt) {
  const rand = mulberry(seedInt);
  let sinceTilt = 99;
  const memCans = new Map(), memDogs = new Set(), memHumans = new Map(), meowedAt = new Set();
  return function decide(s) {
    sinceTilt += 1;
    if (kind === 'random') return s.legal_actions[Math.floor(rand() * s.legal_actions.length)];
    const clear = s.visible_cells.filter(c => c.clarity === 'clear');
    // 歪頭派記地圖：清楚看過的罐/狗/人不會忘（真 agent 本來就會記）
    if (kind === 'tilt') {
      for (const c of clear) {
        const k = `${c.x},${c.y}`;
        if (c.content === 'can') memCans.set(k, c); else memCans.delete(k);
        if (c.content === 'dog') memDogs.add(k);
        if (c.content === 'human') memHumans.set(k, c); else memHumans.delete(k);
      }
      memCans.delete(`${s.position.x},${s.position.y}`);
      memHumans.delete(`${s.position.x},${s.position.y}`);
    }
    const avoid = new Set([
      ...memDogs,
      ...clear.filter(c => c.content === 'dog').map(c => `${c.x},${c.y}`),
      ...s.visible_cells.filter(c => c.clue === 'growl').map(c => `${c.x},${c.y}`),
    ]);
    const knownCans = [...memCans.values()].sort((a, b) =>
      (Math.abs(a.x - s.position.x) + Math.abs(a.y - s.position.y))
      - (Math.abs(b.x - s.position.x) + Math.abs(b.y - s.position.y)));
    const clearCan = clear.find(c => c.content === 'can') || knownCans[0];
    if (clearCan) { const a = moveToward(s, clearCan.x, clearCan.y, avoid); if (a) return a; }
    const smell = s.visible_cells.find(c => c.clue === 'can_smell' && adj(s, c));
    if (smell) { const a = moveToward(s, smell.x, smell.y, avoid); if (a) return a; }
    const humanNear = clear.some(c => c.content === 'human'
      && Math.abs(c.x - s.position.x) + Math.abs(c.y - s.position.y) <= 2)
      || s.visible_cells.some(c => c.clue === 'human_voice');
    if (kind === 'tilt') {
      const memHumanNear = [...memHumans.values()].some(c =>
        Math.abs(c.x - s.position.x) + Math.abs(c.y - s.position.y) <= 2);
      const posKey = `${s.position.x},${s.position.y}`;
      if ((humanNear || memHumanNear) && s.hunger > 25 && !meowedAt.has(posKey)) {
        meowedAt.add(posKey); memHumans.clear(); return 'meow';
      }
      // 歪頭派：沒目標且氣味弱/冷卻到就買資訊，用清楚視野+記憶避狗找罐
      if (sinceTilt >= 4 && s.steps_left > 4) { sinceTilt = 0; return 'tilt_head'; }
      return explore(s, avoid);
    }
    // 貪婪：不歪頭、不叫，聞到就衝，否則朝氣味探索（會踩狗、會被模糊線索騙）
    return explore(s, avoid);
  };
}

async function runLocal(kind, n) {
  const scores = [], cans = [], endings = {};
  for (let i = 0; i < n; i++) {
    const s = createGame(`bot-${kind}-${i}`);
    const bot = makeBot(kind, 1000 + i * 7);
    let pub = publicState(s, 'local', kind, 'hash');
    while (!s.finished) {
      const a = bot(pub);
      const r = applyAction(s, a);
      if (!r.ok) throw new Error(`illegal ${a} ${JSON.stringify(pub.legal_actions)}`);
      pub = publicState(s, 'local', kind, 'hash', r.events);
    }
    scores.push(s.score); cans.push(s.cans_found);
    endings[s.ending] = (endings[s.ending] || 0) + 1;
  }
  return summarize(kind, scores, cans, endings);
}
async function runOnline(kind, n, base) {
  const scores = [], cans = [], endings = {};
  async function one(i) {
    const bot = makeBot(kind, 5000 + i * 13);
    let res = await fetch(`${base}/api/can/new`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: `bot-${kind}` }),
    });
    let s = await res.json();
    if (!s.ok) throw new Error(`new failed ${res.status} ${JSON.stringify(s)}`);
    while (!s.finished) {
      const a = bot(s);
      res = await fetch(`${base}/api/can/${s.game_id}/act`, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: a }),
      });
      s = await res.json();
      if (!s.ok) throw new Error(`act ${a} failed ${res.status} ${JSON.stringify(s)}`);
    }
    console.log(`  ${kind} #${i + 1} score=${s.score} cans=${s.cans_found} ending=${s.ending} game=${s.game_id}`);
    return s;
  }
  // 10 局平行（非同步回合本來就允許；仍在限流內）
  for (let i = 0; i < n; i += 10) {
    const batch = await Promise.all(
      Array.from({ length: Math.min(10, n - i) }, (_, k) => one(i + k)));
    for (const s of batch) {
      scores.push(s.score); cans.push(s.cans_found);
      endings[s.ending] = (endings[s.ending] || 0) + 1;
    }
  }
  return summarize(kind, scores, cans, endings);
}
function summarize(kind, scores, cans, endings) {
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  const sd = Math.sqrt(avg(scores.map(v => (v - avg(scores)) ** 2)));
  return { kind, n: scores.length, avg_score: +avg(scores).toFixed(1), sd: +sd.toFixed(1),
    min: Math.min(...scores), max: Math.max(...scores), avg_cans: +avg(cans).toFixed(2), endings, scores };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const n = parseInt(process.argv[2] || '200', 10);
  const online = process.argv.includes('--online');
  const base = process.argv.find(a => a.startsWith('http')) || 'https://jumi-games.pages.dev';
  console.log(online ? `線上 API ${base} 每隻 ${n} 局` : `本機引擎每隻 ${n} 局`);
  const rows = [];
  for (const kind of ['random', 'greedy', 'tilt']) {
    rows.push(online ? await runOnline(kind, n, base) : await runLocal(kind, n));
  }
  console.log('\nbot      n   avg_score  sd     min   max   avg_cans  endings');
  for (const r of rows) {
    console.log(`${r.kind.padEnd(8)} ${String(r.n).padEnd(3)} ${String(r.avg_score).padEnd(10)} ${String(r.sd).padEnd(6)} ${String(r.min).padEnd(5)} ${String(r.max).padEnd(5)} ${String(r.avg_cans).padEnd(9)} ${JSON.stringify(r.endings)}`);
  }
  console.log('JSON ' + JSON.stringify(rows.map(({ scores, ...r }) => r)));
}
