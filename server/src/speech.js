/* Italian voice and the speaking check, through Azure AI Speech (plain REST; the key never leaves the server).
   - GET  /api/speech/tts?t=<italian>&g=m|f&alt=0|1   one sentence as MP3. Every sentence is synthesised once and
     kept on disk, so the fixed course content is paid for a single time, whoever asks first.
   - POST /api/speech/say  { t, g, alt }   the same for text the tutor wrote (its replies, a corrected answer, a story):
     sent in the body, so it is in no URL or log; made in memory and streamed, never written to disk. A stored
     recording of identical course text is used when there is one.
   - POST /api/speech/assess[?ref=<expected sentence>]  body: WAV, 16 kHz mono 16-bit. Returns what was heard and,
     when a reference sentence is given, pronunciation scores per word.
   With AUDIO_BUCKET set, a sentence recorded ahead of time in an ElevenLabs voice (src/recorded.js) is served in
   place of Azure's by both tts and say; it costs nothing from the learner's allowance, and it plays even with no
   Azure key (unrecorded sentences then answer not_configured, as with no voice at all).
   With ELEVENLABS_API_KEY set, a course sentence with no recording is made with ElevenLabs on its first tts request
   and kept (src/eleven.js), counted against the learner's allowance like a new Azure sentence. The order for tts:
   bucket recording, a sentence made that way before, ElevenLabs now, Azure (kept copy or new). An Azure answer given
   in place of an ElevenLabs one is sent no-cache, so the browser asks again later. The say route never reaches
   ElevenLabs: tutor text stays on Azure (a recording or ElevenLabs-made file of identical course text is used).
   Contract checked against Microsoft Learn (rest-text-to-speech, rest-speech-to-text-short), December 2026. */
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { tidy } = require("./voice-id");

