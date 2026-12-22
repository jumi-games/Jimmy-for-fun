// 退化模擬：10 夜、信任 3。亂指 vs 讀變形 vs 永遠等滿
function sim(strategy, n = 4000) {
  let wins = 0;
  for (let g = 0; g < n; g++) {
    let trust = 3;
    for (let round = 1; round <= 10 && trust > 0; round++) {
      const dur = Math.max(4200, 9500 - round * 550);
      let pCorrect;
      if (strategy === 'random') pCorrect = 1 / 3;
      else if (strategy === 'waitfull') pCorrect = 0; // 等變明顯=它已到面前
      else { // skilled: 在 65% 時限讀變形，後期變形更晚
        const morphAt = Math.pow(0.65, 1.6) * (1 - round * 0.03);
        pCorrect = Math.min(0.96, 0.45 + morphAt * 0.9);
      }
      if (Math.random() > pCorrect) trust--;
    }
    if (trust > 0) wins++;
  }
  return wins / n;
}
for (const s of ['random', 'waitfull', 'skilled']) console.log(s, (sim(s) * 100).toFixed(1) + '%');
const r = sim('random'), w = sim('waitfull'), k = sim('skilled');
if (!(r < 0.25 && w === 0 && k > 0.45)) { console.error('FAIL degenerate'); process.exit(1); }
console.log('PASS');
