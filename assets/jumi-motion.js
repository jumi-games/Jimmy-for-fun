/* 焗米動作幀：assets/sprites/jumi-motion-{peek,reach,roll,stare,swat,tumble}-1..8.png
   以前只有 reach/stare/tumble 的動畫 webp 被用，48 張幀全躺著。
   用法（遊戲在 games/<x>/ 時 base='../../assets/sprites/'）：
     JumiMotion.preload('roll', base)              // 首次互動時預載，不拖首屏
     JumiMotion.frame(imgEl, 'roll', rubs % 8, base) // 玩家動作 scrub 幀
     var stop = JumiMotion.play(imgEl, 'stare', {base: base, fps: 6, loop: true});
     stop();
   prefers-reduced-motion：play 只停在中間幀，不動。 */
(function () {
  'use strict';
  var SETS = {
    peek: ['jumi-motion-peek-1.png', 'jumi-motion-peek-2.png', 'jumi-motion-peek-3.png', 'jumi-motion-peek-4.png', 'jumi-motion-peek-5.png', 'jumi-motion-peek-6.png', 'jumi-motion-peek-7.png', 'jumi-motion-peek-8.png'],
    reach: ['jumi-motion-reach-1.png', 'jumi-motion-reach-2.png', 'jumi-motion-reach-3.png', 'jumi-motion-reach-4.png', 'jumi-motion-reach-5.png', 'jumi-motion-reach-6.png', 'jumi-motion-reach-7.png', 'jumi-motion-reach-8.png'],
    roll: ['jumi-motion-roll-1.png', 'jumi-motion-roll-2.png', 'jumi-motion-roll-3.png', 'jumi-motion-roll-4.png', 'jumi-motion-roll-5.png', 'jumi-motion-roll-6.png', 'jumi-motion-roll-7.png', 'jumi-motion-roll-8.png'],
    stare: ['jumi-motion-stare-1.png', 'jumi-motion-stare-2.png', 'jumi-motion-stare-3.png', 'jumi-motion-stare-4.png', 'jumi-motion-stare-5.png', 'jumi-motion-stare-6.png', 'jumi-motion-stare-7.png', 'jumi-motion-stare-8.png'],
    swat: ['jumi-motion-swat-1.png', 'jumi-motion-swat-2.png', 'jumi-motion-swat-3.png', 'jumi-motion-swat-4.png', 'jumi-motion-swat-5.png', 'jumi-motion-swat-6.png', 'jumi-motion-swat-7.png', 'jumi-motion-swat-8.png'],
    tumble: ['jumi-motion-tumble-1.png', 'jumi-motion-tumble-2.png', 'jumi-motion-tumble-3.png', 'jumi-motion-tumble-4.png', 'jumi-motion-tumble-5.png', 'jumi-motion-tumble-6.png', 'jumi-motion-tumble-7.png', 'jumi-motion-tumble-8.png']
  };
  var cache = {};
  function baseOf(base) { return base || 'assets/sprites/'; }
  function preload(name, base) {
    var set = SETS[name]; if (!set) return;
    var key = baseOf(base) + name;
    if (cache[key]) return;
    cache[key] = set.map(function (f) { var i = new Image(); i.src = baseOf(base) + f; return i; });
  }
  function frame(img, name, index, base) {
    var set = SETS[name]; if (!img || !set) return false;
    var i = ((index % set.length) + set.length) % set.length;
    img.src = baseOf(base) + set[i];
    return true;
  }
  function play(img, name, opts) {
    opts = opts || {};
    var set = SETS[name]; if (!img || !set) return function () {};
    preload(name, opts.base);
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      frame(img, name, 4, opts.base);
      return function () {};
    }
    var idx = 0, stopped = false;
    frame(img, name, 0, opts.base);
    var timer = setInterval(function () {
      if (stopped) return;
      idx++;
      if (idx >= set.length) {
        if (!opts.loop) { stop(); if (opts.onDone) opts.onDone(); return; }
        idx = 0;
      }
      frame(img, name, idx, opts.base);
    }, Math.round(1000 / (opts.fps || 8)));
    function stop() { stopped = true; clearInterval(timer); }
    return stop;
  }
  window.JumiMotion = { SETS: SETS, preload: preload, frame: frame, play: play };
})();
