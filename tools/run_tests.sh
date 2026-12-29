#!/bin/sh
# Offline test suite for CI. Every test must exit 0; first failure fails CI.
# Browser/playwright tests (test-home-gate, test-rub-blocker, test-foggy-museum, test-home-factory) run in CI browser job / locally, not here.
set -eu
cd "$(dirname "$0")/.."
for f in \
  tools/test-a2ui.mjs tools/test-a2ui-gen.mjs tools/test-a2ui-director.mjs tools/test-adopt-cdn.mjs tools/test-agent-cat-daily.mjs tools/test-api-security.mjs tools/test-api-v1.mjs \
  tools/test-asset-pack.mjs tools/test-asset-vault.mjs tools/test-can-cup-page.mjs tools/test-city.mjs tools/test-can-daily.mjs tools/test-fake-llm.mjs \
  tools/test-jumi-core.mjs tools/test-jumi-model.mjs tools/test-jumi-motion.mjs tools/test-line-webhook.mjs tools/test-one-more-stroke.mjs tools/test-pretend-sleep.mjs tools/test-rub-everyone.mjs tools/test-night-door.mjs \
  tools/test-play-api.mjs tools/test-seat.mjs tools/test-share-card.mjs tools/test-stats-api.mjs tools/test-traffic-class.mjs tools/test-ugc.mjs tools/test-usage.mjs
do echo "== $f"; node "$f" > /tmp/jumi-test.log 2>&1 || { cat /tmp/jumi-test.log; echo "FAIL $f"; exit 1; }; tail -1 /tmp/jumi-test.log; done
echo "== tools/test_deploy_sweep.py"; python3 tools/test_deploy_sweep.py
echo "== tools/test-firestore-mirror.py"; python3 tools/test-firestore-mirror.py
echo "== tools/test_catalog.py"; python3 tools/test_catalog.py
echo "== tools/test_gen_homepage.py"; python3 tools/test_gen_homepage.py
echo "== tools/test_ship_gate.py"; python3 tools/test_ship_gate.py
echo "== tools/test_slop_gate.py"; python3 tools/test_slop_gate.py
echo "ALL TESTS PASS"
