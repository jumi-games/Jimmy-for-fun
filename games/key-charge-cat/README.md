# 鑰匙也在充電
牙刷充電座 × 機車鑰匙（2026-12-28 晚亂建 seed=2026122820）。
選慢穩/正常/瘋座，指針掃描點停：綠區充電、金心大充連鎖、黃區一半、紅區鑰匙震飛進馬桶扣電。7 次機會充滿 3 把鑰匙。
偷經典 push-your-luck 停針動詞；sim.mjs 退化模擬：閒置 0%／亂停 0.1%／只慢 85.9%／只瘋 69.8%／懂選座分數最高。
創新入庫 needle-dock-charge。

## 2026-12-29 修復（稽核 11/15：無浴室場景、馬桶 emoji、指針掃描安靜無 BGM）
機制不變（同 seed bot 停針分數 740 與修復前一致）。美術改真浴室場景：磁磚牆地、拱形銅框鏡、壁燈單一暖光源、大理石檯面洗手台、牙刷充電座上鑰匙特寫（LED 環顯示當前鑰匙電量）、瓷器馬桶（紅區鑰匙真的飛過去落水濺起），emoji 道具全移除。
聲音：BGM `assets/music/bgm-cheerful-loop`（JumiMusic，結算換 victory/fail jingle）；充電嗡聲隨指針接近綠區升頻升音量（座別定基頻）；停針咔聲；金心/綠/黃/紅 sting，紅區下墜+落水；右上靜音鈕同步 BGM/SFX/嗡聲。
外部素材（CC0，Poly Haven，免標示、仍留 credit）：牆磚 Long White Tiles（Jenelle van Heerden / Sergej Majboroda）→ `bath-wall-cc0.webp`；地磚 Interior Tiles（Charlotte Baglioni）→ `bath-floor-cc0.webp`。既有素材：`assets/textures/tex-marble.webp` 檯面、真貓去背、sfx/meow/juice/share-card。
出廠證據：`ship-brief.json` + `shot-390.webp`（390×844 實玩截圖）。
