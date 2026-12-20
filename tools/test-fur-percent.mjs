import { createRequire } from 'module';
const L = createRequire(import.meta.url)('../games/fur-percent/logic.js');
let fail = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; };
// 剪切幾何：中間一刀對半、邊緣一刀只削小塊、沒切到不扣
let r = L.applySlash([-0.5, 0.5], 0, 0);
ok(Math.abs(L.pct(r.interval) - 50) < 0.01, 'center slash halves fur: ' + L.pct(r.interval));
r = L.applySlash([-0.5, 0.5], 0, 0.30);
ok(L.pct(r.interval) > 88 && L.pct(r.interval) < 96, 'edge slash shaves small piece: ' + L.pct(r.interval).toFixed(1));
r = L.applySlash([-0.5, 0.5], 0, 0.9);
ok(r.lost === 0 && L.pct(r.interval) === 100, 'miss loses nothing');
// 排程：六區間招式齊、種子決定論
const s1 = L.makeSchedule('2026-12-20'), s2 = L.makeSchedule('2026-12-20');
ok(JSON.stringify(s1) === JSON.stringify(s2), 'same seed same scissors');
const kinds = new Set(s1.map(s => s.kind));
ok(['single','double','grid','trick','final'].every(k => kinds.has(k)), 'all zone kinds present: ' + [...kinds].join(','));
const trickLines = s1.filter(s=>s.kind==='trick').flatMap(s=>s.lines);
ok(trickLines.some(l=>l.feint) && trickLines.some(l=>l.invisible), 'trick zone has feint + invisible');
ok(L.moveSpeed(100) < L.moveSpeed(20), 'shaved cat runs faster: ' + L.moveSpeed(100) + ' -> ' + L.moveSpeed(20).toFixed(2));
ok(s1.length >= 28 && s1.length <= 42, 'slash count sane: ' + s1.length);
ok(s1.every(s => s.warn >= 0.55), 'every slash telegraphed >=0.55s');
// 退化策略必慘（20 種子平均）
const seeds = Array.from({length:20},(_,i)=>'seed'+i);
const avg = pol => seeds.reduce((a,s)=>a+L.simulate(s,pol).pct,0)/seeds.length;
const idle = avg(()=>0), edge = avg(()=>0.85), wiggle = avg(t=>Math.sin(t*3)>0?0.8:-0.8);
ok(idle < 22, 'idle avg fur <22%: ' + idle.toFixed(1));
ok(edge < 22, 'edge-hug avg fur <22%: ' + edge.toFixed(1));
ok(wiggle < 32, 'wiggle avg fur <32%: ' + wiggle.toFixed(1));
// 認真閃（看預告線、速度上限 1.9）要能保住大部分毛：逐步模擬真實移動
function humanSim(seed){
  const sched = L.makeSchedule(seed); let iv=[-0.5,0.5], x=0, t=0, idx=0, active=null;
  const dt=1/60;
  while(t<L.DURATION){
    t+=dt;
    if(!active && idx<sched.length && t>=sched[idx].t-sched[idx].warn){
      active=sched[idx]; active._aimX=x; active._lines=L.resolveLines(active,x);
    }
    if(active){
      // 找最近的安全位置（看不見區只能猜反方向）
      let target=x;
      if(active._lines[0].invisible) target = active._lines[0].p>0?-0.6:0.6;
      else if(active._lines[0].feint && t>=active.t-active.warn*0.35 && !active._shifted){
        active._shifted=true; active._lines=L.finalLines(active, active._aimX);
      }
      else{ let bs=1e9;
        for(let cx=-0.92;cx<=0.92;cx+=0.02){ let safe=true;
          for(const ln of active._lines){const pl=(ln.p-cx)/L.BODY_W; if(pl>iv[0]+0.015&&pl<iv[1]-0.015)safe=false;}
          if(safe&&Math.abs(cx-x)<bs){bs=Math.abs(cx-x);target=cx;} } }
      const mv=L.moveSpeed(L.pct(iv))*dt; x+=Math.max(-mv,Math.min(mv,target-x));
      if(t>=active.t){ for(const ln of active._lines) iv=L.applySlash(iv,x,ln.p).interval; active=null; idx++; }
    }
    if(L.pct(iv)<10) return L.pct(iv);
  }
  return L.pct(iv);
}
const humanAvg = seeds.reduce((a,s)=>a+humanSim(s),0)/seeds.length;
ok(humanAvg > 62, 'skilled dodge avg fur >62%: ' + humanAvg.toFixed(1));
console.log(fail ? `FAIL ${fail}` : 'ALL PASS');
process.exit(fail ? 1 : 0);
