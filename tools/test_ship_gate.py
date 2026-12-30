#!/usr/bin/env python3
"""Negative + positive tests for tools/ship_gate.py. Run: python3 tools/test_ship_gate.py"""
import copy, json, struct, sys, tempfile, zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import ship_gate

CODE = """<script>
const ctx = new AudioContext(); let bgmOsc;
function startMusic(){ bgmOsc = ctx.createOscillator(); } // bgm
function sfx(){ const o = ctx.createOscillator(); }
</script>"""

def png390():
    def chunk(t, d):
        c = t + d
        return struct.pack(">I", len(d)) + c + struct.pack(">I", zlib.crc32(c) & 0xffffffff)
    ihdr = struct.pack(">IIBBBBB", 390, 844, 8, 2, 0, 0, 0)
    raw = b"".join(b"\x00" + b"\x00\x00\x00" * 390 for _ in range(4))
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr)
            + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b""))

COMPLETE = {
    "slug": "demo-cat",
    "art_direction": "夜市霓虹手繪厚塗，暖光打在濕石板路上",
    "style_reference": "https://example.com/night-market-ref",
    "external_resources": [{"kind": "asset-library", "name": "Kenney CC0",
                            "evidence": "assets/sprites/kenney-x.webp used as stall prop, CC0"}],
    "sound": {"bgm": "WebAudio 合成夜市小調 loop",
              "alignment": "套中播 ding、落空播 thud、結算播 fanfare，BGM 進場後淡入",
              "sfx": [{"event": "hit", "description": "ding"},
                      {"event": "miss", "description": "thud"},
                      {"event": "win", "description": "fanfare"}]},
    "screenshot_390": "games/demo-cat/shot-390.png",
    "checker": {"verdict": "PASS", "by": "checker-agent", "date": "2026-12-29"},
}

def make_root(tmp, brief, code=CODE, shot=True, baseline="old-cat\n"):
    root = Path(tmp)
    g = root / "games" / "demo-cat"; g.mkdir(parents=True)
    (root / "tools").mkdir()
    (root / "tools" / "ship_gate_baseline.txt").write_text(baseline)
    (g / "index.html").write_text(code)
    if brief is not None:
        (g / "ship-brief.json").write_text(json.dumps(brief, ensure_ascii=False))
    if shot:
        (g / "shot-390.png").write_bytes(png390())
    return root

fails = []
def expect(name, errs, should_pass, needle=""):
    ok = (not errs) if should_pass else (bool(errs) and needle in " ".join(errs))
    print(("PASS " if ok else "FAIL ") + name + ("" if ok else f"  errs={errs}"))
    if not ok:
        fails.append(name)

with tempfile.TemporaryDirectory() as t:
    expect("complete brief passes", ship_gate.validate_brief(make_root(t, COMPLETE), "demo-cat"), True)

def variant(name, mutate, needle, **kw):
    b = copy.deepcopy(COMPLETE); mutate(b)
    with tempfile.TemporaryDirectory() as t:
        expect(name, ship_gate.validate_brief(make_root(t, b, **kw), "demo-cat"), False, needle)

variant("missing sound list blocked", lambda b: b.pop("sound"), "sound.bgm")
variant("only 2 sfx blocked", lambda b: b["sound"].update(sfx=b["sound"]["sfx"][:2]), ">=3")
variant("missing external resources blocked", lambda b: b.pop("external_resources"), "external_resources")
variant("external without evidence blocked",
        lambda b: b.update(external_resources=[{"kind": "tool", "name": "Blender", "evidence": ""}]),
        "external_resources")
variant("missing screenshot path blocked", lambda b: b.pop("screenshot_390"), "screenshot_390")
variant("missing art direction blocked", lambda b: b.pop("art_direction"), "art_direction")
variant("missing style reference blocked", lambda b: b.pop("style_reference"), "style_reference")
variant("checker not PASS blocked", lambda b: b["checker"].update(verdict="FAIL"), "checker.verdict")
with tempfile.TemporaryDirectory() as t:
    root = make_root(t, COMPLETE, code='<script src="../../assets/sfx.js"></script><script>bgmStart()</script>')
    (root / "assets").mkdir()
    (root / "assets" / "sfx.js").write_text("const c=new AudioContext();function bgmStart(){c.createOscillator()} // bgm")
    expect("shared asset-library audio passes", ship_gate.validate_brief(root, "demo-cat"), True)
with tempfile.TemporaryDirectory() as t:
    root = make_root(t, COMPLETE, code='<script src="../../assets/sfx.js"></script><script>bgmStart()</script>')
    (root / "assets").mkdir()
    (root / "assets" / "sfx.js").write_text("function bgmStart(){} // bgm in name only")
    expect("silent shared library still blocked", ship_gate.validate_brief(root, "demo-cat"), False, "no audio implementation")
variant("silent code blocked despite brief", lambda b: None, "no audio implementation",
        code="<script>console.log(1)</script>")
with tempfile.TemporaryDirectory() as t:
    expect("screenshot file absent blocked",
           ship_gate.validate_brief(make_root(t, COMPLETE, shot=False), "demo-cat"),
           False, "does not exist")
with tempfile.TemporaryDirectory() as t:
    root = make_root(t, None)
    expect("new game without brief blocked (CI mode)", ship_gate.check_new_games(root), False, "missing")
    (root / "tools" / "ship_gate_baseline.txt").write_text("old-cat\ndemo-cat\n")
    expect("baseline game exempt in CI mode", ship_gate.check_new_games(root), True)
with tempfile.TemporaryDirectory() as t:
    b = copy.deepcopy(COMPLETE)
    b.pop("external_resources")
    b["external_resources_none_reason"] = "純文字推理玩法，外部素材會破壞資訊遮蔽設計，故不用"
    expect("explicit why-no-external passes", ship_gate.validate_brief(make_root(t, b), "demo-cat"), True)

if fails:
    print(f"test_ship_gate: {len(fails)} FAIL"); sys.exit(1)
print("test_ship_gate: ALL PASS")
