#!/usr/bin/env python3
"""Encode assets/jumi-actions/*.png into each pixelcore game's jumi.js.

Source sheet: assets/jumi-actions-sheet.webp (one image, 12 poses, generated
with the user's reference character), split + keyed by
tools/split_sprite_sheet.py. Frames are scaled by one factor per game
(walk height = the game's previous side-sprite height), jointly quantized
to <=62 colours, RLE-encoded; draw() picks the frame from pose/motion:
walk cycle by distance travelled, jump/fall by vertical velocity,
land/crouch on squash, sit/lie from pose.mode, pose.action overrides
(swipe/dance/...). Side poses face left; front poses never flip
(flipping would swap the unequal cloudy eyes).
"""
import json, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ACTIONS = ['walk1', 'walk2', 'walk3', 'walk4', 'crouch', 'jump', 'fall',
           'land', 'sit', 'lie', 'swipe', 'dance']
GAMES = {'pixel-lamp-can': 44, 'night-market': 38, 'fridge-door': 51, 'fishing': 48}
CS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-.:;<=>?@[]^_{|}~'

TEMPLATE = '''// 焗米多動作 sprite 版（2026-12-20 使用者令：Nanobanana 一張圖多個動作，
// 自己載下來分割去背影像處理）。圖源 reference-sheet：assets/jumi-actions-sheet.webp
// （照使用者參考圖角色生成 12 動作：walk1-4/crouch/jump/fall/land/sit/lie/swipe/dance），
// tools/split_sprite_sheet.py 洋紅 key + 連通元件分割去背 -> assets/jumi-actions/*.png，
// tools/gen_jumi_actions.py 同比例縮放 + 共同量化 + RLE 編進本檔。
// 舊參考裁切 assets/jumi-ref-front.png / jumi-ref-side.png 保留為身分對照。
// 引擎只負責場景光影，貓是 sprite 以 batch rect 畫進同一光影管線（會被路燈/夜色照），
// 不用 createQuadruped 畫焗米。身分：奶橘虎斑、白鼻樑、白口鼻、大白胸、白爪、
// 粉鼻粉內耳、雙眼都霧程度不同（看者右大奶霧藍、看者左小深琥珀）、不穿衣服。
// 側面動作朝左；正面（sit/dance/swipe）不翻面，翻了霧眼左右就錯。
import { rampFrom, liveStyle, Z, actorBox } from './engine/pixelcore.js';

export const COAT = rampFrom([0x8a4d1c, 0xc47a34, 0xe79f52, 0xf6c07a, 0xfbe0b0], 5);
export const STRIPE = rampFrom([0xc07c38, 0xdd9a50, 0xf0bc7a], 3);
export const BELLY = rampFrom([0x9a8a76, 0xd8c8ae, 0xf7ecd8, 0xfffaf0], 4);
export const FOGNEAR = rampFrom([0x54626e, 0x8ba0ae, 0xc4d3db, 0xeef4f6], 3);
export const FOGFAR = rampFrom([0x3d2812, 0x6e4e22, 0xa8895a, 0xd9c69e], 3);
export const PINK = rampFrom([0x9e5560, 0xd98a92, 0xf4c2c4], 3);
export const JUMI_RAMPS = [COAT, BELLY, FOGNEAR, FOGFAR, PINK, STRIPE];
export const JUMI_ACTIONS = __ACTIONS__;

const CS = '__CS__';
const PALETTE = __PALETTE__;
const SPRITES = __SPRITES__;
const FRONT = { sit: 1, dance: 1, swipe: 1 }; // 不翻面（霧眼左右）
const WALK = ['walk1', 'walk2', 'walk3', 'walk4'];

export function makeJumi(L) {
  const pose = { mode: 'stand', stride: 0, halfStride: L * 0.13, breath: 0, ear: 0, tail: 0,
    head: 0, headTilt: 0, look: 0, blink: 0, turn: 1, dx: 0, sy: 1, yaw: NaN,
    feet: new Float64Array(8), pitch: 0, lift: 0, air: 0, action: null };
  const J = { L, bodyU: 0, bodyV: L * 0.45, headU: L * 0.42, headV: L * 0.72, headR: L * 0.2,
    tailU: -L * 0.45, tailV: L * 0.55, backV: L * 0.8 };
  const style = liveStyle({ z: Z.ACTOR, occ: 0, emis: 0, shade: 'flat' });
  const shadowStyle = liveStyle({ z: Z.ACTOR, occ: 0, emis: 0, shade: 'flat' });
  let lastW = SPRITES.walk2.w, lastH = SPRITES.walk2.h;
  let px = null, py = null, dist = 0, vy = 0, idleT = 0;
  function build() { /* sprite 不用 build，pose 在 draw 當下讀 */ }
  function pick(x, y, dt) {
    if (pose.action && SPRITES[pose.action]) return pose.action;
    if (pose.mode === 'sit') return 'sit';
    if (pose.mode === 'lie' || pose.mode === 'curl') return 'lie';
    const dx = px === null ? 0 : x - px, dy = py === null ? 0 : y - py;
    if (dt > 0) vy = vy * 0.6 + (dy / dt) * 0.4;
    dist += Math.abs(dx);
    const moving = Math.abs(dx) > 0.05;
    idleT = moving ? 0 : idleT + dt;
    if (pose.mode === 'walk') return WALK[Math.floor(((pose.stride || 0) % 1) * 4) % 4];
    if (vy < -60) return 'jump';
    if (vy > 90) return 'fall';
    if ((pose.sy || 1) < 0.92) return 'land';
    if (moving) return WALK[Math.floor(dist / (L * 0.32)) % 4];
    if (idleT > 5) return 'sit';
    return 'walk2';
  }
  function draw(r, x, y, z, name) {
    const t = r.time ?? 0;
    const dt = draw._t === undefined ? 0 : Math.min(0.1, Math.max(0, t - draw._t));
    draw._t = t;
    const key = pick(x, y, dt);
    px = x; py = y;
    const sp = SPRITES[key];
    const flip = !FRONT[key] && pose.turn > 0; // 側面朝左，turn +1 朝右要翻
    const sy = Math.max(0.7, Math.min(1.3, pose.sy || 1));
    const sx = Math.max(0.8, Math.min(1.25, 2 - sy));
    const w = sp.w * sx, h = sp.h * sy;
    lastW = w; lastH = h;
    let bob = 0, rock = 0;
    if (key === 'sit' || key === 'lie') { bob = Math.round((pose.breath || 0) * 0.5); rock = (pose.headTilt || 0) * 0.12; }
    else if (key === 'dance') { bob = -Math.abs(Math.sin(t * 6)) * 3; rock = Math.sin(t * 6) * 0.06; }
    else bob = Math.round((pose.breath || 0) * 0.5);
    const pitch = (key === 'jump' || key === 'fall') ? (pose.pitch || 0) * 0.4 : 0;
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
  return { pose, J, L, build, draw, at, bounds, H: SPRITES.sit.h };
}
'''


