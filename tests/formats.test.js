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
      // a typed gap with an "also" (a1-12: "fai", "fa'" also right), and one typed wrong
      const u12 = loc('a1-12'), di = I.unitById('a1-12').drills.findIndex((d) => d.also && I.Pool.typedDrill(d));
      out.push(['gap', I.Q.drill(u12, u12.drills[di], true), I.unitById('a1-12').drills[di].also[0], 'good', 'alt']);
      const u6 = loc('a1-06'), gi = I.unitById('a1-06').drills.findIndex((d) => I.Pool.typedDrill(d));
      out.push(['gap-wrong', I.Q.drill(u6, u6.drills[gi], true), 'zzz', 'bad', null]);
      // a verb form typed with its accent off: right, with the note (a1-10: può)
      const F10 = I.Pool.forms(I.unitById('a1-10')), fa = F10.find((f) => f.verb && /[àèéìòù]/.test(f.form));
      out.push(['form', I.Q.form(loc('a1-10'), fa, 'type'), I.strip(fa.form), 'good', 'accent']);
      // who? by its number key
      const fw = I.Pool.forms(I.unitById('a1-08')).find((f) => f.who);
      out.push(['who', I.Q.form(loc('a1-08'), fw, 'who'), null, 'good', null]);
      // a participle from its infinitive (a2-01)
      const fp = I.Pool.pairs(I.unitById('a2-01')).find((f) => f.pair && f.dir === 0);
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
        const desc = await p.evaluate(() => { const a = document.activeElement, ids = (a.getAttribute('aria-describedby') || '').split(' ').filter(Boolean), els = ids.map((x) => document.getElementById(x)); return { all: els.every(Boolean), text: els.map((e) => (e ? e.textContent : '')).join(' | '), prompt: (document.querySelector('.stage .prompt') || {}).textContent || '', sub: (document.querySelector('.stage .sub') || {}).textContent || '' }; });
        if (!desc.all || !desc.text.includes(desc.prompt) || (desc.sub && !desc.text.includes(desc.sub))) errs.push(code + ' ' + kind + ': the answer box is not described by the sentence (with its base form) and the translation: ' + JSON.stringify(desc));
        if (/\s{2}/.test(desc.prompt)) errs.push(code + ' ' + kind + ': two spaces in the prompt: ' + JSON.stringify(desc.prompt));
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
    await p.goto(base + '#a1-07-g'); await p.waitForTimeout(200);
    const before = await p.evaluate(() => JSON.stringify(ITALIANO.Store.s.units['a1-07'] || {}));
    await p.focus('#hide-forms-0'); await p.keyboard.press('Space'); await p.waitForTimeout(80);
    const hid = await p.evaluate(() => { const t = document.querySelector('section.gram table.gt'); return { peeks: t.querySelectorAll('.peek').length, shown: [...t.querySelectorAll('td.it')].filter((td) => /^(prendo|dormo|prendiamo)$/.test(td.textContent)).length, say: [...t.querySelectorAll('.tsay')].every((x) => x.style.visibility === 'hidden') }; });
    if (hid.peeks !== 12 || hid.shown || !hid.say) errs.push(code + ': hiding the forms of prendere and dormire should hide 12 cells and the voice buttons: ' + JSON.stringify(hid));
    await p.screenshot({ path: OUT + 'hide-forms-' + code + '.png', fullPage: true });
    await p.focus('section.gram table.gt .peek'); await p.keyboard.press('Enter'); await p.waitForTimeout(50);
    if ((await p.evaluate(() => document.querySelectorAll('section.gram table.gt .peek').length)) !== 11) errs.push(code + ': Enter on a hidden form should show that one');
    await p.focus('#hide-forms-0'); await p.keyboard.press('Space'); await p.waitForTimeout(50);
    if ((await p.evaluate(() => document.querySelectorAll('section.gram .peek').length)) !== 0) errs.push(code + ': the switch off should show every form');
    if ((await p.evaluate(() => JSON.stringify(ITALIANO.Store.s.units['a1-07'] || {}))) !== before) errs.push(code + ': hiding the forms changed saved progress');
    const label = await p.evaluate(() => document.querySelector('label.switch:has(#hide-forms-0)').textContent);
    if (code !== 'en' && /Hide the forms/.test(label)) errs.push(code + ': "Hide the forms" is not translated');
  }
  await p.evaluate(() => { ITALIANO.Store.setPref('lang', 'en'); ITALIANO.applyLanguage(); ITALIANO.Store.reset(); });

  // The written formats (F3 match, F5 sort, written and generated, F7 text with gaps, F10 transformation, F4 true or false,
  // F6 ordering): each played right and then wrong, by keyboard only (keys, or Enter on a focused control; no pointer),
  // with no voice, in English, Russian and Hebrew. Checked: Italian left to right also in Hebrew, the outcome in words with an
  // icon in a live region, the per-gap result and the translation of a text with gaps, the proof line and the translation
  // after a true/false, Backspace taking back a line, the score (a text counts one per gap), nothing said aloud.
  const FW = { en: ['Right', 'Wrong'], ru: ['Верно', 'Неверно'], he: ['נכון', 'לא נכון'] };
  for (const code of ['en', 'ru', 'he']) {
    await p.evaluate((c) => { ITALIANO.Store.setPref('lang', c); ITALIANO.applyLanguage(); }, code);
    await p.goto(base + '#path'); await p.waitForTimeout(150);
    const kinds = await p.evaluate(() => {
      const I = ITALIANO, raw = I.unitById('a2-04'), u = I.loc(raw), T = raw.tasks, out = [];
      const ti = (t, k) => T.findIndex((x) => x.t === t && (!k || x.kind === k));
      const M = I.Pool.marks(raw), xi = (f) => M.findIndex((m) => m && f(m));
      const gu = I.allUnits().find((r) => I.Pool.gender(r)), gx = I.Q.mark(I.loc(gu), 48);
      const make = () => [I.Q.task(u, ti('match', 'qa')), I.Q.task(u, ti('sort')), gx && I.Q.mark(I.loc(gu), 48), I.Q.task(u, ti('passage')), I.Q.task(u, ti('transform')),
        I.Q.mark(u, xi((m) => m.kind === 'tf' && m.src === 'd')), I.Q.mark(u, xi((m) => m.kind === 'order' && m.src === 'd'))];
      const right = make(), wrong = make();
      if (right.some((x) => !x)) return 'a format could not be built: ' + right.map((x) => x && x.type);
      window.__items = right.flatMap((x, k) => [x, wrong[k]]);
      window.__said = []; I.Speech.say = (x) => { window.__said.push(x); return Promise.resolve(); };
      const host = document.getElementById('main'); host.textContent = '';
      window.__res = null; I.run(host, window.__items, { retry: false, quiet: true, onFinish: (r) => { window.__res = r; } });
      return window.__items.map((x) => x.type + (x.type === 'choice' ? '-tf' : ''));
    });
    if (typeof kinds === 'string') { errs.push(code + ': ' + kinds); continue; }
    const press = async (sel) => { await p.evaluate((s) => document.querySelector(s).focus(), sel); await p.keyboard.press('Enter'); };
    for (let k = 0; k < kinds.length; k++) {
      const kind = kinds[k], good = k % 2 === 0, name = kind + (good ? '-right' : '-wrong');
      await p.waitForTimeout(450); // past the 400 ms in which Enter on a new question is ignored
      const it = await p.evaluate((k) => { const x = window.__items[k]; return JSON.parse(JSON.stringify(x, (key, v) => (typeof v === 'function' ? undefined : v))); }, k);
      const dirs = await p.evaluate(() => [...document.querySelectorAll('.stage .it, .stage .prompt.it')].map((e) => getComputedStyle(e).direction));
      if (dirs.some((d) => d !== 'ltr')) errs.push(code + ' ' + name + ': Italian not left to right');
      if (kind === 'match') {
        // pairs by Enter on the focused tiles; the wrong run makes two slips first
        const tiles = await p.evaluate(() => ({ A: [...document.querySelectorAll('.match .col:first-child .tile')].map((b) => b.textContent), B: [...document.querySelectorAll('.match .col:last-child .tile')].map((b) => b.textContent) }));
        const at = (side, text) => '.match .col:' + (side ? 'last' : 'first') + '-child .tile:nth-child(' + ((side ? tiles.B : tiles.A).indexOf(text) + 1) + ')';
        if (!good) for (let j = 0; j < 2; j++) { await press(at(0, it.pairs[j][0])); await press(at(1, it.pairs[j + 1][1])); await p.waitForTimeout(550); }
        await press(at(0, it.pairs[0][0]));
        if ((await p.getAttribute(at(0, it.pairs[0][0]), 'aria-pressed')) !== 'true') errs.push(code + ' match: a picked tile does not say so (aria-pressed)');
        await press(at(1, it.pairs[0][1]));
        if (!(await p.textContent('.match ~ .sr, .q > .sr'))) errs.push(code + ' match: a found pair is not said in the live region');
        for (const pr of it.pairs.slice(1)) { await press(at(0, pr[0])); await press(at(1, pr[1])); }
      } else if (kind === 'sort') {
        for (let j = 0; j < it.items.length; j++) {
          const x = it.items[j], key = good || j > 1 ? x.bin + 1 : ((x.bin + 1) % it.bins.length) + 1;
          if ((await p.textContent('.sort-card')) !== x.text) errs.push(code + ' sort: the card shown is not the next item');
          await p.keyboard.press(String(key));
        }
        const placed = await p.evaluate(() => ({ n: document.querySelectorAll('.sort-list li').length, icons: document.querySelectorAll('.sort-list li svg').length, words: document.querySelectorAll('.sort-list li .sr').length }));
        if (placed.n !== it.items.length || placed.icons !== placed.n || placed.words !== placed.n) errs.push(code + ' sort: every card goes into its group with an icon and a word: ' + JSON.stringify(placed));
      } else if (kind === 'passage') {
        for (let j = 0; j < it.gaps.length; j++) {
          const g = it.gaps[j], bad = !good && j < 2;
          if (g.options) await p.keyboard.press(String(bad ? ((g.options.indexOf(g.a) + 1) % g.options.length) + 1 : g.options.indexOf(g.a) + 1));
          else { await p.waitForTimeout(60); if (!(await p.evaluate(() => document.activeElement && document.activeElement.matches('input.answer')))) errs.push(code + ' passage: the typed gap does not take the focus'); await p.keyboard.type(bad ? 'zzz' : g.a); await p.keyboard.press('Enter'); }
          await p.waitForTimeout(470);
          const last = await p.textContent('.passage-last');
          if (j < it.gaps.length - 1 && !last.startsWith(FW[code][bad ? 1 : 0])) errs.push(code + ' passage: gap ' + j + ' result not said in words: ' + last);
        }
        const filled = await p.evaluate(() => [...document.querySelectorAll('.passage .gap')].map((s) => s.className.replace('gap ', '')).join());
        const shown = await p.evaluate(() => [...document.querySelectorAll('.passage .gap')].map((s) => s.textContent).join('|'));
        if (/null|undefined/.test(shown)) errs.push(code + ' passage: a filled gap shows ' + shown);
        if (filled !== it.gaps.map((g, j) => (!good && j < 2 ? 'wrong' : 'right')).join()) errs.push(code + ' passage: the gaps are not filled in the text, marked: ' + filled);
      } else if (kind === 'type') {
        await p.waitForTimeout(60);
        await p.keyboard.type(good ? it.answer : 'zzz'); await p.keyboard.press('Enter');
      } else if (kind === 'choice-tf') {
        await p.keyboard.press(String(good ? it.answer + 1 : 2 - it.answer));
      } else if (kind === 'order') {
        // Enter on each line in turn (the focus moves on by itself); Backspace takes the last one back
        const first = await p.evaluate(() => document.activeElement && document.activeElement.classList.contains('order-tile'));
        if (!first) errs.push(code + ' order: the first line does not take the focus after a key');
        const want = good ? it.lines.map((l, n) => n) : it.lines.map((l, n) => n).reverse();
        const tileFor = (n) => '.order-bank .order-tile:nth-child(' + (it.order.indexOf(n) + 1) + ')';
        await press(tileFor(want[0])); await p.keyboard.press('Backspace');
        if ((await p.evaluate(() => document.querySelectorAll('.order-list li').length)) !== 0) errs.push(code + ' order: Backspace did not take the line back');
        for (const n of want) await press(tileFor(n));
        if (!(await p.evaluate(() => document.activeElement && /Check|Проверить|בדיקה|בדקו/.test(document.activeElement.textContent) || document.activeElement.matches('.btn.primary')))) errs.push(code + ' order: Check does not take the focus once every line is placed');
        await p.keyboard.press('Enter');
      }
      await p.waitForTimeout(100);
      await p.screenshot({ path: OUT + 'format-' + name + '-' + code + '.png', fullPage: true });
      const foot = await p.evaluate(() => { const f = document.querySelector('.rfoot.show'); return f && { cls: f.className, live: f.getAttribute('aria-live'), verdict: (f.querySelector('.verdict') || {}).textContent, icon: !!f.querySelector('.verdict svg'), detail: (f.querySelector('.rdetail') || {}).textContent || '', note: (f.querySelector('.rnote') || {}).textContent || '', focus: document.activeElement === f.querySelector('.btn.primary') }; });
      if (!foot) { errs.push(code + ' ' + name + ': no result after the answer'); break; }
      if (!foot.cls.includes(good ? 'good' : 'bad')) errs.push(code + ' ' + name + ': marked ' + foot.cls);
      if (foot.live !== 'polite' || !foot.icon || foot.verdict !== FW[code][good ? 0 : 1] || !foot.focus) errs.push(code + ' ' + name + ': the result is not said in words with an icon in a live region, or Continue lacks the focus: ' + JSON.stringify(foot));
      const want = await p.evaluate(([kind, good, k]) => { const I = ITALIANO, x = window.__items[k]; return kind === 'passage' ? { detail: I.t('{r} of {n} gaps right', { r: good ? x.gaps.length : x.gaps.length - 2, n: x.gaps.length }), note: x.en } : kind === 'choice-tf' ? (() => { const r = I.unitById('a2-04'), st = r.dialogue.tf[0], l = r.dialogue.lines[st[3]], pk = I.lang() === 'en' ? null : I.pack().units['a2-04'].dialogue.tf[0]; return { detail: l[0] + ': ' + l[1], note: pk || st[2] }; })() : kind === 'order' ? { detail: x.lines.map((l) => (l.who ? l.who + ': ' : '') + l.text).join('\n') } : kind === 'type' ? { detail: x.after } : {}; }, [kind, good, k]);
      if (want.detail && foot.detail !== want.detail) errs.push(code + ' ' + name + ': the result text is ' + JSON.stringify(foot.detail) + ', want ' + JSON.stringify(want.detail));
      if (want.note && foot.note !== want.note) errs.push(code + ' ' + name + ': the translation after the answer is ' + JSON.stringify(foot.note) + ', want ' + JSON.stringify(want.note));
      await p.keyboard.press('Enter');
    }
    await p.waitForTimeout(150);
    const res = await p.evaluate(() => [window.__res, window.__said.filter((x) => x && !window.__items.some((it) => it.type === 'type' && it.sayAfter === x)).length, document.documentElement.scrollWidth - innerWidth]); // only a transformation's answer, after it (nothing without a voice)
    const gaps = await p.evaluate(() => window.__items.find((x) => x.type === 'passage').gaps.length);
    // six one-answer formats right and six wrong, the text with gaps once all right and once with two gaps wrong
    if (!res[0] || res[0].total !== 12 + 2 * gaps || res[0].right !== 6 + 2 * gaps - 2) errs.push(code + ': formats score ' + JSON.stringify(res[0]) + ', want ' + (6 + 2 * gaps - 2) + ' of ' + (12 + 2 * gaps));
    if (res[1]) errs.push(code + ': the formats asked for sound beyond a transformation\'s answer: ' + res[1]);
    if (res[2] > 0) errs.push(code + ': the formats scroll sideways by ' + res[2] + 'px');
    const tr = await p.evaluate(() => ['True or false?', 'Complete the text', 'Masculine', 'Your order', 'Gap {n} of {m}'].map((s) => ITALIANO.t(s)));
    if (code !== 'en' && tr.some((x) => /[a-z]{3}/.test(x))) errs.push(code + ': the formats\' strings are not translated: ' + tr);
  }
  await p.evaluate(() => { ITALIANO.Store.setPref('lang', 'en'); ITALIANO.applyLanguage(); ITALIANO.Store.reset(); });

  // closed-set drills with a second right answer: `also` takes it, `typed: false` keeps a drill a choice
  errs.push(...await p.evaluate(() => {
    const I = ITALIANO, bad = [], d = (id, q) => { const u = I.unitById(id); return [u, u.drills.find((x) => x.q === q)]; };
    if (I.Pool.typedDrill({ q: 'x ___', a: 'il', options: ['il', 'la', 'lo'], typed: false })) bad.push('typed: false did not keep a closed-set drill a choice');
    for (const [id, q, typed, alt] of [['b1-10', 'Questa notizia è stata diffusa ___ tutti i giornali.', 'su', 'alt'], ['b2-04', '«Questo è il mio posto.» → Sosteneva che quello fosse il ___ posto.', 'proprio', 'alt']]) {
      const [u, x] = d(id, q), it = I.Q.drill(I.loc(u), x, true);
      if (it.type !== 'type' || it.grade(typed) !== alt) bad.push(id + ': "' + typed + '" in "' + q + '" should be also right');
    }
    for (const [id, q] of [['b2-10', 'Chi è responsabile ___ questo ritardo?'], ['b2-10', 'Mio fratello è sempre stato bravo ___ matematica.']]) {
      const [u, x] = d(id, q); if (I.Q.drill(I.loc(u), x, true).type !== 'choice') bad.push(id + ': "' + q + '" should stay a choice (typed: false)');
    }
    return bad;
  }));
  // A reading statement the text leaves open (null: "Non si sa", the third answer on all that reading's statements) and a
  // sort's own Italian instruction (askIt): built, drawn and marked
  await p.evaluate(() => { ITALIANO.Store.setPref('lang', 'en'); ITALIANO.applyLanguage(); });
  await p.goto(base + '#path'); await p.waitForTimeout(150);
  {
    const got = await p.evaluate(() => {
      const I = ITALIANO, raw = I.unitById('a2-04'), bad = [], si = raw.tasks.findIndex((x) => x.t === 'sort');
      // (a unit's slots are worked out once, so the open statement takes the place of the reading's last one; the
      // two-answer case is checked on another unit)
      const other = I.allUnits().find((x) => x.id !== 'a2-04' && x.reading && (x.reading.tf || []).length), two = I.Q.mark(I.loc(other), I.Pool.marks(other).findIndex((m) => m && m.kind === 'tf' && m.src === 'r'));
      if (two.options.length !== 2 || two.askIt) bad.push('a reading without an open statement offers ' + two.options.length + ' answers');
      const near = raw.reading.text.split(/\s+/).slice(0, 3).join(' ');
      raw.tasks[si].askIt = 'Dove lo butti?'; window.__kept = raw.reading.tf[raw.reading.tf.length - 1]; raw.reading.tf[raw.reading.tf.length - 1] = ['Nessuno lo sa.', null, 'Nobody knows.', near];
      const u = I.loc(raw), M = I.Pool.marks(raw), all = M.map((m, i) => (m && m.kind === 'tf' && m.src === 'r' ? I.Q.mark(u, i) : null)).filter(Boolean);
      const open = all[all.length - 1], sort = I.Q.task(u, si);
      if (!all.every((x) => x.options.length === 3 && x.options[2].label === 'Non si sa' && x.askIt === 'Vero, falso o non si sa?')) bad.push('not every statement of the reading offers Non si sa');
      if (open.answer !== 2 || !open.after.includes(near) || open.after === near) bad.push('the open statement: answer ' + open.answer + ', after "' + open.after + '"');
      if (all[0].answer > 1) bad.push('a keyed statement lost its answer');
      if (!sort.itAsk || sort.askIt !== 'Dove lo butti?') bad.push('the sort does not carry its Italian instruction');
      const dlg = I.Q.mark(u, M.findIndex((m) => m && m.kind === 'tf' && m.src === 'd'));
      if (dlg.options.length !== 2) bad.push('a dialogue statement offers ' + dlg.options.length + ' answers');
      open.itAsk = true; // as in a unit asked in Italian (qlang) and in the mock exam
      window.__items = [open, sort]; const host = document.getElementById('main'); host.textContent = '';
      window.__res = null; I.run(host, window.__items, { retry: false, quiet: true, onFinish: (r) => { window.__res = r; } });
      return bad;
    });
    errs.push(...got.map((x) => 'open statement / askIt: ' + x));
    await p.waitForTimeout(450);
    const ask1 = await p.evaluate(() => { const a = document.querySelector('.q .ask'); return [a && a.querySelector('.ask-it') && a.querySelector('.ask-it').textContent, a && a.querySelector('.ask-tr') && a.querySelector('.ask-tr').textContent, document.querySelectorAll('.q .opt').length]; });
    if (ask1[0] !== 'Vero, falso o non si sa?' || ask1[1] !== 'True, false or not said?' || ask1[2] !== 3) errs.push('open statement drawn as ' + JSON.stringify(ask1));
    await p.keyboard.press('3'); await p.waitForTimeout(150);
    const fb = await p.evaluate(() => document.getElementById('main').textContent);
    if (!/The text does not say\. It says only: /.test(fb)) errs.push('open statement: the feedback does not say the text leaves it open');
    await p.keyboard.press('Enter'); await p.waitForTimeout(450);
    const ask2 = await p.evaluate(() => { const a = document.querySelector('.q .ask'); return [a && a.querySelector('.ask-it') && a.querySelector('.ask-it').textContent, a && a.querySelector('.ask-tr') && a.querySelector('.ask-tr').textContent]; });
    const want2 = await p.evaluate(() => window.__items[1].ask);
    if (ask2[0] !== 'Dove lo butti?' || ask2[1] !== want2) errs.push('sort with askIt drawn as ' + JSON.stringify(ask2));
    await p.evaluate(() => { const raw = ITALIANO.unitById('a2-04'); delete raw.tasks.find((x) => x.askIt).askIt; raw.reading.tf[raw.reading.tf.length - 1] = window.__kept; });
    await p.goto(base + '#path'); await p.waitForTimeout(150);
  }
  // validate.js reports a verb mark that gives no typed form (kept only for "Hide the forms")
  {
    const out = require('child_process').execFileSync('node', [require('path').join(__dirname, '..', 'tools', 'validate.js'), require('path').join(__dirname, '..', 'content', 'a2.js')]).toString();
    if (!/! a2-02: verb on "Reflexives in the passato prossimo" gives no typed form/.test(out)) errs.push('validate: no warning for a verb mark that gives no typed form');
  }
  // tools/validate.js refuses a bad example of each new field (and passes the unit they were made from)
  {
    const V = require('../tools/validate.js'), fs = require('fs'), path = require('path');
    let mod; global.ITALIANO = { register: (m) => { mod = m; } }; new Function(fs.readFileSync(path.join(__dirname, '..', 'content', 'a2.js'), 'utf8'))();
    const good = mod.units.find((u) => u.id === 'a2-04'), run = (u) => { const got = []; V.checkFormats(u, (m) => got.push(m)); return got; };
    const clean = run(good);
    if (clean.length) errs.push('validate: the proof unit has problems: ' + clean);
    const task = (u, t) => u.tasks.find((x) => x.t === t);
    const BAD = [
      ['tasks not a list', (u) => { u.tasks = {}; }, /tasks must be a list/],
      ['unknown task', (u) => { u.tasks.push({ t: 'crossword' }); }, /t must be match, sort, passage or transform/],
      ['match kind', (u) => { task(u, 'match').kind = 'pictures'; }, /kind must be one of/],
      ['match too few pairs', (u) => { task(u, 'match').pairs.length = 3; }, /4-6 pairs/],
      ['match right side fits two', (u) => { const m = task(u, 'match'); m.pairs[1][1] = m.pairs[0][1]; }, /one side fits two others/],
      ['match text on both sides', (u) => { const m = task(u, 'match'); m.pairs[1][1] = m.pairs[0][0]; }, /on both sides/],
      ['sort without ask', (u) => { delete task(u, 'sort').ask; }, /ask/],
      ['sort one bin', (u) => { task(u, 'sort').bins.length = 1; }, /2-3 different labels/],
      ['sort bin index out of range', (u) => { task(u, 'sort').items[0][1] = 5; }, /\[text, bin index\]/],
      ['sort item in two bins', (u) => { const s = task(u, 'sort'); s.items[1] = [s.items[0][0], 1 - s.items[0][1]]; }, /exactly one bin/],
      ['sort empty bin', (u) => { const s = task(u, 'sort'); s.items.forEach((x) => { x[1] = 0; }); }, /fewer than 2 items/],
      ['passage answer not an option', (u) => { task(u, 'passage').gaps.find((g) => g.options).a = 'zzz'; }, /not among its options/],
      ['passage gap count', (u) => { task(u, 'passage').text += ' ___'; }, /gaps \(___\)/],
      ['passage typed gap without base', (u) => { delete task(u, 'passage').gaps.find((g) => !g.options).base; }, /base form/],
      ['passage without en', (u) => { delete task(u, 'passage').en; }, /en \(its English translation\)/],
      ['transform without answer', (u) => { delete task(u, 'transform').a; }, /from, a \(the answer\) and en/],
      ['transform how', (u) => { task(u, 'transform').how = 'passive'; }, /how must be one of/],
      ['transform also repeats the answer', (u) => { const x = task(u, 'transform'); x.also = [x.a]; }, /also must be other answers/],
      ['transform answer is the sentence', (u) => { const x = task(u, 'transform'); x.a = x.from; }, /the answer is the sentence given/],
      ['tf all true', (u) => { u.dialogue.tf.forEach((x) => { x[1] = true; }); }, /both true and false/],
      ['tf unbalanced', (u) => { u.dialogue.tf.forEach((x, i) => { x[1] = i === 0; }); }, /want 30-70%/],
      ['tf shape', (u) => { u.dialogue.tf[0] = ['Vero.', 'yes', 'True.', 0]; }, /must be \[Italian statement/],
      ['tf dialogue proof', (u) => { u.dialogue.tf[0][3] = 99; }, /not a line index/],
      ['tf reading proof', (u) => { u.reading.tf[0][3] = 'parole che non ci sono'; }, /not three or more words of the text/],
      ['tf too few', (u) => { u.reading.tf.length = 3; }, /4-8 statements/],
      ['three open statements', (u) => { for (let i = 0; i < 3; i++) u.reading.tf.push(['Non si sa ' + i + '.', null, 'x', u.reading.tf[0][3]]); }, /at most 2/],
      ['an open statement on a dialogue', (u) => { u.dialogue.tf[0][1] = null; }, /must be \[Italian statement/],
      ['askIt not a text', (u) => { task(u, 'sort').askIt = true; }, /askIt must be/],
      ['order too short', (u) => { u.dialogue.order[0] = [0, 2]; }, /4-6 lines/],
      ['order overlap', (u) => { u.dialogue.order = [[0, 4], [3, 7]]; }, /overlap/],
      ['order past the end', (u) => { u.reading.order = [[8, 12]]; }, /4-6 sentences/],
      // the review of bc50f59
      ['the same task twice', (u) => { u.tasks.push(JSON.parse(JSON.stringify(u.tasks[0]))); }, /the same task twice/],
      ['an unknown key on a task', (u) => { task(u, 'match').extra = 1; }, /unknown key "extra"/],
      ['a reading tf proof of one word', (u) => { u.reading.tf[0][3] = u.reading.text.split(/\s+/)[0]; }, /three or more words of the text/],
      ['a gap marker of four underscores', (u) => { const x = task(u, 'passage'); x.text = x.text.replace('___', '____'); }, /exactly three underscores/],
      ['a passage of seven gaps', (u) => { const x = task(u, 'passage'); x.text += ' Poi ___.'; x.gaps.push({ a: 'via', options: ['via', 'qui', 'su'] }); }, /gaps must be 4-6/],
      ['the same item twice, written in two Unicode forms (NFC)', (u) => { const x = task(u, 'sort'); x.items[0][0] = 'Così è.'; x.items[1][0] = 'Così è.'.normalize('NFD'); }, /listed twice/],
    ];
    for (const [name, f, re] of BAD) {
      const u = JSON.parse(JSON.stringify(good)); f(u);
      const got = run(u);
      if (!got.some((m) => re.test(m))) errs.push('validate does not refuse: ' + name + ' (got ' + JSON.stringify(got) + ')');
    }
  }
  // In pratica: the fixture passes; a bad example of each new field is refused (tools/validate.js checkPractice, checkExam)
  {
    const V = require('../tools/validate.js'), F = require('./fixtures/pratica-unit.js');
    const run = (u, ex) => { const got = []; V.checkFormats(u, (m) => got.push(m)); V.checkPractice(u, (m) => got.push(m)); V.checkExam(ex, (m) => got.push(m)); return got; };
    const clean = run(F.unit, F.exam);
    if (clean.length) errs.push('validate: the fixture has problems: ' + clean);
    { // a map (with a route and its path) and signs pass, and their words are the realia's text
      const u = JSON.parse(JSON.stringify(F.unit));
      u.realia[1] = { type: 'map', title: 'Il centro', streets: [['via Roma', [0, 4], [12, 4]], ['via Dante', [6, 0], [6, 8]]], places: [['la stazione', 1, 3], ['il bar', 7, 5]],
        routes: [['Prendi via Roma e gira a destra in via Dante.', 'Take via Roma and turn right into via Dante.', 'il bar', [[1, 4], [6, 4], [6, 5], [7, 5]]]], en: 'The centre.',
        questions: [{ q: 'Dove è il bar?', options: ['In via Dante', 'In via Roma', 'In stazione'], a: 0, en: 'Where is the café?' }] };
      u.realia[2] = { type: 'signs', title: 'Cartelli', lines: ['USCITA', 'VIETATO FUMARE'], en: 'Signs: exit; no smoking.',
        questions: [{ q: 'Dove si esce?', options: ['Uscita', 'Vietato fumare', 'Cartelli'], a: 0, en: 'Where do you go out?' }] };
      const got = run(u, F.exam);
      if (got.length) errs.push('validate: a good map and signs are refused: ' + got);
      if (!/via Dante[\s\S]*il bar[\s\S]*Prendi via Roma/.test(V.realiaText(u.realia[1]))) errs.push('validate: a map\'s text lacks its streets, places or routes');
    }
    const BAD = [
      ['qlang other than it', (u) => { u.qlang = 'en'; }, /qlang must be "it"/],
      ['an Italian question without its English', (u) => { delete u.reading.questions[0].en; }, /gives each question its English/],
      ['beyond not true', (u) => { u.grammar[1].beyond = 'yes'; }, /beyond must be true/],
      ['every section beyond', (u) => { u.grammar[0].beyond = true; }, /every grammar section is beyond/],
      ['a dialogue cast without a speaker', (u) => { delete u.dialogue.cast.Franco; }, /no voice for Franco/],
      ['pratica: an unknown key', (u) => { u.pratica.questions = []; }, /unknown key "questions"/],
      ['pratica: the learner not a speaker', (u) => { u.pratica.learner = 'Marco'; }, /learner must be one of the two speakers/],
      ['pratica: a voice not m or f', (u) => { u.pratica.cast.Laura = 'x'; }, /voice of Laura must be/],
      ['pratica: a tf proof not a line', (u) => { u.pratica.tf[0][3] = 40; }, /not a line index/],
      ['pratica: phrases without English', (u) => { u.pratica.phrases[0].length = 2; }, /phrases must be 4-10/],
      ['pratica without realia', (u) => { delete u.realia; }, /needs at least one realia/],
      ['realia: an unknown type', (u) => { u.realia[0].type = 'billboard'; }, /type must be one of/],
      ['map: a street off the grid', (u) => { u.realia[2] = { type: 'map', title: 'Il centro', streets: [['via Roma', [0, 4], [13, 4]]], places: [['il bar', 1, 3], ['la banca', 5, 3]], en: 'x' }; }, /streets must be 1-8/],
      ['map: places without positions', (u) => { u.realia[2] = { type: 'map', title: 'Il centro', streets: [['via Roma', [0, 4], [12, 4]]], places: [['il bar', 'in centro'], ['la banca', 5, 3]], en: 'x' }; }, /places must be 2-12 of \[name, x, y\]/],
      ['map: two places on one point', (u) => { u.realia[2] = { type: 'map', title: 'Il centro', streets: [['via Roma', [0, 4], [12, 4]]], places: [['il bar', 5, 3], ['la banca', 5, 3]], en: 'x' }; }, /two places on one point/],
      ['map: a route to no place', (u) => { u.realia[2] = { type: 'map', title: 'Il centro', streets: [['via Roma', [0, 4], [12, 4]]], places: [['il bar', 1, 3], ['la banca', 5, 3]], routes: [['Va\' dritto.', 'Go straight on.', 'la posta']], en: 'x' }; }, /not a place of the map/],
      ['map: a key of another shape', (u) => { u.realia[2] = { type: 'map', title: 'Il centro', streets: [['via Roma', [0, 4], [12, 4]]], places: [['il bar', 1, 3], ['la banca', 5, 3]], lines: ['x'], en: 'x' }; }, /unknown key "lines"/],
      ['signs: without lines', (u) => { u.realia[2] = { type: 'signs', title: 'Cartelli', en: 'x' }; }, /lines/],
      ['writing2 (form): not a form', (u) => { u.writing2 = { kind: 'form', realia: 0 }; }, /index of a form/],
      ['writing2 (form): an unknown key', (u) => { u.writing2 = { kind: 'form', realia: 3, words: [5, 10] }; }, /unknown key "words"/],
      ['writing2 (request): no model', (u) => { u.writing2 = { kind: 'request', prompt: 'Write.', words: [5, 10] }; }, /prompt, words \[min, max\] and model/],
      ['realia: a grid row too short', (u) => { u.realia[0].rows[0].length = 2; }, /rows must be 2-12 rows of 5 cells/],
      ['realia: rows of three', (u) => { u.realia[1].rows[0].push('x'); }, /rows must be 3-12 of \[label, value\]/],
      ['realia: a tf proof not in it', (u) => { u.realia[2].tf[0][3] = 'aperta tutti i giorni'; }, /not words of the realia/],
      ['realia: an unknown key', (u) => { u.realia[2].rows = []; }, /unknown key "rows"/],
      ['form: an answer not in the source', (u) => { u.realia[3].fields[0][1] = 'Smith'; }, /is not in the source/],
      ['form: also repeats the answer', (u) => { u.realia[3].fields[2][2] = ['12/03/1995']; }, /must be other answers/],
      ['form: answers and blanks mixed', (u) => { u.realia[3].fields[0][1] = null; }, /not both/],
      ['listen: a voice not m or f', (u) => { u.listen[0].voice = 'x'; }, /voice must be "m" or "f"/],
      ['listen: too short', (u) => { u.listen[1].text = 'Ciao Laura, sono Franco.'; }, /words, want 20-120/],
      ['listen: an unknown kind', (u) => { u.listen[0].kind = 'song'; }, /kind must be one of/],
      ['listen: a tf proof not in it', (u) => { u.listen[0].tf[0][3] = 'il treno per Roma'; }, /not words of the text/],
    ];
    for (const [name, f, re] of BAD) {
      const u = JSON.parse(JSON.stringify(F.unit)); f(u);
      const got = run(u, F.exam);
      if (!got.some((m) => re.test(m))) errs.push('validate does not refuse: ' + name + ' (got ' + JSON.stringify(got) + ')');
    }
    const EXBAD = [
      ['exam: an unknown key', (x) => { x.reading = []; }, /exam: unknown key "reading"/],
      ['exam: no writing', (x) => { x.writing = []; }, /exam writing must be/],
      ['exam: speaking without points', (x) => { delete x.speaking[0].points; }, /exam speaking must be/],
      ['exam: a form answer not in its source', (x) => { x.forms[0].fields[3][1] = 'Torino'; }, /exam form 0: .*not in the source/],
      ['exam: questions without a model answer', (x) => { x.questions[0].length = 2; }, /exam questions must be/],
    ];
    for (const [name, f, re] of EXBAD) {
      const x = JSON.parse(JSON.stringify(F.exam)); f(x);
      const got = run(F.unit, x);
      if (!got.some((m) => re.test(m))) errs.push('validate does not refuse: ' + name + ' (got ' + JSON.stringify(got) + ')');
    }
  }
  console.log('ERRORS', errs.slice(0, 20));
  await b.close();
})();
