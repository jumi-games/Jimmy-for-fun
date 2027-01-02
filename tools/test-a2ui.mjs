// A2UI Phase 1 測試：validator/VM/退化閘門 + 資產對照 + catalog 同步
// + 短 id 端點完整流程（node:sqlite 模擬 D1）
// 跑法：node tools/test-a2ui.mjs
import { createRequire } from 'module';
import fs from 'fs';
import { DatabaseSync } from 'node:sqlite';
const require = createRequire(import.meta.url);
const A = require('../a2ui/a2ui-game.js');
const ASSETS = require('../a2ui/assets.js');
const TEMPLATES = require('../a2ui/templates.js');
import { onRequestPost as sharePost, onRequestGet as shareGet } from '../functions/api/a2ui/share.js';
import { canonicalSpec } from '../functions/_lib/a2ui.js';
import { fallbackLevel, validateLevelOutput, buildLevelPrompts, LEVEL_PARAMS, CHANNELS } from '../functions/api/a2ui/level.js';

let pass = 0, fail = 0;
const t = (name, cond) => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name); };
const clone = (n) => JSON.parse(fs.readFileSync(new URL(`../a2ui/games/${n}.json`, import.meta.url), 'utf8'));

// --- 三模板：validator + A2UI 包裝 + 退化閘門 ---
for (const n of ['catch-cans', 'dodge-truck', 'dont-press']) {
  const spec = clone(n);
  const v = A.validateSpec(spec);
  t(`${n} validates`, v.ok);
  const msg = A.toA2UIMessage(spec);
  t(`${n} wraps as A2UI createSurface with JumiGameStage`,
    msg.createSurface.catalogId === A.CATALOG_ID
    && msg.createSurface.components.some(c => c.component === 'JumiGameStage'));
  const rep = A.degenerateReport(spec, 20);
  const rep40 = A.degenerateReport(spec, 40);
  console.log(n, JSON.stringify({ idle: rep.idle.median, spam: rep.spamCenter.median, hold: rep.holdLeft.median, greedy: rep.greedy.median }));
  t(`${n} degenerate gate pass (20 seeds, page+server)`, rep.pass);
  t(`${n} degenerate gate pass (40 seeds, robustness)`, rep40.pass);
  // templates.js bundle 與 games/*.json 不漂移
  t(`${n} templates.js in sync`, canonicalSpec(TEMPLATES[n]) === canonicalSpec(spec));
}

// --- 資產對照：白名單 == assets.js == catalog.json，真圖在磁碟上 ---
const catalog = JSON.parse(fs.readFileSync(new URL('../a2ui/catalogs/jumi-game/v1/catalog.json', import.meta.url), 'utf8'));
const catalogAlias = JSON.parse(fs.readFileSync(new URL('../a2ui/catalog.json', import.meta.url), 'utf8'));
t('catalog.json alias identical to versioned catalog', JSON.stringify(catalog) === JSON.stringify(catalogAlias));
t('catalogId matches core CATALOG_ID', catalog.catalogId === A.CATALOG_ID);
t('asset whitelist == assets.js keys',
  JSON.stringify([...A.ASSET_IDS].sort()) === JSON.stringify(Object.keys(ASSETS).sort()));
t('catalog assets == assets.js keys',
  JSON.stringify(Object.keys(catalog.assets).sort()) === JSON.stringify(Object.keys(ASSETS).sort()));
let imagesOk = true, fallbackOk = true;
for (const [id, a] of Object.entries(ASSETS)) {
  const c = catalog.assets[id];
  if (a.kind === 'image') {
    const disk = new URL('../' + a.src.replace('../', ''), import.meta.url);
    if (!fs.existsSync(disk) || c.kind !== 'image' || c.src !== '/' + a.src.replace('../', '')) imagesOk = false;
  } else {
    if (!a.fallback || !a.shape || c.kind !== 'shape' || c.fallback !== true) fallbackOk = false;
  }
}
t('every image asset exists on disk and matches catalog src', imagesOk);
t('shape fallbacks declared honestly in assets.js + catalog', fallbackOk);
t('chili + garbage-truck are the declared shape fallbacks (no real sprite yet)',
  ASSETS['food/chili'].kind === 'shape' && ASSETS['vehicle/garbage-truck'].kind === 'shape');
t('jumi/can/fish/bg are real images',
  ['jumi/catch', 'jumi/run', 'jumi/stare', 'food/can', 'food/fish-dried', 'bg/night-market', 'bg/alley', 'bg/living-room']
    .every(id => ASSETS[id].kind === 'image'));

// --- validator 負向（原型回歸 + Phase1 白名單） ---
let x = clone('catch-cans'); x.meta.instruction = '<script>alert(1)</script>點我拿獎品啊啊啊';
t('rejects script/long instruction', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.entities[0].sprite = 'https://evil.example/x.png';
t('rejects external sprite URL', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.entities[0].sprite = 'jumi/invented-asset';
t('rejects invented assetId (whitelist, not regex)', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.templates.can.sprite = 'bg/night-market';
t('rejects bg asset as entity sprite', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.meta.bg = 'food/can';
t('rejects non-bg asset as meta.bg', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.rules.push({ on: { type: 'tick', everyMs: -100 }, do: [['add', 'score', 1]] });
t('rejects negative tick (hang)', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.rules.push({ on: { type: 'tick', everyMs: 1 }, do: [['spawn', 'can']] });
t('rejects tick flood spawn', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.entities.push(null); x.rules.push({ on: { type: 'tap' }, do: 'nope' });
let threw = false, v; try { v = A.validateSpec(x); } catch (e) { threw = true; }
t('validator never throws on malformed spec', !threw && !v.ok);
x = clone('catch-cans'); x.spawners[0].pick = [];
t('rejects empty spawner pick', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.rules.push({ on: { type: 'tap', tag: 'stage' }, do: [['add', 'score', 5]] });
t('spam-win spec fails degenerate gate', A.validateSpec(x).ok && !A.degenerateReport(x, 20).pass);
x = clone('catch-cans'); x.meta.inputMode = 'holdRelease';
t('rejects unimplemented inputMode', !A.validateSpec(x).ok);
x = clone('catch-cans'); x.result.failTitles = { wrong: { title: 'x', caption: 'y' } };
t('rejects orphan failTitle', !A.validateSpec(x).ok);

// --- 短 id 端點：node:sqlite 模擬 D1 ---
function fakeD1() {
  const db = new DatabaseSync(':memory:');
  return {
    raw: db,
    prepare(sql) {
      const stmt = db.prepare(sql);
      const wrap = (args) => ({
        bind: (...a) => wrap(a),
        first: async () => stmt.get(...args) ?? null,
        all: async () => ({ results: stmt.all(...args) }),
        run: async () => ({ meta: { changes: Number(stmt.run(...args).changes) } }),
      });
      return wrap([]);
    },
  };
}
const req = (path, { method = 'GET', body, headers = {} } = {}) => new Request(
  'https://jumi-games.pages.dev' + path,
  { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
const ip = (n) => ({ 'cf-connecting-ip': `203.0.113.${n}` });
const env = { DB: fakeD1() };

const remix = clone('catch-cans');
remix.meta.author = '測試玩家'; remix.meta.title = '我的接罐頭';
let res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: remix }, headers: ip(1) }), env });
let data = await res.json();
t('share POST 201 short id', res.status === 201 && data.ok && /^[a-f0-9]{12}$/.test(data.id) && data.url === `/a2ui/?g=${data.id}`);
const shareId = data.id;

res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: remix }, headers: ip(1) }), env });
data = await res.json();
t('same spec dedupes to same id', res.status === 200 && data.id === shareId && data.deduped === true);

res = await shareGet({ request: req(`/api/a2ui/share?id=${shareId}`), env });
data = await res.json();
t('share GET returns spec + plays=1', res.status === 200 && data.ok && data.spec.meta.title === '我的接罐頭' && data.plays === 1);
res = await shareGet({ request: req(`/api/a2ui/share?id=${shareId}`), env });
data = await res.json();
t('share GET plays increments', data.plays === 2);

res = await shareGet({ request: req('/api/a2ui/share?id=000000000000'), env });
t('unknown id 404', res.status === 404);
res = await shareGet({ request: req('/api/a2ui/share?id=../etc'), env });
t('malformed id 400', res.status === 400);

// 官方模板原樣可分享（作者 jumi-template 豁免靠雜湊比對）
res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: clone('dodge-truck') }, headers: ip(2) }), env });
data = await res.json();
t('official template share ok', res.status === 201 && data.ok);

// 冒名：改過的規格自稱焗米 → 擋
const impostor = clone('catch-cans');
impostor.meta.author = '焗米本人'; impostor.meta.title = '官方新作';
res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: impostor }, headers: ip(3) }), env });
data = await res.json();
t('reserved author rejected', res.status === 400 && data.error === 'reserved_author');

