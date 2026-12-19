// @ts-check
// 夜市收音戰（像素翻修）— plan.json 給畫面，引擎算光（deferred 2D light + palette snap），
// 玩法全在 logic.js（與灰盒版同一份、sim.js 同驗）：A 噪音掩護等廣播窗口喵催稀有、
// B 凌晨暴衝趕打烊；耐心見底被趕鎖攤且錄音受損。邏輯座標 480×640 映射到畫面 240×480。
import plan from './plan.json' with { type: 'json' };
import L from './logic.js';
import {
  createApp, STEP, setFrame, withUrlEnv, bakeScene, blockoutScene, Z,
  rampFrom, buildPalette, registerPalette, hexToLinear, mixRamps,
  shapeRect, formFlat, paintSurface,
  createQuadruped, createCamera, createWind, createLife, createLamp, createCollider, makeStyle,
} from './engine/pixelcore.js';

const [W, H] = plan.size, S = setFrame(W, H), px = S.px;
const B = blockoutScene(plan, { view: [W, H], figures: false });
const fx = (lx) => lx * 0.5, fy = (ly) => ly * 0.75;   // 邏輯 → 畫面

// 焗米：橘白貓，雙眼霧程度不同（近眼整顆奶霧、遠眼小塊霧），不穿衣服
const COAT = rampFrom([0x5a2c10, 0xa85418, 0xe07a1f, 0xf6a03c, 0xffc98a], 6);
const BELLY = rampFrom([0x8a7a68, 0xcbb9a0, 0xf3e6d0, 0xfff7e6], 5);
const FOGEYE = rampFrom([0x9db8d8, 0xdbeafe, 0xf8fafc], 3);
const SIGN = rampFrom([0x7a3b12, 0xd98a2b, 0xffd166, 0xffe45e], 5);
const lampCore = hexToLinear(0xffb36b).map((c) => c * 3);
registerPalette('plan', buildPalette({ colors: B.colors, ramps: [COAT, BELLY, SIGN, FOGEYE, rampFrom([0x9e3d5c, 0xe77a9b, 0xffc2d1], 3),
  ...mixRamps([COAT.slice(1, 5), BELLY.slice(1, 4)], [lampCore], { steps: 5, from: 0, to: 1, fill: [0.05, 0.05, 0.08], litClamp: 0.75 })] }));

const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', areas: [], bloom: { halo: 0 }, lights: { dither: 0.02 },
  sky: { top: [0.03, 0.04, 0.13], bottom: [0.10, 0.10, 0.28] }, litClamp: 0.75 }));
const LIGHTS = B.lamps.map((l, i) => ({ name: `lamp${i + 1}`, ...l, color: hexToLinear(l.color), kind: 'point', intensity: 1 }));

// 細節 stage：中景窗、攤位開口裡的貨品簇、價目板——畫進各 plane 自己的 px
const WINLIT = rampFrom([0x6e4a1e, 0xd98a2b, 0xffd9a0], 4), WINDARK = rampFrom([0x141a30, 0x2c3866], 3);
const GOODS = [rampFrom([0x8c4a12, 0xe07b39, 0xffc98a], 4), rampFrom([0x6e1e3a, 0xd43d6e, 0xff9ec4], 4),
  rampFrom([0x1e4a3a, 0x3fb27f, 0xa8e6c8], 4), rampFrom([0x6e5a0e, 0xe3b505, 0xffe98a], 4)];
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const SLOTS = [[36, 88], [204, 88], [36, 187], [204, 187], [36, 286], [204, 286], [36, 385], [204, 385]];
const detail = { name: 'detail', paint(ctx) {
  const R = seeded(20261219);
  const mid = ctx.layers.mid, far = ctx.layers.far, surf = ctx.layers.surface;
  for (let i = 0; i < 40; i++) { const x = Math.floor(R() * 230), y = 30 + Math.floor(R() * 60);
    if (R() < 0.5) paintSurface(far, shapeRect(x, y, 3, 4), formFlat(), { ramp: WINLIT, body: 2, emis: 36, occ: 0 }, { z: 0.93, ztest: false }); }
  for (const bx of [6, 176]) for (let r = 0; r < 9; r++) for (let c = 0; c < 2; c++) {
    if (R() < 0.45) continue; const lit = R() < 0.55;
    paintSurface(mid, shapeRect(bx + c * 34 + Math.floor(R() * 6), 84 + r * 46, 11, 14), formFlat(),
      { ramp: lit ? WINLIT : WINDARK, body: lit ? 2 : 1, emis: lit ? 30 : 0, occ: 0 }, { z: 0.67, ztest: false }); }
  // 攤位貨品：開口裡一簇簇不同色的貨（每攤 recipe 變化）
  SLOTS.forEach(([cx, cy], i) => {
    for (let g = 0; g < 14; g++) {
      const gx = cx - 23 + Math.floor(R() * 42), gy = cy - 12 + Math.floor(R() * 24);
      paintSurface(surf, shapeRect(gx, gy, 4 + Math.floor(R() * 4), 4 + Math.floor(R() * 3)), formFlat(),
        { ramp: GOODS[(i + g) % 4], body: 1 + Math.floor(R() * 2), emis: 8, occ: 0 }, { z: 0.52, ztest: false });
    }
    // 價目板
    paintSurface(surf, shapeRect(cx + (cx < 120 ? 20 : -28), cy - 8, 8, 16), formFlat(),
      { ramp: BELLY, body: 3, emis: 22, occ: 0 }, { z: 0.5, ztest: false });
  });
} };

