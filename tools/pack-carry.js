// Builds a rebuilt level's section of a language pack, carrying over the translations of whatever it kept word for word.
// Packs match translations to the course by unit id and position, so a level whose units were renumbered and reordered
// cannot keep its pack section. This makes the new section from scratch: a slot gets a translation from the old pack only
// where its Italian and its English are both exactly those of a translated slot in the old content (any unit, any list;
// for a line of a dialogue or transaction also the speaker's sex, which Hebrew marks), and that slot's stamp
// (tools/pack-sums.js) says it was translated from that text. Every other slot is "EN: ..." as make-pack.js writes it.
// The other levels' sections and the interface strings are left exactly as they are.
//
//   node tools/pack-carry.js <lang> --from content/a1.js,content/a2.js --to content/next/a1.js [--pack FILE] [--out FILE]
//   node tools/pack-carry.js <lang> --from ... --to ... [--pack FILE] --check [--out FILE]
//
// --from   the old content the pack was translated from (files, or REF:path for a file as it is in git, e.g. main:content/a1.js)
// --to     the new level module
// --pack   the old pack (default content/lang/<lang>.js; REF:path allowed; its stamps are REF:path.sums.json beside it)
// --out    where to write the new pack (the base pack, content/lang/<lang>.js, with the level's section replaced) and its
//          stamps beside it; without --out nothing is written and only the counts are printed
// --check  after translating: every slot that carries must still hold exactly the carried translation in the pack at
//          --out (default content/lang/<lang>.js); exit 1 otherwise
// Deterministic: the same inputs give the same file. Where two old slots with the same Italian and English were translated
// differently, the first wins (in --from order, then unit order, then list order); their number is printed.
const fs = require("fs"), path = require("path");
const P = require("./pack-lib.js");

const argv = process.argv.slice(2);
const opt = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
const lang = argv[0];
const stop = (m) => { console.error("pack-carry: " + m); process.exit(1); };
if (!/^[a-z]{2}$/.test(lang || "") || !opt("--from") || !opt("--to")) stop("usage: node tools/pack-carry.js <lang> --from <old content,...> --to <new level file> [--pack FILE] [--out FILE] [--check]");
const root = P.ROOT, rel = (f) => path.relative(root, path.resolve(root, f));
const packSpec = opt("--pack") || path.join("content", "lang", lang + ".js"), base = path.join("content", "lang", lang + ".js");
const KEY = (s) => s.it + "\u0001" + s.en + "\u0001" + s.who;

// ---- what the old pack says, by (Italian, English, speaker) ----
const oldPack = P.loadPack(packSpec, root);
const sumsSpec = P.sumsFile(packSpec), oldSums = P.exists(sumsSpec, root) ? JSON.parse(P.readSource(sumsSpec, root)) : null;
if (!oldSums) console.warn("note: no stamps for " + packSpec + " (" + sumsSpec + "): no slot can be checked against what it was translated from");
const carry = new Map(); let differ = 0, skipped = [], stale = 0;
const learn = (s, pv, st, where) => {
  if (!pv) { skipped.push(where + " (not in the pack)"); return; }
  const off = P.align(s, pv, where, []);
  if (off.length) { skipped.push(where + " (" + off[0] + (off.length > 1 ? ", and " + (off.length - 1) + " more" : "") + ")"); return; }
  const l = P.lists(s);
  for (const p in l) l[p].forEach((e, i) => {
    const q = Array.isArray(P.at(s, p)) ? p + "." + i : p, vals = P.values(P.at(pv, q));
    if (st) { const was = (st[p] || "").slice(i * 3, i * 3 + 3); if (was.length === 3 && was !== P.h3(e)) { if (vals.some(P.done)) stale++; return; } }
    e.forEach((slot, j) => {
      if (!P.isSlot(slot) || !P.done(vals[j])) return;
      const k = KEY(slot);
      if (!carry.has(k)) carry.set(k, vals[j]); else if (carry.get(k) !== vals[j]) differ++;
    });
  });
};
for (const spec of opt("--from").split(",").filter(Boolean)) {
  const m = P.loadLevel(spec, root);
  learn(P.levelShape(m), (oldPack.levels || {})[m.level], oldSums && (oldSums.levels || {})[m.level], "levels." + m.level);
  for (const u of m.units) learn(P.shape(u, m.level), (oldPack.units || {})[u.id], oldSums && (oldSums.units || {})[u.id], u.id);
}

