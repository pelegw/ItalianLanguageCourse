// What a language pack holds for each unit and level, in one place, for tools/make-pack.js, tools/pack-sums.js and
// tools/pack-carry.js. `shape(u, L)` is the pack entry of a unit as make-pack writes it, except that every translatable
// string is a slot { en, it, who } (its English, the Italian it belongs to, and for a line of a dialogue or transaction its
// speaker's sex) and every table cell that is not translated is { lit: cell }. `render` turns that into the pack's own
// values; `align` and `lists` walk it beside a pack.
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.join(__dirname, "..");
const LEVELS = ["a1", "a2", "b1", "b2"];

// A file, or "REF:path" for that path as it is in git at REF (e.g. "main:content/a1.js").
function readSource(spec, root) {
  const m = /^([^:\\/][^:]*):(.+)$/.exec(spec);
  if (m && !fs.existsSync(path.resolve(root || ROOT, spec))) return cp.execFileSync("git", ["show", m[1] + ":" + m[2]], { cwd: root || ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
  return fs.readFileSync(path.resolve(root || ROOT, spec), "utf8");
}
const exists = (spec, root) => { try { readSource(spec, root); return true; } catch (e) { return false; } };
function loadLevel(spec, root) {
  let m = null;
  new Function("ITALIANO", readSource(spec, root))({ register: (x) => { m = x; } });
  if (!m) throw new Error(spec + " does not call ITALIANO.register");
  return m;
}
function loadPack(spec, root) {
  let p = null;
  new Function("ITALIANO", readSource(spec, root))({ addLanguage: (x) => { p = x; } });
  if (!p) throw new Error(spec + " does not call ITALIANO.addLanguage");
  return p;
}
const HEADER = "/* Language pack: {name}. Replace every \"EN: ...\" value with its translation (drop the EN: prefix).\n   In `ui`, fill in the empty strings. Grammar `table` rows: translate only the cells that are English.\n   Never translate Italian. Values still starting with \"EN: \" or left empty fall back to English. */\n";
const packText = (pack) => HEADER.replace("{name}", pack.name) + "ITALIANO.addLanguage(" + JSON.stringify(pack, null, 1) + ");\n";

// The speaker's voice as js/core.js guesses it from the name (genderOf), read from there so the two never differ.
const genderOf = (() => {
  const src = fs.readFileSync(path.join(ROOT, "js", "core.js"), "utf8");
  const re = (n) => new RegExp(src.match(new RegExp("const " + n + " = /(.*)/i;"))[1], "i");
  const M = re("MALE"), F = re("FEMALE");
  return (name) => (M.test(name) ? "m" : F.test(name) ? "f" : /a$/i.test(String(name).trim()) ? "f" : "m");
})();
const sexOf = (name, cast) => (cast && (cast[name] === "m" || cast[name] === "f") ? cast[name] : genderOf(name));

// Which cells of a table row are English (e) or mixed (m): the same rule as ITALIANO.cellKinds in js/core.js.
const kinds = (g, ri) => { const n = g.table[ri].length, k = Array.isArray(g.tcols) ? g.tcols[ri] : g.tcols; return g.thead && ri === 0 && !(Array.isArray(g.tcols) && k && k.length === n) ? "e".repeat(n) : (typeof k === "string" && k.length === n ? k : "-".repeat(n)); };
const fill = (q, a) => String(q).replace("___", a);
const realiaText = (x) => [x.title].concat(x.head || [], (x.rows || []).map((r) => r.join(" ")), x.lines || [], (x.fields || []).map((f) => f[0] + (f[1] != null ? ": " + f[1] : "")), x.source ? [x.source] : [],
  (x.streets || []).map((y) => y[0]), (x.places || []).map((y) => y[0]), (x.routes || []).map((y) => y[0])).filter(Boolean).join("\n");

const S = (en, it, who) => ({ $: 1, en: String(en), it: it == null ? "" : String(it), who: who || "" });
const isSlot = (x) => !!x && typeof x === "object" && x.$ === 1;
const isLit = (x) => !!x && typeof x === "object" && "lit" in x && Object.keys(x).length === 1;
// a question in Italian (a unit with qlang "it") carries `en`, its gloss: only that is translated. ctx: the Italian the
// question is about (an English question has no Italian of its own)
const qs = (list, ctx) => (list || []).map((q) => (q.en != null ? { en: S(q.en, q.q + " / " + q.options.join(" / ")) } : { q: S(q.q, ctx), options: q.options.map((o) => S(o, ctx + "\n" + q.q)) }));
const tfs = (list) => (list || []).map((x) => S(x[2], x[0]));
const lines = (list, cast) => list.map((l) => S(l[2], l[1], sexOf(l[0], cast)));

function shape(u, L) {
  const dlgIt = u.dialogue.lines.map((l) => l[1]).join("\n");
  return {
    subtitle: S(u.subtitle), goals: u.goals.map((g) => S(g)),
    vocab: u.vocab.map((v) => [S(v[1], v[0]), S(v[3], v[2])]),
    // the vocabulary's fields (runs of entries): their English names, with the headwords they cover
    fields: u.fields ? u.fields.map((f) => S(f.en, u.vocab.slice(f.from, f.to + 1).map((v) => v[0]).join(", "))) : undefined,
    grammar: u.grammar.map((g) => ({ h: S(g.h), body: S(g.body),
      table: g.table ? g.table.map((r, ri) => { const k = kinds(g, ri), it = r.filter((c, j) => k[j] !== "e" && k[j] !== "m").join(" | "); return r.map((c, j) => (k[j] === "e" || k[j] === "m" ? S(c, it) : { lit: c })); }) : undefined,
      examples: g.examples.map((e) => S(e[1], e[0])) })),
    phrases: u.phrases.map((p) => S(p[1], p[0])),
    dialogue: Object.assign({ setting: S(u.dialogue.setting), lines: lines(u.dialogue.lines, u.dialogue.cast), questions: qs(u.dialogue.questions, dlgIt) }, u.dialogue.tf ? { tf: tfs(u.dialogue.tf) } : {}),
    drills: u.drills.map((d) => S(d.en, fill(d.q, d.a))),
    roleplay: { scenario: S(u.roleplay.scenario) }, culture: S(u.culture),
    // B1 and B2 questions on the reading are in Italian, so they have nothing to translate
    reading: u.reading ? Object.assign(u.reading.en ? { en: S(u.reading.en, u.reading.text) } : {}, L[0] === "A" ? { questions: qs(u.reading.questions, u.reading.text) } : {}, u.reading.tf ? { tf: tfs(u.reading.tf) } : {}) : undefined,
    // the written tasks, one entry each by position (an empty object where nothing is English): a sort's ask and bins (not
    // bins marked binsIt, which are Italian), a passage's or a transformation's en, a "signs" match's meanings (right)
    tasks: u.tasks ? u.tasks.map((k) => (k.t === "sort" ? Object.assign({ ask: k.askIt ? S(k.ask, k.askIt) : S(k.ask) }, k.binsIt ? {} : { bins: k.bins.map((b) => S(b)) })
      : k.t === "passage" ? { en: S(k.en, k.text.split("___").map((x, i) => x + (k.gaps[i] ? k.gaps[i].a : "")).join("")) } : k.t === "transform" ? { en: S(k.en, k.a) }
      : k.t === "match" && k.kind === "signs" ? { right: k.pairs.map((x) => S(x[1], x[0])) } : {})) : undefined,
    // In pratica: the transaction (setting, line translations, useful phrases' function and translation, true/false), and
    // each realia and monologue (its translation, true/false, questions, a map's routes), one entry each by position
    pratica: u.pratica ? { setting: S(u.pratica.setting), lines: lines(u.pratica.lines, u.pratica.cast), phrases: (u.pratica.phrases || []).map((x) => [S(x[0], x[1]), S(x[2], x[1])]), tf: tfs(u.pratica.tf) } : undefined,
    realia: u.realia ? u.realia.map((x) => { const it = realiaText(x); return Object.assign(x.en ? { en: S(x.en, it) } : {}, x.tf ? { tf: tfs(x.tf) } : {}, x.questions ? { questions: qs(x.questions, it) } : {}, x.routes ? { routes: x.routes.map((r) => S(r[1], r[0])) } : {}); }) : undefined,
    listen: u.listen ? u.listen.map((x) => Object.assign({ en: S(x.en, x.text) }, x.tf ? { tf: tfs(x.tf) } : {}, x.questions ? { questions: qs(x.questions, x.text) } : {})) : undefined,
    writing: u.writing ? { prompt: S(u.writing.prompt) } : undefined,
    writing2: u.writing2 && u.writing2.prompt ? { prompt: S(u.writing2.prompt) } : undefined,
    speaking: u.speaking ? { prompt: S(u.speaking.prompt), points: u.speaking.points.map((p) => S(p)) } : undefined,
  };
}
// the level's own entry: its blurb and the mock exam's own tasks (writing prompts, the forms' source translations, the
// speaking prompts and points, the examiner's questions' English)
function levelShape(m) {
  const ex = m.exam;
  return Object.assign({ blurb: S(m.blurb) }, ex ? { exam: { writing: (ex.writing || []).map((w) => ({ prompt: S(w.prompt) })), forms: (ex.forms || []).map((f) => (f.en ? { en: S(f.en, f.source) } : {})),
    speaking: (ex.speaking || []).map((x) => ({ prompt: S(x.prompt), points: x.points.map((p) => S(p)) })), questions: (ex.questions || []).map((q) => S(q[1], q[0])) } } : {});
}
// A shape as pack values: each slot through fn (make-pack: "EN: " + its English), cells that are not translated as they are.
function render(x, fn) {
  if (isSlot(x)) return fn(x);
  if (isLit(x)) return x.lit;
  if (Array.isArray(x)) return x.map((y) => render(y, fn));
  if (x && typeof x === "object") { const o = {}; for (const k in x) if (x[k] !== undefined) o[k] = render(x[k], fn); return o; }
  return x;
}
const done = (v) => typeof v === "string" && v !== "" && !/^EN: /.test(v);
// Does the pack entry have exactly the shape's keys and list lengths? Each difference as "path: what".
function align(x, p, at, out) {
  if (isSlot(x) || isLit(x)) { if (typeof p !== "string") out.push(at + ": " + (p === undefined ? "missing" : "not a string")); return out; }
  if (Array.isArray(x)) {
    if (!Array.isArray(p)) { out.push(at + ": " + (p === undefined ? "missing" : "not a list")); return out; }
    if (p.length !== x.length) { out.push(at + ": " + p.length + " entries, the content has " + x.length); return out; }
    x.forEach((y, i) => align(y, p[i], at + "[" + i + "]", out)); return out;
  }
  if (!p || typeof p !== "object" || Array.isArray(p)) { out.push(at + ": " + (p === undefined ? "missing" : "not an object")); return out; }
  for (const k in x) if (x[k] !== undefined) align(x[k], p[k], at + "." + k, out);
  for (const k in p) if (!(k in x) || x[k] === undefined) out.push(at + "." + k + ": not in the content");
  return out;
}
// Every list that is the value of a key (vocab, grammar[0].examples, dialogue.questions[1].options, ...), and every single
// string that is (subtitle, dialogue.setting): path -> its entries, each entry the slots in it that are not in a list of
// their own (a vocab entry's two slots, a table row's cells). Lists only grow at their end, so an entry keeps its index.
function lists(x, at, out) {
  out = out || {};
  for (const k in x) {
    const v = x[k], p = at ? at + "." + k : k;
    if (v === undefined) continue;
    if (Array.isArray(v)) out[p] = v.map((e, i) => entry(e, p + "." + i, out));
    else if (isSlot(v) || isLit(v)) out[p] = [[v]];
    else lists(v, p, out);
  }
  return out;
}
function entry(e, at, out) {
  if (isSlot(e) || isLit(e)) return [e];
  if (Array.isArray(e)) return e.flatMap((y, j) => entry(y, at + "." + j, out));
  const mine = [];
  for (const k in e) {
    const v = e[k];
    if (v === undefined) continue;
    if (Array.isArray(v)) out[at + "." + k] = v.map((y, i) => entry(y, at + "." + k + "." + i, out));
    else mine.push(...entry(v, at + "." + k, out));
  }
  return mine;
}
// The pack's values at the same places: a path of lists() in a pack entry
const at = (obj, p) => p.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
// a pack entry's values for the slots of one lists() entry, in the same order
function values(pv) {
  if (typeof pv === "string") return [pv];
  if (Array.isArray(pv)) return pv.flatMap(values);
  if (pv && typeof pv === "object") return Object.keys(pv).filter((k) => !Array.isArray(pv[k])).flatMap((k) => values(pv[k]));
  return [pv];
}
// short hashes: one per entry, three base-36 characters (FNV-1a of what the entry's slots say, Italian and English and the speaker's sex)
const fnv = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; };
const src = (e) => e.map((s) => (isSlot(s) ? s.it + "\u0001" + s.en + "\u0001" + s.who : "\u0002" + s.lit)).join("\u0003");
const h3 = (e) => (fnv(src(e)) % 46656).toString(36).padStart(3, "0");
const stamps = (shp) => { const o = {}, l = lists(shp); for (const k of Object.keys(l).sort()) o[k] = l[k].map(h3).join(""); return o; };

// The course as today's files hold it: every level, in order.
function loadCourse(root) {
  const out = {};
  for (const f of LEVELS) { const m = loadLevel(path.join("content", f + ".js"), root); out[m.level] = m; }
  return out;
}
function uiStrings(root) {
  const ui = {}, dir = path.join(root || ROOT, "js");
  for (const f of fs.readdirSync(dir).sort()) {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    for (const m of src.matchAll(/\bt\("((?:[^"\\]|\\.)*)"/g)) ui[JSON.parse('"' + m[1] + '"')] = "";
    for (const region of src.matchAll(/\/\* i18n:start \*\/([\s\S]*?)\/\* i18n:end \*\//g))
      for (const m of region[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)) { const s = JSON.parse('"' + m[1] + '"'); if (/[a-z]{3}/.test(s) && /^[A-Z]/.test(s)) ui[s] = ""; }
  }
  return ui;
}
const sumsFile = (packFile) => packFile.replace(/\.js$/, "") + ".sums.json";

module.exports = { ROOT, LEVELS, readSource, exists, loadLevel, loadPack, packText, loadCourse, uiStrings, shape, levelShape, render, align, lists, at, values, done, h3, stamps, fnv, isSlot, sumsFile, genderOf };
