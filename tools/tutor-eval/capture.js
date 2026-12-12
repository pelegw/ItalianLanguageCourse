#!/usr/bin/env node
/* Captures the tutor's real prompts for every case in cases.json by driving the real app in headless Chromium.
   The app is taken from a clean snapshot of a git ref (default HEAD), never from the working tree, so edits in
   progress cannot leak in. The course server's tutor is answered in the page (tests/fake-backend.js, from the working
   tree): window.__tutor records what the app sends and answers with canned replies so each flow carries on (earlier
   chat turns get the case's own scripted tutor replies).

     node tools/tutor-eval/capture.js [--ref HEAD] [--only id,id] [--out tools/tutor-eval/captured.json]

   Re-run it after the prompts change (e.g. the hint prompt moving to {"replies": [...]}); cases.json is unchanged. */
"use strict";
const http = require("node:http"), fs = require("node:fs"), path = require("node:path"), os = require("node:os");
const { execSync } = require("node:child_process");
const { chromium } = require("playwright");
const fakeBackend = require("../../tests/fake-backend");
const REPO = path.join(__dirname, "..", "..");
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const REF = arg("--ref", "HEAD"), OUT = path.resolve(arg("--out", path.join(__dirname, "captured.json")));
const ONLY = arg("--only", "") ? new Set(arg("--only").split(",")) : null;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

function snapshot() {
  const sha = execSync(`git -C "${REPO}" rev-parse ${REF}`).toString().trim();
  const dir = path.join(os.tmpdir(), "tutor-eval-snap-" + sha.slice(0, 12));
  if (!fs.existsSync(path.join(dir, "index.html"))) {
    fs.mkdirSync(dir, { recursive: true });
    execSync(`git -C "${REPO}" archive ${sha} | tar -x -C "${dir}"`);
  }
  return { sha, dir };
}

// Runs in the page before the app: a seeded Math.random (reset per case) and a fake tutor that records every call.
function initScript() {
  let s = 1;
  window.__seed = (n) => { s = n >>> 0 || 1; };
  Math.random = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  window.__calls = []; window.__queue = [];
  const opts = (o) => ({ kind: o && o.kind });
  const fn = (input, o) => {
    window.__calls.push({ mode: "text", input: JSON.parse(JSON.stringify(input)), opts: opts(o) });
    const text = window.__queue.length ? window.__queue.shift() : "Va bene.\n---\nEN: OK\nFIX: OK\nNOTE: ";
    return Promise.resolve({ text });
  };
  fn.json = (input, o) => {
    window.__calls.push({ mode: "json", input: JSON.parse(JSON.stringify(input)), opts: opts(o) });
    if (/JSON array/.test(input) || /"replies"/.test(input)) return Promise.resolve([{ it: "Sì.", tr: "Yes." }, { it: "No.", tr: "No." }]);
    if (/"score"/.test(input)) return Promise.resolve({ score: 12, corrected: "Va bene.", strengths: "OK", fixes: [] });
    return Promise.resolve({ title: "Storia", sentences: [{ it: "Ciao.", tr: "Hi." }], questions: [] });
  };
  window.__tutor = fn;
}

const seedOf = (id) => [...id].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

