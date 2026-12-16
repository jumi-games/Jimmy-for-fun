#!/usr/bin/env python3
"""焗米原創音樂生產線：程序合成（非 Gemini/Lyria、非真貓錄音）。
輸出 assets/music/*.mp3。旋律皆原創，不引用垃圾車《給愛麗絲》等既有曲目。
用法: python3 tools/music_gen.py
"""
import subprocess, os
import numpy as np

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "music")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(20261216)

def f(midi): return 440.0 * 2 ** ((midi - 69) / 12)

def add(buf, sig, t):
    i = int(t * SR); j = min(len(buf), i + len(sig))
    if i < len(buf): buf[i:j] += sig[:j - i]

def tone(midi, dur, vol=0.2, kind="pluck", glide=0):
    n = int(dur * SR); t = np.arange(n) / SR
    fr = f(midi) * (1 + glide * t / max(dur, 1e-6))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    if kind == "pluck":
        s = np.sin(ph) + 0.45*np.sin(2*ph) + 0.18*np.sin(3*ph)
        env = np.exp(-3.2*t/dur) * np.minimum(1, t/0.008)
    elif kind == "bell":
        s = np.sin(ph) + 0.6*np.sin(2.76*ph) + 0.25*np.sin(5.4*ph)
        env = np.exp(-2.4*t/dur) * np.minimum(1, t/0.005)
    elif kind == "bass":
        s = np.sin(ph) + 0.35*np.sin(2*ph)
        env = np.exp(-1.6*t/dur) * np.minimum(1, t/0.01)
    elif kind == "pad":
        s = np.sin(ph) + 0.3*np.sin(2*ph + 0.4)
        env = np.sin(np.pi*np.minimum(1, t/dur))**1.5
    elif kind == "meow":  # 合成喵感滑音，誠實標示：不是真貓
        vib = 1 + 0.03*np.sin(2*np.pi*22*t)
        ph = 2*np.pi*np.cumsum(fr*vib)/SR
        s = np.sin(ph) + 0.5*np.sin(2*ph) + 0.22*np.sin(3.02*ph)
        env = np.sin(np.pi*np.minimum(1, t/dur))**0.8
    else:
        s = np.sin(ph); env = np.exp(-2*t/dur)
    return (s * env * vol).astype(np.float64)

def kick(dur=0.16, vol=0.5):
    n=int(dur*SR); t=np.arange(n)/SR
    fr=130*np.exp(-t*22)+42
    return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*18)*vol

def noise(dur, vol=0.12, hp=True):
    n=int(dur*SR); x=rng.standard_normal(n)
    if hp: x=np.diff(np.concatenate([[0],x]))
    t=np.arange(n)/SR
    return x*np.exp(-t/(dur/3))*vol

