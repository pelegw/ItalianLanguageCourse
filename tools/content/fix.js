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
     node tools/content/run.js unitread prepare <unit>   (same options) [--round N]: the whole-unit read's packet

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
const wc = (t) => String(t || "").trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length; // a lone dash is no word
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
  [/\.order\[\d+\]$/, "order"], [/^realia\[\d+\]\.fields$/, "form"], [/^tasks\[\d+\]$/, "task"], [/^(writing|writing2|speaking)\.model$/, "model"], [/^roleplay\.starter$/, "starter"],
  // the English instructions of a task: the role-play's scenario and role, a writing or speaking task's prompt (no Italian)
  [/^roleplay\.(scenario|role)$/, "scenario"], [/^(writing|writing2|speaking)\.prompt$/, "prompt"], [/^speaking\.points$/, "points"]];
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
  if ((m = /^(writing2?|speaking)\.prompt$/.exec(p))) return m[1] + ".prompt";
  if ((m = /^speaking\.points(\[\d+\])?$/.exec(p))) return "speaking.points";
  if ((m = /^(writing2?|speaking)(\.model)?$/.exec(p))) return m[1] + ".model";
  if ((m = /^roleplay\.(scenario|role)$/.exec(p))) return "roleplay." + m[1];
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
  // a bare bracket after a named list takes the list's name: "drills[51] (and [47]-[50])", "drills[44] vs [42]"
  for (let k = 0; k < 10; k++) w = w.replace(/\b((?:drills|vocab|phrases|tasks|lines|tf|questions|examples|fields|order)\[\d+\][^\[\]]*?(?:\(and|\band|\bvs\.?|,|;)\s*)\[(\d+)\]/gi, (m, pre, n) => { const name = /^([a-z]+)/i.exec(pre)[1]; return pre + name + "[" + n + "]"; });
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
// item ids are never reused: a new id is past every number the worklist ever gave (`lastId`, the `ids` record of key ->
// id, and the items now on it); the record keeps a finding's id while its item is off the list, so it gets it back
const idNum = (x) => Number((/\.w(\d+)$/.exec(x || "") || [])[1] || 0);
const topId = (W) => Math.max(0, Number(W.lastId) || 0, ...Object.values(W.ids || {}).map(idNum), ...(W.items || []).map((y) => idNum(y.id)));
const nextId = (W) => { const n = topId(W) + 1; W.lastId = n; const id = W.unit + ".w" + pad(n); return id; };
const nameOf = (id, r) => "fix-" + id + ".r" + r;
function work(id) { const f = workFile(id); if (!exists(f)) stop("no worklist for " + id + ": run fix build first"); return readJ(f); }
function saveWork(W) { E.write(workFile(W.unit), W); }
const stagedU = (id) => { const u = S.staged && S.staged.units.find((y) => y.id === id); if (!u) stop(id + " is not staged"); return u; };

/* ------------------------------------------------------------ quoted texts: what a finding names, and whether it is still there */
// the quoted texts of a finding: its quote cut at " / ", "; ", " vs ", newlines and "...", each without outer quotes and
// a trailing note in brackets ("(tedeschi)", "(false)"); a quote written as JSON gives its strings. Under 12 characters a
// piece is too short to name anything.
function quoteFrags(f) {
  if (!f || !isS(f.quote)) return [];
  let parts = null;
  // a quoted line ["Speaker", "Italian", "English"]: the speaker's name is no quoted text (it is on every line of the speaker)
  if (/^\s*\[/.test(f.quote)) { try { const j = JSON.parse(f.quote); if (Array.isArray(j)) parts = (j.length >= 2 && j.length <= 3 && j.every(isS) && /^\p{Lu}[\p{L}' ]*$/u.test(j[0]) && j[0].split(" ").length <= 2 ? j.slice(1) : j.flat(4)).filter(isS); } catch (e) { parts = null; } }
  parts = parts || f.quote.split(/ \/ |; | vs |\n|\.\.\.|…/);
  return uniq(parts.map((s) => String(s).trim().replace(/^['"“‘]+|['"”’]+$/g, "").replace(/\s*\((?:true|false|[^()]{1,40})\)\s*$/i, "").replace(/^['"“‘]+|['"”’]+$/g, "").trim()).filter((s) => s.length >= 12));
}
// exact comparison of quoted text: case kept; only Unicode form, curly quotes and runs of spaces are evened out
const xnorm = (s) => String(s == null ? "" : s).normalize("NFC").replace(/[‘’`´]/g, "'").replace(/[“”«»]/g, "\"").replace(/\s+/g, " ").trim();
// every string of a unit with the path of its piece (any field: Italian, English, settings, labels), and each drill's
// completed sentence (a reader may quote it filled in)
function allStrings(u) {
  const out = [], walk = (x, p) => { if (typeof x === "string") out.push([p, x]); else if (Array.isArray(x)) x.forEach((y, j) => walk(y, p + "[" + j + "]")); else if (x && typeof x === "object") Object.keys(x).forEach((k) => walk(x[k], p ? p + "." + k : k)); };
  walk(u, "");
  (u.drills || []).forEach((d, j) => { if (d && isS(d.q) && isS(d.a)) out.push(["drills[" + j + "]", d.q.replace("___", d.a)]); });
  return out;
}
// where a quoted text is in a unit now: the piece paths (empty: it is gone)
function whereQuoted(u, frag, all) { const n = xnorm(frag); return uniq((all || allStrings(u)).filter(([, s]) => xnorm(s).includes(n)).map(([p]) => piecePath(p) || p)); }
// a quoted text two readers found no longer a fault (the writer's `resolved`, per quote) stays resolved while every piece
// that holds it is what it was when they judged it (`resolved.at`: the values of those pieces); a piece whose text changes
// again brings the quote back. A record without `at` (made before this rule) holds by its quote alone.
function resolvedHolds(u, it, q, all) {
  const R0 = it && it.resolved; if (!R0 || !(R0.quotes || []).includes(q)) return false;
  const at = R0.at && R0.at[q]; if (!Array.isArray(at)) return true;
  const vals = new Set(at.map((v) => JSON.stringify(v)));
  return whereQuoted(u, q, all).every((p) => vals.has(JSON.stringify(pieceOf(u, p))));
}
// the record of quotes found resolved: { quotes, at: { quote: [values of the pieces holding it] } } on the unit `u`
function resolvedRecord(u, quotes, prev) {
  const all = allStrings(u), out = { quotes: uniq(((prev && prev.quotes) || []).concat(quotes)), at: Object.assign({}, (prev && prev.at) || {}) };
  quotes.forEach((q) => { out.at[q] = whereQuoted(u, q, all).map((p) => pieceOf(u, p)); });
  return out;
}
// a finding that names two pieces that repeat each other (one of them changed is enough)
const EITHER = (f) => / vs |\(with /.test(String(f.where || "")) || /near[- ]?cop|duplicat|repeats|the same (sentence|drill|question|fact)|copies|same frame|asks the same|identical|word for word the same|twice|two .{0,20}the same/i.test(String(f.problem || ""));
// a finding whose quote is context for what is to be added, not a faulty text
const ADDING = (f) => /^add\b/i.test(String(f.fix || "").trim()) || /missing-item/.test(String(f.kind || ""));
// a finding that says something is missing from the unit (a word of the must-recycle list, a required phrase, a line the
// specification asks for): its quoted text shows only where the reader looked, and what answers it is somewhere else
// (a2-01.w03 r4: the readers of a `resolved` were shown the lines holding the quote, not the line holding `il documento`)
const MISSING = (f) => !!f && /appears? nowhere|nowhere in the unit|must[- ]recycle|recycle list|not in a text|\b(is|are) not used\b|does not use|never uses|has no such|\b(is|are) missing\b|\bmissing from\b|required (phrase|formula|expression|word|line)s?\b/i.test(String(f.problem || ""));
// the unit specification, read once per unit (none: empty)
function specText(id) { if (!S || typeof S.md !== "function") return ""; S._spec = S._spec || new Map(); if (!S._spec.has(id)) { let t = ""; try { t = S.md(id); } catch (e) { t = ""; } S._spec.set(id, t); } return S._spec.get(id); }
// What a missing-something finding names that coverage.js can look for by its own rules: the words of the unit
// specification's must-recycle list (COV.recycleWhere) and the unit's required phrases (COV.phraseTaught) named in its
// problem; each with where it is now (empty: still missing). Null: nothing of it can be checked mechanically.
function namedMissing(u, f) {
  if (!MISSING(f) || !u || !u.id) return null;
  const P = flat(f.problem), out = [];
  COV.recycleList(specText(u.id)).forEach((w) => { const full = flat(w).trim(), bare = full.replace(/^(il|lo|la|i|gli|le|l|un|uno|una) /, "");
    if (full && (P.includes(" " + full + " ") || (bare !== full && bare.length >= 4 && P.includes(" " + bare + " ")))) out.push({ what: w, at: COV.recycleWhere(u, w) }); });
  const RP0 = S && I && typeof I.requiredPhrases === "function" ? I.requiredPhrases(S) : {};
  ((RP0.units || {})[u.id] || []).filter((r) => isS(r.it) && flat(r.it).trim().length >= 3 && P.includes(flat(r.it))).forEach((r) => out.push({ what: r.it, at: COV.phraseTaught(u, r) ? ["a phrase of the unit"] : [] }));
  return out.length ? out : null;
}
// a missing-something finding whose every named word or phrase is in the unit now: answered, whatever its quote. Only a
// finding that says a word or phrase is absent from the unit (`ABSENT`: the must-recycle list, a required word or phrase,
// "appears nowhere") or whose `where` names no piece of the unit: a finding on a piece that says something of that piece
// is missing (a2-03.w14: a form's fields, "the two printed lines are missing") is not answered by one of its words turning
// up elsewhere ("Quota d'iscrizione" named l'iscrizione)
const ABSENT = /appears? nowhere|nowhere in the unit|\b(is|are) (used )?nowhere\b|used nowhere|must[- ]recycle|recycle list|required (phrase|formula|expression|word)s?\b|\bin no (italian )?(text|piece|phrase)|not in a text|\b(is|are) not used\b|does not use|never uses/i;
const settledMissing = (u, f) => { const n = namedMissing(u, f); if (!n || !n.every((x) => x.at.length > 0)) return false;
  return ABSENT.test(String(f.problem || "")) || !parseWhere(f.where).some((p) => getAt(u, p) !== undefined); };
// where a writer's `resolved` on a missing-something finding says it is now: `found` [{ path, text }], or the paths and the
// quoted words of its `why` (each path must then hold one of the words, and each word be in one of the paths)
function foundOf(c) {
  if (Array.isArray(c.found)) return c.found.filter((x) => x && isS(x.path)).map((x) => ({ path: piecePath(x.path) || x.path.trim(), texts: [].concat(x.text || x.words || []).filter(isS) }));
  const why = String(c.why || ""), texts = uniq([...why.matchAll(/`([^`]+)`|"([^"]+)"|“([^”]+)”|«([^»]+)»/g)].map((m) => (m[1] || m[2] || m[3] || m[4]).trim()).filter((t) => t.length >= 2 && !piecePath(t)));
  return texts.length ? parseWhere(why).map((p) => ({ path: p, texts, any: true })) : [];
}
// what is wrong with a `found` on the unit as this round leaves it (empty: every named piece holds its words)
function foundProblems(uu, found) {
  const out = [], low = (s) => xnorm(s).toLowerCase(), held = new Map();
  found.forEach((e) => {
    const v = pieceOf(uu, e.path); if (v === undefined) { out.push("`found` names " + e.path + ", which is no piece of the unit"); return; }
    if (!e.texts.length) { out.push("`found` names " + e.path + " without the words it holds (`text`)"); return; }
    const s = stringsOf(v).map(low).join("\n"), has = e.texts.filter((t) => s.includes(low(t)));
    has.forEach((t) => held.set(t, true));
    if (!has.length) out.push(e.path + " does not hold " + e.texts.map((t) => JSON.stringify(t)).join(" or ") + " (as this round's changes leave the unit)");
  });
  if (found.some((e) => e.any)) uniq(found.flatMap((e) => e.texts)).filter((t) => !held.has(t)).forEach((t) => out.push(JSON.stringify(t) + " is in none of the pieces the `why` names"));
  return out;
}
// The lists a finding's fix may add to beside its replacements (a2-01 r1: "at least two drills with steso, none exists"):
// the reader's `add` (["drills"], ["tasks"], ["reading.tf"], ["listen[0].questions"]: the unit-read packet asks for it), else,
// for a finding whose fix asks to add, the lists its fix names (drills, tasks, true or false or questions on the texts its
// `where` names). Each added piece goes through the gate and the solvers like any change; the unit's maximum caps them.
const ADD_TEXT = /^(dialogue|pratica|reading|realia\[\d+\]|listen\[\d+\])\.(tf|questions)$/;
function addsOf(u, f) {
  const ok = (l) => l === "drills" || l === "tasks" || (ADD_TEXT.test(l) && getAt(u, l.replace(/\.(tf|questions)$/, "")) !== undefined);
  const said = [].concat(f.add || []).filter(isS).map((x) => x.replace(/\s+/g, "").replace(/^(realia|listen)(\d+)/, "$1[$2]"));
  if (said.length) return uniq(said.filter(ok));
  const fx = String(f.fix || ""), NOUN = "(drills?|tasks?|transformations?|match(?:es)?|sorts?|statements?|true[- ]or[- ]false|questions?)";
  // "Add two section-3 drills ...": the lists named right after "add"; else, for a fix that starts with "add" and adds
  // nothing "to the" pieces it names (an `also` list, a line), the lists of the pieces its `where` names
  const direct = [...fx.matchAll(new RegExp("\\badd(?:ing)?\\s+(?:(?:at least|up to|two|three|four|five|six|seven|eight|\\d+|a|an|one|more|new|some|further|other|extra|section[- ]?\\d+|[a-z]+-section)\\s+)*" + NOUN + "\\b", "gi"))].map((m) => m[1].toLowerCase());
  const named = parseWhere(f.where), holders = uniq(named.map(holderPath).filter(Boolean)), out = [];
  const lists = direct.length ? direct : ADDING(f) && !/\bto (the|its|their|each|both|this|that|these|those)\b/i.test(fx) ? named.map((p) => (kindOf(p) === "drill" ? "drill" : kindOf(p) === "task" ? "task" : kindOf(p) === "tf" ? "statement" : kindOf(p) === "question" ? "question" : "")).filter(Boolean) : [];
  lists.forEach((n) => {
    if (/^drill/.test(n)) out.push("drills");
    else if (/^(task|transformation|match|sort)/.test(n)) out.push("tasks");
    else if (/^(statement|true)/.test(n)) holders.forEach((h) => out.push(h + ".tf"));
    else if (/^question/.test(n)) holders.forEach((h) => out.push(h + ".questions"));
  });
  return uniq(out.filter(ok));
}
// the sections an added drill may go to: those the finding's `where` names (grammar[2], or the drills it names), else every
// section
const addSectionsOf = (u, f) => uniq([...String(f.where || "").matchAll(/grammar\[(\d+)\]/g)].map((m) => Number(m[1])).concat(parseWhere(f.where).filter((p) => kindOf(p) === "drill").map((p) => (getAt(u, p) || {}).g).filter(Number.isInteger)));
// room left on a list of the unit, under the level's maximum (targets.json perUnit): drills, tasks, true or false per text,
// questions per text (the dialogue's and reading's counts, a monologue's)
function addRoom(u, l, KC) {
  if (l === "drills") return KC.drillsMax - (u.drills || []).length;
  if (l === "tasks") return KC.tasks.max - (u.tasks || []).length;
  const m = ADD_TEXT.exec(l); if (!m) return 0; const h = getAt(u, l.replace(/\.(tf|questions)$/, "")) || {}, have = (h[m[2]] || []).length;
  if (m[2] === "tf") return KC.tfText - have;
  return (m[1] === "dialogue" ? KC.dq : m[1] === "reading" ? KC.rq : /^listen/.test(m[1]) ? KC.lq : 0) - have;
}

/* ------------------------------------------------------------ build: the worklists */
const uRe = (src, fl) => COV.uniRe(src, fl);
const DAY = uRe("\\b(il|la) (lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica)\\b|il \\+ day|\\bil sabato\\b", "i");
const ARTPREP = uRe("\\b(al|allo|alla|all'|ai|agli|alle|dal|dallo|dalla|dall'|dai|dagli|dalle|del|dello|della|dell'|dei|degli|delle|nel|nello|nella|nell'|nei|negli|nelle|sul|sullo|sulla|sull'|sui|sugli|sulle)\\b", "i");
// Decisions taken by the owner (specs/<level>/README.md section 7): each closes only findings of the kinds it names whose
// quoted text it names (rule: a closure must match the finding's own subject). `units` (a pattern on the unit id), `kinds`
// (the finding's kind), `quote` (every quoted text of the finding must match; a finding with no quoted text is closed only
// with `noQuote`), `problem` (the finding's problem must match), `level` (only a level finding, one naming several units).
// The owner's decisions and rulings below are kept per level ({ a1: ... }): a level being rebuilt starts with none. The
// level is the one being worked on (S.lv), else the one given (a staged module's), else a1 (the tests call these alone).
const ofLevel = (m, empty, lv) => m[lv || (S && S.lv) || "a1"] || empty;
const DECISIONS = { a1: [
  { id: "a", units: /^a1-0[89]$/, kinds: /progression|rule|spec|consistency/, quote: DAY, problem: /habit|article|il \+ day|a1-10/i, why: "decision (a): `il` + day for a habit is a pattern introduced in a1-08 (a1-08 specification); a1-10 keeps the section with the contrast" },
  { id: "g", units: /^a1-0[1-5]$/, kinds: /progression|rule/, quote: ARTPREP, problem: /preposition \+ article|articulated/i, level: true, why: "decision (g): preposition + article forms in a1-01 to a1-05 are fixed chunks there (README section 7, 2026-12-10); the cast candidates once bundled with this finding are items of their own" },
  { id: "b", units: /^a1-12$/, kinds: /progression|rule/, quote: ARTPREP, problem: /preposition \+ article|articulated|nella|dalla|fixed chunk/i, why: "decision (b): preposition + article in a1-12's directions are fixed chunks listed in the a1-12 specification" },
  { id: "h", units: /^a1-(1[3-9]|20)$/, kinds: /progression|rule/, quote: /(^|[^\p{L}])[Ss]e\b/u, problem: /\b'?se'?\b|condition|whether/i, why: "decision (h): `se` is taught in a1-13 as a headword with one fixed pattern (`Se piove, resto a casa.`); sentences with se from a1-13 on stay, before a1-13 they are rewritten" },
  { id: "pomodoro", units: /^a1-07$/, kinds: /progression/, quote: /^Oggi abbiamo la pasta al pomodoro e il pesce con le verdure\.?$/, problem: /pomodoro/i, why: "owner, 2026-12-11: `pomodoro` is allowed in a1-07 as a dish name on the menu (allow/a1-07.json, a1-07 specification): line 4 of the kept dialogue stays word for word" },
  { id: "m", units: /^exam$/, kinds: /other/, quote: /\bti\b|Come ti chiami/, problem: /tu form|in the tu/i, noQuote: false, why: "decision (m): the examiner's questions stay in tu" },
] };
function decisionFor(id, f, level, lv) {
  const frags = quoteFrags(f), t = String(f.problem || "") + " " + String(f.fix || "");
  return ofLevel(DECISIONS, [], lv).find((d) => d.units.test(id) && d.kinds.test(String(f.kind || "")) && (!d.level || level) && (!d.problem || d.problem.test(t)) &&
    (frags.length ? frags.every((q) => d.quote.test(q)) : d.quote.test(String(f.quote || "")) && String(f.quote || "").trim().length > 0)) || null;
}
// a finding a decision closes (the decision's own words), or null
function closedBy(id, f, level, lv) { const d = decisionFor(id, f, level, lv); return d ? d.why : null; }
// the owner's rulings that do not close a finding but tell the writer how to fix it (README section 7, 2026-12-11); each
// is added to every item whose finding it matches
const RULINGS = { a1: [
  { id: "i", units: /^a1-13$/, where: /grammar\[2\]\.body/, problem: /ci vuole|ci vogliono/i, why: "decision (i): the a1-13 body explains both uses of ci vuole / ci vogliono: time (`Ci vuole un'ora.`) and what is needed (`Per la torta ci vogliono sei uova.`)" },
  { id: "j", units: /./, problem: /guarisca|Lei imperative/i, why: "decision (j): Lei imperatives beyond the fixed formulas scusi, senta, mi dica, prego are not used: `Auguri, guarisca presto!` becomes `Buona guarigione!`" },
  { id: "k", units: /^a1-04$/, where: /grammar\[2\]\.body/, problem: /after di|\bdi\b.*article|over-general/i, why: "decision (k): the a1-04 rule is rewritten to agree with Le basi: after di the article stays (`la capitale della Francia`, `il nord della Spagna`); only a few set phrases drop it" },
  { id: "l", units: /^a1-(10|13|18)$/, where: /grammar\[\d\]\.(body|h)|grammar\[\d\]\.table/, problem: /sentire|partire|avuto|neither the heading|five rows|regular/i, why: "decision (l): a table that carries an extra prescribed row (sentire in a1-10, partire in a1-13, avuto in a1-18) gets one sentence in the body naming it and saying it is regular; the heading is corrected in targets.json (`Irregular participles, avuto, and past time words` in a1-18) and goes in by itself" },
  { id: "n", units: /^a1-(1[1-9]|20)$/, problem: /palestra|gym|Giulia's (house|door|flat)|talked to the door|step by step|discovers/i, why: "decision (n): Tom knows Giulia's house from a1-11 on and the gym (Palestra Energia, via Mazzini) from a1-08 on: rewrite the setting or lines so that they fit (he does not ask the way to either)" },
  { id: "n8", units: /^a1-(09|1\d|20)$/, problem: /palestra|gym/i, why: "decision (n): Tom knows the gym (Palestra Energia, via Mazzini) from a1-08 on" },
] };
// The owner's rulings on single items (README section 7, 2026-12-11), by unit and item key (the key of a level-read
// finding is stable across builds): `close` closes the item with the ruling's words; `open` sends it to the writer with the
// ruling as a decision finding (and `paths` as its pieces when it has none); `done` closes it the same way where the unit
// already does what the ruling asks. Applied at every build; an item done since stays done.
// The names task (2026-12-11) emptied fix/deferred-names.json: the identity table in cast.json was rewritten by hand
// (tests/out/content/a1next/fix/names-proposal.md) and the deferred clashes are live items again
const NAMES_TASK = "owner, 2026-12-11 (the names task): the spare names' identity table was rewritten by hand (cast.json `identities`, shown in this packet, with a `family` note per name); follow it and the names task's finding on each piece (levelread fixcheck11): the person named keeps that identity, or the sentence moves to the name the finding gives";
const NAMES_SUPERSEDED = "owner, 2026-12-11 (the names task): superseded: the identity table was rewritten by hand (cast.json `identities`), under which some of this finding's sentences are right as they are (Paola the cook); every clash it named is a live item of its own (spare:<unit> and the names task's findings, levelread fixcheck11)";
const SPARE_RULING ="owner, 2026-12-11: the spare names keep ONE identity each (the table `identities` in cast.json, shown in this packet); change the sentences so that each person keeps it, or use a name whose identity fits, or a name of the unused list";
const OWNER = { a1: {
  "a1-08|read:part2:a1-08:11": { open: "owner, 2026-12-11: the writer kept this twice while its quoted text is still in the unit: fix it, or, if the text is no longer the fault given the unit as it stands, answer `resolved` with why (two readers judge it)" },
  "a1-01|read:part1:a1-01:6": { close: "decision (g): preposition + article forms in a1-01 to a1-05 are fixed chunks there; this finding (nella and the other articulated prepositions used as chunks from the first unit) is closed by it" },
  "a1-08|read:part2:a1-08:10": { close: "owner, 2026-12-11: \"Vi aspettiamo!\" is a poster formula, listed as a fixed formula of a1-08 (a1-08 specification)" },
  "a1-14|read:part3:a1-14:6": { close: "owner, 2026-12-11: shop names with da (dal macellaio, dal fornaio ...) are fixed chunks of a1-14, listed in its specification; a1-20 teaches da + person" },
  "a1-08|read:part2:a1-08:4": { open: "owner, 2026-12-11: \"al mese\" is a fixed chunk allowed in a1-08 (prices per month, listed in the a1-08 specification): write the fix with it" },
  "a1-14|read:part6:a1-14:2": { open: "owner, 2026-12-11: `cuocere` is a headword of a1-14 (in the ledger and the required words, with one example); rewrite the recipe with it (an ingredient in the pan is cooked with cuocere), and improve the weak step if you can" },
  "a1-02|read:part6:a1-02:0": { open: "owner, 2026-12-11: fix the English as the finding says (natural English, not word for word)" },
  "a1-04|read:part6:a1-04:1": { open: "owner, 2026-12-11: no \"per lui\" (a stressed pronoun after a preposition is a1-08): say it another way" },
  "a1-04|read:part6:a1-04:2": { open: "owner, 2026-12-11: the advert gives its contact as a real advert does (a telephone number or an e-mail, not \"parlare con Luigi\")" },
  "a1-05|read:part1:a1-05:4": { open: "owner, 2026-12-11 (ruling e): Emma thanks the librarian and takes leave at the end of the transaction (a line or two of her own). A telephone number spoken in a transaction line stays in words (it is said aloud): the gate accepts it there. A line moved within the transaction is no repeat of its old place", paths: ["pratica.lines[9]"] },
  // rulings of the fourth pass (README section 7, owner's rulings a-g)
  "a1-07|present:aprire": { close: "owner, 2026-12-11 (ruling a): the present of aprire belongs to a1-09's section 1 (vestirsi and the -ire verbs met there), not to a1-07 s1: the forms target moved there (targets.json), and a1-09 has the item" },
  "a1-07|read:fixcheck4:a1-07:1": { close: "owner, 2026-12-11 (ruling a): aprire is no longer a column of a1-07 s1 (its present is taught in a1-09 s1), so the body need not name it" },
  "a1-07|read:fixcheck1:a1-07:1": { close: "owner, 2026-12-11 (ruling a): aprire is no longer a column of a1-07 s1 (its present is taught in a1-09 s1): the column the finding names is gone" },
  "a1-04|read:part1:a1-04:8": { close: "owner, 2026-12-11 (ruling f): its remaining quote `all'università` is an allowed chunk (decision (g))" },
  "a1-16|read:part6:a1-16:3": { close: "owner, 2026-12-11 (ruling f): the setting names no date: closed as it stands" },
  "a1-20|read:part6:a1-20:2": { open: "owner, 2026-12-11 (ruling d): the task becomes a message to your Italian teacher saying that you cannot come to the lesson tomorrow because you are ill, how you feel, and asking for the homework: the prompt (writing2.prompt) and the model (writing2.model) both change, in one answer", paths: ["writing2.prompt", "writing2.model"] },
  "a1-13|decision:h:vocab": { open: "owner, 2026-12-11 (decision (h) amended): the example of `se` need not be \"Se piove, resto a casa.\" (piove is a1-19): any natural sentence with se within a1-13's known words; the body's sentence on se (grammar[2].body) teaches the same example as a chunk, and this item may change vocab[34] and grammar[2].body together", paths: ["grammar[2].body"] },
  "a1-04|read:fixcheck1:a1-04:1": { open: "owner, 2026-12-11: every piece that gives one of these spare names a job goes with this item (drills[21], drills[48], vocab[31], speaking.model as well): each name keeps the one job of its identity", paths: ["drills[21]", "drills[48]", "vocab[31]", "speaking.model"] },
  "a1-05|scan:dialogue.lines[2]": { done: "owner, 2026-12-11 (letter names as words): the Italian already spells with the letters' names (dialogue.lines[2], pratica.lines[2], pratica.tf[2]); the English keeps the capitals" },
  "a1-06|read:part2:a1-06:9": { open: "owner, 2026-12-11: one husband per Laura: within the unit Laura has one husband (the cast sheet's, or none); the other sentences name another wife" },
  "a1-06|read:part6:a1-06:0": { open: "owner, 2026-12-11: name the unit as \"Unit 5\", never by its file id" },
  "a1-06|read:part2:a1-06:2": { open: "owner, 2026-12-11: the sentence goes back to the writer: no German parents for Emma, and the spare names keep their one identity (the table below)", paths: ["drills[33]"] },
  "a1-07|read:part2:a1-07:5": { open: "owner, 2026-12-11: the menu prices the water and the coffee, so that the bill adds up" },
  "a1-07|read:part6:a1-07:0": { open: "owner, 2026-12-11: the English of the menu uses decimal points (8.00), as the English of every other price does" },
  "a1-10|read:part2:a1-10:5": { open: "owner, 2026-12-11: not Emma's birthday before the course (her birthday is 12 March, before 8 April): another occasion; Sara has no boyfriend unless the cast sheet says so" },
  "a1-10|read:part2:a1-10:2": { open: "owner, 2026-12-11: no \"fare la spesa\" before a1-14: say it another way" },
  "a1-12|read:part3:a1-12:7": { open: "owner, 2026-12-11: no per + infinitive (a1-16): use the signs' own words" },
  "a1-13|read:part3:a1-13:7": { open: "owner, 2026-12-11: vorrei, not voglio, in the request; use andata e ritorno, which the unit has just taught" },
  "a1-14|read:part3:a1-14:4": { open: "owner, 2026-12-11: the flyer is dated within the story's July week (after 6 July, before 18 July)" },
  "a1-14|read:part6:a1-14:0": { open: "owner, 2026-12-11: the flyer is dated within the story's July week (after 6 July, before 18 July)" },
  "a1-14|read:part3:a1-14:5": { open: "owner, 2026-12-11: the receipt agrees with the transaction (paid by bancomat, the quantities Emma takes)" },
  "a1-14|read:part6:a1-14:1": { open: "owner, 2026-12-11: the receipt agrees with the transaction (paid by bancomat, the quantities Emma takes)" },
  "a1-14|read:part3:a1-14:7": { open: "owner, 2026-12-11: the flatmate note addresses no cast member (it is the learner's)" },
  "a1-14|read:part6:a1-14:3": { open: "owner, 2026-12-11: use the unit's own measure; no number above 100" },
  "a1-15|read:part6:a1-15:1": { open: "owner, 2026-12-11: \"C'è anche in blu?\" or another form within the unit's grammar, not an elided pronoun before avere" },
  "a1-15|read:part6:level:1": { open: "owner, 2026-12-11: one body sentence on mi / ti / Le / ci / vi as met in formulas (Mi dica, Le piace, Vi aspettiamo ...)" },
  "a1-16|read:part6:a1-16:0": { open: "owner, 2026-12-11: fix as the finding says (the flat's dates agree: free from August in the advert and on the phone)" },
  "a1-18|read:fixcheck3:a1-18:1": { done: "owner, 2026-12-11 (heading and body name the fifth row): the heading names avuto and the body says the last row, avuto, is regular" },
  "a1-19|read:part4:a1-19:10": { open: "owner, 2026-12-11: the forecast is consistent: Bologna is in the north and gets the north's weather" },
  "a1-20|read:part6:a1-20:3": { open: "owner, 2026-12-11: the telephone message tells callers when to ring" },
  "a1-20|read:part6:a1-20:4": { open: "owner, 2026-12-11: no \"dire di\" + infinitive, in the text and in its true-or-false statements" },
  // rulings on the last four items (README section 7, 2026-12-11, last items)
  "a1-02|read:part1:a1-02:11": { close: "owner, 2026-12-11: closed: Pablo is in class from the first week and completes his enrolment at the office in week 2; it is the specification's choice" },
  "a1-04|read:fixcheck1:a1-04:1": { close: NAMES_SUPERSEDED },
  "a1-04|read:fixcheck4:a1-04:0": { noSuggestion: true, open: NAMES_TASK },
  "a1-07|restore:a1-07:dialogue": { open: "owner, 2026-12-11: line 4 of the restored kept dialogue goes back to its original word for word: [\"Cameriere\", \"Oggi abbiamo la pasta al pomodoro e il pesce con le verdure.\", \"Today we have pasta with tomato sauce and fish with vegetables.\"] (so that its translations carry over); `pomodoro` is allowed in a1-07 as a dish name on the menu (allow/a1-07.json, a1-07 specification). Every question on the dialogue that names the dish follows the line (question 0's option \"Pasta with tomato sauce\")" },
  // rulings on the third check of the fixes (fixcheck7-9; README section 7, owner's rulings of the fifth pass a-f)
  // the older finding (the class list shows no room) came back when ruling d took `aula` out of the title: it stays to be
  // done, within ruling d
  "a1-01|read:part1:a1-01:3": { open: "owner, 2026-12-11 (ruling d, applied to this older finding): `aula` is not taught and is not used: the class list shows the room another way (a number with a word the unit knows, or a label of the printed list, which the allow list can take), with one true-or-false statement on it; the title keeps `Classe A1`", paths: ["realia[0]", "realia[0].tf[2]"] },
  "a1-01|read:fixcheck7:a1-01:0": { open: "owner, 2026-12-11 (ruling d): `aula` is not taught: say it with `classe` instead, in this statement (realia[0].tf[2]) and in the title of the everyday text (realia[0]); the sentences stay natural, and the statements that quote the title follow it", paths: ["realia[0]"] },
  "a1-03|read:fixcheck7:a1-03:0": { open: "owner, 2026-12-11 (ruling c): `voglio` stays in drills[59] and drills[60] (do not change them). grammar[2].body gets one sentence that introduces **voglio** (I want) beside **vorrei** as a fixed form (too direct for ordering, heard in a refusal); volere's table stays in a1-10. Send the body change, and answer the drills' quoted texts as `resolved` (`quotes`) with this ruling as why", paths: ["grammar[2].body"] },
  "a1-03|read:fixcheck7:a1-03:1": { open: "owner, 2026-12-11 (ruling f): rewrite the example of vocab[45] (`il prezzo`) so that it no longer repeats another piece of the unit (vocab[29] opens with the same words); the headword and its gloss stay" },
  "a1-04|read:fixcheck7:a1-04:0": { open: "owner, 2026-12-11 (ruling d): `E-mail` stays in the adverts as a printed label (allowed in a1-04: allow/a1-04.json), and the adverts do not change; the true-or-false statements realia[0].tf[1] and realia[0].tf[6] are rewritten without `e-mail`, each still true or false by its line, with faithful English", paths: ["realia[0].tf[1]"] },
  "a1-04|read:fixcheck7:a1-04:1": { open: "owner, 2026-12-11 (ruling f): rewrite drills[64] so that it is no near copy of drills[57] (another frame, not the same answer with the same cue); it stays a drill of its section, replaced in place (the unit keeps its number of drills)" },
  "a1-06|read:fixcheck7:a1-06:0": { open: "owner, 2026-12-11 (ruling f): rewrite drills[10] so that it no longer restates the lost-cat notice (realia[0]) nor gives away the answer of any of its statements; the point (il loro, one answer) stays, and the spare names keep their identities" },
  "a1-06|read:fixcheck7:a1-06:1": { close: "owner, 2026-12-11 (the names task): Chiara is a doctor at a hospital in the rewritten identity table (cast.json `identities`), so writing.model (32, married, works in a hospital) fits her as it stands" },
  // ruling d, then (sixth pass) the line's content: refused three rounds as a verbless list or with `prende`, so the line
  // no longer says what Tom brings; the earlier ruling and the reader's suggestion (the bottle of water) are dropped
  "a1-08|read:fixcheck8:a1-08:0": { supersedes: /^owner, 2026-12-11 \(ruling d\): `serve/, noSuggestion: true, open: "owner, 2026-12-11 (sixth pass; replaces ruling d's wording and the reader's suggestion): the clerk's line pratica.lines[8] need NOT say what Tom needs or brings for the lesson. It keeps \"Grazie. Ecco la Sua tessera.\" and then says something natural within a1-08's known words, without serve / servono, without a Lei imperative (porti, prenda ...) and without a verbless list: for example when the first lesson is, or that the lesson is in the swimming pool on Thursday. pratica.tf[7] is rewritten to be decided by the new line (true or false as fits; its proof is that line). Every other piece of the unit that mentions the bottle of water (or the card) for the lesson changes with it, in this one answer (search the whole unit; the English follows)" },
  "a1-09|read:fixcheck8:a1-09:0": { open: "owner, 2026-12-11 (ruling f): rewrite drills[30] so that it is no near copy of drills[31] (another frame, another noun, another fact); its point and one answer stay" },
  "a1-09|read:fixcheck8:a1-09:1": { open: "owner, 2026-12-11 (ruling f): rewrite drills[76], drills[78], drills[79] and drills[80] so that none leans on another piece of the unit (drills[47], vocab[31], drills[72], vocab[36]) and they no longer all show Giulia watching TV or a film; each keeps its point and one answer" },
  "a1-10|read:fixcheck8:a1-10:0": { open: "owner, 2026-12-11 (ruling f): writing2.model must no longer be the passage of tasks[4] sentence by sentence: rewrite writing2.model (another occasion, other sentences, the prompt's points still covered; Laura is not the host of one birthday and the guest of another), and answer the passage's quoted text as `resolved` (`quotes`) with why", paths: ["writing2.model"] },
  "a1-11|read:fixcheck8:a1-11:0": { open: "owner, 2026-12-11 (ruling f): at most one of drills[46], drills[51], drills[54] keeps the frame `qui / lì, davanti a + place` in a phone exchange: rewrite the others in other frames, each keeping its answer (the unit keeps three drills answered qui and three answered lì)" },
  "a1-13|read:fixcheck8:a1-13:0": { open: "owner, 2026-12-11 (ruling e): the model says the ticket with the unit's phrase `andata e ritorno`, and asks with `vorrei`, as the earlier ruling asked" },
  "a1-13|read:fixcheck8:a1-13:1": { open: "owner, 2026-12-11 (all findings of the check are fixed): rewrite drills[52] so that the negli drills no longer share one frame (an Italian who works or studies in the United States); its answer stays negli" },
  "a1-14|read:fixcheck8:a1-14:0": { open: "owner, 2026-12-11 (ruling d): no date with il + day + month (`il 16 luglio`) before a1-17: rewrite realia[0].tf[7] without it (for example with the day of the week), still false and proved by the flyer" },
  "a1-15|read:fixcheck9:a1-15:0": { open: "owner, 2026-12-11 (ruling f): rewrite drills[75] so that it no longer repeats the object of drills[49] (quel cappello grigio); its answer questo stays" },
  "a1-16|read:fixcheck9:a1-16:0": { open: NAMES_TASK },
  "a1-17|read:fixcheck9:a1-17:0": { open: NAMES_TASK },
  // the drill cap stays 84 (owner, 2026-12-11, ruling k): a1-15 has 78 drills and its three new points want 10 more, so this
  // point's four drills replace four near copies among the formal-La drills (thirteen, each "<title>, La + verb"; nine stay)
  "a1-15|point:a1-15.p53": { open: "owner, 2026-12-11 (ruling k): the unit has 78 drills and the cap is 84, which the other two points of this round fill (2 + 4 appended): this item adds nothing; its four drills (mi, ti, ci, vi as direct objects, each the answer once) REPLACE drills[57], drills[60], drills[63] and drills[64], four near copies among the thirteen formal-La drills (\"Professore, La chiamo ...\"), one each, in place", paths: ["drills[57]", "drills[60]", "drills[63]", "drills[64]"] },
  "a1-20|read:fixcheck9:a1-20:0": { open: "owner, 2026-12-11 (ruling f): rewrite writing2.model so that it no longer nearly copies the reading (Tom's message to the teacher): other sentences, with ruling (d)'s points (cannot come to the lesson tomorrow, ill, how you feel, asks for the homework), only words a1-20 knows" },
  // the last two closures before the switch (owner, 2026-12-11; README section 7)
  "a1-12|read:fixcheck10:a1-12:0": { close: "owner, 2026-12-11 (before the switch): drills[55] stays as it is: its English (an imperative, `always have ...`) decides between abbi and hai" },
  "a1-07|need:question:dialogue": { open: "owner, 2026-12-11: each question's `evidence` is a whole line of the dialogue, or a whole sentence of one, copied exactly (any length; \"Un tavolo per uno?\" is accepted), or 20+ characters copied exactly from one line" },
} };
function ownerRule(id, y, u) {
  // a level-read finding on the spare names (decision (o)) that went to the owner is answered by the identity table now:
  // one with a piece goes to the writer with the table; one about the old `spare` sheet itself is closed
  // (A1's spare names, 2026-12-11)
  const OW = ofLevel(OWNER, {});
  if ((S ? S.lv : "a1") === "a1" && !OW[id + "|" + y.key] && y.status === "decide" && (y.finding || []).some((f) => /spare.name|decision \(?o\)?|spare sheet|cast\.json spare/i.test(String(f.problem || "")))) {
    if ((y.targets || []).length) { y.finding = y.finding.concat([{ kind: "decision", problem: SPARE_RULING, quote: null }]); y.status = "open"; delete y.decide; y.history = (y.history || []).concat([{ round: "build", owner: SPARE_RULING, result: "set open: the spare names' identity table answers it" }]); }
    else { y.status = "closed"; y.closed = "owner, 2026-12-11: the spare names' table is now `identities` in cast.json, written once and authoritative; the clashes with it are the unit's `spare:` item"; delete y.decide; }
    return;
  }
  const r = OW[id + "|" + y.key]; if (!r) return;
  const mark = (txt) => { if (!(y.history || []).some((h) => h.owner === txt)) y.history = (y.history || []).concat([{ round: "build", owner: txt, result: txt }]); };
  if (r.close) { if (y.status !== "closed") { y.status = "closed"; y.closed = r.close; delete y.decide; mark(r.close); } return; }
  // the unit already does what the ruling asks: closed with the ruling's words (a "done" whose quoted text is still there
  // would be reopened by the done check and the sweep)
  if (r.done) { if (y.status !== "closed") { y.status = "closed"; y.closed = r.done; delete y.decide; mark(r.done); } return; }
  if (r.open) {
    // a later ruling on the same item replaces an earlier ruling's wording (`supersedes`) and the reader's own text
    if (r.supersedes) y.finding = y.finding.filter((f) => !(f.kind === "decision" && r.supersedes.test(String(f.problem || ""))));
    if (r.noSuggestion) { delete y.suggestion; y.finding = y.finding.map((f) => (f.fix && f.kind !== "decision" ? Object.assign({}, f, { fix: null }) : f)); }
    if (!y.finding.some((f) => f.kind === "decision" && f.problem === r.open)) y.finding = y.finding.concat([{ kind: "decision", problem: r.open, quote: null }]);
    // the pieces the ruling names are the item's pieces too (added once: afterwards each is found by its old value)
    // (until a round has worked on the item, a build that recomputed its targets gets them again)
    if (r.paths && (!y.ownerPaths || !(y.history || []).some((h) => Number.isInteger(h.round)))) { y.targets = (y.targets || []).concat(r.paths.filter((p) => getAt(u, p) !== undefined && !(y.targets || []).some((t) => t.path === p)).map((p) => ({ path: p, kind: kindOf(p), old: pieceOf(u, p) }))); y.ownerPaths = true; }
    if (y.status === "decide") { y.status = "open"; delete y.decide; mark("set open by the owner's ruling"); }
  }
}
const rulingsFor = (id, f) => ofLevel(RULINGS, []).filter((r) => r.units.test(id) && (!r.where || r.where.test(String(f.where || ""))) && (!r.problem || r.problem.test(String(f.problem || "") + " " + String(f.quote || ""))));
// The alternative of a point (coverage.js `alternativesOf`) that replacing the drill at `path` with `nd` takes below two
// drills: the refusal's text, or null. A drill counts as coverage.js counts it (on the point, answered with the alternative).
function altLost(u, path, nd, list) {
  const old = getAt(u, path); if (!old || !nd) return null;
  const ctx = { nouns: COV.nounsOf(u) }, pts = (list || (S.targets.points || {}).list || []).filter((p) => p.unit === u.id);
  for (const p of pts) {
    if (!COV.onPoint(old, p, null, ctx)) continue;
    for (const x of COV.alternativesOf(p)) {
      if (!COV.answeredWith(old, x, p)) continue;
      const n = (u.drills || []).filter((d) => COV.onPoint(d, p, null, ctx) && COV.answeredWith(d, x, p)).length;
      if (n <= 2 && !(COV.onPoint(nd, p, null, ctx) && COV.answeredWith(nd, x, p))) return "the drill it replaces is one of the " + n + " drills answered `" + x + "` (the point \"" + p.label + "\" needs two): the replacement keeps the answer `" + x + "` on the point";
    }
  }
  return null;
}
const OWN_ITEM_CHECKS = /^(fixcheck([7-9]|1\d)|check-[a-z]\d-\d\d\.r\d+):/;
// the cast-check clashes the user did not defer to the names task (deferred-names.json `castCandidates`, by unit and quote)
function undeferred(list, def) {
  const key = (c) => c.unit + "\u0000" + String(c.quote || "").trim(), d = new Set(((def && def.castCandidates) || []).map(key));
  return list.filter((c) => !d.has(key(c)));
}
// the headwords `ledger add` gave a unit after its core was merged that its vocabulary lacks: one addition each
function ledgerAdditions(u, Lg) {
  const id = u.id, have = new Set((u.vocab || []).map((v) => norm(String(v[0])))), out = [];
  ((Lg && Lg.units[id] && Lg.units[id].fields) || []).forEach((fl) => fl.words.filter((w) => w.src === "added" && !have.has(norm(w.it))).forEach((w) => {
    out.push({ key: "required:" + w.it, from: "ledger add" + (w.why ? " (" + w.why + ")" : ""), kind: "add", severity: "must", cheap: true, finding: [{ kind: "decision", problem: "`" + w.it + "` (" + w.en + ") is a headword of " + id + " (" + (w.why || "ledger add") + "): write its vocabulary entry with one example of the unit's known words, in the field `" + fl.name + "`" }], targets: [], add: { list: "vocab", headword: w.it, en: w.en, field: fl.name, count: 1 } }); }));
  return out;
}
const PASSIM = /passim|\bto a1-|all spellings|spare names/i;
// a level finding's `where` names units one by one ("a1-11 writing, a1-12 drills[1]") or as a range ("a1-17 to a1-19 drills")
function namesUnit(w, id) {
  if (new RegExp("\\b" + id + "\\b").test(w)) return true;
  return [...w.matchAll(/\b([a-z]\d)-(\d\d) to [a-z]\d-(\d\d)\b/g)].some((m) => id.slice(0, 2) === m[1] && id.slice(3) >= m[2] && id.slice(3) <= m[3]);
}
// the part of a level finding's `where` about one unit
function whereFor(w, id) { return w.split(/(?=\b[a-z]\d-\d\d\b)/).filter((x) => x.startsWith(id) || /^[a-z]\d-\d\d to /.test(x)).join(" "); }
// pieces a reader names without an index that could be off: whole texts, a task's parts, a section's body or table
const WHOLE_KINDS = new Set(["text", "setting", "scenario", "starter", "prompt", "points", "model", "gbody", "table"]);
const CHEAP_KINDS = new Set(["drill", "phrase", "vocab", "gex", "tf", "question", "line", "useful", "order", "setting", "starter", "scenario", "prompt", "points"]);
// the restorations of decision (c) of A1: what the specifications keep and the first build replaced
function restores(S0) {
  if (S0.lv !== "a1") return []; // A1's decision (c); another level has its own decisions, none yet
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
// a price, a time or a figure in digits in a spoken line ("alle 5", "37,8", "binario 5", "8:15", "4 euro")
const DIGIT_SPOKEN = /\b\d{1,2}[:.]\d{2}\b|\b\d+,\d{1,2}\b|\b\d+ (euro|€)|€ ?\d|\b(alle|dalle|fino alle|verso le|all'|alle ore) \d{1,2}\b|\bbinario \d/;
// spelling aloud as bare capitals ("W, A, L, K", "H-A-R-R-I-S"), or with the letter names of another convention
const SPELL_CAPS = /\b[A-Z]\b(?:[,.\-]? *\b[A-Z]\b){2,}/;
const SPELL_OTHER = /\bvu doppia\b|\bkappa\b/i;
// the level-read files in levelread/: partN (whole-level reads, A1) and fixcheckN (checks of each fix against its finding,
// A1); per unit unit-<unit>.rN (the whole-unit read) and check-<unit>.rN (a check of its fixes). Other files there (the
// specification check, orig-<unit>.json) are not findings. In that order, by number.
const READ_FILE = /^(part\d+|fixcheck\d+|unit-[a-z]\d-\d\d\.r\d+|check-[a-z]\d-\d\d\.r\d+)\.json$/;
const READ_ORDER = ["part", "fixcheck", "unit-", "check-"];
function readFileNames(dir) {
  const rank = (f) => READ_ORDER.findIndex((x) => f.startsWith(x));
  return exists(dir) ? fs.readdirSync(dir).filter((f) => READ_FILE.test(f)).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, undefined, { numeric: true })) : [];
}
// The originality list never reaches a writer, reader or solver through a finding. A finding that carries `orig` (the list
// entry's id, which the unit reader must give on every originality finding) is held out of the build whole; so is any
// other finding one of whose strings holds a title, name (not the cast's), place or three words in a row of a scene of the
// list. Held findings go to levelread/held-orig-<unit>.json for the orchestrator only, who may add an instruction of their
// own as an ordinary finding. A held finding's place in its list is kept empty (null), so the other findings keep their keys.
function readFiles() {
  const terms = origTerms(), held = {};
  const out = readFileNames(S.P("levelread")).map((f) => { const pn = path.basename(f, ".json"); return [pn, holdOrig(pn, readJ(S.P("levelread", f)), terms, held, S.staged)]; });
  const n = Object.values(held).reduce((a, l) => a + l.length, 0);
  Object.entries(held).forEach(([u, l]) => E.write(S.P("levelread", "held-orig-" + u + ".json"), { made: new Date().toISOString(), note: "orchestrator only: never put into a packet", findings: l }));
  if (n) NOTE(n + " originality finding(s) held for the orchestrator: " + Object.keys(held).map((u) => E.rel(S.P("levelread", "held-orig-" + u + ".json"))).join(", "));
  return out;
}
const flat = (t) => " " + String(t || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\d]+/gu, " ").trim() + " ";
const STOP = new Set(("a ad al alla alle ai agli all allo da dal dalla dai di del della dei degli delle in nel nella nei negli su sul sulla e ed o ma che non se il lo la i gli le l un una uno per con tra fra " +
  "the a an of to in on at for with and or but by from is are was be it its as his her their this that").split(" "));
// Words of grammar talk (tense and mood names, persons, terms of the explanations): a run of three words of an entry's scene
// made only of these and stop words ("the passato prossimo", "tu and Lei") is how any finding talks about grammar, not text of
// the list, and never holds a finding back
const GRAMMAR_TALK = new Set(("passato prossimo remoto imperfetto presente futuro semplice anteriore condizionale congiuntivo imperativo infinito infinitive " +
  "gerundio gerund participio participle trapassato tense tenses mood present past future perfect simple conditional subjunctive imperative " +
  "tu lei voi noi io loro lui formal informal polite address reflexive modal modals verb verbs auxiliary essere avere pronoun pronouns " +
  "article articles plural singular masculine feminine negative question questions adjective adjectives adverb adverbs preposition prepositions " +
  "agreement form forms ending endings use uses used using with without not no vs versus between into than then also only each both every any").split(" "));
// Every part of the list that holds entries: a top-level list (titles, names, places, situations, devices, ...) or an object
// holding lists (`real`: its `items`); a string at the top (a `note`) is no entry. Each entry: its id (its own `id`, else
// the part's letter and its number), the part's letter, the entry, and its text (a string, or the object's `scene`,
// `title`, `name`, `place`, `text` or first string). A part this table does not name takes the key's first letters.
const ORIG_PARTS = { titles: "T", names: "N", places: "P", situations: "S", devices: "D", real: "R" };
const ORIG_LABEL = { T: "title", N: "name", P: "place", S: "situation", D: "device", R: "real" };
// the parts whose entries are described (a scene, a device): runs of three of their words count, not only the whole entry
const ORIG_RUNS = new Set(["S", "D", "R"]);
const origText = (x) => (typeof x === "string" ? x : x && typeof x === "object" ? [x.scene, x.title, x.name, x.place, x.text, x.item].find(isS) || Object.values(x).find(isS) : null);
function origEntries(o) {
  const out = [];
  if (!o || typeof o !== "object") return out;
  Object.entries(o).forEach(([k, v]) => {
    const pre = ORIG_PARTS[k] || k.slice(0, 3).toUpperCase(), list = Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v).filter(Array.isArray).flat() : [];
    list.forEach((x, i) => { const t = origText(x); if (isS(t)) out.push({ id: (x && typeof x === "object" && isS(x.id)) ? x.id : pre + (i + 1), part: pre, key: k, entry: x, text: t }); });
  });
  return out;
}
// the parts of a list that hold entries, with their counts (key names and numbers only: never an entry)
const origParts = (o) => { const n = {}; origEntries(o).forEach((e) => { n[e.key] = (n[e.key] || 0) + 1; }); return n; };
// the words the course uses in lower case (Italian and English): a one-word entry that is one of them (Rosa, Sport) counts
// only as a name, capitalised inside a sentence
function ordinaryWords() {
  if (!S || !S.old) return new Set();
  if (S.ordinary) return S.ordinary;
  const w = new Set(); for (const l of Object.keys(S.old)) for (const m of JSON.stringify(S.old[l]).matchAll(/\p{L}+/gu)) if (/^\p{Ll}/u.test(m[0])) w.add(flat(m[0]).trim());
  return (S.ordinary = w);
}
// one test per entry of the list: (text) -> true when the text holds it
function origTerms(o) {
  if (o === undefined) o = S && S.origFile && exists(S.origFile) ? readJ(S.origFile, "the originality list") : null;
  const cast = (S && S.names) || new Set(), ord = ordinaryWords();
  return origEntries(o).filter((e) => flat(e.text).trim().length >= 3 && !(e.part === "N" && cast.has(e.text.trim()))).map((e) => {
    const w = flat(e.text).trim().split(" ");
    if (w.length === 1 && ord.has(w[0])) {
      // an ordinary word: only capitalised and not first in its sentence
      const word = e.text.trim().replace(/[^\p{L}\d]+/gu, ""), re = new RegExp("(?<![.!?:]\\s*|^\\s*|\\p{L})" + word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() + "(?!\\p{L})", "u");
      return (t) => re.test(String(t).normalize("NFC"));
    }
    const whole = " " + w.join(" ") + " ", runs = [];
    // runs of the scene only (origEntries takes an entry's `scene`, never its `grammar` or `note`); a run of grammar talk
    // and stop words only does not count
    if (ORIG_RUNS.has(e.part)) for (let k = 0; k + 3 <= w.length; k++) { const r = w.slice(k, k + 3); if (r.some((x) => !STOP.has(x) && !GRAMMAR_TALK.has(x))) runs.push(" " + r.join(" ") + " "); }
    return (t) => { const f = flat(t); return f.includes(whole) || runs.some((r) => f.includes(r)); };
  });
}
// every string of a finding (any field, any depth)
const stringsOf = (x) => (typeof x === "string" ? [x] : Array.isArray(x) ? x.flatMap(stringsOf) : x && typeof x === "object" ? Object.values(x).flatMap(stringsOf) : []);
// A finding's own prose: its strings without what it copies from the unit itself (the writer has that text already): its
// `quote` (each fragment found word for word in the unit is left out), and any text in quotation marks or backticks
// found word for word in the unit. A title of the list that is an everyday phrase ("in casa") then holds a finding only
// when the finding's own words carry it. `units`: the units the finding is about (none: nothing is left out).
function ownProse(f, units) {
  if (!f || typeof f !== "object" || !(units || []).length) return f;
  const blob = units.map((u) => allStrings(u).map(([, s]) => xnorm(s).toLowerCase()).join("\n")).join("\n"), inUnit = (t) => { const n = xnorm(t).toLowerCase(); return n.length >= 2 && blob.includes(n); };
  const strip = (t) => String(t).replace(/"([^"\n]+)"|“([^”\n]+)”|«([^»\n]+)»|`([^`\n]+)`/g, (m, a, b, c, d) => (inUnit(a || b || c || d) ? " " : m));
  const out = {}; Object.entries(f).forEach(([k, v]) => {
    if (k === "quote" && isS(v)) { const left = v.split(/ \/ |; |\n|\.\.\.|…/).map((x) => x.trim().replace(/^['"“‘]+|['"”’]+$/g, "")).filter((x) => x && !inUnit(x)); if (left.length) out[k] = left.join(" / "); return; }
    out[k] = typeof v === "string" ? strip(v) : Array.isArray(v) || (v && typeof v === "object") ? JSON.parse(JSON.stringify(v), (kk, x) => (typeof x === "string" ? strip(x) : x)) : v;
  });
  return out;
}
const origHit = (f, terms, units) => !!f && typeof f === "object" && (f.orig !== undefined || stringsOf(ownProse(f, units)).some((t) => terms.some((test) => test(t))));
function holdOrig(pn, j, terms, held, mod) {
  if (!j || typeof j !== "object") return j;
  const unitsOf = (unit) => { const us = (mod && mod.units) || []; return unit === "level" ? us : us.filter((u) => u.id === unit); };
  const take = (f, unit) => { if (!origHit(f, terms, unitsOf(unit))) return f; (held[unit] = held[unit] || []).push({ file: pn, unit, where: f.where, orig: f.orig === undefined ? null : f.orig, why: f.orig !== undefined ? "orig" : "text of the originality list", finding: f }); return null; };
  const units = {}; Object.entries(j.units || {}).forEach(([k, l]) => { units[k] = Array.isArray(l) ? l.map((f) => take(f, k)) : l; });
  return Object.assign({}, j, { units }, Array.isArray(j.level) ? { level: j.level.map((f) => take(f, "level")) } : {});
}
// the findings of a level-read file that concern one unit: [key, finding, level?]
const findingsFor = (pn, j, id) => ((j.units || {})[id] || []).map((f, k) => [pn + ":" + id + ":" + k, f, false]).filter(([, f]) => f).concat((j.level || []).map((f, k) => [pn + ":level:" + k, f, true]).filter(([, f]) => f && namesUnit(String(f.where), id)));
// a finding that says the specification should change (from A2 on, the one kind of finding the owner decides)
const SPEC_CHANGE = (f) => /\b(change|amend|update|correct|revise|fix) (the|its|this unit's) specification|specification (should|must|needs to|ought to) (be )?(change|amend|updat|correct|revis)|have the specification (changed|amended|updated|corrected)|the specification is wrong/i.test(String(f.problem || "") + " " + String(f.fix || ""));
// The orchestrator's accepted exceptions for a unit (levelread/accepted-<unit>.json, a list of { what, why } and, to close an
// item, `finding`: an item id ("a2-01.w19"), a finding's file and index ("unit-a2-01.r1:19", or { file, index }; a level
// finding "part3:level:4")). The unit check is shown every entry and must not report them again; fix build closes the
// items the `finding` entries name (status `closed`, with the entry's why). Never a reader's file edited by hand.
const acceptedFile = (id) => S.P("levelread", "accepted-" + id + ".json");
function acceptedList(id) { const f = acceptedFile(id); if (!exists(f)) return []; const j = readJ(f, "the accepted exceptions"); return Array.isArray(j) ? j : Array.isArray(j && j.accepted) ? j.accepted : []; }
// the same file read from a given levelread folder, findings named by file and index only (for the sweep, which runs
// outside a flow): key -> why
const ACC_READ = new Map();
function acceptedRead(dir, id) {
  const k = dir + "\u0000" + id; if (ACC_READ.has(k)) return ACC_READ.get(k);
  const out = new Map(); let l = []; try { l = JSON.parse(fs.readFileSync(path.join(dir, "accepted-" + id + ".json"), "utf8")); } catch (e) { l = []; }
  (Array.isArray(l) ? l : []).forEach((e) => { const r = e && e.finding; if (!isS(r)) return; const key = /^[^:]+:(level|[a-z]\d-\d\d):\d+$/.test(r) ? r : /^[^:]+:\d+$/.test(r) ? r.replace(/:(\d+)$/, ":" + id + ":$1") : null; if (key) out.set("read:" + key, "orchestrator (accepted-" + id + ".json): " + (isS(e.why) ? e.why : "accepted")); });
  ACC_READ.set(k, out); return out;
}
function acceptedCloses(id, beforeById) {
  const byKey = new Map(), unknown = [];
  acceptedList(id).forEach((e) => {
    if (!e || e.finding === undefined || e.finding === null) return;
    const why = "orchestrator (" + E.rel(acceptedFile(id)) + "): " + (isS(e.why) ? e.why : isS(e.what) ? e.what : "accepted");
    const ref = e.finding, key = typeof ref === "object" ? (isS(ref.item) ? null : isS(ref.file) && Number.isInteger(ref.index) ? "read:" + ref.file + ":" + (ref.level ? "level" : id) + ":" + ref.index : null)
      : /^[a-z]\d-\d\d\.w\d+$/.test(String(ref)) ? null : /^[^:]+:(level|[a-z]\d-\d\d):\d+$/.test(String(ref)) ? "read:" + ref : /^[^:]+:\d+$/.test(String(ref)) ? "read:" + String(ref).replace(/:(\d+)$/, ":" + id + ":$1") : null;
    const iid = typeof ref === "object" ? ref.item : /^[a-z]\d-\d\d\.w\d+$/.test(String(ref)) ? String(ref) : null;
    const k = key || (iid && beforeById.get(iid) ? beforeById.get(iid).key : null);
    if (k) byKey.set(k, why); else unknown.push(JSON.stringify(ref));
  });
  return { byKey, unknown };
}
function buildStep(units) {
  const parts = readFiles();
  // names of the unused list that merged pieces now use enter the identities (the table itself is never rebuilt)
  const castF = path.join(S.specs, "cast.json");
  if (exists(castF)) { const raw = readJ(castF), added = raw.identities ? CAST.adoptNew(S.staged, raw) : []; if (added.length) { E.write(castF, raw); NOTE("cast identities: added " + added.join(", ") + " (first use)"); } }
  const castSheet = exists(castF) ? CAST.loadCast(castF) : null, IDS = (castSheet && castSheet.identities && castSheet.identities.names) || {};
  // the cast-check clashes the user deferred to the names task (fix/deferred-names.json `castCandidates`, by unit and
  // quoted sentence) are no work of the fix rounds; the gates still refuse new ones
  const defF = S.P("fix", "deferred-names.json");
  const T = S.targets, RP = I.requiredPhrases(S), cast = castSheet ? undeferred(CAST.castCheck(S.staged, castSheet), exists(defF) ? readJ(defF) : null) : [];
  const validator = I.validateStaged(S, S.staged), validatorAll = rawValidator(S.staged);
  const RS = restores(S), stats = {}, reopened = {};
  for (const id of units) {
    const u = stagedU(id), items = [], add = (it) => { items.push(it); return it; }, byPath = new Map(), all = allStrings(u);
    const target = (p, anchor) => Object.assign({ path: p, kind: kindOf(p), old: pieceOf(u, p) }, anchor ? { anchor } : {});
    const restoreOf = RS.filter((r) => r.unit === id);
    const f0 = workFile(id), before = exists(f0) ? readJ(f0) : null, beforeById = new Map(((before && before.items) || []).map((x) => [x.id, x])), attach = [];
    // every id the worklist ever gave, by key (an item off the list keeps its id there: an id is never given to another)
    const ids = Object.assign({}, (before && before.ids) || {}); ((before && before.items) || []).forEach((x) => { if (x.key && x.id && !ids[x.key]) ids[x.key] = x.id; });
    const idOwner = new Map(); Object.entries(ids).forEach(([k, v]) => { if (!idOwner.has(v)) idOwner.set(v, k); });
    // an id named in accepted-<unit>.json whose item is off the list is found by the record
    const accById = new Map(beforeById); idOwner.forEach((k, v) => { if (!accById.has(v)) accById.set(v, { id: v, key: k }); });
    // the orchestrator's decisions (levelread/accepted-<unit>.json, entries with `finding`): the items they name are closed
    const ACC = acceptedCloses(id, accById); ACC.unknown.forEach((x) => NOTE(id + ": " + E.rel(acceptedFile(id)) + ": no finding or item " + x));
    // 1. the level read: unit findings, then level findings that name this unit
    for (const [pn, j] of parts) {
      const list = findingsFor(pn, j, id);
      for (const [key, f, level] of list) {
        const sev = f.severity || "should";
        let paths = parseWhere(level ? whereFor(String(f.where), id) : f.where).filter((p) => getAt(u, p) !== undefined);
        // a target is the piece that holds the finding's quoted text: a path whose piece does not hold it is replaced by
        // the one piece of its kind that does (a reader's index can be off); never a piece by its index alone when the
        // quoted text is in the unit elsewhere. A named piece of a kind that holds none of the quoted texts stays (a finding
        // on "roleplay.scenario, roleplay.starter, listen[0].text" quotes only the opening line: the scenario and the
        // monologue are its pieces too); only a whole text or a part of a task or section, never an item of a list by its index
        const frags = quoteFrags(f), anchors = new Map();
        if (frags.length) {
          const at = frags.map((q) => [q, whereQuoted(u, q, all)]), holds = (p) => (at.find(([, ps]) => ps.includes(p)) || [])[0];
          const quotedKinds = new Set(at.flatMap(([, ps]) => ps.map(kindOf)));
          paths = uniq(paths.map((p0) => { if (holds(p0)) return p0; const alt = uniq(at.flatMap(([, ps]) => ps)).filter((x) => kindOf(x) === kindOf(p0) && !paths.includes(x)); return alt.length === 1 ? alt[0] : WHOLE_KINDS.has(kindOf(p0)) && !quotedKinds.has(kindOf(p0)) ? p0 : at.some(([, ps]) => ps.length) ? null : p0; }).filter(Boolean));
          paths.forEach((p) => { const q = holds(p); if (q) anchors.set(p, q); });
        }
        // a whole list of grammar examples: what is asked is more examples
        const exLists = !level && /^(grammar\[\d+\]\.examples\s*(,\s*|$))+$/.test(String(f.where).trim()) ? [...String(f.where).matchAll(/grammar\[(\d+)\]/g)].map((m) => m[1]) : [], exList = exLists.length ? exLists[0] : null;
        if (!paths.length && exList === null) paths = parseWhere(String(f.fix || "")).filter((p) => getAt(u, p) !== undefined);
        if ((!paths.length && exList === null) || PASSIM.test(String(f.where))) paths = uniq(paths.concat(String(f.quote || "").split(/ \/ |; | vs |\n/).flatMap((q) => findQuote(u, q.replace(/^['"]|['"]$/g, "")))));
        const covered = restoreOf.find((r) => (r.path && paths.includes(r.path)) || (/spec/.test(f.kind) && /kept|restore|word for word|weather drills|advert/i.test(f.problem) && (!r.path || f.where.includes(r.path.split("[")[0]))));
        const cl = ACC.byKey.get("read:" + key) || closedBy(id, f, level) || (covered ? "decision (c): restored by " + covered.key : null);
        const kinds = uniq(paths.map(kindOf));
        const cheap = /^drop/i.test(String(f.fix || "")) || (paths.length > 0 && kinds.every((k) => CHEAP_KINDS.has(k)) && paths.length <= 6);
        // a note that would cost a text is left out, unless its quoted text is still in the unit: then the owner decides
        const quoted = frags.some((q) => whereQuoted(u, q, all).length);
        // (A1 only: from A2 on, a note whose piece is found is an ordinary item, whatever it costs; README "Fix rounds")
        if (!cl && sev === "note" && !cheap && !quoted && (S.lv === "a1" || !paths.length)) continue;
        const suggestion = isS(f.fix) && !/^(rewrite|either|drop|add|move|replace|keep|split|mark|use|cut)\b/i.test(f.fix.trim()) && /[a-zàèéìòù]{3,}.*[.?!]/.test(f.fix) ? f.fix : null;
        const finding = Object.assign({ kind: f.kind, problem: f.problem, quote: f.quote, where: f.where, fix: f.fix, from: key }, f.add !== undefined ? { add: f.add } : {});
        const adds = level ? [] : addsOf(u, f), addSecs = adds.includes("drills") ? addSectionsOf(u, f).filter((g) => (u.grammar || [])[g]) : [];
        // a check of an earlier fix that names its item: the finding goes back to that item (reopened by the rules below)
        // the third check of the fixes (fixcheck7-9, owner 2026-12-11): every finding is an item of its own, with the owner's
        // ruling by its key (`about` names the item it checks; an addition such as a point is never reopened by a quote)
        const owner0 = f.item && beforeById.get(f.item), owner = owner0 && !OWN_ITEM_CHECKS.test(key) ? owner0 : null;
        if (owner && !cl) { attach.push({ owner, finding, paths, anchors, key, sev, cheap, rulings: rulingsFor(id, f) }); continue; }
        const it = { key: "read:" + key, from: "level read (" + key + ")", kind: paths.length || adds.length ? "replace" : exList !== null ? "add" : "review", severity: sev, cheap: cheap || exList !== null,
          finding: [finding], targets: paths.map((p) => target(p, anchors.get(p))) };
        if (adds.length) { it.adds = adds; if (addSecs.length) it.addSections = addSecs; }
        if (owner0) it.about = owner0.id;
        if (exList !== null && !paths.length) { it.add = { list: "grammar[" + exList + "].examples", count: 2, what: "examples the finding asks for" }; exLists.slice(1).forEach((g) => add(Object.assign(clone(it), { key: it.key + ":s" + g, add: { list: "grammar[" + g + "].examples", count: 2, what: "examples the finding asks for" } }))); }
        if (suggestion) it.suggestion = suggestion;
        rulingsFor(id, f).forEach((r) => it.finding.push({ kind: "decision", problem: r.why }));
        if (cl) { it.status = "closed"; it.closed = cl; }
        else if (level && /by script|cast sheet|calendar/i.test(f.problem) && /cast|names?/i.test(f.problem) && /consistency|cast|names?/i.test(String(f.kind || "") + " " + f.problem)) { it.status = "closed"; it.closed = "the cast check (tools/content/cast.js, specs/a1/cast.json) does this by script, with the spare names' table (decision (o)); its candidates are items of their own"; }
        else if (level && PASSIM.test(String(f.where)) && !/spell/i.test(f.problem)) { it.status = "decide"; it.decide = "a level-wide finding no decision covers yet (owner): " + f.problem.slice(0, 200); }
        // decision (e) closes a level finding on spelling only for what the scan below makes items of: every quoted text
        // still in this unit must be in a piece the scan names (else the finding stays open here)
        else if (/spell/i.test(f.problem) && level && frags.every((q) => whereQuoted(u, q, all).every((p) => SPELL_CAPS.test(String(JSON.stringify(pieceOf(u, p)))) || SPELL_OTHER.test(String(JSON.stringify(pieceOf(u, p))))))) { it.status = "closed"; it.closed = "decision (e): one spelling convention (README section 2); the spelled pieces of this unit are items of their own (scan)"; }
        // from A2 on, the owner decides only a finding that says the specification should change (a2-01: notes such as "add
        // the line A tutti gli inquilini to the notice" waited for a decision none of them needed)
        else if (S.lv !== "a1" && SPEC_CHANGE(f)) { it.status = "decide"; it.decide = "the finding says the specification should change: the owner decides"; }
        else if (S.lv === "a1" && !cheap && sev === "note") { it.status = "decide"; it.decide = "a note that would cost a text, whose quoted text is still in the unit: the owner decides whether it is worth a round"; }
        else if (!paths.length && exList === null && !adds.length) { it.status = "decide"; it.decide = "no piece of the unit could be found from the finding's `where` and quote: needs a person to name it"; }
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
    // a reading over validate.js's range for the level (A1: 100 words; the specification allows 110): the fix gate keeps
    // both, so it is shortened
    const rCap = textBounds(I.countsOf(S, id), S.Lv).reading[1], overR = (m) => Number((/: reading length (\d+) words/.exec(m) || [])[1]) > rCap;
    validatorAll.filter((m) => m.startsWith(id + ": ") && overR(m)).forEach((m) => add({ key: "validator:reading-length", from: "validate.js --full", kind: "replace", severity: "must", cheap: false, finding: [{ kind: "validator", problem: m.slice(id.length + 2) + ": shorten the reading to at most " + rCap + " words (validate.js) and keep its questions and true or false right" }], targets: [target("reading")] }));
    validatorAll.filter((m) => m.startsWith(id + ": ") && validator.indexOf(m) < 0 && !overR(m)).forEach((m) => add({ key: "validator:" + m.slice(id.length + 2), from: "validate.js --full", kind: "review", severity: "note", status: "closed",
      closed: "validate.js applies today's levels' rule; the rebuilt level's targets.json differs on purpose (headwords per unit, 20 phrases plus the required ones, no writing task 1 in a1-13, a1-17, a1-20): validate.js must read the staged level's targets (owner)", finding: [{ kind: "validator", problem: m.slice(id.length + 2) }], targets: [] }));
    // 3. the cast check: candidates for the writer to judge
    // a spare name against its identity (authoritative table): one item for the unit with every clash, never a candidate
    const idClash = cast.filter((c) => c.unit === id && IDS[c.person] && /^(a|b|c|g\/c|g\/b): /.test(c.rule) && !/^a: travels/.test(c.rule) && piecePath(c.path) && getAt(u, piecePath(c.path)) !== undefined);
    if (idClash.length) add({ key: "spare:" + id, from: "identity table (cast.json identities)", kind: "replace", severity: "must", cheap: true,
      finding: idClash.map((c) => ({ kind: "cast (identity)", problem: "the spare names' identity table: " + c.detail + (IDS[c.person] && IDS[c.person].secondOf ? "" : "") + ". Change the sentence so that " + c.person + " keeps the identity (" + identityLine(IDS[c.person]) + "), or use a name whose identity fits, or a name of the unused list", quote: c.quote })),
      targets: uniq(idClash.map((c) => piecePath(c.path))).map((p) => target(p)) });
    // a form's accepted answers agree in gender with the person it is about
    (u.realia || []).forEach((r, i) => { const bad = castSheet ? CAST.formGender(castSheet, r) : []; if (bad.length) add({ key: "gender:realia[" + i + "].fields", from: "form gender rule", kind: "replace", severity: "must", cheap: true, finding: bad.map((b) => ({ kind: "form", problem: "field " + b.label + ": " + b.why + " (every accepted answer agrees with the person; leave the other gender out)", quote: null })), targets: [target("realia[" + i + "].fields")] }); });
    cast.filter((c) => c.unit === id && !idClash.includes(c)).forEach((c) => {
      const p = piecePath(c.path); if (!p || getAt(u, p) === undefined) return;
      const ex0 = byPath.get(p), ex = ex0 && !ex0.status ? ex0 : null, f = { kind: "cast (candidate)", problem: "cast check, rule " + c.rule + ": " + c.detail + (c.person ? " (" + c.person + ")" : ""), quote: c.quote };
      if (ex) { ex.finding.push(f); return; }
      if (items.some((y) => y.key === "cast:" + p + ":" + c.rule)) return;
      const it = add({ key: "cast:" + p + ":" + c.rule, from: "cast check", kind: "replace", severity: "should", candidate: true, cheap: CHEAP_KINDS.has(kindOf(p)), finding: [f], targets: [target(p)] });
      if (!ex0) byPath.set(p, it);
    });
    // 4. decision (c): restorations
    restoreOf.forEach((r) => add(Object.assign({ key: r.key, from: "decision (c)", kind: r.auto ? "restore" : "restore", severity: "must", cheap: !!r.auto, finding: [{ kind: "spec", problem: "restore " + r.what }], targets: r.path ? [target(r.path)] : [], restore: { from: r.source.from, piece: r.source.piece, questions: r.source.questions, drills: r.source.drills, spec: r.spec } }, r.auto ? { auto: true } : {})));
    // 5. decision (d), the parity floor, and the practice targets: every gap coverage.js lists becomes an addition
    coverageItems(u).forEach((it) => add(it));
    // 6. decisions (e) and (f): spelling aloud as letter names in the one convention (spoken lines, and any statement,
    // drill or phrase that spells); spoken prices, times and figures in words (before a1-13 never digits)
    const scan = (p, t, spoken) => {
      const why = [];
      if (SPELL_CAPS.test(t)) why.push("decision (e): spelled as bare capitals; the level writes letter names as words, separated by commas, in the one convention of a1-01 (`doppia vu, a, elle, cappa, e, erre`); capitals are for printed forms only");
      if (SPELL_OTHER.test(t)) why.push("decision (e): letter names of another convention (`vu doppia`, `kappa`); the level's one convention is a1-01's: `doppia vu`, `cappa`");
      if (spoken && DIGIT_SPOKEN.test(t)) why.push("decision (f): a price, a time or a figure in digits in a spoken line; write it as it is said, in words" + (id < "a1-13" ? " (never a 24-hour time before a1-13)" : ""));
      if (!why.length) return;
      const ex = byPath.get(p); if (ex && !ex.status) { why.forEach((w) => { if (!ex.finding.some((ff) => ff.problem === w)) ex.finding.push({ kind: "decision", problem: w, quote: t }); }); return; }
      const it = add({ key: "scan:" + p, from: "decisions (e), (f)", kind: "replace", severity: "should", cheap: kindOf(p) !== "text", finding: why.map((w) => ({ kind: "decision", problem: w, quote: t })), targets: [target(p, t.length >= 12 ? t : undefined)] }); byPath.set(p, it);
    };
    [["dialogue", "lines"], ["pratica", "lines"]].forEach(([h, l]) => ((u[h] || {})[l] || []).forEach((line, j) => scan(h + "." + l + "[" + j + "]", String(line[1] || ""), true)));
    ((u.pratica || {}).phrases || []).forEach((y, j) => scan("pratica.phrases[" + j + "]", String(y[1] || ""), true));
    (u.phrases || []).forEach((y, j) => scan("phrases[" + j + "]", String(y[0] || ""), false));
    (u.drills || []).forEach((d, j) => scan("drills[" + j + "]", String(d.q || "").replace("___", d.a || "___"), false));
    ["dialogue", "pratica", "reading"].concat((u.realia || []).map((r, i) => "realia[" + i + "]"), (u.listen || []).map((r, i) => "listen[" + i + "]")).forEach((h) => ((getAt(u, h) || {}).tf || []).forEach((t, j) => scan(h + ".tf[" + j + "]", String(t[0] || ""), false)));
    (u.listen || []).forEach((m, i) => { if (DIGIT_SPOKEN.test(m.text) || SPELL_CAPS.test(m.text) || SPELL_OTHER.test(m.text)) { const p = "listen[" + i + "]"; const w = "decisions (e), (f): a monologue is spoken: prices, times, figures and spellings as they are said, in words"; const ex = byPath.get(p); if (ex) ex.finding.push({ kind: "decision", problem: w }); else { const it = add({ key: "scan:" + p, from: "decisions (e), (f)", kind: "replace", severity: "should", cheap: false, finding: [{ kind: "decision", problem: w }], targets: [target(p)] }); byPath.set(p, it); } } });
    // decision (h): `se` before a1-13 (where it is taught) is rewritten
    if (id < "a1-13") allStrings(u).forEach(([p0, s]) => { const p = piecePath(p0); if (!p || /\.en$|\]\[(1|3)\]$|setting/.test(p0) || !/(^|[^\p{L}'])[Ss]e (?!stess)/u.test(s) || !L.langOf || L.langOf(s) !== "it") return; if (items.some((y) => y.key === "se:" + p)) return; add({ key: "se:" + p, from: "decision (h)", kind: "replace", severity: "should", cheap: CHEAP_KINDS.has(kindOf(p)), finding: [{ kind: "decision", problem: "decision (h): `se` is taught in a1-13; a sentence with se before it is rewritten without it", quote: s }], targets: [target(p)] }); });
    // 7. the owner's decisions that ask for a piece by name (README section 7, 2026-12-11)
    decisionItems(u).forEach((it) => {
      if (items.some((y) => y.key === it.key)) return;
      const p = (it.targets[0] || {}).path, ex = p && it.kind === "replace" && items.find((y) => !y.status && y.kind === "replace" && y.targets.some((x) => x.path === p));
      if (ex) { it.finding.forEach((f) => { if (!ex.finding.some((x) => x.problem === f.problem)) ex.finding.push(f); }); ex.decided = uniq((ex.decided || []).concat([it.key])); return; }
      add(it);
    });
    // 8. a check of an earlier fix goes back to the item it checks (that item is reopened by the rules below); if the
    // build no longer makes that item, the finding is an item of its own
    attach.forEach((a) => {
      const hit = items.find((y) => y.key === a.owner.key);
      if (hit) { hit.finding.push(a.finding); a.rulings.forEach((r) => { if (!hit.finding.some((x) => x.problem === r.why)) hit.finding.push({ kind: "decision", problem: r.why }); }); a.paths.forEach((p) => { if (!hit.targets.some((t) => t.path === p)) hit.targets.push(target(p, a.anchors.get(p))); }); hit.checked = uniq((hit.checked || []).concat([a.key])); return; }
      add(Object.assign({ key: "read:" + a.key, from: "level read (" + a.key + ")", about: a.owner.id, kind: a.paths.length ? "replace" : "review", severity: a.sev, cheap: a.cheap, finding: [a.finding].concat(a.rulings.map((r) => ({ kind: "decision", problem: r.why }))), targets: a.paths.map((p) => target(p, a.anchors.get(p))) }, a.paths.length ? {} : { status: "decide", decide: "no piece of the unit could be found from the finding's `where` and quote: needs a person to name it" }));
    });
    // keep what an earlier build and the rounds since recorded (status, history, and the targets as the rounds knew them), by key
    const was = new Map(((before && before.items) || []).map((x) => [x.key, x]));
    // ids: an item keeps its id; a new one takes the next free number (never one an earlier build gave)
    let top = topId({ lastId: before && before.lastId, ids, items: (before && before.items) || [] });
    const newId = (key) => { const k = ids[key]; if (k && idOwner.get(k) === key && !(beforeById.has(k) && beforeById.get(k).key !== key)) return k; const n = id + ".w" + pad(++top); ids[key] = n; idOwner.set(n, key); return n; };
    const next = items.map((it) => {
      const o = was.get(it.key);
      // closed by the orchestrator's decision (accepted-<unit>.json), unless it is done already (a coverage gap listed now is
      // not done, whatever a round recorded: a2-04.w26, `phrase:Sono allergico a ...`)
      if (ACC.byKey.has(it.key) && !(o && o.status === "done" && !COVERAGE_KEY.test(it.key)) && it.status !== "closed") { it.status = "closed"; it.closed = ACC.byKey.get(it.key); delete it.decide; }
      const y = Object.assign({ id: o ? o.id : newId(it.key) }, it); if (!y.status) y.status = "open";
      // a `resolved` verdict an earlier build lost (it kept only status and history) is read back from its round's result
      if (o && !o.resolved) { const back = resolvedFromRounds(id, o); if (back) o.resolved = back; }
      if (o) {
        ["status", "history", "accepted", "merged", "resolved", "ownerPaths", "inParts", "partial", "waitsFor", "doneWith"].forEach((k) => { if (o[k] !== undefined && !(k === "status" && (["accepted", "done"].indexOf(o[k]) < 0 || it.status === "closed" || (o[k] === "done" && /^gender:/.test(it.key))))) y[k] = o[k]; });
        // the pieces an item was worked on stay its targets (their old values are what the finding named), with the new
        // targets a check of the fix adds; a target's path follows its piece (found by its old value)
        if ((o.targets || []).length && ((o.history || []).length || o.status !== "open")) { const keep = clone(o.targets); it.targets.forEach((t) => { if (!keep.some((k) => k.path === t.path || same(k.old, t.old))) keep.push(t); }); keep.forEach((t) => { const nt = it.targets.find((z) => same(z.old, t.old)); if (nt && nt.anchor && !t.anchor) t.anchor = nt.anchor; }); y.targets = keep; }
        // kept twice by the writer: it stays with the owner (a build does not send it back to the writer)
        { const hs = o.history || [], sw = hs.findIndex((h) => h.sweep), kk = sw >= 0 && hs.slice(sw).some((h) => /kept by the writer/.test(h.result || ""));
          if (y.status === "open" && ((o.status === "decide" && /^kept twice/.test(String(o.decide || ""))) || (kk && o.status === "open" && (it.finding || []).some((f) => quoteFrags(f).some((q) => whereQuoted(u, q, allStrings(u)).length))))) { y.status = "decide"; y.decide = o.decide || "kept twice by the writer while its quoted text is still in the unit (" + hs[sw].sweep + ")"; } }
        if (o.status === "closed" && y.status !== "closed" && !(ofLevel(OWNER, {})[id + "|" + it.key] || {}).close) y.history = (o.history || []).concat([{ round: "build", result: "reopened: the decision that closed it (" + String(o.closed || "").slice(0, 120) + ") does not name this finding's kind and quoted text" }]);
      }
      y.history = y.history || [];
      // an owner's decision added to an item already done asks for it again
      (it.decided || []).forEach((k) => { if (y.status === "done" && !y.history.some((h) => h.decision === k)) { y.status = "open"; y.history.push({ round: "build", decision: k, result: "reopened: an owner's decision asks for more (" + k + ")" }); } });
      return y;
    });
    // items the rounds made (a clash with a restored text, an exercise that no longer holds) and items of an earlier build
    // still at work stay as they are; a coverage gap that is closed now closes its item
    ((before && before.items) || []).forEach((o) => { if (next.some((y) => y.key === o.key)) return; if (/^(need|point|phrase|present|parityform):/.test(o.key)) { if (o.status === "open") { const y = clone(o); y.status = "done"; y.history = (y.history || []).concat([{ round: "build", result: "coverage no longer lists it" }]); next.push(y); } else next.push(o); return; } if (/^(clash|dep|validator|note):/.test(o.key) || o.status !== "open") next.push(o); });
    // a gap coverage lists today is open, whatever an earlier round recorded (an addition merged in part)
    const listed = new Set(items.map((x) => x.key));
    next.forEach((y) => { if (listed.has(y.key) && COVERAGE_KEY.test(y.key) && !["open", "accepted", "closed"].includes(y.status)) { y.status = "open"; y.history = (y.history || []).concat([{ round: "build", result: "coverage still lists it: " + y.finding[0].problem }]); } });
    // a keep on a kept vocabulary example that contradicts the cast sheet is asked again: its example may be replaced now
    next.forEach((y) => { const t = y.targets[0]; if (y.status === "done" && (y.history || []).some((h) => /kept by the writer/.test(h.result)) && t && t.kind === "vocab" && keptEntry(getAt(u, t.path)) && y.finding.some((f) => /cast/.test(f.kind || ""))) { y.status = "open"; y.history = y.history.concat([{ round: "build", result: "asked again: a kept example that contradicts the cast sheet may now be replaced (headword and English stay)" }]); } });
    // an item grouped into another (one answer for the pieces they share) follows it: done with it (then checked like any
    // done item), waiting with it while it is accepted; regrouped below while it is open
    const follow = (y) => { const o = was.get(y.key); if (!o || o.status !== "grouped") return false; const p = next.find((z) => z.id === o.groupedInto);
      if (p && (p.status === "done" || p.status === "accepted")) { y.status = p.status === "done" ? "done" : "grouped"; y.groupedInto = p.id; if (p.resolved) y.resolved = p.resolved; if (p.status === "done" && !(y.history || []).some((h) => h.group === p.id && h.round === "build")) y.history = (y.history || []).concat([{ round: "build", group: p.id, result: "done with its group (" + p.id + ")" }]); return true; } return false; };
    next.forEach((y) => follow(y));
    // "done" means the finding is gone (rule 2): every done item is checked again; what remains reopens it and is said. An
    // item done with its group at a merge (`doneWith`: the lead's change was written against its finding, judged by the
    // readers and merged) is not: it stays done
    const ctx = mergedCtx(id);
    next.forEach((y) => { if (y.status !== "done" || y.doneWith) return; const rem = remainsOf(u, y, ctx); if (!rem.length) return; y.status = "open"; y.history = (y.history || []).concat([{ round: "build", result: "reopened: what the finding names is still there", why: rem }]); (reopened[id] = reopened[id] || []).push(y.id); });
    next.forEach((y) => { if (y.status === "open" && !(ofLevel(OWNER, {})[id + "|" + y.key] || {}).close && (y.history || []).some((h) => /^reopened: the decision/.test(h.result)) && !(reopened[id] || []).includes(y.id)) (reopened[id] = reopened[id] || []).push(y.id); });
    // the sweep (rule 4): a finding whose quoted text is still in the unit, that no live item answers for and no decision
    // closes, opens its item again (a writer's keep of it included: kept a second time, it goes to the owner)
    { const sw = sweepOf({ units: [u] }, S.P("levelread"), null, next).filter(unanswered);
      sw.forEach((x) => {
        const y = x.item && next.find((z) => z.id === x.item.id);
        if (!y) return;
        const prev = (y.history || []).filter((h) => h.sweep === x.key).length, keptAgain = prev && (y.history || []).slice((y.history || []).map((h) => h.sweep).indexOf(x.key)).some((h) => /kept by the writer/.test(h.result || ""));
        y.status = keptAgain ? "decide" : "open"; if (keptAgain) y.decide = "kept twice by the writer while its quoted text is still in the unit (" + x.key + ")";
        y.history = (y.history || []).concat([{ round: "build", sweep: x.key, result: "reopened by the sweep: the quoted text of " + x.key + " is still in the unit", why: x.where.map((w) => w.at.join(", ") + ": " + w.quote) }]);
        if (!(reopened[id] || []).includes(y.id)) (reopened[id] = reopened[id] || []).push(y.id);
      }); }
    // items that name the same piece (or the same text, or a quoted text in one piece) are one item: the writer answers
    // once for the piece; the others are kept as aliases of the first (status `grouped`, `groupedInto`)
    next.forEach((y) => ownerRule(id, y, u));
    // an item an earlier build reopened only for a piece still as found, whose quoted texts are all gone now, is done (fault 4
    // of the fourth pass: quotes gone means done)
    next.forEach((y) => { const last = (y.history || []).slice(-1)[0]; if (y.status !== "open" || !["replace", "restore"].includes(y.kind) || !last || last.round !== "build" || !/^reopened: what the finding names is still there/.test(last.result)) return;
      if (!(last.why || []).every((w) => /^the piece .* is still as the finding found it$/.test(w)) || !(y.finding || []).some((f) => f.quote && quoteFrags(f).length) || remainsOf(u, y, ctx).length) return;
      y.status = "done"; y.history = y.history.concat([{ round: "build", result: "done: every quoted text of its findings is gone (a piece still as found is no reason on its own)" }]); });
    // an item a merge left open ("merged, but not done") with nothing remaining now (a rule of what remains changed since) is
    // done
    next.forEach((y) => { const last = (y.history || []).slice(-1)[0]; if (y.status !== "open" || !last || last.round !== "merge" || !/^merged, but not done/.test(last.result || "") || remainsOf(u, Object.assign({}, y, { status: "done" }), ctx).length) return;
      y.status = "done"; y.history = y.history.concat([{ round: "build", result: "done: nothing its merge left remains (its quoted texts are gone and its accepted changes are in the file or replaced by later ones)" }]); });
    // an item a build reopened while it lost its `resolved` verdict is done again once that verdict holds and nothing else
    // remains (after the owner's rulings, which may open it again)
    next.forEach((y) => { if (!["open", "decide"].includes(y.status) || !y.resolved || remainsOf(u, y, ctx).length) return; const lh = (y.history || []).slice().reverse().find((h) => h.round !== "build");
      if (!lh || !/^resolved/.test(lh.result)) return; y.status = "done"; delete y.decide; y.history = y.history.concat([{ round: "build", result: "done: its resolved verdict holds (the pieces holding the quote are what the readers saw) and nothing else remains" }]); });
    // a missing-something finding whose named words or phrases are all in the unit now (coverage.js's own rules: the
    // must-recycle list, the required phrases) needs no reader: its item is done when nothing else of it remains
    next.forEach((y) => { if (y.status !== "open" || !["replace", "review"].includes(y.kind)) return; const set = (y.finding || []).filter((f) => settledMissing(u, f));
      if (!set.length || remainsOf(u, y, ctx).length) return;
      y.status = "done"; y.history = (y.history || []).concat([{ round: "build", result: "done by the build: what its finding says is missing is in the unit now (coverage.js's rule): " + set.flatMap((f) => namedMissing(u, f)).map((x) => x.what + " (" + x.at.join(", ") + ")").join("; ") }]); });
    // an item grouped into one that the rules above made done in this build follows it too (else it would be grouped again
    // as an item of its own), checked like any done item
    next.forEach((y) => { if (y.status !== "open") return; const t = clone(y); if (!follow(t) || t.status !== "done" || remainsOf(u, t, ctx).length) return; Object.assign(y, t); });
    const accClosed = next.filter((y) => y.status === "closed" && ACC.byKey.has(y.key)); if (accClosed.length) NOTE(id + ": closed by the orchestrator (" + E.rel(acceptedFile(id)) + "): " + accClosed.map((y) => y.id).join(", "));
    groupItems(u, next);
    const W = { unit: id, built: new Date().toISOString().slice(0, 10), note: "fix worklist (tools/content/README.md, Fix rounds); status: open (for the next fix round), accepted (waiting for fix merge), done (and checked: nothing the finding names is left; `resolved`: two readers found the quoted text no longer a fault), closed (by a decision that names the finding), decide (needs the owner), grouped (one answer with the item `groupedInto` names; `doneWith`: done at a merge with the item it was grouped into); `ids`: every id ever given, by key (never given again)", lastId: top, ids, items: next };
    saveWork(W);
    const by = {}; next.forEach((y) => { const k = y.status + "/" + y.kind; by[k] = (by[k] || 0) + 1; }); stats[id] = by;
  }
  Object.entries(stats).forEach(([id, by]) => NOTE(id + ": " + Object.entries(by).map(([k, n]) => k + " " + n).join(", ") + ((reopened[id] || []).length ? "; reopened " + reopened[id].join(", ") : "")));
  E.write(S.P("fix", "reopened.json"), { built: new Date().toISOString(), reopened });
  if (S.staged.exam && !E.opt("--units")) examBuild(parts);
  NOTE("worklists in " + E.rel(S.P("fix")));
}
// the `resolved` record of an item from the results of the rounds whose history says two readers resolved it (the values of
// the pieces as the readers were shown them)
function resolvedFromRounds(id, o) {
  let out = null;
  (o.history || []).filter((h) => Number.isInteger(h.round) && /^resolved: both readers/.test(h.result || "")).forEach((h) => {
    const f = S.P("fix", id + ".r" + h.round + ".result.json"); if (!exists(f)) return;
    readJ(f).accepted.filter((g) => g.id === o.id && g.action === "resolved" && g.resolve).forEach((g) => {
      const vals = (g.resolve.pieces || []).map((x) => x.value), qs = g.resolve.quotes || [];
      out = { round: h.round, why: g.why, quotes: uniq(((out && out.quotes) || []).concat(qs)), at: Object.assign({}, (out && out.at) || {}, Object.fromEntries(qs.map((q) => [q, vals]))) };
    });
  });
  return out;
}
// the pieces an item names, as keys: its targets' paths, the paths where the quoted texts of its findings are now, and for a
// line, setting, whole text or an exercise on a text, the text it belongs to (an item on a line may change any line of its
// text, and an item on a text may change the exercises on it: a2-01.w20 on listen[0].questions[1] and a2-01.w22 on
// listen[0] both wanted the question, and w20's `resolved` pointed at w22's change; two items that may change one piece
// are one item, answered once)
const TEXT_KINDS = new Set(["line", "setting", "text"]), EXERCISE_KINDS = new Set(["tf", "question", "order", "form"]);
function namedKeys(u, it, all) {
  const keys = new Set(), put = (p) => { if (!p) return; keys.add("p:" + p); if (TEXT_KINDS.has(kindOf(p)) || (EXERCISE_KINDS.has(kindOf(p)) && holderPath(p))) keys.add("t:" + holderPath(p)); };
  (it.targets || []).forEach((t) => put(t.path));
  (it.finding || []).forEach((f) => { if (!f.quote || ADDING(f)) return; quoteFrags(f).forEach((q) => whereQuoted(u, q, all).forEach((p) => put(piecePath(p)))); });
  return keys;
}
// group the open replacements of a unit that share a key: the lowest id carries every finding and target, the others are
// its aliases
function groupItems(u, items) {
  const all = allStrings(u), open = items.filter((y) => y.status === "open" && y.kind === "replace" && !y.auto);
  const par = open.map((x, i) => i), f = (i) => (par[i] === i ? i : (par[i] = f(par[i]))), seen = new Map();
  open.forEach((y, i) => namedKeys(u, y, all).forEach((k) => { if (seen.has(k)) par[f(i)] = f(seen.get(k)); else seen.set(k, i); }));
  const groups = new Map(); open.forEach((y, i) => groups.set(f(i), (groups.get(f(i)) || []).concat([y])));
  const num = (y) => Number((/\.w(\d+)$/.exec(y.id) || [])[1] || 0);
  for (const g of groups.values()) {
    if (g.length < 2) continue;
    g.sort((a, b) => num(a) - num(b));
    const p = g[0], rest = g.slice(1);
    // (run again by prepare: an item grouped earlier keeps its place; a primary grouped into another brings its aliases)
    p.aliases = uniq((p.aliases || []).concat(rest.flatMap((y) => [y.id].concat(y.aliases || []))));
    rest.forEach((y) => {
      y.finding.forEach((fd) => { if (!p.finding.some((x) => x.problem === fd.problem && x.quote === fd.quote)) p.finding.push(Object.assign({ item: y.id }, fd)); });
      (y.targets || []).forEach((t) => { if (!p.targets.some((x) => x.path === t.path)) p.targets.push(clone(t)); });
      if (y.suggestion && !p.suggestion) p.suggestion = y.suggestion;
      if ((y.inParts || []).length) p.inParts = (p.inParts || []).concat(y.inParts);
      (y.aliases || []).forEach((a) => { const z = items.find((x) => x.id === a); if (z) z.groupedInto = p.id; }); delete y.aliases;
      y.status = "grouped"; y.groupedInto = p.id;
    });
    p.candidate = g.every((y) => y.candidate) || undefined; if (!p.candidate) delete p.candidate;
    if (g.some((y) => y.severity === "must")) p.severity = "must";
    p.cheap = g.every((y) => y.cheap); if (g.some((y) => y.rebased)) p.rebased = true;
  }
}
// The mock exam's worklist (fix/exam.work.json): each level-read finding on `exam.<part>[n]` names the piece key it replaces
// (`examwriting:0` ...; the key the exam merge took for that slot); a decision closes what it names; an item is done when
// its quoted text is gone from the exam. Decision (m): writing task 1 and the other three repeated tasks and the phone
// number used twice are replaced; the examiner's questions stay in tu.
// the owner's rulings on the exam findings of the third check (fixcheck9; README section 7, ruling b), by finding key: the
// ruling goes with the finding to the writer; `paths` names the pieces when the finding's `where` does not
const EXAM_RULINGS = { a1: {
  "fixcheck9:exam:0": { ruling: "owner, 2026-12-11 (ruling b): the model drops the reflexive passato prossimo (not taught at A1): `È stata una bella serata.` in place of `Mi sono divertita tanto.`" },
  "fixcheck9:exam:1": { ruling: "owner, 2026-12-11 (ruling b): writing[2] becomes a task no unit sets: a note to a neighbour while you are away (what to do, when you are back, thanks); its model is near none of the units' sentences" },
  "fixcheck9:exam:2": { paths: ["exam.questions[0]", "exam.questions[1]", "exam.questions[3]", "exam.questions[9]"], ruling: "owner, 2026-12-11 (ruling b): the model answers of the examiner's questions are one consistent candidate who is not a person of the cast's stories or of the identity table: French, from Parigi, a nurse (infermiera), 32, who speaks French and English; every answer agrees with the others (the name: EXAM_OWNER_ITEMS, sixth pass)" },
  "fixcheck9:exam:3": { ruling: "owner, 2026-12-11 (ruling b): the speaking model does not open with a unit's example sentence (a1-10: `Il Natale è la mia festa preferita.`), nor follow one" },
  // the fourth check of the fixes (fixcheck10, lead 2026-12-11): both notes are fixed
  "fixcheck10:exam:0": { ruling: "lead, 2026-12-11: Chiara's identity (cast.json identities) does not fit a friend Laura invites in Bologna: use a name of the identity table's unused list, or one whose identity fits; keep the rest of the model" },
  // owner, 2026-12-11 (before the switch): supersedes the lead's ruling ("not allowed as an exam chunk") and closes the item
  "fixcheck10:exam:1": { close: "owner, 2026-12-11 (before the switch): `dare da mangiare a` is allowed in the exam's model as a fixed everyday chunk (allow/exam.json); the model stays as it is" },
  "fixcheck9:exam:4": { ruling: "owner, 2026-12-11 (ruling b): the speaking model does not open with a unit's example sentence (a1-02: `Il Portogallo è piccolo, ma molto bello.`): another country or another opening" },
} };
// The owner's items on the exam that no finding names (sixth pass, 2026-12-11; README section 7): `part` and the `quote`
// (a whole word) the pieces of that part must lose. The speaking models are separate sample answers, not the candidate of
// the examiner's questions, so only `questions` is named.
const EXAM_OWNER_ITEMS = { a1: [
  { key: "candidate", part: "questions", quote: "Marie", ruling: "owner, 2026-12-11 (sixth pass): the model candidate of the examiner's questions is not a person of the cast. Marie is a cast classmate (a1-01, a1-02): the candidate takes a name that is neither on the cast sheet nor in the identity table nor in its unused list: Sophie (allowed for the exam only, allow/exam.json). The candidate stays French, from Parigi, infermiera, 32; change only the name (`Mi chiamo Sophie.`)" },
] };
const examHolding = (ex, x) => ((ex || {})[x.part] || []).map((w, i) => (new RegExp("(^|[^\\p{L}])" + x.quote + "(?![\\p{L}])", "u").test(JSON.stringify(w)) ? i : -1)).filter((i) => i >= 0);
function examBuild(parts) {
  const ex = S.staged.exam, keys = I.examKeys(S), f = S.P("fix", "exam.work.json"), before = exists(f) ? readJ(f) : { items: [] }, was = new Map(before.items.map((x) => [x.key, x]));
  const PART = { writing: "examwriting", forms: "examform", speaking: "examspeaking", questions: "examq" }, items = [], js = (v) => xnorm(JSON.stringify(v));
  for (const [pn, j] of parts) [].concat(((j.units || {}).exam || []).map((x, k) => [pn + ":exam:" + k, x]).filter(([, x]) => x), (j.level || []).map((x, k) => [pn + ":level:" + k, x]).filter(([, x]) => x && /\bexam\./.test(String(x.where)))).forEach(([key, x]) => {
    const rul = ofLevel(EXAM_RULINGS, {})[key], dec = decisionFor("exam", x, true), refs = [...String(rul && rul.paths ? rul.paths.join(" ") : x.where).matchAll(/exam\.(writing|forms|speaking|questions)\[(\d+)\]/g)];
    const frags = quoteFrags(x), there = frags.filter((q) => js(ex).includes(xnorm(q).replace(/"/g, '\\"')));
    refs.forEach((m, n) => {
      const part = m[1], i = Number(m[2]), piece = (keys[part] || [])[i] || PART[part] + ":" + i, k = key + (refs.length > 1 ? ":" + n : "");
      // decision (m) asks for every one of these: a note is a "should" here
      const old = (ex[part] || [])[i], o = was.get(k), sev = x.severity === "note" ? "should" : x.severity || "should", first = o && o.first !== undefined ? o.first : old;
      const it = { id: o ? o.id : "exam.w" + pad(items.length + 1), key: k, piece, path: "exam." + part + "[" + i + "]", severity: sev, finding: [Object.assign({ from: key }, x)].concat(rul ? [{ kind: "decision", problem: rul.close || rul.ruling }] : []), first, old, status: "open", history: (o && o.history) || [] };
      // done: the piece is no longer the one the finding saw, and (when the quote is about this piece) its quoted text is gone
      const own = refs.length === 1 || n === 0;
      if (rul && rul.close) { it.status = "closed"; it.closed = rul.close; }
      else if (dec) { it.status = "closed"; it.closed = dec.why; }
      else if (!same(first, old) && !(own && there.length)) it.status = "done";
      items.push(it);
    });
  });
  // the exam gate on the exam as it stands (owner, 2026-12-11): a writing or speaking task that repeats a unit's task (same
  // topic and a model sentence near the unit's), and a telephone number used twice (in a unit or in the exam), get items
  { const ut = I.examUnitTasks(S), nextId = () => "exam.w" + pad(Math.max(0, ...items.map((y) => Number(/w(\d+)$/.exec(y.id)[1])), ...before.items.map((y) => Number((/w(\d+)$/.exec(y.id) || [0, 0])[1]))) + 1);
    const gate = (k, part, i, why, quote) => { const o = was.get(k), old = ex[part][i], first = o && o.first !== undefined ? o.first : old;
      items.push({ id: o ? o.id : nextId(), key: k, piece: (keys[part] || [])[i] || PART[part] + ":" + i, path: "exam." + part + "[" + i + "]", severity: "must", finding: [{ from: "exam gate", kind: "exam", severity: "must", problem: why, quote, fix: "write a task on a topic no unit uses for its writing, speaking or role-play (the packet lists them), with its own model" }], first, old, status: "open", history: (o && o.history) || [] }); };
    ["writing", "speaking"].forEach((part) => (ex[part] || []).forEach((w, i) => { if (items.some((y) => y.path === "exam." + part + "[" + i + "]" && y.status === "open")) return; const r = I.examRepeat(w, ut); if (r) gate("gate:repeat:" + part + "[" + i + "]", part, i, I.examRepeatWhy(r), r.pair ? r.pair[0] : w.prompt); }));
    phoneClashes(S.staged.units, ex).forEach((x) => { if (!items.some((y) => y.path === "exam." + x.part + "[" + x.i + "]" && y.status === "open")) gate("gate:phone:" + x.n + ":" + x.part + "[" + x.i + "]", x.part, x.i, "the telephone number " + x.n + " is used already (" + x.first + "): every number is used once", x.n); });
    // the owner's items on the exam (EXAM_OWNER_ITEMS): open on each piece of the part that still holds the quoted text;
    // an earlier item whose piece no longer holds it is done
    ofLevel(EXAM_OWNER_ITEMS, []).forEach((x) => { const hold = examHolding(ex, x);
      hold.forEach((i) => { const k = "owner:" + x.key + ":" + x.part + "[" + i + "]", o = was.get(k), old = ex[x.part][i];
        items.push({ id: o ? o.id : nextId(), key: k, piece: (keys[x.part] || [])[i] || PART[x.part] + ":" + i, path: "exam." + x.part + "[" + i + "]", severity: "must", finding: [{ from: "owner ruling", kind: "decision", severity: "must", problem: x.ruling, quote: x.quote }], first: o && o.first !== undefined ? o.first : old, old, status: "open", history: (o && o.history) || [] }); });
      before.items.filter((o) => o.key.startsWith("owner:" + x.key + ":") && !items.some((y) => y.key === o.key)).forEach((o) => items.push(Object.assign({}, o, { status: "done" }))); }); }
  // the examiner's questions: decision (m) keeps them in tu
  E.write(f, { unit: "exam", built: new Date().toISOString().slice(0, 10), note: "the mock exam's fix worklist: open items are replaced by `exam prepare` (a `replace` answer) and `exam import / read-prepare / read-import / merge`", items });
  const by = {}; items.forEach((y) => { by[y.status] = (by[y.status] || 0) + 1; });
  NOTE("exam: " + Object.entries(by).map(([k, n]) => k + " " + n).join(", ") + " (" + E.rel(f) + ")");
}
// The telephone numbers of the exam's writing, forms and speaking that a unit or an earlier exam piece already uses:
// [{ part, i, n, first }]. A number counts once per piece (a form shows it in its source and in its field).
function phoneClashes(units, ex) {
  const RE = /\b\d{3} \d{3} \d{4}\b/g, phones = new Map(), out = [];
  (units || []).forEach((u) => (JSON.stringify(u).match(RE) || []).forEach((n) => { if (!phones.has(n)) phones.set(n, u.id); }));
  ["writing", "forms", "speaking"].forEach((part) => ((ex || {})[part] || []).forEach((w, i) => uniq(JSON.stringify(w).match(RE) || []).forEach((n) => { if (phones.has(n)) out.push({ part, i, n, first: phones.get(n) }); else phones.set(n, "exam." + part + "[" + i + "]"); })));
  return out;
}
// The owner's rulings of 2026-12-11 (g) that open new items: each on the pieces that hold its quoted texts (`quotes`: the
// faulty texts, gone when it is done; `also`: texts whose pieces go with it, which may stay)
const OWNER_ITEMS = { a1: {
  "a1-20": [{ key: "dire-di", quotes: ["Il medico le ha detto di restare a letto"], problem: "owner, 2026-12-11 (ruling g): \"Il medico le ha detto di restare a letto e di ___ molto\": dire di + infinitive is not A1: rewrite the text with gaps so that it says this within A1 (the gaps and their options change with it)" }],
  "a1-12": [{ key: "entri", quotes: ["Entri da qui."], problem: "owner, 2026-12-11 (ruling g): \"Entri da qui.\" is a Lei form among tu answers (\"Esci da qui.\", \"Qui non puoi fumare.\"): make the answers consistent, in tu" }],
  "a1-13": [{ key: "trip-time", quotes: ["quaranta minuti"], also: ["trentotto minuti", "8:48", "otto e quarantotto"], problem: "owner, 2026-12-11 (ruling g): the train leaves at 8:10 and arrives at 8:48 (thirty-eight minutes), but the unit also calls the trip \"quaranta minuti\": make the times and the phrase agree everywhere in the unit (the dialogue, the transaction, the ticket and its statements, the table's example), changing what must change in one answer" }],
  "a1-17": [{ key: "reviews", quotes: ["Roberto, Torino", "ad agosto fa caldo", "Chiara, Milano"], problem: "owner, 2026-12-11 (ruling g): the reviews' signatures keep the identity table (Roberto and Chiara: see the table; Chiara is from Roma), and \"ad agosto fa caldo\" is weather, taught in a1-19: say it within a1-17 (the reading, its English and its exercises change together)" }],
} };
// The owner's decisions of 2026-12-11 that name a piece (README section 7): each adds its finding to the item already on
// that piece, or makes an item. Headings that targets.json corrected go in by themselves (`sync-h`).
function decisionItems(u) {
  const id = u.id, out = [], t = (p) => ({ path: p, kind: kindOf(p), old: pieceOf(u, p) });
  const body = (g, key, why, sev) => { if (u.grammar[g]) out.push({ key, from: "owner decision", kind: "replace", severity: sev || "should", cheap: true, finding: [{ kind: "decision", problem: why }], targets: [t("grammar[" + g + "].body")] }); };
  if (id === "a1-13") {
    out.push({ key: "decision:h:vocab", from: "owner decision (h)", kind: "add", severity: "must", cheap: true, finding: [{ kind: "decision", problem: "decision (h), amended 2026-12-11: `se` (if) is a headword of a1-13: write its vocabulary entry with one natural example of a1-13's known words (not necessarily `Se piove, resto a casa.`: piove is a1-19)" }], targets: [], add: { list: "vocab", headword: "se", en: "if", field: "travel verbs and the verbs of the unit", count: 1 } });
    body(2, "decision:h:body", "decision (h), amended 2026-12-11: one sentence in this body teaches `se` (if) as a fixed pattern, a chunk to learn whole, with the same example as the vocabulary entry of se (any natural sentence of a1-13's known words); nothing more about conditions at A1", "must");
  }
  // owner, 2026-12-11: `cuocere` is a headword of a1-14 (ledger add, required words); the recipe (a1-14.w21) uses it
  if (id === "a1-14" && !(u.vocab || []).some((v) => /^cuocere$/i.test(String(v[0]).trim()))) out.push({ key: "decision:cuocere:vocab", from: "owner ruling (2026-12-11)", kind: "add", severity: "must", cheap: true, finding: [{ kind: "decision", problem: "owner, 2026-12-11: `cuocere` (to cook food in a pan or pot) is a headword of a1-14: write its vocabulary entry with one example (an ingredient cooked in the pan or pot), in the field `supermarket and cooking`" }], targets: [], add: { list: "vocab", headword: "cuocere", en: "to cook (food in a pan or pot)", field: "supermarket and cooking", count: 1 } });
  // a headword the ledger added to a unit's field after its core was merged (`ledger add`: il centesimo in a1-03, parity, owner
  // 2026-12-11 ruling g): its vocabulary entry is an addition, with one example
  ledgerAdditions(u, exists(S.P("ledger.json")) ? readJ(S.P("ledger.json")) : null).forEach((y) => { if (!out.some((z) => z.add && norm(z.add.headword) === norm(y.add.headword))) out.push(y); });
  // owner, 2026-12-11 (ruling a): the present of aprire is taught in a1-09 s1 (its table takes it: the coverage item), with one
  // body sentence naming it
  if (id === "a1-09") body(0, "decision:a:body", "owner, 2026-12-11 (ruling a): the present of **aprire** (to open) is taught in this section (its table takes a column or rows for it): one body sentence names aprire and says it is a regular -ire verb (**apro, apri, apre**), not a reflexive one", "must");
  // owner, 2026-12-11 (ruling g): new items, each on the pieces that hold its quoted text (found over the whole unit)
  (ofLevel(OWNER_ITEMS, {})[id] || []).forEach((x) => { const all = allStrings(u), ps = uniq(x.quotes.concat(x.also || []).flatMap((q) => whereQuoted(u, q, all).map((p) => [piecePath(p) || p, q])).filter(([p]) => kindOf(p)).map((z) => z.join("\u0000"))).map((z) => z.split("\u0000")), seen = new Set();
    const targets = ps.filter(([p]) => (seen.has(p) ? false : seen.add(p))).map(([p, q]) => Object.assign(t(p), { anchor: q }));
    if (targets.length) out.push({ key: "owner:" + x.key, from: "owner ruling (2026-12-11)", kind: "replace", severity: "must", cheap: targets.every((y) => CHEAP_KINDS.has(y.kind)), finding: [{ kind: "decision", problem: x.problem, quote: x.quotes.join(" / ") }], targets }); });
  if (id === "a1-16") body(1, "decision:q:body", "parity (2026-12-11): one sentence in this body teaches the question of da + time, **Da quanto tempo ...?** (How long have you ...?), answered with da + time (**Da quanto tempo abiti qui? Da due mesi.**)", "must");
  if (id === "a1-04") (u.phrases || []).forEach((p, j) => { if (/\bprendiamo un caffè(?!\p{L})/iu.test(p[0])) out.push({ key: "decision:p:phrases[" + j + "]", from: "owner decision (p)", kind: "replace", severity: "should", cheap: true, finding: [{ kind: "decision", problem: "decision (p): `Prendiamo un caffè?` is taught in a1-07, where prendere is conjugated; here `prendiamo` is not known yet: write another phrase of this unit", quote: p[0] }], targets: [Object.assign(t("phrases[" + j + "]"), { anchor: p[0] })] }); });
  // headings corrected in targets.json (decision (l)): the staged heading follows
  (I.sectionsOf(S, id) || []).forEach((s, g) => { if (u.grammar[g] && isS(s.h) && s.h !== u.grammar[g].h) out.push({ key: "sync-h:" + id + ":" + g, from: "targets.json", kind: "sync", auto: true, severity: "must", cheap: true, finding: [{ kind: "decision", problem: "the heading of section " + (g + 1) + " is corrected in targets.json: " + JSON.stringify(u.grammar[g].h) + " becomes " + JSON.stringify(s.h) }], targets: [t("grammar[" + g + "].table")], sync: { section: g, h: s.h } }); });
  return out;
}
/* ------------------------------------------------------------ facts a change can take away */
// the facts a text states that other pieces may quote: weekdays, clock times, prices and percentages, places (the cast
// sheet's cities, countries and named places; streets). Each fact: { kind, it, re (Italian), en? (its English) }
const WEEKDAYS = { "lunedì": "Monday", "martedì": "Tuesday", "mercoledì": "Wednesday", "giovedì": "Thursday", "venerdì": "Friday", sabato: "Saturday", domenica: "Sunday" };
let PLACES = null;
function placesOf() {
  if (PLACES) return PLACES;
  if (!S) return [];
  const f = path.join(S.specs, "cast.json"), c = exists(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
  PLACES = uniq([].concat(c.cities || [], c.countries || [], Object.keys(c.places || {}).filter((k) => /^[A-Z]/.test(k) && !/ class$/.test(k)))).filter((x) => x.length >= 4);
  return PLACES;
}
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// numbers in words (0-100) and their values: a time or a price is the same fact in digits or in words ("alle 10", "alle
// dieci"), and a whole time expression is one fact ("alle otto e dieci" is not "alle otto")
const NUM_UNITS = ["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove"];
const NUM_TENS = [["venti", 20], ["trenta", 30], ["quaranta", 40], ["cinquanta", 50], ["sessanta", 60], ["settanta", 70], ["ottanta", 80], ["novanta", 90]];
const NUM_WORDS = (() => { const m = new Map(NUM_UNITS.map((w, i) => [w, i])); m.set("una", 1); m.set("un", 1); m.set("cento", 100);
  NUM_TENS.forEach(([t, v]) => { m.set(t, v); for (let k = 1; k <= 9; k++) { const w = NUM_UNITS[k]; if (/^[aeiou]/.test(w)) m.set(t.slice(0, -1) + w, v + k); else { m.set(t + w, v + k); if (k === 3) m.set(t + "tré", v + 3); } } });
  return m; })();
const NUMW = [...NUM_WORDS.keys()].sort((x, y) => y.length - x.length).join("|");
const numVal = (w) => { const x = String(w || "").toLowerCase().trim(); return /^\d+$/.test(x) ? Number(x) : NUM_WORDS.has(x) ? NUM_WORDS.get(x) : null; };
const NB = "(?<![\\p{L}\\p{N}])", NA = "(?![\\p{L}\\p{N}])";
const TIME_RE = new RegExp(NB + "(?:alle|dalle|fino alle|verso le|all'|dall'|l'|le|ore|alle ore)\\s*(\\d{1,2}|mezzogiorno|mezzanotte|" + NUMW + ")(?:[:.](\\d{2})|\\s+e\\s+(mezza|mezzo|un quarto|tre quarti|\\d{1,2}|" + NUMW + ")|\\s+meno\\s+(un quarto|\\d{1,2}|" + NUMW + "))?" + NA, "giu");
const PRICE_RE = new RegExp(NB + "(\\d+|" + NUMW + ")(?:,(\\d{1,2}))? ?(?:euro|€)(?:\\s+e\\s+(\\d{1,2}|" + NUMW + ")" + NA + "(?!\\s*(?:euro|€))(?:\\s+centesimi)?)?" + NA + "|€ ?(\\d+)(?:,(\\d{1,2}))?|" + NB + "(\\d+ ?%)", "giu");
function timesOf(t) {
  const out = [];
  for (const m of String(t || "").matchAll(TIME_RE)) {
    const h0 = m[1].toLowerCase(), h = h0 === "mezzogiorno" ? 12 : h0 === "mezzanotte" ? 0 : numVal(h0); if (h === null || h > 24) continue;
    const plus = m[3] ? (/^mezz/.test(m[3]) ? 30 : m[3] === "un quarto" ? 15 : m[3] === "tre quarti" ? 45 : numVal(m[3])) : 0, minus = m[4] ? (m[4] === "un quarto" ? 15 : numVal(m[4])) : 0;
    const mm = m[2] !== undefined ? Number(m[2]) : (plus || 0) - (minus || 0);
    out.push({ it: m[0].toLowerCase().replace(/^(?:dalle|verso le|fino alle|le|ore|alle ore)\s*/, "alle "), v: (h * 60 + mm + 1440) % 1440, words: !/^\d/.test(h0) });
  }
  return out;
}
function pricesOf(t) {
  const out = [];
  for (const m of String(t || "").matchAll(PRICE_RE)) {
    if (m[6]) { out.push({ it: m[6].replace(/\s/g, ""), v: "%" + m[6].replace(/\D/g, "") }); continue; }
    const e = numVal(m[1] !== undefined ? m[1] : m[4]); if (e === null) continue;
    const c = m[2] !== undefined ? Number(m[2].padEnd(2, "0")) : m[5] !== undefined ? Number(m[5].padEnd(2, "0")) : m[3] !== undefined ? numVal(m[3]) || 0 : 0;
    out.push({ it: m[0].toLowerCase(), v: e * 100 + c });
  }
  return out;
}
// two facts of one kind are the same fact: a time or a price by its value (a time in words may be the 12-hour form)
const sameFact = (a, b) => a.kind === b.kind && (a.kind === "time" ? a.v === b.v || ((a.words || b.words) && a.v % 720 === b.v % 720) : a.kind === "price" ? a.v === b.v : a.it === b.it);
function factsOf(text) {
  const t = String(text || ""), out = [], put = (f) => { if (!out.some((x) => sameFact(x, f))) out.push(f); };
  for (const m of t.matchAll(/(^|[^\p{L}])(lunedì|martedì|mercoledì|giovedì|venerdì|sabato|domenica)(?![\p{L}])/giu)) put({ kind: "weekday", it: m[2].toLowerCase(), en: WEEKDAYS[m[2].toLowerCase()] });
  timesOf(t).forEach((x) => put(Object.assign({ kind: "time" }, x)));
  pricesOf(t).forEach((x) => put(Object.assign({ kind: "price" }, x)));
  placesOf().forEach((pl) => { if (new RegExp("(^|[^\\p{L}])" + esc(pl) + "(?![\\p{L}])", "u").test(t)) put({ kind: "place", it: pl }); });
  for (const m of t.matchAll(/(?<![\p{L}])(?:via|piazza|viale|corso) [A-Z][\p{L}]+(?: \d+)?/gu)) put({ kind: "place", it: m[0] });
  return out;
}
const hasFact = (s, f) => { const t = String(s || ""); if (f.kind === "weekday") return new RegExp("(^|[^\\p{L}])" + f.it + "(?![\\p{L}])", "iu").test(t) || (f.en && new RegExp("\\b" + f.en + "s?\\b").test(t)); if (f.kind === "place") return new RegExp("(^|[^\\p{L}])" + esc(f.it) + "(?![\\p{L}])", "u").test(t); if (f.kind === "time") return timesOf(t).some((x) => sameFact(Object.assign({ kind: "time" }, x), f)); if (f.kind === "price") return pricesOf(t).some((x) => sameFact(Object.assign({ kind: "price" }, x), f)); return t.toLowerCase().includes(f.it); };
// the pieces of a unit that can quote a fact of a text: drills, tasks, useful phrases, phrases, vocabulary examples,
// grammar examples, true or false, questions, models, the role-play's opening, and the lines of the other texts
function quotingPieces(u) {
  const out = [], put = (p, v) => out.push([p, v, JSON.stringify(v)]);
  (u.drills || []).forEach((d, j) => put("drills[" + j + "]", d));
  (u.tasks || []).forEach((d, j) => put("tasks[" + j + "]", d));
  (u.phrases || []).forEach((d, j) => put("phrases[" + j + "]", d));
  (u.vocab || []).forEach((d, j) => put("vocab[" + j + "]", d));
  ((u.pratica || {}).phrases || []).forEach((d, j) => put("pratica.phrases[" + j + "]", d));
  (u.grammar || []).forEach((g, gi) => (g.examples || []).forEach((d, j) => put("grammar[" + gi + "].examples[" + j + "]", d)));
  ["dialogue", "pratica", "reading"].concat((u.realia || []).map((r, i) => "realia[" + i + "]"), (u.listen || []).map((r, i) => "listen[" + i + "]")).forEach((h) => {
    const v = getAt(u, h); if (!v) return;
    (v.tf || []).forEach((d, j) => put(h + ".tf[" + j + "]", d)); (v.questions || []).forEach((d, j) => put(h + ".questions[" + j + "]", d));
    (v.lines || []).forEach((d, j) => { if (Array.isArray(d)) put(h + ".lines[" + j + "]", d); });
    if (h !== "dialogue" && h !== "pratica") put(h, pieceOf(u, h));
    if (isS(v.setting)) put(h + ".setting", v.setting);
  });
  ["writing", "writing2", "speaking"].forEach((k) => { if (u[k] && isS(u[k].model)) put(k + ".model", u[k].model); });
  if (u.roleplay && isS(u.roleplay.starter)) put("roleplay.starter", u.roleplay.starter);
  return out;
}
// the pieces (other than the one at `p` and the exercises on its own text, which are solved again anyway) that quote one of
// `facts`: [{ path, facts: [..], value }]
function dependentsOf(u, p, facts) {
  if (!facts || !facts.length) return [];
  const own = new Set([p].concat(depsOf(u, p).map((d) => d.path))), h = holderPath(p);
  return quotingPieces(u).filter(([q]) => !own.has(q) && q !== h && !(kindOf(p) === "text" && holderPath(q) === h && /\.lines\[/.test(q))).map(([q, v, js]) => ({ path: q, facts: facts.filter((f) => hasFact(js, f)).map((f) => f.it), value: v })).filter((d) => d.facts.length);
}
const textOfPiece = (kind, v) => (kind === "line" ? [v[1], v[2]].join(" ") : kind === "useful" ? [v[1], v[2]].join(" ") : JSON.stringify(v || ""));
/* ------------------------------------------------------------ done means fixed */
// the changes of a unit's rounds that were merged, in order: [{ uid, round, seq, id, action, path, to, kind, old, new }]
function mergedCtx(id) {
  const recF = S.P("fix", "merged.json"), rec = exists(recF) ? readJ(recF) : {};
  const out = [];
  E.listFiles(S.P("fix"), new RegExp("^" + id + "\\.r\\d+\\.result\\.json$")).map((f) => readJ(S.P("fix", f))).sort((a, b) => a.round - b.round).forEach((res) => res.accepted.slice().sort((a, b) => a.seq - b.seq).forEach((g) => { const uid = id + ".r" + res.round + ".c" + pad(g.seq, 3); out.push(Object.assign({ uid, round: res.round, merged: rec[uid] === id }, g)); }));
  return { list: out };
}
// what a piece is, for finding it again: a drill by its completed sentence and English, a question by its question and
// right option, a statement by its Italian, anything else by its whole value (a text without its exercises)
function sigOf(kind, v) {
  if (v === undefined || v === null) return null;
  if (kind === "drill" && v && isS(v.q)) return "d|" + norm(String(v.q).replace("___", v.a || "")) + "|" + norm(v.en || "");
  if (kind === "question" && v && isS(v.q)) return "q|" + norm(v.q) + "|" + norm((v.options || [])[v.a] || "");
  if (kind === "tf" && Array.isArray(v)) return "t|" + norm(v[0]);
  if (kind === "text" && typeof v === "object") { const y = clone(v); DEPKEYS.forEach((k) => delete y[k]); return "x|" + JSON.stringify(y); }
  return "v|" + JSON.stringify(v);
}
// the list a piece path or an addition's `to` belongs to, and the pieces in it now
function listAt(u, at) { const m = /^(.*)\[(\d+)\]$/.exec(at || ""); const base = m ? m[1] : at, l = getAt(u, base); return Array.isArray(l) ? { base, list: l } : null; }
function presentIn(u, at, kind, v) {
  const s = sigOf(kind, v); if (!s) return false;
  // a form's fields are one piece (an array of fields), never a list to search field by field
  const L0 = kind === "form" || !/\[\d+\]$|^[a-z.]+$|\.(questions|tf|order|examples|lines|phrases)$/i.test(at) ? null : listAt(u, at);
  if (L0) return L0.list.some((y, j) => sigOf(kind, kind === "text" ? pieceOf(u, L0.base + "[" + j + "]") : y) === s);
  return sigOf(kind, kind === "text" ? pieceOf(u, at) : getAt(u, at)) === s;
}
// a target still as the finding found it (its exact old value, anywhere in its list)
function stillThere(u, t) {
  if (t.old === undefined) return false;
  const L0 = /\[\d+\]$/.test(t.path) ? listAt(u, t.path) : null;
  if (L0) return L0.list.some((y, j) => same(kindOf(t.path) === "text" ? pieceOf(u, L0.base + "[" + j + "]") : y, t.old));
  return same(pieceOf(u, t.path), t.old);
}
// the accepted changes of an item that are not in the file (merged or not), unless a later change replaced them
function missingChanges(u, it, ctx) {
  const acc = new Set((it.history || []).filter((h) => h.round !== "build" && h.round !== "merge" && /^accepted/.test(h.result || "")).map((h) => h.round));
  if (it.accepted && it.accepted.round !== undefined) acc.add(it.accepted.round);
  const mine = ctx.list.filter((g) => g.id === it.id && acc.has(g.round) && g.action !== "keep" && g.action !== "sync" && !g.kept);
  const out = [];
  mine.forEach((g) => {
    const later = ctx.list.filter((x) => x.round > g.round || (x.round === g.round && x.seq > g.seq));
    if (g.new === undefined && g.action !== "drop") return;
    const stored = (g.kind === "drill" || g.kind === "question") && g.new && typeof g.new === "object" ? (() => { const v = clone(g.new); delete v.why; return v; })() : g.new;
    const sig = sigOf(g.kind, stored);
    if (later.some((x) => x.old !== undefined && (sigOf(x.kind, x.old) === sig || (x.id === g.id && x.path && x.path === g.path)))) return;
    if (later.some((x) => x.id === g.id && x.action === "drop" && sigOf(x.kind, x.old) === sig)) return;
    // a later change of the piece that holds it (a text restored whole after a question of it was replaced) or of a piece
    // inside it (a line of a text restored earlier) replaces it
    const under = (a, b) => isS(a) && isS(b) && (b.startsWith(a + ".") || b.startsWith(a + "["));
    if (g.path && later.some((x) => x.action !== "keep" && x.action !== "sync" && (under(x.path, g.path) || under(g.path, x.path)))) return;
    // a drop whose text another change of the same answer moved elsewhere (a line moved up within its text) is in the file
    const moved = ctx.list.some((x) => x !== g && x.round === g.round && x.id === g.id && x.new !== undefined && sigOf(x.kind, x.new) === sigOf(g.kind, g.old));
    if (g.action === "drop") { if (g.old !== undefined && !moved && presentIn(u, g.path, g.kind, g.old) && !later.some((x) => sigOf(x.kind, x.new) === sigOf(g.kind, g.old))) out.push("an accepted drop is not in the file: " + g.path + " is still there"); return; }
    if (g.action === "join") { if (!presentIn(u, holderPath(g.path) + ".lines", "line", g.new)) out.push("an accepted join is not in the file (" + g.path + ")"); return; }
    if (g.kind === "table") return;
    const at = g.action === "add" ? g.to : g.path;
    if (at && !presentIn(u, at, g.kind, stored)) out.push("an accepted change is not in the file (round " + g.round + ", " + g.action + " " + at + (g.merged ? "" : "; never merged") + ")");
  });
  return out;
}
// what is left of an item's finding(s): its quoted faulty texts still in the unit, its pieces still as found, its
// accepted changes missing from the file. Empty: the item is done.
function remainsOf(u, it, ctx) {
  const out = [], all = allStrings(u), kept = (it.history || []).some((h) => /kept by the writer/.test(h.result || ""));
  if (it.status === "closed" || it.kind === "add" || it.kind === "sync" || /^(need|point|phrase|present|parityform|validator|clash):/.test(it.key || "")) return [];
  (it.finding || []).forEach((f) => {
    if (!f.quote || ADDING(f) || /^(parity|validator)$/.test(String(f.kind || ""))) return;
    // a missing-something finding whose named words are all in the unit now (coverage.js's rule): its quote was only where
    // the reader looked
    if (settledMissing(u, f)) return;
    if (kept && (it.candidate || it.severity === "note" || /cast/.test(String(f.kind || "")) || it.rebased)) return;
    const frags = quoteFrags(f).filter((q) => !resolvedHolds(u, it, q, all)), here = frags.map((q) => [q, whereQuoted(u, q, all)]).filter(([, ps]) => ps.length);
    if (!here.length || (EITHER(f) && here.length < frags.length)) return;
    here.forEach(([q, ps]) => out.push("the quoted text is still in the unit (" + ps.join(", ") + "): " + q));
  });
  // an item none of whose findings quotes a text: its pieces must have changed (a target recorded after its own fix, its old
  // value an accepted change of the item, does not count). An item whose quoted texts are all gone is done: a piece still
  // as found is no reason on its own. A finding that asks to add to a piece quotes it as context: while that quote is
  // still there (and not resolved), the piece must have changed.
  const quotedF = (it.finding || []).some((f) => f.quote && quoteFrags(f).length);
  const addingLeft = (it.finding || []).some((f) => f.quote && ADDING(f) && quoteFrags(f).some((q) => !resolvedHolds(u, it, q, all) && whereQuoted(u, q, all).length));
  const fixedBy = new Set(ctx.list.filter((g) => g.id === it.id && g.new !== undefined).map((g) => JSON.stringify(g.new)));
  const added = (it.adds || []).length && ctx.list.some((g) => g.id === it.id && g.action === "add");
  if ((it.kind === "replace" || it.kind === "restore") && !kept && !added && (!quotedF || addingLeft)) {
    const either = (it.finding || []).some(EITHER), still = (it.targets || []).filter((t) => !fixedBy.has(JSON.stringify(t.old)) && !(t.old && typeof t.old === "object" && fixedBy.has(JSON.stringify(Object.assign({}, t.old, { why: undefined })))) && stillThere(u, t));
    if (still.length && !(either && still.length < (it.targets || []).length)) still.forEach((t) => out.push("the piece " + t.path + " is still as the finding found it"));
  }
  missingChanges(u, it, ctx).forEach((m) => out.push(m));
  return uniq(out);
}
// Every gap coverage.js lists for a unit, as additions (the same rules): grammar points, required phrases, present forms
// and forms of the parity floor, and the practice targets (drills of a section, questions, true or false, order runs).
const pathOfKey = (k) => k.replace(/^(realia|listen) (\d+)$/, "$1[$2]");
function coverageItems(u) {
  const T = S.targets, RP = I.requiredPhrases(S), id = u.id, out = [], par = (key, problem, add, extra) => out.push(Object.assign({ key, from: "coverage (parity floor and targets)", kind: "add", severity: "must", cheap: true, finding: [{ kind: "parity", problem }], targets: [], add }, extra || {}));
  COV.pointGaps(u, T, COV.pointsLedger(S.P("points.json"))).forEach((g) => par("point:" + g.point.id, "grammar point \"" + g.point.label + "\" (section " + g.point.section + "): " + g.have + " drills that really exercise it, want " + g.want + (g.parts.length ? "; no drill yet with " + g.parts.map((x) => "`" + x + "`").join(", ") + " as its answer" : ""), { list: "drills", point: g.point.id, label: g.point.label, section: g.point.section, count: Math.max(g.want - g.have, g.parts.length), parts: g.parts }));
  (((RP.units || {})[id]) || []).filter((r) => !COV.phraseTaught(u, r)).forEach((r) => par("phrase:" + r.it, "the expression \"" + r.it + "\" must be taught as a phrase of the unit (or a useful phrase of its transaction)" + (r.formula || r.unknown ? "; its words " + (r.formula || r.unknown).join(", ") + " are known only inside this phrase" : ""), { list: "phrases", expression: r.it, match: r.match, formula: (r.formula || []).concat(r.unknown || []) }));
  const sec = (ref) => { const m = /^(\S+) s(\d+)$/.exec(ref || ""); return m && m[1] === id ? Number(m[2]) - 1 : -1; };
  // a form is in a table when a cell (or one of its "/" parts) is that form
  const cellsOf = (g) => (u.grammar[g].table || []).flat().flatMap((c) => String(c).split(/\s*\/\s*/)).map((c) => c.replace(/[!?.]/g, "").trim());
  for (const [verb, ref] of Object.entries(((T.totals || {}).presentTables || {}).verbs || {})) {
    const g = sec(ref); if (g < 0 || !u.grammar[g]) continue; const forms = ((T.forms || {}).present || {})[verb] || [], cells = cellsOf(g);
    if (forms.some((f) => cells.indexOf(f) < 0)) par("present:" + verb, "the present of " + verb + " (all six persons) is not in a table: it goes into this table as a new column", { list: "grammar[" + g + "].table", column: verb, forms }, { cheap: false, targets: [{ path: "grammar[" + g + "].table", kind: "table", old: pieceOf(u, "grammar[" + g + "].table") }] });
  }
  ((T.forms || {}).parity || []).forEach((x) => { const g = sec(x.ref); if (g < 0 || !u.grammar[g]) return; const cells = cellsOf(g).flatMap((c) => c.split(/\s+/));
    if (x.forms.some((f) => cells.indexOf(f) < 0)) par("parityform:" + x.ref + ":" + x.forms.join(","), "missing from the tables: " + x.forms.join(", ") + " (" + x.what + ")", { list: "grammar[" + g + "].table", rows: x.forms, what: x.what }, { cheap: false, targets: [{ path: "grammar[" + g + "].table", kind: "table", old: pieceOf(u, "grammar[" + g + "].table") }] }); });
  const t = S.T(id); if (t) COV.practiceNeeds(u, t, T).forEach((n) => {
    if (n.kind === "drill" && n.section !== undefined) par("need:drill:s" + (n.section + 1), "section " + (n.section + 1) + " has " + n.have + " drills, want " + n.want, { list: "drills", section: n.section + 1, label: "section " + (n.section + 1) + ": " + u.grammar[n.section].h, count: n.want - n.have });
    if (n.kind === "question") par("need:question:" + n.text, n.name + ": " + n.have + " questions, want " + n.want, { list: pathOfKey(n.text) + ".questions", count: n.want - n.have });
    if (n.kind === "tf") par("need:tf:" + n.text, n.name + ": " + n.have + " true-or-false statements that count, want " + n.want + (n.needTrue || n.needFalse ? " (" + (n.needTrue ? n.needTrue + " more true" : "") + (n.needTrue && n.needFalse ? ", " : "") + (n.needFalse ? n.needFalse + " more false" : "") + ")" : ""), { list: pathOfKey(n.text) + ".tf", count: Math.max(1, (n.needTrue || 0) + (n.needFalse || 0)) || n.want - n.have, needTrue: n.needTrue, needFalse: n.needFalse });
    if (n.kind === "order") { const k = (n.texts && n.texts[0]) || "dialogue"; par("need:order", n.have + " order runs, want " + n.want, { list: pathOfKey(k) + ".order", count: n.want - n.have }); }
  });
  const mx = ((S.targets.perUnit || {}).drills || {}).max || 84, safe = safeDrills(u, (v) => gapCount(v, S.T(id), T, COV.pointsLedger(S.P("points.json"))));
  capItem(u, mx, safe).forEach((x) => out.push(x));
  // at the cap, a drill a point (or a section) still needs takes the place of a drill no point or section needs
  if ((u.drills || []).length >= mx) out.forEach((x) => { if (x.kind !== "add" || !x.add || x.add.list !== "drills" || !safe.length) return;
    x.kind = "replace"; x.atCap = true; x.targets = safe.map((i) => ({ path: "drills[" + i + "]", kind: "drill", old: u.drills[i] }));
    x.finding = x.finding.concat([{ kind: "cap", problem: "the unit is at the drill cap (" + mx + "): replace " + Math.min(x.add.count || 1, safe.length) + " of the drills listed here (each on no grammar point, in a section with drills to spare: a near copy if there is one) with the drill(s) this item asks for, in place (action \"replace\", same path, \"g\" of the section asked)" }]); });
  return out;
}
// how many gaps coverage lists for a unit (points and practice targets): a drill is safe to drop when its loss adds none
function gapCount(u, t, T, ledger) { return COV.pointGaps(u, T, ledger).reduce((n, g) => n + (g.want - g.have) + g.parts.length, 0) + (t ? COV.practiceNeeds(u, t, T).filter((n) => !n.soft).reduce((n, x) => n + Math.max(1, (x.want || 0) - (x.have || 0)), 0) : 0); }
function safeDrills(u, gaps) { const base = gaps(u); return (u.drills || []).map((d, i) => i).filter((i) => gaps(Object.assign({}, u, { drills: u.drills.filter((x, j) => j !== i) })) <= base); }
// the drill cap (owner, 2026-12-11, ruling k: it stays 84): a unit over it drops drills, chosen among its near-duplicates
// (each drill whose completed sentence is a near copy of another drill of the unit; all drills when there are none)
function capItem(u, max, safe) {
  const mx = max || 84, ds = u.drills || [], over = ds.length - mx; if (over <= 0) return [];
  const ok = safe || ds.map((d, i) => i), s = ds.map((d) => L.fill(d.q, d.a)), near = ok.filter((i) => s.some((t, j) => j !== i && L.nearCopy(s[i], t)));
  const pick = near.length >= over ? near : ok;
  return [{ key: "cap:drills", from: "coverage (the drill cap)", kind: "replace", severity: "must", cheap: true,
    finding: [{ kind: "cap", problem: "the unit has " + ds.length + " drills and the cap is " + mx + ": drop " + over + " of the drills listed here, each on no grammar point and in a section with drills to spare (a near copy of another drill where there is one) (action \"drop\", never replace)" }],
    targets: pick.map((i) => ({ path: "drills[" + i + "]", kind: "drill", old: ds[i] })) }];
}
// after a merge: the worklist follows coverage (a gap still there is open with its count, a gap gone closes its item)
// (an item closed by a decision stays closed: the next build closes it again or, the decision gone, opens it)
const COVERAGE_KEY = /^(need|point|phrase|present|parityform):/;
function syncCoverage(W, u) {
  const now = coverageItems(u), keys = new Set(now.map((x) => x.key));
  now.forEach((x) => { const o = W.items.find((y) => y.key === x.key);
    if (!o) { W.items.push(Object.assign({ id: nextId(W), status: "open", history: [{ round: "merge", result: "coverage lists it after the merge" }] }, x)); return; }
    o.add = x.add; o.finding = x.finding; if (!["open", "accepted", "closed"].includes(o.status)) { o.status = "open"; o.history = (o.history || []).concat([{ round: "merge", result: "coverage still lists it: " + x.finding[0].problem }]); } });
  W.items.filter((y) => /^(need|point|phrase|present|parityform|cap):/.test(y.key) && !keys.has(y.key) && y.status === "open").forEach((y) => { y.status = "done"; y.history = (y.history || []).concat([{ round: "merge", result: "coverage no longer lists it" }]); });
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
  setting: '"<English setting>"', scenario: '"<English instructions of the role-play (scenario) or the role>"', prompt: '"<English instructions of the task>"', points: '["<English point>", "..."]', model: '"<Italian model answer>"', starter: '"<Italian opening line>"', tf: '["<Italian statement>", true|false, "<English>", <proof: line number, a whole row, or 3+ words of the text>]',
  question: '{"q": "<question>", "options": ["<3 options>"], "a": <0-2>, "evidence": "<words copied from the text>", "why": {"<wrong option>": "<why>"}, "en": "<English, only where the unit asks questions in Italian>"}',
  order: "[<from line>, <to line>]", task: "<a task of the same type, as shown>", form: '[["<printed label>", "<answer copied from the source>", ["<optional other ways of writing it>"]], ...]',
  text: "<the whole text in the same shape as now, without its true or false, questions, order runs or fields>",
  table: '[["<cell>", ...], ...] or {"table": [[...]], "tcols": "<one letter a column>", "verb": [...], "pairs": ...}',
};
function contextOf(u, p) {
  const k = kindOf(p), h = holderPath(p);
  if (k === "line") { const j = toks(p).pop(), v = getAt(u, h); return "Line " + j + " of the " + (h === "pratica" ? "transaction" : "dialogue") + " \"" + v.title + "\" (setting: " + v.setting + "):\n\n" + E.fence(v.lines.map((l, i) => (i === j ? ">> " : "   ") + i + ". " + l[0] + ": " + l[1] + "  (" + l[2] + ")").join("\n"), "text"); }
  if (k === "useful") return "A useful phrase of the transaction \"" + u.pratica.title + "\".";
  if (k === "drill") { const d = getAt(u, p), g = u.grammar[d.g]; return g ? "Section " + d.g + ": " + g.h + (g.table ? "\n\n" + E.fence(g.table.map((r) => r.join(" | ")).join("\n"), "text") : "") : "A drill without a section (vocabulary)."; }
  if (k === "table") { const g = u.grammar[toks(p)[1]]; return "Section " + toks(p)[1] + ": " + g.h + "; now `tcols` " + JSON.stringify(g.tcols) + ", `verb` " + JSON.stringify(g.verb === undefined ? null : g.verb) + ", `pairs` " + JSON.stringify(g.pairs === undefined ? null : g.pairs) + " (a replacement whose columns change gives the new ones with it: `{ \"table\", \"tcols\", \"verb\", \"pairs\" }`)."; }
  if (k === "gex" || k === "gbody") { const g = u.grammar[toks(p)[1]]; return "Section " + toks(p)[1] + ": " + g.h + (g.table ? "\n\n" + E.fence(g.table.map((r) => r.join(" | ")).join("\n"), "text") : ""); }
  if (k === "tf" || k === "question" || k === "order" || k === "form") return "On the text `" + keyOfHolder(h) + "` (under \"The unit's texts\").";
  // a task's English instructions: the whole task, so that its prompt and model are changed together where they must agree
  if (k === "scenario" || k === "prompt" || k === "points" || k === "model" || k === "starter") { const t = getAt(u, p.split(".")[0]); return "The whole task as it stands (English instructions: plain English, asking only for what this unit's learner can say; a change of the instructions that its model no longer answers needs the model's replacement under the same item, and the other way round):\n\n" + E.fence(JSON.stringify(t, null, 1), "json"); }
  return "";
}
function textsShown(u) {
  const X = I.texts(u);
  return Object.entries(X).map(([k, t]) => {
    let md = "### " + k + ": " + t.title + "\n\n" + E.fence(t.lines ? t.lines.map((l, j) => j + ". " + l[0] + ": " + l[1] + "  (" + l[2] + ")").join("\n") : t.shown || t.text, "text");
    // an everyday text as a true-or-false proof must quote it: each line as the text reads it (a row's cells joined by
    // spaces); a table's column names are not a row and never a proof
    const r = /^realia/.test(k) ? getAt(u, pathOfKey(k)) : null;
    if (r) md += "\nAs a proof quotes it (copy one of these lines whole, or three or more words of one" + ((r.head || []).length ? "; the column names " + r.head.join(", ") + " are never a proof" : "") + "):\n\n" + E.fence(V.realiaText(r).split("\n").filter((l) => !(r.head || []).includes(l)).join("\n"), "text");
    return md;
  }).join("\n\n");
}
// a point's rule in words, as the gate applies it
function pointRule(P) {
  if (!P) return "";
  const out = [];
  if (P.match) out.push("the completed sentence matches the pattern `" + P.match + "` (a regular expression" + (P.flags === "u" ? ", capital letters count" : ", capital letters ignored") + ")");
  if (P.answer) out.push("the answer (the word or words in the gap) matches `" + P.answer + "`");
  if (P.answerNot) out.push("the answer does not match `" + P.answerNot + "`");
  if (P.anyOption) out.push("the answer or another option matches `" + P.anyOption + "` (the form is in the gap or among its options)");
  if (P.otherOption) out.push("another option matches `" + P.otherOption + "`");
  if (P.near) out.push("a word within " + (P.nearWords || 3) + " words of the gap matches `" + P.near + "`");
  if (P.contrast) out.push("the answer is one of " + P.contrast.map((w) => "`" + w + "`").join(", ") + " and another option is another of them");
  if (P.caseContrast) out.push("two options differ only by a capital letter (such a drill is a choice, never typed)");
  if (P.orderContrast) out.push("two options hold the same words in another order");
  return "A drill counts for the point only when " + out.join(", and ") + "; and both blind solvers must say that its gap tests the point." + (P.cover ? " Between them the drills must have answers matching each of " + P.cover.map((x) => "`" + x + "`").join(", ") + "." : "");
}
// where a target's piece is now: by its exact old value in its list, else by its anchor (the quoted text it holds)
function relocate(u, t) {
  if (t.old !== undefined && same(pieceOf(u, t.path), t.old)) return { path: t.path };
  const m = /^(.*)\[(\d+)\]$/.exec(t.path), list = m && getAt(u, m[1]);
  const hits = Array.isArray(list) && t.old !== undefined ? list.map((y, j) => (same(pieceOf(u, m[1] + "[" + j + "]"), t.old) ? j : -1)).filter((j) => j >= 0) : [];
  if (hits.length === 1) return { path: m[1] + "[" + hits[0] + "]" };
  if (hits.length > 1) return { amb: "the old piece is found more than once" };
  if (t.old === undefined && pieceOf(u, t.path) === undefined) return { path: t.path };
  if (isS(t.anchor)) {
    const at = whereQuoted(u, t.anchor).filter((p) => kindOf(p) === t.kind);
    if (at.includes(t.path)) return { path: t.path, old: pieceOf(u, t.path), rebased: true };
    if (at.length === 1) return { path: at[0], old: pieceOf(u, at[0]), rebased: true };
    if (at.length > 1) return { amb: "its quoted text is in " + at.join(", ") };
    return { gone: true };
  }
  // no quoted text to find it by: a piece that changed is not placed by its index
  return { gone: true };
}
// every piece of a unit that holds a quoted text of an item's findings (not resolved), with the quote: [{ path, q }]
function quotePieces(u, it) {
  const all = allStrings(u), out = [];
  (it.finding || []).filter((f) => f.quote && !settledMissing(u, f)).forEach((f) => quoteFrags(f).forEach((q) => { if (resolvedHolds(u, it, q, all)) return;
    whereQuoted(u, q, all).map((p) => piecePath(p) || p).filter((p) => kindOf(p) && getAt(u, p) !== undefined).forEach((p) => { if (!out.some((x) => x.path === p)) out.push({ path: p, q }); }); }));
  return out;
}
// the drills of a section (or those on a point) as they stand, so that a new or replaced drill is no near copy of them
function sectionDrills(u, g, skip, point) {
  const P = point ? ((S.targets.points || {}).list || []).find((x) => x.id === point) : null;
  const ds = (u.drills || []).map((d, j) => ["drills[" + j + "]", d]).filter(([p, d]) => p !== skip && d && (d.g === g || (P && COV.onPoint(d, P, null, { nouns: COV.nounsOf(u) }))));
  if (!ds.length) return "";
  return "\nThe drills of this section" + (P ? " and of the point" : "") + " now (a new drill must not be one of these with a word changed, nor share their options and answer): \n\n" + E.fence(ds.map(([p, d]) => p + ": " + fillD(d) + "  [" + (d.options || []).join(" / ") + "]").join("\n"), "text") + "\n";
}
// the cast sheet's people and the spare names, as the cast check holds them (specs/<level>/cast.json): every sentence
// naming a person keeps to these facts
function castTables() {
  const f = path.join(S.specs, "cast.json"); if (!exists(f)) return "";
  const c = readJ(f), fact = (o) => ["nationalityEn", "from", "lives", "ages", "jobEn"].filter((k) => o[k] && [].concat(o[k]).length).map((k) => k.replace(/En$/, "") + ": " + [].concat(o[k]).join("/")).concat(o.relations ? Object.entries(o.relations).filter(([, v]) => v.length).map(([k, v]) => k + ": " + v.join("/")) : []).join("; ");
  let md = "## Cast and spare names (the cast check holds every sentence to these)\n\n" + Object.entries(c.people || {}).map(([k, o]) => "- " + (o.full || k) + ": " + fact(o)).join("\n") + "\n";
  if (c.identities) {
    md += "\nSpare names: ONE identity each (authoritative; the check refuses any sentence that gives one of them another nationality, origin, home or job). A drill that needs a new nationality, city or job uses a name whose identity fits, or a name of the unused list (it then enters the table):\n\n" + Object.entries(c.identities.names || {}).map(([k, e]) => "- " + k + ": " + identityLine(e)).join("\n") + "\n\nUnused names: " + (c.identities.unused || []).join(", ") + "\n" + (Object.keys(c.identities.aliasOf || {}).length ? "\nThese are cast people, not spare names: " + Object.entries(c.identities.aliasOf).map(([a, w]) => a + " = " + ((c.people[w] || {}).full || w)).join("; ") + "\n" : "");
    return md + "\n";
  }
  if (c.spare && Object.keys(c.spare).length) md += "\nSpare names (each keeps one nationality and one city through the level, those of its first use; any other name from the list may be used only with no nationality or city given, or with new ones it keeps):\n\n" + Object.entries(c.spare).map(([k, o]) => "- " + k + ": " + Object.entries(o.facts || {}).filter(([kk]) => !/En$/.test(kk) || !(o.facts[kk.replace(/En$/, "")])).map(([kk, v]) => kk.replace(/En$/, "") + " " + v.join("/")).join(", ")).join("\n") + "\n";
  if (Array.isArray(c.free)) md += "\nSpare names not used yet with a nationality or city: " + c.free.filter((n) => !(c.spare || {})[n]).join(", ") + "\n";
  return md + "\n";
}
// What an item accepted in part still has to do, piece by piece: the latest refusal of each piece (a later round may refuse
// a newer version of it for another reason: a2-01.w21 r3) and the earlier ones, one line each, newest first. From the
// item's `partial` (the round that accepted it in part) and every refusal of those pieces its history records (by the readers or
// solvers: "<path>: <reasons>"; at the gate: the entry's `path`).
function stillToDo(it) {
  const todo = (it.partial && it.partial.todo) || [], r0 = it.partial ? it.partial.round : 0, by = new Map();
  const note = (p, round, why) => { if (!p) return; const l = by.get(p) || []; const w = [].concat(why).join("; "); if (!l.some((x) => x.round === round && x.why === w)) l.push({ round, why: w }); by.set(p, l); };
  todo.forEach((x) => note(x.path || x.action, r0, x.why));
  (it.history || []).filter((h) => Number.isInteger(h.round) && h.why).forEach((h) => {
    if (/^refused at the gate/.test(h.result || "") && h.path) { const p = piecePath(h.path) || h.path; if (by.has(p)) note(p, h.round, "at the gate: " + [].concat(h.why).join("; ")); return; }
    if (!/^refused by|^accepted in part/.test(h.result || "")) return;
    [].concat(h.why).forEach((w) => { const m = /^([^:\s]+): ([\s\S]*)$/.exec(String(w)); if (m && by.has(m[1])) note(m[1], h.round, m[2]); });
  });
  return [...by].map(([path, l]) => { const s0 = l.slice().sort((a, b) => b.round - a.round); return { path, latest: s0[0], earlier: s0.slice(1) }; });
}
function prepareStep(id) {
  const W = work(id), u = stagedU(id), Lg = I.ledgerOf(S), r = R(), KC = I.countsOf(S, id);
  // every open item's piece is found again by its exact old value (indexes move after merges), else by the quoted text
  // the finding names (its anchor); never by its index alone. A piece found twice cannot be placed: the packet is not
  // written. A piece that is gone (neither its old value nor its quoted text is in the unit) leaves the item; an item
  // left with nothing to change is done if nothing of its finding remains, else the owner's.
  const amb = [], ctx = mergedCtx(id);
  W.items.filter((x) => x.status === "open").forEach((it) => {
    const keep = [];
    // a group's pieces are the union of its items' pieces (an alias's piece is answered under the item it is grouped into)
    (it.aliases || []).forEach((a) => { const y = W.items.find((z) => z.id === a); ((y && y.targets) || []).forEach((t) => { if (!it.targets.some((x) => x.path === t.path && same(x.old, t.old))) it.targets.push(clone(t)); }); });
    // a piece merged in an earlier round of an item accepted in part (`inParts`) is no piece to change again (a build may
    // have named it again); one that still holds a quoted text of the item comes back below
    it.targets = it.targets.filter((t) => !(it.inParts || []).some((x) => x.path === t.path && sigOf(x.kind, x.new) === sigOf(kindOf(t.path), pieceOf(u, t.path))));
    it.targets.forEach((t) => {
      const r = relocate(u, t);
      if (r.amb) { amb.push(it.id + " " + t.path + " (" + r.amb + ")"); keep.push(t); return; }
      if (r.gone) { it.history = (it.history || []).concat([{ round: R(), result: "the piece at " + t.path + " is gone: neither the piece the finding named nor its quoted text is in the unit now" }]); it.lost = (it.lost || []).concat([t]); return; }
      if (r.rebased) { it.history = (it.history || []).concat([{ round: R(), result: "the piece the finding named changed since; found by its quoted text at " + r.path + " and shown as it stands (keep it if the finding no longer holds)" }]); it.rebased = true; }
      t.path = r.path; if (r.old !== undefined) t.old = r.old; keep.push(t);
    });
    it.targets = keep;
    // every piece of the unit that holds a quoted text of the item's findings (not resolved) is one of its pieces, wherever
    // it is now: a quote is relocated over the whole unit, never by the index a reader gave alone
    if (it.kind !== "add" || keep.length) quotePieces(u, it).forEach(({ path: p, q }) => {
      if (keep.some((t) => t.path === p)) return; keep.push({ path: p, kind: kindOf(p), old: pieceOf(u, p), anchor: q }); it.history = (it.history || []).concat([{ round: R(), result: "its quoted text is in " + p + ": that piece is one of its pieces (shown as it stands)" }]); });
    it.targets = keep;
    // pieces gone, but a quoted text of its findings is in the unit (a replacement the cast check flags, a fault moved to
    // another piece): the item goes back to the writer on the pieces that hold it now
    if (!keep.length && it.kind === "replace" && !(it.adds || []).length) { const all = allStrings(u), now = uniq(it.finding.filter((f) => f.quote && !ADDING(f)).flatMap((f) => quoteFrags(f).flatMap((q) => whereQuoted(u, q, all).map((p) => [piecePath(p), q])).filter(([p]) => p)).map(([p, q]) => p + "\u0000" + q)).map((x) => x.split("\u0000"));
      const seenP = new Set(); now.forEach(([p, q]) => { if (seenP.has(p)) return; seenP.add(p); keep.push({ path: p, kind: kindOf(p), old: pieceOf(u, p), anchor: q }); });
      if (keep.length) { it.targets = keep; it.history = (it.history || []).concat([{ round: R(), result: "its pieces changed since the finding; its quoted text is now in " + keep.map((t) => t.path).join(", ") + ", shown as it stands" }]); it.rebased = true; } }
    if (!keep.length && it.kind === "replace" && !(it.adds || []).length) { const rem = remainsOf(u, it, ctx); if (rem.length) { it.status = "decide"; it.decide = "its pieces changed since the finding and cannot be found by their text, but this remains: " + rem.join("; "); } else { it.status = "done"; it.history = (it.history || []).concat([{ round: R(), result: "done: the pieces it named are gone and nothing of its finding remains in the unit" }]); } }
  });
  if (amb.length) stop("cannot place " + amb.join(", ") + "; nothing written");
  // two open items that may change one piece (or one text with its exercises) are one item from here on (namedKeys)
  groupItems(u, W.items);
  saveWork(W);
  const open = W.items.filter((x) => x.status === "open" && !x.auto);
  const me = S.P("packets", "fix", id + ".r" + r + ".md"), out = S.P("raw", "fix", id + ".r" + r + ".json");
  if (!open.length) { NOTE(id + ": no open item needs a writer" + (W.items.some((x) => x.status === "open" && x.auto) ? " (the automatic ones go in with fix import " + id + " --round " + r + ")" : "")); E.write(S.P("fix", id + ".r" + r + ".asked.json"), { ids: [], auto: W.items.filter((x) => x.status === "open" && x.auto).map((x) => x.id) }); return; }
  let md = "# Fix writer packet: unit " + id + " (" + S.Lv + "), round " + r + "\n\n## Your job\n\nA whole read of this course level found problems in unit " + id + ". For each item below, change the course as the item asks: **replace** a piece (write a new one in the same shape), **drop** it (when the unit is fine without it), **add** what the item asks for, **restore** a kept text word for word, or, for an item marked *candidate* (a guess by a script), **keep** it if it is in fact right. Every change goes through the same checks as new pieces, two readers and two blind solvers; what fails stays on the list for the next round.\n\n" +
    "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer file.\n- Write `" + out + "` containing only the JSON described at the end.\n\n## Rules\n\n- " + I.ORIGINALITY_RULE + "\n- Use only words and grammar of this unit and the earlier ones (the unit's texts below and the words under \"Known words\"). Natural, simple Italian; faithful English. Straight quotes only.\n" +
    "- A replacement fixes what the finding says and keeps everything else that was right (the same job in the unit: the same section, the same point of the text). Never copy a reader's suggestion blindly: it is checked like your own text.\n" +
    "- Drills: one `___`, exactly 3 options with the answer among them, a `why` for each wrong option, `g` the section (0-based). " + I.HINT_RULE + "\n- Copies: " + I.DRILL_COPY_RULE + "\n- " + I.CLOCK_RULE + "\n- What has English, shape by shape:\n" + I.TEXT_RULES + "\n" +
    "- A change to a text (a line, a whole text) is checked again with every exercise on that text (true or false, questions, order runs, a form's fields): if one of them no longer holds against your text, the change is refused unless you also send a replacement (or a drop) for that exercise, under the same item.\n" +
    "- Paths: every change names the `path` of the piece it changes, as given under the item (another path is accepted only for an item whose finding covers several places: copy the path exactly from \"The unit's texts\" or the item). An item on a line of a dialogue or transaction may change any line of that text; an item on a text may change the exercises on it (listed under the piece). A whole text is changed by the text's own path, with the whole text as `new` (`reading`, `listen[0]`, `realia[1]`; never `listen[0].text`); the role-play's parts are `roleplay.scenario`, `roleplay.role` and `roleplay.starter`; a task's `writing.prompt`, `writing.model`, `writing2.prompt`, `speaking.prompt`, `speaking.points`, `speaking.model`. Each path is changed once in a round: send one change per piece, under one item.\n" +
    "- " + I.HOW_RULE + "\n" +
    "- `resolved`: when the quoted text is still in the unit but is no longer the fault the finding describes (a fix changed its context so that it is now right), answer `{ \"id\", \"action\": \"resolved\", \"why\": \"<why it is right now, quoting what changed>\" }`. When what makes it right is in another piece (a text that changed, a task that now exists), add `\"found\": [{ \"path\": \"<that piece's path>\", \"text\": \"<the words there, copied>\" }]`: the readers are shown only the pieces that hold the quoted text and the pieces `found` names. Two readers are asked whether, given the unit as it stands, it is still the fault; two \"no\" close the item. When only some of the item's quoted texts are no longer the fault, add `\"quotes\": [\"<each such quoted text, as the finding quotes it>\"]` and send the item's other changes beside it. For a finding that says something is missing from the unit (a word of the must-recycle list, a required phrase or line), the quoted text only shows where the reader looked: `resolved` must say where it is now, `\"found\": [{ \"path\": \"<the piece's path>\", \"text\": \"<the words there, copied>\" }]`, one entry per place (else the answer is refused); each named piece must hold its words as this round's changes leave the unit, and the readers are shown those pieces.\n" +
    "- Grammar tables: a replacement of `grammar[N].table` is the rows (`[[cells], ...]`), or `{ \"table\": rows, \"tcols\": ..., \"verb\": ..., \"pairs\": ... }` when its columns change: the table's `tcols` (one letter a column), `verb` and `pairs` change with it in that one change.\n" +
    "- Changes go in by text: the changes on one text (a line, the text, its true or false, questions, order runs, a form's fields, and a task that quotes its lines) go in together or not at all, whichever items they come from; so do the parts of one task or of the role-play, and the body and table of one grammar section. Every other change (a drill, a phrase, a vocabulary or grammar example, a task tied to no text) stands alone. An item whose texts are partly accepted keeps what went in (shown under it as already merged: do not send it again) and comes back with what is still to do and why. An item whose finding asks for its pieces to change in one answer goes in whole.\n" +
    "- Exercises on a text you change: true or false is `" + SHAPES.tf + "`; on a dialogue or transaction the proof is the line number, on any other text it quotes the NEW wording word for word (an everyday text: one of the lines under \"As a proof quotes it\", whole, or three or more words of one); a question's `evidence` also quotes the NEW wording word for word.\n" +
    "- Phrases and useful phrases: 3-9 words, end with . ! or ?, no digits, slashes, brackets, quotation marks or `...`; the English has NO bracketed hint such as (informal), (formal) or (plural): the gate refuses it; write the plain English (`In che anno?` = `In what year?`). A phrase that teaches a required expression may repeat a line of its unit, but never a vocabulary example or a dialogue line word for word: then write a short sentence built on the expression.\n" +
    "- Vocabulary: an entry keeps its headword and its English; you write a new example and its translation. A kept entry (today's course) is changed only for a progression or cast-sheet fault.\n" +
    "- Lines of a dialogue or transaction keep their speaker. You may also drop a line (`drop`) or join a line with the next one of the same speaker (`join`, the path of the first, `new` the one line): the line numbers of the proofs and order runs that follow move up by themselves, and the exercises on the text are solved again.\n\n";
  md += "## Rules, cast sheet and storyline of the level\n\n" + I.readmeCoreOf(S).replace(/^## /gm, "### ") + "\n\n## The unit's specification\n\n" + S.md(id).replace(/^## /gm, "### ").replace(/^# /gm, "## ") + "\n\n";
  md += "## The unit's texts (with their line numbers)\n\n" + textsShown(u) + "\n\n## The grammar sections\n\n" + u.grammar.map((g, i) => "- " + i + ": " + g.h + (g.table ? "\n" + E.fence(g.table.map((x) => x.join(" | ")).join("\n"), "text") : "")).join("\n") + "\n\n";
  md += "## Items (" + open.length + ")\n\n";
  for (const it of open) {
    md += "### " + it.id + " (" + it.kind + (it.candidate ? ", candidate: keep it if it is right" : "") + "; " + it.severity + ")\n\n";
    if ((it.aliases || []).length) md += "This item also answers for " + it.aliases.join(", ") + " (they name the same piece or text): answer once, under " + it.id + ", with one change per piece.\n\n";
    it.finding.forEach((f) => { const nm = namedMissing(u, f); md += "- Finding (" + f.kind + (f.item ? ", from " + f.item : "") + "): " + f.problem + (f.quote ? "\n  Quote: " + f.quote : "") + (f.fix ? "\n  The reader's suggestion: " + f.fix : "") +
      (nm ? "\n  By coverage.js's rule, now: " + nm.map((x) => "`" + x.what + "` " + (x.at.length ? "in " + x.at.join(", ") : "still missing")).join("; ") : "") + "\n"; });
    if (it.suggestion) md += "- A reader gave this exact text (a suggestion: check it like your own): " + it.suggestion + "\n";
    // the history: everything since the last round the item was worked in (every reason of its refusals), at least the last three
    { const hs = it.history || [], lastR = Math.max(-1, ...hs.map((h) => (Number.isInteger(h.round) && h.round < r ? h.round : -1))), from = lastR >= 0 ? hs.findIndex((h) => h.round === lastR) : -1, show = (from >= 0 ? hs.slice(Math.min(from, Math.max(0, hs.length - 3))) : hs.slice(-3)).slice(-30);
      // a reason recorded before it named a sort's entry is said with the entry, from the round's result
      const res = new Map(), refusedAt = (rr, p) => { if (!res.has(rr)) { const f = S.P("fix", id + ".r" + rr + ".result.json"); res.set(rr, exists(f) ? readJ(f) : null); } const x = res.get(rr); const y = x && x.refused.find((z) => z.change.path === p); return y ? y.change : null; };
      const said = (h, w) => { const m = Number.isInteger(h.round) && /^(tasks\[\d+\]): .*\bunsure of \d/.exec(w); return m ? m[1] + ": " + unsureNamed(refusedAt(h.round, m[1]), w.slice(m[1].length + 2)) : w; };
      show.forEach((h) => { md += "- Round " + h.round + ": " + h.result + (h.why ? ": " + [].concat(h.why).map((w) => said(h, w)).join("; ") : "") + "\n"; }); }
    // an item accepted in part: what is in the unit already (not to be sent again), and what is still to do
    if ((it.inParts || []).length) md += "\nAlready merged (this item was accepted in part; these pieces are in the unit as shown under \"The unit's texts\": do NOT send them again; change one only if a change still to do cannot be made without it):\n\n" + it.inParts.map((x) => "- round " + x.round + ": " + x.action + " `" + (x.path || x.to) + "` (" + x.kind + ")").join("\n") + "\n" + (it.partial && (it.partial.todo || []).length ? "\nStill to do (send these again, fixed as the latest reason says; the earlier reasons are faults not to repeat):\n\n" + stillToDo(it).map((x) => "- `" + x.path + "` (refused in round " + x.latest.round + "): " + x.latest.why + x.earlier.map((e) => "\n  earlier (round " + e.round + "): " + e.why).join("")).join("\n") + "\n" : "");
    (it.aliases || []).forEach((a) => { const y = W.items.find((z) => z.id === a); ((y && y.history) || []).slice(-2).forEach((h) => { md += "- (" + a + ") Round " + h.round + ": " + h.result + (h.why ? ": " + [].concat(h.why).join("; ") : "") + "\n"; }); });
    md += "\n";
    it.targets.forEach((t) => { const now = pieceOf(u, t.path); md += "Piece `" + t.path + "` (" + t.kind + "), as it stands:\n\n" + E.fence(JSON.stringify(now), "json") + "\n" + contextOf(u, t.path) + (t.kind === "drill" ? sectionDrills(u, (getAt(u, t.path) || {}).g, t.path) : "") + ((w) => (w ? "\n\n**Keep the answer:** " + w.replace(/^the drill it replaces is/, "this drill is") + " (else the change is refused)." : ""))(t.kind === "drill" ? altLost(u, t.path, { q: "", a: "", options: [], en: "" }) : null) + "\n\nShape of a replacement: `" + (SHAPES[t.kind] || SHAPES.text) + "`\n\n"; const deps = depsOf(u, t.path); if (deps.length) md += "Exercises on this text, checked again against your change (if your change makes one wrong, send its replacement or a drop under this item, with its path):\n\n" + deps.map((d) => "- `" + d.path + "` (" + d.kind + ", shape `" + (SHAPES[d.kind] || "") + "`): `" + JSON.stringify(d.item) + "`").join("\n") + "\n\n";
      const fx = ["line", "text", "useful", "setting", "model"].includes(t.kind) ? factsOf(textOfPiece(t.kind, now)) : [], dd = dependentsOf(u, t.path, fx);
      if (dd.length) md += "Pieces of this unit that quote the same facts (" + uniq(dd.flatMap((d) => d.facts)).join(", ") + "). If your change alters one of these facts (a day, a time, a price, a place), every piece below that states it must be brought into step under this item: send its replacement (or a drop) with its path, or `keep` it with its path and why (it is about something else). A change that takes a fact away while a piece below still states it is refused.\n\n" + dd.map((d) => "- `" + d.path + "` (" + d.facts.join(", ") + "): `" + JSON.stringify(d.value) + "`").join("\n") + "\n\n"; });
    if (it.kind !== "add" && (it.adds || []).length) {
      md += "This item may also ADD new pieces, as its finding asks (`\"action\": \"add\"`, one entry each, `\"to\"` one of " + it.adds.map((l) => "`" + l + "` (room for " + Math.max(0, addRoom(u, l, KC)) + " more under the unit's maximum)").join(", ") + "). Add only what the finding asks for; each added piece goes through the same gate and the two blind solvers as any change. Shapes: " + uniq(it.adds.map((l) => (l === "drills" ? "drill `" + SHAPES.drill + "`" : l === "tasks" ? "task (a task of the unit's types, as under \"Tasks\" in the rules)" : /\.tf$/.test(l) ? "true or false `" + SHAPES.tf + "`" : "question `" + SHAPES.question + "`"))).join("; ") + ".\n\n";
      if (it.adds.includes("drills")) { const secs = it.addSections && it.addSections.length ? it.addSections : u.grammar.map((g, i) => i); md += "Added drills take `\"g\": " + secs.join("` or `") + "` (" + secs.map((g) => "section " + g + ": " + u.grammar[g].h).join("; ") + ")." + secs.map((g) => sectionDrills(u, g, null)).join("") + "\n"; }
    }
    if (it.kind === "add") {
      const a = it.add;
      if (a.list === "vocab") md += "Add the vocabulary entry of the headword **" + a.headword + "** (" + a.en + ") to the field \"" + a.field + "\" (`\"to\": \"vocab\"`, shape `" + SHAPES.vocab + "`): the headword and its English exactly as given, an example sentence of this unit's words and its translation.\n\n";
      if (a.list === "drills") md += sectionDrills(u, a.section - 1, null, a.point) + "\n";
      if (a.list === "drills") md += "Add " + a.count + " new drills (and up to " + Math.ceil(a.count / 2) + " spares) on " + (a.point ? "the point **" + a.label + "**" : "**" + a.label + "**") + ", all with `\"g\": " + (a.section - 1) + "` (the grammar section numbered " + (a.section - 1) + " above: " + u.grammar[a.section - 1].h + "). A drill counts only when it drills that point itself (the gap or the options turn on it). " + (a.point ? pointRule(((S.targets.points || {}).list || []).find((x) => x.id === a.point)) + " " : "") + "Shape: `" + SHAPES.drill + "`\n\n";
      if (a.list === "phrases") md += "Add one phrase that teaches the everyday expression **" + a.expression + "** (the expression itself, or a short sentence built on it), to `phrases` (shape `" + SHAPES.phrase + "`), or as a useful phrase of the transaction (`\"to\": \"pratica.phrases\"`, shape `" + SHAPES.useful + "`)." + (a.formula && a.formula.length ? " Its words " + a.formula.map((w) => "`" + w + "`").join(", ") + " are known only inside this phrase." : "") + "\n\n";
      { const m = /^(.*)\.(questions|tf|order)$/.exec(a.list); if (m) md += "Add " + a.count + " " + (m[2] === "questions" ? "questions" : m[2] === "tf" ? "true-or-false statements" + (a.needTrue || a.needFalse ? " (" + [a.needTrue ? a.needTrue + " true" : "", a.needFalse ? a.needFalse + " false" : ""].filter(Boolean).join(", ") + ")" : "") : "order runs (4-6 consecutive lines with one possible order)") + " on the text `" + keyOfHolder(m[1]) + "` (`\"to\": \"" + a.list + "\"`, one entry each, shape `" + SHAPES[m[2] === "questions" ? "question" : m[2]] + "`).\n\n"; }
      if (/\.examples$/.test(a.list)) { const ls = uniq([a.list].concat(it.finding.flatMap((f) => [...String(f.where || "").matchAll(/grammar\[(\d+)\]\.examples/g)].map((m) => "grammar[" + m[1] + "].examples")))).filter((l) => u.grammar[toks(l)[1]]);
        md += "Add the grammar examples the finding asks for to " + ls.map((l) => "`" + l + "` (section " + toks(l)[1] + ", heading \"" + u.grammar[toks(l)[1]].h + "\", " + (u.grammar[toks(l)[1]].examples || []).length + " examples now)").join(" or ") + " (`\"to\"` the list's path exactly as written here; the section numbers are 0-based, as under \"The grammar sections\"; a finding's \"s2\" is the second section, `grammar[1]`), one entry each, shape `" + SHAPES.gex + "`.\n\n"; }
      if (a.column) md += "Add a column to the table of section " + toks(a.list)[1] + " for the present of **" + a.column + "**: one cell for each row, in the order of the rows (the six persons). Write `\"column\": [six cells]` and `\"verb\": \"" + a.column + "\"`.\n\n";
      if (a.rows) md += "Add rows to the table of section " + toks(a.list)[1] + " so that it shows " + a.rows.map((f) => "`" + f + "`").join(", ") + ": " + a.what + ". Each row has as many cells as the table's rows, in the same order of columns. Write `\"rows\": [[cells], ...]`.\n\n";
    }
    if (it.kind === "restore") {
      md += "Restore, word for word, " + it.finding[0].problem.replace(/^restore /, "") + ". The text to restore (" + it.restore.from + "):\n\n" + E.fence(JSON.stringify(it.restore.piece, null, 1), "json") + "\n" + (it.restore.spec ? "What the specification says:\n\n" + it.restore.spec.split("\n").map((l) => "> " + l).join("\n") + "\n\n" : "") +
        "Copy every line and its English exactly; change only what the specification names as edited and what contradicts the cast sheet (say which lines in `changed`, each with its reason). The current piece is replaced whole" + (it.restore.questions && it.restore.questions.length ? "; the kept questions of the restored text come back with it (they are solved again), the exercises on the replaced text are dropped" : "") + ".\n\n";
    }
  }
  md += castTables();
  md += I.knownWordsMd(S, Lg, id);
  md += "## Output format\n\n" + E.fence(JSON.stringify({ unit: id, changes: [
    { id: "<item id>", action: "replace", path: "<the piece's path>", new: "<the new piece, in its shape>", why: "<one line>" },
    { id: "<item id>", action: "drop", path: "<the piece's path>", why: "<one line>" },
    { id: "<item id>", action: "join", path: "<path of a line; it and the next line, of one speaker, become one>", new: ["<speaker>", "<Italian>", "<English>"], why: "" },
    { id: "<item id of a candidate>", action: "keep", why: "<why it is right as it is>" },
    { id: "<item id>", action: "resolved", why: "<why the quoted text is no longer the fault, given the unit as it stands>" },
    { id: "<item id>", action: "add", to: "drills | tasks | phrases | vocab | pratica.phrases | grammar[N].table | grammar[N].examples | <text>.questions | <text>.tf | <text>.order", new: "<one new piece; one entry per piece>", why: "" },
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
  if (kind === "table") { const t = v && !Array.isArray(v) && typeof v === "object" ? v.table : v; return Array.isArray(t) && t.length && t.every((r) => Array.isArray(r) && r.length === t[0].length && r.length <= 4 && r.every(isS)) && (Array.isArray(v) || Object.keys(v).every((k) => ["table", "tcols", "verb", "pairs"].includes(k))) ? null : "a table: rows of at most 4 cells, every row as long (or { \"table\": rows, \"tcols\", \"verb\", \"pairs\" } to change those with it)"; }
  if (kind === "vocab") return Array.isArray(v) && v.length === 4 && v.every(isS) && v[0] === old[0] ? null : "a vocabulary entry is [the same headword, English, example, translation]";
  if (kind === "phrase" || kind === "gex") return Array.isArray(v) && v.length === 2 && v.every(isS) ? null : "[Italian, English]";
  if (kind === "useful") return Array.isArray(v) && v.length === 3 && v.every(isS) ? null : "[function, Italian, English]";
  if (kind === "line") return Array.isArray(v) && v.length === 3 && v.every(isS) && v[0] === old[0] ? null : "[the same speaker, Italian, English]";
  if (kind === "gbody" || kind === "model" || kind === "starter" || kind === "setting" || kind === "scenario" || kind === "prompt") return isS(v) && !/<[a-z]/i.test(v) ? null : "plain text";
  if (kind === "points") return Array.isArray(v) && v.length >= 2 && v.length <= 6 && v.every((x) => isS(x) && !/<[a-z]/i.test(x)) ? null : "a list of 2-6 points in plain English";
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
// A table replaced together with its tcols, verb or pairs: the writer may send them inside the table's change
// ({ table, tcols, verb, pairs }) or as changes of their own paths (grammar[N].tcols ...); those are folded into the
// table's change of the same item (one is made with the table as it stands when only the parts change)
function foldTableParts(list, u0) {
  const out = [], tables = new Map();
  (Array.isArray(list) ? list : []).forEach((c) => {
    const m = c && typeof c.path === "string" && /^(grammar\[\d+\])\.(tcols|verb|pairs)$/.exec(c.path.replace(/\s+/g, ""));
    if (!m) { out.push(c); if (c && typeof c.path === "string" && /^grammar\[\d+\]\.table$/.test(c.path.replace(/\s+/g, ""))) tables.set(c.id + "|" + c.path.replace(/\s+/g, ""), c); return; }
    const key = c.id + "|" + m[1] + ".table";
    let t = tables.get(key);
    if (!t) { const g = getAt(u0, m[1]); if (!g) { out.push(Object.assign({}, c, { __bad: "no " + m[1] })); return; } t = { id: c.id, action: "replace", path: m[1] + ".table", new: g.table, why: c.why }; tables.set(key, t); out.push(t); }
    if (c.action !== "replace") { out.push(Object.assign({}, c, { __bad: "a table's " + m[2] + " is replaced with the table (action replace)" })); return; }
    const v = Array.isArray(t.new) ? { table: t.new } : Object.assign({}, t.new); v[m[2]] = c.new; t.new = v;
  });
  return out;
}
// an item about the spare names' identities (its own key, or a finding of an identity clash or of the owner's spare-names ruling)
function spareItem(it, W) {
  const fs = (it.finding || []).concat(...((W && W.items) || []).filter((y) => y.groupedInto === it.id).map((y) => y.finding || []));
  return /^spare:/.test(it.key || "") || fs.some((f) => /identity/.test(String(f.kind || "")) || (/^decision$/.test(String(f.kind || "")) && /spare names?/.test(String(f.problem || ""))));
}
// every piece of a unit whose text names a spare name of cast.json's identities
function sparePieces(u) {
  const cf = path.join(S.specs, "cast.json"); if (!exists(cf)) return [];
  const names = Object.keys(((readJ(cf).identities || {}).names) || {}); if (!names.length) return [];
  const re = new RegExp("\\b(" + names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\b", "u");
  return uniq(allStrings(u).filter(([, s]) => re.test(s)).map(([p]) => piecePath(p) || p).filter((p) => kindOf(p) && getAt(u, p) !== undefined));
}
function importStep(id) {
  const r = R(), W = work(id), u0 = stagedU(id), f = S.P("raw", "fix", id + ".r" + r + ".json"), askF = S.P("fix", id + ".r" + r + ".asked.json");
  const asked = exists(askF) ? readJ(askF) : stop("run fix prepare " + id + " --round " + r + " first");
  const x = asked.ids.length ? readJ(f, "the fix writer's answer") : { unit: id, changes: [] };
  if (!x || x.unit !== id || !Array.isArray(x.changes)) stop(E.rel(f) + ": want { \"unit\": \"" + id + "\", \"changes\": [...] }");
  const Lg = I.ledgerOf(S), K = I.keptOf(S, id), lex = I.textLex(S, Lg, id), said = I.saidBefore(S, id, K.sentences, null), KC = I.countsOf(S, id);
  const itemOf = new Map(W.items.map((y) => [y.id, y])), gated = [], dropped = [], seen = new Set();
  // texts (and lines) of this answer refused at their own gate: the exercises sent on them are still judged against the new
  // wording (what the writer meant them for), and their refusal says so
  const tried = [], addUsed = new Map();
  const refuse = (c, why) => dropped.push({ change: c, why: [].concat(why) });
  // the automatic items: tables taken from targets.json, kept drills restored word for word
  const auto = asked.auto.map((i) => itemOf.get(i)).filter((y) => y && y.status === "open");
  auto.forEach((it) => {
    if (it.kind === "sync") { const g = it.sync.section, s = I.sectionsOf(S, id)[g]; gated.push({ id: it.id, seq: gated.length, action: "sync", path: "grammar[" + g + "].table", kind: "table", old: pieceOf(u0, "grammar[" + g + "].table"), new: it.sync.h ? { h: s.h } : { table: s.table, tcols: s.tcols }, read: false }); }
    if (it.kind === "restore" && it.restore.drills) it.restore.drills.forEach((d) => gated.push({ id: it.id, seq: gated.length, action: "add", to: "drills", kind: "drill", new: d, kept: true }));
  });
  // an item grouped into another is answered under that one (its id is an alias)
  const live = (iid) => { let y = itemOf.get(iid); for (let n = 0; y && y.status === "grouped" && y.groupedInto && n < 5; n++) y = itemOf.get(y.groupedInto); return y; };
  // a table replaced with its tcols, verb or pairs: parts sent under their own paths go with the table's change of the item
  const changes = foldTableParts(x.changes, u0);
  // the pieces this answer replaces, drops or joins (a moved line is no repeat of the copy it replaces)
  ANSWER_PATHS = new Set(changes.filter((c) => c && ["replace", "drop", "join", "restore"].includes(c.action) && typeof c.path === "string").flatMap((c) => { const pp = piecePath(c.path) || c.path; return c.action === "join" && kindOf(pp) === "line" ? [pp, holderPath(pp) + ".lines[" + (toks(pp).pop() + 1) + "]"] : [pp]; }));
  // the writer's changes, each through the gate of its kind
  // a restore on one line (or exercise) of a restored text is a replacement of that piece: only a whole text is restored
  changes.forEach((c) => { if (c && c.action === "restore" && typeof c.path === "string" && /\.(lines|questions|tf|order)\[\d+\]$/.test(c.path)) c.action = "replace"; });
  for (const c of changes) {
    const it = c && live(c.id);
    if (!it || asked.ids.indexOf(it.id) < 0) { refuse(c, "not an item of this round's packet"); continue; }
    if (["replace", "drop", "keep", "add", "restore", "join", "resolved"].indexOf(c.action) < 0) { refuse(c, "action must be replace, drop, keep, add, restore, join or resolved"); continue; }
    if (c.__bad) { refuse(c, c.__bad); continue; }
    // the pieces that quote a fact of this item's pieces (a day, a time, a price, a place): the writer brings them into step
    // under this item, or keeps each with its path and why
    const quoting = new Set(it.targets.flatMap((t) => dependentsOf(u0, t.path, factsOf(textOfPiece(t.kind, pieceOf(u0, t.path)))).map((d) => d.path)));
    if (c.action === "keep") {
      const kp = c.path ? piecePath(c.path) || c.path : null;
      if (kp && quoting.has(kp)) { if (!isS(c.why)) refuse(c, "a kept piece that quotes a fact needs its why"); else gated.push({ id: it.id, seq: gated.length, action: "keep", path: kp, ack: true, why: c.why }); continue; }
      if (!it.candidate && it.severity !== "note" && !it.rebased) refuse(c, "keep is only for a candidate, a note, an item whose piece changed since the finding, or (with its path) a piece that quotes a fact of this item's pieces"); else gated.push({ id: it.id, seq: gated.length, action: "keep", why: c.why }); continue;
    }
    // resolved: the quoted text is still there but is no longer the fault (a fix changed its context); two readers judge it
    if (c.action === "resolved") {
      if (!isS(c.why)) { refuse(c, "resolved needs its reason (why the quoted text is no longer the fault the finding describes)"); continue; }
      // an addition coverage counts cannot be resolved; one a reader asked for (reopened because its context quote is still
      // in the unit) can, when what it asked for is there now: the readers judge it
      if (it.kind === "add" && (/^(need|point|phrase|present|parityform):/.test(it.key || "") || !(it.finding || []).some((f) => f.quote))) { refuse(c, "an addition cannot be resolved: add what it asks for"); continue; }
      // per quote: `quotes` (or `quote`) names the quoted texts the writer says are no longer the fault (by default every one
      // still in the unit); the item's other quotes are fixed by its other changes
      const all = allStrings(u0), named = [].concat(c.quotes || [], c.quote || []).filter(isS).map(xnorm);
      let at = it.finding.filter((f) => f.quote).flatMap((f) => quoteFrags(f).map((q) => [f, q, whereQuoted(u0, q, all)])).filter((z) => z[2].length && !resolvedHolds(u0, it, z[1], all));
      // nothing left to resolve beside the item's own changes (a1-11.w22 r10: the quote was gone, the fix was in the
      // replacements): the claim is set aside, not a refusal of the item; the readers judge the changes against the finding
      if (!at.length && changes.some((o) => o && o !== c && o.id === c.id && o.action !== "resolved")) { NOTE("  set aside " + it.id + " resolved: none of the item's quoted texts is in the unit now (its other changes go on)"); continue; }
      if (!at.length) { refuse(c, "none of the item's quoted texts is in the unit now: nothing to resolve"); continue; }
      if (named.length) { const pick = at.filter((z) => named.some((n) => xnorm(z[1]) === n || xnorm(z[1]).includes(n) || n.includes(xnorm(z[1])))); if (!pick.length) { refuse(c, "resolved names no quoted text of this item that is in the unit (" + uniq(at.map((z) => z[1])).map((q) => JSON.stringify(q)).join(", ") + ")"); continue; } at = pick; }
      // a finding that says something is missing from the unit: the answer names where it is now (checked below on the unit
      // as this round leaves it, and shown to the readers)
      const missF = uniq(at.map((z) => z[0])).filter(MISSING), found = (missF.length || Array.isArray(c.found)) ? foundOf(c) : null;
      if (missF.length && !found.length) { refuse(c, "the finding says something is missing from the unit: a `resolved` names where it is now, `\"found\": [{ \"path\": \"<the piece's path>\", \"text\": \"<the words there, copied>\" }]` (or the paths and the words, in quotation marks, in `why`)"); continue; }
      gated.push({ id: it.id, seq: gated.length, action: "resolved", why: c.why, resolve: { found: found || undefined, missing: missF.length ? missF.map((f) => ({ problem: f.problem })) : undefined, quotes: uniq(at.map((z) => z[1])), findings: uniq(at.map((z) => z[0])).map((f) => ({ problem: f.problem, quote: f.quote })), pieces: uniq(at.flatMap((z) => z[2])).map((pp) => ({ path: pp, value: pieceOf(u0, pp), context: kindOf(pp) === "line" ? (getAt(u0, holderPath(pp)).lines || []).map((l, j) => j + ". " + l[0] + ": " + l[1]).join("\n") : null })) } });
      continue;
    }
    if (c.action === "add") { const g = it.kind !== "add" && (it.adds || []).length ? gateExtra(u0, it, c, KC, addUsed) : gateAdd(id, u0, it, c, lex, said); if (g.why) refuse(c, g.why); else gated.push(Object.assign({ id: it.id, seq: gated.length, action: "add" }, g.ok)); continue; }
    // an addition adds: it never replaces or drops a piece that is there (a1-09.w16 replaced drills[57]); a piece it must
    // change is the item's target, named in its findings
    if (it.kind === "add" && !(it.targets || []).length && ["replace", "drop", "join", "restore"].includes(c.action)) { refuse(c, "this item adds (" + ((it.add || {}).list || "a list") + "): it appends with \"add\" and never replaces or drops a piece that is there"); continue; }
    const p = piecePath(c.path || "") || "";
    const allowed = new Set(it.targets.map((t) => t.path).concat(it.targets.flatMap((t) => depsOf(u0, t.path).map((d) => d.path)), [...quoting]));
    // a restore item may restore its whole text (restore:<unit>:<text>), whatever piece of it the finding names
    { const rm = /^restore:[^:]+:(.+)$/.exec(it.key || ""); if (rm && getAt(u0, rm[1]) !== undefined) { allowed.add(rm[1]); depsOf(u0, rm[1]).forEach((d) => allowed.add(d.path)); } }
    // an item on the spare names' identities may change every piece that names one of them (owner, 2026-12-11: each name
    // keeps one identity in the whole unit, so every piece giving one of them a job goes with the item)
    if (spareItem(it, W)) sparePieces(u0).forEach((pp) => allowed.add(pp));
    // an item on a line (or the setting) of a text may change any line of that text (a finding that spans lines names one)
    it.targets.filter((t) => ["line", "setting"].includes(kindOf(t.path))).forEach((t) => { const h = holderPath(t.path); ((getAt(u0, h) || {}).lines || []).forEach((l, j) => allowed.add(h + ".lines[" + j + "]")); if (isS((getAt(u0, h) || {}).setting)) allowed.add(h + ".setting"); });
    // a target's piece must be exactly the one the finding named (its old value, and the quoted text it holds): never a
    // piece taken by its index alone
    { const t = it.targets.find((y) => y.path === p);
      if (t && c.action !== "join" && t.old !== undefined && !same(pieceOf(u0, p), t.old)) { refuse(c, "the piece at " + p + " is not the one the finding names (it changed or moved: run fix prepare again)"); continue; }
      if (t && isS(t.anchor) && !whereQuoted(u0, t.anchor).includes(p)) { refuse(c, "the piece at " + p + " does not hold the text the finding quotes (" + t.anchor + ")"); continue; } }
    const nextLine = c.action === "join" && kindOf(p) === "line" ? holderPath(p) + ".lines[" + (toks(p).pop() + 1) + "]" : null;
    if (!allowed.has(p) && !(nextLine && allowed.has(nextLine)) && !(it.finding.some((ff) => PASSIM.test(String(ff.where || ""))) && getAt(u0, p) !== undefined)) { refuse(c, "path " + JSON.stringify(c.path) + " is not one of this item's pieces (" + [...new Set(it.targets.map((t) => t.path))].join(", ") + ")"); continue; }
    if (seen.has(p)) { refuse(c, "a second change of " + p + " in this round"); continue; }
    seen.add(p);
    const kind = kindOf(p), old = pieceOf(u0, p);
    if (c.action === "drop") { if (kind === "vocab") { refuse(c, "a vocabulary entry cannot be dropped: replace its example and its translation (the headword and its English stay)"); continue; } if (["drill", "phrase", "tf", "question", "order", "task", "gex", "useful", "line"].indexOf(kind) < 0) { refuse(c, "a " + kind + " cannot be dropped: replace it"); continue; } gated.push(Object.assign({ id: it.id, seq: gated.length, action: "drop", path: p, kind, old }, anchorOf(it, p))); continue; }
    if (c.action === "join") {
      const h = holderPath(p), j = kindOf(p) === "line" ? toks(p).pop() : -1, L0 = h && (getAt(u0, h) || {}).lines;
      if (j < 0 || !L0 || !L0[j + 1] || L0[j][0] !== L0[j + 1][0]) { refuse(c, "join takes a line and the next one, both of one speaker, and writes them as one line"); continue; }
      const why = shapeOk("line", c.new, L0[j]) ? ["shape: [the same speaker, Italian, English]"] : gateOne(id, u0, "line", p, c.new, L0[j], lex, said, KC, it, c);
      if (why.length) { refuse(c, why); continue; }
      seen.add(p); seen.add(h + ".lines[" + (j + 1) + "]");
      gated.push({ id: it.id, seq: gated.length, action: "join", path: p, kind: "line", old: [L0[j], L0[j + 1]], new: c.new }); continue;
    }
    if (c.action === "restore" && it.kind !== "restore") { refuse(c, "restore is only for a restore item"); continue; }
    const v = c.new, bad = shapeOk(kind, v, old);
    if (bad) { refuse(c, "shape: " + bad); continue; }
    if (same(v, old) && c.action !== "restore") { refuse(c, "the same as now"); continue; }
    const why = gateOne(id, u0, kind, p, v, old, lex, said, KC, it, c);
    if (why.length) { refuse(c, why); if (kind === "text" || kind === "line") tried.push({ action: "replace", path: p, kind, new: v, why }); continue; }
    gated.push(Object.assign({ id: it.id, seq: gated.length, action: c.action, path: p, kind, old, new: v, changed: c.changed }, anchorOf(it, p)));
  }
  // the practice items among them (drills, true or false, questions, order runs, tasks, a form's fields): the practice gate,
  // on the unit as the changes leave it
  // the unit the practice gate compares against: every change but the drills, and without the drills being replaced
  const after = applyAll(u0, gated.filter((g) => g.action !== "keep" && g.kind !== "drill").concat(tried, gated.filter((g) => g.kind === "drill" && g.path).map((g) => ({ action: "drop", path: g.path }))));
  // which wording an exercise on a text was judged against (said with its refusal)
  const against = (at) => { const h = at && holderPath(at); if (!h) return null; const t = tried.find((x) => holderPath(x.path) === h), n = gated.some((g) => g.path && (g.kind === "text" || g.kind === "line" || g.kind === "setting") && holderPath(g.path) === h);
    return t ? "judged against the NEW " + (t.kind === "line" ? "line " + t.path : "text `" + h + "`") + " of this answer, which was itself refused (" + [].concat(t.why).join("; ").slice(0, 160) + ")" : n ? "judged against the NEW text `" + h + "` of this answer" : "judged against `" + h + "` as it stands (this answer does not change its wording)"; };
  const P = { drills: [], tf: {}, questions: {}, order: {}, tasks: [], forms: {} }, back = [];
  gated.forEach((g) => {
    const k = g.kind; if (g.action === "drop" || g.action === "keep" || g.action === "sync") return;
    const put = (list, key, v) => { if (key) (P[list][key] = P[list][key] || []).push(v); else P[list].push(v); back.push([g, list, key]); };
    if (k === "drill") { const d = untyped(clone(g.new)); if (caseOnly(d)) d.caseOptions = true; if (!d.why) d.why = Object.fromEntries((d.options || []).filter((o) => o !== d.a).map((o) => [o, g.kept ? "kept" : "?"])); if (d.g === undefined && g.kept) delete d.g; put("drills", null, d); }
    else if (k === "tf") put("tf", keyOfHolder(holderPath(g.path || g.to)), proofAsText(after, g.path || g.to, g.new));
    else if (k === "question") put("questions", keyOfHolder(holderPath(g.path || g.to)), g.new);
    else if (k === "order") put("order", keyOfHolder(holderPath(g.path || g.to)), g.new);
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
    order.forEach((b) => { const pid = idOf(b), g = b[0]; if (drop.has(pid)) { g.refused = [].concat(drop.get(pid).why); const ag = ["tf", "questions", "order", "forms"].includes(b[1]) ? against(g.path || g.to) : null; if (ag) g.refused.push(ag); } else if (pass.has(pid)) { g.gatedItem = pass.get(pid).item; } });
    // options that differ only by a capital letter: kept as a choice only (typed answers are compared without case)
    gated.forEach((g) => { const d = g.gatedItem; if (g.kind === "drill" && d && (d.caseOptions || caseOnly(d))) { delete d.caseOptions; delete d.base; delete d.also; d.typed = false; } });
    // a drill on a named point must be on it; a kept drill keeps no `why`
    gated.forEach((g) => { if (g.kind === "drill" && g.point && !g.refused && !COV.onPoint(g.gatedItem || g.new, g.point, null, { nouns: COV.nounsOf(u0) })) g.refused = ["not on the point \"" + g.point.label + "\" (its rule: " + JSON.stringify(Object.assign({}, g.point, { id: undefined, unit: undefined, label: undefined })) + ")"]; });
    // a drill replaced in place keeps an alternative of a point that needs it (each alternative the answer of two drills)
    gated.forEach((g) => { if (g.kind !== "drill" || g.refused || !g.path || g.action === "add") return; const w = altLost(u0, g.path, g.gatedItem || g.new); if (w) g.refused = [w]; });
  }
  // decision (c): a restored piece wins over the new pieces of its unit it clashes with; those go on the list to replace
  gated.filter((g) => g.kept && g.refused).forEach((g) => {
    const clash = g.refused.map((w) => { const m = /(?:near-copy of|already in the level \()(?:\s*)([a-z]\d-\d\d) (vocab|phrase|drill|dialogue line|example)s? ?(\d+)?\)?(?:: (.*?)(?: \(build new|$))?/.exec(w); return m && m[1] === id ? m : null; });
    if (!clash.every(Boolean)) return;
    g.refused = null;
    clash.forEach((m) => {
      const paths = m[2] === "vocab" && m[3] !== undefined ? ["vocab[" + m[3] + "]"] : m[4] ? findQuote(u0, m[4]).slice(0, 3) : [];
      paths.filter((p) => !(kindOf(p) === "vocab" && keptEntry(getAt(u0, p)))).forEach((p) => { const key = "clash:" + p; if (W.items.some((y) => y.key === key)) return; W.items.push({ id: nextId(W), key, from: "decision (c), at fix import round " + r, kind: "replace", severity: "must", cheap: true, status: "open",
        finding: [{ kind: "decision", problem: "decision (c): a restored drill (\"" + g.new.q.replace("___", g.new.a) + "\") is the same or nearly the same sentence; the restored drill stays, so write a new sentence here" }], targets: [{ path: p, kind: kindOf(p), old: pieceOf(u0, p) }], history: [] }); });
    });
  });
  // no near copy of a piece of the same unit (or of another change of this round): a drill with the same answer and the
  // same sentence but one word (two with the same options), a phrase or example two words apart, a question on the same
  // evidence, a statement that is another's negation
  { const done = [];
    gated.forEach((g) => { if (g.refused || g.action === "keep" || g.action === "drop" || g.action === "sync" || g.kept || !g.new) return; const w = nearCopyOf(u0, g.kind, g.gatedItem || g.new, g.path, g.path || g.to, done, { required: g.action === "add" && (itemOf.get(g.id) || {}).add && itemOf.get(g.id).add.list === "phrases" }); if (w) g.refused = ["a near copy of " + w + ": write another sentence"]; else done.push(g); }); }
  // the spare names' identities (cast.json, authoritative): no change gives one of them another nationality, origin, home or
  // job; a form's accepted answers agree in gender with its person
  { const cf = path.join(S.specs, "cast.json"), sheet = exists(cf) ? CAST.loadCast(cf) : null;
    if (sheet) gated.forEach((g) => { if (g.refused || !g.new || !["replace", "add", "join", "restore"].includes(g.action)) return; const v = g.gatedItem || g.new;
      const cl = g.kind === "drill" && v && isS(v.q) ? CAST.pieceClashes(sheet, "drill", null, v) : CAST.pieceClashes(sheet, g.kind, g.path || g.to, v);
      if (cl.length) g.refused = ["the spare names' identities (cast.json): " + uniq(cl.map((c) => c.detail)).join("; ") + ": use a name whose identity fits, or a name of the unused list"];
      if (g.kind === "form" && g.path) { const r = getAt(u0, holderPath(g.path)), bad = CAST.formGender(sheet, Object.assign({}, r, { fields: v })); if (bad.length) g.refused = (g.refused || []).concat(bad.map((b) => "field " + b.label + ": " + b.why)); } }); }
  // a change that takes a fact away (a day, a time, a price, a place) while another piece of the unit still states it is
  // refused, unless that piece is changed in this round or kept by the writer with its path
  { const changed = new Set(gated.filter((g) => !g.refused && g.path && g.action !== "keep").map((g) => g.path)), acks = gated.filter((g) => g.ack);
    gated.forEach((g) => {
      if (g.refused || !g.path || !["replace", "drop", "join"].includes(g.action) || !["line", "text", "useful", "setting", "model"].includes(g.kind)) return;
      const was = factsOf(g.action === "join" ? JSON.stringify(g.old) : textOfPiece(g.kind, g.old)), now = g.action === "drop" ? [] : factsOf(g.action === "join" ? JSON.stringify(g.new) : textOfPiece(g.kind, g.new));
      const gone = was.filter((f) => !now.some((n) => sameFact(n, f))); if (!gone.length) return;
      const dep = dependentsOf(u0, g.path, gone), left = dep.filter((d) => !changed.has(d.path) && !acks.some((a) => a.id === g.id && a.path === d.path));
      if (left.length) g.refused = ["the change takes away " + uniq(left.flatMap((d) => d.facts)).join(", ") + ", which " + left.map((d) => d.path).join(", ") + " still state" + (left.length > 1 ? "" : "s") + ": send their replacement (or a drop) under this item, or keep each with its path and why"];
      // the pieces brought into step in this round go in with it, or none does (one group)
      else { const tie = dep.filter((d) => changed.has(d.path)).map((d) => d.path); if (tie.length) g.ties = uniq(tie); }
    }); }
  // the groups (groupsOf): an item whose findings ask for one answer is one group; a task that quotes a text's lines (as it
  // is, or as this answer changes it) goes with that text
  { const after1 = applyAll(u0, gated.filter((g) => !g.refused && !["keep", "resolved"].includes(g.action)));
    gated.forEach((g) => { if (wholeItem(itemOf.get(g.id))) g.whole = true; if (g.kind === "task") { const t = textsQuotedBy([u0, after1], g.new).concat(g.old ? textsQuotedBy([u0], g.old) : []); if (t.length) g.tiedTo = uniq(t); } }); }
  gated.filter((g) => g.refused).forEach((g) => refuse(g, g.refused));
  let ok = gated.filter((g) => !g.refused);
  // a group (one text with its exercises, a task's parts, one change alone; groupsOf) with a refused change is refused whole
  { const bad = dropped.map((d) => { const c = d.change || {}, pp = c.path ? piecePath(c.path) : null, it = live(c.id), kind = c.kind || (pp ? kindOf(pp) : null);
      return Object.assign({ id: it ? it.id : c.id, path: pp, to: c.to, action: c.action, kind, bad: true, ties: c.ties, tiedTo: c.tiedTo || (kind === "task" && c.new ? textsQuotedBy([u0], c.new) : undefined) }, wholeItem(it) ? { whole: true } : {}); });
    const out = new Set(); goesWith(ok.filter((g) => g.action !== "keep").concat(bad.filter((b) => b.action !== "keep" && b.action !== "resolved")), (g) => !!g.bad).forEach(([g, b]) => { out.add(g); refuse(g, "goes with a refused change on the same text or piece (" + b.map((y) => y.id + " " + (y.path || y.to || "")).join(", ") + "): a group goes in whole or not at all"); });
    ok = ok.filter((g) => !out.has(g)); }
  // validate.js and the quotes of the exercises: no group may add a problem, checked with the whole group applied
  { const acc = [], keeps = ok.filter((g) => g.action === "keep"), base = S.staged;
    const probs = (list) => { const uu = applyAll(u0, list); return I.newProblems(S, base, withUnit(base, uu)).concat(evidenceOf(uu).filter((m) => evidenceOf(u0).indexOf(m) < 0)); };
    const all = ok.filter((g) => g.action !== "keep");
    if (probs(all).length) groupsOf(all).forEach((gr) => { const was = probs(acc), now = probs(acc.concat(gr)).filter((m) => was.indexOf(m) < 0); if (now.length) gr.forEach((g) => refuse(g, "validate.js --full or the quotes of the exercises, with the whole group applied: " + now.join("; "))); else acc.push(...gr); });
    else acc.push(...all);
    ok = acc.concat(keeps); }
  // a `resolved` on a missing-something finding: every piece it names holds the words it names, and what coverage.js can
  // look for (must-recycle words, required phrases) is there, on the unit as this round's other changes leave it
  { const afterAll = applyAll(u0, ok.filter((g) => !["keep", "resolved"].includes(g.action)));
    ok = ok.filter((g) => {
      if (g.action !== "resolved" || !g.resolve || !g.resolve.found) return true;
      const it = itemOf.get(g.id), still = uniq((it ? it.finding : []).filter((f) => (g.resolve.missing || []).some((m) => m.problem === f.problem)).flatMap((f) => namedMissing(afterAll, f) || []).filter((x) => !x.at.length).map((x) => x.what));
      const pr = foundProblems(afterAll, g.resolve.found).concat(still.length ? ["still missing by coverage.js's rule: " + still.join(", ")] : []);
      if (!pr.length) return true; refuse(g, pr); return false;
    }); }
  // a `resolved` whose quoted texts are all gone once this round's other changes are applied (a2-01.w20 r2: the question it
  // pointed at was replaced under a2-01.w22) is no claim for the readers: it waits for those changes, and the item is done
  // when they are merged (merge, prepare); if they are refused, the item comes back as it is
  { const afterAll = applyAll(u0, ok.filter((g) => !["keep", "resolved"].includes(g.action))), all = allStrings(afterAll);
    ok = ok.filter((g) => {
      if (g.action !== "resolved" || !g.resolve) return true;
      const qs = g.resolve.quotes || []; if (!qs.length || qs.some((q) => whereQuoted(afterAll, q, all).length)) return true;
      const ps = (g.resolve.pieces || []).map((x) => x.path), by = ok.filter((o) => o !== g && o.path && o.action !== "keep" && o.action !== "resolved" && ps.some((p) => p === o.path || holderPath(p) === o.path || p.startsWith(o.path + ".") || o.path.startsWith(p + ".") || (holderPath(o.path) && holderPath(o.path) === holderPath(p))));
      const it = itemOf.get(g.id); if (it) { it.waitsFor = { round: r, changes: by.map((o) => ({ item: o.id, path: o.path })) }; it.history = (it.history || []).concat([{ round: r, result: "resolved set aside: its quoted text is gone once this round's change" + (by.length > 1 ? "s" : "") + " at " + (by.map((o) => o.path + " (" + o.id + ")").join(", ") || "other pieces") + " are applied; the item is done when they are merged" }]); }
      NOTE("  set aside " + g.id + " resolved: its quoted text goes with this round's change" + (by.length ? " at " + by.map((o) => o.path + " (" + o.id + ")").join(", ") : "s"));
      return false;
    }); }
  // what each change hangs on: the exercises on a changed text, solved again against it
  const finalU = applyAll(u0, ok.filter((g) => g.action !== "keep"));
  ok.forEach((g) => {
    if (g.action === "restore" && (kindOf(g.path) === "text")) { const it = itemOf.get(g.id), rq = (it.restore && it.restore.questions) || []; g.deps = rq.length ? rq.map((q, j) => ({ path: g.path + ".questions[" + j + "]", kind: "question", text: keyOfHolder(g.path), item: q, restored: true })) : depsOf(finalU, g.path); return; }
    if (g.action === "restore") return;
    if (g.kind === "line" || g.kind === "text") g.deps = depsOf(finalU, g.kind === "line" && !getAt(finalU, g.path) ? holderPath(g.path) + ".lines[0]" : g.path).filter((d) => !ok.some((o) => o.path === d.path));
  });
  E.write(S.P("fix", id + ".r" + r + ".gated.json"), { unit: id, round: r, sig: L.hash(JSON.stringify(u0)), changes: ok.map((g) => { const y = Object.assign({}, g); delete y.refused; if (g.gatedItem) { y.new = g.gatedItem; delete y.gatedItem; } return y; }) });
  E.write(S.P("log", "fix-" + id + ".r" + r + ".json"), dropped);
  dropped.forEach((d) => { const it = itemOf.get(d.change && d.change.id); if (it) { it.history = (it.history || []).concat([{ round: r, result: "refused at the gate", why: d.why, path: d.change.path }]); } });
  saveWork(W);
  NOTE(id + " fix round " + r + ": " + ok.length + " changes through the gate (" + ["replace", "restore", "add", "drop", "keep", "sync"].map((a) => a + " " + ok.filter((g) => g.action === a).length).join(", ") + "), " + dropped.length + " refused (" + E.rel(S.P("log", "fix-" + id + ".r" + r + ".json")) + ")");
  dropped.slice(0, 12).forEach((d) => NOTE("  refused " + (d.change.id || "?") + " " + (d.change.path || d.change.to || "") + ": " + d.why.join("; ").slice(0, 300)));
}
// word edit distance (on the near-copy rule's words)
function wdist(a, b) { const d = Array.from({ length: a.length + 1 }, (x, i) => [i].concat(new Array(b.length).fill(0))); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
const fillD = (d) => String(d.q || "").replace("___", d.a || "");
const PW = (s) => norm(s).replace(/[^\p{L}\p{N}' ]+/gu, " ").split(/\s+/).filter(Boolean);
const noNon = (s) => L.nearWords(s).filter((w) => w !== "non");
// one run of words inside another (the shorter 5+ words, the longer at most twice as long): "La lezione è molto bella"
// inside "La lezione di italiano è molto bella" is not; "Il treno parte alle otto" inside "Il treno parte alle otto di sera" is
const inside = (a, b) => { const [x, y] = a.length <= b.length ? [a, b] : [b, a]; if (x.length < 5 || y.length > 2 * x.length) return false; for (let i = 0; i + x.length <= y.length; i++) if (x.every((w, j) => y[i + j] === w)) return true; return false; };
const closeWords = (s, o) => o.length >= 3 && s.length >= 3 && (wdist(s, o) <= 1 || (wdist(s, o) <= 2 && Math.min(s.length, o.length) >= 6) || inside(s, o));
// the sentences of a unit a drill may not copy: vocabulary and grammar examples, phrases, useful phrases, lines
function sentencePool(u) {
  return [].concat((u.vocab || []).map((x, j) => ["vocab[" + j + "]", x[2]]), (u.grammar || []).flatMap((g, gi) => (g.examples || []).map((x, j) => ["grammar[" + gi + "].examples[" + j + "]", x[0]])), (u.phrases || []).map((x, j) => ["phrases[" + j + "]", x[0]]), ((u.pratica || {}).phrases || []).map((x, j) => ["pratica.phrases[" + j + "]", x[1]]),
    ["dialogue", "pratica"].flatMap((h) => ((u[h] || {}).lines || []).flatMap((l, j) => L.sentencesOf(String(l[1] || "")).map((t) => [h + ".lines[" + j + "]", t])))).filter(([, x]) => isS(x));
}
// a near copy of `v` (kind) among the unit's pieces (but the one at `skip`) and the changes already through (`batch`):
// "drills[12] (...)" or null
function nearCopyOf(u, kind, v, skip, at, batch, opts) {
  const within = opts && opts.required ? () => false : inside;
  const W = L.nearWords;
  if (kind === "drill" && v && isS(v.q)) {
    const s = W(fillD(v)), a = norm(v.a), os = (v.options || []).map(norm).sort().join("|");
    const pool = (u.drills || []).map((d, j) => ["drills[" + j + "]", d]).filter(([p]) => p !== skip).concat(batch.filter((g) => g.kind === "drill").map((g) => ["a drill of this round", g.gatedItem || g.new]));
    for (const [p, d] of pool) { if (!d || norm(d.a) !== a) continue; const k = wdist(s, W(fillD(d))); if (k <= 1 || (k <= 2 && (d.options || []).map(norm).sort().join("|") === os)) return p + " (" + fillD(d) + ")"; }
    // another drill's sentence with one word changed, whatever its answer (a1-13 drills[49] and drills[5])
    for (const [p, d] of pool) { if (!d || !isS(d.q)) continue; const o = W(fillD(d)); if (Math.min(s.length, o.length) >= 4 && wdist(s, o) <= 1) return p + " (" + fillD(d) + ")"; }
    // a sentence of the unit: a vocabulary or grammar example, a phrase, or a line of the dialogue or transaction (a drill
    // that gives away a line's answer)
    for (const [p, x] of sentencePool(u)) { const o = W(x); if (closeWords(s, o)) return p + " (" + x + ")"; }
  }
  if (["phrase", "useful", "gex", "vocab"].includes(kind) && Array.isArray(v)) {
    const t = kind === "useful" ? v[1] : kind === "vocab" ? v[2] : v[0], s = W(t); if (s.length < 4) return null;
    const pool = [].concat((u.phrases || []).map((x, j) => ["phrases[" + j + "]", x[0]]), ((u.pratica || {}).phrases || []).map((x, j) => ["pratica.phrases[" + j + "]", x[1]]), (u.vocab || []).map((x, j) => ["vocab[" + j + "]", x[2]]), (u.grammar || []).flatMap((g, gi) => (g.examples || []).map((x, j) => ["grammar[" + gi + "].examples[" + j + "]", x[0]])))
      .filter(([p]) => p !== skip).concat(batch.filter((g) => ["phrase", "useful", "gex", "vocab"].includes(g.kind)).map((g) => ["a piece of this round", g.kind === "useful" ? g.new[1] : g.kind === "vocab" ? g.new[2] : g.new[0]]));
    for (const [p, x] of pool) { const o = W(x); if (o.length < 4 || norm(x) === norm(t)) continue; const k = wdist(s, o); if (k <= 1 || (k <= 2 && Math.min(s.length, o.length) >= 6) || within(s, o)) return p + " (" + x + ")"; }
  }
  const h = at && holderPath(at);
  if (kind === "question" && v && isS(v.q) && h) {
    const pool = ((getAt(u, h) || {}).questions || []).map((q, j) => [h + ".questions[" + j + "]", q]).filter(([p]) => p !== skip).concat(batch.filter((g) => g.kind === "question" && holderPath(g.path || g.to) === h).map((g) => ["a question of this round", g.new]));
    for (const [p, q] of pool) { if (!q) continue; if ((isS(v.evidence) && isS(q.evidence) && norm(v.evidence) === norm(q.evidence)) || (Math.min(PW(v.q).length, PW(q.q).length) >= 4 && wdist(PW(v.q), PW(q.q)) <= 1 && norm((v.options || [])[v.a] || "") === norm((q.options || [])[q.a] || ""))) return p + " (" + q.q + ")"; }
  }
  if (kind === "tf" && Array.isArray(v) && h) {
    const pool = ((getAt(u, h) || {}).tf || []).map((t, j) => [h + ".tf[" + j + "]", t]).filter(([p]) => p !== skip).concat(batch.filter((g) => g.kind === "tf" && holderPath(g.path || g.to) === h).map((g) => ["a statement of this round", g.new]));
    for (const [p, t] of pool) { if (!Array.isArray(t)) continue; if (wdist(noNon(v[0]), noNon(t[0])) <= 1) return p + " (" + t[0] + ")"; }
  }
  return null;
}
// a true-or-false proof on an everyday text quoted as the packet shows a row ("Caffè | 1,10", "Nome: Emma") is stored
// as the text reads it (validate.js: the row's cells joined by spaces)
function proofAsText(u, p, t) {
  const h = holderPath(p), r = h && /^realia/.test(h) ? getAt(u, h) : null;
  if (!r || !Array.isArray(t) || typeof t[3] !== "string") return t;
  const text = V.realiaText(r); if (text.includes(t[3])) return t;
  const alt = [t[3].replace(/\s*\|\s*/g, " "), t[3].replace(/\s*\|\s*/g, " ").replace(/:\s+/g, " ")].find((x) => text.includes(x));
  return alt ? [t[0], t[1], t[2], alt] : t;
}
const caseOnly = (d) => Array.isArray(d.options) && d.options.some((o, i) => d.options.some((p, j) => j !== i && o !== p && o.toLowerCase() === p.toLowerCase()));
function withUnit(mod, u) { const m = clone(mod); m.units = m.units.map((y) => (y.id === u.id ? u : y)); return m; }
// Changes that go in together or not at all (a2-01 r2: one solver unsure of one entry of a sort on the transaction sank
// sixteen changes of one item over four texts, the reading and the dialogue among them, which every reader and solver
// accepted). A group is a TEXT, not an item: every change on one text with the exercises on it (a line, the text, its
// true or false, questions, order runs, a form's fields, and a task tied to the text by `about` or by quoting its lines:
// `tiedTo`), whichever item they come from, so an exercise never goes in without the text version it was solved against;
// the parts of one task or of the role-play, and the body and table of one grammar section, are one group; two changes
// one of which takes away a fact (a day, a time, a price, a place) the other's piece states are one group (`ties`); a
// `resolved` goes with the texts of the pieces that hold its quote. Every other change (a drill, a phrase, a useful phrase,
// a vocabulary or grammar example, a task tied to no text) is a group of its own. An item whose findings ask for its
// pieces to change together (`whole`: "in one answer", "agree with", "everywhere in the unit") is one group, as before.
// The groups of one item are independent: an item is done when all of them are in (merge, `inParts`).
const ALONE = new Set(["drill", "phrase", "useful", "gex", "vocab"]);
// a task's or the role-play's parts, a grammar section's body and table: the piece family a path belongs to
const partOf = (p) => { const m = /^(roleplay|writing2?|speaking)\./.exec(p || "") || /^(grammar\[\d+\])\.(body|table|tcols|verb|pairs)$/.exec(p || ""); return m ? m[1] : null; };
const WHOLE_ITEM = /\bin (this |the same )?one answer\b|\btogether\b|\bagrees?\b|\beverywhere in the unit\b|\bin step\b|\bthe same example\b|\bgoes with this item\b/i;
const wholeItem = (it) => !!it && (it.finding || []).some((f) => WHOLE_ITEM.test(String(f.problem || "")));
function groupKeys(g) {
  const keys = [], at = g.path || g.to || "";
  if (g.whole && !(g.action === "add" && ALONE.has(g.kind))) keys.push("item:" + g.id);
  // a useful phrase of the transaction is no part of its text: no exercise hangs on it (a2-01 r1: a refused useful phrase
  // took the whole transaction, and every item on it, with it)
  const h = g.kind === "useful" ? null : holderPath(at); if (h) keys.push("text:" + h);
  const pt = partOf(at); if (pt) keys.push("part:" + pt);
  [].concat(g.tiedTo || []).forEach((x) => keys.push("text:" + x));
  if (g.path) keys.push("path:" + g.path);
  [].concat(g.ties || []).forEach((p) => keys.push("path:" + p));
  if (g.action === "resolved") ((g.resolve || {}).pieces || []).forEach((x) => { const hh = holderPath(x.path); keys.push(hh ? "text:" + hh : "path:" + x.path); });
  return keys;
}
function groupsOf(changes) {
  const par = changes.map((x, i) => i), f = (i) => (par[i] === i ? i : (par[i] = f(par[i]))), seen = new Map();
  changes.forEach((g, i) => groupKeys(g).forEach((k) => { if (seen.has(k)) par[f(i)] = f(seen.get(k)); else seen.set(k, i); }));
  const out = new Map(); changes.forEach((g, i) => { const r = f(i); out.set(r, (out.get(r) || []).concat([g])); });
  return [...out.values()];
}
// The changes that go with a refused one ([change, the refused ones of its group]): the real changes by their groups
// (groupsOf). A `resolved` is no change: it goes with the texts it was judged on (refused when one of their changes is),
// but its own refusal leaves the item open and takes nothing with it, and it ties no two groups together (a2-04 r3: one
// refused claim on the English sort instruction sank a line, a statement and a task both readers and solvers accepted)
function goesWith(changes, isBad) {
  const real = changes.filter((g) => g.action !== "keep" && g.action !== "resolved"), out = [];
  groupsOf(real).forEach((gr) => { const b = gr.filter(isBad); if (b.length) gr.filter((g) => !isBad(g)).forEach((g) => out.push([g, b])); });
  changes.filter((g) => g.action === "resolved" && !isBad(g)).forEach((g) => { const mine = groupsOf(real.concat([g])).find((gr) => gr.includes(g)), b = mine.filter((y) => y !== g && isBad(y)); if (b.length) out.push([g, b]); });
  return out;
}
// the texts a task quotes (a whole line, or a sentence of 12+ characters, of the text in any of `units`), or names by `about`
function textsQuotedBy(units, v) {
  if (!v || typeof v !== "object") return [];
  const out = new Set(), mine = new Set(stringsOf(v).map(norm).filter((s) => s.length >= 12));
  if (isS(v.about)) { const h = holderPath(pathOfKey(v.about.trim())); if (h) out.add(h); }
  if (!mine.size) return [...out];
  units.filter(Boolean).forEach((u) => ["dialogue", "pratica", "reading"].concat((u.realia || []).map((r, i) => "realia[" + i + "]"), (u.listen || []).map((r, i) => "listen[" + i + "]")).forEach((h) => {
    if (out.has(h)) return; const v0 = pieceOf(u, h); if (!v0) return;
    const said = (h === "dialogue" || h === "pratica" ? (v0.lines || []).map((l) => String(l[1] || "")) : stringsOf(v0));
    if (said.some((s) => [s].concat(L.sentencesOf(s)).some((x) => mine.has(norm(x))))) out.add(h);
  }));
  return [...out];
}
// a line taken out of a dialogue or transaction: the numbers of later lines in its true or false proofs and order runs
// move up one (`into`: the line it was joined to, for proofs that named it)
function removeLine(u, h, k, into) {
  const v = getAt(u, h); v.lines.splice(k, 1);
  if (Array.isArray(v.tf)) v.tf.forEach((t) => { if (Number.isInteger(t[3])) t[3] = t[3] > k ? t[3] - 1 : t[3] === k && into !== undefined ? into : t[3]; });
  if (Array.isArray(v.order)) v.order = v.order.map((r) => [r[0] > k ? r[0] - 1 : r[0], r[1] >= k ? r[1] - 1 : r[1]]);
}
// the pipeline's own check of the exercises' quotes (validate.js does not check a question's evidence)
const evidenceOf = (u) => COV.evidenceProblems(u).map((x) => u.id + ": " + x);
// the gate of one replaced piece: shape done; known words, repeats, originality, lengths, kept entries, restores
// the pieces one writer's answer replaces, drops or joins: none of them counts as "already in this unit" for another change of
// the same answer (a line moved within a text is no repeat of the copy it replaces)
let ANSWER_PATHS = new Set();
const blankOf = (x) => (typeof x === "string" ? "" : Array.isArray(x) ? x.map(blankOf) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, blankOf(y)])) : x);
// the sentences of a unit a change at `p` may not repeat: the unit without that piece and without the other pieces the same
// answer replaces (`paths`), normalised
function hereSentences(u0, p, paths, sentencesOfUnit) {
  const base = clone(u0); [...paths].filter((q) => q !== p && getAt(base, q) !== undefined).forEach((q) => setAt(base, q, blankOf(getAt(base, q)))); delAt(base, p);
  return new Set((sentencesOfUnit || I.sentencesOfUnit)(base).map(norm).filter(Boolean));
}
// The lengths a replaced text keeps, from the same source as the core gate (next.js countsOf, from the level's
// targets.json): dialogue and transaction lines, useful phrases, monologue words (checkPractice takes the transaction's
// with KC as core import does; an everyday text has no length beyond checkPractice's, in either gate); a reading's words
// within validate.js's range for the level as well (A1: the specification's 60-110 within 50-100; A2: 90-155 both).
function textBounds(KC, Lv) {
  const vr = V.READING_WORDS[String(Lv || "A1").toUpperCase()] || KC.readingWords;
  return { dialogue: KC.dlines, pratica: KC.plines, useful: KC.useful, reading: [Math.max(KC.readingWords[0], vr[0]), Math.min(KC.readingWords[1], vr[1])], listen: KC.listenWords };
}
function gateOne(id, u0, kind, p, v, old, lex, said, KC, it, c) {
  const why = [], here = hereSentences(u0, p, ANSWER_PATHS);
  const words = (ss, formula) => { const un = uniq(ss.flatMap((s) => I.unknownIn(lex, s))).filter((w) => !(formula || []).includes(w)); if (un.length) why.push("words not known by this unit: " + un.map((w) => w + ("")).join(", ")); };
  // a sentence the piece already had before this change is no new repeat within the unit (a reading that takes up one of
  // the unit's phrases keeps it when the text is rewritten)
  const was = new Set(); (function walk(x) { if (typeof x === "string") x.split(/(?<=[.!?…])\s+|\n+/).forEach((t) => was.add(norm(t))); else if (x && typeof x === "object") Object.values(x).forEach(walk); })(old);
  const repeat = (ss, min) => ss.forEach((s) => { const k = norm(s); if (k.split(" ").length >= (min || 1) && said.has(k)) why.push("already in the course (" + said.get(k) + "): " + s); else if (here.has(k) && k.split(" ").length >= 3 && !was.has(k)) why.push("already in this unit: " + s); });
  const orig = (t) => { const o = I.originality(S, t); if (o) why.push(o); };
  if (/[‘’“”]/.test(JSON.stringify(v))) why.push("curly quotes");
  if (["vocab", "phrase", "gex", "useful", "line", "model", "starter"].indexOf(kind) >= 0) {
    // a transaction's formula words are known in it, and in the unit's everyday texts, form, models and role-play opening
    const ss = italianOf(kind, v), fw = (kind === "line" && /^pratica/.test(p)) || kind === "useful" || kind === "model" || kind === "starter" ? I.formulaOf(lex, u0.pratica) : []; words(ss, fw); repeat(ss, kind === "line" || kind === "model" ? 5 : 1); orig(ss.join(" "));
    if (kind === "phrase") { const k = wc(v[0]); if (k < 3 || k > 9) why.push("a phrase has 3-9 words"); if (!/[.!?]$/.test(v[0].trim())) why.push("a phrase ends with . ! or ?"); if (L.ODD.test(v[0])) why.push("digits, slashes, brackets, quotes or ... keep a phrase out of the rounds"); if (/\((?:in)?formal\)|\(plural\)/.test(v[1])) why.push("a phrase carries no hint"); }
    // a telephone number said aloud in a transaction line stays in words (owner, 2026-12-11, ruling e); a dialogue line gives it in digits
    if (kind === "line" && !/^pratica/.test(p) && I.phoneDigits(S) && I.phoneLines({ lines: [v] }).length) why.push(I.PHONE_RULE);
    if ((kind === "line" || kind === "useful") && DIGIT_SPOKEN.test(kind === "line" ? v[1] : v[1])) why.push("decision (f): a price or a time in a spoken line is written in words");
    if (kind === "line" && SPELL_CAPS.test(v[1])) why.push("decision (e): spelling aloud is written as letter names in words");
    // a kept entry is never patched, but for a progression fault its example and translation may be replaced (owner,
    // 2026-12-10): the headword and its English stay
    if (kind === "vocab" && keptEntry(old)) { if (!progressionItem(it)) why.push("a kept vocabulary entry (today's course, word for word) is never patched (README: kept material); only for a progression or cast-sheet fault may its example be replaced"); else if (v[1] !== old[1]) why.push("a kept entry keeps its headword and its English: write only a new example and its translation"); }
  }
  if (kind === "gbody" && /[‘’“”]/.test(v)) why.push("straight quotes");
  if (kind === "text") {
    const h = holderPath(p), tk = h.replace(/\[\d+\]$/, "");
    const ss = I.textSentences(tk === "realia" ? "realia" : tk === "listen" ? "listen" : tk, v);
    if (tk === "dialogue") { const dl = textBounds(KC, S.Lv).dialogue; if (!Array.isArray(v.lines) || v.lines.length < dl[0] || v.lines.length > dl[1] || !v.lines.every((l) => Array.isArray(l) && l.length === 3 && l.every(isS))) why.push(dl.join("-") + " lines of [speaker, Italian, English]"); if (!same(uniq((v.lines || []).map((l) => l[0])).sort(), Object.keys(old.cast || {}).sort()) || !same(v.cast, old.cast)) why.push("the same two speakers and cast " + JSON.stringify(old.cast)); I.phoneLines(v).forEach((j) => why.push("line " + j + ": " + I.PHONE_RULE)); }
    if (tk === "pratica") { V.checkPractice({ pratica: v, realia: [{ type: "notice", title: "x", lines: ["x"], tf: [] }] }, (m) => { if (!/realia|tf must/.test(m)) why.push(m); }, KC); if (v.title !== old.title || !same(v.cast, old.cast) || v.learner !== old.learner) why.push("the same title, cast and learner"); }
    if (tk === "reading") { const rw = textBounds(KC, S.Lv).reading, k = wc(v.text); if (k < rw[0] || k > rw[1]) why.push(k + " words, want " + rw.join("-") + " (the specification's range within validate.js's)"); const e = I.enShapeProblem("reading", v); if (e) why.push(e); }
    if (tk === "realia") { if (v.type !== old.type) why.push("type must stay " + old.type); V.checkPractice({ realia: [v] }, (m) => { if (!/needs tf or questions|fields must be 3-12/.test(m)) why.push(m); }); const e = I.enShapeProblem("realia", v); if (e) why.push(e); }
    if (tk === "listen") { if (v.kind !== old.kind || v.voice !== old.voice) why.push("kind and voice stay"); V.checkPractice({ listen: [v] }, (q) => { if (!/needs tf or questions/.test(q)) why.push(q); }); const k = wc(v.text), lw = textBounds(KC, S.Lv).listen; if (k < lw[0] || k > lw[1]) why.push(k + " words, want " + lw.join("-")); const e = I.enShapeProblem("listen", v); if (e) why.push(e); }
    if (tk === "dialogue" || tk === "pratica") (v.lines || []).forEach((l, j) => { if (DIGIT_SPOKEN.test(l[1])) why.push("line " + j + ": decision (f): a price or a time in a spoken line is written in words"); if (SPELL_CAPS.test(l[1])) why.push("line " + j + ": decision (e): spelling aloud as letter names in words"); });
    if (tk === "listen" && (DIGIT_SPOKEN.test(v.text) || SPELL_CAPS.test(v.text))) why.push("decisions (e), (f): a monologue says prices, times and spellings in words");
    // a transaction's formula words are known in it and in the unit's everyday texts and form (rule of 2026-12-11)
    const fw = tk === "pratica" ? I.formulaOf(lex, v) : tk === "realia" ? I.formulaOf(lex, u0.pratica) : [];
    if (c.action !== "restore") { words(ss, fw); repeat(ss, 5); orig(ss.join(" ")); }
    else words(ss, fw); // a restored kept text: its words and cast facts only (owner, 2026-12-10)
  }
  if (c.action === "restore") why.push(...restoreProblems(it, p, v, c));
  return uniq(why);
}
const progressionItem = (it) => (it.finding || []).some((f) => /progression|cast/i.test(f.kind || "") || /cast sheet|contradicts the cast/i.test(f.problem || "") || /progression|before a1-\d\d|only (from|in) a1-\d\d|taught (only )?in a1-\d\d|not (yet )?taught/i.test(f.problem || ""));
// a vocabulary entry kept word for word from today's course
// (a level switched in, with an `epoch`, and staged again for fix rounds is its own copy: its entries are not kept material)
const keptEntry = (e) => Array.isArray(e) && Object.entries(S.old || {}).some(([l, m]) => !(l === S.lv && S.staged && m.epoch !== undefined) && m.units.some((u) => (u.vocab || []).some((x) => same(x, e))));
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
// an addition under an item whose finding asks for new pieces (`adds`): drills (to the sections it names), tasks, true or
// false and questions on a text it names, each list up to the unit's maximum (counted over the whole answer)
function gateExtra(u0, it, c, KC, used) {
  const to = String(c.to || "").replace(/\s+/g, "").replace(/^(realia|listen)(\d+)/, "$1[$2]");
  if (!it.adds.includes(to)) return { why: "this item may add to " + it.adds.join(", ") + "; the change names " + JSON.stringify(c.to || "") };
  const room = addRoom(u0, to, KC) - (used.get(to) || 0);
  if (room <= 0) return { why: to + " is at the unit's maximum (" + (to === "drills" ? KC.drillsMax : to === "tasks" ? KC.tasks.max : "this text's count") + "): replace a piece instead, or drop a weaker one under this item" };
  const v = c.new; let ok;
  if (to === "drills") {
    if (!v || typeof v !== "object" || Array.isArray(v) || !isS(v.q)) return { why: "a drill object" };
    const secs = it.addSections && it.addSections.length ? it.addSections : (u0.grammar || []).map((g, i) => i);
    if (!secs.includes(v.g)) return { why: "g must be " + secs.join(" or ") + " (the section" + (secs.length > 1 ? "s" : "") + " the finding names)" };
    ok = { to, kind: "drill", new: v };
  } else if (to === "tasks") {
    if (!v || typeof v !== "object" || Array.isArray(v) || !isS(v.t)) return { why: "a task object" };
    ok = { to, kind: "task", new: v };
  } else { const m = ADD_TEXT.exec(to); ok = { to, kind: m[2] === "questions" ? "question" : "tf", new: v }; }
  used.set(to, (used.get(to) || 0) + 1);
  return { ok };
}
// an addition: drills on a point, a required phrase, table rows or a column
function gateAdd(id, u0, it, c, lex, said) {
  const a = it.add; if (it.kind !== "add" || !a) return { why: "this item asks for no addition" };
  const to = c.to === "pratica.phrases" && a.list === "phrases" ? "pratica.phrases" : c.to;
  // grammar examples may go to every section the item's findings name (a finding on "grammar[1].examples, grammar[2].examples")
  const exLists = /\.examples$/.test(a.list) ? uniq([a.list].concat(it.finding.flatMap((f) => [...String(f.where || "").matchAll(/grammar\[(\d+)\]\.examples/g)].map((m) => "grammar[" + m[1] + "].examples"))).filter((l) => getAt(u0, l.replace(/\.examples$/, "")))) : [a.list];
  const head = (l) => { const m = /^grammar\[(\d+)\]/.exec(l || ""); return m && u0.grammar[m[1]] ? l + " (section heading: \"" + u0.grammar[m[1]].h + "\")" : l; };
  if (!exLists.includes(to) && !(to === "pratica.phrases" && a.list === "phrases")) return { why: "this item adds to " + exLists.map(head).join(" or ") + "; the change names " + head(to) };
  if (a.list === "vocab") {
    const v = c.new; if (!Array.isArray(v) || v.length !== 4 || !v.every(isS)) return { why: "shape: [headword, English, example, its English]" };
    if (v[0] !== a.headword || v[1] !== a.en) return { why: "the headword and its English are given: " + JSON.stringify([a.headword, a.en]) };
    if (!(u0.fields || []).some((f) => f.en === a.field)) return { why: "no field " + JSON.stringify(a.field) + " in the unit" };
    const why = gateOne(id, u0, "vocab", "vocab[999]", v, [a.headword, a.en], lex, said, I.countsOf(S, id), it, c);
    return why.length ? { why } : { ok: { to: "vocab", kind: "vocab", new: v, field: a.field } };
  }
  if (a.list === "drills") { const d = c.new; if (!d || typeof d !== "object" || !isS(d.q)) return { why: "a drill object" }; if (d.g !== a.section - 1) return { why: "g must be " + (a.section - 1) + " (the section asked for)" }; const P = a.point ? ((S.targets.points || {}).list || []).find((x) => x.id === a.point) : null; return { ok: { to, kind: "drill", new: d, point: P || undefined } }; }
  { const m = /^(.*)\.(questions|tf|order)$/.exec(a.list); if (m) { if (!getAt(u0, m[1])) return { why: "no text " + m[1] }; return { ok: { to, kind: m[2] === "questions" ? "question" : m[2], new: c.new } }; } }
  if (a.list === "phrases") {
    const v = c.new, kind = to === "pratica.phrases" ? "useful" : "phrase", bad = shapeOk(kind, v); if (bad) return { why: "shape: " + bad };
    const it2 = kind === "useful" ? v[1] : v[0], re = COV.phraseRe({ it: a.expression, match: a.match });
    if (!re.test(a.match ? it2 : L.norm(it2))) return { why: "the phrase does not contain the expression \"" + a.expression + "\"" };
    // a required phrase may repeat a line or a table cell of its own unit (it teaches the expression as a phrase); never a
    // vocabulary example or a dialogue line word for word (validate.js counts that as a fault)
    const exact = new Set([].concat((u0.vocab || []).map((x) => x[2]), ((u0.dialogue || {}).lines || []).map((l) => l[1])).map(norm));
    if (exact.has(norm(it2))) return { why: "the same as a vocabulary example or a dialogue line of the unit (validate.js counts that as a fault): write a short sentence built on the expression" };
    const why = gateOne(id, u0, kind, kind === "useful" ? "pratica.phrases[999]" : "phrases[999]", v, null, Object.assign({}, lex, { isKnown: lex.isKnown }), said, I.countsOf(S, id), it, c).filter((w) => !(/words not known/.test(w) && w.split(": ")[1].split(", ").every((x) => (a.formula || []).includes(x)))).filter((w) => !/^already in this unit/.test(w));
    return why.length ? { why } : { ok: { to, kind, new: v, read: true } };
  }
  if (/^grammar\[\d+\]\.examples$/.test(a.list)) {
    const v = c.new, bad = shapeOk("gex", v); if (bad) return { why: "shape: " + bad };
    const why = gateOne(id, u0, "gex", to + "[999]", v, null, lex, said, I.countsOf(S, id), it, c);
    return why.length ? { why } : { ok: { to, kind: "gex", new: v } };
  }
  if (/^grammar\[\d+\]\.table$/.test(a.list)) {
    const g = toks(a.list)[1], tb = u0.grammar[g].table, tc = u0.grammar[g].tcols;
    if (a.column) { const col = c.column; if (!Array.isArray(col) || col.length !== tb.length || !col.every(isS)) return { why: "column: one cell for each of the " + tb.length + " rows" }; if (tb[0].length >= 4) return { why: "the table has 4 cells a row already" }; if (c.verb !== a.column) return { why: "verb must be " + a.column }; const miss = a.forms.filter((f) => !col.some((x) => x.split(/\s*\/\s*/).includes(f))); if (miss.length) return { why: "the column lacks " + miss.join(", ") }; return { ok: { to, kind: "table", column: col, verb: c.verb, read: true } }; }
    if (a.rows) { const rows = c.rows; if (!Array.isArray(rows) || !rows.length || rows.length > 4 || !rows.every((x) => Array.isArray(x) && x.length === tb[0].length && x.every(isS))) return { why: "rows: 1-4 rows of " + tb[0].length + " cells" }; const cells = rows.flat().join(" ").replace(/[!?]/g, " ").split(/\s+/), miss = a.rows.filter((f) => cells.indexOf(f) < 0); if (miss.length) return { why: "the rows lack " + miss.join(", ") }; return { ok: { to, kind: "table", rows, tcols: tc, read: true } }; }
  }
  return { why: "nothing to add" };
}
// the options of a new drill or question in an order of their own (as practice merge: a seeded shuffle). A drill's right
// option is never first (validate.js: the right option of a unit's drills may not be first too often); a question of a
// set (`taken`: the right answers' positions of the other questions of its text) goes where the set's right answers are
// fewest (L.spreadPlaced), first place included, so that a writer's reorder of a set is not undone into second or third
function placed(q, taken) {
  if (!q || !Array.isArray(q.options) || q.options.length < 2) return q;
  const key = q.q + "|" + q.options.join("|");
  if (typeof q.a === "number" && Array.isArray(taken)) { const s = L.spreadPlaced(q.options, q.a, taken, "fix|" + key); return Object.assign({}, q, s); }
  const order = L.shuffled(q.options.map((o, i) => i), "fix|" + key), drill = typeof q.a === "string";
  let o = order.map((i) => q.options[i]); const right = drill ? q.a : q.options[q.a];
  if (o[0] === right) o.push(o.shift());
  return Object.assign({}, q, { options: o }, drill ? {} : { a: o.indexOf(right) });
}
// a unit with the changes applied: replacements and restores in place, additions appended, drops last (highest index first)
// a drill that is never typed carries no base or also (validate.js): a writer's `typed: false` with a base is evened out
const untyped = (d) => { if (d && typeof d === "object" && d.typed === false) { delete d.base; delete d.also; } return d; };
function applyAll(u0, changes0) {
  const u = clone(u0), pend = new Set();
  // what went through the practice gate is what goes in (a true-or-false proof as the text reads it, a drill's fields)
  const changes = changes0.map((g) => (g.gatedItem ? Object.assign({}, g, { new: g.gatedItem }) : g)).map((g) => (g.kind === "drill" && g.new && typeof g.new === "object" ? Object.assign({}, g, { new: untyped(clone(g.new)) }) : g));
  changes.filter((g) => g.action === "replace" || g.action === "restore").forEach((g) => {
    if (kindOf(g.path) === "text") { const cur = getAt(u, g.path) || {}, keep = {}; DEPKEYS.forEach((k) => { if (cur[k] !== undefined) keep[k] = cur[k]; }); if (g.action === "restore" && (g.deps || []).some((d) => d.restored)) { keep.questions = g.deps.filter((d) => d.restored).map((d) => d.item); } setAt(u, g.path, Object.assign({}, g.new, keep));
      // a restore brings back the questions it restored and keeps the text's order runs and true-or-false (an order run
      // added in another round was lost this way: a1-07 round 4); a run past the restored lines goes (validate then names it)
      if (g.action === "restore") { const t = getAt(u, g.path), n = (t.lines || []).length; if (Array.isArray(t.order)) { t.order = t.order.filter((r) => Array.isArray(r) && r[1] < n); if (!t.order.length) delete t.order; } } }
    else if (kindOf(g.path) === "table") { const gg = getAt(u, g.path.replace(/\.table$/, "")), v = Array.isArray(g.new) ? { table: g.new } : g.new; gg.table = clone(v.table); ["tcols", "verb", "pairs"].forEach((k) => { if (v[k] !== undefined) { if (v[k] === null) delete gg[k]; else gg[k] = clone(v[k]); } }); }
    else { const v = g.kind === "drill" && g.action === "replace" ? placed(clone(g.new)) : clone(g.new); if (g.kind === "drill" && v && typeof v === "object") delete v.why; if (g.kind === "question" && g.action === "replace" && v && typeof v === "object") pend.add(v); setAt(u, g.path, v); }
  });
  changes.filter((g) => g.action === "sync").forEach((g) => { const gg = getAt(u, g.path.replace(/\.table$/, "")); if (g.new.h) gg.h = g.new.h; if (g.new.table) { gg.table = clone(g.new.table); gg.tcols = clone(g.new.tcols); } });
  changes.filter((g) => g.action === "add").forEach((g) => {
    if (g.kind === "drill") { const d = placed(clone(g.new)); delete d.why; u.drills = (u.drills || []).concat([d]); }
    else if ((g.kind === "question" || g.kind === "tf" || g.kind === "order") && g.to) { const h = getAt(u, g.to.replace(/\.(questions|tf|order)$/, "")), k = g.to.split(".").pop(); const v = clone(g.new); if (g.kind === "question" && v && typeof v === "object") pend.add(v); h[k] = (h[k] || []).concat([v]); }
    else if (g.kind === "phrase") u.phrases = (u.phrases || []).concat([clone(g.new)]);
    else if (g.kind === "task" && g.to === "tasks") u.tasks = (u.tasks || []).concat([clone(g.new)]);
    else if (g.kind === "vocab" && g.field) { const fi = (u.fields || []).findIndex((f) => f.en === g.field), at = fi >= 0 ? u.fields[fi].to + 1 : u.vocab.length; u.vocab.splice(at, 0, clone(g.new)); if (fi >= 0) u.fields.forEach((f, k) => { if (k === fi) f.to++; else if (f.from >= at) { f.from++; f.to++; } }); }
    else if (g.kind === "useful") u.pratica.phrases = u.pratica.phrases.concat([clone(g.new)]);
    else if (g.kind === "gex") { const gg = getAt(u, g.to.replace(/\.examples$/, "")); gg.examples = (gg.examples || []).concat([clone(g.new)]); }
    else if (g.kind === "table") { const gg = getAt(u, g.to.replace(/\.table$/, "")); if (g.column) { gg.table = gg.table.map((row, j) => row.concat([g.column[j]])); gg.tcols = Array.isArray(gg.tcols) ? gg.tcols.map((t) => t + "i") : gg.tcols + "i"; if (gg.verb) gg.verb = gg.verb.concat([g.verb]); } else { const n = gg.table.length; gg.table = gg.table.concat(clone(g.rows)); if (Array.isArray(gg.tcols)) gg.tcols = gg.tcols.concat(g.rows.map(() => gg.tcols[n - 1])); } }
  });
  changes.filter((g) => g.action === "join").forEach((g) => { const h = holderPath(g.path), j = toks(g.path).pop(); getAt(u, h).lines[j] = clone(g.new); removeLine(u, h, j + 1, j); });
  changes.filter((g) => g.action === "drop").sort((a, b) => b.path.localeCompare(a.path, undefined, { numeric: true })).forEach((g) => { if (g.kind === "line") removeLine(u, holderPath(g.path), toks(g.path).pop()); else delAt(u, g.path); });
  // the questions replaced or added, placed last, each against the questions of its text as they stand (those not changed,
  // and the changed ones placed before it): the right answers of a text spread over the positions
  if (pend.size) ["dialogue", "reading", "pratica"].map((k) => u[k]).concat(u.listen || [], u.realia || []).forEach((h) => { const qs = h && h.questions; if (!Array.isArray(qs)) return;
    qs.forEach((q, j) => { if (!pend.has(q)) return; qs[j] = placed(q, qs.filter((x, i) => i !== j && !pend.has(x)).map((x) => x.a)); pend.delete(q); }); });
  return u;
}

/* ------------------------------------------------------------ read and solve */
function gatedOf(id, r) { return readJ(S.P("fix", id + ".r" + r + ".gated.json"), "the gated changes of round " + r + " (run fix import " + id + " --round " + r + ")"); }
// read keys: one piece each, shown as the core readers see it
function readPieces(u, G) {
  const out = {};
  G.changes.forEach((g) => {
    if (g.action === "resolved") { const n = "c" + pad(g.seq, 3), R0 = Object.assign({}, g.resolve || {});
      // shown as the unit will be after this round's changes that passed the gate (`u`: the item, or another item, may change
      // other pieces in the same round); never the pieces as they were at import (a2-01.w20 r2: the readers were shown a
      // question another item replaced in the same round). A quote no longer anywhere is said so, with the pieces that held it.
      const piece = (pp) => ({ path: pp, value: pieceOf(u, pp), context: kindOf(pp) === "line" && getAt(u, holderPath(pp)) ? (getAt(u, holderPath(pp)).lines || []).map((l, j) => j + ". " + l[0] + ": " + l[1]).join("\n") : null });
      let gone = false;
      if ((R0.quotes || []).length) { const all = allStrings(u), ps = uniq(R0.quotes.flatMap((q) => whereQuoted(u, q, all))); if (ps.length) R0.pieces = ps.map(piece); else { gone = true; R0.pieces = uniq((R0.pieces || []).map((x) => x.path)).filter((pp) => getAt(u, pp) !== undefined).map(piece); } }
      const show = (x) => "- `" + x.path + "`: " + JSON.stringify(x.value) + (x.context ? "\n\n  The whole text, line by line:\n\n" + x.context.split("\n").map((l) => "      " + l).join("\n") : "");
      // a missing-something finding: the pieces where the writer says it is now, as this round's changes leave them
      const foundAt = (R0.found || []).length ? (R0.missing ? "\n\nThis finding says something is missing from the unit; its quoted text shows only where the reader looked. Judge whether what the finding says is missing is in the unit now. The writer says it is here (" : "\n\nThe writer says the fault is removed by another piece (") + uniq(R0.found.flatMap((x) => x.texts)).map((t) => JSON.stringify(t)).join(", ") + "), as the unit will stand after this round's changes:\n\n" + uniq(R0.found.map((x) => x.path)).filter((pp) => getAt(u, pp) !== undefined).map((pp) => show(piece(pp))).join("\n") : "";
      out["fixresolved:" + n] = { context: "a finding about the course (a reader's), which the writer says is resolved: the text it quotes is still in the unit but, the writer says, is no longer the fault", shown: (R0.findings || []).map((f) => "Finding: " + f.problem + "\nQuoted: " + f.quote).join("\n\n") + "\n\n" + (gone ? "After this round's changes the quoted text is no longer in the unit. The pieces that held it now read:" : "Where the quoted text is now, as the unit will stand after this round's changes:") + "\n\n" + (R0.pieces || []).map(show).join("\n") + foundAt + "\n\nThe writer's reason (check it; do not take it on trust): " + g.why };
      return; }
    if (g.action === "drop" || g.action === "keep" || g.action === "sync" || g.action === "restore" || g.kept) return;
    const k = g.kind, n = "c" + pad(g.seq, 3);
    if (k === "vocab") out["vocab:" + n] = g.new;
    else if (k === "phrase" || k === "gex") out[k + ":" + n] = g.new;
    else if (k === "useful") out["phrase:" + n] = [g.new[1], g.new[2]];
    else if (k === "gbody") { const gi = toks(g.path)[1], gg = u.grammar[gi]; out["gbody:" + n] = { h: gg.h, body: g.new, table: gg.table, examples: gg.examples }; }
    else if (k === "line") { const h = holderPath(g.path), v = getAt(u, h), j = toks(g.path).pop(); out["fixline:" + n] = { context: "a line of a " + (h === "pratica" ? "transaction" : "dialogue") + ", replaced (setting: " + v.setting + "). The text around it, as it now stands:\n\n" + v.lines.map((l, i) => (i === j ? "  >> " : "     ") + l[0] + ": " + l[1]).join("\n") + "\n\nJudge the marked line in its place", who: g.new[0], it: g.new[1], en: g.new[2] }; }
    else if (k === "text") { const tk = holderPath(g.path).replace(/\[\d+\]$/, ""); out[tk + ":" + n] = tk === "listen" ? Object.assign({ kind: (getAt(u, g.path) || {}).kind }, g.new) : g.new; }
    else if (k === "model") out[(g.path.split(".")[0]) + ":" + n] = { prompt: (getAt(u, g.path.split(".")[0]) || {}).prompt, model: g.new };
    else if (k === "starter") out["roleplay:" + n] = { role: u.roleplay.role, starter: g.new };
    else if (k === "scenario" || k === "prompt" || k === "points") { const t = getAt(u, g.path.split(".")[0]) || {}; out["fixtask:" + n] = { context: "the English instructions of a task for learners of Italian at this level (" + S.Lv + "): " + g.path, body: Array.isArray(g.new) ? g.new.map((x) => "- " + x).join("\n") : g.new, shown: "The whole task as it now stands:\n\n" + JSON.stringify(t, null, 1) + "\n" }; }
    else if (k === "table" && g.action === "replace") { const gi = toks(g.path)[1], v = Array.isArray(g.new) ? { table: g.new } : g.new; out["fixtable:" + n] = { context: "a grammar table replaced (section: " + u.grammar[gi].h + "). Judge every Italian cell (a form must be right for its row and column)", rows: v.table.map((row) => ({ it: row.join(" | ") })) }; }
    else if (k === "table") out["fixtable:" + n] = { context: "rows added to a grammar table (section: " + u.grammar[toks(g.to)[1]].h + "); the table as it now stands is " + JSON.stringify(u.grammar[toks(g.to)[1]].table) + ". Judge every Italian cell (a form must be right for its row)", rows: (g.rows || g.column.map((x) => [x])).map((row) => ({ it: row.join(" | ") })) };
  });
  return out;
}
const depId = (d) => "dep-" + d.path;
// solve items: the changed exercises, and every exercise on a changed text
function solveItems(G) {
  const out = [];
  G.changes.forEach((g) => {
    if (g.action === "keep" || g.action === "sync" || g.action === "resolved") return;
    if (g.action === "drop") { (g.deps || []).forEach((d) => out.push({ id: depId(d), kind: d.kind, text: d.text, item: d.item })); return; }
    // an exercise added to a text has no path, only `to` ("dialogue.order"): its text is the holder of either
    const at = g.path || g.to, key = at && holderPath(at) ? keyOfHolder(holderPath(at)) : null;
    const n = "c" + pad(g.seq, 3), k = g.kind;
    if (k === "drill") out.push(Object.assign({ id: n, kind: "drill", item: g.new }, g.point ? { point: { id: g.point.id, label: g.point.label } } : {}));
    else if (k === "tf" || k === "question" || k === "order") out.push({ id: n, kind: k, text: key, item: g.new });
    else if (k === "task") out.push({ id: n, kind: "task", item: g.new });
    else if (k === "form") out.push({ id: n, kind: "form", text: key, item: g.new });
    (g.deps || []).forEach((d) => out.push({ id: depId(d), kind: d.kind, text: d.text, item: d.item }));
  });
  // an exercise on a text two changes touch is solved once; a changed exercise is never also solved as a dependent
  const seen = new Set(); return out.filter((x) => (seen.has(x.id) ? false : seen.add(x.id)));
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
  if (RD.solve.length) { const was = S.staged; S.staged = withUnit(S.staged, u); let res; try { res = I.solveJudge(S, u, solveItems(G), name); } finally { S.staged = was; } if (!res) return; solved = res; I.recordPoints(S, res.acc.concat(res.dropped)); }
  const accS = new Map(solved.acc.map((y) => [y.id, y])), dropS = new Map(solved.dropped.map((y) => [y.id, y]));
  const result = { unit: id, round: r, accepted: [], refused: [] }, itemOf = new Map(W.items.map((y) => [y.id, y]));
  G.changes.forEach((g) => {
    const n = "c" + pad(g.seq, 3), why = [];
    const rk = Object.keys(readPieces(u, { changes: [g] })).map((k) => k.replace(/c\d{3}$/, n))[0];
    if (rk && (faults.get(rk) || []).length) why.push("readers: " + faults.get(rk).map((x) => x.rd + " " + x.why + (x.note ? " (" + x.note + ")" : "")).join("; "));
    if (dropS.has(n)) why.push("solvers: " + [].concat(dropS.get(n).why).join("; "));
    const deps = (g.deps || []).map((d) => ({ d, id: depId(d) }));
    const depBad = deps.filter((x) => dropS.has(x.id)).map((x) => ({ path: x.d.path, kind: x.d.kind, item: x.d.item, why: [].concat(dropS.get(x.id).why).join("; "), restored: x.d.restored }));
    const y = Object.assign({}, g); if (accS.has(n)) y.new = accS.get(n).item;
    if (g.action === "restore") { y.deps = deps.filter((x) => accS.has(x.id)).map((x) => x.d); if (depBad.length) y.depsDropped = depBad; }
    else if (depBad.length) {
      why.push("exercises on the text no longer hold against it: " + depBad.map((x) => x.path + " (" + x.why + ")").join("; ") + "; send a replacement or a drop for each with this item, or write the text so that they hold");
      // an exercise the solvers cannot settle against the new text in two rounds becomes an item of its own
      const it = itemOf.get(g.id);
      if (it) { it.depFails = it.depFails || {}; depBad.forEach((x) => { const k = x.path + "|" + L.hash(JSON.stringify(x.item)); it.depFails[k] = (it.depFails[k] || 0) + 1;
        if (it.depFails[k] >= 2 && !W.items.some((y) => y.key === "dep:" + x.path && y.status === "open")) { const ni = { id: nextId(W), key: "dep:" + x.path, from: "fix read-import round " + r + " (" + it.id + ")", kind: "replace", severity: "must", cheap: true, status: "open",
          finding: [{ kind: "exercise", problem: "this exercise no longer holds against the change " + it.id + " makes to its text (solvers, two rounds: " + x.why + "): replace it so that it fits the new wording, or drop it; " + it.id + " waits for it (send both in one round)" }], targets: [{ path: x.path, kind: kindOf(x.path), old: x.item }], history: [] };
          W.items.push(ni); itemOf.set(ni.id, ni); } }); }
    }
    if (why.length) result.refused.push({ change: g, why }); else result.accepted.push(y);
  });
  // a group (a text with its exercises, a task's parts, a change alone: groupsOf) goes in whole: a change accepted in a group
  // where another was refused is not
  regroup(G.changes, result);
  { const lf = S.P("log", "fix-" + id + ".r" + r + ".json"); settleItems(W, result, u, r, id, itemOf, { gate: exists(lf) ? readJ(lf) : [] }); }
  E.write(S.P("fix", id + ".r" + r + ".result.json"), result); saveWork(W);
  NOTE(id + " fix round " + r + ": " + result.accepted.length + " changes accepted, " + result.refused.length + " refused; items accepted " + W.items.filter((y) => y.status === "accepted").length + ", still open " + W.items.filter((y) => y.status === "open").length + " (" + E.rel(S.P("fix", id + ".r" + r + ".result.json")) + "); next: fix merge " + id);
}

const GOES_WITH = /goes with a refused change/;
// the changes of a round's result that are accepted in a group where another is refused move to `refused` (groupsOf)
function regroup(changes, result) {
  const bad = new Set(result.refused.map((x) => x.change.seq));
  goesWith(changes.filter((g) => g.action !== "keep"), (g) => bad.has(g.seq)).forEach(([g, b]) => { const at = result.accepted.findIndex((y) => y.seq === g.seq); if (at >= 0) { result.accepted.splice(at, 1); result.refused.push({ change: g, why: ["goes with a refused change on the same text or piece (" + b.map((y) => y.id + " " + (y.path || y.to || "")).join(", ") + ")"] }); } });
}
// a sort's "unsure of 4" (recorded before the solvers' reason named the entry: a2-01 r2) said with the entry's text, from the
// task as the writer sent it (`g`: the refused change)
function unsureNamed(g, w) {
  if (!g || g.kind !== "task" || !g.new || !Array.isArray(g.new.items)) return w;
  return String(w).replace(/\b(s\d): unsure of ((?:\d+)(?:, \d+)*)(?=;|$)/g, (m, sv, ns) => ns.split(", ").map((n) => { const y = g.new.items[Number(n) - 1]; return sv + ": unsure of entry " + n + (y ? " \"" + y[0] + "\" (the key puts it in \"" + ((g.new.bins || [])[y[1]] || "bin " + (y[1] + 1)) + "\"): it could go in another bin; replace that entry with one that belongs to one bin only" : ""); }).join("; "));
}
// The items of a round, from its result: an item all of whose changes are accepted is accepted; one with some groups accepted
// and others refused is accepted IN PART (`accepted.part`): what was accepted is merged, and the item stays open with what is
// still to do and why (merge records what went in as `inParts`, which the next packet shows); a refused item goes back to
// the list with the reasons. Only items still open are settled (a rejudge leaves accepted and done ones alone).
function settleItems(W, result, u, r, id, itemOf, opts) {
  const only = opts && opts.only, note = (opts && opts.note) || "";
  // the changes the gate refused in this round count as refused too (`opts.gate`: the import's log): an item is accepted
  // whole only when nothing of its answer was refused anywhere
  const prim = (iid) => { let y = itemOf.get(iid); for (let n = 0; y && y.status === "grouped" && y.groupedInto && n < 5; n++) y = itemOf.get(y.groupedInto); return y ? y.id : iid; };
  const gate = ((opts && opts.gate) || []).filter((d) => d && d.change && d.change.id).map((d) => Object.assign({}, d.change, { id: prim(d.change.id), path: d.change.path ? piecePath(d.change.path) || d.change.path : d.change.path, refusedWhy: ["at the gate: " + [].concat(d.why).join("; ")], atGate: true }));
  const byItem = new Map(); result.accepted.concat(result.refused.map((x) => Object.assign({}, x.change, { refusedWhy: x.why })), gate).forEach((g) => byItem.set(g.id, (byItem.get(g.id) || []).concat([g])));
  for (const l of byItem.values()) l.forEach((g) => { if (g.refusedWhy) g.refusedWhy = g.refusedWhy.map((w) => unsureNamed(g, w)); });
  const line = (g) => (g.path || g.to || "") + ": " + g.refusedWhy.join("; ");
  for (const [iid, list] of byItem) {
    const it = itemOf.get(iid); if (!it || (only && !only.has(iid)) || ["done", "closed", "decide"].includes(it.status) || (it.status === "accepted" && (it.accepted || {}).round !== r)) continue;
    if (list.every((g) => g.atGate)) continue; // refused at the gate only: the import said so
    const bad = list.filter((g) => g.refusedWhy), good = list.filter((g) => !g.refusedWhy);
    const content = good.filter((g) => g.action !== "keep" && g.action !== "resolved" && !g.ack), rv = good.filter((g) => g.action === "resolved");
    // quotes resolved beside the item's other changes (per quote): recorded now, on the unit as the round leaves it
    if (rv.length) it.resolved = Object.assign(resolvedRecord(u, uniq(rv.flatMap((g) => (g.resolve || {}).quotes || [])), it.resolved), { round: r, why: rv[0].why });
    if (bad.length && content.length) {
      it.status = "accepted"; it.accepted = { round: r, part: true }; it.partial = { round: r, todo: bad.map((g) => ({ path: g.path || g.to || null, action: g.action, why: g.refusedWhy })) };
      it.history = (it.history || []).concat([{ round: r, result: "accepted in part" + note + " (" + content.length + " of " + list.length + " changes, by text): " + uniq(content.map((g) => g.path || g.to)).join(", ") + " go in at the merge; still to do", why: bad.map(line) }]);
      continue;
    }
    if (bad.length) { it.history = (it.history || []).concat([{ round: r, result: "refused by the readers or solvers", why: bad.map(line) }]); continue; }
    if (list.every((g) => g.ack)) { it.history = (it.history || []).concat([{ round: r, result: "only pieces that quote a fact were kept; the item's own change is still to come" }]); continue; }
    if (list.every((g) => g.action === "resolved")) { it.history = (it.history || []).concat([{ round: r, result: "resolved: both readers say the quoted text, given the unit as it stands, is no longer the fault (" + list[0].why + ")" }]);
      // done when nothing else of its findings is left
      const rem = remainsOf(u, Object.assign({}, it, { status: "done" }), mergedCtx(id)); if (rem.length) it.history.push({ round: r, result: "resolved in part: what remains goes to the next round", why: rem }); else it.status = "done"; continue; }
    const keptOnly = list.every((g) => g.action === "keep" && !g.ack);
    it.status = keptOnly ? "done" : "accepted"; it.accepted = { round: r }; delete it.partial;
    it.history = (it.history || []).concat([{ round: r, result: keptOnly ? "kept by the writer: " + (list[0].why || "") : "accepted" + note }]);
  }
}
const anchorOf = (it, p) => { const t = it.targets.find((y) => y.path === p); return t && isS(t.anchor) ? { anchor: t.anchor } : {}; };
/* ------------------------------------------------------------ merge */
// a piece must still be what the change was made against: by its path, or found once elsewhere in its list
function locateIn(u, g) {
  const r = locate0(u, g);
  // a change on a piece the finding quoted lands only on a piece that still holds that text
  if (r && r.path && isS(g.anchor) && g.action !== "add" && !whereQuoted(u, g.anchor).includes(r.path)) return null;
  return r;
}
function locate0(u, g) {
  if (!g.path || g.action === "add") return g;
  if (g.action === "join") { const h = holderPath(g.path), j = toks(g.path).pop(), Ls = (getAt(u, h) || {}).lines || []; if (same([Ls[j], Ls[j + 1]], g.old)) return g; const hits = Ls.map((x, i) => (same([x, Ls[i + 1]], g.old) ? i : -1)).filter((i) => i >= 0); return hits.length === 1 ? Object.assign({}, g, { path: h + ".lines[" + hits[0] + "]" }) : null; }
  const kind = kindOf(g.path), now = pieceOf(u, g.path);
  if (same(now, g.old)) return g;
  const m = /^(.*)\[(\d+)\]$/.exec(g.path); if (!m) return null;
  const list = getAt(u, m[1]); if (!Array.isArray(list)) return null;
  const hits = list.map((y, j) => (same(kind === "text" ? pieceOf(u, m[1] + "[" + j + "]") : y, g.old) ? j : -1)).filter((j) => j >= 0);
  return hits.length === 1 ? Object.assign({}, g, { path: m[1] + "[" + hits[0] + "]" }) : null;
}
// what a unit would add in problems: the staged file's check, validate.js --full, and the quotes of the exercises
function addedProblems(mod, id, u, trial) {
  const sp = (x) => I.stageProblems(withUnit(mod, x), I.stageBounds(S)).filter((m) => m.startsWith(id + ": "));
  const was = sp(u), now = sp(trial).filter((m) => was.indexOf(m) < 0);
  if (now.length) return now;
  const ev = evidenceOf(trial).filter((m) => evidenceOf(u).indexOf(m) < 0);
  return I.newProblems(S, withUnit(mod, u), withUnit(mod, trial)).concat(ev);
}
function mergeStep(id) {
  return I.withMergeLock(S, () => {
    const W = work(id), recF = S.P("fix", "merged.json"), rec = exists(recF) ? readJ(recF) : {};
    const results = E.listFiles(S.P("fix"), new RegExp("^" + id + "\\.r\\d+\\.result\\.json$")).map((f) => readJ(S.P("fix", f)));
    const itemOf = new Map(W.items.map((y) => [y.id, y]));
    // --retry: the items a merge refused, back to accepted with their round's changes (after a change of the merge rules)
    if (E.argv.includes("--retry")) W.items.forEach((it) => { const h = (it.history || [])[it.history ? it.history.length - 1 : 0]; if (it.status === "open" && it.accepted && h && h.round === "merge" && h.result === "not merged") { it.status = "accepted"; it.history.push({ round: "merge", result: "retried under the group rule" }); results.filter((res) => res.round === it.accepted.round).forEach((res) => res.accepted.filter((g) => g.id === it.id).forEach((g) => { const k = id + ".r" + res.round + ".c" + pad(g.seq, 3); if (rec[k] === "not merged") delete rec[k]; })); } });
    // only the round that accepted the item counts: a change of an earlier round of the same item is superseded
    const todo = results.flatMap((res) => res.accepted.map((g) => Object.assign({ uid: id + ".r" + res.round + ".c" + pad(g.seq, 3), round: res.round }, g))).filter((g) => !rec[g.uid] && itemOf.has(g.id) && itemOf.get(g.id).status === "accepted" && (itemOf.get(g.id).accepted || {}).round === g.round);
    if (!todo.length) { NOTE(id + ": nothing accepted and not merged yet"); return; }
    const mod = I.stagedModule(S), u0 = mod.units.find((y) => y.id === id), log = [], took = [];
    let u = clone(u0);
    // a group (an item, or a text with the exercises on it, whichever items they come from) goes in whole, checked with
    // all of it applied, or not at all; groups with drops last
    const groups = groupsOf(todo.filter((g) => g.action !== "keep" && g.action !== "resolved"));
    groups.sort((x, y) => Number(x.some((g) => g.action === "drop")) - Number(y.some((g) => g.action === "drop")));
    for (const gr of groups) {
      const loc = gr.map((g) => locateIn(u, g)), lost = gr.filter((g, i) => !loc[i]);
      if (lost.length) { gr.forEach((g) => log.push({ uid: g.uid, item: g.id, why: lost.length && lost.indexOf(g) >= 0 ? "the piece at " + g.path + " is no longer what the change was made against (and is not found once elsewhere): asked again" : "goes with a change that could not be placed (" + lost.map((x) => x.id + " " + x.path).join(", ") + ")" })); continue; }
      const trial = applyAll(u, loc), added = addedProblems(mod, id, u, trial);
      if (added.length) { gr.forEach((g) => log.push({ uid: g.uid, item: g.id, why: "the group (" + uniq(gr.map((x) => x.id)).join(", ") + ") would add problems, checked with all of it applied: " + added.join("; ") })); continue; }
      u = trial; took.push(...loc);
    }
    todo.filter((g) => g.action === "keep" || g.action === "resolved").forEach((g) => took.push(g));
    const failed = new Set(log.map((l) => l.item));
    if (took.some((g) => g.action !== "keep" && g.action !== "resolved")) {
      mod.units = mod.units.map((y) => (y.id === id ? u : y));
      I.writeStaged(S, mod, id + ": fix merged (" + took.length + " changes)");
      // tables changed in place: targets.json takes the same table, so specification and staged file agree
      const tchg = took.filter((g) => g.kind === "table" && g.action !== "sync");
      if (tchg.length) { const tf = path.join(S.specs, "targets.json"), T = JSON.parse(fs.readFileSync(tf, "utf8")), su = T.unitList.find((y) => y.id === id);
        tchg.forEach((g) => { const gi = toks(g.to || g.path)[1], gg = u.grammar[gi], sec = su.sections[gi]; sec.table = gg.table; sec.tcols = gg.tcols; if (g.action === "replace") { sec.verb = gg.verb === undefined ? null : gg.verb; sec.pairs = gg.pairs === undefined ? null : gg.pairs; } else if (gg.verb) sec.verb = gg.verb; });
        const tmp = tf + ".tmp-" + process.pid; fs.writeFileSync(tmp, JSON.stringify(T, null, 1) + "\n"); fs.renameSync(tmp, tf); NOTE("targets.json: the table of " + tchg.map((g) => id + " s" + (toks(g.to || g.path)[1] + 1)).join(", ") + " updated with the staged one"); }
    }
    took.forEach((g) => { rec[g.uid] = id; }); log.forEach((l) => { rec[l.uid] = "not merged"; }); E.write(recF, rec);
    const done = new Set(took.map((g) => g.id));
    // done only when nothing of the finding remains: its quoted faulty texts gone, its pieces changed, its accepted changes
    // in the file; else it stays open and says what remains
    const ctx = mergedCtx(id); took.forEach((g) => { const x = ctx.list.find((y) => y.uid === g.uid); if (x) x.merged = true; });
    // groups are by text, so one item may have groups merged and others not merged: what went in is recorded (`inParts`)
    // and leaves its targets; the item is reopened below with what was not merged
    W.items.forEach((it) => { if (!done.has(it.id) || !failed.has(it.id) || it.status !== "accepted") return; const mine = took.filter((g) => g.id === it.id && g.action !== "keep" && g.action !== "resolved"), paths = new Set(mine.map((g) => g.path).filter(Boolean));
      it.inParts = (it.inParts || []).concat(mine.map((g) => ({ round: g.round, action: g.action, path: g.path || null, to: g.to || null, kind: g.kind, new: g.new }))); it.targets = (it.targets || []).filter((t) => !paths.has(t.path)); });
    // the items grouped into an item whose change went in whole are done with it (`doneWith`): its change was written
    // against their findings too (the packet showed them under it), judged by the readers and merged; they stay done at
    // every build. A lead merged in part, refused or not merged keeps its group (the build regroups it while it is open)
    const lead = (y) => { for (let n = 0; y && y.status === "grouped" && y.groupedInto && n < 5; n++) y = itemOf.get(y.groupedInto); return y; };
    const withLead = new Map();
    W.items.forEach((it) => { if (!done.has(it.id) || failed.has(it.id) || it.status !== "accepted" || (it.accepted && it.accepted.part && it.kind !== "add")) return;
      const al = W.items.filter((y) => y !== it && y.status === "grouped" && lead(y) === it); if (al.length) withLead.set(it.id, al); });
    withLead.forEach((al, lid) => { const r0 = (itemOf.get(lid).accepted || {}).round; al.forEach((y) => { y.status = "done"; y.groupedInto = lid; y.doneWith = { item: lid, round: r0 };
      y.history = (y.history || []).concat([{ round: "merge", group: lid, result: "done with its group (" + lid + "): the change of round " + r0 + ", written against its finding too, was judged and merged" }]); });
      // what remains of the lead is its own findings' (the ones of the items done with it went with them)
      const L = itemOf.get(lid), gone = new Set(al.map((y) => y.id)); L.finding = (L.finding || []).filter((f) => !gone.has(f.item)); if (L.aliases) { L.aliases = L.aliases.filter((a) => !gone.has(a)); if (!L.aliases.length) delete L.aliases; } });
    W.items.forEach((it) => { if (done.has(it.id) && !failed.has(it.id) && it.status === "accepted") { it.merged = new Date().toISOString().slice(0, 10);
      // an item accepted in part: what went in is recorded (`inParts`, shown in the next packet as merged, not to be redone)
      // and its pieces leave the item's targets; the item stays open with what is still to do
      if (it.accepted && it.accepted.part && it.kind !== "add") {
        const mine = took.filter((g) => g.id === it.id && g.action !== "keep" && g.action !== "resolved"), paths = new Set(mine.map((g) => g.path).filter(Boolean));
        it.inParts = (it.inParts || []).concat(mine.map((g) => ({ round: g.round, action: g.action, path: g.path || null, to: g.to || null, kind: g.kind, new: g.new })));
        it.targets = (it.targets || []).filter((t) => !paths.has(t.path));
        it.status = "open"; it.history = (it.history || []).concat([{ round: "merge", result: "merged in part (round " + it.accepted.round + "): " + uniq(mine.map((g) => g.path || g.to)).join(", ") + "; still to do", why: ((it.partial || {}).todo || []).map((x) => (x.path || x.action) + ": " + [].concat(x.why).join("; ")).concat(remainsOf(u, Object.assign({}, it, { status: "done" }), ctx)) }]);
        return; }
      const rem = remainsOf(u, Object.assign({}, it, { status: "done" }), ctx); if (rem.length) { it.status = "open"; it.history = (it.history || []).concat([{ round: "merge", result: "merged, but not done: what the finding names is still there", why: rem }]); } else it.status = "done"; } });
    // an item whose `resolved` waited for another change of its round (import: its quoted text went with it) is done once
    // that change is in and nothing of its finding remains
    W.items.forEach((it) => { if (it.status !== "open" || !it.waitsFor || !it.waitsFor.changes.some((c) => done.has(c.item))) return; if (remainsOf(u, Object.assign({}, it, { status: "done" }), ctx).length) return;
      it.status = "done"; it.history = (it.history || []).concat([{ round: "merge", result: "done: its quoted text went with the merged change" + (it.waitsFor.changes.length > 1 ? "s" : "") + " of round " + it.waitsFor.round + " (" + it.waitsFor.changes.map((c) => c.path + ", " + c.item).join("; ") + ")" }]); });
    reopen(W, log);
    // the worklist follows coverage: a gap still listed is open (with what it still lacks), a gap gone is done
    syncCoverage(W, u);
    // the paths of the items still open: where their pieces are now
    W.items.filter((it) => it.status === "open").forEach((it) => it.targets.forEach((t) => { if (same(pieceOf(u, t.path), t.old)) return; const m = /^(.*)\[(\d+)\]$/.exec(t.path); const list = m && getAt(u, m[1]); if (!Array.isArray(list)) return; const hits = list.map((y, j) => (same(pieceOf(u, m[1] + "[" + j + "]"), t.old) ? j : -1)).filter((j) => j >= 0); if (hits.length === 1) t.path = m[1] + "[" + hits[0] + "]"; }));
    saveWork(W); E.write(S.P("log", "fix-merge-" + id + ".json"), log);
    log.forEach((l) => NOTE("  not merged " + l.item + ": " + l.why.slice(0, 300)));
    NOTE(id + ": merged " + took.length + " changes; " + log.length + " not merged (" + E.rel(S.P("log", "fix-merge-" + id + ".json")) + "); items open " + W.items.filter((y) => y.status === "open").length + ", done " + W.items.filter((y) => y.status === "done").length);
  });
}
function reopen(W, log) { const it = new Map(W.items.map((y) => [y.id, y])), seen = new Set(); log.forEach((l) => { const y = it.get(l.item); if (y && !seen.has(y.id + l.why)) { seen.add(y.id + l.why); y.status = "open"; y.history = (y.history || []).concat([{ round: "merge", result: "not merged", why: l.why }]); } }); }
// fix revert <unit> <item>: the merged changes of an item go back to their old values (each only where the piece is still
// what was merged), and the item is open again. For an item merged in part before groups went in whole.
function revertStep(id, iid) {
  return I.withMergeLock(S, () => {
    const W = work(id), it = W.items.find((y) => y.id === iid); if (!it) stop("no item " + iid);
    const recF = S.P("fix", "merged.json"), rec = exists(recF) ? readJ(recF) : {};
    const merged = E.listFiles(S.P("fix"), new RegExp("^" + id + "\\.r\\d+\\.result\\.json$")).map((f) => readJ(S.P("fix", f))).flatMap((res) => res.accepted.map((g) => Object.assign({ uid: id + ".r" + res.round + ".c" + pad(g.seq, 3) }, g))).filter((g) => g.id === iid && rec[g.uid] === id);
    if (!merged.length) stop(iid + ": nothing of it is merged");
    const mod = I.stagedModule(S), u0 = mod.units.find((y) => y.id === id); let u = clone(u0); const back = [], left = [];
    // a column added to a table comes out again (and targets.json follows)
    const tcols = [];
    merged.filter((g) => g.action === "add" && g.kind === "table" && g.column).forEach((g) => { const gi = toks(g.to)[1], gg = u.grammar[gi], last = gg.table.map((r) => r[r.length - 1]); if (!same(last, g.column)) return; gg.table = gg.table.map((r) => r.slice(0, -1)); gg.tcols = Array.isArray(gg.tcols) ? gg.tcols.map((t) => t.slice(0, -1)) : gg.tcols.slice(0, -1); if (Array.isArray(gg.verb) && gg.verb[gg.verb.length - 1] === g.verb) gg.verb = gg.verb.slice(0, -1); tcols.push(gi); back.push(g); });
    const asStored = (g) => { const v = g.kind === "drill" ? placed(clone(g.new)) : clone(g.new); if (g.kind === "drill") delete v.why; return v; };
    // a question was placed against its text's other questions: as merged, its options in any order with the same right one
    const asPlaced = (g, now) => g.kind === "question" && now && g.new && now.q === g.new.q && Array.isArray(now.options) && same(now.options.slice().sort(), (g.new.options || []).slice().sort()) && now.options[now.a] === g.new.options[g.new.a];
    merged.filter((g) => back.indexOf(g) < 0).forEach((g) => { if (g.action === "replace" && g.path && (same(pieceOf(u, g.path), asStored(g)) || asPlaced(g, pieceOf(u, g.path)) || same(pieceOf(u, g.path), g.new) || same(pieceOf(u, g.path), (() => { const v = clone(g.new); delete v.why; return v; })()))) { setAt(u, g.path, kindOf(g.path) === "text" ? Object.assign({}, g.old, (() => { const k = {}; DEPKEYS.forEach((d) => { const c = getAt(u, g.path)[d]; if (c !== undefined) k[d] = c; }); return k; })()) : clone(g.old)); back.push(g); } else left.push(g); });
    if (left.length) stop(iid + ": " + left.map((g) => g.uid + " (" + g.action + " " + (g.path || g.to) + ")").join(", ") + " cannot be reverted (not a replacement, or changed since): nothing done");
    const added = addedProblems(mod, id, u0, u); if (added.length) stop("the revert would add problems: " + added.join("; "));
    mod.units = mod.units.map((y) => (y.id === id ? u : y));
    I.writeStaged(S, mod, id + ": fix revert of " + iid + " (" + back.length + " changes)");
    if (tcols.length) { const tf = path.join(S.specs, "targets.json"), T = JSON.parse(fs.readFileSync(tf, "utf8")), su = T.unitList.find((y) => y.id === id); tcols.forEach((gi) => { const gg = u.grammar[gi], sec = su.sections[gi]; sec.table = gg.table; sec.tcols = gg.tcols; if (gg.verb) sec.verb = gg.verb; }); const tmp = tf + ".tmp-" + process.pid; fs.writeFileSync(tmp, JSON.stringify(T, null, 1) + "\n"); fs.renameSync(tmp, tf); }
    back.forEach((g) => { rec[g.uid] = "reverted"; }); E.write(recF, rec);
    it.status = "open"; delete it.accepted; delete it.merged; it.history = (it.history || []).concat([{ round: "revert", result: "reverted: " + back.map((g) => g.path || g.to).join(", ") + " back to their old values; the item goes in whole or not at all" }]);
    W.items.filter((y) => y.status === "open").forEach((y) => y.targets.forEach((t) => { const now = pieceOf(u, t.path); if (!same(now, t.old)) { const g = back.find((x) => x.path === t.path); if (g) t.old = g.old; } }));
    saveWork(W);
    NOTE(id + ": " + iid + " reverted (" + back.map((g) => g.path || g.to).join(", ") + ") and open again");
  });
}
// fix rejudge <unit> --round N: the recorded readers' and solvers' answers of a round under today's acceptance rules,
// without asking anyone again. Today's rule it applies: a restored kept text is not judged by the readers for style
// (owner, 2026-12-10); a restore refused only by a reader is accepted.
function rejudgeStep(id) {
  const r = R(), W = work(id), rf = S.P("fix", id + ".r" + r + ".result.json"), res = readJ(rf, "the result of round " + r);
  const itemOf = new Map(W.items.map((y) => [y.id, y])), moved = [];
  // a statement both solvers answered right, refused only because they quoted another line than the key's (today: noted)
  const proofOnly = (w) => /^(?:[^:]+: )?solvers: /.test(w) && w.replace(/^(?:[^:]+: )?solvers: /, "").split("; ").every((y) => /^s\d (cited line \S+, the key line is \S+|cited other words than the key's line)$/.test(y));
  res.refused = res.refused.filter((x) => { const g = x.change; if (x.why.length && x.why.every(proofOnly)) { res.accepted.push(Object.assign({}, g, { rejudged: "the solvers answered right and quoted another line; the key's proof kept" })); moved.push(g); return false; }
    if (g.action === "restore" && x.why.every((w) => /^readers: /.test(w))) { res.accepted.push(Object.assign({}, g, { rejudged: "a restored kept text is not read for style (its words and cast facts were checked at the gate)" })); moved.push(g); return false; } return true; });
  // today's groups (groupsOf: by text, not by item; a2-01 r2): a change refused only because it went with a refused change,
  // whose group under today's rule holds no change refused for a reason of its own, is accepted. Accepted changes stay as
  // they are (some may be merged). The ties are found on the unit as it stands now and on the round's own new texts.
  { const u = stagedU(id), all = res.accepted.concat(res.refused.map((x) => x.change)), paths = new Set(all.map((g) => g.path).filter(Boolean)), fake = { realia: [], listen: [] };
    all.forEach((g) => { if (!g.path || !g.new) return; const h = holderPath(g.path); if (!h) return; if (g.kind === "line") { const k = h.replace(/\[\d+\]$/, ""); fake[k] = fake[k] || { lines: [] }; fake[k].lines.push(g.new); } else if (g.kind === "text") setAt(fake, h, clone(g.new)); });
    all.forEach((g) => {
      if (g.whole === undefined && wholeItem(itemOf.get(g.id))) g.whole = true;
      if (g.kind === "task" && !g.tiedTo) { const t = textsQuotedBy([u, fake], g.new).concat(g.old ? textsQuotedBy([u], g.old) : []); if (t.length) g.tiedTo = uniq(t); }
      if (!g.ties && g.path && g.old !== undefined && ["replace", "drop", "join"].includes(g.action) && ["line", "text", "useful", "setting", "model"].includes(g.kind)) {
        const was = factsOf(g.action === "join" ? JSON.stringify(g.old) : textOfPiece(g.kind, g.old)), now = g.action === "drop" ? [] : factsOf(g.action === "join" ? JSON.stringify(g.new) : textOfPiece(g.kind, g.new));
        const gone = was.filter((f) => !now.some((n) => sameFact(n, f))), tie = gone.length ? dependentsOf(u, g.path, gone).map((d) => d.path).filter((p) => paths.has(p) && p !== g.path) : [];
        if (tie.length) g.ties = uniq(tie); } });
    const own = new Set(res.refused.filter((x) => x.why.some((w) => !GOES_WITH.test(w))).map((x) => x.change.seq));
    const held = new Set(goesWith(all.filter((g) => g.action !== "keep"), (g) => own.has(g.seq)).map(([g]) => g.seq));
    all.filter((g) => g.action !== "keep" && !own.has(g.seq) && !held.has(g.seq)).forEach((g) => { const i = res.refused.findIndex((x) => x.change.seq === g.seq); if (i < 0) return; res.refused.splice(i, 1); res.accepted.push(Object.assign({}, g, { rejudged: "today's groups (by text): it went with a refused change of its item, on another text, or with a refused `resolved`" })); moved.push(g); }); }
  const lf = S.P("log", "fix-" + id + ".r" + r + ".json");
  settleItems(W, res, stagedU(id), r, id, itemOf, { gate: exists(lf) ? readJ(lf) : [], only: new Set(moved.map((g) => g.id)), note: " on rejudge (today's groups, by text)" });
  E.write(rf, res); saveWork(W);
  NOTE(id + " round " + r + ": " + moved.length + " change(s) accepted on rejudge" + (moved.length ? " (" + moved.map((g) => g.id).join(", ") + "); next: fix merge " + id : ""));
}

/* ------------------------------------------------------------ the sweep: is every finding's quoted text gone? */
// For every finding of every level-read file (part*, fixcheck*, unit-*, check-*), whether its quoted text is still in the staged unit it
// concerns, and the item that answers for it. Pure: the staged module, the level-read folder and the worklists' folder.
function sweepOf(mod, readDir, workDir, items) {
  const lv = mod.level ? String(mod.level).toLowerCase() : null;
  const terms = S ? origTerms() : [], held = {};
  const files = readFileNames(readDir).map((f) => [path.basename(f, ".json"), holdOrig(path.basename(f, ".json"), JSON.parse(fs.readFileSync(path.join(readDir, f), "utf8")), terms, held, mod)]);
  const out = [];
  for (const u of mod.units || []) {
    const all = allStrings(u), wf = workDir && path.join(workDir, u.id + ".work.json"), W = items ? { items } : wf && fs.existsSync(wf) ? JSON.parse(fs.readFileSync(wf, "utf8")) : { items: [] };
    for (const [pn, j] of files) for (const [key, f, level] of findingsFor(pn, j, u.id)) {
      const frags = quoteFrags(f), here = frags.map((q) => [q, whereQuoted(u, q, all)]).filter(([, ps]) => ps.length);
      const present = !!here.length && !ADDING(f) && !(EITHER(f) && here.length < frags.length) && !(S && settledMissing(u, f));
      // the item that answers for it: an alias answers through the item it is grouped into
      const prim = (y) => (y && y.status === "grouped" && y.groupedInto && W.items.find((z) => z.id === y.groupedInto)) || y;
      const cands = W.items.filter((y) => y.key === "read:" + key || (y.checked || []).includes(key) || (y.finding || []).some((x) => x.from === key));
      const item = cands.find((y) => ["open", "accepted", "decide", "grouped"].includes(y.status)) || cands.find((y) => y.resolved) || cands[0] || null;
      // a finding whose quoted texts two readers found no longer a fault (the writer's `resolved`) is closed by that
      const rv = cands.map(prim).find((y) => y && y.resolved && here.length && here.every(([q]) => resolvedHolds(u, y, q, all)));
      const res = rv ? "resolved (" + rv.id + ", round " + rv.resolved.round + "): " + rv.resolved.why : null;
      // a finding whose remaining quoted piece the writer kept (a keep-only round after the merge that found it still there)
      const kp = cands.map(prim).find((y) => y && y.status === "done" && keptAfterMerge(y)), kept = kp ? "kept by the writer (" + kp.id + ")" : null;
      // a finding whose item was done with its group at a merge (the lead's change was written against it, judged and merged)
      const gw = cands.find((y) => y.status === "done" && y.doneWith && y.key === "read:" + key), grp = gw ? "done with its group (" + gw.id + " with " + gw.doneWith.item + ", round " + gw.doneWith.round + ")" : null;
      // the orchestrator's decision on a finding that has no item (one held back before the worklist, a duplicate entry):
      // accepted-<unit>.json names it by file and index
      const dec = closedBy(u.id, f, level, lv) || acceptedRead(readDir, u.id).get("read:" + key) || res || kept || grp;
      out.push({ unit: u.id, key, severity: f.severity || "should", kind: f.kind, quoted: frags.length > 0, present, where: here.map(([q, ps]) => ({ quote: q, at: ps })), item: item ? { id: item.id, status: item.status } : null, closed: dec || (item && item.status === "closed" ? item.closed : null) });
    }
  }
  return out;
}
// an item done by a keep-only round that came after a merge left its quoted text in place ("merged, but not done")
function keptAfterMerge(y) {
  const hs = y.history || [], m = hs.map((h) => /merged, but not done/.test(h.result || "")).lastIndexOf(true);
  return m >= 0 && hs.slice(m + 1).some((h) => /^kept by the writer/.test(h.result || ""));
}
// a finding still quoted that no live item answers for (open, accepted, decide) and no decision closes
const unanswered = (x) => x.present && !x.closed && !(x.item && ["open", "accepted", "decide", "grouped"].includes(x.item.status));
function sweepStep() {
  const list = sweepOf(S.staged, S.P("levelread"), S.P("fix")), by = {};
  list.forEach((x) => { const b = (by[x.unit] = by[x.unit] || { findings: 0, present: 0, gone: 0, unquoted: 0, closed: 0, live: 0, unanswered: 0 }); b.findings++; if (!x.quoted) b.unquoted++; else if (x.present) { b.present++; if (x.closed) b.closed++; else if (unanswered(x)) b.unanswered++; else b.live++; } else b.gone++; });
  E.write(S.P("fix", "sweep.json"), { made: new Date().toISOString(), findings: list });
  Object.entries(by).forEach(([id, b]) => NOTE(id + ": " + b.findings + " findings; quoted text still in the file: " + b.present + " (" + b.live + " with a live item, " + b.closed + " closed by a decision, " + b.unanswered + " with no live item); gone " + b.gone + "; no quote " + b.unquoted));
  list.filter(unanswered).forEach((x) => NOTE("  no live item: " + x.unit + " " + x.key + " (" + x.severity + ", item " + (x.item ? x.item.id + " " + x.item.status : "none") + "): " + x.where.map((w) => w.at.join(",") + " " + JSON.stringify(w.quote.slice(0, 60))).join("; ")));
  const tot = list.filter((x) => x.present).length, un = list.filter(unanswered).length;
  NOTE("sweep: " + list.length + " findings, " + tot + " still quoted in the staged file, " + un + " of them with no live item and no decision (" + E.rel(S.P("fix", "sweep.json")) + ")" + (un ? "; run fix build" : ""));
}
/* ------------------------------------------------------------ the whole-unit read */
// `unitread prepare <unit>`: the packet for one careful read of a whole staged unit (README "Fix rounds"): the unit as
// staged, its specification, a short summary of the earlier staged units, the cast sheet and the originality list (with
// its `situations`, which no writer, reader or solver ever sees). The reader writes levelread/unit-<unit>.rN.json, which
// fix build reads like a level-read file.
const UNITREAD_KINDS = ["italian", "english", "exercise", "progression", "spec", "consistency", "cast", "originality", "other"];
function earlierSummary(id) {
  const ids = S.ids.slice(0, S.ids.indexOf(id));
  return ids.map((x) => {
    const u = S.staged.units.find((y) => y.id === x);
    if (!u) return "- " + x + ": not staged yet";
    const texts = [u.dialogue && "dialogue \"" + u.dialogue.title + "\" (" + u.dialogue.setting + ")", u.pratica && "transaction \"" + u.pratica.title + "\"", u.reading && "reading \"" + u.reading.title + "\""].filter(Boolean);
    return "- " + x + " " + u.title + " (" + u.subtitle + "). Can: " + (u.goals || []).join("; ") + ". Grammar: " + (u.grammar || []).map((g) => g.h).join(" | ") + ". Texts: " + texts.join("; ") + ".";
  }).join("\n") || "(none: this is the first unit)";
}
// The parts the unit read and the unit check share: the faults to look for, the originality section, the specification,
// the earlier units, the cast sheet, the originality list (every part that holds entries, by its id), the unit as staged
// and the output format.
const UNIT_CHECKS = "the Italian (correct, natural, what a person would say there); the English (faithful to the Italian); every exercise (one right answer, decided by what the learner sees; proofs and evidence are words of their text); the progression (only words and grammar the unit and the earlier units teach; the specification's limits); the unit against its specification (what it must teach and contain); consistency with the earlier units and the cast sheet (people, places, dates, facts); and originality (below)";
function unitParts(id, outFile) {
  const u = stagedU(id), castF = path.join(S.specs, "cast.json"), orig = exists(S.origFile) ? readJ(S.origFile, "the originality list") : null;
  const listed = origEntries(orig).map((e) => ({ id: e.id, [ORIG_LABEL[e.part] || e.key]: e.entry }));
  const kinds = uniq(origEntries(orig).map((e) => e.key)), named = kinds.length ? kinds.map((k) => ({ titles: "titles", names: "people", places: "places", situations: "situations (scenes, and the grammar each is paired with)", devices: "devices", real: "the entries under `real`" }[k] || "the entries under `" + k + "`")).join(", ") : "titles, people, places and situations";
  const example = { units: { [id]: [{ where: "drills[3]", quote: "the exact text of the piece, copied", kind: "italian", severity: "must", problem: "what is wrong, in one or two sentences", fix: "what to do, or the corrected Italian with its English" },
    { where: "grammar[2].body", quote: "the text the missing pieces belong to, copied", kind: "spec", severity: "must", problem: "what the unit lacks", fix: "Add two drills that ...", add: ["drills"] }] }, level: [] };
  return { u, orig,
    originality: "## Originality\n\nThe originality list below names " + named + " of a published course, each with an `id`. Any scene, grammar-scene pairing, title, name, place, device or plot element of this unit that matches an entry of the list is a `must` of kind `originality`: every originality finding MUST carry `orig`, the entry's id (for example `\"orig\": \"S3\"`; `\"orig\": \"general\"` when you cannot tie it to a single entry). A finding with `orig` goes to the person who runs the course, not to the writers. In `problem` and `fix` say in your own words only what in OUR unit must change (\"the dialogue's scene and its turn of events\", \"another first name for the neighbour\"). Never quote, name or paraphrase the list entry anywhere in your answer: your findings are passed on to writers who must not see the list (a finding without `orig` that holds an entry of the list, or words of a described one, is held back and not acted on). Everyday formulas of the language belong to nobody and are no match.\n\n",
    spec: "## The unit's specification\n\n" + S.md(id).trim() + "\n\n",
    earlier: "## The earlier units (summary)\n\n" + earlierSummary(id) + "\n\n",
    cast: "## The cast sheet\n\n" + (exists(castF) ? E.fence(JSON.stringify(readJ(castF, "the cast sheet"), null, 1), "json") : "(none)") + "\n\n",
    list: "## The originality list\n\n" + (orig ? E.fence(JSON.stringify(listed, null, 1), "json") : "(none)") + "\n\n",
    unit: "## The unit as staged\n\nPaths count from 0: `drills[3]` is the fourth drill, `dialogue.lines[2]` the third line, `realia[0].tf[1]` the second statement on the first everyday text. The pieces a finding may name in `where`: one item of a list (`vocab[4]`, `phrases[2]`, `drills[3]`, `tasks[5]`, `grammar[1].examples[0]`, `dialogue.lines[2]`, `pratica.phrases[1]`, `reading.tf[5]`, `listen[0].questions[1]`); a section's `grammar[1].body` or `grammar[1].table`; a setting (`dialogue.setting`); a whole text (`reading`, `listen[0]`, `realia[1]`: a path inside it such as `reading.text`, `listen[0].text` or `realia[1].rows[7]` names the whole text, and the change of a text may change the true or false and questions on it); the role-play's `roleplay.scenario`, `roleplay.role`, `roleplay.starter`; the tasks' `writing.prompt`, `writing.model`, `writing2.prompt`, `speaking.prompt`, `speaking.points`, `speaking.model`.\n\n" + E.fence(JSON.stringify(u, null, 1), "json") + "\n\n",
    format: (extra, ex) => "## Output format\n\n" + E.fence(JSON.stringify(ex || example, null, 1), "json") + "\n\nOne entry per fault under `units` → `" + id + "`. `where`: the piece's path (several separated by commas); `quote`: the faulty text copied exactly from the unit (it is how the fault is found again; several separated by \" / \"); `kind`: one of " + UNITREAD_KINDS.join(", ") + "; `severity`: `must` (wrong: an error, two right answers, a broken rule, an originality match), `should` (unnatural, unclear, a weak exercise) or `note`; `fix`: what to do, or the corrected text; `orig` only on an originality finding (the list entry's id); `add` only on a finding whose fix needs NEW pieces (the unit lacks something the specification asks for): the lists to add to, any of `\"drills\"`, `\"tasks\"`, `\"<text>.tf\"` and `\"<text>.questions\"` (`\"reading.tf\"`, `\"listen[0].questions\"`), with `where` naming the section (`grammar[2]`) or the text they belong to; the writer may then add up to the unit's maximum." + (extra || "") + " `level` stays empty. An empty list under the unit means no fault was found.\n",
    head: (me) => "- This packet is `" + me + "`. Do not read any other file and do not use tools other than reading this file and writing your answer file.\n- Write `" + outFile + "` containing only the JSON described at the end.\n\n" };
}
function unitReadPrepare(id) {
  const r = R(), me = S.P("packets", "unitread", id + ".r" + r + ".md"), out = S.P("levelread", "unit-" + id + ".r" + r + ".json"), P = unitParts(id, out);
  const md = "# Whole-unit read: " + id + " (" + S.Lv + "), round " + r + "\n\n## Your job\n\nRead the whole unit below as a careful teacher and native-level reader of Italian would, and report every fault. Check: " + UNIT_CHECKS + ".\n\n" +
    P.head(me) + P.originality + P.spec + P.earlier + P.cast + P.list + P.unit + P.format();
  I.packetOf(me, md);
  NOTE(id + " unit read, round " + r + ": " + E.rel(me) + " -> " + E.rel(out) + (P.orig ? "" : " (no originality list at " + E.rel(S.origFile) + ")"));
}
/* ------------------------------------------------------------ the check of the fixes */
// `unitcheck prepare <unit> [--round N]`: the packet for one independent checker of a unit's fix rounds (not a writer,
// reader or solver; like the unit read it carries the originality list): the unit as staged now, its specification, the
// cast sheet, the originality list, every finding of the unit read and of the earlier checks with what was done about it
// (its item, the changes merged under it by path, old and new, a `resolved` verdict, a writer's keep, a decision that
// closed it), and the orchestrator's accepted exceptions (levelread/accepted-<unit>.json, made empty when absent), which
// the checker must not report again. The checker writes levelread/check-<unit>.rN.json (N: the next free number unless
// --round is given), which fix build reads (each finding an item of its own, `about` the item it checks).
const shortJ = (v, n) => { const t = JSON.stringify(v); return t === undefined ? "(none)" : t.length > (n || 1600) ? t.slice(0, n || 1600) + " ...(cut)" : t; };
function unitCheckPrepare(id) {
  const files = readFileNames(S.P("levelread")).filter((f) => f.startsWith("unit-" + id + ".") || f.startsWith("check-" + id + "."));
  const given = E.opt("--round"), next = 1 + Math.max(0, ...files.filter((f) => f.startsWith("check-")).map((f) => Number((/\.r(\d+)\.json$/.exec(f) || [])[1] || 0)));
  const r = given ? Number(given) : next, me = S.P("packets", "unitcheck", id + ".r" + r + ".md"), out = S.P("levelread", "check-" + id + ".r" + r + ".json");
  if (!given && exists(out)) stop(E.rel(out) + " exists: give --round");
  const P = unitParts(id, out), W = exists(workFile(id)) ? readJ(workFile(id)) : { items: [] }, ctx = mergedCtx(id);
  const accF = acceptedFile(id); if (!exists(accF)) E.write(accF, []);
  const acc = acceptedList(id);
  // every finding of the unit read and the earlier checks (this round's own file left out), with its item and what was done
  const itemsOf = (key) => W.items.filter((y) => y.key === "read:" + key || (y.checked || []).includes(key) || (y.finding || []).some((x) => x.from === key));
  const lines = [], shown = new Map(), terms = origTerms(), u0 = stagedU(id);
  files.filter((f) => f !== path.basename(out)).forEach((f) => {
    const pn = path.basename(f, ".json"), j = readJ(S.P("levelread", f));
    findingsFor(pn, j, id).forEach(([key, fd]) => {
      const its = itemsOf(key), prim = (y) => (y && y.status === "grouped" && y.groupedInto ? W.items.find((z) => z.id === y.groupedInto) || y : y);
      const main = its.map(prim).find(Boolean), ids = uniq(its.map((y) => y.id).concat(main ? [main.id] : []));
      let t = "### " + key + (main ? " (item " + main.id + ", " + main.status + ")" : " (no item: " + (origHit(fd, terms, [u0]) ? "an originality finding, the owner's" : "left out by the build") + ")") + "\n\n- Finding (" + fd.kind + ", " + (fd.severity || "should") + ") at `" + fd.where + "`: " + fd.problem + (fd.quote ? "\n- Quoted: " + fd.quote : "") + (fd.fix ? "\n- Suggested: " + fd.fix : "") + "\n";
      if (main && shown.has(main.id)) t += "- What was done under " + main.id + " is listed with " + shown.get(main.id) + " above.\n";
      else if (main) {
        shown.set(main.id, key);
        const ch = ctx.list.filter((g) => ids.includes(g.id) && g.merged && g.action !== "keep" && g.action !== "resolved");
        if (ch.length) t += "- Merged changes:\n" + ch.map((g) => "  - round " + g.round + ", " + g.action + " `" + (g.path || g.to) + "`" + (g.action === "add" ? "" : "\n    old: " + shortJ(g.old)) + (g.action === "drop" ? "" : "\n    new: " + shortJ(g.new))).join("\n") + "\n";
        if (main.resolved) t += "- Found no longer a fault by two readers (round " + main.resolved.round + "): " + main.resolved.why + "\n";
        const kept = (main.history || []).filter((h) => /^kept by the writer/.test(h.result || "")); if (kept.length) t += "- " + kept.slice(-1)[0].result + "\n";
        if (main.status === "closed") t += "- Closed: " + main.closed + "\n";
        if (main.status === "decide") t += "- Waiting for the owner: " + main.decide + "\n";
        const bd = (main.history || []).filter((h) => h.round === "build" && /^done/.test(h.result || "")).slice(-1)[0]; if (bd) t += "- " + bd.result + "\n";
      }
      lines.push(t);
    });
  });
  const example = { units: { [id]: [{ item: "a2-01.w03", where: "pratica.lines[2]", quote: "the exact text of the piece, copied", kind: "spec", severity: "must", problem: "part A: the earlier fault is still there, or B: a new fault in a piece a fix touched", fix: "what to do" }] }, level: [] };
  const md = "# Check of the fixes: " + id + " (" + S.Lv + "), round " + r + "\n\n## Your job\n\nYou are an independent checker of this unit's fix rounds: a careful teacher and native-level reader of Italian. You did not write, read or solve any of it. Below are the unit as it is staged now, every fault the earlier reads found with what was done about it, and the exceptions the person running the course has accepted.\n\n" +
    "- **A. The earlier faults.** For each finding under \"Earlier findings\", is the fault gone? Judge the fault, not the wording: a fix that says it differently from the suggestion is fine when the fault is gone; a fault that moved to another piece is still there. Report a fault that is still there (or only half fixed) as a finding with `item` (the item id given with it), saying what remains.\n" +
    "- **B. The pieces the fixes touched.** Read every piece named under \"Merged changes\" (as it stands in the unit now, with the text around it and the exercises on it) and report any new fault, of the same classes as a whole-unit read: " + UNIT_CHECKS + ".\n" +
    "- **C. The rest.** Skim the rest of the unit for a plain error the earlier reads missed.\n\nNo matters of taste: report what is wrong, unclear or against the specification, not what you would have written otherwise. `must` only for a real error (wrong Italian or English, two right answers or none, a broken rule of the specification, an originality match); `should` for what is unnatural or weak; `note` for the rest. Never report again what is listed under \"Accepted exceptions\".\n\n" +
    P.head(me) + P.originality +
    "## Accepted exceptions (do not report these again)\n\n" + (acc.length ? acc.map((e) => "- " + (e.what || (e.finding ? "finding " + JSON.stringify(e.finding) : "")) + (e.why ? ": " + e.why : "")).join("\n") : "(none)") + "\n\n" +
    "## Earlier findings and what was done\n\n" + (lines.join("\n") || "(none)") + "\n" +
    P.spec + P.cast + P.list + P.unit + P.format(" `item` on a finding of part A: the id of the item it checks (as given under \"Earlier findings\"); none on a new fault.", example);
  I.packetOf(me, md);
  NOTE(id + " check of the fixes, round " + r + ": " + E.rel(me) + " -> " + E.rel(out) + " (" + lines.length + " earlier findings, " + acc.length + " accepted exceptions in " + E.rel(accF) + ")" + (P.orig ? "" : " (no originality list at " + E.rel(S.origFile) + ")"));
}

/* ------------------------------------------------------------ the cast check */
const identityLine = (e) => [e.nationalityEn ? e.nationalityEn : null, e.from ? "from " + e.from : null, e.lives ? "lives in " + e.lives : null, e.job ? "job " + [].concat(e.job).slice(0, 2).join("/") + (e.jobEn ? " (" + [].concat(e.jobEn).join("/") + ")" : "") : null, e.studies ? "studies " + e.studies : null, e.surname ? "surname " + e.surname : null, e.secondOf ? "the second " + e.secondOf + " (renamed in " + (e.units || []).join(", ") + ")" : null].filter(Boolean).join("; ") || "(no fact yet: the first use sets them)";
function castStep(sub) {
  const f = path.join(S.specs, "cast.json"); if (!exists(f)) stop("no " + E.rel(f));
  // `cast identities`: the spare names' ONE identity each, chosen once (the majority of the level, first use breaking ties)
  // and never rebuilt from the text afterwards (owner, 2026-12-11); a second run is refused
  if (sub === "identities") {
    const raw = readJ(f); if (raw.identities) stop("the identities in " + E.rel(f) + " are authoritative and are never rebuilt from the text (edit them by hand, or delete the key to make them again)");
    const t = CAST.identityTable(S.staged, raw);
    raw.identities = { made: new Date().toISOString().slice(0, 10), note: "One identity per spare first name, chosen once by script (the facts needing the fewest edits: majority across the level, first use breaking ties); authoritative: never rebuilt from the text. A name of `unused` is taken for a second person or a new nationality, city or job, and enters `names` at its first use. `aliasOf`: a spare first name with a cast surname is that cast person. A name with `secondOf` replaces that name in the `units` listed (the writers rename it there).", names: t.names, unused: t.unused, aliasOf: t.aliasOf };
    E.write(f, raw);
    Object.entries(t.names).forEach(([w, e]) => NOTE(w + ": " + identityLine(e)));
    NOTE("cast identities: " + Object.keys(t.names).length + " names in " + E.rel(f) + "; unused: " + t.unused.join(", "));
    return;
  }
  // `cast spare`: the spare names' table (decision (o)) from each name's first use in the staged level, written to the sheet
  if (sub === "spare") {
    if (readJ(f).identities) stop("cast.json has authoritative identities: the spare table is not rebuilt from the text");
    const raw = readJ(f), t = CAST.spareTable(S.staged, Object.assign({}, raw, { people: Object.assign({}, raw.people) }));
    raw.spare = t; raw.note = String(raw.note || "").replace(/ ?`spare`:.*$/, "") + " `spare`: the spare names' one nationality and city each, from their first use (cast spare; decision (o), 2026-12-11).";
    E.write(f, raw);
    Object.entries(t).forEach(([w, e]) => NOTE(w + ": " + Object.entries(e.facts).map(([k, v]) => k + " " + v.join("/")).join(", ")));
    NOTE("cast spare: " + Object.keys(t).length + " spare names in " + E.rel(f));
    return;
  }
  const list = CAST.castCheck(S.staged, CAST.loadCast(f)), by = {};
  list.forEach((c) => { (by[c.unit] = by[c.unit] || []).push(c); });
  Object.entries(by).forEach(([id, l]) => { NOTE(id + ": " + l.length); l.forEach((c) => NOTE("  " + c.path + " [" + c.rule + "] " + c.quote + "  -- " + c.detail)); });
  NOTE("cast check: " + list.length + " candidates (heuristic: each goes to its unit's fix worklist as a candidate for the writer to judge)");
}

module.exports = function fixStep(S0, step, sub, unit, I0, E0) {
  S = S0; I = I0; E = E0;
  if (step === "cast") return castStep(sub);
  if (step === "unitread") { if (sub !== "prepare" || !S.T(unit)) stop("unitread prepare <unit>"); return unitReadPrepare(unit); }
  if (step === "unitcheck") { if (sub !== "prepare" || !S.T(unit)) stop("unitcheck prepare <unit> [--round N]"); return unitCheckPrepare(unit); }
  const units = () => { const o = E.opt("--units"); const l = o ? String(o).split(",").map((x) => x.trim()) : S.ids; l.forEach((x) => { if (!S.T(x)) stop("unknown unit " + x); }); return l; };
  const one = () => { if (!S.T(unit)) stop("give a unit: fix " + sub + " <unit>"); return unit; };
  if (sub === "build") return buildStep(units());
  if (sub === "prepare") return prepareStep(one());
  if (sub === "import") return importStep(one());
  if (sub === "read-prepare") return readPrepareStep(one());
  if (sub === "read-import") return readImportStep(one());
  if (sub === "merge") return mergeStep(one());
  if (sub === "revert") return revertStep(one(), E.pos[3]);
  if (sub === "rejudge") return rejudgeStep(one());
  if (sub === "sweep") return sweepStep();
  stop("fix build | sweep | prepare | import | read-prepare | read-import | merge | rejudge <unit> [--round N] | revert <unit> <item>");
};
module.exports.sweepOf = sweepOf;
// the tests' way to give the pure functions a context (a fake S, I, E) without running a step
module.exports._state = (S0, I0, E0) => { S = S0; I = I0; E = E0; };
module.exports.unanswered = unanswered;
module.exports._internals = { goesWith, MISSING, namedMissing, settledMissing, foundOf, foundProblems, stillToDo, acceptedCloses, SPEC_CHANGE, ownProse, origParts, ORIG_RUNS, unsureNamed, textsQuotedBy, partOf, wholeItem, settleItems, regroup, readPieces, groupKeys, origEntries, GRAMMAR_TALK, textBounds, addsOf, addRoom, gateExtra, WHOLE_KINDS, stringsOf, altLost, DECISIONS, origTerms, origHit, holdOrig, flat, EXAM_OWNER_ITEMS, examHolding, keptAfterMerge, capItem, safeDrills, wc, undeferred, ledgerAdditions, OWN_ITEM_CHECKS, EXAM_RULINGS, spareItem, missingChanges, quotePieces, phoneClashes, resolvedHolds, resolvedRecord, hereSentences, blankOf, OWNER_ITEMS, sameFact, timesOf, pricesOf, presentIn, foldTableParts, groupItems, untyped, ownerRule, OWNER, quoteFrags, whereQuoted, allStrings, remainsOf, nearCopyOf, factsOf, dependentsOf, decisionFor, relocate, wdist, sigOf, parseWhere, piecePath, kindOf, depsOf, applyAll, getAt, findQuote, groupsOf, removeLine, placed, coverageItems, solveItems };
