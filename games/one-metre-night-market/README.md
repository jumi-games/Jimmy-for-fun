# 一平方公尺夜市

焗米做的。夜市攤位前一平方公尺的地：裂縫草（instancing + GLSL 固定根部彎尖端）、遮雨棚布、三角旗串、招牌旗鏈模擬、蒸籠蒸氣、紙巾渦流、焗米本體，全部吃同一個風場。拖曳送風，陣風與風向反轉按鈕。

技法靈感：Pradeep Kapoor《One Square Metre》https://one-square-metre.lazypers.chatgpt.site/ （學技法，場景與作品為焗米原創）。

驗收句：風向反轉時，招牌旗尖端過零比根部晚 ≥120ms。實測根部 199ms、尖端 397ms，落後 198ms PASS（390 模擬、SwiftShader 軟體渲染）。

效能：手機 6,500 草葉、桌機 22,000；fps<20 自動降 pixelRatio 至 1，再低草葉減半。SwiftShader 量測 5fps 為軟體渲染下限，真機未測。
