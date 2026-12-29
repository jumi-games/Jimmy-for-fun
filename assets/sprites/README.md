# Sprites 素材包

程式 sprite（Pillow，256×256 透明 PNG）：can, can-gold, fish, fish-dried, catgrass, mouse, box, yarn-green, paw, heart, coin, bowl, lemon, tomato, carrot, hook, star。

AI P0 sprite（2026-12-12，256×256 透明 PNG，去背白邊檢查過，貓圖兩眼都霧程度不同(見文末眼睛規格)、沒衣服、沒文字）：
dust-monster（同名升級）, dust-boss, fly, wand-tower, dog-fighter, watergun（同名升級）, sofa, vacuum（同名升級）,
jumi-hungry, jumi-angry, jumi-tilt,
customer-rabbit, customer-dog, customer-pig, customer-penguin,
dish-soup, dish-fish, dish-salad。
背景（1280×800 WebP）：bg-ring（擂台）, bg-foggy-room（霧中房間）。
預覽：contact-sheet.webp。
用法：`<img src="/assets/sprites/can.webp">` 或 canvas drawImage。

敵人陣容 (2026-12-12, Pillow 256透明): enemy-hairdryer/broom/laser/box/lemon/washer/toaster/slipper/fly/alarm — 各有機制,見 jobs ENEMIES.md。
新敵人12(2026-12-12,AI素材表+flood-fill去背,見 /ASSET-PIPELINE.md):
enemy-cucumber, enemy-hairdryer, enemy-broom, enemy-slipper, enemy-boxtrap, enemy-thundercloud,
enemy-laserbot, enemy-tape, enemy-plasticbag, enemy-mirror, enemy-alarmclock, enemy-ceilingfan。
預覽 enemies-contact.webp。

## 2026-12-13 全類別素材庫 v2 (44)
jumi2-* 12姿勢表情(真焗米參考,霧眼保留) / bg2-* 4場景 / enemy2-* 6敵人 / food2-*+prop2-* 8食物道具 / furn2-* 6家具 / ui2-* 8 UI。PNG去背512, bg webp800。

2026-12-13 修邊: 鄰格殘片移除/白毛alpha回填/去白邊 (tools/clean_sprites.py)。Live2D分層原畫v1: assets/live2d/ 20層+manifest (tools/make_live2d_layers.py)。

## 2026-12-13 全類別素材庫 v3 第二批 (44)
jumi3-* 12新姿勢(run/stretch/loaf/sploot/knead/groom/sneeze/catch/crouch/wet/roll/boss,真焗米參考,霧眼保留,沒衣服) /
enemy3-* 6敵人(cockroach/drone/crow/spider/monkey/jellyfish) / furn3-* 6家具(scratcher/litter/fountain/hammock/tunnel/cushion) /
food3-* 6食物(shrimp/salmon/egg/milk/sausage/watermelon)+prop3-* 2道具(feather/bell) /
bg3-* 4場景(rooftop/harbor/mrt/park) / ui3-* 8 UI canvas(pause/sound/mute/home/gear/lock/check/timer)。
PNG去背長邊512(flood-fill+去白邊+鄰格碎片移除,四角透明驗證),bg webp 800。預覽 contact-sheet-v3.webp。

### v3 已接入 (2026-12-13, 16/44)
首頁 jumi3-boss / 夜市收音戰 food3-sausage+food3-watermelon+ui3-timer /
吃播 food3-salmon+food3-shrimp+food3-egg / 午睡 jumi3-loaf+furn3-cushion+furn3-hammock /
抓魚 enemy3-jellyfish+food3-shrimp / 抓老鼠 jumi3-crouch+enemy3-cockroach+enemy3-spider /
守罐頭塔 enemy3-crow+enemy3-drone。其餘 28 張仍庫存未接入。

### v3 第二波接入 (2026-12-13, 累計 26/44)
runner bg3-park+jumi3-run / catch prop3-feather+jumi3-catch / catlitter furn3-litter+furn3-scratcher /
kitchen food3-milk / courier bg3-mrt / uganda-corn enemy3-monkey / beauty jumi3-groom。
其餘 18 張庫存: jumi3-stretch/sploot/knead/sneeze/wet/roll、furn3-fountain/tunnel、prop3-bell、
bg3-rooftop/harbor、ui3-pause/sound/mute/home/gear/lock/check。

## Batch4 2026-12-13
jumi4 warped poses12 (original photo+AI, cloudy cataract kept), enemy4 8, prop4 12, bg4 4, jumi-motion reach/roll 8+8 frames + animated webp/gif from original videos. Wired dont-press/meow-shout/cat-stack.

