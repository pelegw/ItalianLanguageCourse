// Stand-ins for the outside services, used only by tests/stack.sh: a pretend Google (sign-in page, token
// exchange, signing keys), a pretend Azure Speech (voice and speaking check), a pretend Claude API (the tutor) and a
// pretend S3 bucket of ElevenLabs recordings (its own SigV4 check, written apart from server/src/s3.js) and a pretend
// ElevenLabs text-to-speech API (the server's live path for sentences with no recording).
// The test says who the "next" person is or how Azure or Claude should answer, then drives the app normally.
const http = require("node:http"), crypto = require("node:crypto");
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
const other = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 }); // a key Google never published
const jwk = Object.assign(publicKey.export({ format: "jwk" }), { kid: "mock-1", alg: "RS256", use: "sig" });
const b64 = (x) => Buffer.from(typeof x === "string" ? x : JSON.stringify(x)).toString("base64url");
let next = {}; const codes = new Map(); const seen = [];
let azure = {}, lastRef = ""; const heard = { tts: [], stt: [] };
const raw = (req) => new Promise((ok) => { const parts = []; req.on("data", (c) => parts.push(c)); req.on("end", () => ok(Buffer.concat(parts))); });
// Half a second of silence as real MP3 frames (MPEG-1 layer III, 128 kbit/s, 44.1 kHz), so a browser can play it.
const frame = Buffer.alloc(417); frame.set([0xff, 0xfb, 0x90, 0x64]);
const SILENT_MP3 = Buffer.concat(Array.from({ length: 20 }, () => frame));
const body = (req) => new Promise((ok) => { let s = ""; req.on("data", (c) => { s += c; }); req.on("end", () => ok(s)); });
const json = (res, code, obj) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(obj)); };

