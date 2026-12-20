#!/usr/bin/env python3
"""Split a multi-pose sprite sheet (flat magenta/green background) into
transparent per-action PNGs.

Pipeline (2026-12-20, user: 一張圖多個動作，自己載下來分割去背影像處理):
  1. chroma key: distance to the corner-sampled background colour
  2. despill: kill magenta fringe (r,b high / g low) on edge pixels
  3. segmentation: connected components on the alpha mask (not grid
     cropping -- poses may drift off-cell), largest N components kept,
     sorted into rows by centroid y then x
  4. trim + bottom-center anchor manifest, contact sheets (dark/light),
     walk-cycle GIF preview

Usage:
  python3 tools/split_sprite_sheet.py sheet.png --out assets/jumi-actions \
      --names walk1,walk2,walk3,walk4,crouch,jump,fall,land,sit,lie,swipe,dance \
      --rows 3
"""
import argparse, json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage


def key_out(rgb, bg, tol=90, soft=70):
    """Alpha from colour distance to bg; despill magenta/green fringe."""
    d = np.sqrt(((rgb.astype(np.float32) - np.array(bg, np.float32)) ** 2).sum(-1))
    alpha = np.clip((d - tol) / soft, 0, 1)
    out = rgb.astype(np.float32).copy()
    # despill: pull the dominant bg channels down toward the odd channel
    bgc = np.array(bg, np.float32)
    dom = [i for i in range(3) if bgc[i] > 150]
    odd = [i for i in range(3) if bgc[i] <= 150]
    if dom and odd:
        # edge pixels only: full despill turns orange fur mustard
        edge = (alpha > 0) & (alpha < 1)
        cap = out[:, :, odd].max(-1)
        for i in dom:
            fixed = np.minimum(out[:, :, i], cap + 40)
            out[:, :, i] = np.where(edge, fixed, out[:, :, i])
    rgba = np.dstack([np.clip(out, 0, 255), alpha * 255]).astype(np.uint8)
    return rgba


def components(alpha, want):
    mask = alpha > 40
    mask = ndimage.binary_closing(mask, np.ones((3, 3)))
    lab, n = ndimage.label(mask)
    sizes = ndimage.sum(mask, lab, range(1, n + 1))
    order = np.argsort(sizes)[::-1][:want]
    comps = []
    for idx in order:
        m = lab == (idx + 1)
        ys, xs = np.where(m)
        comps.append(dict(mask=m, area=int(sizes[idx]),
                          bbox=(int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1),
                          cx=float(xs.mean()), cy=float(ys.mean())))
    return comps


def sort_rows(comps, rows):
    comps = sorted(comps, key=lambda c: c['cy'])
    per = len(comps) // rows
    out = []
    for r in range(rows):
        chunk = comps[r * per:(r + 1) * per] if r < rows - 1 else comps[r * per:]
        out += sorted(chunk, key=lambda c: c['cx'])
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('sheet')
    ap.add_argument('--out', required=True)
    ap.add_argument('--names', required=True, help='comma list, row-major')
    ap.add_argument('--rows', type=int, default=3)
    ap.add_argument('--tol', type=float, default=90)
    a = ap.parse_args()
    names = a.names.split(',')
    im = Image.open(a.sheet).convert('RGB')
    rgb = np.array(im)
    corners = [rgb[2, 2], rgb[2, -3], rgb[-3, 2], rgb[-3, -3]]
    bg = np.median(corners, axis=0)
    print(f'sheet {im.size} bg={bg.astype(int)}')
    rgba = key_out(rgb, bg, tol=a.tol)
    comps = sort_rows(components(rgba[:, :, 3], len(names)), a.rows)
    if len(comps) < len(names):
        sys.exit(f'FAIL: found {len(comps)} components, want {len(names)}')
    os.makedirs(a.out, exist_ok=True)
    manifest = {}
    sprites = {}
    for name, c in zip(names, comps):
        x0, y0, x1, y1 = c['bbox']
        cell = rgba[y0:y1, x0:x1].copy()
        cell[~c['mask'][y0:y1, x0:x1], 3] = 0  # drop neighbours bleeding into bbox
        # re-trim after masking
        ys, xs = np.where(cell[:, :, 3] > 40)
        cell = cell[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
        img = Image.fromarray(cell)
        img.save(os.path.join(a.out, f'{name}.png'))
        sprites[name] = img
        manifest[name] = dict(w=img.width, h=img.height, area=c['area'],
                              anchor='bottom-center', src_bbox=[x0, y0, x1, y1])
        print(f'{name}: {img.width}x{img.height} area={c["area"]}')
    json.dump(manifest, open(os.path.join(a.out, 'manifest.json'), 'w'), indent=1)
    # contact sheets on dark + light (halo check) + walk gif
    cols = len(names) // a.rows
    cw = max(s.width for s in sprites.values()) // 2 + 16
    ch = max(s.height for s in sprites.values()) // 2 + 16
    for tag, bgc in [('dark', (24, 20, 36, 255)), ('light', (240, 238, 232, 255))]:
        sheet = Image.new('RGBA', (cw * cols, ch * a.rows), bgc)
        for i, name in enumerate(names):
            s = sprites[name].resize((sprites[name].width // 2, sprites[name].height // 2),
                                     Image.LANCZOS)
            sheet.alpha_composite(s, ((i % cols) * cw + (cw - s.width) // 2,
                                      (i // cols) * ch + ch - s.height - 8))
        sheet.convert('RGB').save(os.path.join(a.out, f'contact-{tag}.png'))
    walk = [sprites[n] for n in names if n.startswith('walk')]
    if len(walk) >= 2:
        W = max(s.width for s in walk); H = max(s.height for s in walk)
        frames = []
        for s in walk:
            f = Image.new('RGBA', (W, H), (24, 20, 36, 255))
            f.alpha_composite(s, ((W - s.width) // 2, H - s.height))
            frames.append(f.convert('RGB'))
        frames[0].save(os.path.join(a.out, 'walk.gif'), save_all=True,
                       append_images=frames[1:], duration=140, loop=0)
    print('OK ->', a.out)


if __name__ == '__main__':
    main()
