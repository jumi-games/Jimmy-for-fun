// CORE: 冰箱三層霜, KTV點歌排程
export function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
export const SINGERS=['阿貓','小魚','罐頭王','月亮姊'];
export function makeSong(r){
  const singer=SINGERS[Math.floor(r()*4)];
  const kind=r(); // 熱歌/抒情/兒歌
  if(kind<0.34) return {singer,type:'hot',melt:30+Math.floor(r()*9),noise:16+Math.floor(r()*7)};
  if(kind<0.67) return {singer,type:'slow',melt:14+Math.floor(r()*7),noise:2+Math.floor(r()*4)};
  return {singer,type:'kid',melt:20+Math.floor(r()*7),noise:7+Math.floor(r()*5),freezeStop:true};
}
export function newGame(seed){
  const r=rng(seed);
  return {r, frost:[62,78,92], noise:0, turn:0, maxTurn:11, lastSinger:null, encore:0, over:null, rescued:0};
}
export function offer(g){ return [makeSong(g.r),makeSong(g.r),makeSong(g.r)]; }
export function play(g,song){
  if(g.over) return g;
  g.turn++;
  let melt=song.melt, noise=song.noise;
  if(song.singer===g.lastSinger){ g.encore++; melt=Math.round(melt*1.6); noise=Math.round(noise*0.6); }
  else g.encore=0;
  g.lastSinger=song.singer;
  // 融最厚的一層優先? 玩家選歌不選層:融霜自動作用最厚層,溢出到次厚
  let left=melt;
  const order=[0,1,2].sort((a,b)=>g.frost[b]-g.frost[a]);
  for(const i of order){ const take=Math.min(g.frost[i],left); g.frost[i]-=take; left-=take; if(!left)break; }
  g.noise+=noise;
  g.rescued=g.frost.filter(f=>f<=0).length;
  if(g.frost.every(f=>f<=0)){ g.over='win'; return g; }
  if(g.noise>=100){ g.over='woke'; return g; }
  // 回凍: 越後期越快; 兒歌暫停回凍
  if(!song.freezeStop){
    const refreeze=4+Math.floor(g.turn/4)*2;
    g.frost=g.frost.map(f=>f>0?Math.min(110,f+refreeze):f);
  }
  if(g.turn>=g.maxTurn) g.over='time';
  return g;
}
function run(seed,strat){
  const g=newGame(seed);
  while(!g.over){ const off=offer(g); play(g,strat(g,off)); }
  return g.over;
}
const strats={
  idle:(g,off)=>({singer:'-none-',type:'slow',melt:0,noise:0}),
  random:(g,off)=>off[Math.floor(g.r()*3)],
  hot:(g,off)=>off.reduce((a,b)=>b.melt>a.melt?b:a),
  quiet:(g,off)=>off.reduce((a,b)=>b.noise<a.noise?b:a),
  smart:(g,off)=>{
    // 懂排程: 吵度高時選安靜, 同歌手安可加權, 估計效率 melt/(noise+4)
    let best=off[0],bs=-1;
    for(const s of off){
      let melt=s.melt,noise=s.noise;
      if(s.singer===g.lastSinger){melt*=1.6;noise*=0.6;}
      if(g.noise+noise>=100) continue;
      const turnsLeft=g.maxTurn-g.turn;
      const frostLeft=g.frost.reduce((a,b)=>a+b,0);
      const urgency=frostLeft/Math.max(1,turnsLeft); // 每首至少要融多少
      let score=melt/(noise+5);
      if(melt<urgency) score*=0.55; // 融太慢會被回凍吃掉
      if(s.freezeStop) score*=1.15;
      if(score>bs){bs=score;best=s;}
    }
    return best;
  }
};
for(const [name,strat] of Object.entries(strats)){
  const res={win:0,woke:0,time:0};
  const N=4000;
  for(let i=0;i<N;i++) res[run(100000+i*7,strat)]++;
  console.log(name, Object.fromEntries(Object.entries(res).map(([k,v])=>[k,(v/N*100).toFixed(1)+'%'])));
}
