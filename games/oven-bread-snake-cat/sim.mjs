// 退化模擬：與 index.html 同常數。node sim.mjs [runs]
const COLS=12,ROWS=15,TIME=75,WIN=500,N=COLS*ROWS;
const TICK=[190,170,150,130,115];
const YEAST=10,BUTTER=30,GOLD=80,CRASH_KEEP=0.4;
const mult=t=>t<25?1:t<50?1.5:2;
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const DX=[1,-1,0,0],DY=[0,0,1,-1];
// 回傳第一步方向 index，-1 無路。blocked: Uint8Array
function bfsFirst(sx,sy,tx,ty,blocked){
  const prev=new Int16Array(N).fill(-2),q=new Int16Array(N);let qh=0,qt=0;
  const s=sy*COLS+sx;prev[s]=-1;q[qt++]=s;
  while(qh<qt){const cur=q[qh++],cx=cur%COLS,cy=(cur/COLS)|0;
    if(cx===tx&&cy===ty){let c=cur;while(prev[c]!==s&&prev[c]>=0)c=prev[c];
      const fx=c%COLS,fy=(c/COLS)|0;for(let d=0;d<4;d++)if(sx+DX[d]===fx&&sy+DY[d]===fy)return d;return -1}
    for(let d=0;d<4;d++){const nx=cx+DX[d],ny=cy+DY[d];if(nx<0||ny<0||nx>=COLS||ny>=ROWS)continue;
      const k=ny*COLS+nx;if(prev[k]!==-2||blocked[k])continue;prev[k]=cur;q[qt++]=k}}
  return -1;
}
function flood(sx,sy,blocked){const seen=new Uint8Array(N),q=new Int16Array(N);let qh=0,qt=0,cnt=0;
  const s=sy*COLS+sx;seen[s]=1;q[qt++]=s;
  while(qh<qt){const cur=q[qh++];cnt++;const cx=cur%COLS,cy=(cur/COLS)|0;
    for(let d=0;d<4;d++){const nx=cx+DX[d],ny=cy+DY[d];if(nx<0||ny<0||nx>=COLS||ny>=ROWS)continue;
      const k=ny*COLS+nx;if(seen[k]||blocked[k])continue;seen[k]=1;q[qt++]=k}}
  return cnt}
function run(seed,strat){
  const R=rng(seed);let snake=[[5,7],[4,7],[3,7]],dir=0,raw=0,grow=0,spawnN=0,t=0,gold=null,gi=0;
  const goldAt=[20,45];
  function blockedArr(dropTail){const b=new Uint8Array(N);const lim=dropTail?snake.length-1:snake.length;
    for(let i=0;i<lim;i++)b[snake[i][1]*COLS+snake[i][0]]=1;return b}
  function spawn(){spawnN++;const b=blockedArr(false);let x=0,y=0,ok=false;for(let a=0;a<200&&!ok;a++){x=(R()*COLS)|0;y=(R()*ROWS)|0;ok=!b[y*COLS+x]}if(!ok){outer:for(y=0;y<ROWS;y++)for(x=0;x<COLS;x++)if(!b[y*COLS+x])break outer}
    return{x,y,kind:spawnN%4===0?'butter':'yeast'}}
  let food=spawn();
  const bank=()=>Math.floor(raw*mult(t));
  const opp=d=>d===0?1:d===1?0:d===2?3:2;
  while(t<TIME){
    const stage=Math.min(4,(t/15)|0);t+=TICK[stage]/1000;
    if(gi<2&&t>=goldAt[gi]){gi++;const b=blockedArr(false);let x=-1;for(let a=0;a<60;a++){const cx=(R()*COLS)|0;if(!b[cx]||!b[14*COLS+cx]){x=cx;break}}if(x<0){gi=2;continue}
      gold={x,y:R()<.5?0:ROWS-1,until:t+9}}
    if(gold&&t>gold.until)gold=null;
    if(strat==='early'&&t>=25)return bank();
    if(strat==='smart'&&t>=68)return bank();
    let nd=dir;
    if(strat==='random'){const opts=[0,1,2,3].filter(d=>d!==opp(dir));nd=opts[(R()*3)|0]}
    else if(strat!=='idle'){
      const tx=gold?gold.x:food.x,ty=gold?gold.y:food.y;
      const b=blockedArr(true);
      const d=bfsFirst(snake[0][0],snake[0][1],tx,ty,b);
      if(d>=0)nd=d;
      else if(strat==='smart'){
        let best=-1,bestSpace=-1;
        for(let dd=0;dd<4;dd++){if(dd===opp(dir))continue;const nx=snake[0][0]+DX[dd],ny=snake[0][1]+DY[dd];
          if(nx<0||ny<0||nx>=COLS||ny>=ROWS||b[ny*COLS+nx])continue;
          const sp=flood(nx,ny,b);if(sp>bestSpace){bestSpace=sp;best=dd}}
        if(best<0)return bank();nd=best;
      }
      if(strat==='smart'&&snake.length>14){
        const nx=snake[0][0]+DX[nd],ny=snake[0][1]+DY[nd];
        if(nx>=0&&ny>=0&&nx<COLS&&ny<ROWS&&flood(nx,ny,blockedArr(false))<snake.length+2&&t>10)return bank();
      }
    }
    if(nd!==opp(dir))dir=nd;
    const head=[snake[0][0]+DX[dir],snake[0][1]+DY[dir]];
    const lim=grow>0?snake.length:snake.length-1;let hit=head[0]<0||head[1]<0||head[0]>=COLS||head[1]>=ROWS;
    if(!hit)for(let i=0;i<lim;i++)if(snake[i][0]===head[0]&&snake[i][1]===head[1]){hit=true;break}
    if(hit)return Math.floor(raw*CRASH_KEEP);
    snake.unshift(head);
    if(gold&&head[0]===gold.x&&head[1]===gold.y){raw+=GOLD;grow+=1;gold=null}
    else if(head[0]===food.x&&head[1]===food.y){raw+=food.kind==='butter'?BUTTER:YEAST;grow+=food.kind==='butter'?2:1;food=spawn()}
    if(grow>0)grow--;else snake.pop();
  }
  return bank();
}
const runs=parseInt(process.argv[2])||2000;
for(const strat of['idle','random','early','greedy','smart']){
  let sum=0,wins=0;for(let i=0;i<runs;i++){const s=run(20261230+i*7919,strat);sum+=s;if(s>=WIN)wins++}
  console.log(strat,'avg',Math.round(sum/runs),'win%',(100*wins/runs).toFixed(1));
}
console.log('WIN',WIN,'runs',runs);
