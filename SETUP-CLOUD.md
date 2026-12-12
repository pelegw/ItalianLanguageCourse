# Setting up the outside services

What to create in each provider's console, and which line of `.env` each value goes into. Console menus are
renamed often; the names below are the ones in use at the time of writing (December 2026), so look for the
nearest match if a label differs.

Order that works: Google (10 minutes, lets you test real sign-in on your own machine today), Azure Speech
(10 minutes), then AWS and Cloudflare when you are ready to go public.

## 1. Google: "Continue with Google"

You need an OAuth client. No Google API has to be enabled and nothing is billed.

1. Open https://console.cloud.google.com and create a project (top bar > project picker > New project), for
   example `italiano`.
2. Go to **Google Auth Platform** (older name: "APIs & Services > OAuth consent screen") and press Get started.
   - App name: what learners will see on Google's screen, for example `Italiano A1–B2`.
   - User support email: yours.
   - Audience: **External**.
   - Contact email: yours.
3. Under **Audience**, set the publishing status to **In production**. While it says "Testing", only the test
   users you list by hand can sign in, which defeats the invite code. The course asks only for name and email
   (`openid email profile`), which need no Google review. Leave the logo empty: uploading one starts a brand
   verification.
4. Go to **Clients** (older name: "Credentials") > Create client > **Web application**.
   - Authorised JavaScript origins: leave empty.
   - Authorised redirect URIs, one per address the course runs at:
     - `http://localhost:8088/api/auth/google/callback` (your local stack; Google allows http for localhost only)
     - `https://italian.wasserman.me/api/auth/google/callback` (the public address)
   - The URI must equal `PUBLIC_URL` + `/api/auth/google/callback` exactly: same scheme, host, port, no trailing slash.
5. Copy the **Client ID** and **Client secret** straight away (the secret is shown only when it is created;
   download the JSON if offered) into `.env`:

       GOOGLE_CLIENT_ID=...apps.googleusercontent.com
       GOOGLE_CLIENT_SECRET=...

6. `docker compose up -d`, open http://localhost:8088 and use **Continue with Google**. A new account is asked
   for the invite code once; the addresses in `ADMIN_EMAILS` go straight in.

If Google shows "redirect_uri_mismatch", the URI in step 4 and `PUBLIC_URL` differ. If the course shows
"Sign-in did not complete", `docker compose logs app` says which check failed.

