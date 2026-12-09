// usage: node tools/validate.js content/a1.js [...]
const fs = require("fs");
let bad = 0;
const err = (m) => { bad++; console.log("  ✗ " + m); };
const FULL = process.argv.includes("--full");
const wc = (t) => t.trim().split(/\s+/).length;
for (const f of process.argv.slice(2).filter((a) => a !== "--full")) {
  let mod = null;
  global.ITALIANO = { register: (m) => { if (mod) err("register called twice"); mod = m; } };
  try { new Function(fs.readFileSync(f, "utf8"))(); } catch (e) { err(f + ": " + e.message); continue; }
  if (!mod) { err(f + ": no register()"); continue; }
  console.log(f, mod.level, mod.units.length, "units");
  const isS = (x) => typeof x === "string" && x.trim().length > 0;
  if (!/^(A1|A2|B1|B2)$/.test(mod.level)) err("level");
  if (!isS(mod.title) || !isS(mod.blurb)) err("title/blurb");
  mod.units.forEach((u, i) => {
    const p = (m) => err(u.id + ": " + m);
    const want = mod.level.toLowerCase() + "-" + String(i + 1).padStart(2, "0");
    if (u.id !== want) p("id should be " + want);
    if (!isS(u.title) || !isS(u.subtitle)) p("title/subtitle");
    if (!Array.isArray(u.goals) || u.goals.length < 2) p("goals");
    if (!Array.isArray(u.vocab) || u.vocab.length < 16 || u.vocab.length > 24) p("vocab count " + (u.vocab || []).length);
    const seen = new Set();
    (u.vocab || []).forEach((v) => {
      if (!Array.isArray(v) || v.length !== 4 || !v.every(isS)) p("vocab entry " + JSON.stringify(v));
      if (seen.has(v[0])) p("dup vocab " + v[0]); seen.add(v[0]);
    });
    const ens = new Set(); (u.vocab || []).forEach((v) => { if (ens.has(v[1])) p("dup english gloss " + v[1]); ens.add(v[1]); });
    if (!Array.isArray(u.grammar) || !u.grammar.length) p("grammar");
    (u.grammar || []).forEach((g) => {
      if (!isS(g.h) || !isS(g.body)) p("grammar h/body");
      if (/<[a-z]/i.test(g.body)) p("html in grammar body");
      if (g.table && !g.table.every((r) => Array.isArray(r) && r.length >= 2 && r.length <= 4 && r.every((c) => typeof c === "string"))) p("grammar table");
      if (g.table) {
        // Every table says which cells are Italian (i; s = Italian, read together with the next cell), English explanation (e),
        // mixed Italian + English annotation (m) or neither (-): one string for all rows or one per row. See tools/SCHEMA.md.
        const spec = (ri) => (Array.isArray(g.tcols) ? g.tcols[ri] : g.tcols);
        const ENG = /(?<![\p{L}-])(?:the|of|to|you|is|are|noun|verb|plural|singular|masculine|feminine|formal|informal|adjective|adverb|and|with|for|he|she|we|they|my|your|his|her|what|this|that|from|not|was|will|would|used|before|after)(?![\p{L}])/iu;
        if (g.thead !== undefined && g.thead !== true) p("grammar thead must be true");
        if (typeof g.tcols !== "string" && !(Array.isArray(g.tcols) && g.tcols.length === g.table.length)) p("grammar table needs tcols (a string, or one string per row)");
        else g.table.forEach((r, ri) => {
          const k = spec(ri), head = g.thead && ri === 0;
          if (head && !Array.isArray(g.tcols)) return;   // a heading row is all English unless tcols says otherwise
          if (typeof k !== "string" || k.length !== r.length || /[^iesm-]/.test(k)) return p("tcols " + JSON.stringify(k) + " does not fit row " + JSON.stringify(r));
          r.forEach((c, j) => {
            if ((k[j] === "i" || k[j] === "s") && ENG.test(c)) p("Italian cell has English words (wrong tcols?): " + c);
            // cells with "+" are pattern labels that may mix both languages; "café" is English
            if (k[j] === "e" && /[àèéìòùÀÈÉÌÒÙ]/.test(c.replace(/\([^)]*\)|"[^"]*"|“[^”]*”|'[^']*'/g, "")) && !c.includes("+") && !/\bcafé/.test(c)) p("English cell with Italian accents (wrong tcols?): " + c);
            if (k[j] === "m") { if (!/ \(.+\)$/.test(c)) p("mixed cell must end in a bracketed annotation: " + c); else if (/[àèéìòùÀÈÉÌÒÙ]/.test(c.slice(c.indexOf(" (")))) p("annotation of mixed cell has Italian accents: " + c); }
          });
        });
      }
      if (!Array.isArray(g.examples) || g.examples.length < 2 || !g.examples.every((e) => e.length === 2 && e.every(isS))) p("grammar examples");
    });
    if (!Array.isArray(u.phrases) || u.phrases.length < 8) p("phrases count");
    (u.phrases || []).forEach((ph) => {
      if (ph.length !== 2 || !ph.every(isS)) p("phrase " + JSON.stringify(ph));
      const n = ph[0].split(/\s+/).length; if (n < 2 || n > 12) p("phrase length " + ph[0]);
    });
    const d = u.dialogue || {};
    if (!isS(d.title) || !isS(d.setting)) p("dialogue title/setting");
    if (!Array.isArray(d.lines) || d.lines.length < 8) p("dialogue lines");
    const sp = new Set((d.lines || []).map((l) => l[0])); if (sp.size !== 2) p("dialogue speakers " + [...sp]);
    (d.lines || []).forEach((l) => { if (l.length !== 3 || !l.every(isS)) p("dialogue line " + JSON.stringify(l)); });
    if (!Array.isArray(d.questions) || d.questions.length < 3) p("dialogue questions");
    (d.questions || []).forEach((q) => { if (!isS(q.q) || !Array.isArray(q.options) || q.options.length !== 3 || !(q.a >= 0 && q.a < 3)) p("dialogue question " + q.q); });
    if (!Array.isArray(u.drills) || u.drills.length < 10) p("drills count");
    let first = 0;
    (u.drills || []).forEach((x) => {
      if (!isS(x.q) || (x.q.match(/___/g) || []).length !== 1) p("drill gap " + x.q);
      if (!isS(x.a) || !isS(x.en)) p("drill a/en " + x.q);
      if (!Array.isArray(x.options) || x.options.length < 3 || x.options.length > 4 || !x.options.includes(x.a)) p("drill options " + x.q);
      if (new Set(x.options).size !== (x.options || []).length) p("drill dup options " + x.q);
      if (x.options && x.options[0] === x.a) first++;
    });
    if (u.drills && first > u.drills.length * 0.5) p("correct option is first too often");
    const r = u.roleplay || {}; if (!isS(r.scenario) || !isS(r.role) || !isS(r.starter)) p("roleplay");
    if (!isS(u.culture)) p("culture");
    if (FULL) {
      const lo = mod.level[0] === "A";
      if (u.drills.length < 20) p("drills count (need 20) " + u.drills.length);
      const rd = u.reading || {}, range = { A1: [50, 100], A2: [90, 155], B1: [155, 240], B2: [220, 320] }[mod.level];
      if (!isS(rd.title) || !isS(rd.text)) p("reading title/text");
      else { const n = wc(rd.text); if (n < range[0] || n > range[1]) p("reading length " + n + " words, want " + range); }
      if (lo && !isS(rd.en)) p("reading.en missing"); if (!lo && rd.en) p("reading.en should be omitted");
      if (!Array.isArray(rd.questions) || rd.questions.length !== 4) p("reading questions");
      (rd.questions || []).forEach((q) => { if (!isS(q.q) || !Array.isArray(q.options) || q.options.length !== 3 || !(q.a >= 0 && q.a < 3)) p("reading question " + q.q); });
      if (new Set((rd.questions || []).map((q) => q.a)).size < 2) p("reading answers all same index");
      const w = u.writing || {}; if (!isS(w.prompt) || !isS(w.model) || !Array.isArray(w.words) || w.words.length !== 2) p("writing");
      else { const n = wc(w.model); if (n < w.words[0] * 0.8 || n > w.words[1] * 1.25) p("writing model length " + n + " vs " + w.words); }
      const sp2 = u.speaking || {}; if (!isS(sp2.prompt) || !isS(sp2.model) || !Array.isArray(sp2.points) || sp2.points.length < 3) p("speaking");
    }
    if (/[‘’“”]/.test(JSON.stringify(u))) p("curly quotes present");
  });
}
console.log(bad ? bad + " problem(s)" : "OK");
process.exit(bad ? 1 : 0);
