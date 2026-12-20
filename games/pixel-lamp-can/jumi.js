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
const PALETTE = [0x8fb4c8,0x5a3d22,0xe88a96,0x6b3d1e,0xfaf5e7,0xf4eddc,0xf4ecdb,0xf2e9d8,0xf2e3cc,0xeae0ce,0xeed8be,0xe4d6c3,0xefc8a3,0xe1c9ab,0xebbd8a,0xe1bb90,0xdacab5,0xdabfa1,0xd4c2ac,0xcbbba9,0xe6b375,0xe3b374,0xe2b374,0xe0b278,0xe5ac6f,0xe0ac6b,0xdfaa6a,0xdbaf7f,0xdba86d,0xdba46c,0xdba362,0xd2ab87,0xc1ac99,0xdba064,0xd79f66,0xdc9961,0xd79a5f,0xd29c6e,0xd3995c,0xd2945f,0xd29153,0xcc9a6d,0xcc915d,0xcb8d59,0xcc8b4f,0xbe9779,0xaf9888,0xbb8c68,0xc9864e,0xc18553,0xc18050,0xc37e46,0xb8835b,0xb87a4e,0xa57d62,0xb37448,0xae6f46,0xa6704d,0x97715c,0xa06742,0x90644a,0x8a573a];
const SPRITES = {"side": {"w": 53, "h": 44, "rows": ["m!041J0!", "l!0G270J", "7!080Oa!0n0R0A090I0A", "3!0o0t1!1j0OY!0E0Y0i0S0W0C0!", "3!0j0t0v0W0j0V0q0AX!0F0A0F0h0K1!", "3!0k0n0x0z1V0j0rX!0R0D0A0k2!", "3!0s0t0r0g1V0l0n0vW!0t0h0R0V2!", "2!0E0g0c0U0N0F0V0l0n1xV!0t0p0o0Z2!", "1!0C0b0S2Q0L0F0j0o0x0u0rU!0Y0P1g2!", "1!0V0Y0E5P0h0t0m0tU!0h0M0F0j2!", "1!0A0R0s0j0N0P0Q0U0Q0P0c0e0i0rS!0O0p0m0b0f2!", "0!04071W0k0b0o2c2a0Y0tS!0q0d0m0l0E2!", "0!0B080l0k0V0Y0O0h0m1h0c0U0X0m0nQ!0E0h0L0R0j3!", "0H0B180T0e0Q1E0N0h0i0Q0U1c0u0nP!0u0p0Y0F0j3!", "020I05070D1T2h0m0P0F1U0X0p0u0x0t1Z0T1u2p0o0m0h0o0u0t0Z0C6!0u0e0i0e0l0C3!", "0!0I07290A0F0Q0e0T0F0S0Q0e0a0h0p0e0t0x1p1e0p0i1e0p0e0U0e0p0i0p0t0o2!0Z0t0p0Z0P0d0s4!", "1!0W0I0G07090G0H1D0H1P0Q0e0X0i0Q0i0u0m1p0U0i0m0e0c1p1e0m1c0m0e0r1x0p0c0a0e0b0s5!", "2!04060W1J1B0G0A0N0E0T0U0a0e0P0U0p0m0e0p1Q0m0e0U0i0p0Z0U0i0U2c0i0p0t0p0a0S0f0s6!", "5!0k0W0J0G090A0D0S0Q0P0c0U0P0U0e0i0a0m0Y0L0a0e0P0U0m0e0a0U0Q1a0U1i0p0t0n0q0l7!", "5!0C0J1G07060C0c0Q0c0a0P0Q1a0X0U0i0X0L0c0a0U0Q0e0U0m0c0P0X0U0P1e0p0t0x0j8!", "6!0I0B09070A1T0O0Q0P1U0a0U0L0P0X0U0Q0U0Q0a0U0P0U0e0m0Q0U0a0P0e0a0e0p0y048!", "6!0I0605081Y0F0M0P0a0c0Q0U0L0O0X0Q0O0a0Q0P0a0e0P0e0i0p0U2Q0U0O0a0i0x048!", "6!0B06050D0F0C0M0P0K0e0Q0P0a0X0L0a0L0P0e0U0O0e0i0P0e0m0p0a1Q0c0M1c0X0t0Z8!", "6!090607060A0N1P0X0Q0X0Q1e0O0X0a0O0i0c0O0X0i0P0e0p0m0X1U0c0P0U0e0n0r0O8!", "6!0I0506070F1P1U0Q0e0P0i0p0U0P0e0L1c0L0U0e0c0i0p0X0c0L0c0P0a0Q0U0i0t0O8!", "6!080B080A0N0P0M0T0P0i0X0O0m0t0a0O0e0K0Q0a0L0P0a0e1m0Q0c1L0P1m0c0i0u9!", "7!0W0G090A0Y0e0X0Q1U0e0m0t0c0P0U1L0Y0L0P0U0e0p0c0a0Q0Y0O1e0U0e0t0x9!", "8!0W1G0S0U0O0M0O0a0c0i0r0g0a1U0Q0T0P0Y0c0e0i0U0Q0a0c0Q0a0L0M0a0m0q9!", "9!0k0I0V0N1U2P0a0v0V0f2c1X0d0c0b0T0E0U0i0Q0P0Q0a0m0o0t0E9!", "9!0y0l0J0l1p0m0e0c0U0q0J0H0V0f0b0d0S0V0F0H0j0C0a0T0P0c0m0e0X0c0r069!", "9!0E0t1w1Q0U1P0a0q0k0J0I0J0I1H1I0G0J0I0N0P0e0p0c0P0Q0m0u049!", "A!1t0z0T0P0a1c0i0v5k0W0J0I1J0k0F1i1U1e0m0u069!", "A!0z0u0t0r1P0c0e0r0l6!0W2w0x0s0N0Q0e0m0e0L0X0m0g9!", "A!0r0v1x0m0c0M0Q0x8!0F1v0u0x0w0R0h0Y0M0Q0e0i0u9!", "A!0g0n0r0v0K0Q0T0h0q9!0d0r0v2x0V0R0h0i1a0o0q8!", "A!0E0q0r0v0L0X0c0h0EA!0j0q0r0v0u0y0V0R0K0Q0U0g0x8!", "A!0E0f0g0v0a0O0M0qB!040v0l0q0r0l1!0V0E0S0Y0q8!", "A!0C1f0v0c0e0g0qB!040s0l0q0s2!0j0E0F0N0E8!", "A!0C1f0v0P0K0N0lB!0D1V0q0T2!0k06040V9!", "A!0C1f0q0E0K0R0EB!0W1J0j3!0W140W9!", "9!041W1j1E0VA!0D0W1J0W4!0k140J9!", "9!1J1W09170HA!1k0J0W0A3!0B09140A9!", "9!0s0W0k1B07090CI!081B0408A!", "C!0k0s0k0DK!0A0D06B!"]}, "front": {"w": 42, "h": 63, "rows": ["F!0f0v0fE!040W1v3!", "F!0l0j1lD!0F0q0j0V0q2!", "F!0l1V0n0qB!0C0q0j1V0s2!", "F!0l0V0D0V0n0q9!0C0q0f1H0V0s2!", "F!0l020H0D0V0h0r1!0Z0e0h0Z0O0!0l0g0b1H1V0s2!", "F!0l020V0H0D0j0g0q0r0d1h0e0h0r0h0g0V0D0H1V0v2!", "F!0l0j0H1D0V0b0S0c0h0p0i0m0o0U0M0f0F0D0H1V0q2!", "F!0s2V0F0M1N0g0i0e0h0d0o0U1N0R0F1V0j0V2!", "F!0w0V0j0F0M0P0S0E1h0Y0g0T0n0c0E0N0M0E1V0l0W2!", "F!0w1V0N1P0E0R0d1Y0h0g0S0c0E0N0P0M0E0V0l0W2!", "F!0s0g0M1P0c0S0N0Y0N0b0R0g0E0g0E0c0U1P0Y0x0D2!", "F!0s0Y0L0M0L0E1F0S0N0C080R0E0b0C2N0M0Q0n0V2!", "F!0q0M0P0M0f1y0w0F0R08050D0F0V1w0s0R0L0P0U0q2!", "E!0C0g0Y0o0h0z0w0W010s0C150A0H0w0J000w0l0r0i0a0q2!", "E!0q0Y0p0h0E0s2z0y0C15090F0w100k0F0Q0t0m0g2!", "E!0r0n0h0Y0T0F0w1y0z0A07190j0y1k0W0N0g0Y0t0r2!", "E!0v0h0E0R0d0h0R0F0C0f0817090V0R0F0V0b0h0R0E0Y0v2!", "E!0C0n1E0N0Y0d0R0A0709170B1A0F0a0c0S1E0T0v2!", "F!0y0Y1h0d0R0A150G1V0j0B06070F0f0g2n0R2!", "F!0V1b1H0D050705070V0l0J070907080D0C0V1j042!", "F!0H0y0V1H0G06090704090j16290D1H0q0w3!", "F!0A0w0j0W0I1G0B070G0k0s0J190B0G0I1H0j0s3!", "F!0W0q0W0G0I0G0I1J0W0B090J2W1G0B0D0l0y3!", "F!0s1V0I0G3J0G190B0J0W1J0G0I1V0w3!", "F!0E0S0F1B0G1J1W2k1W1J0I0B0H0f0l3!", "F!0q0R0D0B070B0G0I5W0J0I1G1B0V0l0f2!", "F!0n0F090705070B1G0I2J0I1G0B170B0D0g0x2!", "0!040HC!0n0b0815070B8G090706080H0n0y2!", "0!0B0509A!0v0g0h0F061507092B0G1B09070506070A0d0i0y2!", "0k09170k9!0z0n0X0c0D0615060705070B061725080R0p0d0z2!", "0s0B170k9!0z0o0L0X0T0A751615060F0g0Y0c0z0q1!", "0s0I090A0l8!0n0x0p0a0M0T0N08067507080C0T0K0N0h0y0z1!", "0s0W0R1S0b7!0q0x0p1U0M0F0C0A75060D0F0M0L0Y0c0z0x0j0!", "0E0q0e0U0N0l7!0u0x0o0K0U0Q0F08070935260B080C0M0U0P0T0z0u0w0!", "0!0r0d0F0A1V6!1x0p0L0E0K0N0A15170506070816080F0M0K0N0Y0z0u0s0!", "0!0l0j0H0D0S0n0E4!0v0h0t0n0d2N0K0H08070B0706070B070D0F1M0K0T0i0z0r0v08", "0!080l0V0b0n0m0S0q0C2!0y0c0t0r0Y0c0O1N0E0D0B0809070B080D0F0R1M1Y0h0z0r0u0C", "1!0s0q0p0m0T0M0Y1u0x0z0h0e0o0t1M0T0d0g0b1D080907080B0D0H0f0g0d0O0L0h0z0r0o0y", "2!0v0u0p1a0m0t1m0z0g0a0n0t0c1K0L0K0P0V0I0G0907090G0I0R0O1L0K0S0r0x0r0m0z", "3!0v0x0r0o1t0i0p0z0d0X0n0t0d0X0T0O0L0P0R0H0I0B061G0H0N0O0L0M0a0Q0u0t0n0h0y", "5!0z0x3t0z0m0a0i0r0h0c0p0a0U1Q0H0I0G090G0I0R0P0U0T0i0m0Q0x0r0n0h0y", "6!080v0x1u0z0o0m0o0x0h0P0c2p0Y0V3I0J0R0g1p0i0U0P0z1r0o0y", "A!0E0y0u1p0x0h2P0c0m0r0R0J2I0W0S0r0m0X0O1P0z2r0y", "C!0z0r0o0x0t0p0Q1L0P0o0l0W1I0J0k0q0h0M0L0O0e0n0z0t0r0v0E", "C!0z2u0z0m0c0P0K0L0T0r1k0W0k0l0q1M0L0U0m1x1u0y0!", "D!0z1u0z0d0c0T1S0T0h0s2k0v0h0T1S0T0c0v0x1u0y0!", "D!0y1u0x0t0a2m0o0h0z2k0z2o1m0S0z1u0x1!", "E!0y0u1x0N0a1g0r0u0z2k0z0u0o1g0X0f0z0t1v1!", "E!0b0x0t0z1K0N0K0g0u0z0y0z0y0z0u0a2K0q0x0t0y2!", "F!0w0x0z1h0M0L0M0o0z1!0l0z0h0M0L0a0n0v0x0y3!", "G!1z0n0M1L1M0y2!0v0O1M0P0Y1z0s3!", "G!0y0x0v0P0Q0e0Q0L0y2!0v0M0Y0c0X0c0z0v0s3!", "G!0y0r0z0o0p0X0P0M0y2!0v0N0M0c0p0z0x0v0s3!", "G!0z0q0z0r2U0M0y2!0s0N0a0Q0a0z1v0s3!", "G!0w0V0s0r1c1L0y2!0s0N0P0g0T0z1j0w3!", "F!0F1W0k0x0P1M0N0v2!0v1N0L0N0z1W0s3!", "F!0s1W0k0y1M0N0S0q1!0O0b0M2N0y1W0k0D2!", "E!0k0J0G1J0v0N1E0S0l1!0q0S0N1E0N0w0I0G0I0W0A1!", "E!1k0G1k0s1F0R0S0l1!0q1S1F0H0w0W0J0I0k0j1!", "E!0k0s0k0w0k0916080A0j1!0q0H0A17050G0w1k0w2!", "H!0s0W091608060W1!0j0B290B090s0A4!", "I!0s0B161G0k2!0W0J0G0B0I0J0w5!", "J!0k0w0s0w0s4!0s1k0s1w5!"]}};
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
