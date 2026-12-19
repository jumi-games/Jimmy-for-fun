// @ts-check
// 像素焗米：燈快滅了 v2 — plan.json 給畫面與碰撞，引擎算光（deferred 2D light + palette snap）。
// 玩法恐懼：路燈逐盞永久熄滅、黑暗值滿被吞、黑裡罐頭兩倍+連鎖、影子貓黑裡偷罐搶罐、花 3 罐重點死燈。
import plan from './plan.json' with { type: 'json' };
import {
  createApp, STEP, setFrame, withUrlEnv, bakeScene, blockoutScene, planGrid, Z,
  rampFrom, buildPalette, registerPalette, hexToLinear, mixRamps,
  shapeMask, shapeFn, shapeRect, formRelief, formPlane, formFlat, patternOf, paintSurface,
  createTilemap, createMoverWorld, createPlatformer, createPilot, createVirtualInput, createCamera,
  createHero, createQuadruped, quadrupedPlan, createWind, createLife, createLamp, createCollider,
  createParticles, defineEmitters, createWeather, makeStyle,
} from './engine/pixelcore.js';

const [W, H] = plan.size, S = setFrame(W, H), px = S.px;
const PLAY = (plan.planes.find((/** @type {any} */ p) => p.depth === 0 && p.name !== 'sky') ?? {}).name;
const isSlab = (s) => s.plane === PLAY && s.material?.cast === 'slab' && s.figure !== true;
const B = blockoutScene(plan, { view: [W, H], figures: false });
const ART = blockoutScene({ ...plan, shapes: plan.shapes.filter((/** @type {any} */ s) => !isSlab(s)) }, { view: [W, H], figures: false });
const GRID = planGrid(plan, [W, H], { slopes: true });
const slab = plan.shapes.filter(isSlab).sort((a, b) => b.shape.box?.[2] * b.shape.box?.[3] - a.shape.box?.[2] * a.shape.box?.[3])[0];
const GROUND = (slab && plan.palette.ramps[slab.material.ramp]) || [0x2b313c, 0x454d5a, 0x5f6878, 0x848e9d, 0xa9b3c2];
const GBODY = Math.min(GROUND.length - 2, Math.max(1, slab?.material.body ?? GROUND.length >> 1));

// 焗米：橘白貓，雙眼霧程度不同（近眼整顆奶霧、遠眼小塊霧），不穿衣服
const COAT = rampFrom([0x5a2c10, 0xa85418, 0xe07a1f, 0xf6a03c, 0xffc98a], 6);
const BELLY = rampFrom([0x8a7a68, 0xcbb9a0, 0xf3e6d0, 0xfff7e6], 5);
const SHADOWCOAT = rampFrom([0x0d0a1e, 0x241b3a, 0x3a2a5e, 0x55407e], 5);
const CAN = rampFrom([0x4a4a52, 0x9aa0a8, 0xd8dde2, 0xf1fa8c], 5);
const lampCore = hexToLinear(0xffb36b).map((c) => c * 3);
registerPalette('plan', buildPalette({ colors: B.colors, ramps: [COAT, BELLY, SHADOWCOAT, CAN, rampFrom([0x9db8d8, 0xdbeafe, 0xf8fafc], 3), rampFrom([0x9e3d5c, 0xe77a9b, 0xffc2d1], 3), rampFrom([0x7b2cbf, 0xc77dff, 0xe0aaff], 3),
  ...mixRamps([COAT.slice(1, 5), BELLY.slice(1, 4)], [lampCore], { steps: 5, from: 0, to: 1, fill: [0.05, 0.05, 0.08], litClamp: 0.75 })] }));

const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: 'plan', areas: [], bloom: { halo: 0 }, lights: { dither: 0.02 },
  sky: { top: [0.02, 0.03, 0.10], bottom: [0.10, 0.13, 0.30] }, litClamp: 0.75 }));
const LIGHTS = B.lamps.map((l, i) => ({ name: `lamp${i + 1}`, ...l, color: hexToLinear(l.color), kind: 'point', intensity: 1 }));

