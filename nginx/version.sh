#!/bin/sh
# The nginx container's entrypoint (compose.yml): the version of the course files as they are on disk now, then the
# image's own entrypoint, which fills it into the template as ${COURSE_VERSION} (the <meta name="italiano-version">
# of / and the answer of /api/version). Contents and names only, never mtimes or listing order, so the same tree
# gives the same version after any restart. public/ is left out on purpose (a sign-in page change reloads nobody).
# Symlinks are not followed or counted (find -type f). VERSION_SALT is mixed in and never shown: the tests flip the
# version with it. Run with sh (BusyBox on alpine).
# It fails closed: if index.html or any of js/, content/, css/ is missing, one of those folders has no files, or (when
# not run as root; the image runs it as root) a file cannot be read, it says why and exits 1, so nginx does not start. Under compose's `restart: unless-stopped` that shows as a
# container restarting over and over (`docker compose ps`, `docker compose logs nginx`): loud, which is the point,
# rather than a version that does not describe what is served.
set -eu
set -o pipefail
cd /srv/www
fail() { echo "version.sh: $*; nginx is not started" >&2; exit 1; }
[ -f index.html ] || fail "index.html is missing"
for d in js content css; do [ -d "$d" ] || fail "$d/ is missing"; done
# Docker makes a missing mount folder an empty one, so each folder must hold at least one file
for d in js content css; do [ -n "$(find "$d" -type f | head -n 1)" ] || fail "$d/ has no files"; done
# one line per file: its hash and name; any file find or sha256sum cannot read stops it
SUMS=$(find index.html js content css -type f -print0 | LC_ALL=C sort -z | xargs -0 -r sha256sum) || fail "a course file could not be read"
[ -n "$SUMS" ] || fail "no course files were found"
COURSE_VERSION=$(printf '%s\n%s\n' "${VERSION_SALT:-}" "$SUMS" | sha256sum | cut -c1-16)
case "$COURSE_VERSION" in
  ????????????????) case "$COURSE_VERSION" in *[!0-9a-f]*) COURSE_VERSION= ;; esac ;;
  *) COURSE_VERSION= ;;
esac
[ -n "$COURSE_VERSION" ] || fail "could not hash the course files"
export COURSE_VERSION
echo "version.sh: course version $COURSE_VERSION"
exec /docker-entrypoint.sh "$@"
