// usage: node tools/validate.js content/a1.js [...]
const fs = require("fs");
let bad = 0;
const err = (m) => { bad++; console.log("  ✗ " + m); };
const FULL = process.argv.includes("--full");
const wc = (t) => t.trim().split(/\s+/).length;
// the same comparison as ITALIANO.norm in js/core.js: case, punctuation and spacing do not make two sentences different
const norm = (s) => String(s || "").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[.,!?;:"«»()\[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
// Units that have had drills added since the course was first written (it had at most 22 per unit): only these must have
// FLOOR tagged drills per grammar section, so tagging the existing drills can land before the new ones (tools/content/README.md).
// The target is 12 per section; a narrow one-rule section may honestly stop short of it, but not under FLOOR.
const GROWN = 22, FLOOR = 6;
// Repeats written before these checks existed ("unit|Italian"): a drill whose completed sentence is another drill's, a phrase
// that is a vocab example or dialogue line. Left as they are (indices must not move); nothing new may join them.
const KNOWN = new Set(["a1-01|Come ti chiami?", "a1-01|Sto molto bene, grazie.", "a1-02|Parlo un po' di italiano.", "a1-02|Roma è una città molto bella.",
  "a1-03|Quanto costa un panino?", "a1-03|Il conto, per favore.", "a1-03|Un bicchiere d'acqua, per favore.", "a1-04|Ho trentadue anni.", "a1-04|Mio fratello è sposato.",
  "a1-06|Scusi, dov'è la stazione?", "a1-06|C'è una farmacia qui vicino?", "a1-07|Un tavolo per due, per favore.", "a1-10|Abito in un appartamento in centro.",
  "a1-10|Il latte è nel frigorifero.", "a1-10|Il giardino è dietro la casa.", "a1-10|I vestiti sono nell'armadio.", "a1-11|Mi dispiace, non posso.", "a1-11|Che tempo fa oggi?",
  "a2-01|Siamo partiti venerdì sera.", "a2-01|Ho perso il treno delle otto.", "a2-01|Abbiamo fatto la coda per un'ora.", "a2-01|Abbiamo visto una mostra molto interessante.",
  "a2-07|Partiremo tra due settimane.", "b2-08|Resto in attesa di un Suo cortese riscontro."]);
for (const f of process.argv.slice(2).filter((a) => a !== "--full")) {
  let mod = null;
  global.ITALIANO = { register: (m) => { if (mod) err("register called twice"); mod = m; } };
  try { new Function(fs.readFileSync(f, "utf8"))(); } catch (e) { err(f + ": " + e.message); continue; }
  if (!mod) { err(f + ": no register()"); continue; }
  console.log(f, mod.level, mod.units.length, "units");
  const isS = (x) => typeof x === "string" && x.trim().length > 0;
  if (!/^(A1|A2|B1|B2)$/.test(mod.level)) err("level");
  if (!isS(mod.title) || !isS(mod.blurb)) err("title/blurb");
  const filled = new Map(); // a completed drill sentence -> where it first appears in the level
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
      // verb (F2): one infinitive per Italian column of a conjugation table (rows whose first cell is a subject, "s"); null for
      // a column that holds two verbs. pairs: a table whose first two cells are Italian words in a relation.
      if (g.verb !== undefined) {
        const kinds = (ri) => { const k = Array.isArray(g.tcols) ? g.tcols[ri] : g.tcols; return typeof k === "string" ? k : ""; };
        const rows = (g.table || []).map((r, ri) => ri).filter((ri) => !(g.thead && ri === 0) && kinds(ri)[0] === "s");
        if (!g.table || rows.length < 3) p("verb needs a conjugation table (3+ rows whose first cell is a subject, tcols \"s\"): " + g.h);
        else if (!Array.isArray(g.verb) || !g.verb.length || !g.verb.some(isS)) p("verb must be a list of infinitives: " + g.h);
        else {
          if (rows.some((ri) => g.table[ri].length - 1 < g.verb.length)) p("verb has more entries than the table has columns: " + g.h);
          g.verb.forEach((v, c) => {
            if (v !== null && !(typeof v === "string" && /^\p{Ll}+(are|ere|ire|rre|(ar|er|ir|rr)si)$/u.test(v))) p("verb entry must be an infinitive or null: " + JSON.stringify(v) + " in " + g.h);
            if (!rows.every((ri) => kinds(ri)[c + 1] === "i")) p("verb column " + (c + 1) + " is not an Italian column (tcols i) in every row: " + g.h);
          });
          // the conjugated columns are exactly the verb's: an Italian column left over is a column without its infinitive
          if (rows.some((ri) => kinds(ri).slice(g.verb.length + 1).includes("i"))) p("verb names fewer columns than the table conjugates: " + g.h);
        }
      }
      if (g.pairs !== undefined) {
        const kinds = (ri) => { const k = Array.isArray(g.tcols) ? g.tcols[ri] : g.tcols; return typeof k === "string" ? k : ""; };
        if (!["participle", "plural", "feminine", "opposite"].includes(g.pairs)) p("pairs must be participle, plural, feminine or opposite: " + g.h);
        if (!g.table || g.table.filter((r, ri) => !(g.thead && ri === 0) && kinds(ri).slice(0, 2) === "ii").length < 3) p("pairs needs a table with 3+ rows whose first two cells are Italian: " + g.h);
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
    (u.drills || []).forEach((x, i) => {
      if (x.g !== undefined && !(Number.isInteger(x.g) && x.g >= 0 && x.g < (u.grammar || []).length)) p("drill g must be the index of a grammar section (0-" + ((u.grammar || []).length - 1) + "): " + x.q);
      if (!isS(x.q) || (x.q.match(/___/g) || []).length !== 1) p("drill gap " + x.q);
      if (!isS(x.a) || !isS(x.en)) p("drill a/en " + x.q);
      if (!Array.isArray(x.options) || x.options.length < 3 || x.options.length > 4 || !x.options.includes(x.a)) p("drill options " + x.q);
      if (new Set(x.options).size !== (x.options || []).length) p("drill dup options " + x.q);
      // typed answers (F1): base is shown in brackets after the gap; also are other right answers when typed, so none may be
      // an option (the choice would have two right answers); typed is set by the pipeline, only ever true
      if (x.base !== undefined && (!isS(x.base) || /___|[()]/.test(x.base))) p("drill base must be a word (no gap, no brackets): " + x.q);
      if (x.also !== undefined) {
        if (!Array.isArray(x.also) || !x.also.length || !x.also.every(isS)) p("drill also must be a list of answers: " + x.q);
        else x.also.forEach((y) => { if (norm(y) === norm(x.a)) p("drill also repeats the answer: " + x.q); if ((x.options || []).some((o) => norm(o) === norm(y))) p("drill also is one of the options (two right options): " + x.q); });
      }
      if (x.typed !== undefined && x.typed !== true) p("drill typed must be true or absent: " + x.q);
      if (x.options && x.options[0] === x.a) first++;
    });
    if (u.drills && first > u.drills.length * 0.5) p("correct option is first too often");
    const r = u.roleplay || {}; if (!isS(r.scenario) || !isS(r.role) || !isS(r.starter)) p("roleplay");
    if (!isS(u.culture)) p("culture");
    if (FULL) {
      const lo = mod.level[0] === "A";
      if (u.drills.length < 20 || u.drills.length > 48) p("drills count (want 20-48) " + u.drills.length);
      if (u.drills.length > GROWN && u.drills.some((x) => x.g !== undefined)) (u.grammar || []).forEach((g, gi) => {
        const n = u.drills.filter((x) => x.g === gi).length; if (n < FLOOR) p("grammar section " + gi + " (" + g.h + ") has " + n + " drills, want at least " + FLOOR);
      });
      u.drills.forEach((x, i) => {
        if (!isS(x.q) || !isS(x.a)) return;
        const k = norm(x.q.replace("___", x.a));
        if (filled.has(k) && !KNOWN.has(u.id + "|" + x.q.replace("___", x.a))) p("drill " + i + " repeats " + filled.get(k) + ": " + x.q.replace("___", x.a)); else filled.set(k, u.id + " drill " + i);
      });
      if (u.phrases.length < 10 || u.phrases.length > 18) p("phrases count (want 10-18) " + u.phrases.length);
      const said = new Set((u.vocab || []).map((v) => norm(v[2])).concat((d.lines || []).map((l) => norm(l[1]))));
      u.phrases.forEach((ph) => { if (said.has(norm(ph[0])) && !KNOWN.has(u.id + "|" + ph[0])) p("phrase is already a vocab example or dialogue line: " + ph[0]); });
      if ((d.questions || []).length > 6) p("dialogue questions (want 3-6) " + d.questions.length);
      const rd = u.reading || {}, range = { A1: [50, 100], A2: [90, 155], B1: [155, 240], B2: [220, 320] }[mod.level];
      if (!isS(rd.title) || !isS(rd.text)) p("reading title/text");
      else { const n = wc(rd.text); if (n < range[0] || n > range[1]) p("reading length " + n + " words, want " + range); }
      if (lo && !isS(rd.en)) p("reading.en missing"); if (!lo && rd.en) p("reading.en should be omitted");
      if (!Array.isArray(rd.questions) || rd.questions.length < 4 || rd.questions.length > 8) p("reading questions (want 4-8) " + (rd.questions || []).length);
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
