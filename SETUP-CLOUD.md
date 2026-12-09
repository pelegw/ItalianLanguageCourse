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
   bucket only, plus the managed policy `AmazonSSMManagedInstanceCore` so you can open a shell from the console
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

## 6. Later: the tutor

The AI tutor on the self-hosted copy needs an Anthropic API key from https://console.anthropic.com
(Settings > API keys) and a small proxy in the app, which is not built yet.

## Where each value goes

| `.env` line | From |
| --- | --- |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google Auth Platform > Clients |
| `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION` | Azure portal > your Speech resource > Keys and Endpoint |
| `PUBLIC_URL` | The https address set up in Cloudflare |
| `INVITE_CODE_SHA512` | `node tools/invite-hash.js` |
| `ADMIN_EMAILS` | Your own Google address(es) |
| `POSTGRES_PASSWORD` | `openssl rand -hex 24` |
