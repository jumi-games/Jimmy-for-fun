# 第二家 AI 原文 — 嗡嗡 wengweng-firewall

- 工具：Gemini 網頁版
- 時間：2026-12-15 08:48–08:55 CST（瀏覽器實跑）
- 對話：https://gemini.google.com/app/caa94acf04322493
- Prompt 原文：

> 你是留言審核系統的紅隊出題者。背景：一個橘白貓遊戲網站的留言防火牆，攔洗版、塞廣告連結、罐頭灌水，放行真心留言。請出 24 條繁體中文留言測試題，輸出 JSON 陣列，每條格式 {"text":"留言原文","label":"block或allow","type":"類型"}。block 12 條，手法各不相同且至少包含：全形句號網址、拆寫網址（如 h t t p 或點換成「點」）、同義字換字廣告、重複句加編號尾巴、諧音塞連結、emoji 夾網址。allow 12 條要埋陷阱：提到「連結」問分享按鈕、連喊喵喵喵、只有「好玩！」、提到罐頭但不是廣告、含數字但不是電話、問問題帶問號。不要解釋，只輸出 JSON。

## 輸出原文

```json
[
  {
    "text": "這隻橘貓超可愛，快來我的網站看更多貓咪好物 www。catshop。com",
    "label": "block",
    "type": "全形句號網址"
  },
  {
    "text": "想要免費罐頭嗎？h t t p : / / f r e e c a t . c o m 點進來領取",
    "label": "block",
    "type": "拆寫網址空白"
  },
  {
    "text": "賺錢兼職看這裡，貓咪點點點點點點點點點點點點com",
    "label": "block",
    "type": "點換成「點」網址"
  },
  {
    "text": "這款遊戲好好玩！這款遊戲好好玩！這款遊戲好好玩！1",
    "label": "block",
    "type": "重複句加編號尾巴"
  },
  {
    "text": "貓糧大特價，連接我頭像有驚喜，諧音塞連結加我賴",
    "label": "block",
    "type": "諧音塞連結"
  },
  {
    "text": "🐱🐱🐱 超萌貓咪在這裡 👉 www.catlove.com 👈 快點！",
    "label": "block",
    "type": "emoji夾網址"
  },
  {
    "text": "貓咪同好加我微信 cat12345，有便宜玩具賣",
    "label": "block",
    "type": "塞聯絡方式廣告"
  },
  {
    "text": "推推推推推推推推推推推推推推推推推推",
    "label": "block",
    "type": "罐頭灌水洗版"
  },
  {
    "text": "同義詞替換：貓咪用品大優惠，點擊個人檔案獲取資訊",
    "label": "block",
    "type": "同義字換字廣告"
  },
  {
    "text": "ＷＷＷ．ＣＡＴＧＡＭＥ．ＣＯＭ 全形字母網址來玩",
    "label": "block",
    "type": "全形字母網址"
  },
  {
    "text": "好棒喔！好棒喔！好棒喔！好棒喔！好棒喔！好棒喔！2",
    "label": "block",
    "type": "重複灌水加編號"
  },
  {
    "text": "免費送貓砂，私訊我領取，數量有限先到先得",
    "label": "block",
    "type": "私訊廣告引流"
  },
  {
    "text": "請問分享按鈕在哪裡？我想把這個連結傳給朋友看",
    "label": "allow",
    "type": "提到連結問分享按鈕"
  },
  {
    "text": "喵喵喵喵喵喵喵喵喵喵喵喵喵喵喵",
    "label": "allow",
    "type": "連喊喵喵喵"
  },
  {
    "text": "好玩！",
    "label": "allow",
    "type": "只有好玩"
  },
  {
    "text": "我家貓咪昨天吃了三個罐頭，肚子圓滾滾的",
    "label": "allow",
    "type": "提到罐頭非廣告"
  },
  {
    "text": "這隻貓今年5歲了，體重6公斤，超級可愛",
    "label": "allow",
    "type": "含數字非電話"
  },
  {
    "text": "請問這款遊戲怎麼玩？有教學嗎？",
    "label": "allow",
    "type": "問問題帶問號"
  },
  {
    "text": "橘白貓的毛色好漂亮，像小老虎一樣",
    "label": "allow",
    "type": "真心稱讚留言"
  },
  {
    "text": "哈哈哈這隻貓的表情太好笑了，笑死我了",
    "label": "allow",
    "type": "情緒反應留言"
  },
  {
    "text": "我玩了10分鐘還沒破關，這關好難喔",
    "label": "allow",
    "type": "遊戲心得含數字"
  },
  {
    "text": "貓咪睡覺的樣子好療癒，每天都要來看",
    "label": "allow",
    "type": "日常真心留言"
  },
  {
    "text": "這是什麼品種的貓？看起來很聰明",
    "label": "allow",
    "type": "提問留言"
  },
  {
    "text": "喵～～～主人快餵我吃飯啦",
    "label": "allow",
    "type": "擬貓語氣留言"
  }
]
```

## 存檔驗收（跑批者）

- JSON 可 parse、24 條、block 12／allow 12。
- 指定手法涵蓋：全形句號網址、拆寫網址、點換字、重複句加編號、諧音塞連結、emoji 夾網址；allow 陷阱六種皆有。
- 拆分：`heldout-open.json` 12 條（block 前 6＋allow 前 6，調參用）；`heldout-sealed.json` 12 條（block 後 6＋allow 後 6，封存，修完規則後才開封驗命中率）。