async function pickOption(page, scope, label) {
  const opt = page.locator(scope + " .opt", { has: page.locator("span", { hasText: new RegExp("^" + label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$") }) });
  if ((await opt.count()) !== 1) throw new Error("option not found: " + label);
  await opt.click();
}

async function drive(page, base, c) {
  let scope = "#evalhost";
  await page.goto(base + "#path");
  await page.waitForFunction(() => window.ITALIANO && ITALIANO.AI && ITALIANO.AI.ok);
  await page.evaluate(([lang, seed]) => { ITALIANO.Store.setPref("lang", lang); ITALIANO.Store.setPref("explain", ""); window.__seed(seed); window.__calls.length = 0; }, [c.lang, seedOf(c.id)]);
  const S = c.setup, calls = () => page.evaluate(() => window.__calls.length);
  const waitCall = async (n) => { await page.waitForFunction((k) => window.__calls.length > k, n, { timeout: 10000 }); };
  const go = async (hash) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForTimeout(150); };

  if (c.kind === "chat" || c.kind === "hint") {
    if (S.route === "unit") await go(S.unit + "-c");
    else { await go("tutor"); await page.selectOption("#tutor-level", S.level); await page.waitForTimeout(150); }
    await page.waitForSelector("#chat-input");
    const turns = S.turns;
    for (let i = 0; i < turns.length; i++) {
      if (turns[i].tutor) continue;
      const next = turns[i + 1] && turns[i + 1].tutor;
      await page.evaluate((r) => { window.__queue = r ? [r] : []; }, next || null);
      const n = await calls();
      await page.fill("#chat-input", turns[i].learner);
      await page.click(".composer button.btn.primary");
      await waitCall(n);
      await page.waitForFunction(() => !document.querySelector(".composer button.btn.primary").disabled);
    }
    if (c.kind === "hint") {
      const n = await calls();
      await page.click(".composer .btn.ghost.small");
      await waitCall(n);
    }
  } else if (c.kind === "ask") {
    await go("tutor");
    await page.click(".seg button:nth-child(2)");
    await page.selectOption("#tutor-level", S.level); await page.waitForTimeout(100);
    await page.click(".seg button:nth-child(2)");
    await page.fill("#ask-input", S.question);
    const n = await calls();
    await page.click(".task button.btn.primary");
    await waitCall(n);
  } else if (c.kind === "story") {
    await go("listen");
    await page.selectOption("#story-level", S.level);
    await page.fill("#story-topic", S.topic);
    const n = await calls();
    await page.locator(".cards2 > section.card").nth(1).locator("button.btn.primary").click();
    await waitCall(n);
  } else if (c.kind === "more") {
    await go(S.unit + "-g");
    const n = await calls();
    await page.locator("section.gram").nth(S.note).locator("button.btn.ghost.small").last().click();
    await waitCall(n);
  } else if (c.kind === "feedback") {
    await go(S.unit + (S.task === "write" ? "-wr" : "-or"));
    await page.fill(S.task === "write" ? "#write-answer" : "#speak-answer", S.answer);
    const n = await calls();
    await page.click(".task button.btn.primary");
    await waitCall(n);
  } else if (c.kind === "explain" && S.item === "comp") {
    // Through the reading block itself, exactly as a learner gets there: the app decides what the question carries
    // (level, passage). Earlier questions are answered correctly, then the case's wrong answer is given.
    await go(S.unit + "-r");
    const qs = await page.evaluate((id) => ITALIANO.loc(ITALIANO.unitById(id)).reading.questions.map((q) => ({ q: q.q, right: q.options[q.a] })), S.unit);
    await page.locator("article.reading-card + div.row button.btn.primary").click();
    for (let i = 0; i <= S.question; i++) {
      await page.waitForSelector(".inline-runner .opt:not(:disabled)");
      const label = i < S.question ? qs[i].right : S.given;
      await pickOption(page, ".inline-runner", label);
      if (i < S.question) { await page.click(".inline-runner .rfoot.show .btn.primary"); await page.waitForTimeout(80); }
    }
    scope = ".inline-runner";
  } else if (c.kind === "explain") {
    await go("options");
    const ok = await page.evaluate((S) => {
      const I = ITALIANO, u = I.loc(I.unitById(S.unit));
      let item;
      if (S.item === "drill") { const d = u.drills.find((x) => x.q === S.q); if (!d) return "no drill " + S.q; item = I.Q.drill(u, d); }
      else if (S.item === "translate") { const v = u.vocab.find((x) => x[0] === S.vocab); if (!v) return "no vocab " + S.vocab; item = I.Q.translate(u, v); }
      else return "unknown explain item " + S.item;
      const host = document.createElement("div"); host.id = "evalhost"; document.body.append(host);
      I.run(host, [item], { quiet: true });
      return "ok";
    }, S);
    if (ok !== "ok") throw new Error(ok);
    if (S.item === "translate") { await page.fill("#evalhost input.answer", S.given); await page.click("#evalhost .q .btn.primary"); }
    else await pickOption(page, "#evalhost", S.given);
  } else throw new Error("unknown kind " + c.kind);
  if (c.kind === "explain") {
    const why = page.locator(scope + " .rfoot-actions .btn.ghost.small");
    if (!(await why.count())) throw new Error("no Why? button: the answer was not graded wrong");
    const n = await calls();
    await why.click();
    await waitCall(n);
  }

  const all = await page.evaluate(() => window.__calls);
  return all[all.length - 1];
}

(async () => {
  const cases = JSON.parse(fs.readFileSync(path.join(__dirname, "cases.json"), "utf8")).cases.filter((c) => !ONLY || ONLY.has(c.id));
  const { sha, dir } = snapshot();
  const server = http.createServer((req, res) => {
    const file = path.join(dir, path.normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^([/\\]|\.\.)+/, "") || "index.html");
    if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }); fs.createReadStream(file).pipe(res);
  });
  await new Promise((go) => server.listen(0, "127.0.0.1", go));
  const base = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch();
  const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : { cases: {} };
  const out = { about: "Real tutor prompts captured from the app by capture.js. Do not edit by hand.", ref: REF, sha, captured_at: new Date().toISOString(), cases: ONLY ? prev.cases : {} };
  let bad = 0;
  try {
    for (const c of cases) {
      const ctx = await browser.newContext();
      await ctx.addInitScript(initScript);
      const page = await ctx.newPage();
      await fakeBackend(page);
      const errs = []; page.on("pageerror", (e) => errs.push(e.message));
      try {
        const call = await drive(page, base, c);
        const expectMode = ["hint", "feedback", "story"].includes(c.kind) ? "json" : "text";
        if (call.mode !== expectMode) throw new Error(`expected a ${expectMode} call, got ${call.mode}`);
        if (c.kind === "chat" && !Array.isArray(call.input)) throw new Error("chat input is not a message list");
        if (errs.length) throw new Error("page error: " + errs[0]);
        out.cases[c.id] = { kind: c.kind, mode: call.mode, input: call.input, opts: call.opts };
        process.stderr.write(".");
      } catch (e) { bad++; console.error(`\n${c.id}: ${e.message}`); }
      await ctx.close();
    }
  } finally { await browser.close(); server.close(); }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  console.error(`\ncaptured ${Object.keys(out.cases).length} cases from ${REF} (${sha.slice(0, 12)}) -> ${path.relative(process.cwd(), OUT)}${bad ? `; ${bad} FAILED` : ""}`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e.stack || e); process.exit(1); });
