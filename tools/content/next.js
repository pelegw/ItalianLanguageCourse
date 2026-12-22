/* Whole new units for a rebuilt level, written into a staging file (content/next/<level>.js), from the unit
   specifications in tools/content/specs/<level>/. Model agents write and check; this file prepares one self-contained
   packet per agent run and imports the one JSON file the agent writes back. Checkers accept or drop, never rewrite.
   Called by run.js for the steps ledger, core, practice, solve, exam and status; the procedure is in README.md.

     node tools/content/run.js ledger prepare|import|review          --level a1 --file content/next/a1.js [--round N]
     node tools/content/run.js ledger add <unit> "<field>" "<Italian>" "<English>" <pos> [--why "..."]   (same options)
     node tools/content/run.js core prepare|import|read-prepare|read-import|merge <unit>   (same options)
     node tools/content/run.js practice prepare|import|merge <unit>
     node tools/content/run.js solve prepare|import <unit>
     node tools/content/run.js exam prepare|import|read-prepare|read-import|merge
     node tools/content/run.js status

   Options: --specs DIR (default tools/content/specs/<level> under --root), --flow DIR (default
   tests/out/content/<level>next), --originality FILE (default tests/out/content/originality/<level>.json, read only if
   present), --root DIR (a copy of the course). */
"use strict";
const fs = require("node:fs"), path = require("node:path");
const L = require("./lib.js");
const V = require("../validate.js");
const COV = require("../coverage.js"); // practiceNeeds: what a unit's practice still lacks, the one rule of coverage and practice prepare
const { stop } = L;

/* ------------------------------------------------------------ constants */
// Where each kind of ending is taught in a staged level (for A1 the same map as lib.js TAUGHT since the switch). Keys of
// lib.js; a unit id the level does not have switches the ending off.
// A2 is staged after the published A1 (lexFor), so A1's endings are known from its first unit, and so is the imperative
// (a1-12), and lo / la / li / le joined to an infinitive (a1-15 s3, `beyond`: provarlo; the full set, gli and ne
// joined too, from a2-02); its own: the unit whose specification teaches each.
const TAUGHT_A1 = { nominal: "a1-02", numerals: "a1-02", presentAre: "a1-04", presentEreIre: "a1-07", isc: "a1-07", reflexive: "a1-09", ordinals: "a1-12", participle: "a1-18" };
const TAUGHT_NEXT = { a1: TAUGHT_A1,
  a2: Object.assign({}, TAUGHT_A1, { imperative: "a1-12", cliticDirect: "a1-15", clitic: "a2-02", imperfetto: "a2-05", issimo: "a2-07", futuro: "a2-09", condizionale: "a2-10", gerundio: "a2-12", mente: "a2-12", clitic2: "a2-14" }) };
// Function words every unit may use (articles, prepositions with and without the article, pronouns, conjunctions), and
// the stubs an apostrophe leaves (dov'è, com'è, cos'è).
const FUNCTION = new Set(("il lo la i gli le l un uno una di d a ad da in con su per tra fra e ed o ma che non se io tu lui lei noi voi loro mi ti si ci vi me te " +
  "del dello della dei degli delle al allo alla ai agli alle dal dallo dalla dai dagli dalle nel nello nella nei negli nelle sul sullo sulla sui sugli sulle " +
  "dov com cos quant").split(" "));
