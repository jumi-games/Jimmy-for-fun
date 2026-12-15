#!/usr/bin/env python3
"""焗米 AI 合成喵聲生成器（免費、本地、無外部模型）。

種子 = 2026-12-15 真焗米錄音剪出的 10 段喵叫 + 4 段呼嚕（assets/meow/）。
方法 = LPC 聲道分析/合成（source-filter vocoder）：
  1. 對種子喵做逐幀 LPC，抽出焗米的聲道共振（音色）；
  2. 依情緒設計新的 F0 軌跡（開心上揚短啾、餓長嚎、生氣低吼、撒嬌顫音…）；
  3. 諧波+噪聲激勵通過種子聲道濾波器，重新合成——不是變調複製原檔。
呼嚕 = 真呼嚕種子顆粒交叉淡化延長 + 25Hz 振幅調變。
誠實標示：產出全是合成聲，檔名 synth-*，不得冒充真錄音。

用法: python3 tools/meow_synth.py   （需 ffmpeg、numpy、scipy）
產出: assets/meow/synth/*.mp3 + games/meow-subtitle/sounds/synth-*.mp3 + manifest.json
"""
import json, os, subprocess, sys, tempfile
import numpy as np
from scipy.io import wavfile
from scipy.signal import lfilter, get_window

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEED_DIR = os.path.join(ROOT, "assets", "meow")
OUT_DIR = os.path.join(SEED_DIR, "synth")
GAME_DIR = os.path.join(ROOT, "games", "meow-subtitle", "sounds")
SR = 22050
rng = np.random.default_rng(20261215)


def load_mp3(path):
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as t:
        tmp = t.name
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-ac", "1", "-ar", str(SR), tmp], check=True)
    sr, x = wavfile.read(tmp)
    os.unlink(tmp)
    return x.astype(np.float64) / 32768.0


def save_mp3(x, path):
    x = np.clip(x, -0.99, 0.99)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as t:
        tmp = t.name
    wavfile.write(tmp, SR, (x * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-codec:a", "libmp3lame",
                    "-b:a", "64k", path], check=True)
    os.unlink(tmp)


def lpc_coeffs(frame, order=20):
    """Levinson-Durbin LPC，回傳 [1, a1..ap]。"""
    x = frame * get_window("hamming", len(frame))
    r = np.correlate(x, x, mode="full")[len(x) - 1: len(x) + order]
    if r[0] <= 1e-12:
        return np.r_[1.0, np.zeros(order)]
    a = np.zeros(order + 1); a[0] = 1.0
    e = r[0]
    for i in range(1, order + 1):
        acc = r[i] + np.dot(a[1:i], r[i - 1:0:-1])
        k = -acc / e
        a_new = a.copy()
        a_new[1:i] += k * a[i - 1:0:-1]
        a_new[i] = k
        a = a_new
        e *= (1 - k * k)
        if e <= 1e-12:
            break
    return a


