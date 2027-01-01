// 焗米手機升級：PWA 註冊＋震動回饋＋全螢幕＋安裝鈕（2026-12-12）
// 安裝鈕只在首頁顯示（2026-12-12 使用者回報：遊戲頁右下角卡畫面）＋可關閉、關了記住
(function(){
  if(window.__jumiMobile)return; window.__jumiMobile=1;
  var isEnPage=/(^|\/)en(\/|$)/.test(location.pathname)||new URLSearchParams(location.search).get('lang')==='en'; /* 重複 include 防全螢幕鈕/listener 疊加 */
  if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js').catch(function(){});}
  var buzz=function(ms){try{if(navigator.vibrate)navigator.vibrate(ms);}catch(e){}};
  window.jumiBuzz=buzz;
  document.addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('button,[role="button"],a'))buzz(8);
  },{passive:true});
  function init(){
    if(document.querySelector('canvas'))document.body.classList.add('jumi-game');
    /* 遊戲頁標記：路徑任一段是 games/<slug>/ 就算（子路徑部署/file:// 也成立），
       mobile.css 靠它把全螢幕鈕移出底部操作區 */
    if(/(^|\/)(games\/[^/]+\/|city\/city3d\/|a2ui\/)/.test(location.pathname))document.body.classList.add('jumi-game-page'); /* city3d/a2ui 不在 games/ 下也是遊戲頁 */
    var fs=document.createElement('button');fs.id='jumi-fs';
    /* 正圓保險(2026-12-17 四修,首席親眼說沒修好):不用 ⛶ 字形
       (各裝置字體渲染寬高不一、看起來歪),改 inline SVG 四角;
       尺寸/圓角/padding 寫 inline style,遊戲自己的 button{} 與
       舊快取 CSS 都蓋不掉。 */
    fs.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
    fs.style.cssText='width:48px;height:48px;min-width:48px;min-height:48px;aspect-ratio:1/1;box-sizing:border-box;padding:0;margin:0;border-radius:50%;display:flex;align-items:center;justify-content:center;line-height:0;box-shadow:none;appearance:none;-webkit-appearance:none;flex:none';
    fs.setAttribute('aria-label',isEnPage?'Fullscreen':'全螢幕');fs.title=isEnPage?'Fullscreen':'全螢幕';
    fs.onclick=function(){buzz(15);
      if(document.fullscreenElement)document.exitFullscreen();
      else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(function(){});};
    document.body.appendChild(fs);
  }
  var isHome=/^\/(en\/)?(index\.html)?$/.test(location.pathname);
  var deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;
    if(!isHome)return; /* 遊戲/漫畫等內頁不顯示，不遮玩法 */
    try{if(localStorage.getItem('jumi-install-dismissed'))return;}catch(err){}
    if(document.getElementById('jumi-install'))return;
    var wrap=document.createElement('div');wrap.id='jumi-install-wrap';
    var b=document.createElement('button');b.id='jumi-install';b.textContent=isEnPage?'📲 Add to home screen':'📲 裝到桌面';
    b.onclick=function(){buzz(15);wrap.remove();deferred.prompt();};
    var x=document.createElement('button');x.id='jumi-install-close';x.textContent='✕';
    x.setAttribute('aria-label',isEnPage?'Dismiss install prompt':'關閉安裝提示');x.title=isEnPage?'Close':'關閉';
    x.onclick=function(){buzz(8);wrap.remove();
      try{localStorage.setItem('jumi-install-dismissed','1');}catch(err){}};
    wrap.appendChild(b);wrap.appendChild(x);
    document.body.appendChild(wrap);});
  window.addEventListener('appinstalled',function(){
    var w=document.getElementById('jumi-install-wrap');if(w)w.remove();});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* 漏斗量測（2026-12-13 嗡嗡+鉗鉗；2026-12-14 壩壩擴全段）：
   game_started（遊戲頁載入）／stay30（可見停留≥30秒，全站頁面都送）／
   complete（JumiPlay.complete()）／share_clicked（JumiShare 成功回呼）／
   visitor_returned（anon id 跨日再訪）。曝光/點擊在首頁 index.html 送。
   每 session 每頁每事件只送一次（share 除外，後端 10 分鐘去重）。
   UTM 從網址帶入並存 session，之後同 session 進遊戲也算得到來源。
   slug 全站化：games/<slug> 用遊戲 slug，其餘用路徑 slug（comics-ep1、
   home、en-home），漫畫/互動頁不再是量測盲區。 */
