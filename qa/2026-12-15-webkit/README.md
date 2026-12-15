# QA WebKit 全站首跑 — 2026-12-15（睜睜）

iPhone/WebKit 盲區首度有全站真數字：Playwright WebKit、390×844、本機靜態伺服器。

## 數字

- **125/125 PASS**（133.9s），overflow 0 頁、pageerror 0 頁、console error 0 頁（噪音分類後）、破圖 0、全頁 HTTP 200
- 旗艦三款 foggy-gifts / draw-feed-jumi / hook 與新作 zero-cat、youbike-cat、data-detective-cat 等親看截圖正常（contact-sheet.jpg，12 頁）
- 真 WebGL 噪音 9 頁（headless 無 WebGL，jumi3d-demo/mv3d/arena-sumo/beyblade/can-tower/dance3d/racing/uganda-corn/world-tour）——真機多半有 WebGL，黑底降級提示缺口靠此數字追蹤
- 本機噪音（不算 FAIL）：/api/play POST 501 ×86、/api/* GET 404 ×9（agent-cat/can/scores/open-data/youbike，本機無 functions）、beacon CORS ×2
- empty-src img 3 頁（roast/mood-picker/photo-ugly，JS 填的 placeholder）P2

## 邊界

Playwright WebKit 非真 iOS Safari：100vh/PWA/音訊解鎖/觸控手感測不到，仍靠首席人類體驗官真機。
完整報告：公司內部 QA-WEBKIT-2026-12-15-1547.md；原始 results 見同目錄 results.json。
