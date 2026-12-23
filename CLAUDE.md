# Italiano A1–B2

Interactive Italian course (A1→B2) aimed at the CILS/CELI exams. Plain HTML/CSS/JS, no build step.

## Layout
- `index.html`, `css/app.css` — shell and styles. `css/icons/` holds the site icons and the web manifest (`manifest.json`: installable, opens
  standalone; under `css/` because nginx serves that folder before sign-in; no service worker, so nothing works offline). Italian text uses the `.it` class (serif); explanations use the sans.
- `js/core.js` — content registry, saved progress (`Store`), speech (`Speech`), tutor access (`AI`), helpers. All platform-specific features go through this file.
- `js/i18n.js` — language packs; every English UI string goes through `I.t("...")` (the English text is the key).
- `js/exercises.js` — question builders (`Q`, `Rounds`), the round runner (`I.run`), `Pool` (sentences, gap-fills and
  verb forms made from a unit's own material; what it relies on is in `tools/SCHEMA.md`) and `Deal` (each unit's rounds
  go through its items before any comes back; record in `Store.s.deal`, small and safe to lose; misses come back labelled).
  `node tools/repeat-report.js [folder]` measures repeats in a week. Typed answers: a deck has two modes (a drill or
  form is chosen in `p1`, typed in `p2` and the check `q`, one cycle for both); typed gaps (drill `base`/`also`/`typed`,
  or the closed sets in `CLOSED`), typed verb forms and "who?" (grammar `verb`), pairs (`pairs`), missing letters
  (`Pool.letters`); `q` has at most five typed of sixteen. Checked by `ITALIANO.gradeForm` in js/core.js (strict;
  `ACCENTED`: words an accent turns into another word); `ITALIANO.grade` no longer forgives a slip that makes a word
  the course uses (nor one whose plain spelling is a word the course uses: "parlo" for "parlò"). The grammar page has
  "Hide the forms" on marked tables (unscored). Written formats (only in units that have the data, `tasks`, `tf`, `order`:
  a2-04 and every unit of A1): match, sort, text with gaps, transformation (deck `tk`), true/false, ordering and the generated sorts
  (gender, "who says it"; deck `x`, fixed slots: `Pool.marks`); renderers `sort`, `order`, `passage` in `RENDER`, by keys
  only as well; a text with gaps scores one per gap (`score` in `api.answer`). Pairs items have their own deck `fp`.
- `js/tasks.js` — dialogue player, flashcards, writing/speaking tasks, tutor chat, tutor-written stories.
- `js/basics.js` — "Le basi": the alphabet (letter names, spelling names and e-mail addresses), numbers, prices,
  countries (nationalities, capitals with di + article, continents), days, months and dates, clock and timetable times,
  made by rule (generators and frozen tables, strict typed-answer check `check`/`checkDigits`/`checkSpelling`, the clock
  face `face()`), eighteen frozen decks (l1, l2, n1–n5, c1–c4, d1, m1, m2, t1–t4; tools/SCHEMA.md), step rounds of ten (n1: all 21
  numbers once; n1 and n2 dealt as one pool, so n2's rounds go through its 80 numbers before any returns, its card
  counting them; the two cards list every number by tens, `grid()`),
  one voice per topic for everything it says (`VOICE`, "f" for all six; items carry it as `g`, which the runner passes on,
  and `sayable()` lists `{ text, g }`; unit content keeps the per-sentence pick),
  `mixed()` (ten items from the passed steps, once two are passed; keeps misses, passes or fails nothing), `forRound()`
  (at most two unscored, labelled items in the `p2` round of the units in `UNITS`, only from passed steps; `UNITS` is the
  one table of unit links, one link per topic: `linksFor()`) and `sayable()` (every text it can say; a letter only by its
  name, a word to spell only spelled out). Progress in
  `Store.s.basics` (per step: seed, deal mask, misses, best, rounds). Routes `#basics`, `#basics-<topic>`,
  `#basics-<topic>-<n>`, `#basics-mix`; a "Le basi" section on the home screen and links from those units. A round can
  be played without sound ("I can't listen right now", or no voice on the device): it has no listening questions and
  says nothing. With the switch, a step round is practice (misses and XP kept; it does not change the best or pass the
  step) unless the step has no listening questions; on a device with no voice the round counts.
