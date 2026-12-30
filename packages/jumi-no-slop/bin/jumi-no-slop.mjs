#!/usr/bin/env node
// Anti-AI-slop brief gate (JS port of Jumi Games' tools/slop_gate.py core).
// Blocks a shipped piece unless all four pillars are present AND substantive:
//  1. exclusive_material: real photo/data/event/recording only you have
//  2. replaceability_test: swap the subject — it must NOT still work
//  3. evidence: >=1 concrete https link or existing path
//  4. checker: someone who is not the owner recorded PASS with notes
// Usage: npx jumi-no-slop brief.json   (exit 1 = blocked)
import { existsSync, readFileSync } from 'node:fs';

const TYPES = ['post', 'report', 'video', 'game', 'code'];
const KINDS = ['real-photo', 'real-data', 'real-event', 'real-recording'];
const GENERIC = ['believe in yourself', 'never give up', 'dream big', 'hustle harder',
  'you got this', 'positive vibes', 'new day new me', '相信自己', '永不放棄', '正能量', '勇敢追夢'];
const NO_EVENT = ['no new events', 'nothing happened', 'empty chairs', '沒有新事件', '無事發生', '空椅子'];
const PLACEHOLDER = /\bTBD\b|lorem ipsum|待填|placeholder text/i;
const s = (v) => (typeof v === 'string' ? v.trim() : '');

function terms(text) {
  const out = new Set((text.match(/[A-Za-z][A-Za-z0-9_-]{3,}/g) || []).map((w) => w.toLowerCase()));
  for (const run of text.match(/[一-鿿]{2,}/g) || [])
    for (let i = 0; i < run.length - 1; i++) out.add(run.slice(i, i + 2));
  return out;
}
const overlap = (a, b) => [...terms(a)].filter((t) => terms(b).has(t));

function concreteRef(ref) {
  ref = s(ref);
  if (!ref || PLACEHOLDER.test(ref)) return false;
  if (ref.startsWith('https://')) {
    const host = ref.slice(8).split('/')[0].toLowerCase();
    return !!host && !['example.', 'placeholder', 'localhost', 'your-'].some((b) => host.includes(b));
  }
  return existsSync(ref.replace(/:\d+$/, ''));
}

export function validateBrief(b) {
  const errs = [];
  if (!b || typeof b !== 'object' || Array.isArray(b)) return ['brief is not a JSON object'];
  if (!TYPES.includes(s(b.type))) errs.push(`type must be one of ${TYPES.join('|')}`);
  if (!s(b.title)) errs.push('title required');
  if (!s(b.owner)) errs.push('owner required');

  const em = b.exclusive_material || {};
  if (!KINDS.includes(s(em.kind))) errs.push(`exclusive_material.kind must be one of ${KINDS.join('|')}`);
  if (s(em.description).length < 16) errs.push('exclusive_material.description >=16 chars, concrete');
  if (!concreteRef(em.source)) errs.push('exclusive_material.source must be a real https URL or existing path');

  const rt = b.replaceability_test || {};
  if (!s(rt.swap_subject)) errs.push('replaceability_test.swap_subject required');
  if (rt.still_works !== false) errs.push('replaceability_test.still_works must be explicitly false (else it is slop)');
  if (s(rt.why_not).length < 24) errs.push('replaceability_test.why_not >=24 chars');
  else if (!overlap(s(rt.why_not), s(em.description)).length)
    errs.push('why_not must name the exclusive anchor (share concrete terms with the material)');

  const ev = Array.isArray(b.evidence) ? b.evidence : [];
  if (!ev.length || !ev.some((e) => concreteRef(e?.url || e)))
    errs.push('evidence needs >=1 concrete https link or existing path');

  const ck = b.checker || {};
  if (s(ck.slop_verdict) !== 'PASS') errs.push('checker.slop_verdict must be PASS');
  if (!s(ck.by) || s(ck.by) === s(b.owner)) errs.push('checker.by must be someone who is not the owner');
  if (s(ck.notes).length < 12) errs.push('checker.notes >=12 chars: what was actually checked');

  const text = JSON.stringify(b).toLowerCase();
  if (b.type === 'post' && GENERIC.some((p) => text.includes(p))) errs.push('generic motivational filler detected');
  if (b.type === 'report' && NO_EVENT.some((p) => text.includes(p))) errs.push('event-less report: no real event, do not ship');
  if (b.type === 'video') {
    const shots = Array.isArray(b.storyboard) ? b.storyboard : [];
    if (shots.length < 3 || shots.some((sh) => !s(sh?.visual) || !s(sh?.audio)))
      errs.push('video needs storyboard >=3 shots, every shot visual AND audio (silent = fail)');
  }
  if (b.type === 'game') {
    const m = b.mechanic || {};
    if (!s(m.classic_verb) || !s(m.decision) || !s(m.fail_state))
      errs.push('game mechanic needs classic_verb + decision + fail_state');
  }
  if (b.type === 'code' && b.is_mock !== false) errs.push('code brief must declare is_mock: false');
  return errs;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const file = process.argv[2];
  if (!file) { console.error('usage: jumi-no-slop <brief.json>'); process.exit(2); }
  let brief;
  try { brief = JSON.parse(readFileSync(file, 'utf8')); }
  catch (e) { console.error(`FAIL: cannot read brief: ${e.message}`); process.exit(1); }
  const errs = validateBrief(brief);
  if (errs.length) {
    console.error('SLOP GATE FAIL — blocked:');
    for (const e of errs) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('SLOP GATE PASS');
}
