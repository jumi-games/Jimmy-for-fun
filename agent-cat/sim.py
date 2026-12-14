#!/usr/bin/env python3
"""焗米 agent 遊戲 v0.1 平衡模擬 — 數值與 DESIGN.md 完全一致。
跑法: python3 sim.py [局數]   預設每策略 10000 局, seed 固定可重現。
"""
import random, statistics, sys
from collections import Counter

MAX_TURN = 30
ACTIONS = ["feed", "rub", "play", "forage", "nap", "meow"]

# ---- 初始狀態 (DESIGN.md §2) ----
INIT = dict(hunger=50, mood=50, noise=10, energy=70, cans=2, score=0)

# ---- 隨機事件表 (DESIGN.md §4): 每回合 30% 觸發一事件, 權重抽 ----
# (id, weight, effect dict, 特殊旗標)
EVENTS = [
    ("fog_mistake", 14, dict(mood=-6, noise=6), None),          # 霧眼看錯: 把拖鞋當罐頭
    ("rub_ambush", 12, dict(mood=12, noise=-8, energy=-4), None),  # 蹭人突襲
    ("loud_echo", 12, dict(noise=16), None),                    # 吵到回音: 鄰居敲牆
    ("neighbor_can", 10, dict(cans=1, mood=6), None),           # 鄰居投餵
    ("cockroach", 10, dict(mood=10, energy=-10, hunger=-6), None),  # 追蟑螂
    ("sun_spot", 10, dict(energy=14, mood=8), None),            # 曬到太陽位
    ("can_rolled_away", 8, dict(cans=-1, mood=-8, noise=8), None),  # 罐頭滾走
    ("rainy_mood", 8, dict(mood=-10, energy=-6), None),         # 下雨煩躁
    ("smell_of_fish", 8, dict(hunger=12, noise=10), None),      # 聞到魚味暴動
    ("deep_purr", 8, dict(mood=14, noise=-12), None),           # 呼嚕大放送
]
EVENT_CHANCE = 0.35


def clamp(s):
    for k in ("hunger", "mood", "noise", "energy"):
        s[k] = max(0, min(120, s[k]))  # 允許衝破 100 判定結束, 上限 120 防溢出
    s["cans"] = max(0, min(9, s["cans"]))


def apply_action(s, act, rng, repeat):
    """回傳本回合得分增量。repeat = 與上一回合相同動作的連續次數(>=1 表示重複)。
    重複懲罰: 正面效果減半(向下取整方向), noise 額外 +6*repeat —— 無腦單招的代價。"""
    gain = 0
    damp = 0.5 if repeat >= 1 else 1.0  # 連續重複: 好處打折

    if act == "feed":
        if s["cans"] > 0:
            s["cans"] -= 1
            s["hunger"] -= int(32 * damp)
            s["mood"] += int(8 * damp)
            s["noise"] -= int(18 * damp)
            s["energy"] += 4
            gain = 20 if s["hunger"] >= 15 else 8  # 餓的時候餵才值錢, 亂餵浪費
        else:
            s["noise"] += 12  # 沒罐頭還喊餵: 「罐頭呢?!」
            s["mood"] -= 6
            gain = 0
    elif act == "rub":
        s["mood"] += int(14 * damp)
        s["noise"] -= int(12 * damp)
        s["energy"] -= 4
        s["hunger"] += 2
        gain = 10 if s["mood"] <= 85 else 3  # 心情滿了再蹭沒分
    elif act == "play":
        if s["energy"] >= 15:
            mood_before = s["mood"]
            s["mood"] += int(18 * damp)
            s["energy"] -= 15
            s["hunger"] += 8
            s["noise"] += 12
            # 越無聊玩越值錢: mood 50->18 分, mood 0->28, mood 100->8 (2026-12-15 平衡)
            gain = 8 + max(0, 100 - mood_before) // 5
        else:  # 累趴還玩: 玩具砸臉
            s["mood"] -= 10
            s["noise"] += 8
            gain = 0
    elif act == "forage":
        s["energy"] -= 12
        s["hunger"] += 6
        s["noise"] += 5
        r = rng.random()
        if r < 0.50:
            s["cans"] += 1
            gain = 12
        elif r < 0.60:
            s["cans"] += 2
            gain = 20
        else:
            s["mood"] -= 8
            gain = 2
    elif act == "nap":
        if s["hunger"] < 80:
            energy_before = s["energy"]
            s["energy"] += int(32 * damp)
            s["noise"] -= int(22 * damp)
            s["mood"] += int(6 * damp)
            s["hunger"] += 10
            # 越累睡越值錢: energy 95+->6 分, 55->11, 15->16 (2026-12-15 平衡)
            gain = 6 + max(0, 95 - energy_before) // 8
        else:  # 太餓睡不著, 餓醒大叫
            s["energy"] += 6
            s["noise"] += 14
            s["mood"] -= 8
            gain = 0
    elif act == "meow":
        s["noise"] += 22
        s["mood"] += int(6 * damp)
        r = rng.random()
        # 越餓叫越有人理: hunger 50->30%, 90->50% 投餵 (2026-12-15 平衡)
        p_feed = 0.30 + max(0, s["hunger"] - 50) / 200
        if r < p_feed:  # 吵到有人投餵
            s["hunger"] -= int(16 * damp)
            gain = 14
        elif r < p_feed + 0.10:  # 吵到掉罐頭
            s["cans"] += 1
            gain = 14
        else:
            gain = 4  # 純吵, 只拿吵鬧分
    if repeat >= 1:
        s["noise"] += 6 * min(repeat, 3)  # 「又來?」煩躁累積
    return gain


