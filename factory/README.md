# 玩家工廠審稿流程（寫死，不可跳步）

2026-12-17 首席令：審稿通過要幫投稿作品加封面，實機截圖當封面。

1. **沙箱先行**：pending 投稿先跑 UGC sandbox 掃描（外部 URL / net API / 語法），
   證據附在審查紀錄；沙箱未驗不准 approve。
2. **真玩審查**：390px 實際操作一輪（開始、核心玩法、得分/結束），
   pageerror 0、畫面正常才 approve；不好玩但能玩不駁回（品味不作旗艦依據）。
3. **approve 上架**：作品進 `/api/ugc/list`，首頁列表與首屏玩家投稿席自動出現，
   徽章「玩家投稿」＋作者署名，不冒充自製。
4. **實機截圖封面**：approve 後立刻跑
   `node tools/factory-covers.mjs`
   對缺封面的 approved 作品實機截圖（800x500、點開始進遊戲畫面再拍），
   存 `factory/covers/<id>.webp`（640x400）並更新 `factory/covers/manifest.json`。
   腳本有空白檢查（像素標準差 < 8 直接 FAIL），但仍須**親眼看過截圖**
   （不空白、不破圖、是該遊戲實際畫面）才 commit + push。
5. **封面生效**：首頁卡與工廠頁卡自動用 `factory/covers/<id>.webp`；
   封面還沒產時退回貓圖/emoji，不擋上架，但**審稿巡邏結束前必須補齊**，
   不准長期缺封面。
6. **改版重拍**：作者 update 新版 approve 後，或封面與實際畫面不符，
   跑 `node tools/factory-covers.mjs --force <id>` 重拍並親驗。

自測投稿（pipeline-test 等）不進首頁、不產封面。
