// Plays through the self-hosted stack (nginx + app + Postgres): the gate, joining with the invite code, sync, the people screen.
// Run by tests/stack.sh, which starts a throwaway copy of the stack with DEV_LOGIN=1, admin boss@example.com and the code below.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8099';
const CODE = 'Italy2026!!!';
const errs = [];
const ok = (cond, what) => { if (!cond) errs.push(what); };
const H = { 'Content-Type': 'application/json', 'X-Requested-With': 'italiano' };
let browser = null;
const finish = (extra) => { console.log('ERRORS ' + JSON.stringify(errs.concat(extra || []))); (browser ? browser.close().catch(() => {}) : Promise.resolve()).then(() => process.exit(0)); };

// A minimal cookie-keeping client, one per pretend person.
function client() {
  const jar = {};
  const call = async (method, path, body, headers) => {
    const r = await fetch(BASE + path, { method, redirect: 'manual', signal: AbortSignal.timeout(15000), body: body ? JSON.stringify(body) : undefined,
      headers: Object.assign({ Cookie: Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ') }, method === 'GET' ? {} : H, headers) });
    r.headers.getSetCookie().forEach((c) => { const [k, v] = c.split(';')[0].split('='); if (v) jar[k] = v; else delete jar[k]; });
    const text = await r.text();
    let data = null; try { data = JSON.parse(text); } catch (e) { /* not json */ }
    return { status: r.status, data: data || {}, loc: r.headers.get('location'), text };
  };
  call.cookie = () => Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ');
  call.dev = (email) => call('POST', '/api/auth/dev', { email });
  call.join = (code) => call('POST', '/api/auth/register', { code });
  return call;
}

(async () => {
  const anon = client(), boss = client(), ada = client();

  // ---- the gate: nothing of the course without a session ----
  let r = await anon('GET', '/');
  ok(r.status === 302 && /\/login$/.test(r.loc || ''), 'signed-out / should redirect to /login, got ' + r.status + ' ' + r.loc);
  for (const p of ['/js/core.js', '/content/a1.js', '/api/me', '/api/progress']) ok((await anon('GET', p)).status === 401, p + ' should be 401 signed out');
  for (const p of ['/server/src/index.js', '/.env', '/.git/config', '/compose.yml', '/tests/run.sh', '/api/auth/check']) ok((await anon('GET', p)).status === 404, p + ' should be 404');
  for (const p of ['/login', '/privacy', '/terms', '/public/legal.js', '/css/app.css', '/public/login.js']) ok((await anon('GET', p)).status === 200, p + ' should be open');
  ok((await anon('GET', '/api/admin/users')).status === 401, 'admin list should be 401 signed out');

  // ---- requests that change things must come from our own pages ----
  r = await anon('POST', '/api/auth/dev', { email: 'x@example.com' }, { 'X-Requested-With': 'other' });
  ok(r.status === 403, 'POST without the header should be 403, got ' + r.status);
  r = await anon('POST', '/api/auth/dev', { email: 'x@example.com' }, { Origin: 'https://evil.example' });
  ok(r.status === 403, 'POST from another origin should be 403, got ' + r.status);

  // ---- a newcomer needs the invite code; the admin does not ----
  ok((await anon.join(CODE)).status === 400, 'the code alone, without signing in first, gets nowhere');
  r = await ada.dev('Ada@Example.com');
  ok(r.data.status === 'code', 'new learner is asked for the code: ' + JSON.stringify(r.data));
  ok((await ada('GET', '/api/me')).status === 401 && (await ada('GET', '/js/core.js')).status === 401, 'no session before the code');
  r = await ada.join('italy2026!!!');
  ok(r.status === 403 && r.data.error === 'bad_code' && r.data.left === 4, 'wrong code refused: ' + JSON.stringify(r.data));
  r = await ada.join(CODE);
  ok(r.status === 200 && r.data.status === 'active', 'right code lets her in: ' + JSON.stringify(r.data));
  ok((await ada('GET', '/api/me')).data.email === 'ada@example.com', 'ada has a session');
  ok((await ada.join(CODE)).status === 400, 'a ticket works once');
  const eve = client(); await eve.dev('eve@example.com');
  for (let i = 0; i < 4; i++) await eve.join('guess' + i);
  ok((await eve.join('guess4')).data.error === 'no_ticket', 'five wrong guesses use up the ticket');
  ok((await eve.join(CODE)).status === 400, 'and the right code no longer works on it');
  r = await boss.dev('boss@example.com');
  ok(r.data.status === 'active', 'admin from ADMIN_EMAILS signs straight in');
  ok((await boss('GET', '/api/me')).data.role === 'admin', 'boss is admin');
  r = await boss('GET', '/api/admin/users');
  const adaRow = r.data.users.find((u) => u.email === 'ada@example.com'), bossRow = r.data.users.find((u) => u.email === 'boss@example.com');
  ok(adaRow && adaRow.status === 'active' && r.data.users.length === 2, 'people list has ada and boss only (eve never got in)');
  ok((await boss('PATCH', '/api/admin/users/' + bossRow.id, { status: 'blocked' })).status === 409, 'admin cannot block themselves');
  ok((await ada('GET', '/api/admin/users')).status === 403, 'a learner cannot list people');
  ok((await ada('PATCH', '/api/admin/users/' + adaRow.id, { role: 'admin' })).status === 403, 'a learner cannot promote themselves');
  ok((await ada.dev('ada@example.com')).data.status === 'active', 'a returning learner is not asked for the code again');
  r = await ada('GET', '/');
  ok(r.status === 200 && /italiano-backend/.test(r.text), 'learner gets the course page with the backend tag');
  ok((await ada('GET', '/js/core.js')).status === 200, 'learner gets the scripts');

  // ---- progress: private per person, and a stale device cannot overwrite newer progress ----
  ok((await ada('PUT', '/api/progress/state', { t: 2000, xp: 50, units: {} })).status === 200, 'save state');
  r = await ada('PUT', '/api/progress/state', { t: 1000, xp: 5, units: {} });
  ok(r.status === 409 && r.data.current.xp === 50, 'older save is refused and answered with the newer copy');
  ok((await ada('PUT', '/api/progress/other', { t: 1 })).status === 404, 'unknown document kind');
  ok((await ada('PUT', '/api/progress/srs', [1, 2])).status === 400, 'a document must be an object');
  r = await ada('GET', '/api/progress');
  ok(r.data.state.xp === 50 && r.data.srs === null, 'ada reads her own progress');
  r = await boss('GET', '/api/progress');
  ok(r.data.state === null, "boss does not see ada's progress");

  // ---- blocking ends the session at once and the code does not undo it ----
  await boss('PATCH', '/api/admin/users/' + adaRow.id, { status: 'blocked' });
  ok((await ada('GET', '/api/me')).status === 401 && (await ada('GET', '/js/core.js')).status === 401, 'blocked learner is out immediately');
  ok((await ada.dev('ada@example.com')).data.status === 'blocked', 'blocked learner cannot sign back in');
  ok((await ada.join(CODE)).status === 400, 'nor register again');
  await boss('PATCH', '/api/admin/users/' + adaRow.id, { status: 'active' });
  const leo = client(); await leo.dev('leo@example.com'); await leo.join(CODE);
  await leo('POST', '/api/auth/logout');
  ok((await leo('GET', '/api/me')).status === 401, 'signed out after logout');

  // ---- in the browser ----
  // a pretend microphone, so the speaking check can be played through
  const b = browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } });
  const p = await ctx.newPage();
  p.setDefaultTimeout(15000);
  const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
  p.on('console', (m) => { // ERR_NETWORK_CHANGED is this machine's network (Docker creating or removing interfaces), not the app.
    if (m.type() === 'error' && !/40[13]|409|ERR_NETWORK_CHANGED/.test(m.text())) errs.push('console: ' + m.text() + ' @ ' + (m.location().url || '')); });
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
  await p.goto(BASE + '/');
  ok(/\/login$/.test(p.url()), 'browser is sent to the sign-in page: ' + p.url());
  // a newcomer: sign in, wrong code, right code, into the course
  await p.fill('#dev-email', 'zoe@example.com'); await p.click('#dev button');
  await p.waitForSelector('#code:not([hidden])');
  ok(await p.isHidden('#dev'), 'the sign-in choices step aside for the code');
  await p.screenshot({ path: OUT + 'login-code.png' });
  await p.fill('#code-value', 'nope'); await p.click('#code button');
  await p.waitForFunction(() => /not the invite code/.test(document.getElementById('note').textContent));
  await p.fill('#code-value', CODE); await p.click('#code button');
  await p.waitForSelector('.home');
  await p.goto(BASE + '/#options'); await p.click('#opt-signout'); await p.waitForURL(/\/login$/);
  // a returning learner: progress comes down, new progress goes up
  await p.fill('#dev-email', 'ada@example.com'); await p.click('#dev button');
  await p.waitForSelector('.home');
  await p.waitForSelector('.dot.synced');
  ok((await p.evaluate(() => ITALIANO.Store.s.xp)) === 50, 'progress saved on the server arrives in the page');
  await p.evaluate(() => ITALIANO.Store.addXP(7));
  await p.waitForTimeout(4000);
  await ada.dev('ada@example.com');
  ok((await ada('GET', '/api/progress')).data.state.xp === 57, 'progress earned in the page reaches the server');
  await p.goto(BASE + '/#options'); await p.waitForSelector('#opt-account');
  ok(/ada@example\.com/.test(await p.textContent('#opt-account')), 'options shows who is signed in');
  ok(!(await p.$('#opt-people')), 'a learner sees no people link');
  await p.goto(BASE + '/#people'); await p.waitForTimeout(300);
  ok(!(await p.$('.people')), 'a learner cannot open the people screen');
  await p.goto(BASE + '/#options'); await p.click('#opt-signout'); await p.waitForURL(/\/login$/);
  // the admin blocks someone from the people screen
  await p.fill('#dev-email', 'boss@example.com'); await p.click('#dev button');
  await p.waitForSelector('.home');
  ok((await p.evaluate(() => ITALIANO.Store.s.xp)) === 0, "the previous learner's progress does not leak into the next account on the same browser");
  await p.goto(BASE + '/#options'); await p.click('#opt-people');
  await p.waitForSelector('.person[data-email="zoe@example.com"].active');
  await p.screenshot({ path: OUT + 'people.png' });
  await p.click('.person[data-email="zoe@example.com"] .btn.ghost');
  await p.waitForSelector('.person[data-email="zoe@example.com"].blocked');
  const zoe = client();
  ok((await zoe.dev('zoe@example.com')).data.status === 'blocked', 'blocked from the people screen');

  // ---- Google sign-in, against the stand-in Google in tests/mock-services.js ----
  const MOCK = process.env.MOCK || 'http://localhost:8098';
  const setNext = (who) => fetch(MOCK + '/google/next', { method: 'POST', body: JSON.stringify(who) });
  // Drives the whole round trip for one pretend person and returns where our server finally sends them.
  const google = async (c, who, tamper) => {
    await setNext(who);
    let r = await c('GET', '/api/auth/google');
    ok(r.status === 302 && r.loc.startsWith(MOCK + '/google/auth?'), 'sign-in starts by sending the browser to Google: ' + r.loc);
    const q = new URL(r.loc).searchParams;
    ok(q.get('client_id') === 'mock-client' && q.get('redirect_uri') === BASE + '/api/auth/google/callback' && q.get('response_type') === 'code' && /openid/.test(q.get('scope')) && /email/.test(q.get('scope')) && q.get('state') && q.get('nonce'), 'the request to Google carries client, redirect, scope, state and nonce');
    const back = new URL((await fetch(r.loc, { redirect: 'manual' })).headers.get('location'));
    r = await (tamper || c)('GET', back.pathname + back.search);
    return (r.loc || '').replace(BASE, '');
  };
  ok((await anon('GET', '/api/auth/config')).data.google === true, 'the sign-in page is told Google is available');
  const gina = client();
  ok((await google(gina, { email: 'Gina@Example.com', name: 'Gina Verdi' })) === '/login?s=code', 'a new Google account is sent to enter the invite code');
  ok((await gina('GET', '/api/me')).status === 401, 'and has no session yet');
  ok((await gina.join(CODE)).data.status === 'active', 'the code completes the Google sign-up');
  r = await gina('GET', '/api/me');
  ok(r.data.email === 'gina@example.com' && r.data.name === 'Gina Verdi', 'the account takes its address and name from Google: ' + JSON.stringify(r.data));
  const gina2 = client();
  ok((await google(gina2, { email: 'gina@example.com', name: 'Gina Verdi' })) === '/', 'next time Google alone is enough');
  ok((await gina2('GET', '/api/me')).data.email === 'gina@example.com', 'and it is the same account');
  const boss2 = client();
  ok((await google(boss2, { email: 'boss@example.com' })) === '/' && (await boss2('GET', '/api/me')).data.role === 'admin', 'the admin signs in with Google without a code');
  await boss('POST', '/api/auth/dev', { email: 'boss@example.com' });
  const zoeBlocked = client();
  ok((await google(zoeBlocked, { email: 'zoe@example.com' })) === '/login?s=blocked', 'a blocked account is refused through Google too');
  // everything that should make us refuse what comes back
  const refused = { 'an unverified address': { email_verified: false }, 'a forged signature': { forged: true }, 'an unsigned token': { alg: 'none' },
    'a token for another app': { aud: 'someone-else' }, 'a token from another issuer': { iss: 'https://evil.example' }, 'an expired token': { expired: true },
    'a replayed token (wrong nonce)': { nonce: 'stale' }, 'a token signed with an unknown key': { kid: 'nope' }, 'a mismatched state': { state: 'forged-state' }, 'a cancelled sign-in': { cancel: true } };
  for (const what in refused) {
    const c = client();
    const where = await google(c, Object.assign({ email: 'mallory@example.com' }, refused[what]));
    ok(where === '/login?s=error', what + ' should be refused, got ' + where);
    ok((await c('GET', '/api/me')).status === 401 && (await c.join(CODE)).status === 400, what + ' leaves no session and no sign-up ticket');
  }
  // someone else's finished Google round trip cannot be pasted into another browser
  const victim = client();
  ok((await google(client(), { email: 'gina@example.com' }, victim)) === '/login?s=error' && (await victim('GET', '/api/me')).status === 401, 'a callback without the browser that started it is refused');
  r = await boss('GET', '/api/admin/users');
  ok(!r.data.users.some((u) => u.email === 'mallory@example.com'), 'refused sign-ins create no account');
  // and in the browser, from the button
  await p.goto(BASE + '/#options'); await p.click('#opt-signout'); await p.waitForURL(/\/login$/);
  await setNext({ email: 'nina@example.com', name: 'Nina Bruno' });
  await p.click('#google');
  await p.waitForSelector('#code:not([hidden])');
  await p.fill('#code-value', CODE); await p.click('#code button');
  await p.waitForSelector('.home');
  await p.goto(BASE + '/#options'); await p.waitForSelector('#opt-account');
  ok(/Nina Bruno \(nina@example\.com\)/.test(await p.textContent('#opt-account')), 'signed in through the Google button: ' + await p.textContent('#opt-account'));

  // ---- privacy notice and terms: open pages, in three languages, linked from the sign-in page and from Options ----
  await p.goto(BASE + '/#options'); await p.waitForSelector('#opt-account');
  ok(await p.$eval('#opt-account ~ .row a[href^="privacy?lang="]', (a) => !!a), 'Options links to the privacy notice');
  const legal = await b.newPage();
  legal.on('pageerror', (e) => errs.push('legal PAGEERR ' + e.message));
  await legal.goto(BASE + '/login'); await legal.click('a[href="terms"]'); await legal.waitForSelector('#body h2');
  ok(/Terms of use/.test(await legal.textContent('#title')) && /volunteer/.test(await legal.textContent('#body')), 'the sign-in page leads to the terms');
  await legal.click('#other'); await legal.waitForFunction(() => /Privacy/.test(document.title));
  ok(/Azure/.test(await legal.textContent('#body')) && (await legal.$$('#body h2')).length === 8, 'the privacy notice says where the voice goes');
  await legal.click('#langs a[lang="he"]'); await legal.waitForFunction(() => document.documentElement.dir === 'rtl');
  ok(/פרטיות/.test(await legal.textContent('#title')), 'the notice can be read in Hebrew, right to left');
  await legal.goto(BASE + '/terms?lang=ru'); await legal.waitForSelector('#body h2');
  ok(/Условия/.test(await legal.textContent('#title')) && (await legal.$$('#body h2')).length === 7, 'and the terms in Russian');
  await legal.screenshot({ path: OUT + 'legal-ru.png' }); await legal.close();

  // ---- the course voice and the speaking check, against the stand-in Azure Speech ----
  const azNext = (x) => fetch(MOCK + '/azure/next', { method: 'POST', body: JSON.stringify(x || {}) });
  const azSeen = async () => (await fetch(MOCK + '/azure/seen')).json();
  const say = (c, text, extra) => fetch(BASE + '/api/speech/tts?' + new URLSearchParams(Object.assign({ t: text }, extra)), { headers: { Cookie: c.cookie() } });
  const wav = (seconds) => { // noise in the one format the check accepts: 16 kHz, mono, 16-bit
    const n = Math.floor(seconds * 16000), buf = Buffer.alloc(44 + n * 2);
    buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
    buf.writeUInt32LE(16000, 24); buf.writeUInt32LE(32000, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
    for (let i = 0; i < n; i++) buf.writeInt16LE(Math.floor(Math.sin(i / 9) * 9000), 44 + i * 2);
    return buf;
  };
  const check = async (c, body, ref, headers) => {
    const r = await fetch(BASE + '/api/speech/assess' + (ref ? '?ref=' + encodeURIComponent(ref) : ''), { method: 'POST', body, headers: Object.assign({ Cookie: c.cookie(), 'Content-Type': 'audio/wav', 'X-Requested-With': 'italiano' }, headers) });
    return { status: r.status, data: await r.json().catch(() => ({})) };
  };
  await azNext({});
  ok((await say(anon, 'Ciao')).status === 401 && (await check(anon, wav(1))).status === 401, 'the voice and the speaking check need a session');
  const sam = client(); await sam.dev('sam@example.com'); await sam.join(CODE);
  r = await sam('GET', '/api/speech/config');
  ok(r.data.voice === true && r.data.listen === true, 'the app is told the course voice is available: ' + JSON.stringify(r.data));
  let a = await say(sam, 'Buongiorno & <benvenuti>, "amici"!', { g: 'm' });
  const bytes = Buffer.from(await a.arrayBuffer());
  ok(a.status === 200 && a.headers.get('content-type') === 'audio/mpeg' && bytes.length > 1000 && /private/.test(a.headers.get('cache-control')), 'a sentence comes back as audio, cacheable only by the learner: ' + a.status);
  let seenAz = await azSeen();
  ok(seenAz.tts.length === 1 && /<voice name="it-IT-DiegoNeural">Buongiorno &amp; &lt;benvenuti&gt;, &quot;amici&quot;!<\/voice>/.test(seenAz.tts[0].ssml) && /xml:lang="it-IT"/.test(seenAz.tts[0].ssml) && /mp3$/.test(seenAz.tts[0].format), 'Azure gets escaped SSML for the man\'s voice: ' + JSON.stringify(seenAz.tts));
  await say(sam, 'Buongiorno & <benvenuti>, "amici"!', { g: 'm' }); await say(ada, 'Buongiorno & <benvenuti>, "amici"!', { g: 'm' });
  ok((await azSeen()).tts.length === 1, 'the same sentence is synthesised once, whoever asks');
  await say(sam, 'Ciao', { g: 'f' }); await say(sam, 'Ciao', { g: 'f', alt: '1' }); await say(sam, 'Ciao', { g: 'm', alt: '1' });
  seenAz = await azSeen();
  ok(seenAz.tts.slice(1).map((x) => x.ssml.match(/name="([^"]+)"/)[1]).join() === 'it-IT-ElsaNeural,it-IT-IsabellaNeural,it-IT-GiuseppeNeural', 'woman, second woman and second man each have their own voice');
  ok((await say(sam, '')).status === 400 && (await say(sam, 'a'.repeat(1501))).status === 400, 'empty and oversized text are refused');
  await azNext({ ttsStatus: 429 }); ok((await say(sam, 'Uno')).status === 503, 'Azure being busy is passed on as "try again"');
  await azNext({ ttsStatus: 401 }); ok((await say(sam, 'Due')).status === 502, 'a rejected key is a server fault, not the learner\'s');
  await azNext({});
  ok((await azSeen()).tts.length === 4, 'failed attempts store nothing');
  const big = 'Questa frase serve a consumare il limite giornaliero di caratteri del test. '.repeat(4).trim(); // about 300 characters
  ok((await say(sam, big)).status === 200, 'a long sentence within the daily allowance is made');
  a = await say(sam, 'Una frase nuova oltre il limite, abbastanza lunga da superare quello che resta per oggi.');
  ok(a.status === 429 && (await a.json()).error === 'daily_limit', 'new audio beyond the daily allowance is refused');
  ok((await say(sam, 'Ciao', { g: 'f' })).status === 200, 'audio that already exists stays free');

  await azNext({ bad: ['tutti'] });
  r = await check(sam, wav(1.5), 'Buongiorno a tutti.');
  ok(r.status === 200 && r.data.text === 'Buongiorno a tutti.' && r.data.score && r.data.score.overall === 75 && r.data.score.accuracy === 71 && r.data.words.length === 3 && r.data.words[2].error === 'Mispronunciation' && r.data.words[0].error === 'None', 'a read sentence comes back with scores per word: ' + JSON.stringify(r.data));
  seenAz = await azSeen();
  const scored = seenAz.stt.find((x) => x.pa), pa = scored && scored.pa;
  ok(pa && pa.ReferenceText === 'Buongiorno a tutti.' && pa.GradingSystem === 'HundredMark' && pa.Dimension === 'Comprehensive' && pa.EnableMiscue === 'True' && scored.bytes === 44 + 48000 && seenAz.stt.length === 2 && seenAz.stt.some((x) => !x.pa), 'Azure gets the reference sentence and the untouched audio, plus a plain transcription of the same recording: ' + JSON.stringify(seenAz.stt));
  await azNext({ text: 'Buongiorno a tutto.' });
  r = await check(sam, wav(1), 'Buongiorno a tutti.');
  ok(r.data.text === 'Buongiorno a tutto.' && r.data.score && r.data.score.overall === 94, 'a wrong word shows in what was heard even when its score is good: ' + JSON.stringify(r.data));
  await azNext({ text: 'Vorrei un caffè.' });
  r = await check(sam, wav(1));
  ok(r.status === 200 && r.data.text === 'Vorrei un caffè.' && r.data.score === null && (await azSeen()).stt.slice(-1)[0].pa === null && (await azSeen()).stt.length === 5, 'free speech is transcribed without scores: ' + JSON.stringify(r.data));
  await azNext({ nomatch: true });
  ok((r = await check(sam, wav(1), 'Ciao')).status === 200 && r.data.text === '' && r.data.score === null, 'nothing recognisable gives an empty answer, not an error');
  await azNext({});
  ok((await check(sam, Buffer.from('not audio at all, just some text bytes that are long enough to read'))).status === 400, 'anything but 16 kHz mono WAV is refused');
  ok((await check(sam, wav(1), 'Ciao', { 'X-Requested-With': 'other' })).status === 403, 'the speaking check only answers our own pages');
  ok((await check(sam, wav(31), 'Ciao')).status === 413, 'a scored reading longer than 30 seconds is refused');
  ok((r = await check(sam, wav(0.1), 'Ciao')).status === 200 && r.data.text === '', 'a click with no sound costs nothing');
  const before = (await azSeen()).stt.length;
  await check(sam, wav(8)); await check(sam, wav(8));
  r = await check(sam, wav(4));
  ok(r.status === 429 && r.data.error === 'daily_limit' && (await azSeen()).stt.length === before + 2, 'the daily speaking allowance holds: ' + r.status);

  // in the browser: a speaking drill played by the course voice and judged by the speaking check
  await p.goto(BASE + '/#options'); await p.waitForSelector('#opt-voice');
  await p.waitForFunction(() => ITALIANO.Speech.useRemote());
  await p.goto(BASE + '/#options'); await p.waitForSelector('#opt-voice');
  ok((await p.$$eval('#opt-voice option', (o) => o.map((x) => x.value).join())) === 'auto,device', 'the voice menu offers the course voice or the device, no Claude voice here');
  await azNext({ echo: true });
  const played = p.waitForResponse((x) => /\/api\/speech\/tts\?/.test(x.url()));
  await p.goto(BASE + '/#a1-01-sh'); await p.click('.intro .btn.primary');
  a = await played;
  ok(a.status() === 200 && /g=[mf]/.test(a.url()), 'the drill sentence is fetched from the course voice: ' + a.status());
  await p.waitForSelector('.mic');
  ok(await p.evaluate(() => ITALIANO.Speech.canListen()), 'the microphone button is offered');
  const judged = p.waitForResponse((x) => /\/api\/speech\/assess\?ref=/.test(x.url()), { timeout: 40000 });
  await p.click('.mic'); await p.waitForSelector('.mic.on'); await p.waitForTimeout(1500);
  if (await p.$('.mic.on')) await p.click('.mic');
  a = await judged;
  ok(a.status() === 200, 'the recording is accepted by the speaking check: ' + a.status());
  await p.waitForFunction(() => /out of 100/.test((document.querySelector('.heard') || {}).textContent || ''));
  ok(!(await p.$('.speak-target .miss')) && !!(await p.$('.speak-target .hit')), 'every word is marked as said well');
  await p.screenshot({ path: OUT + 'speak-scored.png' });
  finish();
})().catch((e) => finish(['CRASH ' + (e.stack || e)]));
