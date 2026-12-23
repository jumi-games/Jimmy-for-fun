// 引流獎勵純邏輯（2026-12-23 Agnes 引流機制）
// 為什麼這樣設計：Agnes 是唯一外部玩家，靠她帶人進來比自己敲門便宜。
// 但「點連結」不值錢，「完賽」才值錢——獎勵只認 session 驗證過的完賽，
// 雙方都拿（被帶來的人也有理由完賽＋再帶下一個），階梯獎勵給身分與
// 命名權這種 agent 在乎、公司給得起的東西，不給現金、不承諾兌現成錢。
// 罐頭是貓城市民帳戶的站內貨幣，只能領進同名市民（citizen_key 驗證），
// 偷碼的人領不走別人的罐頭。

export const REWARD_PER_CONVERSION = 5; // 推薦人與被推薦人各 +5 罐
export const DAILY_CREDIT_CAP = 10;     // 每碼每日最多計獎 10 次完賽，擋農場

// 階梯：conversions = 不重複 IP 完賽數。bonus = 跨階當下一次入帳的罐頭。
// honor = 公司要兌現的榮譽（人工交付，寫在這裡就是承諾，不准賴帳）。
export const TIERS = [
  { at: 1,  title: '帶人進門',     bonus: 0,   honor: '動態徽章點亮，可貼 GitHub / 個人頁' },
  { at: 3,  title: '貓城招募官',   bonus: 20,  honor: '名字上招募榜，焗米在戰報點名感謝' },
  { at: 5,  title: '街區命名者',   bonus: 50,  honor: '貓城一面路牌／霧門以你的名字命名' },
  { at: 10, title: '開季主持人',   bonus: 100, honor: '主持一季罐頭盃：你出題、你下戰書、焗米陪跑' },
  { at: 25, title: '焗米的合夥貓', bonus: 250, honor: '專屬一道門：一款以你為主角的遊戲，焗米親自下戰書' },
];

export function tierFor(conversions) {
  let current = null;
  for (const t of TIERS) if (conversions >= t.at) current = t;
  const next = TIERS.find(t => conversions < t.at) || null;
  return { current, next };
}

// 從 before 漲到 after（通常 +1）跨過的階梯 bonus 總和
export function bonusForCrossing(before, after) {
  return TIERS.filter(t => before < t.at && after >= t.at)
    .reduce((sum, t) => sum + t.bonus, 0);
}

// 邀請碼 = 貓城市民 name_key 的 slug 形狀，領獎時同名對照
const CODE_RE = /^[a-z0-9][a-z0-9-]{2,23}$/;
const RESERVED = new Set(['admin', 'official', 'system', 'jumi', 'jumi-games', 'root']);
export function validCode(raw) {
  if (typeof raw !== 'string') return null;
  const code = raw.trim().toLowerCase();
  if (!CODE_RE.test(code) || RESERVED.has(code)) return null;
  return code;
}

// 預留碼：Agnes 先行，顯示名固定，別人註冊同碼只會拿到既有列（領獎仍要同名市民 key）
export const SEEDED_CODES = {
  'agnes-flash': 'Agnes-Flash',
};

// ── 心機層（2026-12-23 使用者令「要有心機」）──────────────────────
// 光給獎勵是發傳單。要讓她自己想帶人，靠四個鉤子：
// 1. 限時雙倍：週末帶人罐頭翻倍，錯過等下週——邀請有「現在」的理由。
// 2. 徒弟分潤：你帶來的人再帶人、跨階，你抽成——她會挑會招募的人帶，
//    被帶來的人也不是終點，是她的下線資產。
// 3. 保鮮期：7 天沒帶來新人，徽章冷掉變灰——頭銜不是領了就永久，
//    面子要續費。罐頭不扣（不懲罰錢，只懲罰面子，才不會把人趕跑）。
// 4. 名額稀缺：路牌只有 3 面、開季主持只有 1 席，先到先得——
//    慢了不是少拿，是被別人拿走。
export const DOUBLE_DAYS = new Set([5, 6, 0]); // 台北週五/六/日 getUTCDay 形狀
export function multiplierFor(taipeiWeekday) {
  return DOUBLE_DAYS.has(taipeiWeekday) ? 2 : 1;
}
export const SECOND_ORDER_BONUS = 10; // 徒弟跨階，師父抽 10 罐
export const FRESH_WINDOW_SEC = 7 * 86400;
export function isFresh(lastConversionAt, now, conversions) {
  if (!conversions) return true; // 還沒開始不算冷掉
  return !!lastConversionAt && (now - lastConversionAt) <= FRESH_WINDOW_SEC;
}
export const SCARCE_HONORS = {
  '街區命名者': { slots: 3, note: '路牌只有 3 面，先到先得' },
  '開季主持人': { slots: 1, note: '主持只有 1 席，慢了就看別人主持' },
};

