#!/usr/bin/env bash
# 焗米一鍵部署檢查：count + sweep + verify + 效能預算 + 線上健康
# 用法:
#   tools/deploy_check.sh                 # 全部（含線上）
#   tools/deploy_check.sh --offline       # 只查本機
#   tools/deploy_check.sh --offline --quick # 本機快速版（內建 sweep，pre-push 用這個；全掃 ci_check 約 60 秒）
#   tools/deploy_check.sh --online-only   # 只查線上
#   tools/deploy_check.sh --strict-online # 線上 count 與本機不一致也算 FAIL
# 環境變數:
#   JUMI_BASE_URL        線上站台（預設 https://jumi-games.pages.dev）
#   DEPLOY_CHECK_NO_CI=1 跳過 tools/ci_check.py，改用內建 sweep
# 結束碼: 0=全過（WARN 不擋）, 1=有 FAIL, 2=用法錯誤
set -u
cd "$(dirname "$0")/.." || exit 2
ROOT="$(pwd)"
BASE="${JUMI_BASE_URL:-https://jumi-games.pages.dev}"
OFFLINE=0; ONLINE_ONLY=0; STRICT_ONLINE=0; QUICK=0
for a in "$@"; do
  case "$a" in
    --offline) OFFLINE=1 ;;
    --online-only) ONLINE_ONLY=1 ;;
    --strict-online) STRICT_ONLINE=1 ;;
    --quick) QUICK=1 ;;
    -h|--help) sed -n '2,12p' "$0"; exit 0 ;;
    *) echo "unknown arg: $a (try --help)" >&2; exit 2 ;;
  esac
done

PASS=0; WARN=0; FAIL=0
ok()   { PASS=$((PASS+1)); echo "  PASS $*"; }
warn() { WARN=$((WARN+1)); echo "  WARN $*"; }
fail() { FAIL=$((FAIL+1)); echo "  FAIL $*"; }
sect() { echo; echo "== $* =="; }

TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT

if [ "$ONLINE_ONLY" -eq 0 ]; then
sect "count（作品數單一真相）"
python3 - "$TMP/count.txt" <<'PY'
import json, pathlib, sys
root = pathlib.Path('.')
zh = (root/'index.html').read_text(errors='ignore').count('class="card')
en = (root/'en/index.html').read_text(errors='ignore').count('class="card')
games = len([d for d in (root/'games').iterdir() if d.is_dir()])
try:
    c = json.loads((root/'count.json').read_text())
    works, en_cards = c.get('works'), c.get('en_cards')
except Exception as e:
    works, en_cards = None, None
    print(f"count.json unreadable: {e}")
pathlib.Path(sys.argv[1]).write_text(f"{zh} {en} {games} {works}\n")
print(f"index cards={zh} en cards={en} games dirs={games} count.json works={works} en_cards={en_cards}")
sys.exit(0 if (zh == works and en == en_cards and zh > 0) else 1)  # en 是子集,口徑同 ci_check:works=zh卡,en_cards=en卡
PY
if [ $? -eq 0 ]; then ok "count.json 與中英首頁卡片數一致"; else
  fail "count 不一致 — 先跑 python3 tools/sync_count.py 再檢查"; fi
read -r LOCAL_WORKS _ _ _ < "$TMP/count.txt" 2>/dev/null || LOCAL_WORKS="?"

sect "discovery（sitemap/feeds 同步，2026-12-24 一天紅兩次的根因）"
python3 - <<'PY'
import json, pathlib, re, subprocess, sys
root = pathlib.Path('.')
sitemap = (root/'sitemap.xml').read_text(errors='ignore')
locs = re.findall(r'<loc>([^<]+)</loc>', sitemap)
try:
    feed_items = len(json.loads((root/'feed.json').read_text()).get('items', []))
except Exception:
    feed_items = -1
tracked = subprocess.run(['git', 'ls-files'], capture_output=True, text=True).stdout.splitlines()
missing = [p for p in tracked
           if re.fullmatch(r'(games|comics)/[^/]+/index\.html', p)
           and f"https://jumi-games.pages.dev/{p[:-len('index.html')]}" not in locs]
