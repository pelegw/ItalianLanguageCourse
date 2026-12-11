#!/usr/bin/env node
/* Records course audio with ElevenLabs into a local folder (never in git: `recordings/` is ignored).
   Reads the list written by tools/voice-list.js on standard input:

     node tools/voice-list.js --level a1 | node tools/record.js --dry      counts characters and credits, makes nothing
     node tools/voice-list.js --level a1 | node tools/record.js            records what is not there yet

   Safe to stop and run again: a sentence already recorded in the same voice, model and speed is skipped, so nothing
   is paid for twice. Options: --out DIR (default recordings), --max-chars N (stop before spending more than N
   characters in this run), --parallel N (default 2), --env FILE (default .env).
   The key is read from ELEVENLABS_API_KEY (environment or the env file) and is never printed. Voices and speed come
   from ELEVENLABS_VOICE_M / _M2 / _F / _F2 and ELEVENLABS_SPEED, with the course's chosen defaults.

   A file's name is the SHA-256 of provider, voice id, model, speed and the text, so a change of voice or speed makes
   new files and leaves the old ones. `manifest.jsonl` in the folder has one line per file (id, voice slot, voice id,
   characters, credits as the service reported them, the text): it is what an upload or a server needs to find a
   sentence's recording. */
"use strict";
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const arg = (name, d) => { const i = process.argv.indexOf("--" + name); return i < 0 ? d : process.argv[i + 1]; };
const has = (name) => process.argv.includes("--" + name);
const ROOT = path.join(__dirname, "..");
const OUT = path.resolve(ROOT, arg("out", "recordings"));
const envFile = path.resolve(ROOT, arg("env", ".env"));
const fileEnv = {};
if (fs.existsSync(envFile)) for (const line of fs.readFileSync(envFile, "utf8").split("\n")) { const m = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim()); if (m) fileEnv[m[1]] = m[2].replace(/\s+#.*$/, "").replace(/^["']|["']$/g, ""); }
const env = (k, d) => process.env[k] || fileEnv[k] || d;
const KEY = env("ELEVENLABS_API_KEY", "");
const MODEL = env("ELEVENLABS_MODEL", "eleven_multilingual_v2"), SPEED = Number(env("ELEVENLABS_SPEED", "0.9")) || 0.9;
const FORMAT = "mp3_44100_128";
const VOICES = {
  m: env("ELEVENLABS_VOICE_M", "HuK8QKF35exsCh2e7fLT"), m2: env("ELEVENLABS_VOICE_M2", "YWXroL1TL4NDznxN5Cy4"),
  f: env("ELEVENLABS_VOICE_F", "RXoaSpLaWTEckJgPUBG3"), f2: env("ELEVENLABS_VOICE_F2", "gfKKsLN1k0oYYN9n2dXX"),
};
for (const k in VOICES) if (!/^[A-Za-z0-9]{10,40}$/.test(VOICES[k])) { console.error("Voice id for " + k + " is not valid."); process.exit(1); }
const RATE = 0.4; // credits per character, as measured on the account's plan (the service reports the real cost per call)
const tidy = (t) => String(t || "").normalize("NFC").replace(/\s+/g, " ").trim();
const place = (l) => {
  const text = tidy(l.t), slot = (l.g === "m" ? "m" : "f") + (l.alt ? "2" : ""), voice = VOICES[slot];
  const id = crypto.createHash("sha256").update(["elevenlabs", voice, MODEL, FORMAT, String(SPEED), text].join("\n")).digest("hex");
  return { id, text, slot, voice, file: path.join(OUT, id.slice(0, 2), id + ".mp3") };
};
// A word or two on its own can be taken for English ("male", "base"): the model is told what came before (not
// spoken, not charged) and the text is sent with a full stop, which keeps it Italian and ends it cleanly. Telling it
// what comes after as well left a stray sound at the end of about one short recording in eight.
const short = (text) => text.split(" ").length <= 2;
const around = (text) => (short(text) ? { previous_text: "In italiano si dice così:" } : {});
const sent = (text) => (short(text) && !/[.!?…]$/.test(text) ? text + "." : text);
const sleep = (ms) => new Promise((go) => setTimeout(go, ms));

async function one(at) {
  for (let attempt = 1; ; attempt++) {
    let r;
    try {
      r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${at.voice}?output_format=${FORMAT}`, {
        method: "POST", signal: AbortSignal.timeout(120000),
        headers: { "xi-api-key": KEY, "Content-Type": "application/json", "Accept": "audio/mpeg" },
        body: JSON.stringify(Object.assign({ text: sent(at.text), model_id: MODEL, voice_settings: { speed: SPEED } }, around(at.text))),
      });
    } catch (e) { if (attempt <= 4) { await sleep(5000 * attempt); continue; } throw new Error("network: " + e.message); }
    if (r.status === 429 || r.status >= 500) { if (attempt <= 5) { await sleep(8000 * attempt); continue; } }
    if (!r.ok) { let why = ""; try { const j = await r.json(); why = (j.detail && (j.detail.status || j.detail.message)) || ""; } catch (e) { /* no body */ } const err = new Error(`HTTP ${r.status} ${String(why).slice(0, 120)}`); err.status = r.status; throw err; }
    const audio = Buffer.from(await r.arrayBuffer());
    if (audio.length < 500) throw new Error("empty audio");
    await fs.promises.mkdir(path.dirname(at.file), { recursive: true });
    const tmp = at.file + "." + crypto.randomBytes(4).toString("hex") + ".tmp";
    await fs.promises.writeFile(tmp, audio); await fs.promises.rename(tmp, at.file);
    const cost = Number(r.headers.get("character-cost")) || 0;
    await fs.promises.appendFile(path.join(OUT, "manifest.jsonl"), JSON.stringify({ id: at.id, slot: at.slot, voice: at.voice, model: MODEL, speed: SPEED, chars: at.text.length, credits: cost, text: at.text }) + "\n");
    return cost;
  }
}

(async () => {
  let input = ""; for await (const chunk of process.stdin) input += chunk;
  const lines = JSON.parse(input), seen = new Set(), all = [];
  for (const l of lines) { const at = place(l); if (!at.text || seen.has(at.id)) continue; seen.add(at.id); all.push(at); }
  const todo = all.filter((at) => !fs.existsSync(at.file));
  const chars = todo.reduce((n, at) => n + at.text.length, 0);
  console.log(`${all.length} sentences in the list, ${all.length - todo.length} already recorded, ${todo.length} to record: ${chars} characters, about ${Math.round(chars * RATE)} credits (model ${MODEL}, speed ${SPEED}). Folder: ${OUT}`);
  if (has("dry") || !todo.length) return;
  if (!KEY) { console.error("No ELEVENLABS_API_KEY in the environment or " + envFile + ": nothing can be recorded."); process.exit(1); }
  const maxChars = Number(arg("max-chars", "0")) || Infinity, parallel = Math.max(1, Math.min(5, Number(arg("parallel", "2")) || 2));
  let next = 0, done = 0, failed = 0, spentChars = 0, credits = 0, stop = "";
  const worker = async () => {
    while (!stop) {
      const at = todo[next]; if (!at) return;
      if (spentChars + at.text.length > maxChars) { stop = "the --max-chars limit"; return; }
      next++; spentChars += at.text.length;
      try { const cost = await one(at); credits += cost; done++; }
      catch (e) {
        failed++; console.error(`could not record: ${at.text.slice(0, 60)} (${e.message})`);
        if (e.status === 401 || e.status === 402 || e.status === 403) { stop = "the service refused the key or the balance (" + e.message + ")"; return; }
        if (failed >= 10 && failed > done) { stop = "too many failures"; return; }
      }
      if ((done + failed) % 100 === 0) console.log(`${done + failed} of ${todo.length}: ${Math.round(credits)} credits so far`);
    }
  };
  await Promise.all(Array.from({ length: parallel }, worker));
  console.log(`Recorded ${done}, failed ${failed}, ${Math.round(credits)} credits used in this run` + (stop ? `; stopped: ${stop}` : "") + ".");
  process.exit(failed || stop ? 1 : 0);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
