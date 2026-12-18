// 一次性清理：刪除 2026-12-18 P0 驗證時部署空窗灌入的測試假分，刪完即移除本檔。
import { jsonResponse } from '../_lib/validate.js';
export async function onRequestPost({ env }) {
  const r = await env.DB.prepare(
    "DELETE FROM scores WHERE game='hook' AND name='forge' AND score=999"
  ).run();
  return jsonResponse({ ok: true, changes: r.meta?.changes ?? null });
}
