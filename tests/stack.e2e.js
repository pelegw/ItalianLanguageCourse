// Plays through the self-hosted stack (nginx + app + Postgres): the gate, joining with the invite code, sync, the people screen.
// Run by tests/stack.sh, which starts a throwaway copy of the stack with DEV_LOGIN=1, admin boss@example.com and the code below.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8099';
const CODE = 'Italy2026!!!';
const errs = [];
const ok = (cond, what) => { if (!cond) errs.push(what); };
const H = { 'Content-Type': 'application/json', 'X-Requested-With': 'italiano' };
let browser = null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const finish = (extra) => { console.log('ERRORS ' + JSON.stringify(errs.concat(extra || []))); (browser ? browser.close().catch(() => {}) : Promise.resolve()).then(() => process.exit(0)); };

// A minimal cookie-keeping client, one per pretend person. It says it is desktop Chrome (the server does not record
// sign-ins from scripts, and Node's own user-agent is one), unless told otherwise.
const UA = { chrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
  webview: 'Mozilla/5.0 (Linux; Android 14; Pixel 8; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36', curl: 'curl/8.5.0' };
function client(ua) {
  const jar = {};
  const call = async (method, path, body, headers) => {
    const r = await fetch(BASE + path, { method, redirect: 'manual', signal: AbortSignal.timeout(15000), body: body ? JSON.stringify(body) : undefined,
      headers: Object.assign({ Cookie: Object.entries(jar).map(([k, v]) => k + '=' + v).join('; '), 'User-Agent': ua || UA.chrome }, method === 'GET' ? {} : H, headers) });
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
  for (const p of ['/js/core.js', '/content/a1.js', '/content/lang/ru.js', '/api/me', '/api/progress']) ok((await anon('GET', p)).status === 401, p + ' should be 401 signed out');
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
  // pages link the versioned stylesheet (so phones holding a long-cached copy refetch); the plain link stays in index.html for a page served without nginx (tests/run.sh)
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
  // sign-in problems (who cannot get in, and how recent attempts ended): admins only
  const access = async (qs) => (await boss('GET', '/api/admin/access' + (qs || ''))).data;
  ok((await anon('GET', '/api/admin/access')).status === 401 && (await ada('GET', '/api/admin/access')).status === 403, 'sign-in problems: 401 signed out, 403 for a learner');
  ok((await ada.dev('ada@example.com')).data.status === 'active', 'a returning learner is not asked for the code again');
  r = await ada('GET', '/');
  ok(r.status === 200 && /italiano-backend/.test(r.text), 'learner gets the course page with the backend tag');
  ok(r.text.includes('css/app.css?v=2') && !r.text.includes('css/app.css"'), 'the course page links css/app.css?v=2 only');
  ok((await ada('GET', '/js/core.js')).status === 200, 'learner gets the scripts');
  // the course version (nginx/version.sh): answered by nginx to anyone, never stored, and the same value in the page
  {
    const f = await fetch(BASE + '/api/version', { redirect: 'manual' });
    const v = ((await f.json().catch(() => ({}))) || {}).v;
    ok(f.status === 200 && /^application\/json/.test(f.headers.get('content-type') || ''), '/api/version signed out should be 200 JSON, got ' + f.status + ' ' + f.headers.get('content-type'));
    ok(f.headers.get('cache-control') === 'no-store' && f.headers.get('x-content-type-options') === 'nosniff', '/api/version should send Cache-Control: no-store and nosniff, got ' + f.headers.get('cache-control') + ' ' + f.headers.get('x-content-type-options'));
    ok(/^[0-9a-f]{16}$/.test(v || ''), '/api/version should give 16 hex, got ' + v);
    const tags = r.text.match(/<head><meta name="italiano-backend" content="api\/"><meta name="italiano-version" content="([^"]*)">/);
    ok(tags && tags[1] === v, 'the course page carries <meta name="italiano-version"> with the same value as /api/version: ' + (tags && tags[1]) + ' vs ' + v);
    ok((r.text.match(/italiano-version/g) || []).length === 1, 'the course page has one version tag');
  }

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
  // a large progress document (bigger than nginx's proxy buffers) goes in and comes back whole
  {
    const notes = {}; for (let i = 0; i < 4000; i++) notes['n' + i] = 'x'.repeat(100);
    ok((await boss('PUT', '/api/progress/srs', { t: 1, c: notes })).status === 200, 'a large progress document is saved');
    r = await boss('GET', '/api/progress');
    ok(r.status === 200 && r.data.srs && Object.keys(r.data.srs.c).length === 4000, 'and read back whole through nginx: ' + r.status + ' ' + (r.text || '').length);
  }

  // ---- blocking ends the session at once and the code does not undo it ----
  await boss('PATCH', '/api/admin/users/' + adaRow.id, { status: 'blocked' });
  ok((await ada('GET', '/api/me')).status === 401 && (await ada('GET', '/js/core.js')).status === 401, 'blocked learner is out immediately');
  ok((await ada.dev('ada@example.com')).data.status === 'blocked', 'blocked learner cannot sign back in');
  let acc = await access();
  ok(acc.now.blocked.some((u) => u.email === 'ada@example.com' && u.id === adaRow.id) && acc.events[0].kind === 'blocked' && acc.events[0].email === 'ada@example.com' && acc.events[0].via === 'dev' && acc.events[0].user_status === 'blocked',
    'a blocked person and their refused sign-in show on the sign-in problems screen: ' + JSON.stringify({ blocked: acc.now.blocked, top: acc.events[0] }));
  ok((await ada.join(CODE)).status === 400, 'nor register again');
  await boss('PATCH', '/api/admin/users/' + adaRow.id, { status: 'active' });
  ok(!(await access()).now.blocked.some((u) => u.email === 'ada@example.com'), 'unblocked: no longer listed as blocked');
  const leo = client(); await leo.dev('leo@example.com'); await leo.join(CODE);
  await leo('POST', '/api/auth/logout');
  ok((await leo('GET', '/api/me')).status === 401, 'signed out after logout');
  // a newcomer half way through the invite code
  const fay = client(); await fay.dev('fay@example.com'); await fay.join('wrong-1'); await fay.join('wrong-2');
  r = await boss('GET', '/api/admin/access'); acc = r.data;
  const fayT = acc.now.tickets.find((x) => x.email === 'fay@example.com');
  ok(fayT && fayT.tries === 2 && fayT.left === 3 && fayT.left_s > 0 && fayT.left_s <= 900, 'a pending ticket shows with its tries and time left: ' + JSON.stringify(fayT));
  ok(!/token_hash/.test(r.text) && acc.events[0].kind === 'code_wait' && acc.events[0].email === 'fay@example.com', 'the attempt reads "waiting for the code", and no token goes out: ' + JSON.stringify(acc.events[0]));
  ok(acc.limits.tries === 5 && acc.limits.ticket_min === 15 && acc.limits.keep_days === 30 && acc.now.google === true && acc.now.open === true && acc.now.slow.limit === 30 && acc.now.slow.count >= 8 && acc.now.slow.wait_s === 0,
    'limits and the live state: ' + JSON.stringify({ limits: acc.limits, slow: acc.now.slow }));
  ok((await fay.join(CODE)).data.status === 'active', 'fay joins');
  acc = await access('?all=1');
  ok((acc.events.find((e) => e.email === 'fay@example.com') || {}).kind === 'joined' && !(await access()).events.some((e) => e.email === 'fay@example.com') && !(await access()).now.tickets.some((x) => x.email === 'fay@example.com'),
    'once she joins, her attempt reads "joined" and leaves the problems list and the tickets');
  await boss('DELETE', '/api/admin/users/' + (await boss('GET', '/api/admin/users')).data.users.find((u) => u.email === 'fay@example.com').id);
  ok(!(await access('?all=1&limit=50')).events.some((e) => e.email === 'fay@example.com'), 'deleting a person also deletes their sign-in attempts');

  // ---- in the browser ----
  // a pretend microphone, so the speaking check can be played through
  const b = browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } });
  const p = await ctx.newPage();
  p.setDefaultTimeout(15000);
  const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });
  p.on('console', (m) => { // ERR_NETWORK_CHANGED is this machine's network (Docker creating or removing interfaces), not the app.
    // (a 404 for "non registrata" is the not-recorded line answered on purpose, in the recordings-only check)
    if (m.type() === 'error' && !/40[13]|409|ERR_NETWORK_CHANGED|ERR_FAILED/.test(m.text()) && !(/404/.test(m.text()) && /non\+registrata/.test(m.location().url || ''))) errs.push('console: ' + m.text() + ' @ ' + (m.location().url || '')); });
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
  ok(!(await p.$('#opt-people')) && !(await p.$('#opt-access')), 'a learner sees no people or sign-in problems link');
  await p.goto(BASE + '/#people'); await p.waitForTimeout(300);
  ok(!(await p.$('.people')), 'a learner cannot open the people screen');
  await p.goto(BASE + '/#access'); await p.waitForTimeout(300);
  ok(!(await p.$('.access')), 'nor the sign-in problems screen');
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
  acc = await access('?all=1&limit=2');
  ok(acc.events[0].kind === 'in' && acc.events[0].email === 'gina@example.com' && acc.events[0].via === 'google' && acc.events[0].device === 'Windows, Chrome' && acc.events[1].kind === 'joined' && acc.events[1].email === 'gina@example.com',
    'Google sign-ins are recorded with the address Google confirmed: ' + JSON.stringify(acc.events));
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
  const history = () => gina2('PUT', '/api/progress/state', { t: Date.now(), xp: 500, units: { 'a1-01': { done: 1 } }, prefs: { lang: 'en' }, ep: { A1: 2 } }); // history on today's A1 (content number 2)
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
  // what comes back, and how the sign-in problems screen then names the attempt
  const refused = { 'an unverified address': [{ email_verified: false }, 'unverified', ''], 'a forged signature': [{ forged: true }, 'failed', 'signature'], 'an unsigned token': [{ alg: 'none' }, 'failed', 'signature'],
    'a token for another app': [{ aud: 'someone-else' }, 'failed', 'audience'], 'a token from another issuer': [{ iss: 'https://evil.example' }, 'failed', 'issuer'], 'an expired token': [{ expired: true }, 'failed', 'expiry'],
    'a replayed token (wrong nonce)': [{ nonce: 'stale' }, 'failed', 'nonce'], 'a token signed with an unknown key': [{ kid: 'nope' }, 'failed', 'signature'], 'a mismatched state': [{ state: 'forged-state' }, 'late', 'state'],
    'a cancelled sign-in': [{ cancel: true }, 'cancelled', 'access_denied'] };
  for (const what in refused) {
    const c = client(), [who, kind, detail] = refused[what];
    const where = await google(c, Object.assign({ email: 'mallory@example.com' }, who));
    ok(where === '/login?s=error', what + ' should be refused, got ' + where);
    const e = (await access('?limit=1')).events[0];
    ok(e && e.kind === kind && e.detail === detail && e.email === null && e.device === 'Windows, Chrome', what + ' should be recorded as ' + kind + '/' + detail + ', got ' + JSON.stringify(e));
    ok((await c('GET', '/api/me')).status === 401 && (await c.join(CODE)).status === 400, what + ' leaves no session and no sign-up ticket');
  }
  // someone else's finished Google round trip cannot be pasted into another browser
  const victim = client();
  ok((await google(client(), { email: 'gina@example.com' }, victim)) === '/login?s=error' && (await victim('GET', '/api/me')).status === 401, 'a callback without the browser that started it is refused');
  let top = (await access('?limit=1')).events[0];
  ok(top.kind === 'late' && top.detail === 'no_cookie' && top.email === null, 'and is recorded as late, without a cookie: ' + JSON.stringify(top));
  // a made-up or stale code is the visitor's side, not the server's; an error alongside a code is still a refusal
  const handMade = async (params) => {
    const c = client(), st = new URL((await c('GET', '/api/auth/google')).loc).searchParams.get('state');
    const where = ((await c('GET', '/api/auth/google/callback?' + new URLSearchParams(Object.assign({ state: st }, params)))).loc || '').replace(BASE, '');
    return { where, e: (await access('?limit=1')).events[0] };
  };
  let hm = await handMade({ code: 'junk' });
  ok(hm.where === '/login?s=error' && hm.e.kind === 'late' && hm.e.detail === 'code', 'a junk code is refused and recorded as late/code, not as a server failure: ' + JSON.stringify(hm));
  hm = await handMade({ code: 'junk', error: 'access_denied' });
  ok(hm.where === '/login?s=error' && hm.e.kind === 'cancelled' && hm.e.detail === 'access_denied', 'an error with a code is refused as cancelled: ' + JSON.stringify(hm));
  // went to Google and never came back (the tests count that after 3 seconds, not 10 minutes)
  const newest = async () => (await access('?all=1&limit=1')).events[0];
  const iphone = client(UA.iphone);
  r = await iphone('GET', '/api/auth/google');
  let first = await newest();
  ok(r.status === 302 && first.kind === 'at_google' && first.device === 'iPhone, Safari' && first.inapp === false && first.email === null && first.via === 'google', 'leaving for Google is recorded: ' + JSON.stringify(first));
  await iphone('GET', '/api/auth/google'); // a double tap
  top = await newest();
  ok(top.id !== first.id && top.kind === 'at_google' && !(await access('?all=1&limit=5')).events.some((e) => e.id === first.id), 'a double tap leaves one attempt, not two');
  first = top;
  await sleep(3500);
  ok((await access('?all=1&limit=5')).events.find((e) => e.id === first.id).kind === 'no_return', 'not back in time: "did not come back"');
  await sleep(3000); // well past the 5-second double-tap rule
  await iphone('GET', '/api/auth/google');
  let evs = (await access('?all=1&limit=5')).events;
  ok((evs.find((e) => e.id === first.id) || {}).kind === 'retried' && evs[0].kind === 'at_google' && evs[0].id !== first.id, 'trying again from the same browser marks the first attempt as retried: ' + JSON.stringify(evs.slice(0, 2)));
  await client(UA.webview)('GET', '/api/auth/google');
  top = await newest();
  ok(top.inapp === true && top.device === 'Android, Chrome', 'a browser inside another app is marked: ' + JSON.stringify(top));
  await client(UA.curl)('GET', '/api/auth/google');
  ok((await newest()).id === top.id, 'a script going to Google is not recorded');
  for (let i = 0; i < 3; i++) await client()('GET', '/api/auth/google');
  await sleep(3500);
  acc = await access();
  ok(acc.now.last_day.no_return >= 3 && acc.now.last_day.failed >= 3, 'attempts in the last 24 hours that never came back, and server-side failures, are counted: ' + JSON.stringify(acc.now.last_day));
  require('fs').writeFileSync(OUT + 'access.json', JSON.stringify(await access('?limit=4'), null, 1));
  // paging
  const pA = await access('?all=1&limit=5'), pB = await access('?all=1&limit=5&before=' + pA.events[4].id);
  ok(pA.events.length === 5 && pA.more === true && pB.events.length === 5 && pB.events.every((e) => Number(e.id) < Number(pA.events[4].id)), 'attempts come in pages, newest first');
  ok((await access('?all=1&limit=500')).events.length <= 50 && (await access('?all=1&limit=0&before=x')).events.length === 20, 'page size is kept between 1 and 50; a bad "before" is ignored');
  // in a real browser, Google refusing on its own page (as it does for an app still in "Testing")
  {
    const c = await b.newContext({ viewport: { width: 360, height: 740 } }), pg = await c.newPage(); pg.setDefaultTimeout(15000);
    await setNext({ stuck: true });
    await pg.goto(BASE + '/login'); await pg.click('#google'); await pg.waitForFunction(() => /Access blocked/.test(document.body.textContent));
    top = await newest();
    ok(top.kind === 'at_google' && top.device === 'Linux, Chrome', 'a browser stuck at Google shows as being there: ' + JSON.stringify(top));
    await c.close(); await setNext({});
  }
  // ---- the sign-in problems screen, on a phone, in three languages ----
  const ugo = client(); await ugo.dev('ugo@example.com'); await ugo.join(CODE);
  await boss('PATCH', '/api/admin/users/' + (await boss('GET', '/api/admin/users')).data.users.find((u) => u.email === 'ugo@example.com').id, { status: 'blocked' });
  {
    const c = await b.newContext({ viewport: { width: 360, height: 740 } }), pa = await c.newPage(); pa.setDefaultTimeout(15000);
    pa.on('pageerror', (e) => errs.push('access PAGEERR ' + e.message));
    await pa.goto(BASE + '/login'); await pa.fill('#dev-email', 'boss@example.com'); await pa.click('#dev button'); await pa.waitForSelector('.home');
    await pa.goto(BASE + '/#options'); await pa.click('#opt-access');
    await pa.waitForSelector('.access .access-row[data-kind]');
    const wide = () => pa.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok((await wide()) <= 0, '360px: the sign-in problems screen does not scroll sideways (' + await wide() + 'px)');
    const text = await pa.textContent('.access');
    ok(await pa.isVisible('#acc-lost') && await pa.isVisible('#acc-failed') && /Testing/.test(text) && await pa.$eval('.access-help', (d) => d.open) && /iPhone, Safari/.test(text) && /opened inside another app/.test(text), 'the screen shows both banners, opens the help, and shows devices');
    ok(await pa.$eval('.access-help ul', (u) => getComputedStyle(u).listStyleType === 'disc'), 'the help list has bullets');
    ok(await pa.isVisible('.access-row[data-email="ugo@example.com"]') && await pa.isVisible('.access-row[data-email="zoe@example.com"]'), 'blocked people are listed under "Right now"');
    await pa.screenshot({ path: OUT + 'access-360.png', fullPage: true });
    await pa.click('.access-row[data-email="ugo@example.com"] button');
    await pa.waitForSelector('.access-row[data-email="ugo@example.com"]', { state: 'detached' });
    ok((await ugo.dev('ugo@example.com')).data.status === 'active', 'unblocked from the sign-in problems screen');
    await pa.click('#acc-all'); await pa.waitForSelector('#acc-all.primary');
    ok(!!(await pa.$('.access-row[data-kind="in"]')) && !!(await pa.$('#acc-more')), '"Everyone" adds those who got in, a page at a time');
    const shown = await pa.$$eval('.access-row[data-kind]', (x) => x.length);
    await pa.route(/\/api\/admin\/access\?/, (rt) => rt.abort()); // the next page fails: a message and a button where the list ends
    await pa.click('#acc-more'); await pa.waitForSelector('.acc-fail button');
    await pa.unroute(/\/api\/admin\/access\?/); await pa.click('.acc-fail button');
    await pa.waitForFunction((n) => document.querySelectorAll('.access-row[data-kind]').length > n, shown);
    const loaded = await pa.$$eval('.access-row[data-kind]', (x) => x.length);
    await pa.click('.access-help summary'); // closed by hand: stays closed through the language switch
    // every new English string has a Russian and a Hebrew translation
    const src = require('fs').readFileSync(require('path').join(__dirname, '../js/app.js'), 'utf8');
    const part = src.slice(src.indexOf('/* ---------- sign-in problems'), src.indexOf('function optionsView'));
    const str = (m) => JSON.parse('"' + m[1] + '"');
    const keys = [...new Set([...part.matchAll(/\bt\("((?:[^"\\]|\\.)*)"/g)].map(str)
      .concat(...[...part.matchAll(/\/\* i18n:start \*\/([\s\S]*?)\/\* i18n:end \*\//g)].map((x) => [...x[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(str).filter((s) => /[a-z]{3}/.test(s) && /^[A-Z]/.test(s))))
      .concat(['Sign-in problems', 'Someone cannot get in? See sign-in problems']))];
    ok(keys.length > 50, 'found the new strings: ' + keys.length);
    for (const [code, script] of [['ru', /[А-Яа-я]{4}/], ['he', /[א-ת]{3}/]]) {
      await pa.selectOption('#top-lang', code); await pa.waitForSelector('.access .access-row[data-kind]'); await pa.waitForTimeout(300);
      ok(script.test(await pa.textContent('.access')) && (code !== 'he' || await pa.evaluate(() => document.documentElement.dir === 'rtl')), code + ': the sign-in problems screen is translated');
      ok((await wide()) <= 0, '360px ' + code + ': the sign-in problems screen does not scroll sideways (' + await wide() + 'px)');
      ok(await pa.isVisible('#acc-all.primary') && (await pa.$$eval('.access-row[data-kind]', (x) => x.length)) === loaded && !(await pa.$eval('.access-help', (d) => d.open)), code + ': the list, its length and the help block stay as they were');
      const missing = await pa.evaluate((ks) => ks.filter((k) => ITALIANO.t(k) === k), keys);
      ok(!missing.length, code + ': strings without a translation: ' + JSON.stringify(missing));
      await pa.screenshot({ path: OUT + 'access-360-' + code + '.png', fullPage: true });
    }
    await pa.selectOption('#top-lang', 'en'); await pa.waitForSelector('.access .access-row[data-kind]');
    // a failed switch of list: one note under the buttons, however often it fails, and "Try again" makes the same switch
    await pa.route(/\/api\/admin\/access\?/, (rt) => rt.abort());
    await pa.click('#acc-problems'); await pa.waitForSelector('.acc-fail button');
    await pa.click('.acc-fail button'); await pa.waitForTimeout(500);
    ok((await pa.$$('.acc-fail')).length === 1 && await pa.isVisible('#acc-all.primary'), 'a failed switch shows one note and leaves the list as it was');
    await pa.unroute(/\/api\/admin\/access\?/); await pa.click('.acc-fail button');
    await pa.waitForSelector('#acc-problems.primary');
    ok(!(await pa.$('.acc-fail')), '"Try again" makes the switch that failed');
    await c.close();
  }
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
  ok(/Azure/.test(await legal.textContent('#body')) && (await legal.$$('#body h2')).length === 9, 'the privacy notice says where the voice goes');
  ok(/sent through the course server to Anthropic/.test(await legal.textContent('#body')) && /Anthropic: the tutor/.test(await legal.textContent('#body')), 'and where the tutor\'s messages go');
  ok(/short record of sign-in attempts for 30 days/.test(await legal.textContent('#body')) && /and the recent sign-in attempts/.test(await legal.textContent('#body')), 'the privacy notice tells of the sign-in record');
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
  // text the tutor wrote: sent in the body, made in memory, never stored, still within the learner's daily allowance
  {
    const dcx = (...args) => require('child_process').execFileSync('docker', ['compose', '--env-file', '/dev/null', '-f', 'compose.yml', '-f', 'tests/compose.mock.yml', ...args],
      { cwd: require('path').join(__dirname, '..'), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const files = () => Number(dcx('exec', '-T', 'app', 'sh', '-c', 'find "${MEDIA_DIR:-/data/media}" -type f | wc -l').trim());
    const sayTutor = (c, text, g) => fetch(BASE + '/api/speech/say', { method: 'POST', headers: { Cookie: c.cookie(), 'Content-Type': 'application/json', 'X-Requested-With': 'italiano' }, body: JSON.stringify({ t: text, g: g || 'f' }) });
    const vic = client(); await vic.dev('vic@example.com'); await vic.join(CODE);
    const stored = files(), made = (await azSeen()).tts.length;
    a = await sayTutor(vic, 'Una risposta scritta dal tutor, da non conservare.');
    const audio = Buffer.from(await a.arrayBuffer());
    ok(a.status === 200 && a.headers.get('content-type') === 'audio/mpeg' && audio.length > 1000 && a.headers.get('cache-control') === 'private, no-store', 'tutor text comes back as audio that no cache may keep: ' + a.status + ' ' + a.headers.get('cache-control'));
    ok(files() === stored && (await azSeen()).tts.length === made + 1, 'it is made by Azure and leaves no file in the media volume: ' + stored + ' -> ' + files());
    ok((await sayTutor(vic, 'Una risposta scritta dal tutor, da non conservare.')).status === 200 && (await azSeen()).tts.length === made + 2, 'so the same tutor text is made again next time (nothing kept)');
    ok((await sayTutor(vic, 'Ciao', 'f')).status === 200 && (await azSeen()).tts.length === made + 2, 'tutor text identical to a stored course sentence uses that recording, at no cost');
    ok((await say(vic, 'Una frase del corso, da conservare.')).status === 200 && files() === stored + 1, 'a course sentence is still stored as before');
    const other = { status: (await fetch(BASE + '/api/speech/say', { method: 'POST', headers: { Cookie: vic.cookie(), 'Content-Type': 'application/json', 'X-Requested-With': 'other' }, body: '{"t":"Ciao"}' })).status };
    ok(other.status === 403 && (await fetch(BASE + '/api/speech/say', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'italiano' }, body: '{"t":"Ciao"}' })).status === 401, 'it needs our own page and a session');
    a = await sayTutor(vic, big.slice(0, 240)); // 134 characters used so far, of 400 in the tests
    const over = await sayTutor(vic, 'Un\'altra risposta del tutor che supera quello che resta per oggi.');
    ok(a.status === 200 && over.status === 429 && (await over.json()).error === 'daily_limit', 'tutor text counts against the daily voice allowance: ' + a.status + ' ' + over.status);
    // a burst of new sentences arriving together cannot pass the daily check before any of them is counted
    const charsOf = (email) => Number(dcx('exec', '-T', 'db', 'psql', '-tA', '-U', 'italiano', '-d', 'italiano', '-c',
      `SELECT COALESCE(SUM(s.tts_chars), 0) FROM speech_usage s JOIN users u ON u.id = s.user_id WHERE u.email = '${email}' AND s.day = CURRENT_DATE`).trim());
    for (const [email, how] of [['burst-get@example.com', 'GET'], ['burst-post@example.com', 'POST']]) {
      const c = client(); await c.dev(email); await c.join(CODE);
      const lines = Array.from({ length: 30 }, (_, i) => 'Frase numero ' + i + ' di una raffica di richieste ' + how + ' tutte insieme.');
      const rs = await Promise.all(lines.map((x) => (how === 'GET' ? say(c, x) : sayTutor(c, x))));
      const made = lines.filter((x, i) => rs[i].status === 200).reduce((n, x) => n + x.length, 0), used = charsOf(email);
      ok(used <= 400 && used === made && rs.every((x) => x.status === 200 || x.status === 429), how + ' burst of 30: ' + used + ' characters counted for ' + made + ' made, within 400');
    }
    // a failed synthesis gives its characters back
    {
      const c = client(); await c.dev('refund@example.com'); await c.join(CODE);
      await azNext({ ttsStatus: 401 });
      const f1 = await say(c, 'Una frase che Azure rifiuta.'), f2 = await sayTutor(c, 'Una risposta che Azure rifiuta.');
      await azNext({});
      ok(f1.status === 502 && f2.status === 502 && charsOf('refund@example.com') === 0, 'a failed synthesis costs nothing from the allowance: ' + f1.status + ' ' + f2.status + ' ' + charsOf('refund@example.com'));
    }
    // a recording larger than nginx's buffers passes straight through (and leaves no warning with the query in the log)
    {
      const c = client(); await c.dev('large@example.com'); await c.join(CODE);
      // 30 MB, read only after a pause: more than nginx's buffers and the sockets hold, so without
      // proxy_max_temp_file_size 0 nginx would spool it to a temporary file and log a warning with the request line
      await azNext({ ttsBytes: 30000000 });
      const lg = await say(c, 'Prova di registrazione lunga.');
      await sleep(1500);
      const body = Buffer.from(await lg.arrayBuffer());
      await azNext({});
      ok(lg.status === 200 && body.length === 30000000, 'a 30 MB recording, read slowly, comes through nginx whole: ' + lg.status + ' ' + body.length);
    }
    // ---- recorded audio (ElevenLabs voices) from the stand-in S3 bucket, in place of Azure's ----
    {
      const s3Next = (x) => fetch(MOCK + '/s3/next', { method: 'POST', body: JSON.stringify(x || {}) });
      const s3Seen = async () => (await fetch(MOCK + '/s3/seen')).json();
      const bucket = await s3Seen(), R = bucket.recorded; // uno (f), due (m, second voice), tre (f), quattro (m), and one listed but missing
      const hitsOf = async (id) => (await s3Seen()).seen.filter((x) => x.key.endsWith(id + '.mp3')).length;
      const azBytes = async (res) => { const n = (await res.arrayBuffer()).byteLength; return n; };
      ok(bucket.seen.some((x) => x.key === 'elevenlabs/manifest.jsonl') && bucket.seen.every((x) => x.signed), 'the app reads the bucket\'s manifest with SigV4-signed requests: ' + JSON.stringify(bucket.seen));
      const rc = client(); await rc.dev('rec@example.com'); await rc.join(CODE);
      r = await rc('GET', '/api/speech/config');
      ok(r.data.voice === true && r.data.synth === true && r.data.listen === true && /^[0-9a-f]{12}$/.test(r.data.recorded || ''), 'the app is told there are recordings: ' + JSON.stringify(r.data));
      const made0 = (await azSeen()).tts.length;
      a = await say(rc, R[0].t, { g: 'f', r: r.data.recorded });
      ok(a.status === 200 && a.headers.get('content-type') === 'audio/mpeg' && (await azBytes(a)) === bucket.bytes && a.headers.get('cache-control') === 'private, max-age=31536000, immutable', 'a recorded sentence comes from the bucket, cached like any course sentence: ' + a.status + ' ' + a.headers.get('cache-control'));
      const stored = dcx('exec', '-T', 'app', 'sh', '-c', 'ls "${MEDIA_DIR:-/data/media}/recorded/' + R[0].id.slice(0, 2) + '/"').trim();
      a = await say(sam, R[0].t, { g: 'f' }); // sam is past today's allowance: a recording costs nothing
      ok(a.status === 200 && (await azBytes(a)) === bucket.bytes && (await hitsOf(R[0].id)) === 1 && stored === R[0].id + '.mp3', 'then from disk, with one S3 request in all, even for a learner past the daily allowance: ' + (await hitsOf(R[0].id)) + ' ' + stored);
      a = await say(rc, R[1].t, { g: 'm', alt: '1' });
      ok(a.status === 200 && (await azBytes(a)) === bucket.bytes, 'a recording in the second man\'s voice');
      a = await sayTutor(rc, R[2].t, 'f');
      ok(a.status === 200 && (await azBytes(a)) === bucket.bytes && a.headers.get('cache-control') === 'private, no-store', 'tutor text identical to a recorded sentence plays that recording: ' + a.status);
      ok((await azSeen()).tts.length === made0 && charsOf('rec@example.com') === 0, 'recorded audio makes nothing at Azure and counts nothing against the allowance: ' + charsOf('rec@example.com'));
      a = await say(rc, R[1].t, { g: 'm' });
      ok(a.status === 200 && (await azBytes(a)) !== bucket.bytes && (await azSeen()).tts.length === made0 + 1 && charsOf('rec@example.com') === R[1].t.length, 'the same words in a voice with no recording go to Azure, as usual: ' + charsOf('rec@example.com'));
      a = await say(rc, R[4].t, { g: 'f' });
      ok(a.status === 200 && (await azBytes(a)) !== bucket.bytes && a.headers.get('cache-control') === 'private, no-cache' && (await azSeen()).tts.length === made0 + 2, 'a recording missing from the bucket falls back to Azure, not kept by the browser: ' + a.status + ' ' + a.headers.get('cache-control'));
      await s3Next({ fail: 500 });
      a = await say(rc, R[3].t, { g: 'm' });
      await s3Next({});
      ok(a.status === 200 && (await azBytes(a)) !== bucket.bytes && a.headers.get('cache-control') === 'private, no-cache' && (await azSeen()).tts.length === made0 + 3, 'S3 failing falls back to Azure for the learner: ' + a.status);
      const logs = dcx('logs', 'app');
      ok(/recorded audio: S3 answered HTTP 500.*using Azure meanwhile/.test(logs) && /recorded audio: a recording listed in the manifest was refused or is missing \(HTTP 404\)/.test(logs) && /recorded audio: 5 recordings listed in s3:\/\/mock-audio\/elevenlabs\//.test(logs), 'and each is logged on one line');
    }
    // ---- ElevenLabs on the server (src/eleven.js), against the stand-in: the app restarted with a key, then without ----
    {
      const cp = require('child_process'), root = require('path').join(__dirname, '..');
      const appWith = (extra) => cp.execFileSync('docker', ['compose', '--env-file', '/dev/null', '-f', 'compose.yml', '-f', 'tests/compose.mock.yml', 'up', '-d', '--wait', 'app'],
        { cwd: root, env: Object.assign({}, process.env, extra), stdio: 'ignore' });
      const psql = (text) => dcx('exec', '-T', 'db', 'psql', '-tA', '-F', ' ', '-U', 'italiano', '-d', 'italiano', '-c', text).trim();
      const elNext = (x) => fetch(MOCK + '/eleven/next', { method: 'POST', body: JSON.stringify(x || {}) });
      const elCalls = async () => (await (await fetch(MOCK + '/eleven/seen')).json()).calls;
      const bucket = await (await fetch(MOCK + '/s3/seen')).json(), R = bucket.recorded;
      const ELEVEN_BYTES = (await (await fetch(MOCK + '/eleven/seen')).json()).bytes;
      const boss = client(); await boss.dev('boss@example.com');
      const ready = async () => { for (let i = 0; i < 40; i++) { const x = await boss('GET', '/api/speech/config').catch(() => null); if (x && x.status === 200 && x.data.recorded) return x.data; await sleep(250); } return null; };
      const timed = async (fn) => { const t0 = Date.now(), res = await fn(); return Object.assign(res, { ms: Date.now() - t0 }); };
      const got = async (res) => ({ status: res.status, cache: res.headers.get('cache-control'), bytes: (await res.arrayBuffer()).byteLength, ms: res.ms });
      await elNext({});
      appWith({ MOCK_ELEVEN_KEY: 'mock-eleven-key' });
      let cfg = await ready();
      ok(cfg && cfg.eleven && cfg.eleven.on === true && cfg.eleven.ceiling === 20000 && cfg.eleven.credits === 0 && cfg.voice === true, 'an admin is told the month\'s ElevenLabs credits and the ceiling: ' + JSON.stringify(cfg));
      ok(/elevenlabs: live making on, 0 of 20000 credits used this month/.test(dcx('logs', 'app')), 'and the start-up log says the same');
      const e1 = client(); await e1.dev('eleven1@example.com'); await e1.join(CODE);
      ok(!('eleven' in (await e1('GET', '/api/speech/config')).data), 'a learner is not told the credits');
      const azBefore = (await azSeen()).tts.length, NEW = 'Una frase nuova, fatta da ElevenLabs al primo ascolto.';
      let g1 = await got(await say(e1, NEW, { g: 'f' }));
      let calls = await elCalls();
      ok(g1.status === 200 && g1.bytes === ELEVEN_BYTES && g1.cache === 'private, max-age=31536000, immutable' && calls.length === 1 && calls[0].status === 200 && (await azSeen()).tts.length === azBefore,
        'an unrecorded course sentence is made by ElevenLabs, not Azure, and kept by the browser: ' + JSON.stringify(g1) + ' ' + JSON.stringify(calls));
      ok(charsOf('eleven1@example.com') === NEW.length, 'its characters count against the learner\'s daily allowance: ' + charsOf('eleven1@example.com'));
      const e2 = client(); await e2.dev('eleven2@example.com'); await e2.join(CODE);
      const again = await Promise.all([say(e2, NEW, { g: 'f' }), say(e1, NEW, { g: 'f' })].map(async (x) => got(await x)));
      const kept = dcx('exec', '-T', 'app', 'sh', '-c', 'ls -R "${MEDIA_DIR:-/data/media}/live/"');
      ok(again.every((x) => x.status === 200 && x.bytes === ELEVEN_BYTES) && (await elCalls()).length === 1 && charsOf('eleven2@example.com') === 0 && /manifest\.jsonl/.test(kept) && /[0-9a-f]{64}\.mp3/.test(kept),
        'then served from the server\'s disk (live/), at no further cost: ' + JSON.stringify(again) + ' ' + kept.replace(/\s+/g, ' '));
      ok(psql('SELECT calls, chars, credits FROM eleven_usage WHERE day = CURRENT_DATE') === `1 ${NEW.length} ${NEW.length}`, 'the month\'s total is recorded from the character-cost header: ' + psql('SELECT calls, chars, credits FROM eleven_usage'));
      g1 = await got(await say(e1, 'Ciao ragazzi', { g: 'm', alt: '1' }));
      calls = await elCalls();
      ok(g1.status === 200 && g1.bytes === ELEVEN_BYTES && calls.length === 2 && calls[1].body.text === 'Ciao ragazzi.' && calls[1].body.previous_text === 'In italiano si dice così:' && calls[1].voice === 'YWXroL1TL4NDznxN5Cy4',
        'two words go with the hint and a full stop, in the second man\'s voice: ' + JSON.stringify(calls[1]));
      g1 = await got(await say(e1, R[0].t, { g: 'f' }));
      ok(g1.status === 200 && g1.bytes === bucket.bytes && (await elCalls()).length === 2, 'a recording in the bucket still wins: ' + JSON.stringify(g1));
      // the say route (text the tutor wrote) never reaches ElevenLabs
      const azMid = (await azSeen()).tts.length;
      const t1 = await got(await sayTutor(e2, 'Una risposta del tutor, che non va mai a ElevenLabs.'));
      const t2 = await got(await sayTutor(e2, NEW, 'f'));
      ok(t1.status === 200 && t1.bytes !== ELEVEN_BYTES && t1.cache === 'private, no-store' && (await azSeen()).tts.length === azMid + 1 && (await elCalls()).length === 2,
        'tutor text is made by Azure, never sent to ElevenLabs: ' + JSON.stringify(t1));
      ok(t2.status === 200 && t2.bytes === ELEVEN_BYTES && (await elCalls()).length === 2 && (await azSeen()).tts.length === azMid + 1, 'tutor text identical to a course sentence made earlier plays that file: ' + JSON.stringify(t2));
      // slow: the learner gets Azure after 8 seconds, not kept by the browser; the call finishes and is kept for next time
      const e3 = client(); await e3.dev('eleven3@example.com'); await e3.join(CODE);
      await elNext({ delayMs: 9500 });
      const SLOW = 'Questa frase arriva troppo tardi da ElevenLabs.';
      g1 = await got(await timed(() => say(e3, SLOW, { g: 'f' })));
      await elNext({});
      ok(g1.status === 200 && g1.bytes !== ELEVEN_BYTES && g1.cache === 'private, no-cache' && g1.ms >= 7500 && g1.ms < 9400 && charsOf('eleven3@example.com') === SLOW.length,
        'a slow answer: Azure after about 8 seconds, sent no-cache, charged once: ' + JSON.stringify(g1) + ' ' + charsOf('eleven3@example.com'));
      await sleep(2500);
      g1 = await got(await say(e3, SLOW, { g: 'f' }));
      ok(g1.status === 200 && g1.bytes === ELEVEN_BYTES && (await elCalls()).length === 3, 'and the slow call\'s sentence is served next time: ' + JSON.stringify(g1));
      // the month's ceiling reached: Azure, no call
      psql("UPDATE eleven_usage SET credits = credits + 20000 WHERE day = CURRENT_DATE");
      g1 = await got(await say(e3, 'Oltre il tetto mensile di crediti.', { g: 'm' }));
      ok(g1.status === 200 && g1.bytes !== ELEVEN_BYTES && g1.cache === 'private, no-cache' && (await elCalls()).length === 3, 'past the monthly ceiling: Azure, no-cache, no call: ' + JSON.stringify(g1));
      cfg = (await boss('GET', '/api/speech/config')).data;
      ok(cfg.eleven && cfg.eleven.credits >= 20000, 'the admin sees the credits past the ceiling: ' + JSON.stringify(cfg.eleven));
      psql("UPDATE eleven_usage SET credits = credits - 20000 WHERE day = CURRENT_DATE");
      // quota_exceeded: Azure, and no further call (for an hour)
      const e4 = client(); await e4.dev('eleven4@example.com'); await e4.join(CODE);
      await elNext({ status: 401, detail: 'quota_exceeded' });
      g1 = await got(await say(e4, 'Il conto di ElevenLabs è finito.', { g: 'f' }));
      await elNext({});
      const g2 = await got(await say(e4, 'Dopo la fine del conto, solo Azure.', { g: 'f' }));
      cfg = (await boss('GET', '/api/speech/config')).data;
      ok(g1.status === 200 && g1.bytes !== ELEVEN_BYTES && g1.cache === 'private, no-cache' && g2.status === 200 && g2.bytes !== ELEVEN_BYTES && (await elCalls()).length === 4 && cfg.eleven.paused_s > 3500,
        'quota_exceeded: Azure, and no further call for an hour: ' + JSON.stringify([g1, g2, cfg.eleven]));
      const log = dcx('logs', 'app');
      ok(/elevenlabs: HTTP 401 quota_exceeded/.test(log) && /elevenlabs: no sentence within 8 s/.test(log) && /elevenlabs: \d+ of 20000 credits used this month/.test(log), 'each kind of trouble is logged: ' + log.split('\n').filter((l) => /elevenlabs/.test(l)).join(' | '));
      ok(!/mock-eleven-key|frase nuova|ElevenLabs al primo|troppo tardi|conto di ElevenLabs|risposta del tutor/.test(log), 'and neither the key nor any sentence is in the log');
      appWith({});
      cfg = await ready();
      ok(cfg && cfg.eleven === null, 'without the key the server never calls ElevenLabs: ' + JSON.stringify(cfg));
    }
  }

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

  // in the browser, with recordings only (synth false): a dialogue line without a recording is read by the device,
  // and the next line goes back to the course server; audio addresses carry the recordings' tag
  {
    const R = (await (await fetch(MOCK + '/s3/seen')).json()).recorded, asked = [];
    const onReq = (rq) => { if (/\/api\/speech\/tts\?/.test(rq.url())) asked.push(new URL(rq.url()).searchParams.get('r')); };
    const notRecorded = /\/api\/speech\/tts\?.*non\+registrata/;
    p.on('request', onReq);
    await p.route(notRecorded, (rt) => rt.fulfill({ status: 404, contentType: 'application/json', body: '{"error":"not_configured"}' }));
    const got = await p.evaluate(async (R) => {
      const S = ITALIANO.Speech, keep = S.remote, said = [], lines = [], real = speechSynthesis.speak;
      S.remote = Object.assign({}, keep, { synth: false });
      speechSynthesis.speak = (u) => { said.push(u.text); setTimeout(() => u.onend && u.onend(), 10); };
      try {
        const done = await S.say([{ text: R[0].t, g: 'f' }, { text: 'Una frase non registrata.', g: 'f' }, { text: R[1].t, g: 'm', alt: true }], { onLine: (i) => lines.push(i) });
        return { done, said, lines, tag: keep.recorded };
      } finally { S.remote = keep; speechSynthesis.speak = real; }
    }, R);
    await p.unroute(notRecorded); p.off('request', onReq);
    ok(got.done === true && got.said.join('|') === 'Una frase non registrata.' && got.lines.join() === '0,1,2' && asked.length === 3 && asked.every((x) => x === got.tag) && /^[0-9a-f]{12}$/.test(got.tag || ''),
      'with recordings only, the unrecorded line alone is read by the device: ' + JSON.stringify(got) + ' ' + JSON.stringify(asked));
  }

  // ---- the tutor, against the stand-in Claude API ----
  const clNext = (x) => fetch(MOCK + '/anthropic/next', { method: 'POST', body: JSON.stringify(x || {}) });
  const clSeen = async () => (await (await fetch(MOCK + '/anthropic/seen')).json()).calls;
  // One request to /api/tutor/ask as the browser sends it. The answer: status, content type, the events, the raw stream,
  // and when (ms after sending) the first text piece and the end arrived. onText runs once, at the first text piece;
  // onStart once, when the stream has opened (": ok").
  const tutorAsk = async (c, body, opts) => {
    opts = opts || {};
    const t0 = Date.now(), raw = typeof body === 'string' ? body : JSON.stringify(body);
    const r = await fetch(BASE + '/api/tutor/ask', { method: 'POST', body: raw, signal: opts.signal,
      headers: Object.assign({ Cookie: c.cookie(), 'Content-Type': 'application/json', 'X-Requested-With': 'italiano' }, opts.headers) });
    const out = { status: r.status, type: r.headers.get('content-type') || '', cache: r.headers.get('cache-control'), raw: '', at: {}, events: [] };
    if (!/event-stream/.test(out.type)) { out.data = await r.json().catch(() => ({})); return out; }
    const reader = r.body.getReader(), dec = new TextDecoder();
    try {
      for (;;) {
        const s = await reader.read(); if (s.done) break;
        out.raw += dec.decode(s.value, { stream: true });
        if (!out.at.start && out.raw.startsWith(': ok')) { out.at.start = Date.now() - t0; if (opts.onStart) opts.onStart(); }
        if (!out.at.text && /"t":"text"/.test(out.raw)) { out.at.text = Date.now() - t0; if (opts.onText) opts.onText(); }
        if (!out.at.end && /"t":"(done|error)"/.test(out.raw)) out.at.end = Date.now() - t0;
      }
    } catch (e) { out.cut = true; }
    out.events = [...out.raw.matchAll(/^data: (.*)$/gm)].map((m) => JSON.parse(m[1]));
    out.end = out.events[out.events.length - 1] || {};
    return out;
  };
  const RULES = 'You are an Italian conversation partner and tutor inside a language-learning app. The learner is at CEFR level A1.\nReply in exactly this format and nothing else:\n<your Italian turn>\n---\nEN: <translation>\nFIX: <correction or OK>\nNOTE: <note>\n\nBegin the conversation now.';
  const convo = (last) => [{ role: 'user', content: RULES }, { role: 'assistant', content: 'Ciao! Come stai oggi?\n---\nEN: \nFIX: OK\nNOTE: ' }, { role: 'user', content: last || 'Sto bene, grazie. E tu?' }];
  const REPLY = 'Benissimo! E tu, che cosa fai di bello stasera?\n---\nEN: Great! And you, what are you up to tonight?\nFIX: OK\nNOTE: ';
  // The test stack's own containers, for what the API cannot show: the usage table and the app's log.
  const dc = (...args) => require('child_process').execFileSync('docker', ['compose', '--env-file', '/dev/null', '-f', 'compose.yml', '-f', 'tests/compose.mock.yml', ...args],
    { cwd: require('path').join(__dirname, '..'), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const sql = (text) => dc('exec', '-T', 'db', 'psql', '-tA', '-F', ' ', '-U', 'italiano', '-d', 'italiano', '-c', text).trim();
  const usageOf = (email) => sql(`SELECT t.calls, t.micro_usd FROM tutor_usage t JOIN users u ON u.id = t.user_id WHERE u.email = '${email}' AND t.day = CURRENT_DATE`);
  await clNext({});
  ok((await anon('GET', '/api/tutor/config')).status === 401 && (await tutorAsk(anon, { kind: 'chat', input: convo() })).status === 401, 'the tutor needs a session');
  const tina = client(); await tina.dev('tina@example.com'); await tina.join(CODE);
  ok((await tutorAsk(tina, { kind: 'chat', input: convo() }, { headers: { 'X-Requested-With': 'other' } })).status === 403, 'the tutor only answers our own pages');
  ok((await tutorAsk(tina, { kind: 'chat', input: convo() }, { headers: { Origin: 'https://evil.example' } })).status === 403, 'and not another origin');
  r = await tina('GET', '/api/tutor/config');
  ok(r.data.on === true && JSON.stringify(r.data.kinds) === '["chat","hint","explain","more","ask","feedback","story"]', 'the app is told the tutor is on, for every task: ' + JSON.stringify(r.data));
  // a chat turn: streamed through nginx piece by piece, the thinking block never passed on, the whole reply at the end
  let seenBefore = (await clSeen()).length;
  await clNext({ delayMs: 100 });
  let tr = await tutorAsk(tina, { kind: 'chat', input: convo() });
  let seenCl = await clSeen(), call = seenCl[seenCl.length - 1];
  ok(tr.status === 200 && /^text\/event-stream/.test(tr.type) && /no-store/.test(tr.cache || '') && tr.raw.startsWith(': ok\n\n'), 'the answer is an event stream: ' + tr.status + ' ' + tr.type + ' ' + tr.cache);
  ok(tr.end.t === 'done' && tr.end.text === REPLY && tr.events.filter((e) => e.t === 'text').map((e) => e.d).join('') === REPLY, 'the pieces add up to the reply, which comes whole at the end: ' + JSON.stringify(tr.end));
  ok(tr.events.every((e) => e.t === 'text' || e.t === 'done') && !/thinking|signature/.test(tr.raw), 'only text reaches the browser: no thinking block, no signature');
  ok(tr.at.end - tr.at.text >= 300, 'the first piece arrives well before the end (streamed, not buffered): ' + JSON.stringify(tr.at));
  require('fs').writeFileSync(OUT + 'tutor-stream.txt', tr.raw);
  require('fs').writeFileSync(OUT + 'tutor-request-claude-sonnet-5-5.json', JSON.stringify({ path: call.path, beta: call.beta, version: call.version, body: call.body }, null, 1));
  const keys = Object.keys(call.body).sort().join();
  ok(seenCl.length === seenBefore + 1 && call.auth === 'bearer' && call.body.model === 'claude-sonnet-5-5' && call.body.max_tokens === 1500 && JSON.stringify(call.body.output_config) === '{"effort":"low"}'
    && call.body.fallbacks === 'default' && call.beta === 'server-side-fallback-2026-07-01' && /^You are the tutor inside "Italiano A1-B2"/.test(call.body.system)
    && JSON.stringify(call.body.messages) === JSON.stringify(convo()) && keys === 'fallbacks,max_tokens,messages,model,output_config,stream,system',
  'the request is the chat profile on Sonnet 5.5, with the fallback beta and nothing else: ' + JSON.stringify(Object.assign({}, call, { body: Object.assign({}, call.body, { system: '…', messages: '…' }) })));
  ok(!JSON.stringify(seenCl).includes('tina@example.com') && !JSON.stringify(seenCl).includes('Tina'), 'the learner\'s address never goes to Anthropic');
  // leaving stops the upstream request (and its billing)
  await clNext({ delayMs: 300 });
  const ctl = new AbortController();
  tr = await tutorAsk(tina, { kind: 'chat', input: convo() }, { signal: ctl.signal, onText: () => ctl.abort() });
  let cut = false;
  for (let i = 0; i < 30 && !cut; i++) { await sleep(100); const s = await clSeen(); cut = s[s.length - 1].aborted; }
  ok(tr.cut && cut, 'a learner who leaves mid-reply stops the call to Anthropic within 3 seconds');
  // what goes wrong upstream, as the browser hears it
  const fails = [
    [{ stop: 'refusal' }, 'refused', 1, 'a refusal'], [{ stop: 'max_tokens' }, 'invalid_json', 1, 'a reply cut off at max_tokens'],
    [{ status: 429, errorType: 'rate_limit_error' }, 'rate_limited', 3, 'a 429 (after the SDK\'s two retries)'], [{ status: 529, errorType: 'overloaded_error' }, 'rate_limited', 3, 'an overload'],
    [{ streamError: 'overloaded_error' }, 'rate_limited', 1, 'an overload in mid-stream'], [{ status: 401, errorType: 'authentication_error' }, 'upstream_error', 1, 'a rejected key'],
    [{ status: 500, errorType: 'api_error' }, 'upstream_error', 3, 'a server error'],
    [{ status: 402, errorType: 'billing_error' }, 'upstream_error', 1, 'no credit left (402)'],
    [{ status: 429, errorType: 'rate_limit_error', retryAfter: 120 }, 'rate_limited', 1, 'a 429 asking to wait two minutes (not waited for)'],
    [{ status: 529, errorType: 'overloaded_error', retryAfter: 60 }, 'rate_limited', 1, 'an overload asking to wait a minute (not waited for)'],
    [{ stop: 'model_context_window_exceeded' }, 'invalid_json', 1, 'a reply stopped for another reason'],
    [{ malformed: 'MARKER-broken-line-7f3a' }, 'upstream_error', 1, 'a broken line in the stream'],
    [{ noStop: true, text: 'MARKER-no-stop-9c2e' }, 'upstream_error', 1, 'a stream that ends without message_stop'],
  ];
  for (const [next, code, tries, what] of fails) {
    await clNext(next); seenBefore = (await clSeen()).length;
    const t0 = Date.now();
    tr = await tutorAsk(tina, { kind: 'chat', input: convo() });
    const n = (await clSeen()).length - seenBefore, took = Date.now() - t0;
    ok(tr.status === 200 && tr.end.t === 'error' && tr.end.code === code && !tr.events.some((e) => e.t === 'done') && n === tries && took < 10000,
      what + ' gives ' + code + ' after ' + tries + ' attempt(s), within 10 s: ' + JSON.stringify(tr.end) + ', ' + n + ' attempt(s), ' + took + ' ms');
  }
  ok(/402 billing_error .*add credit in the Claude Console/.test(dc('logs', 'app')), 'the log says to add credit after a 402');
  await clNext({});
  // refused before anything is sent upstream
  seenBefore = (await clSeen()).length;
  const turnedAway = [
    [{ kind: 'nope', input: convo() }, 400, 'bad_kind', 'an unknown task'], [{ kind: 'ask', input: ['Che cosa vuol dire "magari"?'] }, 400, 'bad_input', 'a one-prompt task given a list'],
    [{ kind: 'explain', input: 'x'.repeat(3201) }, 413, 'too_long', 'an explanation prompt over its cap'],
    [{ kind: 'chat', input: convo().concat([{ role: 'assistant', content: 'prefill' }]) }, 400, 'bad_input', 'a final assistant turn'],
    [{ kind: 'chat', input: 'just text' }, 400, 'bad_input', 'a conversation that is not a list'], [{ kind: 'chat', input: [{ role: 'user', content: 42 }] }, 400, 'bad_input', 'a message that is not text'],
    [{ kind: 'chat', input: [{ role: 'user', content: 'x'.repeat(3001) }] }, 413, 'too_long', 'an oversize message'],
    [{ kind: 'chat', input: [{ role: 'user', content: 'x'.repeat(200000) }] }, 413, 'too_large', 'a body over 160 KB'],
  ];
  for (const [body, status, code, what] of turnedAway) {
    tr = await tutorAsk(tina, body);
    ok(tr.status === status && tr.data && tr.data.error === code, what + ' is refused with ' + status + ' ' + code + ': ' + tr.status + ' ' + JSON.stringify(tr.data));
  }
  ok((await clSeen()).length === seenBefore, 'and nothing of those reached Anthropic');
  // a third call at once from the same learner waits for none of them: it is turned away
  await clNext({ delayMs: 150 });
  const two = [tutorAsk(tina, { kind: 'chat', input: convo() }), tutorAsk(tina, { kind: 'chat', input: convo() })];
  await sleep(300);
  tr = await tutorAsk(tina, { kind: 'chat', input: convo() });
  ok(tr.status === 429 && tr.data.error === 'busy', 'a third simultaneous call is refused as busy: ' + tr.status + ' ' + JSON.stringify(tr.data));
  ok((await Promise.all(two)).every((x) => x.end.t === 'done'), 'the two running calls finish');
  // the longest conversation allowed, in Hebrew (2 bytes a character): within the body limit
  await clNext({});
  const longest = [{ role: 'user', content: 'ש'.repeat(3000) }];
  for (let i = 0; i < 5; i++) longest.push({ role: 'assistant', content: 'ת'.repeat(6000) }, { role: 'user', content: 'ש'.repeat(1400) });
  tr = await tutorAsk(tina, { kind: 'chat', input: longest });
  ok(tr.status === 200 && tr.end.t === 'done', 'a conversation at the 40,000-character cap in Hebrew is answered: ' + tr.status + ' ' + JSON.stringify(tr.data || tr.end));
  // a learner who leaves before the API has started its answer is still counted, at an estimate, up to the day's limit
  {
    const abby = client(); await abby.dev('abby@example.com'); await abby.join(CODE);
    const big = [{ role: 'user', content: RULES + ' ' + 'x'.repeat(2500) }, { role: 'assistant', content: 'Ciao!' }, { role: 'user', content: 'y'.repeat(1900) }];
    await clNext({ startDelayMs: 2000 });
    const leave = async () => {
      const ac = new AbortController(); seenBefore = (await clSeen()).length;
      const x = await tutorAsk(abby, { kind: 'chat', input: big }, { signal: ac.signal, onStart: () => ac.abort() });
      for (let i = 0; i < 30; i++) { const s = await clSeen(); if (s.length > seenBefore && s[s.length - 1].aborted) break; await sleep(100); }
      return x;
    };
    tr = await leave();
    let row = '';
    for (let i = 0; i < 30 && !row; i++) { row = usageOf('abby@example.com'); if (!row) await sleep(100); }
    const [calls, micro] = row.split(' ').map(Number);
    ok(tr.status === 200 && calls === 1 && micro > 0, 'a call cut before the API answered is recorded with an estimated cost: ' + JSON.stringify(row));
    let limited = null;
    for (let i = 0; i < 8 && !limited; i++) { tr = await leave(); if (tr.status === 429) limited = tr; }
    ok(limited && limited.data.error === 'daily_limit', 'and such calls reach the daily limit: ' + JSON.stringify(limited && limited.data) + ' ' + usageOf('abby@example.com'));
    await clNext({});
  }

  // every task: the request the API gets (model by tier: quick on Sonnet 5.5, main on Opus 5.5 in these tests; effort,
  // max_tokens, a schema for the JSON ones) and what the browser gets (text pieces, or one parsed object)
  {
    const kim = client(); await kim.dev('kim@example.com'); await kim.join(CODE);
    const PROFILE = { hint: ['claude-sonnet-5-5', 'low', 1500, 'replies'], explain: ['claude-sonnet-5-5', 'low', 1500, null], more: ['claude-opus-5-5', 'low', 2500, null],
      ask: ['claude-opus-5-5', 'low', 2500, null], feedback: ['claude-opus-5-5', 'medium', 5000, 'corrected'], story: ['claude-opus-5-5', 'medium', 6000, 'title'] };
    const seenKinds = {};
    await clNext({});
    for (const [kind, [model, effort, max, first]] of Object.entries(PROFILE)) {
      const input = 'Prompt for ' + kind + ': ' + 'parola '.repeat(20);
      tr = await tutorAsk(kim, { kind, input });
      const s = await clSeen(), c = s[s.length - 1], bd = c.body, oc = bd.output_config || {};
      seenKinds[kind] = { path: c.path, beta: c.beta, body: Object.assign({}, bd, { system: bd.system.slice(0, 40) + '…' }) };
      const shapeOk = bd.model === model && oc.effort === effort && bd.max_tokens === max && !('thinking' in bd) && !('metadata' in bd) && bd.system && bd.fallbacks === 'default' && c.beta === 'server-side-fallback-2026-07-01'
        && JSON.stringify(bd.messages) === JSON.stringify([{ role: 'user', content: input }])
        && (first ? oc.format && oc.format.type === 'json_schema' && Object.keys(oc.format.schema.properties)[0] === first && oc.format.schema.additionalProperties === false : !oc.format);
      ok(shapeOk, kind + ': the request is ' + model + ', effort ' + effort + ', max_tokens ' + max + (first ? ', with its schema' : ', no schema') + ': ' + JSON.stringify(Object.assign({}, bd, { system: '…', messages: '…' })));
      const texts = tr.events.filter((e) => e.t === 'text');
      ok(tr.end.t === 'done' && (first ? !texts.length && tr.end.json && first in tr.end.json : texts.length > 1 && /sono andata/.test(tr.end.text)),
        kind + (first ? ' comes back as one parsed object, no pieces' : ' streams its text') + ': ' + JSON.stringify(tr.end).slice(0, 200));
    }
    require('fs').writeFileSync(OUT + 'tutor-requests-by-kind.json', JSON.stringify(seenKinds, null, 1));
    // a JSON reply cut at max_tokens is an error, never a part of an object
    await clNext({ stop: 'max_tokens' });
    tr = await tutorAsk(kim, { kind: 'feedback', input: 'Prompt for feedback' });
    ok(tr.end.t === 'error' && tr.end.code === 'invalid_json' && !tr.events.some((e) => e.t === 'done' || e.t === 'text'), 'a structured reply cut at max_tokens gives invalid_json and nothing parsed: ' + tr.raw.slice(0, 200));
    // and a reply that parses but makes no sense is refused too
    for (const [kind, text, what] of [['feedback', JSON.stringify({ corrected: 'x', fixes: [], strengths: 'y', score: 25 }), 'a mark of 25'], ['feedback', JSON.stringify({ corrected: 'x', fixes: [], strengths: 'y' }), 'no mark'],
      ['hint', '{"replies":[]}', 'no suggestions'], ['story', JSON.stringify({ title: 'T', sentences: [{ it: 'Ciao.', tr: 'Hi.' }], questions: [{ q: 'Q?', options: ['a', 'b'], a: 5 }] }), 'a key that is not an option']]) {
      await clNext({ text });
      tr = await tutorAsk(kim, { kind, input: 'Prompt for ' + kind });
      ok(tr.end.t === 'error' && tr.end.code === 'invalid_json' && !tr.events.some((e) => e.t === 'done'), kind + ' with ' + what + ' gives invalid_json: ' + JSON.stringify(tr.end));
    }
    await clNext({});
  }

  // in the browser: the chat streams and marks the message; every other task works through the server too
  await clNext({ delayMs: 150 });
  await p.goto(BASE + '/#tutor'); await p.waitForSelector('#chat-input');
  await p.waitForFunction(() => ITALIANO.AI.can('chat'));
  ok(await p.evaluate(() => ITALIANO.AI.ok && ITALIANO.AI.can('hint')), 'the browser knows every task is served here');
  ok(!(await p.$('.chat .tutor-slot > p.muted')) && await p.isVisible('.composer button:has-text("Suggest a reply")'), 'the chat is offered, without the "not available" note and with the suggestion button');
  ok(await p.$eval('#chat-input', (x) => x.maxLength) === 800, 'a chat message is at most 800 characters');
  ok(await p.evaluate(() => ITALIANO.Speech.useRemote() && ITALIANO.Store.s.prefs.autoSpeak !== false), 'the course voice reads replies aloud for this learner');
  const voiceAsked = [], onVoice = (rq) => { if (/\/api\/speech\//.test(rq.url())) voiceAsked.push({ m: rq.method(), u: rq.url() }); };
  p.on('request', onVoice);
  await p.fill('#chat-input', 'Sto bene, grazie! E tu?'); await p.click('.composer .btn.primary');
  await p.waitForFunction(() => { const b = [...document.querySelectorAll('.bubble.tutor .b-it')].pop(); return b && /Benissimo/.test(b.textContent) && !/stasera/.test(b.textContent); });
  await p.waitForFunction(() => /No mistakes/.test((document.querySelector('.bubble.me') || {}).textContent || ''));
  ok(/stasera/.test(await p.evaluate(() => [...document.querySelectorAll('.bubble.tutor .b-it')].pop().textContent)), 'the reply grows in its bubble and ends whole, with the message marked "No mistakes"');
  for (let i = 0; i < 30 && !voiceAsked.length; i++) await sleep(100);
  p.off('request', onVoice);
  ok(voiceAsked.some((x) => x.m === 'POST' && /\/api\/speech\/say$/.test(x.u)) && !voiceAsked.some((x) => /Benissimo|stasera/.test(decodeURIComponent(x.u))),
    'the reply is read aloud through POST speech/say, never with its text in an address: ' + JSON.stringify(voiceAsked.map((x) => x.m + ' ' + x.u.split('?')[0])));
  await p.screenshot({ path: OUT + 'tutor-chat.png' });
  await clNext({});
  // hint: two suggested replies, read from the {"replies": [...]} object
  await p.click('.composer button:has-text("Suggest a reply")'); await p.waitForSelector('.hints .hint');
  ok((await p.$$('.hints .hint')).length === 2 && /Vado al cinema/.test(await p.textContent('.hints')), 'hint: two suggested replies');
  // ask: the teacher's answer, streamed and rendered
  await p.click('.seg button:has-text("Ask the teacher")'); await p.fill('#ask-input', 'Quando si usa essere al passato?'); await p.click('.task .btn.primary:has-text("Ask")');
  await p.waitForFunction(() => /sono andata/.test((document.querySelector('.answer-out') || {}).textContent || '') && !!document.querySelector('.answer-out b.itx'));
  ok(true, 'ask: the answer arrives, rendered');
  // more: "Explain more" on a grammar page
  await p.goto(BASE + '/#a1-01-g'); await p.waitForSelector('section.gram button:has-text("Explain more")');
  await p.click('section.gram button:has-text("Explain more") >> nth=0');
  await p.waitForFunction(() => /sono andata/.test((document.querySelector('section.gram .more') || {}).textContent || ''));
  ok(true, 'more: "Explain more" answers on a grammar page');
  // feedback: a mark, the corrected text and the fixes
  await p.goto(BASE + '/#a1-01-wr'); await p.waitForSelector('#write-answer');
  ok(!/check yourself against the model answer/.test(await p.textContent('.task')), 'the writing task does not say the tutor is missing');
  await p.fill('#write-answer', 'Ieri sono andato al mare con la mia amica.'); await p.click('.task button:has-text("Get feedback from the tutor")');
  await p.waitForSelector('.fb-score');
  ok(/^\s*8\s*\/ 12/.test(await p.textContent('.fb-score')) && (await p.$$('ul.fixes li')).length === 1, 'feedback: the mark (14 of 20, 8 of 12 at A1) and one fix are shown');
  // explain: "Why?" after a wrong answer to a comprehension question, with the passage and level in the prompt
  await p.evaluate(() => { const host = document.createElement('div'); host.id = 'why-test'; document.querySelector('main').append(host);
    ITALIANO.run(host, [ITALIANO.Q.comp({ q: 'Dove va Marta il sabato?', options: ['Al mercato', 'A scuola', 'Al cinema'], a: 0 }, { kind: 'text', title: 'Il sabato', text: 'Il sabato Marta va al mercato.' }, { level: 'A2' })], {}); });
  await p.click('#why-test .opt:has-text("A scuola")'); await p.click('#why-test button:has-text("Why?")');
  await p.waitForFunction(() => /sono andata/.test((document.querySelector('#why-test .why') || {}).textContent || ''));
  { const s = await clSeen(), m = s[s.length - 1].body.messages[0].content;
    ok(/level A2/.test(m) && /Il sabato Marta va al mercato\./.test(m) && s[s.length - 1].body.model === 'claude-sonnet-5-5', 'explain: "Why?" answers, and its prompt carries the level and the text: ' + m.slice(0, 160)); }
  // story: a new listening text with its questions
  await p.goto(BASE + '/#listen'); await p.click('button:has-text("Write me a text")');
  await p.waitForSelector('button:has-text("Answer the questions")');
  ok(/Al mercato/.test(await p.textContent('main')), 'story: the tutor-written text is shown with its questions');
  // leaving the screen while the tutor is still writing stops the call upstream, with no error shown
  {
    await clNext({ delayMs: 400 });
    const n0 = (await clSeen()).length;
    await p.goto(BASE + '/#review'); await p.goto(BASE + '/#listen'); await p.click('button:has-text("Write me a text")');
    for (let i = 0; i < 30 && (await clSeen()).length === n0; i++) await sleep(100);
    await sleep(300);
    await p.goto(BASE + '/#review'); await p.waitForTimeout(100);
    let gone = false;
    for (let i = 0; i < 30 && !gone; i++) { const s = await clSeen(); gone = s.length > n0 && s[s.length - 1].aborted; if (!gone) await sleep(100); }
    ok(gone && !(await p.$('.bad-text')), 'leaving the listening lab mid-story aborts the call to Anthropic within 3 seconds, and shows no error');
    await clNext({});
  }
  // the screen is drawn before the server has said the tutor is on; when it does, nothing is redrawn
  {
    const sid = tina.cookie().match(/sid=([^;]+)/)[1];
    const c = await b.newContext({ viewport: { width: 1200, height: 900 } }); await c.addCookies([{ name: 'sid', value: sid, url: BASE }]);
    const pg = await c.newPage(); pg.setDefaultTimeout(15000); pg.on('pageerror', (e) => errs.push('tutor PAGEERR ' + e.message));
    let release; const held = new Promise((r) => { release = r; });
    await pg.route('**/api/tutor/config', async (rt) => { await held; await rt.continue(); });
    await pg.goto(BASE + '/#tutor'); await pg.waitForSelector('#chat-input');
    const sel = await pg.$('#tutor-level');
    if (sel) await sel.evaluate((x) => { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event('change')); });
    const chosen = sel ? await sel.evaluate((x) => x.value) : null;
    ok(sel && chosen, 'a level was chosen before the tutor turned on: ' + chosen);
    await pg.fill('#chat-input', 'Sto ancora scrivendo'); // after choosing: a new level starts a new chat
    await pg.evaluate(() => { document.querySelector('#chat-input').dataset.mark = 'same'; });
    release(); await pg.waitForFunction(() => ITALIANO.AI.can('chat')); await pg.waitForTimeout(300);
    ok(await pg.$eval('#chat-input', (x) => x.dataset.mark === 'same' && x.value === 'Sto ancora scrivendo'), 'when the tutor turns on, the chat keeps what was typed (not redrawn)');
    ok(!sel || (await sel.evaluate((x) => x.isConnected && x.value)) === chosen, 'and the chosen level');
    ok(!(await pg.$('.chat .tutor-slot > p.muted')), 'and its "not available" note goes');
    // a lesson page playing a sentence is left alone too
    const pl = await c.newPage(); pl.setDefaultTimeout(15000);
    let free; const wait = new Promise((r) => { free = r; });
    await pl.route('**/api/tutor/config', async (rt) => { await wait; await rt.continue(); });
    await pl.goto(BASE + '/#a1-01-d'); await pl.waitForSelector('main button.say');
    await pl.evaluate(() => { document.querySelector('main .block-page').dataset.mark = 'same'; });
    await pl.click('main button.say');
    free(); await pl.waitForFunction(() => ITALIANO.AI.can('chat')); await pl.waitForTimeout(300);
    ok(await pl.evaluate(() => (document.querySelector('main .block-page') || {}).dataset.mark === 'same'), 'a lesson page playing audio is not redrawn when the tutor turns on');
    // the other tutor screens, drawn before the server answers: their "no tutor" state, then the tutor, in place
    const pw = await c.newPage(); pw.setDefaultTimeout(15000);
    let go; const gate = new Promise((r) => { go = r; });
    await pw.route('**/api/tutor/config', async (rt) => { await gate; await rt.continue(); });
    await pw.goto(BASE + '/#a1-01-wr'); await pw.waitForSelector('#write-answer');
    ok(/check yourself against the model answer/.test(await pw.textContent('.task')) && await pw.isHidden('.task button:has-text("Get feedback from the tutor")'), 'before the server answers, the writing task shows the model-answer note');
    await pw.fill('#write-answer', 'Sto ancora scrivendo il testo'); await pw.evaluate(() => { document.querySelector('#write-answer').dataset.mark = 'same'; });
    go(); await pw.waitForSelector('.task button:has-text("Get feedback from the tutor")');
    ok(!/check yourself against the model answer/.test(await pw.textContent('.task')) && await pw.$eval('#write-answer', (x) => x.dataset.mark === 'same' && x.value === 'Sto ancora scrivendo il testo'),
      'then its feedback button appears in place: the note goes, the text stays');
    const pk = await c.newPage(); pk.setDefaultTimeout(15000);
    let go2; const gate2 = new Promise((r) => { go2 = r; });
    await pk.route('**/api/tutor/config', async (rt) => { await gate2; await rt.continue(); });
    await pk.goto(BASE + '/#listen'); await pk.waitForSelector('#story-topic');
    ok(/Needs the tutor/.test(await pk.textContent('main')), 'before the server answers, the listening lab says a new text needs the tutor');
    await pk.fill('#story-topic', 'il calcio'); await pk.selectOption('#story-level', 'B1');
    go2(); await pk.waitForSelector('button:has-text("Write me a text")');
    ok(!/Needs the tutor/.test(await pk.textContent('main')) && (await pk.inputValue('#story-topic')) === 'il calcio' && (await pk.inputValue('#story-level')) === 'B1', 'then "Write me a text" appears in place, topic and level kept');
    const pq = await c.newPage(); pq.setDefaultTimeout(15000);
    let go3; const gate3 = new Promise((r) => { go3 = r; });
    await pq.route('**/api/tutor/config', async (rt) => { await gate3; await rt.continue(); });
    await pq.goto(BASE + '/#a1-01-g'); await pq.waitForSelector('section.gram');
    ok(!(await pq.$('section.gram button:has-text("Explain more")')), 'before the server answers, grammar notes have no "Explain more"');
    go3(); await pq.waitForSelector('section.gram button:has-text("Explain more")');
    ok(true, 'then it appears in place');
    const pc = await c.newPage(); pc.setDefaultTimeout(15000);
    let go4; const gate4 = new Promise((r) => { go4 = r; });
    await pc.route('**/api/tutor/config', async (rt) => { await gate4; await rt.continue(); });
    await pc.goto(BASE + '/#a1-01-c'); await pc.waitForSelector('.chat');
    const links = await pc.$$eval('main .block-page a', (a) => a.length);
    go4(); await pc.waitForFunction(() => ITALIANO.AI.can('chat')); await pc.waitForTimeout(300);
    ok(await pc.$$eval('main .block-page a', (a) => a.length) < links, 'a chat block drops its "next" links once the tutor is on: ' + links);
    // a server whose tutor is off: the server's own sentence, nothing about claude.ai
    const pf = await c.newPage(); pf.setDefaultTimeout(15000);
    await pf.route('**/api/tutor/config', (rt) => rt.fulfill({ json: { on: false, kinds: [] } }));
    await pf.goto(BASE + '/#tutor'); await pf.waitForSelector('#chat-input'); await pf.waitForTimeout(500);
    const note = await pf.textContent('.chat .tutor-slot > p.muted');
    ok(/not available on this course server/.test(note) && !/claude\.ai/.test(await pf.textContent('main')), 'with the tutor off, the chat says so in the server\'s words: ' + note);
    ok(await pf.isHidden('.composer button:has-text("Suggest a reply")'), 'and offers no suggestions');
    await pf.goto(BASE + '/#a1-01-wr'); await pf.waitForSelector('#write-answer'); await pf.waitForTimeout(300);
    ok(/check yourself against the model answer/.test(await pf.textContent('.task')) && await pf.isHidden('.task button:has-text("Get feedback from the tutor")'), 'and the writing task keeps the model answer and self-rating');
    await pf.goto(BASE + '/#listen'); await pf.waitForSelector('#story-topic'); await pf.waitForTimeout(300);
    ok(/Needs the tutor/.test(await pf.textContent('main')), 'and the listening lab offers no new text');
    await c.close();
  }
  // ---- open pages pick up a new version of the course (Refresh in js/core.js) ----
  // The version a page polls is faked per page (page.route on /api/version); a page "after the deploy" gets its own tag
  // rewritten; hiding is faked by redefining document.hidden. Time: where the real intervals matter (the ten-minute check,
  // the notice at 15 minutes, 60 s hidden, the gap between checks, the back-off), the page runs on Playwright's clock and
  // the test moves it forward; the cfg shortcuts (ITALIANO.Refresh.cfg: hiddenFor 0, gap 0, noteAfter 0) are kept only
  // where the subject is what holds a reload back, not when. At the end of this file, one real change of version.
  {
    const V = (await (await fetch(BASE + '/api/version')).json()).v;
    const VR = /\/api\/version(\?|$)/;
    const signedIn = async (email, viewport) => {
      const who = client(); await who.dev(email); await who.join(CODE);
      const c = await b.newContext({ viewport: viewport || { width: 1200, height: 900 } });
      await c.addCookies([{ name: 'sid', value: who.cookie().match(/sid=([^;]+)/)[1], url: BASE }]);
      return { who, c };
    };
    const served = async (pg, v) => { await pg.unroute(VR); await pg.route(VR, (rt) => (v ? rt.fulfill({ json: { v } }) : rt.abort())); };
    const deployed = async (pg, v) => { await pg.unroute(BASE + '/'); await pg.route(BASE + '/', async (rt) => { const res = await rt.fetch(); return rt.fulfill({ response: res, body: (await res.text()).replace(/(<meta name="italiano-version" content=")[^"]*/, '$1' + v) }); }); };
    // opts.clock: the page's timers on Playwright's clock (time still flows; fwd() jumps it)
    const open = async (c, hash, v, opts) => {
      opts = opts || {};
      const pg = await c.newPage(); pg.setDefaultTimeout(15000);
      pg.on('pageerror', (e) => errs.push('refresh PAGEERR ' + e.message));
      pg.loads = 0; pg.on('load', () => { pg.loads++; });
      pg.asked = []; pg.on('request', (r) => { if (VR.test(r.url())) pg.asked.push(r.url()); });
      if (opts.clock) await pg.clock.install();
      if (opts.init) await pg.addInitScript(opts.init);
      if (v) await served(pg, v);
      await pg.goto(BASE + '/#' + hash); await pg.waitForSelector('.dot.synced');
      if (v) await pg.waitForFunction(() => ITALIANO.Refresh.pending);
      return pg;
    };
    // the clock forward by ms, in steps, so that requests a timer starts can answer before the next timer
    const fwd = async (pg, ms) => {
      const step = ms > 120000 ? 30000 : 1000;
      for (let t = 0; t < ms; t += step) { await pg.clock.runFor(Math.min(step, ms - t)).catch(() => {}); await sleep(ms > 120000 ? 40 : 15); }
      await sleep(250);
    };
    const cfg = (pg, c) => pg.evaluate((c) => { Object.assign(ITALIANO.Refresh.cfg, c); }, c);
    const hide = (pg, on) => pg.evaluate((on) => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => on });
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (on ? 'hidden' : 'visible') });
      document.dispatchEvent(new Event('visibilitychange'));
    }, on);
    const move = (pg, hash) => pg.evaluate((x) => { location.hash = x; }, hash);
    // does fn() reload the page (within ms)? Then wait until the new copy has its progress again.
    const reloads = async (pg, fn, ms) => {
      const loaded = pg.waitForEvent('load', { timeout: ms || 12000 }).then(() => true, () => false);
      await fn(); const r = await loaded;
      if (r) await pg.waitForSelector('.dot.synced');
      return r;
    };
    const record = (pg) => pg.evaluate(() => JSON.parse(sessionStorage.getItem('italiano.refresh.v1')));
    const noteOn = async (pg) => !!(await pg.$('#refresh-note'));
    const held = () => { let open; const p = new Promise((r) => { open = r; }); return { p, open }; };
    const { who: rita, c: rc } = await signedIn('rita@example.com');
    // pages on Playwright's clock run ahead of real time, and progress saved there would carry a future time stamp:
    // they get a learner of their own
    const { c: kc } = await signedIn('kit@example.com');

    // the Speak button is there on a direct load (also what an automatic reload is) of the speaking task, the tutor and a
    // chat block: the course server's speaking check arrives after the first paint, and the button follows it in place
    for (const x of ['a1-01-or', 'tutor', 'a1-01-c']) {
      const pg = await open(rc, x); await pg.waitForTimeout(500);
      ok(await pg.evaluate(() => ITALIANO.Speech.canListen()) && !!(await pg.$('button.mic')), 'a direct load of #' + x + ' has the Speak button');
      if (x === 'a1-01-or') ok(/Press Speak/.test(await pg.getAttribute('#speak-answer', 'placeholder')), 'and the speaking task says to press it');
      await pg.close();
    }
    { // ...and it comes in place: typed text and the textarea itself stay
      const pg = await rc.newPage(); pg.setDefaultTimeout(15000);
      const gate = held(); await pg.route('**/api/speech/config', async (rt) => { await gate.p; return rt.continue(); });
      await pg.goto(BASE + '/#a1-01-or'); await pg.waitForSelector('#speak-answer');
      ok(!(await pg.$('button.mic')), 'before the speaking check is known there is no Speak button');
      await pg.fill('#speak-answer', 'Mi chiamo Rita'); await pg.evaluate(() => { document.getElementById('speak-answer').dataset.mark = 'same'; });
      gate.open(); await pg.waitForSelector('button.mic');
      ok(await pg.$eval('#speak-answer', (x) => x.dataset.mark === 'same' && x.value === 'Mi chiamo Rita'), 'when it arrives the button appears in place, the typed text stays');
      await pg.close();
    }

    // 3. the same version: checks, moves, hiding and showing change nothing; every check asks with ?t= (no cache can pin it)
    let pg = await open(rc, 'a1-01');
    await cfg(pg, { gap: 0, hiddenFor: 0, noteAfter: 0 });
    ok((await pg.evaluate(() => ITALIANO.Refresh.loaded)) === V, 'the page knows its version from its tag: ' + V);
    await pg.evaluate(() => ITALIANO.Refresh.check(true));
    for (const x of ['a1-01-w', 'review', 'a1-01']) { await move(pg, x); await pg.waitForTimeout(300); }
    await hide(pg, true); await pg.waitForTimeout(800); await hide(pg, false); await pg.waitForTimeout(500);
    ok(pg.loads === 1 && !(await noteOn(pg)) && !(await record(pg)), 'the same version: no reload, no notice, no record: ' + pg.loads);
    ok(pg.asked.length >= 3 && pg.asked.every((u) => /\/api\/version\?t=\d+$/.test(u)), 'each check asks /api/version?t=<time>: ' + pg.asked.slice(0, 2).join(' '));
    await pg.close();

    // 4. on the real clock, typing: the ten-minute check finds the new version; hidden, nothing happens; the notice comes
    // 15 minutes after the version was first seen and not before; nothing on the page moves
    pg = await open(kc, 'a1-01-wr', null, { clock: true });
    await pg.fill('#write-answer', 'Sto ancora scrivendo la mia risposta');
    await served(pg, 'next-1');
    let n0 = pg.asked.length;
    await fwd(pg, 9 * 60000);
    ok(!(await pg.evaluate(() => ITALIANO.Refresh.pending)) && pg.asked.length === n0, 'no check before ten minutes: ' + (pg.asked.length - n0));
    await fwd(pg, 61000);
    ok(await pg.evaluate(() => ITALIANO.Refresh.pending) && pg.asked.length === n0 + 1, 'the ten-minute check finds the new version: ' + (pg.asked.length - n0));
    const at = () => pg.evaluate(() => document.getElementById('write-answer').getBoundingClientRect().top);
    const top0 = await at();
    await hide(pg, true); await fwd(pg, 61000); await hide(pg, false);
    ok(pg.loads === 1 && (await pg.inputValue('#write-answer')) === 'Sto ancora scrivendo la mia risposta', 'typed text: 60 s hidden with a new version, no reload');
    await fwd(pg, 13 * 60000);
    ok(!(await noteOn(pg)), 'no notice 14 minutes after the version was seen');
    await fwd(pg, 62000); await pg.waitForSelector('#refresh-note', { timeout: 3000 }).catch(() => {});
    ok(await noteOn(pg) && pg.loads === 1, 'the notice comes at 15 minutes (between the ten-minute checks), with no reload');
    ok((await pg.inputValue('#write-answer')) === 'Sto ancora scrivendo la mia risposta' && Math.abs((await at()) - top0) < 1, 'the text is still there and nothing moved: ' + top0 + ' -> ' + (await at()));
    // 6. the next move reloads, once, onto the new screen; the new copy (its tag rewritten) shows no notice
    await deployed(pg, 'next-1');
    ok(await reloads(pg, () => move(pg, 'a1-01')), 'a move with a new version pending reloads the page');
    await pg.waitForSelector('.unit-page');
    ok(pg.loads === 2 && /#a1-01$/.test(pg.url()), 'onto the screen the move named: ' + pg.url() + ' loads ' + pg.loads);
    ok((await pg.evaluate(() => ITALIANO.Refresh.loaded)) === 'next-1' && (await record(pg)).v === 'next-1', 'the new copy has the new version, and the tab has a record of it');
    await fwd(pg, 61000); n0 = pg.asked.length;
    await move(pg, 'review'); await pg.waitForTimeout(500);
    ok(pg.asked.length === n0 + 1, 'a move a minute after the last check checks again');
    await move(pg, 'a1-01'); await pg.waitForTimeout(500);
    ok(pg.asked.length === n0 + 1 && pg.loads === 2 && !(await noteOn(pg)), 'a move within the minute does not; no notice, no reload');
    // two deploys in one tab: the record is per version, so the second one is taken too
    await served(pg, 'next-1b'); await deployed(pg, 'next-1b'); await pg.evaluate(() => ITALIANO.Refresh.check(true));
    await pg.waitForFunction(() => ITALIANO.Refresh.pending);
    ok(await reloads(pg, () => move(pg, 'review')) && pg.loads === 3 && (await pg.evaluate(() => ITALIANO.Refresh.loaded)) === 'next-1b', 'a second deploy in the same tab is taken too: ' + pg.loads);
    await pg.close();

    // 6b. a reload that did not bring the version (still the old tag): the notice at once, no second automatic reload
    pg = await open(rc, 'a1-01', 'next-2');
    ok(await reloads(pg, () => move(pg, 'a1-01-w')), 'a move reloads for next-2');
    await pg.waitForSelector('#refresh-note');
    await cfg(pg, { gap: 0, hiddenFor: 0 });
    ok(await reloads(pg, async () => {
      for (const x of ['a1-01', 'a1-01-w']) { await move(pg, x); await pg.waitForTimeout(400); }
      await hide(pg, true); await pg.waitForTimeout(600); await hide(pg, false);
    }, 2500) === false && pg.loads === 2, 'the reload did not bring the version: moves and hiding do not reload again (no loop): ' + pg.loads);
    // the notice on a phone, in three languages: one compact line at the bottom, over neither the back link, the eyebrow
    // nor the title, inside the screen; the page has room for it at its end
    const shape = () => pg.evaluate(() => {
      const r = (q) => document.querySelector(q).getBoundingClientRect(), n = r('#refresh-note'), W = window.innerWidth;
      const hits = ['#top', '.back', '.block-head .eyebrow', '.block-head h1'].filter((q) => { const b = r(q); return n.left < b.right && b.left < n.right && n.top < b.bottom && b.top < n.bottom; });
      window.scrollTo(0, document.documentElement.scrollHeight);
      const bottom = Math.max(...[...document.querySelectorAll('main *')].map((e) => e.getBoundingClientRect()).filter((b) => b.height).map((b) => b.bottom));
      const room = bottom <= r('#refresh-note').top + 1; window.scrollTo(0, 0);
      return { inside: n.left >= 0 && n.right <= W && n.bottom <= window.innerHeight, h: Math.round(n.height), hits, room, over: document.documentElement.scrollWidth - W };
    });
    await pg.setViewportSize({ width: 380, height: 760 }); await pg.waitForTimeout(200);
    for (const [code, re] of [['en', /updated/], ['ru', /[Ѐ-ӿ]/], ['he', /[֐-׿]/]]) {
      if (code !== 'en') { await pg.selectOption('#top-lang', code); await pg.waitForFunction((c) => ITALIANO.lang() === c, code); await pg.waitForTimeout(200); }
      await pg.waitForSelector('#refresh-note');
      const sh = await shape();
      ok(sh.inside && !sh.hits.length && sh.room && sh.over <= 0 && sh.h <= 56 && re.test(await pg.textContent('#refresh-note')), 'the notice at 380 px, ' + code + ': ' + JSON.stringify(sh));
      await pg.screenshot({ path: OUT + 'refresh-note-' + code + '.png' });
    }
    await pg.selectOption('#top-lang', 'en'); await pg.waitForFunction(() => document.documentElement.dir === 'ltr');
    await pg.setViewportSize({ width: 1200, height: 900 });
    // one live region, made once: redraws of the header (a save) do not rebuild the notice
    await pg.evaluate(() => { document.getElementById('refresh-note').dataset.mark = 'same'; ITALIANO.Store.addXP(1); });
    await pg.waitForTimeout(300);
    ok(await pg.evaluate(() => document.getElementById('refresh-note').dataset.mark === 'same' && document.querySelectorAll('[role=status] #refresh-note').length === 1), 'a header redraw keeps the same notice node');
    // closed (by keyboard): gone for this version in this tab, also after moves; the focus goes to the screen's heading,
    // not to the page's start; a later version shows it again
    await pg.focus('#refresh-close'); await pg.keyboard.press('Enter');
    await pg.waitForTimeout(200);
    ok(await pg.evaluate(() => document.activeElement === document.querySelector('#main h1')), 'closed by keyboard: the focus is on the screen\'s heading: ' + (await pg.evaluate(() => document.activeElement.tagName)));
    for (const x of ['a1-01', 'a1-01-w']) { await move(pg, x); await pg.waitForTimeout(300); }
    ok(!(await noteOn(pg)) && pg.loads === 2 && !(await pg.evaluate(() => document.documentElement.classList.contains('has-note'))), 'closed: the notice stays away for this version');
    await served(pg, 'next-2b'); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForFunction(() => ITALIANO.Refresh.pending && ITALIANO.Refresh.latest === 'next-2b');
    ok(await reloads(pg, () => move(pg, 'a1-01')), 'a later version is taken on a move');
    await pg.waitForSelector('#refresh-note');
    ok(true, 'and its notice shows again');
    // Reload pressed while an automatic attempt is waiting for the server: the button says it is working, no toast,
    // and the page reloads when the attempt does
    await served(pg, 'next-2c'); await cfg(pg, { noteAfter: 0 }); await pg.evaluate(() => ITALIANO.Refresh.check(true));
    await pg.waitForFunction(() => ITALIANO.Refresh.latest === 'next-2c' && ITALIANO.Refresh.due());
    const me = held(); await pg.route('**/api/me', async (rt) => { await me.p; return rt.continue(); });
    await move(pg, 'a1-01-w'); await pg.waitForFunction(() => ITALIANO.Refresh.going);
    await pg.waitForSelector('#refresh-now'); await pg.click('#refresh-now');
    const busy = await pg.evaluate(() => { const b = document.getElementById('refresh-now'); return b.disabled && b.getAttribute('aria-busy') === 'true' && /Reloading/.test(b.textContent); });
    await pg.waitForTimeout(600);
    const toast0 = await pg.evaluate(() => { const t = document.getElementById('toast'); return !!t && t.classList.contains('on'); });
    ok(busy && !toast0, 'Reload during an attempt: the button shows it is working, no toast: ' + busy + ' ' + toast0);
    ok(await reloads(pg, () => me.open()) && /#a1-01-w$/.test(pg.url()), 'and the page reloads when the attempt does');
    await pg.unroute('**/api/me');
    // a rollback to the version this page has withdraws the notice, and nothing reloads
    await pg.waitForSelector('#refresh-note');
    await served(pg, V); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForTimeout(500);
    await cfg(pg, { gap: 0, hiddenFor: 0 });
    for (const x of ['a1-01', 'review']) { await move(pg, x); await pg.waitForTimeout(300); }
    await hide(pg, true); await pg.waitForTimeout(500); await hide(pg, false);
    ok(!(await noteOn(pg)) && pg.loads === 4 && !(await pg.evaluate(() => ITALIANO.Refresh.pending)), 'a rollback withdraws the notice and reloads nothing: ' + pg.loads);
    await served(pg, 'next-2c'); await cfg(pg, { noteAfter: 0 }); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForSelector('#refresh-note');
    ok(await reloads(pg, () => pg.click('#refresh-now')) && pg.loads === 5, 'the notice\'s button reloads: ' + pg.loads);
    await pg.close();

    // 5. no reload while hidden during a round, while audio plays, during a tutor call, with a tutor reply or a story on
    // screen, its round, mid-way through flashcards, on a result screen (cfg: hiddenFor 0)
    const stays = async (pg, what) => {
      await cfg(pg, { gap: 0, hiddenFor: 0 });
      ok(await reloads(pg, async () => { await hide(pg, true); await pg.waitForTimeout(800); }, 2000) === false, what + ': hidden with a new version, no reload');
      await hide(pg, false);
    };
    pg = await open(rc, 'a1-02-p1', 'next-3');
    await pg.click('.intro .btn.primary'); await pg.waitForSelector('.runner');
    await stays(pg, 'a round'); await pg.close();
    pg = await open(rc, 'a1-01-d', 'next-3');
    await pg.route('**/api/speech/tts**', () => {}); // the sentence never arrives: the dialogue is still playing
    await pg.click('.player .btn.primary'); await pg.waitForFunction(() => ITALIANO.Speech.busy());
    await stays(pg, 'audio playing');
    await pg.click('.player button:has-text("Stop")'); await pg.waitForFunction(() => !ITALIANO.Speech.busy());
    ok(await reloads(pg, () => hide(pg, true)), 'once the audio is stopped, hidden and idle, it reloads (so the audio was what held it)');
    await pg.close();
    pg = await open(rc, 'a1-01-g', 'next-3');
    const tutor = held();
    await pg.route('**/api/tutor/ask', async (rt) => { await tutor.p; return rt.fulfill({ status: 200, contentType: 'text/event-stream', body: 'data: {"t":"text","d":"Ecco **un** esempio."}\n\ndata: {"t":"done","text":"Ecco **un** esempio."}\n\n' }); });
    await pg.click('section.gram button:has-text("Explain more")'); await pg.waitForFunction(() => ITALIANO.AI.busy);
    await stays(pg, 'a tutor call running');
    tutor.open(); await pg.waitForFunction(() => /esempio/.test(document.querySelector('section.gram .more').textContent));
    await stays(pg, 'a tutor reply on screen');
    ok(await reloads(pg, () => move(pg, 'a1-01')), 'but the next move reloads');
    await pg.close();
    // the reply's screen left without a version pending: AI.shown goes, so a later hidden reload is allowed
    pg = await open(rc, 'a1-01-g');
    await pg.route('**/api/tutor/ask', (rt) => rt.fulfill({ status: 200, contentType: 'text/event-stream', body: 'data: {"t":"done","text":"Ecco **un** esempio."}\n\n' }));
    await pg.click('section.gram button:has-text("Explain more")'); await pg.waitForFunction(() => ITALIANO.AI.shown);
    await move(pg, 'a1-01'); await pg.waitForSelector('.unit-page');
    await served(pg, 'next-3'); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForFunction(() => ITALIANO.Refresh.pending);
    await cfg(pg, { hiddenFor: 0 });
    ok(!(await pg.evaluate(() => ITALIANO.AI.busy)) && await reloads(pg, () => hide(pg, true)), 'a tutor reply\'s screen left: the busy mark goes, and hidden and idle reloads');
    await pg.close();
    pg = await open(rc, 'listen', 'next-3');
    const story = { title: 'Al mercato', sentences: [{ it: 'Marta va al mercato.', tr: 'Marta goes to the market.' }], questions: [{ q: 'Dove va Marta?', options: ['Al mercato', 'A scuola', 'Al cinema'], a: 0 }] };
    await pg.route('**/api/tutor/ask', (rt) => rt.fulfill({ status: 200, contentType: 'text/event-stream', body: 'data: ' + JSON.stringify({ t: 'done', json: story }) + '\n\n' }));
    await pg.click('button:has-text("Write me a text")'); await pg.waitForSelector('button:has-text("Answer the questions")');
    await stays(pg, 'a tutor-written story on screen');
    // its round is not held in `live`: .runner holds it (the tutor's mark cleared here, so only the round is left)
    await pg.click('button:has-text("Answer the questions")'); await pg.waitForSelector('.runner');
    await pg.evaluate(() => { ITALIANO.AI.shown = false; });
    await stays(pg, 'a story\'s own round');
    await pg.close();
    // flashcards are not held in `live` either: .flash; then their result screen, .result
    pg = await open(rc, 'review');
    await pg.evaluate(() => ITALIANO.Store.mark('a1-01', { w: 1 })); // a started week: a deck to review
    await move(pg, 'a1-01'); await pg.waitForSelector('.unit-page'); await move(pg, 'review'); await pg.waitForSelector('.cards2');
    await served(pg, 'next-3b'); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForFunction(() => ITALIANO.Refresh.due());
    await pg.click('.cards2 .btn.primary'); await pg.waitForSelector('.flash');
    // a card reads itself aloud: stopped, so that .flash alone holds the reload
    const quiet = async () => { await pg.evaluate(() => ITALIANO.Speech.stop()); await pg.waitForFunction(() => !ITALIANO.Speech.busy() && !ITALIANO.AI.busy); };
    await quiet(); await stays(pg, 'flashcards mid-deck');
    for (let i = 0; i < 80 && !(await pg.$('.result')); i++) {
      if (await pg.isVisible('.flash .rate')) await pg.click('.flash .rate button:last-child'); else await pg.click('.flash > .btn.primary');
    }
    ok(!!(await pg.$('.result')), 'the flashcards end on their result screen');
    await quiet(); await stays(pg, 'a result screen');
    ok(await reloads(pg, () => move(pg, 'a1-01')), 'and a move away from it reloads');
    await pg.close();

    // 7. on the real clock: 60 s hidden and idle reloads; back in view at 40 s restarts the wait
    pg = await open(kc, 'a1-01', 'next-4', { clock: true });
    await hide(pg, true); await fwd(pg, 40000); await hide(pg, false); await fwd(pg, 2000);
    await hide(pg, true); await fwd(pg, 30000);
    ok(pg.loads === 1, 'hidden 40 s, back, hidden 30 s: no reload yet (the wait starts again): ' + pg.loads);
    ok(await reloads(pg, () => fwd(pg, 31000)), '60 s after the second hide, idle: the page reloads');
    await pg.close();
    // ...on the same screen, scrolled where it was (the browser's own scroll restoration is off here, so it is the page
    // that puts it back; cfg: hiddenFor 0, as the clock may not carry over a reload)
    pg = await open(rc, 'a1-01', 'next-4c', { init: () => { history.scrollRestoration = 'manual'; } });
    const y0 = await pg.evaluate(() => { window.scrollTo(0, 500); return Math.round(window.scrollY); });
    await cfg(pg, { hiddenFor: 0 });
    ok(y0 > 0 && await reloads(pg, () => hide(pg, true)), 'hidden and idle: the page reloads');
    await pg.waitForSelector('.unit-page'); await pg.waitForTimeout(300);
    const y1 = await pg.evaluate(() => Math.round(window.scrollY));
    ok(/#a1-01$/.test(pg.url()) && Math.abs(y1 - y0) <= 2 && pg.loads === 2, 'on the same screen, scrolled as it was: ' + pg.url() + ' ' + y0 + ' -> ' + y1);
    await pg.close();
    // back in view while the hidden reload's requests are in flight: no reload, whether the learner types or not
    for (const typing of [true, false]) {
      pg = await open(kc, typing ? 'a1-01-wr' : 'a1-01', 'next-4b', { clock: true });
      const gate = held();
      await pg.unroute(VR); await pg.route(VR, async (rt) => { await gate.p; return rt.fulfill({ json: { v: 'next-4b' } }); });
      await hide(pg, true); await fwd(pg, 61000); // the hidden attempt is waiting for the version
      ok(await pg.evaluate(() => ITALIANO.Refresh.going), 'the hidden attempt is under way');
      await hide(pg, false); if (typing) await pg.fill('#write-answer', 'Sono tornata');
      gate.open(); await pg.waitForTimeout(1500); await fwd(pg, 3000);
      ok(pg.loads === 1 && (!typing || (await pg.inputValue('#write-answer')) === 'Sono tornata'), 'back in view during the attempt' + (typing ? ', typing' : '') + ': no reload: ' + pg.loads);
      await pg.close();
    }
    // back in view checks again (a minute after the last check), on its own
    pg = await open(kc, 'a1-01-wr', null, { clock: true });
    await pg.fill('#write-answer', 'Resto qui');
    await hide(pg, true); await fwd(pg, 61000); n0 = pg.asked.length;
    await hide(pg, false); await pg.waitForTimeout(500);
    ok(pg.asked.length === n0 + 1, 'back in view after a minute: the page checks again');
    await pg.close();

    // 8. progress made just before the reload reaches the server; a save already under way is waited for
    const serverXp = async () => (await rita('GET', '/api/progress')).data.state.xp || 0;
    let xp0 = await serverXp();
    pg = await open(rc, 'a1-01', 'next-5');
    ok(await reloads(pg, async () => { await pg.evaluate(() => ITALIANO.Store.addXP(7)); await move(pg, 'review'); }), 'a move right after a change reloads');
    ok((await serverXp()) === xp0 + 7, 'the change made inside the save delay is on the server after the reload: ' + (await serverXp()) + ' vs ' + (xp0 + 7));
    await pg.close();
    xp0 = await serverXp();
    pg = await open(rc, 'a1-01', 'next-5b');
    const put = held(); await pg.route('**/api/progress/state', async (rt) => { await put.p; return rt.continue(); });
    await pg.evaluate(() => ITALIANO.Store.addXP(3)); await pg.waitForTimeout(3200); // the save has started and is held
    await move(pg, 'review'); await pg.waitForTimeout(1500);
    ok(pg.loads === 1, 'a move while a save is still on its way: no reload until it lands: ' + pg.loads);
    ok(await reloads(pg, () => put.open()) && (await serverXp()) === xp0 + 3, 'then it reloads, with the save on the server: ' + (await serverXp()));
    await pg.unroute('**/api/progress/state'); await pg.close();
    xp0 = await serverXp();
    pg = await open(rc, 'a1-01', 'next-6');
    await pg.route('**/api/progress/state', (rt) => rt.abort());
    ok(await reloads(pg, async () => { await pg.evaluate(() => ITALIANO.Store.addXP(7)); await move(pg, 'review'); }), 'with the save failing the page still reloads (the browser keeps the copy)');
    await pg.unroute('**/api/progress/state'); await pg.evaluate(() => window.dispatchEvent(new Event('online')));
    for (let i = 0; i < 40 && (await serverXp()) !== xp0 + 7; i++) await sleep(250);
    ok((await serverXp()) === xp0 + 7 && (await pg.evaluate(() => ITALIANO.Store.s.xp)) === xp0 + 7, 'and the change reaches the server once it can: ' + (await serverXp()) + ' vs ' + (xp0 + 7));
    await pg.close();

    // 9. offline, or the server mid-deploy: a move draws the new screen and nothing else happens
    pg = await open(rc, 'a1-01', 'next-7');
    await served(pg, '');
    ok(await reloads(pg, () => move(pg, 'review'), 2500) === false && !!(await pg.$('.cards2')) && !(await noteOn(pg)), 'the version cannot be read: no reload, the new screen, nothing shown');
    await pg.close();
    pg = await open(rc, 'a1-01', 'next-7');
    await pg.route('**/api/me', (rt) => rt.fulfill({ status: 502, contentType: 'application/json', body: '{}' }));
    ok(await reloads(pg, () => move(pg, 'review'), 2500) === false && !!(await pg.$('.cards2')), 'the app still being rebuilt (502 from /api/me): no reload, the new screen');
    await pg.unroute('**/api/me');
    await cfg(pg, { gap: 0, noteAfter: 0 }); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForSelector('#refresh-note');
    await served(pg, '');
    ok(await reloads(pg, () => pg.click('#refresh-now'), 2500) === false, 'the notice\'s button while offline: no reload');
    await pg.waitForSelector('#toast.on');
    ok(/did not work/.test(await pg.textContent('#toast')) && pg.loads === 1 && !(await pg.$eval('#refresh-now', (b) => b.disabled)), 'but a message, and the button is ready again: ' + (await pg.textContent('#toast')));
    await pg.close();
    // the back-off: /api/me never answers; the first move waits for it (4 s), the next ones within a minute draw at once,
    // and a minute later a move tries again
    pg = await open(kc, 'a1-01', 'next-7b', { clock: true });
    await pg.route('**/api/me', () => {});
    // the clock stands still here (pauseAt): a move that waited for /api/me would wait for its 4 s timer, which never fires
    const timed = async (x) => {
      const t0 = Date.now(); await move(pg, x);
      for (let i = 0; i < 100 && /Updating the course/.test(await pg.textContent('#main')); i++) await sleep(20);
      return Date.now() - t0;
    };
    await move(pg, 'review'); await pg.waitForTimeout(300);
    const held1 = /Updating the course/.test(await pg.textContent('#main'));
    await fwd(pg, 4500);
    const drawn1 = !!(await pg.$('.cards2'));
    await pg.clock.pauseAt(await pg.evaluate(() => Date.now() + 1000)); await sleep(1100);
    const t2 = await timed('a1-01'), t3 = await timed('a1-01-w');
    const shown = { a: /Updating the course/.test(await pg.textContent('#main')), w: !!(await pg.$('.block-page')) };
    ok(held1 && drawn1 && t2 < 1500 && t3 < 1500 && !shown.a && shown.w && pg.loads === 1, 'after an attempt that timed out, moves draw at once (the clock standing still): ' + JSON.stringify({ held1, drawn1, t2, t3, shown }));
    await pg.clock.resume();
    await fwd(pg, 61000); await move(pg, 'a1-01'); await pg.waitForTimeout(300);
    ok(/Updating the course/.test(await pg.textContent('#main')), 'a minute later a move tries again');
    await pg.close();
    // the Reload button after an automatic attempt that failed (the back-off is for automatic attempts only)
    pg = await open(rc, 'a1-01', 'next-7d');
    await pg.route('**/api/me', (rt) => rt.fulfill({ status: 502, contentType: 'application/json', body: '{}' }));
    ok(await reloads(pg, () => move(pg, 'review'), 2500) === false && !(await pg.evaluate(() => ITALIANO.Refresh.due())), 'a failed automatic attempt: no reload, and none is due for a while');
    // (the session answers again, so the new copy can load; the back-off is still on: nothing automatic is due)
    await pg.unroute('**/api/me');
    await cfg(pg, { noteAfter: 0 }); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForSelector('#refresh-now');
    ok(!(await pg.evaluate(() => ITALIANO.Refresh.due())) && await reloads(pg, () => pg.click('#refresh-now')) && pg.loads === 2, 'but the notice\'s Reload still reloads: ' + pg.loads);
    await pg.close();
    // a notice closed, then an automatic reload that did not bring the version: the notice is back (no attempt is left)
    pg = await open(rc, 'a1-01', 'next-7e');
    await cfg(pg, { noteAfter: 0 }); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForSelector('#refresh-close');
    await pg.click('#refresh-close'); await pg.waitForTimeout(200);
    ok(!(await noteOn(pg)), 'the notice closed');
    ok(await reloads(pg, () => move(pg, 'review')), 'a move reloads for next-7e');
    await pg.waitForSelector('#refresh-note', { timeout: 5000 }).catch(() => {});
    ok(await noteOn(pg) && pg.loads === 2, 'the reload did not bring it: the notice shows again, though it was closed before: ' + pg.loads);
    await pg.close();
    // sessionStorage that cannot be written: no automatic reload, the notice at once, and Close still closes it
    pg = await open(rc, 'a1-01', 'next-7f', { init: () => { const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (this === window.sessionStorage) throw new Error('QuotaExceededError'); return set.call(this, k, v); }; } });
    await pg.waitForSelector('#refresh-close');
    await pg.click('#refresh-close'); await pg.waitForTimeout(200);
    ok(!(await noteOn(pg)), 'no sessionStorage: Close closes the notice');
    ok(await reloads(pg, async () => { for (const x of ['review', 'a1-01']) { await move(pg, x); await pg.waitForTimeout(300); } }, 1500) === false && !(await noteOn(pg)) && pg.loads === 1, 'and it stays closed on moves, with no reload: ' + pg.loads);
    await pg.close();
    // an overtaken move: while one waits for the server, another move draws its screen; the first then does not reload
    pg = await open(rc, 'a1-01', 'next-7c');
    const me2 = held(); await pg.route('**/api/me', async (rt) => { await me2.p; return rt.continue(); });
    await move(pg, 'review'); await pg.waitForFunction(() => ITALIANO.Refresh.going);
    await move(pg, 'a1-01-w'); await pg.waitForSelector('.block-page');
    me2.open(); await pg.waitForTimeout(1500);
    ok(pg.loads === 1 && /#a1-01-w$/.test(pg.url()) && !!(await pg.$('.block-page')), 'a move overtaken by another does not reload under the new screen: ' + pg.loads);
    await pg.close();

    // 11. two tabs: each reloads once, on its own move
    const t1 = await open(rc, 'a1-01', 'next-8'), t2b = await open(rc, 'review', 'next-8');
    ok(await reloads(t1, () => move(t1, 'review')) && await reloads(t2b, () => move(t2b, 'a1-01')), 'two tabs: each reloads on its move');
    for (const x of ['a1-01-w', 'a1-01']) { await move(t1, x); await move(t2b, x); await sleep(400); }
    ok(t1.loads === 2 && t2b.loads === 2 && await noteOn(t1) && await noteOn(t2b), 'and only once each (then the notice): ' + t1.loads + ' ' + t2b.loads);
    await t1.close(); await t2b.close();

    // 10. the session ended behind the page's back: a move does not reload into the sign-in page; once the page knows
    // (another request answered 401), a move does not even ask
    {
      const { who: rex, c: xc } = await signedIn('rex@example.com');
      pg = await open(xc, 'a1-01', 'next-9');
      ok((await rex('POST', '/api/auth/logout')).status < 300, 'rex signs out elsewhere');
      ok(await reloads(pg, () => move(pg, 'review'), 2500) === false && !/\/login/.test(pg.url()) && !!(await pg.$('.cards2')), 'session ended: no reload into the sign-in page: ' + pg.url());
      await pg.close();
      await xc.close();
      const { who: rea, c: ac } = await signedIn('rea@example.com');
      pg = await open(ac, 'a1-01', 'next-9');
      await rea('POST', '/api/auth/logout');
      await pg.evaluate(() => ITALIANO.Account.api('GET', 'me').catch(() => {})); // the page learns of it
      await pg.waitForFunction(() => !ITALIANO.Account.me);
      n0 = pg.asked.length; await move(pg, 'review'); await pg.waitForTimeout(800);
      ok(pg.asked.length === n0 && !!(await pg.$('.cards2')) && pg.loads === 1, 'signed out as far as the page knows: a move does not try');
      await ac.close();
    }
    // sign-out with a version pending: armed ("Sign out?") or under way, nothing reloads the page; it goes to sign-in
    {
      const { c: sc } = await signedIn('sol@example.com');
      pg = await open(sc, 'a1-01', 'next-10');
      await cfg(pg, { gap: 0, hiddenFor: 0, noteAfter: 0 }); await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForSelector('#refresh-note');
      await pg.click('#top-signout'); await pg.waitForSelector('#top-signout.sure');
      ok(await reloads(pg, async () => { await hide(pg, true); await pg.waitForTimeout(600); }, 1500) === false, '"Sign out?" armed: hidden, no reload');
      await hide(pg, false); await cfg(pg, { gap: 60000 });
      const out = held(); await pg.route('**/api/auth/logout', async (rt) => { await out.p; return rt.continue(); });
      await pg.waitForTimeout(500); await pg.click('#top-signout');
      await pg.waitForFunction(() => ITALIANO.Account.leaving);
      n0 = pg.asked.length;
      ok(await reloads(pg, async () => {
        await move(pg, 'review'); await pg.waitForTimeout(300);
        await pg.click('#refresh-now').catch(() => {}); await pg.waitForTimeout(300);
        await hide(pg, true); await pg.waitForTimeout(600); await hide(pg, false);
      }, 2000) === false && pg.asked.length === n0, 'signing out: a move, the Reload button and hiding reload nothing and ask nothing: ' + (pg.asked.length - n0));
      out.open(); await pg.waitForURL(/\/login$/);
      ok(true, 'and the sign-out ends on the sign-in page');
      await sc.close();
    }
    await rc.close(); await kc.close();
  }
  // the limits come last: a day's allowance (0.02 dollars in the tests), then the month's (0.15) for everyone
  await clNext({ usage: { input_tokens: 5000, output_tokens: 1000 } }); // 0.02 dollars on Sonnet 5.5
  ok((await tutorAsk(tina, { kind: 'chat', input: convo() })).end.t === 'done', 'a call within the day\'s allowance is answered');
  tr = await tutorAsk(tina, { kind: 'chat', input: convo() });
  ok(tr.status === 429 && tr.data.error === 'daily_limit', 'the next one is over the day\'s allowance: ' + tr.status + ' ' + JSON.stringify(tr.data));
  let month = null;
  for (let i = 0; i < 12 && !month; i++) {
    const l = client(); await l.dev('limit' + i + '@example.com'); await l.join(CODE);
    tr = await tutorAsk(l, { kind: 'chat', input: convo() });
    if (tr.status === 429) month = { tr, l };
  }
  ok(month && month.tr.data.error === 'month_limit', 'once everyone together has used the month\'s allowance, a new learner is turned away: ' + JSON.stringify(month && month.tr.data));
  if (month) { r = await month.l('GET', '/api/tutor/config'); ok(r.data.on === false && r.data.kinds.length === 0, 'and the app is told the tutor is off: ' + JSON.stringify(r.data)); }
  await clNext({});
  // nothing the learners wrote or the tutor replied is in the app's log
  {
    const log = dc('logs', 'app');
    const said = ['MARKER-broken-line-7f3a', 'MARKER-no-stop-9c2e', 'Benissimo', 'stasera', 'Sto bene, grazie', 'Sto ancora scrivendo', 'Begin the conversation now', 'Come stai oggi', 'שששש', 'xxxxxxxx', 'yyyyyyyy'];
    const found = said.filter((x) => log.includes(x));
    ok(/tutor chat on claude-sonnet-5-5/.test(log) && !found.length, 'the app log has the tutor\'s errors but none of the conversation: ' + JSON.stringify(found));
    // nor nginx's access and error logs: no tutor text, and no query strings at all (they can carry course sentences or sign-in codes)
    const front = dc('logs', 'nginx'), inFront = said.concat(['Una risposta scritta dal tutor', 'Prova di registrazione']).filter((x) => front.includes(x));
    const queries = front.split('\n').filter((l) => /[?&](t|code|state)=|buffered to a temporary file/.test(l));
    ok(/"GET \/api\/speech\/tts HTTP/.test(front) && !inFront.length && !queries.length, 'nginx logs paths only, with no tutor text and no query string: ' + JSON.stringify(inFront) + ' ' + JSON.stringify(queries.slice(0, 3)));
  }

  // ---- a flood of trips to Google is counted, not stored, and a real sign-in still works and is recorded ----
  for (let i = 0; i < 18; i++) await Promise.all(Array.from({ length: 25 }, () => client()('GET', '/api/auth/google'))); // 450, over the tests' cap of 400
  ok((await access()).now.unrecorded > 0, 'past the cap, trips to Google are only counted: ' + JSON.stringify((await access()).now.unrecorded));
  ok((await google(client(), { email: 'gina@example.com' })) === '/', 'after a flood a real sign-in still works');
  top = (await access('?all=1&limit=1')).events[0];
  ok(top.kind === 'in' && top.email === 'gina@example.com', 'and is recorded: ' + JSON.stringify(top));
  // ---- content numbers (epoch, tools/SCHEMA.md) through sync: today's A1 served with `epoch: 2` ----
  {
    const eve = client(); await eve.dev('eve@example.com'); await eve.join(CODE);
    const oldA1 = (t, extra) => Object.assign({ v: 1, t, xp: 40, streak: { last: '', n: 0, best: 2 }, days: {}, prefs: { rate: 0.9, voice: 'claude', autoSpeak: true },
      units: { 'a1-01': { w: 1, q: 90, done: 1 }, 'a2-01': { w: 1 } }, deal: { 'a1-01': { k: 1 }, 'a2-01': { k: 2 } }, tests: { A1: { v: 2, t: 1, pass: true }, A2: { v: 2, t: 2 } }, basics: { n1: { b: 90 } } }, extra);
    ok((await eve('PUT', '/api/progress/state', oldA1(Date.now() - 60000))).status === 200 && (await eve('PUT', '/api/progress/srs', { t: Date.now() - 60000, c: { 'a1-01:0': [1, 1, 2.5, 1], 'a2-01:0': [1, 1, 2.5, 1] } })).status === 200, 'epoch: save an old-level account');
    const bumped = async (who) => {
      const c = await b.newContext({ viewport: { width: 1200, height: 900 } });
      await c.addCookies([{ name: 'sid', value: who.cookie().match(/sid=([^;]+)/)[1], url: BASE }]);
      const pg = await c.newPage(); pg.setDefaultTimeout(15000); pg.on('pageerror', (e) => errs.push('epoch PAGEERR ' + e.message));
      await pg.route('**/content/a1.js', async (rt) => { const r = await rt.fetch(), text = await r.text(); rt.fulfill({ response: r, body: text.replace('level: "A1",', 'level: "A1", epoch: 2,') }); });
      await pg.goto(BASE + '/'); await pg.waitForSelector('.dot.synced');
      return { c, pg };
    };
    const server = async () => (await eve('GET', '/api/progress')).data;
    const e1 = await bumped(eve); await e1.pg.waitForTimeout(3500);
    let d = await server();
    ok(d.state.ep && d.state.ep.A1 === 2 && JSON.stringify(Object.keys(d.state.units)) === '["a2-01"]' && JSON.stringify(Object.keys(d.state.deal)) === '["a2-01"]' && !d.state.tests.A1 && d.state.tests.A2 && d.state.xp === 40 && d.state.basics.n1.b === 90,
      'epoch: the account\'s progress loses its old A1 (XP, Le basi, A2 kept): ' + JSON.stringify({ ep: d.state.ep, units: d.state.units, tests: d.state.tests, xp: d.state.xp }));
    ok(d.srs.ep && d.srs.ep.A1 === 2 && JSON.stringify(Object.keys(d.srs.c)) === '["a2-01:0"]', 'epoch: and its old A1 flashcards: ' + JSON.stringify(d.srs));
    await e1.pg.evaluate(() => ITALIANO.Store.mark('a1-02', { w: 1 })); await e1.pg.waitForTimeout(3500);
    // an old device (old code, no number) saves a newer copy with its old A1 progress: the server takes it (newest wins)...
    ok((await eve('PUT', '/api/progress/state', oldA1(Date.now() + 5000, { xp: 999, units: { 'a1-05': { w: 1, done: 1 }, 'a2-03': { w: 1 } } }))).status === 200, 'epoch: an old device saves a newer copy');
    // ...and the page, at its next look, keeps its new A1 and takes the rest, then sends the merged copy up
    await e1.pg.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await e1.pg.waitForTimeout(3800);
    const local = await e1.pg.evaluate(() => ({ u: Object.keys(ITALIANO.Store.s.units).sort(), xp: ITALIANO.Store.s.xp, ep: ITALIANO.Store.s.ep }));
    d = await server();
    ok(JSON.stringify(local.u) === '["a1-02","a2-03"]' && local.xp === 999 && local.ep.A1 === 2, 'epoch: the page keeps its new A1 and takes the rest of the newer copy: ' + JSON.stringify(local));
    ok(d.state.ep && d.state.ep.A1 === 2 && JSON.stringify(Object.keys(d.state.units).sort()) === '["a1-02","a2-03"]' && d.state.xp === 999, 'epoch: and the account holds the merged copy: ' + JSON.stringify({ ep: d.state.ep, units: d.state.units, xp: d.state.xp }));
    // an older save is still refused (newest wins is kept), and a second browser gets the new level's progress intact
    const r409 = await eve('PUT', '/api/progress/state', oldA1(1000));
    ok(r409.status === 409 && r409.data.current.ep.A1 === 2, 'epoch: an older save is still refused: ' + r409.status);
    await e1.c.close();
    const e2 = await bumped(eve); await e2.pg.waitForTimeout(500);
    ok(JSON.stringify(await e2.pg.evaluate(() => Object.keys(ITALIANO.Store.s.units).sort())) === '["a1-02","a2-03"]', 'epoch: a second browser gets the same progress');
    await e2.c.close();
  }

  // ---- the admins' preview of the rebuilt A1 ended when it became content/a1.js (the switch there now is for the
  // staged A2, off here: tests/preview.test.js), and what a browser kept of
  // it (the flag, its own progress) is dropped at the next load; the real progress is untouched ----
  {
    ok((await boss('GET', '/content/next/a1.js')).status === 404, 'no preview: content/next/a1.js is gone');
    const admin = client(); await admin.dev('boss@example.com');
    const c = await b.newContext({ viewport: { width: 1200, height: 900 } });
    await c.addCookies([{ name: 'sid', value: admin.cookie().match(/sid=([^;]+)/)[1], url: BASE }]);
    const pg = await c.newPage(); pg.setDefaultTimeout(15000); pg.on('pageerror', (e) => errs.push('no preview PAGEERR ' + e.message));
    let nexts = 0; pg.on('request', (r) => { if (/\/content\/next\//.test(r.url())) nexts++; });
    await pg.goto(BASE + '/#options'); await pg.waitForSelector('.dot.synced');
    await pg.evaluate(() => ITALIANO.Store.mark('a1-15', { w: 1 })); await pg.waitForTimeout(3500);
    await pg.evaluate(() => { localStorage.setItem('italiano.preview.v1', 'a1'); localStorage.setItem('italiano.preview.state.v1', JSON.stringify({ v: 1, t: 1, units: { 'a1-03': { w: 1 } } })); localStorage.setItem('italiano.preview.srs.v1', '{}'); });
    await pg.reload(); await pg.waitForSelector('.dot.synced');
    const s = await pg.evaluate(() => ({ n: ITALIANO.levels.A1.units.length, next: !!ITALIANO.levels.A1.next, ep: ITALIANO.levels.A1.epoch, sw: !!document.getElementById('opt-preview'), bar: !!document.getElementById('preview-bar'),
      left: Object.keys(localStorage).filter((k) => /^italiano\.preview/.test(k)), units: Object.keys(ITALIANO.Store.s.units) }));
    ok(s.n === 20 && !s.next && s.ep === 2 && s.sw && !s.bar && !s.left.length && !nexts, 'no preview: the admin sees the 20-unit A1 (content number 2), the A2 switch off and no banner, the old preview\'s keys dropped, nothing asked of content/next/: ' + JSON.stringify(s) + ' ' + nexts);
    ok(s.units.includes('a1-15') && !s.units.includes('a1-03'), 'no preview: the real progress stays, the preview\'s does not come in: ' + JSON.stringify(s.units));
    await c.close();
  }

  // ---- the real thing, last of all (it replaces the nginx container, and with it the log read above): nginx restarted
  // with another VERSION_SALT; an open page notices and takes it on its next move ----
  {
    const V = (await (await fetch(BASE + '/api/version')).json()).v;
    const rosa = client(); await rosa.dev('rosa@example.com'); await rosa.join(CODE);
    const rc = await b.newContext({ viewport: { width: 1200, height: 900 } });
    await rc.addCookies([{ name: 'sid', value: rosa.cookie().match(/sid=([^;]+)/)[1], url: BASE }]);
    const pg = await rc.newPage(); pg.setDefaultTimeout(15000);
    pg.on('pageerror', (e) => errs.push('refresh PAGEERR ' + e.message));
    pg.loads = 0; pg.on('load', () => { pg.loads++; });
    await pg.goto(BASE + '/#a1-01'); await pg.waitForSelector('.dot.synced');
    const reloads = async (fn) => { const loaded = pg.waitForEvent('load', { timeout: 12000 }).then(() => true, () => false); await fn(); const r = await loaded; if (r) await pg.waitForSelector('.dot.synced'); return r; };
    const nginx = (salt) => require('child_process').execFileSync('docker', ['compose', '--env-file', '/dev/null', '-f', 'compose.yml', '-f', 'tests/compose.mock.yml', 'up', '-d', '--wait', 'nginx'],
      { cwd: require('path').join(__dirname, '..'), stdio: 'ignore', env: Object.assign({}, process.env, { VERSION_SALT: salt }) });
    nginx('refresh-test');
    let V2 = '';
    for (let i = 0; i < 40 && (!V2 || V2 === V); i++) { V2 = ((await (await fetch(BASE + '/api/version').catch(() => null))?.json().catch(() => ({}))) || {}).v || ''; if (!V2 || V2 === V) await sleep(250); }
    await pg.evaluate(() => ITALIANO.Refresh.check(true)); await pg.waitForFunction(() => ITALIANO.Refresh.pending, null, { timeout: 8000 }).catch(() => {});
    ok(V2 && V2 !== V && (await pg.evaluate(() => ITALIANO.Refresh.latest)) === V2, 'a real new version is noticed: ' + V + ' -> ' + V2);
    ok(await reloads(() => pg.evaluate(() => { location.hash = 'review'; })), 'and taken on the next move');
    ok((await pg.evaluate(() => ITALIANO.Refresh.loaded)) === V2 && !(await pg.$('#refresh-note')) && /#review$/.test(pg.url()), 'the reloaded page is the new version, with no notice: ' + (await pg.evaluate(() => ITALIANO.Refresh.loaded)));
    await rc.close();
    nginx('');
    for (let i = 0; i < 40; i++) { const v = ((await (await fetch(BASE + '/api/version').catch(() => null))?.json().catch(() => ({}))) || {}).v; if (v === V) break; await sleep(250); }
  }
  finish();
})().catch((e) => finish(['CRASH ' + (e.stack || e)]));
