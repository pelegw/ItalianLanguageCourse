# Italiano A1–B2

Interactive Italian course (A1→B2) aimed at the CILS/CELI exams. Plain HTML/CSS/JS, no build step.

## Layout
- `index.html`, `css/app.css` — shell and styles. Italian text uses the `.it` class (serif); explanations use the sans.
- `js/core.js` — content registry, saved progress (`Store`), speech (`Speech`), tutor access (`AI`), helpers. All platform-specific features go through this file.
- `js/i18n.js` — language packs; every English UI string goes through `I.t("...")` (the English text is the key).
- `js/exercises.js` — question builders (`Q`, `Rounds`), the round runner (`I.run`), `Pool` (sentences, gap-fills and
  verb forms made from a unit's own material; what it relies on is in `tools/SCHEMA.md`) and `Deal` (each unit's rounds
  go through its items before any comes back; record in `Store.s.deal`, small and safe to lose; misses come back labelled).
  `node tools/repeat-report.js [folder]` measures repeats in a week.
- `js/tasks.js` — dialogue player, flashcards, writing/speaking tasks, tutor chat, tutor-written stories.
- `js/app.js` — screens and hash router (`#a1-03`, `#a1-03-p1`, `#esame-a1`, `#review`, `#tutor`, `#listen`, `#speak`, `#options`;
  self-hosted admins also get `#people` and `#access`, "Sign-in problems").
- `content/<level>.js` — one module per level; format and rules in `tools/SCHEMA.md`.
- `content/lang/ru.js`, `content/lang/he.js` — Russian and Hebrew packs (interface and every lesson explanation).
  After changing English UI strings or course content, run `node tools/make-pack.js ru` and `… he` and translate
  what comes back as `"EN: ..."` or `""`; `tests/lang.test.js` fails until nothing is left.
