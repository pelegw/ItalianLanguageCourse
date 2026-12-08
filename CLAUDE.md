# Italiano A1–B2

Interactive Italian course (A1→B2) aimed at the CILS/CELI exams. Plain HTML/CSS/JS, no build step.

## Layout
- `index.html`, `css/app.css` — shell and styles. Italian text uses the `.it` class (serif); explanations use the sans.
- `js/core.js` — content registry, saved progress (`Store`), speech (`Speech`), tutor access (`AI`), helpers. All platform-specific features go through this file.
- `js/i18n.js` — language packs; every English UI string goes through `I.t("...")` (the English text is the key).
- `js/exercises.js` — question builders (`Q`, `Rounds`) and the round runner (`I.run`).
- `js/tasks.js` — dialogue player, flashcards, writing/speaking tasks, tutor chat, tutor-written stories.
- `js/app.js` — screens and hash router (`#a1-03`, `#a1-03-p1`, `#esame-a1`, `#review`, `#tutor`, `#listen`, `#speak`, `#options`).
- `content/<level>.js` — one module per level; format and rules in `tools/SCHEMA.md`.
- `tools/validate.js`, `tools/make-pack.js`, `LANGUAGE-PACKS.md` — content check and language-pack tooling.

## Course structure
One unit = one week = three sessions of short blocks (keys in `BLOCKS` in `js/app.js`): Learn (w, g, p1),
Listen and speak (d, dt, sh, p2), Exam skills (r, wr, or, c, q). A week is complete at 70%+ in `q`.
Each level ends with a mock exam in the five CILS sections; pass = 11/20 in every section.

## Checks (run before every commit)
`tests/run.sh` — validates content, syntax-checks JS, and plays through the app in headless Chromium.
It must end with `ALL CHECKS PASSED`.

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
- Real male and female Italian voices depend on the device; pre-generated audio (Azure Speech was the
  recommendation) is the planned fix.
- No Russian or Hebrew language pack exists yet; only the tutor explains in those languages.
- Self-hosting needs a tutor proxy, browser speech recognition and a sync backend (see README).

## Licence
Non-commercial: code under PolyForm Noncommercial 1.0.0, content under CC BY-NC-SA 4.0.
