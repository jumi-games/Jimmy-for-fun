/* 裝睡！焗米偷吃中 — 原創純邏輯（可測）
 * 不是閃刀：核心是「貪吃 vs 裝睡」的時間取捨。
 * 按住偷吃（越吃越快、聲音越大），放開裝睡（聲音消退）。
 * 主人腳步有真假：真腳步會探頭，被看到偷吃就沒收＋羞辱照；
 * 假腳步是電視/手機，嚇到裝睡只是白白浪費晚餐時間。
 * 真恐懼：被抓包魚沒收分數砍半；太膽小時間到魚被收走，餓著睡。
 * 退化策略必輸：一直按→探頭抓包；不按→0%；狂點→咀嚼沒加速＋聲音累積。 */
(function (global) {
  'use strict';
  var DURATION = 60;
  function hashSeed(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

  /* 主人時間軸：safe(可吃) → warn(腳步聲，真假未知要讀線索) → peek(探頭，真) 或 retreat(假，退走)
   * 線索：真=拖鞋啪搭聲＋門縫影子有腳；假=電視笑聲/手機震動＋影子不動。
   * 越後面 safe 越短、warn 越短、假的比例越高。 */
  function makeTimeline(seedStr){
    var rand=rng(hashSeed(String(seedStr||'pretend-sleep')));
    var segs=[],t=0,i=0;
    segs.push({phase:'safe',from:0,to:4,tell:'主人去洗手了，快吃！'});
    t=4;
    while(t<DURATION-2){
      var prog=t/DURATION;
      var safe=2.7-prog*1.25+rand()*1.25;            // 2.7~3.95 → 1.45~2.7
      var warn=1.7-prog*0.55+rand()*0.35;            // 1.7~2.05 → 1.15~1.5
      var fake=rand()<0.24+prog*0.26;                // 假腳步 24% → 50%
      var dog=!fake&&rand()<0.16;                    // 狗叫掩護：探頭前主人被狗引開
      segs.push({phase:'safe',from:t,to:t+safe,tell:'沒人。吃！'});
      t+=safe;
      segs.push({phase:'warn',from:t,to:t+warn,fake:fake,dog:dog,
        tell:fake?(rand()<0.5?'電視笑聲…影子沒動':'手機震動…門縫沒腳'):'拖鞋啪搭…門縫有腳！'});
      t+=warn;
      if(fake){ segs.push({phase:'retreat',from:t,to:t+0.9,fake:true,tell:'假的！白裝睡了'}); t+=0.9; }
      else if(dog){ segs.push({phase:'dog',from:t,to:t+2.6,tell:'狗叫了！主人被引開，狂吃！'}); t+=2.6; }
      else { segs.push({phase:'peek',from:t,to:t+1.25,tell:'主人探頭了！'}); t+=1.25; }
      i++;
    }
    segs.push({phase:'safe',from:t,to:DURATION,tell:'最後衝刺！'});
    return segs;
  }
  function segAt(segs,t){
    for(var i=0;i<segs.length;i++){ if(t>=segs[i].from&&t<segs[i].to) return segs[i]; }
    return segs[segs.length-1];
  }
  function createGame(seedStr){
    return {seed:String(seedStr||''),segs:makeTimeline(seedStr),t:0,eaten:0,noise:0,hot:0,caughtBy:null,
      chew:0,holding:false,toggles:0,caught:false,done:false,result:null,stage:0,events:[]};
  }
  /* step(state, dt, holding) — 回傳本步事件陣列（phase 變化/抓包/結算） */
  function step(s,dt,holding){
    var ev=[];
    if(s.done) return ev;
    var prevSeg=segAt(s.segs,s.t);
    if(holding!==s.holding){ s.toggles++; if(holding) s.noise=Math.min(100,s.noise+2.2); }
    s.holding=holding;
    s.t=Math.min(DURATION,s.t+dt);
    var seg=segAt(s.segs,s.t);
    if(seg!==prevSeg) ev.push({type:'phase',phase:seg.phase,tell:seg.tell,fake:!!seg.fake});
    var stage=Math.min(4,Math.floor(s.eaten/20));
    if(stage>s.stage){ s.stage=stage; ev.push({type:'stage',stage:stage}); }
    if(holding){
      s.chew=Math.min(3,s.chew+dt);
      var rate=1.15+s.chew*0.62;                       // 1.15%/s → 3.0%/s 連吃加速
      if(seg.phase==='dog') rate*=1.35;
      s.eaten=Math.min(100,s.eaten+rate*dt);
      var noiseRate=(1.1+s.chew*1.35+stage*0.8)*(seg.phase==='dog'?0.25:1);
      s.noise=Math.min(100,s.noise+noiseRate*dt);
    }else{
      s.chew=Math.max(0,s.chew-dt*2.2);
      s.noise=Math.max(0,s.noise-34*dt);
    }
    // 被抓：探頭時還在吃（即死，線索早就給了）；或聲音爆表還硬吃。
    // 聲音爆表給 0.6 秒反應窗並先警告：舊版在 safe→真 warn 轉換那一幀
    // noise=100 就即死，玩家連放開的機會都沒有，死得不明不白（QA 實測
    // 讀線索的 smart 策略 13% 全死在這個轉換幀）。
    if(seg.phase==='peek'&&holding){ s.caught=true; s.caughtBy='peek'; }
    if(holding&&s.noise>=100&&seg.phase!=='dog'){
      if(s.hot===0) ev.push({type:'noise'});
      s.hot+=dt;
      if(s.hot>=0.6){ s.caught=true; s.caughtBy='noise'; }
    }else s.hot=0;
    if(s.caught){ s.done=true; s.result='caught'; ev.push({type:'caught'}); return ev; }
    if(s.eaten>=100){ s.done=true; s.result='perfect'; ev.push({type:'perfect'}); return ev; }
    if(s.t>=DURATION){ s.done=true; s.result=s.eaten>=85?'feast':(s.eaten>=45?'full':'hungry'); ev.push({type:'timeup'}); }
    return ev;
  }
  function score(s){
    var base=s.eaten*10;
    if(s.result==='caught') base*=0.5;
    if(s.result==='perfect') base+=150;
    return Math.round(base);
  }
  function verdict(s){
    if(s.result==='caught'&&s.caughtBy==='noise') return '咀嚼聲太大，主人衝進來了！魚沒收，羞辱照已拍。';
    if(s.result==='caught') return '被抓包！魚沒收，羞辱照已拍。';
    if(s.result==='perfect') return '整條魚消失。主人以為是狗吃的。';
    if(s.eaten>=85) return '只剩魚骨。主人盯著狗看。';
    if(s.eaten>=45) return '吃一半裝沒事，肚子圓了。';
    if(s.eaten>=15) return '太膽小，魚被收走了。';
    return '裝睡裝到真的睡著，餓。';
  }
  /* 模擬：policy(state, seg) → holding bool。給退化策略測試用。 */
  function simulate(seedStr,policy){
    var s=createGame(seedStr),dt=1/30;
    while(!s.done){ step(s,dt,!!policy(s,segAt(s.segs,s.t))); }
    return s;
  }
  var api={DURATION:DURATION,makeTimeline:makeTimeline,segAt:segAt,createGame:createGame,
    step:step,score:score,verdict:verdict,simulate:simulate};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  global.PretendSleep=api;
})(typeof window!=='undefined'?window:globalThis);
