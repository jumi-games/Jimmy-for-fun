// @ts-check
// 冰箱門關好！pixel 翻修 — plan.json 給廚房構成，引擎算光（deferred 2D light + palette snap）。
// 玩法沿用舊版：30 秒守室溫、門先抖預警再開、點任何地方砰關門、罐頭滾出撿不撿。
// 核心光源是冰箱內冷光：門開合直接控制 point light 強度與半徑，冷光溢出照地板與焗米。
import plan from './plan.json' with { type: 'json' };
import {
  createApp, STEP, setFrame, withUrlEnv, bakeScene, blockoutScene, planGrid, Z,
  rampFrom, buildPalette, registerPalette, hexToLinear, mixRamps,
  shapeMask, shapeFn, shapeRect, formRelief, formPlane, formFlat, patternOf, paintSurface,
  createCamera, createQuadruped, makeStyle,
} from './engine/pixelcore.js';

const [W, H] = plan.size, S = setFrame(W, H), px = S.px;
const PLAY = (plan.planes.find((/** @type {any} */ p) => p.depth === 0 && p.name !== 'sky') ?? {}).name;
const isSlab = (s) => s.plane === PLAY && s.material?.cast === 'slab' && s.figure !== true;
const B = blockoutScene(plan, { view: [W, H], figures: false });
const ART = blockoutScene({ ...plan, shapes: plan.shapes.filter((/** @type {any} */ s) => !isSlab(s)) }, { view: [W, H], figures: false });
const GRID = planGrid(plan, [W, H], { slopes: true });
const slab = plan.shapes.filter(isSlab)[0];
const GROUND = (slab && plan.palette.ramps[slab.material.ramp]) || [0x2e2118, 0x4a3626, 0x6a4e36, 0x8a6a4a, 0xa8895e];
const GBODY = Math.min(GROUND.length - 2, Math.max(1, slab?.material.body ?? GROUND.length >> 1));

// 焗米：橘白貓，雙眼霧程度不同（近眼整顆奶霧、遠眼小塊霧），不穿衣服
const COAT = rampFrom([0x5a2c10, 0xa85418, 0xe07a1f, 0xf6a03c, 0xffc98a], 6);
const BELLY = rampFrom([0x8a7a68, 0xcbb9a0, 0xf3e6d0, 0xfff7e6], 5);
const CAN = rampFrom([0x4a4a52, 0x9aa0a8, 0xd8dde2, 0xf1fa8c], 5);
const DOOR = rampFrom([0x39506e, 0x6f9cc0, 0xa8cbe8, 0xd8ecfa, 0xf4fbff], 6);
const coldCore = hexToLinear(0xbfeaff).map((c) => c * 3);
registerPalette('plan', buildPalette({ colors: B.colors, ramps: [COAT, BELLY, CAN, DOOR,
  rampFrom([0x9db8d8, 0xdbeafe, 0xf8fafc], 3), rampFrom([0x9e3d5c, 0xe77a9b, 0xffc2d1], 3),
  ...mixRamps([COAT.slice(1, 5), BELLY.slice(1, 4), DOOR.slice(1, 5), GROUND.slice(1, 4)], [coldCore],
    { steps: 5, from: 0, to: 1, fill: [0.04, 0.05, 0.09], litClamp: 0.8 })] }));

const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', areas: [], bloom: { halo: 0.35 }, lights: { dither: 0.02 },
  sky: { top: [0.03, 0.05, 0.12], bottom: [0.07, 0.10, 0.22] }, litClamp: 0.8 }));

const ground = { name: 'ground', paint(ctx) {
  const P = ctx.layers.surface, s = ctx.surface, seed = ctx.seed;
  const body = shapeMask(s.solid, s.w, s.h), crust = shapeFn(0, 0, s.w, s.h, (x, y) => (s.solid[y * s.w + x] && s.up[y * s.w + x] <= 2 ? 1 : 0));
  paintSurface(P, body, formRelief({ surface: s, round: px(8), bumps: [[0.02 / S.k, S.len(9)], [0.06 / S.k, S.len(4)]], seed }),
    { ramp: GROUND, body: GBODY, pattern: patternOf('courses', { cell: [px(42), px(7)], seed: seed + 1 }), wear: 0.3, occ: 255, seed: seed + 1,
      reflect: 0.45, gloss: 0.7 }, { z: Z.SURFACE });
  paintSurface(P, crust, formPlane({ pitch: 58 }), { ramp: GROUND, body: GBODY + 1, occ: 255, reflect: 0.5, gloss: 0.75 }, { z: Z.SURFACE, ztest: false });
} };

