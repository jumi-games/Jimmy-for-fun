/* 焗米 motion transitions（2026-12-31，學 Material 3 transition patterns）：
   使用者判 filter 過渡漸變沒設計好——舊版 chip 各屬性時長/曲線混搭、內容 display 瞬切。
   三種 pattern，參數與 jumi-design.css token 同值（改一處同步 DESIGN-SYSTEM.md）：
   - container transform：chip 本體變形（CSS，240ms emphasized，全屬性同節奏）
   - shared axis X：篩選方向決定內容滑入方向（往右選＝內容往左走，forward）
   - fade through：精選區進出 exit 90ms 加速淡出→enter 210ms 減速淡入（頁面 inline 用 ease token）
   FLIP：留在畫面上的卡片滑到新位置（空間連續），新進場卡片 fade+shared-axis stagger。
   只動 transform/opacity；reduced-motion 直接換手不動畫。 */
(function () {
  'use strict';
  var EASE_EMPHASIZED = 'cubic-bezier(.2,0,0,1)';
  var EASE_ENTER = 'cubic-bezier(.05,.7,.1,1)';   /* emphasized-decelerate */
  var EASE_EXIT = 'cubic-bezier(.3,0,.8,.15)';    /* emphasized-accelerate */
  var DUR_SHARED_AXIS = 300, DUR_ENTER = 240, DUR_EXIT = 90;
  function reduced() {
    return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function visible(el) {
    if (el.style.display === 'none' || el.hidden) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.bottom > -200 && r.top < innerHeight + 200;
  }
  /* FLIP 內容過渡：mutate() 做真正的篩選換手（display 切換），
     留下的元素從舊位置滑到新位置，新元素沿 shared axis 淡入。dir: 1 forward / -1 back */
  function flip(container, mutate, dir) {
    dir = dir || 1;
    if (reduced() || !container || !container.animate) { mutate(); return; }
    var before = new Map();
    Array.prototype.forEach.call(container.children, function (el) {
      if (visible(el)) before.set(el, el.getBoundingClientRect());
    });
    mutate();
    var enterIdx = 0, animated = 0;
    Array.prototype.forEach.call(container.children, function (el) {
      if (animated >= 30 || !visible(el)) return;
      el.getAnimations && el.getAnimations().forEach(function (a) { a.cancel(); });
      var prev = before.get(el);
      if (prev) {
        var now = el.getBoundingClientRect();
        var dx = prev.left - now.left, dy = prev.top - now.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        el.animate([
          { transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: .45 },
          { transform: 'translate(0,0)', opacity: 1 }
        ], { duration: DUR_SHARED_AXIS, easing: EASE_EMPHASIZED });
        animated++;
      } else {
        el.animate([
          { transform: 'translateX(' + (dir * 22) + 'px) scale(.97)', opacity: 0 },
          { transform: 'translateX(0) scale(1)', opacity: 1 }
        ], { duration: DUR_ENTER, delay: Math.min(enterIdx * 22, 132), easing: EASE_ENTER, fill: 'backwards' });
        enterIdx++; animated++;
      }
    });
  }
  /* 進場 stagger（排行榜名次列等新內容）：沿軸淡入，22ms 間隔、上限 8 列 */
  function staggerIn(els, dir) {
    if (reduced()) return;
    dir = dir || 1;
    Array.prototype.forEach.call(els, function (el, i) {
      if (i >= 12 || !el.animate) return;
      el.animate([
        { transform: 'translateX(' + (dir * 18) + 'px)', opacity: 0 },
        { transform: 'translateX(0)', opacity: 1 }
      ], { duration: DUR_ENTER, delay: Math.min(i * 22, 176), easing: EASE_ENTER, fill: 'backwards' });
    });
  }
  window.JumiTransition = { flip: flip, staggerIn: staggerIn,
    ease: { emphasized: EASE_EMPHASIZED, enter: EASE_ENTER, exit: EASE_EXIT } };
})();
