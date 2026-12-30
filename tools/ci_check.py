#!/usr/bin/env python3
"""Jumi CI gate - pure stdlib (+ node for JS syntax when available).

Run locally:  python3 tools/ci_check.py [--json] [--root DIR]
              [--strict-dup] [--dup-threshold 0.5]
Exit 1 on any ERROR; WARNs never fail the build.

TF-IDF dup gate (check 11) modes: default = pairs over the threshold
are WARNs for human review (existing same-series cards must not block
every push); --strict-dup or env JUMI_DUP_STRICT=1 turns them into
ERRORs (use before shipping a new game). Single new card vs existing
cards: python3 tools/tfidf_dup_check.py --check-text "..." (exit 1
over threshold). Copy similarity != gameplay similarity: over the
threshold means "a human checks the gameplay really differs".

Checks:
  1. HTML structure (mismatched/unclosed tags) + inline <script> JS syntax
  2. Standalone .js syntax (node --check; vendor *.min.js skipped)
  3. JSON validity (*.json, *.webmanifest, ld+json / importmap blocks)
  4. Forbidden identity strings in file contents and filenames
     (stored encoded below so this file itself never contains them)
  5. count.json vs homepage card counts (zh + en)
  6. sitemap.xml vs pages on disk (same scan rules as tools/gen_sitemap.py)
  7. Broken local references: href/src/poster/srcset + CSS url()
  8. File-size budgets (single file / html / image / repo total)
  9. Real-cat photo overlay ban: a file that loads a real Jumi photo
     asset must not also contain eye-palette paint (hex/rgba/眼色票) -
     style goes on the world, never on the cat's face (2026-12-14)
 10. Funnel instrumentation: every homepage card (zh + en) whose target
     is a local games/<slug>/ page must load assets/mobile.js there,
     else stay30/game_started silently never fire (2026-12-14 audit:
     newest 10 cards shipped blind). External cards are exempt.
 11. TF-IDF reskin dup check on homepage cards (tools/tfidf_dup_check.py):
     pairs over --dup-threshold (default 0.5) WARN by default, ERROR
     under --strict-dup / JUMI_DUP_STRICT=1. See module docstring above.
 12. Mobile shared layer: every .html page must load assets/mobile.css
     (touch targets, focus ring, reduced-motion). New pages kept
     shipping without it (2026-12-15 audit: 13/140 missing) - fail CI
     instead of re-auditing by hand. Narrow exemption only:
     skills/<skill>/assets/*.html templates and
     skills/<skill>/examples/**/*.html (copy-out, not served pages).
 13. Discovery chain: agents.json / ai-plugin.json (root + .well-known,
     identical) / llms.txt / feed.json / rss.xml / feed.xml / atom.xml /
     sitemap / robots / embed / challenge must exist as real files with
     parseable content and reconciled item counts, IndexNow key file
     must match its name, agents.json discovery URLs must resolve to
     files on disk, and every game page needs non-empty og:title /
     og:description / og:image with the image present on disk. Without
     the real file the SPA fallback answers 200 text/html and the hole
     is invisible to a status-code check (2026-12-15 audit).
 14. Text wall gate (tools/check_text_wall.py): player-visible long
     paragraphs / internal jargon fail.
 15. Demo != game (2026-12-17 boss ruling): games/ is for real games
     with a win/lose loop only. A demo/testbed/layer-toggle contrast
     page (slug or title says demo/testbed/feel/示範, or a layer-toggle
     UI) in games/ is an ERROR - demos live under skills/*/examples/.
     A games/ entry with no homepage card is a WARN (orphan: card it,
     or it is not a game and must leave games/).
 16. Ship gate (tools/ship_gate.py, 2026-12-29): a game not in
     tools/ship_gate_baseline.txt must carry games/<slug>/ship-brief.json
     (art direction + style reference, external resource evidence or
     why-not, BGM + >=3 SFX + alignment with real audio code, existing
     390px screenshot, checker PASS). Missing any = ERROR.
 17. Slop gate (tools/slop_gate.py, 2026-12-29 "not just art,
     everything"): every slop-briefs/*.json (post/report/video/game/
     code) must carry exclusive real material, a replaceability-test
     self-answer, concrete evidence, and an independent checker slop
     PASS, plus type substance (no generic motivational post, no
     event-less report, no silent video, no mock-as-real code).
"""
import argparse, base64, glob, json, os, re, shutil, subprocess, sys, tempfile
import urllib.parse, xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from deploy_sweep import match_function_route  # noqa: E402

# Forbidden identity strings, base64-encoded on purpose (see check 4):
# the boss's human must never be named in this repo, including in this file.
_FORBIDDEN_B64 = ["6YSt55qT5bqt", "aGF0aThoYWhh"]
FORBIDDEN = [base64.b64decode(s).decode() for s in _FORBIDDEN_B64]

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
        "meta", "param", "source", "track", "wbr"}
