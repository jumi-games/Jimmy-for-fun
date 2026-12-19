# Decisions — 像素焗米：燈快滅了 v2

- **Deliverable:** game — 60 秒手機像素遊戲，單檔 HTML 上線到 games/pixel-lamp-can/；原始碼 main.js + plan.json 留 repo。
- **Budget:** 90 min（small game）；first version by ~40%，look rounds until 80%。
- **Frame:** 270×480 直式（手機 390 寬整數倍縮放）。最小要讀懂：焗米貓身長 ~34px、罐頭 14px、路燈頭 12px。相機水平跟隨，世界 3.5 框寬（945px）。
- **Opening view:** 焗米站第一盞燈下，右邊第二盞燈、招牌、平台罐頭、遠處影子貓眼睛；start 在世界左段地面。
- **Input:** 使用者給 pixelcore repo（方法+引擎，MIT）與既有 v1 遊戲（題材/恐懼機制）。權威：引擎方法管畫面構成，v1 管玩法恐懼。丟棄：v1 手刻 canvas 光影、遊戲內 skill 標示（出處只寫 repo）。
- **Planes:** sky（月、星）→ far 屋頂剪影（haze .7，detail .45）→ mid 樓房/招牌/晾衣（haze .45）→ play 巷牆/店面/平台/濕地/路燈/貓（haze 0，持有最暗與最亮）→ fore 前景剪影（10–15%，2–3 色）。
- **Shapes:** 月、遠塔群、遠屋頂線、中景樓+瓦頂、晾衣、巷牆、店面開口、雨棚、木箱堆、平台、濕石地、水窪、路燈×5（桿+頭）、招牌、焗米（figure）、影子貓（figure）。邊緣 wobble/chip，不重複貼同一形狀。
- **Forms:** 樓牆 relief、瓦頂 plane pitch+ridged tiles、雨棚 plane ridged、地面 plane horizon、木箱 relief boards、路燈桿 round cylinder、貓 quadruped body plan、招牌 flat。
- **Materials:** 磚 courses、瓦 tiles、木 boards、濕石 courses+reflect gloss、玻璃窗 emis、招牌 emis、貓橘白毛、影子貓深紫毛+發光眼。albedo 中調，光全部算出來。
- **Light:** key 月光 azimuth 115 elevation 50 冷藍 #9db8ff intensity .55；fill near .32 far .45；haze #2b3a6b。路燈×5 暖 #ffb36b 落在牆/地/貓；招牌窗小 emissive。濕地反射。接觸陰影與 cast 由 bake 算。
- **Motion:** tick 1/60 整數 px。星閃爍、天線燈 flicker、晾衣 warp 共用風、招牌 flicker、雨、蒸氣、路燈熄滅事件、貓 gait/tail/ear、前景草 warp。
- **Palette:** 每材質 ramp + mixed ramps + 貓/影/罐 ramp；≤256；accent 紫稀有。
- **Sound:** WebAudio 合成 beep，無外部音檔。
- **Anchor:** none
- **Regions to check:** 燈光池（暖無環）、巷牆磚、濕地反射、焗米 1× 橘白雙眼霧程度不同、影子貓黑裡只剩眼、遠屋頂 haze 分層。
- **Out of scope:** 遊戲畫面不標 skill 名；不抄 gallery 題材。
- **Gameplay fear:** 路燈逐盞永久熄滅；黑暗值滿被吞；黑裡罐頭 2 倍+連鎖；影子貓黑裡加速偷最黑罐、碰到搶 2 罐；花 3 罐重點死燈；最後 15 秒加速。退化：蹲燈下低分、重點有成本。
