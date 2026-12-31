#!/usr/bin/env python3
"""Auto-generate sitemap.xml — scan pages, never hand-edit. Run before push."""
import os, glob, datetime
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://jumi-games.pages.dev'
os.chdir(ROOT)
paths = ['index.html', 'en/index.html', 'en/one-sentence/index.html']
paths += sorted(glob.glob('games/*/index.html'))
paths += sorted(glob.glob('comics/*/index.html'))
paths += sorted(p for p in glob.glob('lab/*/index.html') if not p.startswith(('lab/cat-virus/','lab/blood/')))
paths += sorted(p for p in glob.glob('*/index.html')
                if not p.startswith(('en/', 'games/', 'comics/', 'functions/', 'jumi3d-demo/', 'sprite-demo/')))
seen, urls = set(), []
for p in paths:
    rel = p[:-len('index.html')]
    if rel in seen: continue
    seen.add(rel)
    lastmod = datetime.date.fromtimestamp(os.path.getmtime(p)).isoformat()
    prio = '1.0' if rel == '' else '0.8' if rel.startswith('games/') else '0.6'
    urls.append(f'  <url><loc>{BASE}/{rel}</loc><lastmod>{lastmod}</lastmod><priority>{prio}</priority></url>')
out = ('<?xml version="1.0" encoding="UTF-8"?>\n'
       '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
       + '\n'.join(urls) + '\n</urlset>\n')
open('sitemap.xml', 'w', encoding='utf-8').write(out)
print(f'sitemap: {len(urls)} urls')