const ground = { name: 'ground', paint(ctx) {
  const P = ctx.layers.surface, s = ctx.surface, seed = ctx.seed;
  const body = shapeMask(s.solid, s.w, s.h), crust = shapeFn(0, 0, s.w, s.h, (x, y) => (s.solid[y * s.w + x] && s.up[y * s.w + x] <= 2 ? 1 : 0));
  paintSurface(P, body, formRelief({ surface: s, round: px(8), bumps: [[0.02 / S.k, S.len(9)], [0.06 / S.k, S.len(4)]], seed }),
    { ramp: GROUND, body: GBODY, pattern: patternOf('courses', { cell: [px(46), px(7)], seed: seed + 1 }), wear: 0.35, occ: 255, seed: seed + 1 }, { z: Z.SURFACE });
  paintSurface(P, crust, formPlane({ pitch: 60 }), { ramp: GROUND, body: GBODY + 1, occ: 255 }, { z: Z.SURFACE, ztest: false });
} };

// 細節 stage：窗戶（recipe 變化、部分亮著）、招牌字痕、電線、巷牆塗鴉貓爪——畫進各 plane 自己的 px
const WINLIT = rampFrom([0x6e4a1e, 0xd98a2b, 0xffd9a0], 4), WINDARK = rampFrom([0x141a30, 0x2c3866], 3);
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const detail = { name: 'detail', paint(ctx) {
  const R = seeded(20261219);
  const mid = ctx.layers.mid, far = ctx.layers.far, surf = ctx.layers.surface;
  // far 窗：小、稀、haze 吃掉細節
  for (let i = 0; i < 90; i++) { const x = Math.floor(R() * 380), y = 200 + Math.floor(R() * 200);
    if (R() < 0.55) paintSurface(far, shapeRect(x, y, 3, 4), formFlat(), { ramp: WINLIT, body: 2, emis: 40, occ: 0 }, { z: 0.93, ztest: false }); }
  // mid 窗：每棟樓窗格不同亮法
  for (const bx of [45, 180, 322, 457, 592]) for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
    if (R() < 0.42) continue; const lit = R() < 0.5;
    paintSurface(mid, shapeRect(bx + c * 26 + Math.floor(R() * 4), 160 + r * 36, 10, 13), formFlat(),
      { ramp: lit ? WINLIT : WINDARK, body: lit ? 2 : 1, emis: lit ? 34 : 0, occ: 0 }, { z: 0.67, ztest: false }); }
  // 店面玻璃反光條 + 招牌字痕
  for (const sx of [120, 420, 720]) {
    paintSurface(surf, shapeRect(sx + 8, 330, 88, 10), formFlat(), { ramp: WINLIT, body: 1, emis: 30, occ: 0 }, { z: 0.55, ztest: false });
    for (let g = 0; g < 3; g++) paintSurface(surf, shapeRect(sx + 118, 276 + g * 16, 8, 10), formFlat(),
      { ramp: BELLY, body: 3, emis: 70, occ: 0 }, { z: 0.5, ztest: false }); }
  // 電線：巷子上空垂線（形狀進 albedo，normal flat）
  for (const [x0, y0, x1, y1] of [[0, 252, 470, 232], [470, 232, 945, 258], [0, 268, 945, 244]]) {
    const wire = shapeFn(0, 0, surf.w, surf.h, (x, y) => {
      if (x < x0 || x > x1) return 0; const t = (x - x0) / (x1 - x0);
      const yy = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * 16; return Math.abs(y - yy) < 1.2 ? 1 : 0; });
    paintSurface(surf, wire, formFlat(), { ramp: SHADOWCOAT, body: 0, occ: 0 }, { z: 0.48, ztest: false }); }
} };

const END = 20;
const MAP = createTilemap(GRID, { inset: END });
const FOGEYE = rampFrom([0x9db8d8, 0xdbeafe, 0xf8fafc], 3);
const GLOWEYE = rampFrom([0x7b2cbf, 0xc77dff, 0xe0aaff], 3);
const eyePart = (ramp) => ({ parts: { fogEye: { ramp, layer: 'head', flat: true } },
  add(fig, J, layer) { if (layer !== 'head') return;
    fig.ellipse(J.headU + J.headR * 0.42, J.headV + J.headR * 0.14, 2.2, 2.6, fig.part.fogEye); } });
