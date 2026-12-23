#!/usr/bin/env node
/* Lists every sentence the course can read aloud, with the voice the app would pick for it, as JSON on standard
   output: [{ "t": "Buongiorno!", "g": "f", "alt": false }, ...]. It runs the real app in a headless browser
   (needs Playwright, as the tests do) and records what it asks to have spoken, so the list cannot drift from
   the app: every Listen button on every lesson page is pressed, and every exercise the builders can produce is
   built. Text made on the spot (tutor replies, corrections) cannot be listed and is synthesised when first used.

     node tools/voice-list.js > voices.json
     node tools/voice-list.js --level a1 > a1.json     only that level's units and its exam (no Le basi, no other pages)
     node tools/voice-list.js --level a2 --next a2     the staged content/next/a2.js in place of the published A2
     node tools/voice-list.js | docker compose exec -T app node src/prerecord.js */
"use strict";
const http = require("node:http"), fs = require("node:fs"), path = require("node:path");
const { chromium } = require("playwright");
const ROOT = path.join(__dirname, "..");
const LEVEL = (() => { const i = process.argv.indexOf("--level"); return i < 0 ? "" : String(process.argv[i + 1] || "").toLowerCase(); })();
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
// --next a2: list the staged level (content/next/a2.js) in place of the published one, to record it before its switch.
// The browser is given the staged file where it asks for the level's own, with its staging mark off; nothing is written.
const NEXT = (() => { const i = process.argv.indexOf("--next"); return i < 0 ? "" : String(process.argv[i + 1] || "").toLowerCase(); })();
if (NEXT && (!/^[ab][12]$/.test(NEXT) || !fs.existsSync(path.join(ROOT, "content", "next", NEXT + ".js")))) { console.error("voice-list: no staged file content/next/" + NEXT + ".js"); process.exit(1); }