module.exports = function speech({ env, LOCAL, q, need, send, Fail, readJson }) {
  const KEY = env.AZURE_SPEECH_KEY || "", REGION = (env.AZURE_SPEECH_REGION || "").trim().toLowerCase();
  // A custom-domain resource ("https://name.cognitiveservices.azure.com") instead of a region. Plain http is for the tests only.
  const CUSTOM = (env.AZURE_SPEECH_ENDPOINT || "").trim().replace(/\/+$/, "");
  const ON = !!KEY && (!!CUSTOM || /^[a-z0-9]+$/.test(REGION));
  if (KEY && !ON) console.warn("AZURE_SPEECH_KEY is set but AZURE_SPEECH_REGION (for example westeurope) is missing or malformed: the course voice stays off.");
  if (CUSTOM && !/^https:\/\//.test(CUSTOM) && !LOCAL) { console.error("AZURE_SPEECH_ENDPOINT must be an https:// address. Refusing to start."); process.exit(1); }
  const TTS_URL = CUSTOM ? CUSTOM + "/tts/cognitiveservices/v1" : `https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`;
  const STT_URL = (CUSTOM ? CUSTOM + "/stt" : `https://${REGION}.stt.speech.microsoft.com`) + "/speech/recognition/conversation/cognitiveservices/v1";

  // Two women and two men, so a dialogue between two people of the same sex still has two voices.
  const VOICES = {
    f: env.AZURE_VOICE_F || "it-IT-ElsaNeural", m: env.AZURE_VOICE_M || "it-IT-DiegoNeural",
    f2: env.AZURE_VOICE_F2 || "it-IT-IsabellaNeural", m2: env.AZURE_VOICE_M2 || "it-IT-GiuseppeNeural",
  };
  for (const k in VOICES) if (!/^[A-Za-z0-9:-]{5,80}$/.test(VOICES[k])) { console.error("Voice name for " + k + " is not valid: " + VOICES[k]); process.exit(1); }
  const FORMAT = "audio-24khz-48kbitrate-mono-mp3";
  const MEDIA = env.MEDIA_DIR || "/data/media";
  const num = (v, d) => (Number.isFinite(Number(v)) && v !== undefined && v !== "" ? Number(v) : d);
  const DAILY_CHARS = num(env.SPEECH_DAILY_CHARS, 30000);     // new (not yet stored) characters one learner may have synthesised per day
  const DAILY_SECONDS = num(env.SPEECH_DAILY_SECONDS, 1800);  // seconds of speech one learner may have checked per day
  // Azure's transcript of a scored reading leans towards the sentence it was told to expect, and a wrong short word
  // can still score well. With this on, each scored recording is also transcribed plainly, and that transcript is
  // what the learner's words are judged by. It doubles the speech-check usage.
  const DOUBLE = env.SPEECH_DOUBLE_CHECK === "1";
  const MAX_TEXT = 1500, MAX_REF = 300, MAX_AUDIO = 60, MAX_AUDIO_SCORED = 30;
  const rec = require("./recorded")({ env, LOCAL, media: MEDIA });
  const live = require("./eleven")({ env, LOCAL, q, media: MEDIA });

  // At most N calls to Azure at once (the free tier allows one recognition at a time); the rest wait their turn.
  function gate(limit, maxWaiting) {
    let busy = 0; const waiting = [];
    return async (job) => {
      if (busy >= limit) { if (waiting.length >= maxWaiting) throw new Fail(503, "busy"); await new Promise((go) => waiting.push(go)); }
      busy++;
      try { return await job(); } finally { busy--; const go = waiting.shift(); if (go) go(); }
    };
  }
  const ttsGate = gate(num(env.AZURE_TTS_CONCURRENCY, 4), 40), sttGate = gate(num(env.AZURE_STT_CONCURRENCY, 2), 20);

  const used = async (userId) => (await q("SELECT tts_chars, stt_ms FROM speech_usage WHERE user_id = $1 AND day = CURRENT_DATE", [userId])).rows[0] || { tts_chars: 0, stt_ms: 0 };
  const spend = (userId, chars, ms) => q(`INSERT INTO speech_usage (user_id, day, tts_chars, stt_ms) VALUES ($1, CURRENT_DATE, $2, $3)
    ON CONFLICT (user_id, day) DO UPDATE SET tts_chars = speech_usage.tts_chars + EXCLUDED.tts_chars, stt_ms = speech_usage.stt_ms + EXCLUDED.stt_ms`, [userId, chars, ms]);
  // Takes `chars` from today's voice allowance in one statement, so requests arriving together cannot all pass the
  // check before any is counted. Throws 429 daily_limit when it does not fit; give it back with spend(id, -chars, 0).
  const reserve = async (userId, chars) => {
    const r = await q(`INSERT INTO speech_usage (user_id, day, tts_chars, stt_ms) SELECT $1::bigint, CURRENT_DATE, $2::int, 0 WHERE $2::int <= $3::int
      ON CONFLICT (user_id, day) DO UPDATE SET tts_chars = speech_usage.tts_chars + EXCLUDED.tts_chars
      WHERE speech_usage.tts_chars + EXCLUDED.tts_chars <= $3 RETURNING tts_chars`, [userId, chars, DAILY_CHARS]);
    if (!r.rows.length) throw new Fail(429, "daily_limit");
  };
  const refund = (userId, chars) => spend(userId, -chars, 0).catch(() => {});
  const upstream = (r, what) => {
    if (r.status === 429) return new Fail(503, "busy");
    console.error(`azure ${what}: HTTP ${r.status}` + (r.status === 401 || r.status === 403 ? " (check AZURE_SPEECH_KEY and AZURE_SPEECH_REGION)" : ""));
    return new Fail(502, "upstream");
  };

  /* ---------- text to speech ---------- */
  const xml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);
  const making = new Map(); // sentences being synthesised right now, so two learners asking together cost one call
  // Where one sentence in one voice is kept. { file, text, exists }
  function place(raw, g, alt) {
    const text = tidy(raw), voice = VOICES[(g === "m" ? "m" : "f") + (alt ? "2" : "")];
    const id = crypto.createHash("sha256").update(voice + "\n" + FORMAT + "\n" + text).digest("hex");
    const file = path.join(MEDIA, id.slice(0, 2), id + ".mp3");
    return { id, text, voice, file, exists: fs.existsSync(file) };
  }
  // One sentence from Azure, as MP3 bytes (in memory only).
  async function synth(at) {
    const r = await fetch(TTS_URL, {
      method: "POST", signal: AbortSignal.timeout(30000),
      headers: { "Ocp-Apim-Subscription-Key": KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": FORMAT, "User-Agent": "italiano-course" },
      body: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="it-IT"><voice name="${at.voice}">${xml(at.text)}</voice></speak>`,
    });
    if (!r.ok) throw upstream(r, "text to speech");
    const audio = Buffer.from(await r.arrayBuffer());
    if (!audio.length) throw new Fail(502, "upstream");
    return audio;
  }
  // Synthesise it and store it (once, even if asked for twice at the same moment).
  function make(at) {
    if (!making.has(at.id)) {
      making.set(at.id, ttsGate(async () => {
        const audio = await synth(at);
        await fs.promises.mkdir(path.dirname(at.file), { recursive: true });
        const tmp = at.file + "." + crypto.randomBytes(4).toString("hex") + ".tmp";
        await fs.promises.writeFile(tmp, audio);
        await fs.promises.rename(tmp, at.file);
      }).finally(() => making.delete(at.id)));
    }
    return making.get(at.id);
  }
  // A sentence's ElevenLabs recording on disk (fetched from the bucket the first time), or null: none, or not now.
  // id says whether it has one at all, so an answer from Azure in its place can be marked as not for keeping.
  async function recording(raw, g, alt) {
    const id = rec.on ? rec.find(raw, g, alt) : null;
    return { id, file: id ? await rec.file(id) : null };
  }
  const sendFile = async (res, file, cache) => {
    const stat = await fs.promises.stat(file);
    res.writeHead(200, { "Content-Type": "audio/mpeg", "Content-Length": stat.size, "Cache-Control": cache });
    fs.createReadStream(file).pipe(res);
  };
  const KEEP = "private, max-age=31536000, immutable", AGAIN = "private, no-cache";
  // Course text only (it comes in the address): bucket recording, ElevenLabs file made before, ElevenLabs now, Azure.
  async function tts(req, res, url) {
    const u = await need(req);
    if (!ON && !rec.on && !live.on) throw new Fail(404, "not_configured");
    const g = url.searchParams.get("g"), alt = url.searchParams.get("alt") === "1";
    const at = place(url.searchParams.get("t"), g, alt);
    if (!at.text || at.text.length > MAX_TEXT) throw new Fail(400, "bad_text");
    const r = await recording(at.text, g, alt);
    if (r.file) return sendFile(res, r.file, KEEP);
    const lv = live.on ? live.find(at.text, g, alt) : null;
    if (lv && lv.exists) return sendFile(res, lv.file, KEEP);
    // (a sentence the bucket lists but could not give just now is not made again: Azure stands in until S3 answers)
    if (lv && !r.id) {
      // New characters for this learner, as Azure's are; given back when ElevenLabs cannot make it now (and taken
      // again below only if Azure has to make it new). Past the allowance, a kept Azure copy is still free.
      let reserved = true;
      try { await reserve(u.id, at.text.length); } catch (e) { if (!(e instanceof Fail)) throw e; reserved = false; }
      if (reserved) {
        const made = await live.make(lv);
        if (made.file) return sendFile(res, made.file, KEEP);
        await refund(u.id, at.text.length);
      }
    }
    if (!ON) throw new Fail(404, "not_configured");
    if (!at.exists) {
      await reserve(u.id, at.text.length);
      try { await make(at); } catch (e) { await refund(u.id, at.text.length); throw e; }
    }
    // Azure standing in for a recording or an ElevenLabs sentence that could not be had just now: the browser must
    // not keep it for a year.
    return sendFile(res, at.file, r.id || live.on ? AGAIN : KEEP);
  }

  // Text the tutor wrote: nothing about it is kept, logged or put in a URL. Counted against the learner's daily voice
  // allowance like any new sentence; never stored by a browser or a proxy as a shared copy.
  async function sayPrivate(req, res) {
    const u = await need(req);
    if (!ON && !rec.on && !live.on) throw new Fail(404, "not_configured");
    const b = await readJson(req, 16 * 1024);
    if (!b || typeof b !== "object" || typeof b.t !== "string") throw new Fail(400, "bad_text");
    const alt = b.alt === true || b.alt === "1", at = place(b.t, b.g, alt);
    if (!at.text || at.text.length > MAX_TEXT) throw new Fail(400, "bad_text");
    const head = { "Content-Type": "audio/mpeg", "Cache-Control": "private, no-store" };
    // the same words as a recorded or stored course sentence: that recording, at no cost
    // (an ElevenLabs file made earlier for the same course words is used too; tutor text is never sent to ElevenLabs)
    const lv = live.on ? live.find(at.text, b.g, alt) : null;
    const kept = (await recording(at.text, b.g, alt)).file || (lv && lv.exists ? lv.file : null) || (ON && at.exists ? at.file : null);
    if (kept) {
      const stat = await fs.promises.stat(kept);
      res.writeHead(200, Object.assign(head, { "Content-Length": stat.size }));
      return fs.createReadStream(kept).pipe(res);
    }
    if (!ON) throw new Fail(404, "not_configured");
    await reserve(u.id, at.text.length);
    let audio;
    try { audio = await ttsGate(() => synth(at)); } catch (e) { await refund(u.id, at.text.length); throw e; }
    res.writeHead(200, Object.assign(head, { "Content-Length": audio.length }));
    res.end(audio);
  }

  /* ---------- what was said, and how well ---------- */
  function readAudio(req, limit) {
    return new Promise((resolve, reject) => {
      let size = 0; const parts = [];
      req.on("data", (c) => { size += c.length; if (size > limit) { reject(new Fail(413, "too_long")); req.destroy(); } else parts.push(c); });
      req.on("end", () => resolve(Buffer.concat(parts)));
      req.on("error", reject);
    });
  }
  // Seconds of sound in a 16 kHz mono 16-bit WAV, or -1 if it is anything else.
  function wavSeconds(b) {
    if (b.length < 44 || b.toString("latin1", 0, 4) !== "RIFF" || b.toString("latin1", 8, 12) !== "WAVE") return -1;
    let at = 12, fmtOk = false;
    while (at + 8 <= b.length) {
      const id = b.toString("latin1", at, at + 4), len = b.readUInt32LE(at + 4);
      if (id === "fmt ") fmtOk = b.readUInt16LE(at + 8) === 1 && b.readUInt16LE(at + 10) === 1 && b.readUInt32LE(at + 12) === 16000 && b.readUInt16LE(at + 22) === 16;
      if (id === "data") return fmtOk ? Math.min(len, b.length - at - 8) / 32000 : -1;
      at += 8 + len + (len % 2);
    }
    return -1;
  }
  async function assess(req, res, url) {
    const u = await need(req);
    if (!ON) throw new Fail(404, "not_configured");
    const ref = (url.searchParams.get("ref") || "").normalize("NFC").replace(/\s+/g, " ").trim();
    if (ref.length > MAX_REF) throw new Fail(400, "bad_text");
    const audio = await readAudio(req, 44 + (MAX_AUDIO + 1) * 32000);
    const seconds = wavSeconds(audio);
    if (seconds < 0) throw new Fail(400, "bad_audio");
    if (seconds < 0.3) return send(res, 200, { text: "", score: null, words: [] });
    if (seconds > (ref ? MAX_AUDIO_SCORED : MAX_AUDIO) + 0.5) throw new Fail(413, "too_long");
    const billed = seconds * (ref && DOUBLE ? 2 : 1);
    if ((await used(u.id)).stt_ms / 1000 + billed > DAILY_SECONDS) throw new Fail(429, "daily_limit");
    const headers = { "Ocp-Apim-Subscription-Key": KEY, "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000", Accept: "application/json" };
    if (ref) headers["Pronunciation-Assessment"] = Buffer.from(JSON.stringify({ ReferenceText: ref, GradingSystem: "HundredMark", Granularity: "Word", Dimension: "Comprehensive", EnableMiscue: "True" }), "utf8").toString("base64");
    const ask = (hdrs) => sttGate(async () => {
      const r = await fetch(STT_URL + "?language=it-IT&format=detailed&profanity=raw", { method: "POST", headers: hdrs, body: audio, signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw upstream(r, "speech to text");
      return r.json();
    });
    const plainHeaders = Object.assign({}, headers); delete plainHeaders["Pronunciation-Assessment"];
    const [out, plain] = await Promise.all([ask(headers), ref && DOUBLE ? ask(plainHeaders) : null]);
    await spend(u.id, 0, Math.round(billed * 1000));
    const best = (out.NBest || [])[0] || {};
    // The REST answer carries the scores directly on the result and on each word; the SDK nests them. Accept both.
    const pa = best.PronunciationAssessment || best, n = (v) => (Number.isFinite(Number(v)) ? Math.round(Number(v)) : null);
    const said = (o) => (o.RecognitionStatus === "Success" ? String(((o.NBest || [])[0] || {}).Display || o.DisplayText || "") : "");
    const heard = plain ? said(plain) : said(out);
    send(res, 200, {
      text: heard,
      score: ref && heard && said(out) && pa.AccuracyScore != null ? { accuracy: n(pa.AccuracyScore), fluency: n(pa.FluencyScore), completeness: n(pa.CompletenessScore), overall: n(pa.PronScore) } : null,
      words: ref && heard && said(out) ? (best.Words || []).map((w) => { const p = w.PronunciationAssessment || w; return { word: String(w.Word || ""), accuracy: n(p.AccuracyScore), error: String(p.ErrorType || "None") }; }) : [],
    });
  }

  route.on = ON; route.place = place; route.make = make; route.maxText = MAX_TEXT; route.recorded = rec; route.live = live; // for src/prerecord.js and index.js
  return route;
  async function route(req, res, url) {
    const p = url.pathname, m = req.method;
    // voice: some course audio can be had (Azure, or recordings alone); synth: any sentence can (Azure); recorded: a
    // tag for the list of recordings, which the browser adds to audio addresses (or null when there are none).
    // Admins also get the month's ElevenLabs credits and the ceiling (`eleven`; null when it is off).
    if (m === "GET" && p === "/api/speech/config") {
      const u = await need(req);
      const has = rec.on && rec.count() > 0;
      const out = { voice: ON || has || live.on, listen: ON, doubleCheck: ON && DOUBLE, synth: ON, recorded: has ? rec.tag() : null };
      if (u.role === "admin") {
        let used = null; try { used = live.on ? await live.usage() : null; } catch (e) { /* shown as unknown */ }
        out.eleven = live.on ? { on: true, credits: used ? used.credits : null, sentences: used ? used.calls : null, ceiling: live.ceiling, paused_s: live.paused() } : null;
      }
      send(res, 200, out);
      return true;
    }
    if (m === "GET" && p === "/api/speech/tts") { await tts(req, res, url); return true; }
    if (m === "POST" && p === "/api/speech/say") { await sayPrivate(req, res); return true; }
    if (m === "POST" && p === "/api/speech/assess") { await assess(req, res, url); return true; }
    return false;
  }
};