// 細節 stage：冰箱內食物/層架、流理台水壺爐台、吊櫃瓶罐、窗框星星——畫進各 plane 自己的 px
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const FOOD = [0xe4571d, 0xffd23f, 0x7bc47f, 0xff6b9d, 0xf3e6d0, 0x8ec9ef].map((c) => rampFrom([c, 0xffffff], 3));
const reliefRect = (layer, x, y, w, h, mat, z) => { const sh = shapeRect(x, y, w, h);
  paintSurface(layer, sh, formRelief({ shape: sh, round: 4 }), mat, { z, ztest: false }); };
const detail = { name: 'detail', paint(ctx) {
  const R = seeded(20261219);
  const mid = ctx.layers.mid, far = ctx.layers.far, surf = ctx.layers.surface;
  // 冰箱內部（x 28–154, y 73–390）：層架 + 食物塊，emis 讓它自己亮，門關時被門板蓋住
  for (let shelf = 0; shelf < 4; shelf++) { const y = 163 + shelf * 79;
    paintSurface(surf, shapeRect(30, y, 122, 4), formFlat(), { ramp: DOOR, body: 2, emis: 30, occ: 0 }, { z: 0.52, ztest: false });
    for (let i = 0; i < 5; i++) { const fx = 36 + i * 24 + Math.floor(R() * 6), fh = 16 + Math.floor(R() * 22), fw = 12 + Math.floor(R() * 8);
      reliefRect(surf, fx, y - fh, fw, fh, { ramp: FOOD[Math.floor(R() * FOOD.length)], body: 1, emis: 18, occ: 0 }, 0.51); } }
  // 冰箱內燈條（核心光源的身體）
  paintSurface(surf, shapeRect(78, 91, 30, 6), formFlat(), { ramp: rampFrom([0xbfeaff, 0xffffff], 3), body: 2, emis: 125, occ: 0 }, { z: 0.5, ztest: false });
  // 窗框十字 + 星星
  paintSurface(far, shapeRect(220, 28, 4, 140), formFlat(), { ramp: DOOR, body: 0, occ: 0 }, { z: 0.9, ztest: false });
  paintSurface(far, shapeRect(188, 96, 70, 4), formFlat(), { ramp: DOOR, body: 0, occ: 0 }, { z: 0.9, ztest: false });
  for (let i = 0; i < 26; i++) paintSurface(far, shapeRect(190 + Math.floor(R() * 64), 33 + Math.floor(R() * 130), 2, 2), formFlat(),
    { ramp: BELLY, body: 3, emis: 26, occ: 0 }, { z: 0.92, ztest: false });
  // 吊櫃瓶罐
  for (let i = 0; i < 6; i++) { const jx = 176 + i * 15, jh = 12 + Math.floor(R() * 8);
    reliefRect(far, jx, 194 - jh, 9, jh, { ramp: FOOD[i % FOOD.length], body: 1, emis: 6, occ: 0 }, 0.8); }
  // 流理台：水壺 + 爐台 + 掛鍋
  reliefRect(mid, 196, 306, 26, 24, { ramp: CAN, body: 2, occ: 0 }, 0.6);
  paintSurface(mid, shapeRect(204, 294, 10, 10), formFlat(), { ramp: CAN, body: 1, occ: 0 }, { z: 0.6, ztest: false });
  paintSurface(mid, shapeRect(232, 327, 30, 6), formFlat(), { ramp: CAN, body: 0, occ: 0 }, { z: 0.6, ztest: false });
  paintSurface(mid, shapeRect(238, 271, 18, 18), formFlat(), { ramp: CAN, body: 1, occ: 0 }, { z: 0.62, ztest: false });
  paintSurface(mid, shapeRect(245, 250, 4, 18), formFlat(), { ramp: CAN, body: 0, occ: 0 }, { z: 0.62, ztest: false });
} };

