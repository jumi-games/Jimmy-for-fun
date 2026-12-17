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
      function sess(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
      var body = JSON.stringify({
        game: slug || 'home', event: 'share_clicked', schema_version: 'v1',
        anon_id: anonId, medium: medium || 'page',
        utm_source: sess('jumi-utm_source'), utm_campaign: sess('jumi-utm_campaign')
      });
      try {
        if (navigator.sendBeacon &&
            navigator.sendBeacon('/api/play', new Blob([body], { type: 'application/json' }))) return;
      } catch (e) {}
      fetch('/api/play', { method: 'POST', headers: { 'content-type': 'application/json' },
                           body: body, keepalive: true }).catch(function () {});
    }
  };
})();
