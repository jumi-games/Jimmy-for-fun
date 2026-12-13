#!/usr/bin/env python3
"""焗米眼睛修理 (2026-12-13 體驗官指正真照片規格)。

真規格: 不是一清一霧。兩眼都霧、程度不同:
  - 霧眼 (viewer right): 整片深藍灰霧, 中央更霧, 瞳孔幾乎不見
  - 另一眼 (viewer left): 深色為主, 內下側 (靠鼻側下方) 一小塊灰霧
舊素材普遍畫成深眼全清澈 + 霧眼淺藍玻璃球, 需逐張標眼位後上霧。
座標表: path -> (dark_cx, dark_cy, dark_rx, dark_ry, cloudy_cx, cloudy_cy, cloudy_rx, cloudy_ry)
新批次先做 grid contact sheet 量眼位再加進表, 跑完必須親眼看 before/after。
注意: 已修過的圖不要重跑 (霧會疊加變濃); 表中每批只跑一次, git 歷史即備份。
"""
from PIL import Image, ImageDraw, ImageFilter
import pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

# 第一批 2026-12-13: 首頁 + 最高引用旗艦素材
BATCH1 = {
 "assets/jumi-head-keyed.webp":      (155,255,28,16, 315,245,26,17),
 "assets/sprites/jumi-stand.webp":   (148, 52, 9, 6, 178, 52, 9, 6),
 "assets/jumi-sit.webp":             (245,198,10, 7, 285,195,11, 8),
 "assets/sprites/jumi-sit.webp":     ( 55, 95,15,12, 118, 92,15,12),
 "assets/jumi-sit-trim.webp":        ( 45, 68,10, 7,  92, 65,10, 7),
 "assets/sprites/jumi-dance.webp":   ( 82, 92,12,10, 135, 82,12,11),
 "assets/sprites/jumi-belly.webp":   ( 62,108,12,10, 112, 88,12,11),
 "assets/sprites/jumi-jump.webp":    ( 95,118,14,12, 155,112,14,13),
 "assets/sprites/jumi3-boss.png":    (190,112,18,16, 275,118,22,14),
 "assets/sprites/jumi3-loaf.png":    (340,132,20,16, 405,125,13,16),
 "assets/sprites/jumi4-meow.png":    (155,122,38,32, 300,122,36,30),
 "assets/sprites/jumi4-jelly.png":   (135,138,24,24, 230,118,26,26),
 "assets/sprites/jumi2-shock.png":   ( 92,125,26,26, 195,122,27,27),
}

def fog(im, cx, cy, rx, ry, color, alpha):
    """羽化橢圓霧斑疊加, 只動眼球範圍。"""
    layer = Image.new('RGBA', im.size, (0,0,0,0))
    d = ImageDraw.Draw(layer)
    d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=color+(alpha,))
    layer = layer.filter(ImageFilter.GaussianBlur(max(1.0, rx*0.28)))
    # 霧不超出原圖 alpha (透明背景不沾)
    a = layer.split()[3]
    orig = im.split()[3]
    from PIL import ImageChops
    layer.putalpha(ImageChops.multiply(a, orig))
    im.alpha_composite(layer)

def fix(path, coords):
    dcx,dcy,drx,dry, ccx,ccy,crx,cry = coords
    im = Image.open(ROOT/path).convert('RGBA')
    # 霧眼: 深藍灰整片壓暗去玻璃感 + 中央更霧
    fog(im, ccx, ccy, crx, cry, (86,104,124), 95)
    fog(im, ccx, ccy, crx*0.55, cry*0.55, (175,190,200), 75)
    # 深眼: 內下側小塊灰霧 (dark 在 viewer left, 鼻在右 => +x, 下 => +y)
    fog(im, dcx+drx*0.35, dcy+dry*0.35, drx*0.42, dry*0.42, (165,180,190), 150)
    if path.endswith('.webp'):
        im.save(ROOT/path, 'WEBP', quality=92)
    else:
        im.save(ROOT/path, 'PNG', optimize=True)
    print('fixed', path)

if __name__ == '__main__':
    batch = BATCH1
    targets = sys.argv[1:] or list(batch)
    for t in targets:
        fix(t, batch[t])
    print(f'done {len(targets)}')
