// 焗米 sprite 版（2026-12-20 使用者判引擎貓正面側面都噁心，令換參考 sprite、四款退役引擎貓）。
// 圖源：使用者給的角色參考圖（front/side），去灰底裁切後縮到本款尺寸，量化色 + RLE 編進本檔；
// 原始裁切存 repo assets/jumi-ref-front.png / jumi-ref-side.png。引擎只負責場景光影，
// 貓是 sprite 以 batch rect 畫進同一光影管線（會被路燈/夜色照），不再用 createQuadruped 畫焗米。
// 身分照參考圖：奶橘虎斑、白鼻樑、白口鼻、大白胸、白爪、粉鼻粉內耳、雙眼都霧程度不同
// （看者右大奶霧藍、看者左小深琥珀）、不穿衣服。正面不翻面（翻了霧眼左右就錯），側面參考圖朝左。
import { rampFrom, liveStyle, Z, actorBox } from './engine/pixelcore.js';

export const COAT = rampFrom([0x8a4d1c, 0xc47a34, 0xe79f52, 0xf6c07a, 0xfbe0b0], 5);
export const STRIPE = rampFrom([0xc07c38, 0xdd9a50, 0xf0bc7a], 3);
export const BELLY = rampFrom([0x9a8a76, 0xd8c8ae, 0xf7ecd8, 0xfffaf0], 4);
export const FOGNEAR = rampFrom([0x54626e, 0x8ba0ae, 0xc4d3db, 0xeef4f6], 3);
export const FOGFAR = rampFrom([0x3d2812, 0x6e4e22, 0xa8895a, 0xd9c69e], 3);
export const PINK = rampFrom([0x9e5560, 0xd98a92, 0xf4c2c4], 3);
export const JUMI_RAMPS = [COAT, BELLY, FOGNEAR, FOGFAR, PINK, STRIPE];

