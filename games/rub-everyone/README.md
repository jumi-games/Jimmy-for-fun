# 蹭不到不准睡
8 向焗米像素角色（assets/jumi-iso8/）首用。2026-12-20 使用者批准後正式安裝 Pixel Barista 三件套並用原工具重跑：
- nb3-pixel-character-craft（https://github.com/cayden970207/nb3-pixel-character-craft，tools MIT、mannequins/starters CC0）：build_quad_mannequins.py cat_chibi 自訂 rig 產生 pose 卡，附真焗米照片與 jumi-ref-front/side、霧眼規格逐字帶入生成 S/SE/E/NE，extract_nb3_strip.py 提取（洋紅洩漏 0%），assemble_sheet.py quad_iso8 組裝並自動鏡像 NW/W/SW。N 背面 strip 為既有素材等效提取（無眼睛）。
- nb3-pixel-scene-craft（samples CC0、scripts MIT）：原 tests 4/4 PASS；遊戲 iso 場景為 Canvas2D 等效實作，未使用其生成管線產圖。
- pixel-water-and-25d-layers（samples CC0、scripts/shaders MIT）：用原 encode_walk_sdf/encode_depth_v2 做場景 walk/depth map，qa_walk_depth.py validator 全過（SDF/V2、leg-clip 0、canopy X-ray）；遊戲池塘 stepped ~7fps 活水與樹冠遮擋為 Canvas2D 等效實作，未複製 shader（Godot 用）。

## 2026-12-21 v2 重做（使用者判：人物跟水不行、沒有遊戲性）
- 人物：nb3-pixel-character-craft studio_64 starter 風格參考 + iso8 walk SE mannequin 卡生成三人類 2x4 洋紅卡（阿嬤/宅男/怕貓的，各 idle/走路/蹲下摸貓/下場幀），原 extract_nb3_strip.py --archetype studio_64 提取，洋紅殘留 0。素材 assets/rub-humans/（manifest 附授權來源）。焗米貓幀不動。
- 水：pixel-water-and-25d-layers stepped 水概念 Canvas2D 等效實作（原 shader 為 Godot 用，誠實標明）：分層像素水深帶 7fps 跳幀、移動波光、岸邊水花環、漣漪（貓下水/橋滴/近岸）、錦鯉、倒影條、荷葉浮動。
- 玩法：蹭出💛見好就收跑去入袋，貪心攜帶越多耐心掉越快；耐心歸零下場分人（阿嬤剪指甲定身/宅男噴嚏噴飛+吸塵器警戒/怕貓的尖叫引吸塵器），怕貓的衝太快或近距離喵叫會掉耐心；吸塵器走可讀虛線巡邏、喵叫引它警戒追；90 秒入袋 10💛勝，被嚇 3 次躲床底，結算羞辱文案下戰書。退化模擬見 tools/test-rub-everyone.mjs。

## 2026-12-21 v3 品質深修（使用者連判三輪後）
- 自抓重傷：貓 NE/NW 列整顆頭被格頂切掉（往東北走是無頭貓）、S 尾巴尖切平、N 列 8 幀僅 5 張不重複、人類往北/南仍側面滑、入袋規則（離人 82px）畫面上看不見、juice 掃描 0/8。
- 修幀（nb3-pixel-character-craft 原流程，每角色 1 輪）：cat_chibi NE mannequin 卡 + 現有貓幀身分參考生成 NE 走路 2x4 卡，原 extract_nb3_strip.py --archetype quad_pet_64 提取 leak 0%；NW 鏡像、N 列以 NE/NW 交替擺動組裝去重複（等效組裝，誠實標明）。三人類各一張 2x4 卡（上排背面走、下排正面走，studio_64 N mannequin 姿勢參考 + 現有列身分參考），原 extract --archetype studio_64 提取（leak 2.8–8.5%，程式去洋紅邊後殘留 0）。資產改放遊戲本地 cat.png/humans.png（人類 20 欄：側 8-11/背 12-15/正 16-19），全格 refit 留邊、S 尾巴尖程式補圓；霧眼未動、未切貓。
- 玩法/手感：入袋圈（82px 虛線圈+「跑出圈就入袋」）把隱形規則畫出來、耐心條常駐、巡邏虛線加粗、吸塵器不被樹冠遮、池塘加蘆葦/波光加密、貓 88→80px 人類 92→96px。Juice 8 層全上（anticipation 蓄力環/蹲伏、squash、hitstop 60ms 只給下場/被嚇、trauma² 震屏、粒子節流 110ms、浮字、邊緣 flash、WebAudio 合成音+震動+靜音鈕、reduced-motion 尊重），scan_juice.py 0/8→8/8。
- 難度校準（模擬 60 seeds）：時間 90→80 秒、耐心 drain 上調、貪心係數 0.6→0.75、阿嬤 charge .52→.62。退化策略（站著/亂拖/無腦喵/貪心不跑）勝場全 0、單一人類策略 0/2/0、真人型不完美 bot 27/60、首次💛中位 2.0 秒。完美 bot 仍 60/60（中位 35 秒完賽）——此門檻未過，證據與取捨見 qa-quality-rub/gate-rubric.md，不宣稱品質提升完成。
- 結算戰書：焗米大臉+羞辱死因+入袋數+輸的請罐頭+同 seed 連結。
