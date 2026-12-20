/* 《焗米還剩幾％毛》純邏輯（可測）
 * 學機制不抄題材：原作《斬撃豆腐》(くまお) 的機制精髓——
 *   自動前進只控制左右、斬擊線先預告、被切真的少一塊（％小數點）、
 *   每 50cm 換招（加速／雙刀交叉／格子／看不見／終盤亂斬）、
 *   剩 <10% 變成另一種結局、到終點的殘存％就是分數。
 * 題材換成焗米自己的恐懼：美容師要把焗米剃成獅子頭，
 *   罐頭在美容桌另一端 300cm 外。焗米自己往罐頭跑，你只能左右閃。
 * Mindset 十欄：
 *  核心樂趣：看著自己的毛一塊一塊飛走，％數往下掉，心臟跟著掉。
 *  差異化：身體本身就是血條與分數，被剪小反而更好閃（越慘越好躲、越沒分）。
 *  核心循環：看線 → 左右閃 → 喀嚓（或沒事）→ 毛變少／身體變窄 → 再看線。
 *  決策：貼邊只會被削小塊、站中間可能被對半剃；格子區要選縫。
 *  風險：貪中間的罐頭香氣加速？不——風險是為了保毛站太邊，下一刀雙刀封邊。
 *  進程：每 50cm 換招，身體越窄越好閃但分數越低。
 *  真恐懼：被剃光穿毛衣拍照上傳（獅子頭羞辱照），不是文案，是結局畫面。
 *  可輸後果：毛 <10% 當場結局；到終點％太低一樣被笑，戰書帶著％丟人。
 *  灰盒：本檔 logic + 模擬測試先行（全不動必禿、亂晃必禿、完美閃 100%）。
 *  分享瞬間：結算「我只剩 37.2% 毛」＋禿焗米大臉，叫朋友同一把剪刀比誰毛多。
 */
