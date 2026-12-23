// usage: node tools/validate.js [--full] [--targets FILE] content/a1.js [...]
const fs = require("fs"), path = require("path");
let bad = 0;
const err = (m) => { bad++; console.log("  ✗ " + m); };
const warn = (m) => console.log("  ! " + m); // reported, not a failure
const FULL = process.argv.includes("--full");
// --targets FILE: the level's targets.json (default tools/content/specs/<level>/targets.json, read only if present)
const TARGETS_AT = process.argv.indexOf("--targets"), TARGETS = TARGETS_AT > 0 ? process.argv[TARGETS_AT + 1] : null;
// a word holds a letter or a digit (a lone dash between a signature and its text is no word)
const wc = (t) => t.trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
// the same comparison as ITALIANO.norm in js/core.js: case, punctuation and spacing do not make two sentences different
const norm = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[.,!?;:"«»()\[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
// Units that have had drills added since the course was first written (it had at most 22 per unit): only these must have
// FLOOR tagged drills per grammar section, so tagging the existing drills can land before the new ones (tools/content/README.md).
// The target is 12 per section; a narrow one-rule section may honestly stop short of it, but not under FLOOR.
const GROWN = 22, FLOOR = 6;
// A rebuilt unit (In pratica material) of a level after A1: its monologues' length and its phrases come from the level's
// targets.json (totals.monologues.words [min, max]; perUnit.phrases, a minimum or [min, max]); without them these
// defaults. A1's rebuilt units keep their bounds (monologues 20-120 words in checkPractice, phrases 20-32).
const REBUILT_DEFAULT = { listen: [30, 90], phrases: [20, 32], plines: [6, 10] };
function rebuiltBounds(level, file) {
  if (level === "A1") return null;
  const f = file || path.join(__dirname, "content", "specs", level.toLowerCase(), "targets.json");
  let t = {}; if (fs.existsSync(f)) { try { t = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { err(f + ": " + e.message); } } else if (file) err(f + ": no such file");
  const pair = (x) => Array.isArray(x) && x.length === 2 && x.every(Number.isInteger) && x[0] <= x[1];
  const words = ((t.totals || {}).monologues || {}).words, ph = (t.perUnit || {}).phrases, pl = ((t.perUnit || {}).pratica || {}).lines;
  return { listen: pair(words) ? words : REBUILT_DEFAULT.listen, plines: pair(pl) ? pl : REBUILT_DEFAULT.plines,
    phrases: pair(ph) ? ph : Number.isInteger(ph) ? [ph, Math.max(ph, REBUILT_DEFAULT.phrases[1])] : REBUILT_DEFAULT.phrases };
}
// Repeats written before these checks existed ("unit|Italian"; the rebuilt A1 kept one): a drill whose completed sentence is another drill's, a phrase
// that is a vocab example or dialogue line. Left as they are (indices must not move); nothing new may join them.
const KNOWN = new Set(["a1-01|Sto molto bene, grazie.", "a2-01|Siamo partiti venerdì sera.", "a2-01|Ho perso il treno delle otto.",
  "a2-01|Abbiamo fatto la coda per un'ora.", "a2-01|Abbiamo visto una mostra molto interessante.", "a2-07|Partiremo tra due settimane.",
  "b2-08|Resto in attesa di un Suo cortese riscontro."]);
// the same, for the A1 before the rebuild (content number 1; kept as tests/fixtures/a1-before-rebuild.js for the content
// pipeline's tests): they hold only for that file, never for the rebuilt A1's units of the same ids
const KNOWN_A1_1 = new Set(["a1-01|Come ti chiami?", "a1-01|Sto molto bene, grazie.", "a1-02|Parlo un po' di italiano.", "a1-02|Roma è una città molto bella.",
  "a1-03|Quanto costa un panino?", "a1-03|Il conto, per favore.", "a1-03|Un bicchiere d'acqua, per favore.", "a1-04|Ho trentadue anni.", "a1-04|Mio fratello è sposato.",
  "a1-06|Scusi, dov'è la stazione?", "a1-06|C'è una farmacia qui vicino?", "a1-07|Un tavolo per due, per favore.", "a1-10|Abito in un appartamento in centro.",
  "a1-10|Il latte è nel frigorifero.", "a1-10|Il giardino è dietro la casa.", "a1-10|I vestiti sono nell'armadio.", "a1-11|Mi dispiace, non posso.", "a1-11|Che tempo fa oggi?"]);
// The written formats (tools/SCHEMA.md): a unit's `tasks` (F3 match, F5 sort, F7 passage, F10 transform), `tf` (F4) and
// `order` (F6) on its dialogue and reading. p(message) reports a problem. Exported for tests/formats.test.js.
// a reading's length in words by level (the content pipeline's fix gate keeps a rebuilt reading within it)
const READING_WORDS = { A1: [50, 100], A2: [90, 155], B1: [155, 240], B2: [220, 320] };
const MATCH = ["qa", "halves", "colloc", "opposites", "signs"], HOW = ["formal", "informal", "plural", "singular", "negative", "past", "imperfect", "future", "pronoun", "question", "join", "impersonal"];
// a text's sentences as `order` on a reading counts them: the same rule as Pool.textSentences in js/exercises.js
const textSentences = (text) => String(text).split(/\n{2,}/).flatMap((x) => x.trim().split(/(?<=[.!?])\s+(?=\p{Lu})/u)).filter(Boolean);
function checkFormats(u, p) {
  const isS = (x) => typeof x === "string" && x.trim().length > 0, d = u.dialogue || {}, rd = u.reading || {};
  const distinct = (list) => new Set(list.map(norm)).size === list.length;
  if (u.tasks !== undefined) {
    if (!Array.isArray(u.tasks) || !u.tasks.length || u.tasks.length > 16) p("tasks must be a list of 1-16 tasks");
    else u.tasks.forEach((k, i) => {
      const q = (m) => p("task " + i + " (" + (k && k.t) + "): " + m);
      if (!k || typeof k !== "object") return p("task " + i + " is not an object");
      // only the keys its kind has (a misspelt key would be ignored by the app without a word)
      const KEYS = { match: ["t", "kind", "pairs"], sort: ["t", "ask", "askIt", "bins", "binsIt", "items"], passage: ["t", "title", "text", "gaps", "en"], transform: ["t", "how", "from", "a", "also", "en"] }[k.t];
      if (KEYS) Object.keys(k).forEach((key) => { if (!KEYS.includes(key)) q("unknown key \"" + key + "\""); });
      if (u.tasks.slice(0, i).some((o) => JSON.stringify(o) === JSON.stringify(k))) q("the same task twice");
      if (k.t === "match") {
        if (!MATCH.includes(k.kind)) q("kind must be one of " + MATCH.join(", "));
        if (!Array.isArray(k.pairs) || k.pairs.length < 4 || k.pairs.length > 6 || !k.pairs.every((x) => Array.isArray(x) && x.length === 2 && x.every(isS))) return q("pairs must be 4-6 pairs of two texts");
        // no right side may do for two left sides: every side distinct, and no text on both sides
        if (!distinct(k.pairs.map((x) => x[0])) || !distinct(k.pairs.map((x) => x[1]))) q("two pairs share a side, so one side fits two others");
        if (k.pairs.some((x) => k.pairs.some((y) => norm(x[0]) === norm(y[1])))) q("a text is on both sides");
      } else if (k.t === "sort") {
        if (!isS(k.ask)) q("ask (English instruction) missing");
        if (k.askIt !== undefined && !isS(k.askIt)) q("askIt must be the instruction in Italian, or absent");
        if (!Array.isArray(k.bins) || k.bins.length < 2 || k.bins.length > 3 || !k.bins.every(isS) || !distinct(k.bins)) return q("bins must be 2-3 different labels");
        if (k.binsIt !== undefined && k.binsIt !== true) q("binsIt must be true or absent");
        if (!Array.isArray(k.items) || k.items.length < 6 || k.items.length > 10 || !k.items.every((x) => Array.isArray(x) && x.length === 2 && isS(x[0]) && Number.isInteger(x[1]) && x[1] >= 0 && x[1] < k.bins.length)) return q("items must be 6-10 of [text, bin index]");
        // an item belongs to exactly one bin: no text twice (in the same bin or another)
        if (!distinct(k.items.map((x) => x[0]))) q("an item is listed twice (it must belong to exactly one bin)");
        k.bins.forEach((b, j) => { if (k.items.filter((x) => x[1] === j).length < 2) q("bin \"" + b + "\" has fewer than 2 items"); });
      } else if (k.t === "passage") {
        if (!isS(k.text) || !isS(k.en)) return q("text and en (its English translation) are required");
        if (k.title !== undefined && !isS(k.title)) q("title must be a text");
        const n = (k.text.match(/___/g) || []).length;
        // a gap is exactly three underscores: "__" or "____" would be shown as text, or split wrongly
        if ((k.text.match(/_+/g) || []).some((x) => x !== "___")) q("a gap marker must be exactly three underscores (___)");
        // 4-6 gaps: a text is one task in a round; it scores each gap but earns XP as at most three answers
        if (!Array.isArray(k.gaps) || k.gaps.length < 4 || k.gaps.length > 6) return q("gaps must be 4-6");
        if (n !== k.gaps.length) q("the text has " + n + " gaps (___) and gaps lists " + k.gaps.length);
        k.gaps.forEach((g, j) => {
          if (!g || !isS(g.a)) return q("gap " + j + " has no answer");
          if (g.options !== undefined) {
            if (g.base !== undefined || g.also !== undefined) q("gap " + j + ": options, or base and also (typed), not both");
            if (!Array.isArray(g.options) || g.options.length < 2 || g.options.length > 4 || !g.options.every(isS) || !distinct(g.options)) q("gap " + j + ": options must be 2-4 different texts");
            else if (!g.options.includes(g.a)) q("gap " + j + ": the answer \"" + g.a + "\" is not among its options");
          } else {
            if (!isS(g.base) || /[()]/.test(g.base)) q("gap " + j + ": a typed gap needs its base form (base), without brackets");
            if (g.also !== undefined && (!Array.isArray(g.also) || !g.also.length || !g.also.every(isS) || g.also.some((y) => norm(y) === norm(g.a)))) q("gap " + j + ": also must be other answers, not the answer");
          }
        });
      } else if (k.t === "transform") {
        if (!HOW.includes(k.how)) q("how must be one of " + HOW.join(", "));
        if (!isS(k.from) || !isS(k.a) || !isS(k.en)) return q("from, a (the answer) and en are required");
        if (norm(k.from) === norm(k.a)) q("the answer is the sentence given");
        if (k.also !== undefined && (!Array.isArray(k.also) || !k.also.length || !k.also.every(isS) || k.also.some((y) => norm(y) === norm(k.a)))) q("also must be other answers, not the answer");
      } else q("t must be match, sort, passage or transform");
    });
  }
  // tf: [statement, true/false, English, proof]: the proof is a line index (dialogue) or words quoted from the text (reading)
  const tf = (list, where, proof) => {
    if (list === undefined) return;
    // on a reading a statement may be keyed null: the text does not say ("Non si sa"); at most two, beside the 4-8 others
    const open = where === "reading" && Array.isArray(list) ? list.filter((x) => Array.isArray(x) && x[1] === null).length : 0, n = Array.isArray(list) ? list.length - open : 0;
    if (!Array.isArray(list) || n < 4 || n > 8) return p(where + " tf must have 4-8 statements");
    if (open > 2) p(where + " tf: " + open + " statements the text leaves open (null), at most 2");
    list.forEach((x, i) => {
      if (!Array.isArray(x) || x.length !== 4 || !isS(x[0]) || (typeof x[1] !== "boolean" && !(where === "reading" && x[1] === null)) || !isS(x[2])) return p(where + " tf " + i + " must be [Italian statement, true/false, English, proof]");
      if (!proof(x[3])) p(where + " tf " + i + ": the proof " + JSON.stringify(x[3]) + " is not " + (where === "dialogue" ? "a line index" : "three or more words of the text"));
    });
    const yes = list.filter((x) => x && x[1] === true).length;
    if (!yes || yes === n) p(where + " tf needs both true and false statements");
    else if (yes / n < 0.3 || yes / n > 0.7) p(where + " tf: " + yes + " of " + n + " true, want 30-70%");
    if (!distinct(list.filter(Array.isArray).map((x) => String(x[0])))) p(where + " tf: a statement twice");
  };
  tf(d.tf, "dialogue", (x) => Number.isInteger(x) && x >= 0 && x < (d.lines || []).length);
  // a reading's proof: at least three words quoted exactly (one word proves nothing)
  tf(rd.tf, "reading", (x) => isS(x) && isS(rd.text) && rd.text.includes(x) && wc(x) >= 3);
  // order: runs [from, to] (inclusive) of 4-6 lines or sentences, not overlapping, at most 8
  const order = (list, where, n, items) => {
    if (list === undefined) return;
    if (!Array.isArray(list) || !list.length || list.length > 8) return p(where + " order must be a list of 1-8 runs");
    const used = new Set();
    list.forEach((x) => {
      if (!Array.isArray(x) || x.length !== 2 || !x.every(Number.isInteger) || x[0] < 0 || x[1] >= n || x[1] - x[0] < 3 || x[1] - x[0] > 5) return p(where + " order run " + JSON.stringify(x) + " must be [from, to] of 4-6 " + (where === "dialogue" ? "lines" : "sentences") + " within " + n);
      for (let i = x[0]; i <= x[1]; i++) { if (used.has(i)) p(where + " order runs overlap at " + i); used.add(i); }
      if (!distinct(items.slice(x[0], x[1] + 1))) p(where + " order run " + JSON.stringify(x) + " has the same line twice");
    });
  };
  order(d.order, "dialogue", (d.lines || []).length, (d.lines || []).map((l) => String(l[1])));
  if (rd.order !== undefined) { const S = textSentences(rd.text || ""); order(rd.order, "reading", S.length, S); }
}
// In pratica (tools/SCHEMA.md): `qlang`, `cast` on the dialogue and the transaction, `beyond` on a grammar section,
// `pratica` (the transaction), `realia` (everyday texts), `listen` (monologues). p(message) reports a problem.
// Exported for tests/formats.test.js. Also the level's `exam` (checkExam).
const REALIA = { form: "form", table: "grid", card: "rows", ticket: "rows", notice: "text", sign: "text", signs: "text", ad: "text", steps: "text", poster: "text", map: "map" };
// a map's grid: integer points, x 0-12 across, y 0-8 down (0, 0 top left)
const MAP = { w: 12, h: 8 };
const LISTEN = ["announcement", "machine", "voicemail", "forecast", "message", "guide", "radio"];
// every word a realia shows, one line each (a map: its streets, places and the Italian of its routes)
const realiaText = (x) => [x.title].concat(x.head || [], (x.rows || []).map((r) => (Array.isArray(r) ? r.join(" ") : "")), x.lines || [], (x.fields || []).map((f) => (Array.isArray(f) ? f[0] + (f[1] != null ? ": " + f[1] : "") : "")), x.source ? [x.source] : [],
  (x.streets || []).map((y) => (Array.isArray(y) ? y[0] : "")), (x.places || []).map((y) => (Array.isArray(y) ? y[0] : "")), (x.routes || []).map((y) => (Array.isArray(y) ? y[0] : ""))).filter((y) => typeof y === "string" && y).join("\n");
// B: a rebuilt level's bounds (rebuiltBounds); without them a transaction has A1's 6-10 lines
function checkPractice(u, p, B) {
  const PL = (B && B.plines) || [6, 10];
  const isS = (x) => typeof x === "string" && x.trim().length > 0, d = u.dialogue || {}, it = u.qlang === "it";
  const distinct = (list) => new Set(list.map(norm)).size === list.length;
  const only = (o, keys, where) => Object.keys(o).forEach((k) => { if (!keys.includes(k)) p(where + ": unknown key \"" + k + "\""); });
  if (u.qlang !== undefined && u.qlang !== "it") p("qlang must be \"it\" or absent");
  (u.grammar || []).forEach((g) => { if (g.beyond !== undefined && g.beyond !== true) p("grammar beyond must be true or absent: " + g.h); });
  if ((u.grammar || []).length && (u.grammar || []).every((g) => g.beyond)) p("every grammar section is beyond: the mock exam would have nothing of this unit");
  // questions: 3 options and a; in a unit with qlang "it" Italian with `en` (the gloss), otherwise no `en`
  const questions = (list, where, min, max) => {
    if (list === undefined) return;
    if (!Array.isArray(list) || list.length < min || list.length > max) return p(where + " questions must be " + min + "-" + max);
    list.forEach((q, i) => {
      if (!q || !isS(q.q) || !Array.isArray(q.options) || q.options.length !== 3 || !q.options.every(isS) || !distinct(q.options) || !(Number.isInteger(q.a) && q.a >= 0 && q.a < 3)) return p(where + " question " + i + " must be { q, options: 3 different, a }");
      if (it && !isS(q.en)) p(where + " question " + i + ": a unit with qlang \"it\" gives each question its English (en)");
      if (!it && q.en !== undefined) p(where + " question " + i + ": en is only for a unit with qlang \"it\"");
    });
  };
  questions(d.questions, "dialogue", 0, 99);
  if (u.reading) questions(u.reading.questions, "reading", 0, 99);
  // tf: [Italian statement, true/false, English, proof]; 4-8, 30-70% true
  const tf = (list, where, proof, what) => {
    if (list === undefined) return;
    if (!Array.isArray(list) || list.length < 4 || list.length > 8) return p(where + " tf must have 4-8 statements");
    list.forEach((x, i) => {
      if (!Array.isArray(x) || x.length !== 4 || !isS(x[0]) || typeof x[1] !== "boolean" || !isS(x[2])) return p(where + " tf " + i + " must be [Italian statement, true/false, English, proof]");
      if (!proof(x[3])) p(where + " tf " + i + ": the proof " + JSON.stringify(x[3]) + " is not " + what);
    });
    const yes = list.filter((x) => x && x[1] === true).length;
    if (!yes || yes === list.length) p(where + " tf needs both true and false statements");
    else if (yes / list.length < 0.3 || yes / list.length > 0.7) p(where + " tf: " + yes + " of " + list.length + " true, want 30-70%");
    if (!distinct(list.filter(Array.isArray).map((x) => String(x[0])))) p(where + " tf: a statement twice");
  };
  const castOk = (c, names, where) => {
    if (c === undefined) return;
    if (!c || typeof c !== "object" || Array.isArray(c)) return p(where + " cast must be { speaker: \"m\" | \"f\" }");
    Object.keys(c).forEach((k) => { if (c[k] !== "m" && c[k] !== "f") p(where + " cast: the voice of " + k + " must be \"m\" or \"f\""); if (!names.includes(k)) p(where + " cast names " + k + ", who does not speak"); });
    names.forEach((n) => { if (!c[n]) p(where + " cast: no voice for " + n); });
  };
  castOk(d.cast, [...new Set((d.lines || []).map((l) => l[0]))], "dialogue");
  const pr = u.pratica;
  if (pr !== undefined) {
    const w = "pratica";
    if (!pr || typeof pr !== "object") return p("pratica must be an object");
    only(pr, ["title", "setting", "cast", "learner", "lines", "phrases", "tf", "order"], w);
    if (!isS(pr.title) || !isS(pr.setting)) p(w + ": title (Italian) and setting (English) are required");
    const L = Array.isArray(pr.lines) ? pr.lines : [];
    if (!Array.isArray(pr.lines) || L.length < PL[0] || L.length > PL[1] || !L.every((l) => Array.isArray(l) && l.length === 3 && l.every(isS))) p(w + ": lines must be " + PL.join("-") + " of [speaker, Italian, English]");
    const names = [...new Set(L.map((l) => l[0]))];
    if (names.length !== 2) p(w + ": exactly two speakers, not " + names.join(", "));
    if (!names.includes(pr.learner)) p(w + ": learner must be one of the two speakers (the part the learner plays)");
    else if (L.filter((l) => l[0] === pr.learner).length < 3) p(w + ": the learner needs at least 3 lines");
    if (pr.cast === undefined) p(w + ": cast (the voice of each speaker) is required"); else castOk(pr.cast, names, w);
    if (!Array.isArray(pr.phrases) || pr.phrases.length < 4 || pr.phrases.length > 10 || !pr.phrases.every((x) => Array.isArray(x) && x.length === 3 && x.every(isS))) p(w + ": phrases must be 4-10 of [function (English), Italian, English]");
    else if (!distinct(pr.phrases.map((x) => x[1]))) p(w + ": a useful phrase twice");
    tf(pr.tf, w, (x) => Number.isInteger(x) && x >= 0 && x < L.length, "a line index");
    if (pr.order !== undefined) {
      if (!Array.isArray(pr.order) || !pr.order.length || pr.order.length > 4) p(w + " order must be a list of 1-4 runs");
      else { const used = new Set(); pr.order.forEach((x) => {
        if (!Array.isArray(x) || x.length !== 2 || !x.every(Number.isInteger) || x[0] < 0 || x[1] >= L.length || x[1] - x[0] < 3 || x[1] - x[0] > 5) return p(w + " order run " + JSON.stringify(x) + " must be [from, to] of 4-6 lines within " + L.length);
        for (let i = x[0]; i <= x[1]; i++) { if (used.has(i)) p(w + " order runs overlap at " + i); used.add(i); }
        if (!distinct(L.slice(x[0], x[1] + 1).map((l) => l[1]))) p(w + " order run " + JSON.stringify(x) + " has the same line twice");
      }); }
    }
    if (!(u.realia || []).length) p("a unit with a pratica needs at least one realia");
  }
  if (u.realia !== undefined) {
    if (!Array.isArray(u.realia) || !u.realia.length || u.realia.length > 4) p("realia must be a list of 1-4");
    else u.realia.forEach((x, k) => {
      const w = "realia " + k + " (" + (x && x.type) + ")", shape = x && REALIA[x.type];
      if (!shape) return p(w + ": type must be one of " + Object.keys(REALIA).join(", "));
      only(x, ["type", "title", "en", "tf", "questions"].concat({ rows: ["rows"], grid: ["head", "rows"], text: ["lines"], form: ["fields", "source", "voice"], map: ["streets", "places", "routes"] }[shape]), w);
      if (!isS(x.title)) p(w + ": title (Italian) is required");
      if (x.en !== undefined && !isS(x.en)) p(w + ": en must be a text");
      if (shape === "rows" && (!Array.isArray(x.rows) || x.rows.length < 3 || x.rows.length > 12 || !x.rows.every((r) => Array.isArray(r) && r.length === 2 && r.every(isS)))) p(w + ": rows must be 3-12 of [label, value]");
      if (shape === "grid") {
        if (!Array.isArray(x.head) || x.head.length < 2 || x.head.length > 6 || !x.head.every(isS)) p(w + ": head must be 2-6 column names");
        else if (!Array.isArray(x.rows) || x.rows.length < 2 || x.rows.length > 12 || !x.rows.every((r) => Array.isArray(r) && r.length === x.head.length && r.every((c) => typeof c === "string") && isS(r[0]))) p(w + ": rows must be 2-12 rows of " + x.head.length + " cells (the first not empty)");
      }
      if (shape === "text" && (!Array.isArray(x.lines) || !x.lines.length || x.lines.length > 12 || !x.lines.every(isS))) p(w + ": lines must be 1-12 texts");
      if (shape === "map") {
        const pt = (y) => Array.isArray(y) && y.length === 2 && y.every(Number.isInteger) && y[0] >= 0 && y[0] <= MAP.w && y[1] >= 0 && y[1] <= MAP.h;
        if (!Array.isArray(x.streets) || !x.streets.length || x.streets.length > 8 || !x.streets.every((y) => Array.isArray(y) && y.length === 3 && isS(y[0]) && pt(y[1]) && pt(y[2]) && (y[1][0] !== y[2][0] || y[1][1] !== y[2][1]))) p(w + ": streets must be 1-8 of [name, [x, y], [x, y]] on the grid (x 0-" + MAP.w + ", y 0-" + MAP.h + ")");
        if (!Array.isArray(x.places) || x.places.length < 2 || x.places.length > 12 || !x.places.every((y) => Array.isArray(y) && y.length === 3 && isS(y[0]) && pt([y[1], y[2]]))) p(w + ": places must be 2-12 of [name, x, y] on the grid");
        else {
          if (!distinct(x.places.map((y) => y[0]))) p(w + ": a place twice");
          if (new Set(x.places.map((y) => y[1] + "," + y[2])).size !== x.places.length) p(w + ": two places on one point");
        }
        if (x.routes !== undefined) {
          const names = new Set((Array.isArray(x.places) ? x.places : []).map((y) => Array.isArray(y) && norm(String(y[0]))));
          if (!Array.isArray(x.routes) || !x.routes.length || x.routes.length > 6) p(w + ": routes must be 1-6");
          else x.routes.forEach((y, i) => {
            if (!Array.isArray(y) || y.length < 3 || y.length > 4 || !isS(y[0]) || !isS(y[1]) || !isS(y[2])) return p(w + ": route " + i + " must be [Italian, English, place it leads to, path?]");
            if (!names.has(norm(y[2]))) p(w + ": route " + i + " leads to " + JSON.stringify(y[2]) + ", not a place of the map");
            if (y[3] !== undefined && (!Array.isArray(y[3]) || y[3].length < 2 || y[3].length > 12 || !y[3].every(pt))) p(w + ": route " + i + ": path must be 2-12 points on the grid");
          });
        }
      }
      if (shape === "form") {
        if (!Array.isArray(x.fields) || x.fields.length < 3 || x.fields.length > 12 || !x.fields.every((f) => Array.isArray(f) && f.length >= 2 && f.length <= 3 && isS(f[0]) && (f[1] === null || isS(f[1])))) p(w + ": fields must be 3-12 of [label, answer or null, also?]");
        else {
          x.fields.forEach((f) => { if (f[2] !== undefined && (f[1] === null || !Array.isArray(f[2]) || !f[2].length || !f[2].every(isS) || f[2].some((y) => norm(y) === norm(f[1])))) p(w + ": the also of \"" + f[0] + "\" must be other answers"); });
          const filled = x.fields.some((f) => f[1] !== null);
          if (filled && !isS(x.source)) p(w + ": a form with answers needs its source (the text the answers come from)");
          if (filled && x.fields.some((f) => f[1] === null)) p(w + ": a form is filled from a text (every field has its answer) or with the learner's own data (every answer null), not both");
          if (filled && isS(x.source)) x.fields.forEach((f) => { if (!norm(x.source).includes(norm(f[1])) && !(f[2] || []).some((y) => norm(x.source).includes(norm(y)))) p(w + ": the answer \"" + f[1] + "\" (or one of its also) is not in the source"); });
        }
        if (x.voice !== undefined && x.voice !== "m" && x.voice !== "f") p(w + ": voice must be \"m\" or \"f\" (the source is heard)");
      }
      const text = realiaText(x);
      tf(x.tf, w, (y) => isS(y) && text.includes(y), "words of the realia");
      questions(x.questions, w, 1, 8);
      if (shape !== "form" && !x.tf && !x.questions) p(w + ": needs tf or questions");
    });
  }
  // the second writing task: a request ({ kind, prompt, words, model }, marked by the tutor) or the unit's form ({ kind,
  // realia: the index of a form among the realia, prompt? }, filled from its source and marked by rule)
  if (u.writing2 !== undefined) {
    const w2 = u.writing2;
    if (!w2 || typeof w2 !== "object") p("writing2 must be an object");
    else if (w2.kind === "request") {
      only(w2, ["kind", "prompt", "words", "model"], "writing2");
      if (!isS(w2.prompt) || !isS(w2.model) || !Array.isArray(w2.words) || w2.words.length !== 2 || !w2.words.every(Number.isInteger) || w2.words[0] > w2.words[1]) p("writing2 (request): prompt, words [min, max] and model are required");
    } else if (w2.kind === "form") {
      only(w2, ["kind", "realia", "prompt"], "writing2");
      const r = Number.isInteger(w2.realia) ? (u.realia || [])[w2.realia] : null;
      if (!r || r.type !== "form") p("writing2 (form): realia must be the index of a form among the unit's realia");
      else if (r.fields && !r.fields.some((f) => Array.isArray(f) && f[1] != null)) p("writing2 (form): its form must be filled from a text (fields with answers)");
      if (w2.prompt !== undefined && !isS(w2.prompt)) p("writing2 (form): prompt must be a text");
    } else p("writing2: kind must be request or form");
  }
  if (u.listen !== undefined) {
    if (!Array.isArray(u.listen) || !u.listen.length || u.listen.length > 4) p("listen must be a list of 1-4");
    else u.listen.forEach((x, k) => {
      const w = "listen " + k;
      if (!x || typeof x !== "object") return p(w + " is not an object");
      only(x, ["kind", "voice", "title", "text", "en", "tf", "questions"], w);
      if (!LISTEN.includes(x.kind)) p(w + ": kind must be one of " + LISTEN.join(", "));
      if (x.voice !== "m" && x.voice !== "f") p(w + ": voice must be \"m\" or \"f\"");
      if (!isS(x.title) || !isS(x.text) || !isS(x.en)) return p(w + ": title (Italian), text and en are required");
      const n = wc(x.text); if (n < 20 || n > 120) p(w + ": " + n + " words, want 20-120 (A1: 25-50)");
      tf(x.tf, w, (y) => isS(y) && x.text.includes(y), "words of the text");
      questions(x.questions, w, 1, 8);
      if (!x.tf && !x.questions) p(w + ": needs tf or questions");
    });
  }
}
// The level's own mock-exam tasks: writing (a description, marked by the tutor), forms (filled from a text, marked by
// rule), speaking (a monologue, marked by the tutor), questions (the examiner's, [Italian, English, model answer]).
function checkExam(ex, p) {
  if (ex === undefined) return;
  const isS = (x) => typeof x === "string" && x.trim().length > 0;
  if (!ex || typeof ex !== "object") return p("exam must be an object");
  Object.keys(ex).forEach((k) => { if (!["writing", "forms", "speaking", "questions"].includes(k)) p("exam: unknown key \"" + k + "\""); });
  if (!Array.isArray(ex.writing) || !ex.writing.length || !ex.writing.every((w) => w && isS(w.prompt) && isS(w.model) && Array.isArray(w.words) && w.words.length === 2)) p("exam writing must be 1+ of { prompt, words: [min, max], model }");
  if (ex.forms !== undefined) {
    if (!Array.isArray(ex.forms) || !ex.forms.length) p("exam forms must be a list");
    else ex.forms.forEach((f, i) => checkPractice({ realia: [Object.assign({ type: "form" }, f)] }, (m) => p("exam form " + i + ": " + m)));
  }
  if (!Array.isArray(ex.speaking) || !ex.speaking.length || !ex.speaking.every((s) => s && isS(s.prompt) && isS(s.model) && Array.isArray(s.points) && s.points.length >= 2 && s.points.every(isS))) p("exam speaking must be 1+ of { prompt, points (2+), model }");
  if (ex.questions !== undefined && (!Array.isArray(ex.questions) || ex.questions.length < 3 || !ex.questions.every((q) => Array.isArray(q) && q.length === 3 && q.every(isS)))) p("exam questions must be 3+ of [Italian question, English, model answer]");
}
if (require.main !== module) { module.exports = { checkFormats, checkPractice, checkExam, textSentences, realiaText, REALIA, MAP, HOW, READING_WORDS }; return; }
for (const f of process.argv.slice(2).filter((a, i, all) => a !== "--full" && a !== "--targets" && all[i - 1] !== "--targets")) {
  let mod = null;
  global.ITALIANO = { register: (m) => { if (mod) err("register called twice"); mod = m; } };
  try { new Function(fs.readFileSync(f, "utf8"))(); } catch (e) { err(f + ": " + e.message); continue; }
  if (!mod) { err(f + ": no register()"); continue; }
  console.log(f, mod.level, mod.units.length, "units");
  const isS = (x) => typeof x === "string" && x.trim().length > 0;
  if (!/^(A1|A2|B1|B2)$/.test(mod.level)) err("level");
  if (!isS(mod.title) || !isS(mod.blurb)) err("title/blurb");
  // the content number (tools/SCHEMA.md): raised when a level is rebuilt, so saved progress on its old units is dropped
  if (mod.epoch !== undefined && !(Number.isInteger(mod.epoch) && mod.epoch >= 1)) err("epoch must be a whole number, 1 or more");
  checkExam(mod.exam, (m) => err(mod.level + ": " + m));
  if (mod.exam && !mod.units.some((u) => u.pratica || u.realia || u.listen)) err(mod.level + ": exam (the level's own tasks) needs units with In pratica material");
  const known = (k) => KNOWN.has(k) || (mod.level === "A1" && !(mod.epoch > 1) && KNOWN_A1_1.has(k));
  const filled = new Map(); // a completed drill sentence -> where it first appears in the level
  const RB = mod.units.some((u) => u.pratica || u.realia || u.listen) ? rebuiltBounds(mod.level, TARGETS) : null;
  mod.units.forEach((u, i) => {
    const p = (m) => err(u.id + ": " + m);
    const want = mod.level.toLowerCase() + "-" + String(i + 1).padStart(2, "0");
    if (u.id !== want) p("id should be " + want);
    if (!isS(u.title) || !isS(u.subtitle)) p("title/subtitle");
    if (!Array.isArray(u.goals) || u.goals.length < 2) p("goals");
    // A unit with In pratica material (`pratica`, `realia`, `listen`: the shape of the rebuilt A1, tools/SCHEMA.md) has its
    // own counts: 24-64 headwords in lexical fields, 20-32 phrases, and writing task 1 optional beside writing2.
    const rebuilt = !!(u.pratica || u.realia || u.listen), VOC = rebuilt ? [24, 64] : [16, 24];
    if (!Array.isArray(u.vocab) || u.vocab.length < VOC[0] || u.vocab.length > VOC[1]) p("vocab count " + (u.vocab || []).length);
    // fields: the lexical fields, runs [from, to] (inclusive) of vocab that cover every entry once, in order
    if (u.fields !== undefined) {
      const F = u.fields, n = (u.vocab || []).length;
      if (!Array.isArray(F) || !F.length || !F.every((f) => f && typeof f === "object" && isS(f.en) && Number.isInteger(f.from) && Number.isInteger(f.to) && f.from <= f.to && Object.keys(f).every((k) => ["en", "from", "to", "contrast"].includes(k)))) p("fields must be a list of { en, from, to }");
      else if (F[0].from !== 0 || F[F.length - 1].to !== n - 1 || F.some((f, i) => i && f.from !== F[i - 1].to + 1)) p("fields must cover the vocabulary once, in order (0-" + (n - 1) + "): " + F.map((f) => f.from + "-" + f.to).join(", "));
      else if (new Set(F.map((f) => norm(f.en))).size !== F.length) p("fields: a name twice");
    }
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
          // a mark that gives no typed form (subjects that are not only pronouns, every cell with "/" or brackets...) only
          // serves "Hide the forms": the same rule as Pool.forms in js/exercises.js
          const PRON = /^(io|tu|lui|lei|Lei|noi|voi|loro)(\s*[,/]\s*(io|tu|lui|lei|Lei|noi|voi|loro))*$/, fine = (c) => typeof c === "string" && c.trim() && !/[/()+=\d!?-]/.test(c);
          const prow = rows.filter((ri) => PRON.test(String(g.table[ri][0]).trim()));
          const items = prow.length < 3 ? 0 : g.verb.reduce((n, v, c) => n + (typeof v === "string" && prow.every((ri) => kinds(ri)[c + 1] === "i") ? prow.filter((ri) => fine(g.table[ri][c + 1])).filter((ri, k, all) => new Set(all.map((x) => g.table[x][c + 1].trim())).size >= 3).length : 0), 0);
          if (!items) warn(u.id + ": verb on \"" + g.h + "\" gives no typed form (only \"Hide the forms\"): " + (prow.length < 3 ? "fewer than 3 rows whose subject is only pronouns" : "no column of usable cells"));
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
      if (x.typed !== undefined && x.typed !== true && x.typed !== false) p("drill typed must be true, false or absent: " + x.q);
      if (x.typed === false && (x.base !== undefined || x.also !== undefined)) p("drill typed: false (never typed) cannot have base or also: " + x.q);
      if (x.options && x.options[0] === x.a) first++;
    });
    if (u.drills && first > u.drills.length * 0.5) p("correct option is first too often");
    checkFormats(u, p);
    checkPractice(u, p, RB);
    const r = u.roleplay || {}; if (!isS(r.scenario) || !isS(r.role) || !isS(r.starter)) p("roleplay");
    if (!isS(u.culture)) p("culture");
    if (FULL) {
      const lo = mod.level[0] === "A";
      if (u.drills.length < 20 || u.drills.length > 84) p("drills count (want 20-84) " + u.drills.length);
      if (u.drills.length > GROWN && u.drills.some((x) => x.g !== undefined)) (u.grammar || []).forEach((g, gi) => {
        const n = u.drills.filter((x) => x.g === gi).length; if (n < FLOOR) p("grammar section " + gi + " (" + g.h + ") has " + n + " drills, want at least " + FLOOR);
      });
      u.drills.forEach((x, i) => {
        if (!isS(x.q) || !isS(x.a)) return;
        const k = norm(x.q.replace("___", x.a));
        if (filled.has(k) && !known(u.id + "|" + x.q.replace("___", x.a))) p("drill " + i + " repeats " + filled.get(k) + ": " + x.q.replace("___", x.a)); else filled.set(k, u.id + " drill " + i);
      });
      const PH = rebuilt ? (RB ? RB.phrases : [20, 32]) : [10, 18];
      if (u.phrases.length < PH[0] || u.phrases.length > PH[1]) p("phrases count (want " + PH.join("-") + ") " + u.phrases.length);
      const said = new Set((u.vocab || []).map((v) => norm(v[2])).concat((d.lines || []).map((l) => norm(l[1]))));
      u.phrases.forEach((ph) => { if (said.has(norm(ph[0])) && !known(u.id + "|" + ph[0])) p("phrase is already a vocab example or dialogue line: " + ph[0]); });
      if ((d.questions || []).length > 6) p("dialogue questions (want 3-6) " + d.questions.length);
      const rd = u.reading || {}, range = READING_WORDS[mod.level];
      if (!isS(rd.title) || !isS(rd.text)) p("reading title/text");
      else { const n = wc(rd.text); if (n < range[0] || n > range[1]) p("reading length " + n + " words, want " + range); }
      if (lo && !isS(rd.en)) p("reading.en missing"); if (!lo && rd.en) p("reading.en should be omitted");
      if (!Array.isArray(rd.questions) || rd.questions.length < 4 || rd.questions.length > 8) p("reading questions (want 4-8) " + (rd.questions || []).length);
      (rd.questions || []).forEach((q) => { if (!isS(q.q) || !Array.isArray(q.options) || q.options.length !== 3 || !(q.a >= 0 && q.a < 3)) p("reading question " + q.q); });
      if (new Set((rd.questions || []).map((q) => q.a)).size < 2) p("reading answers all same index");
      const w = u.writing || {};
      if (rebuilt && u.writing === undefined) { if (u.writing2 === undefined) p("writing: a unit needs writing or writing2"); }
      else if (!isS(w.prompt) || !isS(w.model) || !Array.isArray(w.words) || w.words.length !== 2) p("writing");
      else { const n = wc(w.model); if (n < w.words[0] * 0.8 || n > w.words[1] * 1.25) p("writing model length " + n + " vs " + w.words); }
      const sp2 = u.speaking || {}; if (!isS(sp2.prompt) || !isS(sp2.model) || !Array.isArray(sp2.points) || sp2.points.length < 3) p("speaking");
      if (rebuilt && RB) {
        // after A1 a rebuilt unit has the whole fourth session (In pratica): a transaction, everyday texts and a monologue
        if (!u.pratica || !(u.realia || []).length || !(u.listen || []).length) p("In pratica: a rebuilt unit needs pratica, realia and listen");
        (u.listen || []).forEach((x, k) => { const n = x && typeof x.text === "string" ? wc(x.text) : 0; if (n && (n < RB.listen[0] || n > RB.listen[1])) p("listen " + k + ": " + n + " words, want " + RB.listen.join("-") + " (" + mod.level + ")"); });
        // and what its weekly check of 20 takes from the unit's own material (js/exercises.js quiz20): two true or false on
        // one of its first four everyday texts or on the transaction, and a match, a sort and a transformation among its tasks
        const tf2 = (u.realia || []).slice(0, 4).some((x) => ((x && x.tf) || []).length >= 2) || ((u.pratica || {}).tf || []).length >= 2;
        if (!tf2) p("weekly check of 20: no everyday text among the first four (or transaction) with 2+ true or false");
        const kinds = new Set((u.tasks || []).map((x) => x && x.t));
        ["match", "sort", "transform"].forEach((k) => { if (!kinds.has(k)) p("weekly check of 20: no " + k + " task"); });
      }
    }
    if (/[‘’“”]/.test(JSON.stringify(u))) p("curly quotes present");
  });
}
console.log(bad ? bad + " problem(s)" : "OK");
process.exit(bad ? 1 : 0);
