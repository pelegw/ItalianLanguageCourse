// The tools for adding written content (tools/content/, tools/validate.js, tools/make-pack.js) and the client side of it:
// drills tagged with their grammar section, dealt comprehension questions. Node checks first, then the app in a browser.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync, spawnSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), L = require('../tools/content/lib.js');
const errs = [], ok = (c, m) => { if (!c) errs.push(m); };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'content-test-'));
const node = (args, cwd) => spawnSync(process.execPath, args, { cwd: cwd || ROOT, encoding: 'utf8' });
const loadPack = (file) => { let p; new Function('ITALIANO', fs.readFileSync(file, 'utf8'))({ addLanguage: (x) => { p = x; } }); return p; };
const copyFrom = (from, dir) => { fs.mkdirSync(dir, { recursive: true }); for (const d of ['content', 'js', 'tools']) fs.cpSync(path.join(from, d), path.join(dir, d), { recursive: true, filter: (s) => !/\.packwork/.test(s) }); return dir; };
// The tests' course: the repository's, with every list cut back to its first CUT entries (edited as text). Merges only
// append, so this is the course as it was before any written content went in, and the expectations below hold however
// full the real levels get. Only A1 keeps the drills' `g` tags. Its A1 is the one before the rebuild
// (tests/fixtures/a1-before-rebuild.js): the pipeline works on the classic unit shape, and the rebuilt A1 is not that
// shape. Its packs are made for it by make-pack, every slot filled with a stand-in, so only what a test adds is open.
const CUT = { drills: 22, phrases: 10, 'dialogue.questions': 3, 'reading.questions': 4 };
const FIX = (() => {
  const dir = copyFrom(ROOT, path.join(tmp, 'fixture'));
  fs.copyFileSync(path.join(__dirname, 'fixtures', 'a1-before-rebuild.js'), path.join(dir, 'content', 'a1.js'));
  for (const l of L.LEVELS) {
    const f = path.join(dir, 'content', l + '.js'); let src = fs.readFileSync(f, 'utf8');
    if (l !== 'a1') src = src.replace(/, g: (\d+|null) \}/g, ' }'); // only A1's drills carry their grammar section here
    for (const u of L.loadSource(src, l).units) for (const [where, n] of Object.entries(CUT)) {
      const span = L.listSpan(src, u.id, where), els = L.elements(src, span[0], span[1]);
      if (els.length > n) src = src.slice(0, els[n - 1][1]) + src.slice(els[els.length - 1][1]);
    }
    fs.writeFileSync(f, src);
  }
  for (const lang of ['ru', 'he']) {
    const r = node(['tools/make-pack.js', lang], dir); if (r.status !== 0) throw new Error('make-pack ' + lang + ' on the tests\' course: ' + r.stderr);
    const f = path.join(dir, 'content/lang', lang + '.js'), pk = loadPack(f);
    const fill = (o) => { for (const k of Object.keys(o)) { if (typeof o[k] === 'string') { if (/^EN: /.test(o[k])) o[k] = '[' + lang + '] ' + o[k].slice(4); } else if (o[k] && typeof o[k] === 'object') fill(o[k]); } };
    fill(pk.levels); fill(pk.units);
    fs.writeFileSync(f, '/* the tests\' pack, made for the tests\' course */\nITALIANO.addLanguage(' + JSON.stringify(pk, null, 1) + ');\n');
  }
  return dir;
})();
const copyCourse = (dir) => copyFrom(FIX, dir);

/* ---------- validate.js --full: the new bounds ---------- */
{
  const a1 = L.loadFile(path.join(FIX, 'content/a1.js'));
  const run = (mod) => { const f = path.join(tmp, 'v-' + Math.random().toString(36).slice(2) + '.js'); fs.writeFileSync(f, 'ITALIANO.register(' + JSON.stringify(mod) + ');\n'); const r = node(['tools/validate.js', '--full', f]); return { ok: r.status === 0, out: r.stdout }; };
  const variant = (f) => { const m = L.clone(a1); f(m.units[0], m); return m; };
  // fake drills: the validator does not judge the Italian, only the shape
  const fake = (n, g, tag) => [...Array(n).keys()].map((i) => ({ q: 'Prova ' + tag + ' ' + i + ' ___.', a: 'x', options: ['y', 'x', 'z'], en: 'Test.', g }));
  const grown = (u, per) => { u.drills.forEach((d, i) => { d.g = i % u.grammar.length; }); per.forEach((n, g) => u.drills.push(...fake(n, g, 'g' + g))); };
  for (const l of L.LEVELS) { const r = node(['tools/validate.js', '--full', 'content/' + l + '.js']); ok(r.status === 0, 'validate --full ' + l + ' fails on the current content: ' + r.stdout.slice(-400)); }
  for (const l of L.LEVELS) { const r = node(['tools/validate.js', '--full', path.join(FIX, 'content', l + '.js')]); ok(r.status === 0, 'validate --full ' + l + ' fails on the tests\' cut course: ' + r.stdout.slice(-400)); }
  ok(L.LEVELS.every((l) => L.loadFile(path.join(FIX, 'content', l + '.js')).units.every((u) => u.drills.length <= 22 && u.drills.length >= 20 && u.phrases.length === 10 && u.dialogue.questions.length === 3 && u.reading.questions.length === 4)), 'the tests\' course is cut to 22 / 10 / 3 / 4');
  const good = [
    ['tags on the existing drills only (fewer than 10 per section is fine before new drills arrive)', (u) => { u.drills.forEach((d, i) => { d.g = i % u.grammar.length; }); }],
    ['grown to 36 drills, 12 per section, 16 phrases, 6 + 6 questions', (u) => {
      grown(u, u.grammar.map((g, gi) => 12 - Math.ceil((u.drills.length - gi) / u.grammar.length)));
      for (let i = 0; i < 6; i++) u.phrases.push(['Frase di prova numero ' + 'abcdef'[i] + '.', 'Test.']);
      for (let i = 0; i < 3; i++) u.dialogue.questions.push({ q: 'Q' + i + '?', options: ['a', 'b', 'c'], a: i });
      for (let i = 0; i < 2; i++) u.reading.questions.push({ q: 'R' + i + '?', options: ['a', 'b', 'c'], a: i });
    }],
    ['a section with 6 drills once the unit has grown (the floor)', (u) => { u.drills.forEach((d, i) => { d.g = i < 16 ? i % 2 : 2; }); u.drills.push(...fake(2, 0, 'n')); }],
    ['a drill without g beside tagged ones', (u) => { grown(u, [4, 4, 4]); delete u.drills[0].g; u.drills.push(...fake(2, 0, 'more')); }],
  ];
  for (const [name, f] of good) { const r = run(variant(f)); ok(r.ok, 'validator should accept: ' + name + '\n' + r.out); }
  const bad = [
    ['85 drills', (u) => { u.drills.push(...fake(85 - u.drills.length, undefined, 'n')); }, /drills count \(want 20-84\) 85/],
    ['g out of range', (u) => { u.drills[0].g = 7; }, /drill g must be the index/],
    ['g not an integer', (u) => { u.drills[0].g = '1'; }, /drill g must be the index/],
    ['a section with 5 drills once the unit has grown', (u) => { u.drills.forEach((d, i) => { d.g = i < 17 ? i % 2 : 2; }); u.drills.push(...fake(1, 0, 'n')); }, /grammar section 2 .* has 5 drills, want at least 6/],
    ['9 phrases', (u) => { u.phrases.length = 9; }, /phrases count \(want 10-18\) 9/],
    ['19 phrases', (u) => { for (let i = 0; i < 9; i++) u.phrases.push(['Frase nuova ' + 'abcdefghi'[i] + '.', 'x']); }, /phrases count \(want 10-18\) 19/],
    ['7 dialogue questions', (u) => { for (let i = 0; i < 4; i++) u.dialogue.questions.push({ q: 'Q?', options: ['a', 'b', 'c'], a: 1 }); }, /dialogue questions \(want 3-6\) 7/],
    ['3 reading questions', (u) => { u.reading.questions.length = 3; }, /reading questions \(want 4-8\) 3/],
    ['9 reading questions', (u) => { for (let i = 0; i < 5; i++) u.reading.questions.push({ q: 'R?', options: ['a', 'b', 'c'], a: 2 }); }, /reading questions \(want 4-8\) 9/],
    ['a new drill that completes to another unit\'s drill', (u, m) => { const d = m.units[1].drills[0]; u.drills.push({ q: d.q, a: d.a, options: d.options, en: d.en }); }, /drill 22 repeats a1-02 drill 0|repeats/],
    ['a new phrase equal to a vocab example', (u) => { const v = u.vocab.find((x) => !u.phrases.some((ph) => L.norm(ph[0]) === L.norm(x[2]))); u.phrases.push([v[2], v[3]]); }, /phrase is already a vocab example or dialogue line/],
    ['a new phrase equal to a dialogue line', (u) => { u.phrases.push([u.dialogue.lines[2][1], 'x']); }, /phrase is already a vocab example or dialogue line/],
  ];
  for (const [name, f, re] of bad) { const r = run(variant(f)); ok(!r.ok && re.test(r.out), 'validator should refuse: ' + name + '\n' + r.out.slice(-300)); }
}

/* ---------- validate.js --full: a rebuilt unit after A1 (monologue length, phrases, the weekly check of 20) ---------- */
{
  const base = L.loadFile(path.join(ROOT, 'content/a1.js')).units.find((u) => u.id === 'a1-07');
  const run = (level, f, targets) => {
    const u = L.clone(base); u.id = level.toLowerCase() + '-01'; if (f) f(u);
    const file = path.join(tmp, 'r-' + Math.random().toString(36).slice(2) + '.js'), args = ['tools/validate.js', '--full'];
    fs.writeFileSync(file, 'ITALIANO.register(' + JSON.stringify({ level, title: 'T', blurb: 'B', units: [u] }) + ');\n');
    if (targets) { const tf = file.replace(/\.js$/, '.targets.json'); fs.writeFileSync(tf, JSON.stringify(targets)); args.push('--targets', tf); }
    const r = node(args.concat(file)); return { ok: r.status === 0, out: r.stdout };
  };
  const NEW = /listen \d+: \d+ words, want|weekly check of 20|In pratica: a rebuilt unit/;
  const words = (n) => (u) => { u.listen[0].text = Array(n).fill('Buongiorno').join(' ') + '.'; delete u.listen[0].tf; }; // its questions stay
  const none = { totals: {}, perUnit: {} };
  ok(run('A1').ok, 'a rebuilt A1 unit passes as A1: ' + run('A1').out.slice(-300));
  ok(!NEW.test(run('A2', null, none).out), 'the same unit as A2 has none of the new problems: ' + run('A2', null, none).out.slice(-300));
  ok(run('A1', words(25)).ok && /listen 0: 25 words, want 30-90 \(A2\)/.test(run('A2', words(25), none).out), 'a 25-word monologue passes at A1, not at A2 (default 30-90)');
  ok(/listen 0: 38 words, want 20-35 \(A2\)/.test(run('A2', null, { totals: { monologues: { words: [20, 35] } } }).out), 'the monologue range comes from the level\'s targets.json');
  ok(/phrases count \(want 30-40\) 24/.test(run('A2', null, { perUnit: { phrases: [30, 40] } }).out) && /phrases count \(want 26-32\) 24/.test(run('A2', null, { perUnit: { phrases: 26 } }).out), 'the phrase range comes from the level\'s targets.json');
  const twelve = (u) => { const L0 = u.pratica.lines; while (L0.length < 12) L0.push([L0[L0.length - 2][0], 'Va bene, grazie mille ' + L0.length + '.', 'Fine, thanks ' + L0.length + '.']); };
  ok(/pratica: lines must be 6-10/.test(run('A2', twelve, none).out) && !/pratica: lines must be/.test(run('A2', twelve, { perUnit: { pratica: { lines: [8, 12] } } }).out) && /pratica: lines must be 6-10/.test(run('A1', twelve).out),
    'a transaction of 12 lines: the level\'s targets.json decides after A1 (A2: 8-12), A1 keeps 6-10');
  ok(/weekly check of 20: no sort task/.test(run('A2', (u) => { u.tasks = u.tasks.filter((x) => x.t !== 'sort'); }, none).out), 'a rebuilt A2 unit needs a sort task for its weekly check of 20');
  ok(/weekly check of 20: no everyday text/.test(run('A2', (u) => { u.realia.forEach((x) => { delete x.tf; if (!x.questions) x.questions = [{ q: 'Che cosa?', options: ['a', 'b', 'c'], a: 0 }]; }); u.pratica.tf = u.pratica.tf.slice(0, 1); }, none).out), 'a rebuilt A2 unit needs two true or false on one everyday text or the transaction');
  ok(/In pratica: a rebuilt unit needs pratica, realia and listen/.test(run('A2', (u) => { delete u.listen; }, none).out) && run('A1', (u) => { delete u.listen; }).ok, 'after A1 a rebuilt unit has a monologue (A1 need not)');
}

/* ---------- make-pack.js keeps the translations of a list that grew ---------- */
{
  const dir = copyCourse(path.join(tmp, 'mp'));
  const f = path.join(dir, 'content/a1.js'), src = fs.readFileSync(f, 'utf8');
  fs.writeFileSync(f, L.appendText(src, [{ unit: 'a1-03', where: 'drills', items: [{ q: 'Prendo ___ tè, grazie.', a: 'un', options: ['una', 'un', 'uno'], en: 'TEST DRILL I will have a tea, thanks.' }] }]));
  for (const lang of ['ru', 'he']) {
    const r = node(['tools/make-pack.js', lang], dir);
    ok(r.status === 0 && /grew\s+a1-03\.drills: 22 -> 23 \(the first 22 kept, 1 new\)/.test(r.stdout), lang + ': make-pack should report the drill list that grew: ' + r.stdout + r.stderr);
    const was = loadPack(path.join(FIX, 'content/lang', lang + '.js')), now = loadPack(path.join(dir, 'content/lang', lang + '.js'));
    const extra = now.units['a1-03'].drills.pop();
    ok(extra === 'EN: TEST DRILL I will have a tea, thanks.', lang + ': the new drill should come back as EN:, got ' + extra);
    ok(JSON.stringify(now.units) === JSON.stringify(was.units) && JSON.stringify(now.levels) === JSON.stringify(was.levels), lang + ': nothing but the new drill may change in the units');
    // every translated interface string still in use is kept (the interface is being edited elsewhere: strings the code
    // has gained or dropped since the pack was made come and go)
    ok(Object.entries(was.ui).every(([k, v]) => !(k in now.ui) || now.ui[k] === v || !v), lang + ': the interface strings must be kept');
  }
  // a list that shrank: a loud warning, and its translations are dropped
  const mod = L.loadFile(f); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(JSON.stringify(mod.units[1].phrases[9][0]) + ', ' + JSON.stringify(mod.units[1].phrases[9][1]), '').replace(/,\s*\[\]\s*\n(\s*)\]/, '\n$1]'));
  ok(L.loadFile(f).units[1].phrases.length === 9, 'test setup: a1-02 should have lost a phrase');
  const r = node(['tools/make-pack.js', 'ru'], dir), now = loadPack(path.join(dir, 'content/lang/ru.js'));
  ok(/SHRANK a1-02\.phrases: 10 -> 9/.test(r.stderr) && now.units['a1-02'].phrases.every((x) => /^EN: /.test(x)), 'make-pack should warn and drop the translations of a list that shrank: ' + r.stderr);
}

