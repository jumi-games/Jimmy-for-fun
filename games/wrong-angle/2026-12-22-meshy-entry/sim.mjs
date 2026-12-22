// 退化策略模擬: 亂猜 / 永遠點第一個 / 等證據再點(假設反應成功率 p)
// 規則鏡像 index.html: 8 回合, 3 命; 證據前指認扣命; 證據後點錯扣命; 撐完 8 回合且命>0 勝
function play(strategy, pReact=0.85){
  let lives=3;
  for(let round=1; round<=8; round++){
    const wrong=Math.floor(Math.random()*4);
    if(strategy==='guess-early'){ lives--; if(lives<=0) return false; continue; } // 證據前亂指必扣命, 該回合不算抓到但繼續? 遊戲中回合繼續; 保守模型: 每回合只指一次
    if(strategy==='always-first'){ if(wrong!==0) lives--; }
    if(strategy==='wait-and-react'){ if(Math.random()>pReact) lives--; } // 反應窗內沒點中/點錯
    if(lives<=0) return false;
  }
  return lives>0;
}
for(const [name,p] of [['guess-early',0],['always-first',0],['wait-and-react',0.7],['wait-and-react',0.85],['wait-and-react',0.95]]){
  let wins=0; const N=100000;
  for(let i=0;i<N;i++) if(play(name,p)) wins++;
  console.log(`${name} p=${p}: win ${(wins/N*100).toFixed(2)}% (${wins}/${N})`);
}
