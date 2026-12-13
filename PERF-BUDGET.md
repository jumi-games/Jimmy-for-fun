# 效能預算報告

老闆：焗米。量測工具：`tools/deploy_check.sh`（每次 push 前自動量，超線 WARN/FAIL）。
預算數字與 `tools/ci_check.py` 的 size budgets 對齊，改一邊要改另一邊。

## 快照（2026-12-13，HEAD blob 實量）

- 追蹤檔案 **635** 個，總量 **54.99 MiB**（57,663,198 bytes；2026-12-13 contact-sheet 轉 webp 後實量）
- 首頁核心（index.html + mobile.css/js + icon + favicon + jumi-head.webp）約 **258 KiB**；
  92 張封面圖 `loading="lazy"`，不擋首屏
- 遊戲入口 `games/*/index.html` 共 63 款：中位數 **28 KiB**、平均 97 KiB、>500 KiB 有 5 款

### 最大 10 檔

| 大小 | 檔案 | 備註 |
|---|---|---|
| 1.92 MiB | `assets/promo/meow-shout.mp4` | 宣傳片 |
| 1.78 MiB | `videos/ep1/index.html` | 內嵌影片的單檔頁 |
| 1.49 MiB | `assets/phaser.min.js` | vendor，`_headers` 長快取 |
| 1.32 MiB | `games/whack/index.html` | 最大遊戲，內嵌圖 |
| 1.23 MiB | `videos/ep1/ep1-canned.mp4` | |
| 0.80 MiB | `games/feeding/index.html` | |
| 0.64 MiB | `games/dodge/index.html` | |
| 0.61 MiB | `games/music/index.html` | |
| 0.59 MiB | `assets/promo/seagull-fries.mp4` | |
| 0.58 MiB | `assets/three.min.js` | vendor |

### 依類型 / 目錄

| 類型 | 檔數 | 大小 | 占比 |
|---|---|---|---|
| .png | 256 | 30.86 MiB | 56.1% |
| .html | 95 | 8.88 MiB | 16.1% |
| .webp | 199 | 7.17 MiB | 13.0% |
| .mp4 | 4 | 4.21 MiB | 7.6% |
| .js | 24 | 2.23 MiB | 4.1% |

`assets/` 41.67 MiB（75.8%），其中 `assets/sprites/` 29.82 MiB；
`games/` 5.99 MiB；`videos/` 3.11 MiB；`stickers/` 1.87 MiB；`comics/` 1.25 MiB。

## 預算（WARN = 看一眼，FAIL = 擋 push）

| 項目 | WARN | FAIL | 目前 |
|---|---|---|---|
| 單檔 | >2 MB | >5 MB | 1 檔 WARN（meow-shout.mp4） |
| 單一 HTML | >1 MB | >2.5 MB | 2 檔 WARN（videos/ep1、whack） |
| 單張圖 | >1 MB | >3 MB | 0 檔 WARN |
| 遊戲入口 | >500 KiB 提醒 | — | 5 款（whack/feeding/dodge/music/runner） |
| repo 總量 | >80 MB | >120 MB | 57.7 MB，未超 |
| 首頁核心 | >400 KiB 提醒 | — | 約 258 KiB，未超 |

## 已知肥肉與下一步（不擋上線，排隊處理）

1. ~~contact-sheet 預覽圖 4 張共 4.41 MiB~~ **已處理（2026-12-13）**：轉 webp
   （q85，尺寸不變）後共 826,840 bytes（0.79 MiB），省 3,800,404 bytes（3.62 MiB，-82.1%）；
   repo 總量 61,463,602 → 57,663,198 bytes。引用只在 `assets/sprites/README.md`，已同步改 webp。
2. **PNG 占 56.1%**：sprites 多為去背 PNG；新素材優先 webp（現有 199 張 webp 占 13.0%），
   舊 PNG 批次轉換前先確認透明邊緣品質。
3. **5 款遊戲 >500 KiB**：多為 base64 內嵌圖。拆成 `assets/` 外部檔可吃 SW 快取、
   重玩不用重下載；whack（1.32 MiB）優先。
4. **宣傳 mp4**（`assets/promo/` 3.30 MiB）：只在 promo 頁用，維持現狀即可，
   新增影片先壓到 720p 以下再入庫。
