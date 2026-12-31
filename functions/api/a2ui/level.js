// 一句話做遊戲 — LLM 關卡設計師（經典動詞版）
// POST /api/a2ui/level {sentence, lang?:'zh'|'en'}
//   -> {ok:true, source:'llm'|'fallback-hash', channel:'herd'|'chain'|'deduce'|'remember'|'bank'|'wind'|'charge'|'scoop',
//       sentence, seed, theme:{nouns:[...]}, title, law, params:{...},
//       model?, providerAttempts, repairs, fallbackReason?, latencyMs}
// LLM 只當關卡設計師：選 channel、從句子抽主題名詞、填參數、寫標題與法則白話。
// 不發明機制——八個 channel 是原型驗證過的經典動詞（herd=Lemmings 間接指揮、
// chain=Puyo 連鎖、deduce=Minesweeper 推理、remember=郵局記信記憶分信
// （games/post-memory-cat 核心機制）、bank=烤箱麵包蛇出爐停損
// （games/oven-bread-snake-cat 核心機制）、wind=站上風處躲煙
// （games/stand-upwind 核心機制）、charge=停針充電（games/key-charge-cat
// 核心機制：選座決定針速/綠區寬/收益、金心連鎖、黃區一半、紅區震飛扣電）、
// scoop=脫水撈衣（games/spin-scoop-cat 核心機制：紙網接掉落衣物、高分濕毛巾
// 撕工具耐久斷連鎖、躲高分物落地淹水、全貪/全躲非最優、懂取捨勝），
// 見 proactivity/unbounded-phase0）。
// 參數一律 clamp 在原型實際出現過的範圍（LEVEL_PARAMS，逐項註明出處）。
// LLM 失敗/輸出不合法/額度滿/熔斷：回 fallback-hash（原型現行 hash 填參數，
// 逐位元複刻 sentenceToProgram+deriveVariant），source 明確標示，前端必須
// 誠實顯示「這關是 hash 填的，不是 AI 設計的」，絕不冒充 AI 生成。
// 與 generate.js 的差異（刻意）：那邊失敗回錯誤（沒有可玩的東西）；這邊 hash
// 關卡本身可玩，所以失敗降級為標示清楚的 fallback，不讓玩家卡在錯誤畫面。
// 但 origin 擋（403）與句子不合法（400）照樣是錯誤，不給 fallback。
// 防濫用全重用既有管線：origin 檢查、provider chain + 免費模型白名單牆
// （configuredProviders）、D1 配額預留（reserveGenCall，與 generate 共用
// a2ui_gen_usage 池）、爆紅 50% 熔斷 aiAllowed。key 只放 CF Secret。

import {
  jsonResponse, errorResponse, readJsonBody, browserOriginBlocked, hashIpScoped,
} from '../../_lib/validate.js';
import {
  GEN_LIMITS, genEnabled, genQuotaLimits, configuredProviders,
  reserveGenCall, callProvider, extractJSON, ProviderError,
} from '../../_lib/a2ui-gen.js';
import { aiAllowed } from '../../_lib/usage.js';

/* ---------------- 參數合法範圍（原型驗證過的區間） ----------------
   出處：unbounded-phase0/index.html PROGRAMS 基準值 + deriveVariant 變體值，
   bot 親玩驗證見 qa-fun/RESULTS.md。範圍 = 原型實際出現過的值的聯集；
   原型只出現過單一值的參數（build/dig/float/bomb/timeSec/size/total）
   鎖死該值，不因為「多給一點應該沒事」就放寬未驗證區間。
   step：clamp 後吸附的步距（原型出現值的間距）。 */