## Batch5 2026-12-13 (32)
jumi5 warped6 (spiral/noodle/balloon/accordion/tornado/puddle, original photo ref, cloudy cataract kept, no clothes) /
enemy5 6 (ricecooker/kettle/printer/fridge/microwave/scooter) / food5 3 (stinkytofu/oyster/wheelcake) /
furn5-castle / prop5-megaphone / ui5-pawcoin / bg5 3 (bathroom/balcony/fishmarket) /
tex-marble/bamboo/pawprint (mirror-tiled seamless 512, Three.js via Jumi3DModel.texture) /
jumi-motion-tumble 8 frames + animated webp/gif (original video, rembg, blanket removed).
Wired 9 games: night-market/kitchen/courier/nap/cat-stack/meow-shout/beauty/seagull-fries/dance3d(pawprint floor).
Preview contact-sheet-v5.webp (checker+dark, eyeballed).

## 眼睛規格修正 2026-12-13 (體驗官看真照片指正)
不是一清一霧。兩眼都霧、程度不同: 霧眼整片深藍灰霧(中央更霧、瞳孔幾乎不見);
另一眼深色為主, 內下側(靠鼻側下方)一小塊灰霧。之後生成 prompt 一律照此, 禁淺藍玻璃球+全清澈深眼。
第一批已修13張(首頁head-keyed+旗艦stand/sit/dance/belly/jump/boss/loaf/meow/jelly/shock), 工具 tools/fix_eyes.py。
第二批已修32張(2026-12-13晚,QA待修清單全清: jumi2/3/4/5+angry/hungry/tilt, jumi5棉花眼改深藍灰, shock再壓暗, 壓暗加大); 豁免: 閉眼/背對10張、jumi4-zoomie動態模糊、jumi4-dizzy螺旋眼(霧眼已修)。hungry/tilt霧眼在viewer左(疑鏡像)就地修。待後批: 貼圖16/漫畫28/封面92重截。

## Batch6 2026-12-14 (43)
jumi6 13姿勢(rubcheek蹭臉/pawcheeks/headbutt/highfive/peekbox/pufftail/curlsleep/pointboss指人老闆/rainshake甩水/chaseline追虛線/splash/sunbathe/bigtilt大歪頭,真焗米參考,兩眼都霧程度不同,沒衣服) /
enemy6 3(hairball毛球怪/lintroller黏毛滾輪/doorbell門鈴) / food6 3(pudding布丁/mochi麻糬/dumpling小籠包) /
furn6 4(catwheel/bookshelf/desk/officechair) / prop6 2(umbrella/deliverybox) /
bg6 4(office辦公室/rainyalley雨巷/vet獸醫/beach海灘黎明,webp800) /
tex-concrete/rooftile/sand/carpet(mirror-tiled seamless 512,Three.js Jumi3DModel.texture) /
jumi-motion-swat 8幀+animated webp/gif(原始影片揮爪抓綠玩具段,rembg去背,櫃子移除)。
切圖:連通元件分割(非格線),四角透明驗證,預覽 contact-sheet-v6.webp(棋盤+深底親眼看過)。
Wired 4款:jumi-interview(bg6-office舞台+jumi6-pointboss結算)/jumi-weather(jumi6-rainshake結算)/draw-feed-jumi(jumi6-chaseline開場)/racing(tex-sand沙地圈)。
其餘庫存待接入。

## 風格修復批 2026-12-14（配角/動物/電器統一）
依 assets/STYLE-BIBLE.md（手作拼貼+粗糙水粉、奶油/褪橘/深綠、全身鄰居、舊物電器）重做 17 件並接入原路徑：
customer-dog/pig/pig2(新,便利商店圓圓)/rabbit/penguin、dog-fighter、enemy2-blackdog、seagull、seagull-king、
enemy3-monkey、enemy3-crow、vacuum、enemy5-fridge/ricecooker/microwave/kettle/printer。
刪除重複爛版 enemy4-blackdog。生成前必讀 STYLE-BIBLE，交件附並排 contact sheet。

