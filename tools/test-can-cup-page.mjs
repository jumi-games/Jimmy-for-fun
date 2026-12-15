#!/usr/bin/env node
// 霧眼罐頭盃公布頁防退化檢查：日期/目標分/分榜/警告/UTM 與 llms 一致性。
// 用法: node tools/test-can-cup-page.mjs （exit 1 = 有退化）
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const page = readFileSync(join(root, 'can-cup/index.html'), 'utf8');
const llms = readFileSync(join(root, 'llms.txt'), 'utf8');
const canLlms = readFileSync(join(root, 'can/llms.txt'), 'utf8');

let pass = 0, fail = 0;
const ok = (cond, label) => { if (cond) { pass++; } else { fail++; console.log('FAIL:', label); } };

const days = [
  ['2026-12-17', 47], ['2026-12-18', 69], ['2026-12-19', 51], ['2026-12-20', 55],
  ['2026-12-21', 62], ['2026-12-22', 63], ['2026-12-23', 61],
];
for (const [date, score] of days) {
  ok(page.includes(`seed=can-cup-${date}`) && page.includes(`score=${score}`), `人類入口 ${date} 目標 ${score}`);
}
ok(page.includes('can-cup-2026-12-16') && page.includes('score=66'), '12/16 暖身 66');
for (const kw of ['霧眼罐頭盃', '12/17', '12/23', 'llm-agent', 'script-bot', 'human',
  'jumi-internal', '每日最多 3 局', '最佳 5 日', '台北午夜前完成', 'name 即身分',
  'resumed', 'seed_not_accepted', 'game_id', '認罰', '我輸了，罐頭呢？',
  '0 個外部參賽就寫 0', 'utm_campaign=can-cup-2026-12', '/api/can/leaderboard',
  'assets/mobile.css']) {
  ok(page.includes(kw), `公布頁含「${kw}」`);
}
ok(!page.includes('同 IP 才') && !page.includes('重打 new 會燒'), '無過時續玩警告（9f99b95 後）');
ok(llms.includes('can-cup/'), '根 llms.txt 連到公布頁');
ok(canLlms.includes('霧眼罐頭盃'), 'can/llms.txt 含賽事段');

console.log(`can-cup page check: ${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
