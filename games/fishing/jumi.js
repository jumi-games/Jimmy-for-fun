// 焗米 pixelcore 角色 v6 — 正面+側面全重做（2026-12-20 使用者判 v5「側面超級噁心、正面也噁心」）。
// v5 病根：引擎橢圓身+IK 蜘蛛腿+脫節頭球+肋骨條紋+浮空白腹，參數怎麼調都是變異體。
// v6：引擎只當骨架/pose（walk/free/sit/lie/curl/yaw），整隻貓的輪廓在 add() 手繪覆蓋——
// 自己的直前腿、大腿後腿、粗尾上揚、厚頸連頭、軟斷虎斑、白胸貼胸口、正面坐姿梨形身。
// 身分照真照片+使用者參考圖：奶橘虎斑、白鼻樑窄三角、白口鼻/下巴、大白胸、白爪（腿橘）、
// 粉鼻粉內耳、雙眼都霧程度不同（近/看者右大奶霧、遠/看者左小深琥珀帶霧斑）、歪頭、不穿衣服。
import { rampFrom, createQuadruped } from './engine/pixelcore.js';

export const COAT = rampFrom([0x8a4d1c, 0xc47a34, 0xe79f52, 0xf6c07a, 0xfbe0b0], 5);
export const STRIPE = rampFrom([0xc07c38, 0xdd9a50, 0xf0bc7a], 3);
export const BELLY = rampFrom([0x9a8a76, 0xd8c8ae, 0xf7ecd8, 0xfffaf0], 4);
export const FOGNEAR = rampFrom([0x54626e, 0x8ba0ae, 0xc4d3db, 0xeef4f6], 3);
export const FOGFAR = rampFrom([0x3d2812, 0x6e4e22, 0xa8895a, 0xd9c69e], 3);
export const PINK = rampFrom([0x9e5560, 0xd98a92, 0xf4c2c4], 3);
export const JUMI_RAMPS = [COAT, BELLY, FOGNEAR, FOGFAR, PINK, STRIPE];

const TAU = Math.PI * 2;
export const catParts = { parts: {
    farCoat: { ramp: COAT, dim: 2, layer: 'body', flat: true, seam: false },
    farWhite: { ramp: BELLY, dim: 2, layer: 'body', flat: true, seam: false, base: 3 },
    coatBody: { ramp: COAT, layer: 'body', flat: true, seam: false },
    white: { ramp: BELLY, layer: 'body', flat: true, seam: false, base: 3 },
    stripe: { ramp: STRIPE, layer: 'body', flat: true, seam: false, base: 0 },
    earFar: { ramp: COAT, dim: 1, layer: 'head', flat: true, seam: false },
    ear: { ramp: COAT, layer: 'head', flat: true, seam: false },
    headCoat: { ramp: COAT, layer: 'head', flat: true, seam: false },
    headStripe: { ramp: STRIPE, layer: 'head', flat: true, seam: false, base: 0 },
    faceWhite: { ramp: BELLY, layer: 'head', flat: true, seam: false, base: 3 },
    pink: { ramp: PINK, layer: 'head', flat: true },
    lid: { ramp: COAT, layer: 'head', flat: true, base: 0 },
    fogNear: { ramp: FOGNEAR, layer: 'head', flat: true, base: 1 },
    fogFar: { ramp: FOGFAR, layer: 'head', flat: true } },
  add(fig, J, layer) { drawJumi(fig, J, layer, null); } };

