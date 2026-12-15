#!/usr/bin/env python3
"""誇張版：多容器 leaf 集群對戰 + verifier 農場 + 機器碼自我複製進化 + hex 串流。
每隻貓 = 一個 Podman 容器（alpine+binutils，唯讀掛載沙盒，--rm，timeout）。
Podman 不在時誠實降級 host 模式並標記 mode=host（guest 仍 seccomp 隔離）。"""
import json, os, random, shutil, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__))
JPOD = os.path.expanduser("~/workspace/tools/containers/jpod")
CHAMPION = "31c04885f6741e31d20fb60c1783f963750383c00a83f96d750383c00348ffc24839f272e4c3"
ANCESTOR = "31c04885f6741631d20fb60c1783f963750383c00a48ffc24839f272ecc3"
CHEATS = ["0f05c3", "ebfe", "31c0c3", "ff" * 200]

def judge_one(hexstr, use_podman):
    if use_podman:
        cmd = [JPOD, "-v", f"{HERE}:/sandbox:ro", "localhost/jumi-leaf-judge:latest",
               "python3", "/sandbox/judge.py", hexstr]
    else:
        cmd = [sys.executable, os.path.join(HERE, "judge.py"), hexstr]
    t0 = time.time()
    try:
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
        out = p.stdout.strip().splitlines()[-1] if p.stdout.strip() else "{}"
        r = json.loads(out)
    except Exception as e:
        r = {"verified": False, "reject_code": f"timeout-or-error:{e}", "score": 0}
    r["hex"] = hexstr[:80]; r["ms"] = round((time.time()-t0)*1000)
    r["mode"] = "podman" if use_podman else "host"
    print("HEXSTREAM", json.dumps(r, ensure_ascii=False), flush=True)  # hex 串流直播
    return r

def mutate(hexstr, rng):
    b = bytearray(bytes.fromhex(hexstr))
    for _ in range(rng.randint(1, 3)):
        b[rng.randrange(len(b))] = rng.randrange(256)
    return b.hex()

def main():
    use_podman = os.path.exists(JPOD)
    rng = random.Random(42)
    print(f"MODE={'podman' if use_podman else 'host-fallback'} jpod={JPOD}")
    # 1) verifier 農場 + 集群對戰：8 隻貓平行交卷（含作弊）
    subs = [CHAMPION, ANCESTOR] + CHEATS + [mutate(CHAMPION, rng), mutate(ANCESTOR, rng)]
    t0 = time.time()
    with ThreadPoolExecutor(max_workers=4 if use_podman else 8) as ex:
        results = list(ex.map(lambda h: judge_one(h, use_podman), subs))
    farm_s = round(time.time()-t0, 2)
    ranked = sorted(results, key=lambda r: -r.get("score", 0))
    print("FARM", json.dumps({"n": len(subs), "seconds": farm_s,
          "verified": sum(r["verified"] for r in results),
          "rejected": [r.get("reject_code") for r in results if not r["verified"]],
          "champion_score": ranked[0]["score"]}, ensure_ascii=False))
    # 2) 自我複製進化：祖先族群變異，verifier 篩選，fitness=passed
    pop = [ANCESTOR] * 8
    for gen in range(6):
        kids = [mutate(p, rng) for p in pop] + pop[:2]
        with ThreadPoolExecutor(max_workers=8) as ex:
            scored = list(ex.map(lambda h: judge_one(h, False), kids))
        scored.sort(key=lambda r: -(r.get("passed", 0) * 100 - r.get("bytes", 99)))
        pop = [s["hex"] if len(s["hex"]) >= 60 else CHAMPION for s in scored[:8]]
        print("EVOLVE", json.dumps({"gen": gen, "best_passed": scored[0].get("passed"),
              "verified": sum(s["verified"] for s in scored), "of": len(scored)}, ensure_ascii=False), flush=True)
    print("DONE")
if __name__ == "__main__":
    main()
