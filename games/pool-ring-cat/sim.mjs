// 退化模擬：與 index.html 同常數。策略差別只在選道與預判，執行誤差同量級。
const LANES=[ // y, duckSpeed(向左), current(向右推圈), score, radius
 {y:428,v:22,cur:8,score:15,r:36},
 {y:358,v:34,cur:18,score:25,r:34},
 {y:288,v:50,cur:32,score:40,r:32},
 {y:218,v:72,cur:52,score:65,r:30},
 {y:148,v:102,cur:80,score:100,r:28}];
const RINGS=12,WIN=300,W=390;
function rng(s){let x=s>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
function gauss(rand){let u=0,v=0;while(!u)u=rand();while(!v)v=rand();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function flight(lane){return .45+lane*.16} // 丟越遠飛越久
function play(rand,strategy){
  const ducks=LANES.map(l=>({x:40+rand()*(W-80),...l}));
  let score=0;
  for(let i=0;i<RINGS;i++){
    if(strategy==='idle')break;
    let lane,aimX,aimY,goldUnder=false;
    if(strategy==='random'){lane=Math.floor(rand()*5);aimX=rand()*W;aimY=120+rand()*340;}
    else{
      goldUnder=rand()<.45;
      lane=strategy==='near'?0:strategy==='greedy'?4:(goldUnder?3:(i%3===2?4:2+(i%2))); // smart: 金鴨潛水就改丟四道
      const d=ducks[lane],t=flight(lane);
      // 預判：鴨子向左漂、圈被水流向右推，瞄準點要扣掉兩者
      aimX=d.x-d.v*t-d.cur*t; aimY=d.y;
    }
    const t=flight(lane);
    const landX=aimX+LANES[lane].cur*t+gauss(rand)*(10+lane*5), landY=aimY+gauss(rand)*(10+lane*8);
    // 落點判定：對每一道鴨子（飛到該道時間近似用目標道時間）算距離
    let best=null;
    ducks.forEach((d,li)=>{
      const dx=landX-(d.x-d.v*t), dy=landY-d.y;
      if(li===4&&goldUnder) return; if(Math.hypot(dx,dy)<=d.r&&(!best||d.score>best.score))best=d;
    });
    if(best)score+=best.score;
    // 鴨子繼續漂一回合
    for(const d of ducks){d.x-=d.v*1.1;if(d.x<-40)d.x=W+40;}
  }
  return score;
}
for(const s of['idle','random','near','greedy','smart']){
  const rand=rng(2026122915);let wins=0,total=0;const N=4000;
  for(let i=0;i<N;i++){const sc=play(rand,s);total+=sc;if(sc>=WIN)wins++;}
  console.log(s,'avg',(total/N).toFixed(1),'win%',(wins/N*100).toFixed(1));
}
