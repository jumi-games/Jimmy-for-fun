/* 焗米共用音效庫 + BGM 生成器 — 全 WebAudio 合成，零版權、零外部檔案。
   用法：<script src="../assets/sfx.js"></script>
         JumiSFX.play('meow-hungry'); JumiSFX.bgm.play('march'); JumiSFX.bgm.stop();
         JumiSFX.setVolume(0.8); JumiSFX.toggleMute();
   錄影整合：JumiSFX.stream() 回傳 MediaStream，可混進 MediaRecorder。 */
(function (global) {
  'use strict';
  var ctx = null, master = null, streamDest = null;
  /* 隱私模式/sandbox iframe 裡 localStorage 會 throw，不能讓它殺掉整個音效庫 */
  function lsGet(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k,v){ try { localStorage.setItem(k,v); } catch (e) {} }
  var volume = parseFloat(lsGet('jumi-sfx-vol') || '0.8');
  if (!isFinite(volume)) volume = 0.8;
  volume = Math.max(0, Math.min(1, volume));
  var muted = lsGet('jumi-sfx-mute') === '1';
  var counts = {}, total = 0;

  function ac() {
    if (!ctx) {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : volume;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function now() { return ac() ? ctx.currentTime : 0; }

  function tone(o) {
    if (!ac()) return;
    var t = o.t != null ? o.t : ctx.currentTime;
    var osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t + o.dur);
    var v = o.vol != null ? o.vol : 0.3;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + (o.attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    var node = osc;
    if (o.filter) {
      var flt = ctx.createBiquadFilter();
      flt.type = o.filter.type || 'lowpass';
      flt.frequency.setValueAtTime(o.filter.f, t);
      if (o.filter.f2) flt.frequency.exponentialRampToValueAtTime(o.filter.f2, t + o.dur);
      flt.Q.value = o.filter.q || 1;
      osc.connect(flt); node = flt;
    }
    node.connect(g); g.connect(master);
    osc.start(t); osc.stop(t + o.dur + 0.05);
  }
  var noiseBuf = null;
  function noise(o) {
    if (!ac()) return;
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var t = o.t != null ? o.t : ctx.currentTime;
    var src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    var flt = ctx.createBiquadFilter();
    flt.type = o.ftype || 'bandpass';
    flt.frequency.setValueAtTime(o.f || 1000, t);
    if (o.f2) flt.frequency.exponentialRampToValueAtTime(o.f2, t + o.dur);
    flt.Q.value = o.q || 1;
    var g = ctx.createGain(), v = o.vol != null ? o.vol : 0.25;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + (o.attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    src.connect(flt); flt.connect(g); g.connect(master);
    src.start(t); src.stop(t + o.dur + 0.05);
  }
  /* 喵：鋸齒波 + 帶通共振峰掃頻，模擬貓叫的母音變化 */
  function meow(base, dur, vol, rough) {
    if (!ac()) return;
    var t = ctx.currentTime;
    var osc = ctx.createOscillator(), g = ctx.createGain(), flt = ctx.createBiquadFilter();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(base * 0.8, t);
    osc.frequency.exponentialRampToValueAtTime(base * 1.25, t + dur * 0.35);
    osc.frequency.exponentialRampToValueAtTime(base * 0.7, t + dur);
    if (rough) { /* 生氣：加顫音粗糙感 */
      var lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 38; lg.gain.value = base * 0.12;
      lfo.connect(lg); lg.connect(osc.frequency); lfo.start(t); lfo.stop(t + dur);
    }
    flt.type = 'bandpass'; flt.Q.value = 4;
    flt.frequency.setValueAtTime(900, t);
    flt.frequency.exponentialRampToValueAtTime(1600, t + dur * 0.4);
    flt.frequency.exponentialRampToValueAtTime(700, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.04);
    g.gain.setValueAtTime(vol, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(flt); flt.connect(g); g.connect(master);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  var SFX = {
    'meow-hungry': function () { meow(620, 0.55, 0.5); setTimeout(function () { meow(700, 0.7, 0.55); }, 420); },
    'meow-angry': function () { meow(380, 0.8, 0.55, true); },
    'meow-happy': function () { meow(760, 0.32, 0.42); setTimeout(function () { meow(880, 0.38, 0.42); }, 260); },
    'can-open': function () { var t = now(); noise({ t: t, dur: 0.08, f: 3200, q: 6, vol: 0.4 }); noise({ t: t + 0.12, dur: 0.35, f: 2400, f2: 900, q: 3, vol: 0.3 }); tone({ t: t + 0.12, f: 1900, f2: 1200, type: 'triangle', dur: 0.3, vol: 0.12 }); },
    'chew': function () { for (var i = 0; i < 4; i++) noise({ t: now() + i * 0.22, dur: 0.1, f: 500, f2: 200, q: 2, vol: 0.35, attack: 0.005 }); },
    'jump': function () { tone({ f: 300, f2: 900, type: 'square', dur: 0.22, vol: 0.16 }); },
    'land': function () { tone({ f: 160, f2: 60, dur: 0.18, vol: 0.45 }); noise({ dur: 0.1, f: 300, ftype: 'lowpass', vol: 0.2 }); },
    'bonk': function () { tone({ f: 220, f2: 90, type: 'triangle', dur: 0.25, vol: 0.5 }); tone({ f: 1240, type: 'sine', dur: 0.12, vol: 0.1 }); },
    'score': function () { var t = now(); [880, 1174, 1568].forEach(function (f, i) { tone({ t: t + i * 0.07, f: f, type: 'triangle', dur: 0.22, vol: 0.28 }); }); },
    'coin': function () { var t = now(); tone({ t: t, f: 1568, type: 'square', dur: 0.09, vol: 0.14 }); tone({ t: t + 0.09, f: 2093, type: 'square', dur: 0.35, vol: 0.14 }); },
    'fail': function () { var t = now(); [392, 370, 349, 311].forEach(function (f, i) { tone({ t: t + i * 0.18, f: f, type: 'sawtooth', dur: 0.2, vol: 0.16, filter: { f: 900 } }); }); },
    'fanfare': function () { var t = now(); [523, 523, 523, 659, 784].forEach(function (f, i) { tone({ t: t + i * 0.14, f: f, type: 'sawtooth', dur: i === 4 ? 0.6 : 0.16, vol: 0.2, filter: { f: 2200 } }); tone({ t: t + i * 0.14, f: f / 2, type: 'triangle', dur: 0.2, vol: 0.2 }); }); },
    'vacuum': function () { noise({ dur: 1.4, f: 700, f2: 1100, q: 2, vol: 0.32, attack: 0.25 }); tone({ f: 110, f2: 150, type: 'sawtooth', dur: 1.4, vol: 0.1, attack: 0.25, filter: { f: 500 } }); },
    'watergun': function () { noise({ dur: 0.45, f: 2600, f2: 700, q: 1.5, vol: 0.3 }); tone({ f: 900, f2: 300, type: 'sine', dur: 0.4, vol: 0.08 }); },
    'bell': function () { var t = now(); [2093, 2637, 3136].forEach(function (f) { tone({ t: t, f: f, dur: 0.9, vol: 0.14 }); }); setTimeout(function () { tone({ f: 2093, dur: 0.7, vol: 0.12 }); }, 180); },
    'purr': function () { if (!ac()) return; var t = ctx.currentTime; var o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain(); o.type = 'triangle'; o.frequency.value = 55; lfo.frequency.value = 24; lg.gain.value = 0.22; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.34, t + 0.2); g.gain.setValueAtTime(0.34, t + 1.6); g.gain.exponentialRampToValueAtTime(0.0001, t + 2); lfo.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(master); o.start(t); lfo.start(t); o.stop(t + 2.05); lfo.stop(t + 2.05); },
    'hiss': function () { noise({ dur: 0.7, f: 5200, q: 0.7, ftype: 'highpass', vol: 0.3, attack: 0.05 }); },
    'pop': function () { tone({ f: 500, f2: 1400, dur: 0.09, vol: 0.3 }); },
    'scratch': function () { for (var i = 0; i < 3; i++) noise({ t: now() + i * 0.16, dur: 0.12, f: 1800, f2: 700, q: 4, vol: 0.26 }); },
    'splash': function () { noise({ dur: 0.6, f: 1200, f2: 350, q: 1, vol: 0.35 }); tone({ f: 400, f2: 120, dur: 0.4, vol: 0.12 }); },
    'levelup': function () { var t = now(); [523, 659, 784, 1046].forEach(function (f, i) { tone({ t: t + i * 0.1, f: f, type: 'square', dur: 0.3, vol: 0.13 }); }); },
    'click': function () { tone({ f: 1100, f2: 800, type: 'square', dur: 0.05, vol: 0.1 }); }
  };
  var LIST = [
    ['meow-hungry', '🍚 討飯喵'], ['meow-angry', '😾 生氣喵'], ['meow-happy', '😸 開心喵'],
    ['can-open', '🥫 開罐頭'], ['chew', '😋 咀嚼'], ['jump', '🐾 跳躍'], ['land', '💨 落地'],
    ['bonk', '💥 撞牆'], ['score', '⭐ 得分'], ['coin', '🪙 金幣'], ['fail', '📉 失敗'],
    ['fanfare', '🎺 勝利號角'], ['vacuum', '🌀 吸塵器'], ['watergun', '💦 水槍'], ['bell', '🔔 鈴鐺'],
    ['purr', '😴 呼嚕'], ['hiss', '🐍 哈氣'], ['pop', '🫧 泡泡'], ['scratch', '🪵 抓板'],
    ['splash', '🌊 落水'], ['levelup', '⬆️ 升級'], ['click', '👆 按鈕']
  ];

  /* ---------- BGM 生成器：鼓 + 貝斯 + 和弦 + 旋律，程序化排程 ---------- */
  var N = function (midi) { return 440 * Math.pow(2, (midi - 69) / 12); };
  var STYLES = {
    march: { label: '🥁 喵喵進行曲', bpm: 122, swing: 0, roots: [48, 43, 45, 41], /* C G Am F */
      chord: [0, 4, 7], bassPat: [0, -1, 7, -1, 0, -1, 7, -1, 0, -1, 7, -1, 0, -1, 7, 12],
      mel: [72, -1, 76, -1, 79, -1, 76, -1, 74, -1, 71, -1, 74, -1, -1, -1, 72, -1, 76, -1, 81, -1, 79, -1, 76, -1, 74, -1, 72, -1, -1, -1],
      kick: [0, 8], snare: [4, 12], hat: [2, 6, 10, 14], melType: 'square', melVol: 0.07, bassType: 'triangle' },
    jazz: { label: '🎷 爵士貓', bpm: 94, swing: 0.32, roots: [50, 43, 48, 45], /* Dm7 G7 Cmaj7 Am7 */
      chord: [0, 3, 7, 10], bassPat: [0, -1, -1, 4, -1, -1, 7, -1, 10, -1, -1, 7, -1, 4, -1, -1],
      mel: [74, -1, -1, 72, -1, 69, -1, -1, 71, -1, 74, -1, -1, -1, 67, -1, 69, -1, -1, 72, -1, 76, -1, -1, 74, -1, 71, -1, 69, -1, -1, -1],
      kick: [0, 10], snare: [4, 12], hat: [0, 4, 8, 12, 14], melType: 'sine', melVol: 0.16, bassType: 'sine' },
    edm: { label: '🪩 電子舞曲', bpm: 128, swing: 0, roots: [45, 41, 48, 43], /* Am F C G */
      chord: [0, 3, 7], bassPat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 12, 0],
      mel: [69, -1, 72, -1, 76, -1, 72, -1, 77, -1, 76, -1, 72, -1, 69, -1, 72, -1, 76, -1, 79, -1, 76, -1, 74, -1, 72, -1, 69, -1, -1, -1],
      kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], melType: 'sawtooth', melVol: 0.05, bassType: 'sawtooth' },
    lofi: { label: '♨️ 被爐 lofi', bpm: 72, swing: 0.18, roots: [48, 45, 41, 43], /* C Am F G */
      chord: [0, 4, 7, 11], bassPat: [0, -1, -1, -1, -1, -1, 7, -1, 0, -1, -1, -1, -1, -1, -1, -1],
      mel: [76, -1, -1, -1, 74, -1, 72, -1, -1, -1, 69, -1, -1, -1, -1, -1, 72, -1, -1, -1, 74, -1, 76, -1, -1, -1, 79, -1, -1, -1, -1, -1],
      kick: [0, 7, 8], snare: [4, 12], hat: [0, 4, 8, 12], melType: 'triangle', melVol: 0.18, bassType: 'sine' }
  };
  var bgm = { style: null, timer: null, step: 0, nextT: 0, bars: 0 };
  function scheduleStep(style, step, t) {
    var s16 = step % 16, bar = Math.floor(step / 16) % 4;
    var root = style.roots[bar];
    if (style.kick.indexOf(s16) >= 0) tone({ t: t, f: 130, f2: 42, dur: 0.16, vol: 0.55 });
    if (style.snare.indexOf(s16) >= 0) noise({ t: t, dur: 0.13, f: 1900, q: 0.8, vol: 0.22 });
    if (style.hat.indexOf(s16) >= 0) noise({ t: t, dur: 0.045, f: 8200, ftype: 'highpass', vol: 0.1 });
    var b = style.bassPat[s16];
    if (b >= 0) tone({ t: t, f: N(root + b), type: style.bassType, dur: 0.24, vol: 0.3, filter: { f: 700 } });
    if (s16 === 0 || s16 === 8) style.chord.forEach(function (iv) {
      tone({ t: t, f: N(root + 12 + iv), type: 'triangle', dur: 1.1, vol: 0.055, attack: 0.03 });
    });
    var m = style.mel[step % 32];
    if (m > 0) tone({ t: t, f: N(m), type: style.melType, dur: 0.34, vol: style.melVol, filter: { f: 3200 } });
  }
  function bgmPlay(name) {
    if (!STYLES[name] || !ac()) return false;
    bgmStop();
    var style = STYLES[name];
    bgm.style = name; bgm.step = 0; bgm.nextT = ctx.currentTime + 0.06;
    var spb = 60 / style.bpm / 4; /* 每 16 分音符秒數 */
    bgm.timer = setInterval(function () {
      while (bgm.nextT < ctx.currentTime + 0.14) {
        var t = bgm.nextT + (bgm.step % 2 === 1 ? spb * style.swing : 0);
        scheduleStep(style, bgm.step, t);
        bgm.step++; bgm.nextT += spb;
        if (bgm.step % 64 === 0) bgm.bars++;
      }
    }, 27);
    return true;
  }
  function bgmStop() {
    if (bgm.timer) clearInterval(bgm.timer);
    bgm.timer = null; bgm.style = null;
  }

  global.JumiSFX = {
    list: LIST,
    play: function (name) {
      if (!SFX[name]) return false;
      counts[name] = (counts[name] || 0) + 1; total++;
      SFX[name]();
      return true;
    },
    counts: counts,
    total: function () { return total; },
    setVolume: function (v) {
      volume = Math.max(0, Math.min(1, isFinite(+v) ? +v : 0.8));
      lsSet('jumi-sfx-vol', String(volume));
      if (master && !muted) master.gain.value = volume;
      return volume;
    },
    getVolume: function () { return volume; },
    toggleMute: function () {
      muted = !muted;
      lsSet('jumi-sfx-mute', muted ? '1' : '0');
      if (master) master.gain.value = muted ? 0 : volume;
      return muted;
    },
    isMuted: function () { return muted; },
    stream: function () {
      if (!ac()) return null;
      if (!streamDest) { streamDest = ctx.createMediaStreamDestination(); master.connect(streamDest); }
      return streamDest.stream;
    },
    bgm: {
      styles: Object.keys(STYLES).map(function (k) { return { id: k, label: STYLES[k].label, bpm: STYLES[k].bpm }; }),
      play: bgmPlay, stop: bgmStop,
      current: function () { return bgm.style; },
      step: function () { return bgm.step; }
    }
  };
})(window);