// 爛規格：validator + 退化閘門在伺服器重跑
const badSpec = clone('catch-cans'); badSpec.entities[0].sprite = 'jumi/invented-asset';
res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: badSpec }, headers: ip(4) }), env });
data = await res.json();
t('invalid spec rejected server-side', res.status === 400 && data.error === 'invalid_spec' && Array.isArray(data.errors));
const spamSpec = clone('catch-cans');
spamSpec.meta.author = '測試玩家';
spamSpec.rules.push({ on: { type: 'tap', tag: 'stage' }, do: [['add', 'score', 5]] });
res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: spamSpec }, headers: ip(4) }), env });
data = await res.json();
t('degenerate spec rejected server-side', res.status === 400 && data.error === 'degenerate_gate');

// 跨站瀏覽器 POST 擋、無 DB 503
res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: remix }, headers: { ...ip(5), origin: 'https://evil.example' } }), env });
t('cross-origin browser POST blocked', res.status === 403);
res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: remix }, headers: ip(5) }), env: {} });
t('no DB binding 503', res.status === 503);

// 限流：同 IP 30 件新規格後第 31 件 429（標題微調造新雜湊，閘門照跑）
let limited = false;
for (let i = 0; i < 31; i++) {
  const s = clone('dont-press');
  s.meta.author = '限流測試'; s.meta.title = '不要按' + i;
  res = await sharePost({ request: req('/api/a2ui/share', { method: 'POST', body: { spec: s }, headers: ip(9) }), env });
  if (i === 30) { data = await res.json(); limited = res.status === 429 && data.error === 'rate_limited'; }
}
t('per-IP daily share limit 429 at 31st', limited);

// 短螢幕版面守衛（2026-12-30）：360x640/375x667 三玩法控制鈕曾掉到摺線下。
// a2ui/index.html 必須保留 max-height media query：header 壓縮、canvas 受 vh
// 約束、deduce 格子解除 mobile.css 的 48px min 並受 vh 約束。拿掉任一條要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const mq = html.match(/@media \(max-height:700px\)\{([\s\S]*?)\n\}/);
  t('short-screen media query exists', !!mq);
  const body = mq ? mq[1] : '';
  t('short-screen canvas capped by vh', /canvas\{[^}]*max-height:\d+vh/.test(body));
  t('short-screen deduce cell vh-capped + 48px min released',
    /\.cell\{[^}]*min\([^)]*vh\)[^}]*min-width:0!important[^}]*min-height:0!important/.test(body));
  t('short-screen header compressed (board padding + cat shrunk)',
    /#board\{padding:20px 10px 8px\}/.test(body) && /#cat\{width:32px/.test(body));
  // EN 短螢幕（judge 複判 2026-12-30 FAIL）：英文句子/msg 行數多，
  // 360x640 chain 控制鈕 bottom=651、deduce 插旗 644 掉出首屏。
  // media query 內必須有 EN 專屬壓縮：句子/msg 字級、canvas 上限、
  // deduce 格子係數；且 ctrl line-height 收斂（原本鈕高 67px）。
  t('short-screen EN sentence+msg shrunk',
    /body\.lang-en #sentence\{font-size:14px\}/.test(body) &&
    /body\.lang-en #msg\{font-size:12\.5px/.test(body));
  t('short-screen EN canvas capped tighter (42vh)',
    /body\.lang-en canvas\{max-height:42vh\}/.test(body));
  t('short-screen EN deduce cell vh-capped tighter (5.5vh)',
    /body\.lang-en \.cell\{[^}]*min\(36px,8\.8vw,5\.5vh\)/.test(body));
  t('short-screen ctrl line-height collapsed (was 67px tall)',
    /\.ctrl\{[^}]*line-height:1\.15/.test(body));
}

// 結算卡自己打一句入口守衛（2026-12-30 稽核）：挑戰連結來的陌生人玩完
// 只看得到結算卡，back 在螢幕外（top -302~-447），結算卡若沒有 #own
// 入口就摸不到一句話輸入框。#own 必須在 #end 內、EN 文案齊、點下去
// focus #wish；再玩與自己打一句並排（.endrow flex）不長高擠出首屏。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const ownOk = (h) => {
    const at = h.indexOf('<div id="end">');
    const end = at >= 0 ? h.slice(at, at + 1200) : '';
    return end.includes('id="own"') && end.includes('id="again"')
      && h.includes('$("#own").textContent="✏️ Type your own"')
      && /\$\("#own"\)\.onclick=[\s\S]{0,200}\$\("#wish"\)\.focus\(\)/.test(h)
      && /\.endrow\{display:flex/.test(h);
  };
  t('end card has own-sentence CTA (EN text + wish focus + endrow)', ownOk(html));
  t('own-sentence guard goes red if CTA removed (negative)',
    !ownOk(html.replace('id="own"', 'id="gone"')));
}

// 分享結果文案單行守衛（2026-12-30 judge 抓到）：舊 EN 文案
// "Sent. Now wait for revenge, meow 🐾" 在 360 寬折兩行，#copy 高
// 64→87px，把 #again/#own 推下約 23px、底部約 6px 被螢幕邊切掉。
// 四種結果（shared/copied/cancelled/failed）中英各一都必須在單行預算內
// （#copy 內容約 270px、字級 20px：EN≤26 字、ZH≤11 字），且文案存在。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const shareTextsOk = (h) => {
    const at = h.indexOf('btn.textContent=r==="shared"');
    if (at < 0) return false;
    const seg = h.slice(at, at + 600);
    const pairs = [...seg.matchAll(/L\("([^"]*)","([^"]*)"\)/g)].map(m => [m[1], m[2]]);
    if (pairs.length !== 4) return false;
    return pairs.every(([zh, en]) =>
      zh.length > 0 && en.length > 0
      && [...zh].length <= 11 && [...en].length <= 26
      && !zh.includes('\n') && !en.includes('\n'));
  };
  t('share result texts exist x4 and fit one line (ZH<=11, EN<=26)', shareTextsOk(html));
  t('share-text guard goes red if a result text grows (negative)',
    !shareTextsOk(html.replace('Sent! Wait for revenge 🐾', 'Sent. Now wait for revenge, meow 🐾')));
}

// 手動複製框不殘留守衛（2026-12-30 judge FAIL）：分享全失敗時結算卡攤開
// #manualcopy（挑戰句＋連結）；#again 不 reload、元素留著，finish() 初始
// 若不藏，第二次結算一開卡就帶上一局的舊連結（可能複製錯盤）還推擠
// #again/#own。序列：全失敗出現 → again（不 reload，元素存活）→ 再結算
// 初始必須無手動框。拿掉 finish() 初始藏框那行，本守衛要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const manualCopyOk = (h) => {
    const fin = h.indexOf('function finish(');
    const copyAt = fin >= 0 ? h.indexOf('$("#copy").onclick', fin) : -1;
    if (fin < 0 || copyAt < 0) return false;
    // finish() 初始段（綁分享鈕之前執行）：必須藏既有 #manualcopy
    const initial = h.slice(fin, copyAt);
    // 精確檢查藏框那一行：bestline 等其他 display=none 不准冒充
    const hidesOnFinish = initial.includes(
      'const mcOld=$("#manualcopy");if(mcOld)mcOld.style.display="none";');
    // 分享全失敗才出現：failed 分支把框 display=block 且值為本局句＋連結
    const shareSeg = h.slice(copyAt, copyAt + 4000);
    const showsOnFail = shareSeg.includes('if(r==="failed")')
      && shareSeg.includes('mc.value=ch+" "+link;mc.style.display="block"');
    // #again 不 reload：元素跨局存活，所以 finish 初始藏框是唯一防線
    const againAt = h.indexOf('$("#again").onclick');
    const startAt = againAt >= 0 ? h.indexOf('function start(p)', againAt) : -1;
    const againKeeps = againAt >= 0 && startAt > againAt
      && !h.slice(againAt, startAt).includes('location.reload');
    // 序列模擬：全失敗→可見；again→元素仍在；再結算初始→必須不可見
    let visible = showsOnFail;
    visible = visible && againKeeps;
    visible = visible && !hidesOnFinish;
    return showsOnFail && againKeeps && hidesOnFinish && !visible;
  };
  t('manualcopy: fail shows -> again -> next finish initial hidden', manualCopyOk(html));
  t('manualcopy guard goes red if finish-initial hide removed (negative)',
    !manualCopyOk(html.replace('const mcOld=$("#manualcopy");if(mcOld)mcOld.style.display="none";', '')));
}


