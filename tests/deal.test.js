// Dealing and the generated questions: no item twice in a week, the saved record stays small and survives damage,
// every generated question has exactly one right option, and each new type runs in every interface language.
const { chromium } = require('playwright');
const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message + ' ' + (e.stack || '').split('\n').slice(0, 4).join(' | ')));
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  await p.goto(base); await p.waitForTimeout(800);

  // the pools and the generated questions, over the whole course
  errs.push(...await p.evaluate(() => {
    const I = ITALIANO, bad = [], wordIn = (text, w) => new RegExp("(^|[^\\p{L}])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?!\\p{L})", "iu").test(text);
    const PRON = /^(io|tu|lui|lei|Lei|noi|voi|loro)(\s*[,/]\s*(io|tu|lui|lei|Lei|noi|voi|loro))*$/;
    for (const raw of I.allUnits()) {
      const u = I.loc(raw), S = I.Pool.sentences(raw), F = I.Pool.forms(raw), id = raw.id;
      for (const s of S) {
        if ((s.dict || s.build || s.mean) && /\d|→|\s[-–—]\s|\/|\.\.\.|…|[()[\]{}"«»“”„]/.test(s.it)) bad.push(id + ': sentence guard let through ' + s.it);
        if (s.dict && (s.n < 3 || s.n > 9 || s.it.length > 60)) bad.push(id + ': dictation sentence out of bounds: ' + s.it);
        if (s.build && (s.n < 3 || s.n > 8 || s.it.length > 48 || /[.!?:;]/.test(s.it.replace(/[.!?]+$/, "")))) bad.push(id + ': word-order sentence out of bounds: ' + s.it);
        if ((s.dict || s.build || s.mean) && !I.spoken(s.it)) bad.push(id + ': nothing to say for ' + s.it);
        if ((s.dict || s.build || s.mean) && S.some((o) => o !== s && (o.dict || o.build || o.mean) && I.norm(o.it) === I.norm(s.it))) bad.push(id + ': sentence twice in the pool: ' + s.it);
        if (s.cloze) {
          const q = I.Q.cloze(u, s), labels = q.options.map((o) => o.label), right = labels[q.answer], [pre, post] = q.prompt.split("___");
          if (q.prompt.split("___").length !== 2) bad.push(id + ': cloze needs exactly one gap: ' + q.prompt);
          if (pre + right + post !== raw.vocab[s.j][2]) bad.push(id + ': cloze answer does not restore the sentence: ' + q.prompt + ' / ' + right);
          if (new Set(labels.map((l) => l.toLowerCase())).size !== labels.length || labels.length !== 3) bad.push(id + ': cloze options not distinct: ' + labels);
          if (labels.filter((l) => wordIn(raw.vocab[s.j][2], l)).length !== 1) bad.push(id + ': cloze answer must occur once and no other option at all: ' + q.prompt + ' ' + labels);
          if ((raw.vocab[s.j][2].match(new RegExp("(^|[^\\p{L}])" + right.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?!\\p{L})", "giu")) || []).length !== 1) bad.push(id + ': cloze answer must occur exactly once: ' + q.prompt);
          if (!q.sub) bad.push(id + ': cloze without the translation');
          const head = I.Pool.headOf(raw.vocab[s.j]).toLowerCase(), mine = new Set(raw.vocab.map((x) => I.Pool.headOf(x).toLowerCase()));
          s.cloze.taught.concat(s.cloze.later).forEach((w) => {
            if (I.Pool.apart(w.toLowerCase(), head)) bad.push(id + ': cloze offers a word kept apart from its answer: ' + head + ' / ' + w);
            if (mine.has(w.toLowerCase())) bad.push(id + ': cloze offers a word of its own unit: ' + head + ' / ' + w);
          });
        }
        if (s.mean) {
          const q = I.Q.meaning(u, s);
          if (!q) { bad.push(id + ': meaning item could not be made for ' + s.it); continue; }
          if (new Set(q.options.map((o) => I.norm(o.label))).size !== 3) bad.push(id + ': meaning options not distinct: ' + s.it);
        }
      }
      for (const f of F) {
        const q = I.Q.form(u, f), labels = q.options.map((o) => o.label);
        if (new Set(labels).size !== labels.length || labels.length !== 3) bad.push(id + ': form options not distinct: ' + labels);
        if (!PRON.test(f.subj)) bad.push(id + ': form subject is not pronouns: ' + f.subj);
        if (labels[q.answer] !== raw.grammar[f.gi].table[f.ri][f.c].trim()) bad.push(id + ': form answer is not the table cell');
        if (!I.spoken(q.sayAfter) || /[/()]/.test(q.sayAfter)) bad.push(id + ': form read aloud badly: ' + q.sayAfter);
      }
      // a dialogue line said on its own is in its speaker's voice (Speech.say picks a voice per sentence by this hash)
      const voice = (x) => { let h = 0; for (let i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) >>> 0; return h % 2 ? 'f' : 'm'; };
      S.filter((s) => s.src === 'd' && (s.dict || s.build || s.mean)).forEach((s) => { if (s.who && I.genderOf(s.who) !== voice(s.it)) bad.push(id + ': dialogue line in the wrong voice: ' + s.who + ': ' + s.it); });
      window.__dlg = (window.__dlg || 0) + S.filter((s) => s.src === 'd' && (s.dict || s.build || s.mean)).length;
      // floors, so a unit never runs short of sentences
      if (S.filter((s) => s.dict).length < 20) bad.push(id + ': fewer than 20 dictation sentences');
      if (S.filter((s) => s.build).length < 8) bad.push(id + ': fewer than 8 word-order sentences');
    }
    if (window.__dlg < 100) bad.push('only ' + window.__dlg + ' dialogue lines pass the voice rule');
    return bad;
  }));

  // a week (p1, dictation, shadowing, p2, check) deals nothing twice; round lengths; the record stays small and survives damage
  errs.push(...await p.evaluate(() => {
    const I = ITALIANO, S = I.Store, bad = [], R = I.Rounds;
    I.Deal.seed = () => 7;
    const keyOf = (it) => it.key ? it.key.p + it.key.i : null;
    for (const raw of I.allUnits()) {
      const u = I.loc(raw), id = raw.id;
      if (S.s.deal) delete S.s.deal[id]; delete S.s.units[id]; // only this unit's record: the others stay, so the size and pruning checks below mean something
      const p1 = R.p1(u), dt = R.dictation(u), sh = R.shadow(u), p2 = R.p2(u), q = R.quiz(u);
      if (p1.length !== 17 || p2.length !== 20 || q.length !== 16 || dt.length !== 6 || sh.length !== 6) bad.push(id + ': round lengths ' + [p1.length, p2.length, q.length, dt.length, sh.length]);
      const own = [].concat(p1, dt, sh, p2, q).filter((it) => it.key && it.key.u === id), seen = {};
      p1[0].pairs.forEach((pr) => { const i = raw.vocab.findIndex((v) => v[0] === pr[0]); seen["v" + i] = (seen["v" + i] || 0) + 1; });
      own.forEach((it) => { seen[keyOf(it)] = (seen[keyOf(it)] || 0) + 1; });
      const twice = Object.keys(seen).filter((k) => seen[k] > 1), allowed = Math.max(0, 21 - raw.vocab.length);
      if (twice.filter((k) => k[0] !== "v").length || twice.length > allowed) bad.push(id + ': dealt twice in one week: ' + twice);
      if ([p1, p2, q].some((r) => new Set(r.filter((it) => it.key).map((it) => it.key.u + keyOf(it))).size !== r.filter((it) => it.key).length)) bad.push(id + ': an item twice in one round');
      if (own.some((it) => it.again)) bad.push(id + ': a first week should have no "missed earlier" items');
    }
    // 42 units dealt from: 12 records are kept, and they stay small
    if (Object.keys(S.s.deal).length !== 12) bad.push('deal record should keep exactly 12 units, has ' + Object.keys(S.s.deal).length);
    if (JSON.stringify(S.s.deal).length > 3072) bad.push('deal record too big: ' + JSON.stringify(S.s.deal).length);
    window.__dealSize = JSON.stringify(S.s.deal).length;
    // a new cycle: once a pool is used up it starts again in a new order; one round never holds an item twice
    delete S.s.deal;
    const first = I.Deal.take('a1-01', 'd', 5, 3).map((x) => x.i); I.Deal.commit();
    const second = I.Deal.take('a1-01', 'd', 5, 3).map((x) => x.i); I.Deal.commit();
    if (new Set(second).size !== 3 || new Set(first.concat(second)).size !== 5 || second.filter((i) => first.includes(i)).length !== 1) bad.push('cycle: expected the two left, then one from the new cycle: ' + first + ' / ' + second);
    if (S.s.deal['a1-01'].d[0] !== 1) bad.push('cycle: the pool should be in its second cycle: ' + JSON.stringify(S.s.deal['a1-01'].d));
    const one = I.Deal.take('a1-01', 'd', 5, 9).map((x) => x.i); I.Deal.commit();
    if (one.length !== 5 || new Set(one).size !== 5) bad.push('cycle: asking for more than a pool holds gives each item once: ' + one);
    // records dated in the future (a wrong clock, a damaged copy) cannot crowd out real decks
    delete S.s.deal;
    R.dictation(I.loc(I.unitById('a1-02')));
    I.allUnits().slice(20, 32).forEach((u) => { S.s.deal[u.id] = { k: 1, t: I.dayNum() + 1000, d: [0, 1] }; });
    R.dictation(I.loc(I.unitById('a1-03')));
    if (!S.s.deal['a1-02'] || !S.s.deal['a1-03']) bad.push('future-dated records pushed out a real deck: ' + Object.keys(S.s.deal));
    // misses listed twice (a damaged copy) still come back once
    S.s.deal = { 'a1-05': { k: 7, m: { d: [3, 3, 9, 9] }, d: [0].concat(new Array(5000).fill(0)) } }; S.s.units['a1-05'] = { q: 40 };
    const twice = R.quiz(I.loc(I.unitById('a1-05')));
    if (twice.filter((it) => it.key && it.key.p === 'd' && it.key.i === 3).length !== 1) bad.push('a miss listed twice came back twice');
    if (S.s.deal['a1-05'].d.length > 1 + ((I.unitById('a1-05').drills.length + 31) >> 5)) bad.push('an overlong mask was kept: ' + S.s.deal['a1-05'].d.length);
    delete S.s.units['a1-05'];
    // misses come back in a retake, labelled
    const u = I.loc(I.unitById('a1-05'));
    delete S.s.deal; R.p1(u);
    I.Deal.note({ u: 'a1-05', p: 'd', i: 3 }, false); I.Deal.note({ u: 'a1-05', p: 'd', i: 9 }, false);
    S.s.units['a1-05'] = { q: 40 };
    const re = R.quiz(u).filter((it) => it.again);
    if (re.length !== 2 || !re.every((it) => it.key.p === 'd' && [3, 9].includes(it.key.i))) bad.push('a retake should bring back the two missed drills: ' + JSON.stringify(re.map((it) => it.key)));
    I.Deal.note({ u: 'a1-05', p: 'd', i: 3 }, true);
    if (JSON.stringify(I.Deal.missed('a1-05', 'd')) !== '[9]') bad.push('a right answer should clear a miss: ' + JSON.stringify(I.Deal.missed('a1-05', 'd')));
    // damaged or missing records
    for (const junk of [undefined, null, 5, 'x', [], { 'a1-05': 'x' }, { 'a1-05': { k: 'no', d: 'x', m: 4 } }, { 'a1-05': { k: 3, d: [1, -2, 'x'], v: [], s: [0, 1.5], m: { d: 'x', s: [1, 'y'] } } }]) {
      S.s.deal = junk;
      try { const r = R.p1(u).concat(R.p2(u), R.quiz(u)); if (r.length !== 53) bad.push('damaged record ' + JSON.stringify(junk) + ': rounds of ' + r.length); I.Deal.note({ u: 'a1-05', p: 'd', i: 1 }, false); }
      catch (e) { bad.push('damaged record ' + JSON.stringify(junk) + ' threw ' + e.message); }
    }
    // the labs and mixed practice never touch a unit's deck, and hold no item twice
    delete S.s.deal; S.s.units = { 'a1-02': { w: 1, d: 1 }, 'a1-03': { w: 1 } };
    const units = ['a1-02', 'a1-03'].map((x) => I.loc(I.unitById(x)));
    const lab = R.lab('dictation', units, 8), mix = R.mixed(units, 15);
    if (lab.length !== 8 || new Set(lab.map((it) => it.key.u + it.key.i)).size !== 8) bad.push('lab: ' + lab.length + ' items, or repeats');
    if (mix.length !== 15 || new Set(mix.map((it) => it.key.u + it.key.p + it.key.i)).size !== 15) bad.push('mixed: ' + mix.length + ' items, or repeats');
    if (lab.some((it) => it.key.u === 'a1-03' && I.Pool.sentences(I.unitById('a1-03'))[it.key.i].src === 'd')) bad.push('lab: dialogue lines before the dialogue was met');
    if (S.s.deal && Object.keys(S.s.deal).length) bad.push('the labs and mixed practice changed the units\' decks');
    S.s.units = {}; delete S.s.deal; S.save();
    return bad;
  }));

  // practice in other weeks never throws away the deck of the week in progress: misses answered in mixed practice and the
  // dictation lab, in eight other units, on a later day
  errs.push(...await p.evaluate(async () => {
    const I = ITALIANO, S = I.Store, R = I.Rounds, bad = [], real = I.dayNum, loc = (id) => I.loc(I.unitById(id));
    const miss = (it) => { const host = document.createElement('div'); document.body.append(host); const r = I.run(host, [it], { quiet: true });
      if (it.type === 'choice') host.querySelectorAll('.opt')[(it.answer + 1) % it.options.length].click();
      else { host.querySelector('input.answer').value = 'zzz'; host.querySelector('.q .btn.primary').click(); }
      r.stop(); host.remove(); };
    delete S.s.deal; S.s.units = {};
    I.dayNum = () => real() - 1; R.p1(loc('a2-03')); I.dayNum = real;
    const others = ['a1-01', 'a1-02', 'a1-03', 'a1-04', 'a1-05', 'a1-06', 'a1-07', 'a1-08'];
    others.forEach((id, n) => miss(n % 2 ? R.lab('dictation', [loc(id)], 1)[0] : R.mixed([loc(id)], 15).find((x) => x.type === 'choice')));
    if (!S.s.deal['a2-03'] || !S.s.deal['a2-03'].v) bad.push('misses in other units threw away the week in progress: ' + Object.keys(S.s.deal));
    others.forEach((id) => { if (!['d', 'v', 's', 'f'].some((p) => I.Deal.missed(id, p).length)) bad.push('a miss in ' + id + ' was dropped at once'); });
    // twelve decks dealt today: a miss in a thirteenth unit does not push any of them out
    delete S.s.deal;
    const twelve = I.allUnits().slice(10, 22).map((u) => u.id);
    twelve.forEach((id) => R.dictation(loc(id)));
    miss(R.mixed([loc('b2-09')], 15).find((x) => x.type === 'choice'));
    if (twelve.some((id) => !S.s.deal[id] || !S.s.deal[id].s)) bad.push('a miss elsewhere pushed out a deck: ' + Object.keys(S.s.deal));
    delete S.s.deal; S.save();
    return bad;
  }));

  // word order: the right words in another order are shown, not marked wrong, and not scored
  await p.goto(base + '#path'); await p.waitForTimeout(150);
  const order = async (sel, exact) => {
    const words = await p.evaluate(() => window.__b.it.replace(/[.!?]+$/, '').split(/\s+/));
    for (const w of exact ? words : words.slice().reverse()) await p.click(sel + ' .bank .tile:text-is("' + w + '")');
    await p.click(sel + ' .q .btn.primary'); await p.waitForTimeout(80);
  };
  await p.evaluate(() => {
    const I = ITALIANO, raw = I.unitById('a1-06'), s = I.Pool.sentences(raw).find((x) => x.build && x.src === 'p' && new Set(x.it.replace(/[.!?]+$/, '').split(/\s+/)).size === x.it.replace(/[.!?]+$/, '').split(/\s+/).length && x.n >= 4);
    window.__b = I.Q.build(I.loc(raw), [s.it, s.en]);
    const d = raw.drills[0], drill = I.Q.drill(I.loc(raw), d);
    const host = document.getElementById('main'); host.textContent = ''; host.id = 'main';
    window.__res = null; I.run(host, [window.__b, drill], { quiet: true, retry: true, onFinish: (r) => { window.__res = r; } });
  });
  await order('#main');
  const shown = await p.evaluate(() => ({ cls: document.querySelector('.rfoot').className, text: document.querySelector('.rfoot').innerText }));
  if (!/even/.test(shown.cls) || !/Another order can also be right/.test(shown.text)) errs.push('word order in another order should be shown, not marked: ' + JSON.stringify(shown));
  await p.click('.rfoot.show .btn.primary'); await p.waitForTimeout(80);
  await p.evaluate(() => { const it = document.querySelectorAll('.opt'); const right = [...it].find((b) => b.textContent.slice(1) === ITALIANO.unitById('a1-06').drills[0].a); right.click(); });
  await p.click('.rfoot.show .btn.primary'); await p.waitForTimeout(80);
  // with retry the passed item comes back once at the end; another order again is shown again, and the round ends
  if ((await p.textContent('.rcount')) !== '3 / 3' || !(await p.$('.pill.warn'))) errs.push('a passed word-order item should come back once with retry: ' + await p.textContent('.rcount'));
  await order('#main');
  if (!/even/.test(await p.getAttribute('.rfoot', 'class'))) errs.push('a second other order should be shown, unscored');
  await p.click('.rfoot.show .btn.primary'); await p.waitForTimeout(80);
  const res = await p.evaluate(() => window.__res);
  if (!res || res.total !== 1 || res.right !== 1 || res.pct !== 100) errs.push('an unscored answer must leave the score alone: ' + JSON.stringify(res));
  // the exact order the second time is shown as right, still unscored; a round with nothing scored gives no mark and no XP
  await p.evaluate(() => { const host = document.getElementById('main'); host.textContent = ''; window.__res = null; window.__xp = ITALIANO.Store.s.xp;
    ITALIANO.run(host, [window.__b], { quiet: true, retry: true, onFinish: (r) => { window.__res = r; } }); });
  await order('#main'); await p.click('.rfoot.show .btn.primary'); await p.waitForTimeout(80);
  await order('#main', true);
  if (!/good/.test(await p.getAttribute('.rfoot', 'class'))) errs.push('the exact order on the second try should be shown as right');
  await p.click('.rfoot.show .btn.primary'); await p.waitForTimeout(80);
  const un = await p.evaluate(() => [window.__res, ITALIANO.Store.s.xp - window.__xp]);
  if (!un[0] || un[0].pct !== null || un[0].total !== 0 || un[0].xp !== 0 || un[1] !== 0) errs.push('nothing scored must mean no mark and no XP: ' + JSON.stringify(un));
  await p.evaluate(() => { const host = document.getElementById('main'); host.textContent = ''; ITALIANO.run(host, [window.__b], { title: 'test' }); });
  await order('#main'); await p.click('.rfoot.show .btn.primary'); await p.waitForTimeout(80);
  const screen = await p.textContent('.result');
  if (/100/.test(screen) || !/\+0 XP/.test(screen)) errs.push('the result screen of an unscored round: ' + screen);
  // and a weekly check where nothing was scored does not complete the week
  await p.goto(base + '#a1-06-q'); await p.waitForTimeout(150);
  await p.evaluate(() => { const I = ITALIANO; window.__quiz = I.Rounds.quiz; I.Rounds.quiz = () => [window.__b]; });
  await p.click('.intro .btn.primary'); await p.waitForTimeout(100);
  await order('.stage');
  await p.click('.rfoot.show .btn.primary'); await p.waitForTimeout(150);
  const wk = await p.evaluate(() => { const I = ITALIANO; I.Rounds.quiz = window.__quiz; const r = [I.Store.unit('a1-06').q, I.Store.isDone('a1-06')]; I.Store.reset(); return r; });
  if (wk[0] >= 70 || wk[1]) errs.push('a check with nothing scored completed the week: ' + JSON.stringify(wk));

  // one question of each new type, answered in every interface language
  for (const code of ['en', 'ru', 'he']) {
    await p.evaluate((c) => { ITALIANO.Store.setPref('lang', c); ITALIANO.applyLanguage(); }, code);
    await p.goto(base + '#path'); await p.waitForTimeout(150);
    await p.evaluate(() => {
      const I = ITALIANO, raw = I.unitById('a1-08'), u = I.loc(raw), S = I.Pool.sentences(raw);
      const items = [I.Q.meaning(u, S.find((s) => s.mean)), I.Q.cloze(u, S.find((s) => s.cloze)), I.Q.form(u, I.Pool.forms(raw)[0])];
      items[1].again = true;
      const host = document.getElementById('main'); host.textContent = '';
      window.__run = I.run(host, items, { retry: true, title: 'test' });
    });
    for (let k = 0; k < 6; k++) {
      await p.waitForTimeout(80);
      if (await p.$('.result')) break;
      const cont = await p.$('.rfoot.show .btn.primary'); if (cont) { await cont.click(); continue; }
      if (k === 0) await p.screenshot({ path: OUT + 'meaning-' + code + '.png' });
      if (k === 2 && code === 'en' && !(await p.$('.pill.warn'))) errs.push('the "missed earlier" pill is not shown');
      const opts = await p.$$('.opt:not(:disabled)'); if (opts.length) await opts[opts.length - 1].click();
    }
    const asks = await p.evaluate(() => [ITALIANO.t('Listen. What does the sentence mean?'), ITALIANO.t('Complete the sentence so that it means what is written under it'), ITALIANO.t("Another order can also be right. The course's sentence:"), ITALIANO.t('Choose the right form'), ITALIANO.t('You missed this one earlier')]);
    const script = { en: /[a-z]/, ru: /[Ѐ-ӿ]/, he: /[֐-׿]/ }[code];
    if (!asks.every((a) => script.test(a))) errs.push(code + ': new strings not translated: ' + asks);
  }
  await p.evaluate(() => { ITALIANO.Store.setPref('lang', 'en'); ITALIANO.applyLanguage(); ITALIANO.Store.reset(); });

  // a phone-sized screen: a long word-order sentence and a cloze fit without sideways scrolling
  await p.setViewportSize({ width: 380, height: 760 });
  await p.goto(base + '#path'); await p.waitForTimeout(150);
  for (const [name, make] of [['build', 'b'], ['cloze', 'c']]) {
    await p.evaluate((m) => {
      const I = ITALIANO, all = I.allUnits().flatMap((r) => I.Pool.sentences(r).map((s) => [r, s]));
      const [r, s] = m === 'b' ? all.filter(([, s]) => s.build).sort((x, y) => y[1].it.length - x[1].it.length)[0] : all.filter(([, s]) => s.cloze).sort((x, y) => y[1].it.length - x[1].it.length)[0];
      const u = I.loc(r), item = m === 'b' ? I.Q.build(u, [s.it, s.en]) : I.Q.cloze(u, s);
      const host = document.getElementById('main'); host.textContent = '';
      I.run(host, [item], {});
    }, make);
    await p.waitForTimeout(150);
    await p.screenshot({ path: OUT + 'phone-' + name + '.png', fullPage: true });
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) errs.push('phone: the ' + name + ' question scrolls sideways by ' + over + 'px');
  }
  console.log('ERRORS', errs.slice(0, 20));
  await b.close();
})();
