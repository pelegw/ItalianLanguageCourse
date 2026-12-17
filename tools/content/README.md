# Adding written content: drills, phrases, comprehension questions

New items are written by model agents and kept only when two other models, solving blind, agree with the writer.
Every check accepts or drops; nothing ever rewrites an item. A bad item therefore costs yield, not correctness, and
the writer makes about a third more than is needed.

Targets per unit: 12 drills per grammar section (each tagged `g`), at most 84 drills in all, 16 phrases, 6 dialogue
questions (English at every level), 6 reading questions at A1/A2 (English) and 8 at B1/B2 (Italian); the app shows 3
and 4 per visit and deals the rest. Format: `tools/SCHEMA.md`.

One entry script, `node tools/content/run.js <step> ...`. Options for every step: `--units a1-03,a1-04` (default:
every unit of the level), `--root DIR` (a copy of the course to work on; default this repository), `--flow DIR`
(packets and results; default `tests/out/content/<level>`, gitignored). Every step can be run again; on malformed
input it prints `refused: ...` and exits 1 without writing.

Agents read one packet file and write one JSON file; the packet names both. They must not read anything else (the
flow folder also holds the keys, in `checked/` and `accepted/`).

| # | Step | Command | Packets (in the flow folder) | Agents write | Result |
|---|---|---|---|---|---|
| 1 | Tag existing drills | `tag prepare <level>` | `packets/tag/<unit>.md` | `raw/tag/a/<unit>.json`, `raw/tag/b/<unit>.json` (two taggers, e.g. Sonnet and Opus) | |
| | | `tag import <level>` | | | `tags.json` (agreed), `log/tag.json` (disagreements: no tag) |
| | | `tag apply <level>` | | | `g: N` added to the drills in `content/<level>.js` |
| 2 | Write | `write <level> [--round N]` | `packets/write/<unit>.rN.md` | `raw/write/<unit>.rN.json` (writer, e.g. Opus) | |
| 3 | Gate | `check <level> [--round N]` | | | `checked/<unit>.rN.json`, `log/gate-<unit>.rN.json` |
| 4 | Blind solve | `blind prepare <level> [--round N]` | `packets/blind/s1/<unit>.rN.md`, `packets/blind/s2/...` (with three planted items each) | `raw/blind/s1/<unit>.rN.json`, `raw/blind/s2/...` (two solvers, different models, fresh context) | `plants/<unit>.rN.json` (the plants and the ids shown; never given to a solver) |
| | | `blind import <level> [--round N]` | | | `accepted/<unit>.rN.json`, `log/blind-<unit>.rN.json` |
| 5 | Merge | `merge <level>` (reads `hold.json` if there is one) | | | appended to `content/<level>.js`, `merged.json`, `log/merge.json` |
| 6 | Human check | `sheet <level>`; after a defect `sheet <level> --all --units <unit>` | | | `sheet/<level>-review.html`, `sheet/<level>-review-<units>.html` (open in a browser; Export gives the verdicts as JSON) |
| 7 | Translate | `node tools/make-pack.js ru` (and `he`), then `pack-todo ru` | `tests/out/content/pack-ru/packets/batch-NN.md` | `tests/out/content/pack-ru/raw/batch-NN.json` (translators) | `todo.json` |
| | | `pack-apply ru` | | | translations in `content/lang/ru.js` |
| - | Correct an item later | `replace <level> <file.json>` | | | the item replaced in place; its slots in every pack back to `"EN: ..."` (then step 7) |

After 7: `node tests/lang.test.js` (part of `tests/run.sh`), then the audio (`tools/voice-list.js`, see CLAUDE.md) and
`tests/run.sh`.

## What each step checks

- **tag**: both taggers must give every drill exactly once, `g` an index or `null`. A drill is tagged only when both
  give the same section; `null` from either means no tag. `apply` adds `g` as text, reloads the file and compares it
  with the old content plus exactly those tags, then runs `validate.js --full`; on any difference the file is put back.
  A drill that already has another `g` is refused. Tagging alone may leave a section under 6: the floor of 6 per
  section applies only once a unit has more than 22 drills, i.e. after new ones are merged. The packet says a fixed
  expression is `null` only when no section of the unit teaches it (a unit with an idioms section gets its idiom
  drills tagged); the tags already taken were made with the older wording.
- **write** refuses a unit whose drills carry no `g` yet. A unit that already has what every target asks for (counting
  items accepted and not merged yet) gets no packet: `write` prints "<unit>: nothing more needed" and goes on (exit 0,
  also when no unit needs anything). The packet holds the unit (grammar, vocabulary, dialogue,
  reading), the grammar headings of every earlier unit, the existing drills by section, every vocab word taught before
  the unit, the counts to write, the rules and trap list, and the output format: a one-line `why` per wrong option,
  `evidence` for each question, `newWords`. The counts: what brings each section to 12, given the content and what
  earlier rounds accepted and merge has not appended yet, with the unit at most 84 drills in all (tagged, untagged and
  new; the thinnest sections first); then about a third more as spares, but never more drills in all than the cap
  leaves room for (each section's line says how many it has room for, and the packet says how many drills the unit
  has, how many are in no section, and that those fill the cap too; b1-01, with 19 of 22 untagged, was asked for 36
  and is now asked for the 26 that can be merged). The packet says fewer, clearly different drills beat near-copies. From round 2 the packet also lists the items accepted earlier and not merged yet (with the
  existing ones, so the counts match what is shown) and the items the solvers rejected ("do not resubmit"). The rules
  include the hint convention, at most five drills of a section sharing one set of options, fewer drills where the
  rule's own contrast is also correct Italian (`nel bagno` / `in bagno`), prices and times in English options written
  as the text writes them, people kept consistent with the dialogue and reading, and `bar` translated as café; and,
  from the A2 review: build new sentences from the vocabulary (a sentence of the unit with a word changed, or two items
  on one sentence, is dropped), no run of three words in more than three items of the unit and batch, three options of
  one kind in a question, a gap whose options differ in what the section teaches, and per section at least a quarter
  of the drills with the contrast form as the answer and each form of the section's table as an answer at least once.
  It shows the unit's facts (every dialogue, reading, vocabulary and grammar-example sentence of 3+ words naming one
  of the unit's people or places: the speakers and capitalised words inside sentences) under "do not contradict",
  next week's grammar headings and drills under "do not preempt", and asks for no question the existing ones already
  ask, even in other words.
