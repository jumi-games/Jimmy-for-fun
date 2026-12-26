// 導演／編譯器測試（Phase 0a FAIL 修復）：骨架指派、compiler 拓撲、
// 指紋多樣性、關係斷言。跑法：node tools/test-a2ui-director.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const A = require('../a2ui/a2ui-game.js');
import { SKELETONS, assignSkeleton, normalizeSheet, compileDirector, fingerprintSpec }
  from '../functions/_lib/a2ui-director.js';

let pass = 0, fail = 0;
const t = (name, cond) => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name); };
const sheetFor = cast => ({ title: '測試遊戲', instruction: '玩喵！', hook: '畫面', taboo: '別碰',
  cast, barks: { good: '好喵', bad: '哎呀', miss: '跑了' },
  fail: { reason: 'oops', title: '輸了', caption: '扁掉喵' },
  titles: [{ title: '大師', caption: '強' }, { title: '家貓', caption: '普通' }, { title: '空氣', caption: '沒' }],
  bg: 'bg/alley' });
const compile = (id, cast) => compileDirector(normalizeSheet(sheetFor(cast), id).sheet, id, { author: 't' });

// Phase 0a 三句（釘死）：必須分流三骨架
const A1 = assignSkeleton('我今天被老闆罵到想躲進冰箱', 'auto');
const B1 = assignSkeleton('讓月亮掉下來，但不要砸到貓', 'auto');
const C1 = assignSkeleton('想跟我媽道歉，但我拉不下臉', 'auto');
t('phase0a A hide -> shelter-escape', A1 === 'shelter-escape');
t('phase0a B protect -> shield-protect', B1 === 'shield-protect');
t('phase0a C social -> say-it', C1 === 'say-it');
t('phase0a three skeletons distinct', new Set([A1, B1, C1]).size === 3);

// 一般化（非三句寫死）：同關係換說法仍分流、收集句才進接物
t('generalize protect', assignSkeleton('保護小貓不要被雨淋', 'auto') === 'shield-protect');
t('generalize hide', assignSkeleton('主管在追我我想逃', 'auto') === 'shelter-escape');
t('generalize say', assignSkeleton('想跟朋友告白說出口', 'auto') === 'say-it');
t('collect evidence -> catch', assignSkeleton('接罐頭但辣椒超多', 'auto') === 'catch-collect');
t('fragile -> miss-limit', assignSkeleton('接雞蛋不要破', 'auto') === 'miss-limit');
t('inputMode constraint respected', SKELETONS[assignSkeleton('躲起來', 'tap')].inputMode === 'tap');
t('no-cue rotation spreads (not all catch)', (() => {
  const ids = ['今天天氣好', '貓咪睡覺', '下雨了', '肚子餓', '想放假', '月亮好圓', '風好大', '想吃魚']
    .map(p => assignSkeleton(p, 'auto'));
  return new Set(ids).size >= 3;
})());

// 六骨架：validate + gate + 指紋兩兩不同
const casts = {
  'shelter-escape': [{ label: '老闆', emoji: '😠' }, { label: '冷氣', emoji: '❄️' }],
  'shield-protect': [{ label: '月亮', emoji: '🌕' }, { label: '星星', emoji: '⭐' }],
  'say-it': [{ label: '道歉話', emoji: '💬' }, { label: '取消', emoji: '❌' }],
  'catch-collect': [{ label: '罐頭', emoji: '🥫' }, { label: '辣椒', emoji: '🌶️' }],
  'miss-limit': [{ label: '雞蛋', emoji: '🥚' }, { label: '石頭', emoji: '🪨' }],
  'whack-lives': [{ label: '魚', emoji: '🐟' }, { label: '炸彈', emoji: '💣' }],
};
const fps = {};
for (const id of Object.keys(SKELETONS)) {
  const spec = compile(id, casts[id]);
  fps[id] = fingerprintSpec(spec).fingerprint;
  t(`compile ${id}: valid + gate pass`, A.validateSpec(spec).ok && A.degenerateReport(spec, 20).pass);
}
t('six fingerprints pairwise distinct', new Set(Object.values(fps)).size === 6);
t('phase0a compiled fingerprints distinct', new Set([fps[A1], fps[B1], fps[C1]]).size === 3);

