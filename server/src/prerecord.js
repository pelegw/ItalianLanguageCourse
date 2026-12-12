/* Make the course audio ahead of time, so no learner waits for a sentence to be synthesised.
   Reads the list written by tools/voice-list.js on standard input and stores each sentence that is not there yet:

     node tools/voice-list.js | docker compose exec -T app node src/prerecord.js

   Safe to stop and run again: what already exists is skipped, and so is what has an ElevenLabs recording. --per-minute N sets the pace (default 18, which
   stays under the free tier's 20 requests a minute; the paid tier can take 600 or more). --dry only counts. */
"use strict";
class Fail extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
const speech = require("./speech")({ env: process.env, LOCAL: true, Fail, q: null, need: null, send: null });
const arg = (name, d) => { const i = process.argv.indexOf("--" + name); return i < 0 ? d : process.argv[i + 1]; };
const perMinute = Math.max(1, Number(arg("per-minute", 18)) || 18), dry = process.argv.includes("--dry");
const sleep = (ms) => new Promise((go) => setTimeout(go, ms));

(async () => {
  let input = ""; for await (const chunk of process.stdin) input += chunk;
  const lines = JSON.parse(input);
  if (!speech.on) { console.error("No Azure Speech key and region in the environment: nothing can be made."); process.exit(1); }
  // Sentences with an ElevenLabs recording in the bucket (AUDIO_BUCKET) are served from it: Azure need not make them.
  await speech.recorded.ready;
  const kept = lines.filter((l) => speech.recorded.find(l.t, l.g, !!l.alt)).length;
  const todo = lines.filter((l) => !speech.recorded.find(l.t, l.g, !!l.alt)).map((l) => speech.place(l.t, l.g, !!l.alt)).filter((at) => at.text && at.text.length <= speech.maxText && !at.exists);
  const chars = todo.reduce((n, at) => n + at.text.length, 0);
  console.log(`${lines.length} sentences in the list, ${lines.length - todo.length - kept} already stored, ${kept ? kept + " recorded (ElevenLabs), " : ""}${todo.length} to make (${chars} characters), about ${Math.ceil(todo.length / perMinute)} minutes at ${perMinute} a minute.`);
  if (dry || !todo.length) return;
  let done = 0, failed = 0; const gap = 60000 / perMinute;
  for (const at of todo) {
    const started = Date.now();
    for (let attempt = 1; ; attempt++) {
      try { await speech.make(at); done++; break; }
      catch (e) {
        if (e.code === "busy" && attempt <= 5) { await sleep(20000 * attempt); continue; } // Azure said "too fast": wait and try again
        failed++; console.error(`could not make: ${at.text.slice(0, 60)} (${e.code || e.message})`);
        if (e.code === "upstream" && failed >= 5 && !done) { console.error("Azure keeps refusing; stopping. Check the key and region."); process.exit(1); }
        break;
      }
    }
    if ((done + failed) % 25 === 0) console.log(`${done + failed} of ${todo.length}...`);
    await sleep(Math.max(0, gap - (Date.now() - started)));
  }
  console.log(`Made ${done}, failed ${failed}.`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e.message || e); process.exit(1); });
