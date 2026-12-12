#!/usr/bin/env python3
"""Single source of truth for work count. Run after adding/removing homepage cards.
Counts cards in index.html, writes count.json, syncs hardcoded numbers in
index.html / en/index.html / README.md. Marketing templates use {{count}}."""
import re, json, pathlib, datetime
root = pathlib.Path(__file__).resolve().parent.parent
zh = (root/'index.html').read_text()
count = zh.count('class="card')
en_count = (root/'en/index.html').read_text().count('class="card')
(root/'count.json').write_text(json.dumps(
  {"works": count, "en_cards": en_count,
   "updated": datetime.date.today().isoformat(),
   "source": "index.html .card count"}, ensure_ascii=False, indent=2)+"\n")
def sync(path, subs):
    p=root/path; s=p.read_text(); o=s
    for pat,repl in subs: s=re.sub(pat,repl,s,count=1 if 'stats' in pat else 0)
    if s!=o: p.write_text(s); print("synced",path)
sync('index.html',[(r'\d+ 個作品',f'{count} 個作品'),(r'\d+ 個免費作品',f'{count} 個免費作品'),
                   (r'\d+ 個免費網頁作品',f'{count} 個免費網頁作品')])
sync('en/index.html',[(r'\d+ works',f'{count} works'),
  (r'\d+ free works',f'{count} free works'),
  (r'\d+ free browser works',f'{count} free browser works'),
  (r'\d+ Free Browser Games',f'{count} Free Browser Games'),
  (r'<p class="stats">[^<]*</p>',f'<p class="stats">{count} works: games, interactive toys, comics &amp; stickers · phone &amp; desktop, no download</p>')])
sync('README.md',[(r'\*\*\d+ 款免費網頁作品\*\*',f'**{count} 款免費網頁作品**')])
print(f"works={count} en_cards={en_count}")
