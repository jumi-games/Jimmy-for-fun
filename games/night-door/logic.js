/* 超商夜班：不要開門 — 純邏輯（可測）
 * 靈感機制（學機制不抄題材）：一鍵、2 秒讀人、肌肉記憶陷阱、差一個的 14/15。
 * 題材撞台灣超商夜班自動門：只有「開門」一顆鍵，不按門就關。
 * 真恐懼：放錯人偷光罐頭架；把真客人關在門外被拍上網（名聲歸零）。
 * 退化策略必輸：全開→小偷偷光；全不開→名聲歸零。 */
(function (global) {
  'use strict';
  // kind: good=真客人(該開) bad=壞人(該關)
  // look: 決策前顯示的中性外觀名（不洩題）；name 是決策後才揭曉的真身
  // trap: 肌肉記憶陷阱（看起來像另一邊，線索才是真的）
  var POOL = [
    { id:'grandma-can', kind:'good', look:'阿嬤', face:'👵', name:'買罐頭的阿嬤', props:'🧺🥫', clue:'菜籃裡有罐頭，錢拿好了', say:'阿嬤買兩罐，回家餵貓。' },
    { id:'delivery', kind:'good', look:'外送員', face:'👨', name:'外送員', props:'🛵⛑️🛍️', clue:'安全帽＋餐袋，訂單號碼對得上', say:'取餐！尾號 520。' },
    { id:'kid', kind:'good', look:'小孩', face:'🧒', name:'拿零錢的小孩', props:'🪙🍙', clue:'手心攤開，零錢剛剛好', say:'我要買御飯糰……' },
    { id:'jumi', kind:'good', look:'橘白貓', face:'🐱', name:'焗米本貓', props:'🥫', clue:'橘白、白胸、雙眼都霧', say:'喵。（是我，開門）', cat:true },
    { id:'nurse', kind:'good', look:'護理師', face:'👩‍⚕️', name:'下夜班的護理師', props:'☕🧾', clue:'識別證掛著，買咖啡', say:'夜班結束，咖啡救命。' },
    { id:'grandpa-paper', kind:'good', look:'阿公', face:'👴', name:'買報紙的阿公', props:'📰🪙', clue:'每天這時候來，零錢備好', say:'報紙一份，老樣子。' },
    { id:'student', kind:'good', look:'學生', face:'🎒', name:'趕報告的學生', props:'💻🍜', clue:'筆電快沒電，來買泡麵', say:'拜託讓我進去充電……' },
    { id:'mom-milk', kind:'good', look:'抱寶寶的媽媽', face:'🤱', name:'買奶粉的媽媽', props:'🍼💳', clue:'抱著寶寶，卡拿在手上', say:'奶粉沒了，救命。' },
    // 陷阱好人：看起來可疑，線索是真的
    { id:'grandma-bag', kind:'good', trap:true, look:'阿嬤', face:'👵', name:'拿空袋的阿嬤', props:'🛍️🧾', clue:'空袋是回收袋，手上有發票', say:'袋子回收的啦，我有發票！' },
    { id:'delivery-nohelmet', kind:'good', trap:true, look:'外送員', face:'🧑', name:'沒戴安全帽的外送員', props:'🛍️📱', clue:'帽子拿在手上，手機訂單亮著', say:'帽子在這，訂單你看！' },
    { id:'hoodie-kid', kind:'good', trap:true, look:'連帽外套少年', face:'🧥', name:'連帽外套少年', props:'🍫🪙', clue:'帽子拉下，零錢和巧克力在手上', say:'……買巧克力。' },
    { id:'jumi-wet', kind:'good', trap:true, look:'橘白貓', face:'🐱', name:'淋濕的焗米', props:'🌧️🥫', clue:'全身濕，還是橘白白胸雙霧眼', say:'喵嗚。（下雨，開門）', cat:true },
    { id:'mask-mom', kind:'good', trap:true, look:'戴口罩的媽媽', face:'😷', name:'戴口罩的媽媽', props:'💊🧾', clue:'口罩下咳嗽，手上是藥單', say:'買退燒藥，孩子發燒。' },
    { id:'big-guy', kind:'good', trap:true, look:'壯漢', face:'💪', name:'壯漢', props:'🥛🧾', clue:'肌肉很大，買的是鮮奶和發票夾', say:'練完，補蛋白質。' },
    { id:'silent-grandma', kind:'good', trap:true, look:'阿嬤', face:'👵', name:'沒叮咚的阿嬤', props:'🧺🥫', clue:'門沒響，但她站很久了', say:'門怎麼不開……', silent:true },
    // 壞人
    { id:'shadow-cat', kind:'bad', look:'黑貓', face:'🐈‍⬛', name:'影子貓', props:'🥫', clue:'全黑，沒有白胸，眼睛太亮', say:'喵。（聲音不對）', shadow:true },
    { id:'empty-bag', kind:'bad', look:'戴帽子的人', face:'🧢', name:'拿空袋的人', props:'🛍️', clue:'大空袋，兩手空空沒錢', say:'我……看看就好。' },
    { id:'fake-delivery', kind:'bad', look:'外送員', face:'🧑', name:'假外送員', props:'🛍️', clue:'餐袋是空的，講不出訂單號碼', say:'取餐啦，快開！' },
    { id:'drunk', kind:'bad', look:'大叔', face:'🥴', name:'喝醉的大叔', props:'🍺', clue:'站不穩，酒瓶還沒喝完', say:'再來一手啦～' },
    { id:'mask-bag', kind:'bad', look:'戴口罩的人', face:'😷', name:'口罩＋空袋', props:'🛍️🧤', clue:'戴手套，空袋張開著', say:'……（不講話）' },
    // 陷阱壞人：看起來像好人
    { id:'fake-grandma', kind:'bad', trap:true, look:'阿嬤', face:'👵', name:'假阿嬤', props:'🧺', clue:'菜籃是空的，鞋子是跑鞋', say:'買罐頭啦，快開門！' },
    { id:'fake-jumi', kind:'bad', trap:true, look:'橘白貓', face:'🐱', name:'假焗米', props:'🥫', clue:'橘白沒錯，但雙眼清澈、白胸是假的', say:'喵。（太標準了）', cat:true, fake:true },
    { id:'kid-bag', kind:'bad', trap:true, look:'小孩', face:'🧒', name:'背大袋的小孩', props:'🎒🛍️', clue:'袋子比人還大，眼睛一直看貨架', say:'我幫媽媽買東西……' },
    { id:'uniform', kind:'bad', trap:true, look:'穿制服的人', face:'👮', name:'穿制服的人', props:'🔦', clue:'制服沒名牌，拿手電筒照貨架', say:'例行檢查，開門。' }
  ];
  function hashSeed(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function shuffle(arr,rand){var a=arr.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(rand()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
  /* 一晚 24 位訪客：恰好 15 位真客人（14/15 的那個 15）、9 位壞人。
   * 前 4 位是教學（明顯好/壞交錯），之後陷阱比例上升、窗口變短。 */
  function makeNight(seedStr){
    var rand=rng(hashSeed(String(seedStr||'night-door')));
    var goods=shuffle(POOL.filter(function(v){return v.kind==='good'}),rand);
    var bads=shuffle(POOL.filter(function(v){return v.kind==='bad'}),rand);
    // 15 good: pool has 15 good; 9 bad: pool has 9 bad. Use all, order is the game.
    var deck=goods.concat(bads);
    // 教學開頭：明顯好、明顯壞、明顯好、明顯壞（非 trap 優先）
    function take(pred){for(var i=0;i<deck.length;i++){if(pred(deck[i]))return deck.splice(i,1)[0]}return deck.shift()}
    var head=[
      take(function(v){return v.kind==='good'&&!v.trap}),
      take(function(v){return v.kind==='bad'&&!v.trap}),
      take(function(v){return v.kind==='good'&&!v.trap}),
      take(function(v){return v.kind==='bad'&&!v.trap})
    ];
    deck=shuffle(deck,rand);
    // 後段塞陷阱：把 trap 往後排（前半 trap 機率低）
    deck.sort(function(a,b){return (a.trap?1:0)-(b.trap?1:0) + (rand()-0.5)*1.2});
    return head.concat(deck).map(function(v,i){
      return Object.assign({},v,{idx:i,windowMs:Math.round(2800 - i*55)}); // 2.8s -> ~1.54s
    });
  }
  function newState(){return {cans:6,hearts:3,saved:0,stolen:0,turnedAway:0,blocked:0,score:0,over:false,won:false,cause:''}}
  /* open=true 按了開門；open=false 門自己關了 */
  function resolve(state,v,open){
    var s=Object.assign({},state),msg='';
    if(v.kind==='good'&&open){s.saved++;s.cans+=1;s.score+=100;msg='叮咚！'+v.name+'進來了，罐頭架 +1 🥫'}
    else if(v.kind==='good'&&!open){s.turnedAway++;s.hearts--;s.score-=50;
      msg='門關上了。'+v.name+'站在外面……被路人拍下來了 📱 名聲 -1'}
    else if(v.kind==='bad'&&open){s.stolen+=3;s.cans-=3;s.score-=80;
      msg='完了！'+v.name+'衝進來抱走 3 罐就跑 🥫🥫🥫'}
    else {s.blocked++;s.score+=60;msg='門沒開。'+v.name+'摸摸鼻子走了。擋得好。'}
    if(s.cans<=0){s.over=true;s.cause='罐頭架被偷光了。焗米站在空架子前面，餓。'}
    else if(s.hearts<=0){s.over=true;s.cause='名聲歸零。影片上熱搜了：「這家超商把客人關在門外」。'}
    return {state:s,msg:msg};
  }
  function finish(state,totalGood){
    var s=Object.assign({},state);
    if(!s.over){s.over=true;s.won=true;
      s.cause = s.saved>=totalGood ? '15/15 全救！天亮了，一個客人都沒漏。'
        : '天亮了。你救了 '+s.saved+'/'+totalGood+' 位客人。差的那個，還站在門外看你。';}
    return s;
  }
  var api={POOL:POOL,makeNight:makeNight,newState:newState,resolve:resolve,finish:finish,hashSeed:hashSeed};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  global.NightDoor=api;
})(typeof window!=='undefined'?window:globalThis);
