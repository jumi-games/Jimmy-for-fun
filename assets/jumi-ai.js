/* 焗米 AI 前端小幫手：只打自家 /api/ai，key 不在前端。
   用法：JumiAI.ask('chat','你好').then(t=>...)  // 永遠 resolve 一句話，不 reject
   task: chat | danmaku | roast | fortune | name */
(function () {
  'use strict';
  var CANNED = {
    chat: '喵！飯呢？', danmaku: '飯呢！！', roast: '就這？喵。',
    fortune: '今日大吉：有罐頭。', name: '罐頭俠'
  };
  function ask(task, input) {
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 8000);
    return fetch('/api/ai', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ task: task, input: input || '' }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) { return r.json(); })
      .then(function (d) {
        if (timer) clearTimeout(timer);
        return (d && d.ok && d.text) ? d.text : (CANNED[task] || '喵。');
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        return CANNED[task] || '喵。';
      });
  }
  window.JumiAI = { ask: ask };
})();
