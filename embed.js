/* 焗米遊戲 embed widget — 把一隻吵貓塞進你的網站。
   用法（任一）：
     <script src="https://jumi-games.pages.dev/embed.js" data-game="foggy-gifts"></script>
     <script src="https://jumi-games.pages.dev/embed.js" data-game="random"></script>
   data-height 可選（預設 560）。免費、免註冊、零廣告、不用 API key。
   說明頁：https://jumi-games.pages.dev/embed/ */
(function () {
  var script = document.currentScript;
  var base = "https://jumi-games.pages.dev";
  var game = (script && script.getAttribute("data-game")) || "random";
  var height = (script && script.getAttribute("data-height")) || "560";

  function mount(url, title) {
    var wrap = document.createElement("div");
    wrap.style.cssText = "max-width:480px;margin:0 auto;font-family:system-ui,sans-serif";
    var frame = document.createElement("iframe");
    frame.src = url;
    frame.title = title || "焗米遊戲";
    frame.loading = "lazy";
    frame.allow = "autoplay; fullscreen";
    frame.style.cssText =
      "width:100%;height:" + height + "px;border:0;border-radius:16px;" +
      "box-shadow:0 4px 24px rgba(0,0,0,.18);background:#fff3d6";
    var credit = document.createElement("div");
    credit.style.cssText = "text-align:center;font-size:13px;padding:6px 0";
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "🐱 " + (title || "焗米遊戲") + "｜焗米遊戲公司（免費玩）";
    credit.appendChild(a);
    wrap.appendChild(frame);
    wrap.appendChild(credit);
    script.parentNode.insertBefore(wrap, script.nextSibling);
  }

  if (game !== "random") {
    mount(base + "/games/" + encodeURIComponent(game) + "/");
    return;
  }
  // random: pick from the public JSON feed (same inventory as sitemap)
  fetch(base + "/feed.json")
    .then(function (r) { return r.json(); })
    .then(function (feed) {
      var games = feed.items.filter(function (i) {
        return i.tags && i.tags.indexOf("game") >= 0;
      });
      var pick = games[Math.floor(Math.random() * games.length)];
      mount(pick.url, pick.title);
    })
    .catch(function () { mount(base + "/games/foggy-gifts/", "霧眼送禮"); });
})();
