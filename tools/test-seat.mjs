// 《全網只有一個博愛座》純函數 + 退化策略檢查
import assert from 'node:assert';
import { auntieDelay, riskNext10, cleanName, AUNTIE_MIN, AUNTIE_MAX } from '../functions/api/seat.js';

// 阿嬤到站：範圍、單調、分布中位數合理（不是 3 秒必死也不是永遠不來）
assert.equal(auntieDelay(0), AUNTIE_MIN);
assert.ok(auntieDelay(0.999999) <= AUNTIE_MAX);
let prev = -1;
for (let i = 0; i <= 100; i++) {
  const d = auntieDelay(i / 101);
  assert.ok(d >= prev && d >= AUNTIE_MIN && d <= AUNTIE_MAX, `delay ${d}`);
  prev = d;
}
const median = auntieDelay(0.5);
assert.ok(median >= 45 && median <= 110, `median ${median}`);

// 風險：越坐越危險（危險率上升），開局不嚇人、久坐真的怕
assert.ok(riskNext10(0) < 0.02, `risk0 ${riskNext10(0)}`);
let pr = -1;
for (const t of [0, 15, 30, 60, 90, 120, 180]) {
  const r = riskNext10(t);
  assert.ok(r >= pr && r < 1, `risk ${t} ${r}`);
  pr = r;
}
assert.ok(riskNext10(120) > riskNext10(30) * 1.5, 'hazard must rise');

// 退化策略：坐 1 秒就站只能拿 1 秒，刷不了榜首（榜看單局最佳）
assert.ok(1 < median, 'instant-stand cannot beat a real sit');

// 名字清理
assert.equal(cleanName('  阿貓 ').name, '阿貓');
assert.equal(cleanName('').ok, false);
assert.equal(cleanName('https://x.example').ok, false);
assert.equal(cleanName('x'.repeat(17)).ok, false);

console.log(`test-seat ALL PASS (auntie median=${median}s risk30=${riskNext10(30).toFixed(3)} risk120=${riskNext10(120).toFixed(3)})`);
