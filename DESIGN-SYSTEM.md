# 焗米設計宣言 v3「安靜的房間，吵的攤位」（2026-12-31）

外框克制（Rams/MUJI/原研哉），攤位在格線裡吵（夜市/Poki）。**橘是唯一電壓**：
固體橘 ≤10% 視口，只給主 CTA＋貓的舞台＋遮陽棚條紋＋選中態；禁止橘牆、每卡橘 pill。
首頁是目錄不是海報：hero 壓縮、遊戲第一屏露頭（390 封面頂 ≤700px）。
奶油紙＋襯線＋橘是 AI 生成臉高風險組合，記憶點由簽名三件套同框承擔：遮陽棚、真貓大臉、貼紙描邊。
封面一個符號：無字、一主角、full-bleed、64px 可讀；禁截圖拼貼。驗收用眯眼/swap/拿掉文案/小尺寸，不用分數。
全文與參考牆：hidden_files/design-thinking-20261231/（manifesto/masters/skills/audit）。

---
# 焗米設計語言 v2「焗米攤位」（2026-12-31）

使用者判 v3 深色首頁與其他頁不一致、沒記憶點。結論：**記憶點不是深色，是簽名形狀。**
原本全站的奶油紙＋墨棕描邊＋橘硬陰影就是身份，v3 改深梅黑舞台才脫節。

## 一句話
夜市攤位，橘白貓站在後面。

## 記憶點三件套（每頁至少兩件）
1. **橘白遮陽棚條紋** `.jumi-awning`：頁面最上方一條，夜市棚布＋橘白毛色。
2. **貼紙描邊**：2px 墨棕邊＋18px 圓角＋4px 硬陰影。招牌/貼紙感，禁止玻璃擬態、禁止 1px 灰線裝高級。
3. **真貓＋襯線大標＋對話泡泡**：主角本人，不用抽象圖形代替。

## Token 單一來源
`assets/jumi-design.css` 是唯一來源，範例頁 `/design/`。
色彩/字體/間距（4pt 網格）/圓角/陰影/動畫全在那裡，頁面只准用 `--jumi-*`，
不准自創 hex（學 Material/Apple 語意角色：surface / on-surface / accent / lantern / gold / teal）。

## Light / Dark 規則（不再混亂）
- **預設 light**：奶油紙 `#fff6e9`、墨棕字、焗米橘 accent。首頁與主要頁一律 light。
- **dark 只准夜場景**（died / one-cat / arena 夜局）：`data-theme="dark"` 或 `.jumi-dark`，
  暖棕黑 `#1d130b`，橘與奶油不變、遮陽棚照放——同一攤打烊後，不是另一間店。
- 禁止紫黑/藍黑舞台底（v3 的 `#171019` 已退役）、禁止一頁一半深一半淺無理由。

## 學到的（2026-12-31 研究）
- Material 3：seed 色生成語意角色、state layer、shape scale——學 token 架構，不學它的長相。
- Apple HIG：語意色自動適應 light/dark、內容先行 chrome 退後、44pt 觸控。
- Telegram：形狀節奏（泡泡形狀/圓角/按壓 60ms 進 350ms 回彈）比顏色更能認品牌；顏色可換、節奏不變。
- Poki：封面磚是內容、無字縮圖小尺寸先讀懂、分類分區不倒整庫。
- Steam：capsule 小尺寸（120×45）先設計、一個焦點、深底上封面要有邊緣對比。
- itch：創作者頁面靠 banner＋背景＋字體認人，平台殼退後——焗米每款遊戲可以有自己場景色，但遮陽棚與描邊不退。

## 用法
```html
<link rel="stylesheet" href="../assets/jumi-design.css">
<body>
<div class="jumi-awning" aria-hidden="true"></div>
```

