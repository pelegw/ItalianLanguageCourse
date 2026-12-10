# Content module format

Each level is one file `content/<level>.js` (a1.js, a2.js, b1.js, b2.js) that calls
`ITALIANO.register({...})` exactly once. Plain browser JS, no imports. Use double-quoted
strings; real UTF-8 accents (è, à, ò, ù, ì, é). Curly apostrophes are NOT used: write `l'amico`
with a plain '.

```js
ITALIANO.register({
  level: "A1",                    // "A1" | "A2" | "B1" | "B2"
  title: "Primi passi",           // short Italian name of the level
  blurb: "One English sentence on what you can do after this level.",
  units: [ UNIT, UNIT, ... ]
});
```

UNIT:
```js
{
  id: "a1-01",                    // <level lowercase>-<2 digits>, sequential
  title: "Ciao!",                 // short Italian title
  subtitle: "Greetings and introductions",   // English
  goals: ["Greet people", "Say your name"],   // 2-4 short English can-do statements
  vocab: [                        // 16-22 entries. [italian, english, exampleIt, exampleEn]
    ["buongiorno", "good morning", "Buongiorno, signora!", "Good morning, madam!"],
    // nouns carry their definite article: "il ragazzo", "la casa", "l'amico".
    // verbs in the infinitive: "mangiare" -> "to eat". Every entry has an example sentence
    // that uses only words/grammar the learner has met up to this unit.
  ],
  grammar: [                      // 1-3 sections
    {
      h: "Essere: io, tu, lui/lei",          // English heading
      body: "Plain-English explanation, 2-5 sentences. Use **bold** for Italian forms and *italics* for emphasis. No HTML. Separate paragraphs with \n\n.",
      table: [ ["io", "sono", "I am"], ["tu", "sei", "you are"] ],   // optional; rows of 2-4 cells
      tcols: "sie",                   // required with `table`: which cells are Italian, English, ... (see below)
      examples: [ ["Io sono Marco.", "I am Marco."] ],                // 2-4 pairs [it, en]
      verb: ["essere"],               // optional, conjugation tables only: one infinitive per Italian column after the
                                      // subject column (null for a column that holds two verbs, "dormire / finire"). The
                                      // forms can then be typed from "noi ___ (andare)" and the table's forms hidden on the
                                      // grammar page. validate.js checks it names exactly the table's Italian columns.
      pairs: "plural"                 // optional, instead: the table's first two cells are Italian words in this relation,
                                      // "participle" | "plural" | "feminine" | "opposite"; each row is asked both ways, typed
                                      // A `verb` mark that gives no typed form (subjects that are not only pronouns, every cell
                                      // with "/" or brackets) still serves "Hide the forms" on the grammar page; validate.js
                                      // prints a warning ("!") for it and it is kept only where hiding the forms is wanted.
    }
  ],
  // Grammar tables: `tcols` is one string for every row, or an array with one string per row. One letter per cell:
  //   i  Italian, shown in serif and read aloud by the row's speaker button
  //   s  Italian like i, but read together with the next cell (a subject: "io" + "sono" is spoken "io sono"); other cells
  //      are joined with a pause. Put it on the subject column of conjugation tables.
  //   e  English explanation, never spoken; language packs translate these cells and only these
  //   m  mixed: Italian words then an English annotation in brackets ("bene (adverb)"): shown like e and translated by
  //      packs, the voice reads only the part before " ("
  //   -  neither (an ending like "-o", a stem like "sar-", "+ congiuntivo"): shown as is, not spoken, not translated
  // A cell that mixes both languages in some other way ("a + city") is "e". An `i` cell is still not read if it holds a
  // "+" formula or only a stem ("andr-"); in cells, "(m.)", brackets, "x/y", a leading "=" and a leading number ("0 zero")
  // are cleaned for the voice. A row with nothing to read gets no button. `thead: true` makes row 0 a heading: never
  // spoken, all "e" unless `tcols` is an array whose entry 0 says otherwise (Italian heading cells stay serif).
  // Never guess a cell's language from its words: write it down here. validate.js rejects English words in i/s cells.
  // Everything the voice is given (any text) goes through `ITALIANO.spoken` (js/core.js): " / ", " ... ", " - " and "→"
  // become pauses; nothing else is touched.
  phrases: [                      // 10-18 complete, natural sentences [italian, english] (16 is the target),
    ["Come ti chiami?", "What's your name?"],   // 3-9 words each, built from this unit's vocab+grammar.
  ],                              // Used for listening dictation, word-order and speaking drills.
  dialogue: {
    title: "Al bar",              // Italian
    setting: "Two students meet at a café in Bologna.",   // English, one sentence
    lines: [                      // 8-12 lines, exactly two speakers, [speaker, italian, english]
      ["Marco", "Ciao! Come ti chiami?", "Hi! What's your name?"],
    ],
    questions: [                  // 3-6 comprehension questions in English, 3 options, a = index of correct.
      { q: "What is the woman's name?", options: ["Anna", "Giulia", "Sara"], a: 1 }
    ]                             // A visit shows 3, dealt: with 6, the next visit asks the other 3.
  },
  drills: [                       // 20-48 fill-the-gap items targeting this unit's GRAMMAR (see the extension below)
    { q: "Io ___ italiano.", a: "sono", options: ["sono", "sei", "è"], en: "I am Italian.", g: 0 }
    // q has exactly one ___ ; a is the exact text that fills it; options has 3-4 entries and
    // includes a; en is the English meaning of the full sentence. Exactly one option may be correct.
    // Hints in en where Italian marks what English does not: (formal) or (informal) only at the very end
    // ("Are you Italian? (formal)"), (plural) right after "you" or "your". Phrases carry no such hints.
    // g (optional): the 0-based index of the grammar section the drill practises. "Why?" then names that section
    // only, and the practice rounds let the sections take turns. Leave it out for a drill on vocabulary or a fixed
    // expression. Once a unit has more than 22 drills and any of them has g, each section needs at least 6. The target
    // is 12 per section (a narrow one-rule section may stop short of it); the cap of 48 leaves room for that even in a unit whose existing drills lean to one section.
    // No two drills of a level may complete to the same sentence.
    // Typed answers (optional): base: "essere" (the base form, shown in brackets after the gap: "Io ___ (essere)
    // italiano."), also: ["Di"] (other answers right when typed; never one of the options), typed: true (set by the
    // pipeline once two blind solvers typed the answer without options; typed: false keeps a drill a choice even when the
    // closed-set rule below would type it: a second right answer `also` cannot list safely). A drill is typed (p2, the weekly check) when it
    // has typed or base, or when its answer and every option are in one closed set (articles; prepositions with and
    // without the article; possessives; c'è / ci sono; forms of questo / quello: `CLOSED` in js/exercises.js). A typed
    // answer is checked by ITALIANO.gradeForm: strict, accents off are right with a note unless that makes another word,
    // no one-letter tolerance; only the answer and `also` are accepted.
  ],
  roleplay: {
    scenario: "English, 1-2 sentences, addressed to the learner: the situation and what they must achieve.",
    role: "English: who the AI tutor plays, e.g. 'a friendly barista in Rome'.",
    starter: "Italian opening line the tutor says first."
  },
  culture: "One or two English sentences with a concrete cultural or usage tip tied to the unit."
}
```

