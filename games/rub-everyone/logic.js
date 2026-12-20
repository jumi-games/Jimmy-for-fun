// 蹭不到不准睡 — pure logic (browser + node test share this)
(function(g){
const W=390,H=520;
function mulberry(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function create(seed){const rng=mulberry(seed||20261220);const humans=[];
 for(let i=0;i<5;i++)humans.push({x:50+rng()*290,y:70+rng()*380,vx:(rng()-.5)*46,vy:(rng()-.5)*46,rubbed:0,cool:0,hue:[18,200,330,120,45][i]});
 return{t:75,cat:{x:195,y:430,vx:0,vy:0,dir:0,frame:0},humans,vac:{x:40,y:40},rubs:0,hits:0,invuln:0,zoomT:9+ (seed%5),zoom:0,zoomDir:0,meowCool:0,over:false,win:false,msg:"",rngState:seed||20261220};}
const DIRS=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]]; // S SE E NE N NW W SW
function step(s,inp,dt,rng){ if(s.over)return s; rng=rng||Math.random;
 s.t-=dt; if(s.t<=0){s.t=0;s.over=true;s.win=s.rubs>=8;s.msg=s.win?"蹭滿了，睡。":"沒蹭滿，餓著睡。";return s;}
 let dx=inp.x||0,dy=inp.y||0; const m=Math.hypot(dx,dy); if(m>1){dx/=m;dy/=m;}
 // zoomies: unpredictable burst, cat overrides you briefly
 s.zoomT-=dt; if(s.zoomT<=0&&s.zoom<=0){s.zoom=.65;s.zoomDir=Math.floor(rng()*8);s.zoomT=10+rng()*6;s.msg="半夜狂奔！！";}
 if(s.zoom>0){s.zoom-=dt;const d=DIRS[s.zoomDir];dx=d[0];dy=d[1];}
 const sp=s.zoom>0?300:185; s.cat.x=Math.max(28,Math.min(W-28,s.cat.x+dx*sp*dt)); s.cat.y=Math.max(40,Math.min(H-28,s.cat.y+dy*sp*dt));
 if(Math.hypot(dx,dy)>.15){let a=Math.atan2(dy,dx);let idx=Math.round(((a-Math.PI/2)/(Math.PI/4)))%8;if(idx<0)idx+=8;s.cat.dir=idx;s.cat.frame+=dt*8.7;} 
 if(inp.meow&&s.meowCool<=0){s.meowCool=4;s.msg="喵——！人類靠過來，吸塵器也聽到了";for(const h of s.humans){h.vx+=(s.cat.x-h.x)*.25;h.vy+=(s.cat.y-h.y)*.25;}}
 s.meowCool-=dt;
 for(const h of s.humans){h.cool-=dt;h.x+=h.vx*dt;h.y+=h.vy*dt;if(h.x<36||h.x>W-36)h.vx*=-1;if(h.y<56||h.y>H-40)h.vy*=-1;h.x=Math.max(36,Math.min(W-36,h.x));h.y=Math.max(56,Math.min(H-40,h.y));
  if(rng()<dt*.25){h.vx=(rng()-.5)*70;h.vy=(rng()-.5)*70;}
  const d=Math.hypot(h.x-s.cat.x,h.y-s.cat.y);
  if(d<46&&h.cool<=0){h.cool=2.2;h.rubbed++;s.rubs++;s.msg="蹭到！"+s.rubs+"/8";h.vx=(rng()-.5)*90;h.vy=(rng()-.5)*90;
   if(s.rubs>=8){s.over=true;s.win=true;s.msg="全家都蹭過了，焗米睡了。";}}}
 // vacuum hunts, faster when you meow recently
 const vd=Math.hypot(s.cat.x-s.vac.x,s.cat.y-s.vac.y)||1, vs=s.meowCool>2.5?118:82;
 s.vac.x+=(s.cat.x-s.vac.x)/vd*vs*dt; s.vac.y+=(s.cat.y-s.vac.y)/vd*vs*dt; s.invuln-=dt;
 if(vd<40&&s.invuln<=0){s.hits++;s.invuln=2;s.msg="被吸塵器嚇到！"+s.hits+"/3";s.vac.x=30;s.vac.y=40;
  if(s.hits>=3){s.over=true;s.win=false;s.msg="嚇到躲床底，今晚沒人蹭。";}}
 return s;}
g.RubLogic={create,step,DIRS,W,H,mulberry};
if(typeof module!=="undefined")module.exports=g.RubLogic;
})(typeof window!=="undefined"?window:globalThis);
