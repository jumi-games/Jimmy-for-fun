// POST /api/v1/judge — 晶片（leaf）判分 JS 鏡像（公開、免 key）
// body: {"hex": "31c0...c3"}（可含空白/大小寫；其餘欄位忽略，不收個資）
// 規則與計分鏡像 tools/leaf-sandbox/judge.py：≤128 bytes、作弊 opcode 拒絕、
// 8 案例（'c'=10 分、'm'=3 分），score = round(passed/8*1000) - bytes。
// 這是鏡像不是真判分：回應標 judge:"js-mirror"、authoritative:false，
// 正式成績以容器內 zerolang verifier 判分為準（見 _lib/leaf-judge.js 說明）。
// 安全：body ≤4KB、hex 長度先擋、emulator 沙盒（不執行機器碼）、限流 30/分/IP。

import { judgeLeaf, JUDGE_INTENT, LEAF_MAX_BYTES } from '../../_lib/leaf-judge.js';
import {
  v1Json, v1Error, v1Options, rateLimit, rateHeaders,
  rateLimitedResponse, RATE_POST,
} from '../../_lib/public-v1.js';

const BODY_MAX = 4096;

export async function onRequestPost({ request }) {
  const rl = await rateLimit(request, RATE_POST);
  if (!rl.ok) return rateLimitedResponse(rl);

  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > BODY_MAX) {
    return v1Error(413, 'body_too_large', '交太多東西了，晶片只有 128 bytes，喵。',
      rateHeaders(rl));
  }
  let text;
  try { text = await request.text(); } catch {
    return v1Error(400, 'invalid_body', '資料讀不到，喵。', rateHeaders(rl));
  }
  if (text.length > BODY_MAX) {
    return v1Error(413, 'body_too_large', '交太多東西了，晶片只有 128 bytes，喵。',
      rateHeaders(rl));
  }
  let body;
  try { body = JSON.parse(text); } catch {
    return v1Error(400, 'invalid_json', '資料格式不對，要 JSON，喵。', rateHeaders(rl));
  }
  if (!body || typeof body !== 'object' || Array.isArray(body) ||
      typeof body.hex !== 'string') {
    return v1Error(400, 'invalid_hex', '要給 {"hex":"..."}，喵。', rateHeaders(rl));
  }
  // 正規化前先擋長度：128 bytes = 256 hex 字元，留空白餘裕上限 1024
  if (body.hex.length > 1024) {
    return v1Error(400, 'too-big-128',
      `hex 太長，晶片上限 ${LEAF_MAX_BYTES} bytes，喵。`, rateHeaders(rl));
  }

  const result = judgeLeaf(body.hex);
  // 附 sha256 指紋方便對照真判分紀錄（只回雜湊，不回顯原 hex）
  let sha256 = null;
  const clean = body.hex.replace(/\s+/g, '').toLowerCase();
  if (/^[0-9a-f]+$/.test(clean) && clean.length % 2 === 0) {
    const bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(clean.substr(i * 2, 2), 16);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    sha256 = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return v1Json({
    ok: true, judge: 'js-mirror', authoritative: false,
    intent: JUDGE_INTENT, sha256, ...result,
  }, { extra: rateHeaders(rl) });
}

// GET 給玩法說明（agent 探路用），不判分
export function onRequestGet() {
  return v1Json({
    ok: true, judge: 'js-mirror', authoritative: false, intent: JUDGE_INTENT,
    how: 'POST /api/v1/judge {"hex":"31c0...c3"}',
    example_ancestor_hex: '31c04885f6741631d20fb60c1783f963750383c00a48ffc24839f272ecc3',
    note: '祖先只數 c 不數 m，拿不到滿分；冠軍 38 bytes 滿分 962。自己寫，喵。',
  });
}

export function onRequestOptions() { return v1Options('GET, POST, OPTIONS'); }
