/* 焗米 Live2D 吉祥物 v1 — 自研參數分層變形（非 Cubism，零依賴）
 * 資料來源：assets/live2d/manifest.json（20 層、z-order/pivot/Cubism 參數名）
 * 霧眼 eye_cloudy 獨立層：眨眼慢半拍、幅度小、跟隨慢一拍 — 白內障人設，不准修清。
 * 用法：<script src="assets/jumi-live2d.js" defer></script> 自動接管 .hero-photo
 * API：JumiLive2D.poke() / .meow() / .dance(ms) / .setParam(name,v) / .stats()
 */
(function (global) {
  'use strict';
  var script = document.currentScript;
  var BASE = script ? script.src.replace(/jumi-live2d\.js.*$/, '') : 'assets/';
  var LAYER_DIR = BASE + 'live2d/layers/';

  // [name, offsetX, offsetY, pivotX, pivotY, z] — 與 manifest.json 一致，模型座標 1024x1024
  var LAYERS = [
    ['tail',650,643,712,833,1],['leg_back',188,644,263,833,2],['body',167,420,442,833,3],
    ['belly',171,441,433,707,4],['arm_l',236,627,326,671,5],['arm_r',416,627,496,671,5],
    ['paw_l',227,878,326,905,6],['paw_r',407,878,505,905,6],['ear_l',205,61,263,213,7],
    ['ear_r',429,60,505,213,7],['head',189,140,383,446,8],['eye_dark',263,231,310,272,9],
    ['eye_cloudy',415,231,462,272,9],['nose',345,297,383,326,10],['mouth_open',342,328,383,362,10],
    ['mouth_closed',329,335,383,362,10],['eyelid_l',260,224,310,236,11],['eyelid_r',413,224,462,236,11],
    ['whisker_l',99,265,308,333,12],['whisker_r',458,265,460,333,12]
  ];
  var HEAD = {ear_l:1,ear_r:1,head:1,eye_dark:1,eye_cloudy:1,nose:1,mouth_open:1,mouth_closed:1,eyelid_l:1,eyelid_r:1,whisker_l:1,whisker_r:1};
  var FACE = {eye_dark:1,eye_cloudy:1,nose:1,mouth_open:1,mouth_closed:1,eyelid_l:1,eyelid_r:1,whisker_l:1,whisker_r:1};
  // 視窗裁切（模型座標）：貓本體範圍
  var VIEW = {x: 95, y: 30, w: 815, h: 970};

  // 19 個 manifest 參數 + Squash 物理彈簧 = 20
  var P = {}, T = {};
  ['ParamAngleX','ParamAngleY','ParamAngleZ','ParamEyeBallX','ParamEyeBallY','ParamMouthForm',
   'ParamBodyAngleX','ParamBodyAngleZ','ParamArmL','ParamArmR','ParamTail','ParamEarL','ParamEarR',
   'ParamBrowAngry','ParamCheekPuff'].forEach(function (k) { P[k] = 0; T[k] = 0; });
  ['ParamEyeLOpen','ParamEyeROpen'].forEach(function (k) { P[k] = 1; T[k] = 1; });
  ['ParamMouthOpenY','ParamBreath'].forEach(function (k) { P[k] = 0; T[k] = 0; });
  P.Squash = 0;
  var cloudyBall = {x: 0, y: 0}; // 霧眼跟隨慢一拍的獨立狀態

  var wrap, canvas, ctx, bubble, hint, imgs = {}, loaded = 0, ready = false;
  var mode = 'idle', modeT0 = 0, danceUntil = 0, pokeTimes = [], lineIdx = 0;
  var pointer = null, pointerAt = 0, blinkAt = 1800, blinkStart = -1e9;
  var sqV = 0, running = false, visible = true, frames = 0, fps = 0, fpsT = 0, lastDraw = 0;
  var reduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)');
  var LINES = ['喵！！', '飯呢？', '罐頭呢？', '歪頭看你。', '很吵是特色！'];

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function say(text) { if (bubble) bubble.textContent = text; }

  function loadSfx(cb) {
    if (global.JumiSFX) return cb();
    var s = document.createElement('script');
    s.src = BASE + 'sfx.js'; s.onload = cb; s.onerror = function () {};
    document.head.appendChild(s);
  }
  function meowSound(kind) {
    loadSfx(function () { try { global.JumiSFX.play(kind); } catch (e) {} });
  }

  function injectStyle() {
    var st = document.createElement('style');
    st.textContent =
      '.hero-photo{width:220px;max-width:72vw}' +
      '.jumi-live2d{display:none;width:100%;height:auto;aspect-ratio:815/970;background:radial-gradient(circle at 50% 32%,#fff8ea,#ffe1a8);border:4px solid var(--line,#4a2c10);border-radius:28px;box-shadow:8px 8px 0 var(--orange,#ff9f1c);cursor:pointer;touch-action:pan-y}' +
      '.jumi-live2d:focus-visible{outline:3px solid var(--orange-d,#a85a00);outline-offset:3px}' +
      '.hero-photo.live2d-on .jumi-live2d{display:block}' +
      '.hero-photo.live2d-on>img{display:none}' +
      '.hero-photo .bubble{z-index:2}' +
      '.jumi-live2d-hint{display:none;text-align:center;font-size:.82rem;font-weight:700;color:var(--brown,#8a5a2b);margin-top:10px}' +
      '.hero-photo.live2d-on .jumi-live2d-hint{display:block}' +
      '@media (max-width:640px){.hero-photo{width:180px}}';
    document.head.appendChild(st);
  }

  function drawLayer(L) {
    var img = imgs[L[0]]; if (!img) return;
    var name = L[0], ox = L[1], oy = L[2], px = L[3], py = L[4];
    ctx.save();
    if (HEAD[name]) {
      // 頭組：歪頭 AngleZ（招牌）+ AngleX/Y 位移 + 呼吸浮動，繞脖子 pivot
      // 幅度刻意壓小 (2026-12-13 斷頭事件): 頭層裙邊蓋胸口 + 小角度, 臉頰不掀離肩膀
      ctx.translate(383 + P.ParamAngleX * 6, 446 + P.ParamAngleY * 4 - P.ParamBreath * 2);
      ctx.rotate(P.ParamAngleZ * 0.09);
      ctx.scale(1 + P.ParamCheekPuff * 0.02, 1);
      ctx.translate(-383, -446);
      if (FACE[name]) ctx.translate(P.ParamAngleX * 4, P.ParamAngleY * 3);
    }
    if (name === 'tail') { ctx.translate(px, py); ctx.rotate(P.ParamTail * 0.09); ctx.translate(-px, -py); }
    if (name === 'ear_l' || name === 'ear_r') {
      var ear = name === 'ear_l' ? P.ParamEarL : P.ParamEarR;
      ctx.translate(px, py); ctx.rotate(ear * 0.06); ctx.translate(-px, -py);
    }
    if (name === 'arm_l' || name === 'arm_r' || name === 'paw_l' || name === 'paw_r') {
      var arm = (name.slice(-1) === 'l') ? P.ParamArmL : P.ParamArmR;
      var isPaw = name.indexOf('paw') === 0;
      ctx.translate(px, py - Math.abs(arm) * (isPaw ? 22 : 6));
      ctx.rotate(arm * (isPaw ? 0.06 : 0.10));
      ctx.translate(-px, -py);
    }
    if (name === 'eye_dark' || name === 'eye_cloudy') {
      var open = name === 'eye_dark' ? P.ParamEyeLOpen : P.ParamEyeROpen;
      var bx = name === 'eye_dark' ? P.ParamEyeBallX : cloudyBall.x;
      var by = name === 'eye_dark' ? P.ParamEyeBallY : cloudyBall.y;
      // 眨眼 = 眼層垂直壓扁（不用眼皮 tan patch 蓋，太醜）；霧眼壓不到全閉
      ctx.translate(px + bx * 4, py + by * 3);
      ctx.scale(1 + (1 - open) * 0.05, Math.max(0.07, open));
      ctx.translate(-px, -py);
    }
    if (name === 'eyelid_l' || name === 'eyelid_r') {
      // 眼皮層只當生氣/被戳時的重眼皮陰影，平常透明
      if (P.ParamBrowAngry < 0.03) { ctx.restore(); return; }
      ctx.globalAlpha = P.ParamBrowAngry * 0.55;
      ctx.translate(0, P.ParamBrowAngry * 14);
    }
    if (name === 'mouth_open') {
      if (P.ParamMouthOpenY < 0.02) { ctx.restore(); return; }
      ctx.globalAlpha = clamp(P.ParamMouthOpenY * 1.4, 0, 1);
      var ms = 0.65 + 0.35 * P.ParamMouthOpenY;
      ctx.translate(px, py); ctx.scale(ms, ms); ctx.translate(-px, -py);
    }
    if (name === 'mouth_closed') {
      ctx.globalAlpha = clamp(1 - P.ParamMouthOpenY * 1.6, 0, 1) * 0.96;
      if (ctx.globalAlpha < 0.02) { ctx.restore(); return; }
      var cs = 1 + P.ParamMouthForm * 0.06;
      ctx.translate(px, py); ctx.scale(cs, 1); ctx.translate(-px, -py);
    }
    ctx.drawImage(img, ox, oy);
    ctx.restore();
  }

  function draw() {
    var w = canvas.width, h = canvas.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var s = w / VIEW.w;
    ctx.setTransform(s, 0, 0, s, -VIEW.x * s, -VIEW.y * s);
    // 地面影
    ctx.fillStyle = 'rgba(74,44,16,.16)';
    ctx.beginPath(); ctx.ellipse(470, 972, 300 - Math.abs(P.Squash) * 220, 26, 0, 0, 7); ctx.fill();
    // 全身：squash 彈簧 + 身體角度 + 呼吸，繞地面
    ctx.translate(470, 975);
    ctx.rotate(P.ParamBodyAngleZ * 0.035);
    ctx.translate(P.ParamBodyAngleX * 12, 0);
    ctx.scale((1 - P.Squash * 0.55) * (1 + P.ParamBreath * 0.008),
              (1 + P.Squash) * (1 + P.ParamBreath * 0.012));
    ctx.translate(-470, -975);
    for (var i = 0; i < LAYERS.length; i++) drawLayer(LAYERS[i]);
  }

  function targets(now) {
    var t = now / 1000, mt = (now - modeT0) / 1000;
    var follow = pointer && (now - pointerAt < 2600);
    // idle 呼吸 + 微歪頭 + 尾巴/耳朵物理擺
    T.ParamBreath = 0.5 + 0.5 * Math.sin(t * 2.1);
    T.ParamTail = Math.sin(t * 1.6) * 0.7;
    T.ParamEarL = Math.sin(t * 1.3 + 1) * 0.35;
    T.ParamEarR = Math.sin(t * 1.3) * 0.35;
    T.ParamArmL = Math.sin(t * 1.1) * 0.18;
    T.ParamArmR = Math.sin(t * 1.1 + Math.PI) * 0.18;
    T.ParamBodyAngleZ = Math.sin(t * 0.7) * 0.35;
    T.ParamBodyAngleX = 0; T.ParamMouthOpenY = 0; T.ParamMouthForm = 0;
    T.ParamBrowAngry = 0; T.ParamCheekPuff = 0;
    if (follow) {
      T.ParamAngleX = pointer.x; T.ParamAngleY = pointer.y;
      T.ParamAngleZ = pointer.x * 0.55 + Math.sin(t * 0.9) * 0.18; // 看人時歪頭
      T.ParamEyeBallX = pointer.x; T.ParamEyeBallY = pointer.y;
    } else {
      T.ParamAngleX = Math.sin(t * 0.45) * 0.3;
      T.ParamAngleY = Math.sin(t * 0.6 + 2) * 0.18;
      T.ParamAngleZ = Math.sin(t * 0.8) * 0.5; // 招牌歪頭幅度給大
      T.ParamEyeBallX = T.ParamAngleX * 0.8; T.ParamEyeBallY = T.ParamAngleY * 0.8;
    }
    // 眨眼：深色眼先閉，霧眼晚 90ms、只閉到 0.3（慢半拍幅度小）
    if (now > blinkAt) { blinkStart = now; blinkAt = now + 2400 + Math.random() * 2200; }
    var bt = now - blinkStart;
    T.ParamEyeLOpen = bt < 260 ? 1 - Math.sin(bt / 260 * Math.PI) * 0.95 : 1;
    var ct = bt - 90;
    T.ParamEyeROpen = (ct > 0 && ct < 340) ? 1 - Math.sin(ct / 340 * Math.PI) * 0.7 : 1;

    if (mode === 'poke' || mode === 'meow') {
      var dur = mode === 'poke' ? 1.1 : 1.4;
      var k = Math.sin(clamp(mt / dur, 0, 1) * Math.PI);
      T.ParamMouthOpenY = k; T.ParamCheekPuff = k * 0.7;
      T.ParamAngleY = -k * 0.55; T.ParamAngleZ = k * 0.7;
      T.ParamBrowAngry = mode === 'poke' ? k * 0.8 : 0;
      T.ParamEyeLOpen = 1 - k * 0.35; T.ParamEyeROpen = 1 - k * 0.2;
      if (mt > dur) mode = 'idle';
    } else if (mode === 'dance') {
      var b = t * 6.2;
      T.ParamAngleZ = Math.sin(b) * 1.0;
      T.ParamBodyAngleZ = Math.sin(b) * 0.9;
      T.ParamBodyAngleX = Math.sin(b) * 0.6;
      T.ParamArmL = Math.sin(b + 1) * 1.0;
      T.ParamArmR = Math.sin(b + 1 + Math.PI) * 1.0;
      T.ParamTail = Math.sin(b * 0.5) * 1.0;
      T.ParamEarL = Math.sin(b + 2) * 0.8; T.ParamEarR = Math.sin(b) * 0.8;
      T.ParamMouthOpenY = 0.45 + 0.4 * Math.sin(b * 2);
      T.ParamBreath = 0.5 + 0.5 * Math.sin(b);
      if (now > danceUntil) { mode = 'idle'; say('飯呢？'); }
    }
  }

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    if (now - lastDraw < 15) return; // ~60fps cap
    var dt = Math.min(0.05, (now - lastDraw) / 1000 || 0.016);
    lastDraw = now;
    targets(now);
    for (var k in T) {
      var rate = k === 'ParamEyeROpen' ? 0.10 : 0.16; // 霧眼慢半拍
      P[k] += (T[k] - P[k]) * (1 - Math.pow(1 - rate, dt * 60));
    }
    cloudyBall.x += (P.ParamEyeBallX * 0.6 - cloudyBall.x) * 0.045; // 霧眼跟隨慢一拍、幅度小
    cloudyBall.y += (P.ParamEyeBallY * 0.6 - cloudyBall.y) * 0.045;
    sqV += (-P.Squash * 110 - sqV * 8) * dt;
    P.Squash = clamp(P.Squash + sqV * dt, -0.22, 0.22);
    draw();
    frames++;
    if (now - fpsT > 1000) { fps = Math.round(frames * 1000 / (now - fpsT)); frames = 0; fpsT = now; }
  }

  function start() { if (!running && ready && !(reduced && reduced.matches)) { running = true; lastDraw = 0; fpsT = performance.now(); requestAnimationFrame(frame); } }
  function stop() { running = false; }

  function staticFrame(mouth) {
    // prefers-reduced-motion：靜態招牌歪頭，不跑動畫
    for (var k in T) P[k] = T[k] = 0;
    P.ParamEyeLOpen = P.ParamEyeROpen = 1;
    P.ParamAngleZ = 0.45; P.ParamBreath = 0.4; P.ParamMouthOpenY = mouth || 0;
    P.Squash = 0; cloudyBall.x = cloudyBall.y = 0;
    draw();
  }

  function poke() {
    var now = performance.now();
    pokeTimes = pokeTimes.filter(function (x) { return now - x < 2600; });
    pokeTimes.push(now);
    if (reduced && reduced.matches) {
      say(LINES[lineIdx++ % LINES.length]); meowSound('meow-happy');
      staticFrame(1); setTimeout(function () { staticFrame(0); }, 650);
      return;
    }
    if (pokeTimes.length >= 3) { pokeTimes = []; dance(6000); return; }
    mode = 'poke'; modeT0 = now; sqV = -2.6;
    say(LINES[lineIdx++ % LINES.length]);
    meowSound(lineIdx % 2 ? 'meow-happy' : 'meow-hungry');
  }
  function meow() {
    if (reduced && reduced.matches) { say('喵！！'); meowSound('meow-hungry'); staticFrame(1); setTimeout(function () { staticFrame(0); }, 650); return; }
    mode = 'meow'; modeT0 = performance.now(); say('喵！！'); meowSound('meow-hungry');
  }
  function dance(ms) {
    if (reduced && reduced.matches) { say('今天不跳。歪頭看你。'); return; }
    mode = 'dance'; modeT0 = performance.now(); danceUntil = performance.now() + (ms || 6000);
    sqV = -2.0; say('張牙舞爪！！'); meowSound('meow-happy');
  }

  function resize() {
    var cssW = canvas.clientWidth || 220;
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssW * dpr * VIEW.h / VIEW.w);
    if (reduced && reduced.matches && ready) staticFrame(0);
    else if (ready && !running) draw();
  }

  function init() {
    wrap = document.querySelector('.hero-photo');
    if (!wrap) return;
    injectStyle();
    bubble = wrap.querySelector('.bubble');
    canvas = document.createElement('canvas');
    canvas.className = 'jumi-live2d';
    canvas.setAttribute('role', 'button');
    canvas.setAttribute('tabindex', '0');
    canvas.setAttribute('aria-label', '焗米吉祥物：橘白貓，一隻深色眼、一隻霧霧的淺藍白內障眼。點一下戳牠，連點三下跳舞。');
    ctx = canvas.getContext('2d');
    wrap.insertBefore(canvas, bubble);
    hint = document.createElement('div');
    hint.className = 'jumi-live2d-hint';
    hint.textContent = '點焗米！連點 3 下跳舞';
    wrap.appendChild(hint);

    canvas.addEventListener('pointerdown', function () { poke(); });
    canvas.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); }
      if (e.key === 'd' || e.key === 'D') dance(6000);
    });
    global.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var r = canvas.getBoundingClientRect();
      if (!r.width) return;
      pointer = {
        x: clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 1.6), -1, 1),
        y: clamp((e.clientY - (r.top + r.height / 2)) / (r.height * 1.6), -1, 1)
      };
      pointerAt = performance.now();
    }, { passive: true });
    if ('IntersectionObserver' in global) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.05 }).observe(canvas);
    }
    global.addEventListener('resize', resize);
    if (reduced && reduced.addEventListener) reduced.addEventListener('change', function () {
      if (reduced.matches) { stop(); staticFrame(0); } else start();
    });

    // 載 20 層（WebP 優先、PNG fallback）；全載完才換掉靜態圖，失敗就保留原圖
    var failed = false;
    LAYERS.forEach(function (L) {
      var img = new Image();
      img.onload = function () {
        imgs[L[0]] = img;
        if (++loaded === LAYERS.length && !failed) {
          ready = true;
          wrap.classList.add('live2d-on');
          resize();
          if (reduced && reduced.matches) staticFrame(0); else { draw(); start(); }
        }
      };
      img.onerror = function () {
        if (img.src.indexOf('.webp') > -1) { img.src = LAYER_DIR + L[0] + '.png'; }
        else failed = true;
      };
      img.src = LAYER_DIR + L[0] + '.webp';
    });
  }

  global.JumiLive2D = {
    poke: poke, meow: meow, dance: dance,
    setParam: function (name, v) { if (name in T) { T[name] = v; P[name] = v; } },
    stats: function () {
      return { ready: ready, layers: loaded, mode: mode, fps: fps,
               reducedMotion: !!(reduced && reduced.matches),
               params: JSON.parse(JSON.stringify(P)) };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