const FOGEYE = rampFrom([0x9db8d8, 0xdbeafe, 0xf8fafc], 3);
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
const Q = createQuadruped({ L: 62, girth: 0.76, coat: COAT, belly: BELLY, dark: BELLY, outline: 0x2a1408, legs: 0.2, neck: 0.02, snout: 0.04, headSize: 0.42, tailW: 0.13, tailLen: 0.78, ears: 'none', name: 'jumi', ...catParts });

const $ = (id) => document.getElementById(id);
const START_TEMP = 29, DEAD_TEMP = 11, GAME_LEN = 30;
const OPEN_LINES = ['喵？！門！', '冷冷冷冷！', '我的被窩！', '誰開的！喵！', '耳朵要結冰了！'];
const CLOSE_LINES = ['砰。好。', '關好。喵。', '守住了！', '再開我咬你。喵。'];

/* ---------- WebAudio 合成音（沿用舊版） ---------- */
let AC = null, windNodes = null;
function audio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function squeak() { const ac = audio(); if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth';
  o.frequency.setValueAtTime(1400, ac.currentTime); o.frequency.exponentialRampToValueAtTime(2300, ac.currentTime + .18);
  o.frequency.exponentialRampToValueAtTime(1100, ac.currentTime + .34);
  g.gain.setValueAtTime(.0001, ac.currentTime); g.gain.exponentialRampToValueAtTime(.05, ac.currentTime + .05);
  g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .36); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .4); }
function slam() { const ac = audio(); if (!ac) return; const t = ac.currentTime;
  const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine';
  o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(45, t + .22);
  g.gain.setValueAtTime(.6, t); g.gain.exponentialRampToValueAtTime(.0001, t + .28);
  o.connect(g).connect(ac.destination); o.start(); o.stop(t + .3);
  const len = ac.sampleRate * .12, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource(); src.buffer = buf;
  const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
  const ng = ac.createGain(); ng.gain.value = .5; src.connect(f).connect(ng).connect(ac.destination); src.start(); }
function meow(happy) { const ac = audio(); if (!ac) return; const t = ac.currentTime;
  const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
  o.type = 'triangle'; f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 1.2;
  const base = happy ? 720 : 520;
  o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * 1.5, t + .12);
  o.frequency.exponentialRampToValueAtTime(base * .8, t + .34);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.22, t + .06);
  g.gain.exponentialRampToValueAtTime(.0001, t + .38); o.connect(f).connect(g).connect(ac.destination); o.start(); o.stop(t + .42); }
function windStart() { const ac = audio(); if (!ac || windNodes) return;
  const len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 600; f.Q.value = .6;
  const g = ac.createGain(); g.gain.setValueAtTime(.0001, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(.16, ac.currentTime + .15);
  src.connect(f).connect(g).connect(ac.destination); src.start(); windNodes = { src, g }; }
function windStop() { if (!windNodes || !AC) return; const { src, g } = windNodes; windNodes = null;
  g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + .12); setTimeout(() => { try { src.stop(); } catch (e) {} }, 180); }

