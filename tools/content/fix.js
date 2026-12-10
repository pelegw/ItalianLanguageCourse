/* The fix rounds of a staged level (tools/content/next.js, README.md "Fix rounds"): what a whole-level read, the parity
   audit, validate.js, the cast check and the owner's decisions found is put into one worklist per unit
   (<flow>/fix/<unit>.work.json); a writer replaces, drops or adds pieces; the same gates as new pieces check every
   change; two readers read the changed texts and two solvers solve the changed exercises (and every exercise on a
   changed text, against the new text), with plants; accepted changes are merged in place by path AND exact old value.

     node tools/content/run.js fix build                 --level a1 --file content/next/a1.js [--units a1-03,...]
     node tools/content/run.js fix prepare <unit>        (same options) [--round N]
     node tools/content/run.js fix import <unit>         [--round N]
     node tools/content/run.js fix read-prepare <unit>   [--round N]
     node tools/content/run.js fix read-import <unit>    [--round N]
     node tools/content/run.js fix merge <unit>
     node tools/content/run.js cast                      (the cast check: candidates per unit)

   Nothing here writes Italian: a change comes from a writer's reply, or is copied from the course (a kept item restored
   word for word, a table synchronised with targets.json). */
"use strict";
const fs = require("node:fs"), path = require("node:path");
const L = require("./lib.js"), V = require("../validate.js"), COV = require("../coverage.js"), CAST = require("./cast.js");
const { stop } = L;
let S, I, E;
const exists = (p) => fs.existsSync(p), clone = L.clone, norm = L.norm;
const isS = (x) => typeof x === "string" && x.trim().length > 0;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const uniq = (a) => [...new Set(a)];
const pad = (n, w = 2) => String(n).padStart(w, "0");
const wc = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const NOTE = (m) => console.log(m);
const readJ = (p, what) => E.readJson(p, what);

/* ------------------------------------------------------------ paths into a unit */
// "drills[3]", "dialogue.lines[2]", "grammar[1].examples[0]", "realia[0].tf[4]" -> ["drills", 3], ...
function toks(p) { const out = []; String(p).replace(/([A-Za-z_]\w*)|\[(\d+)\]/g, (m, k, n) => { out.push(k !== undefined ? k : Number(n)); return m; }); return out; }
const getAt = (o, p) => toks(p).reduce((x, k) => (x === null || x === undefined ? undefined : x[k]), o);
function setAt(o, p, v) { const t = toks(p), last = t.pop(), h = t.reduce((x, k) => x[k], o); h[last] = v; }
function delAt(o, p) { const t = toks(p), last = t.pop(), h = t.reduce((x, k) => x[k], o); if (Array.isArray(h)) h.splice(last, 1); else delete h[last]; }
const KINDS = [[/^drills\[\d+\]$/, "drill"], [/^vocab\[\d+\]$/, "vocab"], [/^phrases\[\d+\]$/, "phrase"], [/^grammar\[\d+\]\.examples\[\d+\]$/, "gex"],
  [/^grammar\[\d+\]\.body$/, "gbody"], [/^grammar\[\d+\]\.table$/, "table"], [/^(dialogue|pratica)\.lines\[\d+\]$/, "line"], [/^pratica\.phrases\[\d+\]$/, "useful"],
  [/^(dialogue|pratica)\.setting$/, "setting"], [/^(dialogue|pratica|reading)$|^(realia|listen)\[\d+\]$/, "text"], [/\.tf\[\d+\]$/, "tf"], [/\.questions\[\d+\]$/, "question"],
  [/\.order\[\d+\]$/, "order"], [/^realia\[\d+\]\.fields$/, "form"], [/^tasks\[\d+\]$/, "task"], [/^(writing|writing2|speaking)\.model$/, "model"], [/^roleplay\.starter$/, "starter"]];
