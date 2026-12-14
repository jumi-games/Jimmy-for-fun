#!/usr/bin/env python3
"""agent-cat 平衡回歸工具: bot 遺傳進化定標難度天花板 + 退化策略偵測。

模擬對象 (不是自編遊戲): agent-cat/sim.py —— 30 回合、6 招
(feed/rub/play/forage/nap/meow)、狀態 hunger/mood/noise/energy/cans、
每回合 35% 隨機事件、連續重複招效果減半+noise 懲罰, 結局
survived/starved/evicted/collapsed, 分數=動作分+存活分。
策略基因組: 6 招 x 8 特徵 (bias, hunger, mood, noise, energy, cans,
is_repeat, turn_frac, 皆正規化) 權重矩陣, argmax 選招。

原型: geek-round2/bot_evolution.py (60 族群 x 40 代 x 每基因 24 局,
共 88,540 局, 冠軍 held-out 5000 局平均 696.2, 啟發式 672.3, 隨機 199.7)。
2026-12-15 平衡改版後實測: pop60/eval24 的優化器太弱 (15 代冠軍
610.8 只用 3 招、輸啟發式 684.2 達 73 分, 換種子招數就變), 量到的
是優化器上限不是遊戲天花板; 改 pop120/eval48/40 代後冠軍 689.0
用 4 招 (feed/rub/forage/nap, eff 3.66)。回歸帶不變 [620, 740] ——
跌破代表平衡改動讓遊戲變難/不可達, 衝破代表變太簡單或出現刷分
漏洞。啟發式與隨機兩個錨點同時量, 分辨是天花板移動還是整個
分數尺度移動。

退化策略偵測: 在 held-out 局數中統計每招使用占比, 占比 >=1% 算
「有在用」; 實際使用 <=3 招 (6 招的一半以下) 標記 DEGENERATE。
理由: 最優策略只靠半數以下招式 = 其餘招是死招, 設計意圖的
取捨不存在。舊平衡原型冠軍只用 forage/feed/rub 三招 (強優化器
pop120/eval96 實測: 全 6 招最佳 687.7、限 3 招最佳 695.3, 死招
確認); 2026-12-15 改版 (心情變稀缺: feed mood+12->8、forage 成功
不給 mood 且 energy-10->12、mood 衰減 -4->5; 死招收益改狀態條件:
play 越無聊越值錢、nap 越累越值錢、meow 越餓越有人理) 後強優化器
實測全 6 招最佳 682.9 用 4 招、限 3 招最佳 644.7, 差距 +38.2,
第 4 招 (nap) 是真的需要, 不是硬塞。play/meow 在最優策略仍
<1%, 是已知殘留: 它們的生態位 (低 mood/高 hunger) 在最優玩法
很少出現。
偵測器本身用正/負對照驗證: 單招 spam 與雙招交替必須被標記,
啟發式與隨機 (用 5-6 招) 必須不被標記; 對照錯一個工具就 FAIL。

用法: python3 tools/bot_balance_regression.py [--gens 40] [--strict]
--strict: 冠軍退化也算 FAIL (exit 1); 預設只警告, exit 看天花板與對照。
"""
import argparse
import json
import math
import random
import statistics
import sys
import time
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "agent-cat"))
import sim  # noqa: E402

ACTIONS = sim.ACTIONS
NF = 8
SEED = 20261215          # 與原型相同: 前 15 代軌跡可逐代對照原型 CSV
POP, EVAL_N = 120, 48    # 2026-12-15: pop60/eval24 優化器太弱, 冠軍常輸啟發式 60+ 分且招數是種子樂透
CEILING_BAND = (620.0, 740.0)   # 15 代冠軍 held-out 平均的回歸帶
PROTOTYPE_CEILING_40GEN = 696.2
USED_SHARE_MIN = 0.01    # 占比 >=1% 才算有在用這招
DEGENERATE_MAX_ACTIONS = 3


def features(s, hist):
    return [1.0, s["hunger"] / 100, s["mood"] / 100, s["noise"] / 100,
            s["energy"] / 100, s["cans"] / 5, 0.0, len(hist) / 30]


