#!/usr/bin/env python3
"""catalog.json — 遊戲唯一真相（Phase 1，2026-12-26 設計 §3/§5）。

為什麼存在：156 款遊戲在首頁卡片、count、sitemap、feeds、agents 各登記
一次，手工同步已漏登 5 款（adopt3d/heartbreak-cat/last-can-heist/
open-world/wrong-angle 不在首頁）。catalog.json 收斂 games/ 的登記；
首頁卡片生成是 Phase 2，本期不動首頁、不改任何 URL。

用法：
  python3 tools/catalog.py scan    # 掃描 games/ + 首頁卡片 + git 首加日，
                                   # 生成/更新 catalog.json（保留人工校正的
                                   # author/tags，見 merge 規則）
  python3 tools/catalog.py check   # 校驗 schema + 與磁碟/首頁/count/
                                   # sitemap/feeds/agents 的一致性；
                                   # 任一不一致 exit 1（CI 閘門）

欄位（每款必填，缺欄位 check 必報錯）：
  slug/title/author/kind/status/cover/created/tags/url/homepage_listed
  + author_source/created_source/title_source/cover_source（可溯源）
作者紀律：只認頁面明寫（meta author 或「作者：X」）；查無明寫一律
  author="unknown" + author_source="none-found:..."，不編造、不冒充。
  人工查證後可直接改 catalog.json 的 author/author_source，scan 會保留
  非 unknown 的 author 與非空 tags（其餘欄位以掃描現況刷新）。
範圍：只收 games/<slug>/。sitemap/feeds 另含 comics/ 與一般頁面，
  不在本期 catalog 內；check 對帳的是其中的 game 子集，comic/page
  子集仍由既有 ci_check 對帳。count.json 的 works 是首頁全部卡片數
  （含漫畫/互動），不是遊戲數，check 照此口徑對帳，不混算。
"""
import argparse
import datetime
import html
import json
import pathlib
import posixpath
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://jumi-games.pages.dev"
REQUIRED = ("slug", "title", "author", "author_source", "kind", "status",
            "cover", "cover_source", "created", "created_source", "tags",
            "url", "homepage_listed", "title_source")
KINDS = {"game"}
STATUSES = {"listed", "unlisted"}
SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.metas = {}
        self.title = ""
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            key = a.get("property") or a.get("name")
            if key and a.get("content"):
                self.metas.setdefault(key, a["content"])
        elif tag == "title":
            self._in_title = True

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data


def parse_page(path):
    parser = PageParser()
    parser.feed(path.read_text(encoding="utf-8", errors="replace"))
    return parser


def homepage_cards(root):
    """slug -> {added, tag, img} from index.html game cards."""
    text = (root / "index.html").read_text(encoding="utf-8", errors="replace")
    cards = {}
    for slug, attrs, body in re.findall(
            r'<a class="card" href="games/([a-z0-9-]+)/(?:\?[^"]*)?"([^>]*)>(.*?)</a>',
            text, re.S):
        added = re.search(r'data-added="(\d{4}-\d{2}-\d{2})', attrs)
        tag = re.search(r'class="tag">([^<]*)<', body)
        img = re.search(r'<img src="([^"]*)"', body)
        cards[slug] = {
            "added": added.group(1) if added else None,
            "tag": html.unescape(tag.group(1)).strip() if tag else None,
            "img": img.group(1) if img else None,
        }
    linked = set(re.findall(r"games/([a-z0-9-]+)/", text))
    return cards, linked


def git_first_added(root):
    """slug -> first-add date of games/<slug>/index.html (git history)."""
    try:
        out = subprocess.run(
            ["git", "-c", "core.hooksPath=/dev/null", "log", "--reverse",
             "--diff-filter=A", "--date=short", "--format=COMMIT %ad",
             "--name-only", "--", "games/*/index.html"],
            cwd=root, capture_output=True, text=True, timeout=120)
    except (OSError, subprocess.TimeoutExpired):
        return {}
    if out.returncode != 0:
        return {}
    dates, current = {}, None
    for line in out.stdout.splitlines():
        if line.startswith("COMMIT "):
            current = line[len("COMMIT "):].strip()
        else:
            m = re.fullmatch(r"games/([a-z0-9-]+)/index\.html", line.strip())
            if m and current and m.group(1) not in dates:
                dates[m.group(1)] = current
    return dates


