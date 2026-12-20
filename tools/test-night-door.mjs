import assert from 'node:assert';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ND = require('../games/night-door/logic.js');

function play(seed, policy) {
  const deck = ND.makeNight(seed);
  let s = ND.newState();
  for (const v of deck) {
    if (s.over) break;
    s = ND.resolve(s, v, policy(v)).state;
  }
  return ND.finish(s, 15);
}
// deck shape: 24 visitors, exactly 15 good / 9 bad, windows shrink
for (const seed of ['2026-12-20', '2026-12-21', 'x', 'agnes']) {
  const deck = ND.makeNight(seed);
  assert.equal(deck.length, 24, seed);
  assert.equal(deck.filter(v => v.kind === 'good').length, 15, seed);
  assert.equal(deck.filter(v => v.kind === 'bad').length, 9, seed);
  assert.ok(deck[0].windowMs > deck[23].windowMs, 'window shrinks');
  assert.ok(deck[23].windowMs >= 1400, 'last window still readable');
  // same seed = same night (challenge fairness)
  assert.deepEqual(ND.makeNight(seed).map(v => v.id), deck.map(v => v.id));
  // degenerate strategies must lose
  assert.equal(play(seed, () => true).won, false, 'always-open must lose ' + seed);
  assert.equal(play(seed, () => false).won, false, 'never-open must lose ' + seed);
  // perfect read wins 15/15
  const perfect = play(seed, v => v.kind === 'good');
  assert.equal(perfect.won, true, seed);
  assert.equal(perfect.saved, 15, seed);
  // one miss = 14/15 replay hook, still dawn
  let missed = false;
  const oneMiss = play(seed, v => {
    if (v.kind === 'good' && !missed) { missed = true; return false; }
    return v.kind === 'good';
  });
  assert.equal(oneMiss.saved, 14, seed);
  assert.equal(oneMiss.won, true, seed);
}
// random play rarely perfect (sanity, deterministic seeds)
let wins = 0;
for (let i = 0; i < 50; i++) {
  let n = i * 7919;
  const rnd = () => ((n = (n * 1103515245 + 12345) % 2147483648) / 2147483648);
  if (play('r' + i, () => rnd() < 0.5).won) wins++;
}
assert.ok(wins < 25, 'random should usually lose, wins=' + wins);
// 不洩題：決策前顯示的 look 不得含真身字眼，且同外觀要跨好壞（看名字猜不到）
for (const v of ND.POOL) {
  assert.ok(v.look, v.id + ' missing look');
  assert.ok(!/假|影子|小偷|壞|淋濕|沒叮咚|沒戴/.test(v.look), v.id + ' look leaks: ' + v.look);
}
for (const look of ['阿嬤', '外送員', '小孩']) {
  const kinds = new Set(ND.POOL.filter(v => v.look === look).map(v => v.kind));
  assert.deepEqual([...kinds].sort(), ['bad', 'good'], look + ' must span good+bad');
}
// 貓不洩題：真/假焗米外觀名必須相同，頁面渲染也不得分真假（舊版真貓照片、假貓 emoji，一眼分）
const catLooks = new Set(ND.POOL.filter(v => v.cat).map(v => v.look));
assert.equal(catLooks.size, 1, 'cat visitors must share one look: ' + [...catLooks]);
import { readFileSync } from 'node:fs';
const nightHtml = readFileSync(new URL('../games/night-door/index.html', import.meta.url), 'utf8');
assert.ok(!/v\.cat&&!v\.fake/.test(nightHtml), 'cat rendering must not branch on fake');
console.log('test-night-door ALL PASS (random wins ' + wins + '/50)');
