-- 焗米全球排行榜 D1 schema
-- 套用方式（正式環境，擇一）：
--   CF 後台 → Workers & Pages → D1 → jumi-scores → Console，貼上本檔執行
--   或 wrangler d1 execute jumi-scores --remote --file=functions/schema.sql
-- 本地測試：
--   wrangler d1 execute DB --local --file=functions/schema.sql（搭配 pages dev --d1 DB）

CREATE TABLE IF NOT EXISTS scores (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  game       TEXT    NOT NULL,
  name       TEXT    NOT NULL,
  score      INTEGER NOT NULL CHECK (score >= 0),
  ip_hash    TEXT    NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL  -- Unix 秒
);

-- 排行榜查詢：依遊戲取分數最高
CREATE INDEX IF NOT EXISTS idx_scores_game_score
  ON scores (game, score DESC, created_at ASC);

-- 頻率限制查詢：依 IP 雜湊看最近提交
CREATE INDEX IF NOT EXISTS idx_scores_ip_time
  ON scores (ip_hash, created_at DESC);

-- /api/ai 額度計數（只存 IP 雜湊；程式也會 CREATE IF NOT EXISTS 兜底）
CREATE TABLE IF NOT EXISTS ai_usage (
  ip_hash    TEXT    NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ai_usage_ip_time ON ai_usage (ip_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ai_usage_time ON ai_usage (created_at DESC);

-- 有效遊玩量測（/api/play，程式也會 CREATE IF NOT EXISTS 兜底）
CREATE TABLE IF NOT EXISTS play_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game TEXT NOT NULL, event TEXT NOT NULL,
  ip_hash TEXT NOT NULL DEFAULT '',
  utm_source TEXT NOT NULL DEFAULT '', utm_campaign TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_play_time ON play_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_play_ip_game ON play_events (ip_hash, game, event, created_at DESC);

-- 《霧眼找罐頭》API 遊戲 v0.1（程式也會 CREATE IF NOT EXISTS 兜底）
CREATE TABLE IF NOT EXISTS can_games (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, seed TEXT NOT NULL, seed_hash TEXT NOT NULL,
  state TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0, finished INTEGER NOT NULL DEFAULT 0,
  ip_hash TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_can_score ON can_games (finished, score DESC, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_can_ip ON can_games (ip_hash, created_at DESC);
CREATE TABLE IF NOT EXISTS can_act_log (ip_hash TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_can_act_ip ON can_act_log (ip_hash, created_at DESC);

-- 爆紅用量計數器（BACKEND-API.md §8.7 分級熔斷，程式也會 CREATE IF NOT EXISTS 兜底）
-- 只存 UTC 日總請求數，不存 IP/個資；00:00 UTC（台北 08:00）換日歸零。
CREATE TABLE IF NOT EXISTS usage_daily (
  day      TEXT PRIMARY KEY,  -- YYYY-MM-DD (UTC)
  requests INTEGER NOT NULL DEFAULT 0
);

-- UGC 玩家投稿遊戲（/api/ugc/*，程式也會 CREATE IF NOT EXISTS 兜底）
-- 一律 pending 人工過審；flags 為 scanHtml 標記 JSON；IP 只存雜湊。
CREATE TABLE IF NOT EXISTS ugc_games (
  id          TEXT PRIMARY KEY,  -- 12 hex 短碼
  title       TEXT NOT NULL,
  author      TEXT NOT NULL,
  source      TEXT NOT NULL,     -- gemini-skill/claude-skill/codex/other
  html        TEXT NOT NULL,     -- 200B-200KB，過審後以 CSP sandbox 回應
  status      TEXT NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'approved', 'rejected')),
  flags       TEXT NOT NULL DEFAULT '[]',
  ip_hash     TEXT NOT NULL DEFAULT '',
  created_at  INTEGER NOT NULL,  -- Unix 秒
  reviewed_at INTEGER            -- Unix 秒，未審為 NULL
);
CREATE INDEX IF NOT EXISTS idx_ugc_status_created ON ugc_games (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ugc_ip_time ON ugc_games (ip_hash, created_at DESC);

-- P1 作者身分（2026-12-16）：作者代碼+認領碼，程式 ALTER/CREATE 兜底
CREATE TABLE IF NOT EXISTS ugc_authors (
  code TEXT PRIMARY KEY, name TEXT NOT NULL,
  key_hash TEXT NOT NULL UNIQUE, created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS ugc_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT, game_id TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '', ip_hash TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL, resolved_at INTEGER
);
-- ugc_games P1 欄位（ALTER 兜底）：author_code, claim_hash, version,
-- pending_html, pending_flags, pending_at, removed_at, updated_at
-- 防洪欄位（2026-12-27，ALTER 兜底）：kind, pending_kind, content_hash, author_key
CREATE TABLE IF NOT EXISTS ugc_update_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT, game_id TEXT NOT NULL,
  author_code TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ugc_update_author ON ugc_update_log (author_code, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_ugc_update_game ON ugc_update_log (game_id, created_at DESC);
-- admin 取待審全文 audit（review-html，2026-12-16）：不存 token/IP 原文/html
CREATE TABLE IF NOT EXISTS ugc_admin_audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT, game_id TEXT NOT NULL DEFAULT '',
  action TEXT NOT NULL, result TEXT NOT NULL,
  ip_hash TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ugc_audit_ip_time ON ugc_admin_audit (ip_hash, action, created_at DESC);

-- A2UI Phase 1 短 id 分享（/api/a2ui/share，程式也會 CREATE IF NOT EXISTS 兜底）
-- spec 為宣告式 JSON（data, not code），validator+退化閘門過才入庫；IP 只存雜湊。
CREATE TABLE IF NOT EXISTS a2ui_shares (
  id         TEXT PRIMARY KEY,  -- 12 hex 短碼
  spec_hash  TEXT NOT NULL UNIQUE,
  title      TEXT NOT NULL,
  author     TEXT NOT NULL DEFAULT '',
  spec       TEXT NOT NULL,
  ip_hash    TEXT NOT NULL DEFAULT '',
  plays      INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL   -- Unix 秒
);
CREATE INDEX IF NOT EXISTS idx_a2ui_ip_time ON a2ui_shares (ip_hash, created_at DESC);

-- A2UI Phase 2b 真 LLM 生成額度（/api/a2ui/generate，程式也會 CREATE IF NOT EXISTS 兜底）
-- 一列 = 一次 LLM call（含修復輪、含失敗嘗試），預留先行、fail-closed；IP 只存分表 HMAC 雜湊。
CREATE TABLE IF NOT EXISTS a2ui_gen_usage (
  ip_hash    TEXT NOT NULL,
  provider   TEXT NOT NULL,   -- glm | gemini | cloudflare-ai
  created_at INTEGER NOT NULL -- Unix 秒
);
CREATE INDEX IF NOT EXISTS idx_a2ui_gen_ip_time ON a2ui_gen_usage (ip_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_a2ui_gen_time ON a2ui_gen_usage (created_at DESC);
