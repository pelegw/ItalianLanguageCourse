// The mock exam. First a play-through at A2 without the tutor (real rounds, the writing and speaking rated by the
// learner), then the scoring rules with stand-ins: the quiz sections through a stand-in for ITALIANO.run that reports
// a chosen number of right answers, the tutor through a stand-in for the artifact's `sample` capability (as in
// tests/tutor.test.js) that gives a chosen mark out of 20. Checked: A1 and A2 are out of 12 and passed at 7 (60 in
// all), B1 and B2 out of 20 and passed at 11; a tutor mark out of 20 is put on the level's scale (11 -> 7, 10 -> 6);
// a writing or speaking section that is rated by the learner or left is shown as not marked, takes no part in the pass
// rule, and the result says so; a result saved before (out of 20, no v: 2) is shown as old and never as passed.
const { chromium } = require('playwright');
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
      if (kind === 'choice') await p.click('.opt:not(:disabled)'); else if (kind === 'none') break; else if (kind === 'build') { for (const t of await p.$$('.bank .tile')) await t.click(); await p.click('.q .btn.primary'); } else break;
    }
  };
  await p.goto(base + '#a2-01-r'); await p.waitForTimeout(400);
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
      && r.pass === ['a', 'l', 's'].every((k) => r.s[k] >= 7) && Object.keys(r.s).length === 3;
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
    sample.json = async (input) => (/"score"/.test(input) ? { score: window.__marks.shift(), corrected: 'Va bene.', strengths: 'Clear.', fixes: [] } : {});
    window.claude = { use: (n) => (n === 'sample' ? Promise.resolve(sample) : Promise.reject(new Error('not here'))) };
  });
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
    const lead = await text('.intro .lead');
    ok(re.test(lead) && !bad.test(lead), 'intro at ' + L + ' says the right scale: ' + lead);
  }

  // A1: every section marked; quiz sections scaled from right answers, the tutor's marks converted; one below 7 fails
  await q.goto(base + '#esame-a1'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[12, 12], [7, 12], [11, 20]]); // 12, 7, and 11/20*12 = 6.6 -> 7
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  const w1 = await tutorSection('write', 11), o1 = await tutorSection('speak', 10);
  ok(/^7 \/ 12 · exam pass mark is 7$/.test(w1), 'a tutor mark of 11/20 at A1 is shown as 7 / 12, a pass: ' + w1);
  ok(/^6 \/ 12 · below the exam pass mark of 7$/.test(o1), 'a tutor mark of 10/20 at A1 is shown as 6 / 12, a fail: ' + o1);
  await q.waitForSelector('.result');
  let r = await q.evaluate(() => ITALIANO.Store.s.tests.A1), res = await text('.result');
  ok(r.v === 2 && r.max === 12 && JSON.stringify(r.s) === JSON.stringify({ a: 12, l: 7, s: 7, w: 7, o: 6 }) && !Object.keys(r.un).length && r.pass === false, 'A1: marks saved out of 12, speaking at 6 fails: ' + JSON.stringify(r));
  ok(/Non ancora/.test(res) && /6 \/ 12/.test(res) && /Totale\s+39 \/ 60/.test(res) && /you need 7 out of 12 in every section\. Rework the sections below 7/.test(res) && !/not marked/.test(res), 'A1 result: out of 12, total out of 60, the pass mark of 7: ' + res);
  ok(await q.evaluate(() => [...document.querySelectorAll('.exam-table tr')].map((x) => x.className).join()) === 'ok,ok,ok,ok,ko,total', 'A1 result: 7 is a pass, 6 is not');

  // A2: quizzes pass; writing rated by the learner as "Far off" (8/20 before, a fail), speaking left: passed on the marked sections only
  await q.goto(base + '#esame-a2'); await q.waitForSelector('.intro .btn.primary.big');
  await stubRuns([[8, 12], [9, 12], [14, 20]]);
  await q.click('.intro .btn.primary.big');
  for (let i = 0; i < 3; i++) await startSection();
  await startSection(); await q.waitForSelector('#write-answer');
  await q.click('text=Show the model answer');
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
  ok(/Retake the mock exam/.test(await text('#level-a1 .level-head')), 'home: a failed A1 exam asks for a retake');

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

  // a result saved before the change (out of 20, a self-rating counted as 12): shown as old, never as passed
  await q.evaluate(() => { const s = JSON.parse(localStorage.getItem('italiano.state.v1')); s.tests = { A1: { t: Date.now(), s: { a: 15, l: 12, s: 14, w: 12, o: 12 }, pass: true, u: {} } }; s.t = Date.now(); localStorage.setItem('italiano.state.v1', JSON.stringify(s)); });
  await q.goto(base + '#'); await q.reload(); await q.waitForSelector('#level-a1');
  const homeA1 = await text('#level-a1 .level-head');
  ok(/Retake the mock exam/.test(homeA1) && !/Mock exam passed/.test(homeA1), 'home: an old saved result is not shown as passed: ' + homeA1);
  await q.goto(base + '#esame-a1'); await q.waitForSelector('.intro .btn.primary.big');
  const intro = await text('.intro');
  ok(/15 \/ 20/.test(intro) && !/15 \/ 12/.test(intro) && /saved before the exam used the CILS scale.*It no longer counts: retake the exam\./.test(intro), 'an old result is shown out of 20, marked as old: ' + intro);
  await q.close();

  console.log('ERRORS', errs.slice(0, 12));
  await b.close();
})();
