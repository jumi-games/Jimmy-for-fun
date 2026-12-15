#!/usr/bin/env python3
"""IndexNow submitter (Bing/Yandex/Naver/Seznam share the protocol).

Free, no account: ownership is proven by the key file at the site root
(<key>.txt whose body is the key). Submits every sitemap URL so new
games get crawled without waiting for a sitemap re-read.

Usage:
  python3 tools/indexnow_submit.py --dry-run   # print payload, no POST
  python3 tools/indexnow_submit.py             # POST to api.indexnow.org
  python3 tools/indexnow_submit.py --changed   # only URLs whose sitemap
                                               # lastmod is today (Taipei)
Exit 0 on HTTP 200/202 (accepted), 1 otherwise.
"""
import datetime
import json
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = "jumi-games.pages.dev"
BASE = f"https://{HOST}"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def find_key():
    for name in os.listdir(ROOT):
        if re.fullmatch(r"[0-9a-f]{32}\.txt", name):
            body = open(os.path.join(ROOT, name), encoding="utf-8").read().strip()
            if body == name[:-4]:
                return body
    raise SystemExit("indexnow: no valid <key>.txt at repo root")


def sitemap_urls(changed_only):
    today = datetime.datetime.now(
        datetime.timezone(datetime.timedelta(hours=8))).date().isoformat()
    urls = []
    for u in ET.parse(os.path.join(ROOT, "sitemap.xml")).getroot() \
            .findall("s:url", NS):
        loc = u.findtext("s:loc", namespaces=NS)
        lastmod = u.findtext("s:lastmod", default="", namespaces=NS)
        if loc and (not changed_only or lastmod == today):
            urls.append(loc)
    return urls


def main():
    dry = "--dry-run" in sys.argv
    changed = "--changed" in sys.argv
    key = find_key()
    urls = sitemap_urls(changed)
    if not urls:
        print("indexnow: 0 URLs to submit (nothing changed today)")
        return 0
    payload = {"host": HOST, "key": key,
               "keyLocation": f"{BASE}/{key}.txt", "urlList": urls}
    print(f"indexnow: {len(urls)} URLs, keyLocation={payload['keyLocation']}")
    if dry:
        print(json.dumps({**payload, "urlList": urls[:3] + ["..."]},
                         ensure_ascii=False, indent=2))
        return 0
    req = urllib.request.Request(
        "https://api.indexnow.org/indexnow",
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json; charset=utf-8",
                 "User-Agent": "jumi-games-indexnow/1.0 "
                               "(+https://jumi-games.pages.dev/embed/)"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print(f"indexnow: HTTP {r.status} {r.read().decode()[:200]}")
            return 0 if r.status in (200, 202) else 1
    except urllib.error.HTTPError as e:
        print(f"indexnow: HTTP {e.code} {e.read().decode()[:300]}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
