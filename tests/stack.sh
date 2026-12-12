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
# The course version (nginx/version.sh): the same tree gives the same value after a restart, another salt another,
# and the signed-in page carries whatever /api/version says; without the salt the first value returns.
jar=$(mktemp); trap 'rm -f "$jar"; dc down -v --remove-orphans >/dev/null 2>&1' EXIT
version() { for i in $(seq 30); do v=$(curl -s "http://localhost:$PORT/api/version" | sed -n 's/^{"v":"\([0-9a-f]\{16\}\)"}$/\1/p'); [ -n "$v" ] && break; sleep 1; done; echo "$v"; }
inpage() { curl -s -b "$jar" "http://localhost:$PORT/" | sed -n 's/.*<meta name="italiano-version" content="\([^"]*\)">.*/\1/p'; }
curl -s -c "$jar" -o /dev/null -H 'Content-Type: application/json' -H 'X-Requested-With: italiano' -d '{"email":"boss@example.com"}' "http://localhost:$PORT/api/auth/dev"
v1=$(version); dc restart nginx >/dev/null 2>&1; v2=$(version)
VERSION_SALT=x dc up -d --wait nginx >/dev/null 2>&1; v3=$(version); p3=$(inpage)
dc up -d --wait nginx >/dev/null 2>&1; v4=$(version); p4=$(inpage)
[ -n "$v1" ] && [ "$v2" = "$v1" ] && [ -n "$v3" ] && [ "$v3" != "$v1" ] && [ "$p3" = "$v3" ] && [ "$v4" = "$v1" ] && [ "$p4" = "$v1" ] \
  || { echo "FAILED: course version (first $v1, after a restart $v2, salted $v3 page $p3, unsalted again $v4 page $p4)"; dc logs --tail 20 nginx; exit 1; }
# nginx/version.sh itself, in throwaway containers of the same image on small trees: a changed or renamed file changes
# the version, a symlink does not count, and a missing directory, an empty one (what Docker makes of a missing mount)
# or an unreadable file stops it (exit 1, so no nginx).
vt=tests/out/version-cases; rm -rf "$vt"; mkdir -p "$vt/a/js" "$vt/a/content" "$vt/a/css"; echo page > "$vt/a/index.html"; echo one > "$vt/a/js/a.js"; echo c > "$vt/a/content/a1.js"; echo s > "$vt/a/css/app.css"
for c in edit rename link nocss nojs unread next; do cp -a "$vt/a" "$vt/$c"; done
mkdir -p "$vt/next/content/next"; echo n > "$vt/next/content/next/a1.js" # a file in a folder under content/ counts too (a staged level, tools/content/README.md)
echo two > "$vt/edit/js/a.js"; mv "$vt/rename/js/a.js" "$vt/rename/js/b.js"; ln -s ../index.html "$vt/link/js/l.js"; rm -r "$vt/nocss/css"; rm "$vt/nojs/js/a.js"; ln -s ../index.html "$vt/nojs/js/l.js"; echo s > "$vt/unread/css/s.css"; chmod 000 "$vt/unread/css/s.css"
vcase() { { docker run --rm --network none --user 65534 -v "$PWD/$vt/$1:/srv/www:ro" -v "$PWD/nginx/version.sh:/v.sh:ro" --entrypoint sh nginx:1.29-alpine /v.sh true 2>&1 || true; } | sed -n 's/^version.sh: course version \([0-9a-f]\{16\}\)$/\1/p'; }
va=$(vcase a); vx=$(vcase next); ve=$(vcase edit); vr=$(vcase rename); vl=$(vcase link); vn=$(vcase nocss); vj=$(vcase nojs); vu=$(vcase unread)
docker run --rm --network none --user 65534 -v "$PWD/$vt/nocss:/srv/www:ro" -v "$PWD/nginx/version.sh:/v.sh:ro" --entrypoint sh nginx:1.29-alpine /v.sh true >/dev/null 2>&1 && nrc=0 || nrc=$?
chmod -R u+rwX "$vt"; rm -rf "$vt"
[ -n "$va" ] && [ -n "$vx" ] && [ "$vx" != "$va" ] && [ -n "$ve" ] && [ "$ve" != "$va" ] && [ -n "$vr" ] && [ "$vr" != "$va" ] && [ "$vl" = "$va" ] && [ -z "$vn" ] && [ -z "$vj" ] && [ -z "$vu" ] && [ "$nrc" = 1 ] \
  || { echo "FAILED: version.sh (tree $va, a file in content/next/ added $vx, a file changed $ve, renamed $vr, with a symlink $vl, no css/ '$vn' exit $nrc, js/ without files '$vj', unreadable '$vu')"; exit 1; }
