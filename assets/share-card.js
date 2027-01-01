/* 焗米戰書圖卡 share-card.js — 病毒攻擊力版（2026-12-20 首席判舊版全站沒攻擊力）
 *
 * 舊病：圖卡是禮貌戰報（標題+比分+連結），收件人看完沒感覺、沒理由點、
 * 更沒理由再傳。Wordle/Duolingo 的精髓不是好看，是「收件人被點名」：
 * 寄件人是挑戰者，圖卡是一封戰書，輸贏都有下一手。
 *
 * 設計（每張必備四件，缺一不准出圖）：
 *   1. 點名句：超大字直接嗆收件人（「我 619 分。你呢？」/「我先死了，換你」）
 *   2. 羞辱印章：斜蓋紅章（打不到就請罐頭／輸了別裝沒看到）
 *   3. 真焗米大臉：歪頭盯著你，不裁臉不改眼（identity 資產原圖）
 *   4. 下一手：底部黑條「輸的人請罐頭 · 贏的人傳給下一個」+ 短網址
 * 色票：酸黃/警戒紅/黑，feed 裡一眼跳出來；三種配色依 slug+分數+日期
 * 確定性輪替（同局同卡、不同局不同色，有收集感但不造假稀有度）。
 *
 * API：
 *   JumiCard.derive(opts)  → 純函數：由 text/score/title 推點名句/印章/配色（可測）
 *   JumiCard.draw(opts)    → Promise<canvas 1080x1350>
 *   JumiCard.file(opts)    → Promise<File|null>
 *   JumiCard.share(opts)   → Promise<'shared'|'cancelled'|'unsupported'|'failed'>
 * opts: {text, title, score, game, url, lines[], stamp, quote, kicker}
 * 全站接線：jumi-core.js / mobile.js 的 share() 自動帶圖（via:'copy' 除外）。
 */
