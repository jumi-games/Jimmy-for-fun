#!/usr/bin/env python3
"""Validate transparent/layered assets exported from Nano Banana / Flow.
Checks real alpha (not checkerboard baked in), coverage, bbox, and
recomposite fidelity. Usage: validate_layers.py layer1.png [layer2.png ...] [--against original.png]
"""
import argparse, json, sys
from PIL import Image
import numpy as np

def stats(path):
    im = Image.open(path)
    rgba = im.convert("RGBA"); a = np.asarray(rgba)[:,:,3]
    total = a.size
    return {
        "file": path, "size": list(im.size), "mode": im.mode,
        "has_alpha_channel": "A" in im.mode or im.mode == "P",
        "transparent_pct": round(float((a==0).mean()*100),2),
        "semi_pct": round(float(((a>0)&(a<255)).mean()*100),2),
        "opaque_pct": round(float((a==255).mean()*100),2),
        "bbox": rgba.getbbox(),
        "real_transparency": bool((a==0).mean() > 0.01),
    }

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("layers", nargs="+"); ap.add_argument("--against")
    args = ap.parse_args()
    rows = [stats(p) for p in args.layers]
    sizes = {tuple(r["size"]) for r in rows}
    out = {"layers": rows, "same_canvas": len(sizes)==1}
    if args.against:
        base = Image.new("RGBA", Image.open(args.layers[0]).size, (0,0,0,0))
        for p in args.layers: base.alpha_composite(Image.open(p).convert("RGBA"))
        orig = Image.open(args.against).convert("RGBA").resize(base.size)
        diff = np.abs(np.asarray(base).astype(int)-np.asarray(orig).astype(int))
        out["recomposite_mae"] = round(float(diff.mean()),3)
        out["recomposite_max"] = int(diff.max())
    print(json.dumps(out, ensure_ascii=False, indent=2))
    ok = out["same_canvas"] and all(r["has_alpha_channel"] for r in rows)
    sys.exit(0 if ok else 2)
if __name__ == "__main__": main()
