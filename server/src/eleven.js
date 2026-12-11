/* Course sentences with no recording yet, made with ElevenLabs on the first request and kept (src/speech.js, the tts
   route only: text the tutor wrote never comes here). Same voices, model, format, speed and request as tools/record.js
   (src/voice-id.js), so a file made here has the id a bulk recording of the same sentence would have.
   - Kept under MEDIA_DIR/live/<2 hex>/<id>.mp3 (beside recorded/), with one line per file in live/manifest.jsonl
     (as record.js writes its own), so a tool can later upload them to the bucket. They are on this disk only.
   - Limits, so it can never run away: a monthly ceiling of credits (ELEVENLABS_MONTHLY_CREDITS, counted from the
     service's character-cost header, or 0.4 a character without it) kept per day in eleven_usage (totals only: no
     learner, no text); at most ELEVENLABS_CONCURRENCY calls at once with a short queue; a learner waits at most
     8 seconds for a sentence (the call itself goes on, up to 30 seconds, and its file is kept for the next request).
   - Anything that goes wrong answers { file: null, why }: the caller uses Azure. One log line per kind of trouble at most
     every ten minutes; after quota_exceeded or a refused key (401, 402, 403) no call is made for an hour, after a 429,
     a 5xx or no answer for 15 seconds. The key is only ever put in the request header. */
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const ID = require("./voice-id");

const TEN_MINUTES = 10 * 60 * 1000, HOUR = 60 * 60 * 1000, SHORT_PAUSE = 15000;
const RATE = 0.4; // credits per character when the service does not say (as measured on the account's plan; tools/record.js)