- **check** (the gate), per item; failing items go to the log with the reason:
  - every item gets its id and kind from the gate (a writer's own `id` or `kind` is ignored); ids are unique;
  - drills: exactly one run of three underscores and no other underscore, exactly 3 options distinct after
    normalising (case, punctuation, spaces; none with a leading or trailing space) containing the answer, `g` a
    section, `en` given, a reason for every wrong option, no curly quotes, no trap pair ("una" against "un'");
  - hints in the English: `(formal)` or `(informal)` only at the very end of a drill's `en`, `(plural)` only right
    after "you" or "your"; a phrase's English carries none of them;
  - the completed sentence is not already a sentence of the level, nor a sentence of the unit's dialogue lines or
    reading text, nor an item of another batch or round (also one the solvers rejected), nor earlier in this batch;
  - no wrong option, filled in, makes a sentence the course uses anywhere, whole or as the gap's own sentence (that
    would prove it right);
  - the completed sentence (or phrase) uses only words met by this unit: a word is known when the course has used it
    by then (everything Italian in the unit, the earlier units and lower levels), when it is a numeral (0-999,
    thousands, years, ventuno/ventotto, -tré, vent' before a vowel; ordinals primo-decimo from a1-12), or when it is a
    form of a known word made with an ending the course has taught by that unit: noun and adjective endings, present
    tense (-are from a1-04, -ere/-ire and -isc- from a1-07), reflexive verbs (a1-09), participle (a1-18), imperfetto, futuro, condizionale,
    congiuntivo, gerundio, passato remoto, -issimo, -mente, pronouns joined to an infinitive, and from a2-09 a
    one-syllable imperative doubling its pronoun (dammi, dimmi), each from the unit whose grammar section teaches it
    (`TAUGHT` in lib.js, checked against the headings by the tests). Forms of one tense also share a stem with each
    other (farete beside farò); a verb met only in a tense with endings no other word has (cercavo, aspetterò,
    parlando, cercato) gives its stem to the other tenses (cercato at a2-04); an -ere participle may keep the stem's i
    (piaciuto); a word cut short before another is known when the whole word is (qual, buon, aver). An infinitive does
    not give a present-tense stem (parlare is not "parlar-e", which let parlarono through before b2-03). Still unknown
    in A2's replay, as words the course has not met there: lungo (a2-01, met in a2-03), moltissimo (a2-06, -issimo is
    taught in a2-08), attenta (no form of attento anywhere in A1-A2). Nothing else counts: a word that only shares its
    first letters with a known one is unknown. Any other word must be declared in `newWords`, at most one, and sends
    the item to the human sheet;
  - phrases: 3-9 words, end in `. ! ?`, nothing that keeps a sentence out of the practice rounds (digits, slashes,
    brackets, quotes, `...`), not already in the level;
  - near-copies (drills completed with their answer, and phrases): not a near-copy of a sentence of the unit (vocabulary
    and grammar examples, grammar-table cells of 3+ Italian words, dialogue lines and their sentences, reading
    sentences, phrases, drills), of a drill of the next unit, or of an earlier item of the batch (a twin: the first is
    kept). Words are compared normalised, split at spaces and apostrophes, cut to a crude stem (two letters off a word
    of five or more). Near-copies: both 4+ words and the longest run of shared words in order covers 2/3 of the longer;
    or both 3+ content words and the shared content words in order cover 4/5 of the longer; or the new sentence (5+
    words) lies whole inside a longer one. Replayed on A2's 400 accepted items (2026-12) it drops 11 of the 32 a
    reviewer held (9 of the 16 near-copy phrases, 3 of them as twins, the near-copy drill a2-04 d02, and a2-05 d18) and
    9 others, most of them the pattern the reviewer held elsewhere ("Il treno è più comodo dell'autobus" beside the
    vocabulary's "Il treno è più economico dell'aereo"). Lower thresholds catch a few more held items for many more
    others (in the exploration, 2/3 down to 0.6: 3 more held, 9 more others);
  - overused props: a run of three words with at least two content words may be in three items of the unit (all its
    sentences count as one) and the batch; a fourth is dropped (A2's replay: 2 drops, "quando ero piccolo" and "un
    certo punto", neither of them held. Of the reviewer's examples, the third batch item with "in cinque minuti" is
    dropped, as a near-copy before this check; "andare in pensione" varies in form (andranno, andrà), so no run of
    three words repeats; "pioverà" is in two batch items, and the unit's own six sentences with it count once);
  - questions: in the expected language (dialogue: English; reading: English at A1/A2, Italian at B1/B2; told
    apart by counting English and Italian function words, which reads all 294 existing questions right), 3 distinct
    options, `a` 0-2, `evidence` the words of one dialogue line or reading paragraph, at least 20 characters or the
    whole line (or sentence), without a speaker's name; not a question the unit already asks about the same text (a
    question about the dialogue is compared with the dialogue's questions, one about the reading with the reading's;
    across the two only when the keyed answer is the same too), nor one of another batch or round (a question the
    solvers rejected cannot come back in round 2).
- **blind**: each solver sees only what the learner sees: the gap sentence, its translation and the options in an order
  of its own; the dialogue or text, the question and its options; a phrase and its translation. No answers, reasons
  or evidence. Solver s1 letters its options A, B, C and s2 X, Y, Z, so a verdict file given to the wrong solver is
  refused. Every option not picked gets `{"v": "wrong", "because": ...}`, `{"v": "possible"}` or `{"v": "unsure"}`;
  `because` is `form`, `grammar` or `english` for a gap sentence, `text` or `absent` for a question, and `import`
  refuses a `wrong` without one. The packet tells solvers to say `unsure` or `possible` when they hesitate, and its
  JSON example holds placeholders, not answers. An item is accepted only if both solvers pick the key, call every
  other option `wrong` (not `possible` or `unsure`) and call the Italian natural, and, for gap sentences and phrases,
  both call the English a faithful translation (`faithful: yes`). The accepted item keeps both solvers' reasons.
  A solver who finds no option right gives `pick` as `null` (`""`, `"none"`, `"-"` or no `pick` are read the same),
  marks the options it can and says why in `note`; the item is dropped with "sN: no option is right" and the note.
  The packet also says that Sentences carry no (informal)/(formal) hint by the course's convention, that an option
  that does not answer the kind of question asked is a fault (`natural: no`), and, with each text, lists the questions
  the course already asks about it with their options (no answers) and asks whether a new question can be answered
  from them or without the text (`natural: no`). A question both solvers accepted with both wrong options marked
  `absent` gets `flags: ["guessable: ..."]` in `accepted/` (nothing in the text competes with the answer) and goes on
  the review sheet with its flag.
  - **plants**: `prepare` adds three known-bad items to each batch's packets at random places: an existing drill of
    the batch's unit or an earlier one shown with the English of another such drill (caught when `faithful` is not `yes`); an existing question of
    the unit whose right option is replaced by a wrong option of another question on the same text, of the same kind
    (when, where, who, why, how, how much, yes/no, what ... do, what: by the first words), so no option is right and
    none is odd: from the same text where it has one, else a wrong option of a question of that kind in another unit
    of the level (the nearest earlier first), noted in the plants file; only when the level has no other question of
    that kind, any question of the same text (noted too). The packet's list of existing questions leaves out the
    question the plant was made from, and its donor when that is on the same text (caught when the solver says `natural` is not `yes`, gives `faithful` other than `yes`, calls some option not
    picked anything but `wrong`, or writes a note); and, when `tools/content/traps/<level>.json` exists, one of its
    hand-written traps (items shaped like checked items, each with its `unit` and `must`: `faithful`, `natural`,
    `others` or `any`, the field that must not come back clean; a question trap only in its own unit, a drill or
    phrase trap in its unit or an earlier one), else another swapped drill. So a week-1 packet gets no passato prossimo
    plant. When the drills up to the unit are too few, or no trap fits, the nearest later unit is used and the
    plants file says so in `notes`. A `null` pick on a question or drill plant always counts as caught. Every item in a
    packet, real or planted, is shown under an id that only gives its kind and place (`b1-06.r1.d03`); the real ids and
    the plants are kept in `plants/<batch>.json`, which no packet names. `import` checks the plants first: a verdict
    file that passes any plant cleanly is refused whole, to be done again by a fresh solver (the message gives the
    solver, the batch and how many plants passed, never which item was planted). Plants never reach `accepted/` or
    the logs. Everything else is dropped with the reasons in `log/blind-*.json`. `prepare` refuses a checked batch with
  an id twice. `import` checks every batch and imports each one whose two files are valid and catch every plant; at
  the end it lists each refused file (missing, malformed with its problems under the ids the solver saw, or a plant
  passed) and a line `to solve again: s2 a1-11.r1, ...`, and exits 1. A batch the gate produced again after its
  packets were made is listed under `to prepare again`. A batch already imported from the same packets and verdict
  files (`log/import-<batch>.json`) is not redone, so replacing one refused file and running `import` again takes
  only that batch.
- **merge** appends accepted items not merged before, up to the targets and the cap of 84 drills (the thinnest sections
  first; the rest are logged as spare), and skips any sentence or question already in the level. Reviewers' decisions
  go in `hold.json` in the flow folder (optional): `{"hold": [{"id": "a1-05.r1.d12", "why": "..."}], "prefer":
  ["a1-06.r1.d11"], "fix": [{"id": "a1-05.r1.d03", "field": "en", "to": "...", "why": "..."}]}`. A held item is never
  merged (logged "held by review: <why>"); preferred items are taken first within their section (or list); a fix
  rewrites, before merging, a drill's `en` or the `q` of a question written in English (dialogue questions, and
  reading questions at A1/A2) and is recorded with the item in `merged.json` (`fix: {field, from, to, why}`); a fix of
  anything else (Italian, options, a phrase), of a held item, a second fix of one item, an English with a gap or a
  misplaced hint, and an id that is not an accepted item are refused. At most 5 drills of one section may
  share a set of options (compared normalised, in any order; the existing drills count): past that merge logs the
  item as "same options as N others" and takes the next. Among a section's candidates it takes preferred ones first,
  then those whose answer would not make one answer (the answer string, normalised: cheap, so "andavo" and "era"
  count as different answers even though both are imperfetto) more than 2/3 of the section's drills (from 3 drills
  on), then the option set least used so far, then batch order. Answer balance orders, it never refuses: with room
  left, a heavy answer still goes in. A unit whose new
  drills would leave a section under 6 (the floor; the target stays 12, but a narrow one-rule section may not honestly
  reach it) gets its phrases and questions but not its drills (write a round 2: `write <level> --round 2` asks only
  for what is still missing; at most two rounds). A section that ends between 6 and 11 is logged as a "short section". Options are put in a seeded
  order (writers tend to put the answer first) and a question's `a` follows its key. The file is reloaded and compared
  with the old content plus exactly the new items, then `validate.js --full` runs; on any problem the file is put
  back. `merged.json` records what was merged by the item's content (with its id), so a later `check` that gives ids
  again cannot mislabel anything; delete it if the content file is put back to an earlier state.
