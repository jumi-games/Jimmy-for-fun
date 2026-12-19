# Decisions — 夜市收音戰（像素翻修）

- **Deliverable:** game — 30 秒手機像素遊戲，翻修灰盒版；原始碼 main.js + plan.json + logic.js 留 repo，bundle.js 上線。
- **Budget:** 90 min（small game）；first version by ~40%，look rounds until 80%。
- **Frame:** 240×480 直式（手機 390 寬滿版縮放，stage 100dvh）。最小要讀懂：焗米貓身長 ~38px、攤位招牌 48px、燈泡 5px。固定鏡頭，一屏看完 8 攤（原灰盒 480×640 邏輯座標等比映射 x×0.5、y×0.75，logic.js 不改）。
- **Opening view:** 夜市入口拱門招牌在上，左右各 4 攤，中央濕走道，燈泡串橫跨走道 4 排，焗米在走道底部。
- **Input:** 使用者給既有灰盒遊戲（logic.js/sim.js 玩法權威：A 噪音掩護等廣播窗口喵催稀有、B 凌晨暴衝趕打烊、耐心條被趕鎖攤、30 秒收 6+稀有 2 / 收 7）與 pixelcore 方法。丟棄：灰盒色塊繪圖、真照片焗米貼圖、遊戲內 skill 標示（出處只寫 README）。
- **Planes:** sky（月、星）→ far 屋頂/塔剪影（haze 高）→ mid 攤後樓房（haze 中）→ play 攤位/濕走道/燈泡串/貓（haze 0，持有最暗與最亮）→ fore 底部前景剪影（2–3 色）。
- **Shapes:** 月、遠屋頂、遠塔×3、中景樓×2、入口拱門招牌、濕地、走道、水窪×3、攤位×8（身/開口/遮雨棚/招牌/櫃台/木箱，recipe 變化不重複貼）、焗米（figure）、前景剪影×2。邊緣 chip/scallop。
- **Forms:** 樓牆 relief、遮雨棚 plane pitch+ridged、地面 plane horizon、攤身 relief boards、櫃台 relief、招牌 flat、貓 quadruped body plan。
- **Materials:** 磚 courses、木 boards、濕瀝青 courses+reflect gloss、水窪 reflect 高、招牌 emis（顏色隨每日攤位 def 動態上色）、燈泡 emis、貓橘白毛。albedo 中調，光全部算出來。
- **Light:** key 月光 azimuth 115 elevation 50 冷藍 #9db8ff intensity .5；fill near .3 far .45；haze #2b3a6b。燈泡串 4 排暖 #ffb36b 真光落在走道/攤面/貓 + 拱門招牌光；招牌小 emissive。濕地反射。A 版廣播掩護窗口全場燈光變亮（噪音掩護看得見）。
- **Motion:** tick 1/60 整數 px。燈泡串共用風搖、招牌 flicker、蒸氣、貓 gait/tail/ear、收音波形、稀有星爆、前景 warp。拖動搖桿移動、喵鈕、鍵盤 WASD/空白。
- **Palette:** 每材質 ramp + mixed ramps + 貓 ramp；≤256；accent 稀有金黃。
- **Sound:** WebAudio 合成 + 真喵（meow.js），靜音也能玩（泡泡/波形/耐心條視覺等價）。
- **Anchor:** none
- **Regions to check:** 燈泡串光池（暖無環）、濕走道反射、招牌 emis、焗米 1× 橘白雙眼霧程度不同不穿衣服、攤位分層、前景剪影。
- **Out of scope:** 遊戲畫面不標 skill 名；不改首頁/sitemap；不抄 gallery 題材；logic.js 數值不動（sim.js 繼續驗）。
- **Gameplay fear:** 攤販耐心見底被趕鎖攤且錄音受損（被趕 3/2 次出局）；A 窗口外硬喵耐心大扣、等窗口又怕 30 秒不夠；B 攤位逐攤打烊關門、貪完整度 95% 稀有 vs 路線。失敗結算講清死因（被趕/打烊/時間）+ 分享戰報。
