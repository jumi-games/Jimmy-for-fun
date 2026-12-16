/* 焗米真聲音效庫 — 2026-12-16 重檢：原 10 段多為呼嚕混雜、1 段人類喊焗米（見 meow/labels.json）。
   用法：<script src="../../assets/meow.js"></script>
         JumiMeow.play('hungry'|'angry'|'happy'|'short'|'surprise'|'boss'|'sleepy'|'any')
         JumiMeow.play({kind:'happy', rate:1.1, vol:0.8})
   尊重 sfx.js 的靜音/音量設定（jumi-sfx-mute / jumi-sfx-vol）。 */
(function (global) {
  'use strict';
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/meow\.js(\?.*)?$/, 'meow/') : '/assets/meow/';
  /* 2026-12-16 重檢（Whisper+聲學+首席親耳）：只有 06/07 是真喵候選（諧波清晰）；
     03/04 短促顫音待複核；01/02/08/09/10 呼嚕混雜待複核；05 其實是人類喊「焗米」，
     已移出喵池、另存 human-call-jumi.mp3（kind:'call'）。呼嚕 purr-01..04 不冒充喵叫。
     待複核段不進預設喵池，等首席耳朵裁決。 */
  var KINDS = {
    hungry: [6, 7], angry: [6, 3], happy: [7, 6], short: [7, 3, 4],
    surprise: [7, 3], boss: [6], sleepy: [7, 4], sad: [4, 7],
    any: [6, 7, 3, 4]
  };
  var cache = {}, last = {};
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function clipUrl(n, kind) { if (kind === 'call') return base + 'human-call-jumi.mp3'; return base + (kind === 'purr' ? 'purr-' : 'meow-') + (n < 10 ? '0' : '') + n + '.mp3'; }
  function getAudio(n, kind) {
    var k = (kind === 'purr' ? 'p' : 'm') + n;
    if (!cache[k]) { cache[k] = new Audio(clipUrl(n, kind)); cache[k].preload = 'auto'; }
    return cache[k];
  }
  function pick(kind) {
    var pool = KINDS[kind] || KINDS.any;
    var n = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && n === last[kind]) n = pool[(pool.indexOf(n) + 1) % pool.length];
    last[kind] = n;
    return n;
  }
  function play(opts) {
    if (typeof opts === 'string') opts = { kind: opts };
    opts = opts || {};
    if (lsGet('jumi-sfx-mute') === '1') return false;
    var isPurr = opts.kind === 'purr' || opts.kind === 'call';
    var n = opts.clip || (isPurr ? 1 + Math.floor(Math.random() * 4) : pick(opts.kind || 'any'));
    var a = getAudio(n, opts.kind);
    /* 同段還在播就複製一份，避免連點被吃掉 */
    if (!a.paused && !a.ended) a = new Audio(clipUrl(n, opts.kind));
    var vol = parseFloat(lsGet('jumi-sfx-vol') || '0.8');
    if (!isFinite(vol)) vol = 0.8;
    a.volume = Math.max(0, Math.min(1, vol * (opts.vol != null ? opts.vol : 1)));
    /* 輕微隨機變速，同一段不要每次一模一樣；不做誇張變調免得不像貓 */
    a.playbackRate = opts.rate || (0.96 + Math.random() * 0.08);
    try { a.currentTime = 0; } catch (e) {}
    var p = a.play();
    if (p && p.catch) p.catch(function () {});
    return true;
  }
  /* 首次互動時預載常用段，之後零延遲 */
  function preload() { [6, 7, 3].forEach(function (n) { try { getAudio(n).load(); } catch (e) {} }); }
  if (document.addEventListener) {
    document.addEventListener('pointerdown', preload, { once: true });
    document.addEventListener('keydown', preload, { once: true });
  }
  global.JumiMeow = { play: play, kinds: Object.keys(KINDS), clipUrl: clipUrl };
})(window);