# Tags whose end tag HTML allows omitting; never flag these as unclosed.
OPTIONAL_CLOSE = {"p", "li", "dt", "dd", "tr", "td", "th", "thead", "tbody",
                  "tfoot", "option", "optgroup", "rt", "rp", "caption",
                  "colgroup", "head", "body", "html"}
SKIP_DIRS = {".git", "node_modules", "__pycache__"}
TEXT_EXT = {".html", ".js", ".mjs", ".css", ".json", ".xml", ".md", ".txt",
            ".webmanifest", ".yml", ".yaml", ".py", ".sql", ".svg"}
IMG_EXT = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".svg"}
OWN_HOSTS = {"jumi-games.pages.dev", "jumi-games.github.io"}

# Size budgets (bytes): WARN = look at it, ERROR = build fails.
BUDGETS = {  # kind: (warn, error)
    "file":  (2_000_000, 5_000_000),
    "html":  (1_000_000, 2_500_000),
    "image": (1_000_000, 3_000_000),
    "total": (80_000_000, 120_000_000),
}

errors, warnings, stats = [], [], {}


def err(check, msg): errors.append(f"[{check}] {msg}")
def warn(check, msg): warnings.append(f"[{check}] {msg}")


def walk_files(root):
    out = []
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in filenames:
            out.append(Path(dirpath) / fn)
    return sorted(out)


