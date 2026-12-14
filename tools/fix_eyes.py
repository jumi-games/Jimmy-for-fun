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
 "assets/sprites/jumi3-boss.webp":    (190,112,18,16, 275,118,22,14),
 "assets/sprites/jumi3-loaf.webp":    (340,132,20,16, 405,125,13,16),
 "assets/sprites/jumi4-meow.webp":    (155,122,38,32, 300,122,36,30),
 "assets/sprites/jumi4-jelly.webp":   (135,138,24,24, 230,118,26,26),
 "assets/sprites/jumi2-shock.webp":   ( 92,125,26,26, 195,122,27,27),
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
 "assets/sprites/jumi2-roar.webp":    ((155, 62,14, 9, 250, 55,20,10), +1, "small"),
 "assets/sprites/jumi4-flat.webp":    ((175,122,28,26, 285,122,28,26), +1, "std"),
 "assets/sprites/jumi4-dizzy.webp":   ((  0,  0, 0, 0, 272,272,30,28), +1, "cloudy_only"),
 "assets/sprites/jumi3-sploot.webp":  ((400,105,16,14, 455,105,10,14), +1, "std"),
 "assets/sprites/jumi2-pounce.webp":  ((290,150,22,18, 385,145,16,18), +1, "std"),
 "assets/sprites/jumi2-dizzy.webp":   ((128,155,18,14, 210,150,20,16), +1, "std"),
 "assets/sprites/jumi-angry.webp":    (( 88,115,22,18, 170,112,22,18), +1, "std"),
 # hungry/tilt 霧眼在 viewer 左 (與多數相反, 疑鏡像): 就地修, 深眼小霧朝左下鼻側
 "assets/sprites/jumi-hungry.png":   ((175,105,22,18,  82,102,24,16), -1, "std"),
 "assets/sprites/jumi-tilt.webp":     ((175,155,20,20,  88,118,20,20), -1, "std"),
 "assets/sprites/jumi2-beg.webp":     ((235, 88,16,10, 290, 72,12, 8), +1, "std"),
 "assets/sprites/jumi2-hiss.webp":    ((100,112,20,12, 185,100,20,12), +1, "std"),
 "assets/sprites/jumi2-tilt.png":    ((265,135,14,18, 330,180,16,12), +1, "std"),
 "assets/sprites/jumi2-yawn.webp":    ((  0,  0, 0, 0, 235,135,22, 7), +1, "cloudy_small"),  # 深眼閉眼豁免
 "assets/sprites/jumi3-catch.webp":   ((190, 78,16,10, 245, 58,10, 7), +1, "std"),
 "assets/sprites/jumi3-crouch.webp":  ((378,125,20,18, 450,122,13,16), +1, "std"),
 "assets/sprites/jumi3-groom.webp":   ((252,150,22,18, 330,128,14,18), +1, "std"),
 "assets/sprites/jumi3-knead.png":   ((350,175,24,20, 438,178,18,16), +1, "std"),
 "assets/sprites/jumi3-roll.webp":    (( 97,160,12,18, 125,100,14,12), -1, "std"),
 "assets/sprites/jumi3-run.webp":     ((410,102,14,12, 452,100, 6,11), +1, "small"),
 "assets/sprites/jumi3-stretch.png": ((390,175,16,12, 455,172, 9,10), +1, "small"),
 "assets/sprites/jumi3-wet.webp":     ((325,185,20,12, 405,192,18,10), +1, "std"),
 "assets/sprites/jumi4-beg.png":     (( 50,102,20,24, 125,108,24,24), +1, "std"),
 "assets/sprites/jumi4-bighead.webp": ((155,152,34,34, 315,152,34,34), +1, "std"),
 "assets/sprites/jumi4-boss.webp":    ((222,100,22,18, 288, 95,18,16), +1, "std"),
 "assets/sprites/jumi4-long.webp":    (( 95, 82,15,14, 150, 82,15,14), +1, "std"),
 "assets/sprites/jumi5-accordion.webp": ((120,145,32,32, 255,140,42,36), +1, "cotton"),
 "assets/sprites/jumi5-balloon.webp":   ((250,150,30,32, 370,140,42,36), +1, "cotton"),
 "assets/sprites/jumi5-noodle.webp":    (( 72,262,16,18, 125,260,24,22), +1, "cotton"),
 "assets/sprites/jumi5-puddle.webp":    ((225,140,22,22, 335,160,40,34), +1, "cotton"),
 "assets/sprites/jumi5-spiral.webp":    ((122, 88,28,28, 228,168,40,36), +1, "cotton"),
 "assets/sprites/jumi5-tornado.webp":   ((215,132,30,30, 330,125,38,34), +1, "cotton"),
 # 第一批已修但 QA 說仍偏淺藍玻璃球: 只再加一層壓暗+小霧
 "assets/sprites/jumi2-shock.webp":   (( 92,125,26,26, 195,122,27,27), +1, "extra"),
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

