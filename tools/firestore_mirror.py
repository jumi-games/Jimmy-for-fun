#!/usr/bin/env python3
"""Firestore 備援鏡像：把主站公開狀態快照同步到 Cloud Firestore。

用途：Cloudflare D1 / Pages 掛掉時，Firestore 還留著最後一份公開狀態
（全網按鈕、博愛座、已過審投稿清單），可拿來對帳或重建排行榜。
只鏡像公開 API 回應，不碰投稿 html、ip_hash、token 或任何密鑰。

用法：
  JUMI_GCP_PROJECT=<project-id> python3 tools/firestore_mirror.py
  JUMI_GCP_PROJECT=<project-id> python3 tools/firestore_mirror.py --dry-run

認證：呼叫本機已登入的 gcloud 取短效 access token（不落地、不印出）。
Firestore 文件：jumi_mirror/{button,seat,ugc_list}，每份含
source_url、synced_at、payload_sha256、payload_json（原始回應字串）。
寫入後立刻讀回並比對 sha256，不一致就 exit 1（不假裝同步成功）。

成本：Firestore free tier（asia-east1）每日免費額度遠大於本工具用量
（每次 3 寫 + 3 讀）；專案無 billing，超額只會失敗、不會扣款。
排程建議：每日或每小時跑一次即可，狀態是快照不是即時同步。
"""
import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone

BASE_URL = os.environ.get("JUMI_BASE_URL", "https://jumi-games.pages.dev")
COLLECTION = "jumi_mirror"
SOURCES = {
    "button": "/api/button",
    "seat": "/api/seat",
    "ugc_list": "/api/ugc/list?limit=50",
}
# Cloudflare 會擋 python-urllib 預設 UA（error 1010），表明身分並用瀏覽器相容 UA
USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126 Safari/537.36 jumi-firestore-mirror"
)


def canonical_json(payload):
    return json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def build_document(source_url, payload, synced_at):
    """公開 API payload -> Firestore REST 文件（純函數，可離線測）。"""
    text = canonical_json(payload)
    digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
    return {
        "fields": {
            "source_url": {"stringValue": source_url},
            "synced_at": {"timestampValue": synced_at},
            "payload_sha256": {"stringValue": digest},
            "payload_json": {"stringValue": text},
        }
    }, digest


def summary_of(doc_name, payload):
    """給人看的摘要數字，只取公開欄位，缺欄位就少印不亂猜。"""
    if doc_name == "button":
        return {"pool": payload.get("pool"), "total_presses": payload.get("total_presses")}
    if doc_name == "seat":
        return {"occupied": payload.get("occupied"), "total_sits": payload.get("total_sits")}
    if doc_name == "ugc_list":
        games = payload.get("games")
        return {"approved_games": len(games) if isinstance(games, list) else None}
    return {}


def http_json(method, url, body=None, token=None):
    data = json.dumps(body).encode("utf-8") if body is not None else None
    headers = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    if data is not None:
        headers["Content-Type"] = "application/json"
    if token:
        headers["Authorization"] = "Bearer " + token
    # Cloudflare 偶爾直接斷線（RemoteDisconnected）；GET 與同文件 PATCH
    # 都是冪等，重試安全。4xx 是真錯誤不重試，5xx/斷線退避重試 3 次。
    last_err = None
    for attempt in range(3):
        req = urllib.request.Request(url, data=data, method=method, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return resp.status, json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code < 500:
                raise
            last_err = e
        except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
            last_err = e
        if attempt < 2:
            time.sleep(2 * (attempt + 1))
    raise last_err


def fetch_public(path):
    status, payload = http_json("GET", BASE_URL + path)
    if status != 200 or not isinstance(payload, dict) or payload.get("ok") is not True:
        raise RuntimeError(f"公開 API 異常 {path}: http={status} ok={payload.get('ok') if isinstance(payload, dict) else '?'}")
    return payload


def gcloud_token():
    candidates = [
        os.environ.get("GCLOUD_BIN"),
        os.path.expanduser("~/workspace/tools/google-cloud-sdk/bin/gcloud"),
        shutil.which("gcloud"),
    ]
    for cand in candidates:
        if cand and os.path.exists(cand):
            out = subprocess.run(
                [cand, "auth", "print-access-token"],
                capture_output=True, text=True, timeout=60, check=True,
            )
            token = out.stdout.strip()
            if token:
                return token
    raise RuntimeError("找不到已登入的 gcloud，無法取得 access token")


def firestore_url(project, doc_name):
    return (
        "https://firestore.googleapis.com/v1/projects/"
        f"{project}/databases/(default)/documents/{COLLECTION}/{doc_name}"
    )


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dry-run", action="store_true", help="只抓公開 API 組文件，不寫 Firestore")
    ap.add_argument("--project", default=os.environ.get("JUMI_GCP_PROJECT", ""))
    args = ap.parse_args(argv)
    if not args.dry_run and not args.project:
        print("FAIL: 需要 --project 或環境變數 JUMI_GCP_PROJECT", file=sys.stderr)
        return 2

    synced_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    docs = {}
    for name, path in SOURCES.items():
        payload = fetch_public(path)
        doc, digest = build_document(BASE_URL + path, payload, synced_at)
        docs[name] = (doc, digest, summary_of(name, payload))

    if args.dry_run:
        print(json.dumps(
            {"dry_run": True, "synced_at": synced_at,
             "docs": {n: {"sha256": d, **s} for n, (_, d, s) in docs.items()}},
            ensure_ascii=False, indent=2))
        return 0

    token = gcloud_token()
    results = {}
    for name, (doc, digest, summary) in docs.items():
        url = firestore_url(args.project, name)
        try:
            http_json("PATCH", url, body=doc, token=token)
            _, back = http_json("GET", url, token=token)
        except urllib.error.HTTPError as e:
            print(f"FAIL: Firestore {name} http={e.code} {e.read().decode('utf-8', 'replace')[:300]}",
                  file=sys.stderr)
            return 1
        fields = back.get("fields", {})
        back_digest = fields.get("payload_sha256", {}).get("stringValue")
        back_text = fields.get("payload_json", {}).get("stringValue", "")
        recomputed = hashlib.sha256(back_text.encode("utf-8")).hexdigest()
        if back_digest != digest or recomputed != digest:
            print(f"FAIL: Firestore {name} 讀回 sha256 不一致 "
                  f"wrote={digest} stored={back_digest} recomputed={recomputed}", file=sys.stderr)
            return 1
        results[name] = {
            "sha256": digest,
            "update_time": back.get("updateTime"),
            **summary,
        }
    print(json.dumps(
        {"ok": True, "collection": COLLECTION, "synced_at": synced_at, "docs": results},
        ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