# An existing database from before the sign-in record, the tutor's usage and ElevenLabs' (the live server's case): the app adds the tables at its next start.
dc exec -T db psql -q -U italiano -d italiano -c 'DROP TABLE signin_events; DROP TABLE tutor_usage; DROP TABLE eleven_usage' >/dev/null
dc restart app >/dev/null 2>&1 && dc up -d --wait >/dev/null 2>&1
healthy() { for i in $(seq 60); do health=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:$PORT/api/health" || true); [ "$health" = 200 ] && break; sleep 1; done; }
healthy
table=$(dc exec -T db psql -tA -U italiano -d italiano -c "SELECT to_regclass('signin_events') IS NOT NULL AND to_regclass('tutor_usage') IS NOT NULL AND to_regclass('eleven_usage') IS NOT NULL")
[ "$health" = 200 ] && [ "$table" = t ] || { echo "FAILED: schema on an existing database (health $health, tables $table)"; dc logs --tail 40 app; exit 1; }
# Pre-recording: a new sentence is made once, a second run finds it stored, and a learner then gets it from disk.
# A sentence with an ElevenLabs recording in the bucket is not made at Azure.
list='[{"t":"Prova di registrazione, uno due tre.","g":"f"},{"t":"Ciao","g":"f"},{"t":"Registrazione di prova numero uno.","g":"f"}]'
first=$(echo "$list" | dc exec -T app node src/prerecord.js --per-minute 600); second=$(echo "$list" | dc exec -T app node src/prerecord.js --dry)
{ echo "$first" | grep -q "1 already stored, 1 recorded (ElevenLabs), 1 to make" && echo "$first" | grep -q "Made 1, failed 0" && echo "$second" | grep -q "2 already stored, 1 recorded (ElevenLabs), 0 to make"; } \
  || { echo "FAILED: pre-recording"; echo "$first"; echo "$second"; exit 1; }
# Recordings and no Azure key: the app is told only recordings can be had (and the admin that ElevenLabs is off), a recorded sentence plays (30 frames, the
# stand-in's recording) and an unrecorded one answers not_configured.
MOCK_AZURE_KEY= dc up -d --wait app >/dev/null 2>&1; healthy
cfg=$(curl -s -b "$jar" "http://localhost:$PORT/api/speech/config")
got=$(curl -s -o /dev/null -w '%{http_code} %{size_download}' -b "$jar" "http://localhost:$PORT/api/speech/tts?t=Registrazione%20di%20prova%20numero%20due.&g=m&alt=1")
none=$(curl -s -w ' %{http_code}' -b "$jar" "http://localhost:$PORT/api/speech/tts?t=Mai%20registrata.&g=f")
{ echo "$cfg" | grep -q '^{"voice":true,"listen":false,"doubleCheck":false,"synth":false,"recorded":"[0-9a-f]\{12\}","eleven":null}$' && [ "$got" = "200 12510" ] && echo "$none" | grep -q '"not_configured".* 404$'; } \
  || { echo "FAILED: recordings without Azure (config $cfg, recorded $got, unrecorded $none)"; dc logs --tail 20 app; exit 1; }
# The tutor's other request shapes: the chat on Claude Haiku 5.5 (no fallbacks, no beta header) and on Claude Opus 5.5;
# then with no key at all, when the tutor is off.
tutor() { healthy; out=$(BASE="http://localhost:$PORT" MOCK="http://localhost:$MOCK_PORT" node tests/stack-tutor.js "$1"); echo "$out" | grep -q '^OK' || { echo "FAILED: tutor $1: $out"; dc logs --tail 20 app; exit 1; }; }
for model in claude-haiku-5-5 claude-opus-5-5; do TUTOR_MODEL_QUICK=$model dc up -d --wait app >/dev/null 2>&1; tutor $model; done
MOCK_ANTHROPIC_KEY= dc up -d --wait app >/dev/null 2>&1; tutor off
echo "STACK CHECKS PASSED"