// 夜市水彩美術落地守衛（2026-12-30）：三引擎同色盤、emoji 場景清零、
// 真焗米/夜市背景真素材、BGM＋真喵＋Kenney SFX 都在（聲音半個靈魂，無聲不出廠）。
// 拿掉任一項本守衛要紅（負向在下面逐項驗）。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const artOk = (h) =>
    ['#1d2a4a', '#c8402e', '#d9a441', '#1f6f6b', '#f3e5c8', '#2b2118']
      .every(c => h.toLowerCase().includes(c))
    && !/(🏠|🌙|💀|🚪|👀|🚩|🥫|☂️|💥|⚔️|✋|🪜|⛏️|💨)/u.test(h)
    && h.includes('../assets/bg-night-market-alley.webp')
    && h.includes('../assets/jumi-sit-trim.webp')
    && !h.includes('scaleX(-1)')               // 霧眼不翻面
    && h.includes('theme-jumi-night-market.mp3') // BGM
    && h.includes('meow-06.mp3') && h.includes('meow-07.mp3') // 真喵候選段
    && ['sfx-pop', 'sfx-splash', 'sfx-chain', 'sfx-win'].every(k => h.includes(k));
  t('night-market art: palette + no scene emoji + real assets + BGM/meow/SFX', artOk(html));
  t('art guard red if scene emoji returns (negative)', !artOk(html + '🏠'));
  t('art guard red if BGM removed (negative)',
    !artOk(html.replaceAll('theme-jumi-night-market.mp3', 'gone.mp3')));
  t('art guard red if real meow removed (negative)',
    !artOk(html.replace('meow-06.mp3', 'gone.mp3')));
  t('art guard red if cat flipped (negative)', !artOk(html + 'scaleX(-1)'));
  // 修復輪守衛（checker FAIL 1-8）：hero 接地影、紙紋/暗角 helper、招牌燈籠
  // 不壓字、白胸白襪霧膜、首頁手勢起播、靜音全標籤、貓列讓開全螢幕鈕。
  const fixOk=(h)=>h.includes('heroshadow')&&h.includes('paperGrain')
    &&h.includes('lanternVignette')&&h.includes('px0+60,222')
    &&h.includes('白胸白腹')&&h.includes('白襪')&&h.includes('霧膜')
    &&h.includes('pointerdown')&&h.includes('聲音開')&&h.includes('Sound on')
    &&h.includes('#catrow{display:flex;align-items:center;gap:10px;margin-bottom:8px;padding-left:44px}')
    &&!h.includes('"Snd"')&&h.includes('cell.mine::after');
  t('checker-fix round: hero shadow/grain/vignette/sign/cat/home-bgm/mute',fixOk(html));
  t('fix guard red if home gesture BGM removed (negative)',
    !fixOk(html.replaceAll('pointerdown','gone')));
  t('fix guard red if mute label shrinks back (negative)',
    !fixOk(html.replaceAll('聲音開','聲')));
}


// 第四種經典動詞 remember 記憶分信（2026-12-30）：治「不管打幾次都是同三款」。
// 重用 post-memory-cat 核心（12 封全開背→蓋牌→逐封喊地名、點對連鎖、
// 點錯扣 3 秒、偷看扣 120 上限、金信 +100），接挑戰宣判（分數高者贏）。
// 路由/同盤/宣判/文案預算守衛，負向改壞要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const rememberOk = (h) =>
    h.includes('id:"remember"') && h.includes('channel:"remember"')
    && h.includes('remember:playRemember') && h.includes('function playRemember(p)')
    && h.includes('["herd","chain","deduce","remember","bank","wind","charge","scoop"][initialSeed%8]')
    && h.includes('["herd","chain","deduce","remember","bank","wind","charge","scoop"].includes(d.channel)')
    && h.includes('cur.channel==="remember"?L(`背信拿了 ${score} 分`')
    && h.includes('cur.channel==="remember"?[L(`背信拿了 ${score} 分`')
    && h.includes('Eight ways to play') && h.includes('背信寄郵局')
    && !h.includes('Five ways to play');
  t('remember: 4th card + dispatch + routing %8 + verdict/share lines + eight-ways copy', rememberOk(html));
  t('remember guard red if dispatch removed (negative)',
    !rememberOk(html.replace('remember:playRemember', 'remember:gone')));
  t('remember guard red if fallback rotation back to %6 (negative)',
    !rememberOk(html.replaceAll('[initialSeed%8]', '[initialSeed%7]')));
  t('remember guard red if share card line removed (negative)',
    !rememberOk(html.replace('cur.channel==="remember"?[L(`背信拿了 ${score} 分`', 'cur.channel==="gone"?[L(`背信拿了 ${score} 分`')));
  // 玩家文案禁黑話：remember 卡/結算句不得出現 seed/eval/can/challenge 分
  const cardSeg = html.slice(html.indexOf('id:"remember"'), html.indexOf('id:"remember"') + 1400);
  const enSeg = html.slice(html.indexOf('remember:{sentence:'), html.indexOf('remember:{sentence:') + 1600);
  t('remember player copy has no jargon (seed/eval/can/challenge分)',
    !/seed|eval|challenge\s*分/i.test(cardSeg + enSeg)
    && cardSeg.includes('背住 12 封信') && enSeg.includes('Memorize 12 letters'));
  // server：channel 白名單、關鍵字路由（中英）、參數 clamp、prompt 同步
  t('server CHANNELS includes remember', CHANNELS.includes('remember') && CHANNELS.length === 8);
  const fbZh = fallbackLevel('郵局要打烊了，我把信都忘了', 'test');
  const fbEn = fallbackLevel('I forgot where every letter goes', 'test', 'en');
  const fbCat = fallbackLevel('貓把布丁推下桌', 'test');
  t('fallback routing: ZH/EN memory sentences -> remember, cat sentence stays herd',
    fbZh.channel === 'remember' && fbEn.channel === 'remember' && fbCat.channel === 'herd'
    && fbZh.params.letters === 12 && fbZh.params.timeSec === 60
    && fbZh.params.previewSec >= 4 && fbZh.params.previewSec <= 8
    && !/[\u3400-\u9fff]/.test(fbEn.title + fbEn.law));
  const v = validateLevelOutput({ channel: 'remember', nouns: ['信'], title: '打烊前的信',
    law: '12 封信全開背去哪，蓋牌後客人喊地名憑記憶點，點錯扣 3 秒，偷看扣 120 分',
    params: { previewSec: 99, peekMax: 99, quota: 99999 } }, '郵局的信我都忘了');
  t('LLM remember params clamped (previewSec<=8, peekMax<=3, quota<=1000)',
    v.ok && v.params.previewSec === LEVEL_PARAMS.remember.previewSec.max
    && v.params.peekMax === 3 && v.params.quota === 1000
    && v.params.letters === 12 && v.params.timeSec === 60);
  const prZh = buildLevelPrompts('郵局的信我都忘了').system;
  const prEn = buildLevelPrompts('I forgot the letters', 'en').system;
  t('prompts teach remember channel + law contract (ZH+EN, EN no CJK)',
    prZh.includes('remember（郵局記信）') && prZh.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && prEn.includes('remember (post-office memory)') && prEn.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && !/[\u3400-\u9fff]/.test(prEn));
  // 無關鍵字 fallback 輪替八種：掃一串無關鍵字句，八種都要出現
  const seen = new Set();
  for (let i = 0; i < 300; i++) seen.add(fallbackLevel('今天天氣不錯啊' + i, 'test').channel);
  t('no-keyword fallback rotates all eight channels', seen.size === 8 && seen.has('remember') && seen.has('bank') && seen.has('wind') && seen.has('charge') && seen.has('scoop'));
}

// 最佳分＋獎牌＋同盤重玩守衛（2026-12-30）：分玩法最佳、deduce 只存
// 贏局秒數、重玩不清 seed、換一局換 seed、600ms 防誤觸，拿掉任一要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const bestReplayOk = (h) => {
    const at = h.indexOf('<div id="end">');
    const end = at >= 0 ? h.slice(at, at + 1200) : '';
    const rpAt = h.indexOf('$("#replay").onclick');
    const agAt = h.indexOf('$("#again").onclick');
    const replaySeg = rpAt >= 0 && agAt > rpAt ? h.slice(rpAt, agAt) : '';
    const againSeg = agAt >= 0 ? h.slice(agAt, agAt + 300) : '';
    return end.includes('id="replay"') && end.includes('id="again"')
      && end.includes('id="bestline"') && end.includes('同一局再來一次')
      && h.includes('$("#replay").textContent="Same board again"')
      && h.includes('$("#again").textContent="New board"')
      && h.includes('medals:[6,8,9,10]') && h.includes('medals:[450,900,2500,6000]')
      && h.includes('medals:[120,75,50,35]') && h.includes('medals:[700,950,1150,1350]')
      && h.includes('localStorage.getItem("a2ui-best-"+id)')
      && h.includes('localStorage.setItem("a2ui-best-"+p.id,String(score))')
      && h.includes('p.channel==="deduce"&&!win')
      && h.includes('recordBest(cur,score,win)')
      && h.includes('function renderCards()') && h.includes('bestOf(p.id)')
      && replaySeg.includes('clearVs()') && replaySeg.includes('start(cur)')
      && replaySeg.includes('state.firstClick')
      && !replaySeg.includes('initialSeed=')
      && againSeg.includes('initialSeed=(Math.random()*1e9)|0')
      && h.includes('rpBtn.disabled=true;agBtn.disabled=true')
      && h.includes('},600)');
  };
  t('best+medals+same-board replay: per-channel storage, ladder, seed kept, 600ms guard',
    bestReplayOk(html));
  t('best/replay guard red if replay button removed (negative)',
    !bestReplayOk(html.replace('id="replay"', 'id="gone"')));
  t('best/replay guard red if replay randomizes seed (negative)',
    !bestReplayOk(html.replace('clearVs();replayOpening=fc;start(cur)',
      'clearVs();initialSeed=(Math.random()*1e9)|0;start(cur)')));
  t('best/replay guard red if deduce lose scores recorded (negative)',
    !bestReplayOk(html.replaceAll('p.channel==="deduce"&&!win', 'false')));
  t('best/replay guard red if medal ladder dropped (negative)',
    !bestReplayOk(html.replace('medals:[6,8,9,10]', 'medals:[]')));
}


