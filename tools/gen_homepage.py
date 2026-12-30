#!/usr/bin/env python3
"""首頁卡片生成（Phase 2，2026-12-26 產品架構設計 §3/§5）。

真相方向（Phase 2 起反轉）：catalog.json 是卡片真相，index.html 的
grid 卡片區是生成物。手改生成區會被 --check 擋下（CI 閘門）。

  python3 tools/gen_homepage.py extract   # 一次性遷移/救援：把現首頁
                                          # 卡片萃取回 catalog（已有
                                          # card 資料時拒絕，--force 才覆寫）
  python3 tools/gen_homepage.py generate  # catalog -> index.html 生成區
                                          # （原子寫入；驗證不過不寫檔）
  python3 tools/gen_homepage.py --check   # 重生成比對，不寫檔；
                                          # 不一致 exit 1（擋手改）

生成區標記（grid 容器內）：
  <!-- BEGIN GENERATED CARDS (tools/gen_homepage.py, 勿手改) -->
  ...cards...
  <!-- END GENERATED CARDS -->

卡片欄位存在 catalog：games[].card（listed 款）、works[].card
（非 games/ 的 33 張：漫畫/互動/外部站/貓城等）、home_order
（DOM 順序，含同分鐘 tie-break 語意）。欄位定義與紀律見 CATALOG.md。
"""
import argparse
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
BEGIN = "  <!-- BEGIN GENERATED CARDS (tools/gen_homepage.py, 勿手改) -->\n"
END = "  <!-- END GENERATED CARDS -->\n"
CARD_CATS = {"game", "inter", "comic", "tool"}
ADDED_RE = re.compile(r"^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$")
CARD_FIELDS = ("href", "cat", "pin", "is_new", "badge", "added", "search",
               "img", "alt", "img_w", "img_h", "title", "desc", "tag", "best")


def esc(value):
    return html.escape(str(value), quote=True).replace("\xa0", "&nbsp;")


def img_srcset(img, img_w=800):
    """封面 480w 縮圖 srcset（PSI 2026-12-31：800w 原圖在 173px 卡片上
    浪費，image-delivery 估省 518KiB）。縮圖由 tools/make_cover_thumbs.py
    產；檔案不存在就不掛 srcset，新封面忘了產縮圖也只是載原圖，不 404。"""
    if "/" in img and not img.startswith(("http://", "https://")):
        directory, name = img.rsplit("/", 1)
        thumb = f"{directory}/480/{name.rsplit('.', 1)[0]}.webp"
        if (ROOT / thumb).is_file():
            return (f' srcset="{thumb} 480w, {img} {img_w}w"'
                    f' sizes="(max-width:640px) 46vw, 260px"')
    return ""


def render_card(card):
    pin = ' data-pin="1"' if card["pin"] else ""
    badge = '<span class="new">新作</span>' if card["badge"] else ""
    best = card["best"]
    if best is None:
        best_html = ""
    elif best.get("placeholder"):
        best_html = '<div class="best" aria-hidden="true">&nbsp;</div>'
    else:
        best_html = (f'<div class="best" data-best="{esc(best["key"])}">'
                     f'{esc(best["label"])}</div>')
    return (
        f'  <a class="card" href="{esc(card["href"])}"{pin}'
        f' data-cat="{esc(card["cat"])}"'
        f' data-new="{"1" if card["is_new"] else "0"}"'
        f' data-added="{esc(card["added"])}"'
        f' data-search="{esc(card["search"])}">\n'
        f'    <img src="{esc(card["img"])}" alt="{esc(card["alt"])}"'
        f' loading="lazy" decoding="async"'
        f' width="{card["img_w"]}" height="{card["img_h"]}"'
        f'{img_srcset(card["img"], card["img_w"])}>'
        f'{badge}\n'
        f'    <div class="body"><h3>{esc(card["title"])}</h3>'
        f'<p>{esc(card["desc"])}</p>'
        f'<span class="tag">{esc(card["tag"])}</span>{best_html}</div>\n'
        f'  </a>\n')


def card_map(data):
    """ref -> card dict, for every card that belongs on the homepage."""
    cards = {}
    for entry in data.get("games", []):
        if entry.get("card"):
            cards[f"game:{entry['slug']}"] = entry["card"]
    for work in data.get("works", []):
        cards[f"work:{work['id']}"] = work["card"]
    return cards


def render_cards(data):
    cards = card_map(data)
    return "".join(render_card(cards[ref]) for ref in data["home_order"])


