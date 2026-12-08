// Generates a language-pack skeleton with every English string of the app and the course.
// usage: node tools/make-pack.js <code> "<Native name>" "<English name>" [rtl]   e.g.  node tools/make-pack.js ru "Русский" "Russian"
//        node tools/make-pack.js he "עברית" "Hebrew" rtl
// Output: content/lang/<code>.js. Translate the values, then add  <script src="content/lang/<code>.js"></script>
// after the content scripts in index.html. Anything left as "" falls back to English.
const fs = require("fs"), path = require("path");
const [code, name, english, rtl] = process.argv.slice(2);
if (!code || !name) { console.error("usage: node tools/make-pack.js <code> <Native name> <English name> [rtl]"); process.exit(1); }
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
const qs = (list) => (list || []).map((q) => ({ q: en(q.q), options: q.options.map(en) }));
const units = {}, lv = {};
for (const L in levels) {
  lv[L] = { blurb: en(levels[L].blurb) };
  for (const u of levels[L].units) {
    units[u.id] = {
      subtitle: en(u.subtitle), goals: u.goals.map(en),
      vocab: u.vocab.map((v) => [en(v[1]), en(v[3])]),
      grammar: u.grammar.map((g) => ({ h: en(g.h), body: en(g.body), table: g.table || undefined, examples: g.examples.map((e) => en(e[1])) })),
      phrases: u.phrases.map((p) => en(p[1])),
      dialogue: { setting: en(u.dialogue.setting), lines: u.dialogue.lines.map((l) => en(l[2])), questions: qs(u.dialogue.questions) },
      drills: u.drills.map((d) => en(d.en)),
      roleplay: { scenario: en(u.roleplay.scenario) }, culture: en(u.culture),
      reading: u.reading ? Object.assign(u.reading.en ? { en: en(u.reading.en) } : {}, L[0] === "A" ? { questions: qs(u.reading.questions) } : {}) : undefined,
      writing: u.writing ? { prompt: en(u.writing.prompt) } : undefined,
      speaking: u.speaking ? { prompt: en(u.speaking.prompt), points: u.speaking.points.map(en) } : undefined,
    };
  }
}
const pack = { code, name, english: english || name, dir: rtl === "rtl" ? "rtl" : "ltr", ui, levels: lv, units };
const out = path.join(root, "content", "lang", code + ".js");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, "/* Language pack: " + name + ". Replace every \"EN: ...\" value with its translation (drop the EN: prefix).\n   In `ui`, fill in the empty strings. Grammar `table` rows: translate only the cells that are English.\n   Never translate Italian. Values still starting with \"EN: \" or left empty fall back to English. */\nITALIANO.addLanguage(" + JSON.stringify(pack, null, 1) + ");\n");
console.log("wrote", out, Object.keys(ui).length, "interface strings,", Object.keys(units).length, "units");
