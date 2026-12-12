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