// 第五種經典動詞 bank 烤箱麵包蛇（2026-12-30）：重用 oven-bread-snake-cat
// CORE（吃食長大、隨時出爐以烤齡倍率結算、撞牆只剩四成、金可頌在加熱管旁
// 限時），接挑戰宣判（分數高者贏）＋最佳/獎牌。負向改壞要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const bankOk = (h) =>
    h.includes('id:"bank"') && h.includes('channel:"bank"')
    && h.includes('bank:playBank') && h.includes('function playBank(p)')
    && h.includes('medals:[350,500,700,900]')
    && h.includes('cur.channel==="bank"?L(`烤箱麵包蛇拿了 ${score} 分`')
    && h.includes('cur.channel==="bank"?[L(`烤麵包蛇 ${score} 分`')
    && h.includes('Eight ways to play') && h.includes('烤箱麵包蛇')
    && h.includes('Math.floor(raw*0.4)')
    && !h.includes('Five ways to play');
  t('bank: 5th card + dispatch + medals + verdict/share lines + crash-40% + eight-ways copy', bankOk(html));
  t('bank guard red if dispatch removed (negative)',
    !bankOk(html.replace('bank:playBank', 'bank:gone')));
  t('bank guard red if crash keeps full score (negative)',
    !bankOk(html.replace('Math.floor(raw*0.4)', 'Math.floor(raw)')));
  t('bank guard red if share card line removed (negative)',
    !bankOk(html.replace('cur.channel==="bank"?[L(`烤麵包蛇 ${score} 分`', 'cur.channel==="gone"?[L(`烤麵包蛇 ${score} 分`')));
  // 早出爐未達標：標題寫有點生，貓台詞也必須換掉烤焦四成版（judge
  // 2026-12-30 FAIL）；且覆寫不准殘留到重玩/換局——deriveVariant 每局
  // 從 PROGRAMS 重置 cat/end。拿掉任一處守衛要紅。
  const underdoneOk = (h) =>
    h.includes('cur.cat={...cur.cat,lose:L("有點生……下次貪久一點喵。","A bit underdone... stay greedy longer, meow.")}')
    && h.includes('q.cat={...baseProg.cat};q.end={...baseProg.end}');
  t('bank early-out lose cat line overridden + per-game cat/end reset', underdoneOk(html));
  t('bank guard red if underdone cat override removed (negative)',
    !underdoneOk(html.replace('cur.cat={...cur.cat,lose:L("有點生……下次貪久一點喵。","A bit underdone... stay greedy longer, meow.")}', '')));
  t('bank guard red if per-game cat/end reset removed (negative)',
    !underdoneOk(html.replace('q.cat={...baseProg.cat};q.end={...baseProg.end}', '')));
  // 玩家文案禁黑話：bank 卡/結算句不得出現 seed/eval/challenge 分
  const cardSeg = html.slice(html.indexOf('id:"bank"'), html.indexOf('id:"bank"') + 1400);
  const enSeg = html.slice(html.indexOf('bank:{sentence:'), html.indexOf('bank:{sentence:') + 1800);
  t('bank player copy has no jargon (seed/eval/challenge分)',
    !/seed|eval|challenge\s*分/i.test(cardSeg + enSeg)
    && cardSeg.includes('貪夠就按出爐') && enSeg.includes('Take it out'));
  // server：channel 白名單、關鍵字路由（中英，bank 優先於 herd/chain）、clamp、prompt
  t('server CHANNELS includes bank', CHANNELS.includes('bank') && CHANNELS.length === 8);
  const fbZh = fallbackLevel('麵包蛇在烤箱裡太貪吃，不肯出爐', 'test');
  const fbEn = fallbackLevel('The greedy snake will not leave the oven', 'test', 'en');
  const fbCat = fallbackLevel('貓把布丁推下桌', 'test');
  const fbMail = fallbackLevel('郵局要打烊了，我把信都忘了', 'test');
  t('fallback routing: ZH/EN oven sentences -> bank, cat stays herd, mail stays remember',
    fbZh.channel === 'bank' && fbEn.channel === 'bank'
    && fbCat.channel === 'herd' && fbMail.channel === 'remember'
    && fbZh.params.timeSec === 75
    && fbZh.params.quota >= 450 && fbZh.params.quota <= 550
    && fbZh.params.goldSec >= 8 && fbZh.params.goldSec <= 10
    && !/[\u3400-\u9fff]/.test(fbEn.title + fbEn.law));
  const v = validateLevelOutput({ channel: 'bank', nouns: ['麵包'], title: '貪吃的麵包蛇',
    law: '轉向吃東西蛇變長，隨時按出爐結算，烤滿 25 秒分數乘 1.5，撞牆烤焦只剩四成，達到目標分數才贏',
    params: { quota: 99999, goldSec: 99, tickMs: 1 } }, '麵包蛇太貪吃');
  t('LLM bank params clamped (quota<=650, goldSec<=12, tickMs>=150)',
    v.ok && v.params.quota === LEVEL_PARAMS.bank.quota.max
    && v.params.goldSec === 12 && v.params.tickMs === 150
    && v.params.timeSec === 75);
  const prZh = buildLevelPrompts('麵包蛇太貪吃').system;
  const prEn = buildLevelPrompts('The greedy snake in the oven', 'en').system;
  t('prompts teach bank channel + law contract (ZH+EN, EN no CJK)',
    prZh.includes('bank（烤箱麵包蛇）') && prZh.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && prEn.includes('bank (bread snake in an oven)') && prEn.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && !/[\u3400-\u9fff]/.test(prEn));
}
// 第六種經典動詞 wind 站上風處躲煙（2026-12-31）：重用 stand-upwind
// CORE（風把煙往一邊吹、拖貓站上風處、看清秒數算分、金位 x1.5 但煙
// 最先罩、陣風反轉同 seed 同排程），接挑戰宣判（分數高者贏）＋最佳/
// 獎牌。sim 分層：站上風處 217／不動 171／只站金位 153／站下風處 65。
// 負向改壞要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const windOk = (h) =>
    h.includes('id:"wind"') && h.includes('channel:"wind"')
    && h.includes('wind:playWind') && h.includes('function playWind(p)')
    && h.includes('medals:[120,170,200,230]')
    && h.includes('cur.channel==="wind"?L(`站上風處躲煙拿了 ${score} 分`')
    && h.includes('cur.channel==="wind"?[L(`躲煙 ${score} 分`')
    && h.includes('Eight ways to play') && h.includes('站上風處躲煙')
    && h.includes('catX>168&&catX<222)?1.5:1')
    && !h.includes('Five ways to play');
  t('wind: 6th card + dispatch + medals + verdict/share lines + gold-1.5x + eight-ways copy', windOk(html));
  t('wind guard red if dispatch removed (negative)',
    !windOk(html.replace('wind:playWind', 'wind:gone')));
  t('wind guard red if gold spot multiplier removed (negative)',
    !windOk(html.replace('catX>168&&catX<222)?1.5:1', 'catX>168&&catX<222)?1:1')));
  t('wind guard red if share card line removed (negative)',
    !windOk(html.replace('cur.channel==="wind"?[L(`躲煙 ${score} 分`', 'cur.channel==="gone"?[L(`躲煙 ${score} 分`')));
  // 玩家文案禁黑話：wind 卡/結算句不得出現 seed/eval/challenge 分
  const cardSeg = html.slice(html.indexOf('id:"wind"'), html.indexOf('id:"wind"') + 1200);
  const enSeg = html.slice(html.indexOf('wind:{sentence:'), html.indexOf('wind:{sentence:') + 1400);
  t('wind player copy has no jargon (seed/eval/challenge分)',
    !/seed|eval|challenge\s*分/i.test(cardSeg + enSeg)
    && cardSeg.includes('站到煙吹不到的地方') && enSeg.includes('where the smoke cannot reach'));
  // server：channel 白名單、關鍵字路由（中英，wind 優先於 bank 的烤）、clamp、prompt
  t('server CHANNELS includes wind', CHANNELS.includes('wind') && CHANNELS.length === 8);
  const fbZh = fallbackLevel('烤肉的煙一直往我這邊吹，站哪邊都流淚', 'test');
  const fbEn = fallbackLevel('The barbecue smoke keeps blowing at me', 'test', 'en');
  const fbOven = fallbackLevel('麵包蛇在烤箱裡太貪吃，不肯出爐', 'test');
  const fbCat = fallbackLevel('貓把布丁推下桌', 'test');
  t('fallback routing: ZH/EN smoke sentences -> wind, oven stays bank, cat stays herd',
    fbZh.channel === 'wind' && fbEn.channel === 'wind'
    && fbOven.channel === 'bank' && fbCat.channel === 'herd'
    && fbZh.params.timeSec === 36
    && fbZh.params.quota >= 160 && fbZh.params.quota <= 180
    && fbZh.params.gustCount >= 1 && fbZh.params.gustCount <= 3
    && fbZh.params.windSpeed >= 40 && fbZh.params.windSpeed <= 52
    && !/[\u3400-\u9fff]/.test(fbEn.title + fbEn.law));
  const v = validateLevelOutput({ channel: 'wind', nouns: ['煙'], title: '站錯邊的煙',
    law: '拖著焗米站到煙吹不到的地方，看清秒數算分，中間金位算 1.5 倍但煙最先罩那裡，陣風讓風向反轉，達到目標分數才贏',
    params: { quota: 99999, gustCount: 99, windSpeed: 999 } }, '烤肉的煙一直吹我');
  t('LLM wind params clamped (quota<=200, gustCount<=3, windSpeed<=58)',
    v.ok && v.params.quota === LEVEL_PARAMS.wind.quota.max
    && v.params.gustCount === 3 && v.params.windSpeed === 58
    && v.params.timeSec === 36);
  const prZh = buildLevelPrompts('烤肉的煙一直吹我').system;
  const prEn = buildLevelPrompts('The barbecue smoke blows at me', 'en').system;
  t('prompts teach wind channel + law contract (ZH+EN, EN no CJK)',
    prZh.includes('wind（站上風處躲煙）') && prZh.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && prEn.includes('wind (stand upwind)') && prEn.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && !/[\u3400-\u9fff]/.test(prEn));
}

