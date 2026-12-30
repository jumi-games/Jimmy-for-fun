#!/usr/bin/env python3
"""封面 480w 縮圖（2026-12-31 PSI 修復）：首頁卡片手機顯示約 173 CSS px、
精選約 358 CSS px，原圖 800w 全載浪費（PSI image-delivery 估省 518KiB）。
產 assets/covers/480/<name>.webp，gen_homepage.py 有縮圖才掛 srcset，
沒縮圖的新封面自動退回原圖，不會 404。新封面入庫後跑一次本腳本。

  python3 tools/make_cover_thumbs.py          # 只補缺的
  python3 tools/make_cover_thumbs.py --force  # 全部重產
"""
import pathlib
import sys

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "covers"
DST = SRC / "480"
WIDTH = 480


def main():
    force = "--force" in sys.argv
    DST.mkdir(exist_ok=True)
    made = skipped = 0
    total_src = total_dst = 0
    for src in sorted(SRC.glob("*.webp")):
        dst = DST / src.name
        total_src += src.stat().st_size
        if dst.exists() and not force:
            skipped += 1
            total_dst += dst.stat().st_size
            continue
        with Image.open(src) as im:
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