const PINK = rampFrom([0x9e3d5c, 0xe77a9b, 0xffc2d1], 3);
const catParts = { parts: {
    fogEye: { ramp: FOGEYE, layer: 'head', flat: true },
    white: { ramp: BELLY, layer: 'body', flat: true },
    stripe: { ramp: COAT, dim: 1, layer: 'body', flat: true },
    ear: { ramp: COAT, layer: 'head', flat: true },
    headCoat: { ramp: COAT, layer: 'head', flat: true },
    eyeRim: { ramp: COAT, dim: 3, layer: 'head', flat: true },
    faceWhite: { ramp: BELLY, layer: 'head', flat: true },
    pink: { ramp: PINK, layer: 'head', flat: true } },
  add(fig, J, layer) {
    if (layer === 'body') {
      // 白胸脯只在胸前一小塊（整片白肚子會像掛了個袋子）；虎斑細而短，不是老虎
      fig.ellipse(J.bodyU + J.L * 0.38, J.bodyV - J.L * 0.02, J.L * 0.11, J.L * 0.2, fig.part.white, -0.2);
      for (const off of [-0.28, -0.08, 0.12]) fig.capsule(J.bodyU + J.L * off, J.bodyV + J.L * 0.3,
        J.bodyU + J.L * (off + 0.04), J.bodyV + J.L * 0.17, Math.max(0.9, J.L * 0.022), Math.max(0.9, J.L * 0.022), fig.part.stripe);
      return;
    }
    if (layer !== 'head') return;
    const hu = J.headU, hv = J.headV, hr = J.headR;
    // 自繪抬高的圓頭蓋掉引擎低垂的頭：貓頭要坐在肩膀上、歪一點看路（霧眼看不清就歪頭）
    const cx = hu + hr * 0.05, cy = hv + hr * 0.42;
    // 寬三角耳：耳根寬、耳尖鈍，兩耳都看得到（不用引擎長耳）
    fig.poly([cx - hr * 0.95, cx - hr * 0.15, cx - hr * 0.72], [cy + hr * 0.45, cy + hr * 0.78, cy + hr * 1.42], 3, fig.part.ear);
    fig.poly([cx - hr * 0.35, cx + hr * 0.48, cx + hr * 0.12], [cy + hr * 0.72, cy + hr * 0.82, cy + hr * 1.58], 3, fig.part.ear);
    fig.ellipse(cx, cy, hr * 1.02, hr * 0.94, fig.part.headCoat, -0.08);
    fig.poly([cx - hr * 0.16, cx + hr * 0.3, cx + hr * 0.12], [cy + hr * 0.84, cy + hr * 0.9, cy + hr * 1.34], 3, fig.part.pink);
    // 白口鼻只占臉下前方一小塊，不吞掉半張臉
    fig.ellipse(cx + hr * 0.62, cy - hr * 0.4, hr * 0.38, hr * 0.28, fig.part.faceWhite);
    for (const off of [-0.3, -0.05, 0.2]) fig.line(cx + hr * off, cy + hr * 0.86, cx + hr * (off + 0.04), cy + hr * 0.62, fig.part.stripe);
    // 雙眼都霧、程度不同：近眼整顆奶霧、遠眼小塊霧；先墊深色眼眶，霧眼才不會變兩顆白燈泡黏在臉上
    fig.ellipse(cx + hr * 0.22, cy + hr * 0.08, hr * 0.21, hr * 0.27, fig.part.eyeRim);
    fig.ellipse(cx + hr * 0.22, cy + hr * 0.08, hr * 0.16, hr * 0.22, fig.part.fogEye);
    fig.ellipse(cx + hr * 0.66, cy + hr * 0.14, hr * 0.14, hr * 0.19, fig.part.eyeRim);
    fig.ellipse(cx + hr * 0.66, cy + hr * 0.14, hr * 0.1, hr * 0.15, fig.part.fogEye);
    fig.ellipse(cx + hr * 0.96, cy - hr * 0.32, hr * 0.15, hr * 0.11, fig.part.pink);
    fig.line(cx + hr * 0.78, cy - hr * 0.42, cx + hr * 1.45, cy - hr * 0.3, fig.part.faceWhite);
    fig.line(cx + hr * 0.78, cy - hr * 0.54, cx + hr * 1.4, cy - hr * 0.66, fig.part.faceWhite);
  } };
const Q = createQuadruped({ L: 54, girth: 0.72, coat: COAT, belly: BELLY, dark: BELLY, outline: 0x2a1408,
  legs: 0.26, neck: 0.02, snout: 0.04, headSize: 0.4, tailW: 0.09, tailLen: 0.9, ears: 'none', name: 'jumi', ...catParts });
