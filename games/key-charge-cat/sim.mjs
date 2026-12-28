// 退化模擬：閒置/亂停/只慢/只瘋/懂停針
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const ST={slow:{gain:30,width:26,gold:7,sigma:3.9},mid:{gain:50,width:18,gold:5,sigma:6.0},fast:{gain:75,width:12,gold:3.5,sigma:8.8}};
function gauss(r){let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function play(strategy,seed){
  const r=rng(seed);const keys=[0,0,0];let attempts=7,flies=0,combo=0;
  while(attempts>0&&keys.some(k=>k<100)){
    const ki=keys.findIndex(k=>k<100);const need=100-keys[ki];
    let stName;
    if(strategy==='idle')return{win:false,score:0};
    else if(strategy==='slow')stName='slow';
    else if(strategy==='fast')stName='fast';
    else if(strategy==='random')stName=['slow','mid','fast'][Math.floor(r()*3)];
    else stName=need<=30?'slow':need<=55?'mid':(attempts>=6?'mid':'fast'); // smart
    const st=ST[stName];const center=35+r()*30;attempts--;
    let pos;
    if(strategy==='random')pos=r()*100;else pos=center+gauss(r)*st.sigma;
    const d=Math.abs(pos-center);
    if(d<=st.gold/2){keys[ki]=Math.min(100,keys[ki]+Math.round(st.gain*1.5)+combo*5);combo++}
    else if(d<=st.width/2){keys[ki]=Math.min(100,keys[ki]+st.gain+combo*5);combo++}
    else if(d<=st.width/2+9){keys[ki]=Math.min(100,keys[ki]+Math.round(st.gain/2));combo=0}
    else{keys[ki]=Math.max(0,keys[ki]-30);flies++;combo=0}
  }
  const win=keys.every(k=>k>=100);
  return{win,score:keys.reduce((a,b)=>a+b,0)+(win?attempts*50:0)-flies*40,flies};
}
for(const s of['idle','random','slow','fast','smart']){
  let w=0,sc=0;const N=4000;
  for(let i=0;i<N;i++){const o=play(s,100000+i*7);if(o.win)w++;sc+=o.score}
  console.log(s,'win%',(w/N*100).toFixed(1),'avgScore',(sc/N).toFixed(1));
}
