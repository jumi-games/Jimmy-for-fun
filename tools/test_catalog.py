#!/usr/bin/env python3
"""catalog.json tests: schema negative cases + real-repo consistency +
deterministic >=20-record sample cross-check against source pages.

Negative cases are the point (設計 §6): a catalog missing a required
field must fail loudly, never generate partial discovery surfaces.
"""
import copy
import json
import pathlib
import subprocess
import sys
import tempfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import catalog as catalog_mod  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent


def load():
    return json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))


def expect_error(data, needle, label):
    errors = catalog_mod.validate_schema(data)
    assert any(needle in e for e in errors), \
        f"{label}: expected error containing {needle!r}, got {errors}"


def main():
    data = load()
    assert catalog_mod.validate_schema(data) == [], \
        catalog_mod.validate_schema(data)
    assert catalog_mod.check_consistency(data, ROOT) == [], \
        catalog_mod.check_consistency(data, ROOT)

    # --- negative: missing required fields must error, naming the field
    for field in catalog_mod.REQUIRED:
        bad = copy.deepcopy(data)
        del bad["games"][0][field]
        expect_error(bad, field, f"missing {field}")
    # --- negative: empty author / unknown without none-found source
    bad = copy.deepcopy(data)
    bad["games"][0]["author"] = ""
    expect_error(bad, "author", "empty author")
    bad = copy.deepcopy(data)
    bad["games"][0]["author"] = "unknown"
    bad["games"][0]["author_source"] = "trust me"
    expect_error(bad, "none-found", "unknown author without source")
    # --- negative: duplicate slug, bad status/kind/date/url, unsorted
    bad = copy.deepcopy(data)
    bad["games"][1]["slug"] = bad["games"][0]["slug"]
    expect_error(bad, "duplicate", "duplicate slug")
    bad = copy.deepcopy(data)
    bad["games"][0]["status"] = "archived"
    expect_error(bad, "status", "bad status")
    # --- negative: author confidence / held / listed-external / card
    bad = copy.deepcopy(data)
    bad["games"][0]["author"] = "某人"
    bad["games"][0]["author_confidence"] = "unknown"
    bad["games"][0]["author_source"] = "dispatch:guess"
    expect_error(bad, "confirmed", "named author without confirmed")
    bad = copy.deepcopy(data)
    bad["games"][0]["author"] = "某人"
    bad["games"][0]["author_confidence"] = "confirmed"
    bad["games"][0]["author_source"] = "trust me"
    expect_error(bad, "page:/dispatch:", "confirmed without evidence type")
    held = next((e for e in data["games"] if e["status"] == "held"), None)
    if held:
        bad = copy.deepcopy(data)
        next(e for e in bad["games"]
             if e["slug"] == held["slug"]).pop("status_reason", None)
        expect_error(bad, "status_reason", "held without reason")
    listed = next(e for e in data["games"] if e.get("card"))
    bad = copy.deepcopy(data)
    next(e for e in bad["games"]
         if e["slug"] == listed["slug"])["card"] = None
    expect_error(bad, "requires card", "listed without card")
    bad = copy.deepcopy(data)
    bad["games"][0]["kind"] = "comic"
    expect_error(bad, "kind", "bad kind")
    bad = copy.deepcopy(data)
    bad["games"][0]["created"] = "2026-13-40"
    expect_error(bad, "created", "bad created date")
    bad = copy.deepcopy(data)
    bad["games"][0]["url"] = "/elsewhere/"
    expect_error(bad, "url", "url contract")
    bad = copy.deepcopy(data)
    bad["games"] = list(reversed(bad["games"]))
    expect_error(bad, "sorted", "unsorted games")
    # --- negative: CLI check on a broken catalog file exits non-zero
    bad = copy.deepcopy(data)
    del bad["games"][0]["author"]
    with tempfile.TemporaryDirectory() as tmp:
        bad_path = pathlib.Path(tmp) / "catalog.json"
        bad_path.write_text(json.dumps(bad, ensure_ascii=False),
                            encoding="utf-8")
        r = subprocess.run(
            [sys.executable, str(ROOT / "tools/catalog.py"), "check",
             "--root", str(ROOT), "--catalog", str(bad_path)],
            capture_output=True, text=True)
        assert r.returncode != 0, "CLI check must fail on missing author"
        assert "author" in r.stderr, r.stderr

    # --- sample cross-check: every 6th entry + all unlisted (>=20),
    # verified against the source page/homepage, not against catalog itself
    games = data["games"]
    sample = {e["slug"]: e for e in games[::6]}
    for e in games:
        if not e["homepage_listed"]:
            sample[e["slug"]] = e
    assert len(sample) >= 20, len(sample)
    cards, linked = catalog_mod.homepage_cards(ROOT)
    for slug, entry in sorted(sample.items()):
        page = catalog_mod.parse_page(ROOT / "games" / slug / "index.html")
        page_title = " ".join(page.title.split())
        assert entry["title"] == page_title, (slug, entry["title"], page_title)
        assert entry["cover"] == catalog_mod.resolve_cover(
            slug, page.metas.get("og:image", "")), slug
        assert (ROOT / entry["cover"]).is_file(), (slug, entry["cover"])
        assert entry["homepage_listed"] == (slug in linked), slug
        if slug in cards and cards[slug]["added"]:
            assert entry["created"] == cards[slug]["added"], slug
        if entry["author"] != "unknown":
            assert entry["author_confidence"] == "confirmed", slug
            if entry["author_source"].startswith("page:"):
                raw = (ROOT / "games" / slug / "index.html").read_text(
                    encoding="utf-8", errors="replace")
                assert f"作者：{entry['author']}" in raw \
                    or page.metas.get("author") == entry["author"], slug
            else:
                assert entry["author_source"].startswith(
                    ("dispatch:", "submission:")), slug
    print(f"catalog tests OK: {len(games)} games, negative cases pass, "
          f"sample cross-checked {len(sample)} records")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
