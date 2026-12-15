# 第二家 AI 原文 — 順順 shunshun-mobilegate
- 工具：ChatGPT 網頁版（chatgpt.com，已登入焗米帳號）
- 時間：2026-12-15 11:49–11:52 CST（瀏覽器實跑）
- 對話：https://chatgpt.com/c/6b20b965-2204-83ec-9850-01105180366b
- Prompt 原文（排批表 §3.7，一字不改貼上）：
> 你是前端 QA，幫一個手機網頁門禁工具設計邊界測試案例。工具檢查：觸控目標尺寸、水平溢出、字體大小、首屏可操作、字牆。站規：一般按鈕 ≥48px、主 CTA ≥64px，但工具現行門檻是 44px。請給 15 個邊界案例，每個寫：HTML/CSS 片段（短）、預期判決（紅/黃/綠）、在打哪個盲點。至少涵蓋：44–47px 按鈕、52px 的主 CTA、media query 裡的固定寬、rem/em 小字、maximum-scale=1 的 viewport、目錄頁很多連結被誤判字牆、transform 縮放的按鈕、偽元素撐大的點擊區。繁體中文。

## 輸出原文
以下 15 個案例，假設門禁目標為：

一般按鈕 ≥48px
主 CTA ≥64px
目前工具門檻仍為 44px
紅＝違反站規；黃＝邊界或可能誤判；綠＝符合站規

1. 44px 一般按鈕
<button class="btn">送出</button>
<style>.btn{width:44px;height:44px}</style>

預期判決：紅
盲點：工具以 44px 為通過門檻，但站規要求 48px，會漏放。

2. 47px 一般按鈕
<button class="btn">送出</button>
<style>.btn{width:47px;height:47px}</style>

預期判決：紅
盲點：只差 1px，檢查四捨五入、border、box-sizing 是否造成誤判。

3. 48px 一般按鈕
<button class="btn">送出</button>
<style>.btn{width:48px;height:48px}</style>

預期判決：綠
盲點：確認邊界值採 >=，不是 >。

4. 52px 主 CTA
<button class="cta">立即開始</button>
<style>.cta{width:100%;height:52px}</style>

預期判決：紅
盲點：一般按鈕合格，但主 CTA 要求 64px；工具若不分角色會漏放。

5. 64px 主 CTA
<button class="cta">立即開始</button>
<style>.cta{width:100%;height:64px}</style>

預期判決：綠
盲點：主 CTA 的最低合格邊界。

6. Media Query 固定寬造成溢出
<div class="card">內容</div>
<style>
.card{width:100%}
@media (max-width:480px){
  .card{width:420px}
}
</style>

預期判決：紅
盲點：在 360px 手機上會水平溢出；只檢查桌面寬度會漏掉。

7. Media Query 剛好等於螢幕寬
<div class="wrap">內容</div>
<style>
.wrap{width:375px}
@media (max-width:375px){
  .wrap{width:100%}
}
</style>

預期判決：綠
盲點：測試 media query 邊界與實際 viewport 寬度是否一致。

8. rem 小字
<p class="note">注意事項</p>
<style>
html{font-size:16px}
.note{font-size:.75rem}
</style>

預期判決：紅
盲點：實際為 12px；只讀 CSS 字面值、不換算 rem 會漏判。

9. em 小字
<div class="box">
  <p class="note">注意事項</p>
</div>
<style>
.box{font-size:14px}
.note{font-size:.85em}
</style>

預期判決：紅
盲點：實際約 11.9px；em 必須依父層字體計算。

10. maximum-scale=1
<meta name="viewport"
content="width=device-width,initial-scale=1,maximum-scale=1">

預期判決：紅
盲點：禁止使用者放大，屬可及性問題；只看版面尺寸會漏掉。

11. 目錄頁大量連結
<nav>
  <a href="/a">文章一</a>
  <a href="/b">文章二</a>
  <a href="/c">文章三</a>
  <!-- 重複 100 個 -->
</nav>
<style>a{display:block;padding:14px;font-size:16px}</style>

預期判決：綠
盲點：連結很多不等于字牆；目錄頁本來就以連結為主，工具不能只數文字量。

12. Transform 縮小按鈕
<button class="btn">送出</button>
<style>
.btn{
  width:64px;height:64px;
  transform:scale(.7);
}
</style>

預期判決：紅
盲點：版面尺寸是 64px，實際觸控約 44.8px；只讀 offsetWidth 會漏判。

13. Transform 放大按鈕
<button class="btn">送出</button>
<style>
.btn{
  width:36px;height:36px;
  transform:scale(1.5);
}
</style>

預期判決：綠
盲點：實際約 54px；工具若只看原始尺寸會誤殺。

14. 偽元素撐大點擊區
<button class="icon-btn" aria-label="關閉">×</button>
<style>
.icon-btn{
  position:relative;
  width:32px;height:32px;
}
.icon-btn::after{
  content:"";
  position:absolute;
  inset:-8px;
}
</style>

預期判決：綠
盲點：按鈕本體 32px，但實際點擊區 48px；只量元素本體會誤判。

15. 偽元素看似撐大但被裁切
<button class="icon-btn" aria-label="關閉">×</button>
<style>
.icon-btn{
  position:relative;
  width:32px;height:32px;
  overflow:hidden;
}
.icon-btn::after{
  content:"";
  position:absolute;
  inset:-8px;
}
</style>

預期判決：紅
盲點：偽元素被 overflow:hidden 裁掉，實際仍只有 32px；不能只看偽元素宣告尺寸。

這組案例的核心，是同時測試工具的「漏放」與「誤殺」：44–47px、52px CTA、transform 縮小屬於漏放風險；transform 放大、偽元素擴大點擊區、目錄頁連結則屬於誤殺風險。