const PINK = rampFrom([0x9e3d5c, 0xe77a9b, 0xffc2d1], 3);
const catParts = { parts: {
    fogEye: { ramp: FOGEYE, layer: 'head', flat: true },
    white: { ramp: BELLY, layer: 'body', flat: true },
    stripe: { ramp: COAT, dim: 2, layer: 'body', flat: true },
    ear: { ramp: COAT, layer: 'head', flat: true },
    faceWhite: { ramp: BELLY, layer: 'head', flat: true },
    pink: { ramp: PINK, layer: 'head', flat: true } },
  add(fig, J, layer) {
    if (layer === 'body') {
      // 白胸脯 + 背上橘虎斑：橘白貓不是整隻橘色四足獸
      fig.ellipse(J.bodyU + J.L * 0.34, J.bodyV - J.L * 0.06, J.L * 0.17, J.L * 0.27, fig.part.white, -0.25);
      for (const off of [-0.3, -0.1, 0.1]) fig.capsule(J.bodyU + J.L * off, J.bodyV + J.L * 0.34,
        J.bodyU + J.L * (off + 0.06), J.bodyV + J.L * 0.13, Math.max(1.2, J.L * 0.035), Math.max(1.2, J.L * 0.035), fig.part.stripe);
      return;
    }
    if (layer !== 'head') return;
    const hu = J.headU, hv = J.headV, hr = J.headR;
    // 短寬三角耳（不用引擎的長耳，長耳會變兔子/羊駝）
    fig.poly([hu - hr * 1.0, hu - hr * 0.28, hu - hr * 0.78], [hv + hr * 0.38, hv + hr * 0.72, hv + hr * 1.38], 3, fig.part.ear);
    fig.poly([hu - hr * 0.48, hu + hr * 0.3, hu - hr * 0.08], [hv + hr * 0.66, hv + hr * 0.82, hv + hr * 1.52], 3, fig.part.ear);
    fig.poly([hu - hr * 0.3, hu + hr * 0.12, hu - hr * 0.08], [hv + hr * 0.82, hv + hr * 0.9, hv + hr * 1.3], 3, fig.part.pink);
    // 白臉頰/口鼻、額頭虎斑、粉鼻、鬍鬚
    fig.ellipse(hu + hr * 0.5, hv - hr * 0.44, hr * 0.6, hr * 0.42, fig.part.faceWhite);
    for (const off of [-0.28, -0.02, 0.24]) fig.line(hu + hr * off, hv + hr * 0.78, hu + hr * (off + 0.05), hv + hr * 0.48, fig.part.stripe);
    // 雙眼都霧、程度不同：近眼整顆奶霧，遠眼較小塊霧
    fig.ellipse(hu + hr * 0.08, hv + hr * 0.1, hr * 0.25, hr * 0.34, fig.part.fogEye);
    fig.ellipse(hu + hr * 0.58, hv + hr * 0.16, hr * 0.14, hr * 0.21, fig.part.fogEye);
    fig.ellipse(hu + hr * 0.92, hv - hr * 0.3, hr * 0.17, hr * 0.12, fig.part.pink);
    fig.line(hu + hr * 0.72, hv - hr * 0.38, hu + hr * 1.42, hv - hr * 0.24, fig.part.faceWhite);
    fig.line(hu + hr * 0.72, hv - hr * 0.5, hu + hr * 1.38, hv - hr * 0.62, fig.part.faceWhite);
  } };
const Q = createQuadruped({ L: 46, girth: 0.76, coat: COAT, belly: BELLY, dark: BELLY, outline: 0x2a1408,
  legs: 0.2, neck: 0.02, snout: 0.04, headSize: 0.42, tailW: 0.13, tailLen: 0.78, ears: 'none', name: 'jumi', ...catParts });

const $ = (id) => document.getElementById(id);
const capped = (n, goal) => goal ? Math.min(n, goal) : n;
function dailySeed() {
  const q = new URLSearchParams(location.search).get('seed');
  if (q) return parseInt(q, 10) || 1;
  const t = new Date(Date.now() + 8 * 3600 * 1000);
  return t.getUTCFullYear() * 10000 + (t.getUTCMonth() + 1) * 100 + t.getUTCDate();
}
const seed = dailySeed();
let mode = (new URLSearchParams(location.search).get('mode') || 'A').toUpperCase() === 'B' ? 'B' : 'A';

