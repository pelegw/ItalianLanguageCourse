/* The cast check of a rebuilt level: every sentence of a staged level that names a cast member (or is spoken by one, in
   the first person) together with a city, job, nationality, age or relation that the cast facts
   (tools/content/specs/<level>/cast.json) contradict, and reserved names used for someone else. Heuristic: it lists
   candidates, each with the rule that fired, for a writer or reviewer to judge; it never changes anything.

     node tools/content/cast.js [content/next/a1.js] [tools/content/specs/a1/cast.json]     (a report)
     run.js cast --level a1 --file content/next/a1.js                                        (the pipeline's step)

   A fact is read clause by clause (a sentence cut at , ; : and before e / ma / però): a clause belongs to the cast member
   it names, else to the last one named earlier in the sentence; a clause with no name but a first-person verb belongs to
   the speaker of a dialogue line. Negated clauses ("non", "not") and first or second person questions are left out. */
"use strict";
const fs = require("node:fs"), path = require("node:path");
const L = require("./lib.js");

// The cast sheet. Its `spare` table (the spare names, `free`, with the one nationality and city each keeps through the level,
// taken from each name's first use by `spareTable`; owner's decision (o), 2026-12-11) joins `people` for the check: a spare
// name said to be from elsewhere is a clash.
function loadCast(file) {
  const c = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!c || typeof c.people !== "object") throw new Error(file + ": no people");
  return withSpare(c);
}
function withSpare(c) {
  Object.entries(c.spare || {}).forEach(([who, f]) => { if (!c.people[who]) Object.defineProperty(c.people, who, { value: Object.assign({ spare: true }, f.facts || {}), enumerable: false }); });
  return c;
}

/* ------------------------------------------------------------ vocabulary of the matchers */
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// nationality stems (Italian) and their English
const NAT_IT = ["italian", "ingles", "american", "spagnol", "frances", "tedesc", "portoghes", "olandes", "svizzer", "russ", "cines", "giappones", "brasilian", "argentin", "messican", "canades", "australian", "irlandes", "scozzes", "grec", "polacc", "austriac", "belg", "svedes", "egizian", "marocchin", "indian", "britannic"];
const NAT_RE = new RegExp("^(" + NAT_IT.join("|") + ")(o|a|i|e|he|hi)?$");
const NAT_EN = ["Italian", "English", "American", "Spanish", "French", "German", "Portuguese", "Dutch", "Swiss", "Russian", "Chinese", "Japanese", "Brazilian", "Argentinian", "Mexican", "Canadian", "Australian", "Irish", "Scottish", "Greek", "Polish", "Austrian", "Belgian", "Swedish", "British"];
// job nouns (both genders; the course's a1-04 vocabulary and the cast's jobs)
const JOBS = ("studente studentessa studenti insegnante insegnanti maestro maestra professore professoressa infermiere infermiera impiegato impiegata ingegnere barista cameriere cameriera " +
  "dottore dottoressa medico dentista direttore direttrice segretario segretaria commesso commessa cuoco cuoca operaio operaia architetto avvocato avvocata casalinga " +
  "pensionato pensionata programmatore programmatrice giornalista musicista cantante attore attrice scrittore scrittrice modello modella poliziotto poliziotta giardiniere giardiniera " +
  "gelataio gelataia farmacista receptionist proprietario proprietaria commercialista idraulico elettricista autista pilota").split(" ");
const JOB_EN = ["student", "teacher", "primary-school teacher", "professor", "nurse", "office worker", "clerk", "engineer", "barista", "barman", "waiter", "waitress", "doctor", "dentist", "director", "manager", "secretary", "shop assistant", "cook", "chef", "factory worker", "architect", "lawyer", "housewife", "journalist", "musician", "singer", "actor", "actress", "writer", "model", "police officer", "gardener", "programmer", "pharmacist", "receptionist", "driver", "pilot"];
// a job and its other-gender form count as the same job
const jobKey = (w) => w.toLowerCase().replace(/(essa|ssa)$/, "").replace(/trice$/, "tore").replace(/(a|o|e|i)$/, "");
// relation nouns, by group
const REL = { fratello: "sib", sorella: "sib", fratelli: "sib", sorelle: "sib", marito: "spouse", moglie: "spouse", padre: "parent", madre: "parent", "papà": "parent", mamma: "parent", genitori: "parent",
  figlio: "child", figlia: "child", figli: "child", amico: "friend", amica: "friend", amici: "friend", amiche: "friend", ragazzo: "partner", ragazza: "partner", fidanzato: "partner", fidanzata: "partner",
  cugino: "cousin", cugina: "cousin", zio: "uncle", zia: "uncle", nonno: "grand", nonna: "grand", nipote: "nephew", cognato: "inlaw", cognata: "inlaw", collega: "colleague", compagno: "classmate", compagna: "classmate" };
