#!/usr/bin/env python3
"""新遊戲上線一鍵同步：count + sitemap + feeds（2026-12-24 根因治法）。

為什麼存在：2026-12-24 一天內 CI 因漏同步 count/sitemap/feeds 紅了兩次。
舊流程三個坑：
1. README 步驟只寫 sync_count + gen_sitemap，漏了 gen_feeds。
2. gen_sitemap.py 用檔案 mtime 當 lastmod，整份重生會把所有日期洗成今天，
   且掃磁碟會把未追蹤的半成品目錄（如 games/fake-cat-party/）掃進 sitemap，
   所以大家不敢跑、乾脆跳過。
3. pre-push hook 在本環境被停用（core.hooksPath=/dev/null），擋不住漏同步的 push。

這支腳本：
- sitemap 增量更新：頁面清單以 `git ls-files`（已追蹤）為準，未追蹤半成品不入；
  既有條目保留原 lastmod，新增條目用今天，消失的頁面移除。不洗日期。
- 然後依序跑 sync_count.py 與 gen_feeds.py。
用法（加完新遊戲、首頁卡片後，push 前）：
  python3 tools/sync_discovery.py
  git add catalog.json count.json sitemap.xml feed.json feed.xml rss.xml atom.xml agents.json
"""
import datetime
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://jumi-games.pages.dev"
SKIP_PREFIX = ("en/", "functions/", "jumi3d-demo/", "sprite-demo/")


def tracked_pages() -> list[str]:
    out = subprocess.run(
        ["git", "ls-files"], cwd=ROOT, capture_output=True, text=True, check=True
    ).stdout.splitlines()
    pages = []
    for p in out:
        if not p.endswith("index.html"):
            continue
        if p in ("index.html", "en/index.html"):
            pages.append(p)
        elif p.startswith(("games/", "comics/")) and p.count("/") == 2:
            pages.append(p)
        elif p.count("/") == 1 and not p.startswith(SKIP_PREFIX):
            pages.append(p)
    # index/en, games, comics, other pages — same order gen_sitemap.py produced,
    # so an already-synced sitemap diffs to zero
    head = [p for p in ("index.html", "en/index.html") if p in pages]
    games = sorted(p for p in pages if p.startswith("games/"))
    comics = sorted(p for p in pages if p.startswith("comics/"))
    other = sorted(p for p in pages if p not in head + games + comics)
    return head + games + comics + other


def sync_sitemap() -> None:
    path = ROOT / "sitemap.xml"
    existing = {}
    if path.exists():
        for loc, lastmod in re.findall(
            r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", path.read_text()
        ):
            existing[loc] = lastmod
    today = datetime.date.today().isoformat()
    urls, added, removed = [], [], set(existing)
    for p in tracked_pages():
        rel = p[: -len("index.html")]
        loc = f"{BASE}/{rel}"
        removed.discard(loc)
        lastmod = existing.get(loc)
        if lastmod is None:
            lastmod = today
            added.append(rel or "/")
        prio = "1.0" if rel == "" else "0.8" if rel.startswith("games/") else "0.6"
        urls.append(
            f"  <url><loc>{loc}</loc><lastmod>{lastmod}</lastmod>"
            f"<priority>{prio}</priority></url>"
        )
    out = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )
    path.write_text(out, encoding="utf-8")
    print(f"sitemap: {len(urls)} urls, added={added}, removed={sorted(removed)}")


def run_catalog(*args: str) -> int:
    r = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "catalog.py"), *args], cwd=ROOT)
    return r.returncode


def main() -> int:
    # catalog.json 是 games/ 登記真相（Phase 1）：先掃描入庫，
    # 同步 discovery 表面後再校驗全部一致，任一不一致整支失敗。
    if run_catalog("scan") != 0:
        print("catalog.py scan FAILED")
        return 1
    sync_sitemap()
    for script in ("sync_count.py", "gen_feeds.py"):
        r = subprocess.run([sys.executable, str(ROOT / "tools" / script)], cwd=ROOT)
        if r.returncode != 0:
            print(f"{script} FAILED rc={r.returncode}")
            return r.returncode
    if run_catalog("check") != 0:
        print("catalog.py check FAILED: catalog 與 discovery 表面不一致")
        return 1
    print("sync_discovery done: catalog + count + sitemap + feeds 一致")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