// ---- 音效（WebAudio 合成 + 真喵；靜音也能玩：泡泡/波形/耐心條是視覺等價）----
let AC = null, muted = false;
function audio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(freq, dur, type, vol, slideTo, delay) {
  if (muted || !audio()) return;
  const t0 = AC.currentTime + (delay || 0);
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type || 'square'; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(vol || 0.06, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + dur + 0.02);
}

function loadStats() { try { return JSON.parse(localStorage.getItem('nm-ab-stats')) || {}; } catch (e) { return {}; } }
function saveStats(st) { try { localStorage.setItem('nm-ab-stats', JSON.stringify(st)); } catch (e) {} }
function statsLine() {
  const st = loadStats(), a = st.A || {}, b = st.B || {};
  return `你的紀錄 🅰️ ${a.plays || 0}局 勝${a.wins || 0} 最佳${a.best || 0}・🅱️ ${b.plays || 0}局 勝${b.wins || 0} 最佳${b.best || 0}・投票 🅰️${st.voteA || 0} 🅱️${st.voteB || 0}`;
}

// 攤位 chip（招牌名/狀態/完整度/耐心，DOM 才讀得清中文）
const chipsEl = $('chips');
const chipEls = SLOTS.map(([cx, cy]) => {
  const d = document.createElement('div');
  d.className = 'chip';
  d.style.top = ((cy - 48) / H * 100) + '%';
  if (cx < 120) d.style.left = '0.8%'; else d.style.right = '0.8%';
  d.innerHTML = '<div class="nm"></div><div class="st"></div>' +
    '<div class="bar comp"><i></i><b></b></div><div class="bar pat"><i></i></div>';
  chipsEl.appendChild(d);
  return { root: d, nm: d.querySelector('.nm'), st: d.querySelector('.st'),
    comp: d.querySelector('.comp'), compFill: d.querySelector('.comp i'), compMark: d.querySelector('.comp b'),
    patFill: d.querySelector('.pat i') };
});