export const LEVEL_PARAMS = {
  herd: {
    // total 10、timeSec 75：PROGRAMS 基準，deriveVariant 不改，鎖死。
    quota:   { min: 6,   max: 8,    step: 1,   def: 7,   note: '難度分級 6簡單/7普通/8困難，非玩家配額；前端 applyLevel 依原型 ranges 映射（cliff 校準後 4..5、turn/bomb 6..8）' },
    spawnMs: { min: 800, max: 1000, step: 100, def: 900, note: '出貓間隔 ms；derive 800/900/1000' },
    pitW:    { min: 3,   max: 4,    step: 1,   def: 4,   note: '水坑寬（格）；derive 3..4，基準 hazards 寬 4' },
    exitY:   { min: 15,  max: 16,   step: 1,   def: 16,  note: '出口平台 y；derive 15..16，基準 terrain y=16' },
    tools: {
      block: { min: 1, max: 3, step: 1, def: 2, note: '擋路次數；derive 1..3，基準 2' },
      build: { min: 2, max: 2, step: 1, def: 2, note: '搭橋次數；原型恆 2（QA：完美解需搭兩次），鎖死' },
      dig:   { min: 2, max: 2, step: 1, def: 2, note: '挖洞次數；原型恆 2，鎖死' },
      float: { min: 2, max: 2, step: 1, def: 2, note: '傘次數；原型恆 2，鎖死' },
      bomb:  { min: 1, max: 1, step: 1, def: 1, note: '屁爆次數；原型恆 1，鎖死' },
    },
    fixed: { total: 10, timeSec: 75 },
  },
  chain: {
    // derive 會產生 5，但原型 flavors 只有 4 種、抽到第 5 色 drawCan 會炸
    // （2026-12-27 builder B 發現的原型既有 bug），5 從未被驗證過，上限收 4；
    // 前端補第 5 種口味並驗證後再放寬。
    colors:       { min: 3,   max: 4,    step: 1,  def: 4,   note: '口味數；derive 3..5 但原型 flavors 僅 4 種，5 未驗證，上限 4' },
    quota:        { min: 350, max: 450, step: 50, def: 400, note: '分數配額（另需 ≥2 連鎖）；derive 350/400/450（2026-12-28 夜 live 實測 LLM 必填最大值 500，貪婪 bot 20 對勝率僅 13-15%、450 有 35%，上限收 450 不靠 prompt 自律；舊 650-1100 勝率 1.5-6.5%），吸附 50' },
    garbageEvery: { min: 5,   max: 7,    step: 1,  def: 6,   note: '每幾對掉灰罐頭；derive 5..7，基準 6' },
    fixed: { timeSec: 60 },
  },
  deduce: {
    mines: { min: 7, max: 10, step: 1, def: 10, note: '目擊者數；derive 7..10，基準 10（QA 8x8/10 推理可贏）' },
    fixed: { size: 8 },
  },
  remember: {
    // post-memory-cat 基準：12 封全開 6 秒、偷看最多 3 次扣 120、WIN 900、60 秒。
    previewSec: { min: 4, max: 8, step: 1, def: 6, note: '背牌秒數；基準 6，前端 derive 5..7' },
    peekMax: { min: 0, max: 3, step: 1, def: 3, note: '偷看上限（每次扣 120）；基準 3，前端 derive 2..3' },
    quota: { min: 700, max: 1000, step: 50, def: 900, note: '過關分數；基準 WIN 900，前端 derive 850..950' },
    fixed: { letters: 12, timeSec: 60 },
  },
  bank: {
    // oven-bread-snake-cat 基準：12x15、75 秒、酵母10/奶油30/金可頌80、
    // 倍率 25 秒 x1.5、50 秒 x2、撞牆只剩四成、WIN 500、tick 190 起每 15 秒變快、
    // 金可頌 20/45 秒在加熱管旁出現限時 9 秒。sim 2000 分層：閒置0/亂轉1/
    // 貪吃196/早出爐361/懂出爐783（WIN500 勝率 75.8%），quota 上限 650 不設假門檻。
    quota:   { min: 350, max: 650, step: 50, def: 500, note: '過關分數；基準 WIN 500，前端 derive 450..550，sim 懂出爐平均 783' },
    goldSec: { min: 6,   max: 12,  step: 1,  def: 9,   note: '金可頌限時秒數；基準 9，前端 derive 8..10' },
    tickMs:  { min: 150, max: 220, step: 5,  def: 190, note: '蛇起始步進 ms（越小越快）；基準 190，前端 derive 175..205' },
    fixed: { timeSec: 75 },
  },
  wind: {
    // stand-upwind 基準：36 秒 6 發煙火、風把煙往左下吹、2 次陣風反轉
    // 4.5..6.5 秒（同 seed 同排程）、中間金位看清 x1.5 但煙最先罩、
    // 看清秒數 x10 = 分數。sim 60 seed 分層（2026-12-31）：站上風處
    // 平均 217、站著不動 171、只站金位 153、站下風處 65；quota 上限
    // 200 不設假門檻（站對邊平均 217，200 仍是真挑戰）。
    quota:     { min: 140, max: 200, step: 10, def: 170, note: '過關分數（看清秒數x10）；基準 170，前端 derive 160..180，sim 站上風處平均 217' },
    gustCount: { min: 1,   max: 3,   step: 1,  def: 2,   note: '陣風反轉次數；基準 2，前端 derive 1..3，sim 3 次站對邊平均 206' },
    windSpeed: { min: 34,  max: 58,  step: 6,  def: 46,  note: '煙漂移速度 px/s；基準 46，前端 derive 40..52' },
    fixed: { timeSec: 36 },
  },
  charge: {
    // key-charge-cat 基準：3 支手機各充到 100、7 次機會、選座（慢穩+30
    // 綠區寬26/正常+50寬18/瘋座+75寬12）、金心 1.5 倍+連鎖上限 x3 每層
    // +5 且額外+30 分、黃區一半、紅區震飛 -30 電 -40 分、全滿加剩餘次數
    // x50、整局 45 秒擋永遠不點。sim 6000 局分層（2026-12-31，attempts7）：
    // 連點/亂停 avg -64 全滿 0%、只停邊緣 -280、懂停綠區（正常座）avg 485
    // 全滿 91.5%、只等金心 avg 413 全滿 66%、懂選座 avg 442 全滿 80.2%；
    // 陌生人誤差 x1.5 時懂選座 quota400 勝率 30.8%。quota 上限 460 不設
    // 假門檻（attempts6+quota460 熟手勝率僅 26% 已是硬端）。
    quota:    { min: 340, max: 460, step: 20, def: 400, note: '過關分數（另需三支全滿）；基準 400，前端 derive 380..420，sim 懂停綠區平均 485' },
    attempts: { min: 6,   max: 8,   step: 1,  def: 7,   note: '停針機會次數；基準 7，前端 derive 鎖 7（6 是硬端、8 是輕鬆端，LLM 填時 quota 要跟著配）' },
    speedPct: { min: 85,  max: 115, step: 5,  def: 100, note: '針速倍率 %；基準 100，前端 derive 90..110，越高針跑越快越難停' },
    fixed: { timeSec: 45 },
  },
  scoop: {
    // spin-scoop-cat 基準：襪子12/撕1、T恤30/撕2、濕毛巾55/撕5斷連鎖、
    // 連續接輕衣連鎖每層+3上限10、紙網耐久24、淹6件敗、45秒每.8秒甩一件、
    // 達360分立即贏。sim 6000局分層（2026-12-31，quota360）：閒置0勝率0%、
    // 亂拖avg26勝率0%、只撈毛巾avg107勝率0%、全貪avg358勝率56.9%、
    // 只接輕的avg333勝率68.3%、懂取捨avg373勝率86.8%。最難角
    // quota420+netHp20+flood5 懂取捨勝率17.8%（硬但非假門檻）；最易角
    // quota320+netHp26+flood7 全貪95.9%<懂取捨99.9%，取捨仍分得出。
    quota:    { min: 320, max: 420, step: 20, def: 360, note: '過關分數（達到立即贏）；基準 WIN 360，前端 derive 340..380，sim 懂取捨平均 373' },
    netHp:    { min: 20,  max: 26,  step: 2,  def: 24,  note: '紙網耐久（毛巾撕5、T恤撕2、襪子撕1）；基準 24，前端 derive 鎖 24' },
    floodMax: { min: 5,   max: 7,   step: 1,  def: 6,   note: '落地淹幾件敗；基準 6，前端 derive 鎖 6' },
    fixed: { timeSec: 45 },
  },
};
export const CHANNELS = Object.keys(LEVEL_PARAMS);
const MAX_CALLS = 3;          // 同 GEN_LIMITS.maxCalls，配額池假設一致
const PER_CALL_TIMEOUT_MS = 30000; // 輸出小（<500 tokens），比 spec 生成的 50s 緊
const TOTAL_DEADLINE_MS = 70000;
const SENTENCE_MAX = GEN_LIMITS.promptMax; // 80 code point，同 generate

