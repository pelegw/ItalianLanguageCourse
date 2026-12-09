// Stand-ins for the outside services, used only by tests/stack.sh: a pretend Google (sign-in page, token
// exchange, signing keys) and a pretend Azure Speech (voice and speaking check). The test says who the "next"
// person is or how Azure should answer, then drives the app normally.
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

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://mock");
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
    res.writeHead(200, { "Content-Type": "audio/mpeg" }); return res.end(SILENT_MP3);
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
  json(res, 404, { error: "not_found" });
}).listen(9000, () => console.log("mock services on :9000"));