(function (global) {
  'use strict';
  var TOTAL_CM = 300, DURATION = 48; // 48 秒跑完 300cm
  var BODY_W = 0.68; // 身體寬（lane 座標 -1..1，初始毛寬 1 對應 0.68）
  function hashSeed(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function gauss(rand){return (rand()+rand()+rand()-1.5)/1.5} // -1..1 偏中心
  /* 區間招式：0-50 單刀慢、50-100 加速、100-150 雙刀交叉、
   * 150-200 格子（多線留縫）、200-250 看不見（只看美容師傾斜）、250-300 終盤紅線亂斬 */
  var ZONES = [
    { from:0,   name:'美容師熱身', interval:1.55, warn:1.0,  kind:'single' },
    { from:50,  name:'剪刀變快了', interval:1.22, warn:0.88,  kind:'single' },
    { from:100, name:'兩把剪刀',   interval:1.55, warn:0.95, kind:'double' },
    { from:150, name:'格子剃',     interval:1.8,  warn:1.05, kind:'grid' },
    { from:200, name:'看不見＋假動作', interval:1.32, warn:0.95, kind:'trick' },
    { from:250, name:'終盤亂剃',   interval:0.85, warn:0.6, kind:'final' }
  ];
  function zoneAt(cm){var z=ZONES[0];for(var i=0;i<ZONES.length;i++)if(cm>=ZONES[i].from)z=ZONES[i];return z}
  /* 產生整場剪刀表（種子決定，朋友同一把剪刀）。
   * 每刀：{t: 落刀秒, warn: 預告秒, lines:[{p: lane位置, angle}], kind, cm} */
  function makeSchedule(seedStr){
    var rand=rng(hashSeed(String(seedStr||'fur-percent')));
    var out=[], t=1.6;
    while(t < DURATION-0.8){
      var cm=t/DURATION*TOTAL_CM, z=zoneAt(cm), lines=[];
      /* 瞄準制：a = 相對預告當下玩家位置的偏移。美容師盯著你剪，
       * 貼邊／站著不動都會被瞄；預告後移動才是閃。種子決定偏移表。 */
      if(z.kind==='single'||z.kind==='final'){
        var a = rand()<0.72 ? gauss(rand)*0.24 : (rand()*2-1)*0.52;
        lines=[{a:a, angle:(rand()*2-1)*0.5}];
      } else if(z.kind==='trick'){
        /* 超越原作的一招：假動作。線先騙你往一邊閃，落刀前跳到另一邊；
         * 或完全看不見。看美容師的眼睛（傾斜方向）才是真的。 */
        var a2 = gauss(rand)*0.3;
        if(rand()<0.55) lines=[{a:a2, angle:(rand()*2-1)*0.5, feint:(rand()<0.5?-1:1)*(0.55+rand()*0.4)}];
        else lines=[{a:a2, angle:(rand()*2-1)*0.5, invisible:true}];
      } else if(z.kind==='double'){
        var c=gauss(rand)*0.18, gap=0.52+rand()*0.22;
        lines=[{a:c-gap/2, angle:0.45},{a:c+gap/2, angle:-0.45}];
      } else if(z.kind==='grid'){
        var gapC=(rand()*2-1)*0.6, step=0.46;
        for(var gx=-1.05;gx<=1.06;gx+=step){
          if(Math.abs(gx-gapC)<step*0.55) continue; // 留一條縫
          lines.push({p:gx+(rand()-0.5)*0.06, angle:0}); // 格子是絕對位置，選縫鑽
        }
      }
      out.push({t:t, warn:z.warn, lines:lines, kind:z.kind, cm:cm, zone:z.name});
      t += z.interval*(0.88+rand()*0.24);
    }
    return out;
  }
  /* 毛區間 interval=[l,r]（-0.5..0.5，寬=毛％/100），玩家位置 x（lane）。
   * 刀落在 p：若切進身體，保留較大那邊，小塊飛走。回傳新區間與損失。 */
  function applySlash(interval, x, p){
    var l=interval[0], r=interval[1];
    var pl=(p-x)/BODY_W; // 刀在身體座標的位置
    if(pl<=l||pl>=r) return {interval:[l,r], lost:0, side:0};
    var leftKeep=pl-l, rightKeep=r-pl;
    if(leftKeep>=rightKeep) return {interval:[l,pl], lost:rightKeep, side:1};
    return {interval:[pl,r], lost:leftKeep, side:-1};
  }
  function pct(interval){return (interval[1]-interval[0])*100}
  /* 把一刀的線解析成絕對位置：有 a 的瞄準線以預告當下玩家位置 aimX 為基準 */
  function resolveLines(slash, aimX){
    return slash.lines.map(function(ln){
      return {p:(typeof ln.p==='number'?ln.p:Math.max(-1.12,Math.min(1.12,aimX+ln.a))),
        angle:ln.angle, feint:ln.feint||0, invisible:!!ln.invisible};
    });
  }
  /* 假動作跳完之後的最終落點 */
  function finalLines(slash, aimX){
    return resolveLines(slash,aimX).map(function(ln){
      return {p:Math.max(-1.12,Math.min(1.12,ln.p+ln.feint)), angle:ln.angle, feint:ln.feint, invisible:ln.invisible};
    });
  }
  /* 毛越少跑越快（被剃輕了）：滿毛速度 1.5，禿了 2.25。
   * 這是原作沒有的取捨：故意被削一點，換終盤的閃避速度。 */
  function moveSpeed(pctLeft){return 1.5+(1-Math.max(0,Math.min(100,pctLeft))/100)*0.75}
  /* 模擬：policy(t, nextSlash, interval) -> x。回傳 {pct, endCm, cuts} */
  function simulate(seedStr, policy, startCm){
    var sched=makeSchedule(seedStr), interval=[-0.5,0.5], cuts=0;
    var startT=(startCm||0)/TOTAL_CM*DURATION;
    for(var i=0;i<sched.length;i++){
      var s=sched[i]; if(s.t<startT) continue;
      var aimX=Math.max(-0.92,Math.min(0.92,policy(s.t-s.warn, s, interval)));
      var lines=finalLines(s, aimX);
      var x=policy(s.t, s, interval);
      x=Math.max(-0.92,Math.min(0.92,x));
      for(var j=0;j<lines.length;j++){
        var res=applySlash(interval,x,lines[j].p);
        if(res.lost>0){cuts++;interval=res.interval;}
      }
      if(pct(interval)<10) return {pct:pct(interval), endCm:s.cm, cuts:cuts, bald:true};
    }
    return {pct:pct(interval), endCm:TOTAL_CM, cuts:cuts, bald:false};
  }
  var api={TOTAL_CM:TOTAL_CM,DURATION:DURATION,BODY_W:BODY_W,ZONES:ZONES,zoneAt:zoneAt,
    makeSchedule:makeSchedule,applySlash:applySlash,pct:pct,simulate:simulate,resolveLines:resolveLines,finalLines:finalLines,moveSpeed:moveSpeed,hashSeed:hashSeed};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  global.FurPercent=api;
})(typeof window!=='undefined'?window:globalThis);
