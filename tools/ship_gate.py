#!/usr/bin/env python3
"""Ship gate (2026-12-29): new/updated games must prove art, external
resources, sound, a 390px screenshot, and a checker verdict -- or CI fails.

Why: boss repeatedly judged recent games cheap-plastic art, silent, and
built without external resources. Principles written in docs did not stop
anyone; this gate does.

Contract: games/<slug>/ship-brief.json with
  {
    "slug": "<slug>",
    "art_direction": "one sentence",
    "style_reference": "named reference / URL the look is judged against",
    "external_resources": [{"kind": "model|asset-library|tool",
                            "name": "...", "evidence": "url or repo path + how used"}],
       -- OR -- "external_resources_none_reason": "why none, specifically",
    "sound": {"bgm": "...", "alignment": "which event -> which sound",
              "sfx": [{"event": "...", "description": "..."}, x>=3]},
    "screenshot_390": "repo-relative path, must exist (width 390 or 780)",
    "checker": {"verdict": "PASS", "by": "...", "date": "YYYY-MM-DD"}
  }
Plus the game code itself must contain a real audio implementation
(AudioContext / new Audio / oscillator / audio file / Howl / Tone) and a
music/bgm token -- a brief claiming sound over silent code fails.

Enforcement:
  - ci_check.py check 16 calls check_new_games(): every games/<slug> NOT in
    tools/ship_gate_baseline.txt (the 165 games existing on 2026-12-29)
    must have a passing ship-brief.json. No brief = ERROR = CI red.
  - Updates to baseline games: dispatch/brief flow runs
    `python3 tools/ship_gate.py --slug <slug>` before shipping the update;
    exit 1 blocks. (CI cannot see "updated" without git history, so the
    update path is this CLI; the new-game path is hard-blocked in CI.)
  - Negative tests: tools/test_ship_gate.py (wired into run_tests.sh).
"""
import argparse, json, re, struct, sys
from pathlib import Path

AUDIO_RE = re.compile(r"AudioContext|new\s+Audio\s*\(|createOscillator|Howl\s*\(|Tone\.|\.(?:mp3|ogg|wav|m4a)\b")
MUSIC_RE = re.compile(r"\bbgm\b|\bmusic\b|背景音樂|配樂", re.I)
CODE_EXT = {".html", ".js", ".mjs"}


def _img_width(p: Path):
    """Width of PNG/JPEG/WebP via stdlib header parse; None if unknown."""
    try:
        b = p.read_bytes()[:65536]
    except OSError:
        return None
    if b[:8] == b"\x89PNG\r\n\x1a\n" and len(b) > 24:
        return struct.unpack(">I", b[16:20])[0]
    if b[:2] == b"\xff\xd8":  # JPEG: scan SOF markers
        i = 2
        while i + 9 < len(b):
            if b[i] != 0xFF:
                i += 1; continue
            marker = b[i + 1]
            if marker in (0xC0, 0xC1, 0xC2):
                return struct.unpack(">H", b[i + 7:i + 9])[0]
            if marker in (0xD8, 0x01) or 0xD0 <= marker <= 0xD7:
                i += 2; continue
            i += 2 + struct.unpack(">H", b[i + 2:i + 4])[0]
        return None
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP":
        fmt = b[12:16]
        if fmt == b"VP8X" and len(b) > 30:
            return int.from_bytes(b[24:27], "little") + 1
        if fmt == b"VP8L" and len(b) > 25:
            return (int.from_bytes(b[21:25], "little") & 0x3FFF) + 1
        if fmt == b"VP8 " and len(b) > 30:
            return struct.unpack("<H", b[26:28])[0] & 0x3FFF
    return None


def _s(v):
    return v.strip() if isinstance(v, str) else ""