let SIM = null, lifeStats = () => null;
function createSim(app) {
  const demo = !!app.param('demo', false) || !!app.param('auto', false);
  const cam = createCamera({ viewW: W, viewH: H, seed });
  cam.setScene({ pxW: W, pxH: H }); cam.snap({ x: W / 2, y: H / 2 });
  const sim = { cam, state: 'menu', s: L.createGame(seed, mode), life: null, wind: null, lamps: [],
    keys: {}, joy: null, meowQueued: false, face: 1, stride: 0, flashT: 0, toastT: 0, endTimer: -1, endShown: false,
    flash(m) { const e = $('flash'); if (e) { e.textContent = m; e.classList.add('show'); } sim.flashT = 2.2; },
    toast(m) { const e = $('toast'); if (e) { e.textContent = m; e.classList.add('show'); } sim.toastT = 1.8; },
    sfx(ev) {
      const s = sim.s, st = ev.idx >= 0 ? s.stalls[ev.idx] : null;
      if (ev.type === 'meow') { if (!muted && window.JumiMeow) JumiMeow.play('boss'); }
      else if (ev.type === 'shout' && st) { tone(st.def.freq, .09, 'square', .03); tone(st.def.freq * 1.25, .09, 'square', .03, null, .11); }
      else if (ev.type === 'rareStart' && st) { [1, 1.25, 1.5, 2].forEach((m, i) => tone(st.def.freq * m, .12, 'triangle', .06, null, i * .09)); }
      else if (ev.type === 'rareGot') { tone(880, .15, 'triangle', .08); tone(1320, .25, 'triangle', .08, null, .12); sim.flash('⭐ 稀有叫賣錄到了！'); }
      else if (ev.type === 'collected' && st) { tone(660, .12, 'triangle', .07); tone(990, .2, 'triangle', .07, null, .1);
        sim.flash(`🎙️ 收到「${st.def.name}」！${capped(L.collectedCount(s), s.cfg.goalCollect)}/${s.cfg.goalCollect}`); }
      else if (ev.type === 'kick' && st) { tone(160, .35, 'sawtooth', .09, 60);
        sim.flash(`🚫 被「${st.def.name}」趕走了！錄音受損 (${s.kicks}/${s.cfg.kickLimit})`); }
      else if (ev.type === 'coverWarn') { tone(520, .15, 'square', .05); sim.flash('📢 夜市廣播要來了，準備喵！'); }
      else if (ev.type === 'coverOn') { tone(392, .4, 'sawtooth', .04, 784); sim.flash('📢 噪音掩護中！快收、快喵，免費！'); }
      else if (ev.type === 'coverOff') sim.flash('🔇 廣播結束，安靜了…小心耐心');
      else if (ev.type === 'closeWarn' && st) { tone(220, .2, 'square', .05, 180); sim.flash(`🌙 「${st.def.name}」快打烊了！`); }
      else if (ev.type === 'closed' && st) { tone(180, .35, 'triangle', .06, 90); sim.flash(`🌙 「${st.def.name}」打烊關門！`); }
      else if (ev.type === 'dash') tone(500, .18, 'sawtooth', .04, 1100);
      else if (ev.type === 'combo') { tone(880, .12, 'triangle', .07); tone(1174, .18, 'triangle', .07, null, .09); sim.flash(`🔥 ${ev.combo} 連收 combo！加分！`); }
    },
    hud() {
      const s = sim.s; if (!$('timeHud')) return;
      const tEl = $('timeHud');
      tEl.textContent = '⏰ ' + Math.ceil(Math.max(0, s.timeLeft));
      tEl.className = 'pill' + (s.timeLeft <= 10 && sim.state === 'play' ? ' warn' : '');
      $('collectHud').textContent = `🎙️ ${capped(L.collectedCount(s), s.cfg.goalCollect)}/${s.cfg.goalCollect}` + (L.collectedCount(s) >= s.cfg.goalCollect ? ' ✓' : '');
      $('rareHud').textContent = `⭐ ${capped(L.rareCount(s), s.cfg.goalRare)}${s.cfg.goalRare ? '/' + s.cfg.goalRare : ''}` + (s.cfg.goalRare && L.rareCount(s) >= s.cfg.goalRare ? ' ✓' : '');
      $('kickHud').textContent = `🚫 ${s.kicks}/${s.cfg.kickLimit}`;
      $('scoreHud').textContent = '🏆 ' + L.score(s);
      $('noiseFill').style.width = s.noise + '%';
      $('banner').textContent = s.mode === 'A'
        ? (s.coverState === 'on' ? '📢 掩護中！喵免費、收音加速' : s.coverState === 'warn' ? '📢 廣播要來了，跑位！' : '')
        : (s.combo > 1 ? `🔥 ${s.combo} 連收 combo 中！` : '');
      const mb = $('meowBtn'); if (mb) mb.disabled = sim.state !== 'play' || s.meowCd > 0;
      // chips + ring + bubble
      let bubbleSt = null;
      s.stalls.forEach((st, i) => {
        const c = chipEls[i];
        c.nm.textContent = st.def.name;
        const closing = st.closeAt > 0 && !st.locked && st.completeness < s.cfg.collectAt;
        c.st.textContent = st.closed ? '🌙 打烊了' : st.locked ? '🚫 被趕鎖攤'
          : st.rare ? '⭐ 稀有已錄' : st.completeness >= s.cfg.collectAt ? '✓ 已收到'
          : closing ? `🌙 ${Math.max(0, st.closeAt - s.t).toFixed(0)}秒後打烊`
          : st.rareTimer > 0 ? `⭐ 稀有窗 ${st.rareTimer.toFixed(1)}s 待滿！`
          : `完整 ${Math.floor(st.completeness)}%`;
        c.st.style.color = closing && st.closeAt - s.t <= 3 ? '#ff8a8a' : '';
        c.compFill.style.width = st.completeness + '%';
        c.compMark.style.left = s.cfg.collectAt + '%';
        c.comp.classList.toggle('done', st.completeness >= s.cfg.collectAt);
        c.patFill.style.width = Math.max(0, st.patience) + '%';
        c.patFill.style.background = st.patience > 50 ? '#7be382' : st.patience > 25 ? '#ffb347' : '#e63946';
        c.root.classList.toggle('active', i === s.activeIdx && sim.state === 'play');
        c.root.classList.toggle('locked', st.locked);
        c.root.classList.toggle('rare', st.rareTimer > 0);
        if (st.bubbleT > 0 && st.bubble && (!bubbleSt || st.bubbleT > bubbleSt.bubbleT)) bubbleSt = st;
      });
      const ring = $('ring');
      if (s.activeIdx >= 0 && sim.state === 'play') {
        const st = s.stalls[s.activeIdx];
        ring.style.display = 'block';
        ring.style.left = (fx(st.x) / W * 100) + '%'; ring.style.top = (fy(st.y) / H * 100) + '%';
      } else ring.style.display = 'none';
      const bub = $('bubble');
      if (bubbleSt && sim.state === 'play') {
        bub.style.display = 'block'; bub.textContent = bubbleSt.bubble;
        bub.style.left = Math.max(18, Math.min(82, fx(bubbleSt.x) / W * 100)) + '%';
        bub.style.top = ((fy(bubbleSt.y) - 66) / H * 100) + '%';
      } else bub.style.display = 'none';
    },
    applyModeUi() {
      $('modeHud').textContent = mode + '・' + L.MODES[mode].name;
      $('hint').textContent = mode === 'A' ? '🎙️拖近攤位收音・📢窗口內喵！催稀有' : '🌙先收快打烊的・喵！暴衝加速';
      $('meowBtn').textContent = mode === 'B' ? '喵衝！' : '喵！';
      $('seedTxt').textContent = '📅' + seed;
    },
    start(m) {
      if (m === 'A' || m === 'B') mode = m;
      audio();
      sim.s = L.createGame(seed, mode);
      sim.state = 'play'; sim.endShown = false; sim.endTimer = -1; sim.flashT = 0;
      sim.applyModeUi();
      $('startOv')?.classList.add('hidden'); $('endOv')?.classList.add('hidden');
      sim.hud();
    },
    endGame() {
      if (sim.endShown) return; sim.endShown = true;
      sim.state = 'end';
      const s = sim.s;
      try { window.JumiPlay?.complete(); } catch (e) {}
      let title, txt;
      if (s.win) { title = `🎉 收滿啦！模式${mode}畢業！`;
        txt = `${L.collectedCount(s)} 種叫賣＋${L.rareCount(s)} 種稀有，還剩 ${Math.ceil(s.timeLeft)} 秒。焗米的收音帶是今晚最吵的寶藏，喵！`;
      } else if (s.reason === 'kicks') { title = '🚫 被趕太多次，收攤！';
        txt = `死因：被攤販趕了 ${s.kicks} 次（上限 ${s.cfg.kickLimit}），聯合把焗米請出夜市。太貪心、喵太兇，下次看耐心條先撤。收到 ${capped(L.collectedCount(s), s.cfg.goalCollect)}/${s.cfg.goalCollect} 種。`;
      } else if (s.reason === 'closed') { title = '🌙 攤都關了，來不及';
        txt = `死因：能收的攤不夠了。收到 ${capped(L.collectedCount(s), s.cfg.goalCollect)}/${s.cfg.goalCollect} 種、稀有 ${L.rareCount(s)} 種。${mode === 'B' ? '先收快打烊的攤，喵衝趕路！' : '被趕鎖攤太多，錄音都受損了。'}`;
      } else { title = '⏰ 30秒到，夜市打烊';
        txt = `死因：時間到。收到 ${capped(L.collectedCount(s), s.cfg.goalCollect)}/${s.cfg.goalCollect} 種、稀有 ${L.rareCount(s)} 種。差一點點——${mode === 'A' ? '沒等到掩護窗口就硬喵？' : '路線順序排錯了？'}再逛一次，喵。`;
      }
      $('endTitle').textContent = title;
      $('endTxt').textContent = txt + `（被趕 ${s.kicks} 次，喵了 ${s.meows} 聲${s.maxCombo > 1 ? '，最高 ' + s.maxCombo + ' 連收' : ''}）`;
      $('finalScore').textContent = L.score(s);
      $('switchBtn').textContent = '換模式' + (mode === 'A' ? 'B 凌晨暴衝' : 'A 噪音掩護') + '玩';
      $('endOv')?.classList.remove('hidden');
      const st = loadStats(); st[mode] = st[mode] || { plays: 0, wins: 0, best: 0 };
      st[mode].plays++; if (s.win) st[mode].wins++;
      st[mode].best = Math.max(st[mode].best, L.score(s)); saveStats(st);
      $('statsTxt').textContent = statsLine(); $('voteTxt').textContent = statsLine();
      sim.hud();
    },
    input() {
      if (demo && sim.state === 'play') return botInput(sim.s);
      let mx = 0, my = 0; const k = sim.keys;
      if (k['a'] || k['arrowleft']) mx -= 1;
      if (k['d'] || k['arrowright']) mx += 1;
      if (k['w'] || k['arrowup']) my -= 1;
      if (k['s'] || k['arrowdown']) my += 1;
      if (sim.joy) {
        const dx = sim.joy.cur.x - sim.joy.start.x, dy = sim.joy.cur.y - sim.joy.start.y, d = Math.hypot(dx, dy);
        if (d > 8) { mx = dx / Math.max(d, 40); my = dy / Math.max(d, 40); }
      }
      const inp = { mx, my, meow: sim.meowQueued };
      sim.meowQueued = false;
      return inp;
    },
    reset() {
      sim.wind = createWind({ x: S.len(10), gust: S.len(16), seed });
      ENV.areas.length = 0;
      sim.life = createLife({ wind: sim.wind, events: app.events, collider: createCollider({}), view: [W, H], seed, layers: B.stack });
      sim.lamps = B.lamps.map((l, i) => sim.life.add(createLamp({ x: l.x, y: l.y, color: LIGHTS[i].color, intensity: 0.38,
        radius: l.radius, model: 'steady', soft: true, important: i < 4, name: LIGHTS[i].name,
        ...(i < 4 ? { fixture: 'lantern' } : {}) })));
      sim.applyModeUi(); sim.hud();
    },
    step(dt) {
      const s = sim.s;
      if (sim.flashT > 0) { sim.flashT -= dt; if (sim.flashT <= 0) $('flash')?.classList.remove('show'); }
      if (sim.toastT > 0) { sim.toastT -= dt; if (sim.toastT <= 0) $('toast')?.classList.remove('show'); }
      sim.life?.update(dt, sim.cam);
      if (sim.state !== 'play') return;
      const inp = sim.input();
      const ox = s.px, oy = s.py;
      L.step(s, inp, dt);
      s.events.forEach((ev) => sim.sfx(ev));
      const moved = Math.hypot(fx(s.px - ox), fy(s.py - oy));
      sim.stride = (sim.stride + moved / 26) % 1;
      sim.moving = moved > 0.05;
      if (inp.mx > 0.2) sim.face = 1; else if (inp.mx < -0.2) sim.face = -1;
      else if (s.activeIdx >= 0) sim.face = s.stalls[s.activeIdx].x < s.px ? -1 : 1;
      // A 掩護窗口：全場燈光變亮，噪音掩護看得見
      const boost = s.coverState === 'on' ? 0.72 : s.coverState === 'warn' ? 0.52 : 0.38;
      sim.lamps.forEach((l) => { if (l) l.intensity = boost; });
      sim.hud();
      if (s.over && sim.endTimer < 0) {
        sim.flash(s.win ? '🎉 收滿啦！' : s.reason === 'kicks' ? '🚫 被趕出夜市了…' : '⏰ 夜市打烊…');
        sim.endTimer = 1.4;
      }
      if (sim.endTimer >= 0) { sim.endTimer -= dt; if (sim.endTimer < 0) sim.endGame(); }
    } };
  sim.reset();
  if (demo) sim.start(mode);
  return sim;
}