- **sheet**: per unit one drill of each section, one phrase and one question, chosen at random but the same every
  run, plus every item with a flag (guessable), a new word or a solver's note, and every drill both solvers excluded
  by the English only. Not done: a flag for a drill whose three options share what the section teaches (A2's
  a2-02 d11); no cheap rule told it apart, so it is only a writer rule.
  Each drill shows its section, the gap sentence with the gap marked, the translation, the completed sentence, every
  wrong option filled in with the writer's reason and the solvers' (`form`, `grammar`, `english`; `text`, `absent`),
  and both solvers' verdicts. A drill where both solvers say every wrong option is excluded only by the English is
  marked: it tests vocabulary, not the rule. Any defect in a unit means reading that unit's whole batch: `sheet <level> --all --units <unit>`.
- **replace**: a bad item found later is corrected in place, never deleted (indices must not move). The file:
  `{ "unit": "a1-03", "list": "drills" | "phrases" | "dialogue.questions" | "reading.questions", "index": 5, "item": ... }`,
  the item written as in the content file, plus `"newWords": [...]` if it needs one. The item must pass the gate's
  mechanical checks (against the level without the item it replaces; no reasons or evidence). The content is reloaded and compared, `validate.js --full` runs, and the
  item's slots in every language pack go back to `"EN: ..."` so no stale translation survives; then step 7.
- **pack-todo / pack-apply**: `make-pack.js` keeps the translations of a list that grew and offers only the new
  entries as `"EN: ..."`. `pack-todo` lists every `EN:` slot of the units and levels (not interface strings) with its
  Italian, in batches of 80, with ids that stay the same between runs and carry the language (`ru-...`). `pack-apply`
  writes a translation only into a slot that still holds `"EN: "` and the same English; a translated slot is never
  touched. It refuses a file with another language's slots and translations that are empty, still English, or change
  `**`, `___` or paragraph breaks; slots of an earlier todo.json are skipped with a message. It reloads the pack and
  compares before writing. Never run `tools/.packwork/build.js` for this.

## Whole units: rebuilding a level into a staging file

`tools/content/next.js` (called by `run.js`) builds whole new units from the specifications in
`tools/content/specs/<level>/` (README.md, targets.json, `<unit>.md`) into a staging file, `content/next/<level>.js`:
a level module like `content/<level>.js` (`level: "A1"`, `next: true`, units a1-01 to a1-20), **never loaded by
index.html** (and ignored by `ITALIANO.register` if it were). The rebuilt A1 was switched in on 2026-12-11: the staging
file became `content/a1.js` (`next: true` dropped, `epoch: 2`) and `content/next/` is gone. The steps below refuse
`content/<level>.js` (a published level only grows at the end); to run them on A1 again, copy it back to
`content/next/a1.js` with `next: true`, and switch it in again the same way when done: with the next `epoch` when saved progress of the level must be dropped,
with the same one when only pieces were replaced in place (the names task, 2026-12-11, kept `epoch: 2`). Every step takes `--level a1 --file content/next/a1.js`; others: `--round N` (default 1), `--flow DIR`
(default `tests/out/content/a1next`), `--specs DIR`, `--originality FILE` (default
`tests/out/content/originality/a1.json`, read only if present, never put in a packet), `--root DIR`. Any input path
under `tests/out/dieci` is refused, and a packet that would name a textbook or the surveys is not written.

Each packet is one self-contained markdown file with the agent's instructions at the top, the exact reply path and
the JSON shape; the agent reads only that file and writes only that reply. Models: **writers Opus**; the two
**readers** (`r1`, `r2`) and the two **solvers** (`s1`, `s2`) are **Sonnet and Opus**, one each, never the same model
twice on one packet and never the model that wrote it (when Opus wrote, prefer Sonnet for `r1`/`s1` and a fresh Opus
context for `r2`/`s2`; a fresh context every run). A reply with a planted item passed is refused whole: run that
reader or solver again with a fresh agent.

Once for the level, the ledger (headwords):

    node tools/content/run.js ledger prepare --level a1 --file content/next/a1.js
      # writer (Opus) reads  packets/ledger/writer.r1.md   writes raw/ledger/writer.r1.json
    node tools/content/run.js ledger import  --level a1 --file content/next/a1.js
      # reviewer (Sonnet) reads packets/ledger/review.r1.md writes raw/ledger/review.r1.json
    node tools/content/run.js ledger review  --level a1 --file content/next/a1.js     # -> ledger.json
    # if ledger.json says fields are short: the same three with --round 2, 3, ...
    node tools/content/run.js ledger add a1-05 "personal data and documents" "il modulo" "form" noun --why "..." ...
      # one headword a unit plainly needs, through the import's rules (ledger/added.json, ledger.json rewritten); also
      # add it to the specification (<unit>.md, targets.json, required-words.json, README section 5) so both agree

