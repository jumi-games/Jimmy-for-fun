#!/usr/bin/env python3
"""AI 素材表 -> 透明 sprite 管線。

Gemini/ChatGPT 生圖:純白底、3x2 格、格間留白、無文字無陰影。
本腳本:切格 -> flood-fill 只清「連到邊緣的近白」(眼睛/牙齒的白保留)
-> 羽化邊 -> trim -> 置中 256x256 透明 PNG -> 驗證(四角透明/主體占比)。

用法:
  python3 tools/sprite_pipeline.py sheet.webp name1,name2,name3,name4,name5,name6 [--cols 3 --rows 2 --out assets/sprites]
"""
import argparse, os, sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

def flood_bg(rgb, tol=28):
    """回傳背景 mask:與邊緣連通且近白的像素。"""
    h, w, _ = rgb.shape
    near = (rgb.min(axis=2) > 255 - tol)  # 近白
    bg = np.zeros((h, w), bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if near[y, x] and not bg[y, x]: bg[y, x] = True; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if near[y, x] and not bg[y, x]: bg[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1,0),(-1,0),(0,1),(0,-1)):
            ny, nx = y+dy, x+dx
            if 0 <= ny < h and 0 <= nx < w and near[ny, nx] and not bg[ny, nx]:
                bg[ny, nx] = True; q.append((ny, nx))
    return bg

def cell_to_sprite(cell, size=256):
    rgb = np.asarray(cell.convert("RGB")).astype(np.int16)
    bg = flood_bg(rgb)
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    # 羽化:alpha 模糊 1px 再二值化中段,去白邊鋸齒
    a = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(1.2))
    alpha = np.asarray(a)
    alpha = np.clip((alpha.astype(np.int32) - 40) * 255 // 175, 0, 255).astype(np.uint8)
    rgba = np.dstack([rgb.astype(np.uint8), alpha])
    # 清鄰格滲入:保留最大連通塊 + 不碰邊的小塊(閃電/動態線);碰邊的非最大塊=鄰居碎片,丟
    try:
        from scipy import ndimage
        lab, n = ndimage.label(alpha > 128)
        if n > 1:
            sizes = ndimage.sum(alpha > 128, lab, range(1, n+1))
            main = int(np.argmax(sizes)) + 1
            border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:,0], lab[:,-1]]))) - {0}
            drop = [i+1 for i, s in enumerate(sizes) if i+1 != main and (i+1 in border or s < 30)]
            if drop:
                rgba[np.isin(lab, drop), 3] = 0
                print(f"  dropped neighbor fragments: {len(drop)}")
    except ImportError:
        pass
    img = Image.fromarray(rgba, "RGBA")
    bbox = img.getbbox()
    if not bbox: raise ValueError("empty cell")
    img = img.crop(bbox)
    img.thumbnail((size-16, size-16), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0,0,0,0))
    canvas.paste(img, ((size-img.width)//2, (size-img.height)//2), img)
    return canvas

def validate(img, name):
    a = np.asarray(img)[:, :, 3]
    corners = [a[0,0], a[0,-1], a[-1,0], a[-1,-1]]
    frac = (a > 128).mean()
    white_in = ((np.asarray(img)[:,:,:3].min(axis=2) > 240) & (a > 128)).sum()
    ok = max(corners) == 0 and 0.08 < frac < 0.92
    print(f"{name}: corners={corners} subject={frac:.1%} interior_white_px={white_in} {'OK' if ok else 'FAIL'}")
    return ok

def main():
    p = argparse.ArgumentParser(); p.add_argument("sheet"); p.add_argument("names")
    p.add_argument("--cols", type=int, default=3); p.add_argument("--rows", type=int, default=2)
    p.add_argument("--out", default="assets/sprites"); p.add_argument("--size", type=int, default=256)
    args = p.parse_args()
    names = args.names.split(",")
    assert len(names) == args.cols * args.rows, "names count != cols*rows"
    sheet = Image.open(args.sheet).convert("RGB")
    W, H = sheet.size; os.makedirs(args.out, exist_ok=True)
    all_ok = True
    for i, name in enumerate(names):
        c, r = i % args.cols, i // args.cols
        cell = sheet.crop((c*W//args.cols, r*H//args.rows, (c+1)*W//args.cols, (r+1)*H//args.rows))
        spr = cell_to_sprite(cell, args.size)
        all_ok &= validate(spr, name)
        spr.save(os.path.join(args.out, name + ".png"), optimize=True)
    sys.exit(0 if all_ok else 1)

if __name__ == "__main__":
    main()