def validate_brief(root: Path, slug: str):
    """Return list of error strings; empty = pass."""
    errs = []
    gdir = root / "games" / slug
    brief_path = gdir / "ship-brief.json"
    if not brief_path.is_file():
        return [f"{slug}: missing games/{slug}/ship-brief.json (ship gate: art/external/sound/390-shot/checker required)"]
    try:
        b = json.loads(brief_path.read_text(encoding="utf-8"))
    except Exception as e:
        return [f"{slug}: ship-brief.json is not valid JSON ({e})"]
    if b.get("slug") != slug:
        errs.append(f"{slug}: brief slug {b.get('slug')!r} != directory slug")

    # 1. art direction + style reference
    if len(_s(b.get("art_direction"))) < 8:
        errs.append(f"{slug}: art_direction missing/too short (one sentence required)")
    if len(_s(b.get("style_reference"))) < 4:
        errs.append(f"{slug}: style_reference missing (name/URL the look is judged against)")

    # 2. external resources: >=1 with evidence, or explicit why-not
    ext = b.get("external_resources")
    ok_ext = isinstance(ext, list) and any(
        isinstance(x, dict) and _s(x.get("name")) and len(_s(x.get("evidence"))) >= 4
        and _s(x.get("kind")) in ("model", "asset-library", "tool")
        for x in ext)
    if not ok_ext and len(_s(b.get("external_resources_none_reason"))) < 12:
        errs.append(f"{slug}: external_resources needs >=1 item (kind model|asset-library|tool, name, evidence) or external_resources_none_reason (>=12 chars, specific)")

    # 3. sound list + real audio code
    snd = b.get("sound") if isinstance(b.get("sound"), dict) else {}
    if len(_s(snd.get("bgm"))) < 4:
        errs.append(f"{slug}: sound.bgm missing")
    sfx = snd.get("sfx")
    good_sfx = [x for x in sfx if isinstance(x, dict) and _s(x.get("event")) and _s(x.get("description"))] if isinstance(sfx, list) else []
    if len(good_sfx) < 3:
        errs.append(f"{slug}: sound.sfx needs >=3 event sounds with event+description (got {len(good_sfx)})")
    if len(_s(snd.get("alignment"))) < 8:
        errs.append(f"{slug}: sound.alignment missing (which event triggers which sound)")
    code = ""
    for p in sorted(gdir.rglob("*")):
        if p.is_file() and p.suffix in CODE_EXT:
            text = p.read_text(encoding="utf-8", errors="ignore")
            code += text
            # Shared repo libraries (../../assets/sfx.js etc.) are real audio
            # implementations too: follow local <script src> one level, inside
            # the repo only, so a game using the shared SFX/BGM library is not
            # misjudged silent -- and a silent shared file still fails.
            for src in re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', text):
                if src.startswith(("http://", "https://", "//", "data:")):
                    continue
                sp = (p.parent / src.split("?")[0]).resolve()
                if root.resolve() in sp.parents and sp.is_file() and sp.suffix in CODE_EXT:
                    code += sp.read_text(encoding="utf-8", errors="ignore")
    if not AUDIO_RE.search(code):
        errs.append(f"{slug}: no audio implementation in game code (AudioContext/new Audio/oscillator/audio file) -- silent game blocked")
    elif not MUSIC_RE.search(code):
        errs.append(f"{slug}: audio code present but no bgm/music implementation token -- BGM claim unproven")

    # 4. 390 screenshot exists (width 390 or 780 retina when parseable)
    shot = _s(b.get("screenshot_390"))
    if not shot:
        errs.append(f"{slug}: screenshot_390 path missing")
    else:
        sp = (root / shot).resolve()
        if root.resolve() not in sp.parents and sp != root.resolve():
            errs.append(f"{slug}: screenshot_390 escapes repo: {shot}")
        elif not sp.is_file():
            errs.append(f"{slug}: screenshot_390 does not exist: {shot}")
        else:
            w = _img_width(sp)
            if w is not None and w not in (390, 780):
                errs.append(f"{slug}: screenshot_390 width is {w}px, need 390 (or 780 retina): {shot}")

    # 5. checker verdict record
    chk = b.get("checker") if isinstance(b.get("checker"), dict) else {}
    if _s(chk.get("verdict")).upper() != "PASS":
        errs.append(f"{slug}: checker.verdict must be PASS (got {chk.get('verdict')!r})")
    if not _s(chk.get("by")):
        errs.append(f"{slug}: checker.by missing")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", _s(chk.get("date"))):
        errs.append(f"{slug}: checker.date must be YYYY-MM-DD")
    return errs


def load_baseline(root: Path):
    p = root / "tools" / "ship_gate_baseline.txt"
    if not p.is_file():
        return set()
    return {ln.strip() for ln in p.read_text(encoding="utf-8").splitlines()
            if ln.strip() and not ln.startswith("#")}


def check_new_games(root: Path):
    """CI entry: non-baseline games must pass validate_brief. Returns errors."""
    baseline = load_baseline(root)
    games = root / "games"
    errs = []
    if not games.is_dir():
        return errs
    for d in sorted(games.iterdir()):
        if d.is_dir() and d.name not in baseline:
            errs += validate_brief(root, d.name)
    return errs


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root", default=str(Path(__file__).resolve().parent.parent))
    ap.add_argument("--slug", help="validate one game (new or updated)")
    ap.add_argument("--all-new", action="store_true", help="validate all non-baseline games (CI mode)")
    a = ap.parse_args()
    root = Path(a.root)
    if a.slug:
        errs = validate_brief(root, a.slug)
    elif a.all_new:
        errs = check_new_games(root)
    else:
        ap.error("pass --slug <slug> or --all-new")
    for e in errs:
        print(f"SHIP-GATE FAIL {e}")
    if errs:
        print(f"ship gate: {len(errs)} error(s) -- BLOCKED")
        return 1
    print("ship gate: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
