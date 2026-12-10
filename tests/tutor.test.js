// The tutor on the artifact copy, through a stand-in for the artifact's `sample` capability. Every task works through
// it: the chat streams a reply and marks the learner's message; reply suggestions (as a bare list, as before, or as the
// {"replies": [...]} object the prompt now asks for); "Why?" after a wrong answer, with the passage and level in its
// prompt; "Explain more"; "Ask the teacher"; feedback on writing; a tutor-written listening text. No call is given the
// `kind` option (that is only for the course's own server). Without `sample` the screens keep their "not available"
// state, as tests/flow.test.js plays through, and the chat is as on main (no length limit, "Suggest a reply" shown);
// a `sample` that arrives late updates those screens in place and redraws nothing.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const errs = [];
  const ok = (cond, what) => { if (!cond) errs.push(what); };
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
  await p.addInitScript(() => {
    window.__calls = []; window.__hintShape = 'list';
    const chat = 'Benissimo! E tu, che cosa fai stasera?\n---\nEN: Great! And you, what are you doing tonight?\nFIX: OK\nNOTE: ';
    const answer = 'Si dice **sono andata**: andare forma il passato prossimo con essere.';
    const sample = async (input, opts) => {
      window.__calls.push({ how: 'text', keys: Object.keys(opts || {}).sort(), prompt: typeof input === 'string' ? input : '' });
      const reply = typeof input === 'string' ? answer : chat;
      for (let i = 12; i < reply.length; i += 12) { if (opts && opts.onText) opts.onText({ text: reply.slice(0, i) }); await new Promise((r) => setTimeout(r, 10)); }
      return { text: reply };
    };
    const replies = [{ it: 'Vado al cinema.', tr: 'I am going to the cinema.' }, { it: 'Resto a casa.', tr: 'I am staying at home.' }];
    sample.json = async (input, opts) => {
      window.__calls.push({ how: 'json', keys: Object.keys(opts || {}).sort(), prompt: input });
      window.__lastSignal = opts && opts.signal;
      if (window.__slow) await new Promise((r) => setTimeout(r, 400));
      if (/"replies"/.test(input)) return window.__hintShape === 'empty' ? { replies: [] } : window.__hintShape === 'list' ? replies : { replies };
      if (/"score"/.test(input)) return Object.assign({ score: 14, corrected: 'Ieri sono andata al mare.', strengths: 'Clear.', fixes: ['"andato" → "andata"'] }, window.__fb || {});
      if (window.__storyBad) return { title: 'T', sentences: [{ it: 'Ciao.', tr: 'Hi.' }], questions: 'none' };
      return { title: 'Al mercato', sentences: [{ it: 'Marta va al mercato.', tr: 'Marta goes to the market.' }], questions: [{ q: 'Dove va Marta?', options: ['Al mercato', 'A scuola', 'Al cinema'], a: 0 }] };
    };
    window.claude = { use: (n) => (n === 'sample' ? Promise.resolve(sample) : Promise.reject(new Error('not here'))) };
  });
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';
  const last = () => p.evaluate(() => window.__calls[window.__calls.length - 1]);
  await p.goto(base + '#tutor'); await p.waitForSelector('#chat-input');
  ok(await p.evaluate(() => ITALIANO.AI.ok && ['chat', 'hint', 'explain', 'more', 'ask', 'feedback', 'story'].every((k) => ITALIANO.AI.can(k))), 'with sample, every tutor task is available');
  ok(!(await p.$('.chat .tutor-slot > p.muted')), 'no "not available" note');
  await p.fill('#chat-input', 'Sto bene, grazie!'); await p.click('.composer .btn.primary');
  await p.waitForFunction(() => /No mistakes/.test((document.querySelector('.bubble.me') || {}).textContent || ''));
  ok(/stasera/.test(await p.textContent('.bubble.tutor:last-of-type .b-it')), 'chat: the reply is shown');
  // hint: either shape
  await p.click('.composer button:has-text("Suggest a reply")'); await p.waitForSelector('.hints .hint');
  ok((await p.$$('.hints .hint')).length === 2, 'hint: two suggested replies from a bare list');
  ok(/Reply with only a JSON object: \{"replies"/.test((await last()).prompt), 'hint: the prompt asks for the {"replies": [...]} object');
  await p.evaluate(() => { window.__hintShape = 'object'; });
  await p.click('.composer button:has-text("Suggest a reply")'); await p.waitForFunction(() => document.querySelectorAll('.hints .hint').length === 2);
  ok(/Vado al cinema/.test(await p.textContent('.hints')), 'hint: two suggested replies from the object');
  // ask
  await p.click('.seg button:has-text("Ask the teacher")'); await p.fill('#ask-input', 'Quando si usa essere?'); await p.click('.task .btn.primary:has-text("Ask")');
  await p.waitForFunction(() => /sono andata/.test((document.querySelector('.answer-out') || {}).textContent || ''));
  ok(/answer the question asked correctly even if it goes beyond that level/.test((await last()).prompt), 'ask: answered, with the prompt that answers above the level');
  // more
  await p.goto(base + '#a1-01-g'); await p.waitForSelector('section.gram button:has-text("Explain more")');
  await p.click('section.gram button:has-text("Explain more") >> nth=0');
  await p.waitForFunction(() => /sono andata/.test((document.querySelector('section.gram .more') || {}).textContent || ''));
  ok(/typical mistake learners make/.test((await last()).prompt) && !/most often make/.test((await last()).prompt), 'more: "Explain more" answers, without claims about a language group');
  // feedback
  await p.goto(base + '#a1-01-wr'); await p.waitForSelector('#write-answer');
  await p.fill('#write-answer', 'Ieri sono andato al mare.'); await p.click('.task button:has-text("Get feedback from the tutor")');
  await p.waitForSelector('.fb-score');
  ok(/^\s*8\s*\/ 12/.test(await p.textContent('.fb-score')) && /Correct only real mistakes/.test((await last()).prompt), 'feedback: the mark is shown (14 of 20 is 8 of 12 at A1), from the prompt that corrects only real mistakes');
  ok(await p.$eval('.fb-score', (x) => x.closest('.task').textContent.indexOf('Your answer, corrected') > -1), 'feedback: the corrected answer is shown');
  // a reply whose mark is not a number from 0 to 20 is not read (nothing is marked)
  for (const [fb, what] of [[{ score: 25 }, '25'], [{ score: 'tanto' }, 'text'], [{ score: undefined }, 'missing'], [{ score: -2 }, '-2']]) {
    await p.goto(base + '#a1-01-wr'); await p.waitForSelector('#write-answer');
    await p.evaluate((x) => { window.__fb = x; }, fb);
    await p.fill('#write-answer', 'Ieri sono andato al mare con la mia amica.'); await p.click('.task button:has-text("Get feedback from the tutor")');
    await p.waitForSelector('.task .bad-text');
    ok(!(await p.$('.fb-score')) && /garbled/.test(await p.textContent('.task .bad-text')), 'feedback with a mark that is ' + what + ' is refused, nothing marked');
  }
  await p.evaluate(() => { window.__fb = null; });
  // explain: a comprehension question from a unit's reading, answered wrongly
  const wrongAt = await p.evaluate(() => { const host = document.createElement('div'); host.id = 'why-test'; document.querySelector('main').append(host);
    const items = ITALIANO.Rounds.reading(ITALIANO.unitById('a2-03')).slice(0, 1); ITALIANO.run(host, items, {}); return (items[0].answer + 1) % items[0].options.length; });
  await p.click('#why-test .opt >> nth=' + wrongAt);
  await p.click('#why-test button:has-text("Why?")');
  await p.waitForFunction(() => /sono andata/.test((document.querySelector('#why-test .why') || {}).textContent || ''));
  { const pr = (await last()).prompt, text = await p.evaluate(() => ITALIANO.unitById('a2-03').reading.text);
    ok(/level A2/.test(pr) && pr.includes(text.slice(0, 60)), 'explain: "Why?" answers, and its prompt carries the unit\'s level and reading: ' + pr.slice(0, 200)); }
  // in a mock exam, "Why?" is not given the reading
  { const wrong = await p.evaluate(() => { const host = document.createElement('div'); host.id = 'why-exam'; document.querySelector('main').append(host);
      const items = ITALIANO.Rounds.reading(ITALIANO.unitById('a2-03')).slice(0, 1); ITALIANO.run(host, items, { exam: true }); return (items[0].answer + 1) % items[0].options.length; });
    await p.click('#why-exam .opt >> nth=' + wrong); await p.click('#why-exam button:has-text("Why?")');
    await p.waitForFunction(() => /sono andata/.test((document.querySelector('#why-exam .why') || {}).textContent || ''));
    const pr = (await last()).prompt, text = await p.evaluate(() => ITALIANO.unitById('a2-03').reading.text);
    ok(/level A2/.test(pr) && !pr.includes(text.slice(0, 60)), 'in a mock exam "Why?" answers without the reading: ' + pr.slice(0, 200)); }
  // "Why?" on a cloze carries the translation shown with it: that is what decides the answer
  { const info = await p.evaluate(() => { const host = document.createElement('div'); host.id = 'why-cloze'; document.querySelector('main').append(host);
      const raw = ITALIANO.unitById('a1-08'), s = ITALIANO.Pool.sentences(raw).find((x) => x.cloze), it = ITALIANO.Q.cloze(ITALIANO.loc(raw), s);
      ITALIANO.run(host, [it], {}); return { wrong: (it.answer + 1) % it.options.length, sub: it.sub }; });
    await p.click('#why-cloze .opt >> nth=' + info.wrong); await p.click('#why-cloze button:has-text("Why?")');
    await p.waitForFunction(() => /sono andata/.test((document.querySelector('#why-cloze .why') || {}).textContent || ''));
    const pr = (await last()).prompt;
    ok(pr.includes('The learner was shown this meaning: "' + info.sub + '"') && pr.length < 3200, '"Why?" on a cloze gives the tutor the translation the learner saw: ' + pr.slice(0, 300)); }
  // a very long typed answer still gets a "Why?" within the task's size
  { const n = await p.evaluate(async () => { const host = document.createElement('div'); host.id = 'why-long'; document.querySelector('main').append(host);
      const u = ITALIANO.unitById('a1-01'); const it = ITALIANO.Q.translate(u, u.vocab[0]); ITALIANO.run(host, [it], {}); return 1; });
    void n;
    ok(!!(await p.$('#why-long #answer-input')), 'a typed question is on the page');
    if (await p.$('#why-long #answer-input')) {
      await p.fill('#why-long #answer-input', 'parola '.repeat(600)); await p.press('#why-long #answer-input', 'Enter');
      await p.click('#why-long button:has-text("Why?")');
      await p.waitForFunction(() => /sono andata/.test((document.querySelector('#why-long .why') || {}).textContent || ''));
      ok((await last()).prompt.length < 3200, 'a 4,200-character typed answer is cut so "Why?" stays within the task\'s size: ' + (await last()).prompt.length);
    }
  }
  // 50 wrong answers, each with its "Why?" slot, leave no growing number of listeners: slots whose screen is gone stop
  // following when the next one is made, whether or not anything changed meanwhile (always a wrong option: a right one
  // makes no slot, and the shuffled order used to decide whether this tested anything)
  { await p.goto(base + '#review'); await p.waitForTimeout(100);
    const before = await p.evaluate(() => ITALIANO.Store.listening);
    const right = await p.evaluate(() => { const host = document.createElement('div'); host.id = 'many'; document.querySelector('main').append(host);
      const u = ITALIANO.unitById('a2-03'), one = ITALIANO.Rounds.reading(u)[0], items = []; for (let i = 0; i < 50; i++) items.push(Object.assign({}, one));
      ITALIANO.run(host, items, { onFinish: () => {} }); return one.options[one.answer].label; });
    let slots = 0;
    for (let i = 0; i < 50; i++) {
      await p.locator('#many .opt:not([disabled])').filter({ hasNotText: right }).first().click();
      if (await p.$('#many .rfoot.bad .tutor-slot')) slots++;
      const go = await p.$('#many button:has-text("Continue")'); if (go) await go.click();
    }
    await p.waitForTimeout(100);
    const after = await p.evaluate(() => ITALIANO.Store.listening);
    ok(slots === 50 && after <= before + 1, '50 wrong answers (' + slots + ' "Why?" slots) leave the listener count as it was: ' + before + ' -> ' + after);
  }
  // hint: a reply with no suggestions is refused
  await p.goto(base + '#tutor'); await p.waitForSelector('#chat-input');
  await p.fill('#chat-input', 'Sto bene!'); await p.click('.composer .btn.primary');
  await p.waitForFunction(() => /No mistakes/.test((document.querySelector('.bubble.me') || {}).textContent || ''));
  await p.evaluate(() => { window.__hintShape = 'empty'; });
  await p.click('.composer button:has-text("Suggest a reply")'); await p.waitForFunction(() => /garbled/.test((document.querySelector('.hints') || {}).textContent || ''));
  ok(!(await p.$('.hints .hint')), 'hint: an empty list of suggestions is refused with the usual message');
  await p.evaluate(() => { window.__hintShape = 'object'; });
  // switched off mid-session: the chat note says how to allow it, not "open it on claude.ai"
  await p.evaluate(() => { ITALIANO.AI.fail({ code: 'not_granted' }); });
  await p.waitForSelector('.chat .tutor-slot > p.muted');
  ok(/Permissions menu/.test(await p.textContent('.chat .tutor-slot > p.muted')) && !/claude\.ai/.test(await p.textContent('.chat .tutor-slot > p.muted')), 'a tutor switched off on the page gets the "allow it" note: ' + await p.textContent('.chat .tutor-slot > p.muted'));
  await p.evaluate(() => { ITALIANO.AI.off = false; });
  // story
  await p.goto(base + '#listen'); await p.click('button:has-text("Write me a text")');
  await p.waitForSelector('button:has-text("Answer the questions")');
  ok(/Al mercato/.test(await p.textContent('main')), 'story: the text and its questions are shown');
  await p.evaluate(() => { window.__storyBad = true; });
  await p.goto(base + '#review'); await p.goto(base + '#listen'); await p.click('button:has-text("Write me a text")'); await p.waitForSelector('main .bad-text');
  ok(/garbled/.test(await p.textContent('main .bad-text')) && !(await p.$('button:has-text("Answer the questions")')), 'story: questions that are not a list are refused');
  await p.evaluate(() => { window.__storyBad = false; });
  // leaving the screen while a call runs cancels it and shows nothing
  await p.evaluate(() => { window.__slow = true; });
  await p.goto(base + '#review'); await p.goto(base + '#listen'); await p.click('button:has-text("Write me a text")');
  await p.waitForFunction(() => window.__calls.length && window.__calls[window.__calls.length - 1].keys.includes('signal'));
  const sig = await p.evaluate(() => { location.hash = '#review'; return new Promise((r) => setTimeout(() => r(window.__lastSignal && window.__lastSignal.aborted), 50)); });
  ok(sig, 'leaving the listening lab aborts the story call given to sample');
  // the lab's own back button (no navigation) also stops it
  await p.evaluate(() => { window.__slow = true; });
  await p.goto(base + '#review'); await p.goto(base + '#listen'); await p.click('button:has-text("Write me a text")');
  await p.waitForFunction(() => window.__lastSignal && !window.__lastSignal.aborted);
  const midway = await p.evaluate(() => !!document.querySelector('main .muted') && !document.querySelector('main .player'));
  await p.click('main button.btn.ghost.small:has-text("Listening")');
  await p.waitForTimeout(500);
  await p.evaluate(() => { window.__slow = false; });
  ok(midway && await p.evaluate(() => window.__lastSignal.aborted) && !(await p.$('main .bad-text')) && !(await p.$('main .player')), 'the listening lab\'s back button aborts the story call too, showing nothing');
  await p.evaluate(() => { window.__slow = false; });
  const calls = await p.evaluate(() => window.__calls);
  ok(calls.filter((c) => c.how === 'json').every((c) => c.keys.includes('signal')), 'every structured call carries a signal');
  ok(calls.length >= 8 && calls.every((c) => !c.keys.includes('kind')), 'no call to sample carries a kind: ' + JSON.stringify(calls.map((c) => c.keys)));
  ok(calls.some((c) => c.how === 'text' && c.keys.includes('modelTier') && c.keys.includes('onText')), 'the chat still passes its own options to sample');
  // the artifact keeps its chat as on main: no length limit on a message
  await p.goto(base + '#tutor'); await p.waitForSelector('#chat-input');
  await p.fill('#chat-input', 'x'.repeat(900));
  ok((await p.$eval('#chat-input', (x) => x.value.length)) === 900, 'a chat message on the artifact has no 800-character limit');
  // without sample: the note names claude.ai, and "Suggest a reply" is there (inert) as before
  const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } });
  const q = await ctx.newPage(); q.on('pageerror', (e) => errs.push('PAGEERR(no sample) ' + e.message));
  await q.goto(base + '#tutor'); await q.waitForSelector('#chat-input'); await q.waitForTimeout(300);
  ok(/claude\.ai/.test(await q.textContent('.chat .tutor-slot > p.muted')), 'without sample the chat says to open it on claude.ai');
  ok(await q.isVisible('.composer button:has-text("Suggest a reply")'), 'without sample "Suggest a reply" is still shown, as on main');
  await q.goto(base + '#a1-01-wr'); await q.waitForSelector('#write-answer'); await q.waitForTimeout(200);
  ok(/check yourself against the model answer/.test(await q.textContent('.task')) && await q.isHidden('.task button:has-text("Get feedback from the tutor")'), 'without sample the writing task keeps the model answer');
  await q.goto(base + '#listen'); await q.waitForSelector('#story-topic'); await q.waitForTimeout(200);
  ok(/Needs the tutor/.test(await q.textContent('main')), 'without sample the listening lab offers no new text');
  // sample arriving late: the tutor screens update in place, so what the learner typed or chose stays
  const late = await ctx.newPage(); late.on('pageerror', (e) => errs.push('PAGEERR(late) ' + e.message));
  await late.addInitScript(() => {
    const sample = async () => ({ text: 'Ciao!\n---\nEN: Hi!\nFIX: OK\nNOTE: ' }); sample.json = async () => [];
    window.claude = { use: (n) => (n === 'sample' ? new Promise((r) => setTimeout(() => r(sample), 1200)) : Promise.reject(new Error('not here'))) };
  });
  await late.goto(base + '#tutor'); await late.waitForSelector('#chat-input');
  const sel = await late.$('#tutor-level');
  if (sel) await sel.evaluate((x) => { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event('change')); });
  const chosen = sel ? await sel.evaluate((x) => x.value) : null;
  ok(sel && chosen, 'a level was chosen before the tutor arrived: ' + chosen);
  await late.fill('#chat-input', 'Sto scrivendo'); // after choosing: a new level starts a new chat
  await late.evaluate(() => { document.querySelector('#chat-input').dataset.mark = 'same'; });
  await late.waitForFunction(() => ITALIANO.AI.ok); await late.waitForTimeout(200);
  ok(await late.$eval('#chat-input', (x) => x.dataset.mark === 'same' && x.value === 'Sto scrivendo'), 'when sample arrives the chat is not redrawn: the typed text stays');
  ok(!sel || (await sel.evaluate((x) => x.isConnected && x.value)) === chosen, 'and the chosen level stays');
  ok(!(await late.$('.chat .tutor-slot > p.muted')), 'and the "not available" note goes');
  // a writing task opened directly: before sample, the model-answer note; after, the feedback button, the text kept
  const lw = await ctx.newPage(); lw.on('pageerror', (e) => errs.push('PAGEERR(late writing) ' + e.message));
  await lw.addInitScript(() => {
    const sample = async () => ({ text: '' }); sample.json = async () => ({});
    window.claude = { use: (n) => (n === 'sample' ? new Promise((r) => setTimeout(() => r(sample), 1200)) : Promise.reject(new Error('not here'))) };
  });
  await lw.goto(base + '#a1-01-wr'); await lw.waitForSelector('#write-answer');
  ok(/check yourself against the model answer/.test(await lw.textContent('.task')), 'a writing task opened before sample arrives shows the model-answer note');
  await lw.fill('#write-answer', 'Sto scrivendo il testo');
  await lw.waitForSelector('.task button:has-text("Get feedback from the tutor")');
  ok(!/check yourself against the model answer/.test(await lw.textContent('.task')) && (await lw.inputValue('#write-answer')) === 'Sto scrivendo il testo', 'and when sample arrives the feedback button appears in place, the text kept');
  await ctx.close();
  // the microphone refused (the artifact's dictation says not_granted): the Speak button goes, and the keyboard focus
  // goes to the text field it was filling, not to the page's start
  {
    const q = await b.newPage({ viewport: { width: 1200, height: 900 } });
    q.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
    await q.addInitScript(() => {
      const dict = { onPartial() {}, onFinal() {}, onState() {}, start: () => Promise.reject({ code: 'not_granted' }), stop: () => Promise.resolve() };
      window.claude = { use: (n) => (n === 'dictation' ? Promise.resolve(dict) : Promise.reject(new Error('not here'))) };
    });
    await q.goto(base + '#a1-01-or'); await q.waitForSelector('#speak-answer'); await q.waitForSelector('button.mic');
    await q.focus('button.mic'); await q.keyboard.press('Enter');
    await q.waitForFunction(() => !document.querySelector('button.mic'));
    ok(await q.evaluate(() => document.activeElement && document.activeElement.id === 'speak-answer'), 'the Speak button refused and gone: the focus is on the answer field: ' + (await q.evaluate(() => document.activeElement && (document.activeElement.id || document.activeElement.tagName))));
    await q.close();
  }
  await b.close();
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(['CRASH ' + e.message])); process.exit(0); });
