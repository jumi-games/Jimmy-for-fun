# Decisions — 冰箱門關好！（pixel 翻修）

- **Deliverable:** game — 30 秒手機像素遊戲，沿用舊版玩法核心；原始碼 main.js + brief.json + plan.json 留 repo，bundle.js 上線。
- **Budget:** 90 min（small game）；first version by ~40%，look rounds until 80%。
- **Frame:** 270×560 直式（手機 390 寬滿版縮放）。最小要讀懂：焗米身長 ~56px、罐頭 14px、冰箱門把 8px、門縫光 2px。單屏廚房、無捲動。
- **Opening view:** 半夜廚房全景：左邊大冰箱（門關著、門縫透一點冷光）、右邊流理台與窗外月亮、右下焗米窩在毯子上；HUD 室溫/倒數/罐頭在最上。
- **Input:** 舊版 games/fridge-door/index.html（玩法權威：30 秒守室溫 29→11°C、門先抖預警再開、點任何地方砰關門、罐頭滾出撿不撿的誘惑、結算+分享）+ 使用者新 brief（半夜廚房、冰箱門開光溢出是核心光源、冷光照地、平面分層、焗米 quadruped 橘白雙眼霧程度不同不穿衣服）。丟棄：舊版 CSS 漸層冰箱與照片焗米、emoji 食物。
- **Planes:** sky 夜牆 → far 窗/月/吊櫃（haze）→ mid 窗簾/磁磚牆/流理台 → play 冰箱/地毯/木地板/焗米（持有最暗與最亮）→ fore 門框剪影（左右+上，約 13%，2–3 色）。
- **Shapes:** 夜牆、窗玻璃、月、窗簾×2、掛鐘、吊櫃、磁磚牆、檯面、櫃體、冰箱框、冰箱內部、地毯、地板、前景門框×3、焗米（figure）。門是動態 quad（開合透視縮窄），不在 plan 裡。
- **Forms:** 櫃體/冰箱框 relief、地板 plane pitch 58 + courses 木紋、地毯 plane+weave、窗簾 relief scallop、貓 quadruped body plan、冰箱內部 flat（發光面）。
- **Materials:** 磁磚 courses、木地板 courses+reflect gloss（冷光照地有反光）、冰箱門金屬面板+磁鐵、內部食物 emis 小塊、貓橘白毛。albedo 中調，光全部算出來。
- **Light:** key 弱月光冷藍 #8fb8ff intensity .28（窗方向）；fill near .38 far .45；haze #1c2748。核心光源＝冰箱內冷光 #bfeaff point light：門關只剩門縫微光（intensity .12、radius 小），預警抖動時閃爍增強，門開全開（intensity 1.6、radius 230）冷光溢出照地板/地毯/焗米/流理台。另有窗邊微弱月光 point。接觸陰影由 bake 算。plan-check 的 far value span 警告來自月亮 emissive accent，故意保留；slab 15.9% 由自訂 ground painter 畫木紋面，不是剖面。
- **Motion:** tick 1/60 整數 px。門開合（openness 0→1 彈簧）、預警抖門、冷氣霧粒子（門開時）、焗米呼吸/尾巴/冷到發抖、罐頭滾出+彈跳、窗外星閃。
- **Palette:** 每材質 ramp + 冷光 mixed ramps（貓毛/門板/地板被冷光照的色）+ 貓/罐 ramp；≤256；accent 橘（罐頭標籤、磁鐵）稀有。
- **Sound:** WebAudio 合成（吱聲預警、砰門、合成喵、冷風噪聲），沿用舊版，無外部音檔。
- **Anchor:** none（words + 舊遊戲 brief）
- **Regions to check:** 冰箱冷光池（開門無環帶）、地板冷光反光、焗米 1× 橘白雙眼霧程度不同、門關時只剩門縫光、窗月 haze 分層、HUD 可讀。
- **Out of scope:** 遊戲畫面不標 skill 名（出處寫 README）；不改首頁/sitemap（parent 整合）；不 commit/push。
- **Gameplay fear:** 冷空氣是真的：門開著室溫就掉，掉到 11°C 凍成冰棒（死因講清楚：門累計開了幾秒）；罐頭滾出來撿要花時間、門還開著——貪罐頭還是先關門。預警抖門給反應窗，越後面抖越短、掉溫越快。