/* ---------------- fallback-hash：逐位元複刻原型 ----------------
   sentenceToProgram（FNV-1a hash + 關鍵字選 channel）+ deriveVariant
   （hashN 填參數）。同句同關卡，朋友挑戰連結 seed 才成立。 */
export function sentenceSeed(text) {
  let h = 2166136261;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function hashN(n) {
  let t = (n ^ 0x9e3779b9) >>> 0;
  t = Math.imul(t ^ t >>> 15, 0x85ebca6b); t ^= t >>> 13; return t >>> 0;
}
const FALLBACK_LAW = {
  herd: '法則：牠們不停下來等你。你只能把有限的工具貼到對的貓身上——擋路、搭橋、挖洞、傘、屁股爆炸。',
  chain: '法則：同味四罐相連就爆，上面的掉下來再爆就是連鎖。急著爆沒分，疊太高會被自己的罐頭埋掉。',
  deduce: '法則：數字是周圍八格藏著幾個目擊者。第一下保證安全，之後全靠推理——推不出來的地方，你要下注。',
  remember: '法則：12 封信全開讓你背去哪，蓋牌後客人一封封喊地名。點對連鎖加分，點錯扣 3 秒，偷看扣 120 分。',
  bank: '法則：滑動轉向吃酵母和奶油，蛇越吃越長。隨時按出爐結算，烤滿 25 秒分數乘 1.5、50 秒乘 2；撞牆烤焦只剩四成。',
  wind: '法則：拖著焗米站到煙吹不到的地方。看清幾秒算幾秒，中間金位算 1.5 倍但煙最先罩那裡；陣風一來風向反轉，站錯邊就只看到煙。',
  charge: '法則：針一直跑，停在綠區才充得到電，停在中間金心充更多、連續停準還有連鎖。停在黃區只充一半，停在紅區插頭震飛還倒扣電。三支手機充滿、達到目標分數才贏。',
  scoop: '法則：拖紙網接掉下來的衣服，連續接有連鎖加分。濕毛巾分數最高，一撈紙網撕一大塊還斷連鎖；躲掉它落地淹水，淹滿就完了。紙網破了也完了。達到目標分數才贏。',
};
const FALLBACK_LAW_EN = {
  herd: 'They never stop to wait for you. Stick a limited tool on the right cat — block, bridge, dig, umbrella, fart blast.',
  chain: 'Four cans of one flavor touching will pop. Cans falling into another pop make a chain. Stack too high and bury yourself.',
  deduce: 'The number counts witnesses in the eight surrounding desks. Your first flip is safe. After that, deduce.',
  remember: '12 letters open so you can memorize where each one goes. Then they flip shut and customers call cities one by one. Right taps chain, wrong taps cost 3 seconds, peeking costs 120.',
  bank: 'Swipe to steer and eat yeast and butter; the snake grows longer. Take it out any time to settle: after 25 seconds points multiply by 1.5, after 50 by 2. Hit a wall and only 40% survives.',
  wind: 'Drag Jumi where the smoke cannot reach. Clear seconds count; the gold spot in the middle counts 1.5x but smoke covers it first. Gusts flip the wind — stand on the wrong side and you only see smoke.',
  charge: 'The needle keeps running. Stop it in the green to charge; the gold center charges more and streaks add a chain bonus. Yellow charges half. Red shakes the plug out and drains the battery. Fill all three phones and reach the target score to win.',
  scoop: 'Drag the paper net to catch falling laundry. Catching in a row builds a streak bonus. A wet towel pays the most, but one scoop tears the net badly and breaks the streak; dodge it and it lands and floods the stall. A torn net ends it too. Reach the target score to win.',
};
const FALLBACK_TITLE_EN = {
  herd: 'Save the herd',
  chain: 'Stack and pop',
  deduce: 'Dodge the witnesses',
  remember: 'Memorize the mail',
  bank: 'Bake the bread snake',
  wind: 'Stand upwind of the smoke',
  charge: 'Charge the dying phone',
  scoop: 'Scoop the laundry',
};
export function normalizeLang(lang) { return lang === 'en' ? 'en' : 'zh'; }
export function fallbackLevel(sentence, reason, lang = 'zh') {
  lang = normalizeLang(lang);
  const seed = sentenceSeed(sentence);
  let channel;
  if (lang === 'en') {
    if (/\b(smoke|smoky|wind|windy|upwind|downwind|bbq|barbecue|grill|grilling|fireworks?)\b/i.test(sentence)) channel = 'wind';
    else if (/\b(snake|bread|oven|bake|baking|baked|croissant|yeast|greedy|greed)\b/i.test(sentence)) channel = 'bank';
    else if (/\b(phones?|charge|charging|charger|battery|batteries|plug|plugged|outlet|dead battery)\b/i.test(sentence)) channel = 'charge';
    else if (/\b(laundry|washing machine|paper net|falling|flood|flooded|towels?|socks?)\b/i.test(sentence) || /\bcatch\b[^.]*\b(falling|drops?|dropping)\b/i.test(sentence)) channel = 'scoop';
    else if (/letters?|mail|post office|remember|memory|forget|forgot|envelope|parcel|package/i.test(sentence)) channel = 'remember';
    else if (/boss|witness|steal|stealing|caught|office|secret|hide|hiding|deduce|mine/i.test(sentence)) channel = 'deduce';
    else if (/fridge|refrigerator|milk|cans?|stack|pile|packed|expired|chain|explode|blow up|clear out/i.test(sentence)) channel = 'chain';
    else if (/cat|cats|save|rescue|walk|follow|home|fall|pushed|table|herd/i.test(sentence)) channel = 'herd';
    else channel = CHANNELS[seed % 8];
  } else if (/煙|風|上風|烤肉|燒烤|煙火/.test(sentence)) channel = 'wind';
  else if (/蛇|麵包|烤箱|出爐|貪吃|太貪|酵母|可頌|烤/.test(sentence)) channel = 'bank';
  else if (/手機|充電|沒電|插頭|插座|電池|行動電源/.test(sentence)) channel = 'charge';
  else if (/洗衣|衣服|紙網|撈|接住|接不住|掉下來|淹水|毛巾|襪子/.test(sentence)) channel = 'scoop';
  else if (/記憶|記住|忘記|忘了|信件|來信|寫信|寄信|收信|郵局|明信片|包裹|背(?!包|後|影)/.test(sentence)) channel = 'remember';
  else if (/貓|救|走|跟|隊|回家|掉/.test(sentence)) channel = 'herd';
  else if (/堆|爆|冰箱|罐頭|滿|疊|連/.test(sentence)) channel = 'chain';
  else if (/藏|找|誰|躲|秘密|目擊/.test(sentence)) channel = 'deduce';
  else channel = CHANNELS[seed % 8];
  const h = hashN(seed);
  let params;
  if (channel === 'herd') {
    params = {
      ...LEVEL_PARAMS.herd.fixed,
      quota: 6 + (h >>> 5) % 3,
      spawnMs: 800 + (h >>> 7) % 3 * 100,
      pitW: 3 + h % 2,
      exitY: 15 + (h >>> 3) % 2,
      tools: { block: 1 + (h >>> 9) % 3, build: 2, dig: 2, float: 2, bomb: 1 },
    };
  } else if (channel === 'chain') {
    params = {
      ...LEVEL_PARAMS.chain.fixed,
      colors: Math.min(4, 3 + h % 3), // 唯一偏離複刻處：原型 flavors 僅 4 種，5 會炸前端
      quota: 350 + (h >>> 3) % 3 * 50,
      garbageEvery: 5 + (h >>> 5) % 3,
    };
  } else if (channel === 'deduce') {
    params = { ...LEVEL_PARAMS.deduce.fixed, mines: 7 + h % 4 };
  } else if (channel === 'remember') {
    params = { ...LEVEL_PARAMS.remember.fixed,
      previewSec: 5 + h % 3, peekMax: 2 + (h >>> 3) % 2, quota: 850 + (h >>> 5) % 3 * 50 };
  } else if (channel === 'bank') {
    params = { ...LEVEL_PARAMS.bank.fixed,
      quota: 450 + h % 3 * 50, goldSec: 8 + (h >>> 3) % 3, tickMs: 175 + h % 3 * 15 }; // 目標越高蛇越慢補償，同前端 derive
  } else if (channel === 'wind') {
    params = { ...LEVEL_PARAMS.wind.fixed,
      quota: 160 + h % 3 * 10, gustCount: 1 + (h >>> 3) % 3, windSpeed: 40 + (h >>> 5) % 3 * 6 }; // 同前端 derive
  } else if (channel === 'charge') {
    params = { ...LEVEL_PARAMS.charge.fixed,
      quota: 380 + h % 3 * 20, attempts: 7, speedPct: 90 + (h >>> 3) % 3 * 10 }; // 同前端 derive
  } else {
    params = { ...LEVEL_PARAMS.scoop.fixed,
      quota: 340 + h % 3 * 20, netHp: 24, floodMax: 6 }; // 同前端 derive
  }
  return {
    ok: true, source: 'fallback-hash', channel, sentence, seed,
    theme: { nouns: [] }, // hash 不抽名詞，誠實留空，不假裝懂句子
    title: lang === 'en' ? FALLBACK_TITLE_EN[channel] : [...sentence].slice(0, 16).join(''),
    law: lang === 'en' ? FALLBACK_LAW_EN[channel] : FALLBACK_LAW[channel],
    lang,
    params, repairs: [], fallbackReason: reason || 'llm_unavailable',
  };
}

/* ---------------- LLM 輸出驗證 + clamp ----------------
   硬性不合法（channel 不在八選一、沒有一個名詞真的來自句子、標題/法則缺失）
   -> {ok:false, codes} 觸發修復輪；參數越界/缺失 -> clamp/預設並記 repairs，
   不浪費一輪。名詞「來自句子」是機械檢查：必須是句子的子字串。 */
function clampParam(spec, value, name, repairs) {
  if (spec.min === spec.max) return spec.min; // 鎖死參數：不信任 LLM 值，也不記 repair 噪音
  if (!Number.isFinite(value)) { repairs.push('default:' + name); return spec.def; }
  let v = Math.round(value / spec.step) * spec.step;
  v = Math.max(spec.min, Math.min(spec.max, v));
  if (v !== value) repairs.push(`clamp:${name}:${value}->${v}`);
  return v;
}
function cleanText(s, maxCp) {
  if (typeof s !== 'string') return '';
  return [...s.replace(/[\u0000-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim()]
    .slice(0, maxCp).join('');
}
export function validateLevelOutput(raw, sentence, lang = 'zh') {
  lang = normalizeLang(lang);
  const nounMax = lang === 'en' ? 18 : 6;
  const titleMax = lang === 'en' ? 42 : 16;
  const lawMax = lang === 'en' ? 140 : 72;
  const hasCJK = (t) => /[\u3400-\u9fff]/.test(t || '');
  const codes = [], repairs = [];
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, codes: ['NOT_OBJECT'] };
  }
  const channel = raw.channel;
  if (!CHANNELS.includes(channel)) codes.push('BAD_CHANNEL');

  const rawNouns = Array.isArray(raw.nouns) ? raw.nouns
    : (raw.theme && Array.isArray(raw.theme.nouns) ? raw.theme.nouns : []);
  const nouns = [];
  const sentenceLower = sentence.toLowerCase();
  for (const n of rawNouns) {
    const noun = cleanText(n, nounMax);
    if (!noun) continue;
    if (lang === 'en' && hasCJK(noun)) { repairs.push('drop-noun-not-english:' + noun); continue; }
    const at = lang === 'en' ? sentenceLower.indexOf(noun.toLowerCase()) : sentence.indexOf(noun);
    if (at < 0) { repairs.push('drop-noun-not-in-sentence:' + noun); continue; }
    const exact = [...sentence].slice([...sentence.slice(0, at)].length,
      [...sentence.slice(0, at)].length + [...noun].length).join('');
    if (!nouns.some((x) => x.toLowerCase() === exact.toLowerCase())) nouns.push(exact);
    if (nouns.length >= 3) break;
  }
  if (!nouns.length) codes.push('NO_NOUN_FROM_SENTENCE');

  const title = cleanText(raw.title, titleMax);
  if (!title || (lang === 'en' && hasCJK(title))) codes.push('NO_TITLE');
  const law = cleanText(raw.law, lawMax);
  if (!law || (lang === 'en' && hasCJK(law))) codes.push('NO_LAW');
  if (codes.length) return { ok: false, codes, repairs };

  const spec = LEVEL_PARAMS[channel];
  const src = (raw.params && typeof raw.params === 'object') ? raw.params : {};
  const params = { ...spec.fixed };
  for (const [name, ps] of Object.entries(spec)) {
    if (name === 'fixed' || name === 'tools') continue;
    params[name] = clampParam(ps, src[name], name, repairs);
  }
  if (spec.tools) {
    const tsrc = (src.tools && typeof src.tools === 'object') ? src.tools : {};
    params.tools = {};
    for (const [name, ps] of Object.entries(spec.tools)) {
      params.tools[name] = clampParam(ps, tsrc[name], 'tools.' + name, repairs);
    }
  }
  return { ok: true, channel, nouns, title, law, params, repairs };
}

/* ---------------- prompt：LLM 只當關卡設計師 ---------------- */
export function buildLevelPrompts(sentence, lang = 'zh') {
  lang = normalizeLang(lang);
  if (lang === 'en') {
    const rangeEn = (ch) => Object.entries(LEVEL_PARAMS[ch])
      .filter(([k]) => k !== 'fixed' && k !== 'tools')
      .map(([k, v]) => `${k} ${v.min}..${v.max}`).join(', ')
      + (LEVEL_PARAMS[ch].tools
        ? ', tools.block ' + LEVEL_PARAMS[ch].tools.block.min + '..' + LEVEL_PARAMS[ch].tools.block.max
          + ' (build/dig/float/bomb fixed at 2/2/2/1; do not change them)' : '');
    const system = [
      'You are the level designer for Jumi, an orange-and-white cat. The player gives one English sentence. Turn it into a level for a classic-verb game.',
      'Do not invent mechanics. Choose exactly one channel and fill its parameters:',
      '- herd (Lemmings-style indirect command): little cats keep walking into danger; the player sticks limited tools on cats to get them home. Choose this when a group moves, follows, escapes, goes home, or needs rescue/guidance. Parameters: ' + rangeEn('herd') + '. Higher quota is harder; lower spawnMs is faster and more panicky; pitW 4 is harder than 3.',
      '- chain (Puyo-style chains): four matching things touching pop; falling into another pop makes a chain; stack too high and get buried. Choose this for piling up, stacking, exploding, chains, or clearing a mess. Parameters: ' + rangeEn('chain') + '. More colors are harder to match; higher quota is harder; lower garbageEvery means more interference.',
      '- deduce (Minesweeper-style deduction): flip cells; the number counts danger in the eight surrounding cells; deduce and avoid it. Choose this for hiding, secrets, finding who, deduction, or not being caught. Parameters: ' + rangeEn('deduce') + '. More mines are harder.',
      '- remember (post-office memory): 12 letters open briefly so the player memorizes where each goes, then flip shut; customers call a city one by one and the player taps from memory. Right taps build a streak, wrong taps cost time, peeking costs points. Choose this for letters, mail, memory, forgetting, or memorizing. Parameters: ' + rangeEn('remember') + '. Lower previewSec and higher quota are harder; fewer peeks are harder.',
      '- wind (stand upwind): drag Jumi left and right to stand where the smoke cannot reach; clear seconds score points, the gold spot in the middle counts 1.5x but smoke covers it first, and gusts flip the wind direction. Choose this for smoke, wind, barbecue, grilling, fireworks, or standing in the wrong place. Parameters: ' + rangeEn('wind') + '. Higher quota and more gusts are harder; higher windSpeed moves smoke faster.',
      '- charge (stop-the-needle charging): a needle sweeps back and forth; the player picks a seat (slow seat charges less with a wide green zone, fast seat charges more with a narrow one) and stops the needle in the green to charge three phones, the gold center charges more with a streak bonus, yellow charges half, red shakes the plug out and drains battery. Choose this for phones, charging, batteries, plugs, running out of power, or timing a stop. Parameters: ' + rangeEn('charge') + '. Higher quota and speedPct and fewer attempts are harder.',
      '- scoop (scoop the laundry): wet laundry keeps falling and the player drags a paper net to catch it; catching light items in a row builds a streak bonus, the heavy wet towel pays the most but tears the net badly and breaks the streak, and dodging it lets it land and flood the stall. Choose this for laundry, washing machines, falling things to catch, towels, socks, flooding, or knowing what to grab and what to dodge. Parameters: ' + rangeEn('scoop') + '. Higher quota, lower netHp, and lower floodMax are harder.',
      '- bank (bread snake in an oven): a snake eats and grows longer; the player may take it out at any moment to settle, and waiting multiplies the points, but hitting a wall burns it down to 40%. Choose this for eating, greed, baking, ovens, bread, snakes, or knowing when to stop. Parameters: ' + rangeEn('bank') + '. Higher quota and lower tickMs are harder; lower goldSec makes the gold croissant harder to grab.',
      'Parameters must reflect the sentence intensity. First judge whether it is calm everyday, normal, or urgent/absurd, then fill the matching end:',
      '  Calm everyday (moving house, gardening, crossing the street) -> easy end: herd quota 6, spawnMs 1000, pitW 3; chain colors 3, quota 350; deduce mines 7; remember previewSec 8, peekMax 3, quota 700; bank quota 350, goldSec 12, tickMs 220; wind quota 140, gustCount 1, windSpeed 34; charge quota 340, attempts 8, speedPct 85; scoop quota 320, netHp 26, floodMax 7.',
      '  Normal (piling up, hiding something, following along) -> middle: herd quota 7, spawnMs 900; chain colors 3..4, quota 400; deduce mines 8; remember previewSec 6, peekMax 3, quota 900; bank quota 500, goldSec 9, tickMs 190; wind quota 170, gustCount 2, windSpeed 46; charge quota 400, attempts 7, speedPct 100; scoop quota 360, netHp 24, floodMax 6.',
      '  Urgent/absurd (zombies, a hundred of them, about to explode, everyone charging) -> hard end: herd quota 8, spawnMs 800, pitW 4; chain colors 4, quota 450, garbageEvery 5; deduce mines 9..10; remember previewSec 4, peekMax 1, quota 1000; bank quota 650, goldSec 6, tickMs 160; wind quota 200, gustCount 3, windSpeed 58; charge quota 460, attempts 6, speedPct 115; scoop quota 420, netHp 20, floodMax 5.',
      'Do not default to maximum values. Different sentences should produce different parameters.',
      'nouns: copy 1..3 nouns verbatim from the sentence. They must really appear in the sentence; do not invent or rewrite them. Nouns only — no verbs, pronouns, or adjectives. The game uses them as the theme.',
      'title: an English level name, at most 42 characters, using a word from nouns so the player recognizes their sentence. Do not copy the whole sentence.',
      'law: one plain-English rule, at most 140 characters, using the nouns to explain how this level plays and how you lose. Sound like a friend beside the player. No technical jargon. Describe only the chosen channel mechanic; do not invent win/lose conditions:',
      '  herd law must say: they keep walking and never stop, you stick limited tools on them, save enough of them home, falling into the pit loses them.',
      '  chain law must say: four matching cans touching pop, falling into another pop makes a chain, stacking too high and getting buried loses.',
      '  deduce law must say: flip desks, the number counts witnesses in the eight surrounding desks, flipping a witness loses, flipping every safe desk wins (not finding every witness).',
      '  remember law must say: 12 letters open to memorize, then flip shut; customers call a city and you tap from memory; right taps chain, wrong taps cost 3 seconds, peeking costs 120 points, reaching the target score wins.',
      '  wind law must say: drag Jumi where the smoke cannot reach, clear seconds score points, the gold spot in the middle counts 1.5x but smoke covers it first, gusts flip the wind, reaching the target score wins.',
      '  charge law must say: the needle keeps running, stop it in the green to charge, the gold center charges more with a streak chain, yellow charges half, red shakes the plug out and drains battery, fill all three phones and reach the target score to win.',
      '  scoop law must say: drag the paper net to catch falling laundry, catching in a row builds a streak bonus, the wet towel pays the most but tears the net and breaks the streak, dodging it floods the stall, a torn net ends the game, reaching the target score wins.',
      '  bank law must say: steer the snake to eat and grow longer; take it out any time to settle, waiting 25 seconds multiplies points by 1.5 and 50 seconds by 2; hitting a wall or biting yourself burns it to 40%; reaching the target score wins.',
      'Reply with one JSON object only. No markdown, no explanation:',
      '{"channel":"herd|chain|deduce|remember|bank|wind|charge|scoop","nouns":["..."],"title":"...","law":"...","params":{...}}',
      'Fill only the chosen channel parameters. Numbers must be inside the ranges above. Title, law, and nouns must be English copied from the sentence where required.',
    ].join('\n');
    const user = `Player sentence: "${sentence}"\nDesign this level. Reply with JSON only.`;
    return { system, user };
  }
  const range = (ch) => Object.entries(LEVEL_PARAMS[ch])
    .filter(([k]) => k !== 'fixed' && k !== 'tools')
    .map(([k, v]) => `${k} ${v.min}..${v.max}`).join('、')
    + (LEVEL_PARAMS[ch].tools
      ? '、tools.block ' + LEVEL_PARAMS[ch].tools.block.min + '..' + LEVEL_PARAMS[ch].tools.block.max
        + '（build/dig/float/bomb 固定 2/2/2/1，不要改）' : '');
  const system = [
    '你是焗米（一隻橘白貓）的關卡設計師。玩家給一句話，你把它變成一個經典動詞遊戲的關卡設定。',
    '你不發明機制，只能八選一 channel，並填參數：',
    '- herd（小旅鼠式間接指揮）：一群小貓自己不停往危險走，玩家只能把有限工具貼到貓身上救牠們回家。句子在講一群東西自己移動、跟隨、逃跑、回家、需要被救/被帶領時選它。參數：' + range('herd') + '。quota 越高越難，spawnMs 越小出貓越快越慌，pitW 4 比 3 難。',
    '- chain（Puyo 式連鎖）：同類東西四個相連就爆，掉下來再爆是連鎖，堆太高被埋。句子在講堆積、越堆越多、爆炸、連鎖、整理爆掉時選它。參數：' + range('chain') + '。colors 越多越難湊，quota 越高越難，garbageEvery 越小搗亂越頻繁。',
    '- deduce（踩地雷式推理）：翻格子，數字是周圍八格藏幾個危險，靠推理避開。句子在講藏、躲、找誰、秘密、推理、別被發現時選它。參數：' + range('deduce') + '。mines 越多越難。',
    '- remember（郵局記信）：12 封信全開幾秒讓玩家背去哪，蓋牌後客人一封封喊地名、憑記憶點。點對連鎖、點錯扣秒、偷看扣分。句子在講信件、郵局、記憶、忘記、背東西時選它。參數：' + range('remember') + '。previewSec 越小、quota 越高越難，peekMax 越少越難。',
    '- wind（站上風處躲煙）：拖著焗米左右站位，站到煙吹不到的地方，看清秒數算分；中間金位算 1.5 倍但煙最先罩那裡，陣風會讓風向反轉。句子在講煙、風、烤肉、燒烤、煙火、站錯邊時選它。參數：' + range('wind') + '。quota 越高、gustCount 越多越難，windSpeed 越大煙漂越快。',
    '- charge（停針充電）：針一直來回跑，玩家先選座（慢穩座充得少但綠區寬、瘋座充得多但綠區窄），把針停在綠區給三支手機充電，停在中間金心充更多且連續停準有連鎖，黃區只充一半，紅區插頭震飛倒扣電。句子在講手機、充電、沒電、電池、插頭、抓準時機停下時選它。參數：' + range('charge') + '。quota 與 speedPct 越高、attempts 越少越難。',
    '- scoop（脫水撈衣）：濕衣服一直掉下來，玩家拖紙網接；連續接輕衣服有連鎖加分，最重的濕毛巾分數最高但一撈紙網撕一大塊還斷連鎖，躲掉它落地淹水。句子在講洗衣、衣服、東西掉下來要接、毛巾、襪子、淹水、該撈還是該躲時選它。參數：' + range('scoop') + '。quota 越高、netHp 與 floodMax 越小越難。',
    '- bank（烤箱麵包蛇）：蛇吃東西越長越大，玩家隨時可按出爐結算，等越久倍率越高，但撞牆烤焦只剩四成。句子在講吃、貪心、烤東西、烤箱、麵包、蛇、見好就收時選它。參數：' + range('bank') + '。quota 越高、tickMs 越小越難，goldSec 越小金可頌越難搶。',
    '參數要反映句子的情緒強度，先判斷這句是輕鬆日常、普通、還是危急誇張，再填對應端：',
    '  輕鬆日常（搬家、種菜、過馬路）→ 簡單端：herd quota 6、spawnMs 1000、pitW 3；chain colors 3、quota 350；deduce mines 7；remember previewSec 8、peekMax 3、quota 700；bank quota 350、goldSec 12、tickMs 220；wind quota 140、gustCount 1、windSpeed 34；charge quota 340、attempts 8、speedPct 85；scoop quota 320、netHp 26、floodMax 7。',
    '  普通（堆積、藏東西、跟著跑）→ 中間：herd quota 7、spawnMs 900；chain colors 3..4、quota 400；deduce mines 8；remember previewSec 6、peekMax 3、quota 900；bank quota 500、goldSec 9、tickMs 190；wind quota 170、gustCount 2、windSpeed 46；charge quota 400、attempts 7、speedPct 100；scoop quota 360、netHp 24、floodMax 6。',
    '  危急誇張（殭屍、一百隻、快爆了、全部衝）→ 困難端：herd quota 8、spawnMs 800、pitW 4；chain colors 4、quota 450、garbageEvery 5；deduce mines 9..10；remember previewSec 4、peekMax 1、quota 1000；bank quota 650、goldSec 6、tickMs 160；wind quota 200、gustCount 3、windSpeed 58；charge quota 460、attempts 6、speedPct 115；scoop quota 420、netHp 20、floodMax 5。',
    '不要預設填最大值；不同句子應該填出不同參數。',
    'nouns：從句子裡「逐字複製」1..3 個名詞（必須是句子裡真的出現的詞，不准自己發明或改寫；只要名詞，不要動詞、代詞、形容詞），遊戲畫面會用這些名詞當主題。',
    'title：≤12 字的關卡名，要用到 nouns 裡的詞，讓玩家一眼認出是他的句子。不要把整句抄進標題。',
    'law：一句白話法則（≤72 字），用 nouns 的詞講清楚這關怎麼玩、輸了會怎樣，像朋友在旁邊講，不要技術名詞。law 只能描述所選 channel 真正的機制，不准發明機制裡沒有的輸贏條件：',
    '  herd 的 law 必須是：牠們自己一直走不停、你把有限工具貼到牠們身上、救回夠多隻回家、掉進坑裡就沒了。',
    '  chain 的 law 必須是：同類四個相連就爆、掉下來再爆是連鎖、堆太高被埋住就輸。',
    '  deduce 的 law 必須是：翻格子、數字是周圍八格藏幾個危險、翻到危險就輸、翻完所有安全格才贏（不是找出全部危險）。',
    '  remember 的 law 必須是：12 封信全開背去哪、蓋牌後客人喊地名憑記憶點、點對連鎖、點錯扣 3 秒、偷看扣 120 分、達到目標分數才贏。',
    '  wind 的 law 必須是：拖著焗米站到煙吹不到的地方、看清秒數算分、中間金位算 1.5 倍但煙最先罩那裡、陣風讓風向反轉、達到目標分數才贏。',
    '  charge 的 law 必須是：針一直跑、停在綠區才充得到電、停在中間金心充更多且連續停準有連鎖、黃區只充一半、紅區插頭震飛倒扣電、三支手機充滿且達到目標分數才贏。',
    '  scoop 的 law 必須是：拖紙網接掉下來的衣服、連續接有連鎖加分、濕毛巾分數最高但一撈紙網撕一大塊還斷連鎖、躲掉它落地淹水、紙網破了就結束、達到目標分數才贏。',
    '  bank 的 law 必須是：轉向吃東西蛇變長、隨時按出爐結算、烤滿 25 秒分數乘 1.5、50 秒乘 2、撞牆或咬到自己烤焦只剩四成、達到目標分數才贏。',
    '只回一個 JSON 物件，不要 markdown、不要解釋：',
    '{"channel":"herd|chain|deduce|remember|bank|wind|charge|scoop","nouns":["..."],"title":"...","law":"...","params":{...}}',
    'params 只填所選 channel 的參數，數字必須在上面範圍內。',
  ].join('\n');
  const user = `玩家的一句話：「${sentence}」\n設計這一關，只回 JSON。`;
  return { system, user };
}

/* ---------------- 核心：provider chain + 修復輪 + 誠實 fallback ----------------
   reserve(provider) 同 generateGame 契約；測試可注入。任何失敗都回
   fallbackLevel 並帶 fallbackReason，不 throw、不冒充。 */
export async function designLevel({ env, sentence, lang = 'zh', reserve, fetchImpl, now = () => Date.now() }) {
  lang = normalizeLang(lang);
  const t0 = now();
  const chain = configuredProviders(env);
  const providerAttempts = [];
  const done = (level) => ({ ...level, providerAttempts, latencyMs: now() - t0 });
  if (!chain.length) return done(fallbackLevel(sentence, 'no_provider_configured', lang));

  const { system, user: firstUser } = buildLevelPrompts(sentence, lang);
  let user = firstUser, temperature = 0.7, attempts = 0, providerIdx = 0;

  while (attempts < MAX_CALLS && providerIdx < chain.length) {
    if (attempts > 0 && now() - t0 > TOTAL_DEADLINE_MS) {
      return done(fallbackLevel(sentence, 'deadline', lang));
    }
    const provider = chain[providerIdx];
    const reserved = await reserve(provider);
    if (!reserved.ok) {
      providerAttempts.push({ source: provider.source, model: provider.model, outcome: 'quota:' + reserved.reason });
      if (reserved.reason === 'provider_day' && providerIdx < chain.length - 1) {
        providerIdx++; continue; // 子額度滿換下一家，不算 call
      }
      return done(fallbackLevel(sentence, 'quota:' + reserved.reason, lang));
    }
    attempts++;
    const callT0 = now();
    let content;
    try {
      const out = await callProvider(env, provider, system, user, {
        temperature, maxTokens: 500, timeoutMs: PER_CALL_TIMEOUT_MS, fetchImpl,
      });
      content = out.text;
    } catch (e) {
      const code = e instanceof ProviderError ? e.code : 'provider_error';
      providerAttempts.push({ source: provider.source, model: provider.model, outcome: code, ms: now() - callT0 });
      console.error('a2ui-level provider failed', provider.source, provider.model, code);
      providerIdx++; // 傳輸層失敗換下一家，同 prompt
      continue;
    }
    const extracted = extractJSON(content);
    const v = extracted ? validateLevelOutput(extracted.spec, sentence, lang)
      : { ok: false, codes: ['NOT_JSON'] };
    if (!v.ok) {
      providerAttempts.push({
        source: provider.source, model: provider.model, outcome: 'invalid_output',
        codes: v.codes, ms: now() - callT0,
      });
      if (attempts >= MAX_CALLS) break;
      user = lang === 'en'
        ? `Player sentence: "${sentence}"\nYour last JSON was invalid (${v.codes.join(',')}). `
          + 'Remember: channel must be herd/chain/deduce/remember/bank/wind/charge/scoop; nouns must be copied verbatim from nouns really in the sentence; '
          + 'title and law must be non-empty English; params must be in range. Reply with the corrected complete JSON only.'
        : `玩家的一句話：「${sentence}」\n你上次的 JSON 不合格（${v.codes.join(',')}）。`
          + '記住：channel 只能 herd/chain/deduce/remember/bank/wind/charge/scoop；nouns 必須逐字複製句子裡真的出現的名詞；'
          + 'title 與 law 不能空；params 數字要在範圍內。只回修正後的完整 JSON。';
      temperature = 0.3;
      continue; // 同一家修復
    }
    providerAttempts.push({ source: provider.source, model: provider.model, outcome: 'ok', ms: now() - callT0 });
    return done({
      ok: true, source: 'llm', channel: v.channel, sentence,
      seed: sentenceSeed(sentence),
      theme: { nouns: v.nouns }, title: v.title, law: v.law, params: v.params, lang,
      model: provider.model, provider: provider.source,
      repairs: v.repairs, attempts,
    });
  }
  return done(fallbackLevel(sentence, 'llm_invalid_output', lang));
}

/* ---------------- HTTP ---------------- */
export async function onRequestGet({ env }) {
  const providers = configuredProviders(env);
  return jsonResponse({
    ok: true, service: 'jumi-a2ui-level', enabled: genEnabled(env),
    channels: CHANNELS,
    configured: {
      glm: providers.some(p => p.source === 'glm'),
      gemini: providers.some(p => p.source === 'gemini'),
      'cloudflare-ai': providers.some(p => p.source === 'cloudflare-ai'),
    },
    providers,
    params: LEVEL_PARAMS,
    limits: {
      sentenceMax: SENTENCE_MAX, maxCalls: MAX_CALLS,
      quotaPerIpPerMinute: genQuotaLimits(env).perIpPerMinute,
      quotaPerIpPerDay: genQuotaLimits(env).perIpPerDay,
      quotaGlobalPerDay: genQuotaLimits(env).globalPerDay,
    },
  });
}

export async function onRequestPost({ request, env }) {
  let lang = 'zh';
  try {
    const peek = await request.clone().json();
    if (peek && typeof peek === 'object' && !Array.isArray(peek)) lang = normalizeLang(peek.lang);
  } catch { /* lang peek only; real parse below reports bad JSON */ }
  const msg = (zh, en) => lang === 'en' ? en : zh;
  if (browserOriginBlocked(request)) {
    return errorResponse(403, 'origin_blocked', msg('別站的網頁不准借焗米做遊戲，喵。', 'Other sites may not borrow Jumi to make games, meow.'));
  }
  const parsed = await readJsonBody(request, GEN_LIMITS.bodyMax);
  if (!parsed.ok) return errorResponse(parsed.status, parsed.error, parsed.message);
  const body = parsed.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse(400, 'invalid_body', msg('資料格式不對，喵。', 'That data is not shaped right, meow.'));
  }
  let sentence = typeof body.sentence === 'string' ? body.sentence : '';
  sentence = sentence.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!sentence) return errorResponse(400, 'sentence_required', msg('先給焗米一句話，喵。', 'Give Jumi one sentence first, meow.'));
  if ([...sentence].length > SENTENCE_MAX) {
    return errorResponse(400, 'sentence_too_long', msg(`一句話最多 ${SENTENCE_MAX} 字，喵。`, `One sentence, ${SENTENCE_MAX} characters max, meow.`));
  }

  // 以下任何「做不出 AI 關卡」的狀況都降級 fallback-hash（標示清楚），不回錯誤：
  // 生成被關、無 provider、無 DB（額度計不了就不燒錢）、熔斷、額度滿、LLM 壞掉。
  if (!genEnabled(env)) return jsonResponse(fallbackLevel(sentence, 'gen_disabled', lang));
  if (!configuredProviders(env).length) {
    return jsonResponse(fallbackLevel(sentence, 'no_provider_configured', lang));
  }
  if (!env.DB) return jsonResponse(fallbackLevel(sentence, 'db_not_bound', lang));
  if (!(await aiAllowed(env))) {
    return jsonResponse(fallbackLevel(sentence, 'usage_circuit_open', lang));
  }
  let ipHash;
  try {
    ipHash = await hashIpScoped(env.DB, env,
      request.headers.get('cf-connecting-ip') || '', 'a2ui-gen');
  } catch {
    return jsonResponse(fallbackLevel(sentence, 'quota_unavailable', lang));
  }
  const limits = genQuotaLimits(env);
  const reserve = (provider) =>
    reserveGenCall(env.DB, ipHash, provider.source, Math.floor(Date.now() / 1000), limits);
  return jsonResponse(await designLevel({ env, sentence, lang, reserve }));
}
