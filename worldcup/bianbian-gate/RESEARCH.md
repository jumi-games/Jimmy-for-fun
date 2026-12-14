# 素材安檢門 RESEARCH — 美術部 World Cup 研究驗收組

- 部長：變變（美術部）
- 研究驗收：色色（蝴蝶）＋眼眼（蜻蜓）
- 日期：2026-12-14
- 對象：`index.html`（384 行，執行組貼貼＋線線交付；本組驗收時已存在）
- 結論先講：**內建 10 張測試圖 10/10 判決符合預期，核心邏輯成立。** 但有 3 個實測假陽性／盲區要修或明文豁免（合法綠道具、合法白邊主體、原圖尺寸被縮圖吃掉），見 §4。沒修之前，安檢門適合當「攔截＋人工複核」工具，不適合當無人值守的最終判決。

---

## 1. 外部 AI CLI 實測（真的跑了，不是查文件）

工具位置：`~/workspace/tools/npm-global/bin/`（`copilot`、`opencode` 兩個 symlink 都在）。

給兩家的 prompt 相同（英文，要它 review canvas `getImageData` 像素安檢邏輯：透明比例、綠幕殘留、白邊光暈、尺寸/檔案大小、主色盤，並列 premultiplied alpha、半透明邊、JPEG 無 alpha、巨圖記憶體、sRGB、抽樣 stride 漏細線、合法綠道具假陽性等邊界案例，簡潔條列、不改檔）。

### 1.1 Copilot CLI — 成功（exit 0，約 47 秒）

指令：`copilot -p "<prompt>"`（在 /tmp 執行）。

實際輸出重點（原文節錄，逐字）：

> No checker implementation was present in the workspace, so these are concrete failure modes to verify—not confirmed defects:
>
> - **Alpha / transparency:** `getImageData()` returns unpremultiplied RGBA, but low-alpha colors can lose precision during canvas round-trips. Don't trust RGB when alpha is zero; define whether "transparent" means alpha exactly 0 or below a threshold. Counting transparent padding as success can hide a sprite whose subject still has a background.
> - **Semi-transparent edges / halos:** A strict white-pixel check misses off-white or low-alpha fringes; a broad RGB threshold can flag legitimate highlights. Define edge pixels using neighboring alpha values and inspect their colors after compositing against relevant backgrounds.
> - **JPEG and other formats:** JPEG has no alpha, so its transparency ratio is always zero; route it to a separate policy or reject it explicitly. JPEG compression can also create near-green/white edge pixels. Consider animated formats and frame handling too.
> - **Green detection:** A fixed RGB threshold can flag legitimate green props, foliage, or lighting, while missing color-shifted/compressed chroma remnants. Ignore fully transparent pixels, handle low-alpha pixels deliberately, and make thresholds/context asset-aware.
> - **Sampling:** A fixed stride can skip a one-pixel line, isolated speck, or thin border—especially if artifacts align between sampled coordinates. Full scans are safer; if sampling is necessary, supplement it with edge/region checks.
> - **Dimensions and memory:** File-size limits don't bound decoded memory: a small compressed image can expand to `width × height × 4` bytes, with additional canvas/readback copies. Enforce pixel-count and dimension limits before readback, account for decode allocation, and handle canvas limits or `getImageData()` errors.
> - **Color space and palette:** `getImageData()` is typically sRGB unless configured otherwise; wide-gamut inputs or differing color profiles can shift threshold results. Palette counts can also be skewed by transparent RGB, antialiased edge shades, or background pixels—exclude/weight by alpha and compare colors in a deliberate, consistent space.

尾巴狀態行：`Changes +0 -0`、`AI Credits 0.43 (26s)`、exit 0。注意它先在工作目錄搜了關鍵字沒找到實作，所以這是「通用失效模式清單」，不是對本頁程式碼的逐行 review——本組在 §4 把每條拿去對照實作與實測，不直接照單全收。

### 1.2 OpenCode CLI — 失敗（timeout，無輸出）

指令：`opencode run "<同一 prompt>"`。

實際結果：**120 秒 timeout 被殺，exit 124，stdout/stderr 零輸出**（連進度字都沒有）。事後診斷：`opencode models` 在約 19 秒內正常回傳 11 個免費模型清單（`opencode/big-pickle`、`deepseek-v4.1-flash-free` 等），exit 0——所以 CLI 本體與模型清單是通的，卡的是 `run` 的實際推理回應（免費額度慢／排隊，與公司既有紀錄「OpenCode 免費、餘額 $0、慢」一致）。本組沒有無限等下去，也沒有假裝它回了話：**OpenCode 本輪貢獻 = 0 條意見，失敗如實記錄。** 之後要用它，建議指定模型＋拉長 timeout 到 5 分鐘以上，或只拿它跑非即時批次。

### 1.3 兩家對照

