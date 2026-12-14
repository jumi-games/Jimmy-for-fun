// 《霧眼找罐頭》Foggy-Eyes Can Hunt — 純引擎（設計部爪爪 / 工程部壩壩）
// 7x7、不完全資訊：平常只看鄰近格（Chebyshev 半徑1）的模糊線索；
// tilt_head 花一步換半徑2清楚視野（只維持該次回應）；meow 高風險賭人類/狗。
// 伺服器算分、seed 先承諾 hash 後揭露；本檔純函數，Node 可直接測/bot 模擬。

export const SIZE = 7;
export const MAX_STEPS = 40;
export const ACTIONS = ['move_north', 'move_south', 'move_east', 'move_west', 'tilt_head', 'meow', 'wait'];
// MCP/OpenAPI 別名（A 組契約）：up/down/left/right/tilt 對映到正式動作名
export const ACTION_ALIASES = { up: 'move_north', down: 'move_south', left: 'move_west', right: 'move_east', tilt: 'tilt_head' };
const DELTA = { move_north: [0, -1], move_south: [0, 1], move_east: [1, 0], move_west: [-1, 0] };
export const RULES = {
  size: SIZE, max_steps: MAX_STEPS, cans: 5, dogs: 3, humans: 2,
  coords: 'x:0-6 east, y:0-6 south (move_north = y-1)',
  view: 'normal: radius1 fuzzy clues; after tilt_head: radius2 exact contents for that response only',
  scoring: { can: 100, human_gift: 70, dog_bite: -50, tilt_head: -3, meow: -5, all_cans_bonus_per_step_left: 2 },
  hunger: 'start 40, +3/step, can -22, gift -22, >=100 starved game over',
  meow: 'humans within Manhattan 2: 75% gift (once each, then leaves); dogs within 2: 55% chase -50',
};

