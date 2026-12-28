# POST /api/a2ui/level — 一句話做遊戲（LLM 關卡設計師）contract

給整合者（原型前端接主站）用。實作：`functions/api/a2ui/level.js`。
原型：`proactivity/unbounded-phase0/index.html`（herd/chain/deduce 三經典動詞）。

## 做什麼

輸入一句話，LLM 只當關卡設計師：選 channel、從句子抽主題名詞、填參數、
寫標題與法則白話。**不發明機制**——機制是原型驗證過的三個經典動詞。
LLM 失敗/不合法/額度滿時降級為原型現行 hash 填參數，`source` 明確標示。

## Request

```
POST /api/a2ui/level
Content-Type: application/json
{"sentence": "我家貓把罐頭全推下桌"}
```

- `sentence`：必填，≤80 code point，控制字元會被清掉。
- 錯誤（不給 fallback）：origin 不在白名單 → 403 `origin_blocked`；
  句子空/太長/body 壞 → 400（`sentence_required` / `sentence_too_long` / `invalid_body`）。

`GET /api/a2ui/level` → 狀態：enabled、provider 是否設定（不回 key）、
參數範圍表、配額上限。

## Response（200）

```json
{
  "ok": true,
  "source": "llm",
  "channel": "chain",
  "sentence": "我家貓把罐頭全推下桌",
  "seed": 123456789,
  "theme": { "nouns": ["貓", "罐頭"] },
  "title": "罐頭全下桌",
  "law": "罐頭四罐相連就爆，疊太高會被埋住，急著爆沒分。",
  "params": { "timeSec": 60, "colors": 4, "quota": 450, "garbageEvery": 6 },
  "model": "glm-4.5-flash",
  "provider": "glm",
  "repairs": [],
  "attempts": 1,
  "providerAttempts": [{ "source": "glm", "model": "glm-4.5-flash", "outcome": "ok", "ms": 3200 }],
  "latencyMs": 3300
}
```

| 欄位 | 語意 |
|---|---|
| `source` | `"llm"` = 真 LLM 設計；`"fallback-hash"` = hash 填參數（見下）。**前端必須依此誠實標示**，fallback 時顯示類似「這關焗米用老方法填的，不是 AI 設計的喵」，不准冒充 AI 生成 |
| `channel` | `herd`（Lemmings 間接指揮）/ `chain`（Puyo 連鎖）/ `deduce`（踩地雷推理） |
| `seed` | 句子 FNV-1a hash（同原型）。只保證 fallback 關卡可重現；LLM 關卡分享給朋友時**必須把 params+theme+title+law 一起編進連結**，只帶 seed 朋友會拿到不同關卡 |
| `theme.nouns` | 1..3 個名詞，伺服器機械驗證過：每個都是句子的子字串。前端拿來換主題標籤（如罐頭→布丁）。fallback 時為 `[]`（hash 不懂句子，誠實留空，前端用原型預設主題） |
| `title` | ≤16 字關卡名 |
| `law` | ≤72 字白話法則一句 |
| `params` | 見參數表；已 clamp 在原型驗證範圍內，含 fixed 值，前端直接套用，不必再夾 |
| `repairs` | 伺服器對 LLM 輸出的機械修正清單（clamp/預設/丟掉不在句中的名詞）。非空不代表失敗，可記錄不可隱瞞 |
| `fallbackReason` | 只有 fallback 時出現，見下 |
| `providerAttempts` | 每家 provider 的 outcome（ok / invalid_output / quota:* / http_* / timeout…），除錯用 |

## 參數範圍表（原型驗證過的區間，伺服器 clamp）

出處：原型 `PROGRAMS` 基準值 + `deriveVariant` 變體值的聯集，
bot 親玩驗證見 `proactivity/unbounded-phase0/qa-fun/RESULTS.md`。
原型只出現過單一值的參數鎖死該值，不放寬未驗證區間。

### herd（救回 quota/total 隻）
| 參數 | 範圍 | 預設 | 備註 |
|---|---|---|---|
| `total` | 10（固定） | 10 | |
| `timeSec` | 75（固定） | 75 | |
| `quota` | 6..8 | 7 | 難度分級（6簡單/7普通/8困難），非玩家配額；前端 applyLevel 依原型 ranges 映射：cliff 4..5（2026-12-28 校準，quota7 陌生人勝率2-6%假門檻）、turn/bomb 6..8 |
| `spawnMs` | 800..1000（步距 100） | 900 | 出貓間隔，越小越慌 |
| `pitW` | 3..4 | 4 | 水坑寬（格）；地形由 pitW+exitY 依原型 deriveVariant 公式重建 |
| `exitY` | 15..16 | 16 | 出口平台 y |
| `tools.block` | 1..3 | 2 | 擋路 |
| `tools.build` | 2（鎖死） | 2 | QA：完美解需搭兩次 |
| `tools.dig` | 2（鎖死） | 2 | |
| `tools.float` | 2（鎖死） | 2 | |
| `tools.bomb` | 1（鎖死） | 1 | |

