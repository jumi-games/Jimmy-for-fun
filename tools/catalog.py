#!/usr/bin/env python3
"""catalog.json — 遊戲唯一真相（Phase 1+2，2026-12-26 設計 §3/§5）。

為什麼存在：156 款遊戲在首頁卡片、count、sitemap、feeds、agents 各登記
一次，手工同步已漏登 5 款（adopt3d/heartbreak-cat/last-can-heist/
open-world/wrong-angle 不在首頁）。catalog.json 收斂 games/ 的登記；Phase 2 起首頁卡片也由它生成
（tools/gen_homepage.py），不改任何 URL。

用法：
  python3 tools/catalog.py scan    # 掃描 games/ + 首頁卡片 + git 首加日，
                                   # 生成/更新 catalog.json（保留人工校正的
                                   # author/tags，見 merge 規則）
  python3 tools/catalog.py check   # 校驗 schema + 與磁碟/首頁/count/
                                   # sitemap/feeds/agents 的一致性；
                                   # 任一不一致 exit 1（CI 閘門）

欄位（每款必填，缺欄位 check 必報錯）：
  slug/title/author/author_confidence/kind/status/cover/created/tags/
  url/homepage_listed + author_source/created_source/title_source/
  cover_source（可溯源）+ card（listed 款的首頁卡片，null=未上首頁）
  頂層另有 works（非 games/ 卡片）與 home_order（首頁 DOM 順序）。
作者紀律：只認可溯證據（頁面明寫 page:、派工/投稿紀錄 dispatch:/
  submission:）；查無證據一律 author="unknown" +
  author_confidence="unknown" + author_source="none-found:..."，
  不編造、不冒充、不拿 committer/publisher/registry owner 當證據。
  推定不進 author。人工查證後改 author/author_source/
  author_confidence，scan 會保留；card/works/home_order/tags 與
  held/listed-external 狀態 scan 也不覆寫（真相在 catalog，
  首頁是生成物，scan 不反讀生成區證明自己）。
範圍：games 收 games/<slug>/；works 收首頁非 games/ 卡片。
  sitemap/feeds 另含 comics/ 與一般頁面，check 對帳 game 子集。
  count.json 的 works 是首頁全部卡片數（含漫畫/互動），不是遊戲數。
status：listed（有卡）/ unlisted（未上首頁）/ listed-external
  （首頁卡連外部站，本地版不重複上卡）/ held（刻意不上卡，附理由）。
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

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import gen_homepage  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://jumi-games.pages.dev"
REQUIRED = ("slug", "title", "author", "author_source",
            "author_confidence", "kind", "status",
            "cover", "cover_source", "created", "created_source", "tags",
            "url", "homepage_listed", "title_source", "card")
KINDS = {"game"}
STATUSES = {"listed", "unlisted", "listed-external", "held"}
AUTHOR_CONFIDENCE = {"confirmed", "unknown"}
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
    """slug -> {added, tag, img} from the GENERATED card region only.

    Phase 2: listed means a card in the generated region, not any
    games/<slug>/ mention in JS/featured hooks.
    """
    text = (root / "index.html").read_text(encoding="utf-8", errors="replace")
    try:
        _before, region, _after = gen_homepage.split_generated(text)
    except ValueError:
        region = text
    cards = {}
    for slug, attrs, body in re.findall(
            r'<a class="card" href="games/([a-z0-9-]+)/(?:\?[^"]*)?"([^>]*)>(.*?)</a>',
            region, re.S):
        added = re.search(r'data-added="(\d{4}-\d{2}-\d{2})', attrs)
        tag = re.search(r'class="tag">([^<]*)<', body)
        img = re.search(r'<img src="([^"]*)"', body)
        cards[slug] = {
            "added": added.group(1) if added else None,
            "tag": html.unescape(tag.group(1)).strip() if tag else None,
            "img": img.group(1) if img else None,
        }
    return cards, set(cards)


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
    """Refresh page-derived fields; catalog-owned fields are preserved.

    Preserved (truth lives in catalog, homepage is generated):
    confirmed author trio, tags, card, created, held/listed-external
    status + status_reason/homepage_url, top-level works/home_order.
    New games on disk enter as unlisted with card=null.
    """
    games_dir = root / "games"
    slugs = sorted(p.name for p in games_dir.iterdir()
                   if p.is_dir() and (p / "index.html").is_file())
    first_added = git_first_added(root)
    existing, existing_top = {}, {}
    catalog_path = root / "catalog.json"
    if catalog_path.is_file():
        try:
            existing_top = json.loads(
                catalog_path.read_text(encoding="utf-8"))
            for entry in existing_top.get("games", []):
                existing[entry.get("slug")] = entry
        except (ValueError, AttributeError):
            existing, existing_top = {}, {}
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
        author, confidence, author_source = "unknown", "unknown", (
            f"none-found:games/{slug}/index.html 無 meta author/作者明寫")
        if page.metas.get("author"):
            author = page.metas["author"].strip()
            confidence = "confirmed"
            author_source = f"page:games/{slug}/index.html meta author"
        else:
            m = re.search(r"作者[：:]\s*([^\s<，。；;、]+)", raw)
            if m:
                author = m.group(1).strip()
                confidence = "confirmed"
                author_source = f"page:games/{slug}/index.html 作者明寫"
        cover = resolve_cover(slug, page.metas.get("og:image", ""))
        old = existing.get(slug, {})
        card = old.get("card")
        if old.get("created"):
            created = old["created"]
            created_source = old.get("created_source", "catalog")
        elif card and card.get("added"):
            created = card["added"][:10]
            created_source = "catalog card added"
        elif slug in first_added:
            created = first_added[slug]
            created_source = f"git first-add games/{slug}/index.html"
        else:
            created, created_source = "", "none-found"
        if card:
            status = "listed"
        elif old.get("status") in ("held", "listed-external"):
            status = old["status"]
        else:
            status = "unlisted"
        entry = {
            "slug": slug,
            "title": title,
            "author": author,
            "author_source": author_source,
            "author_confidence": confidence,
            "kind": "game",
            "status": status,
            "cover": cover,
            "cover_source": f"games/{slug}/index.html og:image",
            "created": created,
            "created_source": created_source,
            "tags": old.get("tags") or ([card["tag"]] if card else []),
            "url": f"/games/{slug}/",
            "homepage_listed": bool(card),
            "title_source": title_source,
            "card": card,
        }
        # 人工查證 author（dispatch/submission 證據不在頁面）不被洗掉。
        if old.get("author") and old["author"] != "unknown":
            entry["author"] = old["author"]
            old_source = old.get("author_source", "")
            # 舊格式來源（無 page:/dispatch: 前綴）正規化：頁面明寫
            # 同名時用新 page: 來源，否則標 dispatch 待人工核對。
            if old_source.startswith(("page:", "dispatch:", "submission:")):
                entry["author_source"] = old_source
            elif author == old["author"] and confidence == "confirmed":
                pass  # keep fresh page: source
            else:
                entry["author_source"] = f"dispatch:{old_source}"
            entry["author_confidence"] = old.get(
                "author_confidence", "confirmed")
        for extra in ("status_reason", "homepage_url"):
            if old.get(extra):
                entry[extra] = old[extra]
        entries.append(entry)
    return {
        "version": 2,
        "base_url": BASE,
        "scope": "games/<slug>/ in games[]; homepage non-game cards in "
                 "works[]; homepage DOM order in home_order (see CATALOG.md)",
        "games": entries,
        "works": existing_top.get("works", []),
        "home_order": existing_top.get("home_order", []),
    }


def validate_schema(data):
    """Pure schema validation; returns list of error strings."""
    errors = []
    if not isinstance(data, dict):
        return ["catalog: top level must be an object"]
    if data.get("version") != 2:
        errors.append(f"catalog: version must be 2, got {data.get('version')!r}")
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
        conf = entry.get("author_confidence")
        if "author_confidence" in entry and conf not in AUTHOR_CONFIDENCE:
            errors.append(f"{where}: author_confidence must be one of "
                          f"{sorted(AUTHOR_CONFIDENCE)}, got {conf!r}")
        if entry.get("author") == "unknown" and conf != "unknown":
            errors.append(f"{where}: author=unknown requires "
                          "author_confidence=unknown")
        if entry.get("author") not in (None, "unknown") and conf != "confirmed":
            errors.append(f"{where}: named author requires "
                          "author_confidence=confirmed (推定不進 author)")
        if conf == "confirmed" and not str(
                entry.get("author_source", "")).startswith(
                ("page:", "dispatch:", "submission:")):
            errors.append(f"{where}: confirmed author_source must start "
                          "with page:/dispatch:/submission: (可溯證據)")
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
        if "card" in entry:
            has_card = isinstance(entry["card"], dict)
            if entry["card"] is not None and not has_card:
                errors.append(f"{where}: card must be object or null")
            if entry.get("status") == "listed" and not has_card:
                errors.append(f"{where}: status=listed requires card")
            if entry.get("status") in ("unlisted", "held",
                                       "listed-external") and has_card:
                errors.append(f"{where}: status={entry['status']} must "
                              "have card=null (不重複上卡)")
            if has_card and entry.get("tags") != [entry["card"].get("tag")]:
                errors.append(f"{where}: tags must equal [card.tag]")
        if entry.get("status") == "held" and not str(
                entry.get("status_reason", "")).strip():
            errors.append(f"{where}: status=held requires status_reason")
        if entry.get("status") == "listed-external" and not str(
                entry.get("homepage_url", "")).startswith("http"):
            errors.append(f"{where}: status=listed-external requires "
                          "homepage_url")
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
    if not isinstance(data.get("works"), list):
        errors.append("catalog: works must be a list")
    errors += gen_homepage.validate_cards(data)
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
    # generated homepage region must be byte-identical to catalog
    errors += gen_homepage.check(root, data)
    # card images must exist locally (external card hrefs may still
    # use local covers; remote img URLs are not fetched in CI)
    for ref, card in gen_homepage.card_map(data).items():
        img = card["img"]
        if not img.startswith(("http://", "https://", "//")) \
                and not (root / img).is_file():
            errors.append(f"{ref}: card img missing: {img}")
    # confirmed page: authors must really be written on the page
    for slug, entry in entries.items():
        if entry.get("author_confidence") == "confirmed" and str(
                entry.get("author_source", "")).startswith("page:"):
            raw = (root / "games" / slug / "index.html").read_text(
                encoding="utf-8", errors="replace")
            page = parse_page(root / "games" / slug / "index.html")
            if not (f"作者：{entry['author']}" in raw
                    or f"作者:{entry['author']}" in raw
                    or page.metas.get("author") == entry["author"]):
                errors.append(f"games[{slug}]: author_source claims page "
                              f"credit for {entry['author']!r} but page "
                              "does not contain it")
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
    if zh_cards != len(data.get("home_order", [])):
        errors.append(f"homepage cards={zh_cards} != home_order="
                      f"{len(data.get('home_order', []))}")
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
    llms = (root / "llms.txt").read_text(encoding="utf-8", errors="replace")
    if f"{BASE}/catalog.json" not in llms:
        errors.append("llms.txt must point at catalog.json (遊戲清單真相)")
    return errors


def summary(data):
    games = data["games"]
    by_status = {}
    for e in games:
        by_status.setdefault(e["status"], []).append(e["slug"])
    unknown = [e["slug"] for e in games if e["author"] == "unknown"]
    confirmed = [e["slug"] for e in games
                 if e.get("author_confidence") == "confirmed"]
    return (f"catalog: {len(games)} games, "
            f"listed={len(by_status.get('listed', []))}, "
            f"unlisted={sorted(by_status.get('unlisted', [])) if len(by_status.get('unlisted', [])) <= 10 else len(by_status.get('unlisted', []))}, "
            f"listed-external={sorted(by_status.get('listed-external', []))}, "
            f"held={sorted(by_status.get('held', []))}, "
            f"works={len(data.get('works', []))}, "
            f"home_order={len(data.get('home_order', []))}, "
            f"author-confirmed={len(confirmed)}, "
            f"author-unknown={len(unknown)}")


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
    print("catalog check OK: schema + generated-homepage/disk/count/"
          "sitemap/feed/rss/agents/llms 一致")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
