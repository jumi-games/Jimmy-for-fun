#!/usr/bin/env python3
"""封面 480w 縮圖（2026-12-31 PSI 修復）：首頁卡片手機顯示約 173 CSS px、
精選約 358 CSS px，原圖 800w 全載浪費（PSI image-delivery 估省 518KiB）。
產 <原圖目錄>/480/<name>.webp，gen_homepage.py 有縮圖才掛 srcset，
沒縮圖的新封面自動退回原圖，不會 404。新封面入庫後跑一次本腳本。
涵蓋 assets/covers/*.webp 與 catalog 卡片引用的其他本機圖
（如 assets/og-jumi.jpg 178KB 塞小卡片）。

  python3 tools/make_cover_thumbs.py          # 只補缺的
  python3 tools/make_cover_thumbs.py --force  # 全部重產
"""
import json
import pathlib
import sys

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
WIDTH = 480


def sources():
    srcs = sorted((ROOT / "assets" / "covers").glob("*.webp"))
    data = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
    cards = [e["card"] for e in data.get("games", []) if e.get("card")]
    cards += [w["card"] for w in data.get("works", [])]
    for card in cards:
        p = ROOT / card["img"]
        if p.is_file() and p not in srcs:
            srcs.append(p)
    return srcs


def thumb_path(src):
    return src.parent / "480" / (src.stem + ".webp")


def main():
    force = "--force" in sys.argv
    made = skipped = 0
    total_src = total_dst = 0
    for src in sources():
        dst = thumb_path(src)
        dst.parent.mkdir(exist_ok=True)
        total_src += src.stat().st_size
        if dst.exists() and not force:
            skipped += 1
            total_dst += dst.stat().st_size
            continue
        with Image.open(src) as im:
            if im.mode in ("RGBA", "LA", "P"):
                im = im.convert("RGBA")
            else:
                im = im.convert("RGB")
            if im.width > WIDTH:
                im = im.resize((WIDTH, round(im.height * WIDTH / im.width)),
                               Image.LANCZOS)
            im.save(dst, "WEBP", quality=72, method=6)
        made += 1
        total_dst += dst.stat().st_size
    print(f"thumbs made={made} skipped={skipped} "
          f"src_total={total_src} dst_total={total_dst}")


if __name__ == "__main__":
    main()