def make_strategy(genome, counter=None):
    def strat(s, rng, hist):
        f = features(s, hist)
        last = hist[-1] if hist else None
        best, bestv = None, -1e18
        for i, a in enumerate(ACTIONS):
            f[6] = 1.0 if a == last else 0.0
            v = sum(genome[i * NF + j] * f[j] for j in range(NF))
            if v > bestv:
                bestv, best = v, a
        if counter is not None:
            counter[best] += 1
        return best
    return strat


def counted(strategy, counter):
    def strat(s, rng, hist):
        a = strategy(s, rng, hist)
        counter[a] += 1
        return a
    return strat


def evaluate(strategy, n, seed):
    rng = random.Random(seed)
    scores, ends = [], Counter()
    for _ in range(n):
        sc, _t, e = sim.play_one(strategy, rng)
        scores.append(sc)
        ends[e] += 1
    return statistics.mean(scores), ends, scores


def degenerate_report(counter):
    """退化偵測: 回傳 (is_degenerate, used_actions, share_pct, eff_actions)。
    eff_actions = exp(Shannon entropy), 連續版的有效招數, 輔助判讀。"""
    total = sum(counter.values())
    share = {a: counter.get(a, 0) / total for a in ACTIONS}
    used = [a for a in ACTIONS if share[a] >= USED_SHARE_MIN]
    entropy = -sum(p * math.log(p) for p in share.values() if p > 0)
    return (len(used) <= DEGENERATE_MAX_ACTIONS, used,
            {a: round(share[a] * 100, 1) for a in ACTIONS if share[a] > 0},
            round(math.exp(entropy), 2))