- `server/` (Node + Postgres), `nginx/`, `public/` (sign-in page), `compose.yml`, `.env.example` — the self-hosted
  stack: Google sign-in, invite code (only its SHA-512 is kept), per-learner progress. `Account` in `js/core.js` is
  its client side and is inert on the artifact (nginx marks its page with `<meta name="italiano-backend">`).
  `server/src/speech.js` is the Azure Speech side (voice with an on-disk cache, speaking check, daily limits per
  learner); `Speech.sayRemote`/`listenRemote` in `js/core.js` are its client. `server/src/events.js` records sign-in
  attempts (table `signin_events`, 30 days, a coarse device label, never an address, raw user-agent or token) for
  `GET /api/admin/access`, which feeds `#access`; recording never blocks a sign-in. `SETUP-CLOUD.md` lists the outside
  services. `server/src/tutor.js` is the tutor's proxy to the Claude API (`@anthropic-ai/sdk`, the server's one
  added dependency): the browser builds the prompt and names the task (`kind`), the server picks model, effort and
  output size from `KINDS`, streams the reply as server-sent events, and keeps amounts only in `tutor_usage` (daily and
  monthly dollar limits). `SERVED` lists the tasks it answers (all seven); `AI.can(task)` in `js/core.js` reads it
  from `GET /api/tutor/config` and is the one rule for whether a task is offered; screens draw tutor parts through
  `AI.slot(task, on, off)`, which swaps them in place when the answer (or the artifact's `sample`) arrives after first
  paint. On the artifact `kind` never reaches
  `sample`. Every tutor call takes `AI.signal()`, aborted on navigation (`AI.leave` in `render`); the server also
  checks a parsed reply's sense (`fits`) before sending it. Tutor-written text read aloud goes by `POST
  /api/speech/say` (`opts.tutor` on `Speech.say`/`sayBtn`): made in memory, never cached on disk or by browsers. nginx
  logs paths without query strings (`log_format noquery`). To make all course audio ahead of time: `node tools/voice-list.js | docker compose exec -T app node
  src/prerecord.js` (the list comes from driving the real app; rerun after content changes). `nginx/default.conf.template` takes its rate limits from the environment.
- `tools/validate.js`, `tools/make-pack.js`, `LANGUAGE-PACKS.md` — content check and language-pack tooling.

## Course structure
One unit = one week = three sessions of short blocks (keys in `BLOCKS` in `js/app.js`): Learn (w, g, p1),
Listen and speak (d, dt, sh, p2), Exam skills (r, wr, or, c, q). A week is complete at 70%+ in `q`.
Each level ends with a mock exam in the five CILS sections; pass = 11/20 in every section.

## Checks (run before every commit)
`tests/run.sh` — validates content, syntax-checks JS, and plays through the app in headless Chromium.
It must end with `ALL CHECKS PASSED`.
After touching `server/`, `nginx/`, `public/`, `compose.yml` or `Account`/sync/`AI` in `js/core.js`, also run
`tests/stack.sh` (needs Docker); it must end with `STACK CHECKS PASSED`.

## Process
- `main` is what is published. Work on a branch; merge via pull request.
- Content changes must pass `node tools/validate.js --full content/<level>.js`.
- New UI strings: wrap in `t("...")`. Constant tables of English labels sit between `/* i18n:start */` and `/* i18n:end */`.
- Never fake features: voice, microphone, tutor and sync degrade to browser voice, self-rating and local storage.

## Publishing
The live copy is a Claude artifact: slug `9c880629-5dbc-4a13-9669-a39b07f5f916`
(https://claude.ai/artifact/LL6HcfUPtHpk4fQKSvYAzZ), shared publicly, declaring the capabilities
`tts`, `dictation`, `sample`, `db`, `user`. Republish changed files with the claude-artifacts
`publish_files` tool (pass `shared_live: "public"` and the artifact title). Paths in the artifact mirror this repo.

## Known gaps
- Italian content was written by Claude and has not had a native-speaker review.
- Generated practice items (`Pool` in `js/exercises.js`: gap-fills, verb forms, listen-and-choose, sentences from examples
  and dialogue lines) were chosen by rule and read once by Claude; no native speaker has reviewed them. A gap-fill is
  decided by the translation shown under it, and its wrong options were picked by rule, not by a person. Word order
  accepts only the course's order and shows any other order of the same words, unscored.
- On the artifact, real male and female Italian voices depend on the device. The self-hosted copy uses Azure
  Speech when a key is set. The automated tests use stand-ins (`tests/mock-services.js`); both Google sign-in and
  Azure (four voices, scored and free speaking check) were also tried by hand against the real services on 2026-12-08.
- In a scored speaking check Azure's "heard" text leans towards the expected sentence, and a wrong short word
  can still score well, so the drill is lenient about single-word substitutions.
- Sync is whole-document, newest wins. A browser that has never been in step with an account cannot overwrite it
  (marker `italiano.based.v1`), but a device that was in step long ago and saves before its first load finishes
  can still replace newer server progress. A change made during sign-out's own requests is kept in the browser
  (with the learner's email) until that learner signs in again or someone else does.
- The recorded course audio was checked by machine only: every file decodes, and about 1,100 of the 4,830 texts were
  transcribed back by Azure and compared (that is how the spoken "barra", "punto" and English table cells were found;
  `spoken()` and `tableSay()` in `js/core.js` now clean text before any voice). Nobody has listened to all of it.
- The Russian and Hebrew packs were translated by Claude without native-speaker review. Known unevenness in
  Hebrew: personal names are in Latin script in some units and Hebrew script in others.
- Sign-in problems (`#access`): rows without an email are capped (120 per 10 minutes, 1,000 kept), so a steady
  trickle of anonymous trips to Google can push out real "did not come back" rows (rows with an email are protected);
  the "did not come back" banner can be set off by anyone who opens the sign-in link and never finishes (the
  server-side one cannot), and both banners stay up to 24 hours after the cause is fixed; `joined` is inferred
  from the account's creation time; until the invite-code hooks land, attempts carry no wrong-code count or detail.
- `tools/.packwork/build.js` (local only) also rewrites unit translations from its stale `out/` files: after running it,
  keep the committed units and take only `ui` from its result (done that way for the sign-in problems strings).
- Tutor prompts (shared by both copies) were reworded after a 50-case model test (`tools/tutor-eval/`: feedback and
  chat "corrected" correct Italian, rules stated as "always"); the new wording has not been re-run against a model.
- Self-hosted copy: the tutor answers every task (models default to `claude-sonnet-5-5`). It was tried against the stand-in in `tests/mock-services.js` only, never the real Claude API; the dollar
  amounts are estimates from list prices (a server-side fallback is priced as the requested model; a call cut before the API reports its usage is estimated from its length; deleting a learner also removes their usage from the month's total). The stand-in does not check JSON-schema
  keywords, and nobody has tried structured outputs together with the fallback beta, or how long a schema takes to
  compile against the 45-second first-event deadline, on the real API.
- Not yet tried by hand: on an iPhone, Listen on tutor text starts playback after a network round trip, which iOS
  Safari may refuse (the page then falls back to the device voice); on the artifact, `sample`'s JSON calls now get a
  `signal` option, which the tests' stand-in accepts but the real capability has not been tried with. Free speaking tasks get the transcript only after the learner stops, not live. The sign-in page is English only.

## Licence
Non-commercial: code under PolyForm Noncommercial 1.0.0, content under CC BY-NC-SA 4.0.
