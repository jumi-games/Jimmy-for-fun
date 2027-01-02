/* 焗米遊戲公司共用全球排行榜元件（自包含，零依賴）
 *
 * 用法（各遊戲結算畫面只需兩行，放在 </body> 前）：
 *   <script src="../../assets/leaderboard.js"></script>
 *   <script>JumiBoard.init({ game: 'catch', scoreEl: '#score' });</script>
 *
 * 選項：
 *   game     必填，排行榜 game id（須在 functions/_lib/validate.js 白名單內，
 *            每日挑戰用 'daily-YYYY-MM-DD'）
 *   mount    結算畫面容器 selector，預設 '#end-screen'
 *            （dance3d 用 '#endOverlay'、run3d 用 '#overScreen'）
 *   scoreEl  結算分數元素 selector（純數字文字），如 '#final-score' / '#score'
 *   score    或傳函數 () => number，優先於 scoreEl
 *   before   插入位置 selector（在該元素之前），預設自動找 mount 內的
 *            restart/again 按鈕，找不到就 append 到 mount
 *   after    插入位置 selector（在該元素之後，優先於 before）；結算卡
 *            有自己的主分享鈕時把排行榜放到最後用這個
 *   noShare  true 時不顯示排行榜自帶的「傳戰書」分享鈕（上傳/榜單照常）；
 *            結算卡已有同一局挑戰分享鈕的遊戲用這個，避免泛連結分享
 *            鈕劫走挑戰閉環。預設 false，其他遊戲行為不變
 *   listOnly true 時只顯示 top10 清單、不顯示上傳區（每日挑戰開始畫面用），
 *            載入後立即抓榜
 *   allowNegative true 時負分照實顯示/上傳，不 clamp 成 0（一句話停針
 *            充電紅區倒扣、整局可負分，結算主分 -280 排行榜寫 0 是說謊；
 *            2027-01-02）。預設 false，其他遊戲分數下限 0 的行為不變；
 *            後端只放行有理論下限的遊戲（validate.js FLOORS）
 *
 * 行為：
 *   - 監看 mount 顯示/隱藏（MutationObserver）：結算畫面一出現就快照當局分數、
 *     重置上傳狀態（一局只能上傳一次）、帶入共用暱稱、載入 top10。
 *   - 暱稱共用 localStorage 'jumi-nick'，跟已接榜的 hook/peace/cocoa 同一把。
 *   - API 失敗一律優雅降級：顯示中文訊息，不擋遊戲、不丟例外。
 *   - 所有榜單文字用 textContent 渲染，暱稱不會變成 HTML。
 */
