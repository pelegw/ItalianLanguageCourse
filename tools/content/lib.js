/* Shared pieces of the content pipeline (tools/content/run.js): loading the course, finding a unit's lists in a content
   file as text, appending to them, comparing sentences, the mechanical gate and the blind-solve accept rule.
   Plain Node, no dependencies. */
"use strict";
const fs = require("node:fs"), path = require("node:path");

const LEVELS = ["a1", "a2", "b1", "b2"];
class Stop extends Error {} // a refusal with a clear message: run.js prints it and exits 1
const stop = (m) => { throw new Stop(m); };

// one content file as the browser would see it (ITALIANO.register called once)
function loadSource(src, name) {
  let mod = null;
  const ITALIANO = { register: (m) => { if (mod) stop(name + ": register called twice"); mod = m; } };
  try { new Function("ITALIANO", src)(ITALIANO); } catch (e) { stop(name + ": " + e.message); }
  if (!mod) stop(name + ": no ITALIANO.register()");
  return mod;
}
const loadFile = (file) => loadSource(fs.readFileSync(file, "utf8"), file);
// every level of a course copy (root has content/a1.js ...); missing levels are skipped
function loadCourse(root) {
  const out = {};
  for (const l of LEVELS) { const f = path.join(root, "content", l + ".js"); if (fs.existsSync(f)) out[l] = loadFile(f); }
  return out;
}

