/* 《夜市收音戰》灰盒 v2 — 純邏輯層（瀏覽器與 Node sim 共用同一份，數字不造假）
 * 兩版原型，每局 30 秒，驗證哪個決策好玩：
 *  模式A「噪音掩護」：等夜市廣播/人潮大噪音窗口，窗口內收音快、喵催稀有免費、
 *    攤販幾乎不煩；窗口外硬收耐心掉很快。決策 = 等窗口，還是先硬收？
 *  模式B「凌晨暴衝」：攤位一攤一攤打烊關門，喵 = 暴衝加速趕路，
 *    連續快速收到有 combo 加分，收到 95% 才有稀有。決策 = 路線順序 + 貪不貪完整度。
 * 防站著不動：完整度遞減 + 耐心隨停留/完整度加速下降 + 噪音放大消耗。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NMLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var W = 480, H = 640;
  var RECORD_RADIUS = 98;
  var KICK_PENALTY = 120;
  var WIN_BONUS = 300, WIN_TIME_BONUS = 8;

  var MODES = {
    A: {
      id: 'A', name: '噪音掩護', time: 30,
      goalCollect: 6, goalRare: 2, kickLimit: 3,
      speed: 255, recordRate: 28, collectAt: 72,
      drainBase: 6.5, drainCurve: 220,
      meowCd: 1.2, meowCost: 26, meowNoise: 30, rareWindow: 2.2,
      coverRecordMul: 1.7, coverDrainMul: 0.3
    },
    B: {
      id: 'B', name: '凌晨暴衝', time: 30,
      goalCollect: 7, goalRare: 0, kickLimit: 2,
      speed: 320, recordRate: 30, collectAt: 68,
      drainBase: 9, drainCurve: 260,
      meowCd: 2.5, meowCost: 6, meowNoise: 8, rareWindow: 0,
      dashMul: 1.9, dashTime: 0.9, comboWindow: 7, comboBonus: 40,
      closeTimes: [6, 10, 14, 18, 22]   // 4 攤依序打烊（順序每日種子決定）
    }
  };

  var STALL_DEFS = [
    { id: 'chicken',  name: '鹹酥雞', color: '#e07b39', freq: 330, shout: '鹹酥雞！現炸的喔！', rareShout: '鹹酥雞～九層塔多一點啦！' },
    { id: 'boba',     name: '珍奶',   color: '#c98bb9', freq: 392, shout: '珍珠奶茶～半糖去冰！', rareShout: '珍奶！珍珠剛煮好 Q 的喔！' },
    { id: 'balloon',  name: '射氣球', color: '#4aa3df', freq: 440, shout: '射氣球！十發五十！', rareShout: '射氣球！破五顆送大娃娃！' },
    { id: 'goldfish', name: '撈金魚', color: '#e05252', freq: 494, shout: '撈金魚～紙網不破！', rareShout: '撈金魚！撈到幾隻帶幾隻！' },
    { id: 'tofu',     name: '臭豆腐', color: '#8a9a5b', freq: 262, shout: '臭豆腐！越臭越香！', rareShout: '臭豆腐～泡菜自己加到滿！' },
    { id: 'tanghulu', name: '糖葫蘆', color: '#d43d6e', freq: 523, shout: '糖葫蘆！冰糖的喔！', rareShout: '糖葫蘆～草莓的剩最後一串！' },
    { id: 'ring',     name: '套圈圈', color: '#3fb27f', freq: 370, shout: '套圈圈！套到就帶走！', rareShout: '套圈圈！最後一排大獎喔！' },
    { id: 'corn',     name: '烤玉米', color: '#e3b505', freq: 294, shout: '烤玉米！醬刷三層！', rareShout: '烤玉米～炭火現烤等一下喔！' }
  ];

  var SLOTS = [];
  for (var r = 0; r < 4; r++) {
    SLOTS.push({ x: 72,  y: 118 + r * 132 });
    SLOTS.push({ x: 408, y: 118 + r * 132 });
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffled(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function createGame(seed, mode) {
    var cfg = MODES[mode] || MODES.A;
    var rng = mulberry32((seed || 1) * 31 + (cfg.id === 'B' ? 7 : 3));
    var order = shuffled(STALL_DEFS, rng);
    var stalls = order.map(function (def, idx) {
      return {
        def: def, x: SLOTS[idx].x, y: SLOTS[idx].y,
        completeness: 0, patience: 100,
        patienceMul: 0.78 + rng() * 0.62,
        locked: false, closed: false, rare: false,
        rareTimer: 0, shoutTimer: rng() * 1.6, bubble: '', bubbleT: 0,
        closeAt: -1, closeWarned: false
      };
    });
    // B：4 攤依序打烊
    if (cfg.id === 'B') {
      var idxs = shuffled(stalls.map(function (_, i) { return i; }), rng);
      cfg.closeTimes.forEach(function (t, k) { stalls[idxs[k]].closeAt = t; });
    }
    // A：3 個噪音掩護窗口（種子微抖 ±1 秒，每日同題）
    var coverWindows = [];
    if (cfg.id === 'A') {
      [5, 13, 21].forEach(function (t) {
        var start = t + (rng() * 2 - 1);
        coverWindows.push({ start: start, end: start + 3.5, warned: false, started: false });
      });
    }
    return {
      seed: seed, mode: cfg.id, cfg: cfg, t: 0, timeLeft: cfg.time,
      px: W / 2, py: H - 140, stun: 0, dashT: 0,
      noise: 0, kicks: 0, meows: 0, meowCd: 0,
      stalls: stalls, activeIdx: -1, rng: rng,
      coverWindows: coverWindows, coverState: 'off', // off | warn | on
      combo: 0, maxCombo: 0, lastCollectT: -99, scoreBonus: 0,
      over: false, win: false, reason: '', events: []
    };
  }

  function collectedCount(s) {
    return s.stalls.filter(function (st) { return st.completeness >= s.cfg.collectAt; }).length;
  }
  function rareCount(s) {
    return s.stalls.filter(function (st) { return st.rare; }).length;
  }
  function score(s) {
    var sum = 0;
    s.stalls.forEach(function (st) {
      sum += Math.floor(st.completeness) * (st.rare ? 2 : 1);
    });
    var sc = sum + s.scoreBonus - s.kicks * KICK_PENALTY;
    if (s.win) sc += WIN_BONUS + Math.floor(s.timeLeft) * WIN_TIME_BONUS;
    return Math.max(0, sc);
  }
  function nearestStall(s) {
    var best = -1, bd = 1e9;
    s.stalls.forEach(function (st, i) {
      if (st.locked) return;
      var d = Math.hypot(st.x - s.px, st.y - s.py);
      if (d < bd) { bd = d; best = i; }
    });
    return { idx: best, dist: bd };
  }
  function coverNow(s) { return s.coverState === 'on'; }

  function step(s, input, dt) {
    if (s.over) return s;
    var cfg = s.cfg;
    s.events.length = 0;
    s.t += dt;
    s.timeLeft -= dt;
    if (s.meowCd > 0) s.meowCd -= dt;
    if (s.stun > 0) s.stun -= dt;
    if (s.dashT > 0) s.dashT -= dt;
    s.noise = Math.max(0, s.noise - 9 * dt);

    // A：掩護窗口狀態機（提前 1.2 秒預告，給玩家跑位）
    if (cfg.id === 'A') {
      var state = 'off';
      s.coverWindows.forEach(function (w) {
        if (s.t >= w.start && s.t < w.end) {
          state = 'on';
          if (!w.started) { w.started = true; s.events.push({ type: 'coverOn', idx: -1 }); }
        } else if (s.t >= w.start - 1.2 && s.t < w.start) {
          if (state !== 'on') state = 'warn';
          if (!w.warned) { w.warned = true; s.events.push({ type: 'coverWarn', idx: -1 }); }
        }
      });
      if (s.coverState === 'on' && state !== 'on') s.events.push({ type: 'coverOff', idx: -1 });
      s.coverState = state;
    }

    // B：打烊（提前 3 秒預告；已收到就不關，沒收到就鎖攤）
    if (cfg.id === 'B') {
      s.stalls.forEach(function (st, i) {
        if (st.closeAt < 0 || st.locked) return;
        if (!st.closeWarned && s.t >= st.closeAt - 3 && st.completeness < cfg.collectAt) {
          st.closeWarned = true;
          s.events.push({ type: 'closeWarn', idx: i });
        }
        if (s.t >= st.closeAt && st.completeness < cfg.collectAt) {
          st.locked = true; st.closed = true; st.rareTimer = 0;
          st.bubble = '打烊啦！明天再來！'; st.bubbleT = 2;
          s.events.push({ type: 'closed', idx: i });
        }
      });
    }

    // 移動（B 暴衝中加速）
    if (s.stun <= 0 && input) {
      var mx = input.mx || 0, my = input.my || 0;
      var len = Math.hypot(mx, my);
      if (len > 1) { mx /= len; my /= len; }
      var spd = cfg.speed * (s.dashT > 0 ? cfg.dashMul : 1);
      s.px = Math.max(26, Math.min(W - 26, s.px + mx * spd * dt));
      s.py = Math.max(64, Math.min(H - 26, s.py + my * spd * dt));
    }
    s.stalls.forEach(function (st) {
      var dx = s.px - st.x, dy = s.py - st.y;
      if (Math.abs(dx) < 60 && Math.abs(dy) < 54) {
        if (60 - Math.abs(dx) < 54 - Math.abs(dy)) s.px = st.x + (dx >= 0 ? 60 : -60);
        else s.py = st.y + (dy >= 0 ? 54 : -54);
      }
    });
    s.px = Math.max(36, Math.min(W - 36, s.px));
    s.py = Math.max(64, Math.min(H - 26, s.py));

    var near = nearestStall(s);
    s.activeIdx = (near.idx >= 0 && near.dist <= RECORD_RADIUS) ? near.idx : -1;

    // 喵：A=催稀有叫賣（掩護中免費）／B=暴衝加速（近攤會吵到人）
    if (input && input.meow && s.meowCd <= 0 && s.stun <= 0) {
      s.meowCd = cfg.meowCd; s.meows++;
      s.events.push({ type: 'meow', idx: s.activeIdx });
      if (cfg.id === 'B') {
        s.dashT = cfg.dashTime;
        s.events.push({ type: 'dash', idx: s.activeIdx });
        if (s.activeIdx >= 0) {
          s.noise = Math.min(100, s.noise + cfg.meowNoise);
          s.stalls[s.activeIdx].patience -= cfg.meowCost;
        }
      } else if (s.activeIdx >= 0) {
        var st0 = s.stalls[s.activeIdx];
        var free = coverNow(s);
        if (!free) {
          s.noise = Math.min(100, s.noise + cfg.meowNoise);
          st0.patience -= cfg.meowCost;
          s.stalls.forEach(function (o, i) {
            if (i !== s.activeIdx && !o.locked &&
                Math.hypot(o.x - st0.x, o.y - st0.y) < 150) o.patience -= 2.5;
          });
        }
        if (!st0.rare && st0.rareTimer <= 0) {
          st0.rareTimer = cfg.rareWindow;
          st0.bubble = st0.def.rareShout; st0.bubbleT = cfg.rareWindow;
          s.events.push({ type: 'rareStart', idx: s.activeIdx });
        } else {
          st0.bubble = '喵什麼啦！'; st0.bubbleT = 1.2;
        }
      } else {
        s.noise = Math.min(100, s.noise + 10);
      }
    }

    // 收音 + 耐心
    s.stalls.forEach(function (st, i) {
      if (st.bubbleT > 0) st.bubbleT -= dt;
      if (st.locked) return;
      if (i === s.activeIdx) {
        var rate = cfg.recordRate * (1 - st.completeness / 150);
        if (st.rareTimer > 0) rate *= 1.5;
        if (coverNow(s)) rate *= cfg.coverRecordMul;
        var before = st.completeness;
        st.completeness = Math.min(100, st.completeness + rate * dt);
        if (before < cfg.collectAt && st.completeness >= cfg.collectAt) {
          s.events.push({ type: 'collected', idx: i });
          if (cfg.id === 'B') {
            s.combo = (s.t - s.lastCollectT <= cfg.comboWindow) ? s.combo + 1 : 1;
            s.maxCombo = Math.max(s.maxCombo, s.combo);
            if (s.combo > 1) {
              s.scoreBonus += cfg.comboBonus * (s.combo - 1);
              s.events.push({ type: 'combo', idx: i, combo: s.combo });
            }
            s.lastCollectT = s.t;
          }
        }
        // B 稀有：貪到 95% 才有
        if (cfg.id === 'B' && !st.rare && st.completeness >= 95) {
          st.rare = true;
          s.events.push({ type: 'rareGot', idx: i });
        }
        var drain = (cfg.drainBase + st.completeness * st.completeness / cfg.drainCurve) *
                    st.patienceMul * (1 + s.noise / 45);
        if (coverNow(s)) drain *= cfg.coverDrainMul;
        st.patience -= drain * dt;
        st.shoutTimer -= dt;
        if (st.shoutTimer <= 0) {
          st.shoutTimer = 1.7;
          if (st.bubbleT <= 0) { st.bubble = st.def.shout; st.bubbleT = 1.3; }
          s.events.push({ type: 'shout', idx: i });
        }
        if (st.rareTimer > 0) {
          st.rareTimer -= dt;
          if (st.rareTimer <= 0 && !st.rare) {
            st.rare = true;
            s.events.push({ type: 'rareGot', idx: i });
          }
        }
      } else {
        st.patience = Math.min(100, st.patience + 5 * dt);
        if (st.rareTimer > 0) st.rareTimer = 0;   // 喵了就得待滿
      }
    });

    // 耐心見底 → 趕人鎖攤
    s.stalls.forEach(function (st, i) {
      if (!st.locked && st.patience <= 0) {
        st.locked = true; st.patience = 0; st.rareTimer = 0;
        st.completeness = Math.min(st.completeness, cfg.collectAt - 15); // 被趕走錄音帶受損，不算收到
        st.rare = false;
        st.bubble = '走開啦！吵死了！'; st.bubbleT = 2;
        s.kicks++;
        s.noise = Math.min(100, s.noise + 10);
        s.px = W / 2; s.stun = 0.8;
        s.events.push({ type: 'kick', idx: i });
      }
    });

    // 勝負
    var remaining = s.stalls.filter(function (st) {
      return !st.locked && st.completeness < cfg.collectAt;
    }).length;
    if (collectedCount(s) >= cfg.goalCollect && rareCount(s) >= cfg.goalRare) {
      s.over = true; s.win = true; s.reason = 'collect';
    } else if (s.kicks >= cfg.kickLimit) {
      s.over = true; s.win = false; s.reason = 'kicks';
    } else if (s.timeLeft <= 0) {
      // 不提早判死：就算目標已不可能，也打滿 30 秒拚分數/combo
      s.timeLeft = 0; s.over = true; s.win = false;
      s.reason = (collectedCount(s) + remaining < cfg.goalCollect) ? 'closed' : 'time';
    }
    if (s.over) s.events.push({ type: 'over', idx: -1 });
    return s;
  }

  return {
    W: W, H: H, MODES: MODES, RECORD_RADIUS: RECORD_RADIUS,
    STALL_DEFS: STALL_DEFS,
    createGame: createGame, step: step, score: score,
    collectedCount: collectedCount, rareCount: rareCount,
    nearestStall: nearestStall, coverNow: coverNow
  };
});
