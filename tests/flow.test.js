const { chromium } = require('playwright');
const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message + ' ' + (e.stack || '').split('\n').slice(0, 4).join(' | ')));
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  await p.goto(base); await p.waitForTimeout(1200);
  await p.screenshot({ path: OUT + 'home.png' });
  for (const r of ['a1-01', 'a1-01-w', 'a1-01-g', 'a1-01-d', 'a1-01-c', 'review', 'tutor', 'listen', 'speak', 'options', 'esame-a1', 'a2-03-g', 'b2-01-w']) {
    await p.goto(base + '#' + r); await p.waitForTimeout(250);
    if (r === 'a1-01') await p.screenshot({ path: OUT + 'unit.png' });
    if (r === 'a1-01-g') await p.screenshot({ path: OUT + 'gram.png' });
  }
  for (const blk of ['p1', 'p2', 'dt', 'sh', 'q']) {
    await p.goto(base + '#a1-02-' + blk); await p.waitForTimeout(200);
    await p.click('.intro .btn.primary');
    let steps = 0; const shot = {};
    while (steps++ < 80) {
      await p.waitForTimeout(60);
      if (await p.$('.result')) break;
      const cont = await p.$('.rfoot.show .btn.primary');
      if (cont) { await cont.click(); continue; }
      const kind = await p.evaluate(() => {
        const q = document.querySelector('.stage .q'); if (!q) return 'none';
        if (q.querySelector('.match')) return 'match'; if (q.querySelector('.opts')) return 'choice';
        if (q.querySelector('.bank')) return 'build'; if (q.querySelector('input.answer')) return 'type'; if (q.querySelector('.speak-target')) return 'speak'; return 'unknown';
      });
      if (!shot[kind] && blk !== 'q') { shot[kind] = 1; await p.screenshot({ path: OUT + 'q-' + kind + '.png' }); }
      if (kind === 'choice') await p.click('.opt:not(:disabled)');
      else if (kind === 'type') { await p.fill('input.answer', 'ciao'); await p.click('.q .btn.primary'); }
      else if (kind === 'build') { const n = await p.$$('.bank .tile'); for (const t of n) await t.click(); await p.click('.q .btn.primary'); }
      else if (kind === 'speak') { await p.click('.selfrate .btn.primary'); }
      else if (kind === 'match') {
        // a word and its meaning, or a written match task (F3) of the unit
        const pairs = await p.evaluate(() => { const u = window.ITALIANO.unitById('a1-02'); return u.vocab.map(v => [v[0], v[1]]).concat(...(u.tasks || []).filter(k => k.t === 'match').map(k => k.pairs)); });
        const left = await p.$$('.match .col:first-child .tile');
        for (const l of left) {
          const txt = await l.textContent(); const en = (pairs.find(x => x[0] === txt) || [])[1]; await l.click();
          const rights = await p.$$('.match .col:last-child .tile');
          for (const r of rights) if ((await r.textContent()) === en) await r.click();
        }
      } else { console.log('stuck', kind); break; }
    }
    console.log(blk, 'steps', steps, 'result', JSON.stringify(await p.evaluate(() => (document.querySelector('.result') || {}).innerText)));
  }
  await p.goto(base + '#path'); await p.waitForTimeout(300);
  console.log(await p.evaluate(() => JSON.stringify(window.ITALIANO.Store.s.units)));
  await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(200);
  await p.screenshot({ path: OUT + 'home-m.png' });
  console.log('overflow', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  console.log('ERRORS', errs.slice(0, 12));
  await b.close();
})();
