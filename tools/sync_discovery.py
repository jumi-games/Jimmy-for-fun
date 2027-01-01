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
用法（新遊戲先在 catalog.json 登記 card + home_order，push 前）：
  python3 tools/sync_discovery.py
  git add catalog.json index.html count.json sitemap.xml feed.json feed.xml rss.xml atom.xml agents.json
首頁卡片是生成物（Phase 2）：改卡片改 catalog.json，不要手改
index.html 生成區（--check 會擋）。
"""
import datetime
import json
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
        if p in ("index.html", "en/index.html", "en/one-sentence/index.html"):
            pages.append(p)
        elif p.startswith(("games/", "comics/")) and p.count("/") == 2:
            pages.append(p)
        elif p.startswith("lab/") and p.count("/") == 2 and not p.startswith(("lab/cat-virus/", "lab/blood/")):
            pages.append(p)
        elif p.count("/") == 1 and not p.startswith(SKIP_PREFIX):
            pages.append(p)
    # index/en, games, comics, other pages — same order gen_sitemap.py produced,
    # so an already-synced sitemap diffs to zero
    head = [p for p in ("index.html", "en/index.html", "en/one-sentence/index.html") if p in pages]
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


def run_tool(script: str, *args: str) -> int:
    r = subprocess.run(
        [sys.executable, str(ROOT / "tools" / script), *args], cwd=ROOT)
    return r.returncode


def run_catalog(*args: str) -> int:
    return run_tool("catalog.py", *args)


def check_mobile_js() -> list[str]:
    """上架前擋漏載 mobile.js（2026-12-27/28 連兩款新遊戲漏同一行、
    CI 紅了才抓到）。catalog 登記上首頁的遊戲（home_order 的 game:
    條目 + homepage_listed）必須載 assets/mobile.js，否則漏斗事件
    永遠不發。回傳漏載 slug 清單。"""
    catalog = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
    slugs = {e[len("game:"):] for e in catalog.get("home_order", [])
             if e.startswith("game:")}
    slugs |= {g["slug"] for g in catalog.get("games", [])
              if g.get("homepage_listed")}
    missing = []
    for slug in sorted(slugs):
        page = ROOT / "games" / slug / "index.html"
        if page.is_file() and "assets/mobile.js" not in page.read_text(
                encoding="utf-8", errors="ignore"):
            missing.append(slug)
    return missing


def main() -> int:
    missing = check_mobile_js()
    if missing:
        for slug in missing:
            print(f"mobile.js MISSING: games/{slug}/index.html 未載 "
                  f"assets/mobile.js - 漏斗事件永遠不發，"
                  f"在 </body> 前加 <script src=\"../../assets/mobile.js\">"
                  f"</script> 再跑")
        return 1
    # catalog.json 是真相（Phase 2）：scan 刷新頁面欄位（保留 card/
    # works/home_order）-> 生成首頁卡片 -> 同步 discovery 表面 ->
    # 校驗全部一致，任一不一致整支失敗。
    if run_catalog("scan") != 0:
        print("catalog.py scan FAILED")
        return 1
    if run_tool("gen_homepage.py", "generate") != 0:
        print("gen_homepage.py generate FAILED")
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
    if run_tool("gen_homepage.py", "--check") != 0:
        print("gen_homepage.py --check FAILED: 首頁生成區不一致")
        return 1
    print("sync_discovery done: catalog + homepage + count + sitemap + "
          "feeds 一致")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
