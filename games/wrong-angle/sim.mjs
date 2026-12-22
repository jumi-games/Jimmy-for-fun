// 難度曲線模擬 v2: 鏡像 index.html ROUNDS 表
// 模型: 熟練玩家每回合「看對人」機率 = f(overshoot 角度, 反應窗, 假動作, 昏暗)
// 這是設計校準模型, 不是真人量測; 真人難度未量測, 誠實標記。
const ROUNDS = [
 {speed:.46, over:.62, react:2.30, fake:0,  dim:0},
 {speed:.56, over:.54, react:2.05, fake:0,  dim:.08},
 {speed:.64, over:.47, react:1.85, fake:.7, dim:.16},
 {speed:.72, over:.41, react:1.65, fake:.8, dim:.34},
 {speed:.80, over:.36, react:1.50, fake:1,  dim:.42},
 {speed:.88, over:.31, react:1.36, fake:1,  dim:.52},
 {speed:.97, over:.28, react:1.28, fake:1,  dim:.64},
 {speed:1.08,over:.24, react:1.25, fake:1,  dim:.76},
];
// 判讀成功率: 角度差越大越好認 (logistic), 反應窗越短越易超時, 假動作/昏暗扣分
function pCatch(c, skill){ // skill 0..1
  const angle = 1/(1+Math.exp(-(c.over-.30)*9));        // over .62->.95, .21->.31
  const time  = 1/(1+Math.exp(-(c.react-1.05)*3.2));    // react 2.3->.98, 1.08->.52
  let p = .25 + .75*angle*time;
  p -= c.fake*.05 + c.dim*.07;
  p = p*(0.55+0.45*skill) + skill*.12;
  return Math.min(.985, Math.max(.05, p));
}
function play(strategy, skill=.8){
  let lives=3;
  for(let r=0;r<8;r++){
    const c=ROUNDS[r], wrong=Math.floor(Math.random()*4);
    if(strategy==='guess-early'){ lives--; }                       // 證據前亂指必扣
    else if(strategy==='always-first'){ if(wrong!==0) lives--; }
    else if(strategy==='random-after'){ if(Math.random()<.75) lives--; }
    else if(strategy==='skilled'){ if(Math.random()>pCatch(c,skill)) lives--; }
    if(lives<=0) return {win:false, diedAt:r+1};
  }
  return {win:lives>0, diedAt:0};
}
const N=60000;
for(const [name,skill] of [['guess-early',0],['always-first',0],['random-after',0],
                           ['skilled',.5],['skilled',.8],['skilled',1]]){
  let wins=0; const deaths=Array(9).fill(0);
  for(let i=0;i<N;i++){ const r=play(name,skill); if(r.win)wins++; else deaths[r.diedAt]++; }
  console.log(`${name} skill=${skill}: win ${(wins/N*100).toFixed(1)}%  deaths/round ${deaths.slice(1).join('/')}`);
}
console.log('per-round pCatch skilled.8:', ROUNDS.map(c=>pCatch(c,.8).toFixed(2)).join(' '));
console.log('per-round pCatch skilled.5:', ROUNDS.map(c=>pCatch(c,.5).toFixed(2)).join(' '));