function createSim(app) {
  const seed = app.seed, R = seeded(seed ^ 0x51ab);
  const cam = createCamera({ viewW: W, viewH: H, seed });
  cam.setScene({ pxW: W, pxH: H }); cam.snap({ x: W / 2, y: H / 2, w: 1, h: 1 });
  const sim = { cam, state: 'menu', door: 'closed', openness: 0, temp: START_TEMP, timeLeft: GAME_LEN, elapsed: 0,
    closes: 0, cansGot: 0, openTime: 0, nextWarnAt: 1.4, warnEndsAt: 0, can: null, bubbleT: 0, shake: 0, lastWin: false,
    difficulty() { return Math.min(1, sim.elapsed / GAME_LEN); },
    scheduleNext() { const d = sim.difficulty();
      sim.nextWarnAt = sim.elapsed + (1.6 - 0.8 * d) + R() * (0.6 - 0.25 * d); },
    say(text, ms = 1100) { const b = $('bubble'); if (!b) return; b.textContent = text; b.classList.add('show'); sim.bubbleT = ms / 1000; },
    setDoor(next) { sim.door = next;
      const banner = $('doorBanner');
      if (banner) { banner.textContent = next === 'warn' ? '門在抖！快按住它！' : '門開了！點畫面關門！';
        banner.classList.toggle('show', next !== 'closed' && sim.state === 'play');
        banner.classList.toggle('open', next === 'open'); }
      if (next === 'warn') squeak();
      if (next === 'open') { windStart(); sim.say(OPEN_LINES[Math.floor(R() * OPEN_LINES.length)]);
        if (!sim.can && R() < 0.34) sim.spawnCan(); }
      if (next === 'closed') windStop(); },
    spawnCan() { sim.can = { x: 60, y: 457, vx: 55 + R() * 50, vy: -30, rot: 0, rest: 0, got: 0 }; },
    closeDoor() { if (sim.state !== 'play' || sim.door === 'closed') return;
      const wasOpen = sim.door === 'open'; sim.setDoor('closed'); sim.closes++; slam(); sim.shake = 0.22;
      if (wasOpen) { sim.temp = Math.min(START_TEMP, sim.temp + 0.2);
        if (R() < 0.4) sim.say(CLOSE_LINES[Math.floor(R() * CLOSE_LINES.length)], 800); }
      sim.scheduleNext(); sim.hud(); },
    tap(wx, wy) { if (sim.state !== 'play') return;
      const c = sim.can;
      if (c && !c.got && Math.hypot(wx - c.x, wy - c.y) < 26) { // 撿罐頭：門還開著，室溫照掉
        c.got = 0.001; sim.cansGot++; meow(true); sim.say('罐頭！喵喵喵！', 900); sim.hud(); return; }
      sim.closeDoor(); },
    start() { audio(); sim.state = 'play'; sim.temp = START_TEMP; sim.timeLeft = GAME_LEN; sim.elapsed = 0;
      sim.closes = 0; sim.cansGot = 0; sim.openTime = 0; sim.can = null; sim.nextWarnAt = 1.4;
      sim.setDoor('closed'); $('startOv')?.classList.add('hidden'); $('endOv')?.classList.add('hidden');
      sim.say('守門開始！喵！', 1000); sim.hud(); },
    end(froze) { sim.state = 'end'; sim.lastWin = !froze; sim.setDoor('closed'); sim.hud();
      try { window.JumiPlay?.complete(); } catch (e) {}
      const t = Math.max(DEAD_TEMP, sim.temp);
      if ($('endTitle')) { $('endTitle').textContent = froze ? '凍成冰棒了！' : '守住了！';
        $('finalTemp').innerHTML = t.toFixed(1) + '<small>°C</small>';
        const verdict = froze ? '' : t >= 26 ? '冰箱門？不存在的。被窩是暖的，罐頭是我的。喵！'
          : t >= 21 ? '冷風進來一點點，我蹭蹭就暖了。喵。'
          : t >= 16 ? '耳朵涼涼的……但還活著。喵。' : '差一點就變冷凍焗米。喵嗚。';
        $('endText').innerHTML = (froze
          ? `<b>死因：室溫掉到 11°C</b>——門累計開了約 ${sim.openTime.toFixed(1)} 秒，冷空氣把廚房灌滿，焗米凍成冰棒。<br>下次門一抖就先關，罐頭等門關好再撿。<br>` : verdict + '<br>')
          + `砰地關門 <b>${sim.closes} 次</b> · 撿到罐頭 <b>${sim.cansGot} 顆</b> · 門累計開了 ${sim.openTime.toFixed(1)} 秒`;
        $('endOv').classList.remove('hidden'); }
      meow(!froze); },
    hud() { if (!$('tempPill')) return;
      $('tempPill').innerHTML = sim.temp.toFixed(1) + '<small>°C</small>';
      $('tempPill').classList.toggle('danger', sim.temp < 16);
      $('tempPill').classList.toggle('cold', sim.temp >= 16 && sim.temp < 21);
      $('tempLabel').textContent = sim.door === 'open' ? '冷空氣灌進來！室溫在掉！' : sim.door === 'warn' ? '門在抖……要開了！' : '室溫・守住它！';
      $('timer').textContent = Math.ceil(sim.timeLeft) + ' 秒';
      $('cans').textContent = '罐頭 × ' + sim.cansGot;
      const vig = $('coldVig'); if (vig) vig.style.opacity = sim.door === 'open' ? '1' : '0'; },
    step(dt) {
      // 門開合動畫：openness 朝目標彈簧移動（整數 px 在 render 取整）
      const target = sim.door === 'open' ? 1 : sim.door === 'warn' ? 0.08 + Math.abs(Math.sin(sim.elapsed * 40)) * 0.05 : 0;
      sim.openness += (target - sim.openness) * Math.min(1, dt * (sim.door === 'closed' ? 18 : 10));
      if (sim.shake > 0) sim.shake -= dt;
      if (sim.bubbleT > 0) { sim.bubbleT -= dt; if (sim.bubbleT <= 0) $('bubble')?.classList.remove('show'); }
      const c = sim.can;
      if (c) { if (c.got) { c.got += dt * 2.6; c.x += (212 - c.x) * dt * 7; c.y += (476 - c.y) * dt * 7; c.rot += dt * 9;
          if (c.got > 1) sim.can = null; }
        else { c.vy += 320 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vx * dt * 0.06;
          if (c.y > 511) { c.y = 511; c.vy *= -0.35; c.vx *= 0.82; if (Math.abs(c.vy) < 18) c.vy = 0; }
          if (c.x > 168) { c.x = 168; c.vx *= -0.4; }
          c.rest += dt; if (c.rest > 4.2) sim.can = null; } }
      if (sim.state !== 'play') return;
      sim.elapsed += dt; sim.timeLeft = Math.max(0, GAME_LEN - sim.elapsed);
      if (sim.door === 'closed' && sim.elapsed >= sim.nextWarnAt) {
        sim.setDoor('warn'); sim.warnEndsAt = sim.elapsed + (0.75 - 0.3 * sim.difficulty());
      } else if (sim.door === 'warn' && sim.elapsed >= sim.warnEndsAt) sim.setDoor('open');
      if (sim.door === 'open') { sim.openTime += dt; sim.temp -= dt * (1.05 + 1.0 * sim.difficulty()); }
      sim.hud();
      if (sim.temp <= DEAD_TEMP) { sim.temp = DEAD_TEMP; sim.end(true); }
      else if (sim.timeLeft <= 0) sim.end(false);
    } };
  sim.hud();
  if (app.param('auto', false)) sim.state = 'play';
  if (app.param('open', false)) { sim.state = 'play'; sim.setDoor('open'); sim.openness = 1; }
  return sim;
}

