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
