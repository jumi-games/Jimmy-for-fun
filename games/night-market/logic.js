/* 《夜市收音戰》灰盒 — 純邏輯層（瀏覽器與 Node sim 共用同一份，數字不造假）
 * 核心決策：「多收一點」vs「被趕走」賭不賭。
 * 防站著不動：完整度遞減 + 耐心隨停留與完整度加速下降 + 噪音放大耐心消耗，
 * 逼玩家移動、輪換攤位、決定何時喵催稀有叫賣、何時撤退。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NMLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var W = 480, H = 640;                 // 邏輯世界（直式，手機優先）
  var TIME_LIMIT = 90;
  var COLLECT_AT = 77;                  // 完整度 >= 60 算收到該種叫賣
  var RARE_NEED = 3;
  var KICK_LIMIT = 3;
  var RECORD_RADIUS = 98;
  var PLAYER_SPEED = 235;
  var MEOW_CD = 1.2;
  var RARE_WINDOW = 2.5;                // 喵催後招牌叫賣持續秒數，待滿才算錄到稀有
  var MEOW_PATIENCE_COST = 14;          // 被催攤販耐心直接扣
  var MEOW_NOISE = 18;
  var NOISE_DECAY = 7;                  // /s
  var KICK_PENALTY = 150;
  var WIN_BONUS = 500, WIN_TIME_BONUS = 5; // /剩餘秒（防「故意不贏刷分」支配策略）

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

  // 攤位槽位：左右兩排，走道在中間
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

  function createGame(seed) {
    var rng = mulberry32(seed || 1);
    var order = STALL_DEFS.slice();
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    var stalls = order.map(function (def, idx) {
      return {
        def: def, x: SLOTS[idx].x, y: SLOTS[idx].y,
        completeness: 0, patience: 100,
        patienceMul: 0.82 + rng() * 0.45,   // 每日同題：攤販脾氣各異
        locked: false, rare: false,
        rareTimer: 0, shoutTimer: rng() * 1.6, bubble: '', bubbleT: 0
      };
    });
    return {
      seed: seed, t: 0, timeLeft: TIME_LIMIT,
      px: W / 2, py: H - 56, stun: 0,
      noise: 0, kicks: 0, meows: 0, meowCd: 0,
      stalls: stalls, activeIdx: -1,
      rng: rng, nextCrowd: 9 + rng() * 6, crowdRow: -1, crowdT: 0,
      over: false, win: false, reason: '',
      events: []   // 給渲染/音效層消費：{type, idx}
    };
  }

  function collectedCount(s) {
    return s.stalls.filter(function (st) { return st.completeness >= COLLECT_AT; }).length;
  }
  function rareCount(s) {
    return s.stalls.filter(function (st) { return st.rare; }).length;
  }
  function score(s) {
    var sum = 0;
    s.stalls.forEach(function (st) {
      sum += Math.floor(st.completeness) * (st.rare ? 2 : 1);
    });
    var sc = sum - s.kicks * KICK_PENALTY;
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

  function step(s, input, dt) {
    if (s.over) return s;
    s.events.length = 0;
    s.t += dt;
    s.timeLeft -= dt;
    if (s.meowCd > 0) s.meowCd -= dt;
    if (s.stun > 0) s.stun -= dt;
    s.noise = Math.max(0, s.noise - NOISE_DECAY * dt);

    // 移動
    if (s.stun <= 0 && input) {
      var mx = input.mx || 0, my = input.my || 0;
      var len = Math.hypot(mx, my);
      if (len > 1) { mx /= len; my /= len; }
      s.px = Math.max(26, Math.min(W - 26, s.px + mx * PLAYER_SPEED * dt));
      s.py = Math.max(64, Math.min(H - 26, s.py + my * PLAYER_SPEED * dt));
    }

    // 攤位碰撞：不能走進攤子裡，只能站在攤前收音
    s.stalls.forEach(function (st) {
      var dx = s.px - st.x, dy = s.py - st.y;
      if (Math.abs(dx) < 60 && Math.abs(dy) < 54) {
        if (60 - Math.abs(dx) < 54 - Math.abs(dy)) s.px = st.x + (dx >= 0 ? 60 : -60);
        else s.py = st.y + (dy >= 0 ? 54 : -54);
      }
    });

    // 目前收音攤（半徑內最近、未鎖）
    var near = nearestStall(s);
    s.activeIdx = (near.idx >= 0 && near.dist <= RECORD_RADIUS) ? near.idx : -1;

    // 喵：催稀有叫賣，代價是噪音 + 該攤耐心
    if (input && input.meow && s.meowCd <= 0 && s.stun <= 0) {
      s.meowCd = MEOW_CD; s.meows++;
      s.events.push({ type: 'meow', idx: s.activeIdx });
      if (s.activeIdx >= 0) {
        var st0 = s.stalls[s.activeIdx];
        s.noise = Math.min(100, s.noise + MEOW_NOISE);
        st0.patience -= MEOW_PATIENCE_COST;
        if (!st0.rare && st0.rareTimer <= 0) {
          st0.rareTimer = RARE_WINDOW;
          st0.bubble = st0.def.rareShout; st0.bubbleT = RARE_WINDOW;
          s.events.push({ type: 'rareStart', idx: s.activeIdx });
        } else {
          st0.bubble = '喵什麼啦！'; st0.bubbleT = 1.2;
        }
        // 鄰攤也煩
        s.stalls.forEach(function (o, i) {
          if (i !== s.activeIdx && !o.locked &&
              Math.hypot(o.x - st0.x, o.y - st0.y) < 150) o.patience -= 2.5;
        });
      } else {
        s.noise = Math.min(100, s.noise + 10);
      }
    }

    // 人潮事件：隨機一排攤位被人群擠，收音變差、耐心掉更快，逼改路線
    if (s.crowdT > 0) { s.crowdT -= dt; if (s.crowdT <= 0) s.crowdRow = -1; }
    else if (s.t >= s.nextCrowd) {
      s.crowdRow = Math.floor(s.rng() * 4); s.crowdT = 3.5;
      s.nextCrowd = s.t + 10 + s.rng() * 7;
      s.events.push({ type: 'crowd', idx: s.crowdRow });
    }

    // 收音 + 耐心
    s.stalls.forEach(function (st, i) {
      if (st.bubbleT > 0) st.bubbleT -= dt;
      if (st.locked) return;
      if (i === s.activeIdx) {
        // 完整度遞減：越接近滿，收得越慢（防站著等滿）
        var inCrowd = s.crowdRow >= 0 && Math.floor(i / 2) === s.crowdRow;
        var rate = 17 * (1 - st.completeness / 135);
        if (st.rareTimer > 0) rate *= 1.5;
        if (inCrowd) rate *= 0.55;
        var before = st.completeness;
        st.completeness = Math.min(100, st.completeness + rate * dt);
        if (before < COLLECT_AT && st.completeness >= COLLECT_AT) {
          s.events.push({ type: 'collected', idx: i });
        }
        // 耐心：停留越久、完整度越高、噪音越大，掉越快
        var drain = (4.5 + st.completeness * st.completeness / 450) * st.patienceMul * (1 + s.noise / 50) * (inCrowd ? 1.7 : 1);
        st.patience -= drain * dt;
        // 一般叫賣節奏（泡泡 + 程序音）
        st.shoutTimer -= dt;
        if (st.shoutTimer <= 0) {
          st.shoutTimer = 1.7;
          if (st.bubbleT <= 0) { st.bubble = st.def.shout; st.bubbleT = 1.3; }
          s.events.push({ type: 'shout', idx: i });
        }
        // 稀有窗待滿 = 錄到稀有
        if (st.rareTimer > 0) {
          st.rareTimer -= dt;
          if (st.rareTimer <= 0 && !st.rare) {
            st.rare = true;
            s.events.push({ type: 'rareGot', idx: i });
          }
        }
      } else {
        // 離開後耐心慢慢回、稀有窗作廢（喵了就得待滿，風險自付）
        st.patience = Math.min(100, st.patience + 4.5 * dt);
        if (st.rareTimer > 0) st.rareTimer = 0;
      }
    });

    // 耐心見底 → 趕人鎖攤
    s.stalls.forEach(function (st, i) {
      if (!st.locked && st.patience <= 0) {
        st.locked = true; st.patience = 0; st.rareTimer = 0;
        st.bubble = '走開啦！吵死了！'; st.bubbleT = 2;
        s.kicks++;
        s.noise = Math.min(100, s.noise + 10);
        s.px = W / 2; s.stun = 0.8;   // 被趕回走道中間
        s.events.push({ type: 'kick', idx: i });
      }
    });

    // 勝負
    if (collectedCount(s) >= 8 && rareCount(s) >= RARE_NEED) {
      s.over = true; s.win = true; s.reason = 'collect';
    } else if (s.kicks >= KICK_LIMIT) {
      s.over = true; s.win = false; s.reason = 'kicks';
    } else if (s.timeLeft <= 0) {
      s.timeLeft = 0; s.over = true; s.win = false; s.reason = 'time';
    }
    if (s.over) s.events.push({ type: 'over', idx: -1 });
    return s;
  }

  return {
    W: W, H: H, TIME_LIMIT: TIME_LIMIT, COLLECT_AT: COLLECT_AT,
    RARE_NEED: RARE_NEED, KICK_LIMIT: KICK_LIMIT, RECORD_RADIUS: RECORD_RADIUS,
    STALL_DEFS: STALL_DEFS,
    createGame: createGame, step: step, score: score,
    collectedCount: collectedCount, rareCount: rareCount, nearestStall: nearestStall
  };
});
