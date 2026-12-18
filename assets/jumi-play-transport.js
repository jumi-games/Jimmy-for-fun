/* jumi-play-transport.js — 沒載 mobile.js 的頁面補 share_clicked 傳輸層。
 * 用法：先載 jumi-core.js（JumiShare 本體，決定送不送/送幾次：
 * 成功/複製送一次、取消/失敗不送），再載本支補 JumiPlay.shareClicked。
 * payload 與 mobile.js send() 同形狀。已載 mobile.js 的頁面不要載本支；
 * 若誤載，已有 JumiPlay 時自動讓位、不覆寫。
 * challenge/index.html 內嵌的是同一段邏輯（2026-12-17 先行），新頁一律用本支。 */
(function () {
  'use strict';
  if (window.JumiPlay) return;
  window.JumiPlay = {
    shareClicked: function (medium, slug) {
      var anonId = '';
      try {
        anonId = localStorage.getItem('jumi-anon-id') || '';
        if (!/^[a-zA-Z0-9-]{8,64}$/.test(anonId)) {
          anonId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
            : 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 14);
          localStorage.setItem('jumi-anon-id', anonId);
        }
      } catch (e) {}
      /* 歸因讀 mobile.js 的 first-touch jumi-attr（舊 sessionStorage
         jumi-utm_* 已無人寫入）；internal/webdriver 供 traffic_class 分離 */
      var attr = {};
      try { attr = JSON.parse(localStorage.getItem('jumi-attr') || '{}') || {}; } catch (e) {}
      var internal = false;
      try { internal = localStorage.getItem('jumi-internal') === '1'; } catch (e) {}
      var body = JSON.stringify({
        game: slug || 'home', event: 'share_clicked', schema_version: 'v2',
        anon_id: anonId, medium: medium || 'page',
        utm_source: attr.utm_source || '', utm_medium: attr.utm_medium || '',
        utm_campaign: attr.utm_campaign || '', referrer_host: attr.referrer_host || '',
        internal: internal, webdriver: !!navigator.webdriver
      });
      /* 重試（P1，與 mobile.js 同策略）：網路錯誤/5xx 退避重試共 3 次，
         4xx 不重試；後端 share 10 分鐘去重，重送不灌水。全滅退 sendBeacon。 */
      var delays = [0, 800, 2400];
      (function attempt(i) {
        var p;
        try {
          p = fetch('/api/play', { method: 'POST', headers: { 'content-type': 'application/json' },
                                   body: body, keepalive: true });
        } catch (e) { p = Promise.reject(e); }
        p.then(function (r) {
          if (r && (r.ok || (r.status >= 400 && r.status < 500))) return;
          retry(i);
        }).catch(function () { retry(i); });
        function retry(j) {
          if (j + 1 < delays.length) { setTimeout(function () { attempt(j + 1); }, delays[j + 1]); return; }
          try {
            if (navigator.sendBeacon &&
                navigator.sendBeacon('/api/play', new Blob([body], { type: 'application/json' }))) return;
          } catch (e) {}
        }
      })(0);
    }
  };
})();
