/* 焗米音樂播放器：assets/music/ 原創曲目。用法：
   JumiMusic.play('bgm-purr-healing-loop'); JumiMusic.jingle('victory');
   JumiMusic.mountButton(); // 右下角靜音開關（44px 觸控）
   只在使用者手勢後呼叫 play（瀏覽器 autoplay 政策）。 */
(function (global) {
  'use strict';
  var base = (document.currentScript && document.currentScript.src || '').replace(/jumi-music\.js.*$/, 'music/');
  var muted = false;
  try { muted = localStorage.getItem('jumi-music-mute') === '1'; } catch (e) {}
  var bgm = null, current = null, btn = null, jingleAudio = null;
  function label() { if (btn) { btn.textContent = muted ? '🔇' : '🎵'; btn.setAttribute('aria-label', muted ? '開啟音樂' : '靜音音樂'); } }
  function play(name, vol) {
    stop();
    if (jingleAudio) { jingleAudio.pause(); jingleAudio = null; }
    bgm = new Audio(base + name + '.mp3');
    bgm.loop = true; bgm.volume = vol == null ? 0.45 : vol; bgm.muted = muted;
    current = name;
    var p = bgm.play(); if (p && p.catch) p.catch(function () {});
    return bgm;
  }
  function stop() { if (bgm) { bgm.pause(); bgm = null; current = null; } }
  function jingle(name, vol) {
    if (jingleAudio) jingleAudio.pause();
    var file = name.indexOf('lyria-') === 0 ? name : 'jingle-' + name;
    var a = new Audio(base + file + '.mp3');
    a.volume = vol == null ? 0.7 : vol; a.muted = muted;
    jingleAudio = a;
    var p = a.play(); if (p && p.catch) p.catch(function () {});
    return a;
  }
  function toggleMute() {
    muted = !muted;
    try { localStorage.setItem('jumi-music-mute', muted ? '1' : '0'); } catch (e) {}
    if (bgm) bgm.muted = muted;
    if (jingleAudio) jingleAudio.muted = muted;
    label(); return muted;
  }
  function mountButton() {
    if (btn) return btn;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'position:fixed;right:12px;bottom:12px;width:48px;height:48px;border-radius:50%;border:2px solid #fff3;background:#0009;font-size:22px;z-index:99;cursor:pointer';
    btn.onclick = function () { toggleMute(); };
    document.body.appendChild(btn); label();
    return btn;
  }
  global.JumiMusic = { play: play, stop: stop, jingle: jingle, toggleMute: toggleMute,
    isMuted: function () { return muted; }, current: function () { return current; },
    mountButton: mountButton, _bgm: function () { return bgm; } };
})(window);