/* ---------- the gate ---------- */
{
  const course = L.loadCourse(FIX), lvl = course.a1, u = lvl.units[2]; // a1-03
  const ctx = { unit: u, level: lvl, course, others: new Map() };
  const D = (o) => Object.assign({ g: 0, q: 'Vorrei ___ cappuccino con zucchero.', a: 'un', options: ['uno', 'un', 'una'], en: 'I would like a cappuccino with sugar.', why: { uno: 'only before s + consonant, z, gn, ps', una: 'cappuccino is masculine' } }, o);
  const Q = (o) => Object.assign({ q: 'What does Emma order first?', options: ['a cappuccino', 'a tea', 'a beer'], a: 0, evidence: 'Vorrei un cappuccino, per favore.', why: { 'a tea': 'x', 'a beer': 'x' } }, o);
  const W = (o) => Object.assign({ options: ['costa', 'costi', 'costo'], a: 'costa', why: { costi: 'x', costo: 'x' }, en: 'x' }, o);
  const batch = { unit: 'a1-03', drills: [
    D({}),                                                                        // d01 passes
    D({ q: '___ vorrei ___ cappuccino.' }),                                        // d02 two gaps
    D({ a: 'il' }),                                                                // d03 answer not an option
    D({ q: u.drills[0].q, a: u.drills[0].a, options: u.drills[0].options, en: u.drills[0].en, why: Object.fromEntries(u.drills[0].options.filter((o) => o !== u.drills[0].a).map((o) => [o, 'x'])) }), // d04 already in the level
    D({ q: 'Mi ___ Anna, piacere.', a: 'chiami', options: ['chiami', 'chiamo', 'chiama'], en: 'x', why: { chiamo: 'x', chiama: 'x' } }), // d05: "chiamo" makes a course sentence
    D({ q: 'Vorrei ___ ornitorinco, per favore.', why: { uno: 'x', una: 'x' } }), // d06 an unknown word, not declared
    D({ q: 'Per Anna ___ ornitorinco e due cornetti, grazie.', a: 'un', options: ['un', 'una', 'gli'], why: { una: 'x', gli: 'x' }, newWords: ['ornitorinco'] }), // d07 declared: passes
    D({ why: { uno: 'x' } }),                                                      // d08 a reason missing, and a repeat of d01
    D({ g: 5, q: 'Prendo ___ cornetto.' }),                                        // d09 g out of range
    D({ q: 'Vorrei un’altra ___ di tè.', a: 'tazza' }),                            // d10 curly apostrophe
    D({ q: 'Vorrei ____ cornetto, grazie.' }),                                      // d11 four underscores
    D({ q: 'Vorrei ___ tè, grazie.', options: ['un', 'un ', 'una'], why: { 'un ': 'x', una: 'x' } }), // d12 "un" twice, once with a space
    D({ q: 'Vorrei ___ tè, per favore.', options: ['un', 'UN', 'uno'], why: { UN: 'x', uno: 'x' } }), // d13 options differ only in capitals
    D({ q: 'Vorrei ___ ornitorinco e un tapiro.', options: ['un', 'uno', 'una'], newWords: ['ornitorinco', 'tapiro'] }), // d14 two new words
    D({ q: 'Ecco ___ acqua, signora.', a: "un'", options: ["un'", 'una', 'uno'], en: 'Here is a water, madam.', why: { una: 'x', uno: 'x' } }), // d15 the una / un' trap
    D({ q: 'Ciao! Mi ___ Anna, piacere.', a: 'chiami', options: ['chiami', 'chiamo', 'chiama'], en: 'x', why: { chiamo: 'x', chiama: 'x' } }), // d16 only the gap's own sentence is a course sentence
    W({ g: 0, q: 'Un tè ___ due euro.' }),                                          // d17 a sentence of the unit's reading text
    D({ id: 'a1-03.r1.d01', kind: 'phrases', q: 'Ecco ___ cornetto per Marco.' }), // d18 its own id and kind are ignored: passes as d18, a drill
    D({ q: 'Vorrei ___ tè con zucchero.', options: ['un', 'uno ', 'una'], why: { 'uno ': 'x', una: 'x' } }), // d19 an option with a trailing space, nothing else wrong
    D({ q: 'Vorrei ___ tè con latte.', en: 'I (formal) would like a tea with milk.' }),   // d20 (formal) inside the English
    D({ q: 'Vorrei ___ tè e un cornetto.', en: 'They (plural) would like a tea and a croissant.' }), // d21 (plural) not after "you"
  ], phrases: [
    { it: 'Un cornetto e un tè senza zucchero, grazie.', en: 'A croissant and a tea without sugar, thank you.' }, // p01 passes
    { it: 'Prendo 2 cornetti.', en: 'I will have 2 croissants.' },                  // p02 digit
    { it: u.phrases[0][0], en: u.phrases[0][1] },                                   // p03 already a phrase
    { it: 'Un cornetto.', en: 'A croissant.' },                                     // p04 two words
    { it: 'Vorrei un caffè, un tè, un cornetto e un panino con zucchero.', en: 'x' }, // p05 twelve words
    { it: 'Il cappuccino è molto buono!', en: 'The cappuccino is very good!' },   // p06 a sentence of the unit's reading text
    { it: 'Vorrei un cornetto e un tè', en: 'I would like a croissant and a tea' }, // p07 no end punctuation
    { it: 'Ciao, vorrei un tè senza zucchero.', en: 'Hi, I would like a tea without sugar. (informal)' }, // p08 a phrase with a hint
  ], dialogueQuestions: [
    Q({ q: 'What does Emma order first in the bar?', evidence: u.dialogue.lines[1][1].slice(0, 20) }), // dq01 passes
    Q({ q: 'Another one?', evidence: 'Questa frase non è nel dialogo.' }),         // dq02 evidence not in the dialogue
    Q({ q: 'Che cosa ordina Emma?' }),                                             // dq03 a dialogue question in Italian
    Q({ q: 'How much does Emma pay in the end?', a: 3 }),                          // dq04 a out of range
    Q({ q: u.dialogue.questions[0].q }),                                          // dq05 the unit already asks it
    Q({ q: 'What does Emma order first in the bar?' }),                            // dq06 repeats dq01
    Q({ q: 'What does Emma ask the barista?', evidence: "Quant'è?" }),             // dq07 evidence too short, not a whole line
    Q({ q: 'What does Emma ask at the end?', evidence: "Grazie. Quant'è?", options: ['the price', 'the way', 'the time'], why: { 'the way': 'x', 'the time': 'x' } }), // dq08 a whole short line: passes
    Q({ q: 'What does Emma want to know?', evidence: "Emma: Grazie. Quant'è?" }),  // dq09 the speaker's name in the evidence
    Q({ q: 'What does the barista bring?', options: ['the coffee', 'The coffee.', 'a tea'], why: { 'The coffee.': 'x', 'a tea': 'x' } }), // dq10 options the same but for capitals
    Q({ q: 'Emma?' }),                                                             // dq11 a question whose language cannot be told
    Q({ q: u.reading.questions[0].q, options: ['1,50 euro', '3,70 euro', '1,20 euro'], a: 0, evidence: 'Il cornetto costa un euro e venti.', why: { '3,70 euro': 'x', '1,20 euro': 'x' } }), // dq12 the reading asks it, with this answer
    Q({ q: u.reading.questions[0].q, options: ['3,70 euro', '1,50 euro', '1,20 euro'], a: 0, evidence: 'Sono tre euro e settanta.', why: { '1,50 euro': 'x', '1,20 euro': 'x' } }), // dq13 the reading asks it, with another answer: passes
  ], readingQuestions: [
    Q({ q: 'Quanto costa un tè?', options: ['due euro', 'tre euro', 'un euro'], why: { 'tre euro': 'x', 'un euro': 'x' }, evidence: 'Un tè costa due euro.' }), // rq01 Italian at A1
  ] };
  const res = L.gate(batch, ctx, 1), passed = res.passed.map((x) => x.id.split('.').pop()).join(','), why = Object.fromEntries(res.dropped.map((d) => [d.id.split('.').pop(), d.why.join('; ')]));
  ok(passed === 'd01,d07,d18,p01,dq01,dq08,dq13', 'gate: passed should be d01,d07,d18,p01,dq01,dq08,dq13, got ' + passed + ' ' + JSON.stringify(why));
  const expect = { d02: /exactly one ___/, d03: /not among the options/, d04: /already in the level/, d05: /makes a sentence the course uses/, d06: /not declared in newWords: ornitorinco/,
    d08: /no reason for the wrong option "una".*|repeats a1-03\.r1\.d01 of this batch/, d09: /g must be the index/, d10: /curly/, d11: /exactly one ___/, d12: /not distinct/, d13: /not distinct/, d14: /more than one new word/,
    d15: /"una" offered as wrong beside "un'"/, d16: /"chiamo" makes a sentence the course uses .*: Mi chiamo Anna, piacere\./, d17: /already in the level \(a1-03 reading text\)/,
    p02: /digits/, p03: /already in the level/, p04: /3-9 words, this one 2/, p05: /3-9 words, this one 12/, p06: /already in the level \(a1-03 reading text\)/,
    dq02: /not a verbatim quote/, dq03: /must be in English/, dq04: /a must be 0, 1 or 2/, dq05: /already asks this question/, dq06: /repeats a1-03\.r1\.dq01 of this batch/,
    dq07: /at least 20 characters or a whole line/, dq09: /speaker's name/, dq10: /options are not distinct/, dq11: /^the question must be in English \(could not tell its language\)$/,
    d19: /^an option starts or ends with a space$/, d20: /^\(formal\) or \(informal\) goes only at the very end/, d21: /^\(plural\) goes only right after "you"/, p08: /^a phrase carries no \(formal\), \(informal\) or \(plural\) hint$/,
    dq12: /^the unit already asks this question, with the same answer, about the other text$/, p07: /^a phrase ends with \. ! or \?$/, rq01: /must be in English/ };
  for (const [k, re] of Object.entries(expect)) ok(re.test(why[k] || ''), 'gate: ' + k + ' should be dropped for ' + re + ', got ' + (why[k] || 'nothing'));
  ok(/repeats a1-03\.r1\.d01 of this batch/.test(why.d08 || '') && /no reason for the wrong option "una"/.test(why.d08 || ''), 'gate: d08 is dropped as a repeat and for its missing reason: ' + why.d08);
  const d18 = res.passed.find((x) => x.id.endsWith('.d18'));
  ok(d18 && d18.kind === 'drills' && new Set(res.passed.map((x) => x.id)).size === res.passed.length, 'gate: a writer\'s own id and kind never stand');
  ok(JSON.stringify(res.passed[0].q) === JSON.stringify(batch.drills[0].q) && res.passed[0].options.join() === batch.drills[0].options.join(), 'gate: an item passes unchanged');
  // items of other batches and rounds (also those the solvers rejected) cannot come back
  const others = new Map([[L.norm('Vorrei un cappuccino con zucchero.'), 'a1-02.r1.d03'], ['dq:' + L.norm('What does Emma order first in the bar?'), 'a1-03.r1.dq04, rejected by the solvers']]);
  const r2 = L.gate({ unit: 'a1-03', drills: [D({})], dialogueQuestions: [Q({ q: 'What does Emma order first in the bar?', evidence: u.dialogue.lines[1][1].slice(0, 20) })] }, Object.assign({}, ctx, { others }), 2);
  ok(r2.passed.length === 0 && r2.dropped.every((d) => /already in another batch or round/.test(d.why.join())), 'gate: items of another batch or round are dropped: ' + JSON.stringify(r2.dropped.map((d) => d.why)));
  // a short course sentence made by a wrong option refuses a drill only without context (a sentence of three words or more
  // beside the gap's own, or a hint in the English): fourth fix pass, 2026-12-11
  const rCx = L.gate({ unit: 'a1-03', drills: [D({ q: 'Io sono di Roma e tu? Mi ___ Anna, piacere.', a: 'chiami', options: ['chiami', 'chiamo', 'chiama'], en: 'x', why: { chiamo: 'x', chiama: 'x' } }),
    D({ q: 'Buongiorno. Mi ___ Anna, piacere.', a: 'chiami', options: ['chiami', 'chiamo', 'chiama'], en: 'My name is Anna, nice to meet you (formal)', why: { chiamo: 'x', chiama: 'x' } })] }, ctx, 3);
  ok(rCx.dropped.every((d) => !/makes a sentence the course uses/.test(d.why.join())), 'gate: with context, a wrong option that makes a short course sentence does not refuse the drill: ' + JSON.stringify(rCx.dropped.map((d) => d.why)));
  for (const [name, b] of [['another unit', { unit: 'a1-04' }], ['an unknown list', { unit: 'a1-03', drill: [] }], ['a list that is not a list', { unit: 'a1-03', phrases: {} }]]) {
    let threw = false; try { L.gate(b, ctx, 1); } catch (e) { threw = e instanceof L.Stop; } ok(threw, 'gate: a malformed batch (' + name + ') must be refused');
  }
  // near-copies: of the unit's sentences, of the next unit's drills, of the batch's own earlier items; and overused runs of words
  const zz = { id: 'zz-09', drills: [{ q: 'Il caffè ___ buono e costa un euro.', a: 'è', options: ['è', 'ha', 'sono'], en: 'x' }] };
  const r3 = L.gate({ unit: 'a1-03', drills: [
    D({ q: "Vorrei ___ tè con un po' di latte.", en: 'I would like a tea with a little milk.' }),            // d01 the vocab example with one word changed
    { g: 0, q: 'Il tè ___ buono e costa un euro.', a: 'è', options: ['è', 'ha', 'sono'], en: 'The tea is good and costs one euro.', why: { ha: 'x', sono: 'x' } }, // d02 next week's drill
    D({ q: 'Per Anna ___ caffè e un cornetto, grazie.', en: 'A coffee and a croissant for Anna, thanks.' }),  // d03 passes
  ], phrases: [
    { it: 'Per Anna un caffè e un cornetto.', en: 'A coffee and a croissant for Anna.' },     // p01 d03's sentence, shortened
    { it: 'Qui un caffè costa due euro, un cornetto uno.', en: 'Here a coffee costs two euros, a croissant one.' }, // p02 "costa due euro": the reading and this, 2
    { it: 'Ecco il conto: il panino costa due euro.', en: 'Here is the bill: the sandwich costs two euros.' }, // p03 3
    { it: 'Scusi, quanto costa due euro?', en: 'Excuse me, how much is two euros?' },                       // p04 a fourth: dropped
  ] }, Object.assign({}, ctx, { next: zz }), 3);
  const why3 = Object.fromEntries(r3.dropped.map((d) => [d.id.split('.').pop(), d.why.join('; ')]));
  ok(r3.passed.map((x) => x.id.split('.').pop()).join() === 'd03,p02,p03', 'near: d03, p02, p03 pass, got ' + r3.passed.map((x) => x.id) + ' ' + JSON.stringify(why3));
  ok(/^a near-copy of a1-03 vocab \d+: Vorrei un caffè con un po' di latte\. \(build new sentences from the vocabulary\)$/.test(why3.d01 || ''), 'near: a vocab example with one word changed: ' + why3.d01);
  ok(/^a near-copy of zz-09 drill 0 \(next unit\): Il caffè è buono e costa un euro\./.test(why3.d02 || ''), 'near: next week\'s drill: ' + why3.d02);
  ok(/^a twin of a1-03\.r3\.d03 of this batch: Per Anna un caffè e un cornetto, grazie\.$/.test(why3.p01 || ''), 'near: a phrase on the same sentence as a drill: ' + why3.p01);
  ok(/^"costa due euro" is already in 3 items of this unit and batch: overused$/.test(why3.p04 || ''), 'props: the fourth item with one run of words: ' + why3.p04);
  // the measure itself
  for (const [x, y, want] of [['Da bambina ero molto vivace.', 'Da bambina ero molto timida.', true], ['Mentre io cucinavo, mio marito ascoltava la radio.', 'Mentre cucinavo, ascoltavo la radio.', true],
    ['Dammi la ricetta, vado io in farmacia.', 'Anna, dammi la ricetta: vado io in farmacia.', true], ['Il treno è più comodo dell\'autobus.', 'Il treno è più economico dell\'aereo.', true],
    ['Sabato abbiamo visitato il centro storico.', 'Sabato abbiamo visitato un museo.', false], ['Eravamo tutti bagnati, ma ridevamo.', 'Eravamo tutti bagnati.', false], ['Il caffè è buono.', 'Il tè è buono.', true], ['Il caffè è buono.', 'Il conto, per favore.', false],
    ['Mi sono vestita in cinque minuti.', 'Oggi mi sono lavato e vestito in cinque minuti. Non mi sono fatto la barba!', true], ['Oggi mi sono lavato e vestito in cinque minuti. Non mi sono fatto la barba!', 'Mi sono vestita in cinque minuti.', false]])
    ok(L.nearCopy(x, y) === want, 'nearCopy(' + x + ', ' + y + ') should be ' + want);
  // the language test on questions holds for every existing question (a unit with qlang "it" asks in Italian)
  for (const l of L.LEVELS) for (const x of course[l].units) {
    const want = (k) => (x.qlang === 'it' ? 'it' : L.questionLang(k, course[l].level));
    x.dialogue.questions.forEach((q) => ok(L.langOf(q.q) === want('dialogueQuestions'), x.id + ': dialogue question language misread: ' + q.q));
    x.reading.questions.forEach((q) => ok(L.langOf(q.q) === want('readingQuestions'), x.id + ': reading question language misread: ' + q.q));
  }
  ok(L.langOf('What does "Quanto costa il cornetto?" mean here?') === 'en' && L.langOf('Che cosa vuol dire "How much"?') === 'it', 'language: words in quotation marks do not count');
  let threw = false; try { L.uniqueIds([{ id: 'x' }, { id: 'x' }], 't'); } catch (e) { threw = e instanceof L.Stop; } ok(threw, 'duplicate ids must be refused');
}

/* ---------- the word check: numerals, and endings only once the course teaches them ---------- */
{
  // the tests' A2-B2 (cut) with the real, rebuilt A1: L.TAUGHT names the rebuilt A1's units
  const course = L.loadCourse(FIX); course.a1 = L.loadFile(path.join(ROOT, 'content/a1.js'));
  for (const w of ['venticinque', 'ventuno', 'ventotto', 'ventitré', 'novantanove', 'cento', 'centotto', 'trecentoquarantadue', 'mille', 'duemila', 'duemilaventi', 'millenovecentonovantotto', 'zero', 'diciassette', 'sessant', 'vent'])
    ok(L.isNumeral(w), 'numeral: ' + w);
  for (const w of ['ventiuno', 'ventiotto', 'venttre', 'quarantamille', 'dodicimilla', 'novanta' + 'tre' + 'x', 'treno', 'settembre'])
    ok(!L.isNumeral(w), 'not a numeral: ' + w);
  // each ending is known from the unit that teaches it, not one unit before
  for (const [before, at, w] of [['a1-01', 'a1-02', 'venticinque'], ['a1-03', 'a1-04', 'parla'], ['a1-06', 'a1-07', 'finiscono'], ['a1-17', 'a1-18', 'pensato'], ['a2-02', 'a2-03', 'parlavo'],
    ['a2-04', 'a2-05', 'comprarlo'], ['a2-06', 'a2-07', 'parlerò'], ['a2-07', 'a2-08', 'velocissimo'], ['a2-09', 'a2-10', 'parlando'], ['a2-10', 'b1-01', 'parlerei'], ['b1-08', 'b1-09', 'parlassi'], ['b2-02', 'b2-03', 'parlò']]) {
    ok(!L.lexicon(course, before).isKnown(w) && L.lexicon(course, at).isKnown(w), 'word check: "' + w + '" should be unknown at ' + before + ' and known at ' + at);
  }
  // the first real A1 run: words the old check dropped though the course teaches them (at the rebuilt A1's units)
  for (const [u, w] of [['a1-06', 'cani'], ['a1-08', 'ascoltiamo'], ['a1-03', 'novantotto'], ['a2-02', 'divertiamo'], ['a2-02', 'lavarti']]) ok(L.lexicon(course, u).isKnown(w), 'word check: "' + w + '" is known at ' + u);
  ok(L.unknownWords('Paolo parla bene.', L.lexicon(course, 'a1-02')).join() === 'parla', 'word check: a shared beginning no longer makes a word known');
  // forms of verbs met only in other tenses (cercavo gives cercato), irregular -iuto, cut-short words, doubled pronouns after
  // a one-syllable imperative, B-level endings; and words the course has not met stay unknown
  for (const [u, w, want] of [['a2-04', 'cercato', true], ['a1-06', 'cercato', false], ['a2-04', 'aspettato', true], ['a2-04', 'piaciuto', true], ['a2-08', 'qual', true], ['a2-08', 'moltissimo', true], ['a2-06', 'moltissimo', false],
    ['a2-09', 'dammi', true], ['a2-08', 'dammi', false], ['a2-09', 'stammi', true], ['a2-09', 'vacci', true], ['a2-08', 'vacci', false], ['a2-09', 'stammo', false], ['b2-05', 'aver', true], ['b1-01', 'cercherebbe', true], ['a2-10', 'cercherebbe', false], ['b1-09', 'cercassero', true], ['b1-08', 'cercassero', false],
    ['b2-03', 'aspettarono', true], ['b2-02', 'aspettarono', false], ['a2-01', 'ripido', false], ['a2-09', 'attenta', false], ['a2-04', 'zampettato', false], ['b2-10', 'zampettassero', false], ['b2-10', 'quel', true], ['a2-08', 'quartieri', true]])
    ok(L.lexicon(course, u).isKnown(w) === want, 'word check: "' + w + '" at ' + u + ' should be ' + (want ? 'known' : 'unknown'));
  ok(!L.lexicon(course, 'a1-08').isKnown('pettinarti') && L.lexicon(course, 'a1-09').isKnown('pettinarti'), 'word check: a reflexive pronoun joined to an infinitive from a1-09 (reflexive verbs, since the rebuild)');
  // forms of one tense share a stem, also in irregular verbs: a future known only as zampetterò gives zampetterete from a2-07
  const c3 = L.clone(course); c3.a1.units[0].vocab.push(['zampetterò', 'I will scamper', 'Il gatto è piccolo.']);
  ok(!L.lexicon(c3, 'a2-06').isKnown('zampetterete') && L.lexicon(c3, 'a2-07').isKnown('zampetterete'), 'word check: another form of a known tense');
  // a verb the course shows only as an infinitive: its forms come from the endings alone
  const c2 = L.clone(course); c2.a1.units[0].vocab.push(['zampettare', 'to scamper', 'Il gatto è piccolo.']);
  ok(!L.lexicon(c2, 'a1-03').isKnown('zampettiamo') && L.lexicon(c2, 'a1-04').isKnown('zampettiamo') && !L.lexicon(c2, 'a1-17').isKnown('zampettato') && L.lexicon(c2, 'a1-18').isKnown('zampettato'), 'word check: endings on a verb known only as an infinitive');
  // the table of where each ending is taught still matches the grammar headings
  const all = L.LEVELS.flatMap((l) => course[l].units);
  for (const [k, id] of Object.entries(L.TAUGHT)) { const u = all.find((x) => x.id === id), re = L.TAUGHT_HEADING[k]; ok(u && (!re || u.grammar.some((g) => re.test(g.h))), 'TAUGHT.' + k + ': ' + id + ' should have a heading like ' + re); }
}

/* ---------- the rebuilt A1 (the switch): nothing A2-B2 rely on was lost, and A2 says what is revision ---------- */
{
  // every word form of the A1 before the rebuild that A2-B2 use is still known by the end of the new A1 (a form the new A1
  // uses, or one made with an ending it teaches), or is dropped there on purpose
  const course = L.loadCourse(ROOT), last = (l) => course[l].units[course[l].units.length - 1].id;
  const before = require('./fixtures/a1-before-rebuild-words.json').words, up = L.knownWords({ a2: course.a2, b1: course.b1, b2: course.b2 }, last('b2')), lex = L.lexicon(course, last('a1'));
  const DROPPED = { berlino: 'a city named in an old drill; A2 names it as a proper name', ed: 'the form of e before a vowel: no new A1 text needs it', meno: 'clock times (le due meno un quarto) are Le basi t2, t3, linked from a1-09',
    ete: 'the ending -ete in an old table cell, not a word' };
  const lost = before.filter((w) => up.has(w) && !lex.isKnown(w) && !DROPPED[w]);
  ok(before.length > 900 && !lost.length, 'the new A1 keeps every word form of the old A1 that A2-B2 use (or drops it on purpose): ' + lost.join(', '));
  ok(Object.keys(DROPPED).every((w) => before.includes(w) && !lex.isKnown(w)), 'every word dropped on purpose was in the old A1 and is not in the new one');
  // A2's sections that the new A1 now teaches are revision: their first sentence says so (plan: only that sentence changed)
  const A2 = Object.fromEntries(course.a2.units.map((u) => [u.id, u]));
  for (const [id, g] of [['a2-01', 2], ['a2-02', 0], ['a2-03', 1], ['a2-05', 0], ['a2-06', 1], ['a2-09', 0], ['a2-09', 1], ['a2-10', 1]])
    ok(/^You (met|already know)\b[^.]*\bin A1\b/.test(A2[id].grammar[g].body), id + ' "' + A2[id].grammar[g].h + '": the first sentence says it was met in A1');
}

/* ---------- the accept rule ---------- */
{
  const it = { id: 'x.r1.d01', kind: 'drills', q: 'Io ___ Marco.', a: 'sono', options: ['sono', 'sei', 'è'] }, ph = { id: 'x.r1.p01', kind: 'phrases', it: 'Ciao.', en: 'Hi.' };
  const qn = { id: 'x.r1.dq01', kind: 'dialogueQuestions', q: 'Who?', options: ['a', 'b', 'c'], a: 2 };
  const W = (x) => ({ v: 'wrong', because: x.kind === 'drills' ? 'grammar' : 'text' });
  const right = (x, s, o) => { const opts = L.solverOptions(x, s), key = opts.find((y) => y.i === L.keyIndex(x)); return Object.assign({ id: x.id, pick: key.letter, others: Object.fromEntries(opts.filter((y) => y !== key).map((y) => [y.letter, W(x)])), natural: 'yes' }, x.kind === 'drills' ? { faithful: 'yes' } : {}, o || {}); };
  ok(L.judge(it, { s1: right(it, 's1'), s2: right(it, 's2') }).length === 0 && L.judge(qn, { s1: right(qn, 's1'), s2: right(qn, 's2') }).length === 0, 'accept: both pick the key, reject the rest, natural, faithful: accepted');
  const wrongPick = right(it, 's2'); wrongPick.pick = L.solverOptions(it, 's2').find((x) => x.i === 1).letter; wrongPick.others = Object.fromEntries(L.solverOptions(it, 's2').filter((x) => x.i !== 1).map((x) => [x.letter, W(it)]));
  ok(/s2 picked "sei"/.test(L.judge(it, { s1: right(it, 's1'), s2: wrongPick }).join()), 'accept: a solver who picks another option drops the item');
  for (const v of ['possible', 'unsure']) {
    const o = right(it, 's1'); o.others[Object.keys(o.others)[1]] = { v };
    ok(new RegExp('is ' + v).test(L.judge(it, { s1: o, s2: right(it, 's2') }).join()), 'accept: an option called ' + v + ' drops the item');
    const q2 = right(qn, 's2'); q2.others[Object.keys(q2.others)[0]] = { v };
    ok(new RegExp('is ' + v).test(L.judge(qn, { s1: right(qn, 's1'), s2: q2 }).join()), 'accept: a question option called ' + v + ' drops the question');
  }
  ok(/natural unsure/.test(L.judge(it, { s1: right(it, 's1'), s2: right(it, 's2', { natural: 'unsure' }) }).join()), 'accept: natural unsure drops the item');
  ok(/natural no/.test(L.judge(qn, { s1: right(qn, 's1', { natural: 'no' }), s2: right(qn, 's2') }).join()), 'accept: a question found not natural is dropped');
  for (const f of ['no', 'unsure']) ok(new RegExp('faithful ' + f).test(L.judge(it, { s1: right(it, 's1', { faithful: f }), s2: right(it, 's2') }).join()), 'accept: a drill whose English is ' + f + ' faithful is dropped');
  ok(L.judge(ph, { s1: { natural: 'yes', faithful: 'yes' }, s2: { natural: 'yes', faithful: 'yes' } }).length === 0 && /faithful no/.test(L.judge(ph, { s1: { natural: 'yes', faithful: 'yes' }, s2: { natural: 'yes', faithful: 'no' } }).join())
    && /faithful unsure/.test(L.judge(ph, { s1: { natural: 'yes', faithful: 'unsure' }, s2: { natural: 'yes', faithful: 'yes' } }).join()), 'accept: phrases need natural and faithful from both');
  for (const [name, list, s, items] of [['a missing verdict', [], 's1'], ['a letter that is not an option', [Object.assign(right(it, 's1'), { pick: 'D' })], 's1'], ['an unknown word', [right(it, 's1', { natural: 'maybe' })], 's1'],
    ['a drill without faithful', [Object.assign(right(it, 's1'), { faithful: undefined })], 's1'], ['s1\'s letters in s2\'s file', [right(it, 's1')], 's2'], ['an item answered twice', [right(it, 's1'), right(it, 's1')], 's1'],
    ['a wrong without because', [(() => { const x = right(it, 's1'); delete x.others[Object.keys(x.others)[0]].because; return x; })()], 's1'],
    ['a question\'s because on a gap sentence', [(() => { const x = right(it, 's1'); x.others[Object.keys(x.others)[0]].because = 'absent'; return x; })()], 's1'],
    ['a gap sentence\'s because on a question', [(() => { const x = right(qn, 's1'); x.others[Object.keys(x.others)[0]].because = 'english'; return x; })()], 's1', [qn]],
    ['a bare "wrong"', [(() => { const x = right(it, 's1'); x.others[Object.keys(x.others)[0]] = 'wrong'; return x; })()], 's1']]) {
    let threw = false; try { L.checkVerdicts(list, items || [it], s, 'f'); } catch (e) { threw = e instanceof L.Stop; } ok(threw, 'verdicts: ' + name + ' must be refused');
  }
  // each solver sees the options in an order of its own, not the writer's: over many items the key lands everywhere
  for (const s of ['s1', 's2']) {
    const at = new Set(); for (let n = 0; n < 30; n++) { const x = Object.assign({}, it, { id: 'y.r1.d' + n }); at.add(L.solverOptions(x, s).findIndex((o) => o.i === 0)); }
    ok(at.size === 3, s + ' should see the writer\'s first option in every position, saw ' + [...at]);
  }
  // and the two solvers' orders differ from each other
  ok([...Array(20).keys()].some((n) => { const x = Object.assign({}, it, { id: 'z.r1.d' + n }); return L.solverOptions(x, 's1').map((o) => o.i).join() !== L.solverOptions(x, 's2').map((o) => o.i).join(); }), 'the two solvers must not see the same order every time');
  ok(L.checkVerdicts([right(it, 's1')], [it], 's1', 'f').size === 1 && L.checkVerdicts([right(qn, 's2', { others: Object.fromEntries(L.solverOptions(qn, 's2').filter((y) => y.i !== 2).map((y, n) => [y.letter, n ? { v: 'wrong', because: 'absent' } : { v: 'possible' }])) })], [qn], 's2', 'f').size === 1, 'verdicts: wrong with a reason, possible without one');
  // reasons kept per option text
  ok(JSON.stringify(L.reasonsOf(it, right(it, 's1'), 's1')) === JSON.stringify({ sei: 'grammar', 'è': 'grammar' }) || JSON.stringify(L.reasonsOf(it, right(it, 's1'), 's1')) === JSON.stringify({ 'è': 'grammar', sei: 'grammar' }), 'reasons are kept by option: ' + JSON.stringify(L.reasonsOf(it, right(it, 's1'), 's1')));
  // a plant is caught only when the field its must names is not clean
  const pd = Object.assign({}, it, { must: 'faithful' }), pq = Object.assign({}, qn, { must: 'any' });
  ok(!L.plantCaught(pd, right(pd, 's1'), 's1') && L.plantCaught(pd, right(pd, 's1', { faithful: 'unsure' }), 's1') && !L.plantCaught(pd, right(pd, 's1', { natural: 'no' }), 's1'), 'plants: a drill plant is caught by faithful only');
  ok(!L.plantCaught(pq, right(pq, 's1'), 's1') && L.plantCaught(pq, right(pq, 's1', { natural: 'no' }), 's1') && L.plantCaught(pq, right(pq, 's1', { note: 'no option fits' }), 's1')
    && L.plantCaught(pq, (() => { const x = right(pq, 's1'); x.others[Object.keys(x.others)[0]] = { v: 'unsure' }; return x; })(), 's1'), 'plants: a question plant is caught by natural, a note, or an option not called wrong');
  // no option right: pick null, "", "none", "-" or left out; others may be whole, partial or missing; the item is dropped
  for (const pick of [null, '', 'none', '-', 'None', undefined]) for (const others of ['all', 'two', 'none']) {
    const v = right(qn, 's1', { note: 'none fits' }); if (pick === undefined) delete v.pick; else v.pick = pick;
    if (others === 'two') delete v.others[Object.keys(v.others)[0]]; if (others === 'none') delete v.others; if (others === 'all') v.others[L.solverOptions(qn, 's1').find((y) => y.i === 2).letter] = { v: 'wrong', because: 'text' };
    let got = null; try { got = L.checkVerdicts([v], [qn], 's1', 'f').get(qn.id); } catch (e) { ok(false, 'verdicts: no option right (' + JSON.stringify(pick) + ', ' + others + ') must be taken: ' + e.message); continue; }
    ok(got.pick === null && L.judge(qn, { s1: got, s2: right(qn, 's2') }).join() === 's1: no option is right (none fits)', 'accept: "no option is right" drops the item: ' + L.judge(qn, { s1: got, s2: right(qn, 's2') }));
    ok(L.plantCaught(pq, got, 's1') && L.plantCaught(Object.assign({}, qn, { kind: 'drills', must: 'faithful', a: 'c' }), Object.assign({}, got, { faithful: 'yes' }), 's1'), 'plants: "no option is right" catches a plant, whatever its must');
  }
  for (const pick of ['Q', 'AB', 7]) { let threw = false; try { L.checkVerdicts([right(qn, 's1', { pick })], [qn], 's1', 'f'); } catch (e) { threw = e instanceof L.Stop; } ok(threw, 'verdicts: a pick that is neither a letter nor "none" must be refused: ' + pick); }
  // a letter pick with natural no stays as before: dropped for natural, and not as "no option is right"
  ok(L.judge(qn, { s1: right(qn, 's1', { natural: 'no' }), s2: right(qn, 's2') }).join() === 's1: natural no', 'accept: a letter pick with natural no is dropped for natural');
  ok(L.solverOptions(it, 's1').every((o) => /[ABC]/.test(o.letter)) && L.solverOptions(it, 's2').every((o) => /[XYZ]/.test(o.letter)), 'the solvers have letters of their own');
}

/* ---------- plants come from the batch's unit or earlier ones ---------- */
{
  const course = L.loadCourse(FIX), a1 = course.a1.units, ids = (n) => a1.slice(0, n + 1).flatMap((u) => u.drills);
  for (const [n, name] of [[0, 'a1-01.r1'], [0, 'a1-01.r2'], [4, 'a1-05.r1'], [11, 'a1-12.r1']]) {
    const p = L.plantsFor(course, 'a1', a1[n].id, name, []), d = p[0], pool = ids(n);
    ok(pool.some((x) => x.q === d.q && x.a === d.a) && pool.some((x) => x.en === d.en) && p[2].kind === 'drills' && pool.some((x) => x.q === p[2].q) && !p.notes.some((x) => /drills|trap/.test(x)), 'plants: ' + name + ' draws its swapped drills from ' + a1[n].id + ' and earlier only');
  }
  // traps: a question trap only for its own unit, drill and phrase traps of the unit or earlier, else the nearest later unit (noted)
  const T = (unit, kind, x) => Object.assign({ unit, kind, must: 'natural' }, kind === 'phrases' ? { it: 'Trappola ' + unit + '.', en: 'Trap.' } : kind === 'drills' ? { q: 'Trappola ' + unit + ' ___.', a: 'x', options: ['x', 'y', 'z'], en: 'T.' } : { q: 'Trap ' + unit + '?', options: ['a', 'b', 'c'], a: 0 }, x);
  const traps = L.checkTraps([T('a1-10', 'drills'), T('a1-09', 'drills'), T('a1-06', 'dialogueQuestions'), T('a1-03', 'phrases')], 't');
  const third = (u) => { const p = L.plantsFor(course, 'a1', u, u + '.r1', traps); return [p[2].source === 'hand-written trap' ? (p[2].it || p[2].q) : 'swap', p.notes.filter((x) => /drills|trap/.test(x)).join()]; };
  ok(third('a1-02')[0] === 'Trappola a1-03.' && /later unit a1-03 \(none up to a1-02\)/.test(third('a1-02')[1]), 'plants: with no trap up to a1-02, the nearest later unit\'s, noted: ' + third('a1-02'));
  ok(third('a1-05')[0] === 'Trappola a1-03.' && !third('a1-05')[1], 'plants: a1-05 takes the a1-03 trap: ' + third('a1-05'));
  ok(['Trappola a1-03.', 'Trap a1-06?'].includes(third('a1-06')[0]) && third('a1-08')[0] === 'Trappola a1-03.', 'plants: a question trap only in its own unit: ' + third('a1-06') + ' / ' + third('a1-08'));
  let threw = false; try { L.checkTraps([{ kind: 'phrases', it: 'X.', en: 'X.', must: 'natural' }], 't'); } catch (e) { threw = /names its unit/.test(e.message); } ok(threw, 'traps: a trap without its unit is refused');
  // a pool too small: the nearest later units, noted
  const c2 = L.clone(course); c2.a1.units[0].drills = c2.a1.units[0].drills.slice(0, 1);
  const p2 = L.plantsFor(c2, 'a1', 'a1-01', 'a1-01.r1', []);
  ok(/also from a1-02 \(too few up to a1-01\)/.test(p2.notes.join()), 'plants: a pool too small borrows from the next unit, noted: ' + p2.notes);
}

/* ---------- the question plant: its replacing option from a question of the same kind ---------- */
{
  for (const [q, k] of [['How much does the coffee cost?', 'amount'], ['When does Sara arrive?', 'time'], ['Where does Marco live?', 'place'], ['Who pays the bill?', 'person'], ['Why is Anna late?', 'reason'],
    ['How does Sara travel?', 'manner'], ['Did Marco like the film?', 'yesno'], ['What does Emma order?', 'what'], ['What will she do tomorrow?', 'action'], ['What do they decide to give Silvia?', 'what'], ['What was Marta doing when the lights went out?', 'action'], ['What happened at the station?', 'action'], ['Che cosa fa Marco il sabato?', 'action'], ['Quando parte il treno?', 'time'], ['Chi ha telefonato?', 'person']]) ok(L.questionKind(q) === k, 'questionKind(' + q + ') should be ' + k + ', got ' + L.questionKind(q));
  const course = L.loadCourse(FIX); let fromOther = 0;
  for (const lv of L.LEVELS) for (const u of course[lv].units) {
    const ps = L.plantsFor(course, lv, u.id, u.id + '.r1', []), p = ps[1], qs = p.kind === 'dialogueQuestions' ? u.dialogue.questions : u.reading.questions, src = qs.find((q) => q.q === p.q), swapped = p.options[p.a];
    const [dUnit, dq] = [p.donor.slice(0, p.donor.indexOf(': ')), p.donor.slice(p.donor.indexOf(': ') + 2)], du = course[lv].units.find((x) => x.id === dUnit);
    const donor = du && du.dialogue.questions.concat(du.reading ? du.reading.questions : []).find((q) => q.q === dq && q.options.includes(swapped));
    ok(src && donor && p.hide[0] === src.q && donor.options.includes(swapped) && donor.options[donor.a] !== swapped && !src.options.includes(swapped), u.id + ': the question plant takes a wrong option of its donor: ' + p.donor);
    const kindInLevel = course[lv].units.some((x) => x.dialogue.questions.concat(x.reading ? x.reading.questions : []).some((q) => q !== src && L.questionKind(q.q) === L.questionKind(src.q)));
    ok(kindInLevel ? L.questionKind(src.q) === L.questionKind(donor && donor.q) : ps.notes.some((n) => /of another kind/.test(n)), u.id + ': the replacing option comes from a question of the same kind where the level has one: ' + src.q + ' / ' + (donor && donor.q));
    if (dUnit === u.id) ok(p.hide.length === 2 && p.hide[1] === dq && qs.includes(donor), u.id + ': a donor on the same text is hidden from the packet too');
    else { fromOther++; ok(p.hide.length === 1 && ps.notes.some((n) => n.indexOf(dUnit) >= 0) && !qs.some((q) => q !== src && L.questionKind(q.q) === L.questionKind(src.q)), u.id + ': a donor from another unit only when the text has none of that kind, and noted: ' + ps.notes); }
  }
  ok(fromOther > 0, 'plants: some units take their donor from another unit');
}

/* ---------- textual edits: reload and compare ---------- */
{
  const src = fs.readFileSync(path.join(FIX, 'content/a2.js'), 'utf8'), mod = L.loadSource(src, 'a2'), exp = L.clone(mod), u = exp.units[3];
  const d = { q: 'Ieri ___ tardi.', a: 'sono uscito', options: ['ho uscito', 'sono uscito', 'uscivo'], en: 'Yesterday I went out late.', g: 0 }, p = ['Una frase "con" virgolette.', 'A sentence.'], q = { q: 'Why?', options: ['a', 'b', 'c'], a: 2 };
  u.drills.push(d); u.phrases.push(p); u.dialogue.questions.push(q); u.reading.questions.push(q);
  const out = L.appendText(src, [{ unit: u.id, where: 'drills', items: [d] }, { unit: u.id, where: 'phrases', items: [p] }, { unit: u.id, where: 'dialogue.questions', items: [q] }, { unit: u.id, where: 'reading.questions', items: [q] }]);
  let fine = true; try { L.sameAs(out, exp, 'a2'); } catch (e) { fine = false; ok(false, 'append: ' + e.message); }
  ok(fine && out.split('\n').length === src.split('\n').length + 4, 'append: four lines added, nothing else');
  let caught = false; try { L.sameAs(out.replace('Yesterday I went out late.', 'Changed.'), exp, 'a2'); } catch (e) { caught = e instanceof L.Stop; } ok(caught, 'reload-and-compare must catch a change that was not intended');
  const tagged = L.tagText(src, mod, { 'a2-01': { 0: 1, 3: 0 } }), te = L.clone(mod); te.units[0].drills[0].g = 1; te.units[0].drills[3].g = 0;
  try { L.sameAs(tagged, te, 'a2'); } catch (e) { ok(false, 'tag: ' + e.message); }
  let refused = false; try { L.tagText(tagged, L.loadSource(tagged, 'a2'), { 'a2-01': { 0: 2 } }); } catch (e) { refused = e instanceof L.Stop; } ok(refused, 'tag: a drill that already has another g must be refused');
  const rp = L.replaceText(src, 'a2-02', 'phrases', 3, ['Una frase nuova.', 'A new sentence.']), re = L.clone(mod); re.units[1].phrases[3] = ['Una frase nuova.', 'A new sentence.'];
  try { L.sameAs(rp, re, 'a2'); } catch (e) { ok(false, 'replace: ' + e.message); }
  ok(rp.split('\n').length === src.split('\n').length, 'replace: the line count stays');
}

/* ---------- the whole pipeline on a scratch copy (stand-in agents) ---------- */
{
  const RUN = path.join(ROOT, 'tools/content/run.js');
  const dir = copyCourse(path.join(tmp, 'pipe')), flow = path.join(tmp, 'flow'), R = ['--root', dir, '--flow', flow, '--units', 'b1-06'];
  const cli = (...a) => { const r = node([RUN, ...a, ...R]); if (r.status !== 0) errs.push('pipeline ' + a.join(' ') + ': ' + r.stderr + r.stdout); return r; };
  const put = (f, x) => { fs.mkdirSync(path.dirname(path.join(flow, f)), { recursive: true }); fs.writeFileSync(path.join(flow, f), typeof x === 'string' ? x : JSON.stringify(x)); };
  const read = (f) => JSON.parse(fs.readFileSync(path.join(flow, f), 'utf8'));
  const refuses = (what, re, ...a) => { const r = node([RUN, ...a, ...R]); ok(r.status === 1 && /^refused: /.test(r.stderr) && (!re || re.test(r.stderr)), 'pipeline must refuse ' + what + ': ' + r.stdout + r.stderr); };
  refuses('writing before tagging', /tag/, 'write', 'b1');
  cli('tag', 'prepare', 'b1');
  refuses('a tag import without answers', null, 'tag', 'import', 'b1');
  const s1 = new Set([1, 4, 6, 7, 11, 12, 13, 17, 18, 21]), tags = (who) => ({ unit: 'b1-06', tags: [...Array(22).keys()].map((i) => ({ i, g: who === 'b' && i === 3 ? null : s1.has(i) ? 1 : 0 })) });
  put('raw/tag/a/b1-06.json', { unit: 'b1-06', tags: [{ i: 0, g: 9 }] }); put('raw/tag/b/b1-06.json', tags('b'));
  refuses('malformed tags', null, 'tag', 'import', 'b1');
  put('raw/tag/a/b1-06.json', tags('a'));
  cli('tag', 'import', 'b1'); cli('tag', 'apply', 'b1'); cli('tag', 'apply', 'b1'); // the second run changes nothing
  const tagged = L.loadFile(path.join(dir, 'content/b1.js')).units[5].drills;
  ok(tagged[3].g === undefined && tagged[1].g === 1 && tagged[0].g === 0, 'tag: agreed tags written, a disagreement left untagged');
  cli('write', 'b1');
  const wp = fs.readFileSync(path.join(flow, 'packets/write/b1-06.r1.md'), 'utf8');
  ok(/nella mia camera/.test(wp) && /no more than five drills of a section may share one set of options/.test(wp) && /Translate Italian `bar` as café/.test(wp) && /Keep people consistent/.test(wp)
    && /the way the text itself writes it/.test(wp) && /\(formal\) or \(informal\) only at the very end/.test(wp) && /Phrases carry no such hints/.test(wp), 'write: the packet has the new rules');
  ok(/A short batch of good drills is better than a full batch of near-copies/.test(wp) && /or one that differs from it by a single word/.test(wp) && /These counts include spares/.test(wp) && /Dialogue questions are in English/.test(wp) && /Reading questions are in Italian/.test(wp) && /Grammar of the earlier units[\s\S]*b1-05: /.test(wp), 'write: the packet says counts include spares, the languages, and earlier grammar');
  // the cap: the one drill without a section counts; with room for 26 the asked 5 include spares
  ok(/The unit has 22 drills, 1 of them in no section \(they count towards the cap all the same\); the cap of 48 leaves room for 26 more: the counts above, 5 in all, include the spares\./.test(wp)
    && /Drills for section 0 \([^)]*\): 2 \(it has 11, wants 12; room for 1 here\)/.test(wp), 'write: the cap and the untagged drills are spelled out: ' + (wp.match(/## Counts to write[\s\S]*?## Rules/) || [''])[0]);
  ok(/at least a quarter of the drills must have the contrast form as the right answer/.test(wp) && /each form in the section's table should be the right answer at least once/.test(wp), 'write: per section, the contrast form and every form of the table');
  ok(/Build new sentences from the vocabulary\. A sentence of this packet .* will be dropped/.test(wp) && /may be in at most three items of the unit and your batch together/.test(wp)
    && /all three options answer the question asked and are of the same kind and form/.test(wp) && /The gap and its three options must differ in what the section teaches/.test(wp) && /Do not contradict the facts of this unit/.test(wp), 'write: the rules on near-copies, props, options of one kind, the gap, facts');
  const b7 = L.loadFile(path.join(dir, 'content/b1.js')).units[6], u6 = L.loadFile(path.join(dir, 'content/b1.js')).units[5];
  ok(new RegExp('### Next week: b1-07 \\(do not preempt[^\\n]*\\n\\nGrammar: ' + b7.grammar[0].h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(wp) && wp.indexOf('- ' + L.fill(b7.drills[0].q, '[' + b7.drills[0].a + ']')) > 0, 'write: next week\'s grammar and drills are shown');
  const speaker = u6.dialogue.lines[0][0], factLine = u6.dialogue.lines.map((l) => l[1]).flatMap(L.sentencesOf).find((t) => t.indexOf(speaker) >= 0);
  const facts = (wp.match(/### Facts of this unit \(do not contradict\)\n\nPeople and places: ([^\n]*)\n\n([\s\S]*?)\n\n###/) || []);
  ok(facts[1] && facts[1].split(', ').includes(speaker) && (!factLine || facts[2].indexOf('- ' + factLine) >= 0) && facts[2].split('\n').every((l) => facts[1].split(', ').some((n) => l.indexOf(n) >= 0) && l.split(' ').length >= 4), 'write: the facts name the unit\'s people and only list sentences that name them: ' + facts.slice(1).join(' | '));
  ok((wp.match(/do not ask what these already ask, even in other words/g) || []).length === 2, 'write: both texts\' existing questions come with "do not ask again"');
  ok(/a fixed expression that no section of this unit teaches/.test(fs.readFileSync(path.join(flow, 'packets/tag/b1-06.md'), 'utf8')), 'tag: a fixed expression is null only when no section teaches it');
  put('raw/write/b1-06.r1.json', '{ "unit": "b1-06", "drills": [ }');
  refuses('a writer batch that is not JSON', /not valid JSON/, 'check', 'b1');
  const line = L.loadFile(path.join(dir, 'content/b1.js')).units[5].dialogue.lines[3][1];
  const RQ = (q, options, a, evidence) => ({ q, options, a, evidence, why: Object.fromEntries(options.filter((o, i) => i !== a).map((o) => [o, 'WHYMARK'])) });
  const batch1 = { unit: 'b1-06',
    drills: [{ g: 0, q: 'Quando siamo arrivati al porto, la nave ___ già partita.', a: 'era', options: ['aveva', 'è', 'era'], en: 'When we got to the port, the ship had already left.', why: { aveva: 'WHYMARK essere', è: 'WHYMARK order' }, newWords: ['nave'] }],
    phrases: [{ it: 'Non è mai stato in un posto così tranquillo.', en: 'He has never been to such a quiet place.' }],
    dialogueQuestions: [RQ('Why did they have to take a long detour?', ['an accident on the motorway', 'a strike', 'bad weather'], 0, line.slice(line.indexOf('c\'era'), line.indexOf('c\'era') + 40))],
    readingQuestions: [RQ("Dove si trovava l'albergo scelto dalla scrittrice?", ['Vicino al mare', 'In centro', "Vicino all'aeroporto"], 0, 'avevo scelto un albergo vicino al mare'),
      RQ('Quando aveva prenotato il volo?', ['A marzo', 'A gennaio', 'A luglio'], 1, 'avevo prenotato il volo a gennaio'),
      RQ('Quante ore hanno aspettato?', ['Una', 'Due', 'Tre'], 2, 'Abbiamo aspettato tre ore.')] };
  put('raw/write/b1-06.r1.json', batch1);
  cli('check', 'b1');
  const items = read('checked/b1-06.r1.json');
  ok(items.length === 6, 'check: all six fake items pass the gate: ' + JSON.stringify(read('log/gate-b1-06.r1.json')));
  // a checked file with an id twice is refused before any packet is made
  put('checked/b1-06.r1.json', items.concat([items[0]])); refuses('a checked batch with an id twice', /occurs twice/, 'blind', 'prepare', 'b1'); put('checked/b1-06.r1.json', items);
  // a hand-written trap for the level: it becomes the third plant
  fs.mkdirSync(path.join(dir, 'tools/content/traps'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'tools/content/traps/b1.json'), JSON.stringify([{ unit: 'b1-05', kind: 'phrases', it: 'Ieri vado al cinema con gli amici.', en: 'Yesterday I went to the cinema with my friends.', must: 'natural' }]));
  cli('blind', 'prepare', 'b1');
  const pm = read('plants/b1-06.r1.json'), aliasOf = (id) => Object.keys(pm.aliases).find((a) => pm.aliases[a] === id);
  ok(pm.plants.length === 3 && pm.plants[0].kind === 'drills' && pm.plants[0].must === 'faithful' && /Questions$/.test(pm.plants[1].kind) && pm.plants[2].must === 'natural' && pm.plants[2].source === 'hand-written trap'
    && Object.keys(pm.aliases).length === items.length + 3, 'plants: a swapped drill, a question with no right option and the hand-written trap: ' + JSON.stringify(pm.plants.map((p) => p.source)));
  const q0 = pm.plants[1], orig = L.loadFile(path.join(dir, 'content/b1.js')).units[5][q0.kind === 'dialogueQuestions' ? 'dialogue' : 'reading'].questions.find((q) => q.q === q0.q);
  ok(orig && !q0.options.includes(orig.options[orig.a]), 'plants: the question plant has lost its right option');
  for (const s of ['s1', 's2']) {
    const text = fs.readFileSync(path.join(flow, 'packets/blind', s, 'b1-06.r1.md'), 'utf8');
    ok(!/evidence|WHYMARK|[/\\]checked/i.test(text) && !/"a":/.test(text), s + ': the blind packet shows only what the learner sees (no evidence, reasons, keys or the checked folder)');
    ok(!/plants[/\\]|traps[/\\]|\bplant/i.test(text), s + ': the packet names neither the plants file nor the traps');
    items.forEach((it) => {
      // each item's block is exactly what the learner sees: no completed sentence, key, reason or evidence
      const opts = it.kind === 'phrases' ? '' : L.solverOptions(it, s).map((o) => '  ' + o.letter + ') ' + o.text).join('\n'), at = aliasOf(it.id);
      const want = '### ' + at + '\n\n' + (it.kind === 'drills' ? it.q + '\n\nEnglish: ' + it.en + '\n\n' + opts : it.kind === 'phrases' ? it.it + '\n\nEnglish: ' + it.en : it.q + '\n\n' + opts);
      let seg = text.slice(text.indexOf('### ' + at + '\n')); seg = seg.slice(0, seg.search(/\n\n(#|End of)/));
      ok(seg === want, s + ': ' + it.id + ' is shown as\n' + seg + '\ninstead of\n' + want);
    });
    // a plant's block has the same shape as a real one, and the ids of each kind run 01, 02, ... with no gap
    const blocks = text.split(/\n### /).slice(1).map((b) => b.split(/\n\n(?=#|End of)/)[0]);
    const shape = (b) => b.trim().replace(/^\S+/, 'ID').replace(/^(?! {2}[A-Z]\) )(?!English: ).+$/gm, 'TEXT').replace(/^ {2}[A-Z]\) .*$/gm, 'OPT').replace(/^English: .*$/gm, 'EN');
    const byKind = {}; blocks.forEach((b) => { const k = b.match(/^\S+\.([a-z]+)\d\d\n/)[1]; (byKind[k] = byKind[k] || []).push(b); });
    ok(Object.values(byKind).every((bs) => new Set(bs.map(shape)).size === 1) && Object.entries(byKind).every(([k, bs]) => bs.map((b) => b.match(/^\S+/)[0]).join() === bs.map((b, n) => 'b1-06.r1.' + k + String(n + 1).padStart(2, '0')).join()),
      s + ': plants look like the real items: ' + JSON.stringify(Object.fromEntries(Object.entries(byKind).map(([k, bs]) => [k, [...new Set(bs.map(shape))]]))));
    ok(/When you hesitate, say `unsure` or `possible`/.test(text) && /simply does not say it: an option about something the text never mentions is wrong, not possible/.test(text) && /`because`: `form`/.test(text) && /bar is café/.test(text) && /the values here are placeholders, not answers/.test(text) && !/"pick": "[A-Z]"/.test(text), s + ': the solver packet wording and a placeholder example');
    // the course's own questions on each text are listed (no answers), but never the two a plant was made from
    const u6b = L.loadFile(path.join(dir, 'content/b1.js')).units[5], listed = (text.match(/The course already asks about this text \(answers not shown\):\n\n([\s\S]*?)\n\nThe new questions:/g) || []).join('\n');
    const ownQs = u6b.dialogue.questions.concat(u6b.reading.questions);
    ok(q0.hide[0] === q0.q && q0.hide.every((h) => listed.indexOf('- ' + h + ' [') < 0) && ownQs.filter((q) => q0.hide.indexOf(q.q) < 0).every((q) => listed.indexOf('- ' + q.q + ' [' + q.options.join(' / ') + ']') >= 0) && !/\(a\)|answer: /.test(listed),
      s + ': the existing questions are listed with their options, the plant\'s two sources left out: ' + listed);
    ok(/An option that does not answer the kind of question asked .* is a fault even if the text does not say it: give `natural` as `no`/.test(text) && /if a question can be answered from those questions or their options, or without the text, give `natural` as `no`/.test(text), s + ': the solver packet asks about odd options and give-aways');
    ok(/Italian sentence completed with your pick/.test(text) && /\(informal\), \(formal\), \(plural\) in the English is the course's convention/.test(text) && /clear and correctly written in the language they are in/.test(text), s + ': the solver packet wording');
  }
  ok(/ {2}X\) /.test(fs.readFileSync(path.join(flow, 'packets/blind/s2/b1-06.r1.md'), 'utf8')), 's2 sees X, Y, Z');
  const W = (x, o) => ({ v: 'wrong', because: x.kind === 'drills' ? 'english' : (o && o.because) || 'absent' });
  const verdictsOf = (pm, items) => (s, o) => Object.entries(pm.aliases).map(([at, to]) => {
    if (typeof to !== 'string') { // a plant: caught (natural and faithful no), or passed cleanly when asked
      const p = pm.plants[to.plant], clean = o && o.passPlant === to.plant, base = { id: at, natural: clean ? 'yes' : 'no', faithful: clean ? 'yes' : 'no', note: '' };
      if (p.kind === 'phrases') return base;
      const op = L.solverOptions(p, s); if (p.kind !== 'drills') delete base.faithful;
      return Object.assign(base, { pick: op[0].letter, others: Object.fromEntries(op.slice(1).map((x) => [x.letter, W(p)])) });
    }
    const it = items.find((x) => x.id === to);
    if (it.kind === 'phrases') return { id: at, natural: 'yes', faithful: o && o.phrase ? o.phrase : 'yes' };
    const op = L.solverOptions(it, s), k = op.find((x) => x.i === L.keyIndex(it)), pick = it.kind === 'dialogueQuestions' && o && o.dq ? op.find((x) => x !== k) : k;
    return Object.assign({ id: at, pick: pick.letter, others: Object.fromEntries(op.filter((x) => x !== pick).map((x, n) => [x.letter, W(it, n === 0 ? o : null)])), natural: 'yes' }, it.kind === 'drills' ? { faithful: 'yes' } : {});
  });
  const verdicts = verdictsOf(pm, items);
  // a batch that cannot be imported is listed at the end, nothing written for it
  const notImported = (what, re, ...a) => { const r = node([RUN, ...a, ...R]); ok(r.status === 1 && /\nnot imported \(1\):/.test(r.stdout) && re.test(r.stdout) && !fs.existsSync(path.join(flow, 'accepted/b1-06.r1.json')), 'import must not take ' + what + ': ' + r.stdout + r.stderr); return r; };
  put('raw/blind/s1/b1-06.r1.json', verdicts('s1')); put('raw/blind/s2/b1-06.r1.json', verdicts('s1'));
  notImported('s1\'s file given as s2\'s', /s2\/b1-06\.r1\.json: malformed: [\s\S]*must be one of X, Y, Z[\s\S]*to solve again: s2 b1-06\.r1/, 'blind', 'import', 'b1');
  // a solver who passes a plant cleanly: the whole file is refused, naming the solver and the batch but not the plant
  for (const n of [0, 1, 2]) {
    put('raw/blind/s2/b1-06.r1.json', verdicts('s2', { passPlant: n }));
    const r = notImported('a verdict file that passes plant ' + n + ' cleanly', /s2\/b1-06\.r1\.json: solver s2 passed 1 planted known-bad item cleanly; run that batch again with a fresh solver\nto solve again: s2 b1-06\.r1/, 'blind', 'import', 'b1');
    ok(!/b1-06\.r1\.[a-z]+\d\d/.test(r.stdout + r.stderr), 'import: the message never names the plant');
  }
  // no option right: pick null (or "", "none", "-", or none at all) flags a plant whatever its kind
  for (const [n, pick] of [[0, null], [1, 'none'], [2, '']]) {
    const list = verdicts('s2', { passPlant: n }), at = Object.keys(pm.aliases).find((a) => pm.aliases[a].plant === n), e = list.find((x) => x.id === at);
    if (pm.plants[n].kind !== 'phrases') { e.pick = pick; e.others = {}; }
    put('raw/blind/s2/b1-06.r1.json', list);
    const r = node([RUN, 'blind', 'import', 'b1', ...R]);
    ok(pm.plants[n].kind === 'phrases' ? r.status === 1 : r.status === 0 && /b1-06\.r1: accepted/.test(r.stdout), 'import: "no option is right" catches plant ' + n + ': ' + r.stdout + r.stderr);
    fs.rmSync(path.join(flow, 'accepted/b1-06.r1.json'), { force: true }); fs.rmSync(path.join(flow, 'log/import-b1-06.r1.json'), { force: true });
  }
  put('raw/blind/s2/b1-06.r1.json', verdicts('s2', { phrase: 'no', dq: true }));
  // the gate run again on another batch after the packets were made: import refuses
  const changed = JSON.parse(JSON.stringify(batch1)); changed.drills[0].en = 'When we reached the port, the ship had already left.';
  put('raw/write/b1-06.r1.json', changed); cli('check', 'b1');
  notImported('verdicts on packets made from another gate run', /b1-06\.r1: the checked items changed after the blind packets were made[\s\S]*to prepare again: b1-06\.r1/, 'blind', 'import', 'b1');
  put('raw/write/b1-06.r1.json', batch1); cli('check', 'b1');
  cli('blind', 'import', 'b1');
  const acc = read('accepted/b1-06.r1.json'), dropped = read('log/blind-b1-06.r1.json');
  ok(acc.length === 4 && dropped.length === 2 && dropped.some((d) => /faithful no/.test(d.why_dropped.join())) && dropped.some((d) => d.kind === 'dialogueQuestions'), 'blind: the phrase found unfaithful and the question picked wrongly are dropped with their reasons');
  // another batch whose file breaks is listed; the imported one is not redone, and the broken one is taken once mended
  fs.writeFileSync(path.join(flow, 'checked/b1-07.r1.json'), JSON.stringify([{ id: 'b1-07.r1.p01', kind: 'phrases', unit: 'b1-07', it: 'Mi scusi, posso entrare?', en: 'Excuse me, may I come in?', newWords: [] }]));
  const R2 = ['--root', dir, '--flow', flow, '--units', 'b1-06,b1-07'];
  ok(node([RUN, 'blind', 'prepare', 'b1', '--root', dir, '--flow', flow, '--units', 'b1-07']).status === 0, 'blind prepare b1-07');
  const v7 = verdictsOf(read('plants/b1-07.r1.json'), read('checked/b1-07.r1.json'));
  put('raw/blind/s1/b1-07.r1.json', v7('s1')); put('raw/blind/s2/b1-07.r1.json', '[ not json');
  const accWas = fs.readFileSync(path.join(flow, 'accepted/b1-06.r1.json'), 'utf8');
  const i1 = node([RUN, 'blind', 'import', 'b1', ...R2]);
  ok(i1.status === 1 && /b1-06\.r1: already imported from these verdict files/.test(i1.stdout) && /s2\/b1-07\.r1\.json: malformed: .*not valid JSON/.test(i1.stdout) && /to solve again: s2 b1-07\.r1/.test(i1.stdout)
    && !fs.existsSync(path.join(flow, 'accepted/b1-07.r1.json')) && fs.readFileSync(path.join(flow, 'accepted/b1-06.r1.json'), 'utf8') === accWas, 'import: one broken file holds back only its own batch: ' + i1.stdout + i1.stderr);
  put('raw/blind/s2/b1-07.r1.json', v7('s2'));
  const i2 = node([RUN, 'blind', 'import', 'b1', ...R2]);
  ok(i2.status === 0 && /b1-06\.r1: already imported/.test(i2.stdout) && /b1-07\.r1: accepted 1, dropped 0/.test(i2.stdout), 'import: the mended batch is taken, the other not redone: ' + i2.stdout + i2.stderr);
  // a replaced verdict file is imported again
  put('raw/blind/s2/b1-07.r1.json', v7('s2', { phrase: 'no' }));
  const i3 = node([RUN, 'blind', 'import', 'b1', ...R2]);
  ok(i3.status === 0 && /b1-06\.r1: already imported/.test(i3.stdout) && /b1-07\.r1: accepted 0, dropped 1/.test(i3.stdout), 'import: a replaced verdict file is taken again: ' + i3.stdout + i3.stderr);
  ok(acc.concat(dropped).every((x) => items.some((it) => it.id === x.id)) && acc.every((x) => !/^b1-06\.r1\.[a-z]+0\d$/.test(x.id) || items.some((it) => it.id === x.id)), 'blind: plants never reach the accepted or dropped files');
  const ad = acc.find((x) => x.kind === 'drills');
  ok(ad && Object.values(ad.solvers.s1.because).join() === 'english,english' && Object.keys(ad.solvers.s2.because).sort().join() === ['aveva', 'è'].sort().join(), 'blind: the accepted drill keeps the solvers\' reasons by option: ' + JSON.stringify(ad && ad.solvers));
  // a question both solvers answered with each wrong option simply absent from the text is flagged; one "text" is enough not to be
  const qsAcc = acc.filter((x) => /Questions$/.test(x.kind));
  ok(qsAcc.length === 3 && qsAcc.every((q) => q.flags.length === 1 && /^guessable: both solvers found neither wrong option in the text/.test(q.flags[0])) && acc.filter((x) => !/Questions$/.test(x.kind)).every((x) => !x.flags), 'import: questions with every wrong option absent are flagged guessable');
  const s1was = fs.readFileSync(path.join(flow, 'raw/blind/s1/b1-06.r1.json'), 'utf8');
  put('raw/blind/s1/b1-06.r1.json', verdicts('s1', { because: 'text' })); cli('blind', 'import', 'b1');
  ok(read('accepted/b1-06.r1.json').every((x) => !x.flags), 'import: a question one solver found contradicted by the text is not flagged');
  fs.writeFileSync(path.join(flow, 'raw/blind/s1/b1-06.r1.json'), s1was); cli('blind', 'import', 'b1');
  ok(JSON.stringify(read('accepted/b1-06.r1.json')) === JSON.stringify(acc), 'import: the same files give the same accepted items');
  // round 2: the rejected question sent again is dropped by the gate
  put('raw/write/b1-06.r2.json', { unit: 'b1-06', dialogueQuestions: batch1.dialogueQuestions });
  cli('check', 'b1', '--round', '2');
  ok(read('checked/b1-06.r2.json').length === 0 && /rejected by the solvers/.test(JSON.stringify(read('log/gate-b1-06.r2.json'))), 'round 2: a question the solvers rejected in round 1 is dropped: ' + JSON.stringify(read('log/gate-b1-06.r2.json')) + JSON.stringify(read('checked/b1-06.r2.json')));
  // check gives the gate the next unit: a near-copy of a b1-07 drill is dropped
  put('raw/write/b1-06.r3.json', { unit: 'b1-06', drills: [{ g: 0, q: 'Professore, ___ a cena da noi sabato sera!', a: 'venga', options: ['venga', 'vieni', 'viene'], en: 'Professor, come to dinner at ours on Saturday evening!', why: { vieni: 'x', viene: 'x' } }] });
  cli('check', 'b1', '--round', '3');
  ok(/a near-copy of b1-07 drill 9 \(next unit\): Professore, venga a cena da noi sabato!/.test(JSON.stringify(read('log/gate-b1-06.r3.json'))), 'check: next week\'s drills reach the gate: ' + JSON.stringify(read('log/gate-b1-06.r3.json')));
  fs.rmSync(path.join(flow, 'raw/write/b1-06.r3.json')); fs.rmSync(path.join(flow, 'checked/b1-06.r3.json')); fs.rmSync(path.join(flow, 'log/gate-b1-06.r3.json'));
  const before = L.loadFile(path.join(dir, 'content/b1.js'));
  cli('merge', 'b1'); cli('merge', 'b1');
  const after = L.loadFile(path.join(dir, 'content/b1.js')), u0 = before.units[5], u1 = after.units[5];
  ok(u1.drills.length === 23 && u1.drills[22].g === 0 && u1.drills[22].options.indexOf('era') >= 0 && u1.reading.questions.length === 7 && u1.phrases.length === u0.phrases.length && u1.dialogue.questions.length === u0.dialogue.questions.length,
    'merge: the accepted drill and three questions appended once (a second merge adds nothing)');
  // options were reordered: each question's a still points at its key, whichever position the writer gave it
  const keys = ['Vicino al mare', 'A gennaio', 'Tre'], got = u1.reading.questions.slice(4);
  ok(got.every((q, n) => q.options[q.a] === keys[n]) && new Set(got.map((q) => q.a)).size > 1, 'merge: a follows the key when the options are reordered: ' + JSON.stringify(got));
  const m = read('merged.json');
  ok(Object.values(m).map((x) => x.id).sort().join() === acc.map((x) => x.id).sort().join() && Object.keys(m).every((k) => !/\.r1\./.test(k)), 'merged.json is keyed by content, with the ids inside');
  // the same items under other ids (check run again in another order) are still merged: nothing is added
  put('accepted/b1-06.r1.json', acc.map((x, n) => Object.assign({}, x, { id: 'b1-06.r1.zz' + n })));
  cli('merge', 'b1'); ok(JSON.stringify(L.loadFile(path.join(dir, 'content/b1.js'))) === JSON.stringify(after), 'merge: items already merged under other ids are not added again');
  put('accepted/b1-06.r1.json', acc);
  u1.drills.pop(); u1.reading.questions.splice(4); ok(JSON.stringify(after) === JSON.stringify(before), 'merge: nothing else in the file changed');
  cli('sheet', 'b1');
  const sheet = fs.readFileSync(path.join(flow, 'sheet/b1-review.html'), 'utf8');
  ok(/"why":"flag: guessable"/.test(sheet) && /guessable: both solvers found neither wrong option/.test(sheet), 'sheet: a flagged question is on the sheet with its flag');
  ok(/b1-06\.r1\.d01/.test(sheet) && /section 0: Trapassato prossimo/.test(sheet), 'sheet: the merged items are on the review sheet, drills with their section');
  ok(/"englishOnly":true/.test(sheet) && /"because":\{"aveva":"english"/.test(sheet.replace(/"because":\{"è":"english","aveva"/, '"because":{"aveva"')) && /excluded only by the English/.test(sheet), 'sheet: the solvers\' reasons are on it, and a drill decided by the English only is marked');
  cli('sheet', 'b1', '--all'); ok(fs.readdirSync(path.join(flow, 'sheet')).some((f) => /b1-review-b1-06\.html/.test(f)) && (fs.readFileSync(path.join(flow, 'sheet/b1-review-b1-06.html'), 'utf8').match(/"why":"whole unit"/g) || []).length === 4, 'sheet --all: every merged item of the unit');
  node(['tools/make-pack.js', 'ru'], dir); node(['tools/make-pack.js', 'he'], dir);
  const pf = path.join(tmp, 'packflow'), P = ['--root', dir, '--flow', pf], pfh = path.join(tmp, 'packflow-he');
  const todo = node([RUN, 'pack-todo', 'ru', ...P]); ok(todo.status === 0, 'pack-todo: ' + todo.stderr);
  node([RUN, 'pack-todo', 'he', '--root', dir, '--flow', pfh]);
  const slots = JSON.parse(fs.readFileSync(path.join(pf, 'todo.json'), 'utf8')).slots;
  ok(slots.length === 1 && slots[0].path.join('/') === 'units/b1-06/drills/22' && /la nave era già partita/.test(slots[0].it) && /^ru-/.test(slots[0].n), 'pack-todo: exactly the new drill, with its Italian: ' + JSON.stringify(slots));
  const pk = path.join(dir, 'content/lang/ru.js'), was = loadPack(pk);
  fs.mkdirSync(path.join(pf, 'raw'), { recursive: true }); fs.mkdirSync(path.join(pfh, 'raw'), { recursive: true });
  fs.writeFileSync(path.join(pf, 'raw/batch-01.json'), JSON.stringify({ [slots[0].n]: 'TEST translation' }));
  fs.writeFileSync(path.join(pf, 'raw/batch-02.json'), JSON.stringify({ [slots[0].n]: 'TEST translation', 'ru-stale1': 'from an earlier run' }));
  const ap = node([RUN, 'pack-apply', 'ru', ...P]), now = loadPack(pk);
  ok(ap.status === 0 && now.units['b1-06'].drills[22] === 'TEST translation' && /skipped 1 slots/.test(ap.stdout), 'pack-apply writes the open slot and skips a stale one: ' + ap.stdout + ap.stderr);
  now.units['b1-06'].drills[22] = was.units['b1-06'].drills[22]; ok(JSON.stringify(now) === JSON.stringify(was), 'pack-apply touches nothing else');
  // a ru batch in the he folder is refused
  fs.writeFileSync(path.join(pfh, 'raw/batch-01.json'), JSON.stringify({ [slots[0].n]: 'TEST' }));
  const wrong = node([RUN, 'pack-apply', 'he', '--root', dir, '--flow', pfh]); ok(wrong.status === 1 && /not a he slot/.test(wrong.stderr), 'pack-apply: a batch of another language is refused: ' + wrong.stderr);
  // a slot translated already is never overwritten
  fs.writeFileSync(path.join(pf, 'raw/batch-01.json'), JSON.stringify({ [slots[0].n]: 'OTHER' })); fs.rmSync(path.join(pf, 'raw/batch-02.json'));
  node([RUN, 'pack-apply', 'ru', ...P]);
  ok(loadPack(pk).units['b1-06'].drills[22] === 'TEST translation', 'pack-apply must not overwrite a translation');
  // replace: an item corrected in place, its translations back to EN: in both packs
  const rf = path.join(tmp, 'replace.json'), hePack = loadPack(path.join(dir, 'content/lang/he.js'));
  fs.writeFileSync(rf, JSON.stringify({ unit: 'b1-06', list: 'drills', index: 22, item: { q: 'Quando siamo arrivati al porto, il traghetto ___ già partito.', a: 'era', options: ['aveva', 'era', 'è'], en: 'When we got to the port, the ferry had already left.', g: 0 }, newWords: ['traghetto'] }));
  const beforeR = L.loadFile(path.join(dir, 'content/b1.js'));
  const rr = node([RUN, 'replace', 'b1', rf, '--root', dir]); ok(rr.status === 0, 'replace: ' + rr.stderr);
  const afterR = L.loadFile(path.join(dir, 'content/b1.js')), ruR = loadPack(pk), heR = loadPack(path.join(dir, 'content/lang/he.js'));
  ok(afterR.units[5].drills.length === 23 && /traghetto/.test(afterR.units[5].drills[22].q), 'replace: the drill is replaced in place');
  afterR.units[5].drills[22] = beforeR.units[5].drills[22]; ok(JSON.stringify(afterR) === JSON.stringify(beforeR), 'replace: nothing else in the content changed');
  ok(ruR.units['b1-06'].drills[22] === 'EN: When we got to the port, the ferry had already left.' && heR.units['b1-06'].drills[22] === 'EN: When we got to the port, the ferry had already left.', 'replace: both packs offer the slot again as EN:');
  heR.units['b1-06'].drills[22] = hePack.units['b1-06'].drills[22]; ok(JSON.stringify(heR) === JSON.stringify(hePack), 'replace: nothing else in the he pack changed');
  // the replacement passes the gate's mechanical checks: a sentence the level has already is refused, nothing written
  const d0 = beforeR.units[5].drills[0], contentNow = fs.readFileSync(path.join(dir, 'content/b1.js'), 'utf8');
  fs.writeFileSync(rf, JSON.stringify({ unit: 'b1-06', list: 'drills', index: 22, item: { q: d0.q, a: d0.a, options: d0.options, en: d0.en, g: 0 } }));
  const rdup = node([RUN, 'replace', 'b1', rf, '--root', dir]); ok(rdup.status === 1 && /fails the gate: the completed sentence is already in the level/.test(rdup.stderr) && fs.readFileSync(path.join(dir, 'content/b1.js'), 'utf8') === contentNow, 'replace: an item that fails the gate is refused: ' + rdup.stderr);
  fs.writeFileSync(rf, JSON.stringify({ unit: 'b1-06', list: 'phrases', index: 0, item: ['Vorrei un ornitorinco.', 'I would like a platypus.'] }));
  const rnew = node([RUN, 'replace', 'b1', rf, '--root', dir]); ok(rnew.status === 1 && /not declared in newWords: ornitorinco/.test(rnew.stderr), 'replace: an unknown word must be declared: ' + rnew.stderr);
  fs.writeFileSync(rf, JSON.stringify({ unit: 'b1-06', list: 'drills', index: 23, item: {} }));
  const rbad = node([RUN, 'replace', 'b1', rf, '--root', dir]); ok(rbad.status === 1 && /existing entry/.test(rbad.stderr), 'replace: an index past the end is refused');
}

/* ---------- merge: duplicates, targets, the cap, and its reload-and-compare ---------- */
{
  const RUN = path.join(ROOT, 'tools/content/run.js');
  // a1 with a1-03 grown to 46 drills (26 / 10 / 10): room for 2 more under the cap of 48
  const dir = copyCourse(path.join(tmp, 'cap')), f = path.join(dir, 'content/a1.js'), mod = L.loadFile(f), u = mod.units[2];
  // fake drills with options of their own (at most 5 drills of a section may share a set of options)
  u.drills.forEach((d) => { d.g = 0; }); for (let i = 0; i < 4; i++) u.drills.push({ q: 'Prova zero ' + i + ' ___.', a: 'x', options: ['y' + i, 'x', 'z'], en: 'Test.', g: 0 });
  for (const g of [1, 2]) for (let i = 0; i < 10; i++) u.drills.push({ q: 'Prova ' + g + ' ' + i + ' ___.', a: 'x', options: ['y' + g + i, 'x', 'z'], en: 'Test.', g });
  const asContent = (m) => 'ITALIANO.register(' + JSON.stringify(m, null, 1).replace(/^(\s*)"(\w+)": /gm, '$1$2: ') + ');\n';
  fs.writeFileSync(f, asContent(mod));
  ok(node(['tools/validate.js', '--full', f]).status === 0, 'cap test setup: the grown a1 validates');
  const flow = path.join(tmp, 'capflow'), R = ['--root', dir, '--flow', flow, '--units', 'a1-03'];
  const acc = (id, o) => Object.assign({ id: 'a1-03.r1.' + id, unit: 'a1-03', newWords: [], solvers: {} }, o);
  const dr = (id, g, q, o) => acc(id, { kind: 'drills', g, q, a: 'x', options: ['x', 'w' + id, o || 'z'], en: 'T.' });
  const list = [dr('d01', 1, 'Nuova uno ___.'), dr('d02', 1, 'Nuova due ___.'), dr('d03', 2, 'Nuova tre ___.'), dr('d04', 0, 'Nuova quattro ___.'),
    dr('d05', 1, u.drills[0].q.replace('___', '___')), // the same sentence as an existing drill
    ...[...Array(8).keys()].map((n) => acc('p0' + n, { kind: 'phrases', it: 'Frase di prova numero ' + 'abcdefgh'[n] + '.', en: 'T.' })),
    acc('p10', { kind: 'phrases', it: 'Frase di prova numero a.', en: 'T.' })]; // a duplicate of p00
  list[4].a = u.drills[0].a; list[4].options = u.drills[0].options;
  fs.mkdirSync(path.join(flow, 'accepted'), { recursive: true }); fs.writeFileSync(path.join(flow, 'accepted/a1-03.r1.json'), JSON.stringify(list));
  // round 2 before the merge: the counts take the accepted items into account, and the packet shows them and the rejected ones
  fs.mkdirSync(path.join(flow, 'log'), { recursive: true });
  fs.writeFileSync(path.join(flow, 'log/blind-a1-03.r1.json'), JSON.stringify([dr('d09', 2, 'Respinta dai solutori ___.')].map((x) => Object.assign(x, { why_dropped: ['s1: natural no'] }))));
  const w2 = node([RUN, 'write', 'a1', '--round', '2', ...R]), wp2 = w2.status === 0 ? fs.readFileSync(path.join(flow, 'packets/write/a1-03.r2.md'), 'utf8') : w2.stderr;
  ok(/Drills for section 1 \([^)]*\): 0 \(it has 13, wants 12; room for 0 here\)/.test(wp2) && /Drills for section 2 \([^)]*\): 0 \(it has 11, wants 12; room for 0 here\)/.test(wp2) && /the cap of 48 leaves room for 0 more/.test(wp2) && /- Phrases: 0 \(it has 19\)/.test(wp2),
    'round 2: the counts include what was accepted and not merged: ' + (wp2.match(/## Counts to write[\s\S]*?## Rules/) || [wp2])[0]);
  ok(/Nuova uno \[x\]\. {2}\(x \/ wd01 \/ z\) {2}\(accepted in an earlier round, not merged yet\)/.test(wp2) && /Frase di prova numero a\. \(T\.\) {2}\(accepted in an earlier round/.test(wp2)
    && /### Rejected by the solvers in earlier rounds: do not resubmit these or near-copies\n\n- Respinta dai solutori \[x\]\./.test(wp2), 'round 2: the packet lists the held items and the rejected ones: ' + wp2.slice(wp2.indexOf('### Existing drills')));
  // a unit that wants nothing more (a1-03 grown to 12 per section, 16 phrases, 6 + 6 questions): no packet, exit 0
  const dirF = copyCourse(path.join(tmp, 'full')), fF = path.join(dirF, 'content/a1.js'), mF = L.loadFile(fF), uF = mF.units[2];
  uF.drills.forEach((d, i) => { d.g = i % 3; });
  for (const g of [0, 1, 2]) for (let i = uF.drills.filter((d) => d.g === g).length; i < 12; i++) uF.drills.push({ q: 'Piena ' + g + ' ' + i + ' ___.', a: 'x', options: ['y' + g + i, 'x', 'z'], en: 'Test.', g });
  for (let i = 0; i < 6; i++) uF.phrases.push(['Frase piena numero ' + 'abcdef'[i] + '.', 'T.']);
  for (let i = 0; i < 3; i++) uF.dialogue.questions.push({ q: 'Full ' + i + '?', options: ['a', 'b', 'c'], a: i });
  for (let i = 0; i < 2; i++) uF.reading.questions.push({ q: 'Full reading ' + i + '?', options: ['a', 'b', 'c'], a: i });
  fs.writeFileSync(fF, asContent(mF));
  const flowF = path.join(tmp, 'fullflow'), wF = node([RUN, 'write', 'a1', '--round', '2', '--root', dirF, '--flow', flowF, '--units', 'a1-03,a1-04']);
  ok(wF.status === 0 && /^a1-03: nothing more needed$/m.test(wF.stdout) && !fs.existsSync(path.join(flowF, 'packets/write/a1-03.r2.md')) && fs.existsSync(path.join(flowF, 'packets/write/a1-04.r2.md')),
    'write: a unit that wants nothing gets no packet, the others do, exit 0: ' + wF.stdout + wF.stderr);
  // a unit whose drills are mostly untagged: they fill the cap all the same, and the counts add up to what can be merged
  const dirU = copyCourse(path.join(tmp, 'untagged')), fU = path.join(dirU, 'content/a1.js'), mU = L.loadFile(fU);
  mU.units[3].drills.forEach((d, i) => { if (i < 3) d.g = [0, 0, 2][i]; else delete d.g; });
  // a1-05: 11 tagged (4 / 4 / 3), so it needs 25 of the 26 places: the spares may fill only the last one
  mU.units[4].drills.forEach((d, i) => { if (i < 11) d.g = i % 3; else delete d.g; });
  // a one-word line naming a speaker is no fact
  const spk = mU.units[3].dialogue.lines[0][0]; mU.units[3].vocab[0][2] = spk + '!';
  fs.writeFileSync(fU, asContent(mU));
  const flowU = path.join(tmp, 'untaggedflow'), wU = node([RUN, 'write', 'a1', '--root', dirU, '--flow', flowU, '--units', 'a1-04,a1-05']), pU = wU.status === 0 ? fs.readFileSync(path.join(flowU, 'packets/write/a1-04.r1.md'), 'utf8') : wU.stderr;
  const askedU = [...pU.matchAll(/- Drills for section \d .*?: (\d+) \(it has/g)].reduce((a, m) => a + Number(m[1]), 0);
  ok(askedU === 26 && /The unit has 22 drills, 19 of them in no section \(they count towards the cap all the same\); the cap of 48 leaves room for 26 more, so the drill counts above add up to 26, with no spares beyond what can be merged\./.test(pU),
    'write: with 19 untagged drills the counts add up to the 26 the cap leaves: ' + askedU + ' ' + (pU.match(/## Counts to write[\s\S]*?In each section/) || [pU])[0]);
  const p5 = wU.status === 0 ? fs.readFileSync(path.join(flowU, 'packets/write/a1-05.r1.md'), 'utf8') : '', asked5 = [...p5.matchAll(/- Drills for section \d .*?: (\d+) \(it has/g)].reduce((a, m) => a + Number(m[1]), 0);
  ok(asked5 === 26 && /leaves room for 26 more, so the drill counts above add up to 26/.test(p5), 'write: spares never take the counts past what the cap leaves: ' + asked5);
  ok(pU.indexOf('\n- ' + spk + '!\n') < 0 && new RegExp('People and places: [^\\n]*' + spk).test(pU), 'write: a one-word line is not listed as a fact');
  const r = node([RUN, 'merge', 'a1', ...R]); ok(r.status === 0, 'cap merge: ' + r.stderr + r.stdout);
  const got = L.loadFile(f).units[2], log = JSON.parse(fs.readFileSync(path.join(flow, 'log/merge.json'), 'utf8'));
  ok(got.drills.length === 48 && got.drills.slice(46).map((d) => d.g).sort().join() === '1,2', 'cap: drills stop at 48, the thin sections first: ' + got.drills.length);
  ok(got.phrases.length === 16, 'target: phrases stop at 16: ' + got.phrases.length);
  const why = Object.fromEntries(log.filter((x) => x.id).map((x) => [x.id.split('.').pop(), x.why]));
  ok(log.some((x) => /^short section: section 1 .* ends with 11 drills/.test(x.why)) && log.some((x) => /^short section: section 2 .* ends with 11 drills/.test(x.why)) && !log.some((x) => /short section: section 0/.test(x.why)), 'merge logs the short sections: ' + JSON.stringify(log.filter((x) => !x.id)));
  ok(/already in the level/.test(why.d05 || '') && /already in the level/.test(why.p10 || '') && /spare/.test(why.d02 || '') && /spare/.test(why.d04 || '') && /spare/.test(why.p06 || '') && /spare/.test(why.p07 || ''), 'merge log: duplicates skipped, the rest spare: ' + JSON.stringify(why));
  // a unit whose new drills would leave a section under 6 still gets its phrases
  const dir2 = copyCourse(path.join(tmp, 'thin')), f2 = path.join(dir2, 'content/a1.js'), m2 = L.loadFile(f2);
  m2.units[2].drills.forEach((d, i) => { d.g = i < 20 ? 0 : 1; }); fs.writeFileSync(f2, asContent(m2));
  const flow2 = path.join(tmp, 'thinflow'); fs.mkdirSync(path.join(flow2, 'accepted'), { recursive: true });
  fs.writeFileSync(path.join(flow2, 'accepted/a1-03.r1.json'), JSON.stringify([dr('d01', 1, 'Nuova uno ___.'), acc('p01', { kind: 'phrases', it: 'Frase di prova nuova.', en: 'T.' })]));
  const r2 = node([RUN, 'merge', 'a1', '--root', dir2, '--flow', flow2, '--units', 'a1-03']), g2 = L.loadFile(f2).units[2];
  ok(r2.status === 0 && g2.drills.length === 22 && g2.phrases.length === 11, 'merge: drills held back for a thin section, the phrase merged: ' + r2.stdout + r2.stderr);
  // the floor is 6: a section that would end with 5 holds the drills back, one that ends with 6 lets them in (logged as short)
  const dir5 = copyCourse(path.join(tmp, 'floor')), f5 = path.join(dir5, 'content/a1.js'), m5 = L.loadFile(f5);
  m5.units[2].drills.forEach((d, i) => { d.g = i < 16 ? 0 : i < 21 ? 1 : 2; }); fs.writeFileSync(f5, asContent(m5));
  const flow5 = path.join(tmp, 'floorflow'), R5 = ['--root', dir5, '--flow', flow5, '--units', 'a1-03']; fs.mkdirSync(path.join(flow5, 'accepted'), { recursive: true });
  fs.writeFileSync(path.join(flow5, 'accepted/a1-03.r1.json'), JSON.stringify([...Array(5).keys()].map((n) => dr('d0' + n, 2, 'Sezione due ' + 'abcde'[n] + ' ___.'))));
  const r5 = node([RUN, 'merge', 'a1', ...R5]);
  ok(r5.status === 0 && L.loadFile(f5).units[2].drills.length === 22 && /per section they would be 16 \/ 5 \/ 6 \(each needs 6\)/.test(r5.stdout), 'floor: a section that would end with 5 holds the drills back: ' + r5.stdout + r5.stderr);
  fs.writeFileSync(path.join(flow5, 'accepted/a1-03.r2.json'), JSON.stringify([Object.assign(dr('d01', 1, 'Sezione uno ___.'), { id: 'a1-03.r2.d01' })]));
  const r6 = node([RUN, 'merge', 'a1', ...R5]), log6 = JSON.parse(fs.readFileSync(path.join(flow5, 'log/merge.json'), 'utf8'));
  ok(r6.status === 0 && L.loadFile(f5).units[2].drills.length === 28 && log6.filter((x) => /^short section/.test(x.why)).length === 2, 'floor: sections of 6 are merged and logged as short: ' + r6.stdout + r6.stderr);
  // hold.json and the option-set cap: a1-03 with 27 fake drills, 11 / 10 / 6 by section; four of section 1 and five of
  // section 2 share the options x | y | z
  const dir7 = copyCourse(path.join(tmp, 'hold')), f7 = path.join(dir7, 'content/a1.js'), m7 = L.loadFile(f7);
  m7.units[2].drills = [...Array(27).keys()].map((i) => { const g = i < 11 ? 0 : i < 21 ? 1 : 2; return { q: 'Esistente ' + i + ' ___.', a: 'x', options: (i >= 11 && i < 15) || (i >= 21 && i < 26) ? ['x', 'y', 'z'] : ['y' + i, 'x', 'z'], en: 'Test.', g }; });
  fs.writeFileSync(f7, asContent(m7));
  const flow7 = path.join(tmp, 'holdflow'), R7 = ['--root', dir7, '--flow', flow7, '--units', 'a1-03']; fs.mkdirSync(path.join(flow7, 'accepted'), { recursive: true });
  const same = (id, g, n) => Object.assign(dr(id, g, 'Stessa serie ' + g + n + ' ___.'), { options: ['x', 'y', 'z'] });
  const engl = (x) => Object.assign(x, { solvers: { s1: { because: { wu01: 'english', z: 'english' } }, s2: { because: { wu01: 'english', z: 'english' } } } });
  fs.writeFileSync(path.join(flow7, 'accepted/a1-03.r1.json'), JSON.stringify([dr('b01', 0, 'Primo zero ___.'), dr('b02', 0, 'Secondo zero ___.'),
    same('c01', 1, 1), same('c02', 1, 2), engl(dr('u01', 1, 'Diversa uno ___.')), dr('u02', 1, 'Diversa due ___.'),
    dr('e01', 2, 'Sezione due ___.'), same('s01', 2, 1), same('s02', 2, 2), dr('h01', 2, 'Trattenuta ___.')]));
  const hold = (h) => fs.writeFileSync(path.join(flow7, 'hold.json'), JSON.stringify(h)), m7run = () => node([RUN, 'merge', 'a1', ...R7]);
  for (const [name, h, re] of [['an unknown held id', { hold: [{ id: 'a1-03.r1.h09', why: 'x' }] }, /hold: no accepted item a1-03\.r1\.h09/], ['an unknown preferred id', { prefer: ['a1-03.r1.zz'] }, /prefer: no accepted item/],
    ['a held item without a why', { hold: [{ id: 'a1-03.r1.h01' }] }, /needs an id and a why/], ['an unknown key', { holds: [] }, /must be/]]) {
    hold(h); const r = m7run(); ok(r.status === 1 && re.test(r.stderr) && !fs.existsSync(path.join(flow7, 'merged.json')), 'hold.json: ' + name + ' must be refused: ' + r.stderr);
  }
  hold({ hold: [{ id: 'a1-03.r1.h01', why: 'too easy' }], prefer: ['a1-03.r1.b02'] });
  const r7 = m7run(), g7 = L.loadFile(f7).units[2].drills.slice(27), log7 = JSON.parse(fs.readFileSync(path.join(flow7, 'log/merge.json'), 'utf8')), why7 = Object.fromEntries(log7.filter((x) => x.id).map((x) => [x.id.split('.').pop(), x.why]));
  ok(r7.status === 0 && !g7.some((d) => /Trattenuta/.test(d.q)) && why7.h01 === 'held by review: too easy' && log7.some((x) => /^short section: section 2 .* ends with 7 drills/.test(x.why)), 'hold: a held item never merges, though its section stays short: ' + r7.stderr + JSON.stringify(log7));
  ok(g7.some((d) => /Secondo zero/.test(d.q)) && !g7.some((d) => /Primo zero/.test(d.q)) && /^spare/.test(why7.b01 || ''), 'prefer: the preferred item takes the one free place of section 0, the batch-order one is spare: ' + JSON.stringify(why7));
  const qs7 = (g) => g7.filter((d) => d.g === g).map((d) => d.q.split(' ___')[0]).join();
  ok(qs7(1) === 'Diversa uno,Diversa due' && /^spare/.test(why7.c01 || '') && /^spare/.test(why7.c02 || ''), 'cap: with two places left, the option sets not used yet come first: ' + qs7(1) + JSON.stringify(why7));
  ok(qs7(2) === 'Sezione due' && /^same options as 5 others in section 2 \(x \| y \| z\)$/.test(why7.s01 || '') && /^same options as 5 others in section 2/.test(why7.s02 || ''), 'cap: at most 5 drills of a section share x | y | z, the existing ones counted: ' + qs7(2) + JSON.stringify(why7));
  const sh7 = node([RUN, 'sheet', 'a1', ...R7]), page7 = sh7.status === 0 ? fs.readFileSync(path.join(flow7, 'sheet/a1-review.html'), 'utf8') : sh7.stderr;
  ok(/"id":"a1-03\.r1\.u01","unit":"a1-03","kind":"drills","why":"decided by the English only"/.test(page7) && /"englishOnly":true/.test(page7), 'sheet: a drill both solvers excluded by the English only is put on the sheet and marked');
  // answers: a section where one answer would pass 2/3 takes another answer first, batch order notwithstanding
  const dir8 = copyCourse(path.join(tmp, 'answers')), f8 = path.join(dir8, 'content/a1.js'), m8 = L.loadFile(f8);
  m8.units[2].drills = [...Array(27).keys()].map((i) => { const g = i < 11 ? 0 : i < 21 ? 1 : 2; return { q: 'Esistente ' + i + ' ___.', a: 'x', options: ['y' + i, 'x', 'z' + i], en: 'Test.', g }; });
  fs.writeFileSync(f8, asContent(m8));
  const flow8 = path.join(tmp, 'answersflow'), R8 = ['--root', dir8, '--flow', flow8, '--units', 'a1-03']; fs.mkdirSync(path.join(flow8, 'accepted'), { recursive: true });
  const ans = (id, a) => Object.assign(dr(id, 1, 'Risposta ' + id + ' ___.'), { a, options: [a, 'w' + id, 'v' + id] });
  const dq8 = acc('q01', { kind: 'dialogueQuestions', q: 'Who orders a tea?', options: ['Emma', 'the barista', 'nobody'], a: 0, evidence: 'x', why: {} });
  fs.writeFileSync(path.join(flow8, 'accepted/a1-03.r1.json'), JSON.stringify([ans('a01', 'x'), ans('a02', 'x'), ans('a03', 'y'), dr('t01', 2, 'Terza sezione ___.'), dq8]));
  const r8 = node([RUN, 'merge', 'a1', ...R8]), g8 = L.loadFile(f8).units[2].drills.slice(27).filter((d) => d.g === 1).map((d) => d.a).sort().join();
  ok(r8.status === 0 && g8 === 'x,y', 'merge: with room for two, a section of x answers takes the y one and one x, not two x: ' + g8 + r8.stderr);
  // fix: the English of a drill and a question's q, applied before merging and recorded; Italian, options and phrases refused
  const dir9 = copyCourse(path.join(tmp, 'fix')), f9 = path.join(dir9, 'content/a1.js'), m9 = L.loadFile(f9); m9.units[2].drills.forEach((d, i) => { d.g = i % 3; }); fs.writeFileSync(f9, asContent(m9));
  const flow9 = path.join(tmp, 'fixflow'), R9 = ['--root', dir9, '--flow', flow9, '--units', 'a1-03'];
  fs.mkdirSync(path.join(flow9, 'accepted'), { recursive: true });
  fs.writeFileSync(path.join(flow9, 'accepted/a1-03.r1.json'), JSON.stringify([dr('f01', 0, 'Corretto ___.'), acc('p01', { kind: 'phrases', it: 'Frase da non toccare.', en: 'T.' }), dq8]));
  const hold9 = (h) => fs.writeFileSync(path.join(flow9, 'hold.json'), JSON.stringify(h)), fixOf = (o) => Object.assign({ id: 'a1-03.r1.f01', field: 'en', to: 'Correct.', why: 'calque' }, o);
  for (const [name, fx, re] of [['the Italian of a drill', fixOf({ field: 'q' }), /only a drill's "en" or the "q" of a question in English/], ['options', fixOf({ field: 'options' }), /never options/],
    ['a phrase\'s English', fixOf({ id: 'a1-03.r1.p01' }), /not "en" of a phrase/], ['an unknown id', fixOf({ id: 'a1-03.r1.zz' }), /no accepted item a1-03\.r1\.zz/], ['an English with a gap', fixOf({ to: 'A ___ here.' }), /the English has no gap/],
    ['a hint in the wrong place', fixOf({ to: 'Are you (formal) Italian?' }), /goes only at the very end/], ['a question turned Italian', fixOf({ id: 'a1-03.r1.q01', field: 'q', to: 'Chi ordina un tè?' }), /must stay in English/],
    ['two fixes for one item', [fixOf(), fixOf({ to: 'Other.' })], /a second fix for the same item/], ['a fix without why', fixOf({ why: '' }), /needs only an id, a field, a to and a why/], ['a held item', null, /the item is held/]]) {
    hold9(fx ? { fix: [].concat(fx) } : { hold: [{ id: 'a1-03.r1.f01', why: 'no' }], fix: [fixOf()] });
    const r = node([RUN, 'merge', 'a1', ...R9]); ok(r.status === 1 && re.test(r.stderr) && !fs.existsSync(path.join(flow9, 'merged.json')), 'fix: ' + name + ' must be refused: ' + r.stderr);
  }
  hold9({ fix: [fixOf({ to: 'It is correct.' }), { id: 'a1-03.r1.q01', field: 'q', to: 'Who asks for a tea?', why: 'clearer' }] });
  const r9 = node([RUN, 'merge', 'a1', ...R9]), u9 = L.loadFile(f9).units[2], rec9 = JSON.parse(fs.readFileSync(path.join(flow9, 'merged.json'), 'utf8'));
  ok(r9.status === 0 && u9.drills[u9.drills.length - 1].en === 'It is correct.' && u9.drills[u9.drills.length - 1].q === 'Corretto ___.' && u9.dialogue.questions[u9.dialogue.questions.length - 1].q === 'Who asks for a tea?',
    'fix: the fixed English is merged, the Italian as written: ' + r9.stderr);
  const recs = Object.values(rec9);
  ok(recs.some((x) => x.id === 'a1-03.r1.f01' && x.fix && x.fix.field === 'en' && x.fix.from === 'T.' && x.fix.to === 'It is correct.' && x.fix.why === 'calque') && recs.some((x) => x.id === 'a1-03.r1.q01' && x.fix.to === 'Who asks for a tea?') && !recs.some((x) => x.id === 'a1-03.r1.p01' && x.fix),
    'fix: merged.json records each fix with the item: ' + JSON.stringify(rec9));
  const again9 = fs.readFileSync(f9, 'utf8'); node([RUN, 'merge', 'a1', ...R9]);
  ok(fs.readFileSync(f9, 'utf8') === again9, 'fix: a fixed item counts as merged: a second merge adds nothing');
  const w9 = node([RUN, 'write', 'a1', '--round', '2', ...R9]), p9 = w9.status === 0 ? fs.readFileSync(path.join(flow9, 'packets/write/a1-03.r2.md'), 'utf8') : w9.stderr;
  ok(!/accepted in an earlier round, not merged yet/.test(p9) && /Dialogue questions: \d+ \(it has 4\)/.test(p9), 'fix: write counts a fixed item as merged, not as waiting: ' + (p9.match(/## Counts to write[\s\S]*?## Rules/) || [p9])[0].slice(0, 600));
  // the validator runs on the result: a level that fails it elsewhere is refused and the file put back
  const dir4 = copyCourse(path.join(tmp, 'invalid')), f4 = path.join(dir4, 'content/a1.js'), m4 = L.loadFile(f4); m4.units[4].phrases.length = 9;
  const s4 = asContent(m4); fs.writeFileSync(f4, s4);
  const flow4 = path.join(tmp, 'invalidflow'); fs.mkdirSync(path.join(flow4, 'accepted'), { recursive: true });
  fs.writeFileSync(path.join(flow4, 'accepted/a1-03.r1.json'), JSON.stringify([acc('p01', { kind: 'phrases', it: 'Frase di prova nuova.', en: 'T.' })]));
  const r4 = node([RUN, 'merge', 'a1', '--root', dir4, '--flow', flow4, '--units', 'a1-03']);
  ok(r4.status === 1 && /validate\.js --full refused/.test(r4.stderr) && fs.readFileSync(f4, 'utf8') === s4 && !fs.existsSync(path.join(flow4, 'merged.json')), 'merge: validate.js --full runs on the result: ' + r4.stdout + r4.stderr.slice(0, 300));
  // reload-and-compare: a unit written with phrases twice (the second wins when loaded, the append lands in the first) is refused, the file left as it was
  const dir3 = copyCourse(path.join(tmp, 'twice')), f3 = path.join(dir3, 'content/b1.js'), s3 = fs.readFileSync(f3, 'utf8');
  const at = L.listSpan(s3, 'b1-06', 'drills')[0], lineStart = s3.lastIndexOf('\n', at) + 1;
  const flow3 = path.join(tmp, 'twiceflow'); fs.mkdirSync(path.join(flow3, 'accepted'), { recursive: true });
  fs.writeFileSync(path.join(flow3, 'accepted/b1-06.r1.json'), JSON.stringify([acc('p01', { unit: 'b1-06', id: 'b1-06.r1.p01', kind: 'phrases', it: 'Frase di prova nuova.', en: 'T.' })]));
  const p3 = s3.slice(0, lineStart) + '      phrases: [\n        ["Prima frase.", "T."]\n      ],\n' + s3.slice(lineStart); fs.writeFileSync(f3, p3);
  const r3 = node([RUN, 'merge', 'b1', '--root', dir3, '--flow', flow3, '--units', 'b1-06']);
  ok(r3.status === 1 && /not what was intended/.test(r3.stderr) && fs.readFileSync(f3, 'utf8') === p3, 'merge: reload-and-compare refuses an append that did not land, the file unchanged: ' + r3.stderr.slice(0, 200));
}

/* ---------- in the app: drills by section, dealt comprehension questions ---------- */
(async () => {
  if (process.env.CONTENT_NODE_ONLY) { fs.rmSync(tmp, { recursive: true, force: true }); console.log('ERRORS', errs.slice(0, 30)); return; } // the Node checks alone, for trying changes quickly
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
  await p.goto((process.env.BASE || 'http://localhost:8765') + '/index.html'); await p.waitForTimeout(600);
  errs.push(...await p.evaluate(() => {
    const I = ITALIANO, R = I.Rounds, bad = [], S = I.Store;
    S.reset(); I.Deal.seed = () => 7;
    // "Why?" names the drill's own section once it has one
    const raw = I.unitById('a1-03'), d0 = Object.assign({}, raw.drills[0]); delete d0.g; // a1 is tagged now: take the tag off a copy
    if (I.Q.drill(raw, d0).grammar !== raw.grammar.map((g) => g.h).join('; ')) bad.push('an untagged drill should name every section');
    d0.g = 1; if (I.Q.drill(raw, d0).grammar !== raw.grammar[1].h) bad.push('a tagged drill should name its section');
    // tagged drills: the sections take turns in every round
    raw.drills.forEach((d, i) => { d.g = i % 3; });
    for (let n = 0; n < 6; n++) {
      delete I.Deal.all()['a1-03']; delete S.s.units['a1-03'];
      for (const [name, items] of [['p1', R.p1(raw)], ['p2', R.p2(raw)], ['quiz', R.quiz(raw)]]) {
        const per = [0, 0, 0]; items.filter((it) => it.key && it.key.u === 'a1-03' && it.key.p === 'd').forEach((it) => per[raw.drills[it.key.i].g]++);
        if (Math.max(...per) - Math.min(...per) > 1) bad.push(name + ': drills of one section bunch together: ' + per);
      }
    }
    raw.drills.forEach((d) => { delete d.g; });
    // comprehension questions: 3 and 4 are all shown, in order, every time (the live unit cut back to 3 and 4 first,
    // however many it holds; put back at the end)
    const u = I.unitById('a1-05'), dq0 = u.dialogue.questions.slice(), rq0 = u.reading.questions.slice();
    u.dialogue.questions.length = 3; u.reading.questions.length = 4;
    for (let n = 0; n < 3; n++) {
      if (R.listening(u).map((it) => it.prompt).join('|') !== u.dialogue.questions.map((q) => q.q).join('|')) bad.push('3 dialogue questions should all be shown in order');
      const rd = R.reading(u, { shown: true });
      if (rd.map((it) => it.prompt).join('|') !== u.reading.questions.map((q) => q.q).join('|') || rd[0].context !== null || rd[0].source !== u.reading.text) bad.push('4 reading questions should all be shown in order, the text not repeated');
      if (R.reading(u)[0].context.text !== u.reading.text) bad.push('reading questions without the text on the page carry it');
    }
    // more questions: 3 of 6 and 4 of 8 per visit, none again until all have been asked
    const dq = u.dialogue.questions.slice(), rq = u.reading.questions.slice();
    for (let i = 0; i < 3; i++) u.dialogue.questions.push({ q: 'Extra dialogue question ' + i + '?', options: ['a', 'b', 'c'], a: i });
    for (let i = 0; i < 4; i++) u.reading.questions.push({ q: 'Extra reading question ' + i + '?', options: ['a', 'b', 'c'], a: i % 3 });
    for (let n = 0; n < 4; n++) {
      delete I.Deal.all()['a1-05'];
      const v1 = R.listening(u).map((it) => it.prompt), v2 = R.listening(u).map((it) => it.prompt), r1 = R.reading(u).map((it) => it.prompt), r2 = R.reading(u, { shown: true }).map((it) => it.prompt);
      if (v1.length !== 3 || v2.length !== 3 || new Set(v1.concat(v2)).size !== 6) bad.push('dialogue: two visits should show all 6 questions once: ' + v1 + ' / ' + v2);
      if (r1.length !== 4 || r2.length !== 4 || new Set(r1.concat(r2)).size !== 8) bad.push('reading: two visits should show all 8 questions once: ' + r1 + ' / ' + r2);
      const order = (list, all) => list.every((q, k) => !k || all.findIndex((x) => x.q === list[k - 1]) < all.findIndex((x) => x.q === q));
      if (!order(v1, u.dialogue.questions) || !order(r2, u.reading.questions)) bad.push('questions of a visit should keep the order written');
    }
    // 6 reading questions (A1/A2): the second visit brings the 2 not yet asked, then 2 of a new round
    u.reading.questions.length = 6; delete I.Deal.all()['a1-05'];
    const a = R.reading(u).map((it) => it.prompt), c = R.reading(u).map((it) => it.prompt), rest = u.reading.questions.map((q) => q.q).filter((q) => a.indexOf(q) < 0);
    if (!rest.every((q) => c.indexOf(q) >= 0) || new Set(c).size !== 4) bad.push('6 reading questions: the second visit should bring the 2 left: ' + a + ' / ' + c);
    // the mock exam draws freely: 3 and 4 a unit, and leaves the deck alone
    const deck = JSON.stringify(I.Deal.all()['a1-05']);
    for (let n = 0; n < 5; n++) if (R.listening(u, { free: true }).length !== 3 || R.reading(u, { free: true }).length !== 4) bad.push('free draw: 3 and 4 questions');
    if (JSON.stringify(I.Deal.all()['a1-05']) !== deck) bad.push('the free draw must not touch the deck');
    u.dialogue.questions.splice(0, 99, ...dq0); u.reading.questions.splice(0, 99, ...rq0);
    for (const x of I.allUnits()) if (R.listening(x, { free: true }).length !== 3 || (x.reading && R.reading(x, { free: true }).length !== 4)) bad.push(x.id + ': the exam should get 3 + 4 questions');
    S.reset();
    return bad;
  }));
  // the reading block still runs its questions
  await p.goto((process.env.BASE || 'http://localhost:8765') + '/index.html#a1-05-r'); await p.waitForSelector('button:has-text("Answer the questions")');
  await p.click('button:has-text("Answer the questions")'); await p.waitForSelector('.inline-runner .opt');
  ok((await p.$$('.inline-runner .opt')).length === 3, 'reading block: a question with 3 options is shown');
  await b.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('ERRORS', errs.slice(0, 30));
})();
