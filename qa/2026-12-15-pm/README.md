# QA 下午驗收 2026-12-15（睜睜）

方法：Firefox 線上 390×844 截圖農場打 pages.dev 實站 9 頁＋Chromium 本機深測 tap 主按鈕/觸控目標/canvas 尺寸/工程詞掃描，contact sheet 親看。證據 verify/evidence/qa-2026-12-15-pm/，repo qa/2026-12-15-pm/ 同步。

**結論：9/9 線上 200、pageerror 0、溢出 0、破圖 0、人類可見工程詞 0，平均 82.3 分。P1×1（youbike 真 CORS）。**

| 頁 | 分 | 判定 |
|---|---|---|
| zero-cat 焗米吃罐頭 | 90 | 滿版 390×325、目標一句懂、大按鈕、改名乾淨 |
| life-flower-lunch 搶座搶飯 | 88 | 花車×午餐×博愛座一眼懂、按鈕全≥44px、199字不牆 |
| zero-world 開放世界2 | 88 | 滿版、方向鍵大、目標清楚 |
| zero-synth 喵喵合唱團 | 87 | 喵鍵大、跟唱目標清楚 |
| zero-cluster 貓群大戰 | 86 | 裁判貓人話到位；扣 4 顆小按鈕<44px |
| weather-laundry-cat 曬衣服 | 80 | 選城市清楚、示範資料有誠實標示；QA 環境抓不到即時天氣（見下） |
| zero-os 貓腦拼拼樂 | 78 | 概念可懂但首屏字密（636字）、晶片市場小字、3 顆小按鈕 |
| quake-whisker-cat 鬍鬚地震台 | 76 | 誠實降級標示好；首屏「沒有紀錄」空感重、2 顆小按鈕 |
| youbike-cat 借車買罐頭 | 68 | **P1：即時車站永遠抓不到**（見下），只能玩示範資料 |

## P1：youbike 即時資料 CORS 真 bug
台北 YouBike JSON（tcgbusfs.blob.core.windows.net）回應無 Access-Control-Allow-Origin，curl 帶 Origin 實查確認——真玩家瀏覽器也一樣被擋，不是 QA 環境問題。降級示範資料＋誠實標示有做，所以還能玩，但「即時」賣點是假的。修法：Cloudflare Function 代理該 JSON（加 CORS＋快取），前端改打自家 /api。指派壩壩工程。

## weather / quake：QA 環境擋，真玩家大概率 OK（未證實）
open-meteo 與 USGS 都回 ACAO:*（curl 實查），但 QA Firefox 經 egress proxy 被擋 CORS。兩款降級標示誠實。真機是否抓得到未驗，列未驗項，不假裝 PASS 也不誤報 bug。

## 未驗（誠實）
真機手感、好玩與否、weather/quake 真玩家即時資料、youbike 修復後即時站點、WebKit/iOS。
