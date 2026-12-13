# 焗米遊戲公司視覺規範 v1（2026-12-12）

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
- 圓角：卡片 18px、按鈕 14px、chip 999px。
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
