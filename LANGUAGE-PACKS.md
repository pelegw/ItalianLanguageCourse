# Adding an explanation language (Russian, Hebrew, ...)

Russian (`content/lang/ru.js`) and Hebrew (`content/lang/he.js`, right-to-left) are included; English is the
default. Both were translated by Claude and have not been reviewed by a native speaker.

The course teaches Italian; everything said *about* the Italian (interface, glosses, grammar
notes, tasks) is English by default and can be replaced by a language pack. The tutor's
explanation language is separate and already works for English, Russian and Hebrew
(Options → "The tutor explains in").

1. Generate a skeleton with every English string:
   `node tools/make-pack.js ru "Русский" "Russian"` or `node tools/make-pack.js he "עברית" "Hebrew" rtl`
2. Translate `content/lang/<code>.js`. Replace each `"EN: ..."` value; fill the empty `ui` values.
   Leave Italian untouched. Anything not translated falls back to English, so a pack can be partial.
3. Load it: add `<script src="content/lang/<code>.js"></script>` after `content/b2.js` in `index.html`.
4. The language then appears under Options → "Interface and lesson language". Right-to-left packs
   flip the layout; Italian always stays left-to-right.

After adding interface strings or course content, run the same command again with just the code
(`node tools/make-pack.js ru`): translations already made are kept and only the new strings come back as
`"EN: ..."` or `""`. A content list that grew at the end (new drills, phrases, questions) keeps the translations of its
first entries; every change of length is printed, and a list that shrank loses all its translations with a warning
(lists must only grow: tools/SCHEMA.md). `node tools/content/run.js pack-todo ru` lists the new `EN:` slots for
translators and `pack-apply ru` writes their work into slots that are still open (tools/content/README.md). If you reword existing English, delete its old translation in the pack so it is offered again.
`tests/lang.test.js` fails while any `"EN: ..."` value is left in a pack.
The written formats (tools/SCHEMA.md) carry English too, matched by position like everything else: `dialogue.tf` and
`reading.tf` (one translation per statement), and `tasks` (one entry per task: `{ ask, bins }` for a sort, `{ ask }` when
its bins are Italian (`binsIt`), `{ en }` for a text with gaps or a transformation, `{ right }` for a "signs" match, `{}`
for any other match).
In pratica (tools/SCHEMA.md) adds, per unit: `pratica: { setting, lines: [English of each line], phrases: [[function,
English], ...], tf: [...] }`, `realia: [{ en, tf, questions }, ...]` and `listen: [{ en, tf, questions }, ...]` (one entry
per realia or monologue, each part only where the unit has it). In a unit with `qlang: "it"` a question is Italian and only
its English gloss is translated: its entry is `{ en }` instead of `{ q, options }`. Per level, the mock exam's own tasks:
`levels.<L>.exam: { writing: [{ prompt }], forms: [{ en }], speaking: [{ prompt, points }], questions: [English, ...] }`.

Adding course content: each level is one file in `content/` (format in `tools/SCHEMA.md`,
checked by `node tools/validate.js --full content/<level>.js`).
