# Roadmap

Things asked for and not built yet. Known gaps in what exists are in `CLAUDE.md`.

## Asked for

- **Report a problem.** A button in the app that opens a new GitHub issue for this repository, filled in with
  where the learner was (screen, unit, exercise) and the course version. To decide: issues on GitHub are public
  and need a GitHub account, so learners without one need another way (for example a form the server files for
  them), and nothing personal (email, progress) may go into the issue text.
- **Thematic enrichment at each level.** Optional topic packs beside the weekly units, for vocabulary and
  activities that matter to particular learners: IT and computers, sport, and others to be chosen (work,
  cooking, travel, music, health are candidates). Each pack fitted to its level's grammar, with words, phrases,
  a dialogue or reading and exercises, translated into Russian and Hebrew, and not counted towards a week's
  completion (like "Le basi").
- **Installable on a phone.** Web app manifest, icons, the iPhone tags and open nginx paths for them; no
  offline cache. Google sign-in inside the installed app on an iPhone has to be tried by hand first.
- **More natural voices.** Compare ElevenLabs with the current Azure voices for course audio; Azure stays for
  the speaking check. Waiting for a key in the local `.env`.

## Follow-ups to finished work

- The rebuilt A1 (switched in on 2026-12-11): translate its Russian and Hebrew (5,924 slots per language, by unit and
  field: `node tools/content/run.js pack-todo ru|he`), record its audio, show the lexical `fields` on the words page, give
  the spare personal names their identities (deferred), teach pronunciation, vary its exercise formats further, and
  have a native speaker read it.
- A second writing round for the ten A2-B2 grammar sections still under twelve drills.
- Pre-record audio for the new content and "Le basi" on the server.
- A native speaker's read of a sample of the Italian, starting from the review sheets.
- Republish the Claude artifact copy with the new content.