// 謹慎 bot（與 sim.js 同策略）：demo/自動驗證用
function botInput(s) {
  const cfg = s.cfg;
  const front = (st) => ({ x: st.x < L.W / 2 ? st.x + 62 : st.x - 62, y: st.y });
  let target = s.stalls.findIndex((st) => st.rareTimer > 0), best = 1e9;
  if (target < 0) {
    s.stalls.forEach((st, i) => {
      if (st.locked || st.completeness >= cfg.collectAt + 3) return;
      let cost = Math.hypot(st.x - s.px, st.y - s.py);
      if (st.closeAt > 0) cost -= Math.max(0, 30 - (st.closeAt - s.t)) * 22;
      if (cost < best) { best = cost; target = i; }
    });
    if (target < 0) s.stalls.forEach((st, i) => {
      if (st.locked || st.rare || st.completeness >= 92) return;
      const cost = Math.hypot(st.x - s.px, st.y - s.py) - st.patience;
      if (cost < best) { best = cost; target = i; }
    });
  }
  const input = { mx: 0, my: 0, meow: false };
  if (target < 0) return input;
  const st = s.stalls[target];
  if (st.patience < 22 && !(st.rareTimer > 0 && st.rareTimer < 0.7)) {
    const dx = L.W / 2 - s.px, dy = st.y - s.py, d = Math.hypot(dx, dy) || 1;
    input.mx = dx / d; input.my = dy / d; return input;
  }
  const f = front(st), dx = f.x - s.px, dy = f.y - s.py, d = Math.hypot(dx, dy);
  if (d > 6) { input.mx = dx / d; input.my = dy / d; }
  if (s.mode === 'A') input.meow = s.activeIdx === target && !st.rare && st.rareTimer <= 0 &&
    L.rareCount(s) < cfg.goalRare && st.completeness >= 15 && st.patience > 35 && (L.coverNow(s) || s.timeLeft < 6);
  else input.meow = d > 150 && s.activeIdx < 0;
  return input;
}

