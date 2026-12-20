// 焗米 pixelcore 角色 v5 — 側面重做（2026-12-20 使用者判 v4「超怪、哪裡像、側面超慘」）。
// v4 病根是比例單位誤讀：headSize 是頭「半徑」/L（0.32 → 頭寬 0.67L 的大頭球）、
// girth 是身深直徑/L（0.78 → 桶身）、legs 0.36 短腿、tailW 是半徑（0.07 → 直徑 0.14L 香腸尾）。
// v5 照真照片（jumi-sit/jumi-photo）量：頭寬 ≈0.37L、身深 ≈0.54L、腿長 ≈0.50L、
// 耳高 ≈頭半徑、尾徑 ≈0.076L。身分：橘虎斑（背/腿飽和橘、亮部奶橘）、白鼻樑窄三角、
// 白口鼻/下巴、大白胸、白爪（腿是橘的）、粉鼻粉內耳、雙眼都霧程度不同
// （近眼大顆奶霧藍灰、遠眼較小深琥珀帶霧斑）、歪頭、不穿衣服。
import { rampFrom, createQuadruped } from './engine/pixelcore.js';

export const COAT = rampFrom([0x7a3f16, 0xb96a28, 0xe08b3e, 0xf0aa60, 0xf7c489], 5);
export const STRIPE = rampFrom([0xa8642c, 0xd18a42, 0xeda964], 3);
export const BELLY = rampFrom([0x9a8a76, 0xd8c8ae, 0xf7ecd8, 0xfffaf0], 4);
export const FOGNEAR = rampFrom([0x54626e, 0x8ba0ae, 0xc4d3db, 0xeef4f6], 3);
export const FOGFAR = rampFrom([0x3d2812, 0x6e4e22, 0xa8895a, 0xd9c69e], 3);
export const PINK = rampFrom([0x9e5560, 0xd98a92, 0xf4c2c4], 3);
export const JUMI_RAMPS = [COAT, BELLY, FOGNEAR, FOGFAR, PINK, STRIPE];

