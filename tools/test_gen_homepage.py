#!/usr/bin/env python3
"""gen_homepage tests: byte-identical round-trip + negative cases.

Negative cases are the point (設計 §6): hand-editing the generated
region, or a catalog card missing a field, must fail loudly and
never write a partial homepage.
"""
import copy
import json
import pathlib
import sys
import tempfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import gen_homepage as gen  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent


def load():
    return json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))


def main():
    data = load()
    assert gen.validate_cards(data) == [], gen.validate_cards(data)
    assert gen.check(ROOT, data) == [], gen.check(ROOT, data)

    # round-trip: every rendered card parses back to the same card
    for ref, card in gen.card_map(data).items():
        assert gen.parse_card(gen.render_card(card)) == card, ref

    def expect_error(mutated, needle, label):
        errors = gen.validate_cards(mutated)
        assert any(needle in e for e in errors), \
            f"{label}: expected {needle!r}, got {errors}"

    # negative: missing card field / bad cat / bad added / dup href/order
    listed = next(e for e in data["games"] if e.get("card"))
    for field in gen.CARD_FIELDS:
        bad = copy.deepcopy(data)
        target = next(e for e in bad["games"]
                      if e["slug"] == listed["slug"])
        del target["card"][field]
        expect_error(bad, field, f"missing card.{field}")
    bad = copy.deepcopy(data)
    bad["works"][0]["card"]["cat"] = "movie"
    expect_error(bad, "cat", "bad cat")
    bad = copy.deepcopy(data)
    bad["works"][0]["card"]["added"] = "2026-12-26"
    expect_error(bad, "added", "added without minutes")
    bad = copy.deepcopy(data)
    bad["works"][1]["card"]["href"] = bad["works"][0]["card"]["href"]
    expect_error(bad, "duplicate card href", "dup href")
    bad = copy.deepcopy(data)
    bad["home_order"].append(bad["home_order"][0])
    expect_error(bad, "duplicate", "dup home_order ref")
    bad = copy.deepcopy(data)
    bad["home_order"] = bad["home_order"][:-1]
    expect_error(bad, "missing from home_order", "card not in order")
    bad = copy.deepcopy(data)
    bad["home_order"].append("game:no-such-game")
    expect_error(bad, "without card", "order ref without card")

    # negative: hand-edited generated region fails --check; generate
    # refuses on invalid catalog and does not touch index.html
    with tempfile.TemporaryDirectory() as tmp:
        root = pathlib.Path(tmp)
        (root / "index.html").write_text(
            (ROOT / "index.html").read_text(encoding="utf-8"),
            encoding="utf-8")
        assert gen.check(root, data) == []
        text = (root / "index.html").read_text(encoding="utf-8")
        (root / "index.html").write_text(
            text.replace("旗艦大城", "手改標籤", 1), encoding="utf-8")
        errors = gen.check(root, data)
        assert errors and "mismatch" in errors[0], errors
        before = (root / "index.html").read_text(encoding="utf-8")
        bad = copy.deepcopy(data)
        del bad["works"][0]["card"]["desc"]
        assert gen.generate(root, bad), "generate must refuse bad catalog"
        assert (root / "index.html").read_text(encoding="utf-8") == before, \
            "failed generate must not write index.html"
        # missing markers: refuse, never guess boundaries
        (root / "index.html").write_text("<html></html>", encoding="utf-8")
        assert gen.generate(root, data), "generate must refuse no markers"
        assert gen.check(root, data), "check must refuse no markers"

    # escaping: quotes/ampersand in copy round-trip safely
    card = copy.deepcopy(data["works"][0]["card"])
    card["desc"] = 'a "quoted" & <tagged> desc'
    card["search"] = 'x "y" & z'
    assert gen.parse_card(gen.render_card(card)) == card

    print(f"gen_homepage tests OK: {len(data['home_order'])} cards "
          f"round-trip byte-identical, negative cases pass")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
