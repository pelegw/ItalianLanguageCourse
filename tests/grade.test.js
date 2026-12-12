// Typed answers: a truth table for ITALIANO.gradeForm (strict: gaps, verb forms, missing letters) and the change to
// ITALIANO.grade (a slip that makes another word the course uses is not forgiven). Every accent pair that is two words,
// apostrophes typed for accents, also, case, spaces, "l' amico".
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
  await p.goto((process.env.BASE || 'http://localhost:8765') + '/index.html'); await p.waitForTimeout(600);
  errs.push(...await p.evaluate(() => {
    const I = ITALIANO, bad = [];
    const F = [
      // [typed, answer, also, expected]
      ['sono', 'sono', null, 'ok'], ['Sono', 'sono', null, 'ok'], ['  sono  ', 'sono', null, 'ok'], ['sono.', 'sono', null, 'ok'], ['SONO!', 'sono', null, 'ok'],
      ['ho  mangiato', 'ho mangiato', null, 'ok'], ['Ho mangiato', 'ho mangiato', null, 'ok'],
      ['', 'sono', null, 'wrong'], ['   ', 'sono', null, 'wrong'],
      // apostrophes: elision kept and joined, curly ones straightened, "un po'" is not an accent
      ["l' amico", "l'amico", null, 'ok'], ["l'amico", "l' amico", null, 'ok'], ['l’amico', "l'amico", null, 'ok'], ["un' amica", "un'amica", null, 'ok'],
      ["un po' di pane", "un po' di pane", null, 'ok'], ['un po di pane', "un po' di pane", null, 'wrong'], ['un amica', "un'amica", null, 'wrong'],
      ["dell'", "dell'", null, 'ok'], ['dell', "dell'", null, 'wrong'], ['ce', "c'è", null, 'wrong'], ["c'e", "c'è", null, 'accent'],
      // "e'" at the start is è; an apostrophe after a final vowel stands for its accent (right, with the note)
      ["e'", 'è', null, 'ok'], ["E' italiano", 'è italiano', null, 'ok'], ["lui e' alto", 'lui è alto', null, 'accent'],
      ["perche'", 'perché', null, 'accent'], ["citta'", 'città', null, 'accent'], ["la'", 'là', null, 'accent'], ["si'", 'sì', null, 'accent'],
      // ...but an accent typed (or signalled) on a word that has none is another word
      ["e'", 'e', null, 'wrong'], ["la'", 'la', null, 'wrong'], ["da'", 'da', null, 'wrong'],
      // accents off or the other way: right, with the note, unless it makes another word
      ['perche', 'perché', null, 'accent'], ['perchè', 'perché', null, 'accent'], ['citta', 'città', null, 'accent'], ['é', 'è', null, 'accent'],
      ['piu', 'più', null, 'accent'], ['lunedi', 'lunedì', null, 'accent'], ['Venerdi', 'venerdì', null, 'accent'],
      // no one-letter tolerance
      ['italiana', 'italiano', null, 'wrong'], ['parlato', 'parlano', null, 'wrong'], ['andimo', 'andiamo', null, 'wrong'], ['vengo', 'vengono', null, 'wrong'],
      ['prenderebero', 'prenderebbero', null, 'wrong'], ['il mio', 'mio', null, 'wrong'], ['mio', 'il mio', null, 'wrong'],
      // also: other right answers, shown with the course's form; an accent slip on one is still "alt"
      ['Di', 'La', ['Di'], 'alt'], ['di', 'La', ['Di'], 'alt'], ['La', 'La', ['Di'], 'ok'], ['Il', 'La', ['Di'], 'wrong'],
      ['citta', 'paese', ['città'], 'alt'], ['paese', 'paese', ['città'], 'ok'], ["E' tardi", 'è presto', ['è tardi'], 'alt'],
      // an accent off that makes another word the course uses is wrong, not a slip (fixed cases, not only I.ACCENTED)
      ['parlo', 'parlò', null, 'wrong'], ['parti', 'partì', null, 'wrong'], ['crede', 'credé', null, 'wrong'], ['torno', 'tornò', null, 'wrong'],
      ['lui parlo', 'lui parlò', null, 'wrong'], ["parlo'", 'parlò', null, 'accent'], ['perche', 'perché', null, 'accent'],
      // NFD input (a letter and a combining accent, as some keyboards send it) is the same text
      ['e\u0300', 'è', null, 'ok'], ['citta\u0300', 'città', null, 'ok'], ['perche\u0301', 'perché', null, 'ok'],
    ];
    // every pair of words an accent tells apart, both ways, alone and in a sentence
    I.ACCENTED.forEach((plain) => {
      const acc = { e: 'è', da: 'dà', la: 'là', li: 'lì', si: 'sì', ne: 'né', te: 'tè', se: 'sé', di: 'dì', papa: 'papà' }[plain];
      if (!acc) { bad.push('no accented form listed in the test for ' + plain); return; }
      F.push([plain, acc, null, 'wrong'], [acc, plain, null, 'wrong'], ['io ' + plain, 'io ' + acc, null, 'wrong'], [acc.toUpperCase(), acc, null, 'ok']);
    });
    ['e', 'da', 'la', 'li', 'si', 'ne', 'te'].forEach((w) => { if (!I.ACCENTED.includes(w)) bad.push('the plan\'s accent pair is missing: ' + w); });
    F.forEach(([g, a, also, want]) => { const got = I.gradeForm(g, a, also); if (got !== want) bad.push('gradeForm(' + JSON.stringify(g) + ', ' + JSON.stringify(a) + (also ? ', ' + JSON.stringify(also) : '') + ') = ' + got + ', want ' + want); });
    // I.grade (dictation, a translated word): one slip in a longer answer is forgiven, unless what was typed is a word of the course
    const G = [
      ['Loro parlano italiano.', 'Loro parlano italiano.', 'ok'], ['loro parlano italiano', 'Loro parlano italiano.', 'ok'], ['Loro parlano itaiano', 'Loro parlano italiano.', 'typo'],
      ['Loro parlanno italiano', 'Loro parlano italiano.', 'typo'], ['Loro parlato italiano', 'Loro parlano italiano.', 'no'], ['Loro parlano italiana', 'Loro parlano italiano.', 'no'],
      ['parlato', 'parlano', 'no'], ['lavorano', 'lavorato', 'no'], ['parlavo', 'parlava', 'no'], ['lavorrano', 'lavorano', 'typo'],
      ['perche', 'perché', 'accent'], ['ciao', 'ciao', 'ok'], ['cia', 'ciao', 'no'],
      ['citta\u0300', 'città', 'ok'],
    ];
    G.forEach(([g, a, want]) => { const got = I.grade(g, a); if (got !== want) bad.push('grade(' + JSON.stringify(g) + ', ' + JSON.stringify(a) + ') = ' + got + ', want ' + want); });
    return bad;
  }));
  console.log('ERRORS', errs.slice(0, 30));
  await b.close();
})();