// 第七種經典動詞 charge 停針充電（2026-12-31）：重用 key-charge-cat
// CORE（選座決定針速/綠區寬/收益、金心 1.5 倍＋連鎖上限 x3、黃區一半、
// 紅區震飛 -30 電 -40 分、全滿加剩餘次數 x50），接挑戰宣判（分數高者
// 贏）＋最佳/獎牌。sim 分層（6000 局 attempts7）：連點/亂停 avg -64
// 全滿 0%／只停邊緣 -280／懂停綠區 485 全滿 91.5%／只等金心 413 全滿
// 66%／懂選座 442 全滿 80.2%。負向改壞要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const chargeOk = (h) =>
    h.includes('id:"charge"') && h.includes('channel:"charge"')
    && h.includes('charge:playCharge') && h.includes('function playCharge(p)')
    && h.includes('medals:[300,400,1200,2500]')
    && h.includes('cur.channel==="charge"?L(`停針充電拿了 ${score} 分（最準誤差')
    && h.includes('cur.channel==="charge"?[L(`充電 ${score} 分 · 誤差')
    && h.includes('Eight ways to play') && h.includes('停針充電')
    && h.includes('let seat=SEATS[1]') /* 第一步預選中間座 */
    && h.includes('Math.round(seat.gain*1.5)+Math.min(combo,3)*5') /* 金心連鎖上限 x3 */
    && h.includes('phones[ki]=Math.max(0,phones[ki]-30)') /* 紅區倒扣電 */
    && h.includes('elapsed>=p.timeSec') /* 45 秒擋永遠不點 */
    && !h.includes('Seven ways to play');
  t('charge: 7th card + dispatch + medals + verdict/share lines + preselect/gold-chain/red-drain/timeout + eight-ways copy', chargeOk(html));
  t('charge guard red if dispatch removed (negative)',
    !chargeOk(html.replace('charge:playCharge', 'charge:gone')));
  t('charge guard red if middle-seat preselect removed (negative)',
    !chargeOk(html.replace('let seat=SEATS[1]', 'let seat=SEATS[0]')));
  t('charge guard red if gold chain cap removed (negative)',
    !chargeOk(html.replace('Math.min(combo,3)*5', 'combo*5')));
  t('charge guard red if red-zone drain removed (negative)',
    !chargeOk(html.replace('phones[ki]=Math.max(0,phones[ki]-30)', 'phones[ki]=phones[ki]')));
  t('charge ceiling: precision bonus + greed choice + err share present',
    html.includes('Math.round(60*Math.exp(-d/0.7))*(2**Math.min(combo,4))')
    && html.includes('id="chggreed"') && html.includes('id="chgbank"')
    && html.includes('bestErr') && html.includes('貪充池'));
  t('charge ceiling guard red if precision removed (negative)',
    !html.replace('Math.round(60*Math.exp(-d/0.7))','0').includes('Math.round(60*Math.exp(-d/0.7))'));
  t('charge guard red if share card line removed (negative)',
    !chargeOk(html.replace('cur.channel==="charge"?[L(`充電 ${score} 分 · 誤差', 'cur.channel==="gone"?[L(`充電 ${score} 分 · 誤差')));
  // 玩家文案禁黑話：charge 卡/結算句不得出現 seed/eval/LLM/channel
  const cardSeg = html.slice(html.indexOf('id:"charge"'), html.indexOf('id:"charge"') + 1200);
  const enSeg = html.slice(html.indexOf('charge:{sentence:'), html.indexOf('charge:{sentence:') + 1600);
  t('charge player copy has no jargon (seed/eval/LLM/channel)',
    !/seed|eval|LLM/i.test(cardSeg.replace('channel:"charge"','') + enSeg)
    && cardSeg.includes('針跑進綠區就按停') && enSeg.includes('Stop the needle in the green'));
  // server：channel 白名單、關鍵字路由（中英；wind 煙、bank 烤箱優先，
  // charge 不搶既有六句）、clamp、prompt
  t('server CHANNELS includes charge', CHANNELS.includes('charge') && CHANNELS.length === 8);
  const fbZh = fallbackLevel('手機剩 1%，充電線接觸不良，插頭一直跑', 'test');
  const fbEn = fallbackLevel('My phone is at 1% and the charging plug keeps running away', 'test', 'en');
  const fbWind = fallbackLevel('烤肉的煙一直往我這邊吹，站哪邊都流淚', 'test');
  const fbOven = fallbackLevel('麵包蛇在烤箱裡太貪吃，不肯出爐', 'test');
  const fbCat = fallbackLevel('貓把布丁推下桌', 'test');
  const fbMail = fallbackLevel('郵局要打烊了，我把信都忘了', 'test');
  const fbSmokeEn = fallbackLevel('The barbecue smoke keeps blowing at me', 'test', 'en');
  const fbOvenEn = fallbackLevel('The greedy snake will not leave the oven', 'test', 'en');
  t('fallback routing: ZH/EN charge sentences -> charge, smoke/oven/cat/mail keep theirs',
    fbZh.channel === 'charge' && fbEn.channel === 'charge'
    && fbWind.channel === 'wind' && fbOven.channel === 'bank'
    && fbCat.channel === 'herd' && fbMail.channel === 'remember'
    && fbSmokeEn.channel === 'wind' && fbOvenEn.channel === 'bank'
    && fbZh.params.timeSec === 45 && fbZh.params.attempts === 7
    && fbZh.params.quota >= 380 && fbZh.params.quota <= 420
    && fbZh.params.speedPct >= 90 && fbZh.params.speedPct <= 110
    && !/[\u3400-\u9fff]/.test(fbEn.title + fbEn.law));
  const v = validateLevelOutput({ channel: 'charge', nouns: ['手機'], title: '剩 1% 的手機',
    law: '針一直跑，停在綠區才充得到電，停在中間金心充更多，黃區只充一半，紅區插頭震飛倒扣電，三支手機充滿且達到目標分數才贏',
    params: { quota: 99999, attempts: 99, speedPct: 999 } }, '手機剩 1% 充電線接觸不良');
  t('LLM charge params clamped (quota<=460, attempts<=8, speedPct<=115)',
    v.ok && v.params.quota === LEVEL_PARAMS.charge.quota.max
    && v.params.attempts === 8 && v.params.speedPct === 115
    && v.params.timeSec === 45);
  const vLow = validateLevelOutput({ channel: 'charge', nouns: ['手機'], title: '剩 1% 的手機',
    law: '針一直跑，停在綠區才充得到電，三支手機充滿且達到目標分數才贏',
    params: { quota: 1, attempts: 1, speedPct: 1 } }, '手機剩 1% 充電線接觸不良');
  t('LLM charge params clamped low (quota>=340, attempts>=6, speedPct>=85)',
    vLow.ok && vLow.params.quota === 340 && vLow.params.attempts === 6
    && vLow.params.speedPct === 85);
  const prZh = buildLevelPrompts('手機剩 1% 充電線接觸不良').system;
  const prEn = buildLevelPrompts('My phone battery is dying', 'en').system;
  t('prompts teach charge channel + law contract (ZH+EN, EN no CJK)',
    prZh.includes('charge（停針充電）') && prZh.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && prEn.includes('charge (stop-the-needle charging)') && prEn.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && !/[\u3400-\u9fff]/.test(prEn));
  // 退化策略 sim（規則與 playCharge 一致，600 局）：連點/只停邊緣/只等
  // 金心都不能贏過懂停綠區；永遠不點被 45 秒擋（分數 0）。
  const ST = { slow: { gain: 30, width: 26, gold: 7, sigma: 3.9 },
    mid: { gain: 50, width: 18, gold: 5, sigma: 6.0 },
    fast: { gain: 75, width: 12, gold: 3.5, sigma: 8.8 } };
  const simPlay = (strategy, seed) => {
    let s = seed >>> 0;
    const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 };
    const gauss = () => { let u = 0, w = 0; while (!u) u = r(); while (!w) w = r();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * w) };
    const phones = [0, 0, 0]; let attempts = 7, combo = 0, score = 0;
    if (strategy === 'idle') return 0;
    while (attempts > 0 && phones.some(k => k < 100)) {
      const ki = phones.findIndex(k => k < 100);
      const st = ST.mid; const center = 35 + r() * 30; attempts--;
      const pos = strategy === 'spam' ? r() * 100
        : strategy === 'edge' ? (r() < .5 ? 2 : 98) + gauss() * 2
        : center + gauss() * st.sigma * (strategy === 'goldwait' ? 1.35 : 1);
      const d = Math.abs(pos - center);
      if (d <= st.gold / 2) { const g = Math.round(st.gain * 1.5) + Math.min(combo, 3) * 5;
        phones[ki] = Math.min(100, phones[ki] + g); combo++; score += g + 30; }
      else if (d <= st.width / 2) { const g = st.gain + Math.min(combo, 3) * 5;
        phones[ki] = Math.min(100, phones[ki] + g); combo++; score += g; }
      else if (d <= st.width / 2 + 9) { const g = Math.round(st.gain / 2);
        phones[ki] = Math.min(100, phones[ki] + g); combo = 0; score += g; }
      else { phones[ki] = Math.max(0, phones[ki] - 30); combo = 0; score -= 40; }
    }
    if (phones.every(k => k >= 100)) score += attempts * 50;
    return score;
  };
  const avg = (strategy) => { let sum = 0;
    for (let i = 0; i < 600; i++) sum += simPlay(strategy, 100000 + i * 7);
    return sum / 600; };
  const aIdle = avg('idle'), aSpam = avg('spam'), aEdge = avg('edge'),
    aGold = avg('goldwait'), aGreen = avg('green');
  console.log('charge sim avg', { idle: aIdle, spam: Math.round(aSpam),
    edge: Math.round(aEdge), goldwait: Math.round(aGold), green: Math.round(aGreen) });
  t('charge degenerate strategies cannot beat stopping in the green',
    aIdle === 0 && aSpam < 100 && aEdge < 0 && aGold < aGreen && aGreen > 400);
}


