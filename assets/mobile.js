// 焗米手機升級：PWA 註冊＋震動回饋＋全螢幕＋安裝鈕（2026-12-12）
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
  var deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;
    var b=document.createElement('button');b.id='jumi-install';b.textContent='📲 裝到桌面';
    b.onclick=function(){buzz(15);b.remove();deferred.prompt();};
    document.body.appendChild(b);});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
