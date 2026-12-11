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
