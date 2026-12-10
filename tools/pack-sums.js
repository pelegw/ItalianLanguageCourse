// Checks that each language pack still lines up with the course it translates. Translations are matched to the course by
// position (a unit id, a list, an index), so a pack whose lists no longer have the content's lengths, that lacks a key or
// has one the content does not, or whose entry was translated from an Italian or English that has since changed, puts
// translations under the wrong items. Beside each pack, content/lang/<code>.sums.json holds a stamp for every entry: a
// short hash of the Italian and English it was translated from (tools/pack-lib.js, written by make-pack.js).
//   node tools/pack-sums.js [code ...]            check (all packs by default); exit 1 on any fault, each named
//   node tools/pack-sums.js --list [code ...]     also print one checksum per unit (of its stamps)
//   node tools/pack-sums.js --write code          stamp every entry with what it says now: only after checking by hand
//                                                 that the pack's translations fit the content as it is
// Run by tests/lang.test.js. make-pack.js offers a changed entry again as "EN: ..." and stamps it anew.
const fs = require("fs"), path = require("path");
const P = require("./pack-lib.js");

const packFile = (root, code) => path.join(root, "content", "lang", code + ".js");
const codes = (root) => fs.readdirSync(path.join(root, "content", "lang")).filter((f) => /^[a-z]{2}\.js$/.test(f)).map((f) => f.slice(0, 2)).sort();
function parts(root) {
  const course = P.loadCourse(root), units = {}, levels = {};
  for (const L in course) { levels[L] = P.levelShape(course[L]); for (const u of course[L].units) units[u.id] = P.shape(u, L); }
  return { units, levels };
}
const readSums = (root, code) => { const f = P.sumsFile(packFile(root, code)); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null; };
const sumOf = (st) => P.fnv(JSON.stringify(st)).toString(16).padStart(8, "0");

// The faults of one pack: [where, what], none when it lines up.
function check(root, code, shp) {
  shp = shp || parts(root);
  const pack = P.loadPack(packFile(root, code)), sums = readSums(root, code), bad = [];
  if (!sums) return [[code, "no " + path.basename(P.sumsFile(packFile(root, code))) + ": run tools/make-pack.js " + code]];
  const one = (kind, id, s, pv, st) => {
    if (!pv) { bad.push([kind + "." + id, "missing from the pack"]); return; }
    P.align(s, pv, id, []).forEach((x) => bad.push([kind + "." + id, x]));
    if (!st) { bad.push([kind + "." + id, "no stamps: run tools/make-pack.js " + code]); return; }
    const l = P.lists(s);
    for (const p in l) l[p].forEach((e, i) => {
      const q = Array.isArray(P.at(s, p)) ? p + "." + i : p, was = (st[p] || "").slice(i * 3, i * 3 + 3), vals = P.values(P.at(pv, q));
      if (!vals.some(P.done)) return; // nothing translated here yet (and lang.test.js counts what is left as EN:)
      if (was.length < 3) bad.push([kind + "." + id, q + ": translated, but never stamped (run tools/make-pack.js " + code + ")"]);
      else if (was !== P.h3(e)) bad.push([kind + "." + id, q + ": its Italian or English changed after it was translated (" + JSON.stringify(e.filter(P.isSlot).map((x) => x.en).join(" | ").slice(0, 80)) + "); run tools/make-pack.js " + code + " to offer it again"]);
    });
  };
  for (const id in shp.units) one("units", id, shp.units[id], (pack.units || {})[id], (sums.units || {})[id]);
  for (const id in pack.units || {}) if (!shp.units[id]) bad.push(["units." + id, "in the pack but not in the course"]);
  for (const L in shp.levels) one("levels", L, shp.levels[L], (pack.levels || {})[L], (sums.levels || {})[L]);
  return bad;
}
// One checksum per unit and level entry: of its stamps, so two packs made from the same content agree.
function list(root, code) { const s = readSums(root, code) || { units: {}, levels: {} }, o = {}; for (const k of ["levels", "units"]) for (const id in s[k] || {}) o[id] = sumOf(s[k][id]); return o; }
// Stamps every entry (all: true) or only those with nothing translated yet (an entry put back to "EN: ...").
function stamp(root, code, all) {
  const shp = parts(root), pack = P.loadPack(packFile(root, code)), f = P.sumsFile(packFile(root, code)), sums = readSums(root, code) || { units: {}, levels: {} };
  const one = (s, pv, st) => {
    const fresh = P.stamps(s);
    if (all || !st || !pv) return fresh;
    const l = P.lists(s);
    for (const p in l) fresh[p] = l[p].map((e, i) => { const q = Array.isArray(P.at(s, p)) ? p + "." + i : p, was = (st[p] || "").slice(i * 3, i * 3 + 3); return was.length === 3 && P.values(P.at(pv, q)).some(P.done) ? was : P.h3(e); }).join("");
    return fresh;
  };
  const out = { units: {}, levels: {} };
  for (const L in shp.levels) out.levels[L] = one(shp.levels[L], (pack.levels || {})[L], (sums.levels || {})[L]);
  for (const id in shp.units) out.units[id] = one(shp.units[id], (pack.units || {})[id], (sums.units || {})[id]);
  fs.writeFileSync(f, JSON.stringify(out, null, 0).replace(/\},"/g, "},\n\"") + "\n");
}
module.exports = { check, list, stamp, codes };

if (require.main === module) {
  const argv = process.argv.slice(2), root = P.ROOT, flags = argv.filter((a) => a.startsWith("--")), want = argv.filter((a) => !a.startsWith("--"));
  if (flags.includes("--write")) {
    if (want.length !== 1) { console.error("usage: node tools/pack-sums.js --write <code>"); process.exit(1); }
    const shapeOnly = check(root, want[0]).filter(([, x]) => !/changed after|never stamped|no stamps|^no .*sums/.test(x));
    if (shapeOnly.length) { console.error("not stamped: the pack's shape does not match the content (run tools/make-pack.js " + want[0] + " first)\n  " + shapeOnly.slice(0, 20).map((x) => x.join(": ")).join("\n  ")); process.exit(1); }
    stamp(root, want[0], true); console.log("stamped " + want[0]); process.exit(0);
  }
  let faults = 0;
  const shp = parts(root);
  for (const code of want.length ? want : codes(root)) {
    const bad = check(root, code, shp);
    faults += bad.length;
    console.log(code + ": " + (bad.length ? bad.length + " faults" : "lines up with the course"));
    bad.slice(0, 40).forEach(([w, x]) => console.log("  " + w + ": " + x));
    if (bad.length > 40) console.log("  ... and " + (bad.length - 40) + " more");
    if (flags.includes("--list")) { const l = list(root, code); for (const id in l) console.log("  " + id + " " + l[id]); }
  }
  process.exit(faults ? 1 : 0);
}