For each unit, in order (a unit's known words are the earlier units' staged text and ledger words):

    node tools/content/run.js core prepare a1-05 ...          # Opus: packets/core/a1-05.r1.md -> raw/core/a1-05.r1.json
    node tools/content/run.js core import a1-05 ...           # gate -> core/a1-05.r1.json, log/core-a1-05.r1.json
    node tools/content/run.js core read-prepare a1-05 ...     # packets/read/{r1,r2}/core-a1-05.r1.md
      # r1 (Sonnet) and r2 (Opus) -> raw/read/{r1,r2}/core-a1-05.r1.json
    node tools/content/run.js core read-import a1-05 ...      # -> core/a1-05.state.json (accepted, still needed)
    # still needed? core prepare/import/read-prepare/read-import a1-05 --round 2, 3, ... (asks only for what is missing: what
    # is through the gate of a round not read yet counts as there, and the packet quotes it so it is not repeated)
    # words reported as unknown and accepted by the orchestrator: allow/a1-05.json {"words": [...], "why": "..."}
    node tools/content/run.js core merge a1-05 ...            # into content/next/a1.js, reloaded and compared
    node tools/content/run.js practice prepare a1-05 ...      # Opus: packets/practice/a1-05.r1.md -> raw/practice/a1-05.r1.json
    node tools/content/run.js practice import a1-05 ...       # gate -> practice/a1-05.r1.json
    node tools/content/run.js solve prepare a1-05 ...         # packets/solve/{s1,s2}/a1-05.r1.open.md and .md
      # each solver: the .open packet first (fresh run), then the main one -> raw/solve/{s1,s2}/a1-05.r1[.open].json
    node tools/content/run.js solve import a1-05 ...          # -> practice/a1-05.acc.r1.json
    node tools/content/run.js practice merge a1-05 ...        # appended to the unit; --round 2 for what is short
    node tools/coverage.js a1 --file content/next/a1.js       # what is still missing (exit 1 while anything is)

Once at the end: `exam prepare | import | read-prepare | read-import | merge` (same pattern; Opus writes, r1/r2
read). `status` prints per unit which steps are done, counts written / through the gate / kept, and the yield.

What each gate does:

- **ledger import**: the reply is refused whole if a field's count is not what it asked, a headword is already in the
  level (also with another article) or twice in the reply, a noun lacks its definite article, a verb is not one word in
  the infinitive, `pos` is missing, or the word is on the refuse list (Le basi: numbers, days, months,
  basics-countries.json; a field's "(not `x`)"). The review packet adds two planted known-bad words (a placed noun with
  the wrong article); keeping one refuses the reviewer. Kept and moved words carry today's entry; required words the
  specification's English.
- **core import**: refused whole if the vocabulary is not exactly the unit's ledger headwords, two glosses are the same,
  or a grammar section's `h`, `table` (every cell), `tcols`, `verb`, `pairs`, `beyond` differ from targets.json.
  Dropped with a reason (log/): a list item (example, phrase) with a word the unit does not know (reported with the
  word, and "headword of a1-11" when it is a later unit's), a sentence of 5+ words already in the course or an earlier
  staged unit (kept material and headwords excepted: a short everyday formula may come back), a sentence
  twice, a title equal to one on the originality list, three or more of its names together (the cast excepted), one
  of its places, a piece of the wrong shape (validate.js `checkPractice`/`checkFormats`, the lengths in targets.json).
  `tf`, `order`, `questions` and a form's `fields` sent at this stage are taken off and logged (`stripped`), never a
  reason to drop. `writing2` is the specification's kind: a request (prompt, words, model) or, for a form, only an
  English `prompt` (the form is the realia; merged as `{ kind: "form", realia, prompt }`). A headword the round's packet
  did not list (added to the ledger later) is asked in the next round, not a refusal.
  A text (dialogue, transaction, reading, everyday text, monologue, model) with unknown words is kept and listed; it
  cannot be merged until those words are in `allow/<unit>.json` or another round replaces it. Known words: the earlier
  units and this unit's headwords with their inflections (lib.js word check, with the rebuilt level's map of where each
  ending is taught; a headword with its article is a noun, so its plural is known even beside a verb of that stem), the
  forms in this unit's tables and the Italian its specification names in backticks (not in the lexical fields, the
  progression, a "must not" line, or after "not", "no", "without"; not the old wording of an edit), function words with
  their elided forms (dell', nell', un', and quest', com', dov' as their full words), the cast's names, Le basi words from
  the unit that links them, c'è / ci sono from a1-04, numerals also cut short (trentun).
  **Formula words**: a transaction's useful phrases may bring up to 4 words the unit does not otherwise know (fixed
  counter formulas: "Basta così."), each in one of those phrases and none a headword of a later unit; they are known in
  that transaction's lines and in practice items about the transaction, nowhere else (a drill, statement or question
  on another text that uses one is dropped at practice import, "formula words of the transaction"). More than 4 and
  none counts as known. `status` lists each unit's formula words.
- **Type changed in the specification**: an accepted everyday text whose type is not the one the specification now
  asks for (a1-01's name badge, a `card` until writing task 2 needed it as a `form`) is needed again: the next core
  round asks for it with the reason, and `core merge` waits for it.
- **Unknown words in chosen texts**: `core merge` reads every chosen text (and model) again with today's lexicon and
  today's `allow/<unit>.json`, and refuses the merge while any uses a word the unit does not know, naming the piece and
  the words; `status` lists them. Either allow the words or write another round, which asks for the text again and
  quotes the words not to use.
- **English-only rounds and short packets**: a round that asks only for English fixes and at most two pieces gets a short
  packet (the job, the rules, what has English, what to write with the pieces quoted, the output format; when new
  Italian is asked, also the exact parts, the specification's parts for it and the known words; never the whole
  specification). A piece held for its English in a unit already merged is put in place by `core merge` once both
  readers accept the new English (nothing else of a merged unit can change by a core round).
- **What has English** (one rule per shape, in the writer's packet under "Texts: what has English", checked at import,
  and shown to readers part by part): a dialogue's or transaction's title has none (the setting is English), each line
  and useful phrase its own; a reading's or monologue's title has none, `en` translates the text paragraph for paragraph
  (as many paragraphs); a table, card, ticket, notice, sign, signs, ad, poster or steps has `en` with one line per line
  shown (title first; a table's column names, then rows with ` | `; a card's rows as `label: value`); a form's `en` is the
  English of its source (its printed labels have none); a map's `en` describes it (no translation) and each route has
  its own English (the title, streets and places have none); models and the role-play's opening line have none. The
  reader packet shows each Italian part beside its own English and marks the parts with none "(no English by design)".
- **core read-import**: both readers must judge every line (`natural` / `unnatural` / `wrong`) and translation
  (`faithful` / `not`); each packet has three plants (a sentence with another's English, a wrong sentence and a wrong
  rule from `traps/read-a1.json`), and a reader who passes one is refused. An Italian fault (a line not natural, a rule
  wrong) drops the piece: a list item is dropped, a text is dropped whole and the other candidate is used (A before B),
  a candidate held for its English beside an accepted text that uses words the unit does not know, when the held one
  does not, is its replacement: asked as English only, not as new candidates (a held text's unknown words show in
  `status` at once); every candidate faulted puts it on the next round's list (two new candidates, with the readers' notes on the earlier
  ones quoted), as does a faulted grammar body (rewrite; the faulted bodies and notes are quoted) or model. A text or
  list item (vocabulary example, grammar example, phrase) whose Italian both readers accept and whose English one
  faults is held (`english` in the state), not dropped: the next round lists it under "English only", the writer sends
  back the piece with only the English changed (`english: [{ id, piece }]`), the gate refuses any change to the Italian
  or the shape, and both readers read it again. A fault on an item's one English text whose notes all name a part that
  has no English by design (title, heading, labels, routes, directions) holds it "to be re-read": the next round carries
  it to the readers unchanged (no writer reply needed for that), once. read-import rebuilds the state from every round
  read so far, in order, so importing a round again gives the same state. There is no limit on rounds; `status` shows
  the rounds used and read, and how many pieces are held for their English.
- **merges** (`core merge`, `practice merge`, `exam merge`) take `<flow>/.merge.lock` (created exclusively, removed on
  exit; older than two minutes it is stale and taken over by one process only) around the whole read-modify-write of
  the staged file, which they read again inside the lock; a merge waits for a held lock (`NEXT_LOCK_WAIT_MS`, default
  150 s) and then stops. Units are merged in any order; the file keeps them sorted by id.