Rules
- Italian must be correct, natural, contemporary standard Italian. Double-check articles,
  agreement, accents (perché, è, più, può, città, caffè, lunedì), elisions and auxiliaries.
- Progression: each unit only relies on vocabulary/grammar from earlier units of the same and
  lower levels plus what it introduces itself. Higher levels use richer, longer sentences.
- No duplicate Italian entries inside one unit's vocab. Avoid repeating vocab across units of
  the level unless essential.
- In `drills`, vary the position of the correct option (do not always put it first).
- In dialogue `questions`, vary `a` across 0, 1, 2.
- English is written for an English-speaking adult learner. No emoji.
- Validate before finishing: `node tools/validate.js content/<level>.js` must print OK.
- A phrase must not repeat a vocab example or a dialogue line of its unit (`--full`). The few repeats written before
  that check are listed in `KNOWN` in tools/validate.js and stay as they are.
- New drills, phrases and questions are added with the pipeline in `tools/content/` (README.md there): written by one
  model, kept only when two others solving blind agree, appended at the end of the lists.
- Learners' saved progress points at items by position: flashcards as `unitId:index` into `vocab`, and the practice
  rounds' record of what was dealt and missed as an index into `drills`, into `Pool.sentences` (vocab examples, then
  grammar examples section by section, then dialogue `lines`, then `phrases`, all in one list) and into `Pool.forms`
  (conjugation-table cells in order), into `Pool.pairs` (the `pairs` tables' rows, deck `fp`, so adding a conjugation table
  never moves them), and the dialogue's and the reading's questions are dealt by their index too (the written formats: above). So in
  a published unit only `drills`, `phrases`, `dialogue.questions` and `reading.questions` may grow, and only at the end
  (phrases are last in the sentence list and the questions are not in it, so no other index moves).
  Adding, removing or reordering a `vocab` entry, a grammar example, a dialogue line, a grammar section or a row or
  column of a conjugation table shifts every later sentence or form index: learners then see repeats and a wrong
  "You missed this one earlier". Never reorder or delete anything; to retire an item, correct it in place.