## 定案史（不重犯，git/KG 查證 2026-12-31）
| 日期 | 版本 | 定案 | 被判什麼 / 教訓 |
|---|---|---|---|
| 12-11 | 設計系統 v1 `401a767`＋motion `9c2f946` | 奶油底/主橘/墨字、jumi-ui.css、juice 打擊感、motion.css 曲線 | 骨架對，但 token 散在各頁自創 hex，沒人守 |
| 12-16 前後 | 首頁 v4 `7685a1b`→重設計 `317fadc` | 先玩 6 款＋全部目錄、3 證據席＋投稿席砍 hero 雜訊 | 文字牆反覆被砍（首屏 1288→155 字多批），字多就是病 |
| 12-26 | hero 海報 `8fb72f1` | full-bleed 大貓臉＋一 CTA（gemini-frontend-design） | 記憶點在真貓大臉，不在殼 |
| 12-30 | 平台化 `d9289b8` | 首屏一句話/貓城/搶貓，目錄先 24 款 | 使用者判「沒啥變」：改太弱等於沒改 |
| 12-30 | v2 Poki 圖牆 `a6115c0` | hero 壓一條、磚密排標題疊圖、infinite scroll | 結構對，縮圖廉價重複、標題疊字亂；封面是病不是排版 |
| 12-31 | v3 夜市舞台 `b5f2200` | 深梅黑底、封面發光、邊框退場（五套 design skills） | 使用者判更沒美感、跟其他頁不一致、沒記憶點。**深色≠高級，退場邊框＝退場身份** |
| 12-31 | v4 焗米攤位（本版） | 回奶油紙＋貼紙描邊＋遮陽棚簽名，dark 只准夜場景 | 身份本來就在，別再借別人的殼 |

重犯清單：①為了「高級」改深色/去邊框/玻璃擬態 ②hero 縮到認不出貓 ③標題壓封面疊字
④頁面自創 hex/圓角/陰影 ⑤checker PASS 就宣稱好看（數字≠美感，要跟參考並排看）
⑥封面截圖縮圖當美術（Poki 無字、Steam 小尺寸先行，封面系統是下一刀）。

## 按鈕層級與篩選 chip（2026-12-31 研究定案）
使用者判 filter button 的樣式/動畫/互動做得好多了，其他按鈕全 pill 同形無層級。
研究：Material 3 Expressive filter chip（未選 12dp 圓角→選中全圓角變形、選中打勾動畫、
state layer）、Telegram 單選 chip 填色一眼認＋形狀節奏、Poki 分類橫捲露頭＋sticky 列。
焗米版（`assets/jumi-design.css` 元件層＋`assets/mobile.css` 全站 :where 層，同值同步）：
- **主** `.jumi-btn2`：唯一固體橘＋墨描邊＋4px 硬陰影，一屏一顆（橘是電壓）。
- **次** `.jumi-btn2--secondary`（`--ghost` 別名）：白面＋描邊＋3px 陰影。
- **三** `.jumi-btn2--text`：無框、橘底線，給次要入口（貓城/搶貓那種）。
- **篩選 chip** `.jumi-chip`（`.chip` 別名）：未選安靜（淡描邊、透明底、800 字、無陰影）；
  hover 奶油 tint＋微浮（只限真 hover 裝置）；按下 60ms 壓扁 .94；
  選中（`aria-pressed/selected/current="true"`）填墨棕＋奶油字＋橘勾寬度展開
  ＋3px 橘硬陰影（字重不跳，800 固定）；JS 加 `.jumi-pop` 300ms overshoot 一次。
  勾推開鄰居是回饋不是 bug（Material 同理）。
- **控制列幾何（2026-12-31 使用者判 UI inconsistent）**：同一列的 input／dropdown／
  chip／button 共用 `--jumi-control-h:48px`、`--jumi-r-control:14px`、
  `--jumi-control-font:1rem`、2px 描邊。input 用 `.jumi-input`、dropdown 用
  `.jumi-select`（箭頭自刻，原生箭頭位置各瀏覽器不同）。選中 chip 不再
  14→999 圓角變形（Material 學來的變形被使用者判不一致，廢除）；
  層級只靠填色/描邊/陰影分。頁面只准管寬度排版，不准自刻 padding 湊高度、
  999 圓角、3px 邊框或另一種字級——那正是病因（首頁五層 override 各寫各的，
  input 44.8px、en input 42.8px＋3px 邊、chip 選中 999 未選 14）。
  pill 999 只留給泡泡/徽章等非控制元件。
- **chip 列** `.jumi-chiprow`：換行全露、不壓縮、不橫捲（2026-12-31 使用者判
  mobile button clipped：橫捲露頭＋mask 讓邊緣按鈕被切一半像壞掉，露頭廢除）；
  鍵盤左右/Home/End 在列內移動（首頁 toolbar 已接）。
- 套用面：首頁/en 篩選、排行榜 tab（aria-selected）、/more/ 分類（aria-current＋scrollspy）、/design/ 範例。
  遊戲內 toggle（靜音等）不套打勾——那不是篩選。