- `js/app.js` — screens and hash router (`#a1-03`, `#a1-03-p1`, `#esame-a1`, `#review`, `#tutor`, `#listen`, `#speak`, `#options`;
  self-hosted admins also get `#people` and `#access`, "Sign-in problems").
- `content/<level>.js` — one module per level; format and rules in `tools/SCHEMA.md`.
- `content/lang/ru.js`, `content/lang/he.js` — Russian and Hebrew packs (interface and every lesson explanation).
  After changing English UI strings or course content, run `node tools/make-pack.js ru` and `… he` and translate
  what comes back as `"EN: ..."` or `""`; `tests/lang.test.js` fails until nothing is left, and when a pack does not
  line up with the course (`tools/pack-sums.js`: lengths, keys, and the stamps in `content/lang/<code>.sums.json` of
  what each entry was translated from; make-pack offers an entry whose Italian or English changed again as `EN:`).
  `tools/pack-lib.js` is what a pack holds per unit; `tools/pack-carry.js` makes a rebuilt level's section, carrying a
  translation only where the Italian and English are unchanged (LANGUAGE-PACKS.md).
- `server/` (Node + Postgres), `nginx/`, `public/` (sign-in page), `compose.yml`, `.env.example` — the self-hosted
  stack: Google sign-in, invite code (only its SHA-512 is kept), per-learner progress. `Account` in `js/core.js` is
  its client side and is inert on a page without `<meta name="italiano-backend">` (nginx adds it); such a page (the
  files served some other way, as `tests/run.sh` does) has no account, sync, server voice, speaking check or tutor, and
  keeps progress in the browser, reads Italian with the device's voice and offers self-rating.
  `server/src/speech.js` is the Azure Speech side (voice with an on-disk cache, speaking check, daily limits per
  learner); `Speech.sayRemote`/`listenRemote` in `js/core.js` are its client. `server/src/recorded.js` serves the
  ElevenLabs recordings (made by `tools/record.js`, uploaded to a private S3 bucket, `AUDIO_BUCKET`) in place of Azure
  wherever a sentence has one, for `tts` and `say` alike: it knows what exists from the bucket's `manifest.jsonl` (read
  at start, then at most every ten minutes; last good copy kept in `MEDIA_DIR/recorded/`), fetches each recording once
  into `MEDIA_DIR/recorded/<2 hex>/<id>.mp3`, costs nothing from the allowance, and on any failure answers null so the
  learner gets Azure (logged once per kind per ten minutes; that Azure copy is sent `no-cache`). `server/src/s3.js` is
  its S3 reader (SigV4 by hand, keys from the instance role through IMDSv2, which needs metadata hop limit 2 in
  Docker, or from `AWS_*` in the environment; `AUDIO_ENDPOINT` only for the tests' stand-in); `server/src/voice-id.js`
  is the one recording id rule and ElevenLabs request (`elevenRequest`, with its hint and full stop for texts of one or
  two words), shared with `tools/record.js`. `server/src/eleven.js` makes an unrecorded course sentence with ElevenLabs
  on its first `tts` request when `ELEVENLABS_API_KEY` is set (`ELEVENLABS_LIVE=0` turns it off): `tts` goes bucket
  recording, then a file it made before (`MEDIA_DIR/live/<2 hex>/<id>.mp3`, same id rule, with `live/manifest.jsonl`),
  then ElevenLabs now, then Azure (sent `no-cache` when standing in). Limits: `ELEVENLABS_MONTHLY_CREDITS` (default
  20000 per calendar month, from the `character-cost` header or 0.4 a character, table `eleven_usage`, totals only),
  the learner's daily allowance (reserve/refund as for Azure), `ELEVENLABS_CONCURRENCY` (default 2, queue of four per
  call slot), 8 s per sentence for the learner (the call goes on up to 30 s and is kept), and an hour without calls
  after quota_exceeded or a refused key (15 s after a 429, a 5xx or no answer). `say` (tutor text) never reaches it.
  Admins get the month's credits and the ceiling in `speech/config` (`eleven`) and the start-up log; no screen shows
  them (the tutor's usage is shown nowhere either). `speech/config` gives `synth` (Azure on) and `recorded`
  (a tag of the list, put in audio addresses as `r`); with recordings and no Azure key, `voice` is true and the browser
  reads an unrecorded line with the device's voice, then goes back to the server for the next. `server/src/events.js` records sign-in
  attempts (table `signin_events`, 30 days, a coarse device label, never an address, raw user-agent or token) for
  `GET /api/admin/access`, which feeds `#access`; recording never blocks a sign-in. `SETUP-CLOUD.md` lists the outside
  services. `server/src/tutor.js` is the tutor's proxy to the Claude API (`@anthropic-ai/sdk`, the server's one
  added dependency): the browser builds the prompt and names the task (`kind`), the server picks model, effort and
  output size from `KINDS`, streams the reply as server-sent events, and keeps amounts only in `tutor_usage` (daily and
  monthly dollar limits). `SERVED` lists the tasks it answers (all seven); `AI.can(task)` in `js/core.js` reads it
  from `GET /api/tutor/config` and is the one rule for whether a task is offered; screens draw tutor parts through
  `AI.slot(task, on, off)`, which swaps them in place when the answer arrives after first paint; without the backend
  there is no tutor (`AI.can` false, the screens' "not available" state). Every tutor call takes `AI.signal()`, aborted on navigation (`AI.leave` in `render`); the server also
  checks a parsed reply's sense (`fits`) before sending it. Tutor-written text read aloud goes by `POST
  /api/speech/say` (`opts.tutor` on `Speech.say`/`sayBtn`): made in memory, never cached on disk or by browsers. nginx
  logs paths without query strings (`log_format noquery`). To make all course audio ahead of time: `node tools/voice-list.js | docker compose exec -T app node
  src/prerecord.js` (the list comes from driving the real app; rerun after content changes). `nginx/default.conf.template` takes its rate limits from the environment.
  `nginx/version.sh` is the nginx container's entrypoint: it hashes `index.html`, `js/`, `content/` and `css/` at each start; nginx puts
  the hash in `<meta name="italiano-version">` and answers `GET /api/version` with it (open, `no-store`). It fails closed:
  a missing `index.html`, a missing folder or one with no files (Docker makes a missing mount an empty folder) stops it
  with a message, so nginx does not start (an unreadable file does too, but only when not run as root, which it is in the image) (under
  `restart: unless-stopped` the container keeps restarting: see `docker compose logs nginx`).
  `Refresh` in `js/core.js` compares the two (asks `version?t=<time>`; back in view, on each move between screens at most
  once a minute, every ten minutes) and reloads once per version per tab (record in sessionStorage), on a move or after 60 s
  hidden and idle (`idle()` in `js/app.js`: no round, typed text, audio, recording, tutor call or reply, flashcards, result
  screen, sign-out), after asking for the version and `GET /api/me` again and `Store.settle`; after an automatic attempt that failed
  no automatic one is tried for a minute (Reload still works). Otherwise a short notice fixed at the bottom with Reload
  and a close (closed for that version in that tab, until a reload that did not bring the version). Inert without the
  backend tag. Screen parts that need the microphone go through `Speech.slot(on, off, back)` (like `AI.slot`), so they
  appear in place when the speaking check arrives after the first paint; the exception is a round's own
  speaking question (`js/exercises.js`), which reads `Speech.canListen()` when each question is drawn.
- `tools/validate.js`, `tools/make-pack.js`, `LANGUAGE-PACKS.md` — content check and language-pack tooling
  (make-pack keeps the translations of a list that grew at the end; drills may number 20-84; `--level a1` limits it to one level).
- `content/a1.js` is the rebuilt A1 (20 units, `epoch: 2`, switched in on 2026-12-11 from the staging file
  `content/next/a1.js`, which is gone; the 12-unit A1 before it is `tests/fixtures/a1-before-rebuild.js`, for the content
  pipeline's tests only). A level's content number (`epoch`, tools/SCHEMA.md): saved progress keeps the number per level
  (`ep`), and a higher one drops that level's unit marks, deal records, misses, mock-exam result and flashcards (`epochs` in
  `js/core.js`, also in the sync merge: the level's part comes from the copy with the higher number; tests/epoch.test.js,
  tests/stack.e2e.js). The A1 preview's old keys (`italiano.preview.v1`, `.state.v1`, `.srs.v1`) are dropped at load.
  Admins' preview of the staged A2 (`content/next/a2.js`, top of `js/core.js`, `NEXT`): Options, "Preview the next A2",
  on the self-hosted copy only; this browser only (flag `italiano.preview.a2.v1`). With it on, core.js loads the staged
  file right after itself and the published A2 is ignored; progress lives in `italiano.preview.a2.state.v1`/`.srs.v1`
  (a fresh one takes the real settings), is never synced, and the real keys are not read or written; a bar on every
  screen says so and leads out (`Store.preview`); the level and its units carry a "Preview" label, packs are not applied
  to it (English), and its mock exam waits for the level's `exam` and all 16 units (`I.examReady`). A non-admin's flag
  is dropped at sign-in check (the staged file is then asked for once). Otherwise `ITALIANO.register` ignores a module
  with `next: true`. Tests: tests/preview.test.js with tests/fixtures/next-a2.js (never the real staged file). nginx's
  version hash covers every folder under `content/`, so the staging folder counts.
- `tools/content/` (`run.js`, README.md) — the pipeline for new drills, phrases and comprehension questions written by
  model agents: tag drills with their grammar section (`g`), write, mechanical gate, two blind solvers (accept or drop,
  never rewrite), append by text with reload-and-compare, a review sheet, and pack-todo / pack-apply for translators.
  Its working files go to `tests/out/content/`.

## Course structure
One unit = one week = three sessions of short blocks (keys in `BLOCKS` in `js/app.js`): Learn (w, g, p1),
Listen and speak (d, dt, sh, p2), Exam skills (r, wr, or, c, q). A week is complete at 70%+ in `q`.
A unit with In pratica material (`pratica`, `realia`, `listen`; tools/SCHEMA.md) has a fourth session, In pratica, before
Exam skills: `tx` (the transaction heard and read, its useful phrases and questions, then the learner's part line by line:
speaking check or self-rating), `pt` (everyday texts and monologues with their questions) and `p3` (a mixed round, deck
`pq`); its weekly check is 20 questions (16 otherwise). Listening items there go through Speech in the named voice and
are left out without a voice or with "I can't listen right now". `qlang: "it"` shows questions and instructions in
Italian; a grammar section with `beyond: true` is labelled and never in the mock exam. Every A1 unit has this material (a
transaction, 35 realia and 10 monologues in all, `qlang: "it"` from a1-11, `beyond` on the third section of a1-15 and
a1-19); A2-B2 have none. The test fixture `tests/fixtures/pratica-unit.js` (appended to A1 by `tests/pratica.test.js`
only) has every field. A1 units also have lexical `fields` over their 28-63 words and 20-31 phrases (validate.js gives
units with In pratica material their own counts, tools/SCHEMA.md); the screens do not show the fields yet.
Each level ends with a mock exam in the five CILS sections (`examView` in `js/app.js`, scale in `I.examScale` in
`js/tasks.js`). A level with its own `exam` tasks (tools/SCHEMA.md) builds the sections from the units' In pratica
material in Italian (`Rounds.exam`): listening is not marked without sound (`un: { by: "quiet" }`), writing is the mean
(rounded down) of the tutor-marked `exam.writing` task and a rule-marked form, speaking starts with the examiner's
questions (unmarked); A1 has its own (3 writing, 3 speaking, 2 forms, 10 examiner's questions), A2-B2 keep the exam as it was. At A1 and A2 each section is out of 12 and passed at 7 (60 in all), at B1 and B2 out of 20 and passed
at 11; every marked section must pass. The tutor marks writing and speaking out of 20 and the browser converts
(`I.fromTwenty`: 11 → 7, 10 → 6). A writing or speaking section without a tutor mark (rated by the learner, left,
or no tutor) is shown as not marked, takes no part in the pass rule, and the result says so. Results saved before
this rule (no `v: 2`) are shown out of 20 as old and never count as passed.
Beside the units, "Le basi" (js/basics.js) has six topics of short steps (the alphabet, numbers, countries, days,
months and dates, the time);
a step passes at 80% on the first try, a topic is mastered when all its steps pass, and nothing in it changes a week's
completion or the weekly check.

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
The live copy is the self-hosted site (`tools/deploy.sh`, SETUP-CLOUD.md). The public Claude artifact that used to carry the
course (slug `9c880629-5dbc-4a13-9669-a39b07f5f916`) was deleted on 2026-12-12 at the owner's request, with its saved
progress; nothing is published there now.

## Known gaps
- Basics (js/basics.js) Italian is made by rule and its accepted answers were chosen by rule; Claude read them and three
  review rounds checked them, but no native speaker has. Keyboard focus in Basics rounds (the first option takes the
  focus only after a key; Enter held or within 400 ms of a question is ignored) was tried in Chromium only. The recorded Basics audio has not been made or checked yet
  (rerun the pre-recording: `node tools/voice-list.js` lists its texts). The alphabet and countries topics (2026-12-10)
  are made by rule from tables Claude wrote (letter names and their variants, the city spelling alphabet, the spelled
  words, the countries from `tools/content/specs/a1/basics-countries.json` plus i Paesi Bassi); no native speaker has
  checked them, and their audio (letter names said alone, long spellings) has not been recorded or listened to. Clock faces are small on phones (the "pick the
  clock" options, about 100 px), and on 320 px screens the reference card's rows wrap.
- Italian content was written by Claude and has not had a native-speaker review. That includes the whole rebuilt A1
  (written by model agents from specifications, each item read or solved blind by two other models, then fix rounds;
  tools/content/specs/a1/README.md): no person has read it. The spare personal names (people outside the story who
  carry grammar in drills and examples) have one identity each, chosen by Claude in the names task (2026-12-11,
  `identities` in tools/content/specs/a1/cast.json, hand-edited; about 35 sentences renamed or changed to fit); no person
  has checked that each reads as one plausible person. Still open: pronunciation (no unit teaches it), and
  more variety of exercise formats. Its Russian and Hebrew are not made yet: 1,054 of 6,978 slots per language were carried
  from the old A1 (same Italian and English), the rest is `EN:` (the lang test fails until it is translated).
- Written formats: a2-04 (12 tasks, 12 true/false, 4 ordering runs, written by Claude in one pass and not solved blind)
  and A1 (237 tasks, 159 true/false, 20 ordering runs, through the rebuild's readers); no person has checked that each
  ordering run has one order or each match pair fits one side only. The new screens were tried in headless Chromium only.
- Exam writing and speaking tasks at A2-B2 are the level's own unit tasks (their model answers can have been seen) until the exam
  gets its own (a later slice): the model answer, once shown, ends tutor marking for that section, and the tutor is told the
  model answer and to give no pass to a copy of it.
- Typed answers (gaps, verb forms, pairs, missing letters) accept only the course's form plus a drill's `also`; no
  native speaker has checked them. 709 of 2,340 drills are typed: in A1 674 (445 with `base` and `typed: true` from the
  rebuild's blind solve, the rest by the closed-set rule); in A2-B2 by the closed-set rule only (the open blind solve that
  sets `typed` has not run there). Their English decides between articles and prepositions; known second answers are in
  `also`. Tables marked with `verb`/`pairs` were marked by Claude. That includes the items added through
  content pipeline in A2-B2 (the old A1's share left with it): each
  was written by one model, passed the mechanical gate, was solved blind by two other models and read once more in a
  whole-level pass, but no person has read them. The review sheets (`tests/out/content/<level>/sheet/`, not in the repo)
  list the items most worth a person's look.
- Generated practice items (`Pool` in `js/exercises.js`: gap-fills, verb forms, listen-and-choose, sentences from examples
  and dialogue lines) were chosen by rule and read once by Claude; no native speaker has reviewed them. A gap-fill is
  decided by the translation shown under it, and its wrong options were picked by rule, not by a person. Word order
  accepts only the course's order and shows any other order of the same words, unscored.
- Without Azure or a recording, real male and female Italian voices depend on the device. The self-hosted copy uses Azure
  Speech when a key is set. The automated tests use stand-ins (`tests/mock-services.js`); both Google sign-in and
  Azure (four voices, scored and free speaking check) were also tried by hand against the real services on 2026-12-08.
- In a scored speaking check Azure's "heard" text leans towards the expected sentence, and a wrong short word
  can still score well, so the drill is lenient about single-word substitutions.
- Sync is whole-document, newest wins. A browser that has never been in step with an account cannot overwrite it
  (marker `italiano.based.v1`), but a device that was in step long ago and saves before its first load finishes
  can still replace newer server progress. A change made during sign-out's own requests is kept in the browser
  (with the learner's email) until that learner signs in again or someone else does.
  Content numbers (`epoch`): a tab still running the code from before a level's switch keeps whatever `ep` it received and
  can save old-level progress under the new number until Refresh reloads it (at its next move); not tried by hand. A1's
  switch (epoch 2) is the first real use of the epoch and pack-carry tools; it has been tried only in the automated tests,
  not by hand on a device that holds old A1 progress.
- The ElevenLabs recordings (all of A1, 5,187 files; not in git; ElevenLabs output under ElevenLabs' terms, not under
  the course's Creative Commons licence) were checked by machine only: every tenth was transcribed back and compared;
  one- and two-word items were sent with a preceding-context hint and a full stop. Nobody has listened to them all.
  Serving them from S3 (`server/src/recorded.js`) was tried against the tests' stand-in only, not against real S3, an
  instance role or the metadata hop limit. A dialogue whose lines are partly recorded switches between the ElevenLabs
  and Azure voices line by line (with Azure off, between ElevenLabs and the device's voice).
- The server's live ElevenLabs path (`server/src/eleven.js`) was tried only against the stand-in in
  `tests/mock-services.js`, not the real service: the `quota_exceeded` answer, the `character-cost` header and what a
  402 means are as ElevenLabs documents them, unchecked. Sentences it makes are on the server's disk only (`media`
  volume, `live/` and its manifest), not in the bucket, and are lost with the volume until a tool uploads them. Short
  texts (one or two words) get the `previous_text` hint and a full stop, as the bulk recordings did; nobody has
  listened to live-made ones. A learner who waited 8 seconds hears Azure while the call goes on (up to 30 s) and is
  kept, so a slow call is still paid for. The monthly ceiling counts calendar months, which need not match the
  ElevenLabs billing cycle.
- The recorded course audio (Azure) was checked by machine only: every file decodes, and about 1,100 of the 4,830 texts were
  transcribed back by Azure and compared (that is how the spoken "barra", "punto" and English table cells were found;
  `spoken()` and `tableSay()` in `js/core.js` now clean text before any voice). Nobody has listened to all of it.
- The Russian and Hebrew packs were translated by Claude without native-speaker review (the pipeline's new items by one
  model, then checked by another, which corrected about 4% of them). Known unevenness in Hebrew: personal names are in
  Latin script in some units and Hebrew script in others. In Russian the new items write personal names in Cyrillic.
- Sign-in problems (`#access`): rows without an email are capped (120 per 10 minutes, 1,000 kept), so a steady
  trickle of anonymous trips to Google can push out real "did not come back" rows (rows with an email are protected);
  the "did not come back" banner can be set off by anyone who opens the sign-in link and never finishes (the
  server-side one cannot), and both banners stay up to 24 hours after the cause is fixed; `joined` is inferred
  from the account's creation time; until the invite-code hooks land, attempts carry no wrong-code count or detail.
- `tools/.packwork/build.js` (local only) also rewrites unit translations from its stale `out/` files: after running it,
  keep the committed units and take only `ui` from its result (done that way for the sign-in problems strings).
- The content pipeline (`tools/content/`) has run once for each level (one writing round). Ten grammar sections
  are still under its target of 12 tagged drills: a2-08, b1-01 (two), b1-03, b1-04 (two), b1-05, b1-08, b1-09, b2-08 (the
  rebuilt A1 came from its own steps, `next.js`; run.js's targets are for the classic unit shape, and its tests run on the
  old A1); some existing drills carry no section tag where the two taggers disagreed. The
  gate's word check drops some good items (irregular passato remoto such as "ruppe", a few ordinary words), and near
  copies of a unit's own sentences were the main reason among the 144 items the whole-level read held back.
  The whole-level read's holds and English fixes (`hold.json`) and the pipeline's other working files live under
  `tests/out/content/`, outside the repo.
- Tutor prompts (built in the browser) were reworded after a 50-case model test (`tools/tutor-eval/`: feedback and
  chat "corrected" correct Italian, rules stated as "always"); the new wording has not been re-run against a model.
- The tutor answers every task (models default to `claude-sonnet-5-5`). The automated tests use the stand-in in `tests/mock-services.js` (and, for the screens in `tests/run.sh`, the in-page server stand-in `tests/fake-backend.js`); against the real Claude API it was tried once by hand on 2026-12-10 (one call per task on the local stack: all seven answered, fallback beta and structured outputs accepted, 2 to 10 seconds each, about 4.5 cents in all), not under load and not through Cloudflare; the dollar
  amounts are estimates from list prices (a server-side fallback is priced as the requested model; a call cut before the API reports its usage is estimated from its length; deleting a learner also removes their usage from the month's total). The stand-in does not check JSON-schema
  keywords, so a schema the real API would refuse can pass the tests; in the one trial by hand the slowest first event
  (writing feedback, schema and fallback beta together) took about 10 seconds against the 45-second deadline.
- The admins' preview of the staged A2 (2026-12-17) was tried only in headless Chromium against the in-page backend
  stand-in (tests/preview.test.js), not by hand on the self-hosted site, through nginx or Cloudflare, on a phone, or
  with the real staged file; tests/stack.e2e.js does not cover it.
- The staged A2 (`content/next/a2.js`, 16 units and its own `exam`, 2026-12-22) was written by model agents from
  specifications, each piece read or solved blind by two others, with one whole-unit read per unit: no person has read
  it. Its Russian and Hebrew are in `content/next/lang/<code>.js` (a copy of the whole pack with the A2 section
  made by `tools/pack-carry.js --out`; nothing loads it, and the preview stays English; at the switch the section is
  carried into `content/lang/` with pack-carry, `--pack` that file): 5,449 texts per language translated by Sonnet
  agents (`run.js pack-todo/pack-apply --pack ... --next ...`), of which the 1,591 the translators saw without their
  Italian (transaction lines, everyday texts, monologues, statements, tasks) were read against the Italian by a second
  model (71 Russian and 90 Hebrew corrections: address, gender, floor numbers); the rest (4,083 per language with the carried ones: words, grammar, phrases, drills, dialogue) were read against the
  Italian and English by a second model on 2026-12-23 (74 Russian and 136 Hebrew corrections: Lei or tu put in the
  plural, gender, word senses, `entro`, conditionals, names left in Latin script); each text was read once by one
  checker, quickly, and no person has read any. Recordings: all 4,347 of its
  sentences were made on 2026-12-22 and 23 and are in the bucket with the manifest; none was transcribed back or
  listened to. Transformation kinds `join` (two sentences into one with a given
  word; six tasks in a2-03, a2-13, a2-15) and `impersonal` (no task yet) are an instruction in the table of
  js/exercises.js: the automated tests do not play one, and neither was tried in a browser. Its readings offer a third answer,
  "Non si sa" (a statement keyed `null`, two per reading; the reading's other statements then offer it too), and its
  33 sorts carry their instruction in Italian (`askIt`, 11 with Italian labels): written by one model, the statements
  answered blind by two others from the reading alone; six older false statements were reworded so that the third
  answer cannot be argued for them. The two formats are played by tests/formats.test.js on a2-04 with made-up pieces,
  not on the staged file. `tools/voice-list.js --next a2` lists the staged level for recording (not covered by a test).
- The installable site (web manifest, 2026-12-13) was not tried on any phone: installing, Google sign-in and audio inside
  the home-screen app (iPhone above all), and how the maskable icon is cropped, are unchecked.
- Not yet tried by hand: on an iPhone, Listen on tutor text starts playback after a network round trip, which iOS
  Safari may refuse (the page then falls back to the device voice). Free speaking tasks get the transcript only after the learner stops, not live. The sign-in page (`public/login.js`) is in
  English, Russian and Hebrew.
- The course version changes only when nginx starts: files changed without restarting nginx are not announced, and a
  server-only change (`server/`, `.env`) reloads nobody, and a page reads `tutor/config` and `speech/config` once per load.
  The first deploy carrying `Refresh` cannot reach tabs already open (their code lacks it). On phones timers stop in the
  background, so the reload comes at the next move; the automatic reload (and its timers, faked in `tests/stack.e2e.js`)
  was not tried by hand on an iPhone, a home-screen web app or through Cloudflare, nor whether Cloudflare passes
  `/api/version` uncached. The "saves before its first load finishes" sync gap applies to an automatic reload as to one by hand.
  The notice is fixed at the bottom of the window; how it sits with a phone's on-screen keyboard open was not tried.

## Licence
Non-commercial: code under PolyForm Noncommercial 1.0.0, content under CC BY-NC-SA 4.0.