### Written formats (optional): `tasks`, `tf`, `order`
A unit may carry any of these; only such a unit gets them (and the generated sorts) in p1, p2 and the weekly check, each
replacing an item so the rounds keep their length. Units without them play exactly as before. validate.js checks every
field (`checkFormats`, also used by tests/formats.test.js); language packs translate the English in them by position.

```js
  tasks: [                                 // 1-16 (10-14 is the target), any order; they only grow at the end
    // F3 matching, one scored answer (right with at most one slip). kind: "qa" (question and answer), "halves" (two halves
    // of a sentence), "colloc" (verb and what goes with it), "opposites", "signs" (left a sign in Italian, right its
    // meaning in English, translated by packs); every other kind is Italian on both sides. 4-6 pairs (5 is the target);
    // no text twice on a side or on both sides, and no right side may also fit another left side (write them so).
    { t: "match", kind: "halves", pairs: [["Mentre aspettavo il treno,", "ho letto il giornale."], ...] },
    // F5 sorting: one card at a time, a button (key 1-3) per bin; one scored answer, right with at most one slip.
    // ask: English instruction; bins: 2-3 English labels (translated), or Italian words with binsIt: true (not translated);
    // items: 6-10 [Italian text, bin index], each text once (it belongs to exactly one bin), at least 2 per bin.
    { t: "sort", ask: "Essere or avere? ...", bins: ["essere", "avere"], binsIt: true, items: [["cadere", 0], ["rompere", 1], ...] },
    // F7 a text with gaps: each ___ in text is one gap, answered in turn and filled in the text; each gap scores one.
    // gaps (4-10, as many as the ___): { a, options } (2-4 different options, a among them; shown shuffled) or a typed gap
    // { a, base, also } (base: the form shown in brackets, required; also: other right answers; strict, ITALIANO.gradeForm).
    // en: the English of the whole text, shown after the last gap. title (Italian) optional. Not in the weekly check.
    { t: "passage", title: "Una domenica al lago", text: "... io e Carla ___ di andare al lago. Mentre ___ il sole ...",
      gaps: [{ a: "abbiamo deciso", options: ["decidevamo", "abbiamo deciso"] }, { a: "prendevamo", base: "prendere" }, ...], en: "..." },
    // F10 transformation, typed, strict (gradeForm): from (Italian) rewritten as a; also: other right answers; en: the
    // English of the answer, shown under the sentence (it decides the answer). how: "formal" | "informal" | "plural" |
    // "singular" | "negative" | "past" (passato prossimo) | "imperfect" | "pronoun" | "question" (names the instruction).
    { t: "transform", how: "past", from: "Ci spaventiamo per il rumore.", a: "Ci siamo spaventati per il rumore.", also: ["Ci siamo spaventate per il rumore."], en: "We got scared because of the noise." }
  ],
  dialogue: { ...,
    // F4 true or false, in Italian (Vero / Falso), shown with the text: 4-8 (6-8 the target), 30-70% true, both answers
    // present. [statement, true/false, English (shown after the answer, translated by packs), proof]: on a dialogue the
    // index of the line that proves it, on a reading words quoted exactly from the text; the proof is shown after the answer.
    // A false statement must be plausible and plainly false by the text.
    tf: [["Marta non ha avuto paura.", false, "Marta wasn't frightened.", 7], ...],
    // F6 ordering: runs [from, to] (inclusive) of 4-6 lines that have one possible order (two blind solvers must rebuild
    // it), not overlapping, at most 8; tapped (or Enter) in order, Backspace takes the last back; one answer, exact.
    order: [[0, 4], [7, 11]] },
  reading: { ..., tf: [["Quella mattina c'era il sole.", false, "That morning it was sunny.", "pioveva forte"], ...],
    order: [[0, 3]] },                     // on a reading the runs count sentences: Pool.textSentences (paragraphs, then a
                                           // break after . ! ? before a capital)
```
Saved progress: `tasks` are dealt by index (deck `tk`), and `tf`, `order` and the generated sorts by fixed slots of deck `x`
(`Pool.marks`: dialogue tf 0-15, reading tf 16-31, dialogue order 32-39, reading order 40-47, gender sort 48, "who says it"
49), so each of these lists may grow only at its end and no list moves another. Where they go: p1 one match or sort and the
gender sort; p2 one passage, transformation or match, and one true/false, ordering or "who says it" on the dialogue; the
weekly check one match, sort or transformation and one true/false or ordering (on the dialogue or the reading).
Generated by rule (`Pool.gender`, `Pool.speaker`): masculine or feminine from the unit's nouns with il, lo, la, i, gli, le
(not l', not words that name a person of either sex, not a word with both articles in the course; 6-8, two a side), and
"who says it" from the dialogue's lines of 4 words or more said by one speaker only.

### What the practice rounds build from this material (js/exercises.js)
Besides drills, vocab and phrases, the rounds make questions from what a unit already has, so write it with that in mind:
- Every vocab example, grammar example, dialogue line and phrase is a candidate sentence for dictation, shadowing,
  word order and "listen, what does it mean?". A sentence is skipped if it has a digit, `→`, a spaced dash, a slash, `...`,
  brackets or quotation marks, or repeats another; dictation takes 3-9 words (at most 60 characters), word order 3-8
  words (at most 48 characters, one sentence). A dialogue line is used on its own only when the voice picked for the
  sentence is its speaker's gender. Its English is the translation given next to it, so keep translations faithful.
- A vocab entry whose example contains the word itself, exactly once and in the same form (`il caffè` in "Un caffè,
  per favore."), becomes a gap-fill. The example's translation is shown under it and is what decides the answer, so a
  word of the English gloss must appear in the example's translation ("coffee" in "A coffee, please."). Entries whose
  example uses another form ("mangiare" / "Mangio...") are skipped; that is fine. The wrong options are words of the
  same class (nouns with the same article; verbs; other expressions of several words; other single words; capitalised
  only beside a capital) already taught in earlier units (of this level and the ones before; never the unit's own words),
  topped up from later units of the level only to make a pool of five, and whose glosses share no word with the answer's
  gloss or the translation shown. Near-synonyms the glosses cannot tell apart go in `APART` in js/exercises.js.
  When a cloze turns out to have a second right answer, add `[answer, wrong option]` to `APART`, written the way
  `apart()` compares them: the head without its article, lower case, accents as written ("perché", "è un peccato").
- Word order accepts the sentence's own order; the same words in another order are shown with the sentence and not
  scored, because another order is often also correct.
- A conjugation table (`tcols` rows starting with `s`, subjects that are only pronouns: io, tu, lui/lei, Lei, noi, voi,
  loro) gives "choose the right form" items, one per Italian cell; cells with `/`, brackets, `+`, `=`, digits, `!`, `?`
  or stems are skipped. With `verb` the same item is typed in p2 and the weekly check, and a form found in one row only
  is also asked the other way ("vado: who?", a choice). A `pairs` table gives one item each way per row (the prompt must
  be in no other row of its column; "(m.)" is dropped); these are `Pool.pairs`, their own deck (`fp`), section by
  section, so marking a new section with `pairs` moves only later pairs items (a few repeats at worst) and never a form.
- Every single-word headword (lower-case letters, 4 or more) can be asked from its missing letters: the meaning and the
  word with its hard letters hidden (double consonants, gn, gl, sc, ch, gh, qu, h, a final accent; else two consonants),
  typed whole, strictly (deck `v`, letters mode: once in p1, p2 and the weekly check).

### Basics ("Le basi", js/basics.js): frozen decks, and what it relies on
Basics content is not written in `content/`: every item comes from the generators in js/basics.js (`num`, `euro`,
`clock`, `time24`, `date`, `DAYS`, `MONTHS`). The twelve decks (`DECKS`: n1–n5, d1, m1, m2, t1–t4) map an index to an
item, and saved progress (`Store.s.basics[step]`: seed, day, cycle mask, misses `m`, best `b`, rounds `n`) points at items
by that index, so a published deck must never be reordered or changed; add a new step id instead. `tests/basics.test.js`
holds each deck's size and checksum. Everything Basics can hand to a voice is `Basics.sayable()` (deck texts, the runs of
days and months, "Oggi è … Domani è …"); `tools/voice-list.js` lists it.
From js/exercises.js it relies on these item fields (all optional for other items):
- `nokeys`: a choice without number badges or number keys (digit options); its first option takes the focus instead,
  only when the last input was a key, and Enter on an option is ignored when held or within 400 ms of the question.
- `quiet`: nothing about the item is spoken (a round played with "I can't listen right now").
- `pic()` and option `node()`: a clock face drawn instead of, or above, text; `ltr` on a match (right column in digits).
- type items: `digits`, `inputmode` (numeric, decimal or text), `grade(given)` returning "ok", "alt", "accent", "joined",
  "bare" (a date without its article: right, with "Learn it with its article"), "no", or `{ g, note }` for an answer
  with its own note; `sayAfter` (what is said after; digits never are); `promptIt`.
- build items: `exact` (only this order), `ask`.
- `onFirst(ok)` (the item keeps its own misses), `again`, `about` and `rules` for "Why?"; `extra` (shown, not scored)
  and `badge()` (a label above the question) for the Basics items in a unit's practice round.
- `sayBtn(text, { name })`: the button's label names the word for screen readers.
- `Deal.take(uid, pool, n, want, { rec, misses, missed, pred })` with Basics' own record, so `Store.s.deal` is untouched.

## Extension (required): exam-skills fields and more drills

The learner is preparing for the CILS/CELI exams, and each unit is one week of study in three
sessions. Every UNIT therefore also carries:

```js
  // `drills` must now have 20-22 items in total (same format and rules as above).
  reading: {
    title: "Una cartolina da Roma",          // Italian
    text: "Italian text. Paragraphs separated by \n\n.",
          // length by level: A1 60-90 words, A2 100-140, B1 170-220, B2 240-300.
          // An exam-style text type: postcard, message, notice, ad, email, short article, review,
          // blog post, interview... It recycles this unit's vocabulary and grammar.
    en: "Full English translation of the text.",   // A1 and A2 ONLY. Omit the field for B1 and B2.
    questions: [                              // 4-8 (target: 6 at A1/A2, 8 at B1/B2), three options each, a = index of the correct one
      { q: "Where is Anna writing from?", options: ["Rome", "Milan", "Naples"], a: 0 }
    ]                                         // A1/A2: questions and options in English.
  },                                          // B1/B2: questions and options in ITALIAN (as in the exam).
  // A visit to the reading block asks 4 of them, dealt: the next visit asks others while there are any. The mock exam
  // takes 3 dialogue and 4 reading questions per unit at random.
  writing: {
    prompt: "English task, exam style, 1-3 sentences: text type, reader, and what to include.",
    words: [30, 50],                          // target length [min, max]: A1 25-50, A2 50-80, B1 90-130, B2 140-190
    model: "A model answer in Italian within that length, using this unit's language."
  },
  speaking: {
    prompt: "English monologue task, exam style: what to talk about for about a minute.",
    points: ["3-4 short English bullet points to cover"],
    model: "A model spoken answer in Italian: A1 3-4 sentences, A2 5-6, B1 6-8, B2 8-10."
  }
```
Vary `a` across the reading questions. The validator checks these when run with `--full`:
`node tools/validate.js --full content/<level>.js` must print OK.
