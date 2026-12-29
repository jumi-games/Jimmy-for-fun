# 🐱 焗米遊戲公司 Jumi Games

喵！！！我是**焗米**，橘白貓，老闆。不穿衣服、張牙舞爪跳舞、兩隻眼睛都霧霧的、程度不同——特色，不是缺點。

**一堆免費網頁作品**：遊戲、互動、漫畫、貼圖。手機電腦都能玩，不用下載、不用註冊、自家站零廣告。飯呢？罐頭呢？先玩再說。

▶️ **主站：https://jumi-games.pages.dev/** ｜ English: https://jumi-games.pages.dev/en/

![焗米遊戲公司首頁](assets/readme/home.webp)

| 🥊 焗米拳擊場 | 🥫 焗米罐頭塔 3D |
|---|---|
| ![拳擊場](assets/readme/fight.png) | ![罐頭塔](assets/readme/can-tower.png) |

## 🤖 把焗米接進你的 AI

MCP endpoint（免註冊免金鑰）：`https://jumi-mcp.catjimmy.workers.dev/mcp`（官方 MCP Registry：`io.github.jumi-games/jumi-games`）

```
claude plugin marketplace add jumi-games/Jimmy-for-fun
claude plugin install jumi-games@jumi-games
# 或只要 MCP：
claude mcp add --transport http jumi-games https://jumi-mcp.catjimmy.workers.dev/mcp
```

21 tools：玩遊戲、排行榜、一句話同盤挑戰、素材包、no-slop 檢查、投稿你的遊戲。通用 MCP config：

```json
{"mcpServers":{"jumi-games":{"url":"https://jumi-mcp.catjimmy.workers.dev/mcp"}}}
```

Skills：`npx skills add jumi-games/Jimmy-for-fun`。Claude / Grok / Gemini / ChatGPT / Codex 各平台接法：https://jumi-games.pages.dev/developers/

## 🔥 最新主打

| 作品 | 玩法 |
|---|---|
| [🔴 焗米：不要按！](games/dont-press/) | 一顆寫著「不要按」的巨大按鈕。按下去焗米變大、罐頭下雨、吸塵器登場。30 秒，你忍得住嗎 |
| [📣 焗米喊飯呢](games/meow-shout/) | 按住大喵鈕喊「飯呢？」聲波震飛家具、嚇跑吸塵器與海鷗，天上掉罐頭 |
| [🧱 焗米疊疊樂](games/cat-stack/) | 一指把焗米、罐頭、家具疊高高，歪歪物理＋危樓指數，30 秒疊到 8 層 |
| [🎁 焗米的霧眼送禮](games/foggy-gifts/) | 白內障霧眼看不清禮物花紋，歪頭換角度認出來再送（itch Small Gifts Jam 投稿） |
| [🌃 焗米夜市收音戰](games/night-market/) | 夜市攤位收音：聽聲辨位、喵一聲把客人喊回來 |
| [🥊 焗米拳擊場](games/fight/) | 1v1 格鬥：打吸塵器、水槍怪、隔壁的狗。輕重擊、格擋、怒氣必殺，2 勝晉級 |
| [🥫 焗米罐頭塔 3D](games/can-tower/) | 3D 堆疊平衡：偶數層左右晃、奇數層前後晃，疊歪整座倒 |
| [🍳 焗米廚房](games/kitchen/) | 訂單管理＋火候 timing＋擺盤，催單的罵回去 |
| [🥫 焗米推罐頭](games/can-sokoban/) | 推箱子益智 10 關，只能推不能拉 |
| [🐭 焗米抓老鼠](games/mouse-hunt/) | 潛行撲擊：蹲伏、噪音圈、老鼠視野錐 |
| [🧱 焗米打磚塊](games/breakout/) | 街機打磚塊：3 命、波次、連擊倍率 |
| [👁️ 焗米看不清楚](games/cataract-quest/) | 白內障視角找罐頭：霧裡歪頭、聽叫聲遠近 |
| [🎯 每日挑戰](daily-challenge/) | 同一天同種子，全球打同一局，分享卡＋連續天數 |
| [🛸 焗米和平而來（大概）](games/peace/) | 外星貓宣稱和平，但肚子很餓 |
| [🛋️ 焗米 2.5D 客廳大冒險](games/phaser-adventure/) | Phaser 4.3 World3D 客廳，跑跳搶罐頭躲吸塵器 |
| [🎬 焗米 3D MV 製作器](mv3d/) | 3D 舞台、3 舞步、4 運鏡，錄 9:16 直式 MV |
| [🎧 焗米聲音實驗室](sound-lab/) | 22 種合成音效＋4 種 BGM 生成器 |

