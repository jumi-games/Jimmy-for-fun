# 商店投稿包 — 焗米一鍵上架 Jumi Publish 0.1.0

查證日：2026-12-16。兩家都免費，無真名/付費/手機門檻（公司帳號才要，選個人帳號避開）。

## 帳號需求（官方查證）

### Microsoft Edge Add-ons（免費）
- 官方：無註冊費；需 Partner Center 開發者帳號，Primary Owner 必須是 Microsoft 帳號（MSA）。
- **可用 GitHub 帳號登入 Partner Center，系統自動建立 MSA** → 用 jumi-games GitHub 即可。
- 註冊表單：國家/地區（選 Taiwan，註冊後唯讀）、帳號類型（選 **Individual**，註冊後不可改；Company 要公司核准人電話與文件驗證數天至數週，不選）、
  Publisher display name（≤50 字，用 `Jumi Games 焗米遊戲`）、聯絡資訊、接受開發者協議。
- 認證（certification）最長 7 個工作天。
- 來源：https://learn.microsoft.com/vi-vn/microsoft-edge/extensions/publish/create-dev-account

### Firefox AMO（免費）
- 官方：無註冊費；需 Mozilla 帳號（email 註冊＋驗證信），AMO 開發者資料設 display name；不用拋棄式 email。
- 用 catjimmy.games@gmail.com 註冊 Mozilla 帳號即可（需收驗證信）。
- 2025-11-03 起新 extension 必須宣告資料蒐集：manifest 已加
  `data_collection_permissions.required = [websiteContent, personallyIdentifyingInfo, authenticationInfo]`，
  `strict_min_version` 升到 140.0（內建同意介面門檻）。
- 簽名/上架最長約 24 小時，人工審核可能更久；程式未壓縮混淆，免附原始碼包。
- 來源：https://www.extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/

## 投稿檔案（`python3 store/package.py` 產生於 store/dist/）
- `jumi-publish-edge-0.1.0.zip` — manifest 已移除 browser_specific_settings
- `jumi-publish-firefox-0.1.0.zip` — 含 gecko id＋資料蒐集宣告
- `logo-300.png` — Edge 商店 logo 300×300
- `screenshot-1280x800.png` — 商店截圖（真 popup 截圖合成）

## 商店文案

### 名稱
焗米一鍵上架 Jumi Publish

### 簡短說明（Edge ≤ 250 字 / AMO summary ≤ 250 字）
在 AI 對話頁點一下，抓出 AI 生成的 HTML 遊戲，一鍵上架焗米玩家工廠。Grab the HTML game from any AI chat and publish it to the Jumi player factory in one click.

### 詳細說明（zh-Hant，Edge 250–10000 字）
讓 AI 幫你做了一款 HTML 遊戲，卻不知道怎麼分享給別人玩？

焗米一鍵上架幫你把最後一哩路縮到一次點擊：

1. 在任何 AI 對話頁（Gemini、ChatGPT、Claude、Grok…）讓 AI 生成單檔 HTML 遊戲。
2. 點 extension 圖示，它自動找出頁面裡的遊戲程式碼並預覽。
3. 填遊戲名與作者暱稱、勾選版權聲明，按「上架」。
4. 遊戲進入焗米玩家工廠的人工審核佇列，你拿到一組認領碼，可查審核狀態、認領作者頁。

權限最小化：只有你點圖示的那一刻才讀當前分頁；不常駐、不讀其他分頁、無追蹤無廣告。
暱稱與選填的作者鑰匙只存在你自己的瀏覽器，投稿時才送到焗米站（jumi-games.pages.dev）。
投稿限制（伺服器強制）：HTML ≤ 200KB、自給自足（外部資源與網路請求會被拒）、每 IP 每日 3 件。

焗米是一隻橘白貓，兩眼都霧、程度不同，這是焗米遊戲公司的開放投稿工具。免費、開源（MIT）。

### Description (English)
Your AI assistant just generated an HTML game — now share it with the world in one click.

1. Generate a single-file HTML game on any AI chat page (Gemini, ChatGPT, Claude, Grok…).
2. Click the extension icon; it finds the game code on the page and previews it.
3. Add a title and author nickname, confirm you own the rights, hit Publish.
4. Your game enters the Jumi player factory review queue; you get a claim code to check status and claim your author page.

Minimal permissions: the current tab is read only when you click the icon. No background access, no tracking, no ads. Your nickname and optional author key stay in your browser and are sent only to jumi-games.pages.dev when you publish. Free and open source (MIT).

### 分類 / 標籤
- Edge category: Developer tools（次選 Games）
- AMO categories: Games & Entertainment / Developer Tools
- Tags: game, publish, ai, html, jumi

### 隱私 / 權限說明（兩家審核表單共用）
- Single purpose: Publish the HTML game generated on the current AI chat page to the Jumi player factory.
- activeTab: Read the current tab only after the user clicks the icon, to find the generated HTML game code. No background page access.
- scripting: Inject the code-extraction function into the active tab after the user's click.
- storage: Remember author nickname and optional author key locally in the browser.
- host_permissions https://jumi-games.pages.dev/*: Submit the game and check review status on the Jumi site only.
- Data collected (only when user clicks Publish): game HTML (website content), author nickname (personally identifying info), optional author key (authentication info). Sent only to jumi-games.pages.dev. No analytics, no tracking, no remote code.
- Privacy policy: https://jumi-games.pages.dev/privacy/
- Support / homepage: https://jumi-games.pages.dev/developers/

### 審核員備註（Notes for certification / reviewers）
No account needed to test: open any page containing an HTML code block (e.g. ask an AI chat to generate a small HTML game, or use the sample at https://jumi-games.pages.dev/submit/), click the extension icon, tick the rights checkbox, publish. Submission enters a human review queue and returns a claim code; nothing is published publicly without review. Source is unminified in the package; repo: https://github.com/jumi-games/Jimmy-for-fun/tree/main/extensions/jumi-publish

## 投稿步驟（需瀏覽器登入，待執行）
1. Edge：partner.microsoft.com 用 GitHub（jumi-games）登入 → 註冊 Edge program（Individual、Taiwan、display name `Jumi Games 焗米遊戲`）→ Create new extension → 上傳 edge zip → Availability/Properties/Privacy/Store listings 填上文案＋logo＋截圖 → Publish。
2. AMO：addons.mozilla.org 用 catjimmy.games@gmail.com 註冊 Mozilla 帳號（收驗證信）→ 設 display name → Developer Hub Submit a New Add-on → Listed → 上傳 firefox zip → 填文案/分類/授權 MIT/截圖 → Submit。
3. 任一步跳真名證件、付費、手機驗證 → 停下回報，不填。
