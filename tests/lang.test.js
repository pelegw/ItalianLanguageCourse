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

  for (const [code, script, dir] of [['ru', /[Ѐ-ӿ]/, 'ltr'], ['he', /[֐-׿]/, 'rtl']]) {
    await p.goto(base + '#options'); await p.waitForTimeout(200);
    await p.selectOption('#opt-lang', code); await p.waitForTimeout(300);
    s = await state();
    if (s.lang !== code || s.dir !== dir) errs.push(code + ': language or direction not applied: ' + JSON.stringify(s));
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
    for (const r of ['', 'a1-01', 'a1-01-w', 'a1-01-g', 'a1-01-d', 'a2-03-g', 'b1-04', 'b2-01-w', 'review', 'tutor', 'listen', 'speak', 'esame-a1', 'options']) {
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
  await p.goto(base + '#options'); await p.waitForTimeout(200);
  await p.selectOption('#opt-lang', 'en'); await p.waitForTimeout(200);
  s = await state();
  if (s.lang !== 'en' || s.dir !== 'ltr' || !/Course/.test(s.nav)) errs.push('switching back to English failed: ' + JSON.stringify(s));
  await b.close();
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(['CRASH ' + (e.stack || e)])); process.exit(0); });