let SIM = null;
function level(app) {
  const baked = bakeScene({ grid: GRID, layers: B.stack.layers, stages: [ground, ...ART.stages, detail], view: [W, H], size: B.size, seed: B.seed });
  const sim = createSim(app); SIM = sim;
  const doorStyle = makeStyle({ z: 0.30, emis: 0, emisGI: 0 });
  const canStyle = makeStyle({ z: 0.36, emis: 22, emisGI: 0 });
  const blanketStyle = makeStyle({ z: 0.34, emis: 0, emisGI: 0 });
  const mistStyle = makeStyle({ z: 0.32, emis: 34, emisGI: 0 });
  return { camera: sim.cam,
    enter() { app.renderer.setEnvironment(ENV); app.renderer.preloadPalette('plan'); app.setLayers(baked);
      app.renderer.setAutoQuality?.(true); },
    update(dt) { sim.step(dt); },
    time(t) { sim.start(); for (let i = 0, n = Math.round(t / STEP); i < n; i++) sim.step(STEP); },
    render(r) {
      const t = r.time, open = sim.openness;
      const shakeX = sim.shake > 0 ? Math.round(Math.sin(t * 90) * 2 * sim.shake * 4) : 0;
      // 毯子窩（焗米坐上面）
      r.batch.style(blanketStyle);
      r.batch.ellipse(214 + shakeX, 523, 46, 15, 0, 0xc2501e);
      r.batch.ellipse(214 + shakeX, 518, 42, 13, 0, 0xe4571d);
      r.batch.ellipse(214 + shakeX, 516, 34, 10, 0, 0xf2762e);
      // 冰箱門：鉸鏈在左，開門時門板透視縮窄往左翻；門縫冷光線隨 openness 變亮變寬
      const fx = 24 + shakeX, fy = 72, fw = 136, fh = 396;
      const doorW = Math.max(10, Math.round(fw * (1 - open * 0.88)));
      const skew = Math.round(open * 14);
      r.batch.style(doorStyle);
      r.batch.quad(fx, fy + skew, fx + doorW, fy, fx + doorW, fy + fh, fx, fy + fh - skew, DOOR[2]);
      r.batch.quad(fx + 4, fy + skew + 4, fx + doorW - 3, fy + 4, fx + doorW - 3, fy + fh - 4, fx + 4, fy + fh - skew - 4, DOOR[3]);
      // 冷凍/冷藏分界 + 門把 + 磁鐵（門開時跟著縮窄）
      const splitY = fy + Math.round(fh * 0.34);
      r.batch.rect(fx + 3, splitY, Math.max(4, doorW - 6), 4, DOOR[1]);
      if (doorW > 26) { r.batch.rect(fx + doorW - 12, fy + 175, 6, 107, DOOR[0]);
        r.batch.rect(fx + doorW - 11, fy + 180, 3, 40, 0xffd23f);
        const magnets = [[0.22, 0.52, 0xffd23f], [0.4, 0.64, 0xff6b9d], [0.24, 0.78, 0x7fd0ff], [0.55, 0.2, 0xe4571d]];
        for (const [mx, my, mc] of magnets) r.batch.ellipse(fx + Math.round(doorW * mx), fy + Math.round(fh * my), 5, 5, 0, mc); }
      // 門縫光：關門時 2px 微光，開門時整片溢出（emis，不餵光；真光在下面 addLight）
      r.batch.style(mistStyle);
      const slitW = 2 + Math.round(open * 10);
      r.batch.rect(fx + doorW, fy + 6, slitW, fh - 12, 0xdff4ff);
      // 冷氣霧：門開時往外飄的冷霧塊（整數 px、共用相位）
      if (open > 0.25) for (let i = 0; i < 14; i++) {
        const ph = (t * 0.35 + i * 0.173) % 1;
        const mx = Math.round(fx + doorW + 14 + ph * 120), my = Math.round(140 + (i * 61) % 327 + Math.sin(t * 2 + i) * 4 + ph * 46);
        const mr = 3 + Math.round(ph * 6);
        r.batch.ellipse(mx, my, mr, Math.max(2, mr >> 1), 0, i % 3 ? 0x7fa8c8 : 0xa8cbe8); }
      // 罐頭
      const c = sim.can;
      if (c) { const s = c.got ? Math.max(0.3, 1 - c.got * 0.7) : 1, cw = Math.round(15 * s), ch = Math.round(19 * s);
        r.batch.style(canStyle);
        r.batch.rect(Math.round(c.x - cw / 2), Math.round(c.y - ch / 2), cw, ch, CAN[1]);
        r.batch.rect(Math.round(c.x - cw / 2), Math.round(c.y - ch / 2), Math.max(2, cw >> 2), ch, CAN[3]);
        r.batch.ellipse(Math.round(c.x), Math.round(c.y - ch / 2), cw / 2, 3, 0, CAN[3]);
        r.batch.rect(Math.round(c.x - cw / 2), Math.round(c.y - 3 * s), cw, Math.round(7 * s), 0xe85d04); }
      // 焗米：坐毯子上盯冰箱，門開冷到發抖、歪頭看
      const shiver = sim.door === 'open' ? Math.round(Math.sin(t * 55) * 1.4) : 0;
      Q.pose.mode = 'sit'; Q.pose.turn = -1; Q.pose.tail = Math.sin(t * 2.4) * 0.7;
      Q.pose.head = sim.door === 'warn' ? 0.5 : sim.door === 'open' ? -0.3 : 0.15 + Math.sin(t * 0.9) * 0.1;
      Q.build(); Q.draw(r, 192 + shiver + shakeX, 521, Z.ACTOR, 'jumi');
      // 核心光源：冰箱內冷光。關門=門縫微光；預警閃爍；開門全開溢出照地/照貓/照流理台
      const flick = sim.door === 'warn' ? 0.5 + Math.abs(Math.sin(t * 34)) * 0.9 : 1;
      const intensity = (0.38 + open * 1.15) * flick;
      r.addLight({ x: 96, y: 270, color: hexToLinear(0xbfeaff), intensity, radius: 165 + open * 125, kind: 'point' });
      r.addLight({ x: 222, y: 98, color: hexToLinear(0x8fb8ff), intensity: 0.45, radius: 130, kind: 'point' }); // 窗邊月光
      r.addLight({ x: 247, y: 330, color: hexToLinear(0xffb36b), intensity: 0.34, radius: 115, kind: 'point' }); // 爐台小火暖光
    },
    inspect() { return { state: sim.state, door: sim.door, openness: +sim.openness.toFixed(2), temp: +sim.temp.toFixed(1),
      timeLeft: Math.ceil(sim.timeLeft), closes: sim.closes, cans: sim.cansGot, openTime: +sim.openTime.toFixed(1),
      can: !!sim.can, warnings: [...B.warnings], regions: B.regions.length }; },
    boxes() { return [{ name: 'jumi', role: 'hero', x: 184, y: 450, w: 64, h: 72 },
      { name: 'fridge-door', x: 24, y: 72, w: 136, h: 396 }]; },
  };
}

