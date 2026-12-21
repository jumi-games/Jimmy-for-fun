/* 再摸一下就好 — 原創純邏輯（可測）
 *
 * mindset 十欄（2026-12-21 品質深修補齊，派工必填、缺欄不准派）：
 * 1 核心循環：滑摸焗米累積未收愛心（每下更值錢）→ 讀尾巴/耳朵/抬爪判斷翻臉時機 →
 *   收手入袋（她歪頭蹭你）或貪再一下被咬歸零；10 輪或三隻手咬光結束。
 * 2 真實恐懼：貓奴的著名遺言——「再摸一下就好」然後被咬。怕的不是輸分，
 *   是親手把到手的愛心和連鎖一起賭掉；恐懼在機制裡（歸零＋比例扣分＋連鎖斷），不在文案。
 * 3 決策：每一下都是同一個決策：現在收（入袋總額含獎金與連鎖倍率，鈕上看得到）
 *   vs 再摸一下（下一一下值多少，鈕旁看得到，但忍耐上限是謎）。賭注全攤開，謎只留貓。
 * 4 風險/可輸後果：被咬＝未收全歸零＋已收扣 max(100, 已收的 22%)＋少一隻手（共三隻）
 *   ＋連鎖倍率歸零。後期分數越大咬得越痛，貪到自殺不再是最賺策略（模擬驗證）。
 * 5 退化策略必輸：不動=0；一直摸/狂滑=被咬歸零；亂按、固定下數、只摸一下
 *   均分都遠低於讀訊號（QA sim 200 seeds，門檻見 qa-quality-stroke/SELF-CATCH.md）。
 * 6 即時回饋：每下同幀聲光（呼嚕 pitch 隨危險上升、愛心粒子、+分浮字）；
 *   急摸立刻變灰變少分；危險時 tell 變色、暗角脈動、抬爪警告。
 * 7 快失敗快重來：被咬 1.4 秒演出後自動下一輪；結算一鍵原地再摸，最佳分保留。
 * 8 目標一眼懂：首屏一句話「滑摸賺♥，翻臉前收手，被咬全歸零」；
 *   收手鈕永遠顯示現在收能拿多少，旁邊顯示再摸一下值多少。
 * 9 分享時刻：結算戰書圖卡——真焗米臉＋分數＋羞辱稱號印章＋點名下一個奴才＋輸的代價。
 * 10 誠實量測：稱號看打法（被咬/急摸擋大師）；門檻由模擬校準不靠感覺；
 *   不自稱好玩，外部回玩/轉傳才是熱量。
 *
 * 貓的翻臉不可預測：忍耐上限每輪是謎，尾巴甩速/耳朵/歪頭/抬爪是唯一線索，
 * 而且有時她在演（bluff 尾巴狂甩其實還能摸）、有時笑面虎（sneaky 很安靜突然咬）。
 * 節奏連續：每下間隔 <550ms 開始急，越急分打折越兇、忍耐消耗越快。
 * 連鎖：連續收手不被咬，每次入袋倍率 +12%（上限 +60%）；被咬連鎖歸零——
 * 這是「見好就收」的複利，也是貪心的真正代價。 */
