import {readFileSync} from 'fs';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const core=html.split('/*CORE-START*/')[1].split('/*CORE-END*/')[0];
const {N,MAXP,targetOf,bandOf}=new Function(core+';return{N,MAXP,targetOf,bandOf}')();
let s=12345;const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
const cells=[...Array(N*N).keys()];
function play(strat){
  const target=targetOf(Math.floor(rnd()*1e9));let cand=new Set(cells),probed=new Set();
  for(let i=0;i<MAXP;i++){
    let p;
    if(strat==='idle')return false;
    if(strat==='random')p=cells.filter(c=>!probed.has(c))[Math.floor(rnd()*(N*N-probed.size))];
    else if(strat==='pattern')p=cells[(i*7)%(N*N)];
    else{ // skilled: min worst-case bucket, guess when <=2 candidates
      if(cand.size<=2)p=[...cand][Math.floor(rnd()*cand.size)];
      else{let best=1e9;for(const c of cells){if(probed.has(c))continue;const bk={};for(const t of cand)bk[bandOf(c,t)]=(bk[bandOf(c,t)]||0)+1;const w=Math.max(...Object.values(bk));if(w<best){best=w;p=c}}}
    }
    probed.add(p);if(p===target)return true;
    const b=bandOf(p,target);cand=new Set([...cand].filter(c=>bandOf(p,c)===b&&c!==p));
  }
  return false;
}
for(const strat of['idle','random','pattern','skilled']){
  let w=0;const T=3000;for(let i=0;i<T;i++)if(play(strat))w++;
  console.log(strat,(w/T*100).toFixed(1)+'%');
}