def resolve_cover(slug, og_image):
    if og_image.startswith(BASE + "/"):
        return og_image[len(BASE) + 1:]
    if og_image.startswith(("http://", "https://", "//")):
        return og_image
    return posixpath.normpath(posixpath.join("games", slug, og_image))


def scan(root):
    games_dir = root / "games"
    slugs = sorted(p.name for p in games_dir.iterdir()
                   if p.is_dir() and (p / "index.html").is_file())
    cards, linked = homepage_cards(root)
    first_added = git_first_added(root)
    existing = {}
    catalog_path = root / "catalog.json"
    if catalog_path.is_file():
        try:
            for entry in json.loads(
                    catalog_path.read_text(encoding="utf-8")).get("games", []):
                existing[entry.get("slug")] = entry
        except (ValueError, AttributeError):
            existing = {}
    entries = []
    for slug in slugs:
        page = parse_page(games_dir / slug / "index.html")
        raw = (games_dir / slug / "index.html").read_text(
            encoding="utf-8", errors="replace")
        title = re.sub(r"\s+", " ", page.title).strip()
        title_source = f"games/{slug}/index.html <title>"
        if not title:
            title = (page.metas.get("og:title") or "").strip()
            title_source = f"games/{slug}/index.html og:title"
        author, author_source = "unknown", (
            f"none-found:games/{slug}/index.html 無 meta author/作者明寫")
        if page.metas.get("author"):
            author = page.metas["author"].strip()
            author_source = f"games/{slug}/index.html meta author"
        else:
            m = re.search(r"作者[：:]\s*([^\s<，。；;、]+)", raw)
            if m:
                author = m.group(1).strip()
                author_source = f"games/{slug}/index.html 作者明寫"
        cover = resolve_cover(slug, page.metas.get("og:image", ""))
        card = cards.get(slug, {})
        if card.get("added"):
            created, created_source = card["added"], "index.html card data-added"
        elif slug in first_added:
            created = first_added[slug]
            created_source = f"git first-add games/{slug}/index.html"
        else:
            created, created_source = "", "none-found"
        tags = [card["tag"]] if card.get("tag") else []
        entry = {
            "slug": slug,
            "title": title,
            "author": author,
            "author_source": author_source,
            "kind": "game",
            "status": "listed" if slug in linked else "unlisted",
            "cover": cover,
            "cover_source": f"games/{slug}/index.html og:image",
            "created": created,
            "created_source": created_source,
            "tags": tags,
            "url": f"/games/{slug}/",
            "homepage_listed": slug in linked,
            "title_source": title_source,
        }
        # Merge: 人工查證過的 author/tags 不被重掃洗掉。
        old = existing.get(slug, {})
        if old.get("author") and old["author"] != "unknown":
            entry["author"] = old["author"]
            entry["author_source"] = old.get("author_source", entry["author_source"])
        if old.get("tags"):
            entry["tags"] = old["tags"]
        entries.append(entry)
    return {
        "version": 1,
        "base_url": BASE,
        "scope": "games/<slug>/ only; comics/pages stay in sitemap/feeds "
                 "(see CATALOG.md)",
        "games": entries,
    }


