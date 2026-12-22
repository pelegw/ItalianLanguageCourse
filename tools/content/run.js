#!/usr/bin/env node
/* The content pipeline: new drills, phrases and comprehension questions written by model agents, kept only when two
   blind solvers agree with the writer. Checkers accept or drop, never rewrite. Usage and the order of steps: README.md.

     node tools/content/run.js tag prepare|import|apply <level>
     node tools/content/run.js write <level> [--round N]
     node tools/content/run.js check <level> [--round N]
     node tools/content/run.js blind prepare|import <level> [--round N]
     node tools/content/run.js merge <level>
     node tools/content/run.js sheet <level> [--all]
     node tools/content/run.js replace <level> <file.json>
     node tools/content/run.js pack-todo <ru|he>
     node tools/content/run.js pack-apply <ru|he>

   Whole new units into a staging file (next.js): ledger, core, practice, solve, exam, status, each with
   --level <level> --file content/next/<level>.js (README.md, "Whole units").

   Options: --units a1-03,a1-04 (default: every unit of the level), --root DIR (a copy of the course; default this
   repository), --flow DIR (where packets and results live; default tests/out/content/<level> or .../pack-<lang>). */
"use strict";
const fs = require("node:fs"), path = require("node:path"), { execFileSync } = require("node:child_process");
const L = require("./lib.js");
const { stop } = L;