## Batch7 2026-12-15 浮世繪冬日批 (32)
美術方向：浮世繪（靛藍/朱紅/米紙/粗墨線/washi紙紋），同一世界全類別。
jumi7 6姿勢(wave-ride騎浪/snowball抱雪球/kotatsu鑽被爐/shrine-bell搖鈴/mochi-pound搗麻糬/kite追風箏,真焗米參考,沒衣服) /
enemy7 3(snowman/kettle-ghost/icicle) / food7 3(oden/mikan/amazake) / furn7-kotatsu /
prop7 3(daruma/lantern/sled) / ui7 2(wave-badge/snowflake-paw) / bg7 2(wave-shore浪岸/snow-shrine雪神社,webp800) /
tex-seigaiha/asanoha/ichimatsu/sakura(512無縫,2x2拼貼親驗接縫不可見,Three.js Jumi3DModel.texture) /
jumi-motion-peek 8幀+animated webp/gif(原始影片23.5-27.5s櫃頂探頭沉降,rembg去背,真貓霧眼原樣未塗改)。
霧眼誠實註記：jumi7 wave/kotatsu/kite 兩眼灰霧達標；snowball/shrine-bell/mochi-pound 深色眼小霧塊不明顯
(非清澈非淺藍)，老闆裁決接受不重生整表。PNG轉webp 5.07MB→785KB。預覽 contact-sheet-v7.webp。
Wired 6款：cocoa(bg7-snow-shrine+jumi7-kotatsu開場)/fishing(jumi7-wave-ride)/nap(輸局jumi-motion-peek)/
arena-sumo(tex-ichimatsu土俵)/run3d(tex-seigaiha兩側地面)/dance3d(tex-sakura舞台地板,換下pawprint)。
分工：員工A姿勢6/員工B配角敵人食物家具道具UI 12/員工C貼圖4+接入稽核/老闆bg2+motion+整合驗收。

## Batch8 2026-12-16 紅紙剪紙冬至批 (34)
美術方向：中國紅紙剪紙（朱紅/米紙/靛藍，粗剪邊平塗），冬至湯圓季，同一世界全類別。
jumi8 6姿勢(tangyuan-roll搓湯圓/bowl-head頭頂湯圓碗/window-squeeze鑽圓窗/snow-dance追雪花張牙舞爪/wreath-sleep蜷睡/meow-demand舉爪討飯，真焗米參考，沒衣服) /
enemy8 3(snowman/ladle湯勺怪/coldwind寒風雲) / food8 3(tangyuan/duckpot薑母鴨鍋/tangerine烤橘子) /
furn8 2(stove暖爐/window窗花圓窗) / prop8 2(lantern/scissors剪刀紅紙) / ui8 2(heart/star) /
bg8 2(winter-alley冬夜巷/tangyuan-stall湯圓攤，webp800) /
tex-papercut-red/cream、tex-tangyuan、tex-snowflake-cut(512無縫，wrap-around繪製，2x2拼貼親驗無接縫，Three.js Jumi3DModel.texture) /
jumi-motion-stare 8幀+animated webp/gif(原始影片A 25.5-31s坐著盯鏡頭，rembg去背，櫃子殘片裁除，真貓霧眼原樣未塗改)。
霧眼註記：首版姿勢表把cloudy畫成雲朵圖案蓋臉已退回重生；定版一隻霧藍灰、一隻深色小霧塊達標，
姿勢風格比道具表略卡通（紅描邊同世界）。切圖18/18四角透明OK，PNG 3.21MB→WebP 0.51MB。預覽 contact-sheet-v8.webp。
Wired 6款：cocoa(bg8-winter-alley+jumi8-bowl-head開場)/nap(輸局jumi-motion-stare)/kitchen(food8-tangyuan冬至特餐)/
foggy-gifts(tex-snowflake-cut舞台底紋)/dance3d(tex-papercut-red地板)/arena-sumo(tex-papercut-cream土俵)。
分工：員工A姿勢表(首版退回)/員工B配角道具表12/員工C貼圖4+影片盤點+接入稽核/老闆bg2+重生姿勢+切圖+motion+接入驗收。
影片盤點：原始影片只有2支不重複(media_library與files為同檔副本)，無蹭人/吃東西段落；待抽 pin(A19.5-24s)/lounge(B8-11s)。

## 洗衣批 2026-12-29 (6)
程式 sprite（Pillow 4x 超取樣，256×256 透明 PNG，四角 alpha=0 驗證過），家風達達拼貼：奶油/褪橘/深綠、粗墨描邊、抖線撕邊、紙紋顆粒。
laundry-sock（條紋襪，濕滴水）/ laundry-shirt（褪橘 T 恤，濕下襬）/ laundry-towel（深綠厚毛巾，流蘇+濕斑）/
laundry-bubble（泡泡串/泡沫團）/ laundry-net（夜市撈金魚紙網，半透明紙面+濕破洞）/ laundry-detergent（洗衣精瓶，泡泡波浪標籤無字）。
接入 spin-scoop-cat《脫水撈衣貓》（洗衣機脫水×夜市撈金魚）。預覽 contact sheet 存 goal hidden_files/token-burn/2026-12-29-am/laundry-sprites-contact.png（棋盤+深底親眼驗過）。
