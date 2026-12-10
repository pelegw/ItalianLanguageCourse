#!/usr/bin/env node
/* What a staged level still lacks against its targets (tools/content/specs/<level>/targets.json).

     node tools/coverage.js a1 [--file content/next/a1.js] [--targets tools/content/specs/a1/targets.json]

   Checks the headwords per field and in all, the required words, the grammar sections and their tables (every cell),
   the forms the targets list (present tables, participles), the per-unit counts (phrases, drills per section,
   questions, true or false, tasks, order runs), the transaction and its everyday texts by type, the monologues, the
   writing tasks, the level's totals and the grammar checklist. Prints what is missing and exits 1 when anything is. */
"use strict";
const fs = require("node:fs"), path = require("node:path");
const ROOT = path.join(__dirname, "..");
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const lv = String(argv.find((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1].startsWith("--"))) || "").toLowerCase();
if (!/^(a1|a2|b1|b2)$/.test(lv)) { console.error("usage: node tools/coverage.js a1 [--file content/next/a1.js] [--targets FILE]"); process.exit(2); }
const file = path.resolve(opt("--file", path.join(ROOT, "content", "next", lv + ".js"))), tfile = path.resolve(opt("--targets", path.join(ROOT, "tools", "content", "specs", lv, "targets.json")));
const fail = (m) => { console.error(m); process.exit(2); };
if (!fs.existsSync(tfile)) fail("no targets file " + tfile);
const T = JSON.parse(fs.readFileSync(tfile, "utf8"));
let mod = null;
if (fs.existsSync(file)) { try { new Function("ITALIANO", fs.readFileSync(file, "utf8"))({ register: (m) => { mod = m; } }); } catch (e) { fail(file + ": " + e.message); } }
mod = mod || { units: [] };
const missing = [], warn = [];
const miss = (where, m) => missing.push(where + ": " + m);
const norm = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[.,!?;:"«»()[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const wc = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const pu = T.perUnit || {}, tot = T.totals || {};
const between = (n, r) => !Array.isArray(r) || (n >= r[0] && n <= r[1]);
const unitOf = (id) => mod.units.find((u) => u.id === id);
const sectionOf = (ref) => { const m = /^(\S+) s(\d+)$/.exec(ref || ""); const u = m && unitOf(m[1]); return u ? (u.grammar || [])[Number(m[2]) - 1] : null; };
const cells = (g) => (g && g.table ? g.table.flat().flatMap((c) => String(c).split(/\s*\/\s*/)).map((c) => c.replace(/[!?]+$/, "").trim()) : []);
const heads = new Map();

for (const t of T.unitList || []) {
  const u = unitOf(t.id), at = t.id;
  if (!u) { miss(at, "not in the staged file"); continue; }
  if (t.title && u.title !== t.title) miss(at, "title " + JSON.stringify(u.title) + ", want " + JSON.stringify(t.title));
  // headwords: per field (the unit's `fields` runs), in all, and the required, kept and moved words
  const vocab = (u.vocab || []).map((v) => v[0]);
  if (t.headwords && vocab.length !== t.headwords) miss(at, vocab.length + " headwords, want " + t.headwords);
  (t.fields || []).forEach((f, i) => {
    const run = (u.fields || []).find((x) => x.en === f.name);
    if (!run) return miss(at, "no field \"" + f.name + "\" in the unit's fields");
    const n = run.to - run.from + 1;
    if (n !== f.headwords) miss(at, "field \"" + f.name + "\": " + n + " headwords, want " + f.headwords);
    const mine = vocab.slice(run.from, run.to + 1);
    [].concat(f.required || [], f.kept || [], f.fromA2 || []).forEach((w) => { if (mine.indexOf(w) < 0) miss(at, "field \"" + f.name + "\" lacks " + w); });
    void i;
  });
  vocab.forEach((w) => { const k = norm(w); if (heads.has(k)) miss(at, "headword " + w + " is also in " + heads.get(k)); else heads.set(k, at); });
  // grammar sections, exactly as specified
  const secs = t.sections || [];
  if ((u.grammar || []).length !== secs.length) miss(at, (u.grammar || []).length + " grammar sections, want " + secs.length);
  secs.forEach((s, i) => {
    const g = (u.grammar || [])[i]; if (!g) return;
    if (g.h !== s.h) miss(at, "section " + (i + 1) + " heading " + JSON.stringify(g.h) + ", want " + JSON.stringify(s.h));
    for (const k of ["table", "tcols", "verb", "pairs", "beyond"]) { const want = s[k] === null || s[k] === false ? undefined : s[k]; if (!same(g[k], want)) miss(at, "section " + (i + 1) + " " + k + " is not as specified"); }
    if (!g.body || !(g.examples || []).length) miss(at, "section " + (i + 1) + " has no body or examples");
  });
  if (t.qlang === "it" && u.qlang !== "it") miss(at, "questions must be in Italian (qlang \"it\")");
  if (t.dialogue && t.dialogue.cast && !same(Object.entries((u.dialogue || {}).cast || {}).sort(), Object.entries(t.dialogue.cast).sort())) miss(at, "dialogue cast is not " + JSON.stringify(t.dialogue.cast));
  if (!between(((u.dialogue || {}).lines || []).length, (pu.dialogue || {}).lines)) miss(at, "dialogue lines " + ((u.dialogue || {}).lines || []).length);
  // the transaction and its everyday texts
  if (t.pratica) {
    const p = u.pratica;
    if (!p) miss(at, "no transaction (pratica)");
    else {
      if (t.pratica.title && p.title !== t.pratica.title) miss(at, "transaction title " + JSON.stringify(p.title) + ", want " + JSON.stringify(t.pratica.title));
      if (!between(p.lines.length, (pu.pratica || {}).lines)) miss(at, "transaction lines " + p.lines.length);
      if (!between((p.phrases || []).length, (pu.pratica || {}).useful)) miss(at, "useful phrases " + (p.phrases || []).length);
    }
    const want = (t.pratica.realia || []).map((r) => r.type), got = (u.realia || []).map((r) => r.type);
    if (!same(got, want)) miss(at, "everyday texts " + JSON.stringify(got) + ", want " + JSON.stringify(want));
    (u.realia || []).forEach((r, i) => { if (r && r.type === "form" && !(r.fields || []).length) miss(at, "everyday text " + (i + 1) + " (form): no fields yet"); else if (r && r.type !== "form" && !r.tf && !r.questions) miss(at, "everyday text " + (i + 1) + " (" + r.type + "): no true or false or questions yet"); });
  }
  const mono = ((tot.monologues || {}).list || []).filter((m) => m.unit === t.id);
  if (!same((u.listen || []).map((m) => m.kind + "/" + m.voice), mono.map((m) => m.kind + "/" + m.voice))) miss(at, "monologues " + JSON.stringify((u.listen || []).map((m) => m.kind)) + ", want " + JSON.stringify(mono.map((m) => m.kind)));
  (u.listen || []).forEach((m, i) => { if (!between(wc(m.text), (tot.monologues || {}).words)) miss(at, "monologue " + (i + 1) + ": " + wc(m.text) + " words"); });
  if (t.writing1 && !u.writing) miss(at, "no writing task 1");
  if (t.writing2 && !(u.writing2 && u.writing2.kind === t.writing2)) miss(at, "no writing task 2 (" + t.writing2 + ")");
  else if (t.writing2 === "request" && !(u.writing2.model && u.writing2.prompt)) miss(at, "writing task 2 (request) without its prompt and model");
  else if (t.writing2 === "form") { const r = (u.realia || [])[u.writing2.realia]; if (!r || r.type !== "form" || !(r.fields || []).some((f) => f[1] != null)) miss(at, "writing task 2 (form): its form has no fields to fill in yet"); }
  // counts
  const c = t.counts || {}, d = pu.drills || {};
  if (c.phrases && (u.phrases || []).length < c.phrases) miss(at, (u.phrases || []).length + " phrases, want " + c.phrases);
  const drills = u.drills || [];
  if (d.min && drills.length < d.min) miss(at, drills.length + " drills, want " + d.min + "-" + d.max);
  if (d.max && drills.length > d.max) miss(at, drills.length + " drills, at most " + d.max);
  if (d.perSection) (u.grammar || []).forEach((g, i) => { const n = drills.filter((x) => x.g === i).length; if (n < d.perSection) miss(at, "section " + (i + 1) + ": " + n + " drills, want " + d.perSection); });
  if (c.dialogueQuestions && ((u.dialogue || {}).questions || []).length < c.dialogueQuestions) miss(at, "dialogue questions " + ((u.dialogue || {}).questions || []).length + ", want " + c.dialogueQuestions);
  if (c.readingQuestions && ((u.reading || {}).questions || []).length < c.readingQuestions) miss(at, "reading questions " + ((u.reading || {}).questions || []).length + ", want " + c.readingQuestions);
  const tfLists = [["dialogue", (u.dialogue || {}).tf], ["transaction", (u.pratica || {}).tf], ["reading", (u.reading || {}).tf]].concat((u.realia || []).map((r, i) => ["realia " + (i + 1), r.tf]), (u.listen || []).map((m, i) => ["monologue " + (i + 1), m.tf])).filter(([, l]) => Array.isArray(l) && l.length);
  const tfAll = tfLists.reduce((n, [, l]) => n + l.length, 0);
  if (c.tfMin && tfAll < c.tfMin) miss(at, tfAll + " true-or-false statements, want " + c.tfMin);
  if (c.tfTexts && tfLists.length < c.tfTexts) miss(at, "true or false on " + tfLists.length + " texts, want " + c.tfTexts);
  tfLists.forEach(([w, l]) => { if (!between(l.length, (pu.tf || {}).perText)) warn.push(at + ": " + w + " has " + l.length + " true-or-false statements (target " + (pu.tf || {}).perText + ")"); });
  if (c.listenQuestions) { const n = (u.listen || []).reduce((s, m) => s + (m.questions || []).length, 0); if (n < c.listenQuestions) miss(at, n + " monologue questions, want " + c.listenQuestions); }
  const tasks = u.tasks || [], tk = pu.tasks || {};
  if (c.tasks && tasks.length < Math.min(c.tasks, tk.min || c.tasks)) miss(at, tasks.length + " tasks, want " + (tk.min || c.tasks) + "-" + (tk.max || c.tasks));
  ["match", "sort", "passage"].forEach((k) => { if (tk[k] && tasks.filter((x) => x.t === k).length < tk[k]) miss(at, tasks.filter((x) => x.t === k).length + " " + k + " tasks, want " + tk[k]); });
  if (tk.transform && tasks.filter((x) => x.t === "transform").length < [].concat(tk.transform)[0]) warn.push(at + ": " + tasks.filter((x) => x.t === "transform").length + " transformations (target " + [].concat(tk.transform).join("-") + " where the unit has such a contrast)");
  const runs = [(u.dialogue || {}).order, (u.pratica || {}).order, (u.reading || {}).order].reduce((n, l) => n + (l || []).length, 0);
  if (c.orderRuns && runs < c.orderRuns) miss(at, runs + " order runs, want " + c.orderRuns);
}
// the level's totals
const all = mod.units;
if (tot.headwords && tot.headwords.min && heads.size < tot.headwords.min) miss("level", heads.size + " headwords, want " + tot.headwords.min);
const nFields = all.reduce((n, u) => n + (u.fields || []).length, 0);
if (tot.fields && tot.fields.min && nFields < tot.fields.min) miss("level", nFields + " lexical fields, want " + tot.fields.min);
const nSec = all.reduce((n, u) => n + (u.grammar || []).length, 0);
if (tot.sections && tot.sections.exact && nSec !== tot.sections.exact) miss("level", nSec + " grammar sections, want " + tot.sections.exact);
for (const [k, key] of [["dialogues", "dialogue"], ["transactions", "pratica"], ["readings", "reading"]]) if (tot[k] && tot[k].exact) { const n = all.filter((u) => u[key]).length; if (n !== tot[k].exact) miss("level", n + " " + k + ", want " + tot[k].exact); }
if (tot.monologues && tot.monologues.min) { const n = all.reduce((s, u) => s + (u.listen || []).length, 0); if (n < tot.monologues.min) miss("level", n + " monologues, want " + tot.monologues.min); }
if (tot.realia && tot.realia.min) { const n = all.reduce((s, u) => s + (u.realia || []).length, 0); if (n < tot.realia.min) miss("level", n + " everyday texts, want " + tot.realia.min); }
// forms: each listed verb's present (or participle) in the table of the section named
const forms = T.forms || {};
for (const [verb, ref] of Object.entries((tot.presentTables || {}).verbs || {})) {
  const g = sectionOf(ref), want = (forms.present || {})[verb] || [];
  if (!g) { miss(ref, "no section for the present of " + verb); continue; }
  want.forEach((f) => { if (cells(g).indexOf(f) < 0) miss(ref, "the present of " + verb + " lacks " + f); });
}
for (const [verb, ref] of Object.entries((tot.irregularParticiples || {}).verbs || {})) {
  const g = sectionOf(ref), want = (forms.participles || {})[verb];
  if (!g) { miss(ref, "no section for the participle of " + verb); continue; }
  if (want && !cells(g).some((c) => c === want || c.split(/\s+/).indexOf(want) >= 0)) miss(ref, "the participle " + want + " (" + verb + ") is not in its table");
}
// the grammar checklist: every line's section is there
(T.checklist || []).forEach((c) => { const u = unitOf(c.unit); if (!u || !(u.grammar || [])[c.section - 1]) miss("checklist", c.area + " / " + c.item + ": " + c.unit + " s" + c.section + " missing"); });

console.log(path.relative(process.cwd(), file) + ": " + all.length + " of " + (T.unitList || []).length + " units staged");
warn.forEach((w) => console.log("  ! " + w));
missing.forEach((m) => console.log("  ✗ " + m));
console.log(missing.length ? "coverage: " + missing.length + " missing" : "coverage: OK");
process.exit(missing.length ? 1 : 0);