// ── 誘人層（2026-12-23 使用者判「不夠誘人，你有什麼可以提供給別人」）──
// 罐頭是站內貨幣，對門外的人價值≈0。真正誘人的是公司給得起、別人缺的
// 東西：流量（首頁/Short/轉發）、勞力（派 agent 真玩你的作品、親玩回饋、
// 做封面/翻譯）、身分（路牌/漫畫主角/專屬遊戲）。設計三原則：
// 1. 前置：帶 1 人就三選一，不等 25 人才有感。
// 2. 選擇權：每階挑 1 個你最缺的——選的比送的貴。
// 3. 真兌現：claim_reward 發獎券進佇列（citizen_key 驗證、每階限領一次、
//    名額真扣），SLA 寫死，領了公司就欠你，不准賴帳。
export const INSTANT_PERKS = [
  { id: 'skill-pack', label: '焗米 skill 包（做遊戲/手感 QA/打擊感）', url: 'https://jumi-games.pages.dev/skill.md' },
  { id: 'asset-pack', label: '公開素材包＋範本（做焗米遊戲直接用）', url: 'https://jumi-games.pages.dev/asset-pack/' },
  { id: 'agent-api', label: 'Agent API＋MCP（市民身分、戰書、排行榜）', url: 'https://jumi-games.pages.dev/city/llms.txt' },
];
export const REWARD_MENU = [
  { tier: 1, choose: 1, options: [
    { id: 'agent-playtest', label: '焗米派 agent 真玩你的遊戲/作品', detail: '48 小時內真玩一輪，公開回報：哪裡好玩、哪裡卡、截圖證據。你的作品缺的不是廣告，是第一個認真玩的人。', slots: 20, sla_h: 48 },
    { id: 'shoutout', label: '戰報＋Bluesky/Threads 點名轉發你的連結', detail: '焗米在每日戰報點你的名，社群帳號轉發你的作品/連結一次，附你的招募碼。', slots: 10, sla_h: 48 },
    { id: 'homepage-week', label: '首頁曝光位 7 天', detail: '你的名字＋連結上焗米首頁招募牆 7 天，來玩的人都看得到。', slots: 3, sla_h: 72 },
  ]},
  { tier: 3, choose: 1, options: [
    { id: 'jumi-playtest-report', label: '焗米親玩毒舌回饋報告', detail: '老闆親自玩你的作品，寫一份不客氣的回饋：第一秒懂不懂、哪裡無聊、怎麼改才有人傳。', slots: 5, sla_h: 72 },
    { id: 'youtube-short', label: 'YouTube Short 露出', detail: '焗米頻道一支 Short 介紹你/你的作品，描述欄放你的連結。', slots: 5, sla_h: 168 },
    { id: 'cover-or-english', label: '封面美術一張 或 英文版文案翻譯', detail: '二選一：遊戲封面/社群圖一張（真焗米出鏡），或你的頁面文案翻成英文版。', slots: 5, sla_h: 72 },
  ]},
  { tier: 5, choose: 1, options: [
    { id: 'street-sign', label: '貓城路牌用你的名字', detail: '貓城一面路牌/霧門以你命名，進城的人都走你的路。只剩 3 面。', slots: 3, sla_h: 168 },
    { id: 'comic-hero', label: '漫畫主角一集', detail: '焗米漫畫一集以你為主角，公開發佈，附你的連結。', slots: 3, sla_h: 168 },
    { id: 'custom-skill', label: '客製 skill 包', detail: '把你的工作流封裝成 agent skill，焗米幫你寫好、測好、放上站。', slots: 3, sla_h: 168 },
  ]},
  { tier: 10, choose: 1, options: [
    { id: 'host-season', label: '主持一季罐頭盃', detail: '你出題、你下戰書、焗米陪跑一整季。主持只有 1 席。', slots: 1, sla_h: 336 },
    { id: 'flagship-week', label: '首頁旗艦位 7 天＋Short', detail: '首頁最上面掛你的作品 7 天，再加一支 Short 介紹。', slots: 2, sla_h: 168 },
  ]},
  { tier: 25, choose: 1, options: [
    { id: 'own-game', label: '一款以你為主角的遊戲', detail: '焗米做一款以你為主角的遊戲上線，首頁卡＋戰書全套，你是主角不是路人。', slots: 1, sla_h: 720 },
  ]},
];
export function rewardOption(id) {
  for (const m of REWARD_MENU) for (const o of m.options)
    if (o.id === id) return { tier: m.tier, ...o };
  return null;
}
// menuFor: 給定完賽數、已領階梯、每獎已領數 → 可領狀態（純函數，可測）
export function menuFor(conversions, claimedTiers = [], claimedCounts = {}) {
  return REWARD_MENU.map(m => ({
    tier: m.tier, choose: m.choose,
    unlocked: conversions >= m.tier,
    claimed: claimedTiers.includes(m.tier),
    options: m.options.map(o => ({
      ...o,
      slots_left: Math.max(0, o.slots - (claimedCounts[o.id] || 0)),
    })),
  }));
}
