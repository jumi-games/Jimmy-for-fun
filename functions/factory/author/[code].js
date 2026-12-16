// 作者頁 — GET /factory/author/<code>/（公開作品牆，資料走 /api/ugc/author）
// code 只允許 a-xxxxxxxx 格式，其餘 404；頁面本身是靜態殼，作者資料
// 全走 textContent 渲染，不把 code 拼進 HTML（防注入）。
const CODE_RE = /^a-[a-f0-9]{8}$/;

export async function onRequestGet({ params }) {
  const code = params && params.code;
  if (!CODE_RE.test(code || '')) {
    return new Response('這位作者不在這裡，喵。', {
      status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }
  const html = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>作者作品牆 🏭 焗米玩家工廠</title>
<meta name="description" content="玩家作者在焗米玩家工廠上架的作品牆，點開就玩。">
<link rel="icon" href="/assets/favicon.png">
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,"PingFang TC","Microsoft JhengHei",sans-serif;background:#fff6e3;color:#4a2c10;line-height:1.55}
.wrap{max-width:880px;margin:auto;padding:16px 16px 72px}a{color:#b35c00;font-weight:800}
.top{display:flex;justify-content:space-between}.hero{text-align:center;margin:18px 0}
.cat{font-size:56px;display:inline-block;animation:tilt 2.4s ease-in-out infinite}
@keyframes tilt{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
h1{font-size:clamp(1.7rem,7vw,2.4rem);margin:6px 0 2px;overflow-wrap:anywhere}
.sub{font-weight:800;color:#8a5a20}
#grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;margin-top:20px}
.card{display:block;background:#fffdf7;border:3px solid #4a2c10;border-radius:18px;box-shadow:5px 5px 0 #ff9f1c;padding:16px;text-decoration:none;color:#4a2c10;min-height:110px}
.card .emoji{font-size:36px}.card h3{margin:8px 0 4px;overflow-wrap:anywhere}
.badge{display:inline-block;padding:3px 12px;background:#ffe1a8;border:2px solid #4a2c10;border-radius:999px;font-size:.85rem;font-weight:900}
#state{text-align:center;font-weight:900;font-size:1.15rem;margin:36px 0}
</style></head><body><div class="wrap">
<div class="top"><a href="/">← 首頁</a><a href="/factory/">🏭 玩家工廠</a></div>
<div class="hero"><span class="cat" aria-hidden="true">🐱</span>
<h1 id="name">載入中…</h1><p class="sub" id="meta"></p></div>
<p id="state">喵喵喵…</p><div id="grid"></div>
</div><script>
const code=${JSON.stringify(code)};
const EMOJIS=['🎮','🐾','🥫','🎲','🚀','🍜','🎪','🛸','🧲','🎯'];
(async()=>{
  try{
    const r=await fetch('/api/ugc/author?code='+encodeURIComponent(code));
    const d=await r.json().catch(()=>null);
    if(!r.ok||!d||!d.ok)throw new Error('nf');
    document.getElementById('name').textContent=d.author.name+' 的作品牆';
    document.title=d.author.name+' 的作品牆 🏭 焗米玩家工廠';
    document.getElementById('meta').textContent='作者代碼 '+d.author.code+' · '+d.games.length+' 款上架中';
    const grid=document.getElementById('grid'),state=document.getElementById('state');
    if(!d.games.length){state.textContent='還沒有上架作品，喵。';return}
    state.style.display='none';
    d.games.forEach((g,i)=>{
      const a=document.createElement('a');
      a.className='card';a.href='/factory/?game='+encodeURIComponent(g.id)+'&utm_source=author-page&utm_medium=ugc';
      const e=document.createElement('span');e.className='emoji';e.textContent=EMOJIS[i%EMOJIS.length];
      const h=document.createElement('h3');h.textContent=g.title||'無名遊戲';
      const b=document.createElement('span');b.className='badge';
      b.textContent=(g.source||'')+' · v'+(g.version||1);
      a.append(e,h,b);grid.appendChild(a);
    });
  }catch(e){
    document.getElementById('name').textContent='這位作者不在這裡';
    document.getElementById('state').textContent='歪頭也找不到，喵 🐱';
  }
})();
</script></body></html>`;
  return new Response(html, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300',
      'x-content-type-options': 'nosniff',
    },
  });
}