const HERO = createHero({ rig: Q, plan: quadrupedPlan(Q), name: 'jumi', z: Z.HERO, ground: (x, y) => MAP.groundBelow(x, y - 2, H) });
const QS = createQuadruped({ L: 40, coat: SHADOWCOAT, belly: SHADOWCOAT, dark: SHADOWCOAT[0], outline: 0x07051a, legs: 0.38, snout: 0.35, headSize: 0.24, tailLen: 0.6, ears: 'up', name: 'shadow', ...eyePart(GLOWEYE) });
const IDLE = createVirtualInput(['left', 'right', 'up', 'down', 'jump']);
function standAt(x) {
  for (let e = (END >> 3) + 1, tx = Math.max(e, Math.min(GRID.w - 1 - e, x >> 3)); tx < GRID.w - e; tx++)
    for (let ty = 1; ty < GRID.h; ty++) if (GRID.kinds[ty * GRID.w + tx] === 1 && GRID.kinds[(ty - 1) * GRID.w + tx] === 0) return [tx * 8 + 4, ty * 8];
  return [x, GRID.pxH - 8];
}
const LAMPX = [70, 270, 470, 670, 870], PLATFORMS = [[180, 348, 76], [350, 310, 82], [540, 350, 76], [720, 302, 88], [150, 330, 64]];
const $ = (id) => document.getElementById(id);
// 手機實體按鈕狀態：DOM 事件直接入列，不靠某一幀剛好看到 pointer.down（快速點按會被掉幀吃掉）
const TOUCH = { left: false, right: false, jump: false, jumpBuffer: 0 };
let audio = null;
function beep(f, d = 0.07) { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  const o = audio.createOscillator(), g = audio.createGain(); o.type = 'square'; o.frequency.value = f;
  g.gain.setValueAtTime(0.04, audio.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + d);
  o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + d); } catch (e) {} }

