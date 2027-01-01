// 上限模擬：與 index.html 同常數同公式。
// 得分 = 道分 × (0.4 + 1.6·exp(-2.2·(誤差/半徑)²)) × (1 + 0.3×連中前數)，12 圈打完結算，無截斷。
// 新手：隨機選道、不算提前量、執行誤差 σ=20px、偏好近道。高手：金鴨沒潛水丟金鴨、潛水丟四道，
// 提前量算準（鴨漂移+水流），執行誤差 σ=14px。
const LANES=[
 {y:428,v:22,cur:8,score:15,r:36},
 {y:358,v:34,cur:18,score:25,r:34},
 {y:288,v:50,cur:32,score:40,r:32},
 {y:218,v:72,cur:52,score:65,r:30},
 {y:148,v:102,cur:80,score:100,r:28}];
const RINGS=12,W=390;
function rng(s){let x=s>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
function gauss(rand){let u=0,v=0;while(!u)u=rand();while(!v)v=rand();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function flight(lane){return .45+lane*.16}
function play(rand,strategy){
  const ducks=LANES.map(l=>({x:40+rand()*(W-80),...l}));
  let score=0,combo=0,bestErr=null;
  for(let i=0;i<RINGS;i++){
    const goldUnder=rand()<.45;
    let lane,aimX,aimY,sigma;
    if(strategy==='novice'){
      lane=[0,0,1,1,2,2,3,4][Math.floor(rand()*8)];aimX=ducks[lane].x;aimY=LANES[lane].y;sigma=20;
    }else{ // expert
      lane=goldUnder?3:4;const d=ducks[lane],t=flight(lane);
      aimX=d.x-d.v*t-d.cur*t;aimY=d.y;sigma=14;
    }
    const t=flight(lane);
    const landX=aimX+LANES[lane].cur*t+gauss(rand)*sigma;
    const landY=aimY+gauss(rand)*sigma;
    let best=null,bestDist=1e9;
    ducks.forEach((d,li)=>{
      if(li===4&&goldUnder)return;
      const dist=Math.hypot(landX-(d.x-d.v*t),landY-d.y);
      if(dist<=d.r&&(!best||d.score>best.score)){best=d;bestDist=dist;}
    });
    if(best){
      const err=bestDist/best.r;
      score+=Math.round(best.score*(0.4+1.6*Math.exp(-2.2*err*err))*(1+0.3*combo));
      combo++;if(bestErr===null||bestDist<bestErr)bestErr=bestDist;
    }else combo=0;
    for(const d of ducks){d.x-=d.v*1.1;if(d.x<-40)d.x=W+40;}
  }
  return {score,bestErr};
}
function median(a){a.sort((x,y)=>x-y);return a[Math.floor(a.length/2)]}
const N=4000,out={};
for(const s of['novice','expert']){
  const rand=rng(20270101);const scores=[];
  for(let i=0;i<N;i++)scores.push(play(rand,s).score);
  out[s]={median:median(scores),avg:scores.reduce((a,b)=>a+b,0)/N,p90:scores.sort((a,b)=>a-b)[Math.floor(N*.9)]};
  console.log(s,'median',out[s].median,'avg',out[s].avg.toFixed(1),'p90',out[s].p90);
}
console.log('median gap',(out.expert.median/Math.max(1,out.novice.median)).toFixed(2)+'x');
