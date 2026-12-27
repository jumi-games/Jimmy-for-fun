#!/usr/bin/env node
// 陌生人測試分類檢查（2026-12-27）：每款 approved 投稿必須在
// factory/classification.json 有分類，否則 exit 2 擋審核巡邏結案。
// kind=game：真人三秒看懂 + 結算看得懂（兩項皆 true）。
// kind=message：寫給焗米的信，必須有誠實標籤 label，工廠頁降最後、首頁不進探索席。
// 用法：node tools/factory-stranger-check.mjs [--list <fixture.json>] [--classification <path>]
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const argVal = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const SELF_TEST = new Set(['pipeline-test', 'jumi-skill-test']);

let games;
const listFile = argVal('--list');
if (listFile) {
  games = JSON.parse(await readFile(listFile, 'utf8')).games || [];
} else {
  const r = await fetch('https://jumi-games.pages.dev/api/ugc/list?limit=50');
  if (!r.ok) { console.error('FAIL list HTTP ' + r.status); process.exit(2); }
  games = (await r.json()).games || [];
}
games = games.filter(g => g && g.id && !SELF_TEST.has(g.author));

const clsPath = argVal('--classification') || path.join(root, 'factory/classification.json');
const classification = JSON.parse(await readFile(clsPath, 'utf8'));

const problems = [];
for (const g of games) {
  const c = classification[g.id];
  if (!c) { problems.push(`${g.id}《${g.title}》未做陌生人測試分類`); continue; }
  const s = c.stranger || {};
  if (c.kind === 'game') {
    if (s.first_3s !== true || s.settlement !== true)
      problems.push(`${g.id}《${g.title}》標 game 但陌生人測試未全過（first_3s=${s.first_3s}, settlement=${s.settlement}），應改 message`);
  } else if (c.kind === 'message') {
    if (!c.label) problems.push(`${g.id}《${g.title}》標 message 但缺誠實標籤 label`);
    if (s.first_3s === true && s.settlement === true)
      problems.push(`${g.id}《${g.title}》陌生人測試全過卻標 message，應改 game`);
  } else {
    problems.push(`${g.id}《${g.title}》kind 不合法：${c.kind}`);
  }
  if (c.reviewed_version != null && g.version != null && c.reviewed_version < g.version)
    problems.push(`${g.id}《${g.title}》已升版 v${g.version}，分類只審到 v${c.reviewed_version}，需重做陌生人測試`);
}
if (problems.length) {
  console.error('FAIL 陌生人測試分類未齊：');
  problems.forEach(p => console.error(' - ' + p));
  process.exit(2);
}
const msg = games.filter(g => classification[g.id].kind === 'message').length;
console.log(`PASS stranger-check ${games.length}/${games.length} 已分類（game ${games.length - msg}、message ${msg}）`);
