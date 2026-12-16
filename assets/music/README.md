# 焗米音樂素材庫（2026-12-16 補齊）

## 來源與授權（誠實標示）

本批 9 首**不是 Gemini/Lyria 生成**，是本機原創程序合成（`tools/music_gen.py`，旋律原創、
未引用既有曲目），成本 NT$0，焗米遊戲公司可自由使用於遊戲/影片/推廣，無第三方授權疑慮。
曲中「喵感滑音」與「呼嚕底」為合成音色，**不是真貓錄音**，不冒充。

Gemini/Lyria 查證（2026-12-16，官方說明 support.google.com/gemini/answer/16901237）：
Gemini Apps 內建 Lyria 可生成音樂並下載 MP3、每首有 AI 浮水印、有生成額度上限（超限等刷新或升級）；
官方頁**未明寫免費版商用授權**，授權狀態標「不明」——要用 Lyria 版主題曲前先確認條款，
且生成需已登入帳號瀏覽器操作（待辦，見下）。

## 曲目清單

| 檔案 | 長度 | 情緒/用途 | 已接遊戲 |
|---|---|---|---|
| theme-jumi-night-market.mp3 | 43.6s | 主題曲：夜市五聲音階＋合成喵呼應，吵餓貓 | 待接首頁/MV |
| bgm-cheerful-loop.mp3 | 15.0s loop | 輕快 | 畫線餵焗米 |
| bgm-tense-loop.mp3 | 13.7s loop | 緊張追逐 | 待接（競速/防守類） |
| bgm-purr-healing-loop.mp3 | 26.7s loop | 療癒＋合成呼嚕底 | 霧眼送禮 |
| jingle-opening.mp3 | 2.2s | 開場 | 霧眼送禮、畫線餵焗米 |
| jingle-victory.mp3 | 3.8s | 勝利 | 霧眼送禮 |
| jingle-fail.mp3 | 4.3s | 失敗 | 待接 |
| jingle-can-open.mp3 | 1.1s | 罐頭開啟＋合成喵 | 待接 |
| jingle-levelup.mp3 | 2.1s | 升級 | 待接 |

全部 MP3 64kbps，總量約 0.9MB。播放器：`assets/jumi-music.js`
（`JumiMusic.play/jingle/mountButton`，靜音狀態存 localStorage）。

## 缺口（原盤點）

補齊前：站上只有真喵/呼嚕短音效與 sfx.js 程序 BGM（march/jazz/edm/lofi 四風格、27 頁引用），
無主題曲、無可下載 BGM 檔、無 jingle 包。本批補上；sfx.js 程序 BGM 保留並存。

## 待辦

- Gemini Lyria 版主題曲：需瀏覽器登入生成（額度守恆，先 1 首），授權確認後與本批並列標來源。
- theme 接首頁或 MV；tense/fail/can-open/levelup 逐步接進對應遊戲（路過哪款接哪款）。