function createSim(app) {
  const seed = app.seed, demo = !!app.param('demo', false), [sx, sy] = standAt(B.start[0]), goal = GRID.pxW - px(40);
  const cam = createCamera({ viewW: W, viewH: H, seed });
  const R = seeded(seed ^ 0x9e3779b9);
  const sim = { cam, goal, done: false, stuck: 0, world: null, ctl: null, pilot: null, life: null, wind: null,
    state: 'menu', timeLeft: 60, score: 0, cans: 0, dark: 0, chain: 0, lampTimer: 8, spawnTimer: 0,
    lamps: [], items: [], shadow: { x: 820, y: 400, stolen: 0, cd: 0, face: -1, stride: 0 }, toastT: 0,
    litAt(x, y) { let best = 0; for (let i = 0; i < 5; i++) { if (!sim.lamps[i]?.lit) continue;
      const d = Math.hypot((x - LAMPX[i]) / 150, (y - 288) / 215); best = Math.max(best, 1 - d); } return Math.max(0, best); },
    spawnCan(anywhere) { const onPlat = R() < 0.55, p = PLATFORMS[Math.floor(R() * PLATFORMS.length)];
      sim.items.push({ x: anywhere ? 40 + R() * 860 : (onPlat ? p[0] + 8 + R() * (p[2] - 16) : Math.max(30, Math.min(915, sim.ctl.anim.x + (R() < 0.5 ? -1 : 1) * (150 + R() * 260)))),
        y: onPlat ? p[1] - 12 : 418, bob: R() * 6 }); },
    toast(s, pri) { if (sim.toastLock && !pri) return; const e = $('toast'); if (e) { e.textContent = s; e.classList.add('show'); } sim.toastT = pri ? 2.2 : 1.4; sim.toastLock = !!pri; },
    hud() { if (!$('timer')) return; $('timer').textContent = Math.ceil(sim.timeLeft) + ' 秒';
      $('score').textContent = '罐頭 ' + sim.cans + ' · ' + sim.score + '分';
      $('darkFill').style.width = (sim.dark * 100) + '%';
      const danger = sim.dark >= 0.7, rising = sim.dark > 0.02 && !sim.safe;
      $('darkWrap')?.classList.toggle('danger', danger);
      const dl = $('darkLabel'); if (dl) { dl.classList.toggle('danger', danger);
        dl.textContent = danger ? '快被吞了！回燈下' : rising ? '黑暗 ' + Math.round(sim.dark * 100) + '% ↑' : '黑暗 ' + Math.round(sim.dark * 100) + '%'; }
      const vig = $('darkVig'); if (vig) vig.style.opacity = sim.state === 'play' ? String(Math.min(1, sim.dark * 1.15)) : '0'; },
    relight() { const i = sim.deadNear; if (i === undefined || sim.cans < 3 || sim.lamps[i]?.lit) return;
      sim.cans -= 3; sim.lamps[i].ignite(); sim.toast('花 3 罐，燈重點了！', true); beep(1046, 0.15); sim.hud(); },
    start() { sim.reset(); sim.state = 'play'; $('startOv')?.classList.add('hidden'); $('endOv')?.classList.add('hidden');
      beep(523, 0.08); setTimeout(() => beep(784, 0.09), 90); },
    end(win) { sim.state = 'end'; sim.done = win; sim.lastWin = win; sim.hud(); try { window.JumiPlay?.complete(); } catch (e) {} const rb = $('relightBtn'); if (rb) rb.style.display = 'none';
      if ($('endTitle')) { $('endTitle').textContent = win ? '燈滅前搶完了！' : '被黑暗吞了！';
        $('endText').innerHTML = (win ? '' : `<b>死因：黑暗條滿 100%</b>——你在燈光外連續待了約 ${Math.round(sim.darkStreak || 0)} 秒，被夜吞掉。<br>下次條變紅、畫面變紫，就衝回燈下退黑暗。<br>`) +
          `搶到 <b>${sim.cans} 罐</b>，${sim.score} 分。影子貓偷走 ${sim.shadow.stolen} 罐。<br>` +
          (sim.score >= 30 ? '你在黑裡比燈還亮。' : sim.score >= 18 ? '貪得剛剛好，焗米批准。' : '太怕黑了，罐頭都被夜吃掉。');
        $('endOv').classList.remove('hidden'); } beep(win ? 880 : 160, 0.25); },
    reset() {
      sim.world = createMoverWorld(MAP);
      sim.ctl = createPlatformer(sim.world, sx - 4, sy - 16, { feel: { GRAVITY: 1150, JUMP_SPEED: 500, JUMP_CUT_MULT: 0.55 }, onEvent: (type, e) => app.events.emit(type, e) });
      sim.pilot = createPilot(sim.ctl, [{ to: goal }], { onEvent: (type) => { if (type === 'stuck') sim.stuck++; } });
      sim.done = false; sim.stuck = 0; sim.timeLeft = 60; sim.score = 0; sim.cans = 0; sim.dark = 0; sim.chain = 0;
      sim.lampTimer = 8; sim.darkStreak = 0; sim.warned = {}; sim.heartT = 0; sim.safe = true; sim.lampOrder = [4, 0, 3, 1]; sim.douseWarn = null; sim.spawnTimer = 0; sim.items = []; sim.shadow = { x: 820, y: 400, stolen: 0, cd: 0, face: -1, stride: 0 };
      HERO.reset(sim.ctl.anim.x, sim.ctl.anim.y, 1);
      sim.wind = createWind({ x: S.len(10), gust: S.len(16), seed });
      ENV.areas.length = 0;
      sim.life = createLife({ wind: sim.wind, events: app.events, collider: createCollider({ tilemap: MAP }), view: [W, H], seed, layers: B.stack });
      sim.lamps = B.lamps.map((l, i) => sim.life.add(createLamp({ x: l.x, y: l.y, color: LIGHTS[i].color, intensity: 0.9,
        radius: l.radius, model: 'steady', important: i === 0, name: LIGHTS[i].name,
        fixture: { w: 14, h: 18, arm: 0, post: 0, colors: [0x232a3a, 0x3a2a1e] } })));
      const ps = createParticles({ capacity: 512, seed });
      defineEmitters(ps, { rain: { colors: [0x9db8ff, 0x5a6ea8] } });
      sim.life.add(createWeather(ps, { kind: 'rain', density: 0.35, view: [W, H] }));
      sim.items = [{x:196,y:414,bob:0},{x:215,y:336,bob:2},{x:390,y:298,bob:4},{x:575,y:338,bob:1},{x:760,y:290,bob:3}];
      cam.setScene({ pxW: GRID.pxW, pxH: GRID.pxH }); cam.snap(sim.ctl.body); sim.hud();
    },
    step(dt, input) {
      const { world, ctl, pilot, life, wind } = sim;
      world.update(dt);
      // 觸控實體按鈕（左/右/跳）與鍵盤合併；跳躍入列 0.25 秒，掉幀也不吃掉點按
      if (demo) { pilot.update(dt); ctl.update(dt, pilot.input); }
      else { ctl.update(dt, {
          down: (a) => (a === 'jump' ? TOUCH.jump : a === 'left' ? TOUCH.left : a === 'right' ? TOUCH.right : false) || !!input.down?.(a),
          pressed: (a) => (a === 'jump' && TOUCH.jumpBuffer > 0) || !!input.pressed?.(a),
          buffered: (a) => (a === 'jump' && TOUCH.jumpBuffer > 0) || !!input.buffered?.(a),
          consume: (a) => { if (a === 'jump') TOUCH.jumpBuffer = 0; input.consume?.(a); },
          axisX: () => ((TOUCH.right ? 1 : 0) - (TOUCH.left ? 1 : 0)) || (input.axisX?.() ?? 0),
          axisY: () => input.axisY?.() ?? 0 });
        if (TOUCH.jumpBuffer > 0) TOUCH.jumpBuffer -= dt; }
      if (ctl.body.y > GRID.pxH + px(40)) { ctl.body.x = sx - 4; ctl.body.y = sy - 16; }
      HERO.update(dt, ctl.anim, wind.sample);
      life.actor(ctl.body, ctl.anim.vx, ctl.anim.vy); life.update(dt, cam); cam.update(dt, ctl.body);
      if (sim.toastT > 0) { sim.toastT -= dt; if (sim.toastT <= 0) { $('toast')?.classList.remove('show'); sim.toastLock = false; } }
      if (sim.state !== 'play') return;
      sim.timeLeft -= dt;
      if (sim.timeLeft <= 0) { sim.timeLeft = 0; sim.hud(); sim.end(true); return; }
      const ax = ctl.anim.x, ay = ctl.anim.y;
      const lit = sim.litAt(ax, ay - 10); sim.lit = lit; sim.safe = lit > 0.25;
      const surge = sim.timeLeft < 15 ? 1.5 : 1;
      sim.dark = Math.max(0, Math.min(1, sim.dark + (sim.safe ? -0.45 : (0.07 + (1 - lit) * 0.06) * surge) * dt));
      if (sim.safe) { sim.chain = 0; sim.darkStreak = 0; sim.warned = {}; }
      else { sim.darkStreak = (sim.darkStreak || 0) + dt;
        const near = LAMPX.map((x, i) => sim.lamps[i]?.lit ? [Math.abs(x - ax), x] : null).filter(Boolean).sort((a, b) => a[0] - b[0])[0];
        const dir = near ? (near[1] < ax ? '← 回左邊燈下！' : '回右邊燈下！ →') : '燈都滅了，花 3 罐重點！';
        if (sim.dark >= 0.5 && !sim.warned.half) { sim.warned.half = 1; sim.toast('黑暗過半了！' + dir, true); beep(220, 0.18); }
        if (sim.dark >= 0.8 && !sim.warned.most) { sim.warned.most = 1; sim.toast('快被吞了！！' + dir, true); beep(160, 0.3); }
        if (sim.dark >= 0.7) { sim.heartT -= dt; if (sim.heartT <= 0) { sim.heartT = 0.55; beep(72, 0.12); } } }
      if (sim.dark >= 1) { sim.end(false); return; }
      if (sim.douseWarn) { sim.douseWarn.t -= dt;
        if (sim.douseWarn.t <= 0) { sim.lamps[sim.douseWarn.i]?.douse(); sim.douseWarn = null; beep(98, 0.25); } }
      sim.lampTimer -= dt;
      if (sim.lampTimer <= 0 && !sim.douseWarn) { const i = sim.lampOrder?.shift();
        if (i !== undefined && sim.lamps[i]?.lit) { sim.douseWarn = { i, t: 2.2 };
          sim.toast((LAMPX[i] < ax ? '左邊' : '右邊') + '的燈快滅了！', true); beep(110, 0.2); }
        sim.lampTimer = sim.timeLeft < 15 ? 7 : 11; }
      // 花 3 罐重點死燈：站在死燈下按 E 或點按鈕（手機）
      const deadNear = sim.lamps.map((l, i) => (!l.lit && Math.abs(ax - LAMPX[i]) < 44) ? i : -1).filter((i) => i >= 0)[0];
      sim.deadNear = deadNear;
      const rb = $('relightBtn'); if (rb) rb.style.display = (deadNear !== undefined && sim.cans >= 3) ? 'block' : 'none';
      if ((input.pressed?.('interact') || app.input.pressed?.('interact')) && sim.cans >= 3 && deadNear !== undefined) sim.relight();
      sim.spawnTimer -= dt;
      if (sim.spawnTimer <= 0 && sim.items.length < 6) { sim.spawnCan(false); sim.spawnTimer = 2.2; }
      sim.items = sim.items.filter((it) => {
        if (Math.abs(it.x - ax) < 24 && Math.abs(it.y - (ay - 14)) < 30) {
          sim.cans++; const inDark = sim.litAt(it.x, it.y) < 0.25;
          if (inDark) sim.chain++; const pts = inDark ? 2 + Math.min(3, sim.chain - 1) : 1;
          sim.score += pts; sim.toast(inDark ? `黑裡搶罐 +${pts}！` : '搶到罐頭 +1'); beep(inDark ? 1046 : 784, 0.09);
          sim.spawnCan(false); return false; } return true; });
      // 影子貓：黑裡加速偷最黑的罐，碰到搶 2 罐
      const sh = sim.shadow; sh.cd -= dt;
      const target = [...sim.items].sort((a, b) => sim.litAt(a.x, a.y) - sim.litAt(b.x, b.y))[0];
      if (target) { const dir = Math.sign(target.x - sh.x) || 1; sh.face = dir;
        const speed = sim.litAt(sh.x, sh.y) > 0.35 ? 38 : 96;
        sh.x += dir * speed * dt; sh.y += ((target.y + 12) - sh.y) * Math.min(1, dt * 3); sh.stride += dt * speed * 0.02;
        if (Math.abs(target.x - sh.x) < 18 && Math.abs(target.y - (sh.y - 12)) < 26) {
          sim.items = sim.items.filter((i) => i !== target); sh.stolen++;
          sim.toast('影子貓偷走一罐！'); beep(196, 0.16); sim.spawnCan(false); } }
      if (sh.cd <= 0 && Math.abs(sh.x - ax) < 32 && Math.abs(sh.y - ay) < 36 && lit < 0.35) {
        const lost = Math.min(2, sim.cans); sim.cans -= lost; sim.score = Math.max(0, sim.score - lost * 2);
        sh.cd = 2.5; sim.toast(lost ? `影子貓搶走你 ${lost} 罐！` : '影子貓撲空，沒罐可搶！'); beep(98, 0.25); }
      sim.hud();
    } };
  sim.reset();
  if (app.param('auto', false)) sim.state = 'play';
  return sim;
}

