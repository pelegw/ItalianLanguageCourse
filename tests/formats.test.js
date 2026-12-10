// The typed formats (F1 typed gap, F2 typed verb form, "who?", pairs, F8 missing letters) and the grammar page's "hide
// the forms" switch: each played by keyboard only, with no voice on the device, in English, Russian and Hebrew, on a
// 360 px screen (screenshots in tests/out/). Checked: the answer box is focused and left to right with the Italian
// prompt, the result is said in words in the interface language with an icon and in a live region, "Also right" and the
// accent note show, Continue takes the focus, number keys answer "who?", nothing needs a voice.
const { chromium } = require('playwright');
const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 360, height: 740 } });
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message + ' ' + (e.stack || '').split('\n').slice(0, 3).join(' | ')));
  // no voice on this device
  await p.addInitScript(() => { Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); });
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  await p.goto(base); await p.waitForTimeout(600);
  const WORDS = { en: ['Right', 'Wrong'], ru: ['Верно', 'Неверно'], he: ['נכון', 'לא נכון'] };
  for (const code of ['en', 'ru', 'he']) {
    await p.evaluate((c) => { ITALIANO.Store.setPref('lang', c); ITALIANO.applyLanguage(); }, code);
    await p.goto(base + '#path'); await p.waitForTimeout(150);
    const plan = await p.evaluate(() => {
      const I = ITALIANO, loc = (id) => I.loc(I.unitById(id)), out = [];
      if (I.Speech.canSpeak()) return 'a voice is on the page';
      // a typed gap with an "also" (a1-08: "La domenica", "Di domenica" also right), and one typed wrong
      const u8 = loc('a1-08'), di = I.unitById('a1-08').drills.findIndex((d) => d.also && I.Pool.typedDrill(d));
      out.push(['gap', I.Q.drill(u8, u8.drills[di], true), 'di', 'good', 'alt']);
      const u6 = loc('a1-06'), gi = I.unitById('a1-06').drills.findIndex((d) => I.Pool.typedDrill(d));
      out.push(['gap-wrong', I.Q.drill(u6, u6.drills[gi], true), 'zzz', 'bad', null]);
      // a verb form typed with its accent off: right, with the note (a1-11: può)
      const F11 = I.Pool.forms(I.unitById('a1-11')), fa = F11.find((f) => f.verb && /[àèéìòù]/.test(f.form));
      out.push(['form', I.Q.form(loc('a1-11'), fa, 'type'), I.strip(fa.form), 'good', 'accent']);
      // who? by its number key
      const fw = I.Pool.forms(I.unitById('a1-08')).find((f) => f.who);
      out.push(['who', I.Q.form(u8, fw, 'who'), null, 'good', null]);
      // a participle from its infinitive (a2-01)
      const fp = I.Pool.forms(I.unitById('a2-01')).find((f) => f.pair && f.dir === 0);
      out.push(['pair', I.Q.form(loc('a2-01'), fp, 'type'), fp.form, 'good', null]);
      // a word from its letters, typed with its article
      const vi = I.unitById('a1-06').vocab.findIndex((v) => { const L = I.Pool.letters(v); return L && L.article; }), L = I.Pool.letters(I.unitById('a1-06').vocab[vi]);
      out.push(['letters', I.Q.letters(u6, vi), L.article + (/'$/.test(L.article) ? '' : ' ') + L.word, 'good', null]);
      window.__items = out.map((x) => x[1]);
      if (out.some((x) => x[1].audio || x[1].hidden)) return 'a typed format needs a voice';
      const host = document.getElementById('main'); host.textContent = '';
      window.__res = null; I.run(host, window.__items, { retry: false, quiet: true, onFinish: (r) => { window.__res = r; } });
      return out.map((x) => [x[0], x[2], x[3], x[4], x[1].type, x[1].answer]);
    });
    if (typeof plan === 'string') { errs.push(code + ': ' + plan); continue; }
    for (let k = 0; k < plan.length; k++) {
      const [kind, typed, want, note, type, answer] = plan[k];
      await p.waitForTimeout(120);
      if (type === 'type') {
        const look = await p.evaluate(() => { const a = document.activeElement, pr = document.querySelector('.stage .prompt'); return { focus: a && a.id === 'answer-input', dir: a && getComputedStyle(a).direction, lang: a && a.lang, cap: a && a.getAttribute('autocapitalize'), corr: a && a.getAttribute('autocorrect'), pdir: pr && getComputedStyle(pr).direction, bar: !!document.querySelector('.stage .accents') }; });
        if (!look.focus) errs.push(code + ' ' + kind + ': the answer box does not have the focus');
        if (look.dir !== 'ltr' || look.pdir !== 'ltr') errs.push(code + ' ' + kind + ': the Italian answer box or prompt is not left to right: ' + JSON.stringify(look));
        if (look.lang !== 'it' || look.cap !== 'off' || look.corr !== 'off' || !look.bar) errs.push(code + ' ' + kind + ': the answer box lost lang="it", no capitals, no autocorrect or the accent bar: ' + JSON.stringify(look));
        await p.screenshot({ path: OUT + 'typed-' + kind + '-' + code + '.png', fullPage: true });
        await p.keyboard.type(typed); await p.keyboard.press('Enter');
      } else {
        await p.screenshot({ path: OUT + 'typed-' + kind + '-' + code + '.png', fullPage: true });
        const right = await p.evaluate((k) => window.__items[k].answer, k);
        await p.keyboard.press(String(right + 1));
      }
      await p.waitForTimeout(80);
      const foot = await p.evaluate(() => { const f = document.querySelector('.rfoot.show'); return f && { cls: f.className, live: f.getAttribute('aria-live'), verdict: (f.querySelector('.verdict') || {}).textContent, icon: !!f.querySelector('.verdict svg'), note: (f.querySelector('.rnote') || {}).textContent || '', focus: document.activeElement === f.querySelector('.btn.primary') }; });
      if (!foot) { errs.push(code + ' ' + kind + ': no result after the answer'); break; }
      if (!foot.cls.includes(want)) errs.push(code + ' ' + kind + ': marked ' + foot.cls + ', want ' + want);
      if (foot.live !== 'polite' || !foot.icon || foot.verdict !== WORDS[code][want === 'good' ? 0 : 1]) errs.push(code + ' ' + kind + ': the result is not said in words with an icon in a live region: ' + JSON.stringify(foot));
      const NOTE = await p.evaluate(() => ({ alt: ITALIANO.t("Also right. The course's form:"), accent: ITALIANO.t('Right letters, but check the accents.') }));
      if (note && foot.note !== NOTE[note]) errs.push(code + ' ' + kind + ': the ' + note + ' note is missing: ' + foot.note);
      if (!foot.focus) errs.push(code + ' ' + kind + ': Continue does not take the focus');
      if (k === 0) await p.screenshot({ path: OUT + 'typed-result-' + code + '.png', fullPage: true });
      await p.keyboard.press('Enter');
    }
    await p.waitForTimeout(120);
    const res = await p.evaluate(() => window.__res);
    if (!res || res.total !== 6 || res.right !== 5) errs.push(code + ': six scored, five right expected: ' + JSON.stringify(res));
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) errs.push(code + ': the page scrolls sideways by ' + over + 'px');

    // the grammar page: "hide the forms", by keyboard only; unscored, nothing kept
    await p.goto(base + '#a1-08-g'); await p.waitForTimeout(200);
    const before = await p.evaluate(() => JSON.stringify(ITALIANO.Store.s.units['a1-08'] || {}));
    await p.focus('#hide-forms-0'); await p.keyboard.press('Space'); await p.waitForTimeout(80);
    const hid = await p.evaluate(() => { const t = document.querySelector('section.gram table.gt'); return { peeks: t.querySelectorAll('.peek').length, shown: [...t.querySelectorAll('td.it')].filter((td) => /^(vado|faccio|andiamo)$/.test(td.textContent)).length, say: [...t.querySelectorAll('.tsay')].every((x) => x.style.visibility === 'hidden') }; });
    if (hid.peeks !== 12 || hid.shown || !hid.say) errs.push(code + ': hiding the forms of andare and fare should hide 12 cells and the voice buttons: ' + JSON.stringify(hid));
    await p.screenshot({ path: OUT + 'hide-forms-' + code + '.png', fullPage: true });
    await p.focus('section.gram table.gt .peek'); await p.keyboard.press('Enter'); await p.waitForTimeout(50);
    if ((await p.evaluate(() => document.querySelectorAll('section.gram table.gt .peek').length)) !== 11) errs.push(code + ': Enter on a hidden form should show that one');
    await p.focus('#hide-forms-0'); await p.keyboard.press('Space'); await p.waitForTimeout(50);
    if ((await p.evaluate(() => document.querySelectorAll('section.gram .peek').length)) !== 0) errs.push(code + ': the switch off should show every form');
    if ((await p.evaluate(() => JSON.stringify(ITALIANO.Store.s.units['a1-08'] || {}))) !== before) errs.push(code + ': hiding the forms changed saved progress');
    const label = await p.evaluate(() => document.querySelector('label.switch:has(#hide-forms-0)').textContent);
    if (code !== 'en' && /Hide the forms/.test(label)) errs.push(code + ': "Hide the forms" is not translated');
  }
  await p.evaluate(() => { ITALIANO.Store.setPref('lang', 'en'); ITALIANO.applyLanguage(); ITALIANO.Store.reset(); });
  console.log('ERRORS', errs.slice(0, 20));
  await b.close();
})();