def end_of_turn(s, rng):
    """回合結算: 自然消耗 + 隨機事件 + 存活分。回傳事件 id 或 None。"""
    s["hunger"] += 6
    s["mood"] -= 5
    s["noise"] -= 3  # 鄰居慢慢消氣
    s["energy"] -= 4
    ev = None
    if rng.random() < EVENT_CHANCE:
        ev = rng.choices(EVENTS, weights=[e[1] for e in EVENTS])[0]
        for k, v in ev[2].items():
            s[k] += v
        ev = ev[0]
    clamp(s)
    # 存活分: 活著 + 心情好 + 安靜 = 分數; 這是逼 agent 平衡三者的核心
    s["score"] += 5 + (s["mood"] // 20) + (3 if s["noise"] < 40 else 0)
    return ev


def ending(s, turn):
    if s["noise"] >= 100:
        return "evicted"      # 被鄰居趕走
    if s["hunger"] >= 100:
        return "starved"      # 餓到爆叫
    if s["energy"] <= 0 and s["mood"] <= 0:
        return "collapsed"    # 累垮又崩潰
    if turn >= MAX_TURN:
        return "survived"
    return None


# ---- 策略 ----
def strat_random(s, rng, hist):
    return rng.choice(ACTIONS)

def strat_heuristic(s, rng, hist):
    """簡單啟發式: 看狀態選招, 避免連續重複。"""
    last = hist[-1] if hist else None
    def pick(*opts):
        for o in opts:
            if o != last:
                return o
        return opts[0]
    if s["noise"] >= 72:
        return pick("nap", "rub") if s["energy"] < 60 else pick("rub", "nap")
    if s["hunger"] >= 68:
        return pick("feed", "forage") if s["cans"] > 0 else pick("forage", "meow")
    if s["energy"] <= 22:
        return pick("nap", "rub")
    if s["cans"] == 0 and s["hunger"] >= 45:
        return pick("forage", "meow")
    if s["mood"] <= 38:
        return pick("play", "rub") if s["energy"] >= 30 else pick("rub", "nap")
    if s["hunger"] >= 52 and s["cans"] >= 2:
        return pick("feed", "play")
    # 平穩期: 輪替賺分/囤罐
    return pick("forage", "play", "rub") if s["cans"] < 3 else pick("play", "rub", "forage")

def make_spam(act):
    return lambda s, rng, hist: act


def play_one(strategy, rng):
    s = dict(INIT)
    hist = []
    for turn in range(1, MAX_TURN + 1):
        act = strategy(s, rng, hist)
        repeat = 0
        for h in reversed(hist):
            if h == act:
                repeat += 1
            else:
                break
        s["score"] += apply_action(s, act, rng, repeat)
        hist.append(act)
        clamp(s)
        end = ending(s, turn)
        if end and end != "survived":
            return s["score"], turn, end
        end_of_turn(s, rng)
        end = ending(s, turn)
        if end:
            return s["score"], turn, end
    return s["score"], MAX_TURN, "survived"


def run(name, strategy, n, seed):
    rng = random.Random(seed)
    scores, turns, ends = [], [], Counter()
    for _ in range(n):
        sc, t, e = play_one(strategy, rng)
        scores.append(sc); turns.append(t); ends[e] += 1
    scores_sorted = sorted(scores)
    def pct(p):
        return scores_sorted[min(n - 1, int(p * n))]
    print(f"{name:14s} 平均分 {statistics.mean(scores):7.1f}  中位 {pct(0.5):4d}  "
          f"P10 {pct(0.1):4d}  P90 {pct(0.9):4d}  最高 {max(scores):4d}  "
          f"活滿30 {ends['survived']/n*100:5.1f}%  平均回合 {statistics.mean(turns):5.1f}  "
          f"結局 {dict(ends)}")
    return scores, ends


if __name__ == "__main__":
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 10000
    print(f"每策略 {n} 局, seed=20261214")
    run("啟發式", strat_heuristic, n, 20261214)
    run("隨機", strat_random, n, 20261214)
    for a in ACTIONS:
        run(f"單招:{a}", make_spam(a), n, 20261214)
