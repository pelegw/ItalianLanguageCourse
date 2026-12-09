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
  // open static files: revalidated every time (Cloudflare would otherwise cache them for days), security headers kept
  for (const p of ['/css/app.css', '/public/login.js', '/privacy', '/terms']) {
    const f = await fetch(BASE + p);
    ok(f.headers.get('cache-control') === 'private, no-cache', p + ' should send Cache-Control: private, no-cache, got ' + f.headers.get('cache-control'));
    ok(f.headers.get('x-content-type-options') === 'nosniff', p + ' should keep X-Content-Type-Options: nosniff');
    await f.arrayBuffer();
  }
  {
    const f1 = await fetch(BASE + '/css/app.css'); await f1.arrayBuffer();
    const etag = f1.headers.get('etag');
    ok(!!etag, '/css/app.css should have an ETag');
    const f2 = await fetch(BASE + '/css/app.css', { headers: { 'If-None-Match': etag || '' } });
    ok(f2.status === 304, '/css/app.css with If-None-Match should be 304, got ' + f2.status);
  }
  // pages link the versioned stylesheet (so phones holding a long-cached copy refetch); the plain link stays in index.html for the artifact
  for (const p of ['/login', '/privacy', '/terms']) {
    const t = (await anon('GET', p)).text;
    ok(t.includes('css/app.css?v=2') && !t.includes('css/app.css"'), p + ' should link css/app.css?v=2 only');
  }
  {
    const f = await fetch(BASE + '/css/app.css?v=2'); await f.arrayBuffer();
    ok(f.status === 200 && f.headers.get('cache-control') === 'private, no-cache', '/css/app.css?v=2 should be 200 with private, no-cache, got ' + f.status + ' ' + f.headers.get('cache-control'));
  }
  ok((await anon('GET', '/login')).text.includes('public/login.js?v=2') && (await anon('GET', '/privacy')).text.includes('public/legal.js?v=2'), 'login and legal pages should link their versioned scripts');
  for (const p of ['/public/login.js?v=2', '/public/legal.js?v=2']) {
    const f = await fetch(BASE + p); await f.arrayBuffer();
    ok(f.status === 200 && f.headers.get('cache-control') === 'private, no-cache', p + ' should be 200 with private, no-cache, got ' + f.status + ' ' + f.headers.get('cache-control'));
  }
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
  ok(r.text.includes('css/app.css?v=2') && !r.text.includes('css/app.css"'), 'the course page links css/app.css?v=2 only');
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
    if (m.type() === 'error' && !/40[13]|409|ERR_NETWORK_CHANGED|ERR_FAILED/.test(m.text())) errs.push('console: ' + m.text() + ' @ ' + (m.location().url || '')); });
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
  // header: language and sign-out reachable from every screen, and the header stays tidy in every language and width
  const headerShape = () => p.evaluate(() => {
    const box = (q) => document.querySelector(q).getBoundingClientRect(), W = window.innerWidth, [b, s, t] = ['.brand', '.stats', '.tabs'].map(box);
    const kids = [...document.getElementById('top').children, ...document.querySelector('.stats').children].map((e) => e.getBoundingClientRect());
    return { over: document.documentElement.scrollWidth - W, brandStats: Math.abs(b.top - s.top) < 20, tabsBelow: t.top >= Math.max(b.bottom, s.bottom) - 1, oneRow: Math.abs(b.top - t.top) < 20 && Math.abs(s.top - t.top) < 20, out: kids.some((k) => k.left < -0.5 || k.right > W + 0.5) };
  });
  const tidy = async (what, narrow) => {
    const m = await headerShape();
    ok(m.over <= 2 && !m.out, what + ': header overflows ' + JSON.stringify(m));
    ok(narrow ? m.brandStats && m.tabsBelow : m.oneRow, what + ': header rows wrong ' + JSON.stringify(m));
  };
  ok(await p.isVisible('#top-signout') && await p.isEnabled('#top-signout'), 'signed in: header sign-out is visible and enabled');
  // a held Enter and a fast double click only arm; nothing is sent to the server
  let logouts = 0; const countLogout = (rq) => { if (/auth\/logout/.test(rq.url())) logouts++; }; p.on('request', countLogout);
  await p.focus('#top-signout'); await p.keyboard.down('Enter'); await p.waitForSelector('#top-signout.sure'); await p.waitForTimeout(600);
  await p.keyboard.down('Enter'); await p.keyboard.down('Enter'); await p.waitForTimeout(300); await p.keyboard.up('Enter');
  ok(!/\/login$/.test(p.url()) && logouts === 0 && await p.isVisible('#top-signout.sure'), 'a held Enter only arms sign-out');
  await p.evaluate(() => { location.hash = 'listen'; }); await p.waitForTimeout(300);
  await p.dblclick('#top-signout'); await p.waitForTimeout(700);
  ok(!/\/login$/.test(p.url()) && logouts === 0 && await p.isVisible('#top-signout.sure'), 'a fast double click only arms sign-out');
  p.off('request', countLogout);
  await p.evaluate(() => { location.hash = 'review'; }); await p.waitForTimeout(300);
  await p.selectOption('#top-lang', 'ru'); await p.waitForTimeout(300);
  await tidy('1200px ru', false);
  await p.screenshot({ path: OUT + 'home-1200-ru-signedin.png', clip: { x: 0, y: 0, width: 1200, height: 100 } });
  const box = (q) => p.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: document.getElementById('top').getBoundingClientRect().height }; }, q);
  const meets = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
  for (const code of ['en', 'ru', 'he']) {
    await p.setViewportSize({ width: 900, height: 800 });
    await p.selectOption('#top-lang', code); await p.waitForTimeout(300);
    const calm900 = await box('#top-signout'); await p.click('#top-signout'); await p.waitForSelector('#top-signout.sure');
    const armed900 = await box('#top-signout');
    ok(calm900.h === armed900.h && Math.abs(calm900.w - armed900.w) < 1, '900px ' + code + ': arming changes the header (' + calm900.h + 'x' + calm900.w + ' -> ' + armed900.h + 'x' + armed900.w + ')');
    await p.evaluate(() => { location.hash = location.hash === '#review' ? 'listen' : 'review'; }); await p.waitForTimeout(300);
    await p.setViewportSize({ width: 360, height: 740 });
    await tidy('360px ' + code, true);
    await p.screenshot({ path: OUT + 'hdr-360-' + code + '-calm.png', clip: { x: 0, y: 0, width: 360, height: 110 } });
    const opt = await box('.opt-link'), before = await box('#top-signout');
    await p.click('#top-signout'); await p.waitForSelector('#top-signout.sure');
    await tidy('360px ' + code + ' asking', true);
    const armed = await box('#top-signout');
    ok(!meets(armed, opt), '360px ' + code + ': the armed button covers where Options was');
    ok(Math.abs(armed.l - before.l) < 1 && Math.abs(armed.r - before.r) < 1, '360px ' + code + ': the armed button moved (' + before.l + ' -> ' + armed.l + ')');
    await p.screenshot({ path: OUT + 'hdr-360-' + code + '-armed.png', clip: { x: 0, y: 0, width: 360, height: 110 } });
    await p.evaluate(() => { location.hash = location.hash === '#review' ? 'listen' : 'review'; }); await p.waitForTimeout(300);
    ok(!(await p.$('#top-signout.sure')), code + ': navigating disarms the sign-out button');
  }
  // the widest header there is: five-digit XP, a year of streak, in every language, signed in
  await p.setViewportSize({ width: 1200, height: 900 });
  const mine = await p.evaluate(() => ({ xp: ITALIANO.Store.s.xp, streak: ITALIANO.Store.s.streak }));
  for (const code of ['en', 'ru', 'he']) {
    await p.selectOption('#top-lang', code); await p.waitForTimeout(300);
    await p.evaluate(() => { const S = ITALIANO.Store.s; S.xp = 99999; S.streak = { last: new Date().toISOString().slice(0, 10), n: 365, best: 365 }; location.hash = location.hash === '#review' ? 'listen' : 'review'; }); // in memory only: nothing is saved
    await p.waitForTimeout(300);
    await tidy('1200px ' + code + ' xp 99999 streak 365', false);
    const slack = await p.evaluate(() => { const top = document.getElementById('top'), cs = getComputedStyle(top), w = (q) => document.querySelector(q).getBoundingClientRect().width; return top.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - w('.brand') - w('.tabs') - w('.stats') - 2 * parseFloat(cs.columnGap); });
    const webFont = await p.evaluate(() => { const loaded = (re) => [...document.fonts].some((f) => re.test(f.family) && f.status === 'loaded'); return loaded(/Source Serif/) && loaded(/Figtree/); }); // the header width depends on both families (tab labels and the rest); offline, the fallback fonts are wider
    ok(slack >= (webFont ? 25 : 0), '1200px ' + code + ' xp 99999 streak 365: the header has only ' + Math.round(slack) + 'px to spare');
    if (code === 'ru') await p.screenshot({ path: OUT + 'home-1200-ru-wide.png', clip: { x: 0, y: 0, width: 1200, height: 100 } });
    await p.evaluate((m) => { ITALIANO.Store.s.xp = m.xp; ITALIANO.Store.s.streak = m.streak; }, mine);
  }
  await p.setViewportSize({ width: 1200, height: 900 });
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(300);
  await p.evaluate(() => ITALIANO.Store.addXP(7));
  await p.waitForTimeout(4000);
  await ada.dev('ada@example.com');
  ok((await ada('GET', '/api/progress')).data.state.xp === 57, 'progress earned in the page reaches the server');
  await p.goto(BASE + '/#options'); await p.waitForSelector('#opt-account');
  ok(/ada@example\.com/.test(await p.textContent('#opt-account')), 'options shows who is signed in');
  ok(!(await p.$('#opt-people')), 'a learner sees no people link');
  await p.goto(BASE + '/#people'); await p.waitForTimeout(300);
  ok(!(await p.$('.people')), 'a learner cannot open the people screen');
  // signing out with the server out of reach keeps the learner signed in with their progress
  await p.goto(BASE + '/#review'); await p.waitForSelector('.dot.synced');
  const xpBefore = await p.evaluate(() => ITALIANO.Store.s.xp);
  await p.evaluate(() => ITALIANO.Store.addXP(11));
  await p.route('**/api/**', (rt) => rt.abort());
  await p.click('#top-signout'); await p.waitForSelector('#top-signout.sure'); await p.waitForTimeout(500); await p.click('#top-signout');
  await p.waitForFunction(() => /still signed in/.test((document.getElementById('toast') || {}).textContent || ''));
  ok(!/\/login$/.test(p.url()) && await p.isEnabled('#top-signout'), 'a failed sign-out leaves the learner on the page with a working button');
  ok((await p.evaluate(() => ITALIANO.Store.s.xp)) === xpBefore + 11 && (await p.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => /state/.test(k)) || '') || '{}').xp)) === xpBefore + 11, 'a failed sign-out keeps the progress on this device');
  await p.unroute('**/api/**');
  // sign out from the header: the first press only asks, the second leaves; and the sign-in gate is back
  await p.goto(BASE + '/#review'); await p.click('#top-signout'); await p.waitForSelector('#top-signout.sure');
  ok(!/\/login$/.test(p.url()), 'the first press on header sign-out does not leave');
  await p.waitForTimeout(500); await p.click('#top-signout'); await p.waitForURL(/\/login$/);
  await p.goto(BASE + '/'); await p.waitForURL(/\/login$/);
  ok((await ada('GET', '/api/progress')).data.state.xp === xpBefore + 11, 'progress made while the server was out of reach is saved by the later sign-out');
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
  // a learner whose saved language is Hebrew gets the right-to-left page on a fresh browser, without a reload
  ok((await gina2('PUT', '/api/progress/state', { t: Date.now(), xp: 1, units: {}, prefs: { lang: 'he' } })).status === 200, 'save a Hebrew preference');
  const ctx2 = await b.newContext({ viewport: { width: 1200, height: 900 } }), p2 = await ctx2.newPage(); p2.setDefaultTimeout(15000);
  await p2.goto(BASE + '/login'); await p2.fill('#dev-email', 'gina@example.com'); await p2.click('#dev button');
  await p2.waitForSelector('.dot.synced'); await p2.waitForTimeout(300);
  ok(await p2.evaluate(() => document.documentElement.dir === 'rtl' && document.documentElement.lang === 'he'), 'a stored Hebrew preference sets lang and dir without a reload');
  // the saved language arrives on a screen other than the home page: the whole page follows, not just the header
  await gina2('PUT', '/api/progress/state', { t: Date.now(), xp: 1, units: {}, prefs: { lang: 'en' } });
  await p2.goto(BASE + '/#options'); await p2.reload();
  await p2.waitForFunction(() => (document.getElementById('opt-lang') || {}).value === 'en' && document.documentElement.dir === 'ltr');
  ok((await p2.textContent('.block-head .eyebrow')) === 'Options', 'a saved language arriving on Options turns the whole page, not only the header');
  await ctx2.close();
  // ---- signing out never wipes progress the server has not stored ----
  const serverXp = async () => (await gina2('GET', '/api/progress')).data.state.xp;
  const signInGina = async () => {
    const c = await b.newContext({ viewport: { width: 1200, height: 900 } }), pg = await c.newPage(); pg.setDefaultTimeout(15000);
    pg.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
    await pg.goto(BASE + '/login'); await pg.fill('#dev-email', 'gina@example.com'); await pg.click('#dev button');
    await pg.waitForSelector('.dot.synced'); await pg.waitForSelector('#top-signout:not([disabled])');
    return { c, pg };
  };
  const tryOut = async (pg) => {
    await pg.click('#top-signout'); await pg.waitForSelector('#top-signout.sure'); await pg.waitForTimeout(500); await pg.click('#top-signout');
    await Promise.race([pg.waitForURL(/\/login$/, { timeout: 14000 }), pg.waitForSelector('#toast.on', { timeout: 14000 })]).catch(() => {});
    await pg.waitForTimeout(300);
    return /\/login$/.test(pg.url());
  };
  const localXp = (pg) => pg.evaluate(() => ITALIANO.Store.s.xp);
  const slow = (ms, status) => async (rt) => { if (rt.request().method() !== 'PUT') return rt.continue(); await new Promise((r) => setTimeout(r, ms)); return status ? rt.fulfill({ status, contentType: 'application/json', body: '{}' }) : rt.continue(); };
  let g = await signInGina(), base = await serverXp();
  // a: a save is in flight and then fails
  await g.pg.route('**/api/progress/state', slow(2500, 500));
  await g.pg.evaluate(() => ITALIANO.Store.addXP(5)); await g.pg.waitForTimeout(2900);
  ok(!(await tryOut(g.pg)) && (await localXp(g.pg)) === base + 5, 'sign-out while a save is failing stays signed in with the progress kept');
  await g.pg.unroute('**/api/progress/state'); await g.pg.waitForSelector('#toast:not(.on)');
  ok((await tryOut(g.pg)) && (await serverXp()) === base + 5, 'after the failed save, the next sign-out uploads it first: ' + (await serverXp()) + ' vs ' + (base + 5));
  await g.c.close();
  // b: a newer change is made while a slow save is running
  g = await signInGina(); base = await serverXp();
  await g.pg.route('**/api/progress/state', slow(2500));
  await g.pg.evaluate(() => ITALIANO.Store.addXP(5)); await g.pg.waitForTimeout(2900);
  await g.pg.evaluate(() => ITALIANO.Store.addXP(7));
  ok((await tryOut(g.pg)) && (await serverXp()) === base + 12, 'sign-out during a slow save also uploads the newer change: ' + (await serverXp()) + ' vs ' + (base + 12));
  await g.c.close();
  // c: saved progress could not be loaded when the page opened
  g = await signInGina(); base = await serverXp();
  await g.pg.route('**/api/progress', (rt) => rt.fulfill({ status: 500, contentType: 'application/json', body: '{}' }));
  await g.pg.reload(); await g.pg.waitForSelector('.dot.waiting'); await g.pg.waitForSelector('#top-signout:not([disabled])');
  await g.pg.evaluate(() => ITALIANO.Store.addXP(5));
  ok(!(await tryOut(g.pg)) && (await localXp(g.pg)) === base + 5, 'sign-out when progress never loaded stays signed in with the progress kept');
  await g.pg.unroute('**/api/progress'); await g.pg.waitForSelector('#toast:not(.on)');
  ok((await tryOut(g.pg)) && (await serverXp()) === base + 5, 'once the server answers, the sign-out loads, uploads, then leaves: ' + (await serverXp()) + ' vs ' + (base + 5));
  await g.c.close();
  // a change made while sign-out's own requests are running is kept, not wiped, and the same learner's next sign-in uploads it
  g = await signInGina(); base = await serverXp();
  await g.pg.route('**/api/auth/logout', async (rt) => { await new Promise((r) => setTimeout(r, 1500)); return rt.continue(); });
  await g.pg.click('#top-signout'); await g.pg.waitForSelector('#top-signout.sure'); await g.pg.waitForTimeout(500); await g.pg.click('#top-signout');
  await g.pg.waitForTimeout(400); await g.pg.evaluate(() => ITALIANO.Store.addXP(5));
  await g.pg.waitForURL(/\/login$/, { timeout: 10000 });
  await g.pg.fill('#dev-email', 'gina@example.com'); await g.pg.click('#dev button');
  await g.pg.waitForSelector('.dot.synced'); await g.pg.waitForTimeout(3500);
  ok((await serverXp()) === base + 5, 'a change made during sign-out is uploaded at the next sign-in: ' + (await serverXp()) + ' vs ' + (base + 5));
  await g.c.close();
  // a request that never answers: the button comes back with the toast after about 15 s, still signed in
  g = await signInGina();
  await g.pg.route('**/api/auth/logout', () => {}); // never answered
  await g.pg.click('#top-signout'); await g.pg.waitForSelector('#top-signout.sure'); await g.pg.waitForTimeout(500); await g.pg.click('#top-signout');
  ok(await g.pg.isDisabled('#top-signout'), 'sign-out waits on the request');
  await g.pg.waitForSelector('#toast.on', { timeout: 20000 });
  ok(!/\/login$/.test(g.pg.url()) && await g.pg.isEnabled('#top-signout'), 'an unanswered logout request ends in the toast with the button usable again');
  await g.c.close();
  // the same for a save that never answers
  g = await signInGina();
  await g.pg.route('**/api/progress/state', () => {});
  await g.pg.evaluate(() => ITALIANO.Store.addXP(5));
  await g.pg.click('#top-signout'); await g.pg.waitForSelector('#top-signout.sure'); await g.pg.waitForTimeout(500); await g.pg.click('#top-signout');
  await g.pg.waitForSelector('#toast.on', { timeout: 20000 });
  ok(!/\/login$/.test(g.pg.url()) && await g.pg.isEnabled('#top-signout') && (await localXp(g.pg)) >= 5, 'an unanswered save ends in the toast, progress kept');
  await g.c.close();
  // ---- a browser copy that was never in step with the account must not replace its saved history ----
  const history = () => gina2('PUT', '/api/progress/state', { t: Date.now(), xp: 500, units: { 'a1-01': { done: 1 } }, prefs: { lang: 'en' } });
  const intact = async (what) => { const s = (await gina2('GET', '/api/progress')).data.state; ok(s.xp === 500 && s.units['a1-01'] && s.units['a1-01'].done, what + ': the account keeps its history, has ' + JSON.stringify({ xp: s.xp, units: Object.keys(s.units) })); };
  const blankGina = async (route) => { // a fresh browser, signed in, with the first load of saved progress held up or failing
    const c = await b.newContext({ viewport: { width: 1200, height: 900 } }), pg = await c.newPage(); pg.setDefaultTimeout(15000);
    pg.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
    await pg.route('**/api/progress', route);
    await pg.goto(BASE + '/login'); await pg.fill('#dev-email', 'gina@example.com'); await pg.click('#dev button');
    await pg.waitForSelector('.home'); await pg.waitForSelector('#top-signout:not([disabled])');
    return { c, pg };
  };
  const fail = (rt) => rt.fulfill({ status: 500, contentType: 'application/json', body: '{}' });
  // first load fails, work is done, the server comes back: sign-out
  await history();
  g = await blankGina(fail); await g.pg.waitForSelector('.dot.waiting');
  await g.pg.evaluate(() => ITALIANO.Store.addXP(5));
  ok(!(await tryOut(g.pg)), 'blank browser, first load failed: sign-out stays while the server is out of reach');
  await g.pg.unroute('**/api/progress'); await g.pg.waitForSelector('#toast:not(.on)');
  await tryOut(g.pg); await intact('blank browser, sign-out after a failed first load');
  await g.c.close();
  // the same, recovered by the browser coming back online
  await history();
  g = await blankGina(fail); await g.pg.waitForSelector('.dot.waiting');
  await g.pg.evaluate(() => ITALIANO.Store.addXP(5));
  await g.pg.unroute('**/api/progress'); await g.pg.evaluate(() => window.dispatchEvent(new Event('online')));
  await g.pg.waitForSelector('.dot.synced'); await g.pg.waitForTimeout(3500);
  await intact('blank browser, recovery by the online event');
  ok((await localXp(g.pg)) === 500, 'the blank browser takes the account copy: ' + await localXp(g.pg));
  await g.c.close();
  // a language picked while the first load is still running (the pick is lost: it lives in the document that is replaced)
  await history();
  g = await blankGina(async (rt) => { await new Promise((r) => setTimeout(r, 2500)); return rt.continue(); });
  await g.pg.selectOption('#top-lang', 'ru');
  await g.pg.waitForSelector('.dot.synced'); await g.pg.waitForTimeout(3500);
  await intact('blank browser, language picked during the first load');
  ok(await g.pg.evaluate(() => ITALIANO.lang()) === 'en', 'the language picked during the first load is lost, the saved one stands');
  await g.c.close();
  // an in-step browser (it has loaded this account before) goes offline, reloads, earns XP: that is kept and uploaded
  await history();
  g = await signInGina();
  await g.pg.route(/\/api\/progress/, (rt) => rt.abort()); await g.pg.reload(); await g.pg.waitForSelector('.dot.waiting'); // the account is reachable, its saved progress is not
  await g.pg.evaluate(() => ITALIANO.Store.addXP(5));
  await g.pg.unroute(/\/api\/progress/); await g.pg.waitForSelector('#top-signout:not([disabled])');
  ok((await tryOut(g.pg)) && (await serverXp()) === 505, 'in-step browser, offline reload then sign-out: server has old + new: ' + (await serverXp()));
  await g.c.close();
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
