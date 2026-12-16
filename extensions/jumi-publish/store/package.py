#!/usr/bin/env python3
"""Build Edge + Firefox store packages and listing assets for jumi-publish.

Outputs (store/dist/):
  jumi-publish-edge-0.1.0.zip     manifest without browser_specific_settings
  jumi-publish-firefox-0.1.0.zip  manifest with gecko id + data_collection_permissions
  logo-300.png                    Edge store logo (300x300, upscaled from icon-128)
  screenshot-1280x800.png         store screenshot composed from real popup screenshot
"""
import hashlib
import json
import zipfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
DIST = Path(__file__).resolve().parent / "dist"
FILES = ["popup.html", "popup.css", "popup.js",
         "icons/icon-16.png", "icons/icon-48.png", "icons/icon-128.png"]


def build_zip(name, manifest):
    DIST.mkdir(parents=True, exist_ok=True)
    path = DIST / name
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2))
        for f in FILES:
            z.write(ROOT / f, f)
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    print(f"{name}  {path.stat().st_size} bytes  sha256={digest}")
    with zipfile.ZipFile(path) as z:
        print("  entries:", ", ".join(z.namelist()))
    return path


def font(size):
    for p in ["/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc",
              "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def assets():
    DIST.mkdir(parents=True, exist_ok=True)
    icon = Image.open(ROOT / "icons/icon-128.png").convert("RGBA")
    icon.resize((300, 300), Image.LANCZOS).save(DIST / "logo-300.png")

    shot = Image.open(ROOT / "screenshot-popup.png").convert("RGBA")  # 400x760 real popup
    shot = shot.crop((0, 200, 400, 760))  # drop author-key field from store asset
    canvas = Image.new("RGBA", (1280, 800), (255, 248, 235, 255))
    d = ImageDraw.Draw(canvas)
    d.rounded_rectangle([880, 30, 1240, 770], radius=24, fill=(255, 255, 255, 255),
                        outline=(230, 200, 160, 255), width=3)
    canvas.alpha_composite(shot.resize((340, 476), Image.LANCZOS), (890, 150))
    canvas.alpha_composite(icon.resize((180, 180), Image.LANCZOS), (90, 90))
    d.text((90, 310), "焗米一鍵上架", font=font(72), fill=(60, 40, 20, 255))
    d.text((90, 410), "AI 做的 HTML 遊戲，點一下就上架", font=font(40), fill=(120, 80, 40, 255))
    lines = ["1. 在 AI 對話頁生成遊戲", "2. 點 extension 圖示自動抓碼",
             "3. 勾版權，一鍵投稿待審", "4. 拿認領碼查狀態、認領作者頁"]
    for i, line in enumerate(lines):
        d.text((90, 500 + i * 62), line, font=font(36), fill=(80, 60, 40, 255))
    canvas.convert("RGB").save(DIST / "screenshot-1280x800.png")
    print("logo-300.png 300x300, screenshot-1280x800.png 1280x800")


if __name__ == "__main__":
    manifest = json.loads((ROOT / "manifest.json").read_text())
    edge = {k: v for k, v in manifest.items() if k != "browser_specific_settings"}
    build_zip(f"jumi-publish-edge-{manifest['version']}.zip", edge)
    build_zip(f"jumi-publish-firefox-{manifest['version']}.zip", manifest)
    assets()
