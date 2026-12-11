/* The one definition of how a recorded sentence is named, shared by tools/record.js (which records with ElevenLabs)
   and src/recorded.js (which serves those recordings): the SHA-256 of provider, voice id, model, format, speed and
   the tidied text, one per line. Change nothing here without re-recording: every name would change. */
"use strict";
const crypto = require("node:crypto");

// The same tidying as the Azure path in src/speech.js, so one sentence has one text whoever asks.
const tidy = (text) => String(text || "").normalize("NFC").replace(/\s+/g, " ").trim();

const ELEVEN_FORMAT = "mp3_44100_128";
// The course's chosen voices (woman, man, and a second of each), model and speed, as recorded for A1.
const ELEVEN_DEFAULTS = {
  m: "HuK8QKF35exsCh2e7fLT", m2: "YWXroL1TL4NDznxN5Cy4", f: "RXoaSpLaWTEckJgPUBG3", f2: "gfKKsLN1k0oYYN9n2dXX",
  model: "eleven_multilingual_v2", speed: 0.9,
};

// The ElevenLabs settings from an environment reader get(name) (empty or missing = the default).
// Returns { voices: {m, m2, f, f2}, model, speed, format, bad: [names that are not valid] }.
function elevenSettings(get) {
  const v = (k, d) => { const x = get(k); return x === undefined || x === null || String(x).trim() === "" ? d : String(x).trim(); };
  const voices = { m: v("ELEVENLABS_VOICE_M", ELEVEN_DEFAULTS.m), m2: v("ELEVENLABS_VOICE_M2", ELEVEN_DEFAULTS.m2),
    f: v("ELEVENLABS_VOICE_F", ELEVEN_DEFAULTS.f), f2: v("ELEVENLABS_VOICE_F2", ELEVEN_DEFAULTS.f2) };
  const model = v("ELEVENLABS_MODEL", ELEVEN_DEFAULTS.model), speed = Number(v("ELEVENLABS_SPEED", "")) || ELEVEN_DEFAULTS.speed;
  const bad = Object.keys(voices).filter((k) => !/^[A-Za-z0-9]{10,40}$/.test(voices[k])).map((k) => "ELEVENLABS_VOICE_" + k.toUpperCase());
  if (!/^[A-Za-z0-9_.-]{1,60}$/.test(model)) bad.push("ELEVENLABS_MODEL");
  return { voices, model, speed, format: ELEVEN_FORMAT, bad };
}

// The voice slot for a request: g "m" or anything else (a woman), alt for the second voice of that kind.
const slotOf = (g, alt) => (g === "m" ? "m" : "f") + (alt ? "2" : "");

// The recording id of one (already tidied) text in one voice.
function recordingId(settings, voice, text) {
  return crypto.createHash("sha256").update(["elevenlabs", voice, settings.model, settings.format, String(settings.speed), text].join("\n")).digest("hex");
}

// What is sent to ElevenLabs for one (already tidied) text, by tools/record.js and by the server's live path
// (src/eleven.js) alike: the address under the API's base and the JSON body. A word or two on its own can be taken for
// English ("male", "base"): the model is told what came before (not spoken, not charged) and the text is sent with a
// full stop, which keeps it Italian and ends it cleanly. Telling it what comes after as well left a stray sound at the
// end of about one short recording in eight. The recording's id is always computed from the text as given, not as sent.
const SHORT_HINT = "In italiano si dice così:";
const isShort = (text) => text.split(" ").length <= 2;
function elevenRequest(settings, voice, text) {
  const sent = isShort(text) && !/[.!?…]$/.test(text) ? text + "." : text;
  const body = Object.assign({ text: sent, model_id: settings.model, voice_settings: { speed: settings.speed } }, isShort(text) ? { previous_text: SHORT_HINT } : {});
  return { path: `/v1/text-to-speech/${voice}?output_format=${settings.format}`, body };
}

module.exports = { tidy, slotOf, elevenSettings, recordingId, elevenRequest, isShort, SHORT_HINT, ELEVEN_DEFAULTS, ELEVEN_FORMAT };
