/* 焗米擠捷運 — pure game logic, shared by browser UI and bot sim. No DOM.
   60 秒：一班班捷運進站，3 個車門擁擠度不同（越擠分越高、越難擠），
   選門後抓準時機條綠區連點擠進去；太早太晚被彈出、焗米被擠扁。
   Deterministic given an rng. Bug = property test (see sim.mjs). */
(function (root) {
  'use strict';

  var GAME_SECONDS = 60;
  var MISS_TIME_PENALTY = 2;     // 錯過/被彈出：站務員吹哨，扣 2 秒
  var RESULT_SECONDS = 0.95;     // 每班結算停頓
  var TAP_COOLDOWN = 0.18;

  /* 搗亂事件（7 種）：每班 45% 中一個，效果寫進車門參數 */
  var EVENTS = [
    { id: 'suitcase', icon: '🧳', name: '行李箱擋門！', desc: '要多擠 2 下，綠區變窄' },
    { id: 'grandma',  icon: '🛒', name: '阿嬤推車來了！', desc: '時機條變慢，但要多擠 1 下' },
    { id: 'backpack', icon: '🎒', name: '大背包轉身！', desc: '綠區會一直換位置' },
    { id: 'hug',      icon: '🤗', name: '蹭到乘客被抱住！', desc: '第一下只會被抱抱（+30 分）' },
    { id: 'announce', icon: '📢', name: '廣播催促！', desc: '車門關超快，時間大減' },
    { id: 'canSmell', icon: '🥫', name: '聞到罐頭味！', desc: '綠區變寬但時機條加速，+40 分' },
    { id: 'pushWave', icon: '🌊', name: '人潮推擠波！', desc: '擠到一半會被推退 1 格' }
  ];
  var EVENT_BY_ID = {};
  EVENTS.forEach(function (e) { EVENT_BY_ID[e.id] = e; });

  function comboMult(combo) { return 1 + Math.min(combo, 6) * 0.15; } // x1 .. x1.9

  function titleFor(score, boarded, ejected) {
    if (boarded >= 11 && ejected === 0) return '👑 捷運之神喵';
    if (score >= 7000) return '🚀 人潮衝浪手';
    if (score >= 5200) return '💨 擠門閃電貓';
    if (score >= 3800) return '🐱 專業通勤貓';
    if (score >= 2400) return '🎒 背包縫隙專家';
    if (score >= 1000)  return '🫠 被擠扁的貓餅';
    return '🚪 車門外徘徊貓';
  }

  function createGame(rng) {
    rng = rng || Math.random;
    var s = {
      t: 0, timeLeft: GAME_SECONDS, over: false,
      phase: 'choose',           // choose | squeeze | result
      phaseLeft: 0,
      score: 0, boarded: 0, ejected: 0, missed: 0, trains: 0,
      combo: 0, bestCombo: 0, perfects: 0, bounces: 0, funny: 0,
      doors: [],                 // [{crowd, gap}]
      chosen: -1, event: null,   // event id or null
      need: 0, progress: 0, perfectThis: 0,
      needle: 0, needleDir: 1, needleSpeed: 1, // pos 0..1 ping-pong, cycles/sec
      zoneCenter: 0.5, zoneHalf: 0.14,
      squeezeWindow: 0, chooseWindow: 0,
      tapCooldown: 0, hugPending: false, pushWaveAt: -1, pushWaveDone: false,
      zoneShiftIn: 0,
      trainStartT: 0,
      lastResult: null,          // {kind:'board'|'eject'|'miss', gain, crowd, event}
      lastTap: null,             // {kind:'perfect'|'good'|'hug'|'bounce', at}
      eventsSeen: {}
    };

    function genDoors() {
      // 保證：一扇相對空（<=3）、一扇很擠（>=6），中間隨機 — 永遠有決策
      var crowds = [1 + ((rng() * 3) | 0), 4 + ((rng() * 3) | 0), 6 + ((rng() * 4) | 0)];
      for (var i = crowds.length - 1; i > 0; i--) {
        var j = (rng() * (i + 1)) | 0, tmp = crowds[i]; crowds[i] = crowds[j]; crowds[j] = tmp;
      }
      return crowds.map(function (c) { return { crowd: c, gap: 10 - c }; });
    }

    function newTrain() {
      s.trains++;
      s.trainStartT = s.t;
      s.doors = genDoors();
      s.chosen = -1;
      s.event = rng() < 0.45 ? EVENTS[(rng() * EVENTS.length) | 0].id : null;
      if (s.event) s.eventsSeen[s.event] = (s.eventsSeen[s.event] || 0) + 1;
      s.phase = 'choose';
      s.chooseWindow = 3.8 - Math.min(1.1, s.t / 55); // 後段選門更快
      s.phaseLeft = s.chooseWindow;
      s.progress = 0; s.perfectThis = 0; s.need = 0;
      s.hugPending = s.event === 'hug';
      s.pushWaveDone = false; s.pushWaveAt = -1;
      s.lastTap = null;
    }

    function startSqueeze(doorIdx) {
      var crowd = s.doors[doorIdx].crowd;
      s.chosen = doorIdx;
      s.phase = 'squeeze';
      s.need = 3 + Math.floor(crowd / 4);                    // 3..5
      s.squeezeWindow = 3.9 - crowd * 0.07;                  // 3.83..3.27
      s.needleSpeed = 0.85 + crowd * 0.055 + Math.min(0.25, s.combo * 0.03);
      s.zoneHalf = 0.165 - crowd * 0.0085;                   // 0.157..0.089
      s.zoneCenter = 0.3 + rng() * 0.4;
      s.needle = rng() * 0.5; s.needleDir = 1;
      s.zoneShiftIn = 0.9;
      if (s.event === 'suitcase') { s.need += 2; s.zoneHalf *= 0.8; }
      if (s.event === 'grandma')  { s.need += 1; s.needleSpeed *= 0.72; }
      if (s.event === 'announce') { s.squeezeWindow *= 0.68; }
      if (s.event === 'canSmell') { s.zoneHalf *= 1.35; s.needleSpeed *= 1.25; }
      if (s.event === 'pushWave') { s.pushWaveAt = s.squeezeWindow * 0.5; }
      s.phaseLeft = s.squeezeWindow;
    }

    function finishTrain(kind) {
      var crowd = s.chosen >= 0 ? s.doors[s.chosen].crowd : 0;
      var gain = 0;
      if (kind === 'board') {
        var bonus = (s.event === 'canSmell' ? 40 : 0);
        gain = Math.round((30 + crowd * crowd * 9 + s.perfectThis * 25 +
          Math.max(0, s.phaseLeft) * 22 + bonus) * comboMult(s.combo));
        s.score += gain;
        s.boarded++;
        s.combo++;
        if (s.combo > s.bestCombo) s.bestCombo = s.combo;
      } else {
        if (kind === 'eject') s.ejected++; else s.missed++;
        s.combo = 0;
        s.timeLeft = Math.max(0, s.timeLeft - MISS_TIME_PENALTY);
      }
      s.lastResult = { kind: kind, gain: gain, crowd: crowd, event: s.event };
      s.phase = 'result';
      // 下一班有最小間隔：擠空門再快也不能刷班次（防退化策略）
      s.phaseLeft = Math.max(RESULT_SECONDS, 4.3 - (s.t - s.trainStartT));
    }

    function chooseDoor(i) {
      if (s.over || s.phase !== 'choose') return false;
      if (i < 0 || i > 2) return false;
      startSqueeze(i);
      return true;
    }

    function tap() {
      if (s.over || s.phase !== 'squeeze' || s.tapCooldown > 0) return null;
      s.tapCooldown = TAP_COOLDOWN;
      var dist = Math.abs(s.needle - s.zoneCenter);
      var kind;
      if (dist <= s.zoneHalf) {
        if (s.hugPending) {
          s.hugPending = false; s.funny++; s.score += 30; kind = 'hug';
        } else if (dist <= s.zoneHalf * 0.38) {
          kind = 'perfect'; s.perfects++; s.perfectThis++;
          s.progress += 2;                       // 抓正中心：一次擠兩格
        } else {
          kind = 'good'; s.progress += 1;
        }
      } else {
        kind = 'bounce'; s.bounces++;
        s.progress = Math.max(0, s.progress - 1); // 被乘客彈出來
      }
      s.lastTap = { kind: kind, at: s.t };
      if (s.progress >= s.need) finishTrain('board');
      return kind;
    }

    function tick(dt) {
      if (s.over || dt <= 0) return;
      s.t += dt;
      s.timeLeft -= dt;
      if (s.tapCooldown > 0) s.tapCooldown -= dt;
      if (s.timeLeft <= 0) { s.timeLeft = 0; s.over = true; return; }

      s.phaseLeft -= dt;
      if (s.phase === 'squeeze') {
        s.needle += s.needleDir * s.needleSpeed * 2 * dt; // 一來一回 = 1 cycle
        if (s.needle >= 1) { s.needle = 2 - s.needle; s.needleDir = -1; }
        if (s.needle <= 0) { s.needle = -s.needle; s.needleDir = 1; }
        if (s.event === 'backpack') {
          s.zoneShiftIn -= dt;
          if (s.zoneShiftIn <= 0) {
            s.zoneShiftIn = 0.9;
            s.zoneCenter = 0.22 + rng() * 0.56;
          }
        }
        if (s.event === 'pushWave' && !s.pushWaveDone && s.phaseLeft <= s.pushWaveAt) {
          s.pushWaveDone = true;
          s.progress = Math.max(0, s.progress - 1);
          s.lastTap = { kind: 'push', at: s.t };
        }
        if (s.phaseLeft <= 0) finishTrain('eject');
      } else if (s.phase === 'choose') {
        if (s.phaseLeft <= 0) finishTrain('miss');
      } else if (s.phase === 'result') {
        if (s.phaseLeft <= 0) newTrain();
      }
    }

    newTrain();
    return {
      state: s, tick: tick, chooseDoor: chooseDoor, tap: tap,
      title: function () { return titleFor(s.score, s.boarded, s.ejected + s.missed); }
    };
  }

  var api = {
    createGame: createGame, EVENTS: EVENTS, EVENT_BY_ID: EVENT_BY_ID,
    comboMult: comboMult, titleFor: titleFor,
    GAME_SECONDS: GAME_SECONDS, MISS_TIME_PENALTY: MISS_TIME_PENALTY
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.JumiMetro = api;
})(typeof window !== 'undefined' ? window : globalThis);