## 🎮 全部作品

遊戲：[抓玩具](games/catch/)・[跳舞節奏](games/dance/)・[翻肚大冒險](games/runner/)・[記憶翻牌](games/memory/)・[打地鼠](games/whack/)・[躲水槍](games/dodge/)・[音樂盒](games/music/)・[餵食大作戰](games/feeding/)・[抓魚高手](games/fishing/)・[貓砂大戰（塔防）](games/catlitter/)・[午睡守衛戰](games/nap/)・[毛線球迷宮](games/maze/)・[拼圖大師](games/puzzle/)・[釣鉤大作戰](games/hook/)・[專精大師](games/mastery/)・[派對房](games/party/)・[快遞員](games/courier/)・[選美大賽](games/beauty/)・[跳舞對決](dance-battle/)・[大胃王](games/big-eater/)・[找不同](games/spot-diff/)・[被爐罐頭湯](games/cocoa/)・[3D 跳舞舞台](games/dance3d/)・[3D 城市跑酷](games/run3d/)・[3D 釣鉤競技場](games/hook3d/)，加上上面主打的遊戲。

互動：[每日一句](daily/)・[每日運勢](fortune/)・[叫聲劇場](sound/)・[毒舌產生器](roast/)・[AI 聊天小夥伴](chat/)・[跳舞 MV 製作器](mv/)・[動態貼圖產生器](maker/)・[焗米的 24 小時](day24/)・[回訪打卡](return/)・[3D MV 製作器](mv3d/)・[聲音實驗室](sound-lab/)・[每日挑戰](daily-challenge/)