(function (global) {
  'use strict';
  if (global.JumiCard) return;

  var SCRIPT_SRC = '';
  try { SCRIPT_SRC = (document.currentScript && document.currentScript.src) || ''; } catch (e) {}
  function assetUrl(name) {
    if (SCRIPT_SRC) return SCRIPT_SRC.replace(/share-card\.js.*$/, name);
    return '/assets/' + name;
  }

  /* ---------- 純函數：推導攻擊文案 ---------- */
  var DEATH_RE = /(死了|被吞|歸零|全丟|失敗|輸了|game ?over|陣亡|滅了|被抓|淘汰)/i;
  var WIN_RE = /(贏了|通關|破紀錄|新紀錄|全對|滿分|冠軍|擊敗|打贏)/;
  var STAMPS = ['打不到就請罐頭', '輸了別裝沒看到', '敢點才算數', '貓在盯著你'];
  var SCHEMES = [
    { bg: '#ffd400', ink: '#111111', accent: '#e01e26', bar: '#111111', barInk: '#ffd400' },
    { bg: '#e01e26', ink: '#fff7ec', accent: '#ffd400', bar: '#111111', barInk: '#fff7ec' },
    { bg: '#111111', ink: '#ffd400', accent: '#e01e26', bar: '#ffd400', barInk: '#111111' }
  ];
  function hash(s) {
    var h = 0; s = String(s || '');
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  function cleanText(t) {
    return String(t || '').replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
  }
  function parseScore(opts) {
    if (opts.score != null && isFinite(+opts.score)) return +opts.score;
    var m = cleanText(opts.text).match(/(-?[\d,]+(?:\.\d+)?)\s*分/);
    return m ? parseFloat(m[1].replace(/,/g, '')) : null;
  }
  function gameName(opts) {
    if (opts.game) return String(opts.game);
    var m = cleanText(opts.text).match(/《([^》]{1,24})》/);
    if (m) return m[1];
    var t = String(opts.title || '').split(/[｜|]/)[0].trim();
    return t && t.length <= 24 ? t : '焗米小遊戲';
  }
  function fmt(n) {
    try { return (+n).toLocaleString('zh-TW'); } catch (e) { return String(n); }
  }
  function derive(opts) {
    opts = opts || {};
    var text = cleanText(opts.text);
    var score = parseScore(opts);
    var name = gameName(opts);
    var seed = hash((opts.campaign || name) + '|' + (score == null ? text.slice(0, 40) : score) + '|' +
      new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10));
    var lines, kind;
    if (opts.lines && opts.lines.length) {
      lines = opts.lines.slice(0, 3).map(String); kind = 'custom';
    } else if (DEATH_RE.test(text)) {
      kind = 'death';
      lines = score != null ? ['我 ' + fmt(score) + ' 分就死了', '換你死'] : ['我先死了', '換你死'];
    } else if (WIN_RE.test(text)) {
      kind = 'win';
      lines = score != null ? ['我 ' + fmt(score) + ' 分', '貓都輸給我了'] : ['貓輸給我了', '換你'];
    } else if (score != null) {
      kind = 'score';
      lines = ['我 ' + fmt(score) + ' 分', '你呢？'];
    } else {
      kind = 'dare';
      lines = [name, '敢點嗎？'];
    }
    return {
      kind: kind, lines: lines, score: score, game: name,
      stamp: opts.stamp || STAMPS[seed % STAMPS.length],
      scheme: SCHEMES[seed % SCHEMES.length],
      kicker: opts.kicker || '戰書 · 不是邀請',
      quote: opts.quote || (text.length > 8 ? text.slice(0, 72) : ''),
      dare: opts.dare || '輸的人請罐頭 · 贏的人傳給下一個'
    };
  }

  /* ---------- 畫圖 ---------- */
  var catPromise = null;
  function loadCat() {
    if (catPromise) return catPromise;
    catPromise = new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = assetUrl('jumi-sit-trim.webp');
    });
    return catPromise;
  }
  function wrap(ctx, text, maxW) {
    var lines = [], line = '';
    /* 拉丁文照詞斷行（逐字斷會把 0/10 切成 0/1+0）；中文照字斷 */
    var tokens = String(text).match(/[^\s\u3400-\u9fff]+|\s+|[\u3400-\u9fff]/g) || [];
    tokens.forEach(function (tok) {
      if (line && ctx.measureText(line + tok).width > maxW) {
        lines.push(line.replace(/\s+$/, ''));
        line = /^\s+$/.test(tok) ? '' : tok;
      } else line += tok;
    });
    if (line.trim()) lines.push(line.replace(/\s+$/, ''));
    return lines;
  }
  function fitFont(ctx, text, maxW, start, weight, F) {
    var size = start;
    do { ctx.font = weight + ' ' + size + 'px ' + F; size -= 8; }
    while (ctx.measureText(text).width > maxW && size > 40);
    return size + 8;
  }
  function draw(opts) {
    opts = opts || {};
    var d = derive(opts);
    return loadCat().then(function (cat) {
      var W = 1080, H = 1350, P = 56;
      var c = document.createElement('canvas'); c.width = W; c.height = H;
      var ctx = c.getContext('2d');
      var F = '"PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif';
      var S = d.scheme;
      ctx.fillStyle = S.bg; ctx.fillRect(0, 0, W, H);
      /* 警戒斜紋（上下） */
      ctx.save();
      [0, H - 44].forEach(function (y) {
        ctx.beginPath(); ctx.rect(0, y, W, 44); ctx.clip();
        ctx.fillStyle = S.bar;
        for (var x = -60; x < W + 60; x += 72) {
          ctx.beginPath();
          ctx.moveTo(x, y + 44); ctx.lineTo(x + 36, y); ctx.lineTo(x + 72, y); ctx.lineTo(x + 36, y + 44);
          ctx.fill();
        }
        ctx.restore(); ctx.save();
      });
      ctx.restore();
      /* 半調點陣（右上，feed 縮圖也看得出是海報不是截圖） */
      ctx.fillStyle = S.ink; ctx.globalAlpha = 0.16;
      for (var gy = 120; gy < 560; gy += 44)
        for (var gx = W - 420; gx < W - 40; gx += 44) {
          ctx.beginPath(); ctx.arc(gx, gy, 7, 0, Math.PI * 2); ctx.fill();
        }
      ctx.globalAlpha = 1;
      /* kicker 黑牌 */
      ctx.font = '900 40px ' + F;
      var kw = ctx.measureText(d.kicker).width + 56;
      ctx.fillStyle = S.bar; ctx.fillRect(P, 76, kw, 72);
      ctx.fillStyle = S.barInk; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(d.kicker, P + 28, 114);
      ctx.fillStyle = S.ink; ctx.textAlign = 'right'; ctx.font = '900 34px ' + F;
      ctx.fillText((/[\u3400-\u9fff]/.test(d.game) ? '《' + d.game + '》' : d.game), W - P, 114);
      /* 點名句：全卡最大，第二行換警戒色 */
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      var y = 340;
      var baseSizes = d.lines.length >= 3 ? [110, 138, 164] : [140, 168];
      d.lines.forEach(function (line, i) {
        var size = fitFont(ctx, line, W - P * 2, baseSizes[Math.min(i, baseSizes.length - 1)], '900', F);
        ctx.font = '900 ' + size + 'px ' + F;
        ctx.fillStyle = S.bar;
        ctx.fillText(line, P + 8, y + 8);
        ctx.fillStyle = i === d.lines.length - 1 ? S.accent : S.ink;
        if (S.bg === '#e01e26' && i === d.lines.length - 1) ctx.fillStyle = '#ffd400';
        ctx.fillText(line, P, y);
        y += size * 1.24;
      });
      /* 巨型問號水印：中段不留空洞，feed 縮圖也讀得出「在問你」 */
      ctx.save();
      ctx.globalAlpha = 0.13; ctx.fillStyle = S.ink;
      ctx.font = '900 560px ' + F; ctx.textAlign = 'center';
      ctx.fillText('?', 790, 900);
      ctx.restore();
      /* 真焗米：大、歪、壓住版面（原圖不裁臉不改眼） */
      if (cat) {
        var ch = 690, cw = ch * cat.naturalWidth / cat.naturalHeight;
        ctx.save();
        ctx.translate(W - P - cw / 2 + 24, 972);
        ctx.rotate(-0.045);
        ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 16; ctx.shadowOffsetY = 16;
        ctx.drawImage(cat, -cw / 2, -ch / 2, cw, ch);
        ctx.restore();
      }
      /* 羞辱印章：斜蓋在貓旁邊 */
      ctx.save();
      ctx.translate(292, 796); ctx.rotate(-0.16);
      ctx.font = '900 58px ' + F;
      var sw = ctx.measureText(d.stamp).width + 64;
      ctx.strokeStyle = S.accent === S.bg ? S.ink : S.accent;
      if (S.bg === '#111111') ctx.strokeStyle = '#e01e26';
      ctx.lineWidth = 9; ctx.strokeRect(-sw / 2, -58, sw, 116);
      ctx.fillStyle = ctx.strokeStyle; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(d.stamp, 0, 4);
      ctx.restore();
      /* 證據小字：原戰績一句，不搶戲 */
      if (d.quote) {
        ctx.fillStyle = S.ink; ctx.globalAlpha = 0.82;
        ctx.font = '800 33px ' + F; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        wrap(ctx, (/[\u3400-\u9fff]/.test(d.quote) ? '「' + d.quote + '」' : '“' + d.quote + '”'), 560).slice(0, 3).forEach(function (l, i) {
          ctx.fillText(l, P, 972 + i * 46);
        });
        ctx.globalAlpha = 1;
      }
      /* 底部黑條：下一手 + 短網址 */
      ctx.fillStyle = S.bar; ctx.fillRect(0, H - 196, W, 152);
      ctx.fillStyle = S.barInk; ctx.textAlign = 'center';
      ctx.font = '900 46px ' + F;
      ctx.fillText(d.dare, W / 2, H - 128);
      ctx.font = '900 40px ' + F;
      var shortUrl = String(opts.url || 'jumi-games.pages.dev')
        .replace(/^https?:\/\//, '').replace(/\?.*$/, '').replace(/\/$/, '');
      if (shortUrl.length > 42) shortUrl = 'jumi-games.pages.dev';
      ctx.fillText(shortUrl, W / 2, H - 66);
      return c;
    });
  }
  function file(opts) {
    return draw(opts).then(function (c) {
      return new Promise(function (resolve) {
        c.toBlob(function (b) {
          resolve(b ? new File([b], 'jumi-challenge.png', { type: 'image/png' }) : null);
        }, 'image/png');
      });
    }).catch(function () { return null; });
  }
  /* 圖卡分享的 text 必須自帶完整連結（2027-01-01）：帶 files 時許多分享
     目標只留圖+text、丟掉 url 欄位，朋友收到戰書卻沒有可點的同一局連結；
     圖卡底部只印去 query 的短網址，手打也進不了同一局。複製路徑早已
     text+url，唯獨原生圖卡路徑漏了。url 欄位保留（支援的目標照用），
     text 已含同一條連結就不重複，防雙連結。 */
  function shareText(text, url) {
    text = String(text || '');
    if (!url) return text;
    url = String(url);
    if (text.indexOf(url) >= 0) return text;
    return text ? text + ' ' + url : url;
  }
  /* 只負責帶圖分享；計數由呼叫端（core/mobile 唯一送出點）處理。
     opts.file＝結算時預渲染好的圖卡 File（2027-01-01）：有它就必須在
     click handler 同步 tick 內呼叫 navigator.share，中間不准有任何
     await/Promise 鏈——Safari 等瀏覽器要求 share 在 user activation 內，
     點擊後才 draw 1080x1350 + toBlob（實測 93–154ms）可能讓 activation
     過期，NotAllowedError 後連 clipboard 都可能被擋。沒給 file 的舊呼叫
     照舊點擊後現畫（向後相容）。 */
  function share(opts) {
    opts = opts || {};
    if (!global.navigator || !navigator.share || !navigator.canShare) {
      return Promise.resolve('unsupported');
    }
    function go(f) {
      if (!f || !navigator.canShare({ files: [f] })) return 'unsupported';
      var payload = { files: [f], title: opts.title || document.title, text: shareText(opts.text, opts.url) };
      if (opts.url) payload.url = opts.url;
      try {
        return navigator.share(payload).then(function () { return 'shared'; })
          .catch(function (e) {
            return (e && e.name === 'AbortError') ? 'cancelled' : 'failed';
          });
      } catch (e) { return 'failed'; }
    }
    if (opts.file) {
      var r = go(opts.file); /* 同步呼叫 navigator.share，不經 Promise 鏈 */
      return (r && r.then) ? r : Promise.resolve(r);
    }
    return file(opts).then(go);
  }

  global.JumiCard = { derive: derive, draw: draw, file: file, share: share, _assetUrl: assetUrl, _shareText: shareText };
  /* 預載貓圖：結算按分享時圖已在快取，不吃 user activation */
  if (typeof document !== 'undefined' && document.readyState !== 'loading') loadCat();
  else if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', loadCat);
  }
})(typeof window !== 'undefined' ? window : globalThis);
