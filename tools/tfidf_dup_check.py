#!/usr/bin/env python3
"""TF-IDF 換皮查重閘門 — 純標準庫、確定性、無網路。

設計（為什麼分兩種模式）:
  文案相似 != 玩法相似。首頁既有卡片裡本來就有同系列作品
  （漫畫連載、直播間姊妹作……）相似度 > 0.5，若 CI 直接 fail，
  每次 push 都會被歷史包袱擋下，閘門只會被關掉。所以:

  * 預設（報告模式）: 全站配對報告，exit 0。tools/ci_check.py
    預設把 > 門檻的既有對子列 WARN 供人工複查，不擋 build。
  * 嚴格模式（新遊戲上架前）: --strict（全站有任一對 > 門檻即
    exit 1），或 --check-text / --check-file / --check-slug
    （單張新卡 vs 既有卡，最高相似 > 門檻即 exit 1）。
    ci_check.py 對應開關: --strict-dup 或環境變數 JUMI_DUP_STRICT=1。

  > 門檻只觸發人工複查「玩法是否真的不同」，不自動判死；
  文案寫得像但玩法不同，改文案或在 PR 說明即可。

方法: 首頁 index.html 卡片（data-search + 卡片文字），char 2-3 gram，
df>=2 詞彙，log TF * smoothed IDF，L2 正規化後 cosine。
同輸入必同輸出（排序以 -相似度、標題、href 為鍵，無隨機成分）。

用法:
  python3 tools/tfidf_dup_check.py                  # 全站報告，exit 0
  python3 tools/tfidf_dup_check.py --strict         # 任一對 >0.5 -> exit 1
  python3 tools/tfidf_dup_check.py --check-text "標題 一句話玩法描述"
  python3 tools/tfidf_dup_check.py --check-file new-card.txt
  python3 tools/tfidf_dup_check.py --check-slug games/racing/
  python3 tools/tfidf_dup_check.py --threshold 0.6 --json out.json
  python3 tools/tfidf_dup_check.py --root /path/to/repo   # 預設自動偵測

Exit codes: 0 = 通過/報告完成，1 = 嚴格或單卡查重超門檻，
2 = 用法錯誤（找不到卡、檔案不存在、卡片太少）。
"""
import argparse
import json
import math
import pathlib
import re
import sys
import time
from collections import Counter

DEFAULT_THRESHOLD = 0.5


def default_root():
    """Repo 根 = 本檔所在 tools/ 的上一層（不寫死絕對路徑）。"""
    return pathlib.Path(__file__).resolve().parent.parent


def load_cards(root):
    """讀首頁卡片 -> (docs, titles, hrefs)，順序即首頁順序。"""
    html = (pathlib.Path(root) / "index.html").read_text(encoding="utf-8")
    cards = re.findall(
        r'<a class="card" href="([^"]+)"[^>]*data-search="([^"]*)"[^>]*>(.*?)</a>',
        html, re.S)
    docs, titles, hrefs = [], [], []
    for href, search, body in cards:
        text = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", body)).strip()
        title = re.search(r"<h3>(.*?)</h3>", body, re.S)
        titles.append(re.sub(r"<[^>]+>", "", title.group(1)).strip()
                      if title else href)
        hrefs.append(href)
        docs.append((search + " " + text).lower())
    return docs, titles, hrefs


def ngrams(text):
    text = re.sub(r"[^0-9a-z\u4e00-\u9fff]", "", text.lower())
    return [text[i:i + n] for n in (2, 3)
            for i in range(len(text) - n + 1)]


def build(docs):
    """df>=2 索引 -> (idf, vec_fn, doc_vecs)。"""
    doc_tokens = [ngrams(d) for d in docs]
    df = Counter(tok for toks in doc_tokens for tok in set(toks))
    vocab = {k: v for k, v in df.items() if v >= 2}
    n = len(docs)
    idf = {k: math.log((n + 1) / (v + 1)) + 1 for k, v in vocab.items()}

    def vec(tokens):
        counts = Counter(t for t in tokens if t in idf)
        v = {k: math.log1p(c) * idf[k] for k, c in counts.items()}
        norm = math.sqrt(sum(x * x for x in v.values())) or 1.0
        return {k: x / norm for k, x in v.items()}

    return idf, vec, [vec(t) for t in doc_tokens]


def cosine(a, b):
    if len(a) > len(b):
        a, b = b, a
    return sum(x * b.get(k, 0.0) for k, x in a.items())


