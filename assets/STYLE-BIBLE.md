# 焗米世界素材風格聖經（單一真相，2026-12-14 起生效）

> 起因：首席人類體驗官 2026-12-14 批「很多素材像是狗 豬 電器 動物 都很不符合焗米的風格」。
> 問題不是焗米本人，是配角/敵人/動物/電器/道具每批各畫各的：emoji 大頭、泛用吉祥物、亮面生氣臉電器。
> 本檔是生成與驗收的唯一標準。每日素材排程、任何員工生成素材前必讀本檔；交件沒附並排 contact sheet = 未交件。

## 一句話定義

**焗米世界的每個角色與物件，都是從同一間舊公寓、同一條巷口跑出來的鄰居與舊物：手作拼貼 + 粗糙水粉/墨線，奶油/褪橘/深綠，歪斜不完美，表情誇張但不賣萌。**

## 硬規則（違反任一條 = 退回，不入庫）

1. **媒材**：手作拼貼質感 + 粗糙 gouache/水彩 + 墨線。看得到筆觸、紙紋、撕邊、膠帶/補丁痕跡。
2. **線條**：手繪抖線、粗細不均、輪廓歪斜。禁止乾淨向量線、等寬描邊、完美對稱。
3. **色票**（主色只能從這裡出，輔色壓低飽和）：
   - 奶油 `#F3E5C8` / 舊紙 `#E8D9B8`
   - 焗米橘（褪）`#E08A3C`、深橘 `#B85C28`
   - 深綠玩具綠 `#1F5C46` / 苔綠 `#4A7A5C`
   - 墨色 `#2E2620`、灰藍霧 `#7A8A94`（只給霧眼與冷霧）
   - 粉只准低飽和髒粉（豬皮、鼻子），禁糖果粉/螢光色/高飽和藍紫。
4. **全身鄰居，不是大頭**：動物一律全身（或 3/4 身）有姿態、有個性動作；禁止只有一顆頭、禁止 emoji 臉、禁止流口水賣萌、禁止腮紅圓點。
5. **電器是舊物，不是吉祥物**：有鏽、刮痕、貼紙（無可讀文字）、膠帶修補、積灰、水垢；表情藏在旋鈕/門縫/燈號裡，禁止亮面新品、禁止手腳、禁止通用生氣眉毛臉。
6. **表情誇張但有身分**：餓、吵、累、得意、驚慌、討好——每隻鄰居一個可講出口的個性；禁止全員同一張生氣臉/同一張可愛臉。
7. **不完美**：一耳折、一耳歪、毛斑駁、翅膀羽毛亂、物件歪一邊。完美 = 素材網站 = 退回。
8. **焗米專屬不可借**：兩眼都霧程度不同、橘白花色、粉鼻長鬍鬚、不穿衣服，只屬於焗米；配角不准霧眼、不准橘白虎斑冒充。
9. **去背**：透明 PNG，長邊 512，四角透明，無鄰格碎片、無綠邊/白邊；生成用純綠 `#00FF00` 背景切圖時，深綠玩具色必須保留（只去亮綠）。

## 禁止清單（負面詞，生成 prompt 必帶）

```
NOT emoji, NOT cute mascot head, NOT children's picture book, NOT glossy 3D plastic,
NOT clean vector, NOT generic AI sticker illustration, NOT shiny new product render,
no drooling, no blush dots, no clothes, no accessories, no crown (except seagull king),
no arms/legs on appliances, no angry mascot eyebrows, no readable text
```

## 生成流程（缺一不可）

1. **上傳參考**：真焗米照片/合格焗米素材（如 `assets/sprites/jumi6-rubcheek.png`）+ 本批合格範例（2026-12-14 修復批：customer-dog/pig、vacuum、enemy5-fridge）。
2. **Prompt 模板**（把主體換掉，其餘不准刪）：

```
Create a 2x2 sprite sheet on a perfectly solid bright green #00FF00 background,
four separate full-body subjects with wide green gaps, no text, no shadows, no frames.
[逐格描述：誰、姿態、個性表情、斑駁/舊物細節]
STYLE, matching the reference cat's world: hand-made paper collage plus rough
gouache and ink, visible brush texture, torn imperfect edges, wobbly hand-drawn
outlines, muted cream / faded orange / deep green palette, exaggerated funny
expressions, crooked proportions, neighbors and worn objects from an old Taiwan
apartment alley. [貼上禁止清單負面詞]
```

3. **切圖**：象限切 → 亮綠去背+despill → 只留最大連通塊（鄰格碎片清掉，蒸氣等大塊可留）→ 長邊 512 透明 PNG。
4. **並排驗收**：新素材與焗米錨點（jumi6-rubcheek）+ 上批合格素材拼同一張 contact sheet，親眼看：像不像同一條巷子出來的？不像就重生，不准「先入庫再說」。
5. **接入**：新素材必須接入實際遊戲或替換正式路徑；只新增沒人用的圖 = 未交件。重複世代（enemy/enemy2/enemy4 同主題）留最好、刪爛版，不准三代並存。

## 合格 / 不合格範例（2026-12-14 實例）

| 判定 | 範例 | 理由 |
|---|---|---|
| ✅ 合格 | customer-dog（新） | 全身巷狗、毛斑駁、一耳翻、拼貼水粉 |
| ✅ 合格 | vacuum（新） | 舊筒式吸塵器、深綠+奶油、補丁刮痕、表情在旋鈕 |
| ✅ 合格 | enemy5-fridge（新） | 舊冰箱鏽斑貼紙冷霧，累臉藏在門上 |
| ❌ 不合格 | customer-dog（舊） | emoji 大頭、流口水、腮紅、乾淨向量 |
| ❌ 不合格 | enemy2-blackdog（舊） | 寫實龐克黑狗、釘 collar，與世界無關 |
| ❌ 不合格 | enemy5-microwave（舊） | 亮面吉祥物、手腳、生氣眉毛 |
| ❌ 不合格 | enemy-toaster / enemy-washer（舊） | 平面 emoji 家電，待修佇列 |
| ❌ 不合格 | enemy3-jellyfish / spider / cockroach（舊） | 泛用吉祥物敵人，待修佇列 |

## 待修佇列（2026-12-14 盤點後，依引用量排序）

- P1 已引用未修：enemy3-jellyfish（fishing）、enemy3-spider+cockroach（mouse-hunt）、mouse（4 款）、enemy2-vacuum+enemy2-seagull+enemy2-hairdryer（meow-shout/open-world）、enemy-cucumber（stretch-cat）、enemy5-scooter（courier）、village-chief 的 enemy-lemon/slipper/fly/hairdryer/alarmclock/box
- P2 未引用庫存：enemy-toaster、enemy-washer、enemy2-washer、enemy4-* 全批、enemy6-*、enemy-boxtrap/broom/ceilingfan/laserbot/mirror/plasticbag/tape/thundercloud
- 原則：未引用且不合風格的庫存，修不如刪；要留就照本檔重生並接入。

## 門禁

- 每日素材排程生成前讀本檔；交件附 before/after 或並排 contact sheet 路徑，沒附退回。
- 變變（美術）驗收：色票、線條、全身、舊物感四項逐件打勾；老闆抽查 contact sheet。
- 新遊戲引用素材前先查本檔待修佇列：佇列內的舊圖不准再被新遊戲引用。
