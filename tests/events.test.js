// The sign-in record's reading of browsers (server/src/events.js): a fixed device label, the in-app flag, and which
// visitors are not browsers at all (those are not recorded). No database: q() is never called here.
const crypto = require('crypto');
const events = require('../server/src/events.js')({ env: {}, LOCAL: false, q: () => Promise.reject(new Error('no database here')), sha: (s) => crypto.createHash('sha256').update(s).digest('hex'), TICKET_MINUTES: 15 });
const errs = [];
const ok = (cond, what) => { if (!cond) errs.push(what); };
const cases = [ // [what, user-agent, expected label or null when it must not be recorded, in-app]
  ['desktop Chrome', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'Windows, Chrome', false],
  ['iPhone Safari', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1', 'iPhone, Safari', false],
  ['iPadOS Safari (sends a Mac user-agent)', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15', 'Mac, Safari', false],
  ['a phone whose model name contains "bot"', 'Mozilla/5.0 (Linux; Android 11; CUBOT KINGKONG 5 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.104 Mobile Safari/537.36', 'Android, Chrome', false],
  ['Android webview', 'Mozilla/5.0 (Linux; Android 14; Pixel 8; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36', 'Android, Chrome', true],
  ['Telegram on iPhone', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148', 'iPhone', true],
  ['Googlebot smartphone', 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.204 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', null],
  ['WhatsApp link preview', 'WhatsApp/2.23.20.0', null],
  ['Facebook link preview', 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)', null],
  ['Go HTTP client', 'Go-http-client/1.1', null], ['zgrab scanner', 'Mozilla/5.0 zgrab/0.x', null], ['axios', 'axios/1.7.2', null],
  ['curl', 'curl/8.5.0', null], ['Node', 'node', null], ['no user-agent', '', null],
];
for (const [what, ua, label, inapp] of cases) {
  const d = events.device({ headers: { 'user-agent': ua } });
  if (label === null) ok(d.bot, what + ' should not be recorded: ' + JSON.stringify(d));
  else ok(!d.bot && d.label === label && d.inapp === inapp, what + ' should be "' + label + '"' + (inapp ? ' in an app' : '') + ', got ' + JSON.stringify(d));
}
// A hostile user-agent (8 KB of unclosed "(Linux;") is read quickly and without error.
{
  const ua = '(Linux;'.repeat(1200), t0 = process.hrtime.bigint();
  let d; for (let i = 0; i < 20; i++) d = events.device({ headers: { 'user-agent': ua } });
  const ms = Number(process.hrtime.bigint() - t0) / 1e6 / 20;
  ok(ms < 5 && d && typeof d.bot === 'boolean', 'an 8 KB user-agent should take under 5 ms, took ' + ms.toFixed(2) + ' ms: ' + JSON.stringify(d));
}
// The recording calls never throw, even on input they cannot use.
for (const [name, call] of [['start', () => events.start(null, 's')], ['end', () => events.end(null, 'google', 's', null)]]) {
  let threw = false; try { call(); } catch (e) { threw = true; }
  ok(!threw, name + ' threw instead of keeping its error to itself');
}
console.log('ERRORS ' + JSON.stringify(errs));
