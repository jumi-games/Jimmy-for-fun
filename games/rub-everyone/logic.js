// 蹭不到不准睡 — pure logic (browser + node test share this)
// Mindset 十欄（2026-12-21 品質深修重寫，門檻見 qa-quality-rub/gate-rubric.md）
// 1 核心好玩：蹭出💛後「再蹭一顆還是跑」的貪心抉擇，每顆都重新下注。
// 2 差異化：三個人類三種下場（阿嬤剪指甲定身／宅男噴嚏噴飛／怕貓的尖叫引吸塵器），
//   參數互斥（慢而穩／快而脆／怕衝刺與喵），無單一人類支配策略（模擬驗證）。
// 3 核心循環：選人→蹭（讀耐心條）→抱著💛跑出入袋圈→再選人，80 秒入袋 10💛。
// 4 決策：蹭誰、蹭多久、何時喵引人（同時引吸塵器）、何時躲巡邏虛線。
// 5 風險：耐心歸零下場且攜帶全掉；攜帶越多耐心掉越快（1+carry*0.75，≥4 再 ×1.8）。
// 6 進程：入袋 0→10；faucet=charge 速率（阿嬤.62/宅男.85/怕貓.68 每秒一顆），
//   sink=下場/被嚇掉光攜帶；time_to_afford 一顆約 1.2–1.6 秒蹭 + 跑圈時間。
// 7 真實恐懼：被抱去剪指甲、被噴嚏噴飛、尖叫把吸塵器引來——貓真的怕的事，
//   恐懼進機制（定身/擊退/警戒追逐），不是文案嚇人。
// 8 可輸後果：攜帶全掉、被嚇 3 次躲床底提前結束、時間到沒蹭滿，羞辱結算下戰書。
// 9 灰盒驗證：tools/test-rub-everyone.mjs + qa sim（退化策略 0 勝、讀局勢 40–85%、
//   單一人類 ≤ 混合−20 場、首次💛中位 ≤10 秒），數字不達標不宣稱完成。
// 10 分享時刻：結算戰書——焗米大臉+羞辱死因+入袋數+「輸的請罐頭，換你」+同 seed 連結。
(function(g){
const W=390,H=520,WIN_HEARTS=10,TIME=80;
function mulberry(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TYPES=[
 {id:'grandma',name:'阿嬤',row:0,speed:36,patience:100,drain:7,charge:.62,conseq:'nails',conseqFrame:6,
  warn:'阿嬤摸出剪指甲刀了…',boom:'被阿嬤抓去剪指甲！愛心全掉'},
 {id:'otaku',name:'宅男',row:1,speed:58,patience:72,drain:12.5,charge:.85,conseq:'sneeze',conseqFrame:5,
  warn:'宅男鼻子在癢了…',boom:'哈啾！！被噴嚏噴飛，愛心全掉'},
 {id:'scared',name:'怕貓的',row:2,speed:50,patience:58,drain:10.5,charge:.68,conseq:'scream',conseqFrame:5,
  warn:'她快尖叫了…',boom:'尖叫！！吸塵器衝過來了'}];
const PATROL=[[70,120],[325,120],[325,255],[205,335],[330,465],[185,478],[120,360],[70,255]];
function create(seed){const rng=mulberry(seed||20261221);
 const humans=TYPES.map((t,i)=>({type:t.id,name:t.name,row:t.row,x:[110,285,200][i],y:[205,215,385][i],
  tx:0,ty:0,wait:rng()*2,patience:t.patience,cool:0,state:'idle',frame:0,anim:rng()*9,happy:0,attract:0,flee:0,face:1,phase:0,moving:false,dirMode:'front'}));
 humans.forEach(h=>{h.tx=h.x;h.ty=h.y});
 return{t:TIME,cat:{x:195,y:455,vx:0,vy:0,dir:0,frame:0,phase:0,speed:0,stun:0},humans,
  vac:{x:PATROL[0][0],y:PATROL[0][1],wp:1,alert:0},
  banked:0,carry:0,charge:0,session:-1,hits:0,invuln:0,meowCool:0,shames:0,lastShame:'',
  over:false,win:false,events:[],msg:'選一個人類，蹭出💛就跑！貪心會出事',rngState:seed||20261221};}
const DIRS=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]];
function inPond(x,y){const dx=(x-76)/72,dy=(y-448)/53;return dx*dx+dy*dy<1&&!(x>52&&x<90)}
function consequence(s,h,rng){const t=TYPES[h.row];s.shames++;s.lastShame=t.conseq;
 s.msg=t.boom+(s.carry?`（-${s.carry}💛）`:'');s.carry=0;s.charge=0;s.session=-1;
 s.events.push({type:'conseq',kind:t.conseq,x:s.cat.x,y:s.cat.y,amount:s.carry});h.cool=7;h.state='conseq';h.patience=t.patience;
 if(t.conseq==='nails'){s.cat.stun=1.4}
 if(t.conseq==='sneeze'){s.vac.alert=3.5;const d=Math.hypot(s.cat.x-h.x,s.cat.y-h.y)||1;
  s.cat.x+=(s.cat.x-h.x)/d*55;s.cat.y+=(s.cat.y-h.y)/d*55}
 if(t.conseq==='scream'){s.vac.alert=4.5;for(const o of s.humans)o.flee=1.6}
 s.cat.x=Math.max(26,Math.min(W-26,s.cat.x));s.cat.y=Math.max(118,Math.min(H-24,s.cat.y));}
function step(s,inp,dt,rng){if(s.over)return s;rng=rng||Math.random;
 s.t-=dt;if(s.t<=0){s.t=0;s.over=true;s.win=s.banked>=WIN_HEARTS;
  s.msg=s.win?'蹭滿了，睡。':(s.lastShame==='nails'?'指甲被剪光，還沒蹭滿…':s.lastShame==='sneeze'?'滿臉噴嚏，還沒蹭滿…':'沒蹭滿，餓著睡。');return s}
 let dx=inp.x||0,dy=inp.y||0;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
 if(s.cat.stun>0){s.cat.stun-=dt;dx=dy=0}
 const inWater=inPond(s.cat.x,s.cat.y),sp=inWater?100:178;
 const k=1-Math.exp(-9*dt); // accel/decel smoothing, no instant velocity flips
 s.cat.vx+=(dx*sp-s.cat.vx)*k;s.cat.vy+=(dy*sp-s.cat.vy)*k;
 const ox=s.cat.x,oy=s.cat.y;
 s.cat.x=Math.max(26,Math.min(W-26,s.cat.x+s.cat.vx*dt));
 s.cat.y=Math.max(118,Math.min(H-24,s.cat.y+s.cat.vy*dt));
 const dist=Math.hypot(s.cat.x-ox,s.cat.y-oy);
 s.cat.speed=dt>0?dist/dt:0;
 if(s.cat.speed>26){let a=Math.atan2(s.cat.vy,s.cat.vx);let idx=Math.round((a-Math.PI/2)/(Math.PI/4))%8;if(idx<0)idx+=8;
  s.cat.dir=idx;s.cat.phase+=dist/30; // one gait cycle per 30px: feet match ground
  s.cat.frame=Math.floor(s.cat.phase*8)%8}
 else s.cat.frame=0; // settle to idle, never freeze mid-stride
 if(inp.meow&&s.meowCool<=0){s.meowCool=5;s.vac.alert=Math.max(s.vac.alert,3);
  s.events.push({type:'meow',x:s.cat.x,y:s.cat.y});s.msg='喵——！阿嬤宅男靠過來，吸塵器也聽到了';
  for(const h of s.humans){if(h.type==='scared'){if(Math.hypot(h.x-s.cat.x,h.y-s.cat.y)<150){h.flee=1.8;h.patience-=14}}else h.attract=2.6}}
 s.meowCool-=dt;
 // humans wander / attract / flee
 for(const h of s.humans){const t=TYPES[h.row];h.anim+=dt;h.happy-=dt;h.cool-=dt;h.attract-=dt;h.flee-=dt;
  if(h.cool>0){h.state='conseq';h.frame=t.conseqFrame;continue}
  const dCat=Math.hypot(h.x-s.cat.x,h.y-s.cat.y);
  const rubbing=dCat<54&&s.cat.stun<=0;
  if(rubbing){h.moving=false;h.state='pet';h.frame=(Math.floor(h.anim*2.4)%2)?4:3;h.face=s.cat.x>=h.x?1:-1;continue}
  if(h.patience<t.patience)h.patience=Math.min(t.patience,h.patience+7*dt);
  let tx=h.tx,ty=h.ty,spd=t.speed;
  if(h.flee>0){tx=h.x+(h.x-s.cat.x);ty=h.y+(h.y-s.cat.y);spd=t.speed*2.1}
  else if(h.attract>0&&dCat>70){tx=s.cat.x;ty=s.cat.y;spd=t.speed*1.7}
  else{h.wait-=dt;if(h.wait<=0||Math.hypot(tx-h.x,ty-h.y)<8){h.tx=55+rng()*285;h.ty=155+rng()*310;h.wait=2+rng()*3;tx=h.tx;ty=h.ty}}
  const d=Math.hypot(tx-h.x,ty-h.y);
  if(d>6){const vx=(tx-h.x)/d*spd,vy=(ty-h.y)/d*spd;h.x+=vx*dt;h.y+=vy*dt;h.face=vx>=0?1:-1;
   h.state='walk';h.moving=true;h.phase+=spd*dt/38; // 38px per stride cycle, feet match ground
   // dominant axis picks the sprite row: north=back frames, south=front, else side
   h.dirMode=Math.abs(vy)>Math.abs(vx)*1.15?(vy<0?'back':'front'):'side';
   const base=h.dirMode==='back'?12:h.dirMode==='front'?16:8;
   h.frame=base+(Math.floor(h.phase*4)%4)}
  else{h.state=h.happy>0?'happy':'idle';h.moving=false;
   h.frame=h.happy>0?7:h.dirMode==='back'?13:h.dirMode==='front'?17:0}
  h.x=Math.max(42,Math.min(W-42,h.x));h.y=Math.max(140,Math.min(H-36,h.y));
  if(inPond(h.x,h.y)){h.y=448-58;h.ty=300}}
 // rubbing session: greed vs bank
 let near=-1,nd=1e9;
 s.humans.forEach((h,i)=>{const d=Math.hypot(h.x-s.cat.x,h.y-s.cat.y);if(d<nd){nd=d;near=i}});
 const h=near>=0?s.humans[near]:null;
 if(h&&nd<54&&h.cool<=0&&s.cat.stun<=0){
  if(s.session!==near){s.session=near;s.charge=0}
  const t=TYPES[h.row];
  // scared startles if you charge in fast
  if(h.type==='scared'&&s.cat.speed>150&&nd<60){h.patience-=26*dt*4}
  s.charge+=t.charge*dt;
  h.patience-=t.drain*(1+s.carry*.75)*(s.carry>=4?1.8:1)*dt;
  if(s.charge>=1){s.charge=0;s.carry++;h.happy=1;s.events.push({type:'heart',x:h.x,y:h.y-40,amount:s.carry});
   s.msg=s.carry>=4?'💛塞滿了！快跑去入袋！':`蹭出💛 x${s.carry}，再蹭還是跑？`}
  else if(h.patience<t.patience*.38)s.msg='⚠️ '+t.warn;
  if(h.patience<=0)consequence(s,h,rng);
 }else if(s.session>=0){const sh=s.humans[s.session];
  if(Math.hypot(sh.x-s.cat.x,sh.y-s.cat.y)>82){ // bank: 見好就收
   if(s.carry>0){s.events.push({type:'bank',x:s.cat.x,y:s.cat.y-30,amount:s.carry});s.banked+=s.carry;s.msg=`入袋！💛 ${s.banked}/${WIN_HEARTS}`;sh.happy=1.2;
    if(s.banked>=WIN_HEARTS){s.over=true;s.win=true;s.msg='蹭滿了，焗米睡了。'}}
   s.carry=0;s.charge=0;s.session=-1}}
 // vacuum: readable patrol, alert chase
 const vac=s.vac;vac.alert-=dt;
 let vtx,vty,vsp;
 if(vac.alert>0){vtx=s.cat.x;vty=s.cat.y;vsp=112}
 else{const wp=PATROL[vac.wp];vtx=wp[0];vty=wp[1];vsp=66;
  if(Math.hypot(vtx-vac.x,vty-vac.y)<10)vac.wp=(vac.wp+1)%PATROL.length}
 const vd=Math.hypot(vtx-vac.x,vty-vac.y)||1;
 if(!(inPond(vac.x+(vtx-vac.x)/vd*vsp*dt,vac.y+(vty-vac.y)/vd*vsp*dt))){
  vac.x+=(vtx-vac.x)/vd*vsp*dt;vac.y+=(vty-vac.y)/vd*vsp*dt}
 else vac.wp=(vac.wp+1)%PATROL.length;
 s.invuln-=dt;
 const cd=Math.hypot(s.cat.x-vac.x,s.cat.y-vac.y);
 if(cd<38&&s.invuln<=0&&s.cat.stun<=0){s.hits++;s.invuln=2.5;s.vac.alert=0;
  s.events.push({type:'vacHit',x:s.cat.x,y:s.cat.y,amount:s.carry});s.msg=`被吸塵器嚇到！${s.hits}/3`+(s.carry?` 💛-${s.carry}`:'');s.carry=0;s.charge=0;s.session=-1;
  vac.x=PATROL[0][0];vac.y=PATROL[0][1];vac.wp=1;
  if(s.hits>=3){s.over=true;s.win=false;s.lastShame='vacuum';s.msg='嚇到躲床底，今晚沒人蹭。'}}
 return s}
g.RubLogic={create,step,DIRS,W,H,mulberry,TYPES,PATROL,WIN_HEARTS,TIME,inPond};
if(typeof module!=="undefined")module.exports=g.RubLogic;
})(typeof window!=="undefined"?window:globalThis);