const canvas = document.getElementById('view');
function fitScale() { const r = canvas.getBoundingClientRect();
  return Math.max(0.1, Math.min(r.width / W, r.height / H)); }
const app = await createApp({ canvas, width: W, height: H, seed: B.seed, scenes: { level }, initial: 'level',
  input: { preset: 'platformer' }, rendererOptions: { depth: B.stack.depth, quality: 'low', letterbox: [0.04, 0.06, 0.14], scale: fitScale() }, audio: { manifest: {}, storageKey: 'fridge-door.audio' } });
const page = globalThis.__px;
if (page) { page.lights = () => [{ name: 'fridge-cold', x: 96, y: 270, emis: 125 }]; }
app.start(); canvas.focus();
const refit = () => app.renderer.setScale(fitScale());
addEventListener('resize', refit); addEventListener('orientationchange', () => setTimeout(refit, 60));
window.visualViewport?.addEventListener('resize', refit); refit();

// 輸入：點任何地方關門；點到罐頭先撿（門還開著）
$('stage').addEventListener('pointerdown', (ev) => {
  if (!SIM || SIM.state !== 'play') return;
  if (ev.target.closest('.overlay')) return;
  const r = canvas.getBoundingClientRect();
  SIM.tap((ev.clientX - r.left) / r.width * W, (ev.clientY - r.top) / r.height * H);
});
window.addEventListener('keydown', (ev) => {
  if (ev.code === 'Space' || ev.code === 'Enter') { ev.preventDefault();
    if (SIM?.state === 'play') SIM.closeDoor(); else SIM?.start(); }
});
$('startBtn')?.addEventListener('click', () => SIM.start());
$('againBtn')?.addEventListener('click', () => SIM.start());
$('shareBtn')?.addEventListener('click', async () => {
  const t = Math.max(DEAD_TEMP, SIM.temp).toFixed(1);
  const text = `冰箱門要開了！我幫焗米守住 ${t}°C、砰地關門 ${SIM.closes} 次、撿到 ${SIM.cansGot} 顆罐頭${SIM.lastWin ? '' : '，最後凍成冰棒'}。你守得住嗎？喵！`;
  const url = 'https://jumi-games.pages.dev/games/fridge-door/?utm_source=share&utm_medium=endcard&utm_campaign=fridge-door';
  try { if (window.JumiShare) { const r = await JumiShare.share({ text, medium: 'endcard', campaign: 'fridge-door' });
      toast(r === 'cancelled' ? '沒分享也沒關係' : '戰報送出去了'); }
    else if (navigator.share) await navigator.share({ title: '冰箱門關好！', text, url });
    else { await navigator.clipboard.writeText(text + ' ' + url); toast('戰報複製好了'); } }
  catch (e) { if (e?.name !== 'AbortError') toast('分享失敗，再試一次'); } });
function toast(s) { const e = $('toast'); if (!e) return; e.textContent = s; e.classList.add('show');
  setTimeout(() => e.classList.remove('show'), 1800); }
window.__fridge = { start: () => SIM.start(), tap: (x, y) => SIM.tap(x, y),
  state: () => SIM && ({ state: SIM.state, door: SIM.door, openness: +SIM.openness.toFixed(2), temp: +SIM.temp.toFixed(1),
    closes: SIM.closes, cans: SIM.cansGot, timeLeft: Math.ceil(SIM.timeLeft), openTime: +SIM.openTime.toFixed(1),
    viewFill: canvas.getBoundingClientRect().width ? +(app.renderer.layout.w / canvas.getBoundingClientRect().width).toFixed(3) : 0,
    endText: document.getElementById('endText')?.textContent || '' }) };