let lifeStats = () => null, SIM = null;
function level(app) {
  const baked = bakeScene({ grid: GRID, layers: B.stack.layers, stages: [ground, ...ART.stages, detail], view: [W, H], size: B.size, seed: B.seed });
  const sim = createSim(app); SIM = sim;
  lifeStats = () => sim.life.stats;
  const canStyle = makeStyle({ z: 0.4, emis: 18, emisGI: 0 });
  const canDarkStyle = makeStyle({ z: 0.4, emis: 70, emisGI: 0 });
  return { camera: sim.cam,
    enter() { app.renderer.setEnvironment(ENV); app.renderer.preloadPalette('plan'); app.setLayers(baked);
      app.renderer.setAutoQuality?.(true); },
    update(dt) { sim.step(dt, app.input); },
    time(t) { sim.reset(); sim.state = 'play'; for (let i = 0, n = Math.round(t / STEP); i < n; i++) sim.step(STEP, IDLE); },
    render(r) {
      sim.life.draw(r.batch, 0, r.camera);
      // 罐頭：金屬罐身+標籤，黑裡的發紫光（emis，不餵光）
      for (const it of sim.items) { const darkCan = sim.litAt(it.x, it.y) < 0.25;
        const bob = Math.round(Math.sin(r.time * 4 + it.bob) * 2), y = Math.round(it.y) + bob;
        r.batch.style(darkCan ? canDarkStyle : canStyle);
        r.batch.rect(it.x - 5, y - 7, 10, 15, CAN[1]); r.batch.rect(it.x - 5, y - 7, 3, 15, CAN[3]);
        r.batch.ellipse(it.x, y - 7, 5, 2, 0, CAN[3]); r.batch.rect(it.x - 5, y - 1, 10, 6, darkCan ? 0x7b2cbf : 0xe85d04);
        r.batch.rect(it.x - 5, y + 5, 10, 2, CAN[0]); }
      // 影子貓
      const sh = sim.shadow; QS.pose.mode = 'walk'; QS.pose.stride = sh.stride % 1; QS.pose.turn = sh.face;
      QS.pose.tail = Math.sin(r.time * 3) * 0.6; QS.build(); QS.draw(r, Math.round(sh.x), Math.round(sh.y), Z.ACTOR, 'shadow');
      HERO.draw(r);
      sim.life.draw(r.batch, 1); sim.life.drawFx(r.fx); sim.life.lights(r); sim.life.areas(ENV);
    },
    inspect() { const A = sim.ctl.anim;
      return { x: Math.round(A.x), y: Math.round(A.y), vx: Math.round(A.vx), vy: Math.round(A.vy), grounded: !!A.grounded,
        state: sim.state, pose: HERO.states.state, camX: Math.round(sim.cam.x), goal: sim.goal, done: sim.done, stuck: sim.stuck,
        score: sim.score, cans: sim.cans, dark: +sim.dark.toFixed(2), timeLeft: Math.ceil(sim.timeLeft),
        lampsOn: sim.lamps.filter((l) => l.lit).length, items: sim.items.length, stolen: sim.shadow.stolen,
        warnings: [...B.warnings, ...sim.life.warnings], lamps: B.lamps.length, regions: B.regions.length, life: { ...sim.life.stats } }; },
    boxes() { const A = sim.ctl.anim;
      return [{ name: 'jumi', role: 'hero', state: HERO.states.state, x: A.x - 22, y: A.y - 34, w: 44, h: 36 },
        { name: 'shadow', x: sim.shadow.x - 24, y: sim.shadow.y - 36, w: 48, h: 38 }]; },
  };
}

