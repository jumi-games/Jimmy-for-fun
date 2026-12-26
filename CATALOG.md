# catalog.json — 遊戲唯一真相（Phase 1）

2026-12-26 產品架構設計 §3/§5 Phase 1。`catalog.json` 是 `games/<slug>/`
的登記真相；首頁卡片生成是 Phase 2，本期**不動首頁卡片、不改任何 URL**。

## 工具

```sh
python3 tools/catalog.py scan    # 掃描生成/更新 catalog.json
python3 tools/catalog.py check   # schema + 一致性校驗（CI 閘門，紅了擋）
python3 tools/test_catalog.py    # 負向測試（缺欄位必報錯）+ 抽樣校對
```

`tools/sync_discovery.py` 已串接：先 `catalog.py scan`，同步
count/sitemap/feeds 後再 `catalog.py check`。CI（`.github/workflows/ci.yml`
check job 與 `tools/run_tests.sh`）都會跑校驗。

## Schema（每款必填，缺一 check 報錯）

| 欄位 | 來源 |
|---|---|
| `slug` / `url` | `games/<slug>/` 目錄；url 固定 `/games/<slug>/` |
| `title`（+`title_source`） | 遊戲頁 `<title>` |
| `author`（+`author_source`） | 頁面明寫（meta author 或「作者：X」）；查無明寫 = `unknown` + `none-found:...`，**不編造** |
| `kind` | 目前只有 `game` |
| `status` / `homepage_listed` | `listed` = 首頁有連結；`unlisted` = 在站上但首頁漏登 |
| `cover`（+`cover_source`） | 遊戲頁 `og:image` 正規化為站內路徑 |
| `created`（+`created_source`） | 首頁卡片 `data-added`；無卡片者用 git 首加日 |
| `tags` | 首頁卡片 `.tag`；無卡片者 `[]` |

人工查證作者後直接改 `catalog.json` 的 `author`/`author_source`
（`author_source` 寫查證出處，如投稿/派工紀錄）；重跑 `scan` 會保留
非 `unknown` 的 author 與非空 tags，其餘欄位以掃描現況刷新。

## 一致性校驗範圍

`check` 對帳：catalog ↔ `games/` 磁碟目錄、首頁連結（listed/unlisted）、
`sitemap.xml` 與 `feed.json`/`rss.xml` 的 game 子集（url + title）、
`count.json`（works = 首頁全部卡片數，含漫畫/互動，**不是遊戲數**）、
`agents.json` 的 `discovery.catalog` 指標。

範圍外（本期不收）：`comics/` 與一般頁面仍只在 sitemap/feeds，
由既有 `ci_check.py` 對帳；要全生成 sitemap/feeds 需先把這些表面
也入 catalog（後續期）。

## 現況（2026-12-26 首掃）

- 156 款遊戲，151 款首頁有登，**漏登 5 款**（URL 皆活、sitemap/feeds
  皆有，僅首頁無卡片；本期只登記不補卡，補卡屬 Phase 2 首頁生成）：
  `adopt3d`、`heartbreak-cat`、`last-can-heist`、`open-world`、`wrong-angle`
- 作者：僅 4 款頁面明寫（big-eater/hook/mastery/party，皆焗米），
  其餘 **152 款 `unknown`**——這是誠實狀態不是待填表單；逐款查證
  （投稿/派工紀錄）後再改，不准批次填焗米冒充。
- 首掃抓到的既有漂移（已由 `sync_discovery.py` 重生成修復）：
  `spot-diff` 頁面標題已改「焗米找不同・霧眼版」但 feed.json/rss.xml/
  feed.xml/atom.xml 仍舊標題，四檔各一行修正。
- 已知異常（照實登記、未修頁面）：`adopt3d` 的 `og:image` 指向
  `assets/covers/heartbreak-cat.webp`（別款封面），且無自己的
  `assets/covers/adopt3d.*`；另 20 款 og:image 為共用圖
  （og-jumi.jpg 等），catalog 照 og 登記。
