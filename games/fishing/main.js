// @ts-check
// 焗米抓魚高手（翻修版）— plan.json 給畫面構成，引擎算光（黎明水面反射 gloss + 平面分層 haze）。
// 玩法保留舊版：90 秒、浮標晃 0.5 秒預告→沉下 1.5 秒內拉竿、金魚 10／鯉魚 30／
// 金色大魚 100（每局一次，第 3–7 次咬鉤）、連中 3 條起每條 +10、太早拉只警告、
// 太晚魚跑連擊歸零。失敗原因分開計數，結算點名最大漏分處。
import plan from './plan.json' with { type: 'json' };
import {
  createApp, STEP, setFrame, withUrlEnv, bakeScene, blockoutScene, Z,
  rampFrom, buildPalette, registerPalette, hexToLinear, mixRamps,
  shapeRect, shapeFn, formFlat, paintSurface, createQuadruped, createCamera, makeStyle,
} from './engine/pixelcore.js';

const [W, H] = plan.size; setFrame(W, H);
const B = blockoutScene(plan, { view: [W, H], figures: false });

// 焗米：橘白貓，雙眼霧程度不同（近眼整顆奶霧、遠眼小塊霧），不穿衣服
const COAT = rampFrom([0x5a2c10, 0xa85418, 0xe07a1f, 0xf6a03c, 0xffc98a], 6);
const BELLY = rampFrom([0x8a7a68, 0xcbb9a0, 0xf3e6d0, 0xfff7e6], 5);
const FOGEYE = rampFrom([0x9db8d8, 0xdbeafe, 0xf8fafc], 3);
const FISH_RAMPS = {
  goldfish: rampFrom([0x7a2c10, 0xc2541e, 0xf07a2c, 0xffa53c], 5),
  carp: rampFrom([0x2c3a4a, 0x4a6a7a, 0x7aa8b4, 0xb4d8dc], 5),
  golden: rampFrom([0x8a5a00, 0xd8a00c, 0xffd23c, 0xfff3a8], 5),
};
const sunCore = hexToLinear(0xffa53c).map((c) => c * 2.2);
registerPalette('plan', buildPalette({ colors: B.colors,
  ramps: [COAT, BELLY, FOGEYE, rampFrom([0x9e3d5c, 0xe77a9b, 0xffc2d1], 3), ...Object.values(FISH_RAMPS),
    ...mixRamps([COAT.slice(1, 5), BELLY.slice(1, 4)], [sunCore], { steps: 5, from: 0, to: 1, fill: [0.06, 0.05, 0.09], litClamp: 0.8 })] }));

const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', areas: [], bloom: { halo: 0.12 },
  lights: { dither: 0.02 }, sky: { top: [0.10, 0.09, 0.28], bottom: [0.98, 0.62, 0.42] }, litClamp: 0.8 }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// 細節 stage：殘星、鳥影、荷葉、蘆葦穗、棧道釘痕——畫進各 plane 自己的 px
