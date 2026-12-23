#!/usr/bin/env node
/* What a staged (or rebuilt) level still lacks against its targets (tools/content/specs/<level>/targets.json).

     node tools/coverage.js a1 [--file content/a1.js] [--targets tools/content/specs/a1/targets.json] [--flow tests/out/content/a1next]

   Checks the headwords per field and in all, the required words, the grammar sections and their tables (every cell),
   the forms the targets list (present tables, participles), the per-unit counts (phrases, drills per section,
   questions, true or false, tasks, order runs), the transaction and its everyday texts by type, the monologues, the
   writing tasks, the level's totals and the grammar checklist. Prints what is missing and exits 1 when anything is. */
"use strict";
const fs = require("node:fs"), path = require("node:path");
const ROOT = path.join(__dirname, "..");

/* ---------------- what a staged unit's practice still lacks: one rule for this script and for `practice prepare`
   (tools/content/next.js), so the two never disagree. Text keys as practice items name them: dialogue, pratica,
   reading, realia N, listen N (N from 0). `practice prepare` calls it on the staged unit with the items accepted and
   not merged yet added; this script on the staged unit. */
const val = (x, d) => (x === undefined || x === null ? d : x);
const holderOf = (u, k) => (k === "dialogue" ? u.dialogue : k === "pratica" ? u.pratica : k === "reading" ? u.reading : /^realia \d+$/.test(k) ? (u.realia || [])[Number(k.split(" ")[1])] : /^listen \d+$/.test(k) ? (u.listen || [])[Number(k.split(" ")[1])] : null);
// the texts true or false may be on, in the order they are chosen when a unit needs more of them (the transaction, the
// reading, the everyday texts, the monologues, then the dialogue, which has its questions)
const tfKeys = (u) => [u.pratica && "pratica", u.reading && "reading"].concat((u.realia || []).map((r, i) => "realia " + i), (u.listen || []).map((m, i) => "listen " + i), [u.dialogue && "dialogue"]).filter(Boolean);
const tfRange = (T) => ((T.perUnit || {}).tf || {}).perText || [6, 8];
const tfOf = (u) => tfKeys(u).map((k) => [k, (holderOf(u, k) || {}).tf || []]).filter(([, l]) => Array.isArray(l) && l.length);
function textName(u, k) {
  if (/^realia /.test(k)) { const i = Number(k.split(" ")[1]); return "everyday text " + (i + 1) + " (" + ((u.realia || [])[i] || {}).type + ")"; }
  if (/^listen /.test(k)) return "monologue " + (Number(k.split(" ")[1]) + 1);
  return k === "pratica" ? "transaction" : k;
}
// The largest set of true-or-false statements a text can keep, at most `max`, 30-70% true, from `t` true and `f` false
// ones on it (with `fixT`/`fixF` that must stay: the merged ones): { t, f } (0, 0 when none is balanced)
function tfBalanced(t, f, max, fixT, fixF) {
  let best = { t: 0, f: 0 };
  for (let a = fixT || 0; a <= t; a++) for (let b = fixF || 0; b <= f; b++) { const n = a + b; if (n && n <= max && a >= 0.3 * n - 1e-9 && a <= 0.7 * n + 1e-9 && n > best.t + best.f) best = { t: a, f: b }; }
  return best;
}
// a unit's practice targets (targets.json: the unit's counts, then perUnit; the defaults are the A1 specification's)
function practiceTargets(u, t, T) {
  const pu = T.perUnit || {}, c = (t && t.counts) || {}, d = pu.drills || {}, nsec = (u.grammar || []).length, mono = (u.listen || []).length;
  const tk = Object.assign({ match: 2, sort: 2, passage: 1, transform: [6, 8], max: 14 }, pu.tasks || {}), lqAll = val(c.listenQuestions, 3 * mono);
  return { perSection: Math.max(val(d.perSection, 12), nsec ? Math.ceil(val(d.min, 0) / nsec) : 0), drillsMin: val(d.min, 0), drillsMax: val(d.max, 84),
    dq: val(c.dialogueQuestions, val((pu.dialogue || {}).questions, 6)), rq: val(c.readingQuestions, val((pu.reading || {}).questions, 6)), lq: mono ? Math.ceil(lqAll / mono) : 0,
    tf: tfRange(T), tfTexts: val(c.tfTexts, 0), tfMin: val(c.tfMin, val((pu.tf || {}).min, 0)),
    tasks: tk, tasksMin: c.tasks ? Math.min(c.tasks, tk.min || c.tasks) : val(tk.min, 0), orderRuns: val(c.orderRuns, 0) };
}
// What is still missing, as a list of { kind, text?, section?, t?, have, want, name, soft? }:
//   drill (per section; without section: the unit's minimum), question (per text), tf (per text: a text with fewer than
//   the minimum, and the texts without any, chosen in tfKeys order until the unit has its number of texts and of
//   statements; an everyday text with neither true or false nor questions always), tfTexts / tfMin (the unit's
//   totals, for this script's report), order (the runs; `texts`: those to ask them on), task (per kind; `soft` for
//   transformations, a target "where the unit has such a contrast"; without t: the unit's minimum), form (no fields yet).
function practiceNeeds(u, t, T) {
  const K = practiceTargets(u, t, T), out = [], drills = u.drills || [], name = (k) => textName(u, k);
  (u.grammar || []).forEach((g, i) => { const n = drills.filter((x) => x.g === i).length; if (n < K.perSection) out.push({ kind: "drill", section: i, have: n, want: K.perSection, name: "section " + (i + 1) }); });
  if (drills.length < K.drillsMin) out.push({ kind: "drill", have: drills.length, want: K.drillsMin, name: "drills" });
  [["dialogue", K.dq], ["reading", K.rq]].concat((u.listen || []).map((m, i) => ["listen " + i, K.lq])).forEach(([k, want]) => {
    const h = holderOf(u, k); if (!h || !want) return;
    const n = (h.questions || []).length; if (n < want) out.push({ kind: "question", text: k, have: n, want, name: name(k) });
  });
  const [lo, hi] = K.tf, keys = tfKeys(u), nTf = (k) => ((holderOf(u, k) || {}).tf || []).length, withTf = keys.filter((k) => nTf(k) > 0);
  // a text's statements count as many as it can keep balanced (30-70% true): too many true (or false) ones ask for the
  // other kind, so that `hi` balanced ones can be kept
  withTf.forEach((k) => {
    const l = (holderOf(u, k) || {}).tf || [], T1 = l.filter((x) => x[1] === true).length, F1 = l.filter((x) => x[1] === false).length, b = tfBalanced(T1, F1, hi), eff = b.t + b.f;
    if (eff >= lo) return;
    const tT = Math.min(Math.max(T1, Math.ceil(0.3 * hi - 1e-9)), Math.floor(0.7 * hi + 1e-9)), needT = Math.max(0, tT - T1), needF = Math.max(0, hi - tT - F1);
    out.push({ kind: "tf", text: k, have: eff, want: hi, name: name(k), needTrue: needT, needFalse: needF, held: l.length - eff });
  });
  const bare = keys.filter((k) => !nTf(k)), noQ = (k) => !((holderOf(u, k) || {}).questions || []).length;
  const chosen = bare.filter((k) => (/^realia /.test(k) && holderOf(u, k).type !== "form" && noQ(k)) || (/^listen /.test(k) && !K.lq && noQ(k)));
  const projected = () => withTf.reduce((s, k) => s + (nTf(k) < lo ? hi : nTf(k)), 0) + chosen.length * hi;
  for (const k of bare) if (chosen.indexOf(k) < 0 && (withTf.length + chosen.length < K.tfTexts || projected() < K.tfMin)) chosen.push(k);
  keys.filter((k) => chosen.indexOf(k) >= 0).forEach((k) => out.push({ kind: "tf", text: k, have: 0, want: hi, name: name(k), bare: noQ(k) && /^realia /.test(k) }));
  if (withTf.length < K.tfTexts) out.push({ kind: "tfTexts", have: withTf.length, want: K.tfTexts });
  const tfAll = withTf.reduce((s, k) => s + nTf(k), 0); if (tfAll < K.tfMin) out.push({ kind: "tfMin", have: tfAll, want: K.tfMin });
  const runK = ["dialogue", "pratica", "reading"].filter((k) => holderOf(u, k)), runs = (k) => ((holderOf(u, k) || {}).order || []).length, runAll = runK.reduce((s, k) => s + runs(k), 0);
  if (runAll < K.orderRuns) out.push({ kind: "order", have: runAll, want: K.orderRuns, texts: runK.filter((k) => !runs(k)).slice(0, K.orderRuns - runAll) });
  const tasks = u.tasks || [];
  ["match", "sort", "passage", "transform"].forEach((k) => { const want = [].concat(K.tasks[k] || 0)[0], n = tasks.filter((x) => x.t === k).length; if (n < want) out.push(Object.assign({ kind: "task", t: k, have: n, want }, k === "transform" ? { soft: true, range: [].concat(K.tasks[k]).join("-") } : {})); });
  if (tasks.length < K.tasksMin) out.push({ kind: "task", have: tasks.length, want: K.tasksMin });
  (u.realia || []).forEach((r, i) => { if (r && r.type === "form" && !(r.fields || []).length) out.push({ kind: "form", text: "realia " + i, name: name("realia " + i) }); });
  return out;
}
// one need as this script reports it
function needLine(n) {
  if (n.kind === "drill") return n.section !== undefined ? n.name + ": " + n.have + " drills, want " + n.want : n.have + " drills, want " + n.want;
  if (n.kind === "question") return (n.text === "dialogue" || n.text === "reading" ? n.text + " questions " + n.have : n.name + ": " + n.have + " questions") + ", want " + n.want;
  if (n.kind === "tf") return n.name + ": " + (n.held ? n.have + " true-or-false statements that can be kept 30-70% true (" + n.held + " more wait for " + (n.needFalse ? "false" : "true") + " ones), want " + n.want : n.have ? n.have + " true-or-false statements, want " + n.want : n.bare ? "no true or false or questions yet" : "no true or false yet");
  if (n.kind === "tfTexts") return "true or false on " + n.have + " texts, want " + n.want;
  if (n.kind === "tfMin") return n.have + " true-or-false statements, want " + n.want;
  if (n.kind === "order") return n.have + " order runs, want " + n.want;
  if (n.kind === "task") return n.t === "transform" ? n.have + " transformations (target " + n.range + " where the unit has such a contrast)" : n.t ? n.have + " " + n.t + " tasks, want " + n.want : n.have + " tasks, want " + n.want;
  if (n.kind === "form") return n.name + ": no fields yet";
  return JSON.stringify(n);
}
// The parity floor's grammar points (targets.json `points`): a drill counts for a point when it really exercises it: it
// meets every criterion given (the note in targets.json), and no solver has said it does not test the point (the points
// ledger, <flow>/points.json: { "<completed sentence>": { "<point id>": "yes" | "no" } }; a drill added for a point is
// accepted only when both solvers say yes). Criteria: `match` (on the completed sentence), `answer` (on the answer),
// `answerNot`, `anyOption` (the answer or another option matches: the form is in the gap or among its options), `near`
// (a word within `nearWords` (default 3) of the gap matches), `contrast`, `caseContrast`, `orderContrast`, `otherOption`
// (another option matches); `cover`: patterns each matched by the answer of at least one counted drill (the point's
// parts: every person of dovere). One rule for this script and the fix step (tools/content/fix.js).
const fillQ = (d) => String(d.q || "").replace("___", d.a);
// A pattern of the specifications with Unicode-aware word boundaries: `\b`, `\B`, `\w`, `\W` in JavaScript see only ASCII
// letters, so `\b(qui|lì)\b` never matches "lì" and `\bventitré\b` never ends. Every point, required-phrase and fact
// pattern is built through this (a letter is \p{L}, a word character \p{L}\p{N}_); the `u` flag is always on.
const WCH = "[\\p{L}\\p{N}\\p{M}_]", NWCH = "[^\\p{L}\\p{N}\\p{M}_]";
function uniSrc(src) {
  let out = "", inClass = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === "\\" && i + 1 < src.length) {
      const n = src[i + 1];
      if (!inClass && n === "b") out += "(?:(?<!" + WCH + ")(?=" + WCH + ")|(?<=" + WCH + ")(?!" + WCH + "))";
      else if (!inClass && n === "B") out += "(?:(?<=" + WCH + ")(?=" + WCH + ")|(?<!" + WCH + ")(?!" + WCH + "))";
      else if (n === "w") out += inClass ? "\\p{L}\\p{N}\\p{M}_" : WCH;
      else if (n === "W" && !inClass) out += NWCH;
      else out += c + n;
      i++; continue;
    }
    if (c === "[" && !inClass) inClass = true; else if (c === "]" && inClass) inClass = false;
    out += c;
  }
  return out;
}
const uniFlags = (f) => (/u/.test(f || "") ? f : (f || "") + "u");
function uniRe(src, flags) { return new RegExp(uniSrc(src), uniFlags(flags)); }
const pnormC = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[.,!?;:"«»()[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
const drillSig = (d) => pnormC(fillQ(d));
// the nouns of a unit's vocabulary (headwords with an article), each as a stem that its plural shares: for `nextNotNoun`
const ARTICLE_HW = /^(il|lo|la|l'|i|gli|le)\s*(?=\p{L})/iu;
function nounsOf(u) {
  const out = new Set();
  ((u && u.vocab) || []).forEach((v) => { const w = String((v || [])[0] || "").trim(); if (!ARTICLE_HW.test(w)) return; const n = pnormC(w.replace(ARTICLE_HW, "")); if (n && !n.includes(" ")) out.add(n.length >= 4 ? n.slice(0, -1) : n); });
  return out;
}
const isNoun = (nouns, w) => { const x = pnormC(w); return !!x && (nouns.has(x) || (x.length >= 4 && nouns.has(x.slice(0, -1))) || (/(chi|ghi|che|ghe)$/.test(x) && nouns.has(x.slice(0, -2)))); };
// ctx (optional): { nouns } of the unit (nounsOf), for `nextNotNoun`
function onPoint(d, p, ledger, ctx) {
  if (!d || typeof d.q !== "string" || typeof d.a !== "string") return false;
  const fl = p.flags !== undefined ? p.flags : "iu", opts = (d.options || []).filter((o) => o !== d.a), re = (x) => uniRe(x, fl);
  const after = String(d.q).split("___").slice(1).join("___").replace(/^\s+/, "");
  if (p.match && !re(p.match).test(fillQ(d))) return false;
  // `next`: the text right after the gap (`a piedi`: the gap is the preposition before its noun)
  if (p.next && !uniRe(p.next, "iu").test(after)) return false;
  // `nextNotNoun`: the word right after the gap is not a noun of the unit (the adverb `molto buoni`, not the adjective `poco sale`)
  if (p.nextNotNoun) { const nouns = (ctx && ctx.nouns) || new Set(), w = (/^[\p{L}']+/u.exec(after) || [""])[0]; if (w && isNoun(nouns, w)) return false; }
  if (p.answer && !re(p.answer).test(d.a)) return false;
  if (p.answerNot && re(p.answerNot).test(d.a)) return false;
  if (p.anyOption && ![d.a].concat(opts).some((o) => re(p.anyOption).test(o))) return false;
  if (p.otherOption && !opts.some((o) => re(p.otherOption).test(o))) return false;
  if (p.near) { const [before, after] = String(d.q).split("___"), w = (x) => pnormC(x).split(" ").filter(Boolean), n = p.nearWords || 3, around = w(before).slice(-n).concat(w(after || "").slice(0, n)); if (!around.some((x) => re("^(?:" + p.near + ")$").test(x))) return false; }
  if (p.contrast) { const c = p.contrast.map(pnormC); if (c.indexOf(pnormC(d.a)) < 0 || !opts.some((o) => c.indexOf(pnormC(o)) >= 0 && pnormC(o) !== pnormC(d.a))) return false; }
  if (p.caseContrast && !opts.some((o) => o !== d.a && o.toLowerCase() === d.a.toLowerCase())) return false;
  if (p.orderContrast) { const w = (x) => pnormC(x).split(" ").sort().join(" "); if (!opts.some((o) => pnormC(o) !== pnormC(d.a) && w(o) === w(d.a) && pnormC(o).includes(" "))) return false; }
  if (ledger && ((ledger[drillSig(d)] || {})[p.id] === "no")) return false;
  return true;
}
const pointsOf = (T) => ((T.points || {}).list || []);
// the points of a unit still under their minimum, or with a part (`cover`) no counted drill has: [{ point, have, want, parts }]
// The alternatives a point's label names ("qui and lì", "ogni against tutti i / tutte le", "sotto and sopra"): the label
// without its parenthesis, split on " and ", " or ", " against ", " / " and ", ", keeping the parts that are alternatives of
// its answer or option rule (or its contrast); none when fewer than two are found
function alternativesOf(p) {
  // a point may name them itself (`alternatives`: words, or { name, answer } with a pattern on the answer)
  if (Array.isArray(p.alternatives) && p.alternatives.length) return p.alternatives.map((x) => (typeof x === "string" ? x : x.name));
  const src = [p.answer, p.anyOption, p.otherOption].concat(p.contrast || []).filter(Boolean).join("|").toLowerCase();
  if (!src) return [];
  const parts = String(p.label || "").replace(/\([^)]*\)/g, " ").split(/\s+(?:and|or|against)\s+|\s*\/\s*|\s*,\s*/).map((x) => x.replace(/[!?.]/g, "").replace(/\s+/g, " ").trim().toLowerCase()).filter(Boolean);
  const alt = parts.filter((x) => (p.contrast || []).map((c) => c.toLowerCase()).includes(x) || new RegExp("(^|[|(^])" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([|)$!?]|$)").test(src));
  return alt.length >= 2 && alt.length === parts.length && parts.every((x) => x.split(" ").length <= 3) ? [...new Set(alt)] : [];
}
// a drill answered with an alternative: its answer (no "!") is that word or begins with it ("un" is not "un'"); an
// alternative the point gives as { name, answer } is matched by its pattern (with the point's flags)
const answeredWith = (d, x, p) => {
  const a = String(d.a || "").replace(/[!?]/g, "").trim(), alt = p && Array.isArray(p.alternatives) ? p.alternatives.find((y) => y && typeof y === "object" && y.name === x) : null;
  if (alt) return uniRe(alt.answer, p.flags !== undefined ? p.flags : "iu").test(a);
  const e = x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return /['’]$/.test(x) ? uniRe("^" + e, "iu").test(a) : uniRe("^" + e + "\\b(?!['’])", "iu").test(a);
};
function pointGaps(u, T, ledger) {
  const ctx = { nouns: nounsOf(u) };
  return pointsOf(T).filter((p) => p.unit === u.id).map((p) => {
    const ds = (u.drills || []).filter((d) => onPoint(d, p, ledger, ctx)), parts = (p.cover || []).filter((c) => !ds.some((d) => uniRe(c, p.flags !== undefined ? p.flags : "iu").test(d.a)));
    // every alternative the label names is the answer of two drills at least (in a1-11 all six qui/lì drills were "qui")
    let short = 0;
    alternativesOf(p).forEach((x) => { const n = ds.filter((d) => answeredWith(d, x, p)).length; if (n < 2) { parts.push(x + " (" + n + " of 2)"); short += 2 - n; } });
    return { point: p, have: ds.length, want: Math.max(p.min || 6, ds.length + (ds.length >= (p.min || 6) && parts.length ? Math.max(parts.length, short) : 0)), parts };
  }).filter((g) => g.have < g.want || g.parts.length);
}
// the points ledger of a level's flow (solvers' "tests this point" answers), {} when there is none
function pointsLedger(file) { try { return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {}; } catch (e) { return {}; } }
// Required phrases (specs/<level>/required-phrases.json: { units: { id: [{ it, match? }] } }): taught when a phrase of the
// unit or a useful phrase of its transaction matches (`match`, a regular expression, or the expression's own words in
// order, punctuation and case ignored, "..." standing for any words)
// A required phrase that ends in a simple preposition before "..." (`Sono allergico a ...`): the preposition joined to its
// article counts as well (alle fragole, dell'acqua), in the expression's own words and in a `match` that ends with it.
// Nothing else is widened (an adjective's agreement only where a `match` allows it).
const ARTICLED = { a: "al allo alla all' ai agli alle", di: "del dello della dell' dei degli delle", da: "dal dallo dalla dall' dai dagli dalle",
  in: "nel nello nella nell' nei negli nelle", su: "sul sullo sulla sull' sui sugli sulle", con: "col coi", per: "" };
function prepTail(it) {
  const m = /(?:^|\s)(a|di|da|in|su|con|per)\s*(?:\.\.\.|…)\s*$/i.exec(String(it || "")); if (!m) return null;
  const p = m[1].toLowerCase(), f = ARTICLED[p].split(" ").filter(Boolean), whole = [p].concat(f.filter((x) => !/'$/.test(x))), el = f.filter((x) => /'$/.test(x)).map((x) => x.slice(0, -1));
  // the preposition as a regular-expression piece, `end` what must follow a whole word
  return { prep: p, src: (end) => "(?:(?:" + whole.join("|") + ")" + end + (el.length ? "|(?:" + el.join("|") + ")['’]" : "") + ")" };
}
function phraseRe(r) {
  const tail = prepTail(r.it);
  if (r.match) { let src = r.match; const m = tail && new RegExp("(^|[\\s(|])" + tail.prep + "(\\\\b)?$", "i").exec(src); if (m) src = src.slice(0, m.index + m[1].length) + tail.src("\\b"); return uniRe(src, r.flags !== undefined ? r.flags : "iu"); }
  const esc = (x) => x.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ch = pnormC(r.it).split(/ ?\.\.\.? ?| … /).filter((x) => x.trim());
  if (tail && ch.length) { const last = ch[ch.length - 1].trim().split(" "); if (last[last.length - 1] === tail.prep) { const head = ch.slice(0, -1).map(esc).concat(last.length > 1 ? [esc(last.slice(0, -1).join(" "))] : []);
    return new RegExp("(^| )" + head.join("( .*)? ") + (head.length ? " " : "") + tail.src("(?= |$)"), "u"); } }
  return new RegExp("(^| )" + ch.map(esc).join("( .*)? ") + "( |$)", "u");
}
function phraseTaught(u, r) { const re = phraseRe(r); return (u.phrases || []).map((p) => p[0]).concat(((u.pratica || {}).phrases || []).map((p) => p[1])).some((t) => re.test(r.match ? t : pnormC(t))); }
// The quotes of the exercises (validate.js checks a true-or-false proof, not a question's evidence): every question's
// evidence and every quoted proof must be words of its text, compared with case, punctuation, a table's "|" and spaces
// ignored. Returns ["<text> question 2: the evidence \"...\" is not words of the text", ...].
const qtext = (s) => String(s == null ? "" : s).normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[|:;,.!?"«»()\[\]…–—-]/g, " ").replace(/\s+/g, " ").trim();
function textOfHolder(k, h) {
  if (!h) return "";
  if (h.lines && Array.isArray(h.lines[0])) return h.lines.map((l) => l[1]).join("\n");
  if (/^realia/.test(k)) { const V = require("./validate.js"); return V.realiaText(h) + "\n" + (h.rows || []).map((r) => [].concat(r).join(" | ")).join("\n"); }
  return h.text || "";
}
function evidenceProblems(u) {
  const out = [], keys = ["dialogue", "pratica", "reading"].concat((u.realia || []).map((x, i) => "realia " + i), (u.listen || []).map((x, i) => "listen " + i));
  keys.forEach((k) => {
    const h = holderOf(u, k); if (!h) return; const T = " " + qtext(textOfHolder(k, h)) + " ";
    (h.questions || []).forEach((q, j) => { if (q && typeof q.evidence === "string" && q.evidence.trim() && !T.includes(" " + qtext(q.evidence) + " ")) out.push(k + " question " + j + ": the evidence " + JSON.stringify(q.evidence) + " is not words of the text"); });
    (h.tf || []).forEach((t, j) => { if (Array.isArray(t) && typeof t[3] === "string" && t[3].trim() && !T.includes(" " + qtext(t[3]) + " ")) out.push(k + " tf " + j + ": the proof " + JSON.stringify(t[3]) + " is not words of the text"); });
  });
  return out;
}
/* ---------------- Must recycle: a unit specification's Progression line "Must recycle, each at least once in the new texts
   or phrases: `la chiave`, `salire`, ...". A word is used when one of its forms is in a text of the unit (the dialogue's and
   the transaction's lines, the reading, the everyday texts, the monologues) or in a phrase (the phrases and the
   transaction's useful phrases), by rule: a noun or adjective without its article in either number (and either gender
   when it has no article: `sporco`, `sporche`; ch/gh before i and e), a verb in any regular form of its conjugation (a few
   common irregular stems listed), with a pronoun joined to its infinitive (`farmi`), a reflexive with any pronoun (`mi
   sveglio`); an invariable word (`già`, `l'e-mail`) as it is; several words in order, the first one in any form. A rule,
   not a lemmatiser: an irregular form it does not list is not found (the word then counts as missing). */
function recycleList(md) {
  const line = String(md || "").split("\n").find((l) => /^\s*-\s*Must recycle\b/i.test(l));
  return line ? [...line.replace(/^[^:]*:/, "").matchAll(/`([^`]+)`/g)].map((m) => m[1].trim()).filter(Boolean) : [];
}
const RV_ENDS = {
  are: ["o", "i", "a", "iamo", "ate", "ano", "ato", "ata", "ati", "ate", "avo", "avi", "ava", "avamo", "avate", "avano", "erò", "erai", "erà", "eremo", "erete", "eranno", "erei", "eresti", "erebbe", "eremmo", "ereste", "erebbero", "ando", "ai", "asti", "ò", "ammo", "aste", "arono", "ino", "iate", "are"],
  ere: ["o", "i", "e", "iamo", "ete", "ono", "uto", "uta", "uti", "ute", "evo", "evi", "eva", "evamo", "evate", "evano", "erò", "erai", "erà", "eremo", "erete", "eranno", "erei", "eresti", "erebbe", "eremmo", "ereste", "erebbero", "endo", "a", "ano", "iate", "ere"],
  ire: ["o", "i", "e", "iamo", "ite", "ono", "isco", "isci", "isce", "iscono", "ito", "ita", "iti", "ite", "ivo", "ivi", "iva", "ivamo", "ivate", "ivano", "irò", "irai", "irà", "iremo", "irete", "iranno", "irei", "iresti", "irebbe", "iremmo", "ireste", "irebbero", "endo", "a", "ano", "iate", "ire"],
};
// irregular forms the endings do not make (the forms that differ only)
const RV_IRREG = { fare: ["faccio", "fai", "fa", "facciamo", "fate", "fanno", "fatto", "fatta", "fatti", "fatte", "facevo", "facevi", "faceva", "facevamo", "facevate", "facevano", "farò", "farai", "farà", "faremo", "farete", "faranno", "farei", "faresti", "farebbe", "facendo", "fare"],
  salire: ["salgo", "salgono", "salga"], andare: ["vado", "vai", "va", "vanno", "andrò", "andrai", "andrà", "andremo", "andrete", "andranno", "andrei", "vada"], venire: ["vengo", "vieni", "viene", "vengono", "venuto", "venuta", "venuti", "venute", "verrò", "verrai", "verrà", "verrei", "venga"],
  uscire: ["esco", "esci", "esce", "escono", "esca"], dire: ["dico", "dici", "dice", "diciamo", "dite", "dicono", "detto", "detta", "detti", "dette", "dicevo", "diceva", "dire"], stare: ["sto", "stai", "sta", "stanno", "stato", "stata", "stati", "state", "starò", "starà"],
  dare: ["do", "dai", "dà", "danno", "dato", "data", "dati", "date", "darò", "darà"], avere: ["ho", "hai", "ha", "abbiamo", "avete", "hanno", "avuto", "avevo", "aveva", "avrò", "avrà", "avrei", "abbia"],
  essere: ["sono", "sei", "è", "siamo", "siete", "stato", "stata", "stati", "state", "ero", "eri", "era", "eravamo", "eravate", "erano", "sarò", "sarà", "sarei", "sia"], potere: ["posso", "puoi", "può", "possiamo", "potete", "possono", "potrò", "potrà", "potrei", "potrebbe", "possa"],
  volere: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono", "vorrò", "vorrà", "vorrei", "vorrebbe", "voglia"], dovere: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono", "dovrò", "dovrà", "dovrei", "dovrebbe", "debba"],
  vedere: ["visto", "vista", "visti", "viste", "vedrò", "vedrà"], sapere: ["so", "sai", "sa", "sappiamo", "sanno", "saprò", "saprei"], rimanere: ["rimango", "rimangono", "rimasto", "rimasta", "rimasti", "rimaste"], bere: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono", "bevuto", "bevuta", "bere"], mettere: ["messo", "messa", "messi", "messe"], prendere: ["preso", "presa", "presi", "prese"] };
const RV_CLITIC = ["mi", "ti", "si", "ci", "vi", "lo", "la", "li", "le", "ne", "gli"];
const rvTokens = (t) => String(t || "").normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'").split(/[^\p{L}\-]+/u).filter(Boolean);
// the forms of one word: a set of lower-case words
function recycleForms(w, articled) {
  const out = new Set([w]);
  const v = /^(\p{L}+?)(ar|er|ir)(e|si)$/u.exec(w), inf = v ? v[1] + v[2] + "e" : null;
  if (v && (v[1].length >= 2 || RV_IRREG[inf])) {
    const stem = v[1], cls = v[2] + "e";
    RV_ENDS[cls].forEach((e) => { let s = stem; if (/[cg]$/.test(s) && /^[ei]/.test(e)) s += "h"; if (/i$/.test(s) && /^i/.test(e)) s = s.slice(0, -1); out.add(s + e); });
    (RV_IRREG[inf] || []).forEach((f) => out.add(f));
    RV_CLITIC.forEach((c) => out.add(stem + v[2] + c));
    out.add(inf);
    return out;
  }
  const m = /^(\p{L}+?)([oaei])$/u.exec(w); if (!m || w.length < 4) return out;
  const st = m[1], last = m[2];
  // -co/-go: both plurals (amici, parchi); -io: one i (negozi)
  const add = (...e) => e.forEach((x) => { if (/^[ei]/.test(x) && /[cg]$/.test(st)) { out.add(st + "h" + x); out.add(st + x); } else out.add((/i$/.test(st) && x === "i" ? st.slice(0, -1) : st) + x); });
  if (articled) { if (last === "o") add("i"); else if (last === "a") add("e"); else if (last === "e") add("i"); }
  else if (last === "o" || last === "a") add("o", "a", "i", "e"); else if (last === "e") add("i");
  return out;
}
// one entry of the list: (tokens of a text) -> true when it uses the entry
function recycleTest(entry) {
  const t0 = rvTokens(String(entry).replace(/[?!.]+$/, "")), articled = t0.length > 1 && /^(il|lo|la|i|gli|le|l|un|uno|una)$/.test(t0[0]);
  const t = articled ? t0.slice(1) : t0; if (!t.length) return () => false;
  const first = recycleForms(t[0], articled), rest = t.slice(1);
  // a closing preposition with its article (`accanto a` -> accanto al, accanto alla)
  const PREP = { a: /^(a|ad|al|allo|alla|ai|agli|alle|all)$/, di: /^(di|d|del|dello|della|dei|degli|delle|dell)$/, da: /^(da|dal|dallo|dalla|dai|dagli|dalle|dall)$/, in: /^(in|nel|nello|nella|nei|negli|nelle|nell)$/, su: /^(su|sul|sullo|sulla|sui|sugli|sulle|sull)$/ };
  const eq = (r, x, last) => r === x || (last && PREP[r] && PREP[r].test(x || ""));
  return (toks) => toks.some((x, i) => first.has(x) && rest.every((r, j) => eq(r, toks[i + 1 + j], j === rest.length - 1)));
}
// the texts and phrases a must-recycle word may be in, with their paths
function recyclePlaces(u) {
  const out = [];
  ["dialogue", "pratica"].forEach((k) => ((u[k] || {}).lines || []).forEach((l, j) => Array.isArray(l) && out.push([k + ".lines[" + j + "]", String(l[1] || "")])));
  if (u.reading) out.push(["reading", String(u.reading.text || "")]);
  (u.realia || []).forEach((r, i) => out.push(["realia[" + i + "]", textOfHolder("realia " + i, r)]));
  (u.listen || []).forEach((m, i) => out.push(["listen[" + i + "]", String((m || {}).text || "")]));
  (u.phrases || []).forEach((p, j) => out.push(["phrases[" + j + "]", String((p || [])[0] || "")]));
  ((u.pratica || {}).phrases || []).forEach((p, j) => out.push(["pratica.phrases[" + j + "]", String((p || [])[1] || "")]));
  return out;
}
// where a unit uses a must-recycle word: the paths (empty: missing)
function recycleWhere(u, entry, places) { const test = recycleTest(entry); return (places || recyclePlaces(u)).filter(([, s]) => test(rvTokens(s))).map(([p]) => p); }
// the words of a specification's must-recycle list the unit does not use
function recycleGaps(u, md) { const places = recyclePlaces(u); return recycleList(md).filter((w) => !recycleWhere(u, w, places).length); }
module.exports = { prepTail, uniRe, uniSrc, alternativesOf, answeredWith, nounsOf, tfBalanced, practiceNeeds, practiceTargets, needLine, tfKeys, holderOf, onPoint, pointGaps, pointsOf, pointsLedger, drillSig, phraseRe, phraseTaught, evidenceProblems,
  recycleList, recycleForms, recycleWhere, recycleGaps };
if (require.main === module) main();

function main() {
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const lv = String(argv.find((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1].startsWith("--"))) || "").toLowerCase();
if (!/^(a1|a2|b1|b2)$/.test(lv)) { console.error("usage: node tools/coverage.js a1 [--file content/a1.js] [--targets FILE]"); process.exit(2); }
// default: the level's staging file while it is being rebuilt, else the level itself (A1 since the switch)
const staged = path.join(ROOT, "content", "next", lv + ".js"), file = path.resolve(opt("--file", fs.existsSync(staged) ? staged : path.join(ROOT, "content", lv + ".js"))), tfile = path.resolve(opt("--targets", path.join(ROOT, "tools", "content", "specs", lv, "targets.json")));
// the pipeline's working folder (the points ledger, the level-read files and the fix worklists), if there is one
const flow = path.resolve(opt("--flow", path.join(ROOT, "tests", "out", "content", lv + "next"))), PL = pointsLedger(path.join(flow, "points.json"));
const fail = (m) => { console.error(m); process.exit(2); };
if (!fs.existsSync(tfile)) fail("no targets file " + tfile);
const T = JSON.parse(fs.readFileSync(tfile, "utf8"));
let mod = null;
if (fs.existsSync(file)) { try { new Function("ITALIANO", fs.readFileSync(file, "utf8"))({ register: (m) => { mod = m; } }); } catch (e) { fail(file + ": " + e.message); } }
mod = mod || { units: [] };
const missing = [], warn = [];
const miss = (where, m) => missing.push(where + ": " + m);
const norm = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'").replace(/[.,!?;:"«»()[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const wc = (t) => String(t || "").trim().split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length; // a lone dash is no word
const pu = T.perUnit || {}, tot = T.totals || {};
const between = (n, r) => !Array.isArray(r) || (n >= r[0] && n <= r[1]);
const unitOf = (id) => mod.units.find((u) => u.id === id);
const sectionOf = (ref) => { const m = /^(\S+) s(\d+)$/.exec(ref || ""); const u = m && unitOf(m[1]); return u ? (u.grammar || [])[Number(m[2]) - 1] : null; };
const cells = (g) => (g && g.table ? g.table.flat().flatMap((c) => String(c).split(/\s*\/\s*/)).map((c) => c.replace(/[!?]+$/, "").trim()) : []);
const heads = new Map();
const rpFile = path.join(path.dirname(tfile), "required-phrases.json"), RP = fs.existsSync(rpFile) ? JSON.parse(fs.readFileSync(rpFile, "utf8")) : {};

for (const t of T.unitList || []) {
  const u = unitOf(t.id), at = t.id;
  if (!u) { miss(at, "not in the staged file"); continue; }
  if (t.title && u.title !== t.title) miss(at, "title " + JSON.stringify(u.title) + ", want " + JSON.stringify(t.title));
  // headwords: per field (the unit's `fields` runs), in all, and the required, kept and moved words
  const vocab = (u.vocab || []).map((v) => v[0]);
  if (t.headwords && vocab.length !== t.headwords) miss(at, vocab.length + " headwords, want " + t.headwords);
  (t.fields || []).forEach((f, i) => {
    const run = (u.fields || []).find((x) => x.en === f.name);
    if (!run) return miss(at, "no field \"" + f.name + "\" in the unit's fields");
    const n = run.to - run.from + 1;
    if (n !== f.headwords) miss(at, "field \"" + f.name + "\": " + n + " headwords, want " + f.headwords);
    const mine = vocab.slice(run.from, run.to + 1);
    [].concat(f.required || [], f.kept || [], f.fromA2 || []).forEach((w) => { if (mine.indexOf(w) < 0) miss(at, "field \"" + f.name + "\" lacks " + w); });
    void i;
  });
  vocab.forEach((w) => { const k = norm(w); if (heads.has(k)) miss(at, "headword " + w + " is also in " + heads.get(k)); else heads.set(k, at); });
  // grammar sections, exactly as specified
  const md = path.join(path.dirname(tfile), u.id + ".md"); // a section without a table in targets.json: the specification's (A2)
  const secs = require("./content/lib.js").withSpecTables(t.sections, fs.existsSync(md) ? fs.readFileSync(md, "utf8") : null);
  if ((u.grammar || []).length !== secs.length) miss(at, (u.grammar || []).length + " grammar sections, want " + secs.length);
  secs.forEach((s, i) => {
    const g = (u.grammar || [])[i]; if (!g) return;
    if (g.h !== s.h) miss(at, "section " + (i + 1) + " heading " + JSON.stringify(g.h) + ", want " + JSON.stringify(s.h));
    for (const k of ["table", "tcols", "verb", "pairs", "beyond"]) { const want = s[k] === null || s[k] === false ? undefined : s[k]; if (!same(g[k], want)) miss(at, "section " + (i + 1) + " " + k + " is not as specified"); }
    if (!g.body || !(g.examples || []).length) miss(at, "section " + (i + 1) + " has no body or examples");
  });
  if (t.qlang === "it" && u.qlang !== "it") miss(at, "questions must be in Italian (qlang \"it\")");
  if (t.dialogue && t.dialogue.cast && !same(Object.entries((u.dialogue || {}).cast || {}).sort(), Object.entries(t.dialogue.cast).sort())) miss(at, "dialogue cast is not " + JSON.stringify(t.dialogue.cast));
  if (!between(((u.dialogue || {}).lines || []).length, (pu.dialogue || {}).lines)) miss(at, "dialogue lines " + ((u.dialogue || {}).lines || []).length);
  // the transaction and its everyday texts
  if (t.pratica) {
    const p = u.pratica;
    if (!p) miss(at, "no transaction (pratica)");
    else {
      if (t.pratica.title && p.title !== t.pratica.title) miss(at, "transaction title " + JSON.stringify(p.title) + ", want " + JSON.stringify(t.pratica.title));
      if (!between(p.lines.length, (pu.pratica || {}).lines)) miss(at, "transaction lines " + p.lines.length);
      if (!between((p.phrases || []).length, (pu.pratica || {}).useful)) miss(at, "useful phrases " + (p.phrases || []).length);
    }
    const want = (t.pratica.realia || []).map((r) => r.type), got = (u.realia || []).map((r) => r.type);
    if (!same(got, want)) miss(at, "everyday texts " + JSON.stringify(got) + ", want " + JSON.stringify(want));
      }
  const mono = ((tot.monologues || {}).list || []).filter((m) => m.unit === t.id);
  if (!same((u.listen || []).map((m) => m.kind + "/" + m.voice), mono.map((m) => m.kind + "/" + m.voice))) miss(at, "monologues " + JSON.stringify((u.listen || []).map((m) => m.kind)) + ", want " + JSON.stringify(mono.map((m) => m.kind)));
  (u.listen || []).forEach((m, i) => { if (!between(wc(m.text), (tot.monologues || {}).words)) miss(at, "monologue " + (i + 1) + ": " + wc(m.text) + " words"); });
  if (t.writing1 && !u.writing) miss(at, "no writing task 1");
  if (t.writing2 && !(u.writing2 && u.writing2.kind === t.writing2)) miss(at, "no writing task 2 (" + t.writing2 + ")");
  else if (t.writing2 === "request" && !(u.writing2.model && u.writing2.prompt)) miss(at, "writing task 2 (request) without its prompt and model");
  else if (t.writing2 === "form") { const r = (u.realia || [])[u.writing2.realia]; if (!r || r.type !== "form" || !(r.fields || []).some((f) => f[1] != null)) miss(at, "writing task 2 (form): its form has no fields to fill in yet"); }
  // counts: phrases here; practice (drills, questions, true or false, tasks, order runs, forms) by practiceNeeds, the
  // one rule `practice prepare` (tools/content/next.js) also asks by
  const c = t.counts || {}, d = pu.drills || {};
  if (c.phrases && (u.phrases || []).length < c.phrases) miss(at, (u.phrases || []).length + " phrases, want " + c.phrases);
  const drills = u.drills || [];
  if (d.max && drills.length > d.max) miss(at, drills.length + " drills, at most " + d.max);
  practiceNeeds(u, t, T).forEach((n) => (n.soft ? warn.push(at + ": " + needLine(n)) : miss(at, needLine(n))));
  // the parity floor: grammar points and required phrases
  evidenceProblems(u).forEach((m) => miss(at, m));
  pointGaps(u, T, PL).forEach((g) => miss(at, "point \"" + g.point.label + "\" (s" + g.point.section + "): " + g.have + " drills, want " + g.want + (g.parts.length ? "; no drill yet on " + g.parts.join(", ") : "")));
  ((RP.units || {})[at] || []).forEach((r) => { if (!phraseTaught(u, r)) miss(at, "required phrase \"" + r.it + "\" is not a phrase or useful phrase of the unit"); });
  tfOf(u).forEach(([w, l0]) => { const l = l0.filter((x) => x[1] !== null); /* statements a reading leaves open stand beside the count */ if (l.length > tfRange(T)[1]) warn.push(at + ": " + textName(u, w) + " has " + l.length + " true-or-false statements (target " + tfRange(T) + ")"); });
}
// the level's totals
const all = mod.units;
if (tot.headwords && tot.headwords.min && heads.size < tot.headwords.min) miss("level", heads.size + " headwords, want " + tot.headwords.min);
const nFields = all.reduce((n, u) => n + (u.fields || []).length, 0);
if (tot.fields && tot.fields.min && nFields < tot.fields.min) miss("level", nFields + " lexical fields, want " + tot.fields.min);
const nSec = all.reduce((n, u) => n + (u.grammar || []).length, 0);
if (tot.sections && tot.sections.exact && nSec !== tot.sections.exact) miss("level", nSec + " grammar sections, want " + tot.sections.exact);
for (const [k, key] of [["dialogues", "dialogue"], ["transactions", "pratica"], ["readings", "reading"]]) if (tot[k] && tot[k].exact) { const n = all.filter((u) => u[key]).length; if (n !== tot[k].exact) miss("level", n + " " + k + ", want " + tot[k].exact); }
if (tot.monologues && tot.monologues.min) { const n = all.reduce((s, u) => s + (u.listen || []).length, 0); if (n < tot.monologues.min) miss("level", n + " monologues, want " + tot.monologues.min); }
if (tot.realia && tot.realia.min) { const n = all.reduce((s, u) => s + (u.realia || []).length, 0); if (n < tot.realia.min) miss("level", n + " everyday texts, want " + tot.realia.min); }
// forms: each listed verb's present (or participle) in the table of the section named
const forms = T.forms || {};
for (const [verb, ref] of Object.entries((tot.presentTables || {}).verbs || {})) {
  const g = sectionOf(ref), want = (forms.present || {})[verb] || [];
  if (!g) { miss(ref, "no section for the present of " + verb); continue; }
  want.forEach((f) => { if (cells(g).indexOf(f) < 0) miss(ref, "the present of " + verb + " lacks " + f); });
}
for (const [verb, ref] of Object.entries((tot.irregularParticiples || {}).verbs || {})) {
  const g = sectionOf(ref), want = (forms.participles || {})[verb];
  if (!g) { miss(ref, "no section for the participle of " + verb); continue; }
  if (want && !cells(g).some((c) => c === want || c.split(/\s+/).indexOf(want) >= 0)) miss(ref, "the participle " + want + " (" + verb + ") is not in its table");
}
// the parity floor's forms: each in a cell of the table of the section named, or written out in that section's body (a
// table has at most four columns, validate.js: a fourth verb's six forms go in the body as a line of their own)
const bodyHas = (g, f) => String(g.body || "").replace(/\*\*|`/g, "").split(/[^\p{L}']+/u).indexOf(f) >= 0;
(forms.parity || []).forEach((x) => { const g = sectionOf(x.ref); if (!g) return miss(x.ref, "no section for " + x.forms.join(", ")); x.forms.forEach((f) => { if (!cells(g).some((c) => c === f || c.split(/\s+/).indexOf(f) >= 0) && !bodyHas(g, f)) miss(x.ref, f + " is not in the table or the body (" + x.what + ")"); }); });
// the cast check (tools/content/cast.js on specs/<level>/cast.json): candidates are listed for the fix rounds to judge,
// so they are counted here, not as missing
const castFile = path.join(path.dirname(tfile), "cast.json");
// candidates the user deferred to the names task (<flow>/fix/deferred-names.json, `castCandidates`: by unit and quote)
// are printed as deferred, not as open work
if (fs.existsSync(castFile) && mod.units.length) { try {
  const C = require("./content/cast.js"), all = C.castCheck(mod, C.loadCast(castFile)), df = path.join(flow, "fix", "deferred-names.json");
  const key = (c) => [c.unit, String(c.quote || "").trim()].join("\u0000"), def = new Set(fs.existsSync(df) ? (JSON.parse(fs.readFileSync(df, "utf8")).castCandidates || []).map(key) : []);
  const n = all.filter((c) => !def.has(key(c))).length, d = all.length - n;
  console.log("cast check: " + n + " candidate" + (n === 1 ? "" : "s") + (d ? ", " + d + " deferred (names task: " + path.relative(ROOT, df) + ")" : "") + " (node tools/content/run.js cast --level " + lv + " --file ...)");
} catch (e) { warn.push("cast check failed: " + e.message); } }
// the level read (<flow>/levelread: part*, fixcheck*): every finding whose quoted text is still in the staged file; one
// that no live fix item answers for and no decision closes is missing (tools/content/fix.js sweep)
if (fs.existsSync(path.join(flow, "levelread")) && mod.units.length) {
  try { const FX = require("./content/fix.js"), sw = FX.sweepOf(mod, path.join(flow, "levelread"), path.join(flow, "fix")), pr = sw.filter((x) => x.present), un = sw.filter(FX.unanswered);
    console.log("level read: " + sw.length + " findings, " + pr.length + " still quoted in the staged file (" + pr.filter((x) => x.closed).length + " closed by a decision, " + (pr.length - pr.filter((x) => x.closed).length - un.length) + " with a live fix item, " + un.length + " with none)");
    un.forEach((x) => miss(x.unit, "level-read finding " + x.key + " (" + x.severity + ") is still quoted in the file and no fix item answers for it: " + x.where.map((w) => w.at.join(",")).join("; ")));
  } catch (e) { warn.push("level-read sweep failed: " + e.message); } }
// the grammar checklist: every line's section is there
(T.checklist || []).forEach((c) => { const u = unitOf(c.unit); if (!u || !(u.grammar || [])[c.section - 1]) miss("checklist", c.area + " / " + c.item + ": " + c.unit + " s" + c.section + " missing"); });

console.log(path.relative(process.cwd(), file) + ": " + all.length + " of " + (T.unitList || []).length + " units staged");
warn.forEach((w) => console.log("  ! " + w));
missing.forEach((m) => console.log("  ✗ " + m));
console.log(missing.length ? "coverage: " + missing.length + " missing" : "coverage: OK");
process.exit(missing.length ? 1 : 0);
}
