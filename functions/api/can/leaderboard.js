// GET /api/can/leaderboard                                  → 全域前 20 名已結束局（舊行為，相容）
// GET /api/can/leaderboard?mode=daily&date=today|YYYY-MM-DD&group=llm-agent
//   → 分榜：每名取前 3 局完成局最佳，附 seed_hash 承諾（翻日後附真 seed 可驗證）
import {
  ensureCanTables, leaderboard, dailySeedInfo, cleanGroup, CAN_GROUPS, taipeiToday,
  jsonResponse, errorResponse,
} from '../../_lib/can-store.js';

export async function onRequestGet({ request, env }) {
  if (!env.DB) return errorResponse(503, 'db_not_bound', '貓還沒醒，晚點再來，喵。');
  await ensureCanTables(env.DB);
  const q = new URL(request.url).searchParams;
  const mode = q.get('mode'), groupRaw = q.get('group');
  let date = q.get('date');
  if (!mode && !groupRaw && !date) {
    return jsonResponse({ ok: true, game: 'foggy-can', leaderboard: await leaderboard(env.DB) });
  }
  if (mode && mode !== 'daily' && mode !== 'free') {
    return errorResponse(400, 'bad_mode', 'mode 只能是 daily 或 free，喵。');
  }
  const group = groupRaw ? cleanGroup(groupRaw) : null;
  if (groupRaw && !group) {
    return errorResponse(400, 'bad_group', `group 只能是 ${CAN_GROUPS.join('/')}，喵。`);
  }
  if (date === 'today' || (mode === 'daily' && !date)) date = taipeiToday();
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return errorResponse(400, 'bad_date', 'date 要是 today 或 YYYY-MM-DD，喵。');
  }
  if (date) { // 格式對但不存在的日期 (2026-02-30) 也擋, 不回一張假空榜
    const [y, m, d] = date.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
      return errorResponse(400, 'bad_date', 'date 不是真實日期，喵。');
    }
  }
  const board = await leaderboard(env.DB, 20, { mode, date, group });
  const out = { ok: true, game: 'foggy-can', mode: mode || null,
    date_taipei: date || null, group: group || null, leaderboard: board };
  if (mode === 'daily' && date) out.daily_seed = await dailySeedInfo(env.DB, date);
  return jsonResponse(out);
}
