#!/usr/bin/env python3
"""Scan a game HTML/JS file for the 8 hit-feel layers (heuristic).

Usage: python3 scan_juice.py game.html [more.html ...]
Exit 0 always; prints present/missing per layer. Keywords are hints —
confirm by playing. A layer can exist under other names (false negative)
or be mentioned but never called (false positive)."""
import re, sys, pathlib

LAYERS = [
    ("1 anticipation", r"anticipat|windup|wind-up|壓扁|預備"),
    ("2 squash&stretch", r"squash|stretch|scale[XY]\s*=\s*2\s*-"),
    ("3 hitstop", r"hitstop|freezeUntil|freeze|頓幀"),
    ("4 screen shake", r"shake|震屏|震動"),
    ("5 particles", r"particle|burst|粒子"),
    ("6 floating text", r"floatText|popup|跳字|damageNumber|scorePop"),
    ("7 flash", r"flash|閃光|閃白"),
    ("8 sound+haptics", r"AudioContext|vibrate|音效|sfx"),
]

def scan(path):
    text = pathlib.Path(path).read_text(encoding="utf-8", errors="ignore")
    print(f"== {path}")
    present = 0
    for name, pat in LAYERS:
        hit = bool(re.search(pat, text, re.I))
        present += hit
        print(f"  {'✓' if hit else '✗ MISSING'} {name}")
    print(f"  layers: {present}/8")
    return present

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(2)
    for p in sys.argv[1:]:
        scan(p)