function level(app) {
  const baked = bakeScene({ layers: B.stack.layers, stages: [...B.stages, detail], view: [W, H], size: B.size, seed: B.seed });
  const sim = createSim(app); SIM = sim;
  lifeStats = () => sim.life?.stats;
  const bulbStyle = makeStyle({ z: 0.42, emis: 110, emisGI: 0 });
  const signStyle = makeStyle({ z: 0.45, emis: 75, emisGI: 0 });
  const darkStyle = makeStyle({ z: 0.45, emis: 0, emisGI: 0 });
  const waveStyle = makeStyle({ z: 0.4, emis: 60, emisGI: 0 });
  return { camera: sim.cam,
    enter() { app.renderer.setEnvironment(ENV); app.renderer.preloadPalette('plan'); app.setLayers(baked);
      app.renderer.setAutoQuality?.(true); },
    update(dt) { sim.step(dt); },
    time(t) { sim.start(mode); for (let i = 0, n = Math.round(t / STEP); i < n; i++) {
      const inp = botInput(sim.s); L.step(sim.s, inp, STEP); sim.s.events.length = 0; } sim.hud(); },
    render(r) {
      const s = sim.s, t = r.time;
      sim.life.draw(r.batch, 0, r.camera);
      // 招牌 emis：顏色隨每日攤位 def；鎖攤/打烊變暗，稀有窗金光脈動
      s.stalls.forEach((st, i) => {
        const [cx, cy] = SLOTS[i];
        const col = parseInt(st.def.color.slice(1), 16);
        r.batch.style(st.locked ? darkStyle : signStyle);
        r.batch.rect(cx - 25, cy - 58, 50, 13, st.locked ? 0x2a2a38 : st.rareTimer > 0 ? 0xffe45e : col);
        r.batch.rect(cx - 25, cy - 58, 50, 3, st.locked ? 0x3a3a4a : 0xfff3d6);
        if (st.closed) { r.batch.style(darkStyle);
          for (let sh = 0; sh < 4; sh++) r.batch.rect(cx - 30, cy - 24 + sh * 16, 60, 7, 0x23232f); }
      });
      // 燈泡串：4 排橫跨走道，共用風搖；中心燈是真光（life lamp）
      [64, 163, 262, 361].forEach((rowY, row) => {
        const sway = Math.round(Math.sin(t * 1.6 + row * 1.7) * 2);
        r.batch.style(darkStyle);
        for (let x = 66; x <= 174; x += 4) {
          const u = (x - 66) / 108, y = rowY + Math.round(Math.sin(u * Math.PI) * 10) + sway;
          r.batch.rect(x, y, 4, 1, 0x1a1426);
        }
        r.batch.style(bulbStyle);
        for (let i = 0; i <= 8; i++) {
          const x = 70 + i * 12.5, u = (x - 66) / 108;
          const y = rowY + Math.sin(u * Math.PI) * 10 + sway;
          const warm = (i + row) % 3 === 0 ? 0xff8c6b : (i + row) % 3 === 1 ? 0xffd166 : 0xffb36b;
          r.batch.rect(Math.round(x) - 1, Math.round(y) + 1, 2, 2, 0x3a2a1e);
          r.batch.ellipse(Math.round(x), Math.round(y) + 6, 3, 4, 0, s.coverState === 'on' ? 0xfff3d6 : warm);
        }
      });
      // 蒸氣：櫃台上方緩緩升（確定性相位）
      r.batch.style(waveStyle);
      SLOTS.forEach(([cx, cy], i) => {
        if (s.stalls[i].locked) return;
        for (let k = 0; k < 3; k++) {
          const ph = (t * 0.35 + i * 0.37 + k * 0.33) % 1;
          r.batch.ellipse(cx - 12 + k * 12 + Math.round(Math.sin(t * 2 + k) * 2), cy + 10 - Math.round(ph * 22),
            3, 2, 0, 0xdbeafe);
        }
      });
      // 收音波形（靜音也看得到在收）
      const catX = Math.round(fx(s.px)), catY = Math.round(fy(s.py));
      if (s.activeIdx >= 0 && sim.state === 'play') {
        const stA = s.stalls[s.activeIdx];
        r.batch.style(waveStyle);
        for (let b = 0; b < 12; b++) {
          const amp = Math.round((stA.rareTimer > 0 ? 9 : 5) * Math.abs(Math.sin(t * 9 + b * 1.3)) * (0.4 + stA.completeness / 120)) + 1;
          r.batch.rect(catX - 22 + b * 4, catY - 34 - amp, 2, amp * 2, 0xffd166);
        }
      }
      if (s.dashT > 0) { r.batch.style(waveStyle);
        for (let dl = 0; dl < 4; dl++) r.batch.rect(catX - sim.face * (24 + dl * 10), catY - 16 + dl * 8, 14, 2, 0xffd166); }
      // 焗米 quadruped：走/站、尾巴、收音歪頭、被趕暈眩搖
      Q.pose.mode = sim.moving && sim.state === 'play' ? 'walk' : 'stand';
      Q.pose.stride = sim.stride % 1;
      Q.pose.turn = sim.face;
      Q.pose.tail = Math.sin(t * 3.2) * 0.7;
      Q.pose.head = s.activeIdx >= 0 ? 0.35 : 0.1;
      Q.pose.ear = s.meowCd > (s.cfg.meowCd - 0.25) ? 1 : 0;
      Q.pose.breath = Math.sin(t * 2.4);
      Q.build();
      Q.draw(r, catX, catY + 14, Z.ACTOR, 'jumi');
      // 收音麥克風（前爪邊，錄音時紅點亮）
      r.batch.style(darkStyle);
      const mxp = catX + sim.face * 20, myp = catY - 6;
      r.batch.line(catX + sim.face * 12, catY + 4, mxp, myp, 2, 0x2a2a38);
      r.batch.ellipse(mxp, myp - 3, 4, 5, 0, 0x4a4a58);
      if (s.activeIdx >= 0 && sim.state === 'play') { r.batch.style(bulbStyle); r.batch.rect(mxp - 1, myp - 5, 2, 2, 0xe63946); }
      sim.life.draw(r.batch, 1); sim.life.drawFx(r.fx); sim.life.lights(r); /* 不寫 spill areas：走道上會變硬邊光錐 */
    },
    inspect() { const s = sim.s;
      return { state: sim.state, mode: s.mode, t: +s.t.toFixed(1), timeLeft: Math.ceil(s.timeLeft),
        collected: L.collectedCount(s), rare: L.rareCount(s), kicks: s.kicks, score: L.score(s),
        cover: s.coverState, active: s.activeIdx, over: s.over, win: s.win, reason: s.reason,
        warnings: [...B.warnings, ...(sim.life?.warnings || [])], lamps: B.lamps.length, regions: B.regions.length,
        life: { ...(sim.life?.stats || {}) } }; },
    boxes() { const s = sim.s;
      return [{ name: 'jumi', role: 'hero', x: fx(s.px) - 22, y: fy(s.py) - 22, w: 44, h: 38 },
        ...SLOTS.map(([cx, cy], i) => ({ name: 'stall' + i, x: cx - 35, y: cy - 58, w: 70, h: 100 }))]; },
  };
}

