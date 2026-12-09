// Grammar tables: the speaker button reads only the Italian cells of a row, never an English one, and the active
// language pack changes neither what is spoken nor which cells are Italian. Also: what is handed to the voice.
const { chromium } = require('playwright');
(async () => {
  const errs = [];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  await p.goto(base); await p.waitForTimeout(800);

  // 1. Every row of every table, in every language.
  const res = await p.evaluate(() => {
    const I = ITALIANO, bad = [], seen = { rows: 0, spoken: 0, silent: 0 };
    const packs = {}; I.languages().forEach((l) => { packs[l.code] = l; });
    for (const code of ['en', 'ru', 'he']) {
      I.Store.s.prefs.lang = code;
      for (const u of I.allUnits()) {
        const loc = I.loc(u);
        u.grammar.forEach((g, gi) => {
          if (!g.table) return;
          const lg = loc.grammar[gi], raw = code === 'en' ? null : ((packs[code].units[u.id] || {}).grammar || [])[gi];
          g.table.forEach((r, ri) => {
            const k = I.cellKinds(g, ri), id = u.id + ' g' + gi + ' row ' + ri + ' [' + code + ']';
            const say = I.tableSay(g, ri), heading = g.thead && ri === 0;
            if (code === 'en') { seen.rows++; if (say) seen.spoken++; else seen.silent++; }
            if (!g.tcols) bad.push(id + ': table has no tcols');
            if (/[\/+→=()]/.test(say) || /-(\s|$)/.test(say) || /^\d+\s+\p{L}/u.test(say) || /(^|[^.])[.!?],/.test(say)) bad.push(id + ': spoken text has something the voice would read or stumble on: ' + say);
            if (heading && say) bad.push(id + ': a heading row is spoken');
            if (I.tableSay(lg, ri) !== say) bad.push(id + ': spoken text changes with the pack: ' + I.tableSay(lg, ri));
            if (I.cellKinds(lg, ri) !== k) bad.push(id + ': cell kinds change with the pack');
            r.forEach((c, j) => {
              const translatable = k[j] === 'e' || k[j] === 'm';
              if (!translatable && lg.table[ri][j] !== c) bad.push(id + ': pack altered a cell that is not English: ' + c);
              // What the pack translators actually changed must never be spoken or styled as Italian.
              if (raw && raw.table && raw.table[ri] && !translatable && raw.table[ri][j] !== c) bad.push(id + ': the ' + code + ' pack translates a cell marked as Italian or neither: ' + c);
              // An English cell the pack leaves as it is was probably mis-marked (heading cells that are Italian are marked i).
              if (raw && raw.table && raw.table[ri] && translatable && !heading && c.trim() && raw.table[ri][j] === c) bad.push(id + ': the ' + code + ' pack leaves an English cell untranslated: ' + c);
              if (translatable && c.trim() && !(k[j] === 'm') && say.split(', ').includes(c)) bad.push(id + ': an English cell is spoken: ' + c);
            });
          });
        });
      }
    }
    I.Store.s.prefs.lang = 'en';
    return { bad, seen };
  });
  if (res.seen.rows !== 720) errs.push('expected 720 table rows, saw ' + res.seen.rows);
  res.bad.slice(0, 15).forEach((m) => errs.push(m));
  if (res.bad.length > 15) errs.push('... and ' + (res.bad.length - 15) + ' more');

  // 2. The one place that turns display text into spoken text. Prose passes through; table cells get more cleaning.
  const out = await p.evaluate(() => {
    const I = ITALIANO;
    const prose = ['Nato il 12/05/1990.', 'Va a 130 km/h.', '2 + 2 = 4', '18+', 'pre- e post-vendita', 'Marco (Milano), Anna (Roma)', 'https://www.esempio.it/corsi/a1', 'ex-marito', 'Mah... non lo so.', 'Sabato... che giorno è?', '«Dove abiti?» Mi ha chiesto dove abitassi.', '«Mah...» disse.', 'Disse «Ciao!» e uscì.', 'Titolo\n\nC\'era una volta.', 'Cara Giulia,\nun abbraccio\nSara', '3 - 1 = 2', '1 / 2', 'il 3 - 4 maggio'];
    const cleaned = [['lui / lei è', 'lui, lei è'], ['parliamo! / parlate!', 'parliamo! parlate!'], ['non ... mai', 'non, mai'], ['«Sono stanca.» → Anna ha detto che era stanca.', '«Sono stanca». Anna ha detto che era stanca.'], ['Grazie! - Prego!', 'Grazie! Prego!'], ['Ho detto: - No.', 'Ho detto: No.'], ['A - B', 'A, B'], ['Mi dica. / Desidera?', 'Mi dica. Desidera?'], ['→ Ciao', 'Ciao'], ['«Sono stanca.» Anna ha detto che era stanca.', '«Sono stanca». Anna ha detto che era stanca.'], ['Ha detto: «Non voglio avere rimpianti.»', 'Ha detto: «Non voglio avere rimpianti».'], ['«Sono stanca.» → Anna ha detto che era stanca.', '«Sono stanca». Anna ha detto che era stanca.'], ['Ha detto «sì.»,', 'Ha detto «sì»,'], ['Ha detto «sì.».', 'Ha detto «sì».'], ['Titolo \n\n lui / lei', 'Titolo\n\nlui, lei']];
    const tab = (rows, tcols, thead) => rows.map((_, ri) => I.tableSay({ table: rows, tcols, thead }, ri));
    return {
      prose: prose.map((t) => [t, I.spoken(t)]), cleaned: cleaned.map(([a, w]) => [a, I.spoken(a), w]),
      conj: tab([['io', 'sono', 'I am'], ['io', 'prendo', 'dormo'], ['mi', 'me', 'Mi aspetti?'], ['di + il', 'del', 'del pane'], ['lui / lei / Lei', 'è', 'he is']], ['sie', 'sii', 'iei', 'iii', 'sie']),
      eq: tab([['Finita la riunione, siamo usciti.', '= Dopo che la riunione è finita'], ['Una volta presa la decisione.', '= Once the decision has been made']], ['ii', 'ie']),
      num: tab([['0 zero', '1 uno', '2 due']], 'iii'),
      mixed: tab([['bene (adverb)', 'meglio', 'better'], ["l' (masculine)", 'gli', "l'albergo, gli alberghi"], ['partito/a', 'andr-', '(m.)']], ['mie', 'mii', 'i-i']),
      misc: tab([['presente', 'imperfetto', '«Sono stanco.» → Ha detto che era stanco.'], ['(così) ... come', 'as ... as'], ['«Hai fame?»', 'Mi ha chiesto se avessi fame.'], ['3 volte', '3rd']], ['iii', 'ie', 'ii', 'ie']),
      head: tab([['Expression', 'Meaning'], ['pensarci', 'to think']], 'ie', true),
      kinds: I.cellKinds({ table: [['a', 'b']], tcols: 'sm' }, 0),
    };
  });
  out.prose.forEach(([a, b]) => { if (a !== b) errs.push('prose must pass through spoken() unchanged: ' + JSON.stringify(a) + ' became ' + JSON.stringify(b)); });
  out.cleaned.forEach(([a, got, want]) => { if (got !== want) errs.push('spoken(' + JSON.stringify(a) + ') is ' + JSON.stringify(got) + ', wanted ' + JSON.stringify(want)); });
  const eqs = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) errs.push(name + ': ' + JSON.stringify(got) + ', wanted ' + JSON.stringify(want)); };
  eqs('conjugation rows', out.conj, ['io sono', 'io prendo, dormo', 'mi, Mi aspetti?', 'del, del pane', 'lui, lei, Lei è']);
  eqs('= rows', out.eq, ['Finita la riunione, siamo usciti. Dopo che la riunione è finita', 'Una volta presa la decisione.']);
  eqs('number row', out.num, ['zero, uno, due']);
  eqs('mixed and stem cells', out.mixed, ['bene, meglio', "l', gli, l'albergo, gli alberghi", 'partito']);
  eqs('bracket and quote rows', out.misc, ['presente, imperfetto, «Sono stanco». Ha detto che era stanco.', 'così, come', '«Hai fame?» Mi ha chiesto se avessi fame.', 'volte']);
  eqs('heading row', out.head, ['', 'pensarci']);
  eqs('cell kinds', out.kinds, 'sm');

  // 3. A line that cleans to nothing is not sent to the voice, and the others keep their numbers for highlighting.
  const sent = await p.evaluate(async () => {
    const S = ITALIANO.Speech; S.remote = { voice: true, listen: false }; S.ttsOff = false;
    let got = null, marked = [];
    S.sayRemote = async (lines, rate, opts) => { got = lines.map((l) => l.text); lines.forEach((l, i) => opts.onLine && opts.onLine(i)); return true; };
    await S.say([{ text: 'Ciao!' }, { text: ' → ' }, { text: 'lui / lei' }, { text: 'Titolo\n\nC\'era' }], { onLine: (i) => marked.push(i) });
    const none = await S.say(' → ');
    return { got, marked, none };
  });
  eqs('lines sent to the voice', sent.got, ['Ciao!', 'lui, lei', 'Titolo\n\nC\'era']);
  eqs('lines highlighted', sent.marked, [0, 2, 3]);
  if (sent.none !== false) errs.push('a text with nothing to say should not be spoken');

  // 4. The real button, in each language: it speaks the Italian cells and nothing else, whatever the pack shows.
  // [page, an Italian cell that identifies the row, what must be spoken, Italian cells shown in serif]
  const cases = [
    ['a2-06-g', 'Mi presti la macchina?', 'mi, Mi presti la macchina?', 'mi|Mi presti la macchina?'],
    ['a2-03-g', 'Ogni estate andavamo al mare.', 'Ogni estate andavamo al mare.', 'Ogni estate andavamo al mare.'],
    ['b2-09-g', 'Ci penso io.', 'pensarci, Ci penso io.', 'pensarci|Ci penso io.'],
    ['a1-01-g', 'sono', 'io sono', 'io|sono'],
  ];
  for (const code of ['en', 'ru', 'he']) {
    await p.goto(base + '#options'); await p.waitForTimeout(200);
    await p.selectOption('#opt-lang', code); await p.waitForTimeout(300);
    for (const [hash, key, want, serif] of cases) {
      await p.goto(base + '#' + hash); await p.waitForTimeout(400);
      const got = await p.evaluate((key) => {
        let said = null; ITALIANO.Speech.say = (t) => { said = t; return Promise.resolve(true); };
        const row = [...document.querySelectorAll('table.gt tr')].find((r) => [...r.querySelectorAll('td')].some((td) => td.textContent === key));
        if (!row) return null;
        const btn = row.querySelector('.tsay button'); if (btn) btn.click();
        return { said, serif: [...row.querySelectorAll('td.it')].map((td) => td.textContent).join('|') };
      }, key);
      if (!got) errs.push(code + ' ' + hash + ': row with ' + key + ' not found');
      else {
        if (got.said !== want) errs.push(code + ' ' + hash + ': row speaks ' + JSON.stringify(got.said) + ', wanted ' + JSON.stringify(want));
        if (got.serif !== serif) errs.push(code + ' ' + hash + ': serif cells are ' + JSON.stringify(got.serif) + ', wanted ' + JSON.stringify(serif));
      }
    }
  }
  // A row with no Italian cell has no button (the heading row of a table).
  await p.goto(base + '#options'); await p.waitForTimeout(200); await p.selectOption('#opt-lang', 'en'); await p.waitForTimeout(300);
  await p.goto(base + '#b2-09-g'); await p.waitForTimeout(400);
  const head = await p.evaluate(() => { const r = [...document.querySelectorAll('table.gt tr')].find((x) => x.textContent.startsWith('Expression')); return r ? !!r.querySelector('.tsay button') : null; });
  if (head !== false) errs.push('a heading row should have no speaker button (got ' + head + ')');
  await b.close();
  console.log('rows ' + res.seen.rows + ', with a button ' + res.seen.spoken + ', without ' + res.seen.silent);
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(['CRASH ' + (e.stack || e)])); process.exit(0); });
