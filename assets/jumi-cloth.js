/* 焗米布料物理 v1 — verlet 網格布料（2026-12-24 棉被深修沉澱）
   用途：棉被/旗子/窗簾/披風等「會被風吹的布」不要再畫假形狀。
   用法：
     <script src="../../assets/jumi-cloth.js"></script>
     var cloth = JumiCloth.create({x:34,y:250,w:184,h:110,cols:13,rows:9});
     cloth.pin(0,0); cloth.pin(3,0);            // 曬衣夾固定點（col,row）
     cloth.step(dt,{wind:120,gravity:520,turb:40,t:now}); // wind px/s^2 向右
     cloth.grab(col,row,x,y); cloth.release();  // 爪子抓角：該點跟隨目標
     cloth.draw(ctx,{fill:'#f7d3dc',pattern:fn(ctx,cloth),shade:true});
     cloth.corner() -> 右上角座標；cloth.billow() -> 鼓起量 0..1
   設計：純 verlet + 距離約束迭代，零依賴；圖案由呼叫端在 clip 內畫，
   模組負責形狀、褶皺陰影（依網格局部斜率）、邊緣厚度。 */
(function (global) {
  'use strict';
  if (global.JumiCloth) return;
  function create(o) {
    var cols = o.cols || 13, rows = o.rows || 9;
    var pts = [], cons = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var x = o.x + o.w * c / (cols - 1), y = o.y + o.h * r / (rows - 1);
      pts.push({ x: x, y: y, px: x, py: y, pin: false, gx: 0, gy: 0, grab: false });
    }
    function idx(c, r) { return r * cols + c; }
    for (var r2 = 0; r2 < rows; r2++) for (var c2 = 0; c2 < cols; c2++) {
      if (c2 < cols - 1) cons.push([idx(c2, r2), idx(c2 + 1, r2), o.w / (cols - 1)]);
      if (r2 < rows - 1) cons.push([idx(c2, r2), idx(c2, r2 + 1), o.h / (rows - 1)]);
    }
    var self = {
      cols: cols, rows: rows, pts: pts, home: { x: o.x, y: o.y, w: o.w, h: o.h },
      pin: function (c, r) { var p = pts[idx(c, r)]; p.pin = true; p.gx = p.x; p.gy = p.y; },
      unpin: function (c, r) { pts[idx(c, r)].pin = false; },
      grab: function (c, r, x, y) { var p = pts[idx(c, r)]; p.grab = true; p.gx = x; p.gy = y; },
      release: function () { pts.forEach(function (p) { p.grab = false; }); },
      reset: function () {
        for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
          var p = pts[idx(c, r)];
          p.x = p.px = o.x + o.w * c / (cols - 1);
          p.y = p.py = o.y + o.h * r / (rows - 1);
          if (p.pin) { p.gx = p.x; p.gy = p.y; }
        }
      },
      step: function (dt, f) {
        dt = Math.min(dt, 1 / 30);
        var wind = f.wind || 0, grav = f.gravity == null ? 520 : f.gravity;
        var turb = f.turb || 0, t = f.t || 0, damp = f.damping || 0.985;
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          if (p.pin || p.grab) { p.px = p.x; p.py = p.y; p.x = p.gx; p.y = p.gy; continue; }
          var vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp;
          p.px = p.x; p.py = p.y;
          var c = i % cols, r = (i / cols) | 0;
          var flutter = Math.sin(t * 9 + c * 1.3 + r * 2.1) * turb;
          p.x += vx + (wind + flutter) * dt * dt;
          p.y += vy + (grav - Math.abs(wind) * 0.55 + flutter * 0.6) * dt * dt;
        }
        for (var k = 0; k < 3; k++) for (var j = 0; j < cons.length; j++) {
          var a = pts[cons[j][0]], b = pts[cons[j][1]], rest = cons[j][2];
          var dx = b.x - a.x, dy = b.y - a.y;
          var d = Math.sqrt(dx * dx + dy * dy) || 0.0001;
          var diff = (d - rest) / d;
          var aFixed = a.pin || a.grab, bFixed = b.pin || b.grab;
          if (aFixed && bFixed) continue;
          if (aFixed) { b.x -= dx * diff; b.y -= dy * diff; }
          else if (bFixed) { a.x += dx * diff; a.y += dy * diff; }
          else { a.x += dx * diff * 0.5; a.y += dy * diff * 0.5; b.x -= dx * diff * 0.5; b.y -= dy * diff * 0.5; }
        }
      },
      outline: function (ctx) {
        ctx.beginPath();
        for (var c = 0; c < cols; c++) { var p = pts[idx(c, 0)]; c ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }
        for (var r = 1; r < rows; r++) { var p2 = pts[idx(cols - 1, r)]; ctx.lineTo(p2.x, p2.y); }
        for (var c2 = cols - 2; c2 >= 0; c2--) { var p3 = pts[idx(c2, rows - 1)]; ctx.lineTo(p3.x, p3.y); }
        for (var r2 = rows - 2; r2 >= 1; r2--) { var p4 = pts[idx(0, r2)]; ctx.lineTo(p4.x, p4.y); }
        ctx.closePath();
      },
      corner: function () { var p = pts[idx(cols - 1, 0)]; return { x: p.x, y: p.y }; },
      billow: function () {
        var top = 0, n = 0;
        for (var c = 2; c < cols - 1; c++) { top += pts[idx(c, 0)].y; n++; }
        return Math.max(0, Math.min(1, (o.y - top / n) / 90));
      },
      draw: function (ctx, style) {
        style = style || {};
        /* 厚度：先畫偏移暗邊 */
        ctx.save(); ctx.translate(0, style.thickness || 5);
        this.outline(ctx); ctx.fillStyle = style.edge || 'rgba(120,40,70,.55)'; ctx.fill();
        ctx.restore();
        this.outline(ctx);
        ctx.fillStyle = style.fill || '#f7d3dc'; ctx.fill();
        ctx.save(); this.outline(ctx); ctx.clip();
        if (style.pattern) style.pattern(ctx, this);
        if (style.shade !== false) {
          /* 褶皺陰影：每格依上下邊斜率明暗，布才有體積 */
          for (var r = 0; r < rows - 1; r++) for (var c = 0; c < cols - 1; c++) {
            var a = pts[idx(c, r)], b = pts[idx(c + 1, r)], d = pts[idx(c, r + 1)];
            var slope = (b.y - a.y) / Math.max(1, b.x - a.x);
            var light = Math.max(-0.32, Math.min(0.30, -slope * 0.55));
            ctx.fillStyle = light > 0 ? 'rgba(255,255,245,' + light + ')' : 'rgba(90,20,50,' + (-light) + ')';
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.lineTo(pts[idx(c + 1, r + 1)].x, pts[idx(c + 1, r + 1)].y);
            ctx.lineTo(d.x, d.y); ctx.closePath(); ctx.fill();
          }
        }
        ctx.restore();
        this.outline(ctx);
        ctx.strokeStyle = style.stroke || '#c94f6d'; ctx.lineWidth = style.lineWidth || 3.5; ctx.stroke();
      }
    };
    return self;
  }
  global.JumiCloth = { create: create };
})(typeof window !== 'undefined' ? window : globalThis);
