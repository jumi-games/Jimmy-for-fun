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

# 第二批 2026-12-13 晚 (QA 待修清單, 依引用數; 眼位 grid 量測):
# path -> (coords, dark_fog_dx_sign, mode)
#   mode: std=標準加大壓暗 / cotton=jumi5 白棉花眼強改深藍灰 /
#         cloudy_only=深眼豁免只修霧眼 / extra=第一批已修再加壓暗
#   dx_sign: 深眼小霧朝鼻側的方向 (+1 鼻在右, -1 鼻在左/鏡像圖)
# 豁免不修: jumi4-zoomie (動態模糊眼睛不可讀), jumi4-dizzy 螺旋眼 (只修其霧眼),
#   閉眼/背對 10 張 (sleep, jumi2-cheer/curl/eatcan/belly, jumi3-sneeze,
#   jumi4-splat/upside/roll)
BATCH2 = {
 "assets/sprites/jumi2-roar.png":    ((155, 62,14, 9, 250, 55,20,10), +1, "small"),
 "assets/sprites/jumi4-flat.png":    ((175,122,28,26, 285,122,28,26), +1, "std"),
 "assets/sprites/jumi4-dizzy.png":   ((  0,  0, 0, 0, 272,272,30,28), +1, "cloudy_only"),
 "assets/sprites/jumi3-sploot.png":  ((400,105,16,14, 455,105,10,14), +1, "std"),
 "assets/sprites/jumi2-pounce.png":  ((290,150,22,18, 385,145,16,18), +1, "std"),
 "assets/sprites/jumi2-dizzy.png":   ((128,155,18,14, 210,150,20,16), +1, "std"),
 "assets/sprites/jumi-angry.png":    (( 88,115,22,18, 170,112,22,18), +1, "std"),
 # hungry/tilt 霧眼在 viewer 左 (與多數相反, 疑鏡像): 就地修, 深眼小霧朝左下鼻側
 "assets/sprites/jumi-hungry.png":   ((175,105,22,18,  82,102,24,16), -1, "std"),
 "assets/sprites/jumi-tilt.png":     ((175,155,20,20,  88,118,20,20), -1, "std"),
 "assets/sprites/jumi2-beg.png":     ((235, 88,16,10, 290, 72,12, 8), +1, "std"),
 "assets/sprites/jumi2-hiss.png":    ((100,112,20,12, 185,100,20,12), +1, "std"),
 "assets/sprites/jumi2-tilt.png":    ((265,135,14,18, 330,180,16,12), +1, "std"),
 "assets/sprites/jumi2-yawn.png":    ((  0,  0, 0, 0, 235,135,22, 7), +1, "cloudy_small"),  # 深眼閉眼豁免
 "assets/sprites/jumi3-catch.png":   ((190, 78,16,10, 245, 58,10, 7), +1, "std"),
 "assets/sprites/jumi3-crouch.png":  ((378,125,20,18, 450,122,13,16), +1, "std"),
 "assets/sprites/jumi3-groom.png":   ((252,150,22,18, 330,128,14,18), +1, "std"),
 "assets/sprites/jumi3-knead.png":   ((350,175,24,20, 438,178,18,16), +1, "std"),
 "assets/sprites/jumi3-roll.png":    (( 97,160,12,18, 125,100,14,12), -1, "std"),
 "assets/sprites/jumi3-run.png":     ((410,102,14,12, 452,100, 6,11), +1, "small"),
 "assets/sprites/jumi3-stretch.png": ((390,175,16,12, 455,172, 9,10), +1, "small"),
 "assets/sprites/jumi3-wet.png":     ((325,185,20,12, 405,192,18,10), +1, "std"),
 "assets/sprites/jumi4-beg.png":     (( 50,102,20,24, 125,108,24,24), +1, "std"),
 "assets/sprites/jumi4-bighead.png": ((155,152,34,34, 315,152,34,34), +1, "std"),
 "assets/sprites/jumi4-boss.png":    ((222,100,22,18, 288, 95,18,16), +1, "std"),
 "assets/sprites/jumi4-long.png":    (( 95, 82,15,14, 150, 82,15,14), +1, "std"),
 "assets/sprites/jumi5-accordion.png": ((120,145,32,32, 255,140,42,36), +1, "cotton"),
 "assets/sprites/jumi5-balloon.png":   ((250,150,30,32, 370,140,42,36), +1, "cotton"),
 "assets/sprites/jumi5-noodle.png":    (( 72,262,16,18, 125,260,24,22), +1, "cotton"),
 "assets/sprites/jumi5-puddle.png":    ((225,140,22,22, 335,160,40,34), +1, "cotton"),
 "assets/sprites/jumi5-spiral.png":    ((122, 88,28,28, 228,168,40,36), +1, "cotton"),
 "assets/sprites/jumi5-tornado.png":   ((215,132,30,30, 330,125,38,34), +1, "cotton"),
 # 第一批已修但 QA 說仍偏淺藍玻璃球: 只再加一層壓暗+小霧
 "assets/sprites/jumi2-shock.png":   (( 92,125,26,26, 195,122,27,27), +1, "extra"),
}

def fog(im, cx, cy, rx, ry, color, alpha):
    """羽化橢圓霧斑疊加, 只動眼球範圍。"""
    layer = Image.new('RGBA', im.size, (0,0,0,0))
    d = ImageDraw.Draw(layer)
    d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], fill=color+(alpha,))
    layer = layer.filter(ImageFilter.GaussianBlur(max(1.0, min(rx,ry)*0.35)))  # 窄眼防溢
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

def fix2(path, coords, dx_sign=+1, mode="std"):
    """第二批: 壓暗加大 (第一批小尺寸太 subtle), jumi5 棉花眼強改色。"""
    dcx,dcy,drx,dry, ccx,ccy,crx,cry = coords
    im = Image.open(ROOT/path).convert('RGBA')
    if mode == "cotton":
        # 白棉花球 -> 深藍灰整片霧, 中央更霧; 輪廓描邊保留
        fog(im, ccx, ccy, crx, cry, (64,86,110), 185)
        fog(im, ccx, ccy, crx*0.55, cry*0.55, (150,168,184), 95)
    elif mode == "extra":
        fog(im, ccx, ccy, crx, cry, (72,94,118), 80)
        fog(im, ccx, ccy, crx*0.5, cry*0.5, (155,172,188), 55)
    elif mode in ("small","cloudy_small"):  # 眯眼/窄眼: 防霧溢出毛皮
        fog(im, ccx, ccy, crx, cry, (72,94,118), 125)
        fog(im, ccx, ccy, crx*0.5, cry*0.5, (158,176,190), 50)
    else:
        fog(im, ccx, ccy, crx, cry, (72,94,118), 145)
        fog(im, ccx, ccy, crx*0.55, cry*0.55, (158,176,190), 85)
    if mode not in ("cloudy_only","cloudy_small"):
        a = 120 if mode == "extra" else 150 if mode == "small" else 190
        fog(im, dcx+dx_sign*drx*0.38, dcy+dry*0.38, drx*0.48, dry*0.48,
            (162,178,190), a)
    im.save(ROOT/path, 'PNG', optimize=True)
    print('fixed2', path, mode)

if __name__ == '__main__':
    if sys.argv[1:] == ['batch2']:
        for p,(coords,dx,mode) in BATCH2.items():
            fix2(p, coords, dx, mode)
        print(f'done batch2 {len(BATCH2)}')
    else:
        batch = BATCH1
        targets = sys.argv[1:] or list(batch)
        for t in targets:
            fix(t, batch[t])
        print(f'done {len(targets)}')
