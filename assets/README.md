# assets/ 共用庫索引

焗米遊戲公司共用前端庫。**新遊戲先看這頁，不要再複製一份分享/儲存/結算邏輯。**
使用率為 2026-12-13 稽核數字（全站 94 個 HTML，含首頁/漫畫/工具頁）。

## 載入順序（遊戲頁範本）

```html
<link rel="stylesheet" href="../../assets/mobile.css">
<link rel="stylesheet" href="../../assets/jumi-ui.css"><!-- 用 juice 才需要 -->
<script src="../../assets/jumi-core.js"></script>   <!-- 分享/UTM/結算/儲存，最先 -->
<script src="../../assets/sfx.js"></script>          <!-- 音效（juice/sprite 會自己接） -->
<script src="../../assets/jumi-juice.js"></script>   <!-- 打擊感/教學 -->
<!-- 遊戲主 script -->
<script src="../../assets/leaderboard.js"></script>  <!-- 結算排行榜 -->
<script>JumiBoard.init({game:'<id>', scoreEl:'#final-score'});</script>
<script src="../../assets/mobile.js"></script>       <!-- PWA/震動/量測/分享浮鈕 -->
<script src="../../assets/street-protocol.js"></script><!-- 大街短局（可選） -->
```

規則：相對路徑依深度（`games/<id>/` 用 `../../assets/`，根目錄頁用 `assets/`）。
不要加 `?v=` 版號 query（全站目前 0 處，SW stale-while-revalidate 會更新；
three/phaser 是 `_headers` 長快取，換版必須改檔名再改引用）。

## 索引（使用率 = 引用該檔的 HTML 頁數 / 94）

| 檔案 | 大小 | 使用率 | 全域 | 用途 |
|---|---|---|---|---|
| `jumi-core.js` | 9.9 KB | 6 | `JumiCore`（+`JumiShare` 相容） | **分享/UTM/結算/儲存統一入口**，見下 |
| `share-card.js` | 11 KB | 全站（core/mobile 自動載） | `JumiCard` | **戰書圖卡引擎**：點名句+羞辱印章+下一手，share() 預設帶圖；`card:false` 純文字 |
| `mobile.js` | 8.1 KB | 89 | `jumiBuzz` `JumiPlay` `JumiShare` | PWA 註冊、全螢幕鈕、震動、有效遊玩量測（stay30/complete）、非遊戲頁分享浮鈕 |
| `leaderboard.js` | 13.2 KB | 52 | `JumiBoard` | 全球排行榜結算元件 + 分享戰績鈕（暱稱 `jumi-nick`） |
| `jumi-juice.js` | 12.9 KB | 44 | `JumiJuice` | 粒子/跳字/shake/hitstop/flash/教學彈窗（需 `jumi-ui.css`） |
| `sfx.js` | 13.9 KB | 27 | `JumiSFX` | WebAudio 合成音效+BGM，零音檔 |
| `jumi-music.js` + `music/` | 2.2 KB + 0.9 MB | 2 | `JumiMusic` | 原創音樂庫：主題曲/3 BGM loop/5 jingle，清單見 `music/README.md` |
| `street-protocol.js` | 2.2 KB | 26 | `JumiStreet`（僅 `?street=1`） | 大街短局結算橫幅 |
| `motion.js` | 3.1 KB | 21 | `JumiMotion` | DOM 動效 pop/squash/shake/burst（需 `motion.css`） |
| `three.min.js` | 608 KB | 11 | `THREE` | Three.js（2023 版，檔內無版號字串；長快取，換版改檔名） |
| `jumi3d.js` | 19.0 KB | 9 | `Jumi3DModel`（`version:'mvp3-aitex'`） | 程序化 3D 焗米模型（需 three） |
| `jumi-3d.js` | 1.7 KB | 5 | `Jumi3D` | 3D 效能：DPR 上限 + 慢就自動降（**跟 jumi3d.js 不是同一支，別搞混**） |
| `jumi-sprite.js` | 14.4 KB | 4 | `JumiSprite` | 真焗米 sprite 變形 + 打擊感（canvas） |
| `jumi-clip.js` | 7.5 KB | 2 | `JumiClip` | 反應時刻錄影 + 分享卡（只存玩家裝置） |
| `jumi-live2d.js` | 16.2 KB | 1 | `JumiLive2D` | 首頁 Live2D 吉祥物（20 層，霧眼獨立層） |
| `phaser.min.js` | 1.56 MB | 1 | `Phaser` 4.3.0 | Phaser 引擎（長快取，換版改檔名） |
| `jumi-ai.js` | 1.2 KB | **0** | `JumiAI` | 打自家 `/api/ai`，**目前無人使用**；要用先確認 API 還活著，別直接接 |
| `mobile.css` | 2.3 KB | 94 | — | 全站手機版面（每頁都要） |
| `jumi-ui.css` | 4.8 KB | 50 | — | juice/教學/結算共用樣式 |
| `motion.css` | 3.5 KB | 25 | — | motion.js 的 keyframes |

## jumi-core.js 用法（v1.0.0）

分享、UTM、結算、儲存只准用這支。全部永不 throw、永遠 resolve，隱私模式也活。