def analyze(root, threshold=DEFAULT_THRESHOLD):
    """全站配對分析（ci_check.py import 用）。回傳 dict:

    cards/vocab/pairs/max/p99/median/over_threshold（>threshold 對數）/
    over_pairs: [(sim, title_a, href_a, title_b, href_b), ...] 依
    相似度降序、標題/href 升序（確定性）/ top_pairs 同格式前 10 對。
    """
    docs, titles, hrefs = load_cards(root)
    idf, _vec, vecs = build(docs)
    pairs = []
    for i in range(len(vecs)):
        for j in range(i + 1, len(vecs)):
            pairs.append((cosine(vecs[i], vecs[j]),
                          titles[i], hrefs[i], titles[j], hrefs[j]))
    pairs.sort(key=lambda p: (-p[0], p[1], p[2], p[3], p[4]))
    sims = [p[0] for p in pairs]
    over = [p for p in pairs if p[0] > threshold]
    return {
        "cards": len(docs),
        "vocab": len(idf),
        "pairs": len(pairs),
        "max": sims[0] if sims else 0.0,
        "p99": sims[len(sims) // 100] if sims else 0.0,
        "median": sims[len(sims) // 2] if sims else 0.0,
        "threshold": threshold,
        "over_threshold": len(over),
        "over_pairs": over,
        "top_pairs": pairs[:10],
        "over_035": sum(1 for s in sims if s > 0.35),
    }


def check_one(root, query_text=None, slug=None, threshold=DEFAULT_THRESHOLD):
    """單張卡 vs 既有卡 -> (label, [(sim, title, href), ...] 降序)。
    slug 找不到時 raise KeyError。"""
    docs, titles, hrefs = load_cards(root)
    _idf, vec, vecs = build(docs)
    if slug is not None:
        if slug not in hrefs:
            raise KeyError(slug)
        i = hrefs.index(slug)
        qv, label, skip = vecs[i], f"{titles[i]} ({hrefs[i]})", i
    else:
        qv, label, skip = vec(ngrams(query_text or "")), "新卡文案", -1
    sims = [(cosine(qv, v), titles[j], hrefs[j])
            for j, v in enumerate(vecs) if j != skip]
    sims.sort(key=lambda p: (-p[0], p[1], p[2]))
    return label, sims


def main(argv=None):
    ap = argparse.ArgumentParser(
        description="TF-IDF 換皮查重：預設報告 exit 0；--strict 或單卡"
                    "查重（--check-*）超門檻 exit 1，觸發人工複查。")
    ap.add_argument("--root", default=None,
                    help="repo 根目錄（預設：本檔 tools/ 的上一層）")
    ap.add_argument("--threshold", type=float, default=DEFAULT_THRESHOLD,
                    help="相似度門檻（預設 0.5）")
    ap.add_argument("--strict", action="store_true",
                    help="嚴格模式：全站任一對 > 門檻即 exit 1"
                         "（新遊戲上架前用；既有同系列對子也會擋，"
                         "單張新卡請改用 --check-text/--check-file）")
    ap.add_argument("--check-text", default=None,
                    help="新卡文案（標題+一句話描述），最高相似"
                         " > 門檻 exit 1")
    ap.add_argument("--check-file", default=None,
                    help="新卡文案檔案（UTF-8 純文字），同 --check-text")
    ap.add_argument("--check-slug", default=None,
                    help="既有卡 href，如 games/racing/，同上查重")
    ap.add_argument("--json", default=None, help="報告同時寫 JSON 到此路徑")
    args = ap.parse_args(argv)

    root = pathlib.Path(args.root).resolve() if args.root else default_root()
    if not (root / "index.html").is_file():
        print(f"找不到 {root}/index.html（--root 指錯？）")
        return 2

    query_text = args.check_text
    if args.check_file:
        p = pathlib.Path(args.check_file)
        if not p.is_file():
            print(f"找不到文案檔: {args.check_file}")
            return 2
        query_text = p.read_text(encoding="utf-8")

    t0 = time.time()
    if query_text is not None or args.check_slug:
        try:
            label, sims = check_one(root, query_text=query_text,
                                    slug=args.check_slug,
                                    threshold=args.threshold)
        except KeyError:
            print(f"找不到卡: {args.check_slug}")
            return 2
        print(f"查重: {label}，門檻 {args.threshold}")
        for s, t, href in sims[:5]:
            print(f"  {s:.3f} {t} {href}")
        if sims and sims[0][0] > args.threshold:
            print(f"FAIL: 最高相似 {sims[0][0]:.3f} > {args.threshold}，"
                  "人工複查玩法是否真不同（文案相似 != 玩法相似）")
            return 1
        print("PASS: 未超過門檻")
        return 0

    r = analyze(root, threshold=args.threshold)
    if r["cards"] < 2:
        print(f"卡片太少無法查重: cards={r['cards']}")
        return 2
    print(f"cards={r['cards']} vocab(df>=2)={r['vocab']} "
          f"build={time.time() - t0:.2f}s")
    print(f"pairs={r['pairs']} max={r['max']:.3f} "
          f"p99={r['p99']:.3f} median={r['median']:.3f}")
    print("最像的10對 (換皮嫌疑榜):")
    for s, a, ha, b, hb in r["top_pairs"]:
        print(f"  {s:.3f} {a} ({ha})  <->  {b} ({hb})")
    print(f"sim>0.35 pairs: {r['over_035']}  "
          f"sim>{args.threshold}: {r['over_threshold']}")
    if args.json:
        pathlib.Path(args.json).write_text(json.dumps(
            {"cards": r["cards"], "vocab": r["vocab"], "pairs": r["pairs"],
             "max": round(r["max"], 3), "threshold": args.threshold,
             "over_threshold": r["over_threshold"],
             "over_035": r["over_035"],
             "top_pairs": [[round(s, 3), a, ha, b, hb]
                           for s, a, ha, b, hb in r["top_pairs"]]},
            ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"json -> {args.json}")
    if args.strict and r["over_threshold"]:
        print(f"FAIL(strict): {r['over_threshold']} 對 > {args.threshold}，"
              "人工複查後再上架")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
