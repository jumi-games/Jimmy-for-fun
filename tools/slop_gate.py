#!/usr/bin/env python3
"""Slop gate (2026-12-29): NOT just art, everything.

Boss correction "Not just art, everything": the no-AI-slop rules apply to
every output type, not only game art. tools/ship_gate.py covers games'
art/sound/screenshot; this gate covers the brief of ANY shipped piece --
post / report / video / game / code -- and blocks it unless all four
pillars are present AND substantive (missing any one = FAIL):

  1. exclusive_material: real photo / real data / real event / real
     recording only this cat/company has, with a concrete source
     (https URL or a repo path that exists). "A nice stock vibe" fails.
  2. replaceability_test: self-answer "swap the subject/theme -- does it
     still work?" still_works must be explicitly false, and why_not must
     name the anchor: it must share concrete terms with the exclusive
     material description. Generic "it has unique charm" fails.
  3. evidence: >=1 concrete link/path (https, or repo path that exists;
     example.com / TBD / placeholder fail).
  4. checker: an independent checker (by != owner) records
     slop_verdict PASS with notes on what was actually checked.

Type-specific substance on top (the historical slop shapes):
  - post:   text must carry the exclusive fact (term overlap) and must
            not be generic motivational filler (phrase blocklist).
  - report: real_event {date, actor, what, measurable outcome with a
            digit}; "no event today / empty chairs" war reports fail.
  - video:  storyboard >=3 shots, every shot has visual AND audio;
            sound.music_or_voice + alignment required. Silent = fail.
  - game:   mechanic {classic_verb, decision, fail_state} -- a thin
            verb with tech nouns and no decision/fail state fails.
  - code:   implementation presented as real must not be a mock: the
            declared production code_paths are scanned for
            mock/stub/placeholder markers, is_mock must be false, and
            negative-test evidence is required.

Brief format (JSON):
  {"type": "post|report|video|game|code", "title": "...", "owner": "...",
   "exclusive_material": {"kind": "real-photo|real-data|real-event|real-recording",
                          "description": ">=16 chars, concrete",
                          "source": "https://... or repo/relative/path"},
   "replaceability_test": {"swap_subject": "換成誰/什麼主題",
                           "still_works": false,
                           "why_not": ">=24 chars, names the exclusive anchor"},
   "evidence": [{"label": "...", "url": "https://... or repo/path"}],
   "checker": {"slop_verdict": "PASS", "by": "not-the-owner",
               "date": "YYYY-MM-DD", "notes": ">=12 chars, what was checked"},
   ... type-specific fields above ...}

Enforcement:
  - Dispatch/ship flow: `python3 tools/slop_gate.py <brief.json>` before
    publishing anything; exit 1 blocks.
  - CI: ci_check.py check 17 validates every slop-briefs/*.json in repo.
  - Negative tests: tools/test_slop_gate.py (wired into run_tests.sh):
    generic motivational post, event-less war report, silent video and
    mock-as-real code briefs are all blocked; qualified briefs pass.
"""
import argparse, json, re, sys
from pathlib import Path

TYPES = ("post", "report", "video", "game", "code")
EXCLUSIVE_KINDS = ("real-photo", "real-data", "real-event", "real-recording")

# Generic motivational filler: swap the cat, still works -> slop (rule 2).
GENERIC_POST_PHRASES = (
    "相信自己", "永不放棄", "努力就會成功", "每一天都是新的開始", "正能量",
    "加油你可以的", "夢想成真", "堅持到底", "勇敢追夢", "活出自己",
    "believe in yourself", "never give up", "dream big", "hustle harder",
    "you got this", "positive vibes", "new day new me",
)
# War report with no event (rule: 真事件才寫).
NO_EVENT_PHRASES = (
    "沒有新事件", "今天沒事", "無事發生", "空椅子", "沒有人來", "一切照舊",
    "no new events", "nothing happened", "empty chairs",
)
# Quality words instead of concrete specifics (rule 3).
QUALITY_WORDS = ("8k", "hyperdetailed", "masterpiece", "photorealistic",
                 "ultra-detailed", "best quality")
