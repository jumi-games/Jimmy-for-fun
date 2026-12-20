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
const PALETTE = [0x8fb4c8,0x5a3d22,0xe88a96,0x6b3d1e,0xf7f2e4,0xf3ecdb,0xf5e8d6,0xeee6d4,0xefe0c8,0xe9dfcc,0xeed6b9,0xe2d3bf,0xedc69e,0xe0c8ad,0xebbc8a,0xe1bb92,0xd9c8b1,0xd3c3b1,0xd1bba3,0xe7b375,0xe3b272,0xe2b274,0xe0b37a,0xe1b06e,0xe5ac6f,0xe0ab6a,0xdeaa6a,0xdbae7e,0xdca86c,0xdba46a,0xd2aa83,0xc1ac99,0xdc9f63,0xd89d61,0xd79d60,0xd39d72,0xd59b5e,0xd7965f,0xd39457,0xd1945d,0xcc9c6e,0xcc9462,0xcc905f,0xcc8d52,0xc09674,0xc28d63,0xb09583,0xc68855,0xc9864c,0xc4824d,0xc27d4a,0xb9835a,0xb97c4c,0xad805c,0x9e816f,0xb4774b,0xaf7247,0xa7734f,0x99735a,0xa66941,0x9b6849,0x8d593c];
const SPRITES = {"side": {"w": 46, "h": 38, "rows": ["f!040B0H04", "e!0C09170I", "6!1ZV!0h0R0B0V0!", "3!0t0b040Z0i0OT!0U0F0h0j1!", "2!040j0x0y1U0pT!0F0A0I0C1!", "2!040v0t0p1U0p0vS!0n0Z0U2!", "2!0f0c0W0M0F0U0j0x0zR!0o0n0t2!", "1!0Z0S0Q0P0Q0L0F0j0x1uQ!0Q0N0r2!", "0!040F0R0S0K2P0Q0h0m0o0CO!0C0m0L0i2!", "0!04081s0Z0d0W0a0Q0W0c0a0tO!0b1n0r2!", "0!070A0s0V0L0Y0n0c0d0a0W0T0qO!0j0N0e0i2!", "0807080F0d0Y0M0E0f0o0X0T0a0c0xM!0p0o0N0F0C2!", "020B05080R0T1d0l0a0M0T0W0Y0q0x0u1O0J0q0t0u0t0o0n0l0n0q0b0E5!0l1m0c0r3!", "0!0H29080C0T0a0M0F0P1a2h0x1o0h0c0o1c0o0h0Y1m0h0t0n0E0!0E0q0n0c0P0j0C3!", "1!0V0G1B0G1A0D0R0N0P0c0a0c0W0q0n0m0o0W1m0a0m0o0Y1h0W0h0c0n0x0u0h0T0a0e0i4!", "4!0k0V0H0G080C0E0T0N0c0Q0P0d0n0c0o1P0h0P0c0m1W0c0Y1a0m1o0m0Y0i0U5!", "4!0C0V0G0B05080S0Q0W0a0P0Y0W0c0W0h0P0K0m1P0m1c0T0Q0a0P0c0h0o0u0v7!", "5!0I0G07050C0a0N0W0P0N0c0W1N0c0Q0N0a0W0Y0P0W0m0a0Q0c0P0c0a0m0x0V7!", "5!0I150D0a0M0K0P0c0Q0a0N0K0W0Q0N0a0P0W0h0P0c0m0h0P0Q0P0W0Q0a0t0i7!", "5!0B05061C0L0N0K0c0P0W0Y0K0W0K0P0h0P0Y0m0P0h0n0c0Y0P0a0N0c0Y0l0o7!", "5!0B15080E1P0a0N0a0W0m1Q0Y0P0m0N0Q0h0Q0c0o0W0Y0Q0a0P0Q0c0q0l7!", "5!0D05060A0P0N0Q0P0c0a0Y0o0a0N0c0K0c1N1c1m0T0P0Q0N0h0W0Y0o0l7!", "6!0H090A0M0Q0a0Q0a0P0c0u0c0N0a0K0X0K0N0Q0c0o0Y0d0K0N0X0m0h1o0C7!", "6!0D0G0B0R0c0P0N0P0c0h0q0h0W1Q0P0Q0T0Y0h0m0W0T0c0Q0c1N0c0x8!", "7!2I0M0Q0W1P0T0u0U0e0a0d0X0W0c0a1T0L0c0a0N0P0Y0h0o0v8!", "8!0y0V0i0n1m1a0j0V0I0U0e0Z0e0U0F0I0U0F0a0N0a0m0c0W0h0p8!", "8!0p0v0y0T1P0N0Q0l0k0V3I1H0G0V0D0N0c0m0Y0P0Y0q0p8!", "8!0O0t0x0l0P0c0h0m0y0s0k2C0s0k1V0k0s0R0c0Q0a0h0W0l0r8!", "9!0x0u0v0d0W0Q0h0U6!0w1y0x0r0M0m0l0W0K0c0x8!", "9!0q0t0y0T1N0p8!0t0u0x0y0w0Z0M0X0h0X0m0l7!", "9!0v0q0v0N0c0d0p9!0r0p0v0u0y0k0R0N0W0Y0t7!", "9!0r0g0v0X0N0T0J9!0D0r0j0q0r0!040F0M0S0r7!", "9!0r0f0r0a0c0gA!0H0p0j0p2!0k0E0F0R7!", "9!0r0f0r1J0eA!0V0I0e0j2!0k040A0C7!", "9!0i0e0r1E0j9!1V0I0V3!0V0!098!", "7!041I0V0H1A0C8!1V0I0V3!060B0!0H8!", "7!0A1k19060BA!0F0C3!04090B0!088!", "A!2k06H!080A049!"]}, "front": {"w": 35, "h": 53, "rows": ["C!0A0v0eC!0k0r0j2!", "C!0p0U1jA!0C0j0i0Z2!", "C!0p0U0I0j0p8!0E0j1U0i2!", "C!0p0U0D0I0j0f6!0R0f0U0I0U0i2!", "C!0p0U0V0D0I0j0p0q0l0q0n0l0r0f0i0D0I0U0i2!", "C!0r0Z0I0D0I0e0N0d0c0m1n0W0L0Z1D0U0i2!", "C!0s0i0U0F0M0L0M0h0a0g0d0m0T0M0L0F1U0r2!", "C!0s0i0U0M0N0M0E0d0g0d0X0g0T0M1L0F0U0w2!", "C!0s0j0M0K0Q0T0M0T1e0g0M0e0M0a0N0L0Z0w2!", "C!0s0g0K0N0L0M0E0S0M0A0R0E0R0F0S0L0N0X0v2!", "C!0r0L0P0M0r1w0F0C050A0E0U0s0w0Z0M0P0g2!", "C!0j0d0q0e030V010r0A05070F0s0H000s0q0n0d0Z1!", "C!0f0n0X0E2z0w0A05070U0s000V0U0P0n0l0r1!", "C!0q0Z0T0X0R1i0j0609070U0i1V0T0f0M0q0v1!", "C!0v1E0L0c0T0D080905090A0D0R0c0X1E0f0E1!", "C!0j0Z1g0e0D140I0F0U0B05080Z0e0l0g0v2!", "D!0i0e0F0D060705090i0V0509050A0F0U0i0k2!", "D!0w1I0G1705070k0905190G1D0i0k2!", "D!0w0i3G0H3V1H1G0I0w0k2!", "D!0i0I0H0G1I0H0B07090H0V0I1H0I0U0w2!", "D!0Z0F090G0H0I0V2k0V1I0H0B0I0e0i2!", "C!0r0R0D190G0H4V0I1G1B0U0p2!", "C!0y0R0915081G0H1I2G0705090D0q2!", "0!0H0B9!0v0f0D15071B3G0B090605080Z0n0Z1!", "0I150G8!0u0a0S082507050B0817250C0m0l0z1!", "0s170G7!0f0x0S0Y0M06950A0a0X0l0z1!", "0s0G080I7!0v0x0a0L0T0C75060A1L0S0l0z1!", "0k0U0R0Q0S6!0p0x1W0M0C0A65080C0M0L0W0l0z0w0!", "0W0n0a0F0U6!0o0x1N0O0D05075507080M0S0J0g0z0y0!", "0!0p0F0D0F0j4!0j0l0x0W0E1M0A0517150906080F0L0M0N0n0z0v0!", "0!0i0U0F0g0h0f3!0y0d0x0d0X1M0E0D080906190A0F0M0L0S0a0n0y0t0U", "1!0r1n0T0N0n0x0v0z0g0h0x0T0N0W0d0Z0D0G0817090D0F1d0S0L0u0x0q0y", "2!0x0q0d0c0q0o0m0z0X0c0u0g0J0L0K0N0R0H0B07090G0D0L0N0K0L0T0x0t0n0y", "3!0y0u0t0u1o0z0Y0b0q0g0a0X1N0L0I0H090B0G0F1N0P0c0W0x0q0g0y", "4!0Z0y0x0u0t0z1h1q0Y0n1h0T0F1G1H0R0a0h0m0c0T0z0q0l0y", "7!0Z0t0z0q0n0u0t0N0Q0c0o0l0U0G1H0V0Z0q0n0W0N0T0z0t0q0y", "A!0z0o1u0h0P0K0P0n0i0I0H0I0V0j0f0K0N0a0l0z1t0f", "A!0z0x0u0z0m0a1J0S0r0k0V0k0i0l0J0L0Q0h0z1u0y0!", "A!0E0x0u0z0l0d0Y1X0l0s1k0v0d0X1Y0a0y1u0y0!", "B!0y0u0x0p0T1n0q0t0w1k0z0t1n0h0R0z0u0x1!", "C!0z0u0z0M1L0l0x0y0w0s0z0u0W1K0j0x0t0r1!", "C!0j0x0y0g0T0M0N0u0z0!0i0z0g0K0N0g0t0v0y2!", "D!1z0l2K0f0E1!0y2N0W1z062!", "D!0w0x0v0X0h0Q0e0E1!0w0L0d0a0g0z0y042!", "D!0w0q0z0n0W0N0e0E1!0w0M0Q0c0x0z0y042!", "D!0w0i0z0Y0a0T0e0E1!0w0M0a0Y0v0r0w062!", "D!0k0V0s0f0S0L0T0C1!0v1M0T0v1k0F2!", "C!0k1V0s0f0L0M0S0U1!0j0L1M0v1V0k2!", "C!0V0G0I0k0e1E0S0r1!0e0M1E0r1H0I0k1!", "B!060k0I0k0s1D0C0R0r1!0e0F0D0B1k1V0k1!", "C!0k0i0z0H26070s1!0I070507051s0k2!", "F!0V0706080B0V1!0V0H070H0B0s4!", "G!0s0k0w0k3!0s0V2s4!"]}};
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
