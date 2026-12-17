// The mock exam. First a play-through at A2 without the tutor (real rounds, the writing and speaking rated by the
// learner), then the scoring rules with stand-ins: the quiz sections through a stand-in for ITALIANO.run that reports
// a chosen number of right answers, the tutor through the course server's tutor API answered in the page (tests/fake-backend.js, as in
// tests/tutor.test.js) that gives a chosen mark out of 20. Checked: A1 and A2 are out of 12 and passed at 7 (60 in
// all), B1 and B2 out of 20 and passed at 11; a tutor mark out of 20 is put on the level's scale (11 -> 7, 10 -> 6);
// a writing or speaking section that is rated by the learner or left is shown as not marked, takes no part in the pass
// rule, and the result says so; a result saved before (out of 20, no v: 2) is shown as old and never as passed.
const { chromium } = require('playwright');
const fakeBackend = require('./fake-backend');
const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message + ' ' + (e.stack || '').split('\n').slice(0, 4).join(' | ')));
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  const answerAll = async () => {
    let steps = 0;
    while (steps++ < 80) {
      await p.waitForTimeout(50);
      const cont = await p.$('.rfoot.show .btn.primary');
      if (cont) { await cont.click(); continue; }
      const kind = await p.evaluate(() => { const q = document.querySelector('.stage .q'); if (!q) return 'none'; if (q.querySelector('.opts')) return 'choice'; if (q.querySelector('.bank')) return 'build'; if (q.querySelector('input.answer')) return 'type'; return 'other'; });
      if (kind === 'choice') {
        const right = await p.evaluate(() => { const at = Number((document.querySelector('.rcount') || {}).textContent.split(' / ')[0]) - 1; return window.__items && window.__items[at] ? window.__items[at].answer : 0; });
        await p.click('.opt:not(:disabled) >> nth=' + right);
      } else if (kind === 'none') break; else if (kind === 'build') { for (const t of await p.$$('.bank .tile')) await t.click(); await p.click('.q .btn.primary'); } else break;
    }
  };
  await p.goto(base + '#a2-01-r'); await p.waitForTimeout(400);
  await p.evaluate(() => { window.__items = null; });
  await p.screenshot({ path: OUT + 'reading.png' });
  await p.click('.block-body > .row .btn.primary'); await answerAll();
  console.log('reading:', await p.evaluate(() => document.querySelector('.inline-runner').innerText.slice(0, 80)));
  await p.goto(base + '#a2-01-wr'); await p.waitForTimeout(300);
  await p.fill('#write-answer', 'Sono andato a Firenze e ho visto il Duomo.');
  await p.click('text=Show the model answer'); await p.waitForTimeout(100);
  await p.screenshot({ path: OUT + 'writing.png', fullPage: true });
  await p.click('text=Close'); await p.waitForTimeout(100);
  await p.goto(base + '#a2-01-or'); await p.waitForTimeout(300);
  await p.goto(base + '#a2-01-d'); await p.waitForTimeout(300);
  await p.screenshot({ path: OUT + 'dialogue.png' });
  await p.goto(base + '#esame-a2'); await p.waitForTimeout(300);
  // every question answered right, so the marks are known: 12 in each quiz section
  await p.evaluate(() => { const run = ITALIANO.run; ITALIANO.run = (host, items, opts) => { window.__items = items; return run(host, items, opts); }; });
  await p.click('.intro .btn.primary.big');
  for (let s = 0; s < 5; s++) {
    await p.waitForTimeout(150);
    console.log('section', await p.evaluate(() => (document.querySelector('.intro h2') || {}).textContent));
    await p.click('.intro .btn.primary.big'); await p.waitForTimeout(150);
    if (s < 3) await answerAll();
    else { await p.click('text=Show the model answer'); await p.click('text=Partly'); await p.click('.btn.primary:has-text("Next section")'); }
    if (s === 0) { // between sections the exam is still in progress: the header language switch must not throw the scores away
      await p.waitForTimeout(150);
      const before = await p.evaluate(() => (document.querySelector('.intro h2') || {}).textContent);
      await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300);
      const after = await p.evaluate(() => ({ lang: ITALIANO.lang(), h2: (document.querySelector('.intro h2') || {}).textContent, toast: (document.getElementById('toast') || {}).textContent }));
      if (after.lang !== 'en' || after.h2 !== before || !/Finish or leave/.test(after.toast)) errs.push('language switch between exam sections must be refused: ' + JSON.stringify(after) + ' vs ' + before);
    }
  }
  await p.waitForTimeout(200);
  const res0 = await p.evaluate(() => (document.querySelector('.result') || {}).innerText || '');
  console.log('exam:', JSON.stringify(res0));
  { // without the tutor: the learner's own rating is shown as such, is not a mark, and the result says the sections were not marked
    const r = await p.evaluate(() => ITALIANO.Store.s.tests.A2);
    const ok = r && r.v === 2 && r.max === 12 && r.s.w == null && r.s.o == null && r.un.w.by === 'self' && r.un.w.label === 'Partly' && r.un.o.by === 'self'
      && JSON.stringify(r.s) === JSON.stringify({ a: 12, l: 12, s: 12 }) && r.pass === true;
    if (!ok) errs.push('A2 without the tutor: self-rated writing and speaking must be saved as not marked, pass from a, l, s only: ' + JSON.stringify(r));
    if ((res0.match(/not marked · your own rating: Partly/g) || []).length !== 2) errs.push('A2: both self-rated sections are shown as not marked, with the own rating named');
    if (!/on the marked sections only\. Not marked: Writing, Speaking\./.test(res0)) errs.push('A2: the result says it is decided on the marked sections only and names them');
    if (!/\/ 12/.test(res0) || /\/ 20/.test(res0) || !/\/ 36/.test(res0)) errs.push('A2: marks out of 12, total of three marked sections out of 36');
  }
  await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300); // the finished exam is not in progress
  if ((await p.evaluate(() => ITALIANO.lang())) !== 'ru') errs.push('language switch after the exam should work');
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(300);
  await p.goto(base + '#review'); await p.waitForTimeout(200);
  await p.click('.card .btn.primary'); await p.waitForTimeout(200);
  await p.click('text=Show answer'); await p.screenshot({ path: OUT + 'flash.png' }); await p.click('text=Good');
  await p.goto(base + '#tutor'); await p.waitForTimeout(300); await p.screenshot({ path: OUT + 'tutor.png' });
  await p.goto(base + '#speak'); await p.waitForTimeout(300); await p.screenshot({ path: OUT + 'speak.png', fullPage: true });
  console.log(await p.evaluate(() => JSON.stringify([window.ITALIANO.Store.s.units, window.ITALIANO.Store.s.tests])));

  /* ---------- the scoring rules, with stand-ins ---------- */
  const ok = (cond, what) => { if (!cond) errs.push(what); };
  const q = await b.newPage({ viewport: { width: 1200, height: 900 } });
  q.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  q.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
  await q.addInitScript(() => {
    window.__marks = []; // the tutor's marks out of 20, in order
    const sample = async () => ({ text: 'Bene.' });
    window.__prompts = [];
    sample.json = async (input) => (window.__prompts.push(input), /"score"/.test(input) ? { score: window.__marks.shift(), corrected: 'Va bene.', strengths: 'Clear.', fixes: [] } : {});
    window.__tutor = sample;
  });
  await fakeBackend(q); // the course server's tutor, answered in the page (tests/fake-backend.js)
  // the quiz sections: [right, scored] in order, through a stand-in for the round runner
  const stubRuns = (list) => q.evaluate((list) => { window.__quiz = list; ITALIANO.run = (host, items, opts) => { const [r, n] = window.__quiz.shift(); setTimeout(() => opts.onFinish({ pct: n ? Math.round((r / n) * 100) : null, right: r, total: n, xp: 0 })); return { stop() {} }; }; }, list);
  const text = (sel) => q.evaluate((sel) => (document.querySelector(sel) || {}).innerText || '', sel);
  const startSection = async () => { await q.waitForSelector('.intro h2'); await q.click('.intro .btn.primary.big'); };
  const tutorSection = async (kind, mark) => { // writing or speaking, marked by the tutor stand-in; returns the mark shown
    await startSection(); await q.waitForSelector('#' + kind + '-answer');
    await q.evaluate((m) => { window.__marks.push(m); }, mark);
    await q.fill('#' + kind + '-answer', 'Io sono Marta e abito a Roma con la mia famiglia.');
    await q.click('.task button:has-text("Get feedback from the tutor")'); await q.waitForSelector('.fb-score');
    const shown = (await text('.fb-score')).replace(/\s+/g, ' ').trim();
    await q.click('.btn.primary:has-text("Next section")');
    return shown;
  };
  await q.goto(base + '#esame-a1'); await q.waitForSelector('.intro .btn.primary.big');

  // the scale and the conversion of a tutor mark
  const conv = await q.evaluate(() => ({ s: ['A1', 'A2', 'B1', 'B2'].map((L) => ITALIANO.examScale(L)), a1: Array.from({ length: 21 }, (_, s) => ITALIANO.fromTwenty('A1', s)), b1: Array.from({ length: 21 }, (_, s) => ITALIANO.fromTwenty('B1', s)) }));
  ok(JSON.stringify(conv.s) === JSON.stringify([{ max: 12, pass: 7 }, { max: 12, pass: 7 }, { max: 20, pass: 11 }, { max: 20, pass: 11 }]), 'scale: A1, A2 out of 12 pass 7; B1, B2 out of 20 pass 11: ' + JSON.stringify(conv.s));
  ok(conv.a1[11] === 7 && conv.a1[10] === 6 && conv.a1[20] === 12 && conv.a1[0] === 0, 'a tutor mark at A1: 11 -> 7, 10 -> 6, 20 -> 12, 0 -> 0: ' + conv.a1);
  ok(conv.a1.every((m, s) => (s >= 11) === (m >= 7)) && conv.a1.every((m, s) => !s || m >= conv.a1[s - 1]), 'a tutor mark at A1: pass maps to pass and fail to fail, never decreasing');
  ok(conv.b1.every((m, s) => m === s), 'a tutor mark at B1 is kept out of 20');

  // the intro says the level's numbers
  for (const [L, re, bad] of [['a1', /each section is out of 12 and you pass with 7 or more in every section \(so at least 35 out of 60 in all\)/, /11|out of 20/], ['a2', /out of 12 and you pass with 7 or more .*35 out of 60/, /out of 20/], ['b1', /out of 20 and you pass with 11 or more .*55 out of 100/, /out of 12/], ['b2', /out of 20 and you pass with 11 or more .*55 out of 100/, /out of 12/]]) {
    await q.goto(base + '#esame-' + L); await q.waitForSelector('.intro .lead');
    const lead = await q.evaluate(() => [...document.querySelectorAll('.intro .lead')].map((e) => e.textContent).join(' ')); // A1 (its own exam tasks) has a lead before
    ok(re.test(lead) && !bad.test(lead), 'intro at ' + L + ' says the right scale: ' + lead);
  }

  // the classic exam (a level without its own exam tasks; A1 has them since the rebuild: tests/pratica.test.js), at A2,
  // which has A1's scale. Every section marked; quiz sections scaled from right answers, the tutor's marks converted; one below 7 fails
  await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[12, 12], [7, 12], [11, 20]]); // 12, 7, and 11/20*12 = 6.6 -> 6: rounded down, a fail is never rounded up to a pass
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  const w1 = await tutorSection('write', 11), o1 = await tutorSection('speak', 10);
  ok(/^7 \/ 12 · exam pass mark is 7$/.test(w1), 'a tutor mark of 11/20 at A2 is shown as 7 / 12, a pass: ' + w1);
  ok(/^6 \/ 12 · below the exam pass mark of 7$/.test(o1), 'a tutor mark of 10/20 at A2 is shown as 6 / 12, a fail: ' + o1);
  await q.waitForSelector('.result');
  let r = await q.evaluate(() => ITALIANO.Store.s.tests.A2), res = await text('.result');
  ok(r.v === 2 && r.max === 12 && JSON.stringify(r.s) === JSON.stringify({ a: 12, l: 7, s: 6, w: 7, o: 6 }) && !Object.keys(r.un).length && r.pass === false, 'A2: marks saved out of 12, speaking at 6 fails: ' + JSON.stringify(r));
  ok(/Non ancora/.test(res) && /6 \/ 12/.test(res) && /Totale\s+38 \/ 60/.test(res) && /you need 7 out of 12 in every section\. Rework the sections below 7/.test(res) && !/not marked/.test(res), 'A2 result: out of 12, total out of 60, the pass mark of 7: ' + res);
  ok(await q.evaluate(() => [...document.querySelectorAll('.exam-table tr')].map((x) => x.className).join()) === 'ok,ok,ko,ok,ko,total', 'A2 result: 7 is a pass, 6 is not');
  await q.goto(base + '#'); await q.waitForSelector('#level-a2');
  ok(/Retake the mock exam/.test(await text('#level-a2 .level-head')), 'home: a failed exam asks for a retake');

  // quiz sections at the boundary: 7 of 12 passes; 6 of 11 (6.5) and 13 of 24 (6.5) do not. Then nothing else marked.
  await q.goto(base + '#'); await q.waitForSelector('#level-a2'); await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[7, 12], [6, 11], [13, 24]]);
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  await startSection(); await q.waitForSelector('#write-answer'); await q.click('button:has-text("Leave this section unmarked")');
  await startSection(); await q.waitForSelector('#speak-answer'); await q.click('button:has-text("Leave this section unmarked")');
  await q.waitForSelector('.result'); r = await q.evaluate(() => ITALIANO.Store.s.tests.A2);
  ok(JSON.stringify(r.s) === JSON.stringify({ a: 7, l: 6, s: 6 }) && r.pass === false, 'A2 boundaries: 7/12 -> 7 (pass), 6/11 -> 6 and 13/24 -> 6 (fail): ' + JSON.stringify(r));

  // an exam where no section is marked at all (nothing scored in the quizzes, writing and speaking left) does not pass, and says so
  await q.goto(base + '#'); await q.waitForSelector('#level-a2'); await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[0, 0], [0, 0], [0, 0]]);
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  await startSection(); await q.waitForSelector('#write-answer'); await q.click('button:has-text("Leave this section unmarked")');
  await startSection(); await q.waitForSelector('#speak-answer'); await q.click('button:has-text("Leave this section unmarked")');
  await q.waitForSelector('.result'); r = await q.evaluate(() => ITALIANO.Store.s.tests.A2); res = await text('.result');
  ok(r.pass === false && JSON.stringify(r.s) === '{}' && Object.keys(r.un).length === 5, 'no section marked: not a pass: ' + JSON.stringify(r));
  ok(/Non ancora/.test(res) && /No section was marked, so the exam is not passed\. Not marked: Listening, Reading, Grammar and vocabulary, Writing, Speaking\./.test(res) && !/superat/i.test(res), 'no section marked: the result says so: ' + res);

  // A2: quizzes pass; writing rated by the learner as "Far off" (8/20 before, a fail), speaking left: passed on the marked sections only
  await q.goto(base + '#'); await q.waitForSelector('#level-a2'); await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[8, 12], [9, 12], [14, 20]]);
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  await startSection(); await q.waitForSelector('#write-answer');
  await q.click('text=Rate myself instead (not marked)'); // with the tutor there, the model answer opens only for a section that will not be marked
  ok(/your own rating: it is shown with your result, but it is not a mark/.test(await text('.selfrate')), 'A2: the self-rating says it is the learner\'s own and not a mark');
  await q.click('.selfrate button:has-text("Far off")');
  ok(/Your own rating is not a mark/.test(await text('.block-body')), 'A2: after a self-rating, the exam says the section will not be marked');
  await q.click('.btn.primary:has-text("Next section")');
  await startSection(); await q.waitForSelector('#speak-answer');
  await q.click('button:has-text("Leave this section unmarked")');
  await q.waitForSelector('.result');
  r = await q.evaluate(() => ITALIANO.Store.s.tests.A2); res = await text('.result');
  ok(r.v === 2 && JSON.stringify(r.s) === JSON.stringify({ a: 8, l: 9, s: 8 }) && JSON.stringify(r.un) === JSON.stringify({ w: { by: 'self', label: 'Far off' }, o: { by: 'skip' } }) && r.pass === true, 'A2: self-rated and left sections are saved as not marked and take no part in the pass: ' + JSON.stringify(r));
  ok(/Superate le parti valutate/.test(res) && !/Esame superato/.test(res), 'A2: the lead does not claim the whole exam: ' + res);
  ok(/Produzione scritta\s+Writing\s+not marked · your own rating: Far off/.test(res) && /Produzione orale\s+Speaking\s+not marked/.test(res), 'A2: the unmarked sections are shown, the own rating named: ' + res);
  ok(/Passed on the marked sections only\. Not marked: Writing, Speaking\./.test(res), 'A2: the result states it was passed on the marked sections only, and which were not marked');
  ok(/3 of 5 sections marked\s+25 \/ 36/.test(res), 'A2: the total counts only the marked sections: ' + res);
  await q.goto(base + '#'); await q.waitForSelector('#level-a2');
  ok(/Mock exam passed \(3 of 5 sections marked\)/.test(await text('#level-a2 .level-head')), 'home: a pass with unmarked sections says how many were marked');

  // a marked section that fails is not saved by an unmarked one
  await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[6, 12], [12, 12], [20, 20]]);
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  await startSection(); await q.waitForSelector('#write-answer'); await q.click('button:has-text("Leave this section unmarked")');
  await startSection(); await q.waitForSelector('#speak-answer'); await q.click('button:has-text("Leave this section unmarked")');
  await q.waitForSelector('.result'); res = await text('.result');
  ok((await q.evaluate(() => ITALIANO.Store.s.tests.A2.pass)) === false && /Non ancora/.test(res) && /Not passed, on the marked sections only\. Not marked: Writing, Speaking\./.test(res), 'A2: a failed marked section fails, and the result says so: ' + res);

  // B1: out of 20, passed at 11; the tutor's mark is kept as it is
  await q.goto(base + '#esame-b1'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[11, 20], [11, 20], [11, 20]]);
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  const w3 = await tutorSection('write', 11); await tutorSection('speak', 11);
  ok(/^11 \/ 20 · exam pass mark is 11$/.test(w3), 'B1: a tutor mark of 11 is shown as 11 / 20: ' + w3);
  await q.waitForSelector('.result'); r = await q.evaluate(() => ITALIANO.Store.s.tests.B1); res = await text('.result');
  ok(r.max === 20 && JSON.stringify(r.s) === JSON.stringify({ a: 11, l: 11, s: 11, w: 11, o: 11 }) && r.pass === true && /Esame superato/.test(res) && /Totale\s+55 \/ 100/.test(res), 'B1: 11 of 20 everywhere passes, total out of 100: ' + res);

  // In the exam, with the tutor: the model answer is not available until the tutor's mark has arrived (or the learner
  // chose to rate themselves, unmarked), and there is one tutor mark per section: "Get feedback" stays off after it.
  const modelBtn = '.task button:has-text("Show the model answer")', askBtn = '.task button:has-text("Get feedback from the tutor")';
  await q.goto(base + '#'); await q.waitForSelector('#level-a2'); await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[12, 12], [12, 12], [12, 12]]);
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  await startSection(); await q.waitForSelector('#write-answer');
  ok(await q.isDisabled(modelBtn), 'exam: the model answer cannot be opened before the tutor\'s mark');
  await q.$eval(modelBtn, (b) => b.click()); await q.waitForTimeout(50);
  ok(await q.$eval('.model', (m) => m.hidden), 'exam: a click on the model answer before the mark shows nothing');
  await q.evaluate(() => { window.__marks.push(8); });
  await q.fill('#write-answer', 'Io sono Marta e abito a Roma con la mia famiglia.');
  await q.click(askBtn); await q.waitForSelector('.fb-score');
  ok(!(await q.isDisabled(modelBtn)), 'exam: the model answer is available once the mark has arrived');
  ok(await q.isDisabled(askBtn), 'exam: after a mark, "Get feedback" stays off (one mark per section)');
  await q.evaluate(() => { window.__marks.push(20); }); await q.$eval(askBtn, (b) => { b.disabled = false; b.click(); }); await q.waitForTimeout(200);
  ok((await q.evaluate(() => window.__marks.length)) === 1 && /^5 \/ 12/.test((await text('.fb-score')).trim()), 'exam: a second request for a mark is not sent, and the first mark stands');
  await q.evaluate(() => { window.__marks = []; });
  await q.click('.btn.primary:has-text("Next section")');
  await startSection(); await q.waitForSelector('#speak-answer');
  ok(await q.isDisabled(modelBtn), 'exam: speaking, the model answer waits too');
  await q.click('.task button:has-text("Rate myself instead (not marked)")');
  ok(!(await q.$eval('.model', (m) => m.hidden)) && (await q.isDisabled(askBtn)), 'exam: choosing to rate oneself opens the model and the tutor is no longer asked');
  await q.click('.selfrate button:has-text("Partly")'); await q.click('.btn.primary:has-text("Next section")');
  await q.waitForSelector('.result'); r = await q.evaluate(() => ITALIANO.Store.s.tests.A2);
  ok(r.s.w === 5 && r.s.o == null && r.un.o.by === 'self', 'exam: the tutor mark (8/20 -> 5) is kept, the self-rated section is not marked: ' + JSON.stringify(r));
  // in the exam the tutor is told the unit's model answer and that a copy of it is no pass (outside the exam it is not)
  const examPrompt = await q.evaluate(() => window.__prompts.filter((x) => /"score"/.test(x)).pop() || '');
  ok(/The course's model answer to this task/.test(examPrompt) && /never give it a pass mark/.test(examPrompt), 'exam: the tutor\'s prompt carries the model answer and the no-copy rule');
  // the model answer shown while there was no tutor: when the tutor arrives later the section can no longer be tutor-marked
  await q.goto(base + '#'); await q.waitForSelector('#level-a2'); await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[12, 12], [12, 12], [12, 12]]);
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  await q.evaluate(() => { window.__fn = ITALIANO.AI.fn; ITALIANO.AI.fn = null; });
  await startSection(); await q.waitForSelector('#write-answer');
  await q.fill('#write-answer', 'Io sono Marta e abito a Roma con la mia famiglia.');
  await q.click(modelBtn); await q.waitForTimeout(50);
  await q.evaluate(() => { ITALIANO.AI.fn = window.__fn; window.__marks = [20]; ITALIANO.Store.save(); }); await q.waitForTimeout(100);
  const late = await q.evaluate(() => { const b = [...document.querySelectorAll('.task button')].find((x) => /Get feedback from the tutor/.test(x.textContent)); const was = b && b.disabled; if (b) { b.disabled = false; b.click(); } return { there: !!b, was }; });
  await q.waitForTimeout(200);
  ok(late.there && late.was && (await q.evaluate(() => window.__marks.length)) === 1 && !(await q.$('.fb-score')), 'exam: after the model answer was shown, a tutor that arrives later cannot mark the section: ' + JSON.stringify(late));
  await q.evaluate(() => { window.__marks = []; });
  // outside the exam nothing changes: the model can be opened at once, and the tutor can be asked again
  await q.goto(base + '#a1-02-wr'); await q.waitForSelector('#write-answer');
  ok(!(await q.isDisabled(modelBtn)), 'outside the exam the model answer is available at once');
  await q.evaluate(() => { window.__marks.push(9); });
  await q.fill('#write-answer', 'Io sono Marta e abito a Roma con la mia famiglia.'); await q.click(askBtn); await q.waitForSelector('.fb-score');
  ok(!(await q.isDisabled(askBtn)), 'outside the exam the tutor can be asked again');
  ok(!/The course's model answer/.test(await q.evaluate(() => window.__prompts.filter((x) => /"score"/.test(x)).pop() || '')), 'outside the exam the prompt does not carry the model answer');
  // right to left: "7 / 12", "38 / 60" and the feedback's "5 / 12" stay left to right in Hebrew
  await q.evaluate(() => { ITALIANO.Store.setPref('lang', 'he'); ITALIANO.applyLanguage(); window.__marks.push(9); });
  await q.goto(base + '#a1-02-wr'); await q.waitForSelector('#write-answer');
  await q.fill('#write-answer', 'Io sono Marta e abito a Roma con la mia famiglia.'); await q.click('.task .tutor-slot .btn.primary'); await q.waitForSelector('.fb-score');
  const fbDir = await q.evaluate(() => { const s = document.querySelector('.fb-score .it'); return [document.documentElement.dir, getComputedStyle(s.parentNode).direction, s.parentNode.textContent]; });
  ok(fbDir[0] === 'rtl' && fbDir[1] === 'ltr' && /^5 \/ 12$/.test(fbDir[2].trim()), 'he: the feedback score is drawn left to right: ' + fbDir);
  await q.goto(base + '#esame-a2'); await q.waitForSelector('.exam-table');
  const cells = await q.evaluate(() => [...document.querySelectorAll('.exam-table td.num')].filter((td) => /\d/.test(td.textContent)).map((td) => getComputedStyle(td).direction + ' ' + td.textContent));
  ok(cells.length >= 2 && cells.every((c) => /^ltr \d+ \/ \d+$/.test(c)), 'he: the marks and the total in the exam table are drawn left to right: ' + cells);
  await q.evaluate(() => { ITALIANO.Store.setPref('lang', 'en'); ITALIANO.applyLanguage(); });

  // a result saved before the change (out of 20, a self-rating counted as 12): shown as old, never as passed
  await q.evaluate(() => { const s = JSON.parse(localStorage.getItem('italiano.state.v1')); s.tests = { A2: { t: Date.now(), s: { a: 15, l: 12, s: 14, w: 12, o: 12 }, pass: true, u: {} } }; s.t = Date.now(); localStorage.setItem('italiano.state.v1', JSON.stringify(s)); });
  await q.goto(base + '#'); await q.reload(); await q.waitForSelector('#level-a2');
  const homeA2 = await text('#level-a2 .level-head');
  ok(/Retake the mock exam/.test(homeA2) && !/Mock exam passed/.test(homeA2), 'home: an old saved result is not shown as passed: ' + homeA2);
  await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  const intro = await text('.intro');
  ok(/15 \/ 20/.test(intro) && !/15 \/ 12/.test(intro) && /saved before the exam used the CILS scale.*It no longer counts: retake the exam\./.test(intro), 'an old result is shown out of 20, marked as old: ' + intro);
  await q.close();

  console.log('ERRORS', errs.slice(0, 12));
  await b.close();
})();