def validate_cards(data):
    """Pure validation of card/works/home_order; returns error strings."""
    errors = []
    cards = {}
    hrefs = {}
    best_keys = {}
    entries = [(f"game:{e.get('slug')}", e.get("card"))
               for e in data.get("games", []) if e.get("card")]
    entries += [(f"work:{w.get('id')}", w.get("card"))
                for w in data.get("works", [])]
    for ref, card in entries:
        if not isinstance(card, dict):
            errors.append(f"{ref}: card must be an object")
            continue
        cards[ref] = card
        for field in CARD_FIELDS:
            if field not in card:
                errors.append(f"{ref}: card missing field {field!r}")
        if errors and ref == entries[-1][0]:
            pass
        for field in ("href", "search", "img", "alt", "title", "desc", "tag"):
            if field in card and (not isinstance(card[field], str)
                                  or not card[field].strip()):
                errors.append(f"{ref}: card.{field} must be non-empty string")
        if card.get("cat") not in CARD_CATS:
            errors.append(f"{ref}: card.cat must be one of "
                          f"{sorted(CARD_CATS)}, got {card.get('cat')!r}")
        for field in ("pin", "is_new", "badge"):
            if field in card and not isinstance(card[field], bool):
                errors.append(f"{ref}: card.{field} must be boolean")
        if "added" in card and not ADDED_RE.match(str(card["added"])):
            errors.append(f"{ref}: card.added must be 'YYYY-MM-DD HH:MM' "
                          f"(JS 解析失敗會排最前), got {card['added']!r}")
        for field in ("img_w", "img_h"):
            if field in card and not (isinstance(card[field], int)
                                      and card[field] > 0):
                errors.append(f"{ref}: card.{field} must be positive int")
        href = card.get("href")
        if isinstance(href, str):
            if href in hrefs:
                errors.append(f"{ref}: duplicate card href {href!r} "
                              f"(also {hrefs[href]})")
            hrefs[href] = ref
        if ref.startswith("game:"):
            slug = ref[len("game:"):]
            if isinstance(href, str) and not (
                    href == f"games/{slug}/"
                    or href.startswith(f"games/{slug}/?")):
                errors.append(f"{ref}: card.href must be games/{slug}/ "
                              f"(可帶 query), got {href!r}")
        best = card.get("best")
        if best is not None:
            if not isinstance(best, dict):
                errors.append(f"{ref}: card.best must be object or null")
            elif best.get("placeholder"):
                if set(best) != {"placeholder"}:
                    errors.append(f"{ref}: placeholder best takes no "
                                  f"other keys")
            elif not (isinstance(best.get("key"), str) and best["key"]
                      and isinstance(best.get("label"), str)
                      and best["label"]):
                errors.append(f"{ref}: card.best needs key+label or "
                              f"placeholder")
            elif best["key"] in best_keys:
                errors.append(f"{ref}: duplicate data-best key "
                              f"{best['key']!r} (also {best_keys[best['key']]})")
            else:
                best_keys[best["key"]] = ref
    order = data.get("home_order")
    if not isinstance(order, list) or (not order and cards):
        errors.append("catalog: home_order must be a non-empty list "
                      "when cards exist")
    else:
        if len(order) != len(set(order)):
            errors.append("catalog: home_order has duplicate refs")
        missing = sorted(set(cards) - set(order))
        extra = sorted(set(order) - set(cards))
        if missing:
            errors.append(f"catalog: cards missing from home_order: {missing}")
        if extra:
            errors.append(f"catalog: home_order refs without card: {extra}")
    work_ids = [w.get("id") for w in data.get("works", [])]
    if len(work_ids) != len(set(work_ids)):
        errors.append("catalog: works id duplicate")
    return errors


def split_generated(index_text):
    """(before, generated_region, after) or raise ValueError."""
    if index_text.count(BEGIN) != 1 or index_text.count(END) != 1:
        raise ValueError("index.html 生成區標記缺失或重複，拒絕猜邊界")
    before, rest = index_text.split(BEGIN, 1)
    region, after = rest.split(END, 1)
    return before, region, after


def generate(root, data):
    errors = validate_cards(data)
    if errors:
        return errors
    index_path = root / "index.html"
    text = index_path.read_text(encoding="utf-8")
    try:
        before, _region, after = split_generated(text)
    except ValueError as exc:
        return [str(exc)]
    new_text = before + BEGIN + render_cards(data) + END + after
    tmp = index_path.with_suffix(".html.tmp")
    tmp.write_text(new_text, encoding="utf-8")
    tmp.replace(index_path)
    return []


def check(root, data):
    errors = validate_cards(data)
    if errors:
        return errors
    text = (root / "index.html").read_text(encoding="utf-8")
    try:
        _before, region, _after = split_generated(text)
    except ValueError as exc:
        return [str(exc)]
    expected = render_cards(data)
    if region != expected:
        # Report the first differing card for a usable error message.
        got = re.findall(r'  <a class="card".*?\n  </a>\n', region, re.S)
        want = re.findall(r'  <a class="card".*?\n  </a>\n', expected, re.S)
        detail = f"card count {len(got)} != catalog {len(want)}"
        for i, (g, w) in enumerate(zip(got, want)):
            if g != w:
                href = re.search(r'href="([^"]*)"', w)
                detail = (f"first diff at card #{i} "
                          f"({href.group(1) if href else '?'}): "
                          f"index.html 與 catalog 生成不一致，"
                          f"手改生成區請改 catalog.json 後跑 generate")
                break
        return [f"homepage generated region mismatch: {detail}"]
    return []


