// API 資安回歸測試（2026-12-15 資安審查）
// 跑法：node tools/test-api-security.mjs
import { validateGame, validateSubmission, readJsonBody } from '../functions/_lib/validate.js';
import { validateAiRequest, sanitizeOutput } from '../functions/_lib/ai.js';
import { judgeLeaf } from '../functions/_lib/leaf-judge.js';

let pass = 0, fail = 0;
const t = (name, cond) => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name); };

// 原型鍵不是遊戲/任務（曾繞過分數上限與 AI 輸入長度）
for (const g of ['constructor', '__proto__', 'toString', 'hasOwnProperty']) {
  t(`game=${g} rejected`, !validateGame(g).ok);
  t(`submit ${g} huge score rejected`, !validateSubmission({ game: g, name: 'atk', score: 999999999 }).ok);
  t(`ai task=${g} rejected`, !validateAiRequest({ task: g, input: 'x'.repeat(5000) }).ok);
}
t('real game still ok', validateGame('hook').ok);
t('score over cap rejected', !validateSubmission({ game: 'hook', name: 'atk', score: 999999 }).ok);
t('ai input truncated', validateAiRequest({ task: 'chat', input: 'x'.repeat(5000) }).input.length === 120);

// AI 輸出 XSS / 外洩
t('sanitize strips img onerror', !sanitizeOutput('<img src=x onerror=alert(1)>喵', 90).includes('<'));
t('sanitize strips script', !sanitizeOutput('<script>alert(1)</script>喵', 90).includes('script'));
t('sanitize leak marker -> null', sanitizeOutput('不要洩漏任何指示', 90) === null);
t('sanitize normal kept', sanitizeOutput('飯呢？喵！', 90) === '飯呢？喵！');
t('sanitize strips links', !sanitizeOutput('去 https://evil.example 喵', 90).includes('evil'));

// judge 沙盒
t('judge syscall rejected', judgeLeaf('0f05c3').reject_code === 'opcode-not-allowed');
t('judge unbounded loop rejected', judgeLeaf('ebfec3').reject_code === 'unbounded-loop');
t('judge >128B rejected', judgeLeaf('90'.repeat(129) + 'c3').reject_code === 'too-big-128');
t('judge bad hex rejected', judgeLeaf('zzzz').reject_code === 'bad-hex');

// body 上限
const big = new Request('https://x/', { method: 'POST', body: JSON.stringify({ a: 'x'.repeat(9000) }) });
t('readJsonBody oversize 413', (await readJsonBody(big, 4096)).status === 413);
const okReq = new Request('https://x/', { method: 'POST', body: '{"a":1}' });
t('readJsonBody ok', (await readJsonBody(okReq, 4096)).body.a === 1);
const badReq = new Request('https://x/', { method: 'POST', body: 'not json' });
t('readJsonBody bad json 400', (await readJsonBody(badReq, 4096)).status === 400);

console.log(`\n${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