module.exports = function eleven({ env, LOCAL, q, media }) {
  const num = (v, d) => (v !== undefined && v !== null && String(v).trim() !== "" && Number.isFinite(Number(v)) ? Number(v) : d);
  const KEY = (env.ELEVENLABS_API_KEY || "").trim();
  const CEILING = Math.max(0, Math.floor(num(env.ELEVENLABS_MONTHLY_CREDITS, 20000)));
  const LIMIT = Math.max(1, Math.min(10, Math.floor(num(env.ELEVENLABS_CONCURRENCY, 2))));
  // ELEVENLABS_WAIT_MS is for the unit tests only (honoured on localhost); the learner's wait is 8 seconds.
  const WAITING = 4 * LIMIT, WAIT_MS = LOCAL && env.ELEVENLABS_WAIT_MS ? Math.max(50, num(env.ELEVENLABS_WAIT_MS, 8000)) : 8000, CALL_MS = 30000;
  const ON = !!KEY && env.ELEVENLABS_LIVE !== "0" && CEILING > 0 && !!q;
  const why = !KEY ? "no ELEVENLABS_API_KEY" : env.ELEVENLABS_LIVE === "0" ? "ELEVENLABS_LIVE=0" : CEILING <= 0 ? "ELEVENLABS_MONTHLY_CREDITS is 0" : "";
  const off = { on: false, why, ceiling: CEILING, find: () => null, make: async () => ({ file: null, why: "off" }), usage: async () => null, summary: async () => "elevenlabs: live making off (" + (why || "no database") + ")" };
  if (!ON) return off;
  const SETTINGS = ID.elevenSettings((k) => env[k]);
  if (SETTINGS.bad.length) { console.error("Not valid: " + SETTINGS.bad.join(", ") + ". Refusing to start."); process.exit(1); }
  // The tests point this at a stand-in; that is only honoured on localhost.
  let BASE = "https://api.elevenlabs.io";
  if (env.ELEVENLABS_BASE_URL) { if (LOCAL) BASE = String(env.ELEVENLABS_BASE_URL).replace(/\/+$/, ""); else console.warn("ELEVENLABS_BASE_URL is ignored unless PUBLIC_URL is localhost."); }
  const DIR = path.join(media, "live");

  // One line per kind of trouble at most every ten minutes, saying how many more there were.
  const said = new Map();
  function warn(kind, msg) {
    const s = said.get(kind) || { at: 0, more: 0 };
    if (Date.now() - s.at < TEN_MINUTES) { s.more++; said.set(kind, s); return; }
    console.warn("elevenlabs: " + msg + (s.more ? ` (${s.more} more like this since the last such line)` : "") + "; using Azure meanwhile.");
    said.set(kind, { at: Date.now(), more: 0 });
  }

  /* ---------- the month's credits ---------- */
  const usage = async () => {
    const r = (await q(`SELECT COALESCE(SUM(credits), 0) AS credits, COALESCE(SUM(calls), 0) AS calls, COALESCE(SUM(chars), 0) AS chars
                        FROM eleven_usage WHERE day >= date_trunc('month', CURRENT_DATE)::date`)).rows[0] || {};
    return { credits: Number(r.credits || 0), calls: Number(r.calls || 0), chars: Number(r.chars || 0), ceiling: CEILING };
  };
  const record = (chars, credits) => q(`INSERT INTO eleven_usage (day, calls, chars, credits) VALUES (CURRENT_DATE, 1, $1, $2)
    ON CONFLICT (day) DO UPDATE SET calls = eleven_usage.calls + 1, chars = eleven_usage.chars + EXCLUDED.chars, credits = eleven_usage.credits + EXCLUDED.credits`, [chars, credits])
    .catch((e) => console.error("elevenlabs usage not recorded:", String((e && e.message) || e)));
  let pending = 0; // credits of calls under way, not yet in the table (so calls made together cannot all pass the ceiling)
  const estimate = (text) => Math.ceil(text.length * RATE);

  /* ---------- where a sentence is kept ---------- */
  function find(raw, g, alt) {
    const text = ID.tidy(raw);
    if (!text) return null;
    const slot = ID.slotOf(g, alt), voice = SETTINGS.voices[slot], id = ID.recordingId(SETTINGS, voice, text);
    const file = path.join(DIR, id.slice(0, 2), id + ".mp3");
    return { id, text, slot, voice, file, exists: fs.existsSync(file) };
  }

  /* ---------- calls ---------- */
  let busy = 0, pausedUntil = 0; const queue = [], making = new Map();
  async function call(at) {
    const ask = ID.elevenRequest(SETTINGS, at.voice, at.text);
    let r, credits = 0;
    try {
      r = await fetch(BASE + ask.path, {
        method: "POST", signal: AbortSignal.timeout(CALL_MS),
        headers: { "xi-api-key": KEY, "Content-Type": "application/json", "Accept": "audio/mpeg", "User-Agent": "italiano-course" },
        body: JSON.stringify(ask.body),
      });
      if (!r.ok) {
        let detail = ""; try { const j = await r.json(); detail = String((j.detail && (j.detail.status || j.detail.code)) || ""); } catch (e) { /* no body */ }
        if (detail === "quota_exceeded") { pausedUntil = Date.now() + HOUR; warn("quota", `HTTP ${r.status} quota_exceeded: no credits left on the ElevenLabs account; no call for an hour`); return { why: "quota" }; }
        if (r.status === 401 || r.status === 402 || r.status === 403) { pausedUntil = Date.now() + HOUR; warn("key", `HTTP ${r.status}${detail ? " " + detail.slice(0, 60) : ""}: the key or the account was refused (check ELEVENLABS_API_KEY and the plan); no call for an hour`); return { why: "refused" }; }
        if (r.status === 429 || r.status >= 500) { pausedUntil = Math.max(pausedUntil, Date.now() + SHORT_PAUSE); warn("busy", `HTTP ${r.status}${detail ? " " + detail.slice(0, 60) : ""}`); return { why: "busy" }; }
        warn("refused" + r.status, `HTTP ${r.status}${detail ? " " + detail.slice(0, 60) : ""} for a sentence`); return { why: "http" };
      }
      // An answer has started: it is charged, so it is counted now (the service's figure, or the estimate).
      const head = r.headers.get("character-cost");
      credits = head !== null && head.trim() !== "" && Number.isFinite(Number(head)) && Number(head) >= 0 ? Math.ceil(Number(head)) : estimate(at.text);
      await record(at.text.length, credits);
    } catch (e) {
      pausedUntil = Math.max(pausedUntil, Date.now() + SHORT_PAUSE);
      warn("net", e && e.name === "TimeoutError" ? `no answer within ${CALL_MS / 1000} s` : "could not be reached: " + ((e && e.message) || e));
      return { why: "net" };
    }
    let audio;
    try { audio = Buffer.from(await r.arrayBuffer()); } catch (e) { warn("net", "an answer broke off: " + ((e && e.message) || e)); return { why: "net" }; }
    if (audio.length < 100 || audio.length > 20 * 1024 * 1024) { warn("audio", "an answer of " + audio.length + " bytes was not accepted"); return { why: "audio" }; }
    try {
      await fs.promises.mkdir(path.dirname(at.file), { recursive: true });
      const tmp = at.file + "." + crypto.randomBytes(4).toString("hex") + ".tmp";
      await fs.promises.writeFile(tmp, audio);
      await fs.promises.rename(tmp, at.file);
    } catch (e) { warn("disk", "a sentence could not be stored (" + e.code + ")"); return { why: "disk" }; }
    await fs.promises.appendFile(path.join(DIR, "manifest.jsonl"), JSON.stringify({ id: at.id, slot: at.slot, voice: at.voice, model: SETTINGS.model, speed: SETTINGS.speed,
      chars: at.text.length, credits, text: at.text, at: new Date().toISOString() }) + "\n").catch((e) => warn("disk", "the live manifest could not be written (" + e.code + ")"));
    return { file: at.file };
  }
  // One call through the gate: at most LIMIT at once, WAITING more in line; anything past that is turned away.
  function gated(at) {
    return new Promise((resolve) => {
      const go = async () => {
        busy++;
        try { resolve(await call(at)); } catch (e) { resolve({ why: "net" }); } finally {
          busy--; const next = queue.shift(); if (next) next();
        }
      };
      if (busy < LIMIT) return go();
      if (queue.length >= WAITING) return resolve({ why: "queue" });
      queue.push(go);
    });
  }

  // The sentence's file, made now if it can be: { file } or { file: null, why } (why: off, paused, ceiling, queue,
  // late, quota, refused, busy, http, net, audio, disk). Two learners asking together share one call.
  async function make(at) {
    if (Date.now() < pausedUntil) return { file: null, why: "paused" };
    if (!making.has(at.id)) {
      const cost = estimate(at.text);
      let used;
      try { used = await usage(); } catch (e) { warn("db", "the month's credits could not be read"); return { file: null, why: "db" }; }
      if (making.has(at.id)) return wait(at); // another request started it meanwhile
      if (used.credits + pending + cost > CEILING) { warn("ceiling", `${used.credits} of ${CEILING} credits used this month (ELEVENLABS_MONTHLY_CREDITS): no more made until the month ends`); return { file: null, why: "ceiling" }; }
      pending += cost;
      making.set(at.id, gated(at).finally(() => { pending -= cost; making.delete(at.id); }));
    }
    return wait(at);
  }
  // The learner waits WAIT_MS at most; the call goes on and its file is kept for the next request.
  function wait(at) {
    let timer;
    const late = new Promise((go) => { timer = setTimeout(() => { warn("late", `no sentence within ${WAIT_MS / 1000} s`); go({ why: "late" }); }, WAIT_MS); });
    return Promise.race([making.get(at.id), late]).then((v) => { clearTimeout(timer); return v.file ? { file: v.file } : { file: null, why: v.why }; });
  }

  async function summary() {
    try { const u = await usage(); return `elevenlabs: live making on, ${u.credits} of ${CEILING} credits used this month (${u.calls} sentences), at most ${LIMIT} calls at once`; }
    catch (e) { return "elevenlabs: live making on, the month's credits could not be read"; }
  }
  return { on: true, ceiling: CEILING, find, make, usage, summary, paused: () => Math.max(0, Math.ceil((pausedUntil - Date.now()) / 1000)) };
};