- **practice prepare**: the packet names every part by its key and what it is (`realia 1` (the everyday text of type
  card titled "...")), never a bare "<kind> <index>", which writers read as a count; from round 2 it says that a part
  marked 0 or "none" is left out and a part marked REQUIRED must be in the answer. A form with no fields yet is asked
  as "REQUIRED: the fields of the form titled ..." with the shape and an example. Counts are what the staged unit has
  plus what was accepted and not merged yet (never both). What is still missing comes from `practiceNeeds` in
  `tools/coverage.js`, the rule coverage reports by, so the two never disagree: drills per section (rounds have no cap),
  questions per text, order runs, tasks by kind (transforms are a soft target: asked, a warning in coverage), form
  fields, and true or false: a text with fewer than the minimum (perText) that it can keep 30-70% true is topped up (the
  packet says when the other kind is needed: "at least 2 false"), and texts without any are chosen in the order
  transaction, reading, everyday texts, monologues, dialogue until the unit has `tfTexts` texts and `tfMin` statements
  (an everyday text with neither true or false nor questions always). The example's questions are in the unit's
  question language. A task or drill about the transaction carries `"about": "pratica"` (not stored): only then may it
  use the transaction's formula words. An empty `also`, or one equal to the key, is left out (noted), the item kept. Writers are told to choose transformations with one natural
  answer and to list foreseeable variants (with or without the subject pronoun) in `also`.
- **Rows of everyday texts**: a card's or ticket's row is shown in every packet as `label: value` (`Caffè: 1,10`), a
  table's as `cell | cell`; a true-or-false proof that is a whole row or line, compared normalised (case,
  punctuation, the `:` or `|` between label and value, spaces), names that row, and is stored as the app and
  validate.js read the text (`Caffè 1,10`; `practice merge` converts older ones too). A table's head is not a row.
  Two solvers citing the key's row agree whatever its rendering. On a dialogue or transaction a solver may give the
  proving line's number or quote it (the whole line, with or without the speaker, or two or more of its words, compared
  normalised); it agrees when the key's line is the one quoted.
- A round whose solve packets are made is not imported again (`practice import` refuses: it would change what the
  solvers saw); what a changed rule would now let through is asked for by the next round.
- **practice import**: drills through the gate of the other levels (lib.js `gate`, this level's known words: options,
  English hints, near copies, reasons); true or false needs its proof (a line index, a whole row or line of an
  everyday text, or 3+ words of the text);
  questions need verbatim evidence and a reason per wrong option, in Italian with `en` where the unit has `qlang: "it"`;
  order runs 4-6 lines; tasks through validate.js `checkFormats` and the word check; form fields through `checkPractice`.
- **solve import**: per solver, every item answered and every plant caught (`traps/next-a1.json`, plus the drill traps
  of `traps/a1.json`; a plant must be plainly wrong, and a choice plant with must `any` or `others` is also caught by a
  pick other than its key, so a plant keyed wrong is caught by the solver who picks the right option). `solve prepare`
  says when a round has only the open or only the main packet. Kept only if both solvers find the key: drills and questions as in the other levels; true or
  false the same answer and the same line; order the same order and not ambiguous; match every pair; sort every bin
  with nothing unsure; transform and form the key or an `also`. A drill with `base` is also solved open (typed, no
  options): `typed: true` only if both type the key or an `also` and offer no other answer; otherwise it stays a choice
  drill without `base`. Form fields: a solver's answer that is the key's word with another ending (`spagnola` for
  `spagnolo`) or a longer or shorter run of the same words (`A1` for `italiano A1`) shows the field is ambiguous: the field
  is left out of the form (noted on the accepted entry) when 3 or more fields to fill remain, else the form is dropped
  and the next practice round asks for it again, quoting why; any other difference drops the form. (A printed,
  pre-filled field would need a schema change: validate.js does not let a form filled from a text mix answers and
  blanks.) A drill or phrase whose English either solver does not call faithful is dropped (the plant
  "one euro fifteen" for "un euro e cinquanta" in a1-05 round 2 was caught by both).
  **The variant rule** (typed answers and `others`): an answer that equals the key or an `also` after (a) adding or
  removing one subject pronoun (io, tu, lui, lei, Lei, noi, voi, loro) at the start or directly after an initial
  question word (transformations only: `Lei quanti anni ha?` for `Quanti anni ha?`), (b) `e-mail` written `email`, (c)
  final punctuation and case, (d) on a transformation, exactly the same words in another order (`Ci sono due musei in
  centro.` for `In centro ci sono due musei.`), counts as the key, and the variant is added to the item's `also` (both solvers'
  variants, each once; `variants` on the accepted entry). A typed drill's open solve takes only (b) and (c), and never
  a variant that is one of the drill's options. Any other differing answer still drops the item (`Quanti anni ha Lei?`,
  the pronoun at the end, does). Re-running `solve import` on recorded replies applies the rule to them.
- **practice merge**: at most perSection + 4 drills a section and the unit's maximum, true or false 4-8 a text with
  30-70% true (the largest set within that share is taken, the merged ones staying, the rest spares; fewer than 4
  waits, and the next round asks for the other kind), the targets' numbers of questions and tasks; options shuffled; nothing merged twice (`practice/merged.json`).
  A form with no fields yet, or an everyday text or monologue with no true or false or questions yet (all its
  statements dropped), does not block it: the staged file's check takes them as warnings, the rest is merged, and
  they (with the writing task 2 that uses the form) are listed as still needed by `practice merge`, `status` and
  `coverage.js` until a round brings them.

### Fix rounds (`fix`, tools/content/fix.js) and the cast check (`cast`)

A staged level is fixed by rounds, one unit at a time, from one worklist per unit (`<flow>/fix/<unit>.work.json`):

```
node tools/content/run.js fix build --level a1 --file content/next/a1.js [--units a1-03,a1-04]
node tools/content/run.js fix prepare <unit>      (same options; --round N from round 2)
#   a writer agent reads packets/fix/<unit>.rN.md and writes raw/fix/<unit>.rN.json
node tools/content/run.js fix import <unit>
node tools/content/run.js fix read-prepare <unit>
#   readers r1, r2: packets/read/rK/fix-<unit>.rN.md -> raw/read/rK/fix-<unit>.rN.json
#   solvers s1, s2: packets/solve/sK/fix-<unit>.rN[.open].md -> raw/solve/sK/fix-<unit>.rN[.open].json
node tools/content/run.js fix read-import <unit>
node tools/content/run.js fix merge <unit>
node tools/content/run.js fix sweep               (every level-read finding: is its quoted text still in the file?)
node tools/content/run.js cast                    (the cast check alone: candidates per unit)
node tools/content/run.js cast spare              (the spare names' facts from their first use, into cast.json)
node tools/content/run.js cast identities         (once: the spare names' one identity each, into cast.json; never rebuilt)
node tools/content/run.js exam prepare --round N  (with fix/exam.work.json: a packet of exam pieces to replace)
```

From A2 on the reads go unit by unit: `node tools/content/run.js unitread prepare <unit>` (same options; `--round N`)
writes `packets/unitread/<unit>.rN.md` (the staged unit, its specification, a summary of the earlier units, the cast
sheet and the originality list with its `situations`, which no other packet carries) for one reader, who writes
`levelread/unit-<unit>.rN.json` in the level-read shape; a check of the fixes against it goes to
`levelread/check-<unit>.rN.json`. `fix build` and `fix sweep` read every `part*`, `fixcheck*`, `unit-*` and `check-*`
file there (a `check-*` finding is an item of its own, as fixcheck7 on).

