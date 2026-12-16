/* Jumi accessibility mode: large text, high contrast, big targets, reduced motion.
   Toggle persists in localStorage 'jumi-a11y'. MIT, Jumi Games. */
(function(){
  var KEY='jumi-a11y';
  function apply(on){
    document.documentElement.classList.toggle('jumi-a11y',on);
    var b=document.getElementById('jumi-a11y-btn');
    if(b){b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'♿ 無障礙開':'♿ 無障礙';}
    try{localStorage.setItem(KEY,on?'1':'0');}catch(e){}
  }
  var css=document.createElement('style');
  css.textContent=[
   '#jumi-a11y-btn{position:fixed;left:10px;bottom:10px;z-index:9999;min-height:48px;padding:10px 14px;border-radius:24px;border:2px solid #fff;background:#111;color:#fff;font-size:16px;cursor:pointer}',
   'html.jumi-a11y{font-size:125%}',
   'html.jumi-a11y body{background:#000!important;color:#fff!important;line-height:1.6}',
   'html.jumi-a11y button,html.jumi-a11y a,html.jumi-a11y [role=button]{min-height:56px;min-width:56px}',
   'html.jumi-a11y p,html.jumi-a11y div,html.jumi-a11y span,html.jumi-a11y h1,html.jumi-a11y h2,html.jumi-a11y li{color:#fff!important;text-shadow:0 1px 2px #000}',
   'html.jumi-a11y :focus{outline:3px solid #ffd400!important;outline-offset:2px}',
   'html.jumi-a11y *{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}',
   '@media (prefers-reduced-motion: reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}'
  ].join('');
  document.head.appendChild(css);
  var btn=document.createElement('button');
  btn.id='jumi-a11y-btn';btn.type='button';btn.textContent='♿ 無障礙';
  btn.setAttribute('aria-label','切換無障礙模式：大字、高對比、大觸控區、減少動態');
  btn.setAttribute('aria-pressed','false');
  btn.addEventListener('click',function(){
    apply(!document.documentElement.classList.contains('jumi-a11y'));
  });
  function mount(){document.body.appendChild(btn);
    var saved=false;try{saved=localStorage.getItem(KEY)==='1';}catch(e){}
    if(saved)apply(true);}
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();