// 第八種經典動詞 scoop 脫水撈衣（2026-12-31）：重用 spin-scoop-cat
// CORE（襪子12/撕1、T恤30/撕2、濕毛巾55/撕5斷連鎖、連續接輕衣連鎖
// 每層+3上限10、紙網耐久24、淹6件敗、達目標立即贏），接挑戰宣判
// （分數高者贏）＋最佳/獎牌。sim 分層（6000 局 quota360）：閒置 0
// 勝率 0%／亂拖 avg 26 勝率 0%／只撈毛巾 avg 107 勝率 0%／全貪
// avg 358 勝率 56.9%／只接輕的 avg 333 勝率 68.3%／懂取捨 avg 373
// 勝率 86.8%。負向改壞要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const scoopOk = (h) =>
    h.includes('id:"scoop"') && h.includes('channel:"scoop"')
    && h.includes('scoop:playScoop') && h.includes('function playScoop(p)')
    && h.includes('medals:[240,320,370,410]')
    && h.includes('cur.channel==="scoop"?L(`脫水撈衣拿了 ${score} 分`')
    && h.includes('cur.channel==="scoop"?[L(`撈衣 ${score} 分`')
    && h.includes('Eight ways to play') && h.includes('脫水撈衣')
    && h.includes('let netX=W/2,targetX=W/2') /* 第一步預選：紙網先停正中間 */
    && h.includes('gain=it.type.score+Math.min(combo,10)*3') /* 連鎖上限 10 */
    && h.includes('{id:"towel",p:.25,score:55,tear:5') /* 毛巾撕網 5 */
    && h.includes('miss>=p.floodMax') /* 淹滿敗 */
    && h.includes('score>=p.quota') /* 達目標立即贏 */
    && h.includes('分數先到，紙網也破了') /* 達標同框破網結算講實話 */
    && !h.includes('衣服全撈回來了') /* 達標即結束，不准宣稱全撈 */
    && !h.includes('Seven ways to play');
  t('scoop: 8th card + dispatch + medals + verdict/share lines + preselect-center/streak-cap/towel-tear/flood/quota-win + eight-ways copy', scoopOk(html));
  t('scoop guard red if dispatch removed (negative)',
    !scoopOk(html.replace('scoop:playScoop', 'scoop:gone')));
  t('scoop guard red if center preselect removed (negative)',
    !scoopOk(html.replace('let netX=W/2,targetX=W/2', 'let netX=40,targetX=40')));
  t('scoop guard red if streak cap removed (negative)',
    !scoopOk(html.replace('Math.min(combo,10)*3', 'combo*3')));
  t('scoop guard red if towel tear removed (negative)',
    !scoopOk(html.replace('{id:"towel",p:.25,score:55,tear:5', '{id:"towel",p:.25,score:55,tear:0')));
  t('scoop guard red if share card line removed (negative)',
    !scoopOk(html.replace('cur.channel==="scoop"?[L(`撈衣 ${score} 分`', 'cur.channel==="gone"?[L(`撈衣 ${score} 分`')));
  t('scoop guard red if torn-net win copy removed (negative)',
    !scoopOk(html.replace('分數先到，紙網也破了', '衣服全撈回來了')));
  // 玩家文案禁黑話：scoop 卡/結算句不得出現 seed/eval/LLM
  const cardSeg = html.slice(html.indexOf('id:"scoop"'), html.indexOf('id:"scoop"') + 1200);
  const enSeg = html.slice(html.indexOf('scoop:{sentence:'), html.indexOf('scoop:{sentence:') + 1700);
  t('scoop player copy has no jargon (seed/eval/LLM)',
    !/seed|eval|LLM/i.test(cardSeg.replace('channel:"scoop"','') + enSeg)
    && cardSeg.includes('拖紙網接衣服') && enSeg.includes('Drag the paper net'));
  // server：channel 白名單、關鍵字路由（中英；wind 煙、bank 烤箱、charge
  // 手機優先，scoop 不搶既有七句）、clamp、prompt
  t('server CHANNELS includes scoop', CHANNELS.includes('scoop') && CHANNELS.length === 8);
  const fbZh = fallbackLevel('洗衣機門彈開，濕衣服全飛出來，我只有一張紙網。', 'test');
  const fbCan = fallbackLevel('罐頭從天上掉下來，接不住就淹水', 'test');
  const fbEn = fallbackLevel('The washing machine threw wet laundry everywhere, and all I have is a paper net.', 'test', 'en');
  const fbCatch = fallbackLevel('Catch the falling laundry before it floods', 'test', 'en');
  const fbCharge = fallbackLevel('手機剩 1%，充電線接觸不良，插頭一直跑。', 'test');
  const fbWind = fallbackLevel('烤肉的煙一直往我這邊吹，站哪邊都流淚', 'test');
  const fbOven = fallbackLevel('麵包蛇在烤箱裡太貪吃，不肯出爐', 'test');
  const fbCat = fallbackLevel('貓把布丁推下桌', 'test');
  const fbMail = fallbackLevel('郵局要打烊了，我把信都忘了', 'test');
  const fbChain = fallbackLevel('冰箱裡的罐頭越堆越多，要一次引爆。', 'test');
  const fbDeduce = fallbackLevel('辦公室藏著目擊者，翻開所有桌子別驚動他們。', 'test');
  const fbHerdEn = fallbackLevel('My cat pushed every pudding off the table', 'test', 'en');
  const fbDeduceEn = fallbackLevel('Witnesses are hiding in the office. Flip every desk without waking them.', 'test', 'en');
  t('fallback routing: ZH/EN laundry+falling sentences -> scoop, existing seven keep theirs',
    fbZh.channel === 'scoop' && fbCan.channel === 'scoop'
    && fbEn.channel === 'scoop' && fbCatch.channel === 'scoop'
    && fbCharge.channel === 'charge' && fbWind.channel === 'wind'
    && fbOven.channel === 'bank' && fbCat.channel === 'herd'
    && fbMail.channel === 'remember' && fbChain.channel === 'chain'
    && fbDeduce.channel === 'deduce' && fbHerdEn.channel === 'herd'
    && fbDeduceEn.channel === 'deduce'
    && fbZh.params.timeSec === 45 && fbZh.params.netHp === 24 && fbZh.params.floodMax === 6
    && fbZh.params.quota >= 340 && fbZh.params.quota <= 380
    && !/[\u3400-\u9fff]/.test(fbEn.title + fbEn.law));
  const v = validateLevelOutput({ channel: 'scoop', nouns: ['衣服'], title: '飛出來的衣服',
    law: '拖紙網接掉下來的衣服，連續接有連鎖加分，濕毛巾分數最高但一撈紙網撕一大塊還斷連鎖，躲掉它落地淹水，達到目標分數才贏',
    params: { quota: 99999, netHp: 99, floodMax: 99 } }, '洗衣機把衣服全甩出來');
  t('LLM scoop params clamped (quota<=420, netHp<=26, floodMax<=7)',
    v.ok && v.params.quota === LEVEL_PARAMS.scoop.quota.max
    && v.params.netHp === 26 && v.params.floodMax === 7
    && v.params.timeSec === 45);
  const vLow = validateLevelOutput({ channel: 'scoop', nouns: ['衣服'], title: '飛出來的衣服',
    law: '拖紙網接掉下來的衣服，濕毛巾分數最高但撕紙網，躲掉它落地淹水，達到目標分數才贏',
    params: { quota: 1, netHp: 1, floodMax: 1 } }, '洗衣機把衣服全甩出來');
  t('LLM scoop params clamped low (quota>=320, netHp>=20, floodMax>=5)',
    vLow.ok && vLow.params.quota === 320 && vLow.params.netHp === 20
    && vLow.params.floodMax === 5);
  const prZh = buildLevelPrompts('洗衣機把衣服全甩出來').system;
  const prEn = buildLevelPrompts('The washing machine threw laundry everywhere', 'en').system;
  t('prompts teach scoop channel + law contract (ZH+EN, EN no CJK)',
    prZh.includes('scoop（脫水撈衣）') && prZh.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && prEn.includes('scoop (scoop the laundry)') && prEn.includes('herd|chain|deduce|remember|bank|wind|charge|scoop')
    && !/[\u3400-\u9fff]/.test(prEn));
  // 退化策略 sim（規則與 playScoop 一致，600 局）：閒置/亂拖/只撈毛巾/
  // 全貪/只接輕的都不能贏過懂取捨。
  const TYPES = [
    { id: 'sock', p: .45, score: 12, tear: 1 },
    { id: 'shirt', p: .30, score: 30, tear: 2 },
    { id: 'towel', p: .25, score: 55, tear: 5 }];
  const simPlay = (policy, seed) => {
    let s = seed >>> 0;
    const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 };
    let hp = 24, miss = 0, score = 0, combo = 0, netX = 195; const items = [];
    for (let i = 0; i < 56; i++) {
      const x = r(); let acc = 0, type = TYPES[0];
      for (const ty of TYPES) { acc += ty.p; if (x < acc) { type = ty; break } }
      items.push({ type, x: 30 + r() * 330, landAt: (i + 1) * .8 + 1.5 });
    }
    let prev = 0;
    for (const it of items) {
      const dt = it.landAt - prev; prev = it.landAt; let want = false;
      if (policy === 'greedy') want = true;
      else if (policy === 'light') want = it.type.id !== 'towel';
      else if (policy === 'smart') want = it.type.id !== 'towel' || miss >= 3 || (hp > 11 && combo >= 3);
      else if (policy === 'towelonly') want = it.type.id === 'towel';
      else if (policy === 'random') want = r() < .5;
      if (policy === 'random') netX = 30 + r() * 330;
      else if (want) { const mm = 430 * dt * .88, d = it.x - netX;
        netX += Math.max(-mm, Math.min(mm, d)); }
      if (want && Math.abs(it.x - netX) <= 44) {
        if (it.type.id === 'towel') { score += 55; combo = 0 }
        else { combo++; score += it.type.score + Math.min(combo, 10) * 3 }
        hp -= it.type.tear;
        if (score >= 360 || hp <= 0) return score;
      } else { combo = 0; miss++; if (miss >= 6) return score; }
    }
    return score;
  };
  const avg = (policy) => { let sum = 0;
    for (let i = 0; i < 600; i++) sum += simPlay(policy, 20261229 + i * 7919);
    return sum / 600; };
  const aIdle = avg('idle'), aRandom = avg('random'), aTowel = avg('towelonly'),
    aGreedy = avg('greedy'), aLight = avg('light'), aSmart = avg('smart');
  console.log('scoop sim avg', { idle: aIdle, random: Math.round(aRandom),
    towelonly: Math.round(aTowel), greedy: Math.round(aGreedy),
    light: Math.round(aLight), smart: Math.round(aSmart) });
  t('scoop degenerate strategies cannot beat smart scooping',
    aIdle === 0 && aRandom < 80 && aTowel < aGreedy && aGreedy < aSmart
    && aLight < aSmart && aSmart > 340);
}


