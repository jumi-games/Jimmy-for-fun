# Decisions — 焗米抓魚高手（翻修版）

- **Deliverable:** game — 90 秒手機像素釣魚，翻修舊版 games/fishing；原始碼 main.js + plan.json，bundle.js 上線。
- **Budget:** 90 min（small game）。
- **Frame:** 270×480 直式（手機 390 寬滿版）。最小要讀懂：浮標 12px、焗米貓身 ~46px、魚 22px。固定鏡頭單畫面。
- **Opening view:** 黎明池塘全景：低太陽在右、遠山與樹線分層、焗米坐左邊木棧道握竿、燈籠、水面反光、浮標在水上。
- **Input:** 舊版 index.html 是玩法權威（90 秒、浮標晃 0.5 秒預告→沉下 1.5 秒內拉竿、金魚 10／鯉魚 30／金色大魚 100 每局一次在第 3–7 次咬鉤、連中 3 條起每條 +10、太早拉只警告不扣分、太晚魚跑連擊歸零、最高分 localStorage）。丟棄：CSS 貓、emoji 魚、平面漸層水面、遊戲內標工具名。
- **Planes:** sky（黎明漸層、雲、太陽）→ far 山巒（haze 重）→ mid 對岸樹線 → play 水面／棧道／燈籠／水桶／焗米（持有最暗與最亮）→ fore 蘆葦與草（10–15%，2–3 色）。
- **Shapes:** 太陽、雲×3、遠山兩層、樹線左右、水面、棧道+柱、燈籠柱+燈籠、水桶、焗米（figure）、前景草與蘆葦。邊緣 scallop/step，不重複貼同一形狀。
- **Forms:** 水面 plane pitch（horizon 在水線）、棧道 plane boards、柱 round cylinder、山/樹 relief、水桶 round、貓 quadruped sit。
- **Materials:** 水 streaks + reflect 0.85 + gloss 0.95（鏡面在水線 y=0.46，反射太陽與山）；木 boards；草/蘆葦 clumps/streaks；太陽與燈籠 emissive 且是真光源；貓橘白毛。albedo 中調，光全部算出來。
- **Light:** key 低太陽 azimuth 65 elevation 16 暖 #ffb36b intensity .85；fill near .38 far .52；haze #8a6a9e 分層吃遠景；太陽燈 + 燈籠燈落在水面 gloss 與棧道/貓身上；接觸陰影由 bake 算。
- **Motion:** tick 1/60 整數 px。浮標浮沉/晃/沉、漣漪、魚影游、水面 gloss 隨燈、燈籠 flicker、蘆葦共用風、貓尾巴與歪頭、釣到的魚飛進水桶、鳥影掠過。
- **Palette:** 每材質 ramp + 暖光 mixed ramps + 貓/魚 ramp；≤256；accent 金色大魚稀有。
- **Sound:** WebAudio 合成（水花、咬鉤、釣到琶音、逃走低音），無外部音檔。
- **Anchor:** none
- **Regions to check:** 太陽 gloss 水面反射、遠山 haze 分層、棧道上的焗米 1× 橘白雙眼霧程度不同、浮標在水面讀得懂、燈籠光池無硬環。
- **Out of scope:** 遊戲畫面不標 skill 名（出處寫 README）；不改首頁/sitemap（parent 統一整合）。
- **Gameplay fear:** 沉下只有 1.5 秒，金色大魚一局只來一次、錯過就沒了；太晚連擊歸零。失敗原因分開講：太早拉（晃動期）、太晚（沉下超過 1.5 秒）、沒魚亂拉，結算點名最大漏分處。
