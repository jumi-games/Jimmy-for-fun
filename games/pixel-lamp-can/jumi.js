// 焗米 pixelcore 角色 v4 — 照真焗米照片量測（jumi-photo/jumi-sit/jumi-head），不貼圖、不改眼。
// 身分：淺奶橘虎斑、白鼻樑三角（鼻→額、兩眼之間）、白口鼻/下巴、大白胸+白肚、白爪（腿是橘的）、
// 粉鼻粉內耳、寬臉頰、頭約 0.34L（不是大頭球）、中型三角耳、雙眼都霧程度不同：
// 近眼奶霧藍灰半瞇、遠眼較小深琥珀帶霧斑；歪頭瞇眼；不穿衣服。
import { rampFrom, createQuadruped } from './engine/pixelcore.js';

export const COAT = rampFrom([0x8a5a34, 0xc98d54, 0xeab377, 0xf7cd9a, 0xffe3bc], 5);
export const STRIPE = rampFrom([0xa06a3c, 0xc98d54, 0xeab377], 3);   // 淺奶橘
export const BELLY = rampFrom([0x9a8a76, 0xd8c8ae, 0xf7ecd8, 0xfffaf0], 4);              // 白胸/肚/爪/鼻樑
export const FOGNEAR = rampFrom([0x54626e, 0x8ba0ae, 0xc4d3db, 0xeef4f6], 3);           // 近眼整顆奶霧
export const FOGFAR = rampFrom([0x3d2812, 0x6e4e22, 0xa8895a, 0xd9c69e], 3);            // 遠眼深琥珀+霧斑
export const PINK = rampFrom([0x9e5560, 0xd98a92, 0xf4c2c4], 3);
export const JUMI_RAMPS = [COAT, BELLY, FOGNEAR, FOGFAR, PINK, STRIPE];