| | Copilot | OpenCode |
|---|---|---|
| `--help` | 正常（約 2 秒） | 正常（約 7 秒） |
| 實際 review | ✅ exit 0，7 條邊界案例 | ❌ 120 秒 timeout，exit 124，零輸出 |
| 成本 | 0.43 AI Credits | 免費模型，但慢到不可用（本輪） |
| 定位建議 | 即時第二意見可用 | 批次／非即時，或先指定模型再試 |

---

## 2. 與順順手機門禁的差別（不要搞混，兩道門驗的不是同一件事）

對照對象：`../shunshun-mobilegate/index.html`（585 行，UX 部，滑滑海豹查溢出＋鈕鈕瓢蟲數按鈕）。

| 面向 | 變變素材安檢門（本專案） | 順順手機門禁 |
|---|---|---|
| 部／部長 | 美術部／變變 | UX 部／順順 |
| 驗什麼 | **素材檔案本身的像素**：透明底、邊緣殘色（綠溢/白邊/洋紅/fringe）、Alpha 實心度、邊框殘留、主體佔幅、尺寸、格式、色彩豐富度、眼睛霧色啟發式 | **網頁在手機上的佈局與操作**：水平溢出、觸控目標 ≥44px、首屏有無可操作元素、內文字體、輸入框 ≥16px 防 iOS 縮放、固定橫條遮擋、頁面長度、viewport meta、文字量 |
| 輸入 | 一張圖片檔（PNG/WebP，拖放或點選），canvas 逐像素分析 | 一個網頁（貼 HTML 或同源路徑），靜態掃描＋iframe 實測佈局 |
| 量測方法 | `getImageData` 全掃描（無 stride 抽樣）＋霧色連通元件分析 | DOM/CSS 量測（`getBoundingClientRect` 等）＋原始碼 regex 掃描 |
| 判決 | 合格喵／不合格・飯呢重做，0–100 分，逐項 pass/warn/fail/na | 紅黃綠燈報告，逐項 red/yel/grn |
| 攔的是誰 | 美術出圖進遊戲之前（去背沒去乾淨、眼睛畫錯、留白爆） | 工程上線之前（按鈕太小、溢出、首屏沒東西可按） |
| 明文不驗 | 不驗佈局、不驗手機手感、不驗好不好玩 | 頁面自己寫明「不驗素材像素，那是變變安檢門」 |
| 共同點 | 純前端單檔、零後端、零上傳、數字先行、門檻寫死在程式裡、都有內建自我測試 | 同左 |

一句話：**變變驗「圖能不能用」，順順驗「頁能不能玩」。** 一款遊戲上線前兩道門都要過，順序是先安檢門（素材）再手機門禁（組裝後的頁面）；任何一道都不能代替另一道，也不能代替真人試玩。

---

## 3. index.html 邏輯驗證（實跑，不是讀過就算）

方法：把 `/*CORE-START*/ … /*CORE-END*/` 純像素核心抽出，用 Node 直接跑內建 `makeTests()` 10 張程序生成測試圖，再加跑 7 個本組自製邊界探針。

### 3.1 內建 10 張：10/10 符合預期

| 測試圖 | 預期 | 實得 | 分數 | 關鍵數字 |
|---|---|---|---|---|
| 好貓 | pass | pass | 100 | 透明 73.7%、壞邊 0%、霧色簇 2 團（2014/764px） |
| 白底未去背 | fail | fail | 25 | 透明 0%，攔：透明底/邊框殘留/邊緣殘色 |
| 綠幕未去背 | fail | fail | 25 | 綠幕色佔全圖 73.7% |
| 尺寸太小 96px | fail | fail | 75 | 只攔尺寸一項，乾淨 |
| 好道具（魚，prop 模式） | pass | pass | 100 | 透明 76.5%，眼睛項正確 na |
| 白邊光暈貓 | fail | fail | 75 | 壞邊 75.8%，只攔邊緣殘色 |
| 清澈黑眼 | fail | fail | 75 | 霧色簇 0 團，只攔眼睛霧色 |
| 一霧一黑 | fail | fail | 75 | 霧色簇 1 團，只攔眼睛霧色 |
| 主體太小留白爆 | fail | fail | 75 | 透明 97%，只攔主體佔幅 |
| 半透明幽靈 | fail | fail | 25 | 半透明佔主體 100%，攔 Alpha/邊緣/眼睛三項 |

好貓霧色簇 2014/764px、大小比約 2.64，落在合格帶 1.15–4.5 內，且兩眼都霧、程度不同——跟角色規格一致，沒有把眼睛「修好」也沒有對稱化。

### 3.2 本組邊界探針（7 個，抓到真問題）

