// Used by tests/stack.sh after the main run, once the app has been restarted with other tutor settings.
//   node tests/stack-tutor.js <model>   the chat's quick tier runs on <model>: one turn, and the request the stand-in Claude
//                                       API received must be that model's shape (no fallbacks or beta header on Haiku 5.5);
//                                       then a reply suggestion (JSON, with its schema) on the same model
//   node tests/stack-tutor.js off       no API key: the tutor is off, and asking gets 404
// Prints "OK ..." or "FAILED ...". Writes the request it saw to tests/out/tutor-request-<model>.json.
const BASE = process.env.BASE || 'http://localhost:8099', MOCK = process.env.MOCK || 'http://localhost:8098';
const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/';
const mode = process.argv[2];
const H = { 'Content-Type': 'application/json', 'X-Requested-With': 'italiano' };
(async () => {
  const r0 = await fetch(BASE + '/api/auth/dev', { method: 'POST', headers: H, body: JSON.stringify({ email: 'boss@example.com' }) });
  const cookie = r0.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
  const config = await (await fetch(BASE + '/api/tutor/config', { headers: { Cookie: cookie } })).json();
  const input = [{ role: 'user', content: 'You are an Italian conversation partner. Begin the conversation now.' }, { role: 'assistant', content: 'Ciao! Come stai?' }, { role: 'user', content: 'Bene, grazie.' }];
  const ask = await fetch(BASE + '/api/tutor/ask', { method: 'POST', headers: Object.assign({ Cookie: cookie }, H), body: JSON.stringify({ kind: 'chat', input }) });
  const text = await ask.text();
  if (mode === 'off') {
    const fine = config.on === false && config.kinds.length === 0 && ask.status === 404;
    return console.log((fine ? 'OK' : 'FAILED') + ' no key: config ' + JSON.stringify(config) + ', ask ' + ask.status);
  }
  const seen = (await (await fetch(MOCK + '/anthropic/seen')).json()).calls, call = seen[seen.length - 1] || {};
  require('fs').mkdirSync(OUT, { recursive: true });
  require('fs').writeFileSync(OUT + 'tutor-request-' + mode + '.json', JSON.stringify({ path: call.path, beta: call.beta, version: call.version, body: call.body }, null, 1));
  const b = call.body || {}, fallbacks = mode !== 'claude-haiku-5-5';
  const fine = config.on === true && ask.status === 200 && /"t":"done"/.test(text) && b.model === mode && b.max_tokens === 1500 && JSON.stringify(b.output_config) === '{"effort":"low"}'
    && JSON.stringify(b.messages) === JSON.stringify(input) && !('thinking' in b) && !('metadata' in b)
    && (fallbacks ? b.fallbacks === 'default' && call.beta === 'server-side-fallback-2026-07-01' : !('fallbacks' in b) && call.beta === null);
  // and a JSON task on the same tier: reply suggestions, with their schema
  const hint = await (await fetch(BASE + '/api/tutor/ask', { method: 'POST', headers: Object.assign({ Cookie: cookie }, H), body: JSON.stringify({ kind: 'hint', input: 'Suggest 2 replies.' }) })).text();
  const seen2 = (await (await fetch(MOCK + '/anthropic/seen')).json()).calls, h = (seen2[seen2.length - 1] || {}).body || {}, oc = h.output_config || {};
  const fineHint = /"t":"done","json":\{"replies"/.test(hint) && h.model === mode && oc.effort === 'low' && oc.format && oc.format.type === 'json_schema' && (fallbacks ? h.fallbacks === 'default' : !('fallbacks' in h));
  console.log((fine && fineHint ? 'OK' : 'FAILED') + ' ' + mode + ': ' + JSON.stringify({ config, status: ask.status, beta: call.beta, keys: Object.keys(b).sort(), hint: fineHint }));
})().catch((e) => console.log('FAILED ' + mode + ': ' + (e.stack || e)));
