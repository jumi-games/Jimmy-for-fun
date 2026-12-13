# 素材管線:AI 生圖 + 腳本去背

喵。Gemini/ChatGPT 生圖,腳本切。不要手摳。

## 1. 生圖 prompt 規格(素材表)

一次生 6 個,3x2 格。關鍵字缺一不可:

```
Game sprite sheet, exactly 6 separate cute cartoon characters in a clean
3 columns x 2 rows grid on pure solid white background, wide empty white
gaps between them, no text, no labels, no shadows, flat colorful mobile
game art, thick outlines, each character centered in its cell and fully
visible: 1) ..., 2) ..., ... No cats, no people, no clothes.
```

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
