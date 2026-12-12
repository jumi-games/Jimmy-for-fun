#!/usr/bin/env python3
"""SEO P2: per-game JSON-LD (VideoGame) + hreflang, idempotent.

Scope: games/*/index.html + daily-can + daily-challenge (54 pages).
hreflang: only zh-Hant + x-default pointing at the page itself.
There are no per-game English pages yet, so an hreflang="en" alternate
would be a lie (hreflang must be the same page in another language,
reciprocally linked). Add "en" here only when en/games/<slug>/ exists.
Also backfills missing canonical/og/twitter and dedupes og:* tags
(keep first occurrence, the authored one).

Usage: python3 tools/seo_per_game.py [--check]
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://jumi-games.pages.dev"
EXTRA = ["daily-can", "daily-challenge"]
BLOCK = re.compile(r"<!-- seo-p2:start -->.*?<!-- seo-p2:end -->\n?", re.S)


def pages():
    out = [f"games/{d.name}" for d in sorted((ROOT / "games").iterdir())
           if (d / "index.html").exists()]
    return out + [e for e in EXTRA if (ROOT / e / "index.html").exists()]


def first(pattern, s, default=""):
    m = re.search(pattern, s, re.I | re.S)
    return html.unescape(m.group(1)).strip() if m else default


def clean_name(raw):
    name = re.split(r"[｜|]", raw)[0].strip()
    name = re.sub(r"^[^\w\u4e00-\u9fff]+", "", name).strip()
    return name or raw.strip()


def dedupe_og(s):
    seen = set()

    def repl(m):
        prop = m.group(1).lower()
        if prop in seen:
            return ""
        seen.add(prop)
        return m.group(0)

    return re.sub(r'<meta\s+property="(og:[^"]+)"[^>]*>', repl, s, flags=re.I)


def build(rel, s):
    slug = rel.split("/")[-1]
    url = f"{BASE}/{rel}/"
    s = BLOCK.sub("", s)
    s = dedupe_og(s)
    title = first(r"<title>(.*?)</title>", s)
    desc = first(r'<meta\s+name="description"\s+content="([^"]*)"', s)
    og_title = first(r'<meta\s+property="og:title"\s+content="([^"]*)"', s)
    name = clean_name(og_title or title)
    image = first(r'<meta\s+property="og:image"\s+content="([^"]*)"', s) \
        or f"{BASE}/assets/covers/{slug}.webp"
    tags = []
    if 'rel="canonical"' not in s:
        tags.append(f'<link rel="canonical" href="{url}">')
    tags.append(f'<link rel="alternate" hreflang="zh-Hant" href="{url}">')
    tags.append(f'<link rel="alternate" hreflang="x-default" href="{url}">')
    if 'property="og:title"' not in s:
        tags.append(f'<meta property="og:title" content="{html.escape(name, quote=True)}">')
    if 'property="og:description"' not in s:
        tags.append(f'<meta property="og:description" content="{html.escape(desc, quote=True)}">')
    if 'property="og:type"' not in s:
        tags.append('<meta property="og:type" content="website">')
    if 'property="og:url"' not in s:
        tags.append(f'<meta property="og:url" content="{url}">')
    if 'property="og:image"' not in s:
        tags.append(f'<meta property="og:image" content="{image}">')
    if 'name="twitter:card"' not in s:
        tags.append('<meta name="twitter:card" content="summary_large_image">')
    ld = {
        "@context": "https://schema.org",
        "@type": "VideoGame",
        "@id": f"{url}#game",
        "name": name,
        "description": desc,
        "url": url,
        "image": image,
        "inLanguage": "zh-Hant",
        "gamePlatform": "Web browser",
        "playMode": "SinglePlayer",
        "applicationCategory": "Game",
        "operatingSystem": "Any",
        "isAccessibleForFree": True,
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "TWD"},
        "publisher": {"@type": "Organization", "name": "焗米遊戲公司",
                      "url": f"{BASE}/"},
    }
    tags.append('<script type="application/ld+json">'
                + json.dumps(ld, ensure_ascii=False, separators=(",", ":"))
                + "</script>")
    block = "<!-- seo-p2:start -->\n" + "\n".join(tags) + "\n<!-- seo-p2:end -->\n"
    if "</head>" not in s.lower():
        raise ValueError(f"{rel}: no </head>")
    return re.sub(r"</head>", block + "</head>", s, count=1, flags=re.I)


def check(rel, s):
    url = f"{BASE}/{rel}/"
    errs = []
    if f'<link rel="canonical" href="{url}">' not in s:
        errs.append("canonical")
    for lang in ("zh-Hant", "x-default"):
        if f'hreflang="{lang}" href="{url}"' not in s:
            errs.append(f"hreflang:{lang}")
    if 'hreflang="en"' in s:
        errs.append("hreflang:en-without-en-page")
    lds = re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
    if len(lds) != 1:
        errs.append(f"ld+json x{len(lds)}")
    else:
        try:
            d = json.loads(lds[0])
            if d.get("@type") != "VideoGame" or d.get("url") != url \
                    or not d.get("name") or not d.get("description"):
                errs.append("ld+json fields")
        except json.JSONDecodeError:
            errs.append("ld+json parse")
    for prop in ("og:title", "og:description", "og:url", "og:image"):
        n = len(re.findall(rf'property="{prop}"', s))
        if n != 1:
            errs.append(f"{prop} x{n}")
    if 'name="twitter:card"' not in s:
        errs.append("twitter:card")
    return errs


def main():
    check_only = "--check" in sys.argv
    changed, bad = 0, {}
    for rel in pages():
        p = ROOT / rel / "index.html"
        s = p.read_text(encoding="utf-8")
        if not check_only:
            new = build(rel, s)
            if new != s:
                p.write_text(new, encoding="utf-8")
                changed += 1
                s = new
        errs = check(rel, s)
        if errs:
            bad[rel] = errs
    print(f"pages={len(pages())} changed={changed} bad={len(bad)}")
    for rel, errs in bad.items():
        print(f"  {rel}: {', '.join(errs)}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