def evolve(gens):
    rng = random.Random(SEED)
    pop = [[rng.gauss(0, 1) for _ in range(len(ACTIONS) * NF)]
           for _ in range(POP)]
    rows, total_games, champion = [], 0, None
    for gen in range(gens + 1):
        seed = 900000 + gen * 1000  # 每代換種子防背題, 同代全員同題
        fits = [evaluate(make_strategy(g), EVAL_N, seed)[0] for g in pop]
        total_games += POP * EVAL_N
        order = sorted(range(POP), key=lambda i: -fits[i])
        best = pop[order[0]]
        held = None
        if gen % 5 == 0 or gen == gens:
            held, held_ends, _ = evaluate(make_strategy(best), 500, 555000 + gen)
            total_games += 500
        rows.append(dict(gen=gen, train_best=round(fits[order[0]], 2),
                         train_mean=round(statistics.mean(fits), 2),
                         heldout500=round(held, 1) if held is not None else None))
        print(f"gen{gen:2d} train_best={fits[order[0]]:7.1f} "
              f"train_mean={statistics.mean(fits):7.1f}"
              + (f" heldout500={held:.1f}" if held is not None else ""))
        if gen == gens:
            champion = best
            break
        elites = [pop[i][:] for i in order[:4]]
        sigma = 0.35 * (0.97 ** gen) + 0.05

        def parent():
            cands = rng.sample(range(POP), 3)
            return pop[max(cands, key=lambda i: fits[i])]

        children = []
        while len(children) < POP - len(elites):
            a, b = parent(), parent()
            child = [a[j] if rng.random() < 0.5 else b[j]
                     for j in range(len(a))]
            child = [x + (rng.gauss(0, sigma) if rng.random() < 0.25 else 0)
                     for x in child]
            children.append(child)
        pop = elites + children
    return champion, rows, total_games


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--gens", type=int, default=40)
    ap.add_argument("--strict", action="store_true",
                    help="冠軍退化也算 FAIL")
    args = ap.parse_args()
    t0 = time.time()

    champion, rows, total_games = evolve(args.gens)

    # 天花板定標: 冠軍 held-out 5000 局 (種子與訓練不重疊, 同原型最終對照)
    counter = Counter()
    champ_mean, champ_ends, scores = evaluate(
        make_strategy(champion, counter), 5000, 777000)
    total_games += 5000
    ss = sorted(scores)
    print(f"\n天花板 champion_gen{args.gens} heldout5000 mean={champ_mean:.1f} "
          f"median={ss[2500]} p10={ss[500]} p90={ss[4500]} "
          f"survived={champ_ends['survived'] / 50:.1f}% "
          f"(原型40代={PROTOTYPE_CEILING_40GEN}, 回歸帶={CEILING_BAND})")
    ceiling_ok = CEILING_BAND[0] <= champ_mean <= CEILING_BAND[1]

    # 錨點: 啟發式 / 隨機 (同種子 5000 局, 同原型)
    anchors = {}
    for name, strat in [("heuristic", sim.strat_heuristic),
                        ("random", sim.strat_random)]:
        mean, ends, _ = evaluate(strat, 5000, 777000)
        total_games += 5000
        anchors[name] = round(mean, 1)
        print(f"錨點 {name:9s} heldout5000 mean={mean:.1f} "
              f"survived={ends['survived'] / 50:.1f}%")

    # 難度掃描: 事件機率動天花板多少 (每格 1000 局)
    sweep = []
    orig = sim.EVENT_CHANCE
    for ec in (0.0, 0.35, 0.65):
        sim.EVENT_CHANCE = ec
        mean, ends, _ = evaluate(make_strategy(champion), 1000, 888000)
        total_games += 1000
        sweep.append(dict(event_chance=ec, mean=round(mean, 1),
                          survived_pct=round(ends["survived"] / 10, 1)))
        print(f"掃描 event_chance={ec:.2f} champion mean={mean:.1f} "
              f"survived={ends['survived'] / 10:.1f}%")
    sim.EVENT_CHANCE = orig

    # 退化偵測: 冠軍 + 正/負對照 (對照各 1000 局)
    is_deg, used, share, eff = degenerate_report(counter)
    print(f"\n退化偵測 champion: used={used} share%={share} "
          f"eff_actions={eff} -> {'DEGENERATE' if is_deg else 'ok'}")

    def alternate(a, b):
        return lambda s, rng, hist: a if len(hist) % 2 == 0 else b

    controls = [
        ("spam_forage(1招,應標記)", sim.make_spam("forage"), True),
        ("alternate_forage_feed(2招,應標記)", alternate("forage", "feed"), True),
        ("heuristic(應不標記)", sim.strat_heuristic, False),
        ("random(應不標記)", sim.strat_random, False),
    ]
    controls_ok = True
    control_rows = []
    for name, strat, expect_deg in controls:
        c = Counter()
        evaluate(counted(strat, c), 1000, 999000)
        total_games += 1000
        deg, cused, cshare, ceff = degenerate_report(c)
        ok = deg == expect_deg
        controls_ok &= ok
        control_rows.append(dict(name=name, degenerate=deg, used=cused,
                                 eff_actions=ceff, expect=expect_deg, ok=ok))
        print(f"對照 {name}: used={cused} eff={ceff} "
              f"degenerate={deg} expect={expect_deg} {'PASS' if ok else 'FAIL'}")

    elapsed = time.time() - t0
    verdict_ok = ceiling_ok and controls_ok and not (args.strict and is_deg)
    print(f"\n{'PASS' if verdict_ok else 'FAIL'}: ceiling_in_band={ceiling_ok} "
          f"detector_controls={controls_ok} champion_degenerate={is_deg} "
          f"gens={args.gens} total_games={total_games} time={elapsed:.1f}s")
    print("JSON " + json.dumps(dict(
        gens=args.gens, pop=POP, eval_per_genome=EVAL_N, seed=SEED,
        total_games=total_games, seconds=round(elapsed, 1),
        per_gen=rows, ceiling_mean=round(champ_mean, 1),
        ceiling_band=CEILING_BAND, ceiling_ok=ceiling_ok,
        prototype_ceiling_40gen=PROTOTYPE_CEILING_40GEN,
        anchors=anchors, difficulty_sweep=sweep,
        champion_degenerate=is_deg, champion_used=used,
        champion_share_pct=share, champion_eff_actions=eff,
        controls=control_rows, controls_ok=controls_ok,
        verdict="PASS" if verdict_ok else "FAIL"), ensure_ascii=False))
    return 0 if verdict_ok else 1


if __name__ == "__main__":
    sys.exit(main())
