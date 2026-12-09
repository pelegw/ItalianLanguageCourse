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
      examples: [ ["Io sono Marco.", "I am Marco."] ]                 // 2-4 pairs [it, en]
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
  phrases: [                      // 8-10 complete, natural sentences [italian, english],
    ["Come ti chiami?", "What's your name?"],   // 3-9 words each, built from this unit's vocab+grammar.
  ],                              // Used for listening dictation, word-order and speaking drills.
  dialogue: {
    title: "Al bar",              // Italian
    setting: "Two students meet at a café in Bologna.",   // English, one sentence
    lines: [                      // 8-12 lines, exactly two speakers, [speaker, italian, english]
      ["Marco", "Ciao! Come ti chiami?", "Hi! What's your name?"],
    ],
    questions: [                  // 3 comprehension questions in English, 3 options, a = index of correct
      { q: "What is the woman's name?", options: ["Anna", "Giulia", "Sara"], a: 1 }
    ]
  },
  drills: [                       // 20-22 fill-the-gap items targeting this unit's GRAMMAR (see the extension below)
    { q: "Io ___ italiano.", a: "sono", options: ["sono", "sei", "è"], en: "I am Italian." }
    // q has exactly one ___ ; a is the exact text that fills it; options has 3-4 entries and
    // includes a; en is the English meaning of the full sentence. Exactly one option may be correct.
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
- Learners' saved progress points at items by position: flashcards as `unitId:index` into `vocab`, and the practice
  rounds' record of what was dealt and missed as an index into `drills`, into `Pool.sentences` (vocab examples, then
  grammar examples section by section, then dialogue `lines`, then `phrases`, all in one list) and into `Pool.forms`
  (conjugation-table cells in order). So in a published unit only `drills` and `phrases` may grow, and only at the end.
  Adding, removing or reordering a `vocab` entry, a grammar example, a dialogue line, a grammar section or a row or
  column of a conjugation table shifts every later sentence or form index: learners then see repeats and a wrong
  "You missed this one earlier". Never reorder or delete anything; to retire an item, correct it in place.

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
  or stems are skipped.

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
    questions: [                              // exactly 4, three options each, a = index of the correct one
      { q: "Where is Anna writing from?", options: ["Rome", "Milan", "Naples"], a: 0 }
    ]                                         // A1/A2: questions and options in English.
  },                                          // B1/B2: questions and options in ITALIAN (as in the exam).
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
