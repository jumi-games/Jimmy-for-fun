/* 焗米 3D 效能小幫手（壩壩）
   - pixelRatio(): 手機上限 1.5、桌機 2（threejs SKILL：DPR 太高手機 GPU 會爆）
   - watch(renderer, resize): 量 frame time，太慢自動降 DPR（2→1.5→1.25→1），只降不升
   用法：
     renderer.setPixelRatio(Jumi3D.pixelRatio());
     Jumi3D.watch(renderer, resize); // resize 是遊戲自己的 resize() */
(function () {
  'use strict';
  function isMobile() {
    return Math.min(window.innerWidth, window.innerHeight) < 820 ||
      /Android|iPhone|iPad/i.test(navigator.userAgent || '');
  }
  function pixelRatio() {
    return Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
  }
  function watch(renderer, resize) {
    if (!renderer || !renderer.setPixelRatio) return;
    var steps = [2, 1.5, 1.25, 1];
    var cap = pixelRatio();
    var idx = steps.findIndex(function (s) { return s <= cap; });
    if (idx < 0) idx = steps.length - 1;
    var frames = 0, slow = 0, last = performance.now(), done = false;
    function tick(now) {
      if (done) return;
      var dt = now - last; last = now;
      if (dt > 0 && dt < 250) { frames++; if (dt > 26) slow++; } // >26ms ≈ 低於 38fps
      if (frames >= 90) {
        if (slow / frames > 0.5 && idx < steps.length - 1) {
          idx++;
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, steps[idx]));
          if (resize) resize();
          frames = 0; slow = 0;
        } else {
          done = true; // 夠順了，停止監看，零成本
          return;
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  window.Jumi3D = { pixelRatio: pixelRatio, watch: watch, isMobile: isMobile };
})();
