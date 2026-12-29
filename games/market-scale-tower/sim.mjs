// 退化模擬：與 index.html 同常數。策略分層才算有決策。
const ITEMS=[
 {id:'cabbage',w:450,p:35,wid:150},{id:'pumpkin',w:600,p:45,wid:160},
 {id:'potato',w:300,p:18,wid:110},{id:'corn',w:250,p:25,wid:120},
 {id:'eggplant',w:200,p:22,wid:115},{id:'carrot',w:180,p:20,wid:100},
 {id:'tomato',w:120,p:30,wid:80},{id:'mushroom',w:90,p:40,wid:75},
 {id:'chili',w:40,p:15,wid:55}];
const TARGETS=[1000,1300,1600],TOLR=0.07,SKIPS=4,LEAN_MAX=30;
function rng(s){let x=s>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
function queue(rand){const q=[];for(let i=0;i<40;i++)q.push(ITEMS[Math.floor(rand()*ITEMS.length)]);return q;}
function play(seed,strategy){
 const rand=rng(seed),q=queue(rand);let qi=0,skips=SKIPS,score=0;
 for(const T of TARGETS){
  const tol=Math.max(60,T*TOLR);let W=0,P=0,torque=0,n=0,done=false,returns=0,fee=0;
  while(!done){
   const it=q[qi++];
   if(strategy==='idle'){done=true;break;}
   if(strategy==='light'&&it.w>200){ // 只疊輕的：重的跳過，跳過用完就結帳
     if(skips>0){skips--;continue;} break; }
   if(strategy==='smart'){
     if(W>=T-tol&&W<=T+tol)break;               // 進紅區就收
     if(W+it.w>T+tol){ if(skips>0){skips--;continue;} break; } // 會超重就跳過/收
   }
   if(strategy==='greedy'&&W>T+tol)break; // 貪：超重才停（已拒買）
   // 放下：smart 對準中心小誤差，random 亂放，greedy/light 中等誤差
   const err=strategy==='smart'?(rand()+rand()-1)*14
     :strategy==='random'?(rand()*2-1)*95:(rand()+rand()-1)*38;
   W+=it.w;P+=it.p;torque+=it.w*err;n++;
   const lean=Math.abs(torque/W);
   if(lean>LEAN_MAX-n*1.6){P=0;done=true;break;}        // 塔倒整籃歸零
   if(W>T+tol){returns++;if(returns>2){P=0;done=true;break;}W-=it.w;P-=it.p;torque-=it.w*err;n--;fee+=10;continue;} // 超重退回扣10,第3次拒買
   if(strategy==='random'&&rand()<0.25)break;     // 亂玩隨便結帳
   if(n>=14)break;
  }
  if(strategy!=='idle'&&P>0){
   if(W>=T-tol&&W<=T+tol)score+=P+Math.round(30*(1-Math.abs(W-T)/tol));
   else if(W<T-tol)score+=Math.round(P*(W/T)*0.8);
   score-=fee;
  }
 }
 return score;
}
for(const s of ['idle','random','light','greedy','smart']){
 let sum=0,wins=0;const N=4000;
 for(let i=0;i<N;i++){const v=play(20261229+i*7,s);sum+=v;if(v>=450)wins++;}
 console.log(s,(sum/N).toFixed(1),'win%',(wins/N*100).toFixed(1));
}