(function (global) {
  'use strict';
  var ROUNDS = 10;          // 摸滿 10 輪她就睡了
  var HANDS = 3;
  var PACE_MS = 550;        // 每下間隔比這短就開始急（550ms 以上是慢摸，不罰）
  var FAST_COUNT_MS = 480;  // 間隔比這短算一次「急摸」，計入稱號的急摸比例
  var BITE_PENALTY_MIN = 100;   // 被咬已收至少扣這麼多
  var BITE_PENALTY_RATE = 0.22; // 或已收的 22%，取大者——後期咬得更痛
  var STREAK_STEP = 0.12;       // 連續收手每次 +12% 入袋倍率
  var STREAK_CAP = 5;           // 上限 +60%

  function hashSeed(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
  function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

  function startRound(s) {
    var r = s.rand;
    // 忍耐上限：前期 5~14 下、越後面越沒耐心。範圍拉寬，
    // 固定下數不看訊號的人不是太早收就是被咬，讀訊號才摸得深。
    var hi = 14 - s.round * 0.6;
    var lo = Math.max(3.5, 5 - s.round * 0.25);
    s.tolerance = lo + r() * (hi - lo);
    var m = r();
    s.mood = m < 0.55 ? 'normal' : (m < 0.78 ? 'bluff' : 'sneaky');
    s.strokes = 0;
    s.extra = 0;            // 急摸累積的額外煩躁
    s.unbanked = 0;
    s.signal = 0;
    s.lastStrokeAt = -1e9;
  }

  function createGame(seedStr) {
    var s = {
      rand: rng(hashSeed(String(seedStr == null ? 'one-more-stroke' : seedStr))),
      round: 0, hands: HANDS, banked: 0, bites: 0, banks: 0,
      totalStrokes: 0, fastStrokes: 0, bestBank: 0, done: false, result: null,
      streak: 0, bestStreak: 0,
      tolerance: 0, mood: 'normal', strokes: 0, extra: 0,
      unbanked: 0, signal: 0, lastStrokeAt: -1e9, now: 0
    };
    startRound(s);
    return s;
  }

  function load(s) { return s.strokes + s.extra; }
  function streakMult(s) { return 1 + STREAK_STEP * Math.min(STREAK_CAP, s.streak); }

  // 她身體給的線索：0=呼嚕放鬆，1=尾巴狂甩耳朵壓平抬爪。含演技與雜訊，不可全信。
  function computeSignal(s) {
    var base = load(s) / s.tolerance;
    var offset = s.mood === 'bluff' ? 0.24 : (s.mood === 'sneaky' ? -0.24 : 0);
    var noise = (s.rand() - 0.5) * 0.14;
    return Math.max(0, Math.min(1.15, base + offset + noise));
  }

  function nextRound(s) {
    s.round++;
    if (s.hands <= 0) { s.done = true; s.result = 'hands'; return; }
    if (s.round >= ROUNDS) { s.done = true; s.result = 'sleep'; return; }
    startRound(s);
  }

  // 下一下（慢摸）值多少——攤開給玩家算賭注。急摸會打折，這是慢摸價。
  function nextPts(s) {
    var n = Math.min(9, s.strokes + 1); // 第 9 下後不再漲價：深摸的報酬封頂，風險不封頂
    return Math.floor(8 + n * n * 0.6);
  }

  // 現在收手能拿多少（含風險獎金與連鎖倍率）——收手鈕顯示這個數，不藏。
  function bankPreview(s) {
    if (s.strokes === 0 || s.unbanked === 0) return { got: 0, bonus: 0, mult: streakMult(s) };
    var sig = Math.min(1, s.signal);
    var bonus = Math.round(s.unbanked * sig * sig * 0.95);
    var got = Math.round((s.unbanked + bonus) * streakMult(s));
    return { got: got, bonus: bonus, mult: streakMult(s) };
  }

  /* 摸一下。dtMs = 距上一下的毫秒。回傳事件物件給 UI 做聲光。
   * hurry 0~1：間隔 >=PACE_MS 是 0（慢摸不罰），越短越接近 1。
   * 急摸同時壓分數、加速消耗忍耐，狂滑兩頭都虧。 */
  function stroke(s, dtMs) {
    if (s.done) return { type: 'done' };
    var hurry = (dtMs != null && s.strokes > 0)
      ? Math.max(0, Math.min(1, (PACE_MS - dtMs) / PACE_MS)) : 0;
    var fast = hurry > 0 && dtMs < FAST_COUNT_MS;
    s.strokes++; s.totalStrokes++;
    if (fast) s.fastStrokes++;
    s.extra += hurry * 2.0;
    // 每下分數隨下數平方成長：摸得深才值錢，淺摸固定下數賺不到
    var pts = Math.floor((8 + Math.min(9, s.strokes) * Math.min(9, s.strokes) * 0.6) * (1 - hurry * 0.85));
    if (load(s) > s.tolerance) {
      var lost = s.unbanked;
      var penalty = Math.min(s.banked,
        Math.max(BITE_PENALTY_MIN, Math.round(s.banked * BITE_PENALTY_RATE)));
      var lostStreak = s.streak;
      s.banked -= penalty;
      s.unbanked = 0; s.bites++; s.hands--; s.streak = 0;
      var ev = { type: 'bite', lost: lost, penalty: penalty, hands: s.hands,
                 mood: s.mood, lostStreak: lostStreak };
      nextRound(s);
      return ev;
    }
    s.unbanked += pts;
    s.signal = computeSignal(s);
    return { type: 'stroke', pts: pts, fast: fast, hurry: hurry, signal: s.signal, unbanked: s.unbanked };
  }

  /* 收手：她歪頭蹭你，愛心入袋。訊號越危險時收，蹭得越用力（風險獎金）；
   * 連續收手不被咬，連鎖倍率往上疊——被咬一次全斷。 */
  function bank(s) {
    if (s.done) return { type: 'done' };
    if (s.strokes === 0) return { type: 'empty' };
    var pv = bankPreview(s);
    s.banked += pv.got; s.banks++;
    s.streak++;
    if (s.streak > s.bestStreak) s.bestStreak = s.streak;
    if (pv.got > s.bestBank) s.bestBank = pv.got;
    var ev = { type: 'bank', got: pv.got, bonus: pv.bonus, mult: pv.mult,
               streak: s.streak, signal: s.signal };
    s.unbanked = 0;
    nextRound(s);
    return ev;
  }

  function fastRatio(s) {
    return s.totalStrokes ? s.fastStrokes / s.totalStrokes : 0;
  }

  /* 稱號看打法不只看分：急摸比例過半直接是急摸狂人；
   * 「讀尾巴大師」要分數、被咬<=1、急摸<=20% 三關全過。
   * 分數門檻由 QA 模擬校準：讀訊號 0.65 甜蜜點均分 1626、p90 2271、被咬 0.59/局；
   * 大師線 1900 該打法 29% 達成、很會收手線 1200 有 78%，不是拍腦袋。 */
  function verdict(s) {
    var fr = fastRatio(s);
    if (fr > 0.5) return '急摸狂人。她不是被摸，是被你刷的，蹭都不想蹭。';
    if (s.result === 'hands') return '三隻手全被咬。焗米贏了，她去睡了。';
    if (s.banked >= 1900 && s.bites <= 1 && fr <= 0.2) return '讀尾巴大師。她蹭到你懷疑人生。';
    if (s.banked >= 1900) return '分數很高，但被咬和急摸出賣你了。還不是大師。';
    if (s.banked >= 1200 && s.bites <= 2 && fr <= 0.35) return '很會收手。焗米勉為其難喜歡你。';
    if (s.banked >= 650) return '普通奴才。至少手還在。';
    if (s.banked > 0) return '太膽小。她歪頭看你：就這樣？';
    return '一顆愛心都沒收成。她早就睡了。';
  }

  /* 模擬：policy(state) 回傳 'stroke' | 'bank'，dtMs 固定節奏。
   * 給退化策略測試用：一直摸／不摸／狂滑／只摸一下／讀訊號。 */
  function simulate(seedStr, policy, dtMs) {
    var s = createGame(seedStr);
    var guard = 0;
    while (!s.done && guard++ < 5000) {
      var act = policy(s);
      if (act === 'bank') bank(s);
      else if (act === 'stroke') stroke(s, dtMs == null ? 900 : dtMs);
      else break; // 'stop'：什麼都不做
    }
    return s;
  }

  var api = { ROUNDS: ROUNDS, HANDS: HANDS, PACE_MS: PACE_MS,
    FAST_COUNT_MS: FAST_COUNT_MS, BITE_PENALTY_MIN: BITE_PENALTY_MIN,
    BITE_PENALTY_RATE: BITE_PENALTY_RATE, STREAK_STEP: STREAK_STEP, STREAK_CAP: STREAK_CAP,
    createGame: createGame, stroke: stroke, bank: bank,
    nextPts: nextPts, bankPreview: bankPreview, streakMult: streakMult,
    verdict: verdict, fastRatio: fastRatio, simulate: simulate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.OneMoreStroke = api;
})(typeof window !== 'undefined' ? window : globalThis);
