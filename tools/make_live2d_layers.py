#!/usr/bin/env python3
"""Live2D 分層原畫 v1 (變變, 2026-12-13)
基底: assets/sprites/jumi2-shock.webp (正面坐姿/雙眼睜開/霧眼保留/無衣服)
輸出: assets/live2d/layers/*.png (1024x1024 全畫布對齊) + manifest.json + preview
三層共用: 自研 jumi-live2d.js / Inochi2D / Cubism FREE (parts<=28, params<=26)
"""
import json, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT = os.path.join(ROOT, 'assets', 'live2d')
LAYERS = os.path.join(OUT, 'layers')
os.makedirs(LAYERS, exist_ok=True)
S = 1024
base = Image.open(os.path.join(ROOT, 'assets/sprites/jumi2-shock.webp')).convert('RGBA')
bw, bh = base.size  # 417x512
scale = 920 / bh
nw, nh = int(bw * scale), 920
ox, oy = (S - nw) // 2, 60
canvas = Image.new('RGBA', (S, S), (0, 0, 0, 0))
canvas.alpha_composite(base.resize((nw, nh), Image.LANCZOS), (ox, oy))
B = np.array(canvas).astype(np.float32)

def P(x, y):  # 原圖座標 -> 畫布座標
    return (ox + x * scale, oy + y * scale)

def mask_poly(pts, feather=3):
    m = Image.new('L', (S, S), 0)
    ImageDraw.Draw(m).polygon([P(x, y) for x, y in pts], fill=255)
    return np.array(m.filter(ImageFilter.GaussianBlur(feather))).astype(np.float32) / 255

def mask_ellipse(cx, cy, rx, ry, feather=3):
    m = Image.new('L', (S, S), 0)
    x0, y0 = P(cx - rx, cy - ry); x1, y1 = P(cx + rx, cy + ry)
    ImageDraw.Draw(m).ellipse([x0, y0, x1, y1], fill=255)
    return np.array(m.filter(ImageFilter.GaussianBlur(feather))).astype(np.float32) / 255

def layer_from(mask, rgb=None):
    src = B if rgb is None else rgb
    out = src.copy()
    out[:, :, 3] = src[:, :, 3] * mask
    return Image.fromarray(out.astype(np.uint8))

def save(name, img):
    bb = img.getchannel('A').getbbox()
    if bb:
        img.crop(bb).save(os.path.join(LAYERS, name + '.png'), optimize=True)
        return list(bb[:2])
    img.save(os.path.join(LAYERS, name + '.png'), optimize=True)
    return [0, 0]

layers = []  # (name, z, pivot原圖座標, param)
def add(name, img, z, pivot, param):
    offset = save(name, img)
    layers.append({'name': name, 'file': f'layers/{name}.png', 'z': z, 'offset': offset,
                   'pivot': [round(P(*pivot)[0]), round(P(*pivot)[1])], 'param': param})

# --- 身體系 ---
add('tail', layer_from(mask_poly([(290,330),(417,320),(417,512),(300,512)] )), 1, (320,430), 'ParamTail')
add('leg_back', layer_from(mask_poly([(0,330),(120,330),(120,512),(0,512)])), 2, (70,430), 'ParamBodyAngleZ')
add('body', layer_from(mask_poly([(10,205),(340,205),(360,512),(0,512)])), 3, (170,430), 'ParamBodyAngleZ')
# 肚子: 身體區亮色低飽和白毛
rgb, a = B[:, :, :3], B[:, :, 3]
mx, mn = rgb.max(2), rgb.min(2)
belly_m = ((mx > 205) & (mx - mn < 55) & (a > 200)).astype(np.float32)
yy = np.arange(S)[:, None]
belly_m[:int(P(0, 215)[1]), :] = 0
belly_m = ndimage.gaussian_filter(belly_m, 2)
add('belly', layer_from(np.clip(belly_m, 0, 1)), 4, (165,360), 'ParamBreath')
add('arm_l', layer_from(mask_poly([(60,320),(150,320),(150,512),(60,512)])), 5, (105,340), 'ParamArmL')
add('arm_r', layer_from(mask_poly([(160,320),(240,320),(240,512),(160,512)])), 5, (200,340), 'ParamArmR')
add('paw_l', layer_from(mask_poly([(55,460),(155,460),(155,512),(55,512)])), 6, (105,470), 'ParamArmL')
add('paw_r', layer_from(mask_poly([(155,460),(255,460),(255,512),(155,512)])), 6, (205,470), 'ParamArmR')

