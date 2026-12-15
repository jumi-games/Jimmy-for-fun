/* 焗米真喵音效庫 — 2026-12-15 本貓錄音剪的 10 段，不再合成假喵。
   用法：<script src="../../assets/meow.js"></script>
         JumiMeow.play('hungry'|'angry'|'happy'|'short'|'surprise'|'boss'|'sleepy'|'any')
         JumiMeow.play({kind:'happy', rate:1.1, vol:0.8})
   尊重 sfx.js 的靜音/音量設定（jumi-sfx-mute / jumi-sfx-vol）。 */
(function (global) {
  'use strict';
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/meow\.js(\?.*)?$/, 'meow/') : '/assets/meow/';
  /* 重剪版（2026-12-15 晚審查）：只留喵叫爆發段，高通濾掉混雜呼嚕低頻。
     01飯呢 02罐頭警報 03短促抗議 04委屈小喵 05開唱 06老闆訓話
     07短喵 08驚嚇短叫 09蹭蹭 10睡前小喵；呼嚕另存 purr-01..04，不冒充喵叫。 */
  var KINDS = {
    hungry: [1, 2, 6], angry: [3, 2, 1], happy: [9, 7, 5], short: [7, 3, 4, 10],
    surprise: [8, 3], boss: [6, 1, 2], sleepy: [10, 4], sad: [4, 10],
    any: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  };
  var cache = {}, last = {};
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function clipUrl(n, kind) { return base + (kind === 'purr' ? 'purr-' : 'meow-') + (n < 10 ? '0' : '') + n + '.mp3'; }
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
    var isPurr = opts.kind === 'purr';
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
  function preload() { [1, 2, 6, 8].forEach(function (n) { try { getAudio(n).load(); } catch (e) {} }); }
  if (document.addEventListener) {
    document.addEventListener('pointerdown', preload, { once: true });
    document.addEventListener('keydown', preload, { once: true });
  }
  global.JumiMeow = { play: play, kinds: Object.keys(KINDS), clipUrl: clipUrl };
})(window);
