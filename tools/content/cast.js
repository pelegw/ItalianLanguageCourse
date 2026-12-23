/* The cast check of a rebuilt level: every sentence of a staged level that names a cast member (or is spoken by one, in
   the first person) together with a city, job, nationality, age or relation that the cast facts
   (tools/content/specs/<level>/cast.json) contradict, and reserved names used for someone else. Heuristic: it lists
   candidates, each with the rule that fired, for a writer or reviewer to judge; it never changes anything.

     node tools/content/cast.js [--level a2] [content/a2.js] [tools/content/specs/a2/cast.json]   (a report; the level is the
         file's, else --level, else a1; the defaults are content/<level>.js and tools/content/specs/<level>/cast.json)
     run.js cast --level a2 --file content/next/a2.js                                        (the pipeline's step, on a staged level)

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
  // the spare names' identities (authoritative once written: `identities`, decision of 2026-12-11) win over the older
  // `spare` table derived from first uses
  const ids = (c.identities || {}).names;
  Object.entries((c.identities || {}).aliasOf || {}).forEach(([a, who]) => { const p = c.people[who]; if (p && !(p.aliases || []).includes(a)) p.aliases = (p.aliases || []).concat([a]); });
  if (ids) Object.entries(ids).forEach(([who, f]) => { if (!c.people[who]) Object.defineProperty(c.people, who, { value: Object.assign({ spare: true }, identityFacts(f)), enumerable: false, configurable: true }); });
  else Object.entries(c.spare || {}).forEach(([who, f]) => { if (!c.people[who]) Object.defineProperty(c.people, who, { value: Object.assign({ spare: true }, f.facts || {}), enumerable: false, configurable: true }); });
  return c;
}
// an identity of the table as the check's facts (lists, as the cast sheet's people have them)
function identityFacts(f) {
  const o = {}; ["nationality", "nationalityEn", "from", "lives", "job", "jobEn", "studies"].forEach((k) => { if (f[k] !== undefined && f[k] !== null && [].concat(f[k]).length) o[k] = [].concat(f[k]); });
  if (o.from && f.fromEn) o.from = o.from.concat([].concat(f.fromEn));
  return o;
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
// the workplaces a job goes with (by job key): a spare name whose identity has a job is said to work only in one of these
// ("Chiara lavora in banca" for Chiara the model is another job); a job not listed here is not checked
const JOB_PLACES = (() => { const m = {}, put = (jobs, places) => jobs.split(" ").forEach((j) => { m[jobKey(j)] = places.split(" "); });
  put("studente studentessa", "università scuola biblioteca");
  put("insegnante maestro maestra professore professoressa", "scuola università");
  put("infermiere infermiera medico dottore dottoressa dentista", "ospedale");
  put("cuoco cuoca", "ristorante trattoria bar albergo hotel");
  put("cameriere cameriera barista", "bar caffè caffetteria ristorante trattoria albergo hotel");
  put("gelataio gelataia", "bar negozio");
  put("operaio operaia", "fabbrica");
  put("modella modello attrice attore", "");
  put("giornalista", "ufficio");
  put("impiegato impiegata segretario segretaria", "ufficio banca posta scuola biblioteca albergo hotel museo stazione università");
  put("commesso commessa", "negozio supermercato libreria farmacia");
  put("farmacista", "farmacia");
  put("receptionist", "albergo hotel");
  return m; })();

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
  const P = { people, names, cities, citiesEn, relOf, countries: cast.countries || [] };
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
  for (const m of t.matchAll(/(?<!\b(?:un|il|del|nel|al|mio|tuo|suo|nuovo|di)\s)\b(?:lavora|lavoro|lavori|lavorano|lavoriamo|lavorare)\s+(?:in|al|all'|nell'|nel|nella|a|alla|da)\s*(?:(?:un|una|questo|questa|quel|quella)\s+|un')?(\p{L}+)/gu)) { const w = m[1].toLowerCase(); if (/^(bar|caffè|caffetteria|ufficio|ospedale|scuola|banca|negozio|ristorante|farmacia|biblioteca|albergo|hotel|supermercato|fabbrica|museo|libreria|trattoria|palestra|università|stazione|posta)$/.test(w)) f.push({ kind: "work", value: w }); }
  for (const m of t.matchAll(/\b(?:università|ospedale)\s+di\s+(\p{Lu}[\p{L}]+)/gu)) if (city(m[1])) f.push({ kind: "lives", value: m[1] });
  // "torna a <città>" is going home, which fits the city they live in: only going and arriving count
  for (const m of t.matchAll(/\b(?:va|vanno|vado|vai|andiamo|arriva|arrivano)\s+a\s+(\p{Lu}[\p{L}]+)/gu)) if (city(m[1])) f.push({ kind: "goes", value: m[1] });
  for (const m of t.matchAll(/\b(?:è|sono|sei|siamo|siete|vengo|viene|vieni|vengono|veniamo)\s+(?:di|da)\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "from", value: m[1] });
  for (const m of t.matchAll(/\b(?:nato|nata|nati|nate)\s+a\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "from", value: m[1] });
  for (const m of t.matchAll(/\b(?:abito|abiti|abita|abitiamo|abitate|abitano|vivo|vivi|vive|viviamo|vivete|vivono)\s+(?:a|ad)\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if (city(m[1])) f.push({ kind: "lives", value: m[1] });
  // a country: "abita in Francia", "vive negli Stati Uniti", "lavora in Spagna"
  for (const m of t.matchAll(/\b(?:abito|abiti|abita|abitiamo|abitate|abitano|vivo|vivi|vive|viviamo|vivete|vivono|lavora|lavorano|lavoro)\s+(?:in|negli|nel|nella)\s+(\p{Lu}[\p{L}]+(?:\s\p{Lu}[\p{L}]+)?)/gu)) if ((P.countries || []).includes(m[1])) f.push({ kind: "lives", value: m[1] });
  for (const m of t.matchAll(/\b(?:è|sono|sei|siamo|siete)\s+(?:(?:molto|un po'|anche|proprio)\s+)?(\p{Ll}+)\b/gu)) { const w = m[1].toLowerCase(), s = (NAT_RE.exec(w) || [])[1]; if (s) f.push({ kind: "nat", value: s, word: w }); }
  for (const m of t.matchAll(/\b(?:è|sono|sei|siamo|siete|fa|faccio|fai|fanno|lavora come|lavoro come|lavori come|lavorano come)\s+(?:il|la|lo|l'|un|una|un'|uno)?\s*(\p{Ll}+)\b/gu)) { const w = m[1].toLowerCase(); if (JOBS.indexOf(w) >= 0) f.push({ kind: "job", value: w }); }
  for (const m of t.matchAll(/\b(?:ha|ho|hai|hanno)\s+(\S+)\s+anni\b/gu)) { const n = numWord(m[1].replace(/[^\p{L}\d']/gu, "")); if (n) f.push({ kind: "age", value: n }); }
  // the class a text puts someone in (A1 or A2); a cast sheet without classes (A2: nobody is in a class) makes every one a clash
  for (const m of t.matchAll(/\b(?:sono|è)\s+(?:nella|in)\s+classe\s+(A1|A2)\b|\b(?:nella|della)\s+classe\s+(A1|A2)\b|\bcorso\s+(A1|A2)\b/g)) f.push({ kind: "class", value: m[1] || m[2] || m[3] });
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
  // a spare name (identity table) with a job and no workplace of its own: the place must go with the job
  if (x.kind === "work" && !p.work && p.spare && p.job) { const ok = p.job.map((j) => JOB_PLACES[jobKey(j)]).filter(Boolean); if (ok.length && !ok.some((l) => l.includes(x.value))) return who + " is " + p.job.join(" / ") + ": working in a " + x.value + " is another job"; }
  if (x.kind === "work" && p.work && !has(p.work, x.value)) return p.work.length ? who + " works in " + p.work.join(" / ") + ", not in a " + x.value : who + " does not work (in Italy), but works in a " + x.value + " here";
  if (x.kind === "goes" && p.lives && p.lives.length === 1 && has(p.lives, x.value) && !has(p.from || [], x.value)) return who + " lives in " + x.value + " already: going there";
  if (x.kind === "class" && p.class !== x.value) return who + " is not in the " + x.value + " class" + (p.class ? " (" + p.class + ")" : "");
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
/* ------------------------------------------------------------ the spare names' identities (authoritative) */
// Decision of 2026-12-11: every spare first name the level uses gets ONE identity (nationality, city of origin, home, job;
// surname if one is used), chosen once by script as the facts that need the fewest edits (the majority of the level's
// sentences, first use breaking ties) and never rebuilt from the text afterwards. A name plainly used for a second person
// (its other facts all in units where the first identity is never stated, three or more of them) keeps its first identity,
// and the second person takes a first name from UNUSED (the writers rename it there). Sentences that clash with the
// table are fix items; the fix gate and the practice gate refuse new ones.
const NAT_EN_OF = { italian: "Italian", ingles: "English", american: "American", spagnol: "Spanish", frances: "French", tedesc: "German", portoghes: "Portuguese", olandes: "Dutch", svizzer: "Swiss", russ: "Russian", cines: "Chinese", giappones: "Japanese", brasilian: "Brazilian", argentin: "Argentinian", messican: "Mexican", canades: "Canadian", australian: "Australian", irlandes: "Irish", scozzes: "Scottish", grec: "Greek", polacc: "Polish", austriac: "Austrian", belg: "Belgian", svedes: "Swedish", britannic: "British" };
const NAT_IT_OF = Object.fromEntries(Object.entries(NAT_EN_OF).map(([k, v]) => [v, k]));
// first names no unit uses: a second person, or a new nationality, city or job, takes one of these
const UNUSED = ["Matteo", "Valentina", "Simone", "Martina", "Lorenzo", "Francesca", "Riccardo", "Ilaria", "Alessandro", "Beatrice", "Stefania", "Tommaso"];
// the nationality a city or country of origin implies (cities the cast sheet lists; an unknown one fits any)
const PLACE_NAT = { Italian: "Bologna Napoli Milano Roma Firenze Ravenna Verona Modena Venezia Ferrara Trento Rimini Torino Genova Palermo Bari Pisa Siena Padova Sirmione Italia", Spanish: "Madrid Barcellona Valencia Spagna", English: "Londra Bristol Inghilterra", British: "Londra Bristol Inghilterra Scozia Regno Unito", American: "Boston New York Stati Uniti America", French: "Parigi Francia", Portuguese: "Lisbona Portogallo", German: "Berlino Germania", Austrian: "Vienna Austria", Greek: "Atene Grecia", Irish: "Dublino Irlanda", Dutch: "Amsterdam Olanda", Belgian: "Bruxelles Belgio", Swiss: "Svizzera", Brazilian: "Brasile", Mexican: "Messico", Chinese: "Cina", Japanese: "Giappone", Russian: "Russia", Argentinian: "Argentina", Canadian: "Canada", Australian: "Australia", Polish: "Polonia", Swedish: "Svezia" };
const natOfPlace = (pl) => { const hits = Object.entries(PLACE_NAT).filter(([, v]) => (" " + v + " ").includes(" " + pl + " ")).map(([k]) => k); return hits.length ? hits : null; };
const fits = (nat, from) => { if (!nat || !from) return true; const n = natOfPlace(from); return !n || n.includes(nat); };
// a job's English and its Italian words (both genders), to count one job in both languages
const JOB_PAIRS = [["student", "studente studentessa"], ["teacher", "insegnante maestro maestra professore professoressa"], ["nurse", "infermiere infermiera"], ["office worker", "impiegato impiegata"], ["engineer", "ingegnere"], ["barista", "barista"], ["waiter", "cameriere cameriera"], ["doctor", "dottore dottoressa medico"], ["dentist", "dentista"], ["director", "direttore direttrice"], ["secretary", "segretario segretaria"], ["shop assistant", "commesso commessa"], ["cook", "cuoco cuoca"], ["factory worker", "operaio operaia"], ["architect", "architetto"], ["lawyer", "avvocato avvocata"], ["journalist", "giornalista"], ["musician", "musicista"], ["singer", "cantante"], ["actor", "attore attrice"], ["writer", "scrittore scrittrice"], ["model", "modello modella"], ["police officer", "poliziotto poliziotta"], ["gardener", "giardiniere giardiniera"], ["programmer", "programmatore programmatrice"], ["pharmacist", "farmacista"], ["driver", "autista"], ["pilot", "pilota"]];
const jobNorm = (en) => String(en).replace(/^waitress$/, "waiter").replace(/^actress$/, "actor").replace(/^chef$/, "cook").replace(/^primary-school teacher$/, "teacher");
const jobEnOf = (w) => { const k = jobKey(w), hit = JOB_PAIRS.find(([, it]) => it.split(" ").some((x) => jobKey(x) === k)); return hit ? hit[0] : null; };
const SEX_OF = (n) => (/a$/.test(n) && n !== "Luca" && n !== "Andrea" ? "f" : "m");
function identityTable(mod, cast) {
  const names = (cast.free || []).filter((n) => !Object.prototype.hasOwnProperty.call(cast.people, n));
  const c2 = JSON.parse(JSON.stringify(Object.assign({}, cast, { spare: {}, identities: undefined }))); names.forEach((n) => { c2.people[n] = {}; });
  const P = prepare(c2), votes = {}, surn = {};
  const vote = (w, k, v, at) => { const e = ((votes[w] = votes[w] || {})[k] = votes[w][k] || []); e.push({ v, at }); };
  let order = 0;
  for (const u of mod.units || []) for (const x of unitTexts(u)) {
    const speaker0 = x.speaker && P.people[x.speaker] ? x.speaker : null;
    for (const [lang, text] of [["it", x.it], ["en", x.en]]) {
      if (!text) continue;
      for (const s of L.sentencesOf(text)) {
        if (lang === "it") names.forEach((n) => { for (const m of s.matchAll(new RegExp("(?<![\\p{L}])" + n + " (\\p{Lu}\\p{Ll}+)", "gu"))) if (!P.cities.includes(m[1]) && !names.includes(m[1])) (surn[n] = surn[n] || []).push({ v: m[1], at: { unit: u.id, path: x.path, n: order++ } }); });
        checkSentence(P, s, lang, speaker0, c2, (w, f) => {
          if (names.indexOf(w) < 0) return;
          const at = { unit: u.id, path: x.path, quote: s, n: order++ };
          if (f.kind === "nat") vote(w, "nat", NAT_EN_OF[f.value] || f.value, at);
          else if (f.kind === "natEn") vote(w, "nat", f.value, at);
          else if (f.kind === "from") vote(w, "from", f.value, at);
          else if (f.kind === "lives") vote(w, "lives", f.value, at);
          else if (f.kind === "job") vote(w, "job", jobEnOf(f.value) || "it:" + jobKey(f.value), Object.assign({ word: f.value }, at));
          else if (f.kind === "studies") vote(w, "studies", f.value, at);
          else if (f.kind === "jobEn") vote(w, "job", jobNorm(f.value), Object.assign({ en: f.value }, at));
        });
      }
    }
  }
  // the value with most votes (units counted once per sentence), the first use breaking ties
  const best = (list) => { if (!list || !list.length) return null; const by = new Map(); list.forEach((x) => { const e = by.get(x.v) || { v: x.v, n: 0, first: x.at.n }; e.n++; by.set(x.v, e); }); return [...by.values()].sort((a, b) => b.n - a.n || a.first - b.first)[0].v; };
  const out = {}, splits = {}, aliasOf = {}, unused = UNUSED.filter((n) => !mod.units.some((u) => new RegExp("(?<![\\p{L}])" + n + "(?![\\p{L}])", "u").test(JSON.stringify(u))) && !cast.people[n]);
  for (const n of names) {
    const v = votes[n]; if (!v && !surn[n]) continue;
    const id = { sex: SEX_OF(n) }, why = {};
    for (const k of ["lives", "job", "studies"]) { const b = best((v || {})[k]); if (b === null) continue; id[k] = b; why[k] = ((v[k] || []).find((x) => x.v === b) || {}).at; }
    // a job: one English and the Italian words of both genders (the words the text used first)
    if (id.job) { const used = ((v || {}).job || []).filter((x) => x.v === id.job), pair = JOB_PAIRS.find(([en]) => en === id.job);
      id.jobWord = uniq(used.map((x) => x.at.word).filter(Boolean).concat(pair ? pair[1].split(" ") : [])); if (!id.jobWord.length) id.jobWord = [id.job.replace(/^it:/, "")];
      id.jobEn = uniq(used.map((x) => x.at.en).filter(Boolean).concat(/^it:/.test(id.job) ? [] : [id.job])); }
    // nationality and origin together: the pair with the most votes that agree with each other (Parigi is not Italian)
    { const cnt = (k, x) => ((v || {})[k] || []).filter((y) => y.v === x).length, first = (k, x) => (((v || {})[k] || []).find((y) => y.v === x) || { at: { n: 1e9 } }).at.n;
      const Ns = [null].concat([...new Set(((v || {}).nat || []).map((x) => x.v))]), Fs = [null].concat([...new Set(((v || {}).from || []).map((x) => x.v))]);
      let top = null; Ns.forEach((a) => Fs.forEach((b) => { if (!fits(a, b)) return; const sc = (a ? cnt("nat", a) : 0) + (b ? cnt("from", b) : 0), fi = Math.min(a ? first("nat", a) : 1e9, b ? first("from", b) : 1e9); if (!top || sc > top.sc || (sc === top.sc && fi < top.fi)) top = { a, b, sc, fi }; }));
      if (top && top.a) id.nat = top.a; if (top && top.b) id.from = top.b; }
    // a surname: never a cast person's (Paola Ferri is signora Ferri; that name is an alias of the cast person)
    const sb = best((surn[n] || []).filter((x) => !cast.people[x.v])); if (sb) id.surname = sb;
    (surn[n] || []).filter((x) => cast.people[x.v]).forEach((x) => { aliasOf[n + " " + x.v] = x.v; });
    // a second person: the facts against this identity, all in units where it is never stated, three or more
    const against = [], forU = new Set();
    for (const k of ["nat", "from", "lives", "job"]) (v && v[k] || []).forEach((x) => { if (x.v === id[k]) forU.add(x.at.unit); else against.push(Object.assign({ k }, x)); });
    const units2 = [...new Set(against.map((x) => x.at.unit))];
    if (against.length >= 3 && units2.every((uu) => !forU.has(uu)) && unused.length) {
      const nn = unused.find((x) => SEX_OF(x) === id.sex) || unused[0]; unused.splice(unused.indexOf(nn), 1);
      const id2 = { sex: id.sex, secondOf: n, units: units2 };
      for (const k of ["nat", "from", "lives", "job"]) { const b = best(against.filter((x) => x.k === k)); if (b !== null) id2[k] = b; }
      splits[nn] = id2;
    }
    out[n] = id;
  }
  const shape = (id) => { const o = { sex: id.sex }; if (id.nat) { o.nationalityEn = id.nat; o.nationality = NAT_IT_OF[id.nat] || null; } if (id.from) o.from = id.from; if (id.lives) o.lives = id.lives; if (id.job) o.job = id.jobWord; if (id.jobEn && id.jobEn.length) o.jobEn = id.jobEn; if (id.studies) o.studies = id.studies; if (id.surname) o.surname = id.surname; if (id.secondOf) { o.secondOf = id.secondOf; o.units = id.units; } return o; };
  const res = {}; Object.entries(out).forEach(([k, v]) => { res[k] = shape(v); }); Object.entries(splits).forEach(([k, v]) => { res[k] = shape(v); });
  return { names: res, unused, aliasOf };
}
// a job key as the identity stores it, and the facts check: a job key matches any job word with that key
function jobMatches(list, w) { return (list || []).some((j) => jobKey(j) === jobKey(w)); }
// the clashes a set of pieces would bring with the identities (the spare names only): [{ path, person, detail, quote }]
function identityClashes(units, cast) {
  const ids = (cast.identities || {}).names || {};
  return castCheck({ units }, cast).filter((c) => ids[c.person] && /^(a|b|c|g\/c|g\/b): /.test(c.rule) && !/^a: travels/.test(c.rule));
}
// a form filled in for a person: a field's accepted answers that are a nationality or a job must agree in gender with the
// person the form is about (its "Nome" field or the first cast name of its source)
function formGender(cast, r) {
  if (!r || !Array.isArray(r.fields)) return [];
  const P = prepare(cast), nome = (r.fields.find((f) => Array.isArray(f) && /^nome$/i.test(String(f[0]).trim())) || [])[1];
  const who = (namesIn(P, String(nome || "")).concat(namesIn(P, String(r.source || ""))))[0];
  const p = who && P.people[who.who], sex = p ? p.sex || SEX_OF(who.who) : null; if (!sex) return [];
  const out = [];
  r.fields.forEach((f, j) => { if (!Array.isArray(f)) return; [f[1]].concat(Array.isArray(f[2]) ? f[2] : []).forEach((a) => { String(a || "").toLowerCase().split(/[\s,]+/).forEach((w) => {
    const m = NAT_RE.exec(w), end = m ? m[2] || "" : JOBS.indexOf(w) >= 0 && /[oa]$/.test(w) ? w.slice(-1) : null; if (end === null) return;
    const fem = /^(a|e|he)$/.test(end) && !(m && /^(e)$/.test(end) && /es$/.test(m[1])), masc = /^(o|i|hi)$/.test(end);
    if ((sex === "m" && fem && !(m && /es$/.test(m[1]))) || (sex === "f" && masc)) out.push({ field: j, label: f[0], answer: a, why: "the form is about " + who.who + " (" + (sex === "m" ? "a man" : "a woman") + "): \"" + a + "\" does not agree" }); }); }); });
  return out;
}
// a name of the unused list that a merged piece now uses with a nationality, city, home or job enters the table with the
// facts of its first use (the table is never rebuilt; only new names are added). Returns the names added.
function adoptNew(mod, castRaw) {
  const T = castRaw.identities; if (!T) return [];
  const pool = (T.unused || []).filter((n) => !(T.names || {})[n]); if (!pool.length) return [];
  const t = identityTable(mod, Object.assign({}, castRaw, { free: pool, identities: undefined, people: castRaw.people })), added = [];
  Object.entries(t.names).forEach(([n, id]) => { if (!pool.includes(n) || Object.keys(id).length < 2) return; T.names[n] = Object.assign(id, { added: "first use in the staged level" }); T.unused = T.unused.filter((x) => x !== n); added.push(n); });
  return added;
}
// a piece as a one-piece unit, for the identity check of a change (kind as fix.js names it)
function pieceUnit(kind, p, v) {
  const h = (/^(dialogue|pratica|reading|realia\[\d+\]|listen\[\d+\])/.exec(p || "") || [])[1];
  if (kind === "drill") return { drills: [v] };
  if (kind === "phrase") return { phrases: [v] };
  if (kind === "vocab") return { vocab: [v] };
  if (kind === "gex") return { grammar: [{ examples: [v] }] };
  if (kind === "line") return { [h]: { lines: [v], setting: "" } };
  if (kind === "useful") return { pratica: { lines: [], phrases: [v] } };
  if (kind === "tf") return { reading: { text: "", en: "", tf: [v] } };
  if (kind === "task") return { tasks: [v] };
  if (kind === "model") return { [String(p).split(".")[0]]: { model: v } };
  if (kind === "starter") return { roleplay: { starter: v } };
  if (kind === "text" && h) { const k = h.replace(/\[\d+\]$/, ""); return k === "realia" || k === "listen" ? { [k]: [v] } : { [k]: v }; }
  return null;
}
function pieceClashes(cast, kind, p, v) { const u = pieceUnit(kind, p, v); return u ? identityClashes([Object.assign({ id: "x" }, u)], cast) : []; }
function castCandidatesByUnit(mod, cast, opts) {
  const by = {}; castCheck(mod, cast, opts).forEach((c) => { (by[c.unit] = by[c.unit] || []).push(c); });
  return by;
}
module.exports = { loadCast, withSpare, spareTable, identityTable, identityClashes, adoptNew, pieceClashes, formGender, identityFacts, UNUSED, castCheck, castCandidatesByUnit, _internals: { namesIn, factsIt, factsEn, clauses, numWord, relationsIn, conflict, unitTexts } };

