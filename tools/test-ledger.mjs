// 自抓 vs 被抓帳本閘門：每筆要有日期/標題/誰先抓/嚴重度/處置/證據，假帳擋下。
import { readFileSync } from 'node:fs';
import assert from 'node:assert';

const d = JSON.parse(readFileSync(new URL('../ledger/data.json', import.meta.url), 'utf8'));
assert.ok(d.updated, 'missing updated');
assert.ok(d.rule && d.rule.includes('5'), 'rule must state the 5-release bar');
assert.ok(Array.isArray(d.entries) && d.entries.length > 0, 'entries empty');

let self = 0, user = 0;
for (const e of d.entries) {
  assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/, `bad date: ${e.title}`);
  assert.ok(e.title && e.title.length >= 6, 'title too short');
  assert.ok(['self', 'user'].includes(e.caught_by), `bad caught_by: ${e.title}`);
  assert.ok(['medium', 'high', 'critical'].includes(e.severity), `bad severity: ${e.title}`);
  assert.ok(e.fix && e.fix.length >= 6, `missing fix: ${e.title}`);
  assert.ok(e.evidence && e.evidence.length >= 6, `missing evidence: ${e.title}`);
  if (e.caught_by === 'self') self++; else user++;
}
// 誠實下限：帳本誕生時人類先抓遠多於自抓，不准灌水洗白。
assert.ok(user > self, `ledger whitewashed? user=${user} self=${self}`);
// 帳本不存在還說看帳本那筆不准刪。
assert.ok(d.entries.some(e => e.title.includes('帳本還沒建')), 'shame entry deleted');

const html = readFileSync(new URL('../ledger/index.html', import.meta.url), 'utf8');
assert.ok(html.includes('data.json'), 'page must read data.json');
assert.ok(html.includes('自抓 vs 被抓'), 'page title missing');

console.log(`test-ledger ALL PASS (self=${self} user=${user} total=${d.entries.length})`);
