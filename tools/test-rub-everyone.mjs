import {createRequire} from 'module';const L=createRequire(import.meta.url)('../games/rub-everyone/logic.js');
function run(policy,seed){const s=L.create(seed),rng=L.mulberry(seed*7+1);for(let i=0;i<90*30&&!s.over;i++)L.step(s,policy(s,rng),1/30,rng);return s}
const nearest=s=>s.humans.filter(h=>h.cool<=0).sort((a,b)=>Math.hypot(a.x-s.cat.x,a.y-s.cat.y)-Math.hypot(b.x-s.cat.x,b.y-s.cat.y))[0];
function smart(s){
 const vd=Math.hypot(s.cat.x-s.vac.x,s.cat.y-s.vac.y);
 if(vd<95){let dx=s.cat.x-s.vac.x,dy=s.cat.y-s.vac.y+40;const m=Math.hypot(dx,dy)||1;return{x:dx/m,y:dy/m}}
 if(s.session>=0){const h=s.humans[s.session],t=L.TYPES[h.row];
  if(s.carry>=2||h.patience<t.patience*.45){let dx=s.cat.x-h.x,dy=s.cat.y-h.y;if(Math.abs(dx)<20)dx=60;const m=Math.hypot(dx,dy)||1;return{x:dx/m,y:dy/m}}
  const dx=h.x-s.cat.x,dy=h.y-s.cat.y,d=Math.hypot(dx,dy)||1;
  return d>34?{x:dx/d*.55,y:dy/d*.55}:{x:0,y:0}}
 let best=null,bs=-1e9;
 for(const h of s.humans){if(h.cool>0)continue;const t=L.TYPES[h.row];
  const d=Math.hypot(h.x-s.cat.x,h.y-s.cat.y),hv=Math.hypot(h.x-s.vac.x,h.y-s.vac.y);
  const score=t.charge*100-t.drain*4-d*.25+Math.min(hv,160)*.2+(h.patience/t.patience)*20;
  if(score>bs){bs=score;best=h}}
 if(!best)return{x:0,y:0};
 const dx=best.x-s.cat.x,dy=best.y-s.cat.y,d=Math.hypot(dx,dy)||1;
 const spd=best.type==='scared'&&d<110?.5:1;
 return{x:dx/d*spd,y:dy/d*spd}}
let idle=0,rand=0,meow=0,greedy=0,smartWins=0;const N=60;
for(let seed=1;seed<=N;seed++){
 if(run(()=>({x:0,y:0}),seed).win)idle++;
 if(run((s,r)=>({x:r()*2-1,y:r()*2-1}),seed).win)rand++;
 if(run((s,r)=>({x:r()*2-1,y:r()*2-1,meow:true}),seed).win)meow++;
 if(run(s=>{const h=nearest(s);if(!h)return{x:0,y:0};const dx=h.x-s.cat.x,dy=h.y-s.cat.y,m=Math.hypot(dx,dy)||1;return{x:dx/m,y:dy/m}},seed).win)greedy++;
 if(run(smart,seed).win)smartWins++;}
console.log({idleWins:idle,randomWins:rand,meowSpamWins:meow,greedyStayWins:greedy,smartWins,N});
if(idle>0||rand>0||meow>0||greedy>N*.1||smartWins<N*.6){console.error('FAIL balance');process.exit(1)}
console.log('test-rub-everyone ALL PASS');
