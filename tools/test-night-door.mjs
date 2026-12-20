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
console.log('test-night-door ALL PASS (random wins ' + wins + '/50)');
