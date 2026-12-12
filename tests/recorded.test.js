// Recorded audio (server/src/recorded.js, s3.js, voice-id.js) without Docker: the SigV4 signer against AWS's published
// examples, the recording id rule against tools/record.js, and the bucket reader against an in-process stand-in for
// S3 and the EC2 instance metadata service (credentials from the instance role, the manifest kept on disk, one fetch
// per recording, failures answered with null and logged once).
const http = require('node:http'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const crypto = require('node:crypto'), { execFileSync } = require('node:child_process');
const S3 = require('../server/src/s3.js'), ID = require('../server/src/voice-id.js');
const errs = [];
const ok = (cond, what) => { if (!cond) errs.push(what); };
const EMPTY = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
const EX = { id: 'AKIAIOSFODNN7EXAMPLE', secret: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY' };

// ---- SigV4: the S3 examples in "Authenticating Requests: Using the Authorization Header" (sig-v4-header-based-auth) ----
{
  const at = { host: 'examplebucket.s3.amazonaws.com', payloadHash: EMPTY, region: 'us-east-1', service: 's3', creds: EX, date: new Date('2013-05-24T00:00:00Z') };
  const get = S3.sign(Object.assign({ method: 'GET', path: '/test.txt', query: {}, headers: { Range: 'bytes=0-9' } }, at));
  ok(get.signature === 'f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41', 'GET Object example signature: ' + get.signature);
  ok(get.headers.authorization === 'AWS4-HMAC-SHA256 Credential=AKIAIOSFODNN7EXAMPLE/20130524/us-east-1/s3/aws4_request, SignedHeaders=host;range;x-amz-content-sha256;x-amz-date, Signature=f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41', 'GET Object example header: ' + get.headers.authorization);
  const list = S3.sign(Object.assign({ method: 'GET', path: '/', query: { 'max-keys': '2', prefix: 'J' }, headers: {} }, at));
  ok(list.signature === '34b48302e7b5fa45bde8084f4b7868a86f0a534bc59db6670ed5711ef69dc6f7', 'GET Bucket (list objects) example signature: ' + list.signature);
  // the signing-key example in the General Reference ("Examples of how to derive a signing key")
  ok(S3.signingKey('wJalrXUtnFEMI/K7MDENG+bPxRfiCYEXAMPLEKEY', '20120215', 'us-east-1', 'iam').toString('hex') === 'f4780e2d9f65fa895f9c67b32ce1baf0b0d8a43505a000a1a9e090d414db404d', 'signing key example');
  const tok = S3.sign(Object.assign({ method: 'GET', path: '/a b/ü.mp3', query: {}, headers: {} }, at, { creds: Object.assign({ token: 'T' }, EX) }));
  ok(/SignedHeaders=host;x-amz-content-sha256;x-amz-date;x-amz-security-token,/.test(tok.headers.authorization) && tok.headers['x-amz-security-token'] === 'T' && tok.canonical.split('\n')[1] === '/a%20b/%C3%BC.mp3', 'a session token is signed and the key is encoded: ' + tok.canonical.split('\n')[1]);
}

// ---- the recording id: the rule written out here, the shared module, and what tools/record.js finds on disk ----
{
  const rule = (voice, text) => crypto.createHash('sha256').update(['elevenlabs', voice, 'eleven_multilingual_v2', 'mp3_44100_128', '0.9', text].join('\n')).digest('hex');
  const D = ID.elevenSettings(() => '');
  ok(D.bad.length === 0 && D.voices.f === 'RXoaSpLaWTEckJgPUBG3' && D.voices.m === 'HuK8QKF35exsCh2e7fLT' && D.speed === 0.9 && D.format === 'mp3_44100_128', 'the defaults are the ones A1 was recorded with');
  ok(ID.recordingId(D, D.voices.f, 'Buongiorno, come sta?') === '002e7c6ba9495d89f9fb57aa603a839379ae424e23fce2e68c72ea8d84b89186', 'a known id (taken from the rule before it was shared)');
  ok(ID.recordingId(D, D.voices.m, 'Ciao') === rule('HuK8QKF35exsCh2e7fLT', 'Ciao'), 'the shared module follows the rule');
  ok(ID.elevenSettings((k) => ({ ELEVENLABS_SPEED: '0.90' })[k]).speed === 0.9 && ID.elevenSettings((k) => ({ ELEVENLABS_VOICE_F: 'bad id!' })[k]).bad.join() === 'ELEVENLABS_VOICE_F', 'speed is read as a number, a bad voice id is named');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rec-')), list = [
    { t: '  Ciao   a\ttutti ', g: 'f' }, { t: 'Buonasera.', g: 'm', alt: true }, { t: 'Arrivederci.', g: 'f', alt: true }, { t: 'Non registrata.', g: 'm' }];
  const voices = { f: 'RXoaSpLaWTEckJgPUBG3', m: 'HuK8QKF35exsCh2e7fLT', f2: 'gfKKsLN1k0oYYN9n2dXX', m2: 'YWXroL1TL4NDznxN5Cy4' };
  for (const [t, slot] of [['Ciao a tutti', 'f'], ['Buonasera.', 'm2'], ['Arrivederci.', 'f2']]) {
    const id = rule(voices[slot], t); fs.mkdirSync(path.join(dir, id.slice(0, 2)), { recursive: true }); fs.writeFileSync(path.join(dir, id.slice(0, 2), id + '.mp3'), 'x');
  }
  const env = Object.assign({}, process.env); for (const k of Object.keys(env)) if (/^ELEVENLABS_/.test(k)) delete env[k];
  const out = execFileSync('node', [path.join(__dirname, '../tools/record.js'), '--dry', '--out', dir, '--env', '/dev/null'], { input: JSON.stringify(list), encoding: 'utf8', env });
  ok(/4 sentences in the list, 3 already recorded, 1 to record/.test(out), 'tools/record.js finds the files named by the same rule: ' + out.trim());
  fs.rmSync(dir, { recursive: true, force: true });
}

// ---- the bucket reader against stand-ins for S3 and the instance metadata service ----
(async () => {
  const MP3 = Buffer.alloc(4000, 1), D = ID.elevenSettings(() => '');
  const idOf = (t, slot) => ID.recordingId(D, D.voices[slot], t);
  const A = idOf('Uno due tre.', 'f'), B = idOf('Quattro cinque.', 'm2'), GONE = idOf('Manca.', 'f');
  const state = { down: false, hits: [], imds: 0, unsigned: 0 };
  const KEY = { AccessKeyId: 'ASIAROLEEXAMPLE00001', SecretAccessKey: 'role/secret', Token: 'role-token' };
  const srv = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    if (u.pathname === '/latest/api/token') { state.imds++; if (req.method !== 'PUT' || !req.headers['x-aws-ec2-metadata-token-ttl-seconds']) { res.writeHead(400); return res.end(); } res.writeHead(200); return res.end('imds-token'); }
    if (u.pathname.startsWith('/latest/meta-data/iam/security-credentials/')) {
      if (req.headers['x-aws-ec2-metadata-token'] !== 'imds-token') { res.writeHead(401); return res.end(); }
      const role = u.pathname.split('/').pop();
      res.writeHead(200);
      return res.end(role ? JSON.stringify(Object.assign({ Code: 'Success', Expiration: new Date(Date.now() + 3600e3).toISOString() }, KEY)) : 'course-audio-role\n');
    }
    const key = u.pathname.replace(/^\/s3\/unit-audio\//, '');
    state.hits.push(key);
    if (state.down) { res.writeHead(500); return res.end(); }
    const a = req.headers.authorization || '';
    if (!a.includes('Credential=' + KEY.AccessKeyId + '/') || req.headers['x-amz-security-token'] !== KEY.Token) { state.unsigned++; res.writeHead(403); return res.end(); }
    const body = key === 'audio/manifest.jsonl' ? Buffer.from([A, B, GONE].map((id) => JSON.stringify({ id })).join('\n') + '\n')
      : key === `audio/${A.slice(0, 2)}/${A}.mp3` ? MP3 : key === `audio/${B.slice(0, 2)}/${B}.mp3` ? MP3 : null;
    if (!body) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { ETag: '"e1"' }); res.end(body);
  });
  await new Promise((go) => srv.listen(0, '127.0.0.1', go));
  const port = srv.address().port, media = fs.mkdtempSync(path.join(os.tmpdir(), 'media-'));
  const logged = []; const warn = console.warn, log = console.log; console.warn = (m) => logged.push(String(m)); console.log = (m) => logged.push(String(m));
  const make = (extra) => require('../server/src/recorded.js')({ LOCAL: true, media, env: Object.assign({
    AUDIO_BUCKET: 'unit-audio', AUDIO_PREFIX: 'audio/', AUDIO_ENDPOINT: 'http://127.0.0.1:' + port + '/s3', AWS_EC2_METADATA_SERVICE_ENDPOINT: 'http://127.0.0.1:' + port }, extra) });
  try {
    const off = require('../server/src/recorded.js')({ LOCAL: false, media, env: {} });
    ok(!off.on && off.find('Uno due tre.', 'f') === null, 'with no bucket nothing is recorded');
    let rec = make(); await rec.ready;
    ok(rec.count() === 3 && state.imds === 1 && state.unsigned === 0 && /^[0-9a-f]{12}$/.test(rec.tag()), 'the manifest is read with the instance role\'s keys: ' + rec.count() + ' ' + state.imds + ' ' + state.unsigned);
    ok(fs.existsSync(path.join(media, 'recorded', 'manifest.jsonl')), 'the manifest is kept on disk');
    ok(rec.find('  Uno   due tre. ', 'f') === A && rec.find('Quattro cinque.', 'm', true) === B && rec.find('Uno due tre.', 'm') === null && rec.find('Altro.', 'f') === null, 'a sentence is found in its own voice only, after tidying');
    const f1 = await rec.file(A), hits = state.hits.length, f2 = await rec.file(A);
    ok(f1 && f2 === f1 && fs.readFileSync(f1).equals(MP3) && state.hits.length === hits && f1 === path.join(media, 'recorded', A.slice(0, 2), A + '.mp3'), 'a recording is fetched once and then served from disk');
    const both = await Promise.all([rec.file(B), rec.file(B)]);
    ok(both[0] && both[0] === both[1] && state.hits.filter((k) => k.endsWith(B + '.mp3')).length === 1, 'two requests together fetch it once');
    ok(state.imds === 1, 'the role\'s keys are kept until they near their expiry: ' + state.imds);
    ok((await rec.file(GONE)) === null && (await rec.file(GONE)) === null && state.hits.filter((k) => k.endsWith(GONE + '.mp3')).length === 1, 'a listed but missing object answers null and is not asked for again at once');
    ok(logged.filter((l) => /recorded audio: a recording listed/.test(l)).length === 1, 'and is logged once: ' + JSON.stringify(logged));
    ok(fs.readdirSync(path.join(media, 'recorded', A.slice(0, 2))).every((n) => !/\.tmp$/.test(n)), 'nothing half-written is left');
    // a restart with S3 down: the kept manifest still knows what was recorded, and what is on disk still plays
    state.down = true;
    rec = make(); await rec.ready;
    ok(rec.count() === 3 && (await rec.file(A)) === f1, 'with S3 down after a restart the kept manifest and stored files still serve');
    fs.rmSync(path.join(media, 'recorded', B.slice(0, 2), B + '.mp3'));
    ok((await rec.file(B)) === null, 'a recording not on disk with S3 down answers null (the caller uses Azure)');
    ok(logged.some((l) => /recorded audio: S3 answered HTTP 500.*using Azure meanwhile/.test(l)), 'S3 down is logged: ' + JSON.stringify(logged.slice(-3)));
    state.down = false;
    // no instance metadata reachable from the container: the message says what to set
    logged.length = 0;
    rec = make({ AWS_EC2_METADATA_SERVICE_ENDPOINT: 'http://127.0.0.1:9' }); await rec.ready;
    ok(logged.some((l) => /hop limit to 2/.test(l) && /instance role/.test(l)), 'unreachable instance metadata names the hop limit: ' + JSON.stringify(logged));
    // keys in the environment are used as they are, without the metadata service
    const before = state.imds; logged.length = 0; state.unsigned = 0;
    rec = make({ AWS_ACCESS_KEY_ID: 'AKIAWRONG', AWS_SECRET_ACCESS_KEY: 'x' }); await rec.ready;
    ok(state.imds === before && state.unsigned === 1 && logged.some((l) => /HTTP 403.*instance role's policy/.test(l)), 'keys from the environment are used (here refused): ' + JSON.stringify(logged));
  } finally {
    console.warn = warn; console.log = log;
    srv.close(); fs.rmSync(media, { recursive: true, force: true });
  }
  console.log('ERRORS ' + JSON.stringify(errs));
})().catch((e) => { console.log('ERRORS ' + JSON.stringify(errs.concat(['threw: ' + (e.stack || e)]))); });
