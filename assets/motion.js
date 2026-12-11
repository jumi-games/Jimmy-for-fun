/* JumiMotion: shared motion helpers. transform/opacity only, particle pool capped. */
(function(){
"use strict";
if(window.JumiMotion)return; /* 部分頁面重複 include，防 listener 疊加 */
var reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var COLORS=["#ffb703","#ff9f1c","#00d2b8","#ff6b9d","#fff3d6"];
var pool=[],active=0,MAX=160;
function retrigger(el,cls){if(!el||reduced)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);
  el.addEventListener("animationend",function h(){el.classList.remove(cls);el.removeEventListener("animationend",h)})}
function scorePop(x,y,text,color){
  if(reduced)return;var d=document.createElement("div");d.className="m-scorepop";d.textContent=text;
  d.style.left=x+"px";d.style.top=y+"px";if(color)d.style.color=color;
  document.body.appendChild(d);setTimeout(function(){d.remove()},950)}
function burst(x,y,n){
  if(reduced)return;n=Math.min(n||14,40);
  for(var i=0;i<n&&active<MAX;i++){
    var p=pool.pop()||document.createElement("div");p.className="m-particle";
    var s=5+Math.random()*7;p.style.width=s+"px";p.style.height=s+"px";
    p.style.background=COLORS[(Math.random()*COLORS.length)|0];
    p.style.left=x+"px";p.style.top=y+"px";document.body.appendChild(p);active++;
    var a=Math.random()*Math.PI*2,v=60+Math.random()*140,dx=Math.cos(a)*v,dy=Math.sin(a)*v-70;
    p.animate([{transform:"translate(-50%,-50%) scale(1)",opacity:1},
      {transform:"translate(calc(-50% + "+dx+"px),calc(-50% + "+(dy+130)+"px)) scale(.2)",opacity:0}],
      {duration:550+Math.random()*450,easing:"cubic-bezier(.23,1,.32,1)"}).onfinish=(function(el){return function(){
        el.remove();active--;if(pool.length<60)pool.push(el)}})(p)}}
window.JumiMotion={pop:function(el){retrigger(el,"m-pop")},squash:function(el){retrigger(el,"m-squash")},
  shake:function(el){retrigger(el,"m-shake")},wiggle:function(el){retrigger(el,"m-wiggle")},
  modal:function(el){retrigger(el,"m-modal-in")},scorePop:scorePop,burst:burst,reduced:reduced};
/* auto: button press squash + small burst on primary actions */
document.addEventListener("pointerdown",function(e){
  var b=e.target.closest&&e.target.closest("button,.btn,.chip");if(!b)return;
  retrigger(b,"m-squash")},true);
/* auto: homepage card stagger reveal */
function init(){
  document.body.classList.add("m-page-in");
  var cards=document.querySelectorAll(".card");if(!cards.length||reduced)return;
  if(!("IntersectionObserver" in window))return;
  cards.forEach(function(c,i){c.classList.add("m-reveal");c.style.transitionDelay=((i%8)*45)+"ms"});
  var io=new IntersectionObserver(function(es){es.forEach(function(en){
    if(en.isIntersecting){en.target.classList.add("m-in");io.unobserve(en.target)}})},{threshold:.08});
  cards.forEach(function(c){io.observe(c)});
  /* safety: never leave cards hidden */
  setTimeout(function(){cards.forEach(function(c){c.classList.add("m-in")})},2500)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
