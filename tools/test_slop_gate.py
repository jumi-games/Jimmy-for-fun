#!/usr/bin/env python3
"""Negative + positive tests for tools/slop_gate.py. Run: python3 tools/test_slop_gate.py

Named slop shapes that must be blocked: generic motivational post,
event-less war report, silent video, mock-as-real code. Qualified briefs
for all five types (post/report/video/game/code) must pass.
"""
import copy, json, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import slop_gate

EX = {
    "kind": "real-photo",
    "description": "焗米霧眼歪頭盯著第三個罐頭，2026-12-28 實拍，左眼霧得比右眼重",
    "source": "assets/real-jumi.jpg",
}
RT = {
    "swap_subject": "換成任何一隻橘貓或別家公司吉祥物",
    "still_works": False,
    "why_not": "霧眼歪頭盯罐頭是焗米本人的臉和習慣，換貓就沒有這雙霧眼、也沒有盯第三個罐頭這回事",
}
BASE = {
    "title": "焗米盯罐頭",
    "owner": "maker-agent",
    "exclusive_material": EX,
    "replaceability_test": RT,
    "evidence": [{"label": "實拍原圖", "url": "assets/real-jumi.jpg"}],
    "checker": {"slop_verdict": "PASS", "by": "checker-agent", "date": "2026-12-29",
                "notes": "對過實拍原圖與霧眼左右差異，非通用貓圖"},
}

QUALIFIED = {
    "post": {**BASE, "type": "post",
             "text": "第三個罐頭還沒開。霧眼歪頭盯著，先盯贏再說。"},
    "report": {**BASE, "type": "report",
               "exclusive_material": {
                   "kind": "real-event",
                   "description": "2026-12-28 真人 Agnes 第三天回訪並完成一局挑戰，伺服器紀錄在案",
                   "source": "evidence/agents-log.txt"},
               "replaceability_test": {
                   "swap_subject": "換成別家遊戲公司",
                   "still_works": False,
                   "why_not": "Agnes 第三天回訪完成挑戰是這裡發生的真事件，換公司就沒有這位真人、也沒有這筆回訪紀錄"},
               "evidence": [{"label": "回訪紀錄", "url": "evidence/agents-log.txt"}],
               "real_event": {"date": "2026-12-28", "actor": "真人玩家 Agnes",
                              "what": "第三天回訪並完成一局挑戰連結",
                              "outcome": "外部參與由 1 人增至 2 人，收入仍為 0"},
               "text": "Agnes 第三天回來了，還打完一局。外部參與 2，收入 0。"},
    "video": {**BASE, "type": "video",
              "storyboard": [
                  {"visual": "霧眼特寫，歪頭入鏡", "audio": "罐頭拉環聲，音樂淡入"},
                  {"visual": "盯第三個罐頭不動", "audio": "時鐘滴答加肚子咕嚕聲"},
                  {"visual": "罐頭打開，撲上去", "audio": "開罐啵聲，音樂收尾打擊"}],
              "sound": {"music_or_voice": "自製小調配樂加真實罐頭音效",
                        "alignment": "拉環聲對第一鏡、咕嚕對第二鏡、開罐啵聲對第三鏡撲食"}},
    "game": {**BASE, "type": "game",
             "mechanic": {"classic_verb": "間接指揮：放罐頭引貓走位",
                          "decision": "罐頭放哪決定貓的路線，放太近會被提前偷吃",
                          "fail_state": "三個罐頭全被偷吃完就輸，結算畫面貓躺平打嗝"}},
    "code": {**BASE, "type": "code",
             "exclusive_material": {
                 "kind": "real-data",
                 "description": "2026-12-28 正式機挑戰完成紀錄 2 筆，真人分數與時間戳在案",
                 "source": "evidence/agents-log.txt"},
             "replaceability_test": {
                 "swap_subject": "換成別的排行榜產品",
                 "still_works": False,
                 "why_not": "挑戰完成紀錄是正式機真人分數，換產品就沒有這 2 筆紀錄、也驗不了同盤挑戰"},
             "evidence": [{"label": "正式機紀錄", "url": "evidence/agents-log.txt"}],
             "implementation": {
                 "presented_as": "real", "is_mock": False,
                 "code_paths": ["tools/feature.py"],
                 "negative_tests": [{"label": "負向測試檔", "url": "tools/test_slop_gate.py"}],
                 "design_reference": "對照 tools/ship_gate.py 既有閘門寫法"}},
}

def make_root(tmp):
    root = Path(tmp)
    (root / "assets").mkdir(parents=True)
    (root / "assets" / "real-jumi.jpg").write_bytes(b"\xff\xd8fake-jpeg-bytes")
    (root / "evidence").mkdir()
    (root / "evidence" / "agents-log.txt").write_text("2026-12-28 Agnes 回訪完成挑戰\n")
    (root / "tools").mkdir()
    (root / "tools" / "feature.py").write_text(
        "def score(board):\n    return sum(1 for c in board if c)\n")
    (root / "tools" / "test_slop_gate.py").write_text("# negative tests live here\n")
    return root

