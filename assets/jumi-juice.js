/* 焗米打擊感共用庫 v1 — 粒子/跳字/shake/hitstop/教學彈窗。見 DESIGN-SYSTEM.md
   用法：<link rel="stylesheet" href="../../assets/jumi-ui.css">
         <script src="../../assets/sfx.js"></script>
         <script src="../../assets/jumi-juice.js"></script>
   JumiJuice.hit(x,y,{text:'+300',power:2,sfx:'score'})
   JumiJuice.tutorial({id:'fight',title:'焗米拳擊場',steps:[...]}) */
(function (global) {
  'use strict';
  if (global.JumiJuice) return;
  var reduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLORS = ['#ffc93c', '#f39c3c', '#fff6e9', '#a8c8d8', '#1f7a4d'];

  function sfx(name) {
    try { if (global.JumiSFX && name) global.JumiSFX.play(name); } catch (e) { /* 音效壞不擋遊戲 */ }
  }

  /* 粒子爆：全螢幕 canvas，閒置自動移除 */
  var cv = null, cx = null, parts = [], raf = 0, killTimer = 0;
  function ensureCanvas() {
    if (cv) return;
    cv = document.createElement('canvas');
    cv.className = 'jumi-juice-canvas';
    /* 鐵律：各遊戲常有 canvas{background:...} 全域規則，會把這張全螢幕粒子 canvas
       塗成不透明蓋住整個畫面（breakout/fight 實測）。全部屬性 inline !important 擋死。 */
    var st = { position: 'fixed', inset: '0', 'z-index': '9995', 'pointer-events': 'none',
      background: 'transparent', 'background-image': 'none', border: 'none',
      'border-radius': '0', 'box-shadow': 'none', margin: '0', padding: '0',
      width: '100%', height: '100%', display: 'block', 'max-width': 'none', 'max-height': 'none' };
    for (var k in st) cv.style.setProperty(k, st[k], 'important');
    document.body.appendChild(cv);
    cx = cv.getContext('2d');
    resize();
    global.addEventListener('resize', resize);
  }
  function resize() { if (cv) { cv.width = global.innerWidth; cv.height = global.innerHeight; } }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(function (p) { return p.t > 0; });
    parts.forEach(function (p) {
      p.t--; p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= 0.98;
      cx.globalAlpha = Math.max(0, Math.min(1, p.t / 18));
      cx.fillStyle = p.c;
      if (p.star) { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.t * 0.2);
        cx.fillRect(-p.r, -p.r / 3, p.r * 2, p.r / 1.5); cx.fillRect(-p.r / 3, -p.r, p.r / 1.5, p.r * 2); cx.restore(); }
      else { cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); }
    });
    cx.globalAlpha = 1;
    if (parts.length) raf = requestAnimationFrame(loop);
    else { cancelAnimationFrame(raf); raf = 0; if (cv) { cv.remove(); cv = null; cx = null; } }
  }
  function burst(x, y, opts) {
    if (reduced) return;
    opts = opts || {};
    ensureCanvas();
    var n = opts.n || 18, power = opts.power || 1;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, s = (1.5 + Math.random() * 4.5) * power;
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2,
        g: 0.22, t: 26 + Math.random() * 20, r: 2.5 + Math.random() * 4,
        c: (opts.colors || COLORS)[i % (opts.colors || COLORS).length], star: i % 4 === 0 });
    }
    if (!raf) raf = requestAnimationFrame(loop);
    /* 低 fps 裝置 rAF 慢，粒子逐幀扣血會拖很久；1.5s 硬上限強制清掉 canvas */
    clearTimeout(killTimer);
    killTimer = setTimeout(function () {
      parts = []; cancelAnimationFrame(raf); raf = 0;
      if (cv) { cv.remove(); cv = null; cx = null; }
    }, 1500);
  }
  function confetti() {
    var w = global.innerWidth;
    for (var i = 0; i < 5; i++) burst(w * (0.15 + i * 0.175), global.innerHeight * 0.25, { n: 26, power: 1.4 });
    sfx('fanfare');
  }

  /* 數字跳字：座標為 viewport px，省略則畫面中央 */
  function pop(text, x, y, color) {
    var el = document.createElement('div');
    el.className = 'jumi-pop'; el.textContent = text;
    el.style.left = (x == null ? global.innerWidth / 2 : x) + 'px';
    el.style.top = (y == null ? global.innerHeight * 0.4 : y) + 'px';
    if (color) el.style.color = color;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 760);
  }

  /* screen shake：預設搖 body 內第一個 canvas/主容器，可傳 el */
  function shake(power, el) {
    if (reduced) return;
    power = power || 1;
    el = el || document.querySelector('canvas:not(.jumi-juice-canvas)') || document.body;
    el.style.setProperty('--jx', (3 * power) + 'px');
    el.style.setProperty('--jy', (2 * power) + 'px');
    el.classList.remove('jumi-shaking'); void el.offsetWidth;
    el.classList.add('jumi-shaking');
    setTimeout(function () { el.classList.remove('jumi-shaking'); }, 200);
  }

  /* hitstop：短凍結後執行 cb（重擊用 60-90ms，輕擊 40ms） */
  function hitstop(ms, cb) {
    if (reduced || !ms) { if (cb) cb(); return; }
    var t0 = performance.now();
    (function wait() {
      if (performance.now() - t0 >= ms) { if (cb) cb(); }
      else requestAnimationFrame(wait);
    })();
  }

  function flash(alpha) {
    if (reduced) return;
    var el = document.createElement('div');
    el.className = 'jumi-flash'; document.body.appendChild(el);
    el.style.transition = 'opacity .22s'; el.style.opacity = String(alpha || 0.35);
    requestAnimationFrame(function () { el.style.opacity = '0'; });
    setTimeout(function () { el.remove(); }, 300);
  }

  /* 三件套一次到位：粒子 + 跳字 + shake + 音效（+重擊 hitstop/flash） */
  function hit(x, y, opts) {
    opts = opts || {};
    var power = opts.power || 1;
    burst(x, y, { n: 14 + power * 8, power: power, colors: opts.colors });
    if (opts.text) pop(opts.text, x, y - 24, opts.color);
    shake(power, opts.el);
    if (power >= 2) { flash(0.22); }
    sfx(opts.sfx || 'score');
    if (opts.vibrate && navigator.vibrate) navigator.vibrate(power >= 2 ? 40 : 18);
  }

  /* 教學（2026-12-13 QA睜睜+爪爪 手機稽核 P0 修復）：
     舊版首次自動跳全屏彈窗擋首屏，玩家還要再按遊戲自己的開始鈕 = 玩之前先點 2 次、
     先讀 3-4 行字，違反「3秒看懂、首屏直接玩、邊玩邊學」。39 款共用此函式全中。
     新版：首次只在底部浮一條不擋畫面的提示條（只講第一步），玩家一開始操作或 7 秒後
     自動消失；點提示條或右上 ? 才開完整教學。cfg.autoModal=true 可回復舊行為（不建議）。
     steps 用 textContent 防注入 */
  function tutorial(cfg) {
    if (!cfg || !cfg.steps || !cfg.steps.length) return;
    var key = 'jumi-tut-' + (cfg.id || location.pathname);
    function show() {
      if (document.querySelector('.jumi-modal-back')) return;
      var back = document.createElement('div'); back.className = 'jumi-modal-back';
      var box = document.createElement('div'); box.className = 'jumi-panel jumi-modal';
      var h = document.createElement('h2'); h.textContent = cfg.title || '怎麼玩';
      var ol = document.createElement('ol');
      cfg.steps.forEach(function (s) { var li = document.createElement('li'); li.textContent = s; ol.appendChild(li); });
      var btn = document.createElement('button'); btn.className = 'jumi-btn'; btn.textContent = cfg.cta || '懂了，開打！飯呢？';
      btn.onclick = function () { back.remove(); try { localStorage.setItem(key, '1'); } catch (e) {} sfx('click'); };
      back.onclick = function (e) { if (e.target === back) btn.onclick(); };
      box.appendChild(h); box.appendChild(ol); box.appendChild(btn);
      back.appendChild(box); document.body.appendChild(back);
    }
    var help = document.createElement('button');
    help.className = 'jumi-help-btn'; help.textContent = '?'; help.title = '怎麼玩';
    help.setAttribute('aria-label', '怎麼玩');
    help.onclick = show;
    document.body.appendChild(help);
    /* ? 不准蓋住遊戲自己的右上按鈕（2026-12-13 稽核：catlitter 暫停、beauty 靜音被蓋）：
       右上已有按鈕就往左讓位，排在它們左邊。 */
    /* HUD 常在 tutorial() 之後才渲染（detective/big-eater 實測 ? 蓋住分數/靜音），
       所以 0/400/1200ms 各重測一次＋resize 重測；右上太擠就整顆降到頂欄下方。 */
    function placeHelp() {
      var vw = window.innerWidth;
      help.style.removeProperty('right'); help.style.removeProperty('top');
      var hr = help.getBoundingClientRect(), W = hr.width || 48, H = hr.height || 48;
      var els = [];
      document.querySelectorAll('button,a,.pill,.badge,.chip,.hud span').forEach(function (el) {
        if (el === help) return;
        var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        if (r.width && r.height && r.top < 220 && r.right > vw - 260 &&
            cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0.05) els.push(r);
      });
      if (!els.length) return;
      var leftmost = Math.min.apply(null, els.filter(function (r) { return r.top < 40; }) /* 只算同排,下一排pill不算 */
        .map(function (r) { return r.left; }).concat([vw]));
      /* 三個候選位置評分，選跟頂欄元素重疊面積最小的（beauty 靜音同排要左移、
         big-eater 靜音在下一排、左移反而壓分數 pill，預設位最好） */
      var cands = [{ right: 12, top: 12 }, { right: 12, top: 76 }, { right: 68, top: 76 }, { right: 12, top: 132 }];
      if (leftmost < vw && vw - leftmost + 8 <= vw * 0.55)
        cands.push({ right: vw - leftmost + 8, top: 12 });
      var best = cands[0], bestScore = Infinity;
      cands.forEach(function (c) {
        var x = vw - c.right - W, y = c.top, score = (c.top - 12) * 8 + (c.right - 12) * 2; /* 偏好右上原位 */
        els.forEach(function (r) {
          var ox = Math.min(x + W, r.right) - Math.max(x, r.left);
          var oy = Math.min(y + H, r.bottom) - Math.max(y, r.top);
          if (ox > 0 && oy > 0) score += ox * oy;
        });
        if (score < bestScore) { bestScore = score; best = c; }
      });
      help.style.setProperty('right', best.right + 'px', 'important');
      help.style.setProperty('top', best.top + 'px', 'important');
    }
    placeHelp(); setTimeout(placeHelp, 400); setTimeout(placeHelp, 1200);
    window.addEventListener('resize', placeHelp, { passive: true });
    var seen = false;
    try { seen = localStorage.getItem(key) === '1'; } catch (e) {}
    if (!seen && cfg.autoModal) { setTimeout(show, 350); return; }
    if (!seen) setTimeout(function () {
      if (document.querySelector('.jumi-hint-bar')) return;
      var bar = document.createElement('div');
      bar.className = 'jumi-hint-bar'; bar.setAttribute('role', 'status');
      bar.textContent = '👉 ' + cfg.steps[0] + '（點 ? 看全部）';
      /* 提示條不准蓋主 CTA（2026-12-13 稽核：beauty 開始鈕被整條蓋住、party 蓋邊）：
         首屏底部已有可見按鈕就把提示條抬到它上方。
         390px 尾巴不截斷（2026-12-13 文字牆第一批 caveat，睜睜修）：後綴縮短、
         max-width 由 100vw-128 放寬到 100vw-76 並整條左移 26px（右緣仍停在
         右下全螢幕鈕左邊）、允許換行取代單行省略號——長 step 折 2 行，尾巴全見。 */
      var vh = window.innerHeight, lift = 14;
      document.querySelectorAll('button').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.width > 60 && r.bottom > vh - 120 && r.top > vh * 0.45 && r.top < vh)
          lift = Math.max(lift, vh - r.top + 10);
      });
      /* inline !important：各遊戲全域 button 規則不能把提示條改小/改位 */
      var st = { position: 'fixed', left: '50%', transform: 'translateX(calc(-50% - 26px))',
        bottom: 'calc(' + lift + 'px + env(safe-area-inset-bottom))', 'z-index': '9998',
        width: 'max-content', 'max-width': 'calc(100vw - 76px)', 'min-height': '52px',
        'white-space': 'normal', 'overflow-wrap': 'anywhere', 'line-height': '1.35',
        'text-align': 'center',
        padding: '10px 16px', border: '2px solid #3a2a1a', 'border-radius': '26px',
        background: '#ffc93c', color: '#3a2a1a', 'font-size': '16px',
        'font-weight': '900', 'font-family': 'inherit', 'pointer-events': 'none',
        'box-shadow': '0 4px 0 #a85a00,0 10px 24px rgba(58,42,26,.25)',
        '-webkit-tap-highlight-color': 'transparent', 'touch-action': 'manipulation' };
      for (var k in st) bar.style.setProperty(k, st[k], 'important');
      var done = false;
      function dismiss() {
        if (done) return; done = true; bar.remove();
        document.removeEventListener('pointerdown', onPlay, true);
        try { localStorage.setItem(key, '1'); } catch (e) {}
      }
      function onPlay() { dismiss(); } /* 提示條不擋操作：點擊穿透、第一次操作即消失 */
      document.addEventListener('pointerdown', onPlay, true);
      setTimeout(dismiss, 7000);
      document.body.appendChild(bar);
    }, 600);
  }

  global.JumiJuice = { burst: burst, confetti: confetti, pop: pop, shake: shake,
    hitstop: hitstop, flash: flash, hit: hit, sfx: sfx, tutorial: tutorial, reduced: reduced };
})(window);