const CS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~';
const PALETTE = [0x8fb4c8,0x5a3d22,0xe88a96,0x6b3d1e,0xf6f0e1,0xf4ecdb,0xf5ead7,0xf0e9d8,0xf5e2ca,0xece0cd,0xe9d6bf,0xebc7a0,0xe0c8ab,0xe6bb85,0xe0ba91,0xd9c9b4,0xd9bfa2,0xd1c1af,0xccb9a4,0xe7b376,0xe3b273,0xe2b378,0xe0b27a,0xe1ae6f,0xe2ae69,0xe1aa69,0xddaf78,0xdca971,0xdba568,0xdca361,0xd4ae89,0xd6a474,0xc3ad9a,0xd99f6b,0xd99d5c,0xd39d6c,0xd7965d,0xd2955c,0xd0955e,0xd08e53,0xcc986a,0xcc905b,0xcb8b54,0xc19572,0xc38c5e,0xb19b8b,0xaf8e79,0xca854e,0xc5834d,0xc18452,0xbf7c49,0xb7825a,0xb7794d,0xab7c5b,0x9c7d6c,0xb3744a,0xad6e44,0xa56f49,0x977058,0x9f6542,0x8f6246,0x865437];
const SPRITES = {"side": {"w": 58, "h": 48, "rows": ["r!060W0I0!", "p!080A17050F", "o!0D0V0C190F0I", "4!0u2!1hd!0t1d0B0W0U0!", "3!0B0n0x0!0W0U020rb!081B0g0f0U1!", "3!040i0u0x0w0E0U0h0ia!0E1A0B0p2!", "3!040r1x0q1U0k0n0eZ!0v0Z0B0C0B2!", "3!0V0u0g0c0M1U0p0n0x0VY!0x0o0g0e3!", "2!0E0c1T0P0L0E0U0h0f1x0XX!0u0m0l0n3!", "1!081V0N1P0O0K0E0h0o2uX!0p0N0K0i3!", "1!0G0R0D0Q0K0P1O1N0b0o0l0m0tW!0t0Y0M0U3!", "1!0F0E0w0s0Q0K0N0T0Y1O0T0d0b0tW!1o0c0h3!", "1!090A0s000h0i0m0Y0a2Y0a0S0g0pU!0R0c0l0m0h3!", "0!09070U0s0W0R0S0T0o0g0b0f0Y1T0a0xU!0q1N0V0s3!", "0A190A0E0Z0d0N1D0Z0n0m0T0S0Y0T0o0vS!0q0o0b0M0U0h3!", "0h0U150A0Z0Y0b0n0S0Z0g0S0D0S0O0Y0d0u0x0v0D2!0Z0q4u2q1n9!0p2m0R0k4!", "0!0F070907090C0E0M0b0m0Y0M0E1T0Y0d0o0m0l0u0x1u0m0d0m0o0d0b0g0l0Y0T0g0m1o0t0D4!0q0o0a0P0b0i0h4!", "0!0C0I1F0A04090E1Q0D0C0V0N0Y0T0d0b0d0T0o0u0g0o0l0Y0a0o0d0a0d1o0d0Y0m1d1m0q0t0u0x0q0g0l0d0N0e0r5!", "1!080H1F0A1F190A0G0L1N0a0T0b0d0P0d0t1l0o1Y1l1Y1m1Y0m0Y0T0b1d0m1u0m0Y0P0Y0e0s6!", "5!0k1W1F0A080E0D0S0P0N0l0T1P0m0l0Y0o0b0K0S0l0T0P0l0m0Y0P0b2Y0b0a0l1o0m0b0X0h0r7!", "6!0j0W1F07090A0R0T0N1Y0O0P0T1d0Y0g0f1K0l0T0O0T0m0Y0d0P0S0P0b0O0T0d0l0o0u0q0r0h8!", "6!0j0H0F0A150B0a0T0Y0a1O0T1Y0P0S0b0d0K0N0l0P0d0P0a0P0g0d0P0O0d0O0P0l0d0o0t0z0h9!", "6!0B0F0A07050A0V0T0L0P0O0T0N0b1T0K0O0P0a0O0P0Y0O0d0P0O0T0b0m0T0P0d0O0T0d0Y0b0o0x049!", "6!0B0A15080X0Y0E0K1O0d0P0T0S1K0Y0N0P0O0b1O0d0b0O0g0d0o0Y0O0P0O0T1N0Y0l0x0B9!", "6!08250G0M0B0L0O0J0T0b0O0P0Y0T0K0Y0K0N0T0l0O0P0l0d0N0d0l0o0Y0T0O0Y0S0N0d1T0t0g9!", "6!0835080D1O0N0a0N0T0O0d0b0K0S0Y0O0Y0l0P0N1d0N0b0m0o0T0a0O0d0P0O0Y0d0m0o0a9!", "6!040915070B1N0P0Y0P0S0d0O1l0P0N0d0P0S0l0P0N0d1Y0d0m0a1S0P0a0O0T0O0Y0g0t0a9!", "7!0j0706080L0O0N0K0N0T0g0T0P0l0o0Y0O0b0N0K0g1N0T0Y0d0l0o0P0b2N0S0m0Y0T0d0t0D9!", "7!080H2A0N0S0b0S0Y0T0P0b0m0q0Y0O0Y0N0K0a0N0K0N0T0d0o0d0T0b0K1N0d0l0d1o0uA!", "8!0W0F0A0F0V0l0S0K0P0S0d0l0m0q0d0T0S1N2S0N0b0g0m1Y0N0a0S0b0a0K0N0Y0o0xA!", "9!0W0H0F0U0N0K1N0O0P0T0g0q0Z0c0a0S0b0N0S1Y2b0P0N1d0N0T0K0N0T0g0o0pA!", "A!0s1I0V0T0l0a0T0Y0O0Y0r0G0V0Z0c0d0b0a0b0Z0V0U0V0B0T0l0P0O0P0d0l1m0t0BA!", "A!0v0w0j0k0g0l0o0m0T0d0Y0p0I0H0G0U0e0U0Z0U1G0C0k0A0S0P0N0b0m0l0P0N0b0t08A!", "A!0D0q0x0y0f0O0P1O0N0Y0q0j0W3I0G2H0F0H0I0D0N0d0m0d0O0P0Y0o0u08A!", "B!0v0t0x0q0O0S2d0m0w3k3j0I0H1W0k0G0b0l0T0O0a0l0a0g0u08A!", "B!0z0u0t0x1N0P0b0d0t0W7!0k1w0y0x0w0M0P0Y1m0T0K0a0m0qA!", "B!0p0v0x0y0n0g0S0K0Y0v9!0r3v0w0U0g0f0S0K0P0b0l0vA!", "B!0f0n0q0y0R1N0S0g0pA!0t0q1v0x0y0h0B0Z0d0l0T0b0o0p9!", "B!0A0p0q0x0R0P1d0nC!0r0p0q0v0u0x0s0V0Q0O1T0d0v9!", "C!0p0i0x0Z0P1K0rC!080r0i0p0q0x1!0U0B0D0S0X0v9!", "C!0i0e0v0Z0d0T0f0rC!060r1i0p0r2!0k0D0Q0R0V9!", "C!0i0e0v0X0Y0X0Z0VC!0A0r0h0i0r3!0k0E0A0E0D9!", "C!0i0e0v0Q0J0D0hD!0W1I0h0i3!0j140GA!", "B!0G0h0e0r0M1D0iC!0j0W1I0j4!0W0!040WA!", "A!0F0W0I0j0k0C0E0C0kB!1W1I0W4!0C0I0!040WA!", "9!080W0H0W0H2509C!1k1j083!16070!040CA!", "A!0k0I0s0F070A050WL!0j090H040IB!", "D!1k0s0jN!080G08C!"]}, "front": {"w": 44, "h": 67, "rows": ["G!0p0v0VF!0H0k1v3!", "F!0X0e0h0i0hE!0s0e0h0U0i2!", "F!0X0Z0U0V1iC!0e0i0h1U0p2!", "F!0X0h0U0C0U0n0rA!1i0h0G0E0U0p2!", "F!0P0h0U1G0h1i8!0r0e0V1G1U0p2!", "F!0P0h020U1G0h0i0r0v0n2q0n0r0v0c0h1G1U0V0p2!", "F!0a0h020U1C0h0e0Z0T2g0o0g0b0S0N0h1C0G0U0V0p2!", "F!0B0p0U2G1Q0K0Y0l0g0d0o0g0d0K0L0Q0E1G0U0h0E2!", "F!080r1U0E0M0N0K0D0b0g0N0g0Y0b0m1D0N0M0E1U0r082!", "F!080r1U0M1N0L0D0c0f0X0g0X1g0D1L0N0M1U0r082!", "F!080w0V0M0L0N0T0L0D0c0Q0c0f0c1Z0Q0D0Y1N0M0Z0w082!", "F!080w0c0K1N0T0R0D0f0D0e0B0Z0D0R1Q0b0P0N0P0c0z042!", "F!0E0i0R0N0K0L0D1E0Q0L0G040C0D0M0B0E1D0L0N0S0g0D2!", "F!0R0e0L0P0L0r2z0U0D0804080M0E0w0y0z0r0D0N0O0S0i2!", "F!0h1c0q0i0y0s0j010y0B0704070B0s0j0H000s0i0o0g0a0p2!", "F!0r0c0o0a0D0s3z0B0605070C0w200k0D0a0q0g0p2!", "F!0v0o0c0X0S0E0r1y0x0G070A090G0y0s1j0E0R0f0c0u0t2!", "F!0x0c0D0Q0b0f0V0E0B0V0A05170C0e0B0E0U0f0c1D0f0x2!", "F!0p0e0B0E0D0c0f0Q0A060916090A080C0V0b0c0M0B0D0Z0r2!", "G!0v0V1f0c0R0A140A1G0U0G07060A0V0Z0i0n0c0p0A2!", "G!0h1V0E0G0C050705070j020k090709070A0G0E0U1h3!", "G!0k0t0e0E0G0F051704070k090519070A1E0V0v0k3!", "G!0W0s0G0I0G0F0A0907090H0s0H0907090A0F1G0C0k0j3!", "G!0k0v0h0H0F0H0F0H0I1j0F1j0W0I0H0F0A0F0U0w0k3!", "G!0w0U0G0H1F1I0H0F0704090A0I0W0I1F0H0G0U0y3!", "G!0h1U1F0H1I0W0j2W0j0W2I0F0H0U0Z0r3!", "G!0e0Q0G091A0F1I0W2j1W0I0H1F0A0G0Z0p3!", "F!0r0f0E0A09050A1F0I3W1I1F0A091A0E0i0p2!", "F!0q0f0E0914060A2F2H3F27090E0n0t2!", "0!080W04B!0r0c0V0A040506090F0A6F0A0906050A0V0l0w2!", "040A05060CA!0z0X0f0M0635290F0A090A050415070E0m0b0z2!", "0s09170IA!0z0f0T0b0B06450409650C0Z0d0f0z2!", "0s0A170I9!0i0z0g0K0S0Y0A5504550A0V0c0S0f0y0e1!", "0s0I190U0B8!1x0l0T0L0S0Q08050425043507080M0S0D0S0g1y1!", "0s0I0E0M0S0h8!0p0z0g0T0P0K0E0B091465080E0D1K0Y0f0z0y080!", "0E0h0c0T0P0r8!0g0z0f0K0a0S0B09080965090A080D0K0Y0N0a0z0v0s0!", "0!0t0g0Q0B0C0i6!0V0o0z0d1J0K0D08140507350715080D0P0J0L0c0z0x0s0!", "0!0r0h0E0C0E0i0E5!0r0g0x0g0S0D1L0D0A06050A061719080C0M2L0S0g0z0q0w0!", "0!0U0h0U0E0e0l0f0i4!0v0b0x1f0c1L1D0G09070917190G0E1L0K0X0f0g0y0q0v0B", "1!0r1i0m0f1R0q0x0f0V0w0n0d0x0n0K1S0X0Z0D1C190709071C0E1Z0X0S0K0n0z1q0p", "2!0x0o0m0Z0R0Y0o0t0l0o0z0Y0d0q0o0S0L0R1S0X0E0H1A07190F0G0X0T1S0L0X0t0v0q0m0y", "3!0y0u0m0d0l0t0o0g0t0z0Y0a0q0t0X0J2K0O0Q0C0H0A07091F0E1N2K0X0v0u0m0g0y", "4!1x2t1o0t0z1Y0n0q0X0f0b2N0R0G0H0F070A0F0G0M2N0Y0d0T0x0q0i0f0y", "5!0E0z0v3t0z0g0b0n0x0c0Y0o0g0d0b0P0E0F0H0A1H0G0N0Y0f0d0m0Y0X0z0q1n0y", "8!0i2x0z2m0z0c0O0T0l1o0f0Q0I3H0U0c1o0d0T0O0S0z1q0p0y", "B!040z0u1o0z0Y0P1N0T0g0t0V0I2H0I0U1n0Y1N0P0X0z2q0x", "C!080z0o0q0z0t0o0T2K0g0i0j0I0H0I0j0h0n0R0K0N0P0m0t0z1t0x0B", "D!0z2u0z0l0b0N1J0R0q0k0j0W0j0k0r0X0L0K0N0b0m0z2u0y0!", "D!0h0x1u0z1b3S0c0w2j0w0n0Y2S0T0c0y1u0x0r0!", "E!0z1u0z0p0a3m0g0y2j0z1n2m0c0e0y1u0y1!", "E!0i0x0u0x0v0L0b1g0o0u0z2j0z0x0q2g0L0p0x0t0v0r1!", "F!0y0v0u0z0D2L0f0u0z0w0z0w0z0x0m0N2J0x0q0t0y2!", "G!0y0v0z0f0c0K0L0K0n0z0k0!0E030t0P0K0N0f0i0x0t0y3!", "G!0B1z0n0R0K0J0K0R0y2!0z0X1K0N0S0q1z0U3!", "G!080x0y0r1K0T0P0K0y2!0y0Q0N0Y1N0i0z0y0G3!", "G!080x0t0z0g0l0d0O0N0y2!0y0M0K0b1m0z0v0y0G3!", "G!080y0q0z0q0d0P0S0K0y2!0y0M0Q0P0b0q030q0y0G3!", "G!080w0h0y0p0T0b0S0K0y2!0y0M0N0b0Y0e0z0k0w0G3!", "G!0B0j0W0k0t0c0R0L0K0w2!0y0M0L0K0Y0p0w0W0k0j3!", "G!0s1W0k0v0K2L0w2!0w3L0p0s1W0w3!", "F!0k0W1I0W0v0N1L0R0e2!0p0S1M0L0p0k1H0W0j2!", "F!1I0F0W0I0r0M1D0R0h0U1!0p0R2D0p0W0I0F0H0W0E1!", "F!0I0j0H0j0k0j1C0B0V0h0U1!0p0Q0E1C0W0s0j0H0W0j0U1!", "F!0s0w0s0z0j09360W0U1!0k061705040H0y1s0w2!", "I!0s0W09360I2!0j040F050F050F0w5!", "J!0s0A160F0H0k2!0k0H0W090I090j0s5!", "K!0j1s0w0s4!0W0s0j0s0k0s0j5!"]}};
export const JUMI_SPRITE = { source: 'reference-sheet', side: [SPRITES.side.w, SPRITES.side.h],
  front: [SPRITES.front.w, SPRITES.front.h], palette: PALETTE.length };

