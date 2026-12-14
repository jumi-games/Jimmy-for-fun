#!/usr/bin/env python3
"""Bake bge-small-zh-v1.5 embeddings for games/mood-picker/ + reskin audit.

Offline only. The browser cannot run the bge model (23MB ONNX + tokenizer
would be a heavy download on mobile), so this script pre-bakes:
  - one vector per game (title + one-line description + tag from homepage cards)
  - one prototype vector per mood (mean of several example phrases)
into games/mood-picker/vectors.json (int8-quantized, base64). The page then
matches the player's typed mood to a mood prototype with keyword + character
bigram scoring, and ranks games by cosine similarity to that prototype.
That limitation is stated on the page itself; do not claim live embedding.

Model: BAAI/bge-small-zh-v1.5 (MIT), quantized ONNX export
(Xenova/bge-small-zh-v1.5 onnx/model_quantized.onnx, 23MB) + tokenizer.json,
kept outside the repo in $BGE_DIR (default ~/workspace/tools/bge).
Geek lab 2026-12-14 verified the same weights as GGUF Q8 (26MB, RSS 99MB);
llama-cpp-python does not build on this VM, hence the ONNX runtime route.
Pooling: CLS token, L2-normalized (bge v1.5 recipe).

Run:  ~/workspace/tools/bge/venv/bin/python tools/bake_mood_vectors.py [--audit OUT.md]
Needs: onnxruntime, tokenizers, numpy (in that venv).
"""
import argparse, base64, html, json, os, re, sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer

ROOT = Path(__file__).resolve().parent.parent
BGE_DIR = Path(os.environ.get("BGE_DIR", Path.home() / "workspace/tools/bge"))