PLACEHOLDER_RE = re.compile(r"\bTBD\b|lorem ipsum|待填|範例文字|placeholder text", re.I)
SILENT_RE = re.compile(r"無聲|靜音|\bsilent\b|\bnone\b|no audio|沒聲音", re.I)
MOCK_RE = re.compile(
    r"\bmock\b|\bstub\b|placeholder|fake[_ ]?data|hardcoded response"
    r"|TODO[: ]*(?:implement|real)|假資料|關鍵字假裝", re.I)


def _s(v):
    return v.strip() if isinstance(v, str) else ""


def _terms(text):
    """Concrete terms: ascii words >=4 chars + CJK bigrams."""
    terms = {w.lower() for w in re.findall(r"[A-Za-z][A-Za-z0-9_-]{3,}", text)}
    for run in re.findall(r"[一-鿿]{2,}", text):
        terms |= {run[i:i + 2] for i in range(len(run) - 1)}
    return terms


def _overlap(a, b):
    return _terms(a) & _terms(b)


def _concrete_ref(root: Path, ref: str):
    """https URL (not a placeholder domain) or existing repo-relative path."""
    ref = _s(ref)
    if not ref or PLACEHOLDER_RE.search(ref):
        return False
    if ref.startswith("https://"):
        host = ref[len("https://"):].split("/")[0].lower()
        return bool(host) and not any(
            bad in host for bad in ("example.", "placeholder", "localhost", "your-"))
    path = re.sub(r":\d+$", "", ref)  # allow path:line evidence
    p = (root / path).resolve()
    return (root.resolve() in p.parents or p == root.resolve()) and p.exists()