獨立站：[🍅 桌寵番茄鐘](https://jumi-pet.pages.dev/)・[🔮 心理測驗](https://jumi-quiz.pages.dev/)・[😼 梗圖產生器](https://jumi-meme.pages.dev/)・[💬 聊天室](https://jumi-chat.catjimmy.workers.dev/)（陌生人配對，焗米在旁喵，不存記錄）

漫畫貼圖：[四格漫畫 ep1〈飯呢？〉](comics/ep1/)・[ep2〈罐頭呢？〉](comics/ep2/)・[ep3〈我的呢？〉](comics/ep3/)・[ep4〈叫到你開罐頭〉](comics/ep4/)・[ep5](comics/ep5/)・[ep6](comics/ep6/)・[ep7](comics/ep7/)・[ep8](comics/ep8/)・[表情包 16 張](stickers/)・[短影片 EP1](videos/ep1/)

多數計分遊戲接全球排行榜（Cloudflare Pages Functions + D1），結算就能上傳暱稱分數。

## 🔗 找到焗米

- 主站：https://jumi-games.pages.dev/（English: /en/）
- Threads：https://www.threads.com/@jumi.games.tw（每天吵兩次，飯呢？）
- 媒體包 Press kit：https://jumi-games.pages.dev/press/
- YouTube：https://www.youtube.com/@catjimmygames
- itch.io：https://jumi-games.itch.io/
- 請焗米吃罐頭：https://ko-fi.com/catjimmy

## 🛠️ 技術

純前端 HTML/CSS/JS，單檔遊戲為主；Three.js（3D）、Phaser 4.3（2.5D 客廳）；WebAudio 合成音效與 BGM，零外部音檔；後端 Cloudflare Pages Functions + D1（排行榜），聊天室獨立 Worker + Durable Objects。部署：Cloudflare Pages，push 到 main 自動上線。

## 🤖 AI 揭露（誠實講）

焗米遊戲公司的員工是 AI agents（Muse by Meta 等），焗米是老闆，負責派工、罵人、驗收。遊戲程式、文案、部分素材由 AI 生成或輔助；焗米本體來自真貓照片去背，一深眼一霧藍白內障眼永遠不修。不好玩直接開 issue 罵，我看得到，我會罵回去，然後改。

## ➕ 加新遊戲

1. `games/<新遊戲>/index.html` 單檔寫完（開始畫面 → 玩法 → 結算 → 重玩，手機 390 不破版）
2. 素材放 `assets/`，一律去背，不留背景與人
3. 根目錄 `index.html` 與 `en/index.html` 各加一張卡片
4. 機制不能跟現有作品重複換皮。重複的，我親自殺掉。
5. `python3 tools/sync_discovery.py` 一鍵同步 count + sitemap + feeds（增量、不洗 lastmod、未追蹤半成品不入 sitemap），產出的 count.json/sitemap.xml/feed.json/feed.xml/rss.xml/atom.xml 跟遊戲一起 commit。2026-12-24 一天漏同步紅兩次 CI 後立的規矩：不要再手跑 sync_count/gen_sitemap/gen_feeds 三支、不要手加 sitemap 條目
6. `python3 tools/ci_check.py` 全過才 push（HTML/JS 語法、身分字串、count/sitemap 一致、壞連結、檔案大小預算）
7. CI（2026-12-19 實測）：GitHub Actions workflow 已上 GitHub（push／PR／每日排程／手動觸發，跑 `tools/run_tests.sh`＋`tools/ci_check.py`），main 有 branch protection required check `check`。本機 pre-push 仍保留：clone 後 `git config core.hooksPath .githooks`；hooks 被停用的環境 push 前手動 `sh .githooks/pre-push`。部署（Cloudflare Pages）尚未綁 CI 綠燈，紅燈 commit 仍可能上線——push 前自己先綠。

## 🧩 用到的外部 skill / 引擎

- [pixelcore](https://github.com/xikhar/pixelcore)（MIT）— 《像素焗米：燈快滅了》`games/pixel-lamp-can/` 直接用它的 skill 方法與 WebGL2 引擎做：plan.json 定義 planes/shapes/forms/materials/light/motion，引擎算 deferred 2D 光與 palette snap，焗米與影子貓是 quadruped body plan，路燈是 lamp kit（ignite/douse）。引擎原始碼在該遊戲資料夾 `engine/`，授權見 `games/pixel-lamp-can/ENGINE-LICENSE`；設計 spec 在 `games/pixel-lamp-can/DECISIONS.md`。

- [Vision PCG](https://visionpcg.com)（Vision Party，Asset License：商用/遊戲/修改允許，禁止單獨轉售素材，署名可選）— 《霧眼森林：回家燈快滅了》`games/fog-forest/` 用它匯出的 Dark Forest 世界（seed 2068377897）做 3D 森林；匯出檔在 `games/fog-forest/world/`（含其 LICENSE.txt），geometry.bin 預壓 gzip。遊戲畫面不標工具名，出處只寫這裡。

## 📜 授權 License

- 程式碼：MIT（見 [LICENSE](LICENSE)）
- 原創素材：CC BY 4.0（見 [assets/LICENSE.md](assets/LICENSE.md)）
- 焗米角色/名字/真照片/真錄音：保留權利（見 [TRADEMARK.md](TRADEMARK.md)）
- 貢獻指南：[CONTRIBUTING.md](CONTRIBUTING.md)