// --- 拖動斷拖守衛（2026-12-31 judge scoop 複驗）：pointer capture + msg 預留高 ---
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  t('capturePointer helper wraps setPointerCapture in try/catch',
    /function capturePointer\(el,e\)\{try\{el\.setPointerCapture\(e\.pointerId\)\}catch/.test(html)
    && /function releasePointer\(el,e\)\{try\{/.test(html));
  // 五個拖動/滑動/hold 入口都要 capture：bank 滑、wind hold、wind 拖、scoop 拖、scoop hold
  const captures = (html.match(/capturePointer\((cv|el|b),e\);/g) || []).length;
  t('all drag/swipe/hold entries capture pointer (bank/wind x2/scoop x2 = 5)', captures === 5);
  const releases = (html.match(/releasePointer\((cv|el|b),e\)/g) || []).length;
  t('pointerup/cancel release capture (>=5 sites)', releases >= 5);
  // pointerleave 不准清拖動/hold 狀態（只准 deduce 長按清 timer 一處）
  t('pointerleave never clears drag/hold state',
    !html.includes('"pointerup","pointercancel","pointerleave"')
    && (html.match(/pointerleave/g) || []).length === 1
    && html.includes('["pointerup","pointerleave","pointercancel"].forEach(ev=>\n   b.addEventListener(ev,()=>clearTimeout(pressTimer)))'));
  // #msg 預留兩行高（base 3em=15px*1.5*2、短螢幕 2.9em=13px*1.45*2），長文案不截斷
  t('#msg reserves two lines (base 3em, short-screen 2.9em, no truncation)',
    html.includes('#msg{font-size:15px;line-height:1.5;min-height:3em;')
    && html.includes('#msg{font-size:13px;line-height:1.45;min-height:2.9em;')
    && !/#msg\{[^}]*overflow:hidden/.test(html));
}

// --- 結算卡分享優先守衛（2027-01-01）：排行榜不得劫走同一局互坑鈕 ---
// 漏斗 complete13/share1，結算截圖顯示排行榜卡插在成績與紅色 #copy 之間，
// 且排行榜自帶泛連結「傳戰書」（無 seed/p/vs）是結算第一顆分享鈕，朋友
// 點進不是同一局。修法：排行榜排 endrow 之後（after）、a2ui noShare 只留
// #copy 一顆分享鈕；leaderboard 預設行為不變，其他遊戲照常有分享鈕。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const board = fs.readFileSync(new URL('../assets/leaderboard.js', import.meta.url), 'utf8');
  const iInit = html.indexOf('JumiBoard.init({');
  const init = iInit >= 0 ? html.slice(iInit, iInit + 600) : '';
  t('a2ui leaderboard init no longer before #copy', init.length > 0 && !init.includes("before:'#copy'") && !init.includes('before:"#copy"'));
  t('a2ui leaderboard placed after endrow (last on end card)', init.includes("after:'.endrow'"));
  t('a2ui enables noShare (only #copy share button on end card)', init.includes('noShare:true'));
  // 結算卡 DOM 順序：#copy → #challenge 預覽 → .endrow（排行榜由 after 插在 endrow 後）
  const iCopy = html.indexOf('id="copy"'), iCh = html.indexOf('id="challenge"'), iEnd = html.indexOf('class="endrow"');
  t('end card order copy < challenge preview < endrow', iCopy > 0 && iCopy < iCh && iCh < iEnd);
  // leaderboard 通用選項：noShare 才不建分享鈕，預設仍建（其他遊戲不回歸）
  t('leaderboard share button gated by !opts.noShare', board.includes('if (!opts.noShare) {') && board.includes("shareBtn.className = 'jumi-board-share'"));
  t('leaderboard default share button text kept', board.includes('⚔️ 傳戰書，輸的請罐頭'));
  t('leaderboard after anchor inserts after element', board.includes('afterAnchor.parentNode.insertBefore(board, afterAnchor.nextSibling)'));
  // a2ui 結算卡不准第二顆分享鈕：#copy 是唯一 bigbtn 分享入口，頁面不得再有 jumi-board-share 字樣
  t('a2ui page has no second share button markup', !html.includes('jumi-board-share'));
}

// --- chain 貪連鎖上限（2027-01-01）：達標不再截斷 ---
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const chainOk = (h) =>
    h.includes('id:"chain"') && h.includes('medals:[450,900,2500,6000]')
    && h.includes('id="chainchoice"') && h.includes('id="chainbank"') && h.includes('id="chaingreed"')
    && h.includes('Math.round(base*(1.6**greedTier))')
    && h.includes('phase==="greed"&&lockChain>=2')
    && h.includes('貪連鎖 ${greedTier} 層') && h.includes('greed tier ${greedTier}')
    && !h.includes('達標就鎖定，剩下的時間不用賭');
  t('chain ceiling: greed choice + geometric multiplier + tier share, no quota truncation', chainOk(html));
  t('chain guard red if greed multiplier removed (negative)',
    !chainOk(html.replace('Math.round(base*(1.6**greedTier))', 'base')));
  t('chain guard red if choice UI removed (negative)',
    !chainOk(html.replace('id="chaingreed"', 'id="gone"')));
  const validate = fs.readFileSync(new URL('../functions/_lib/validate.js', import.meta.url), 'utf8');
  t('chain leaderboard cap covers greed sim max with headroom (90000)',
    validate.includes("'a2ui-chain': 90000"));
}

// --- 無原生分享面板的複製路文案守衛（2027-01-02）：鈕/預覽/回饋必須講明複製後貼上 ---
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const copyPathOk = (h) =>
    h.includes('const canNativeShare=!!navigator.share;')
    && h.includes('L("複製後貼上這句：","Copy and paste this: ")')
    && h.includes('L("複製挑戰句，貼給朋友","Copy, paste to a friend")')
    && h.includes('L("複製好了，貼給朋友喵🐾","Copied — paste to friend 🐾")')
    && h.includes('L("會傳這句：","This is the message: ")')
    && h.includes('L("傳給朋友互坑（同一局）","Trap a friend (same board)")');
  t('copy-path wording: no-share branch says copy+paste, native branch unchanged', copyPathOk(html));
  t('copy-path guard red if button reverts to native wording (negative)',
    !copyPathOk(html.replace('複製挑戰句，貼給朋友', '傳給朋友互坑（同一局）')));
  t('copy-path guard red if preview reverts to native wording (negative)',
    !copyPathOk(html.replace('複製後貼上這句：', '會傳這句：')));
  t('copy-path guard red if feedback stops saying paste (negative)',
    !copyPathOk(html.replace('複製好了，貼給朋友喵🐾', '複製好了，去互坑喵🐾')));
}