const kindOf = (p) => (KINDS.find(([re]) => re.test(p)) || [])[1] || null;
// a raw path (as a reader wrote it) -> the piece it belongs to
function piecePath(raw) {
  let p = String(raw).trim().replace(/\s+/g, "");
  let m;
  if ((m = /^vocab\[(\d+)\]/.exec(p))) return "vocab[" + m[1] + "]";
  if ((m = /^tasks\[(\d+)\]/.exec(p))) return "tasks[" + m[1] + "]";
  if ((m = /^drills\[(\d+)\]/.exec(p))) return "drills[" + m[1] + "]";
  if ((m = /^phrases\[(\d+)\]/.exec(p))) return "phrases[" + m[1] + "]";
  if ((m = /^(grammar\[\d+\])\.(examples\[\d+\]|body|table)/.exec(p))) return m[1] + "." + m[2];
  if ((m = /^(realia\[\d+\])\.fields/.exec(p))) return m[1] + ".fields";
  if ((m = /^(dialogue|pratica|reading|realia\[\d+\]|listen\[\d+\])\.(tf|questions|order)\[(\d+)\]/.exec(p))) return m[1] + "." + m[2] + "[" + m[3] + "]";
  if ((m = /^(dialogue|pratica)\.(lines|phrases)\[(\d+)\]/.exec(p))) return m[1] + "." + m[2] + "[" + m[3] + "]";
  if ((m = /^(dialogue|pratica)\.setting/.exec(p))) return m[1] + ".setting";
  if ((m = /^(realia\[\d+\]|listen\[\d+\]|reading|dialogue|pratica)(\.|$)/.exec(p))) return m[1];
  if ((m = /^(writing2?|speaking)(\.model)?$/.exec(p))) return m[1] + ".model";
  if ((m = /^roleplay/.exec(p))) return "roleplay.starter";
  return null;
}
const DEPKEYS = ["tf", "questions", "order", "fields"];
// the value of a piece: a text without what hangs on it (true or false, questions, order runs, a form's fields)
function pieceOf(u, p) {
  const v = getAt(u, p); if (v === undefined) return undefined;
  if (kindOf(p) === "text" && v && typeof v === "object") { const y = clone(v); DEPKEYS.forEach((k) => delete y[k]); return y; }
  return clone(v);
}
// the text a piece belongs to, as practice items name it ("dialogue", "realia 0")
const holderPath = (p) => (/^(dialogue|pratica|reading|realia\[\d+\]|listen\[\d+\])/.exec(p) || [])[1] || null;
const keyOfHolder = (h) => h.replace(/\[(\d+)\]$/, " $1");
// the exercises that hang on a text a change touches: true or false, questions, order runs, a form's fields
function depsOf(u, p) {
  const k = kindOf(p); if (k !== "line" && k !== "text") return [];
  const h = holderPath(p), v = getAt(u, h) || {}, out = [], key = keyOfHolder(h);
  (v.tf || []).forEach((t, j) => out.push({ path: h + ".tf[" + j + "]", kind: "tf", text: key, item: t }));
  (v.questions || []).forEach((q, j) => out.push({ path: h + ".questions[" + j + "]", kind: "question", text: key, item: q }));
  if (k === "text" || h === "dialogue" || h === "pratica") (v.order || []).forEach((r, j) => out.push({ path: h + ".order[" + j + "]", kind: "order", text: key, item: r }));
  if (v.type === "form" && Array.isArray(v.fields)) out.push({ path: h + ".fields", kind: "form", text: key, item: v.fields });
  return out;
}
// every string of a unit with its piece path, for finding a quote
function strings(u) {
  const out = [], walk = (x, p) => { if (typeof x === "string") { const pp = piecePath(p); if (pp) out.push([pp, x]); } else if (Array.isArray(x)) x.forEach((y, j) => walk(y, p + "[" + j + "]")); else if (x && typeof x === "object") Object.keys(x).forEach((k) => walk(x[k], p ? p + "." + k : k)); };
  walk(u, ""); return out;
}
const qnorm = (s) => String(s || "").normalize("NFC").replace(/[‘’`´]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
function findQuote(u, q) { const n = qnorm(q); if (n.length < 8) return []; return uniq(strings(u).filter(([, s]) => qnorm(s).includes(n) || (/___/.test(s) && qnorm(s.replace(/___/, "")).includes(n))).map(([p]) => p)); }
// the paths a reader's `where` names: "drills[3], drills[7]", "realia[0].tf[1],[2]", "pratica.lines[2]-[5]", "vocab[12][2]"
function parseWhere(where) {
  let w = String(where || "");
  // ranges and lists: X[a]-[b], X[a]-b, X[a],[b],[c], X[a,b,c]
  w = w.replace(/([a-z]+(?:\[\d+\])?(?:\.[a-z]+)?)\[(\d+)\]\s*-\s*\[?(\d+)\]?/gi, (m, x, a, b) => { const o = []; for (let i = Number(a); i <= Number(b) && o.length < 30; i++) o.push(x + "[" + i + "]"); return o.join(", "); });
  w = w.replace(/([a-z]+(?:\[\d+\])?(?:\.[a-z]+)?)\[(\d+(?:\s*,\s*\d+)+)\]/gi, (m, x, l) => l.split(/\s*,\s*/).map((i) => x + "[" + i + "]").join(", "));
  for (let k = 0; k < 10; k++) w = w.replace(/([a-z]+(?:\[\d+\])?(?:\.[a-z]+)?)\[(\d+)\]((?:\[\d+\])?)\s*,\s*\[(\d+)\]/gi, (m, x, a, sub, b) => x + "[" + a + "]" + sub + ", " + x + "[" + b + "]");
  const out = []; let holder = null;
  const RE = /\b((?:dialogue|pratica|reading|realia\[\d+\]|listen\[\d+\]|grammar\[\d+\]|writing2?|speaking|roleplay)(?:\.[a-z]+(?:\[\d+\])?)?|(?:drills|vocab|phrases|tasks|lines|tf|questions|examples|fields|order)\[\d+\](?:\[\d+\])?)/g;
  for (const m of w.matchAll(RE)) {
    let p = m[1];
    const h = /^(dialogue|pratica|reading|realia\[\d+\]|listen\[\d+\])/.exec(p);
    if (h) holder = h[1];
    else if (/^(lines|tf|questions|order|fields)\[/.test(p) && holder) p = holder + "." + p;
    const pp = piecePath(p); if (pp) out.push(pp);
  }
  return uniq(out);
}

/* ------------------------------------------------------------ files */
const workFile = (id) => S.P("fix", id + ".work.json");
const R = () => S.round;
const nameOf = (id, r) => "fix-" + id + ".r" + r;
function work(id) { const f = workFile(id); if (!exists(f)) stop("no worklist for " + id + ": run fix build first"); return readJ(f); }
function saveWork(W) { E.write(workFile(W.unit), W); }
const stagedU = (id) => { const u = S.staged && S.staged.units.find((y) => y.id === id); if (!u) stop(id + " is not staged"); return u; };

/* ------------------------------------------------------------ build: the worklists */
const DAY = /\b(il|la) (lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica)\b|il \+ day|\bil sabato\b/i;
// decisions taken by the owner (README of the specifications, 2026-12-10): a finding a decision closes
function closedBy(id, f) {
  const t = [f.problem, f.fix, f.quote, f.where].join(" ");
  if (DAY.test(t) && /a1-10|habit|article/i.test(t) && /a1-0[89]|LEVEL/.test(id + " " + f.where)) return "decision (a): `il` + day for a habit is a pattern introduced in a1-08 (a1-08 specification); a1-10 keeps the section with the contrast";
  if (id === "a1-12" && /preposition \+ article|articulated|al semaforo|alla chiesa|dopo il|sul marciapiede/i.test(t)) return "decision (b): preposition + article in a1-12's directions are fixed chunks listed in the a1-12 specification";
  return null;
}
const PASSIM = /passim|\bto a1-|all spellings|spare names/i;
// a level finding's `where` names units one by one ("a1-11 writing, a1-12 drills[1]") or as a range ("a1-17 to a1-19 drills")
function namesUnit(w, id) {
  if (new RegExp("\\b" + id + "\\b").test(w)) return true;
  return [...w.matchAll(/\b([a-z]\d)-(\d\d) to [a-z]\d-(\d\d)\b/g)].some((m) => id.slice(0, 2) === m[1] && id.slice(3) >= m[2] && id.slice(3) <= m[3]);
}
// the part of a level finding's `where` about one unit
function whereFor(w, id) { return w.split(/(?=\b[a-z]\d-\d\d\b)/).filter((x) => x.startsWith(id) || /^[a-z]\d-\d\d to /.test(x)).join(" "); }
const CHEAP_KINDS = new Set(["drill", "phrase", "vocab", "gex", "tf", "question", "line", "useful", "order", "setting", "starter"]);
// the restorations of decision (c): what the specifications keep and the first build replaced
function restores(S0) {
  const old = (lv, id) => (S0.old[lv] || { units: [] }).units.find((u) => u.id === id);
  const md = (id, part) => { const t = S0.md(id), a = t.search(new RegExp("^## " + part, "m")); if (a < 0) return ""; const r = t.slice(a + 3), b = r.search(/^## /m); return "## " + (b < 0 ? r : r.slice(0, b)).trim(); };
  const out = [];
  const o7 = old("a1", "a1-07"), o11 = old("a1", "a1-11"), o10 = old("a1", "a1-10");
  if (o7) out.push({ unit: "a1-07", key: "restore:a1-07:dialogue", path: "dialogue", what: "the kept dialogue of today's a1-07 (`" + o7.dialogue.title + "`), restored word for word with the edits its specification names", source: { from: "today's a1-07 dialogue", piece: { title: o7.dialogue.title, setting: o7.dialogue.setting, lines: o7.dialogue.lines }, questions: o7.dialogue.questions || [] }, spec: md("a1-07", "Dialogue") });
  if (o11) out.push({ unit: "a1-10", key: "restore:a1-10:dialogue", path: "dialogue", what: "the kept dialogue of today's a1-11 (`" + o11.dialogue.title + "`), restored word for word with the edits its specification names", source: { from: "today's a1-11 dialogue", piece: { title: o11.dialogue.title, setting: o11.dialogue.setting, lines: o11.dialogue.lines }, questions: o11.dialogue.questions || [] }, spec: md("a1-10", "Dialogue") });
  if (o10 && o10.reading) out.push({ unit: "a1-16", key: "restore:a1-16:realia[0]", path: "realia[0]", what: "today's a1-10 reading `" + o10.reading.title + "`, word for word, as one of the adverts of this everyday text (its title as the advert's first line, then its sentences)", source: { from: "today's a1-10 reading", piece: { title: o10.reading.title, text: o10.reading.text, en: o10.reading.en } }, spec: md("a1-16", "Situation") + "\n\n" + md("a1-16", "Transaction") });
  const wg = ((S0.T("a1-19") || {}).sections || []).findIndex((x) => /weather/i.test(x.h));
  if (o11 && wg >= 0) { const ds = (o11.drills || []).filter((d) => d.g === 2).map((d) => ({ q: d.q, a: d.a, options: d.options, en: d.en, g: wg })); if (ds.length) out.push({ unit: "a1-19", key: "restore:a1-19:drills", auto: true, what: "the " + ds.length + " weather drills of today's a1-11 (section 3), word for word, tagged with a1-19's weather section (" + wg + ")", source: { from: "today's a1-11 drills of section 3", drills: ds } }); }
  return out;
}
const DIGIT_SPOKEN = /\b\d{1,2}[:.]\d{2}\b|\b\d+,\d{2}\b|\b\d+ (euro|€)|€ ?\d/;
const SPELL_CAPS = /\b[A-Z]\b(?:[,.]? +\b[A-Z]\b){2,}/;
function buildStep(units) {
  const parts = [1, 2, 3, 4, 5, 6].map((n) => S.P("levelread", "part" + n + ".json")).filter(exists).map((f) => [path.basename(f, ".json"), readJ(f)]);
  const T = S.targets, RP = I.requiredPhrases(S), cast = exists(path.join(S.specs, "cast.json")) ? CAST.castCheck(S.staged, CAST.loadCast(path.join(S.specs, "cast.json"))) : [];
  const validator = I.validateStaged(S, S.staged), validatorAll = rawValidator(S.staged);
  const RS = restores(S), stats = {};
  for (const id of units) {
    const u = stagedU(id), items = [], add = (it) => { items.push(it); return it; }, byPath = new Map();
    const target = (p) => ({ path: p, kind: kindOf(p), old: pieceOf(u, p) });
    const restoreOf = RS.filter((r) => r.unit === id);
    // 1. the level read: unit findings, then level findings that name this unit
    for (const [pn, j] of parts) {
      const list = ((j.units || {})[id] || []).map((f, k) => [pn + ":" + id + ":" + k, f]).concat((j.level || []).map((f, k) => [pn + ":level:" + k, f]).filter(([, f]) => namesUnit(String(f.where), id)));
      for (const [key, f] of list) {
        const sev = f.severity || "should", level = /:level:/.test(key);
        let paths = parseWhere(level ? whereFor(String(f.where), id) : f.where).filter((p) => getAt(u, p) !== undefined);
        // a whole list of grammar examples: what is asked is more examples
        const exLists = !level && /^(grammar\[\d+\]\.examples\s*(,\s*|$))+$/.test(String(f.where).trim()) ? [...String(f.where).matchAll(/grammar\[(\d+)\]/g)].map((m) => m[1]) : [], exList = exLists.length ? exLists[0] : null;
        if (!paths.length && exList === null) paths = parseWhere(String(f.fix || "")).filter((p) => getAt(u, p) !== undefined);
        if ((!paths.length && exList === null) || PASSIM.test(String(f.where))) paths = uniq(paths.concat(String(f.quote || "").split(/ \/ |; | vs |\n/).flatMap((q) => findQuote(u, q.replace(/^['"]|['"]$/g, "")))));
        const covered = restoreOf.find((r) => (r.path && paths.includes(r.path)) || (/spec/.test(f.kind) && /kept|restore|word for word|weather drills|advert/i.test(f.problem) && (!r.path || f.where.includes(r.path.split("[")[0]))));
        const cl = closedBy(id, f) || (covered ? "decision (c): restored by " + covered.key : null);
        const kinds = uniq(paths.map(kindOf));
        const cheap = /^drop/i.test(String(f.fix || "")) || (paths.length > 0 && kinds.every((k) => CHEAP_KINDS.has(k)) && paths.length <= 6);
        if (!cl && sev === "note" && !cheap) continue;
        const suggestion = isS(f.fix) && !/^(rewrite|either|drop|add|move|replace|keep|split|mark|use|cut)\b/i.test(f.fix.trim()) && /[a-zàèéìòù]{3,}.*[.?!]/.test(f.fix) ? f.fix : null;
        const it = { key: "read:" + key, from: "level read (" + key + ")", kind: paths.length ? "replace" : exList !== null ? "add" : "review", severity: sev, cheap: cheap || exList !== null,
          finding: [{ kind: f.kind, problem: f.problem, quote: f.quote, where: f.where, fix: f.fix }], targets: paths.map(target) };
        if (exList !== null && !paths.length) { it.add = { list: "grammar[" + exList + "].examples", count: 2, what: "examples the finding asks for" }; exLists.slice(1).forEach((g) => add(Object.assign(clone(it), { key: it.key + ":s" + g, add: { list: "grammar[" + g + "].examples", count: 2, what: "examples the finding asks for" } }))); }
        if (suggestion) it.suggestion = suggestion;
        if (cl) { it.status = "closed"; it.closed = cl; }
        else if (level && /by script|cast sheet|calendar/i.test(f.problem) && /cast|names?/i.test(f.problem)) { it.status = "closed"; it.closed = "the cast check (tools/content/cast.js, specs/a1/cast.json) does this by script; its candidates are items of their own"; }
        else if (level && PASSIM.test(String(f.where)) && !/spell/i.test(f.problem)) { it.status = "decide"; it.decide = "a level-wide finding no decision covers yet (owner): " + f.problem.slice(0, 200); }
        else if (/spell/i.test(f.problem) && level) { it.status = "closed"; it.closed = "decision (e): one spelling convention (README section 2); the spelled lines of this unit are items of their own (scan)"; }
        else if (!paths.length && exList === null) { it.status = "decide"; it.decide = "no piece of the unit could be found from the finding's `where` and quote: needs a person to name it"; }
        add(it); paths.forEach((p) => byPath.set(p, it));
      }
    }
    // 2. validate.js: the content faults (open), the rules where the rebuilt level differs on purpose (closed)
    validator.filter((m) => m.startsWith(id + ": ")).forEach((m) => {
      const msg = m.slice(id.length + 2);
      let mm;
      if ((mm = /^phrase is already a vocab example or dialogue line: (.*)$/.exec(msg))) {
        const ps = (u.phrases || []).map((p, j) => (norm(p[0]) === norm(mm[1]) ? "phrases[" + j + "]" : null)).filter(Boolean);
        const ex = ps.map((p) => byPath.get(p)).find(Boolean);
        if (ex) ex.finding.push({ kind: "validator", problem: msg }); else add({ key: "validator:" + msg, from: "validate.js --full", kind: "replace", severity: "must", cheap: true, finding: [{ kind: "validator", problem: msg + " (replace it with another phrase, or drop it)" }], targets: ps.map(target) });
      } else if (/wrong tcols|tcols|grammar table/.test(msg)) {
        const sec = (I.sectionsOf(S, id) || []).findIndex((s, g) => !same(s.table, (u.grammar[g] || {}).table) || !same(s.tcols, (u.grammar[g] || {}).tcols));
        if (sec >= 0 && !items.some((x) => x.key === "sync:" + id + ":" + sec)) add({ key: "sync:" + id + ":" + sec, from: "validate.js --full", kind: "sync", auto: true, severity: "must", cheap: true, finding: [{ kind: "validator", problem: msg + "; the table and its tcols are corrected in targets.json (a bracketed pattern is a mixed cell, tcols m): the staged table takes them" }], targets: [target("grammar[" + sec + "].table")], sync: { section: sec } });
        else if (sec >= 0) items.find((x) => x.key === "sync:" + id + ":" + sec).finding.push({ kind: "validator", problem: msg });
        else add({ key: "validator:" + msg, from: "validate.js --full", kind: "review", severity: "must", status: "decide", decide: "a table problem targets.json does not settle", finding: [{ kind: "validator", problem: msg }], targets: [] });
      } else add({ key: "validator:" + msg, from: "validate.js --full", kind: "review", severity: "must", status: "decide", decide: "validate.js problem with no piece found", finding: [{ kind: "validator", problem: msg }], targets: [] });
    });
    validatorAll.filter((m) => m.startsWith(id + ": ") && validator.indexOf(m) < 0).forEach((m) => add({ key: "validator:" + m.slice(id.length + 2), from: "validate.js --full", kind: "review", severity: "note", status: "closed",
      closed: "validate.js applies today's levels' rule; the rebuilt level's targets.json differs on purpose (headwords per unit, 20 phrases plus the required ones, no writing task 1 in a1-13, a1-17, a1-20): validate.js must read the staged level's targets (owner)", finding: [{ kind: "validator", problem: m.slice(id.length + 2) }], targets: [] }));
    // 3. the cast check: candidates for the writer to judge
    cast.filter((c) => c.unit === id).forEach((c) => {
      const p = piecePath(c.path); if (!p || getAt(u, p) === undefined) return;
      const ex = byPath.get(p), f = { kind: "cast (candidate)", problem: "cast check, rule " + c.rule + ": " + c.detail + (c.person ? " (" + c.person + ")" : ""), quote: c.quote };
      if (ex) { ex.finding.push(f); return; }
      const it = add({ key: "cast:" + p + ":" + c.rule, from: "cast check", kind: "replace", severity: "should", candidate: true, cheap: CHEAP_KINDS.has(kindOf(p)), finding: [f], targets: [target(p)] });
      byPath.set(p, it);
    });
    // 4. decision (c): restorations
    restoreOf.forEach((r) => add(Object.assign({ key: r.key, from: "decision (c)", kind: r.auto ? "restore" : "restore", severity: "must", cheap: !!r.auto, finding: [{ kind: "spec", problem: "restore " + r.what }], targets: r.path ? [target(r.path)] : [], restore: { from: r.source.from, piece: r.source.piece, questions: r.source.questions, drills: r.source.drills, spec: r.spec } }, r.auto ? { auto: true } : {})));
    // 5. decision (d): the parity floor (coverage's rules)
    COV.pointGaps(u, T).forEach((g) => add({ key: "point:" + g.point.id, from: "parity audit (decision d)", kind: "add", severity: "must", cheap: true, finding: [{ kind: "parity", problem: "grammar point \"" + g.point.label + "\" (section " + g.point.section + "): " + g.have + " drills on it, want " + g.want }],
      targets: [], add: { list: "drills", point: g.point.id, label: g.point.label, section: g.point.section, count: g.want - g.have } }));
    (((RP.units || {})[id]) || []).filter((r) => !COV.phraseTaught(u, r)).forEach((r) => add({ key: "phrase:" + r.it, from: "parity audit (decision d)", kind: "add", severity: "must", cheap: true,
      finding: [{ kind: "parity", problem: "the expression \"" + r.it + "\" must be taught as a phrase of the unit (or a useful phrase of its transaction)" + (r.formula || r.unknown ? "; its words " + (r.formula || r.unknown).join(", ") + " are known only inside this phrase" : "") }], targets: [], add: { list: "phrases", expression: r.it, match: r.match, formula: (r.formula || []).concat(r.unknown || []) } }));
    const sec = (ref) => { const m = /^(\S+) s(\d+)$/.exec(ref || ""); return m && m[1] === id ? Number(m[2]) - 1 : -1; };
    for (const [verb, ref] of Object.entries(((T.totals || {}).presentTables || {}).verbs || {})) {
      const g = sec(ref); if (g < 0) continue; const forms = ((T.forms || {}).present || {})[verb] || [], cells = (u.grammar[g].table || []).flat().join(" / ").split(/\s*\/\s*|\s+/);
      if (forms.some((f) => cells.indexOf(f) < 0)) add({ key: "present:" + verb, from: "parity audit (decision d)", kind: "add", severity: "must", cheap: false, finding: [{ kind: "parity", problem: "the present of " + verb + " (all six persons) is not in a table: it goes into this table as a new column" }], targets: [target("grammar[" + g + "].table")], add: { list: "grammar[" + g + "].table", column: verb, forms } });
    }
    ((T.forms || {}).parity || []).forEach((x) => { const g = sec(x.ref); if (g < 0) return; const cells = (u.grammar[g].table || []).flat().join(" ").replace(/[!?]/g, " ").split(/\s+/);
      if (x.forms.some((f) => cells.indexOf(f) < 0)) add({ key: "parityform:" + x.ref + ":" + x.forms.join(","), from: "parity audit (decision d)", kind: "add", severity: "must", cheap: false, finding: [{ kind: "parity", problem: "missing from the tables: " + x.forms.join(", ") + " (" + x.what + ")" }], targets: [target("grammar[" + g + "].table")], add: { list: "grammar[" + g + "].table", rows: x.forms, what: x.what } }); });
    // 6. decisions (e) and (f): spelling aloud as letter names; spoken prices and times in words (before a1-13 never digits)
    [["dialogue", "lines"], ["pratica", "lines"]].forEach(([h, l]) => ((u[h] || {})[l] || []).forEach((line, j) => {
      const p = h + "." + l + "[" + j + "]", t = String(line[1] || ""), why = [];
      if (SPELL_CAPS.test(t)) why.push("decision (e): spelled aloud as bare capitals; the level writes letter names as words where they are spoken (`doppia vu, a, elle, ...`)");
      if (DIGIT_SPOKEN.test(t)) why.push("decision (f): a price or a time in digits in a spoken line; write it as it is said, in words" + (id < "a1-13" ? " (never a 24-hour time before a1-13)" : ""));
      if (!why.length) return;
      const ex = byPath.get(p); if (ex) { why.forEach((w) => { if (!ex.finding.some((ff) => ff.problem === w)) ex.finding.push({ kind: "decision", problem: w }); }); return; }
      const it = add({ key: "scan:" + p, from: "decisions (e), (f)", kind: "replace", severity: "should", cheap: true, finding: why.map((w) => ({ kind: "decision", problem: w, quote: t })), targets: [target(p)] }); byPath.set(p, it);
    }));
    (u.listen || []).forEach((m, i) => { if (DIGIT_SPOKEN.test(m.text) || SPELL_CAPS.test(m.text)) { const p = "listen[" + i + "]"; const w = "decisions (e), (f): a monologue is spoken: prices, times and spellings as they are said, in words"; const ex = byPath.get(p); if (ex) ex.finding.push({ kind: "decision", problem: w }); else { const it = add({ key: "scan:" + p, from: "decisions (e), (f)", kind: "replace", severity: "should", cheap: false, finding: [{ kind: "decision", problem: w }], targets: [target(p)] }); byPath.set(p, it); } } });
    // keep what an earlier build and the rounds since recorded (status, history), by key
    const f = workFile(id), before = exists(f) ? readJ(f) : null, was = new Map(((before && before.items) || []).map((x) => [x.key, x]));
    let n = 0;
    const next = items.map((it) => { const o = was.get(it.key); const y = Object.assign({ id: id + ".w" + pad(++n) }, it); if (!y.status) y.status = "open"; if (o) { y.id = o.id; ["status", "history", "accepted", "merged"].forEach((k) => { if (o[k] !== undefined && !(k === "status" && (["accepted", "done"].indexOf(o[k]) < 0 || it.status === "closed"))) y[k] = o[k]; }); } y.history = y.history || []; return y; });
    // ids stay unique when an earlier build gave one to an item that is gone
    const used = new Set(); next.forEach((y) => { if (used.has(y.id)) { let k = next.length; while (used.has(id + ".w" + pad(++k))); y.id = id + ".w" + pad(k); } used.add(y.id); });
    const W = { unit: id, built: new Date().toISOString().slice(0, 10), note: "fix worklist (tools/content/README.md, Fix rounds); status: open (for the next fix round), accepted (waiting for fix merge), done, closed (by a decision), decide (needs the owner)", items: next };
    saveWork(W);
    const by = {}; next.forEach((y) => { const k = y.status + "/" + y.kind; by[k] = (by[k] || 0) + 1; }); stats[id] = by;
  }
  Object.entries(stats).forEach(([id, by]) => NOTE(id + ": " + Object.entries(by).map(([k, n]) => k + " " + n).join(", ")));
  NOTE("worklists in " + E.rel(S.P("fix")));
}
// validate.js's problems as it prints them (also the counts that validateStaged leaves to coverage)
function rawValidator(mod) {
  const tmpF = S.P(".validate-raw-" + process.pid + ".js"); fs.mkdirSync(path.dirname(tmpF), { recursive: true });
  fs.writeFileSync(tmpF, "ITALIANO.register(" + JSON.stringify(mod) + ");\n");
  const r = require("node:child_process").spawnSync(process.execPath, [path.join(E.REPO, "tools", "validate.js"), "--full", tmpF], { encoding: "utf8" });
  fs.rmSync(tmpF, { force: true });
  return String(r.stdout || "").split("\n").map((l) => (/^\s*✗ ([a-z]\d-\d\d: .*)$/.exec(l) || [])[1]).filter(Boolean).map((x) => x.trim());
}

/* ------------------------------------------------------------ prepare: the writer's packet */
const SHAPES = {
  drill: '{"q": "... ___ ...", "a": "<answer>", "options": ["<3 options, the answer among them>"], "en": "<English of the completed sentence>", "g": <section, 0-based>, "why": {"<wrong option>": "<why it is wrong>"}, "base": "<optional: the word shown in brackets>", "also": ["<optional: other typed answers>"]}',
  vocab: '["<the headword, unchanged>", "<its English>", "<example sentence>", "<its English>"]', phrase: '["<Italian, 3-9 words>", "<English>"]', gex: '["<Italian>", "<English>"]',
  useful: '["<function in English>", "<Italian>", "<English>"]', line: '["<the same speaker>", "<Italian>", "<English>"]', gbody: '"<the explanation, plain English with **bold** Italian>"',
  setting: '"<English setting>"', model: '"<Italian model answer>"', starter: '"<Italian opening line>"', tf: '["<Italian statement>", true|false, "<English>", <proof: line number, a whole row, or 3+ words of the text>]',
  question: '{"q": "<question>", "options": ["<3 options>"], "a": <0-2>, "evidence": "<words copied from the text>", "why": {"<wrong option>": "<why>"}, "en": "<English, only where the unit asks questions in Italian>"}',
  order: "[<from line>, <to line>]", task: "<a task of the same type, as shown>", form: '[["<printed label>", "<answer copied from the source>", ["<optional other ways of writing it>"]], ...]',
  text: "<the whole text in the same shape as now, without its true or false, questions, order runs or fields>",
};
function contextOf(u, p) {
  const k = kindOf(p), h = holderPath(p);
  if (k === "line") { const j = toks(p).pop(), v = getAt(u, h); return "Line " + j + " of the " + (h === "pratica" ? "transaction" : "dialogue") + " \"" + v.title + "\" (setting: " + v.setting + "):\n\n" + E.fence(v.lines.map((l, i) => (i === j ? ">> " : "   ") + i + ". " + l[0] + ": " + l[1] + "  (" + l[2] + ")").join("\n"), "text"); }
  if (k === "useful") return "A useful phrase of the transaction \"" + u.pratica.title + "\".";
  if (k === "drill") { const d = getAt(u, p), g = u.grammar[d.g]; return g ? "Section " + d.g + ": " + g.h + (g.table ? "\n\n" + E.fence(g.table.map((r) => r.join(" | ")).join("\n"), "text") : "") : "A drill without a section (vocabulary)."; }
  if (k === "gex" || k === "gbody") { const g = u.grammar[toks(p)[1]]; return "Section " + toks(p)[1] + ": " + g.h + (g.table ? "\n\n" + E.fence(g.table.map((r) => r.join(" | ")).join("\n"), "text") : ""); }
  if (k === "tf" || k === "question" || k === "order" || k === "form") return "On the text `" + keyOfHolder(h) + "` (under \"The unit's texts\").";
  return "";
}
function textsShown(u) {
  const X = I.texts(u);
  return Object.entries(X).map(([k, t]) => "### " + k + ": " + t.title + "\n\n" + E.fence(t.lines ? t.lines.map((l, j) => j + ". " + l[0] + ": " + l[1] + "  (" + l[2] + ")").join("\n") : t.shown || t.text, "text")).join("\n\n");
}
function prepareStep(id) {
  const W = work(id), u = stagedU(id), Lg = I.ledgerOf(S), r = R();
  const open = W.items.filter((x) => x.status === "open" && !x.auto);
  const me = S.P("packets", "fix", id + ".r" + r + ".md"), out = S.P("raw", "fix", id + ".r" + r + ".json");
  if (!open.length) { NOTE(id + ": no open item needs a writer" + (W.items.some((x) => x.status === "open" && x.auto) ? " (the automatic ones go in with fix import " + id + " --round " + r + ")" : "")); E.write(S.P("fix", id + ".r" + r + ".asked.json"), { ids: [], auto: W.items.filter((x) => x.status === "open" && x.auto).map((x) => x.id) }); return; }
  let md = "# Fix writer packet: unit " + id + " (" + S.Lv + "), round " + r + "\n\n## Your job\n\nA whole read of this course level found problems in unit " + id + ". For each item below, change the course as the item asks: **replace** a piece (write a new one in the same shape), **drop** it (when the unit is fine without it), **add** what the item asks for, **restore** a kept text word for word, or, for an item marked *candidate* (a guess by a script), **keep** it if it is in fact right. Every change goes through the same checks as new pieces, two readers and two blind solvers; what fails stays on the list for the next round.\n\n" +
    "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer file.\n- Write `" + out + "` containing only the JSON described at the end.\n\n## Rules\n\n- " + I.ORIGINALITY_RULE + "\n- Use only words and grammar of this unit and the earlier ones (the unit's texts below and the words under \"Known words\"). Natural, simple Italian; faithful English. Straight quotes only.\n" +
    "- A replacement fixes what the finding says and keeps everything else that was right (the same job in the unit: the same section, the same point of the text). Never copy a reader's suggestion blindly: it is checked like your own text.\n" +
    "- Drills: one `___`, exactly 3 options with the answer among them, a `why` for each wrong option, `g` the section (0-based). " + I.HINT_RULE + "\n- Copies: " + I.DRILL_COPY_RULE + "\n- " + I.CLOCK_RULE + "\n- What has English, shape by shape:\n" + I.TEXT_RULES + "\n" +
    "- A change to a text (a line, a whole text) is checked again with every exercise on that text (true or false, questions, order runs, a form's fields): if one of them no longer holds against your text, the change is refused unless you also send a replacement (or a drop) for that exercise, under the same item.\n" +
    "- Paths: every change names the `path` of the piece it changes, as given under the item (another path is accepted only for an item whose finding covers several places: copy the path exactly from \"The unit's texts\" or the item).\n\n";
  md += "## Rules, cast sheet and storyline of the level\n\n" + I.readmeCoreOf(S).replace(/^## /gm, "### ") + "\n\n## The unit's specification\n\n" + S.md(id).replace(/^## /gm, "### ").replace(/^# /gm, "## ") + "\n\n";
  md += "## The unit's texts (with their line numbers)\n\n" + textsShown(u) + "\n\n## The grammar sections\n\n" + u.grammar.map((g, i) => "- " + i + ": " + g.h + (g.table ? "\n" + E.fence(g.table.map((x) => x.join(" | ")).join("\n"), "text") : "")).join("\n") + "\n\n";
  md += "## Items (" + open.length + ")\n\n";
  for (const it of open) {
    md += "### " + it.id + " (" + it.kind + (it.candidate ? ", candidate: keep it if it is right" : "") + "; " + it.severity + ")\n\n";
    it.finding.forEach((f) => { md += "- Finding (" + f.kind + "): " + f.problem + (f.quote ? "\n  Quote: " + f.quote : "") + (f.fix ? "\n  The reader's suggestion: " + f.fix : "") + "\n"; });
    if (it.suggestion) md += "- A reader gave this exact text (a suggestion: check it like your own): " + it.suggestion + "\n";
    (it.history || []).slice(-3).forEach((h) => { md += "- Round " + h.round + ": " + h.result + (h.why ? ": " + [].concat(h.why).join("; ") : "") + "\n"; });
    md += "\n";
    it.targets.forEach((t) => { const now = pieceOf(u, t.path); md += "Piece `" + t.path + "` (" + t.kind + "), as it stands:\n\n" + E.fence(JSON.stringify(now), "json") + "\n" + contextOf(u, t.path) + "\n\nShape of a replacement: `" + (SHAPES[t.kind] || SHAPES.text) + "`\n\n"; const deps = depsOf(u, t.path); if (deps.length) md += "Exercises on this text, checked again against your change: " + deps.map((d) => "`" + d.path + "`").join(", ") + "\n\n"; });
    if (it.kind === "add") {
      const a = it.add;
      if (a.list === "drills") md += "Add " + a.count + " new drills (and up to " + Math.ceil(a.count / 2) + " spares) on the point **" + a.label + "**, all with `\"g\": " + (a.section - 1) + "` (the grammar section numbered " + (a.section - 1) + " above: " + u.grammar[a.section - 1].h + "). A drill counts only when it drills that point itself (the gap or the options turn on it). Shape: `" + SHAPES.drill + "`\n\n";
      if (a.list === "phrases") md += "Add one phrase that teaches the everyday expression **" + a.expression + "** (the expression itself, or a short sentence built on it), to `phrases` (shape `" + SHAPES.phrase + "`), or as a useful phrase of the transaction (`\"to\": \"pratica.phrases\"`, shape `" + SHAPES.useful + "`)." + (a.formula && a.formula.length ? " Its words " + a.formula.map((w) => "`" + w + "`").join(", ") + " are known only inside this phrase." : "") + "\n\n";
      if (/\.examples$/.test(a.list)) md += "Add the grammar examples the finding asks for to section " + toks(a.list)[1] + " (`\"to\": \"" + a.list + "\"`, one entry each, shape `" + SHAPES.gex + "`), at most 4 in all with the ones there.\n\n";
      if (a.column) md += "Add a column to the table of section " + toks(a.list)[1] + " for the present of **" + a.column + "**: one cell for each row, in the order of the rows (the six persons). Write `\"column\": [six cells]` and `\"verb\": \"" + a.column + "\"`.\n\n";
      if (a.rows) md += "Add rows to the table of section " + toks(a.list)[1] + " so that it shows " + a.rows.map((f) => "`" + f + "`").join(", ") + ": " + a.what + ". Each row has as many cells as the table's rows, in the same order of columns. Write `\"rows\": [[cells], ...]`.\n\n";
    }
    if (it.kind === "restore") {
      md += "Restore, word for word, " + it.finding[0].problem.replace(/^restore /, "") + ". The text to restore (" + it.restore.from + "):\n\n" + E.fence(JSON.stringify(it.restore.piece, null, 1), "json") + "\n" + (it.restore.spec ? "What the specification says:\n\n" + it.restore.spec.split("\n").map((l) => "> " + l).join("\n") + "\n\n" : "") +
        "Copy every line and its English exactly; change only what the specification names as edited and what contradicts the cast sheet (say which lines in `changed`, each with its reason). The current piece is replaced whole" + (it.restore.questions && it.restore.questions.length ? "; the kept questions of the restored text come back with it (they are solved again), the exercises on the replaced text are dropped" : "") + ".\n\n";
    }
  }
  md += "## Known words (headwords up to this unit)\n\n" + S.ids.slice(0, S.ids.indexOf(id) + 1).map((x) => I.unitWords(Lg, x).map((w) => w.it).join(", ")).join("\n") + "\n\n";
  md += "## Output format\n\n" + E.fence(JSON.stringify({ unit: id, changes: [
    { id: "<item id>", action: "replace", path: "<the piece's path>", new: "<the new piece, in its shape>", why: "<one line>" },
    { id: "<item id>", action: "drop", path: "<the piece's path>", why: "<one line>" },
    { id: "<item id of a candidate>", action: "keep", why: "<why it is right as it is>" },
    { id: "<item id>", action: "add", to: "drills | phrases | pratica.phrases | grammar[N].table", new: "<one new piece; one entry per piece>", why: "" },
    { id: "<item id of a table column>", action: "add", to: "grammar[N].table", column: ["<cell for row 1>", "..."], verb: "<infinitive>" },
    { id: "<item id of table rows>", action: "add", to: "grammar[N].table", rows: [["<cell>", "<cell>"]] },
    { id: "<item id>", action: "restore", path: "<the piece's path>", new: "<the restored piece>", changed: [{ line: 0, why: "<the specification's edit or the cast sheet>" }] }] }, null, 1), "json") + "\n\nOne entry per change: an item with three pieces to replace has three entries. Every open item gets at least one entry. `keep` only for a candidate, or for a note you judge wrong (say why).\n";
  I.packetOf(me, md);
  E.write(S.P("fix", id + ".r" + r + ".asked.json"), { ids: open.map((x) => x.id), auto: W.items.filter((x) => x.status === "open" && x.auto).map((x) => x.id), sig: L.hash(JSON.stringify(u)) });
  NOTE(id + ": fix writer packet " + E.rel(me) + " (" + open.length + " items); the answer goes to " + E.rel(out));
}