(function(){
  if(window.__jumiPlay)return; window.__jumiPlay=1;
  try{
    var q=new URLSearchParams(location.search);
    /* 入口標記 ?src=（2026-12-31）：有些門戶儲存連結時剝除 utm_*、只保留
       一般參數（如 4388 兩入口），雙入口歸因分不開。src 只准小寫英數與
       連字號 1-32 字（亂填/注入/過長一律忽略），只在落地頁這次載入有效、
       不寫 localStorage、不持久化。send() 統一在 utm_campaign 為空時補
       src，涵蓋 game_started/complete/share_clicked/a2ui_* 全部事件；
       URL 已帶 utm_campaign、或 first-touch 已有 campaign、或呼叫端
       extra 明給 campaign 時都不補——first-touch 不被後來連結覆寫，
       舊連結無 src 行為不變。 */
    var srcRaw=(q.get('src')||'').toLowerCase();
    var srcTag=/^[a-z0-9-]{1,32}$/.test(srcRaw)?srcRaw:'';
    /* 歸因 first-touch（P0 修復）：30 天內已有歸因就不覆寫（後來的
       utm_source/share 連結不准蓋掉最初進站來源）；只在無歸因且帶
       utm_source 的外部進站時寫入，首頁卡片只有 utm_campaign 更不准
       覆寫；含 utm_medium 與 referrer host，存 localStorage 30 天。 */
    try{
      /* 自測裝置標記（2026-12-19 稽核修復）：localStorage＋cookie 雙寫，
         cookie 讓沒載 mobile.js 的頁面與 /api/can 同源請求也帶得到，
         伺服器讀 cookie 判 internal，不只靠 body 自願標記。
         ?jumi_internal=0 清除（換人用同一台裝置時）。 */
      if(q.get('jumi_internal')==='1'){localStorage.setItem('jumi-internal','1');
        document.cookie='jumi_internal=1; path=/; max-age=31536000; SameSite=Lax';}
      if(q.get('jumi_internal')==='0'){localStorage.removeItem('jumi-internal');
        document.cookie='jumi_internal=; path=/; max-age=0; SameSite=Lax';}
      /* 自家站清單（與 functions/_lib/traffic-class.js OWN_HOSTS 同步）：
         自家 referrer 不存 first-touch 歸因，否則站內互導污染 external 30 天 */
      var OWN_HOSTS=['jumi-games.pages.dev','jumi-saas.pages.dev','jumi-street.pages.dev',
        'jumi-quiz.pages.dev','jumi-pet.pages.dev','jumi-meme.pages.dev',
        'jumi-open-world.pages.dev','jumi-mcp.catjimmy.workers.dev','jumi-chat.catjimmy.workers.dev'];
      var isOwnHost=function(h){return OWN_HOSTS.some(function(o){return h===o||h.endsWith('.'+o);});};
      var attr=null;
      try{attr=JSON.parse(localStorage.getItem('jumi-attr')||'null');}catch(e){}
      if(attr&&Date.now()-attr.ts>30*864e5)attr=null;
      if(attr&&attr.referrer_host&&isOwnHost(attr.referrer_host)){attr=null;
        try{localStorage.removeItem('jumi-attr');}catch(e){}}
      if(!attr&&q.get('utm_source')){
        attr={utm_source:q.get('utm_source').slice(0,40),
          utm_medium:(q.get('utm_medium')||'').slice(0,40),
          utm_campaign:(q.get('utm_campaign')||'').slice(0,60),
          referrer_host:'',ts:Date.now()};
        try{if(document.referrer)attr.referrer_host=new URL(document.referrer).hostname;}catch(e){}
        localStorage.setItem('jumi-attr',JSON.stringify(attr));
      }else if(!attr&&document.referrer){
        try{var rh=new URL(document.referrer).hostname;
          if(rh&&rh!==location.hostname&&!isOwnHost(rh)){
            attr={utm_source:'',utm_medium:'referral',utm_campaign:'',referrer_host:rh,ts:Date.now()};
            localStorage.setItem('jumi-attr',JSON.stringify(attr));}}catch(e){}
      }
      window.__jumiAttr=attr||{utm_source:'',utm_medium:'',utm_campaign:'',referrer_host:''};
    }catch(e){window.__jumiAttr={utm_source:'',utm_medium:'',utm_campaign:'',referrer_host:''};}
    function pageSlug(){
      if(/(^|\/)a2ui\//.test(location.pathname)&&q.get('lang')==='en')return 'a2ui-en';
      var m=location.pathname.match(/\/games\/([a-z0-9-]+)\//);
      if(m)return m[1];
      var p=location.pathname.replace(/\/index\.html$/,'/').replace(/^\/|\/$/g,'');
      if(!p)return 'home';
      if(p==='en')return 'en-home';
      return p.replace(/\//g,'-').replace(/[^a-z0-9-]/g,'-').slice(0,60);
    }
    var game=pageSlug(), isGame=/\/games\/[a-z0-9-]+\//.test(location.pathname)||/(^|\/)city\//.test(location.pathname)||/(^|\/)a2ui\//.test(location.pathname)||/(^|\/)arena\//.test(location.pathname), sent={}; /* a2ui（一句話做遊戲）同 city3d：要領 session token，complete 才過後端驗證 */
    /* 貓城3D 漏斗斷點修復（2026-12-23）：city3d 不在 games/ 下，舊 isGame=false
       → 不領 session token → complete 被 /api/play 403 session_required 全擋、
       game_started 只靠手動 track、referral complete 也不送。量測實況（7天 external）：
       city-city3d 只有 stay30=1，started/complete/share 全 0。 */
    /* anon id：隨機、無 PII，只為跨日回訪；後端只存它的雜湊 */
    var anonId='';
    try{
      anonId=localStorage.getItem('jumi-anon-id')||'';
      if(!/^[a-zA-Z0-9-]{8,64}$/.test(anonId)){
        anonId=(window.crypto&&crypto.randomUUID)?crypto.randomUUID()
          :'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,14);
        localStorage.setItem('jumi-anon-id',anonId);
      }
    }catch(e){}
    /* 重試（P1）：舊版 sendBeacon/fire-and-forget 失敗就默默丟數。
       fetch keepalive 拿得到回應：網路錯誤/5xx 退避重試共 3 次；
       4xx（非法事件/限流）不重試。後端 1 小時去重，重送不會灌水。
       全失敗回呼 onFail 清掉已送標記，之後的頁面還能再送。 */
    function post(payload,onFail){
      var body=JSON.stringify(payload);
      var delays=[0,800,2400];
      function attempt(i){
        var p;
        try{
          p=fetch('/api/play',{method:'POST',headers:{'content-type':'application/json'},body:body,keepalive:true});
        }catch(e){ p=Promise.reject(e); }
        p.then(function(r){
          if(r&&(r.ok||(r.status>=400&&r.status<500)))return;
          retry(i);
        }).catch(function(){ retry(i); });
      }
      function retry(i){
        if(i+1<delays.length){ setTimeout(function(){attempt(i+1);},delays[i+1]); return; }
        /* fetch 全滅才退 sendBeacon（無回應確認，聊勝於無） */
        try{
          if(navigator.sendBeacon&&navigator.sendBeacon('/api/play',new Blob([body],{type:'application/json'})))return;
        }catch(e){}
        if(onFail)onFail();
      }
      attempt(0);
    }
    function send(event,extra,allowRepeat){
      if(event==='complete'&&typeof sendReferralComplete==='function')sendReferralComplete();
      var slug=(extra&&extra.game)||game;
      if(!allowRepeat){
        var skey=slug+'|'+event;
        if(sent[skey])return; sent[skey]=1;
        var key='jumi-play-'+slug+'-'+event;
        try{if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,'1');}catch(e){}
      }
      var at=window.__jumiAttr||{};
      var payload={game:slug,event:event,schema_version:'v2',anon_id:anonId,
        utm_source:at.utm_source||'',utm_medium:at.utm_medium||'',
        utm_campaign:at.utm_campaign||'',referrer_host:at.referrer_host||'',
        internal:!!(function(){try{return localStorage.getItem('jumi-internal')==='1';}catch(e){return false;}})(),
        webdriver:!!navigator.webdriver,
        session_token:window.__jumiSessionToken||''};
      if(extra){for(var k in extra)payload[k]=extra[k];}
      /* src 入口標記只補空的 utm_campaign（見上方 srcTag 註解）：
         attr/extra/URL 已有 campaign 都不覆寫，first-touch 語意不變。 */
      if(srcTag&&!payload.utm_campaign&&!q.get('utm_campaign'))
        payload.utm_campaign=srcTag;
      post(payload,function(){
        if(!allowRepeat){
          delete sent[slug+'|'+event];
          try{sessionStorage.removeItem('jumi-play-'+slug+'-'+event);}catch(e){}
        }
      });
    }
    /* session token：遊戲頁載入即領，complete/高分提交帶它證明真的開過頁 */
    var tokenReady=Promise.resolve('');
    if(isGame){
      tokenReady=fetch('/api/session?game='+encodeURIComponent(game))
        .then(function(r){return r.json();})
        .then(function(d){if(d&&d.session_token){window.__jumiSessionToken=d.session_token;
          try{sessionStorage.setItem('jumi-session-'+game,d.session_token);}catch(e){}}
          return window.__jumiSessionToken||'';})
        .catch(function(){return '';});
    }
    window.__jumiTokenReady=tokenReady;
    /* 引流獎勵（2026-12-23）：?ref=<碼> first-touch 歸因 30 天不覆寫；
       落地送 visit，完賽送 complete 計獎（後端 session 驗證＋去重＋上限）。
       自己的碼存 jumi-my-ref-code（/agnes/ 領碼），完賽雙方各 +5 罐。 */
    var refCode='';
    try{
      var storedRef=JSON.parse(localStorage.getItem('jumi-ref')||'null');
      if(storedRef&&Date.now()-storedRef.ts>30*864e5)storedRef=null;
      var urlRef=(q.get('ref')||'').toLowerCase();
      if(!storedRef&&/^[a-z0-9][a-z0-9-]{2,23}$/.test(urlRef)){
        storedRef={code:urlRef,ts:Date.now()};
        localStorage.setItem('jumi-ref',JSON.stringify(storedRef));
      }
      if(storedRef)refCode=storedRef.code;
      if(urlRef&&/^[a-z0-9][a-z0-9-]{2,23}$/.test(urlRef)){
        fetch('/api/referral',{method:'POST',headers:{'content-type':'application/json'},
          body:JSON.stringify({action:'visit',code:urlRef}),keepalive:true}).catch(function(){});
      }
    }catch(e){}
    window.__jumiRefCode=refCode;
    var referralCompleteSent=false;
    function sendReferralComplete(){
      if(!refCode||referralCompleteSent||!isGame)return;
      referralCompleteSent=true;
      tokenReady.then(function(token){
        var mine='';try{mine=localStorage.getItem('jumi-my-ref-code')||'';}catch(e){}
        fetch('/api/referral',{method:'POST',headers:{'content-type':'application/json'},
          body:JSON.stringify({action:'complete',code:refCode,game:game,
            session_token:token||window.__jumiSessionToken||'',
            invitee_code:mine,webdriver:!!navigator.webdriver}),
          keepalive:true}).catch(function(){});
      });
    }
    window.JumiPlay={
      complete:function(extra){tokenReady.then(function(){send('complete',extra);});},
      /* allowRepeat：同 session 可重送（如 a2ui 第 1、2 句各一筆，靠 position
         分辨、後端去重鍵含 position）；預設每 session 每事件只送一次。 */
      track:function(event,extra,allowRepeat){send(event,extra,!!allowRepeat);},
      shareClicked:function(medium,slug){
        send('share_clicked',{game:slug||game,medium:medium||'page'},true);}
    };
    /* 跨日回訪：上次造訪日 != 今天才送，一天最多一次（送完更新日期） */
    try{
      var today=new Date().toLocaleDateString('en-CA'); /* YYYY-MM-DD 本地日 */
      var lastDay=localStorage.getItem('jumi-last-day')||'';
      if(lastDay&&lastDay!==today)send('visitor_returned');
      localStorage.setItem('jumi-last-day',today);
    }catch(e){}
    if(isGame)send('game_started');
    /* complete 通用接線（P0：121 款僅 33 款手接）：玩家互動後，結算標記
       （再玩一次/重新開始/遊戲結束/結算/戰報）變可見即送 complete 一次。
       已手接的款 send() 去重擋重送。 */
    if(isGame){
      var interacted=false,completeSent=false;
      ['pointerdown','keydown','touchstart'].forEach(function(ev){
        document.addEventListener(ev,function(){interacted=true;},{passive:true});});
      var END_RE=/(再玩一次|重新開始|再來一局|遊戲結束|結算|戰報|play again|game over)/i;
      var checkEnd=function(){
        if(!interacted||completeSent)return;
        var els=document.querySelectorAll('button,a,[class*=result],[class*=over],[class*=end],[id*=result],[id*=over]');
        for(var i=0;i<els.length;i++){
          var el=els[i];
          if(el.offsetParent===null&&getComputedStyle(el).position!=='fixed')continue;
          var t=(el.textContent||'').trim();
          if(t.length>0&&t.length<400&&END_RE.test(t)){
            completeSent=true;
            tokenReady.then(function(){send('complete');});
            return;
          }
        }
      };
      try{new MutationObserver(function(){setTimeout(checkEnd,300);})
        .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style','hidden']});}catch(e){}
      setInterval(checkEnd,2000);
    }
    var visibleMs=0,last=Date.now();
    var timer=setInterval(function(){
      var now=Date.now();
      if(document.visibilityState==='visible')visibleMs+=now-last;
      last=now;
      if(visibleMs>=30000){clearInterval(timer);send('stay30');}
    },1000);
  }catch(e){}
})();

/* 統一分享＋UTM（2026-12-13 第一批推廣）：全站分享連結一律帶
   utm_source=share&utm_medium=<位置>&utm_campaign=<頁面slug>，
   /api/play 已會收 utm，分享來的玩家終於量得到。
   window.JumiShare.share({text,medium,campaign}) → 'shared'|'copied'|'cancelled'|'failed'
   share_clicked 去重（2026-12-17）：有 core 時 core.share 自己送、這裡不重送；
   沒 core 的備援路徑才由 trackShare 送。取消（AbortError）兩條路都不送。
   非遊戲頁（首頁/漫畫/貼圖/合作/press 等）左下角浮出分享鈕；
   遊戲頁不加浮鈕遮畫面，結算分享走 leaderboard.js 的分享戰績鈕。 */
(function(){
  if(window.__jumiShareInit)return; window.__jumiShareInit=1;
  /* 有 jumi-core.js 就用它的實作（同一套分享/UTM），這裡只負責浮鈕；沒載 core 才用下面備援 */
  var core=window.JumiCore||null;
  /* 戰書圖卡引擎（2026-12-20）：沒載 core 的頁面也帶圖；core 頁由 core 自己載 */
  if(!core&&!window.JumiCard){
    try{
      var me=document.querySelector('script[src*="mobile.js"]');
      var el=document.createElement('script');el.async=true;
      el.src=me?me.src.replace(/mobile\.js.*$/,'share-card.js'):'/assets/share-card.js';
      (document.head||document.body).appendChild(el);
    }catch(e){}
  }
  function slug(){ if(core)return core.slug();
    var m=location.pathname.match(/\/games\/([a-z0-9-]+)\//);
    if(m)return m[1];
    var p=location.pathname.replace(/\/index\.html$/,'/').replace(/^\/|\/$/g,'');
    return p?p.replace(/\//g,'-'):'home';
  }
  function shareUrl(medium,campaign){ if(core)return core.utm.url(medium,campaign);
    var canon=document.querySelector('link[rel="canonical"]');
    var base=(canon&&canon.href)||(location.origin+location.pathname);
    var u;
    try{u=new URL(base);}catch(e){u=new URL(location.href);}
    u.search='';u.hash='';
    u.searchParams.set('utm_source','share');
    u.searchParams.set('utm_medium',medium||'page');
    u.searchParams.set('utm_campaign',campaign||slug());
    return u.toString();
  }
  /* writeText 被擋也要降級 execCommand（對齊 jumi-core.js copy）：跨源 iframe
     （itch 等門戶嵌入）預設 permissions-policy 不給 clipboard-write/web-share，
     writeText 直接 NotAllowedError；舊寫法 catch 回 false 就死路，
     2026-12-30 itch iframe 實測分享鈕只剩「Send failed. Tap again」無限重試。 */
  function copyText(t){
    if(navigator.clipboard&&navigator.clipboard.writeText)
      return navigator.clipboard.writeText(t).then(function(){return true;})
        .catch(function(){return copyFallback(t);});
    return Promise.resolve(copyFallback(t));
  }
  function copyFallback(t){
    try{
      var ta=document.createElement('textarea');
      ta.value=t;ta.style.cssText='position:fixed;opacity:0';
      document.body.appendChild(ta);ta.select();
      var ok=document.execCommand('copy');ta.remove();return !!ok;
    }catch(e){return false;}
  }
  function trackShare(opts,result){
    /* 分享事件：成功/複製才送；使用者取消（AbortError）不算分享，不灌水 */
    if((result==='shared'||result==='copied')&&window.JumiPlay)
      window.JumiPlay.shareClicked(opts.medium||'page',opts.campaign||slug());
    return result;
  }
  function share(opts){
    opts=opts||{};
    /* core 是 share_clicked 唯一送出者（成功/複製送、取消不送），這裡不重送 */
    if(core)return core.share(opts);
    var url=opts.url||shareUrl(opts.medium,opts.campaign);
    var text=opts.text||document.title;
    if(navigator.share){
      var wantCard=opts.via!=='copy'&&opts.card!==false&&text.length<=180&&
        navigator.canShare&&window.JumiCard;
      var cardOpts={text:text,title:opts.title,score:opts.score,
            campaign:opts.campaign||slug(),url:url};
      /* 呼叫端給的圖卡字（單位/語言正確的點名句）原樣轉送；不給就照舊推導 */
      if(opts.card&&typeof opts.card==='object')
        ['lines','stamp','kicker','dare','game','quote'].forEach(function(k){
          if(opts.card[k]!=null)cardOpts[k]=opts.card[k];});
      /* 預渲染圖卡（2027-01-01，與 jumi-core.js 同介面）：opts.cardFile 是
         結算時先畫好的 File，點擊當下同步 tick 內呼叫 navigator.share，
         不讓 draw+toBlob 吃掉 user activation（Safari 會 NotAllowedError）。
         cardFile 明確傳 null＝未就緒：不假裝帶圖、不等現畫，同步退純文字
         share（activation 優先，同一局連結仍在 text+url）。不傳的舊呼叫不變。 */
      if(opts.cardFile)cardOpts.file=opts.cardFile;
      var plainShare=function(){
        try{
          return navigator.share({title:opts.title||document.title,text:text,url:url})
          .then(function(){return trackShare(opts,'shared');})
          .catch(function(e){
            if(e&&e.name==='AbortError')return 'cancelled'; /* 使用者自己取消，不送事件 */
            return copyText(text.indexOf(url)>=0?text:text+' '+url)
              .then(function(ok){return trackShare(opts,ok?'copied':'failed');});
          });
        }catch(e){
          return copyText(text.indexOf(url)>=0?text:text+' '+url)
            .then(function(ok){return trackShare(opts,ok?'copied':'failed');});
        }
      };
      if(Object.prototype.hasOwnProperty.call(opts,'cardFile')&&
         (!wantCard||!opts.cardFile||
          (navigator.canShare&&!navigator.canShare({files:[opts.cardFile]})))){
        return plainShare(); /* 同步呼叫，不經 Promise 鏈 */
      }
      var attempt=wantCard
        ?window.JumiCard.share(cardOpts)
        :Promise.resolve('unsupported');
      return attempt.then(function(r){
        if(r==='shared')return trackShare(opts,'shared');
        if(r==='cancelled')return 'cancelled';
        return plainShare();
      });
    }
    return copyText(text.indexOf(url)>=0?text:text+' '+url)
      .then(function(ok){return trackShare(opts,ok?'copied':'failed');});
  }
  window.JumiShare={share:share,url:shareUrl,slug:slug};
  function init(){
    /* 遊戲頁不遮畫面（用路徑判斷：首頁 Live2D 吉祥物也是 canvas，不能用 canvas 判斷）。
       路徑任一段是 games/<slug>/ 就算遊戲頁：只認開頭 ^/games/ 會在子路徑部署
       （GitHub Pages /Jimmy-for-fun/games/...）與 file:// 漏出浮鈕，左下壓住方向鈕
       （run3d 左移鈕被蓋 61%、中心點點不到，2026-12-16 QA）。結算分享走 leaderboard。 */
    if(/(^|\/)(games\/[^/]+\/|city\/city3d\/|a2ui\/)/.test(location.pathname))return; /* city3d 浮鈕會壓搖桿；a2ui 有自己的分享鈕，浮鈕連結會丟掉 ?g= */
    if(/(^|\/)(daily|daily-can|daily-challenge|dance-battle)\//.test(location.pathname))return; /* 已有自己的分享卡 */
    if(document.getElementById('jumi-share'))return;
    /* 手機遮卡根修（2026-12-16 睜睜實測）：390px 舊藥丸 119x48，捲動時蓋住
       左下卡片 109x44（卡面 10.8%）、首屏蓋 featured 第二排左卡一角。
       ≤640px 改 48x48 圓鈕（與右下全螢幕鈕對稱，遮擋面積 -60%），
       文字靠 aria-label/title；桌機保留藥丸。safe-area 防瀏海/手勢條壓鈕。
       /en/ 頁面標籤英文化（舊版英文首頁也寫「分享焗米」）。 */
    var isEn=/(^|\/)en(\/|$)/.test(location.pathname)||new URLSearchParams(location.search).get('lang')==='en';
    var small=window.matchMedia&&matchMedia('(max-width:640px)').matches;
    var label=small?'⚔️':(isEn?'⚔️ Challenge':'⚔️ 下戰書');
    var copiedLabel=small?'✓':(isEn?'Link copied ✓':'已複製連結 ✓');
    var b=document.createElement('button');
    b.id='jumi-share';b.type='button';b.textContent=label;
    b.setAttribute('aria-label',isEn?'Challenge a friend':'下戰書給朋友');
    b.title=isEn?'Challenge a friend':'下戰書給朋友';
    b.style.cssText='position:fixed;left:calc(10px + env(safe-area-inset-left));'+
      'bottom:calc(10px + env(safe-area-inset-bottom));z-index:9999;'+
      (small?'width:48px;height:48px;padding:0;border-radius:50%;font-size:20px;'
            :'height:44px;padding:0 16px;border-radius:22px;font-size:15px;')+
      'border:2px solid #4a2c10;background:#ff9f1c;'+
      'color:#3a2a1a;font-weight:900;font-family:inherit;cursor:pointer;'+
      'box-shadow:0 2px 10px rgba(0,0,0,.25)';
    b.onclick=function(){
      var desc=document.querySelector('meta[name="description"]');
      share({text:(desc&&desc.content)||document.title,medium:'page'}).then(function(r){
        if(r==='copied'){b.textContent=copiedLabel;
          setTimeout(function(){b.textContent=label;},1800);}
      });
    };
    document.body.appendChild(b);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
