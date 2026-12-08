# Adding an explanation language (Russian, Hebrew, ...)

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

Adding course content: each level is one file in `content/` (format in `tools/SCHEMA.md`,
checked by `node tools/validate.js --full content/<level>.js`).
