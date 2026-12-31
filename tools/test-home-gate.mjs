// 首頁 gate（2026-12-17 睜睜）：四尺寸首卡位置/完整卡/溢出/搜尋一致性
// 2026-12-31 爪爪同步 v2/v3（DQ-20261231-012005）：
//  精選 6→8 席（d9289b8 平台化加貓城旗艦+全網搶貓，3證據+1投稿+1探索+1投稿磚+2旗艦=8），改驗組成不只數。
//  目錄分頁 PAGE_SIZE=36+infinite scroll（a6115c0）、預設只看遊戲（7648098）：
//  篩選取消/清除回預設「遊戲」首頁 36 張、count 總數>100，不再是舊的 all+vis>100。
//  分享鈕真回歸：4b2c1d1 誤刪搬進 footer 的 script、CSS 仍藏 body>#jumi-share，
//  首頁分享整顆隱形——產品已還原搬移，gate 加驗可見+真點得到分享連結。
// 負向突變測試（證明斷言還會抓壞，預期 exit1）：
//  HOME_GATE_MUTATE=feat|share|clear node tools/test-home-gate.mjs
import {createRequire} from 'node:module';import http from 'node:http';import {readFile} from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);let chromium;
for(const p of['playwright','/home/hatch/workspace/jumi-games-test/node_modules/playwright']){try{({chromium}=require(p));break}catch{}}
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.svg':'image/svg+xml','.jpg':'image/jpeg'};
const server=http.createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const d=await readFile(path.join(root,p));res.writeHead(200,{'content-type':MIME[path.extname(p)]||'application/octet-stream'});res.end(d)}catch{res.writeHead(404);res.end('nf')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}/`;
const now=Math.floor(Date.now()/1000);const fixture={ok:true,games:[{id:'6b700147cb52',title:'焗米罐頭狂熱',author:'深夜開罐器',source:'claude-skill',created_at:now-3600},{id:'bdc9897e8795',title:'喵尾螢光圈',author:'夜貓畫圈研究所',source:'claude-skill',created_at:now-7200}]};
let fails=0;const check=(n,ok,d='')=>{console.log((ok?'PASS':'FAIL')+' '+n+' '+d);if(!ok)fails++};
const MUTATE=process.env.HOME_GATE_MUTATE||'';
const MUTATIONS={feat:['box.appendChild(oneCat);','/*mutated*/'],
 share:['nav.appendChild(b)','void(b)'],
 clear:["filter='game';q.value='';expanded=false","filter='factory';q.value='';expanded=false"]};
let mutatedHtml=null;
if(MUTATE){if(!MUTATIONS[MUTATE]){console.error('unknown HOME_GATE_MUTATE='+MUTATE);process.exit(2)}
 const orig=await readFile(path.join(root,'index.html'),'utf8');
 mutatedHtml=orig.replace(MUTATIONS[MUTATE][0],MUTATIONS[MUTATE][1]);
 if(mutatedHtml===orig){console.error('MUTATION NO-OP: '+MUTATE);process.exit(2)}
 console.log('MUTATE='+MUTATE+' (expect FAILURES>=1, exit1)');}
const browser=await chromium.launch();
for(const vp of[{name:'360x640',width:360,height:640},{name:'390x667',width:390,height:667},{name:'390x844',width:390,height:844},{name:'1280x720',width:1280,height:720}]){
 const page=await browser.newPage({viewport:{width:vp.width,height:vp.height},isMobile:vp.width<500,hasTouch:vp.width<500});
 const errs=[];page.on('pageerror',e=>errs.push(String(e)));
 if(mutatedHtml)await page.route(u=>u.href===base,r=>r.fulfill({contentType:'text/html',body:mutatedHtml}));
 await page.route('**/api/ugc/list**',r=>r.fulfill({contentType:'application/json',body:JSON.stringify(fixture)}));
 await page.route('**/api/play**',r=>r.fulfill({contentType:'application/json',body:'{"ok":true}'}));
 await page.goto(base,{waitUntil:'domcontentloaded'});await page.waitForTimeout(900);
 const info=await page.evaluate(()=>{const f=[...document.querySelectorAll('#todayCard .feat-card')];return{top:Math.round(f[0].getBoundingClientRect().top),complete:f.filter(a=>a.getBoundingClientRect().bottom<=innerHeight).length,feat:f.length,overflow:document.documentElement.scrollWidth-innerWidth,external:!!document.querySelector('#todayCard .is-external .feat-author'),submit:!!document.querySelector('#todayCard .is-submit'),hrefs:f.map(a=>a.getAttribute('href'))}});
 console.log(vp.name,JSON.stringify(info));
 check(vp.name+' overflow0',info.overflow<=0);check(vp.name+' feat8 composition',info.feat===8&&info.hrefs.includes('city/city3d/')&&info.hrefs.some(h=>h.startsWith('one-cat/'))&&info.hrefs.includes('submit/')&&new Set(info.hrefs).size===8,JSON.stringify(info.hrefs));check(vp.name+' external+submit',info.external&&info.submit);
 check(vp.name+' complete>=2',info.complete>=2,'complete='+info.complete);check(vp.name+' pageerror0',errs.length===0,errs.join(';'));
 // 卡片拉長回歸（2026-12-17 首席截圖）：mobile.css a[href] 蓋對齊+直式圖撐列。
 // 工廠卡必須用實機封面、徽章「玩家投稿」、所有可見卡高有界。
 const cards=await page.evaluate(()=>{const cs=[...document.querySelectorAll('#grid a.card')].filter(c=>c.style.display!=='none');
   const fac=cs.filter(c=>c.dataset.factory);
   return{maxH:Math.round(Math.max(...cs.slice(0,24).map(c=>c.getBoundingClientRect().height))),
     fac:fac.length,facCover:fac.every(c=>/factory\/covers\/.+\.webp/.test(c.querySelector('img')?.getAttribute('src')||'')),
     facBadge:fac.every(c=>c.querySelector('.factory-badge')?.textContent==='玩家投稿'),
     featBadge:document.querySelector('#todayCard .is-external .feat-badge')?.textContent};});
 console.log(vp.name,'cards',JSON.stringify(cards));
 check(vp.name+' card height bounded',cards.maxH<=(vp.width<500?340:420),'maxH='+cards.maxH);
 check(vp.name+' factory cover+badge',cards.fac===2&&cards.facCover&&cards.facBadge&&cards.featBadge==='玩家投稿',JSON.stringify(cards));
 if(vp.name==='390x844'){
   await page.fill('#q','釣鉤');await page.waitForTimeout(400);
   const s=await page.evaluate(()=>({vis:[...document.querySelectorAll('#grid a.card')].filter(c=>c.style.display!=='none').length,count:document.getElementById('count').textContent,feat:getComputedStyle(document.getElementById('featured')).display}));
   check('search counter matches visible',s.count.startsWith(s.vis+' /')&&s.feat==='none',JSON.stringify(s));
   // QA 六項回歸（2026-12-17）：hero 截斷/橢圓鈕/篩選切邊/排序牆/浮鈕蓋卡/篩選卡住
   await page.fill('#q','');await page.waitForTimeout(300);
   const qa=await page.evaluate(()=>{const lede=document.querySelector('.lede');
     const rand=document.getElementById('randTop').getBoundingClientRect();
     const note=document.getElementById('sortNote');
     const fs=document.getElementById('jumi-fs');
     const share=document.getElementById('jumi-share');
     const tb=document.querySelector('.toolbar-in');
     return{ledeFull:lede.scrollHeight<=lede.clientHeight+2,randH:Math.round(rand.height),
       noteOneLine:note.scrollHeight<=note.clientHeight+2,
       fsHidden:!fs||getComputedStyle(fs).display==='none',
       shareInFooter:!!share&&!!share.closest('footer'),
       shareVisible:!!share&&getComputedStyle(share).display!=='none'&&share.getBoundingClientRect().width>0&&share.getBoundingClientRect().height>=40,
       toolbarClipped:[...tb.querySelectorAll('button,input,select')].filter(e=>{const r=e.getBoundingClientRect();return getComputedStyle(e).display!=='none'&&r.width>0&&(r.left<0||r.right>innerWidth)}).length,
       toolbarWrap:getComputedStyle(tb).flexWrap};});
   console.log('qa',JSON.stringify(qa));
   check('qa hero lede not truncated',qa.ledeFull);
   check('qa rand button not oversized ellipse',qa.randH<=42,'h='+qa.randH);
   check('qa sort note one line',qa.noteOneLine);
   check('qa fs hidden + share in footer visible',qa.fsHidden&&qa.shareInFooter&&qa.shareVisible,JSON.stringify(qa));
   // 2026-12-31 mobile button clipped：橫捲露頭廢除，toolbar 換行且每顆按鈕完整在視口內
   check('qa toolbar buttons not clipped',qa.toolbarClipped===0&&qa.toolbarWrap==='wrap',JSON.stringify(qa));
   // 篩選卡住：點玩家投稿→再點一次取消→搜尋後清除鈕重置
   await page.click('.chip[data-filter="factory"]');await page.waitForTimeout(350);
   let st=await page.evaluate(()=>({pressed:document.querySelector('.chip[data-filter="factory"]').getAttribute('aria-pressed'),
     vis:[...document.querySelectorAll('#grid a.card')].filter(c=>c.style.display!=='none').length,
     clear:!document.getElementById('clearFilter').hidden}));
   check('qa filter on',st.pressed==='true'&&st.vis===2&&st.clear,JSON.stringify(st));
   await page.click('.chip[data-filter="factory"]');await page.waitForTimeout(350);
   st=await page.evaluate(()=>({all:document.querySelector('.chip[data-filter="all"]').getAttribute('aria-pressed'),
     game:document.querySelector('.chip[data-filter="game"]').getAttribute('aria-pressed'),
     vis:[...document.querySelectorAll('#grid a.card')].filter(c=>c.style.display!=='none').length,
     count:document.getElementById('count').textContent,
     moreHidden:document.getElementById('showMore').hidden,
     feat:getComputedStyle(document.getElementById('featured')).display}));
   check('qa filter toggle off to default game page',st.game==='true'&&st.all==='false'&&st.vis===36&&+st.count.split('/')[1]===36&&st.moreHidden&&st.feat!=='none',JSON.stringify(st));
   await page.fill('#q','釣鉤');await page.waitForTimeout(300);
   await page.click('#clearFilter');await page.waitForTimeout(300);
   st=await page.evaluate(()=>({q:document.getElementById('q').value,
     game:document.querySelector('.chip[data-filter="game"]').getAttribute('aria-pressed'),
     vis:[...document.querySelectorAll('#grid a.card')].filter(c=>c.style.display!=='none').length,
     count:document.getElementById('count').textContent,
     clearHidden:document.getElementById('clearFilter').hidden}));
   check('qa clear resets search+filter to default game page',st.q===''&&st.game==='true'&&st.vis===36&&+st.count.split('/')[1]===36&&st.clearHidden,JSON.stringify(st));
   // 分享鈕真點（放最後：捲到 footer 會觸發 infinite scroll 載下一頁）：stub navigator.share，驗點下去真的送出帶 utm_source=share 的連結
   await page.evaluate(()=>{window.__shared=null;Object.defineProperty(navigator,'share',{configurable:true,value:d=>{window.__shared=d;return Promise.resolve()}});});
   if(qa.shareVisible)await page.click('#jumi-share');await page.waitForTimeout(400);
   const shared=await page.evaluate(()=>window.__shared);
   check('qa share click sends share url',!!shared&&/utm_source=share/.test(shared.url||''),JSON.stringify(shared));
 }
 await page.close();
}
await browser.close();server.close();console.log(fails?'FAILURES='+fails:'ALL PASS');process.exit(fails?1:0);
