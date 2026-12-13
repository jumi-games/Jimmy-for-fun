// 焗米手機升級：PWA 註冊＋震動回饋＋全螢幕＋安裝鈕（2026-12-12）
// 安裝鈕只在首頁顯示（2026-12-12 使用者回報：遊戲頁右下角卡畫面）＋可關閉、關了記住
(function(){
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
