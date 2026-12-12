// In pratica and the level's own exam, on the test-only fixture unit (tests/fixtures/pratica-unit.js, appended to the A1
// file as its last unit, its `exam` in place of A1's own): it has every field, while the rebuilt A1's units each have
// some. Checked:
// - the unit has four sessions and a unit without the material (A2) keeps three; its weekly check is 20 questions, as
//   in the rebuilt A1, others 16;
// - tx (questions, then the learner's part), pt and p3 and the weekly check, each played by keyboard only, in Hebrew, on
//   a 360 px screen, with no voice, no microphone and no tutor: nothing heard is asked, the Italian stays left to right,
//   nothing scrolls sideways (a timetable may scroll in its own box);
// - with a voice: monologues and gap dictation come in, and "I can't listen right now" leaves them out;
// - the exam built from the fixture: questions in Italian, grammar never from a `beyond` section, listening without a
//   voice not marked ("quiet"), writing = the tutor's mark and the form's, mean rounded down, the examiner's questions;
// - the review fixes of the written formats: match focus after a pair (real Tab), the wrong-pair timer, the sort's next
//   card announced, the passage's score and XP as fixed numbers, "who says it" only after the dialogue, the p1 gender sort
//   and the weekly-check fit on a unit that has them.
const { chromium } = require('playwright');
const fs = require('fs');
const fakeBackend = require('./fake-backend');
const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/'; fs.mkdirSync(OUT, { recursive: true });
const FIX = fs.readFileSync(require('path').join(__dirname, 'fixtures', 'pratica-unit.js'), 'utf8');
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const ok = (c, m) => { if (!c) errs.push(m); };
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  const page = async (o) => {
    const p = await b.newPage({ viewport: { width: 360, height: 740 } });
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message + ' ' + (e.stack || '').split('\n').slice(0, 3).join(' | ')));
    await p.route('**/content/a1.js', async (r) => { const res = await r.fetch(); r.fulfill({ response: res, body: (await res.text()) + '\n' + FIX }); });
    await p.addInitScript((o) => {
      // no microphone anywhere in this test; no voice unless asked (then a stand-in that says nothing)
      delete window.SpeechRecognition; delete window.webkitSpeechRecognition;
      Object.defineProperty(window, 'SpeechRecognition', { value: undefined, configurable: true }); Object.defineProperty(window, 'webkitSpeechRecognition', { value: undefined, configurable: true });
      if (!o.voice) Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true });
      if (o.tutor) {
        window.__marks = [];
        const sample = async () => ({ text: 'Bene.' });
        sample.json = async (input) => (/"score"/.test(input) ? { score: window.__marks.shift(), corrected: 'Va bene.', strengths: 'Clear.', fixes: [] } : {});
        window.__tutor = sample;
      }
    }, o);
    if (o.tutor) await fakeBackend(p); // the course server's tutor, answered in the page (tests/fake-backend.js)
    await p.goto(base); await p.waitForTimeout(500);
    if (o.voice) await p.evaluate(() => { const S = ITALIANO.Speech; S.canSpeak = () => true; S.say = () => {}; S.stop = () => {}; });
    // every round's items, to answer them right by keyboard
    await p.evaluate(() => { const run = ITALIANO.run; ITALIANO.run = (host, items, opts) => { window.__items = items; return run(host, items, opts); }; });
    return p;
  };
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  // Plays the running round by keyboard only, answering right where the item says how (and a self-rating "well").
  const play = async (p, tag) => {
    let steps = 0, kinds = {};
    while (steps++ < 160) {
      await p.waitForTimeout(80);
      if (await p.$('.result') || !(await p.$('.runner'))) break;
      if (await p.$('.rfoot.show')) { await p.keyboard.press('Enter'); continue; }
      const at = await p.evaluate(() => { const n = Number(((document.querySelector('.rcount') || {}).textContent || '0').split(' / ')[0]) - 1; return n; });
      const kind = await p.evaluate(() => { const q = document.querySelector('.stage .q'); if (!q) return 'none';
        return q.querySelector('.form-fill') ? 'form' : q.querySelector('.passage-ask') ? 'passage' : q.querySelector('.sort-now') ? 'sort' : q.querySelector('.order-bank') ? 'order' : q.querySelector('.match') ? 'match'
          : q.querySelector('.speak-target') ? 'speak' : q.querySelector('.opts') ? 'choice' : q.querySelector('.bank') ? 'build' : q.querySelector('input.answer') ? 'type' : 'unknown'; });
      kinds[kind] = (kinds[kind] || 0) + 1;
      if (!kinds['w' + kind]) { kinds['w' + kind] = 1; const w = await wide(p); ok(w <= 0, tag + ' ' + kind + ': the page scrolls sideways by ' + w); }
      const it = await p.evaluate((at) => { const x = window.__items[at]; return x && JSON.parse(JSON.stringify(x, (k, v) => (typeof v === 'function' ? undefined : v))); }, at);
      if (it && (it.audio || it.hidden)) errs.push(tag + ': an item needs a voice: ' + (it.prompt || it.it || it.type));
      await p.waitForTimeout(430); // Enter on an option is ignored within 400 ms of a question
      if (kind === 'choice') { const keys = await p.$('.opts kbd'); if (keys) await p.keyboard.press(String((it ? it.answer : 0) + 1)); else { await p.focus('.opt >> nth=' + (it ? it.answer : 0)); await p.keyboard.press('Enter'); } }
      else if (kind === 'type') { ok(await p.evaluate(() => document.activeElement && document.activeElement.matches('input.answer')), tag + ': a typed answer box does not have the focus'); await p.keyboard.type(it && typeof it.answer === 'string' ? it.answer : 'x'); await p.keyboard.press('Enter'); }
      else if (kind === 'form') { for (const f of it.fields) { await p.keyboard.type(f.answer); await p.keyboard.press('Enter'); await p.waitForTimeout(30); } }
      else if (kind === 'speak') { await p.focus('.selfrate .btn.primary'); await p.keyboard.press('Enter'); }
      else if (kind === 'sort') { for (let k = 0; k < it.items.length; k++) { const card = await p.textContent('.sort-card'); const x = it.items.find((y) => y[0] === card.trim()); await p.keyboard.press(String((x ? x[1] : 0) + 1)); await p.waitForTimeout(40); } }
      else if (kind === 'order') { const tiles = await p.$$('.order-bank .order-tile'); const texts = await Promise.all(tiles.map((x) => x.textContent()));
        const placed = new Set(); for (let k = 0; k < it.lines.length; k++) { const want = it.lines[k]; const i = texts.findIndex((x, j) => !placed.has(j) && x.includes(typeof want === 'string' ? want : want.text)); if (i < 0) errs.push(tag + ': an ordering line was not found'); placed.add(i); await tiles[i < 0 ? k : i].focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(30); }
        const chk = await p.$('.q .btn.primary:not([disabled])'); if (chk) { await chk.focus(); await p.keyboard.press('Enter'); } }
      else if (kind === 'match') { for (const [l, r] of it.pairs) { const L = await p.$$('.match .col:first-child .tile'), R = await p.$$('.match .col:last-child .tile');
          for (const x of L) if ((await x.textContent()) === l) { await x.focus(); await p.keyboard.press('Enter'); } for (const x of R) if ((await x.textContent()) === r && !(await x.isDisabled())) { await x.focus(); await p.keyboard.press('Enter'); break; } } }
      else if (kind === 'passage') { for (let g = 0; g < 8; g++) { await p.waitForTimeout(430); if (await p.$('.rfoot.show')) break; const inp = await p.$('.passage-ask input'); const gi = it.gaps[g]; if (!gi) break;
          if (inp) { await p.keyboard.type(gi.a); await p.keyboard.press('Enter'); } else await p.keyboard.press(String(gi.options.indexOf(gi.a) + 1)); } }
      else if (kind === 'build') { for (const t of await p.$$('.bank .tile')) { await t.focus(); await p.keyboard.press('Enter'); } const c = await p.$('.q .btn.primary'); await c.focus(); await p.keyboard.press('Enter'); }
      else { errs.push(tag + ': stuck on ' + kind); break; }
    }
    return kinds;
  };

  let p, q;
  try {
  /* ---- 1. Hebrew, no voice, no microphone, no tutor, keyboard only ---- */
  p = await page({});
  const ID = await p.evaluate(() => ITALIANO.levels.A1.units.at(-1).id);
  await p.evaluate(() => { ITALIANO.Store.setPref('lang', 'he'); ITALIANO.applyLanguage(); });
  ok((await p.evaluate(() => [ITALIANO.Speech.canSpeak(), ITALIANO.Speech.canListen(), ITALIANO.AI.can('feedback')])).every((x) => !x), 'page 1 must have no voice, microphone or tutor');
  await p.goto(base + '#' + ID); await p.waitForTimeout(300);
  ok((await p.$$('.session')).length === 4 && /In pratica/.test(await p.textContent('.sessions')), 'the fixture unit has four sessions with In pratica');
  await p.goto(base + '#a2-03'); await p.waitForTimeout(300);
  ok((await p.$$('.session')).length === 3 && !/In pratica/.test(await p.textContent('.sessions')), 'a unit without the material keeps three sessions');
  const counts = await p.evaluate((id) => { const I = ITALIANO; return { fx: I.Rounds.quiz(I.loc(I.unitById(id))).length, a203: I.Rounds.quiz(I.loc(I.unitById('a2-03'))).length, a103: I.Rounds.quiz(I.loc(I.unitById('a1-03'))).length, b1: I.Rounds.quiz(I.loc(I.unitById('b1-02'))).length }; }, ID);
  ok(counts.fx === 20 && counts.a203 === 16 && counts.a103 === 20 && counts.b1 === 16, 'the weekly check: 20 with In pratica (the fixture, the rebuilt A1), 16 otherwise: ' + JSON.stringify(counts));
  // tx: the transaction's questions, then the learner's part
  await p.goto(base + '#' + ID + '-tx'); await p.waitForTimeout(300);
  ok((await p.evaluate(() => document.documentElement.dir)) === 'rtl' && (await p.$eval('.useful-it .it', (e) => getComputedStyle(e).direction)) === 'ltr', 'tx in Hebrew: the page is right to left, the Italian phrases left to right');
  ok((await p.$$('.useful-list li')).length === 6, 'tx: the six useful phrases are listed');
  ok(await wide(p) <= 0, 'tx: no sideways scroll at 360 px');
  await p.screenshot({ path: OUT + 'pratica-tx-he.png', fullPage: true });
  await p.focus('.tx-start'); await p.keyboard.press('Enter');
  let k = await play(p, 'tx questions');
  ok(k.choice >= 4 && k.order === 1, 'tx questions: four true/false and an ordering: ' + JSON.stringify(k));
  ok(/4|5/.test(await p.textContent('.inline-runner')), 'tx questions: the result is shown');
  await p.focus('#tx-role'); await p.keyboard.press('Enter');
  const roles = await p.evaluate(() => window.__items.map((x) => [x.type, x.cue && x.cue.who, x.cue && x.cue.g, x.g]));
  ok(roles.length === 4 && roles.every((x) => x[0] === 'speak' && x[1] === 'Bigliettaio' && x[2] === 'm' && x[3] === 'f'), 'the learner\'s part: Laura\'s four lines, each after the clerk\'s, in the cast\'s voices: ' + JSON.stringify(roles));
  ok(/Bigliettaio/.test(await p.textContent('.cue')), 'the part shows the other speaker\'s line');
  k = await play(p, 'tx role');
  ok(k.speak === 4, 'tx role: four lines rated by the learner (no microphone: never a faked check): ' + JSON.stringify(k));
  ok((await p.evaluate((id) => ITALIANO.Store.unit(id).tx, ID)) != null, 'tx is marked done');
  // pt: the realia and monologues, the questions without what is heard
  await p.goto(base + '#' + ID + '-pt'); await p.waitForTimeout(300);
  const shapes = await p.evaluate(() => [...document.querySelectorAll('.realia')].map((x) => x.className.replace(/realia |it/g, '').trim()));
  ok(['realia-grid', 'realia-rows', 'realia-text', 'realia-form'].every((s) => shapes.some((x) => x.includes(s))), 'pt: a grid, labelled rows, a notice and a form: ' + shapes);
  ok(await p.$eval('.realia', (e) => getComputedStyle(e).direction) === 'ltr', 'pt: a realia is left to right in Hebrew');
  ok(await wide(p) <= 0 && await p.$eval('.realia-scroll', (e) => e.scrollWidth > e.clientWidth && getComputedStyle(e).overflowX === 'auto'), 'pt: the timetable scrolls in its own box, the page does not');
  ok(/אין קול/.test(await p.textContent('.block-body')) && !(await p.$('#pratica-quiet')), 'pt without a voice: it says questions on what is heard are left out (no switch to offer)');
  await p.screenshot({ path: OUT + 'pratica-pt-he.png', fullPage: true });
  await p.focus('.block-body > .row .btn.primary'); await p.keyboard.press('Enter');
  k = await play(p, 'pt');
  ok(k.choice >= 8, 'pt: questions on the texts: ' + JSON.stringify(k));
  // a map and signs (no real unit has them yet; the unit's limit is four realia): drawn by ITALIANO.realia where the pt
  // block shows the texts, in Hebrew at 360 px
  const M = { type: 'map', title: 'Il centro', streets: [['via Roma', [0, 4], [12, 4]], ['via Dante', [6, 0], [6, 8]]], places: [['la stazione', 1, 3], ['il bar', 7, 6], ['la farmacia', 11, 3]],
    routes: [['Prendi via Roma e gira a destra in via Dante.', 'Take via Roma and turn right into via Dante.', 'il bar', [[1, 4], [6, 4], [6, 6], [7, 6]]], ['Va\' sempre dritto.', 'Go straight on.', 'la farmacia']], en: 'The centre.' };
  const SG = { type: 'signs', title: 'Cartelli', lines: ['USCITA', 'VIETATO FUMARE', 'BIGLIETTERIA'], en: 'Signs.' };
  await p.evaluate(([m, sg]) => { const host = document.querySelector('.block-body'); host.prepend(ITALIANO.realia(sg)); host.prepend(ITALIANO.realia(m, { paths: true })); }, [M, SG]);
  const mp = await p.evaluate(() => { const f = document.querySelector('.realia-map'), svg = f.querySelector('svg'), r = svg.getBoundingClientRect(), fig = f.closest('.realia');
    return { dir: getComputedStyle(fig).direction, w: r.width, hidden: svg.getAttribute('aria-hidden'), labels: [...svg.querySelectorAll('text')].map((t) => t.textContent), font: Math.min(...[...svg.querySelectorAll('.map-place-name')].map((t) => t.getBoundingClientRect().height)),
      sr: f.querySelector('.sr').textContent, kind: fig.querySelector('.realia-kind').textContent, routes: [...f.querySelectorAll('.realia-routes li')].length, buttons: f.querySelectorAll('.map-show').length,
      shown: [...svg.querySelectorAll('.map-route')].filter((x) => x.style.display !== 'none').length }; });
  ok(mp.dir === 'ltr' && mp.hidden === 'true' && mp.w > 250 && mp.w <= 340 && mp.font >= 9 && ['via Roma', 'via Dante', 'la stazione', 'il bar', 'la farmacia'].every((x) => mp.labels.includes(x)), 'map: drawn left to right in Hebrew, fits 360 px with readable labels: ' + JSON.stringify(mp));
  ok(/la stazione – via Roma/.test(mp.sr) && /il bar – via Dante/.test(mp.sr) && /via Roma, via Dante/.test(mp.sr) && mp.kind && !/Map/.test(mp.kind), 'map: screen readers get the streets and each place with its nearest street; its kind in Hebrew: ' + JSON.stringify(mp));
  ok(mp.routes === 2 && mp.buttons === 1 && mp.shown === 0, 'map: two routes listed, the one with a path has "Show the route", nothing drawn yet: ' + JSON.stringify(mp));
  await p.focus('.map-show'); await p.keyboard.press('Enter');
  ok(await p.evaluate(() => [...document.querySelectorAll('.map-route')].filter((x) => x.style.display !== 'none').length === 1 && document.querySelector('.map-show').getAttribute('aria-pressed') === 'true'), 'map: the route is drawn on request');
  ok(await p.evaluate(() => [...document.querySelectorAll('.realia-sign')].map((x) => x.textContent).join('|')) === 'USCITA|VIETATO FUMARE|BIGLIETTERIA' && await wide(p) <= 0, 'signs: each line its own sign, nothing scrolls sideways');
  await p.screenshot({ path: OUT + 'pratica-map-he.png', fullPage: false });
  // wr: the second writing task, the form filled in from its text and marked by rule
  await p.goto(base + '#' + ID + '-wr'); await p.waitForTimeout(300);
  ok(await p.$('#write-answer') && await p.$('#write2-form') && /Emma/.test(await p.textContent('.block-body')), 'wr: task 1 and the form as task 2');
  await p.focus('#write2-form'); await p.keyboard.press('Enter');
  k = await play(p, 'wr form');
  ok(k.form === 1 && /6/.test(await p.textContent('.block-body .inline-runner')), 'wr: the form is played and marked by rule: ' + JSON.stringify(k));
  // p3
  await p.goto(base + '#' + ID + '-p3'); await p.waitForTimeout(300);
  await p.focus('.intro .btn.primary'); await p.keyboard.press('Enter');
  const p3 = await p.evaluate(() => window.__items.map((x) => x.ik || x.type));
  ok(p3.length === 12 && p3.includes('reply') && p3.includes('form') && !p3.includes('gap'), 'p3 without a voice: 12, with replies and a form, no gap dictation: ' + p3);
  k = await play(p, 'p3');
  ok(await p.$('.result') && /100/.test(await p.textContent('.result')), 'p3 answered right by keyboard: 100%');
  // the weekly check, 20 questions
  await p.goto(base + '#' + ID + '-q'); await p.waitForTimeout(300);
  ok(/עשרים|Twenty/.test(await p.textContent('.intro')), 'the check says twenty questions');
  await p.focus('.intro .btn.primary'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
  ok((await p.textContent('.rcount')).trim() === '1 / 20', 'the check has 20 questions');
  const qk = await p.evaluate(() => window.__items.map((x) => x.type));
  ok(qk.filter((x) => x === 'type' || x === 'form').length <= 6, 'the check: at most six typed of twenty: ' + qk);
  k = await play(p, 'q');
  ok(await p.$('.result'), 'the check finished by keyboard');
  const rec = await p.evaluate((id) => JSON.stringify(ITALIANO.Store.unit(id)), ID); ok(JSON.parse(rec).q != null, 'the check is recorded: ' + rec);

  /* ---- 2. the exam from the fixture, no voice and no tutor ---- */
  await p.evaluate(() => { ITALIANO.Store.setPref('lang', 'en'); ITALIANO.applyLanguage(); });
  await p.goto(base + '#esame-a1'); await p.waitForTimeout(300);
  ok(/questions are in Italian/.test(await p.textContent('.intro')), 'the exam with the level\'s tasks says its questions are in Italian');
  await p.click('.intro .btn.primary.big'); await p.waitForTimeout(150);
  ok(/no voice/.test(await p.textContent('.intro')) && !(await p.$('.intro .btn.primary.big')), 'listening without a voice: it says so and cannot be started');
  await p.click('.intro .btn.primary'); await p.waitForTimeout(150);
  await p.click('.intro .btn.primary.big'); await p.waitForTimeout(100);
  const lq = await p.evaluate(() => window.__items.map((x) => [x.itAsk, x.ik, x.promptIt || x.prompt]));
  ok(lq.length >= 8 && lq.every((x) => x[0] === true), 'reading: every question in Italian: ' + JSON.stringify(lq.slice(0, 3)));
  ok(/[a-zàèéìòù]/i.test(await p.textContent('.stage .ask-it')), 'reading: the instruction is shown in Italian');
  await play(p, 'exam reading'); await p.waitForTimeout(100);
  await p.click('.intro .btn.primary.big'); await p.waitForTimeout(100);
  const sq = await p.evaluate(() => window.__items.map((x) => JSON.stringify(x)));
  ok(sq.every((x) => !/Ci ___ (un'ora|due ore)/.test(x)), 'grammar: never from the beyond section');
  await play(p, 'exam grammar'); await p.waitForTimeout(100);
  await p.click('.intro .btn.primary.big'); await p.waitForSelector('#write-answer');
  ok(/train/.test(await p.textContent('.task')) && !/where you are going by train, when you leave/.test(await p.textContent('.task')), 'writing: the exam\'s own task, not the unit\'s');
  await p.click('button:has-text("Leave this section unmarked")'); await p.waitForTimeout(100);
  await p.click('.intro .btn.primary.big'); await p.waitForTimeout(100);
  ok((await p.$$('.examiner-list li')).length === 4, 'speaking: the four examiner\'s questions');
  await p.click('.examiner-list button:has-text("Show a model answer")'); ok(await p.isVisible('.examiner-model'), 'speaking: a model answer to show');
  await p.click('.examiner .btn.primary'); await p.waitForSelector('#speak-answer');
  await p.click('button:has-text("Leave this section unmarked")'); await p.waitForSelector('.result');
  let r = await p.evaluate(() => ITALIANO.Store.s.tests.A1), res = await p.textContent('.result');
  ok(r.v === 2 && r.un.a.by === 'quiet' && r.un.w.by === 'skip' && r.un.o.by === 'skip' && r.s.l === 12 && r.s.s === 12 && r.pass === true, 'exam without voice and tutor: listening not marked (quiet), reading and grammar 12: ' + JSON.stringify(r));
  ok(/not marked · no sound/.test(res), 'the result says listening was not marked for want of sound');
  await p.close();

  /* ---- 3. with a voice (a stand-in) and the tutor (a stand-in) ---- */
  q = await page({ voice: true, tutor: true });
  const v = await q.evaluate((id) => {
    const I = ITALIANO, u = I.loc(I.unitById(id)), kinds = (L) => L.map((x) => x.ik || x.type), heard = (x) => !!(x.audio || x.hidden || (x.context && x.context.kind === 'audio'));
    const loud = kinds(I.Rounds.p3(u, {})), quiet = kinds(I.Rounds.p3(u, { quiet: true })), tl = I.Rounds.texts(u, {}), tq = I.Rounds.texts(u, { quiet: true });
    const gaps = I.Pool.gaps(I.unitById(id)), S = I.Pool.sentences(I.unitById(id)), g = Object.keys(gaps).map((i) => [S[i].it, gaps[i].word]);
    const a = I.Rounds.exam(I.levels.A1.units.map(I.loc), 'a');
    return { loud, quiet, tl: tl.filter(heard).length, tq: tq.filter(heard).length, g, a: a.map((x) => [x.itAsk, heard(x)]),
      cast: I.cast(I.unitById(id).pratica.lines, I.unitById(id).pratica.cast).map((x) => x.g).join(''), dcast: I.cast(I.unitById(id).dialogue.lines, I.unitById(id).dialogue.cast).map((x) => x.g).join(''),
      // the cast wins over the guess from the name
      swap: I.cast(I.unitById(id).dialogue.lines, { Laura: 'm', Franco: 'f' }).map((x) => x.g).join(''),
      // grammar in the exam, from the fixture alone (2 of its 11 drills are beyond): never those two, in 30 draws
      beyond: Array.from({ length: 30 }, () => I.Rounds.exam([u], 's')).flat().filter((x) => /Ci ___ (un'ora|due ore)/.test(JSON.stringify(x))).length };
  }, ID);
  ok(v.loud.filter((x) => x === 'gap').length === 2 && v.loud.length === 12, 'p3 with a voice: two gap dictations: ' + v.loud);
  ok(!v.quiet.includes('gap') && v.quiet.length === 12, 'p3, "I can\'t listen right now": no gap dictation: ' + v.quiet);
  ok(v.tl > 0 && v.tq === 0, 'pt with a voice: questions on the monologues; with the switch, none: ' + v.tl + ' ' + v.tq);
  ok(v.g.length > 0 && v.g.every(([s, w]) => s.split(/[^\p{L}]+/u).filter((x) => x.toLowerCase() === w.toLowerCase()).length === 1), 'gap dictation: the gap word is in its sentence once: ' + JSON.stringify(v.g));
  ok(v.a.length >= 8 && v.a.every((x) => x[0]) && v.a.every((x) => x[1]), 'exam listening with a voice: every question in Italian and heard: ' + JSON.stringify(v.a));
  ok(v.cast === 'mfmfmfmf' && v.dcast === 'fmfmfmfm' && v.swap === 'mfmfmfmf', 'the cast names each speaker\'s voice: ' + v.cast + ' ' + v.dcast + ' ' + v.swap);
  ok(v.beyond === 0, 'grammar in the exam never from a beyond section: ' + v.beyond);
  await q.goto(base + '#' + ID + '-pt'); await q.waitForTimeout(300);
  ok(await q.$('#pratica-quiet') && (await q.$$('.mono-card .say')).length === 2, 'pt with a voice: a Listen for each monologue and the switch');
  // the exam, writing: the tutor's mark (20/20 -> 12) and the form (5 of 6 fields -> 10): (12 + 10) / 2 = 11
  await q.goto(base + '#esame-a1'); await q.waitForTimeout(300);
  await q.evaluate(() => { const run = ITALIANO.run; window.__quiz = [[12, 12], [12, 12], [12, 12]]; ITALIANO.run = (host, items, opts) => { window.__items = items; if (items[0] && items[0].type === 'form') return run(host, items, opts); const [rr, n] = window.__quiz.shift(); setTimeout(() => opts.onFinish({ pct: 100, right: rr, total: n, xp: 0 })); return { stop() {} }; }; });
  await q.click('.intro .btn.primary.big'); await q.waitForTimeout(100);
  ok(await q.$('#exam-quiet'), 'listening with a voice: "I can\'t listen right now" is offered');
  for (let i = 0; i < 4; i++) { await q.click('.intro .btn.primary.big'); await q.waitForTimeout(150); }
  await q.waitForSelector('#write-answer'); await q.evaluate(() => { window.__marks.push(20); });
  await q.fill('#write-answer', 'Domenica vado a Ravenna in treno. Parto alle nove e torno alle sette di sera.');
  await q.click('.task button:has-text("Get feedback from the tutor")'); await q.waitForSelector('.fb-score');
  await q.click('.btn.primary:has-text("Part 2 of 2")'); await q.waitForSelector('.form-fill input'); await q.waitForTimeout(150);
  const fields = await q.evaluate(() => window.__items[0].fields.map((f) => f.answer));
  for (let i = 0; i < fields.length; i++) { await q.keyboard.type(i === 2 ? 'Milano' : fields[i]); await q.keyboard.press('Enter'); await q.waitForTimeout(30); }
  await q.waitForSelector('.rfoot.show'); await q.keyboard.press('Enter'); await q.waitForTimeout(150);
  await q.click('.intro .btn.primary.big'); await q.click('.examiner .btn.primary'); await q.waitForSelector('#speak-answer');
  await q.click('button:has-text("Leave this section unmarked")'); await q.waitForSelector('.result');
  r = await q.evaluate(() => ITALIANO.Store.s.tests.A1);
  ok(fields.length === 5 && r.s.w === Math.floor((12 + Math.floor(4 * 12 / 5)) / 2) && r.s.w === 10, 'exam writing: mean of the tutor\'s 12 and the form\'s 4 of 5 (9), rounded down: 10: ' + JSON.stringify(r));

  /* ---- 4. the review fixes of the written formats (bc50f59) ---- */
  await q.goto(base + '#path'); await q.reload(); await q.waitForTimeout(500); // the stand-in for the runner goes
  // match: after a found pair the focus is on the first left tile still to pair, reached here with the real Tab key
  await q.evaluate((id) => { const I = ITALIANO, u = I.loc(I.unitById(id)), i = I.unitById(id).tasks.findIndex((x) => x.t === 'match'); const host = document.getElementById('main'); host.textContent = ''; window.__it = I.Q.task(u, i); I.run(host, [window.__it], { quiet: true }); }, ID);
  await q.waitForTimeout(450);
  const pairs = await q.evaluate(() => window.__it.pairs);
  const tabTo = async (text) => { for (let n = 0; n < 40; n++) { await q.keyboard.press('Tab'); if ((await q.evaluate(() => (document.activeElement || {}).textContent)) === text) return true; } return false; };
  ok(await tabTo(pairs[0][0]), 'match: the first left tile is reached by Tab'); await q.keyboard.press('Enter');
  ok(await tabTo(pairs[0][1]), 'match: its partner is reached by Tab'); await q.keyboard.press('Enter'); await q.waitForTimeout(50);
  const foc = await q.evaluate(() => { const a = document.activeElement; const L = [...document.querySelectorAll('.match .col:first-child .tile')].find((x) => !x.disabled); return a === L; });
  ok(foc, 'match: after a pair the focus is on the first left tile still to pair');
  // the wrong-pair timer: a tile picked again within 500 ms of a wrong pair stays picked
  const tiles = async () => ({ L: await q.$$('.match .col:first-child .tile:not([disabled])'), R: await q.$$('.match .col:last-child .tile:not([disabled])') });
  let T = await tiles(); const lt = await T.L[0].textContent(), right = pairs.find((x) => x[0] === lt)[1];
  let wrongR = null; for (const x of T.R) if ((await x.textContent()) !== right) { wrongR = x; break; }
  await T.L[0].click(); await wrongR.click(); await q.waitForTimeout(100); await T.L[0].click(); await q.waitForTimeout(600);
  ok((await T.L[0].getAttribute('aria-pressed')) === 'true', 'match: a tile picked again right after a wrong pair stays picked when the 500 ms reset fires');
  // sort: the next card is announced in the live region
  await q.evaluate((id) => { const I = ITALIANO, u = I.loc(I.unitById(id)), i = I.unitById(id).tasks.findIndex((x) => x.t === 'sort'); const host = document.getElementById('main'); host.textContent = ''; window.__it = I.Q.task(u, i); I.run(host, [window.__it], { quiet: true }); }, ID);
  await q.waitForTimeout(450); await q.keyboard.press('1'); await q.waitForTimeout(80);
  const said = await q.evaluate(() => [[...document.querySelectorAll('.q .sr[aria-live]')].pop().textContent, document.querySelector('.sort-card').textContent]);
  ok(said[0].includes('Next: ' + said[1].trim()), 'sort: the next card is announced: ' + JSON.stringify(said));
  // the passage (a2-04, 6 gaps): its score counts each gap; its XP is as for at most 3 answers
  const passage = async (n) => { await q.evaluate(() => { const I = ITALIANO, u = I.loc(I.unitById('a2-04')), i = I.unitById('a2-04').tasks.findIndex((x) => x.t === 'passage'); const host = document.getElementById('main'); host.textContent = ''; window.__res = null; window.__it = I.Q.task(u, i); I.run(host, [window.__it], { quiet: true, retry: false, onFinish: (x) => { window.__res = x; } }); });
    const gaps = await q.evaluate(() => window.__it.gaps);
    for (let g = 0; g < gaps.length; g++) { await q.waitForTimeout(430); const inp = await q.$('.passage-ask input'); const want = g < n ? gaps[g].a : (gaps[g].options ? gaps[g].options.find((o) => o !== gaps[g].a) : 'zzz');
      if (inp) { await q.keyboard.type(want); await q.keyboard.press('Enter'); } else await q.keyboard.press(String(gaps[g].options.indexOf(want) + 1)); }
    await q.waitForSelector('.rfoot.show'); await q.keyboard.press('Enter'); await q.waitForTimeout(150);
    return q.evaluate(() => window.__res && [window.__res.right, window.__res.total, window.__res.xp]); };
  const all6 = await passage(6), four = await passage(4);
  ok(JSON.stringify(all6) === JSON.stringify([6, 6, 50]), 'passage, all 6 gaps right: 6 of 6, 50 XP (3 answers\' worth, 30, and the 20 for 90% or more): ' + JSON.stringify(all6));
  ok(JSON.stringify(four) === JSON.stringify([4, 6, 20]), 'passage, 4 of 6 right: 4 of 6, 20 XP (round(4 x 3 / 6) = 2 answers\' worth, no bonus at 67%): ' + JSON.stringify(four));
  // "who says it" only once the dialogue block was opened; the p1 gender sort and the check's fit on a unit with them
  const fit = await q.evaluate((fx) => {
    const I = ITALIANO, S = I.Store, kind = (x) => (x.type === 'sort' && /^Sort the nouns by gender/.test(x.about) ? 'gender' : x.type === 'sort' && /^Who says each line/.test(x.about) ? 'speaker' : '');
    const rules = (id, round, n) => { const seen = []; delete S.s.deal; for (let k = 0; k < n; k++) { I.Rounds[round](I.loc(I.unitById(id))).forEach((x) => seen.push(kind(x))); } return seen; };
    const out = {};
    // a2-04 has the written formats and a "who says it" on its dialogue; its p2 takes it only once the dialogue block was opened
    const sp = 'a2-04'; out.has = I.Pool.marks(I.unitById(sp)).some((m) => m && m.rule === 'speaker');
    S.s.units[sp] = {}; out.before = rules(sp, 'p2', 16).filter((x) => x === 'speaker').length;
    S.s.units[sp] = { d: 100 }; out.after = rules(sp, 'p2', 16).filter((x) => x === 'speaker').length; S.s.units[sp] = {};
    // the weekly check on a2-04: 16, one written task (match, sort or transformation) and one true/false or ordering, never a generated sort
    const qs = []; for (let k = 0; k < 8; k++) { delete S.s.deal; qs.push(I.Rounds.quiz(I.loc(I.unitById(sp)))); }
    out.q = qs.map((L) => [L.length, L.filter((x) => kind(x)).length, L.filter((x) => x.type === 'match' || x.type === 'sort' || x.ik === 'transform').length, L.filter((x) => x.ik === 'tf' || x.ik === 'order').length]);
    // the fixture's p1: the generated gender sort
    out.gd = I.Pool.marks(I.unitById(fx)).some((m) => m && m.rule === 'gender'); out.p1 = rules(fx, 'p1', 4).filter((x) => x === 'gender').length;
    return out;
  }, ID);
  ok(fit.has && fit.before === 0 && fit.after > 0, '"who says it" only after the dialogue was opened (a2-04, p2): ' + JSON.stringify(fit));
  ok(fit.gd && fit.p1 === 4, 'p1 has the gender sort on a unit that has one (the fixture), every time: ' + JSON.stringify(fit));
  ok(fit.q.every(([n, gen, task, tf]) => n === 16 && gen === 0 && task >= 1 && tf >= 1), 'the weekly check on a2-04: 16, a written task and a true/false or ordering, no generated sort: ' + JSON.stringify(fit.q));
  await q.close();
  } catch (e) { errs.push('THREW ' + e.message.split('\n')[0] + ' ' + (e.stack || '').split('\n').filter((x) => /pratica.test/.test(x)).join(' ')); for (const x of [p, q]) if (x && !x.isClosed()) { await x.screenshot({ path: OUT + 'pratica-threw.png', fullPage: true }).catch(() => {}); errs.push('at: ' + (await x.evaluate(() => document.getElementById('main').innerText.slice(0, 300)).catch(() => ''))); } }
  console.log('ERRORS', errs);
  await b.close();
})();