const canvas = document.getElementById('view');
function fitScale() { const r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  return Math.max(0.1, Math.min(r.width * dpr / W, r.height * dpr / H)); }
const app = await createApp({ canvas, width: W, height: H, seed: B.seed, scenes: { level }, initial: 'level',
  input: { preset: 'platformer' }, rendererOptions: { depth: B.stack.depth, quality: 'low', letterbox: [0.03, 0.02, 0.08], scale: fitScale() },
  audio: { manifest: {}, storageKey: 'night-market.audio' } });
const page = globalThis.__px;
if (page) { page.life = () => lifeStats(); page.lights = () => LIGHTS; }
app.start(); canvas.focus();
const refit = () => app.renderer.setScale(fitScale());
addEventListener('resize', refit); addEventListener('orientationchange', () => setTimeout(refit, 60));
window.visualViewport?.addEventListener('resize', refit); refit();

// ---- 輸入：拖動搖桿（stage 上，避開按鈕）+ 鍵盤 + 喵鈕 ----
const stage = $('stage');
function stagePos(e) { const r = stage.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * L.W, y: (e.clientY - r.top) / r.height * L.H }; }
stage.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button,a,.overlay')) return;
  SIM.joy = { start: stagePos(e), cur: stagePos(e) };
  stage.setPointerCapture?.(e.pointerId);
});
stage.addEventListener('pointermove', (e) => { if (SIM.joy) SIM.joy.cur = stagePos(e); });
['pointerup', 'pointercancel'].forEach((t) => stage.addEventListener(t, () => { SIM.joy = null; }));
addEventListener('keydown', (e) => { SIM.keys[e.key.toLowerCase()] = true;
  if (e.key === ' ') { SIM.meowQueued = true; e.preventDefault(); } });
