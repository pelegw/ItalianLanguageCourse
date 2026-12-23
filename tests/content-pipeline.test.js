// The content pipeline for whole new units (tools/content/next.js through run.js, and tools/coverage.js), end to end
// on a tiny fake specification of two units in a temporary folder, with stand-in agents written here: the ledger, the
// core of each unit (two candidates, two readers), practice items (two solvers, open solves for typed answers), the
// level's exam, and coverage failing then passing. Node only: no browser, no server.
const fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process");
const REPO = path.join(__dirname, ".."), L = require("../tools/content/lib.js"), N = require("../tools/content/next.js");
const errs = [], ok = (c, m) => { if (!c) errs.push(m); };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pipeline-test-")), root = path.join(tmp, "root"), flow = path.join(tmp, "flow");
const put = (p, x) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, typeof x === "string" ? x : JSON.stringify(x, null, 1)); };
const J = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const F = (...a) => path.join(flow, ...a), F0 = F;
// the same commands on a copy of the flow (a side scenario that must not change the main one)
const runIn = (fl, ...args) => { const r = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), ...args, "--root", root, "--flow", fl, "--level", "a1", "--file", "content/next/a1.js"], { encoding: "utf8" }); return { code: r.status, out: (r.stdout || "") + (r.stderr || "") }; };
const BASE = ["--root", root, "--flow", flow, "--level", "a1", "--file", "content/next/a1.js"];
const run = (...args) => { const r = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), ...args, ...BASE], { encoding: "utf8" }); return { code: r.status, out: (r.stdout || "") + (r.stderr || "") }; };
const must = (r, what) => { ok(r.code === 0, what + " should pass: " + r.out.slice(0, 1500)); return r; };
const refused = (r, re, what) => { ok(r.code === 1 && re.test(r.out), what + " should be refused (" + re + "): " + r.code + " " + r.out.slice(0, 600)); return r; };
const coverage = () => spawnSync(process.execPath, [path.join(REPO, "tools/coverage.js"), "a1", "--file", path.join(root, "content/next/a1.js"), "--targets", path.join(root, "tools/content/specs/a1/targets.json"), "--flow", flow], { encoding: "utf8" });

/* ---------------------------------------------------------------- the fake course and specification */
put(path.join(root, "content/a1.js"), "ITALIANO.register(" + JSON.stringify({ level: "A1", title: "Primi passi", blurb: "Old A1.", units: [{
  id: "a1-01", title: "Vecchia", subtitle: "Old", goals: ["One", "Two"],
  vocab: [["ciao", "hi / bye", "Ciao, Marco!", "Hi, Marco!"], ["la casa", "house", "La casa è qui.", "The house is here."]],
  grammar: [{ h: "Essere", body: "**sono**", table: [["io", "sono", "I am"], ["tu", "sei", "you are"], ["lui / lei", "è", "he / she is"]], tcols: "sie", examples: [["Io sono Marco.", "I am Marco."], ["Tu sei Emma.", "You are Emma."]] }],
  phrases: [["Ciao, io sono Marco.", "Hi, I am Marco."], ["Tom è qui con il cane.", "Tom is here with the dog."]],
  dialogue: { title: "Vecchio", setting: "Old.", lines: [["Marco", "Ciao!", "Hi!"], ["Emma", "Ciao, Marco!", "Hi, Marco!"]], questions: [] },
  drills: [{ q: "Io ___ Marco.", a: "sono", options: ["sono", "sei", "è"], en: "I am Marco.", g: 0 }, { q: "Io ___ molto stanca.", a: "sono", options: ["sono", "sei", "è"], en: "I am very tired.", g: 0 }],
  reading: { title: "Vecchia", text: "Ciao.", en: "Hi.", questions: [] }, roleplay: { scenario: "Greet a friend.", role: "a friend", starter: "Ciao!" }, culture: "Old note." }] }) + ");\n");
put(path.join(root, "content/a2.js"), "ITALIANO.register(" + JSON.stringify({ level: "A2", title: "A2", blurb: "Old A2.", units: [{
  id: "a2-01", title: "A2", subtitle: "A2", goals: ["One", "Two"], vocab: [["il gatto", "cat", "Il gatto è qui.", "The cat is here."]], grammar: [], phrases: [],
  dialogue: { title: "x", setting: "x", lines: [], questions: [] }, drills: [], roleplay: { scenario: "x", role: "x", starter: "x" }, culture: "x" }] }) + ");\n");
const SPECS = path.join(root, "tools/content/specs/a1");
put(path.join(SPECS, "README.md"), "# Test specifications\n\n## 1. The rule for writers\n\n> Write from the specification only.\n\n## 2. Rules that hold in every unit\n\n- **People.** Anyone else gets a name from this list: Paola, Luigi.\n- **Formulas.** `mi dica` and `senti` are fixed phrases and no drill depends on them. `magari` may be used from a1-02 as a ready-made phrase (`magari domani`).\n\n" +
  "## 3. Cast sheet\n\n| Person | Voice | Facts |\n|---|---|---|\n| Emma Walker | f | 31, English. |\n| Tom Harris | m | 25, American. |\n| Marco Colombo | m | 24. |\n\nPlaces. **Bar Roma**, near the school in Bologna.\n\n## 4. The storyline\n\n1. Emma and Tom meet.\n\n## 5. Progression\n\n(not read by writers)\n");
const SEC1 = { h: "Essere", tcols: "sie", table: [["io", "sono", "I am"], ["tu", "sei", "you are"], ["lui / lei", "è", "he / she is"]], verb: ["essere"], pairs: null, beyond: false };
const SEC2 = { h: "Ciao or buongiorno?", tcols: "ie", table: [["ciao", "hi (informal)"], ["buongiorno", "good morning"]], verb: null, pairs: null, beyond: false };
const SEC3 = { h: "Abitare", tcols: "sie", table: [["io", "abito", "I live"], ["tu", "abiti", "you live"], ["lui / lei", "abita", "he / she lives"]], verb: ["abitare"], pairs: null, beyond: false };
put(path.join(SPECS, "targets.json"), {
  level: "A1", units: 2,
  totals: { headwords: { min: 12 }, fields: { min: 3 }, sections: { exact: 3 }, presentTables: { verbs: { essere: "a1-01 s1", abitare: "a1-02 s1" } },
    dialogues: { exact: 2 }, transactions: { exact: 2 }, readings: { exact: 2, words: [8, 60] }, realia: { min: 2 },
    monologues: { min: 1, words: [20, 60], list: [{ unit: "a1-02", kind: "voicemail", voice: "m" }] }, writingTasks: { task1Words: [8, 40], task2Words: [5, 30] } },
  perUnit: { phrases: 3, drills: { min: 3, max: 72, perSection: 2 }, dialogue: { lines: [8, 12], questions: 2 }, pratica: { lines: [6, 10], useful: [4, 10] }, reading: { questions: 2 }, tf: { perText: [4, 8] },
    tasks: { match: 1, sort: 0, passage: 0, transform: [0, 2], max: 4 } },
  forms: { present: { essere: ["sono", "sei", "è"], abitare: ["abito", "abiti", "abita"] } },
  checklist: [{ area: "Present", item: "essere", unit: "a1-01", section: 1 }, { area: "Present", item: "abitare", unit: "a1-02", section: 1 }],
  unitList: [
    { id: "a1-01", title: "Primo", qlang: null, headwords: 8, fields: [{ name: "greetings", headwords: 4, kept: ["ciao"], fromA2: [], required: ["buongiorno"], toChoose: 3 }, { name: "home", headwords: 4, kept: ["la casa"], fromA2: ["il gatto"], required: ["il cane"], toChoose: 2 }],
      sections: [SEC1, SEC2], dialogue: { cast: { Emma: "f", Tom: "m" } }, pratica: { title: "Al bar", realia: [{ type: "card" }] }, writing1: true, writing2: "request",
      counts: { phrases: 3, dialogueQuestions: 2, readingQuestions: 2, tfMin: 4, tfTexts: 1, listenQuestions: 0, tasks: 1, orderRuns: 1 } },
    { id: "a1-02", title: "Secondo", qlang: "it", headwords: 4, fields: [{ name: "town", headwords: 4, kept: [], fromA2: [], required: ["la città", "abitare"], toChoose: 4 }],
      sections: [SEC3], dialogue: { cast: { Emma: "f", Tom: "m" } }, pratica: { title: "In centro", realia: [{ type: "form" }] }, writing1: false, writing2: "form",
      counts: { phrases: 3, dialogueQuestions: 2, readingQuestions: 2, tfMin: 4, tfTexts: 1, listenQuestions: 1, tasks: 1, orderRuns: 1 } }] });
const specMd = (id, title, gram, fields, roles) => "# " + id + " · " + title + "\n\nA test unit.\n\n## Situation and storyline\n\nEmma and Tom.\n\n## The learner can\n\n1. Greet people\n2. Say where you are\n\n## Grammar\n\n" + gram +
  "\n\n## Lexical fields\n\n" + fields + "\n\n## Dialogue\n\n- new.\n\n## Transaction (`pratica`): x\n\n- " + roles + "\n\n## Reading\n\n- new.\n\n## Writing\n\n- Task 1: new.\n\n## Speaking, role-play, culture\n\n- Speaking: new.\n- Role-play: kept: old a1-01 (a greeting).\n- Culture note: new.\n\n## Counts for this unit\n\n- small.\n";
put(path.join(SPECS, "a1-01.md"), specMd("a1-01", "Primo", "### 1. Essere\n\n- Status: from old a1-01 g0, unchanged.\n\n### 2. Ciao or buongiorno?\n\n- Status: new. `ciao`, `buongiorno`.",
  "1. **greetings**: 4 headwords. Hello and goodbye. Kept (1): `ciao` (a1-01). Required headwords (1): `buongiorno` (good morning). New words: 3 (the 1 required and 2 to choose).\n2. **home**: 4 headwords. Home. Kept (1): `la casa` (a1-01). Required headwords (1): `il cane` (dog). New words: 2 (the 1 required and 1 to choose (not `il tavolo`)).",
  "Roles: `Barista` (m) and `Emma` (f); the learner speaks Emma's lines."));
// the Italian a specification names in backticks may be used; not what it names after "not" or as an edit's old wording
fs.writeFileSync(path.join(SPECS, "a1-01.md"), fs.readFileSync(path.join(SPECS, "a1-01.md"), "utf8").replace("## Dialogue\n\n- new.", "## Dialogue\n\n- new. Tom says `Che fortuna!` (not `Accidenti!`); `Mannaggia` becomes `Peccato`."));
put(path.join(SPECS, "a1-02.md"), specMd("a1-02", "Secondo", "### 1. Abitare\n\n- Status: new.", "1. **town**: 4 headwords. The town. Required headwords (2): `la città` (city), `abitare` (to live). New words: 4 (the 2 required and 2 to choose).",
  "Roles: `Impiegato` (m) and `Tom` (m); the learner speaks Tom's lines."));
put(path.join(SPECS, "basics-countries.json"), { pairs: [{ country: "l'Argentina", nationality_m: "argentino", nationality_f: "argentina", capital: "Buenos Aires", en_country: "Argentina", en_nationality: "Argentinian" }], continents: [["l'Europa", "Europe"]] });
put(path.join(root, "tests/out/content/originality/a1.json"), { titles: ["Il libro proibito"], names: ["Zorro", "Zelda", "Ziggy", "Emma"], places: ["Hotel Fantasia"] });
put(path.join(root, "tools/content/traps/read-a1.json"), [{ it: "Io sei Emma.", en: "I am Emma." }, { h: "Essere", body: "Italian has no verb for to be." }]);
put(path.join(root, "tools/content/traps/next-a1.json"), [
  { kind: "drill", q: "Lei ___ Paola.", a: "sei", options: ["sono", "sei", "è"], en: "She is Paola.", must: "any" },
  { kind: "open", q: "Il cane ___ in giardino.", base: "essere", a: "sono", en: "The dog is in the garden." },
  { kind: "tf", lines: [["Emma", "Io sono a Roma."], ["Tom", "Io sono a Bologna."]], item: ["Emma è a Roma.", false, "Emma is in Rome.", 0] },
  { kind: "question", text: "Tom è a Bologna. Emma è a Roma.", item: { q: "Where is Tom?", options: ["In Rome", "In the garden", "At home"], a: 0 } },
  { kind: "order", lines: ["Il cane è qui.", "Il gatto è qui.", "Tom è qui.", "Emma è qui."], key: [0, 1, 2, 3] },
  { kind: "match", task: { t: "match", kind: "qa", pairs: [["Tu sei Tom?", "Sì."], ["Lei è Emma?", "Sì, certo."], ["Il cane è qui?", "No."], ["Il gatto è qui?", "No, è in casa."]] } },
  { kind: "transform", task: { t: "transform", how: "negative", from: "Tom è qui.", a: "Tom è qui oggi.", en: "Tom isn't here." } },
  { kind: "form", source: "Mi chiamo Tom Harris.", fields: [["Nome", "Emma"], ["Cognome", "Harris"], ["Città", "Roma"]] }]);

/* ---------------------------------------------------------------- stand-in agents */
// readers: every line natural and faithful, every plant faulted; `fault(item)` may fault a real item
function readers(name, opts) {
  opts = opts || {};
  const F = opts.flow ? (...a) => path.join(opts.flow, ...a) : F0;
  const pf = J(F("plants", "read-" + name + ".json"));
  for (const rd of ["r1", "r2"]) {
    const list = Object.entries(pf.aliases[rd]).map(([id, to]) => {
      const plant = typeof to !== "string", it = plant ? pf.plants[to.plant] : pf.items[Number(to.split("#")[1])];
      const bad = (plant && !(opts.passPlants === rd)) || (!plant && opts.fault && opts.fault(it, rd));
      // faultEn: only the English (the last line that has one, or the item's one English text), with that note
      const en = !plant && !bad && opts.faultEn && opts.faultEn(it, rd), lastEn = it.lines ? it.lines.map((l) => !!l.en).lastIndexOf(true) : -1;
      const v = { id, note: bad ? "faulted" : en ? (typeof en === "string" ? en : "the English drops a word") : "" };
      if (it.lines) v.lines = it.lines.map((l, j) => Object.assign({ n: bad && j === it.lines.length - 1 ? "wrong" : "natural" }, l.en ? { f: (bad && j === it.lines.length - 1) || (en && !it.en && j === lastEn) ? "not" : "faithful" } : {}));
      if (it.en) v.en = bad || en ? "not" : "faithful";
      if (it.body) v.body = bad ? "wrong" : "right";
      return v;
    });
    put(F("raw", "read", rd, name + ".json"), list);
  }
}
// solvers: the key of every real item; every plant caught (unless passPlants names the solver); openWrong(item) types another answer
const range = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
function answer(v, s, alias, honest) {
  const it = v.item, Ls = N._internals.letters(s);
  if (!honest) { // catch a plant
    if (v.view === "drill" || v.view === "question") return { pick: null, natural: "no", faithful: "no", note: "no option is right" };
    if (v.view === "tf") return { answer: !it[1], proof: it[3], natural: "yes" };
    if (v.view === "order" || v.view === "match") return Object.assign(answer(v, s, alias, true), { ambiguous: true });
    if (v.view === "sort") return Object.assign(answer(v, s, alias, true), { unsure: [1] });
    if (v.view === "open" || v.view === "transform") return { typed: "???", others: [] };
    if (v.view === "form") return { fields: { 1: "???" } };
  }
  if (v.view === "drill" || v.view === "question") {
    const opts = L.solverOptions(Object.assign({ id: alias, kind: v.view === "drill" ? "drills" : "dialogueQuestions" }, it), s), key = v.view === "drill" ? it.a : it.options[it.a];
    const o = { pick: opts.find((x) => x.text === key).letter, others: {}, natural: "yes", note: "" };
    opts.filter((x) => x.text !== key).forEach((x) => { o.others[x.letter] = { v: "wrong", because: v.view === "drill" ? "grammar" : "text" }; });
    if (v.view === "drill") { o.faithful = "yes"; o.point = "yes"; }
    return o;
  }
  if (v.view === "tf") return { answer: it[1], proof: it[3], natural: "yes" };
  if (v.view === "order") { const shown = N._internals.orderShown(v, s, alias), key = v.key || range(it[0], it[1]); return { order: key.map((i) => Ls[shown.indexOf(i)].toLowerCase()), ambiguous: false }; }
  if (v.view === "match") { const right = L.shuffled(it.pairs.map((p, j) => j), "match|" + s + "|" + alias), pairs = {}; it.pairs.forEach((p, j) => { pairs[j + 1] = Ls[right.indexOf(j)]; }); return { pairs, ambiguous: false }; }
  if (v.view === "sort") { const bins = {}; it.items.forEach((y, j) => { bins[j + 1] = y[1] + 1; }); return { bins, unsure: [] }; }
  if (v.view === "passage") return { gaps: it.gaps.map((g) => g.a) };
  if (v.view === "open" || v.view === "transform") return { typed: it.a, others: [] };
  if (v.view === "form") { const fields = {}; it.forEach((f, j) => { fields[j + 1] = f[1]; }); return { fields }; }
}
function solvers(id, opts) {
  opts = opts || {};
  const name = id + ".r" + (opts.round || 1), pf = J(F("plants", "solve-" + name + ".json")), items = J(F("practice", name + ".json"));
  for (const s of ["s1", "s2"]) {
    const files = { open: [], main: [] };
    for (const [alias, to] of Object.entries(pf.aliases[s])) {
      const plant = to.plant !== undefined, v = plant ? pf.plants[to.plant] : (() => { const x = items.find((y) => y.id === to.ref); return { view: to.view, item: x.item }; })();
      let a = answer(v, s, alias, !plant || opts.passPlants === s || (opts.passView === v.view && s === "s1"));
      if (!plant && opts.badValue && s === "s1" && v.view === "tf" && !files.bad) { a = Object.assign({}, a, { natural: "maybe" }); files.bad = true; }
      if (!plant && v.view === "open" && opts.openWrong && opts.openWrong(s, v.item)) a = { typed: "sei", others: [] };
      if (!plant && opts.tweak) a = opts.tweak(s, v, a) || a;
      files[["open", "transform", "form"].indexOf(v.view) >= 0 ? "open" : "main"].push(Object.assign({ id: alias }, a));
    }
    put(F("raw", "solve", s, name + ".open.json"), files.open); put(F("raw", "solve", s, name + ".json"), files.main);
  }
}

/* ---------------------------------------------------------------- the ledger */
must(run("status"), "status before anything");
must(run("ledger", "prepare"), "ledger prepare");
const lp = fs.readFileSync(F("packets/ledger/writer.r1.md"), "utf8");
ok(/a1-02 · Secondo/.test(lp) && /town\*\*: write 2/.test(lp) && /`la città` \(city\)/.test(lp), "the ledger packet asks for the free words of each field, with the required words and their English");
ok(/never again/.test(lp) && /\bciao\b/.test(lp.split("never again")[1]), "the ledger packet lists the taken headwords");
const W1 = { round: 1, units: { "a1-01": { greetings: [["arrivederci", "goodbye", "other"], ["qui", "here", "adverb"]], home: [["il giardino", "garden", "noun"]] }, "a1-02": { town: [["il centro", "centre", "noun"], ["il cane", "dog", "noun"]] } } };
const ledgerTry = () => { put(F("raw/ledger/writer.r1.json"), W1); return run("ledger", "import"); };
refused(ledgerTry(), /already in the level/, "a duplicate headword");
W1.units["a1-02"].town[1] = ["ponte", "bridge", "noun"];
refused(ledgerTry(), /a noun carries its definite article/, "a noun without its article");
W1.units["a1-02"].town[1] = ["il ponte", "bridge", "noun"]; W1.units["a1-01"].home = [];
refused(ledgerTry(), /home: 0 words, the field takes 1/, "a field short of its count");
W1.units["a1-01"].home = [["il tavolo", "table", "noun"]];
refused(ledgerTry(), /refuse list/, "a word the field excludes");
W1.units["a1-01"].home = [["il giardino", "garden", "noun"]];
put(F("raw/ledger/writer.r1.json"), W1);
must(run("ledger", "import"), "ledger import");
const review = (r, keepAll, drop) => { const p = J(F("ledger", "proposed.r" + r + ".json")), pl = J(F("plants", "ledger.r" + r + ".json"));
  put(F("raw/ledger/review.r" + r + ".json"), p.words.map((w) => ({ id: w.key, v: drop && drop.includes(w.it) ? "drop" : "keep", why: drop && drop.includes(w.it) ? "not for this field" : undefined })).concat(pl.plants.map((k) => (keepAll ? { id: k, v: "keep" } : { id: k, v: "drop", why: "wrong article" })))); };
const rv = fs.readFileSync(F("packets/ledger/review.r1.md"), "utf8"), pl1 = J(F("plants", "ledger.r1.json"));
ok(pl1.plants.length === 2 && /`(il casa|la gatto|il cane|la cane|il città)`|`la \p{L}+o`|`il \p{L}+a`/u.test(rv), "the review packet carries two planted words with a wrong article");
review(1, true);
refused(run("ledger", "review"), /planted known-bad word/, "a reviewer who keeps a planted word");
review(1, false, ["il ponte"]);
must(run("ledger", "review"), "ledger review");
let Lg = J(F("ledger.json"));
ok(!Lg.complete && Lg.short === 1 && Lg.rejected.some((w) => w.it === "il ponte"), "a word the reviewer drops leaves its field one short");
must(run("ledger", "prepare", "--round", "2"), "ledger prepare, round 2");
ok(/town\*\*: write 1/.test(fs.readFileSync(F("packets/ledger/writer.r2.md"), "utf8")) && /il ponte/.test(fs.readFileSync(F("packets/ledger/writer.r2.md"), "utf8")), "round 2 asks only for what is missing and lists the rejected words");
put(F("raw/ledger/writer.r2.json"), { round: 2, units: { "a1-02": { town: [["grande", "big", "adjective"]] } } });
must(run("ledger", "import", "--round", "2"), "ledger import, round 2"); review(2, false);
must(run("ledger", "review", "--round", "2"), "ledger review, round 2");
Lg = J(F("ledger.json"));
ok(Lg.complete && Lg.units["a1-02"].fields[0].words.map((w) => w.it).join(",") === "la città,abitare,il centro,grande", "the ledger is complete, words in their fields: " + JSON.stringify(Lg.units["a1-02"]));
ok(Lg.units["a1-01"].fields[1].words.find((w) => w.it === "il gatto").entry[2] === "Il gatto è qui.", "a word moved from A2 carries its entry");