## Micro-interaction 參數（單一真相，motion.css＋jumi-design.css 同步）
來源：Telegram Android source 參數學習（GPL 只學數字不抄碼，2026-12-30 真讀）＋既有 motion.css。
- 曲線：主力 `--jumi-ease` quint `cubic-bezier(.23,1,.32,1)`；回彈 `--jumi-ease-pop` `cubic-bezier(.34,1.56,.64,1)`；抽屜 `(.32,.72,0,1)`。
- **按壓：按下 60ms 壓扁（scale .96~.98 或 translate 硬陰影），放開 350ms overshoot 彈回。**
  禁止 120ms 對稱 transition（舊 motion.css 病：按下太慢、放開沒回彈）。
- 時長紀律：180/220/260/300/320/350/380ms 擇一標明，不准隨手寫；pop 220、modal 300、page 380。

## Motion transitions（2026-12-31 使用者判 filter 過渡漸變沒設計好）
病因：chip 填色 180／勾 220／圓角 260／陰影 350 四種時長混搭＋字重瞬跳＋pop 跟
transition 打架；內容切換 display 瞬切零過渡。學 Material 3 transition patterns 修：
- **曲線 token**：`--jumi-ease-emphasized` `(.2,0,0,1)` 容器變形/共享軸；
  `--jumi-ease-enter` `(.05,.7,.1,1)` emphasized-decelerate 進場；
  `--jumi-ease-exit` `(.3,0,.8,.15)` emphasized-accelerate 退場。
  時長 token：`--jumi-dur-select` 240、`--jumi-dur-exit` 90、`--jumi-dur-enter` 210、
  `--jumi-dur-shared-axis` 300。三處同值：jumi-design.css／mobile.css／motion.css（--m-* 別名），
  JS 版 `assets/jumi-transitions.js`。
- **Container transform（chip 本體）**：填色/字色/描邊/陰影/勾全部 240ms emphasized
  同步變形，陰影從透明 0 插值（不准 none→有值瞬跳）；字重固定不跳。
- **Shared axis X（篩選內容）**：往右選＝forward，內容往左走；留下的卡 FLIP 滑到新位置
  300ms emphasized，新卡沿軸淡入 240ms enter＋22ms stagger（上限 132ms）。
- **Fade through（精選區進出）**：exit 90ms 加速淡出→換手→enter 210ms 減速淡入，總 300ms。
  卡片/排行榜 tab 進場 240ms enter（shared-axis 家族，非 fade-through）。
- 排行榜換榜：標題/說明/榜單 shared-axis 進場＋名次列 stagger。
- 搜尋打字不動畫（即時回饋優先）；reduced-motion 全部瞬間換手。
- 禁：各屬性各跑各的時長、display 瞬切當過渡、兩個 smooth scroll 同時搶。
- 數值過渡（分數/進度）預設 200ms、首幀不動畫（AnimatedFloat 概念）。
- forming 文字（語音/生成）：逐字 60% scale pop、22ms stagger、draft 50% alpha→確認 settle 300ms。
- toast 用統一 bulletin（底部浮出 320ms quint），不准各頁 alert/小字。
- 封面 thumb blur→full crossfade 350ms；破圖要有 fallback 磚。
- 只動 transform/opacity；禁 transition:all、禁動 width/height/top/left；永遠不 scale(0)。
- `prefers-reduced-motion`：關 shake/粒子/回彈，內容直接可見。

## Lottie 動畫規範（tlottie 路線，2026-12-30 研究裁決）
- **不 runtime 上首頁**：tlottie.wasm 624KB（gzip 220KB）＋每幀 CPU 光柵，傷害陌生人首屏；
  且 Lottie 只支援 Shape/Null/Precomp/Solid，真貓照片/眼睛進不去，向量貓有塑膠前科。
- **離線烘焙**：Lottie JSON 當可版控動畫源（每支 <10KB，512²/30fps），
  用 tlottie native CLI 或自家渲染烘 animated WebP/sprite，runtime 零成本。
  實測結算罐頭 JSON 4,691B → WebP 256px q70 62,576B。
- 用途分工：結算（罐頭 squash&stretch＋星星 pop）、loading（遮陽棚條紋跑馬/蛋晃）、
  badge/reaction（overshoot pop 320ms）、挑戰卡裝飾。主體永遠真貓圖，Lottie 只做裝飾層。
- 動畫 token：時長對齊 micro-interaction（pop 220~320ms、結算 ≤2s 一次播完不循環吵人）、
  顏色只用 `--jumi-*` 對應色、reduced-motion 停首幀、可見才播（IntersectionObserver）手機限 30fps。