export const catParts = { parts: {
    fogNear: { ramp: FOGNEAR, layer: 'head', flat: true },
    fogFar: { ramp: FOGFAR, layer: 'head', flat: true },
    white: { ramp: BELLY, layer: 'body', flat: true },
    stripe: { ramp: STRIPE, layer: 'body', flat: true },
    ear: { ramp: COAT, layer: 'head', flat: true },
    earFar: { ramp: COAT, dim: 1, layer: 'head', flat: true },
    headCoat: { ramp: COAT, layer: 'head', flat: true },
    headStripe: { ramp: STRIPE, layer: 'head', flat: true },
    lid: { ramp: COAT, dim: 2, layer: 'head', flat: true },
    faceWhite: { ramp: BELLY, layer: 'head', flat: true },
    pink: { ramp: PINK, layer: 'head', flat: true } },
  add(fig, J, layer) {
    const L = J.L;
    if (layer === 'body') {
      // 大白胸脯：胸前到肚子一整片（真焗米的白圍兜），不是一小塊
      if (fig.front > 0.55) { fig.z(L * 0.18); fig.solid(0.7); fig.ellipse(J.bodyU + L * 0.12, J.bodyV - L * 0.02, L * 0.17, L * 0.3, fig.part.white); fig.solid(0); fig.z(0); }
      else fig.ellipse(J.bodyU + L * 0.38, J.bodyV - L * 0.06, L * 0.13, L * 0.22, fig.part.white, -0.3);
      // 背側細虎斑：短、淡、斜
      for (const off of [-0.34, -0.16, 0.02, 0.2]) fig.capsule(J.bodyU + L * off, J.bodyV + L * 0.27,
        J.bodyU + L * (off + 0.04), J.bodyV + L * 0.13, Math.max(0.7, L * 0.014), Math.max(0.7, L * 0.014), fig.part.stripe);
      return;
    }
    if (layer !== 'head') return;
    const hu = J.headU, hv = J.headV, hr = J.headR, front = fig.front;
    const cx = hu - hr * 0.08, cy = hv - hr * 0.02;               // 頭坐在肩上，不另外浮一顆球

    if (front > 0.55) {  // 正面：z 軸分左右，solid 給頭寬度；白鼻樑正中，雙霧眼左右不等（照真照片：看者右大奶霧）
      const earF = (side, part) => { fig.z(side * hr * 0.6);
        fig.capsule(cx, cy + hr * 0.62, cx, cy + hr * 1.34, hr * 0.27, hr * 0.06, part); fig.z(0); };
      earF(-1, fig.part.ear); earF(1, fig.part.ear);
      fig.solid(1); fig.ellipse(cx, cy, hr * 1.02, hr * 0.98, fig.part.headCoat);
      fig.ellipse(cx, cy - hr * 0.36, hr * 0.92, hr * 0.6, fig.part.headCoat); fig.solid(0);
      const inner = (side) => { fig.z(side * hr * 0.6);
        fig.capsule(cx, cy + hr * 0.84, cx, cy + hr * 1.18, hr * 0.12, hr * 0.03, fig.part.pink); fig.z(0); };
      inner(-1); inner(1);
      for (const off of [-0.36, -0.12, 0.12, 0.36]) { fig.z(off * hr); fig.line(cx, cy + hr * 0.94, cx, cy + hr * 0.68, fig.part.headStripe); fig.z(0); }
      fig.solid(0.55); fig.ellipse(cx, cy - hr * 0.05, hr * 0.52, hr * 0.78, fig.part.faceWhite); fig.solid(0);
      fig.solid(0.8); fig.ellipse(cx, cy - hr * 0.52, hr * 0.5, hr * 0.3, fig.part.faceWhite); fig.solid(0);
      const eyeF = (side, ramp, r) => { fig.z(side * hr * 0.46); fig.solid(1);
        fig.ellipse(cx, cy + hr * 0.1, hr * r, hr * 0.16, fig.part.lid);
        fig.ellipse(cx, cy + hr * 0.07, hr * (r - 0.04), hr * 0.12, ramp); fig.solid(0); fig.z(0); };
      eyeF(-1, fig.part.fogNear, 0.24); eyeF(1, fig.part.fogFar, 0.22);
      fig.z(hr * 0.42); fig.solid(1); fig.ellipse(cx, cy + hr * 0.12, hr * 0.09, hr * 0.06, fig.part.fogNear); fig.solid(0); fig.z(0);
      fig.solid(1); fig.ellipse(cx, cy - hr * 0.44, hr * 0.15, hr * 0.1, fig.part.pink); fig.solid(0);
      fig.line(cx, cy - hr * 0.54, cx, cy - hr * 0.66, fig.part.lid);
      return;
    }
    // 中型三角耳：耳根寬、耳高約 0.62hr、尖微鈍；遠耳小一號偏後（歪頭感）
    fig.poly([cx - hr * 0.98, cx - hr * 0.3, cx - hr * 0.82], [cy + hr * 0.48, cy + hr * 0.76, cy + hr * 1.22], 3, fig.part.earFar);
    fig.poly([cx - hr * 0.4, cx + hr * 0.46, cx + hr * 0.0], [cy + hr * 0.74, cy + hr * 0.82, cy + hr * 1.38], 3, fig.part.ear);
    // 寬臉頰頭形：下半寬、上半收
    fig.ellipse(cx, cy, hr * 1.04, hr * 0.96, fig.part.headCoat, -0.05);
    fig.ellipse(cx + hr * 0.05, cy - hr * 0.34, hr * 0.92, hr * 0.62, fig.part.headCoat);
    // 粉內耳（近耳）
    fig.poly([cx - hr * 0.1, cx + hr * 0.2, cx + hr * 0.02], [cy + hr * 0.86, cy + hr * 0.92, cy + hr * 1.16], 3, fig.part.pink);
    // 額頭 M 紋：三條短細紋
    for (const off of [-0.34, -0.08, 0.18]) fig.line(cx + hr * off, cy + hr * 0.92, cx + hr * (off + 0.03), cy + hr * 0.66, fig.part.headStripe);
    if (front < -0.2) return;                          // 背面：沒有臉
    // 白鼻樑三角：鼻尖往上收進兩眼之間到額頭（真焗米最認得出的一筆）
    fig.poly([cx + hr * 0.58, cx + hr * 1.0, cx + hr * 0.38], [cy - hr * 0.58, cy - hr * 0.28, cy + hr * 0.52], 3, fig.part.faceWhite);
    // 白口鼻+下巴
    fig.ellipse(cx + hr * 0.7, cy - hr * 0.44, hr * 0.34, hr * 0.24, fig.part.faceWhite);
    fig.ellipse(cx + hr * 0.36, cy - hr * 0.74, hr * 0.36, hr * 0.18, fig.part.faceWhite);
    // 雙眼都霧、程度不同、杏仁形半瞇（不是直立白橢圓）：近眼大奶霧、遠眼小深琥珀帶霧斑
    // 近眼
    fig.ellipse(cx + hr * 0.18, cy + hr * 0.1, hr * 0.24, hr * 0.17, fig.part.lid);
    fig.ellipse(cx + hr * 0.18, cy + hr * 0.07, hr * 0.2, hr * 0.13, fig.part.fogNear);
    fig.line(cx - hr * 0.04, cy + hr * 0.24, cx + hr * 0.4, cy + hr * 0.2, fig.part.lid);   // 上眼瞼壓下來=瞇
    // 遠眼（貼鼻樑、較小、位置略低=歪頭）
    fig.ellipse(cx + hr * 0.62, cy + hr * 0.08, hr * 0.17, hr * 0.14, fig.part.lid);
    fig.ellipse(cx + hr * 0.62, cy + hr * 0.06, hr * 0.14, hr * 0.11, fig.part.fogFar);
    fig.ellipse(cx + hr * 0.66, cy + hr * 0.1, hr * 0.08, hr * 0.06, fig.part.fogNear);   // 霧斑
    fig.line(cx + hr * 0.48, cy + hr * 0.14, cx + hr * 0.8, cy + hr * 0.1, fig.part.lid);
    // 粉鼻 + 嘴
    fig.ellipse(cx + hr * 0.98, cy - hr * 0.34, hr * 0.14, hr * 0.1, fig.part.pink);
    fig.line(cx + hr * 0.92, cy - hr * 0.48, cx + hr * 0.8, cy - hr * 0.58, fig.part.lid);
    // 鬍鬚兩根
    fig.line(cx + hr * 0.72, cy - hr * 0.42, cx + hr * 1.5, cy - hr * 0.28, fig.part.faceWhite);
    fig.line(cx + hr * 0.72, cy - hr * 0.56, cx + hr * 1.44, cy - hr * 0.72, fig.part.faceWhite);
  } };

/** @param {number} L body length px; ratios fixed, only L changes per game */
export function makeJumi(L = 54, extra = {}) {
  return createQuadruped({ L, girth: 0.78, coat: COAT, belly: COAT, dark: BELLY, outline: 0x3a2110,
    legs: 0.36, neck: 0.05, snout: 0.12, headSize: 0.32, tailW: 0.07, tailLen: 0.85, ears: 'none',
    name: 'jumi', ...catParts, ...extra });
}