| 探針 | 結果 | 判讀 |
|---|---|---|
| 合法綠色道具（512² 純綠圓，prop） | **fail 50 分**，攔邊緣殘色＋色彩豐富度 | ⚠️ 假陽性：綠佔全圖 >20% 直接 fail，不分是不是合法綠玩具/葉子。Copilot 警告成真 |
| 合法白色主體（512² 純白圓，prop） | **fail 50 分**，攔邊緣殘色＋色彩豐富度 | ⚠️ 假陽性：近純白邊緣一律算白邊光暈，白毛/白道具必中 |
| 1024×256 長條（模擬縮圖後） | fail，尺寸 warn | 長寬比 4 觸發 warn，但說明文字寫「短邊 ≥512 夠用」與 warn 原因對不上（見 §4-4） |
| JPEG 好貓 | fail 75，只攔格式 | ✅ 正確：JPEG 無 alpha 明文拒收，不誤判像素 |
| GIF 好貓 | **pass 92**，格式只 warn | ⚠️ 盲區：動畫格式只驗第一幀、格式未知仍放行（Copilot 提的 animated frame 問題） |
| 1×1 | fail 0 | ✅ 不 crash，判決合理 |
| 全透明 512² | fail 25，攔邊緣/佔幅/色彩 | ✅ 空圖不會被透明比例騙過（Copilot 的 padding 警告，本實作靠佔幅＋邊緣=0 擋住） |

（探針的「色彩豐富度 fail」是因為探針用單色圓，量化色彩 <3 種；真實素材較少觸發，但扁平色塊風格素材要留意。）

---

## 4. 對照 Copilot 清單的逐條裁決

1. **Alpha 門檻定義** — ✅ 已處理：透明 `a<16`、半透明 `16≤a<240`、實心 `a≥240`，明文寫死；透明 RGB 不計入主體（bbox/colors 都要求 `a≥16`，綠幕統計要求 `a≥240`）。
2. **透明 padding 騙過** — ✅ 已處理：主體佔幅 <12% fail、邊緣像素=0 fail，全透明探針實測 fail。
3. **白邊光暈 vs 合法高光** — ⚠️ 部分：邊緣定義正確（與透明相鄰的主體像素，四鄰域檢查索引無誤），且 UI 提供黑/白/棋盤格底切換人工複核；但近純白（R,G,B>235）一律算壞邊，合法白毛/白道具假陽性實測成立。建議：白邊改 warn 或加「白色主體豁免」開關，至少 prop 模式放寬。
4. **JPEG／動畫格式** — ⚠️ 部分：JPEG 明文 fail ✅；但 GIF/未知格式只 warn 且 verdict 仍 pass，動畫只驗首幀。建議：未知格式改 fail，或明文寫「動畫素材不在本門範圍」。
5. **合法綠道具假陽性** — ❌ 未處理：`greenPct>20` 無條件 fail，prop 模式也不豁免。深綠玩具是焗米的招牌道具，這條遲早誤攔自己人。建議：綠幕判定改看「綠色是否貼邊框/包圍主體」而非全圖占比，或 prop 模式綠色改 warn。
6. **抽樣 stride 漏細線** — ⚠️ 變形版存在：全掃描無 stride ✅，但上傳圖先縮到長邊 ≤1024 才分析，等於先降採樣——1px 細邊、細光暈在縮圖時會被平均掉。建議：報告明文「分析尺寸 1024」已有（meta 有寫原圖尺寸），但判決說明要加一句細邊可能被縮圖吃掉、大圖請另行放大檢查。
7. **巨圖記憶體／尺寸上限** — ⚠️ 部分：縮圖到 1024 保護了分析記憶體 ✅；但尺寸檢查用的是**縮圖後**的 w/h，所以「長邊 >4096 warn」在上傳路徑永遠觸發不了（原圖 8192² 縮成 1024² 後看起來尺寸完美），檔案大小也只顯示不攔。建議：尺寸/檔案大小改用 `meta.origW/origH/sizeBytes` 判。
8. **色彩空間／色盤** — ◐ 可接受：量化色彩（每通道 >>4）只當「是不是壞圖」的粗篩，透明像素已排除；廣色域圖進 canvas 轉 sRGB 的色偏對現有門檻影響小，暫不處理，但眼睛霧色啟發式對色偏最敏感，維持「啟發式＋人眼複核」定位正確。
9. **長寬比 warn 說明對不上**（本組自抓，Copilot 沒提）：`aspect>4` 觸發 warn 時，detail 文字仍可能落到「短邊 ≥512px，夠用」，使用者看不懂為什麼被警告。改 detail 分支即可，小修。

### 驗收結論

- 核心判決邏輯：**通過**（10/10＋空圖/小圖/JPEG 探針行為正確）。
- 上線定位：**攔截＋人工複核**，不是自動放行。§4 的 3、5、7 建議執行組下一輪修；修之前，綠道具、白主體被攔是已知假陽性，人工看過放行並記錄，不要為了過門把素材改錯顏色。
- 本組只研究驗收，**未改 index.html、未 push**。
