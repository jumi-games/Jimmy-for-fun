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
const PALETTE = [0x8fb4c8,0x5a3d22,0xe88a96,0x6b3d1e,0xf7f2e4,0xf3eddd,0xf3ecdb,0xf4e9d7,0xf0e7d6,0xefe0ca,0xe9ddca,0xead3b6,0xdecfbb,0xebc398,0xe1c3a1,0xe7b87f,0xe1b785,0xd9c8b2,0xd9bd9b,0xd2bfaa,0xc9b9a6,0xe6b273,0xe3b16f,0xe2b171,0xe0b27a,0xe0b06e,0xe4ac6e,0xe0ab69,0xdfaa6b,0xdbae7e,0xdba86e,0xdba469,0xd2ab87,0xbfaa98,0xd89e6e,0xd29c6f,0xd99e5e,0xd69a5b,0xd29765,0xd49657,0xd19059,0xcb9868,0xcc8f59,0xcb8a53,0xc2946e,0xc1895b,0xb29989,0xad8a72,0xc7834c,0xbf8353,0xbf7c49,0xb57f53,0xb5774a,0xaa7c5a,0x9b7c6a,0xae724a,0xaa6c44,0x9f6d4e,0x906d59,0x9e6440,0x8f624a,0x85553a];
const SPRITES = {"side": {"w": 62, "h": 51, "rows": ["v!0B1X0!", "t!0E090607050H", "s!0j0D09180A0X", "4!0x3!0Z0jg!1h0O090K0X0!", "4!0q0x1!0i0W0i0je!0i0G0c0h0W0l1!", "4!0i0t0x0l0r1W0j0Fd!0W090B0Z0p2!", "4!0l0n1x0i0I0W0l0pc!0F0T0E090K0D2!", "4!0w0t0n0p0Y0I0W0r0g0xb!0Y0o0h0T0l3!", "3!0i0e0d0V0O0G0W020r0h0x0za!0Y1o0m0t3!", "2!0j0Y0V2R0N0D0W0i0n0x0u0xZ!0Y0a0b0g0v3!", "1!0D0T0Z0F0S2R0N0G0Z0q0u1o0jY!0Y0Q1O0r3!", "1!0J0G0T0G0O0N5R0g0m0h0xY!0c0o0V0G0s3!", "1!0K0B1s0l0U0V0R0d0a1R0a0h0a0n0cX!0u1o0g0r3!", "1!0A090s000k0T0n0m0a0d3b0S0e0xX!0j0a0m0j0l3!", "0!0A060E0r0k0T0b0Q0c0o0h0g0h0b1a0V0q0LV!0t0c0O0T1W3!", "0E290E0Y0h0a0F0D0G0c1m1V1a0h0x0FT!0T0q0m0S0G0k4!", "0i0k15080T0b0a0h0g0U0c0h0R0G0V0R0a0b0q1x0p3!0j0p4u2q0j0n0L9!0F0q0m0o0d0Z0l4!", "0!0K0609180B0D0G0U0h0m0a0O0G0a0V0d0b0m0q0h0q1x0u0t1h0m0o0h0d0h0m0b0a0d0m1o0t0q5!0j0u0h0V0a0e0r5!", "0!0I0H1A0C160B0O0V0U0O0E0U0M0a0R0e0b0h0b0e0u0q0m0o0e0a0d0o1d0h0o0m0h0a0h0m0d0h0m0o0t1n0p0t0m0h0m0V0U0i0Z5!", "1!0B0K1C0A0C0H0C0A090C0I0O0P0R0a0b0a0h0V0a0o0q0d1o0a0b1m0d0b0m0o0d0a0m0h1a0h0d0h0o0x0u0m0b0R0a0c0i0r6!", "4!040k0X1K0C0H0C090G0D0U0V0M1d1R0d0o0e0d0o0a0M0a0h0a0R0h0m0d0R0a0m0S0e0a1d0m1o0m0d0V0Z0i0r7!", "6!0k0X0K1H071B0O0a0P0S0e1R0a0R0m0e0b0m0b0M0Q0h0a0R0a0m1d0R0a0P1b0R0d0e1o0u0o0j0r0W8!", "6!0I0X1H0C160B0V0a0R0e0a0P0R0d0R0e0a0V0h0b0M0R0m0R0a0R0h0a0d0h0a0M0a0b0R0V0h0d0o0q0x0yA!", "7!0X1C0807080G0d0N0a0R0P1R0e0R0V1M0a0d0M0R0d0P0d0V1R0a0m0h0P0a0d0R0a0e0b0e0q0x0XA!", "7!0k0A16070G0d0T0F0P0R0a0b0R0d1M0R0S0V0R0Q0a0R0M0d0b0N0d0b1m1R0a0R0a1V0d0h0u0sA!", "7!0K06150E0b0G0D1P0R0h0a0P0b0P0M0R0a0N0P0R0d0R0Q1h0P0d0h1m0V1R0a0R0M1V0d0q0vA!", "7!0K16071B0D0P0R0F0S0b1R0a0d0R0L0d0Q0M0a0m0R0Q0e0h0P0b0m0o0h0b1R0e0Q0P0h0e0b0o0xA!", "7!0K1607060B0N1R0V0d0P0a0V0a0m0b0L0V0d0Q0a0m1M0d0h0R0b0h0o0b0a0V0R0h2R0d0m0q0vA!", "7!0I080506080G0R0P0R0a0R0V0g0R0d0m0h0M0Q0e0M0S0h0P0M0a0d0b0d1m0M0b0L0a0V0R0d0R0a0h0q0vA!", "8!0H080A0B0P0R1P0S0V0h0b0L0e0q0m0a0M0e0N0L0g0N0M0R0a0d0h0o0b0V0a0N1M0d0m0d0a0h0q0jA!", "8!0X0H0A090B0P0a0d0V1a0R0b0h0t0h0a0P0d0M0L0a0N1M0R0d0o0m0R0g1S0P0V1h0b0m0o0q0GA!", "9!0X0H0C0H0Y0h0R0L0R0P0e1h0q0n0d0V2R3S0d0e0o0d0R1V0e0P0g0V1M0a0o0xB!", "A!0X0J0H0W0N1M1P1R0b0p0n0Y0e0b0V0e0S0V1b1d0b0S0P0V0m0a0P0R0M0S0b0m0o0xB!", "A!0c0s1K0Z0V0m0h2a0P0n0i0J0Z0c0g0e0d0b0d0Z0Y1W0E0P0h0b0P0R0V2m0h0q0ZB!", "B!0y0r0X0l0g2m0d0a0g0c0r0H0J0I0W0i0W0Z0W1I0H0X0K0D0a0N0R0h0m0h0R0P0d0o0WB!", "B!0c0q0x0w0j0P2R0P0V0g0r0X0K4J0H0J2H0X0B0N0V0h0o0d1R0a0o0t0WB!", "B!0D0q0t0x0t0M0P0b1d0g0p0s1k3s1X0K0J1K0k0X0O1m0a0Q0b0h0e0n0t0WB!", "C!0z1t0x0L0P0V1h0m0v0k0G4!1W3s1v0W0P0R0a0h0m0a0N0b0h0vB!", "C!1x0u0z0g0h0b0L0S0o0i9!0w0x0v1u0x0W0N0o0m0a0N0M0b0m0uB!", "C!1p0u0x0j0V0L0N0S0pB!0v0t2u0y0l0O0G0U0a0h1d0o0tA!", "C!0f0j0n0v0f0P0d0e0m0vC!0v0p0t0v0u0x0v0W0c0e0a0V0a0h0qA!", "C!0F0j0n0u0f0M0R0V0c0iD!0v0j0p1t0v090W0G0F0S0V0a0pA!", "D!1f0t0g0b0M0P0f0DD!0s1j1p0v1!0B0G0D1U0pA!", "D!1f0r0f1h0g0vE!0s0i1j0r3!0l0G0D0O0lA!", "D!1f0p0f0P0N0O0vE!0s0W0i1j3!0k09040D0iA!", "C!0F0i0f0p0Z1F0T0iD!0I0K0J0I0r4!0X0!040H0DA!", "C!0k0W0Z0r0T1F0G0ZB!090k0X1K0X5!0X0!040JB!", "A!042J1k091B0XC!0X0k2K0E4!0X0C0!040XB!", "A!1k0J0k0C050805060IC!0k0s1l0k4!0A070A0!040XB!", "B!0W0E0l0H080C060H0BM!0X080J040KC!", "E!1l0w0l07O!070I09D!"]}, "front": {"w": 48, "h": 72, "rows": ["I!0y0v0DG!040X1v0W3!", "H!0y1Z0j0WF!0B0p0f0W0i3!", "H!0v1W0i0j0YE!0p0i1W0i3!", "H!0v0W1I0i0n0TB!0D0p0i0W0I0W0i3!", "H!0v1W0J0I0i0j0Z9!0W0j0f2I0W0j3!", "H!0v1W0I0H0I1j0r0T1v1y1v0i0v0p0Z0I1E0I0W0j3!", "H!0v0Z1W0H0C0i0g0j0c0n0a0m0h0m0h0c0g0S0j0E0B0E1W0j3!", "H!0v0Z0W0I1H0W0Z0N0Q0o0a0o0h1m0a0S0O0Z0I1E0I0W0j3!", "H!0w0j1W0I0G0N1O0S0o0a0h0e0h0m0d0O0F0O0G0I2W0s3!", "H!0s0j1W0I0O0P0U0D0V0o0V0c0g0Q0m0h0G0O1N0D2W0s3!", "H!0w0j1W0F1P0F0G0Y0U0n0c0g1c0n1F0O0P0N0G1W0s3!", "H!0s0r0T0O0N0P0a0U0D0n0F2c0g0G0f1O0d0R0P0N0O0j0s3!", "H!0s0x0U0M1P0V0U0D0n0F0U0I0E0Z0D0f0G0O0a0S1P0R0n0s3!", "H!0y0c0N0P0N0O0G1I0T0F0G09070D1G0E0I1G0F0N0R0V0p3!", "H!0y0P0L0S0O0r2z0i0G0E140B0G0I0w0y0z0w0T0F1R0n3!", "H!0j0b0g0q0j0z0s0H110E0B0504090E0w000C000w0i0q0m0d0g0Z2!", "G!0q0U0g0o0c0D0w1z130G0B15090E0y200s0D0N0q0o0c0y2!", "G!0q0c0o0c0a0O0G2y0z0i09080A090W0z0k0X0k0I0F0e0V0q0o0y2!", "G!0t0j0c0D0c0e0c0T1W0Z0W07280W0f0I0W0I0Z0g0c0D0Y0q0y2!", "H!0t0O1D0N0e0g0V0I0B19160A0B0E0D0V1g0Y1D0O0n0G2!", "H!0v0U0G0Y1V0c0I0704050C1B0E0A07090E0c1U0c1U0r3!", "H!0j1n0g0T0W0E07240k0i020r0C16080E1W0Z0q0p0v3!", "I!0l0T0Z0W0G0E05060804070W0i0C06080A050C1G1W0i0I3!", "I!0y0r0I0J0H0C051804050H0k06051A080B2E0i0z0H3!", "I!0k0s0X0I0J0C0H0A09080J0k0s0K0A080A0C0H0J1I0W0s0H3!", "I!0y0j0K2H0C0K0J1X0H0A1X0K0X0K0C0H0C0H0l0v0K3!", "I!0w0E0X0J0H0J2K0H0A06070A0H0X1K0J0C0J0I0W0i0s3!", "I!0i0T0W1C0J2K0k3X0k0X2K0H0C0I1i0k3!", "H!0G0Y0T0J0A1C0H1K1X2k0X1K0J2C0H0W0i0l3!", "H!0x0U0I1A061C0H0J5X0K1H0C2A0H0T0t3!", "H!0x0a0E0A040506092H0J0K1J1C0H0C0807060A0B0Z0t3!", "1!0K0HD!0v0e0G0715070A0H0C3H4C0A0706080B0g0u3!", "0!0J05060CB!0Z0t0b0g0E151608090C0A0C0H0B0C0A082607090U0m0n0v2!", "0l0A06180iA!0z0t0V0e0Y0B36070605080A0706080625090G0m0e0p0z2!", "0w0C280sA!0z0u0a0S0b0O0936453605060E0c0e0V0q0z2!", "0w0J0908090r9!0O0t0u0d0N0S0b0G077526170E0c0V0F0c0q0y0p1!", "0w0K0H0B0I0r9!0T0u0x0h0S0O0N0O0B098506070B0F0L1F0e0q0y0v1!", "0l0X0W0U0V0j9!0t0n0x1a0V0N0D0E090655060507090E0D0N0L0b0V0q1x0E0!", "0!0r0m0d0V0T0W8!0u0o0x0V0L0a0S0D08070A353619070D0N0V0S0F0q1x0K0!", "0!0v0j0U0E0B0i0G7!0x0q0x0b1F0L0O0B0604050936080706070B0G0P0O0F0N0q0z0x0I0!", "0!0l0i0I1E0Y0j0D5!0y0g0n0u0g0U0F0O1F0E0906090A0706070C070A0E0O0L0N0F0L0g0q0x0o0y0!", "1!0l0Z0I0Z1m0c0r4!0z0b0n0u1g0c0L1F0G0E0B070908070A080B0I0G0O1L0V0e0g0q0x0o0x04", "1!0l0i0j1m0a0N0U0t0x0r0j0w0p0d0n0x0c0N1V1c0G0E0H0C09280A0E0H0I2c0U0L0U1x0q0p0r", "2!0y0q0o0h1U0b0o0q0h0o0z1b0h0u0g0P0L0U2V0W1H1A071A0H0I0V0a1V0N0O0f0x0q0o0h0z", "3!0y0u0q1g0h0q0o0g0o0z1a0h0u0n0P1L1N0P0U2H0A060A1H0I2M0N1L0j0x0q0m0h0z", "4!0y0x0q0o1q0o0h0q0z1a0g0q0o0Q0e0V1M0P0U0I0J0H0A060C0H0J0T0P2M0g0R0n0t0q1g0z", "6!0y0z0t3q0z0h0a0g0n0u0V0h0o0d0a0V0S0T2H0A1H0I0P0V1a0m0h0R0p0u0q1g0z", "8!0v0y2u0z0h1m0o0z0P0R0b2o0g0O0X1H2J0W0V1o0m0h0V0R0p0x0q0p0n0z", "B!0Y0Z0z0t0o0m0o0z0P1M0Q0d0m0q0U0W1H0J0H0X0T0n0o0h0S0M1P0p0x0q1p0y", "D!0D0z0q0m0q0z1h0Q1M0V0o0j0X0K2J0X0i0n0c0N1M0a0h0t0x1q0v0G", "E!0z0u0t0u0x0u0m0d0Q1L0U0q0l1X0J0X0k0r0c0N0L0N0a0o0q0z0u1t0z0!", "E!0r0x1u0x0u0d0V2L0O0g0r3k0l0p0V2L0R0b0n0z0u0t0x0v0!", "F!0z1u1x1g2e0c0a0t0s2k0y0g0c3e0b0p0x1t0x1!", "F!0r0x1u0z0Z0Y2m0o0q0t0w2k0z0q0o2m0g0O0y1t0u0y1!", "G!0y1u0x0t0F0V1c0n0q0x0w2k0z0u0o0c1a0P0f0z0q0t0y2!", "H!0z0t0x0y1O1F0V0q0x0y1z0w0z0u0g0M2L0j0x0q0x0D2!", "H!0W0z0t0x0h0g0N0O0L0b0x0z1!0l0z0o0P0M0L0g0n0t0x0v0r3!", "I!0y1z0j0U0N0L0N0P0t0D2!0y0V2N0V0g0x1z4!", "I!0w0v0z0p1L0V0R0N0p0D2!0y0N0P0a0P0M0N0z0v0y4!", "I!0w1t0z1g0h0R0P0p0D2!0w0O0P0g1h0t0z0p0y4!", "I!0w0t0p030q0m0R1N0p0D2!0w1O0N0d0o0z0x0p0y4!", "I!0w0r0j0z0n0R0b0d0N0p0D2!0w0O0U0d0a0V0z0r0j0y4!", "I!0w1X0s0p0g0c0N0L0j0D2!0v1O0U0e0Z0z1k0w4!", "I!0s1X0l0v0N2O0j0D2!0v2O0L0Z0z1X0k4!", "H!0s0k1X0k0v0M0N1O0f0i2!0i0P2O0Z0y0k1X0l3!", "G!0I0X1H0J0K0r0N1F0O0U0w1!0i0f0U0G0D0F0Z0s2H0J0l2!", "G!0l0k0H0J0k0K0r1O0G0N0U0w1!0Z0f0U0O1G0W0s0J0K0H0X0k2!", "G!0l0k1K0l0s0K090A0B0I0G0y1!0i0Z0G0E2A0w0l0k0K0k0l2!", "H!2s0z0K0927080A0w1!0i0K0608060805080s0w0l0s3!", "K!0l0X0A2708090s2!0J050J050H0A0C0s6!", "L!0s0C170C0X0k3!0k0J0k0C0K0C0X0w6!", "M!0l0w0s1w0B4!0l0w0l0s0l0w0s6!"]}};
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
