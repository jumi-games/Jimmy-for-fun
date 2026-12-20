#!/usr/bin/env python3
"""焗米素材存庫：全站素材盤點、搜尋、建議、匯入、檢查。

素材生成一次、存進來、跨遊戲重用。新遊戲派工前先 suggest，
找不到才生成；生成完 import 入庫，下次別人直接拿。

用法：
  python3 tools/asset_vault.py scan            # 重建 assets/vault/catalog.json
  python3 tools/asset_vault.py search 夜市 罐頭
  python3 tools/asset_vault.py suggest --brief "夜市 敵人 追逐" --limit 12
  python3 tools/asset_vault.py import <file|dir> --category world --tags forest,bridge --source visionpcg --license "free commercial (export)"
  python3 tools/asset_vault.py check           # 重複/遺失/授權/超大/躺著沒用 統計
"""
import argparse, hashlib, json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VAULT = ROOT / "assets" / "vault"
CATALOG = VAULT / "catalog.json"
META_DIR = VAULT / "meta"
MEDIA = {".png", ".webp", ".jpg", ".jpeg", ".gif", ".svg", ".mp3", ".wav", ".ogg"}
CODE = {".js", ".css"}
SCAN_DIRS = ["assets", "games"]  # games 只收 plan.json/brief.json（pixelcore 世界定義可重用）

ZH = {  # 檔名英文 token -> 中文標籤，讓 suggest 用中文 brief 也找得到
 "nightmarket": "夜市", "temple": "廟", "alley": "巷子", "convenience": "便利商店",
 "beach": "海邊", "seaside": "海邊", "harbor": "港口", "rooftop": "屋頂", "park": "公園",
 "mrt": "捷運", "office": "辦公室", "vet": "獸醫", "bathroom": "浴室", "balcony": "陽台",
 "livingroom": "客廳", "fishmarket": "魚市場", "rainyalley": "雨巷", "snow": "雪",
 "shrine": "神社", "wave": "海浪", "shore": "岸邊", "tangyuan": "湯圓", "winter": "冬天",
 "boba": "手搖飲 珍奶", "stall": "攤位", "foggy": "霧", "ring": "擂台", "can": "罐頭",
 "gold": "金", "coin": "金幣", "bowl": "碗", "box": "紙箱", "carrot": "紅蘿蔔",
 "catgrass": "貓草", "dog": "狗", "pig": "豬", "penguin": "企鵝", "rabbit": "兔子",
 "fish": "魚", "salad": "沙拉", "soup": "湯", "dust": "灰塵", "monster": "怪獸",
 "boss": "魔王", "alarm": "鬧鐘", "vacuum": "吸塵器", "broom": "掃帚", "slipper": "拖鞋",
 "mirror": "鏡子", "tape": "膠帶", "laser": "雷射", "thunder": "雷", "cloud": "雲",
 "plasticbag": "塑膠袋", "hairdryer": "吹風機", "cucumber": "小黃瓜", "ceilingfan": "吊扇",
 "sleep": "睡覺", "dance": "跳舞", "beg": "討飯", "meow": "喵", "sit": "坐", "stand": "站",
 "loaf": "麵包坐", "jelly": "果凍", "head": "頭", "body": "全身", "photo": "照片",
 "brick": "磚", "wood": "木頭", "grass": "草", "sand": "沙", "sky": "天空", "fur": "毛",
 "marble": "大理石", "tatami": "榻榻米", "bamboo": "竹子", "asphalt": "柏油",
 "concrete": "水泥", "carpet": "地毯", "cardboard": "紙板", "rooftile": "屋瓦",
 "sakura": "櫻花", "pawprint": "腳印", "shopfront": "店面", "arena": "競技場",
 "cheerful": "歡樂", "tense": "緊張", "purr": "呼嚕 療癒", "healing": "療癒",
 "victory": "勝利", "fail": "失敗", "levelup": "升級", "opening": "開場",
 "christmas": "聖誕", "new": "新", "year": "年", "countdown": "倒數", "theme": "主題曲",
 "cover": "封面", "icon": "圖示", "enemy": "敵人", "customer": "客人", "food": "食物",
 "furn": "家具", "prop": "道具", "bg": "背景", "tex": "材質 貼圖", "ui": "介面",
 "jumi": "焗米 貓", "cat": "貓", "music": "音樂", "bgm": "背景音樂", "jingle": "短曲",
 "sfx": "音效", "juice": "打擊感", "sprite": "精靈圖", "live2d": "動態", "dance3d": "3d",
}

