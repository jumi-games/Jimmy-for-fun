#!/usr/bin/env python3
"""Cadence gate: MCP/skill versions + tool count must agree everywhere.
Event trigger: any new capability shipping same day updates MCP/skill;
this gate runs in CI on every push, weekly reconciliation + monthly
install-path verification are scheduled (see UPDATE-CADENCE.md).
Usage: agent_version_gate.py [--selftest] [root]"""
import pathlib, re, sys, tempfile, shutil
def check(root):
    root=pathlib.Path(root); errs=[]
    src=(root/"mcp/src/index.js").read_text()
    ver=re.search(r"VERSION = '([\d.]+)'",src).group(1)
    tools=len(re.findall(r"\n    name: '",src))
    def need(f,pat,label):
        p=root/f
        if not p.exists(): errs.append(f"{f} missing"); return
        if not re.search(pat,p.read_text(errors='ignore')): errs.append(f"{f}: {label} stale (want MCP {ver}, {tools} tools)")
    need("mcp/server.json",rf'"version": "{re.escape(ver)}"',"server version")
    need("mcp/test.mjs",rf"names\.length === {tools}","test tool count")
    for f in ["skill.md","llms.txt","AGENTS.md","README.md"]:
        need(f,rf"{tools} tools|tools \({tools}\)|（{tools}）","tool count")
    skillvers=set()
    for p in list(root.glob("skills/*/SKILL.md"))+list(root.glob("plugins/jumi-games/skills/*/SKILL.md")):
        m=re.search(r"version: ([\d.]+)",p.read_text()); skillvers.add(m.group(1) if m else "?")
    if len(skillvers)!=1: errs.append(f"skill versions disagree: {skillvers}")
    plug=set()
    for f in ["plugins/jumi-games/plugin.json",".cursor-plugin/plugin.json",".grok-plugin/plugin.json","gemini-extension.json"]:
        m=re.search(r'"version":\s*"([\d.]+)"',(root/f).read_text()); plug.add(m.group(1) if m else "?")
    if len(plug)!=1: errs.append(f"plugin versions disagree: {plug}")
    return errs
if "--selftest" in sys.argv:
    root=pathlib.Path(sys.argv[-1]) if sys.argv[-1]!="--selftest" else pathlib.Path(".")
    assert check(root)==[], check(root)
    with tempfile.TemporaryDirectory() as d:
        for f in ["mcp/src/index.js","mcp/server.json","mcp/test.mjs","skill.md","llms.txt","AGENTS.md","README.md","plugins/jumi-games/plugin.json",".cursor-plugin/plugin.json",".grok-plugin/plugin.json","gemini-extension.json"]:
            dst=pathlib.Path(d)/f; dst.parent.mkdir(parents=True,exist_ok=True); shutil.copy(root/f,dst)
        for p in list(root.glob("skills/*/SKILL.md"))+list(root.glob("plugins/jumi-games/skills/*/SKILL.md")):
            dst=pathlib.Path(d)/p.relative_to(root); dst.parent.mkdir(parents=True,exist_ok=True); shutil.copy(p,dst)
        (pathlib.Path(d)/"skill.md").write_text("18 tools stale")
        assert check(d), "negative test failed: stale not caught"
    print("agent_version_gate selftest PASS (stale caught)")
else:
    errs=check(sys.argv[1] if len(sys.argv)>1 else ".")
    print("\n".join(errs) if errs else "agent versions consistent")
    sys.exit(1 if errs else 0)