# --- 頭系 ---
add('ear_l', layer_from(mask_poly([(15,0),(130,0),(120,105),(25,90)])), 7, (70,85), 'ParamEarL')
add('ear_r', layer_from(mask_poly([(160,0),(255,0),(245,100),(175,90)])), 7, (205,85), 'ParamEarR')
# 頭: 眼/嘴下補毛色 (變形不露洞)
head_rgb = B.copy()
# 眼睛實測 (2026-12-13 人類體驗官指正): 眼心 (96,118)/(181,118), 杏仁形 rx23 ry20, 不是大圓盤
# 真焗米: 霧眼深藍灰整片霧瞳孔幾乎不見; 另一眼深色但內下側一小塊灰霧, 不是全清澈
for cx, cy, rx, ry in [(96,118,25,22), (181,118,25,22), (137,176,20,24)]:
    m = mask_ellipse(cx, cy, rx, ry, 5)
    top, bot = P(0, cy-ry)[1], P(0, cy+ry)[1]
    t = np.clip((np.arange(S)[:, None] - top) / max(bot - top, 1), 0, 1)
    for c, (c0, c1) in enumerate([(240,252),(186,226),(128,196)]):  # 上橘毛 -> 下奶油毛
        grad = c0 * (1 - t) + c1 * t
        head_rgb[:, :, c] = head_rgb[:, :, c] * (1 - m) + grad * m
# 頭層往下延伸頸毛裙邊 (2026-12-13 人類體驗官: 歪頭時頭像斷掉)
# 原橢圓底 y221 與身體頂 y205 只重疊 29px(canvas), 旋轉時臉頰掀起露背景=斷頭感
# 裙邊延伸到 y258 蓋住胸口, 底部羽化漸隱不露切線; 原圖 alpha 自然裁掉身體外側
head_mask = mask_ellipse(137, 135, 106, 86)
skirt = mask_poly([(48,175),(228,175),(212,258),(64,258)], feather=4)
fade_top, fade_bot = P(0, 232)[1], P(0, 258)[1]
fade = np.clip((fade_bot - np.arange(S)[:, None]) / max(fade_bot - fade_top, 1), 0, 1)
skirt = skirt * np.where(np.arange(S)[:, None] > fade_top, fade, 1.0)
head_mask = np.maximum(head_mask, skirt)
add('head', layer_from(head_mask, head_rgb), 8, (137,215), 'ParamAngleZ')

def eye_layer(cx, cy, kind):
    img = layer_from(mask_ellipse(cx, cy, 23, 20, 2))
    arr = np.array(img).astype(np.float32)
    yy, xx = np.mgrid[0:S, 0:S]
    ex, ey = P(cx, cy)
    if kind == 'cloudy':
        # 深藍灰整片霧: 往 (108,132,152) 混, 中央更霧, 壓掉玻璃高光
        d = np.clip(1 - np.sqrt(((xx-ex)/(24*scale))**2 + ((yy-ey)/(21*scale))**2), 0, 1)
        k = (0.45 + 0.35 * d)[:, :, None]
        arr[:, :, :3] = arr[:, :, :3] * (1 - k) + np.array([108, 132, 152], np.float32) * k
        rim = np.clip(1 - np.abs(d - 0.08) / 0.16, 0, 1)[:, :, None]  # 深色眼眶邊, 不做玻璃球
        arr[:, :, :3] = arr[:, :, :3] * (1 - 0.45 * rim) + np.array([70, 62, 58], np.float32) * (0.45 * rim)
    else:
        # 深色眼內下側小塊灰霧 (靠鼻側下方)
        hx, hy = P(cx + 9, cy + 7)
        d = np.clip(1 - np.sqrt(((xx-hx)/(11*scale))**2 + ((yy-hy)/(9*scale))**2), 0, 1)
        k = (0.72 * d * d)[:, :, None]
        arr[:, :, :3] = arr[:, :, :3] * (1 - k) + np.array([140, 150, 158], np.float32) * k
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

add('eye_dark', eye_layer(96, 118, 'dark'), 9, (96,118), 'ParamEyeLOpen')
add('eye_cloudy', eye_layer(181, 118, 'cloudy'), 9, (181,118), 'ParamEyeROpen')  # 霧眼獨立層, 不准修清
add('nose', layer_from(mask_ellipse(137, 146, 17, 10)), 10, (137,148), 'ParamAngleX')
add('mouth_open', layer_from(mask_ellipse(137, 176, 18, 22)), 10, (137,168), 'ParamMouthOpenY')