print(f"sitemap urls={len(locs)} feed items={feed_items} tracked pages missing from sitemap={missing}")
sys.exit(0 if (len(locs) == feed_items and not missing) else 1)
PY
if [ $? -eq 0 ]; then ok "sitemap 與 feeds 一致、已追蹤頁面都在 sitemap"; else
  fail "discovery 漏同步 — 跑 python3 tools/sync_discovery.py 後把 count/sitemap/feeds 一起 commit"; fi

sect "sweep（全站掃描）"
if [ -f tools/ci_check.py ] && [ "${DEPLOY_CHECK_NO_CI:-0}" != "1" ] && [ "$QUICK" -eq 0 ]; then
  if python3 tools/ci_check.py > "$TMP/ci.txt" 2>&1; then
    ok "tools/ci_check.py 全過"; tail -n 5 "$TMP/ci.txt" | sed 's/^/    /'
  else
    fail "tools/ci_check.py 有 ERROR（下方末 30 行）"; tail -n 30 "$TMP/ci.txt" | sed 's/^/    /'
  fi
else
  # 內建後備 sweep（tools/deploy_sweep.py）：本地 src/href 是否指到不存在的
  # 檔案。Pages Function 路由（/api/stats、../api/v1/assets、
  # /factory/author/<code> 這類動態段）查 functions/ 路由表，不當斷鏈；
  # 但沒有 function 撐的 /api/nope 仍是 BROKEN，不整段跳過 /api/*。
  # JS 字串拼接前綴（href="/factory/author/'+code）只驗證能補完成真路由/路徑。
  python3 tools/deploy_sweep.py
  if [ $? -eq 0 ]; then ok "內建 sweep：無斷掉的本地引用"; else fail "內建 sweep：有斷掉的本地引用（見上）"; fi
fi

sect "verify（結構與語法）"
python3 - <<'PY'
import json, pathlib, sys
bad = []
for f in ['count.json', 'manifest.webmanifest', 'harness.json']:
    try: json.loads(pathlib.Path(f).read_text())
    except Exception as e: bad.append(f"{f}: {e}")
missing = [str(d) for d in sorted(pathlib.Path('games').iterdir())
           if d.is_dir() and not (d/'index.html').exists()]
print(f"json files=3 bad={len(bad)} games missing index.html={len(missing)}")
for b in bad + missing: print("BAD", b)
sys.exit(1 if bad or missing else 0)
PY
if [ $? -eq 0 ]; then ok "JSON 合法、每款遊戲都有 index.html"; else fail "JSON 或遊戲入口有問題（見上）"; fi

