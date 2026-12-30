// 退化模擬：與 index.html 同常數。策略：閒置/亂點/偷看狂/半背/全背
const TIME=60,WRONG_PENALTY=3,PEEK_COST=120,PEEK_MAX=3,GOLD_BONUS=100,WIN=900;
function rng(s){let x=s>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
function run(seed,strategy){
  const rand=rng(seed);
  // 12 封：district 0..3 各 3 封洗牌，1 封金信
  let cells=[];for(let d=0;d<4;d++)for(let i=0;i<3;i++)cells.push(d);
  for(let i=cells.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]];}
  const gold=Math.floor(rand()*12);
  const orders=cells.slice();
  for(let i=orders.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[orders[i],orders[j]]=[orders[j],orders[i]];}
  const alive=new Set([...Array(12).keys()]);
  // 半背：只記住隨機 6 格位置
  const known=new Set();while(known.size<6)known.add(Math.floor(rand()*12));
  let time=TIME,score=0,streak=0,peeks=0,peekCover=0,shipped=0;
  if(strategy==='idle')return{score:0,shipped:0};
  for(const order of orders){
    if(time<=0)break;
    if(strategy==='peek'&&peekCover<=0&&peeks<PEEK_MAX){peeks++;score-=PEEK_COST;peekCover=4;}
    let guard=0;
    while(time>0&&guard++<30){
      time-=0.8; // 一次點擊思考時間
      let pick=-1;
      const match=[...alive].filter(i=>cells[i]===order);
      const perfect=strategy==='perfect'||(strategy==='peek'&&peekCover>0);
      if(perfect)pick=match.includes(gold)?gold:match[0];
      else if(strategy==='half'){
        const km=match.filter(i=>known.has(i));
        pick=km.length?km[0]:[...alive][Math.floor(rand()*alive.size)];
      }else pick=[...alive][Math.floor(rand()*alive.size)]; // random
      if(cells[pick]===order){
        score+=50+streak*10+(pick===gold?GOLD_BONUS:0);
        streak++;shipped++;alive.delete(pick);
        if(peekCover>0)peekCover--;
        break;
      }else{streak=0;time-=WRONG_PENALTY;}
    }
  }
  if(shipped===12)score+=Math.max(0,Math.round(time))*3;
  return{score,shipped};
}
for(const s of['idle','random','peek','half','perfect']){
  let tot=0,wins=0,ship=0;const N=4000;
  for(let i=0;i<N;i++){const r=run(100000+i*7,s);tot+=r.score;ship+=r.shipped;if(r.score>=WIN)wins++;}
  console.log(s,'avgScore='+(tot/N).toFixed(1),'avgShipped='+(ship/N).toFixed(2),'winRate='+(wins/N*100).toFixed(1)+'%');
}
console.log('WIN='+WIN);
