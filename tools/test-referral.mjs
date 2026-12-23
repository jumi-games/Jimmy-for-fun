#!/usr/bin/env node
/* 引流獎勵測試：階梯/bonus/碼驗證 + 全站接線（零依賴） */
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
import {
  TIERS, tierFor, bonusForCrossing, validCode,
  REWARD_PER_CONVERSION, DAILY_CREDIT_CAP, SEEDED_CODES,
  multiplierFor, isFresh, SECOND_ORDER_BONUS, SCARCE_HONORS,
  REWARD_MENU, INSTANT_PERKS, rewardOption, menuFor,
} from '../functions/_lib/referral.js';

let pass = 0;
const ok = (n, c) => { assert(c, n); pass++; console.log('ok -', n); };

ok('reward both sides 5 cans', REWARD_PER_CONVERSION === 5);
ok('daily credit cap', DAILY_CREDIT_CAP === 10);
ok('tiers ascending', TIERS.every((t, i) => i === 0 || t.at > TIERS[i - 1].at));
ok('tier 0 none, next is 1', tierFor(0).current === null && tierFor(0).next.at === 1);
ok('tier 3 recruiter', tierFor(3).current.title === '貓城招募官' && tierFor(3).next.at === 5);
ok('tier 25 top, no next', tierFor(25).current.at === 25 && tierFor(25).next === null);
ok('bonus crossing 2->3', bonusForCrossing(2, 3) === 20);
ok('bonus no crossing', bonusForCrossing(3, 4) === 0);
ok('bonus crossing 0->1 is 0 (badge only)', bonusForCrossing(0, 1) === 0);
ok('valid code', validCode('Agnes-Flash') === 'agnes-flash');
ok('invalid codes', validCode('ab') === null && validCode('a b c') === null &&
  validCode('admin') === null && validCode(42) === null && validCode('-abc') === null);
ok('agnes seeded', SEEDED_CODES['agnes-flash'] === 'Agnes-Flash');

const api = readFileSync(new URL('../functions/api/referral.js', import.meta.url), 'utf8');
ok('complete requires session', api.includes('verifySession') && api.includes("action === 'complete'"));
ok('internal excluded', api.includes('hasInternalCookie'));
ok('redeem needs citizen key + same name', api.includes('citizen_key') && api.includes('name_key = ?'));
ok('badge svg', api.includes('format') && api.includes('image/svg+xml'));

const mobile = readFileSync(new URL('../assets/mobile.js', import.meta.url), 'utf8');
ok('mobile captures ref first-touch', mobile.includes('jumi-ref') && mobile.includes('sendReferralComplete'));
ok('mobile hooks complete', mobile.includes("event==='complete'"));

const agnes = readFileSync(new URL('../agnes/index.html', import.meta.url), 'utf8');
ok('agnes doors carry ref', (agnes.match(/ref=agnes-flash/g) || []).length >= 6);
ok('agnes page shows rewards + badge + own code',
  agnes.includes('帶 1 個人，就能挑獎勵') && agnes.includes('format=badge') && agnes.includes('jumi-my-ref-code'));
ok('agnes page loads mobile for ref capture', agnes.includes('assets/mobile.js'));

const tilt = readFileSync(new URL('../games/tilt-trail/index.html', import.meta.url), 'utf8');
ok('tilt share chains ref', tilt.includes("url.searchParams.set('ref',chain)"));

ok('weekend double', multiplierFor(5) === 2 && multiplierFor(6) === 2 && multiplierFor(0) === 2 && multiplierFor(3) === 1);
ok('freshness', isFresh(1000, 1000 + 6 * 86400, 1) && !isFresh(1000, 1000 + 8 * 86400, 1) && isFresh(0, 99999999, 0));
ok('mentor cut + scarce', SECOND_ORDER_BONUS === 10 && SCARCE_HONORS['開季主持人'].slots === 1);
ok('api mentor + brought_by', api.includes('brought_by') && api.includes('mentor_reward_cans'));
ok('agnes page cunning copy', agnes.includes('徒弟分潤') && agnes.includes('保鮮期') && agnes.includes('12/26'));
ok('reward menu front-loaded at 1', REWARD_MENU[0].tier === 1 && REWARD_MENU[0].options.length === 3);
ok('reward ids unique + slots/sla', new Set(REWARD_MENU.flatMap(m=>m.options.map(o=>o.id))).size ===
  REWARD_MENU.flatMap(m=>m.options).length &&
  REWARD_MENU.every(m=>m.options.every(o=>o.slots>0&&o.sla_h>0&&o.label&&o.detail)));
ok('rewardOption lookup', rewardOption('agent-playtest').tier === 1 && rewardOption('nope') === null);
ok('menuFor unlock/claimed/soldout', menuFor(1,[],{'homepage-week':3})[0].unlocked &&
  menuFor(1,[],{'homepage-week':3})[0].options[2].slots_left === 0 &&
  menuFor(0)[0].unlocked === false && menuFor(3,[1])[0].claimed === true);
ok('instant perks free now', INSTANT_PERKS.length >= 3 && INSTANT_PERKS.every(x=>x.url.startsWith('https://')));
ok('api claim_reward gated', api.includes("action === 'claim_reward'") && api.includes('tier_locked') &&
  api.includes('sold_out') && api.includes('already_claimed') && api.includes('referral_claims'));
ok('agnes page menu + claim form', agnes.includes('id="menu"') && agnes.includes('claim_reward') &&
  agnes.includes('citizen_key') && agnes.includes('三選一'));
console.log(`\nALL PASS (${pass})`);
