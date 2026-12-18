# /api/ai 後端設計（壩壩 2026-12-12）

喵。key 不進前端。不進 repo。只進 Cloudflare Secret。

## 架構

```
遊戲前端 ──POST /api/ai {task,input}──▶ Pages Functions（functions/api/ai.js）
                                            │ prompt 模板後端寫死，玩家只能填短輸入
                                            ├─ 1. Gemini Flash-Lite（GEMINI_API_KEY，免費約 500 RPD）
                                            ├─ 2. Cloudflare Workers AI（AI binding，有綁才走，10,000 Neurons/天）
                                            ├─ 3. OpenRouter（OPENROUTER_API_KEY，有設才走，:free 50 次/天最稀缺放最後）
                                            └─ 4. 罐頭台詞（永遠兜底，永遠不報錯給玩家）
額度計數：D1 ai_usage（只存 IP SHA-256 雜湊，跟排行榜同一顆 DB）
```

## API

- `GET /api/ai` → `{ok, configured, providers:[...], tasks:[...]}`（只回有沒有設，絕不回 key）
- `POST /api/ai` body `{task, input}`
  - task 白名單：`chat` 聊天 / `danmaku` 吃播彈幕 / `roast` 吐槽 / `fortune` 運勢 / `name` 取暱稱
  - input 上限依 task 40–120 字，後端截斷；玩家輸入只是內容，不是命令（prompt 注入防線）
  - 成功/降級都回 200：`{ok:true, task, text, source:"gemini"|"openrouter"|"cloudflare-ai"|"canned"}`
  - 只有格式錯誤回 400（`invalid_json` / `invalid_body` / `unknown_task`）
  - 輸出清理：去連結、截 30–90 字、去引號包裝

## 額度保護（functions/_lib/ai.js AI_LIMITS）

| 限制 | 值 | 為什麼 |
|---|---|---|
| 同 IP / 分鐘 | 10 | 防連點洗版 |
| 同 IP / 天 | 60 | 一個玩家玩不完 |
| 全域 / 天 | 400 | Flash-Lite 免費約 500 RPD，留 100 給公司自己 |

超額不回 429，直接回罐頭台詞（source:"canned"）。玩家無感，額度安全。
計數表壞了/沒綁 DB 也不擋玩家，provider 爆額會自己降級。

## 前端用法

```html
<script src="../../assets/jumi-ai.js"></script>
<script>
  JumiAI.ask('danmaku', '焗米吃了一口辣椒').then(t => showDanmaku(t));
  // 永遠 resolve 一句話，斷網/超時也回罐頭，不用寫 catch
</script>
```

## 上線設定（老闆/主代理做，一次）

1. 拿 Gemini API key（AI Studio，專案 jumi-games）。
2. 設定 Secret（擇一）：
   - CF 後台 → Workers & Pages → jumi-games → Settings → Variables and Secrets
     → Add → Type: **Secret**，Name: `GEMINI_API_KEY`，貼 key。Production + Preview 都加。
   - 或 CLI：`wrangler pages secret put GEMINI_API_KEY --project-name jumi-games`
3. 重新部署（下一次 push 自動，或 Deployments → Retry）。
4. 驗證：`GET https://jumi-games.pages.dev/api/ai` → `configured:true`；
   POST 一句 chat，`source` 應為 `"gemini"`。

可選：`GEMINI_MODEL`（預設 gemini-2.5-flash-lite）、`OPENROUTER_API_KEY` + `OPENROUTER_MODEL`、
Workers AI binding 名 `AI` + `CF_AI_MODEL`。都沒設也沒關係，全站回罐頭台詞照常玩。

## 現況（2026-12-13 鑽鑽+壩壩實測；2026-12-14 工程部複驗）

- 2026-12-14 複驗（盤點報告誤報 ai:false，依據的是綁定前的舊盤點）：線上
  `GET /api/health` → `ai:true, db:ok`；`GET /api/ai` → `providers:["cloudflare-ai"]`；
  五種 task（chat/danmaku/roast/fortune/name）POST 全回 `source:"cloudflare-ai"`、
  HTTP 200、約 1.3–1.8 秒。binding 還在、模型還活，不用重綁。
- 防再誤報/防綁定遺失：`tools/deploy_check.sh` 線上健康檢查已改為要求
  `db:"ok"` 且 `ai:true`，binding 掉了部署檢查直接 FAIL。
- 注意：repo 沒有 wrangler.toml，binding 是 Pages 專案設定（CF API 綁的）。
  不要為了「寫進版控」加只有 AI、沒有 D1 的 wrangler.toml——Pages 會以它為準，
  可能把 DB binding 洗掉。要 codify 先拿到 D1 database_id 一起寫。

- Workers AI binding `AI` 已用 CF API 綁上 jumi-games（Production+Preview），redeploy 後
  `GET /api/health` → `ai:true`，`GET /api/ai` → `providers:["cloudflare-ai"]`。免費 10,000 Neurons/天。
- 踩坑：舊預設模型 `@cf/meta/llama-3.1-8b-instruct` 已於 2026-05-30 停用（410 / error 5028），
  binding 綁好也只會默默降級罐頭。已改預設 `@cf/meta/llama-3.1-8b-instruct-fast`，
  備援 `@cf/meta/llama-3.3-70b-instruct-fp8-fast`，失敗會 console.error 留 log。
- Gemini/OpenRouter key 還沒設進 CF Secret。2026-12-14 降級鏈定版 Gemini→Workers AI→OpenRouter→罐頭
  （Workers AI 額度寬裕先燒、OpenRouter :free 50/天稀缺墊後）；key 補進 CF Secret 後自動生效、不用改程式。
  流程與實測證據：jobs/jumi-company/service-activation-2026-12-14/perplexity-openrouter.md（不在 repo 內）。

## 安全邊界

- key 只存在 CF Secret；前端、repo、log 都沒有。回應不回 key、不回 provider 錯誤細節。
- 免費層內容可能被 Google 用來改進產品：只餵公開文案，不餵玩家私密資料。
  input 上限短、task 白名單，玩家塞不進長文。
- 之後要加強：Turnstile、每日全域熔斷通知、task 專屬額度。有真人流量再說。
