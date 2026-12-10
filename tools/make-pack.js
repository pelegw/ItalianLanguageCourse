// Generates a language-pack skeleton with every English string of the app and the course.
// usage: node tools/make-pack.js <code> "<Native name>" "<English name>" [rtl]   e.g.  node tools/make-pack.js ru "Русский" "Russian"
//        node tools/make-pack.js he "עברית" "Hebrew" rtl
// Output: content/lang/<code>.js. Translate the values, then add  <script src="content/lang/<code>.js"></script>
// after the content scripts in index.html. Anything left as "" falls back to English.
const fs = require("fs"), path = require("path");
const [code, name, english, rtl] = process.argv.slice(2);
if (!code || (!name && !fs.existsSync(path.join(__dirname, "..", "content", "lang", code + ".js")))) { console.error("usage: node tools/make-pack.js <code> <Native name> <English name> [rtl]"); process.exit(1); }
const root = path.join(__dirname, "..");
const levels = {};
global.ITALIANO = { register: (m) => { levels[m.level] = m; } };
for (const f of ["a1", "a2", "b1", "b2"]) new Function(fs.readFileSync(path.join(root, "content", f + ".js"), "utf8"))();

const ui = {};
for (const f of fs.readdirSync(path.join(root, "js"))) {
  const src = fs.readFileSync(path.join(root, "js", f), "utf8");
  for (const m of src.matchAll(/\bt\("((?:[^"\\]|\\.)*)"/g)) ui[JSON.parse('"' + m[1] + '"')] = "";
  for (const region of src.matchAll(/\/\* i18n:start \*\/([\s\S]*?)\/\* i18n:end \*\//g))
    for (const m of region[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)) { const s = JSON.parse('"' + m[1] + '"'); if (/[a-z]{3}/.test(s) && /^[A-Z]/.test(s)) ui[s] = ""; }
}
const blank = (x) => (Array.isArray(x) ? x.map(blank) : "");
const en = (s) => "EN: " + s; // shown to the translator as a comment-like hint; replaced by the translation
// Which cells of a table row are English (e) or mixed (m): the same rule as ITALIANO.cellKinds in js/core.js.
const kinds = (g, ri) => { const n = g.table[ri].length, k = Array.isArray(g.tcols) ? g.tcols[ri] : g.tcols; return g.thead && ri === 0 && !(Array.isArray(g.tcols) && k && k.length === n) ? "e".repeat(n) : (typeof k === "string" && k.length === n ? k : "-".repeat(n)); };
// a question in Italian (a unit with qlang "it") carries `en`, its gloss: only that is translated
const qs = (list) => (list || []).map((q) => (q.en != null ? { en: en(q.en) } : { q: en(q.q), options: q.options.map(en) }));
const tfs = (list) => (list || []).map((x) => en(x[2]));
const units = {}, lv = {};
for (const L in levels) {
  // the level's own mock-exam tasks: the writing prompts, the forms' source translations, the speaking prompts and points,
  // the examiner's questions' English
  const ex = levels[L].exam;
  lv[L] = Object.assign({ blurb: en(levels[L].blurb) }, ex ? { exam: { writing: (ex.writing || []).map((w) => ({ prompt: en(w.prompt) })), forms: (ex.forms || []).map((f) => (f.en ? { en: en(f.en) } : {})),
    speaking: (ex.speaking || []).map((x) => ({ prompt: en(x.prompt), points: x.points.map(en) })), questions: (ex.questions || []).map((q) => en(q[1])) } } : {});
  for (const u of levels[L].units) {
    units[u.id] = {
      subtitle: en(u.subtitle), goals: u.goals.map(en),
      vocab: u.vocab.map((v) => [en(v[1]), en(v[3])]),
      grammar: u.grammar.map((g) => ({ h: en(g.h), body: en(g.body), table: g.table ? g.table.map((r, ri) => { const k = kinds(g, ri); return r.map((c, j) => (k[j] === "e" || k[j] === "m" ? en(c) : c)); }) : undefined, examples: g.examples.map((e) => en(e[1])) })),
      phrases: u.phrases.map((p) => en(p[1])),
      dialogue: Object.assign({ setting: en(u.dialogue.setting), lines: u.dialogue.lines.map((l) => en(l[2])), questions: qs(u.dialogue.questions) }, u.dialogue.tf ? { tf: u.dialogue.tf.map((x) => en(x[2])) } : {}),
      drills: u.drills.map((d) => en(d.en)),
      roleplay: { scenario: en(u.roleplay.scenario) }, culture: en(u.culture),
      reading: u.reading ? Object.assign(u.reading.en ? { en: en(u.reading.en) } : {}, L[0] === "A" ? { questions: qs(u.reading.questions) } : {}, u.reading.tf ? { tf: u.reading.tf.map((x) => en(x[2])) } : {}) : undefined,
      // the written tasks, one entry each by position (an empty object where nothing is English): a sort's ask and bins (not
      // bins marked binsIt, which are Italian), a passage's or a transformation's en, a "signs" match's meanings (right)
      tasks: u.tasks ? u.tasks.map((k) => (k.t === "sort" ? Object.assign({ ask: en(k.ask) }, k.binsIt ? {} : { bins: k.bins.map(en) }) : k.t === "passage" || k.t === "transform" ? { en: en(k.en) }
        : k.t === "match" && k.kind === "signs" ? { right: k.pairs.map((x) => en(x[1])) } : {})) : undefined,
      // In pratica: the transaction (setting, line translations, useful phrases' function and translation, true/false), and
      // each realia and monologue (its translation, true/false, questions, a map's routes), one entry each by position
      pratica: u.pratica ? { setting: en(u.pratica.setting), lines: u.pratica.lines.map((l) => en(l[2])), phrases: (u.pratica.phrases || []).map((x) => [en(x[0]), en(x[2])]), tf: tfs(u.pratica.tf) } : undefined,
      realia: u.realia ? u.realia.map((x) => Object.assign(x.en ? { en: en(x.en) } : {}, x.tf ? { tf: tfs(x.tf) } : {}, x.questions ? { questions: qs(x.questions) } : {}, x.routes ? { routes: x.routes.map((r) => en(r[1])) } : {})) : undefined,
      listen: u.listen ? u.listen.map((x) => Object.assign({ en: en(x.en) }, x.tf ? { tf: tfs(x.tf) } : {}, x.questions ? { questions: qs(x.questions) } : {})) : undefined,
      writing: u.writing ? { prompt: en(u.writing.prompt) } : undefined,
      writing2: u.writing2 && u.writing2.prompt ? { prompt: en(u.writing2.prompt) } : undefined,
      speaking: u.speaking ? { prompt: en(u.speaking.prompt), points: u.speaking.points.map(en) } : undefined,
    };
  }
}
const out = path.join(root, "content", "lang", code + ".js");
// An existing pack is updated, not replaced: every translation already made is kept and only strings that are
// new come back as "EN: ..." or "". Content lists only grow at the end (tools/SCHEMA.md), so a list that grew keeps the
// translations of its first entries and offers the new ones; a list that shrank has moved, and all its translations
// are dropped with a warning. Every change of length is printed. If you reword English in the course, delete the old
// translation of that string in the pack so it is offered again.
let old = null;
if (fs.existsSync(out)) { global.ITALIANO.addLanguage = (p) => { old = p; }; new Function("ITALIANO", fs.readFileSync(out, "utf8"))(global.ITALIANO); }
const done = (v) => typeof v === "string" && v !== "" && !/^EN: /.test(v);
const changes = [];
const keep = (fresh, was, at) => {
  if (typeof fresh === "string") return done(was) ? was : fresh;
  if (Array.isArray(fresh)) {
    if (!Array.isArray(was)) return fresh;
    if (was.length !== fresh.length) changes.push([at, was.length, fresh.length]);
    if (was.length > fresh.length) return fresh; // shrank: the entries have moved, so no translation can be trusted
    return fresh.map((v, i) => (i < was.length ? keep(v, was[i], at + "[" + i + "]") : v));
  }
  if (fresh && typeof fresh === "object") { const o = {}; for (const k in fresh) o[k] = keep(fresh[k], was && typeof was === "object" ? was[k] : undefined, at + "." + k); return o; }
  return fresh;
};
let kept = 0;
if (old) {
  for (const k in ui) if (done((old.ui || {})[k])) { ui[k] = old.ui[k]; kept++; }
  for (const L in lv) lv[L] = keep(lv[L], (old.levels || {})[L], "levels." + L);
  for (const id in units) { const t = units[id].grammar.map((g) => g.table); units[id] = keep(units[id], (old.units || {})[id], id); units[id].grammar.forEach((g, i) => { const was = (((old.units || {})[id] || {}).grammar || [])[i]; if (t[i] && was && was.table && JSON.stringify(was.table.map((r) => r.length)) === JSON.stringify(t[i].map((r) => r.length))) g.table = was.table; }); }
}
for (const [at, a, b] of changes) {
  if (b > a) console.log("grew   " + at + ": " + a + " -> " + b + " (the first " + a + " kept, " + (b - a) + " new)");
  else console.warn("\n!!! SHRANK " + at + ": " + a + " -> " + b + ". Content lists must only grow at the end; every translation in this list was dropped.\n");
}
const pack = { code: code, name: name || (old && old.name), english: english || (old && old.english) || name, dir: rtl === "rtl" || (old && old.dir === "rtl" && rtl !== "ltr") ? "rtl" : "ltr", ui, levels: lv, units };
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, "/* Language pack: " + pack.name + ". Replace every \"EN: ...\" value with its translation (drop the EN: prefix).\n   In `ui`, fill in the empty strings. Grammar `table` rows: translate only the cells that are English.\n   Never translate Italian. Values still starting with \"EN: \" or left empty fall back to English. */\nITALIANO.addLanguage(" + JSON.stringify(pack, null, 1) + ");\n");
console.log("wrote", out, Object.keys(ui).length, "interface strings,", Object.keys(units).length, "units" + (old ? ", kept " + kept + " interface translations and the unit translations already made" : ""));