const STAR = rampFrom([0x8a8ac2, 0xd8d8f2], 3), DARK = rampFrom([0x1c1a3a, 0x322e5e], 3);
const LILY = rampFrom([0x1c4028, 0x2e6a3c, 0x4d9455], 4), CATTAIL = rampFrom([0x3a2415, 0x6a4426], 3);
const detail = { name: 'detail', paint(ctx) {
  const R = seeded(20261219), sky = ctx.layers.sky, surf = ctx.layers.surface, fore = ctx.layers.fore, mid = ctx.layers.mid, far = ctx.layers.far;
  for (let i = 0; i < 46; i++) { const x = Math.floor(R() * W), y = Math.floor(R() * 92);
    if (R() < 0.75) paintSurface(sky, shapeRect(x, y, 2, 2), formFlat(), { ramp: STAR, body: 1, emis: 26, occ: 0 }, { z: 0.95, ztest: false }); }
  for (const [bx, by, s] of [[52, 58, 7], [78, 44, 5], [196, 38, 6], [222, 54, 4]]) {
    const bird = shapeFn(bx - s, by - 3, s * 2, 7, (x, y) => Math.abs(y - (by - Math.abs(x - bx) * 0.45)) < 1.1 ? 1 : 0);
    paintSurface(sky, bird, formFlat(), { ramp: DARK, body: 0, occ: 0 }, { z: 0.94, ztest: false }); }
  for (let i = 0; i < 26; i++) { const x = Math.floor(R() * W), y = 196 + Math.floor(R() * 18), r = 7 + Math.floor(R() * 9);
    const crown = shapeFn(x - r, y - r, r * 2, r * 2, (px2, py2) => ((px2 - x) ** 2 + (py2 - y) ** 2 < r * r) ? 1 : 0);
    paintSurface(mid, crown, formFlat(), { ramp: LILY, body: 1 + (i % 2), occ: 0 }, { z: 0.66, ztest: false }); }
  for (let i = 0; i < 40; i++) { const x = Math.floor(R() * W), y = 132 + Math.floor(R() * 60);
    paintSurface(far, shapeRect(x, y, 5, 2), formFlat(), { ramp: STAR, body: 0, occ: 0 }, { z: 0.9, ztest: false }); }
  for (const [lx, ly, lr] of [[168, 402, 13], [226, 438, 16], [138, 452, 11], [248, 356, 9]]) {
    const pad = shapeFn(lx - lr, ly - 4, lr * 2, 9, (x, y) => (((x - lx) / lr) ** 2 + ((y - ly) / 4) ** 2 < 1 && !(x > lx && Math.abs(y - ly) < 1.4)) ? 1 : 0);
    paintSurface(surf, pad, formFlat(), { ramp: LILY, body: 1, occ: 0 }, { z: 0.42, ztest: false }); }
  for (let i = 0; i < 9; i++) { const x = 4 + Math.floor(R() * 18), y = 356 + Math.floor(R() * 60);
    paintSurface(fore, shapeRect(x, y, 3, 12), formFlat(), { ramp: CATTAIL, body: 1, occ: 0 }, { z: 0.2, ztest: false }); }
  for (let i = 0; i < 7; i++) { const x = 248 + Math.floor(R() * 18), y = 340 + Math.floor(R() * 70);
    paintSurface(fore, shapeRect(x, y, 3, 12), formFlat(), { ramp: CATTAIL, body: 1, occ: 0 }, { z: 0.2, ztest: false }); }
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
const Q = createQuadruped({ L: 58, girth: 0.76, coat: COAT, belly: BELLY, dark: BELLY, outline: 0x2a1408,
  legs: 0.2, neck: 0.02, snout: 0.04, headSize: 0.42, tailW: 0.13, tailLen: 0.78, ears: 'none', name: 'jumi', ...catParts });
const CAT_X = 66, DOCK_Y = 310;

const FISH = { goldfish: { name: '金魚', points: 10 }, carp: { name: '鯉魚', points: 30 }, golden: { name: '金色大魚', points: 100 } };
const TOTAL = 90, WOBBLE_T = 0.5, BITE_T = 1.5;
const $ = (id) => document.getElementById(id);
let audio = null;
function beep(f, d = 0.09, type = 'triangle', vol = 0.14) { try {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  const o = audio.createOscillator(), g = audio.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(vol, audio.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + d);
  o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + d); } catch (e) {} }
const sndSplash = () => { beep(300, 0.12, 'sine', 0.1); setTimeout(() => beep(210, 0.15, 'sine', 0.09), 90); };
const sndCatch = () => [660, 880, 1320].forEach((f, i) => setTimeout(() => beep(f, 0.14, 'triangle', 0.16), i * 90));
const sndEscape = () => beep(170, 0.28, 'sawtooth', 0.07);

function createSim(app) {
  const R = seeded((app.seed ^ 0x51ab) >>> 0);
  const cam = createCamera({ viewW: W, viewH: H, seed: app.seed });
  const sim = { cam, state: 'menu', sub: 'idle', t: 0, timeLeft: TOTAL, score: 0, combo: 0, maxCombo: 0,
    caught: 0, bites: 0, goldenBiteAt: 0, goldenDone: false, goldenMissed: false, curFish: null,
    fails: { early: 0, late: 0, idle: 0 }, bob: { x: 196, y: 322 }, ripples: [], fly: null, splash: [],
    shadows: [{ x: 40, y: 368, v: 13, s: 1 }, { x: 230, y: 416, v: -10, s: 1.3 }, { x: 120, y: 448, v: 8, s: 0.8 }],
    happyT: 0, toastT: 0, lastWin: false,
    toast(s, pri) { const e = $('toast'); if (e) { e.textContent = s; e.classList.add('show'); } sim.toastT = pri ? 2.4 : 1.5; },
    prompt(s, hot) { const e = $('prompt'); if (e) { e.textContent = s; e.classList.toggle('hot', !!hot); }
      $('reelBtn')?.classList.toggle('ready', !!hot); },
    hud() { if (!$('score')) return;
      $('score').textContent = sim.score + ' 分'; $('timer').textContent = Math.ceil(sim.timeLeft) + ' 秒';
      $('combo').textContent = '連擊 ' + sim.combo; $('caught').textContent = sim.caught + ' 條';
      const bar = $('timeFill'); if (bar) bar.style.width = (sim.timeLeft / TOTAL * 100) + '%';
      $('timer')?.classList.toggle('danger', sim.state === 'play' && sim.timeLeft <= 10); },
    placeBobber() { sim.bob.x = Math.round(152 + R() * 96); sim.bob.y = Math.round(268 + R() * 118); },
    ripple(x, y, big) { sim.ripples.push({ x, y, t: 0, big: !!big }); },
    pickFish() { sim.bites++;
      if (sim.bites === sim.goldenBiteAt && !sim.goldenDone) { sim.goldenDone = true; return 'golden'; }
      return R() < 0.6 ? 'goldfish' : 'carp'; },
    schedule(first) { sim.sub = 'idle'; sim.t = first ? 1.5 + R() : 2 + R() * 2.5; sim.prompt('等魚上鉤…看浮標'); },
    start() { sim.state = 'play'; sim.timeLeft = TOTAL; sim.score = 0; sim.combo = 0; sim.maxCombo = 0;
      sim.caught = 0; sim.bites = 0; sim.goldenDone = false; sim.goldenMissed = false;
      sim.goldenBiteAt = 3 + Math.floor(R() * 5); sim.fails = { early: 0, late: 0, idle: 0 };
      sim.fly = null; sim.ripples = []; sim.placeBobber(); sim.schedule(true);
      $('startOv')?.classList.add('hidden'); $('endOv')?.classList.add('hidden');
      beep(523, 0.08); setTimeout(() => beep(784, 0.09), 90); sim.hud(); },
    end() { sim.state = 'end'; sim.lastWin = sim.score >= 200; sim.prompt('', false);
      let best = 0; try { best = parseInt(localStorage.getItem('jumi-fishing-best') || '0', 10) || 0; } catch (e) {}
      if (sim.score > best) { best = sim.score; try { localStorage.setItem('jumi-fishing-best', String(best)); } catch (e) {} }
      const f = sim.fails, leak = f.late >= f.early && f.late > 0 ? `最大漏分：<b>太晚拉 ${f.late} 次</b>——浮標沉下只有 1.5 秒，看到沉就按，別等。`
        : f.early > 0 ? `最大漏分：<b>太早拉 ${f.early} 次</b>——浮標晃只是魚在試探，要等它<b>沉下去</b>再拉。`
        : f.idle > 0 ? `你有 ${f.idle} 次沒魚就亂拉——先看浮標沉了沒。` : '節奏抓得很好，沒亂拉也沒遲到。';
      if ($('endText')) { $('endTitle').textContent = sim.score >= 300 ? '抓魚高手！' : sim.score >= 150 ? '水桶滿滿！' : '時間到！';
        $('endText').innerHTML = `<b id="final-score">${sim.score}</b> 分 · 釣到 ${sim.caught} 條 · 最高連擊 ${sim.maxCombo}<br>` +
          (sim.goldenMissed ? '<b>金色大魚來過，但跑掉了</b>（一局只來一次，100 分飛了）。<br>' : '') +
          leak + `<br>最高分 ${best} 分。` +
          (sim.score >= 300 ? '<br>焗米今晚吃到撐。' : sim.score >= 150 ? '<br>焗米批准，再來一局？' : '<br>焗米還餓著，再試一次。');
        $('endOv').classList.remove('hidden'); }
      try { window.JumiPlay?.complete(); } catch (e) {} sim.hud(); },
    reel() { if (sim.state !== 'play') return;
      if (sim.sub === 'bite') { const f = FISH[sim.curFish];
        sim.combo++; sim.maxCombo = Math.max(sim.maxCombo, sim.combo);
        const bonus = sim.combo >= 3 ? 10 : 0, pts = f.points + bonus;
        sim.score += pts; sim.caught++; sim.happyT = 0.9;
        sim.fly = { kind: sim.curFish, x0: sim.bob.x, y0: sim.bob.y, t: 0 };
        sim.ripple(sim.bob.x, sim.bob.y, true); sndCatch();
        sim.toast(sim.curFish === 'golden' ? `金色大魚！+${pts} 分` : `釣到${f.name}！+${pts} 分${bonus ? '（連擊 +10）' : ''}`, sim.curFish === 'golden');
        sim.prompt('釣到了！'); sim.placeBobber(); sim.schedule(false);
      } else if (sim.sub === 'wobble') { sim.fails.early++; sndSplash();
        sim.toast('太早了！浮標晃是魚在試探，等它沉下去再拉'); sim.prompt('等它沉…');
      } else { sim.fails.idle++; sndSplash(); sim.toast('還沒魚上鉤——浮標沉下去才拉'); }
      sim.hud(); },
    step(dt) {
      for (const sh of sim.shadows) { sh.x += sh.v * dt; if (sh.x > W + 30) sh.x = -30; if (sh.x < -30) sh.x = W + 30; }
      sim.ripples = sim.ripples.filter((r) => (r.t += dt) < 1.1);
      sim.splash = sim.splash.filter((p) => (p.t += dt) < 0.55);
      if (sim.fly && (sim.fly.t += dt) > 0.85) sim.fly = null;
      if (sim.happyT > 0) sim.happyT -= dt;
      if (sim.toastT > 0 && (sim.toastT -= dt) <= 0) $('toast')?.classList.remove('show');
      if (sim.state !== 'play') return;
      sim.timeLeft -= dt;
      if (sim.timeLeft <= 0) { sim.timeLeft = 0; sim.end(); return; }
      sim.t -= dt;
      if (sim.t > 0) { sim.hud(); return; }
      if (sim.sub === 'idle') { sim.curFish = sim.pickFish(); sim.sub = 'wobble'; sim.t = WOBBLE_T;
        sim.prompt('浮標在晃…別急'); beep(520, 0.08, 'triangle', 0.1); sim.ripple(sim.bob.x, sim.bob.y);
      } else if (sim.sub === 'wobble') { sim.sub = 'bite'; sim.t = BITE_T;
        sim.prompt('沉下去了！快拉竿！', true); sndSplash(); sim.ripple(sim.bob.x, sim.bob.y, true);
        for (let i = 0; i < 10; i++) sim.splash.push({ x: sim.bob.x + (R() - 0.5) * 16, y: sim.bob.y, vx: (R() - 0.5) * 36, vy: -34 - R() * 30, t: 0 });
      } else if (sim.sub === 'bite') { const f = FISH[sim.curFish];
        sim.fails.late++; sim.combo = 0; if (sim.curFish === 'golden') sim.goldenMissed = true;
        sndEscape(); sim.ripple(sim.bob.x, sim.bob.y, true);
        sim.toast(`${f.name}跑掉了——沉下超過 1.5 秒沒拉，連擊歸零`, true);
        sim.placeBobber(); sim.schedule(false); }
      sim.hud(); } };
  if (app.param('auto', false)) sim.start();
  sim.hud();
  return sim;
}

let SIM = null;
function level(app) {
  const baked = bakeScene({ layers: B.stack.layers, stages: [...B.stages, detail], view: [W, H], size: B.size, seed: B.seed });
  const sim = createSim(app); SIM = sim;
  const fishStyle = makeStyle({ z: 0.38, emis: 8, emisGI: 0 });
  const goldStyle = makeStyle({ z: 0.38, emis: 85, emisGI: 0 });
  const bobStyle = makeStyle({ z: 0.4, emis: 22, emisGI: 0 });
  const drawFish = (r, x, y, s, ramp, flip) => { const d = flip ? -1 : 1;
    r.batch.ellipse(x, y, 11 * s, 5 * s, 0, ramp[2]);
    r.batch.tri(x - d * 9 * s, y, x - d * 17 * s, y - 6 * s, x - d * 17 * s, y + 6 * s, ramp[1]);
    r.batch.ellipse(x + d * 6 * s, y - 1, 2, 2, 0, ramp[3]);
    r.batch.rect(x - 2, y - 5 * s, 5 * s, 2, ramp[1]); };
  return { camera: sim.cam,
    enter() { app.renderer.setEnvironment(ENV); app.renderer.preloadPalette('plan'); app.setLayers(baked);
      app.renderer.setAutoQuality?.(true); },
    update(dt) { sim.step(dt); },
    time(t) { sim.start(); for (let i = 0, n = Math.round(t / STEP); i < n; i++) sim.step(STEP); },
    render(r) {
      const t = r.time;
      // 真光源：低太陽（水面 gloss 反射）+ 燈籠（flicker）
      r.addLight({ x: 204, y: 205, radius: 190, color: sunCore, kind: 'point', intensity: 1.25 });
      const flick = 0.86 + 0.14 * Math.sin(t * 11) * Math.sin(t * 5.3 + 1);
      r.addLight({ x: 112, y: 234, radius: 78, color: hexToLinear(0xffb36b).map((c) => c * 1.6 * flick), kind: 'point', intensity: 1 });
      // 魚影（水下暗影，咬鉤時聚到浮標下）
      r.batch.style(makeStyle({ z: 0.44, emis: 0, emisGI: 0 }));
      for (const sh of sim.shadows) drawFish(r, Math.round(sh.x), Math.round(sh.y + Math.sin(t * 2 + sh.y) * 2), sh.s, FISH_RAMPS.carp, sh.v < 0);
      if (sim.sub === 'wobble' || sim.sub === 'bite')
        drawFish(r, Math.round(sim.bob.x - 14 + Math.sin(t * 6) * 3), Math.round(sim.bob.y + 14), 1, FISH_RAMPS[sim.curFish] || FISH_RAMPS.carp, false);
      // 漣漪
      r.batch.style(makeStyle({ z: 0.43, emis: 30, emisGI: 0 }));
      for (const rp of sim.ripples) { const k = rp.t / 1.1, rx = (rp.big ? 30 : 18) * k + 4, ry = rx * 0.3;
        for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2;
          r.batch.rect(Math.round(rp.x + Math.cos(a) * rx), Math.round(rp.y + Math.sin(a) * ry), 2, 1, 0xd8f2f8); } }
      // 釣竿 + 線（竿尖隨狀態抖/彎）
      const bend = sim.sub === 'bite' ? 7 : sim.sub === 'wobble' ? Math.sin(t * 30) * 2 : Math.sin(t * 1.6) * 1.5;
      const tipX = 168, tipY = 238 + bend, pawX = 98, pawY = 288;
      const bobY = sim.bob.y + (sim.sub === 'bite' ? 6 : Math.round(Math.sin(t * 2.4) * 2));
      const bobX = sim.bob.x + (sim.sub === 'wobble' ? Math.round(Math.sin(t * 26) * 3) : 0);
      r.batch.style(makeStyle({ z: 0.36, emis: 0, emisGI: 0 }));
      r.batch.line(pawX, pawY, tipX, tipY, 3, 0x5a3a20);
      r.batch.line(tipX, tipY, bobX, bobY - 8, 1, 0xf2ead8);
      // 浮標：紅白，沉下時只剩尖
      r.batch.style(bobStyle);
      if (sim.sub === 'bite') { r.batch.capsule(bobX, bobY - 2, bobX, bobY + 4, 3, 2, 0xff4757); }
      else { r.batch.capsule(bobX, bobY - 11, bobX, bobY - 3, 4, 4, 0xff4757);
        r.batch.rect(bobX - 4, bobY - 3, 8, 4, 0xfff7e6);
        r.batch.capsule(bobX, bobY + 1, bobX, bobY + 7, 3, 1, 0xff4757); }
      // 水花
      r.batch.style(makeStyle({ z: 0.35, emis: 40, emisGI: 0 }));
      for (const p of sim.splash) r.batch.rect(Math.round(p.x + p.vx * p.t), Math.round(p.y + p.vy * p.t + 130 * p.t * p.t), 2, 2, 0xeaf7ff);
      // 釣到的魚飛進水桶
      if (sim.fly) { const k = sim.fly.t / 0.85, fx = sim.fly.x0 + (100 - sim.fly.x0) * k;
        const fy = sim.fly.y0 + (292 - sim.fly.y0) * k - Math.sin(k * Math.PI) * 84;
        r.batch.style(sim.fly.kind === 'golden' ? goldStyle : fishStyle);
        drawFish(r, Math.round(fx), Math.round(fy), sim.fly.kind === 'golden' ? 1.5 : 1.15, FISH_RAMPS[sim.fly.kind], true); }
      // 焗米坐棧道：歪頭看浮標、尾巴甩、釣到跳一下
      Q.pose.mode = 'sit'; Q.pose.turn = 1;
      Q.pose.tail = Math.sin(t * (sim.happyT > 0 ? 14 : 3)) * 0.7;
      Q.pose.headTilt = sim.sub === 'bite' ? 0.35 : 0.18 + Math.sin(t * 1.3) * 0.06;
      Q.build();
      Q.draw(r, CAT_X, DOCK_Y - (sim.happyT > 0 ? Math.round(Math.abs(Math.sin(sim.happyT * 12)) * 5) : 0), Z.ACTOR, 'jumi');
    },
    inspect() { return { state: sim.state, sub: sim.sub, score: sim.score, combo: sim.combo, caught: sim.caught,
      timeLeft: Math.ceil(sim.timeLeft), fails: { ...sim.fails }, warnings: B.warnings }; },
    boxes() { return [{ name: 'jumi', role: 'hero', x: CAT_X - 30, y: DOCK_Y - 62, w: 62, h: 64 },
      { name: 'bobber', x: sim.bob.x - 8, y: sim.bob.y - 14, w: 16, h: 24 }]; } };
}