def validate_schema(data):
    """Pure schema validation; returns list of error strings."""
    errors = []
    if not isinstance(data, dict):
        return ["catalog: top level must be an object"]
    if data.get("version") != 1:
        errors.append(f"catalog: version must be 1, got {data.get('version')!r}")
    games = data.get("games")
    if not isinstance(games, list) or not games:
        return errors + ["catalog: games must be a non-empty list"]
    seen = set()
    for i, entry in enumerate(games):
        where = f"games[{i}]"
        if not isinstance(entry, dict):
            errors.append(f"{where}: must be an object")
            continue
        slug = entry.get("slug")
        if isinstance(slug, str) and slug:
            where = f"games[{slug}]"
        for field in REQUIRED:
            if field not in entry:
                errors.append(f"{where}: missing required field {field!r}")
        if not isinstance(slug, str) or not SLUG_RE.match(slug or ""):
            errors.append(f"{where}: slug invalid: {slug!r}")
        elif slug in seen:
            errors.append(f"{where}: duplicate slug {slug!r}")
        else:
            seen.add(slug)
        for field in ("title", "author", "author_source", "cover",
                      "cover_source", "created_source", "title_source"):
            if field in entry and (not isinstance(entry[field], str)
                                   or not entry[field].strip()):
                errors.append(f"{where}: {field} must be a non-empty string")
        if entry.get("author") == "unknown" and not str(
                entry.get("author_source", "")).startswith("none-found"):
            errors.append(f"{where}: author=unknown requires author_source "
                          "starting with 'none-found' (不編造作者)")
        if "kind" in entry and entry["kind"] not in KINDS:
            errors.append(f"{where}: kind must be one of {sorted(KINDS)}, "
                          f"got {entry['kind']!r}")
        if "status" in entry and entry["status"] not in STATUSES:
            errors.append(f"{where}: status must be one of "
                          f"{sorted(STATUSES)}, got {entry['status']!r}")
        if isinstance(slug, str) and "url" in entry \
                and entry["url"] != f"/games/{slug}/":
            errors.append(f"{where}: url must be /games/{slug}/ "
                          f"(URL 合約不變), got {entry['url']!r}")
        if "homepage_listed" in entry \
                and not isinstance(entry["homepage_listed"], bool):
            errors.append(f"{where}: homepage_listed must be a boolean")
        if entry.get("status") in STATUSES \
                and isinstance(entry.get("homepage_listed"), bool) \
                and (entry["status"] == "listed") != entry["homepage_listed"]:
            errors.append(f"{where}: status/homepage_listed disagree")
        if "created" in entry:
            try:
                datetime.date.fromisoformat(entry["created"])
            except (TypeError, ValueError):
                errors.append(f"{where}: created must be an ISO date, "
                              f"got {entry['created']!r}")
        if "tags" in entry and (not isinstance(entry["tags"], list)
                                or not all(isinstance(t, str) and t.strip()
                                           for t in entry["tags"])):
            errors.append(f"{where}: tags must be a list of non-empty strings")
    slugs = [e.get("slug") for e in games if isinstance(e, dict)]
    if all(isinstance(s, str) for s in slugs) and slugs != sorted(slugs):
        errors.append("catalog: games must be sorted by slug")
    return errors