// 關係斷言：威脅本體不換替身、保護關係不反轉
{
  const spec = compile('shield-protect', casts['shield-protect']);
  const hazard = Object.values(spec.templates).find(x => x.role === 'hazard');
  t('shield: threat is moon itself, player dodges (collide costs lives, exit is safe)',
    hazard.label === '月亮'
    && spec.rules.some(r => r.on.type === 'exitBounds')
    && !spec.rules.some(r => r.on.type === 'collide' && JSON.stringify(r.do).includes('"score"')
      && r.on.b === Object.keys(spec.templates).find(k => spec.templates[k].role === 'hazard')));
}
{
  const spec = compile('say-it', casts['say-it']);
  t('say-it: taboo button entity + hunger decay fail',
    spec.entities.some(e => e.role === 'button') && spec.vars.hunger === 100);
}
{
  const spec = compile('shelter-escape', casts['shelter-escape']);
  t('shelter: swipe lanes escape, threat is pursuer',
    spec.meta.inputMode === 'swipe'
    && Object.values(spec.templates).some(x => x.role === 'hazard' && x.label === '老闆'));
}

// 負向：導演本缺 cast 標籤 -> 錯誤（重問），不冒充；URL/HTML 清除
t('sheet missing cast label rejected', normalizeSheet(sheetFor([{ emoji: '⭐' }, { label: 'x', emoji: '⭐' }]), 'catch-collect').sheet === null);
t('sheet not object rejected', normalizeSheet('爛', 'catch-collect').sheet === null);
{
  const s = normalizeSheet({ ...sheetFor(casts['catch-collect']), title: '看 https://evil.example <b>' }, 'catch-collect').sheet;
  t('sheet URL/HTML stripped', s && !JSON.stringify(s).includes('evil.example') && !s.title.includes('<'));
}
// 確定性：同導演本同 spec
t('compiler deterministic',
  JSON.stringify(compile('shield-protect', casts['shield-protect']))
  === JSON.stringify(compile('shield-protect', casts['shield-protect'])));

// 檢查回饋修復：關係斷言/否定/一般化/禁用字串/裸導演本
t('cast swap blocked by evidence', normalizeSheet(sheetFor([{label:'星星',emoji:'⭐'},{label:'月亮',emoji:'🌕'}]),'shield-protect','讓月亮掉下來，但不要砸到貓').sheet===null);
t('cast evidence ok', !!normalizeSheet(sheetFor([{label:'月亮',emoji:'🌕'},{label:'星星',emoji:'⭐'}]),'shield-protect','讓月亮掉下來，但不要砸到貓').sheet);
t('negation not shelter', assignSkeleton('不要躲了正面對決','auto')!=='shelter-escape');
t('generalize umbrella protect', assignSkeleton('幫小貓撐傘不要淋雨','auto')==='shield-protect');
t('generalize closet hide', assignSkeleton('想鑽進衣櫃躲起來','auto')==='shelter-escape');
t('generalize confess', assignSkeleton('想跟女友坦白','auto')==='say-it');
t('whack mosquito', assignSkeleton('打蚊子','auto')==='whack-lives');
t('tired not say-it', assignSkeleton('今天好累想睡覺','auto')!=='say-it');
t('bare sheet rejected', normalizeSheet({cast:[{label:'罐頭',emoji:'🥫'},{label:'辣椒',emoji:'🌶️'}]},'catch-collect','接罐頭').sheet===null);
{
  const sh=normalizeSheet({...sheetFor(casts['catch-collect']),title:'javascript:alert(1) www.evil.com'},'catch-collect','接罐頭').sheet;
  t('javascript/domain stripped or sheet rejected', !sh || (!JSON.stringify(sh).includes('javascript:') && !JSON.stringify(sh).includes('evil.com')));
}
t('startAtMs spawner + once mutation present', (()=>{const sp=compile('shield-protect',casts['shield-protect']);return sp.spawners.some(x=>x.startAtMs===700)&&sp.rules.some(r=>r.once===true)})());
t('difficulty scales spawners', (()=>{const a=compileDirector(normalizeSheet(sheetFor(casts['catch-collect']),'catch-collect').sheet,'catch-collect',{difficulty:90});const b=compileDirector(normalizeSheet(sheetFor(casts['catch-collect']),'catch-collect').sheet,'catch-collect',{difficulty:10});return a.spawners[0].everyMs<b.spawners[0].everyMs})());

console.log(`\n${pass} pass, ${fail} fail`);
console.log(fail ? 'FAILURES ' + fail : 'ALL PASS');
process.exit(fail ? 1 : 0);