前端重建地形（同原型 deriveVariant）：
`terrain=[[0,9,8,1],[0,21,13,1],[13+pitW,21,30-13-pitW,1],[24,exitY,6,1],[23,exitY+1,1,21-exitY-1]]`、
`hazards=[[13,21,pitW,1]]`、`exit={x:26,y:exitY-3,w:3,h:3}`、`spawn={x:2,y:8}`。

### chain（quota 分 + 至少 2 連鎖才算過）
| 參數 | 範圍 | 預設 | 備註 |
|---|---|---|---|
| `timeSec` | 60（固定） | 60 | |
| `colors` | 3..4 | 4 | 口味數，越多越難湊。**原型既有 bug**：deriveVariant 會產生 colors=5，但原型 `flavors` 只有 4 種，抽到第 5 色 `drawCan` 會炸；5 從未驗證過，本 endpoint 上限收 4。前端補第 5 種口味並驗證後再放寬（整合者注意：hash fallback 路徑在原型裡仍可能產生 5） |
| `quota` | 350..550（步距 50） | 450 | derive 值 400/450/500、基準 450（2026-12-28 bot 200 局校準，舊 650..1100 真人速度勝率 1.5-6.5%） |
| `garbageEvery` | 5..7 | 6 | 每幾對掉灰罐頭，越小越搗亂 |

### deduce（翻完安全格，別驚動 mines 個目擊者）
| 參數 | 範圍 | 預設 | 備註 |
|---|---|---|---|
| `size` | 8（固定） | 8 | 8×8 |
| `mines` | 7..10 | 10 | 目擊者數 |

## fallback 語意

`source:"fallback-hash"` 時，channel/params 等於原型現行
`sentenceToProgram` + `deriveVariant`（關鍵字選頻道 + hash 填參數），
唯一偏離：chain `colors` 5→4（原型 flavors 僅 4 種，5 會炸前端，見參數表註）。
同句同關卡；`theme.nouns=[]`、`title`=句子前 16 字、`law`=該 channel 原型法則句。
`fallbackReason` 可能值：

| reason | 意義 |
|---|---|
| `gen_disabled` | `A2UI_GEN_ENABLED=0` |
| `no_provider_configured` | 無 provider key / 型號不在免費白名單 |
| `db_not_bound` | D1 未綁，額度計不了就不打 LLM |
| `usage_circuit_open` | 爆紅熔斷（用量過 50%） |
| `quota_unavailable` | 配額計數失敗（fail-closed） |
| `quota:ip_minute` / `quota:ip_day` / `quota:global_day` / `quota:provider_day` | 配額滿（與 `/api/a2ui/generate` 共用 `a2ui_gen_usage` 池：IP 6 call/分、30/日，全域 300/日，Gemini 子額 40/日、Workers AI 60/日） |
| `deadline` | 修復輪超過總時限 70s |
| `llm_invalid_output` | LLM 回了但修復輪（共 ≤3 call）後仍不合法，或 provider 全掛 |

前端義務：fallback 必須看得出不是 AI 設計的；`llm` 時可標模型名（`model` 欄位）。

## 防濫用（全重用既有管線，未重刻）

origin 白名單（`browserOriginBlocked`）、provider chain GLM→Gemini→Workers AI
+ 免費模型白名單牆（`configuredProviders`，env 型號不在白名單視為未設定）、
D1 配額預留先行（`reserveGenCall`，以 LLM call 計、含修復與失敗）、
50% 熔斷（`aiAllowed`）。單次請求 LLM call 硬上限 3，單 call 逾時 30s。

## 已知邊界

- LLM 只填參數與文案，關卡好不好玩仍由三個經典動詞 + 參數範圍保證下限；
  herd 擋路/挖洞/傘/屁爆在現地形仍非必需（qa-fun 已知問題，非本 endpoint 能解）。
- 同一句每次呼叫 LLM 參數可能不同（temperature 0.7）；要同局挑戰就把
  params 編進分享連結，不要重打 endpoint 期望同結果。
- 名詞驗證只保證「詞來自句子」，不保證語意貼合；貼合度靠 prompt + 20 句測試量測。
