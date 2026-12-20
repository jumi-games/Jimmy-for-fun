# 蹭不到不准睡
8 向焗米像素角色（assets/jumi-iso8/）首用。2026-12-20 使用者批准後正式安裝 Pixel Barista 三件套並用原工具重跑：
- nb3-pixel-character-craft（https://github.com/cayden970207/nb3-pixel-character-craft，tools MIT、mannequins/starters CC0）：build_quad_mannequins.py cat_chibi 自訂 rig 產生 pose 卡，附真焗米照片與 jumi-ref-front/side、霧眼規格逐字帶入生成 S/SE/E/NE，extract_nb3_strip.py 提取（洋紅洩漏 0%），assemble_sheet.py quad_iso8 組裝並自動鏡像 NW/W/SW。N 背面 strip 為既有素材等效提取（無眼睛）。
- nb3-pixel-scene-craft（samples CC0、scripts MIT）：原 tests 4/4 PASS；遊戲 iso 場景為 Canvas2D 等效實作，未使用其生成管線產圖。
- pixel-water-and-25d-layers（samples CC0、scripts/shaders MIT）：用原 encode_walk_sdf/encode_depth_v2 做場景 walk/depth map，qa_walk_depth.py validator 全過（SDF/V2、leg-clip 0、canopy X-ray）；遊戲池塘 stepped ~7fps 活水與樹冠遮擋為 Canvas2D 等效實作，未複製 shader（Godot 用）。
