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
    else { await p.click('text=Show the model answer'); await p.click('text=Partly'); await p.click('text=Next section'); }
    if (s === 0) { // between sections the exam is still in progress: the header language switch must not throw the scores away
      await p.waitForTimeout(150);
      const before = await p.evaluate(() => (document.querySelector('.intro h2') || {}).textContent);
      await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300);
      const after = await p.evaluate(() => ({ lang: ITALIANO.lang(), h2: (document.querySelector('.intro h2') || {}).textContent, toast: (document.getElementById('toast') || {}).textContent }));
      if (after.lang !== 'en' || after.h2 !== before || !/Finish or leave/.test(after.toast)) errs.push('language switch between exam sections must be refused: ' + JSON.stringify(after) + ' vs ' + before);
    }
  }
  await p.waitForTimeout(200);
  console.log('exam:', JSON.stringify(await p.evaluate(() => (document.querySelector('.result') || {}).innerText)));
  await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300); // the finished exam is not in progress
  if ((await p.evaluate(() => ITALIANO.lang())) !== 'ru') errs.push('language switch after the exam should work');
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(300);
  await p.goto(base + '#review'); await p.waitForTimeout(200);
  await p.click('.card .btn.primary'); await p.waitForTimeout(200);
  await p.click('text=Show answer'); await p.screenshot({ path: OUT + 'flash.png' }); await p.click('text=Good');
  await p.goto(base + '#tutor'); await p.waitForTimeout(300); await p.screenshot({ path: OUT + 'tutor.png' });
  await p.goto(base + '#speak'); await p.waitForTimeout(300); await p.screenshot({ path: OUT + 'speak.png', fullPage: true });
  console.log(await p.evaluate(() => JSON.stringify([window.ITALIANO.Store.s.units, window.ITALIANO.Store.s.tests])));
  console.log('ERRORS', errs.slice(0, 12));
  await b.close();
})();