// ---- the new level's section ----
const next = P.loadLevel(opt("--to"), root), L = next.level, pre = L.toLowerCase() + "-";
const counts = {}, carried = []; // carried: [path in the pack, translation]
const make = (s, at, unit) => {
  const walk = (x, p, field) => {
    if (P.isSlot(x)) {
      const c = counts[unit] || (counts[unit] = {}), f = c[field] || (c[field] = [0, 0]);
      f[1]++;
      const t = carry.get(KEY(x));
      if (t !== undefined) { f[0]++; carried.push([p, t]); return t; }
      return "EN: " + x.en;
    }
    if (x && typeof x === "object" && "lit" in x && Object.keys(x).length === 1) return x.lit;
    if (Array.isArray(x)) return x.map((y, i) => walk(y, p.concat(i), field));
    const o = {}; for (const k in x) if (x[k] !== undefined) o[k] = walk(x[k], p.concat(k), field || k); return o;
  };
  return walk(s, at, null);
};
const lvShape = P.levelShape(next), shapes = next.units.map((u) => [u.id, P.shape(u, L)]);
const lvEntry = make(lvShape, ["levels", L], "level " + L);
const unitEntries = shapes.map(([id, s]) => [id, make(s, ["units", id], id)]);

// ---- check: the carried translations are still there, untouched ----
if (argv.includes("--check")) {
  const file = opt("--out") || base, pack = P.loadPack(file, root), bad = [];
  for (const [p, t] of carried) { const v = p.reduce((o, k) => (o == null ? o : o[k]), pack); if (v !== t) bad.push(p.join(".") + ": " + JSON.stringify(v).slice(0, 60) + " (carried: " + JSON.stringify(t).slice(0, 60) + ")"); }
  for (const [id, s] of shapes) P.align(s, (pack.units || {})[id], id, []).forEach((x) => bad.push(x));
  console.log(rel(file) + ": " + carried.length + " carried translations checked, " + bad.length + " altered or out of place");
  bad.slice(0, 40).forEach((x) => console.log("  " + x));
  process.exit(bad.length ? 1 : 0);
}

// ---- the report ----
const fields = [...new Set(Object.values(counts).flatMap((c) => Object.keys(c)))];
const tot = {}; let all = [0, 0];
console.log("carried / slots, by unit and field (" + lang + ", " + rel(opt("--to")) + ")");
for (const unit of Object.keys(counts)) {
  const c = counts[unit], sum = [0, 0];
  for (const f in c) { sum[0] += c[f][0]; sum[1] += c[f][1]; const t = tot[f] || (tot[f] = [0, 0]); t[0] += c[f][0]; t[1] += c[f][1]; }
  all = [all[0] + sum[0], all[1] + sum[1]];
  console.log(unit.padEnd(9) + String(sum[0]).padStart(4) + " / " + String(sum[1]).padEnd(4) + "  " + fields.filter((f) => c[f]).map((f) => f + " " + c[f][0] + "/" + c[f][1]).join(", "));
}
console.log("by field: " + fields.map((f) => f + " " + tot[f][0] + "/" + tot[f][1]).join(", "));
console.log("total: " + all[0] + " carried, " + (all[1] - all[0]) + " to translate, of " + all[1] + " slots" + (differ ? "; " + differ + " old slots with the same Italian and English were translated differently (the first kept)" : "")
  + (stale ? "; " + stale + " old entries not carried because they changed after translation" : "") + (skipped.length ? "; old entries skipped, not lined up with their content: " + skipped.slice(0, 5).join("; ") + (skipped.length > 5 ? "; ..." : "") : ""));

// ---- the new pack: the base pack with this level's section replaced, nothing else touched ----
const out = opt("--out");
if (out) {
  const basePack = P.loadPack(base, root), baseSums = fs.existsSync(P.sumsFile(path.join(root, base))) ? JSON.parse(fs.readFileSync(P.sumsFile(path.join(root, base)), "utf8")) : { units: {}, levels: {} };
  const ours = (id) => id.startsWith(pre), units = {}, sums = { units: {}, levels: {} };
  let put = false;
  const insert = () => { if (put) return; put = true; for (const [id, e] of unitEntries) units[id] = e; };
  const order = P.LEVELS.map((x) => x.toUpperCase()), after = (id) => order.indexOf(id.slice(0, 2).toUpperCase()) > order.indexOf(L);
  for (const id in basePack.units || {}) { if (ours(id)) { insert(); continue; } if (after(id)) insert(); units[id] = basePack.units[id]; }
  insert();
  const levels = Object.assign({}, basePack.levels); levels[L] = lvEntry;
  const pack = Object.assign({}, basePack, { levels, units });
  for (const id in units) sums.units[id] = ours(id) ? P.stamps(shapes.find((x) => x[0] === id)[1]) : (baseSums.units || {})[id];
  for (const k in levels) sums.levels[k] = k === L ? P.stamps(lvShape) : (baseSums.levels || {})[k];
  const file = path.resolve(root, out);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, P.packText(pack));
  fs.writeFileSync(P.sumsFile(file), JSON.stringify(sums, null, 0).replace(/\},"/g, "},\n\"") + "\n");
  console.log("wrote " + rel(file) + " and " + rel(P.sumsFile(file)) + ": " + unitEntries.length + " units of " + L + " (the old " + Object.keys(basePack.units || {}).filter(ours).length + " replaced), everything else as in " + base);
}
