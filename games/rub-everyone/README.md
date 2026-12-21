# 蹭不到不准睡
8 向焗米像素角色（assets/jumi-iso8/）首用。2026-12-20 使用者批准後正式安裝 Pixel Barista 三件套並用原工具重跑：
- nb3-pixel-character-craft（https://github.com/cayden970207/nb3-pixel-character-craft，tools MIT、mannequins/starters CC0）：build_quad_mannequins.py cat_chibi 自訂 rig 產生 pose 卡，附真焗米照片與 jumi-ref-front/side、霧眼規格逐字帶入生成 S/SE/E/NE，extract_nb3_strip.py 提取（洋紅洩漏 0%），assemble_sheet.py quad_iso8 組裝並自動鏡像 NW/W/SW。N 背面 strip 為既有素材等效提取（無眼睛）。
- nb3-pixel-scene-craft（samples CC0、scripts MIT）：原 tests 4/4 PASS；遊戲 iso 場景為 Canvas2D 等效實作，未使用其生成管線產圖。
- pixel-water-and-25d-layers（samples CC0、scripts/shaders MIT）：用原 encode_walk_sdf/encode_depth_v2 做場景 walk/depth map，qa_walk_depth.py validator 全過（SDF/V2、leg-clip 0、canopy X-ray）；遊戲池塘 stepped ~7fps 活水與樹冠遮擋為 Canvas2D 等效實作，未複製 shader（Godot 用）。

## 2026-12-21 v2 重做（使用者判：人物跟水不行、沒有遊戲性）
- 人物：nb3-pixel-character-craft studio_64 starter 風格參考 + iso8 walk SE mannequin 卡生成三人類 2x4 洋紅卡（阿嬤/宅男/怕貓的，各 idle/走路/蹲下摸貓/下場幀），原 extract_nb3_strip.py --archetype studio_64 提取，洋紅殘留 0。素材 assets/rub-humans/（manifest 附授權來源）。焗米貓幀不動。
- 水：pixel-water-and-25d-layers stepped 水概念 Canvas2D 等效實作（原 shader 為 Godot 用，誠實標明）：分層像素水深帶 7fps 跳幀、移動波光、岸邊水花環、漣漪（貓下水/橋滴/近岸）、錦鯉、倒影條、荷葉浮動。
- 玩法：蹭出💛見好就收跑去入袋，貪心攜帶越多耐心掉越快；耐心歸零下場分人（阿嬤剪指甲定身/宅男噴嚏噴飛+吸塵器警戒/怕貓的尖叫引吸塵器），怕貓的衝太快或近距離喵叫會掉耐心；吸塵器走可讀虛線巡邏、喵叫引它警戒追；90 秒入袋 10💛勝，被嚇 3 次躲床底，結算羞辱文案下戰書。退化模擬見 tools/test-rub-everyone.mjs。