(async () => {
  // the course's own files, served to the browser from this folder
  const server = http.createServer((req, res) => {
    const file = path.join(ROOT, path.normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^([/\\]|\.\.)+/, "") || "index.html");
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    if (NEXT && path.relative(ROOT, file) === path.join("content", NEXT + ".js")) {
      const staged = fs.readFileSync(path.join(ROOT, "content", "next", NEXT + ".js"), "utf8");
      if (!/\bnext: true\b/.test(staged)) throw new Error("content/next/" + NEXT + ".js carries no `next: true` mark");
      res.writeHead(200, { "Content-Type": "text/javascript" }); return res.end(staged.replace(/\bnext: true\b/, "next: false"));
    }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }); fs.createReadStream(file).pipe(res);
  });
  await new Promise((go) => server.listen(0, "127.0.0.1", go));
  const base = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    page.on("pageerror", (e) => { throw e; });
    await page.goto(base); await page.waitForFunction(() => window.ITALIANO && ITALIANO.allUnits && ITALIANO.allUnits().length);
    const list = await page.evaluate(async (LEVEL) => {
      const I = ITALIANO, S = I.Speech, seen = new Map();
      // Pretend the course server's voice is there, and note what would be fetched instead of fetching it.
      S.remote = { voice: true, listen: false };
      S.sayRemote = (lines) => { for (const l of lines) { const t = String(l.text || "").normalize("NFC").replace(/\s+/g, " ").trim(); if (t) seen.set(l.g + (l.alt ? "2" : "") + "\n" + t, { t, g: l.g, alt: !!l.alt }); } return Promise.resolve(true); };
      if (!S.useRemote()) throw new Error("the app would not use the course voice; is the voice set to this device only?");
      const say = (x) => { if (x && (typeof x === "string" || x.length)) S.say(x); };
      const pause = (ms) => new Promise((go) => setTimeout(go, ms));
      const blocks = ["", "w", "g", "p1", "d", "dt", "sh", "p2", "tx", "pt", "p3", "r", "wr", "or", "c", "q"];
      const press = async (hash) => {
        location.hash = hash; await pause(40);
        document.querySelectorAll("#main button.say:not(.slow), #main .vcard, #main .hello").forEach((b) => b.click());
      };
      for (const u of I.allUnits()) {
        if (LEVEL && !u.id.startsWith(LEVEL + "-")) continue;
        // every exercise the builders can make from this unit
        for (const v of u.vocab) { for (const dir of ["it-en", "listen", "en-it"]) { const q = I.Q.vocab(u, v, dir); say(q.audio); say(q.sayAfter); } say(I.Q.translate(u, v).answer); say(v[0]); say(v[2]); }
        for (const d of u.drills) say(I.Q.drill(u, d).sayAfter);
        for (const ph of u.phrases) { say(I.Q.dictation(u, ph).audio); say(I.Q.speak(u, ph).it); say(I.Q.build(u, ph).it); }
        say(I.audioContext(u).lines);
        // sentences used one at a time (dictation, word order, shadowing, listen-and-choose, cloze) and verb forms
        for (const sn of I.Pool.sentences(u)) if (sn.dict || sn.build || sn.mean || sn.cloze) say(sn.it);
        for (const f of I.Pool.forms(u).concat(I.Pool.pairs(u))) say(I.Q.form(u, f).sayAfter);
        // the written formats: only a transformation says something (its answer, after it)
        (u.tasks || []).forEach((k, i) => { const q = I.Q.task(u, i); if (q && q.sayAfter) say(q.sayAfter); });
        // In pratica: the transaction's lines in their cast's voices, its useful phrases, each monologue and a form's
        // recorded source in its named voice, the gap-dictation sentences
        if (u.pratica) { say(I.cast(u.pratica.lines, u.pratica.cast)); for (const l of I.cast(u.pratica.lines, u.pratica.cast)) say([l]); (u.pratica.phrases || []).forEach((x) => say(x[1])); }
        for (const x of u.listen || []) say([{ text: x.text, g: x.voice }]);
        for (const x of u.realia || []) if (x.type === "form" && x.voice && x.source) say([{ text: x.source, g: x.voice }]);
        for (const i of Object.keys(I.Pool.gaps(u))) say(I.Pool.sentences(u)[i].it);
        // every Listen button on the unit's pages
        for (const b of blocks) await press(u.id + (b ? "-" + b : ""));
      }
      // Basics (js/basics.js): everything it can hand to a voice is a closed list, and its pages' Listen buttons
      // (each text in its topic's one voice: sayable() gives { text, g })
      if (!LEVEL) for (const x of I.Basics.sayable()) say([x]);
      if (!LEVEL) for (const tp of I.Basics.topics()) { await press("basics-" + tp.id); for (let k = 1; k <= tp.steps.length; k++) await press("basics-" + tp.id + "-" + k); }
      for (const r of LEVEL ? ["esame-" + LEVEL] : ["", "basics", "listen", "speak", "review", "options", "esame-a1", "esame-a2", "esame-b1", "esame-b2"]) await press(r);
      // a level's own exam tasks: the examiner's questions and model answers, the model answers of writing and speaking
      for (const L of I.order) { const ex = I.levels[L] && I.levels[L].exam; if (!ex || (LEVEL && L.toLowerCase() !== LEVEL)) continue;
        (ex.questions || []).forEach((q) => { say(q[0]); say(q[2]); }); (ex.writing || []).concat(ex.speaking || []).forEach((w) => say(w.model)); (ex.forms || []).forEach((f) => { if (f.voice) say([{ text: f.source, g: f.voice }]); }); }
      await pause(100);
      return [...seen.values()];
    }, LEVEL);
    const chars = list.reduce((n, l) => n + l.t.length, 0), by = {};
    for (const l of list) by[l.g + (l.alt ? "2" : "")] = (by[l.g + (l.alt ? "2" : "")] || 0) + 1;
    console.error(`${list.length} sentences, ${chars} characters; by voice: ${JSON.stringify(by)}`);
    process.stdout.write(JSON.stringify(list));
  } finally { await browser.close(); server.close(); }
})().catch((e) => { console.error(e.stack || e); process.exit(1); });