def category_of(rel: str, name: str) -> str:
    stem = Path(name).stem.lower()
    if rel.startswith("games/") and name in ("plan.json", "brief.json"): return "world-plan"
    if "/worlds/" in rel or rel.startswith("assets/worlds/"): return "world"
    if "/textures/" in rel: return "texture"
    if "/music/" in rel: return "music"
    if "/meow/" in rel: return "meow"
    if "/covers/" in rel: return "cover"
    if "/promo/" in rel: return "promo"
    if "/live2d/" in rel: return "live2d"
    if stem.startswith("bg"): return "background"
    if re.match(r"enemy\d*-", stem): return "enemy"
    if re.match(r"jumi\d*-", stem) or stem.startswith("jumi-"): return "jumi"
    if re.match(r"customer-", stem): return "customer"
    if re.match(r"(prop|food|furn)\d*-", stem): return "prop"
    if re.match(r"ui\d*-", stem): return "ui"
    if stem.startswith("contact-sheet") or stem.endswith("-contact"): return "contact-sheet"
    if Path(name).suffix in CODE: return "shared-lib"
    if stem.startswith("mem-") or stem in ("jumi-photo", "jumi-play", "jumi-toy", "og-jumi"): return "photo"
    return "misc"

def license_of(rel: str, cat: str) -> str:
    low = rel.lower()
    if "lyria" in low: return "lyria-excluded-from-pack"
    if "/meow/" in low and "synth" not in low: return "real-recording-identity"
    if cat in ("photo",): return "real-photo-identity"
    if cat == "jumi": return "jumi-limited"
    if cat == "world-plan": return "repo-mit (engine attribution in game README)"
    return "cc-by-4.0"

def tags_of(name: str, cat: str) -> list:
    stem = Path(name).stem.lower()
    toks = [t for t in re.split(r"[-_]", stem) if t and not t.isdigit()]
    tags = set(toks) | {cat}
    for t in toks:
        base = re.sub(r"\d+$", "", t)
        if base in ZH: tags.update(ZH[base].split())
        if t in ZH: tags.update(ZH[t].split())
    return sorted(tags)

def sha16(p: Path) -> str:
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""): h.update(chunk)
    return h.hexdigest()[:16]

def usage_map() -> dict:
    """掃所有 html/js/css/md 文字，找素材檔名被誰引用（used_by）。"""
    used = {}
    text_files = []
    for pat in ("games/**/*.html", "games/**/*.js", "*.html", "asset-pack/*.html",
                "functions/**/*.js", "arena/*.html", "adopt/*.html", "can-cup/*.html",
                "assets/*.js"):
        text_files += list(ROOT.glob(pat))
    for tf in text_files:
        if tf.name in ("bundle.js",) or tf.name.endswith(".min.js"): continue
        try:
            if tf.stat().st_size > 2_000_000: continue
            txt = tf.read_text(encoding="utf-8", errors="ignore")
        except OSError: continue
        owner = tf.parent.name or "root"
        if owner == "_lib": owner = "api-lib"
        if owner == "jumi-games": owner = "homepage"
        for m in re.findall(r"assets/([A-Za-z0-9_./-]+\.(?:png|webp|jpg|jpeg|gif|svg|mp3|wav|ogg|js|css))", txt):
            used.setdefault("assets/" + m, set()).add(owner)
        # 動態拼路徑 sprites/' + stem + '.webp'：引號包住、且真的是 sprite 檔名的 stem 就是真引用
        # （舊版不算，害一堆在用的 sprite 被報成躺著）
        if "sprites" in txt:
            for stem in re.findall(r"['\"]([a-z][a-z0-9-]*)(?:\.(?:webp|png|gif))?['\"]", txt):
                for ext in (".webp", ".png", ".gif"):
                    rel = "assets/sprites/" + stem + ext
                    if (ROOT / rel).exists():
                        used.setdefault(rel, set()).add(owner)
    return {k: sorted(v) for k, v in used.items()}

def load_meta() -> dict:
    meta = {}
    if META_DIR.exists():
        for f in META_DIR.glob("*.json"):
            try:
                d = json.loads(f.read_text(encoding="utf-8"))
                meta[d["path"]] = d
            except Exception: pass
    return meta