const canvas = document.getElementById('view');
function fitScale() { // scale is in drawing-buffer px: use the real buffer, not CSS×DPR guesses
  const bw = canvas.width || canvas.clientWidth * (window.devicePixelRatio || 1);
  const bh = canvas.height || canvas.clientHeight * (window.devicePixelRatio || 1);
  return Math.max(0.1, Math.min(bw / W, bh / H)); }
const app = await createApp({ canvas, width: W, height: H, seed: B.seed, scenes: { level }, initial: 'level',
  input: { preset: 'platformer' }, rendererOptions: { depth: B.stack.depth, quality: 'low', letterbox: [0.027, 0.043, 0.114], scale: fitScale() }, audio: { manifest: {}, storageKey: 'pixel-lamp.audio' } });
const page = globalThis.__px;
if (page) { page.life = () => lifeStats(); page.lights = () => LIGHTS; }
app.start(); canvas.focus();
const refit = () => app.renderer.setScale(fitScale());
addEventListener('resize', refit); addEventListener('orientationchange', () => setTimeout(refit, 60));
window.visualViewport?.addEventListener('resize', refit); refit();
let lastBuf = ''; setInterval(() => { const k = canvas.width + 'x' + canvas.height;
  if (k !== lastBuf) { lastBuf = k; refit(); } }, 400);
