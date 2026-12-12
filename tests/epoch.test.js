// Content numbers (tools/SCHEMA.md, `epoch`): when a level module carries a higher number than the saved progress last saw,
// that level's unit marks, deal records, misses, mock-exam result and flashcards go; XP, the streak, the days, settings,
// Le basi and the other levels stay. In this browser at start, and in the artifact's database (a stand-in here): a copy
// holding the old level never brings it back, whichever copy is newer. The self-hosted sync is in tests/stack.e2e.js.
const { chromium } = require('playwright');
(async () => {
  const errs = [];
  const ok = (c, what) => { if (!c) errs.push(what); };
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  const b = await chromium.launch();
  // the rebuilt A1 carries `epoch: 2` (content/a1.js); `bump` checks that it does, `lower` serves it without the number (1)
  const serve = (page, edit) => page.route('**/content/a1.js', async (route) => {
    const r = await route.fetch(), text = await r.text();
    if (!/level: "A1",\s*epoch: 2,/.test(text)) errs.push('content/a1.js should start level: "A1", epoch: 2');
    route.fulfill({ response: r, body: edit(text) });
  });
  const bump = (page) => serve(page, (x) => x), lower = (page) => serve(page, (x) => x.replace(/(level: "A1",)\s*epoch: 2,/, '$1'));
  const watch = (p) => { p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message)); };
  const old = {
    v: 1, t: 1000, xp: 77, streak: { last: '2026-12-01', n: 3, best: 5 }, days: { '2026-12-01': 20 }, prefs: { rate: 0.9, voice: 'claude', autoSpeak: true, lang: 'ru' },
    units: { 'a1-01': { w: 1, q: 90, done: 5 }, 'a1-12': { g: 1 }, 'a2-01': { w: 1 } },
    deal: { 'a1-01': { k: 1, d: [0, 3], m: { d: [1] } }, 'a2-01': { k: 2, d: [0, 1] } },
    tests: { A1: { v: 2, t: 9, pass: true }, A2: { v: 2, t: 8, pass: false } },
    basics: { n1: { k: 4, b: 90 } },
  };
  const oldSrs = { t: 900, c: { 'a1-01:0': [1, 1, 2.5, 1], 'a1-11:3': [1, 1, 2.5, 1], 'a2-01:0': [2, 1, 2.5, 1] } };

  /* ---------- this browser: the old level goes at start, everything else stays, the time is kept ---------- */
  {
    const ctx = await b.newContext(), p = await ctx.newPage(); watch(p);
    await p.goto(base); await p.waitForSelector('.home');
    await p.evaluate(([s, c]) => { localStorage.setItem('italiano.state.v1', JSON.stringify(s)); localStorage.setItem('italiano.srs.v1', JSON.stringify(c)); }, [old, oldSrs]);
    await bump(p); await p.reload(); await p.waitForSelector('.home');
    const got = await p.evaluate(() => ({ s: ITALIANO.Store.s, cards: ITALIANO.Store.cards, kept: JSON.parse(localStorage.getItem('italiano.state.v1')), keptSrs: JSON.parse(localStorage.getItem('italiano.srs.v1')), lang: ITALIANO.lang(), ep: ITALIANO.levels.A1.epoch }));
    ok(got.ep === 2, 'fixture: the A1 module should carry epoch 2, has ' + got.ep);
    ok(JSON.stringify(Object.keys(got.s.units)) === '["a2-01"]', 'A1 unit marks should go, A2 stay: ' + JSON.stringify(Object.keys(got.s.units)));
    ok(JSON.stringify(Object.keys(got.s.deal)) === '["a2-01"]', 'A1 deal records and misses should go: ' + JSON.stringify(got.s.deal));
    ok(!got.s.tests.A1 && got.s.tests.A2 && got.s.tests.A2.t === 8, 'the A1 mock exam result should go, A2 stay: ' + JSON.stringify(got.s.tests));
    ok(got.s.xp === 77 && got.s.streak.best === 5 && got.s.days['2026-12-01'] === 20 && got.s.basics.n1.b === 90 && got.lang === 'ru', 'XP, streak, days, Le basi and settings should stay');
    ok(JSON.stringify(Object.keys(got.cards)) === '["a2-01:0"]', 'A1 flashcards should go: ' + JSON.stringify(Object.keys(got.cards)));
    ok(got.s.ep && got.s.ep.A1 === 2 && got.kept.ep.A1 === 2 && got.keptSrs.ep.A1 === 2, 'the number is saved in both documents: ' + JSON.stringify([got.s.ep, got.kept.ep, got.keptSrs.ep]));
    ok(got.s.t === 1000 && got.kept.t === 1000 && got.keptSrs.t === 900, 'the wipe keeps the documents\' time, so an older copy still loses to a newer one: ' + [got.s.t, got.kept.t, got.keptSrs.t]);
    // new progress on the new level survives the next start (idempotent), and a level with a lower number (a rollback) wipes nothing
    await p.evaluate(() => { ITALIANO.Store.mark('a1-02', { w: 1 }); ITALIANO.Store.rate('a1-02:1', 2); });
    await p.reload(); await p.waitForSelector('.home');
    let again = await p.evaluate(() => ({ u: Object.keys(ITALIANO.Store.s.units), c: Object.keys(ITALIANO.Store.cards), ep: ITALIANO.Store.s.ep }));
    ok(again.u.includes('a1-02') && again.c.includes('a1-02:1') && again.ep.A1 === 2, 'progress on the new level stays at the next start: ' + JSON.stringify(again));
    await p.unroute('**/content/a1.js'); await lower(p); await p.reload(); await p.waitForSelector('.home');
    again = await p.evaluate(() => ({ u: Object.keys(ITALIANO.Store.s.units), ep: ITALIANO.Store.s.ep }));
    ok(again.u.includes('a1-02') && again.ep.A1 === 2, 'content with a lower number wipes nothing and keeps the saved number: ' + JSON.stringify(again));
    // Reset progress starts at the content's numbers (nothing to wipe at the next start)
    await p.unroute('**/content/a1.js'); await bump(p); await p.reload(); await p.waitForSelector('.home');
    again = await p.evaluate(() => { ITALIANO.Store.reset(); return ITALIANO.Store.s.ep; });
    ok(again && again.A1 === 2, 'a reset document carries the content\'s number: ' + JSON.stringify(again));

    /* ---------- the merge rule itself (ITALIANO.epochs), both ways round ---------- */
    const m = await p.evaluate(([o, c]) => {
      const E = ITALIANO.epochs, clone = (x) => JSON.parse(JSON.stringify(x));
      const fresh = { t: 50, xp: 5, units: { 'a1-03': { w: 1 } }, deal: { 'a1-03': { k: 9 } }, tests: { A1: { v: 2, t: 99 } }, ep: { A1: 2 } };
      const newer = clone(o); newer.t = 2000; // an old device, newer in time, still on the old A1
      const r1 = E('state', newer, fresh);
      const kept = clone(fresh); const r2 = E('state', kept, o); // the kept copy has the higher number: the old one gives it nothing
      const cards = clone(c); const r3 = E('srs', cards, { c: { 'a1-03:0': [1] }, ep: { A1: 2 } });
      const same = clone(fresh); const r4 = E('state', same, clone(fresh));
      return { r1, newer, r2, kept, r3, cards, r4 };
    }, [old, oldSrs]);
    ok(m.r1 && JSON.stringify(Object.keys(m.newer.units).sort()) === '["a1-03","a2-01"]' && JSON.stringify(Object.keys(m.newer.deal).sort()) === '["a1-03","a2-01"]' && m.newer.tests.A1.t === 99 && m.newer.tests.A2.t === 8 && m.newer.xp === 77 && m.newer.ep.A1 === 2,
      'a newer copy on the old level takes the level from the copy with the higher number and keeps the rest: ' + JSON.stringify(m.newer));
    ok(!m.r2 && JSON.stringify(Object.keys(m.kept.units)) === '["a1-03"]' && m.kept.tests.A1.t === 99, 'the copy with the higher number takes nothing from an older level: ' + JSON.stringify(m.kept));
    ok(m.r3 && JSON.stringify(Object.keys(m.cards.c).sort()) === '["a1-03:0","a2-01:0"]', 'flashcards follow the same rule: ' + JSON.stringify(m.cards));
    ok(!m.r4, 'two copies at the same number: nothing to do');
    await ctx.close();
  }

  /* ---------- the artifact's database (a stand-in for window.claude's db): the stored copy is brought up too, and an old
     device's newer save cannot bring the old level back ---------- */
  {
    const ctx = await b.newContext(), p = await ctx.newPage(); watch(p);
    await p.addInitScript(([s, c]) => {
      const clone = (x) => JSON.parse(JSON.stringify(x)), db = window.__db = { docs: { progress: Object.assign(clone(s), { t: 5000 }), srs: Object.assign(clone(c), { t: 5000 }) }, subs: {}, sets: 0 };
      const snap = (n) => ({ exists: !!db.docs[n], data: () => clone(db.docs[n]), metadata: { fromCache: false } });
      db.write = (n, d) => { db.docs[n] = clone(d); if (db.subs[n]) db.subs[n](snap(n)); };
      const dbApi = { collection: () => ({ doc: (n) => ({
        onSnapshot(cb) { db.subs[n] = cb; setTimeout(() => cb(snap(n)), 50); return () => {}; },
        set(obj) { db.sets++; db.docs[n] = clone(obj); setTimeout(() => db.subs[n] && db.subs[n](snap(n)), 10); return Promise.resolve(); } }) }) };
      window.claude = { use: (n) => (n === 'db' ? Promise.resolve(dbApi) : n === 'user' ? Promise.resolve({ id: () => Promise.resolve('learner-1') }) : Promise.reject(new Error('not here'))) };
    }, [old, oldSrs]);
    await bump(p); await p.goto(base); await p.waitForSelector('.home');
    await p.waitForFunction(() => window.__db.sets >= 2, null, { timeout: 8000 }).catch(() => {});
    let d = await p.evaluate(() => window.__db.docs);
    ok(d.progress.ep && d.progress.ep.A1 === 2 && JSON.stringify(Object.keys(d.progress.units)) === '["a2-01"]' && !d.progress.tests.A1 && d.progress.xp === 77 && d.progress.t > 5000,
      'the stored progress loses its old A1 and is saved again, newer: ' + JSON.stringify({ ep: d.progress.ep, units: d.progress.units, t: d.progress.t }));
    ok(d.srs.ep && d.srs.ep.A1 === 2 && JSON.stringify(Object.keys(d.srs.c)) === '["a2-01:0"]', 'the stored flashcards too: ' + JSON.stringify(d.srs));
    // work on the new A1, saved; then an old device (old code, no number) saves a newer copy with its old A1 progress
    await p.evaluate(() => ITALIANO.Store.mark('a1-02', { w: 1 }));
    await p.waitForFunction(() => (window.__db.docs.progress.units || {})['a1-02'], null, { timeout: 8000 }).catch(() => {});
    await p.evaluate(() => { const s = JSON.parse(JSON.stringify(window.__db.docs.progress)); delete s.ep; s.t = Date.now() + 60000; s.xp = 999; s.units = { 'a1-05': { w: 1, q: 80, done: 1 }, 'a2-03': { w: 1 } }; window.__db.write('progress', s); });
    await p.waitForTimeout(400);
    const local = await p.evaluate(() => ({ u: Object.keys(ITALIANO.Store.s.units).sort(), xp: ITALIANO.Store.s.xp, ep: ITALIANO.Store.s.ep }));
    ok(JSON.stringify(local.u) === '["a1-02","a2-03"]' && local.xp === 999 && local.ep.A1 === 2, 'the old device\'s newer copy wins everywhere but A1, where the new progress stays: ' + JSON.stringify(local));
    await p.waitForFunction(() => window.__db.docs.progress.ep && window.__db.docs.progress.ep.A1 === 2, null, { timeout: 8000 }).catch(() => {});
    d = await p.evaluate(() => window.__db.docs.progress);
    ok(d.ep && d.ep.A1 === 2 && JSON.stringify(Object.keys(d.units).sort()) === '["a1-02","a2-03"]' && d.xp === 999, 'and the merged copy is saved back: ' + JSON.stringify({ ep: d.ep, units: d.units, xp: d.xp }));
    const sets = await p.evaluate(() => window.__db.sets); await p.waitForTimeout(3500);
    ok((await p.evaluate(() => window.__db.sets)) === sets, 'once in step, nothing more is saved (no loop)');
    await ctx.close();
  }
  /* ---------- the admins' preview of the rebuilt A1 ended at the switch: a flag and progress it left are dropped ---------- */
  {
    const ctx = await b.newContext(), p = await ctx.newPage(); watch(p);
    const asked = []; p.on('request', (r) => { if (/content\/next\//.test(r.url())) asked.push(r.url()); });
    await p.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('italiano.preview.v1', 'a1'); localStorage.setItem('italiano.preview.state.v1', '{"units":{"a1-15":{"w":1}}}'); localStorage.setItem('italiano.preview.srs.v1', '{"c":{}}'); } });
    await p.goto(base + '#options'); await p.waitForSelector('#opt-lang');
    const s = await p.evaluate(() => ({ n: ITALIANO.levels.A1.units.length, next: !!ITALIANO.levels.A1.next, left: Object.keys(localStorage).filter((k) => /^italiano\.preview/.test(k)), sw: !!document.getElementById('opt-preview'), bar: !!document.getElementById('preview-bar') }));
    ok(s.n === 20 && !s.next && !s.left.length && !s.sw && !s.bar && !asked.length, 'no preview after the switch, and what it left in this browser is dropped: ' + JSON.stringify(s) + ' ' + asked.join(' '));
    await ctx.close();
  }
  await b.close();
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(['CRASH ' + (e.stack || e)])); process.exit(0); });
