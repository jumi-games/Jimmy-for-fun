#!/usr/bin/env python3
"""實機推廣片離線逐幀渲染（>=20fps，實際 30fps）。

不用即時錄影（headless 掉幀）：注入假時鐘接管 rAF/timer/performance.now，
每幀步進 33ms 虛擬時間 + 腳本操作（拖/按住/點擊），逐幀截圖後 ffmpeg 編碼
720x1280 直式 mp4（Threads/IG Reels/YT Shorts 通用）+ poster jpg。
CSS 動畫用 WAAPI currentTime 同步到虛擬時間，避免真實時間亂跑。

用法: ~/workspace/tools/pw-venv/bin/python tools/record_promo.py [slug...]
輸出: assets/promo/<slug>.mp4, assets/promo/<slug>-poster.jpg
"""
import functools, http.server, math, os, shutil, subprocess, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "promo"
FPS, STEP_MS = 30, 33
FONT = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"

FAKE_CLOCK = r"""
(() => {
  let now = 1000, rafQ = [], timers = [], seq = 1;
  performance.now = () => now;
  Date.now = () => 1735689600000 + now;
  window.requestAnimationFrame = cb => { rafQ.push(cb); return seq++; };
  window.cancelAnimationFrame = () => {};
  window.setTimeout = (cb, ms, ...a) => { const id = seq++; timers.push({id, at: now + (ms||0), cb, a, iv: 0}); return id; };
  window.setInterval = (cb, ms, ...a) => { const id = seq++; timers.push({id, at: now + (ms||0), cb, a, iv: Math.max(1, ms||0)}); return id; };
  const clear = id => { timers = timers.filter(t => t.id !== id); };
  window.clearTimeout = clear; window.clearInterval = clear;
  window.__vt = 0;
  window.__step = ms => {
    const target = now + ms;
    for (;;) {
      timers.sort((x, y) => x.at - y.at);
      const t = timers[0];
      if (!t || t.at > target) break;
      now = t.at; timers.shift();
      if (t.iv) timers.push({id: t.id, at: t.at + t.iv, cb: t.cb, a: t.a, iv: t.iv});
      try { t.cb(...t.a); } catch (e) {}
    }
    now = target; window.__vt += ms;
    const q = rafQ; rafQ = [];
    q.forEach(cb => { try { cb(now); } catch (e) {} });
    document.getAnimations().forEach(a => { try { a.pause(); a.currentTime = window.__vt; } catch (e) {} });
  };
})();
"""

def center(pg, sel):
    return pg.evaluate("""s=>{const e=document.querySelector(s);if(!e)return null;
      const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,
      rx:r.x,ry:r.y,w:r.width,h:r.height}}""", sel)

class Rec:
    """One game: script(pg, frame, t_sec) runs before each frame step."""
    def __init__(self, slug, title, seconds, script):
        self.slug, self.title, self.seconds, self.script = slug, title, seconds, script

def script_stretch(pg, i, t):
    # 3.6s 一輪：按住拖向魚（1.6s）→ 停住（0.5s）→ 放開抓 → 歡呼
    cyc = t % 3.6
    if cyc < 0.05 or getattr(pg, "_drag", None) is None and cyc < 1.6:
        g = pg.evaluate("""()=>{const s=document.getElementById('stage').getBoundingClientRect();
          const f=document.getElementById('fish').getBoundingClientRect();
          return{ax:s.x+s.width*.20,ay:s.y+s.height*.86,fx:f.x+f.width/2,fy:f.y+f.height/2}}""")
        pg._drag = g
    g = pg._drag
    if 0.3 <= cyc < 0.35:
        pg.mouse.move(g["ax"], g["ay"]); pg.mouse.down()
    elif 0.35 <= cyc < 1.95:
        k = min(1, (cyc - 0.35) / 1.6); k = 1 - (1 - k) ** 2
        pg.mouse.move(g["ax"] + (g["fx"] - g["ax"]) * k, g["ay"] + (g["fy"] - g["ay"]) * k)
    elif 2.45 <= cyc < 2.5:
        pg.mouse.up(); pg._drag = None