def check_consistency(data, root):
    """Cross-check catalog against disk/homepage/count/sitemap/feeds/agents."""
    errors = []
    entries = {e["slug"]: e for e in data["games"]}
    catalog_slugs = set(entries)
    disk_slugs = {p.name for p in (root / "games").iterdir()
                  if p.is_dir() and (p / "index.html").is_file()}
    if catalog_slugs != disk_slugs:
        errors.append(f"disk vs catalog: only-on-disk="
                      f"{sorted(disk_slugs - catalog_slugs)} "
                      f"only-in-catalog={sorted(catalog_slugs - disk_slugs)}")
    for slug, entry in entries.items():
        cover = entry["cover"]
        if not cover.startswith(("http://", "https://", "//")) \
                and not (root / cover).is_file():
            errors.append(f"games[{slug}]: cover file missing: {cover}")
    _, linked = homepage_cards(root)
    listed = {s for s, e in entries.items() if e["homepage_listed"]}
    if listed != (linked & catalog_slugs):
        errors.append(f"homepage listed mismatch: catalog-only="
                      f"{sorted(listed - linked)} homepage-only="
                      f"{sorted((linked & catalog_slugs) - listed)}")
    # sitemap game subset == catalog
    sitemap = (root / "sitemap.xml").read_text(encoding="utf-8")
    sitemap_games = set(re.findall(
        r"<loc>" + re.escape(BASE) + r"/games/([a-z0-9-]+)/</loc>", sitemap))
    if sitemap_games != catalog_slugs:
        errors.append(f"sitemap games vs catalog: sitemap-only="
                      f"{sorted(sitemap_games - catalog_slugs)} catalog-only="
                      f"{sorted(catalog_slugs - sitemap_games)}")
    # feed.json game items == catalog (url + title)
    feed = json.loads((root / "feed.json").read_text(encoding="utf-8"))
    feed_games = {}
    for item in feed.get("items", []):
        m = re.fullmatch(re.escape(BASE) + r"/games/([a-z0-9-]+)/",
                         item.get("url", ""))
        if m:
            feed_games[m.group(1)] = item.get("title", "")
    if set(feed_games) != catalog_slugs:
        errors.append(f"feed.json games vs catalog: feed-only="
                      f"{sorted(set(feed_games) - catalog_slugs)} catalog-only="
                      f"{sorted(catalog_slugs - set(feed_games))}")
    for slug in sorted(set(feed_games) & catalog_slugs):
        if feed_games[slug] != entries[slug]["title"]:
            errors.append(f"games[{slug}]: feed title {feed_games[slug]!r} "
                          f"!= catalog title {entries[slug]['title']!r}")
    # rss.xml game links == catalog
    rss = ET.parse(root / "rss.xml")
    rss_games = set()
    for link in rss.getroot().iter("link"):
        m = re.fullmatch(re.escape(BASE) + r"/games/([a-z0-9-]+)/",
                         (link.text or "").strip())
        if m:
            rss_games.add(m.group(1))
    if rss_games != catalog_slugs:
        errors.append(f"rss.xml games vs catalog: rss-only="
                      f"{sorted(rss_games - catalog_slugs)} catalog-only="
                      f"{sorted(catalog_slugs - rss_games)}")
    # count.json: works = 首頁全部卡片（非遊戲數），照既有口徑對帳
    count = json.loads((root / "count.json").read_text(encoding="utf-8"))
    zh_cards = (root / "index.html").read_text(
        encoding="utf-8", errors="replace").count('class="card')
    en_cards = (root / "en/index.html").read_text(
        encoding="utf-8", errors="replace").count('class="card')
    if count.get("works") != zh_cards:
        errors.append(f"count.json works={count.get('works')} != homepage "
                      f"cards={zh_cards} (run tools/sync_discovery.py)")
    if count.get("en_cards") != en_cards:
        errors.append(f"count.json en_cards={count.get('en_cards')} != en "
                      f"cards={en_cards} (run tools/sync_discovery.py)")
    # agents.json must point at the catalog
    agents = json.loads((root / "agents.json").read_text(encoding="utf-8"))
    catalog_url = agents.get("discovery", {}).get("catalog")
    if catalog_url != f"{BASE}/catalog.json":
        errors.append(f"agents.json discovery.catalog must be "
                      f"{BASE}/catalog.json, got {catalog_url!r}")
    return errors


def summary(data):
    games = data["games"]
    unlisted = sorted(e["slug"] for e in games if not e["homepage_listed"])
    unknown = sorted(e["slug"] for e in games if e["author"] == "unknown")
    return (f"catalog: {len(games)} games, "
            f"{len(games) - len(unlisted)} homepage-listed, "
            f"unlisted={unlisted}, author-unknown={len(unknown)}")


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("command", choices=("scan", "check"))
    ap.add_argument("--root", type=pathlib.Path, default=ROOT)
    ap.add_argument("--catalog", type=pathlib.Path, default=None,
                    help="catalog path (default <root>/catalog.json)")
    args = ap.parse_args(argv)
    root = args.root
    catalog_path = args.catalog or (root / "catalog.json")
    if args.command == "scan":
        data = scan(root)
        errors = validate_schema(data)
        if errors:
            print("catalog scan produced invalid catalog:", file=sys.stderr)
            for e in errors:
                print(f"  ERROR {e}", file=sys.stderr)
            return 1
        catalog_path.write_text(
            json.dumps(data, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8")
        print(f"wrote {catalog_path}")
        print(summary(data))
        return 0
    try:
        data = json.loads(catalog_path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        print(f"catalog check: cannot read {catalog_path}: {exc}",
              file=sys.stderr)
        return 1
    errors = validate_schema(data)
    if not errors:
        errors = check_consistency(data, root)
    if errors:
        print(f"catalog check FAILED ({len(errors)} errors):", file=sys.stderr)
        for e in errors:
            print(f"  ERROR {e}", file=sys.stderr)
        return 1
    print(summary(data))
    print("catalog check OK: schema + disk/homepage/count/sitemap/feed/rss/"
          "agents 一致")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
