# 焗米一鍵上架（Chrome / Edge / Firefox Extension）

在任何 AI 對話頁（Gemini、ChatGPT、Claude、Grok…）讓 AI 生成 HTML 遊戲後，
點一下 extension 圖示，自動抓出程式碼區塊裡的遊戲，預覽、勾版權、
一鍵上架到[焗米玩家工廠](https://jumi-games.pages.dev/factory/)待審。

步驟：生成遊戲 → 點圖示 → 勾版權 → 上架。**4 步**，不用複製貼上、不用跳頁。

## 安裝（開發者模式載入，免費）

### Chrome / Edge / Brave
1. 下載或 clone 這個 repo，記住 `extensions/jumi-publish/` 的路徑。
2. 開 `chrome://extensions`（Edge 是 `edge://extensions`）。
3. 右上角開「開發人員模式」。
4. 「載入未封裝項目」→ 選 `extensions/jumi-publish/` 資料夾。
5. 把圖示釘到工具列，去 AI 對話頁生成遊戲後點它。

### Firefox
1. 開 `about:debugging#/runtime/this-firefox`。
2. 「載入暫時附加元件」→ 選 `extensions/jumi-publish/manifest.json`。
   （暫時載入重開瀏覽器會消失；正式版等 AMO 上架。）

## 權限（最小化）
- `activeTab`：只有你點圖示那一刻，才讀當前分頁抓遊戲碼。不常駐、不讀其他分頁。
- `scripting`：把抓碼函數注入當前頁。
- `storage`：暱稱與作者鑰匙只存在你自己的瀏覽器，不外傳（鑰匙只在投稿時送給焗米站綁作者頁）。
- `host_permissions`：只連 `https://jumi-games.pages.dev` 一個站。

## 上架流程
投稿進人工審核佇列（pending），不是立刻公開。popup 會回投稿編號與
**認領碼（只顯示一次，弄丟找不回）**，用它查審核狀態、認領作者頁。
限制（伺服器強制）：HTML ≤ 200KB、要自給自足（外部資源＋網路請求會被拒）、
每 IP 每日 3 件。

## 商店上架狀態（誠實）
- Chrome Web Store：開發者帳號一次性 **US$5**，免費底線未付，先不上。
- Microsoft Edge Add-ons：**免費**（Partner Center 註冊），同一個 zip 可投，待投。
- Firefox AMO：**免費**（Mozilla 帳號），需簽名，manifest 已備 gecko id，待投。
- 在那之前用上面的開發者模式載入，功能完全一樣。