# 第三批 2026-12-13 晚: stickers 16 + comics ep2-8 panel 28 = 44 盤點
# 已修 26 (眼位逐張量測, 含鏡像: sticker-13/ep3p3/ep3p4/ep6p3/ep7p2 霧眼在 viewer 左)
# 豁免 18: sticker-02/05/07/08/10/15 側臉單眼太小不可讀, sticker-06 眼被玩具遮,
#   sticker-09/14 閉眼背對, ep2p3/p4, ep5p3, ep6p4 側臉小眼, ep4p2/p4 眼出框,
#   ep7p1/p3/p4 背對眼不可見. ep1 無 panel 檔 (共用素材).
# path -> (dark, cloudy, dx_sign, dy_sign, mode)  mode: std/small/cotton/tiny(深眼小霧減弱)
BATCH3 = {
 "stickers/sticker-01.png": ((198,225,22,11),(295,214,20,12),+1,+1,"std"),
 "stickers/sticker-03.png": ((214,117,9,6),(248,117,9,6),+1,+1,"tiny"),
 "stickers/sticker-04.png": ((193,221,24,9),(295,198,22,10),+1,+1,"small"),
 "stickers/sticker-11.png": ((218,187,24,12),(325,188,22,13),+1,+1,"std"),
 "stickers/sticker-12.png": ((211,271,28,15),(352,232,26,17),+1,+1,"std"),
 "stickers/sticker-13.png": ((320,203,24,9),(210,178,24,10),-1,+1,"small"),
 "stickers/sticker-16.png": ((156,269,15,10),(188,217,15,14),+1,-1,"std"),
 "comics/ep2/panel1.webp": ((234,320,30,10),(357,288,28,12),+1,+1,"small"),
 "comics/ep2/panel2.webp": ((208,299,32,10),(341,266,30,13),+1,+1,"small"),
 "comics/ep3/panel1.webp": ((354,227,17,22),(416,220,15,22),+1,+1,"std"),
 "comics/ep3/panel2.webp": ((477,196,26,24),(571,214,28,20),+1,+1,"std"),
 "comics/ep3/panel3.webp": ((260,398,24,30),(308,300,22,32),+1,-1,"std"),
 "comics/ep3/panel4.webp": ((549,291,32,40),(417,263,32,38),-1,+1,"std"),
 "comics/ep4/panel1.webp": ((349,71,24,16),(452,55,24,16),+1,+1,"std"),
 "comics/ep4/panel3.webp": ((625,69,34,26),(845,135,38,28),+1,+1,"small"),
 "comics/ep5/panel1.webp": ((237,314,22,12),(326,305,20,13),+1,+1,"std"),
 "comics/ep5/panel2.webp": ((477,245,24,10),(564,226,22,11),+1,+1,"small"),
 "comics/ep5/panel4.webp": ((459,303,24,10),(549,274,22,11),+1,+1,"small"),
 "comics/ep6/panel1.webp": ((279,344,30,16),(410,315,28,18),+1,+1,"std"),
 "comics/ep6/panel2.webp": ((224,333,32,12),(368,303,30,14),+1,+1,"small"),
 "comics/ep6/panel3.webp": ((741,335,28,16),(610,305,28,18),-1,+1,"std"),
 "comics/ep7/panel2.webp": ((199,266,11,8),(157,272,11,8),-1,+1,"tiny"),  # 實際深眼小霧再手動減弱 (alpha70/半徑3.5), 重跑此表會變濃
 "comics/ep8/panel1.webp": ((231,212,14,9),(290,205,14,9),+1,+1,"tiny"),
 "comics/ep8/panel2.webp": ((263,298,19,23),(316,339,19,15),+1,+1,"std"),
 "comics/ep8/panel3.webp": ((171,251,25,29),(247,251,27,31),+1,+1,"cotton"),
 "comics/ep8/panel4.webp": ((118,478,16,10),(178,475,18,11),+1,+1,"small"),
}

