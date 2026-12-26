/* Jumi A2UI Game v1 — declarative spec, validator, deterministic VM.
   Data, not code: a spec can only name catalog primitives and rule tuples.
   Same VM runs in browser renderer and headless degenerate simulation. */
(function (root) {
'use strict';
const CATALOG_ID = 'https://jumi-games.pages.dev/a2ui/catalogs/jumi-game/v1/catalog.json';
const INPUT_MODES = ['dragX','tap','swipe']; // v1 implemented only; dragXY/holdRelease rejected, not silently accepted
const ROLES = ['player','goal','hazard','collectible','button','decor'];
const EVENTS = ['tick','timerEnd','tap','swipe','collide','exitBounds','varCross']; // v1 implemented only
const EFFECTS = ['set','add','clamp','spawn','despawn','setVelocity','impulse','teleport','show','hide','playAnim','particles','shake','freeze','sound','speech','gotoPhase','endGame','moveToLane'];
/* Asset whitelist (Phase 1): a spec may only name these assetIds.
   The renderer (a2ui/assets.js) maps each id to a real shared asset,
   except food/chili, vehicle/garbage-truck and ui/red-button, which
   have no real sprite yet and are drawn as honest shapes (catalog.json
   declares the fallback; never pretend they are finished art).
   Invented ids are rejected, not silently shape-drawn. */
const ASSET_IDS = [
  'jumi/catch','jumi/run','jumi/stare','jumi/flat','jumi/beg','jumi/cheer','jumi/dizzy',
  'food/can','food/can-gold','food/fish-dried','food/chili',
  'vehicle/garbage-truck','ui/red-button','ui/heart','ui/star',
  'bg/night-market','bg/alley','bg/living-room',
];
const ASSET_SET = new Set(ASSET_IDS);
const LIMITS = { bytes: 65536, rules: 40, entities: 120, spawners: 6, durationSec: 60, instructionChars: 16, titleChars: 24 };

function rng(seed){ let a = seed>>>0 || 1; return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));

function validateSpec(spec){
  const errors=[]; const err=(path,code,msg)=>errors.push({path,code,message:msg});
  try{
  let raw=''; try{ raw=JSON.stringify(spec); }catch(e){ err('/','NOT_JSON','spec is not JSON-serializable'); return {ok:false,errors}; }
  if(new Blob([raw]).size>LIMITS.bytes) err('/','TOO_LARGE','spec > 64KB');
  if(/https?:\/\/|<|>|javascript:|data:|\/\/[a-z0-9.-]+\.[a-z]{2,}|on\w+\s*=|eval\s*\(/i.test(raw.replace(CATALOG_ID,'').replaceAll('"<="','').replaceAll('">="','')))
    err('/','FORBIDDEN_CONTENT','URLs, HTML brackets and code are not allowed in a spec');
  if(!spec || typeof spec!=='object' || Array.isArray(spec)) { err('/','NOT_OBJECT','spec must be an object'); return {ok:false,errors}; }
  if(spec.catalog!=='jumi-game/v1') err('/catalog','BAD_CATALOG','catalog must be jumi-game/v1');
  const m=(spec.meta&&typeof spec.meta==='object')?spec.meta:{};
  if(typeof m.title!=='string'||!m.title||m.title.length>LIMITS.titleChars) err('/meta/title','BAD_TITLE','title required, <=24 chars');
  if(typeof m.instruction!=='string'||!m.instruction||m.instruction.length>LIMITS.instructionChars) err('/meta/instruction','BAD_INSTRUCTION','one verb, <=16 chars');
  if(m.author!=null&&(typeof m.author!=='string'||m.author.length>20)) err('/meta/author','BAD_AUTHOR','author <=20 chars');
  if(m.bg!=null&&(typeof m.bg!=='string'||!ASSET_SET.has(m.bg)||!m.bg.startsWith('bg/')))
    err('/meta/bg','BAD_ASSET','bg must be a whitelisted bg assetId');
  if(!INPUT_MODES.includes(m.inputMode)) err('/meta/inputMode','BAD_INPUT','inputMode must be one of '+INPUT_MODES.join('|')+' (v1 implemented set)');
  if(!(Number.isFinite(m.durationSec)&&m.durationSec>=5&&m.durationSec<=LIMITS.durationSec)) err('/meta/durationSec','BAD_DURATION','durationSec 5..60');
  const vars=(spec.vars&&typeof spec.vars==='object')?spec.vars:{};
  if(typeof vars.score!=='number'||!Number.isFinite(vars.score)) err('/vars/score','NO_SCORE','vars.score (number) required');
  Object.entries(vars).forEach(([k,v])=>{ if(!/^[a-z][a-zA-Z0-9_]*$/.test(k)||typeof v!=='number'||!Number.isFinite(v)||Math.abs(v)>10000)
    err('/vars/'+k,'BAD_VAR','vars must be bounded numbers'); });
  if(vars.lives!=null&&vars.lives>9) err('/vars/lives','BAD_VAR','lives <=9');
  const checkEntity=(e,path,isTemplate)=>{
    if(!e||typeof e!=='object'){err(path,'BAD_ENTITY','entity must be an object');return;}
    if(!ROLES.includes(e.role)) err(path+'/role','BAD_ROLE','role must be '+ROLES.join('|'));
    if(isTemplate&&e.role==='player') err(path+'/role','BAD_ROLE','templates cannot be player');
    if(e.sprite!=null&&(typeof e.sprite!=='string'||!ASSET_SET.has(e.sprite)||e.sprite.startsWith('bg/')))
      err(path+'/sprite','BAD_ASSET','sprite must be a whitelisted catalog assetId');
    if(e.emoji!=null&&(typeof e.emoji!=='string'||e.emoji.length>4)) err(path+'/emoji','BAD_EMOJI','emoji <=4 chars');
    if(e.label!=null&&(typeof e.label!=='string'||e.label.length>8)) err(path+'/label','BAD_LABEL','label <=8 chars');
    if(!(Number.isFinite(e.w)&&e.w>=24&&e.w<=220&&Number.isFinite(e.h)&&e.h>=24&&e.h<=220)) err(path,'BAD_SIZE','w/h 24..220');
    if(e.x!=null&&!(Number.isFinite(e.x)&&e.x>=-200&&e.x<=560)) err(path+'/x','BAD_POS','x out of stage bounds');
    if(e.y!=null&&!(Number.isFinite(e.y)&&e.y>=-300&&e.y<=900)) err(path+'/y','BAD_POS','y out of stage bounds');
    const tags=e.hitbox&&e.hitbox.tags;
    if(tags!=null&&(!Array.isArray(tags)||tags.some(t=>typeof t!=='string'||!/^[a-z][a-z0-9-]*$/.test(t))))
      err(path+'/hitbox/tags','BAD_TAGS','tags must be simple names');
  };
  const ents=Array.isArray(spec.entities)?spec.entities:[];
  if(ents.filter(e=>e&&e.role==='player').length!==1) err('/entities','PLAYER_COUNT','exactly one player required');
  if(ents.length>LIMITS.entities) err('/entities','TOO_MANY_ENTITIES','entities <=120');
  ents.forEach((e,i)=>checkEntity(e,`/entities/${i}`,false));
  const templates=(spec.templates&&typeof spec.templates==='object')?spec.templates:{};
  Object.entries(templates).forEach(([k,t])=>checkEntity(t,'/templates/'+k,true));
  const spawners=Array.isArray(spec.spawners)?spec.spawners:[];
  if(spawners.length>LIMITS.spawners) err('/spawners','TOO_MANY_SPAWNERS','spawners <=6');
  spawners.forEach((sp,i)=>{
    if(!sp||typeof sp!=='object'){err(`/spawners/${i}`,'BAD_SPAWNER','spawner must be object');return;}
    if(!(Number.isFinite(sp.everyMs)&&sp.everyMs>=250)) err(`/spawners/${i}/everyMs`,'SPAWN_TOO_FAST','everyMs >=250');
    if(sp.startAtMs!=null&&!(Number.isFinite(sp.startAtMs)&&sp.startAtMs>=0&&sp.startAtMs<=60000)) err(`/spawners/${i}/startAtMs`,'BAD_START','startAtMs 0..60000');
    if(sp.template!=null&&!templates[sp.template]) err(`/spawners/${i}/template`,'NO_TEMPLATE','spawner template must exist');
    if(sp.pick!=null){ if(!Array.isArray(sp.pick)||!sp.pick.length) err(`/spawners/${i}/pick`,'NO_TEMPLATE','pick must be non-empty');
      else sp.pick.forEach(pk=>{ if(!pk||!templates[pk.template]||!(pk.weight>0&&pk.weight<=1000))
        err(`/spawners/${i}/pick`,'NO_TEMPLATE','pick template must exist with bounded weight'); }); }
    if(sp.template==null&&sp.pick==null) err(`/spawners/${i}`,'NO_TEMPLATE','spawner needs template or pick');
    if(sp.vy!=null&&typeof sp.vy==='number'&&!(sp.vy>=0&&sp.vy<=900)) err(`/spawners/${i}/vy`,'BAD_VY','vy 0..900');
    if(Array.isArray(sp.vy)&&!(sp.vy[0]==='ramp'&&sp.vy[1]>=0&&sp.vy[2]<=900)) err(`/spawners/${i}/vy`,'BAD_VY','vy ramp bounded');
  });
  const rules=Array.isArray(spec.rules)?spec.rules:[];
  if(!rules.length) err('/rules','NO_RULES','at least one rule');
  if(rules.length>LIMITS.rules) err('/rules','TOO_MANY_RULES','rules <=40');
  let hasEnd=false, hasFail=false; const failReasons=new Set();
  rules.forEach((r,i)=>{
    if(!r||typeof r!=='object'){err(`/rules/${i}`,'BAD_RULE','rule must be object');return;}
    if(r.if!=null||r.cooldownMs!=null||r.priority!=null) err(`/rules/${i}`,'NOT_IMPLEMENTED','if/cooldownMs/priority not in v1 VM; rejected, not ignored');
    if(!r.on||!EVENTS.includes(r.on.type)) err(`/rules/${i}/on/type`,'BAD_EVENT','unknown or unimplemented event');
    if(r.on&&r.on.type==='tick'&&!(Number.isFinite(r.on.everyMs)&&r.on.everyMs>=100))
      err(`/rules/${i}/on/everyMs`,'TICK_TOO_FAST','tick everyMs >=100 (hang/flood guard)');
    if(!Array.isArray(r.do)) { err(`/rules/${i}/do`,'BAD_EFFECT','do must be a list of tuples'); return; }
    r.do.forEach((fx,j)=>{
      if(!Array.isArray(fx)||!EFFECTS.includes(fx[0])){err(`/rules/${i}/do/${j}`,'BAD_EFFECT','effect must be a catalog tuple');return;}
      if(['add','set'].includes(fx[0])&&(!/^[a-z][a-zA-Z0-9_]*$/.test(fx[1]||'')||typeof fx[2]!=='number'||!Number.isFinite(fx[2])||Math.abs(fx[2])>1000))
        err(`/rules/${i}/do/${j}`,'BAD_EFFECT_PARAM','add/set need var name + bounded number');
      if(fx[0]==='clamp'&&!(Number.isFinite(fx[2])&&Number.isFinite(fx[3])&&fx[2]<=fx[3]))
        err(`/rules/${i}/do/${j}`,'BAD_EFFECT_PARAM','clamp bounds must be finite numbers');
      if(fx[0]==='spawn'&&!templates[fx[1]]) err(`/rules/${i}/do/${j}`,'NO_TEMPLATE','spawn template must exist');
      if(fx[0]==='endGame'){ hasEnd=true; const reason=fx[1]&&fx[1].reason;
        if(typeof reason!=='string'||!/^[a-z][a-zA-Z0-9]*$/.test(reason)) err(`/rules/${i}/do/${j}`,'BAD_REASON','endGame reason required');
        else if(reason!=='time'&&reason!=='survived'){hasFail=true;failReasons.add(reason);} }
      if(fx[0]==='speech'&&(typeof fx[1]!=='string'||fx[1].length>14)) err(`/rules/${i}/do/${j}`,'SPEECH_TOO_LONG','speech <=14 chars');
    });
  });
  if(!hasEnd) err('/rules','NO_END','a rule must endGame');
  if(!hasFail) err('/rules','NO_FAIL','a losable fail endGame is required');
  const res=(spec.result&&typeof spec.result==='object')?spec.result:{};
  if(!Array.isArray(res.titles)||res.titles.length<2) err('/result/titles','NO_TITLES','settlement titles >=2');
  else res.titles.forEach((t,i)=>{ if(!t||typeof t.minScore!=='number'||typeof t.title!=='string'||t.title.length>16
      ||typeof t.caption!=='string'||t.caption.length>30) err(`/result/titles/${i}`,'BAD_TITLE','title/caption typed and capped'); });
  if(!res.failTitles||typeof res.failTitles!=='object'||!Object.keys(res.failTitles).length)
    err('/result/failTitles','NO_FAIL_TITLE','fail title required');
  else Object.entries(res.failTitles).forEach(([k,v])=>{
    if(!failReasons.has(k)) err('/result/failTitles/'+k,'ORPHAN_FAIL_TITLE','failTitle key must match an endGame fail reason');
    if(!v||typeof v.title!=='string'||v.title.length>16||typeof v.caption!=='string'||v.caption.length>30)
      err('/result/failTitles/'+k,'BAD_TITLE','fail title/caption typed and capped'); });
  failReasons.forEach(r=>{ if(!res.failTitles||!res.failTitles[r])
    err('/result/failTitles/'+r,'MISSING_FAIL_TITLE','every fail reason needs a fail title'); });
  }catch(e){ err('/','VALIDATOR_GUARD','spec rejected: '+e.message); }
  return {ok:errors.length===0, errors};
}

/* Wrap a game spec as an A2UI v1.0 createSurface message.
   UI shell = basic-catalog-shaped components; the game itself is ONE
   custom-catalog component (JumiGameStage) carrying the declarative spec.
   Per-frame entity state never enters the A2UI data model; only HUD vars do. */
function toA2UIMessage(spec){
  return { createSurface: {
    surfaceId: 'jumi-game', catalogId: CATALOG_ID, sendDataModel: false,
    dataModel: { score: 0, lives: (spec.vars&&spec.vars.lives)||null, phase: 'attract' },
    components: [
      { id:'root', component:'Column', children:['title','instruction','stage','hud'] },
      { id:'title', component:'Text', text: spec.meta.title },
      { id:'instruction', component:'Text', text: spec.meta.instruction },
      { id:'stage', component:'JumiGameStage', spec },
      { id:'hud', component:'ScoreBoard', score:{'@path':'/score'} }
    ] } };
}

function createVM(spec, seed){
  const rand=rng(seed||1);
  const state={ t:0, phase:'playing', vars:Object.assign({},spec.vars), entities:[], speech:'', shake:0, freeze:0,
    ended:null, pointer:{x:180,y:540,down:false}, events:[] };
  let nextId=1;
  const templates=spec.templates||{};
  function instantiate(tpl, over){
    const e=Object.assign({}, tpl, over||{});
    e.id=e.id||('e'+(nextId++)); e.vx=e.vx||0; e.vy=e.vy||0; e.born=state.t;
    e.tags=(e.hitbox&&e.hitbox.tags)||[];
    state.entities.push(e); return e;
  }
  (spec.entities||[]).forEach(e=>instantiate(e));
  const spawnerState=(spec.spawners||[]).map(s=>({s,next:(s.startAtMs!=null?s.startAtMs:s.everyMs),laneIdx:0}));
  const firedOnce=new Set();

  function pickTemplate(s){
    if(s.template) return s.template;
    const total=s.pick.reduce((a,p)=>a+p.weight,0); let r=rand()*total;
    for(const p of s.pick){ r-=p.weight; if(r<=0) return p.template; }
    return s.pick[s.pick.length-1].template;
  }
  function spawnFrom(s, st){
    const name=pickTemplate(s); const tpl=templates[name]; if(!tpl) return;
    if(state.entities.length>=LIMITS.entities) return;
    let x=180, y=(s.y!=null?s.y:-30);
    if(Array.isArray(s.x)&&s.x[0]==='rand') x=s.x[1]+rand()*(s.x[2]-s.x[1]);
    else if(typeof s.x==='number') x=s.x;
    if(s.lanePick==='cycleAllLanes'){ const lanes=[70,180,290]; x=lanes[st.laneIdx++%3]; }
    else if(s.lanePick==='random'){ x=[70,180,290][Math.floor(rand()*3)]; }
    if(s.zone==='safeArea'){ x=50+rand()*260; y=470+rand()*110; }
    let vy=0;
    if(Array.isArray(s.vy)&&s.vy[0]==='ramp'){ const f=clamp(state.t/(spec.meta.durationSec*1000),0,1); vy=s.vy[1]+(s.vy[2]-s.vy[1])*f; }
    else if(typeof s.vy==='number') vy=s.vy;
    instantiate(tpl,{x,y,vy,ttlMs:s.ttlMs||null});
  }
  function applyEffect(fx, ctx){
    const [op,a,b]=fx;
    switch(op){
      case 'add': state.vars[a]=(state.vars[a]||0)+b; break;
      case 'set': state.vars[a]=b; break;
      case 'clamp': state.vars[a]=clamp(state.vars[a]||0,b,fx[3]); break;
      case 'despawn': { const t=a==='other'?ctx.other:a==='target'?ctx.target:state.entities.find(e=>e.id===a);
        if(t) state.entities=state.entities.filter(e=>e!==t); break; }
      case 'speech': state.speech=a; state.events.push({type:'speech',text:a}); break;
      case 'shake': state.shake=Math.max(state.shake,a||6); break;
      case 'freeze': state.freeze=Math.max(state.freeze,a||300); break;
      case 'playAnim': { const t=state.entities.find(e=>e.id===a); if(t) t.anim=b; break; }
      case 'moveToLane': { const t=state.entities.find(e=>e.id===a); const lanes=(t&&t.move&&t.move.lanes)||[70,180,290];
        if(t) t.x=lanes[clamp(state.vars[b]||0,0,lanes.length-1)]; break; }
      case 'particles': case 'sound': state.events.push({type:op,kind:a}); break;
      case 'endGame': if(!state.ended) state.ended={reason:(a&&a.reason)||'time', atMs:state.t}; break;
      case 'gotoPhase': state.phase=a; break;
      case 'teleport': { const t=state.entities.find(e=>e.id===a); if(t){t.x=b;t.y=fx[3];} break; }
      case 'setVelocity': { const t=state.entities.find(e=>e.id===a); if(t){t.vx=b;t.vy=fx[3];} break; }
      case 'impulse': { const t=state.entities.find(e=>e.id===a); if(t){t.vx+=b;t.vy+=fx[3];} break; }
      case 'show': case 'hide': { const t=state.entities.find(e=>e.id===a); if(t) t.hidden=(op==='hide'); break; }
      case 'spawn': if(templates[a]&&state.entities.length<LIMITS.entities) instantiate(templates[a], b||{}); break;
    }
  }
  function fire(type, ctx){
    ctx=ctx||{};
    (spec.rules||[]).forEach((r,i)=>{
      if(state.ended) return;
      const on=r.on; if(on.type!==type) return;
      if(type==='collide' && !(ctx.aTags.includes(on.a)&&ctx.bTags.includes(on.b))) return;
      if(type==='tap' && on.tag && !(ctx.targetTags||[]).includes(on.tag) && on.tag!=='stage') return;
      if(type==='tap' && on.tag==='stage' && ctx.target) return;
      if(type==='swipe' && on.dir && on.dir!==ctx.dir) return;
      if(type==='exitBounds' && on.tag && !(ctx.entity.tags||[]).includes(on.tag)) return;
      if(type==='varCross'){ const v=state.vars[on.var]; const ok=on.op==='<='?v<=on.value:on.op==='>='?v>=on.value:v===on.value; if(!ok) return; }
      if(r.once){ if(firedOnce.has(i)) return; firedOnce.add(i); }
      (r.do||[]).forEach(fx=>applyEffect(fx,ctx));
    });
  }
  function step(dtMs, input){
    dtMs=clamp(dtMs||16,1,100);
    if(state.ended) return state;
    input=input||{};
    if(input.pointer) state.pointer=Object.assign(state.pointer,input.pointer);
    if(state.freeze>0){ state.freeze-=dtMs; state.t+=dtMs; return state; }
    state.t+=dtMs;
    // spawners
    spawnerState.forEach(st=>{ while(state.t>=st.next){ spawnFrom(st.s,st); st.next+=st.s.everyMs; } });
    // input events
    (input.taps||[]).forEach(p=>{
      const hit=[...state.entities].reverse().find(e=>Math.abs(p.x-e.x)<=(e.w||48)/2+8 && Math.abs(p.y-e.y)<=(e.h||48)/2+8);
      fire('tap',{target:hit||null,targetTags:hit?hit.tags:[],other:hit});
    });
    (input.swipes||[]).forEach(dir=>fire('swipe',{dir}));
    // movement
    const player=state.entities.find(e=>e.role==='player');
    state.entities.forEach(e=>{
      if(e.move&&e.move.followPointerX){ const b=e.move.bounds||[44,316]; e.x=clamp(state.pointer.x,b[0],b[1]); }
      e.x+=(e.vx||0)*dtMs/1000; e.y+=(e.vy||0)*dtMs/1000;
    });
    // ttl + exit bounds
    [...state.entities].forEach(e=>{
      if(e.ttlMs && state.t-e.born>e.ttlMs) state.entities=state.entities.filter(x=>x!==e);
      else if(e.y>700||e.y<-220||e.x<-160||e.x>520){ state.entities=state.entities.filter(x=>x!==e); fire('exitBounds',{entity:e,other:e}); }
    });
    // collisions (player-centric in v1)
    if(player){
      [...state.entities].forEach(e=>{
        if(e===player||state.ended) return;
        const overlap=Math.abs(e.x-player.x)<((e.w||44)+(player.w||44))/2*0.82 && Math.abs(e.y-player.y)<((e.h||44)+(player.h||44))/2*0.82;
        if(overlap&&state.t-(e._lastCollide||-9999)>=500){e._lastCollide=state.t;fire('collide',{aTags:player.tags,bTags:e.tags,other:e});}
      });
    }
    // tick rules
    (spec.rules||[]).forEach((r,i)=>{
      if(r.on.type==='tick' && r.on.everyMs){
        r._acc=(r._acc||0)+dtMs;
        let guard=0; while(r._acc>=r.on.everyMs&&guard++<20){ r._acc-=r.on.everyMs; if(!state.ended) (r.do||[]).forEach(fx=>applyEffect(fx,{})); }
      }
    });
    // varCross + timer
    fire('varCross',{});
    if(state.t>=spec.meta.durationSec*1000 && !state.ended) fire('timerEnd',{});
    if(state.t>=spec.meta.durationSec*1000+2000 && !state.ended) state.ended={reason:'time',atMs:state.t};
    state.shake=Math.max(0,state.shake-dtMs/40);
    return state;
  }
  return { state, step, spec };
}

function resultFor(spec, state){
  const reason=state.ended?state.ended.reason:'time';
  const fail=spec.result.failTitles&&spec.result.failTitles[reason];
  if(fail) return {title:fail.title,caption:fail.caption,score:state.vars.score||0,reason,failed:true};
  const sorted=[...spec.result.titles].sort((a,b)=>b.minScore-a.minScore);
  const hit=sorted.find(t=>(state.vars.score||0)>=t.minScore)||sorted[sorted.length-1];
  return {title:hit.title,caption:hit.caption,score:state.vars.score||0,reason,failed:false};
}

/* Degenerate simulation: same VM, scripted bots. Publish gate evidence. */
function simulate(spec, bot, seed){
  const vm=createVM(JSON.parse(JSON.stringify(spec)), seed);
  const dt=50; let tapCooldown=0;
  while(!vm.state.ended && vm.state.t<spec.meta.durationSec*1000+3000){
    const s=vm.state; const input={taps:[],swipes:[]};
    const player=s.entities.find(e=>e.role==='player');
    if(bot==='greedy'&&player){
      const goals=s.entities.filter(e=>e.role==='collectible');
      const hazards=s.entities.filter(e=>e.role==='hazard');
      if(spec.meta.inputMode==='dragX'&&goals.length){
        const near=goals.sort((a,b)=>Math.abs(a.y-player.y)-Math.abs(b.y-player.y))[0];
        let tx=near.x;
        const danger=hazards.find(h=>Math.abs(h.x-tx)<70&&h.y>player.y-220&&h.y<player.y);
        if(danger) tx=clamp(tx+(tx<180?130:-130),44,316);
        input.pointer={x:tx,y:player.y};
      } else if(spec.meta.inputMode==='swipe'){
        tapCooldown-=dt;
        const lanes=[70,180,290];
        const safe=lanes.filter(lx=>!hazards.some(h=>Math.abs(h.x-lx)<40&&h.y>player.y-340&&h.y<player.y+140));
        const danger=hazards.some(h=>Math.abs(h.x-player.x)<40&&h.y>player.y-340&&h.y<player.y);
        if(tapCooldown<=0&&(danger||goals.length)){
          let target=player.x;
          if(danger&&safe.length) target=safe.sort((a,b)=>Math.abs(a-player.x)-Math.abs(b-player.x))[0];
          else if(goals.length){ const g=goals.sort((a,b)=>b.y-a.y)[0];
            if(safe.includes(g.x)) target=g.x; }
          if(target<player.x-40){input.swipes.push('left');tapCooldown=300;}
          else if(target>player.x+40){input.swipes.push('right');tapCooldown=300;}
        }
      } else if(spec.meta.inputMode==='tap'){
        tapCooldown-=dt;
        if(goals.length&&tapCooldown<=0){ input.taps.push({x:goals[0].x,y:goals[0].y}); tapCooldown=350; }
      }
    } else if(bot==='spamCenter'){
      tapCooldown-=dt; if(tapCooldown<=0){ input.taps.push({x:180,y:400}); tapCooldown=200; }
      input.pointer={x:180,y:540};
    } else if(bot==='holdLeft'){ input.pointer={x:44,y:540}; }
    // idle: no input at all
    vm.step(dt,input);
  }
  return {score:vm.state.vars.score||0, ended:vm.state.ended, result:resultFor(spec,vm.state)};
}
function degenerateReport(spec, seeds){
  seeds=seeds||40; const bots=['idle','spamCenter','holdLeft','greedy']; const out={};
  bots.forEach(bot=>{ const runs=[]; for(let i=1;i<=seeds;i++) runs.push(simulate(spec,bot,i*7919));
    const scores=runs.map(r=>r.score).sort((a,b)=>a-b);
    out[bot]={median:scores[Math.floor(scores.length/2)], max:scores[scores.length-1],
      failRate:runs.filter(r=>r.result.failed).length/runs.length,
      endedRate:runs.filter(r=>r.ended).length/runs.length}; });
  const cap=Math.max(2,out.greedy.median*0.4);
  out.pass = out.greedy.median>out.idle.median && out.idle.median<=cap
    && out.spamCenter.median<=cap && out.holdLeft.median<=cap
    && bots.every(b=>out[b].endedRate>=0.95);
  return out;
}

const api={CATALOG_ID,LIMITS,ASSET_IDS,INPUT_MODES,ROLES,EVENTS,EFFECTS,validateSpec,toA2UIMessage,createVM,resultFor,simulate,degenerateReport};
if(typeof module!=='undefined'&&module.exports) module.exports=api;
root.JumiA2UI=api;
})(typeof window!=='undefined'?window:globalThis);