if command -v node >/dev/null 2>&1; then
  JS_FAIL=0; JS_N=0
  for f in sw.js assets/*.js functions/api/*.js functions/_lib/*.js; do
    [ -f "$f" ] || continue
    case "$f" in *.min.js) continue ;; esac
    JS_N=$((JS_N+1))
    node --check "$f" >/dev/null 2>"$TMP/js.err" || { JS_FAIL=$((JS_FAIL+1)); echo "    JS syntax FAIL: $f"; head -n 3 "$TMP/js.err" | sed 's/^/      /'; }
  done
  if [ "$JS_FAIL" -eq 0 ]; then ok "JS 語法 $JS_N 檔全過（vendor *.min.js 除外）"; else fail "JS 語法 $JS_FAIL/$JS_N 檔有錯"; fi
else
  warn "找不到 node，跳過 JS 語法檢查"
fi

sect "效能預算（詳見 PERF-BUDGET.md）"
python3 - <<'PY'
import pathlib, subprocess, sys
try:
    files = [f for f in subprocess.check_output(
        ['git','ls-files','-z'], text=True).split('\0') if f]
except Exception:
    files = [str(p) for p in pathlib.Path('.').rglob('*')
             if p.is_file() and '.git' not in p.parts]
sizes = {f: pathlib.Path(f).stat().st_size for f in files if pathlib.Path(f).exists()}
total = sum(sizes.values())
print(f"tracked files={len(sizes)} total={total/1048576:.2f} MiB")
for f, s in sorted(sizes.items(), key=lambda x: -x[1])[:5]:
    print(f"  largest {s/1048576:.2f} MiB  {f}")
big = [f for f, s in sizes.items() if s > 2_000_000]
huge = [f for f, s in sizes.items() if s > 5_000_000]
games = {f: s for f, s in sizes.items()
         if f.startswith('games/') and f.endswith('/index.html')}
fat = sorted((f for f, s in games.items() if s > 512_000),
             key=lambda f: -games[f])
print(f"files>2MB={len(big)} files>5MB={len(huge)} game index>500KiB={len(fat)}"
      + (f" ({', '.join(f.split('/')[1] for f in fat)})" if fat else ""))
# WARN/FAIL 以結束碼分級：2=FAIL, 1=WARN, 0=OK（預算與 ci_check.py 對齊）
if huge or total > 120_000_000: sys.exit(2)
if big or fat or total > 80_000_000: sys.exit(1)
sys.exit(0)
PY
case $? in
  0) ok "在效能預算內" ;;
  1) warn "超過警告線（單檔>2MB / 遊戲>500KiB / 總量>80MB），看 PERF-BUDGET.md" ;;
  *) fail "超過硬預算（單檔>5MB 或總量>120MB）" ;;
esac
fi  # end local checks

if [ "$OFFLINE" -eq 0 ]; then
sect "線上健康（$BASE）"
if command -v curl >/dev/null 2>&1; then
  code_time="$(curl -sS -m 20 -o "$TMP/home.html" -w '%{http_code} %{time_total}' "$BASE/" 2>"$TMP/curl.err")" || code_time="000 0"
  code="${code_time%% *}"; secs="${code_time##* }"
  if [ "$code" = "200" ] && grep -q 'class="card' "$TMP/home.html"; then
    ok "首頁 200 且有作品卡（${secs}s, $(wc -c < "$TMP/home.html" | tr -d ' ') bytes）"
  else
    fail "首頁異常 http=$code $(cat "$TMP/curl.err")"
  fi

  if curl -fsS -m 20 "$BASE/api/health" -o "$TMP/health.json" 2>"$TMP/curl.err" \
     && python3 -c "import json,sys; d=json.load(open(sys.argv[1])); print(d); sys.exit(0 if d.get('ok') and d.get('db')=='ok' and d.get('ai') is True else 1)" "$TMP/health.json" > "$TMP/health.txt"; then
    ok "API /api/health ok 且 db:ok ai:true（Workers AI binding 在）— $(cat "$TMP/health.txt")"
  else
    fail "API /api/health 異常 $(cat "$TMP/curl.err" 2>/dev/null)"
  fi

  if curl -fsS -m 20 "$BASE/count.json" -o "$TMP/online-count.json" 2>"$TMP/curl.err"; then
    ONLINE_WORKS="$(python3 -c "import json,sys; print(json.load(open(sys.argv[1])).get('works','?'))" "$TMP/online-count.json")"
    if [ "$ONLINE_ONLY" -eq 1 ]; then
      ok "線上 count.json works=$ONLINE_WORKS"
    elif [ "$ONLINE_WORKS" = "${LOCAL_WORKS:-?}" ]; then
      ok "線上 count works=$ONLINE_WORKS 與本機一致"
    elif [ "$STRICT_ONLINE" -eq 1 ]; then
      fail "線上 count works=$ONLINE_WORKS != 本機 ${LOCAL_WORKS:-?}（部署未完成或失敗）"
    else
      warn "線上 count works=$ONLINE_WORKS != 本機 ${LOCAL_WORKS:-?}（剛 push 可能還在部署，稍後 --strict-online 再查）"
    fi
  else
    fail "線上 /count.json 抓不到 $(cat "$TMP/curl.err")"
  fi
else
  warn "找不到 curl，跳過線上健康檢查"
fi
fi

echo
echo "== 結果: PASS=$PASS WARN=$WARN FAIL=$FAIL =="
if [ "$FAIL" -gt 0 ]; then echo "喵！有 FAIL，先修再推。"; exit 1; fi
echo "喵。可以推了。"
exit 0