# Mood prototypes: example phrases are embedded and averaged. Keywords and
# phrases are also shipped as text so the page can score typed input against
# them (keyword hits + char-bigram overlap) without running the model.
MOODS = [
    dict(id="tired", label="累到想躺平", icon="🛌",
         phrases=["好累想躺平休息", "累死了只想睡覺", "沒力氣想放空發呆", "想窩著不動被摸肚子", "想睡午覺打盹不要吵我"],
         keywords=["累", "躺", "睡", "休息", "沒力", "放空", "耍廢", "懶", "疲倦", "想躺平"],
         reason="累就躺。焗米陪你躺，這款不用拚，躺著玩就好。"),
    dict(id="hungry", label="餓了想吃", icon="🍽️",
         phrases=["好餓想吃東西", "肚子餓想吃大餐", "想吃夜市小吃", "飯呢罐頭呢想吃飽"],
         keywords=["餓", "吃", "飯", "罐頭", "美食", "夜市", "肚子", "大餐", "嘴饞"],
         reason="餓了就喊！飯呢？這款保證越玩越餓，焗米先吃給你看。"),
    dict(id="angry", label="生氣想發洩", icon="💢",
         phrases=["好生氣想發洩", "火大想打東西出氣", "壓力大想砸東西", "不爽想揍人", "想打拳擊把東西全部推倒發洩"],
         keywords=["生氣", "火大", "發洩", "壓力", "不爽", "揍", "砸", "氣死", "煩躁", "推倒", "打架", "拳擊"],
         reason="氣就打！不要打焗米，打這款裡面的，喵——爽！"),
    dict(id="bored", label="無聊想刺激", icon="🎢",
         phrases=["好無聊想找刺激", "沒事做想玩點刺激的", "想挑戰反應速度", "無聊到想大叫"],
         keywords=["無聊", "刺激", "挑戰", "沒事", "找事", "反應", "快"],
         reason="無聊是病，焗米是藥。這款一開就吵，保證不無聊。"),
    dict(id="happy", label="開心想跳舞", icon="💃",
         phrases=["好開心想跳舞唱歌", "心情好想慶祝派對", "想跟著音樂搖擺", "開心到想大聲喵喵叫"],
         keywords=["開心", "跳舞", "唱歌", "派對", "音樂", "慶祝", "高興", "快樂", "搖"],
         reason="開心就跳！爪子舉起來，跟焗米一起張牙舞爪！"),
    dict(id="sad", label="難過想被安慰", icon="🥺",
         phrases=["心情不好想被安慰", "難過想有人陪", "想被抱抱蹭蹭", "低落想療癒一下", "想窩被爐喝熱湯被陪伴"],
         keywords=["難過", "傷心", "安慰", "陪", "抱", "哭", "低落", "療癒", "委屈", "想哭"],
         reason="過來，蹭一下。焗米不講道理，只陪你玩這款慢慢好起來。"),
    dict(id="brain", label="想動腦解謎", icon="🧩",
         phrases=["想動腦解謎推理", "想玩益智燒腦遊戲", "想找線索破案", "想挑戰記憶力"],
         keywords=["動腦", "解謎", "推理", "益智", "燒腦", "線索", "記憶", "謎", "聰明"],
         reason="腦子癢了？焗米歪頭看世界，你用腦子破這款。"),
    dict(id="money", label="想賺錢", icon="💰",
         phrases=["想賺錢發財", "想投資股票賺大錢", "想經營生意當老闆", "缺錢想致富"],
         keywords=["賺錢", "發財", "投資", "股票", "老闆", "生意", "致富", "錢", "經營"],
         reason="想賺錢？焗米是老闆，教你。這款先練，賺到記得分罐頭。"),
    dict(id="adventure", label="想冒險探索", icon="🗺️",
         phrases=["想去冒險探索世界", "想旅行到處逛逛", "想闖關探索未知地圖", "想出門走走看看"],
         keywords=["冒險", "探索", "旅行", "闖", "世界", "出門", "逛", "地圖", "未知"],
         reason="走！焗米帶路，眼睛霧霧的也要闖，這款地圖夠大。"),
    dict(id="fight", label="想打架競技", icon="🥊",
         phrases=["想打架格鬥對戰", "想跟對手競技分勝負", "想打拳比賽", "想推擠相撲贏對方"],
         keywords=["打架", "格鬥", "對戰", "競技", "比賽", "拳", "贏", "勝負", "相撲"],
         reason="來打！焗米爪子都舉好了，這款輸了不准哭。"),
    dict(id="chill", label="想放空療癒", icon="🍵",
         phrases=["想放空慢慢來", "想療癒放鬆心情", "想安靜地玩小遊戲", "想享受悠閒時光", "釣魚聽音樂慢慢放鬆"],
         keywords=["放空", "療癒", "放鬆", "安靜", "悠閒", "慢慢", "舒服", "平靜"],
         reason="慢慢來。焗米陪你放空，這款不吵你……大概啦。"),
    dict(id="laugh", label="想笑無厘頭", icon="🤣",
         phrases=["想笑想看無厘頭的東西", "想被逗笑哈哈大笑", "想玩搞笑荒謬的遊戲", "想看貓出糗"],
         keywords=["笑", "搞笑", "無厘頭", "荒謬", "哈哈", "逗", "出糗", "好笑"],
         reason="想笑？焗米本人就是笑話。這款笑到肚子痛不負責。"),
    dict(id="love", label="想談戀愛", icon="💕",
         phrases=["想談戀愛心動", "想被喜歡被追求", "想玩戀愛故事", "寂寞想找伴"],
         keywords=["戀愛", "心動", "喜歡", "追求", "寂寞", "伴", "愛", "告白"],
         reason="心動了？焗米只愛罐頭，但這款可以陪你心動。"),
    dict(id="care", label="想照顧貓", icon="🐾",
         phrases=["想照顧貓咪餵貓", "想摸貓肚子陪貓玩", "想養一隻貓當家人", "想幫貓洗澡看醫生"],
         keywords=["照顧", "餵貓", "摸貓", "養貓", "貓咪", "肚子", "陪貓"],
         reason="照顧焗米是榮幸。這款餵好摸滿，罐頭記得加倍。"),
    dict(id="speed", label="想飆速度", icon="🏎️",
         phrases=["想飆車追求速度感", "想跑步衝刺", "想玩賽車競速", "想快快快衝出去"],
         keywords=["飆", "速度", "賽車", "衝", "跑", "競速", "快"],
         reason="衝啊——！焗米跑起來耳朵都飛了，這款夠快。"),
    dict(id="create", label="想創作", icon="🎨",
         phrases=["想創作畫畫做音樂", "想自己做東西設計", "想捏一隻自己的貓", "想做影片當創作者", "想畫畫做音樂自己設計"],
         keywords=["創作", "畫", "設計", "做", "捏", "影片", "創作者", "音樂"],
         reason="想做東西？焗米公司歡迎你，這款做完記得給老闆看。"),
    dict(id="scared", label="有點怕怕的", icon="👻",
         phrases=["有點害怕想躲起來", "想玩恐怖驚嚇的遊戲", "怕黑想找安全感", "想被嚇一跳"],
         keywords=["怕", "恐怖", "嚇", "躲", "黑", "驚"],
         reason="怕就躲焗米後面。霧霧的眼睛看不清楚，反而不怕了。"),
    dict(id="tidy", label="想整理堆疊", icon="🧱",
         phrases=["想整理東西收納", "想堆疊積木疊高高", "想把東西排整齊", "想玩堆疊平衡遊戲"],
         keywords=["整理", "堆", "疊", "收納", "整齊", "積木", "平衡"],
         reason="疊起來！焗米最愛把東西推倒，你負責疊，我負責看。"),
    dict(id="shout", label="想大叫", icon="📣",
         phrases=["想大聲喊叫喵喵叫", "想唱歌大聲叫出來", "喉嚨癢想吼", "想吵鬧一番"],
         keywords=["大叫", "喊", "吼", "喵", "吵", "唱", "叫"],
         reason="叫出來！焗米全公司最吵，這款跟我一起吵。"),
    dict(id="luck", label="想試手氣", icon="🎲",
         phrases=["想試手氣抽獎", "想占卜看運勢", "想賭一把運氣", "想抽籤決定命運", "想抽命運罐頭試試運氣"],
         keywords=["手氣", "抽", "運勢", "占卜", "運氣", "籤", "命運", "賭"],
         reason="手氣交給焗米。抽到什麼吃什麼，不准反悔，喵。"),
]


