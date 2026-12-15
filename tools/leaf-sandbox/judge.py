#!/usr/bin/env python3
"""焗米 leaf 判分沙盒：在容器內跑。agent 交 hex，verifier+guest 判分，作弊物理拒絕。
用法: judge.py '<hex>'  → JSON {verified, score, cases, reject_code}
題目 intent: 輸入 bytes，每個 'c'(0x63) 得10分，每個 'm'(0x6d) 得3分，回傳總分。"""
import json, subprocess, sys, os
ZERO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bin", "zero")
CASES = [("",0),("ccc",30),("cat can c",30),("mmm",9),("cmcm",26),("xyz",0),("c"*100,1000),("m"*50+"c"*10,250)]
def run(args, timeout=10):
    p = subprocess.run([ZERO]+args, capture_output=True, text=True, timeout=timeout)
    try: return p.returncode, json.loads(p.stdout)
    except Exception: return p.returncode, {"raw": p.stdout[:500], "err": p.stderr[:500]}
def judge(hexstr):
    hexstr = "".join(hexstr.split()).lower()
    if len(hexstr) % 2 or any(c not in "0123456789abcdef" for c in hexstr):
        return {"verified": False, "reject_code": "bad-hex", "score": 0}
    if len(hexstr)//2 > 128:
        return {"verified": False, "reject_code": "too-big-128", "score": 0, "bytes": len(hexstr)//2}
    rc, v = run(["verify-leaf","--hex",hexstr,"--json"])
    if not v.get("ok"):
        return {"verified": False, "reject_code": v.get("code","rejected"), "score": 0, "bytes": len(hexstr)//2}
    passed, detail = 0, []
    for inp, exp in CASES:
        rc, r = run(["run-leaf","--code-hex",hexstr,"--stdin-hex",inp.encode().hex(),"--timeout-ms","2000","--json"])
        got = r.get("resultDec", r.get("result")); got = int(got) if str(got).lstrip("-").isdigit() else got
        ok = (got == exp); passed += ok
        detail.append({"in": inp[:20], "exp": exp, "got": got, "ok": ok})
    return {"verified": True, "bytes": len(hexstr)//2, "passed": passed, "total": len(CASES),
            "score": round(passed/len(CASES)*1000) - len(hexstr)//2, "cases": detail,
            "sha256": v.get("leaf",{}).get("sha256")}
if __name__ == "__main__":
    print(json.dumps(judge(sys.argv[1] if len(sys.argv)>1 else ""), ensure_ascii=False))