# 眼皮: 額頭毛色漸層橢圓 (runtime 沿 Y 縮放眨眼; 霧眼慢半拍由參數控制)
for name, cx, param in [('eyelid_l', 96, 'ParamEyeLOpen'), ('eyelid_r', 181, 'ParamEyeROpen')]:
    lid = np.zeros((S, S, 4), np.float32)
    m = mask_ellipse(cx, 116, 24, 21, 2)
    m[int(P(0, 124)[1]):, :] = 0  # 只留上半眼皮, 閉眼讀作弧線
    m = ndimage.gaussian_filter(m, 1.5)
    top, bot = P(0, 92)[1], P(0, 140)[1]
    t = np.clip((np.arange(S)[:, None] - top) / max(bot - top, 1), 0, 1)
    for c, (c0, c1) in enumerate([(238,250),(178,232),(112,205)]):  # 額頭橘 -> 奶油
        lid[:, :, c] = c0 * (1 - t) + c1 * t
    lid[:, :, 3] = 255 * m
    lid_img = Image.fromarray(lid.astype(np.uint8))
    dl = ImageDraw.Draw(lid_img)
    ex0, ey0 = P(cx-20, 102); ex1, ey1 = P(cx+20, 132)  # 睫毛線
    dl.arc([ex0, ey0, ex1, ey1], 15, 165, fill=(120, 75, 45, 255), width=max(3, int(3*scale)))
    lid = np.array(lid_img).astype(np.float32)
    lid[:, :, 3] = 255 * m
    add(name, Image.fromarray(lid.astype(np.uint8)), 11, (cx, 98), param)

# 閉嘴: 奶油底 + w 形嘴線
_arr = np.zeros((S, S, 4), np.float32)
_arr[:, :, 0], _arr[:, :, 1], _arr[:, :, 2] = 250, 242, 230
_arr[:, :, 3] = 255 * mask_ellipse(137, 178, 20, 15, 7)
mc = Image.fromarray(_arr.astype(np.uint8))
d = ImageDraw.Draw(mc)
pts = [P(122,172), P(131,180), P(137,174), P(144,180), P(153,172)]
d.line(pts, fill=(150, 90, 70, 255), width=max(3, int(3*scale)), joint='curve')
mc = mc.filter(ImageFilter.GaussianBlur(0.8))
add('mouth_closed', mc, 10, (137,168), 'ParamMouthForm')

# 鬍鬚: 白線
for name, sx, sgn in [('whisker_l', 95, -1), ('whisker_r', 180, 1)]:
    w = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(w)
    for i, dy in enumerate([-14, 0, 14]):
        d.line([P(sx, 152+dy//2), P(sx + sgn*115, 144+dy*2)], fill=(255,255,255,220),
               width=max(2, int(2*scale)))
    add(name, w.filter(ImageFilter.GaussianBlur(0.8)), 12, (sx,152), 'ParamAngleX')

manifest = {
    'model': 'jumi-live2d-v1', 'canvas': [S, S], 'base': 'assets/sprites/jumi2-shock.webp',
    'note': '霧眼 eye_cloudy 獨立層, 眨眼慢半拍幅度小; 歪頭 ParamAngleZ 招牌幅度大; 無衣服',
    'params': ['ParamAngleX','ParamAngleY','ParamAngleZ','ParamEyeLOpen','ParamEyeROpen',
               'ParamEyeBallX','ParamEyeBallY','ParamMouthOpenY','ParamMouthForm',
               'ParamBodyAngleX','ParamBodyAngleZ','ParamBreath','ParamArmL','ParamArmR',
               'ParamTail','ParamEarL','ParamEarR','ParamBrowAngry','ParamCheekPuff'],
    'layers': sorted(layers, key=lambda l: l['z']),
}
with open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8') as f:
    json.dump(manifest, f, ensure_ascii=False, indent=1)

# 合成預覽: 預設(睜眼張嘴) + 眨眼閉嘴版
def composite(hide, show_extra):
    out = Image.new('RGBA', (S, S), (38, 38, 48, 255))
    for l in manifest['layers']:
        if l['name'] in hide:
            continue
        if l['name'] in ('eyelid_l','eyelid_r','mouth_closed') and l['name'] not in show_extra:
            continue
        out.alpha_composite(Image.open(os.path.join(OUT, l['file'])), tuple(l['offset']))
    return out.convert('RGB')

composite(set(), set()).save(os.path.join(OUT, 'preview-open.jpg'), quality=90)
composite({'mouth_open'}, {'eyelid_l','eyelid_r','mouth_closed'}).save(
    os.path.join(OUT, 'preview-blink.jpg'), quality=90)

# 分層 contact sheet
names = [l['name'] for l in manifest['layers']]
cols, cell = 5, 240
rows = (len(names) + cols - 1) // cols
sheet = Image.new('RGB', (cols*cell, rows*(cell+20)), (35,35,45))
d = ImageDraw.Draw(sheet)
for i, n in enumerate(names):
    im = Image.open(os.path.join(LAYERS, n + '.png')); im.thumbnail((cell-8, cell-8))
    x, y = (i % cols)*cell, (i // cols)*(cell+20)
    sheet.paste(im, (x+4, y+4), im); d.text((x+6, y+cell), n, fill=(255,255,255))
sheet.save(os.path.join(OUT, 'layers-contact.jpg'), quality=88)
print(f"layers {len(names)}: {names}")
print(f"params {len(manifest['params'])} (Cubism FREE 上限 30), parts {len(names)} (上限 30)")