def fix3(path, dark, cloudy, dx_sign=+1, dy_sign=+1, mode="std"):
    """第三批: 同 fix2 壓暗加大, 支援 webp 與 dy 方向 (歪頭圖), tiny 深眼小霧減弱。"""
    dcx,dcy,drx,dry = dark; ccx,ccy,crx,cry = cloudy
    im = Image.open(ROOT/path).convert('RGBA')
    if mode == "cotton":
        fog(im, ccx, ccy, crx, cry, (64,86,110), 185)
        fog(im, ccx, ccy, crx*0.55, cry*0.55, (150,168,184), 95)
    elif mode in ("small","tiny"):
        fog(im, ccx, ccy, crx, cry, (72,94,118), 125)
        fog(im, ccx, ccy, crx*0.5, cry*0.5, (158,176,190), 50)
    else:
        fog(im, ccx, ccy, crx, cry, (72,94,118), 145)
        fog(im, ccx, ccy, crx*0.55, cry*0.55, (158,176,190), 85)
    a, f = (90, 0.38) if mode == "tiny" else (150, 0.48) if mode == "small" else (190, 0.48)
    fog(im, dcx+dx_sign*drx*0.38, dcy+dy_sign*dry*0.38, drx*f, dry*f, (162,178,190), a)
    if path.endswith('.webp'):
        im.convert('RGB').save(ROOT/path, 'WEBP', quality=92)
    else:
        im.save(ROOT/path, 'PNG', optimize=True)
    print('fixed3', path, mode)


# 第四批 2026-12-14 (QA-1547 P1-1 Batch6 + meow; 眼位 grid 放大實測):
# Batch6 霧眼在 viewer 左、深眼在 viewer 右 (與前三批相反), 深眼內下 = dx -1。
# 放大親眼確認後分工, 不盲目疊霧:
#   pointboss/highfive/headbutt 深眼底部已有灰霧塊看得出, 只壓暗過淺的霧眼 (cloudy_darken)
#   rainshake 霧眼過淺 + 深眼眯眼無小霧塊 (std); chaseline 霧眼已深藍灰, 只補深眼小霧 (dark_only)
#   jumi4-meow 深眼小霧看不出, 只輕補深眼 (dark_extra); jumi-angry 放大確認小霧看得出, 豁免不補
BATCH4 = {
 "assets/sprites/jumi6-pointboss.webp": ((238,170,32,25),(135,170,30,25),-1,+1,"cloudy_darken"),
 "assets/sprites/jumi6-highfive.webp":  ((290,118,28,22),(213, 92,22,17),-1,+1,"cloudy_darken"),
 "assets/sprites/jumi6-rainshake.webp": ((268,192,24,13),(171,236,30,22),-1,+1,"std"),
 "assets/sprites/jumi6-chaseline.webp": ((420,252,22,28),(334,258,31,30),-1,+1,"dark_only"),
 "assets/sprites/jumi6-headbutt.png":  ((301,408,27,20),(211,409,27,21),-1,+1,"cloudy_darken"),
 "assets/sprites/jumi4-meow.webp":      ((161,115,34,30),(310,116,35,29),+1,+1,"dark_extra"),
}

def fix4(path, dark, cloudy, dx_sign=+1, dy_sign=+1, mode="std"):
    """第四批: 依放大確認結果只補缺的那一半, 已有霧不疊。"""
    dcx,dcy,drx,dry = dark; ccx,ccy,crx,cry = cloudy
    im = Image.open(ROOT/path).convert('RGBA')
    if mode in ("cloudy_darken","std"):
        fog(im, ccx, ccy, crx, cry, (72,94,118), 160)
        fog(im, ccx, ccy, crx*0.55, cry*0.55, (158,176,190), 70)
    if mode in ("std","dark_only","dark_extra"):
        # dark_only/dark_extra 首跑 alpha190/160 放大仍太淡: 還原原圖後改 235/0.55 重跑單張 (非疊加)
        a = 170 if mode == "std" else 235
        f = 0.48 if mode == "std" else 0.55
        fog(im, dcx+dx_sign*drx*0.38, dcy+dy_sign*dry*0.38, drx*f, dry*f,
            (162,178,190), a)
    im.save(ROOT/path, 'PNG', optimize=True)
    print('fixed4', path, mode)


if __name__ == '__main__':
    if sys.argv[1:] == ['batch4']:
        for p,(dark,cloudy,dx,dy,mode) in BATCH4.items():
            fix4(p, dark, cloudy, dx, dy, mode)
        print(f'done batch4 {len(BATCH4)}')
    elif sys.argv[1:] == ['batch3']:
        for p,(dark,cloudy,dx,dy,mode) in BATCH3.items():
            fix3(p, dark, cloudy, dx, dy, mode)
        print(f'done batch3 {len(BATCH3)}')
    elif sys.argv[1:] == ['batch2']:
        for p,(coords,dx,mode) in BATCH2.items():
            fix2(p, coords, dx, mode)
        print(f'done batch2 {len(BATCH2)}')
    else:
        batch = BATCH1
        targets = sys.argv[1:] or list(batch)
        for t in targets:
            fix(t, batch[t])
        print(f'done {len(targets)}')