def seed_vocal_tract(x):
    """取種子能量最高段的平均 LPC = 焗米聲道音色。"""
    hop, win = 256, 1024
    frames = [x[i:i + win] for i in range(0, max(1, len(x) - win), hop)]
    energy = [np.mean(f ** 2) for f in frames]
    top = np.argsort(energy)[-max(3, len(frames) // 3):]
    coeffs = np.mean([lpc_coeffs(frames[i]) for i in top], axis=0)
    coeffs[0] = 1.0
    # 頻寬擴展保穩定，避免合成爆音
    coeffs[1:] *= 0.97 ** np.arange(1, len(coeffs))
    return coeffs


def synth_meow(tract, dur, f0_curve, noise_mix=0.12, vib_hz=0.0, vib_depth=0.0,
               am_hz=0.0, am_depth=0.0, attack=0.06, release=0.25):
    """f0_curve: list of (t_frac, hz) 控制點，log 內插成新音高軌跡。"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    frac = t / dur
    pts_t = np.array([p[0] for p in f0_curve]); pts_f = np.log([p[1] for p in f0_curve])
    f0 = np.exp(np.interp(frac, pts_t, pts_f))
    if vib_hz:
        f0 *= 1 + vib_depth * np.sin(2 * np.pi * vib_hz * t) * np.minimum(1, frac * 3)
    phase = np.cumsum(2 * np.pi * f0 / SR)
    # 諧波激勵（鋸齒近似）+ 氣聲噪聲
    exc = np.zeros(n)
    for h in range(1, 14):
        exc += np.sin(h * phase) / h ** 1.7
    exc += noise_mix * rng.standard_normal(n)
    # 逐幀聲道濾波（同音色、微擾共振讓它活一點）
    y = np.zeros(n); zi = np.zeros(len(tract) - 1)
    hop = 512
    for i in range(0, n, hop):
        seg = exc[i:i + hop]
        a = tract.copy()
        a[1:] *= 1 + 0.02 * np.sin(2 * np.pi * frac[i] * 2)
        out, zi = lfilter([1.0], a, seg, zi=zi)
        y[i:i + hop] = out
    env = np.minimum(1, t / attack) * np.minimum(1, (dur - t) / release)
    env = np.clip(env, 0, 1) ** 0.8
    if am_hz:
        env *= 1 - am_depth / 2 + am_depth / 2 * np.sin(2 * np.pi * am_hz * t)
    y *= env
    # 高通去隆隆 + 低通壓掉合成毛邊（真喵 centroid 約 1100-1400Hz）+ 正規化
    y = lfilter([1, -0.97], [1], y)
    y = lfilter([0.32], [1, -0.68], y)
    y = lfilter([0.32], [1, -0.68], y)
    peak = np.max(np.abs(y)) or 1
    return y / peak * 0.79


def synth_purr(seed, dur=2.4):
    """真呼嚕種子顆粒交叉淡化延長，保留真低頻脈動。"""
    grain = int(0.35 * SR); fade = int(0.12 * SR)
    n = int(dur * SR); y = np.zeros(n); pos = 0
    starts = rng.integers(0, max(1, len(seed) - grain), size=40)
    for s in starts:
        if pos >= n:
            break
        g = seed[s:s + grain].copy()
        w = np.ones(grain)
        w[:fade] *= np.linspace(0, 1, fade); w[-fade:] *= np.linspace(1, 0, fade)
        end = min(n, pos + grain)
        y[pos:end] += g[:end - pos] * w[:end - pos]
        pos += grain - fade
    t = np.arange(n) / SR
    y *= np.minimum(1, t / 0.3) * np.minimum(1, (dur - t) / 0.4)
    peak = np.max(np.abs(y)) or 1
    return y / peak * 0.79


def stats(x):
    spec = np.abs(np.fft.rfft(x * get_window("hann", len(x))))
    freqs = np.fft.rfftfreq(len(x), 1 / SR)
    total = spec.sum() or 1
    return {
        "dur_s": round(len(x) / SR, 2),
        "peak_hz": int(freqs[np.argmax(spec)]),
        "centroid_hz": int((freqs * spec).sum() / total),
        "low_pct": round(100 * spec[freqs < 200].sum() / total, 1),
        "mid_pct": round(100 * spec[(freqs >= 300) & (freqs < 2000)].sum() / total, 1),
        "peak_db": round(20 * np.log10(np.max(np.abs(x)) or 1e-9), 1),
    }


# 情緒配方：(檔名, 中文名, 種子, 時長, F0軌跡, kwargs)
RECIPES = [
    ("synth-happy-01", "開心啾啾", 9, 0.42, [(0, 520), (0.35, 880), (1, 640)], dict(noise_mix=0.08)),
    ("synth-happy-02", "開心雙啾", 7, 0.55, [(0, 600), (0.25, 920), (0.45, 620), (0.7, 950), (1, 660)], dict(noise_mix=0.08)),
    ("synth-happy-03", "蹭蹭開心喵", 9, 0.7, [(0, 480), (0.4, 760), (0.75, 700), (1, 520)], dict(vib_hz=18, vib_depth=0.03)),
    ("synth-hungry-01", "餓了長嚎", 1, 1.15, [(0, 380), (0.3, 620), (0.65, 580), (1, 340)], dict(noise_mix=0.16, release=0.4)),
    ("synth-hungry-02", "飯呢連環喊", 2, 1.3, [(0, 420), (0.2, 700), (0.38, 430), (0.58, 720), (0.76, 440), (1, 360)], dict(noise_mix=0.15)),
    ("synth-hungry-03", "罐頭呢委屈喊", 4, 0.95, [(0, 460), (0.35, 680), (0.7, 560), (1, 390)], dict(vib_hz=14, vib_depth=0.035, noise_mix=0.13)),
    ("synth-angry-01", "生氣低吼", 3, 0.8, [(0, 300), (0.3, 260), (1, 210)], dict(noise_mix=0.3, am_hz=32, am_depth=0.55, attack=0.03)),
    ("synth-angry-02", "抗議怒喵", 3, 0.6, [(0, 520), (0.25, 760), (0.55, 500), (1, 300)], dict(noise_mix=0.24, am_hz=26, am_depth=0.4, attack=0.025)),
    ("synth-angry-03", "老闆發火", 6, 0.9, [(0, 360), (0.3, 640), (0.6, 600), (1, 280)], dict(noise_mix=0.22, am_hz=22, am_depth=0.45)),
    ("synth-coquet-01", "撒嬌顫音", 9, 0.85, [(0, 640), (0.4, 860), (1, 700)], dict(vib_hz=24, vib_depth=0.055, noise_mix=0.07)),
    ("synth-coquet-02", "蹭人小奶音", 10, 0.6, [(0, 700), (0.45, 940), (1, 760)], dict(vib_hz=20, vib_depth=0.04, noise_mix=0.06)),
    ("synth-coquet-03", "翻肚撒嬌", 4, 1.0, [(0, 560), (0.3, 820), (0.6, 760), (1, 600)], dict(vib_hz=16, vib_depth=0.05, noise_mix=0.08, release=0.35)),
    ("synth-sleepy-01", "睡前夢話喵", 10, 0.9, [(0, 420), (0.4, 500), (1, 320)], dict(noise_mix=0.1, attack=0.15, release=0.45)),
    ("synth-surprise-01", "驚嚇尖叫", 8, 0.45, [(0, 700), (0.2, 1150), (1, 620)], dict(noise_mix=0.2, attack=0.015)),
]


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    seeds = {i: load_mp3(os.path.join(SEED_DIR, f"meow-{i:02d}.mp3")) for i in range(1, 11)}
    tracts = {i: seed_vocal_tract(x) for i, x in seeds.items()}
    print("種子統計:", {i: stats(x) for i, x in list(seeds.items())[:3]})
    manifest = []
    for name, label, seed_no, dur, curve, kw in RECIPES:
        y = synth_meow(tracts[seed_no], dur, curve, **kw)
        save_mp3(y, os.path.join(OUT_DIR, name + ".mp3"))
        save_mp3(y, os.path.join(GAME_DIR, name + ".mp3"))
        s = stats(y)
        manifest.append({"file": name + ".mp3", "label": label, "seed": f"meow-{seed_no:02d}",
                         "synthetic": True, **s})
        print(name, label, s)
    for i in range(1, 5):
        seed = load_mp3(os.path.join(SEED_DIR, f"purr-{i:02d}.mp3"))
        y = synth_purr(seed, dur=2.4)
        name = f"synth-purr-0{i}"
        save_mp3(y, os.path.join(OUT_DIR, name + ".mp3"))
        save_mp3(y, os.path.join(GAME_DIR, name + ".mp3"))
        s = stats(y)
        manifest.append({"file": name + ".mp3", "label": f"延長呼嚕{i}", "seed": f"purr-{i:02d}",
                         "synthetic": True, **s})
        print(name, s)
    with open(os.path.join(OUT_DIR, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"method": "LPC source-filter resynthesis seeded by real Jumi recordings",
                   "honest_label": "全部合成聲，非真錄音", "clips": manifest}, f,
                  ensure_ascii=False, indent=1)
    total = sum(os.path.getsize(os.path.join(OUT_DIR, m["file"])) for m in manifest)
    print(f"完成 {len(manifest)} 段合成喵聲，總 {total/1024:.0f}KB")


if __name__ == "__main__":
    main()
