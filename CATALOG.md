# catalog.json — 遊戲與首頁卡片唯一真相（Phase 1+2）

2026-12-26 產品架構設計 §3/§5。`catalog.json`（version 2）是
`games/<slug>/` 登記與**首頁卡片**的真相；`index.html` 的 grid
卡片區是生成物，**不要手改**（`gen_homepage.py --check` 會擋，CI 紅）。
改卡片文案/順序/分類：改 catalog 後跑生成。

## 工具

```sh
python3 tools/catalog.py scan       # 刷新頁面欄位（保留 card/works/
                                    # home_order/查證過的 author）
python3 tools/gen_homepage.py generate  # catalog -> index.html 生成區
python3 tools/gen_homepage.py --check   # 重生成比對，擋手改（CI 閘門）
python3 tools/catalog.py check      # schema + 全表面一致性（CI 閘門）
python3 tools/test_catalog.py       # 負向測試 + 抽樣校對
python3 tools/test_gen_homepage.py  # round-trip + 負向測試
python3 tools/sync_discovery.py     # 上線一鍵：scan -> 生成首頁 ->
                                    # sitemap/count/feeds -> check
```

`gen_homepage.py extract` 是一次性遷移/救援工具（首頁卡片萃取回
catalog，逐卡 round-trip byte-identical 才寫）；catalog 已有 card
資料時拒絕覆寫，`--force` 才行。

## Schema

頂層：`version/base_url/scope/games[]/works[]/home_order[]`。

- `games[]`：每款 `games/<slug>/` 一筆（slug 排序）。欄位：
  slug/title/author/author_source/author_confidence/kind/status/
  cover/created/tags/url/homepage_listed + 各 `*_source` 可溯源 +
  `card`（listed 款的首頁卡片物件，未上首頁為 `null`）。
- `works[]`：首頁非 `games/` 卡片（漫畫/互動/外部站/貓城等），
  `{id, card}`。
- `home_order[]`：首頁 DOM 順序，`game:<slug>` / `work:<id>` 參照；
  必須恰好涵蓋全部卡片、無重複。DOM 順序影響 no-JS 呈現與
  同分鐘 `data-added` 的 tie-break，不可隨意重排。
- `card`：href/cat（game|inter|comic|tool）/pin/is_new/badge/
  added（`YYYY-MM-DD HH:MM`，分鐘精度）/search/img/alt/img_w/
  img_h/title/desc/tag/best（`{key,label}`、`{placeholder:true}`
  或 `null`）。這些欄位只存在卡片裡（emoji 標題、描述、搜尋詞
  無法由遊戲頁推導），Phase 2a 由現首頁完整萃取，生成與原卡片
  byte-identical（index.html 只多了生成區標記兩行）。

`status`：

| 值 | 意義 |
|---|---|
| `listed` | 有首頁卡（card 非 null，homepage_listed=true） |
| `unlisted` | 在站上但未上首頁（card=null） |
| `listed-external` | 首頁卡連外部站（works 裡），本地版不重複上卡；必填 `homepage_url` |
| `held` | 刻意不上卡；必填 `status_reason` |

## 作者紀律（溯源）

- `author_confidence` 只有 `confirmed` / `unknown`。推定不進
  `author`——committer、publisher JSON-LD、registry owner、
  「在 repo 裡」都不是作者證據。
- confirmed 的 `author_source` 必須以 `page:`（頁面明寫，check
  全量驗證頁面真的有）、`dispatch:`（派工紀錄）或
  `submission:`（投稿紀錄）開頭。
- unknown 必須 `author_source="none-found:..."` +
  `author_confidence="unknown"`。首頁靜態卡不顯示作者；
  unknown 絕不渲染成焗米或空白暗示自製（factory 投稿卡的
  作者標示是 runtime 另一條路，不歸 catalog 管）。
- 已知外部/派工遊戲活在 factory UGC id 空間，不在
  `games/<slug>/`；它們的作者在投稿/派工紀錄裡，不進本 catalog。

## 加新遊戲流程

1. 建 `games/<slug>/index.html`（og:image 封面先備好）。
2. 在 catalog.json 加一筆（或跑 scan 後補）：card 欄位寫好、
   `game:<slug>` 插進 `home_order` 想要的位置、status=listed。
3. `python3 tools/sync_discovery.py`（生成首頁 + 同步
   count/sitemap/feeds + 全校驗），連同產出一起 commit。

## 一致性校驗範圍

`catalog.py check` 對帳：catalog ↔ `games/` 磁碟、生成區
byte-identical、卡圖存在、page: 作者明寫、count.json
（works = 首頁全部卡片數，含漫畫/互動，**不是遊戲數**）、
sitemap/feed/rss 的 game 子集、agents.json 與 llms.txt 的
catalog 指標。en 首頁（158 卡）不在本期生成範圍，仍手工維護。

## 現況（2026-12-26 Phase 2）

- 156 款遊戲（listed 154）、33 張 works 卡、home_order 187，
  count.json works=187。
- 作者 confirmed 6 款：big-eater/hook/mastery/party（頁面明寫
  焗米）、can-elevator/last-can-heist（派工紀錄，內部製作）。
  其餘 150 款 unknown——誠實狀態，逐款查證後再改，不批次填
  焗米冒充。抽樣溯源（20 款）：可確定內部製作 2、可推定 14、
  無證據 4；推定不入 author。
- 原漏登 5 款處置（依證據，不湊數）：adopt3d 補卡（先產專屬
  封面 adopt3d.webp 並修 og，不再借 heartbreak 圖）、
  heartbreak-cat 補卡、last-can-heist 補卡（tag 誠實標灰盒）、
  open-world 改列 listed-external（首頁已有外部卡，不重複）、
  wrong-angle 列 held（非焗米 IP，Meshy 待拍板，不上卡）。