def render(bpm, bars, chords, melody, bass_pat, drums="pop", pad=False, purr=False, meow_at=()):
    spb = 60/bpm; total = bars*4*spb
    buf = np.zeros(int(total*SR)+SR//2)
    for bar in range(bars):
        root, ivs = chords[bar % len(chords)]
        bt = bar*4*spb
        if pad:
            for iv in ivs: add(buf, tone(root+12+iv, 4*spb, 0.055, "pad"), bt)
        for s in range(16):
            t = bt + s*spb/4
            b = bass_pat[s % len(bass_pat)]
            if b is not None: add(buf, tone(root+b, spb*0.9, 0.20, "bass"), t)
            if drums == "pop":
                if s in (0,8): add(buf, kick(), t)
                if s in (4,12): add(buf, noise(0.12,0.16,False), t)
                if s % 2 == 0: add(buf, noise(0.04,0.05), t)
            elif drums == "tense":
                if s in (0,6,8,14): add(buf, kick(0.12,0.42), t)
                if s % 2 == 1: add(buf, noise(0.035,0.045), t)
                if s in (4,12): add(buf, noise(0.09,0.13,False), t)
            elif drums == "soft":
                if s in (0,8): add(buf, kick(0.2,0.22), t)
                if s in (4,12): add(buf, noise(0.1,0.05,False), t)
        # 和弦撥弦
        for s in (0,4,8,12):
            for iv in ivs:
                add(buf, tone(root+24+iv, spb*1.4, 0.035, "pluck"), bt+s*spb/4)
    for (beat, midi, dur_beats) in melody:
        add(buf, tone(midi, dur_beats*spb, 0.20, "pluck"), beat*spb)
    for (beat, midi) in meow_at:
        add(buf, tone(midi, spb*0.9, 0.10, "meow", glide=-0.18), beat*spb)
    if purr:  # 合成呼嚕底：25Hz 脈衝調變低頻，非真錄音
        t=np.arange(len(buf))/SR
        pulse=(0.5+0.5*np.sin(2*np.pi*25*t))**3
        breath=0.6+0.4*np.sin(2*np.pi*t/(8*spb))
        buf += np.sin(2*np.pi*58*t)*pulse*breath*0.05
    return buf[:int(total*SR)]

def save(name, buf, bitrate="64k"):
    peak=np.max(np.abs(buf)) or 1
    buf=np.clip(buf/peak*0.89,-1,1)
    stereo=np.stack([buf,buf*0.96],axis=1)
    pcm=(stereo*32767).astype(np.int16).tobytes()
    path=os.path.join(OUT,name)
    subprocess.run(["ffmpeg","-y","-f","s16le","-ar",str(SR),"-ac","2","-i","-",
                    "-codec:a","libmp3lame","-b:a",bitrate,path],
                   input=pcm,capture_output=True,check=True)
    print(name, round(len(buf)/SR,2),"s", os.path.getsize(path),"bytes")

MAJ=[0,4,7]; MIN=[0,3,7]
# 主題曲：夜市五聲音階原創旋律 + 合成喵呼應，24 小節約 44 秒
theme_mel=[]
phrase=[(0,76,1),(1,79,1),(2,81,1.5),(3.5,79,.5),(4,76,1),(5,74,1),(6,72,2),
        (8,74,1),(9,76,1),(10,79,1.5),(11.5,81,.5),(12,79,1),(13,76,1),(14,74,2)]
for rep in range(6):
    off=rep*16
    shift=[0,0,2,0,-2,0][rep]
    theme_mel += [(b+off,m+shift,d) for b,m,d in phrase]
save("theme-jumi-night-market.mp3", render(132,24,[(48,MAJ),(43,MAJ),(45,MIN),(41,MAJ)],
     theme_mel,[0,None,7,None,0,None,7,None,0,None,7,None,0,None,12,None],
     meow_at=[(15,88),(31,86),(47,88),(63,91),(79,88),(94,93)]))
# 輕快 loop
mel=[(i*1.0,m,0.9) for i,m in enumerate([72,76,79,76,81,79,76,74,72,76,79,84,81,79,76,74,
                                          72,76,79,76,81,79,76,74,71,74,79,76,74,72,74,72])]
save("bgm-cheerful-loop.mp3", render(128,8,[(48,MAJ),(43,MAJ),(45,MIN),(41,MAJ)],mel,
     [0,None,7,None]*4, meow_at=[(30,88)]))
# 緊張 loop
mel=[(i*0.5,m,0.45) for i,m in enumerate([69,69,72,69,68,69,72,74]*8)]
save("bgm-tense-loop.mp3", render(140,8,[(45,MIN),(45,MIN),(41,MAJ),(40,MAJ)],mel,
     [0,0,None,0,0,None,0,0]*2, drums="tense"))
# 療癒呼嚕底 loop
mel=[(b,m,1.8) for b,m in [(0,76),(4,74),(8,72),(12,69),(16,72),(20,74),(24,76),(28,79)]]
save("bgm-purr-healing-loop.mp3", render(72,8,[(48,[0,4,7,11]),(45,[0,3,7,10]),
     (41,[0,4,7,11]),(43,[0,4,7,10])],mel,[0]+[None]*7+[7]+[None]*7,
     drums="soft", pad=True, purr=True))

def jingle(name, notes, bpm=140, kind="bell", extra=None):
    spb=60/bpm; total=(max(b+d for b,m,d in notes)+0.4)*spb
    buf=np.zeros(int(total*SR))
    for b,m,d in notes: add(buf,tone(m,d*spb,0.24,kind),b*spb)
    if extra: extra(buf,spb)
    save(name,buf,"64k")

jingle("jingle-opening.mp3",[(0,72,1),(1,76,1),(2,79,1),(3,84,2)],150)
jingle("jingle-victory.mp3",[(0,72,1),(1,72,1),(2,72,1),(3,76,1),(4,79,2),(6,84,3)],150)
jingle("jingle-fail.mp3",[(0,67,1.5),(1.5,66,1.5),(3,65,1.5),(4.5,62,3)],110,kind="pluck")
jingle("jingle-levelup.mp3",[(0,72,1),(0.7,76,1),(1.4,79,1),(2.1,84,1),(2.8,88,2.5)],160)
def can_extra(buf,spb):
    add(buf,noise(0.07,0.35),0); add(buf,noise(0.3,0.22,False),0.35*spb)
    add(buf,tone(88,0.5,0.10,"meow",glide=0.12),0.8*spb)
jingle("jingle-can-open.mp3",[(0.35,91,1),(0.7,86,1.5)],140,extra=can_extra)
print("done")
