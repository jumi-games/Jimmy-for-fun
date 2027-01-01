/* 焗米共用核心 jumi-core.js v1.0.0 — 分享 / UTM / 結算 / 儲存，零依賴。
 *
 * 為什麼有它：94 頁裡 localStorage 出現 68 頁、clipboard 13 頁、utm 硬編 8 頁，
 * 每款各寫一份，隱私模式一 throw 就整段死掉。之後新遊戲一律用這支，不要再複製。
 * 索引與全部共用庫用法見 assets/README.md。
 *
 * 載入（放在遊戲主 script 之前；mobile.js / leaderboard.js 之前更好）：
 *   <script src="../../assets/jumi-core.js"></script>
 *
 * API：
 *   JumiCore.version                       // '1.0.0'
 *   JumiCore.slug()                        // 由路徑推頁面 slug（games/<id> → <id>）
 *   JumiCore.today()                       // 台北日期 'YYYY-MM-DD'
 *   JumiCore.clamp(v, lo, hi) / .fmt(n)    // 夾值 / 千分位
 *
 *   // 儲存：全部 try/catch，隱私模式/配額滿只回 fallback/false，永不 throw
 *   JumiCore.store.get(key, fallback)      // 字串
 *   JumiCore.store.set(key, value)         // → bool
 *   JumiCore.store.num(key, fallback)      // 數字（NaN 安全）
 *   JumiCore.store.getJSON(key, fallback)  // 物件
 *   JumiCore.store.setJSON(key, obj)       // → bool
 *   JumiCore.store.remove(key)
 *   JumiCore.store.best(key, score)        // → {best, prev, isNew}；不傳 score 只讀
 *
 *   // UTM：capture() 把網址 utm_* 存進 session（與 mobile.js 同 key，/api/play 量得到）
 *   JumiCore.utm.capture()                 // → {source, medium, campaign}
 *   JumiCore.utm.get()                     // 讀已存的來源
 *   JumiCore.utm.url(medium, campaign)     // 分享連結：canonical + utm_source=share
 *
 *   // 分享：navigator.share → clipboard → textarea 三段降級，永遠 resolve
 *   JumiCore.copy(text)                    // → Promise<bool>
 *   JumiCore.share({text, title, medium, campaign, url, via, score, card})
 *                                          // 預設帶戰書圖卡（share-card.js 自動載入，
 *                                          // 點名句+羞辱印章）；card:false 純文字，
 *                                          // via:'copy' 永遠純文字（挑戰書複製用）
 *                                          // → Promise<'shared'|'copied'|'cancelled'|'failed'>
 *                                          // via:'copy' 跳過 share sheet 直接複製（複製鈕用，
 *                                          // 事件仍由本支送，頁面不要自己呼叫 shareClicked）
 *                                          // 成功/複製才送 share_clicked（本支是唯一送出者，
 *                                          // mobile.js JumiShare 走 core 時不再重送）；
 *                                          // 使用者自己取消回 'cancelled'，不送事件、不灌水
 *   JumiCore.wireShare(elOrSelector, optsOrFn, copiedText)
 *                                          // 綁按鈕：點了分享，複製成功暫時換字
 *
 *   // 結算：一局結束呼叫一次 — 存最高分 + 回報完成（JumiPlay.complete，mobile.js 去重）
 *   var r = JumiCore.settle({game:'catch', score:1234, bestKey:'jumi-catch-best'});
 *   r.best; r.isNew;                       // 最高分 / 是否破紀錄
 *   r.share({text:'...'})                  // 帶 UTM 的結算分享（medium=result）
 *
 * 相容：若頁面沒載 mobile.js，本支會補上 window.JumiShare（同介面），
 * leaderboard.js 的分享戰績鈕照樣能用；mobile.js 載入時會改用本支實作，不重複。
 */