class PageParser(HTMLParser):
    """Collect tag-balance errors, inline scripts, JSON blocks, references."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.tag_errors = [], []
        self.scripts, self.json_blocks, self.refs = [], [], []
        self._script = None  # (type, [chunks], line)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        line = self.getpos()[0]
        for attr in ("href", "src", "poster", "data-src"):
            if a.get(attr):
                self.refs.append((a[attr], line))
        if a.get("srcset"):
            for part in a["srcset"].split(","):
                url = part.strip().split(" ")[0]
                if url:
                    self.refs.append((url, line))
        if tag == "script" and not a.get("src"):
            self._script = ((a.get("type") or "").strip().lower(), [], line)
        if tag not in VOID:
            self.stack.append((tag, line))

    def handle_startendtag(self, tag, attrs):
        a = dict(attrs)
        for attr in ("href", "src", "poster"):
            if a.get(attr):
                self.refs.append((a[attr], self.getpos()[0]))

    def handle_data(self, data):
        if self._script is not None:
            self._script[1].append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self._script is not None:
            typ, chunks, line = self._script
            code = "".join(chunks)
            if typ in ("application/ld+json", "importmap", "application/json"):
                self.json_blocks.append((code, line))
            elif typ in ("", "text/javascript", "application/javascript", "module"):
                if code.strip():
                    self.scripts.append((code, line, typ == "module"))
            self._script = None
        if tag in VOID:
            return
        if not self.stack:
            self.tag_errors.append(f"line {self.getpos()[0]}: stray </{tag}>")
            return
        if self.stack[-1][0] == tag:
            self.stack.pop()
            return
        open_tags = [t for t, _ in self.stack]
        if tag in open_tags:  # implicitly closes everything above it
            while self.stack and self.stack[-1][0] != tag:
                t, ln = self.stack.pop()
                if t not in OPTIONAL_CLOSE:
                    self.tag_errors.append(
                        f"line {ln}: <{t}> not closed before </{tag}> "
                        f"(line {self.getpos()[0]})")
            if self.stack:
                self.stack.pop()
        elif tag not in OPTIONAL_CLOSE:
            self.tag_errors.append(
                f"line {self.getpos()[0]}: </{tag}> with no matching open tag")

    def finish(self):
        for t, ln in self.stack:
            if t not in OPTIONAL_CLOSE:
                self.tag_errors.append(f"line {ln}: <{t}> never closed")
        return self


def js_syntax_ok(node, code, tmpdir, idx):
    """True if code parses as classic script OR as module."""
    for ext in (".js", ".mjs"):
        f = Path(tmpdir) / f"s{idx}{ext}"
        f.write_text(code, encoding="utf-8")
        r = subprocess.run([node, "--check", str(f)],
                           capture_output=True, text=True, timeout=30)
        if r.returncode == 0:
            return True, ""
        lines = (r.stderr or r.stdout).strip().splitlines()
        named = [ln.strip() for ln in lines if "Error" in ln]
        last = named[-1] if named else (lines[-1].strip() if lines else "")
    return False, last or "syntax error"


def resolve_ref(root, page, url):
    """Map a reference to a local Path, or None if not a local file ref."""
    url = url.strip()
    if not url or url.startswith(("#", "data:", "mailto:", "tel:", "javascript:",
                                   "blob:", "about:", "%23")) or "${" in url or "{{" in url or "%3C" in url:
        # %23 = percent-encoded "#" fragment inside a data: SVG URI
        # (e.g. filter='url(%23n)'); the CSS url() regex also matches the
        # nested url() inside data:image/svg+xml,... -- not a file ref.
        # Root-cause fix 2026-12-29 (ktv frost noise false positive).
        return None
    if url.startswith("//"):
        return None
    parsed = urllib.parse.urlparse(url)
    if parsed.scheme in ("http", "https"):
        if parsed.netloc not in OWN_HOSTS:
            return None  # external: not checked (no network in CI gate)
        path = parsed.path
        if parsed.netloc == "jumi-games.github.io":
            path = re.sub(r"^/Jimmy-for-fun(?=/|$)", "", path)
        rel = urllib.parse.unquote(path).lstrip("/")
        return _api_or_file(root, rel) if rel else root
    if parsed.scheme:
        return None
    path = urllib.parse.unquote(parsed.path)
    if not path:
        return None
    if path.startswith("/"):
        return _api_or_file(root, path.lstrip("/"))
    target = Path(os.path.normpath(page.parent / path))
    try:
        rel = target.relative_to(root).as_posix()
    except ValueError:
        return target  # escapes repo root: keep as-is, ref_exists will fail
    return _api_or_file(root, rel)


def _api_or_file(root, rel):
    # Pages Function 路由不是靜態檔：/api/stats -> functions/api/stats.js
    # （儀表板連給人驗證不該被當壞連結，2026-12-15）、巢狀
    # ../api/v1/assets -> functions/api/v1/assets.js（2026-12-17 複核）、
    # 動態段 /factory/author/<code> -> functions/factory/author/[code].js、
    # /api/can/<id>/act -> functions/api/can/[id]/act.js。
    # 路由表比對與 deploy_check 的 sweep 共用 deploy_sweep：沒有 function
    # 撐的 /api/nope、/factory/author/（缺 [code]）不匹配，仍是壞連結。
    if (root / rel).exists():
        return root / rel
    fn = match_function_route(root, rel)
    return fn if fn is not None else root / rel


def ref_exists(p):
    if p.is_file():
        return True
    if p.is_dir():
        return (p / "index.html").is_file()
    return (p / "index.html").is_file()  # extensionless dir-style link


def check_count(root):
    cj = root / "count.json"
    if not cj.is_file():
        err("count", "count.json missing"); return
    try:
        data = json.loads(cj.read_text(encoding="utf-8"))
    except Exception as e:
        err("count", f"count.json invalid JSON: {e}"); return
    zh = (root / "index.html").read_text(encoding="utf-8", errors="ignore")
    zh_cards = zh.count('class="card')
    stats["cards_zh"] = zh_cards
    # 公開上卡凍結（2026-12-30 分配改革）：首頁卡數上限 200，
    # 新作只進實驗室路徑不上首頁卡、不進 sitemap 主推。
    # 解凍條件：真人硬門檻達成——2027-01-06 前 5 名已證明真人
    # 完成一句話生成+玩完（晨報每日對帳）。未達成前改這個數字
    # 等於改球門，禁止。
    CARD_FREEZE_LIMIT = 200
    if zh_cards > CARD_FREEZE_LIMIT:
        err("card-freeze", f"index.html has {zh_cards} cards > freeze limit "
                           f"{CARD_FREEZE_LIMIT} (公開上卡凍結 2026-12-30；"
                           f"解凍條件：2027-01-06 前 5 名已證明真人完成"
                           f"一句話生成+玩完；新作只進實驗室路徑)")
    if data.get("works") != zh_cards:
        err("count", f"count.json works={data.get('works')} but index.html "
                     f"has {zh_cards} cards (run tools/sync_count.py)")
    en_path = root / "en/index.html"
    if en_path.is_file():
        en_cards = en_path.read_text(encoding="utf-8", errors="ignore").count('class="card')
        stats["cards_en"] = en_cards
        if data.get("en_cards") != en_cards:
            err("count", f"count.json en_cards={data.get('en_cards')} but "
                         f"en/index.html has {en_cards} cards (run tools/sync_count.py)")
        if en_cards != zh_cards:
            warn("count", f"zh cards {zh_cards} != en cards {en_cards}")


def expected_sitemap_paths(root):
    """Mirror tools/gen_sitemap.py scan rules."""
    os.chdir(root)
    paths = ["index.html", "en/index.html", "en/one-sentence/index.html"]
    paths += sorted(glob.glob("games/*/index.html"))
    paths += sorted(glob.glob("comics/*/index.html"))
    paths += sorted(p for p in glob.glob("*/index.html")
                    if not p.startswith(("en/", "games/", "comics/", "functions/",
                                         "jumi3d-demo/", "sprite-demo/")))
    rels, seen = [], set()
    for p in paths:
        if not (root / p).is_file():
            continue
        rel = p[:-len("index.html")]
        if rel not in seen:
            seen.add(rel); rels.append(rel)
    return set(rels)


def check_sitemap(root):
    sm = root / "sitemap.xml"
    if not sm.is_file():
        err("sitemap", "sitemap.xml missing"); return
    try:
        tree = ET.parse(sm)
    except Exception as e:
        err("sitemap", f"sitemap.xml invalid XML: {e}"); return
    locs = [el.text.strip() for el in tree.getroot().iter()
            if el.tag.endswith("}loc") or el.tag == "loc"]
    stats["sitemap_urls"] = len(locs)
    if len(locs) != len(set(locs)):
        err("sitemap", "duplicate <loc> entries")
    actual = set()
    for loc in locs:
        p = resolve_ref(root, root / "index.html", loc)
        if p is None:
            err("sitemap", f"non-local or unparseable loc: {loc}"); continue
        rel = os.path.relpath(p, root)
        actual.add("" if rel == "." else rel.rstrip("/") + "/")
        if not ref_exists(p):
            err("sitemap", f"loc points at missing page: {loc}")
    expected = expected_sitemap_paths(root)
    for rel in sorted(expected - actual):
        err("sitemap", f"page missing from sitemap: /{rel} (run tools/gen_sitemap.py)")
    for rel in sorted(actual - expected):
        err("sitemap", f"sitemap entry with no matching page rule: /{rel} "
                       f"(run tools/gen_sitemap.py)")


# Real Jumi photo assets (cut-outs of the actual cat). Generated/hand-drawn
# sprites under assets/sprites/ are NOT in this list: they may be fully
# stylised (both eyes cloudy, different degrees). Painting eye-palette
# colours over a real photo is banned - the photo's eyes are already right.
REAL_CAT_RE = re.compile(
    r"assets/jumi-(?:body|head|sit|stand|dance|new|play)[a-z0-9-]*\."
    r"(?:webp|png|jpe?g)")
EYE_PAINT_RE = re.compile(
    r"眼色票|#5f7688|#9eb0be|#a2b2be|rgba\(\s*95\s*,\s*118\s*,\s*136"
    r"|rgba\(\s*162\s*,\s*178\s*,\s*190", re.IGNORECASE)


def check_real_cat_overlay(root, files):
    scanned = 0
    for f in files:
        if f.suffix.lower() not in (".html", ".js", ".mjs"):
            continue
        text = f.read_text(encoding="utf-8", errors="ignore")
        if not REAL_CAT_RE.search(text):
            continue
        scanned += 1
        m = EYE_PAINT_RE.search(text)
        if m:
            line = text[:m.start()].count("\n") + 1
            err("real-cat", f"{f.relative_to(root).as_posix()}:{line} loads a "
                            f"real Jumi photo and contains eye-palette paint "
                            f"({m.group(0)!r}) - never paint over the real "
                            f"cat; style the world, not the face")
    stats["real_cat_files_scanned"] = scanned


# Cards known to be missing mobile.js while a parallel fix is in flight.
# WARN only for these; any other local games/ card missing it FAILs.
# Remove entries as they land - an empty set is the goal.
FUNNEL_PENDING = set()  # 2026-12-14 首批 12 張已全補齊，名單清空


def check_funnel_instrumentation(root):
    targets = {}  # slug -> set of homepages linking it
    for home in ("index.html", "en/index.html"):
        p = root / home
        if not p.is_file():
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        for href in re.findall(r'<a class="card" href="([^"]+)"', text):
            m = re.search(r"(?:^|/)games/([a-z0-9-]+)/?$", href)
            if m and not href.startswith(("http://", "https://")):
                targets.setdefault(m.group(1), set()).add(home)
    checked = missing = 0
    for slug in sorted(targets):
        page = root / "games" / slug / "index.html"
        if not page.is_file():
            continue  # broken-link check already reports this
        checked += 1
        if "assets/mobile.js" not in page.read_text(
                encoding="utf-8", errors="ignore"):
            missing += 1
            msg = (f"games/{slug}/ is a homepage card "
                   f"({', '.join(sorted(targets[slug]))}) but does not load "
                   f"assets/mobile.js - funnel events will never fire")
            if slug in FUNNEL_PENDING:
                warn("funnel", msg + " [known pending, parallel fix]")
            else:
                err("funnel", msg)
    stats["funnel_game_cards"] = checked
    stats["funnel_missing_mobile"] = missing


def check_mobile_css(root, html_files):
    """Check 12: every page loads the shared mobile.css layer."""
    missing = []
    exempt = 0
    for f in html_files:
        parts = f.relative_to(root).parts
        if "extensions" in parts:
            continue  # extension popup is not a web page
        # Narrow exemption (2026-12-18): skill templates/examples are
        # copy-out starting points, not served pages - a relative
        # assets/mobile.css would break when copied elsewhere.
        # Only skills/<skill>/assets/*.html and
        # skills/<skill>/examples/**/*.html; games/ etc. still fail.
        # Search Console verification file: exact content mandated by
        # Google, not a page; adding css would break verification.
        if len(parts) == 1 and parts[0].startswith("google") and parts[0].endswith(".html"):
            exempt += 1
            continue
        if len(parts) >= 4 and parts[0] == "skills" and (
                (parts[2] == "assets" and len(parts) == 4)
                or parts[2] == "examples"):
            exempt += 1
            continue
        # packages/ 內的 skill 模板副本同理：npm 包源碼，不是站台頁面
        if parts[0] == "packages" and "skills" in parts and (
                "assets" in parts or "examples" in parts):
            exempt += 1
            continue
        text = f.read_text(encoding="utf-8", errors="ignore")
        if "assets/mobile.css" not in text:
            missing.append(f.relative_to(root).as_posix())
    for rel in missing:
        err("mobile-css", f"{rel} does not load assets/mobile.css - "
                          f"touch targets/focus/reduced-motion missing")
    stats["mobile_css_pages"] = len(html_files)
    stats["mobile_css_missing"] = len(missing)
    stats["mobile_css_exempt"] = exempt
    # 12b. shared round buttons must reset padding/shadow: game-local
    # button{padding:...} leaks in and squashes #jumi-fs into an oval
    # (rub-blocker 2026-12-17, chief caught it, QA missed it).
    css = (root / "assets/mobile.css").read_text(encoding="utf-8", errors="ignore")
    for sel in ("#jumi-fs{", "#jumi-install-close{"):
        block = css.split(sel, 1)[1].split("}", 1)[0] if sel in css else ""
        if "padding:0" not in block or "box-shadow:none" not in block:
            err("mobile-css", f"{sel} missing padding:0/box-shadow:none - "
                              "game button styles will distort it")


def check_tfidf_dup(root, strict=False, threshold=0.5):
    """Check 11: homepage-card TF-IDF similarity (reskin gate).

    Default: pairs over threshold are WARNs (existing same-series
    cards, e.g. comic episodes, must not fail every push) but stay
    visible for human review. strict=True (--strict-dup or env
    JUMI_DUP_STRICT=1, for new-game shipping) makes them ERRORs.
    A broken gate is an ERROR, never a silent pass.
    """
    tools_dir = str(Path(__file__).resolve().parent)
    if tools_dir not in sys.path:
        sys.path.insert(0, tools_dir)
    try:
        import tfidf_dup_check
        r = tfidf_dup_check.analyze(root, threshold=threshold)
    except Exception as e:
        err("dup", f"tfidf dup check failed to run: {e}")
        return
    stats["dup_cards"] = r["cards"]
    stats["dup_pairs"] = r["pairs"]
    stats["dup_max"] = round(r["max"], 3)
    stats["dup_over_threshold"] = r["over_threshold"]
    stats["dup_threshold"] = threshold
    stats["dup_strict"] = int(bool(strict))
    if r["cards"] < 2:
        warn("dup", f"only {r['cards']} homepage cards parsed - "
                    "dup check skipped (card markup changed?)")
        return
    for sim, ta, ha, tb, hb in r["over_pairs"]:
        msg = (f"similarity {sim:.3f} > {threshold}: {ta} ({ha}) <-> "
               f"{tb} ({hb}) - human-check gameplay really differs")
        if strict:
            err("dup", msg)
        else:
            warn("dup", msg)


def check_discovery(root):
    """Check 13: the external discovery chain must be real, not SPA 200s."""
    base = "https://jumi-games.pages.dev"
    required = ["agents.json", "ai-plugin.json", ".well-known/ai-plugin.json",
                "llms.txt", "feed.json", "rss.xml", "feed.xml", "atom.xml",
                "sitemap.xml", "robots.txt", "embed.js", "embed/index.html",
                "challenge/index.html"]
    missing = [rel for rel in required if not (root / rel).is_file()]
    for rel in missing:
        err("discovery", f"{rel} missing - SPA fallback will fake a 200")
    # No early return: one missing file must not blind the rest of the
    # chain (negative test 2026-12-15 caught exactly that).

    def xml_count(rel, tag):
        if rel in missing:
            return None
        try:
            r = ET.parse(root / rel).getroot()
        except Exception as e:
            err("discovery", f"{rel} does not parse as XML: {e}")
            return None
        return len(r.findall(f".//{tag}"))

    counts = {}
    try:
        counts["feed.json"] = None if "feed.json" in missing else len(json.loads(
            (root / "feed.json").read_text(encoding="utf-8"))["items"])
    except Exception as e:
        err("discovery", f"feed.json items unreadable: {e}")
    counts["rss.xml"] = xml_count("rss.xml", "item")
    counts["feed.xml"] = xml_count("feed.xml", "item")
    counts["atom.xml"] = xml_count(
        "atom.xml", "{http://www.w3.org/2005/Atom}entry")
    counts["sitemap.xml"] = xml_count(
        "sitemap.xml", "{http://www.sitemaps.org/schemas/sitemap/0.9}url")
    vals = {v for v in counts.values() if v is not None}
    if len(vals) > 1:
        err("discovery", f"feed/sitemap counts disagree: {counts} - "
                         "run tools/gen_sitemap.py && tools/gen_feeds.py")
    stats["discovery_items"] = counts.get("sitemap.xml")

    if "ai-plugin.json" not in missing and \
            ".well-known/ai-plugin.json" not in missing and \
            (root / "ai-plugin.json").read_text(encoding="utf-8") != \
            (root / ".well-known/ai-plugin.json").read_text(encoding="utf-8"):
        err("discovery", "ai-plugin.json != .well-known/ai-plugin.json - "
                         "run tools/gen_feeds.py to sync")

    llms = "" if "llms.txt" in missing else \
        (root / "llms.txt").read_text(encoding="utf-8", errors="ignore")
    if "llms.txt" not in missing and not llms.lstrip().startswith("#"):
        err("discovery", "llms.txt does not start with a markdown heading")

    keys = [p for p in root.iterdir()
            if re.fullmatch(r"[0-9a-f]{32}\.txt", p.name)]
    if len(keys) != 1:
        err("discovery", f"IndexNow key file count={len(keys)}, want exactly 1")
    elif keys[0].read_text(encoding="utf-8").strip() != keys[0].stem:
        err("discovery", f"IndexNow key file {keys[0].name} body != filename")

    try:
        discovery = {} if "agents.json" in missing else json.loads((root / "agents.json").read_text(
            encoding="utf-8")).get("discovery", {})
    except Exception as e:
        err("discovery", f"agents.json unreadable: {e}")
        discovery = {}
    for name, url in discovery.items():
        if not url.startswith(base):
            continue
        rel = url[len(base):].lstrip("/")
        target = root / rel if rel else root / "index.html"
        if rel.endswith("/") or not rel:
            target = target / "index.html" if rel else target
        if not target.is_file():
            err("discovery", f"agents.json discovery.{name} -> {url} "
                             "has no file on disk")
    stats["discovery_urls"] = len(discovery)

    home = (root / "index.html").read_text(encoding="utf-8", errors="ignore")
    for mime in ("application/feed+json", "application/rss+xml",
                 "application/atom+xml"):
        if f'type="{mime}"' not in home:
            err("discovery", f"homepage missing feed alternate {mime}")

    games = sorted((root / "games").glob("*/index.html"))
    og_bad = 0
    for page in games:
        text = page.read_text(encoding="utf-8", errors="ignore")
        for prop in ("og:title", "og:description", "og:image"):
            m = re.findall(rf'property="{prop}"\s+content="([^"]*)"', text)
            if len(m) != 1 or not m[0].strip():
                err("discovery", f"{page.relative_to(root).as_posix()} "
                                 f"{prop} x{len(m)} or empty")
                og_bad += 1
            elif prop == "og:image" and m[0].startswith(base):
                if not (root / m[0][len(base):].lstrip("/")).is_file():
                    err("discovery", f"{page.relative_to(root).as_posix()} "
                                     f"og:image {m[0]} not on disk")
                    og_bad += 1
    stats["og_game_pages"] = len(games)
    stats["og_bad"] = og_bad


DEMO_SLUG = re.compile(r"(^|-)(demo|testbed|feel)$|^(demo|testbed)-")
DEMO_TITLE = re.compile(r"示範|demo|testbed|對比實驗", re.I)
DEMO_UI = re.compile(r"逐層(開關|加|對比)|layer[- ]toggle|0\s*層.*對比|左右對比.*層", re.I)

def check_no_demo_games(root):
    games_dir = root / "games"
    if not games_dir.is_dir():
        return
    home = ""
    hp = root / "index.html"
    if hp.exists():
        home = hp.read_text(encoding="utf-8", errors="ignore")
    checked = 0
    for d in sorted(games_dir.iterdir()):
        if not d.is_dir():
            continue
        checked += 1
        slug = d.name
        if DEMO_SLUG.search(slug):
            err("demo-game", f"games/{slug}/ slug marks a demo/testbed, "
                             "not a game - move it to skills/*/examples/")
            continue
        idx = d / "index.html"
        if idx.exists():
            text = idx.read_text(encoding="utf-8", errors="ignore")
            m = re.search(r"<title>(.*?)</title>", text, re.S | re.I)
            if m and DEMO_TITLE.search(m.group(1)):
                err("demo-game", f"games/{slug}/ title marks a demo: "
                                 f"{m.group(1).strip()[:60]}")
            elif DEMO_UI.search(text):
                err("demo-game", f"games/{slug}/ has a layer-toggle demo "
                                 "UI - demos live in skills/*/examples/, "
                                 "technique must land in a real game")
        if home and f"games/{slug}/" not in home:
            warn("demo-game", f"games/{slug}/ has no homepage card "
                              "(orphan: card it or remove it from games/)")
    stats["demo_game_checked"] = checked

def main():
    ap = argparse.ArgumentParser(
        description="Jumi CI gate. TF-IDF dup pairs WARN by default; "
                    "--strict-dup (or JUMI_DUP_STRICT=1) makes them "
                    "ERRORs for new-game shipping.")
    ap.add_argument("--root", default=str(Path(__file__).resolve().parent.parent))
    ap.add_argument("--json", action="store_true", help="machine-readable summary")
    ap.add_argument("--strict-dup", action="store_true",
                    help="TF-IDF dup pairs over threshold fail CI "
                         "(default: WARN only; also env JUMI_DUP_STRICT=1)")
    ap.add_argument("--dup-threshold", type=float, default=0.5,
                    help="TF-IDF dup similarity threshold (default 0.5)")
    args = ap.parse_args()
    strict_dup = args.strict_dup or os.environ.get("JUMI_DUP_STRICT") == "1"
    root = Path(args.root).resolve()
    node = shutil.which("node")
    files = walk_files(root)
    stats["files"] = len(files)
    html_files = [f for f in files if f.suffix == ".html"]
    js_files = [f for f in files if f.suffix in (".js", ".mjs")]
    stats["html"] = len(html_files); stats["js_files"] = len(js_files)

    # 4. forbidden identity strings (contents + filenames)
    for f in files:
        rel = f.relative_to(root).as_posix()
        for bad in FORBIDDEN:
            if bad in rel:
                err("identity", f"forbidden string in filename: {rel}")
        if f.suffix.lower() in TEXT_EXT:
            text = f.read_text(encoding="utf-8", errors="ignore")
            for bad in FORBIDDEN:
                if bad in text:
                    err("identity", f"forbidden string found in {rel}")
    stats["identity_files_scanned"] = sum(
        1 for f in files if f.suffix.lower() in TEXT_EXT)

    # 1+3+7. HTML structure, inline JS/JSON, references
    inline_scripts = []  # (code, where)
    refs_checked = 0
    for f in html_files:
        rel = f.relative_to(root).as_posix()
        text = f.read_text(encoding="utf-8", errors="ignore")
        parser = PageParser()
        try:
            parser.feed(text); parser.close()
        except Exception as e:
            err("html", f"{rel}: parser failure {e}"); continue
        parser.finish()
        for te in parser.tag_errors[:5]:
            err("html", f"{rel}: {te}")
        if len(parser.tag_errors) > 5:
            err("html", f"{rel}: ...and {len(parser.tag_errors) - 5} more tag errors")
        for code, line, _mod in parser.scripts:
            inline_scripts.append((code, f"{rel}:{line}"))
        for code, line in parser.json_blocks:
            try:
                json.loads(code)
            except Exception as e:
                err("json", f"{rel}:{line} embedded JSON invalid: {e}")
        css_urls = [(m.group(1), text[:m.start()].count("\n") + 1)
                    for m in re.finditer(r"(?<![A-Za-z])url\(\s*['\"]?([^'\")]+)['\"]?\s*\)", text)]
        for url, line in parser.refs + css_urls:
            p = resolve_ref(root, f, url)
            if p is None:
                continue
            refs_checked += 1
            if not ref_exists(p):
                err("link", f"{rel}:{line} broken reference: {url}")
    stats["inline_scripts"] = len(inline_scripts)
    stats["refs_checked"] = refs_checked

    # CSS files: url() references
    for f in files:
        if f.suffix != ".css":
            continue
        rel = f.relative_to(root).as_posix()
        text = f.read_text(encoding="utf-8", errors="ignore")
        for m in re.finditer(r"(?<![A-Za-z])url\(\s*['\"]?([^'\")]+)['\"]?\s*\)", text):
            p = resolve_ref(root, f, m.group(1))
            if p is None:
                continue
            stats["refs_checked"] += 1
            if not ref_exists(p):
                err("link", f"{rel}: broken CSS reference: {m.group(1)}")

    # 2. JS syntax (inline + standalone; vendor minified skipped)
    standalone = [(f.read_text(encoding="utf-8", errors="ignore"),
                   f.relative_to(root).as_posix())
                  for f in js_files if not f.name.endswith(".min.js")]
    stats["js_checked"] = len(inline_scripts) + len(standalone)
    stats["js_vendor_skipped"] = len(js_files) - len(standalone)
    if node:
        from concurrent.futures import ThreadPoolExecutor
        jobs = inline_scripts + standalone
        with tempfile.TemporaryDirectory() as tmp:
            with ThreadPoolExecutor(max_workers=8) as pool:
                results = list(pool.map(
                    lambda ij: js_syntax_ok(node, ij[1][0], tmp, ij[0]),
                    enumerate(jobs)))
        for (code, where), (ok, why) in zip(jobs, results):
            if not ok:
                err("js", f"{where}: {why}")
    else:
        warn("js", "node not found - JS syntax check skipped")

    # 3. JSON files
    json_files = [f for f in files if f.suffix in (".json", ".webmanifest")]
    stats["json_files"] = len(json_files)
    for f in json_files:
        try:
            json.loads(f.read_text(encoding="utf-8"))
        except Exception as e:
            err("json", f"{f.relative_to(root).as_posix()}: {e}")

    # 5+6. count / sitemap consistency
    check_count(root)
    check_sitemap(root)

    # 9. real-cat photo overlay ban
    check_real_cat_overlay(root, files)

    # 10. funnel instrumentation on homepage game cards
    check_funnel_instrumentation(root)

    # 11. TF-IDF reskin dup check (WARN default, ERROR when strict)
    check_tfidf_dup(root, strict=strict_dup, threshold=args.dup_threshold)

    # 12. every page loads assets/mobile.css
    check_mobile_css(root, html_files)

    # 13. discovery chain (feeds/OG/IndexNow/embed) is real, not SPA 200s
    check_discovery(root)

    # 14. text wall gate
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import check_text_wall
    tw_errors, tw_stats = check_text_wall.scan(root)
    for e in tw_errors:
        err("textwall", e)
    stats.update(tw_stats)

    # 15. demo != game gate
    check_no_demo_games(root)

    # 16. ship gate (2026-12-29): games not in ship_gate_baseline.txt must
    # ship games/<slug>/ship-brief.json proving art direction + style ref,
    # external resource use (or why not), BGM + >=3 SFX with real audio
    # code, an existing 390px screenshot, and a checker PASS record.
    import ship_gate
    for e in ship_gate.check_new_games(root):
        err("shipgate", e)

    # 17. slop gate (2026-12-29): not just art, everything -- any brief
    # committed under slop-briefs/ (post/report/video/game/code) must
    # prove exclusive real material, replaceability self-answer,
    # concrete evidence, independent checker slop PASS + type substance.
    import slop_gate
    for e in slop_gate.check_brief_dir(root):
        err("slopgate", e)

    # 8. size budgets
    total = 0
    for f in files:
        size = f.stat().st_size
        rel = f.relative_to(root).as_posix()
        # packages/ 是 npm 發布源碼（素材副本），不進站台部署，不計站台體積預算
        if not rel.startswith("packages/"):
            total += size
        kinds = ["file"]
        if f.suffix == ".html":
            kinds.append("html")
        if f.suffix.lower() in IMG_EXT:
            kinds.append("image")
        for kind in kinds:
            w, e = BUDGETS[kind]
            if size > e:
                err("size", f"{rel} is {size/1e6:.2f}MB > {kind} budget {e/1e6:.1f}MB")
            elif size > w:
                warn("size", f"{rel} is {size/1e6:.2f}MB > {kind} warn {w/1e6:.1f}MB")
    stats["total_mb"] = round(total / 1e6, 1)
    w, e = BUDGETS["total"]
    if total > e:
        err("size", f"repo total {total/1e6:.1f}MB > budget {e/1e6:.0f}MB")
    elif total > w:
        warn("size", f"repo total {total/1e6:.1f}MB > warn {w/1e6:.0f}MB")

    stats["errors"] = len(errors); stats["warnings"] = len(warnings)
    if args.json:
        print(json.dumps({"stats": stats, "errors": errors,
                          "warnings": warnings}, ensure_ascii=False, indent=2))
    else:
        for msg in warnings:
            print(f"WARN  {msg}")
        for msg in errors:
            print(f"ERROR {msg}")
        print("---")
        print(" ".join(f"{k}={v}" for k, v in stats.items()))
        print("CI PASS" if not errors else f"CI FAIL ({len(errors)} errors)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
