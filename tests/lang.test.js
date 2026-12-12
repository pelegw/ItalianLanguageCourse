// Language packs: English stays the default, Russian and Hebrew replace the interface and the lesson explanations,
// Hebrew flips the layout, Italian is never touched, and no pack has anything left untranslated.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const OUT = (process.env.OUT || path.join(__dirname, 'out')) + '/'; fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const errs = [];
  for (const code of ['ru', 'he']) {
    const src = fs.readFileSync(path.join(__dirname, '..', 'content', 'lang', code + '.js'), 'utf8');
    const left = (src.slice(src.indexOf('ITALIANO.addLanguage(')).match(/"EN: /g) || []).length;
    if (left) errs.push(code + ': ' + left + ' strings still untranslated (EN: ...)');
  }
  // each pack lines up with the course (tools/pack-sums.js): lengths and keys, and no entry changed after it was translated
  const sums = require('child_process').spawnSync(process.execPath, [path.join(__dirname, '..', 'tools', 'pack-sums.js')], { encoding: 'utf8' });
  if (sums.status !== 0) errs.push('a pack does not line up with the course (node tools/pack-sums.js):\n' + (sums.stdout + sums.stderr).trim().split('\n').slice(0, 12).join('\n'));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  await p.goto(base); await p.waitForTimeout(800);
  const state = () => p.evaluate(() => ({ lang: ITALIANO.lang(), dir: document.documentElement.dir, nav: document.querySelector('.tabs').textContent, packs: ITALIANO.languages().map((l) => l.code).join() }));
  let s = await state();
  if (s.lang !== 'en' || s.dir !== 'ltr') errs.push('English should be the default: ' + JSON.stringify(s));
  if (s.packs !== 'en,ru,he') errs.push('expected packs en,ru,he, got ' + s.packs);
  const topLang = () => p.evaluate(() => { const e = document.getElementById('top-lang'); return e && { value: e.value, opts: [...e.options].map((o) => o.value).join(), label: e.getAttribute('aria-label') }; });
  const tl = await topLang();
  if (!tl || tl.value !== 'en' || tl.opts !== 'en,ru,he' || !tl.label) errs.push('header language control missing or wrong: ' + JSON.stringify(tl));
  if (await p.$('#top-signout')) errs.push('sign-out must not appear without accounts');

  for (const [code, script, dir] of [['ru', /[Ѐ-ӿ]/, 'ltr'], ['he', /[֐-׿]/, 'rtl']]) {
    await p.goto(base + '#options'); await p.waitForTimeout(200);
    await p.selectOption('#opt-lang', code); await p.waitForTimeout(300);
    s = await state();
    if (s.lang !== code || s.dir !== dir) errs.push(code + ': language or direction not applied: ' + JSON.stringify(s));
    const tl2 = await topLang();
    if (!tl2 || tl2.value !== code) errs.push(code + ': header language control out of step: ' + JSON.stringify(tl2));
    if (!script.test(await p.evaluate(() => ITALIANO.t('Sign out?')))) errs.push(code + ': "Sign out?" is not translated');
    if (!script.test(s.nav) || !/Percorso/.test(s.nav)) errs.push(code + ': header should show translated labels next to the Italian ones: ' + s.nav);
    // every unit: the translated copy keeps the Italian and replaces the explanations
    const cov = await p.evaluate((re) => {
      const script = new RegExp(re), bad = [];
      for (const u of ITALIANO.allUnits()) {
        const t = ITALIANO.loc(u);
        if (t.vocab.some((v, i) => v[0] !== u.vocab[i][0])) bad.push(u.id + ': Italian vocabulary changed');
        if (t.dialogue.lines.some((l, i) => l[1] !== u.dialogue.lines[i][1])) bad.push(u.id + ': Italian dialogue changed');
        const texts = [t.subtitle, t.culture, t.dialogue.setting, t.roleplay.scenario].concat(t.goals, t.vocab.map((v) => v[1]), t.grammar.map((g) => g.body), t.drills.map((d) => d.en), t.dialogue.lines.map((l) => l[2]));
        const n = texts.filter((x) => script.test(x)).length;
        if (n / texts.length < 0.9) bad.push(u.id + ': only ' + n + ' of ' + texts.length + ' explanation strings are translated');
      }
      return bad;
    }, script.source);
    errs.push(...cov.map((x) => code + ' ' + x));
    for (const r of ['', 'a1-01', 'a1-01-w', 'a1-01-g', 'a1-01-d', 'a2-03-g', 'b1-04', 'b2-01-w', 'review', 'tutor', 'listen', 'speak', 'esame-a1', 'options', 'basics', 'basics-numbers', 'basics-dates', 'basics-time', 'basics-time-2']) {
      await p.goto(base + '#' + r); await p.waitForTimeout(200);
      const text = await p.textContent('#main');
      if (!script.test(text)) errs.push(code + ' #' + r + ': no translated text on screen');
      if (r === 'a1-01-g') await p.screenshot({ path: OUT + 'gram-' + code + '.png' });
      if (r === '') await p.screenshot({ path: OUT + 'home-' + code + '.png' });
    }
    // a practice round runs in the translated interface
    await p.goto(base + '#a1-01-p1'); await p.waitForTimeout(200);
    await p.click('.intro .btn.primary'); await p.waitForTimeout(300);
    if (!(await p.$('.stage .q'))) errs.push(code + ': practice round did not start');
    await p.screenshot({ path: OUT + 'round-' + code + '.png' });
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 2) errs.push(code + ': page overflows sideways by ' + overflow + 'px');
  }
  // the header control will not throw away a running round or typed text
  await p.goto(base + '#options'); await p.waitForTimeout(200); await p.selectOption('#opt-lang', 'en'); await p.waitForTimeout(200);
  await p.goto(base + '#a1-01-p1'); await p.waitForTimeout(200);
  await p.click('.intro .btn.primary'); await p.waitForSelector('.stage .q');
  await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300);
  if ((await state()).lang !== 'en' || !(await p.$('.stage .q')) || !/Finish or leave/.test(await p.textContent('#toast')) || (await p.inputValue('#top-lang')) !== 'en') errs.push('header language switch must refuse during a live round');
  await p.goto(base + '#a1-01-wr'); await p.waitForTimeout(200);
  await p.fill('textarea', 'Ciao a tutti');
  await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300);
  if ((await state()).lang !== 'en' || (await p.inputValue('textarea')) !== 'Ciao a tutti') errs.push('header language switch must refuse while text is typed');
  // ...but a round that was left, a fresh tutor and a finished round are not in progress
  await p.evaluate(() => ITALIANO.Store.mark('a1-01', { w: 1 })); // a started week, so the Review menu offers mixed practice
  await p.goto(base + '#review'); await p.waitForTimeout(300);
  await p.click('text=Start mixed practice'); await p.waitForSelector('.stage .q'); await p.click('.rtop .icon-btn'); await p.waitForTimeout(300); // X returns to the menu without navigating
  await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300);
  if ((await state()).lang !== 'ru') errs.push('header language switch should work after leaving a mixed round with X');
  await p.goto(base + '#tutor'); await p.waitForTimeout(300);
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(300);
  if ((await state()).lang !== 'en') errs.push('header language switch should work on a fresh tutor tab');
  const busy = await p.evaluate(() => { const d = document.createElement('div'), r = ITALIANO.run(d, [], {}), r2 = ITALIANO.run(document.createElement('div'), [{ type: 'choice', ask: 'a', prompt: 'b', options: [{ label: 'x' }, { label: 'y' }], answer: 0 }], {}); const mid = r2.busy; r2.stop(); return [r.busy, mid, r2.busy]; });
  if (busy.join() !== 'false,true,false') errs.push('a round is busy only while it is running: ' + busy);
  // switching from the header, in the middle of a lesson page
  await p.goto(base + '#a1-01-g'); await p.waitForTimeout(200);
  await p.evaluate(() => { window.__builds = 0; new MutationObserver((rs) => { window.__builds += rs.filter((r) => r.addedNodes.length).length; }).observe(document.getElementById('main'), { childList: true }); });
  await p.selectOption('#top-lang', 'he'); await p.waitForTimeout(300);
  if ((await p.evaluate(() => window.__builds)) !== 1) errs.push('a language switch should rebuild the screen once, not ' + (await p.evaluate(() => window.__builds)));
  s = await state();
  if (s.lang !== 'he' || s.dir !== 'rtl' || !/[֐-׿]/.test(await p.textContent('#main')) || !/#a1-01-g$/.test(p.url())) errs.push('header switch to Hebrew failed: ' + JSON.stringify(s) + ' ' + p.url());
  await p.goto(base + '#options'); await p.waitForTimeout(200);
  if ((await p.inputValue('#opt-lang')) !== 'he') errs.push('Options does not follow the header language');
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(300);
  if ((await p.inputValue('#opt-lang')) !== 'en') errs.push('Options does not follow the header switching back');
  // phone width: brand and stats share row one, tabs sit below, nothing runs off the side
  for (const code of ['en', 'ru', 'he']) {
    await p.setViewportSize({ width: 360, height: 740 });
    await p.selectOption('#top-lang', code); await p.waitForTimeout(300);
    for (const r of ['', 'a1-01', 'a1-01-g', 'options', 'basics', 'basics-numbers', 'basics-days-1', 'basics-time']) {
      await p.goto(base + '#' + r); await p.waitForTimeout(200);
      const m = await p.evaluate(() => {
        const box = (q) => document.querySelector(q).getBoundingClientRect(), W = window.innerWidth;
        return { over: document.documentElement.scrollWidth - W, rows: [box('.brand').top, box('.stats').top, box('.tabs').top], bottoms: [box('.brand').bottom, box('.stats').bottom], out: [...document.querySelectorAll('#top, #top *')].filter((e) => e.getBoundingClientRect().right > W + 0.5 || e.getBoundingClientRect().left < -0.5).map((e) => e.tagName + '.' + e.className + ':' + e.textContent.slice(0, 14)).join(' | ') };
      });
      if (m.over > 2) errs.push('360px ' + code + ' #' + r + ': overflows sideways by ' + m.over + 'px');
      if (Math.abs(m.rows[0] - m.rows[1]) > 20 || m.rows[2] < Math.max(...m.bottoms) - 1) errs.push('360px ' + code + ' #' + r + ': header rows wrong ' + JSON.stringify(m.rows));
      if (m.out) errs.push('360px ' + code + ' #' + r + ': header item outside the screen: ' + m.out);
      if (r === '') await p.screenshot({ path: OUT + 'home-360-' + code + '.png' });
    }
  }
  await p.setViewportSize({ width: 402, height: 740 });
  await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300);
  const o402 = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (o402 > 2) errs.push('402px ru: header overflows sideways by ' + o402 + 'px');
  await p.setViewportSize({ width: 1200, height: 900 });
  await p.goto(base + '#options'); await p.waitForTimeout(200);
  await p.selectOption('#opt-lang', 'en'); await p.waitForTimeout(200);
  s = await state();
  if (s.lang !== 'en' || s.dir !== 'ltr' || !/Course/.test(s.nav)) errs.push('switching back to English failed: ' + JSON.stringify(s));
  await b.close();
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(['CRASH ' + (e.stack || e)])); process.exit(0); });
