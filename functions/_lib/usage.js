// 爆紅用量計數器 + 分級熔斷（BACKEND-API.md §8 第 7 條，ROADMAP P0-8）
// 設計原則：
//   - 重用既有 D1（env.DB），零新綁定、零新付費服務；usage_daily 每日一列。
//   - 計數本身不能燒額度：isolate 內累積，每 50 次或 30 秒才 flush 一次 D1
//     寫入；讀取快取 30 秒。100k 請求/天 → 計數寫入約 2k/天（D1 免費寫入
//     100k/天），讀取可忽略。
//   - fail-open：D1 沒綁、查詢失敗、任何例外 → level 0、全閘門開，
//     計數失敗永遠不能擋玩家。
//   - 隱私：只存「某 UTC 日總請求數」，不存 IP、不存個資。
//   - 日界 = 00:00 UTC（台北 08:00，§8 第 8 條），跟 Cloudflare 免費額度
//     重置時間一致。
// 熔斷分級（§8.7）：50% 關 AI、70% 關 play_events 寫入、90% 排行榜唯讀。
// 預算預設 100,000 = Workers 免費請求/天；env.USAGE_DAILY_BUDGET 可覆寫
// （測試與調參用）。注意：目前只有接了 hitUsage 的端點會被計數——
// play/scores/can/agent-cat 的 POST（寫入/開局/動作）與 health peek；
// ai 尚未接（另一路）、各 GET 讀取不計，數字仍是下限不是總量。

export const DEFAULT_BUDGET = 100000;
export const LEVELS = [50, 70, 90];

export function utcDay(nowMs) {
  return new Date(nowMs).toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
}

// used/budget → 0 | 50 | 70 | 90（達門檻即觸發，>=）
export function levelFor(used, budget) {
  if (!Number.isFinite(used) || !Number.isFinite(budget) || budget <= 0) return 0;
  const pct = (used / budget) * 100;
  if (pct >= 90) return 90;
  if (pct >= 70) return 70;
  if (pct >= 50) return 50;
  return 0;
}

export function gatesFor(level) {
  return {
    ai: level < 50,         // >=50%：AI 降級罐頭台詞
    playWrite: level < 70,  // >=70%：停 play_events 寫入（量測讓路）
    scoreWrite: level < 90, // >=90%：排行榜唯讀（GET 照常、POST 擋）
  };
}

// store 介面：{ async add(day, n) -> 總數, async get(day) -> 總數 }
// 注入式設計讓 node 測試可 mock，正式環境用下面的 D1 store。
export class UsageCounter {
  constructor({ store, budget = DEFAULT_BUDGET, flushEvery = 50, refreshMs = 30000, now = () => Date.now() }) {
    this.store = store;
    this.budget = budget;
    this.flushEvery = flushEvery;
    this.refreshMs = refreshMs;
    this.now = now;
    this.day = utcDay(now());
    this.known = 0;      // 上次從 store 讀到/寫回的當日總數
    this.pending = 0;    // isolate 內未 flush 的累積
    this.lastSync = 0;   // 上次成功 sync 的時間（ms）
    this.synced = false; // 是否曾成功讀過 store（沒讀過前 level 以本地累積估）
  }

  snapshot() {
    const used = this.known + this.pending;
    const level = levelFor(used, this.budget);
    return { day: this.day, used, budget: this.budget, level, gates: gatesFor(level) };
  }

  // 跨 UTC 午夜：歸零重來（舊日 pending 直接丟，寧可少算）。
  // 必須在 hit 累加 pending 之前呼叫，否則新日第一筆會被歸零吃掉。
  #rollover() {
    const day = utcDay(this.now());
    if (day !== this.day) {
      this.day = day;
      this.known = 0;
      this.pending = 0;
      this.synced = false;
      this.lastSync = 0;
    }
  }

  async #sync(flush) {
    const stale = this.now() - this.lastSync >= this.refreshMs;
    if (!flush && !stale && this.synced) return;
    try {
      if (this.pending > 0) {
        const total = await this.store.add(this.day, this.pending);
        this.pending = 0;
        if (Number.isFinite(total)) this.known = total;
      } else {
        const total = await this.store.get(this.day);
        if (Number.isFinite(total)) this.known = Math.max(this.known, total);
      }
      this.synced = true;
      this.lastSync = this.now();
    } catch {
      // fail-open：sync 失敗不丟例外、不清 pending（下次再試），
      // level 用最後已知值；從未 sync 成功且本地累積低 → 全開。
      this.lastSync = this.now(); // 失敗也節流，避免每請求都打壞掉的 D1
    }
  }

  // 記一次（或 n 次）API 請求，回傳目前熔斷狀態。永不 throw。
  async hit(n = 1) {
    try {
      this.#rollover();
      this.pending += n;
      await this.#sync(this.pending >= this.flushEvery);
    } catch { /* fail-open */ }
    return this.snapshot();
  }

  // 只看狀態不計數（health 用）。永不 throw。
  async peek() {
    try { this.#rollover(); await this.#sync(false); } catch { /* fail-open */ }
    return this.snapshot();
  }
}

// D1 store：usage_daily(day, requests)，CREATE IF NOT EXISTS 兜底
// （與 play_events/scores 同模式，免人類先跑 schema 才能上線）。
export function d1Store(db) {
  let ensured = false;
  async function ensure() {
    if (ensured) return;
    await db.prepare(
      'CREATE TABLE IF NOT EXISTS usage_daily (day TEXT PRIMARY KEY, requests INTEGER NOT NULL DEFAULT 0)'
    ).run();
    ensured = true;
  }
  return {
    async add(day, n) {
      await ensure();
      const row = await db.prepare(
        `INSERT INTO usage_daily (day, requests) VALUES (?, ?)
         ON CONFLICT(day) DO UPDATE SET requests = requests + excluded.requests
         RETURNING requests`
      ).bind(day, n).first();
      return row ? row.requests : NaN;
    },
    async get(day) {
      await ensure();
      const row = await db.prepare(
        'SELECT requests FROM usage_daily WHERE day = ?'
      ).bind(day).first();
      return row ? row.requests : 0;
    },
  };
}

const FAIL_OPEN = () => ({
  day: utcDay(Date.now()), used: 0, budget: DEFAULT_BUDGET, level: 0, gates: gatesFor(0),
});

let singleton = null;

// 端點入口：hitUsage(env) 記一次並回狀態；無 DB 綁定 → fail-open。
export async function hitUsage(env) {
  try {
    if (!env || !env.DB) return FAIL_OPEN();
    if (!singleton) {
      const budget = parseInt(env.USAGE_DAILY_BUDGET, 10);
      singleton = new UsageCounter({
        store: d1Store(env.DB),
        budget: Number.isFinite(budget) && budget > 0 ? budget : DEFAULT_BUDGET,
      });
    }
    return await singleton.hit(1);
  } catch {
    return FAIL_OPEN();
  }
}

export async function peekUsage(env) {
  try {
    if (!env || !env.DB) return FAIL_OPEN();
    if (!singleton) return await hitUsage(env); // 首次順便建 singleton（計 1 次無妨）
    return await singleton.peek();
  } catch {
    return FAIL_OPEN();
  }
}

// AI 閘門（50%）：functions/api/ai.js 屬另一路未 commit 工作，本批不碰該檔；
// 該路接線時在呼叫模型前 `if (!(await aiAllowed(env))) return 罐頭台詞` 即可。
export async function aiAllowed(env) {
  const u = await hitUsage(env);
  return u.gates.ai;
}

// 測試用：清掉 isolate singleton（正式程式不要呼叫）
export function _resetUsageForTests() {
  singleton = null;
}
