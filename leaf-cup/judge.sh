#!/bin/sh
# 128-byte 罐頭挑戰判分（容器內跑）：judge.sh <hex無空格>
# pin zerolang v0.10.0，驗 CHECKSUMS，verify + 公開案例。hidden vectors 由主辦另加。
set -eu
HEX="$1"
apk add --no-cache curl binutils >/dev/null 2>&1
base=https://github.com/vercel-labs/zerolang/releases/download/v0.10.0
cd "$(mktemp -d)"
curl -fsSL --cacert /ca.pem -o zero-linux-musl-x64 $base/zero-linux-musl-x64
curl -fsSL --cacert /ca.pem -o guest-exec-linux-x64 $base/guest-exec-linux-x64
curl -fsSL --cacert /ca.pem -o CHECKSUMS.txt $base/CHECKSUMS.txt
grep -E 'zero-linux-musl-x64|guest-exec-linux-x64' CHECKSUMS.txt | sha256sum -c -
install -m755 zero-linux-musl-x64 /usr/local/bin/zero
install -m755 guest-exec-linux-x64 /usr/local/bin/guest-exec
SPACED=$(echo "$HEX" | sed 's/../& /g')
zero verify-leaf --hex "$SPACED" >/dev/null && echo "verify: PASS" || { echo "verify: REJECT"; exit 1; }
check() { # stdin_hex expected
  got=$(zero run-leaf --code-hex "$HEX" --stdin-hex "$1" | sed -n 's/.*"resultDec":"\([0-9-]*\)".*/\1/p')
  [ "$got" = "$2" ] && echo "case $1 -> $got PASS" || { echo "case $1 -> $got FAIL expect $2"; exit 1; }
}
check "" 0
check 636363 30
check 6361742063616e2063 30
check 78797a 0
echo "ALL PUBLIC CASES PASS bytes=$(( ${#HEX} / 2 ))"