function rngFrom(seedInt) { // mulberry32，state 可序列化續跑
  let a = seedInt >>> 0;
  return {
    next() {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    state: () => a >>> 0,
  };
}
export function seedToInt(seed) {
  let h = 2166136261;
  for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function createGame(seed) {
  const rng = rngFrom(seedToInt(seed));
  const start = { x: 0, y: 6 };
  const cells = [];
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    if (Math.abs(x - start.x) + Math.abs(y - start.y) <= 1) continue; // 起點鄰格安全
    cells.push({ x, y });
  }
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rng.next() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  const take = n => cells.splice(0, n);
  return {
    seed, rng_state: rng.state(),
    position: { ...start }, step: 0, hunger: 40, score: 0,
    cans: take(5), dogs: take(3), humans: take(2),
    cans_found: 0, gifts: 0, dog_bites: 0, tilts: 0, meows: 0,
    visited: [`${start.x},${start.y}`],
    finished: false, ending: null, clear_view: false,
    log: ['喵？（霧霧的，罐頭在哪？飯呢？）'],
  };
}

const key = p => `${p.x},${p.y}`;
const at = (list, x, y) => list.some(p => p.x === x && p.y === y);

export function legalActions(s) {
  if (s.finished) return [];
  const out = [];
  for (const [a, [dx, dy]] of Object.entries(DELTA)) {
    const x = s.position.x + dx, y = s.position.y + dy;
    if (x >= 0 && x < SIZE && y >= 0 && y < SIZE) out.push(a);
  }
  out.push('tilt_head', 'meow', 'wait');
  return out;
}

// 模糊線索：用 (seed,step,x,y) 雜湊決定誤報，同一回應內穩定、不可由玩家操控
function fuzzyClue(s, x, y) {
  const r = rngFrom(seedToInt(`${s.seed}:${s.step}:${x},${y}`)).next();
  if (at(s.cans, x, y)) return r < 0.8 ? 'can_smell' : 'something';
  if (at(s.dogs, x, y)) return r < 0.8 ? 'growl' : 'something';
  if (at(s.humans, x, y)) return r < 0.8 ? 'human_voice' : 'something';
  return r < 0.85 ? 'empty' : 'something';
}
function contentAt(s, x, y) {
  if (at(s.cans, x, y)) return 'can';
  if (at(s.dogs, x, y)) return 'dog';
  if (at(s.humans, x, y)) return 'human';
  return 'empty';
}

export function visibleCells(s) {
  const radius = s.clear_view ? 2 : 1;
  const out = [];
  for (let y = Math.max(0, s.position.y - radius); y <= Math.min(SIZE - 1, s.position.y + radius); y++) {
    for (let x = Math.max(0, s.position.x - radius); x <= Math.min(SIZE - 1, s.position.x + radius); x++) {
      if (x === s.position.x && y === s.position.y) continue;
      out.push(s.clear_view
        ? { x, y, content: contentAt(s, x, y), clarity: 'clear' }
        : { x, y, clue: fuzzyClue(s, x, y), clarity: 'fuzzy' });
    }
  }
  return out;
}

function scent(s) {
  if (!s.cans.length) return { nearest_can: 'none', direction: 'unknown' };
  let best = null, bd = 99;
  for (const c of s.cans) {
    const d = Math.abs(c.x - s.position.x) + Math.abs(c.y - s.position.y);
    if (d < bd) { bd = d; best = c; }
  }
  const ns = best.y < s.position.y ? 'north' : best.y > s.position.y ? 'south' : '';
  const ew = best.x > s.position.x ? 'east' : best.x < s.position.x ? 'west' : '';
  return {
    nearest_can: bd <= 1 ? 'strong' : bd <= 3 ? 'faint' : 'trace',
    // 霧眼只給粗方向：歪頭（clear_view）才給完整方向，平常只給主軸
    direction: bd > 3 && !s.clear_view ? 'unknown'
      : s.clear_view ? [ns, ew].filter(Boolean).join('') || 'here'
      : (Math.abs(best.x - s.position.x) >= Math.abs(best.y - s.position.y) ? ew : ns) || 'here',
  };
}

function finish(s, ending, msgs) {
  s.finished = true; s.ending = ending;
  if (ending === 'all_cans') {
    const bonus = (MAX_STEPS - s.step) * 2;
    s.score += bonus;
    msgs.push(`🏆 五罐全找到！剩 ${MAX_STEPS - s.step} 步獎勵 +${bonus}。吃飽了，喵。`);
  } else if (ending === 'starved') msgs.push('🚨「飯呢？！飯呢？！」餓到叫不動了，遊戲結束。');
  else msgs.push(`⏰ ${MAX_STEPS} 步用完。找到 ${s.cans_found}/5 罐。「罐頭呢？」`);
}

export function applyAction(s, action) {
  const msgs = [];
  if (s.finished) return { ok: false, error: 'game_finished', events: msgs };
  if (!legalActions(s).includes(action)) return { ok: false, error: 'illegal_action', events: msgs };
  const rng = rngFrom(s.rng_state);
  s.step += 1;
  s.clear_view = false;
  s.hunger += 3;

  if (DELTA[action]) {
    const [dx, dy] = DELTA[action];
    s.position = { x: s.position.x + dx, y: s.position.y + dy };
    if (!s.visited.includes(key(s.position))) s.visited.push(key(s.position));
    const { x, y } = s.position;
    if (at(s.cans, x, y)) {
      s.cans = s.cans.filter(p => !(p.x === x && p.y === y));
      s.cans_found += 1; s.score += 100; s.hunger -= 22;
      msgs.push(`🥫 找到罐頭！(${s.cans_found}/5) +100，埋頭狂吃。`);
    } else if (at(s.dogs, x, y)) {
      s.dog_bites += 1; s.score -= 50; s.hunger += 6;
      msgs.push('🐕 狗！張牙舞爪逃開，被追著咬了一口。-50');
    } else if (at(s.humans, x, y)) {
      msgs.push('🧍 有人類！蹭蹭蹭。meow 一聲可能有罐頭喔。');
    } else msgs.push('喵。（霧霧的，什麼都沒有）');
  } else if (action === 'wait') {
    msgs.push('🐱 趴著等。肚子咕嚕咕嚕。（飢餓照漲）');
  } else if (action === 'tilt_head') {
    s.tilts += 1; s.score -= 3; s.clear_view = true;
    msgs.push('🐱 歪頭換角度看——這一回合看得清楚一點（半徑2）。-3');
  } else if (action === 'meow') {
    s.meows += 1; s.score -= 5;
    msgs.push('📣「喵——！飯呢？！」叫超大聲。-5');
    const near = p => Math.abs(p.x - s.position.x) + Math.abs(p.y - s.position.y) <= 2;
    for (const h of [...s.humans]) {
      if (!near(h)) continue;
      if (rng.next() < 0.75) {
        s.humans = s.humans.filter(p => p !== h);
        s.gifts += 1; s.score += 70; s.hunger -= 22;
        msgs.push('🧍🥫 人類被吵到，開了一罐給你！+70');
      } else msgs.push('🧍 人類看了你一眼，裝沒聽到。');
    }
    for (const d of s.dogs) {
      if (!near(d)) continue;
      if (rng.next() < 0.55) {
        s.dog_bites += 1; s.score -= 50; s.hunger += 6;
        msgs.push('🐕 狗被叫聲引來了！追著咬。-50');
      } else msgs.push('🐕 遠處有狗叫，沒過來。好險。');
    }
  }
  s.rng_state = rng.state();
  s.hunger = Math.max(0, Math.min(100, s.hunger));

  if (s.cans_found >= 5) finish(s, 'all_cans', msgs);
  else if (s.hunger >= 100) finish(s, 'starved', msgs);
  else if (s.step >= MAX_STEPS) finish(s, 'time_up', msgs);
  s.log = [...s.log, `步${s.step} [${action}] ${msgs.join(' ')}`].slice(-14);
  return { ok: true, events: msgs };
}

export function taipeiToday(now = new Date()) {
  return new Date(now.getTime() + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

export function publicState(s, gameId, name, seedHash, events, opts = {}) {
  const meta = s.meta || null; // daily 局: {mode, group, date_taipei, seed_label, attempt}
  // daily 同種子: 當日完賽若立刻 reveal, 第一個完賽者就把整天盤面洩給後面所有人。
  // 故 daily 局 seed 延到台北日期翻日後才揭露; 當日只給 seed_hash 承諾。
  const today = opts.today_taipei || taipeiToday();
  const revealHeld = !!(meta && meta.mode === 'daily' && today <= meta.date_taipei);
  // daily 局翻日後才完成不計入當日分榜 (seed 已揭露, 開卷考不算); 未完賽先講明。
  const boardExpired = !!(meta && meta.mode === 'daily' && !s.finished && today > meta.date_taipei);
  const out = {
    ok: true, game: 'foggy-can', version: '0.1',
    game_id: gameId, name,
    ...(meta ? { mode: meta.mode, group: meta.group, date_taipei: meta.date_taipei,
      seed_label: meta.seed_label, attempt: meta.attempt,
      attempts_left_today: Math.max(0, 3 - meta.attempt) } : { mode: 'free' }),
    step: s.step, max_steps: MAX_STEPS, steps_left: MAX_STEPS - s.step,
    position: s.position, hunger: s.hunger, score: s.score,
    cans_found: s.cans_found, cans_total: 5, gifts: s.gifts,
    dog_bites: s.dog_bites, tilts: s.tilts, meows: s.meows,
    view: s.clear_view ? 'clear_radius2' : 'fuzzy_radius1',
    visible_cells: visibleCells(s),
    scent: scent(s),
    visited: s.visited,
    legal_actions: legalActions(s),
    finished: s.finished, ending: s.ending,
    seed_hash: seedHash,
    ...(events ? { events } : {}),
    ...(boardExpired ? { board_expired: true } : {}),
    log: s.log,
    hint: s.finished
      ? (revealHeld
        ? '遊戲結束。當日同種子公平: seed 台北翻日後才揭露驗證 seed_hash，先記下 game_id 對帳。'
        : '遊戲結束，seed 已揭露可驗證 seed_hash。POST /api/can/new 再來一局。')
      : boardExpired
        ? '這局的台北日期已翻日：完成也不計入當日分榜（seed 已揭露）。可練完，或開今日 daily，喵。'
        : `下一步：POST /api/can/${gameId}/act {"action":"${legalActions(s)[0] || 'meow'}"}`,
  };
  if (s.finished && revealHeld) {
    out.reveal_pending = { seed_label: meta.seed_label, reveal_after_taipei_date: meta.date_taipei,
      verify: 'after Taipei midnight, GET this game again: sha256(reveal.seed) must equal seed_hash' };
  } else if (s.finished) {
    // 承諾後揭露：seed + 完整盤面，任何人可重算 seed_hash 與佈局驗證伺服器沒作弊
    out.reveal = {
      seed: s.seed,
      board: { cans_left: s.cans, dogs: s.dogs, humans_left: s.humans },
      verify: 'sha256(seed) must equal seed_hash; board layout is deterministic from seed',
    };
  }
  return out;
}