def load_games():
    """Homepage cards are the curated title/description source of truth."""
    index = (ROOT / "index.html").read_text(encoding="utf-8")
    games = {}
    card_re = re.compile(
        r'<a class="card" href="games/([^/"]+)/"[^>]*?data-search="([^"]*)"[^>]*>\s*'
        r'<img src="([^"]+)"[^>]*>(?:\s*<span[^>]*>[^<]*</span>)?\s*'
        r'<div class="body"><h3>(.*?)</h3><p>(.*?)</p><span class="tag">(.*?)</span>',
        re.S)
    for slug, search, cover, title, desc, tag in card_re.findall(index):
        title = html.unescape(re.sub(r"<[^>]+>", "", title)).strip()
        # drop leading emoji/symbols from the card title
        title = re.sub(r"^[^0-9A-Za-z\u4e00-\u9fff]+", "", title).strip()
        games[slug] = dict(
            slug=slug, title=title,
            desc=html.unescape(re.sub(r"<[^>]+>", "", desc)).strip(),
            tag=html.unescape(re.sub(r"<[^>]+>", "", tag)).strip(),
            search=html.unescape(search).strip(),
            cover=cover, url=f"../{slug}/")
    # games on disk without a homepage card: fall back to their own meta
    for page in sorted((ROOT / "games").glob("*/index.html")):
        slug = page.parent.name
        if slug in games or slug == "mood-picker":
            continue
        text = page.read_text(encoding="utf-8", errors="ignore")
        t = re.search(r"<title>([^<|]+)", text)
        d = re.search(r'name="description" content="([^"]+)"', text)
        games[slug] = dict(
            slug=slug, title=(t.group(1).strip() if t else slug),
            desc=(html.unescape(d.group(1)).strip() if d else ""),
            tag="", search="", cover=f"assets/covers/{slug}.webp", url=f"../{slug}/")
    return [games[s] for s in sorted(games)]


class Embedder:
    def __init__(self):
        self.tok = Tokenizer.from_file(str(BGE_DIR / "tokenizer.json"))
        self.tok.enable_truncation(max_length=128)
        self.sess = ort.InferenceSession(
            str(BGE_DIR / "model_quantized.onnx"),
            providers=["CPUExecutionProvider"])
        self.inputs = {i.name for i in self.sess.get_inputs()}

    def encode(self, texts):
        encs = self.tok.encode_batch(texts)
        maxlen = max(len(e.ids) for e in encs)
        ids = np.zeros((len(encs), maxlen), dtype=np.int64)
        mask = np.zeros((len(encs), maxlen), dtype=np.int64)
        for i, e in enumerate(encs):
            ids[i, :len(e.ids)] = e.ids
            mask[i, :len(e.ids)] = 1
        feed = {"input_ids": ids, "attention_mask": mask}
        if "token_type_ids" in self.inputs:
            feed["token_type_ids"] = np.zeros_like(ids)
        out = self.sess.run(None, feed)[0]          # (n, len, 512)
        vecs = out[:, 0, :]                          # CLS pooling (bge v1.5)
        vecs = vecs / np.linalg.norm(vecs, axis=1, keepdims=True)
        return vecs.astype(np.float32)


