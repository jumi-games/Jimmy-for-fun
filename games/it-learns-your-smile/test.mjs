// 退化模擬：8 輪、距離 4、序列長 3,3,4,4,5,5,6,6、第3輪起偷改 p=.7
// 策略：random 亂按 / idle 閒置 / alwaysAccept 永遠認了 / alwaysAccuse 永遠質疑 / skilled 熟練
const LEN = r => 3 + Math.floor((r - 1) / 2);
function sim(strategy, n = 6000) {
  let wins = 0;
  for (let g = 0; g < n; g++) {
    let dist = 4, sniffs = 3;
    for (let r = 1; r <= 8 && dist > 0; r++) {
      const len = LEN(r);
      // 複誦階段
      let repeatOk;
      if (strategy === 'random') repeatOk = Math.random() < Math.pow(1 / 4, len);
      else if (strategy === 'idle') repeatOk = false; // 超時
      else if (strategy === 'skilled') repeatOk = Math.random() < Math.pow(0.94, len);
      else repeatOk = Math.random() < Math.pow(0.94, len); // 認了/質疑派記性同熟練，差在判斷
      if (!repeatOk) { dist--; continue; }
      // 重播偷改階段
      const altered = r >= 3 && Math.random() < 0.7;
      let accuse;
      if (strategy === 'alwaysAccept') accuse = false;
      else if (strategy === 'alwaysAccuse') accuse = true;
      else if (strategy === 'random') accuse = Math.random() < 0.5;
      else { // skilled：後期輪次用聞聞看（3 次全知），其餘憑記憶判斷 85%
        if (sniffs > 0 && r >= 5) { sniffs--; accuse = altered; }
        else accuse = Math.random() < 0.8 ? altered : !altered;
      }
      if (accuse !== altered) dist--; // 認了偷改 / 冤枉它，都往前一步
    }
    if (dist > 0) wins++;
  }
  return wins / n;
}
const out = {};
for (const s of ['random', 'idle', 'alwaysAccept', 'alwaysAccuse', 'skilled'])
  console.log(s, (out[s] = sim(s) * 100).toFixed(1) + '%');
if (!(out.random < 5 && out.idle === 0 && out.alwaysAccept < 35 && out.alwaysAccuse < 35 && out.skilled > 50)) {
  console.error('FAIL degenerate'); process.exit(1);
}
console.log('PASS');