When someone cannot get in, an admin can look on the phone first: Options > **Sign-in problems** lists who is
blocked, who is still to enter the invite code, and how each recent attempt ended (including "went to Google and did
not come back", which is what the "Testing" status in step 3 looks like from the course's side).

## 2. Azure AI Speech: Italian voices and the speaking check

One resource covers the voices, speech recognition and pronunciation scoring.

1. Sign in at https://portal.azure.com (a new account needs a card, even for the free tier).
2. Create a resource > search **Speech** > Create.
   - Region: **West Europe** (or Sweden Central / France Central). These have the HD Italian voices; Italy North does not.
   - Pricing tier: **Free F0** to try it: 0.5 million characters of voice and 5 hours of recognition a month,
     but only one recognition at a time and 20 voice requests a minute. **Standard S0** for real use:
     about $15 per million characters (the whole course is roughly one million, paid once because the server
     keeps every sentence it has made) and $1 per hour of speech checked.
   - A subscription can hold one F0 Speech resource; S0 is a separate resource, not an upgrade in place.
3. Open the resource > **Keys and Endpoint**. Copy KEY 1 and the region name into `.env`:

       AZURE_SPEECH_KEY=...
       AZURE_SPEECH_REGION=westeurope
       AZURE_STT_CONCURRENCY=1        # only on the free tier

4. On S0, add a spending alert: Cost Management > Budgets > Add, scoped to the resource group.
5. Optional: listen to the Italian voices in Speech Studio (https://speech.microsoft.com > Voice Gallery) and
   set `AZURE_VOICE_F`, `AZURE_VOICE_M`, `AZURE_VOICE_F2`, `AZURE_VOICE_M2` to the ones you prefer. Audio is
   stored per voice, so changing a voice later means its sentences are made (and paid for) again.
6. `docker compose up -d --build`. Options then offers the course voice, and the speaking drills check
   pronunciation instead of asking learners to rate themselves.

## 3. AWS: the server

1. Pick the region nearest your learners and stay in it for everything below. Add a monthly budget alert
   (Billing > Budgets).
2. **S3**: create one private bucket (block all public access, versioning on) for database backups and the
   master copy of the generated audio.
3. **IAM**: create a role for EC2 with a policy allowing `s3:PutObject`, `s3:GetObject`, `s3:ListBucket` on that
   bucket only (section 7 has the read-only policy the recorded audio needs), plus the managed policy `AmazonSSMManagedInstanceCore` so you can open a shell from the console
   without exposing SSH.
4. **EC2** > Launch instance:
   - Ubuntu Server 24.04 LTS, architecture **64-bit (Arm)**, type **t4g.micro**.
   - Storage: 20 GB gp3.
   - IAM instance profile: the role from step 3.
   - Security group: no inbound rules at all if you use a Cloudflare Tunnel (recommended). Otherwise 443 from
     Cloudflare's published address ranges only. Add SSH from your own address only if you do not use Session Manager.
5. On the instance: install Docker Engine with the Compose plugin, add a 1 GB swap file, clone the repository,
   create `.env` (`PUBLIC_URL=https://italian.wasserman.me`, `DEV_LOGIN=0`, a fresh `POSTGRES_PASSWORD`, the invite code
   hash, admin address, Google and Azure values), then `docker compose up -d --build`.

## 4. Cloudflare: the public address

Google sign-in needs https for anything but localhost, so this comes before the first real learner.

1. Add `wasserman.me` to Cloudflare if it is not there already and let it manage DNS; the course lives at
   `italian.wasserman.me`.
2. Zero Trust > Networks > **Tunnels** > Create a tunnel (type: cloudflared). Keep the tunnel token.
3. Add a public hostname to the tunnel: your course address, service `http://nginx:80`.
4. Run `cloudflared` next to the other containers with that token (a `tunnel` service for `compose.yml` is not
   in the repository yet).
5. Add `https://italian.wasserman.me/api/auth/google/callback` to the Google client (section 1, step 4).

## 5. Privacy notice and terms

The server publishes them at `https://italian.wasserman.me/privacy` and `/terms` (open pages, in English, Russian
and Hebrew; texts in `public/legal.js`). Enter those two addresses in Google Auth Platform > Branding if you fill
in the optional links there.

## 6. Anthropic: the tutor

The tutor's conversation practice runs through the app (`server/src/tutor.js`), which calls the Claude API with a key
kept on the server: the chat, reply suggestions, "Why?", "Explain more", "Ask the teacher", feedback on writing and
speaking, and new listening texts. Without a key those keep their "not available" state (model answers, self-rating)
and nothing else changes for learners.

1. Open the Claude Console (https://platform.claude.com) and sign in or create an organisation. Under Billing, add
   some credit and leave auto-reload off.
2. Under Limits, set a monthly spend limit a little above `TUTOR_MONTHLY_USD` (for example $30 for the default $25).
   This is the hard ceiling; the app's own limits are estimates.
3. Under Settings > API keys, create a key for this server (name it after the server) and copy it once.
4. Put it into `.env` on the server, without it ever appearing on a command line:
   ```
   cd ~/italiano && read -rsp 'Key: ' K && printf 'ANTHROPIC_API_KEY=%s\n' "$K" >> .env && unset K && sudo docker compose up -d
   ```
   Add `TUTOR_*` lines the same way (or with an editor) only if you want other than the defaults: both model settings
   are `claude-sonnet-5-5`, $0.50 per learner per day and $25 per month for everyone.
5. `sudo docker compose logs app | grep italiano` should say `tutor on (claude-sonnet-5-5, claude-sonnet-5-5)`. Open
   Tutor in the course and send one message: the reply should appear word by word.
6. If it fails, `sudo docker compose logs app | grep -i tutor` names the cause (a rejected key, an unknown model, the
   Console's spend limit, a declined request) without any of the conversation.

To switch the tutor off: `TUTOR_MONTHLY_USD=0` (or `TUTOR_DAILY_USD=0`) or an empty `ANTHROPIC_API_KEY`, then `sudo docker compose up -d`.

**Cost.** Estimated from the prompts in the code: a busy learner day (8 chat turns plus the other tutor tasks) is about $0.09 on Sonnet 5.5, so 10 learners using it 12 days a month come to about $10.50.
Opus 5.5 costs about twice that, Haiku 5.5 about a twentieth. Russian and Hebrew answers run 30 to 50% longer.
What was used is kept per learner per day (amounts only, never text):
```
sudo docker compose exec db psql -U italiano -d italiano -c "SELECT u.email, t.day, t.calls, t.in_tokens, t.out_tokens, round(t.micro_usd / 1e6, 4) AS usd FROM tutor_usage t JOIN users u ON u.id = t.user_id ORDER BY t.day DESC, usd DESC LIMIT 50"
```

## 7. Recorded audio: ElevenLabs voices from a private S3 bucket

The course's sentences can be recorded once with ElevenLabs (better voices than Azure's) and served by the server
wherever a recording exists; Azure stays the voice for tutor text and for the speaking check. The server reads the
recordings from S3 with the instance role (no AWS keys in `.env`), keeps each one in the `media` volume after its
first fetch, and falls back to Azure silently if S3 cannot be read. With the ElevenLabs key on the server too (step 7),
a course sentence with no recording yet is made with ElevenLabs the first time a learner asks for it.

1. **Record** on your own computer (the ElevenLabs key goes in your local `.env` as `ELEVENLABS_API_KEY`):

       node tools/voice-list.js --level a1 | node tools/record.js --dry    # counts characters and credits
       node tools/voice-list.js --level a1 | node tools/record.js

   The files land in `recordings/` (ignored by git and by `tools/deploy.sh`), with `recordings/manifest.jsonl`. A
   file's name comes from the voice, model, speed and text: `ELEVENLABS_VOICE_*`, `ELEVENLABS_MODEL` and
   `ELEVENLABS_SPEED` must be the same on the server as when recording, or nothing is found.
2. **Bucket**: S3 > Create bucket in `eu-central-1`, a name without dots, Block all public access on (the default).
3. **Upload** (with your own AWS credentials, not the server's):

       aws s3 sync recordings/ s3://BUCKET/elevenlabs/

   The server reads `elevenlabs/manifest.jsonl` at start and then at most every ten minutes, so new recordings are
   picked up without a restart.
4. **Instance role**: IAM > Roles > the EC2 role of section 3 > Add permissions > Create inline policy (JSON), with
   your bucket's name:

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       { "Sid": "ReadRecordings", "Effect": "Allow", "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::BUCKET/elevenlabs/*" },
       { "Sid": "ListRecordings", "Effect": "Allow", "Action": "s3:ListBucket",
         "Resource": "arn:aws:s3:::BUCKET",
         "Condition": { "StringLike": { "s3:prefix": ["elevenlabs/*"] } } }
     ]
   }
   ```

   `s3:ListBucket` only makes a missing recording answer "not found" instead of "access denied", which keeps the log
   accurate; the server never lists the bucket.
5. **Metadata hop limit 2**: the server runs in a container, one network hop further from the instance metadata
   service than the instance itself. With the default limit of 1 the container gets no credentials (the log says
   `the instance metadata service did not answer from inside the container`). EC2 > the instance > Actions >
   Instance settings > Modify instance metadata options: IMDSv2 **Required**, hop limit **2**; or
   `aws ec2 modify-instance-metadata-options --instance-id ID --http-tokens required --http-put-response-hop-limit 2`.
6. **Server `.env`**: `AUDIO_BUCKET=BUCKET` (and `AUDIO_REGION`, `AUDIO_PREFIX` only if not `eu-central-1` and
   `elevenlabs/`), plus the `ELEVENLABS_VOICE_*`, `ELEVENLABS_MODEL`, `ELEVENLABS_SPEED` lines if you changed them.
   `tools/deploy.sh` copies these lines from your local `.env` and adds any that a server `.env` lacks.
   Then `sudo docker compose up -d`; `sudo docker compose logs app | grep "recorded audio"` should say
   `recorded audio: N recordings listed in s3://BUCKET/elevenlabs/`.
7. **Sentences not yet recorded** (optional): with `ELEVENLABS_API_KEY` in the server's `.env` (`tools/deploy.sh`
   copies it from your local `.env` when the server's lacks it, without printing it), a course sentence with no
   recording is made with ElevenLabs on its first request, in the same voice, model and speed and by the same request
   as `tools/record.js`, and kept in the `media` volume under `live/` (with `live/manifest.jsonl`): only on the
   server's disk, not in the bucket. Text the tutor wrote is never sent to ElevenLabs. Limits: `ELEVENLABS_MONTHLY_CREDITS`
   (default 20000 per calendar month, counted from what ElevenLabs reports, or 0.4 a character), the learner's daily
   allowance (`SPEECH_DAILY_CHARS`, shared with Azure), `ELEVENLABS_CONCURRENCY` (default 2 calls at once, a short
   queue) and 8 seconds per sentence. Past any of them, or when ElevenLabs refuses or fails, the learner hears Azure
   for that sentence (sent so the browser asks again later); after `quota_exceeded` or a refused key the server stops
   calling ElevenLabs for an hour. `ELEVENLABS_LIVE=0` turns it off with the key kept. The start-up log has a line
   `elevenlabs: live making on, N of 20000 credits used this month`, and `GET /api/speech/config` shows an admin the
   same (`eleven`). Set a credit limit on the key in the ElevenLabs dashboard as well; its billing month need not be
   the calendar month counted here.

The recordings are ElevenLabs output, used under ElevenLabs' terms; they are not part of the repository and not
under the course's Creative Commons licence.

## Where each value goes

| `.env` line | From |
| --- | --- |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google Auth Platform > Clients |
| `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION` | Azure portal > your Speech resource > Keys and Endpoint |
| `ANTHROPIC_API_KEY` | Claude Console > Settings > API keys (section 6) |
| `AUDIO_BUCKET` (`AUDIO_REGION`, `AUDIO_PREFIX`) | The S3 bucket holding the recordings (section 7) |
| `ELEVENLABS_API_KEY` (`ELEVENLABS_MONTHLY_CREDITS`, `ELEVENLABS_CONCURRENCY`, `ELEVENLABS_LIVE`) | ElevenLabs > Developers > API keys (section 7) |
| `PUBLIC_URL` | The https address set up in Cloudflare |
| `INVITE_CODE_SHA512` | `node tools/invite-hash.js` |
| `ADMIN_EMAILS` | Your own Google address(es) |
| `POSTGRES_PASSWORD` | `openssl rand -hex 24` |
