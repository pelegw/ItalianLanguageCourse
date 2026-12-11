// The server's live ElevenLabs path (server/src/eleven.js) without Docker, against an in-process stand-in for the
// ElevenLabs API and a stand-in for the database: the request is the one tools/record.js sends (the shared rule in
// server/src/voice-id.js, with its hint for texts of one or two words), a sentence is made once and kept under live/
// with the id a bulk recording would have, and the limits hold (monthly ceiling, concurrency and queue, the learner's
// 8-second wait, an hour's pause after quota_exceeded or a refused key, one log line per kind of trouble).
const http = require('node:http'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const ID = require('../server/src/voice-id.js');
const errs = [];
const ok = (cond, what) => { if (!cond) errs.push(what); };
const sleep = (ms) => new Promise((go) => setTimeout(go, ms));

// ---- the shared request rule, as tools/record.js used to write it out ----
{
  const D = ID.elevenSettings(() => '');
  const short = ID.elevenRequest(D, D.voices.f, 'Ciao');
  ok(short.path === '/v1/text-to-speech/RXoaSpLaWTEckJgPUBG3?output_format=mp3_44100_128', 'the address: ' + short.path);
  ok(JSON.stringify(short.body) === JSON.stringify({ text: 'Ciao.', model_id: 'eleven_multilingual_v2', voice_settings: { speed: 0.9 }, previous_text: 'In italiano si dice così:' }), 'a short text: ' + JSON.stringify(short.body));
  ok(ID.elevenRequest(D, D.voices.f, 'Buona sera!').body.text === 'Buona sera!' && ID.elevenRequest(D, D.voices.f, 'Buona sera!').body.previous_text, 'two words already ending in ! keep it and still get the hint');
  const long = ID.elevenRequest(D, D.voices.m, 'Come ti chiami');
  ok(JSON.stringify(long.body) === JSON.stringify({ text: 'Come ti chiami', model_id: 'eleven_multilingual_v2', voice_settings: { speed: 0.9 } }), 'three words go as they are: ' + JSON.stringify(long.body));
  ok(!/previous_text|In italiano si dice/.test(fs.readFileSync(path.join(__dirname, '../tools/record.js'), 'utf8')), 'tools/record.js has no rule of its own');
}

(async () => {
  const seen = []; let next = {};
  const MP3 = Buffer.alloc(3000, 7);
  const srv = http.createServer((req, res) => {
    const parts = []; req.on('data', (c) => parts.push(c));
    req.on('end', async () => {
      const b = JSON.parse(Buffer.concat(parts).toString('utf8')), c = next;
      seen.push({ url: req.url, key: req.headers['xi-api-key'], body: b });
      if (c.delayMs) await sleep(c.delayMs);
      if (c.status) { res.writeHead(c.status, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ detail: { status: c.detail || 'error', message: 'x' } })); }
      res.writeHead(200, Object.assign({ 'Content-Type': 'audio/mpeg' }, c.noCost ? {} : { 'character-cost': String(b.text.length) })); res.end(MP3);
    });
  });
  await new Promise((go) => srv.listen(0, '127.0.0.1', go));
  const media = fs.mkdtempSync(path.join(os.tmpdir(), 'live-'));
  // the database: eleven_usage as rows per day (one day here)
  let total = { calls: 0, chars: 0, credits: 0 };
  const q = async (sql, params) => {
    if (/^SELECT/.test(sql.trim())) return { rows: [total] };
    if (/INSERT INTO eleven_usage/.test(sql)) { total = { calls: total.calls + 1, chars: total.chars + params[0], credits: total.credits + params[1] }; return { rows: [] }; }
    throw new Error('unexpected query ' + sql);
  };
  const logged = []; const warn = console.warn; console.warn = (m) => logged.push(String(m));
  const make = (extra) => require('../server/src/eleven.js')({ LOCAL: true, q, media, env: Object.assign({
    ELEVENLABS_API_KEY: 'k-test', ELEVENLABS_BASE_URL: 'http://127.0.0.1:' + srv.address().port, ELEVENLABS_WAIT_MS: '300' }, extra) });
  try {
    ok(!require('../server/src/eleven.js')({ LOCAL: true, q, media, env: {} }).on, 'no key: off');
    ok(!make({ ELEVENLABS_LIVE: '0' }).on && !make({ ELEVENLABS_MONTHLY_CREDITS: '0' }).on, 'ELEVENLABS_LIVE=0 or a ceiling of 0: off');
    let L = make();
    ok(L.on && L.ceiling === 20000, 'on with a key, 20,000 credits a month by default');
    const at = L.find('  Ciao  ', 'f', false), D = ID.elevenSettings(() => '');
    ok(at.id === ID.recordingId(D, D.voices.f, 'Ciao') && at.file === path.join(media, 'live', at.id.slice(0, 2), at.id + '.mp3') && !at.exists, 'the id is the bulk recording\'s, of the text as given');
    const both = await Promise.all([L.make(at), L.make(at)]);
    ok(both[0].file === at.file && both[1].file === at.file && seen.length === 1 && fs.readFileSync(at.file).equals(MP3), 'two requests together make it once: ' + JSON.stringify(both) + ' ' + seen.length);
    ok(seen[0].key === 'k-test' && seen[0].body.text === 'Ciao.' && seen[0].body.previous_text === ID.SHORT_HINT, 'with the key header and the short-text hint: ' + JSON.stringify(seen[0].body));
    ok(L.find('Ciao', 'f').exists && L.find('Ciao', 'm').exists === false, 'kept, in its own voice only');
    ok(total.calls === 1 && total.chars === 4 && total.credits === 5, 'the service\'s character-cost is counted: ' + JSON.stringify(total));
    const line = JSON.parse(fs.readFileSync(path.join(media, 'live', 'manifest.jsonl'), 'utf8').trim());
    ok(line.id === at.id && line.slot === 'f' && line.text === 'Ciao' && line.credits === 5, 'and listed in live/manifest.jsonl for a later upload: ' + JSON.stringify(line));
    ok(fs.readdirSync(path.dirname(at.file)).every((n) => !/\.tmp$/.test(n)), 'nothing half-written is left');
    next = { noCost: true };
    ok((await L.make(L.find('Una frase di venti caratteri.', 'm'))).file && total.credits === 5 + Math.ceil(29 * 0.4), 'without the header, 0.4 a character: ' + total.credits);
    // the ceiling
    next = {};
    L = make({ ELEVENLABS_MONTHLY_CREDITS: String(total.credits + 10) });
    const n0 = seen.length;
    const over = await L.make(L.find('Questa frase supera il tetto del mese.', 'f'));
    ok(over.file === null && over.why === 'ceiling' && seen.length === n0, 'over the month\'s ceiling nothing is asked: ' + JSON.stringify(over));
    ok(logged.filter((l) => /credits used this month/.test(l)).length === 1, 'and it is logged: ' + JSON.stringify(logged));
    // the concurrency gate and its short queue: one at a time, four waiting, the rest turned away
    L = make({ ELEVENLABS_CONCURRENCY: '1', ELEVENLABS_WAIT_MS: '3000' });
    next = { delayMs: 150 };
    const many = await Promise.all(Array.from({ length: 7 }, (_, i) => L.make(L.find('Frase in coda numero ' + i + '.', 'f'))));
    ok(many.filter((x) => x.file).length === 5 && many.filter((x) => x.why === 'queue').length === 2, 'one at a time and four in line; the rest go to Azure: ' + JSON.stringify(many.map((x) => x.why || 'ok')));
    // the learner's wait: past it, null (Azure), and the call finishes and is kept for the next request
    L = make();
    next = { delayMs: 600 };
    const slowAt = L.find('Una frase lenta da fare.', 'f'), t0 = Date.now(), slow = await L.make(slowAt);
    ok(slow.file === null && slow.why === 'late' && Date.now() - t0 < 550, 'a slow answer: the learner waits ' + (Date.now() - t0) + ' ms, then Azure');
    await sleep(500);
    ok(L.find('Una frase lenta da fare.', 'f').exists, 'the slow call still finishes and its sentence is kept');
    // 5xx: Azure now, and a short pause
    next = { status: 503 };
    const n1 = seen.length, five = await L.make(L.find('Il servizio non risponde bene.', 'f'));
    const paused = await L.make(L.find('Subito dopo il guasto.', 'f'));
    ok(five.why === 'busy' && paused.why === 'paused' && seen.length === n1 + 1 && L.paused() > 0 && L.paused() <= 15, 'a 5xx is Azure for 15 s: ' + JSON.stringify([five, paused, L.paused()]));
    // quota_exceeded: no call for an hour, logged once
    L = make(); next = { status: 401, detail: 'quota_exceeded' };
    const n2 = seen.length, quota = await L.make(L.find('Senza crediti.', 'f'));
    next = {};
    const after = await Promise.all([L.make(L.find('Dopo la quota.', 'f')), L.make(L.find('Ancora dopo la quota.', 'm'))]);
    ok(quota.why === 'quota' && after.every((x) => x.why === 'paused') && seen.length === n2 + 1 && L.paused() > 3500, 'quota_exceeded: no further call for an hour: ' + JSON.stringify([quota, after, L.paused()]));
    ok(logged.filter((l) => /quota_exceeded/.test(l)).length === 1 && !logged.some((l) => /k-test/.test(l)), 'logged once, never the key: ' + JSON.stringify(logged));
    L = make(); next = { status: 401, detail: 'invalid_api_key' };
    const refused = await L.make(L.find('Chiave rifiutata.', 'f'));
    ok(refused.why === 'refused' && L.paused() > 3500, 'a refused key: an hour too');
    next = {};
    // no text in the log
    ok(!logged.some((l) => /Ciao|Frase|frase|Senza|Chiave/.test(l)), 'no sentence is logged: ' + JSON.stringify(logged));
  } finally {
    console.warn = warn; srv.close(); fs.rmSync(media, { recursive: true, force: true });
  }
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(errs.concat(['threw: ' + (e.stack || e)]))); });
