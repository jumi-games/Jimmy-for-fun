#!/usr/bin/env python3
"""Text-wall gate (2026-12-16 chief caught a wall inside call-jumi).

Rule: first screen = one sentence + sound/light teaching. Detail goes
in a fold (details / tw-modal / tw-fold). A leaf text block >=60 chars
outside any fold, or internal jargon (配分發/首屏/verifier) shown to
players, fails. Run standalone or via tools/ci_check.py check 14.
"""
import glob, sys
from html.parser import HTMLParser
from pathlib import Path

MAX_LEAF = 60
JARGON = ["配分發", "首屏", "verifier", "摺疊說明"]
FOLD_CLASSES = ("tw-modal", "tw-fold", "tw-full", "modal", "help-card")


class Leaf(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack, self.blocks = [], []

    def handle_starttag(self, t, a):
        self.stack.append((t, dict(a).get("class", "")))

    def handle_endtag(self, t):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == t:
                del self.stack[i:]
                break

    def handle_data(self, data):
        t = " ".join(data.split())
        if not t:
            return
        tags = [x[0] for x in self.stack]
        classes = " ".join(x[1] for x in self.stack)
        if any(x in tags for x in ("script", "style", "details", "title", "head")):
            return
        if any(k in classes for k in FOLD_CLASSES):
            return
        self.blocks.append(t)


def scan(root):
    """Return (errors, stats) for games/*/index.html under root."""
    errors, games, worst = [], 0, 0
    for f in sorted(glob.glob(str(Path(root) / "games" / "*" / "index.html"))):
        games += 1
        p = Leaf()
        p.feed(Path(f).read_text(encoding="utf-8", errors="ignore"))
        rel = Path(f).relative_to(root).as_posix()
        for t in p.blocks:
            worst = max(worst, len(t))
            if len(t) >= MAX_LEAF:
                errors.append(f"{rel}: text wall {len(t)} chars: {t[:60]}…")
            for j in JARGON:
                if j in t:
                    errors.append(f"{rel}: internal jargon '{j}' player-visible: {t[:60]}")
    return errors, {"textwall_games": games, "textwall_worst_leaf": worst,
                    "textwall_errors": len(errors)}


if __name__ == "__main__":
    root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
    errs, stats = scan(root)
    for e in errs:
        print("ERROR", e)
    print(stats, "TEXTWALL PASS" if not errs else "TEXTWALL FAIL")
    sys.exit(1 if errs else 0)
