#!/usr/bin/env python3
"""修邊 44 張素材 (2026-12-13 變變):
1. 移除鄰格殘片 (人工核對 bbox) + 小噪點
2. 內部 alpha 回填: 去白底把白毛/白肚 alpha 吃掉 -> 深色背景上變灰, 回填至 245
3. 黑洞修復: alpha 被打穿且 RGB 變黑的內部像素補奶油白
4. 邊緣去白邊: alpha 曲線 + 白底 unmultiply
5. 背景 webp 裁 4px 切圖接縫後縮回 800
用法: python3 tools/clean_sprites.py [--dry]
"""
import glob, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sprites')
# 鄰格殘片: 檔名 -> 要移除的 component bbox 左上角 (x,y) 清單 (親眼核對 contact sheet)
FRAGMENTS = {
    'enemy2-hairdryer.webp': [(298, 0)],
    'enemy2-seagull.webp': [(472, 272)],
    'furn2-cattree.webp': [(441, 250)],
    'jumi2-beg.webp': [(488, 256), (116, 0)],
    'jumi2-belly.webp': [(127, 0)],
    'jumi2-dizzy.webp': [(0, 142), (189, 0), (112, 0)],
    'jumi2-eatcan.webp': [(299, 0), (113, 0)],
    'jumi2-roar.webp': [(468, 234)],
    'jumi2-tilt.png': [(445, 260), (416, 198)],
    'jumi2-yawn.webp': [(218, 0), (0, 354), (128, 0)],
    'jumi4-boss.webp': [(0, 158), (0, 270)],  # QA P2-6 interview 結算左側鄰格碎片 (2026-12-14)
}

def clean_png(path):
    im = np.array(Image.open(path).convert('RGBA')).astype(np.float32)
    rgb, a = im[:, :, :3], im[:, :, 3].copy()
    name = os.path.basename(path)
    removed = 0
    # 1. 殘片 + 噪點
    lab, n = ndimage.label(a > 16)
    objs = ndimage.find_objects(lab)
    main = max(range(1, n + 1), key=lambda i: (lab == i).sum()) if n else 0
    frag = FRAGMENTS.get(name, [])
    for i, s in enumerate(objs, 1):
        area = int((lab[s] == i).sum())
        if i != main and (area < 25 or (s[1].start, s[0].start) in frag):
            a[lab == i] = 0
            removed += area
    # 2. 內部 alpha 回填 (只回填原本已是主體的像素, 不填 ui2-play 這類真洞)
    solid = a > 16
    inner = ndimage.binary_erosion(ndimage.binary_fill_holes(solid), iterations=2) & solid
    fixed_alpha = int((inner & (a < 245)).sum())
    orig_a = a.copy()
    a = np.where(inner, np.maximum(a, 245), a)
    # 3. 黑洞修復: jumi2 白毛被打穿的封閉洞 (周圍是亮色毛) 補奶油白; 腿間真空隙周圍橘色不補
    fixed_black = 0
    if name.startswith('jumi2-'):
        holes = ndimage.binary_fill_holes(a > 16) & (a <= 16)
        lab2, n2 = ndimage.label(holes)
        for i in range(1, n2 + 1):
            m = lab2 == i
            if m.sum() > 500:
                continue
            ring = ndimage.binary_dilation(m, iterations=3) & ~m & (a > 200)
            if ring.sum() < 10:
                continue
            mean = rgb[ring].mean(0)
            if mean.min() > 165:  # 周圍亮色毛
                rgb[m] = [248, 240, 226]
                a[m] = 245
                fixed_black += int(m.sum())
    # 4. 邊緣去白邊
    a = np.where(a <= 20, 0, a)
    edge = (a > 20) & (a < 250)
    if edge.any():
        af = (a[edge] / 255.0)[:, None]
        rgb[edge] = np.clip((rgb[edge] - (1 - af) * 255) / af, 0, 255)
    out = Image.fromarray(np.dstack([rgb, a]).astype(np.uint8))
    return out, removed, fixed_alpha, fixed_black

def main():
    dry = '--dry' in sys.argv
    pngs = sorted(glob.glob(os.path.join(ROOT, '*2-*.png')))
    bgs = sorted(glob.glob(os.path.join(ROOT, 'bg2-*.webp')))
    tot_r = tot_a = tot_b = 0
    for p in pngs:
        out, r, fa, fb = clean_png(p)
        tot_r += r; tot_a += fa; tot_b += fb
        print(f"{os.path.basename(p):28s} 殘片移除 {r:6d}px  alpha回填 {fa:6d}px  黑洞 {fb:5d}px")
        if not dry:
            out.save(p, optimize=True)
    for p in (bgs if not os.environ.get('SKIP_BG') else []):
        im = Image.open(p).convert('RGB')
        w, h = im.size
        im = im.crop((4, 4, w - 4, h - 4)).resize((w, h), Image.LANCZOS)
        print(f"{os.path.basename(p):28s} 裁接縫 4px -> {w}x{h}")
        if not dry:
            im.save(p, quality=88)
    print(f"合計 {len(pngs)} PNG + {len(bgs)} 背景 = {len(pngs)+len(bgs)} 張; "
          f"殘片 {tot_r}px, alpha回填 {tot_a}px, 黑洞 {tot_b}px")

if __name__ == '__main__':
    main()
