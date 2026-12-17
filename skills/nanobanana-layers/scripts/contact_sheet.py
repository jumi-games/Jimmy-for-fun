#!/usr/bin/env python3
"""Contact sheet for layered assets: each layer on checkerboard and on
dark, plus the recomposite. Usage:
  contact_sheet.py layer1.png [layer2.png ...] [-o contact.jpg] [--cell 320]
Eyeball edges, thin parts, and anything the model 'helpfully' fixed.
"""
import argparse
from PIL import Image, ImageDraw

def checker(size, step=16):
    im = Image.new("RGB", size, (255, 255, 255))
    d = ImageDraw.Draw(im)
    for y in range(0, size[1], step):
        for x in range(0, size[0], step):
            if (x // step + y // step) % 2:
                d.rectangle([x, y, x + step - 1, y + step - 1], fill=(190, 190, 190))
    return im

def fit(im, cell):
    im = im.copy(); im.thumbnail((cell, cell))
    return im

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("layers", nargs="+")
    ap.add_argument("-o", "--out", default="contact.jpg")
    ap.add_argument("--cell", type=int, default=320)
    args = ap.parse_args()
    cell = args.cell
    layers = [Image.open(p).convert("RGBA") for p in args.layers]
    recomposite = Image.new("RGBA", layers[0].size, (0, 0, 0, 0))
    for layer in layers:
        recomposite.alpha_composite(layer)
    rows = layers + [recomposite]
    sheet = Image.new("RGB", (cell * 2, cell * len(rows)), (40, 40, 40))
    for i, layer in enumerate(rows):
        thumb = fit(layer, cell)
        for col, bg in enumerate([checker((cell, cell)), Image.new("RGB", (cell, cell), (25, 25, 35))]):
            bg.paste(thumb, ((cell - thumb.width) // 2, (cell - thumb.height) // 2), thumb)
            sheet.paste(bg, (col * cell, i * cell))
    sheet.save(args.out, quality=88)
    print(f"wrote {args.out} ({sheet.width}x{sheet.height}, {len(rows)} rows: layers + recomposite)")

if __name__ == "__main__":
    main()
