// 退化模擬：與 index.html CORE 同常數。策略：閒置/亂拖/全貪/只接輕的/懂取捨
// 決策核心：濕毛巾 55 分但撕網 5 且斷連鎖；躲毛巾省網但落地淹水（6 件淹）。
const TYPES=[
 {id:'sock',p:.45,score:12,tear:1},
 {id:'shirt',p:.30,score:30,tear:2},
 {id:'towel',p:.25,score:55,tear:5}];
const HP=24,FLOOD=6,TIME=45,SPAWN=.8,WIN=360,NET_SPEED=430,FALL=1.5,W=390;
function rng(s){let x=s>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
function run(seed,policy){
 const rand=rng(seed);let hp=HP,miss=0,score=0,combo=0,caught=0,netX=W/2;const items=[];
 for(let i=0;i<Math.floor(TIME/SPAWN);i++){
   const r=rand();let acc=0,type=TYPES[0];
   for(const ty of TYPES){acc+=ty.p;if(r<acc){type=ty;break}}
   items.push({type,x:30+rand()*(W-60),landAt:(i+1)*SPAWN+FALL});
 }
 let prev=0;
 for(const it of items){
   const dt=it.landAt-prev;prev=it.landAt;let want=false;
   if(policy==='greedy')want=true;
   else if(policy==='light')want=it.type.id!=='towel';
   else if(policy==='smart')want=it.type.id!=='towel'||miss>=FLOOD-3||(hp>11&&combo>=3);
   else if(policy==='random')want=rand()<.5;
   if(policy==='random')netX=30+rand()*(W-60);
   else if(want){const mm=NET_SPEED*dt*.88;const d=it.x-netX;netX+=Math.max(-mm,Math.min(mm,d));}
   if(want&&Math.abs(it.x-netX)<=44){
     caught++;
     if(it.type.id==='towel'){score+=it.type.score;combo=0}
     else{combo++;score+=it.type.score+Math.min(combo,10)*3}
     hp-=it.type.tear;
     if(score>=WIN)return{win:true,score,caught,miss};
     if(hp<=0)return{win:false,score,caught,miss};
   }else{combo=0;miss++;if(miss>=FLOOD)return{win:false,score,caught,miss};}
 }
 return{win:score>=WIN,score,caught,miss};
}
for(const policy of['idle','random','greedy','light','smart']){
 let wins=0,score=0,caught=0;const N=4000;
 for(let i=0;i<N;i++){const r=run(20261229+i*7919,policy);if(r.win)wins++;score+=r.score;caught+=r.caught}
 console.log(policy,'win%',(wins/N*100).toFixed(1),'avgScore',Math.round(score/N),'avgCaught',(caught/N).toFixed(1));
}
