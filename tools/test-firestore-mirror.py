#!/usr/bin/env python3
"""firestore_mirror 離線測試：文件組裝、sha256、摘要，不碰網路。"""
import hashlib
import importlib.util
import pathlib
import sys

spec = importlib.util.spec_from_file_location(
    "firestore_mirror", pathlib.Path(__file__).with_name("firestore_mirror.py"))
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

payload = {"ok": True, "pool": 42, "total_presses": 7, "name": "焗米"}
doc, digest = mod.build_document(
    "https://example.invalid/api/button", payload, "2026-12-21T00:00:00Z")
fields = doc["fields"]
assert fields["payload_sha256"]["stringValue"] == digest
text = fields["payload_json"]["stringValue"]
assert hashlib.sha256(text.encode("utf-8")).hexdigest() == digest
assert '"pool":42' in text and "焗米" in text  # canonical、保留中文
# key 順序不影響 digest（canonical sort_keys）
_, digest2 = mod.build_document(
    "https://example.invalid/api/button",
    {"name": "焗米", "total_presses": 7, "pool": 42, "ok": True},
    "2026-12-21T00:00:00Z")
assert digest == digest2
assert mod.summary_of("button", payload) == {"pool": 42, "total_presses": 7}
assert mod.summary_of("seat", {"occupied": False, "total_sits": 1}) == {
    "occupied": False, "total_sits": 1}
assert mod.summary_of("ugc_list", {"games": [{}, {}, {}]}) == {"approved_games": 3}
assert mod.summary_of("ugc_list", {}) == {"approved_games": None}
# 文件不得夾帶密鑰欄位
assert set(fields) == {"source_url", "synced_at", "payload_sha256", "payload_json"}
print("test-firestore-mirror: PASS")
sys.exit(0)