if (require.main === module) {
  const ROOT = path.join(__dirname, "..", ".."), argv = process.argv.slice(2), at = argv.indexOf("--level");
  const flag = at >= 0 ? String(argv[at + 1] || "").toLowerCase() : null, pos = argv.filter((a, i) => at < 0 || (i !== at && i !== at + 1));
  if (flag && L.LEVELS.indexOf(flag) < 0) { console.error("--level must be one of " + L.LEVELS.join(", ")); process.exit(2); }
  const file = path.resolve(pos[0] || path.join(ROOT, "content", (flag || "a1") + ".js")), mod = L.loadFile(file);
  const lv = String(mod.level || flag || "a1").toLowerCase(), cf = path.resolve(pos[1] || path.join(ROOT, "tools", "content", "specs", lv, "cast.json"));
  const cast = loadCast(cf), all = castCheck(mod, cast), by = {}, rules = {};
  all.forEach((c) => { by[c.unit] = (by[c.unit] || 0) + 1; const r = c.rule.split(":")[0]; rules[r] = (rules[r] || 0) + 1; });
  console.log("cast sheet: " + path.relative(ROOT, cf) + "; cast candidates: " + all.length);
  console.log("by unit: " + Object.entries(by).map(([k, v]) => k + " " + v).join(", "));
  console.log("by rule: " + Object.entries(rules).map(([k, v]) => k + " " + v).join(", "));
  all.slice(0, Number(process.env.CAST_SHOW || 40)).forEach((c) => console.log("- " + c.unit + " " + c.path + " [" + c.rule + "] " + c.detail + "\n    " + c.quote));
}