/* ------------------------------------------------------------ import: the gate */
const SAME_KEYS = { drill: ["q", "a", "options", "en", "g"], question: ["q", "options", "a"] };
function shapeOk(kind, v, old) {
  if (kind === "vocab") return Array.isArray(v) && v.length === 4 && v.every(isS) && v[0] === old[0] ? null : "a vocabulary entry is [the same headword, English, example, translation]";
  if (kind === "phrase" || kind === "gex") return Array.isArray(v) && v.length === 2 && v.every(isS) ? null : "[Italian, English]";
  if (kind === "useful") return Array.isArray(v) && v.length === 3 && v.every(isS) ? null : "[function, Italian, English]";
  if (kind === "line") return Array.isArray(v) && v.length === 3 && v.every(isS) && v[0] === old[0] ? null : "[the same speaker, Italian, English]";
  if (kind === "gbody" || kind === "model" || kind === "starter" || kind === "setting") return isS(v) && !/<[a-z]/i.test(v) ? null : "plain text";
  if (kind === "text") return v && typeof v === "object" && !Array.isArray(v) && !DEPKEYS.some((k) => v[k] !== undefined) ? (Object.keys(old).every((k) => v[k] !== undefined) ? null : "every part the text has now (" + Object.keys(old).join(", ") + ")") : "the whole text as an object, without tf, questions, order or fields";
  return null;
}
// the Italian of a piece, sentence by sentence (for the word check and repeats)
function italianOf(kind, v) {
  if (kind === "vocab") return L.sentencesOf(v[2]);
  if (kind === "phrase" || kind === "gex") return L.sentencesOf(v[0]);
  if (kind === "useful" || kind === "line") return L.sentencesOf(v[1]);
  if (kind === "model" || kind === "starter") return L.sentencesOf(v);
  return [];
}
function importStep(id) {
  const r = R(), W = work(id), u0 = stagedU(id), f = S.P("raw", "fix", id + ".r" + r + ".json"), askF = S.P("fix", id + ".r" + r + ".asked.json");
  const asked = exists(askF) ? readJ(askF) : stop("run fix prepare " + id + " --round " + r + " first");
  const x = asked.ids.length ? readJ(f, "the fix writer's answer") : { unit: id, changes: [] };
  if (!x || x.unit !== id || !Array.isArray(x.changes)) stop(E.rel(f) + ": want { \"unit\": \"" + id + "\", \"changes\": [...] }");
  const Lg = I.ledgerOf(S), K = I.keptOf(S, id), lex = I.textLex(S, Lg, id), said = I.saidBefore(S, id, K.sentences, null), KC = I.countsOf(S, id);
  const itemOf = new Map(W.items.map((y) => [y.id, y])), gated = [], dropped = [], seen = new Set();
  const refuse = (c, why) => dropped.push({ change: c, why: [].concat(why) });
  // the automatic items: tables taken from targets.json, kept drills restored word for word
  const auto = asked.auto.map((i) => itemOf.get(i)).filter((y) => y && y.status === "open");
  auto.forEach((it) => {
    if (it.kind === "sync") { const g = it.sync.section, s = I.sectionsOf(S, id)[g]; gated.push({ id: it.id, seq: gated.length, action: "sync", path: "grammar[" + g + "].table", kind: "table", old: pieceOf(u0, "grammar[" + g + "].table"), new: { table: s.table, tcols: s.tcols }, read: false }); }
    if (it.kind === "restore" && it.restore.drills) it.restore.drills.forEach((d) => gated.push({ id: it.id, seq: gated.length, action: "add", to: "drills", kind: "drill", new: d, kept: true }));
  });
  // the writer's changes, each through the gate of its kind
  for (const c of x.changes) {
    const it = c && itemOf.get(c.id);
    if (!it || asked.ids.indexOf(c.id) < 0) { refuse(c, "not an item of this round's packet"); continue; }
    if (["replace", "drop", "keep", "add", "restore"].indexOf(c.action) < 0) { refuse(c, "action must be replace, drop, keep, add or restore"); continue; }
    if (c.action === "keep") { if (!it.candidate && it.severity !== "note") refuse(c, "keep is only for a candidate or a note"); else gated.push({ id: it.id, seq: gated.length, action: "keep", why: c.why }); continue; }
    if (c.action === "add") { const g = gateAdd(id, u0, it, c, lex, said); if (g.why) refuse(c, g.why); else gated.push(Object.assign({ id: it.id, seq: gated.length, action: "add" }, g.ok)); continue; }
    const p = piecePath(c.path || "") || "";
    const allowed = new Set(it.targets.map((t) => t.path).concat(it.targets.flatMap((t) => depsOf(u0, t.path).map((d) => d.path))));
    if (!allowed.has(p) && !(it.finding.some((ff) => PASSIM.test(String(ff.where || ""))) && getAt(u0, p) !== undefined)) { refuse(c, "path " + JSON.stringify(c.path) + " is not one of this item's pieces"); continue; }
    if (seen.has(p)) { refuse(c, "a second change of " + p + " in this round"); continue; }
    seen.add(p);
    const kind = kindOf(p), old = pieceOf(u0, p);
    if (c.action === "drop") { if (["drill", "phrase", "tf", "question", "order", "task", "gex", "useful", "vocab"].indexOf(kind) < 0 || kind === "vocab") { refuse(c, "a " + kind + " cannot be dropped: replace it"); continue; } gated.push({ id: it.id, seq: gated.length, action: "drop", path: p, kind, old }); continue; }
    if (c.action === "restore" && it.kind !== "restore") { refuse(c, "restore is only for a restore item"); continue; }
    const v = c.new, bad = shapeOk(kind, v, old);
    if (bad) { refuse(c, "shape: " + bad); continue; }
    if (same(v, old) && c.action !== "restore") { refuse(c, "the same as now"); continue; }
    const why = gateOne(id, u0, kind, p, v, old, lex, said, KC, it, c);
    if (why.length) { refuse(c, why); continue; }
    gated.push({ id: it.id, seq: gated.length, action: c.action, path: p, kind, old, new: v, changed: c.changed });
  }
  // the practice items among them (drills, true or false, questions, order runs, tasks, a form's fields): the practice gate,
  // on the unit as the changes leave it
  // the unit the practice gate compares against: every change but the drills, and without the drills being replaced
  const after = applyAll(u0, gated.filter((g) => g.action !== "keep" && g.kind !== "drill").concat(gated.filter((g) => g.kind === "drill" && g.path).map((g) => ({ action: "drop", path: g.path }))));
  const P = { drills: [], tf: {}, questions: {}, order: {}, tasks: [], forms: {} }, back = [];
  gated.forEach((g) => {
    const k = g.kind; if (g.action === "drop" || g.action === "keep" || g.action === "sync") return;
    const put = (list, key, v) => { if (key) (P[list][key] = P[list][key] || []).push(v); else P[list].push(v); back.push([g, list, key]); };
    if (k === "drill") { const d = clone(g.new); if (!d.why) d.why = Object.fromEntries((d.options || []).filter((o) => o !== d.a).map((o) => [o, g.kept ? "kept" : "?"])); if (d.g === undefined && g.kept) delete d.g; put("drills", null, d); }
    else if (k === "tf") put("tf", keyOfHolder(holderPath(g.path)), g.new);
    else if (k === "question") put("questions", keyOfHolder(holderPath(g.path)), g.new);
    else if (k === "order") put("order", keyOfHolder(holderPath(g.path)), g.new);
    else if (k === "task") put("tasks", null, g.new);
    else if (k === "form") P.forms[keyOfHolder(holderPath(g.path))] = g.new, back.push([g, "forms", keyOfHolder(holderPath(g.path))]);
  });
  if (back.length) {
    const was = S.staged; S.staged = withUnit(S.staged, after);
    let res; try { res = I.practiceGate(S, id, P, r, after, { prefix: "fix." + id + ".r" + r + ".", others: new Map() }); } finally { S.staged = was; }
    // practiceGate numbers by kind: d01.., t01.., q01.., o01.., k01.., f01..
    const cnt = { drills: 0, tf: 0, questions: 0, order: 0, tasks: 0, forms: 0 }, letter = { drills: "d", tf: "t", questions: "q", order: "o", tasks: "k", forms: "f" };
    const order = []; ["drills"].forEach((l) => back.filter((b) => b[1] === l).forEach((b) => order.push(b)));
    for (const l of ["tf", "questions", "order"]) Object.keys(P[l]).forEach((key) => back.filter((b) => b[1] === l && b[2] === key).forEach((b) => order.push(b)));
    back.filter((b) => b[1] === "tasks").forEach((b) => order.push(b)); Object.keys(P.forms).forEach((key) => back.filter((b) => b[1] === "forms" && b[2] === key).forEach((b) => order.push(b)));
    const idOf = (b) => "fix." + id + ".r" + r + "." + letter[b[1]] + pad(++cnt[b[1]]);
    const pass = new Map(res.passed.map((y) => [y.id, y])), drop = new Map(res.dropped.filter((y) => y.kind !== "note").map((y) => [y.id, y]));
    order.forEach((b) => { const pid = idOf(b), g = b[0]; if (drop.has(pid)) { g.refused = [].concat(drop.get(pid).why); } else if (pass.has(pid)) { g.gatedItem = pass.get(pid).item; } });
    // a drill on a named point must be on it; a kept drill keeps no `why`
    gated.forEach((g) => { if (g.kind === "drill" && g.point && !g.refused && !COV.onPoint(g.gatedItem || g.new, g.point)) g.refused = ["not on the point \"" + g.point.label + "\" (its rule: " + JSON.stringify(Object.assign({}, g.point, { id: undefined, unit: undefined, label: undefined })) + ")"]; });
  }
  // decision (c): a restored piece wins over the new pieces of its unit it clashes with; those go on the list to replace
  gated.filter((g) => g.kept && g.refused).forEach((g) => {
    const clash = g.refused.map((w) => { const m = /(?:near-copy of|already in the level \()(?:\s*)([a-z]\d-\d\d) (vocab|phrase|drill|dialogue line|example)s? ?(\d+)?\)?(?:: (.*?)(?: \(build new|$))?/.exec(w); return m && m[1] === id ? m : null; });
    if (!clash.every(Boolean)) return;
    g.refused = null;
    clash.forEach((m) => {
      const paths = m[2] === "vocab" && m[3] !== undefined ? ["vocab[" + m[3] + "]"] : m[4] ? findQuote(u0, m[4]).slice(0, 3) : [];
      paths.filter((p) => !(kindOf(p) === "vocab" && keptEntry(getAt(u0, p)))).forEach((p) => { const key = "clash:" + p; if (W.items.some((y) => y.key === key)) return; W.items.push({ id: id + ".w" + pad(W.items.length + 1), key, from: "decision (c), at fix import round " + r, kind: "replace", severity: "must", cheap: true, status: "open",
        finding: [{ kind: "decision", problem: "decision (c): a restored drill (\"" + g.new.q.replace("___", g.new.a) + "\") is the same or nearly the same sentence; the restored drill stays, so write a new sentence here" }], targets: [{ path: p, kind: kindOf(p), old: pieceOf(u0, p) }], history: [] }); });
    });
  });
  gated.filter((g) => g.refused).forEach((g) => refuse(g, g.refused));
  let ok = gated.filter((g) => !g.refused);
  // validate.js: a change may not add a problem; the culprits are found one by one
  const added = I.newProblems(S, S.staged, withUnit(S.staged, applyAll(u0, ok.filter((g) => g.action !== "keep"))));
  if (added.length) ok = ok.filter((g) => { if (g.action === "keep") return true; const a = I.newProblems(S, S.staged, withUnit(S.staged, applyAll(u0, [g]))); if (a.length) { refuse(g, "validate.js --full: " + a.join("; ")); return false; } return true; });
  // what each change hangs on: the exercises on a changed text, solved again against it
  const finalU = applyAll(u0, ok.filter((g) => g.action !== "keep"));
  ok.forEach((g) => {
    if (g.action === "restore" && (kindOf(g.path) === "text")) { const it = itemOf.get(g.id); g.deps = ((it.restore && it.restore.questions) || []).map((q, j) => ({ path: g.path + ".questions[" + j + "]", kind: "question", text: keyOfHolder(g.path), item: q, restored: true })); return; }
    if (g.kind === "line" || g.kind === "text") g.deps = depsOf(finalU, g.path).filter((d) => !ok.some((o) => o.path === d.path));
  });
  E.write(S.P("fix", id + ".r" + r + ".gated.json"), { unit: id, round: r, sig: L.hash(JSON.stringify(u0)), changes: ok.map((g) => { const y = Object.assign({}, g); delete y.refused; if (g.gatedItem) { y.new = g.gatedItem; delete y.gatedItem; } return y; }) });
  E.write(S.P("log", "fix-" + id + ".r" + r + ".json"), dropped);
  dropped.forEach((d) => { const it = itemOf.get(d.change && d.change.id); if (it) { it.history = (it.history || []).concat([{ round: r, result: "refused at the gate", why: d.why, path: d.change.path }]); } });
  saveWork(W);
  NOTE(id + " fix round " + r + ": " + ok.length + " changes through the gate (" + ["replace", "restore", "add", "drop", "keep", "sync"].map((a) => a + " " + ok.filter((g) => g.action === a).length).join(", ") + "), " + dropped.length + " refused (" + E.rel(S.P("log", "fix-" + id + ".r" + r + ".json")) + ")");
  dropped.slice(0, 12).forEach((d) => NOTE("  refused " + (d.change.id || "?") + " " + (d.change.path || d.change.to || "") + ": " + d.why.join("; ").slice(0, 300)));
}
function withUnit(mod, u) { const m = clone(mod); m.units = m.units.map((y) => (y.id === u.id ? u : y)); return m; }
// the gate of one replaced piece: shape done; known words, repeats, originality, lengths, kept entries, restores
function gateOne(id, u0, kind, p, v, old, lex, said, KC, it, c) {
  const why = [], base = clone(u0); delAt(base, p); const here = new Set(I.sentencesOfUnit(base).map(norm));
  const words = (ss, formula) => { const un = uniq(ss.flatMap((s) => I.unknownIn(lex, s))).filter((w) => !(formula || []).includes(w)); if (un.length) why.push("words not known by this unit: " + un.map((w) => w + ("")).join(", ")); };
  const repeat = (ss, min) => ss.forEach((s) => { const k = norm(s); if (k.split(" ").length >= (min || 1) && said.has(k)) why.push("already in the course (" + said.get(k) + "): " + s); else if (here.has(k) && k.split(" ").length >= 3) why.push("already in this unit: " + s); });
  const orig = (t) => { const o = I.originality(S, t); if (o) why.push(o); };
  if (/[‘’“”]/.test(JSON.stringify(v))) why.push("curly quotes");
  if (["vocab", "phrase", "gex", "useful", "line", "model", "starter"].indexOf(kind) >= 0) {
    const ss = italianOf(kind, v); words(ss); repeat(ss, kind === "line" || kind === "model" ? 5 : 1); orig(ss.join(" "));
    if (kind === "phrase") { const k = wc(v[0]); if (k < 3 || k > 9) why.push("a phrase has 3-9 words"); if (!/[.!?]$/.test(v[0].trim())) why.push("a phrase ends with . ! or ?"); if (L.ODD.test(v[0])) why.push("digits, slashes, brackets, quotes or ... keep a phrase out of the rounds"); if (/\((?:in)?formal\)|\(plural\)/.test(v[1])) why.push("a phrase carries no hint"); }
    if (kind === "line" && I.phoneLines({ lines: [v] }).length) why.push(I.PHONE_RULE);
    if ((kind === "line" || kind === "useful") && DIGIT_SPOKEN.test(kind === "line" ? v[1] : v[1])) why.push("decision (f): a price or a time in a spoken line is written in words");
    if (kind === "line" && SPELL_CAPS.test(v[1])) why.push("decision (e): spelling aloud is written as letter names in words");
    if (kind === "vocab" && keptEntry(old)) why.push("a kept vocabulary entry (today's course, word for word) is never patched (README: kept material)");
  }
  if (kind === "gbody" && /[‘’“”]/.test(v)) why.push("straight quotes");
  if (kind === "text") {
    const h = holderPath(p), tk = h.replace(/\[\d+\]$/, "");
    const ss = I.textSentences(tk === "realia" ? "realia" : tk === "listen" ? "listen" : tk, v);
    if (tk === "dialogue") { if (!Array.isArray(v.lines) || v.lines.length < KC.dlines[0] || v.lines.length > KC.dlines[1] || !v.lines.every((l) => Array.isArray(l) && l.length === 3 && l.every(isS))) why.push(KC.dlines.join("-") + " lines of [speaker, Italian, English]"); if (!same(uniq((v.lines || []).map((l) => l[0])).sort(), Object.keys(old.cast || {}).sort()) || !same(v.cast, old.cast)) why.push("the same two speakers and cast " + JSON.stringify(old.cast)); I.phoneLines(v).forEach((j) => why.push("line " + j + ": " + I.PHONE_RULE)); }
    if (tk === "pratica") { V.checkPractice({ pratica: v, realia: [{ type: "notice", title: "x", lines: ["x"], tf: [] }] }, (m) => { if (!/realia|tf must/.test(m)) why.push(m); }); if (v.title !== old.title || !same(v.cast, old.cast) || v.learner !== old.learner) why.push("the same title, cast and learner"); }
    if (tk === "reading") { const k = wc(v.text); if (k < KC.readingWords[0] || k > KC.readingWords[1]) why.push(k + " words, want " + KC.readingWords.join("-")); const e = I.enShapeProblem("reading", v); if (e) why.push(e); }
    if (tk === "realia") { if (v.type !== old.type) why.push("type must stay " + old.type); V.checkPractice({ realia: [v] }, (m) => { if (!/needs tf or questions|fields must be 3-12/.test(m)) why.push(m); }); const e = I.enShapeProblem("realia", v); if (e) why.push(e); }
    if (tk === "listen") { if (v.kind !== old.kind || v.voice !== old.voice) why.push("kind and voice stay"); V.checkPractice({ listen: [v] }, (q) => { if (!/needs tf or questions/.test(q)) why.push(q); }); const k = wc(v.text); if (k < KC.listenWords[0] || k > KC.listenWords[1]) why.push(k + " words, want " + KC.listenWords.join("-")); const e = I.enShapeProblem("listen", v); if (e) why.push(e); }
    if (tk === "dialogue" || tk === "pratica") (v.lines || []).forEach((l, j) => { if (DIGIT_SPOKEN.test(l[1])) why.push("line " + j + ": decision (f): a price or a time in a spoken line is written in words"); if (SPELL_CAPS.test(l[1])) why.push("line " + j + ": decision (e): spelling aloud as letter names in words"); });
    if (tk === "listen" && (DIGIT_SPOKEN.test(v.text) || SPELL_CAPS.test(v.text))) why.push("decisions (e), (f): a monologue says prices, times and spellings in words");
    if (c.action !== "restore") { words(ss, tk === "pratica" ? I.formulaOf(lex, v) : []); repeat(ss, 5); orig(ss.join(" ")); }
  }
  if (c.action === "restore") why.push(...restoreProblems(it, p, v, c));
  return uniq(why);
}
// a vocabulary entry kept word for word from today's course
const keptEntry = (e) => Array.isArray(e) && Object.values(S.old || {}).some((m) => m.units.some((u) => (u.vocab || []).some((x) => same(x, e))));
// a restored text: every line (or sentence) of the source exactly, but the lines named in `changed`, each with its reason
function restoreProblems(it, p, v, c) {
  const src = it.restore && it.restore.piece, why = [], ch = new Map((Array.isArray(c.changed) ? c.changed : []).map((y) => [Number(y && y.line), y && y.why]));
  if (!src) return ["no source to restore"];
  if ([...ch.values()].some((w) => !isS(w))) why.push("each changed line needs its reason (`changed`: [{ line, why }])");
  if (src.lines) {
    if (!Array.isArray(v.lines)) return ["the restored dialogue has lines"];
    if (v.lines.length !== src.lines.length && !ch.size) why.push("as many lines as the source (" + src.lines.length + ")");
    src.lines.forEach((l, j) => { if (ch.has(j)) return; const n = v.lines[j]; if (!n || n[1] !== l[1] || n[2] !== l[2]) why.push("line " + j + " is not the source's word for word (or list it in `changed`)"); });
    if (ch.size > Math.max(3, Math.ceil(src.lines.length / 3))) why.push("too many lines changed for a restored text (" + ch.size + ")");
  } else if (src.text) {
    const all = qnorm([v.title].concat(v.lines || [], v.rows ? v.rows.map((x) => [].concat(x).join(" ")) : [], v.text || "").join(" \n "));
    L.sentencesOf(src.text).concat([src.title]).forEach((s, j) => { if (!all.includes(qnorm(s)) && !ch.has(j)) why.push("the source's sentence is not there word for word: " + s); });
  }
  return why;
}
// an addition: drills on a point, a required phrase, table rows or a column
function gateAdd(id, u0, it, c, lex, said) {
  const a = it.add; if (it.kind !== "add" || !a) return { why: "this item asks for no addition" };
  const to = c.to === "pratica.phrases" && a.list === "phrases" ? "pratica.phrases" : c.to;
  if (to !== a.list && !(to === "pratica.phrases" && a.list === "phrases")) return { why: "add to " + a.list };
  if (a.list === "drills") { const d = c.new; if (!d || typeof d !== "object" || !isS(d.q)) return { why: "a drill object" }; if (d.g !== a.section - 1) return { why: "g must be " + (a.section - 1) + " (the point's section)" }; const P = ((S.targets.points || {}).list || []).find((x) => x.id === a.point); return { ok: { to, kind: "drill", new: d, point: P } }; }
  if (a.list === "phrases") {
    const v = c.new, kind = to === "pratica.phrases" ? "useful" : "phrase", bad = shapeOk(kind, v); if (bad) return { why: "shape: " + bad };
    const it2 = kind === "useful" ? v[1] : v[0], re = COV.phraseRe({ it: a.expression, match: a.match });
    if (!re.test(a.match ? it2 : L.norm(it2))) return { why: "the phrase does not contain the expression \"" + a.expression + "\"" };
    const why = gateOne(id, u0, kind, kind === "useful" ? "pratica.phrases[999]" : "phrases[999]", v, null, Object.assign({}, lex, { isKnown: lex.isKnown }), said, I.countsOf(S, id), it, c).filter((w) => !(/words not known/.test(w) && w.split(": ")[1].split(", ").every((x) => (a.formula || []).includes(x))));
    return why.length ? { why } : { ok: { to, kind, new: v, read: true } };
  }
  if (/^grammar\[\d+\]\.examples$/.test(a.list)) {
    const v = c.new, bad = shapeOk("gex", v); if (bad) return { why: "shape: " + bad };
    const why = gateOne(id, u0, "gex", a.list + "[999]", v, null, lex, said, I.countsOf(S, id), it, c);
    return why.length ? { why } : { ok: { to, kind: "gex", new: v } };
  }
  if (/^grammar\[\d+\]\.table$/.test(a.list)) {
    const g = toks(a.list)[1], tb = u0.grammar[g].table, tc = u0.grammar[g].tcols;
    if (a.column) { const col = c.column; if (!Array.isArray(col) || col.length !== tb.length || !col.every(isS)) return { why: "column: one cell for each of the " + tb.length + " rows" }; if (tb[0].length >= 4) return { why: "the table has 4 cells a row already" }; if (c.verb !== a.column) return { why: "verb must be " + a.column }; const miss = a.forms.filter((f) => !col.some((x) => x.split(/\s*\/\s*/).includes(f))); if (miss.length) return { why: "the column lacks " + miss.join(", ") }; return { ok: { to, kind: "table", column: col, verb: c.verb, read: true } }; }
    if (a.rows) { const rows = c.rows; if (!Array.isArray(rows) || !rows.length || rows.length > 4 || !rows.every((x) => Array.isArray(x) && x.length === tb[0].length && x.every(isS))) return { why: "rows: 1-4 rows of " + tb[0].length + " cells" }; const cells = rows.flat().join(" ").replace(/[!?]/g, " ").split(/\s+/), miss = a.rows.filter((f) => cells.indexOf(f) < 0); if (miss.length) return { why: "the rows lack " + miss.join(", ") }; return { ok: { to, kind: "table", rows, tcols: tc, read: true } }; }
  }
  return { why: "nothing to add" };
}
// a unit with the changes applied: replacements and restores in place, additions appended, drops last (highest index first)
function applyAll(u0, changes) {
  const u = clone(u0);
  changes.filter((g) => g.action === "replace" || g.action === "restore").forEach((g) => {
    if (kindOf(g.path) === "text") { const cur = getAt(u, g.path) || {}, keep = {}; DEPKEYS.forEach((k) => { if (cur[k] !== undefined) keep[k] = cur[k]; }); if (g.action === "restore") { delete keep.tf; delete keep.questions; delete keep.order; if (g.deps) keep.questions = g.deps.map((d) => d.item); } setAt(u, g.path, Object.assign({}, g.new, keep)); }
    else { const v = clone(g.new); if (g.kind === "drill" && v && typeof v === "object") delete v.why; setAt(u, g.path, v); }
  });
  changes.filter((g) => g.action === "sync").forEach((g) => { const gg = getAt(u, g.path.replace(/\.table$/, "")); gg.table = clone(g.new.table); gg.tcols = clone(g.new.tcols); });
  changes.filter((g) => g.action === "add").forEach((g) => {
    if (g.kind === "drill") { const d = clone(g.new); delete d.why; u.drills = (u.drills || []).concat([d]); }
    else if (g.kind === "phrase") u.phrases = (u.phrases || []).concat([clone(g.new)]);
    else if (g.kind === "useful") u.pratica.phrases = u.pratica.phrases.concat([clone(g.new)]);
    else if (g.kind === "gex") { const gg = getAt(u, g.to.replace(/\.examples$/, "")); gg.examples = (gg.examples || []).concat([clone(g.new)]); }
    else if (g.kind === "table") { const gg = getAt(u, g.to.replace(/\.table$/, "")); if (g.column) { gg.table = gg.table.map((row, j) => row.concat([g.column[j]])); gg.tcols = Array.isArray(gg.tcols) ? gg.tcols.map((t) => t + "i") : gg.tcols + "i"; if (gg.verb) gg.verb = gg.verb.concat([g.verb]); } else { const n = gg.table.length; gg.table = gg.table.concat(clone(g.rows)); if (Array.isArray(gg.tcols)) gg.tcols = gg.tcols.concat(g.rows.map(() => gg.tcols[n - 1])); } }
  });
  changes.filter((g) => g.action === "drop").sort((a, b) => b.path.localeCompare(a.path, undefined, { numeric: true })).forEach((g) => delAt(u, g.path));
  return u;
}

/* ------------------------------------------------------------ read and solve */
function gatedOf(id, r) { return readJ(S.P("fix", id + ".r" + r + ".gated.json"), "the gated changes of round " + r + " (run fix import " + id + " --round " + r + ")"); }
// read keys: one piece each, shown as the core readers see it
function readPieces(u, G) {
  const out = {};
  G.changes.forEach((g) => {
    if (g.action === "drop" || g.action === "keep" || g.action === "sync" || g.kept) return;
    const k = g.kind, n = "c" + pad(g.seq, 3);
    if (k === "vocab") out["vocab:" + n] = g.new;
    else if (k === "phrase" || k === "gex") out[k + ":" + n] = g.new;
    else if (k === "useful") out["phrase:" + n] = [g.new[1], g.new[2]];
    else if (k === "gbody") { const gi = toks(g.path)[1], gg = u.grammar[gi]; out["gbody:" + n] = { h: gg.h, body: g.new, table: gg.table, examples: gg.examples }; }
    else if (k === "line") { const h = holderPath(g.path), v = getAt(u, h), j = toks(g.path).pop(); out["fixline:" + n] = { context: "a line of a " + (h === "pratica" ? "transaction" : "dialogue") + ", replaced (setting: " + v.setting + "). The text around it, as it now stands:\n\n" + v.lines.map((l, i) => (i === j ? "  >> " : "     ") + l[0] + ": " + l[1]).join("\n") + "\n\nJudge the marked line in its place", who: g.new[0], it: g.new[1], en: g.new[2] }; }
    else if (k === "text") { const tk = holderPath(g.path).replace(/\[\d+\]$/, ""); out[tk + ":" + n] = tk === "listen" ? Object.assign({ kind: (getAt(u, g.path) || {}).kind }, g.new) : g.new; }
    else if (k === "model") out[(g.path.split(".")[0]) + ":" + n] = { prompt: (getAt(u, g.path.split(".")[0]) || {}).prompt, model: g.new };
    else if (k === "starter") out["roleplay:" + n] = { role: u.roleplay.role, starter: g.new };
    else if (k === "table") out["fixtable:" + n] = { context: "rows added to a grammar table (section: " + u.grammar[toks(g.to)[1]].h + "); the table as it now stands is " + JSON.stringify(u.grammar[toks(g.to)[1]].table) + ". Judge every Italian cell (a form must be right for its row)", rows: (g.rows || g.column.map((x) => [x])).map((row) => ({ it: row.join(" | ") })) };
  });
  return out;
}
// solve items: the changed exercises, and every exercise on a changed text
function solveItems(G) {
  const out = [];
  G.changes.forEach((g) => {
    if (g.action === "drop" || g.action === "keep" || g.action === "sync") return;
    const n = "c" + pad(g.seq, 3), k = g.kind, key = g.path && holderPath(g.path) ? keyOfHolder(holderPath(g.path)) : null;
    if (k === "drill") out.push({ id: n, kind: "drill", item: g.new });
    else if (k === "tf" || k === "question" || k === "order") out.push({ id: n, kind: k, text: key, item: g.new });
    else if (k === "task") out.push({ id: n, kind: "task", item: g.new });
    else if (k === "form") out.push({ id: n, kind: "form", text: key, item: g.new });
    (g.deps || []).forEach((d, j) => out.push({ id: n + "d" + pad(j + 1), kind: d.kind, text: d.text, item: d.item }));
  });
  return out;
}
function readPrepareStep(id) {
  const r = R(), G = gatedOf(id, r), u0 = stagedU(id); if (G.sig !== L.hash(JSON.stringify(u0))) stop(id + " changed since fix import of round " + r + ": run fix import " + id + " --round " + r + " again");
  const u = applyAll(u0, G.changes.filter((g) => g.action !== "keep")), name = nameOf(id, r), P = readPieces(u, G), SI = solveItems(G);
  if (Object.keys(P).length) I.readPrepare(S, name, P, "fix round " + r + " of unit " + id); else NOTE(id + ": no text to read this round");
  if (SI.length) { E.write(S.P("practice", name + ".json"), SI); const was = S.staged; S.staged = withUnit(S.staged, u); try { I.solvePackets(S, u, SI, name); } finally { S.staged = was; } } else NOTE(id + ": no exercise to solve this round");
  E.write(S.P("fix", id + ".r" + r + ".read.json"), { read: Object.keys(P), solve: SI.map((x) => x.id) });
}
function readImportStep(id) {
  const r = R(), W = work(id), G = gatedOf(id, r), u0 = stagedU(id), name = nameOf(id, r), RD = readJ(S.P("fix", id + ".r" + r + ".read.json"), "the read packets (run fix read-prepare " + id + " --round " + r + ")");
  if (G.sig !== L.hash(JSON.stringify(u0))) stop(id + " changed since fix import of round " + r + ": run fix import and read-prepare again");
  const u = applyAll(u0, G.changes.filter((g) => g.action !== "keep"));
  let faults = new Map(), solved = { acc: [], dropped: [] };
  if (RD.read.length) { const by = I.readImport(S, name); if (!by) return; faults = by; }
  if (RD.solve.length) { const was = S.staged; S.staged = withUnit(S.staged, u); let res; try { res = I.solveJudge(S, u, solveItems(G), name); } finally { S.staged = was; } if (!res) return; solved = res; }
  const accS = new Map(solved.acc.map((y) => [y.id, y])), dropS = new Map(solved.dropped.map((y) => [y.id, y]));
  const result = { unit: id, round: r, accepted: [], refused: [] }, itemOf = new Map(W.items.map((y) => [y.id, y]));
  G.changes.forEach((g) => {
    const n = "c" + pad(g.seq, 3), why = [];
    const rk = Object.keys(readPieces(u, { changes: [g] })).map((k) => k.replace(/c\d{3}$/, n))[0];
    if (rk && (faults.get(rk) || []).length) why.push("readers: " + faults.get(rk).map((x) => x.rd + " " + x.why + (x.note ? " (" + x.note + ")" : "")).join("; "));
    if (dropS.has(n)) why.push("solvers: " + [].concat(dropS.get(n).why).join("; "));
    const deps = (g.deps || []).map((d, j) => ({ d, id: n + "d" + pad(j + 1) }));
    const depBad = deps.filter((x) => dropS.has(x.id)).map((x) => ({ path: x.d.path, kind: x.d.kind, item: x.d.item, why: [].concat(dropS.get(x.id).why).join("; "), restored: x.d.restored }));
    const y = Object.assign({}, g); if (accS.has(n)) y.new = accS.get(n).item;
    if (g.action === "restore") { y.deps = deps.filter((x) => accS.has(x.id)).map((x) => x.d); if (depBad.length) y.depsDropped = depBad; }
    else if (depBad.length) why.push("exercises on the text no longer hold against it: " + depBad.map((x) => x.path + " (" + x.why + ")").join("; ") + "; send a replacement or a drop for each with this item, or write the text so that they hold");
    if (why.length) result.refused.push({ change: g, why }); else result.accepted.push(y);
  });
  // an item is accepted when every change of it this round is; its refused ones go back to the list with the reasons
  const byItem = new Map(); result.accepted.concat(result.refused.map((x) => Object.assign({}, x.change, { refusedWhy: x.why }))).forEach((g) => byItem.set(g.id, (byItem.get(g.id) || []).concat([g])));
  for (const [iid, list] of byItem) {
    const it = itemOf.get(iid); if (!it) continue;
    const bad = list.filter((g) => g.refusedWhy);
    if (bad.length) it.history = (it.history || []).concat([{ round: r, result: "refused by the readers or solvers", why: bad.flatMap((g) => [(g.path || g.to || "") + ": " + g.refusedWhy.join("; ")]) }]);
    else { it.status = "accepted"; it.accepted = { round: r }; it.history = (it.history || []).concat([{ round: r, result: list.every((g) => g.action === "keep") ? "kept by the writer: " + (list[0].why || "") : "accepted" }]); if (list.every((g) => g.action === "keep")) it.status = "done"; }
  }
  E.write(S.P("fix", id + ".r" + r + ".result.json"), result); saveWork(W);
  NOTE(id + " fix round " + r + ": " + result.accepted.length + " changes accepted, " + result.refused.length + " refused; items accepted " + W.items.filter((y) => y.status === "accepted").length + ", still open " + W.items.filter((y) => y.status === "open").length + " (" + E.rel(S.P("fix", id + ".r" + r + ".result.json")) + "); next: fix merge " + id);
}

/* ------------------------------------------------------------ merge */
function mergeStep(id) {
  return I.withMergeLock(S, () => {
    const W = work(id), recF = S.P("fix", "merged.json"), rec = exists(recF) ? readJ(recF) : {};
    const results = E.listFiles(S.P("fix"), new RegExp("^" + id + "\\.r\\d+\\.result\\.json$")).map((f) => readJ(S.P("fix", f)));
    const itemOf = new Map(W.items.map((y) => [y.id, y]));
    // only the round that accepted the item counts: a change of an earlier round of the same item is superseded
    const todo = results.flatMap((res) => res.accepted.map((g) => Object.assign({ uid: id + ".r" + res.round + ".c" + pad(g.seq, 3), round: res.round }, g))).filter((g) => !rec[g.uid] && itemOf.has(g.id) && itemOf.get(g.id).status === "accepted" && (itemOf.get(g.id).accepted || {}).round === g.round);
    if (!todo.length) { NOTE(id + ": nothing accepted and not merged yet"); return; }
    const mod = I.stagedModule(S), u0 = mod.units.find((y) => y.id === id), log = [], took = [];
    let u = clone(u0);
    // a piece must still be what the change was made against: by its path, or found once elsewhere in its list
    const locate = (g) => {
      if (!g.path || g.action === "add") return g;
      const kind = kindOf(g.path), now = pieceOf(u, g.path);
      if (same(now, g.old)) return g;
      const m = /^(.*)\[(\d+)\]$/.exec(g.path); if (!m) return null;
      const list = getAt(u, m[1]); if (!Array.isArray(list)) return null;
      const hits = list.map((y, j) => (same(kind === "text" ? pieceOf(u, m[1] + "[" + j + "]") : y, g.old) ? j : -1)).filter((j) => j >= 0);
      return hits.length === 1 ? Object.assign({}, g, { path: m[1] + "[" + hits[0] + "]" }) : null;
    };
    const ordered = todo.filter((g) => g.action !== "drop").concat(todo.filter((g) => g.action === "drop").sort((a, b) => b.path.localeCompare(a.path, undefined, { numeric: true })));
    const before = withUnit(mod, u0);
    for (const g0 of ordered) {
      if (g0.action === "keep") { took.push(g0); continue; }
      const g = locate(g0); if (!g) { log.push({ uid: g0.uid, item: g0.id, why: "the piece at " + g0.path + " is no longer what the change was made against (and is not found once elsewhere): asked again" }); continue; }
      const trial = applyAll(u, [g]);
      // the exercises a restore drops, and those it brings back
      const sp = I.stageProblems(withUnit(mod, trial)).filter((m) => m.startsWith(id + ": ")), spWas = I.stageProblems(withUnit(mod, u)).filter((m) => m.startsWith(id + ": "));
      const addedSP = sp.filter((m) => spWas.indexOf(m) < 0), addedV = addedSP.length ? [] : I.newProblems(S, withUnit(mod, u), withUnit(mod, trial));
      if (addedSP.length || addedV.length) { log.push({ uid: g.uid, item: g.id, why: "would add problems: " + addedSP.concat(addedV).join("; ") }); continue; }
      u = trial; took.push(g);
    }
    if (!took.some((g) => g.action !== "keep")) { log.forEach((l) => { NOTE("  not merged " + l.item + ": " + l.why); rec[l.uid] = "not merged"; }); E.write(recF, rec); reopen(W, log); took.forEach((g) => { const it = itemOf.get(g.id); if (it && it.status === "accepted") it.status = "done"; }); saveWork(W); E.write(S.P("log", "fix-merge-" + id + ".json"), log); return; }
    mod.units = mod.units.map((y) => (y.id === id ? u : y));
    I.writeStaged(S, mod, id + ": fix merged (" + took.length + " changes)");
    // tables changed in place: targets.json takes the same table, so specification and staged file agree
    const tchg = took.filter((g) => g.kind === "table" && g.action !== "sync");
    if (tchg.length) { const tf = path.join(S.specs, "targets.json"), T = JSON.parse(fs.readFileSync(tf, "utf8")), su = T.unitList.find((y) => y.id === id);
      tchg.forEach((g) => { const gi = toks(g.to || g.path)[1], gg = u.grammar[gi], sec = su.sections[gi]; sec.table = gg.table; sec.tcols = gg.tcols; if (gg.verb) sec.verb = gg.verb; });
      fs.writeFileSync(tf, JSON.stringify(T, null, 1) + "\n"); NOTE("targets.json: the table of " + tchg.map((g) => id + " s" + (toks(g.to || g.path)[1] + 1)).join(", ") + " updated with the staged one"); }
    took.forEach((g) => { rec[g.uid] = id; }); log.forEach((l) => { rec[l.uid] = "not merged"; }); E.write(recF, rec);
    const done = new Set(took.map((g) => g.id)), failed = new Set(log.map((l) => l.item));
    W.items.forEach((it) => { if (done.has(it.id) && !failed.has(it.id) && it.status === "accepted") { it.status = "done"; it.merged = new Date().toISOString().slice(0, 10); } });
    reopen(W, log);
    // the paths of the items still open: where their pieces are now
    W.items.filter((it) => it.status === "open").forEach((it) => it.targets.forEach((t) => { if (same(pieceOf(u, t.path), t.old)) return; const m = /^(.*)\[(\d+)\]$/.exec(t.path); const list = m && getAt(u, m[1]); if (!Array.isArray(list)) return; const hits = list.map((y, j) => (same(pieceOf(u, m[1] + "[" + j + "]"), t.old) ? j : -1)).filter((j) => j >= 0); if (hits.length === 1) t.path = m[1] + "[" + hits[0] + "]"; }));
    saveWork(W); E.write(S.P("log", "fix-merge-" + id + ".json"), log);
    void before;
    NOTE(id + ": merged " + took.length + " changes; " + log.length + " not merged (" + E.rel(S.P("log", "fix-merge-" + id + ".json")) + "); items open " + W.items.filter((y) => y.status === "open").length + ", done " + W.items.filter((y) => y.status === "done").length);
  });
}
function reopen(W, log) { const it = new Map(W.items.map((y) => [y.id, y])); log.forEach((l) => { const y = it.get(l.item); if (y) { y.status = "open"; y.history = (y.history || []).concat([{ round: "merge", result: "not merged", why: l.why }]); } }); }

/* ------------------------------------------------------------ the cast check */
function castStep() {
  const f = path.join(S.specs, "cast.json"); if (!exists(f)) stop("no " + E.rel(f));
  const list = CAST.castCheck(S.staged, CAST.loadCast(f)), by = {};
  list.forEach((c) => { (by[c.unit] = by[c.unit] || []).push(c); });
  Object.entries(by).forEach(([id, l]) => { NOTE(id + ": " + l.length); l.forEach((c) => NOTE("  " + c.path + " [" + c.rule + "] " + c.quote + "  -- " + c.detail)); });
  NOTE("cast check: " + list.length + " candidates (heuristic: each goes to its unit's fix worklist as a candidate for the writer to judge)");
}

module.exports = function fixStep(S0, step, sub, unit, I0, E0) {
  S = S0; I = I0; E = E0;
  if (step === "cast") return castStep();
  const units = () => { const o = E.opt("--units"); const l = o ? String(o).split(",").map((x) => x.trim()) : S.ids; l.forEach((x) => { if (!S.T(x)) stop("unknown unit " + x); }); return l; };
  const one = () => { if (!S.T(unit)) stop("give a unit: fix " + sub + " <unit>"); return unit; };
  if (sub === "build") return buildStep(units());
  if (sub === "prepare") return prepareStep(one());
  if (sub === "import") return importStep(one());
  if (sub === "read-prepare") return readPrepareStep(one());
  if (sub === "read-import") return readImportStep(one());
  if (sub === "merge") return mergeStep(one());
  stop("fix build | prepare | import | read-prepare | read-import | merge <unit> [--round N]");
};
module.exports._internals = { parseWhere, piecePath, kindOf, depsOf, applyAll, getAt, findQuote };