def quantize_b64(vec):
    q = np.clip(np.round(vec * 127), -127, 127).astype(np.int8)
    return base64.b64encode(q.tobytes()).decode()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--audit", help="write reskin audit markdown here")
    args = ap.parse_args()

    games = load_games()
    emb = Embedder()
    print(f"games: {len(games)}")

    # sanity check mirroring the geek-lab probe
    probe = emb.encode(["焗米餓了想吃罐頭", "貓咪肚子餓想吃東西",
                        "股票市場今天大漲", "夜市小吃很好吃"])
    cos = probe @ probe[0]
    print(f"probe cos vs 基準: 近義={cos[1]:.3f} 股票={cos[2]:.3f} 夜市={cos[3]:.3f}")
    assert cos[1] > cos[3] > cos[2], "embedding sanity failed"

    game_texts = [f"{g['title']}。{g['desc']} {g['tag']} {g.get('search','')}" for g in games]
    game_vecs = emb.encode(game_texts)

    mood_out = []
    for m in MOODS:
        vec = emb.encode(m["phrases"]).mean(axis=0)
        vec = vec / np.linalg.norm(vec)
        mood_out.append({**{k: m[k] for k in ("id", "label", "icon", "phrases", "keywords", "reason")},
                         "vec": quantize_b64(vec)})
        top = np.argsort(-(game_vecs @ vec))[:3]
        print(f"mood {m['id']:10s} top3: " +
              ", ".join(f"{games[i]['title']}({(game_vecs @ vec)[i]:.2f})" for i in top))

    payload = {
        "meta": {
            "model": "BAAI/bge-small-zh-v1.5 (quantized ONNX, CLS pooling, dim 512)",
            "note": "Vectors pre-baked offline by tools/bake_mood_vectors.py. "
                    "The browser does NOT run the embedding model; it scores typed "
                    "mood text against mood keywords/phrases, then ranks games by "
                    "cosine to the baked mood prototype vector. vec = int8 quantized, base64.",
            "games": len(games), "moods": len(mood_out),
        },
        "games": [{**g, "vec": quantize_b64(v)} for g, v in zip(games, game_vecs)],
        "moods": mood_out,
    }
    out_path = ROOT / "games/mood-picker/vectors.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
                        encoding="utf-8")
    print(f"wrote {out_path} ({out_path.stat().st_size} bytes)")

    # ---- reskin audit: pairwise cosine over title+desc vectors ----
    sims = game_vecs @ game_vecs.T
    pairs = []
    for i in range(len(games)):
        for j in range(i + 1, len(games)):
            pairs.append((float(sims[i, j]), games[i], games[j]))
    pairs.sort(key=lambda p: -p[0])
    hot = [p for p in pairs if p[0] > 0.92]
    print(f"pairs total={len(pairs)} >0.92: {len(hot)}  max={pairs[0][0]:.3f}")
    for s, a, b in pairs[:15]:
        print(f"  {s:.3f}  {a['title']}({a['slug']}) <> {b['title']}({b['slug']})")

    if args.audit:
        lines = [
            "# 換皮稽核（bge-small-zh-v1.5 標題+一句描述向量，兩兩 cosine）",
            "",
            f"- 遊戲數：{len(games)}（games/ 下，含無首頁卡的 open-world；首頁 106 卡含漫畫/互動，不在此稽核）",
            f"- 配對總數：{len(pairs)}；相似度 > 0.92：**{len(hot)} 對**；最高 {pairs[0][0]:.3f}",
            "- 方法：tools/bake_mood_vectors.py，文字 = 標題。描述 標籤（首頁卡片文案）",
            "- 注意：這量的是文案語意相似，不是玩法/code 相似；高分先看是不是同題材系列作，再人工判定換皮。",
            "",
            "## > 0.92 清單",
            "",
        ]
        if hot:
            lines += [f"- {s:.3f} 《{a['title']}》({a['slug']}) <> 《{b['title']}》({b['slug']})"
                      for s, a, b in hot]
        else:
            lines.append("（無）")
        lines += ["", "## Top 30 最相似配對", ""]
        lines += [f"{n}. {s:.3f} 《{a['title']}》({a['slug']}) <> 《{b['title']}》({b['slug']})"
                  for n, (s, a, b) in enumerate(pairs[:30], 1)]
        # per-game nearest neighbour distribution
        nn = []
        for i, g in enumerate(games):
            row = sims[i].copy(); row[i] = -1
            j = int(np.argmax(row)); nn.append((float(row[j]), g, games[j]))
        nn.sort(key=lambda p: -p[0])
        lines += ["", "## 每款的最近鄰（前 20）", ""]
        lines += [f"- 《{a['title']}》({a['slug']}) 最近是 《{b['title']}》({b['slug']}) {s:.3f}"
                  for s, a, b in nn[:20]]
        Path(args.audit).parent.mkdir(parents=True, exist_ok=True)
        Path(args.audit).write_text("\n".join(lines) + "\n", encoding="utf-8")
        print(f"wrote audit {args.audit}")


if __name__ == "__main__":
    main()