function bindHold(id, key, onDown) { const el = $(id); if (!el) return;
  const on = (e) => { e.preventDefault(); TOUCH[key] = true; onDown?.(); try { el.setPointerCapture(e.pointerId); } catch (err) {} };
  const off = (e) => { e.preventDefault(); TOUCH[key] = false; };
  el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off);
  el.addEventListener('pointercancel', off); el.addEventListener('contextmenu', (e) => e.preventDefault()); }
bindHold('leftBtn', 'left'); bindHold('rightBtn', 'right');
bindHold('jumpBtn', 'jump', () => { TOUCH.jumpBuffer = 0.25; });
$('startBtn')?.addEventListener('click', () => SIM.start());
$('relightBtn')?.addEventListener('click', () => SIM.relight());
$('againBtn')?.addEventListener('click', () => SIM.start());
$('shareBtn')?.addEventListener('click', async () => {
  const text = `像素焗米燈快滅了：我搶了${SIM.cans}罐、${SIM.score}分，${SIM.lastWin ? '黑暗沒吞掉我' : '最後被黑暗吞了'}，影子貓偷走${SIM.shadow.stolen}罐。你敢貪黑裡的兩倍罐嗎？`;
  try { if (window.JumiShare) { const r = await JumiShare.share({ text, medium: 'endcard', campaign: 'pixel-lamp-can' });
      SIM.toast(r === 'cancelled' ? '沒分享也沒關係' : '戰報送出去了'); }
    else { await navigator.clipboard.writeText(text + ' https://jumi-games.pages.dev/games/pixel-lamp-can/?utm_source=share&utm_medium=endcard&utm_campaign=pixel-lamp-can');
      SIM.toast('戰報複製好了'); } } catch (e) { SIM.toast('分享失敗，再試一次'); } });
window.__pixelLamp = { start: () => SIM.start(), state: () => SIM && ({ state: SIM.state, score: SIM.score, cans: SIM.cans, dark: SIM.dark, lit: SIM.lit, safe: SIM.safe, lampsOn: SIM.lamps.filter((l) => l.lit).length,
  x: Math.round(SIM.ctl.anim.x), y: Math.round(SIM.ctl.anim.y), vy: Math.round(SIM.ctl.anim.vy), grounded: !!SIM.ctl.anim.grounded,
  viewFill: app.renderer.layout.canvasW ? +(app.renderer.layout.w / app.renderer.layout.canvasW).toFixed(3) : 0,
  endText: document.getElementById('endText')?.textContent || '' }) };
