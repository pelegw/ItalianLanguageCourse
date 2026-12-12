#!/usr/bin/env bash
# Puts the course on a fresh Amazon Linux server and starts it (or updates a server set up this way before).
#
#   tools/deploy.sh ec2-user@SERVER-ADDRESS [path-to-private-key]
#   PUBLIC_URL=https://italian.example.org tools/deploy.sh ec2-user@SERVER-ADDRESS ~/.ssh/key
#
# What it does on the server: installs Docker with the Compose and Buildx plugins and rsync, adds 1 GB of swap
# if there is none, copies this folder to ~/italiano, writes ~/italiano/.env the first time only (a new database
# password; the Google, Azure, recorded-audio and ElevenLabs, admin and invite-code settings from the local .env; DEV_LOGIN off), then builds
# and starts the containers on ports 80 and 443 (443 with a self-signed certificate, for Cloudflare's "Full" mode).
# nginx is restarted after every update (single-file mounts keep the old inode after rsync, and the template is read only at start);
# that restart is what announces a new course version (nginx/version.sh), so the version before and after is printed.
# An existing .env on the server is kept; only a missing COMPOSE_FILE line and missing recorded-audio lines
# (AUDIO_BUCKET, AUDIO_PREFIX, AUDIO_REGION, ELEVENLABS_VOICE_*, ELEVENLABS_MODEL, ELEVENLABS_SPEED, ELEVENLABS_API_KEY,
# ELEVENLABS_LIVE, ELEVENLABS_MONTHLY_CREDITS, ELEVENLABS_CONCURRENCY) are added to it.
set -euo pipefail
cd "$(dirname "$0")/.."
TARGET="${1:?usage: tools/deploy.sh user@server [private-key]}"; KEY="${2:-}"
PUBLIC_URL="${PUBLIC_URL:-https://italian.wasserman.me}"
SSH=(ssh -o StrictHostKeyChecking=accept-new -o ConnectTimeout=15); [ -n "$KEY" ] && SSH+=(-i "$KEY")
[ -f .env ] || { echo "No local .env to take the Google, Azure and invite-code settings from."; exit 1; }
remote() { "${SSH[@]}" "$TARGET" "$@"; }
# The course version the server announces now ("" when nothing answers, or an older stack whose app says not_found).
version() { remote 'curl -s --max-time 5 http://localhost/api/version || true' | sed -n 's/.*"v":"\([0-9a-f]*\)".*/\1/p'; }

echo "== 1/4 Docker, Compose, swap"
remote 'bash -s' <<'REMOTE'
set -euo pipefail
PM=$(command -v dnf || command -v yum)
command -v docker >/dev/null || sudo "$PM" install -y -q docker
command -v rsync >/dev/null || sudo "$PM" install -y -q rsync
sudo systemctl enable --now docker >/dev/null 2>&1
sudo usermod -aG docker "$USER"
ARCH=$(uname -m); case "$ARCH" in aarch64) GO=arm64 ;; x86_64) GO=amd64 ;; *) echo "unsupported machine: $ARCH"; exit 1 ;; esac
DIR=/usr/local/lib/docker/cli-plugins; sudo mkdir -p "$DIR"
if ! sudo docker compose version >/dev/null 2>&1; then
  sudo curl -fsSL "https://github.com/docker/compose/releases/latest/download/docker-compose-linux-$ARCH" -o "$DIR/docker-compose"; sudo chmod +x "$DIR/docker-compose"
fi
# The Buildx that comes with Amazon Linux's Docker is older than Compose accepts (it wants 0.17 or later).
if [ ! -x "$DIR/docker-buildx" ]; then
  URL=$(curl -fsSL https://api.github.com/repos/docker/buildx/releases/latest | grep -o "https://[^\"]*linux-$GO\"" | tr -d '"' | head -1)
  sudo curl -fsSL "$URL" -o "$DIR/docker-buildx"; sudo chmod +x "$DIR/docker-buildx"
fi
if [ "$(swapon --noheadings | wc -l)" = 0 ]; then
  sudo dd if=/dev/zero of=/swapfile bs=1M count=1024 status=none; sudo chmod 600 /swapfile; sudo mkswap /swapfile >/dev/null; sudo swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab >/dev/null
fi
mkdir -p ~/italiano
echo "$(sudo docker --version); $(sudo docker compose version); $(uname -m); swap $(free -m | awk '/Swap/{print $2}') MB; disk free $(df -h --output=avail / | tail -1)"
REMOTE

BEFORE=$(version || true)
echo "== 2/4 Course files"
rsync -az --delete -e "${SSH[*]}" \
  --exclude .git --exclude .env --exclude node_modules --exclude tests/out --exclude recordings --exclude tools/.packwork --exclude tools/tutor-eval --exclude nginx/certs --exclude '*.log' \
  ./ "$TARGET:italiano/"

echo "== 3/4 Settings"
# Only these lines travel. A server with no .env gets them all; one that has a .env keeps it, and only the
# recorded-audio lines it lacks (bucket, prefix, region, ElevenLabs voices, model, speed, key, live switch, monthly
# credits, concurrency) are added. Nothing is printed: the key goes through ssh's standard input, never a command line.
SETTINGS=$(cat <<'REMOTE'
cd ~/italiano
if [ -f .env ]; then
  added=0; [ -n "$(tail -c 1 .env)" ] && echo >> .env
  while IFS= read -r line; do
    k=${line%%=*}
    case "$k" in AUDIO_BUCKET|AUDIO_PREFIX|AUDIO_REGION|ELEVENLABS_VOICE_M|ELEVENLABS_VOICE_M2|ELEVENLABS_VOICE_F|ELEVENLABS_VOICE_F2|ELEVENLABS_MODEL|ELEVENLABS_SPEED|ELEVENLABS_API_KEY|ELEVENLABS_LIVE|ELEVENLABS_MONTHLY_CREDITS|ELEVENLABS_CONCURRENCY) ;; *) continue ;; esac
    grep -q "^$k=" .env || { printf '%s\n' "$line" >> .env; added=$((added + 1)); }
  done
  echo "kept the .env already on the server ($added recorded-audio lines added)"; exit 0
