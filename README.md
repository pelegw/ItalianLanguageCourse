# Italiano A1–B2

An interactive Italian course from absolute beginner to B2, built around the CILS/CELI exams.
One unit per week, three sessions per week, each made of short blocks.

- `index.html`, `css/`, `js/` — the app (plain HTML/CSS/JS, no build step)
- `content/a1.js` … `b2.js` — one module per level (format: `tools/SCHEMA.md`)
- `tools/validate.js` — content check: `node tools/validate.js --full content/*.js`
- `content/lang/ru.js`, `he.js` — Russian and Hebrew interface and explanations (Options > language; English is the default)
- `tools/make-pack.js`, `LANGUAGE-PACKS.md` — updating those packs or adding another explanation language

Run the pages alone: `python3 -m http.server` in this folder, then open http://localhost:8000.
There the app uses the browser voice, self-rating and progress saved in the browser.

## Self-hosting with accounts

`compose.yml` runs the course as three containers: **nginx** (front door, serves the pages), **app**
(`server/`, Node: Google sign-in, invite code, per-learner progress) and **db** (Postgres).

    cp .env.example .env          # fill in POSTGRES_PASSWORD, ADMIN_EMAILS and the invite code hash
    node tools/invite-hash.js     # type the invite code, paste the printed line into .env
    docker compose up --build     # then open http://localhost:8080

- **Who gets in.** People sign in with Google. The first time, they must also enter the invite code;
  only its SHA-512 is stored (`INVITE_CODE_SHA512`). Without a session nginx serves nothing but the
  sign-in page and the stylesheet. Addresses in `ADMIN_EMAILS` need no code and get Options > People,
  where they can block or delete accounts, and Options > Sign-in problems, which shows who cannot get in
  right now and how recent sign-in attempts ended (kept 30 days; no internet address or raw browser string).
  Changing the code does not affect people already in.
- **Local development.** `DEV_LOGIN=1` adds a sign-in that takes any address without Google. The
  server refuses to start with it unless `PUBLIC_URL` is localhost.
- **Going live.** Set `PUBLIC_URL` to the https address, `DEV_LOGIN=0`, and the Google client. Keep
  `BIND=127.0.0.1` and point a TLS proxy or Cloudflare Tunnel at the port, or set `BIND=0.0.0.0`
  behind a firewall that admits only Cloudflare. Back up the `dbdata` volume.
- **Checks.** `tests/stack.sh` starts a throwaway copy of the stack and plays through all of the above.

### Outside services to sign up for

| Service | For | Needed |
| --- | --- | --- |
| Google Cloud Console (OAuth client, "Web application") | Sign in with Google. Redirect URI: `<PUBLIC_URL>/api/auth/google/callback` | Yes, before going live |
| AWS (EC2 t4g.micro, S3) | A small Linux server with Docker; backups and the master copy of generated audio | Yes, to go live |
| Cloudflare, plus a domain name | DNS, TLS and protection in front of the server | Yes, to go live |
| Azure AI Speech | Italian male and female neural voices, speech-to-text and pronunciation scoring | For the course voice and the speaking check |
| Anthropic API (Claude Console) | The tutor: conversation, corrections, written stories | For the tutor |
| ElevenLabs and AWS S3 | Recorded course audio in better voices (made once on your computer, read by the server from a private bucket) | Optional; Azure covers the rest |

Step-by-step console instructions for each service are in `SETUP-CLOUD.md`.

With an Azure Speech key in `.env`, the self-hosted copy reads Italian in four neural voices (each sentence is
synthesised once and kept in the `media` volume) and the speaking drills score pronunciation. To make all of it
ahead of time, run `node tools/voice-list.js | docker compose exec -T app node src/prerecord.js` (about 4,800
sentences; several hours at the free tier's pace, and safe to stop and rerun). Without a key,
learners get the browser's Italian voice and self-rating. With an Anthropic API key in `.env` the tutor works on the self-hosted copy too
(conversation, reply suggestions, explanations, feedback on writing and speaking, new listening texts), through the app,
with daily and monthly dollar limits; models default to Claude Sonnet 5.5.

## Licence

Free for non-commercial use. Code: PolyForm Noncommercial 1.0.0 (`LICENSE`). Course content in
`content/`: CC BY-NC-SA 4.0 (`LICENSE-CONTENT.md`). Commercial use needs written permission. The recorded ElevenLabs audio is not in the
repository and not under that licence (ElevenLabs output, under their terms).
