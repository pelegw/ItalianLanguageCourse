#!/usr/bin/env node
/* How often a learner meets the same item twice in one week: the measure behind the no-repeat dealing in
   js/exercises.js. It runs the real app in a headless browser (needs Playwright, as the tests do) and, for every unit,
   builds the week's rounds in order (p1, dictation, shadowing, p2, weekly check) and then one retake of the check,
   with a fresh learner each run who gets a fifth of the questions wrong on the first try. An item counts as a repeat
   when the same drill, word, sentence or verb form was already shown that week. Items from other weeks (in p2) are
   left out. Works on any copy of the course, so it can be run on main and on a branch:

     node tools/repeat-report.js [course folder] [runs per unit, default 60] */
"use strict";
const http = require("node:http"), fs = require("node:fs"), path = require("node:path");
const { chromium } = require("playwright");
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, "..")), RUNS = Number(process.argv[3]) || 60;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

(async () => {
  const server = http.createServer((req, res) => {
    const file = path.join(ROOT, path.normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^([/\\]|\.\.)+/, "") || "index.html");
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }); fs.createReadStream(file).pipe(res);
  });
  await new Promise((go) => server.listen(0, "127.0.0.1", go));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    page.on("pageerror", (e) => { throw e; });
    await page.goto(`http://127.0.0.1:${server.address().port}/index.html`);
    await page.waitForFunction(() => window.ITALIANO && ITALIANO.allUnits && ITALIANO.allUnits().length && ITALIANO.Rounds);
    const res = await page.evaluate((RUNS) => {
      const I = ITALIANO, S = I.Store, R = I.Rounds, POOLS = ["d", "s", "v", "f", "fp", "tk", "x"];
      // what an item shows: [pool, signature] pairs, by content, so copies of the app without keys compare the same way
      const sigs = (it, raw) => {
        if (it.key && it.key.u === raw.id) {
          const i = it.key.i, p = it.key.p;
          return [[p, p === "d" ? raw.drills[i].q : p === "v" ? raw.vocab[i][0] : p === "s" ? I.norm(I.Pool.sentences(raw)[i].it) : p + i]];
        }
        if (it.type === "match") return it.pairs.map((pr) => ["v", pr[0]]);
        if (it.type === "build" || it.type === "speak") return [["s", I.norm(it.it)]];
        if (it.type === "type") return it.audio ? [["s", I.norm(it.answer)]] : [["v", it.answer]];
        if (it.grammar && /___/.test(it.prompt || "")) return [["d", it.prompt]];
        if (!it.options) return [[it.key ? it.key.p : it.type, JSON.stringify(it.key || it.ask)]]; // a sort, ordering or text with gaps
        const right = it.options[it.answer];
        return [["v", right.it ? right.label : it.audio || it.prompt]];
      };
      const zero = () => ({ shown: 0, rep: 0, miss: 0 }), tot = {}, ROUNDS = ["p1", "dictation", "shadow", "p2", "quiz", "retake"];
      const add = (k, p, f) => { tot[k] = tot[k] || {}; tot[k][p] = tot[k][p] || zero(); f(tot[k][p]); };
      let runs = 0, again = 0;
      for (const raw of I.allUnits()) {
        const u = I.loc(raw);
        for (let r = 0; r < RUNS; r++) {
          runs++;
          delete S.s.deal; delete S.s.units[raw.id];
          if (I.Deal) I.Deal.seed = () => Math.floor(Math.random() * 2147483647);
          const seen = new Set();
          for (const name of ROUNDS) {
            if (name === "retake") S.s.units[raw.id] = { q: 50 };
            const items = R[name === "retake" ? "quiz" : name](u);
            for (const it of items) {
              if (it.unit !== raw.id) continue; // another week's item
              if (it.again) again++;
              for (const [p, sig] of sigs(it, raw)) {
                const rep = seen.has(p + sig);
                seen.add(p + sig);
                for (const k of [name, name === "retake" ? "week + retake" : "first pass", ...(name === "retake" ? [] : ["week + retake"])]) add(k, p, (x) => { x.shown++; if (rep) x.rep++; if (rep && it.again) x.miss++; });
              }
              if (I.Deal && it.key && it.type !== "speak") I.Deal.note(it.key, Math.random() >= 0.2);
            }
          }
        }
      }
      delete S.s.deal; S.s.units = {}; S.save();
      return { tot, runs, again, POOLS, ROUNDS };
    }, RUNS);
    const { tot, runs, again, POOLS } = res, f = (n) => (n / runs).toFixed(1).padStart(6);
    const NAMES = { d: "Drills", s: "Sentences", v: "Vocab", f: "Forms", fp: "Pairs", tk: "Tasks", x: "Tf, order, sort" };
    console.log(`${ROOT}: ${runs / 42} runs per unit, 42 units; average per unit and week\n`);
    const sum = (k) => POOLS.reduce((a, p) => { const x = (tot[k] || {})[p] || { shown: 0, rep: 0, miss: 0 }; return [a[0] + x.shown, a[1] + x.rep, a[2] + x.miss]; }, [0, 0, 0]);
    for (const k of ["first pass", "week + retake"]) {
      console.log(`${k === "first pass" ? "First pass (p1, dictation, shadowing, p2, check)" : "Week + one retake of the check"}\nPool          Shown  Repeats  of which the learner's own misses, labelled`);
      for (const p of POOLS) { const x = (tot[k] || {})[p] || { shown: 0, rep: 0, miss: 0 }; console.log(NAMES[p].padEnd(12) + f(x.shown) + "  " + f(x.rep) + "  " + f(x.miss)); }
      const [S, Rp, M] = sum(k);
      console.log("Total".padEnd(12) + f(S) + "  " + f(Rp) + "  " + f(M) + `   (${Math.round((Rp / S) * 100)}% repeats; ${Math.round(((Rp - M) / S) * 100)}% not counting labelled misses)\n`);
    }
    for (const k of ["quiz", "retake"]) { const x = POOLS.reduce((a, p) => { const y = (tot[k] || {})[p] || { shown: 0, rep: 0 }; return [a[0] + y.shown, a[1] + y.rep]; }, [0, 0]); console.log(`${k === "quiz" ? "Weekly check, first attempt" : "Weekly check, retake      "}: ${f(x[1]).trim()} of ${f(x[0]).trim()} already seen that week`); }
    console.log(`Items marked "You missed this one earlier": ${f(again).trim()} per week`);
  } finally { await browser.close(); server.close(); }
})().catch((e) => { console.error(e.stack || e); process.exit(1); });