function drawJumi(fig, J, layer, pose) {
  const L = J.L, P = fig.part, front = fig.front;
  const mode = pose?.mode ?? 'stand';
  const pitch = mode === 'free' ? (pose.pitch ?? 0) : 0;
  const lift = mode === 'free' ? (pose.lift ?? 0) : 0;
  const headUp = (pose?.head ?? 0) * 0.07 * L;
  const tailSwing = (pose?.tail ?? 0) * 0.06 * L;
  const earTwitch = (pose?.ear ?? 0) * 0.03 * L;
  const breath = (pose?.breath ?? 0) * 0.008 * L;
  // 身體點變換：free pitch 繞 (0,0.55L) 轉 + lift；其餘模式原地
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const X = (u, v) => (u * cp - (v - 0.55 * L) * sp);
  const Y = (u, v) => (0.55 * L + u * sp + (v - 0.55 * L) * cp + lift);
  const cap = (u0, v0, u1, v1, r0, r1, part) => fig.capsule(X(u0, v0), Y(u0, v0), X(u1, v1), Y(u1, v1), r0, r1, part);
  const ell = (u, v, ru, rv, part, tilt = 0) => fig.ellipse(X(u, v), Y(u, v), ru, rv, part, tilt - pitch);
  const poly = (pts, part) => fig.poly(pts.map(p => X(p[0], p[1])), pts.map(p => Y(p[0], p[1])), pts.length, part);
  const line = (u0, v0, u1, v1, part) => fig.line(X(u0, v0), Y(u0, v0), X(u1, v1), Y(u1, v1), part);

  // 腳掌位置（stand 基準 + walk 步態 / free feet 目標）
  const feet = [[0.37, 0.035], [0.29, 0.035], [-0.33, 0.035], [-0.25, 0.035]]; // 前近 前遠 後近 後遠 (L 單位)
  if (mode === 'walk' && pose) {
    const ph = [0.25, 0.75, 0, 0.5];
    for (let i = 0; i < 4; i++) {
      const a = TAU * ((pose.stride ?? 0) + ph[i]);
      feet[i][0] += Math.sin(a) * 0.13; feet[i][1] += Math.max(0, Math.cos(a)) * 0.07;
    }
  } else if (mode === 'free' && pose?.feet) {
    for (let i = 0; i < 4; i++) { feet[i][0] += pose.feet[i * 2] / L; feet[i][1] += pose.feet[i * 2 + 1] / L; }
  }
  const paw = (fx, fy, part) => ell(fx * L + 0.02 * L, Math.max(fy, 0.03) * L, 0.075 * L, 0.034 * L, part);
  const frontLeg = (i, part, pawPart) => {
    const [fx, fy] = feet[i], sx = (i === 0 ? 0.37 : 0.30) * L, sy = 0.54 * L;
    const ex = (sx + fx * L) / 2 - 0.035 * L, ey = (sy + fy * L) / 2;   // 肘微後，不是膝前折
    cap(sx, sy, ex, ey, 0.072 * L, 0.052 * L, part);
    cap(ex, ey, fx * L, Math.max(fy, 0.05) * L, 0.05 * L, 0.042 * L, part);
    paw(fx, fy, pawPart);
  };
  const hindLeg = (i, part, pawPart) => {
    const [fx, fy] = feet[i], hx = (i === 2 ? -0.33 : -0.26) * L;
    ell(hx - 0.02 * L, 0.47 * L, 0.155 * L, 0.20 * L, part, 0.25);        // 大腿
    const kx = hx + 0.05 * L, ky = 0.30 * L;                               // 膝在腹下
    const ax = fx * L - 0.04 * L, ay = Math.max(fy + 0.10, 0.14) * L;     // 踝/飛節在後
    cap(kx, ky, ax, ay, 0.062 * L, 0.046 * L, part);
    cap(ax, ay, fx * L, Math.max(fy, 0.05) * L, 0.046 * L, 0.042 * L, part);
    paw(fx, fy, pawPart);
  };
  const tailUp = (baseU, baseV, tipU, tipV) => {
    const pts = [[baseU, baseV], [baseU - 0.13 * L, baseV + 0.16 * L],
      [tipU - 0.03 * L + tailSwing * 0.5, (baseV + tipV) / 2], [tipU + tailSwing, tipV]];
    const parts = [P.coatBody, P.stripe, P.coatBody, P.white];
    for (let i = 0; i < 3; i++)
      cap(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], (0.060 - i * 0.006) * L, (0.054 - i * 0.006) * L, parts[i]);
    cap(pts[3][0], pts[3][1], pts[3][0] + 0.015 * L, pts[3][1] + 0.06 * L, 0.046 * L, 0.038 * L, P.white); // 白尾尖
  };
  const softStripes = () => {
    // 軟斷虎斑：短、淡、斜、不到腹，不畫肋骨
    const rows = [[-0.34, 0.73, 0.64], [-0.20, 0.76, 0.65], [-0.06, 0.77, 0.68], [0.08, 0.76, 0.66],
      [0.20, 0.74, 0.65], [0.30, 0.71, 0.64]];
    for (const [u, v0, v1] of rows)
      cap(u * L, (v0) * L + breath, (u + 0.05) * L, v1 * L, 0.011 * L, 0.009 * L, P.stripe);
    cap(-0.40 * L, 0.56 * L, -0.30 * L, 0.48 * L, 0.013 * L, 0.011 * L, P.stripe);  // 臀紋
    cap(0.30 * L, 0.40 * L, 0.38 * L, 0.40 * L, 0.011 * L, 0.011 * L, P.stripe);    // 前腿橫紋
    cap(0.31 * L, 0.30 * L, 0.38 * L, 0.30 * L, 0.011 * L, 0.011 * L, P.stripe);
  };

  if (layer === 'body') {
    fig.z(0);
    if (front > 0.85) return frontBody(fig, J, P, mode, pose);
    if (front < -0.85) return backBody(fig, J, P, mode, tailSwing);
    if (mode === 'sit') {
      // 側面坐：臀落地、胸挺起、前腿直柱、尾巴繞到前爪
      cap(-0.34 * L, 0.05 * L, 0.05 * L, 0.04 * L, 0.045 * L, 0.042 * L, P.coatBody);
      cap(0.05 * L, 0.04 * L, 0.34 * L, 0.05 * L, 0.042 * L, 0.038 * L, P.stripe);
      ell(0.38 * L, 0.05 * L, 0.06 * L, 0.035 * L, P.white);
      ell(-0.24 * L, 0.28 * L, 0.24 * L, 0.30 * L, P.coatBody, -0.15);       // 臀+後腿團
      poly([[-0.38 * L, 0.10 * L], [-0.10 * L, 0.62 * L], [0.22 * L, 0.80 * L], [0.40 * L, 0.72 * L],
        [0.42 * L, 0.34 * L], [0.30 * L, 0.08 * L], [-0.05 * L, 0.05 * L]], P.coatBody);
      ell(0.36 * L, 0.54 * L, 0.07 * L, 0.22 * L, P.white, 0.08);            // 白胸貼胸口
      ell(-0.02 * L, 0.07 * L, 0.11 * L, 0.04 * L, P.white);                // 後爪白
      cap(0.24 * L, 0.46 * L, 0.25 * L, 0.06 * L, 0.055 * L, 0.045 * L, P.farCoat);
      ell(0.28 * L, 0.04 * L, 0.07 * L, 0.033 * L, P.farWhite);
      cap(0.36 * L, 0.46 * L, 0.37 * L, 0.06 * L, 0.06 * L, 0.048 * L, P.coatBody);
      ell(0.40 * L, 0.04 * L, 0.075 * L, 0.034 * L, P.white);
      cap(-0.30 * L, 0.52 * L, -0.20 * L, 0.40 * L, 0.013 * L, 0.011 * L, P.stripe);
      cap(-0.14 * L, 0.60 * L, -0.06 * L, 0.48 * L, 0.013 * L, 0.011 * L, P.stripe);
      return;
    }
    if (mode === 'lie' || mode === 'curl') {
      const curl = mode === 'curl';
      tailUp(-0.42 * L, 0.22 * L, -0.58 * L, 0.30 * L);
      ell(0, (curl ? 0.30 : 0.26) * L, (curl ? 0.44 : 0.50) * L, (curl ? 0.30 : 0.24) * L, P.coatBody);
      ell(-0.30 * L, 0.24 * L, 0.20 * L, 0.22 * L, P.coatBody, 0.2);
      if (!curl) {
        cap(0.34 * L, 0.14 * L, 0.62 * L, 0.06 * L, 0.055 * L, 0.045 * L, P.coatBody);  // 前腿伸直
        ell(0.66 * L, 0.045 * L, 0.07 * L, 0.033 * L, P.white);
        ell(0.40 * L, 0.30 * L, 0.09 * L, 0.16 * L, P.white, 0.3);
      }
      softStripesLie(L, P, cap);
      return;
    }
    // 側面站/走/free：尾→遠腿→軀幹→近腿→胸腹紋
    tailUp(-0.43 * L, 0.64 * L, -0.52 * L, 1.08 * L);
    frontLeg(1, P.farCoat, P.farWhite);
    hindLeg(3, P.farCoat, P.farWhite);
    // 軀幹：背平、胸深、臀圓、腹收
    poly([[-0.45 * L, 0.60 * L], [-0.40 * L, 0.74 * L], [-0.16 * L, 0.79 * L + breath], [0.14 * L, 0.79 * L + breath],
      [0.34 * L, 0.75 * L], [0.45 * L, 0.62 * L], [0.44 * L, 0.47 * L], [0.32 * L, 0.41 * L],
      [0.04 * L, 0.43 * L], [-0.26 * L, 0.43 * L], [-0.42 * L, 0.48 * L]], P.coatBody);
    ell(-0.34 * L, 0.59 * L, 0.16 * L, 0.19 * L, P.coatBody);                 // 臀
    ell(0.32 * L, 0.57 * L, 0.15 * L, 0.20 * L, P.coatBody);                  // 肩/胸
    poly([[0.26 * L, 0.77 * L], [0.48 * L, 0.90 * L + headUp], [0.60 * L, 0.72 * L + headUp],
      [0.45 * L, 0.46 * L], [0.32 * L, 0.52 * L]], P.coatBody);               // 厚頸連頭
    hindLeg(2, P.coatBody, P.white);
    frontLeg(0, P.coatBody, P.white);
    softStripes();
    return;
  }
  if (layer !== 'head') return;
  fig.z(0);
  if (front > 0.85) return frontHead(fig, J, P, pose, headUp, earTwitch);
  if (front < -0.85) return backHead(fig, J, P, earTwitch);
  // 側面頭（sit/lie/curl 位置不同）
  let hx = 0.54 * L, hy = 0.86 * L + headUp;
  if (mode === 'sit') { hx = 0.34 * L; hy = 0.94 * L + headUp; }
  if (mode === 'lie') { hx = 0.56 * L; hy = 0.56 * L + headUp; }
  if (mode === 'curl') { hx = 0.34 * L; hy = 0.34 * L; }
  const hr = 0.165 * L;
  ell(hx - hr * 0.10, hy - hr * 0.55, hr * 1.02, hr * 0.92, P.coatBody);  // 蓋引擎頭球的頰/頸團
  if (mode !== 'lie' && mode !== 'curl') {   // 頸+白胸在 head layer 重畫，蓋引擎脖子膠囊
    poly([[0.26 * L, 0.77 * L], [0.48 * L, 0.90 * L + headUp], [0.60 * L, 0.72 * L + headUp],
      [0.45 * L, 0.46 * L], [0.32 * L, 0.52 * L]], P.coatBody);
    if (mode === 'sit') ell(0.36 * L, 0.54 * L, 0.07 * L, 0.22 * L, P.white, 0.08);
    else ell((0.42 + front * 0.02) * L, 0.58 * L, (0.055 + front * 0.045) * L, 0.155 * L, P.white, 0.12);
  }
  // 遠耳
  poly([[hx - hr * 0.72, hy + hr * 0.42], [hx - hr * 0.10, hy + hr * 0.62], [hx - hr * 0.52 - earTwitch, hy + hr * 1.52]], P.earFar);
  // 近耳：寬三角、尖微後
  poly([[hx - hr * 0.48, hy + hr * 0.55], [hx + hr * 0.38, hy + hr * 0.68], [hx - hr * 0.02 - earTwitch, hy + hr * 1.72]], P.ear);
  // 頭骨+臉頰（圓寬，不是楔形球）
  ell(hx - hr * 0.06, hy + hr * 0.08, hr * 0.92, hr * 0.88, P.headCoat, -0.05);
  poly([[hx + hr * 0.30, hy + hr * 0.72], [hx + hr * 0.86, hy + hr * 0.34], [hx + hr * 0.92, hy - hr * 0.10],
    [hx + hr * 0.72, hy - hr * 0.62], [hx + hr * 0.18, hy - hr * 0.58]], P.headCoat);  // 額→短鼻
  poly([[hx - hr * 0.14, hy + hr * 0.82], [hx + hr * 0.10, hy + hr * 0.88], [hx - hr * 0.01 - earTwitch, hy + hr * 1.40]], P.pink);
  for (const off of [-0.30, -0.06, 0.18])
    line(hx + hr * off, hy + hr * 0.86, hx + hr * (off + 0.03), hy + hr * 0.60, P.headStripe);
  if (front < -0.2) return;
  // 白鼻樑窄條 + 白口鼻/下巴
  poly([[hx + hr * 0.60, hy + hr * 0.58], [hx + hr * 0.88, hy + hr * 0.10], [hx + hr * 0.82, hy - hr * 0.30],
    [hx + hr * 0.60, hy - hr * 0.08]], P.faceWhite);
  ell(hx + hr * 0.68, hy - hr * 0.40, hr * 0.24, hr * 0.21, P.faceWhite);
  ell(hx + hr * 0.48, hy - hr * 0.70, hr * 0.28, hr * 0.14, P.faceWhite);
  // 近眼大奶霧（杏仁、眼眶深色墊底）；眨眼變線
  if (pose?.blink) {
    line(hx + hr * 0.14, hy + hr * 0.16, hx + hr * 0.48, hy + hr * 0.12, P.lid);
  } else {
    ell(hx + hr * 0.30, hy + hr * 0.12, hr * 0.23, hr * 0.26, P.lid);
    ell(hx + hr * 0.30, hy + hr * 0.11, hr * 0.19, hr * 0.22, P.fogNear);
    ell(hx + hr * 0.37, hy + hr * 0.21, hr * 0.055, hr * 0.055, P.faceWhite);
  }
  if (front > 0.25 && !pose?.blink) {   // 3/4 遠眼小深琥珀+霧斑，貼鼻樑
    ell(hx + hr * 0.62, hy + hr * 0.15, hr * 0.12, hr * 0.20, P.lid);
    ell(hx + hr * 0.62, hy + hr * 0.14, hr * 0.085, hr * 0.16, P.fogFar);
    ell(hx + hr * 0.65, hy + hr * 0.20, hr * 0.045, hr * 0.08, P.fogNear);
  }
  ell(hx + hr * 0.90, hy - hr * 0.20, hr * 0.12, hr * 0.085, P.pink);       // 粉鼻
  line(hx + hr * 0.84, hy - hr * 0.38, hx + hr * 0.68, hy - hr * 0.50, P.lid);
  line(hx + hr * 0.66, hy - hr * 0.34, hx + hr * 1.18, hy - hr * 0.24, P.faceWhite);  // 鬍鬚短
  line(hx + hr * 0.66, hy - hr * 0.48, hx + hr * 1.12, hy - hr * 0.62, P.faceWhite);
}
function softStripesLie(L, P, cap) {
  for (const u of [-0.30, -0.16, -0.02, 0.12, 0.26])
    cap(u * L, 0.48 * L, (u + 0.03) * L, 0.36 * L, 0.013 * L, 0.011 * L, P.stripe);
}
// 正面身：梨形坐姿/站姿，z 分左右、solid 給寬度
function frontBody(fig, J, P, mode, pose) {
  const L = J.L, sit = mode === 'sit' || mode === 'lie' || mode === 'curl';
  // 尾巴繞側邊到前面
  fig.z(0.30 * L); fig.capsule(0, 0.10 * L, 0, 0.05 * L, 0.045 * L, 0.042 * L, P.coatBody);
  fig.z(0.22 * L); fig.capsule(0, 0.05 * L, 0, 0.045 * L, 0.042 * L, 0.038 * L, P.stripe);
  fig.z(0.13 * L); fig.ellipse(0, 0.045 * L, 0.06 * L, 0.034 * L, P.white);
  fig.z(0);
  for (const side of [-1, 1]) {   // 後腿臀團
    fig.z(side * 0.18 * L); fig.solid(0.85);
    fig.ellipse(0, (sit ? 0.24 : 0.30) * L, 0.15 * L, (sit ? 0.26 : 0.30) * L, P.coatBody);
    fig.solid(0);
  }
  fig.z(0); fig.solid(1.0);
  fig.ellipse(0, (sit ? 0.50 : 0.54) * L, 0.24 * L, (sit ? 0.36 : 0.34) * L, P.coatBody);  // 軀幹
  fig.solid(0);
  // 白胸倒三角：上寬下尖
  fig.solid(0.9); fig.ellipse(0, 0.62 * L, 0.16 * L, 0.20 * L, P.white);
  fig.ellipse(0, 0.40 * L, 0.10 * L, 0.18 * L, P.white); fig.solid(0);
  for (const side of [-1, 1]) {   // 前腿直柱 + 白爪
    fig.z(side * 0.135 * L);
    fig.capsule(0, 0.44 * L, 0, 0.07 * L, 0.058 * L, 0.048 * L, P.coatBody);
    fig.solid(1.1); fig.ellipse(0, 0.04 * L, 0.068 * L, 0.034 * L, P.white); fig.solid(0);
    fig.z(side * 0.24 * L);       // 側腹軟紋
    fig.capsule(0, 0.58 * L, 0, 0.44 * L, 0.012 * L, 0.010 * L, P.stripe);
  }
  fig.z(0);
  fig.capsule(0, 0.42 * L, 0, 0.10 * L, 0.010 * L, 0.010 * L, P.stripe);  // 兩前腿之間的縫
  fig.z(0);
}
function frontHead(fig, J, P, pose, headUp, earTwitch) {
  const L = J.L, hy = 0.94 * L + headUp, hr = 0.21 * L;
  fig.z(0); fig.solid(0.9);   // 白胸在 head layer 重畫，蓋引擎脖子
  fig.ellipse(0, 0.62 * L, 0.16 * L, 0.20 * L, P.white);
  fig.ellipse(0, 0.40 * L, 0.10 * L, 0.18 * L, P.white); fig.solid(0);
  for (const side of [-1, 1]) {   // 耳：寬三角
    fig.z(side * 0.13 * L);
    fig.capsule(0, hy + hr * 0.55, 0, hy + hr * 1.45 - earTwitch, hr * 0.42, hr * 0.07, side < 0 ? P.earFar : P.ear);
    fig.capsule(0, hy + hr * 0.82, 0, hy + hr * 1.22 - earTwitch, hr * 0.18, hr * 0.04, P.pink);
  }
  fig.z(0); fig.solid(1.0);
  fig.ellipse(0, hy, hr * 1.02, hr * 0.94, P.headCoat);                    // 圓寬頭
  fig.ellipse(0, hy - hr * 0.42, hr * 0.88, hr * 0.60, P.headCoat);        // 臉頰
  fig.solid(0);
  for (const off of [-0.36, -0.13, 0.13, 0.36]) {
    fig.z(off * hr); fig.line(0, hy + hr * 0.92, 0, hy + hr * 0.64, P.headStripe);
  }
  fig.z(0); fig.solid(0.55);
  fig.ellipse(0, hy + hr * 0.10, hr * 0.30, hr * 0.66, P.faceWhite);       // 窄白鼻樑
  fig.solid(0.85);
  fig.ellipse(0, hy - hr * 0.52, hr * 0.46, hr * 0.32, P.faceWhite);       // 白口鼻/下巴
  fig.solid(0);
  // 雙眼都霧不等：看者右（z 負？照真照片右奶霧）大奶霧、左小深琥珀
  const eye = (side, ramp, r) => {
    fig.z(side * hr * 0.46); fig.solid(1);
    fig.ellipse(0, hy + hr * 0.16, hr * r, hr * 0.27, P.lid);
    fig.ellipse(0, hy + hr * 0.15, hr * (r - 0.05), hr * 0.23, ramp);
    fig.solid(0); fig.z(0);
  };
  if (pose?.blink) {
    for (const side of [-1, 1]) { fig.z(side * hr * 0.46); fig.line(0, hy + hr * 0.14, 0, hy + hr * 0.14, P.lid); }
    fig.z(0);
  } else { eye(-1, P.fogNear, 0.26); eye(1, P.fogFar, 0.23); }
  fig.solid(1); fig.ellipse(0, hy - hr * 0.42, hr * 0.15, hr * 0.10, P.pink); fig.solid(0);
  fig.line(0, hy - hr * 0.54, 0, hy - hr * 0.66, P.lid);
}
function backBody(fig, J, P, mode, tailSwing) {
  const L = J.L;
  fig.z(0.14 * L + tailSwing); fig.capsule(0, 0.62 * L, 0, 1.04 * L, 0.05 * L, 0.04 * L, P.coatBody);
  fig.ellipse(0, 1.08 * L, 0.045 * L, 0.06 * L, P.white); fig.z(0);
  for (const side of [-1, 1]) {
    fig.z(side * 0.17 * L); fig.solid(0.85);
    fig.ellipse(0, 0.34 * L, 0.16 * L, 0.30 * L, P.coatBody); fig.solid(0);
    fig.capsule(0, 0.30 * L, 0, 0.07 * L, 0.055 * L, 0.046 * L, P.coatBody);
    fig.solid(1.1); fig.ellipse(0, 0.04 * L, 0.066 * L, 0.033 * L, P.white); fig.solid(0);
  }
  fig.z(0); fig.solid(1.0);
  fig.ellipse(0, 0.58 * L, 0.26 * L, 0.30 * L, P.coatBody); fig.solid(0);
  for (const off of [-0.14, 0, 0.14]) {
    fig.z(off * L); fig.capsule(0, 0.80 * L, 0, 0.62 * L, 0.012 * L, 0.010 * L, P.stripe);
  }
  fig.z(0);
}
function backHead(fig, J, P, earTwitch) {
  const L = J.L, hy = 0.94 * L, hr = 0.21 * L;
  for (const side of [-1, 1]) {
    fig.z(side * 0.13 * L);
    fig.capsule(0, hy + hr * 0.55, 0, hy + hr * 1.45 - earTwitch, hr * 0.42, hr * 0.07, side < 0 ? P.earFar : P.ear);
  }
  fig.z(0); fig.solid(1.0);
  fig.ellipse(0, hy, hr * 1.02, hr * 0.94, P.headCoat); fig.solid(0);
  for (const off of [-0.3, 0, 0.3]) {
    fig.z(off * hr); fig.capsule(0, hy + hr * 0.8, 0, hy + hr * 0.3, 0.012 * L, 0.010 * L, P.headStripe);
  }
  fig.z(0);
}

/** @param {number} L body length px (chest→rump); ratios fixed, only L changes per game */
export function makeJumi(L = 54, extra = {}) {
  let rig = null;
  rig = createQuadruped({ L, girth: 0.36, coat: COAT, belly: COAT, dark: BELLY, outline: 0x4a2c14,
    legs: 0.42, neck: 0.06, snout: 0.0, headSize: 0.19, tailW: 0.05, tailLen: 0, ears: 'none',
    name: 'jumi', parts: catParts.parts,
    add(fig, J, layer) { drawJumi(fig, J, layer, rig?.pose); }, ...extra });
  const build0 = rig.build;
  rig.build = () => { build0(); rig.eye.on = false; rig.eyeFar.on = false; };  // 引擎黑點眼不要，霧眼自己畫
  return rig;
}