// ---- the S3 bucket "mock-audio" (path-style: /s3/mock-audio/<key>) ----
// The recordings it holds, named by the course's one id rule (server/src/voice-id.js, mounted beside this file) with
// the default voices. A recording is 30 silent frames, so it is told apart from Azure's 20 by its length.
const ID = require("./voice-id.js"), ELEVEN = ID.elevenSettings(() => "");
const RECORDED_MP3 = Buffer.concat(Array.from({ length: 30 }, () => frame));
const recIdOf = (t, g, alt) => ID.recordingId(ELEVEN, ELEVEN.voices[ID.slotOf(g, alt)], ID.tidy(t));
const RECORDED = [ // [text, g, alt, in the bucket]
  ["Registrazione di prova numero uno.", "f", false, true], ["Registrazione di prova numero due.", "m", true, true],
  ["Registrazione di prova numero tre.", "f", false, true], ["Registrazione di prova numero quattro.", "m", false, true],
  ["Registrazione che manca nel secchio.", "f", false, false], // listed in the manifest, but the object is not there
];
const objects = new Map();
for (const [t, g, alt, there] of RECORDED) if (there) { const id = recIdOf(t, g, alt); objects.set("elevenlabs/" + id.slice(0, 2) + "/" + id + ".mp3", RECORDED_MP3); }
objects.set("elevenlabs/manifest.jsonl", Buffer.from(RECORDED.map(([t, g, alt]) => JSON.stringify({ id: recIdOf(t, g, alt), slot: ID.slotOf(g, alt), text: t })).join("\n") + "\nnot json\n"));
let s3 = {}; const s3seen = [];
const S3_KEY = { id: "AKIAMOCKEXAMPLE00001", secret: "mock/secret+key", token: "mock-session-token", region: "eu-central-1" };
const hmac = (k, d) => crypto.createHmac("sha256", k).update(d).digest();
// The request's signature, checked the way S3 does: the canonical request rebuilt from what arrived.
function s3signed(req, url) {
  const m = /^AWS4-HMAC-SHA256 Credential=([^/]+)\/(\d{8})\/([^/]+)\/s3\/aws4_request, SignedHeaders=([a-z0-9;-]+), Signature=([0-9a-f]{64})$/.exec(req.headers.authorization || "");
  if (!m || m[1] !== S3_KEY.id || m[3] !== S3_KEY.region) return "no or wrong credential scope";
  const names = m[4].split(";"), date = req.headers["x-amz-date"] || "";
  for (const h of ["host", "x-amz-date", "x-amz-content-sha256", "x-amz-security-token"]) if (!names.includes(h)) return h + " not signed";
  if (req.headers["x-amz-security-token"] !== S3_KEY.token || !date.startsWith(m[2])) return "token or date";
  const when = Date.parse(date.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/, "$1-$2-$3T$4:$5:$6Z"));
  if (!(Math.abs(Date.now() - when) < 15 * 60 * 1000)) return "x-amz-date too far from now";
  if (req.headers["x-amz-content-sha256"] !== crypto.createHash("sha256").update("").digest("hex")) return "payload hash";
  const canonical = [req.method, url.pathname, url.search.slice(1), names.map((n) => n + ":" + String(req.headers[n]).trim() + "\n").join(""), m[4], req.headers["x-amz-content-sha256"]].join("\n");
  const toSign = ["AWS4-HMAC-SHA256", date, `${m[2]}/${m[3]}/s3/aws4_request`, crypto.createHash("sha256").update(canonical).digest("hex")].join("\n");
  const key = hmac(hmac(hmac(hmac("AWS4" + S3_KEY.secret, m[2]), m[3]), "s3"), "aws4_request");
  return crypto.createHmac("sha256", key).update(toSign).digest("hex") === m[5] ? "" : "signature does not match";
}
async function s3get(req, res, url) {
  const key = decodeURIComponent(url.pathname.slice("/s3/mock-audio/".length)), why = s3signed(req, url);
  s3seen.push({ key, signed: !why, why });
  if (s3.fail === "drop") return req.socket.destroy();
  if (s3.fail) return json(res, s3.fail, {});
  if (why) { res.writeHead(403, { "Content-Type": "application/xml" }); return res.end("<Error><Code>SignatureDoesNotMatch</Code></Error>"); }
  if (req.method !== "GET" || !objects.has(key)) { res.writeHead(404, { "Content-Type": "application/xml" }); return res.end("<Error><Code>NoSuchKey</Code></Error>"); }
  const b = objects.get(key), etag = '"' + crypto.createHash("md5").update(b).digest("hex") + '"';
  if (req.headers["if-none-match"] === etag) { res.writeHead(304, { ETag: etag }); return res.end(); }
  res.writeHead(200, { "Content-Type": key.endsWith(".mp3") ? "audio/mpeg" : "application/octet-stream", "Content-Length": b.length, ETag: etag }); res.end(b);
}