export const catParts = { parts: {
    fogNear: { ramp: FOGNEAR, layer: 'head', flat: true },
    fogFar: { ramp: FOGFAR, layer: 'head', flat: true },
    coatBody: { ramp: COAT, layer: 'body', flat: true, seam: false },
    white: { ramp: BELLY, layer: 'body', flat: true, seam: false },
    stripe: { ramp: STRIPE, layer: 'body', flat: true, seam: false },
    ear: { ramp: COAT, layer: 'head', flat: true, seam: false },
    earFar: { ramp: COAT, dim: 1, layer: 'head', flat: true },
    headCoat: { ramp: COAT, layer: 'head', flat: true, seam: false },
    headStripe: { ramp: STRIPE, layer: 'head', flat: true, seam: false },
    lid: { ramp: COAT, dim: 2, layer: 'head', flat: true },
    faceWhite: { ramp: BELLY, layer: 'head', flat: true },
    pink: { ramp: PINK, layer: 'head', flat: true },
    whiteFront: { ramp: BELLY, layer: 'front', flat: true, seam: false } },
  add(fig, J, layer) {
    const L = J.L;
    if (layer === 'front') {            // 正面白胸倒三角（最後畫，壓過引擎身體球）
      if (fig.front <= 0.55) return;
      fig.z(0); fig.solid(0.65);
      fig.ellipse(J.bodyU + L * 0.2, J.bodyV + L * 0.18, L * 0.16, L * 0.12, fig.part.whiteFront);
      fig.solid(0.45);
      fig.ellipse(J.bodyU + L * 0.2, J.bodyV - L * 0.02, L * 0.12, L * 0.18, fig.part.whiteFront);
      fig.solid(0); fig.z(0);
      return;
    }
    if (layer === 'body') {
      if (fig.front > 0.55) {           // 正面：白胸兜窄長，不是整片白肚袋子
        for (const side of [-1, 1]) { fig.z(side * L * 0.13); fig.solid(0.6);
          fig.ellipse(J.bodyU - L * 0.05, J.bodyV - L * 0.12, L * 0.16, L * 0.24, fig.part.coatBody); }
        fig.solid(0); fig.z(0);
        return;
      }
      if (fig.front < -0.55) return;    // 背面不畫胸
      // 側面身形：肩與後腿臀部是兩個肌肉塊，腰收進去；引擎橢圓只是底，不是整隻貓
      // 白胸：頸下沿胸口往下收進前腿之間（真焗米最醒目的一大片白）
      fig.ellipse(J.bodyU + L * 0.47, J.bodyV - L * 0.02, L * (0.015 + 0.04 * Math.max(0, 1 - Math.abs(fig.front))), L * 0.19, fig.part.white, -0.15);
      // 白腹底（參考圖側面下腹整片白，收在輪廓內）
      fig.ellipse(J.bodyU + L * 0.08, J.bodyV - L * 0.245, L * 0.24, L * 0.045, fig.part.white);
      // 軟虎斑：參考圖是多條波浪豎紋，淡、斷、貼背
      for (const [off, len] of [[-0.36, 0.16], [-0.22, 0.2], [-0.08, 0.17], [0.06, 0.19], [0.2, 0.15], [0.33, 0.12]])
        fig.capsule(J.bodyU + L * off, J.bodyV + L * 0.22, J.bodyU + L * (off + 0.03), J.bodyV + L * (0.22 - len),
          Math.max(0.8, L * 0.014), Math.max(0.8, L * 0.014), fig.part.stripe);
      return;
    }
    if (layer !== 'head') return;
    const hu = J.headU, hv = J.headV, hr = J.headR, front = fig.front;
    const cx = hu, cy = hv;

    if (front > 0.55) {  // 正面：照 jumi-sit——高三角耳、窄白鼻樑、圓眼雙霧不等
      const earF = (side, part) => { fig.z(side * hr * 0.58);
        fig.capsule(cx, cy + hr * 0.5, cx, cy + hr * 1.28, hr * 0.38, hr * 0.08, part); fig.z(0); };
      earF(-1, fig.part.earFar); earF(1, fig.part.ear);
      fig.solid(1);
      fig.ellipse(cx, cy + hr * 0.08, hr * 0.94, hr * 0.86, fig.part.headCoat);
      fig.ellipse(cx, cy - hr * 0.38, hr * 0.86, hr * 0.58, fig.part.headCoat);   // 臉頰
      fig.solid(0);
      const inner = (side) => { fig.z(side * hr * 0.58);
        fig.capsule(cx, cy + hr * 0.78, cx, cy + hr * 1.12, hr * 0.15, hr * 0.04, fig.part.pink); fig.z(0); };
      inner(-1); inner(1);
      for (const off of [-0.34, -0.12, 0.12, 0.34]) { fig.z(off * hr); fig.line(cx, cy + hr * 0.9, cx, cy + hr * 0.64, fig.part.headStripe); fig.z(0); }
      // 窄白鼻樑三角：額下兩眼之間收窄、往鼻放寬（v4 畫成整臉白面具）
      fig.solid(0.5); fig.ellipse(cx, cy + hr * 0.02, hr * 0.2, hr * 0.62, fig.part.faceWhite); fig.solid(0);
      fig.solid(0.75); fig.ellipse(cx, cy - hr * 0.5, hr * 0.44, hr * 0.3, fig.part.faceWhite); fig.solid(0); // 白口鼻/下巴
      const eyeF = (side, ramp, r) => { fig.z(side * hr * 0.44); fig.solid(1);
        fig.ellipse(cx, cy + hr * 0.14, hr * r, hr * 0.27, fig.part.lid);
        fig.ellipse(cx, cy + hr * 0.13, hr * (r - 0.045), hr * 0.23, ramp); fig.solid(0); fig.z(0); };
      eyeF(-1, fig.part.fogNear, 0.24); eyeF(1, fig.part.fogFar, 0.21);   // 看者右=奶霧（照真照片）
      fig.solid(1); fig.ellipse(cx, cy - hr * 0.42, hr * 0.14, hr * 0.09, fig.part.pink); fig.solid(0);
      fig.line(cx, cy - hr * 0.52, cx, cy - hr * 0.64, fig.part.lid);
      return;
    }

    // 側面（重點）：楔形貓頭——額頭斜下到短鼻、臉頰在後下、耳高約一個頭半徑
    // 遠耳（偏後、暗一階）
    fig.poly([cx - hr * 0.78, cx - hr * 0.16, cx - hr * 0.66], [cy + hr * 0.42, cy + hr * 0.68, cy + hr * 1.45], 3, fig.part.earFar);
    // 近耳：耳根寬、尖朝上微後
    fig.poly([cx - hr * 0.5, cx + hr * 0.42, cx - hr * 0.06], [cy + hr * 0.6, cy + hr * 0.72, cy + hr * 1.65], 3, fig.part.ear);
    // 頭骨 + 臉頰（不是正圓球）
    fig.ellipse(cx - hr * 0.08, cy + hr * 0.1, hr * 0.88, hr * 0.82, fig.part.headCoat, -0.06);
    fig.ellipse(cx - hr * 0.2, cy - hr * 0.36, hr * 0.72, hr * 0.56, fig.part.headCoat);
    // 額→鼻楔形
    fig.poly([cx + hr * 0.12, cx + hr * 0.72, cx + hr * 0.86, cx + hr * 0.56, cx + hr * 0.02],
             [cy + hr * 0.64, cy + hr * 0.34, cy - hr * 0.24, cy - hr * 0.7, cy - hr * 0.52], 5, fig.part.headCoat);
    // 粉內耳
    fig.poly([cx - hr * 0.18, cx + hr * 0.16, cx - hr * 0.02], [cy + hr * 0.82, cy + hr * 0.88, cy + hr * 1.42], 3, fig.part.pink);
    // 額頭 M 紋短細
    for (const off of [-0.32, -0.08, 0.16]) fig.line(cx + hr * off, cy + hr * 0.88, cx + hr * (off + 0.03), cy + hr * 0.62, fig.part.headStripe);
    if (front < -0.2) return;                          // 背面：沒有臉
    // 白鼻樑：沿鼻樑一條窄白，不是半張臉
    fig.poly([cx + hr * 0.44, cx + hr * 0.82, cx + hr * 0.58], [cy + hr * 0.52, cy - hr * 0.18, cy - hr * 0.4], 3, fig.part.faceWhite);
    // 白口鼻+下巴（小）
    fig.ellipse(cx + hr * 0.6, cy - hr * 0.46, hr * 0.26, hr * 0.22, fig.part.faceWhite);
    fig.ellipse(cx + hr * 0.4, cy - hr * 0.74, hr * 0.36, hr * 0.18, fig.part.faceWhite);
    // 近眼：大、圓、整顆奶霧（真焗米眼睛不小，不要瞇成縫）
    fig.ellipse(cx + hr * 0.22, cy + hr * 0.14, hr * 0.23, hr * 0.25, fig.part.lid);
    fig.ellipse(cx + hr * 0.22, cy + hr * 0.13, hr * 0.19, hr * 0.21, fig.part.fogNear);
    fig.ellipse(cx + hr * 0.3, cy + hr * 0.24, hr * 0.06, hr * 0.06, fig.part.faceWhite); // 高光
    // 遠眼：貼鼻樑的小片深琥珀+霧斑（3/4 臉，不是正面擠過來）
    if (front > 0.25) {
      fig.ellipse(cx + hr * 0.56, cy + hr * 0.12, hr * 0.13, hr * 0.21, fig.part.lid);
      fig.ellipse(cx + hr * 0.56, cy + hr * 0.11, hr * 0.09, hr * 0.17, fig.part.fogFar);
      fig.ellipse(cx + hr * 0.59, cy + hr * 0.18, hr * 0.05, hr * 0.09, fig.part.fogNear);
    }
    // 粉鼻 + 嘴 + 鬍鬚
    fig.ellipse(cx + hr * 0.84, cy - hr * 0.28, hr * 0.13, hr * 0.09, fig.part.pink);
    fig.line(cx + hr * 0.76, cy - hr * 0.46, cx + hr * 0.62, cy - hr * 0.58, fig.part.lid);
    fig.line(cx + hr * 0.6, cy - hr * 0.4, cx + hr * 1.28, cy - hr * 0.26, fig.part.faceWhite);
    fig.line(cx + hr * 0.6, cy - hr * 0.54, cx + hr * 1.22, cy - hr * 0.7, fig.part.faceWhite);
  } };

/** @param {number} L body length px (chest→rump); ratios fixed, only L changes per game */
export function makeJumi(L = 54, extra = {}) {
  return createQuadruped({ L, girth: 0.58, coat: COAT, belly: COAT, dark: BELLY, outline: 0x3a2110,
    legs: 0.44, neck: 0.1, snout: 0.22, headSize: 0.2, tailW: 0.04, tailLen: 0.9, ears: 'none',
    name: 'jumi', ...catParts, ...extra });
}
