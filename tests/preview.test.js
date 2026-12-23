// The admins' preview of the next A2 (js/core.js, top): only an admin on the self-hosted copy (here the in-page stand-in,
// tests/fake-backend.js) has the switch; the staged file is asked for only with the preview on; the preview's progress lives
// under its own keys in this browser, is never sent to the account and never touches the real progress; leaving it brings
// back the published A2. The staged file is a fixture (tests/fixtures/next-a2.js, one unit), never the real content/next/a2.js.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const fakeBackend = require('./fake-backend');
const OUT = (process.env.OUT || path.join(__dirname, 'out')) + '/'; fs.mkdirSync(OUT, { recursive: true });
const ROOT = path.join(__dirname, '..');
(async () => {
  const errs = [];
  const ok = (c, what) => { if (!c) errs.push(what); };
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  const STAGED = fs.readFileSync(path.join(ROOT, 'tests', 'fixtures', 'next-a2.js'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'content', 'a2.js'), 'utf8');
  const PUBLISHED = await (async () => { const n = (fs.readFileSync(path.join(ROOT, 'content', 'a2.js'), 'utf8').match(/\bid: "a2-\d\d"/g) || []).length; return n; })();
  const b = await chromium.launch();
  const open = async (opts) => {
    const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }), p = await ctx.newPage();
    p.setDefaultTimeout(15000);
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message + ' ' + (e.stack || '').split('\n').slice(0, 3).join(' | ')));
    p.asked = []; p.on('request', (r) => { if (/\/content\/next\//.test(r.url())) p.asked.push(r.url()); });
    await p.route('**/content/next/a2.js', (route) => route.fulfill({ status: 200, contentType: 'application/javascript', body: STAGED }));
    if (opts) {
      await fakeBackend(p, opts);
      // saves sent to the account, counted per page load
      await p.addInitScript(() => { const f = window.fetch; window.__puts = 0; window.fetch = (u, i) => { if (i && /^put$/i.test(i.method || '') && /api\/progress\//.test(String(u))) window.__puts++; return f(u, i); }; });
    }
    return { ctx, p };
  };
  const shape = (p) => p.evaluate(() => ({ n: ITALIANO.levels.A2.units.length, next: !!ITALIANO.levels.A2.next, title: ITALIANO.levels.A2.title, on: ITALIANO.preview, seen: ITALIANO.previewing,
    bar: !!document.getElementById('preview-bar'), sw: !!document.getElementById('opt-preview'), a1: ITALIANO.levels.A1.units.length, b1: ITALIANO.levels.B1.units.length }));
  const keys = (p) => p.evaluate(() => Object.keys(localStorage).filter((k) => /^italiano\.preview/.test(k)).sort());

  /* ---------- 1. no backend: a flag left in storage does nothing, and the staged file is never asked for ---------- */
  {
    const { ctx, p } = await open(null);
    await p.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('italiano.preview.a2.v1', 'on'); localStorage.setItem('italiano.preview.v1', 'a1'); localStorage.setItem('italiano.preview.state.v1', '{}'); } });
    await p.goto(base + '#options'); await p.waitForSelector('#opt-lang');
    const s = await shape(p);
    ok(!s.on && !s.next && !s.bar && !s.sw && s.n === PUBLISHED && !p.asked.length, 'no backend: no preview, whatever is stored: ' + JSON.stringify(s) + ' ' + p.asked.join(' '));
    ok(JSON.stringify(await keys(p)) === '["italiano.preview.a2.v1"]', 'no backend: the old A1 preview\'s keys are dropped, the A2 one\'s are not: ' + JSON.stringify(await keys(p)));
    await ctx.close();
  }

  /* ---------- 2. a learner who is not an admin: no switch, nothing asked; a flag set by hand is dropped ---------- */
  {
    const { ctx, p } = await open({ me: { email: 'eve@example.test', role: 'learner' } });
    await p.goto(base + '#options'); await p.waitForSelector('#opt-account');
    let s = await shape(p);
    ok(!s.sw && !s.on && !s.bar && s.n === PUBLISHED && !p.asked.length, 'learner: no switch and the staged file is not asked for: ' + JSON.stringify(s) + ' ' + p.asked.join(' '));
    await p.evaluate(() => { localStorage.setItem('italiano.preview.a2.v1', 'on'); localStorage.setItem('italiano.preview.a2.state.v1', '{"t":1,"units":{"a2-01":{"w":1}}}'); });
    await p.reload(); await p.waitForFunction(() => !localStorage.getItem('italiano.preview.a2.v1') && ITALIANO.levels.A2 && !ITALIANO.levels.A2.next, null, { timeout: 10000 }).catch(() => {});
    await p.waitForSelector('#opt-account'); await p.waitForTimeout(300);
    s = await shape(p);
    ok(!s.on && !s.bar && !s.next && s.n === PUBLISHED && !(await keys(p)).length, 'learner: a flag set by hand is dropped with the preview\'s progress, and the published A2 is back: ' + JSON.stringify(s) + ' ' + JSON.stringify(await keys(p)));
    await ctx.close();
  }

  /* ---------- 3. the admin: real progress first, then the preview, a round in it, a reload, and the way out ---------- */
  {
    const { ctx, p } = await open({ me: { email: 'boss@example.test', role: 'admin' } });
    await p.goto(base + '#options'); await p.waitForSelector('#opt-preview');
    let s = await shape(p);
    ok(s.sw && !s.on && !s.bar && !s.next && s.n === PUBLISHED && !p.asked.length, 'admin: the switch, off, and nothing asked yet: ' + JSON.stringify(s));
    await p.evaluate(() => { ITALIANO.Store.mark('a2-02', { w: 1 }); ITALIANO.Store.mark('a2-01', { g: 1 }); ITALIANO.Store.rate('a2-01:0', 2); ITALIANO.Store.setPref('lang', 'ru'); });
    const real = await p.evaluate(() => [localStorage.getItem('italiano.state.v1'), localStorage.getItem('italiano.srs.v1')]);
    await Promise.all([p.waitForEvent('load'), p.click('#opt-preview')]);
    await p.waitForSelector('#preview-bar');
    s = await shape(p);
    ok(s.on === 'A2' && s.seen && s.bar && s.next && s.n === 1 && s.title === 'Anteprima di prova' && p.asked.length === 1, 'admin: the staged A2 (one unit) in place of the published one, with the banner: ' + JSON.stringify(s) + ' ' + p.asked.join(' '));
    ok(s.a1 === 20 && s.b1 > 1, 'admin: the other levels are unchanged: ' + JSON.stringify(s));
    const fresh = await p.evaluate(() => ({ units: ITALIANO.Store.s.units, cards: ITALIANO.Store.cards, lang: ITALIANO.Store.s.prefs.lang, ep: ITALIANO.Store.s.ep }));
    ok(!Object.keys(fresh.units).length && !Object.keys(fresh.cards).length && fresh.lang === 'ru' && fresh.ep && fresh.ep.A2 === 2, 'admin: the preview starts empty, with the real settings: ' + JSON.stringify(fresh));
    // Russian: the staged unit is in English (the pack's a2-01 belongs to the published A2)
    const sub = await p.evaluate(() => ITALIANO.loc(ITALIANO.unitById('a2-01')).subtitle);
    ok(sub === 'The staged unit of the tests', 'admin: in Russian the staged unit falls back to English: ' + sub);
    await p.evaluate(() => { ITALIANO.Store.setPref('lang', 'en'); });
    // the labels, and no mock exam for a level still being built
    await p.goto(base + '#path'); await p.waitForSelector('#level-a2');
    const home = await p.evaluate(() => { const l = document.getElementById('level-a2'); return { tag: !!l.querySelector('.preview-tag'), exam: !!l.querySelector('a[href="#esame-a2"]'), wait: !!l.querySelector('.exam-wait'), others: document.querySelectorAll('.preview-tag').length, a1exam: !!document.querySelector('#level-a1 a[href="#esame-a1"]') }; });
    ok(home.tag && !home.exam && home.wait && home.others === 1 && home.a1exam, 'admin: the home screen labels the staged A2 and offers no mock exam for it: ' + JSON.stringify(home));
    await p.screenshot({ path: OUT + 'preview-home.png' });
    await p.goto(base + '#esame-a2'); await p.waitForSelector('.exam-wait');
    ok(!(await p.$('.intro .btn.primary')), 'admin: #esame-a2 says the exam comes later, with no way to start it');
    await p.goto(base + '#a2-01'); await p.waitForSelector('.unit-head');
    ok(!!(await p.$('.unit-head .preview-tag')), 'admin: the staged unit is labelled as a preview');
    // one round of a2-01
    await p.evaluate(() => { const run = ITALIANO.run; ITALIANO.run = (host, items, opts) => { window.__items = items; return run(host, items, opts); }; });
    await p.goto(base + '#a2-01-p1'); await p.waitForSelector('.intro .btn.primary'); await p.click('.intro .btn.primary');
    let steps = 0;
    while (steps++ < 120) {
      await p.waitForTimeout(60);
      if (await p.$('.result')) break;
      const cont = await p.$('.rfoot.show .btn.primary');
      if (cont) { await cont.click(); continue; }
      const kind = await p.evaluate(() => { const q = document.querySelector('.stage .q'); if (!q) return 'none';
        return q.querySelector('.match') ? 'match' : q.querySelector('.opts') ? 'choice' : q.querySelector('.bank') ? 'build' : q.querySelector('input.answer') ? 'type' : q.querySelector('.speak-target') ? 'speak' : 'unknown'; });
      await p.waitForTimeout(430);
      if (kind === 'choice') await p.click('.opt:not(:disabled)');
      else if (kind === 'type') { await p.fill('input.answer', 'ciao'); await p.click('.q .btn.primary'); }
      else if (kind === 'build') { for (const t of await p.$$('.bank .tile')) await t.click(); await p.click('.q .btn.primary'); }
      else if (kind === 'speak') await p.click('.selfrate .btn.primary');
      else if (kind === 'match') { // the round's own item says which pairs go together
        const at = await p.evaluate(() => Number(((document.querySelector('.rcount') || {}).textContent || '0').split(' / ')[0]) - 1);
        const pairs = await p.evaluate((at) => (window.__items[at] || {}).pairs || [], at);
        for (const [l, r] of pairs) {
          for (const x of await p.$$('.match .col:first-child .tile')) if ((await x.textContent()) === l && !(await x.isDisabled())) { await x.click(); break; }
          for (const x of await p.$$('.match .col:last-child .tile')) if ((await x.textContent()) === r && !(await x.isDisabled())) { await x.click(); break; }
        }
        if (!(await p.$('.rfoot.show'))) { errs.push('admin: a match in the a2-01 round could not be finished'); break; }
      } else if (kind !== 'none') { errs.push('admin: stuck in the a2-01 round on ' + kind); break; }
    }
    ok(!!(await p.$('.result')), 'admin: the a2-01 round in the preview finishes');
    await p.waitForTimeout(3200); // past the time a save to the account would go
    const after = await p.evaluate(() => ({ puts: window.__puts, prev: JSON.parse(localStorage.getItem('italiano.preview.a2.state.v1')), real: [localStorage.getItem('italiano.state.v1'), localStorage.getItem('italiano.srs.v1')], dot: !!document.querySelector('.dot.local') }));
    ok(after.puts === 0, 'admin: nothing of the preview is sent to the account: ' + after.puts + ' saves');
    ok(after.prev && after.prev.units['a2-01'] && after.prev.units['a2-01'].p1 != null, 'admin: the round is kept under the preview\'s keys: ' + JSON.stringify(after.prev && after.prev.units));
    ok(after.real[0] === real[0] && after.real[1] === real[1], 'admin: the real progress in this browser is untouched by the preview');
    ok(after.dot, 'admin: the header says "this device only" in the preview');
    // a reload keeps the choice and the preview's progress
    await p.reload(); await p.waitForSelector('#preview-bar');
    s = await shape(p);
    const again = await p.evaluate(() => Object.keys(ITALIANO.Store.s.units));
    ok(s.next && s.n === 1 && JSON.stringify(again) === '["a2-01"]', 'admin: after a reload the preview is still on, with its progress: ' + JSON.stringify({ s, again }));
    // the way out: the published A2 and the real progress
    await Promise.all([p.waitForEvent('load'), p.click('#preview-leave')]);
    await p.waitForSelector('.dot.synced');
    s = await shape(p);
    const back = await p.evaluate(() => ({ units: ITALIANO.Store.s.units, cards: Object.keys(ITALIANO.Store.cards), lang: ITALIANO.Store.s.prefs.lang }));
    ok(!s.on && !s.bar && !s.next && s.n === PUBLISHED && p.asked.length === 2, 'admin: leaving brings back the published A2, and nothing more is asked of content/next/: ' + JSON.stringify(s) + ' ' + p.asked.length);
    ok(back.units['a2-02'] && back.units['a2-01'] && back.units['a2-01'].g && back.units['a2-01'].p1 == null && JSON.stringify(back.cards) === '["a2-01:0"]' && back.lang === 'ru', 'admin: the real progress is as it was: ' + JSON.stringify(back));
    ok(JSON.stringify(await keys(p)) === '["italiano.preview.a2.srs.v1","italiano.preview.a2.state.v1"]', 'admin: the preview\'s progress is kept for next time, the switch is off: ' + JSON.stringify(await keys(p)));
    await p.goto(base + '#options'); await p.waitForSelector('#opt-preview');
    ok(!(await p.isChecked('#opt-preview')), 'admin: the switch shows off');
    await ctx.close();
  }
  await b.close();
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(['CRASH ' + (e.stack || e)])); process.exit(0); });
