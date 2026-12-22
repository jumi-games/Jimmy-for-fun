import{createRequire}from"module";import fs from"fs";
const html=fs.readFileSync(new URL("./index.html",import.meta.url),"utf8");
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const m={exports:{}};new Function("module","exports",js)(m,m.exports);
const{createGame,tick,cue}=m.exports;
function run(seed,strategy){const g=createGame(seed);let hold=false,t=0,phase=0;
 while(g.state==="play"&&t<300){const dt=1/60;t+=dt;phase+=dt;
  hold=strategy(g,hold,phase,dt);
  tick(g,dt,hold);}
 return g.state==="won"}
const strategies={
 alwaysHold:()=>true,
 alwaysOpen:()=>false,
 rapidTap:(g,h,p)=>Math.floor(p*6)%2===0,
 fixedRhythm:(g,h,p)=>p%4<3,               // 固定呼嚕3秒睜1秒
 fixedLong:(g,h,p)=>p%7<6,
 cueReader:(g,h)=>{ // 讀震動：強了就睜眼瞪，瞪0.6秒再閉；假氣配會騙到一部分
   if(h)return cue(g).total<0.74;
   return g.openTime>0.6;},
 cueReaderCareful:(g,h)=>{ // 分辨真假：假圈穩定、真圈脈衝——用 isFake 模擬學會的人（打折：30%看錯）
   if(h){const c=cue(g);return c.total<0.74||(c.isFake&&g.rng()<0.7)}
   return g.openTime>0.6;},
};
let fail=0;
for(const[name,s]of Object.entries(strategies)){
 let wins=0;const N=300;
 for(let i=0;i<N;i++)if(run(1000+i*7,s))wins++;
 console.log(name,wins+"/"+N,Math.round(wins/N*100)+"%");
 if(["alwaysHold","alwaysOpen","rapidTap"].includes(name)&&wins>0){console.log("FAIL degenerate wins:",name);fail=1}
 if(name==="cueReaderCareful"&&wins/N<0.35){console.log("FAIL skilled too low");fail=1}
}
console.log(fail?"FAIL":"ALL PASS");process.exit(fail);
