#!/usr/bin/env bash
# Starts a throwaway copy of the self-hosted stack (its own containers, database and port), plays through
# sign-in, the invite code and sync, then removes it. Needs Docker with Compose, Node 20+ and Playwright with Chromium.
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${STACK_PORT:-8099}"
export COMPOSE_PROJECT_NAME=italiano-test POSTGRES_PASSWORD=test-only HTTP_PORT="$PORT" BIND=127.0.0.1 \
  PUBLIC_URL="http://localhost:$PORT" ADMIN_EMAILS=boss@example.com DEV_LOGIN=1 GOOGLE_CLIENT_ID=mock-client GOOGLE_CLIENT_SECRET=mock-secret MOCK_PORT="${MOCK_PORT:-8098}" SIGNIN_RATE=6000r/m SIGNIN_BURST=1000 API_RATE=1000r/s API_BURST=1000 \
  INVITE_CODE_SHA512="$(printf '%s' 'Italy2026!!!' | sha512sum | cut -d' ' -f1)"
dc() { docker compose --env-file /dev/null -f compose.yml -f tests/compose.mock.yml "$@"; }
trap 'dc down -v --remove-orphans >/dev/null 2>&1' EXIT
dc down -v --remove-orphans >/dev/null 2>&1 || true
dc up -d --build --wait >/dev/null
out=$(BASE="http://localhost:$PORT" MOCK="http://localhost:$MOCK_PORT" timeout 300 node tests/stack.e2e.js || true); echo "$out" | tail -1
echo "$out" | tail -1 | grep -q "ERRORS \[\]" || { echo "FAILED: stack"; dc logs --tail 40 app nginx; exit 1; }
# An existing database from before the sign-in record (the live server's case): the app adds the table at its next start.
dc exec -T db psql -q -U italiano -d italiano -c 'DROP TABLE signin_events' >/dev/null
dc restart app >/dev/null 2>&1 && dc up -d --wait >/dev/null 2>&1
for i in $(seq 60); do health=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$PORT/api/health" || true); [ "$health" = 200 ] && break; sleep 1; done
table=$(dc exec -T db psql -tA -U italiano -d italiano -c "SELECT to_regclass('signin_events') IS NOT NULL")
[ "$health" = 200 ] && [ "$table" = t ] || { echo "FAILED: schema on an existing database (health $health, table $table)"; dc logs --tail 40 app; exit 1; }
# Pre-recording: a new sentence is made once, a second run finds it stored, and a learner then gets it from disk.
list='[{"t":"Prova di registrazione, uno due tre.","g":"f"},{"t":"Ciao","g":"f"}]'
first=$(echo "$list" | dc exec -T app node src/prerecord.js --per-minute 600); second=$(echo "$list" | dc exec -T app node src/prerecord.js --dry)
{ echo "$first" | grep -q "1 already stored, 1 to make" && echo "$first" | grep -q "Made 1, failed 0" && echo "$second" | grep -q "2 already stored, 0 to make"; } \
  || { echo "FAILED: pre-recording"; echo "$first"; echo "$second"; exit 1; }
echo "STACK CHECKS PASSED"
