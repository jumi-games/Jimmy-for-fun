// 真玩驗證: 本機 server + Playwright 390px, 截圖 + pageerror + 狀態機走一輪
import { chromium } from '/home/hatch/workspace/jumi-games-test/node_modules/playwright/index.mjs';
import http from 'http'; import fs from 'fs'; import path from 'path';
import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const MIME = {'.html':'text/html','.glb':'model/gltf-binary','.js':'text/javascript','.md':'text/plain'};
const server = http.createServer((req,res)=>{
  const p = path.join(dir, req.url==='/'?'index.html':decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p,(e,d)=>{ if(e){res.writeHead(404);res.end();} else {
    res.writeHead(200,{'Content-Type':MIME[path.extname(p)]||'application/octet-stream'}); res.end(d);} });
});
await new Promise(r=>server.listen(0,r));
const port = server.address().port;
const browser = await chromium.launch({args:['--use-gl=swiftshader']});
const page = await browser.newPage({viewport:{width:390,height:844}, isMobile:true, hasTouch:true});
// headless chromium cannot use this VM's egress proxy, so fulfill the exact CDN
// files (same three@0.160.0 bytes, fetched via curl) locally. index.html stays CDN.
const VENDOR = {'three.module.js':'/tmp/vendor/three.module.js',
  'GLTFLoader.js':'/tmp/vendor/GLTFLoader.js','BufferGeometryUtils.js':'/tmp/vendor/BufferGeometryUtils.js'};
await page.route('https://cdn.jsdelivr.net/**', route=>{
  const name = route.request().url().split('/').pop();
  if(VENDOR[name]) route.fulfill({path:VENDOR[name], contentType:'text/javascript'});
  else route.abort();
});
const errors=[]; page.on('pageerror',e=>errors.push(String(e)));
page.on('console',m=>{ if(m.type()==='error') errors.push('console: '+m.text()); });
const t0=Date.now();
await page.goto(`http://127.0.0.1:${port}/`);
await page.waitForFunction(()=>window.__game && window.__game.state.loaded===4,{timeout:60000});
const loadMs = Date.now()-t0;
await page.screenshot({path:path.join(dir,'play-390-menu.png')});
await page.tap('#startBtn');
await page.waitForTimeout(2500);
await page.screenshot({path:path.join(dir,'play-390.png')});   // mid-turn gameplay
const mid = await page.evaluate(()=>window.__game.state);
// wait for evidence, then tap the wrong person's screen position via raycast coordinates:
// booth screen x fractions approx [-1.78,-.6,.6,1.78] -> tap center-ish of that booth
await page.waitForFunction(()=>window.__game.state.evidence===true,{timeout:40000});
const st = await page.evaluate(()=>window.__game.state);
const xs=[42,140,250,348];
await page.evaluate(([x,y])=>{ const c=document.querySelector('canvas');
  for(const type of ['pointerdown','pointerup'])
    c.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,bubbles:true,pointerId:1})); },
  [xs[st.wrong],400]);
await page.waitForTimeout(600);
const afterTap = await page.evaluate(()=>({...window.__game.state,hint:document.getElementById('hint').textContent}));
await page.screenshot({path:path.join(dir,'play-390-caught.png')});
await page.waitForTimeout(2500);
const next = await page.evaluate(()=>window.__game.state);
console.log(JSON.stringify({loadMs,mid,evidenceState:st,afterTap,nextRound:next,errors},null,1));
await browser.close(); server.close();
if(errors.length) process.exit(2);
if(afterTap.phase!=='reveal' || afterTap.score<=0) { console.error('FAIL: tap did not catch'); process.exit(3); }
console.log('PASS');
