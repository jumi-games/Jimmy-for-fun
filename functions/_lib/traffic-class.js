// 流量分類（2026-12-19 TRAFFIC-AUDIT 修復）：external 數字曾被自測/eval/
// 自家 referrer 污染（internal=0 列、jumi-saas referral 誤入 external、
// can 無 traffic_class）。分類一律伺服器端判定，客戶端只能「自我降級」
// （宣告 internal/eval 把自己排除），不能宣告 external 蓋掉伺服器判定。
//
// 自測裝置預設 internal 的可行機制（不靠自願標記 alone，疊三層）：
//   1. ?jumi_internal=1 一次造訪 → localStorage + cookie jumi_internal=1
//      （mobile.js 寫入，cookie 讓沒載 mobile.js 的頁面與 /api/can 同源
//      請求也帶得到；伺服器讀 cookie，不只信 body.internal）。
//   2. 自家 referrer / utm_source=jumi-* → internal（站內互導不是外部獲客）。
//   3. webdriver / bot UA → bot（play）；can 的 eval 名稱/group 規則（下）。
// 限制（誠實標）：全新瀏覽器/無痕/清 cookie 且沒帶 ?jumi_internal=1 的自測
// 仍會落 external——無帳號、無指紋（不做指紋追蹤）就無法分辨，這是上限。

// 自有域名清單（站內互導不算外部獲客；新增自家站要加這裡＋mobile.js 同步）
export const OWN_HOSTS = [
  'jumi-games.pages.dev',      // 主站
  'jumi-saas.pages.dev',       // SaaS 站（稽核抓到 169 事件/1ip 誤入 external）
  'jumi-street.pages.dev',
  'jumi-quiz.pages.dev',
  'jumi-pet.pages.dev',
  'jumi-meme.pages.dev',
  'jumi-open-world.pages.dev',
  'jumi-mcp.catjimmy.workers.dev',
  'jumi-chat.catjimmy.workers.dev',
];

export function isOwnHost(host) {
  const h = String(host || '').toLowerCase().replace(/\.$/, '');
  return OWN_HOSTS.some(own => h === own || h.endsWith('.' + own));
}

// utm_source 自家值（jumi-saas / jumi-games / jumi-internal…）同自家 referrer 處理
export function isOwnUtmSource(src) {
  return /^jumi($|[-_])/.test(String(src || '').toLowerCase());
}

export function hasInternalCookie(cookieHeader) {
  return /(?:^|;\s*)jumi_internal=1(?:;|$)/.test(String(cookieHeader || ''));
}

// play 事件分類：bot > internal（標記/cookie/自家 referrer/自家 utm）> external
export function classifyPlayTraffic({ isBotUa = false, webdriver = false, internalFlag = false,
                                      internalCookie = false, referrerHost = '', utmSource = '' } = {}) {
  if (isBotUa || webdriver) return 'bot';
  if (internalFlag || internalCookie || isOwnHost(referrerHost) || isOwnUtmSource(utmSource)) {
    return 'internal';
  }
  return 'external';
}

// can eval 名稱規則：以 -/_ 分隔的 eval/probe/practice/test/smoke/bench 段
// （agnes-eval、agnes-reveal-probe、x-practice…）。'retrieval-cat' 這種
// 含 eval 子字串但非分隔段的不算——不誤殺真玩家暱稱。
export const EVAL_NAME_RE = /(^|[-_])(eval|probe|practice|test|smoke|bench)([-_]|$)/i;
export function isEvalName(name) {
  return EVAL_NAME_RE.test(String(name || ''));
}

// can 開局分類：internal（jumi-internal group / 標記 / cookie）> eval
// （eval 名稱或客戶端自我宣告 eval）> external。declared 只能降級：
// 宣告 'external' 一律忽略，伺服器規則說了算。
export function classifyCanTraffic({ group = '', name = '', internalFlag = false,
                                     internalCookie = false, declared = '' } = {}) {
  if (group === 'jumi-internal' || internalFlag || internalCookie || declared === 'internal') {
    return 'internal';
  }
  if (isEvalName(name) || declared === 'eval') return 'eval';
  return 'external';
}
