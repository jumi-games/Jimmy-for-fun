#!/usr/bin/env python3
"""Internal card count for tooling checks only (count.json).
Public copy must NOT state a work count (2026-12-17 boss order: numbers go
stale, say 一堆 instead). This script never writes numbers into copy."""
import re, json, pathlib, datetime
root = pathlib.Path(__file__).resolve().parent.parent
zh = (root/'index.html').read_text()
count = zh.count('class="card')
en_count = (root/'en/index.html').read_text().count('class="card')
(root/'count.json').write_text(json.dumps(
  {"works": count, "en_cards": en_count,
   "updated": datetime.date.today().isoformat(),
   "source": "index.html .card count"}, ensure_ascii=False, indent=2)+"\n")
print(f"works={count} en_cards={en_count}")