const REPO = path.join(__dirname, "..", "..");
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const pos = argv.filter((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1].startsWith("--")));
const ROOT = path.resolve(opt("--root", REPO));
const ROUND = Number(opt("--round", 1));
const rel = (p) => path.relative(process.cwd(), p) || ".";
const readJson = (p, what) => {
  if (!fs.existsSync(p)) stop((what || "file") + " missing: " + rel(p));
  try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch (e) { stop(rel(p) + " is not valid JSON: " + e.message); }
};
const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, typeof s === "string" ? s : JSON.stringify(s, null, 1) + "\n"); };
const fence = (s, info = "") => { const n = Math.max(3, ...[...String(s).matchAll(/`+/g)].map((m) => m[0].length + 1)); const f = "`".repeat(n); return f + info + "\n" + s + "\n" + f; };
const pad = (n) => String(n).padStart(2, "0");
const TARGET = { drillsPerSection: 12, phrases: 16, dialogueQuestions: 6, readingQuestions: (lv) => (lv[0] === "A" ? 6 : 8) };
const OVER = 1.35; // writers make about a third more than needed: the gate and the solvers drop some

function levelArg(a) {
  const lv = String(a || "").toLowerCase();
  if (L.LEVELS.indexOf(lv) < 0) stop("give a level: a1, a2, b1 or b2");
  return lv;
}
function ctxOf(lv) {
  const file = path.join(ROOT, "content", lv + ".js");
  if (!fs.existsSync(file)) stop("no content file " + rel(file));
  const course = L.loadCourse(ROOT), mod = course[lv], flow = path.resolve(opt("--flow", path.join(REPO, "tests", "out", "content", lv)));
  let units = mod.units;
  if (opt("--units")) {
    const want = opt("--units").split(","), bad = want.filter((id) => !mod.units.some((u) => u.id === id));
    if (bad.length) stop("not units of " + lv + ": " + bad.join(", "));
    units = mod.units.filter((u) => want.indexOf(u.id) >= 0);
  }
  return { lv, file, course, mod, flow, units, Lv: mod.level };
}
const P = (c, ...a) => path.join(c.flow, ...a);
const listFiles = (dir, re) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => re.test(f)).sort() : []);

/* ------------------------------------------------------------ unit material, as packets show it */
const table = (g) => (g.table ? g.table.map((r) => "| " + r.join(" | ") + " |").join("\n") : "");
function grammarText(u) {
  return u.grammar.map((g, gi) => "### Section " + gi + ": " + g.h + "\n\n" + g.body + "\n\n" + (g.table ? table(g) + "\n\n" : "") + "Examples:\n" + g.examples.map((e) => "- " + e[0] + " (" + e[1] + ")").join("\n")).join("\n\n");
}
const dialogueText = (u) => "Title: " + u.dialogue.title + "\nSetting: " + u.dialogue.setting + "\n\n" + u.dialogue.lines.map((l) => l[0] + ": " + l[1]).join("\n");
const readingText = (u) => (u.reading ? "Title: " + u.reading.title + "\n\n" + u.reading.text : "(no reading)");
// vocabulary heads from every unit before this one (lower levels and earlier units of the level)
function taughtBefore(course, id) {
  const out = [];
  for (const l of L.LEVELS) for (const u of (course[l] || { units: [] }).units) { if (u.id === id) return out; u.vocab.forEach((v) => out.push(v[0])); }
  return out;
}

/* ------------------------------------------------------------ tag */
const TAGGERS = ["a", "b"];
function tag(sub, lv) {
  const c = ctxOf(lv);
  if (sub === "prepare") {
    for (const u of c.units) {
      let md = "# Tag drills with their grammar section: unit " + u.id + " (" + c.Lv + ")\n\n" +
        "## Instructions\n\nFor each drill below, give the index of the grammar section it practises: the section whose rule decides which option is right. " +
        "Give `null` when the drill tests vocabulary rather than any section's rule, or a fixed expression that no section of this unit teaches (when a section teaches idioms, expressions or set phrases, such a drill belongs to it), when two sections fit equally, or when you are not sure. " +
        "A wrong tag costs more than no tag: when in doubt, `null`.\n\n" +
        "- Do not read any other file and do not use tools other than reading this file and writing your answer file.\n" +
        "- Your launching prompt gives you a tagger name (`a` or `b`). Write `" + P(c, "raw", "tag", "<tagger>", u.id + ".json") + "` containing only this JSON: " +
        "`{\"unit\": \"" + u.id + "\", \"tags\": [{\"i\": 0, \"g\": 1}, {\"i\": 1, \"g\": null}, ...]}` with exactly one entry per drill (" + u.drills.length + " drills, i from 0 to " + (u.drills.length - 1) + "), g an integer from 0 to " + (u.grammar.length - 1) + " or null.\n\n" +
        "## Unit: " + u.title + " (" + u.subtitle + ")\n\n" + grammarText(u) + "\n\n## Drills\n\n" +
        u.drills.map((d, i) => "- i " + i + ": " + d.q + "  | options: " + d.options.join(" / ") + "  | answer: " + d.a + "  | English: " + d.en).join("\n") + "\n";
      write(P(c, "packets", "tag", u.id + ".md"), md);
    }
    console.log(c.units.length + " tag packets in " + rel(P(c, "packets", "tag")) + "; answers go to " + rel(P(c, "raw", "tag")) + "/{" + TAGGERS.join(",") + "}/<unit>.json");
  } else if (sub === "import") {
    const tags = fs.existsSync(P(c, "tags.json")) ? readJson(P(c, "tags.json")) : {}, log = {};
    for (const u of c.units) {
      const got = TAGGERS.map((t) => {
        const f = P(c, "raw", "tag", t, u.id + ".json"), x = readJson(f, "tagger " + t + "'s answer for " + u.id), seen = new Map(), problems = [];
        if (!x || x.unit !== u.id || !Array.isArray(x.tags)) stop(rel(f) + ": want {\"unit\": \"" + u.id + "\", \"tags\": [...]}");
        x.tags.forEach((e, n) => {
          if (!e || !Number.isInteger(e.i) || e.i < 0 || e.i >= u.drills.length) return problems.push("entry " + n + ": i must be a drill index 0-" + (u.drills.length - 1));
          if (!(e.g === null || (Number.isInteger(e.g) && e.g >= 0 && e.g < u.grammar.length))) problems.push("drill " + e.i + ": g must be null or 0-" + (u.grammar.length - 1));
          if (seen.has(e.i)) problems.push("drill " + e.i + " tagged twice"); seen.set(e.i, e.g);
        });
        u.drills.forEach((d, i) => { if (!seen.has(i)) problems.push("drill " + i + " has no entry"); });
        if (problems.length) stop(rel(f) + ":\n  " + problems.join("\n  "));
        return seen;
      });
      tags[u.id] = {}; log[u.id] = [];
      u.drills.forEach((d, i) => {
        const [a, b] = got.map((m) => m.get(i));
        if (a !== null && a === b) tags[u.id][i] = a; else log[u.id].push({ i, q: d.q, a, b });
      });
      const per = u.grammar.map((g, gi) => Object.values(tags[u.id]).filter((x) => x === gi).length);
      console.log(u.id + ": " + Object.keys(tags[u.id]).length + " of " + u.drills.length + " tagged (per section " + per.join(" / ") + "), " + log[u.id].length + " without a tag");
    }
    write(P(c, "tags.json"), tags); write(P(c, "log", "tag.json"), log);
    console.log("agreed tags in " + rel(P(c, "tags.json")) + ", disagreements in " + rel(P(c, "log", "tag.json")));
  } else if (sub === "apply") {
    const all = readJson(P(c, "tags.json"), "tags (run tag import first)"), tags = {};
    c.units.forEach((u) => { if (all[u.id]) tags[u.id] = all[u.id]; });
    const old = fs.readFileSync(c.file, "utf8"), expected = L.clone(c.mod);
    for (const id in tags) { const u = expected.units.find((x) => x.id === id); for (const [i, g] of Object.entries(tags[id])) u.drills[i].g = g; }
    const src = L.tagText(old, c.mod, tags);
    L.sameAs(src, expected, rel(c.file));
    replaceChecked(c.file, old, src);
    console.log("tags written into " + rel(c.file) + " for " + Object.keys(tags).join(", ") + "; reloaded and compared, validate.js --full OK");
  } else stop("tag prepare | import | apply <level>");
}
// write the file, validate it, and put the old text back if the validator complains
function replaceChecked(file, old, src) {
  fs.writeFileSync(file, src);
  try { execFileSync(process.execPath, [path.join(__dirname, "..", "validate.js"), "--full", file], { stdio: "pipe" }); }
  catch (e) { fs.writeFileSync(file, old); stop("validate.js --full refused the result, the file is back as it was:\n" + String(e.stdout || "").split("\n").filter((l) => /✗/.test(l)).join("\n")); }
}

/* ------------------------------------------------------------ write */
// What each unit still needs. Drills: what brings each section to 12, the thinnest sections first, without the unit going
// over CAP drills in all (tagged, untagged and new). Counts the content and, unless contentOnly, what earlier rounds
// accepted that merge has not appended yet.
const CAP = 48, FLOOR = 6; // FLOOR: the fewest drills per section once a unit has grown (as in validate.js)
function needs(c, u, contentOnly) {
  const done = contentOnly ? {} : merged(c), acc = contentOnly ? [] : acceptedItems(c).filter((it) => it.unit === u.id && !done[L.contentSig(it)]);
  const have = u.grammar.map((g, gi) => u.drills.filter((d) => d.g === gi).length + acc.filter((it) => it.kind === "drills" && it.g === gi).length);
  let room = Math.max(0, CAP - u.drills.length - acc.filter((it) => it.kind === "drills").length);
  const per = u.grammar.map(() => 0), now = (gi) => have[gi] + per[gi];
  for (;;) {
    let best = -1;
    u.grammar.forEach((g, gi) => { if (room > 0 && now(gi) < TARGET.drillsPerSection && (best < 0 || now(gi) < now(best))) best = gi; });
    if (best < 0) break;
    per[best]++; room--;
  }
  const left = (k, want, has) => Math.max(0, want - has - acc.filter((it) => it.kind === k).length);
  return { per, have, room: Math.max(0, CAP - u.drills.length - acc.filter((it) => it.kind === "drills").length), loose: u.drills.filter((d) => !Number.isInteger(d.g)).length, phrases: left("phrases", TARGET.phrases, u.phrases.length), dialogueQuestions: left("dialogueQuestions", TARGET.dialogueQuestions, u.dialogue.questions.length),
    readingQuestions: u.reading ? left("readingQuestions", TARGET.readingQuestions(c.Lv), u.reading.questions.length) : 0 };
}
const ask = (n) => (n ? Math.ceil(n * OVER) : 0);
const TRAPS_TEXT = [
  "Every gap must be decidable from the sentence plus its English translation alone. If the translation does not rule an option out, it is not a wrong option.",
  "The gap tests the drill's own section: a form for a grammar section, one of the section's own words for a section that teaches words; the English must fix which.",
  "Each wrong option must be ungrammatical or plainly wrong in that slot, not merely less usual. Never offer two options that could both be right.",
  "Use only grammar taught in this unit and in the earlier units listed below.",
  "Standard contemporary Italian, no regional or literary forms.",
  "Where Italian marks what English does not, add the course's hint in a drill's English: (formal) or (informal) only at the very end (\"Are you Italian? (formal)\"), (plural) right after \"you\" or \"your\" (\"Where are you (plural) from?\"). Phrases carry no such hints at all: write phrases whose English needs none.",
  "Where the rule's own contrast cannot be offered as a wrong option because it is also correct Italian (for example `nel bagno` beside `in bagno`), a drill decided only by the gender or number of the wrong options does not test the rule: write fewer drills for that section, and prefer frames where the contrast is real (for example with a possessive: `nella mia camera`).",
  "Vary the option sets: no more than five drills of a section may share one set of options, counting the existing ones.",
  "In the options of an English question, write a price or a time the way the text itself writes it.",
  "Keep people consistent with the unit's dialogue and reading (ages, family relations, home towns).",
  "Translate Italian `bar` as café.",
  "Never \"una\" as a wrong option for \"un'\" (and in general no elision pair where both spellings occur).",
  "No passato prossimo against imperfetto without a time cue in the sentence or translation that decides it.",
  "No tu against Lei without context (a name, signora/signore, a greeting) that decides the register; the English must show it too.",
  "No di/da, a/in, per/da pairs where both work idiomatically. No article choice that depends on a meaning the English does not show.",
  "No congiuntivo against indicativo where both are acceptable in spoken Italian (credo che, penso che with the indicative in speech).",
  "Do not reuse a sentence from this packet, or one that differs from it by a single word. No wrong option may make a sentence the course uses.",
  "Build new sentences from the vocabulary. A sentence of this packet (a vocabulary or grammar example, a dialogue or reading line, an existing drill or phrase, next week's drills) with a word or two changed will be dropped, and so will a phrase that repeats one of your drills, or two of your items on one sentence.",
  "Do not lean on one prop: a run of three words (\"in cinque minuti\", \"andrà in pensione\") may be in at most three items of the unit and your batch together; the next ones are dropped.",
  "In a question, all three options answer the question asked and are of the same kind and form: three times, three places, three people, three reasons. An option of another kind (\"next week\" for a \"how\" question) leaves only two real options.",
  "The gap and its three options must differ in what the section teaches (in a section on reflexive pronouns, the options differ in the pronoun, not in the verb).",
  "Do not contradict the facts of this unit listed below (who, where, when, which side).",
  "Use only words the learner has met (this unit and the vocabulary list below). If one new word is truly needed, list it in newWords (at most one per item).",
  "Straight apostrophes and quotes only (l'amico, not curly ones). No digits, slashes, brackets, quotation marks or ... in phrases.",
];
// grammar headings of every unit before this one, so the writer knows which grammar is taught
function earlierGrammar(course, id) {
  const out = [];
  for (const l of L.LEVELS) for (const u of (course[l] || { units: [] }).units) { if (u.id === id) return out; out.push(u.id + ": " + u.grammar.map((g) => g.h).join("; ")); }
  return out;
}
// the unit after this one in the course (the next level's first unit after a level's last), or null
function nextUnit(course, id) {
  const all = L.LEVELS.flatMap((l) => (course[l] ? course[l].units : [])), i = all.findIndex((u) => u.id === id);
  return i >= 0 && i + 1 < all.length ? all[i + 1] : null;
}
// "facts of this unit": every sentence of the dialogue, reading, vocabulary and grammar examples that names one of the
// unit's people or places (the dialogue's speakers and the capitalised words inside sentences of the dialogue and reading)
function unitFacts(u) {
  const names = new Set(u.dialogue.lines.map((l) => l[0]).filter((x) => /^\p{Lu}/u.test(x)));
  const scan = (t) => { let start = true; for (const m of String(t).matchAll(/(\p{L}+)|([.!?:\n]+)/gu)) { if (m[2]) { start = true; continue; } if (!start && /^\p{Lu}/u.test(m[1])) names.add(m[1]); start = false; } };
  u.dialogue.lines.forEach((l) => scan(l[1])); if (u.reading) scan(u.reading.text);
  const has = (t) => [...names].some((n) => new RegExp("(^|[^\\p{L}])" + n + "(?![\\p{L}])", "u").test(t));
  const out = [], put = (t) => { if (L.norm(t).split(" ").length >= 3 && has(t) && out.indexOf(t) < 0) out.push(t); };
  u.dialogue.lines.forEach((l) => L.sentencesOf(l[1]).forEach(put)); if (u.reading) L.sentencesOf(u.reading.text).forEach(put);
  u.vocab.forEach((v) => put(v[2])); u.grammar.forEach((g) => g.examples.forEach((e) => put(e[0])));
  return { names: [...names], facts: out };
}
// how many drills each section is asked for: what the unit can still take (need.per, within the cap), plus about a
// third more as spares, but never more in all than the cap leaves room for
function askDrills(need) {
  const room = need.room, out = need.per.map((n) => n);
  let total = out.reduce((a, b) => a + b, 0);
  const extra = need.per.map((n) => ask(n) - n);
  for (let more = true; more && total < room;) { more = false; extra.forEach((e, gi) => { if (e > 0 && total < room) { out[gi]++; extra[gi]--; total++; more = true; } }); }
  return out;
}
function writeStep(lv) {
  const c = ctxOf(lv); let n = 0;
  for (const u of c.units) {
    if (!u.drills.some((d) => Number.isInteger(d.g))) stop(u.id + ": its drills carry no grammar section yet (g): run `tag prepare|import|apply " + lv + "` first");
    const need = needs(c, u), want = { per: askDrills(need), phrases: ask(need.phrases), dq: ask(need.dialogueQuestions), rq: ask(need.readingQuestions) };
    const next = nextUnit(c.course, u.id), F = unitFacts(u), asked = want.per.reduce((a, b) => a + b, 0);
    if (!want.per.some(Boolean) && !want.phrases && !want.dq && !want.rq) { console.log(u.id + ": nothing more needed"); continue; }
    // items of earlier rounds: accepted and waiting for merge (shown as existing, so the counts match what is shown), and
    // those the solvers rejected (not to be sent again)
    const done = merged(c), held = acceptedItems(c).filter((it) => it.unit === u.id && !done[L.contentSig(it)]), heldOf = (k) => held.filter((it) => it.kind === k);
    const rejected = listFiles(P(c, "log"), new RegExp("^blind-" + u.id + "\\.r\\d+\\.json$")).flatMap((x) => readJson(P(c, "log", x)));
    const asDrill = (d) => "- " + L.fill(d.q, "[" + d.a + "]") + "  (" + d.options.join(" / ") + ")", HELD = "  (accepted in an earlier round, not merged yet)";
    const byG = u.grammar.map((g, gi) => u.drills.filter((d) => d.g === gi).map(asDrill).concat(heldOf("drills").filter((d) => d.g === gi).map((d) => asDrill(d) + HELD))), loose = u.drills.filter((d) => !Number.isInteger(d.g));
    const hasP = u.phrases.length + heldOf("phrases").length, hasDq = u.dialogue.questions.length + heldOf("dialogueQuestions").length, hasRq = u.reading ? u.reading.questions.length + heldOf("readingQuestions").length : 0;
    const asQ = (q) => "- " + q.q + " [" + q.options.join(" / ") + "]";
    const out = P(c, "raw", "write", u.id + ".r" + ROUND + ".json"), rLang = c.Lv[0] === "A" ? "English" : "Italian";
    let md = "# Writer packet: unit " + u.id + " (" + c.Lv + "), round " + ROUND + "\n\n## Your job\n\n" +
      "You write new practice items for one unit of an Italian course (CEFR " + c.Lv + ", aimed at the CILS/CELI exams) for adult learners. " +
      "Two other models will solve every item blind; an item is kept only if both find exactly your answer, reject every other option, find the Italian natural and the English faithful. " +
      "A doubtful item is simply dropped, so write only items you are sure of.\n\n" +
      "- This packet is `" + P(c, "packets", "write", u.id + ".r" + ROUND + ".md") + "`. Reading any other file is not allowed, and do not use tools other than reading this file and writing your answer file.\n" +
      "- Write `" + out + "` containing only the JSON described at the end (no comments, no code fence).\n\n" +
      "## Counts to write\n\n" +
      "These counts include spares for the items the checks will drop (about a third more than the unit needs, but never more drills than the cap leaves room for): write these numbers, not more, " +
      "and fewer where a section cannot give that many clearly different drills (no two drills with the same gap word in the same sentence frame). A short batch of good drills is better than a full batch of near-copies.\n\n" +
      u.grammar.map((g, gi) => "- Drills for section " + gi + " (" + g.h + "): " + want.per[gi] + " (it has " + need.have[gi] + ", wants " + TARGET.drillsPerSection + "; room for " + need.per[gi] + " here)").join("\n") +
      "\n- Phrases: " + want.phrases + " (it has " + hasP + ")\n- Dialogue questions: " + want.dq + " (it has " + hasDq + ")\n- Reading questions: " + want.rq + (u.reading ? " (it has " + hasRq + ")" : "") +
      (need.per.reduce((a, b) => a + b, 0) < need.have.reduce((a, b, gi) => a + Math.max(0, TARGET.drillsPerSection - b), 0) ? "\n\n(The unit may hold at most " + CAP + " drills, so the thinnest sections come first.)" : "") +
      "\n\nThe unit has " + u.drills.length + " drills" + (need.loose ? ", " + need.loose + " of them in no section (they count towards the cap all the same)" : "") + "; the cap of " + CAP + " leaves room for " + need.room + " more" +
      (asked >= need.room ? ", so the drill counts above add up to " + asked + ", with no spares beyond what can be merged." : ": the counts above, " + asked + " in all, include the spares.") +
      "\n\nIn each section, at least a quarter of the drills must have the contrast form as the right answer (in a section on when to use the imperfetto, some drills where the passato prossimo is right; in a section on a pronoun, some where another pronoun or none is right), and each form in the section's table should be the right answer at least once.\n\n" +
      "## Rules and traps\n\n" + TRAPS_TEXT.map((t) => "- " + t).join("\n") + "\n" +
      "- Drills: one `___`, exactly 3 options including the answer, `en` the faithful English of the completed sentence, `g` the section it practises. A one-line `why` for each wrong option (what makes it wrong in this slot); reviewers read it, learners never see it.\n" +
      "- Phrases: complete, natural sentences of 3-9 words built from this unit's vocabulary and grammar, with a faithful English translation; they are used for dictation, word order and speaking.\n" +
      "- Dialogue questions are in English (questions and options). Reading questions are in " + rLang + " (questions and options). 3 options, `a` the index of the right one (vary it).\n" +
      "- Each question turns on a fact no existing question uses; every wrong option is contradicted by or absent from the text; nothing answerable without the text or from the English setting line; " +
      "`evidence` is the words of one line (copied character for character), without the speaker's name, at least 20 characters or the whole line. A one-line `why` for each wrong option.\n\n" +
      "## The unit: " + u.title + " (" + u.subtitle + ")\n\nGoals: " + u.goals.join("; ") + "\n\n" + grammarText(u) + "\n\n" +
      "### Grammar of the earlier units\n\n" + (earlierGrammar(c.course, u.id).map((x) => "- " + x).join("\n") || "(none: this is the first unit)") + "\n\n" +
      "### This unit's vocabulary\n\n" + u.vocab.map((v) => "- " + v[0] + " = " + v[1] + " (" + v[2] + ")").join("\n") + "\n\n" +
      "### Vocabulary taught before this unit\n\n" + (taughtBefore(c.course, u.id).join(", ") || "(none: this is the first unit)") + "\n\n" +
      "### Facts of this unit (do not contradict)\n\nPeople and places: " + (F.names.join(", ") || "(none)") + "\n\n" + (F.facts.map((t) => "- " + t).join("\n") || "(none)") + "\n\n" +
      "### Next week: " + (next ? next.id + " (do not preempt: its grammar and drills belong to next week)\n\nGrammar: " + next.grammar.map((g) => g.h).join("; ") + "\n\n" + next.drills.map((d) => "- " + L.fill(d.q, "[" + d.a + "]")).join("\n") : "(none: this is the last unit)") + "\n\n" +
      "### Existing drills, by section (do not repeat)\n\n" + u.grammar.map((g, gi) => "Section " + gi + ":\n" + byG[gi].join("\n")).join("\n\n") +
      (loose.length ? "\n\nNo section:\n" + loose.map((d) => "- " + L.fill(d.q, "[" + d.a + "]")).join("\n") : "") + "\n\n" +
      "### Existing phrases (do not repeat)\n\n" + u.phrases.map((p) => "- " + p[0] + " (" + p[1] + ")").concat(heldOf("phrases").map((p) => "- " + p.it + " (" + p.en + ")" + HELD)).join("\n") + "\n\n" +
      "### Dialogue\n\n" + fence(dialogueText(u), "text") + "\n\nExisting questions (do not ask what these already ask, even in other words, and do not ask what their options give away):\n" + u.dialogue.questions.map(asQ).concat(heldOf("dialogueQuestions").map((q) => asQ(q) + HELD)).join("\n") + "\n\n" +
      "### Reading\n\n" + fence(readingText(u), "text") + "\n\n" + (u.reading ? "Existing questions (do not ask what these already ask, even in other words, and do not ask what their options give away):\n" + u.reading.questions.map(asQ).concat(heldOf("readingQuestions").map((q) => asQ(q) + HELD)).join("\n") + "\n\n" : "") +
      (rejected.length ? "### Rejected by the solvers in earlier rounds: do not resubmit these or near-copies\n\n" + rejected.map((it) => it.kind === "drills" ? asDrill(it) : it.kind === "phrases" ? "- " + it.it + " (" + it.en + ")" : asQ(it)).join("\n") + "\n\n" : "") +
      "## Output format\n\n" + fence(JSON.stringify({ unit: u.id,
        drills: [{ g: 0, q: "Italian sentence with one ___ gap.", a: "answer", options: ["wrong", "answer", "wrong 2"], en: "English of the completed sentence.", why: { wrong: "why it is wrong here", "wrong 2": "why it is wrong here" }, newWords: [] }],
        phrases: [{ it: "Una frase italiana.", en: "Its English.", newWords: [] }],
        dialogueQuestions: [{ q: "Question in English?", options: ["...", "...", "..."], a: 2, evidence: "the words of one line of the dialogue", why: { "<wrong option text>": "why it is wrong" } }],
        readingQuestions: [{ q: "Question?", options: ["...", "...", "..."], a: 0, evidence: "the words of one sentence of the text", why: { "<wrong option text>": "why it is wrong" } }] }, null, 1), "json") +
      "\n\nKeys of `why` are the wrong options' exact text. Leave out a list you were asked for 0 of.\n";
    write(P(c, "packets", "write", u.id + ".r" + ROUND + ".md"), md); n++;
  }
  console.log(n + " writer packets (round " + ROUND + ") in " + rel(P(c, "packets", "write")) + "; batches go to " + rel(P(c, "raw", "write")) + "/<unit>.r" + ROUND + ".json");
}

/* ------------------------------------------------------------ check (the mechanical gate) */
const checkedFiles = (c) => listFiles(P(c, "checked"), /\.r\d+\.json$/);
// Items of every other batch and round: those that passed the gate, and those the solvers rejected (so a rejected item
// sent again in round 2 is dropped). sigOf -> where.
function otherItems(c, name) {
  const m = new Map(), put = (it, where) => [L.sigOf(it), L.qaSig(it)].forEach((s) => { if (s && !m.has(s)) m.set(s, where); });
  listFiles(P(c, "log"), /^blind-.*\.r\d+\.json$/).filter((x) => x !== "blind-" + name + ".json").forEach((x) => readJson(P(c, "log", x)).forEach((it) => put(it, it.id + ", rejected by the solvers")));
  checkedFiles(c).filter((x) => x !== name + ".json").forEach((x) => readJson(P(c, "checked", x)).forEach((it) => put(it, it.id)));
  return m;
}
function checkStep(lv) {
  const c = ctxOf(lv); let n = 0;
  for (const u of c.units) {
    const name = u.id + ".r" + ROUND, f = P(c, "raw", "write", name + ".json");
    if (!fs.existsSync(f)) { console.log(name + ": no writer batch at " + rel(f) + ", skipped"); continue; }
    let res;
    try { res = L.gate(readJson(f), { unit: u, level: c.mod, course: c.course, others: otherItems(c, name), next: nextUnit(c.course, u.id) }, ROUND); } catch (e) { if (e instanceof L.Stop) stop(rel(f) + ": " + e.message); throw e; }
    res.passed.forEach((it) => { it.unit = u.id; });
    write(P(c, "checked", name + ".json"), res.passed); write(P(c, "log", "gate-" + name + ".json"), res.dropped);
    const by = (list) => L.KINDS.map((k) => list.filter((x) => x.kind === k).length).join("/");
    console.log(name + ": passed " + by(res.passed) + ", dropped " + by(res.dropped) + " (drills/phrases/dialogue q/reading q)"); n++;
  }
  console.log(n + " batches through the gate: " + rel(P(c, "checked")) + ", reasons in " + rel(P(c, "log")));
}

/* ------------------------------------------------------------ blind */
const SOLVERS = ["s1", "s2"];
const sigs = (items) => Object.fromEntries(items.map((it) => [it.id, L.hash(JSON.stringify(it))]));
const checkedOf = (c, nm) => L.uniqueIds(readJson(P(c, "checked", nm + ".json")), rel(P(c, "checked", nm + ".json")));
// The plants of a batch and the ids the packets show, in a file no packet names: plants/<batch>.json
// { "aliases": { "<id shown>": "<real id>" | { "plant": n } }, "plants": [items] }
const plantFile = (c, nm) => P(c, "plants", nm + ".json");
function trapsOf(lv) {
  const f = path.join(ROOT, "tools", "content", "traps", lv + ".json");
  return fs.existsSync(f) ? L.checkTraps(readJson(f), rel(f)) : [];
}
const SOLVER_TEXT = (c, me, out, n, s) => {
  const [A, B, C] = L.LETTERS[s];
  return "# Solve blind: " + path.basename(me, ".md") + " (" + c.Lv + ")\n\n## Instructions\n\n" +
    "These are exercises for learners of Italian (CEFR " + c.Lv + "). Solve each one as a careful native speaker and teacher would, and judge the Italian and the English. Nobody has checked them: some are wrong.\n\n" +
    "When you hesitate, say `unsure` or `possible`: a good item dropped costs nothing, a bad item kept reaches learners, some of them children.\n\n" +
    "- Gap sentences: the English under the gap is what the learner sees with it and is part of the question. First read the sentence with each option, allowing colloquial and regional use and another article, preposition or agreement. " +
    "Then `pick` the option that fills the gap correctly, and for every option you did not pick say `wrong`, `possible` (it could also be right, even if less usual) or `unsure`. " +
    "`wrong` only if a native speaker would reject the completed sentence or it cannot mean what the English says; with it give `because`: `form` (not an Italian form, or the wrong gender, number or person), " +
    "`grammar` (a real form that the sentence's grammar excludes) or `english` (correct Italian, excluded only by the English shown).\n" +
    "- Comprehension questions: answer from the text alone; same `pick` and `others`. Call an option `wrong` when the text contradicts it or simply does not say it: an option about something the text never mentions is wrong, not possible. " +
    "Call it `possible` only when the text itself gives grounds for it as an answer to this question, so that a careful reader could defend choosing it instead of your pick; `unsure` when you cannot decide. " +
    "If no option is right, give `pick` as null, mark the options, and say why in `note`. " +
    "An option that does not answer the kind of question asked (a time for a \"how\" question, a place for a \"who\") is a fault even if the text does not say it: give `natural` as `no`, since it leaves only two real options. " +
    "Each text comes with the questions the course already asks about it (their answers not shown): if a question can be answered from those questions or their options, or without the text, give `natural` as `no` and say which in `note`. " +
    "If you could have picked the answer without reading the text, say so in `note` and give `natural` as `no`. With `wrong`, `because` is `text` (the text contradicts it) or `absent` (the text does not say it). " +
    "A price or time written the way the text writes it is not a fault.\n" +
    "- `natural` for a gap sentence or a sentence: `yes` if the Italian sentence completed with your pick (or the sentence) is correct, natural, contemporary standard Italian; `no` if not, and also when it is grammatical but nobody would say it; `unsure`.\n" +
    "- `natural` for a comprehension question: `yes` if the question and its options are clear and correctly written in the language they are in; `no` if not; `unsure`.\n" +
    "- `faithful` (gap sentences and sentences): `yes` if the English is a faithful translation of the Italian sentence completed with your pick; `no`, also when the pick depends on tu/Lei/voi and the hint is missing, " +
    "or an Italian word is carried over untranslated (bar is café); `unsure`. A hint in brackets such as (informal), (formal), (plural) in the English is the course's convention, not a fault. " +
    "Sentences (not gap sentences) carry no (informal)/(formal) hint by the course's convention; a missing hint there is not a fault.\n" +
    "- `note`: one short line when something is off (optional otherwise).\n" +
    "- This packet is `" + me + "`. Reading any other file is not allowed, and do not use tools other than reading this file and writing your answer file.\n" +
    "- Write `" + out + "` containing only a JSON list, one entry per item (" + n + " items). Your options are lettered " + A + ", " + B + ", " + C + ". The shape of each entry (the values here are placeholders, not answers):\n\n" +
    fence('[{"id": "<id of a gap sentence>", "pick": "<letter>", "others": {"<letter>": {"v": "wrong", "because": "<form|grammar|english>"}, "<letter>": {"v": "possible"}}, "natural": "<yes|no|unsure>", "faithful": "<yes|no|unsure>", "note": "<one line or empty>"},\n' +
      ' {"id": "<id of a question>", "pick": "<letter>", "others": {"<letter>": {"v": "unsure"}, "<letter>": {"v": "wrong", "because": "<text|absent>"}}, "natural": "<yes|no|unsure>", "note": ""},\n' +
      ' {"id": "<id of a sentence>", "natural": "<yes|no|unsure>", "faithful": "<yes|no|unsure>", "note": ""}]', "json") + "\n\n";
};
function blind(sub, lv) {
  const c = ctxOf(lv), names = c.units.map((u) => u.id + ".r" + ROUND).filter((nm) => fs.existsSync(P(c, "checked", nm + ".json")));
  if (!names.length) stop("no checked batches for round " + ROUND + " in " + rel(P(c, "checked")) + ": run check first");
  if (sub === "prepare") {
    const traps = trapsOf(lv);
    for (const nm of names) {
      const items = checkedOf(c, nm), u = c.mod.units.find((x) => nm.startsWith(x.id + "."));
      // the plants go in at random places; every item, real or planted, is shown under an id that only says its kind and place
      const plants = L.plantsFor(c.course, lv, u.id, nm, traps), aliases = {}, shown = [];
      for (const k of L.KINDS) {
        const list = L.shuffled(items.filter((it) => it.kind === k).map((it) => ({ it, real: it.id })).concat(plants.map((p, n) => ({ it: p, plant: n })).filter((x) => x.it.kind === k)), "place|" + nm + "|" + k);
        list.forEach((x, n) => {
          const alias = nm + "." + L.SHORT[k] + pad(n + 1);
          aliases[alias] = x.real ? x.real : { plant: x.plant };
          shown.push(Object.assign({}, x.it, x.real ? { shownAs: alias } : { id: alias, shownAs: alias }));
        });
      }
      write(plantFile(c, nm), { aliases, notes: plants.notes, plants: plants.map((p, n) => Object.assign({ id: Object.keys(aliases).find((a) => aliases[a].plant === n) }, p)) });
      for (const s of SOLVERS) {
        const me = P(c, "packets", "blind", s, nm + ".md"), out = P(c, "raw", "blind", s, nm + ".json"), opts = (it) => L.solverOptions(it, s).map((o) => "  " + o.letter + ") " + o.text).join("\n");
        const of = (k) => shown.filter((it) => it.kind === k);
        // the course's own questions on the text, without their answers; never the two a plant was made from
        const hide = new Set(plants.flatMap((p) => p.hide || []).map(L.norm));
        const already = (qs) => { const l = qs.filter((q) => !hide.has(L.norm(q.q))); return l.length ? "The course already asks about this text (answers not shown):\n\n" + l.map((q) => "- " + q.q + " [" + q.options.join(" / ") + "]").join("\n") + "\n\nThe new questions:\n\n" : ""; };
        let md = SOLVER_TEXT(c, me, out, shown.length, s);
        if (of("drills").length) md += "## Gap sentences\n\n" + of("drills").map((it) => "### " + it.shownAs + "\n\n" + it.q + "\n\nEnglish: " + it.en + "\n\n" + opts(it)).join("\n\n") + "\n\n";
        if (of("phrases").length) md += "## Sentences\n\n" + of("phrases").map((it) => "### " + it.shownAs + "\n\n" + it.it + "\n\nEnglish: " + it.en).join("\n\n") + "\n\n";
        if (of("dialogueQuestions").length) md += "## Questions on this dialogue\n\n" + fence(dialogueText(u), "text") + "\n\n" + already(u.dialogue.questions) + of("dialogueQuestions").map((it) => "### " + it.shownAs + "\n\n" + it.q + "\n\n" + opts(it)).join("\n\n") + "\n\n";
        if (of("readingQuestions").length) md += "## Questions on this text\n\n" + fence(readingText(u), "text") + "\n\n" + already(u.reading.questions) + of("readingQuestions").map((it) => "### " + it.shownAs + "\n\n" + it.q + "\n\n" + opts(it)).join("\n\n") + "\n\n";
        write(me, md + "End of " + nm + ": " + shown.length + " items.\n");
      }
      write(P(c, "packets", "blind", nm + ".sig.json"), sigs(items)); // so import can tell if the gate ran again on another batch since
    }
    console.log(names.length + " batches x " + SOLVERS.length + " solvers: packets in " + rel(P(c, "packets", "blind")) + "/{" + SOLVERS.join(",") + "}; verdicts go to " + rel(P(c, "raw", "blind")) + "/{" + SOLVERS.join(",") + "}/<batch>.json");
  } else if (sub === "import") {
    // Every batch is tried; a batch is imported when both verdict files are valid and catch every plant. Refused files
    // are listed at the end (to be solved again); a batch already imported from the same files is not redone.
    const refused = [], done = [];
    for (const nm of names) {
      const items = checkedOf(c, nm), v = {}, was = readJson(P(c, "packets", "blind", nm + ".sig.json"), "the blind packets of " + nm + " (run blind prepare)");
      if (JSON.stringify(was) !== JSON.stringify(sigs(items))) { refused.push({ nm, why: "the checked items changed after the blind packets were made: run blind prepare again and have both solvers redo " + nm }); continue; }
      const pf = fs.existsSync(plantFile(c, nm)) ? readJson(plantFile(c, nm)) : null; // packets made before plants existed have none
      const files = SOLVERS.map((s) => P(c, "raw", "blind", s, nm + ".json"));
      const stamp = L.hash(JSON.stringify(was) + files.map((f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "")).join("\u0000") + JSON.stringify(pf)).toString(36);
      const stampFile = P(c, "log", "import-" + nm + ".json");
      if (fs.existsSync(stampFile) && fs.existsSync(P(c, "accepted", nm + ".json")) && readJson(stampFile).stamp === stamp) { console.log(nm + ": already imported from these verdict files"); continue; }
      let bad = false;
      SOLVERS.forEach((s, si) => {
        const f = files[si], fail = (why) => { refused.push({ nm, s, f, why }); bad = true; };
        if (!fs.existsSync(f)) return fail("missing");
        try {
          const list = readJson(f, "solver " + s + "'s verdicts for " + nm);
          if (!pf) { v[s] = L.checkVerdicts(list, items, s, rel(f)); return; }
          if (!Array.isArray(list)) stop(rel(f) + ": must be a JSON list of verdicts");
          const real = [], planted = [];
          list.forEach((x, n) => {
            const to = x && pf.aliases[x.id];
            if (!to) stop(rel(f) + ": entry " + n + ": unknown id " + JSON.stringify(x && x.id));
            if (typeof to === "string") real.push(Object.assign({}, x, { id: to })); else planted.push(x);
          });
          const pv = L.checkVerdicts(planted, pf.plants, s, rel(f));
          v[s] = L.checkVerdicts(real, items, s, rel(f));
          const passed = pf.plants.filter((p) => !L.plantCaught(p, pv.get(p.id), s));
          // the count only: which item was planted is never written where a solver could be shown it
          if (passed.length) fail("solver " + s + " passed " + passed.length + " planted known-bad item" + (passed.length > 1 ? "s" : "") + " cleanly; run that batch again with a fresh solver");
        } catch (e) {
          if (!(e instanceof L.Stop)) throw e;
          // problems are found under the real ids: say them under the ids the solver saw
          const back = pf ? new Map(Object.entries(pf.aliases).filter(([, to]) => typeof to === "string").map(([a, to]) => [to, a])) : new Map();
          fail("malformed: " + e.message.replace(/\b[a-z]\d-\d\d\.r\d+\.[a-z]+\d+\b/g, (id) => back.get(id) || id));
        }
      });
      if (bad) continue;
      const ok = [], dropped = [];
      items.forEach((it) => {
        const vs = {}; SOLVERS.forEach((s) => { vs[s] = v[s].get(it.id); });
        const why = L.judge(it, vs), notes = {}; SOLVERS.forEach((s) => { notes[s] = { natural: vs[s].natural, faithful: vs[s].faithful, note: vs[s].note || "", because: L.reasonsOf(it, vs[s], s) }; });
        // a question whose wrong options both solvers found simply absent from the text: nothing in the text competes
        const flags = !why.length && /Questions$/.test(it.kind) && SOLVERS.every((s) => Object.values(notes[s].because).every((x) => x === "absent")) ? ["guessable: both solvers found neither wrong option in the text, so nothing in it competes with the answer"] : [];
        (why.length ? dropped : ok).push(Object.assign({}, it, { solvers: notes }, flags.length ? { flags } : {}, why.length ? { why_dropped: why } : {}));
      });
      write(P(c, "accepted", nm + ".json"), ok); write(P(c, "log", "blind-" + nm + ".json"), dropped); write(stampFile, { stamp });
      done.push(nm);
      console.log(nm + ": accepted " + ok.length + ", dropped " + dropped.length + (pf ? "; both solvers caught the " + pf.plants.length + " plants" : ""));
    }
    if (done.length) console.log("accepted items in " + rel(P(c, "accepted")) + ", drops with reasons in " + rel(P(c, "log")));
    if (refused.length) {
      console.log("\nnot imported (" + refused.length + "):");
      refused.forEach((x) => console.log("  " + (x.f ? rel(x.f) : x.nm) + ": " + x.why.split("\n").join("\n    ")));
      console.log("to solve again: " + [...new Set(refused.filter((x) => x.s).map((x) => x.s + " " + x.nm))].join(", ") + (refused.some((x) => !x.s) ? "; to prepare again: " + refused.filter((x) => !x.s).map((x) => x.nm).join(", ") : ""));
      process.exitCode = 1;
    }
  } else stop("blind prepare | import <level> [--round N]");
}

/* ------------------------------------------------------------ merge */
const acceptedItems = (c) => listFiles(P(c, "accepted"), /\.r\d+\.json$/).flatMap((f) => readJson(P(c, "accepted", f)));
// merged.json: contentSig of an item -> { id, unit, where, index }; keyed by content, so ids given again by a later
// `check` cannot be mistaken for merged items
const merged = (c) => (fs.existsSync(P(c, "merged.json")) ? readJson(P(c, "merged.json")) : {});
const isMerged = (done, it) => !!done[L.contentSig(it)];
// what goes into the content file: options in a seeded order (writers tend to put the answer first)
function contentOf(it) {
  if (it.kind === "phrases") return [it.it, it.en];
  const order = L.shuffled(it.options.map((o, i) => i), "merge|" + it.id), options = order.map((i) => it.options[i]);
  if (it.kind === "drills") return { q: it.q, a: it.a, options, en: it.en, g: it.g };
  return { q: it.q, options, a: order.indexOf(it.a) };
}
// tests/out/content/<level>/hold.json, optional, the reviewers' decisions:
// { "hold": [{ "id", "why" }], "prefer": [ids], "fix": [{ "id", "field": "en" | "q", "to", "why" }] }.
// A held item is never merged; preferred items are taken first within their section (or list); a fix rewrites the English
// of an item before it is merged: a drill's `en`, or the `q` of a question written in English. Never Italian, never
// options; anything else is refused, as are unknown ids.
function holdOf(c) {
  const f = P(c, "hold.json"), none = { hold: new Map(), prefer: [], fix: new Map() };
  if (!fs.existsSync(f)) return none;
  const acc = acceptedItems(c), h = readJson(f, "hold.json"), ids = new Set(acc.map((it) => it.id)), bad = [], hold = new Map(), fix = new Map();
  if (!h || typeof h !== "object" || Array.isArray(h) || Object.keys(h).some((k) => ["hold", "prefer", "fix"].indexOf(k) < 0) || ["hold", "prefer", "fix"].some((k) => h[k] !== undefined && !Array.isArray(h[k])))
    stop(rel(f) + ': must be { "hold": [{ "id": ..., "why": ... }], "prefer": [ids], "fix": [{ "id": ..., "field": "en" | "q", "to": ..., "why": ... }] }');
  (h.hold || []).forEach((x, n) => { if (!x || !L.isS(x.id) || !L.isS(x.why)) bad.push("hold entry " + n + " needs an id and a why"); else if (!ids.has(x.id)) bad.push("hold: no accepted item " + x.id); else hold.set(x.id, x.why); });
  (h.prefer || []).forEach((id) => { if (!ids.has(id)) bad.push("prefer: no accepted item " + JSON.stringify(id)); else if (hold.has(id)) bad.push(id + " is both held and preferred"); });
  (h.fix || []).forEach((x, n) => {
    const it = x && acc.find((a) => a.id === x.id), at = "fix entry " + n + (x && L.isS(x.id) ? " (" + x.id + ")" : "") + ": ";
    if (!x || typeof x !== "object" || Object.keys(x).some((k) => ["id", "field", "to", "why"].indexOf(k) < 0) || !L.isS(x.id) || !L.isS(x.to) || !L.isS(x.why)) return bad.push(at + "needs only an id, a field, a to and a why");
    if (!it) return bad.push(at + "no accepted item " + x.id);
    if (hold.has(x.id)) return bad.push(at + "the item is held");
    if (fix.has(x.id)) return bad.push(at + "a second fix for the same item");
    if (x.field === "en" && it.kind === "drills") { if (/_/.test(x.to)) return bad.push(at + "the English has no gap"); if (L.hintProblem(x.to)) return bad.push(at + L.hintProblem(x.to)); }
    else if (x.field === "q" && /Questions$/.test(it.kind) && L.questionLang(it.kind, c.Lv) === "en") { if (L.langOf(x.to) !== "en") return bad.push(at + "the question must stay in English"); }
    else return bad.push(at + "only a drill's \"en\" or the \"q\" of a question in English can be fixed (never Italian, never options), not " + JSON.stringify(x.field) + " of a " + it.kind.replace(/s$/, ""));
    fix.set(x.id, x);
  });
  if (bad.length) stop(rel(f) + ":\n  " + bad.join("\n  "));
  return { hold, prefer: h.prefer || [], fix };
}
// at most SAME drills of one grammar section may share a set of options (normalised, in any order), existing ones counted
const SAME = 5;
const optionSet = (d) => d.options.map(L.norm).sort().join(" | ");
const listOf = (u, where) => (where === "drills" ? u.drills : where === "phrases" ? u.phrases : where === "dialogue.questions" ? u.dialogue.questions : u.reading.questions);
function mergeStep(lv) {
  const c = ctxOf(lv), done = merged(c), old = fs.readFileSync(c.file, "utf8"), expected = L.clone(c.mod), adds = [], log = [];
  const pending = acceptedItems(c).filter((it) => !isMerged(done, it) && c.units.some((u) => u.id === it.unit));
  if (!pending.length) { console.log("nothing accepted and not merged yet"); return; }
  const seen = new Set(); c.mod.units.forEach((u) => L.unitSentences(u).forEach(([t]) => seen.add(L.norm(t))));
  const record = {}, H = holdOf(c), fixed = new Map();
  for (const u of c.units) {
    const mine = pending.filter((it) => it.unit === u.id), eu = expected.units.find((x) => x.id === u.id);
    if (!mine.length) continue;
    const take = { drills: [], phrases: [], dialogueQuestions: [], readingQuestions: [] }, room = needs(c, u, true); // room left by the content alone, within CAP
    const qs = new Set(), addQ = (it) => [L.sigOf(it), L.qaSig(it)].forEach((x) => x && qs.add(x));
    u.dialogue.questions.forEach((q) => addQ(Object.assign({ kind: "dialogueQuestions" }, q))); (u.reading ? u.reading.questions : []).forEach((q) => addQ(Object.assign({ kind: "readingQuestions" }, q)));
    // candidates in order: preferred first (in hold.json's order), then (drills) the option set least used so far in
    // the section, then batch order; held items never
    const batchAt = new Map(mine.map((it, n) => [it.id, n])), pref = (it) => (H.prefer.indexOf(it.id) < 0 ? Infinity : H.prefer.indexOf(it.id));
    const cands = mine.filter((it) => { if (!H.hold.has(it.id)) return true; log.push({ id: it.id, why: "held by review: " + H.hold.get(it.id) }); return false; })
      .map((it) => { const x = H.fix.get(it.id); if (!x) return it; fixed.set(it.id, { sig: L.contentSig(it), fix: { field: x.field, from: it[x.field], to: x.to, why: x.why } }); return Object.assign(L.clone(it), { [x.field]: x.to }); });
    const usage = u.grammar.map((g, gi) => { const m = new Map(); u.drills.filter((d) => d.g === gi).forEach((d) => m.set(optionSet(d), (m.get(optionSet(d)) || 0) + 1)); return m; });
    const used = (it) => usage[it.g].get(optionSet(it)) || 0;
    // answers per section (the answer string, normalised): one answer over 2/3 of a section's drills waits behind others
    const answers = u.grammar.map((g, gi) => u.drills.filter((d) => d.g === gi).map((d) => L.norm(d.a)));
    const heavy = (it) => { const l = answers[it.g], n = l.filter((a) => a === L.norm(it.a)).length; return l.length + 1 >= 3 && (n + 1) / (l.length + 1) > 2 / 3 ? 1 : 0; };
    const consider = (it) => {
      const s = L.sigOf(it), qa = L.qaSig(it);
      if (seen.has(s) || qs.has(s) || (qa && qs.has(qa))) return log.push({ id: it.id, why: "already in the level (or merged from another batch)" });
      if (it.kind === "drills" && used(it) >= SAME) return log.push({ id: it.id, why: "same options as " + used(it) + " others in section " + it.g + " (" + optionSet(it) + ")" });
      const left = it.kind === "drills" ? room.per[it.g] - take.drills.filter((x) => x.g === it.g).length : room[it.kind] - take[it.kind].length;
      if (left <= 0) return log.push({ id: it.id, why: it.kind === "drills" ? "spare: section " + it.g + " has its 12, or the unit its " + CAP + " drills" : "spare: the target is reached" });
      if (it.kind.endsWith("Questions")) { qs.add(s); qs.add(qa); } else seen.add(s);
      if (it.kind === "drills") { usage[it.g].set(optionSet(it), used(it) + 1); answers[it.g].push(L.norm(it.a)); }
      take[it.kind].push(it);
    };
    for (const k of L.KINDS) {
      if (k !== "drills") { cands.filter((it) => it.kind === k).sort((a, b) => pref(a) - pref(b) || batchAt.get(a.id) - batchAt.get(b.id)).forEach(consider); continue; }
      u.grammar.forEach((g, gi) => {
        const pool = cands.filter((it) => it.kind === "drills" && it.g === gi);
        while (pool.length) { pool.sort((a, b) => pref(a) - pref(b) || heavy(a) - heavy(b) || used(a) - used(b) || batchAt.get(a.id) - batchAt.get(b.id)); consider(pool.shift()); }
      });
    }
    // drills that would leave a section under FLOOR wait for another writer round (validate.js --full would refuse them);
    // the unit's phrases and questions are merged all the same. A section that ends between FLOOR and the target is logged.
    const after = u.grammar.map((g, gi) => u.drills.filter((d) => d.g === gi).length + take.drills.filter((it) => it.g === gi).length);
    if (take.drills.length && u.drills.length + take.drills.length > 22 && after.some((n) => n < FLOOR)) {
      take.drills.forEach((it) => log.push({ id: it.id, why: "not merged yet: drills per section would be " + after.join(" / ") + ", each needs at least " + FLOOR + "; write a round " + (ROUND + 1) }));
      console.log(u.id + ": drills not merged, per section they would be " + after.join(" / ") + " (each needs " + FLOOR + "): write another round");
      take.drills = [];
    } else if (take.drills.length) after.forEach((n, gi) => { if (n < TARGET.drillsPerSection) { log.push({ unit: u.id, why: "short section: section " + gi + " (" + u.grammar[gi].h + ") ends with " + n + " drills, the target is " + TARGET.drillsPerSection }); console.log(u.id + ": short section " + gi + ", " + n + " drills"); } });
    for (const k of L.KINDS) {
      if (!take[k].length) continue;
      const items = take[k].map(contentOf), where = L.WHERE[k], list = listOf(eu, where);
      // recorded under the accepted item's own content, so a fixed item is known as merged; the fix goes with it
      take[k].forEach((it, n) => { const fx = fixed.get(it.id); record[fx ? fx.sig : L.contentSig(it)] = Object.assign({ id: it.id, unit: u.id, where, index: list.length + n }, fx ? { fix: fx.fix } : {}); });
      list.push(...items); adds.push({ unit: u.id, where, items });
    }
    console.log(u.id + ": + " + L.KINDS.map((k) => take[k].length).join("/") + " (drills/phrases/dialogue q/reading q)");
  }
  write(P(c, "log", "merge.json"), log);
  if (!adds.length) { console.log("nothing to merge; see " + rel(P(c, "log", "merge.json"))); return; }
  const src = L.appendText(old, adds);
  L.sameAs(src, expected, rel(c.file));
  replaceChecked(c.file, old, src);
  write(P(c, "merged.json"), Object.assign(done, record));
  console.log("appended to " + rel(c.file) + ", reloaded and compared, validate.js --full OK; record in " + rel(P(c, "merged.json")) + ", skipped items in " + rel(P(c, "log", "merge.json")));
}

/* ------------------------------------------------------------ replace (an item found bad later) */
// node tools/content/run.js replace <level> <file.json>, the file: { "unit": "a1-03", "list": "drills", "index": 5, "item": {...}, "newWords": [] }
// item as in the content file: a drill { q, a, options, en, g }, a phrase ["it", "en"], a question { q, options, a }.
// The item is replaced in place (indices never move) and its slots in every language pack go back to "EN: ...".
function replaceStep(lv, file) {
  const c = ctxOf(lv), r = readJson(path.resolve(String(file || "")), "the replacement file");
  const u = c.mod.units.find((x) => x.id === r.unit), where = r.list;
  if (!u) stop("no unit " + JSON.stringify(r.unit) + " in " + lv);
  if (["drills", "phrases", "dialogue.questions", "reading.questions"].indexOf(where) < 0) stop("list must be drills, phrases, dialogue.questions or reading.questions");
  if (where === "reading.questions" && !u.reading) stop(u.id + " has no reading");
  const list = listOf(u, where);
  if (!Number.isInteger(r.index) || r.index < 0 || r.index >= list.length) stop("index must be an existing entry, 0-" + (list.length - 1));
  const it = r.item, bad = [];
  if (where === "drills") {
    if (!it || !L.isS(it.q) || !/^[^_]*___[^_]*$/.test(it.q) || !L.isS(it.a) || !L.isS(it.en) || !Array.isArray(it.options) || it.options.length !== 3 || !it.options.every(L.isS) || it.options.indexOf(it.a) < 0 || new Set(it.options.map(L.norm)).size !== 3) bad.push("a drill is { q (one ___), a, options (3, distinct, with a), en, g }");
    else if (it.g !== undefined && !(Number.isInteger(it.g) && it.g >= 0 && it.g < u.grammar.length)) bad.push("g must be a section index");
    else if (Object.keys(it).some((k) => ["q", "a", "options", "en", "g"].indexOf(k) < 0)) bad.push("a drill has only q, a, options, en, g");
  } else if (where === "phrases") { if (!Array.isArray(it) || it.length !== 2 || !it.every(L.isS)) bad.push("a phrase is [\"Italian\", \"English\"]"); }
  else if (!it || !L.isS(it.q) || !Array.isArray(it.options) || it.options.length !== 3 || !it.options.every(L.isS) || ![0, 1, 2].includes(it.a) || Object.keys(it).some((k) => ["q", "options", "a"].indexOf(k) < 0)) bad.push("a question is { q, options (3), a (0-2) }");
  if (bad.length) stop(bad.join("; "));
  // the gate's mechanical checks, against the level without the item it replaces
  const without = L.clone(c.mod), wu = without.units.find((x) => x.id === u.id), kind = L.KINDS.find((k) => L.WHERE[k] === where);
  listOf(wu, where).splice(r.index, 1);
  const asked = where === "phrases" ? { it: it[0], en: it[1], newWords: r.newWords } : Object.assign(L.clone(it), { newWords: r.newWords }, where === "drills" && it.g === undefined ? { g: 0 } : {});
  const res = L.gate({ unit: u.id, [kind]: [asked] }, { unit: wu, level: without, course: Object.assign({}, c.course, { [lv]: without }), replacing: true }, 0);
  if (res.dropped.length) stop("the replacement fails the gate: " + res.dropped[0].why.join("; "));
  const old = fs.readFileSync(c.file, "utf8"), expected = L.clone(c.mod);
  listOf(expected.units.find((x) => x.id === u.id), where)[r.index] = L.clone(it);
  const src = L.replaceText(old, u.id, where, r.index, it);
  L.sameAs(src, expected, rel(c.file));
  // the packs first (checked in memory), then the content; nothing is written if either refuses
  const packs = listFiles(path.join(ROOT, "content", "lang"), /^[a-z]{2}\.js$/).map((f) => f.slice(0, 2)).filter((l) => l !== "zz").map((l) => {
    const k = packOf(l), next = L.clone(k.pack), pu = next.units[u.id];
    if (!pu) return null;
    const en = (s) => "EN: " + s, B = c.Lv[0] === "B";
    if (where === "drills") (pu.drills || (pu.drills = []))[r.index] = en(it.en);
    else if (where === "phrases") (pu.phrases || (pu.phrases = []))[r.index] = en(it[1]);
    else if (where === "dialogue.questions") { pu.dialogue = pu.dialogue || {}; (pu.dialogue.questions || (pu.dialogue.questions = []))[r.index] = { q: en(it.q), options: it.options.map(en) }; }
    else if (!B) { pu.reading = pu.reading || {}; (pu.reading.questions || (pu.reading.questions = []))[r.index] = { q: en(it.q), options: it.options.map(en) }; }
    const text = k.text(next); let again = null; new Function("ITALIANO", text)({ addLanguage: (p) => { again = p; } });
    if (JSON.stringify(again) !== JSON.stringify(next)) stop(rel(k.file) + ": the rewritten pack does not reload as intended; nothing written");
    return [k.file, text, l];
  }).filter(Boolean);
  replaceChecked(c.file, old, src);
  packs.forEach(([f, text]) => fs.writeFileSync(f, text));
  // the slot back to EN: is stamped with what it says now (tools/pack-sums.js); every translated entry keeps its stamp
  packs.forEach(([, , l]) => require("../pack-sums.js").stamp(ROOT, l, false));
  console.log("replaced " + u.id + " " + where + "[" + r.index + "] in " + rel(c.file) + " (reloaded and compared, validate.js --full OK); its translations in " + packs.map((p) => p[2]).join(", ") + " are back to EN: for pack-todo");
}

/* ------------------------------------------------------------ sheet (the human spot check) */
// a drill where both solvers say every wrong option is excluded only by the English: it tests vocabulary, not the rule
const englishOnly = (it) => it.kind === "drills" && SOLVERS.every((s) => { const b = Object.values(((it.solvers || {})[s] || {}).because || {}); return b.length === 2 && b.every((x) => x === "english"); });
function sheetStep(lv) {
  const c = ctxOf(lv), done = merged(c), all = acceptedItems(c), list = Object.keys(done).length ? all.filter((it) => isMerged(done, it)) : all, whole = argv.includes("--all");
  if (!list.length) stop("nothing accepted yet in " + rel(P(c, "accepted")));
  const pick = (arr, n, seed) => L.shuffled(arr, seed).slice(0, n), chosen = new Map();
  for (const u of c.units) {
    const mine = list.filter((it) => it.unit === u.id);
    if (whole) { mine.forEach((it) => chosen.set(it.id, "whole unit")); continue; }
    u.grammar.forEach((g, gi) => pick(mine.filter((it) => it.kind === "drills" && it.g === gi), 1, "sheet|" + u.id + "|" + gi).forEach((it) => chosen.set(it.id, "sample")));
    pick(mine.filter((it) => it.kind === "phrases"), 1, "sheet|" + u.id + "|p").forEach((it) => chosen.set(it.id, "sample"));
    pick(mine.filter((it) => /Questions$/.test(it.kind)), 1, "sheet|" + u.id + "|q").forEach((it) => chosen.set(it.id, "sample"));
    mine.forEach((it) => {
      if ((it.flags || []).length) chosen.set(it.id, "flag: " + it.flags[0].split(":")[0]);
      else if (it.newWords.length) chosen.set(it.id, "new word: " + it.newWords.join(", "));
      else if (englishOnly(it)) chosen.set(it.id, "decided by the English only");
      else if (Object.values(it.solvers || {}).some((s) => s.note)) chosen.set(it.id, chosen.get(it.id) || "solver note");
    });
  }
  const units = Object.fromEntries(c.mod.units.map((u) => [u.id, u]));
  const cards = list.filter((it) => chosen.has(it.id)).map((it) => ({ id: it.id, unit: it.unit, kind: it.kind, why: chosen.get(it.id), item: it, englishOnly: englishOnly(it),
    section: it.kind === "drills" && units[it.unit].grammar[it.g] ? "section " + it.g + ": " + units[it.unit].grammar[it.g].h : "",
    text: it.kind === "dialogueQuestions" ? dialogueText(units[it.unit]) : it.kind === "readingQuestions" ? readingText(units[it.unit]) : "" }));
  const name = lv + "-review" + (whole ? "-" + c.units.map((u) => u.id).join("-").slice(0, 60) : "");
  const html = SHEET.split("__TITLE__").join(c.Lv + " review sheet" + (whole ? " (whole units: " + c.units.map((u) => u.id).join(", ") + ")" : "")).replace("__NAME__", () => JSON.stringify(name)).replace("__DATA__", () => JSON.stringify(cards).replace(/</g, "\\u003c"));
  const out = P(c, "sheet", name + ".html");
  write(out, html);
  console.log(cards.length + " items on the sheet (" + [...new Set(cards.map((x) => x.why))].join(", ") + "), " + rel(out));
}
const SHEET = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>__TITLE__</title>
<style>
body{font:16px/1.5 system-ui,sans-serif;max-width:860px;margin:0 auto;padding:16px;color:#222;background:#faf8f5}
h1{font-size:1.4em}.card{background:#fff;border:1px solid #ddd;border-radius:10px;padding:14px 16px;margin:14px 0}
.it{font-family:Georgia,serif;font-size:1.15em}.meta{color:#777;font-size:.85em}.wrong{color:#a33}.key{color:#272;font-weight:600}
.dis{margin:4px 0 0 0;padding-left:18px}.notes{font-size:.9em;color:#444;background:#f4f1ec;border-radius:6px;padding:6px 10px;margin-top:8px}
.btns button{margin:8px 6px 0 0;padding:6px 14px;border-radius:6px;border:1px solid #bbb;background:#fff;cursor:pointer}
.btns button.on[data-v=ok]{background:#d9f2d9}.btns button.on[data-v=wrong]{background:#f6d4d4}.btns button.on[data-v=unsure]{background:#f8edc8}
textarea{width:100%;box-sizing:border-box}pre{white-space:pre-wrap;font-family:Georgia,serif;background:#f7f7f7;padding:8px;border-radius:6px;max-height:220px;overflow:auto}
details{margin-top:6px}mark{background:#fde9a8;padding:0 2px}.flag{margin-top:6px;color:#8a4b00;font-weight:600}</style></head><body>
<h1>__TITLE__</h1>
<p>Each item below was written by a model and accepted by two blind solvers. Check the Italian and the translation. "wrong": the Italian or translation is wrong, or a wrong option could also be right. Verdicts are kept in this browser; press "Export" at the end and send the JSON.</p>
<div id="list"></div>
<p><button id="exp">Export</button> <span id="count"></span></p><textarea id="out" rows="8" readonly></textarea>
<script>
const DATA = __DATA__, KEY = __NAME__;
const state = JSON.parse(localStorage.getItem(KEY) || "{}"), save = () => { localStorage.setItem(KEY, JSON.stringify(state)); count(); };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const fill = (q, w) => q.replace("___", w);
// the solvers' reason for calling an option wrong: form, grammar, english; text, absent
const solverWhy = (it, o) => { const r = Object.entries(it.solvers || {}).map(([s, v]) => (v.because && v.because[o] ? s + ": " + v.because[o] : "")).filter(Boolean); return r.length ? "  [" + r.join(", ") + "]" : ""; };
function count() { document.getElementById("count").textContent = Object.values(state).filter((s) => s.v).length + " of " + DATA.length + " judged"; }
for (const c of DATA) {
  const it = c.item, card = el("div", "card"), st = state[c.id] || (state[c.id] = { v: "", note: "" });
  card.append(el("div", "meta", c.id + " · " + c.kind + " · on the sheet: " + c.why));
  if (c.kind === "drills") {
    const gap = el("div", "it"), [pre, post] = it.q.split("___"), full = el("div", "it key");
    gap.append(pre, el("mark", null, "___"), post); full.append(pre, el("mark", null, it.a), post);
    card.append(el("div", "meta", c.section), gap, el("div", null, it.en), el("div", "meta", "completed:"), full);
    const ul = el("ul", "dis"); it.options.filter((o) => o !== it.a).forEach((o) => { const li = el("li"); li.append(el("span", "it wrong", fill(it.q, o)), el("span", null, " (" + ((it.why || {})[o] || "") + ")" + solverWhy(it, o))); ul.append(li); });
    card.append(el("div", "meta", "with the wrong options:"), ul);
    if (c.englishOnly) card.append(el("div", "flag", "Both solvers say every wrong option is excluded only by the English: this drill tests vocabulary, not the rule."));
  } else if (c.kind === "phrases") {
    card.append(el("div", "it key", it.it), el("div", null, it.en));
  } else {
    const d = el("details"); d.append(el("summary", null, "the text"), el("pre", null, c.text)); card.append(d);
    card.append(el("div", null, it.q));
    const ul = el("ul", "dis"); it.options.forEach((o, i) => { const li = el("li"); li.append(el("span", i === it.a ? "key" : "wrong", o), el("span", null, i === it.a ? "  (evidence: " + it.evidence + ")" : " (" + ((it.why || {})[o] || "") + ")" + solverWhy(it, o))); ul.append(li); });
    card.append(ul);
  }
  if (it.newWords && it.newWords.length) card.append(el("div", "meta", "new word: " + it.newWords.join(", ")));
  (it.flags || []).forEach((f) => card.append(el("div", "flag", f)));
  const notes = Object.entries(it.solvers || {}).map(([s, v]) => s + ": natural " + v.natural + (v.faithful ? ", faithful " + v.faithful : "") + (v.note ? ", note: " + v.note : "")).join("\\n");
  card.append(Object.assign(el("div", "notes", notes), { style: "white-space:pre-line" }));
  const btns = el("div", "btns"), note = el("textarea"); note.rows = 1; note.placeholder = "comment (what is wrong?)"; note.value = st.note;
  note.oninput = () => { st.note = note.value; save(); };
  ["ok", "wrong", "unsure"].forEach((v) => { const b = el("button", st.v === v ? "on" : "", v === "ok" ? "OK" : v); b.dataset.v = v; b.onclick = () => { st.v = v; btns.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); save(); }; btns.append(b); });
  card.append(btns, note); document.getElementById("list").append(card);
}
count();
document.getElementById("exp").onclick = () => {
  const out = JSON.stringify({ sheet: KEY, at: new Date().toISOString(), verdicts: DATA.map((c) => ({ id: c.id, verdict: state[c.id].v || null, note: state[c.id].note || "" })) }, null, 1);
  document.getElementById("out").value = out;
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([out], { type: "application/json" })); a.download = KEY + "-verdicts.json"; a.click();
};
</script></body></html>
`;

/* ------------------------------------------------------------ language packs */
function packOf(lang) {
  // --pack FILE: another pack file than content/lang/<lang>.js (a rebuilt level's pack before its switch, made by
  // tools/pack-carry.js --out); --next FILE (pack-todo): that level's staged module, for the Italian beside each slot
  const file = opt("--pack", "") ? path.resolve(REPO, opt("--pack", "")) : path.join(ROOT, "content", "lang", lang + ".js");
  if (!/^[a-z]{2}$/.test(lang) || !fs.existsSync(file)) stop("no language pack " + rel(file) + " (run tools/make-pack.js " + lang + " first)");
  const src = fs.readFileSync(file, "utf8"), at = src.indexOf("ITALIANO.addLanguage(");
  let pack = null; new Function("ITALIANO", src)({ addLanguage: (p) => { pack = p; } });
  if (!pack || at < 0) stop(rel(file) + " does not call ITALIANO.addLanguage");
  const text = (p) => src.slice(0, at) + "ITALIANO.addLanguage(" + JSON.stringify(p, null, 1) + ");\n";
  if (text(pack) !== src) stop(rel(file) + " is not in the layout tools/make-pack.js writes: run `node tools/make-pack.js " + lang + "` first");
  return { file, src, pack, text, flow: path.resolve(opt("--flow", path.join(REPO, "tests", "out", "content", "pack-" + lang))) };
}
const get = (o, p) => p.reduce((x, k) => (x == null ? x : x[k]), o);
// the Italian a slot belongs to, for the translator
function italianOf(course, p) {
  if (p[0] !== "units") return "";
  const u = Object.values(course).flatMap((m) => m.units).find((x) => x.id === p[1]); if (!u) return "";
  const [, , k, a, b, c2] = p;
  if (k === "vocab") return u.vocab[a] ? (b === 0 ? u.vocab[a][0] : u.vocab[a][2]) : "";
  if (k === "grammar" && b === "examples") return u.grammar[a].examples[c2][0];
  if (k === "grammar" && b === "table") return u.grammar[a].table[c2].join(" | ");
  if (k === "phrases") return u.phrases[a][0];
  if (k === "drills") return u.drills[a] ? L.fill(u.drills[a].q, u.drills[a].a) + "   (shown under the gap \"" + u.drills[a].q + "\"; it must lead to the answer \"" + u.drills[a].a + "\")" : "";
  if (k === "dialogue" && a === "lines") return u.dialogue.lines[b][1];
  if (k === "dialogue" && a === "questions") return "a question on the dialogue \"" + u.dialogue.title + "\"" + (c2 === "options" ? " (one of its options)" : "");
  if (k === "reading" && a === "questions") return "a question on the text \"" + u.reading.title + "\"" + (c2 === "options" ? " (one of its options)" : "");
  return "";
}
function packTodo(lang) {
  const k = packOf(lang), course = L.loadCourse(ROOT), slots = [];
  if (opt("--next", "")) { const m = require("../pack-lib.js").loadLevel(opt("--next", ""), REPO); for (const key of Object.keys(course)) if (course[key].level === m.level) delete course[key]; course[m.level] = m; }
  const walk = (o, p) => {
    if (typeof o === "string") { if (/^EN: /.test(o)) slots.push({ path: p, en: o.slice(4) }); return; }
    if (o && typeof o === "object") for (const key of Object.keys(o)) walk(o[key], p.concat(Array.isArray(o) ? Number(key) : key));
  };
  walk(k.pack.levels, ["levels"]); walk(k.pack.units, ["units"]);
  // Only course content: interface strings come back as "" and so do Italian labels that are meant to stay empty, so they
  // are left to whoever adds them (LANGUAGE-PACKS.md).
  // a slot's id comes from where it is and what it says, so it stays the same when pack-todo runs again
  // and from the language, so a batch of one language put in another's folder is refused
  slots.forEach((s) => { s.n = lang + "-" + L.hash(lang + "|" + JSON.stringify(s.path) + "|" + s.en).toString(36); s.it = italianOf(course, s.path); });
  if (new Set(slots.map((s) => s.n)).size !== slots.length) stop("two slots got the same id; tell whoever maintains tools/content/run.js");
  fs.rmSync(path.join(k.flow, "packets"), { recursive: true, force: true });
  write(path.join(k.flow, "todo.json"), { lang, pack_sha: L.hash(k.src), slots });
  const per = 80, batches = Math.ceil(slots.length / per);
  for (let b = 0; b < batches; b++) {
    const list = slots.slice(b * per, (b + 1) * per), out = path.join(k.flow, "raw", "batch-" + pad(b + 1) + ".json");
    if (fs.existsSync(out)) console.log("note: " + rel(out) + " is from an earlier run and will be overwritten by this packet's answers: run pack-apply first if it holds translations not applied yet");
    write(path.join(k.flow, "packets", "batch-" + pad(b + 1) + ".md"), "# Translate into " + k.pack.english + ": batch " + pad(b + 1) + "\n\n## Instructions\n\n" +
      "The English below belongs to an Italian course (CEFR A1-B2) and is shown to learners in place of English. Translate each into " + k.pack.english + ".\n\n" +
      "- Translate the meaning of the Italian (given beside each one), using the English as a guide: tense, number, formality and the speaker's gender as the Italian shows them.\n" +
      "- Never translate or alter Italian words wherever they appear; keep `**...**` markers (with the same Italian inside), `*...*`, `___`, numbers, names and blank-line paragraph breaks exactly.\n" +
      "- A drill's translation is shown under the gap sentence and must lead to the same Italian answer: keep hints such as (formal), (plural), translated.\n" +
      "- Questions and options: keep the order; leave Italian options as they are.\n" +
      (fs.existsSync(path.join(REPO, "tools", ".packwork", "BRIEF.md")) ? "- The longer brief, if you can read it: " + path.join(REPO, "tools", ".packwork", "BRIEF.md") + " (its file paths do not apply here).\n" : "") +
      "- Do not read other files apart from that brief; write `" + out + "` containing only a JSON object from slot id to translation: `{\"" + list[0].n + "\": \"...\", ...}` with all " + list.length + " slots of this batch.\n\n## Slots\n\n" +
      list.map((s) => "### " + s.n + "  (" + s.path.join(" / ") + ")\n\nEnglish: " + s.en + (s.it ? "\n\nItalian: " + s.it : "")).join("\n\n") + "\n");
  }
  console.log(slots.length + " slots to translate in " + batches + " batches: " + rel(path.join(k.flow, "packets")) + "; translations go to " + rel(path.join(k.flow, "raw")) + "/batch-NN.json");
}
function packApply(lang) {
  const k = packOf(lang), todo = readJson(path.join(k.flow, "todo.json"), "the slot list (run pack-todo first)"), problems = [], got = new Map(), stale = [];
  if (!Array.isArray(todo.slots)) stop("todo.json has no slots");
  const byId = new Map(todo.slots.map((s) => [s.n, s]));
  for (const f of listFiles(path.join(k.flow, "raw"), /^batch-\d+\.json$/)) {
    const x = readJson(path.join(k.flow, "raw", f));
    if (!x || typeof x !== "object" || Array.isArray(x)) { problems.push(f + ": must be a JSON object from slot number to translation"); continue; }
    for (const [n, v] of Object.entries(x)) {
      const s = byId.get(n);
      if (!n.startsWith(lang + "-")) { problems.push(f + ": slot " + n + " is not a " + lang + " slot (a file of another language?)"); continue; }
      if (!s) { stale.push(f + ": " + n); continue; } // from an earlier todo.json, its slot since translated or changed
      if (typeof v !== "string" || !v.trim() || /^EN:/.test(v)) { problems.push(f + " slot " + n + ": empty or still English"); continue; }
      const count = (t, re) => (t.match(re) || []).length;
      if (count(v, /\*\*/g) !== count(s.en, /\*\*/g)) problems.push(f + " slot " + n + ": the ** markers do not match the English");
      if (count(v, /___/g) !== count(s.en, /___/g)) problems.push(f + " slot " + n + ": the ___ gaps do not match the English");
      if (count(v, /\n\n/g) !== count(s.en, /\n\n/g)) problems.push(f + " slot " + n + ": the paragraphs do not match the English");
      if (got.has(n) && got.get(n) !== v) problems.push("slot " + n + " translated twice, differently"); got.set(n, v);
    }
  }
  if (problems.length) stop("translations refused:\n  " + problems.join("\n  "));
  if (stale.length) console.log("skipped " + stale.length + " slots that are not in the current todo.json (left from an earlier run): " + stale.slice(0, 5).join(", ") + (stale.length > 5 ? ", ..." : ""));
  if (!got.size) { console.log("no translations for the current todo.json in " + rel(path.join(k.flow, "raw"))); return; }
  const next = L.clone(k.pack), expected = L.clone(k.pack); let wrote = 0, kept = 0, moved = 0;
  for (const [n, v] of got) {
    const s = byId.get(n), cur = get(next, s.path);
    const open = cur === "EN: " + s.en;
    if (open) { const parent = get(next, s.path.slice(0, -1)); parent[s.path[s.path.length - 1]] = v; get(expected, s.path.slice(0, -1))[s.path[s.path.length - 1]] = v; wrote++; }
    else if (typeof cur === "string" && cur && !/^EN: /.test(cur)) kept++; // translated already: never touched
    else moved++;
  }
  const src = k.text(next);
  let again = null; new Function("ITALIANO", src)({ addLanguage: (p) => { again = p; } });
  if (JSON.stringify(again) !== JSON.stringify(expected)) stop("the rewritten pack is not the old one plus the new translations; nothing written");
  fs.writeFileSync(k.file, src);
  console.log("wrote " + wrote + " translations into " + rel(k.file) + "; " + kept + " slots were translated already and left alone" + (moved ? ", " + moved + " slots no longer match their English (content changed: run make-pack and pack-todo again)" : ""));
}

/* ------------------------------------------------------------ main */
try {
  const [step, a, b] = pos;
  // nothing under tests/out/dieci (the surveys of a textbook) is ever an input of the pipeline
  const dieci = path.join(REPO, "tests", "out", "dieci");
  argv.forEach((x) => { const r = path.resolve(x); if (/out[\\/]+dieci/i.test(x) || r === dieci || r.startsWith(dieci + path.sep)) stop("input path under tests/out/dieci refused: " + x); });
  if (!Number.isInteger(ROUND) || ROUND < 1) stop("--round must be 1, 2, ...");
  const NEXT = require("./next.js");
  if (NEXT.NEXT_STEPS.indexOf(step) >= 0) NEXT({ argv, pos, opt, ROOT, REPO, readJson, write, fence, rel, listFiles });
  else if (step === "tag") tag(a, levelArg(b));
  else if (step === "write") writeStep(levelArg(a));
  else if (step === "check") checkStep(levelArg(a));
  else if (step === "blind") blind(a, levelArg(b));
  else if (step === "merge") mergeStep(levelArg(a));
  else if (step === "sheet") sheetStep(levelArg(a));
  else if (step === "replace") replaceStep(levelArg(a), b);
  else if (step === "pack-todo") packTodo(String(a || ""));
  else if (step === "pack-apply") packApply(String(a || ""));
  else stop("steps: tag prepare|import|apply <level>, write <level>, check <level>, blind prepare|import <level>, merge <level>, sheet <level> [--all], replace <level> <file.json>, pack-todo <lang>, pack-apply <lang>; whole new units (--level <level> --file content/next/<level>.js): ledger, core, practice, solve, exam, status, fix, cast (see tools/content/README.md)");
} catch (e) {
  if (e instanceof L.Stop) { console.error("refused: " + e.message); process.exit(1); }
  throw e;
}