const canvas = document.getElementById('view');
function fitScale() { const r = canvas.getBoundingClientRect();
  return Math.max(0.1, Math.min(r.width / W, r.height / H)); }
const app = await createApp({ canvas, width: W, height: H, seed: B.seed, scenes: { level }, initial: 'level',
  input: { preset: 'platformer' }, rendererOptions: { depth: B.stack.depth, quality: 'low', letterbox: [0.10, 0.09, 0.28], scale: fitScale() } });
app.start(); canvas.focus();
const refit = () => app.renderer.setScale(fitScale());
addEventListener('resize', refit); addEventListener('orientationchange', () => setTimeout(refit, 60));
window.visualViewport?.addEventListener('resize', refit); refit();
$('startBtn')?.addEventListener('click', () => SIM.start());
$('againBtn')?.addEventListener('click', () => SIM.start());
$('reelBtn')?.addEventListener('click', () => SIM.reel());
canvas.addEventListener('pointerdown', () => SIM.reel());
addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); SIM.reel(); } });
$('shareBtn')?.addEventListener('click', async () => {
  const text = `焗米抓魚高手：我 90 秒釣了 ${SIM.caught} 條、${SIM.score} 分，最高連擊 ${SIM.maxCombo}${SIM.goldenMissed ? '，金色大魚還被我放跑了' : ''}。浮標沉下 1.5 秒，你拉得及嗎？`;
  try { if (window.JumiShare) { const r = await JumiShare.share({ text, medium: 'endcard', campaign: 'fishing' });
      SIM.toast(r === 'cancelled' ? '沒分享也沒關係' : '戰報送出去了'); }
    else { await navigator.clipboard.writeText(text + ' https://jumi-games.pages.dev/games/fishing/?utm_source=share&utm_medium=endcard&utm_campaign=fishing');
      SIM.toast('戰報複製好了'); } } catch (e) { SIM.toast('分享失敗，再試一次'); } });
// 測試掛鉤（不影響玩法）
window.__fishing = { start: () => SIM.start(), reel: () => SIM.reel(),
  state: () => SIM && ({ state: SIM.state, sub: SIM.sub, score: SIM.score, combo: SIM.combo, caught: SIM.caught,
    timeLeft: Math.ceil(SIM.timeLeft), fish: SIM.curFish, fails: { ...SIM.fails },
    viewFill: app.renderer.layout.canvasW ? +(app.renderer.layout.w / app.renderer.layout.canvasW).toFixed(3) : 0,
    endText: document.getElementById('endText')?.textContent || '' }),
  forceFish(kind) { if (FISH[kind]) SIM.curFish = kind; },
  forceBite(kind) { if (SIM.state !== 'play') SIM.start(); if (FISH[kind]) SIM.curFish = kind; SIM.sub = 'bite'; SIM.t = BITE_T; SIM.prompt('沉下去了！快拉竿！', true); },
  forceEnd() { SIM.timeLeft = 0.01; } };
