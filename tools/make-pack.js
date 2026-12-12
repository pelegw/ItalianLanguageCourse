// Generates a language-pack skeleton with every English string of the app and the course.
// usage: node tools/make-pack.js <code> "<Native name>" "<English name>" [rtl]   e.g.  node tools/make-pack.js ru "Русский" "Russian"
//        node tools/make-pack.js he "עברית" "Hebrew" rtl
//        node tools/make-pack.js ru --level a1     only that level's units and entry; every other level's are kept as they are
// Output: content/lang/<code>.js and beside it <code>.sums.json (tools/pack-sums.js). Translate the values, then add
// <script src="content/lang/<code>.js"></script> after the content scripts in index.html. Anything left as "" falls back to English.
// What a pack holds for each unit and level is tools/pack-lib.js (shape, levelShape).
const fs = require("fs"), path = require("path");
const P = require("./pack-lib.js");
const args = process.argv.slice(2), lvAt = args.indexOf("--level");
const only = lvAt >= 0 ? String(args[lvAt + 1] || "").toUpperCase() : null;
if (lvAt >= 0) args.splice(lvAt, 2);
const [code, name, english, rtl] = args;
const root = P.ROOT, out = path.join(root, "content", "lang", code + ".js"), sumsOut = P.sumsFile(out);
if (!code || (!name && !fs.existsSync(out))) { console.error("usage: node tools/make-pack.js <code> <Native name> <English name> [rtl] [--level a1]"); process.exit(1); }
const levels = P.loadCourse(root);
if (only && !levels[only]) { console.error("no level " + only); process.exit(1); }

const ui = P.uiStrings(root);
const en = (s) => "EN: " + s.en; // shown to the translator as a comment-like hint; replaced by the translation
const shapes = {}, lvShapes = {}, units = {}, lv = {};
for (const L in levels) {
  lvShapes[L] = P.levelShape(levels[L]); lv[L] = P.render(lvShapes[L], en);
  for (const u of levels[L].units) { shapes[u.id] = P.shape(u, L); units[u.id] = P.render(shapes[u.id], en); }
}
// An existing pack is updated, not replaced: every translation already made is kept and only strings that are
// new come back as "EN: ..." or "". Content lists only grow at the end (tools/SCHEMA.md), so a list that grew keeps the
// translations of its first entries and offers the new ones; a list that shrank has moved, and all its translations
// are dropped with a warning. Every change of length is printed. An entry whose Italian or English changed since its
// translation was made (its stamp in <code>.sums.json, tools/pack-sums.js) comes back as "EN: ..." too, and is printed.
let old = null, oldSums = { units: {}, levels: {} };
if (fs.existsSync(out)) old = P.loadPack(out);
if (fs.existsSync(sumsOut)) oldSums = Object.assign(oldSums, JSON.parse(fs.readFileSync(sumsOut, "utf8")));
const done = P.done;
const changes = [], stale = [];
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
// put the entry at path p (from P.lists) back to its fresh "EN: ..." values, its own slots only (a list of its own keeps its entries)
const reset = (pack, shp, p) => {
  const fresh = P.render(P.at(shp, p), en), parts = p.split("."), last = parts.pop(), parent = parts.length ? P.at(pack, parts.join(".")) : pack;
  const cur = parent[last];
  if (cur && typeof cur === "object" && !Array.isArray(cur)) { for (const k in fresh) if (!Array.isArray(fresh[k])) cur[k] = fresh[k]; }
  else parent[last] = fresh;
};
// the entries whose source changed since they were stamped, and that hold a translation: back to "EN: ..."
const unstale = (pack, shp, was, at) => {
  const l = P.lists(shp);
  for (const p in l) {
    const s = (was || {})[p] || "";
    l[p].forEach((e, i) => {
      const old = s.slice(i * 3, i * 3 + 3), q = Array.isArray(P.at(shp, p)) ? p + "." + i : p;
      if (old.length === 3 && old !== P.h3(e) && P.values(P.at(pack, q)).some(done)) { reset(pack, shp, q); stale.push(at + "." + q); }
    });
  }
};
let kept = 0;
if (old) {
  for (const k in ui) if (done((old.ui || {})[k])) { ui[k] = old.ui[k]; kept++; }
  for (const L in lv) {
    if (only && L !== only) { if ((old.levels || {})[L]) lv[L] = old.levels[L]; continue; }
    lv[L] = keep(lv[L], (old.levels || {})[L], "levels." + L); unstale(lv[L], lvShapes[L], oldSums.levels[L], "levels." + L);
  }
  for (const id in units) {
    if (only && id.slice(0, 2).toUpperCase() !== only) { if ((old.units || {})[id]) units[id] = old.units[id]; continue; }
    const t = units[id].grammar.map((g) => g.table);
    units[id] = keep(units[id], (old.units || {})[id], id);
    units[id].grammar.forEach((g, i) => { const was = (((old.units || {})[id] || {}).grammar || [])[i]; if (t[i] && was && was.table && JSON.stringify(was.table.map((r) => r.length)) === JSON.stringify(t[i].map((r) => r.length))) g.table = was.table; });
    unstale(units[id], shapes[id], oldSums.units[id], id);
  }
}
for (const [at, a, b] of changes) {
  if (b > a) console.log("grew   " + at + ": " + a + " -> " + b + " (the first " + a + " kept, " + (b - a) + " new)");
  else console.warn("\n!!! SHRANK " + at + ": " + a + " -> " + b + ". Content lists must only grow at the end; every translation in this list was dropped.\n");
}
for (const at of stale) console.warn("changed " + at + ": its Italian or English is not what it was translated from; offered again as EN:");
const pack = { code: code, name: name || (old && old.name), english: english || (old && old.english) || name, dir: rtl === "rtl" || (old && old.dir === "rtl" && rtl !== "ltr") ? "rtl" : "ltr", ui, levels: lv, units };
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, P.packText(pack));
// the stamps: what each entry says now (every entry is now either translated from that, or offered again as EN:); with
// --level, the other levels' stamps stay as they were
const sums = { units: {}, levels: {} };
for (const L in lv) sums.levels[L] = only && L !== only && oldSums.levels[L] ? oldSums.levels[L] : P.stamps(lvShapes[L]);
for (const id in units) sums.units[id] = only && id.slice(0, 2).toUpperCase() !== only && oldSums.units[id] ? oldSums.units[id] : P.stamps(shapes[id]);
fs.writeFileSync(sumsOut, JSON.stringify(sums, null, 0).replace(/\},"/g, "},\n\"") + "\n");
console.log("wrote", out, Object.keys(ui).length, "interface strings,", Object.keys(units).length, "units" + (only ? " (only " + only + " made again)" : "") + (old ? ", kept " + kept + " interface translations and the unit translations already made" : ""));