// ---- ElevenLabs (POST /eleven/v1/text-to-speech/<voice>?output_format=...), for the server's live path ----
// Checks the key header and the body shape tools/record.js sends (the course's voices, model and speed; a text of one
// or two words sent with a full stop and the previous_text hint, a longer one without). Answers 40 silent frames (Azure
// 20, a bucket recording 30) with a character-cost header. What the test wants next: { delayMs, status, detail
// (e.g. "quota_exceeded"), cost (the header's value), noCost (no header) }; it holds until the next.
let eleven = {}; const elevenSeen = [];
const ELEVEN_MP3 = Buffer.concat(Array.from({ length: 40 }, () => frame));
async function elevenTts(req, res, url) {
  const text = (await raw(req)).toString("utf8"); let b = null; try { b = JSON.parse(text); } catch (e) { /* checked below */ }
  const voice = decodeURIComponent(url.pathname.split("/").pop()), call = { voice, body: b, at: Date.now(), status: 0, why: "" };
  elevenSeen.push(call);
  const fail = (status, why, detail) => { call.status = status; call.why = why; json(res, status, { detail: detail || { status: "invalid_request", message: why } }); };
  if (req.headers["xi-api-key"] !== "mock-eleven-key") return fail(401, "key", { status: "invalid_api_key", message: "Invalid API key" });
  const words = b && typeof b.text === "string" ? b.text.split(" ").length : 0, short = words > 0 && words <= 2;
  const why = !b ? "not JSON" : req.headers["content-type"] !== "application/json" ? "content type"
    : url.searchParams.get("output_format") !== ID.ELEVEN_FORMAT ? "output_format"
    : !Object.values(ELEVEN.voices).includes(voice) ? "voice " + voice
    : b.model_id !== ELEVEN.model || !b.voice_settings || b.voice_settings.speed !== ELEVEN.speed ? "model or speed"
    : Object.keys(b).some((k) => !["text", "model_id", "voice_settings", "previous_text"].includes(k)) || "next_text" in b ? "unexpected key"
    : short && (b.previous_text !== ID.SHORT_HINT || !/[.!?…]$/.test(b.text)) ? "a short text needs previous_text and a full stop"
    : !short && "previous_text" in b ? "previous_text on a longer text" : "";
  if (why) return fail(400, why);
  const c = eleven;
  if (c.delayMs) { await new Promise((go) => setTimeout(go, c.delayMs)); if (res.destroyed) { call.why = "hung up"; return; } }
  if (c.status) return fail(c.status, "asked", c.detail ? { status: c.detail, message: "the test asked for this" } : null);
  call.status = 200;
  res.writeHead(200, Object.assign({ "Content-Type": "audio/mpeg", "Content-Length": ELEVEN_MP3.length }, c.noCost ? {} : { "character-cost": String(c.cost != null ? c.cost : b.text.length) }));
  res.end(ELEVEN_MP3);
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://mock");
  if (url.pathname === "/eleven/next") { eleven = JSON.parse((await raw(req)).toString() || "{}"); return json(res, 200, { ok: true }); }
  if (url.pathname === "/eleven/seen") return json(res, 200, { calls: elevenSeen, bytes: ELEVEN_MP3.length });
  if (url.pathname.startsWith("/eleven/v1/text-to-speech/") && req.method === "POST") return elevenTts(req, res, url);
  seen.push(req.method + " " + url.pathname);
  // test control: who signs in next, and what is wrong with their token (if anything)
  if (url.pathname === "/google/next") { next = JSON.parse((await body(req)) || "{}"); return json(res, 200, { ok: true }); }
  if (url.pathname === "/seen") return json(res, 200, { seen });
  if (url.pathname === "/google/auth") {
    const q = url.searchParams;
    if (next.stuck) { res.writeHead(200, { "Content-Type": "text/html" }); return res.end("<h1>Access blocked</h1>"); } // Google refuses on its own page and never sends them back
    if (next.cancel) { res.writeHead(302, { Location: q.get("redirect_uri") + "?error=access_denied&state=" + q.get("state") }); return res.end(); }
    const code = crypto.randomBytes(12).toString("hex");
    codes.set(code, { who: next, nonce: q.get("nonce"), client: q.get("client_id"), redirect: q.get("redirect_uri") });
    res.writeHead(302, { Location: q.get("redirect_uri") + "?" + new URLSearchParams({ code, state: next.state || q.get("state") }) });
    return res.end();
  }
  if (url.pathname === "/google/token" && req.method === "POST") {
    const f = new URLSearchParams(await body(req)), c = codes.get(f.get("code"));
    codes.delete(f.get("code"));
    if (!c || f.get("client_secret") !== "mock-secret" || f.get("client_id") !== c.client || f.get("redirect_uri") !== c.redirect || f.get("grant_type") !== "authorization_code") return json(res, 400, { error: "invalid_grant" });
    const w = c.who, now = Math.floor(Date.now() / 1000);
    const claims = { iss: w.iss || "https://accounts.google.com", aud: w.aud || c.client, sub: "sub-" + w.email, email: w.email, email_verified: w.email_verified !== false,
      name: w.name || "", nonce: w.nonce || c.nonce, iat: now, exp: w.expired ? now - 60 : now + 3600 };
    const head = { alg: w.alg || "RS256", kid: w.kid || "mock-1", typ: "JWT" };
    const signed = b64(head) + "." + b64(claims);
    const sig = w.alg === "none" ? "" : crypto.sign("RSA-SHA256", Buffer.from(signed), w.forged ? other.privateKey : privateKey).toString("base64url");
    return json(res, 200, { access_token: "x", token_type: "Bearer", expires_in: 3600, id_token: signed + "." + sig });
  }
  if (url.pathname === "/google/jwks") return json(res, 200, { keys: [jwk] });

  // ---- S3: test control (fail: an HTTP status or "drop"; {} to recover), what was asked, and the bucket ----
  if (url.pathname === "/s3/next") { s3 = JSON.parse((await raw(req)).toString() || "{}"); return json(res, 200, { ok: true }); }
  if (url.pathname === "/s3/seen") return json(res, 200, { seen: s3seen, recorded: RECORDED.map(([t, g, alt]) => ({ t, g, alt, id: recIdOf(t, g, alt) })), bytes: RECORDED_MP3.length });
  if (url.pathname.startsWith("/s3/mock-audio/")) return s3get(req, res, url);
  // ---- Azure Speech ----
  if (url.pathname === "/azure/next") { azure = JSON.parse((await raw(req)).toString() || "{}"); return json(res, 200, { ok: true }); }
  if (url.pathname === "/azure/seen") return json(res, 200, heard);
  const keyOk = req.headers["ocp-apim-subscription-key"] === "mock-azure-key";
  if (url.pathname === "/tts/cognitiveservices/v1" && req.method === "POST") {
    const ssml = (await raw(req)).toString("utf8");
    if (!keyOk) return json(res, 401, {});
    if (azure.ttsStatus) return json(res, azure.ttsStatus, {});
    if (req.headers["content-type"] !== "application/ssml+xml" || !req.headers["x-microsoft-outputformat"] || !req.headers["user-agent"]) return json(res, 400, {});
    heard.tts.push({ ssml, format: req.headers["x-microsoft-outputformat"] });
    // ttsBytes: a recording of that size (the silent one, padded), to pass something larger than nginx's buffers
    const out = azure.ttsBytes > SILENT_MP3.length ? Buffer.concat([SILENT_MP3, Buffer.alloc(azure.ttsBytes - SILENT_MP3.length)]) : SILENT_MP3;
    res.writeHead(200, { "Content-Type": "audio/mpeg" }); return res.end(out);
  }
  if (url.pathname === "/stt/speech/recognition/conversation/cognitiveservices/v1" && req.method === "POST") {
    const audio = await raw(req);
    if (!keyOk) return json(res, 401, {});
    if (azure.sttStatus) return json(res, azure.sttStatus, {});
    if (url.searchParams.get("language") !== "it-IT" || url.searchParams.get("format") !== "detailed" || req.headers["content-type"] !== "audio/wav; codecs=audio/pcm; samplerate=16000") return json(res, 400, {});
    const pa = req.headers["pronunciation-assessment"] ? JSON.parse(Buffer.from(req.headers["pronunciation-assessment"], "base64").toString("utf8")) : null;
    heard.stt.push({ bytes: audio.length, pa });
    if (pa) lastRef = pa.ReferenceText;
    else if (azure.echo) await new Promise((go) => setTimeout(go, 200)); // let the scored twin of this request arrive first
    if (azure.nomatch) return json(res, 200, { RecognitionStatus: "NoMatch", Offset: 0, Duration: 0 });
    // like the real service, a scored request "hears" the sentence it was told to expect
    const said = pa ? pa.ReferenceText : (azure.echo ? lastRef : azure.text || "Buongiorno a tutti.");
    const best = { Confidence: 0.97, Lexical: said.toLowerCase(), ITN: said.toLowerCase(), MaskedITN: said.toLowerCase(), Display: said };
    if (pa) { // the flat shape the REST endpoint really uses: scores on the result and on each word
      const bad = azure.bad || [];
      Object.assign(best, { AccuracyScore: bad.length ? 71.4 : 96.2, FluencyScore: 88.0, CompletenessScore: 100.0, PronScore: bad.length ? 74.6 : 93.5,
        Words: said.replace(/[.,!?]/g, "").split(/\s+/).map((w) => ({ Word: w.toLowerCase(), Offset: 0, Duration: 1, AccuracyScore: bad.includes(w.toLowerCase()) ? 38.0 : 97.0, ErrorType: bad.includes(w.toLowerCase()) ? "Mispronunciation" : "None" })) });
    }
    return json(res, 200, { RecognitionStatus: "Success", Offset: 700000, Duration: 8400000, DisplayText: said, NBest: [best] });
  }
  // ---- the Claude API (POST /v1/messages, streamed; a beta request differs only by its anthropic-beta header) ----
  if (url.pathname === "/anthropic/next") { claude = JSON.parse((await raw(req)).toString() || "{}"); return json(res, 200, { ok: true }); }
  if (url.pathname === "/anthropic/seen") return json(res, 200, { calls: asked });
  if (url.pathname === "/anthropic/v1/messages" && req.method === "POST") return messages(req, res, url);
  json(res, 404, { error: "not_found" });
}).listen(9000, () => console.log("mock services on :9000"));