```js
// 結算：一局結束呼叫一次（存最高分 + JumiPlay.complete 回報，mobile.js 去重）
var r = JumiCore.settle({game:'catch', score:score, bestKey:'jumi-catch-best'});
r.best; r.isNew;                       // 最高分 / 是否破紀錄
$('best-pill').textContent = '最高分：' + r.best;

// 分享：navigator.share → clipboard → textarea 三段降級，連結自動帶 UTM
JumiCore.share({text:'我得了 '+score+' 分！', medium:'result', campaign:'catch'})
  .then(function(res){ if(res==='copied') btn.textContent='複製好了！喵'; });
// 或一鍵綁按鈕：JumiCore.wireShare('#share', function(){ return {text:'...'}; });

// 儲存：不要再裸寫 localStorage（68 頁在用、52 種 key，隱私模式會 throw）
JumiCore.store.num('jumi-catch-best');          // 讀數字（NaN 安全）
JumiCore.store.getJSON(key, {});                // 讀物件
JumiCore.store.setJSON(key, obj);               // 寫物件 → bool
JumiCore.store.best(key, score);                // → {best, prev, isNew}

// UTM：進站自動 capture 存 session（與 mobile.js 同 key，/api/play 量得到）
JumiCore.utm.url('result', 'catch');            // 分享連結（canonical + utm_source=share）
JumiCore.utm.get();                             // {source, medium, campaign}
JumiCore.slug(); JumiCore.today();              // 頁面 slug / 台北日期
```

已接入：fate-can、village-chief、can-auction、meow-shout、dont-press、world-tour。
測試：`node tools/test-jumi-core.mjs`（23 項，改 core 必跑）。
相容：沒載 mobile.js 時 core 補 `window.JumiShare`；mobile.js 載入時改用 core 實作，不重複。

## 其他庫速查

```js
JumiBoard.init({game:'catch', scoreEl:'#final-score'});   // mount 預設 #end-screen
JumiJuice.hit(x, y, {text:'+300', power:2, sfx:'score'});
JumiJuice.tutorial({id:'catch', title:'接罐頭', steps:['...']});
JumiSFX.play('meow-hungry'); JumiSFX.bgm.play('march'); JumiSFX.toggleMute();
JumiMotion.pop(el); JumiMotion.burst(x, y, 14);
var cat = JumiSprite.create({pose:'stand'});              // stand|sit|dance
cat.draw(ctx, x, yFeet, height, {dt:dt, state:'idle'}); JumiSprite.impact(x, y, 1.6);
var cat3d = Jumi3DModel.createJumi(); scene.add(cat3d);   // 需先載 three.min.js
renderer.setPixelRatio(Jumi3D.pixelRatio()); Jumi3D.watch(renderer, resize);
if (window.JumiStreet) JumiStreet.report({game:'catch', scoreEl:'#final-score', mount:'#end-screen', par:3000});
JumiClip.start(canvas, {title:'...'}); JumiClip.mark('😻', 2); JumiClip.finish(el, {score:score});
JumiLive2D.poke(); JumiLive2D.dance(2000);                // 首頁專用
if (window.JumiPlay) JumiPlay.complete();                 // 或用 JumiCore.settle 一起做
```

## 稽核發現（2026-12-13）與待辦

重複碼現況（94 頁 inline 統計）：`localStorage` 68 頁、`AudioContext` 44 頁、
`requestAnimationFrame` 47 頁、`touchstart/pointerdown` 49 頁、clipboard 13 頁、
UTM 硬編連結 8 頁、`navigator.share` 自寫 3 頁。分享/儲存/結算已由 jumi-core 收斂，
其餘（音效合成、主迴圈、觸控）各遊戲差異大，不硬抽。

已修（本次）：
- `sfx.js` 頂層裸讀 localStorage：隱私模式 throw 會殺掉整個音效庫；音量 NaN 未夾。
- `mobile.js` 無重複載入防護：重複 include 會疊全螢幕鈕/listener；分享改委派 jumi-core。
- `street-protocol.js` 蓋完章後 MutationObserver + interval 永不清理；`par` 缺值星星算錯。
- `jumi-3d.js` `watch()` 無 renderer 防護。
- 5 頁（can-tower/cataract-quest/fight/kitchen/live-eat）重複 include `motion.js`（還在 `</body>` 後），已去重。

待辦（不要一次全改，路過哪款改哪款）：
- 68 頁 inline localStorage 逐步換 `JumiCore.store`（key 沿用舊名，玩家紀錄不能掉）。
- `jumi-3d.js` vs `jumi3d.js` 命名太像：下次大改版改名 `jumi-3d-perf.js` / `jumi-3d-model.js` 並全站換引用。
- `jumi-juice` / `motion` / `jumi-sprite` 三套粒子+shake 重疊：新遊戲 DOM 動效用 motion、canvas 打擊用 juice、貓本體用 sprite，不要三套全載。
- `jumi-ai.js` 使用率 0：確認 `/api/ai` 存活後接入一款，或刪檔。
- three.min.js 檔內無版號：換版時改檔名（如 `three-r1xx.min.js`）並更新 `_headers`。