def script_meow(pg, i, t):
    if i == 5:
        pg._btn = center(pg, "#meowBtn")
    b = getattr(pg, "_btn", None)
    if not b: return
    cyc = t % 2.2
    if 0.2 <= cyc < 0.25:
        pg.mouse.move(b["x"], b["y"]); pg.mouse.down()
    elif 1.7 <= cyc < 1.75:
        pg.mouse.up()

def script_seagull(pg, i, t):
    if i == 8:
        c = center(pg, "#start")
        if c: pg.mouse.click(c["x"], c["y"])
        pg._cv = center(pg, "#cv")
    cv = getattr(pg, "_cv", None)
    if not cv or t < 0.4: return
    x = cv["x"] + math.sin(t * 2.4) * cv["w"] * 0.36
    y = cv["ry"] + cv["h"] * 0.55
    if i % 75 == 20:  # 揮掌打海鷗
        s = center(pg, "#swat")
        if s: pg.mouse.click(s["x"], s["y"])
    if i % 90 == 55:  # 丟薯條餵食
        s = center(pg, "#feed")
        if s: pg.mouse.click(s["x"], s["y"])
    pg.mouse.move(x, y)
    if i == 15: pg.mouse.down()

GAMES = [
    Rec("stretch-cat", "焗米拉長了！", 11, script_stretch),
    Rec("meow-shout", "焗米喊飯呢！", 10, script_meow),
    Rec("seagull-fries", "焗米與海鷗：薯條是我的！", 12, script_seagull),
]

def record(browser, port, rec):
    frames = Path(f"/tmp/promo-{rec.slug}")
    shutil.rmtree(frames, ignore_errors=True); frames.mkdir(parents=True)
    pg = browser.new_page(viewport={"width": 540, "height": 800})
    pg.add_init_script(FAKE_CLOCK)
    pg.goto(f"http://127.0.0.1:{port}/games/{rec.slug}/", wait_until="load")
    pg.wait_for_timeout(900)  # 等圖片載入（真實時間，虛擬時鐘未步進）
    n = int(rec.seconds * FPS)
    for i in range(n):
        rec.script(pg, i, i / FPS)
        pg.evaluate("ms=>window.__step(ms)", STEP_MS)
        pg.screenshot(path=str(frames / f"f{i:04d}.png"))
    pg.close()
    return frames, n

def encode(rec, frames, n):
    OUT.mkdir(parents=True, exist_ok=True)
    mp4 = OUT / f"{rec.slug}.mp4"
    title = rec.title.replace(":", "：")
    vf = (
        "scale=720:1067:flags=lanczos,pad=720:1280:0:96:color=0xfff3d6,"
        f"drawtext=fontfile={FONT}:text='{title}':fontsize=44:fontcolor=0x4a2c10:"
        "x=(w-text_w)/2:y=26,"
        f"drawtext=fontfile={FONT}:text='免費點開就玩 jumi-games.pages.dev':fontsize=34:"
        "fontcolor=0xa85a00:x=(w-text_w)/2:y=1196"
    )
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS),
                    "-i", str(frames / "f%04d.png"),
                    "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
                    "-vf", vf, "-c:v", "libx264", "-preset", "medium", "-crf", "23",
                    "-pix_fmt", "yuv420p", "-r", str(FPS), "-c:a", "aac", "-shortest",
                    "-movflags", "+faststart", str(mp4)], check=True)
    poster = OUT / f"{rec.slug}-poster.jpg"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(frames / f"f{int(n*0.62):04d}.png"),
                    "-vf", "scale=720:1067:flags=lanczos", "-q:v", "4", str(poster)], check=True)
    probe = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                            "-show_entries", "stream=avg_frame_rate,width,height,nb_frames",
                            "-show_entries", "format=duration,size", "-of", "csv", str(mp4)],
                           capture_output=True, text=True).stdout.strip().replace("\n", " ")
    print(f"{rec.slug}: frames={n} {probe} mp4={mp4.stat().st_size//1024}KB poster={poster.stat().st_size//1024}KB")

def main():
    want = sys.argv[1:] or [g.slug for g in GAMES]
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    port = srv.server_address[1]
    with sync_playwright() as p:
        b = p.chromium.launch()
        for rec in GAMES:
            if rec.slug in want:
                frames, n = record(b, port, rec)
                encode(rec, frames, n)
        b.close()
    srv.shutdown()

if __name__ == "__main__":
    main()
