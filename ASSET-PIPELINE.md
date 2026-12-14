# 素材管線:AI 生圖 + 腳本去背

喵。Gemini/ChatGPT 生圖,腳本切。不要手摳。

## 1. 生圖 prompt 規格(素材表)

一次生 6 個,3x2 格。關鍵字缺一不可:

**風格先讀 `assets/STYLE-BIBLE.md`（2026-12-14 起唯一標準）。舊的 cute cartoon / flat colorful prompt 已廢止——那正是狗豬電器不合風格的根源。**
生成必須上傳真焗米+合格素材作參考，prompt 用聖經模板：手作拼貼+粗糙水粉墨線、奶油/褪橘/深綠、全身鄰居、舊物電器，負面詞全帶（NOT emoji/mascot/children's book/glossy 3D/clean vector）。
交件附與焗米錨點並排的 contact sheet 親驗，沒附退回。

- 純白底:去背靠它。不要綠幕(深綠玩具會被吃)。
- 格間留白:鄰居滲入靠留白+腳本清。
- 無文字無陰影:陰影去不乾淨。
- 焗米本人:兩眼都霧、程度不同(白內障,不修好、不對稱)、不穿衣服,每張親眼驗。

## 2. 切圖去背

```bash
python3 tools/sprite_pipeline.py sheet.webp name1,name2,name3,name4,name5,name6
# --cols 3 --rows 2 --out assets/sprites --size 256
```

腳本做:`切格 -> flood-fill 只清連到邊緣的近白 -> 羽化 -> 清鄰格碎片
(碰邊的非最大連通塊) -> trim -> 置中 256x256 透明 PNG -> 驗證`

為什麼 flood-fill 不用全域白轉透明:眼睛、牙齒、塑膠袋的白是主體。
只有「連到邊」的白是背景。實測 interior white 保留 15–2429 px/張。

## 3. 驗證(缺一不可)

- 腳本輸出每張 `corners=[0,0,0,0] subject=8–92% OK`
- contact sheet 棋盤格+深底各看一次,親眼找:鄰居碎片、白邊、缺角
- 2026-12-12 實測:12 張新敵人,清掉鄰格碎片 11 塊,總量 744KB

## 4. 新敵人陣容(2026-12-12)

`assets/sprites/enemy-*.png`(256x256 透明):
cucumber 小黃瓜、hairdryer 吹風機、broom 掃帚、slipper 拖鞋、
boxtrap 紙箱陷阱、thundercloud 雷雲、laserbot 雷射機器人、tape 膠帶、
plasticbag 塑膠袋、mirror 魔鏡、alarmclock 鬧鐘、ceilingfan 吊扇。
預覽 `assets/sprites/enemies-contact.png`。

舊三樣(吸塵器/狗/水槍)用爛了。新遊戲先從這 12 挑,機制要配:
小黃瓜=驚嚇跳、吹風機=吹走、膠帶=黏住減速、雷射=引誘走位、
鬧鐘=時間壓力、魔鏡=複製/反轉、紙箱=陷阱、塑膠袋=遮視野。

## 5. 美術方向制度（2026-12-14 晚修訂）

不同遊戲不同風格：古典到後現代超抽象、普普藝術全在 `assets/STYLE-BIBLE.md` 圖鑑（18 種）。
派工第一欄先寫美術方向（流派+理由+錨點保留法），缺欄不生成。跨遊戲可完全不同，
同一款內焗米/配角/電器/背景/UI 必須同一世界；禁止無意識預設風（泛用 AI 插畫/兒童繪本/3D塑膠/emoji/cute cartoon）。
