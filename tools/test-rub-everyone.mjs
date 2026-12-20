import {createRequire} from 'module';const L=createRequire(import.meta.url)('../games/rub-everyone/logic.js');
function run(policy,seed){const s=L.create(seed),rng=L.mulberry(seed*7+1);for(let i=0;i<75*30&&!s.over;i++)L.step(s,policy(s,rng),1/30,rng);return s}
let idle=0,rand=0,smart=0;const N=60;
for(let seed=1;seed<=N;seed++){
 if(run(()=>({x:0,y:0}),seed).win)idle++;
 if(run((s,r)=>({x:r()*2-1,y:r()*2-1,meow:r()<.01}),seed).win)rand++;
 if(run(s=>{let h=s.humans.filter(h=>h.cool<=0).sort((a,b)=>Math.hypot(a.x-s.cat.x,a.y-s.cat.y)-Math.hypot(b.x-s.cat.x,b.y-s.cat.y))[0]||s.humans[0];
   let dx=h.x-s.cat.x,dy=h.y-s.cat.y;const vd=Math.hypot(s.cat.x-s.vac.x,s.cat.y-s.vac.y);
   if(vd<110){dx+=(s.cat.x-s.vac.x)*2;dy+=(s.cat.y-s.vac.y)*2}const m=Math.hypot(dx,dy)||1;return{x:dx/m,y:dy/m}},seed).win)smart++;}
console.log({idleWins:idle,randomWins:rand,smartWins:smart,N});
if(idle>0||rand>N*.25||smart<N*.4){console.error('FAIL balance');process.exit(1)}
console.log('test-rub-everyone ALL PASS');