# --- extract: one-time migration / rescue -------------------------------

CARD_RE = re.compile(r'  <a class="card".*?\n  </a>\n', re.S)


def parse_card(text):
    head, body = text.split(">", 1)

    def attr(name):
        m = re.search(rf' {name}="([^"]*)"', head)
        return html.unescape(m.group(1)) if m else None

    img = re.search(r'<img src="([^"]*)" alt="([^"]*)" loading="lazy"'
                    r'(?: decoding="async")?'
                    r' width="(\d+)" height="(\d+)"'
                    r'(?: srcset="[^"]*" sizes="[^"]*")?>', body)
    h3 = re.search(r"<h3>(.*?)</h3>", body, re.S)
    desc = re.search(r"<p>(.*?)</p>", body, re.S)
    tag = re.search(r'<span class="tag">([^<]*)</span>', body)
    best = re.search(r'<div class="best"(?: data-best="([^"]*)")?'
                     r'(?: aria-hidden="true")?>(.*?)</div>', body, re.S)
    if not (img and h3 and desc and tag):
        raise ValueError(f"card shape not recognised: {text[:120]!r}")
    if best is None:
        best_value = None
    elif best.group(1):
        best_value = {"key": html.unescape(best.group(1)),
                      "label": html.unescape(best.group(2))}
    else:
        best_value = {"placeholder": True}
    card = {
        "href": attr("href"),
        "cat": attr("data-cat"),
        "pin": attr("data-pin") == "1",
        "is_new": attr("data-new") == "1",
        "badge": '<span class="new">新作</span>' in body,
        "added": attr("data-added"),
        "search": attr("data-search"),
        "img": html.unescape(img.group(1)),
        "alt": html.unescape(img.group(2)),
        "img_w": int(img.group(3)),
        "img_h": int(img.group(4)),
        "title": html.unescape(h3.group(1)),
        "desc": html.unescape(desc.group(1)),
        "tag": html.unescape(tag.group(1)),
        "best": best_value,
    }
    if render_card(card) != text:
        raise ValueError(f"extract round-trip not byte-identical: "
                         f"{card['href']}")
    return card


def work_id(href):
    slug = re.sub(r"^https?://", "", href)
    slug = re.sub(r"[^a-z0-9]+", "-", slug.lower()).strip("-")
    return slug or "work"


def extract(root, data, force=False):
    if not force and (data.get("works") or data.get("home_order")
                      or any(e.get("card") for e in data.get("games", []))):
        return ["catalog 已有 card 資料，extract 拒絕覆寫（--force 才行）"]
    text = (root / "index.html").read_text(encoding="utf-8")
    if BEGIN in text:
        _b, region, _a = split_generated(text)
    else:
        m = re.search(r'<div class="grid" id="grid">\n(.*?)  </div>\n'
                      r'  <p class="empty"', text, re.S)
        if not m:
            return ["index.html 找不到 grid 卡片區"]
        region = m.group(1)
    card_texts = CARD_RE.findall(region)
    if "".join(card_texts) != region:
        return ["grid 內有非卡片內容，extract 停手不猜"]
    games = {e["slug"]: e for e in data["games"]}
    works, order = [], []
    for card_text in card_texts:
        card = parse_card(card_text)
        m = re.match(r"games/([a-z0-9-]+)/", card["href"])
        if m and m.group(1) in games:
            slug = m.group(1)
            games[slug]["card"] = card
            games[slug]["status"] = "listed"
            games[slug]["homepage_listed"] = True
            if not games[slug].get("tags"):
                games[slug]["tags"] = [card["tag"]]
            order.append(f"game:{slug}")
        else:
            wid = work_id(card["href"])
            works.append({"id": wid, "card": card})
            order.append(f"work:{wid}")
    data["works"] = works
    data["home_order"] = order
    return validate_cards(data)


def load_catalog(root):
    return json.loads((root / "catalog.json").read_text(encoding="utf-8"))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("command", nargs="?", default="generate",
                    choices=("extract", "generate", "check"))
    ap.add_argument("--check", action="store_true",
                    help="same as the check command")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--root", type=pathlib.Path, default=ROOT)
    args = ap.parse_args(argv)
    command = "check" if args.check else args.command
    data = load_catalog(args.root)
    if command == "extract":
        errors = extract(args.root, data, force=args.force)
        if not errors:
            (args.root / "catalog.json").write_text(
                json.dumps(data, ensure_ascii=False, indent=2) + "\n",
                encoding="utf-8")
            print(f"extracted {len(data['home_order'])} cards "
                  f"({len(data['works'])} works) into catalog.json")
    elif command == "generate":
        errors = generate(args.root, data)
        if not errors:
            print(f"generated {len(data['home_order'])} homepage cards")
    else:
        errors = check(args.root, data)
        if not errors:
            print(f"homepage check OK: {len(data['home_order'])} cards "
                  f"byte-identical to catalog")
    if errors:
        for e in errors:
            print(f"  ERROR {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
