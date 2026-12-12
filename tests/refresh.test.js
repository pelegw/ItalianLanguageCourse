// A page without the backend (no <meta name="italiano-backend">, no version tag) never asks for a new version of the course and never
// reloads itself: Refresh in js/core.js is inert there. The self-hosted behaviour is tested against the real stack in tests/stack.e2e.js.
const { chromium } = require('playwright');
(async () => {
  const errs = [];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
  const asked = [];
  p.on('request', (r) => { if (/version/i.test(r.url())) asked.push(r.url()); });
  let loads = 0;
  p.on('load', () => { loads++; });
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  await p.goto(base); await p.waitForSelector('.home');
  const tags = await p.evaluate(() => [!!document.querySelector('meta[name="italiano-backend"]'), !!document.querySelector('meta[name="italiano-version"]')]);
  if (tags[0] || tags[1]) errs.push('the page without a backend should have neither tag: ' + JSON.stringify(tags));
  // every timer as short as it goes, then everything that would make the self-hosted copy check or reload
  await p.evaluate(() => Object.assign(ITALIANO.Refresh.cfg, { every: 10, gap: 0, hiddenFor: 0, noteAfter: 0, wait: 500 }));
  await p.evaluate(() => ITALIANO.Refresh.check(true));
  const hide = (on) => p.evaluate((on) => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => on });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (on ? 'hidden' : 'visible') });
    document.dispatchEvent(new Event('visibilitychange'));
  }, on);
  await hide(true); await p.waitForTimeout(300); await hide(false);
  await p.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
  for (const r of ['a1-01', 'review', 'a1-01-g']) { await p.evaluate((r) => { location.hash = r; }, r); await p.waitForTimeout(200); }
  const went = await p.evaluate(() => ITALIANO.Refresh.go('asked'));
  const hid = await p.evaluate(() => ITALIANO.Refresh.go('hidden'));
  await p.waitForTimeout(500);
  const st = await p.evaluate(() => ({ keys: Object.keys(sessionStorage), note: !!document.getElementById('refresh-note'), pending: ITALIANO.Refresh.pending, due: ITALIANO.Refresh.due(), screen: !!document.querySelector('section.gram') }));
  if (asked.length) errs.push('the page without a backend asked for a version: ' + asked.join(' '));
  if (loads !== 1) errs.push('the page without a backend loaded ' + loads + ' times, expected once');
  if (went || hid) errs.push('Refresh.go should do nothing on the page without a backend: ' + went + ' ' + hid);
  if (st.keys.length || st.note || st.pending || st.due) errs.push('no record, notice or pending version on the page without a backend: ' + JSON.stringify(st));
  if (!st.screen) errs.push('the moves should draw their screens as usual (the grammar page is not on screen)');
  await b.close();
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(['CRASH ' + (e.stack || e)])); process.exit(0); });