const TAU = Math.PI * 2;
export function makeJumi(L) {
  const pose = { mode: 'stand', stride: 0, halfStride: L * 0.13, breath: 0, ear: 0, tail: 0,
    head: 0, headTilt: 0, look: 0, blink: 0, turn: 1, dx: 0, sy: 1, yaw: NaN,
    feet: new Float64Array(8), pitch: 0, lift: 0, air: 0 };
  const J = { L, bodyU: 0, bodyV: L * 0.45, headU: L * 0.42, headV: L * 0.72, headR: L * 0.2,
    tailU: -L * 0.45, tailV: L * 0.55, backV: L * 0.8 };
  const style = liveStyle({ z: Z.ACTOR, occ: 0, emis: 0, shade: 'flat' });
  const shadowStyle = liveStyle({ z: Z.ACTOR, occ: 0, emis: 0, shade: 'flat' });
  let lastW = SPRITES.side.w, lastH = SPRITES.side.h;
  function build() { /* sprite 不用 build，pose 在 draw 當下讀 */ }
  function draw(r, x, y, z, name) {
    const sit = pose.mode === 'sit' || pose.mode === 'lie' || pose.mode === 'curl';
    const sp = sit ? SPRITES.front : SPRITES.side;
    const flip = !sit && pose.turn > 0; // 參考側面朝左，turn +1 朝右要翻
    const sy = Math.max(0.7, Math.min(1.3, pose.sy || 1));
    const sx = Math.max(0.8, Math.min(1.25, 2 - sy));
    const w = sp.w * sx, h = sp.h * sy;
    lastW = w; lastH = h;
    let bob = 0, rock = 0;
    if (pose.mode === 'walk') { const a = TAU * (pose.stride || 0); bob = -Math.abs(Math.sin(a)) * 2; rock = Math.sin(a) * 0.035; }
    else if (sit) { bob = Math.round((pose.breath || 0) * 0.5); rock = (pose.headTilt || 0) * 0.12; }
    else bob = Math.round((pose.breath || 0) * 0.5);
    const pitch = pose.mode === 'free' ? (pose.pitch || 0) : 0;
    const rot = rock - pitch * (pose.turn < 0 ? -1 : 1);
    const rx = Math.round(x), ry = Math.round(y - (pose.lift || 0) * 0.5);
    const zn = z === undefined ? Z.ACTOR : z;
    if (r.batch) {
      shadowStyle.z = zn + 0.004; r.batch.style(shadowStyle);
      r.batch.ellipse(rx, ry + 1, w * 0.34, 3, 0, 0x14101e);
      style.z = zn; r.batch.style(style);
      const cos = Math.cos(rot), sin = Math.sin(rot), ax = rx, ay = ry - h * 0.45;
      for (let row = 0; row < sp.h; row++) {
        const s = sp.rows[row]; let cx = 0;
        for (let i = 0; i < s.length; i += 2) {
          const len = CS.indexOf(s[i]) + 1, ci = CS.indexOf(s[i + 1]);
          if (ci < PALETTE.length) {
            const px0 = flip ? sp.w - cx - len : cx;
            let ccx = rx + (px0 + len / 2 - sp.w / 2) * sx;
            let ccy = ry - h + (row + 0.5) * sy + bob;
            if (rot !== 0) { const dx = ccx - ax, dy = ccy - ay; ccx = ax + dx * cos - dy * sin; ccy = ay + dx * sin + dy * cos; }
            r.batch.rect(ccx - len * sx / 2, ccy - sy / 2, len * sx, sy, PALETTE[ci], rot);
          }
          cx += len;
        }
      }
    }
    if (name) actorBox(name, rx - w / 2, ry - h + bob, w, h, r.time ?? 0);
  }
  const bounds = (x, y) => [x - lastW / 2, y - lastH, lastW, lastH];
  const at = (u, v, out) => { out[0] = u; out[1] = -v; return out; };
  return { pose, J, L, build, draw, at, bounds, H: SPRITES.front.h };
}