fi
umask 077
{ echo "PUBLIC_URL=$PUBLIC_URL"; echo BIND=0.0.0.0; echo HTTP_PORT=80; echo DEV_LOGIN=0
  echo "POSTGRES_PASSWORD=$(head -c 24 /dev/urandom | od -An -tx1 | tr -d ' \n')"; cat; } > .env
echo "wrote .env ($(wc -l < .env) lines)"
REMOTE
)
{ grep -E '^(GOOGLE_CLIENT_ID|GOOGLE_CLIENT_SECRET|ADMIN_EMAILS|INVITE_CODE_SHA512|AZURE_SPEECH_KEY|AZURE_SPEECH_REGION|AZURE_SPEECH_ENDPOINT|AZURE_STT_CONCURRENCY|AZURE_VOICE_[A-Z0-9]+|AUDIO_BUCKET|AUDIO_PREFIX|AUDIO_REGION|ELEVENLABS_VOICE_(M|M2|F|F2)|ELEVENLABS_MODEL|ELEVENLABS_SPEED|ELEVENLABS_API_KEY|ELEVENLABS_LIVE|ELEVENLABS_MONTHLY_CREDITS|ELEVENLABS_CONCURRENCY)=' .env || true; } |
  remote "PUBLIC_URL=$(printf %q "$PUBLIC_URL") bash -c $(printf %q "$SETTINGS")"

# HTTPS on 443 for the connection from Cloudflare: a self-signed certificate unless one is already there.
remote "cd ~/italiano && mkdir -p nginx/certs && { [ -f nginx/certs/origin.crt ] || openssl req -x509 -newkey rsa:2048 -nodes -days 3650 \
  -subj '/CN=$(echo "$PUBLIC_URL" | sed -E 's#^https?://([^/:]+).*#\1#')' -keyout nginx/certs/origin.key -out nginx/certs/origin.crt 2>/dev/null; } \
  && chmod 644 nginx/certs/origin.crt nginx/certs/origin.key \
  && { grep -q '^COMPOSE_FILE=' .env || echo 'COMPOSE_FILE=compose.yml:compose.tls.yml' >> .env; } && echo 'certificate in place, 443 enabled'"

echo "== 4/4 Build and start"
remote 'set -o pipefail; cd ~/italiano && sudo docker compose up -d --build --wait 2>&1 | tail -4 && sudo docker compose restart nginx 2>&1 | tail -2 && for i in $(seq 30); do [ "$(curl -s -o /dev/null -w %{http_code} http://localhost/login)" = 200 ] && break; sleep 1; done && sudo docker compose ps --format "{{.Service}}: {{.Status}}" && curl -sf -o /dev/null -w "sign-in page on the server -> HTTP %{http_code}\n" http://localhost/login && sudo docker compose logs app 2>&1 | grep "italiano server" | tail -1' || {
  # a failed start (--wait) or no sign-in page: nginx/version.sh refuses to start nginx on a broken course tree, and says why
  echo "== the start failed; the last nginx log lines:"
  remote 'cd ~/italiano && sudo docker compose ps --format "{{.Service}}: {{.Status}}"; sudo docker compose logs --tail 30 nginx 2>&1' || true
  exit 1
}

# Read after nginx's restart, which is the moment it computes the version: only then do open pages see it.
AFTER=$(version || true)
if [ -z "$AFTER" ]; then echo "course version: the server did not answer /api/version"
elif [ "$AFTER" = "$BEFORE" ]; then echo "course version unchanged ($AFTER): no open page is reloaded"
else echo "course version $AFTER (was ${BEFORE:-none}): open pages that check for it will reload themselves"; fi