// Words of Le basi a unit may use from the unit that links the deck (README of the specifications, "Numbers, time, dates")
const BASI_A1 = [
  { from: "a1-04", words: ["c"] }, // c'è, ci sono as ready-made phrases from a1-04
  { from: "a1-08", words: ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"] },
  { from: "a1-09", words: ["mezzo", "mezza", "meno", "quarto", "mezzogiorno", "mezzanotte"] },
  { from: "a1-10", words: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"] },
];
// at A2 every word of Le basi is known from the first unit
const BASI = { a1: BASI_A1, a2: [{ from: "a2-01", words: BASI_A1.flatMap((b) => b.words) }] };
// Le basi decks whose words a unit may use from the unit that links the deck (besides BASI): the alphabet (the letter
// names of js/basics.js LETTERS and LETTER_ALT, and the signs of an e-mail address) and the countries (the specification's
// basics-countries.json: countries, nationalities with their plurals, capitals, continents)
const BASI_DECKS = { a1: { alphabet: "a1-01", countries: "a1-02" }, a2: { alphabet: "a2-01", countries: "a2-01" } };
const SIGNS_SAID = ["chiocciola", "punto", "trattino", "maiuscola"];
const KINDS_NEXT = ["drill", "tf", "question", "order", "task", "form"];
const READERS = ["r1", "r2"], SOLVERS = ["s1", "s2"];
const LET = { s1: "ABCDEFGHIJ", s2: "PQRSTUVWXY" };
const VERDICT_N = ["natural", "unnatural", "wrong"], VERDICT_F = ["faithful", "not"];
// the level's exam: how many of each a writer is asked for, and how many are kept
const ASK = { exam: { writing: 4, forms: 3, speaking: 4, questions: 12 }, examKeep: { writing: 3, forms: 2, speaking: 3, questions: 10 } };
// how a clock time is written (readers fault "3:00" for three in the afternoon: Italians write 15:00, or say "le tre")
const CLOCK_RULE = "Clock times: on an everyday text, in digits the 24-hour way Italians write them (`8:10`, `15:00`, `16:30`), never `3:00` or `4:30` for the afternoon; in a spoken line, in words (`alle tre`, `alle quattro e mezza`), never a 24-hour time before a1-13.";
const ORIGINALITY_RULE = "Write from the unit specification and this course's own people and places, and from nothing else. Do not try to recall or imitate any published course, and do not reproduce or closely paraphrase any published course's dialogues, texts, characters, exercise sentences, titles or page design. Everyday formulas of the language (\"Il conto, per favore\") belong to nobody and may be used.";

// what each `how` of a transformation asks (validate.js HOW, the instruction js/exercises.js shows the learner): a rewrite
// of another kind has no `how` and is refused at the gate
const HOW_SAYS = { formal: "tu to Lei (\"Say it formally, with Lei\")", informal: "Lei to tu (\"Say it informally, with tu\")", plural: "singular to plural (\"Put it in the plural\")", singular: "plural to singular (\"Put it in the singular\")",
  negative: "make it negative (\"Make it negative\"; già to non ... ancora)", past: "into the passato prossimo (\"Put it in the passato prossimo\"; from the present, or from devo + infinitive)", imperfect: "into the imperfetto (\"Put it in the imperfetto\")", future: "into the futuro semplice (\"Put it in the futuro semplice\"; from the present, with a time word that puts it in the future)",
  pronoun: "replace a noun with a pronoun (\"Rewrite it with a pronoun\")", question: "make it a question (\"Make it a question\")",
  join: "two sentences into one with a given word (\"Make one sentence, with the word in brackets\"; `from` is the two sentences and then the word in brackets: `Ho un collega. Il collega abita a Pula. (che)`; only che, a preposition + cui, siccome, perché, mentre, quando; every natural order of the answer in `also`)",
  impersonal: "a sentence with noi or la gente into impersonal si (\"Say it with si, about people in general\")" };
const HOW_RULE = "Transformations (`transform`): `how` is one of " + V.HOW.map((h) => "`" + h + "` (" + (HOW_SAYS[h] || h) + ")").join(", ") + "; the learner sees the instruction in brackets. No other value is accepted, and a rewrite none of them names (such as moving a pronoun from one place to another around a modal) is no transformation task: drill it instead. With `past`, use a sentence with a time expression that fixes one single finished event (ieri, stamattina, sabato scorso), so that the passato prossimo is the only answer; avoid dovere, potere and volere + infinitive (solvers rightly also accept the imperfetto, `doveva tornare`, and the other auxiliary) unless every valid variant is in `also`.";

/* ------------------------------------------------------------ helpers */
let E; // the environment from run.js: { argv, pos, opt, ROOT, REPO, readJson, write, fence, rel, listFiles }
const read = (p) => fs.readFileSync(p, "utf8");
const exists = (p) => fs.existsSync(p);
const isS = L.isS, norm = L.norm, clone = L.clone;
const wc = (t) => String(t || "").trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length; // a lone dash is no word
const pad = (n, w = 2) => String(n).padStart(w, "0");
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const uniq = (a) => [...new Set(a)];
const NOTE = (m) => console.log(m);
// Packets never carry anything of the surveys or a textbook's name: a packet that does is not written.
const BANNED = /out[\\/]+dieci|alma edizioni|\bdieci\s+(?:a1|a2|b1|b2)\b/i;
function packet(file, text) {
  if (BANNED.test(text)) stop("the packet " + E.rel(file) + " would contain material of the surveys or a textbook's name: not written");
  E.write(file, text);
}
// a JSON reply or input; files under tests/out/dieci are never read
function dieciDir() { return [path.join(E.REPO, "tests", "out", "dieci"), path.join(E.ROOT, "tests", "out", "dieci")]; }
function guardPath(p) {
  const r = path.resolve(p), real = (() => { let x = r; while (!exists(x) && path.dirname(x) !== x) x = path.dirname(x); try { return path.join(fs.realpathSync(x), path.relative(x, r)); } catch (e) { return r; } })();
  for (const d of dieciDir()) for (const q of [r, real]) if (q === d || q.startsWith(d + path.sep)) stop("input path under tests/out/dieci refused: " + p);
  return r;
}
const readJ = (p, what) => E.readJson(guardPath(p), what);
const readT = (p) => read(guardPath(p));

/* ------------------------------------------------------------ context */
function setup() {
  const { opt, ROOT, REPO } = E;
  const lv = String(opt("--level", "") || "").toLowerCase();
  if (L.LEVELS.indexOf(lv) < 0) stop("give --level a1 (or a2, b1, b2)");
  const fileOpt = opt("--file");
  if (!fileOpt) stop("give --file content/next/" + lv + ".js (the staging file)");
  const file = guardPath(path.resolve(ROOT, fileOpt));
  if (path.resolve(file) === path.resolve(ROOT, "content", lv + ".js")) stop("--file must be the staging file, not content/" + lv + ".js");
  const specs = guardPath(path.resolve(ROOT, opt("--specs", path.join("tools", "content", "specs", lv))));
  const flow = guardPath(path.resolve(opt("--flow", path.join(REPO, "tests", "out", "content", lv + "next"))));
  const origFile = guardPath(path.resolve(ROOT, opt("--originality", path.join("tests", "out", "content", "originality", lv + ".json"))));
  const targets = readJ(path.join(specs, "targets.json"), "targets.json of the specifications");
  if (!Array.isArray(targets.unitList) || !targets.unitList.length) stop(E.rel(path.join(specs, "targets.json")) + ": no unitList");
  const readme = readT(path.join(specs, "README.md"));
  const old = L.loadCourse(ROOT); // today's course: kept material comes from here
  const staged = exists(file) ? L.loadFile(file) : null;
  const S = { lv, Lv: lv.toUpperCase(), file, specs, flow, targets, readme, old, staged, origFile, round: Number(opt("--round", 1)),
    ids: targets.unitList.map((u) => u.id), T: (id) => targets.unitList.find((u) => u.id === id) };
  if (!Number.isInteger(S.round) || S.round < 1) stop("--round must be 1, 2, ...");
  S.md = (id) => { const f = path.join(specs, id + ".md"); if (!exists(f)) stop("no specification " + E.rel(f)); return readT(f); };
  S.P = (...a) => path.join(flow, ...a);
  S.names = castNames(S);
  // the gates read the titles, names and places; `situations` (the scenes and grammar pairings to avoid) is only for the
  // specification check and the whole-unit read (fix.js unitread), never for a writer's, reader's or solver's packet
  S.orig = exists(origFile) ? withoutSituations(readJ(origFile, "the originality list")) : null;
  return S;
}
function withoutSituations(o) { if (!o || typeof o !== "object" || Array.isArray(o)) return o; const x = Object.assign({}, o); delete x.situations; return x; }
function unitArg(S, id) {
  if (!S.T(id)) stop("give a unit of the specifications: " + S.ids.join(", "));
  return id;
}

/* ------------------------------------------------------------ the specifications, read */
const PAIR = /`([^`]+)` \(((?:[^()]|\([^()]*\))*)\)/g;
// "1. **field**: ... Required headwords (12): `il cognome` (surname), ... New words: ..." -> { name, text, required: [[it, en]], not: [it] }
function fieldsMd(md) {
  return [...md.matchAll(/^\d+\. \*\*([^*]+)\*\*: (.*)$/gm)].map((m) => {
    // "Required headwords (15): ... New words: 13" (A1) or "Required (11): ... New words to choose: 0." (A2)
    const req = (m[2].match(/Required(?: headwords)? \(\d+\): (.*?)\.\s+New words/) || [])[1] || "";
    return { name: m[1].trim(), text: m[2].trim(), required: [...req.matchAll(PAIR)].map((x) => [x[1], x[2]]), not: [...m[2].matchAll(/\(not `([^`]+)`/g)].map((x) => x[1]) };
  });
}
// one "## Heading" part of a specification (the first heading that starts with name)
function part(md, name) {
  const at = md.search(new RegExp("^## " + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "m"));
  if (at < 0) return "";
  const rest = md.slice(at + 3), end = rest.search(/^## /m);
  return "## " + (end < 0 ? rest : rest.slice(0, end)).trim();
}
// "### 1. heading" parts of the Grammar part
const grammarParts = (md) => part(md, "Grammar").split(/^### /m).slice(1).map((x) => "### " + x.trim());
// kept material named in a specification: { grammar: [{ s, from, g }], dialogue, reading, writing, speaking, roleplay, culture }
function keptRefs(md) {
  const out = { grammar: [] }, ref = (t) => { const m = /\bkept\b[^.]*?\bold (a[12]-\d\d)\b/.exec(t) || /\bkept\b[^.]*?\btoday's [^.]*?\b(a[12]-\d\d)\b/.exec(t); return m ? m[1] : null; };
  grammarParts(md).forEach((t, s) => { const m = /\bfrom (?:old )?(a[12]-\d\d) g(\d)/.exec(t) || /\bbase today's (a[12]-\d\d) g(\d)/.exec(t); if (m) out.grammar.push({ s, from: m[1], g: Number(m[2]) }); });
  out.dialogue = ref(part(md, "Dialogue")); out.reading = ref(part(md, "Reading"));
  const w = part(md, "Writing"), sp = part(md, "Speaking");
  out.writing = ref((w.match(/^- Task 1.*$/m) || [""])[0]);
  out.speaking = ref((sp.match(/^- Speaking:.*$/m) || [""])[0]); out.roleplay = ref((sp.match(/^- Role-play:.*$/m) || [""])[0]); out.culture = ref((sp.match(/^- Culture note:.*$/m) || [""])[0]);
  return out;
}
// kept headwords whose example the specification itself says to write anew ("`la maestra` (...: write a new one)", or a
// whole group, "Kept (4, ...; every example ... is rewritten ...): `a`, `b`"): the word stays, today's example does not
function rewriteNamed(md) {
  const out = new Set(), v = part(md, "Lexical fields") || part(md, "Vocabulary"), NEW = /\bwrite a new\b|\brewritten\b/;
  const paren = (t, at) => { let d = 0; for (let i = at; i < t.length; i++) { if (t[i] === "(") d++; else if (t[i] === ")" && --d === 0) return t.slice(at + 1, i); } return ""; };
  for (const line of v.split("\n")) {
    for (const m of line.matchAll(/`([^`]+)` \(/g)) if (NEW.test(paren(line, m.index + m[0].length - 1))) out.add(m[1]);
    for (const m of line.matchAll(/\bKept \(/g)) {
      const at = m.index + m[0].length - 1, head = paren(line, at); if (!NEW.test(head)) continue;
      const rest = line.slice(at + head.length + 2), end = rest.search(/\bRequired \(|\bKept \(|\bMoved \(/);
      for (const w of (end < 0 ? rest : rest.slice(0, end)).matchAll(/`([^`]+)`/g)) out.add(w[1]);
    }
  }
  return out;
}
// the transaction's roles: `Bibliotecario` (m) and `Emma` (f); the learner speaks Emma's lines
// the dialogue's cast: targets.json, else the specification's Dialogue part ("`cast`: Efisio (m), Ingrid (f)")
function dialogueCast(S, id) {
  const c = (S.T(id).dialogue || {}).cast; if (c && Object.keys(c).length) return c;
  const m = /`cast`: ([^.;\n]+)/.exec(part(S.md(id), "Dialogue")), out = {};
  if (m) for (const x of m[1].matchAll(/([\p{Lu}][\p{L}' ]*?) \(([mf])\)/gu)) out[x[1].trim()] = x[2];
  return out;
}
function rolesOf(md) {
  const m = /Roles: `([^`]+)` \(([mf])\)[^`]*?and `([^`]+)` \(([mf])\)[^;]*; the learner speaks ([^']+)'s/.exec(part(md, "Transaction"));
  return m ? { cast: { [m[1]]: m[2], [m[3]]: m[4] }, learner: m[5].trim() } : null;
}
const goalsOf = (md) => [...(part(md, "The learner can").match(/^\d+\. .+$/gm) || [])].map((l) => l.replace(/^\d+\. /, "").trim());
// the specification README's parts 1-4 (the rule for writers, rules, cast sheet, storyline): what every writer reads
function readmeCore(S) {
  const t = S.readme, a = t.search(/^## 1\./m), b = t.search(/^## 5\./m);
  return (a < 0 ? t : t.slice(a, b < 0 ? undefined : b)).trim();
}
// Names of the cast and places, as written in the README's people rule, cast sheet, places, map and calendar: a
// capitalised token there that today's course never writes in lower case. Such a word is never an unknown word.
function castNames(S) {
  const t = S.readme, a = t.search(/^## 2\./m), b = t.search(/^## 4\./m), body = t.slice(Math.max(0, a), b < 0 ? undefined : b);
  const lower = new Set();
  for (const l of Object.keys(S.old)) for (const u of S.old[l].units) for (const m of JSON.stringify(u).matchAll(/\p{L}+/gu)) if (/^\p{Ll}/u.test(m[0])) lower.add(m[0]);
  const out = new Set();
  for (const m of body.matchAll(/\p{Lu}[\p{L}]+/gu)) if (!lower.has(m[0].toLowerCase())) out.add(m[0]);
  // the spare names of the cast sheet (cast.json): every identity's name and surname, the unused names and the free list are
  // proper names in every unit (owner, 2026-12-11)
  const cf = path.join(S.specs, "cast.json");
  if (exists(cf)) { const c = readJ(cf), id = c.identities || {};
    [].concat(Object.keys(id.names || {}), id.unused || [], c.free || [], Object.values(id.names || {}).map((e) => e && e.surname).filter(isS))
      .forEach((n) => String(n).split(/\s+/).filter((w) => /^\p{Lu}/u.test(w)).forEach((w) => out.add(w))); }
  return out;
}
// The lower-case words of the course's own places as the README names them in bold (`Biblioteca comunale`, `Scuola di
// lingue Due Torri`): part of a name, so never unknown; a word that is a headword of the level (biblioteca, trattoria)
// is left to the word check, which says where it is taught.
function placeWords(S, Lg) {
  const t = S.readme, a = t.search(/^## 2\./m), b = t.search(/^## 4\./m), body = t.slice(Math.max(0, a), b < 0 ? undefined : b);
  const heads = new Set(Object.values(Lg.units).flatMap((u) => u.fields.flatMap((f) => f.words.flatMap((w) => L.tokens(norm(w.it))))));
  return uniq([...body.matchAll(/\*\*([^*]+)\*\*/g)].flatMap((m) => L.tokens(m[1].toLowerCase())).filter((w) => w.length > 2 && !heads.has(w) && !FUNCTION.has(w)));
}
// a unit's grammar sections: targets.json's, a section without a table completed from the unit's specification (A2's
// targets.json gives headings only; its tables, tcols and flags are in the .md); the gate and the packet both read this
const sectionsOf = (S, id) => { const secs = S.T(id).sections || []; return secs.every((s) => s.table) ? secs : L.withSpecTables(secs, S.md(id)); };
// the fixed parts of a grammar section, as the specification gives them
function fixedSection(s) {
  const o = { h: s.h, table: s.table, tcols: s.tcols };
  if (s.verb) o.verb = s.verb; if (s.pairs) o.pairs = s.pairs; if (s.beyond) o.beyond = true; if (s.thead) o.thead = true;
  return o;
}
// a unit's counts and lengths, from targets.json (the defaults are the A1 specification's)
function countsOf(S, id) {
  const t = S.targets, pu = t.perUnit || {}, c = (S.T(id) || {}).counts || {}, tot = t.totals || {}, mono = monologuesOf(S, id).length;
  return { phrases: c.phrases || pu.phrases || 20, dq: c.dialogueQuestions || (pu.dialogue || {}).questions || 6, rq: c.readingQuestions || (pu.reading || {}).questions || 6,
    lq: mono ? Math.ceil((c.listenQuestions || 3 * mono) / mono) : 0, tfText: ((pu.tf || {}).perText || [6, 8])[1],
    readingWords: (tot.readings || {}).words || [60, 110], listenWords: (tot.monologues || {}).words || [25, 50],
    task1: (tot.writingTasks || {}).task1Words || [20, 40], task2: (tot.writingTasks || {}).task2Words || [15, 30],
    dlines: (pu.dialogue || {}).lines || [8, 12], plines: (pu.pratica || {}).lines || [6, 10], useful: (pu.pratica || {}).useful || [8, 10],
    perSection: (pu.drills || {}).perSection || 12, drillsMax: (pu.drills || {}).max || 84,
    tasks: Object.assign({ match: 2, sort: 2, passage: 1, transform: [6, 8], max: 14 }, pu.tasks || {}) };
}
// the dialogue and transaction lengths of the level (targets.json perUnit; A1's when it gives none)
const stageBounds = (S) => { const pu = S.targets.perUnit || {}; return { dlines: (pu.dialogue || {}).lines || [8, 12], plines: (pu.pratica || {}).lines || [6, 10] }; };
const more = (n) => Math.ceil(n * 1.2) + (n ? 1 : 0); // what a writer is asked for: a fifth more and one, for the drops
const monologuesOf = (S, id) => (((S.targets.totals || {}).monologues || {}).list || []).filter((m) => m.unit === id);
const qlangIt = (S, id) => (S.T(id).qlang === "it");

/* ------------------------------------------------------------ today's material */
function oldUnit(S, id) { for (const l of L.LEVELS) { const u = S.old[l] && S.old[l].units.find((x) => x.id === id); if (u) return u; } return null; }
// a word's entry in today's course: the level asked for first, then the others in order ({ entry, from, level })
function oldVocab(S, word, prefer) {
  for (const l of [prefer].concat(L.LEVELS.filter((x) => x !== prefer))) for (const u of (S.old[l] || { units: [] }).units) { const v = u.vocab.find((x) => x[0] === word); if (v) return { entry: v, from: u.id, level: l }; }
  return null;
}

/* ------------------------------------------------------------ the ledger */
// The base ledger: for every unit and field, the kept and moved words (with today's entry), the required words (with the
// specification's English), and how many free words the field takes.
function baseLedger(S) {
  const units = {}, missing = [];
  for (const T of S.targets.unitList) {
    const md = S.md(T.id), F = fieldsMd(md);
    units[T.id] = { fields: (T.fields || []).map((f) => {
      const fm = F.find((x) => x.name === f.name) || { text: "", required: [], not: [] }, words = [];
      // kept: from today's copy of this level (content/<level>.js); moved (fromA2): from the next level
      (f.kept || []).forEach((w) => { const o = oldVocab(S, w, S.lv); if (!o) missing.push(T.id + " " + f.name + ": kept word " + w + " not found in today's course"); else if (o.level !== S.lv) missing.push(T.id + " " + f.name + ": kept word " + w + " is not in today's " + S.lv + " (found in " + o.from + ")"); words.push({ it: w, en: o ? o.entry[1] : "", src: "kept", from: o ? o.from : null, entry: o ? o.entry : null }); });
      (f.fromA2 || []).forEach((w) => { const o = oldVocab(S, w, L.LEVELS[L.LEVELS.indexOf(S.lv) + 1] || S.lv); if (!o) missing.push(T.id + " " + f.name + ": moved word " + w + " not found in today's course"); words.push({ it: w, en: o ? o.entry[1] : "", src: "a2", from: o ? o.from : null, entry: o ? o.entry : null }); });
      (f.required || []).forEach((w) => { const r = fm.required.find((x) => x[0] === w); if (!r) missing.push(T.id + " " + f.name + ": required word " + w + " has no English in the specification's Lexical fields"); words.push({ it: w, en: r ? r[1] : "", src: "required" }); });
      if (!F.some((x) => x.name === f.name)) missing.push(T.id + " " + f.name + ": no such field in the specification's Lexical fields");
      // targets.json: kept + moved + toChoose = headwords, and toChoose takes the required words and the free ones
      const n = (f.kept || []).length + (f.fromA2 || []).length + (f.toChoose || 0);
      if (n !== f.headwords || (f.required || []).length > (f.toChoose || 0)) missing.push(T.id + " " + f.name + ": targets.json does not add up (kept " + (f.kept || []).length + " + moved " + (f.fromA2 || []).length + " + toChoose " + (f.toChoose || 0) + " = " + n + ", headwords " + f.headwords + ", required " + (f.required || []).length + ")");
      return { name: f.name, target: f.headwords, free: Math.max(0, (f.toChoose || 0) - (f.required || []).length), text: fm.text, not: fm.not, words };
    }) };
  }
  return { units, missing };
}
// the base ledger plus every new word kept by a review so far; short = what each field still needs
function ledgerNow(S) {
  const B = baseLedger(S), rejected = [];
  for (let r = 1; exists(S.P("ledger", "proposed.r" + r + ".json")); r++) {
    const prop = readJ(S.P("ledger", "proposed.r" + r + ".json")), rev = S.P("ledger", "review.r" + r + ".json");
    if (!exists(rev)) continue;
    const verdicts = readJ(rev);
    prop.words.forEach((w) => {
      const v = verdicts[w.key];
      if (v && v.v === "keep") { const f = B.units[w.unit].fields.find((x) => x.name === w.field); f.words.push({ it: w.it, en: w.en, pos: w.pos, src: "new", round: r }); }
      else rejected.push(Object.assign({}, w, { why: v ? v.why : "no verdict" }));
    });
  }
  // words the orchestrator added later (ledger add: a word a unit plainly needs that the specification left out); a word
  // the field already has (the specification now requires it) is not added twice
  const addedF = S.P("ledger", "added.json");
  if (exists(addedF)) readJ(addedF).words.forEach((w) => { const f = (B.units[w.unit] || { fields: [] }).fields.find((x) => x.name === w.field); if (f && !f.words.some((y) => norm(y.it) === norm(w.it))) f.words.push({ it: w.it, en: w.en, pos: w.pos, src: "added", why: w.why }); });
  let short = 0;
  for (const id in B.units) B.units[id].fields.forEach((f) => { f.short = Math.max(0, f.target - f.words.length); short += f.short; });
  return { level: S.lv, complete: short === 0, short, units: B.units, rejected, missing: B.missing };
}
const bare = (w) => norm(w).replace(/^(il|lo|la|i|gli|le|un|uno|una) /, "").replace(/^l'/, "").trim();
const POS = ["noun", "verb", "adjective", "adverb", "phrase", "other"];
const ARTICLED = /^(il|lo|la|i|gli|le) \S|^l'\S/;
const INFINITIVE = /^\p{Ll}+(are|ere|ire|rre|arsi|ersi|irsi|rsi)$/u;
// Le basi words a unit does not take as headwords: numbers, days, months, and the countries topic
function basiRefuse(S) {
  const out = new Set(["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove", "venti"]);
  (BASI[S.lv] || []).forEach((b) => b.words.forEach((w) => { if (w.length > 2) out.add(w); }));
  const f = countriesFile(S);
  if (f) { const j = readJ(f); (j.pairs || []).forEach((p) => (Array.isArray(p) ? p : Object.values(p)).forEach((x) => { if (typeof x === "string" && !/\s/.test(bare(x))) out.add(bare(x)); })); (j.continents || []).forEach((p) => (Array.isArray(p) ? p : Object.values(p)).forEach((x) => { if (typeof x === "string") out.add(bare(x)); })); }
  return out;
}
function ledgerStep(S, sub) {
  const R = S.round;
  if (sub === "prepare") {
    const now = ledgerNow(S);
    if (now.missing.length) NOTE("note: " + now.missing.join("; "));
    if (R > 1 && now.complete) { NOTE("the ledger is complete: nothing more needed"); return; }
    const ask = (f) => (R === 1 ? f.free : f.short);
    // every field's headwords placed by the specifications (A2): no writer; import goes on with an empty answer
    if (!Object.values(now.units).some((u) => u.fields.some((f) => ask(f) > 0))) { NOTE("nothing to choose: every field's headwords are placed by the specifications; no writer packet. Next: ledger import (no answer file needed), then the review"); return; }
    const taken = uniq(Object.values(now.units).flatMap((u) => u.fields.flatMap((f) => f.words.map((w) => w.it))));
    const out = S.P("raw", "ledger", "writer.r" + R + ".json"), me = S.P("packets", "ledger", "writer.r" + R + ".md");
    let md = "# Ledger writer packet: the new headwords of " + S.Lv + ", round " + R + "\n\n## Your job\n\n" +
      "You choose the new headwords (vocabulary entries) of a rebuilt Italian course, " + S.Lv + " level, for adult learners aiming at the CILS/CELI exams. Each unit has lexical fields; each field has a size. Some words are already placed (kept from the course, or required by the specification); you choose the rest.\n\n" +
      "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer.\n" +
      "- Write `" + out + "` containing only the JSON described at the end.\n\n## Rules\n\n" +
      "- Choose frequent, everyday words an adult beginner needs for the field and for the unit's situation; one sense each.\n" +
      "- Nouns carry their definite article (`il passaporto`, `l'indirizzo`, `la carta d'identità`); verbs are in the infinitive (`compilare`); give `pos`: noun, verb, adjective, adverb, phrase or other.\n" +
      "- No headword twice in the level: not one of the taken words below, and not twice in your answer (also not the same word with another article).\n" +
      "- Not a word of Le basi (numbers, days, months, countries and nationalities beyond the unit's own), nor a word a field excludes.\n" +
      "- Exactly the number asked for each field. English: a short gloss.\n- " + ORIGINALITY_RULE + "\n\n";
    md += "## Fields\n\n";
    for (const id of S.ids) {
      const T = S.T(id), fs2 = now.units[id].fields.filter((f) => ask(f) > 0);
      if (!fs2.length) continue;
      md += "### " + id + " · " + T.title + "\n\n";
      fs2.forEach((f) => { md += "- **" + f.name + "**: write " + ask(f) + ". " + f.text + "\n  Placed already: " + (f.words.map((w) => "`" + w.it + "` (" + w.en + ")").join(", ") || "none") + "\n"; });
      md += "\n";
    }
    md += "## Taken headwords of the level (never again)\n\n" + taken.join(", ") + "\n\n";
    if (now.rejected.length) md += "## Rejected in earlier rounds (do not resubmit)\n\n" + now.rejected.map((w) => "- " + w.unit + " " + w.field + ": " + w.it + " (" + (w.why || "") + ")").join("\n") + "\n\n";
    md += "## Output format\n\n" + E.fence(JSON.stringify({ round: R, units: { "a1-05": { "contact details": [["il luogo di nascita", "place of birth", "noun"], ["compilare", "to fill in", "verb"]] } } }, null, 1), "json") + "\n\nOne key per unit with fields asked for, one key per field (its exact name), each a list of [Italian, English, pos].\n";
    packet(me, md);
    NOTE("ledger writer packet: " + E.rel(me) + "; the writer's answer goes to " + E.rel(out));
  } else if (sub === "import") {
    const f = S.P("raw", "ledger", "writer.r" + R + ".json"), now = ledgerNow(S), problems = [];
    const ask = (fl) => (R === 1 ? fl.free : fl.short);
    // no field asks for words: an absent answer is the empty answer
    const none = !Object.values(now.units).some((u) => u.fields.some((fl) => ask(fl) > 0)), x = none && !exists(f) ? { round: R, units: {} } : readJ(f, "the ledger writer's answer");
    if (!x || typeof x !== "object" || !x.units || typeof x.units !== "object") stop(E.rel(f) + ": want { \"round\": " + R + ", \"units\": { ... } }");
    const seen = new Map(), refuse = basiRefuse(S);
    Object.values(now.units).forEach((u, ui) => u.fields.forEach((fl) => fl.words.forEach((w) => { seen.set(norm(w.it), S.ids[ui] + " " + fl.name); seen.set(bare(w.it), S.ids[ui] + " " + fl.name); })));
    const words = [];
    for (const id of Object.keys(x.units)) if (!now.units[id]) problems.push("no unit " + id + " in the specifications");
    for (const id of S.ids) {
      const ans = x.units[id] || {};
      for (const k of Object.keys(ans)) if (!now.units[id].fields.some((fl) => fl.name === k)) problems.push(id + ": no field " + JSON.stringify(k));
      now.units[id].fields.forEach((fl) => {
        const want = ask(fl), got = ans[fl.name] === undefined ? [] : ans[fl.name];
        if (!Array.isArray(got)) return problems.push(id + " " + fl.name + ": must be a list");
        if (got.length !== want) problems.push(id + " " + fl.name + ": " + got.length + " words, the field takes " + want);
        got.forEach((w, n) => {
          const at = id + " " + fl.name + " word " + n + (Array.isArray(w) && isS(w[0]) ? " (" + w[0] + ")" : "") + ": ";
          if (!Array.isArray(w) || w.length !== 3 || !w.every(isS)) return problems.push(at + "must be [Italian, English, pos]");
          const [it, en, pos] = w;
          if (POS.indexOf(pos) < 0) problems.push(at + "pos must be one of " + POS.join(", "));
          if (pos === "noun" && !ARTICLED.test(it)) problems.push(at + "a noun carries its definite article");
          if (pos !== "noun" && ARTICLED.test(it) && pos !== "phrase") problems.push(at + "a word with an article is a noun (pos noun)");
          if (pos === "verb" && !INFINITIVE.test(it)) problems.push(at + "a verb is one word in the infinitive");
          if (/[‘’“”]/.test(it + en)) problems.push(at + "curly quotes");
          for (const k of [norm(it), bare(it)]) if (seen.has(k)) { problems.push(at + "the headword is already in the level (" + seen.get(k) + ")"); break; }
          if (refuse.has(bare(it)) || fl.not.some((y) => bare(y) === bare(it))) problems.push(at + "on the refuse list (Le basi, or excluded by the field)");
          seen.set(norm(it), id + " " + fl.name + " (this answer)"); seen.set(bare(it), id + " " + fl.name + " (this answer)");
          words.push({ unit: id, field: fl.name, it, en, pos });
        });
      });
    }
    if (problems.length) stop("the ledger answer " + E.rel(f) + " is refused:\n  " + problems.join("\n  "));
    // keys the review shows, and two plants: a placed word of one unit shown as new in another unit's unrelated field
    // two plants: a placed noun given the wrong article ("la quaderno"), shown among the new words of another field
    const plants = [], placed = [];
    Object.entries(now.units).forEach(([id, u]) => u.fields.forEach((fl) => fl.words.filter((w) => w.en && /^(il \p{L}+o|la \p{L}+a)$/u.test(w.it)).forEach((w) => placed.push({ unit: id, field: fl.name, it: w.it, en: w.en }))));
    const r = rngOf("ledger-plants|" + R), pick = (a) => a[Math.floor(r() * a.length)];
    for (let n = 0; n < 50 && plants.length < 2 && placed.length; n++) {
      const w = pick(placed), into = pick(words.length ? words : placed), wrong = w.it.startsWith("il ") ? "la " + w.it.slice(3) : "il " + w.it.slice(3);
      if (!plants.some((p) => p.it === wrong)) plants.push({ unit: into.unit, field: into.field, it: wrong, en: w.en, pos: "noun", plant: true });
    }
    const all = L.shuffled(words.concat(plants), "ledger-review|" + R).map((w, n) => Object.assign(w, { key: "w" + pad(n + 1, 3) }));
    E.write(S.P("ledger", "proposed.r" + R + ".json"), { round: R, words }); // in the writer's order
    E.write(S.P("plants", "ledger.r" + R + ".json"), { plants: all.filter((w) => w.plant).map((w) => w.key) });
    const me = S.P("packets", "ledger", "review.r" + R + ".md"), out = S.P("raw", "ledger", "review.r" + R + ".json");
    let md = "# Ledger review: the new headwords of " + S.Lv + ", round " + R + "\n\n## Instructions\n\nA writer chose new headwords for the lexical fields of an Italian course (" + S.Lv + ", adult beginners). Keep or drop each one. Never rewrite a word.\n\n" +
      "- Keep a word only if it is a frequent, everyday Italian word an adult beginner needs, it belongs to its field and the unit's situation, it is written right (spelling, its definite article, a verb in the infinitive), its English gloss is right, and nothing else in the level already covers it.\n" +
      "- Drop it otherwise, with a one-line `why`. When unsure, drop: a dropped word is replaced in another round.\n" +
      "- This packet is `" + me + "`. Do not read any other file. Write `" + out + "` containing only a JSON list with one entry for each word below:\n\n" +
      E.fence('[{"id": "w001", "v": "keep"}, {"id": "w002", "v": "drop", "why": "<one line>"}]', "json") + "\n\n## Words\n\n";
    // every unit and field, with the words placed already (kept, moved, required: with their English, for context) and the
    // new words to judge under their keys
    let placedN = 0;
    for (const id of S.ids) {
      md += "\n### " + id + " · " + S.T(id).title + "\n";
      now.units[id].fields.forEach((fl) => {
        const mine = all.filter((w) => w.unit === id && w.field === fl.name).sort((a, b) => a.key.localeCompare(b.key));
        placedN += fl.words.length;
        md += "\n#### " + fl.name + "\n\nField: " + fl.text + "\nPlaced already (" + fl.words.length + "): " + (fl.words.map((y) => "`" + y.it + "` (" + y.en + ")").join(", ") || "none") + "\n" + (mine.length ? "\n" + mine.map((w) => "- " + w.key + ": `" + w.it + "` (" + w.en + ")").join("\n") + "\n" : "");
      });
    }
    packet(me, md + "\nEnd: " + all.length + " words to judge; " + placedN + " headwords placed already.\n");
    NOTE(words.length + " new words through the gate: " + E.rel(S.P("ledger", "proposed.r" + R + ".json")) + "; review packet " + E.rel(me) + ", the reviewer's answer goes to " + E.rel(out));
  } else if (sub === "review") {
    const prop = readJ(S.P("ledger", "proposed.r" + R + ".json"), "the proposed words (run ledger import first)"), pl = readJ(S.P("plants", "ledger.r" + R + ".json"));
    const f = S.P("raw", "ledger", "review.r" + R + ".json"), x = readJ(f, "the reviewer's answer"), problems = [], got = {};
    const keys = new Set(prop.words.map((w) => w.key).concat(pl.plants));
    if (!Array.isArray(x)) stop(E.rel(f) + ": must be a JSON list");
    x.forEach((v, n) => {
      if (!v || !keys.has(v.id)) return problems.push("entry " + n + ": unknown id " + JSON.stringify(v && v.id));
      if (got[v.id]) return problems.push(v.id + " twice");
      if (v.v !== "keep" && v.v !== "drop") return problems.push(v.id + ": v must be keep or drop");
      if (v.v === "drop" && !isS(v.why)) problems.push(v.id + ": a drop needs a why");
      got[v.id] = { v: v.v, why: v.why || "" };
    });
    keys.forEach((k) => { if (!got[k]) problems.push(k + " has no verdict"); });
    if (problems.length) stop(E.rel(f) + " refused:\n  " + problems.join("\n  "));
    const passed = pl.plants.filter((k) => got[k].v === "keep");
    if (passed.length) stop(E.rel(f) + " refused whole: the reviewer kept " + passed.length + " planted known-bad word" + (passed.length > 1 ? "s" : "") + "; run the review again with a fresh reviewer");
    E.write(S.P("ledger", "review.r" + R + ".json"), got);
    const now = ledgerNow(S);
    E.write(S.P("ledger.json"), now);
    NOTE("kept " + prop.words.filter((w) => got[w.key].v === "keep").length + " of " + prop.words.length + " new words; ledger in " + E.rel(S.P("ledger.json")) + (now.complete ? " (complete)" : " (" + now.short + " headwords still to choose: ledger prepare --round " + (R + 1) + ")"));
  } else if (sub === "add") {
    // ledger add <unit> <field> <Italian> <English> <pos> [--why "..."]: one headword, through the import's rules
    const [, , id, field, it, en, pos] = E.pos, why = E.opt("--why", "");
    if (!id || !field || !it || !en || !pos) stop("ledger add <unit> \"<field>\" \"<Italian>\" \"<English>\" <pos> [--why \"...\"]");
    const now = ledgerNow(S), u = now.units[id];
    if (!u) stop("no unit " + id + " in the specifications");
    const fl = u.fields.find((f) => f.name === field);
    if (!fl) stop(id + ": no field " + JSON.stringify(field) + " (fields: " + u.fields.map((f) => JSON.stringify(f.name)).join(", ") + ")");
    const problems = [], refuse = basiRefuse(S), here = fl.words.some((w) => norm(w.it) === norm(it));
    if (POS.indexOf(pos) < 0) problems.push("pos must be one of " + POS.join(", "));
    if (pos === "noun" && !ARTICLED.test(it)) problems.push("a noun carries its definite article");
    if (pos !== "noun" && ARTICLED.test(it) && pos !== "phrase") problems.push("a word with an article is a noun (pos noun)");
    if (pos === "verb" && !INFINITIVE.test(it)) problems.push("a verb is one word in the infinitive");
    if (/[‘’“”]/.test(it + en)) problems.push("curly quotes");
    if (refuse.has(bare(it)) || fl.not.some((y) => bare(y) === bare(it))) problems.push("on the refuse list (Le basi, or excluded by the field)");
    Object.entries(now.units).forEach(([uid, x]) => x.fields.forEach((f) => f.words.forEach((w) => { if ((uid !== id || f.name !== field) && (norm(w.it) === norm(it) || bare(w.it) === bare(it))) problems.push("the headword is already in the level (" + uid + " " + f.name + ": " + w.it + ")"); })));
    if (fl.words.some((w) => norm(w.en) === norm(en) && norm(w.it) !== norm(it))) problems.push("the field already has the gloss " + JSON.stringify(en));
    if (problems.length) stop("ledger add refused: " + it + "\n  " + problems.join("\n  "));
    const f = S.P("ledger", "added.json"), added = exists(f) ? readJ(f) : { words: [] };
    if (!added.words.some((w) => w.unit === id && w.field === field && norm(w.it) === norm(it))) added.words.push({ unit: id, field, it, en, pos, why, date: new Date().toISOString().slice(0, 10) });
    E.write(f, added);
    const after = ledgerNow(S);
    E.write(S.P("ledger.json"), after);
    NOTE((here ? it + " is already in " + id + " " + field + " (the specification places it); recorded" : it + " added to " + id + " " + field) + "; ledger in " + E.rel(S.P("ledger.json")) + (after.complete ? " (complete)" : " (" + after.short + " headwords still to choose)"));
  } else stop("ledger prepare | import | review [--round N] | add <unit> <field> <Italian> <English> <pos> [--why ...]");
}
function ledgerOf(S) {
  const f = S.P("ledger.json");
  if (!exists(f)) stop("no ledger yet: run ledger prepare, import and review first");
  return readJ(f);
}
const unitWords = (Lg, id) => Lg.units[id].fields.flatMap((f) => f.words);

/* ------------------------------------------------------------ known words */
const words0 = (t) => String(t || "").toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);
// the letter names of the alphabet deck, read from js/basics.js (the course's copy, else this repository's)
function alphabetWords() {
  const f = [path.join(E.ROOT, "js", "basics.js"), path.join(E.REPO, "js", "basics.js")].find(exists);
  if (!f) return SIGNS_SAID.slice();
  const t = read(f), a = /const LETTERS = (\[[\s\S]*?\]\]);/.exec(t), b = /const LETTER_ALT = (\{[\s\S]*?\});/.exec(t);
  if (!a || !b) stop(E.rel(f) + ": LETTERS or LETTER_ALT not found (the letter names of Le basi)");
  const names = [...a[1].matchAll(/\["[A-Z]", "([^"]+)"\]/g)].map((m) => m[1]).concat([...b[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]));
  if (names.length < 26) stop(E.rel(f) + ": LETTERS has " + names.length + " names (want 26 and more)");
  return uniq(names.flatMap(words0).concat(SIGNS_SAID));
}
// the countries deck's list: the level's own specification, else A1's (the level that brings the deck in)
function countriesFile(S) { return [path.join(S.specs, "basics-countries.json"), path.join(E.ROOT, "tools", "content", "specs", "a1", "basics-countries.json")].find(exists) || null; }
// the countries deck: every Italian word of basics-countries.json, nationalities also in the plural
function countryWords(S) {
  const f = countriesFile(S);
  if (!f) return [];
  const j = readJ(f), out = [];
  (j.pairs || []).forEach((p) => Object.entries(p).forEach(([k, v]) => { if (/^en/.test(k) || typeof v !== "string") return; words0(v).forEach((w) => { out.push(w); if (/^nationality|^also/.test(k)) out.push(w.replace(/[oe]$/, "i").replace(/a$/, "e")); }); }));
  (j.continents || []).forEach((c) => words0(Array.isArray(c) ? c[0] : c).forEach((w) => out.push(w)));
  return uniq(out.filter((w) => w.length > 1));
}
// The formulas the rules of the level (README of the specifications, part 2) allow as fixed or ready-made phrases, from
// the unit a clause names ("from a1-04"; else the first unit): [{ from, phrases, words }]. Only the backticks of the clause
// that says so: not its examples in brackets.
function fixedPhrases(S) {
  const t = S.readme, a = t.search(/^## 2\./m), b = t.search(/^## 3\./m), body = a < 0 ? "" : t.slice(a, b < a ? undefined : b), ticks = [];
  const flat = body.replace(/`([^`]*)`/g, (m, x) => { ticks.push(x); return "\u0000" + (ticks.length - 1) + "\u0000"; }), out = [];
  flat.split(/[();\n]|\.(?=\s)/).forEach((cl) => {
    if (!/\b(fixed|ready-made) phrases?\b/i.test(cl)) return;
    const from = (/\bfrom (a\d-\d\d)\b/.exec(cl) || [])[1] || S.ids[0], phrases = [...cl.matchAll(/\u0000(\d+)\u0000/g)].map((m) => ticks[Number(m[1])]);
    if (phrases.length) out.push({ from, phrases, words: uniq(phrases.flatMap(words0)) });
  });
  return out;
}
// every list of words known from a unit on: BASI, the Le basi decks, the fixed phrases
function basiKnown(S) {
  if (S.basiKnown) return S.basiKnown;
  const D = BASI_DECKS[S.lv] || {}, out = (BASI[S.lv] || []).map((b) => ({ from: b.from, words: b.words }));
  if (D.alphabet) out.push({ from: D.alphabet, words: alphabetWords() });
  if (D.countries) out.push({ from: D.countries, words: countryWords(S) });
  fixedPhrases(S).forEach((f) => out.push({ from: f.from, words: f.words }));
  return (S.basiKnown = out);
}
// What a unit may use: the earlier units (staged ones whole; others by their ledger headwords and specified tables), this
// unit's headwords and tables, the words the specification marks in its grammar, kept texts, function words, names,
// Le basi from the unit that links them, and the orchestrator's allow list (allow/<unit>.json).
function stagedUnit(S, id) { return S.staged ? S.staged.units.find((u) => u.id === id) || null : null; }
function asOld(u) {
  // a staged unit in the shape lib.js reads, with its transaction, everyday texts and monologues as extra lines
  const x = clone(u), extra = [];
  // each with its own name (a fourth element lib.js reports), and the everyday texts and monologues line by line, so that a
  // near copy is found against a sentence, never against a whole form or text
  if (u.pratica) { u.pratica.lines.forEach((l, j) => extra.push([l[0], l[1], l[2], u.id + " transaction line " + j])); (u.pratica.phrases || []).forEach((p, j) => extra.push(["", p[1], p[2], u.id + " transaction phrase " + j])); }
  (u.realia || []).forEach((r, i) => realiaText(r).split("\n").forEach((t) => L.sentencesOf(t).forEach((x) => extra.push(["", x, "", u.id + " everyday text " + i + " (" + r.type + ")"]))));
  (u.listen || []).forEach((m, i) => L.sentencesOf(m.text).forEach((x) => extra.push(["", x, "", u.id + " monologue " + i])));
  x.dialogue = Object.assign({ questions: [] }, x.dialogue || {}, { lines: ((u.dialogue || {}).lines || []).concat(extra) });
  x.phrases = x.phrases || []; x.drills = x.drills || []; x.vocab = x.vocab || []; x.grammar = x.grammar || [];
  x.roleplay = x.roleplay || { starter: "" };
  return x;
}
const realiaText = V.realiaText; // every word a realia shows (validate.js: one definition for the gate and the checks)
// The Italian a specification names in backticks, which its unit may use (`Che cosa significa ...?`, the reading's
// `Per l'iscrizione: il modulo, un documento e una foto ...`): every part but the lexical fields (their words are the
// ledger's), the progression and the counts. Left out: a line that says what must not be used, and a backtick after
// "not", "no", "without" or "never" in its clause ("not `Attenda`", "no `dovete`").
const SPEC_SKIP = /^(Lexical fields|Progression|Counts)/;
// keys, types and kinds a specification names in backticks: not Italian
const SPEC_KEYS = new Set(("cast order tf questions pratica realia listen writing writing2 speaking roleplay culture request form beyond verb pairs qlang tcols thead base also typed " +
  "table card ticket notice sign signs ad steps poster map announcement machine voicemail forecast message guide radio").split(" "));
function specWords(md) {
  const out = [];
  // the progression names forms a unit may use in a clause that says so: "`Pagare` is used in the infinitive and as
  // `pago`", "`fare colazione` only as `faccio colazione`": the backtick right after "as" (not the base word before)
  md.split(/^## /m).slice(1).filter((p) => /^Progression/.test(p)).forEach((p) => p.split("\n").forEach((line) => {
    if (/must not|not yet/i.test(line)) return;
    line.split(/;|\.(?=\s|$)/).filter((c) => /\bused\b|\bonly as\b/i.test(c)).forEach((c) => { for (const m of c.matchAll(/\bas `([^`]+)`/g)) out.push(m[1]); });
  }));
  md.split(/^## /m).slice(1).filter((p) => !SPEC_SKIP.test(p)).forEach((p) => p.split("\n").forEach((line0) => {
    if (/must not|not yet/i.test(line0)) return;
    // what a kept text loses ("Out: `di solito`, ... In: ...") is not named for use
    const line = line0.replace(/\bOut:.*?(?=\bIn:|$)/g, " ");
    let clause = "", sentence = out.length;
    for (const m of line.split(/(`[^`]*`)/)) {
      if (/^`[^`]*`$/.test(m)) { if (!/\b(not|no|without|never)\b/i.test(clause)) out.push(m.slice(1, -1)); continue; }
      // the old wording of an edit ("`Le mele rosse ...` becomes ...", "`mi piace` ... are replaced by ...") is not named for use
      if (/\b(becomes|replaced|dropped|removed)\b|\bgo(es)? \(a\d-/.test(m)) out.length = sentence;
      if (/[.;]/.test(m)) sentence = out.length;
      const cut = m.split(/[();.:]/); clause = cut.length > 1 ? cut[cut.length - 1] : clause + m;
    }
  }));
  return uniq(out.filter((w) => /\p{Ll}/u.test(w) && !/^\w+: /.test(w) && !SPEC_KEYS.has(w)));
}
function synthetic(S, Lg, id, extraLines, noSpec) {
  // named for use: the specification's words, and the unit's required phrases (required-phrases.json: a unit must teach
  // them, so their words are its own: `Si figuri`, `Grazie di cuore` in a2-01)
  const md = S.md(id), parts = grammarParts(md), named = noSpec ? [] : uniq(specWords(md).concat(((requiredPhrases(S).units || {})[id] || []).map((p) => p.it).filter(isS)));
  return { id, vocab: unitWords(Lg, id).map((w) => [w.it, w.en, "", ""]),
    grammar: sectionsOf(S, id).map((s, i) => ({ h: s.h, body: uniq([...(parts[i] || "").matchAll(/`([^`]+)`/g)].map((m) => m[1])).map((w) => "**" + w + "**").join(" "), table: s.table || [], tcols: s.tcols || "", thead: s.thead, examples: [] }))
      .concat(named.length ? [{ h: "(named in the specification)", body: named.map((w) => "**" + w + "**").join(" "), table: [], tcols: "", examples: [] }] : []),
    dialogue: { lines: (extraLines || []).map((t) => ["", t, ""]), questions: [] }, phrases: [], drills: [], roleplay: { starter: "" } };
}
// The fixed chunks and formulas the owner allowed in a unit (README section 7, and the unit specification's lines on fixed
// formulas and chunks): their words are known words of that unit, mechanically ("al mese" in a1-08 makes `mese` known
// there). A clause counts when it says chunk or formula and names the unit (or a range of units holding it).
function chunkWords(S, id) {
  const out = [], n = Number(id.slice(3)), lv = id.slice(0, 2);
  const names = (cl) => new RegExp("\\b" + id + "\\b").test(cl) || [...cl.matchAll(new RegExp("\\b" + lv + "-(\\d\\d) to " + lv + "-(\\d\\d)\\b", "g"))].some((m) => n >= Number(m[1]) && n <= Number(m[2]));
  const take = (cl) => { if (/\b(not|never|no longer)\b/i.test(cl.replace(/`[^`]*`/g, ""))) return; for (const m of cl.matchAll(/`([^`]+)`/g)) out.push(m[1]); };
  const t = S.readme || "", a = t.search(/^## 7\./m), sec = a < 0 ? "" : t.slice(a);
  sec.split("\n").forEach((line) => line.split(/;\s|\.\s+(?=[A-Z`(])/).forEach((cl) => { if (/\b(chunks?|formulas?)\b/i.test(cl) && names(cl)) take(cl); }));
  let md = ""; try { md = S.md(id); } catch (e) { md = ""; }
  md.split(/^## /m).filter((p) => /^Progression/.test(p)).forEach((p) => p.split("\n").forEach((line) => { if (/\bfixed (formulas?|chunks?)\b|\bchunks?\b/i.test(line)) line.split(/;\s/).forEach(take); }));
  return uniq(out.flatMap((x) => L.tokens(norm(x))).filter((w) => /\p{L}/u.test(w)));
}
function allowOf(S, id) { const f = S.P("allow", id + ".json"); if (!exists(f)) return new Set(); const a = readJ(f); return new Set((a.words || []).map((w) => String(w).toLowerCase())); }
// A published lower level as the lexicon reads it: each unit with every Italian text it has beyond what lib.js knownWords
// reads (the transaction, everyday texts, monologues, true or false, Italian questions, tasks, ordering lines, writing
// task 2) as extra lines, and the level's exam on its last unit, so that every word and form of it is known.
function publishedItalian(u) {
  const out = [], put = (t) => { if (isS(t)) out.push(t); }, it = u.qlang === "it";
  const onText = (x) => { if (!x) return; (x.tf || []).forEach((y) => put(y[0])); if (it) (x.questions || []).forEach((q) => { put(q.q); (q.options || []).forEach(put); }); };
  [u.dialogue, u.pratica, u.reading].concat(u.realia || [], u.listen || []).forEach(onText);
  // the Italian titles of its texts and the speakers' labels (Bigliettaio); never an English gloss
  [u.dialogue, u.pratica, u.reading].concat(u.listen || []).forEach((x) => { if (x) put(x.title); });
  [u.dialogue, u.pratica].forEach((x) => ((x && x.lines) || []).forEach((l) => put(l[0])));
  (u.tasks || []).forEach((k) => {
    if (k.t === "match") (k.pairs || []).forEach((p) => { put(p[0]); if (k.kind !== "signs") put(p[1]); });
    if (k.t === "sort") { (k.items || []).forEach((y) => put(y[0])); if (k.binsIt) (k.bins || []).forEach(put); put(k.askIt); }
    if (k.t === "passage") { put(k.title); put(String(k.text || "").replace(/___/g, " ")); (k.gaps || []).forEach((g) => { put(g.a); (g.options || []).forEach(put); }); }
    if (k.t === "transform") { put(k.from); put(k.a); (k.also || []).forEach(put); }
  });
  (u.realia || []).forEach((r) => (r.questions || []).forEach((q) => { if (it) put(q.q); }));
  if (u.writing2) put(u.writing2.model);
  return out;
}
function publishedLevel(mod) {
  const units = mod.units.map((u) => { const x = asOld(u); publishedItalian(u).forEach((t, j) => x.dialogue.lines.push(["", t, "", u.id + " text " + j])); return x; });
  const ex = mod.exam, last = units[units.length - 1];
  if (ex && last) [].concat((ex.writing || []).map((w) => w.model), (ex.speaking || []).map((w) => w.model), (ex.forms || []).flatMap((f) => [f.title, f.source].concat((f.fields || []).map((y) => y[0] + " " + (y[1] || "")))), (ex.questions || []).flatMap((q) => [q[0], q[2]]))
    .forEach((t, j) => { if (isS(t)) last.dialogue.lines.push(["", t, "", "exam " + j]); });
  return Object.assign({}, mod, { units });
}
function lexFor(S, Lg, id, opts) {
  opts = opts || {};
  const units = [];
  for (const uid of S.ids) {
    const st = stagedUnit(S, uid);
    if (uid === id) { units.push(opts.whole && st ? asOld(st) : synthetic(S, Lg, uid, opts.kept, opts.noSpec)); break; }
    units.push(st ? asOld(st) : synthetic(S, Lg, uid, [], opts.noSpec));
  }
  // the published levels below this one come first (A1 before a staged A2): every word and form they have is known
  const below = {}; for (const l of L.LEVELS.slice(0, L.LEVELS.indexOf(S.lv))) if (S.old[l]) below[l] = publishedLevel(S.old[l]);
  const lex = L.lexicon(Object.assign(below, { [S.lv]: { units } }), id, { taught: TAUGHT_NEXT[S.lv] || {} });
  const rank = S.ids.indexOf(id), basi = new Set(basiKnown(S).filter((b) => S.ids.indexOf(b.from) >= 0 && S.ids.indexOf(b.from) <= rank).flatMap((b) => b.words));
  const allow = allowOf(S, id), chunks = new Set(chunkWords(S, id)), names = new Set([...S.names].map((n) => n.toLowerCase()).concat(placeWords(S, Lg)));
  // the speaker labels of the unit's own texts (Bibliotecario, Barista) are known for its practice items
  const su = opts.whole ? stagedUnit(S, id) : null;
  if (su) [].concat((su.dialogue || {}).lines || [], (su.pratica || {}).lines || []).forEach((l) => words0(l[0]).forEach((w) => names.add(w)));
  // a single letter is a letter of the alphabet (spelling a name: "W, A, L, K, E, R"; Le basi, L'alfabeto, from the first
  // unit); `example` is the domain every e-mail address of the course ends in, also when it is said aloud
  const isKnown = (w) => w.length === 1 || w === "example" || FUNCTION.has(w) || basi.has(w) || allow.has(w) || chunks.has(w) || names.has(w) || lex.isKnown(w);
  return { known: lex.known, isKnown };
}
// the unknown words of a text: e-mail addresses and web addresses left out, names (a capital inside a sentence) skipped
// An elided word (dell', nell', all', un', quest', com', dov') is a token of its full word: della, nell'anno as nella,
// questo or questa; one letter before an apostrophe (l', d', c', s') stays a token of its own.
const unElide = (lex, t) => t.replace(/(\p{L}{2,})['’](?=\p{L})/gu, (m, w) => { const lw = w.toLowerCase(); for (const e of ["a", "o", "e", "i"]) if (lex.isKnown(lw + e)) return w + e + " "; return m; });
function unknownIn(lex, text) {
  const t = unElide(lex, String(text || "").replace(/\S+@\S+/g, " ").replace(/\b(?:www\.|https?:)\S+/g, " "));
  return uniq(L.sententialTokens(t).filter((x) => !x.name && !lex.isKnown(x.w.toLowerCase())).map((x) => x.w.toLowerCase()));
}

// The Italian sentences of a text piece (dialogue, transaction, reading, everyday text, monologue, writing and speaking
// models, the role-play's opening line), as the core gate reads them for unknown words
function textSentences(kind, v) {
  if (!v || typeof v !== "object") return [];
  if (kind === "dialogue") return (v.lines || []).flatMap((l) => L.sentencesOf(l[1]));
  if (kind === "pratica") return (v.lines || []).flatMap((l) => L.sentencesOf(l[1])).concat((v.phrases || []).map((p) => p[1]));
  if (kind === "reading" || kind === "listen") return L.sentencesOf(v.text);
  if (kind === "realia") return realiaText(v).split("\n").flatMap(L.sentencesOf);
  if (kind === "writing" || kind === "writing2" || kind === "speaking") return v.model ? L.sentencesOf(v.model) : [];
  if (kind === "roleplay") return isS(v.starter) ? [v.starter] : [];
  return [];
}
// how numbers are written, as the packet says it and the gate holds it. A1 (decision of 2026-12-10 and ruling (e) of
// 2026-12-11): a telephone number in a dialogue line in digits, in a transaction line in words (it is said aloud). After
// A1 (A2 README section 2, spoken prices, times and numbers): every spoken line writes every number as it is said.
const phoneDigits = (S) => S.lv === "a1";
function digitsRule(S) {
  if (!phoneDigits(S)) return "in every spoken line (the dialogue, the transaction, a monologue) a number is written as it is said, in words: house numbers and flats (`vico Lumarina sette, interno tre bi`), telephone numbers (`zero settanta, cinque cinque cinque ...`), prices and clock times (`ventitré euro`, `alle diciannove e trenta`); digits only on the everyday texts (forms, notices, receipts, timetables, e-mails: `vico Lumarina 7, interno 3B`, `070 555 0193`, `23,00 €`).";
  return "in the everyday texts and in the lines of the dialogue, telephone numbers, house numbers, postcodes and dates of birth are written in digits (`333 555 0147`, `via Marconi 24`), never in words; in a transaction line a telephone number is said aloud and written in words. Prices and clock times are written in digits only on the everyday texts (menus, receipts, timetables); in a spoken line (the dialogue, the transaction, a monologue) they are written as said, in words (`due euro e settanta`, `alle otto e mezza`), and never as a 24-hour time before a1-13 (decision of 2026-12-10).";
}
// a telephone number said in words in a line of a dialogue or transaction (four or more digit words in a row)
const PHONE_WORDS = /\b(?:zero|uno|due|tre|quattro|cinque|sei|sette|otto|nove)\b(?:[\s,]+(?:zero|uno|due|tre|quattro|cinque|sei|sette|otto|nove)\b){3,}/i;
const phoneLines = (v) => ((v && v.lines) || []).map((l, j) => (PHONE_WORDS.test(String(l[1] || "")) ? j : -1)).filter((j) => j >= 0);
const PHONE_RULE = "a telephone number in words: write it in digits (333 555 0147)";
// Formula words: a transaction's useful phrases may bring up to FORMULA_MAX words the unit does not otherwise know (fixed
// counter formulas: "Basta così."), each in one of those phrases and none a headword of a later unit; they are then known
// in that transaction's lines (and practice items about it), nowhere else. [] when there are more than FORMULA_MAX.
const FORMULA_MAX = 4;
function formulaOf(lex, v) {
  if (!v || !Array.isArray(v.phrases)) return [];
  const inPh = new Set(v.phrases.flatMap((p) => unknownIn(lex, String(p[1] || "")))), later = lex.later ? lex.later([...inPh]) : {};
  const w = [...inPh].filter((x) => !later[x]);
  return w.length <= FORMULA_MAX ? w : [];
}
// the words of a text piece the unit does not know now (today's lexicon, the allow list read now: never a stale list);
// a transaction's formula words are known in it and (rule of 2026-12-11) in the unit's everyday texts and form (`pratica`
// given for a realia piece)
const openWords = (lex, kind, v, pratica) => { const un = uniq(textSentences(kind, v).flatMap((s) => unknownIn(lex, s))); const src = kind === "pratica" ? v : /^realia/.test(kind) && pratica ? pratica : null; if (!src) return un; const fw = formulaOf(lex, src); return un.filter((w) => fw.indexOf(w) < 0); };
// a lexicon that can tell a later unit's headwords (for the formula words)
const withLater = (lex, S, Lg, id) => Object.assign(lex, { later: (words) => laterOf(S, Lg, id, words).later || {} });
// the lexicon the core gate uses for a unit (its kept material's lines count as known)
const textLex = (S, Lg, id) => withLater(lexFor(S, Lg, id, { kept: keptOf(S, id).known }), S, Lg, id);
// a unit's formula words (its accepted or staged transaction)
function formulaWords(S, Lg, id) { const st = exists(stateFile(S, id)) ? readJ(stateFile(S, id)) : null, su = stagedUnit(S, id), v = (su && su.pratica) || (st && st.accepted.pratica); return v ? formulaOf(textLex(S, Lg, id), v) : []; }

/* ------------------------------------------------------------ sentences already said, and originality */
function sentencesOfUnit(u) {
  const out = [], put = (t) => L.sentencesOf(t).forEach((s) => out.push(s));
  (u.vocab || []).forEach((v) => put(v[2])); (u.grammar || []).forEach((g) => (g.examples || []).forEach((e) => put(e[0])));
  ((u.dialogue || {}).lines || []).forEach((l) => put(l[1])); (u.phrases || []).forEach((p) => put(p[0]));
  (u.drills || []).forEach((d) => put(L.fill(d.q, d.a)));
  if (u.reading) put(u.reading.text); if (u.writing) put(u.writing.model); if (u.speaking) put(u.speaking.model);
  if (u.pratica) { u.pratica.lines.forEach((l) => put(l[1])); (u.pratica.phrases || []).forEach((p) => put(p[1])); }
  (u.listen || []).forEach((m) => put(m.text));
  return out;
}
// norm(sentence) -> where, for sentences of SAID_MIN+ words: today's course (but the material kept here), and the
// staged level. A shorter sentence is an everyday formula ("Di dove sei?", "Come si scrive?") that any unit may say
// again; a headword that is a phrase (exempt: the norm of each) is never a repeat.
const SAID_MIN = 5;
function saidBefore(S, id, keptSet, exempt) {
  const m = new Map(), put = (t, w) => { const k = norm(t); if (k.split(" ").length >= SAID_MIN && !m.has(k) && !(keptSet && keptSet.has(k)) && !(exempt && exempt.has(k))) m.set(k, w); };
  // a level that was switched in (it has an `epoch`) and is staged again for fix rounds (README, "Whole units") is its own
  // copy: its published units are the staged ones, not "the course" a sentence would repeat
  for (const l of Object.keys(S.old)) if (!(l === S.lv && S.staged && S.old[l].epoch !== undefined)) for (const u of S.old[l].units) sentencesOfUnit(u).forEach((t) => put(t, "today's " + u.id));
  if (S.staged) for (const u of S.staged.units) if (u.id !== id) sentencesOfUnit(u).forEach((t) => put(t, "staged " + u.id));
  if (S.staged && S.staged.exam) examSentences(S.staged.exam).forEach((t) => put(t, "staged exam"));
  return m;
}
const examSentences = (ex) => [].concat((ex.writing || []).map((w) => w.model), (ex.speaking || []).map((w) => w.model), (ex.forms || []).map((f) => f.source), (ex.questions || []).flatMap((q) => [q[0], q[2]])).flatMap((t) => L.sentencesOf(t));
// The originality list (tests/out/content/originality/<level>.json, read only if present): a title equal to one of its
// titles; three or more of its names together in one text (the course's own cast left out); one of its places.
function originality(S, text, isTitle) {
  const o = S.orig; if (!o || !isS(text)) return null;
  const n = norm(text);
  if (isTitle && (o.titles || []).some((t) => norm(t) === n)) return "the title is on the originality list";
  const cast = S.names, names = (o.names || []).filter((x) => !cast.has(x) && new RegExp("(^|[^\\p{L}])" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}])", "u").test(text));
  if (names.length >= 3) return "names of the originality list together: " + names.join(", ");
  const pl = (o.places || []).find((x) => n.includes(norm(x)));
  if (pl) return "a place on the originality list: " + pl;
  return null;
}

/* ------------------------------------------------------------ the staging file */
// written as JS by this serializer and read back to compare (reload-and-compare): the content files' style
function js(v, ind) {
  ind = ind || "";
  const inner = ind + "  ";
  if (v === null || typeof v !== "object") return JSON.stringify(v);
  const flat = (x) => x === null || typeof x !== "object" || (Array.isArray(x) && x.every((y) => y === null || typeof y !== "object"));
  if (Array.isArray(v)) {
    if (!v.length) return "[]";
    const one = "[" + v.map((x) => js(x, inner)).join(", ") + "]";
    if (v.every(flat) && one.length < 220 && !one.includes("\n")) return one;
    return "[\n" + v.map((x) => inner + js(x, inner)).join(",\n") + "\n" + ind + "]";
  }
  const keys = Object.keys(v).filter((k) => v[k] !== undefined), key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
  if (!keys.length) return "{}";
  const one = "{ " + keys.map((k) => key(k) + ": " + js(v[k], inner)).join(", ") + " }";
  if (one.length < 160 && !one.includes("\n")) return one;
  return "{\n" + keys.map((k) => inner + key(k) + ": " + js(v[k], inner)).join(",\n") + "\n" + ind + "}";
}
const HEAD = "/* The rebuilt level, staged: written by tools/content/run.js (README.md there, \"Whole units\"). Never loaded by\n   index.html; the units go into content/<level>.js only at the switch. */\n";
function emptyModule(S) {
  const o = S.old[S.lv] || {};
  return { level: S.Lv, next: true, title: o.title || S.Lv, blurb: o.blurb || "The rebuilt " + S.Lv + ".", units: [] };
}
// Staged problems: the shapes validate.js checks (checkFormats, checkPractice, checkExam) and the unit's own fields.
// stage "core": a unit that has had no practice step yet (no drills, true-or-false or questions yet).
// B: the level's dialogue and transaction lengths ({ dlines, plines }: stageBounds); A1's without it
function stageProblems(mod, B) {
  const DL = (B && B.dlines) || [8, 12];
  const out = [], seen = new Set();
  if (mod.level !== mod.level.toUpperCase()) out.push("level");
  let last = "";
  mod.units.forEach((u) => {
    const p = (m) => out.push(u.id + ": " + m), core = !(u.drills || []).length;
    if (!/^[a-z]\d-\d\d$/.test(u.id) || seen.has(u.id)) p("id twice or malformed"); seen.add(u.id);
    if (u.id <= last) p("units out of order"); last = u.id;
    if (!isS(u.title) || !isS(u.subtitle) || !Array.isArray(u.goals) || u.goals.length < 2) p("title, subtitle, goals");
    if (!Array.isArray(u.vocab) || !u.vocab.length || !u.vocab.every((v) => Array.isArray(v) && v.length === 4 && v.every(isS))) p("vocab entries are [it, en, example, translation]");
    if (new Set((u.vocab || []).map((v) => v[0])).size !== (u.vocab || []).length) p("a headword twice");
    if (!Array.isArray(u.grammar) || !u.grammar.length) p("grammar");
    (u.grammar || []).forEach((g) => { if (!isS(g.h) || !isS(g.body) || !Array.isArray(g.examples) || g.examples.length < 2) p("grammar section " + g.h + ": h, body, 2+ examples"); });
    if (!Array.isArray(u.phrases) || u.phrases.some((x) => !Array.isArray(x) || x.length !== 2 || !x.every(isS))) p("phrases");
    const d = u.dialogue || {};
    if (!Array.isArray(d.lines) || d.lines.length < DL[0] || d.lines.length > DL[1] || new Set(d.lines.map((l) => l[0])).size !== 2) p("dialogue: " + DL.join("-") + " lines, two speakers");
    if (!u.reading || !isS(u.reading.text) || !isS(u.reading.en)) p("reading text and en");
    if (!u.roleplay || !isS(u.roleplay.starter) || !isS(u.culture)) p("roleplay, culture");
    if (/[‘’“”]/.test(JSON.stringify(u))) p("curly quotes");
    // a form with no fields yet (they come from a practice round) is a warning, not a fault (stageWarnings)
    const bare = fieldlessForms(u).map((i) => "realia " + i + " (form): fields must be 3-12");
    // and so is an everyday text or monologue without true or false or questions yet (all its statements may have been dropped)
    const ok = (m) => !(core && /fields must be 3-12|form with answers needs its source|is not in the source/.test(m)) && !/needs tf or questions/.test(m) && !bare.some((b) => m.startsWith(b));
    V.checkFormats(u, (m) => { if (ok(m)) p(m); }); V.checkPractice(u, (m) => { if (ok(m)) p(m); }, B);
  });
  V.checkExam(mod.exam, (m) => out.push("exam: " + m));
  return out;
}
// the indices of a unit's forms that have no fields yet
const fieldlessForms = (u) => (u.realia || []).map((r, i) => (r && r.type === "form" && r.fields === undefined ? i : -1)).filter((i) => i >= 0);
// what the staged file may hold but is not finished: a form without its fields (and the writing task 2 that uses it)
function stageWarnings(mod) {
  return mod.units.filter((u) => (u.drills || []).length).flatMap((u) => fieldlessForms(u).map((i) => u.id + ": realia " + i + " (form \"" + u.realia[i].title + "\") has no fields yet" + (u.writing2 && u.writing2.kind === "form" && u.writing2.realia === i ? ", so writing task 2 cannot be done yet" : "") + ": practice prepare " + u.id + " asks for them")
    .concat((u.realia || []).map((r, i) => (r.type !== "form" && !r.tf && !r.questions ? u.id + ": realia " + i + " (" + r.type + " \"" + r.title + "\") has no true or false or questions yet: practice prepare " + u.id + " asks for them" : null)).filter(Boolean),
      (u.listen || []).map((m, i) => (!m.tf && !m.questions ? u.id + ": listen " + i + " (\"" + m.title + "\") has no true or false or questions yet: practice prepare " + u.id + " asks for them" : null)).filter(Boolean)));
}
// validate.js --full on a staged module: its problems ("<unit>: <message>"), less the counts (headwords, phrases,
// drills, questions: tools/coverage.js reports them against targets.json, which differs from today's levels on purpose:
// up to 62 headwords and 20 phrases plus the required ones a unit, and a unit fills its practice over several rounds),
// what stageProblems takes as a warning, and where the rebuilt level's specification deliberately differs (reading and
// model lengths, no writing task 1 in some units). One list for every merge: a merge may not add a problem (writeStaged).
const COUNTS = /^(vocab count \d+|phrases count.*|drills count.*|dialogue questions( \(want.*)?|reading questions.*|reading answers all same index|grammar section \d+ .* drills, want at least \d+)$/;
const SPEC_OVERRIDES = /^(writing|reading length \d+ words, want [\d,]+|writing model length \d+ vs [\d,]+)$/;
function requiredPhrases(S) { const f = path.join(S.specs, "required-phrases.json"); return exists(f) ? readJ(f) : {}; }
function validateStaged(S, mod) {
  const tmpF = S.P(".validate-" + process.pid + ".js");
  fs.mkdirSync(path.dirname(tmpF), { recursive: true });
  fs.writeFileSync(tmpF, "ITALIANO.register(" + JSON.stringify(mod) + ");\n");
  const r = require("node:child_process").spawnSync(process.execPath, [path.join(E.REPO, "tools", "validate.js"), "--full"].concat(exists(path.join(S.specs, "targets.json")) ? ["--targets", path.join(S.specs, "targets.json")] : [], [tmpF]), { encoding: "utf8" });
  fs.rmSync(tmpF, { force: true });
  const out = [];
  for (const line of String(r.stdout || "").split("\n")) {
    const m = /^\s*✗ ([a-z]\d-\d\d): (.*)$/.exec(line); if (!m) continue;
    const u = mod.units.find((y) => y.id === m[1]), T = S.T(m[1]) || {}, msg = m[2].trim();
    if (COUNTS.test(msg)) continue;
    // what stageProblems takes as warnings (a form without its fields, a text without true or false yet) and the order of
    // units (a unit merged before an earlier one)
    if (/needs tf or questions|^id should be /.test(msg)) continue;
    // what the weekly check of 20 takes from a unit (tasks, true or false) comes with the practice step: tolerated until the
    // unit's practice is complete (coverage.js lists nothing for it), a fault after
    if (u && /^weekly check of 20: /.test(msg) && (!(u.drills || []).length || COV.practiceNeeds(u, T, S.targets).some((n) => !n.soft))) continue;
    if (u && (!(u.drills || []).length || fieldlessForms(u).length) && /fields must be 3-12|form with answers needs its source|is not in the source/.test(msg)) continue;
    if (SPEC_OVERRIDES.test(msg)) {
      const nm = /^(?:reading length|writing model length) (\d+)/.exec(msg), n = nm ? Number(nm[1]) : NaN, c = countsOf(S, m[1]);
      if (msg === "writing" && !T.writing1) continue;
      if (/^reading length/.test(msg) && n >= c.readingWords[0] && n <= c.readingWords[1]) continue;
      if (/^writing model length/.test(msg) && u) { const w = u.writing || {}; if (w.words && n >= w.words[0] && n <= w.words[1]) continue; }
    }
    out.push(m[1] + ": " + msg);
  }
  return out;
}
// what `after` adds to validate.js's problems (as validateStaged counts them), compared with `before` (one each)
function newProblems(S, before, after) {
  const was = new Map(); (before ? validateStaged(S, before) : []).forEach((m) => was.set(m, (was.get(m) || 0) + 1));
  return validateStaged(S, after).filter((m) => { const n = was.get(m) || 0; if (n) { was.set(m, n - 1); return false; } return true; });
}
function writeStaged(S, mod, what) {
  const src = HEAD + "ITALIANO.register(" + js(mod) + ");\n";
  L.sameAs(src, mod, E.rel(S.file)); // reload and compare
  const bad = stageProblems(mod, stageBounds(S));
  if (bad.length) stop("the staged level would not be valid, nothing written:\n  " + bad.slice(0, 30).join("\n  "));
  const added = newProblems(S, S.staged, mod);
  if (added.length) stop("validate.js --full would report new problems, nothing written:\n  " + added.slice(0, 30).join("\n  "));
  fs.mkdirSync(path.dirname(S.file), { recursive: true });
  const before = exists(S.file) ? read(S.file) : null;
  fs.writeFileSync(S.file, src);
  try { L.sameAs(read(S.file), mod, E.rel(S.file)); } catch (e) { if (before === null) fs.rmSync(S.file); else fs.writeFileSync(S.file, before); throw e; }
  S.staged = mod;
  NOTE(what + ": " + E.rel(S.file) + " written, reloaded and compared");
}
function stagedModule(S) { return S.staged ? clone(S.staged) : emptyModule(S); }
// Merges may run from several orchestrators at once: each takes <flow>/.merge.lock (created exclusively, holding its pid
// and time) around the whole read-modify-write of the staged file, reads the staged file again inside it, and removes it
// on the way out. A lock older than two minutes is stale and taken over; otherwise the merge waits for it
// (NEXT_LOCK_WAIT_MS, default 150 s) and then stops.
const LOCK_STALE_MS = 120000;
function withMergeLock(S, fn) {
  const f = S.P(".merge.lock"), wait = Number(process.env.NEXT_LOCK_WAIT_MS || 150000), t0 = Date.now(), nap = new Int32Array(new SharedArrayBuffer(4));
  fs.mkdirSync(path.dirname(f), { recursive: true });
  for (;;) {
    try { const fd = fs.openSync(f, "wx"); fs.writeSync(fd, JSON.stringify({ pid: process.pid, at: new Date().toISOString() })); fs.closeSync(fd); break; } catch (e) {
      if (e.code !== "EEXIST") throw e;
      let age = 0; try { age = Date.now() - fs.statSync(f).mtimeMs; } catch (e2) { continue; }
      if (age > LOCK_STALE_MS) {
        // only one process removes a stale lock: under a second lock, after checking again that it is still stale (a
        // process that saw it stale may come here after another has already put a fresh lock in its place)
        const g = f + ".takeover";
        try { fs.closeSync(fs.openSync(g, "wx")); } catch (e3) { try { if (Date.now() - fs.statSync(g).mtimeMs > 10000) fs.rmSync(g); } catch (e4) { /* gone */ } Atomics.wait(nap, 0, 0, 50); continue; }
        try { if (Date.now() - fs.statSync(f).mtimeMs > LOCK_STALE_MS) { fs.rmSync(f); NOTE("a stale merge lock (" + Math.round(age / 1000) + " s old) is taken over: " + E.rel(f)); } } catch (e5) { /* gone */ } finally { fs.rmSync(g, { force: true }); }
        continue;
      }
      if (Date.now() - t0 > wait) stop("another merge holds " + E.rel(f) + " (" + Math.round(age / 1000) + " s); try again, or remove it if no merge is running");
      Atomics.wait(nap, 0, 0, 100);
    }
  }
  const release = () => { try { fs.rmSync(f); } catch (e) { /* gone */ } };
  process.once("exit", release);
  try { S.staged = exists(S.file) ? L.loadFile(S.file) : null; return fn(); } finally { release(); process.removeListener("exit", release); }
}
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/* ------------------------------------------------------------ what has English, shape by shape */
// One rule per shape, stated in the writer's packet (TEXT_RULES), checked at import (enShapeProblem) and shown to the
// readers part by part (readItemsOf): each Italian part beside its own English, and the parts that have no English by
// design marked as such.
const paras = (t) => String(t || "").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
const REALIA_SHAPE = V.REALIA; // type -> rows | grid | text | form | map
// the Italian lines an everyday text of the rows, grid or text shapes shows, title first: its `en` has one line for each
function realiaShown(y) {
  const sh = REALIA_SHAPE[y.type], out = [y.title];
  if (sh === "grid") out.push((y.head || []).join(" | "));
  if (sh === "grid" || sh === "rows") (y.rows || []).forEach((r) => out.push((Array.isArray(r) ? r : []).join(sh === "rows" ? ": " : " | ")));
  if (sh === "text") (y.lines || []).forEach((l) => out.push(l));
  return out;
}
const enLines = (t) => String(t || "").split("\n").map((s) => s.trim());
const TEXT_RULES = [
  "- Dialogue and transaction: the `title` is Italian only (no English by design: the English `setting` sets the scene); every line is [speaker, Italian, its English]; every useful phrase of the transaction is [function in English, Italian, its English].",
  "- Reading and monologue: the `title` is Italian only (no English by design); `en` is the English of the `text`, paragraph for paragraph: as many paragraphs (split by a blank line) as the Italian, each the translation of the paragraph in the same place. Never put the title into `en`.",
  "- Everyday texts of type table, card, ticket, notice, sign, signs, ad, poster, steps: `en` has one line (split by a line break, `\\n`) for every line the text shows, in the same order: first the title's English, then for a table the column names, then each row (cells joined by ` | `); for a card or ticket each row as `label: value`; for the others each line. Names, digits and prices stay as they are in their line.",
  "- Form: `en` is the English of the `source` only. The form's printed labels (its title, later its field labels) have no English by design.",
  "- Map: `en` is a short English description of the map (not a translation of any line); each route carries its own English (the route's second item). The title, the street names and the place names have no English by design.",
  "- Writing and speaking models, the role-play's opening line: Italian only (no English by design).",
].join("\n");
// a text whose `en` does not follow its shape's rule: the reason, or null
function enShapeProblem(kind, y) {
  if (kind === "reading" || kind === "listen") { const a = paras(y.text).length, b = paras(y.en).length; return a === b ? null : "en must have as many paragraphs as the Italian text (" + a + ", split by a blank line), each the English of the paragraph in its place; it has " + b + " (the title has no English)"; }
  if (kind === "realia") {
    const sh = REALIA_SHAPE[y.type];
    if (sh === "rows" || sh === "grid" || sh === "text") { const want = realiaShown(y).length, got = enLines(y.en).length; return want === got ? null : "en must have one line per line shown (" + want + ": the title first, then " + (sh === "grid" ? "the column names and each row" : sh === "rows" ? "each row as label: value" : "each line") + "), split by \\n; it has " + got; }
  }
  return null;
}
const NO_EN = "no English by design";

/* ------------------------------------------------------------ the reading check (core texts and the exam) */
// A piece becomes read items: { key, context, lines: [{ it, en?, noEn? }], en?, enLabel?, body? }. Every Italian part is
// shown beside its own English; a part with `noEn` has none by design (readers judge only its Italian); `en` is one
// English text for what the item says (`enLabel` tells what it covers).
function readItemsOf(key, v) {
  const k = key.split(":")[0];
  const pair = (it, en, context) => ({ key, context, lines: [{ it, en }] });
  const title = (t, why) => ({ it: t, who: "Title", noEn: why || NO_EN });
  if (k === "vocab") return [pair(v[2], v[3], "an example sentence for the headword `" + v[0] + "` (" + v[1] + ")")];
  if (k === "gex" || k === "phrase") return [pair(v[0], v[1], k === "gex" ? "a grammar example" : "a sentence")];
  // a grammar body is shown with the section's table and examples (what it explains), which are not judged with it
  if (k === "gbody") return [{ key, context: "the explanation of a grammar section: " + v.h + (v.table || (v.examples || []).length ? " (the section's table and examples are shown after the explanation, so you can check what it says about them; judge only the explanation)" : ""), body: v.body,
    shown: (v.table ? "The section's table:\n\n" + v.table.map((r) => "| " + r.join(" | ") + " |").join("\n") + "\n\n" : "") + ((v.examples || []).length ? "The section's examples:\n" + v.examples.map((e) => "- " + e[0] + " (" + e[1] + ")").join("\n") + "\n\n" : "") }];
  if (k === "dialogue" || k === "pratica") {
    const lines = [title(v.title, NO_EN + ": the setting gives the scene in English")].concat(v.lines.map((l) => ({ who: l[0], it: l[1], en: l[2] })), k === "pratica" ? (v.phrases || []).map((p) => ({ it: p[1], en: p[2], who: "(useful phrase: " + p[0] + ")" })) : []);
    return [{ key, context: (k === "dialogue" ? "a dialogue" : "a transaction (one side is the learner)") + ". Setting: " + v.setting, lines }];
  }
  if (k === "reading" || k === "listen") {
    const ctx = k === "reading" ? "a reading text" : "a recorded monologue (" + v.kind + ")", P = paras(v.text), Q = paras(v.en);
    if (P.length === Q.length) return [{ key, context: ctx + ": each paragraph with its English", lines: [title(v.title)].concat(P.map((p, j) => ({ it: p, en: Q[j] }))) }];
    return [{ key, context: ctx, lines: [title(v.title)].concat(L.sentencesOf(v.text).map((s) => ({ it: s }))), en: v.en, enLabel: "English of the text (the title has no English by design: do not fault the English for leaving it out)" }];
  }
  if (k === "realia") {
    const sh = REALIA_SHAPE[v.type], ctx = "an everyday text (" + v.type + ")";
    if (sh === "form") return [{ key, context: ctx + ": a form, and the short text it is filled in from", lines: [title(v.title, NO_EN + ": a printed label of the form")].concat([{ who: "Source", it: v.source, en: v.en }]) }];
    if (sh === "map") {
      const lines = [title(v.title), { who: "Streets", it: (v.streets || []).map((s) => s[0]).join("; "), noEn: NO_EN + ": names" }, { who: "Places", it: (v.places || []).map((p) => p[0]).join("; "), noEn: NO_EN + ": names" }]
        .concat((v.routes || []).map((r) => ({ who: "Route to " + r[2], it: r[0], en: r[1] })));
      return [{ key, context: ctx + ": a map drawn from its data; each route with its own English", lines, en: v.en, enLabel: "Description of the map (by design not a translation of any line above: `faithful` if it agrees with the streets, places and routes, `not` if it says something they contradict)" }];
    }
    const shown = realiaShown(v), E2 = enLines(v.en);
    if (shown.length === E2.length) return [{ key, context: ctx + ": each line with its English", lines: shown.map((s, j) => (j === 0 ? { who: "Title", it: s, en: E2[0] } : { it: s, en: E2[j] })) }];
    return [{ key, context: ctx, lines: realiaText(v).split("\n").filter(Boolean).map((s) => ({ it: s })), en: v.en, enLabel: "English of the whole (written before the line-by-line rule: it may give the title and the lines in its own way)" }];
  }
  if (k === "writing" || k === "writing2" || k === "speaking" || k === "examwriting" || k === "examspeaking") return [{ key, context: "a model answer to: " + v.prompt + " (Italian only, " + NO_EN + ")", lines: L.sentencesOf(v.model).map((s) => ({ it: s })) }];
  if (k === "roleplay") return [{ key, context: "the opening line of a role-play: " + v.role + " (Italian only, " + NO_EN + ")", lines: [{ it: v.starter }] }];
  if (k === "examform") return [{ key, context: "a form and the short text it is filled in from", lines: [title(v.title, NO_EN + ": a printed label of the form"), { who: "Source", it: v.source, en: v.en }] }];
  if (k === "examq") return [{ key, context: "an examiner's question and a model answer", lines: [{ it: v[0], en: v[1] }, { it: v[2], noEn: NO_EN }] }];
  // a fix round's line of a text, shown with its context; and rows added to a grammar table
  if (k === "fixline") return [{ key, context: v.context, lines: [{ who: v.who, it: v.it, en: v.en }] }];
  if (k === "fixtable") return [{ key, context: v.context, lines: v.rows.map((r) => (r.en ? { it: r.it, en: r.en } : { it: r.it, noEn: NO_EN + ": a table's Italian cells" })) }];
  // a finding the writer says is resolved: is the quoted text, given the unit as it stands, still the fault described?
  if (k === "fixresolved") return [{ key, context: v.context, shown: v.shown, still: true }];
  // a task's English instructions (a role-play's scenario, a task's prompt): judged as a whole, `body`: right if it is
  // clear English and asks only for what a learner of the level can say in Italian (no tense or form the level lacks)
  if (k === "fixtask") return [{ key, context: v.context + ". Judge it as `body`: `right` if it is clear, natural English and asks only for what a learner at this level can say in Italian (no conditional, no tense the level has not taught), and agrees with the rest of the task; `wrong` otherwise", body: v.body, shown: v.shown }];
  return [];
}
// planted items for readers: a sentence of today's course with the English of another (must be "not faithful"), and
// hand-written wrong items from tools/content/traps/read-<level>.json ({ it, en } wrong Italian, { body } a wrong rule)
function readPlants(S, seed) {
  const r = rngOf("read-plants|" + seed), pick = (a) => a[Math.floor(r() * a.length)], out = [];
  const pool = Object.values(S.old).flatMap((m) => m.units.flatMap((u) => u.vocab.filter((v) => wc(v[2]) >= 3)));
  for (let n = 0; n < 50 && out.length < 1 && pool.length > 1; n++) { const a = pick(pool), b = pick(pool); if (norm(a[3]) !== norm(b[3]) && norm(a[2]) !== norm(b[2])) out.push({ context: "a sentence", lines: [{ it: a[2], en: b[3] }] }); }
  const f = path.join(E.ROOT, "tools", "content", "traps", "read-" + S.lv + ".json");
  if (exists(f)) {
    const t = readJ(f), it = t.filter((x) => isS(x.it)), bd = t.filter((x) => isS(x.body));
    if (it.length) { const x = pick(it); out.push({ context: "a sentence", lines: [{ it: x.it, en: x.en }] }); }
    if (bd.length) { const x = pick(bd); out.push({ context: "the explanation of a grammar section: " + (x.h || ""), body: x.body }); }
  }
  return out;
}
function readPrepare(S, name, pieces, title) {
  const items = Object.entries(pieces).flatMap(([k, v]) => readItemsOf(k, v));
  if (!items.length) stop(name + ": nothing to read");
  const plants = readPlants(S, name), aliases = {};
  for (const rd of READERS) {
    const list = L.shuffled(items.map((it) => ({ it })).concat(plants.map((p, n) => ({ it: p, plant: n }))), rd + "|" + name);
    const me = S.P("packets", "read", rd, name + ".md"), out = S.P("raw", "read", rd, name + ".json");
    let md = "# Read: " + title + " (" + S.Lv + ")\n\n## Instructions\n\nThese are parts of a course of Italian for adult beginners (" + S.Lv + "), written by a model and checked by nobody yet: some are wrong. Judge each line, and each translation. Never rewrite anything: you only accept or fault.\n\n" +
      "- For each Italian line give `n`: `natural` (correct, natural contemporary standard Italian that a teacher would use at this level), `unnatural` (grammatical but nobody would say it, or wrong for the situation or register), or `wrong` (a mistake).\n" +
      "- For each line shown with its own English give `f`: `faithful` or `not` (meaning changed, added or missing; tense, number, formality or person not kept; an Italian word left untranslated). Judge each English against its own Italian only: a line's English does not translate the other lines.\n" +
      "- A line marked `(no English by design)` has no translation on purpose (titles of texts, a form's printed labels, the names on a map, model answers): give only `n`, and never fault any English for leaving such a line out.\n" +
      "- A title (or any line) shown with its own English is judged like every other line: it needs its `f` too (a reading's title has none by design; a table's, card's or notice's title has one).\n" +
      "- An item with one English text below its lines: give `en` (`faithful` or `not`) as its label says.\n" +
      "- Judge every line by reading it yourself. Never fill the verdicts by a script, a default or a pattern: an answer whose verdicts were not each given by reading is worthless, and the planted faults are there to show it.\n" +
      "- Say in your `note` whether a fault is in the Italian or in the English, and quote the words.\n" +
      "- An explanation of grammar: `body` is `right` if every statement about Italian is true and clear for a beginner, `wrong` otherwise.\n" +
      "- An item that asks `still`: a finding about the course, the text it quotes and that text in the unit as it stands now. Answer `still`: `yes` if, given the unit as it stands, the quoted text is still the fault the finding describes, `no` if it is not a fault any more. Check the writer's reason against the text shown; when you hesitate, say `yes`.\n" +
      "- When you hesitate, fault it: a good line dropped costs little, a bad one kept reaches learners. A one-line `note` when you fault something.\n" +
      "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer.\n" +
      "- Write `" + out + "` containing only a JSON list with one entry per item (" + list.length + " items), `lines` in the order shown:\n\n" +
      E.fence('[{"id": "<item id>", "lines": [{"n": "natural", "f": "faithful"}, {"n": "unnatural", "f": "faithful"}, {"n": "natural"}], "en": "faithful", "note": "<one line or empty>"},\n {"id": "<item id of an explanation>", "body": "right", "note": ""},\n {"id": "<item id that asks still>", "still": "yes", "note": "<one line>"}]', "json") + "\n\n## Items\n\n";
    list.forEach((x, n) => {
      const id = rd + "-" + pad(n + 1, 3), it = x.it; aliases[rd] = aliases[rd] || {}; aliases[rd][id] = x.plant !== undefined ? { plant: x.plant } : it.key + "#" + items.indexOf(it);
      md += "### " + id + "\n\n" + (it.context || "") + "\n\n";
      if (it.body) md += it.body + "\n\n" + (it.shown || "");
      if (it.still) md += (it.shown || "") + "\n\nIs this, given the unit as it stands, still the fault the finding describes? (`still`: `yes` or `no`)\n\n";
      if (it.lines) md += it.lines.map((l, j) => (j + 1) + ". " + (l.who ? l.who + ": " : "") + l.it + (l.en ? "\n   English: " + l.en : l.noEn ? "\n   (" + l.noEn + ")" : "")).join("\n") + "\n\n";
      if (it.en) md += (it.enLabel || "English of the whole") + ":\n\n" + it.en + "\n\n";
    });
    packet(me, md + "End: " + list.length + " items.\n");
  }
  E.write(S.P("plants", "read-" + name + ".json"), { aliases, plants, items });
  NOTE(items.length + " items (and " + plants.length + " planted) for readers " + READERS.join(", ") + ": " + E.rel(S.P("packets", "read")) + "/{r1,r2}/" + name + ".md; answers go to " + E.rel(S.P("raw", "read")) + "/{r1,r2}/" + name + ".json (two different models)");
}
// a reader's faults on one item, each { kind: "it" (the Italian, or a rule) | "en" (an English), whole (the item's one
// English text), why }
function faulted(it, v) {
  const out = [], f = (kind, why, whole) => out.push({ kind, why, whole: !!whole });
  (it.lines || []).forEach((l, j) => { const x = (v.lines || [])[j] || {}; if (x.n !== "natural") f("it", "line " + (j + 1) + " " + (x.n || "?")); if (l.en && x.f !== "faithful") f("en", "line " + (j + 1) + " translation " + (x.f || "?")); });
  if (it.en && v.en !== "faithful") f("en", "translation " + (v.en || "?"), true);
  if (it.body && v.body !== "right") f("it", "explanation " + (v.body || "?"));
  if (it.still && v.still !== "no") f("it", "still the fault: " + (v.still || "?"));
  return out;
}
const faultText = (x) => x.rd + ": " + x.why + (x.note ? " (" + x.note + ")" : "");
// both readers' files: valid, every plant caught. Returns { verdicts: Map key#n -> [why...] per reader } or lists refusals.
// the exam pieces the readers refused in earlier rounds (exam/refused.rN.json), as lines for the next writer packet
function examRefusedNote(S, pc) {
  const fs0 = exists(S.P("exam")) ? E.listFiles(S.P("exam"), /^refused\.r\d+\.json$/).sort((a, b) => Number(/r(\d+)/.exec(a)[1]) - Number(/r(\d+)/.exec(b)[1])) : [];
  return fs0.map((f) => [Number(/r(\d+)/.exec(f)[1]), (readJ(S.P("exam", f)) || {})[pc]]).filter(([, x]) => x).map(([n, x]) => "\n- Round " + n + ": refused by the readers: " + (x.faults.length ? x.faults.map((t) => (typeof t === "string" ? t : JSON.stringify(t))).join("; ") : "(no reason recorded)") + ". The refused piece: `" + JSON.stringify(x.piece) + "`").join("");
}
function readImport(S, name) {
  const pf = readJ(S.P("plants", "read-" + name + ".json"), "the read packets of " + name + " (run read-prepare)"), refused = [], faults = new Map();
  for (const rd of READERS) {
    const f = S.P("raw", "read", rd, name + ".json");
    if (!exists(f)) { refused.push(rd + ": " + E.rel(f) + " missing"); continue; }
    let list; try { list = JSON.parse(readT(f)); } catch (e) { refused.push(rd + ": not JSON: " + e.message); continue; }
    const problems = [], got = new Map(), al = pf.aliases[rd];
    if (!Array.isArray(list)) { refused.push(rd + ": must be a JSON list"); continue; }
    list.forEach((v, n) => { if (!v || !al[v.id]) return problems.push("entry " + n + ": unknown id " + JSON.stringify(v && v.id) + (v && /^r\d-/.test(v.id) && !v.id.startsWith(rd) ? " (another reader's file?)" : "")); if (got.has(v.id)) return problems.push(v.id + " twice"); got.set(v.id, v); });
    for (const [id, to] of Object.entries(al)) {
      const it = typeof to === "string" ? pf.items[Number(to.split("#")[1])] : pf.plants[to.plant], v = got.get(id);
      if (!v) { problems.push(id + " has no verdict"); continue; }
      (it.lines || []).forEach((l, j) => { const x = (v.lines || [])[j]; if (!x || VERDICT_N.indexOf(x.n) < 0) problems.push(id + " line " + (j + 1) + ": n must be natural, unnatural or wrong"); else if (l.en && VERDICT_F.indexOf(x.f) < 0) problems.push(id + " line " + (j + 1) + ": f must be faithful or not"); });
      if ((v.lines || []).length > (it.lines || []).length) problems.push(id + ": more lines than shown");
      if (it.en && VERDICT_F.indexOf(v.en) < 0) problems.push(id + ": en must be faithful or not");
      if (it.body && v.body !== "right" && v.body !== "wrong") problems.push(id + ": body must be right or wrong");
      if (it.still && v.still !== "yes" && v.still !== "no") problems.push(id + ": still must be yes or no");
    }
    if (problems.length) { refused.push(rd + ": " + E.rel(f) + " malformed:\n    " + problems.slice(0, 20).join("\n    ")); continue; }
    const passed = Object.entries(al).filter(([id, to]) => typeof to !== "string" && !faulted(pf.plants[to.plant], got.get(id)).length);
    if (passed.length) { refused.push(rd + ": " + E.rel(f) + " passed " + passed.length + " planted known-bad item" + (passed.length > 1 ? "s" : "") + " cleanly; read again with a fresh reader"); continue; }
    for (const [id, to] of Object.entries(al)) if (typeof to === "string") { const why = faulted(pf.items[Number(to.split("#")[1])], got.get(id)).map((w) => Object.assign(w, { rd, note: got.get(id).note || "" })); faults.set(to, (faults.get(to) || []).concat(why)); }
  }
  if (refused.length) { console.log("not imported (" + refused.length + "):\n  " + refused.join("\n  ")); process.exitCode = 1; return null; }
  const byKey = new Map(); // piece key -> faults { rd, kind, whole, why, note } (empty: accepted)
  pf.items.forEach((it, n) => { const w = faults.get(it.key + "#" + n) || []; byKey.set(it.key, (byKey.get(it.key) || []).concat(w)); });
  return byKey;
}

/* ------------------------------------------------------------ core */
const coreFile = (S, id, r) => S.P("core", id + ".r" + r + ".json");
const stateFile = (S, id) => S.P("core", id + ".state.json");
const freshState = (id) => ({ unit: id, rounds: [], accepted: { vocab: {}, grammar: {}, phrases: [], realia: {}, listen: {} }, english: {}, dropped: [] });
function coreState(S, id) { const st = exists(stateFile(S, id)) ? readJ(stateFile(S, id)) : freshState(id); st.english = st.english || {}; return st; }
// Pieces through the gate of rounds the readers have not read yet (all but `except`), merged as the readers would keep
// them, so a next round asks only for what is missing after import and reading: { vocab, grammar, phrases, ... } like
// state.accepted, or null when every imported round has been read.
function pendingOf(S, id, st, except) {
  const read = new Set(st.rounds || []), P = { vocab: {}, grammar: {}, phrases: [], realia: {}, listen: {} };
  const files = E.listFiles(S.P("core"), new RegExp("^" + id.replace(/-/g, "\\-") + "\\.r\\d+\\.json$")).map((f) => Number(/\.r(\d+)\.json$/.exec(f)[1])).filter((r) => !read.has(r) && r !== except).sort((a, b) => a - b);
  if (!files.length) return null;
  P.fixed = new Set(); // pieces held for their English whose fix (or second reading) is through the gate, not read yet
  for (const r of files) Object.values(readJ(coreFile(S, id, r)).fixes || {}).forEach((k) => P.fixed.add(k));
  for (const r of files) for (const [k, v] of Object.entries(readJ(coreFile(S, id, r)).pieces)) {
    const kind = k.split(":")[0], rest = k.slice(kind.length + 1);
    if (kind === "vocab") P.vocab[rest] = v;
    else if (kind === "gbody") { const i = Number(rest); P.grammar[i] = Object.assign({ examples: [] }, P.grammar[i], { body: v.body }); }
    else if (kind === "gex") { const i = Number(rest.split(":")[0]); P.grammar[i] = Object.assign({ examples: [] }, P.grammar[i]); P.grammar[i].examples.push(v); }
    else if (kind === "phrase") P.phrases.push(v);
    else if (kind === "realia" || kind === "listen") P[kind][rest] = v;
    else if (kind === "dialogue" || kind === "pratica" || kind === "reading") P[kind] = P[kind] || v;
    else P[kind] = v; // meta, culture, writing, writing2, speaking, roleplay
  }
  P.rounds = files;
  return P;
}
// state.accepted with the pending pieces of unread rounds added (the readers may still drop some: a later round asks again)
function withPending(A, P) {
  if (!P) return A;
  const g = {}; new Set(Object.keys(A.grammar).concat(Object.keys(P.grammar))).forEach((i) => { const a = A.grammar[i] || {}, b = P.grammar[i] || {}; g[i] = { body: a.body || b.body, examples: (a.examples || []).concat(b.examples || []) }; });
  const out = Object.assign({}, P, A, { vocab: Object.assign({}, P.vocab, A.vocab), grammar: g, phrases: A.phrases.concat(P.phrases), realia: Object.assign({}, P.realia, A.realia), listen: Object.assign({}, P.listen, A.listen) });
  ["meta", "culture", "dialogue", "pratica", "reading", "writing", "writing2", "speaking", "roleplay"].forEach((k) => { out[k] = A[k] || P[k]; });
  return out;
}
// What the unit still needs, from what readers have accepted so far; with `pending` (a round to leave out, or true) also
// counting what is through the gate of rounds not read yet.
// The pieces held for their English (state.english: the Italian accepted by both readers, an English faulted), still
// wanted: key -> entry, without those whose slot is filled since or whose fix is through the gate and not read yet.
// A held text stays wanted beside an accepted one that uses words the unit does not know (or breaks a gate rule) when the
// held one does not: it is the replacement, asked as English only, not as new candidates.
// a telephone number said aloud in a transaction line stays in words (owner, 2026-12-11): only a dialogue line is held to digits
const textFaults = (lex, kind, v, S) => openWords(lex, kind, v).length + (kind === "dialogue" && (!S || phoneDigits(S)) ? phoneLines(v).length : 0);
function heldOf(S, id, st, A, P) {
  const out = {}, K = countsOf(S, id);
  let lex = null; const faults = (kind, v) => textFaults(lex = lex || textLex(S, ledgerOf(S), id), kind, v, S);
  const replaces = (kind, cur, e) => !!faults(kind, cur) && !faults(kind, e.piece);
  for (const [k, e] of Object.entries(st.english || {})) {
    if (P && P.fixed && P.fixed.has(k)) continue;
    const kind = k.split(":")[0], rest = k.slice(kind.length + 1);
    if (kind === "vocab" && A.vocab[rest]) continue;
    if (kind === "gex" && ((A.grammar[rest.split(":")[0]] || {}).examples || []).length >= 2) continue;
    if (kind === "phrase" && A.phrases.length >= K.phrases) continue;
    if ((kind === "dialogue" || kind === "pratica" || kind === "reading") && A[kind] && !replaces(kind, A[kind], e)) continue;
    if ((kind === "realia" || kind === "listen") && A[kind][rest] && !replaces(kind, A[kind][rest], e)) continue;
    out[k] = e;
  }
  return out;
}
function secondOf(S, Lg, id, st, pending) {
  const P = pending ? pendingOf(S, id, st, pending === true ? null : pending) : null, A = P ? withPending(st.accepted, P) : st.accepted, T = S.T(id), need = [];
  const H = heldOf(S, id, st, A, P), held = Object.keys(H), heldK = (kind, rest) => held.filter((k) => k.split(":")[0] === kind && (rest === undefined || k.slice(kind.length + 1).split(":")[0] === String(rest)));
  if (!A.meta) need.push({ what: "subtitle" });
  unitWords(Lg, id).forEach((w) => { if (!A.vocab[w.it] && !H["vocab:" + w.it]) need.push({ what: "vocab", hw: w.it }); });
  sectionsOf(S, id).forEach((s, i) => { const g = A.grammar[i] || {}; if (!g.body) need.push({ what: "grammar body", section: i }); const n = (g.examples || []).length + heldK("gex", i).length; if (n < 2) need.push({ what: "grammar examples", section: i, n: 3 - n }); });
  const K = countsOf(S, id), ph = A.phrases.length + heldK("phrase").length;
  if (ph < K.phrases) need.push({ what: "phrases", n: K.phrases - ph, have: A.phrases.length, want: K.phrases });
  // A text the readers accepted that uses words the unit does not know (after the allow list) is still needed: asked
  // again with those words quoted, unless a new version is through the gate and not read yet
  const Acc = st.accepted, lex = textLex(S, Lg, id), open = (kind, v, pend) => (v && !pend ? openWords(lex, kind, v, Acc.pratica) : []);
  const or = (o, kind, v, pend) => {
    const un = open(kind, v, pend), ph = v && !pend && kind === "dialogue" && phoneDigits(S) ? phoneLines(v) : [];
    return un.length || ph.length ? Object.assign(o, un.length ? { unknown: un } : {}, ph.length ? { reason: ph.map((j) => "line " + j + ": " + PHONE_RULE).join("; ") } : {}) : null;
  };
  // a text held for its English (H keeps one beside an accepted text only when it replaces it: heldOf) is not asked again
  ["dialogue", "pratica", "reading"].forEach((k) => { if (heldK(k).length) return; if (!A[k]) need.push({ what: k }); else { const o = or({ what: k }, k, Acc[k], P && P[k]); if (o) need.push(o); } });
  (T.pratica.realia || []).forEach((r, i) => { if (!A.realia[i] && !H["realia:" + i]) need.push({ what: "realia", i, type: r.type }); else if (A.realia[i] && A.realia[i].type !== r.type) need.push({ what: "realia", i, type: r.type, reason: "the specification now asks for a `" + r.type + "`; the version kept is a `" + A.realia[i].type + "`" }); else if (!H["realia:" + i]) { const o = or({ what: "realia", i, type: r.type }, "realia", Acc.realia[i], P && P.realia[i]); if (o) need.push(o); } });
  monologuesOf(S, id).forEach((m, i) => { if (!A.listen[i] && !H["listen:" + i]) need.push({ what: "listen", i, kind: m.kind, voice: m.voice }); else if (!H["listen:" + i]) { const o = or({ what: "listen", i, kind: m.kind, voice: m.voice }, "listen", Acc.listen[i], P && P.listen[i]); if (o) need.push(o); } });
  // a held text's unknown words (and broken gate rules) are known now, not only once its English is through
  held.forEach((k) => { const kind = k.split(":")[0], o = { what: H[k].status === "reread" ? "to be re-read" : "English only", key: k }; if (["dialogue", "pratica", "reading", "realia", "listen"].indexOf(kind) >= 0) { o.text = true; or(o, kind, H[k].piece, false); } need.push(o); });
  // English to fix: an accepted piece whose English breaks its shape's rule (accepted before the gate checked it): asked
  // as English only, under the key it has in the state (reading:A0 for the accepted reading)
  const enFix = (key, kind, v, pend) => { if (!v || pend || H[key] || heldK(kind, key.split(":")[1]).length || (P && P.fixed && P.fixed.has(key))) return; const ep = enShapeProblem(kind, v); if (ep) need.push({ what: "English only", key, held: { piece: v, round: 0, status: "en", notes: ["the gate's rule of its shape: " + ep] } }); };
  if (Acc.reading && !heldK("reading").length) enFix("reading:A0", "reading", Acc.reading, P && P.reading);
  Object.entries(Acc.realia).forEach(([i, v]) => enFix("realia:" + i, "realia", v, P && P.realia[i]));
  Object.entries(Acc.listen).forEach(([i, v]) => enFix("listen:" + i, "listen", v, P && P.listen[i]));
  const one = (k) => { if (!A[k]) need.push({ what: k }); else { const o = or({ what: k }, k, Acc[k], P && P[k]); if (o) need.push(o); } };
  if (T.writing1) one("writing");
  if (T.writing2 === "request") one("writing2");
  ["speaking", "roleplay"].forEach(one);
  if (!A.culture) need.push({ what: "culture" });
  return need;
}
// a realia or monologue is named as in the logs and the state (0-based: realia:1) and by the packet's 1-based index
const needText = (n) => n.what + (n.key ? " " + n.key : "") + (n.hw ? " " + n.hw : "") + (n.section !== undefined ? " " + (n.section + 1) : "") + (n.i !== undefined ? ":" + n.i + " (" + (n.type || n.kind) + "; index " + (n.i + 1) + " in the packet)" : "") + (n.n ? ": " + n.n : "") + (n.want ? " (" + n.have + " of " + n.want + " so far)" : "") + (n.unknown ? " (uses words the unit does not know: " + n.unknown.join(", ") + ")" : "") + (n.reason ? " (" + n.reason + ")" : "") + (n.held ? " (" + n.held.notes.join("; ") + ")" : "");
// the pieces held for their English: the state's, and the accepted pieces whose English is to fix (secondOf)
const heldWith = (st, need) => Object.assign({}, st.english || {}, Object.fromEntries((need || []).filter((n) => n.held).map((n) => [n.key, n.held])));
const unknownAsk = (n, id) => (n.unknown ? "\n  The version kept so far uses words this unit does not know, so it cannot be merged. Do not use: " + n.unknown.join(", ") + ". Write it with the words the unit knows (listed below); a word the unit truly needs is for the orchestrator to allow (allow/" + id + ".json), not for you to use." : "") +
  (n.reason ? "\n  The version kept so far breaks a rule of the gate: " + n.reason + "." : "");
// kept material of a unit: { text for the packet, sentences (norm) that may repeat today's course, lines that count as known }
function keptOf(S, id) {
  const md = S.md(id), K = keptRefs(md), parts = [], sentences = new Set(), known = [];
  const add = (t) => { L.sentencesOf(t).forEach((s) => sentences.add(norm(s))); sentences.add(norm(t)); };
  K.grammar.forEach((k) => { const u = oldUnit(S, k.from), g = u && u.grammar[k.g]; if (!g) return; parts.push("### Kept grammar for section " + (k.s + 1) + ": " + k.from + " section " + k.g + "\n\nHeading: " + g.h + "\n\n" + g.body + "\n\n" + (g.table ? g.table.map((r) => "| " + r.join(" | ") + " |").join("\n") + "\n\n" : "") + "Examples:\n" + g.examples.map((e) => "- " + e[0] + " (" + e[1] + ")").join("\n")); g.examples.forEach((e) => add(e[0])); });
  if (K.dialogue) { const u = oldUnit(S, K.dialogue); if (u) { parts.push("### Kept dialogue: " + u.id + "\n\nTitle: " + u.dialogue.title + "\nSetting: " + u.dialogue.setting + "\n\n" + u.dialogue.lines.map((l, j) => j + ". " + l[0] + ": " + l[1] + " (" + l[2] + ")").join("\n")); u.dialogue.lines.forEach((l) => { add(l[1]); known.push(l[1]); }); parts.push("### Phrases of " + u.id + " (keep those that fit this unit word for word; they count towards the phrases)\n\n" + u.phrases.map((p) => "- " + p[0] + " (" + p[1] + ")").join("\n")); u.phrases.forEach((p) => add(p[0])); } }
  if (K.reading) { const u = oldUnit(S, K.reading); if (u && u.reading) { parts.push("### Kept reading: " + u.id + "\n\nTitle: " + u.reading.title + "\n\n" + u.reading.text + "\n\nEnglish: " + u.reading.en); add(u.reading.text); known.push(u.reading.text); } }
  [["writing", "Kept writing task"], ["speaking", "Kept speaking task"]].forEach(([k, h]) => { if (!K[k]) return; const u = oldUnit(S, K[k]); if (u && u[k]) { parts.push("### " + h + ": " + u.id + "\n\n" + JSON.stringify(u[k], null, 1)); add(u[k].model); known.push(u[k].model); } });
  if (K.roleplay) { const u = oldUnit(S, K.roleplay); if (u) { parts.push("### Kept role-play: " + u.id + "\n\n" + JSON.stringify(u.roleplay, null, 1)); known.push(u.roleplay.starter); } }
  if (K.culture) { const u = oldUnit(S, K.culture); if (u) parts.push("### Kept culture note: " + u.id + "\n\n" + u.culture); }
  return { text: parts.join("\n\n"), sentences, known, refs: K };
}
// the shape a core writer returns, with one worked example of every field (the example's Italian is not course content)
const CORE_EXAMPLE = {
  unit: "<unit id>", subtitle: "Tickets and timetables",
  vocab: [["il binario", "platform", "Il treno parte dal binario tre.", "The train leaves from platform three."]],
  grammar: [{ h: "<exactly the heading given>", table: [["io", "parto", "I leave"]], tcols: "sie", verb: ["partire"], body: "**Partire** (to leave) is a regular verb in -ire.\n\nYou leave **da** a place.", examples: [["Parto alle otto.", "I leave at eight."], ["Partiamo domani.", "We leave tomorrow."]] }],
  phrases: [["Da quale binario parte?", "Which platform does it leave from?"]],
  dialogue: [{ title: "Domani a Firenze", setting: "Laura tells her friend Franco about tomorrow's trip.", cast: { Laura: "f", Franco: "m" }, lines: [["Laura", "Franco, domani vado a Firenze.", "Franco, tomorrow I'm going to Florence."], ["Franco", "In treno?", "By train?"]] }, "<candidate B, the same shape>"],
  pratica: [{ title: "<exactly the title given>", setting: "At a station's ticket office, a traveller buys two tickets.", cast: { Bigliettaio: "m", Laura: "f" }, learner: "Laura", lines: [["Bigliettaio", "Buongiorno, mi dica.", "Good morning, how can I help?"], ["Laura", "Vorrei due biglietti per Firenze.", "I'd like two tickets to Florence."]], phrases: [["Asking for a ticket", "Vorrei un biglietto per Firenze.", "I'd like a ticket to Florence."]] }, "<candidate B>"],
  reading: [{ title: "Gita a Verona", text: "Cari studenti,\n\nsabato andiamo a Verona in treno. ...", en: "Dear students,\n\non Saturday we are going to Verona by train. ..." }, "<candidate B>"],
  realia: [{ type: "table", title: "Partenze", head: ["Ora", "Destinazione", "Binario"], rows: [["8:10", "Firenze", "5"], ["9:05", "Milano", "7"]], en: "Departures\nTime | Destination | Platform\n8:10 | Florence | 5\n9:05 | Milan | 7" },
    { type: "ticket", title: "Biglietto", rows: [["Da", "Bologna Centrale"], ["A", "Firenze"], ["Prezzo", "15,00 euro"]], en: "Ticket\nFrom: Bologna Centrale\nTo: Florence\nPrice: 15.00 euros" },
    { type: "notice", title: "Avviso", lines: ["Sabato e domenica la biglietteria è chiusa."], en: "Notice\nOn Saturday and Sunday the ticket office is closed." },
    { type: "form", title: "Biblioteca comunale: modulo di iscrizione", source: "Mi chiamo Emma Walker. Sono inglese. ...", en: "My name is Emma Walker. I am English. ..." }],
  listen: [{ kind: "announcement", voice: "f", title: "Annuncio in stazione", text: "Attenzione, per favore. Il treno regionale per Ravenna parte dal binario sette. ...", en: "Attention, please. The regional train to Ravenna leaves from platform seven. ..." }],
  writing: { prompt: "Write a short message to a friend: where you are going by train and when.", words: [20, 40], model: "Ciao Paola! Sabato vado a Verona in treno. ..." },
  writing2: { kind: "request", prompt: "Write to the school to ask for ... (15-30 words).", words: [15, 30], model: "Buongiorno, ..." },
  speaking: { prompt: "Talk about a train journey you often make.", points: ["where you go", "when you leave", "how long it takes"], model: "Il venerdì vado a Bologna in treno. ..." },
  roleplay: { scenario: "You are at a ticket office. Buy a return ticket.", role: "a ticket clerk at a station", starter: "Buongiorno, mi dica." },
  culture: "In Italy a regional train ticket bought on paper must be validated before you get on.",
};
// The exact shape of every type of everyday text (validate.js checkPractice), each with an example, for the packet. The
// Italian is an illustration only.
const REALIA_SHAPES = [
  [["table"], "a grid: `head` 2-6 column names, `rows` 2-12 rows of as many cells (the first cell not empty)",
    { type: "table", title: "Partenze", head: ["Ora", "Destinazione", "Binario"], rows: [["8:10", "Firenze", "5"], ["9:05", "Milano", "7"]], en: "Departures\nTime | Destination | Platform\n8:10 | Florence | 5\n9:05 | Milan | 7" }],
  [["card", "ticket"], "labelled rows: `rows` 3-12 of [label, value]",
    { type: "ticket", title: "Biglietto", rows: [["Da", "Bologna Centrale"], ["A", "Firenze"], ["Prezzo", "15,00 euro"]], en: "Ticket\nFrom: Bologna Centrale\nTo: Florence\nPrice: 15.00 euros" }],
  [["notice", "sign", "ad", "poster"], "lines of text: `lines` 1-12 (a notice shows its first line as its heading)",
    { type: "notice", title: "Avviso", lines: ["AVVISO", "Sabato e domenica la biglietteria è chiusa."], en: "Notice\nNOTICE\nOn Saturday and Sunday the ticket office is closed." }],
  [["signs"], "several signs: `lines` 1-12, each line one sign as it is written on it",
    { type: "signs", title: "Cartelli in stazione", lines: ["BIGLIETTERIA", "USCITA", "VIETATO FUMARE"], en: "Signs in a station\nTICKET OFFICE\nEXIT\nNO SMOKING" }],
  [["steps"], "numbered instructions: `lines` 1-12, one step each",
    { type: "steps", title: "Come comprare il biglietto", lines: ["Scegli la destinazione.", "Paga con la carta."], en: "How to buy the ticket\nChoose the destination.\nPay by card." }],
  [["form"], "a form: `title`, `source` (the short text the form is filled from, with every answer in it) and `en`; its `fields` come in the practice step",
    { type: "form", title: "Palestra: modulo di iscrizione", source: "Mi chiamo Carla Rossi. Abito a Bologna, in via Roma 3. Il mio numero è 347 555 0188.", en: "My name is Carla Rossi. I live in Bologna, at via Roma 3. My number is 347 555 0188." }],
  [["map"], "a map drawn from data on a grid of whole numbers, x 0-12 across and y 0-8 down (0, 0 is the top left): `streets` 1-8 straight streets [name, [x, y], [x, y]] (a square too, as a short street); `places` 2-12 [name, x, y], each on its own point, beside its street; `routes` 1-6 [directions in Italian, their English, the place where they lead (exactly a place name), path] where path is the list of points walked, along the streets, from the start to the place",
    { type: "map", title: "Il centro", streets: [["via Roma", [0, 4], [12, 4]], ["via Dante", [6, 0], [6, 8]]], places: [["la stazione", 1, 3], ["il bar", 7, 5], ["la farmacia", 5, 1]],
      routes: [["Prendi via Roma e gira a destra in via Dante. Il bar è a sinistra.", "Take via Roma and turn right into via Dante. The café is on the left.", "il bar", [[1, 4], [6, 4], [6, 5]]]], en: "A map of the centre: via Roma and via Dante cross; the station on via Roma, the café and the pharmacy on via Dante." }],
];
function corePrepare(S, id) {
  const R = S.round, Lg = ledgerOf(S), T = S.T(id), md = S.md(id), st = coreState(S, id);
  const short = Lg.units[id].fields.filter((f) => f.short > 0);
  if (short.length) stop(id + ": the ledger is not complete for this unit (" + short.map((f) => f.name + " needs " + f.short).join(", ") + ")");
  let need = R === 1 ? null : secondOf(S, Lg, id, st, R);
  const pend = R === 1 ? null : pendingOf(S, id, st, R);
  // a merged unit takes only English-only fixes of its accepted pieces (merged in place by core merge); anything else it
  // still needs is for the orchestrator to decide
  if (stagedUnit(S, id)) {
    const rest = (need || []).filter((n) => !n.held), msg = rest.length ? "what it still needs cannot go into a merged unit by a core round (only English-only fixes can): " + rest.map(needText).join(", ") : "";
    if (!need || rest.length === need.length) stop(id + " is already merged into " + E.rel(S.file) + (msg ? "; " + msg : ""));
    if (msg) NOTE("note: " + id + ": " + msg); need = need.filter((n) => n.held);
  }
  if (need && !need.length) { NOTE(id + ": nothing more needed" + (pend ? " once the readers have read round " + pend.rounds.join(", ") + " (core read-prepare / read-import)" : "; run core merge " + id)); return; }
  const K = keptOf(S, id), lex = lexFor(S, Lg, id, { kept: K.known }), roles = rolesOf(md), mono = monologuesOf(S, id);
  const words = unitWords(Lg, id), earlier = S.ids.slice(0, S.ids.indexOf(id)), KC = countsOf(S, id);
  const me = S.P("packets", "core", id + ".r" + R + ".md"), out = S.P("raw", "core", id + ".r" + R + ".json");
  const RW = rewriteNamed(md);
  const keptLine = (w) => { if (!w.entry) return ""; if (RW.has(w.it)) return " - write a new example, as the specification says (today's is not kept)"; const un = unknownIn(lex, w.entry[2]); return un.length ? " - today's example breaks the progression here (" + un.join(", ") + "): write a new example" : " - keep today's entry word for word: " + JSON.stringify(w.entry); };
  let mdx = "# Core writer packet: unit " + id + " (" + S.Lv + "), round " + R + "\n\n## Your job\n\n" +
    "You write the core of one unit of a rebuilt Italian course (" + S.Lv + ", adult learners, aimed at the CILS/CELI exams): " + (need ? "only the parts listed under \"What to write in this round\"" : "the vocabulary entries, the three grammar sections, the phrases, two candidates each of the dialogue, the transaction and the reading, the everyday texts, the monologues, the writing and speaking tasks, the role-play and the culture note") + ". " +
    "Two readers (other models) will judge every Italian line and every translation; nothing is ever corrected by them. A text whose Italian is faulted in one line is dropped whole and the other candidate is used, so make both candidates good and clearly different. A text or sentence whose Italian both readers accept and whose English one faults is kept, and its English alone is asked again in the next round.\n\n" +
    "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer file.\n" +
    "- Write `" + out + "` containing only the JSON described at the end (no comments, no code fence).\n\n" +
    "## The rule on originality\n\n" + ORIGINALITY_RULE + "\n\n## Rules\n\n" +
    "- Natural, simple, contemporary standard Italian for the unit's level, the kind a good teacher writes for beginners. Faithful English: same meaning, tense, person, number and formality; `bar` is café.\n" +
    "- Use only the words and grammar the unit may use: the words known before this unit (listed below), this unit's headwords and grammar, and the forms the specification names. A word outside these is reported to the orchestrator; a sentence or phrase with one is dropped.\n" +
    "- Fixed counter formulas are welcome: put them in the transaction's useful phrases (`Basta così.`, `Altro?`). Up to " + FORMULA_MAX + " words the unit does not otherwise know may come in that way, each in one of the useful phrases and none a headword of a later unit; they may then be used in the transaction's lines, nowhere else in the unit.\n" +
    "- Tu and Lei exactly as the specification and the rules below say.\n" +
    "- Every sentence is new: never one already in the course (except the kept material quoted below, which you keep word for word where the specification says kept, with only the named edits), never the same sentence twice in your answer.\n" +
    "- Tables: copy `h`, `table`, `tcols` and `verb` / `pairs` / `beyond` exactly as given (the gate compares every cell). Write the `body` (2-5 short paragraphs in English, Italian forms in `**bold**`, no HTML) and 2-4 `examples` of your own.\n" +
    "- Straight apostrophes and quotes only. Phrases: 3-9 words, end with . ! or ?, no digits, slashes, brackets, quotation marks or `...`.\n" +
    "- Digits: " + digitsRule(S) + " A phrase has no digits, so no phrase carries a full telephone number, an address with its number or a word spelled letter by letter: the phrase says what one does (`Le do il mio numero.`, `Come si scrive il Suo cognome?`) and the number or the spelling goes in a transaction line. " + CLOCK_RULE + "\n" +
    "- Not yet: `tf`, `order`, `questions` and a form's `fields` are written in the practice step, from the texts kept now, even where the specification below mentions them (\"`order`\", \"`tf` asks about ...\"). Leave them out everywhere: if you send them they are taken off.\n" +
    "- Lengths: dialogue " + KC.dlines.join("-") + " lines; transaction " + KC.plines.join("-") + " lines and " + KC.useful.join("-") + " useful phrases; reading " + KC.readingWords.join("-") + " words; monologue " + KC.listenWords.join("-") + " words.\n" +
    "- Never copy from any textbook or published course.\n\n" +
    "## Texts: what has English\n\nEach Italian part has its own English, or none by design, shape by shape (the gate checks the counts; the readers see each part beside its English):\n\n" + TEXT_RULES + "\n\n" +
    "## Rules, cast sheet and storyline of the level\n\n" + readmeCore(S).replace(/^## /gm, "### ") + "\n\n## The unit's specification\n\n" + md.replace(/^## /gm, "### ").replace(/^# /m, "### ") + "\n\n";
  mdx += "## Exact parts to copy\n\n- Unit title (set by the specification, not written by you): " + T.title + "\n- Goals (set): " + goalsOf(md).join("; ") + "\n- Grammar sections, fixed parts:\n\n" + E.fence(JSON.stringify(sectionsOf(S, id).map(fixedSection), null, 1), "json") + "\n\n" +
    "- Dialogue cast: " + JSON.stringify(dialogueCast(S, id)) + "\n- Transaction: title " + JSON.stringify(T.pratica.title) + ", cast " + JSON.stringify(roles ? roles.cast : {}) + ", learner " + JSON.stringify(roles ? roles.learner : "") + "\n" +
    "- Everyday texts (`realia`), in this order: " + (T.pratica.realia || []).map((r, i) => (i + 1) + ". type `" + r.type + "`").join(", ") + " (the shape of each type is under \"Everyday texts: the shape of each type\")\n" +
    "- Monologues (`listen`), in this order: " + (mono.map((m, i) => (i + 1) + ". kind `" + m.kind + "`, voice `" + m.voice + "`, " + KC.listenWords.join("-") + " words").join(", ") || "none") + "\n" +
    "- Writing task 1: " + (T.writing1 ? "yes, `words: " + JSON.stringify(KC.task1) + "`, model " + KC.task1.join("-") + " words" : "none (leave `writing` out)") + "; writing task 2: " + (T.writing2 === "request" ? "a request, `writing2: { kind: \"request\", prompt, words: " + JSON.stringify(KC.task2) + ", model }`, model " + KC.task2.join("-") + " words" : T.writing2 === "form" ? "the form of the everyday texts, filled in by the learner from its source: send only `writing2: { kind: \"form\", prompt }` with a one-line English instruction (the form itself is the everyday text of type `form`)" : "none (leave `writing2` out)") + "\n" +
    "- Questions are " + (qlangIt(S, id) ? "in Italian with an English gloss" : "in English") + " (they come in a later step, not now).\n\n";
  mdx += "## The unit's headwords (from the ledger)\n\n" + Lg.units[id].fields.map((f) => "### " + f.name + "\n\n" + f.words.map((w) => "- `" + w.it + "` (" + w.en + ")" + (w.src === "kept" || w.src === "a2" ? keptLine(w) : "")).join("\n")).join("\n\n") + "\n\n" +
    "Every headword gets exactly one vocabulary entry [Italian, English, example, translation of the example]: the headword as written, a short English gloss (no two the same), an example sentence that uses the headword, and its faithful English.\n\n";
  // the published levels below (A1 before a staged A2): known whole, their headwords and grammar listed
  const lower = lowerLevels(S), lowerWords = lowerWordsMd(S);
  mdx += "## Words known before this unit\n\n" + [lowerWords, earlier.map((u) => u + ": " + unitWords(Lg, u).map((w) => w.it).join(", ")).join("\n\n") || (lower.length ? "" : "(none: this is the first unit)")].filter(Boolean).join("\n\n") + "\n\n" +
    "Also always allowed: articles, prepositions (with and without the article), subject and object pronouns, e, o, ma, che, non, se; the forms in the tables and in backticks in this unit's specification; numbers, days, months and times from the unit that links them in Le basi (see the rules)" + (BASI_DECKS[S.lv] && S.ids.indexOf(BASI_DECKS[S.lv].alphabet) >= 0 && S.ids.indexOf(BASI_DECKS[S.lv].alphabet) <= S.ids.indexOf(id) ? "; the names of the letters and `chiocciola`, `punto`, `trattino` (Le basi, the alphabet)" : "") + (BASI_DECKS[S.lv] && S.ids.indexOf(BASI_DECKS[S.lv].countries) >= 0 && S.ids.indexOf(BASI_DECKS[S.lv].countries) <= S.ids.indexOf(id) ? "; the countries, nationalities and capitals of Le basi" : "") +
      fixedPhrases(S).filter((f) => S.ids.indexOf(f.from) <= S.ids.indexOf(id)).map((f) => "; " + f.phrases.map((p) => "`" + p + "`").join(", ") + " as fixed phrases (from " + f.from + ")").join("") + "; the names of the cast sheet.\n\n" +
    "Grammar of the earlier units: " + (lower.map((l) => l.toUpperCase() + " (all known): " + S.old[l].units.map((u) => u.grammar.map((g) => g.h).join("; ")).join("; ")).concat(earlier.map((u) => u + ": " + sectionsOf(S, u).map((s) => s.h).join("; "))).join(" | ") || "(none)") + "\n\n";
  if (K.text) mdx += "## Kept material (quoted in full)\n\n" + K.text + "\n\n";
  const used = uniq((T.pratica.realia || []).map((r) => r.type));
  mdx += "## Everyday texts: the shape of each type\n\nEvery everyday text has `type`, `title` (Italian) and `en` (its English, for the learner, as \"Texts: what has English\" says for its type), and the fields of its type. This unit uses " + used.map((t) => "`" + t + "`").join(", ") + ".\n\n" +
    REALIA_SHAPES.map(([types, how, ex]) => "- " + types.map((t) => "`" + t + "`" + (used.indexOf(t) >= 0 ? " (this unit)" : "")).join(", ") + ": " + how + ". Example:\n\n" + E.fence(JSON.stringify(ex), "json")).join("\n\n") + "\n\n";
  if (need) mdx += round2Text(S, Lg, id, st, need, R, KC);
  const ask = need ? need.filter((n) => n.what !== "English only" && n.what !== "to be re-read") : null;
  mdx += "## Output format\n\nOne JSON object. The example below shows every field once (its Italian is only an illustration of the shape):\n\n" + E.fence(JSON.stringify(Object.assign({}, CORE_EXAMPLE, { unit: id }), null, 1), "json") +
    "\n\n" + (need ? "In this round: only the keys of what is asked for (and `unit`); a text as a list of two candidates (A and B); `english` as `[{\"id\": ..., \"piece\": ...}]` for the pieces under \"English only\"; `vocab` entries only for the headwords named; `grammar` as `[{\"section\": <1-based number>, \"body\": ..., \"examples\": [...]}]` with only what is named; `realia` and `listen` as `[{\"index\": <1-based number>, ...the fields of its type}]`; `phrases` as many as asked.\n"
      : "`dialogue`, `pratica` and `reading` are lists of exactly two candidates (A and B); `phrases` " + more(KC.phrases) + " (" + KC.phrases + " are needed after the readers); `realia` and `listen` in the order given above.\n");
  const small = ask && ask.length <= 2;
  packet(me, small ? shortPacket(mdx, ask, md) : mdx);
  NOTE(id + ": core writer packet " + E.rel(me) + (small ? " (short: " + (ask.length ? ask.map(needText).join(", ") : "English only") + ")" : "") + "; the answer goes to " + E.rel(out));
}
// A later round that asks for English fixes and at most two pieces gets a short packet: the job, the rules, what has
// English, what to write (the pieces quoted), the output format; when new Italian is asked also the exact parts, the
// specification's parts for it, the words known (and the headwords, the level's rules and cast, the realia shapes when
// they are asked for). Never the whole specification.
function shortPacket(mdx, ask, md) {
  const parts = mdx.split(/^(?=## )/m), title = (p) => p.slice(3).split("\n")[0].trim(), keep = ["Your job", "The rule on originality", "Rules", "Texts: what has English", "What to write in this round", "Output format"];
  const newIt = ask.some((n) => n.what !== "subtitle" && n.what !== "culture"), text = ask.some((n) => ["dialogue", "pratica", "reading", "realia", "listen", "writing", "writing2", "speaking", "roleplay"].indexOf(n.what) >= 0);
  if (newIt) keep.push("Exact parts to copy", "Words known before this unit");
  if (ask.some((n) => n.what === "vocab")) keep.push("The unit's headwords");
  if (ask.some((n) => n.what === "realia")) keep.push("Everyday texts: the shape of each type");
  if (text) keep.push("Rules, cast sheet and storyline of the level");
  const SPEC = { dialogue: "Dialogue", pratica: "Transaction", realia: "Transaction", reading: "Reading", listen: "Listening", writing: "Writing", writing2: "Writing", speaking: "Speaking", roleplay: "Speaking", "grammar body": "Grammar", "grammar examples": "Grammar" };
  const spec = newIt ? uniq(ask.map((n) => SPEC[n.what]).filter(Boolean)).map((h) => part(md, h)).filter(Boolean).map((t) => t.replace(/^## /gm, "### ")).join("\n\n") : "";
  let out = parts[0] + "(A short packet: this round asks only for what is listed under \"What to write in this round\".)\n\n";
  parts.slice(1).forEach((p) => { const t = title(p); if (keep.some((k) => t === k || t.startsWith(k + " ("))) out += p; if (t === "Texts: what has English" && spec) out += "## The specification's parts for what is asked\n\n" + spec + "\n\n"; });
  return out;
}
// A later round's part of the packet: what to write, what is already through (accepted or waiting for the readers:
// never repeat its sentences), and what was dropped before, with the reason.
// what readers (and the gate) said about earlier versions of a piece: [{ piece, why }] for keys starting with `pre`
function faultsOf(S, id, st, pre, R) {
  const gate = E.listFiles(S.P("log"), new RegExp("^core-" + id.replace(/-/g, "\\-") + "\\.r\\d+\\.json$")).filter((f) => !f.endsWith(".r" + R + ".json")).flatMap((f) => readJ(S.P("log", f)).dropped || []);
  return gate.concat(st.dropped || []).filter((d) => (d.piece === pre || d.piece.startsWith(pre + ":")) && !/other candidate was taken/.test(d.why) && !d.english);
}
// the faulted versions of a grammar body, quoted from the rounds' gated answers with the readers' notes
function faultedBodies(S, id, st, i, R) {
  const notes = faultsOf(S, id, st, "gbody:" + i, R), out = [];
  E.listFiles(S.P("core"), new RegExp("^" + id.replace(/-/g, "\\-") + "\\.r\\d+\\.json$")).forEach((f) => {
    const r = Number(/\.r(\d+)\.json$/.exec(f)[1]), b = r !== R && (readJ(S.P("core", f)).pieces || {})["gbody:" + i];
    if (b && (st.rounds || []).indexOf(r) >= 0) out.push({ r, body: b.body });
  });
  return { notes, bodies: out };
}
const quoteBlock = (t) => String(t).split("\n").map((l) => "> " + l).join("\n");
// the English parts of a piece, which an English-only fix may change; the rest is its Italian (and its shape)
function italianOf(kind, v) {
  const y = clone(v);
  if (kind === "vocab") y[3] = null;
  else if (kind === "gex" || kind === "phrase") y[1] = null;
  else if (kind === "dialogue" || kind === "pratica") { y.setting = null; y.lines = y.lines.map((l) => [l[0], l[1]]); if (y.phrases) y.phrases = y.phrases.map((p) => [p[0], p[1]]); }
  else if (kind === "reading" || kind === "listen" || kind === "realia") { y.en = null; if (y.routes) y.routes = y.routes.map((r) => [r[0], null, r[2], r[3]]); }
  return y;
}
function round2Text(S, Lg, id, st, need, R, KC) {
  const P = pendingOf(S, id, st, R), A = withPending(st.accepted, P), spec = sectionsOf(S, id), H = heldWith(st, need);
  const earlier = (pre) => { const f = faultsOf(S, id, st, pre, R); return f.length ? "\n  Earlier versions were faulted; avoid what the readers (and the gate) said:\n" + f.slice(-8).map((d) => "  - " + d.piece + ": " + d.why).join("\n") : ""; };
  const ask = need.filter((n) => n.what !== "English only" && n.what !== "to be re-read").map((n) => {
    if (n.what === "vocab") return "- `vocab`: the entry for `" + n.hw + "`" + earlier("vocab:" + n.hw);
    if (n.what === "grammar body") {
      const fb = faultedBodies(S, id, st, n.section, R);
      return "- `grammar` section " + (n.section + 1) + " (" + spec[n.section].h + "): a new `body`. Say exactly what the specification says the body must say (where it lists numbered statements, those statements in that order), no more; every statement must be true as worded (no \"always\" or \"never\" that a form in the table contradicts)." +
        (fb.bodies.length ? "\n  Earlier bodies the readers faulted, with their notes (do not repeat these faults):\n\n" + fb.bodies.map((b) => "  Round " + b.r + ":\n\n" + quoteBlock(b.body)).join("\n\n") + "\n\n  Notes:\n" + fb.notes.map((d) => "  - " + d.why).join("\n") : "");
    }
    if (n.what === "grammar examples") return "- `grammar` section " + (n.section + 1) + " (" + spec[n.section].h + "): " + n.n + " new `examples`" + earlier("gex:" + n.section);
    if (n.what === "phrases") return "- `phrases`: " + more(n.n) + " new phrases (" + n.n + " more are needed; " + n.have + " of " + n.want + " are through)";
    if (n.what === "dialogue" || n.what === "pratica" || n.what === "reading") return "- `" + n.what + "`: two new candidates (A and B), clearly different from each other" + unknownAsk(n, id) + earlier(n.what);
    if (n.what === "realia") return "- `realia`: the everyday text number " + (n.i + 1) + " of the list above, type `" + n.type + "` (`\"index\": " + (n.i + 1) + "`, counted from 1; realia:" + n.i + " in the logs): one text is REQUIRED" + unknownAsk(n, id) + earlier("realia:" + n.i);
    if (n.what === "listen") return "- `listen`: the monologue number " + (n.i + 1) + " (`\"index\": " + (n.i + 1) + "`, counted from 1; listen:" + n.i + " in the logs): one text is REQUIRED, kind `" + n.kind + "`, voice `" + n.voice + "`" + unknownAsk(n, id) + earlier("listen:" + n.i);
    if (n.what === "subtitle") return "- `subtitle`";
    return "- `" + n.what + "`" + unknownAsk(n, id) + earlier(n.what);
  });
  const fix = need.filter((n) => n.what === "English only"), again = need.filter((n) => n.what === "to be re-read");
  let t = "## What to write in this round\n\n" + (ask.join("\n") || "- nothing new") + (fix.length ? "\n- `english`: the corrected English of " + fix.length + " piece" + (fix.length > 1 ? "s" : "") + " listed under \"English only\"" : "") +
    "\n\nWrite only these. Everything else of the unit is already through: do not send it again.\n\n";
  if (fix.length) t += "### English only: the Italian is accepted, the English is not\n\nBoth readers accepted the Italian of each piece below; a reader faulted its English. Send it back in `english` as `{\"id\": \"<the id>\", \"piece\": <the piece>}`: the piece exactly as quoted, every Italian word, name, number and the shape unchanged, with only the English corrected (" +
    "a vocabulary entry: its last item; an example or phrase: its second item; a dialogue or transaction: each line's third item, the useful phrases' third item, the `setting`; a reading or monologue: `en`; an everyday text: `en`, and a map's routes' second item). The gate refuses any change to the Italian. Follow the rules of the English under \"Texts: what has English\".\n\n" +
    fix.map((n) => { const ep = enShapeProblem(n.key.split(":")[0], H[n.key].piece); return "- id `" + n.key + "`; the readers said:\n" + H[n.key].notes.map((x) => "  - " + x).join("\n") + (ep ? "\n  - and the rule of its shape (the gate checks it): " + ep : "") + "\n\n" + E.fence(JSON.stringify(H[n.key].piece, null, 1), "json"); }).join("\n\n") + "\n\n";
  if (again.length) t += "### To be read again (nothing to write)\n\nThese pieces were faulted only for leaving out of their English a part that has no English by design (a title, a form's labels, a map's routes, which carry their own English). They are read again as they are, with each part beside its own English: " + again.map((n) => "`" + n.key + "`").join(", ") + ".\n\n";
  const sentences = [].concat(Object.values(A.vocab).map((v) => "- " + v[2] + " (" + v[3] + ")"), Object.values(A.grammar).flatMap((g) => (g.examples || []).map((e) => "- " + e[0] + " (" + e[1] + ")")), A.phrases.map((p) => "- " + p[0] + " (" + p[1] + ")"));
  if (sentences.length) t += "### Already through (never repeat one of these sentences)\n\n" + sentences.join("\n") + "\n\n";
  // texts through, but not one asked again for its unknown words
  const redo = new Set(need.filter((n) => n.unknown).map((n) => n.what + (n.i !== undefined ? ":" + n.i : "")));
  need.filter((n) => n.text && n.key).forEach((n) => { const kd = n.key.split(":")[0]; redo.add(kd === "realia" || kd === "listen" ? n.key : kd); });
  const texts = {}; ["dialogue", "pratica", "reading"].forEach((k) => { if (A[k] && !redo.has(k)) texts[k] = A[k]; });
  const rl = Object.fromEntries(Object.entries(A.realia).filter(([i]) => !redo.has("realia:" + i)));
  if (Object.keys(rl).length) texts.realia = rl;
  if (Object.keys(texts).length) t += "### Texts already through (stay consistent with them)\n\n" + E.fence(JSON.stringify(texts, null, 1), "json") + "\n\n";
  const gate = E.listFiles(S.P("log"), new RegExp("^core-" + id.replace(/-/g, "\\-") + "\\.r\\d+\\.json$")).filter((f) => !f.endsWith(".r" + R + ".json")).flatMap((f) => readJ(S.P("log", f)).dropped || []);
  const dropped = gate.concat(st.dropped || []).filter((d) => !/other candidate was taken/.test(d.why)).slice(-60);
  if (dropped.length) t += "### Dropped before (do not resubmit; mind the reason)\n\n" + dropped.map((d) => "- " + d.piece + ": " + d.why).join("\n") + "\n\n";
  return t;
}
// headwords that are phrases or single words, normalised: a sentence equal to one is never "already in the course"
const headPhrases = (Lg) => new Set(Object.values(Lg.units).flatMap((u) => u.fields.flatMap((f) => f.words.map((w) => norm(w.it)))));
// the headwords a round's packet listed (null when there is no packet to read)
function askedIn(S, id, R) {
  const f = S.P("packets", "core", id + ".r" + R + ".md");
  if (!exists(f)) return null;
  const t = readT(f), a = t.indexOf("## The unit's headwords"), b = t.indexOf("\n## ", a + 5), part = a < 0 ? "" : t.slice(a, b < 0 ? undefined : b);
  return new Set([...part.matchAll(/^- `([^`]+)` \(/gm)].map((m) => m[1]));
}
// An unknown word that is a headword of a later unit of the level (or a form of one): { later: { word: unit } } for the
// report, so the orchestrator can decide (allow it, or have it rewritten); {} when none.
function laterOf(S, Lg, id, words) {
  const later = {}, at = S.ids.indexOf(id);
  for (const w of words) for (const u of S.ids.slice(at + 1)) {
    if (later[w]) break;
    for (const h of unitWords(Lg, u)) {
      const hit = L.tokens(norm(h.it)).filter((t) => t.length >= 3 && !FUNCTION.has(t)).some((t) => {
        if (t === w) return true;
        const v = /^(\p{L}{3,}?)(are|ere|ire)(si)?$/u.exec(t);
        if (v && h.pos !== "noun" && w.startsWith(v[1]) && w.length - v[1].length <= 4) return true;
        return t.length >= 4 && w.length >= 4 && t.slice(0, -1) === w.slice(0, -1);
      });
      if (hit) { later[w] = u; break; }
    }
  }
  return Object.keys(later).length ? { later } : {};
}
const laterNote = (S, Lg, id, w) => { const x = laterOf(S, Lg, id, [w]).later; return x ? " (headword of " + x[w] + ")" : ""; };
// the gate on a core answer. Refused whole: not the format, headwords not the ledger's, a table not as specified.
// Dropped with a reason: a piece that fails its shape, a list item with unknown words, a sentence already said, a title
// or names on the originality list. Flagged (kept, reported): a text with unknown words.
function coreImport(S, id) {
  const R = S.round, Lg = ledgerOf(S), T = S.T(id), md = S.md(id), f = S.P("raw", "core", id + ".r" + R + ".json");
  const st = coreState(S, id), need = R === 1 ? null : secondOf(S, Lg, id, st, R), refuse = [];
  // a round that only reads pieces again needs no writer's answer
  const x = !exists(f) && need && need.length && need.every((n) => n.what === "to be re-read") ? { unit: id } : readJ(f, "the core writer's answer");
  if (!x || typeof x !== "object" || Array.isArray(x)) stop(E.rel(f) + ": not a JSON object");
  if (x.unit !== id) stop(E.rel(f) + ": says unit " + JSON.stringify(x.unit) + ", expected " + id);
  const KEYS = ["unit", "subtitle", "vocab", "grammar", "phrases", "dialogue", "pratica", "reading", "realia", "listen", "writing", "writing2", "speaking", "roleplay", "culture", "english"];
  Object.keys(x).forEach((k) => { if (KEYS.indexOf(k) < 0) refuse.push("unknown key " + JSON.stringify(k)); });
  const K = keptOf(S, id), lex = withLater(lexFor(S, Lg, id, { kept: K.known }), S, Lg, id), said = saidBefore(S, id, K.sentences, headPhrases(Lg)), roles = rolesOf(md), KC = countsOf(S, id);
  const pieces = {}, dropped = [], unknown = [], mine = new Map(), stripped = [], notes = [];
  const drop = (piece, why) => dropped.push({ piece, why });
  // tf, order, questions and a form's fields come in the practice step: at the core stage they are taken off and logged
  const strip = (piece, o, keys) => { const y = Object.assign({}, o), off = keys.filter((k) => y[k] !== undefined); off.forEach((k) => delete y[k]); if (off.length) stripped.push({ piece, keys: off }); return y; };
  const unk = (piece, words, text) => unknown.push(Object.assign({ piece, words, text }, laterOf(S, Lg, id, words)));
  const words = unitWords(Lg, id);
  // vocabulary
  const vocab = x.vocab === undefined ? [] : x.vocab;
  if (!Array.isArray(vocab)) refuse.push("vocab must be a list");
  else {
    const want = need ? need.filter((n) => n.what === "vocab").map((n) => n.hw) : words.map((w) => w.it), got = vocab.map((v) => (Array.isArray(v) ? v[0] : null));
    // a headword the round's packet did not list (put into the ledger after it was written: ledger add) is asked next round
    const asked = askedIn(S, id, R), late = want.filter((w) => got.indexOf(w) < 0 && asked && !asked.has(w));
    if (late.length) notes.push("not in this round's packet, asked in the next round: " + late.join(", "));
    const miss = want.filter((w) => got.indexOf(w) < 0 && late.indexOf(w) < 0), extra = got.filter((w) => want.indexOf(w) < 0);
    if (miss.length || extra.length) refuse.push("the vocabulary must hold exactly the " + (need ? "headwords asked for" : "ledger's headwords") + (miss.length ? "; missing: " + miss.join(", ") : "") + (extra.length ? "; not asked: " + extra.join(", ") : ""));
    if (new Set(got).size !== got.length) refuse.push("a headword twice in the vocabulary");
    const glosses = vocab.map((v) => (Array.isArray(v) ? norm(v[1]) : "")).concat(need ? Object.values(withPending(st.accepted, pendingOf(S, id, st, R)).vocab).map((v) => norm(v[1])) : []);
    if (new Set(glosses).size !== glosses.length) refuse.push("two vocabulary entries have the same English gloss");
  }
  // grammar: the fixed parts exactly as specified
  const spec = sectionsOf(S, id), gram = x.grammar === undefined ? [] : x.grammar;
  if (!Array.isArray(gram)) refuse.push("grammar must be a list");
  else if (!need) {
    if (gram.length !== spec.length) refuse.push("grammar must have " + spec.length + " sections, not " + gram.length);
    gram.forEach((g, i) => {
      const want = spec[i] && fixedSection(spec[i]);
      if (!want || !g || typeof g !== "object") return refuse.push("grammar section " + (i + 1) + " is not an object");
      for (const k of ["h", "table", "tcols", "verb", "pairs", "beyond", "thead"]) if (!same(g[k] === null || g[k] === false ? undefined : g[k], want[k])) refuse.push("grammar section " + (i + 1) + ": `" + k + "` is not as specified" + (k === "table" ? " (every cell is compared): " + JSON.stringify(g.table) : ""));
    });
  } else gram.forEach((g, i) => { if (!g || !Number.isInteger(g.section) || !spec[g.section - 1]) refuse.push("grammar entry " + i + ": section must be 1-" + spec.length); for (const k of ["h", "table", "tcols", "verb", "pairs"]) if (g && g[k] !== undefined && !same(g[k], fixedSection(spec[g.section - 1] || {})[k])) refuse.push("grammar section " + g.section + ": `" + k + "` is not as specified"); });
  if (refuse.length) stop("the core answer " + E.rel(f) + " is refused:\n  " + refuse.join("\n  "));
  // a list item: Italian known, not said before, not twice in this answer, no names of the originality list
  const listItem = (key, it, en, extraCheck) => {
    if (!isS(it) || !isS(en)) return drop(key, "Italian and English must be text"), false;
    if (/[‘’“”]/.test(it + en)) return drop(key, "curly quotes"), false;
    const un = unknownIn(lex, it); if (un.length) { unk(key, un, it); return drop(key, "words not known by this unit: " + un.map((w) => w + laterNote(S, Lg, id, w)).join(", ")), false; }
    const k = norm(it);
    if (said.has(k)) return drop(key, "already in the course (" + said.get(k) + "): " + it), false;
    if (mine.has(k)) return drop(key, "the same sentence as " + mine.get(k)), false;
    const o = originality(S, it); if (o) return drop(key, o), false;
    if (extraCheck) { const w = extraCheck(); if (w) return drop(key, w), false; }
    mine.set(k, key); return true;
  };
  const RWG = rewriteNamed(md);
  (Array.isArray(vocab) ? vocab : []).forEach((v) => {
    const key = "vocab:" + v[0], w = words.find((y) => y.it === v[0]);
    if (!Array.isArray(v) || v.length !== 4 || !v.every(isS)) return drop(key, "an entry is [Italian, English, example, translation]");
    if (w.entry && !RWG.has(v[0]) && !unknownIn(lex, w.entry[2]).length && !same(v, w.entry)) return drop(key, "a kept entry is copied word for word: " + JSON.stringify(w.entry));
    if (w.entry && same(v, w.entry)) { pieces[key] = v; return; }
    if (listItem(key, v[2], v[3])) pieces[key] = v;
  });
  // grammar bodies and examples
  gram.forEach((g, n) => {
    const i = need ? g.section - 1 : n;
    if (g.body !== undefined) { if (!isS(g.body) || /<[a-z]/i.test(g.body) || /[‘’“”]/.test(g.body)) drop("gbody:" + i, "body: plain English text, no HTML, straight quotes"); else pieces["gbody:" + i] = { h: spec[i].h, body: g.body }; }
    if (g.examples !== undefined) { if (!Array.isArray(g.examples) || g.examples.length > 4) drop("gex:" + i, "examples: at most 4 pairs"); else g.examples.forEach((e, j) => { const key = "gex:" + i + ":" + R + "." + j; if (Array.isArray(e) && e.length === 2 && listItem(key, e[0], e[1])) pieces[key] = e; else if (!Array.isArray(e) || e.length !== 2) drop(key, "an example is [Italian, English]"); }); }
  });
  // phrases
  (Array.isArray(x.phrases) ? x.phrases : []).forEach((p, n) => {
    const key = "phrase:" + R + "." + pad(n + 1);
    if (!Array.isArray(p) || p.length !== 2) return drop(key, "a phrase is [Italian, English]");
    const ok = listItem(key, p[0], p[1], () => { const k = wc(p[0]); if (k < 3 || k > 9) return "a phrase has 3-9 words"; if (!/[.!?]$/.test(p[0].trim())) return "a phrase ends with . ! or ?"; if (L.ODD.test(p[0])) return "digits, slashes, brackets, quotes or ... keep a phrase out of the rounds"; if (/\((?:in)?formal\)|\(plural\)/.test(p[1])) return "a phrase carries no hint"; return null; });
    if (ok) pieces[key] = p;
  });
  // texts: shape, then sentences already said, then originality; unknown words only reported
  const textCheck = (key, sentences, titles, formula) => {
    for (const s of sentences) { const k = norm(s); if (said.has(k)) return "already in the course (" + said.get(k) + "): " + s; }
    for (const t of titles) { const o = originality(S, t, true); if (o) return o + ": " + t; }
    const o = originality(S, sentences.join(" ")); if (o) return o;
    const un = uniq(sentences.flatMap((s) => unknownIn(lex, s))).filter((w) => !(formula || []).includes(w)); if (un.length) unk(key, un, "(a text)");
    if ((formula || []).length) notes.push(key + ": formula words (from its useful phrases): " + formula.join(", "));
    return null;
  };
  const cands = (k) => { const v = x[k]; if (v === undefined) return []; if (!Array.isArray(v) || v.length > 2) { drop(k, "a list of one or two candidates"); return []; } return v; };
  const dcast = dialogueCast(S, id);
  cands("dialogue").forEach((d0, n) => {
    const key = "dialogue:" + "AB"[n] + R, bad = [], d = d0 && typeof d0 === "object" ? strip(key, d0, ["tf", "order", "questions"]) : d0;
    if (!d || !isS(d.title) || !isS(d.setting) || !Array.isArray(d.lines)) return drop(key, "title, setting and lines are required");
    if (d.lines.length < KC.dlines[0] || d.lines.length > KC.dlines[1] || !d.lines.every((l) => Array.isArray(l) && l.length === 3 && l.every(isS))) bad.push(KC.dlines.join("-") + " lines of [speaker, Italian, English]");
    if (!same(Object.keys(d.cast || {}).sort(), Object.keys(dcast).sort()) || !Object.keys(dcast).every((k) => d.cast[k] === dcast[k])) bad.push("cast must be " + JSON.stringify(dcast));
    if (!same(uniq(d.lines.map((l) => l[0])).sort(), Object.keys(dcast).sort())) bad.push("exactly the two speakers of the cast");
    if (phoneDigits(S)) phoneLines(d).forEach((j) => bad.push("line " + j + ": " + PHONE_RULE));
    if (bad.length) return drop(key, bad.join("; "));
    const w = textCheck(key, d.lines.flatMap((l) => L.sentencesOf(l[1])), [d.title]); if (w) return drop(key, w);
    pieces[key] = { title: d.title, setting: d.setting, cast: d.cast, lines: d.lines };
  });
  cands("pratica").forEach((p0, n) => {
    const key = "pratica:" + "AB"[n] + R, bad = [];
    if (!p0 || typeof p0 !== "object") return drop(key, "not an object");
    const p = strip(key, p0, ["tf", "order"]);
    V.checkPractice({ pratica: p, realia: [{ type: "notice", title: "x", lines: ["x"], tf: [] }] }, (m) => { if (!/realia|tf must/.test(m)) bad.push(m); }, KC);
    if (p.title !== T.pratica.title) bad.push("title must be " + JSON.stringify(T.pratica.title));
    if (roles && (!same(p.cast, roles.cast) && !same(Object.entries(p.cast || {}).sort(), Object.entries(roles.cast).sort()))) bad.push("cast must be " + JSON.stringify(roles.cast));
    if (roles && p.learner !== roles.learner) bad.push("learner must be " + roles.learner);
    if (!Array.isArray(p.lines) || p.lines.length < KC.plines[0] || p.lines.length > KC.plines[1]) bad.push(KC.plines.join("-") + " lines");
    if (!Array.isArray(p.phrases) || p.phrases.length < KC.useful[0] || p.phrases.length > KC.useful[1]) bad.push(KC.useful.join("-") + " useful phrases");
    if (bad.length) return drop(key, bad.join("; "));
    const w = textCheck(key, p.lines.flatMap((l) => L.sentencesOf(l[1])).concat(p.phrases.map((y) => y[1])), [p.title], formulaOf(lex, p)); if (w) return drop(key, w);
    pieces[key] = { title: p.title, setting: p.setting, cast: p.cast, learner: p.learner, lines: p.lines, phrases: p.phrases };
  });
  cands("reading").forEach((r0, n) => {
    const key = "reading:" + "AB"[n] + R, r = r0 && typeof r0 === "object" ? strip(key, r0, ["tf", "order", "questions"]) : r0;
    if (!r || !isS(r.title) || !isS(r.text) || !isS(r.en)) return drop(key, "title, text and en are required");
    const k = wc(r.text); if (k < KC.readingWords[0] || k > KC.readingWords[1]) return drop(key, k + " words, want " + KC.readingWords.join("-"));
    const ep = enShapeProblem("reading", r); if (ep) return drop(key, ep);
    const w = textCheck(key, L.sentencesOf(r.text), [r.title]); if (w) return drop(key, w);
    pieces[key] = { title: r.title, text: r.text, en: r.en };
  });
  const indexed = (k, list) => { const v = x[k]; if (v === undefined) return []; if (!Array.isArray(v)) { drop(k, "must be a list"); return []; } return v.map((y, n) => [need ? (y && Number.isInteger(y.index) ? y.index - 1 : -1) : n, y]); };
  indexed("realia", T.pratica.realia).forEach(([i, r]) => {
    const key = "realia:" + i, want = (T.pratica.realia || [])[i];
    if (!want || !r) return drop(key, "no such everyday text in the specification");
    const y = strip(key, r, ["tf", "questions", "fields"]); delete y.index; const bad = [];
    if (y.type !== want.type) bad.push("type must be " + want.type);
    V.checkPractice({ realia: [y] }, (m) => { if (!/needs tf or questions|fields must be 3-12/.test(m)) bad.push(m); });
    if (y.type === "form" && (!isS(y.source) || !isS(y.en))) bad.push("a form needs its source and en");
    if (!isS(y.en)) bad.push("en (its English) is required");
    else { const ep = enShapeProblem("realia", y); if (ep) bad.push(ep); }
    if (bad.length) return drop(key, bad.join("; "));
    const w = textCheck(key, realiaText(y).split("\n").flatMap(L.sentencesOf), [y.title]); if (w) return drop(key, w);
    pieces[key] = y;
  });
  indexed("listen").forEach(([i, m]) => {
    const key = "listen:" + i, want = monologuesOf(S, id)[i];
    if (!want || !m) return drop(key, "no such monologue in the specification");
    const y = strip(key, m, ["tf", "questions"]); delete y.index; const bad = [];
    if (y.kind !== want.kind || y.voice !== want.voice) bad.push("kind " + want.kind + " and voice " + want.voice);
    V.checkPractice({ listen: [y] }, (q) => { if (!/needs tf or questions/.test(q)) bad.push(q); });
    const k = wc(y.text); if (k < KC.listenWords[0] || k > KC.listenWords[1]) bad.push(k + " words, want " + KC.listenWords.join("-"));
    if (!isS(y.en)) bad.push("en (its English) is required"); else { const ep = enShapeProblem("listen", y); if (ep) bad.push(ep); }
    if (bad.length) return drop(key, bad.join("; "));
    const w = textCheck(key, L.sentencesOf(y.text), [y.title]); if (w) return drop(key, w);
    pieces[key] = y;
  });
  if (x.writing !== undefined) { const w = x.writing, k = w && wc(w.model); if (!T.writing1) drop("writing", "this unit has no writing task 1"); else if (!w || !isS(w.prompt) || !isS(w.model) || !same(w.words, KC.task1) || k < KC.task1[0] || k > KC.task1[1]) drop("writing", "prompt, words " + JSON.stringify(KC.task1) + " and a model of " + KC.task1.join("-") + " words"); else { const why = textCheck("writing", L.sentencesOf(w.model), []); if (why) drop("writing", why); else pieces.writing = { prompt: w.prompt, words: w.words, model: w.model }; } }
  // the second writing task, of the kind the specification gives: a request (prompt, words, model) or the unit's form
  // (its fields are the form realia's, filled from its source and marked by rule; only an English prompt may be given)
  if (x.writing2 !== undefined && x.writing2 !== null) {
    const w = x.writing2, kind = T.writing2, k = w && wc(w.model);
    if (!kind) drop("writing2", "this unit has no second writing task");
    else if (!w || typeof w !== "object" || w.kind !== kind) drop("writing2", "kind must be " + JSON.stringify(kind));
    else if (kind === "request") { if (!isS(w.prompt) || !isS(w.model) || !same(w.words, KC.task2) || k < KC.task2[0] || k > KC.task2[1]) drop("writing2", "kind request, prompt, words " + JSON.stringify(KC.task2) + " and a model of " + KC.task2.join("-") + " words"); else { const why = textCheck("writing2", L.sentencesOf(w.model), []); if (why) drop("writing2", why); else pieces.writing2 = { kind: "request", prompt: w.prompt, words: w.words, model: w.model }; } }
    else if (kind === "form") { const bad = Object.keys(w).filter((y) => y !== "kind" && y !== "prompt"); if (bad.length || (w.prompt !== undefined && (!isS(w.prompt) || L.langOf(w.prompt) === "it"))) drop("writing2", "a form task is { kind: \"form\", prompt (English, optional) }: its fields come from the form of the everyday texts" + (bad.length ? " (not " + bad.join(", ") + ")" : "")); else pieces.writing2 = Object.assign({ kind: "form" }, w.prompt ? { prompt: w.prompt } : {}); }
    else drop("writing2", "unknown kind " + JSON.stringify(kind));
  }
  if (x.speaking !== undefined) { const w = x.speaking; if (!w || !isS(w.prompt) || !isS(w.model) || !Array.isArray(w.points) || w.points.length < 3 || !w.points.every(isS)) drop("speaking", "prompt, 3+ points and a model"); else { const why = textCheck("speaking", L.sentencesOf(w.model), []); if (why) drop("speaking", why); else pieces.speaking = { prompt: w.prompt, points: w.points, model: w.model }; } }
  if (x.roleplay !== undefined) { const w = x.roleplay; if (!w || !isS(w.scenario) || !isS(w.role) || !isS(w.starter)) drop("roleplay", "scenario, role and starter"); else { const un = unknownIn(lex, w.starter); if (un.length) unk("roleplay", un, w.starter); pieces.roleplay = { scenario: w.scenario, role: w.role, starter: w.starter }; } }
  if (x.culture !== undefined) { if (!isS(x.culture) || L.langOf(x.culture) !== "en") drop("culture", "one or two English sentences"); else pieces.culture = x.culture; }
  if (x.subtitle !== undefined) { if (!isS(x.subtitle)) drop("meta", "subtitle: short English"); else pieces.meta = { subtitle: x.subtitle }; }
  // English-only fixes of held pieces (the Italian exactly as quoted), and the held pieces to be read again as they are:
  // each under a key of this round, which `fixes` maps to the held piece it replaces
  const H = heldWith(st, need), fixes = {}, reread = [], fixed = new Set(), wantFix = new Set((need || []).filter((n) => n.what === "English only" || n.what === "to be re-read").map((n) => n.key));
  const fixKey = (k) => { const kind = k.split(":")[0]; if (kind === "vocab" || kind === "realia" || kind === "listen") return k; if (kind === "gex") return "gex:" + k.split(":")[1] + ":" + R + ".e" + pad(Object.keys(fixes).length + 1); if (kind === "phrase") return "phrase:" + R + ".e" + pad(Object.keys(fixes).length + 1); return k.replace(/^(\w+:[AB]\d+)(e\d+)*$/, "$1") + "e" + R; };
  const put = (orig, v) => { const nk = fixKey(orig); if (pieces[nk]) return drop("english:" + orig, "the round already has " + nk); pieces[nk] = v; fixes[nk] = orig; fixed.add(orig); return nk; };
  if (x.english !== undefined) {
    if (!Array.isArray(x.english)) drop("english", "must be a list of { id, piece }");
    else x.english.forEach((e, n) => {
      const at = "english:" + (e && e.id || n), h = e && H[e.id];
      if (!h || !wantFix.has(e.id)) return drop(at, "not a piece held for its English in this round's packet");
      if (fixed.has(e.id)) return drop(at, "sent twice");
      const kind = e.id.split(":")[0], v = e.piece;
      if (!same(italianOf(kind, v === undefined ? null : v), italianOf(kind, h.piece))) return drop(at, "the Italian (or the shape) changed: an English-only fix keeps every Italian part as quoted");
      if (same(v, h.piece) && h.status !== "reread") return drop(at, "the English is unchanged");
      const ens = kind === "vocab" ? [v[3]] : kind === "gex" || kind === "phrase" ? [v[1]] : kind === "dialogue" || kind === "pratica" ? [v.setting].concat(v.lines.map((l) => l[2]), (v.phrases || []).map((p) => p[2])) : [v.en].concat((v.routes || []).map((r) => r[1]));
      if (!ens.every(isS) || /[‘’“”]/.test(JSON.stringify(v))) return drop(at, "every English part must be text, straight quotes only");
      const ep = enShapeProblem(kind, v); if (ep) return drop(at, ep);
      const nk = put(e.id, v);
      if (nk) { const un = uniq(L.sentencesOf(kind === "vocab" ? v[2] : kind === "gex" || kind === "phrase" ? v[0] : kind === "realia" ? realiaText(v) : v.text || v.lines.map((l) => l[1]).concat((v.phrases || []).map((p) => p[1])).join("\n")).flatMap((s) => unknownIn(lex, s))); if (un.length) unk(nk, un, "(an English-only fix)"); }
    });
  }
  (need || []).filter((n) => n.what === "to be re-read" && !fixed.has(n.key)).forEach((n) => { const nk = put(n.key, H[n.key].piece); if (nk) { reread.push(nk); const kind = n.key.split(":")[0], v = H[n.key].piece; const un = uniq(L.sentencesOf(kind === "realia" ? realiaText(v) : kind === "vocab" ? v[2] : kind === "gex" || kind === "phrase" ? v[0] : v.text || v.lines.map((l) => l[1]).join("\n")).flatMap((s) => unknownIn(lex, s))); if (un.length) unk(nk, un, "(read again)"); } });
  const missing = (need || []).filter((n) => n.what === "English only" && !fixed.has(n.key));
  if (missing.length) notes.push("no English fix for " + missing.map((n) => n.key).join(", ") + ": asked again next round");
  E.write(coreFile(S, id, R), Object.assign({ unit: id, round: R, pieces, unknown }, Object.keys(fixes).length ? { fixes } : {}, reread.length ? { reread } : {}));
  E.write(S.P("log", "core-" + id + ".r" + R + ".json"), { dropped, unknown, stripped, notes });
  const by = (re) => Object.keys(pieces).filter((k) => re.test(k)).length;
  NOTE(id + " round " + R + ": through the gate " + Object.keys(pieces).length + " pieces (vocab " + by(/^vocab:/) + ", phrases " + by(/^phrase:/) + ", texts " + by(/^(dialogue|pratica|reading):/) + "), dropped " + dropped.length + "; " + E.rel(coreFile(S, id, R)));
  notes.forEach((m) => NOTE("note: " + m));
  if (stripped.length) NOTE("taken off (they come in the practice step): " + stripped.map((y) => y.piece + " " + y.keys.join("+")).join(", "));
  if (unknown.length) { NOTE("words not known by " + id + " (for the orchestrator: write the accepted ones in " + E.rel(S.P("allow", id + ".json")) + " as {\"words\": [...], \"why\": \"...\"}):"); unknown.forEach((u) => NOTE("  " + u.piece + ": " + u.words.map((w) => w + (u.later && u.later[w] ? " (headword of " + u.later[w] + ")" : "")).join(", "))); }
  if (dropped.length) NOTE("drops with reasons in " + E.rel(S.P("log", "core-" + id + ".r" + R + ".json")));
}
function coreRead(S, id, sub) {
  const R = S.round, C = readJ(coreFile(S, id, R), "the gated core answer (run core import)"), name = "core-" + id + ".r" + R;
  if (sub === "read-prepare") {
    // every piece but the English-only ones (subtitle, culture note); read items take their kind from the key's first part
    // (and a form task's English prompt: the form itself is read as an everyday text)
    // a grammar body goes to the readers with its section's table and the examples (accepted, and this round's)
    const st = coreState(S, id), gex = (i) => ((st.accepted.grammar[i] || {}).examples || []).concat(Object.entries(C.pieces).filter(([k]) => k.startsWith("gex:" + i + ":")).map(([, v]) => v));
    const withTable = (k, v) => { if (!k.startsWith("gbody:")) return v; const i = Number(k.split(":")[1]), sec = sectionsOf(S, id)[i] || {}; return Object.assign({}, v, sec.table ? { table: sec.table } : {}, { examples: gex(i).slice(0, 6) }); };
    readPrepare(S, name, Object.fromEntries(Object.entries(C.pieces).filter(([k, v]) => k !== "meta" && k !== "culture" && !(k === "writing2" && v.kind === "form")).map(([k, v]) => [k, withTable(k, v)])), "unit " + id + ", round " + R);
    return;
  }
  // The state is rebuilt from every round read so far, in order, from the recorded replies: importing a round again (or
  // after a rule change) gives the same state as reading the rounds one after the other.
  const Lg = ledgerOf(S), rounds = uniq((coreState(S, id).rounds || []).concat([R])).sort((a, b) => a - b), st = freshState(id), logs = {};
  const lex = textLex(S, Lg, id), dirty = (kind, v) => openWords(lex, kind, v, st.accepted.pratica);
  for (const r of rounds) {
    const by = readImport(S, "core-" + id + ".r" + r); if (!by) return;
    logs[r] = applyRead(id, st, r, readJ(coreFile(S, id, r)), by, dirty);
  }
  const need = secondOf(S, Lg, id, st); st.second = need;
  E.write(stateFile(S, id), st);
  for (const r of rounds) E.write(S.P("log", "read-" + id + ".r" + r + ".json"), logs[r]);
  // the counts as the round's log has them: faulted (dropped), held for the English, not taken (another version kept)
  const log = logs[R], notTaken = log.filter((l) => !l.english && /other candidate|earlier version/.test(l.why)).length, heldN = log.filter((l) => l.english).length;
  NOTE(id + " (rounds read: " + rounds.join(", ") + "): in round " + R + " readers faulted " + (log.length - notTaken - heldN) + " pieces, " + heldN + " held for their English only" + (notTaken ? ", " + notTaken + " not taken (another candidate or version kept)" : "") + " (" + E.rel(S.P("log", "read-" + id + ".r" + R + ".json")) + ")" +
    (need.length ? "; still needed (core prepare " + id + " --round " + (Math.max(...rounds, R) + 1) + "): " + need.map(needText).join(", ") : "; complete: run core merge " + id));
}
// Pieces whose English can be fixed alone: a text or list item whose Italian both readers accept and whose English one
// faults is held (state.english), not dropped; the next round asks for its English only. A fault on the one English text
// of an item whose notes all name a part that has no English by design (a title or heading, a form's labels, a map's
// routes: the view before each part had its own English) is held "to be re-read" instead, once.
const EN_KINDS = new Set(["vocab", "gex", "phrase", "dialogue", "pratica", "reading", "realia", "listen"]);
const BY_DESIGN = /\b(title|titles|heading|headings|route|routes|direction|directions|label|labels)\b/i;
function verdictOf(F, again) {
  if (!F.length) return "ok";
  if (F.some((x) => x.kind === "it")) return "it";
  if (!again && F.every((x) => x.whole && BY_DESIGN.test(x.note || ""))) return "reread";
  return "en";
}
// one round's reading applied to the state; returns the round's log
// `dirty(kind, piece)`: the words of a text the unit does not know; among accepted texts one without them is preferred
function applyRead(id, st, R, C, by, dirty) {
  const A = st.accepted, H = st.english, log = [], fixes = C.fixes || {}, vd = {};
  const unk = (k, v) => (dirty && v ? dirty(k.split(":")[0], v) : []), clean = (k, v) => !unk(k, v).length;
  // a new version replaces the one accepted before, unless that one uses only known words and the new one does not
  const better = (k, old, v) => !old || !clean(k, old) || clean(k, v);
  const why = (k) => (by.get(k) || []).map(faultText).join("; ");
  for (const k of Object.keys(C.pieces)) { const orig = fixes[k]; if (orig) delete H[orig]; vd[k] = verdictOf(by.get(k) || [], !!orig); }
  const hold = (k, v) => { H[k] = { piece: v, round: R, status: vd[k], notes: (by.get(k) || []).map(faultText), from: fixes[k] || k }; log.push({ piece: k, why: why(k), english: vd[k] }); };
  const clear = (pre) => Object.keys(H).filter((x) => x === pre || x.startsWith(pre + ":")).forEach((x) => delete H[x]);
  for (const [k, v] of Object.entries(C.pieces)) {
    const kind = k.split(":")[0], rest = k.slice(kind.length + 1);
    if (kind === "meta" || kind === "culture") { A[kind] = v; continue; }
    if (vd[k] === "it") { log.push({ piece: k, why: why(k) }); continue; }
    if (vd[k] !== "ok") { if (EN_KINDS.has(kind)) hold(k, v); else log.push({ piece: k, why: why(k) }); continue; }
    if (kind === "vocab") { A.vocab[rest] = v; clear(k); }
    else if (kind === "gbody") { const i = Number(rest); A.grammar[i] = Object.assign({ examples: [] }, A.grammar[i], { body: v.body }); }
    else if (kind === "gex") { const i = Number(rest.split(":")[0]); A.grammar[i] = Object.assign({ examples: [] }, A.grammar[i]); if (A.grammar[i].examples.length < 4) A.grammar[i].examples.push(v); }
    else if (kind === "phrase") A.phrases.push(v);
    else if (kind === "realia" || kind === "listen") { if (better(k, A[kind][rest], v)) { A[kind][rest] = v; clear(k); } else log.push({ piece: k, why: "the earlier version was kept (this one uses words the unit does not know: " + unk(k, v).join(", ") + ")" }); }
  }
  // texts: the first candidate whose Italian and English both readers accept and that uses only words the unit knows,
  // A before B; else the first accepted one (asked again for its unknown words). A text accepted in an earlier round
  // stays, unless it uses unknown words and this round's has none.
  for (const k of ["dialogue", "pratica", "reading"]) {
    const cs = Object.keys(C.pieces).filter((x) => x.startsWith(k + ":")).sort();
    const oks = cs.filter((c) => vd[c] === "ok"), cleanOk = oks.filter((c) => clean(c, C.pieces[c])), good = cleanOk[0] || oks[0];
    const enOk = oks.find((c) => fixes[c] === k + ":A0");
    if (A[k] && enOk) { A[k] = C.pieces[enOk]; clear(k); NOTE(id + " round " + R + ": " + k + ": the English fix accepted"); continue; }
    // the accepted text stays; a held candidate goes with it unless the accepted one uses unknown words and the held one
    // does not (that one is its replacement, asked for its English only)
    if (A[k] && (clean(k, A[k]) || !cleanOk.length)) { if (clean(k, A[k])) clear(k); else Object.keys(H).filter((x) => x.startsWith(k + ":") && !clean(x, H[x].piece)).forEach((x) => delete H[x]); continue; }
    if (good) {
      const had = !!A[k]; A[k] = C.pieces[good]; clear(k);
      NOTE(id + " round " + R + ": " + k + " candidate " + good.split(":")[1][0] + " accepted" + (had ? " in place of the earlier text, which uses words the unit does not know" : "") + (cleanOk.length ? "" : " (it uses words the unit does not know: " + unk(good, C.pieces[good]).join(", ") + "; asked again)"));
      oks.filter((c) => c !== good).forEach((c) => log.push({ piece: c, why: "the other candidate was taken" + (clean(c, C.pieces[c]) ? "" : " (this one uses words the unit does not know: " + unk(c, C.pieces[c]).join(", ") + ")") }));
    }
    else if (cs.some((c) => H[c])) NOTE(id + " round " + R + ": " + k + ": " + cs.filter((c) => H[c]).map((c) => c + " (" + H[c].status + ")").join(", ") + " held for the English, the Italian accepted");
    else if (cs.length) NOTE(id + " round " + R + ": every " + k + " candidate faulted: listed for the next round");
  }
  ["writing", "writing2", "speaking", "roleplay"].forEach((k) => { if (C.pieces[k] && vd[k] === "ok") { if (better(k, A[k], C.pieces[k])) A[k] = C.pieces[k]; else log.push({ piece: k, why: "the earlier version was kept (this one uses words the unit does not know: " + unk(k, C.pieces[k]).join(", ") + ")" }); } });
  st.rounds = uniq((st.rounds || []).concat([R])); st.dropped = (st.dropped || []).concat(log);
  return log;
}
// A merged unit's accepted pieces whose English was fixed since (an English-only round): the staged unit takes the new
// English in place, its Italian and its practice items untouched
function mergeEnglish(S, id, st, need) {
  const held = need.filter((n) => n.held);
  if (held.length) stop(id + " is merged; its English fixes are not through yet: " + held.map(needText).join(", "));
  const mod = stagedModule(S), u = mod.units.find((y) => y.id === id), A = st.accepted, changed = [];
  const fix = (key, kind, cur, acc, set) => { if (!cur || !acc) return; const c = clone(cur); ["tf", "questions", "order", "fields"].forEach((k) => delete c[k]); if (same(c, acc) || !same(italianOf(kind, c), italianOf(kind, acc))) return; set(); changed.push(key); };
  (u.realia || []).forEach((r, i) => fix("realia:" + i, "realia", r, A.realia[i], () => { r.en = A.realia[i].en; if (r.routes) r.routes = r.routes.map((x, j) => [x[0], A.realia[i].routes[j][1], x[2], x[3]]); }));
  (u.listen || []).forEach((m, i) => fix("listen:" + i, "listen", m, A.listen[i], () => { m.en = A.listen[i].en; }));
  if (u.reading) fix("reading", "reading", u.reading, A.reading, () => { u.reading.en = A.reading.en; });
  if (!changed.length) stop(id + " is already in " + E.rel(S.file) + " (no English fix to apply)");
  writeStaged(S, mod, id + ": English fixed in place (" + changed.join(", ") + ")");
}
function coreMerge(S, id) {
  const Lg = ledgerOf(S), st = coreState(S, id), T = S.T(id), md = S.md(id), need = secondOf(S, Lg, id, st);
  if (stagedUnit(S, id)) return mergeEnglish(S, id, st, need);
  if (need.length) stop(id + " is not complete: " + need.map(needText).join(", "));
  if (stagedUnit(S, id)) stop(id + " is already in " + E.rel(S.file));
  const A = st.accepted;
  // texts with words this unit does not know, unless the orchestrator allowed them (read now, as secondOf does)
  const lex = textLex(S, Lg, id), slots = [["dialogue", A.dialogue], ["pratica", A.pratica], ["reading", A.reading], ["roleplay", A.roleplay], ["writing", A.writing], ["writing2", A.writing2], ["speaking", A.speaking]]
    .concat(Object.entries(A.realia).map(([i, v]) => ["realia:" + i, v]), Object.entries(A.listen).map(([i, v]) => ["listen:" + i, v]));
  const open = slots.map(([k, v]) => ({ piece: k, words: v ? openWords(lex, k.split(":")[0], v) : [] })).filter((u) => u.words.length);
  if (open.length) stop(id + ": the chosen texts use words this unit does not know; list the accepted ones in " + E.rel(S.P("allow", id + ".json")) + " ({\"words\": [...], \"why\": \"...\"}) or write another round:\n  " + open.map((u) => u.piece + ": " + u.words.join(", ")).join("\n  "));
  const words = unitWords(Lg, id), fields = []; let at = 0;
  Lg.units[id].fields.forEach((f) => { fields.push({ en: f.name, from: at, to: at + f.words.length - 1 }); at += f.words.length; });
  const roles = rolesOf(md);
  const u = { id, title: T.title, subtitle: A.meta.subtitle, goals: goalsOf(md) };
  if (qlangIt(S, id)) u.qlang = "it";
  u.fields = fields;
  u.vocab = words.map((w) => A.vocab[w.it]);
  u.grammar = sectionsOf(S, id).map((s, i) => Object.assign(fixedSection(s), { body: A.grammar[i].body, examples: A.grammar[i].examples.slice(0, 4) }));
  // a phrase that is already a vocabulary example or a dialogue line is left out (validate.js counts it as a fault)
  const saidHere = new Set(u.vocab.map((v) => norm(v[2])).concat(((A.dialogue || {}).lines || []).map((l) => norm(l[1]))));
  const dupP = A.phrases.filter((p) => saidHere.has(norm(p[0])));
  if (dupP.length) NOTE(id + ": left out, already a vocabulary example or dialogue line: " + dupP.map((p) => p[0]).join(" | "));
  u.phrases = A.phrases.filter((p) => !saidHere.has(norm(p[0]))).slice(0, countsOf(S, id).phrases);
  u.dialogue = Object.assign({}, A.dialogue, { questions: [] });
  u.drills = [];
  u.pratica = Object.assign({}, A.pratica, roles ? { cast: roles.cast, learner: roles.learner } : {});
  u.realia = (T.pratica.realia || []).map((r, i) => A.realia[i]);
  if (monologuesOf(S, id).length) u.listen = monologuesOf(S, id).map((m, i) => A.listen[i]);
  u.reading = Object.assign({}, A.reading, { questions: [] });
  if (A.writing) u.writing = A.writing;
  if (T.writing2 === "request") u.writing2 = A.writing2;
  else if (T.writing2 === "form") u.writing2 = Object.assign({ kind: "form", realia: u.realia.findIndex((r) => r.type === "form") }, A.writing2 && A.writing2.prompt ? { prompt: A.writing2.prompt } : {});
  u.speaking = A.speaking; u.roleplay = A.roleplay; u.culture = A.culture;
  const mod = stagedModule(S);
  mod.units = mod.units.concat([u]).sort(byId);
  writeStaged(S, mod, id + " merged (core)");
}

/* ------------------------------------------------------------ practice */
const texts = (u) => {
  // the unit's texts that practice items point at: key -> { kind, title, lines (dialogue-like) | text (prose) }
  const out = {};
  out.dialogue = { lines: u.dialogue.lines, title: u.dialogue.title };
  if (u.pratica) out.pratica = { lines: u.pratica.lines, title: u.pratica.title };
  if (u.reading) out.reading = { text: u.reading.text, title: u.reading.title };
  (u.realia || []).forEach((r, i) => { out["realia " + i] = Object.assign({ text: r.type === "map" ? mapText(r) : realiaText(r), title: r.title, realia: r }, rowShaped(r) ? { shown: realiaShown(r).join("\n") } : {}); });
  (u.listen || []).forEach((m, i) => { out["listen " + i] = { text: m.text, title: m.title, listen: true }; });
  return out;
};
// a map as a text: its title, streets, every place, and each route with the place it leads to
const mapText = (r) => [r.title, "Streets: " + (r.streets || []).map((y) => y[0]).join(", "), "Places: " + (r.places || []).map((y) => y[0]).join(", ")]
  .concat((r.routes || []).map((y) => "Route to " + y[2] + ": " + y[0])).join("\n");
// the lines a realia shows, any of which a true-or-false proof may quote whole
const realiaLines = (r) => uniq(realiaShown(r).concat(realiaText(r).split("\n"), r.type === "map" ? (r.routes || []).map((y) => y[0]) : []).map((x) => String(x || "").trim()).filter(Boolean));
const textShow = (t) => (t.lines ? t.lines.map((l, j) => j + ". " + l[0] + ": " + l[1]).join("\n") : t.shown || t.text);
// Rows of a card, ticket or table: one canonical rendering in every packet (realiaShown: "Caffè: 1,10" on a card or
// ticket, "Caffè | 1,10" on a table), while the stored proof is the line as the app and validate.js read the text
// (realiaText: "Caffè 1,10"). Proofs are compared normalised (case, punctuation, the ":" or "|" between label and value,
// spaces): a proof names a row when it is that row, whole.
const rowShaped = (r) => ["rows", "grid"].indexOf(REALIA_SHAPE[r.type]) >= 0;
const pnorm = (s) => norm(String(s == null ? "" : s).replace(/\|/g, " "));
// the realia's lines (shown and as text), normalised, each once
const rowsOf = (r) => uniq(realiaLines(r).map(pnorm).filter(Boolean));
// the line of a realia a proof names: the normalised line it is, else the lines it lies inside (3+ words), else []
function proofRows(r, proof) { const p = pnorm(proof), all = rowsOf(r); if (!p) return []; return all.includes(p) ? [p] : all.filter((l) => (" " + l + " ").includes(" " + p + " ")); }
// the proof to store: a whole row as realiaText writes it (what validate.js and the app read), or the words as quoted
function storedProof(r, proof) { const p = pnorm(proof), t = realiaText(r).split("\n").find((l) => pnorm(l) === p); return t !== undefined ? t.trim() : proof; }
function keptDrills(S, id) {
  return keptRefs(S.md(id)).grammar.flatMap((k) => { const u = oldUnit(S, k.from); return u ? u.drills.filter((d) => d.g === k.g).map((d) => Object.assign({ g: k.s }, d, { g: k.s })) : []; });
}
const PRACTICE_EXAMPLE = {
  unit: "<unit id>",
  drills: [{ g: 0, q: "Noi ___ a Firenze alle undici.", a: "arriviamo", options: ["arrivate", "arrivano", "arriviamo"], en: "We arrive in Florence at eleven.", base: "arrivare", why: { arrivate: "voi form", arrivano: "loro form" } },
    { g: 1, q: "Ci ___ un'ora in treno.", a: "vuole", options: ["vuole", "vogliono", "vuoi"], en: "It takes an hour by train.", why: { vogliono: "plural, but un'ora is singular", vuoi: "not this verb form" } }],
  tf: { pratica: [["Laura vuole due biglietti.", true, "Laura wants two tickets.", 1]], reading: [["Il treno parte alle nove.", false, "The train leaves at nine.", "parte alle otto e venti"]], "realia 0": [["Il treno per Firenze parte dal binario 5.", true, "The train to Florence leaves from platform 5.", "8:10 Firenze 5"]] },
  questions: { dialogue: [{ q: "Where is Laura going tomorrow?", options: ["To Florence", "To Rome", "To Bologna"], a: 0, evidence: "domani vado a Firenze", why: { "To Rome": "not said", "To Bologna": "not said" } }],
    "listen 0": [{ q: "Which platform does the train leave from?", options: ["Platform three", "Platform seven", "Platform eight"], a: 1, evidence: "parte dal binario sette", why: { "Platform three": "...", "Platform eight": "..." } }] },
  order: { dialogue: [[0, 4]], pratica: [[0, 4]] },
  tasks: [{ t: "match", kind: "qa", pairs: [["A che ora parte il treno?", "Alle otto e venti."], ["Da quale binario parte?", "Dal binario quattro."], ["Quanto costa il biglietto?", "Dodici euro."], ["Devo cambiare?", "No, è un treno diretto."]] },
    { t: "sort", ask: "Who says it: the traveller or the ticket clerk?", bins: ["the traveller", "the ticket clerk"], items: [["Mi dica.", 1], ["Vorrei un biglietto per Roma.", 0], ["Solo andata o andata e ritorno?", 1], ["Andata e ritorno, per favore.", 0], ["Sono trenta euro.", 1], ["Posso pagare con la carta?", 0]] },
    { t: "transform", how: "formal", from: "A che ora parti?", a: "A che ora parte?", en: "What time are you leaving? (formal)" },
    { t: "passage", title: "In stazione", text: "Ogni lunedì Laura ___ il treno delle otto. Il treno ___ dal binario due e ___ a Bologna alle nove. Laura compra il biglietto ___ biglietteria.", gaps: [{ a: "prende", options: ["prende", "prendi", "prendono"] }, { a: "parte", base: "partire" }, { a: "arriva", base: "arrivare" }, { a: "alla", options: ["alla", "al", "dalla"] }], en: "Every Monday Laura takes the eight o'clock train. ..." }],
  forms: { "realia 0": [["Cognome", "Walker"], ["Data di nascita", "12/03/1995", ["12/3/1995"]], ["Telefono", "333 555 0147", ["3335550147"]]] },
};
// the example's questions in a unit whose questions are in Italian (qlang "it"): Italian, with `en`
const PRACTICE_QUESTIONS_IT = { dialogue: [{ q: "Dove va Laura domani?", en: "Where is Laura going tomorrow?", options: ["A Firenze", "A Roma", "A Bologna"], a: 0, evidence: "domani vado a Firenze", why: { "A Roma": "not said", "A Bologna": "not said" } }],
  "listen 0": [{ q: "Da quale binario parte il treno?", en: "Which platform does the train leave from?", options: ["Dal binario tre", "Dal binario sette", "Dal binario otto"], a: 1, evidence: "parte dal binario sette", why: { "Dal binario tre": "...", "Dal binario otto": "..." } }] };
// the staged unit with the practice items accepted and not merged yet added (each where practice merge would put it,
// before its caps), for practiceNeeds
function withPendingPractice(u, pend) {
  const V = clone(u), F = { tf: "tf", question: "questions", order: "order" };
  V.drills = (V.drills || []).slice();
  pend.forEach((x) => {
    if (x.kind === "drill") V.drills.push({ g: x.item.g });
    else if (F[x.kind]) { const h = holderOf(V, x.text); if (h) h[F[x.kind]] = (h[F[x.kind]] || []).concat([x.item]); }
    else if (x.kind === "task") V.tasks = (V.tasks || []).concat([x.item]);
    else if (x.kind === "form") { const h = holderOf(V, x.text); if (h && !h.fields) h.fields = x.item; }
  });
  return V;
}
// The near-copy rule of this pipeline's drills: a drill copies a sentence only when that sentence has the drill's answer
// and the same content words (a drill on the section's frame with another content word is a new drill). Compared with
// the unit's drills, the next unit's, the batch's others, and whole sentences (examples, phrases, texts), never a table's
// cells.
function drillCopy(s, t, it) {
  const ws = L.nearWords(s), wt = L.nearWords(t), ans = it && isS(it.a) ? L.nearWords(it.a) : [];
  if (ans.length && !ans.every((w) => wt.includes(w))) return false;
  const content = (w) => w.filter((x) => !L.NEAR_STOP.has(x) && !ans.includes(x)).map(L.nstem), cs = content(ws), ct = content(wt);
  if (!cs.length || !ct.length) return L.lcsLen(ws.map(L.nstem), wt.map(L.nstem)) / Math.max(ws.length, wt.length) >= 0.9;
  const l = L.lcsLen(cs, ct);
  return l === cs.length || l / Math.max(cs.length, ct.length) >= L.NEAR.content - 1e-9; // all its content words, in order, or nearly
}
const DRILL_COPY_RULE = "A drill is a copy (and dropped) when a sentence of the unit (an example, a phrase, a line of a text) or another drill has the same answer and all the drill's content words (nouns, verbs, adjectives, names), in the same order; tables do not count. A drill on the section's frame with another content word is new (`Marco abita a Roma.` in the unit: `Paola ___ a Napoli.` with `abita` is fine; `Marco ___ a Roma.` is a copy).";
// (formal), (informal), (plural) in a drill's English: each at most once, standing apart, where it reads naturally (after
// \"you\", at the end, or on an imperative with no \"you\": \"Come in (plural).\"); never (formal) with (informal)
function hintNext(en) {
  if (!isS(en)) return null;
  const tags = [...en.matchAll(/\((formal|informal|plural)\)/gi)].map((m) => m[1].toLowerCase());
  if (new Set(tags).size !== tags.length) return "each of (formal), (informal), (plural) at most once in the English";
  if (tags.includes("formal") && tags.includes("informal")) return "(formal) and (informal) together";
  for (const m of en.matchAll(/\((?:in)?formal\)|\(plural\)/gi)) { const b = en[m.index - 1], a = en[m.index + m[0].length]; if (!b || !/\s/.test(b) || (a !== undefined && !/[\s.,!?;:]/.test(a))) return "a tag (formal), (informal) or (plural) stands apart: a space before it, a space or punctuation after it"; }
  return null;
}
const HINT_RULE = "The English must decide tu / Lei / voi: add (informal), (formal) or (plural) where it reads naturally: after \"you\" (\"Are you (plural) ready?\"), at the end (\"Where do you live? (formal)\"), or on an imperative with no \"you\" (\"Come in (plural).\", \"Sit down, please. (formal)\"); each tag at most once, never (formal) with (informal).";
// a run of words that one of the unit's grammar points matches (its `match`): drills on that point repeat it by design,
// so the overuse rule leaves it alone ("da quanto tempo" in the six drills of "Da quanto (tempo)?")
function pointRun(S, id) {
  const res = COV.pointsOf(S.targets || {}).filter((p) => p.unit === id && isS(p.match)).map((p) => new RegExp(p.match, "i"));
  return (words) => res.some((re) => re.test(words));
}
// the drill gate of this pipeline: lib.js gate with this level's known words, the near-copy rule and the tag rule above
function drillGate(S, id, drills, R, others, u0) {
  const u = u0 || stagedUnit(S, id), Lg = ledgerOf(S), lex = lexFor(S, Lg, id, { whole: true });
  const old = asOld(u), level = { level: S.Lv, units: (S.staged.units || []).map(asOld) }, nextU = S.staged.units[S.staged.units.findIndex((y) => y.id === id) + 1];
  return L.gate({ unit: id, drills: drills.map((d) => { const y = Object.assign({}, d); delete y.base; delete y.also; delete y.kept; delete y.about; return y; }) },
    { unit: old, level, course: Object.assign({}, S.old, { [S.lv]: level }), others, next: nextU ? asOld(nextU) : null, lexicon: lex, near: drillCopy, hint: hintNext, nearPool: (x) => L.nearSources(x).filter(([, w]) => !/ table$/.test(w)), freeRun: pointRun(S, id) }, R);
}
// the drills of other rounds of this unit: completed sentence -> id
function otherDrills(S, id, R) { const m = new Map(); E.listFiles(S.P("practice"), new RegExp("^" + id + "\\.r\\d+\\.json$")).filter((y) => y !== id + ".r" + R + ".json").forEach((y) => readJ(S.P("practice", y)).forEach((i) => { if (i.kind === "drill") m.set(norm(L.fill(i.item.q, i.item.a)), i.id); })); return m; }
// what the unit's specification asks of the practice material, for the practice writer's packet: per grammar section the
// points to drill, the errors to offer as wrong options and what the section must not go into; the lines of the text parts
// that speak of questions, statements, fields, orders and tasks; the unit's counts line (the named matches, sorts, gap
// text and transformations). Without it the writer meets the counts and misses what each count was for.
function practiceAsks(md) {
  const ASK = /^- (?:Contrast points|Common errors|It must not go into|Points to drill|Typical errors)/i;
  const WORDS = /\b(?:drills?|match(?:es)?|sorts?|transformations?|fields?|true[- ]or[- ]false|statements?|questions?|order runs?|gaps?|task sets?)\b/i;
  const out = [];
  grammarParts(md).forEach((t) => { const ls = t.split("\n").filter((l) => ASK.test(l)); if (ls.length) out.push(t.split("\n")[0].replace(/^###\s*/, "**Section ") + "**\n\n" + ls.join("\n")); });
  ["Lexical fields", "Dialogue", "Transaction", "Reading", "Writing"].forEach((n) => { const t = part(md, n); if (!t) return; const ls = t.split("\n").filter((l) => /^(?:- |\d+\. )/.test(l) && WORDS.test(l)); if (ls.length) out.push("**" + t.split("\n")[0].replace(/^##\s*/, "") + "**\n\n" + ls.join("\n")); });
  const c = part(md, "Counts for this unit"); if (c) out.push("**Counts and the named tasks**\n\n" + c.split("\n").slice(1).join("\n").trim());
  if (!out.length) return "";
  return "## What the specification asks of the practice material\n\nThe counts above say how many; this says what for. Each point a section names is the answer of the number of drills it gives (where it gives none, of at least two); each error it names is a wrong option of at least one drill; the matches, sorts, gap text and transformations are the ones named here, each of the kind named; a form has the fields named, with every accepted answer listed. Where a line here and a count above disagree, the count above wins and you say so in your reply. Lines about parts you are not asked to write (the texts themselves, the vocabulary) are here only for what they say about questions, statements and tasks.\n\n" + out.join("\n\n") + "\n\n";
}
// today's drills for the unit's kept sections that this pipeline's gate would take (each with a placeholder reason)
function keptDrillsOk(S, id, R) {
  const kd = keptDrills(S, id); if (!kd.length) return { kept: [], left: 0 };
  const res = drillGate(S, id, kd.map((d) => Object.assign({}, d, { why: Object.fromEntries((d.options || []).filter((o) => o !== d.a).map((o) => [o, "kept"])) })), R, otherDrills(S, id, R));
  const kept = res.passed.map((p) => kd[Number(p.id.split(".d")[1]) - 1]);
  return { kept, left: kd.length - kept.length };
}
// the published levels below the staged one (A1 before a staged A2): every word and form in them is known
const lowerLevels = (S) => L.LEVELS.slice(0, L.LEVELS.indexOf(S.lv)).filter((l) => S.old[l]);
const lowerWordsMd = (S) => lowerLevels(S).map((l) => "All of " + l.toUpperCase() + " (published; every word and form in it is known, not only these headwords): " + uniq(S.old[l].units.flatMap((u) => u.vocab.map((v) => v[0]))).join(", ")).join("\n\n");
// the known words of a practice or fix packet: the levels below (as the core packet gives them), then this level's
// headwords unit by unit up to this one
function knownWordsMd(S, Lg, id) {
  const low = lowerWordsMd(S), mine = S.ids.slice(0, S.ids.indexOf(id) + 1).map((x) => x + ": " + unitWords(Lg, x).map((w) => w.it).join(", ")).join("\n");
  return "## Known words\n\n" + (low ? low + "\n\n" + S.Lv + ", every word of the earlier units and of this one (headwords up to this unit):\n\n" : "Headwords up to this unit:\n\n") + mine + "\n\n";
}
// the items of earlier rounds that were dropped, with why: at the practice gate (log/practice-<unit>.rN.json) and at the
// solve (log/solve-<unit>.rN.json); the item is the writer's own text, so it may be shown
function earlierDrops(S, id, R) {
  const rows = [];
  for (let r = 1; r < R; r++) [["practice", "the gate"], ["solve", "the solvers"]].forEach(([k, by]) => { const f = S.P("log", k + "-" + id + ".r" + r + ".json"); if (!exists(f)) return; const l = readJ(f); (Array.isArray(l) ? l : []).filter((d) => d && d.kind !== "note").forEach((d) => rows.push("- round " + r + ", dropped by " + by + " (" + d.kind + "): `" + JSON.stringify(d.item) + "`: " + [].concat(d.why || []).join("; "))); });
  return rows.length ? "## Dropped in earlier rounds (and why: do not write them again as they were)\n\n" + rows.slice(-60).join("\n") + "\n\n" : "";
}
// the part of a unit a practice text key names (dialogue, pratica, reading, realia N, listen N)
const holderOf = (u, k) => (k === "dialogue" ? u.dialogue : k === "pratica" ? u.pratica : k === "reading" ? u.reading : k.startsWith("realia") ? (u.realia || [])[Number(k.split(" ")[1])] : (u.listen || [])[Number(k.split(" ")[1])]);
// why earlier versions of a form's fields were dropped (the practice gate and the solvers), quoted when it is asked again
function formFaults(S, id, k) {
  const logs = E.listFiles(S.P("log"), new RegExp("^(practice|solve)-" + id + "\\.r\\d+\\.json$")).flatMap((f) => readJ(S.P("log", f)).filter((d) => d.kind === "form" && (d.text === undefined || d.text === k)).map((d) => d.id + ": " + [].concat(d.why).join("; ")));
  return logs.length ? "\n  Earlier versions were dropped; avoid what was said (a field whose answer could be written in more than one way needs those ways in `also`, or another field):\n" + logs.slice(-6).map((l) => "  - " + l).join("\n") : "";
}
function practicePrepare(S, id) {
  const R = S.round, u = stagedUnit(S, id); if (!u) stop(id + " is not merged yet (core merge " + id + ")");
  const Lg = ledgerOf(S), T = S.T(id), it = qlangIt(S, id), X = texts(u), acc = acceptedPractice(S, id);
  // what is there: the staged unit (practice merged) plus what was accepted and is not merged yet (never both)
  const recF = S.P("practice", "merged.json"), rec = exists(recF) ? readJ(recF) : {}, pend = acc.filter((x) => !rec[x.id]);
  const have = (k, f) => pend.filter((x) => x.kind === k && (!f || f(x))).length, hold = (k) => holderOf(u, k) || {};
  const me = S.P("packets", "practice", id + ".r" + R + ".md"), out = S.P("raw", "practice", id + ".r" + R + ".json");
  // what is still missing: practiceNeeds (tools/coverage.js, the rule coverage reports by) on the staged unit with the
  // items accepted and not merged yet; a writer is asked for a fifth more and one (more), for the drops
  const KC = countsOf(S, id), needs = COV.practiceNeeds(withPendingPractice(u, pend), T, S.targets), short = (n) => (n ? n.want - n.have : 0);
  const perSec = u.grammar.map((g, gi) => short(needs.find((n) => n.kind === "drill" && n.section === gi)));
  { // the unit's minimum beyond its sections' (none at A1): to the sections with the fewest drills
    const extra = short(needs.find((n) => n.kind === "drill" && n.section === undefined)) - perSec.reduce((a, b) => a + b, 0), cnt = u.grammar.map((g, gi) => (u.drills || []).filter((d) => d.g === gi).length + have("drill", (x) => x.item.g === gi) + perSec[gi]);
    for (let k = 0; k < extra && u.grammar.length; k++) { const gi = cnt.indexOf(Math.min(...cnt)); perSec[gi]++; cnt[gi]++; }
  }
  perSec.forEach((n, gi) => { perSec[gi] = more(n); });
  const tfAsk = needs.filter((n) => n.kind === "tf").map((n) => [n.text, more(short(n)), n.held ? " (of them at least " + (n.needFalse ? n.needFalse + " false" : n.needTrue + " true") + ": the statements kept on it are too often " + (n.needFalse ? "true" : "false") + ", and a text keeps 30-70% true)" : ""]);
  const qAsk = needs.filter((n) => n.kind === "question").map((n) => [n.text, more(short(n))]);
  const oAsk = (needs.find((n) => n.kind === "order") || { texts: [] }).texts;
  const tShort = (t) => short(needs.find((n) => n.kind === "task" && n.t === t)), tExtra = Math.max(0, short(needs.find((n) => n.kind === "task" && !n.t)) - ["match", "sort", "passage", "transform"].reduce((a, t) => a + tShort(t), 0));
  const tAsk = (t) => more(tShort(t) + (t === "transform" ? tExtra : 0));
  const fAsk = needs.filter((n) => n.kind === "form").map((n) => Number(n.text.split(" ")[1]));
  // a text named by its key and what it is, never a bare "<kind> <index>" (read as a count)
  const KIND = { dialogue: "the dialogue", pratica: "the transaction", reading: "the reading" };
  const named = (k) => "`" + k + "` (" + (KIND[k] || (k.startsWith("realia") ? "the everyday text of type " + hold(k).type : "the monologue")) + " titled \"" + X[k].title + "\")";
  const formAsk = fAsk.map((i) => "- forms: REQUIRED in this round: the fields of the form titled \"" + u.realia[i].title + "\" (everyday text `realia " + i + "`; its source text is under \"Texts with their line numbers\"), under the key `\"realia " + i + "\"` of `forms`: 3-12 fields, each [printed label, answer copied from the source, also?] (`also`: other ways of writing the same answer, never the answer again), for example `\"forms\": {\"realia " + i + "\": [[\"Cognome\", \"<the surname in the source>\"], [\"Data di nascita\", \"<as the source writes it>\", [\"<another way of writing it>\"]], ...]}`." + formFaults(S, id, "realia " + i));
  let md = "# Practice writer packet: unit " + id + " (" + S.Lv + "), round " + R + "\n\n## Your job\n\nYou write the practice items of one unit of an Italian course (" + S.Lv + ", adult learners, aimed at the CILS/CELI exams). Two other models will solve every item blind; an item is kept only if both find exactly your key. A doubtful item is simply dropped, so write only items you are sure of.\n\n" +
    "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer file.\n- Write `" + out + "` containing only the JSON described at the end.\n\n" +
    "## Rules\n\n- " + ORIGINALITY_RULE + "\n- Use only words and grammar of this unit and the earlier ones: the unit's own text below, and the words listed under \"Known words\". Natural, simple Italian; faithful English.\n" +
    "- Drills: one `___`, exactly 3 options with the answer among them, `en` the faithful English of the completed sentence, `g` the section (0-based), a one-line `why` for each wrong option. Where the gap is a form of a given word, give `base` (that word, shown in brackets) and `also` (other answers right when typed; never one of the options). Each wrong option must be plainly wrong in the slot. " + HINT_RULE + " At least a quarter of a section's drills have the contrast form as the answer. Spread the answers over the forms of the section's table: when you are asked for at least as many drills as the table has forms, each form is an answer at least once; when fewer, the most important forms first (those the unit's texts and examples use most, and the contrast forms). New sentences only, never one of the unit's.\n- Copies: " + DRILL_COPY_RULE + "\n" +
    "- True or false (`tf`): statements in Italian, [statement, true or false, English, proof]: the proof is the line index on a dialogue or transaction; on an everyday text one of its lines quoted whole as shown under \"Texts with their line numbers\" (a sign, a row such as `Caffè: 1,10` on a card or ticket or `Caffè | 1,10` on a table, a route), or three or more words quoted exactly; on any other text three or more words quoted exactly. A table's heading row (its column names) is not a row: a statement whose only proof is the heading is refused at the gate, so prove it by a row. 30-70% true; a false statement is plausible and plainly false by the text.\n" +
    "- Questions: " + (it ? "in Italian, with `en` (their English) and Italian options" : "in English, with English options, no `en`") + "; 3 options, `a` the right one (vary it), `evidence` words copied exactly from one line or sentence of the text (20+ characters, or a whole line or a whole sentence of a line, of any length), a `why` for each wrong option. Each turns on its own fact.\n" +
    "- `order`: runs [from, to] of 4-6 lines (on a reading: sentences) that have only one possible order.\n" +
    "- Tasks: `match` (4-6 pairs, kinds qa, halves, colloc, opposites, signs; no right side may fit another left side), `sort` (6-10 items, 2-3 bins, at least 2 per bin, each item in exactly one bin), `passage` (a short text with 4-6 `___` gaps, each `{a, options}` or typed `{a, base, also}`, and its English `en`), `transform` (how, from, a, also, en; `how` as below): only the keys shown in the example. A task or drill about the transaction itself (who says it, what is asked at the counter) carries `\"about\": \"pratica\"`: only then may it use the transaction's formula words. No other answer: leave `also` out.\n" +
    "- " + HOW_RULE + "\n- Transformations: choose sentences whose rewrite has one natural answer (a rewrite where a subject pronoun, a word order or a synonym could change is a poor item), and list in `also` every variant a careful solver could foresee (with or without the subject pronoun: `Quanti anni ha?` and `Lei quanti anni ha?`).\n" +
    "- Forms: for each everyday text of type form that has no fields yet, its `fields` [printed label, answer, also?] filled from its source (3-12 fields; every answer is in the source).\n- " + CLOCK_RULE + "\n- Straight apostrophes and quotes only.\n\n" +
    "## Counts to write\n\n" + (R > 1 ? "Write exactly what is listed here: a part marked 0 or \"none\" is left out of your answer; a part marked REQUIRED must be in it. What earlier rounds accepted is listed below.\n\n" : "") +
    u.grammar.map((g, gi) => "- Drills for section " + gi + " (" + g.h + (g.beyond ? ", beyond" : "") + "): " + perSec[gi]).join("\n") + "\n" +
    "- tf: " + (tfAsk.map(([k, n, why]) => n + " on " + named(k) + why).join(", ") || "none") + " (a text keeps 4-" + KC.tfText + ", 30-70% true; a text with fewer than 4 kept gets none)\n- questions: " + (qAsk.map(([k, n]) => n + " on " + named(k)).join(", ") || "none") + "\n" +
    "- order: " + (oAsk.length ? "one run on each of " + oAsk.map(named).join(", ") : "none") + "\n- tasks: " + tAsk("match") + " match, " + tAsk("sort") + " sort, " + tAsk("passage") + " passage, " + tAsk("transform") + " transform (fewer transforms where the unit has no such contrast)\n" +
    (formAsk.length ? formAsk.join("\n") : "- forms: none (every form has its fields)") + "\n\n";
  md += practiceAsks(S.md(id));
  md += "## The unit\n\n" + E.fence(js(Object.assign({}, u, { drills: undefined })), "js") + "\n\n## Texts with their line numbers\n\n" + Object.entries(X).map(([k, t]) => "### " + k + ": " + t.title + "\n\n" + E.fence(textShow(t), "text")).join("\n\n") + "\n\n";
  const KD = keptDrillsOk(S, id, R), kd = KD.kept;
  if (kd.length) md += "## Kept drills (today's course, for these sections; you may carry any of them over word for word, counted in the section; add a `why` for each wrong option)\n\n" + kd.map((d) => "- " + JSON.stringify(d)).join("\n") + "\n\n" + (KD.left ? "(" + KD.left + " more of today's drills for these sections are not shown: the gate would drop them.)\n\n" : "");
  md += knownWordsMd(S, Lg, id);
  if (acc.length) md += "## Accepted in earlier rounds (do not repeat)\n\n" + acc.map((x) => "- " + JSON.stringify(x.item)).join("\n") + "\n\n";
  md += earlierDrops(S, id, R);
  // the spare names' identities (cast.json, authoritative): the practice gate refuses a sentence that gives one of them
  // another nationality, origin, home or job
  { const cf = path.join(S.specs, "cast.json"), ids = exists(cf) ? (readJ(cf).identities || null) : null;
    if (ids) md += "## Spare names: one identity each\n\nA drill that names one of these people keeps the identity; a drill that needs a new nationality, city or job uses a name whose identity fits, or a name of the unused list (refused otherwise):\n\n" + Object.entries(ids.names || {}).map(([k, e]) => "- " + k + ": " + [e.nationalityEn, e.from ? "from " + e.from : "", e.lives ? "lives in " + e.lives : "", e.job ? "job " + [].concat(e.job).slice(0, 2).join("/") : "", e.studies ? "studies " + e.studies : "", e.surname ? "surname " + e.surname : ""].filter(Boolean).join("; ")).join("\n") + "\n\nUnused names: " + (ids.unused || []).join(", ") + "\n\n"; }
  md += "## Output format\n\n" + E.fence(JSON.stringify(Object.assign({}, PRACTICE_EXAMPLE, { unit: id }, it ? { questions: PRACTICE_QUESTIONS_IT } : {}), null, 1), "json") + "\n\nText keys: `dialogue`, `pratica`, `reading`, `realia N`, `listen N` (N counts from 0, as under \"Texts with their line numbers\": `realia 0` is the first everyday text, not a count). Leave out every part marked 0 or \"none\" above.\n";
  packet(me, md);
  NOTE(id + ": practice writer packet " + E.rel(me) + "; the answer goes to " + E.rel(out));
}
// validate.js's normalisation (an `also` equal to the key under it is refused there)
const vnorm = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[.,!?;:"«»()\[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
const practiceFile = (S, id, r) => S.P("practice", id + ".r" + r + ".json");
function acceptedPractice(S, id) { return E.listFiles(S.P("practice"), new RegExp("^" + id + "\\.acc\\.r\\d+\\.json$")).flatMap((f) => readJ(S.P("practice", f))); }
function practiceImport(S, id) {
  const R = S.round, u = stagedUnit(S, id); if (!u) stop(id + " is not merged yet");
  const f = S.P("raw", "practice", id + ".r" + R + ".json"), x = readJ(f, "the practice writer's answer"), Lg = ledgerOf(S), it = qlangIt(S, id), X = texts(u);
  if (!x || typeof x !== "object" || x.unit !== id) stop(E.rel(f) + ": want { \"unit\": \"" + id + "\", ... }");
  const bad = Object.keys(x).filter((k) => ["unit", "drills", "tf", "questions", "order", "tasks", "forms"].indexOf(k) < 0);
  if (bad.length) stop(E.rel(f) + ": unknown keys " + bad.join(", "));
  // a round already given to the solvers is not gated again: that would change what they saw (solve import refuses)
  const pfF = S.P("plants", "solve-" + id + ".r" + R + ".json");
  if (exists(pfF) && exists(practiceFile(S, id, R)) && readJ(pfF).sig === L.hash(JSON.stringify(readJ(practiceFile(S, id, R))))) stop(id + ".r" + R + ": its solve packets are made; importing it again would change what the solvers saw. What it would now let through is asked for again by the next round (practice prepare " + id + " --round " + (R + 1) + ")");
  const { passed, dropped } = practiceGate(S, id, x, R, u, { others: otherDrills(S, id, R) });
  E.write(practiceFile(S, id, R), passed); E.write(S.P("log", "practice-" + id + ".r" + R + ".json"), dropped);
  const by = (l) => KINDS_NEXT.map((k) => l.filter((y) => y.kind === k).length).join("/");
  NOTE(id + " round " + R + ": passed " + by(passed) + ", dropped " + by(dropped) + " (" + KINDS_NEXT.join("/") + "); " + E.rel(practiceFile(S, id, R)) + ", reasons in " + E.rel(S.P("log", "practice-" + id + ".r" + R + ".json")));
}
// The practice gate on a writer-shaped answer { drills, tf, questions, order, tasks, forms } for unit `u` (the staged unit,
// or the unit as a fix round would leave it): { passed, dropped }. Ids: <unit>.r<R>.<kind><n>, or opts.prefix + <kind><n>.
function practiceGate(S, id, x, R, u, opts) {
  opts = opts || {};
  const Lg = ledgerOf(S), it = qlangIt(S, id), X = texts(u);
  const lex = lexFor(S, Lg, id, { whole: true }), passed = [], dropped = [], seen = new Set();
  // drills: the gate of the other levels (lib.js), with this level's known words, near-copy rule and tag rule
  const res = drillGate(S, id, x.drills || [], R, opts.others || new Map(), u), FW = formulaWords(S, Lg, id);
  const did = (d) => (opts.prefix ? opts.prefix + "d" + d.id.slice(-2) : d.id);
  res.dropped.forEach((d) => dropped.push({ id: did(d), kind: "drill", item: d.item, why: d.why }));
  res.passed.forEach((d) => {
    // a drill marked `about: "pratica"` (about the transaction) may use its formula words
    const n = Number(d.id.slice(-2)) - 1, src = x.drills[n], why = [], fw = src.about === "pratica" ? [] : FW.filter((w) => words0(L.fill(d.q, d.a) + " " + d.options.join(" ")).includes(w));
    if (fw.length) why.push("words not known by this unit: " + fw.join(", ") + " (formula words of the transaction: only in items about it)");
    if (src.base !== undefined && (!isS(src.base) || /___|[()]/.test(src.base))) why.push("base must be a word");
    if (src.also !== undefined && (!Array.isArray(src.also) || !src.also.every(isS) || src.also.some((y) => norm(y) === norm(d.a) || d.options.some((o) => norm(o) === norm(y))))) why.push("also: other answers, never the answer or an option");
    const item = { q: d.q, a: d.a, options: d.options, en: d.en, g: d.g, why: d.why };
    if (isS(src.base)) item.base = src.base; if (Array.isArray(src.also) && src.also.length) item.also = src.also;
    (why.length ? dropped : passed).push(Object.assign({ id: did(d), kind: "drill", item }, why.length ? { why } : {}));
  });
  const idOf = (k, n) => (opts.prefix || id + ".r" + R + ".") + k + pad(n);
  const drop = (i, kind, item, why) => dropped.push({ id: i, kind, item, why: [].concat(why) });
  // the transaction's formula words are known only in items about the transaction
  const italianOk = (s, k) => { const own = k === "pratica" || /^realia/.test(String(k || "")); const un = unknownIn(lex, s).filter((w) => !(own && FW.includes(w))).concat(own ? [] : FW.filter((w) => words0(s).includes(w))); return un.length ? "words not known by this unit: " + un.join(", ") + (un.some((w) => FW.includes(w)) ? " (formula words of the transaction: only in items about it)" : "") : null; };
  // true or false
  let n = 0;
  for (const [k, list] of Object.entries(x.tf || {})) (Array.isArray(list) ? list : []).forEach((t) => {
    const i = idOf("t", ++n), tx = X[k], why = [];
    if (!tx) return drop(i, "tf", t, "no text " + k);
    if (!Array.isArray(t) || t.length !== 4 || !isS(t[0]) || typeof t[1] !== "boolean" || !isS(t[2])) return drop(i, "tf", t, "[Italian statement, true/false, English, proof]");
    const wholeLine = tx.realia && isS(t[3]) && rowsOf(tx.realia).includes(pnorm(t[3]));
    if (wholeLine) t = [t[0], t[1], t[2], storedProof(tx.realia, t[3])];
    if (wholeLine && !realiaText(tx.realia).includes(t[3])) why.push("the proof must be one row or line of the text (a table's head is not one)");
    if (tx.lines ? !(Number.isInteger(t[3]) && t[3] >= 0 && t[3] < tx.lines.length) : !(wholeLine || (isS(t[3]) && tx.text.includes(t[3]) && wc(t[3]) >= 3))) why.push("the proof is not " + (tx.lines ? "a line index" : tx.realia ? "one line of the text quoted whole, or three or more words of it" : "three or more words of the text"));
    const w = italianOk(t[0], k); if (w) why.push(w);
    if (seen.has("tf|" + k + "|" + norm(t[0]))) why.push("a statement twice"); seen.add("tf|" + k + "|" + norm(t[0]));
    if (why.length) return drop(i, "tf", t, why);
    passed.push({ id: i, kind: "tf", text: k, item: t });
  });
  n = 0;
  for (const [k, list] of Object.entries(x.questions || {})) (Array.isArray(list) ? list : []).forEach((q) => {
    const i = idOf("q", ++n), tx = X[k], why = [];
    if (!tx) return drop(i, "question", q, "no text " + k);
    if (!q || !isS(q.q) || !Array.isArray(q.options) || q.options.length !== 3 || !q.options.every(isS) || new Set(q.options.map(norm)).size !== 3 || ![0, 1, 2].includes(q.a)) return drop(i, "question", q, "{ q, options: 3 different, a }");
    const lang = L.langOf(q.q); if (lang !== (it ? "it" : "en")) why.push("the question must be in " + (it ? "Italian" : "English"));
    if (it && !isS(q.en)) why.push("en (its English) is required"); if (!it && q.en !== undefined) why.push("no en in a unit with questions in English");
    // short evidence is accepted when it is a whole line, or a whole sentence of a line ("Un tavolo per uno?"), of any length
    const ev = isS(q.evidence) ? q.evidence.trim() : "", whole = tx.lines ? tx.lines.flatMap((l) => [l[1]].concat(L.sentencesOf(l[1]))) : L.sentencesOf(tx.text);
    if (!ev || !(tx.lines ? tx.lines.some((l) => l[1].includes(ev)) : tx.text.includes(ev))) why.push("evidence is not a verbatim quote of the text");
    else if (ev.length < 20 && !whole.some((l) => l.trim() === ev)) why.push("evidence: 20+ characters or a whole line");
    if (!q.why || typeof q.why !== "object" || q.options.some((o, j) => j !== q.a && !isS(q.why[o]))) why.push("a why for each wrong option");
    if (it) { const w = italianOk(q.q + " " + q.options.join(" "), k); if (w) why.push(w); }
    if (seen.has("q|" + k + "|" + norm(q.q))) why.push("the same question twice"); seen.add("q|" + k + "|" + norm(q.q));
    if (why.length) return drop(i, "question", q, why);
    const item = { q: q.q, options: q.options, a: q.a, evidence: ev, why: q.why }; if (it) item.en = q.en;
    passed.push({ id: i, kind: "question", text: k, item });
  });
  n = 0;
  for (const [k, list] of Object.entries(x.order || {})) (Array.isArray(list) ? list : []).forEach((r) => {
    const i = idOf("o", ++n), tx = X[k];
    if (!tx || k.startsWith("realia") || k.startsWith("listen")) return drop(i, "order", r, "order only on the dialogue, the transaction or the reading");
    const items = tx.lines ? tx.lines.map((l) => l[1]) : V.textSentences(tx.text), why = [];
    if (!Array.isArray(r) || r.length !== 2 || !r.every(Number.isInteger) || r[0] < 0 || r[1] >= items.length || r[1] - r[0] < 3 || r[1] - r[0] > 5) why.push("[from, to] of 4-6 lines within the text");
    else if (new Set(items.slice(r[0], r[1] + 1).map(norm)).size !== r[1] - r[0] + 1) why.push("the same line twice");
    if (why.length) return drop(i, "order", r, why);
    passed.push({ id: i, kind: "order", text: k, item: r });
  });
  (Array.isArray(x.tasks) ? x.tasks : []).forEach((t0, j) => {
    const i = idOf("k", j + 1), why = [];
    // `about: "pratica"`: a task about the transaction (it may use its formula words; not stored). An empty `also` (or
    // one entry that is the key) is the writer saying "no other answer": left out, as the form fields' are
    let t = t0, about = null;
    if (t && typeof t === "object" && !Array.isArray(t)) {
      t = clone(t); about = t.about; delete t.about;
      const tidy = (o, key) => { if (!Array.isArray(o.also)) return; const al = o.also.filter((y) => !(isS(y) && (!y.trim() || vnorm(y) === vnorm(key)))); if (al.length !== o.also.length || !al.length) dropped.push({ id: i, kind: "note", item: o.also, why: ["an empty also, or one that is the answer, left out; the task kept"] }); if (al.length) o.also = al; else delete o.also; };
      if (t.t === "transform") tidy(t, t.a);
      if (t.t === "passage" && Array.isArray(t.gaps)) t.gaps.forEach((g) => { if (g && typeof g === "object") tidy(g, g.a); });
    }
    if (about !== null && about !== undefined && about !== "pratica") why.push("about: only \"pratica\" (a task about the transaction)");
    V.checkFormats({ tasks: [t] }, (m) => why.push(m));
    if (!why.length) {
      const it2 = t.t === "match" ? t.pairs.flat().filter((s) => t.kind !== "signs" || t.pairs.some((p) => p[0] === s)) : t.t === "sort" ? t.items.map((y) => y[0]).concat(t.binsIt ? t.bins : []) : t.t === "passage" ? [t.gaps.reduce((s, g) => s.replace("___", g.a), t.text)] : [t.from, t.a].concat(t.also || []);
      const w = italianOk(it2.join(" . "), about === "pratica" ? "pratica" : undefined); if (w) why.push(w);
    }
    if (why.length) return drop(i, "task", t0, why);
    passed.push({ id: i, kind: "task", item: t });
  });
  n = 0;
  for (let [k, fields] of Object.entries(x.forms || {})) {
    const i = idOf("f", ++n), tx = X[k], why = [];
    if (!tx || !tx.realia || tx.realia.type !== "form") { drop(i, "form", fields, "no form " + k); continue; }
    // an `also` that is the key once normalised is left out (noted), the form kept
    if (Array.isArray(fields)) fields = fields.map((f) => { if (!Array.isArray(f) || !Array.isArray(f[2]) || !isS(f[1])) return f; const al = f[2].filter((y) => vnorm(y) !== vnorm(f[1])); if (al.length === f[2].length) return f; dropped.push({ id: i, kind: "note", item: f, why: ["the also of " + JSON.stringify(f[0]) + " repeated the answer: that also left out, the form kept"] }); return al.length ? [f[0], f[1], al] : [f[0], f[1]]; });
    V.checkPractice({ realia: [Object.assign({}, tx.realia, { fields })] }, (m) => why.push(m));
    if (why.length) { drop(i, "form", fields, why); continue; }
    passed.push({ id: i, kind: "form", text: k, item: fields });
  }
  // the spare names' identities (cast.json, authoritative): an item that gives one of them another nationality, origin,
  // home or job is dropped; a form's accepted answers agree in gender with its person
  { const cf = path.join(S.specs, "cast.json"), CAST = require("./cast.js"), sheet = exists(cf) ? CAST.loadCast(cf) : null;
    if (sheet && sheet.identities) for (let j = passed.length - 1; j >= 0; j--) { const y = passed[j];
      const why = y.kind === "drill" || y.kind === "tf" || y.kind === "task" ? CAST.pieceClashes(sheet, y.kind, null, y.item).map((c) => "the spare names' identities (cast.json): " + c.detail + ": use a name whose identity fits, or a name of the unused list") : [];
      if (y.kind === "form" && X[y.text] && X[y.text].realia) CAST.formGender(sheet, Object.assign({}, X[y.text].realia, { fields: y.item })).forEach((b) => why.push("field " + b.label + ": " + b.why));
      if (why.length) { passed.splice(j, 1); dropped.push({ id: y.id, kind: y.kind, item: y.item, why: [...new Set(why)] }); } } }
  return { passed, dropped };
}

/* ------------------------------------------------------------ solve: two blind solvers */
// Hand-written traps of every kind: tools/content/traps/next-<level>.json, a list of
//   { kind: "drill", q, a, options, en, must }                       (choice; must as traps/<level>.json)
//   { kind: "open", q, base, en, a, also? }                          (a typed gap with a second right answer)
//   { kind: "match"|"sort"|"transform", task }                       (two possible partners / bins, or an English that does not fit the key)
//   { kind: "order", lines: [...], key: [indices] }                  (more than one possible order)
//   { kind: "tf", text: "..." | lines: [[sp, it]], item: [statement, key, en, proof] }   (keyed the wrong way)
//   { kind: "question", text, item: { q, options, a, en? } }         (no option right)
//   { kind: "form", source, fields }                                 (a field's key not what the source says)
function solveTraps(S) {
  const f = path.join(E.ROOT, "tools", "content", "traps", "next-" + S.lv + ".json"), g = path.join(E.ROOT, "tools", "content", "traps", S.lv + ".json");
  return (exists(f) ? readJ(f) : []).concat(exists(g) ? readJ(g).filter((t) => t.kind === "drills").map((t) => Object.assign({}, t, { kind: "drill" })) : [], madeTraps(S));
}
// Plants made by rule from today's course (deterministic, so that a recorded round still knows them): an order run of four
// vocabulary examples of four different units (no one order: caught as ambiguous), and a reading question of today's
// course whose right option is replaced by a wrong option of another question (no option right). The packet's seed
// picks among them and the traps file, so packets do not all show the same plants.
function madeTraps(S) {
  const units = Object.values(S.old).flatMap((m) => m.units), out = [];
  const ex = units.map((u) => (u.vocab || []).map((v) => v[2]).find((t) => isS(t) && wc(t) >= 4 && wc(t) <= 9 && !/[?]/.test(t))).filter(Boolean);
  for (let i = 0; i + 15 < ex.length && out.length < 8; i += 2) { const lines = [ex[i], ex[i + 5], ex[i + 10], ex[i + 15]]; if (new Set(lines.map(norm)).size === 4) out.push({ kind: "order", lines, key: [0, 1, 2, 3], made: true }); }
  const qs = units.filter((u) => u.reading && isS(u.reading.text) && (u.reading.questions || []).length >= 2 && (u.reading.questions || []).every((q) => Array.isArray(q.options) && q.options.length === 3 && Number.isInteger(q.a)));
  qs.slice(0, 40).forEach((u, n) => { if (out.filter((t) => t.kind === "question").length >= 8 || n % 3) return; const q = u.reading.questions[0], o = qs[(n + 7) % qs.length].reading.questions[1], wrong = o.options.find((y, j) => j !== o.a && q.options.every((z) => norm(z) !== norm(y)));
    if (!wrong) return; const opts = q.options.map((y, j) => (j === q.a ? wrong : y)); out.push({ kind: "question", text: u.reading.text, item: { q: q.q, options: opts, a: q.a === 0 ? 1 : 0 }, made: true }); });
  return out;
}
const OPEN_KINDS = ["open", "transform", "form"];
function solveViews(S, u, items) {
  // every item as the solvers see it: { kind (view), real id or plant, open: bool, ... }
  const X = texts(u), views = [];
  items.forEach((x) => {
    // an exercise about a text is never shown without it (a question would lose its text, an order run would crash)
    if (["tf", "question", "order", "form"].indexOf(x.kind) >= 0 && !X[x.text]) stop(x.id + " (" + x.kind + ") points at text " + JSON.stringify(x.text) + ", which unit " + (u.id || "") + " does not have");
    // a drill on a grammar point of the parity floor (named by the fix round, or matching a point's rule): the solvers say
    // whether its gap tests the point (a drill added for the point is kept only when both say yes)
    if (x.kind === "drill") { const pt = x.point || (COV.pointsOf(S.targets || {}).filter((p) => p.unit === u.id && COV.onPoint(x.item, p, null, { nouns: COV.nounsOf(u) }))[0]); views.push(Object.assign({ view: "drill", ref: x.id, item: x.item }, pt ? { point: { id: pt.id, label: pt.label }, pointNeeded: !!x.point } : {})); if (x.item.base) views.push({ view: "open", ref: x.id, item: x.item }); }
    else if (x.kind === "tf") views.push({ view: "tf", ref: x.id, item: x.item, text: x.text, tx: X[x.text] });
    else if (x.kind === "question") views.push({ view: "question", ref: x.id, item: x.item, text: x.text, tx: X[x.text] });
    else if (x.kind === "order") views.push({ view: "order", ref: x.id, item: x.item, text: x.text, tx: X[x.text] });
    else if (x.kind === "form") views.push({ view: "form", ref: x.id, item: x.item, tx: X[x.text] });
    else if (x.kind === "task") { const t = x.item.t; views.push({ view: t === "transform" ? "transform" : t, ref: x.id, item: x.item }); }
  });
  return views;
}
function trapViews(S, views, seed) {
  const traps = solveTraps(S), r = rngOf("solve-plants|" + seed), pick = (a) => a[Math.floor(r() * a.length)], out = [];
  const want = uniq(views.map((v) => v.view)), map = { drill: "drill", open: "open", match: "match", sort: "sort", order: "order", transform: "transform", tf: "tf", question: "question", form: "form", passage: null };
  want.forEach((k) => {
    const pool = traps.filter((t) => t.kind === map[k]); if (!pool.length) return;
    // a packet takes its plant by its own seed, from the traps file and the plants made from today's course
    out.push(trapView(k, pick(pool)));
  });
  return out;
}
function trapView(k, t) {
  if (k === "drill") return { view: "drill", plant: true, item: { q: t.q, a: t.a, options: t.options, en: t.en }, must: t.must || "any" };
  if (k === "open") return { view: "open", plant: true, item: { q: t.q, a: t.a, base: t.base, en: t.en, also: t.also } };
  if (k === "match" || k === "sort" || k === "transform") return { view: k, plant: true, item: t.task };
  if (k === "order") return { view: "order", plant: true, item: [0, t.lines.length - 1], tx: { lines: t.lines.map((l) => (Array.isArray(l) ? l : ["", l])), title: "" }, key: t.key };
  if (k === "tf") return { view: "tf", plant: true, item: t.item, tx: t.lines ? { lines: t.lines, title: t.title || "" } : { text: t.text, title: t.title || "" } };
  if (k === "question") return { view: "question", plant: true, item: t.item, tx: t.lines ? { lines: t.lines, title: t.title || "" } : { text: t.text, title: t.title || "" } };
  if (k === "form") return { view: "form", plant: true, item: t.fields, tx: { realia: { source: t.source, fields: t.fields } } };
  return null;
}
// a plant as recorded in a solve round, compared with today's traps: one taken out of the traps file since (judged not
// plainly wrong) no longer counts for or against a solver
const plantSig = (v) => JSON.stringify([v.view, v.item, v.tx ? v.tx.lines || v.tx.text || (v.tx.realia || {}).source || null : null, v.key || null]);
const currentPlants = (S) => new Set(solveTraps(S).map((t) => trapView(t.kind, t)).filter(Boolean).map(plantSig));
// what a solver is shown, and the letters it uses
const letters = (s) => LET[s].split("");
const orderShown = (v, s, alias) => L.shuffled(range(v.item[0], v.item[1]), "order|" + s + "|" + alias);
const range = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
function showView(v, s, alias) {
  const it = v.item, L2 = letters(s);
  if (v.view === "drill") return it.q + "\n\nEnglish: " + it.en + "\n\n" + L.solverOptions(Object.assign({ id: alias, kind: "drills" }, it), s).map((o) => "  " + o.letter + ") " + o.text).join("\n") + (v.point ? "\n\nGrammar point: **" + v.point.label + "**. Answer `point`: `yes` if choosing the right option over the others turns on this point, `no` if the gap tests something else (vocabulary, another form) or the point is only in the words around the gap." : "");
  if (v.view === "open") return it.q.replace("___", "___ (" + it.base + ")") + "\n\nEnglish: " + it.en;
  // the solver is told what the learner is told (HOW_SAYS, as js/exercises.js): "past" is the passato prossimo, so a solver
  // does not also offer the passato remoto, which is right Italian for a life but is not what the task asks
  if (v.view === "transform") return "Rewrite (" + it.how + ": " + (HOW_SAYS[it.how] || it.how) + "): " + it.from + "\n\nEnglish of the answer: " + it.en;
  if (v.view === "form") return "Text:\n\n" + v.tx.realia.source + "\n\nFields:\n" + it.map((f, j) => "  " + (j + 1) + ". " + f[0]).join("\n");
  if (v.view === "tf") return "Statement: " + it[0];
  if (v.view === "question") return it.q + "\n\n" + L.solverOptions(Object.assign({ id: alias, kind: "dialogueQuestions" }, it), s).map((o) => "  " + o.letter + ") " + o.text).join("\n");
  if (v.view === "order") { const lines = v.tx.lines ? v.tx.lines.map((l) => (l[0] ? l[0] + ": " : "") + l[1]) : V.textSentences(v.tx.text); return "Put these in their order:\n" + orderShown(v, s, alias).map((i, j) => "  " + L2[j].toLowerCase() + ") " + lines[i]).join("\n"); }
  if (v.view === "match") { const right = L.shuffled(it.pairs.map((p, j) => j), "match|" + s + "|" + alias); return "Left:\n" + it.pairs.map((p, j) => "  " + (j + 1) + ". " + p[0]).join("\n") + "\n\nRight:\n" + right.map((j, k) => "  " + L2[k] + ") " + it.pairs[j][1]).join("\n"); }
  if (v.view === "sort") return it.ask + "\n\nBins: " + it.bins.map((b, j) => (j + 1) + " = " + b).join(", ") + "\n\nItems:\n" + it.items.map((y, j) => "  " + (j + 1) + ". " + y[0]).join("\n");
  if (v.view === "passage") return (it.title ? it.title + "\n\n" : "") + it.text.split("___").map((p, j, a) => p + (j < a.length - 1 ? "[" + (j + 1) + "]" : "")).join("") + "\n\n" + it.gaps.map((g, j) => "  [" + (j + 1) + "] " + (g.options ? "options: " + g.options.join(" / ") : "type the form of: " + g.base)).join("\n");
  return "";
}
// What every field value of a solver's answer means, and a worked answer for each kind of item in the packet
function solveFields(s, kinds) {
  const Ls = (L.LETTERS || {})[s] || letters(s), A = Ls[0], B = Ls[1], C = Ls[2];
  let t = "### What each value means\n\n" +
    "- `pick`: the letter of the right option; `null` when no option is right (then say why in `note`).\n" +
    "- `others`: one entry for every option you did not pick: `{\"v\": \"wrong\", \"because\": ...}` (it is wrong), `{\"v\": \"possible\"}` (it could also be right), `{\"v\": \"unsure\"}` (you cannot tell).\n" +
    "- `because` on a gap sentence (drill): `form` (not a real Italian word form, or misspelt), `grammar` (a real form, but wrong in this slot: person, number, gender, tense, preposition), `english` (it would fit the Italian, but not the English shown).\n" +
    "- `because` on a question: `text` (the text says otherwise: it rules the option out), `absent` (the text does not say it at all: the option may be true, but nothing in the text supports it).\n" +
    "- `natural`: `yes` if the completed Italian is what a native speaker would say, `no` if not, `unsure`. `faithful` (drills): `yes` if the English translates the completed Italian faithfully (meaning, person, tense, formality), `no`, `unsure`.\n" +
    "- `answer` (true or false): `true`, `false`, or `null` when the text does not decide it; `proof`: the line number on a numbered text, else the words of the text that decide it, copied exactly.\n" +
    "- `ambiguous` (order, match): `true` if more than one answer is possible. `unsure` (sort): the numbers of the items that could also go in another bin (`[]` if none).\n" +
    "- `typed`: your answer as you would type it; `others`: every other answer that is also right (`[]` if none). `fields` (forms): field number -> the value you would write.\n" +
    "- `note`: free text, may be empty. Use exactly these words: a value that is not one of them makes that one item count as not solved (the rest of your answer is still read).\n\n### Worked answers (examples only, not items of this packet)\n\n";
  const ex = {
    drill: ["Lui ___ a Roma. English: He lives in Rome. " + A + ") abito " + B + ") abita " + C + ") abiti", { id: "ex-1", pick: B, others: { [A]: { v: "wrong", because: "grammar" }, [C]: { v: "wrong", because: "grammar" } }, natural: "yes", faithful: "yes", note: "" }],
    question: ["Text: \"Paola abita a Bologna e lavora in una libreria.\" Where does Paola work? " + A + ") In a bookshop " + B + ") In a bar " + C + ") With her sister", { id: "ex-2", pick: A, others: { [B]: { v: "wrong", because: "text" }, [C]: { v: "wrong", because: "absent" } }, natural: "yes", note: "" }],
    tf: ["Text: 0. Paola: Io prendo un caffè. 1. Luigi: Io un tè, grazie. Statement: Luigi prende un caffè.", { id: "ex-3", answer: false, proof: 1, natural: "yes", note: "" }],
    order: ["Put these in their order: a) Grazie, arrivederci. b) Buongiorno, mi dica. c) Vorrei un caffè. d) Ecco il caffè.", { id: "ex-4", order: ["b", "c", "d", "a"], ambiguous: false, note: "" }],
    match: ["Left: 1. Come ti chiami? 2. Di dove sei? Right: " + A + ") Sono di Roma. " + B + ") Mi chiamo Luca.", { id: "ex-5", pairs: { 1: B, 2: A }, ambiguous: false, note: "" }],
    sort: ["Bins: 1 = food, 2 = drink. Items: 1. il pane 2. l'acqua 3. la pizza", { id: "ex-6", bins: { 1: 1, 2: 2, 3: 1 }, unsure: [], note: "" }],
    passage: ["Paola [1] a Bologna e [2] in una libreria. [1] type the form of: abitare [2] options: lavora / lavori / lavoro", { id: "ex-7", gaps: ["abita", "lavora"], note: "" }],
    open: ["Noi ___ (abitare) a Bologna. English: We live in Bologna.", { id: "ex-8", typed: "abitiamo", others: [], note: "" }],
    transform: ["Rewrite (formal): Come ti chiami? English of the answer: What's your name? (formal)", { id: "ex-9", typed: "Come si chiama?", others: ["Lei come si chiama?"], note: "" }],
    form: ["Text: Mi chiamo Carla Rossi. Abito a Torino. Fields: 1. Cognome 2. Città", { id: "ex-10", fields: { 1: "Rossi", 2: "Torino" }, note: "" }],
  };
  kinds.forEach((k) => { if (ex[k]) t += "- " + k + ": " + ex[k][0] + "\n  " + JSON.stringify(ex[k][1]) + "\n"; });
  return t.trimEnd();
}
function solvePrepare(S, id) {
  const R = S.round, u = stagedUnit(S, id); if (!u) stop(id + " is not merged yet");
  const items = readJ(practiceFile(S, id, R), "the gated practice items (run practice import)");
  solvePackets(S, u, items, id + ".r" + R);
}
// the two solvers' packets for `items` (gated practice items { id, kind, text?, item }) on unit `u`, under `name`
function solvePackets(S, u, items, name) {
  const views = solveViews(S, u, items), plants = trapViews(S, views, name), aliases = {};
  for (const s of SOLVERS) {
    aliases[s] = {};
    const all = L.shuffled(views.map((v) => ({ v })).concat(plants.map((p, n) => ({ v: p, plant: n }))), "solve|" + s + "|" + name);
    const open = all.filter((x) => OPEN_KINDS.indexOf(x.v.view) >= 0), main = all.filter((x) => OPEN_KINDS.indexOf(x.v.view) < 0);
    const parts = [["open", open], ["main", main]].filter(([, l]) => l.length);
    let k = 0;
    for (const [which, list] of parts) {
      const me = S.P("packets", "solve", s, name + (which === "open" ? ".open" : "") + ".md"), out = S.P("raw", "solve", s, name + (which === "open" ? ".open" : "") + ".json");
      let md = "# Solve blind: " + name + (which === "open" ? ", typed answers" : "") + " (" + S.Lv + ")\n\n## Instructions\n\nThese are exercises for adult learners of Italian (" + S.Lv + "). Solve each as a careful native speaker and teacher would. Nobody has checked them: some are wrong. Never rewrite an exercise: you answer and judge.\n\n" +
        "Some items here are known to be faulty and are there to check the checking: an answer that goes along with one of them (that takes its key, or calls its faulty sentence natural or its wrong English faithful) sets your whole answer aside. So for every item work out your own answer first, from the sentence, its English and its text alone, and only then read the options, the order, the pairs or the bins; judge `natural` on the whole completed sentence, the words outside the gap included, and `faithful` on the whole English. For a true or false, find the sentence of the text that decides it: that sentence, not the statement's wording or what is likely, decides the answer, and with no such sentence the answer is `null`.\n\n" +
        "When you hesitate, say so (`unsure`, `possible`, `ambiguous`, a second answer): a good item dropped costs nothing, a bad item kept reaches learners.\n\n" +
        "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer.\n" +
        (which === "open" ? "- Answer from this packet alone, before and without any other packet of this unit.\n" : "") +
        "- Write `" + out + "` containing only a JSON list, one entry per item (" + list.length + " items). Shapes (values are placeholders):\n\n";
      const shapes = {
        drill: '{"id": "<id>", "pick": "<letter>", "others": {"<letter>": {"v": "wrong", "because": "<form|grammar|english>"}, "<letter>": {"v": "possible"}}, "natural": "<yes|no|unsure>", "faithful": "<yes|no|unsure>", "note": ""}',
        question: '{"id": "<id>", "pick": "<letter>", "others": {"<letter>": {"v": "wrong", "because": "<text|absent>"}, "<letter>": {"v": "unsure"}}, "natural": "<yes|no|unsure>", "note": ""}',
        tf: '{"id": "<id>", "answer": <true|false|null>, "proof": <line number, or the words of the text that decide it>, "natural": "<yes|no|unsure>", "note": ""}',
        order: '{"id": "<id>", "order": ["<letter>", "<letter>", ...], "ambiguous": <true|false>, "note": ""}',
        match: '{"id": "<id>", "pairs": {"1": "<letter>", "2": "<letter>", ...}, "ambiguous": <true|false>, "note": ""}',
        sort: '{"id": "<id>", "bins": {"1": <bin number>, "2": <bin number>, ...}, "unsure": [<item numbers>], "note": ""}',
        passage: '{"id": "<id>", "gaps": ["<answer of gap 1>", ...], "note": ""}',
        open: '{"id": "<id>", "typed": "<the word or words that fill the gap>", "others": ["<any other answer also right>"], "note": ""}',
        transform: '{"id": "<id>", "typed": "<the whole rewritten sentence>", "others": ["<any other right rewrite>"], "note": ""}',
        form: '{"id": "<id>", "fields": {"1": "<value>", ...}, "note": ""}',
      };
      if (list.some((x) => x.v.point)) shapes.drill = shapes.drill.replace(', "note": ""}', ', "point": "<yes|no: only where the item names a grammar point>", "note": ""}');
      md += E.fence("[" + uniq(list.map((x) => x.v.view)).map((v) => shapes[v]).join(",\n ") + "]", "json") + "\n\n" + solveFields(s, uniq(list.map((x) => x.v.view))) + "\n\n";
      md += "- Choice items: `pick` the right option; for every other option `wrong` (with `because`), `possible` (could also be right) or `unsure`; `natural` yes only if the completed Italian is natural; `faithful` yes only if the English translates it faithfully. No option right: `pick` null and a `note`.\n" +
        "- True or false: answer from the text alone and give the proof (the line number on a numbered text, else words copied from the text); `null` if the text does not decide it.\n" +
        "- Order: the letters in the one right order; `ambiguous` true if more than one order is possible.\n- Match: pair every left number with a right letter; `ambiguous` true if a right side also fits another left side.\n- Sort: a bin for every item; list in `unsure` every item that could go in another bin.\n" +
        "- Typed answers: write the answer, and in `others` every other answer that would also be right (empty if none).\n\n## Items\n\n";
      // the texts true-or-false statements and questions are about, each once, then the items
      const label = new Map();
      list.forEach((x) => { const v = x.v; if (v.tx && (v.view === "tf" || v.view === "question") && !label.has(v.tx)) label.set(v.tx, "T" + (label.size + 1)); });
      if (label.size) md += [...label].map(([tx, l]) => "### Text " + l + (tx.title ? ": " + tx.title : "") + (tx.lines ? " (lines numbered from 0)" : "") + "\n\n" + E.fence(textShow(tx), "text")).join("\n\n") + "\n\n## Exercises\n\n";
      list.forEach((x) => {
        const alias = s + "-" + pad(++k, 3), v = x.v;
        aliases[s][alias] = x.plant !== undefined ? { plant: x.plant } : { ref: v.ref, view: v.view };
        md += "### " + alias + " (" + v.view + ")\n\n" + ((v.view === "tf" || v.view === "question") && label.has(v.tx) ? "On text " + label.get(v.tx) + ".\n\n" : "") + showView(v, s, alias) + "\n\n";
      });
      packet(me, md + "End: " + list.length + " items.\n");
    }
  }
  E.write(S.P("plants", "solve-" + name + ".json"), { aliases, plants, sig: L.hash(JSON.stringify(items)) });
  // which packets exist this round (an orchestrator launches a solver only for a packet that is there)
  const all = views.concat(plants), hasOpen = all.some((v) => OPEN_KINDS.indexOf(v.view) >= 0), hasMain = all.some((v) => OPEN_KINDS.indexOf(v.view) < 0);
  const which = hasOpen && hasMain ? "[.open].md; answers to " + E.rel(S.P("raw", "solve")) + "/{s1,s2}/" + name + "[.open].json. Each solver: the .open packet first (a fresh run), then the main one"
    : (hasOpen ? ".open.md; answers to " + E.rel(S.P("raw", "solve")) + "/{s1,s2}/" + name + ".open.json. ONLY THE OPEN PACKET this round (no main packet: launch one run per solver)" : ".md; answers to " + E.rel(S.P("raw", "solve")) + "/{s1,s2}/" + name + ".json. ONLY THE MAIN PACKET this round (no .open packet: launch one run per solver)");
  NOTE(views.length + " items (" + plants.length + " planted) for solvers " + SOLVERS.join(", ") + ": " + E.rel(S.P("packets", "solve")) + "/{s1,s2}/" + name + which + "; s1 and s2 different models.");
}
const eqAns = (a, b) => norm(a) === norm(b);
// The variant rule of solve import. A solver's typed answer that differs from the key (or an `also`) only by (c) case and
// punctuation (eqAns), (b) e-mail written email, and, on a transformation, (a) one subject pronoun added or removed at the
// start or directly after an initial question word, or (d) exactly the same words in another order ("Ci sono due musei
// in centro." for "In centro ci sono due musei."), counts as the key; it is then added to the item's `also`.
const PRONOUNS = new Set(["io", "tu", "lui", "lei", "noi", "voi", "loro"]);
const QWORDS = new Set(["che", "chi", "cosa", "come", "dove", "quando", "perché", "perche", "quale", "quali", "qual", "quanto", "quanta", "quanti", "quante"]);
const variantWords = (s) => norm(s).replace(/\be-mail\b/g, "email").split(" ").filter(Boolean);
// the word lists made by taking one subject pronoun out at the start or right after an initial question word
const lessOne = (w) => [w[0] && PRONOUNS.has(w[0]) ? w.slice(1) : null, w[1] && QWORDS.has(w[0]) && PRONOUNS.has(w[1]) ? [w[0]].concat(w.slice(2)) : null].filter(Boolean);
function isVariant(a, key, transform) {
  const A = variantWords(a), K = variantWords(key), eq = (x, y) => x.join(" ") === y.join(" ");
  if (eq(A, K)) return true;
  if (!transform) return false;
  if (eq(A.slice().sort(), K.slice().sort())) return true; // the same words (as a multiset) in another order
  return lessOne(A).some((x) => eq(x, K)) || lessOne(K).some((x) => eq(x, A));
}
// The lines of a numbered text a true-or-false proof names: its number (also as text), or its words quoted: the whole
// line (with or without the speaker) or two or more words of it, compared normalised. A quote found in several lines
// names them all; it agrees with the key when the key's line is one of them.
function lineProof(lines, proof) {
  if (Number.isInteger(proof)) return [proof];
  const p = pnorm(proof); if (!p) return [];
  if (/^\d+$/.test(p)) return [Number(p)];
  const at = (l) => [pnorm(l[1]), pnorm(l[0] + " " + l[1])];
  const whole = lines.map((l, j) => (at(l).includes(p) ? j : -1)).filter((j) => j >= 0);
  if (whole.length || p.split(" ").length < 2) return whole;
  return lines.map((l, j) => ((" " + at(l)[0] + " ").includes(" " + p + " ") ? j : -1)).filter((j) => j >= 0);
}
// Form fields at solve: an answer that differs from the key only by the ending of the same word (spagnola / spagnolo) or
// by being a longer or shorter run of the same words (A1 / italiano A1) shows the field is ambiguous ("soft"): the field
// is left out of the form if 3 or more fields to fill remain, else the form is dropped and asked again. Any other
// difference drops the form.
function softField(a, keys) {
  const A = pnorm(a).split(" ").filter(Boolean); if (!A.length) return false;
  return keys.some((k) => {
    const K = pnorm(k).split(" ").filter(Boolean); if (!K.length) return false;
    if (A.length === K.length && A.every((w, i) => w === K[i] || (w.length >= 4 && K[i].length >= 4 && /[aeio]$/.test(w) && /[aeio]$/.test(K[i]) && w.slice(0, -1) === K[i].slice(0, -1)))) return true;
    const [sh, lo] = A.length < K.length ? [A, K] : [K, A];
    return sh.length < lo.length && (" " + lo.join(" ") + " ").includes(" " + sh.join(" ") + " ");
  });
}
// one solver's verdict on one view: { ok: bool, why: [] , typedOk?: bool }
function judgeView(v, x, s, alias, add) {
  const it = v.item, why = [];
  if (v.view === "drill" || v.view === "question") {
    const kind = v.view === "drill" ? "drills" : "dialogueQuestions", sh = Object.assign({ id: alias, kind }, it);
    L.judge(sh, { [s]: x }).forEach((w) => why.push(w));
    if (v.point) { if (Array.isArray(add)) add.push({ pointVerdict: { solver: s, point: v.point.id, v: x.point === "yes" ? "yes" : "no" } }); if (v.pointNeeded && x.point !== "yes") why.push(s + ": the gap does not test the point \"" + v.point.label + "\""); }
    return why;
  }
  if (v.view === "tf") {
    if (x.answer !== it[1]) why.push(s + " answered " + x.answer + ", the key is " + it[1]);
    if (x.natural !== "yes") why.push(s + ": natural " + x.natural);
    const tx = v.tx;
    // the right answer with another proof: noted, the key's proof kept (a solver may find the statement decided by another
    // line too); only a wrong or missing answer, or "not natural", drops the statement. A plant is still caught by it.
    const other = (m) => { if (Array.isArray(add)) add.push({ proofNote: m }); else why.push(m); };
    if (tx && tx.lines) { if (!lineProof(tx.lines, x.proof).includes(it[3])) other(s + " cited line " + x.proof + ", the key line is " + it[3]); }
    else if (tx && tx.realia) { const key = proofRows(tx.realia, it[3]), got = proofRows(tx.realia, String(x.proof == null ? "" : x.proof)); if (!got.some((l) => key.includes(l)) && !pnorm(x.proof).includes(pnorm(it[3]))) other(s + " cited other words than the key's line"); }
    else if (tx) { const sent = (tx.text || "").split(/\n+/).flatMap(L.sentencesOf).find((y) => y.includes(it[3])) || it[3]; if (!isS(String(x.proof)) || !(sent.includes(String(x.proof)) || String(x.proof).includes(it[3]))) other(s + " cited other words than the key's line"); }
    return why;
  }
  if (v.view === "order") { const shown = orderShown(v, s, alias), L2 = letters(s).map((c) => c.toLowerCase()), got = (x.order || []).map((c) => shown[L2.indexOf(String(c).toLowerCase())]); const key = v.key || range(it[0], it[1]); if (!same(got, key)) why.push(s + " rebuilt another order"); if (x.ambiguous) why.push(s + ": more than one order possible"); return why; }
  if (v.view === "match") { const right = L.shuffled(it.pairs.map((p, j) => j), "match|" + s + "|" + alias), L2 = letters(s); it.pairs.forEach((p, j) => { if (right[L2.indexOf(String((x.pairs || {})[j + 1]))] !== j) why.push(s + " paired " + (j + 1) + " otherwise"); }); if (x.ambiguous) why.push(s + ": ambiguous"); return why; }
  if (v.view === "sort") { it.items.forEach((y, j) => { if (Number((x.bins || {})[j + 1]) !== y[1] + 1) why.push(s + " put \"" + y[0] + "\" in another bin"); }); // an entry one solver is unsure of (it could go in another bin) drops the task; the reason names the entry's text, so that
    // the writer replaces that entry (a2-01 r2: "unsure of 4" told the writer nothing)
    [].concat(x.unsure || []).forEach((n) => { const y = it.items[Number(n) - 1]; why.push(s + ": unsure of entry " + n + (y ? " \"" + y[0] + "\" (the key puts it in \"" + ((it.bins || [])[y[1]] || "bin " + (y[1] + 1)) + "\"): it could go in another bin; replace that entry with one that belongs to one bin only" : "")); }); return why; }
  if (v.view === "passage") { it.gaps.forEach((g, j) => { const a = (x.gaps || [])[j]; if (!isS(a) || !(eqAns(a, g.a) || (g.also || []).some((y) => eqAns(a, y)))) why.push(s + " filled gap " + (j + 1) + " with " + JSON.stringify(a)); }); return why; }
  if (v.view === "open" || v.view === "transform") {
    // the key, an also, or a variant of one of them (added to `add`, the item's new also, when given)
    const ok = [it.a].concat(it.also || []), pron = v.view === "transform", opts = (it.options || []).map(norm);
    const fits = (y) => { if (!isS(y)) return false; if (ok.some((z) => eqAns(y, z))) return true; if (opts.includes(norm(y)) || !ok.some((z) => isVariant(y, z, pron))) return false; if (add) add.push(y); return true; };
    if (!fits(x.typed)) why.push(s + " typed " + JSON.stringify(x.typed));
    (x.others || []).forEach((y) => { if (!fits(y)) why.push(s + " also accepts " + JSON.stringify(y)); });
    return why;
  }
  if (v.view === "form") {
    it.forEach((f, j) => {
      const a = (x.fields || {})[j + 1], keys = [f[1]].concat(f[2] || []);
      if (isS(a) && keys.some((y) => eqAns(a, y))) return;
      const m = s + " filled " + f[0] + " with " + JSON.stringify(a);
      if (add && isS(a)) add.push({ field: j, why: m + (softField(a, keys) ? " (the same word with another ending, or more or fewer of its words: the field is ambiguous)" : " (another answer: the field is not decided by its source alone)") }); else why.push(m);
    });
    return why;
  }
  return [s + ": unknown view"];
}
function shapeProblems(v, x, s, alias) {
  if (v.view === "drill" && v.point && ["yes", "no"].indexOf(x && x.point) < 0) return ["point must be yes or no"];
  if (v.view === "drill" || v.view === "question") { try { L.checkVerdicts([Object.assign({}, x, { id: alias })], [Object.assign({ id: alias, kind: v.view === "drill" ? "drills" : "dialogueQuestions" }, v.item)], s, alias); return []; } catch (e) { if (e instanceof L.Stop) return [e.message.split("\n").slice(1).join("; ")]; throw e; } }
  if (["yes", "no", "unsure"].indexOf(x.natural) < 0 && v.view === "tf") return ["natural must be yes, no or unsure"];
  if (v.view === "tf" && !(x.answer === true || x.answer === false || x.answer === null)) return ["answer must be true, false or null"];
  if (v.view === "order" && !Array.isArray(x.order)) return ["order must be a list of letters"];
  if (v.view === "match" && (!x.pairs || typeof x.pairs !== "object")) return ["pairs must be an object"];
  if (v.view === "sort" && (!x.bins || typeof x.bins !== "object")) return ["bins must be an object"];
  if (v.view === "passage" && !Array.isArray(x.gaps)) return ["gaps must be a list"];
  if ((v.view === "open" || v.view === "transform") && (typeof x.typed !== "string" || (x.others !== undefined && !Array.isArray(x.others)))) return ["typed must be text, others a list"];
  if (v.view === "form" && (!x.fields || typeof x.fields !== "object")) return ["fields must be an object"];
  return [];
}
// the points ledger (<flow>/points.json, read by coverage.js): per drill (its completed sentence) and point, "yes" when
// every solver said its gap tests the point, "no" when one said it does not
function recordPoints(S, list) {
  const got = list.filter((x) => x && x.kind === "drill" && Array.isArray(x.pointVerdicts) && x.pointVerdicts.length); if (!got.length) return;
  const f = S.P("points.json"), led = exists(f) ? readJ(f) : {};
  got.forEach((x) => { const k = COV.drillSig(x.item), by = {}; x.pointVerdicts.forEach((v) => { (by[v.point] = by[v.point] || []).push(v.v); }); led[k] = led[k] || {}; Object.entries(by).forEach(([p, vs]) => { led[k][p] = vs.every((v) => v === "yes") ? "yes" : "no"; }); });
  E.write(f, led);
}
function solveImport(S, id) {
  const R = S.round, u = stagedUnit(S, id), name = id + ".r" + R, items = readJ(practiceFile(S, id, R));
  const res = solveJudge(S, u, items, name); if (!res) return;
  recordPoints(S, res.acc.concat(res.dropped));
  const { acc, dropped } = res;
  E.write(S.P("practice", id + ".acc.r" + R + ".json"), acc); E.write(S.P("log", "solve-" + name + ".json"), dropped);
  const by = (l) => KINDS_NEXT.map((k) => l.filter((y) => y.kind === k).length).join("/");
  NOTE(name + ": accepted " + by(acc) + ", dropped " + by(dropped) + " (" + KINDS_NEXT.join("/") + "); typed " + acc.filter((y) => y.item.typed).length + "; variants added to also " + acc.filter((y) => y.variants).length + "; " + E.rel(S.P("practice", id + ".acc.r" + R + ".json")));
}
// both solvers' replies on the packets `name` made for `items` on unit `u`: { acc, dropped }, or null (refusals printed,
// exit code 1)
function solveJudge(S, u, items, name) {
  const pf = readJ(S.P("plants", "solve-" + name + ".json"), "the solve packets (run solve prepare)");
  if (pf.sig !== L.hash(JSON.stringify(items))) stop(name + ": the gated items changed after the solve packets were made: run solve prepare again");
  const views = solveViews(S, u, items), refused = [], verdicts = {}, variants = {}, cur = currentPlants(S), plog = { withdrawn: [], malformed: {} };
  // the variants both solvers' answers brought (the variant rule), added to the item's also when it is kept
  const withVariants = (item, k) => { const ok = [item.a].concat(item.also || []), add = []; (variants[k] || []).forEach((y) => { if (!ok.concat(add).some((z) => eqAns(y, z))) add.push(y.trim()); }); if (add.length) item.also = (item.also || []).concat(add); return add; };
  // plants no longer in today's traps (withdrawn as not plainly wrong): neither caught nor passed
  const gone = new Set(pf.plants.map((p, n) => (cur.has(plantSig(p)) ? -1 : n)).filter((n) => n >= 0));
  gone.forEach((n) => plog.withdrawn.push({ plant: n, view: pf.plants[n].view, item: pf.plants[n].item, why: "no longer in the traps file: judged not plainly wrong, so a solver's answer on it neither refuses nor clears the reply" }));
  for (const s of SOLVERS) {
    const got = new Map(), problems = [];
    for (const which of ["open", "main"]) {
      const f = S.P("raw", "solve", s, name + (which === "open" ? ".open" : "") + ".json"), want = Object.entries(pf.aliases[s]).filter(([, to]) => { const v = to.plant !== undefined ? pf.plants[to.plant] : views.find((y) => y.ref === to.ref && y.view === to.view); return (OPEN_KINDS.indexOf(v.view) >= 0) === (which === "open"); });
      if (!want.length) continue;
      if (!exists(f)) { problems.push(E.rel(f) + " missing"); continue; }
      let list; try { list = JSON.parse(readT(f)); } catch (e) { problems.push(E.rel(f) + ": not JSON"); continue; }
      if (!Array.isArray(list)) { problems.push(E.rel(f) + ": must be a JSON list"); continue; }
      const ids = new Set(want.map(([a]) => a));
      list.forEach((x, n) => { if (!x || !ids.has(x.id)) problems.push(E.rel(f) + " entry " + n + ": unknown id " + JSON.stringify(x && x.id)); else if (got.has(x.id)) problems.push(x.id + " twice"); else got.set(x.id, x); });
      want.forEach(([a]) => { if (!got.has(a)) problems.push(a + " has no answer"); });
    }
    const viewOf = (to) => (to.plant !== undefined ? pf.plants[to.plant] : views.find((y) => y.ref === to.ref && y.view === to.view));
    if (problems.length) { refused.push(s + ": malformed:\n    " + problems.slice(0, 20).join("\n    ")); continue; }
    // a value that is not one of the packet's words makes that one item not solved; the rest of the reply is read
    const bad = new Map(); for (const [a, to] of Object.entries(pf.aliases[s])) { const m = shapeProblems(viewOf(to), got.get(a), s, a); if (m.length) bad.set(a, m.join("; ")); }
    if (bad.size > Object.keys(pf.aliases[s]).length / 2) { refused.push(s + ": malformed in " + bad.size + " items (more than half):\n    " + [...bad].slice(0, 20).map(([a, m]) => a + ": " + m).join("\n    ")); continue; }
    if (bad.size) plog.malformed[s] = Object.fromEntries(bad);
    got.forEach((x, a) => { const to = pf.aliases[s][a], v = to && viewOf(to); if (v && (v.view === "drill" || v.view === "question") && L.noPick(x)) x.pick = null; });
    // a drill plant is caught by its own rule (must, as in the other levels); any other plant when the solver's answer
    // is not the plant's (wrong) key, or the solver says ambiguous, unsure or a second answer
    const caught = (a, to) => { const v = viewOf(to); return v.view === "drill" ? L.plantCaught(Object.assign({ id: a, kind: "drills", must: v.must }, v.item), got.get(a), s) : (() => { const soft = []; return judgeView(v, got.get(a), s, a, soft).length > 0 || soft.length > 0; })(); };
    const n = Object.entries(pf.aliases[s]).filter(([a, to]) => to.plant !== undefined && !gone.has(to.plant) && !bad.has(a) && !caught(a, to)).length;
    if (n) { refused.push(s + ": passed " + n + " planted known-bad item" + (n > 1 ? "s" : "") + " cleanly; solve again with a fresh solver"); continue; }
    verdicts[s] = {};
    for (const [a, to] of Object.entries(pf.aliases[s])) if (to.plant === undefined) { const k = to.ref + "|" + to.view; verdicts[s][k] = bad.has(a) ? [s + ": malformed answer (" + bad.get(a) + ")"] : judgeView(viewOf(to), got.get(a), s, a, (variants[k] = variants[k] || [])); }
  }
  if (refused.length) { console.log("not imported (" + refused.length + "):\n  " + refused.join("\n  ")); process.exitCode = 1; return null; }
  const acc = [], dropped = [];
  items.forEach((x) => {
    const vs = views.filter((v) => v.ref === x.id), main = vs.find((v) => v.view !== "open"), open = vs.find((v) => v.view === "open");
    const why = SOLVERS.flatMap((s) => verdicts[s][x.id + "|" + main.view]);
    // the solvers' "tests this point" answers, for the points ledger
    const pv = (variants[x.id + "|drill"] || []).filter((z) => z && z.pointVerdict).map((z) => z.pointVerdict);
    if (pv.length) x = Object.assign({}, x, { pointVerdicts: pv });
    if (why.length) return dropped.push(Object.assign({}, x, { why }));
    const y = clone(x), va = [];
    if (main.view === "transform") va.push(...withVariants(y.item, x.id + "|transform"));
    if (open) {
      const w = SOLVERS.flatMap((s) => verdicts[s][x.id + "|open"]);
      if (w.length) { delete y.item.base; delete y.item.also; y.note = "chosen only: the open solves did not agree (" + w.join("; ") + ")"; } else { y.item.typed = true; va.push(...withVariants(y.item, x.id + "|open")); }
    }
    if (va.length) y.variants = va;
    if (main.view === "tf") { const pn = (variants[x.id + "|tf"] || []).filter((z) => z.proofNote).map((z) => z.proofNote); if (pn.length) y.note = "the key's proof kept; " + pn.join("; "); }
    if (main.view === "form") {
      const soft = (variants[x.id + "|form"] || []).filter((z) => z.field !== undefined), out = new Set(soft.map((z) => z.field));
      if (out.size) {
        const keep = y.item.filter((f, j) => !out.has(j)), whyS = soft.map((z) => z.why);
        if (keep.length < 3) return dropped.push(Object.assign({}, x, { why: whyS.concat(["fewer than 3 fields to fill would remain without the ambiguous ones: write the form's fields again"]) }));
        y.item = keep; y.note = "ambiguous fields left out: " + whyS.join("; ");
      }
    }
    acc.push(y);
  });
  if (plog.withdrawn.length || Object.keys(plog.malformed).length) { E.write(S.P("log", "solve-" + name + ".plants.json"), plog); NOTE("note: " + (plog.withdrawn.length ? plog.withdrawn.length + " plant(s) withdrawn from the traps since the packets were made (" + plog.withdrawn.map((w) => w.view).join(", ") + "): not counted; " : "") + (Object.keys(plog.malformed).length ? "malformed answers counted as not solved: " + Object.entries(plog.malformed).map(([s, m]) => s + " " + Object.keys(m).length).join(", ") + "; " : "") + "see " + E.rel(S.P("log", "solve-" + name + ".plants.json"))); }
  return { acc, dropped };
}
function practiceMerge(S, id) {
  const u0 = stagedUnit(S, id); if (!u0) stop(id + " is not merged yet");
  const recF = S.P("practice", "merged.json"), rec = exists(recF) ? readJ(recF) : {}, acc = acceptedPractice(S, id).filter((x) => !rec[x.id]);
  if (!acc.length) { NOTE(id + ": nothing accepted and not merged yet"); return; }
  const mod = stagedModule(S), u = mod.units.find((y) => y.id === id), log = [], took = [], KC = countsOf(S, id), keepSec = KC.perSection + 4;
  const take = (x, ok, why) => { if (ok) took.push(x.id); else log.push({ id: x.id, why }); return ok; };
  // drills: up to 16 a section, 84 in all (targets.json)
  acc.filter((x) => x.kind === "drill").forEach((x) => {
    const d = x.item, n = u.drills.filter((y) => y.g === d.g).length;
    if (!take(x, n < keepSec && u.drills.length < KC.drillsMax, "spare: the section has " + keepSec + " or the unit " + KC.drillsMax)) return;
    const o = L.shuffled(d.options.map((y, i) => i), "merge|" + x.id).map((i) => d.options[i]), y = { q: d.q, a: d.a, options: o, en: d.en, g: d.g };
    if (d.base) y.base = d.base; if (d.also) y.also = d.also; if (d.typed) y.typed = true;
    u.drills.push(y);
  });
  const holder = (k) => holderOf(u, k);
  // tf: up to 8 a text, the truth share kept within 30-70% (a text ends with 4-8 or none)
  // a proof that is a whole row of an everyday text is stored as realiaText writes it (what validate.js and the app read)
  const tfBy = {}; acc.filter((x) => x.kind === "tf").forEach((x) => { if (x.text.startsWith("realia") && isS(x.item[3])) x = Object.assign({}, x, { item: x.item.slice(0, 3).concat([storedProof(holder(x.text), x.item[3])]) }); (tfBy[x.text] = tfBy[x.text] || []).push(x); });
  for (const [k, list] of Object.entries(tfBy)) {
    // the largest set the text can keep (the merged ones stay), at most tfText, 30-70% true (COV.tfBalanced, the rule
    // practice prepare counts by); fewer than 4 waits for the other kind, which the next round asks for
    const h = holder(k), cur = (h.tf || []).slice(), cT = cur.filter((t) => t[1] === true).length;
    const candT = list.filter((x) => x.item[1] === true), candF = list.filter((x) => x.item[1] !== true);
    const b = COV.tfBalanced(cT + candT.length, cur.length - cT + candF.length, KC.tfText, cT, cur.length - cT);
    const pickd = candT.slice(0, Math.max(0, b.t - cT)).concat(candF.slice(0, Math.max(0, b.f - (cur.length - cT)))).sort((p, q) => list.indexOf(p) - list.indexOf(q)), all = cur.concat(pickd.map((x) => x.item));
    if (all.length < 4) { list.forEach((x) => log.push({ id: x.id, why: "not merged yet: " + k + " can keep only " + all.length + " of its " + (cur.length + list.length) + " statements 30-70% true (want 4-8): the next round asks for the other kind" })); continue; }
    pickd.forEach((x) => take(x, true)); list.filter((x) => pickd.indexOf(x) < 0).forEach((x) => log.push({ id: x.id, why: "spare: " + k + " keeps " + all.length + " statements 30-70% true (at most " + KC.tfText + ")" })); h.tf = all;
  }
  const qMax = (k) => (k === "dialogue" ? KC.dq : k === "reading" ? KC.rq : k.startsWith("listen") ? KC.lq : 2);
  acc.filter((x) => x.kind === "question").forEach((x) => {
    const h = holder(x.text); h.questions = h.questions || [];
    if (!take(x, h.questions.length < qMax(x.text), "spare: " + x.text + " has its questions")) return;
    // the right answers of a text's questions spread over the positions (L.spreadPlaced: where the text's others are fewest)
    const s = L.spreadPlaced(x.item.options, x.item.a, h.questions.map((y) => y.a), "merge|" + x.id), q = { q: x.item.q, options: s.options, a: s.a }; if (x.item.en) q.en = x.item.en;
    h.questions.push(q);
  });
  acc.filter((x) => x.kind === "order").forEach((x) => {
    const h = holder(x.text); const runs = h.order || [], max = x.text === "pratica" ? 4 : 8;
    if (!take(x, runs.length < max && !runs.some((r) => !(x.item[1] < r[0] || x.item[0] > r[1])), "overlaps a run, or the text has its runs")) return;
    h.order = runs.concat([x.item]);
  });
  const lim = { match: KC.tasks.match, sort: KC.tasks.sort, passage: KC.tasks.passage, transform: [].concat(KC.tasks.transform).slice(-1)[0] };
  acc.filter((x) => x.kind === "task").forEach((x) => {
    u.tasks = u.tasks || [];
    if (!take(x, u.tasks.filter((t) => t.t === x.item.t).length < lim[x.item.t] && u.tasks.length < (KC.tasks.max || 14), "spare: enough " + x.item.t + " tasks")) return;
    u.tasks.push(x.item);
  });
  acc.filter((x) => x.kind === "form").forEach((x) => { const h = holder(x.text); if (take(x, !h.fields, "the form has its fields")) h.fields = x.item; });
  writeStaged(S, mod, id + " practice merged (" + took.length + " items)");
  took.forEach((t) => { rec[t] = id; }); E.write(recF, rec); E.write(S.P("log", "practice-merge-" + id + ".json"), log);
  if (log.length) NOTE(log.length + " not merged (spares or waiting), see " + E.rel(S.P("log", "practice-merge-" + id + ".json")));
  stageWarnings({ units: [u] }).forEach((w) => NOTE("warning: " + w));
}

/* ------------------------------------------------------------ the level's exam */
const EXAM_EXAMPLE = { writing: [{ prompt: "Write an e-mail to a friend about ...: where, when, what you do.", words: [20, 40], model: "Ciao Silvia! ..." }],
  forms: [{ title: "Piscina comunale: modulo di iscrizione", fields: [["Cognome", "Rossi"], ["Nome", "Carla"], ["Telefono", "347 555 0188", ["3475550188"]]], source: "Mi chiamo Carla Rossi. ... Il mio numero di telefono è 347 555 0188.", en: "My name is Carla Rossi. ..." }],
  speaking: [{ prompt: "Talk about your town and how you travel in it.", points: ["where you live", "how you go to work or school", "a trip you like"], model: "Abito a Bologna, ..." }],
  questions: [["Come ti chiami?", "What's your name?", "Mi chiamo Laura."]] };
// the exam's fix items (fix/exam.work.json, made by fix build): open items, each naming the piece key it replaces
function examFixes(S) { const f = S.P("fix", "exam.work.json"); return exists(f) ? readJ(f).items.filter((it) => it.status === "open") : []; }
// every unit's writing and speaking task, for the rule that the exam does not repeat one
function examUnitTasks(S) { const out = []; S.staged.units.forEach((u) => { ["writing", "writing2", "speaking"].forEach((k) => { const t = u[k]; if (t && isS(t.prompt)) out.push({ at: u.id + " " + k, prompt: t.prompt, model: t.model || "" }); }); if (u.roleplay && isS(u.roleplay.scenario)) out.push({ at: u.id + " roleplay", prompt: u.roleplay.scenario, model: u.roleplay.starter || "" }); (u.tasks || []).forEach((t, j) => { if (t && isS(t.prompt) && t.model) out.push({ at: u.id + " tasks[" + j + "]", prompt: t.prompt, model: t.model }); }); }); return out; }
// two texts that are the same task: half or more of the content words of the shorter one in a common run (drillCopy's rule, looser)
function examNear(a, b) { if (!isS(a) || !isS(b)) return false; const x = L.nearWords(a), y = L.nearWords(b), n = Math.min(x.length, y.length); if (n < 4) return false; const d = Array.from({ length: x.length + 1 }, () => new Array(y.length + 1).fill(0)); for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = x[i - 1] === y[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]); return d[x.length][y.length] >= Math.max(4, Math.ceil(n * 0.6)); }
// The same task on the same topic (owner, 2026-12-11): an exam task repeats a unit's writing, writing2, speaking or role-play
// when its prompt shares a topic with the unit's (content words of the prompts, a few grouped: Saturday and the weekend, a
// friend and a relative, a flat and a house) and one of its model sentences is near one of the unit's model sentences (60%
// of the content words of the shorter, three at least, in one run; or a whole two-word sentence of four words or more), or
// when examNear says so of the prompts or the models. Returns { at, prompt, topic, pair } or null.
const EX_STOP = new Set("write a an the to of and or in on at for about your you yours what where who how when with say ask them they their it its is are short message email e-mail good italian new talk tell describe from words fill one some do does did".split(" "));
const EX_SYN = { saturday: "weekend", sunday: "weekend", weekend: "weekend", relative: "person", friend: "person", family: "person", yourself: "person", flat: "home", house: "home", home: "home", apartment: "home", free: "free time", time: "", hobbie: "free time", hobby: "free time", cinema: "cinema", film: "cinema" };
const IT_STOP = new Set("il lo la i gli le l un uno una e ed è o a ad al alla allo ai agli alle in nel nella nei di del della dei delle da dal con per su sul che non mi ti si ci vi mio mia miei mie tuo tua suo sua molto anche poi ma".split(" "));
function examTopic(p) { return new Set((String(p || "").toLowerCase().replace(/\b(to|with|for) (a|an|your) (new )?(italian )?friends?\b/g, " ").match(/[a-z]+/g) || []).filter((w) => !EX_STOP.has(w)).map((w) => (EX_SYN[w] !== undefined ? EX_SYN[w] : EX_SYN[w.replace(/s$/, "")] !== undefined ? EX_SYN[w.replace(/s$/, "")] : w.replace(/s$/, ""))).filter(Boolean)); }
function examSharedSentence(a, b) {
  const cw = (x) => L.nearWords(x).filter((w) => !IT_STOP.has(w) && w.length > 1), lcs = (x, y) => { const d = Array.from({ length: x.length + 1 }, () => new Array(y.length + 1).fill(0)); for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = x[i - 1] === y[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]); return d[x.length][y.length]; };
  for (const s of L.sentencesOf(a || "")) for (const t of L.sentencesOf(b || "")) { const x = cw(s), y = cw(t), n = Math.min(x.length, y.length), k = lcs(x, y); if ((n >= 3 && k >= Math.max(3, Math.ceil(n * 0.6))) || (n === 2 && k === 2 && Math.min(L.nearWords(s).length, L.nearWords(t).length) >= 4)) return [s, t]; }
  return null;
}
function examRepeat(w, unitTasks) {
  if (!w || typeof w !== "object") return null;
  for (const t of unitTasks) {
    if (examNear(t.prompt, w.prompt) || examNear(t.model, w.model)) return { at: t.at, prompt: t.prompt, topic: [], pair: null };
    const tp = [...examTopic(w.prompt)].filter((x) => examTopic(t.prompt).has(x)), pair = tp.length ? examSharedSentence(w.model, t.model) : null;
    if (pair) return { at: t.at, prompt: t.prompt, topic: tp, pair };
  }
  return null;
}
const examRepeatWhy = (r) => "repeats a unit's task (" + r.at + ": " + r.prompt + ")" + (r.pair ? ": the same topic (" + r.topic.join(", ") + ") and a model sentence near the unit's (\"" + r.pair[0] + "\" / \"" + r.pair[1] + "\")" : "");
// the accepted keys in the order merge takes them: { writing: [...keys], forms, speaking, questions }
function examKeys(S) {
  const acc = Object.assign({}, ...E.listFiles(S.P("exam"), /^accepted\.r\d+\.json$/).sort((a, b) => Number(/r(\d+)/.exec(a)[1]) - Number(/r(\d+)/.exec(b)[1])).map((f) => readJ(S.P("exam", f))));
  const of = (p, n) => Object.keys(acc).filter((k) => k.startsWith(p + ":")).slice(0, n);
  return { writing: of("examwriting", ASK.examKeep.writing), speaking: of("examspeaking", ASK.examKeep.speaking), forms: of("examform", ASK.examKeep.forms), questions: of("examq", ASK.examKeep.questions) };
}
function examStep(S, sub) {
  const R = S.round, Lg = ledgerOf(S), last = S.ids[S.ids.length - 1], name = "exam.r" + R;
  if (sub === "prepare") {
    const me = S.P("packets", "exam", "writer.r" + R + ".md"), out = S.P("raw", "exam", "writer.r" + R + ".json");
    let md = "# Exam writer packet: the " + S.Lv + " mock exam's own tasks, round " + R + "\n\n## Your job\n\nWrite the tasks the level's mock exam uses beside the units (never shown in the units): writing tasks with models, forms filled from a short text, speaking tasks with models, and the examiner's questions with model answers. Two readers judge every Italian line; what they fault is dropped.\n\n" +
      "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer.\n- Write `" + out + "` containing only the JSON described at the end.\n\n## Rules\n\n- " + ORIGINALITY_RULE + "\n" +
      "- Natural, simple Italian of the level's end; only words of the level (below); the cast and places of the rules below; faithful English; straight quotes.\n- Writing: `words: " + JSON.stringify(countsOf(S, last).task1) + "`, model " + countsOf(S, last).task1.join("-") + " words. Forms: 4-8 fields, every answer in the source, dates of birth in digits. Speaking: 3-4 points, model 3-5 sentences. Questions: [Italian question, English, model answer], about the learner's own life (name, origin, home, work, family, free time, daily routine). " + CLOCK_RULE + "\n" +
      "- Counts: " + Object.entries(ASK.exam).map(([k, v]) => v + " " + k).join(", ") + ".\n\n## Rules, cast sheet and storyline of the level\n\n" + readmeCore(S).replace(/^## /gm, "### ") + "\n\n## Words of the level\n\n" + S.ids.map((x) => unitWords(Lg, x).map((w) => w.it).join(", ")).join("\n") + "\n\n## Output format\n\n" + E.fence(JSON.stringify(EXAM_EXAMPLE, null, 1), "json") + "\n";
    const fx = examFixes(S);
    if (fx.length) md += "\n## Pieces to replace (fix round)\n\nThe exam is written. This round replaces only these pieces: answer `{ \"replace\": { \"<key>\": <the new piece, same shape> } }` (no `writing`, `forms`, `speaking` or `questions` arrays). A new piece must not repeat a unit's task (its prompt or model: the list below) nor use a telephone number a unit uses.\n\n" + [...new Set(fx.map((it) => it.piece))].map((pc) => { const its = fx.filter((it) => it.piece === pc); return "### `" + pc + "` (" + (its.some((it) => it.severity === "must") ? "must" : its[0].severity) + "; items " + its.map((it) => it.id).join(", ") + ": one replacement answers all)\n\nNow: `" + JSON.stringify(its[0].old) + "`\n\n" + its.flatMap((it) => it.finding).map((f) => "- " + f.problem + (f.fix ? " Suggested: " + f.fix : "")).join("\n") + examRefusedNote(S, pc); }).join("\n\n") + "\n" +
      "\n## The units' writing, speaking and role-play tasks (stay away from these: a task on one of their topics whose model has a sentence near one of theirs, or a prompt or model sharing most of its content words with one, is refused)\n\nTopics the units already use: " + [...new Set(examUnitTasks(S).flatMap((t) => [...examTopic(t.prompt)]))].sort().join(", ") + "\n\n" + examUnitTasks(S).map((t) => "- " + t.at + " (topic: " + [...examTopic(t.prompt)].join(", ") + "): " + t.prompt + (t.model ? "\n  Model: " + t.model : "")).join("\n") + "\n";
    packet(me, md); NOTE("exam writer packet " + E.rel(me) + "; the answer goes to " + E.rel(out) + (fx.length ? " (" + new Set(fx.map((it) => it.piece)).size + " pieces to replace, " + fx.length + " items)" : ""));
  } else if (sub === "import") {
    const f = S.P("raw", "exam", "writer.r" + R + ".json"), x = readJ(f, "the exam writer's answer");
    if (!x || typeof x !== "object" || Object.keys(x).some((k) => ["writing", "forms", "speaking", "questions", "replace"].indexOf(k) < 0)) stop(E.rel(f) + ": want { writing, forms, speaking, questions } or { replace }");
    // the level's words, and the exam's own allow list (allow/exam.json: words the owner's rulings put in the exam's text)
    const lex0 = lexFor(S, Lg, last, { whole: true }), exAllow = allowOf(S, "exam"), lex = Object.assign({}, lex0, { isKnown: (w) => exAllow.has(w) || lex0.isKnown(w) }), said = saidBefore(S, null), pieces = {}, dropped = [], unknown = [];
    const check = (key, ok, sentences, titles, said0) => {
      const no = (why) => { dropped.push({ piece: key, why }); return false; };
      if (!ok) return no("not the shape (validate.js checkExam)");
      for (const s of sentences) { const k = norm(s); if ((said0 || said).has(k)) return no("already in the course (" + (said0 || said).get(k) + "): " + s); }
      for (const t of titles) { const o = originality(S, t, true); if (o) return no(o); }
      const o = originality(S, sentences.join(" ")); if (o) return no(o);
      const un = uniq(sentences.flatMap((s) => unknownIn(lex, s))); if (un.length) { unknown.push({ piece: key, words: un }); return no("words not known by the level: " + un.join(", ")); }
      return true;
    };
    const one = (k, v) => { let ok = true; V.checkExam(Object.assign({ writing: [{ prompt: "x", words: [1, 2], model: "x" }], speaking: [{ prompt: "x", points: ["a", "b"], model: "x" }] }, { [k]: [v] }, k === "questions" ? { questions: [v, v, v] } : {}), () => { ok = false; }); return ok; };
    const t1 = countsOf(S, last).task1;
    { const ut = examUnitTasks(S); ["writing", "speaking"].forEach((kk) => { x[kk] = (x[kk] || []).map((w, n) => { const r = examRepeat(w, ut); if (r) dropped.push({ piece: "exam" + kk + ":" + n, why: examRepeatWhy(r) }); return r ? undefined : w; }); }); }
    (x.writing || []).forEach((w, n) => { if (w !== undefined && check("examwriting:" + n, one("writing", w) && same(w.words, t1) && wc(w.model) >= t1[0] && wc(w.model) <= t1[1], L.sentencesOf(w && w.model), [])) pieces["examwriting:" + n] = w; });
    (x.forms || []).forEach((w, n) => { if (check("examform:" + n, one("forms", w), L.sentencesOf(w && w.source), [w && w.title])) pieces["examform:" + n] = w; });
    (x.speaking || []).forEach((w, n) => { if (w !== undefined && check("examspeaking:" + n, one("speaking", w), L.sentencesOf(w && w.model), [])) pieces["examspeaking:" + n] = w; });
    (x.questions || []).forEach((w, n) => { if (check("examq:" + n, one("questions", w) && !unknownIn(lex, w[0]).length, Array.isArray(w) ? [w[2]] : [], [])) pieces["examq:" + n] = w; });
    // a fix round: named pieces replaced in place (the key keeps its slot at merge); none repeats a unit's task or phone number
    const fx = new Map(examFixes(S).map((it) => [it.piece, it])), unitTasks = examUnitTasks(S), phones = new Map();
    S.staged.units.forEach((u) => (JSON.stringify(u).match(/\b\d{3} \d{3} \d{4}\b/g) || []).forEach((n) => phones.set(n, u.id)));
    Object.entries(x.replace || {}).forEach(([k, w]) => {
      const m = /^(examwriting|examform|examspeaking|examq):\d+$/.exec(k); if (!m || !fx.has(k)) return dropped.push({ piece: k, why: "not a piece this round replaces" });
      const kind = { examwriting: "writing", examform: "forms", examspeaking: "speaking", examq: "questions" }[m[1]];
      const ph = (JSON.stringify(w).match(/\b\d{3} \d{3} \d{4}\b/g) || []).filter((n) => phones.has(n)); if (ph.length) return dropped.push({ piece: k, why: "a telephone number a unit uses (" + ph.map((n) => n + ", " + phones.get(n)).join("; ") + ")" });
      const rep = (kind === "writing" || kind === "speaking") && examRepeat(w, unitTasks); if (rep) return dropped.push({ piece: k, why: examRepeatWhy(rep) });
      const ok = kind === "writing" ? one("writing", w) && same(w.words, t1) && wc(w.model) >= t1[0] && wc(w.model) <= t1[1] : kind === "questions" ? one("questions", w) && !unknownIn(lex, w[0]).length : one(kind, w);
      const sents = kind === "forms" ? L.sentencesOf(w && w.source) : kind === "questions" ? (Array.isArray(w) ? [w[2]] : []) : L.sentencesOf(w && w.model);
      // the piece it replaces is not "the course": its own sentences may come back (only the faulty part need change)
      const own = new Set(examSentences({ [kind]: [fx.get(k).old] }).map(norm)), said1 = new Map([...said].filter(([sk, wh]) => !(wh === "staged exam" && own.has(sk))));
      if (check(k, ok, sents, kind === "forms" ? [w && w.title] : [], said1)) pieces[k] = w;
    });
    E.write(S.P("exam", "checked.r" + R + ".json"), { round: R, pieces }); E.write(S.P("log", "exam.r" + R + ".json"), { dropped, unknown });
    NOTE("exam round " + R + ": " + Object.keys(pieces).length + " pieces through the gate, " + dropped.length + " dropped (" + E.rel(S.P("log", "exam.r" + R + ".json")) + ")");
  } else if (sub === "read-prepare") {
    const C = readJ(S.P("exam", "checked.r" + R + ".json"), "the gated exam tasks (run exam import)");
    readPrepare(S, name, C.pieces, "the " + S.Lv + " mock exam's tasks, round " + R);
  } else if (sub === "read-import") {
    const C = readJ(S.P("exam", "checked.r" + R + ".json")), by = readImport(S, name); if (!by) return;
    const acc = {}; Object.keys(C.pieces).forEach((k) => { if (!(by.get(k) || []).length) acc[k] = C.pieces[k]; });
    E.write(S.P("exam", "accepted.r" + R + ".json"), acc);
    // what the readers refused, with their reasons: the next round's packet shows it under the piece
    const ref = {}; Object.keys(C.pieces).forEach((k) => { if (!acc[k]) ref[k] = { piece: C.pieces[k], faults: by.get(k) || [] }; });
    E.write(S.P("exam", "refused.r" + R + ".json"), ref);
    NOTE("exam round " + R + ": readers accepted " + Object.keys(acc).length + " of " + Object.keys(C.pieces).length + " (" + E.rel(S.P("exam", "accepted.r" + R + ".json")) + ")");
  } else if (sub === "merge") {
    const acc = Object.assign({}, ...E.listFiles(S.P("exam"), /^accepted\.r\d+\.json$/).sort((a, b) => Number(/r(\d+)/.exec(a)[1]) - Number(/r(\d+)/.exec(b)[1])).map((f) => readJ(S.P("exam", f))));
    const of = (p) => Object.entries(acc).filter(([k]) => k.startsWith(p + ":")).map(([, v]) => v);
    const mod = stagedModule(S), ex = { writing: of("examwriting").slice(0, ASK.examKeep.writing), speaking: of("examspeaking").slice(0, ASK.examKeep.speaking) };
    const forms = of("examform").slice(0, ASK.examKeep.forms); if (forms.length) ex.forms = forms;
    ex.questions = of("examq").slice(0, ASK.examKeep.questions);
    const bad = []; V.checkExam(ex, (m) => bad.push(m)); if (bad.length) stop("not enough accepted exam tasks yet: " + bad.join("; ") + " (write another round)");
    mod.exam = ex; writeStaged(S, mod, "exam merged");
  } else stop("exam prepare | import | read-prepare | read-import | merge [--round N]");
}

/* ------------------------------------------------------------ status */
// names in a unit's kept texts (a capital inside a sentence) that are not on the cast sheet, its free names or its places
function keptNames(S, id) {
  const free = ((/name from this list: ([^.]+)\./.exec(S.readme) || [])[1] || "").split(/,\s*/).map((n) => n.trim().toLowerCase());
  const lower = new Set([...S.names].map((n) => n.toLowerCase()).concat(basiKnown(S).flatMap((b) => b.words), free));
  const lex = lexFor(S, ledgerOf(S), id, {}); // without the kept lines, which hold the names
  // a capital word the unit knows in lower case (Lei, Bar) is not a name
  return uniq(keptOf(S, id).known.flatMap((t) => L.sententialTokens(String(t || ""))).filter((x) => x.name && !lower.has(x.w.toLowerCase()) && !lex.isKnown(x.w.toLowerCase())).map((x) => x.w));
}
function statusStep(S) {
  const Lgf = S.P("ledger.json"), Lg = exists(Lgf) ? readJ(Lgf) : null;
  NOTE("ledger: " + (Lg ? (Lg.complete ? "complete" : Lg.short + " headwords still to choose") + ", " + (Lg.rejected || []).length + " rejected" : "not built yet"));
  NOTE("unit   core (rounds used and read, pieces written / through the gate / read and kept, held for English, still needed)   staged   practice (written/gated/accepted; yield)");
  for (const id of S.ids) {
    const st = exists(stateFile(S, id)) ? readJ(stateFile(S, id)) : null, rounds = E.listFiles(S.P("raw", "core"), new RegExp("^" + id + "\\.r\\d+\\.json$"));
    // counted the same way at each stage, piece by piece: an entry, an example, a body, a candidate, a text, a task, an English fix
    const written = rounds.reduce((n, f) => { const x = readJ(S.P("raw", "core", f)); return n + ["vocab", "phrases", "dialogue", "pratica", "reading", "realia", "listen", "english"].reduce((m, k) => m + (Array.isArray(x[k]) ? x[k].length : 0), 0) + (Array.isArray(x.grammar) ? x.grammar.reduce((m, g) => m + (g && g.body !== undefined ? 1 : 0) + (g && Array.isArray(g.examples) ? g.examples.length : 0), 0) : 0) + ["subtitle", "writing", "writing2", "speaking", "roleplay", "culture"].filter((k) => x[k] !== undefined && x[k] !== null).length; }, 0);
    const gated = E.listFiles(S.P("core"), new RegExp("^" + id + "\\.r\\d+\\.json$")).reduce((n, f) => { const C = readJ(S.P("core", f)); return n + Object.keys(C.pieces).filter((k) => (C.reread || []).indexOf(k) < 0).length; }, 0);
    const Ac = st ? st.accepted : null, kept = Ac ? Object.keys(Ac.vocab).length + Ac.phrases.length + ["dialogue", "pratica", "reading", "writing", "writing2", "speaking", "roleplay", "culture", "meta"].filter((k) => Ac[k]).length + Object.keys(Ac.realia).length + Object.keys(Ac.listen).length + Object.values(Ac.grammar).reduce((m, g) => m + (g.body ? 1 : 0) + (g.examples || []).length, 0) : 0;
    const needL = Lg && st ? secondOf(S, Lg, id, st) : null, need = needL ? needL.length : null;
    const pw = E.listFiles(S.P("raw", "practice"), new RegExp("^" + id + "\\.r\\d+\\.json$")).reduce((n, f) => { const x = readJ(S.P("raw", "practice", f)); return n + (x.drills || []).length + Object.values(x.tf || {}).flat().length + Object.values(x.questions || {}).flat().length + Object.values(x.order || {}).flat().length + (x.tasks || []).length + Object.keys(x.forms || {}).length; }, 0);
    const pg = E.listFiles(S.P("practice"), new RegExp("^" + id + "\\.r\\d+\\.json$")).reduce((n, f) => n + readJ(S.P("practice", f)).length, 0);
    const acc = acceptedPractice(S, id), u = stagedUnit(S, id);
    const byK = KINDS_NEXT.map((k) => acc.filter((x) => x.kind === k).length).join("/");
    NOTE(id + "  " + (rounds.length ? "rounds used " + rounds.length + " (read: " + ((st && st.rounds) || []).join(",") + "), " + written + " / " + gated + " / " + kept + (st && Object.keys(st.english || {}).length ? ", held " + Object.keys(st.english).length : "") + (need === null ? "" : ", need " + need) : "-") + "   " + (u ? (u.drills.length ? "core+practice" : "core") : "-") + "   " + (pw ? pw + "/" + pg + "/" + acc.length + " (" + byK + "); yield " + Math.round((100 * acc.length) / pw) + "%" : "-"));
    (needL || []).filter((n) => n.unknown || n.reason).forEach((n) => NOTE("  " + id + ": " + needText(n) + (u ? ": the unit is merged, a core round cannot replace it: needs a decision" : n.text ? ": held for its English; once that is through it is asked again for these, unless the words are allowed in " + E.rel(S.P("allow", id + ".json")) : ": asked again in the next round" + (n.unknown ? " (or allow the words in " + E.rel(S.P("allow", id + ".json")) + ")" : ""))));
    (needL || []).filter((n) => n.held).forEach((n) => NOTE("  " + id + ": English to fix: " + n.key + " (" + n.held.notes.join("; ") + "): asked as English only in the next round" + (u ? " (merged: core merge then puts the English in place)" : "")));
    if (u) stageWarnings({ units: [Object.assign({}, u, { drills: [1] })] }).forEach((w) => NOTE("  still needed: " + w));
    if (Lg && (st || u)) { const fw = formulaWords(S, Lg, id); if (fw.length) NOTE("  " + id + ": formula words (the transaction's useful phrases): " + fw.join(", ")); }
    { const wf = S.P("fix", id + ".work.json"); if (exists(wf)) { const W = readJ(wf), c = (k) => W.items.filter((x) => x.status === k).length; NOTE("  " + id + ": fix worklist: " + c("open") + " open, " + c("accepted") + " accepted and not merged, " + c("done") + " done, " + c("closed") + " closed, " + c("decide") + " waiting for a decision (" + E.rel(wf) + ")"); } }
    if (Lg && (rounds.length || st)) { const nm = keptNames(S, id); if (nm.length) NOTE("  note: " + id + ": kept material names " + nm.join(", ") + ", not on the cast sheet or its list of free names (kept as it is; not an unknown word)"); }
  }
  const ex = E.listFiles(S.P("exam"), /^accepted\.r\d+\.json$/).length;
  NOTE("exam: " + (S.staged && S.staged.exam ? "merged" : ex ? "accepted, not merged" : "not written") + "; staged file " + (S.staged ? E.rel(S.file) + " (" + S.staged.units.length + " units)" : "not created yet"));
}

/* ------------------------------------------------------------ main */
function rngOf(seed) { let s = L.hash(seed) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
module.exports = function next(env) {
  E = env;
  const [step, sub, unit] = env.pos, S = setup();
  if (step === "ledger") return ledgerStep(S, sub);
  if (step === "status") return statusStep(S);
  if (step === "fix" || step === "cast" || step === "unitread" || step === "unitcheck") return require("./fix.js")(S, step, sub, unit, module.exports._internals, E);
  if (step === "exam") return sub === "merge" ? withMergeLock(S, () => examStep(S, sub)) : examStep(S, sub);
  if (step === "core") {
    const id = unitArg(S, unit);
    if (sub === "prepare") return corePrepare(S, id);
    if (sub === "import") return coreImport(S, id);
    if (sub === "read-prepare" || sub === "read-import") return coreRead(S, id, sub);
    if (sub === "merge") return withMergeLock(S, () => coreMerge(S, id));
    stop("core prepare | import | read-prepare | read-import | merge <unit> [--round N]");
  }
  if (step === "practice") {
    const id = unitArg(S, unit);
    if (sub === "prepare") return practicePrepare(S, id);
    if (sub === "import") return practiceImport(S, id);
    if (sub === "merge") return withMergeLock(S, () => practiceMerge(S, id));
    stop("practice prepare | import | merge <unit> [--round N]");
  }
  if (step === "solve") {
    const id = unitArg(S, unit);
    if (sub === "prepare") return solvePrepare(S, id);
    if (sub === "import") return solveImport(S, id);
    stop("solve prepare | import <unit> [--round N]");
  }
  stop("unknown step " + step);
};
module.exports.NEXT_STEPS = ["ledger", "core", "practice", "solve", "exam", "status", "fix", "cast", "unitread", "unitcheck"];
module.exports.stageProblems = stageProblems;
// for tests/content-pipeline.test.js, whose stand-in solvers answer as the packets show the items
module.exports._internals = { HOW_RULE, HOW_SAYS, judgeView, knownWordsMd, earlierDrops, lowerWordsMd, digitsRule, phoneDigits, stageBounds, dialogueCast, chunkWords, castNames, examKeys, examUnitTasks, examNear, examRepeat, examRepeatWhy, examTopic, recordPoints, madeTraps, readmeCoreOf: readmeCore, packetOf: packet, stageProblems, validateStaged, newProblems, practiceGate, solvePackets, solveJudge, drillGate, writeStaged, stagedModule, texts, holderOf, readPrepare, readImport, sentencesOfUnit, originality, keptOf, countsOf, qlangIt, textSentences, PHONE_RULE, CLOCK_RULE, ORIGINALITY_RULE, HINT_RULE, DRILL_COPY_RULE, TEXT_RULES, REALIA_SHAPE, realiaShown, unitWords, formulaWords, laterOf, sectionsOf, fixedSection, stateFile, coreState, rngOf, oldUnit, requiredPhrases, stageWarnings, isVariant, softField, lineProof, orderShown, letters, js, specWords, fixedPhrases, basiKnown, openWords, textLex, formulaOf, phoneLines, drillCopy, hintNext, pointRun, allowOf, setup: (env) => { E = env; return setup(); }, withMergeLock, enShapeProblem, readItemsOf, verdictOf, lexFor, unknownIn, ledgerOf, saidBefore, keptOf };