def scan() -> dict:
    used = usage_map(); meta = load_meta(); items = []
    for d in SCAN_DIRS:
        base = ROOT / d
        if not base.exists(): continue
        for p in sorted(base.rglob("*")):
            if not p.is_file(): continue
            rel = p.relative_to(ROOT).as_posix()
            if rel.startswith("assets/vault/"): continue
            if d == "games" and p.name not in ("plan.json", "brief.json"): continue
            if d == "assets" and p.suffix.lower() not in MEDIA | CODE: continue
            if "node_modules" in rel or "/engine/" in rel: continue
            cat = category_of(rel, p.name)
            m = meta.get(rel, {})
            items.append({
                "id": rel, "name": p.name, "category": m.get("category", cat),
                "tags": sorted(set(tags_of(p.name, cat)) | set(m.get("tags", []))),
                "bytes": p.stat().st_size, "sha256_16": sha16(p),
                "license": m.get("license", license_of(rel, cat)),
                "source": m.get("source", "in-repo"),
                "url": "https://jumi-games.pages.dev/" + rel,
                "used_by": used.get(rel, []),
            })
    by_hash = {}
    for it in items: by_hash.setdefault(it["sha256_16"], []).append(it["id"])
    dupes = {h: v for h, v in by_hash.items() if len(v) > 1}
    cats = {}
    for it in items: cats[it["category"]] = cats.get(it["category"], 0) + 1
    catalog = {
        "vault": "jumi-asset-vault", "version": 1,
        "note": "生成一次存進來跨遊戲重用。新遊戲先 suggest，找不到才生成，生成完 import。",
        "total": len(items), "categories": dict(sorted(cats.items())),
        "used": sum(1 for i in items if i["used_by"]),
        "idle": sum(1 for i in items if not i["used_by"]),
        "duplicate_groups": len(dupes), "duplicates": dupes,
        "items": items,
    }
    VAULT.mkdir(parents=True, exist_ok=True)
    CATALOG.write_text(json.dumps(catalog, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return catalog

def load_catalog() -> dict:
    if not CATALOG.exists(): return scan()
    return json.loads(CATALOG.read_text(encoding="utf-8"))

def score(it, terms):
    hay = (it["id"] + " " + " ".join(it["tags"]) + " " + it["category"]).lower()
    s = sum(3 if t in it["tags"] else 1 for t in terms if t.lower() in hay)
    return s

def cmd_search(args):
    cat = load_catalog(); terms = args.terms
    hits = [(score(i, terms), i) for i in cat["items"]]
    hits = sorted([h for h in hits if h[0] > 0], key=lambda x: -x[0])[: args.limit]
    for s, i in hits:
        print(f"[{s}] {i['id']}  ({i['category']}, {i['bytes']//1024}KB, 用過:{','.join(i['used_by']) or '沒'})")
    print(f"-- {len(hits)} 件 / 存庫共 {cat['total']} 件")
    return 0 if hits else 1

def cmd_suggest(args):
    cat = load_catalog()
    terms = [t for t in re.split(r"[\s,，、]+", args.brief) if t]
    ranked = []
    NON_REUSABLE = {"cover", "contact-sheet", "photo", "promo"}  # 封面/照片不是玩法素材
    for i in cat["items"]:
        if i["category"] in NON_REUSABLE: continue
        s = score(i, terms)
        if s == 0: continue
        # 躺著沒用優先救活 +2；已被用過證明能跑 +1。兩邊都比新生成便宜
        ranked.append((s + (1 if i["used_by"] else 2), i))
    ranked.sort(key=lambda x: -x[0])
    seen_cat = {}
    picked = []
    for s, i in ranked:  # 每分類最多 4 件，避免全是同一種
        if seen_cat.get(i["category"], 0) >= 4: continue
        seen_cat[i["category"]] = seen_cat.get(i["category"], 0) + 1
        picked.append((s, i))
        if len(picked) >= args.limit: break
    for s, i in picked:
        print(f"[{s}] {i['id']}  ({i['category']}, {i['license']}, 用過:{','.join(i['used_by']) or '沒'})")
        print(f"     {i['url']}")
    print(f"-- brief「{args.brief}」命中 {len(ranked)} 件，挑 {len(picked)} 件。先用這些，缺的才生成，生成完 import 入庫。")
    return 0

def cmd_import(args):
    src = Path(args.src).expanduser()
    if not src.exists(): print(f"FAIL 來源不存在 {src}"); return 1
    cat = load_catalog()
    if src.is_file():
        h = sha16(src)
        for i in cat["items"]:
            if i["sha256_16"] == h:
                print(f"DUPLICATE 已在庫：{i['id']}（{i['url']}）直接重用，不要再存一份"); return 2
        dest_dir = ROOT / "assets" / ("worlds" if args.category == "world" else "sprites")
        if args.category in ("texture", "music", "meow"):
            dest_dir = ROOT / "assets" / {"texture": "textures", "music": "music", "meow": "meow"}[args.category]
        dest_dir.mkdir(parents=True, exist_ok=True)
        dest = dest_dir / (args.name or src.name)
        if dest.exists(): print(f"FAIL 目標已存在 {dest.relative_to(ROOT)}，換 --name"); return 1
        shutil.copy2(src, dest); rel = dest.relative_to(ROOT).as_posix()
    else:  # 目錄（3D 世界匯出、pixelcore 專案）整包入庫
        name = args.name or src.name
        dest = ROOT / "assets" / "worlds" / name
        if dest.exists(): print(f"FAIL 世界已存在 {dest.relative_to(ROOT)}"); return 1
        shutil.copytree(src, dest, ignore=shutil.ignore_patterns("node_modules", ".git"))
        rel = dest.relative_to(ROOT).as_posix()
        files = [p for p in dest.rglob("*") if p.is_file()]
        print(f"入庫目錄 {rel}：{len(files)} 檔 {sum(p.stat().st_size for p in files)//1024}KB")
    META_DIR.mkdir(parents=True, exist_ok=True)
    meta = {"path": rel, "category": args.category,
            "tags": [t for t in re.split(r"[,，\s]+", args.tags or "") if t],
            "source": args.source or "import", "license": args.license or "cc-by-4.0"}
    (META_DIR / (re.sub(r"[^A-Za-z0-9]+", "-", rel) + ".json")).write_text(
        json.dumps(meta, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    c = scan()
    print(f"OK 入庫 {rel}，存庫共 {c['total']} 件。URL: https://jumi-games.pages.dev/{rel}")
    return 0

def cmd_check(args):
    c = scan(); problems = []
    for i in c["items"]:
        if not (ROOT / i["id"]).exists(): problems.append(f"遺失 {i['id']}")
        if i["bytes"] > 2_000_000: problems.append(f"超大 {i['id']} {i['bytes']//1024}KB（手機載入痛，先壓）")
        if not i["license"]: problems.append(f"無授權標記 {i['id']}")
    print(f"存庫 {c['total']} 件：被引用 {c['used']}、躺著沒用 {c['idle']}、重複組 {c['duplicate_groups']}")
    print("分類：" + " ".join(f"{k}={v}" for k, v in c["categories"].items()))
    for h, v in list(c["duplicates"].items())[:10]: print("重複:", " = ".join(v))
    idle_by_cat = {}
    for i in c["items"]:
        if not i["used_by"]: idle_by_cat[i["category"]] = idle_by_cat.get(i["category"], 0) + 1
    print("躺著沒用（下款先救這些）：" + " ".join(f"{k}={v}" for k, v in sorted(idle_by_cat.items(), key=lambda x: -x[1])))
    for p in problems: print("WARN", p)
    print("CHECK PASS" if not any(p.startswith("遺失") for p in problems) else "CHECK FAIL")
    return 0 if not any(p.startswith("遺失") for p in problems) else 1

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("scan")
    s = sub.add_parser("search"); s.add_argument("terms", nargs="+"); s.add_argument("--limit", type=int, default=30)
    s = sub.add_parser("suggest"); s.add_argument("--brief", required=True); s.add_argument("--limit", type=int, default=12)
    s = sub.add_parser("import"); s.add_argument("src"); s.add_argument("--category", default="prop")
    s.add_argument("--tags", default=""); s.add_argument("--source", default=""); s.add_argument("--license", default=""); s.add_argument("--name", default="")
    sub.add_parser("check")
    args = ap.parse_args()
    if args.cmd == "scan":
        c = scan(); print(f"scan OK：{c['total']} 件，被引用 {c['used']}，躺著 {c['idle']}，重複組 {c['duplicate_groups']} -> {CATALOG.relative_to(ROOT)}"); return 0
    return {"search": cmd_search, "suggest": cmd_suggest, "import": cmd_import, "check": cmd_check}[args.cmd](args)

if __name__ == "__main__":
    sys.exit(main())