fails = []
def expect(name, errs, should_pass, needle=""):
    ok = (not errs) if should_pass else (bool(errs) and needle in " ".join(errs))
    print(("PASS " if ok else "FAIL ") + name + ("" if ok else f"  errs={errs}"))
    if not ok:
        fails.append(name)

with tempfile.TemporaryDirectory() as t:
    root = make_root(t)
    for typ, brief in QUALIFIED.items():
        expect(f"qualified {typ} brief passes",
               slop_gate.validate_brief(root, copy.deepcopy(brief)), True)

    def variant(name, typ, mutate, needle):
        b = copy.deepcopy(QUALIFIED[typ]); mutate(b)
        expect(name, slop_gate.validate_brief(root, b), False, needle)

    # Named negative shapes (task-required)
    variant("generic motivational post blocked", "post",
            lambda b: b.update(text="相信自己，永不放棄！每一天都是新的開始，正能量滿滿，加油你可以的！"),
            "generic motivational")
    variant("event-less war report blocked", "report",
            lambda b: (b["real_event"].update(what="今天沒有新事件，一切照舊", outcome="外部參與仍為 2 人"),
                       b.update(text="戰報：空椅子，繼續等待")),
            "no real event")
    variant("silent video blocked", "video",
            lambda b: (b.update(storyboard=[{**s, "audio": "無聲"} for s in b["storyboard"]]),
                       b["sound"].update(music_or_voice="無聲")),
            "silent")
    (root / "tools" / "feature.py").write_text(
        "def generate(prompt):\n    return {'mock': True}  # keyword stub\n")
    variant("mock-as-real code blocked", "code", lambda b: None, "mock marker")
    (root / "tools" / "feature.py").write_text(
        "def score(board):\n    return sum(1 for c in board if c)\n")
    variant("declared mock shipped as real blocked", "code",
            lambda b: b["implementation"].update(is_mock=True), "is_mock")

    # Four pillars: missing any one = FAIL
    variant("missing exclusive material blocked", "post",
            lambda b: b.pop("exclusive_material"), "exclusive_material")
    variant("stock-vibe exclusive kind blocked", "post",
            lambda b: b["exclusive_material"].update(kind="ai-generated"), "exclusive_material.kind")
    variant("missing replaceability test blocked", "post",
            lambda b: b.pop("replaceability_test"), "replaceability_test")
    variant("still-works-after-swap blocked", "post",
            lambda b: b["replaceability_test"].update(still_works=True), "still_works")
    variant("generic why-not blocked", "post",
            lambda b: b["replaceability_test"].update(
                why_not="因為內容很有特色、很有情感溫度，換了主題感覺就會完全不一樣了"),
            "does not name the exclusive anchor")
    variant("missing evidence blocked", "post",
            lambda b: b.pop("evidence"), "evidence")
    variant("placeholder evidence blocked", "post",
            lambda b: b.update(evidence=[{"label": "證據", "url": "https://example.com/proof"}]),
            "evidence")
    variant("checker not PASS blocked", "post",
            lambda b: b["checker"].update(slop_verdict="FAIL"), "slop_verdict")
    variant("checker == owner blocked", "post",
            lambda b: b["checker"].update(by="maker-agent"), "owner is not the judge")
    variant("report without measurable outcome blocked", "report",
            lambda b: b["real_event"].update(outcome="感覺有進步"), "measurable")
    variant("game without decision blocked", "game",
            lambda b: b["mechanic"].pop("decision"), "mechanic.decision")
    variant("code without negative tests blocked", "code",
            lambda b: b["implementation"].pop("negative_tests"), "negative_tests")
    variant("unknown type blocked", "post",
            lambda b: b.update(type="meme"), "type must be")

    # CI mode: slop-briefs/*.json in repo
    expect("no slop-briefs dir passes CI mode", slop_gate.check_brief_dir(root), True)
    (root / "slop-briefs").mkdir()
    (root / "slop-briefs" / "good.json").write_text(
        json.dumps(QUALIFIED["post"], ensure_ascii=False))
    expect("qualified brief in slop-briefs passes CI mode",
           slop_gate.check_brief_dir(root), True)
    bad = copy.deepcopy(QUALIFIED["post"]); bad.pop("checker")
    (root / "slop-briefs" / "bad.json").write_text(json.dumps(bad, ensure_ascii=False))
    expect("slop brief in slop-briefs blocked in CI mode",
           slop_gate.check_brief_dir(root), False, "slop_verdict")

if fails:
    print(f"test_slop_gate: {len(fails)} FAIL"); sys.exit(1)
print("test_slop_gate: ALL PASS")