/* ---------------------------------------------------------------- core a1-01 */
must(run("core", "prepare", "a1-01"), "core prepare a1-01");
const cp = fs.readFileSync(F("packets/core/a1-01.r1.md"), "utf8");
ok(/do not reproduce or closely paraphrase any published course/.test(cp) && /Emma Walker \| f/.test(cp) && /Status: from old a1-01 g0/.test(cp), "the core packet holds the originality rule, the cast sheet and the specification");
ok(/keep today's entry word for word: \["la casa"/.test(cp) && /Kept grammar for section 1: a1-01 section 0/.test(cp) && /Kept role-play: a1-01/.test(cp), "the core packet quotes kept material in full");
ok(/"table": \[/.test(cp) && /"dialogue": \[/.test(cp) && /"listen": \[/.test(cp), "the core packet shows the shape with an example of every field");
ok(!/dieci/i.test(cp) && !/Il libro proibito|Zorro/.test(cp), "no packet carries the originality list or the surveys");
ok(/Not yet: `tf`, `order`, `questions`/.test(cp) && /Digits: .*telephone numbers/.test(cp) && /no phrase carries a full telephone number/.test(cp), "the core packet says tf and order are not wanted yet, digits in texts, no phone numbers in phrases");
ok(["table", "card", "ticket", "notice", "sign", "signs", "ad", "poster", "steps", "form", "map"].every((t) => cp.includes("`" + t + "`")) && /"type":"map","title":"Il centro","streets":\[\["via Roma",\[0,4\]/.test(cp) && /`card` \(this unit\)/.test(cp), "the core packet shows the shape of every type of everyday text with an example");
// the word check (next.js internals on the test's own flow)
{
  const env = { argv: BASE, pos: [], opt: (k, d) => { const i = BASE.indexOf(k); return i >= 0 ? BASE[i + 1] : d; }, ROOT: root, REPO, readJson: J, write: put, fence: (t) => t, rel: (p) => p, listFiles: (d, re) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => re.test(f)).sort() : []) };
  const I = N._internals, S = I.setup(env), lex = I.lexFor(S, I.ledgerOf(S), "a1-01", {}), un = (t) => I.unknownIn(lex, t).join(",");
  ok(un("Il cane è nell'acqua.") === "acqua" && un("Il gatto è dell'amico.") === "amico" && un("Ciao, un'amica.") === "amica", "an elided article or preposition is a token of its full word: " + un("Il cane è nell'acqua."));
  ok(un("Ciao, quest'anno.") === "quest,anno", "an elided word whose full form is not known stays unknown: " + un("Ciao, quest'anno."));
  ok(un("Che fortuna!") === "" && un("Accidenti!") === "accidenti" && un("Mannaggia!") === "mannaggia" && un("Peccato!") === "", "what the specification names in backticks is known, not what it names after not or as an edit's old wording");
  ok(un("W, A, L, K, E, R.") === "" && un("Emma punto walker chiocciola example punto com.") === "", "single letters (spelling) and the e-mail domain are known");
  // rule 2: the fixed phrases of the level's rules, from the unit the rule names (not the examples in brackets)
  const lex2 = I.lexFor(S, I.ledgerOf(S), "a1-02", {}), un2 = (t) => I.unknownIn(lex2, t).join(",");
  ok(un("Buongiorno, mi dica. Senti, Tom.") === "" && un("Magari!") === "magari" && un2("Magari!") === "" && un2("Domani!") === "domani", "fixed phrases of the rules are known from their unit on: " + [un("Buongiorno, mi dica. Senti, Tom."), un("Magari!"), un2("Magari!"), un2("Domani!")]);
  // rule 3: Le basi words from the unit that links the deck: letter names and e-mail signs (a1-01), countries (a1-02)
  ok(un("Elle, emme, erre, cappa, doppia vu, trattino.") === "" && un("Io sono argentino.") === "argentino" && un2("Io sono argentino. Loro sono argentine.") === "", "Le basi: letter names from a1-01, countries and nationalities from a1-02: " + [un("Elle, emme, erre, cappa, doppia vu, trattino."), un("Io sono argentino."), un2("Io sono argentino. Loro sono argentine.")]);
  // a question's evidence: 20+ characters, or a whole line or a whole sentence of a line of any length
  { const gu = { id: "a1-01", dialogue: { title: "x", lines: [["Tom", "Ciao! Il cane?", "Hi! The dog?"], ["Marco", "Sì.", "Yes."], ["Tom", "Il cane è in casa con il gatto.", "x"]] } };
    const q = (ev) => ({ q: "Where is the dog? (" + ev + ")", options: ["In the house", "In the garden", "At the café"], a: 0, evidence: ev, why: { "In the garden": "no", "At the café": "no" } });
    const was = S.staged; S.staged = { units: [gu] };
    let g; try { g = I.practiceGate(S, "a1-01", { questions: { dialogue: [q("Il cane?"), q("Sì."), q("cane è in"), q("Il cane è in casa")] } }, 1, gu, { prefix: "ev.", others: new Map() }); } finally { S.staged = was; }
    const why = (n) => ((g.dropped.find((y) => y.id === "ev.q0" + n) || {}).why || []).join();
    ok(why(1) === "" && why(2) === "" && /20\+ characters or a whole line/.test(why(3)) && /20\+ characters or a whole line/.test(why(4)), "a whole sentence of a line and a whole short line are evidence; a short fragment is not: " + JSON.stringify(g.dropped)); }
  // item 11: a form the progression names "as `x`" is known (not the base word before it, not after "not")
  const sw = I.specWords("# x\n\n## Progression\n\n- May rely on: a1-01, a1-02: greetings, Lei, essere, adjective agreement (`buono`, `buona`), `non`. Numbers to 100 and prices from Le basi; `fare colazione` only as `faccio colazione` (fare is a1-04). `Pagare` is used in the infinitive and as `pago`.\n");
  ok(sw.includes("pago") && sw.includes("faccio colazione") && !sw.includes("fare colazione") && !sw.includes("Pagare"), "the progression's \"used ... as `pago`\" is a known form: " + JSON.stringify(sw));
  // item 12: formula words of a transaction's useful phrases, known in it only; never a later unit's headword; at most 4
  { const tl = I.textLex(S, I.ledgerOf(S), "a1-01"), pr = (ph, line) => ({ lines: [["Barista", line]], phrases: ph.map((x) => ["Closing", x, "x"]) });
    ok(I.openWords(tl, "pratica", pr(["Basta così, grazie."], "Basta così?")).join() === "" && I.openWords(tl, "dialogue", { lines: [["Emma", "Basta così?"]] }).join() === "basta,così", "formula words are known in their transaction, not elsewhere");
    ok(I.openWords(tl, "pratica", pr(["Il cane è in centro."], "Il cane è in centro.")).join() === "centro" && I.openWords(tl, "pratica", pr(["Basta così, mille volte grazie, tesoro mio."], "Basta così.")).length > 0, "a later unit's headword is not a formula word; more than four are none"); }
  // item 10: a telephone number in words; item 3: near copies need the same answer and content words; item 4: tags
  ok(I.phoneLines({ lines: [["Emma", "Tre tre tre, cinque cinque cinque, zero uno."], ["Tom", "Tu sei qui?"], ["Emma", "Ho tre gatti e due cani."]] }).join() === "0", "a telephone number in words is found, other numbers are not");
  ok(!I.drillCopy("Paola abita a Napoli.", "Marco abita a Roma.", { a: "abita" }) && I.drillCopy("Marco abita a Roma.", "Marco abita a Roma, in centro.", { a: "abita" }) && !I.drillCopy("Marco abita a Roma.", "Marco è a Roma.", { a: "abita" }), "a drill on the section's frame with another content word is not a copy; the same answer and content words is");
  ok(I.hintNext("Come in (plural).") === null && I.hintNext("Are you (plural) ready?") === null && I.hintNext("Sit down, please. (formal)") === null && I.hintNext("You are (formal) here (informal).") && I.hintNext("Come in(plural).") && I.hintNext("Go (plural) and go (plural)."), "tags anywhere sensible, apart, once, never formal with informal");
  ok(!I.saidBefore(S, "a1-01", null, new Set(["tom è qui con il cane"])).has("tom è qui con il cane") && I.saidBefore(S, "a1-01", null).has("tom è qui con il cane") && !I.saidBefore(S, "a1-01", null).has("ciao io sono marco"), "already in the course: five words or more, a headword never");
}
// lib.js: a noun's plural beside a verb of the same stem, numerals cut short
{
  const unit = (id, vocab) => ({ id, vocab, grammar: [{ h: "Adjectives agree", body: "", table: [], examples: [] }], phrases: [], drills: [], dialogue: { lines: [], questions: [] }, roleplay: { starter: "" } });
  const lx = L.lexicon({ a1: { units: [unit("a1-01", [["domandare", "to ask", "", ""], ["la domanda", "question", "", ""]])] } }, "a1-01", { taught: { nominal: "a1-01", numerals: "a1-01", presentAre: "a1-01" } });
  ok(lx.isKnown("domande") && lx.isKnown("domando") && L.isNumeral("trentun") && L.isNumeral("ventun") && !L.isNumeral("trentaz"), "le domande beside domandare; trentun, ventun are numerals");
}
const C1 = {
  unit: "a1-01", subtitle: "Greetings",
  vocab: [["ciao", "hi / bye", "Ciao, Marco!", "Hi, Marco!"], ["buongiorno", "good morning", "Buongiorno, Emma!", "Good morning, Emma!"], ["arrivederci", "goodbye", "Arrivederci, Tom!", "Goodbye, Tom!"], ["qui", "here", "Io sono qui.", "I am here."],
    ["la casa", "house", "La casa è qui.", "The house is here."], ["il gatto", "cat", "Il gatto è qui.", "The cat is here."], ["il cane", "dog", "Il cane è in casa.", "The dog is in the house."], ["il giardino", "garden", "Il cane è in giardino.", "The dog is in the garden."]],
  grammar: [Object.assign({}, SEC1, { verb: ["essere"], pairs: null, beyond: false, table: [["io", "sono", "I am"], ["tu", "sei", "you are"], ["lui / lei", "é", "he / she is"]], body: "**Essere** means to be.", examples: [["Lei è Emma.", "She is Emma."], ["Tu sei Tom.", "You are Tom."], ["Io sono stanca.", "I am tired."]] }),
    Object.assign({}, SEC2, { body: "**Ciao** is informal; **buongiorno** is for the morning.", examples: [["Ciao, Tom!", "Hi, Tom!"], ["Buongiorno, Marco!", "Good morning, Marco!"]] })],
  phrases: [["Io sono Emma Walker.", "I am Emma Walker."], ["Tu sei qui, Tom?", "Are you here, Tom?"], ["Il gatto è in giardino.", "The cat is in the garden."], ["Ciao, il cane è qui.", "Hi, the dog is here."], ["Lui è Tom Harris.", "He is Tom Harris."], ["Io sono qui con Zorro, Zelda e Ziggy.", "I am here with Zorro, Zelda and Ziggy."]],
  dialogue: [
    { title: "Ciao, Tom!", setting: "Emma meets Tom.", cast: { Emma: "f", Tom: "m" }, lines: [["Emma", "Ciao! Io sono Emma.", "Hi! I am Emma."], ["Tom", "Ciao, Emma! Io sono Tom.", "Hi, Emma! I am Tom."], ["Emma", "Tre tre tre, cinque cinque cinque, zero uno.", "Three three three, five five five, zero one."], ["Tom", "Io sono in giardino.", "I am in the garden."],
      ["Emma", "Il cane è in giardino?", "Is the dog in the garden?"], ["Tom", "Il cane è qui. Il gatto è in casa.", "The dog is here. The cat is in the house."], ["Emma", "Arrivederci, Tom!", "Goodbye, Tom!"], ["Tom", "Arrivederci, Emma!", "Goodbye, Emma!"]] },
    { title: "Buongiorno!", setting: "Tom meets Emma in the morning.", cast: { Emma: "f", Tom: "m" }, lines: [["Tom", "Buongiorno! Io sono Tom.", "Good morning! I am Tom."], ["Emma", "Buongiorno, Tom! Io sono Emma.", "Good morning, Tom! I am Emma."], ["Tom", "Tu sei qui con il cane?", "Are you here with the dog?"],
      ["Emma", "Il cane è in casa con il gatto.", "The dog is in the house with the cat."], ["Tom", "E Marco è qui?", "And is Marco here?"], ["Emma", "Marco è in giardino.", "Marco is in the garden."], ["Tom", "Ciao, Emma! Arrivederci!", "Bye, Emma! Goodbye!"], ["Emma", "Arrivederci, Tom!", "Goodbye, Tom!"]] }],
  pratica: [{ title: "Al bar", setting: "Emma at the café.", cast: { Barista: "m", Emma: "f" }, learner: "Emma", lines: [["Barista", "Buongiorno!", "Good morning!"], ["Emma", "Buongiorno! Io sono Emma.", "Good morning! I am Emma."], ["Barista", "Ciao, Emma! Tu sei qui con Tom?", "Hi, Emma! Are you here with Tom?"],
    ["Emma", "Tom è in casa.", "Tom is at home."], ["Barista", "Il cane è qui?", "Is the dog here?"], ["Emma", "Il cane è in giardino. Arrivederci!", "The dog is in the garden. Goodbye!"]],
    phrases: [["Greeting", "Buongiorno!", "Good morning!"], ["Saying who you are", "Io sono Emma.", "I am Emma."], ["Saying where", "Tom è in casa.", "Tom is at home."], ["Leaving", "Arrivederci!", "Goodbye!"]] }],
  reading: [{ title: "Una casa a Bologna", text: "Io sono Emma Walker. La casa è qui, a Bologna. La casa è bella. Il cane è in giardino e il gatto è in casa. Tom è qui. Ciao!", en: "I am Emma Walker. The house is here, in Bologna. The house is beautiful. The dog is in the garden and the cat is in the house. Tom is here. Bye!" },
    { title: "Il libro proibito", text: "Io sono Tom Harris. Io sono a Bologna. Il cane è qui e il gatto è qui. Ciao!", en: "I am Tom Harris. I am in Bologna. The dog is here and the cat is here. Bye!" }],
  realia: [{ type: "card", title: "Tessera", rows: [["Nome", "Emma Walker"], ["Città", "Bologna, in centro"], ["Animali", "il cane e il gatto"]], en: "Card\nName: Emma Walker\nCity: Bologna, in the centre\nPets: the dog and the cat" }],
  writing: { prompt: "Write who you are and where you are.", words: [8, 40], model: "Ciao! Io sono Emma Walker. Io sono a Bologna. Il cane è in giardino e il gatto è in casa. Arrivederci!" },
  writing2: { kind: "request", prompt: "Write to Tom.", words: [5, 30], model: "Ciao Tom, tu sei in casa? Io sono qui. Emma" },
  speaking: { prompt: "Say who you are.", points: ["name", "where", "pets"], model: "Io sono Emma. Io sono a Bologna. Il gatto è in casa." },
  roleplay: { scenario: "Greet the barista.", role: "a barista", starter: "Buongiorno!" },
  culture: "In Italy people say buongiorno until the early afternoon." };
C1.phrases.push(["Il gatto è in città.", "The cat is in the city."], ["Ciao, io sono Marco.", "Hi, I am Marco."], ["Tom è qui con il cane.", "Tom is here with the dog."]);
C1.pratica[0].order = [[0, 3]]; C1.pratica[0].tf = [["Emma è al bar.", true, "Emma is at the café.", 1]]; C1.realia[0].tf = [["Emma è a Bologna.", true, "Emma is in Bologna.", "Bologna"]];
put(F("raw/core/a1-01.r1.json"), C1);
refused(run("core", "import", "a1-01"), /section 1: `table` is not as specified/, "a wrong table form");
C1.grammar[0].table = SEC1.table;
put(F("raw/core/a1-01.r1.json"), C1);
const ci = must(run("core", "import", "a1-01"), "core import a1-01");
const log1 = J(F("log/core-a1-01.r1.json"));
ok(log1.dropped.some((d) => /^gex:0/.test(d.piece) && /stanca/.test(d.why)) && log1.unknown.some((u) => u.words.includes("stanca")) && /stanca/.test(ci.out), "an example with an unknown word is dropped and reported with the word");
ok(log1.unknown.some((u) => u.piece === "reading:A1" && u.words.includes("bella")) && J(F("core/a1-01.r1.json")).pieces["reading:A1"], "a text with an unknown word is kept and listed with its words");
ok(log1.dropped.some((d) => d.piece === "reading:B1" && /originality/.test(d.why)), "a title on the originality list drops the text");
ok(log1.dropped.some((d) => d.piece === "dialogue:A1" && /line 2: a telephone number in words/.test(d.why)), "a telephone number in words in a dialogue line drops the candidate");
ok(log1.dropped.some((d) => /^phrase:/.test(d.piece) && /città \(headword of a1-02\)/.test(d.why)) && /città \(headword of a1-02\)/.test(ci.out), "a word of a later unit is reported as that unit's headword: " + JSON.stringify(log1.dropped));
ok(!log1.dropped.some((d) => /Ciao, io sono Marco/.test(d.why)) && log1.dropped.some((d) => /already in the course \(today's a1-01\): Tom è qui con il cane/.test(d.why)), "a short everyday formula may come back; a sentence of five words or more already in the course is dropped");
ok(J(F("core/a1-01.r1.json")).pieces["pratica:A1"] && !J(F("core/a1-01.r1.json")).pieces["pratica:A1"].order && log1.stripped.some((x) => x.piece === "pratica:A1" && x.keys.join() === "tf,order") && log1.stripped.some((x) => x.piece === "realia:0" && x.keys.join() === "tf") && /taken off/.test(ci.out),
  "tf and order at the core stage are taken off and logged, the texts kept: " + JSON.stringify(log1.stripped));
ok(log1.dropped.some((d) => /^phrase:/.test(d.piece) && /names of the originality list/.test(d.why)), "three names of the originality list together drop a phrase");
must(run("core", "read-prepare", "a1-01"), "core read-prepare a1-01");
const r1p = fs.readFileSync(F("packets/read/r1/core-a1-01.r1.md"), "utf8"), r2p = fs.readFileSync(F("packets/read/r2/core-a1-01.r1.md"), "utf8");
ok(/natural/.test(r1p) && !/Il libro proibito/.test(r1p) && /Io sei Emma\./.test(r1p) && /r2-001/.test(r2p) && !/r1-001/.test(r2p), "two reader packets, each with its own ids and the planted items");
// each part beside its own English; parts with no English by design marked, and the writer told the same rule
ok(/Title: Tessera\n   English: Card\n/.test(r1p) && /Nome: Emma Walker\n   English: Name: Emma Walker/.test(r1p) && /Title: Buongiorno!\n   \(no English by design: the setting/.test(r1p) && /Title: Una casa a Bologna\n   \(no English by design\)/.test(r1p) && /never fault any English for leaving such a line out/.test(r1p),
  "the reader packet shows each line with its own English and marks what has none by design");
ok(/## Texts: what has English/.test(cp) && /Never put the title into `en`/.test(cp) && /printed labels \(its title, later its field labels\) have no English by design/.test(cp) && /each route carries its own English/.test(cp), "the writer packet states the rule of each shape");
{
  const I = N._internals;
  ok(/one line per line shown \(3/.test(I.enShapeProblem("realia", { type: "notice", title: "Avviso", lines: ["AVVISO", "Chiuso."], en: "Notice: closed." })) && I.enShapeProblem("realia", { type: "notice", title: "Avviso", lines: ["AVVISO", "Chiuso."], en: "Notice\nNOTICE\nClosed." }) === null &&
    /as many paragraphs/.test(I.enShapeProblem("reading", { text: "Uno.\n\nDue.", en: "One. Two." })) && I.enShapeProblem("realia", { type: "form", title: "Modulo", source: "x", en: "y" }) === null, "the gate checks each shape's English: a line per line shown, a paragraph per paragraph");
  const mp = I.readItemsOf("realia:0", { type: "map", title: "Il centro", streets: [["via Roma", [0, 4], [12, 4]]], places: [["il bar", 1, 3], ["la banca", 5, 3]], routes: [["Gira a destra.", "Turn right.", "il bar", [[0, 4], [1, 4]]]], en: "A map of the centre." })[0];
  ok(mp.lines.some((l) => l.who === "Route to il bar" && l.en === "Turn right.") && mp.lines.filter((l) => l.noEn).length === 3 && /not a translation/.test(mp.enLabel), "a map: each route with its English, the names marked, the description labelled as such");
  ok(I.verdictOf([{ kind: "en", whole: true, note: "English leaves out the title" }], false) === "reread" && I.verdictOf([{ kind: "en", whole: true, note: "English leaves out the title" }], true) === "en" &&
    I.verdictOf([{ kind: "en", whole: false, note: "wrong tense" }], false) === "en" && I.verdictOf([{ kind: "en", whole: true, note: "x" }, { kind: "it", note: "x" }], false) === "it", "an English fault holds a piece, an Italian one drops it, a fault about a part with no English by design is read again once");
}
const faultA = (it) => it.key === "dialogue:A1" || it.key === "phrase:1.02";
readers("core-a1-01.r1", { fault: faultA, passPlants: "r2" });
refused(run("core", "read-import", "a1-01"), /r2: .*passed \d planted known-bad item/, "a reader who passes a planted item");
readers("core-a1-01.r1", { fault: (it, rd) => rd === "r1" && faultA(it) });
const ri = must(run("core", "read-import", "a1-01"), "core read-import a1-01");
let st = J(F("core/a1-01.state.json"));
ok(st.accepted.dialogue && st.accepted.dialogue.title === "Buongiorno!" && /dialogue candidate B accepted/.test(ri.out), "candidate A faulted by one reader: candidate B is used");
ok(st.accepted.phrases.length === 5 && !st.accepted.phrases.some((p) => p[0] === "Tu sei qui, Tom?") && st.accepted.phrases.some((p) => p[0] === "Ciao, io sono Marco.") && !Object.keys(st.english).length, "a phrase one reader faults in its Italian is dropped, not held (a short formula already in the course is not dropped): " + JSON.stringify(st.accepted.phrases.map((p) => p[0])));
// rule 1: a chosen text with words the unit does not know is still needed, with the words quoted, until allowed
ok(st.second.some((n) => n.what === "reading" && n.unknown && n.unknown.join() === "bella") && st.second.some((n) => n.what === "realia" && n.i === 0 && n.unknown) && /still needed[^\n]*reading \(uses words the unit does not know: bella\)/.test(ri.out), "a1-01's chosen texts with unknown words are still needed: " + JSON.stringify(st.second));
ok(/a1-01: reading \(uses words the unit does not know: bella\)/.test(run("status").out), "status shows a text still needed for its unknown words");
refused(run("core", "merge", "a1-01"), /not complete: reading \(uses words the unit does not know: bella\)/, "a chosen text with unknown words, not allowed yet");
// (4) a replacement held for its English only: the accepted reading uses "bella"; round 2's candidate A uses only known
// words and one reader faults its English, B is faulted in its Italian. A2 stands for the reading: asked as English only
{ const fl = path.join(tmp, "flow-held"); fs.cpSync(flow, fl, { recursive: true }); const G = (...a) => path.join(fl, ...a);
  must(runIn(fl, "core", "prepare", "a1-01", "--round", "2"), "side: core prepare a1-01, round 2");
  put(G("raw/core/a1-01.r2.json"), { unit: "a1-01", reading: [
    { title: "Tom e il gatto", text: "Buongiorno! Io sono Tom Harris. Il gatto è qui, in casa. Il cane è in giardino con Emma. Arrivederci!", en: "Good morning! I am Tom Harris. The cat is here, in the house. The dog is in the garden with Emma. Goodbye!" },
    { title: "Marco e il cane", text: "Ciao! Io sono Marco. Il cane è qui e il gatto è in giardino. Tom è in casa con Emma. Ciao!", en: "Hi! I am Marco. The dog is here and the cat is in the garden. Tom is at home with Emma. Bye!" }] });
  must(runIn(fl, "core", "import", "a1-01", "--round", "2"), "side: core import a1-01, round 2");
  must(runIn(fl, "core", "read-prepare", "a1-01", "--round", "2"), "side: core read-prepare a1-01, round 2");
  readers("core-a1-01.r2", { flow: fl, fault: (it, rd) => rd === "r1" && it.key === "reading:B2", faultEn: (it, rd) => rd === "r1" && it.key === "reading:A2" });
  must(runIn(fl, "core", "read-import", "a1-01", "--round", "2"), "side: core read-import a1-01, round 2");
  const sh = J(G("core/a1-01.state.json")), w = sh.second.map((n) => n.what + (n.key ? " " + n.key : ""));
  ok(sh.english["reading:A2"] && w.includes("English only reading:A2") && !w.includes("reading"), "a held replacement for a text with unknown words is asked as English only, not as two new candidates: " + JSON.stringify(w));
  must(runIn(fl, "core", "prepare", "a1-01", "--round", "3"), "side: core prepare a1-01, round 3");
  const p3 = fs.readFileSync(G("packets/core/a1-01.r3.md"), "utf8");
  ok(/id `reading:A2`/.test(p3) && !/`reading`: two new candidates/.test(p3), "round 3 asks for the English of reading:A2 only"); }
// (6) an accepted everyday text of another type than the specification now asks for is needed again
{ const tf = path.join(SPECS, "targets.json"), keep = fs.readFileSync(tf, "utf8"), tg = JSON.parse(keep); tg.unitList.find((u) => u.id === "a1-01").pratica.realia[0].type = "form"; put(tf, tg);
  refused(run("core", "merge", "a1-01"), /realia:0 \(form; index 1 in the packet\) \(the specification now asks for a `form`; the version kept is a `card`\)/, "a kept card where the specification now asks for a form");
  fs.writeFileSync(tf, keep); }
must(run("core", "prepare", "a1-01", "--round", "2"), "core prepare a1-01, round 2 (texts with unknown words)");
{ const p2 = (fs.existsSync(F("packets/core/a1-01.r2.md")) ? fs.readFileSync(F("packets/core/a1-01.r2.md"), "utf8") : "").split("## What to write in this round").concat([""])[1].split("\n### ")[0];
  ok(/`reading`: two new candidates[^\n]*\n  The version kept so far uses words this unit does not know[^\n]*Do not use: bella\./.test(p2) && /`realia`: the everyday text number 1 of the list above, type `card` \(`"index": 1`, counted from 1; realia:0 in the logs\)[^\n]*\n  [^\n]*Do not use: tessera/.test(p2), "round 2 asks for the texts again, quoting the words not to use: " + p2); }
put(F("allow/a1-01.json"), { words: ["bella", "tessera", "nome", "città", "animali", "centro"], why: "names on a card; bella is taught by the next unit" });
must(run("core", "read-import", "a1-01"), "core read-import a1-01 after the allow list");
ok(J(F("core/a1-01.state.json")).second.length === 0 && /nothing more needed/.test(run("core", "prepare", "a1-01", "--round", "2").out), "an allow-list change is picked up by read-import and prepare");
fs.rmSync(F("packets/core/a1-01.r2.md"), { force: true });

/* ---------------------------------------------------------------- core a1-02 (merged before a1-01: any order) */
must(run("core", "prepare", "a1-02"), "core prepare a1-02");
// a headword the specification left out, added through the ledger's own rules after the round's packet was written
refused(run("ledger", "add", "a1-02", "town", "parco", "park", "noun"), /a noun carries its definite article/, "ledger add: a noun without its article");
refused(run("ledger", "add", "a1-02", "town", "la casa", "home", "noun"), /already in the level \(a1-01 home: la casa\)/, "ledger add: a headword the level has");
refused(run("ledger", "add", "a1-02", "nowhere", "il parco", "park", "noun"), /no field "nowhere"/, "ledger add: a field the unit does not have");
must(run("ledger", "add", "a1-02", "town", "il parco", "park", "noun", "--why", "the texts need it"), "ledger add il parco");
must(run("ledger", "add", "a1-02", "town", "il parco", "park", "noun"), "ledger add again (nothing twice)");
Lg = J(F("ledger.json"));
ok(Lg.complete && Lg.units["a1-02"].fields[0].words.filter((w) => w.it === "il parco").length === 1 && Lg.units["a1-02"].fields[0].words.find((w) => w.it === "il parco").src === "added" && J(F("ledger/added.json")).words.length === 1, "ledger add: the word is in its field once, recorded with its reason");
// the specification follows (README of tools/content: ledger add): one more headword in the unit's field
{ const tg = J(path.join(SPECS, "targets.json")), u2 = tg.unitList.find((u) => u.id === "a1-02"), f2 = u2.fields.find((f) => f.name === "town"); u2.headwords++; f2.headwords++; f2.required = (f2.required || []).concat("il parco"); put(path.join(SPECS, "targets.json"), tg); }
const cp2 = fs.readFileSync(F("packets/core/a1-02.r1.md"), "utf8");
ok(/a1-01: ciao, buongiorno, arrivederci, qui, la casa, il gatto, il cane, il giardino/.test(cp2), "the packet lists the words known from earlier units");
const C2 = {
  unit: "a1-02", subtitle: "Where you live",
  vocab: [["la città", "city", "La città è grande.", "The city is big."], ["abitare", "to live", "Io abito a Bologna.", "I live in Bologna."], ["il centro", "centre", "Il bar è in centro.", "The café is in the centre."], ["grande", "big", "Il giardino è grande.", "The garden is big."]],
  grammar: [Object.assign({}, SEC3, { body: "**Abitare** means to live.", examples: [["Tu abiti in centro.", "You live in the centre."], ["Tom abita a Roma.", "Tom lives in Rome."]] })],
  phrases: [["Io abito in centro.", "I live in the centre."], ["Emma abita a Bologna.", "Emma lives in Bologna."], ["Tu abiti in città?", "Do you live in the city?"], ["La casa di Tom è grande.", "Tom's house is big."]],
  dialogue: [{ title: "In città", setting: "Emma asks Tom where he lives.", cast: { Emma: "f", Tom: "m" }, lines: [["Emma", "Ciao, Tom! Tu abiti a Bologna?", "Hi, Tom! Do you live in Bologna?"], ["Tom", "Io abito a Bologna, in centro.", "I live in Bologna, in the centre."], ["Emma", "La casa è grande?", "Is the house big?"], ["Tom", "La casa non è grande.", "The house isn't big."],
    ["Emma", "E il giardino?", "And the garden?"], ["Tom", "Il giardino è grande, e il cane è qui.", "The garden is big, and the dog is here."], ["Emma", "Io abito in centro con Marco.", "I live in the centre with Marco."], ["Tom", "Ciao, Emma! Arrivederci!", "Bye, Emma! Goodbye!"]] }],
  pratica: [{ title: "In centro", setting: "Tom at an office.", cast: { Impiegato: "m", Tom: "m" }, learner: "Tom", lines: [["Impiegato", "Buongiorno! Lei abita a Bologna?", "Good morning! Do you live in Bologna?"], ["Tom", "Buongiorno! Io abito in centro.", "Good morning! I live in the centre."], ["Impiegato", "E Lei è Tom Harris?", "And are you Tom Harris?"],
    ["Tom", "Io sono Tom Harris.", "I am Tom Harris."], ["Impiegato", "Tom, la casa è in centro?", "Tom, is the house in the centre?"], ["Tom", "La casa è in centro. Arrivederci!", "The house is in the centre. Goodbye!"]],
    phrases: [["Greeting", "Buongiorno!", "Good morning!"], ["Saying where you live", "Io abito in centro.", "I live in the centre."], ["Saying who you are", "Io sono Tom Harris.", "I am Tom Harris."], ["Leaving", "Arrivederci!", "Goodbye!"]] }],
  reading: [{ title: "La città di Tom", text: "Tom abita a Bologna. La casa di Tom è in centro.\n\nLa casa non è grande, ma il giardino è grande. Il cane e il gatto sono in giardino. Tom è qui con Emma.", en: "Tom lives in Bologna. Tom's house is in the centre.\n\nThe house isn't big, but the garden is big. The dog and the cat are in the garden. Tom is here." }],
  realia: [{ type: "form", title: "Modulo", source: "Io sono Tom Harris e abito a Bologna, in centro.", en: "I am Tom Harris and I live in Bologna, in the centre." }],
  listen: [{ kind: "voicemail", voice: "m", title: "Messaggio", text: "Ciao Emma, io sono Tom. Io abito in centro, a Bologna. La casa non è grande, ma il giardino è grande. Il cane e il gatto sono qui. Tu sei in casa? Ciao!", en: "Hi Emma, it's Tom. I live in the centre, in Bologna. The house isn't big, but the garden is big. The dog and the cat are here. Are you at home? Bye!" }],
  speaking: { prompt: "Say where you live.", points: ["city", "house", "garden"], model: "Io abito a Bologna. La casa è in centro. Il giardino è grande." },
  roleplay: { scenario: "Say where you live.", role: "a clerk", starter: "Buongiorno! Lei abita in centro?" },
  culture: "Many Italians live in flats in the centre of town." };
C2.writing2 = { kind: "request", prompt: "Write to Emma.", words: [5, 30], model: "Ciao Emma, io abito in centro. Tom" };
put(F("raw/core/a1-02.r1.json"), C2);
const ci2 = must(run("core", "import", "a1-02"), "core import a1-02");
ok(/not in this round's packet, asked in the next round: il parco/.test(ci2.out) && J(F("log/core-a1-02.r1.json")).dropped.some((d) => d.piece === "writing2" && /kind must be "form"/.test(d.why)), "a headword added after the packet is asked next round, not refused; a second writing task of the wrong kind is dropped");
put(F("allow/a1-02.json"), { words: ["modulo", "messaggio", "dove"], why: "titles; dove for the questions" });
// a second round asks only for what is missing after the import (round 1 not read yet) and quotes what is through
must(run("core", "prepare", "a1-02", "--round", "2"), "core prepare a1-02, round 2 before reading");
let w2p = fs.readFileSync(F("packets/core/a1-02.r2.md"), "utf8"), ask2 = w2p.split("## What to write in this round")[1].split("###")[0];
ok(/the entry for `il parco`/.test(ask2) && (ask2.match(/^- /gm) || []).length === 1, "round 2 asks only for the headword added: " + ask2);
ok(/A short packet/.test(w2p) && !/## The unit's specification/.test(w2p) && !/## Rules, cast sheet/.test(w2p) && /## Words known before this unit/.test(w2p) && /## The unit's headwords/.test(w2p), "a round asking one or two pieces gets a short packet");
ok(/Already through \(never repeat[\s\S]*La città è grande\./.test(w2p) && /Dropped before[\s\S]*writing2: kind must be "form"/.test(w2p) && /"title": "In città"/.test(w2p), "the round-2 packet quotes what is through and what was dropped");
must(run("core", "read-prepare", "a1-02"), "core read-prepare a1-02");
ok(/\*\*Abitare\*\* means to live\.\n\nThe section's table:\n\n\| io \| abito \| I live \|[\s\S]*The section's examples:\n- Tu abiti in centro\./.test(fs.readFileSync(F("packets/read/r1/core-a1-02.r1.md"), "utf8")), "(11) a grammar body is read beside its section's table and examples");
ok(/La casa non è grande, ma il giardino è grande\. Il cane e il gatto sono in giardino\. Tom è qui con Emma\.\n   English: The house isn't big, but the garden is big\. The dog and the cat are in the garden\. Tom is here\./.test(fs.readFileSync(F("packets/read/r1/core-a1-02.r1.md"), "utf8")), "a reading's paragraphs each beside their English");
// r1 faults the Italian of the transaction and the English of the reading (one sentence left out); r2 the grammar body and the English of an example
readers("core-a1-02.r1", { fault: (it, rd) => (rd === "r1" && it.key === "pratica:A1") || (rd === "r2" && it.key === "gbody:0"), faultEn: (it, rd) => (rd === "r1" && it.key === "reading:A1" ? "the English leaves out 'con Emma'" : rd === "r2" && it.key === "vocab:il centro") });
must(run("core", "read-import", "a1-02"), "core read-import a1-02");
st = J(F("core/a1-02.state.json"));
ok(st.english["reading:A1"] && st.english["reading:A1"].status === "en" && st.english["vocab:il centro"] && !st.accepted.reading && !st.english["pratica:A1"] && !st.accepted.pratica,
  "a text and a list item whose Italian both readers accept and whose English one faults are held, not dropped; an Italian fault drops: " + JSON.stringify(Object.keys(st.english)));
{ const fl = path.join(tmp, "flow-held2"); fs.cpSync(flow, fl, { recursive: true }); const cf = path.join(fl, "core/a1-02.r1.json"), C = J(cf);
  C.pieces["reading:A1"].text = C.pieces["reading:A1"].text.replace("ma il giardino è grande", "ma il giardino è bellissimo"); put(cf, C);
  must(runIn(fl, "core", "read-import", "a1-02"), "side: core read-import a1-02 with the held reading using an unknown word");
  ok(/a1-02: English only reading:A1 \(uses words the unit does not know: bellissimo\): held for its English/.test(runIn(fl, "status").out), "status shows a held text's unknown words at once"); }
const sec = st.second.map((n) => n.what + (n.key ? " " + n.key : ""));
ok(sec.includes("English only reading:A1") && sec.includes("English only vocab:il centro") && !sec.includes("reading") && !st.second.some((n) => n.what === "vocab" && n.hw === "il centro") && sec.includes("pratica") && sec.includes("grammar body"), "the next round's list: English only for the held pieces, nothing new for them: " + JSON.stringify(sec));
refused(run("core", "merge", "a1-02"), /not complete: vocab il parco/, "a unit missing a headword is not merged");
must(run("core", "prepare", "a1-02", "--round", "2"), "core prepare a1-02, round 2 after reading");
w2p = fs.readFileSync(F("packets/core/a1-02.r2.md"), "utf8");
ok(/`pratica`: two new candidates \(A and B\)[^\n]*\n  Earlier versions were faulted[^\n]*\n  - pratica:A1: r1: line \d+ wrong[^\n]*\(faulted\)/.test(w2p), "a text asked again: two candidates, with the readers' notes on the earlier one");
ok(/section 1 \(Abitare\): a new `body`[\s\S]*> \*\*Abitare\*\* means to live\.[\s\S]*Notes:\n  - r2: explanation wrong \(faulted\)/.test(w2p), "a grammar body asked again quotes the faulted body and its note");
ok(/### English only[\s\S]*id `reading:A1`; the readers said:\n  - r1: line 3 translation not \(the English leaves out 'con Emma'\)/.test(w2p) && /id `vocab:il centro`/.test(w2p) && !/`reading`: two new candidates/.test(w2p), "the English-only pieces are quoted with the readers' notes, no new reading asked");
const R2 = { unit: "a1-02", vocab: [["il parco", "park", "Il cane è al parco.", "The dog is at the park."]], writing2: { kind: "form", prompt: "Fill in the form for Tom." },
  grammar: [{ section: 1, body: "**Abitare** (to live) is a regular verb in -are: **abito**, **abiti**, **abita**." }],
  pratica: [Object.assign(JSON.parse(JSON.stringify(C2.pratica[0])), { setting: "Tom at the town hall.", lines: C2.pratica[0].lines.map((l, j) => (j === 5 ? [l[0], "La casa è in centro, vicino al parco. Arrivederci!", "The house is in the centre, near the park. Goodbye!"] : l)) }), C2.pratica[0]] };
const fixR = (en) => Object.assign(clone(C2.reading[0]), { en });
const clone = (x) => JSON.parse(JSON.stringify(x));
put(F("raw/core/a1-02.r2.json"), Object.assign({}, R2, { english: [{ id: "reading:A1", piece: Object.assign(fixR(C2.reading[0].en), { text: C2.reading[0].text.replace("Tom è qui con Emma.", "Tom è qui con Marco.") }) }, { id: "vocab:il centro", piece: ["il centro", "centre", "Il bar è in centro.", "The café is in the town centre."] }] }));
must(run("core", "import", "a1-02", "--round", "2"), "core import a1-02, round 2 (an English fix that changes the Italian)");
ok(J(F("log/core-a1-02.r2.json")).dropped.some((d) => d.piece === "english:reading:A1" && /Italian \(or the shape\) changed/.test(d.why)) && J(F("core/a1-02.r2.json")).fixes["vocab:il centro"] === "vocab:il centro", "the gate refuses an English-only fix that changes the Italian, takes one that does not");
put(F("raw/core/a1-02.r2.json"), Object.assign({}, R2, { english: [{ id: "reading:A1", piece: fixR("Tom lives in Bologna. Tom's house is in the centre. The house isn't big, but the garden is big.") }, { id: "vocab:il centro", piece: ["il centro", "centre", "Il bar è in centro.", "The café is in the town centre."] }] }));
must(run("core", "import", "a1-02", "--round", "2"), "core import a1-02, round 2 (an English fix of the wrong shape)");
ok(J(F("log/core-a1-02.r2.json")).dropped.some((d) => d.piece === "english:reading:A1" && /as many paragraphs/.test(d.why)), "an English fix of the wrong shape is refused");
const fixEn = (n) => "Tom lives in Bologna. Tom's house is in the centre.\n\nThe house isn't big, but the garden is big. The dog and the cat are in the garden. Tom is here with Emma" + ".".repeat(n);
put(F("raw/core/a1-02.r2.json"), Object.assign({}, R2, { english: [{ id: "reading:A1", piece: fixR(fixEn(1)) }, { id: "vocab:il centro", piece: ["il centro", "centre", "Il bar è in centro.", "The café is in the town centre."] }] }));
must(run("core", "import", "a1-02", "--round", "2"), "core import a1-02, round 2");
ok(J(F("core/a1-02.r2.json")).fixes["reading:A1e2"] === "reading:A1", "the fix is through the gate under a key of its round");
// the readers fault the fixed English again in rounds 2 and 3: no stop at three rounds
must(run("core", "read-prepare", "a1-02", "--round", "2"), "core read-prepare a1-02, round 2");
readers("core-a1-02.r2", { faultEn: (it, rd) => rd === "r2" && it.key === "reading:A1e2" });
must(run("core", "read-import", "a1-02", "--round", "2"), "core read-import a1-02, round 2");
for (const R of [3, 4]) {
  must(run("core", "prepare", "a1-02", "--round", String(R)), "core prepare a1-02, round " + R);
  const pk = fs.readFileSync(F("packets/core/a1-02.r" + R + ".md"), "utf8"), prev = "reading:A1e" + (R - 1);
  ok(new RegExp("id `" + prev + "`").test(pk) && /- nothing new/.test(pk), "round " + R + " asks only for the English of " + prev);
  put(F("raw/core/a1-02.r" + R + ".json"), { unit: "a1-02", english: [{ id: prev, piece: fixR(fixEn(R)) }] });
  must(run("core", "import", "a1-02", "--round", String(R)), "core import a1-02, round " + R);
  must(run("core", "read-prepare", "a1-02", "--round", String(R)), "core read-prepare a1-02, round " + R);
  readers("core-a1-02.r" + R, { faultEn: (it, rd) => R === 3 && rd === "r1" && it.key === "reading:A1e3" });
  must(run("core", "read-import", "a1-02", "--round", String(R)), "core read-import a1-02, round " + R);
}
st = J(F("core/a1-02.state.json"));
ok(st.accepted.reading && st.accepted.reading.en === fixEn(4) && !Object.keys(st.english).length && st.accepted.vocab["il centro"][3] === "The café is in the town centre." && st.second.length === 0, "the English fixed in round 4 is accepted, the unit complete: " + JSON.stringify(st.second));
const stBefore = fs.readFileSync(F("core/a1-02.state.json"), "utf8");
must(run("core", "read-import", "a1-02", "--round", "2"), "core read-import a1-02, round 2 again");
ok(fs.readFileSync(F("core/a1-02.state.json"), "utf8") === stBefore, "importing a round again rebuilds the same state");
const st4 = must(run("status"), "status after four rounds");
ok(/a1-02  rounds used 4 \(read: 1,2,3,4\)/.test(st4.out), "status shows the rounds used: " + st4.out);
{ const m = /a1-02  rounds used 4 \(read: 1,2,3,4\), (\d+) \/ (\d+) \/ (\d+)/.exec(st4.out); ok(m && +m[1] >= +m[2] && +m[2] >= +m[3], "status: written >= through the gate >= kept: " + (m && m[0])); }
// merges hold a lock: a fresh one held by another makes a merge wait, then stop; a stale one is taken over
const runEnv = (env, ...args) => { const r = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), ...args, ...BASE], { encoding: "utf8", env: Object.assign({}, process.env, env) }); return { code: r.status, out: (r.stdout || "") + (r.stderr || "") }; };
put(F(".merge.lock"), { pid: 1, at: "now" });
refused(runEnv({ NEXT_LOCK_WAIT_MS: "300" }, "core", "merge", "a1-01"), /another merge holds .*\.merge\.lock/, "a merge while another holds the lock");
ok(fs.existsSync(F(".merge.lock")) && !fs.existsSync(path.join(root, "content/next/a1.js")), "the waiting merge leaves the other's lock and writes nothing");
fs.utimesSync(F(".merge.lock"), new Date(Date.now() - 180000), new Date(Date.now() - 180000));
// two merges at once, the later unit first in the command line: both land, in order
const par = (...cmds) => JSON.parse(spawnSync(process.execPath, ["-e", "const {spawn}=require('child_process');Promise.all(" + JSON.stringify(cmds.map((c) => [path.join(REPO, "tools/content/run.js"), ...c, ...BASE])) +
  ".map((a)=>new Promise((r)=>{const p=spawn(process.execPath,a);let o='';p.stdout.on('data',(d)=>o+=d);p.stderr.on('data',(d)=>o+=d);p.on('close',(c)=>r({code:c,out:o}));}))).then((x)=>console.log(JSON.stringify(x)));"], { encoding: "utf8" }).stdout);
const both = par(["core", "merge", "a1-02"], ["core", "merge", "a1-01"]);
ok(both.every((r) => r.code === 0) && both.some((r) => /stale merge lock/.test(r.out)), "two merges at once both pass, one taking over the stale lock: " + JSON.stringify(both).slice(0, 800));
ok(!fs.existsSync(F(".merge.lock")), "the lock is removed after the merges");
let staged = L.loadFile(path.join(root, "content/next/a1.js"));
ok(staged.level === "A1" && staged.next === true && staged.units.map((u) => u.id).join() === "a1-01,a1-02" && staged.units[0].dialogue.title === "Buongiorno!" && staged.units[0].vocab.length === 8, "the staged file is a level module with both units, sorted by id");
ok(JSON.stringify(staged.units[0].fields) === JSON.stringify([{ en: "greetings", from: 0, to: 3 }, { en: "home", from: 4, to: 7 }]) && staged.units[0].writing2.kind === "request", "the unit's fields and writing tasks");
ok(!fs.readFileSync(path.join(REPO, "index.html"), "utf8").includes("content/next/"), "index.html never loads the staging file");
refused(run("core", "merge", "a1-01"), /already in/, "merging a unit twice");
let cov = coverage();
ok(cov.status === 1 && /a1-01: section 1: 0 drills/.test(cov.stdout), "coverage fails while practice is missing");
ok(staged.units[1].qlang === "it" && JSON.stringify(staged.units[1].writing2) === JSON.stringify({ kind: "form", realia: 0, prompt: "Fill in the form for Tom." }) && staged.units[1].vocab.some((v) => v[0] === "il parco") && staged.units[1].listen.length === 1 && staged.units[1].reading.en === fixEn(4) && staged.units[1].pratica.setting === "Tom at an office.", "a1-02 staged with qlang, the form task, its monologue, the fixed English and the new transaction");

/* ---------------------------------------------------------------- practice and solve a1-01 */
must(run("practice", "prepare", "a1-01"), "practice prepare a1-01");
const pp = fs.readFileSync(F("packets/practice/a1-01.r1.md"), "utf8");
ok(/Kept drills/.test(pp) && /Io ___ Marco/.test(pp) && /### pratica: Al bar/.test(pp) && /0\. Barista: Buongiorno!/.test(pp), "the practice packet holds the merged unit, its texts with line numbers and the kept drills");
ok(!/molto stanca/.test(pp) && /1 more of today's drills/.test(pp), "a kept drill the gate would drop is not offered");
ok(/"Which platform does the train leave from\?"/.test(pp) && !/Da quale binario parte il treno/.test(pp) && /heading row \(its column names\) is not a row/.test(pp) && /never `3:00`/.test(pp), "an English-question unit's example questions are English; the heading-row and clock rules are stated");
const why3 = (o, a) => Object.fromEntries(o.filter((x) => x !== a).map((x) => [x, "another person"]));
const P1 = { unit: "a1-01",
  drills: [{ g: 0, q: "Lui ___ in giardino con il cane.", a: "è", options: ["sono", "sei", "è"], en: "He is in the garden with the dog.", base: "essere", why: why3(["sono", "sei", "è"], "è") },
    { g: 0, q: "Io ___ a Bologna con Tom.", a: "sono", options: ["sono", "sei", "è"], en: "I am in Bologna with Tom.", base: "essere", why: why3(["sono", "sei", "è"], "sono") },
    { g: 0, q: "Tu ___ a Roma?", a: "sei", options: ["sono", "sei", "è"], en: "Are you in Rome? (informal)", why: why3(["sono", "sei", "è"], "sei") },
    { g: 1, q: "___, Luigi! Tu sei qui?", a: "Ciao", options: ["Ciao", "Buongiorno", "Arrivederci"], en: "Hi, Luigi! Are you here?", why: why3(["Ciao", "Buongiorno", "Arrivederci"], "Ciao") },
    { g: 1, q: "___, Emma! Io sono in casa con il gatto.", a: "Buongiorno", options: ["Buongiorno", "Arrivederci", "Qui"], en: "Good morning, Emma! I am at home with the cat.", why: why3(["Buongiorno", "Arrivederci", "Qui"], "Buongiorno") },
    { g: 1, q: "Ciao, ___ sono Paola.", a: "io", options: ["io", "tu", "lui"], en: "Hi, I am Paola." }],
  tf: { pratica: [["Tom è in casa.", true, "Tom is at home.", 3], ["Il cane è in casa.", false, "The dog is in the house.", 5], ["Emma è con Tom.", false, "Emma is with Tom.", 3], ["Il cane è in giardino.", true, "The dog is in the garden.", 5], ["Emma è a Roma.", false, "Emma is in Rome.", 9]],
    "realia 0": [["Emma è a Bologna.", true, "Emma is in Bologna.", "Città Bologna, in centro"], ["Emma è a Roma.", false, "Emma is in Rome.", "Città: Bologna, in centro"], ["Il gatto è di Emma.", true, "The cat is Emma's.", "Animali il cane e il gatto"], ["Il cane è di Paola.", false, "The dog is Paola's.", "Animali il cane e il gatto"], ["La tessera è di Emma.", true, "The card is Emma's.", "Tessera"]] },
  questions: { dialogue: [{ q: "Where is the dog?", options: ["In the house", "In the garden", "At the café"], a: 0, evidence: "Il cane è in casa con il gatto.", why: { "In the garden": "Marco is there", "At the café": "not said" } },
    { q: "Who is in the garden?", options: ["Marco", "Tom", "The cat"], a: 0, evidence: "Marco è in giardino.", why: { Tom: "he asks", "The cat": "in the house" } }],
    reading: [{ q: "Where is the cat?", options: ["In the house", "In the garden", "In Rome"], a: 0, evidence: "Il cane è in giardino e il gatto è in casa.", why: { "In the garden": "the dog", "In Rome": "not said" } },
      { q: "Where is the house?", options: ["In Bologna", "In Rome", "In the garden"], a: 0, evidence: "La casa è qui, a Bologna.", why: { "In Rome": "not said", "In the garden": "not said" } }] },
  order: { dialogue: [[0, 3]], pratica: [[0, 3]] },
  tasks: [{ t: "match", kind: "qa", pairs: [["Tu sei Tom?", "Io sono Marco."], ["Il gatto è in casa?", "Il gatto è in giardino."], ["Lei è Emma?", "Lei è Paola."], ["Il cane è qui?", "Il cane è in casa."]] },
    { t: "transform", how: "negative", from: "Il cane è in casa.", a: "Il cane non è in casa.", also: [], en: "The dog isn't in the house." }] };
put(F("raw/practice/a1-01.r1.json"), P1);
must(run("practice", "import", "a1-01"), "practice import a1-01");
const pl = J(F("log/practice-a1-01.r1.json"));
ok(J(F("practice/a1-01.r1.json")).some((x) => x.kind === "task" && x.item.t === "transform" && x.item.also === undefined) && pl.some((d) => d.kind === "note" && /empty also/.test(d.why.join())), "(8) an empty also is left out, the transformation kept");
ok(pl.some((d) => d.kind === "drill" && /why must give one reason/.test(d.why.join())) && pl.some((d) => d.kind === "tf" && /proof/.test(d.why.join())), "the practice gate drops a drill without reasons and a statement without its proof: " + JSON.stringify(pl).slice(0, 400));
ok(J(F("practice/a1-01.r1.json")).some((x) => x.kind === "tf" && x.item[3] === "Tessera"), "a true-or-false proof on an everyday text may be one of its lines quoted whole");
ok(J(F("practice/a1-01.r1.json")).some((x) => x.kind === "tf" && x.item[0] === "Emma è a Roma." && x.item[3] === "Città Bologna, in centro"), "a row quoted as \"label: value\" is that row (stored as the text writes it)");
ok(/on a card or ticket or `Caffè \| 1,10` on a table/.test(pp) && /### realia 0: Tessera\n\n```text\nTessera\nNome: Emma Walker\nCittà: Bologna, in centro/.test(pp), "the practice packet shows a card's rows as \"label: value\", as its rule says");
must(run("solve", "prepare", "a1-01"), "solve prepare a1-01");
const sp = fs.readFileSync(F("packets/solve/s1/a1-01.r1.open.md"), "utf8"), sm = fs.readFileSync(F("packets/solve/s1/a1-01.r1.md"), "utf8");
ok(/___ \(essere\)/.test(sp) && !/options/.test(sp.split("## Items")[1]) && /Rewrite \(negative: make it negative/.test(sp), "the open packet shows typed gaps and transformations without options");
ok(/### Text T1/.test(sm) && /On text T1/.test(sm) && /Left:/.test(sm) && /Put these in their order/.test(sm), "the main packet shows texts once, then the items");
refused(run("practice", "import", "a1-01"), /its solve packets are made/, "a round given to the solvers is not gated again");
solvers("a1-01", { passPlants: "s1" });
refused(run("solve", "import", "a1-01"), /s1: passed \d+ planted known-bad item/, "a solver who passes a trap");
// a plant withdrawn from the traps since the packets were made: s1 passing it does not refuse s1; a malformed value drops
// only its item
{ const tf = path.join(root, "tools/content/traps/next-a1.json"), keep = fs.readFileSync(tf, "utf8");
  solvers("a1-01", { passView: "order", badValue: true });
  refused(run("solve", "import", "a1-01"), /s1: passed 1 planted/, "a solver who passes the order plant");
  put(tf, JSON.parse(keep).filter((t) => t.kind !== "order"));
  must(run("solve", "import", "a1-01"), "solve import a1-01 with the order plant withdrawn and a malformed value");
  const plg = J(F("log/solve-a1-01.r1.plants.json"));
  ok(plg.withdrawn.length === 1 && plg.withdrawn[0].view === "order" && Object.keys(plg.malformed.s1 || {}).length === 1 && J(F("log/solve-a1-01.r1.json")).some((d) => d.kind === "tf" && /malformed answer/.test(d.why.join())), "the withdrawn plant is logged, the malformed answer drops its item only: " + JSON.stringify(plg).slice(0, 300));
  fs.writeFileSync(tf, keep); }
// (4) an English fault by either solver drops a drill; (5) a solver citing the key's row in another rendering agrees
solvers("a1-01", { tweak: (s, v, a) => (v.view === "drill" && v.item.a === "sei" && s === "s2" ? Object.assign({}, a, { faithful: "no", note: "wrong English" }) : v.view === "tf" && v.item[3] === "Città Bologna, in centro" ? Object.assign({}, a, { proof: s === "s1" ? "città: Bologna, in centro" : "Città | Bologna, in centro." }) : a) });
must(run("solve", "import", "a1-01"), "solve import a1-01 with an English fault and rows cited otherwise");
{ const lg = J(F("log/solve-a1-01.r1.json")), ac = J(F("practice/a1-01.acc.r1.json"));
  ok(lg.some((d) => d.kind === "drill" && d.item.a === "sei" && /s2: faithful no/.test(d.why.join())) && !ac.some((x) => x.kind === "drill" && x.item.a === "sei"), "a drill one solver calls unfaithful is dropped, not accepted");
  ok(ac.filter((x) => x.kind === "tf" && x.item[3] === "Città Bologna, in centro").length === 2, "solvers citing the key's row as \"label: value\" or with | agree: " + JSON.stringify(lg.filter((d) => d.kind === "tf"))); }
const sm1 = fs.readFileSync(F("packets/solve/s1/a1-01.r1.md"), "utf8");
ok(/`absent` \(the text does not say it at all/.test(sm1) && /- order: Put these in their order/.test(sm1) && /"because":"text"/.test(sm1), "the solve packet explains each value and shows a worked answer of each kind");
solvers("a1-01", { openWrong: (s, it) => s === "s2" && it.a === "è", tweak: (s, v, a) => (v.view === "transform" && s === "s1" ? { typed: "In casa il cane non è.", others: [] } : a) });
must(run("solve", "import", "a1-01"), "solve import a1-01");
const acc1 = J(F("practice/a1-01.acc.r1.json"));
const dA = acc1.find((x) => x.kind === "drill" && x.item.a === "è"), dB = acc1.find((x) => x.kind === "drill" && x.item.a === "sono");
ok(dA && !dA.item.typed && !dA.item.base && dB && dB.item.typed === true && dB.item.base === "essere", "typed only when both open solves agree (the other stays a choice, without base)");
ok(acc1.some((x) => x.kind === "task" && x.item.t === "transform" && (x.item.also || []).includes("In casa il cane non è.")), "a transformation answered with the key's words in another order is kept, that order in also");
ok(acc1.some((x) => x.kind === "task" && x.item.t === "transform") && acc1.some((x) => x.kind === "order") && acc1.filter((x) => x.kind === "tf").length === 9, "transformations, order runs and true-or-false accepted");
must(run("practice", "merge", "a1-01"), "practice merge a1-01");
staged = L.loadFile(path.join(root, "content/next/a1.js"));
const u1 = staged.units[0];
ok(u1.drills.length === 5 && u1.drills.filter((d) => d.typed).length === 1 && u1.pratica.tf.length === 4 && u1.realia[0].tf.length === 5 && u1.dialogue.order.length === 1 && u1.tasks.length === 2 && u1.dialogue.questions.length === 2, "practice merged into the unit: " + JSON.stringify({ d: u1.drills.length, tf: (u1.pratica.tf || []).length, tasks: (u1.tasks || []).length }));
ok(N.stageProblems(staged).length === 0, "the staged level is valid: " + N.stageProblems(staged).join("; "));
ok(u1.dialogue.questions[0].a !== u1.dialogue.questions[1].a && u1.reading.questions.slice(-2)[0].a !== u1.reading.questions.slice(-1)[0].a,
  "practice merge: the right answers of a text's merged questions spread over the positions: " + JSON.stringify([u1.dialogue.questions.map((q) => q.a), u1.reading.questions.map((q) => q.a)]));
{ const m2 = JSON.parse(JSON.stringify(staged)); delete m2.units[0].realia[0].tf; ok(N.stageProblems(m2).length === 0, "an everyday text without true or false yet does not block the staged file: " + N.stageProblems(m2).join("; "));
  ok(N._internals.stageWarnings(m2).some((w) => /realia 0 \(card "Tessera"\) has no true or false or questions yet/.test(w)), "and it is listed as still needed"); }
must(run("practice", "merge", "a1-01"), "practice merge again (nothing new)");
ok(L.loadFile(path.join(root, "content/next/a1.js")).units[0].drills.length === 5, "merging again adds nothing");

/* ---------------------------------------------------------------- practice a1-02, questions in Italian */
must(run("practice", "prepare", "a1-02"), "practice prepare a1-02");
ok(/"Dove va Laura domani\?"/.test(fs.readFileSync(F("packets/practice/a1-02.r1.md"), "utf8")), "an Italian-question unit's example questions are Italian");
const P2 = { unit: "a1-02",
  drills: [{ g: 0, q: "Marco ___ a Roma con Paola.", a: "abita", options: ["abito", "abiti", "abita"], en: "Marco lives in Rome with Paola.", why: why3(["abito", "abiti", "abita"], "abita") },
    { g: 0, q: "Io ___ in città con il gatto.", a: "abito", options: ["abito", "abiti", "abita"], en: "I live in the city with the cat.", why: why3(["abito", "abiti", "abita"], "abito") },
    { g: 0, q: "Luigi, tu ___ con il cane?", a: "abiti", options: ["abito", "abiti", "abita"], en: "Luigi, do you live with the dog? (informal)", why: why3(["abito", "abiti", "abita"], "abiti") }],
  tf: { pratica: [["Tom abita in centro.", true, "Tom lives in the centre.", 1], ["La casa di Tom non è in centro.", false, "Tom's house isn't in the centre.", 5], ["Tom abita a Roma.", false, "Tom lives in Rome.", 1], ["La casa è in centro.", true, "The house is in the centre.", 5]] },
  questions: { dialogue: [{ q: "Dove abita Tom?", en: "Where does Tom live?", options: ["A Roma", "In centro, a Bologna", "In giardino"], a: 1, evidence: "Io abito a Bologna, in centro.", why: { "A Roma": "no", "In giardino": "no" } },
    { q: "Dove è il cane?", en: "Where is the dog?", options: ["In casa", "Qui, in giardino", "A Roma"], a: 1, evidence: "Il giardino è grande, e il cane è qui.", why: { "In casa": "no", "A Roma": "no" } },
    { q: "Where is the dog?", options: ["In casa", "In giardino", "A Roma"], a: 1, evidence: "Il giardino è grande, e il cane è qui.", why: { "In casa": "no", "A Roma": "no" } }],
    reading: [{ q: "Dove sono il cane e il gatto?", en: "Where are the dog and the cat?", options: ["In casa", "In giardino", "In centro"], a: 1, evidence: "Il cane e il gatto sono in giardino.", why: { "In casa": "no", "In centro": "no" } },
      { q: "Dove abita Tom?", en: "Where does Tom live?", options: ["A Roma", "A Bologna", "A Milano"], a: 1, evidence: "Tom abita a Bologna.", why: { "A Roma": "no", "A Milano": "no" } }],
    "listen 0": [{ q: "Dove abita Tom?", en: "Where does Tom live?", options: ["In centro", "In giardino", "A Roma"], a: 0, evidence: "Io abito in centro, a Bologna.", why: { "In giardino": "no", "A Roma": "no" } }] },
  order: { dialogue: [[0, 3]], pratica: [[0, 3]] },
  tasks: [{ t: "match", kind: "qa", pairs: [["Tu abiti a Roma?", "Io abito a Bologna."], ["Il giardino è grande?", "Il giardino non è grande."], ["Dove è il cane?", "Il cane è qui."], ["Tom è in casa?", "Tom è in centro."]] },
    { t: "transform", how: "formal", from: "Tu abiti a Bologna?", a: "Abita a Bologna?", en: "Do you live in Bologna? (formal)" },
    { t: "transform", how: "formal", from: "Tu sei in giardino?", a: "È in giardino?", en: "Are you in the garden? (formal)" }] };
// the form's fields come only in round 2: round 1's practice must merge without them
P2.tf.pratica.push(["Tom è con l'impiegato.", true, "Tom is with the clerk.", 1]);
put(F("raw/practice/a1-02.r1.json"), P2);
must(run("practice", "import", "a1-02"), "practice import a1-02");
ok(J(F("log/practice-a1-02.r1.json")).some((d) => d.kind === "question" && /must be in Italian/.test(d.why.join())), "a question in English is dropped in a unit with questions in Italian");
ok(J(F("practice/a1-02.r1.json")).some((x) => x.kind === "tf" && /impiegato/.test(x.item[0])), "a speaker label of the unit's texts is a known word");
must(run("solve", "prepare", "a1-02"), "solve prepare a1-02");
// (3) the variant rule: a subject pronoun added at the start, case and final punctuation count as the key and go to
// `also`; a pronoun anywhere else drops the item
solvers("a1-02", { tweak: (s, v, a) => (v.view !== "transform" ? a : v.item.a === "Abita a Bologna?" ? (s === "s1" ? { typed: "Lei abita a Bologna?", others: ["Abita a Bologna?"] } : { typed: "abita a Bologna", others: ["lei abita a Bologna"] }) : s === "s2" ? { typed: v.item.a, others: ["È Lei in giardino?"] } : a) });
must(run("solve", "import", "a1-02"), "solve import a1-02");
{ const ac = J(F("practice/a1-02.acc.r1.json")), tr = ac.find((x) => x.kind === "task" && x.item.a === "Abita a Bologna?");
  ok(tr && JSON.stringify(tr.item.also) === JSON.stringify(["Lei abita a Bologna?"]) && !ac.some((x) => x.kind === "task" && x.item.a === "È in giardino?") && J(F("log/solve-a1-02.r1.json")).some((d) => /also accepts "È Lei in giardino\?"/.test(d.why.join())),
    "a transformation with the subject pronoun added is kept, the variant in also (once); a pronoun elsewhere drops it: " + JSON.stringify(tr)); }
const IV = N._internals.isVariant;
ok(IV("Lei quanti anni ha?", "Quanti anni ha?", true) && IV("Come ti chiami?", "Come tu ti chiami?", true) && IV("Qual è la tua email", "Qual è la tua e-mail?", false) &&
  !IV("Quanti anni ha Lei?", "Quanti anni ha?", true) && !IV("Lei abita a Bologna?", "Abita a Bologna?", false) && !IV("Noi lei abitiamo?", "Abitiamo?", true), "the variant rule: one subject pronoun at the start or after a question word (transformations only), e-mail/email, case and punctuation");
// (3) the same words in another order count as the key on a transformation (and only there); other words do not
ok(IV("Ci sono due musei in centro.", "In centro ci sono due musei.", true) && !IV("Ci sono due musei in centro.", "In centro ci sono due musei.", false) && !IV("Ci sono tre musei in centro.", "In centro ci sono due musei.", true) && !IV("Ci sono due musei in centro.", "In centro ci sono due musei grandi.", true), "word order: the same multiset of words is a variant of a transformation");
// (2) a plant keyed wrong is caught by a solver who picks the right option and calls the keyed one wrong
{ const pl = { id: "p1", kind: "drills", q: "Lei ___ Paola.", a: "sei", options: ["sono", "sei", "è"], en: "She is Paola.", must: "any" }, opts = L.solverOptions(pl, "s1");
  const v = (pick) => ({ pick: opts.find((o) => o.text === pick).letter, others: Object.fromEntries(opts.filter((o) => o.text !== pick).map((o) => [o.letter, { v: "wrong", because: "grammar" }])), natural: "yes", faithful: "yes", note: "" });
  ok(L.plantCaught(pl, v("è"), "s1") && !L.plantCaught(pl, v("sei"), "s1") && L.plantCaught(Object.assign({}, pl, { must: "others" }), v("è"), "s1"), "a wrong-keyed plant: picking the right option catches it, picking the key does not");
  const tr = J(path.join(REPO, "tools/content/traps/a1.json")); ok(!tr.some((t) => /mezz[ao]/.test((t.options || []).join(" "))) && tr.filter((t) => t.kind === "drills").every((t) => t.must !== "others" || /sto|resto/.test(t.options.join(" "))), "traps/a1.json: no arguable two-right plant left but the plainly two-right one"); }
// (1)(7) practiceNeeds, the one rule of coverage and practice prepare
{ const C = require(path.join(REPO, "tools/coverage.js")), tf = (nT, nF) => Array.from({ length: nT }, (x, j) => ["a" + j, true, "x", 0]).concat(Array.from({ length: nF }, (x, j) => ["b" + j, false, "x", 0]));
  const TT = { perUnit: { drills: { min: 36, perSection: 12 }, tf: { perText: [6, 8] }, tasks: { match: 0, sort: 0, passage: 0, transform: [0, 0] } } };
  const t = { counts: { tfTexts: 4, tfMin: 24, dialogueQuestions: 6, readingQuestions: 6, listenQuestions: 3, orderRuns: 1, tasks: 0 } };
  const unit = () => ({ grammar: [{}, {}, {}], drills: [].concat(Array(12).fill({ g: 0 }), Array(10).fill({ g: 1 }), Array(14).fill({ g: 2 })), dialogue: { lines: [], questions: Array(6).fill({}), order: [[0, 3]] }, pratica: { lines: [], tf: tf(4, 4) }, reading: { text: "", questions: Array(6).fill({}), tf: tf(4, 4) },
    realia: [{ type: "table", tf: tf(4, 4) }], listen: [{ text: "", questions: Array(3).fill({}) }] });
  const need = C.practiceNeeds(unit(), t, TT), kinds = need.map((n) => n.kind + ":" + (n.text || n.section || ""));
  ok(kinds.includes("drill:1") && need.find((n) => n.kind === "drill").have === 10 && kinds.includes("tf:listen 0") && !kinds.includes("tf:dialogue") && kinds.includes("tfTexts:"), "a section short of drills; true or false asked on the monologue (not the dialogue) to reach the unit's texts: " + kinds);
  const u7 = unit(); u7.pratica.tf = tf(7, 1); u7.listen[0].tf = tf(4, 4); u7.drills = u7.drills.concat([{ g: 1 }, { g: 1 }]);
  const n7 = C.practiceNeeds(u7, t, TT);
  ok(n7.length === 1 && n7[0].text === "pratica" && n7[0].needFalse === 2 && n7[0].have === 3 && /wait for false ones/.test(C.needLine(n7[0])), "7 true and 1 false keep only 3 balanced: false ones are asked for: " + JSON.stringify(n7));
  ok(JSON.stringify(C.tfBalanced(6, 2, 8)) === JSON.stringify({ t: 4, f: 2 }) && JSON.stringify(C.tfBalanced(0, 5, 8)) === JSON.stringify({ t: 0, f: 0 }), "the largest balanced set: 4 of 6 true with 2 false; none of only false ones"); }
// (2) a form without fields does not block merging the rest; status and coverage say it is still needed
must(run("practice", "merge", "a1-02"), "practice merge a1-02 (the form has no fields yet)");
staged = L.loadFile(path.join(root, "content/next/a1.js"));
ok(staged.units[1].drills.length > 0 && staged.units[1].realia[0].fields === undefined, "round 1's practice merged, the form still without fields");
ok(/a1-02: realia 0 \(form "Modulo"\) has no fields yet, so writing task 2 cannot be done yet/.test(run("status").out), "status says the form's fields are still needed");
ok(/a1-02: everyday text 1 \(form\): no fields yet/.test(coverage().stdout), "coverage says the form's fields are still needed");
// (1) round 2 asks for the form's fields by name, never as a bare "forms: realia 0"
must(run("practice", "prepare", "a1-02", "--round", "2"), "practice prepare a1-02, round 2");
{ const p2 = fs.readFileSync(F("packets/practice/a1-02.r2.md"), "utf8"), c2 = p2.split("## Counts to write")[1].split("\n## ")[0];
  ok(/- forms: REQUIRED in this round: the fields of the form titled "Modulo" \(everyday text `realia 0`/.test(c2) && /"forms": \{"realia 0": \[\["Cognome"/.test(c2) && !/forms: realia 0/.test(p2) && /a part marked REQUIRED must be in it/.test(c2) && /Drills for section 0 \(Abitare\): 0\n/.test(c2) && /one natural answer/.test(p2),
    "round 2 names the form's fields as REQUIRED, with their shape, and asks for nothing already merged: " + c2); }
{ const p2 = fs.readFileSync(F("packets/practice/a1-02.r2.md"), "utf8"), dr = (p2.split("## Dropped in earlier rounds")[1] || "").split("\n## ")[0];
  ok(/round 1, dropped by the gate \(question\): `\{"q":"Where is the dog\?"[^\n]*must be in Italian/.test(dr) && /round 1, dropped by the solvers \(task\): [^\n]*È in giardino\?[^\n]*also accepts/.test(dr) && !/dropped by [^\n]*\(note\)/.test(dr),
    "round 2's practice packet lists the items of round 1 dropped at the gate and by the solvers, each with its why: " + dr.slice(0, 600));
  ok(/## Known words\n\nHeadwords up to this unit:\n\na1-01: /.test(p2) && /`past` \(into the passato prossimo/.test(p2) && /No other value is accepted/.test(p2), "the practice packet: the known words unit by unit, and every `how` of a transformation"); }
put(F("raw/practice/a1-02.r2.json"), { unit: "a1-02", forms: { "realia 0": [["Nome", "Tom"], ["Cognome", "Harris"], ["Città", "Bologna", ["Bologna."]], ["Zona", "in centro"]] } });
must(run("practice", "import", "a1-02", "--round", "2"), "practice import a1-02, round 2");
ok(J(F("practice/a1-02.r2.json")).some((x) => x.kind === "form") && J(F("log/practice-a1-02.r2.json")).some((d) => d.kind === "note" && /also of "Città"/.test(d.why.join())), "an also equal to the key is left out, the form kept");
must(run("solve", "prepare", "a1-02", "--round", "2"), "solve prepare a1-02, round 2");
// (8) a solver writing a shorter run of the same words leaves that field out (3 fields remain), the form kept
solvers("a1-02", { round: 2, tweak: (s, v, a) => (v.view === "form" && s === "s1" ? { fields: Object.assign({}, a.fields, { 4: "centro" }) } : a) });
must(run("solve", "import", "a1-02", "--round", "2"), "solve import a1-02, round 2");
{ const f = J(F("practice/a1-02.acc.r2.json")).find((x) => x.kind === "form"); ok(f && f.item.length === 3 && !f.item.some((y) => y[0] === "Zona") && /ambiguous/.test(f.note), "an ambiguous field is left out of the form, the form kept: " + JSON.stringify(f)); }
{ const I = N._internals;
  ok(I.softField("spagnola", ["spagnolo"]) && I.softField("A1", ["italiano A1"]) && I.softField("italiano A1", ["A1"]) && !I.softField("Roma", ["Bologna"]) && !I.softField("italiano", ["inglese"]), "a field answer with another ending or more or fewer of the same words is ambiguous, another answer is wrong");
  const ln = [["Paola", "Ciao, sono Paola."], ["Tom", "Sì, sono spagnolo, di Madrid. Ma abito qui a Bologna."]];
  ok(JSON.stringify(I.lineProof(ln, "Ma abito qui a Bologna")) === "[1]" && JSON.stringify(I.lineProof(ln, "Tom: Sì, sono spagnolo, di Madrid. Ma abito qui a Bologna.")) === "[1]" && JSON.stringify(I.lineProof(ln, "1")) === "[1]" && JSON.stringify(I.lineProof(ln, 0)) === "[0]" && JSON.stringify(I.lineProof(ln, "sono")) === "[]",
    "a dialogue proof may be the line's number or its words, matched to the line after normalising"); }
must(run("practice", "merge", "a1-02"), "practice merge a1-02 (the form's fields)");
staged = L.loadFile(path.join(root, "content/next/a1.js"));
ok(staged.units[1].dialogue.questions.every((q) => q.en) && staged.units[1].realia[0].fields.length === 3 && staged.units[1].listen[0].questions.length === 1, "a1-02's questions carry their English, the form its fields");

/* ---------------------------------------------------------------- the level's exam, status, coverage */
must(run("exam", "prepare"), "exam prepare");
put(F("raw/exam/writer.r1.json"), { writing: [{ prompt: "Write who you are and where you are, for a new friend.", words: [8, 40], model: "Ciao! Io sono Emma Walker. Io sono a Bologna. Il cane è in giardino e il gatto è in casa. Ciao!" }, { prompt: "Write about your house.", words: [8, 40], model: "Ciao Paola! Tom è qui con il cane e il gatto. Ciao!" }],
  speaking: [{ prompt: "Talk about where you live.", points: ["city", "house"], model: "Io abito a Roma, in centro. La casa di Paola è grande." }],
  questions: [["Tu abiti a Bologna?", "Do you live in Bologna?", "Io abito a Roma con Paola."], ["Tu sei Tom?", "Are you Tom?", "Io sono Luigi."], ["Il cane è in casa?", "Is the dog in the house?", "Il cane è qui, in giardino."], ["Il gatto è in giardino?", "Is the cat in the garden?", "Il cane è in giardino."]] });
must(run("exam", "import"), "exam import");
ok(J(F("log/exam.r1.json")).dropped.some((d) => /already in the course/.test(d.why)), "an exam model already said in the level is dropped");
ok(J(F("log/exam.r1.json")).dropped.some((d) => d.piece === "examwriting:0" && /repeats a unit's task \(a1-01 writing/.test(d.why)), "an exam task that repeats a unit's task is dropped (its slot kept): " + JSON.stringify(J(F("log/exam.r1.json")).dropped));
must(run("exam", "read-prepare"), "exam read-prepare"); readers("exam.r1");
must(run("exam", "read-import"), "exam read-import");
ok(fs.existsSync(F("exam/refused.r1.json")) && Object.values(J(F("exam/refused.r1.json"))).every((x) => x.piece && Array.isArray(x.faults)), "exam read-import records what the readers refused, with their reasons, for the next packet");
must(run("exam", "merge"), "exam merge");
staged = L.loadFile(path.join(root, "content/next/a1.js"));
ok(staged.exam && staged.exam.questions.length === 3 && staged.exam.writing.length === 1, "the exam is staged");
const stt = must(run("status"), "status");
ok(/a1-01 .*core\+practice/.test(stt.out) && /yield \d+%/.test(stt.out) && /exam: merged/.test(stt.out), "status shows each unit's steps and yield: " + stt.out);
cov = coverage();
ok(cov.status === 0 && /coverage: OK/.test(cov.stdout), "coverage passes once both units are complete: " + cov.stdout);
// (1) coverage and practice prepare by one rule: with four texts wanted, both name the reading, the form and the monologue
{ const tf = path.join(SPECS, "targets.json"), keep = fs.readFileSync(tf, "utf8"), tg = JSON.parse(keep); tg.unitList.find((u) => u.id === "a1-02").counts.tfTexts = 4; put(tf, tg);
  const cv = coverage().stdout;
  must(run("practice", "prepare", "a1-02", "--round", "3"), "practice prepare a1-02, round 3 (four texts with true or false wanted)");
  const c3 = fs.readFileSync(F("packets/practice/a1-02.r3.md"), "utf8").split("## Counts to write")[1].split("\n## ")[0];
  ok(/true or false on 1 texts, want 4/.test(cv) && /a1-02: monologue 1: no true or false yet/.test(cv) && /- tf: \d+ on `reading`[^\n]*\d+ on `realia 0`[^\n]*\d+ on `listen 0`/.test(c3) && !/on `dialogue`/.test(c3), "coverage and prepare agree on the texts that need true or false: " + cv + c3);
  fs.writeFileSync(tf, keep); }
// reload and compare: the staged file is exactly what the serializer wrote and reads back the same
const src = fs.readFileSync(path.join(root, "content/next/a1.js"), "utf8");
ok(src.startsWith("/* The rebuilt level, staged") && JSON.stringify(L.loadSource(src, "x")) === JSON.stringify(staged), "the staged file reloads as written");
ok(spawnSync(process.execPath, [path.join(REPO, "tools/validate.js"), path.join(root, "content/a1.js")], { encoding: "utf8" }).status !== undefined, "validate.js still loads");

/* ---------------------------------------------------------------- fix rounds (tools/content/fix.js) */
// the parity floor: a grammar point with too few drills and an expression not taught; coverage lists both
{ const tf = path.join(SPECS, "targets.json"), tg = J(tf); tg.points = { list: [{ id: "a1-01.p01", unit: "a1-01", section: 1, label: "tu sei", match: "\\btu sei\\b", min: 3 }] }; put(tf, tg); }
put(path.join(SPECS, "required-phrases.json"), { units: { "a1-01": [{ it: "il cane è in giardino" }] } });
cov = coverage();
ok(cov.status === 1 && /a1-01: point "tu sei" \(s1\): 2 drills, want 3/.test(cov.stdout) && /a1-01: required phrase "il cane è in giardino"/.test(cov.stdout), "coverage lists a thin grammar point and an expression not taught: " + cov.stdout);
put(F("levelread/part1.json"), { units: { "a1-01": [
  { where: "phrases[1]", quote: "Il gatto è in giardino.", kind: "italian", severity: "must", problem: "Too close to a line of the dialogue.", fix: "Il gatto è qui, in casa." },
  { where: "dialogue.lines[5]", quote: "Marco è in giardino.", kind: "cast", severity: "should", problem: "Marco is at home in this story.", fix: "rewrite" },
  { where: "drills[0]", quote: "Lui ___ in giardino con il cane.", kind: "drill", severity: "should", problem: "The same sentence as drill 4.", fix: "drop drills[0]" },
  { where: "reading", quote: "", kind: "other", severity: "note", problem: "Could be longer.", fix: "rewrite it longer" }] },
  level: [{ where: "a1-01 to a1-02 (passim)", quote: "x", kind: "progression", severity: "should", problem: "A level-wide pattern no decision covers." }] });
must(run("fix", "build"), "fix build");
const WL = () => J(F("fix/a1-01.work.json")), itemBy = (re) => WL().items.find((x) => re.test(x.key));
{ const W = WL(), k = (re) => W.items.find((x) => re.test(x.key));
  ok(k(/part1:a1-01:0$/).kind === "replace" && k(/part1:a1-01:0$/).suggestion === "Il gatto è qui, in casa." && k(/part1:a1-01:2$/).targets[0].path === "drills[0]" && !k(/part1:a1-01:3$/) && k(/part1:level:0/).status === "decide" &&
    k(/^point:a1-01\.p01$/).add.count === 1 && k(/^phrase:il cane/).add.list === "phrases" && J(F("fix/a1-02.work.json")).items.some((x) => /part1:level:0/.test(x.key)),
  "the worklist: findings with their pieces and a reader's text as a suggestion, a costly note left out, a level-wide finding to decide, the parity gaps as additions: " + JSON.stringify(W.items.map((x) => [x.key, x.kind, x.status]))); }
ok(/a1-01: fix worklist: 5 open/.test(run("status").out), "status counts the worklist");
must(run("fix", "prepare", "a1-01"), "fix prepare a1-01");
{ const p = fs.readFileSync(F("packets/fix/a1-01.r1.md"), "utf8");
  ok(/A reader gave this exact text[^\n]*Il gatto è qui, in casa\./.test(p) && /   4\. Tom: E Marco è qui\?  \(And is Marco here\?\)\n>> 5\. Emma: Marco è in giardino\./.test(p) && /Exercises on this text, checked again[\s\S]*?- `dialogue\.questions\[1\]`/.test(p) && /Add 1 new drills[^\n]*\*\*tu sei\*\*/.test(p) && /il cane è in giardino/.test(p) && !/level-wide pattern/.test(p),
    "the fix packet quotes each piece in its context, the suggestion, the exercises on a changed text and what to add; a finding to decide is not in it"); }
const iPh = itemBy(/part1:a1-01:0$/).id, iLn = itemBy(/part1:a1-01:1$/).id, iDr = itemBy(/part1:a1-01:2$/).id, iPt = itemBy(/^point:/).id, iRp = itemBy(/^phrase:/).id;
const wy = (o, a) => Object.fromEntries(o.filter((x) => x !== a).map((x) => [x, "another person"]));
put(F("raw/fix/a1-01.r1.json"), { unit: "a1-01", changes: [
  { id: iPh, action: "replace", path: "phrases[1]", new: ["Il gatto è qui, in casa.", "The cat is here, in the house."] },
  { id: iPh, action: "replace", path: "phrases[2]", new: ["Ciao, il gatto è qui.", "Hi, the cat is here."] },
  { id: iLn, action: "replace", path: "dialogue.lines[5]", new: ["Emma", "Marco è in casa con il cane.", "Marco is in the house with the dog."] },
  { id: iDr, action: "drop", path: "drills[0]" },
  { id: iPt, action: "add", to: "drills", new: { g: 0, q: "Tu ___ in casa con il gatto?", a: "sei", options: ["sono", "sei", "è"], en: "Are you at home with the cat? (informal)", why: wy(["sono", "sei", "è"], "sei") } },
  { id: iPt, action: "add", to: "drills", new: { g: 0, q: "Lui ___ a Bologna con il gatto.", a: "è", options: ["sono", "sei", "è"], en: "He is in Bologna with the cat.", why: wy(["sono", "sei", "è"], "è") } },
  { id: iRp, action: "add", to: "phrases", new: ["Tom, il cane è in giardino con Marco.", "Tom, the dog is in the garden with Marco."] }] });
must(run("fix", "import", "a1-01"), "fix import a1-01");
{ const lg = J(F("log/fix-a1-01.r1.json")), gt = J(F("fix/a1-01.r1.gated.json"));
  // groups are by text (a2-01 r2): a phrase is a group of its own, so the item's other phrase is not refused with the stray one
  ok(lg.some((d) => d.change.path === "phrases[2]" && /not one of this item's pieces/.test(d.why.join())) && !lg.some((d) => d.change.path === "phrases[1]") && gt.changes.some((g) => g.path === "phrases[1]") && lg.some((d) => /not on the point "tu sei"/.test(d.why.join())) && gt.changes.length === 5,
    "the gate refuses a piece the item does not name (the item's other phrase, a group of its own, goes on) and a drill that is not on its point (the other addition stands alone): " + JSON.stringify(lg).slice(0, 600));
  ok(gt.changes.find((g) => g.path === "dialogue.lines[5]").deps.map((d) => d.path).join() === "dialogue.questions[0],dialogue.questions[1],dialogue.order[0]", "a changed line carries the exercises on its text"); }
{ const p = fs.readFileSync(F("packets/fix/a1-01.r1.md"), "utf8");
  ok(/As a proof quotes it/.test(p) && /NO bracketed hint/.test(p) && /`dialogue\.questions\[1\]` \(question, shape/.test(p) && /A drill counts for the point only when the completed sentence matches the pattern `\\btu sei\\b`/.test(p), "the packet shows the proof lines of an everyday text, the phrase rule, each exercise on a changed text in full and the point's rule"); }
ok(/`past` \(into the passato prossimo/.test(fs.readFileSync(F("packets/fix/a1-01.r1.md"), "utf8")) && /never `listen\[0\]\.text`\); the role-play's parts are `roleplay\.scenario`/.test(fs.readFileSync(F("packets/fix/a1-01.r1.md"), "utf8")), "the fix packet lists the `how` of a transformation and the paths of texts and task parts");
ok(/With `past`, use a sentence with a time expression[^\n]*sabato scorso[^\n]*avoid dovere, potere and volere/.test(fs.readFileSync(F("packets/fix/a1-01.r1.md"), "utf8")), "the fix packet says how to write a `past` transformation with one answer");
must(run("fix", "read-prepare", "a1-01"), "fix read-prepare a1-01");
readers("fix-a1-01.r1");
// the question about the garden no longer holds against the new line: a solver finds no right option
solvers("fix-a1-01", { tweak: (s, v, a) => (v.view === "question" && /garden/.test(v.item.q) ? { pick: null, natural: "yes", note: "no option is right" } : a) });
{ const pi = J(F("practice/fix-a1-01.r1.json")); ok(pi.some((x) => /^dep-/.test(x.id) && x.kind === "question") && new Set(pi.map((x) => x.id)).size === pi.length, "the exercises on the changed text go to the solvers, each once"); }
must(run("fix", "read-import", "a1-01"), "fix read-import a1-01");
{ const W = WL(), st = (i) => W.items.find((x) => x.id === i).status;
  ok(st(iPh) === "accepted" && W.items.find((x) => x.id === iPh).accepted.part && /^accepted in part/.test(W.items.find((x) => x.id === iPh).history.slice(-1)[0].result) && st(iDr) === "accepted" && st(iPt) === "accepted" && st(iRp) === "accepted" && st(iLn) === "open" && /no longer hold/.test(JSON.stringify(W.items.find((x) => x.id === iLn).history)),
    "a line whose exercises no longer hold is refused with the reason; the rest accepted (an item whose stray change was refused at the gate, in part): " + JSON.stringify(W.items.map((x) => [x.id, x.status]))); }
// an accepted change whose piece is no longer what it was made against is not merged, and its item is asked again
{ const rf = F("fix/a1-01.r1.result.json"), res = J(rf); res.accepted.find((g) => g.path === "drills[0]").old = { q: "x ___", a: "y", options: ["y", "z", "w"], en: "x", g: 0 }; put(rf, res); }
must(run("fix", "merge", "a1-01"), "fix merge a1-01");
staged = L.loadFile(path.join(root, "content/next/a1.js"));
{ const u = staged.units[0], nd = u.drills.find((d) => /in casa con il gatto\?$/.test(d.q));
  ok(u.phrases[1][0] === "Il gatto è qui, in casa." && u.phrases.some((p) => p[0] === "Tom, il cane è in giardino con Marco.") && u.drills.length === 6 && u.drills.some((d) => /^Lui ___ in giardino/.test(d.q)) && nd && !nd.why && nd.options[0] !== nd.a && u.dialogue.lines[5][1] === "Marco è in giardino.",
    "merge: the additions land (options placed, the right one not first), the part of an item accepted in part goes in, the drop whose piece changed underneath is left alone: " + JSON.stringify(u.drills.map((d) => d.q)));
  { const y = WL().items.find((x) => x.id === iPh); ok(y.status === "open" && (y.inParts || []).some((x) => x.path === "phrases[1]") && !y.targets.some((t) => t.path === "phrases[1]") && /^merged in part/.test(y.history.slice(-1)[0].result), "an item merged in part stays open, records what went in and leaves that piece: " + JSON.stringify(y)); }
  ok(WL().items.find((x) => x.id === iDr).status === "open" && /no longer what the change was made against/.test(JSON.stringify(WL().items.find((x) => x.id === iDr).history)) && WL().items.find((x) => x.id === iRp).status === "done", "the refused merge goes back to the list, the merged items are done"); }
cov = coverage();
ok(!/point "tu sei"/.test(cov.stdout) && !/required phrase/.test(cov.stdout), "coverage: the point and the expression are covered now: " + cov.stdout);
// round 2: the line with the question that depends on it, under the same item; the phrase and the drop again
must(run("fix", "prepare", "a1-01", "--round", "2"), "fix prepare a1-01, round 2");
ok(/Round 1: refused by the readers or solvers/.test(fs.readFileSync(F("packets/fix/a1-01.r2.md"), "utf8")), "round 2's packet says why round 1 was refused");
ok(/Already merged[^\n]*\n\n- round 1: replace `phrases\[1\]` \(phrase\)\n\nStill to do \([^\n]*\n\n- `phrases\[2\]` \(refused in round 1\): at the gate: path/.test(fs.readFileSync(F("packets/fix/a1-01.r2.md"), "utf8")), "round 2's packet shows what an item accepted in part has merged already and what is still to do, with why");
put(F("raw/fix/a1-01.r2.json"), { unit: "a1-01", changes: [
  { id: iPh, action: "replace", path: "phrases[1]", new: ["Il gatto è qui, in casa.", "The cat is here, in the house."] },
  { id: iDr, action: "drop", path: "drills[0]" },
  { id: iLn, action: "replace", path: "dialogue.lines[5]", new: ["Emma", "Marco è in casa con il cane.", "Marco is in the house with the dog."] },
  { id: iLn, action: "replace", path: "dialogue.questions[1]", new: { q: "Where is Marco?", options: ["In the house", "In the garden", "At the café"], a: 0, evidence: "Marco è in casa con il cane.", why: { "In the garden": "the cat", "At the café": "not said" } } }] });
must(run("fix", "import", "a1-01", "--round", "2"), "fix import a1-01, round 2");
must(run("fix", "read-prepare", "a1-01", "--round", "2"), "fix read-prepare a1-01, round 2");
readers("fix-a1-01.r2"); solvers("fix-a1-01", { round: 2 });
must(run("fix", "read-import", "a1-01", "--round", "2"), "fix read-import a1-01, round 2");
must(run("fix", "merge", "a1-01"), "fix merge a1-01, round 2");
staged = L.loadFile(path.join(root, "content/next/a1.js"));
{ const q1 = staged.units[0].dialogue.questions[1];
  ok(staged.units[0].dialogue.lines[5][1] === "Marco è in casa con il cane." && q1.q === "Where is Marco?" && q1.options[q1.a] === "In the house" && staged.units[0].phrases[1][0] === "Il gatto è qui, in casa." && !staged.units[0].drills.some((d) => /^Lui ___ in giardino/.test(d.q)) && WL().items.filter((x) => x.status === "open").map((x) => x.id).join() === iPh,
    "round 2: the line and its question merged together in place, the phrase and the drop too: " + JSON.stringify(WL().items.map((x) => [x.id, x.status])));
  // done means fixed: the phrase merged, but the faulty text it quotes is still in a task, so the item stays open and says so
  ok(/merged(, but not done| in part)[\s\S]*tasks\[0\]\): Il gatto è in giardino\./.test(JSON.stringify(WL().items.find((x) => x.id === iPh).history)), "a merged item whose quoted text is still elsewhere in the unit stays open with what remains"); }
// fix revert: an item's merged replacement goes back to its old value and the item is open again
must(run("fix", "revert", "a1-01", iPh), "fix revert");
ok(L.loadFile(path.join(root, "content/next/a1.js")).units[0].phrases[1][0] === "Il gatto è in giardino." && WL().items.find((x) => x.id === iPh).status === "open", "a reverted item's piece is back and the item open");
{ const FX = require(path.join(REPO, "tools/content/fix.js"))._internals, u = { dialogue: { lines: [["A", "a0", ""], ["B", "b1", ""], ["B", "b2", ""], ["A", "a3", ""], ["B", "b4", ""]], tf: [["x", true, "x", 3], ["y", false, "y", 2], ["z", true, "z", 4]], order: [[1, 4]] } };
  const j = FX.applyAll(u, [{ action: "join", path: "dialogue.lines[1]", kind: "line", new: ["B", "b1 b2", ""] }]);
  ok(j.dialogue.lines.length === 4 && j.dialogue.lines[1][1] === "b1 b2" && JSON.stringify(j.dialogue.tf.map((t) => t[3])) === "[2,1,3]" && JSON.stringify(j.dialogue.order) === "[[1,3]]", "join: two lines of one speaker become one, later proofs and order runs move up: " + JSON.stringify(j.dialogue));
  const g = FX.groupsOf([{ id: "w1", path: "dialogue.lines[1]", action: "replace" }, { id: "w2", path: "dialogue.tf[0]", action: "replace" }, { id: "w3", action: "add", kind: "drill", to: "drills" }, { id: "w3", action: "add", kind: "drill", to: "drills" }, { id: "w4", path: "phrases[0]", action: "replace" }, { id: "w4", path: "phrases[1]", action: "replace" }]);
  ok(g.length === 5 && g.some((x) => x.length === 2 && x[0].id === "w1" && x[1].id === "w2") && g.filter((x) => x.length === 1 && x[0].id === "w4").length === 2, "groups: one text with its exercises; each added drill and each phrase alone, even of one item: " + JSON.stringify(g.map((x) => x.map((y) => y.id))));
  // an order run or question ADDED to a text (no path, only `to`) goes to the solvers with its text
  const SI = FX.solveItems({ changes: [{ seq: 1, kind: "question", action: "add", to: "dialogue.questions", new: { q: "Who?", options: ["A", "B", "C"], a: 0 } }, { seq: 2, kind: "order", action: "add", to: "dialogue.order", new: [1, 3] }, { seq: 3, kind: "tf", action: "add", to: "realia[0].tf", new: ["x", true, "x", 0] }] });
  ok(JSON.stringify(SI.map((x) => [x.id, x.text])) === '[["c001","dialogue"],["c002","dialogue"],["c003","realia 0"]]', "added exercises on a text carry the text they are about: " + JSON.stringify(SI));
  const u1 = L.loadFile(path.join(root, "content/next/a1.js")).units[0], X1 = N._internals.texts(u1);
  ok(SI.slice(0, 2).every((x) => X1[x.text] && X1[x.text].lines), "and that text is one the solvers can be shown"); }
ok(N.stageProblems(staged).length === 0, "the staged level is valid after the fix rounds: " + N.stageProblems(staged).join("; "));
must(run("fix", "merge", "a1-01"), "fix merge again (nothing new)");
// a `resolved` verdict survives a build (fourth pass, 1: build kept only status and history)
{ const W = WL(), y = W.items.find((x) => x.id === iPh); y.resolved = { round: 9, why: "x", quotes: ["Il gatto è in giardino."], at: { "Il gatto è in giardino.": [] } }; put(F("fix/a1-01.work.json"), W);
  must(run("fix", "build", "--units", "a1-01"), "fix build again");
  ok(JSON.stringify((WL().items.find((x) => x.id === iPh) || {}).resolved || null) === JSON.stringify(y.resolved), "fix build keeps an item's resolved verdict: " + JSON.stringify(WL().items.find((x) => x.id === iPh)));
  const W2 = WL(); delete W2.items.find((x) => x.id === iPh).resolved; put(F("fix/a1-01.work.json"), W2); }
// A1 at import: a change lands only on the piece its finding named (its old value and the text it quotes), never on
// whatever is at that index now
must(run("fix", "prepare", "a1-01", "--round", "3"), "fix prepare a1-01, round 3");
{ const W = WL(), y = W.items.find((x) => x.id === iPh); let t0 = y.targets.find((t) => t.path === "phrases[1]"); if (!t0) y.targets.push(t0 = { path: "phrases[1]", kind: "phrase" }); t0.old = ["Un'altra frase.", "Another sentence."]; y.finding.forEach((f) => { if (f.quote) f.quote = "Questa frase non c'è più."; }); put(F("fix/a1-01.work.json"), W); }
put(F("raw/fix/a1-01.r3.json"), { unit: "a1-01", changes: [{ id: iPh, action: "replace", path: "phrases[1]", new: ["Il gatto dorme in casa.", "The cat sleeps in the house."] },
  { id: iPh, action: "resolved", quotes: ["Il gatto è in giardino."], why: "the other piece is right as it stands" }] });
{ const r3 = run("fix", "import", "a1-01", "--round", "3"), lg3 = J(F("log/fix-a1-01.r3.json"));
  ok(lg3.some((d) => /is not the one the finding names/.test(d.why.join())), "import refuses a change whose piece is not the one the finding named: " + JSON.stringify(lg3).slice(0, 400));
  // a1-11.w22 r10: a resolved claim with none of the item's quotes left, beside the item's own changes, is set aside and
  // does not refuse those changes
  ok(!lg3.some((d) => d.change.action === "resolved") && !lg3.some((d) => /nothing to resolve/.test(d.why.join())) && /set aside .*resolved/.test(r3.out), "a resolved with nothing left to resolve beside the item's other changes is set aside, not a refusal: " + JSON.stringify(lg3).slice(0, 400)); }
// the cast check: candidates with the rule that fired, on the real rebuilt A1 and its cast sheet
{ const C = require(path.join(REPO, "tools/content/cast.js")), cf = path.join(REPO, "tools/content/specs/a1/cast.json"), sf = path.join(REPO, "content/a1.js");
  if (fs.existsSync(cf) && fs.existsSync(sf)) { const l = C.castCheck(L.loadFile(sf), C.loadCast(cf)); ok(Array.isArray(l) && l.every((c) => c.unit && c.path && c.rule && c.detail), "the cast check lists candidates with unit, path, rule and detail"); }
  refused(run("cast"), /no .*cast\.json/, "the cast check without a cast sheet"); }

/* ---------------------------------------------------------------- fix-step rules of 2026-12-11 */
{ const FX = require(path.join(REPO, "tools/content/fix.js")), X = FX._internals, COV = require(path.join(REPO, "tools/coverage.js"));
  const u = { id: "a1-01", drills: [{ q: "Io ___ a Roma.", a: "sono", options: ["sono", "sei", "è"], en: "I am in Rome.", g: 0 }, { q: "Lui ___ a Roma.", a: "è", options: ["sono", "sei", "è"], en: "He is in Rome.", g: 0 }],
    phrases: [["Il gatto è in giardino.", "x"], ["Ciao, il cane è qui.", "y"]], dialogue: { lines: [["A", "Ci vediamo giovedì alle sei.", "See you Thursday at six."]], questions: [], tf: [["Ci vediamo giovedì.", true, "x", 0]] },
    tasks: [{ prompt: "x", model: "Giovedì vado da Anna." }], grammar: [], vocab: [] };
  // A1: a target is found by its exact old text (or the text the finding quotes), never by its index alone
  ok(X.relocate(u, { path: "phrases[0]", kind: "phrase", old: ["Ciao, il cane è qui.", "y"] }).path === "phrases[1]", "a target whose piece moved is found by its old value");
  ok(X.relocate(u, { path: "phrases[1]", kind: "phrase", old: ["Il gatto è nel giardino.", "x"], anchor: "Il gatto è in giardino." }).path === "phrases[0]", "a target whose piece changed is found by the text its finding quotes");
  ok(X.relocate(u, { path: "phrases[1]", kind: "phrase", old: ["zzz", "x"] }).gone === true, "a target that is neither there nor quoted is not placed by its index");
  // A2: done means the quoted faulty text is gone from every field and the accepted changes are in the file
  const it = { id: "a1-01.w09", kind: "replace", finding: [{ kind: "italian", quote: "Il gatto è in giardino.", problem: "x" }], targets: [{ path: "phrases[0]", kind: "phrase", old: ["Il gatto è in giardino.", "x"] }], history: [{ round: 1, result: "accepted" }], accepted: { round: 1 } };
  const ctx = { list: [{ uid: "a1-01.r1.c000", round: 1, seq: 0, id: "a1-01.w09", action: "replace", path: "phrases[0]", kind: "phrase", old: ["Il gatto è in giardino.", "x"], new: ["Il gatto dorme.", "The cat sleeps."], merged: true }] };
  const rem = X.remainsOf(u, it, ctx);
  ok(rem.some((r) => /quoted text is still in the unit \(phrases\[0\]\)/.test(r)) && rem.some((r) => /accepted change is not in the file/.test(r)), "an item with its quoted text left and its change missing is not done: " + JSON.stringify(rem));
  // A3: a decision closes a finding only when every quoted text of it is what the decision names
  ok(X.decisionFor("a1-12", { kind: "progression", quote: "nella piazza", problem: "preposition + article before a1-13" }, false) && !X.decisionFor("a1-12", { kind: "progression", quote: "nella piazza / W, A, L, K, E, R", problem: "preposition + article before a1-13" }, false) && !X.decisionFor("a1-12", { kind: "cast", quote: "nella piazza", problem: "Giulia's house" }, false),
    "a decision does not close a finding of another kind or with a quoted text it does not name");
  // A5: near copies and the facts a change takes away
  ok(/^drills\[0\]/.test(X.nearCopyOf(u, "drill", { q: "Tu ___ a Roma.", a: "sono", options: ["sono", "sei", "è"], en: "x" }, null, "drills", []) || "") && !X.nearCopyOf(u, "drill", { q: "Tu ___ a Roma con Marco?", a: "sei", options: ["sono", "sei", "è"], en: "x" }, null, "drills", []), "a drill one word from another with the same answer is a near copy; another sentence is not");
  ok(/^dialogue\.tf\[0\]/.test(X.nearCopyOf(u, "tf", ["Non ci vediamo giovedì.", false, "x", 0], null, "dialogue.tf", []) || ""), "a statement that is another's negation is a near copy");
  const fx = X.factsOf(u.dialogue.lines[0][1]), dep = X.dependentsOf(u, "dialogue.lines[0]", fx);
  ok(fx.some((f) => f.it === "giovedì") && fx.some((f) => f.it === "alle sei") && dep.map((d) => d.path).join() === "tasks[0]", "a changed line's facts (a day, a time) and the pieces elsewhere that quote them: " + JSON.stringify(dep));
  // A6: a transaction's formula words are known in the unit's everyday texts
  { const known = new Set("posta euro x".split(" ")), lex = { isKnown: (w) => known.has(w) }, v = { type: "ticket", title: "x", lines: ["Posta ordinaria: 2 euro"] };
    ok(N._internals.openWords(lex, "realia", v).join() === "ordinaria" && N._internals.openWords(lex, "realia", v, { phrases: [["", "Ordinaria, per favore."]] }).length === 0, "a formula word of the transaction is known in the everyday text"); }
  // A7: a drill counts for a point only when the form is its answer or among its options, and no solver said no
  const P = { id: "x.p1", anyOption: "^sei$" }, d1 = { q: "Io ___ a Roma.", a: "sono", options: ["sono", "sei", "è"] };
  ok(COV.onPoint(d1, P) && !COV.onPoint({ q: "Io ___ a Roma.", a: "sono", options: ["sono", "ho", "è"] }, P) && !COV.onPoint(d1, P, { [COV.drillSig(d1)]: { "x.p1": "no" } }), "point rules: in the options counts, only in the sentence does not, a solver's no does not");
  ok(COV.onPoint({ q: "La ___ è lunga.", a: "lezione", options: ["lezione", "lezioni"] }, { near: "\\p{L}+zion[ei]", answerNot: "zion[ei]$" }) === false && COV.onPoint({ q: "___ lezione è lunga.", a: "La", options: ["La", "Il"] }, { near: "\\p{L}+zion[ei]", answerNot: "zion[ei]$" }), "near: the gap beside the noun, the noun itself not the answer");
  { const g = COV.pointGaps({ id: "a1-10", drills: ["devo", "devi", "deve", "dobbiamo", "devo", "devi"].map((a) => ({ q: "Io ___ andare.", a, options: [a, "posso"] })) }, { points: { list: [{ id: "a1-10.p9", unit: "a1-10", section: 1, label: "dovere", min: 6, answer: "^dev|^dobb|^dov", cover: ["^dovete$", "^devono$"] }] } });
    ok(g.length === 1 && g[0].parts.join() === "^dovete$,^devono$", "cover: every person of the point needs a drill: " + JSON.stringify(g)); }
  // A4: the sweep finds the level-read findings whose quoted text is still in the staged file
  { const sw = FX.sweepOf(L.loadFile(path.join(root, "content/next/a1.js")), F("levelread"), F("fix")), x = sw.find((y) => /part1:a1-01:0$/.test(y.key));
    ok(x && x.present && x.where.some((w) => w.at.includes("tasks[0]")) && x.item && x.item.status === "open", "the sweep: a finding still quoted in the file, with where and the item that answers for it: " + JSON.stringify(x)); }
  must(run("fix", "sweep"), "fix sweep");
  ok(/level read: \d+ findings, \d+ still quoted/.test(coverage().stdout), "coverage prints the sweep's count");
  // B8: the spare names keep the facts of their first use
  { const C = require(path.join(REPO, "tools/content/cast.js")), mod = { units: [{ id: "a1-02", drills: [{ q: "Roberto è ___, di Boston.", a: "americano", options: ["americano"], en: "Roberto is American, from Boston." }, { q: "Roberto è ___, di Roma.", a: "italiano", options: ["italiano"], en: "Roberto is Italian, from Rome." }] }] };
    const cast = { people: {}, free: ["Roberto"], cities: ["Boston", "Roma"], citiesEn: { Rome: "Roma" } }, t = C.spareTable(mod, cast);
    ok(t.Roberto && t.Roberto.facts.from[0] === "Boston", "cast spare: a spare name's city from its first use: " + JSON.stringify(t));
    const l = C.castCheck(mod, C.withSpare(Object.assign({}, cast, { spare: t })));
    ok(l.some((c) => c.path === "drills[1]" && /Roberto/.test(c.detail)), "the cast check holds a spare name to its first use: " + JSON.stringify(l)); }
  // B6: an exam task near a unit's task
  ok(N._internals.examNear("Write an e-mail to a friend inviting them to your birthday party: the day, the place, the time.", "Write an e-mail to a friend: invite them to your birthday party, with the day, the place and the time.") && !N._internals.examNear("Write an e-mail to a friend inviting them to your birthday party.", "Talk about your family."), "an exam task that repeats a unit's task is found"); }

/* ---------------------------------------------------------------- fix-step rules of 2026-12-11 (pure functions) */
{ const FX = require(path.join(REPO, "tools/content/fix.js"))._internals, COV = require(path.join(REPO, "tools/coverage.js")), C = require(path.join(REPO, "tools/content/cast.js"));
  // 1. Unicode word boundaries: \b next to an accented letter
  ok(COV.uniRe("\\b(qui|lì|qua|là)\\b", "i").test("Il libro è lì.") && !COV.uniRe("\\blì\\b", "i").test("lìbro"), "point patterns: \\b works beside accented letters");
  // 6. facts: digits and words are one fact; whole time expressions
  const tm = (x) => FX.factsOf(x).filter((f) => f.kind === "time"), tA = tm("Il treno parte alle 10."), tB = tm("Il treno parte alle dieci."), tC = tm("alle otto e dieci"), tD = tm("alle otto");
  ok(tA.length === 1 && tB.length === 1 && FX.sameFact(tA[0], tB[0]), "facts: alle 10 is alle dieci: " + JSON.stringify([tA, tB]));
  ok(tC.length === 1 && tD.length === 1 && !FX.sameFact(tC[0], tD[0]), "facts: alle otto e dieci is not alle otto: " + JSON.stringify([tC, tD]));
  ok(FX.pricesOf("4,50 euro e due euro").length >= 1, "facts: a price in digits");
  // 3. a form's fields are compared as one piece
  const uF = { realia: [{ type: "form", fields: [["Nome", "Pablo"], ["Nazionalità", "spagnolo"]] }] };
  ok(FX.presentIn(uF, "realia[0].fields", "form", [["Nome", "Pablo"], ["Nazionalità", "spagnolo"]]), "presentIn: the form's fields as one piece");
  // 5. a table's tcols and verb travel with its replacement
  const uT = { grammar: [{ h: "x", tcols: "sie", verb: ["essere"], table: [["io", "sono", "I am"]] }] };
  const fo = FX.foldTableParts([{ id: "w1", action: "replace", path: "grammar[0].table", new: [["io", "ho", "I have"]] }, { id: "w1", action: "replace", path: "grammar[0].verb", new: ["avere"] }, { id: "w1", action: "replace", path: "grammar[0].tcols", new: "sie" }], uT);
  ok(fo.length === 1 && fo[0].new.verb[0] === "avere" && fo[0].new.tcols === "sie", "a table's verb and tcols fold into its replacement: " + JSON.stringify(fo));
  const uT2 = FX.applyAll(uT, [{ action: "replace", path: "grammar[0].table", kind: "table", new: fo[0].new }]);
  ok(uT2.grammar[0].verb[0] === "avere" && uT2.grammar[0].table[0][1] === "ho", "the table, its verb and tcols are replaced together");
  // 13. typed: false drops base and also
  ok(!("base" in FX.untyped({ q: "x", a: "y", typed: false, base: "y", also: ["z"] })), "typed false: base and also go");
  // 17. a restore keeps the text's order runs
  const uR = { dialogue: { title: "t", setting: "s", lines: [["A", "a", ""], ["B", "b", ""], ["A", "c", ""], ["B", "d", ""], ["A", "e", ""]], order: [[0, 3]], questions: [] } };
  const uR2 = FX.applyAll(uR, [{ action: "restore", path: "dialogue", kind: "text", new: { title: "t", setting: "s", lines: uR.dialogue.lines }, deps: [{ restored: true, item: { q: "q?", options: ["a", "b"], a: 0 } }] }]);
  ok(JSON.stringify(uR2.dialogue.order) === "[[0,3]]" && uR2.dialogue.questions.length === 1, "a restore keeps the order runs and brings back its questions: " + JSON.stringify(uR2.dialogue));
  // 2. items naming the same piece are one item, the others aliases
  const uG = { drills: [{ q: "Lui ___ qui.", a: "è", options: ["è", "sei"], en: "He is here." }] };
  const its = [{ id: "a1-01.w01", key: "k1", kind: "replace", status: "open", severity: "should", finding: [{ problem: "p1", quote: "Lui ___ qui." }], targets: [{ path: "drills[0]" }] }, { id: "a1-01.w02", key: "k2", kind: "replace", status: "open", severity: "must", finding: [{ problem: "p2", quote: "Lui ___ qui." }], targets: [{ path: "drills[0]" }] }];
  FX.groupItems(uG, its);
  ok(its[0].status === "open" && (its[0].aliases || []).includes("a1-01.w02") && its[1].status === "grouped" && its[1].groupedInto === "a1-01.w01" && its[0].severity === "must" && its[0].finding.length === 2, "two items on one piece: one item with both findings, the other its alias: " + JSON.stringify(its));
  // an item on an exercise of a text and an item on the text are one item (a2-01.w20 on listen[0].questions[1], w22 on
  // listen[0]); grouped again later (prepare), a primary keeps its aliases and brings its own
  const uL = { listen: [{ text: "Giovedì viene un tecnico.", questions: [{ q: "Chi viene?", options: ["a", "b", "c"], a: 0 }, { q: "Quando si possono mettere in cortile?", options: ["a", "b", "c"], a: 0 }] }] };
  const itL = [{ id: "a2-01.w20", key: "k20", kind: "replace", status: "open", finding: [{ problem: "si + plural", quote: "Quando si possono mettere in cortile?" }], targets: [{ path: "listen[0].questions[1]" }], aliases: ["a2-01.w30"] },
    { id: "a2-01.w22", key: "k22", kind: "replace", status: "open", finding: [{ problem: "the monologue", quote: null }], targets: [{ path: "listen[0]" }], aliases: ["a2-01.w31"] },
    { id: "a2-01.w30", key: "k30", kind: "replace", status: "grouped", groupedInto: "a2-01.w20", finding: [], targets: [] }, { id: "a2-01.w31", key: "k31", kind: "replace", status: "grouped", groupedInto: "a2-01.w22", finding: [], targets: [] }];
  FX.groupItems(uL, itL);
  ok(itL[1].status === "grouped" && itL[1].groupedInto === "a2-01.w20" && JSON.stringify(itL[0].aliases.slice().sort()) === JSON.stringify(["a2-01.w22", "a2-01.w30", "a2-01.w31"]) && itL[3].groupedInto === "a2-01.w20" && itL[0].targets.some((t) => t.path === "listen[0]"),
    "an item on a question and an item on its text are one item; aliases are kept and follow: " + JSON.stringify(itL));
  // groups of changes are by text (a2-01 r2): the reading with its exercises (another item's question on it too); the
  // transaction with a task that quotes its lines; two texts tied by a fact; the role-play's parts; an item that asks for one
  // answer; a resolved with the text of the piece holding its quote
  const gT = FX.groupsOf([{ seq: 0, id: "w3", path: "reading", kind: "text", action: "replace" }, { seq: 1, id: "w3", path: "reading.tf[5]", kind: "tf", action: "replace" },
    { seq: 2, id: "w3", path: "pratica.lines[2]", kind: "line", action: "replace" }, { seq: 3, id: "w3", path: "tasks[2]", kind: "task", action: "replace", tiedTo: ["pratica"] },
    { seq: 4, id: "w13", path: "reading.questions[5]", kind: "question", action: "replace" }, { seq: 5, id: "w3", path: "dialogue.lines[2]", kind: "line", action: "replace", ties: ["realia[1]"] },
    { seq: 6, id: "w3", path: "realia[1]", kind: "text", action: "replace" }, { seq: 7, id: "w22", path: "roleplay.scenario", kind: "scenario", action: "replace" }, { seq: 8, id: "w22", path: "roleplay.starter", kind: "starter", action: "replace" },
    { seq: 9, id: "w9", path: "drills[1]", kind: "drill", action: "replace", whole: true }, { seq: 10, id: "w9", path: "grammar[0].body", kind: "gbody", action: "replace", whole: true },
    { seq: 11, id: "w20", action: "resolved", resolve: { pieces: [{ path: "listen[0].questions[1]" }] } }, { seq: 12, id: "w22", path: "listen[0]", kind: "text", action: "replace" },
    { seq: 13, id: "w21", path: "tasks[5]", kind: "task", action: "replace" }, { seq: 14, id: "w21", path: "tasks[10]", kind: "task", action: "replace" }]).map((x) => x.map((y) => y.seq).sort((a, b) => a - b).join(",")).sort();
  ok(JSON.stringify(gT) === JSON.stringify(["0,1,4", "11,12", "13", "14", "2,3", "5,6", "7,8", "9,10"]), "groups by text: a text with its exercises and tied tasks, facts, a task's parts, a whole item, a resolved with its text; other tasks alone: " + JSON.stringify(gT));
  const uQ = { pratica: { lines: [["Operatore", "Nome, cognome e codice fiscale, per favore.", "x"]] }, reading: { text: "Oggi piove molto a Cagliari. Domani no." } };
  ok(JSON.stringify(FX.textsQuotedBy([uQ], { t: "sort", items: [["Nome, cognome e codice fiscale, per favore.", 0], ["Ciao.", 1]] })) === '["pratica"]' && JSON.stringify(FX.textsQuotedBy([uQ], { t: "transform", from: "Oggi piove molto a Cagliari." })) === '["reading"]' &&
    JSON.stringify(FX.textsQuotedBy([uQ], { t: "match", about: "realia 1", pairs: [] })) === '["realia[1]"]' && !FX.textsQuotedBy([uQ], { t: "transform", from: "Ho dovuto aspettare." }).length, "a task is tied to the text whose lines it quotes, or that its `about` names");
  // an item with some groups accepted and others refused is accepted in part, with what is still to do
  { const Wp = { items: [{ id: "u.w03", status: "open", kind: "replace", finding: [], targets: [], history: [] }] }, res = { accepted: [{ seq: 0, id: "u.w03", action: "replace", path: "reading", kind: "text" }], refused: [{ change: { seq: 1, id: "u.w03", action: "replace", path: "tasks[2]", kind: "task" }, why: ["solvers: s2: unsure of entry 4"] }] };
    FX.settleItems(Wp, res, {}, 2, "u", new Map(Wp.items.map((y) => [y.id, y])));
    const y = Wp.items[0]; ok(y.status === "accepted" && y.accepted.part && y.partial.todo[0].path === "tasks[2]" && /unsure of entry 4/.test(y.partial.todo[0].why.join()) && /^accepted in part/.test(y.history[0].result), "accepted in part: what went in waits for the merge, what is still to do is kept with why: " + JSON.stringify(y)); }
  // the readers of a `resolved` see the unit as this round's changes leave it: a quote another change took away is said gone
  { const P = FX.readPieces({ listen: [{ text: "t", questions: [{ q: "Chi viene?" }, { q: "Perché viene un tecnico?" }] }] }, { changes: [{ seq: 3, action: "resolved", why: "w22 replaces it", resolve: { quotes: ["Quando si possono mettere in cortile?"], findings: [{ problem: "si + plural", quote: "Quando si possono mettere in cortile?" }], pieces: [{ path: "listen[0].questions[1]", value: { q: "Quando si possono mettere in cortile?" } }] } }] });
    const sh = (P["fixresolved:c003"] || {}).shown || ""; ok(/no longer in the unit/.test(sh) && /Perché viene un tecnico/.test(sh) && !/`: [^\n]*si possono/.test(sh), "a resolved is shown on the unit after the round's changes (a quote gone is said so): " + sh); }
  // a sort entry one solver is unsure of: the reason names the entry, for the writer
  { const why = N._internals.judgeView({ view: "sort", item: { t: "sort", bins: ["the operator", "Ingrid"], items: [["Vuole attivare il gas?", 0], ["Un attimo, per favore.", 1]] } }, { bins: { 1: 1, 2: 2 }, unsure: [2] }, "s2", "x");
    ok(why.length === 1 && /unsure of entry 2 "Un attimo, per favore\." \(the key puts it in "Ingrid"\)/.test(why[0]) && /replace that entry/.test(why[0]), "an unsure sort entry is named by its text: " + JSON.stringify(why)); }
  ok(/unsure of entry 4 "Un attimo, per favore\." \(the key puts it in "Ingrid"\)/.test(FX.unsureNamed({ kind: "task", new: { t: "sort", bins: ["the operator", "Ingrid"], items: [["a", 0], ["b", 1], ["c", 0], ["Un attimo, per favore.", 1]] } }, "solvers: s2: unsure of 4")), "a reason recorded as \"unsure of 4\" is said with the entry's text");
  // owner rulings: close, open with the ruling
  const y1 = { key: "read:part2:a1-08:10", status: "decide", finding: [{ problem: "p" }], targets: [], history: [] }; FX.ownerRule("a1-08", y1, {});
  const y2 = { key: "read:part6:a1-04:1", status: "decide", finding: [{ problem: "p" }], targets: [{ path: "reading" }], history: [] }; FX.ownerRule("a1-04", y2, {});
  ok(y1.status === "closed" && /Vi aspettiamo/.test(y1.closed) && y2.status === "open" && y2.finding.some((f) => f.kind === "decision" && /per lui/.test(f.problem)), "owner rulings close or open with the ruling: " + JSON.stringify([y1, y2]));
  // 14. the identity table: majority, first use breaking ties; the gate refuses a clash; 18. a form's gender
  const modI = { units: [{ id: "a1-02", drills: [{ q: "Roberto è ___, di Boston.", a: "americano", options: ["americano"], en: "Roberto is American, from Boston." }, { q: "Roberto è ___.", a: "americano", options: ["americano"], en: "Roberto is American." }, { q: "Roberto è ___.", a: "spagnolo", options: ["spagnolo"], en: "Roberto is Spanish." }] }] };
  const castI = { people: {}, free: ["Roberto"], cities: ["Boston", "Madrid"], citiesEn: {}, countries: [] }, T = C.identityTable(modI, castI);
  ok(T.names.Roberto && T.names.Roberto.nationalityEn === "American" && T.names.Roberto.from === "Boston", "identities: the majority wins: " + JSON.stringify(T));
  const sheet = C.withSpare(Object.assign({}, castI, { identities: T }));
  ok(C.pieceClashes(sheet, "drill", null, { q: "Roberto è ___.", a: "spagnolo", options: ["spagnolo"], en: "Roberto is Spanish." }).length > 0 && !C.pieceClashes(sheet, "drill", null, { q: "Roberto è ___.", a: "americano", options: ["americano"], en: "Roberto is American." }).length, "identities: a clash is refused, an agreeing sentence passes");
  const castP = { people: { Pablo: { sex: "m", full: "Pablo García" } }, free: [], cities: [], citiesEn: {}, countries: [] };
  ok(C.formGender(castP, { fields: [["Nome", "Pablo"], ["Nazionalità", "spagnolo", ["spagnola"]]] }).length === 1 && !C.formGender(castP, { fields: [["Nome", "Pablo"], ["Nazionalità", "spagnolo"]] }).length, "a form's accepted answers agree in gender with its person");
  // 16. every alternative a point's label names is the answer twice
  const P17 = { id: "a1-11.p17", unit: "a1-11", section: 3, label: "qui and lì", match: "\\b(qui|lì|qua|là)\\b", anyOption: "^(qui|lì|qua|là)$", min: 2 };
  ok(JSON.stringify(COV.alternativesOf(P17)) === JSON.stringify(["qui", "lì"]), "a point's alternatives from its label: " + JSON.stringify(COV.alternativesOf(P17)));
  const uP = { id: "a1-11", drills: [1, 2, 3].map((i) => ({ g: 2, q: "Il libro è ___ " + i + ".", a: "qui", options: ["qui", "lì"], en: "x" })) };
  const gp = COV.pointGaps(uP, { points: { list: [P17] } }, {});
  ok(gp.length === 1 && gp[0].parts.some((x) => /^lì/.test(x)) && gp[0].want === 5, "a point keyed on one alternative only still wants the other twice: " + JSON.stringify(gp));
  // 15. a new drill near a vocabulary example, a line, or another drill with another answer
  const uN = { vocab: [["il gatto", "the cat", "Il gatto è in giardino con Tom.", "The cat is in the garden with Tom."]], grammar: [], phrases: [], dialogue: { lines: [["Emma", "Ciao Tom, sei a Bologna oggi?", ""]] }, drills: [{ q: "Io ___ a Roma con Paola e Luigi.", a: "sono", options: ["sono", "sei"], en: "x" }] };
  ok(/vocab\[0\]/.test(FX.nearCopyOf(uN, "drill", { q: "Il gatto è ___ giardino con Tom.", a: "in", options: ["in", "a"], en: "x" }, null, "drills", []) || ""), "a drill that is a vocabulary example with a gap is a near copy");
  ok(/dialogue\.lines\[0\]/.test(FX.nearCopyOf(uN, "drill", { q: "Ciao Tom, ___ a Bologna oggi?", a: "sei", options: ["sei", "sono"], en: "x" }, null, "drills", []) || ""), "a drill that gives away a line is a near copy");
  ok(/drills\[0\]/.test(FX.nearCopyOf(uN, "drill", { q: "Io sono a ___ con Paola e Luigi.", a: "Roma", options: ["Roma", "Bologna"], en: "x" }, null, "drills", []) || ""), "a drill that is another drill's sentence with another gap is a near copy");
  // 19. an exam task on a unit's topic with a near model sentence
  const ut = [{ at: "a1-06 writing", prompt: "Describe one relative or friend: who they are, what they look like.", model: "La mia amica si chiama Chiara. È molto allegra e gentile." }];
  ok(N._internals.examRepeat({ prompt: "Talk about a good friend.", model: "Il mio amico si chiama Luca. È bassa e mora, ed è molto allegra e gentile." }, ut) && !N._internals.examRepeat({ prompt: "Talk about your town.", model: "La mia città è piccola e bella." }, ut), "an exam task on a unit's topic with a near model sentence is a repeat");
}

/* ---------------------------------------------------------------- tool repairs of the fourth fix pass (2026-12-11) */
{ const FX = require(path.join(REPO, "tools/content/fix.js"))._internals;
  // 1. a `resolved` quote stays resolved while the pieces holding it are what they were; a change of one brings it back
  const uR = { drills: [], phrases: [["Il gatto è in giardino oggi.", "x"], ["Ciao, il cane è qui.", "y"]], realia: [{ type: "notice", title: "Classe A1 - Aula 3", lines: ["Lezione"], tf: [["La classe A1 è nell'aula 3.", true, "x", "Classe A1 - Aula 3"]] }] };
  const itR = { id: "a1-01.w04", kind: "replace", finding: [{ kind: "spec", quote: "Il gatto è in giardino oggi.", problem: "x" }], targets: [{ path: "phrases[0]", kind: "phrase", old: ["Il gatto è in giardino oggi.", "x"] }], history: [] };
  itR.resolved = FX.resolvedRecord(uR, ["Il gatto è in giardino oggi."]);
  ok(FX.resolvedHolds(uR, itR, "Il gatto è in giardino oggi.") && !FX.remainsOf(uR, itR, { list: [] }).length, "a resolved quote holds while its piece is unchanged, and the item is done: " + JSON.stringify(FX.remainsOf(uR, itR, { list: [] })));
  const uR2 = JSON.parse(JSON.stringify(uR)); uR2.phrases[0][1] = "changed";
  ok(!FX.resolvedHolds(uR2, itR, "Il gatto è in giardino oggi.") && FX.remainsOf(uR2, itR, { list: [] }).length === 1, "the piece holding a resolved quote changed: the quote counts again");
  // 5. per quote: only the quotes resolved are left out
  const itQ = { id: "a1-02.w06", kind: "replace", finding: [{ kind: "spec", quote: "Il gatto è in giardino oggi. / Ciao, il cane è qui.", problem: "x" }], targets: [], history: [], resolved: FX.resolvedRecord(uR, ["Ciao, il cane è qui."]) };
  ok(JSON.stringify(FX.quotePieces(uR, itQ)) === JSON.stringify([{ path: "phrases[0]", q: "Il gatto è in giardino oggi." }]), "a quote resolved alone leaves the item's other quote: " + JSON.stringify(FX.quotePieces(uR, itQ)));
  // 2. every piece holding a quoted text is one of the item's pieces, wherever it is
  const itP = { finding: [{ quote: "Classe A1 - Aula 3", problem: "x" }] };
  ok(JSON.stringify(FX.quotePieces(uR, itP).map((x) => x.path)) === JSON.stringify(["realia[0]", "realia[0].tf[0]"]), "a quote is found over the whole unit: " + JSON.stringify(FX.quotePieces(uR, itP)));
  // 4. an item whose quotes are all gone is done, though a piece it names is still as found; a quote that is context for an
  // addition still there keeps the piece to change
  const uA = { grammar: [{ h: "x", body: "Prendere gives prendo, prendi, prende today.", examples: [] }] };
  const itA = { id: "w23", kind: "replace", finding: [{ kind: "unresolved", quote: "Dormire gives dormo, dormi, dorme today.", problem: "x", fix: "Add a sentence" }], targets: [{ path: "grammar[0].body", kind: "gbody", old: uA.grammar[0].body }], history: [] };
  ok(!FX.remainsOf(uA, itA, { list: [] }).length, "all quotes gone: done, whatever piece is still as found");
  itA.finding[0].quote = "Prendere gives prendo, prendi, prende today.";
  ok(/still as the finding found it/.test(FX.remainsOf(uA, itA, { list: [] }).join()), "an addition's context quote still there with its piece unchanged: not done");
  // 3. English instructions are pieces of their own (no Italian word check)
  ok(FX.piecePath("roleplay.scenario") === "roleplay.scenario" && FX.kindOf("roleplay.scenario") === "scenario" && FX.piecePath("writing2.prompt") === "writing2.prompt" && FX.kindOf("writing2.prompt") === "prompt" && FX.piecePath("roleplay.starter") === "roleplay.starter", "a role-play's scenario and a task's prompt are English pieces");
  // 6. a phone number shown in a form's source and its field is one use
  const units6 = [{ id: "a1-05", pratica: { lines: [["Emma", "Il mio numero è 333 555 0147."]] } }];
  ok(!FX.phoneClashes(units6, { forms: [{ source: "Il mio numero è 348 555 0191.", fields: [["Telefono", "348 555 0191"]] }] }).length && FX.phoneClashes(units6, { forms: [{ source: "333 555 0147" }] }).length === 1, "a number in a form's source and field counts once; a unit's number is a clash");
  // 10. a line moved within a text in one answer is no repeat of the copy it replaces
  const u10 = { vocab: [], grammar: [], phrases: [], drills: [], pratica: { lines: [["B", "Grazie. Ecco il passaporto e la Sua tessera.", "x"], ["E", "Sì, ecco il passaporto.", "y"], ["B", "Prego, arrivederci.", "z"]] } };
  const h10 = FX.hereSentences(u10, "pratica.lines[1]", new Set(["pratica.lines[0]", "pratica.lines[1]"]), N._internals.sentencesOfUnit), h10b = FX.hereSentences(u10, "pratica.lines[1]", new Set(), N._internals.sentencesOfUnit);
  ok(!h10.has(L.norm("Ecco il passaporto e la Sua tessera.")) && h10b.has(L.norm("Ecco il passaporto e la Sua tessera.")), "the pieces replaced in the same answer are not 'already in this unit'");
  // rulings: aprire's present is a1-09's; owner items close or carry paths
  const yA = { key: "present:aprire", status: "open", finding: [{ problem: "p" }], targets: [], history: [] }; FX.ownerRule("a1-07", yA, {});
  const yD = { key: "read:part6:a1-20:2", status: "open", finding: [{ problem: "p" }], targets: [{ path: "writing2.model", old: "x" }], history: [] }; FX.ownerRule("a1-20", yD, { writing2: { prompt: "p", model: "m" } });
  ok(yA.status === "closed" && yD.targets.map((t) => t.path).join() === "writing2.model,writing2.prompt" && yD.ownerPaths, "the owner's rulings: a1-07's aprire item closed; a ruling's paths join the item's pieces once: " + JSON.stringify([yA.status, yD.targets]));
  ok(FX.OWNER_ITEMS.a1["a1-17"] && FX.OWNER_ITEMS.a1["a1-13"][0].also.length, "new owner items with their quotes");
  // a quoted line ["Speaker", "Italian"]: the speaker's name is no quoted text
  ok(JSON.stringify(FX.quoteFrags({ quote: JSON.stringify(["Bibliotecario", "Grazie. Ecco il passaporto e la Sua tessera."]) })) === JSON.stringify(["Grazie. Ecco il passaporto e la Sua tessera."]), "a speaker's name in a quoted line is not a quoted text");
  // a line moved up in the same answer as the drop of its old place is in the file
  const uM = { pratica: { lines: [["B", "Grazie. Ecco la Sua tessera.", "x"], ["E", "Grazie, arrivederci!", "y"]] } }, itM = { id: "m1", history: [{ round: 3, result: "accepted" }] };
  const ctxM = { list: [{ id: "m1", round: 3, seq: 0, action: "replace", path: "pratica.lines[0]", kind: "line", new: ["B", "Grazie. Ecco la Sua tessera.", "x"] }, { id: "m1", round: 3, seq: 1, action: "drop", path: "pratica.lines[2]", kind: "line", old: ["B", "Grazie. Ecco la Sua tessera.", "x"] }] };
  ok(!FX.missingChanges(uM, itM, ctxM).length, "a drop whose line moved within the same answer is not 'still there': " + JSON.stringify(FX.missingChanges(uM, itM, ctxM)));
  const uMC = { dialogue: { lines: [["C", "Oggi abbiamo la pasta al pomodoro.", "x"]], questions: [] } }, itMC = { id: "r1", history: [{ round: 4, result: "accepted" }, { round: 9, result: "accepted" }, { round: 12, result: "accepted" }] };
  const ctxMC = { list: [{ id: "r1", round: 4, seq: 0, action: "replace", path: "dialogue.questions[2]", kind: "question", new: { q: "What dishes?", options: ["a", "b", "c"], a: 0 } },
    { id: "r1", round: 9, seq: 0, action: "restore", path: "dialogue", kind: "text", new: { lines: [["C", "Oggi abbiamo la pasta al formaggio.", "x"]] } },
    { id: "r1", round: 12, seq: 0, action: "replace", path: "dialogue.lines[0]", kind: "line", old: ["C", "Oggi abbiamo la pasta al formaggio.", "x"], new: ["C", "Oggi abbiamo la pasta al pomodoro.", "x"] }] };
  ok(!FX.missingChanges(uMC, itMC, ctxMC).length, "a change replaced by a later change of the piece that holds it, or of a piece inside it, is not missing: " + JSON.stringify(FX.missingChanges(uMC, itMC, ctxMC)));
  ctxMC.list.pop(); ok(FX.missingChanges(uMC, itMC, ctxMC).length === 1, "without the later line change the restored text is missing");
  // a bare bracket after a named list takes its name: "drills[51] (and [47]-[50])"
  ok(FX.parseWhere("drills[51] (and [47]-[50])").join() === "drills[51],drills[47],drills[48],drills[49],drills[50]", "a bare bracket range after a named list: " + FX.parseWhere("drills[51] (and [47]-[50])"));
  // an item on the spare names' identities (its own finding, or a grouped one's)
  ok(FX.spareItem({ id: "a", key: "read:x", finding: [{ kind: "consistency" }] }, { items: [{ groupedInto: "a", finding: [{ kind: "cast (identity)" }] }] }) && !FX.spareItem({ id: "b", key: "read:y", finding: [{ kind: "italian" }] }, { items: [] }), "an item is on the spare names when it or a grouped item has an identity finding"); }
// a word holds a letter or a digit: a dash between a signature and its text is no word (validate.js and the tools agree)
{ const t = "Chiara, Roma - Un albergo bello. Roberto, Germania - Una camera piccola.";
  ok(require(path.join(REPO, "tools/content/fix.js"))._internals.wc(t) === 10, "a lone dash is no word"); }
// 7, 8. the spare names of cast.json are proper names everywhere; the chunks the owner allows are known in their unit
{ const cdir = fs.mkdtempSync(path.join(os.tmpdir(), "cast-")); put(path.join(cdir, "cast.json"), { free: ["Paola"], identities: { names: { Lorenzo: { surname: "Neri" } }, unused: ["Matteo", "Valentina"] } });
  const S7 = { readme: "## 2. x\n\nPaola.\n\n## 4. y\n\n## 7. Decisions\n\n- Allowed: `al mese` is a fixed chunk of a1-08 (prices per month); `cuocere` is a headword of a1-14.\n- Preposition + article in a1-01 to a1-05: the forms (`al bar`) are fixed chunks there.\n- `zzz` is not a chunk of a1-08.\n", old: {}, specs: cdir,
    md: (id) => (id === "a1-12" ? "## Progression\n\n- Fixed formulas and chunks: `Senta, scusi` and `al semaforo`.\n" : "## Progression\n\n- nothing.\n") };
  const nm = N._internals.castNames(S7), cw = (id) => N._internals.chunkWords(S7, id);
  ok(["Matteo", "Valentina", "Lorenzo", "Neri", "Paola"].every((n) => nm.has(n)), "cast.json's spare names (identities, unused, free) are known proper names: " + [...nm].join(","));
  ok(cw("a1-08").includes("mese") && !cw("a1-08").includes("cuocere") && !cw("a1-08").includes("zzz") && cw("a1-03").includes("bar") && !cw("a1-07").includes("bar") && cw("a1-12").includes("semaforo"), "the owner's chunks are known words of their unit only: " + JSON.stringify([cw("a1-08"), cw("a1-03"), cw("a1-12")]));
  fs.rmSync(cdir, { recursive: true, force: true }); }

/* ---------------------------------------------------------------- tool changes of the fifth fix pass (2026-12-11) */
{ const COV = require(path.join(REPO, "tools/coverage.js")), FX = require(path.join(REPO, "tools/content/fix.js"))._internals, C = require(path.join(REPO, "tools/content/cast.js"));
  // a run of words a grammar point matches is never "overused": six drills on "Da quanto (tempo)?" all say "da quanto tempo"
  { const pr = N._internals.pointRun({ targets: { points: { list: [{ id: "a1-16.p9", unit: "a1-16", section: 2, label: "Da quanto", min: 6, match: "\\bda quanto\\b", answer: "^da$" }] } } }, "a1-16");
    ok(pr("da quanto tempo") && !pr("quanto tempo aspetti") && !N._internals.pointRun({ targets: { points: { list: [] } } }, "a1-16")("da quanto tempo"), "pointRun: the unit's point matches decide");
    const src = fs.readFileSync(path.join(REPO, "tools/content/lib.js"), "utf8");
    ok(/\(props\.get\(k\) \|\| 0\) >= PROPS && !\(ctx\.freeRun && ctx\.freeRun\(tg\.get\(k\)\)\)/.test(src), "the gate's overuse rule leaves ctx.freeRun runs alone"); }
  // a point names its alternatives (words, or { name, answer }); "un" is not "un'"
  ok(COV.answeredWith({ a: "un" }, "un") && !COV.answeredWith({ a: "un'" }, "un") && COV.answeredWith({ a: "un'" }, "un'") && !COV.answeredWith({ a: "uno" }, "un"), "an alternative is the answer's word: un is not un' or uno");
  const Pu = { id: "a1-03.p9", unit: "a1-03", section: 2, label: "un, uno, una, un'", min: 4, answer: "^(un|uno|una|un')$", otherOption: "^(un|uno|una|un')$", alternatives: ["un", "uno", "una", "un'"] };
  ok(JSON.stringify(COV.alternativesOf(Pu)) === JSON.stringify(["un", "uno", "una", "un'"]), "a point's own alternatives win over its label");
  const dU = (a) => ({ g: 1, q: "Vorrei ___ cosa.", a, options: ["un", "uno", "una", "un'"].filter((x) => x !== a).slice(0, 2).concat([a]), en: "x" });
  const gU = COV.pointGaps({ id: "a1-03", drills: ["un", "un", "una", "una", "un'", "un'", "uno"].map(dU) }, { points: { list: [Pu] } }, {});
  ok(gU.length === 1 && gU[0].parts.join() === "uno (1 of 2)", "each alternative the answer of two drills: " + JSON.stringify(gU));
  const Pl = { id: "a1-15.p9", unit: "a1-15", section: 3, label: "lo, la", min: 2, flags: "u", answer: "^(lo|la|Lo)$|(ar|er|ir)(lo|la)$", otherOption: "^(lo|la|Lo|La)$|(ar|er|ir)(lo|la)$", alternatives: [{ name: "lo", answer: "^[Ll]o$|(ar|er|ir)lo$" }, { name: "la", answer: "^la$|(ar|er|ir)la$" }] };
  const gL = COV.pointGaps({ id: "a1-15", drills: [{ q: "Posso ___?", a: "provarlo", options: ["provarlo", "provarla"], en: "x" }, { q: "Il libro? ___ prendo.", a: "Lo", options: ["Lo", "La"], en: "x" }, { q: "La gonna? ___ prendo.", a: "La", options: ["Lo", "La"], en: "x" }] }, { points: { list: [Pl] } }, {});
  ok(gL.length === 1 && gL[0].parts.join() === "la (0 of 2)" && gL[0].have === 2 && !gL[0].parts.some((x) => /^lo/.test(x)), "an alternative given as a pattern counts provarlo as lo; a case-sensitive point leaves out La: " + JSON.stringify(gL));
  // `next`: the gap is the preposition right before the means of transport; `nextNotNoun`: the adverb, not the adjective
  const Pt = { match: "\\b(in|con) (treno|metro)\\b", answer: "^(in|con)$", next: "^((il|la) ?)?(treno|metro)\\b" };
  ok(COV.onPoint({ q: "Vado ___ treno.", a: "in", options: ["in", "a"] }, Pt) && !COV.onPoint({ q: "Vado ___ Roma in treno.", a: "a", options: ["in", "a"] }, Pt), "next: only the gap before the means of transport");
  const Pm = { answer: "^(molto|poco)$", otherOption: "^(molt|poc)[aieo]$", nextNotNoun: true }, nouns = COV.nounsOf({ vocab: [["il sale", "salt"], ["la mela", "apple"], ["buono", "good"]] });
  ok(COV.onPoint({ q: "Sono ___ buoni.", a: "molto", options: ["molto", "molti"] }, Pm, null, { nouns }) && !COV.onPoint({ q: "Metto ___ sale.", a: "poco", options: ["poco", "poca"] }, Pm, null, { nouns }) && !COV.onPoint({ q: "Ho ___ mele.", a: "poco", options: ["poco", "poche"] }, Pm, null, { nouns }), "nextNotNoun: molto buoni counts, poco sale and a plural noun do not");
  // the cast check: a spare name's workplace goes with the job of its identity
  const castW = C.withSpare({ people: { Sara: { sex: "f", job: ["infermiera"], work: ["ospedale"] } }, free: [], cities: [], citiesEn: {}, countries: [], identities: { names: { Chiara: { sex: "f", job: ["modella", "modello"] }, Laura: { sex: "f", job: ["giornalista"] }, Carla: { sex: "f", job: ["dentista"] } } } });
  const cw = (q) => C.castCheck({ units: [{ id: "a1-16", drills: [{ q, a: "x", options: ["x"], en: "" }] }] }, castW).map((c) => c.person + " " + c.rule);
  ok(/Chiara b: workplace/.test(cw("Chiara lavora in questo bar ___ maggio.").join()) && /Laura b: workplace/.test(cw("Laura comincia a lavorare in ospedale ___ 2027.").join()) && !cw("Carla lavora in un ospedale ___ Bologna.").length && !cw("Sara lavora in ospedale ___ Bologna.").length,
    "a spare name working in a place that is another job is a clash (lavora in questo bar, lavorare in ospedale); a dentist in a hospital and a cast nurse are not");
  { const castG = C.withSpare({ people: {}, free: [], cities: ["Napoli", "Roma"], citiesEn: {}, countries: [], identities: { names: { Paola: { sex: "f", lives: ["Napoli"] } } } });
    const cg = (q) => C.castCheck({ units: [{ id: "a1-13", drills: [{ q, a: "x", options: ["x"], en: "" }] }] }, castG).map((c) => c.person + " " + c.rule);
    ok(!cg("Paola torna a Napoli ___ il pullman.").length && /Paola a: travels/.test(cg("Paola va a Napoli ___ il pullman.").join()), "tornare a the home city is going home, not a clash; andare there still is: " + cg("Paola va a Napoli ___ il pullman.")); }
  ok(FX.keptAfterMerge({ history: [{ round: 11, result: "accepted" }, { round: "merge", result: "merged, but not done: what the finding names is still there" }, { round: 12, result: "kept by the writer: fine alone" }] })
    && !FX.keptAfterMerge({ history: [{ round: 11, result: "kept by the writer: x" }, { round: "merge", result: "merged, but not done: x" }] }) && !FX.keptAfterMerge({ history: [{ round: 3, result: "kept by the writer: x" }] }),
    "a keep-only round after a merge that left the quote in place closes the finding in the sweep");
  { const dd = (q, a) => ({ q, a, options: [a, "x"], en: "" }), cu = { id: "a1-15", drills: [dd("Quanto costano questi ___?", "stivali"), dd("Quanto costano questi ___?", "pantaloni"), dd("Marco ___ a Roma.", "abita")] };
    const ci = FX.capItem(cu, 2);
    ok(ci.length === 1 && ci[0].key === "cap:drills" && ci[0].targets.map((t) => t.path).join() === "drills[0],drills[1]" && /drop 1 /.test(ci[0].finding[0].problem) && !FX.capItem(cu, 3).length,
      "a unit over the drill cap gets one item: drop, chosen among its near-duplicate drills: " + JSON.stringify(ci.map((x) => x.targets.map((t) => t.path)))); }
  { const su = { drills: [{ a: "questi" }, { a: "questi" }, { a: "abita" }] }, gaps = (v) => Math.max(0, 2 - v.drills.filter((d) => d.a === "questi").length);
    ok(FX.safeDrills(su, gaps).join() === "2" && FX.capItem({ drills: su.drills.map((d) => ({ q: "___", a: d.a, options: [d.a] })) }, 2, [2])[0].targets.map((t) => t.path).join() === "drills[2]",
      "only a drill whose loss opens no gap is offered for dropping or replacing at the cap"); }
  ok(/exAllow = allowOf\(S, "exam"\)/.test(fs.readFileSync(path.join(REPO, "tools/content/next.js"), "utf8")) && typeof N._internals.allowOf === "function", "the exam import takes the exam's own allow list (allow/exam.json)");
  ok(FX.undeferred([{ unit: "a1-16", quote: "Chiara lavora in banca." }, { unit: "a1-17", quote: "Laura è qui." }], { castCandidates: [{ unit: "a1-16", path: "drills[3]", quote: "Chiara lavora in banca." }] }).length === 1, "deferred clashes are found by unit and quote, wherever the piece moved");
  // a headword `ledger add` gave a merged unit is an addition; one the vocabulary has is not
  const Lg = { units: { "a1-03": { fields: [{ name: "money and paying", words: [{ it: "il conto", en: "bill", src: "kept" }, { it: "il centesimo", en: "cent", src: "added", why: "parity" }, { it: "il totale", en: "total", src: "added" }] }] } } };
  const la = FX.ledgerAdditions({ id: "a1-03", vocab: [["il totale", "total"]] }, Lg);
  ok(la.length === 1 && la[0].key === "required:il centesimo" && la[0].add.field === "money and paying" && la[0].add.list === "vocab", "a headword added to the ledger becomes a vocabulary addition: " + JSON.stringify(la));
  // the third check's findings are items of their own, with the owner's rulings by key; the exam's rulings name pieces
  ok(FX.OWN_ITEM_CHECKS.test("fixcheck8:a1-09:1") && !FX.OWN_ITEM_CHECKS.test("fixcheck6:a1-09:1"), "fixcheck7-9 findings are items of their own");
  { const P = [{ id: "p", unit: "a1-12", label: "sii and abbi", answer: "^(sii|abbi)$" }], d = (a, q) => ({ q: q + " ___ qui!", a, options: [a, "x", "y"], en: "e", g: 0 }), U = { id: "a1-12", vocab: [], drills: [d("abbi", "A,"), d("abbi", "B,"), d("sii", "C,"), d("sii", "D,"), d("sii", "E,")] };
    ok(/keeps the answer `abbi`/.test(FX.altLost(U, "drills[1]", d("abbiate", "F,"), P) || "") && FX.altLost(U, "drills[1]", d("abbi", "F,"), P) === null && FX.altLost(U, "drills[2]", d("abbi", "F,"), P) === null,
      "a drill replaced in place keeps an alternative its point needs twice (and may change one the point has to spare)"); }
  ok(FX.OWN_ITEM_CHECKS.test("fixcheck10:a1-14:0") && !FX.OWN_ITEM_CHECKS.test("fixcheck1:a1-14:0") && /dare da mangiare.*allowed/.test(FX.EXAM_RULINGS.a1["fixcheck10:exam:1"].close) && FX.OWNER.a1["a1-12|read:fixcheck10:a1-12:0"].close, "fixcheck10 findings are items of their own, with the exam's rulings (the owner's closures before the switch)");
  const yV = { key: "read:fixcheck7:a1-03:0", status: "open", finding: [{ problem: "p" }], targets: [{ path: "drills[59]", old: "x" }], history: [] }; FX.ownerRule("a1-03", yV, { grammar: [{}, {}, { body: "b" }], drills: [] });
  const yN = { key: "read:fixcheck9:a1-16:0", status: "open", finding: [{ problem: "p" }], targets: [], history: [] }; FX.ownerRule("a1-16", yN, {});
  ok(yV.targets.map((t) => t.path).join() === "drills[59],grammar[2].body" && /voglio/.test(yV.finding.slice(-1)[0].problem) && yN.status === "open" && /names task/.test(yN.finding.slice(-1)[0].problem), "the fifth pass's rulings: voglio's body sentence joins its item; the names once deferred are live items of the names task");
  const yW = { key: "read:fixcheck7:a1-03:0", status: "open", finding: [{ problem: "p" }], targets: [{ path: "drills[59]", old: "x" }], history: [], ownerPaths: true }; FX.ownerRule("a1-03", yW, { grammar: [{}, {}, { body: "b" }], drills: [] });
  ok(yW.targets.some((t) => t.path === "grammar[2].body"), "a ruling's paths come back while no round has worked on the item");
  ok(FX.EXAM_RULINGS.a1["fixcheck9:exam:2"].paths.length === 4 && /neighbour/.test(FX.EXAM_RULINGS.a1["fixcheck9:exam:1"].ruling), "the exam's rulings, with the pieces of the examiner's questions");
  // sixth pass: a later ruling replaces an earlier one's wording and the reader's suggestion; the exam's candidate is no cast name
  const yS = { key: "read:fixcheck8:a1-08:0", status: "open", suggestion: "bottle", finding: [{ kind: "progression", problem: "p", fix: "lines[8] -> bottle" }, { kind: "decision", problem: "owner, 2026-12-11 (ruling d): `serve / servono` old" }], targets: [], history: [] };
  FX.ownerRule("a1-08", yS, {}); FX.ownerRule("a1-08", yS, {});
  ok(!yS.suggestion && !yS.finding[0].fix && yS.finding.length === 2 && /need NOT say/.test(yS.finding[1].problem), "a later ruling supersedes the earlier ruling and the reader's suggestion, once: " + JSON.stringify(yS.finding));
  const exQ = { questions: [["Come ti chiami?", "What's your name?", "Mi chiamo Marie."], ["Di dove sei?", "Where are you from?", "Sono di Parigi."]], speaking: [{ model: "Marie è mia amica." }] };
  ok(FX.examHolding(exQ, FX.EXAM_OWNER_ITEMS.a1[0]).join() === "0" && !FX.examHolding({ questions: [["a", "b", "Mi chiamo Mariella."]] }, FX.EXAM_OWNER_ITEMS.a1[0]).length && /Sophie/.test(FX.EXAM_OWNER_ITEMS.a1[0].ruling),
    "the exam's candidate item opens on the examiner's questions that name Marie (whole word), not on the speaking models");
}

/* ---------------------------------------------------------------- a staged A2 after the published A1 */
// the pipeline made level-aware: A2's word check knows all of the published A1 (its words, endings and the imperative)
// and Le basi from a2-01, its own endings from the units that teach them; the originality list's `situations` reach only
// the whole-unit read; per-unit level-read files; the owner's A1 rulings stay A1's
{
  const t2 = path.join(tmp, "a2"), root2 = path.join(t2, "root"), flow2 = path.join(t2, "flow"), S2 = path.join(root2, "tools/content/specs/a2");
  fs.cpSync(path.join(REPO, "content/a1.js"), path.join(root2, "content/a1.js"));
  put(path.join(root2, "content/a2.js"), "ITALIANO.register(" + JSON.stringify({ level: "A2", title: "A2", blurb: "Old A2.", units: [{ id: "a2-01", title: "A2", subtitle: "A2", goals: ["One", "Two"],
    vocab: [["il criceto", "hamster", "Il criceto è qui.", "The hamster is here."]], grammar: [], phrases: [], dialogue: { title: "x", setting: "x", lines: [], questions: [] }, drills: [], roleplay: { scenario: "x", role: "x", starter: "x" }, culture: "x" }] }) + ");\n");
  fs.cpSync(path.join(REPO, "tools/content/specs/a1/basics-countries.json"), path.join(root2, "tools/content/specs/a1/basics-countries.json"));
  const ids = ["a2-01", "a2-02", "a2-03", "a2-04", "a2-05"];
  put(path.join(S2, "README.md"), "# Test specifications A2\n\n## 2. Rules that hold in every unit\n\n- People: Nora.\n\n## 3. Cast sheet\n\nNora.\n");
  put(path.join(S2, "targets.json"), { level: "A2", unitList: ids.map((id) => ({ id, title: id, sections: [], fields: [] })) });
  ids.forEach((id) => put(path.join(S2, id + ".md"), "# " + id + " · Test\n\n## Grammar\n\n### 1. Spec of " + id + "\n\n- new.\n"));
  put(path.join(S2, "cast.json"), { people: { Nora: { from: ["Cagliari"], lives: ["Cagliari"] } } });
  put(path.join(flow2, "ledger.json"), { units: Object.fromEntries(ids.map((id) => [id, { fields: [{ name: "f", words: id === "a2-01" ? [{ it: "il vicino", en: "neighbour" }] : [] }] }])) });
  put(path.join(root2, "tests/out/content/originality/a2.json"), { titles: ["Titolo vietato"], names: ["Zorro"], places: ["Hotel Fantasia"], situations: ["A scene to avoid: a lost umbrella at the opera, with the imperfetto"] });
  const a1u = L.loadFile(path.join(REPO, "content/a1.js")).units;
  put(path.join(root2, "content/next/a2.js"), "ITALIANO.register(" + JSON.stringify({ level: "A2", next: true, title: "A2", blurb: "Staged.", units: [Object.assign(L.clone(a1u[0]), { id: "a2-01" })] }) + ");\n");
  const BASE2 = ["--root", root2, "--flow", flow2, "--level", "a2", "--file", "content/next/a2.js"];
  const env = { argv: BASE2, pos: [], opt: (k, d) => { const i = BASE2.indexOf(k); return i >= 0 ? BASE2[i + 1] : d; }, ROOT: root2, REPO, readJson: J, write: put, fence: (t) => t, rel: (p) => p, listFiles: () => [] };
  const I = N._internals, S = I.setup(env), Lg = I.ledgerOf(S), un = (id, t) => I.unknownIn(I.lexFor(S, Lg, id, {}), t).join(",");
  ok(un("a2-01", "Ciao, il vicino ha parlato con la signora. Dammi il libro.") === "", "A2: the published A1 is known from a2-01 (words, participles, the imperative): " + un("a2-01", "Ciao, il vicino ha parlato con la signora. Dammi il libro."));
  ok(un("a2-01", "Il criceto.") === "criceto", "A2: today's A2, which the rebuild replaces, gives no known words");
  ok(un("a2-01", "Lunedì a mezzogiorno, a gennaio. Sono argentino. Elle, emme, chiocciola.") === "", "A2: Le basi (days, times, months, countries, letters) known from a2-01: " + un("a2-01", "Lunedì a mezzogiorno, a gennaio. Sono argentino. Elle, emme, chiocciola."));
  ok(un("a2-01", "Voglio parlargli.") === "parlargli" && un("a2-02", "Voglio parlargli.") === "" && un("a2-04", "Parlavamo sempre.") === "parlavamo" && un("a2-05", "Parlavamo sempre.") === "" && un("a2-05", "Parlerò domani.") === "parlerò",
    "A2: its own endings from the unit that teaches each (clitic a2-02, imperfetto a2-05, futuro later)");
  // A2's targets.json gives grammar headings only; the table, tcols and flags are read from the unit's specification,
  // for the core packet, the core gate and coverage.js alike (A1's targets.json carries them and wins)
  { const md = "# a2-09 · T\n\n## Grammar\n\n### 1. The future: regular forms\n\n- Status: new.\n" +
      "- Table, exactly these rows (`tcols: \"sii\"`, `verb: [\"parlare\", \"prendere\"]`; README section 7):\n\n" +
      "      io | parlerò | prenderò\n      tu | parlerai | prenderai\n\n- Example ideas (4): plans.\n\n" +
      "### 2. Combined pronouns\n\n- Table, exactly these rows, `thead: true` (row 0 is the heading; `tcols: \"ii\"` for the other rows):\n\n" +
      "      indirect | + lo / la\n      mi | me lo / me la\n\n### 3. Plurals\n\n- Table, exactly these rows (`tcols: \"iie\"`; `pairs: \"plural\"`, `beyond: true`):\n\n" +
      "      l'osso | le ossa | bone / bones\n\n### 4. No table\n\n- Status: new.\n\n## Lexical fields\n\n      not | a | row\n";
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), fake = (secs) => ({ T: () => ({ sections: secs }), md: () => md });
    const got = I.sectionsOf(fake([{ h: "The future: regular forms", lines: [5] }, { h: "Combined pronouns" }, { h: "Plurals" }, { h: "No table" }]), "a2-09").map(I.fixedSection);
    ok(same(got[0], { h: "The future: regular forms", table: [["io", "parlerò", "prenderò"], ["tu", "parlerai", "prenderai"]], tcols: "sii", verb: ["parlare", "prendere"] }), "A2 spec tables: rows, tcols and verb read from the .md: " + JSON.stringify(got[0]));
    ok(same(got[1], { h: "Combined pronouns", table: [["indirect", "+ lo / la"], ["mi", "me lo / me la"]], tcols: "ii", thead: true }), "A2 spec tables: thead after the parenthesis: " + JSON.stringify(got[1]));
    ok(same(got[2], { h: "Plurals", table: [["l'osso", "le ossa", "bone / bones"]], tcols: "iie", pairs: "plural", beyond: true }), "A2 spec tables: pairs and beyond: " + JSON.stringify(got[2]));
    ok(!(got[3].table || []).length && got[3].tcols === undefined, "A2 spec tables: a section without a Table bullet has no rows (none taken from a later part)");
    const a1sec = { h: "Kept", table: [["a", "b"]], tcols: "ie" };
    ok(I.sectionsOf(fake([a1sec]), "a2-09")[0] === a1sec, "targets.json's own table wins over the .md (A1, and a table a fix round wrote back)");
    ok(same(I.sectionsOf(fake([{ h: "Heading in targets" }]), "a2-09")[0].h, "Heading in targets"), "the heading stays targets.json's");
    // coverage.js compares the same parts
    const cov = path.join(t2, "cov"), u0 = a1u[0], g0 = u0.grammar[0];
    put(path.join(cov, "targets.json"), { level: "A2", unitList: [{ id: "a2-01", title: u0.title, sections: u0.grammar.map((g) => ({ h: g.h })), fields: [] }] });
    const tableMd = (g, cell) => "- Table, exactly these rows (`tcols: " + JSON.stringify(g.tcols) + "`" + (g.verb ? ", `verb: " + JSON.stringify(g.verb) + "`" : "") + (g.pairs ? ", `pairs: " + JSON.stringify(g.pairs) + "`" : "") + (g.beyond ? ", `beyond: true`" : "") + "):\n\n" + g.table.map((r, i) => "      " + (i === 0 && cell ? [cell].concat(r.slice(1)) : r).join(" | ")).join("\n") + "\n";
    const covRun = (cell) => { put(path.join(cov, "a2-01.md"), "# a2-01\n\n## Grammar\n\n" + u0.grammar.map((g, i) => "### " + (i + 1) + ". " + g.h + "\n\n" + tableMd(g, i === 0 ? cell : null)).join("\n") + "\n## Progression\n");
      return spawnSync(process.execPath, [path.join(REPO, "tools/coverage.js"), "a2", "--file", path.join(root2, "content/next/a2.js"), "--targets", path.join(cov, "targets.json"), "--flow", path.join(cov, "flow")], { encoding: "utf8" }).stdout; };
    const okRun = covRun(null), badRun = covRun("zzz");
    ok(typeof g0.tcols === "string" && !/table is not as specified|tcols is not as specified/.test(okRun) && /section 1 table is not as specified/.test(badRun) && !/section 2 table/.test(badRun),
      "coverage.js: a table copied from the .md passes, a changed cell does not: " + (okRun.match(/.*is not as specified.*/g) || []).join("; "));
  }
  { // lengths and numbers after A1: the level's dialogue and transaction lengths, and every spoken number in words
    const V = require(path.join(REPO, "tools/validate.js")), base = a1u.find((u) => u.pratica).pratica, p12 = L.clone(base);
    while (p12.lines.length < 12) p12.lines.push([p12.lines[p12.lines.length - 2][0], "Va bene, grazie.", "Fine, thanks."]);
    const msgs = (B) => { const out = []; V.checkPractice({ pratica: p12 }, (m) => out.push(m), B); return out.filter((m) => /lines must be/.test(m)); };
    ok(msgs().length === 1 && !msgs({ plines: [8, 12] }).length, "checkPractice: a 12-line transaction fails A1's 6-10, passes with the level's 8-12: " + msgs().join("; "));
    const SB = I.stageBounds({ targets: { perUnit: { dialogue: { lines: [10, 14] }, pratica: { lines: [8, 12] } } } });
    ok(JSON.stringify(SB) === JSON.stringify({ dlines: [10, 14], plines: [8, 12] }) && JSON.stringify(I.stageBounds({ targets: {} })) === JSON.stringify({ dlines: [8, 12], plines: [6, 10] }), "stageBounds: the level's lengths, A1's without them");
    const st = { level: "A2", units: [Object.assign(L.clone(a1u.find((u) => u.pratica)), { id: "a2-01", drills: [] })] }, d = st.units[0].dialogue;
    while (d.lines.length < 13) d.lines.push([d.lines[d.lines.length - 2][0], "Va bene, grazie.", "Fine, thanks."]);
    ok(I.stageProblems(st).some((m) => /dialogue: 8-12 lines/.test(m)) && !I.stageProblems(st, SB).some((m) => /dialogue: .* lines/.test(m)), "stageProblems: a 13-line dialogue is refused with A1's lengths, taken with A2's");
    ok(I.phoneDigits({ lv: "a1" }) && !I.phoneDigits({ lv: "a2" }) && /written in words/.test(I.digitsRule({ lv: "a1" })) && /in every spoken line .* in words/.test(I.digitsRule({ lv: "a2" })) && !/in digits \(`333/.test(I.digitsRule({ lv: "a2" })),
      "digits: A1 keeps a telephone number in a dialogue line in digits; after A1 every spoken number is in words (README section 2)");
    // the unit's required phrases are its own words (a2-01: Si figuri, Grazie di cuore)
    put(path.join(S2, "required-phrases.json"), { units: { "a2-01": [{ it: "Si figuri." }, { it: "Grazie di cuore." }] } });
    const S3 = I.setup(env), un3 = (id, t) => I.unknownIn(I.lexFor(S3, I.ledgerOf(S3), id, {}), t).join(",");
    const with3 = un3("a2-01", "Si figuri, grazie di cuore.");
    fs.rmSync(path.join(S2, "required-phrases.json"));
    ok(with3 === "" && un3("a2-01", "Grazie di cuore.") === "cuore", "a unit's required phrases are known in that unit (not without them): " + with3);
  }
  ok(un("a2-01", "Voglio comprarli e vederlo.") === "", "A2: lo / la / li / le joined to an infinitive are A1's (a1-15), known from a2-01: " + un("a2-01", "Voglio comprarli e vederlo."));
  ok(S.orig && S.orig.titles.length === 1 && S.orig.situations === undefined, "the gates' originality list has no situations");
  const onlyA1 = "Più comunale nubile risposta cartina viale basta veloce massimo guarigione internazionale profilo bigliettaio.";
  ok(un("a2-01", onlyA1) === "", "A2: words A1 has only in its transactions, everyday texts, monologues, statements or tasks are known: " + un("a2-01", onlyA1));
  // a staged unit's weekly check of 20 (tasks, true or false) is not asked for before its practice is complete
  { const COVm = require(path.join(REPO, "tools/coverage.js")), keep = COVm.practiceNeeds, a7 = L.clone(a1u.find((x) => x.id === "a1-07"));
    a7.id = "a2-01"; a7.tasks = a7.tasks.filter((x) => x.t !== "sort"); const m7 = { level: "A2", next: true, title: "A2", blurb: "S.", units: [a7] }, wk = () => I.validateStaged(S, m7).filter((x) => /weekly check of 20/.test(x));
    try {
      COVm.practiceNeeds = () => [{ kind: "task", have: 0, want: 2 }]; const open = wk();
      COVm.practiceNeeds = () => []; const done = wk();
      const bare = L.clone(m7); bare.units[0].drills = []; const core = I.validateStaged(S, bare).filter((x) => /weekly check of 20/.test(x));
      ok(!open.length && !core.length && done.join() === "a2-01: weekly check of 20: no sort task", "the weekly check's material is tolerated until practice is complete, a fault after: " + JSON.stringify([open, core, done]));
    } finally { COVm.practiceNeeds = keep; }
    // the level's own targets.json goes to validate.js (the monologue range), not the repository's
    const tf = path.join(S2, "targets.json"), t0 = fs.readFileSync(tf, "utf8"), lis = (m) => I.validateStaged(S, m7).filter((x) => /^a2-01: listen 0: \d+ words, want/.test(x));
    try { const a = lis(); put(tf, Object.assign(JSON.parse(t0), { totals: { monologues: { words: [100, 120] } } })); const b = lis();
      ok(!a.length && b.join() === "a2-01: listen 0: 38 words, want 100-120 (A2)", "validateStaged passes the specification's targets.json to validate.js: " + JSON.stringify([a, b]));
    } finally { fs.writeFileSync(tf, t0); } }
  const r2 = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), "unitread", "prepare", "a2-01", ...BASE2], { encoding: "utf8" });
  ok(r2.status === 0, "unitread prepare should pass: " + (r2.stdout || "") + (r2.stderr || ""));
  const up = fs.existsSync(path.join(flow2, "packets/unitread/a2-01.r1.md")) ? fs.readFileSync(path.join(flow2, "packets/unitread/a2-01.r1.md"), "utf8") : "";
  ok(/"id": "S1"/.test(up) && /"orig"/.test(up) && /Never quote, name or paraphrase the list entry/.test(up), "the unit reader names an originality match by the entry's id");
  ok(/lost umbrella at the opera/.test(up) && /Spec of a2-01/.test(up) && /"Cagliari"/.test(up) && /this is the first unit/.test(up) && up.includes(JSON.stringify(a1u[0].vocab[0][2])) && /levelread\/unit-a2-01\.r1\.json/.test(up),
    "the unit-read packet holds the originality list with its situations, the specification, the cast sheet, the earlier units and the unit");
  const r3 = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), "unitread", "prepare", "a2-02", ...BASE2], { encoding: "utf8" });
  ok(r3.status === 1 && /not staged/.test(r3.stdout + r3.stderr), "unitread prepare refuses a unit that is not staged");
  // per-unit level-read files beside A1's names; the specification check's file is no finding
  const rdir = path.join(flow2, "levelread"), q = a1u[0].vocab[1][2], mod = { level: "A2", units: [Object.assign(L.clone(a1u[0]), { id: "a2-01" })] };
  put(path.join(rdir, "unit-a2-01.r1.json"), { units: { "a2-01": [{ where: "vocab[1]", quote: q, kind: "italian", severity: "must", problem: "p" }] }, level: [] });
  put(path.join(rdir, "check-a2-01.r1.json"), { units: { "a2-01": [{ where: "vocab[1]", quote: q, kind: "new-fault", severity: "should", problem: "p" }] } });
  put(path.join(rdir, "part1.json"), { units: { "a2-01": [{ where: "vocab[1]", quote: q, kind: "italian", severity: "note", problem: "p" }] } });
  put(path.join(rdir, "orig-a2-01.json"), { units: { "a2-01": [{ where: "vocab[1]", quote: q, kind: "originality", severity: "must", problem: "p" }] } });
  const FXM = require(path.join(REPO, "tools/content/fix.js")), FX2 = FXM._internals, sw = FXM.sweepOf(mod, rdir, null);
  ok(sw.map((x) => x.key).join() === "part1:a2-01:0,unit-a2-01.r1:a2-01:0,check-a2-01.r1:a2-01:0" && sw.every((x) => x.present), "the sweep reads part*, then unit-<unit>.rN and check-<unit>.rN, not orig-<unit>: " + sw.map((x) => x.key));
  ok(FX2.OWN_ITEM_CHECKS.test("check-a2-01.r2:a2-01:0") && !FX2.OWN_ITEM_CHECKS.test("unit-a2-01.r1:a2-01:0"), "a check of a unit's fixes makes items of its own");
  const fm = { kind: "other", quote: "Come ti chiami?", problem: "the tu form" };
  ok(FX2.decisionFor("exam", fm, true) && !FX2.decisionFor("exam", fm, true, "a2") && FX2.OWNER.a1 && !FX2.OWNER.a2 && FX2.EXAM_RULINGS.a1 && !FX2.EXAM_RULINGS.a2 && Array.isArray(FX2.DECISIONS.a1), "the owner's decisions and rulings are A1's: A2 starts with none");
  // cast.js: the level from the file, its cast sheet by default; a class nobody has is a clash
  const C = require(path.join(REPO, "tools/content/cast.js"));
  ok(C._internals.conflict({ people: { Nora: { from: ["Cagliari"] } } }, "Nora", { kind: "class", value: "A2" }) === "Nora is not in the A2 class" && C._internals.conflict({ people: { Pablo: { class: "A1" } } }, "Pablo", { kind: "class", value: "A1" }) === null,
    "cast: a class from the text; a cast without classes makes any class a clash");
  const rc = spawnSync(process.execPath, [path.join(REPO, "tools/content/cast.js"), path.join(root2, "content/next/a2.js")], { encoding: "utf8", cwd: root2 });
  ok(/specs\/a2\/cast\.json/.test(rc.stdout + rc.stderr), "cast.js takes the level from the file (its default cast sheet is specs/a2/cast.json): " + (rc.stdout + rc.stderr).slice(0, 200));
  // the A2 ledger: the specification's "Required (n): ... New words to choose: 0." format, kept words from today's A2, a
  // field whose counts do not add up is reported, no free words means no writer, and the review lists every headword
  { const flow3 = path.join(t2, "flow-ledger"), B3 = ["--root", root2, "--flow", flow3, "--level", "a2", "--file", "content/next/a2.js"], R3 = (...a) => spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), ...a, ...B3], { encoding: "utf8" });
    const md0 = fs.readFileSync(path.join(S2, "a2-01.md"), "utf8"), t0 = fs.readFileSync(path.join(S2, "targets.json"), "utf8"), T0 = JSON.parse(t0);
    put(path.join(S2, "a2-01.md"), md0 + "\n## Lexical fields (5 headwords)\n\n1. **pets**: 3 headwords. Kept (1): `il criceto` (hamster; today's a2-01). Required (2): `il pappagallo` (parrot), `la gabbia` (cage, for a bird). New words to choose: 0.\n2. **greetings again**: 2 headwords. Kept (1): `ciao` (hi). Required (1): `salve` (hello). New words to choose: 0.\n\n## Dialogue\n\n- new.\n- Two speakers; `cast`: Efisio (m), Ingrid (f). Register: Lei.\n");
    const T1 = JSON.parse(t0); T1.unitList[0].fields = [{ name: "pets", headwords: 3, kept: ["il criceto"], fromA2: [], required: ["il pappagallo", "la gabbia"], toChoose: 2 }, { name: "greetings again", headwords: 3, kept: ["ciao"], fromA2: [], required: ["salve"], toChoose: 1 }];
    put(path.join(S2, "targets.json"), T1);
    try {
      const p1 = R3("ledger", "prepare");
      ok(p1.status === 0 && /nothing to choose/.test(p1.stdout) && /greetings again: targets.json does not add up/.test(p1.stdout) && /kept word ciao is not in today's a2/.test(p1.stdout) && !/criceto/.test(p1.stdout) && !/has no English/.test(p1.stdout),
        "ledger prepare on A2: no writer, the counts and a kept word outside today's A2 reported: " + p1.stdout + p1.stderr);
      T1.unitList[0].fields[1].headwords = 2; put(path.join(S2, "targets.json"), T1);
      const i1 = R3("ledger", "import"), rv = path.join(flow3, "packets/ledger/review.r1.md"), rt = fs.existsSync(rv) ? fs.readFileSync(rv, "utf8") : "";
      ok(i1.status === 0 && /`il criceto` \(hamster\)/.test(rt) && /`la gabbia` \(cage, for a bird\)/.test(rt) && /`salve` \(hello\)/.test(rt) && /#### pets/.test(rt) && /### a2-05/.test(rt) && /headwords placed already/.test(rt) && /5 headwords placed already/.test(rt),
        "ledger import without an answer when nothing is to choose, and a review packet with every headword and its English: " + i1.stdout + i1.stderr);
      ok(JSON.stringify(I.dialogueCast(S, "a2-01")) === '{"Efisio":"m","Ingrid":"f"}',
        "the dialogue's cast comes from the specification when targets.json has none");
    } finally { fs.writeFileSync(path.join(S2, "a2-01.md"), md0); fs.writeFileSync(path.join(S2, "targets.json"), t0); } }
  // fix build holds originality findings out (an `orig` id, or the list's text in any field): nothing of them in any packet
  { const o = J(path.join(root2, "tests/out/content/originality/a2.json"));
    put(path.join(root2, "tests/out/content/originality/a2.json"), Object.assign({}, o, { titles: o.titles.concat(["Perché no!"]), names: o.names.concat(["Rosa"]) }));
    const f = (problem, extra) => Object.assign({ where: "vocab[1]", quote: q, kind: "italian", severity: "must", problem }, extra || {});
    put(path.join(rdir, "unit-a2-01.r2.json"), { units: { "a2-01": [
      f("MARK-ORIG the reader's own words, with an id", { kind: "originality", orig: "S1" }),
      f("MARK-ACCENT the heading reads like perche no"),
      f("MARK-SCENE the lost umbrella at the bar is theirs"),
      f("MARK-KIND plain words", { kind: "Hotel Fantasia copy" }),
      f("MARK-NAME the person called Rosa is theirs"),
      f("MARK-ROSA the dress is rosa: say red") ] }, level: [] });
    const rb = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), "fix", "build", "--units", "a2-01", ...BASE2], { encoding: "utf8" });
    const rp = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), "fix", "prepare", "a2-01", ...BASE2], { encoding: "utf8" });
    const hf = path.join(rdir, "held-orig-a2-01.json"), held = fs.existsSync(hf) ? J(hf).findings : [];
    const pk = []; const walk2 = (d) => fs.existsSync(d) && fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk2(path.join(d, e.name)) : pk.push(fs.readFileSync(path.join(d, e.name), "utf8")))); walk2(path.join(flow2, "packets", "fix"));
    const work = fs.existsSync(path.join(flow2, "fix/a2-01.work.json")) ? fs.readFileSync(path.join(flow2, "fix/a2-01.work.json"), "utf8") : "";
    ok(rb.status === 0 && /5 originality finding\(s\) held for the orchestrator: .*held-orig-a2-01\.json/.test(rb.stdout), "fix build reports the held originality findings: " + (rb.stdout + rb.stderr).slice(-600));
    ok(held.map((x) => x.finding.problem.split(" ")[0]).join() === "MARK-ORIG,MARK-ACCENT,MARK-SCENE,MARK-KIND,MARK-NAME" && held[0].orig === "S1" && held[1].orig === null, "held: the orig finding, an unaccented title, three words of a scene, the kind, a capitalised name: " + JSON.stringify(held.map((x) => [x.finding.problem, x.why])));
    ok(rp.status === 0 && pk.length && pk.every((t) => !/MARK-(ORIG|ACCENT|SCENE|KIND|NAME)|"S1"|\bS1\b(?!\w)|umbrella|Fantasia/.test(t.split(path.dirname(flow2)).join("<tmp>"))) && !/MARK-(ORIG|ACCENT|SCENE|KIND|NAME)/.test(work) && pk.some((t) => /MARK-ROSA/.test(t)),
      "no held finding reaches the worklist or a packet; rosa (an ordinary word) goes on: " + (rp.stdout + rp.stderr).slice(-400)); }
  // a2-01 fix round 1 (2026-12-17): a finding names the role-play's parts and a text inside it (`reading.text`) while
  // quoting only the opening line; a finding asks for drills that are not there (`add`, or a fix that says "Add two ...
  // drills"); an exercise sent with a refused text is judged against the new text, and says so
  { const g2 = a1u[0].grammar[2].body.slice(0, 40), RX = (...a) => spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), ...a, ...BASE2], { encoding: "utf8" });
    put(path.join(rdir, "unit-a2-01.r3.json"), { units: { "a2-01": [
      { where: "roleplay.scenario, roleplay.starter, reading.text", quote: a1u[0].roleplay.starter, kind: "other", severity: "should", problem: "MARK-RP the role-play and the reading repeat the dialogue's people", fix: "change the scenario, the opening line and the reading" },
      { where: "grammar[1]", quote: "", kind: "spec", severity: "must", problem: "MARK-ADD the section's point has too few drills", fix: "Add two drills on it", add: ["drills"] },
      { where: "grammar[2].body, drills", quote: g2, kind: "spec", severity: "must", problem: "MARK-ADD2 the section's rule is drilled nowhere", fix: "Add two section-3 drills with it, for example ..." },
      { where: "tasks[0]", quote: a1u[0].tasks[0].pairs[0][0] + " / " + a1u[0].tasks[0].pairs[1][0], kind: "exercise", severity: "should", problem: "MARK-ALSO a second answer", fix: "Add \"Mi chiamo Luca.\" to the task's other answers" }] }, level: [] });
    const rb3 = RX("fix", "build", "--units", "a2-01"), W3 = fs.existsSync(path.join(flow2, "fix/a2-01.work.json")) ? J(path.join(flow2, "fix/a2-01.work.json")) : { items: [] }, by = (m) => W3.items.find((y) => (y.finding || []).some((f) => (f.problem || "").startsWith(m))) || {};
    ok(rb3.status === 0 && JSON.stringify((by("MARK-RP").targets || []).map((t) => t.path).sort()) === JSON.stringify(["reading", "roleplay.scenario", "roleplay.starter"]),
      "a finding's pieces that hold no quoted text of their kind stay its targets (the role-play's scenario, the reading named by reading.text): " + JSON.stringify(by("MARK-RP").targets) + rb3.stderr);
    ok(by("MARK-ADD").status === "open" && by("MARK-ADD").kind === "replace" && JSON.stringify(by("MARK-ADD").adds) === '["drills"]' && JSON.stringify(by("MARK-ADD").addSections) === "[1]" &&
      JSON.stringify(by("MARK-ADD2").adds) === '["drills"]' && JSON.stringify(by("MARK-ADD2").addSections) === "[2]" && !by("MARK-ALSO").adds,
      "the worklist carries what a finding may add (the reader's `add`, or a fix that adds drills) and to which section; an addition to an also list adds no piece: " + JSON.stringify(W3.items.map((y) => [y.id, y.kind, y.status, y.adds, y.addSections])));
    const rp3 = RX("fix", "prepare", "a2-01"), pk3 = fs.existsSync(path.join(flow2, "packets/fix/a2-01.r1.md")) ? fs.readFileSync(path.join(flow2, "packets/fix/a2-01.r1.md"), "utf8") : "";
    ok(rp3.status === 0 && /This item may also ADD new pieces[^\n]*`drills` \(room for \d+ more/.test(pk3) && /Added drills take `"g": 1`/.test(pk3) && /All of A1 \(published; every word and form in it is known/.test(pk3.split("## Known words")[1] || ""),
      "the fix packet says what an item may add, the room left and the section; its known words start with all of A1: " + rp3.stdout + rp3.stderr);
    const old = Object.assign({}, a1u[0].reading); delete old.tf; delete old.questions;
    put(path.join(flow2, "raw/fix/a2-01.r1.json"), { unit: "a2-01", changes: [
      { id: by("MARK-RP").id, action: "replace", path: "roleplay.scenario", new: "You meet a new colleague at work. Greet them, say your name and ask theirs." },
      { id: by("MARK-RP").id, action: "replace", path: "reading", new: Object.assign({}, old, { text: "Ciao, io sono Sara." }) },
      { id: by("MARK-RP").id, action: "replace", path: "reading.tf[0]", new: ["Sara è a Roma.", false, "Sara is in Rome.", "parole che non ci sono"] },
      { id: by("MARK-ADD").id, action: "add", to: "drills", new: { g: 1, q: "Lui ___ Paolo, e tu?", a: "si chiama", options: ["mi chiamo", "si chiama", "ti chiami"], en: "His name is Paolo, and yours?", why: { "mi chiamo": "io", "ti chiami": "tu" } } },
      { id: by("MARK-ADD").id, action: "add", to: "drills", new: { g: 0, q: "Io ___ di Roma.", a: "sono", options: ["sono", "sei", "è"], en: "I am from Rome.", why: { sei: "tu", "è": "lui" } } },
      { id: by("MARK-ADD").id, action: "add", to: "tasks", new: { t: "match", kind: "qa", pairs: [["a", "b"]] } }] });
    const ri3 = RX("fix", "import", "a2-01"), lg3 = fs.existsSync(path.join(flow2, "log/fix-a2-01.r1.json")) ? J(path.join(flow2, "log/fix-a2-01.r1.json")) : [], why3 = (f) => (lg3.find((d) => f(d.change || {})) || { why: [] }).why.join(" | ");
    const gt3 = fs.existsSync(path.join(flow2, "fix/a2-01.r1.gated.json")) ? J(path.join(flow2, "fix/a2-01.r1.gated.json")).changes : [];
    ok(ri3.status === 0 && !/not one of this item's pieces/.test(why3((c) => c.path === "roleplay.scenario")) && /90-110/.test(why3((c) => c.path === "reading")),
      "the scenario is one of the item's pieces (it goes or stays with its item); the reading's range is the specification's within validate.js's A2 range: " + JSON.stringify(lg3).slice(0, 900));
    ok(/the proof is not three or more words of the text/.test(why3((c) => c.path === "reading.tf[0]")) && /judged against the NEW text `reading` of this answer, which was itself refused/.test(why3((c) => c.path === "reading.tf[0]")),
      "a statement sent with a refused text is judged against that new text, and its refusal says which text: " + why3((c) => c.path === "reading.tf[0]"));
    ok(!/asks for no addition|may add to/.test(why3((c) => c.to === "drills" && c.new.g === 1)) && (gt3.some((g) => g.action === "add" && g.kind === "drill") || lg3.some((d) => d.change.to === "drills" && d.change.new.g === 1)) &&
      /g must be 1 \(the section the finding names\)/.test(why3((c) => c.to === "drills" && c.new.g === 0)) && /this item may add to drills; the change names "tasks"/.test(why3((c) => c.to === "tasks")),
      "an item whose finding asks for drills adds them to the section it names (through the practice gate); another section or list is refused: " + JSON.stringify(lg3.map((d) => [d.change.to || d.change.path, d.why])).slice(0, 900));
  }
}

/* ---------------------------------------------------------------- fix gate, A2 (2026-12-17) */
{ const FX = require(path.join(REPO, "tools/content/fix.js"))._internals, V = require(path.join(REPO, "tools/validate.js")), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // 1. the text lengths of the fix gate come from the core gate's source, for every unit of the real A2 specifications, and
  // agree with what each specification says; A1's reading keeps 60-100 (its specification's 60-110 within validate.js's)
  const envOf = (lv) => { const B = ["--level", lv, "--file", "content/next/" + lv + ".js", "--flow", path.join(tmp, "flow-real-" + lv)]; return { argv: B, pos: [], opt: (k, d) => { const i = B.indexOf(k); return i >= 0 ? B[i + 1] : d; }, ROOT: REPO, REPO, readJson: J, write: put, fence: (t) => t, rel: (p) => p, listFiles: () => [] }; };
  const SA = N._internals.setup(envOf("a2")), bad = [];
  SA.ids.forEach((id) => { const K = N._internals.countsOf(SA, id), B = FX.textBounds(K, "A2"), md = SA.md(id);
    const rd = /(\d+)-(\d+) words/.exec((/\n## Reading\n([\s\S]*?)(?=\n## |$)/.exec(md) || [])[1] || ""), mo = /Monologue 1 \(`listen`\)[^\n]*?(\d+)-(\d+) words/.exec(md);
    if (!same(B.reading, K.readingWords) || !same(B.listen, K.listenWords) || !same(B.dialogue, K.dlines) || !same(B.pratica, K.plines) || !same(B.useful, K.useful)) bad.push(id + ": fix " + JSON.stringify(B) + " vs core " + JSON.stringify([K.readingWords, K.listenWords, K.dlines, K.plines, K.useful]));
    if (!rd || !same(B.reading, [Number(rd[1]), Number(rd[2])])) bad.push(id + ": reading " + JSON.stringify(B.reading) + " vs the specification " + (rd ? rd[1] + "-" + rd[2] : "none"));
    if (!mo || !same(B.listen, [Number(mo[1]), Number(mo[2])])) bad.push(id + ": monologue " + JSON.stringify(B.listen) + " vs the specification " + (mo ? mo[1] + "-" + mo[2] : "none")); });
  ok(SA.ids.length === 16 && !bad.length, "the fix gate's text lengths are the core gate's and the specification's in all sixteen A2 units: " + bad.join("; "));
  const S1 = N._internals.setup(envOf("a1"));
  ok(same(FX.textBounds(N._internals.countsOf(S1, "a1-01"), "A1").reading, [60, 100]) && same(V.READING_WORDS.A2, [90, 155]), "A1's fix gate keeps the reading at 60-100");
  // 3. paths a reader names: inside a text, the role-play's and the tasks' parts
  ok(same(FX.parseWhere("roleplay.scenario, roleplay.starter, listen[0].text"), ["roleplay.scenario", "roleplay.starter", "listen[0]"]) && same(FX.parseWhere("realia[1].rows[7], reading.text, speaking.points, writing.prompt, roleplay.role"), ["realia[1]", "reading", "speaking.points", "writing.prompt", "roleplay.role"]) &&
    FX.kindOf("roleplay.role") === "scenario" && FX.kindOf("speaking.points") === "points" && FX.kindOf("listen[0]") === "text" && ["text", "scenario", "starter", "points", "prompt"].every((k) => FX.WHOLE_KINDS.has(k)) && !FX.WHOLE_KINDS.has("drill"),
    "where: a path inside a text names the text; the role-play's and the tasks' parts are pieces: " + JSON.stringify(FX.parseWhere("realia[1].rows[7], reading.text, speaking.points, writing.prompt, roleplay.role")));
  // 2. what a finding may add
  const u = { grammar: [{}, {}, {}], drills: [{ g: 0 }, { g: 2 }], tasks: [{}], reading: { tf: [] }, listen: [{ questions: [] }] };
  ok(same(FX.addsOf(u, { where: "grammar[2].body, drills", fix: "Add two section-3 drills with it" }), ["drills"]) && same(FX.addsOf(u, { where: "drills[0], drills[1]", fix: "Add or swap in, for example: ..." }), ["drills"]) &&
    same(FX.addsOf(u, { where: "tasks[0]", fix: "Add \"x\" to the two tasks' 'also' lists" }), []) && same(FX.addsOf(u, { where: "reading", fix: "Add three true-or-false statements on it" }), ["reading.tf"]) &&
    same(FX.addsOf(u, { where: "x", add: ["listen 0.questions", "drills", "realia[4].tf"] }), ["listen[0].questions", "drills"]) && same(FX.addsOf(u, { where: "drills[1]", fix: "Use another participle" }), []),
    "a finding may add what its reader names (`add`) or what its fix adds; an addition to a piece's also list adds no piece");
  ok(FX.addRoom(u, "drills", { drillsMax: 72 }) === 70 && FX.addRoom(u, "tasks", { tasks: { max: 14 } }) === 13 && FX.addRoom(u, "reading.tf", { tfText: 8 }) === 8 && FX.addRoom(u, "listen[0].questions", { lq: 3 }) === 3, "the room under the unit's maximum");
  // 5. the leak filter: runs of an entry's scene only, and never a run of grammar talk
  const o = { situations: [{ id: "S1", scene: "At the lost umbrella office a clerk switches between tu and Lei with a tourist", grammar: "the passato prossimo with essere", note: "ancora non with the passato prossimo" }], titles: [], names: [], places: [] };
  const terms = FX.origTerms(o), hit = (t) => FX.origHit({ problem: t }, terms);
  ok(FX.origEntries(o)[0].text === o.situations[0].scene && !hit("Nothing goes from the present to the passato prossimo; three tasks switch between tu and Lei.") && !hit("the passato prossimo with essere") && !hit("ancora non with the passato prossimo") &&
    hit("the scene at the lost umbrella office is theirs") && hit("a clerk switches between registers"),
    "the leak filter takes runs from the scene only, and a run of grammar talk and stop words (\"tu and Lei\", \"the passato prossimo\") holds nothing back");
  // 8. the transformations' `how`: the packets' list is validate.js's, and the gate refuses another with that list
  const why8 = []; V.checkFormats({ tasks: [{ t: "transform", how: "tense", from: "Mi alzo alle sei.", a: "Mi sono alzata alle sei.", en: "I got up at six." }] }, (m) => why8.push(m));
  ok(V.HOW.every((h) => N._internals.HOW_RULE.includes("`" + h + "` (")) && V.HOW.every((h) => N._internals.HOW_SAYS[h]) && /how must be one of formal, informal, plural, singular, negative, past, imperfect, future, pronoun, question/.test(why8.join()),
    "every `how` validate.js accepts is in the packets' rule, and another is refused with the list: " + why8.join()); }

/* ---------------------------------------------------------------- fix-step rules of 2026-12-17 (the a2-01 pilot's backlog) */
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
{ const FXM = require(path.join(REPO, "tools/content/fix.js")), FX = FXM._internals, COV = require(path.join(REPO, "tools/coverage.js"));
  const SPEC = "# a2-01\n\n## Progression\n\n- Must recycle, each at least once in the new texts or phrases: `il documento`, `l'affitto`, `salire`, `pagare`, `farsi la doccia`, `sporco`, `già`.\n";
  const unit = { id: "a2-01", grammar: [{ h: "x", table: [["Ho dovuto pagare l'affitto.", "I had to pay the rent."]] }], drills: [{ q: "Ieri ___ pagare.", a: "ho dovuto", options: ["ho dovuto"], en: "x", g: 0 }],
    dialogue: { lines: [["Efisio", "Abbiamo portato su gli scatoloni.", "We carried the boxes up."], ["Ingrid", "Mi sono fatta la doccia e siamo saliti.", "x"]] },
    pratica: { lines: [["Operatore", "Ha un documento, per favore?", "x"]], phrases: [] }, reading: { text: "La cucina era sporca. Ho già pagato." }, phrases: [] };
  // 1. coverage.js's must-recycle rule: a word in any regular form, in a text or phrase (never only in a table or a drill)
  ok(same(COV.recycleList(SPEC), ["il documento", "l'affitto", "salire", "pagare", "farsi la doccia", "sporco", "già"]) && same(COV.recycleGaps(unit, SPEC), ["l'affitto"]) &&
    same(COV.recycleWhere(unit, "salire"), ["dialogue.lines[1]"]) && same(COV.recycleWhere(unit, "farsi la doccia"), ["dialogue.lines[1]"]) && same(COV.recycleWhere(unit, "il documento"), ["pratica.lines[0]"]) && COV.recycleWhere(unit, "sporco").length === 1,
    "coverage: a must-recycle word counts in any of its forms in a text or phrase, not in a grammar table or a drill: " + JSON.stringify(COV.recycleGaps(unit, SPEC)));
  // 1b. a missing-something finding whose named words are all in the unit is answered by the build's rule
  FXM._state({ md: () => SPEC, lv: "a2", P: (...a) => path.join(tmp, "st", ...a) }, { requiredPhrases: () => ({ units: { "a2-01": [{ it: "Grazie di cuore" }] } }) }, { readJson: (p) => J(p), rel: (p) => p });
  const fMiss = { kind: "spec", problem: "Two words of the specification's must-recycle list appear nowhere in the unit: salire and il documento.", quote: "Abbiamo portato su gli scatoloni." };
  const fMore = Object.assign({}, fMiss, { problem: "Words of the must-recycle list appear nowhere: salire, il documento and l'affitto." });
  ok(FX.MISSING(fMiss) && !FX.MISSING({ problem: "The verb is wrong." }) && FX.settledMissing(unit, fMiss) && !FX.settledMissing(unit, fMore) && FX.namedMissing(unit, fMore).find((x) => x.what === "l'affitto").at.length === 0,
    "a missing-something finding: settled when every word it names is in the unit by coverage.js's rule, open while one is missing");
  ok(FX.namedMissing(unit, { problem: "The required phrase Grazie di cuore is missing from the unit." })[0].at.length === 0 && FX.namedMissing({ id: "a2-01", phrases: [["Grazie di cuore, Efisio!", "x"]] }, { problem: "The required phrase Grazie di cuore is missing from the unit." })[0].at.length === 1, "a required phrase named by a finding is looked for as coverage.js does");
  const itM = { id: "a2-01.w03", kind: "replace", finding: [fMiss], targets: [{ path: "dialogue.lines[0]", kind: "line", old: unit.dialogue.lines[0] }], history: [{ round: 4, result: "accepted" }] };
  ok(FX.remainsOf(unit, itM, { list: [] }).length === 0 && FX.remainsOf(unit, Object.assign({}, itM, { finding: [fMore] }), { list: [] }).some((r) => /still in the unit/.test(r)), "the quote of a settled missing-something finding keeps no item open; one still missing does");
  // 1a. a `resolved` on a missing-something finding names where it is now; the gate checks every named piece
  const fo = FX.foundOf({ found: [{ path: "pratica.lines[0]", text: "un documento" }] }), fw = FX.foundOf({ why: "il documento is now in pratica.lines[0] (\"Ha un documento\") and salire in dialogue.lines[1] (\"siamo saliti\")" });
  ok(same(FX.foundProblems(unit, fo), []) && FX.foundProblems(unit, [{ path: "pratica.lines[0]", texts: ["la lavatrice"] }]).length === 1 && FX.foundProblems(unit, [{ path: "reading.tf[9]", texts: ["x"] }]).length === 1 &&
    same(fw.map((x) => x.path), ["pratica.lines[0]", "dialogue.lines[1]"]) && same(FX.foundProblems(unit, fw), []) && FX.foundProblems(unit, FX.foundOf({ why: "it is in pratica.lines[0] (\"siamo saliti\")" })).length > 0 && FX.foundOf({ why: "it is there now" }).length === 0,
    "`found`: each named piece must hold its words; the paths and quoted words of a `why` count as well");
  // 2. "Still to do": the latest refusal of each piece, the earlier ones one line each
  const itP = { partial: { round: 2, todo: [{ path: "tasks[10]", action: "replace", why: ["solvers: s1 also accepts \"A\""] }] }, history: [
    { round: 1, result: "refused by the readers or solvers", why: ["tasks[11]: solvers: x"] }, { round: 2, result: "accepted in part (2 of 3 changes, by text): tasks[5] go in at the merge; still to do", why: ["tasks[10]: solvers: s1 also accepts \"A\""] },
    { round: "merge", result: "merged in part (round 2): tasks[5]; still to do", why: ["tasks[10]: solvers: s1 also accepts \"A\""] }, { round: 3, result: "refused by the readers or solvers", why: ["tasks[10]: solvers: s1 says the name is a woman's"] }] };
  const td = FX.stillToDo(itP);
  ok(td.length === 1 && td[0].path === "tasks[10]" && td[0].latest.round === 3 && /a woman's/.test(td[0].latest.why) && td[0].earlier.length === 1 && td[0].earlier[0].round === 2, "still to do: the latest refusal per piece, then the earlier ones: " + JSON.stringify(td));
  // 4. decide only for a finding that says the specification should change; the orchestrator's accepted exceptions close items
  ok(FX.SPEC_CHANGE({ problem: "x", fix: "Bring the form back to nine fields or have the specification changed." }) && !FX.SPEC_CHANGE({ problem: "The notice has no such line.", fix: "Add the line A tutti gli inquilini." }), "SPEC_CHANGE: only a finding that asks for the specification to change");
  put(path.join(tmp, "st", "levelread", "accepted-a2-01.json"), [{ what: "nine fields", why: "the owner keeps twelve", finding: "unit-a2-01.r1:19" }, { what: "x", why: "y", finding: "a2-01.w07" }, { what: "z", why: "w", finding: { file: "check-a2-01.r1", index: 2 } }, { what: "no finding" }]);
  const ac = FX.acceptedCloses("a2-01", new Map([["a2-01.w07", { key: "read:unit-a2-01.r1:a2-01:7" }]]));
  ok(same([...ac.byKey.keys()], ["read:unit-a2-01.r1:a2-01:19", "read:unit-a2-01.r1:a2-01:7", "read:check-a2-01.r1:a2-01:2"]) && /the owner keeps twelve/.test(ac.byKey.get("read:unit-a2-01.r1:a2-01:19")) && !ac.unknown.length, "accepted exceptions name a finding by item id or by file and index: " + JSON.stringify([...ac.byKey]));
  // 5. every part of the originality list that holds entries
  const o5 = { note: "a note, no entry", titles: ["In casa", "Il grande viaggio"], names: ["Zorbetta"], places: [], situations: [{ id: "S1", scene: "a clerk at the umbrella office", grammar: "x" }], devices: ["a comic strip told by a talking parrot"], real: { note: "x", items: ["the parrot's weekly shopping list"] } };
  const pt = FX.origParts(o5), terms5 = FX.origTerms(o5);
  ok(same(pt, { titles: 2, names: 1, situations: 1, devices: 1, real: 1 }) && FX.origEntries(o5).some((e) => e.id === "D1") && FX.origEntries(o5).some((e) => e.id === "R1") &&
    FX.origHit({ problem: "the dialogue is told by a talking parrot" }, terms5) && FX.origHit({ problem: "add the parrot's weekly shopping list" }, terms5), "the leak filter covers every part that holds entries (devices, real), runs of three of the described ones: " + JSON.stringify(pt));
  // 6. a title that is an everyday phrase: copied from the unit, it holds nothing back; in the finding's own words, it does
  const u6 = { id: "a2-01", dialogue: { lines: [["Ingrid", "Sono in casa tutto il giorno.", "x"]] } };
  ok(!FX.origHit({ quote: "Sono in casa tutto il giorno.", problem: "The line \"Sono in casa tutto il giorno.\" is unnatural here.", fix: "Sto a casa tutto il giorno." }, terms5, [u6]) &&
    FX.origHit({ quote: "Sono in casa tutto il giorno.", problem: "The scene should not happen in casa." }, terms5, [u6]) && FX.origHit({ quote: "Restiamo in casa.", problem: "x" }, terms5, [u6]),
    "the leak filter reads a finding's own prose: a quote copied from the unit does not hold it, the same words in its prose or in a quote not from the unit do");
  FXM._state(undefined, undefined, undefined); }
// 3. the check of the fixes (unitcheck prepare) and the accepted exceptions closing an item, on a copy of the flow
{ const fl = path.join(tmp, "flow-check"); fs.cpSync(flow, fl, { recursive: true }); const G = (...a) => path.join(fl, ...a);
  put(G("levelread/unit-a1-01.r1.json"), { units: { "a1-01": [{ where: "phrases[0]", quote: "Ciao, io sono Marco.", kind: "italian", severity: "should", problem: "A weak phrase.", fix: "Another phrase." }] }, level: [] });
  must(runIn(fl, "fix", "build", "--units", "a1-01"), "side: fix build with a unit read");
  const r3 = must(runIn(fl, "unitcheck", "prepare", "a1-01"), "unitcheck prepare a1-01"), pk = G("packets/unitcheck/a1-01.r1.md");
  const p3 = fs.existsSync(pk) ? fs.readFileSync(pk, "utf8") : "";
  ok(/check-a1-01\.r1\.json/.test(r3.out) && /\*\*A\. The earlier faults\.\*\*/.test(p3) && /\*\*B\. The pieces the fixes touched\.\*\*/.test(p3) && /### unit-a1-01\.r1:a1-01:0 \(item a1-01\.w\d+, open\)/.test(p3) && /## Accepted exceptions[^\n]*\n\n\(none\)/.test(p3) &&
    /## The originality list/.test(p3) && /## The unit as staged/.test(p3) && /`item` on a finding of part A/.test(p3) && same(J(G("levelread/accepted-a1-01.json")), []), "unitcheck prepare: the checker's packet with the earlier findings, the accepted exceptions (file made empty) and the instructions");
  put(G("levelread/accepted-a1-01.json"), [{ what: "the phrase stays", why: "the owner keeps it", finding: "unit-a1-01.r1:0" }]);
  const rb = must(runIn(fl, "fix", "build", "--units", "a1-01"), "side: fix build with an accepted exception"), y = J(G("fix/a1-01.work.json")).items.find((x) => x.key === "read:unit-a1-01.r1:a1-01:0");
  ok(y && y.status === "closed" && /the owner keeps it/.test(y.closed) && new RegExp("closed by the orchestrator[^\\n]*" + y.id.replace(".", "\\.")).test(rb.out), "an accepted exception with `finding` closes its item at fix build, which names it: " + JSON.stringify(y) + rb.out.slice(-300));
  const p4 = (must(runIn(fl, "unitcheck", "prepare", "a1-01"), "unitcheck prepare a1-01 again"), fs.readFileSync(G("packets/unitcheck/a1-01.r1.md"), "utf8"));
  ok(/- the phrase stays: the owner keeps it/.test(p4) && /\(item a1-01\.w\d+, closed\)[\s\S]*Closed: orchestrator/.test(p4), "the unit check shows the accepted exceptions and an item closed by them"); }
// 3b. a group (a2-01, a2-02 fix rounds, 2026-12-17): the items grouped into a lead whose change merged are done with it and
// stay done; a lead closed by the orchestrator does not hand its group on to the next item; the alias of a refused lead
// comes back open; ids are never given twice (on copies of the root and the flow)
{ const rg = path.join(tmp, "root-group"), fl = path.join(tmp, "flow-group");
  fs.cpSync(root, rg, { recursive: true }); fs.cpSync(flow, fl, { recursive: true }); const G = (...a) => path.join(fl, ...a);
  const runG = (...args) => { const r = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), ...args, "--root", rg, "--flow", fl, "--level", "a1", "--file", "content/next/a1.js"], { encoding: "utf8" }); return { code: r.status, out: (r.stdout || "") + (r.stderr || "") }; };
  const u = () => L.loadFile(path.join(rg, "content/next/a1.js")).units[0], WG = () => J(G("fix/a1-01.work.json")), byKey = (k) => WG().items.find((y) => y.key === "read:unit-a1-01.r9:a1-01:" + k) || {};
  const p0 = u().phrases[0][0], p2 = u().phrases[2][0], v2 = u().vocab[2][2];
  const fd = (where, quote, problem) => ({ where, quote, kind: "italian", severity: "should", problem, fix: "rewrite it" });
  const reads = [fd("phrases[0]", p0 + " / " + v2, "GROUP-A the phrase and the example are stiff"), fd("phrases[0]", p0, "GROUP-B the name is the cast's"), fd("phrases[0]", p0, "GROUP-C too close to the reading"),
    fd("phrases[2]", p2, "GROUP-D the dog is not here"), fd("phrases[2]", p2, "GROUP-E the greeting is cold")];
  put(G("levelread/unit-a1-01.r9.json"), { units: { "a1-01": reads }, level: [] });
  must(runG("fix", "build", "--units", "a1-01"), "group: fix build");
  const A = byKey(0), B = byKey(1), C = byKey(2), D = byKey(3), E = byKey(4);
  ok(A.status === "open" && B.status === "grouped" && B.groupedInto === A.id && C.groupedInto === A.id && D.status === "open" && E.status === "grouped" && E.groupedInto === D.id,
    "group: the findings on one piece are one item and its aliases: " + JSON.stringify(WG().items.map((y) => [y.id, y.key, y.status, y.groupedInto])));
  // round 9 (made by hand): A's change is accepted and merged (its own second quote stays: merged, but not done); D's is refused
  const W = WG(), set = (id, f) => f(W.items.find((y) => y.id === id));
  set(A.id, (y) => { y.status = "accepted"; y.accepted = { round: 9 }; y.history.push({ round: 9, result: "accepted" }); });
  set(D.id, (y) => { y.history.push({ round: 9, result: "refused by the readers or solvers", why: ["phrases[2]: readers: r1 not natural"] }); });
  put(G("fix/a1-01.work.json"), W);
  put(G("fix/a1-01.r9.result.json"), { unit: "a1-01", round: 9, accepted: [{ id: A.id, seq: 0, action: "replace", path: "phrases[0]", kind: "phrase", old: u().phrases[0], new: ["Tom è qui con il gatto.", "Tom is here with the cat."], anchor: p0 }], refused: [] });
  must(runG("fix", "merge", "a1-01"), "group: fix merge");
  const m1 = WG(), at = (id) => m1.items.find((y) => y.id === id) || {};
  ok(u().phrases[0][0] === "Tom è qui con il gatto." && at(A.id).status === "open" && /merged, but not done/.test(JSON.stringify(at(A.id).history)) && !(at(A.id).finding || []).some((f) => f.item) &&
    [B.id, C.id].every((i) => at(i).status === "done" && at(i).doneWith && at(i).doneWith.item === A.id && at(i).doneWith.round === 9 && /done with its group/.test(at(i).history.slice(-1)[0].result)) && at(E.id).status === "grouped",
    "group merge: the items grouped into a lead whose change merged are done with it (the lead, its own quote still there, stays open); the refused lead keeps its group: " + JSON.stringify(m1.items.map((y) => [y.id, y.status, y.doneWith])));
  // later builds: the items done with their group stay done; the refused lead's alias is still answered under it; ids stay
  const ids0 = JSON.stringify(WG().items.map((y) => [y.id, y.key]).sort());
  must(runG("fix", "build", "--units", "a1-01"), "group: fix build after the merge"); must(runG("fix", "build", "--units", "a1-01"), "group: fix build again");
  ok(byKey(1).status === "done" && byKey(2).status === "done" && byKey(0).status === "open" && byKey(4).status === "grouped" && byKey(4).groupedInto === D.id && JSON.stringify(WG().items.map((y) => [y.id, y.key]).sort()) === ids0,
    "group: on later builds the items done with their group stay done, ids do not move, the refused lead's alias stays with it: " + JSON.stringify(WG().items.map((y) => [y.id, y.key, y.status, y.groupedInto])));
  // the orchestrator closes both leads by item id: nothing grouped is promoted in A's place; E (its lead's change refused)
  // comes back open under its own id; every close holds on the builds after
  put(G("levelread/accepted-a1-01.json"), [{ what: "a", why: "GROUP-WHY-A", finding: A.id }, { what: "d", why: "GROUP-WHY-D", finding: D.id }]);
  must(runG("fix", "build", "--units", "a1-01"), "group: fix build with the leads closed"); must(runG("fix", "build", "--units", "a1-01"), "group: fix build again with the leads closed");
  const st = (k) => byKey(k).status;
  ok(st(0) === "closed" && st(3) === "closed" && st(1) === "done" && st(2) === "done" && st(4) === "open" && byKey(4).id === E.id && !WG().items.some((y) => y.status === "open" && /GROUP-[ABCD]/.test(JSON.stringify(y.finding))),
    "group: leads closed by id stay closed, their merged aliases stay done, the alias of a refused lead comes back open as itself: " + JSON.stringify(WG().items.map((y) => [y.id, y.key, y.status, y.groupedInto])));
  // ids are never given twice: an item off the list keeps its id in the record (`ids`) and gets it back with its finding; a
  // new finding takes a number past every id given (before, the next number after the highest on the list)
  const top = Math.max(...WG().items.map((y) => Number(/\.w(\d+)$/.exec(y.id)[1]))), fF = fd("phrases[3]", u().phrases[3][0], "GROUP-F a new finding");
  put(G("levelread/unit-a1-01.r9.json"), { units: { "a1-01": reads.slice(0, 4) }, level: [] });
  must(runG("fix", "build", "--units", "a1-01"), "group: fix build without E's finding");
  put(G("levelread/unit-a1-01.r9.json"), { units: { "a1-01": reads.slice(0, 4).concat([null, fF]) }, level: [] });
  must(runG("fix", "build", "--units", "a1-01"), "group: fix build with a new finding");
  const Fi = byKey(5);
  ok(!WG().items.some((y) => y.id === E.id) && (WG().ids || {})["read:unit-a1-01.r9:a1-01:4"] === E.id && Fi.id && Number(/\.w(\d+)$/.exec(Fi.id)[1]) > top,
    "group: an open item whose finding is gone leaves the list, its id kept in the record; a new finding never takes it: " + JSON.stringify([E.id, Fi.id, top, WG().items.map((y) => y.id)]));
  put(G("levelread/unit-a1-01.r9.json"), { units: { "a1-01": reads.concat([fF]) }, level: [] });
  must(runG("fix", "build", "--units", "a1-01"), "group: fix build with E's finding back");
  ok(byKey(4).id === E.id && byKey(5).id === Fi.id && new Set(WG().items.map((y) => y.id)).size === WG().items.length, "group: a finding back on the list gets its id again: " + JSON.stringify([E.id, byKey(4).id]));
}
// 3c. five faults of the a2-03 and a2-04 fix rounds (2026-12-17)
{ const FXM = require(path.join(REPO, "tools/content/fix.js")), FX = FXM._internals, COV = require(path.join(REPO, "tools/coverage.js"));
  // (1) a refused `resolved` leaves its item open but takes none of the item's changes with it (a2-04 r3, r4)
  const rv = { seq: 3, id: "a2-04.w05", action: "resolved", resolve: { quotes: ["Le bottiglie vuote"], pieces: [{ path: "tasks[1]" }, { path: "dialogue.lines[2]" }, { path: "pratica.lines[3]" }] } };
  const ln = { seq: 0, id: "a2-04.w05", action: "replace", kind: "line", path: "pratica.lines[9]", new: ["Tiago", "Sì.", "Yes."] }, tf = { seq: 1, id: "a2-04.w05", action: "replace", kind: "tf", path: "pratica.tf[7]", new: ["x", true, "x", 9] };
  const tk = { seq: 2, id: "a2-04.w05", action: "replace", kind: "task", path: "tasks[2]", tiedTo: ["pratica"], new: { t: "match" } }, dl = { seq: 4, id: "a2-04.w07", action: "replace", kind: "line", path: "dialogue.lines[5]", new: ["Efisio", "No.", "No."] };
  const res1 = { accepted: [ln, tf, tk, dl], refused: [{ change: rv, why: ["readers: r1 still the fault: yes (the sort is English-only)"] }] };
  FX.regroup([ln, tf, tk, rv, dl], res1);
  ok(same(res1.accepted.map((g) => g.seq).sort(), [0, 1, 2, 4]) && res1.refused.length === 1,
    "regroup: a refused `resolved` takes none of its item's changes with it (nor a change on another text it was judged with): " + JSON.stringify(res1.refused.map((x) => [x.change.seq, x.why])));
  const it1 = { id: "a2-04.w05", status: "open", history: [] }, W1 = { items: [it1] };
  FX.settleItems(W1, res1, {}, 3, "a2-04", new Map([[it1.id, it1]]), { gate: [] });
  ok(it1.status === "accepted" && it1.accepted.part === true && it1.partial.todo.length === 1 && it1.partial.todo[0].action === "resolved", "the item is accepted in part: its changes go in, the refused `resolved` stays to do (the item stays open after the merge): " + JSON.stringify(it1));
  const res2 = { accepted: [tf, tk, rv, dl], refused: [{ change: ln, why: ["readers: r2 not natural"] }] };
  FX.regroup([ln, tf, tk, rv, dl], res2);
  ok(same(res2.accepted.map((g) => g.seq).sort(), [4]) && same(res2.refused.map((x) => x.change.seq).sort(), [0, 1, 2, 3]),
    "regroup: a refused line still takes its text's statement and tied task with it, and the `resolved` judged on that text; the other text's change stays: " + JSON.stringify(res2.refused.map((x) => x.change.seq)));
  // (2) a changed question of a text is placed where the text's right answers are fewest, first place included
  const q3 = (n) => ({ q: "Domanda " + n + "?", options: ["giusta " + n, "falsa " + n, "altra " + n], a: 0, evidence: "x" });
  const uQ = { listen: [{ text: "x", questions: [q3(1), q3(2), q3(3)].map((q) => Object.assign({}, q, { options: [q.options[1], q.options[2], q.options[0]], a: 2 })) }], drills: [] };
  const all3 = FX.applyAll(uQ, [0, 1, 2].map((i) => ({ action: "replace", kind: "question", path: "listen[0].questions[" + i + "]", new: q3(i + 1) })));
  const one = FX.applyAll(Object.assign({}, uQ, { listen: [{ text: "x", questions: [Object.assign({}, uQ.listen[0].questions[0], { options: ["falsa 1", "giusta 1", "altra 1"], a: 1 }), uQ.listen[0].questions[1], uQ.listen[0].questions[2]] }] }),
    [{ action: "replace", kind: "question", path: "listen[0].questions[2]", new: q3(3) }]);
  ok(same(all3.listen[0].questions.map((q) => q.a).sort(), [0, 1, 2]) && all3.listen[0].questions.every((q, i) => q.options[q.a] === "giusta " + (i + 1)) && one.listen[0].questions[2].a === 0 &&
    same(FX.applyAll(uQ, [0, 1, 2].map((i) => ({ action: "replace", kind: "question", path: "listen[0].questions[" + i + "]", new: q3(i + 1) }))), all3),
    "applyAll: the right answers of a text's changed questions spread over the positions (first included), the same every time: " + JSON.stringify([all3.listen[0].questions.map((q) => q.a), one.listen[0].questions.map((q) => q.a)]));
  ok(L.spreadPlaced(["a", "b", "c"], 0, [1, 2], "s").a === 0 && L.spreadPlaced(["a", "b", "c"], 0, [1, 2], "s").options[0] === "a" && L.spreadPlaced(["b", "a", "c"], 1, [0, 0, 2], "s").a === 1 &&
    FX.placed({ q: "Io ___ qui.", a: "sono", options: ["sono", "sei", "è"] }).options[0] !== "sono", "L.spreadPlaced (practice merge and fix): the free position; a drill's right option is still never first");
  // (3) a required phrase ending in a preposition: the preposition joined to its article counts (coverage.js and the fix gate)
  const rp = { it: "Sono allergico a ...", match: "\\bsono allergic[oa] a\\b" }, has = (r, t) => COV.phraseTaught({ phrases: [[t, "x"]] }, r);
  ok(has(rp, "Sono allergico alle fragole.") && has(rp, "Sono allergica all'uovo.") && has(rp, "Sono allergico a tutto.") && !has(rp, "Sono allergico allora.") &&
    has({ it: "Non ho voglia di ..." }, "Non ho voglia della pizza.") && has({ it: "Non ho voglia di ..." }, "Non ho voglia dell'acqua.") && !has({ it: "Non ho voglia di ..." }, "Non ho voglia delta.") &&
    !has({ it: "Sono allergico a ..." }, "Sono allergica alle fragole.") && has({ it: "Sono in fila da ..." }, "Sono in fila dalle otto.") && COV.phraseRe({ it: "Sono allergico a ...", match: rp.match }).test("sono allergico alle fragole"),
    "required phrase `... a ...`: al, alla, alle, all' count (a `match` and the expression's own words); agreement only where the `match` allows it");
  // (4) the build's "missing thing is in the unit now" rule: only a finding that says a word is absent from the unit
  const SPEC4 = "# a2-03\n\n## Progression\n\n- Must recycle, each at least once in the new texts or phrases: `l'iscrizione`, `il nuoto`.\n";
  FXM._state({ md: () => SPEC4, lv: "a2", P: (...a) => path.join(tmp, "st4", ...a) }, { requiredPhrases: () => ({ units: {} }) }, { readJson: (p) => J(p), rel: (p) => p });
  const u4 = { id: "a2-03", phrases: [["La quota d'iscrizione è di dieci euro.", "x"], ["Mi piace il nuoto.", "x"]], realia: [{ kind: "form", title: "Banca del tempo", fields: [{ label: "Nome", a: ["Ingrid"] }, { label: "Pagamento della quota", a: ["in contanti"] }] }] };
  const fForm = { kind: "spec", where: "realia[0].fields", quote: "Pagamento della quota", problem: "Six of the ten fields are personal data; the two printed lines (Quota d'iscrizione: 10 euro all'anno) are missing." };
  const fWord = { kind: "spec", where: "realia[0].fields", quote: "Pagamento della quota", problem: "The must-recycle word l'iscrizione appears nowhere in the unit." };
  const it4 = { id: "a2-03.w14", kind: "replace", status: "open", finding: [fForm], targets: [{ path: "realia[0].fields", kind: "form", old: u4.realia[0].fields }], history: [] };
  ok(!FX.settledMissing(u4, fForm) && FX.settledMissing(u4, fWord) && FX.settledMissing(u4, Object.assign({}, fForm, { where: "the whole unit" })) && FX.remainsOf(u4, it4, { list: [] }).some((r) => /still in the unit/.test(r)),
    "a finding on a piece that says something of it is missing is not answered by one of its words elsewhere (a2-03.w14); a must-recycle finding, or one on no piece, is");
  FXM._state(undefined, undefined, undefined);
  // (5) an added item closed by its id in accepted-<unit>.json stays closed (a2-04.w26, `phrase:Sono allergico a ...`)
  const rg = path.join(tmp, "root-acc"), fl = path.join(tmp, "flow-acc"); fs.cpSync(root, rg, { recursive: true }); fs.cpSync(flow, fl, { recursive: true });
  put(path.join(rg, "tools/content/specs/a1/required-phrases.json"), { units: { "a1-01": [{ it: "il cane è in giardino" }, { it: "Sono allergico a ..." }] } });
  const runA = (...args) => { const r = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), ...args, "--root", rg, "--flow", fl, "--level", "a1", "--file", "content/next/a1.js"], { encoding: "utf8" }); return { code: r.status, out: (r.stdout || "") + (r.stderr || "") }; };
  const WA = () => J(path.join(fl, "fix/a1-01.work.json")), ph = () => WA().items.find((y) => y.key === "phrase:Sono allergico a ...") || {};
  must(runA("fix", "build", "--units", "a1-01"), "accepted: fix build");
  const pid = ph().id, Wd = WA(); Wd.items.find((y) => y.id === pid).status = "done"; put(path.join(fl, "fix/a1-01.work.json"), Wd);
  put(path.join(fl, "levelread/accepted-a1-01.json"), [{ what: "the phrase is there", why: "ACC-WHY the check missed it", finding: pid }]);
  must(runA("fix", "build", "--units", "a1-01"), "accepted: fix build with the item closed"); const s1 = ph().status;
  must(runA("fix", "build", "--units", "a1-01"), "accepted: fix build again"); must(runA("fix", "build", "--units", "a1-01"), "accepted: fix build a third time");
  ok(pid && ph().kind === "add" && s1 === "closed" && ph().status === "closed" && /ACC-WHY/.test(ph().closed) && ph().id === pid, "an added item (a coverage gap) closed by its id stays closed over repeated builds, even one a round had made done: " + JSON.stringify([pid, s1, ph().status, (ph().history || []).slice(-2)])); }
// 7. the solver packets: known-faulty items, an answer worked out first, the proof sentence decides a true or false
{ const sp = path.join(flow, "packets/solve/s1"), any = fs.existsSync(sp) ? fs.readdirSync(sp).filter((f) => /\.md$/.test(f)) : [];
  ok(any.length && any.every((f) => { const t = fs.readFileSync(path.join(sp, f), "utf8"); return /known to be faulty/.test(t) && /work out your own answer first/.test(t) && /that sentence, not the statement's wording/.test(t); }), "every solver packet says some items are known to be faulty, to answer before reading the options, and that the proof sentence decides"); }

/* ---------------------------------------------------------------- isolation */
refused(run("status", "--specs", path.join(REPO, "tests/out/dieci")), /tests\/out\/dieci refused/, "a specification folder under tests/out/dieci");
const rd = spawnSync(process.execPath, [path.join(REPO, "tools/content/run.js"), "status", "--root", root, "--level", "a1", "--file", "content/next/a1.js", "--flow", path.join(REPO, "tests/out/dieci/x")], { encoding: "utf8" });
ok(rd.status === 1 && /dieci refused/.test(rd.stderr), "a flow folder under tests/out/dieci");
const allPackets = []; const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.md$/.test(e.name) && allPackets.push(path.join(d, e.name)))); walk(F("packets"));
ok(allPackets.length > 10 && allPackets.every((p) => !/dieci|Zorro|Hotel Fantasia|Il libro proibito/.test(fs.readFileSync(p, "utf8").replace(/Zorro, Zelda (e|and) Ziggy/g, ""))), "no packet names the surveys or carries the originality list");

if (!process.env.KEEP && !errs.length) fs.rmSync(tmp, { recursive: true, force: true }); else console.log("kept " + tmp);
console.log(errs.length ? errs.map((e) => "✗ " + e).join("\n") : "content pipeline (whole units): every step end to end");
console.log("ERRORS " + JSON.stringify(errs));
