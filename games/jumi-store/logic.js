/* 焗米便利商店 — pure game logic, shared by the browser UI and the bot sim.
   No DOM here. Deterministic given an rng. Bug = property test (see sim.mjs). */
(function (root) {
  'use strict';

  var PRODUCTS = [
    { id: 'can',     icon: '🥫', name: '罐頭', price: 45 },
    { id: 'onigiri', icon: '🍙', name: '飯糰', price: 35 },
    { id: 'milk',    icon: '🥛', name: '牛奶', price: 30 },
    { id: 'pudding', icon: '🍮', name: '布丁', price: 40 },
    { id: 'banana',  icon: '🍌', name: '香蕉', price: 25 },
    { id: 'fish',    icon: '🐟', name: '魚乾', price: 50 },
    { id: 'bread',   icon: '🍞', name: '麵包', price: 32 },
    { id: 'juice',   icon: '🧃', name: '果汁', price: 28 }
  ];
  var PRICE = {};
  PRODUCTS.forEach(function (p) { PRICE[p.id] = p.price; });

  var GAME_SECONDS = 60;
  var WRONG_PENALTY = 40;      // 給錯扣分
  var TIMEOUT_PENALTY = 25;    // 超時走人扣分
  var CHECKOUT_SECONDS = 0.6;  // 正常結帳處理時間
  var SLEEPY_CHECKOUT_SECONDS = 3.2; // 焗米睡收銀機上
  var SCANNER_SECONDS = 4;     // 坐掃描器最久卡多久
  var OUT_SECONDS = 6;         // 撥下貨架缺貨多久
  var BEG_SECONDS = 8;         // 討罐頭吵多久
  var EVENT_MIN_GAP = 8, EVENT_MAX_GAP = 13;

  function comboMult(combo) { return 1 + Math.min(combo, 10) * 0.15; } // x1 .. x4

  function createGame(rng) {
    rng = rng || Math.random;
    var s = {
      t: 0, timeLeft: GAME_SECONDS, over: false,
      score: 0, served: 0, lost: 0, wrong: 0,
      combo: 0, bestCombo: 0, funny: 0,
      queue: [], tray: [], nextCustId: 1,
      event: null,            // {type, endsAt, item?}
      nextEventIn: 6 + rng() * 4,
      outUntil: {},           // productId -> t when back in stock
      boost: false,           // 給了罐頭：下次正確結帳 x2
      checkoutLeft: 0,        // >0 while register is processing
      lastResult: null,       // {kind:'ok'|'wrong'|'timeout', gain, custId}
      eventsSeen: {}
    };

    function orderSize() {
      var r = rng(), late = s.t > 30;
      if (late) return r < 0.15 ? 1 : r < 0.55 ? 2 : 3;
      return r < 0.35 ? 1 : r < 0.8 ? 2 : 3;
    }
    function spawn() {
      var n = orderSize(), order = [];
      for (var i = 0; i < n; i++) order.push(PRODUCTS[(rng() * PRODUCTS.length) | 0].id);
      var patience = 15 - Math.min(4, s.t / 15) + rng() * 3; // 15~18s -> 11~14s
      s.queue.push({
        id: s.nextCustId++, order: order,
        patience: patience, maxPatience: patience,
        face: (rng() * 8) | 0
      });
    }
    while (s.queue.length < 3) spawn();

    function front() { return s.queue[0] || null; }
    function penalize(n) { s.score = Math.max(0, s.score - n); }

    function customerLeaves(kind) {
      var c = s.queue.shift();
      s.lost++; s.combo = 0; s.tray = [];
      penalize(kind === 'wrong' ? WRONG_PENALTY : TIMEOUT_PENALTY);
      if (kind === 'wrong') s.wrong++;
      s.lastResult = { kind: kind, gain: 0, custId: c ? c.id : 0, at: s.t };
      spawn();
    }

    function resolveCheckout() {
      var c = front(); if (!c) { s.tray = []; return; }
      var want = c.order.slice().sort().join(',');
      var got = s.tray.slice().sort().join(',');
      if (want === got) {
        var base = c.order.reduce(function (a, id) { return a + PRICE[id]; }, 0);
        var tip = Math.round(base * 0.6 * Math.max(0, c.patience / c.maxPatience));
        var gain = Math.round((base + tip) * comboMult(s.combo) * (s.boost ? 2 : 1));
        s.score += gain; s.served++; s.combo++;
        s.bestCombo = Math.max(s.bestCombo, s.combo);
        s.boost = false; s.tray = [];
        s.lastResult = { kind: 'ok', gain: gain, custId: c.id, at: s.t };
        s.queue.shift(); spawn();
      } else {
        customerLeaves('wrong');
      }
    }

    function triggerEvent(forceType) {
      var types = ['scanner', 'knock', 'beg', 'sleep', 'rub'];
      var type = forceType || types[(rng() * types.length) | 0];
      s.eventsSeen[type] = (s.eventsSeen[type] || 0) + 1;
      if (type === 'scanner') s.event = { type: type, endsAt: s.t + SCANNER_SECONDS, beepAt: s.t };
      else if (type === 'knock') {
        var id = PRODUCTS[(rng() * PRODUCTS.length) | 0].id;
        s.outUntil[id] = s.t + OUT_SECONDS;
        s.event = { type: type, endsAt: s.t + 2.5, item: id };
      } else if (type === 'beg') s.event = { type: type, endsAt: s.t + BEG_SECONDS };
      else if (type === 'sleep') s.event = { type: type, endsAt: s.t + 999 }; // until tapped / checkout done
      else if (type === 'rub') {
        var c = front();
        if (c) c.patience = Math.min(c.maxPatience, c.patience + c.maxPatience * 0.55);
        s.event = { type: type, endsAt: s.t + 2.5 };
      }
      return s.event;
    }

    var api = {
      state: s,
      front: front,
      isOut: function (id) { return (s.outUntil[id] || 0) > s.t; },
      outLeft: function (id) { return Math.max(0, (s.outUntil[id] || 0) - s.t); },
      checkoutBlocked: function () {
        return s.over || s.checkoutLeft > 0 || !front() ||
          (s.event && s.event.type === 'scanner');
      },
      addItem: function (id) {
        if (s.over || s.checkoutLeft > 0 || s.tray.length >= 6) return false;
        if (api.isOut(id)) return false;
        s.tray.push(id); return true;
      },
      removeTray: function (i) {
        if (s.checkoutLeft > 0 || i < 0 || i >= s.tray.length) return false;
        s.tray.splice(i, 1); return true;
      },
      clearTray: function () { if (s.checkoutLeft <= 0) s.tray = []; },
      checkout: function () {
        if (api.checkoutBlocked() || s.tray.length === 0) return false;
        s.checkoutLeft = (s.event && s.event.type === 'sleep')
          ? SLEEPY_CHECKOUT_SECONDS : CHECKOUT_SECONDS;
        return true;
      },
      tapJumi: function () {
        if (!s.event) return null;
        if (s.event.type === 'scanner') { s.event = null; return 'scanner-off'; }
        if (s.event.type === 'sleep') {
          s.event = null;
          if (s.checkoutLeft > CHECKOUT_SECONDS) s.checkoutLeft = CHECKOUT_SECONDS;
          return 'woke';
        }
        return null;
      },
      giveCan: function () {
        if (!s.event || s.event.type !== 'beg') return false;
        s.event = null; s.boost = true; return true;
      },
      forceEvent: function (type) { return triggerEvent(type); },
      tick: function (dt) {
        if (s.over) return;
        s.t += dt; s.timeLeft = Math.max(0, GAME_SECONDS - s.t);
        if (s.timeLeft <= 0) { s.over = true; return; }

        // register processing
        if (s.checkoutLeft > 0) {
          s.checkoutLeft -= dt;
          if (s.checkoutLeft <= 0) { s.checkoutLeft = 0; resolveCheckout(); }
        }

        // events
        if (s.event) {
          if (s.event.type === 'scanner' && s.t >= s.event.beepAt) {
            s.event.beepAt = s.t + 0.5; s.funny++; s.score += 5; // 嗶自己也賺搞笑分
          }
          if (s.t >= s.event.endsAt) s.event = null;
        } else {
          s.nextEventIn -= dt;
          if (s.nextEventIn <= 0) {
            triggerEvent();
            s.nextEventIn = EVENT_MIN_GAP + rng() * (EVENT_MAX_GAP - EVENT_MIN_GAP);
          }
        }

        // patience: front drains full (faster while begging), queue drains slow
        var begging = s.event && s.event.type === 'beg';
        for (var i = s.queue.length - 1; i >= 0; i--) {
          var c = s.queue[i];
          c.patience -= dt * (i === 0 ? (begging ? 1.7 : 1) : 0.3);
          if (c.patience <= 0) {
            if (i === 0) customerLeaves('timeout');
            else {
              s.queue.splice(i, 1); s.lost++; penalize(10); spawn();
              s.lastResult = { kind: 'timeout', gain: 0, custId: c.id, at: s.t };
            }
          }
        }
      }
    };
    return api;
  }

  function titleFor(score, served) {
    if (score >= 3800) return '🏆 傳說店長（焗米親自頒獎）';
    if (score >= 2600) return '👑 罐頭富翁';
    if (score >= 1700) return '⭐ 王牌店員';
    if (score >= 1000) return '😺 焗米認可的員工';
    if (score >= 500) return '🙂 普通店員';
    if (served >= 3) return '😅 被焗米盯著的店員';
    return '🙀 店被焗米接管了';
  }

  var api = {
    PRODUCTS: PRODUCTS, PRICE: PRICE, GAME_SECONDS: GAME_SECONDS,
    comboMult: comboMult, createGame: createGame, titleFor: titleFor
  };
  root.JumiStore = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
