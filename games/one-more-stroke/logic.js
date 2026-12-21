/* 再摸一下就好 — 原創純邏輯（可測）
 * 貓的翻臉是不可預測的：滑摸焗米累積未收的愛心，每摸一下更值錢，
 * 但她的忍耐上限每輪都是謎。尾巴甩速／耳朵／歪頭是唯一線索，
 * 而且有時她在演（尾巴狂甩其實還能摸）、有時笑面虎（很安靜突然咬）。
 * 按「收手」她會歪頭蹭你、愛心入袋還加風險獎金；
 * 貪多摸一下被咬：未收愛心全歸零、已收的再扣 100，還少一隻手（共三隻）。
 * 節奏是連續的：每下間隔 <550ms 就開始急，越急分數打折越兇、
 * 忍耐消耗越快（舊版只罰 <340ms，但 UI 滑摸節流 360ms，狂滑永遠罰不到）。
 * 每下分數隨下數平方成長、收手獎金隨訊號危險度立方成長：
 * 固定下數不看訊號，賺不到深摸與壓線收手的錢，還常被咬。
 * 稱號看打法：被咬次數與急摸比例會擋下「讀尾巴大師」，分高也沒用。
 * 退化策略必輸：一直摸→被咬歸零；不摸→0；狂滑→煩躁爆表；
 * 只摸一下就收→安全但分數可憐；讀訊號慢摸收手才賺。 */
(function (global) {
  'use strict';
  var ROUNDS = 10;          // 摸滿 10 輪她就睡了
  var HANDS = 3;
  var PACE_MS = 550;        // 每下間隔比這短就開始急（550ms 以上是慢摸，不罰）
  var FAST_COUNT_MS = 480;  // 間隔比這短算一次「急摸」，計入稱號的急摸比例
  var BITE_PENALTY = 100;   // 被咬除了未收歸零，已收的再扣這麼多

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
      tolerance: 0, mood: 'normal', strokes: 0, extra: 0,
      unbanked: 0, signal: 0, lastStrokeAt: -1e9, now: 0
    };
    startRound(s);
    return s;
  }

  function load(s) { return s.strokes + s.extra; }

  // 她身體給的線索：0=呼嚕放鬆，1=尾巴狂甩耳朵壓平。含演技與雜訊，不可全信。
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
    var pts = Math.floor((6 + s.strokes * s.strokes * 1.15) * (1 - hurry * 0.85));
    if (load(s) > s.tolerance) {
      var lost = s.unbanked;
      var penalty = Math.min(BITE_PENALTY, s.banked);
      s.banked -= penalty;
      s.unbanked = 0; s.bites++; s.hands--;
      var ev = { type: 'bite', lost: lost, penalty: penalty, hands: s.hands, mood: s.mood };
      nextRound(s);
      return ev;
    }
    s.unbanked += pts;
    s.signal = computeSignal(s);
    return { type: 'stroke', pts: pts, fast: fast, hurry: hurry, signal: s.signal, unbanked: s.unbanked };
  }

  /* 收手：她歪頭蹭你，愛心入袋。訊號越危險時收，蹭得越用力（風險獎金）。 */
  function bank(s) {
    if (s.done) return { type: 'done' };
    if (s.strokes === 0) return { type: 'empty' };
    // 獎金隨訊號危險度立方成長：壓線讀準收手才有大獎金，
    // 固定下數早收（訊號低）幾乎沒獎金。
    var sig = Math.min(1, s.signal);
    var bonus = Math.round(s.unbanked * sig * sig * sig * 1.15);
    var got = s.unbanked + bonus;
    s.banked += got; s.banks++;
    if (got > s.bestBank) s.bestBank = got;
    var ev = { type: 'bank', got: got, bonus: bonus, signal: s.signal };
    s.unbanked = 0;
    nextRound(s);
    return ev;
  }

  function fastRatio(s) {
    return s.totalStrokes ? s.fastStrokes / s.totalStrokes : 0;
  }

  /* 稱號看打法不只看分：急摸比例過半直接是急摸狂人；
   * 「讀尾巴大師」要分數、被咬<=1、急摸<=20% 三關全過，
   * 狂滑或固定下數硬刷高分也拿不到。 */
  function verdict(s) {
    var fr = fastRatio(s);
    if (fr > 0.5) return '急摸狂人。她不是被摸，是被你刷的，蹭都不想蹭。';
    if (s.result === 'hands') return '三隻手全被咬。焗米贏了，她去睡了。';
    if (s.banked >= 2000 && s.bites <= 1 && fr <= 0.2) return '讀尾巴大師。她蹭到你懷疑人生。';
    if (s.banked >= 2000) return '分數很高，但被咬和急摸出賣你了。還不是大師。';
    if (s.banked >= 1300 && s.bites <= 2 && fr <= 0.35) return '很會收手。焗米勉為其難喜歡你。';
    if (s.banked >= 700) return '普通奴才。至少手還在。';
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
    FAST_COUNT_MS: FAST_COUNT_MS, BITE_PENALTY: BITE_PENALTY,
    createGame: createGame, stroke: stroke, bank: bank,
    verdict: verdict, fastRatio: fastRatio, simulate: simulate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.OneMoreStroke = api;
})(typeof window !== 'undefined' ? window : globalThis);
