# QA 睜睜複驗 2026-12-15 下午（youbike CORS 修復 + open data 3 款 + zero 人話版）

方法：Firefox 線上打 pages.dev 實站 8 頁，390×844 截圖＋深測（主按鈕 tap／觸控目標／人類可見工程詞／資料請求），contact sheet 親看（首屏＋tap 後各一張）。驗的是**已部署線上版**，不是本機未 commit 的工作樹。

**結論：8/8 線上 200、pageerror 0、橫向溢出 0、破圖 0、人類可見工程詞 0，平均 83.9 分。P0=0、P1=0。上一輪 P1（youbike CORS）已修好並上線實證。**

| 頁 | 分 | 判定 |
|---|---|---|
| zero-cat 焗米吃罐頭 | 90 | 滿版、目標一句懂、大按鈕；tap「左」有反應 |
| zero-world 開放世界2 | 88 | 滿版、方向鍵大；存檔碼一串 hex 露在首屏（有「存檔碼」標籤，小扣） |
| zero-synth 喵喵合唱團 | 87 | tap 開始合唱音符真的掉、喵鍵大 |
| youbike-cat 借車買罐頭 | 86 | **即時資料通了**（見下）；扣：開始鈕在首屏下方要捲 |
| zero-cluster 貓群大戰 | 86 | tap 開戰裁判貓逐隻檢查有戲；扣小觸控目標 |
| weather-laundry-cat 曬衣服 | 80 | 選城市清楚、示範標示誠實；QA 環境抓不到即時（見下） |
| zero-os 貓腦拼拼樂 | 78 | tap 開始貓真的自己跑；首屏字最密（首屏 313 字／全頁 599 字） |
| quake-whisker-cat 鬍鬚地震台 | 76 | 誠實降級好；首屏「沒有紀錄」空感重（QA 環境抓不到，見下） |

## youbike CORS 修復：PASS（實證）
- 線上 `/api/youbike` 回 200、167ms、**1813 站**、`cache-control: public, max-age=60`、更新時間 15:29:52（驗收當下新鮮資料）。
- 頁面 sourceLine 顯示「共 1813 站」、示範徽章未亮、console error 0（上一輪此頁 FAIL）。
- 截圖站名（富錦新東街口、玉成街、光復南路420巷口）不在示範清單內，是真站。
- 68 → 86 分。

## weather / quake：QA 環境擋，非真玩家 bug（證據）
兩款在 QA Firefox 仍 CORS 被擋、走誠實示範／練習降級。但 curl 帶 Origin 實查：open-meteo 與 USGS 都回 `access-control-allow-origin: *`，真玩家瀏覽器應可直抓。是 QA egress proxy 環境問題，不列 P1。建議（P2）：比照 youbike 做同源代理＋快取，徹底消除此類風險、也讓 QA 能驗到真資料。

## zero 人話版：PASS
5 款人類可見文字掃描 verifier/leaf/bytes/hex/syscall/zerolang 全 0（工程詞只在摺疊的「給 agent／工程師」區）。裁判貓／晶片／腦容量格用語一致，tap 後流程都動。

## P2（不擋上線）
1. 全螢幕鈕 ⛶ 寬 23–29px（8 頁皆有）、摺疊 summary／小連結高 22–24px、zero-cat 有 14px 小勾選——低於 44px 觸控目標。
2. youbike「開始騎」鈕在 3 張站卡下方，首屏看不到主 CTA。
3. zero-os 首屏字密；quake 首屏空感（真資料進來會緩解）。
4. weather/quake 同源代理（見上）。

## 未驗（誠實）
真機手感、好玩與否、weather/quake 真玩家瀏覽器即時資料（僅 header 證據）、iOS/WebKit。
