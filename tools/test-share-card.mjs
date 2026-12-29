#!/usr/bin/env node
/* 戰書圖卡測試：derive 攻擊文案 + 全站接線 + OG 尺寸（零依賴） */
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';
let pass = 0;
const ok = (n, c) => { assert(c, n); pass++; console.log('ok -', n); };

const src = readFileSync(new URL('../assets/share-card.js', import.meta.url), 'utf8');
const win = { console, Promise, Date, Math, JSON, Object, URL,
  document: { readyState: 'loading', addEventListener() {}, currentScript: { src: 'https://x/assets/share-card.js' } },
  navigator: {} };
win.window = win;
vm.createContext(win);
vm.runInContext(src, win);
const C = win.JumiCard;
ok('JumiCard exposed', !!C && typeof C.derive === 'function' && typeof C.draw === 'function');

// 點名句：分數/死亡/勝利/泛用，各有嗆法
let d = C.derive({ text: '我在《霧眼罐頭盃》619 分', campaign: 'can' });
ok('score dare lines', d.kind === 'score' && d.lines[0].includes('619') && d.lines[1] === '你呢？');
d = C.derive({ text: '黑暗把我吞了，37 分就死了', campaign: 'pixel' });
ok('death lines', d.kind === 'death' && d.lines[1] === '換你死');
d = C.derive({ text: '破紀錄！1200 分通關', campaign: 'x' });
ok('win lines', d.kind === 'win');
d = C.derive({ title: '焗米毒舌｜Jumi', campaign: 'roast' });
ok('generic dare', d.kind === 'dare' && d.lines[1] === '敢點嗎？');
// 四件必備：印章/下一手/kicker/配色，確定性（同局同卡）
const a = C.derive({ text: '我 619 分', campaign: 'can' });
const b = C.derive({ text: '我 619 分', campaign: 'can' });
ok('stamp+dare+kicker present', !!a.stamp && a.dare.includes('請罐頭') && a.kicker.includes('戰書'));
ok('deterministic same card', a.stamp === b.stamp && a.scheme.bg === b.scheme.bg);
ok('custom lines pass through', C.derive({ lines: ['A', 'B'], stamp: 'S' }).lines[0] === 'A');
ok('score from opts wins', C.derive({ text: '沒分數', score: 42 }).lines[0].includes('42'));
ok('asset url from script src', C._assetUrl('jumi-sit-trim.webp') === 'https://x/assets/jumi-sit-trim.webp');

// 全站接線：core + mobile 都自動帶圖，copy 不帶
const core = readFileSync(new URL('../assets/jumi-core.js', import.meta.url), 'utf8');
const mobile = readFileSync(new URL('../assets/mobile.js', import.meta.url), 'utf8');
ok('core auto-card', core.includes('JumiCard.share') && core.includes("opts.via !== 'copy'"));
ok('core lazy-loads engine', core.includes('share-card.js'));
ok('mobile fallback auto-card', mobile.includes('JumiCard.share') && mobile.includes('share-card.js'));
ok('floating button is challenge', mobile.includes('下戰書'));
// 呼叫端圖卡字轉送：a2ui 救貓隻數/英文圖卡靠這個，斷了就退回「我 N 分」中文卡
const fwd = (src) => src.includes("opts.card[k]") && src.includes("JumiCard.share(cardOpts)");
ok('mobile forwards caller card lines', fwd(mobile));
ok('core forwards caller card lines', fwd(core));
ok('negative: dropping card forward is caught', !fwd(mobile.replace('JumiCard.share(cardOpts)', 'JumiCard.share({})')));
const enCard = C.derive({ text: 'I only saved 0/10.', score: 0, campaign: 'a2ui-en',
  lines: ['I saved 0/10 cats', 'Your turn'], game: 'One Sentence Game',
  kicker: 'SAME BOARD', stamp: 'No hiding',
  dare: 'Loser buys cans · Winner passes it on' });
ok('english caller card has no CJK anywhere',
  !/[\u3400-\u9fff]/.test(JSON.stringify(enCard)) && enCard.lines[0].includes('0/10 cats'));
const arena = readFileSync(new URL('../arena/index.html', import.meta.url), 'utf8');
ok('arena uses engine, no old polite card', arena.includes('JumiCard.file') && !arena.includes('function drawCard'));
ok('arena absence taunt', arena.includes('連路過都不敢'));
const roast = readFileSync(new URL('../roast/index.html', import.meta.url), 'utf8');
ok('roast uses engine', roast.includes('JumiCard.draw') && roast.includes('被貓罵了'));
// OG 圖：1200x630 JPEG
const og = readFileSync(new URL('../assets/og-jumi.jpg', import.meta.url));
ok('og is jpeg', og[0] === 0xff && og[1] === 0xd8);
let dims = null;
for (let i = 2; i < og.length - 9; i++) {
  if (og[i] === 0xff && (og[i+1] === 0xc0 || og[i+1] === 0xc2)) {
    dims = [og.readUInt16BE(i + 7), og.readUInt16BE(i + 5)]; break;
  }
}
ok('og 1200x630', dims && dims[0] === 1200 && dims[1] === 630);
ok('cat asset exists', existsSync(new URL('../assets/jumi-sit-trim.webp', import.meta.url)));
console.log(`ALL PASS (${pass})`);
