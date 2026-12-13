/* 焗米大街短局計分協定 v1
 * 進入: games/<id>/?street=1
 * 結束: 結算畫面出現「回大街」橫幅,連回獨立站帶 report 參數
 * 用法: <script src="../../assets/street-protocol.js"></script>
 *       JumiStreet.report({game:'seagull-fries',scoreEl:'#final-score',mount:'#end-screen',par:3000});
 */
(function () {
  'use strict';
  if (!/[?&]street=1/.test(location.search)) return;
  window.JumiStreet = {
    report: function (cfg) {
      cfg = cfg || {};
      if (!cfg.game || !cfg.scoreEl) return;
      var par = isFinite(+cfg.par) && +cfg.par > 0 ? +cfg.par : 1;
      var done = false, obs = null, timer = null;
      function check() {
        if (done) return;
        var mount = document.querySelector(cfg.mount || '#end-screen');
        var el = document.querySelector(cfg.scoreEl);
        if (!mount || !el) return;
        var visible = mount.offsetParent !== null || getComputedStyle(mount).display !== 'none';
        var score = parseInt(String(el.textContent).replace(/[^0-9-]/g, ''), 10);
        if (!visible || !isFinite(score) || score <= 0) return;
        done = true;
        if (obs) obs.disconnect(); /* 蓋完章就收工，不要整局 MutationObserver+interval 空轉 */
        if (timer) clearInterval(timer);
        var date = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
        var stars = score >= par * 1.4 ? 3 : score >= par ? 2 : 1;
        var a = document.createElement('a');
        a.href = 'https://jumi-street.pages.dev/?report=' +
          encodeURIComponent(cfg.game + ':' + score + ':' + par + ':' + date);
        a.textContent = '🏮 回大街蓋印章 ' + '★'.repeat(stars) + '（' + score + '分）喵！';
        a.style.cssText = 'display:block;margin:14px auto;padding:14px 20px;max-width:420px;' +
          'background:#ff8c1a;color:#3a2a1a;font-weight:900;font-size:19px;text-align:center;' +
          'border-radius:16px;text-decoration:none;box-shadow:0 5px 0 #b35c00';
        mount.appendChild(a);
      }
      obs = new MutationObserver(check);
      obs.observe(document.body, { subtree: true, attributes: true, childList: true });
      timer = setInterval(check, 800);
    }
  };
})();