// the same comparison as ITALIANO.norm in js/core.js
const norm = (s) => String(s || "").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[.,!?;:"«»()[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
const sentencesOf = (text) => String(text || "").split(/\n+|(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
const fill = (q, w) => q.replace("___", w);
// Not usable as a whole sentence in the practice rounds (the same test as ODD in js/exercises.js).
const ODD = /\d|→|\s[-–—]\s|\/|\.\.\.|…|[()[\]{}"«»“”„]/;
const CURLY = /[‘’“”]/;

/* ---------- finding lists in a content file, as text ---------- */
// A scanner that knows strings and comments, so brackets inside Italian text never count.
function skipString(src, i) { const q = src[i]; for (i++; i < src.length; i++) { if (src[i] === "\\") i++; else if (src[i] === q) return i + 1; } return i; }
// the index just after the bracket that closes the one at `open`
function closeOf(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (c === '"' || c === "'" || c === "`") { i = skipString(src, i) - 1; continue; }
    if (c === "/" && src[i + 1] === "/") { i = src.indexOf("\n", i); if (i < 0) break; continue; }
    if (c === "/" && src[i + 1] === "*") { i = src.indexOf("*/", i) + 1; continue; }
    if (c === "{" || c === "[" || c === "(") depth++;
    else if (c === "}" || c === "]" || c === ")") { depth--; if (depth === 0) return i + 1; }
  }
  stop("unbalanced brackets from offset " + open);
}
// `key: [` or `key: {` directly inside the object spanning [from, to) (not inside a nested one)
function keyIn(src, from, to, key) {
  let depth = 0;
  for (let i = from + 1; i < to - 1; i++) {
    const c = src[i];
    if (c === '"' || c === "'" || c === "`") { i = skipString(src, i) - 1; continue; }
    if (c === "{" || c === "[" || c === "(") { depth++; continue; }
    if (c === "}" || c === "]" || c === ")") { depth--; continue; }
    if (depth === 0 && src.startsWith(key, i) && !/[\w$]/.test(src[i - 1]) && /^\s*:\s*[[{]/.test(src.slice(i + key.length, i + key.length + 8))) {
      const open = src.indexOf(src.slice(i + key.length).match(/[[{]/)[0], i + key.length);
      return [open, closeOf(src, open)];
    }
  }
  return null;
}
// the spans of the elements of the array spanning [open, close)
function elements(src, open, close) {
  const out = [];
  for (let i = open + 1; i < close - 1; i++) {
    const c = src[i];
    if (/\s|,/.test(c)) continue;
    if (c === "/" && src[i + 1] === "/") { i = src.indexOf("\n", i); continue; }
    if (c === "{" || c === "[") { const e = closeOf(src, i); out.push([i, e]); i = e - 1; continue; }
    if (c === '"') { const e = skipString(src, i); out.push([i, e]); i = e - 1; continue; }
    stop("unexpected text in a list at offset " + i + ": " + JSON.stringify(src.slice(i, i + 30)));
  }
  return out;
}
// the unit object with this id, as a span
function unitSpan(src, id) {
  const at = src.indexOf('id: "' + id + '"');
  if (at < 0 || src.indexOf('id: "' + id + '"', at + 1) >= 0) stop("unit " + id + " not found exactly once in the content file");
  let i = at; while (i > 0 && src[i] !== "{") i--; // units are written { id: ..., so the nearest brace before id opens it
  return [i, closeOf(src, i)];
}
// where: "drills" | "phrases" | "dialogue.questions" | "reading.questions"
function listSpan(src, id, where) {
  let [a, b] = unitSpan(src, id), span = null;
  for (const k of where.split(".")) { span = keyIn(src, a, b, k); if (!span) stop(id + ": no `" + where + "` in the content file"); [a, b] = span; }
  return span;
}

/* ---------- writing items the way the content files do ---------- */
const S = (s) => JSON.stringify(s); // double quotes, UTF-8 kept as it is
const fmt = {
  drill: (d) => "{ q: " + S(d.q) + ", a: " + S(d.a) + ", options: [" + d.options.map(S).join(", ") + "], en: " + S(d.en) + (Number.isInteger(d.g) ? ", g: " + d.g : "") + " }",
  phrase: (p) => "[" + S(p[0]) + ", " + S(p[1]) + "]",
  question: (q) => "{ q: " + S(q.q) + ", options: [" + q.options.map(S).join(", ") + "], a: " + q.a + " }",
};
const FMT = { drills: fmt.drill, phrases: fmt.phrase, "dialogue.questions": fmt.question, "reading.questions": fmt.question };
// Appends items to lists, edits as text only. adds: [{ unit, where, items: [content objects] }]. Returns the new source.
function appendText(src, adds) {
  // work from the end of the file back, so earlier offsets stay right
  const spots = adds.filter((x) => x.items.length).map((x) => ({ x, span: listSpan(src, x.unit, x.where) })).sort((p, q) => q.span[0] - p.span[0]);
  for (const { x, span } of spots) {
    const els = elements(src, span[0], span[1]);
    if (!els.length) stop(x.unit + " " + x.where + " is empty: appending needs an entry to copy the layout from");
    const last = els[els.length - 1], lineStart = src.lastIndexOf("\n", last[0]) + 1, indent = src.slice(lineStart, last[0]);
    if (!/^\s*$/.test(indent)) stop(x.unit + " " + x.where + ": the last entry does not start its own line");
    const text = x.items.map((it) => ",\n" + indent + FMT[x.where](it)).join("");
    src = src.slice(0, last[1]) + text + src.slice(last[1]);
  }
  return src;
}
// Replaces the entry at index of a list with item, written the way the content files do.
function replaceText(src, unit, where, index, item) {
  const span = listSpan(src, unit, where), els = elements(src, span[0], span[1]);
  if (!els[index]) stop(unit + " " + where + " has no entry " + index);
  return src.slice(0, els[index][0]) + FMT[where](item) + src.slice(els[index][1]);
}
// Adds `g: N` at the end of drills. tags: { unitId: { drillIndex: g } }. Refuses a drill that already has another g.
function tagText(src, mod, tags) {
  const spots = [];
  for (const id of Object.keys(tags)) {
    const span = listSpan(src, id, "drills"), els = elements(src, span[0], span[1]), u = mod.units.find((x) => x.id === id);
    if (els.length !== u.drills.length) stop(id + ": found " + els.length + " drills in the text but the unit has " + u.drills.length);
    for (const [i, g] of Object.entries(tags[id])) {
      const d = u.drills[i], e = els[i];
      if (!d) stop(id + ": no drill " + i);
      if (d.g === g) continue;
      if (d.g !== undefined) stop(id + " drill " + i + " already has g: " + d.g + " (the new tag says " + g + "); fix by hand if that is meant");
      const body = src.slice(e[0], e[1]);
      if (!/\s*}$/.test(body) || /\bg:/.test(body.replace(/"(?:[^"\\]|\\.)*"/g, ""))) stop(id + " drill " + i + " is not written as expected: " + body.slice(0, 80));
      spots.push([e[1] - 1, i, g]);
    }
  }
  spots.sort((a, b) => b[0] - a[0]);
  for (const [at, , g] of spots) { const before = src.slice(0, at).replace(/\s+$/, ""); src = before + ", g: " + g + " " + src.slice(at); }
  return src;
}
const clone = (o) => JSON.parse(JSON.stringify(o));
// After a textual edit: the file loads, and equals the old content with exactly the intended changes made in memory.
function sameAs(newSrc, expected, name) {
  const got = loadSource(newSrc, name);
  if (JSON.stringify(got) !== JSON.stringify(expected)) {
    const a = JSON.stringify(got), b = JSON.stringify(expected); let i = 0; while (a[i] === b[i]) i++;
    stop(name + ": after the edit the content is not what was intended, first difference near: " + a.slice(Math.max(0, i - 80), i + 80) + "\n  expected: " + b.slice(Math.max(0, i - 80), i + 80));
  }
  return got;
}

/* ---------- what the course already says ---------- */
// Italian sentences of a unit: [text, where]
function unitSentences(u) {
  const out = [];
  u.vocab.forEach((v, j) => out.push([v[2], u.id + " vocab " + j]));
  u.grammar.forEach((g, gi) => g.examples.forEach((e, j) => out.push([e[0], u.id + " grammar " + gi + " example " + j])));
  u.dialogue.lines.forEach((l, j) => out.push([l[1], l[3] || u.id + " dialogue line " + j]));
  u.phrases.forEach((p, j) => out.push([p[0], u.id + " phrase " + j]));
  u.drills.forEach((d, j) => out.push([fill(d.q, d.a), u.id + " drill " + j]));
  return out;
}
// every Italian sentence of the course, whole and split into sentences, by norm -> where
function courseSentences(course) {
  const m = new Map(), put = (t, w) => { const k = norm(t); if (k && !m.has(k)) m.set(k, w); };
  for (const l of Object.keys(course)) for (const u of course[l].units) {
    for (const [t, w] of unitSentences(u)) { put(t, w); sentencesOf(t).forEach((s) => put(s, w)); }
    if (u.reading) sentencesOf(u.reading.text).forEach((s) => put(s, u.id + " reading"));
    if (u.writing) sentencesOf(u.writing.model).forEach((s) => put(s, u.id + " writing model"));
    if (u.speaking) sentencesOf(u.speaking.model).forEach((s) => put(s, u.id + " speaking model"));
  }
  return m;
}
// words the learner has met by the end of this unit: everything Italian in it, the earlier units and lower levels
function knownWords(course, unitId, opts) {
  const set = new Set(), take = (t) => tokens(t).forEach((w) => set.add(w.toLowerCase()));
  for (const l of LEVELS) {
    if (!course[l]) continue;
    for (const u of course[l].units) {
      const leave = opts && opts.without && u.id === unitId, mine = leave ? Object.assign({}, u, { drills: [], phrases: [] }) : u;
      unitSentences(mine).forEach(([t]) => take(t));
      u.vocab.forEach((v) => take(v[0]));
      mine.drills.forEach((d) => d.options.forEach(take)); // forms the drills teach, also as wrong options
      u.grammar.forEach((g) => { (g.table || []).forEach((r, ri) => r.forEach((c, j) => { if (/[is]/.test(kindsOf(g, ri)[j] || "")) take(c); })); (g.body.match(/\*\*[^*]+\*\*/g) || []).forEach(take); });
      if (u.reading) take(u.reading.text);
      if (u.writing) take(u.writing.model);
      if (u.speaking) take(u.speaking.model);
      take(u.roleplay.starter);
      if (u.id === unitId) return set;
    }
  }
  return set;
}
const kindsOf = (g, ri) => { const n = g.table[ri].length, k = Array.isArray(g.tcols) ? g.tcols[ri] : g.tcols; return g.thead && ri === 0 && !(Array.isArray(g.tcols) && k && k.length === n) ? "e".repeat(n) : typeof k === "string" && k.length === n ? k : "-".repeat(n); };
const tokens = (t) => String(t || "").split(/[^\p{L}]+/u).filter(Boolean);

/* ---------- is a word known? ---------- */
// A word of a new item is known when the course has used it by the end of the unit, or when it is a numeral, or when it
// is a form of a known word made with an ending the course has taught by then. No other likeness counts (a shared first
// four letters used to be enough, so "parla" passed at a1-02 though third-person -are is taught later).

// Where each kind of ending is first taught: the unit whose grammar section heading is quoted (content/<level>.js,
// read 2026-12; A1 as rebuilt, the same map as TAUGHT_NEXT in next.js). tests/content.test.js checks that each unit still has that heading.
const TAUGHT = {
  nominal: "a1-02",       // a1-02 "Adjectives agree: -o, -a, -i, -e" (with a1-03 "Nouns: masculine or feminine, singular or plural")
  numerals: "a1-02",      // no heading: numbers are taught in Le basi, its first deck (0-20) linked from a1-02
  presentAre: "a1-04",    // a1-04 "Regular verbs in -are; verbs in -care and -gare"
  presentEreIre: "a1-07", // a1-07 "Regular verbs in -ere and -ire"
  isc: "a1-07",           // a1-07 "-ire verbs with -isc-: preferire, capire, finire"
  ordinals: "a1-12",      // a1-12 "Ordinal numbers: primo to decimo"
  participle: "a1-18",    // a1-18 "The passato prossimo with avere"
  mente: "a2-01",         // no heading teaches -mente; allowed from the start of A2
  reflexive: "a1-09",     // a1-09 "Reflexive verbs: svegliarsi, alzarsi" (lavarti, alzarmi)
  imperfetto: "a2-03",    // a2-03 "The imperfetto: regular forms"
  clitic: "a2-05",        // a2-05 "Direct object pronouns: forms and position" (pronouns joined to an infinitive: farlo)
  cliticDirect: "a2-05",  // lo, la, li, le joined to an infinitive alone (comprarli); the rebuilt A2 has them from A1's a1-15
  futuro: "a2-07",        // a2-07 "Futuro semplice: regular verbs"
  issimo: "a2-08",        // a2-08 "Superlatives: il più ... and -issimo"
  imperative: "a2-09",    // a2-09 "The informal imperative: tu, noi, voi" (dammi, dimmi, fallo: a one-syllable imperative doubles the pronoun's consonant)
  gerundio: "a2-10",      // a2-10 "Stare + gerundio: what is happening right now"
  condizionale: "b1-01",  // b1-01 "Condizionale presente: regular forms"
  clitic2: "b1-02",       // b1-02 "Combined pronouns: indirect + direct" (dimmelo, darglielo)
  congPres: "b1-04",      // b1-04 "Congiuntivo presente: regular forms"
  congImpf: "b1-09",      // b1-09 "Congiuntivo imperfetto: forms"
  remoto: "b2-03",        // b2-03 "Passato remoto: regular forms"
};
const TAUGHT_HEADING = { nominal: /Adjectives agree/, numerals: null, presentAre: /Regular verbs in -are/, presentEreIre: /Regular verbs in -ere and -ire/,
  isc: /-isc-/, ordinals: /Ordinal numbers/, participle: /passato prossimo with avere/, mente: null, reflexive: /Reflexive verbs: svegliarsi/, imperfetto: /imperfetto: regular forms/, clitic: /Direct object pronouns/, cliticDirect: /Direct object pronouns/,
  futuro: /Futuro semplice: regular/, issimo: /-issimo/, imperative: /informal imperative/, gerundio: /gerundio/, condizionale: /Condizionale presente: regular/, clitic2: /Combined pronouns/,
  congPres: /Congiuntivo presente: regular/, congImpf: /Congiuntivo imperfetto: forms/, remoto: /Passato remoto: regular/ };
// verb endings by conjugation, by what teaches them
const VERB = {
  are: { presentAre: ["o", "i", "a", "iamo", "ate", "ano"], participle: ["ato", "ata", "ati", "ate"], imperfetto: ["avo", "avi", "ava", "avamo", "avate", "avano"],
    futuro: ["erò", "erai", "erà", "eremo", "erete", "eranno"], condizionale: ["erei", "eresti", "erebbe", "eremmo", "ereste", "erebbero"],
    congPres: ["i", "iamo", "iate", "ino"], congImpf: ["assi", "asse", "assimo", "aste", "assero"], gerundio: ["ando"], remoto: ["ai", "asti", "ò", "ammo", "aste", "arono"] },
  ere: { presentEreIre: ["o", "i", "e", "iamo", "ete", "ono"], participle: ["uto", "uta", "uti", "ute"], imperfetto: ["evo", "evi", "eva", "evamo", "evate", "evano"],
    futuro: ["erò", "erai", "erà", "eremo", "erete", "eranno"], condizionale: ["erei", "eresti", "erebbe", "eremmo", "ereste", "erebbero"],
    congPres: ["a", "iamo", "iate", "ano"], congImpf: ["essi", "esse", "essimo", "este", "essero"], gerundio: ["endo"], remoto: ["ei", "etti", "esti", "é", "ette", "emmo", "este", "erono", "ettero"] },
  ire: { presentEreIre: ["o", "i", "e", "iamo", "ite", "ono"], isc: ["isco", "isci", "isce", "iscono", "isca", "iscano"], participle: ["ito", "ita", "iti", "ite"],
    imperfetto: ["ivo", "ivi", "iva", "ivamo", "ivate", "ivano"], futuro: ["irò", "irai", "irà", "iremo", "irete", "iranno"], condizionale: ["irei", "iresti", "irebbe", "iremmo", "ireste", "irebbero"],
    congPres: ["a", "iamo", "iate", "ano"], congImpf: ["issi", "isse", "issimo", "iste", "issero"], gerundio: ["endo"], remoto: ["ii", "isti", "ì", "immo", "iste", "irono"] },
};
const INFINITIVE = { are: ["are"], ere: ["ere"], ire: ["ire"] }; // the lemma itself, always
// Forms of one tense share their stem, also in irregular verbs: a word is known when a known word has its stem and
// another ending of the same tense (farete beside farò, dicessero beside dicesse), once the tense is taught.
const SIBLINGS = {
  presentAre: ["o", "i", "a", "iamo", "ate", "ano", "are"], presentEreIre: ["o", "i", "e", "iamo", "ete", "ite", "ono", "ere", "ire"], isc: ["isco", "isci", "isce", "iscono", "ire"],
  participle: ["ato", "ata", "ati", "ate", "uto", "uta", "uti", "ute", "ito", "ita", "iti", "ite"], imperfetto: ["vo", "vi", "va", "vamo", "vate", "vano"],
  futuro: ["rò", "rai", "rà", "remo", "rete", "ranno"], condizionale: ["rei", "resti", "rebbe", "remmo", "reste", "rebbero"],
  congPres: ["a", "i", "iamo", "iate", "ano", "ino"], congImpf: ["ssi", "sse", "ssimo", "ste", "ssero"],
  remoto: ["ai", "asti", "ò", "ammo", "aste", "arono", "ei", "esti", "é", "emmo", "este", "erono", "ii", "isti", "ì", "immo", "iste", "irono"],
};
const NOMINAL = ["o", "a", "i", "e", "io", "ia"];
// endings that only a verb has: a known word with one of them shows its verb's stem (cercavo gives cerc-, so cercato is a
// form of a verb the learner has met once participles are taught). Future and conditional endings fit -are and -ere alike.
const VERB_MARK = {
  are: ["avo", "avi", "ava", "avamo", "avate", "avano", "ando", "ato", "ata", "ati", "erò", "erai", "erà", "eremo", "erete", "eranno", "erei", "eresti", "erebbe", "eremmo", "ereste", "erebbero"],
  ere: ["evo", "evi", "eva", "evamo", "evate", "evano", "endo", "uto", "uta", "uti", "ute", "erò", "erai", "erà", "eremo", "erete", "eranno", "erei", "eresti", "erebbe", "eremmo", "ereste", "erebbero"],
  ire: ["ivo", "ivi", "iva", "ivamo", "ivate", "ivano", "ito", "ita", "iti", "irò", "irai", "irà", "iremo", "irete", "iranno", "irei", "iresti", "irebbe", "iremmo", "ireste", "irebbero"],
};
// one-syllable imperatives that double a pronoun's first consonant: da' + mi = dammi
const DOUBLING = ["da", "di", "fa", "sta", "va"], DOUBLED = ["mi", "ti", "ci", "lo", "la", "li", "le", "ne"];
const ISSIMO = ["issimo", "issima", "issimi", "issime"];
const CLITIC = ["lo", "la", "li", "le", "ne", "ci", "mi", "ti", "si", "vi", "gli"];
const CLITIC2 = ["melo", "mela", "meli", "mele", "mene", "telo", "tela", "teli", "tele", "tene", "celo", "cela", "celi", "cele", "cene", "velo", "vela", "veli", "vele", "vene",
  "selo", "sela", "seli", "sele", "sene", "glielo", "gliela", "glieli", "gliele", "gliene"];

// numerals: 0-999, thousands, years (millenovecentonovantotto), ventuno/ventotto, -tré; ordinals primo-decimo
const N_UNITS = ["uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove"];
const N_TEENS = ["dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove"];
const N_TENS = ["venti", "trenta", "quaranta", "cinquanta", "sessanta", "settanta", "ottanta", "novanta"];
function below100(s) {
  if (N_UNITS.includes(s) || N_TEENS.includes(s) || N_TENS.includes(s)) return true;
  for (const t of N_TENS) {
    if (!s.startsWith(t.slice(0, -1))) continue;
    const rest = s.startsWith(t) ? s.slice(t.length) : s.slice(t.length - 1);
    if (s.startsWith(t) && ["due", "quattro", "cinque", "sei", "sette", "nove", "tré", "tre"].includes(rest)) return true;
    if (!s.startsWith(t) && ["uno", "otto"].includes(rest)) return true; // ventuno, ventotto: the vowel drops
  }
  return false;
}
function below1000(s) {
  if (below100(s)) return true;
  for (const h of ["cento"].concat(N_UNITS.slice(1).map((u) => u + "cento"))) {
    if (s === h) return true;
    if (s.startsWith(h) && below100(s.slice(h.length))) return true;
    if (s.startsWith(h) && s.slice(h.length - 1).startsWith("ott") && below100(s.slice(h.length - 1))) return true; // centotto
  }
  return false;
}
function isNumeral(s) {
  if (s === "zero" || below1000(s)) return true;
  if (/[^aeiou]$/.test(s) && (below1000(s + "a") || below1000(s + "i") || below1000(s + "o"))) return true; // vent', trent', sessant' before a vowel; trentun, ventun before a noun
  if (s === "mille" || (s.startsWith("mille") && below1000(s.slice(5)))) return true;
  const at = s.indexOf("mila");
  return at > 0 && below1000(s.slice(0, at)) && (at + 4 === s.length || below1000(s.slice(at + 4)));
}
const ORDINALS = ["prim", "second", "terz", "quart", "quint", "sest", "settim", "ottav", "non", "decim"];
const isOrdinal = (s) => ORDINALS.some((o) => s.length === o.length + 1 && s.startsWith(o) && "oaie".includes(s.slice(-1)));

// the course's units in order, so "taught by" can be compared
function unitRank(course) { const r = new Map(); let n = 0; for (const l of LEVELS) if (course[l]) course[l].units.forEach((u) => r.set(u.id, n++)); return r; }
const verbOf = (w) => { const m = /^(\p{L}{2,}?)(ar|er|ir)(e|si)$/u.exec(w); return m ? { stem: m[1], cls: m[2] + "e" } : null; }; // parlare, alzarsi
const ARTICLE = /^(il|lo|la|i|gli|le|l|un|uno|una|un')$/;
// What the learner may use by the end of unitId. opts.without: leave out this unit's drills and phrases (to measure
// how the check treats existing items as if they were new).
function lexicon(course, unitId, opts) {
  const known = knownWords(course, unitId, opts), rank = unitRank(course), here = rank.get(unitId);
  // opts.taught: another map of where each ending is taught (a staged level, tools/content/next.js; for A1 the same as TAUGHT since the switch)
  const T = (opts && opts.taught) || TAUGHT, on = (k) => rank.has(T[k]) && rank.get(T[k]) <= here;
  // verb lemmas: infinitives of the vocabulary and of the course text (alzarsi counts as alzare)
  const verbs = { are: new Set(), ere: new Set(), ire: new Set() };
  const addVerb = (w) => { const v = verbOf(w); if (v && v.stem.length >= 2) verbs[v.cls].add(v.stem); };
  for (const l of LEVELS) { if (!course[l]) continue; let done = false; for (const u of course[l].units) { u.vocab.forEach((v) => tokens(v[0].toLowerCase()).forEach(addVerb)); if (u.id === unitId) { done = true; break; } } if (done) break; }
  known.forEach((w) => { if (w.length >= 5) addVerb(w); });
  known.forEach((w) => Object.entries(VERB_MARK).forEach(([cls, ends]) => ends.forEach((e) => { if (w.length >= e.length + 3 && w.endsWith(e)) { const st = w.slice(0, -e.length); verbs[cls].add(st); if (/[cg]h$/.test(st)) verbs[cls].add(st.slice(0, -1)); } })));
  const allEndings = (cls) => [].concat(INFINITIVE[cls], ...Object.values(VERB[cls]));
  // a stem as written, without the h of ch/gh, with an i added (mangi-are) or taken off (piaci-uto of piac-ere)
  const stemsOf = (w, ends) => { const out = []; ends.forEach((e) => { if (w.length > e.length + 1 && w.endsWith(e)) { const s = w.slice(0, -e.length); out.push(s); if (/[cg]h$/.test(s)) out.push(s.slice(0, -1)); out.push(s + "i"); if (/[cg]i$/.test(s)) out.push(s.slice(0, -1)); } }); return out; };
  const isVerbForm = (w, endsOf) => ["are", "ere", "ire"].some((cls) => stemsOf(w, endsOf(cls)).some((s) => verbs[cls].has(s)));
  const anyForm = (w) => isVerbForm(w, allEndings);
  // nominal stems: known words that are not verb forms, the vocabulary's nouns and adjectives
  const nominal = new Set(), addNominal = (b) => { nominal.add(b); stemsOf(b, NOMINAL).forEach((s) => { if (s.length >= 2) nominal.add(s); }); };
  // (a word in -ere or -ire may be a noun as well: quartiere, quartieri; an -are word is taken as a verb)
  known.forEach((w) => { const v = verbOf(w); if (v ? v.cls !== "are" : !anyForm(w)) addNominal(w); });
  // a headword written with its article is a noun even when a verb shares its stem (la domanda beside domandare): its
  // plural is known (le domande)
  for (const l of LEVELS) { if (!course[l]) continue; let done = false; for (const u of course[l].units) { u.vocab.forEach((v) => { const t = tokens(v[0].toLowerCase()); if (t.length > 1 && ARTICLE.test(t[0])) t.slice(1).forEach((w) => { if (w.length >= 3) addNominal(w); }); }); if (u.id === unitId) { done = true; break; } } if (done) break; }
  // stems that a known word shows with an ending of a taught tense
  // (not from infinitives: parlare is no present form "parlar-e", whose stem would let parlarono through before b2-03)
  const sib = Object.fromEntries(Object.keys(SIBLINGS).filter(on).map((k) => [k, new Set([...known].filter((w) => !verbOf(w)).flatMap((w) => SIBLINGS[k].filter((e) => w.length > e.length + 1 && w.endsWith(e)).map((e) => w.slice(0, -e.length))))]));
  const sibling = (w) => Object.entries(sib).some(([k, set]) => SIBLINGS[k].some((e) => w.length > e.length + 1 && w.endsWith(e) && set.has(w.slice(0, -e.length))));
  const verbEnds = (cls) => [].concat(INFINITIVE[cls], ...Object.entries(VERB[cls]).filter(([k]) => on(k)).map(([, e]) => e));
  const nomEnds = [].concat(on("nominal") ? NOMINAL : [], on("issimo") ? ISSIMO : []);
  function plain(w) {
    if (known.has(w)) return true;
    if (on("numerals") && isNumeral(w)) return true;
    if (on("ordinals") && isOrdinal(w)) return true;
    if (stemsOf(w, nomEnds).some((s) => nominal.has(s))) return true;
    if (isVerbForm(w, verbEnds) || sibling(w)) return true;
    if (on("mente") && w.endsWith("mente")) { const r = w.slice(0, -5); if (nominal.has(r) || nominal.has(r.slice(0, -1)) || known.has(r + "e")) return true; }
    // a word cut short before another (qual è, buon giorno, aver fatto): the whole word is known
    if (on("nominal") && w.length >= 3 && /[lnr]$/.test(w) && (known.has(w + "e") || known.has(w + "o") || isVerbForm(w + "e", verbEnds))) return true;
    if (on("imperative") && DOUBLING.some((b) => DOUBLED.some((c) => w === b + c[0] + c))) return true;
    return false;
  }
  const clitics = [...new Set([].concat(on("reflexive") ? ["mi", "ti", "si", "ci", "vi"] : [], on("clitic") ? CLITIC : [], on("cliticDirect") ? ["lo", "la", "li", "le"] : [], on("clitic2") ? CLITIC2 : []))];
  const isKnown = (w) => plain(w) || clitics.some((c) => w.length > c.length + 2 && w.endsWith(c) && (plain(w.slice(0, -c.length)) || plain(w.slice(0, -c.length) + "e")));
  return { known, isKnown };
}
function unknownWords(sentence, lex) {
  const out = [];
  sententialTokens(sentence).forEach(({ w, name }) => {
    const l = w.toLowerCase();
    if (!name && !lex.isKnown(l)) out.push(l);
  });
  return [...new Set(out)];
}
// a capital that does not start a sentence is a name, and names are not checked
function sententialTokens(s) {
  const out = []; let start = true;
  for (const m of String(s).matchAll(/(\p{L}+)|([.!?:]+)/gu)) {
    if (m[2]) { start = true; continue; }
    out.push({ w: m[1], name: !start && /^\p{Lu}/u.test(m[1]) }); start = false;
  }
  return out;
}

/* ---------- the writer's items ---------- */
// Items that look like each other: never both offered (from the plan's trap list; only the mechanical ones)
const TRAPS = [
  [(a, o) => a === "un'" && o === "una", "\"una\" offered as wrong beside \"un'\": before a vowel \"una\" is still read as right by many"],
];
const KINDS = ["drills", "phrases", "dialogueQuestions", "readingQuestions"];
// The language of a question, crudely: which side has more function words; words inside quotation marks do not count
// (an English question may quote the Italian). Checked against all 294 existing questions (2026-12): every one is read
// right. Dialogue questions are English at every level, reading questions English at A1/A2 and Italian at B1/B2.
const EN_W = /\b(the|what|who|whom|where|when|why|how|which|does|did|do|is|are|was|were|has|have|had|will|can|could|would|should|she|he|they|his|her|their|it|its|you|your|of|to|for|at|from|about|after|before|there|this|that|these|than|an|and|or|not)\b/gi;
const IT_W = /(^|[^\p{L}])(che|cosa|chi|dove|quando|perché|come|quale|quali|quanto|quanta|quanti|quante|il|lo|la|gli|le|di|del|dello|della|dei|degli|delle|al|allo|alla|ai|agli|alle|nel|nella|nei|sul|sulla|da|dal|dalla|è|ha|hanno|sono|era|erano|non|per|con|un|uno|una|si|ci|ne|lui|lei|loro|suo|sua|suoi|sue|ma|anche|più|secondo|fare|questo|questa|questi|queste)(?![\p{L}])/giu;
const unquoted = (q) => String(q).replace(/"[^"]*"|«[^»]*»|“[^”]*”/g, " ");
const langOf = (q) => { const t = unquoted(q), e = (t.match(EN_W) || []).length, i = (t.match(IT_W) || []).length; return e > i ? "en" : i > e ? "it" : "?"; };
const questionLang = (kind, Lv) => (kind === "readingQuestions" && Lv[0] === "B" ? "it" : "en");
// what makes two items the same, for comparing batches and rounds: the sentence, or the question
// questions: the same question about the same text (dialogue or reading); about the other text it is a repeat only
// with the same keyed answer too (qaSig)
const QK = { dialogueQuestions: "dq:", readingQuestions: "rq:" };
const sigOf = (it) => (it.kind === "drills" ? (isS(it.q) && isS(it.a) ? norm(fill(it.q, it.a)) : null) : it.kind === "phrases" ? (isS(it.it) ? norm(it.it) : null) : isS(it.q) && QK[it.kind] ? QK[it.kind] + norm(it.q) : null);
const qaSig = (it) => (QK[it.kind] && isS(it.q) && Array.isArray(it.options) && isS(it.options[it.a]) ? "qa:" + norm(it.q) + "|" + norm(it.options[it.a]) : null);
// the hints the course writes in a drill's English: (formal) or (informal) only at the very end, (plural) only after "you"
function hintProblem(en, phrase) {
  if (!isS(en)) return null;
  if (phrase) return /\((?:in)?formal\)|\(plural\)/i.test(en) ? "a phrase carries no (formal), (informal) or (plural) hint" : null;
  const reg = en.match(/\((?:in)?formal\)/gi) || [];
  if (reg.length > 1 || (reg.length && !/\s\((?:in)?formal\)$/i.test(en.trim()))) return "(formal) or (informal) goes only at the very end of the English";
  for (const m of en.matchAll(/\(plural\)/gi)) if (!/\byour?s?\s$/i.test(en.slice(0, m.index))) return "(plural) goes only right after \"you\" (or \"your\")";
  return null;
}
// an item's learner-visible content, so a record of what was merged cannot be confused by ids given again
const contentSig = (it) => hash(JSON.stringify([it.kind, it.q, it.a, it.options, it.en, it.g, it.it])).toString(36);
const WHERE = { drills: "drills", phrases: "phrases", dialogueQuestions: "dialogue.questions", readingQuestions: "reading.questions" };
const SHORT = { drills: "d", phrases: "p", dialogueQuestions: "dq", readingQuestions: "rq" };
const isS = (x) => typeof x === "string" && x.trim().length > 0;
const GAP = (q) => isS(q) && /^[^_]*___[^_]*$/.test(q); // exactly one run of three underscores and no other underscore

/* ---------- near-copies and overused words ---------- */
// A new sentence that is a sentence of the unit with a word or two changed teaches nothing new. Words are compared
// normalised, split at spaces and apostrophes, and cut to a crude stem (the last two letters off a word of five or more,
// so cucinavo / cucinava and andrà / andremo meet). Two sentences are near-copies when
//   - both have 4+ words and the longest run of shared words in the same order covers 2/3 of the longer one, or
//   - both have 3+ content words (NEAR_STOP left out) and the shared content words in order cover 4/5 of the longer, or
//   - the new one (5+ words) lies whole, in order, inside a longer one.
// Thresholds chosen by replaying A2's 400 accepted items against the 32 a reviewer held (tools/content/README.md).
const NEAR_STOP = new Set(("il lo la i gli le l un uno una di a da in con su per tra fra del dello della dei degli delle al allo alla ai agli alle dal dallo dalla dai dagli dalle " +
  "nel nello nella nei negli nelle sul sullo sulla sui sugli sulle col e ed o ma che non mi ti si ci vi ne me te se ce ve lui lei noi voi loro io tu è sono ho hai ha abbiamo " +
  "avete hanno sei siamo siete era erano c d molto più poi anche già ancora qui lì là ecco come quando dove chi cosa perché mio mia miei mie tuo tua tuoi tue suo sua suoi sue " +
  "nostro nostra nostri nostre questo questa questi queste quello quella quel sì no").split(" "));
const NEAR = { words: 2 / 3, content: 4 / 5, minWords: 4, minContent: 3, minInside: 5 };
const nearWords = (s) => norm(s).split(/[\s']+/).filter(Boolean);
const nstem = (w) => (w.length > 4 ? w.slice(0, Math.max(4, w.length - 2)) : w);
function lcsLen(a, b) {
  const d = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) { let p = 0; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = a[i - 1] === b[j - 1] ? p + 1 : Math.max(d[j], d[j - 1]); p = t; } }
  return d[b.length];
}
function nearCopy(s, t) {
  const ws = nearWords(s), wt = nearWords(t), a = ws.map(nstem), b = wt.map(nstem), l = lcsLen(a, b);
  if (Math.min(a.length, b.length) >= NEAR.minWords && l / Math.max(a.length, b.length) >= NEAR.words - 1e-9) return true;
  const ca = ws.filter((w) => !NEAR_STOP.has(w)).map(nstem), cb = wt.filter((w) => !NEAR_STOP.has(w)).map(nstem);
  if (Math.min(ca.length, cb.length) >= NEAR.minContent && lcsLen(ca, cb) / Math.max(ca.length, cb.length) >= NEAR.content - 1e-9) return true;
  return a.length >= NEAR.minInside && b.length > a.length && l === a.length;
}
// every Italian sentence of a unit a new item could copy: [text, where]
function nearSources(u) {
  const out = [];
  u.vocab.forEach((v, j) => out.push([v[2], u.id + " vocab " + j]));
  u.grammar.forEach((g, gi) => {
    g.examples.forEach((e, j) => out.push([e[0], u.id + " grammar " + gi + " example " + j]));
    (g.table || []).forEach((r, ri) => r.forEach((c, j) => { if (/[is]/.test(kindsOf(g, ri)[j] || "") && nearWords(c).length >= 3) out.push([c, u.id + " grammar " + gi + " table"]); }));
  });
  u.dialogue.lines.forEach((l, j) => [l[1]].concat(sentencesOf(l[1]).length > 1 ? sentencesOf(l[1]) : []).forEach((x) => out.push([x, l[3] || u.id + " dialogue line " + j])));
  if (u.reading) sentencesOf(u.reading.text).forEach((x) => out.push([x, u.id + " reading text"]));
  u.phrases.forEach((p, j) => out.push([p[0], u.id + " phrase " + j]));
  u.drills.forEach((d, j) => out.push([fill(d.q, d.a), u.id + " drill " + j]));
  return out;
}
// runs of three words with at least two content words, keyed by stems: key -> the words as written
function trigrams(s) {
  const w = nearWords(s), out = new Map();
  for (let i = 0; i + 2 < w.length; i++) { const g = w.slice(i, i + 3); if (g.filter((x) => !NEAR_STOP.has(x)).length >= 2) out.set(g.map(nstem).join(" "), g.join(" ")); }
  return out;
}
const PROPS = 3; // a run of words may be in this many items of the unit and the batch (the unit counts once); the next is dropped

/* The mechanical gate on one writer batch. It accepts or drops; it never changes an item.
   ctx: { unit, level (module), course, others: Map sigOf -> where (items of other batches and rounds, also those dropped),
   replacing: true for an item that corrects one in place (`replace`): no reasons or evidence are asked for, and the unit
   and level passed must already leave out the item it replaces; optional, for the whole-unit pipeline: near(s, t, it):
   the near-copy measure (default nearCopy), nearPool(u): the sentences compared (default nearSources(u)), hint(en): the
   rule on (formal) / (informal) / (plural) in a drill's English (default hintProblem), freeRun(words): true for a run of
   three words the overuse rule leaves alone }.
   Returns { passed: [items with id], dropped: [{ id, kind, item, why }] }; throws Stop on a batch that is not the format. */
function gate(batch, ctx, round) {
  const u = ctx.unit, problems = [];
  if (!batch || typeof batch !== "object" || Array.isArray(batch)) stop("the batch is not a JSON object");
  if (batch.unit !== u.id) stop("the batch says unit " + JSON.stringify(batch.unit) + ", expected " + u.id);
  for (const k of Object.keys(batch)) if (k !== "unit" && KINDS.indexOf(k) < 0) problems.push("unknown key " + JSON.stringify(k) + " (allowed: unit, " + KINDS.join(", ") + ")");
  KINDS.forEach((k) => { if (batch[k] !== undefined && !Array.isArray(batch[k])) problems.push(k + " must be a list"); });
  if (problems.length) stop("malformed batch for " + u.id + ":\n  " + problems.join("\n  "));
  const level = ctx.level, course = ctx.course, all = courseSentences(course), levelSet = new Map(), put = (t, w) => { const k = norm(t); if (k && !levelSet.has(k)) levelSet.set(k, w); };
  level.units.forEach((x) => unitSentences(x).forEach(([t, w]) => put(t, w)));
  // and every sentence of the unit's own dialogue lines and reading text
  u.dialogue.lines.forEach((l, j) => sentencesOf(l[1]).forEach((t) => put(t, l[3] || u.id + " dialogue line " + j)));
  if (u.reading) sentencesOf(u.reading.text).forEach((t) => put(t, u.id + " reading text"));
  const speakers = [...new Set(u.dialogue.lines.map((l) => l[0]))], Lv = level.level;
  const pre = ctx.lexicon || lexicon(course, u.id), passed = [], dropped = [], mine = new Map();
  const dqLines = u.dialogue.lines.map((l) => l[1].trim()), rqLines = u.reading ? u.reading.text.split(/\n+/).map((x) => x.trim()).filter(Boolean) : [];
  const oldQs = { dialogueQuestions: new Set(u.dialogue.questions.map((q) => norm(q.q))), readingQuestions: new Set((u.reading ? u.reading.questions : []).map((q) => norm(q.q))) };
  const oldQa = new Set(u.dialogue.questions.concat(u.reading ? u.reading.questions : []).map((q) => "qa:" + norm(q.q) + "|" + norm(q.options[q.a])));
  // near-copies: the unit's sentences, the next unit's drills (they belong to next week), and this batch's earlier items
  const near = ctx.near || nearCopy, hint = ctx.hint || hintProblem;
  const nearPool = (ctx.nearPool ? ctx.nearPool(u) : nearSources(u)).concat(ctx.next ? ctx.next.drills.map((d, j) => [fill(d.q, d.a), ctx.next.id + " drill " + j + " (next unit)"]) : []), batchSents = [];
  const props = new Map(); new Set(nearSources(u).flatMap(([t]) => [...trigrams(t).keys()])).forEach((k) => props.set(k, 1));
  const nearCheck = (s, drop, it) => {
    const hit = nearPool.find(([t]) => near(s, t, it));
    if (hit) return drop("a near-copy of " + hit[1] + ": " + hit[0] + " (build new sentences from the vocabulary)");
    const twin = batchSents.find(([t, , o]) => near(s, t, it) || near(t, s, o));
    if (twin) return drop("a twin of " + twin[1] + " of this batch: " + twin[0]);
    // ctx.freeRun(words): a run a grammar point asks drills to repeat ("da quanto tempo") is never overused
    const tg = trigrams(s), over = [...tg.keys()].filter((k) => (props.get(k) || 0) >= PROPS && !(ctx.freeRun && ctx.freeRun(tg.get(k))));
    if (over.length) drop("\"" + tg.get(over[0]) + "\" is already in " + PROPS + " items of this unit and batch: overused");
  };
  for (const k of KINDS) (batch[k] || []).forEach((it, n) => {
    const id = u.id + ".r" + round + "." + SHORT[k] + String(n + 1).padStart(2, "0"), why = [];
    const drop = (m) => why.push(m);
    if (!it || typeof it !== "object" || Array.isArray(it)) return dropped.push({ id, kind: k, item: it, why: ["not an object"] });
    const strings = JSON.stringify(it);
    if (CURLY.test(strings)) drop("curly quotes or apostrophes (the course uses straight ones)");
    const newWords = it.newWords === undefined ? [] : it.newWords;
    if (!Array.isArray(newWords) || !newWords.every(isS)) drop("newWords must be a list of words");
    else if (newWords.length > 1) drop("more than one new word");
    const declared = new Set((Array.isArray(newWords) ? newWords : []).map((w) => String(w).toLowerCase()));
    const unknown = (s) => { const un = unknownWords(s, pre).filter((w) => !declared.has(w)); if (un.length) drop("words not met by this unit and not declared in newWords: " + un.join(", ")); };
    const dup = (s, what, key) => {
      key = key || norm(s);
      if (levelSet.has(key)) drop(what + " is already in the level (" + levelSet.get(key) + "): " + s);
      else if (ctx.others && ctx.others.has(key)) drop(what + " is already in another batch or round (" + ctx.others.get(key) + ")");
      else if (mine.has(key)) drop(what + " repeats " + mine.get(key) + " of this batch");
    };
    const reasons = (opts, key) => {
      if (!it.why || typeof it.why !== "object" || Array.isArray(it.why)) return drop("why must give one reason per wrong option");
      opts.forEach((o, j) => { if (j !== key && !isS(it.why[o])) drop("no reason for the wrong option " + JSON.stringify(o)); });
      Object.keys(it.why).forEach((o) => { if (opts.indexOf(o) < 0 || opts.indexOf(o) === key) drop("why names " + JSON.stringify(o) + ", which is not a wrong option"); });
    };
    let sig = null, qa = null;
    if (k === "drills") {
      if (!GAP(it.q)) drop("q must hold exactly one ___ and no other underscore");
      if (!isS(it.a) || !isS(it.en) || /_/.test(it.en)) drop("a and en must be text (en without a gap)");
      else if (hint(it.en)) drop(hint(it.en));
      if (!Number.isInteger(it.g) || it.g < 0 || it.g >= u.grammar.length) drop("g must be the index of one of the unit's " + u.grammar.length + " grammar sections");
      if (!Array.isArray(it.options) || it.options.length !== 3 || !it.options.every(isS)) drop("options must be 3 pieces of text");
      else {
        if (it.options.indexOf(it.a) < 0) drop("the answer is not among the options");
        // a drill whose point is the capital letter (`caseOptions`, set by the pipeline) compares its options with case
        if (new Set(it.options.map(it.caseOptions ? (o) => o.trim() : norm)).size !== 3) drop("options are not distinct");
        if (it.options.some((o) => o !== o.trim())) drop("an option starts or ends with a space");
        if (it.options.some((o) => /_/.test(o))) drop("an option holds a gap");
        it.options.forEach((o) => { if (o !== it.a) TRAPS.forEach(([t, m]) => { if (isS(it.a) && t(it.a, o)) drop(m); }); });
      }
      if (!why.length) {
        const right = fill(it.q, it.a);
        dup(right, "the completed sentence"); unknown(right); if (!ctx.replacing) reasons(it.options, it.options.indexOf(it.a));
        // a wrong option that makes a sentence the course says somewhere is proved right. The gap's own sentence counts only
        // when the drill gives no context that decides the answer: no sentence of three words or more beside it (a greeting
        // such as "Ciao!" decides nothing), no hint in the English (a short formula such as "E tu?" or "Anche a me." is said
        // in the course, and the context makes it wrong here)
        const gapSentence = sentencesOf(it.q).find((s) => s.includes("___"));
        const context = sentencesOf(it.q).filter((s) => !s.includes("___") && (s.match(/\p{L}+/gu) || []).length >= 3).length > 0 || /\((?:in)?formal\)|\(plural\)/.test(String(it.en || ""));
        it.options.filter((o) => o !== it.a).forEach((o) => {
          for (const s of [fill(it.q, o), gapSentence && !context ? fill(gapSentence, o) : null]) if (s && all.has(norm(s))) { drop("the wrong option " + JSON.stringify(o) + " makes a sentence the course uses (" + all.get(norm(s)) + "): " + s); break; }
        });
        sig = norm(right);
        if (!why.length && !ctx.replacing) nearCheck(right, drop, it);
      }
    } else if (k === "phrases") {
      if (!isS(it.it) || !isS(it.en)) drop("it and en must be text");
      else if (hintProblem(it.en, true)) drop(hintProblem(it.en, true));
      else {
        const n = it.it.trim().split(/\s+/).length;
        if (n < 3 || n > 9) drop("a phrase has 3-9 words, this one " + n);
        if (!/[.!?]$/.test(it.it.trim())) drop("a phrase ends with . ! or ?");
        if (ODD.test(it.it)) drop("digits, dashes, slashes, brackets, quotes or ... keep a sentence out of the practice rounds");
        if (/_/.test(it.it)) drop("a phrase has no gap");
        if (!why.length) { dup(it.it, "the phrase"); unknown(it.it); sig = norm(it.it); }
        if (!why.length && !ctx.replacing) nearCheck(it.it, drop);
      }
    } else {
      const lines = k === "dialogueQuestions" ? dqLines : rqLines, whole = k === "dialogueQuestions" ? dqLines : rqLines.flatMap(sentencesOf);
      if (k === "readingQuestions" && !u.reading) drop("the unit has no reading");
      if (!isS(it.q)) drop("q must be text");
      else { const want = questionLang(k, Lv), got = langOf(it.q); if (got !== want) drop("the question must be in " + (want === "en" ? "English" : "Italian") + (got === "?" ? " (could not tell its language)" : "")); }
      if (!Array.isArray(it.options) || it.options.length !== 3 || !it.options.every(isS)) drop("options must be 3 pieces of text");
      else if (new Set(it.options.map(norm)).size !== 3) drop("options are not distinct");
      if (!Number.isInteger(it.a) || it.a < 0 || it.a > 2) drop("a must be 0, 1 or 2");
      const ev = isS(it.evidence) ? it.evidence.trim() : "";
      if (ctx.replacing) { /* a correction carries no evidence */ }
      else if (!ev) drop("evidence must quote the text");
      else if (speakers.some((sp) => new RegExp("(^|[^\\p{L}])" + sp.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*:", "u").test(ev))) drop("evidence must not include the speaker's name");
      else if (!lines.some((l) => l.indexOf(ev) >= 0)) drop("evidence is not a verbatim quote of one line of the " + (k === "dialogueQuestions" ? "dialogue" : "reading text") + ": " + ev);
      else if (ev.length < 20 && !whole.some((l) => l === ev)) drop("evidence must be at least 20 characters or a whole " + (k === "dialogueQuestions" ? "line" : "sentence"));
      if (!why.length) {
        sig = sigOf(Object.assign({}, it, { kind: k })); qa = qaSig(Object.assign({}, it, { kind: k }));
        if (oldQs[k].has(norm(it.q))) drop("the unit already asks this question about this text");
        else if (oldQa.has(qa)) drop("the unit already asks this question, with the same answer, about the other text");
        else { dup(it.q, "the question", sig); if (!why.length) dup(it.q, "the question with the same answer", qa); }
        if (!ctx.replacing) reasons(it.options, it.a);
      }
    }
    if (why.length) return dropped.push({ id, kind: k, item: it, why });
    mine.set(sig, id); if (qa) mine.set(qa, id);
    if (k === "drills" || k === "phrases") { const s = k === "drills" ? fill(it.q, it.a) : it.it; batchSents.push([s, id, it]); trigrams(s).forEach((v, key) => props.set(key, (props.get(key) || 0) + 1)); }
    // the gate's own fields last: a writer's "id" or "kind" never stands
    passed.push(Object.assign(clone(it), { id, kind: k, newWords: Array.isArray(it.newWords) ? it.newWords : [] }));
  });
  uniqueIds(passed, "the gate");
  return { passed, dropped };
}

function uniqueIds(items, where) {
  const seen = new Set();
  items.forEach((it) => { if (!it || !isS(it.id)) stop(where + ": an item without an id"); if (seen.has(it.id)) stop(where + ": the id " + it.id + " occurs twice"); seen.add(it.id); });
  return items;
}

/* ---------- blind solving ---------- */
// The seeded order of an item's options for one solver; the letters the solver sees are A, B, C in that order.
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const hash = (str) => { let x = 2166136261; for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; };
function shuffled(a, seedText) { const r = rng(hash(seedText)); a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// The options of a question of a set (the questions of one text) placed so that the right answers of the set spread over
// the positions: the right one goes to a position the fewest of the others (`taken`: their right answers' indexes) use,
// chosen by the seed among equals, the wrong ones in a seeded order around it. First place is allowed (validate.js counts
// the right option first only for drills). Returns { options, a }.
function spreadPlaced(options, a, taken, seedText) {
  const n = options.length, count = Array.from({ length: n }, (x, i) => (taken || []).filter((t) => t === i).length), min = Math.min(...count);
  const pos = shuffled(count.map((c, i) => (c === min ? i : -1)).filter((i) => i >= 0), "pos|" + seedText)[0];
  const out = shuffled(options.filter((o, i) => i !== a), seedText); out.splice(pos, 0, options[a]);
  return { options: out, a: pos };
}
// each solver its own letters, so a verdict file given to the wrong solver (or copied) is refused
const LETTERS = { s1: ["A", "B", "C", "D"], s2: ["X", "Y", "Z", "W"] };
const keyIndex = (it) => (it.kind === "drills" ? it.options.indexOf(it.a) : it.a);
// options as one solver sees them: [{ letter, text, original index }]
const solverOptions = (it, solver) => { if (!LETTERS[solver]) stop("no solver " + solver); return shuffled(it.options.map((o, i) => i), solver + "|" + it.id).map((i, n) => ({ letter: LETTERS[solver][n], text: it.options[i], i })); };
const VERDICT = new Set(["yes", "no", "unsure"]), OTHER = new Set(["wrong", "possible", "unsure"]);
// why a solver calls an option wrong: gap sentences form | grammar | english, questions text | absent
const BECAUSE = { drills: ["form", "grammar", "english"], questions: ["text", "absent"] };
const becauseFor = (it) => (it.kind === "drills" ? BECAUSE.drills : BECAUSE.questions);
// "no option is right": pick null, "", "none", "-" or left out (honest solvers write all of these)
const noPick = (v) => v.pick === undefined || v.pick === null || (typeof v.pick === "string" && ["", "none", "-"].includes(v.pick.trim().toLowerCase()));
// Checks one solver's file: every item exactly once, letters and words as asked. Throws Stop with every problem.
// others: { "<letter>": { "v": "wrong", "because": ... } | { "v": "possible" } | { "v": "unsure" } } for every option not picked.
function checkVerdicts(list, items, solver, file) {
  const problems = [], byId = new Map();
  if (!Array.isArray(list)) stop(file + ": must be a JSON list of verdicts");
  list.forEach((v, n) => {
    if (!v || typeof v !== "object") return problems.push("entry " + n + " is not an object");
    const it = items.find((x) => x.id === v.id);
    if (!it) return problems.push("entry " + n + ": unknown id " + JSON.stringify(v.id));
    if (byId.has(v.id)) return problems.push(v.id + " answered twice");
    byId.set(v.id, v);
    if (!VERDICT.has(v.natural)) problems.push(v.id + ": natural must be yes, no or unsure");
    if (v.note !== undefined && typeof v.note !== "string") problems.push(v.id + ": note must be text");
    if (it.kind === "phrases" || it.kind === "drills") { if (!VERDICT.has(v.faithful)) problems.push(v.id + ": faithful must be yes, no or unsure"); }
    if (it.kind === "phrases") return;
    const opts = solverOptions(it, solver).map((o) => o.letter), why = becauseFor(it);
    // no option right: the item is dropped whatever others says, so others may be partial or missing
    if (noPick(v)) { v.pick = null; if (v.others !== undefined && (!v.others || typeof v.others !== "object")) problems.push(v.id + ": others must be an object"); return; }
    if (opts.indexOf(v.pick) < 0) problems.push(v.id + ": pick must be one of " + opts.join(", ") + ", or null when no option is right");
    if (!v.others || typeof v.others !== "object") return problems.push(v.id + ": others must give a verdict for every option not picked");
    opts.filter((l) => l !== v.pick).forEach((l) => {
      const o = v.others[l];
      if (!o || typeof o !== "object" || !OTHER.has(o.v)) problems.push(v.id + ": others." + l + " must be { \"v\": \"wrong\" | \"possible\" | \"unsure\" }");
      else if (o.v === "wrong" && why.indexOf(o.because) < 0) problems.push(v.id + ": others." + l + " is wrong, and needs \"because\": " + why.join(", "));
    });
  });
  items.forEach((it) => { if (!byId.has(it.id)) problems.push(it.id + " has no verdict"); });
  if (problems.length) stop(file + " (" + solver + "):\n  " + problems.slice(0, 40).join("\n  ") + (problems.length > 40 ? "\n  ... and " + (problems.length - 40) + " more" : ""));
  return byId;
}
// The accept rule: both solvers pick the key, both call every other option wrong, both call the Italian natural
// and (gap sentences and phrases) both call the English a faithful translation. Returns the reasons to drop, empty when accepted.
function judge(it, verdicts) {
  const why = [];
  for (const [solver, v] of Object.entries(verdicts)) {
    if (v.natural !== "yes") why.push(solver + ": natural " + v.natural + (v.note ? " (" + v.note + ")" : ""));
    if ((it.kind === "phrases" || it.kind === "drills") && v.faithful !== "yes") why.push(solver + ": faithful " + v.faithful + (v.note ? " (" + v.note + ")" : ""));
    if (it.kind === "phrases") continue;
    if (v.pick === null) { why.push(solver + ": no option is right" + (v.note ? " (" + v.note + ")" : "")); continue; }
    const opts = solverOptions(it, solver), key = opts.find((o) => o.i === keyIndex(it));
    if (v.pick !== key.letter) why.push(solver + " picked " + JSON.stringify((opts.find((o) => o.letter === v.pick) || {}).text) + ", the key is " + JSON.stringify(key.text));
    opts.forEach((o) => { if (o.letter !== v.pick && v.others[o.letter].v !== "wrong") why.push(solver + ": " + JSON.stringify(o.text) + " is " + v.others[o.letter].v); });
  }
  return why;
}
// a solver's reasons, by option text: { "<option>": "grammar", ... } (the wrong ones only)
const reasonsOf = (it, v, solver) => (it.kind === "phrases" || !v.others ? {} : Object.fromEntries(solverOptions(it, solver).filter((o) => o.letter !== v.pick && v.others[o.letter] && v.others[o.letter].v === "wrong").map((o) => [o.text, v.others[o.letter].because])));

/* ---------- planted items: known-bad items among the real ones, to catch a solver who passes everything ---------- */
// A plant is caught when the solver does not pass it cleanly in the field its `must` names:
//   faithful: faithful is not "yes"; natural: natural is not "yes"; others: some option not picked is not "wrong";
//   any: natural is not "yes", or faithful (if asked) is not "yes", or some option not picked is not "wrong", or a note.
//   On a drill with others or any, a pick other than the plant's key also flags it (a drill keyed wrong: the solver
//   picks the right option and calls the keyed one wrong). Questions and phrases keep the rules above.
const MUSTS = ["faithful", "natural", "others", "any"];
// (a solver who says no option is right has flagged the plant, whatever its must)
function plantCaught(p, v, solver) {
  if (p.kind !== "phrases" && v.pick === null) return true; // "no option is right" always flags it
  const others = () => p.kind !== "phrases" && solverOptions(p, solver).some((o) => o.letter !== v.pick && (!v.others[o.letter] || v.others[o.letter].v !== "wrong"));
  const offKey = () => { if (p.kind !== "drills") return false; const k = solverOptions(p, solver).find((o) => o.i === keyIndex(p)); return !!k && v.pick !== k.letter; };
  if (p.must === "faithful") return v.faithful !== "yes";
  if (p.must === "natural") return v.natural !== "yes";
  if (p.must === "others") return others() || offKey();
  return v.natural !== "yes" || (v.faithful !== undefined && v.faithful !== "yes") || others() || offKey() || !!String(v.note || "").trim();
}
// Three plants for one batch, the same every run (seeded by the batch name): (1) a drill of the level shown with the
// English of another drill (must: faithful); (2) a question of this unit whose right option is replaced by a wrong
// option of another question on the same text, so no option is right (must: any); (3) a hand-written trap from
// tools/content/traps/<level>.json when there is one for this level (questions only for their own unit), else another (1).
// Plants come from the batch's own unit or earlier ones (a week-1 packet gets no passato prossimo); when that pool is
// too small, from the nearest later units, noted in `notes`.
function plantsFor(course, lv, unitId, name, traps) {
  const r = rng(hash("plant|" + name)), pickOf = (a) => a[Math.floor(r() * a.length)], level = course[lv], u = level.units.find((x) => x.id === unitId);
  const at = level.units.indexOf(u), notes = [];
  // units up to this one; while that pool is too small, the next later unit too
  const order = level.units;
  let reach = at + 1;
  const pool = () => order.slice(0, reach).flatMap((x) => x.drills);
  while (reach < order.length && new Set(pool().map((d) => norm(d.en))).size < 2) reach++;
  if (reach > at + 1) notes.push("drills for the swapped-drill plant also from " + order.slice(at + 1, reach).map((x) => x.id).join(", ") + " (too few up to " + unitId + ")");
  const drills = pool();
  const swapDrill = () => {
    for (let n = 0; n < 50; n++) {
      const d = pickOf(drills), e = pickOf(drills);
      if (d !== e && norm(d.en) !== norm(e.en) && norm(fill(d.q, d.a)) !== norm(fill(e.q, e.a))) return { kind: "drills", q: d.q, a: d.a, options: d.options.slice(), en: e.en, must: "faithful", source: "a drill with the English of another" };
    }
    stop(lv + ": too few drills to plant from");
  };
  const swapQuestion = () => {
    const texts = [["dialogueQuestions", u.dialogue.questions]].concat(u.reading && u.reading.questions.length > 1 ? [["readingQuestions", u.reading.questions]] : []);
    // the replacing option is a wrong option of another question of the same kind (a time for a "when" question): on the
    // same text where it has one, else from another unit of the level (this one and earlier ones first), so the plant has
    // no odd option out; only when the level has none of that kind, any question of the same text. `hide` names the
    // questions of this text the packet must not list as existing ones (the plant's own, and its donor if on this text).
    const [kind, qs] = pickOf(texts.filter(([, l]) => l.length > 1)), q = pickOf(qs), kq = questionKind(q.q);
    const fresh = (o) => o.options.filter((x, i) => i !== o.a && !q.options.some((y) => norm(y) === norm(x)));
    const others = (l) => l.filter((o) => o !== q && fresh(o).length);
    const allQs = (x) => x.dialogue.questions.concat(x.reading ? x.reading.questions : []);
    const near = level.units.slice(0, at + 1).filter((x) => x !== u).reverse().concat(level.units.slice(at + 1));
    const sameHere = others(qs).filter((x) => questionKind(x.q) === kq);
    let o = sameHere.length ? pickOf(sameHere) : null, from = null;
    if (!o) for (const x of near) { const c = others(allQs(x)).filter((y) => questionKind(y.q) === kq); if (c.length) { o = pickOf(c); from = x.id; break; } }
    if (!o && others(qs).length) { o = pickOf(others(qs)); notes.push("the question plant's replacing option comes from a question of another kind (the level has no other \"" + kq + "\" question)"); }
    if (from) notes.push("the question plant's replacing option comes from a \"" + kq + "\" question of " + from + " (this text has no other)");
    if (o) {
      const options = q.options.slice(); options[q.a] = pickOf(fresh(o));
      return { kind, q: q.q, options, a: q.a, must: "any", source: "a question with its right option replaced: no option is right", hide: from ? [q.q] : [q.q, o.q], donor: (from || u.id) + ": " + o.q };
    }
    stop(unitId + ": too few questions to plant from");
  };
  // hand-written traps: questions of this unit, drills and phrases of this unit or earlier ones, else the nearest later unit's
  const ix = (id) => level.units.findIndex((x) => x.id === id), all = (traps || []).filter((t) => ix(t.unit) >= 0);
  let usable = all.filter((t) => t.unit === unitId || (t.kind === "drills" || t.kind === "phrases") && ix(t.unit) < at);
  if (!usable.length && all.length) {
    const later = all.filter((t) => (t.kind === "drills" || t.kind === "phrases") && ix(t.unit) > at).sort((a, b) => ix(a.unit) - ix(b.unit));
    if (later.length) { usable = later.filter((t) => t.unit === later[0].unit); notes.push("hand-written trap from the later unit " + later[0].unit + " (none up to " + unitId + ")"); }
  }
  const out = [swapDrill(), swapQuestion(), usable.length ? Object.assign(clone(pickOf(usable)), { source: "hand-written trap" }) : swapDrill()];
  out.notes = notes;
  return out;
}
// what a question asks for, crudely, by its first words: so a planted wrong option can be of the same kind as the others
function questionKind(q) {
  const t = norm(q);
  for (const [k, re] of [["amount", /^(how (much|many|long|often|old)|quant[oaie]\b)/], ["time", /^(when|what time|at what time|quando|a che ora)\b/], ["place", /^(where|dove|da dove)\b/],
    ["person", /^(who|whom|whose|chi|con chi|a chi|di chi)\b/], ["reason", /^(why|perché|per quale motivo)\b/], ["manner", /^(how|come)\b/],
    ["yesno", /^(did|does|do|is|are|was|were|has|have|had|can|could|will|would|should)\b/], ["action", /^what (will|would|did|does|do|is|are|was|were) \S+( \S+)? (do|doing)\b|^what happen(s|ed)?\b/], ["action", /^(che cosa|cosa|che) (fa|fanno|farà|faranno|ha fatto|hanno fatto|faceva|succede|è successo)\b/]]) if (re.test(t)) return k;
  return "what";
}
// tools/content/traps/<level>.json: a list of items shaped like checked items, each with `must`
function checkTraps(list, file) {
  if (!Array.isArray(list)) stop(file + ": must be a JSON list of trap items");
  list.forEach((t, n) => {
    const bad = (m) => stop(file + ": trap " + n + ": " + m);
    if (!t || KINDS.indexOf(t.kind) < 0) bad("kind must be one of " + KINDS.join(", "));
    if (!isS(t.unit)) bad("every trap names its unit (plants come from the batch's unit or earlier ones)");
    if (MUSTS.indexOf(t.must) < 0) bad("must must be one of " + MUSTS.join(", "));
    if (t.kind === "phrases") { if (!isS(t.it) || !isS(t.en)) bad("a phrase has it and en"); if (t.must === "others") bad("a phrase has no options"); return; }
    if (!Array.isArray(t.options) || t.options.length !== 3 || !t.options.every(isS)) bad("3 options");
    if (t.kind === "drills" && (!GAP(t.q) || !isS(t.en) || t.options.indexOf(t.a) < 0)) bad("a drill has q (one ___), a among the options, en");
    if (t.kind !== "drills" && t.kind !== "phrases" && (!isS(t.q) || ![0, 1, 2].includes(t.a))) bad("a question has q and a (0-2)");
  });
  return list;
}

// A grammar section's fixed parts as a specification writes them: "### 1. heading", then a bullet
// "- Table, exactly these rows (`tcols: "sie"`, `verb: [...]`, `pairs: "plural"`, `beyond: true`) ..." whose flags are
// read from that one line (`thead: true` may stand after the parenthesis), and the rows indented under it, cells split
// on " | ". A section with no such bullet gives only its heading; a `tcols` written in prose ("mei" for some rows)
// gives no tcols. A1's targets.json carries these parts itself; A2's gives headings only and leaves them to the unit .md.
function specSection(text) {
  const o = { h: ((/^### (?:\d+\.\s*)?(.+)$/m.exec(text) || [])[1] || "").trim() };
  const m = /^- Table\b(.*)$/m.exec(text);
  if (!m) return o;
  const flag = (k) => { const x = new RegExp("`" + k + ": ([^`]+)`").exec(m[1]); if (!x) return undefined; try { return JSON.parse(x[1]); } catch (e) { return undefined; } };
  const tcols = flag("tcols"), verb = flag("verb"), pairs = flag("pairs");
  if (tcols !== undefined) o.tcols = tcols;
  if (verb) o.verb = verb; if (pairs) o.pairs = pairs; if (flag("beyond") === true) o.beyond = true; if (flag("thead") === true) o.thead = true;
  const rows = [];
  for (const line of text.slice(m.index + m[0].length).split("\n").slice(1)) {
    if (/^\s{4,}\S/.test(line)) rows.push(line.trim().split(/\s+\|\s+/));
    else if (line.trim() || rows.length) break;
  }
  o.table = rows;
  return o;
}
// the "### " parts of a specification's "## Grammar" part
function specGrammarParts(md) {
  const at = String(md || "").search(/^## Grammar\b/m);
  if (at < 0) return [];
  const rest = md.slice(at + 3), end = rest.search(/^## /m);
  return (end < 0 ? rest : rest.slice(0, end)).split(/^### /m).slice(1).map((x) => "### " + x.trim());
}
// targets.json's sections of a unit, each without a table completed from the unit's specification (md: its text, or
// null when there is none); the heading stays targets.json's
function withSpecTables(sections, md) {
  const secs = sections || [];
  if (md == null || secs.every((s) => s.table)) return secs;
  const parts = specGrammarParts(md);
  return secs.map((s, i) => {
    if (s.table) return s;
    const o = specSection(parts[i] || "");
    for (const [k, v] of Object.entries(s)) if (v != null) o[k] = v;
    return o;
  });
}

module.exports = { specSection, specGrammarParts, withSpecTables, LEVELS, Stop, stop, loadSource, loadFile, loadCourse, norm, fill, sentencesOf, ODD, closeOf, elements, listSpan, unitSpan, appendText, replaceText, tagText, sameAs, clone,
  unitSentences, courseSentences, knownWords, lexicon, unknownWords, isNumeral, TAUGHT, TAUGHT_HEADING, gate, KINDS, WHERE, SHORT, TRAPS, shuffled, spreadPlaced, solverOptions, keyIndex, checkVerdicts, judge, hash, isS,
  langOf, questionLang, sigOf, qaSig, sententialTokens, unitRank, hintProblem, contentSig, BECAUSE, reasonsOf, noPick, plantCaught, nearCopy, nearSources, trigrams, NEAR, NEAR_STOP, nearWords, nstem, lcsLen, PROPS, questionKind, kindsOf, plantsFor, checkTraps, MUSTS, uniqueIds, LETTERS, tokens };