// What the test wants the next calls to get: { text, stop: "refusal"|"max_tokens", status, errorType, errorCode,
// streamError (an error event after the first piece of text), usage: {input_tokens, output_tokens}, delayMs,
// retryAfter (seconds, in place of the usual 20 ms retry-after-ms), startDelayMs (the stream opens, then waits before
// message_start), malformed (a broken data line carrying this text after the first piece), noStop (the stream ends
// after the text without message_delta and message_stop) }. stop may be any stop reason.
// It holds until the test sends another. Every call is recorded with its path, beta header, body and whether the
// caller hung up before the end.
let claude = {}; const asked = [];
const CHAT = "Benissimo! E tu, che cosa fai di bello stasera?\n---\nEN: Great! And you, what are you up to tonight?\nFIX: OK\nNOTE: ";
const MODELS = ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"];
// A one-prompt text task (explain, more, ask) gets ANSWER; a JSON task gets the object for its schema, told apart by
// the schema's first key. A reply cut at max_tokens is cut in half, as a real one would be.
const ANSWER = "Si dice **sono andata**: andare forma il passato prossimo con essere, e il participio si accorda con chi parla.";
const JSONS = {
  corrected: { score: 14, corrected: "Ieri sono andata al mare con la mia amica.", strengths: "A clear answer that does what the task asks.", fixes: ["\"sono andato\" → \"sono andata\": the participle agrees with a female subject."] },
  replies: { replies: [{ it: "Vado al cinema.", tr: "I am going to the cinema." }, { it: "Resto a casa.", tr: "I am staying at home." }] },
  title: { title: "Al mercato", sentences: [{ it: "Marta va al mercato il sabato.", tr: "Marta goes to the market on Saturdays." }, { it: "Compra mele e pane.", tr: "She buys apples and bread." }, { it: "Poi beve un caffè.", tr: "Then she has a coffee." }],
    questions: [{ q: "Quando va al mercato Marta?", options: ["Il sabato", "La domenica", "Il lunedì"], a: 0 }, { q: "Che cosa compra?", options: ["Pesce", "Mele e pane", "Latte"], a: 1 }] },
};
const apiError = (res, status, type, message, code) => {
  res.writeHead(status, Object.assign({ "Content-Type": "application/json", "request-id": "req_mock_err" }, claude.retryAfter ? { "retry-after": String(claude.retryAfter) } : { "retry-after-ms": "20" }));
  res.end(JSON.stringify({ type: "error", error: Object.assign({ type, message }, code ? { details: { error_code: code } } : {}), request_id: "req_mock_err" }));
};
async function messages(req, res, url) {
  const text = (await raw(req)).toString("utf8"); let b = {}; try { b = JSON.parse(text); } catch (e) { /* checked below */ }
  const call = { path: url.pathname + url.search, auth: req.headers.authorization ? "bearer" : req.headers["x-api-key"] ? "x-api-key" : null, beta: req.headers["anthropic-beta"] || null, version: req.headers["anthropic-version"] || null, body: b, aborted: false, done: false };
  asked.push(call);
  // SDK 1.x (API version 2026-10-21) sends the key as a bearer token; older clients send x-api-key.
  if (req.headers.authorization !== "Bearer mock-anthropic-key" && req.headers["x-api-key"] !== "mock-anthropic-key") return apiError(res, 401, "authentication_error", "invalid API key");
  // What the real API refuses on these models (shared/model-migration.md), so a wrong request cannot pass here.
  const msgs = Array.isArray(b.messages) ? b.messages : [], beta = (call.beta || "").split(",");
  const bad = !b.model || !b.max_tokens || !msgs.length ? "model, max_tokens and messages are required"
    : b.stream !== true ? "the tutor always streams"
    : "thinking" in b ? "thinking: no thinking setting is sent (disabled is a 400 on Opus 5.5 and Sonnet 5.5)"
    : ["temperature", "top_p", "top_k"].some((k) => k in b) ? "sampling parameters are rejected"
    : "tool_choice" in b || "tools" in b ? "no tools here"
    : msgs[msgs.length - 1].role !== "user" ? "assistant prefill is rejected: end with a user turn"
    : "fallbacks" in b && !beta.includes("server-side-fallback-2026-07-01") ? "fallbacks needs the server-side-fallback-2026-07-01 beta header"
    : Array.isArray(b.fallbacks) && b.model === "claude-haiku-5-5" ? "Claude Haiku 5.5 has no server-side fallback list" : "";
  if (bad) return apiError(res, 400, "invalid_request_error", bad);
  if (!MODELS.includes(b.model)) return apiError(res, 404, "not_found_error", "model: " + b.model);
  const c = claude;
  if (c.status) return apiError(res, c.status, c.errorType || "api_error", "the test asked for this", c.errorCode);
  res.on("close", () => { if (!call.done) call.aborted = true; });
  res.writeHead(200, { "Content-Type": "text/event-stream; charset=utf-8", "request-id": "req_mock_" + asked.length });
  const ev = (type, data) => { if (!res.destroyed) res.write("event: " + type + "\ndata: " + JSON.stringify(Object.assign({ type }, data)) + "\n\n"); };
  const wait = () => new Promise((go) => setTimeout(go, c.delayMs == null ? 60 : c.delayMs));
  const usage = Object.assign({ input_tokens: 100, output_tokens: 20 }, c.usage);
  if (c.startDelayMs) { res.write(": opening\n\n"); await new Promise((go) => setTimeout(go, c.startDelayMs)); if (res.destroyed) return; }
  ev("message_start", { message: { id: "msg_mock_" + asked.length, type: "message", role: "assistant", model: b.model, content: [], stop_reason: null, stop_sequence: null, stop_details: null,
    usage: { input_tokens: usage.input_tokens, output_tokens: 1, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 } } });
  // thinking comes first and, by default on these models, empty
  ev("content_block_start", { index: 0, content_block: { type: "thinking", thinking: "", signature: "" } });
  ev("content_block_delta", { index: 0, delta: { type: "signature_delta", signature: "c2lnbmF0dXJl" } });
  ev("content_block_stop", { index: 0 });
  if (c.stop !== "refusal") {
    ev("content_block_start", { index: 1, content_block: { type: "text", text: "" } });
    const schema = b.output_config && b.output_config.format && b.output_config.format.schema;
    let reply = c.text || (schema ? JSON.stringify(JSONS[Object.keys(schema.properties || {})[0]] || {}) : msgs.length > 1 ? CHAT : ANSWER);
    if (c.stop === "max_tokens") reply = reply.slice(0, Math.ceil(reply.length / 2));
    const parts = reply.match(/[\s\S]{1,12}/g);
    for (let i = 0; i < parts.length; i++) {
      await wait();
      if (res.destroyed) return;
      ev("content_block_delta", { index: 1, delta: { type: "text_delta", text: parts[i] } });
      if (c.streamError && i === 0) { ev("error", { error: { type: c.streamError, message: "the test asked for this" } }); call.done = true; return res.end(); }
      if (c.malformed && i === 0) { res.write("event: content_block_delta\ndata: {\"type\": \"content_block_delta\", " + c.malformed + "\n\n"); }
    }
    ev("content_block_stop", { index: 1 });
  }
  if (c.noStop) { call.done = true; return res.end(); }
  ev("message_delta", { delta: { stop_reason: c.stop || "end_turn", stop_sequence: null, stop_details: c.stop === "refusal" ? { type: "refusal", category: "cyber", explanation: null } : null },
    usage: { output_tokens: usage.output_tokens } });
  ev("message_stop", {});
  call.done = true; res.end();
}