def validate_brief(root: Path, b):
    """Return list of error strings; empty = pass."""
    if not isinstance(b, dict):
        return ["brief is not a JSON object"]
    errs = []
    t = _s(b.get("type"))
    label = _s(b.get("title")) or t or "brief"
    if t not in TYPES:
        errs.append(f"{label}: type must be one of {TYPES} (got {t!r})")
    if len(_s(b.get("title"))) < 4:
        errs.append(f"{label}: title missing/too short")
    owner = _s(b.get("owner"))
    if not owner:
        errs.append(f"{label}: owner missing (checker independence needs it)")
    if PLACEHOLDER_RE.search(json.dumps(b, ensure_ascii=False)):
        errs.append(f"{label}: placeholder/TBD text in brief -- not a real brief")
    blob = json.dumps(b, ensure_ascii=False).lower()
    for w in QUALITY_WORDS:
        if w in blob:
            errs.append(f"{label}: quality word {w!r} banned (rule 3: concrete specifics, not quality words)")

    # Pillar 1: exclusive material / fact
    ex = b.get("exclusive_material") if isinstance(b.get("exclusive_material"), dict) else {}
    ex_desc = _s(ex.get("description"))
    if _s(ex.get("kind")) not in EXCLUSIVE_KINDS:
        errs.append(f"{label}: exclusive_material.kind must be one of {EXCLUSIVE_KINDS} "
                    f"(real photo/data/event/recording; got {ex.get('kind')!r})")
    if len(ex_desc) < 16:
        errs.append(f"{label}: exclusive_material.description missing/too short "
                    "(name the real photo/data/event, >=16 chars)")
    if not _concrete_ref(root, ex.get("source", "")):
        errs.append(f"{label}: exclusive_material.source not concrete "
                    "(https URL or existing repo path required)")

    # Pillar 2: replaceability test, self-answered
    rt = b.get("replaceability_test") if isinstance(b.get("replaceability_test"), dict) else {}
    if len(_s(rt.get("swap_subject"))) < 4:
        errs.append(f"{label}: replaceability_test.swap_subject missing (swap to whom/what?)")
    if rt.get("still_works") is not False:
        errs.append(f"{label}: replaceability_test.still_works must be explicitly false "
                    "(if swapping the subject still works, it is slop -- cut or redo)")
    why_not = _s(rt.get("why_not"))
    if len(why_not) < 24:
        errs.append(f"{label}: replaceability_test.why_not missing/too short (>=24 chars)")
    elif len(_overlap(why_not, ex_desc)) < 2:
        errs.append(f"{label}: replaceability_test.why_not does not name the exclusive anchor "
                    "(no concrete terms shared with exclusive_material.description; "
                    "generic 'unique charm' fails)")

    # Pillar 3: concrete evidence links
    ev = b.get("evidence")
    good_ev = [x for x in ev if isinstance(x, dict) and _s(x.get("label"))
               and _concrete_ref(root, x.get("url", ""))] if isinstance(ev, list) else []
    if not good_ev:
        errs.append(f"{label}: evidence needs >=1 item (label + https URL or existing repo path)")

    # Pillar 4: independent checker slop verdict
    chk = b.get("checker") if isinstance(b.get("checker"), dict) else {}
    if _s(chk.get("slop_verdict")).upper() != "PASS":
        errs.append(f"{label}: checker.slop_verdict must be PASS (got {chk.get('slop_verdict')!r})")
    if not _s(chk.get("by")):
        errs.append(f"{label}: checker.by missing")
    elif owner and _s(chk.get("by")) == owner:
        errs.append(f"{label}: checker.by == owner ({owner}) -- owner is not the judge")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", _s(chk.get("date"))):
        errs.append(f"{label}: checker.date must be YYYY-MM-DD")
    if len(_s(chk.get("notes"))) < 12:
        errs.append(f"{label}: checker.notes missing/too short (what was actually checked, >=12 chars)")

    # Type-specific substance
    if t == "post":
        text = _s(b.get("text"))
        if len(text) < 10:
            errs.append(f"{label}: post.text missing/too short")
        if len(text) > 800:
            errs.append(f"{label}: post.text is a text wall ({len(text)} chars > 800)")
        for p in GENERIC_POST_PHRASES:
            if p in text.lower():
                errs.append(f"{label}: post.text contains generic motivational filler {p!r} "
                            "(swap the cat, still works = slop)")
        if text and len(_overlap(text, ex_desc)) < 2:
            errs.append(f"{label}: post.text does not carry the exclusive fact "
                        "(no concrete terms shared with exclusive_material.description)")
    elif t == "report":
        if _s(ex.get("kind")) not in ("real-event", "real-data"):
            errs.append(f"{label}: report exclusive_material.kind must be real-event or real-data")
        evnt = b.get("real_event") if isinstance(b.get("real_event"), dict) else {}
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", _s(evnt.get("date"))):
            errs.append(f"{label}: real_event.date must be YYYY-MM-DD (a real event has a date)")
        if len(_s(evnt.get("actor"))) < 2:
            errs.append(f"{label}: real_event.actor missing (who actually did/came?)")
        if len(_s(evnt.get("what"))) < 12:
            errs.append(f"{label}: real_event.what missing/too short (>=12 chars)")
        outcome = _s(evnt.get("outcome"))
        if len(outcome) < 8 or not re.search(r"\d", outcome):
            errs.append(f"{label}: real_event.outcome must be measurable (>=8 chars with a digit)")
        blob_r = (_s(b.get("text")) + _s(evnt.get("what")) + outcome).lower()
        for p in NO_EVENT_PHRASES:
            if p in blob_r:
                errs.append(f"{label}: report admits no real event ({p!r}) -- "
                            "no event, no war report; do not reword empty chairs")
    elif t == "video":
        shots = b.get("storyboard")
        good_shots = [x for x in shots if isinstance(x, dict)
                      and len(_s(x.get("visual"))) >= 4
                      and len(_s(x.get("audio"))) >= 4
                      and not SILENT_RE.search(_s(x.get("audio")))] if isinstance(shots, list) else []
        if not isinstance(shots, list) or len(shots) < 3 or len(good_shots) != len(shots):
            errs.append(f"{label}: storyboard needs >=3 shots, every shot with visual AND "
                        f"non-silent audio (got {len(good_shots)} good of "
                        f"{len(shots) if isinstance(shots, list) else 0}) -- silent video blocked")
        snd = b.get("sound") if isinstance(b.get("sound"), dict) else {}
        if len(_s(snd.get("music_or_voice"))) < 4 or SILENT_RE.search(_s(snd.get("music_or_voice"))):
            errs.append(f"{label}: sound.music_or_voice missing/silent (music or voice required)")
        if len(_s(snd.get("alignment"))) < 8:
            errs.append(f"{label}: sound.alignment missing (which shot/event -> which sound)")
    elif t == "game":
        mech = b.get("mechanic") if isinstance(b.get("mechanic"), dict) else {}
        if len(_s(mech.get("classic_verb"))) < 4:
            errs.append(f"{label}: mechanic.classic_verb missing (steal a proven verb, do not invent a thin one)")
        if len(_s(mech.get("decision"))) < 8:
            errs.append(f"{label}: mechanic.decision missing (what real decision does the player make?)")
        if len(_s(mech.get("fail_state"))) < 8:
            errs.append(f"{label}: mechanic.fail_state missing (how do you lose, and is it funny/clear?)")
    elif t == "code":
        impl = b.get("implementation") if isinstance(b.get("implementation"), dict) else {}
        if _s(impl.get("presented_as")) != "real":
            errs.append(f"{label}: implementation.presented_as must be 'real' to ship "
                        "(a mock/prototype is not a shipped feature)")
        if impl.get("is_mock") is not False:
            errs.append(f"{label}: implementation.is_mock must be explicitly false "
                        "(mock presented as real = slop)")
        paths = impl.get("code_paths")
        if not isinstance(paths, list) or not paths:
            errs.append(f"{label}: implementation.code_paths missing (production files to scan)")
        else:
            for rel in paths:
                p = (root / _s(rel)).resolve()
                if root.resolve() not in p.parents or not p.is_file():
                    errs.append(f"{label}: implementation.code_paths entry not an existing repo file: {rel}")
                    continue
                m = MOCK_RE.search(p.read_text(encoding="utf-8", errors="ignore"))
                if m:
                    errs.append(f"{label}: mock marker {m.group(0)!r} in production code {rel} "
                                "-- mock presented as real, blocked")
        neg = impl.get("negative_tests")
        good_neg = [x for x in neg if isinstance(x, dict) and _s(x.get("label"))
                    and _concrete_ref(root, x.get("url", ""))] if isinstance(neg, list) else []
        if not good_neg:
            errs.append(f"{label}: implementation.negative_tests needs >=1 item "
                        "(label + concrete evidence the gate/test actually blocks)")
        if len(_s(impl.get("design_reference"))) < 8:
            errs.append(f"{label}: implementation.design_reference missing "
                        "(mature repo/design this was checked against)")
    return errs


def validate_file(root: Path, path: Path):
    try:
        b = json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        return [f"{path.name}: not valid JSON ({e})"]
    return [f"{path.name}: {e}" for e in validate_brief(root, b)]


def check_brief_dir(root: Path):
    """CI entry: every slop-briefs/*.json in the repo must pass."""
    d = root / "slop-briefs"
    if not d.is_dir():
        return []
    errs = []
    for p in sorted(d.glob("*.json")):
        errs += validate_file(root, p)
    return errs


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root", default=str(Path(__file__).resolve().parent.parent))
    ap.add_argument("--all", action="store_true", help="validate slop-briefs/*.json (CI mode)")
    ap.add_argument("briefs", nargs="*", help="brief JSON files to validate")
    a = ap.parse_args()
    root = Path(a.root)
    if a.all:
        errs = check_brief_dir(root)
    elif a.briefs:
        errs = []
        for f in a.briefs:
            errs += validate_file(root, Path(f))
    else:
        ap.error("pass brief JSON file(s) or --all")
    for e in errs:
        print(f"SLOP-GATE FAIL {e}")
    if errs:
        print(f"slop gate: {len(errs)} error(s) -- BLOCKED")
        return 1
    print("slop gate: PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
