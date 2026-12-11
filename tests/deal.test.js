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
      const u = I.loc(raw), S = I.Pool.sentences(raw), F = I.Pool.forms(raw).concat(I.Pool.pairs(raw)), id = raw.id;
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
      // the pairs items have their own deck (fp), so a table added later never moves the forms' indices (saved progress)
      if (I.Pool.forms(raw).some((f) => f.pair) || I.Pool.pairs(raw).some((f) => !f.pair)) bad.push(id + ': a pairs item among the forms, or a form among the pairs');
      for (const f of F) {
        const q = I.Q.form(u, f), labels = q.options.map((o) => o.label), g = raw.grammar[f.gi];
        if (new Set(labels).size !== labels.length || labels.length !== 3) bad.push(id + ': form options not distinct: ' + labels);
        if (!I.spoken(q.sayAfter) || /[/()]/.test(q.sayAfter)) bad.push(id + ': form read aloud badly: ' + q.sayAfter);
        const typed = I.Q.form(u, f, 'type');
        if (f.pair) {
          const clean = (c) => c.replace(/\s*\([^)]*\)/g, '').trim(), col = (k) => g.table.map((r) => clean(r[k]));
          if (labels[q.answer] !== f.form || clean(g.table[f.ri][1 - f.dir]) !== f.form || clean(g.table[f.ri][f.dir]) !== f.from) bad.push(id + ': pair answer is not the table cell: ' + f.from + ' / ' + f.form);
          if (col(f.dir).filter((x) => x === f.from).length !== 1) bad.push(id + ': pair prompt is in two rows, so two answers: ' + f.from);
          if (typed.type !== 'type' || typed.grade(f.form) !== 'ok' || f.others.some((o) => typed.grade(o) !== 'wrong')) bad.push(id + ': typed pair grades its own answer or another row wrongly: ' + f.from);
          continue;
        }
        if (!PRON.test(f.subj)) bad.push(id + ': form subject is not pronouns: ' + f.subj);
        if (labels[q.answer] !== g.table[f.ri][f.c].trim()) bad.push(id + ': form answer is not the table cell');
        if (f.verb !== (Array.isArray(g.verb) ? g.verb[f.c - 1] || null : null)) bad.push(id + ': form infinitive is not its column\'s verb: ' + f.form);
        if (f.verb && (typed.type !== 'type' || typed.grade(f.form) !== 'ok' || !typed.prompt.includes('(' + f.verb + ')') || !typed.sub || f.others.some((o) => typed.grade(o) !== 'wrong'))) bad.push(id + ': typed form wrong: ' + typed.prompt + ' ' + f.form);
        if (!f.verb && typed.type !== 'choice') bad.push(id + ': a form without its infinitive was typed: ' + f.form);
        if (f.who) {
          const w = I.Q.form(u, f, 'who'), same = g.table.filter((r, ri) => ri !== f.ri && String(r[f.c]).trim() === f.form);
          if (w.options[w.answer].label !== f.subj || same.length || w.options.filter((o) => o.label === f.subj).length !== 1 || new Set(w.options.map((o) => o.label)).size !== 3) bad.push(id + ': "who?" for ' + f.form + ' has not exactly one right person');
        }
      }
      // typed drills: the answer is right, every wrong option is wrong (not "an accent slip"), `also` is right
      raw.drills.forEach((d, i) => {
        const q = I.Q.drill(u, u.drills[i], true);
        if (I.Pool.typedDrill(d) !== (q.type === 'type')) bad.push(id + ': drill ' + i + ' typed when it may not be, or not when it may');
        if (q.type !== 'type') return;
        if (q.grade(d.a) !== 'ok' || q.grade(' ' + d.a.toUpperCase() + ' ') !== 'ok') bad.push(id + ': typed drill does not accept its answer: ' + d.q);
        d.options.filter((o) => o !== d.a).forEach((o) => { if (q.grade(o) !== 'wrong') bad.push(id + ': typed drill accepts a wrong option: ' + d.q + ' / ' + o); });
        (d.also || []).forEach((o) => { if (q.grade(o) !== 'alt') bad.push(id + ': typed drill does not accept its also: ' + o); });
        if (d.base && !q.prompt.includes('(' + d.base + ')')) bad.push(id + ': typed drill without its base form: ' + d.q);
      });
      // missing letters: the pattern is the word with some letters hidden, at least two shown; the word (with or without the article) is right
      raw.vocab.forEach((v, i) => {
        const L = I.Pool.letters(v); if (!L) return;
        const ok = L.pattern.length === L.word.length && [...L.pattern].every((c, k) => c === '_' || c === L.word[k]) && L.hidden === (L.pattern.match(/_/g) || []).length && L.hidden >= 1 && L.word.length - L.hidden >= 2;
        if (!ok) bad.push(id + ': letters pattern does not fit its word: ' + L.pattern + ' / ' + L.word);
        if (!/^\p{Ll}+$/u.test(L.word) || /\s/.test(L.word)) bad.push(id + ': letters from a word that is not a single lower-case word: ' + v[0]);
        const q = I.Q.letters(u, i);
        if (q.grade(L.word) !== 'ok' || q.grade(v[0]) !== 'ok' || q.grade(L.pattern.replace(/_/g, 'x')) !== 'wrong') bad.push(id + ': letters grade wrong for ' + v[0]);
      });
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
      // a unit with In pratica material (the rebuilt A1) has a check of twenty, with at most six typed (tests/pratica.test.js)
      const pr = !!(raw.pratica || (raw.realia && raw.realia.length) || (raw.listen && raw.listen.length)), QN = pr ? 20 : 16, QT = pr ? 6 : 5;
      if (p1.length !== 17 || p2.length !== 20 || q.length !== QN || dt.length !== 6 || sh.length !== 6) bad.push(id + ': round lengths ' + [p1.length, p2.length, q.length, dt.length, sh.length]);
      const own = [].concat(p1, dt, sh, p2, q).filter((it) => it.key && it.key.u === id), seen = {};
      p1[0].pairs.forEach((pr) => { const i = raw.vocab.findIndex((v) => v[0] === pr[0]); seen["v" + i] = (seen["v" + i] || 0) + 1; });
      own.forEach((it) => { seen[keyOf(it)] = (seen[keyOf(it)] || 0) + 1; });
      const twice = Object.keys(seen).filter((k) => seen[k] > 1), allowed = Math.max(0, 21 - raw.vocab.length);
      if (twice.filter((k) => k[0] !== "v").length || twice.length > allowed) bad.push(id + ': dealt twice in one week: ' + twice);
      if ([p1, p2, q].some((r) => new Set(r.filter((it) => it.key).map((it) => it.key.u + keyOf(it))).size !== r.filter((it) => it.key).length)) bad.push(id + ': an item twice in one round');
      if (own.some((it) => it.again)) bad.push(id + ': a first week should have no "missed earlier" items');
      // one deck, two modes: drills are chosen in p1; in p2 every drill that may be typed is, in the check at most two;
      // the check holds at most five typed questions (a third), and a typed round types a form that can be typed
      const isD = (it) => it.key && it.key.p === 'd' && it.key.u === id, canT = (it) => I.Pool.typedDrill(raw.drills[it.key.i]);
      if (p1.filter(isD).some((it) => it.type !== 'choice')) bad.push(id + ': a drill typed in p1');
      if (p2.filter(isD).some((it) => (it.type === 'type') !== canT(it))) bad.push(id + ': p2 did not type a drill that may be typed (or typed one that may not)');
      if (q.filter(isD).filter((it) => it.type === 'type').length > 2 || q.filter(isD).some((it) => it.type === 'type' && !canT(it))) bad.push(id + ': the check typed too many drills, or one that may not be');
      if (q.filter((it) => it.type === 'type').length > QT) bad.push(id + ': more than ' + QT + ' typed questions in the check');
      // the check types its two and does not use up in choice mode drills p2 could type while ones that cannot be typed are left
      const dm = (S.s.deal[id] || {}).d || [0], dealtBit = (i) => ((dm[1 + (i >> 5)] || 0) >>> (i & 31)) & 1;
      if (q.filter(isD).some((it) => it.type === 'choice' && canT(it)) && raw.drills.some((d, i) => !I.Pool.typedDrill(d) && !dealtBit(i))) bad.push(id + ': the check chose a drill that can be typed while untypeable ones were left');
      const FF = { f: I.Pool.forms(raw), fp: I.Pool.pairs(raw) }, isF = (it) => it.key && (it.key.p === 'f' || it.key.p === 'fp') && it.key.u === id;
      [p2, q].forEach((r) => r.filter(isF).forEach((it) => { if ((it.type === 'type') !== I.Pool.typable(FF[it.key.p][it.key.i])) bad.push(id + ': a typed round did not type a form that can be typed: ' + it.prompt); }));
      if (p1.filter(isF).some((it) => it.type !== 'choice')) bad.push(id + ': a form typed in p1');
      window.__typed = (window.__typed || 0) + p2.filter(isD).filter((it) => it.type === 'type').length + q.filter((it) => it.type === 'type' && (isD(it) || isF(it) || it.letters)).length;
      window.__lettersSeen = (window.__lettersSeen || 0) + [p1, p2, q].flat().filter((it) => it.letters).length;
    }
    if (window.__typed < 100 || window.__lettersSeen < 80) bad.push('too few typed items across the course: ' + window.__typed + ' typed, ' + window.__lettersSeen + ' missing letters');
    // every unit of the course dealt from: 12 records are kept, and they stay small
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
    // a typed drill missed in p2 comes back in the next typed round, typed and labelled; a miss in a chosen round comes back typed too
    delete S.s.deal; S.s.units = {};
    const u6 = I.loc(I.unitById('a1-06')), typedIdx = I.unitById('a1-06').drills.map((d, i) => (I.Pool.typedDrill(d) ? i : -1)).filter((i) => i >= 0);
    const firstP2 = R.p2(u6).filter((it) => it.key && it.key.p === 'd' && it.type === 'type');
    if (!firstP2.length) bad.push('a1-06: p2 typed no drill');
    else {
      I.Deal.note(firstP2[0].key, false);
      const back = R.p2(u6).filter((it) => it.again && it.key.p === 'd' && it.key.i === firstP2[0].key.i);
      if (back.length !== 1 || back[0].type !== 'type') bad.push('a1-06: a typed miss did not come back typed: ' + JSON.stringify(back.map((x) => [x.type, x.key])));
    }
    // the two modes share one cycle: rounds of both kinds, one after another, bring every drill once before any comes back
    // (in the order dealt: a round shuffles its items); over two cycles a drill that may be typed meets both modes
    delete S.s.deal; S.s.units = {};
    const n6 = I.unitById('a1-06').drills.length, order = [], modes = {}, take = I.Deal.take;
    I.Deal.take = function (uid, p) { const got = take.apply(this, arguments); if (uid === 'a1-06' && p === 'd') order.push(...got.map((x) => x.i)); return got; };
    for (let k = 0; order.length < 2 * n6 && k < 40; k++) (k % 2 ? R.p2(u6) : R.p1(u6)).forEach((it) => { if (it.key && it.key.u === 'a1-06' && it.key.p === 'd') (modes[it.key.i] = modes[it.key.i] || new Set()).add(it.type); });
    I.Deal.take = take;
    // (items dealt in the round that ends a cycle also count for the next one, so later cycles are a little shorter)
    if (new Set(order.slice(0, n6)).size !== n6) bad.push('a1-06: a drill came back before every drill was dealt: ' + order);
    if (!typedIdx.some((i) => modes[i] && modes[i].has('type') && modes[i].has('choice'))) bad.push('a1-06: no drill was chosen in one round and typed in another');
    if (Object.keys(modes).some((i) => !typedIdx.includes(+i) && modes[i].has('type'))) bad.push('a1-06: a drill that may not be typed was typed');
    // damaged or missing records
    for (const junk of [undefined, null, 5, 'x', [], { 'a1-05': 'x' }, { 'a1-05': { k: 'no', d: 'x', m: 4 } }, { 'a1-05': { k: 3, d: [1, -2, 'x'], v: [], s: [0, 1.5], m: { d: 'x', s: [1, 'y'] } } }]) {
      S.s.deal = junk;
      try { const r = R.p1(u).concat(R.p2(u), R.quiz(u)); if (r.length !== 57) bad.push('damaged record ' + JSON.stringify(junk) + ': rounds of ' + r.length); I.Deal.note({ u: 'a1-05', p: 'd', i: 1 }, false); }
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

  // the written formats (decks tk and x): only a unit with formats gets them; p2 after p2 brings every eligible task and
  // mark once before any comes back; a miss comes back labelled in the next round; the generated sorts are sound
  errs.push(...await p.evaluate(() => {
    const I = ITALIANO, S = I.Store, R = I.Rounds, bad = [], raw = I.unitById('a2-04'), u = I.loc(raw);
    delete S.s.deal; S.s.units = {};
    for (const r of I.allUnits()) {
      if (r === raw || I.Pool.formats(r) && r.id.startsWith('a1-')) continue; // a2-04 and the rebuilt A1's units have formats
      const w = [].concat(R.p1(I.loc(r)), R.p2(I.loc(r)), R.quiz(I.loc(r)));
      if (w.some((it) => it.key && it.key.u === r.id && (it.key.p === 'tk' || it.key.p === 'x'))) bad.push(r.id + ': a unit without formats got one');
      if (I.Pool.formats(r)) bad.push(r.id + ': formats() is true for a unit without them');
    }
    delete S.s.deal;
    const week = [].concat(R.p1(u), R.p2(u), R.quiz(u)), mine = (p) => week.filter((it) => it.key && it.key.u === 'a2-04' && it.key.p === p);
    if (mine('tk').length < 3 || mine('x').length < 2) bad.push('a2-04: a week should hold three tasks and at least two marks: ' + mine('tk').length + ', ' + mine('x').length);
    if (week.filter((it) => it.type === 'passage').some((it) => !it.key)) bad.push('a2-04: a passage without its key');
    if (R.quiz(u).some((it) => it.type === 'passage')) bad.push('a2-04: a text with gaps in the weekly check');
    const T = raw.tasks, M = I.Pool.marks(raw);
    const deckRun = (p, can) => {
      delete S.s.deal; const order = [], n = (p === 'tk' ? T : M).map((x, i) => i).filter((i) => can(i)).length;
      for (let k = 0; k < 2 * n; k++) R.p2(u).forEach((it) => { if (it.key && it.key.u === 'a2-04' && it.key.p === p) order.push(it.key.i); });
      if (order.length !== 2 * n || new Set(order.slice(0, n)).size !== n || new Set(order.slice(n)).size !== n) bad.push('a2-04 ' + p + ': not every eligible item once before any came back: ' + order);
    };
    deckRun('tk', (i) => ['passage', 'transform', 'match'].includes(T[i].t));
    // "who says it" is eligible once the dialogue block has been opened (Store), so open it first
    S.s.units['a2-04'] = { d: 100 };
    deckRun('x', (i) => !!M[i] && (M[i].src === 'd' || M[i].rule === 'speaker'));
    S.s.units = {};
    // misses come back first, labelled
    for (const p of ['tk', 'x']) {
      delete S.s.deal;
      const it = R.p2(u).find((x) => x.key && x.key.p === p);
      I.Deal.note(it.key, false);
      const back = R.p2(u).filter((x) => x.again && x.key.p === p);
      if (back.length !== 1 || back[0].key.i !== it.key.i) bad.push('a2-04 ' + p + ': a miss did not come back labelled: ' + JSON.stringify(back.map((x) => x.key)));
      I.Deal.note(it.key, true);
      if (I.Deal.missed('a2-04', p).length) bad.push('a2-04 ' + p + ': a right answer did not clear the miss');
    }
    // the generated sorts, over the course: gender from the article (never l'), at least two a side; speaker lines are the speaker's
    for (const r of I.allUnits()) {
      const g = I.Pool.gender(r), sp = I.Pool.speaker(r);
      if (g) g.items.forEach(([w, b]) => { const v = r.vocab.find((x) => x[0].split(' ').pop() === w); if (!v || /^(la|le) /.test(v[0]) !== (b === 1)) bad.push(r.id + ': gender sort wrong for ' + w); });
      if (sp) sp.items.forEach(([line, b]) => { if (!r.dialogue.lines.some((l) => l[1] === line && l[0] === sp.bins[b])) bad.push(r.id + ': speaker sort wrong for ' + line); });
      [g, sp].filter(Boolean).forEach((x) => { if (x.items.length < 6 || [0, 1].some((b) => x.items.filter((y) => y[1] === b).length < 2)) bad.push(r.id + ': a generated sort out of bounds'); });
      window.__gen = (window.__gen || 0) + (g ? 1 : 0);
    }
    if (window.__gen < 10) bad.push('only ' + window.__gen + ' units give a gender sort');
    delete S.s.deal; S.s.units = {}; S.save();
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
    others.forEach((id) => { if (!['d', 'v', 's', 'f', 'fp', 'tk', 'x'].some((p) => I.Deal.missed(id, p).length)) bad.push('a miss in ' + id + ' was dropped at once'); });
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
