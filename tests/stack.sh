#!/usr/bin/env bash
# Starts a throwaway copy of the self-hosted stack (its own containers, database and port), plays through
# sign-in, the invite code and sync, then removes it. Needs Docker with Compose, Node 20+ and Playwright with Chromium.
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${STACK_PORT:-8099}"
export COMPOSE_PROJECT_NAME=italiano-test POSTGRES_PASSWORD=test-only HTTP_PORT="$PORT" BIND=127.0.0.1 \
  PUBLIC_URL="http://localhost:$PORT" ADMIN_EMAILS=boss@example.com DEV_LOGIN=1 GOOGLE_CLIENT_ID=mock-client GOOGLE_CLIENT_SECRET=mock-secret MOCK_PORT="${MOCK_PORT:-8098}" SIGNIN_RATE=6000r/m SIGNIN_BURST=1000 API_RATE=1000r/s API_BURST=1000 TUTOR_RATE=6000r/m TUTOR_BURST=1000 \
  INVITE_CODE_SHA512="$(printf '%s' 'Italy2026!!!' | sha512sum | cut -d' ' -f1)"
dc() { docker compose --env-file /dev/null -f compose.yml -f tests/compose.mock.yml "$@"; }
trap 'dc down -v --remove-orphans >/dev/null 2>&1' EXIT
dc down -v --remove-orphans >/dev/null 2>&1 || true
dc up -d --build --wait >/dev/null
out=$(BASE="http://localhost:$PORT" MOCK="http://localhost:$MOCK_PORT" timeout 300 node tests/stack.e2e.js || true); echo "$out" | tail -1
echo "$out" | tail -1 | grep -q "ERRORS \[\]" || { echo "FAILED: stack"; dc logs --tail 40 app nginx; exit 1; }
# An existing database from before the sign-in record and the tutor's usage (the live server's case): the app adds the tables at its next start.
dc exec -T db psql -q -U italiano -d italiano -c 'DROP TABLE signin_events; DROP TABLE tutor_usage' >/dev/null
dc restart app >/dev/null 2>&1 && dc up -d --wait >/dev/null 2>&1
healthy() { for i in $(seq 60); do health=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$PORT/api/health" || true); [ "$health" = 200 ] && break; sleep 1; done; }
healthy
table=$(dc exec -T db psql -tA -U italiano -d italiano -c "SELECT to_regclass('signin_events') IS NOT NULL AND to_regclass('tutor_usage') IS NOT NULL")
[ "$health" = 200 ] && [ "$table" = t ] || { echo "FAILED: schema on an existing database (health $health, tables $table)"; dc logs --tail 40 app; exit 1; }
# Pre-recording: a new sentence is made once, a second run finds it stored, and a learner then gets it from disk.
list='[{"t":"Prova di registrazione, uno due tre.","g":"f"},{"t":"Ciao","g":"f"}]'
first=$(echo "$list" | dc exec -T app node src/prerecord.js --per-minute 600); second=$(echo "$list" | dc exec -T app node src/prerecord.js --dry)
{ echo "$first" | grep -q "1 already stored, 1 to make" && echo "$first" | grep -q "Made 1, failed 0" && echo "$second" | grep -q "2 already stored, 0 to make"; } \
  || { echo "FAILED: pre-recording"; echo "$first"; echo "$second"; exit 1; }
# The tutor's other request shapes: the chat on Claude Haiku 5.5 (no fallbacks, no beta header) and on Claude Opus 5.5;
# then with no key at all, when the tutor is off.
tutor() { healthy; out=$(BASE="http://localhost:$PORT" MOCK="http://localhost:$MOCK_PORT" node tests/stack-tutor.js "$1"); echo "$out" | grep -q '^OK' || { echo "FAILED: tutor $1: $out"; dc logs --tail 20 app; exit 1; }; }
for model in claude-haiku-5-5 claude-opus-5-5; do TUTOR_MODEL_QUICK=$model dc up -d --wait app >/dev/null 2>&1; tutor $model; done
MOCK_ANTHROPIC_KEY= dc up -d --wait app >/dev/null 2>&1; tutor off
echo "STACK CHECKS PASSED"
