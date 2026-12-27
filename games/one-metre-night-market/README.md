# 一平方公尺夜市

焗米做的。夜市攤位前一平方公尺的地，方形地面塊居中、周圍柔焦夜市散景與大量留白：高密度 instanced 草葉（桌機 65,000 / 手機 28,000，tapered blades、逐葉顏色、根部 AO、風波沿風向傳播）、有土層厚度的地面塊（柏油裂縫頂面 + 土層側面）、遮雨棚大布（grid 布料模擬、縫邊、背光透光、波浪陰影）、招牌旗鏈模擬、燈籠、蒸籠蒸氣、紙屑、焗米本體，全部吃同一個風場。暖色主光 + 冷色環境、ACES tone mapping、方向陰影。拖曳送風（慣性衰減），陣風與風向反轉小按鈕。UI 極簡：左上小標題、一行提示、底部小膠囊。

技法靈感：Pradeep Kapoor《One Square Metre》https://one-square-metre.lazypers.chatgpt.site/ （學技法，場景與作品為焗米原創）。

驗收句：風向反轉時，招牌旗尖端過零比根部晚 ≥120ms。實測（`__oneMetre.measureFlagLag()`，以出貨物理確定性步進量測，不受 fps 影響）：根部 233ms、尖端 650ms，落後 417ms PASS；穩態尖端伸展 0.27m（旗長 0.312m）。

效能：fps<24 持續時 adaptive 降級（pixelRatio → 草葉 65% → 42%）。本機 SwiftShader 軟體渲染量測 1fps 為軟體下限（28k/65k 草葉頂點處理），真機 GPU 未測，不宣稱真機 fps。