def encode(game, walk_h):
    src = {n: Image.open(os.path.join(ROOT, 'assets/jumi-actions', n + '.png')).convert('RGBA')
           for n in ACTIONS}
    scale = walk_h / src['walk1'].height
    small = {n: im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))),
                           Image.LANCZOS) for n, im in src.items()}
    # joint palette: stack opaque pixels, median-cut to 62
    stack = Image.new('RGB', (sum(s.width for s in small.values()),
                              max(s.height for s in small.values())), (255, 0, 255))
    x = 0
    for s in small.values():
        stack.paste(s, (x, 0), s); x += s.width
    q = stack.quantize(colors=62, method=Image.MEDIANCUT)
    pal = q.getpalette()[:62 * 3]
    palette = [tuple(pal[i * 3:i * 3 + 3]) for i in range(62)]
    # drop magenta key colour if it ate a slot
    palette = [c for c in palette if not (c[0] > 200 and c[1] < 80 and c[2] > 200)]
    pal_arr = np.array(palette, np.float32)
    sprites = {}
    for n, s in small.items():
        arr = np.array(s).astype(np.float32)
        d = ((arr[:, :, None, :3] - pal_arr[None, None]) ** 2).sum(-1)
        idx = d.argmin(-1)
        idx[arr[:, :, 3] < 128] = len(palette)  # transparent sentinel
        rows = []
        for row in idx:
            out, run, cur = '', 1, row[0]
            for v in row[1:]:
                if v == cur and run < len(CS):
                    run += 1
                else:
                    out += CS[run - 1] + CS[cur]; run, cur = 1, v
            out += CS[run - 1] + CS[cur]
            rows.append(out)
        sprites[n] = dict(w=s.width, h=s.height, rows=rows)
    sprites['side'] = sprites['walk2']
    sprites['front'] = sprites['sit']
    pal_js = '[' + ','.join('0x%02x%02x%02x' % c for c in palette) + ']'
    js = (TEMPLATE.replace('__ACTIONS__', json.dumps(ACTIONS))
          .replace('__CS__', CS).replace('__PALETTE__', pal_js)
          .replace('__SPRITES__', json.dumps(sprites, separators=(',', ':'))))
    path = os.path.join(ROOT, 'games', game, 'jumi.js')
    open(path, 'w').write(js)
    fog = min(palette, key=lambda c: (c[0] - 0x8f) ** 2 + (c[1] - 0xb4) ** 2 + (c[2] - 0xc8) ** 2)
    print(game, 'palette', len(palette), 'fog-nearest', fog,
          {n: f"{sprites[n]['w']}x{sprites[n]['h']}" for n in ACTIONS})


if __name__ == '__main__':
    for g, h in GAMES.items():
        encode(g, h)