(function (global) {
  'use strict';
  if (global.JumiCore) return;

  /* ---------- 小工具 ---------- */
  function slug() {
    var m = location.pathname.match(/\/games\/([a-z0-9-]+)\//);
    if (m) return m[1];
    var p = location.pathname.replace(/\/index\.html$/, '/').replace(/^\/|\/$/g, '');
    return p ? p.replace(/\//g, '-') : 'home';
  }
  function today() { /* 台北時間日期，與 daily/street 既有算法一致 */
    return new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
  }
  function clamp(v, lo, hi) { v = +v; if (!isFinite(v)) v = lo; return Math.max(lo, Math.min(hi, v)); }
  function fmt(n) {
    n = +n; if (!isFinite(n)) return '0';
    try { return n.toLocaleString('zh-TW'); } catch (e) { return String(Math.round(n)); }
  }

  /* ---------- 儲存 ---------- */
  function ls() { try { return global.localStorage; } catch (e) { return null; } }
  var store = {
    get: function (key, fallback) {
      try { var v = ls() && ls().getItem(key); return v == null ? (fallback == null ? null : fallback) : v; }
      catch (e) { return fallback == null ? null : fallback; }
    },
    set: function (key, value) {
      try { if (!ls()) return false; ls().setItem(key, String(value)); return true; }
      catch (e) { return false; }
    },
    num: function (key, fallback) {
      var n = parseFloat(store.get(key, ''));
      return isFinite(n) ? n : (fallback || 0);
    },
    getJSON: function (key, fallback) {
      try { var v = store.get(key, null); return v == null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    setJSON: function (key, obj) {
      try { return store.set(key, JSON.stringify(obj)); } catch (e) { return false; }
    },
    remove: function (key) { try { if (ls()) ls().removeItem(key); } catch (e) {} },
    best: function (key, score) {
      var prev = store.num(key, 0);
      if (score == null || !isFinite(+score)) return { best: prev, prev: prev, isNew: false };
      score = +score;
      var isNew = score > prev;
      if (isNew) store.set(key, score);
      return { best: Math.max(prev, score), prev: prev, isNew: isNew };
    }
  };

  /* ---------- UTM ---------- */
  var UTM_KEYS = { source: 'utm_source', medium: 'utm_medium', campaign: 'utm_campaign' };
  function sessGet(k) { try { return global.sessionStorage.getItem('jumi-' + k) || ''; } catch (e) { return ''; } }
  function sessSet(k, v) { try { global.sessionStorage.setItem('jumi-' + k, String(v).slice(0, 60)); } catch (e) {} }
  var utm = {
    capture: function () {
      var q;
      try { q = new URLSearchParams(location.search); } catch (e) { return utm.get(); }
      Object.keys(UTM_KEYS).forEach(function (k) {
        var v = q.get(UTM_KEYS[k]);
        if (v) sessSet(UTM_KEYS[k], v);
      });
      return utm.get();
    },
    get: function () {
      return { source: sessGet('utm_source'), medium: sessGet('utm_medium'), campaign: sessGet('utm_campaign') };
    },
    url: function (medium, campaign) {
      var canon = document.querySelector && document.querySelector('link[rel="canonical"]');
      var base = (canon && canon.href) || (location.origin + location.pathname);
      var u;
      try { u = new URL(base); } catch (e) { u = new URL(location.href); }
      u.search = ''; u.hash = '';
      u.searchParams.set('utm_source', 'share');
      u.searchParams.set('utm_medium', medium || 'page');
      u.searchParams.set('utm_campaign', campaign || slug());
      return u.toString();
    }
  };

  /* ---------- 分享 ---------- */
  function copy(text) {
    if (global.navigator && navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; })
        .catch(function () { return copyFallback(text); });
    }
    return Promise.resolve(copyFallback(text));
  }
  function copyFallback(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand('copy'); ta.remove(); return !!ok;
    } catch (e) { return false; }
  }
  /* share_clicked 唯一送出點（2026-12-17 分享漏斗 P0）：直呼 JumiCore.share 的
     遊戲以前事件永遠不送（只有 mobile.js 包裝層會送）。改成 core 自己送，
     mobile.js 走 core 時拿掉它的 trackShare 去重；沒載 core 的頁面才由
     mobile.js 備援路徑送。兩條路互斥，一次分享恰送一次。
     前提：JumiPlay 由 mobile.js 提供（全站載 core 的頁面都有載 mobile.js）；
     沒載 mobile.js 時無 JumiPlay，事件送不出，但分享本身照常。 */
  function trackShare(opts, result) {
    if ((result === 'shared' || result === 'copied') &&
        global.JumiPlay && global.JumiPlay.shareClicked) {
      try { global.JumiPlay.shareClicked(opts.medium || 'page', opts.campaign || slug()); } catch (e) {}
    }
    return result;
  }
  /* 戰書圖卡引擎懶載入：core 同目錄 share-card.js，載好前分享走純文字不擋路 */
  var cardReady = null;
  function loadCard() {
    if (global.JumiCard) return Promise.resolve(global.JumiCard);
    if (cardReady) return cardReady;
    cardReady = new Promise(function (resolve) {
      try {
        var me = document.querySelector && document.querySelector('script[src*="jumi-core.js"]');
        var src = me ? me.src.replace(/jumi-core\.js.*$/, 'share-card.js') : '/assets/share-card.js';
        var el = document.createElement('script');
        el.src = src; el.async = true;
        el.onload = function () { resolve(global.JumiCard || null); };
        el.onerror = function () { resolve(null); };
        (document.head || document.body).appendChild(el);
        setTimeout(function () { resolve(global.JumiCard || null); }, 1500);
      } catch (e) { resolve(null); }
    });
    return cardReady;
  }
  loadCard(); /* 進頁就載，結算按分享時圖卡引擎+貓圖都已就緒 */
  function share(opts) {
    opts = opts || {};
    var url = opts.url || utm.url(opts.medium, opts.campaign);
    var text = opts.text || document.title;
    /* 文案已內嵌同一條 url 就不再 append，防雙連結（one-tap-truck 曾中招） */
    var copyText = text.indexOf(url) >= 0 ? text : text + ' ' + url;
    if (opts.via !== 'copy' && global.navigator && navigator.share) {
      /* 戰書圖卡優先（2026-12-20）：長文（挑戰書）與 card:false 不帶圖；
         圖卡不支援/失敗退回純文字，取消不送事件的規則不變 */
      var wantCard = opts.card !== false && text.length <= 180 &&
        navigator.canShare && global.JumiCard;
      var cardOpts = { text: text, title: opts.title, score: opts.score,
            campaign: opts.campaign || slug(), url: url };
      if (opts.card && typeof opts.card === 'object')
        ['lines','stamp','kicker','dare','game','quote'].forEach(function (k) {
          if (opts.card[k] != null) cardOpts[k] = opts.card[k]; });
      /* 預渲染圖卡（2027-01-01）：呼叫端結算時先畫好 File 傳 opts.cardFile，
         點擊當下 JumiCard.share 同步 tick 內呼叫 navigator.share，不吃
         user activation。cardFile 明確傳 null＝預渲染未就緒/失敗：不假裝
         帶圖、也不等現畫（activation 優先），同步退純文字 share，同一局
         連結照樣在 text+url 裡。不傳 cardFile 的舊呼叫行為完全不變。 */
      if (opts.cardFile) cardOpts.file = opts.cardFile;
      var plainShare = function () {
        try {
          return navigator.share({ title: opts.title || document.title, text: text, url: url })
          .then(function () { return trackShare(opts, 'shared'); })
          .catch(function (e) {
            if (e && e.name === 'AbortError') return 'cancelled'; /* 自己取消：不送事件 */
            return copy(copyText).then(function (ok) {
              return trackShare(opts, ok ? 'copied' : 'failed');
            });
          });
        } catch (e) {
          return copy(copyText).then(function (ok) {
            return trackShare(opts, ok ? 'copied' : 'failed');
          });
        }
      };
      if (Object.prototype.hasOwnProperty.call(opts, 'cardFile') &&
          (!wantCard || !opts.cardFile ||
           (navigator.canShare && !navigator.canShare({ files: [opts.cardFile] })))) {
        return plainShare(); /* 同步呼叫，不經 Promise 鏈 */
      }
      var cardAttempt = wantCard
        ? global.JumiCard.share(cardOpts)
        : Promise.resolve('unsupported');
      return cardAttempt.then(function (r) {
        if (r === 'shared') return trackShare(opts, 'shared');
        if (r === 'cancelled') return 'cancelled';
        return plainShare();
      });
    }
    return copy(copyText).then(function (ok) {
      return trackShare(opts, ok ? 'copied' : 'failed');
    });
  }
  function wireShare(el, optsOrFn, copiedText) {
    if (typeof el === 'string') el = document.querySelector(el);
    if (!el || el.__jumiCoreShare) return false;
    el.__jumiCoreShare = 1;
    var orig = el.textContent;
    el.addEventListener('click', function () {
      var opts = (typeof optsOrFn === 'function') ? optsOrFn() : (optsOrFn || {});
      share(opts).then(function (r) {
        if (r === 'copied') {
          el.textContent = copiedText || '已複製連結 ✓';
          setTimeout(function () { el.textContent = orig; }, 1800);
        }
      });
    });
    return true;
  }

  /* ---------- 結算 ---------- */
  function settle(opts) {
    opts = opts || {};
    var score = isFinite(+opts.score) ? +opts.score : 0;
    var game = opts.game || slug();
    var b = opts.bestKey ? store.best(opts.bestKey, score)
                         : { best: score, prev: score, isNew: false };
    if (opts.complete !== false) {
      try { if (global.JumiPlay && global.JumiPlay.complete) global.JumiPlay.complete(); } catch (e) {}
    }
    return {
      game: game, score: score, best: b.best, prevBest: b.prev, isNew: b.isNew,
      share: function (extra) {
        extra = extra || {};
        var name = (document.title || '焗米小遊戲').split(/[｜|]/)[0].trim();
        return share({
          text: extra.text || ('我在《' + name + '》' + fmt(score) + ' 分。你呢？打不到就請罐頭。'),
          score: score, card: extra.card,
          title: extra.title, medium: extra.medium || 'result', campaign: extra.campaign || game,
          url: extra.url
        });
      }
    };
  }

  global.JumiCore = {
    version: '1.0.0', slug: slug, today: today, clamp: clamp, fmt: fmt,
    store: store, utm: utm, copy: copy, share: share, wireShare: wireShare, settle: settle
  };
  /* 舊介面相容：沒載 mobile.js 時補 JumiShare，leaderboard 分享鈕不斷線 */
  if (!global.JumiShare) {
    global.JumiShare = {
      share: function (o) { return share(o || {}); },
      url: function (medium, campaign) { return utm.url(medium, campaign); },
      slug: slug
    };
  }
  utm.capture(); /* 進站就記來源，之後同 session 進遊戲 /api/play 量得到 */
})(window);