addEventListener('keyup', (e) => { SIM.keys[e.key.toLowerCase()] = false; });
$('meowBtn').addEventListener('pointerdown', (e) => { e.preventDefault(); SIM.meowQueued = true; });
$('muteBtn').addEventListener('click', function () { muted = !muted; this.textContent = muted ? '🔇' : '🔊'; });
$('startA').addEventListener('click', () => SIM.start('A'));
$('startB').addEventListener('click', () => SIM.start('B'));
$('againBtn').addEventListener('click', () => SIM.start(mode));
$('switchBtn').addEventListener('click', () => SIM.start(mode === 'A' ? 'B' : 'A'));
['A', 'B'].forEach((m) => $('vote' + m).addEventListener('click', () => {
  const st = loadStats(); st['vote' + m] = (st['vote' + m] || 0) + 1; saveStats(st);
  $('voteTxt').textContent = statsLine(); SIM.toast(`投票收到：模式${m}！`);
}));
$('shareBtn').addEventListener('click', async () => {
  const s = SIM.s;
  const text = `夜市收音戰模式${mode}：我收到 ${L.collectedCount(s)} 種叫賣＋稀有 ${L.rareCount(s)} 種，${L.score(s)} 分，${s.win ? '收滿畢業' : '被夜市打敗'}（被趕 ${s.kicks} 次）。你敢在廣播掩護外硬喵嗎？`;
  try {
    if (window.JumiShare) { const r = await JumiShare.share({ text, medium: 'endcard', campaign: 'night-market' });
      SIM.toast(r === 'cancelled' ? '沒分享也沒關係' : '戰報送出去了'); }
    else { await navigator.clipboard.writeText(text + ' https://jumi-games.pages.dev/games/night-market/?utm_source=share&utm_medium=endcard&utm_campaign=night-market');
      SIM.toast('戰報複製好了'); }
  } catch (e) { SIM.toast('分享失敗，再試一次'); }
});
$('statsTxt').textContent = statsLine();
if (window.JumiBoard) JumiBoard.init({ game: 'night-market', mount: '#endOv', before: '#boardMount', score: () => L.score(SIM.s) });

// 測試鉤子：懂機制的 bot 打完一局，Playwright 驗證用
window.__NM = { state: () => SIM.s, start: (m) => SIM.start(m),
  autoplay(m) {
    SIM.start(m || mode);
    let guard = 0;
    while (!SIM.s.over && guard++ < 30 * 60) { L.step(SIM.s, botInput(SIM.s), 1 / 30); SIM.s.events.length = 0; }
    SIM.endGame();
    const s = SIM.s;
    return { mode: s.mode, win: s.win, score: L.score(s), kicks: s.kicks,
      collected: L.collectedCount(s), rare: L.rareCount(s), reason: s.reason, time: s.t,
      endText: $('endTxt')?.textContent || '' };
  } };