(function () {
  'use strict';
  if (window.JumiBoard) return;
  var EN = new URLSearchParams(location.search).get('lang') === 'en';
  function L(zh, en) { return EN ? en : zh; }

  var CSS = [
    '.jumi-board{flex:none;box-sizing:border-box;width:min(92vw,340px);max-height:42vh;overflow-y:auto;',
    'margin:10px auto;padding:10px 12px;border-radius:14px;text-align:center;',
    'background:rgba(255,255,255,.92);color:#3a2a1a;border:2px solid #ffb347;',
    'font-family:inherit;font-size:15px;line-height:1.5;box-shadow:0 4px 14px rgba(0,0,0,.18)}',
    '.jumi-board *{box-sizing:border-box}',
    '.jumi-board-title{font-weight:900;font-size:17px;margin:0 0 4px}',
    '.jumi-board-msg{margin:4px 0;font-size:14px;min-height:1.4em}',
    '.jumi-board-row{display:flex;gap:8px;justify-content:center;margin:6px 0}',
    '.jumi-board input{flex:1;min-width:0;min-height:44px;padding:8px 10px;border-radius:10px;',
    'border:2px solid #ffb347;font-size:16px;font-family:inherit;text-align:center;background:#fff;color:#3a2a1a}',
    '.jumi-board button{min-height:44px;padding:8px 16px;border:0;border-radius:10px;cursor:pointer;',
    'background:#ff8c1a;color:#fff;font-weight:900;font-size:15px;font-family:inherit;white-space:nowrap}',
    '.jumi-board button:disabled{background:#c9b8a3;cursor:default}',
    '.jumi-board-list{text-align:left;margin:6px auto 2px;max-width:300px}',
    '.jumi-board-item{display:flex;justify-content:space-between;gap:10px;padding:3px 8px;border-radius:8px}',
    '.jumi-board-item.me{background:#ffe3b3;font-weight:900}',
    '.jumi-board-item .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.jumi-board-empty{text-align:center;color:#8a7358;padding:6px 0}',
    '.jumi-board-share{width:100%;margin-top:8px;background:#fff!important;color:#a85a00!important;border:2px solid #ff8c1a!important}'
  ].join('');

  function injectStyle() {
    if (document.getElementById('jumi-board-style')) return;
    var st = document.createElement('style');
    st.id = 'jumi-board-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function parseScore(raw, allowNegative) {
    if (typeof raw === 'number') {
      if (!isFinite(raw)) return null;
      var r = Math.round(raw);
      return allowNegative ? r : Math.max(0, r);
    }
    if (raw == null) return null;
    var m = String(raw).replace(/,/g, '').match(/-?\d+(\.\d+)?/);
    if (!m) return null;
    var n = Math.round(parseFloat(m[0]));
    if (!isFinite(n)) return null;
    return allowNegative ? n : Math.max(0, n);
  }

  function savedNick() {
    try { return localStorage.getItem('jumi-nick') || ''; } catch (e) { return ''; }
  }
  function saveNick(name) {
    try { localStorage.setItem('jumi-nick', name); } catch (e) { /* 隱私模式就算了 */ }
  }

  function renderList(listEl, scores, myName, myScore, unit) {
    listEl.replaceChildren();
    if (!scores || !scores.length) {
      var empty = document.createElement('div');
      empty.className = 'jumi-board-empty';
      empty.textContent = L('還沒有人上榜，第一名等你，喵！', 'Nobody on the board yet. First place is yours, meow!');
      listEl.appendChild(empty);
      return;
    }
    var marked = false;
    scores.slice(0, 10).forEach(function (s, i) {
      var row = document.createElement('div');
      row.className = 'jumi-board-item';
      // 自己那列：暱稱相同（且分數相同優先），只標第一列符合的
      if (!marked && myName && s.name === myName &&
          (myScore == null || s.score === myScore)) {
        row.className += ' me';
        marked = true;
      }
      var left = document.createElement('span');
      left.className = 'nm';
      left.textContent = (s.rank || i + 1) + '. ' + s.name;
      var right = document.createElement('span');
      right.textContent = s.score + (unit || L(' 分', ' pts'));
      row.appendChild(left);
      row.appendChild(right);
      listEl.appendChild(row);
    });
  }

  function fetchBoard(game) {
    return fetch('/api/scores?game=' + encodeURIComponent(game))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) throw new Error((d && d.message) || L('排行榜連不上，喵。', 'Leaderboard unreachable, meow.'));
        return d.scores || [];
      });
  }

  function init(opts) {
    opts = opts || {};
    if (!opts.game) return null;
    // game/title/unit/challengeUrl 可傳函數：一頁多榜（一句話五種玩法）每局現算
    var gameOf = function () { return typeof opts.game === 'function' ? opts.game() : opts.game; };
    var unitOf = function () { return typeof opts.unit === 'function' ? opts.unit() : opts.unit; };
    injectStyle();

    var mount = document.querySelector(opts.mount || '#end-screen');
    if (!mount) return null;

    var board = document.createElement('div');
    board.className = 'jumi-board';
    board.setAttribute('data-jumi-board', gameOf());

    var title = document.createElement('p');
    title.className = 'jumi-board-title';
    title.textContent = (typeof opts.title === 'function' ? opts.title() : opts.title) || L('🏆 全球排行榜', '🏆 Global leaderboard');
    board.appendChild(title);

    var msg = document.createElement('p');
    msg.className = 'jumi-board-msg';
    board.appendChild(msg);

    var input = null, btn = null, shareBtn = null;
    if (!opts.listOnly) {
      var row = document.createElement('div');
      row.className = 'jumi-board-row';
      input = document.createElement('input');
      input.maxLength = 12;
      input.placeholder = L('你的暱稱', 'Your nickname');
      input.setAttribute('aria-label', L('排行榜暱稱', 'Leaderboard nickname'));
      btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = L('上傳分數', 'Upload score');
      row.appendChild(input);
      row.appendChild(btn);
      board.appendChild(row);
      if (!opts.noShare) {
        shareBtn = document.createElement('button');
        shareBtn.type = 'button';
        shareBtn.className = 'jumi-board-share';
        shareBtn.textContent = L('⚔️ 傳戰書，輸的請罐頭', '⚔️ Send a challenge, loser buys cans');
        board.appendChild(shareBtn);
      }
    }

    var list = document.createElement('div');
    list.className = 'jumi-board-list';
    board.appendChild(list);
    var allLink = document.createElement('a');
    allLink.href = '/leaderboard/';
    allLink.textContent = L('看全部遊戲的排行榜 →', 'All game leaderboards →');
    allLink.style.cssText = 'display:block;margin-top:6px;font-size:13px;font-weight:700;color:#a85a00';
    board.appendChild(allLink);

    // 插入結算畫面：優先 after，其次 before，再其次 restart/again 按鈕之前，否則 append
    var afterAnchor = opts.after ? mount.querySelector(opts.after) : null;
    var anchor = opts.before ? mount.querySelector(opts.before) : null;
    if (!afterAnchor && !anchor) {
      anchor = mount.querySelector(
        'button[id*="restart"],button[id*="again"],a[id*="restart"],a[id*="again"]');
    }
    if (afterAnchor && afterAnchor.parentNode)
      afterAnchor.parentNode.insertBefore(board, afterAnchor.nextSibling);
    else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(board, anchor);
    else mount.appendChild(board);

    var uploaded = false;
    var uploading = false;
    var roundScore = null;

    function readScore() {
      try {
        if (typeof opts.score === 'function') return parseScore(opts.score(), opts.allowNegative);
      } catch (e) { /* 落到 scoreEl 備援 */ }
      if (opts.scoreEl) {
        var el = document.querySelector(opts.scoreEl);
        if (el) return parseScore(el.textContent, opts.allowNegative);
      }
      return null;
    }

    function loadBoard(myName, myScore) {
      list.replaceChildren();
      var loading = document.createElement('div');
      loading.className = 'jumi-board-empty';
      loading.textContent = L('排行榜載入中…喵', 'Loading leaderboard… meow');
      list.appendChild(loading);
      fetchBoard(gameOf()).then(function (scores) {
        renderList(list, scores, myName != null ? myName : savedNick(), myScore, unitOf());
      }).catch(function () {
        list.replaceChildren();
        var fail = document.createElement('div');
        fail.className = 'jumi-board-empty';
        fail.textContent = L('排行榜連不上，本地最高分還在，喵。', 'Leaderboard unreachable. Your local best is safe, meow.');
        list.appendChild(fail);
      });
    }

    // 結算畫面出現：快照分數、重置一局一次、帶暱稱、抓榜
    function onShow() {
      // 有些遊戲先顯示結算畫面、下一幀才寫 final 分數，延一小拍再快照
      setTimeout(function () {
        roundScore = readScore();
        uploaded = false;
        uploading = false;
        if (btn) {
          btn.disabled = roundScore == null;
          btn.textContent = L('上傳分數', 'Upload score');
        }
        if (input && !input.value) input.value = savedNick();
        board.setAttribute('data-jumi-board', gameOf());
        title.textContent = (typeof opts.title === 'function' ? opts.title() : opts.title) || L('🏆 全球排行榜', '🏆 Global leaderboard');
        if (!opts.listOnly) {
          msg.textContent = roundScore == null
            ? L('這局分數讀不到，先不傳了，喵。', 'Could not read this score, so no upload, meow.')
            : L('這局 ', 'You scored ') + roundScore + (unitOf() || L(' 分', ' pts')) + L('，上傳全球排行榜，喵！', '. Upload to the global board, meow!');
        }
        loadBoard(savedNick(), null);
      }, 60);
    }

    if (btn) {
      btn.addEventListener('click', function () {
        if (uploaded || uploading) return;
        var name = (input.value || '').trim();
        if (!name) { msg.textContent = L('先填暱稱，喵！', 'Nickname first, meow!'); input.focus(); return; }
        if (roundScore == null) roundScore = readScore();
        if (roundScore == null) { msg.textContent = L('這局分數讀不到，先不傳了，喵。', 'Could not read this score, so no upload, meow.'); return; }
        uploading = true;
        btn.disabled = true;
        btn.textContent = L('上傳中…', 'Uploading…');
        fetch('/api/scores', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ game: gameOf(), name: name, score: roundScore, session_token: window.__jumiSessionToken || (function(){try{return sessionStorage.getItem('jumi-session-'+gameOf().split('-')[0])||'';}catch(e){return '';}})() })
        }).then(function (r) { return r.json(); }).then(function (d) {
          uploading = false;
          if (!d || !d.ok) throw new Error((d && d.message) || L('上傳失敗，喵。', 'Upload failed, meow.'));
          uploaded = true;
          saveNick(name);
          btn.textContent = L('已上傳 ✓', 'Uploaded ✓');
          msg.textContent = L('上傳成功！全球第 ', 'Uploaded! Global rank #') + d.rank + L(' 名，喵！', ', meow!');
          renderList(list, d.scores || [], name, roundScore, unitOf());
        }).catch(function (e) {
          uploading = false;
          btn.disabled = false;
          btn.textContent = L('上傳分數', 'Upload score');
          msg.textContent = (e && e.message) || L('排行榜連不上，等等再試，喵。', 'Leaderboard unreachable. Try again soon, meow.');
        });
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) btn.click();
        e.stopPropagation(); // 打暱稱不要觸發遊戲快捷鍵
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        if (roundScore == null) roundScore = readScore();
        var name = (document.title || L('焗米小遊戲', 'a Jumi game')).split(/[｜|]/)[0].trim();
        var text = roundScore == null
          ? L('我在玩《', 'I am playing ') + name + L('》，焗米很吵但很好玩，來挑戰，喵！', '. Jumi is loud but fun. Challenge me, meow!')
          : L('我在《', 'I scored ') + (EN ? roundScore + ' in ' + name : name + '》拿到 ' + roundScore + ' 分') + L('！來挑戰焗米，喵！', '! Challenge Jumi, meow!');
        var chUrl = null;
        try { chUrl = typeof opts.challengeUrl === 'function' ? opts.challengeUrl(roundScore, (input && input.value || '').trim()) : opts.challengeUrl; } catch (e) {}
        var done = function (r) {
          if (r === 'copied') {
            shareBtn.textContent = L('已複製分享文 ✓ 貼給朋友吧', 'Challenge copied ✓ Send it to a friend');
            setTimeout(function () { shareBtn.textContent = L('⚔️ 傳戰書，輸的請罐頭', '⚔️ Send a challenge, loser buys cans'); }, 2000);
          }
        };
        if (window.JumiShare) {
          window.JumiShare.share({ text: text, url: chUrl || undefined, medium: 'leaderboard', campaign: gameOf() }).then(done);
        } else { /* mobile.js 沒載到的頁面也要能分享，自帶 UTM 連結 */
          var url = chUrl || (location.origin + location.pathname +
            '?utm_source=share&utm_medium=leaderboard&utm_campaign=' + encodeURIComponent(gameOf()));
          if (navigator.share) navigator.share({ title: name, text: text, url: url }).catch(function () {});
          else if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(function () { done('copied'); }).catch(function () {});
        }
      });
    }

    function isVisible(el) {
      if (el.classList && el.classList.contains('hidden')) return false;
      var cs = window.getComputedStyle(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden';
    }

    var wasVisible = isVisible(mount);
    if (opts.listOnly) {
      msg.textContent = '';
      loadBoard(savedNick(), null);
    } else if (wasVisible) {
      onShow();
    }
    if (window.MutationObserver) {
      new MutationObserver(function () {
        var vis = isVisible(mount);
        if (vis && !wasVisible && !opts.listOnly) onShow();
        wasVisible = vis;
      }).observe(mount, { attributes: true, attributeFilter: ['class', 'style'] });
    }

    return {
      el: board,
      refresh: function () { loadBoard(savedNick(), null); },
      _test: { readScore: readScore, getRoundScore: function () { return roundScore; } }
    };
  }

  window.JumiBoard = { init: init };
})();