- 數量 >~10 支且多頁共用才考慮單頁 lazy-load wasm；Telegram 貼圖/.tgs 未來用 tlottie 本體。
- 上游執行需放行（克隆內容曾觸發執行風險檢查，未 build 本體，誠實標示）。

---

# 焗米遊戲公司視覺規範 v1（2026-12-12，色彩/打擊感細節仍有效）

封面跟實際畫面差太多是騙人。從今天起：**實際畫面往封面質感靠，封面不准比遊戲好看一個世代。**

## 色彩
| 用途 | 值 | 說明 |
|---|---|---|
| 主橘（焗米毛） | `#f39c3c` | 品牌色，按鈕/強調 |
| 深橘 | `#e07b1f` | 按鈕陰影、hover |
| 奶油底 | `#fff6e9` | 淺色場景底 |
| 墨色字 | `#3a2a1a` | 淺底文字，不用純黑 |
| 罐頭金 | `#ffc93c` | 分數、獎勵、星星 |
| 霧眼（白內障） | 待真貓拍板，不給色票 | 兩眼都霧、程度不同；禁以單一淡色充霧，舊霧藍標誌色已廢（legacy/banned） |
| 深綠（玩具） | `#1f7a4d` | 成功、正確 |
| 警戒紅 | `#e5484d` | 危險、翻車、扣分 |
| 夜場景 | `#1b2340 → #2c3a6e` | 夜/潛行/擂台漸層 |

## 字體
- 中文：`"PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif`
- 數字/分數：同字體 `font-weight:900`，`font-variant-numeric:tabular-nums`，跳字不抖寬。
- 標題 28–40px/900；HUD 15–18px/700；內文 15px 起，手機不小於 14px。

## 形狀與陰影
- 圓角：卡片 18px；控制列（input/dropdown/chip/button）一律 `--jumi-r-control` 14px、同高 `--jumi-control-h` 48px；999 pill 只給泡泡/徽章。
- 陰影：`0 4px 0 <深色>` 硬陰影（街機感）+ `0 10px 24px rgba(58,42,26,.18)` 柔影。按鈕按下位移 3px、硬陰影縮到 1px。
- 邊框：2px 墨色或主橘，不用 1px 灰線裝高級。

## 動畫曲線
- 彈跳（得分/出現）：`cubic-bezier(.34,1.56,.64,1)` 240ms
- 一般進出：`cubic-bezier(.22,1,.36,1)` 180ms
- 打擊：hitstop 40–90ms 凍結 → screen shake 4–10px/180ms → 數字跳字上飄 700ms。
- 尊重 `prefers-reduced-motion`：關 shake/粒子，保留跳字。

## 場景
每款遊戲至少一層設計過的背景：漸層 + 光暈/暗角 + 地面線，禁止純色白底。
共用 class：`jumi-scene--arena|night|kitchen|live|fog|cream`（assets/jumi-ui.css）。

## 打擊感三件套（assets/jumi-juice.js）
1. `JumiJuice.hit(x,y,{text,power})` = 粒子爆 + 跳字 + shake + 音效，一次到位。
2. `JumiJuice.pop(text,x,y,color)` 數字跳字；`burst(x,y)` 粒子；`confetti()` 結算慶祝。
3. `JumiJuice.sfx(name)` 走共用 sfx.js，沒載入也不報錯。

## 品質檢查表（每款必備，缺一不算完成）
- [ ] 開始畫面：標題 + 一句玩法 + 開始鈕（觸控 ≥44px）
- [ ] 教學：`JumiJuice.tutorial({id,title,steps})` 首次自動跳、右上「？」隨時重看
- [ ] 結算：分數 + 一句焗米評語 + 重玩鈕
- [ ] 排行榜：leaderboard.js 接好（key 在 validate.js 白名單）
- [ ] 音效：操作/得分/失敗/結算四種都有，靜音可切
- [ ] 手機 390px：無橫向溢出、按鈕 ≥44px、字 ≥14px
- [ ] 截圖驗收：桌面 1280 + 手機 390 親眼看過
- [ ] 真名 grep 0、零廣告、素材去背、白內障霧眼不修好

## 用法
```html
<link rel="stylesheet" href="../../assets/jumi-ui.css">
<script src="../../assets/sfx.js"></script>
<script src="../../assets/jumi-juice.js"></script>
<script>JumiJuice.tutorial({id:'fight',title:'焗米拳擊場',steps:['輕拳快、重拳痛','格擋減傷 85%','怒氣滿放大招']});</script>
```
