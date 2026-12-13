// 焗米手機升級：PWA 註冊＋震動回饋＋全螢幕＋安裝鈕（2026-12-12）
// 安裝鈕只在首頁顯示（2026-12-12 使用者回報：遊戲頁右下角卡畫面）＋可關閉、關了記住
(function(){
  if(window.__jumiMobile)return; window.__jumiMobile=1; /* 重複 include 防全螢幕鈕/listener 疊加 */
  if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js').catch(function(){});}
  var buzz=function(ms){try{if(navigator.vibrate)navigator.vibrate(ms);}catch(e){}};
  window.jumiBuzz=buzz;
  document.addEventListener('pointerdown',function(e){
    if(e.target.closest&&e.target.closest('button,[role="button"],a'))buzz(8);
  },{passive:true});
  function init(){
    if(document.querySelector('canvas'))document.body.classList.add('jumi-game');
    var fs=document.createElement('button');fs.id='jumi-fs';fs.textContent='⛶';
    fs.setAttribute('aria-label','全螢幕');fs.title='全螢幕';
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
    var b=document.createElement('button');b.id='jumi-install';b.textContent='📲 裝到桌面';
    b.onclick=function(){buzz(15);wrap.remove();deferred.prompt();};
    var x=document.createElement('button');x.id='jumi-install-close';x.textContent='✕';
    x.setAttribute('aria-label','關閉安裝提示');x.title='關閉';
    x.onclick=function(){buzz(8);wrap.remove();
      try{localStorage.setItem('jumi-install-dismissed','1');}catch(err){}};
    wrap.appendChild(b);wrap.appendChild(x);
    document.body.appendChild(wrap);});
  window.addEventListener('appinstalled',function(){
    var w=document.getElementById('jumi-install-wrap');if(w)w.remove();});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* 有效遊玩量測（2026-12-13 嗡嗡+鉗鉗）：遊戲頁可見停留≥30秒 → POST /api/play stay30，
   每 session 每遊戲只送一次；完成1局可呼叫 window.JumiPlay.complete()。
   UTM 從網址帶入並存 session，之後同 session 進遊戲也算得到來源。 */
(function(){
  if(window.__jumiPlay)return; window.__jumiPlay=1;
  try{
    var q=new URLSearchParams(location.search);
    ['utm_source','utm_campaign'].forEach(function(k){
      if(q.get(k))sessionStorage.setItem('jumi-'+k,q.get(k).slice(0,60));});
    var m=location.pathname.match(/\/games\/([a-z0-9-]+)\//);
    if(!m)return;
    var game=m[1], sent={};
    function send(event){
      if(sent[event])return; sent[event]=1;
      var key='jumi-play-'+game+'-'+event;
      try{if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,'1');}catch(e){}
      var payload=JSON.stringify({game:game,event:event,
        utm_source:sessionStorage.getItem('jumi-utm_source')||'',
        utm_campaign:sessionStorage.getItem('jumi-utm_campaign')||''});
      try{
        if(navigator.sendBeacon&&navigator.sendBeacon('/api/play',new Blob([payload],{type:'application/json'})))return;
      }catch(e){}
      fetch('/api/play',{method:'POST',headers:{'content-type':'application/json'},body:payload,keepalive:true}).catch(function(){});
    }
    window.JumiPlay={complete:function(){send('complete');}};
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
   window.JumiShare.share({text,medium,campaign}) → 'shared'|'copied'|'failed'
   非遊戲頁（首頁/漫畫/貼圖/合作/press 等）左下角浮出分享鈕；
   遊戲頁不加浮鈕遮畫面，結算分享走 leaderboard.js 的分享戰績鈕。 */
(function(){
  if(window.__jumiShareInit)return; window.__jumiShareInit=1;
  /* 有 jumi-core.js 就用它的實作（同一套分享/UTM），這裡只負責浮鈕；沒載 core 才用下面備援 */
  var core=window.JumiCore||null;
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
  function copyText(t){
    if(navigator.clipboard&&navigator.clipboard.writeText)
      return navigator.clipboard.writeText(t).then(function(){return true;}).catch(function(){return false;});
    return new Promise(function(res){
      try{
        var ta=document.createElement('textarea');
        ta.value=t;ta.style.cssText='position:fixed;opacity:0';
        document.body.appendChild(ta);ta.select();
        var ok=document.execCommand('copy');ta.remove();res(ok);
      }catch(e){res(false);}
    });
  }
  function share(opts){
    opts=opts||{};
    if(core)return core.share(opts);
    var url=shareUrl(opts.medium,opts.campaign);
    var text=opts.text||document.title;
    if(navigator.share){
      return navigator.share({title:document.title,text:text,url:url})
        .then(function(){return 'shared';})
        .catch(function(e){
          if(e&&e.name==='AbortError')return 'shared'; /* 使用者自己取消，不算失敗 */
          return copyText(text+' '+url).then(function(ok){return ok?'copied':'failed';});
        });
    }
    return copyText(text+' '+url).then(function(ok){return ok?'copied':'failed';});
  }
  window.JumiShare={share:share,url:shareUrl,slug:slug};
  function init(){
    /* 遊戲頁不遮畫面（用路徑判斷：首頁 Live2D 吉祥物也是 canvas，不能用 canvas 判斷） */
    if(/^\/games\//.test(location.pathname))return;
    if(/^\/(daily|daily-can|daily-challenge|dance-battle)\//.test(location.pathname))return; /* 已有自己的分享卡 */
    if(document.getElementById('jumi-share'))return;
    var b=document.createElement('button');
    b.id='jumi-share';b.type='button';b.textContent='📤 分享焗米';
    b.setAttribute('aria-label','分享這一頁');
    b.style.cssText='position:fixed;left:10px;bottom:10px;z-index:9999;height:44px;'+
      'padding:0 16px;border-radius:22px;border:2px solid #4a2c10;background:#ff9f1c;'+
      'color:#3a2a1a;font-weight:900;font-size:15px;font-family:inherit;cursor:pointer;'+
      'box-shadow:0 2px 10px rgba(0,0,0,.25)';
    b.onclick=function(){
      var desc=document.querySelector('meta[name="description"]');
      share({text:(desc&&desc.content)||document.title,medium:'page'}).then(function(r){
        if(r==='copied'){b.textContent='已複製連結 ✓';
          setTimeout(function(){b.textContent='📤 分享焗米';},1800);}
      });
    };
    document.body.appendChild(b);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