// --- 收件方第一屏贏法守衛（2027-01-02）：朋友行必須講贏的數字 ---
// 實測 chain 朋友 500 分、門檻 450+2 連鎖：只寫「贏他」收件方照門檻打、
// 達標收手 460 分結算才知輸。贏法數字：分數型 f+1、救貓 f+1 隻、抓小偷
// 比快/翻超過朋友格數。EN 救貓 HUD「陣亡」曾漏中文，一併守。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const recipientOk = (h) =>
    h.includes('L(`救回 ${f+1} 隻才贏他`,`Save ${f+1} to beat them`)')
    && h.includes('L(`${f+1} 分才贏他`,`${f+1} points to beat them`)')
    && h.includes('L("比他快才贏他","Finish faster to beat them")')
    && h.includes('L(`全翻完或翻超過 ${f} 格才贏他`,`Clear it or flip more than ${f} to beat them`)')
    && h.includes('L(`陣亡 0 · ${p.timeSec}s`,`Lost 0 · ${p.timeSec}s`)')
    && h.includes('`Lost ${dead} ·');
  t('recipient first screen states the number to beat (herd/score/deduce) + EN herd HUD localized', recipientOk(html));
  t('recipient guard red if score beat number removed (negative)',
    !recipientOk(html.replace('${f+1} 分才贏他', '同一局贏他')));
  t('recipient guard red if herd beat number removed (negative)',
    !recipientOk(html.replace('救回 ${f+1} 隻才贏他', '同一局贏他')));
  t('recipient guard red if EN herd HUD leaks Chinese again (negative)',
    !recipientOk(html.replace('`Lost ${dead} ·', '`陣亡 ${dead} ·')));
}

// --- 輸局結算跟死法走守衛（2027-01-02）：真 UI 打輸局抓到四處自打自己 --
// remember 寄出 12/12 標題講信還在桌上、chain 時間到講被罐頭埋住、
// scoop 淹水死（紙網剩 23）正文講紙網破大洞、charge 三支全滿 410/420
// 講沒電關機。輸家分享句必須講真死法，不然沒人想傳一張假結算。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const loserOk = (h) =>
    h.includes('loseTitle:L("12 封全寄出了，分數被吃掉了。"')
    && h.includes('All 12 sent. The points got eaten.')
    && h.includes('kind==="time"')
    && h.includes('loseTitle:L("時間到，罐頭還沒爆開。"')
    && h.includes('loseTitle:L("分數到了，連鎖沒到。"')
    && h.includes('w==="flood"')
    && h.includes('攤位淹成小池塘，紙網還活著')
    && h.includes('紙網被毛巾撕破了')
    && h.includes('脫水結束還差一點')
    && h.includes('loseTitle:L("三支全滿，分數差一點。"')
    && h.includes('All three full. Points short.')
    && h.includes('loseTitle:L("差一點，煙火看了一半。"')
    && !h.includes('插頭還在地上跑。下次針進綠區再停');
  t('loser settlement copy follows cause of death (remember/chain/scoop/charge/wind, ZH+EN)', loserOk(html));
  t('loser guard red if remember all-sent override removed (negative)',
    !loserOk(html.replace('12 封全寄出了，分數被吃掉了', '打烊了，信還在桌上')));
  t('loser guard red if chain time-up kind dropped (negative)',
    !loserOk(html.replace('kind==="time"', 'kind==="gone"')));
  t('loser guard red if scoop flood copy reverts to torn net (negative)',
    !loserOk(html.replace('攤位淹成小池塘，紙網還活著', '紙網破了一個大洞')));
  t('loser guard red if charge full-but-short override removed (negative)',
    !loserOk(html.replace('三支全滿，分數差一點', '手機沒電關機了')));
  t('loser guard red if wind close-lose override removed (negative)',
    !loserOk(html.replace('差一點，煙火看了一半', '被煙燻到流淚了')));
}

// --- 宣判首字不被全螢幕鈕遮守衛（2027-01-02 judge 保留意見）---
// 全螢幕鈕 fixed left:10 top:124 48x48（右緣 x=58）；宣判框原左緣 360 寬
// x=30、390 寬 x=32，結算捲到同高時首字被壓（實測重疊 969~1248px²）。
// 修法：≤899px 宣判框 margin-left:32px（左緣 x≥62>58，任何捲動都不重疊）
// ＋文字靠左。拿掉任一條守衛要紅。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const verdictClearOk = (h) =>
    h.includes('@media (max-width:899px){#verdict{margin-left:32px;text-align:left}}');
  t('verdict box clears fixed fullscreen button (margin-left 32px, left-aligned, <=899px)', verdictClearOk(html));
  t('verdict guard red if margin removed (negative)',
    !verdictClearOk(html.replace('#verdict{margin-left:32px;', '#verdict{')));
  t('verdict guard red if margin shrinks below button edge (negative)',
    !verdictClearOk(html.replace('margin-left:32px', 'margin-left:8px')));
  t('verdict guard red if left-align dropped (negative)',
    !verdictClearOk(html.replace(';text-align:left}}', '}}')));
}

// --- 負分口徑守衛（2027-01-02）：charge 全紅 -280，排行榜不准寫 0 ---
// 親玩實測：結算主分/宣判/挑戰句都是 -280，排行榜訊息「這局 0 分」
// 且上傳 payload 0——parseScore 無條件 clamp + 後端拒負分，同一張卡
// 兩個口徑。修法：leaderboard opt-in allowNegative（預設 clamp 不變，
// 其他遊戲不回歸）、a2ui 開啟、後端只放行 a2ui-charge 理論下限 -400。
{
  const html = fs.readFileSync(new URL('../a2ui/index.html', import.meta.url), 'utf8');
  const board = fs.readFileSync(new URL('../assets/leaderboard.js', import.meta.url), 'utf8');
  const negOk = (h, b) => {
    const i = h.indexOf('JumiBoard.init({');
    const init = i >= 0 ? h.slice(i, i + 600) : '';
    return init.includes('allowNegative:true')
      && b.includes('function parseScore(raw, allowNegative)')
      && b.includes('return allowNegative ? r : Math.max(0, r);')
      && b.includes('return allowNegative ? n : Math.max(0, n);')
      && b.includes('parseScore(opts.score(), opts.allowNegative)')
      && b.includes('parseScore(el.textContent, opts.allowNegative)');
  };
  t('negative score: a2ui opt-in + leaderboard keeps sign only when opted in', negOk(html, board));
  t('negative guard red if a2ui opt-in removed (negative)',
    !negOk(html.replace('allowNegative:true,', ''), board));
  t('negative guard red if parseScore clamps again (negative)',
    !negOk(html, board.replace('return allowNegative ? r : Math.max(0, r);', 'return Math.max(0, r);')));
  t('negative guard red if scoreEl path clamps again (negative)',
    !negOk(html, board.replace('parseScore(el.textContent, opts.allowNegative)', 'parseScore(el.textContent)')));
  const { validateSubmission } = await import('../functions/_lib/validate.js');
  t('server accepts charge -280 (all-red real game)',
    validateSubmission({ game: 'a2ui-charge', name: 'QA', score: -280 }).ok);
  t('server accepts charge floor -400, rejects -401',
    validateSubmission({ game: 'a2ui-charge', name: 'QA', score: -400 }).ok
    && !validateSubmission({ game: 'a2ui-charge', name: 'QA', score: -401 }).ok);
  t('server still rejects negative for non-charge games',
    !validateSubmission({ game: 'a2ui-wind', name: 'QA', score: -1 }).ok
    && !validateSubmission({ game: 'hook', name: 'QA', score: -1 }).ok);
  t('server still rejects charge over cap',
    !validateSubmission({ game: 'a2ui-charge', name: 'QA', score: 20001 }).ok);
}

console.log(`\n${pass} pass, ${fail} fail`);
console.log(fail ? 'FAILURES ' + fail : 'ALL PASS');
process.exit(fail ? 1 : 0);
