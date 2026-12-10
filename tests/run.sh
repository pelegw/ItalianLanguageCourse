#!/usr/bin/env bash
# Runs every check: content validation, JS syntax, and the headless-browser flows.
# Needs Node 18+ and Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/validate.js --full content/a1.js content/a2.js content/b1.js content/b2.js | tail -1
for f in js/*.js public/*.js server/src/*.js tools/*.js tools/content/*.js content/lang/*.js; do node --check "$f"; done
sh -n nginx/version.sh
python3 -m http.server 8765 --bind 127.0.0.1 >/dev/null 2>&1 & SERVER=$!
trap 'kill $SERVER' EXIT
sleep 1
for t in tests/*.test.js; do
  out=$(node "$t"); echo "$out" | tail -1
  echo "$out" | tail -1 | grep -q "ERRORS \[\]" || { echo "FAILED: $t"; exit 1; }
done
echo "ALL CHECKS PASSED"