The check of the fixes has its own step: `node tools/content/run.js unitcheck prepare <unit>` (same options; `--round N`,
else the next free number) writes `packets/unitcheck/<unit>.rN.md` for one independent checker (not a writer, reader or
solver; like the unit read it carries the originality list): the unit as staged now, its specification, the cast sheet,
the originality list, every finding of the unit read and of the earlier checks with its item and what was done (the
changes merged under it by path, old and new; a `resolved` verdict, a keep, a closing decision; a group's changes once),
the orchestrator's accepted exceptions, and the instructions: A, is each earlier fault gone (the fault, not the
wording; a finding still there carries `item`); B, every piece the fixes touched, for new faults of the unit read's
classes; C, a skim of the rest; no matters of taste, `must` only for a real error. The checker writes
`levelread/check-<unit>.rN.json`. The accepted exceptions are `levelread/accepted-<unit>.json` (made empty, `[]`, by the
step when absent): a list of `{ "what", "why" }` the checker must not report again; an entry with `finding` (an item id,
`"a2-01.w19"`, or a finding's file and index, `"unit-a2-01.r1:19"` or `{ "file", "index" }`) also closes that item at
the next `fix build` (status `closed`, with the entry's why; the build names them), so that no reader's file is edited by
hand.

Rules of 2026-12-17 (the a2-01 pilot's backlog):

- **Missing-something findings** (`MISSING` in fix.js: a word of the must-recycle list, a required phrase or line that
  "appears nowhere", "is not used", "has no such" ...). Their quote shows only where the reader looked. A `resolved` on
  one must say where the thing is now: `"found": [{ "path", "text" }]` (or the paths and the quoted words in `why`); the
  gate checks, on the unit as the round's other changes leave it, that each named piece holds its words and that the
  words coverage.js can look for are there; the readers are shown those pieces. When every word or phrase such a finding
  names is in the unit by coverage.js's rules (`recycleWhere`: the specification's "Must recycle" line, a word in any
  regular form in a text or phrase; `phraseTaught`), the finding is answered: `fix build` makes its item `done` with no
  reader (its quote no longer keeps it open, nor reopens it in the sweep), and the writer's packet shows per word where
  it is or that it is still missing. Only a finding that says a word or phrase is absent from the unit (`ABSENT`: the
  must-recycle list, a required word or phrase, "appears nowhere", "is not used") or whose `where` names no piece is
  answered so; a finding on a piece that says something of that piece is missing (a2-03.w14: a form's fields, "the two
  printed lines are missing") is not, when one of its words turns up elsewhere (2026-12-17).
- **Required phrases ending in a preposition** (`Sono allergico a ...`, `Non ho voglia di ...`): the preposition joined
  to its article counts too (al, allo, alla, all', ai, agli, alle; del ...; dal ...; nel ...; sul ...; col, coi), in the
  expression's own words and in a `match` that ends with the preposition (`prepTail`/`phraseRe` in coverage.js, which
  the fix gate and the build use too); nothing else is widened (an adjective's agreement only where the `match` allows).
- **"Still to do"** shows, per piece of an item accepted in part, the latest refusal (a later round may refuse a newer
  version for another reason) and the earlier ones one line each, so that an old fault is not repeated.
- **From A2 on, `decide` is only for a finding that says the specification should change** (`SPEC_CHANGE`); a note whose
  piece is found is an ordinary open item whatever it costs (A1 keeps its rule: a costly note was the owner's, or left out).
- **The originality list**: every top-level part that holds entries counts, for the leak filter and in the unit-read and
  unit-check packets (`titles` T, `names` N, `places` P, `situations` S, `devices` D, `real` R: its `items`; another part
  by its key); runs of three words count for the described parts (S, D, R). The filter reads a finding's own prose: text
  it copies word for word from the unit (its `quote`, text in quotation marks or backticks found in the unit) does not
  hold it, so a title that is an everyday phrase of the unit's own text holds only a finding whose own words carry it.
- **Solver packets** say that some items are known to be faulty, that an answer is worked out before the options are
  read, and that a true or false is decided by the sentence of the text that proves it. The owner's decisions and rulings in fix.js
are kept per level, so a level being rebuilt starts with none. A staged A2's word check knows the published A1 whole
(`lexFor`), Le basi from a2-01, and its own endings from the units in `TAUGHT_NEXT.a2`.

What the fix rounds learned on a2-01 (2026-12-17): a finding's `where` may name a piece inside a text (`listen[0].text`,
`realia[1].rows[7]`: the whole text, with the exercises on it) and the parts of the role-play and the tasks
(`roleplay.scenario`/`role`/`starter`, `writing.prompt`/`model`, `speaking.prompt`/`points`/`model`); such a piece stays
a target even when the finding quotes only another piece. A finding whose fix needs new pieces carries `add` (the
unit-read packet asks for it: `["drills"]`, `["tasks"]`, `["reading.tf"]`, `["listen[0].questions"]`), or says "Add two
... drills"; its item carries `adds` (and `addSections`, from the `grammar[N]` or drills its `where` names), and the
writer may add to those lists up to the unit's maximum (targets.json), through the same gate and solvers. A replaced
text keeps the core gate's lengths (`textBounds`: countsOf, a reading also within validate.js's range for the level);
an exercise sent with a refused text is judged against that new text, and its refusal says which wording it was
judged against. A useful phrase of the transaction is not grouped with the transaction's text. The leak filter takes
runs of an entry's `scene` only, never a run of grammar talk and stop words ("tu and Lei"). The practice and fix packets
list every known word (all of the published lower level, as the core packet, then the level's units), every `how` a
transformation may have, and (practice) the items of earlier rounds dropped at the gate or by the solvers with why.

- **build** (idempotent; keeps each item's id, `accepted`/`done` status and history by its key; an id is never given to
  another finding: the worklist records every id it gave by key, `ids`, and the highest number, `lastId`, so an item that
  leaves the list gets its id back with its finding and a new item takes a number past all of them) gathers: the
  whole-level read (`<flow>/levelread/part*.json`: every `must` and `should`, a `note` only when it touches cheap pieces
  such as drills, phrases, lines or statements; a reader's own text kept as `suggestion`; `where` parsed into piece paths,
  the quote found when it names none); `validate.js --full` (content faults open; the rules where the rebuilt level
  differs from today's on purpose, the counts of vocabulary and phrases and the writing task, closed with that reason);
  the cast check; the decisions of specs/<level>/README.md section 7 (closed findings, kept texts to restore, spoken
  prices and times, spelling aloud); the parity floor (targets.json `points`, `forms.present`/`presentTables`,
  `forms.parity`, specs/<level>/required-phrases.json: the same rules as coverage.js). Status: `open`, `accepted` (waits
  for merge), `done`, `closed` (by a decision, said why), `decide` (a level-wide finding no decision covers, or one
  whose piece cannot be found: the owner's), `grouped` (answered under the item `groupedInto` names, rule 9).
  Cast-check items are `candidate`: the writer may `keep` them. When the change of an item with a group goes in whole
  at `fix merge` (accepted whole, judged by the readers, merged), the items grouped into it are `done` with it
  (`doneWith: { item, round }`: its change was written against their findings too), whatever the lead's own status
  after the merge, and every later build keeps them done (the done check and the sweep do not reopen them); the lead's
  own findings alone decide whether it is done. A group whose lead was refused, not merged or merged in part stays a
  group while the lead is open (regrouped at each build); if the lead is closed, the others come back open under their own
  ids (grouped again under the lowest of them where they still share a piece). An item grouped into one that a build makes done follows it in the same build (checked like any done
  item), so it is never regrouped as an item of its own. An item closed through `accepted-<unit>.json` by its id stays
  closed at every later build (its id never moves to another finding), whatever its kind: a coverage gap (`phrase:`,
  `point:`, `need:` ...) closed so is not reopened because coverage still lists it, at build or after a merge, even when
  a round had made it done (a2-04.w26).
- **prepare** writes one packet per unit and round with every open item that needs a writer: the finding, the piece as
  it stands with its context (a line within its text, a drill with its section's table), the exercises on a text that
  will be solved again, what to add (drills on a named point, a phrase with an expression, a table column or rows,
  grammar examples), a kept text quoted word for word to restore, and the history of earlier rounds. Automatic items
  (a table taken from targets.json, today's drills restored word for word) need no writer and go in at import.
- **import** gates each change like a new piece: the item's own paths (or the exercises on its text), the shape, the
  known words of the unit (a required phrase's own formula words allowed), repeats of the course and of the unit,
  originality, lengths, the phone, spelling and spoken-number rules; drills, statements, questions, order runs, tasks and
  form fields through the practice gate on the unit as changed; a drill for a point must match the point's rule;
  a restored text must be the source's word for word but the lines it names with a reason. A change may not add a
  `validate.js --full` problem. A restored drill that clashes with a new piece of its unit is kept, and the new piece
  becomes an item to replace (decision c).
- **read-prepare / read-import**: changed texts to two blind readers (with plants), changed or added exercises to two
  blind solvers (with plants); every exercise on a changed line or text is solved again against the new text, and if
  one no longer holds the text change is refused (send the exercise's replacement or drop with the same item). An item
  is accepted when all its changes of the round are (none refused by the gate, the readers or the solvers); an item
  some of whose groups are accepted and others refused is accepted in part (below).
- **All or nothing, by text** (2026-12-17; before, by item: on a2-01 one solver unsure of one entry of a sort on the
  transaction sank sixteen changes of one item over four texts). A group is every change on one text with the exercises
  on it (a line, the text, its true or false, questions, order runs, a form's fields, and a task tied to the text by
  `about` or by quoting its lines, `tiedTo`), whichever items they come from, so an exercise never goes in without the
  text version it was solved against; the parts of one task or of the role-play, and the body and table of one grammar
  section, are one group; a change that takes away a fact (a day, a time, a price, a place) and the change that brings a
  piece stating it into step are one group (`ties`); a `resolved` goes with the texts of the pieces holding its quote:
  it is refused when a change of those texts is, but a refused `resolved` takes nothing with it and ties no two groups
  together (`goesWith`; a2-04 r3: one refused claim sank a line, a statement and a task both readers and solvers
  accepted): the item's changes are accepted and merged if they pass on their own, and the item stays open (accepted in
  part) with its unanswered findings. `fix rejudge` applies the same rule.
  Every other change (a drill, a phrase, a useful phrase, a vocabulary or grammar example, a task tied to no text) is a
  group of its own. An item whose findings ask for one answer (`WHOLE_ITEM`: "in one answer", "together", "agree(s)",
  "everywhere in the unit", "in step", "the same example", "goes with this item": the owner's rulings of A1 that tie
  pieces) is one group, as
  before. Import, read-import and merge take a group whole or refuse it whole, and check it with all of it applied
  (validate.js --full and the quotes of the exercises: every question's evidence and every proof must be words of its
  text). The groups of one item are independent: an item with some groups accepted and others refused (at the gate, by
  the readers or by the solvers) is accepted in part (`accepted.part`, `partial.todo`); merge puts in what was accepted,
  records it (`inParts`), takes those pieces off the item's targets and leaves the item open with what is still to do
  and why; the next packet shows both ("Already merged ... do NOT send them again", "Still to do") and every reason of
  the last round. The item is done when every group is in and its finding is answered. `fix rejudge` applies the same
  groups to a round already read (a change refused only for going with a change of its item on another text is
  accepted; nothing accepted is taken back).
- **Two items on one piece** (2026-12-17; a2-01.w20 answered `resolved` because a2-01.w22 replaced the same question with
  its text, and the readers were shown the unit without that change): build and prepare make one item of open items that
  may change one piece, including an item on an exercise of a text and an item on that text (`namedKeys`: the text of a
  question, statement, order run or form is a key); the lower id carries both. Readers of a `resolved` are shown the
  pieces as this round's changes that passed the gate leave them, and told when the quote is gone; a `resolved` whose
  quoted texts are all gone once the round's other changes are applied is not sent to the readers: the item waits for
  those changes (`waitsFor`) and is done when they are merged (merge; prepare finds its pieces gone).
- A sort entry one solver is unsure of drops the task, and the reason names the entry and its bin, so that the writer
  replaces that entry. The `past` transformation: a sentence with a time expression that fixes one finished event
  (ieri, stamattina, sabato scorso); no modal + infinitive unless every valid variant (the imperfetto, the other
  auxiliary) is in `also` (wording in the practice and fix packets; no gate). A dialogue or transaction
  line may be dropped or joined with the next line of its speaker (`join`); the proofs and order runs after it are
  renumbered and the exercises on the text solved again. An exercise the solvers cannot settle against a changed text in
  two rounds becomes an item of its own. Drills added or replaced get their options shuffled, the right one never first;
  a question added or replaced is placed against the other questions of its text (`L.spreadPlaced`, seeded): its right
  option goes to a position the text's right answers use least, first place included (validate.js's "first too often"
  counts drills only), so a set's right answers spread and a writer's reorder of a set holds; practice merge places a
  text's new questions the same way. Options that differ only by a capital letter make a choice drill (`typed: false`).
- **Coverage.** After each merge the worklist follows coverage.js: every gap it lists (grammar points, required phrases,
  forms, drills of a section, questions, true or false, order runs) is an open addition with what it still lacks; a gap
  gone closes its item. `fix build` does the same and keeps the items the rounds made and the ids it gave.
- **fix revert <unit> <item>** puts an item's merged replacements (and an added table column) back to their old values
  and reopens it; **fix rejudge <unit> --round N** applies today's acceptance rules to a round's recorded answers (a
  restored kept text is not judged by readers for style).
- **merge** (under the merge lock, reload-and-compare, validate.js) applies the accepted changes of the round that
  accepted each item: in place by path and exact old value (found once elsewhere in its list after an earlier drop, or
  refused), additions appended, drops last. A refused change reopens its item with the reason. A table changed in place
  is written back to targets.json. `status` shows each worklist's counts.
- **cast** (tools/content/cast.js, specs/<level>/cast.json): a heuristic check of every sentence against each person's
  facts (origin, home, job or studies, age, relations, nationality, dates, reserved names); its candidates go into the
  worklists, and coverage.js prints their count.
- **Rules of 2026-12-11.** (1) A target is found by its exact old value, else by the text its finding quotes (its
  `anchor`), never by its index alone; prepare re-finds every open item's pieces (a piece found twice stops it), import
  refuses a change on a piece that is not the one the finding named or no longer holds its quoted text, and merge lands a
  change only on a piece that still holds that text. (2) An item is `done` only when every quoted faulty text of its
  findings is gone from the unit (exact string, any field) and every accepted change of it is in the file; merge leaves
  it `open` with what remains, and build checks every done item again (`fix/reopened.json`). (3) A decision closes a
  finding only when its kind and every quoted text match what the decision names; build reopens the rest. (4) `fix
  sweep` writes `fix/sweep.json`: every finding of `levelread/part*` and `fixcheck*` with its quoted text still in the
  staged file and the item that answers for it; build reopens a done item the sweep finds (kept a second time by the
  writer, it goes to the owner), and coverage.js prints the count. (5) Import refuses a near copy of a piece of the same
  unit (a drill one word from another with the same answer, or two with the same options; a phrase or example one or
  two words apart; a question on the same evidence; a statement that is another's negation). The packet lists every
  piece that quotes a fact of a changed text (a day, a time, a price or percentage, a place); a change that takes such a
  fact away is refused unless those pieces change in the same round or are kept with their path and why. (6) A
  transaction's formula words are known in its unit's everyday texts and form. (7) A drill counts for a grammar point
  only when its rule holds (the form is the answer or among the options: targets.json `points`) and no blind solver
  said its gap does not test the point (`<flow>/points.json`); a drill added for a point needs both solvers' yes.
- **Owner's decisions** that name a piece become items by themselves (`decision:*`; specs/<level>/README.md section 7),
  added to the item already on that piece when there is one; a heading corrected in targets.json goes in by itself
  (`sync-h`). A vocabulary addition (`add.list: "vocab"`) is placed at the end of its field. The mock exam has its own
  worklist (`fix/exam.work.json`, from level-read findings on `exam.<part>[n]`): `exam prepare` asks for `{ "replace":
  { "<key>": piece } }`, `exam import` gates each piece as before and refuses one that repeats a unit's task or uses a
  unit's telephone number, and `exam merge` keeps the replaced key in its slot. `exam read-import` records the pieces the readers
  refused with their reasons (`exam/refused.rN.json`), and the next `exam prepare` shows them under the piece.
- **Rules of the second 2026-12-11 pass.** (8) Point and pattern rules use Unicode word boundaries (`\b` beside `lì`,
  `è`: `uniRe` in coverage.js). (9) Items that name the same piece, the same text (an item on a line or the setting), or
  a quoted text held by one piece are one item at build: the lowest id carries every finding (each marked with its item)
  and the union of pieces; the others are `grouped` (`groupedInto`), shown as aliases in the packet, and follow their
  item (done with it once its change merges whole: `doneWith`, under **build**). Send a path's change once, under that one item. (10) An item on a line or the setting of a text may change any
  line of that text (with its dependents). (11) A grammar table is replaced with its `tcols`, `verb` and `pairs`
  (`new: { table, tcols, verb, pairs }`, or the three as their own paths in the same round, folded into it; null
  removes). (12) Facts: a time or price in digits and in words is one fact (`alle 10` = `alle dieci`), a time is the
  whole expression (`alle otto e dieci` is not `alle otto`). (13) A writer may answer `resolved` with `why` for an item
  whose quoted text is still there but no longer the fault: two blind readers are asked "given the unit as it stands, is
  this still the fault described?"; two "no" make it done (`resolved`), and the sweep counts its finding closed. (14) A
  form's fields are one piece; a form's accepted answers agree in gender with its person (build opens a
  `gender:` item). A drill with `typed: false` loses `base` and `also`. (15) An addition only appends: an add item
  without pieces may not replace or drop; a restore keeps the text's order runs and true-or-false. (16) A near copy also
  means a drill near a vocabulary or grammar example, a phrase, a useful phrase or a line of the unit (one word apart,
  two when six or more, or five words or more inside it), or another drill's sentence one word apart whatever its
  answer; the refusal names the piece, and the packet shows the section's or point's drills. (17) Every alternative a
  point's label names (`qui and lì`) is the answer of two drills (coverage.js). (18) The spare names' identities
  (`identities` in cast.json, `cast identities`) are authoritative: every packet shows them with the unused names; the
  fix gate and the practice gate refuse a sentence giving a listed person another nationality, origin, home or job;
  build opens one `spare:<unit>` item per unit for the clashes; a name of the unused list that a merge brings in enters
  the table at the next build. (19) The exam gate (`examRepeat`) refuses, and `fix build` opens an item for, an exam
  writing or speaking task on a unit's writing, writing2, speaking or role-play topic with a model sentence near the
  unit's, and a telephone number used twice; the exam packet lists the units' topics. The piece a replacement replaces
  is not "the course" for the repeat check. (20) The owner's rulings on single items (`OWNER` in fix.js, by unit and
  item key) close an item or send it to the writer with the ruling.
- **Rules of the fourth 2026-12-11 pass.** (21) A `resolved` verdict is kept by every build and holds per quote while
  the pieces holding the quote are what the readers saw (`resolved.at`); a change of one of them brings the quote back. A
  writer may resolve some quotes of an item (`"quotes": [...]`) beside the item's other changes. (22) prepare finds every
  quoted text of an open item over the whole unit and makes each piece holding one an item piece, and a group's pieces are
  the union of its aliases'; an owner's ruling may add pieces by path (`paths`, once). (23) An item whose quoted texts are
  all gone is done (a piece still as found is no reason on its own, unless an addition's context quote is still there).
  (24) A role-play's scenario and role and a task's prompt are English pieces (`scenario`, `prompt`): no Italian word
  check; readers judge them whole (`fixtask`). (25) A telephone number counts once per exam piece. (26) The spare names of
  cast.json (identities, unused, free) are known proper names in every unit, and the chunks and formulas the owner allows
  (specs README section 7, a unit specification's progression) are known words of their unit. (27) A wrong option that
  makes a short course sentence refuses a drill only when the drill has no context sentence of three or more words and no
  hint in its English. (28) The pieces one answer replaces are not "already in this unit" for its other changes (a line
  moved within a text). (29) A telephone number said in a transaction line may stay in words. (30) A question's evidence is 20+ characters copied
  from one line or sentence, or a whole line or a whole sentence of a line of any length (`Un tavolo per uno?`). (31) Items
  the user deferred to a later task are closed with that reason (`OWNER`); coverage.js prints the cast-check candidates
  listed in `<flow>/fix/deferred-names.json` as deferred, not as open work. (32) A change is not missing from the file when a later change replaced the piece that
  holds it or a piece inside it; build makes done an item a merge left open once nothing of it remains.
- **Rules of the fifth 2026-12-11 pass.** (33) The findings of the third and later checks of the fixes (`fixcheck7` on; build reads `fixcheck1`-`19`) are items of their
  own (`about` names the item each checks), each carrying the owner's ruling by its key (`OWNER`); the exam's carry theirs
  by finding key (`EXAM_RULINGS`, with `paths` where the finding's `where` names no piece). An owner's `paths` are added
  again by every build until a round has worked on the item. (34) The cast check reads a workplace (`lavora in questo bar`,
  `lavorare in ospedale`) and, for a spare name whose identity has a job, a workplace that goes with another job is a
  clash (`JOB_PLACES` in cast.js), so the gates refuse it. Clashes the user deferred to the names task
  (`fix/deferred-names.json` `castCandidates`) are matched by unit and quoted sentence, in build and in coverage.js.
  Since the names task (2026-12-11) that file is empty: its items are live (`NAMES_TASK` in fix.js) and a published
  level has none. A level switched in and staged again (`next: true` over a published level with an `epoch`) is its own
  copy: its published sentences are not "already in the course" and its vocabulary entries are not kept material.
  (35) Points (targets.json): `next` (a pattern on the text right after the gap), `nextNotNoun` (the word after the gap is
  no noun of the unit: `molto buoni`, not `poco sale`), and `alternatives` (the forms the point names, each the answer of
  two counted drills: words, or `{ name, answer }`); an alternative is the answer's own word (`un` is not `un'`).
  (36) A headword `ledger add` gives a unit already merged is a vocabulary addition of that unit (`required:<word>`).
- **Rules of the sixth 2026-12-11 pass.** (37) An owner's ruling may supersede an earlier one on the same item
  (`supersedes`: the earlier decision finding is dropped) and drop the reader's suggestion (`noSuggestion`). (38) The
  exam has owner's items that no finding names (`EXAM_OWNER_ITEMS`: a part and a whole word its pieces must lose): build
  opens one on each piece holding the word and makes it done once none does.
- **Rules of the seventh 2026-12-11 pass.** (39) A drill replaced in place keeps an alternative of its point when the point
  has no more than two drills answered with it (`altLost`): import refuses the change, and the packet says so under the piece.