const REL_EN = { brother: "sib", sister: "sib", husband: "spouse", wife: "spouse", father: "parent", mother: "parent", dad: "parent", mum: "parent", mom: "parent", son: "child", daughter: "child",
  friend: "friend", boyfriend: "partner", girlfriend: "partner", fiancé: "partner", fiancée: "partner", cousin: "cousin", uncle: "uncle", aunt: "uncle", grandfather: "grand", grandmother: "grand", nephew: "nephew", niece: "nephew" };
const FAMILY = new Set(["sib", "spouse", "parent", "child", "partner", "cousin", "uncle", "grand", "nephew", "inlaw"]);
// numbers 1-99 in words
const UNITS = ["", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove"];
const TENS = { venti: 20, trenta: 30, quaranta: 40, cinquanta: 50, sessanta: 60, settanta: 70, ottanta: 80, novanta: 90 };
function numWord(w) {
  w = String(w).toLowerCase().replace(/'/g, "");
  if (/^\d+$/.test(w)) return Number(w);
  const u = UNITS.indexOf(w); if (u > 0) return u;
  for (const [t, n] of Object.entries(TENS)) {
    const stem = t.slice(0, -1);
    if (w === t) return n;
    for (const head of [t, stem]) if (w.startsWith(head)) { const r = w.slice(head.length), k = r === "tré" ? 3 : UNITS.indexOf(r); if (k > 0 && k < 10) return n + k; }
  }
  return null;
}

/* ------------------------------------------------------------ people and names */
function prepare(cast) {
  if (cast._p) return cast._p;
  const people = cast.people, names = []; // [{ re, who }] longest alias first
  for (const who of Object.getOwnPropertyNames(people)) for (const a of uniq([who].concat(people[who].aliases || []))) names.push({ a, who });
  if (false) for (const [who, p] of Object.entries(people)) for (const a of uniq([who].concat(p.aliases || []))) names.push({ a, who });
  names.sort((x, y) => y.a.length - x.a.length);
  const cities = (cast.cities || []).concat(cast.countries || []), citiesEn = cast.citiesEn || {};
  const relOf = (who) => { const out = {}; for (const [k, list] of Object.entries((people[who] || {}).relations || {})) { const g = REL[k] || REL_EN[k]; if (g) (out[g] = out[g] || new Set()); if (g) list.forEach((x) => out[g].add(x)); } return out; };
  const P = { people, names, cities, citiesEn, relOf };
  Object.defineProperty(cast, "_p", { value: P, enumerable: false });
  return P;
}
const uniq = (a) => [...new Set(a)];
// the cast members a text names, with the place each starts (the trattoria "Da Anna" and "signora Rossi"'s class do not name Anna)
function namesIn(P, text) {
  let t = String(text || "").replace(/\b(Da|da) Anna\b/g, "Da ____"), out = [];
  for (const { a, who } of P.names) {
    const re = new RegExp("(^|[^\\p{L}])(" + esc(a) + ")(?![\\p{L}])", "gu");
    let m; while ((m = re.exec(t))) { const at = m.index + m[1].length; out.push({ who, at, end: at + a.length }); t = t.slice(0, at) + "_".repeat(a.length) + t.slice(at + a.length); }
  }
  return out.sort((x, y) => x.at - y.at);
}

/* ------------------------------------------------------------ the facts of a clause */
// clauses with their start offset: cut at , ; : ( ) and before " e ", " ma ", " però ", " and ", " but "
function clauses(s) {
  const out = []; let last = 0;
  const re = /[,;:()]|\s(?=(?:e|ed|ma|però|and|but)\s)/g; let m;
  while ((m = re.exec(s))) { out.push({ t: s.slice(last, m.index), at: last }); last = m.index + m[0].length; }
  out.push({ t: s.slice(last), at: last });
  return out.filter((c) => c.t.trim());
}
const NEG_IT = /\b(non|né|neanche|nemmeno|mai)\b/i, NEG_EN = /n't\b|\b(not|never|no longer)\b/i;
// facts stated in an Italian clause: [{ kind, value, person: "self" | <subject> }]
function factsIt(P, c) {
  const t = " " + c + " ", f = [];
  const city = (w) => P.cities.indexOf(w) >= 0;
  // a clause that is only "di <city>" after a clause about someone ("Sara è italiana, di Roma")
  { const m = /^\s*(?:e\s+)?di\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)\s*[.!?]?\s*$/u.exec(c); if (m && city(m[1])) f.push({ kind: "from", value: m[1] }); }
  for (const m of t.matchAll(/\b(?:nato|nata|nati|nate)\s+in\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "from", value: m[1] });
  for (const m of t.matchAll(/\b(?:studia|studio|studi|studiano|studiamo|studiate)\s+(?:l')?(\p{Ll}+)\b/gu)) { const w = m[1].toLowerCase(); if (/^(italiano|inglese|spagnolo|francese|tedesco|medicina|cinese|russo|portoghese|giapponese|arabo|economia|legge|lettere|architettura)$/.test(w)) f.push({ kind: "studies", value: w }); }
  for (const m of t.matchAll(/(?<!\b(?:un|il|del|nel|al|mio|tuo|suo|nuovo|di)\s)\b(?:lavora|lavoro|lavori|lavorano|lavoriamo)\s+(?:in|al|all'|nell'|nel|nella|a|alla|da|in un|in una|in questo|in questa)\s*(?:un|una|un')?\s*(\p{L}+)/gu)) { const w = m[1].toLowerCase(); if (/^(bar|caffè|caffetteria|ufficio|ospedale|scuola|banca|negozio|ristorante|farmacia|biblioteca|albergo|hotel|supermercato|fabbrica|museo|libreria|trattoria|palestra|università|stazione|posta)$/.test(w)) f.push({ kind: "work", value: w }); }
  for (const m of t.matchAll(/\b(?:università|ospedale)\s+di\s+(\p{Lu}[\p{L}]+)/gu)) if (city(m[1])) f.push({ kind: "lives", value: m[1] });
  for (const m of t.matchAll(/\b(?:va|vanno|vado|vai|andiamo|torna|tornano|arriva|arrivano)\s+a\s+(\p{Lu}[\p{L}]+)/gu)) if (city(m[1])) f.push({ kind: "goes", value: m[1] });
  for (const m of t.matchAll(/\b(?:è|sono|sei|siamo|siete|vengo|viene|vieni|vengono|veniamo)\s+(?:di|da)\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "from", value: m[1] });
  for (const m of t.matchAll(/\b(?:nato|nata|nati|nate)\s+a\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "from", value: m[1] });
  for (const m of t.matchAll(/\b(?:abito|abiti|abita|abitiamo|abitate|abitano|vivo|vivi|vive|viviamo|vivete|vivono)\s+(?:a|ad)\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "lives", value: m[1] });
  for (const m of t.matchAll(/\b(?:è|sono|sei|siamo|siete)\s+(?:(?:molto|un po'|anche|proprio)\s+)?(\p{Ll}+)\b/gu)) { const w = m[1].toLowerCase(), s = (NAT_RE.exec(w) || [])[1]; if (s) f.push({ kind: "nat", value: s, word: w }); }
  for (const m of t.matchAll(/\b(?:è|sono|sei|siamo|siete|fa|faccio|fai|fanno|lavora come|lavoro come|lavori come|lavorano come)\s+(?:il|la|lo|l'|un|una|un'|uno)?\s*(\p{Ll}+)\b/gu)) { const w = m[1].toLowerCase(); if (JOBS.indexOf(w) >= 0) f.push({ kind: "job", value: w }); }
  for (const m of t.matchAll(/\b(?:ha|ho|hai|hanno)\s+(\S+)\s+anni\b/gu)) { const n = numWord(m[1].replace(/[^\p{L}\d']/gu, "")); if (n) f.push({ kind: "age", value: n }); }
  for (const m of t.matchAll(/\b(?:sono|è)\s+(?:nella|in)\s+classe\s+(A1|A2)\b|\b(?:nella|della)\s+classe\s+(A1)\b|\bcorso\s+(A1)\b/g)) f.push({ kind: "class", value: "A1" });
  return f;
}
function factsEn(P, c) {
  const t = " " + c + " ", f = [];
  const city = (w) => P.cities.indexOf(w) >= 0 || P.citiesEn[w];
  const it = (w) => P.citiesEn[w] || w;
  for (const m of t.matchAll(/\b(?:is|am|are|'m|comes?|come)\s+from\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "from", value: it(m[1]) });
  for (const m of t.matchAll(/\bborn in\s+(\p{Lu}[\p{L}]+)/gu)) if (city(m[1])) f.push({ kind: "from", value: it(m[1]) });
  for (const m of t.matchAll(/\b(?:lives?|live)\s+in\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "lives", value: it(m[1]) });
  for (const m of t.matchAll(/\b(?:is|am|are|'m)\s+(?:(?:very|a bit)\s+)?(\p{Lu}[\p{L}]+)\b/gu)) if (NAT_EN.indexOf(m[1]) >= 0) f.push({ kind: "natEn", value: m[1] });
  for (const m of t.matchAll(/\b(?:is|am|are|'m|works as)\s+(?:a|an)\s+((?:\p{Ll}+-)?\p{Ll}+(?:\s\p{Ll}+)?)/gu)) { const w = m[1].toLowerCase(), hit = JOB_EN.filter((j) => w === j || w.split(" ")[0] === j || w === j.split(" ")[0]).sort((a, b) => b.length - a.length)[0]; if (hit) f.push({ kind: "jobEn", value: hit }); }
  for (const m of t.matchAll(/(?:\p{Lu}[\p{L}]+|\b[Hh]e|\b[Ss]he|\bI)\s+(?:is|am|'m)\s+(\d+|\p{Ll}+(?:-\p{Ll}+)?)\s*(?:years old|\.|,|!|$)/gu)) { const n = EN_NUM(m[1]); if (n) f.push({ kind: "age", value: n }); }
  return f;
}
const EN_U = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"], EN_T = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
function EN_NUM(w) { if (/^\d+$/.test(w)) { const n = Number(w); return n > 0 && n < 100 ? n : null; } const [a, b] = String(w).toLowerCase().split("-"); if (EN_U.indexOf(a) > 0 && !b) return EN_U.indexOf(a); if (EN_T[a]) return EN_T[a] + (b ? Math.max(0, EN_U.indexOf(b)) : 0); return null; }

// does a fact conflict with a person's facts? a reason or null
function conflict(P, who, x) {
  const p = P.people[who]; if (!p) return null;
  const has = (list, v) => (list || []).some((y) => y.toLowerCase() === String(v).toLowerCase());
  if (x.kind === "from" && p.from && !has(p.from, x.value)) return who + " is from " + p.from[0] + ", not " + x.value;
  if (x.kind === "lives" && p.lives && !has(p.lives, x.value)) return who + " lives in " + p.lives.join(" / ") + ", not " + x.value;
  if (x.kind === "nat" && p.nationality && p.nationality.indexOf(x.value) < 0) return who + " is " + p.nationality[0] + "-, not " + x.word;
  if (x.kind === "natEn" && p.nationalityEn && p.nationalityEn.indexOf(x.value) < 0) return who + " is " + p.nationalityEn[0] + ", not " + x.value;
  if (x.kind === "job" && p.job && !p.job.some((j) => jobKey(j) === jobKey(x.value))) return who + " is " + p.job.join(" / ") + ", not " + x.value;
  if (x.kind === "jobEn" && p.jobEn && !p.jobEn.some((j) => j === x.value || j.split(" ").pop() === x.value.split(" ").pop())) return who + " is " + p.jobEn.join(" / ") + ", not " + x.value;
  if (x.kind === "age" && p.ages && p.ages.indexOf(x.value) < 0) return who + " is " + p.ages.join(" or ") + ", not " + x.value;
  if (x.kind === "studies" && p.studies && !has(p.studies, x.value)) return who + " studies " + (p.studies.join(" / ") || "nothing named") + ", not " + x.value;
  if (x.kind === "work" && p.work && !has(p.work, x.value)) return p.work.length ? who + " works in " + p.work.join(" / ") + ", not in a " + x.value : who + " does not work (in Italy), but works in a " + x.value + " here";
  if (x.kind === "goes" && p.lives && p.lives.length === 1 && has(p.lives, x.value) && !has(p.from || [], x.value)) return who + " lives in " + x.value + " already: going there";
  if (x.kind === "class" && p.class !== "A1") return who + " is not in the A1 class" + (p.class ? " (" + p.class + ")" : "");
  return null;
}
const RULE = { from: "a: city of origin", lives: "a: city where they live", nat: "c: nationality", natEn: "g/c: nationality (English)", job: "b: job or studies", jobEn: "g/b: job (English)", age: "e: age", class: "f: class membership", studies: "b: what they study", work: "b: workplace", goes: "a: travels to the city they live in" };

// relations: "X, il/la REL di Y", "X è il/la REL di Y", "il/la REL di Y (si chiama) X", "mio/mia REL X" (speaker),
// "Y's REL X" / "X, Y's REL" (English)
function relationsIn(P, s, speaker, lang) {
  const out = [], N = namesIn(P, s);
  const after = (pos) => N.find((n) => n.at >= pos), before = (pos) => N.filter((n) => n.end <= pos).pop();
  if (lang === "it") {
    for (const m of s.matchAll(/\b(?:il|la|lo|l'|i|le|gli|suo|sua|un|una|un')\s*(\p{Ll}+)\s+(?:di|del|della)\s+(\p{Lu}[\p{L}]+)/gu)) {
      const g = REL[m[1].toLowerCase()]; if (!g) continue;
      const y = N.find((n) => n.at === m.index + m[0].length - m[2].length); if (!y) continue;
      const clauseHead = s.slice(Math.max(0, s.lastIndexOf(".", m.index)), m.index), xs = N.filter((n) => n.end <= m.index && n.who !== y.who && n.at >= s.lastIndexOf(".", m.index));
      let x = xs.pop(); if (!x) { const a = after(m.index + m[0].length); if (a && /^\s*(?:,|si chiama|è|:)\s*$/u.test(s.slice(m.index + m[0].length, a.at))) x = a; }
      if (!x || /\bnon\b/.test(clauseHead)) continue;
      out.push({ x: x.who, rel: m[1].toLowerCase(), g, y: y.who, how: "il/la " + m[1] + " di " + y.who });
    }
    if (speaker) for (const m of s.matchAll(/\b(?:mio|mia|miei|mie)\s+(\p{Ll}+)\s*,?\s*(\p{Lu}[\p{L}]+)/gu)) {
      const g = REL[m[1].toLowerCase()]; const x = N.find((n) => n.at === m.index + m[0].length - m[2].length); if (g && x) out.push({ x: x.who, rel: m[1].toLowerCase(), g, y: speaker, how: "mio/mia " + m[1] + " (said by " + speaker + ")" });
    }
  } else {
    for (const m of s.matchAll(/(\p{Lu}[\p{L}]+)'s\s+(?:(?:younger|older|little|big|best)\s+)?(\p{Ll}+)/gu)) {
      const g = REL_EN[m[2].toLowerCase()]; if (!g) continue;
      const y = N.find((n) => n.at === m.index); if (!y) continue;
      const ap = after(m.index + m[0].length), bp = before(m.index);
      const x = ap && /^\s*,?\s*$/.test(s.slice(m.index + m[0].length, ap.at)) ? ap : bp && /^\s*(?:,|is|,\s*)\s*$/.test(s.slice(bp.end, m.index)) ? bp : null;
      if (x && x.who !== y.who) out.push({ x: x.who, rel: m[2].toLowerCase(), g, y: y.who, how: y.who + "'s " + m[2] });
    }
  }
  return out;
}
function relConflict(P, r) {
  const ofY = P.relOf(r.y), ofX = P.relOf(r.x), listed = ofY[r.g] && ofY[r.g].has(r.x), back = ofX[r.g] && ofX[r.g].has(r.y);
  if (listed || back) return null;
  const known = Object.entries(ofY).filter(([g, set]) => set.has(r.x) && FAMILY.has(g)).map(([g]) => g).concat(((P.people[r.y] || {}).notRelated || []).indexOf(r.x) >= 0 ? ["not related"] : []);
  if (r.g === "friend") return known.length ? r.x + " is " + r.y + "'s " + known.join("/") + ", not a friend" : null;
  if (FAMILY.has(r.g)) return r.x + " is not " + r.y + "'s " + r.rel + (known.length ? " (" + known.join("/") + ")" : "");
  return null;
}

/* ------------------------------------------------------------ the sentences of a unit, with their paths */
function realiaText(x) { // validate.js's realiaText (one definition would mean loading validate.js; kept the same)
  return [x.title].concat(x.head || [], (x.rows || []).map((r) => (Array.isArray(r) ? r.join(" ") : "")), x.lines || [], (x.fields || []).map((f) => (Array.isArray(f) ? f[0] + (f[1] != null ? ": " + f[1] : "") : "")), x.source ? [x.source] : []).filter(Boolean).join("\n");
}
// [{ path, it, en, speaker }]
function unitTexts(u) {
  const out = [], put = (path, it, en, speaker) => out.push({ path, it: it || "", en: en || "", speaker: speaker || null });
  (u.vocab || []).forEach((v, i) => put("vocab[" + i + "]", v[2], v[3]));
  (u.phrases || []).forEach((p, i) => put("phrases[" + i + "]", p[0], p[1]));
  (u.grammar || []).forEach((g, gi) => { (g.examples || []).forEach((e, j) => put("grammar[" + gi + "].examples[" + j + "]", e[0], e[1])); });
  for (const k of ["dialogue", "pratica"]) {
    const d = u[k]; if (!d) continue;
    put(k + ".setting", "", d.setting);
    (d.lines || []).forEach((l, j) => put(k + ".lines[" + j + "]", l[1], l[2], l[0]));
    if (k === "pratica") (d.phrases || []).forEach((p, j) => put("pratica.phrases[" + j + "]", p[1], p[2], d.learner));
  }
  if (u.reading) put("reading.text", u.reading.text, u.reading.en);
  (u.realia || []).forEach((r, i) => put("realia[" + i + "]", realiaText(r), r.en));
  (u.listen || []).forEach((m, i) => put("listen[" + i + "].text", m.text, m.en));
  (u.drills || []).forEach((d, i) => put("drills[" + i + "]", L.fill(d.q, d.a), d.en));
  (u.tasks || []).forEach((t, i) => {
    if (t.t === "match") put("tasks[" + i + "]", (t.pairs || []).map((p) => p.join(" ")).join("\n"));
    else if (t.t === "sort") put("tasks[" + i + "]", (t.items || []).map((y) => y[0]).join("\n"));
    else if (t.t === "passage") put("tasks[" + i + "]", (t.gaps || []).reduce((s, g) => s.replace("___", g.a), t.text || ""), t.en);
    else if (t.t === "transform") put("tasks[" + i + "]", t.a, t.en);
  });
  const holders = [["dialogue", u.dialogue], ["pratica", u.pratica], ["reading", u.reading]].concat((u.realia || []).map((r, i) => ["realia[" + i + "]", r]), (u.listen || []).map((m, i) => ["listen[" + i + "]", m]));
  holders.forEach(([k, h]) => {
    if (!h) return;
    (h.tf || []).forEach((t, j) => { if (t[1] === true) put(k + ".tf[" + j + "]", t[0], t[2]); }); // a statement keyed false is meant to be false
    (h.questions || []).forEach((q, j) => { const right = (q.options || [])[q.a] || ""; const it = u.qlang === "it" || /[àèìòù]|\b(?:il|la|che|di|è)\b/.test(q.q); put(k + ".questions[" + j + "]", it ? q.q + " " + right : "", it ? q.en || "" : q.q + " " + right); });
  });
  for (const k of ["writing", "writing2", "speaking"]) if (u[k] && u[k].model) put(k + ".model", u[k].model, "");
  if (u.roleplay && u.roleplay.starter) put("roleplay.starter", u.roleplay.starter, "");
  return out;
}

/* ------------------------------------------------------------ the check */
const FIRST_IT = /\b(sono|abito|vivo|vengo|ho|faccio|lavoro|mi chiamo)\b/i;
function checkSentence(P, s, lang, speaker, cast, collect) {
  const found = [], N = namesIn(P, s), isQ = /\?\s*$/.test(s);
  let subj = null;
  for (const c of clauses(s)) {
    const inC = N.filter((n) => n.at >= c.at && n.at < c.at + c.t.length);
    // the subject: the first name in the clause (not after "di", "con", "a", "per", "and", "with", "to", "of": an object)
    const own = inC.filter((n) => !/\b(?:di|del|della|con|a|ad|per|da|and|with|to|of|for)\s*$/i.test(s.slice(c.at, n.at)) && !/'s\s*$/.test(s.slice(n.end, n.end + 3) ? "" : ""));
    if (own.length) subj = own.map((n) => n.who);
    const neg = (lang === "it" ? NEG_IT : NEG_EN).test(c.t);
    if (neg) continue;
    // a clause about a relative ("la famiglia di Giulia abita a Napoli", "il fratello di Tom") is not about the named one
    const REL_IT = /\b(?:famiglia|genitori|padre|madre|papà|mamma|fratell[oi]|sorell[ae]|figli[oae]?|nonn[oa]|zi[oa]|marito|moglie|amic[oaie]|ragazz[oa]|fidanzat[oa]|cugin[oa]|parenti|nipote|cognat[oa])\b/i;
    const REL_EN_RE = /\b(?:family|parents|father|mother|brother|sister|son|daughter|grandmother|grandfather|husband|wife|friend|boyfriend|girlfriend|cousin|nephew|niece)\b/i;
    if (lang === "en" && /'s\s+(?:\p{Ll}+\s+)?(?:family|parents|father|mother|brother|sister|son|daughter|grandmother|grandfather|husband|wife|friends?|boyfriend|girlfriend|cousin|nephew|niece|dog|cat|house|flat|room|teacher)\b/iu.test(c.t)) { subj = null; continue; }
    if ((lang === "it" ? REL_IT : REL_EN_RE).test(c.t.slice(0, Math.max(0, ((own[0] || { at: c.at + c.t.length }).at) - c.at))) || (!own.length && (lang === "it" ? REL_IT : REL_EN_RE).test(c.t))) { subj = null; continue; }
    const facts = lang === "it" ? factsIt(P, c.t) : factsEn(P, c.t);
    if (!facts.length) continue;
    let who = own.length ? own.map((n) => n.who) : inC.length ? [inC[0].who] : subj;
    // first person in a dialogue line: the speaker (unless the clause names someone)
    if (!inC.length && speaker && P.people[speaker] && (lang === "it" ? FIRST_IT.test(c.t) && !/\b(?:è|ha|abita|vive|viene|lavora|fa)\b/.test(c.t) : /\b(I|I'm|my)\b/.test(c.t))) { if (isQ) continue; who = [speaker]; }
    if (!who) continue;
    for (const w of uniq(who)) for (const x of facts) { if (collect) collect(w, x); const why = conflict(P, w, x); if (why) found.push({ person: w, rule: RULE[x.kind] + " (heuristic)", detail: why }); }
  }
  if (lang === "it") for (const m of s.matchAll(/\b(?:il|la|suo|sua)\s+(ragazz[oa]|fidanzat[oa]|marito|moglie)\s+di\s+(\p{Lu}[\p{L}]+)/gu)) { const y = (namesIn(P, m[2])[0] || {}).who; if (y && P.people[y] && P.people[y].partner === false && !/\bnon\b/.test(s)) found.push({ person: y, rule: "d: relation (" + m[1] + " di " + y + ") (heuristic)", detail: y + " has no " + m[1] + " in the story" }); }
  if (lang === "en") for (const m of s.matchAll(/(\p{Lu}[\p{L}]+)'s\s+(boyfriend|girlfriend|husband|wife|fiancée?)\b/gu)) { const y = (namesIn(P, m[1])[0] || {}).who; if (y && P.people[y] && P.people[y].partner === false && !NEG_EN.test(s)) found.push({ person: y, rule: "g/d: relation (" + y + "'s " + m[2] + ") (heuristic)", detail: y + " has no " + m[2] + " in the story" }); }
  for (const m of s.matchAll(/\b(?:[Ss]ignora|[Ss]ignor|[Ss]ignore|[Ss]ig\.(?:ra)?|[Pp]rofessor(?:e|essa)?|[Dd]ott\.(?:ssa)?|[Dd]ottor(?:e|essa)?|Mr\.?|Mrs\.?|Ms\.?)\s+(\p{Lu}[\p{L}]+)/gu)) {
    const owners = (cast.surnames || {})[m[1]]; if (!owners) continue;
    if ((P.names.find((n) => n.a === m[0]) || null)) continue; // an alias the cast sheet gives (signora Walker, signora Smith)
    const fem = /ra\b|essa\b|ssa\b|Mrs|Ms/.test(m[0]);
    if (!owners.some((o) => (P.people[o].sex === "f") === fem)) found.push({ person: owners.join("/"), rule: "f: a cast surname for someone else (heuristic)", detail: m[0] + ": " + m[1] + " is the surname of " + owners.join(" and ") });
  }
  { const v = /^\s*(?:Ciao,?\s+|Senti,?\s+|Scusa,?\s+)?(\p{Lu}[\p{L}]+)\s*[,!]/u.exec(s); const w = v && (namesIn(P, v[1])[0] || {}).who; if (lang === "it" && w && P.people[w] && P.people[w].silent) found.push({ person: w, rule: "h: a person who speaks no Italian is addressed in Italian (heuristic)", detail: P.people[w].notes || "" }); }
  for (const r of relationsIn(P, s, speaker && P.people[speaker] ? speaker : null, lang)) { const why = relConflict(P, r); if (why) found.push({ person: r.x, rule: (lang === "en" ? "g/d" : "d") + ": relation (" + r.how + ") (heuristic)", detail: why }); }
  return found;
}
function castCheck(mod, cast, opts) {
  opts = opts || {};
  const P = prepare(cast), out = [], seen = new Set();
  for (const u of mod.units || []) {
    if (opts.units && opts.units.indexOf(u.id) < 0) continue;
    // speakers who never speak in a text
    for (const k of ["dialogue", "pratica"]) ((u[k] || {}).lines || []).forEach((l, j) => { const p = P.people[l[0]]; if (p && p.silent) out.push({ unit: u.id, path: k + ".lines[" + j + "]", quote: l[1], person: l[0], rule: "h: a person who never speaks in a text speaks", detail: (p.notes || "") }); });
    for (const x of unitTexts(u)) {
      const speaker0 = x.speaker && P.people[x.speaker] ? x.speaker : null;
      for (const [lang, text] of [["it", x.it], ["en", x.en]]) {
        if (!text) continue;
        let speaker = speaker0;
        for (const s of L.sentencesOf(text)) {
          // "Sono Tom." / "Mi chiamo Giulia." / "I'm Tom." in an item that is not a dialogue line names its speaker
          const intro = !speaker0 && /^(?:(?:Ciao|Salve|Buongiorno)[,!]?\s*)?(?:[Ii]o\s+)?(?:[Ss]ono|[Mm]i chiamo|I'm|I am|My name is)\s+(\p{Lu}[\p{L}]+)\s*[.!,]/u.exec(s);
          if (intro && namesIn(P, intro[1]).length) speaker = namesIn(P, intro[1])[0].who;
          for (const f of checkSentence(P, s, lang, speaker, cast)) {
          const key = u.id + "|" + x.path + "|" + f.person + "|" + f.detail;
          if (seen.has(key)) continue; seen.add(key);
          out.push(Object.assign({ unit: u.id, path: x.path, quote: s }, f));
          }
        }
      }
    }
  }
  return out;
}
// the spare names' facts from their first use, unit by unit in order: { name: { facts: { from, lives, nationality,
// nationalityEn }, first: { kind: "a1-03 drills[4]" } } }. A name the sheet already lists among `people` is left out.
const SPARE_KIND = { from: "from", lives: "lives", nat: "nationality", natEn: "nationalityEn" };
function spareTable(mod, cast) {
  const names = (cast.free || []).filter((n) => !Object.prototype.hasOwnProperty.call(cast.people, n));
  const c2 = JSON.parse(JSON.stringify(Object.assign({}, cast, { spare: {} }))); names.forEach((n) => { c2.people[n] = {}; });
  const P = prepare(c2), out = {};
  for (const u of mod.units || []) for (const x of unitTexts(u)) {
    const speaker0 = x.speaker && P.people[x.speaker] ? x.speaker : null;
    for (const [lang, text] of [["it", x.it], ["en", x.en]]) {
      if (!text) continue;
      for (const s of L.sentencesOf(text)) checkSentence(P, s, lang, speaker0, c2, (w, f) => {
        const k = SPARE_KIND[f.kind]; if (!k || names.indexOf(w) < 0) return;
        const e = (out[w] = out[w] || { facts: {}, first: {} }); if (e.facts[k]) return;
        e.facts[k] = [f.value]; e.first[k] = u.id + " " + x.path + ": " + s;
      });
    }
  }
  return out;
}
function castCandidatesByUnit(mod, cast, opts) {
  const by = {}; castCheck(mod, cast, opts).forEach((c) => { (by[c.unit] = by[c.unit] || []).push(c); });
  return by;
}
module.exports = { loadCast, withSpare, spareTable, castCheck, castCandidatesByUnit, _internals: { namesIn, factsIt, factsEn, clauses, numWord, relationsIn, conflict, unitTexts } };

if (require.main === module) {
  const ROOT = path.join(__dirname, "..", "..");
  const file = path.resolve(process.argv[2] || path.join(ROOT, "content", "next", "a1.js")), cf = path.resolve(process.argv[3] || path.join(ROOT, "tools", "content", "specs", "a1", "cast.json"));
  const mod = L.loadFile(file), cast = loadCast(cf), all = castCheck(mod, cast), by = {}, rules = {};
  all.forEach((c) => { by[c.unit] = (by[c.unit] || 0) + 1; const r = c.rule.split(":")[0]; rules[r] = (rules[r] || 0) + 1; });
  console.log("cast candidates: " + all.length);
  console.log("by unit: " + Object.entries(by).map(([k, v]) => k + " " + v).join(", "));
  console.log("by rule: " + Object.entries(rules).map(([k, v]) => k + " " + v).join(", "));
  all.slice(0, Number(process.env.CAST_SHOW || 40)).forEach((c) => console.log("- " + c.unit + " " + c.path + " [" + c.rule + "] " + c.detail + "\n    " + c.quote));
}
