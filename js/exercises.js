/* Exercise engine: shared controls, question builders, and the runner that plays a round. */
(function () {
  "use strict";
  const I = window.ITALIANO, { h, add, clear, shuffle, pick, Speech, Store, AI } = I;
  const t = (...a) => I.t(...a);

  /* ---------- shared controls ---------- */
  const ICONS = {
    play: "M8 5v14l11-7z",
    slow: "M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0m8-4v4l3 2",
    mic: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3m-6-3a6 6 0 0 0 12 0m-6 6v3",
    stop: "M7 7h10v10H7z", check: "M5 12.5l4.5 4.5L19 7.5", x: "M6 6l12 12M18 6L6 18",
    next: "M5 12h14m-6-6l6 6-6 6", back: "M19 12H5m6 6l-6-6 6-6",
    globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9",
    out: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14l5-5-5-5m5 5H9",
  };
  function icon(name) {
    const fill = name === "play" || name === "stop";
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.classList.add("ic");
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", ICONS[name]);
    p.setAttribute("fill", fill ? "currentColor" : "none");
    if (!fill) { p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", "2"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); }
    s.append(p); return s;
  }
  // Round button that reads Italian aloud. what: string | lines | function returning either.
  function sayBtn(what, opts) {
    opts = opts || {};
    const b = h("button.say" + (opts.slow ? ".slow" : "") + (opts.big ? ".big" : ""), {
      type: "button", title: opts.slow ? t("Play slowly") : t("Listen"), "aria-label": (opts.slow ? t("Play slowly") : t("Listen")) + (opts.name ? ": " + opts.name : ""), // name: the word, for screen readers
      onclick: (e) => { e.stopPropagation(); b.classList.add("on"); Speech.say(typeof what === "function" ? what() : what, { slow: opts.slow, onLine: opts.onLine, tutor: opts.tutor }).finally(() => b.classList.remove("on")); },
    }, icon(opts.slow ? "slow" : "play"), opts.label ? h("span", opts.label) : null);
    return b;
  }
  const listenRow = (text, big) => h("div.listen-row", sayBtn(text, { big, label: t("Listen") }), sayBtn(text, { slow: true, big, label: t("Slowly") }));

  // Microphone toggle. handlers: onText(liveText), onEnd(finalText). autoStop ends after a pause once words arrived.
  function micBtn(handlers, opts) {
    opts = opts || {};
    let on = false, timer = null;
    const label = h("span", t("Speak"));
    const b = h("button.mic", { type: "button", onclick: () => {
      if (on) { Speech.stopListening(); return; }
      const ok = Speech.listen({
        autoStop: !!opts.autoStop, ref: opts.ref, // used by the course server's speaking check
        onState: (st) => { on = st !== "idle"; b.classList.toggle("on", on); label.textContent = on ? t("Stop") : t("Speak"); },
        onText: (text, final) => {
          handlers.onText && handlers.onText(text);
          clearTimeout(timer);
          if (opts.autoStop && text) timer = setTimeout(() => Speech.stopListening(), final ? 1400 : 2600);
        },
        onEnd: (text, reason, score) => {
          clearTimeout(timer); on = false; b.classList.remove("on"); label.textContent = t("Speak");
          if (reason === "not_granted" || reason === "unavailable") I.toast(t("The microphone is not available here, so type instead."));
          else if (reason === "rate_limited") I.toast(t("Speech recognition is busy. Try again in a moment."));
          else if (reason === "daily_limit") I.toast(t("You have reached today's limit for the speaking check. Try again tomorrow."));
          handlers.onEnd && handlers.onEnd(text, reason, score);
        },
      });
      if (!ok) I.toast(t("The microphone is not available here, so type instead."));
    } }, icon("mic"), label);
    return b;
  }
  function accentBar(input) {
    return h("div.accents", { "aria-label": t("Accented letters") }, ["à", "è", "é", "ì", "ò", "ù"].map((c) =>
      h("button", { type: "button", tabIndex: -1, onclick: () => {
        const s = input.selectionStart ?? input.value.length, e = input.selectionEnd ?? s;
        input.value = input.value.slice(0, s) + c + input.value.slice(e);
        input.focus(); input.setSelectionRange(s + 1, s + 1); input.dispatchEvent(new Event("input"));
      } }, c)));
  }

  /* ---------- question builders ---------- */
  const kind = (v) => (/^to /.test(v[1]) ? "v" : /^(il|lo|la|i|gli|le) |^l'/i.test(v[0]) ? "n" : "o");
  function distract(unit, v, n) {
    const others = unit.vocab.filter((o) => o !== v && o[1] !== v[1]);
    const same = shuffle(others.filter((o) => kind(o) === kind(v)));
    return same.concat(shuffle(others.filter((o) => kind(o) !== kind(v)))).slice(0, n);
  }
  const Q = {
    vocab(unit, v, dir) {
      const opts = shuffle([v].concat(distract(unit, v, 3)));
      const it = dir === "en-it";
      return {
        type: "choice", unit: unit.id,
        ask: dir === "listen" ? t("Listen. What does it mean?") : it ? t("How do you say this in Italian?") : t("What does this mean?"),
        prompt: dir === "listen" ? null : it ? v[1] : v[0], promptIt: dir === "it-en",
        audio: dir === "en-it" ? null : v[0], hidden: dir === "listen",
        options: opts.map((o) => ({ label: it ? o[0] : o[1], it })), answer: opts.indexOf(v),
        after: v[0] + " = " + v[1], sayAfter: it ? v[0] : null,
      };
    },
    // typed: asked with an input instead of options (only for a drill that typedDrill() allows), the base form in brackets
    drill(unit, d, typed) {
      const grammar = Number.isInteger(d.g) && unit.grammar[d.g] ? unit.grammar[d.g].h : unit.grammar.map((g) => g.h).join("; "); // g: the grammar section it practises
      const whole = d.q.replace("___", d.a);
      if (typed && typedDrill(d)) {
        const prompt = d.base ? d.q.replace("___", "___ (" + d.base + ")") : d.q;
        return { type: "type", form: true, unit: unit.id, ask: t("Type the missing word"), prompt, promptIt: true, sub: d.en, answer: d.a, after: whole, sayAfter: whole, grammar,
          grade: (g) => I.gradeForm(g, d.a, d.also),
          about: "Fill the gap, typed (no options): \"" + prompt + "\" (meaning: \"" + String(d.en).slice(0, 300) + "\"). Correct answer: \"" + d.a + "\"" + (d.also && d.also.length ? ", also accepted: \"" + d.also.join("\", \"") + "\"" : "") + "." };
      }
      const opts = shuffle(d.options);
      return { type: "choice", unit: unit.id, ask: t("Fill the gap"), prompt: d.q, promptIt: true, sub: d.en, options: opts.map((o) => ({ label: o, it: true })), answer: opts.indexOf(d.a), after: whole, sayAfter: whole, grammar };
    },
    build(unit, ph) {
      const clean = ph[0].replace(/[.!?]+$/, "");
      const extra = pick(unit.phrases.filter((o) => o !== ph).flatMap((o) => o[0].replace(/[.,!?]/g, "").split(/\s+/)).filter((w) => !clean.toLowerCase().includes(w.toLowerCase())), 2);
      return { type: "build", unit: unit.id, en: ph[1], it: ph[0], tiles: shuffle(clean.split(/\s+/).concat(extra)) };
    },
    dictation(unit, ph) { return { type: "type", unit: unit.id, ask: t("Type what you hear"), audio: ph[0], answer: ph[0], after: ph[0] + " = " + ph[1] }; },
    translate(unit, v) { return { type: "type", unit: unit.id, ask: t("Write it in Italian"), prompt: v[1], answer: v[0], article: true, after: v[0] + " = " + v[1] }; },
    speak(unit, ph) { return { type: "speak", unit: unit.id, it: ph[0], en: ph[1] }; },
    match(unit, vs) { return { type: "match", unit: unit.id, pairs: vs.map((v) => [v[0], v[1]]) }; },
    // from: where the question comes from, for the tutor's "Why?": { unit } (a unit's id) or { level }, and { text } when
    // the passage is not shown as the context.
    comp(q, context, from) { from = from || {}; return { type: "choice", ask: t("Choose the right answer"), prompt: q.q, options: q.options.map((o) => ({ label: o })), answer: q.a, context, unit: from.unit, level: from.level, source: from.text }; },
  };
  /* ---------- typed answers: which drills may be typed ---------- */
  // A drill is typed (in p2 and the weekly check) when it says so (`typed`, set after two blind solvers typed its answer),
  // when it gives the base form (`base`), or when its answer and every option belong to one closed set: typing then tests
  // the same choice without offering it. The sets, lower case.
  const ARTS = ["il", "lo", "la", "i", "gli", "le", "l'", "un", "uno", "una", "un'"];
  const PREPS = (() => {
    const out = ["a", "di", "da", "in", "su", "con", "per", "tra", "fra", "col", "coi"], stem = { a: "a", da: "da", di: "de", in: "ne", su: "su" };
    for (const p in stem) ["il", "lo", "l'", "la", "i", "gli", "le"].forEach((a) => out.push(a === "l'" ? stem[p] + "ll'" : a === "il" ? stem[p] + "l" : a === "i" ? stem[p] + "i" : stem[p] + "l" + a));
    return out;
  })();
  const POSS = (() => {
    const bare = ["mio", "mia", "miei", "mie", "tuo", "tua", "tuoi", "tue", "suo", "sua", "suoi", "sue", "nostro", "nostra", "nostri", "nostre", "vostro", "vostra", "vostri", "vostre", "loro"];
    return bare.concat(...["il", "la", "i", "le"].map((a) => bare.map((p) => a + " " + p)));
  })();
  const CLOSED = [ARTS, PREPS, POSS, ["c'è", "ci sono"], ["questo", "questa", "questi", "queste", "quest'", "quello", "quella", "quelli", "quelle", "quel", "quei", "quegli", "quell'"]];
  const closedSet = (d) => { const all = [d.a].concat(d.options || []).map((x) => String(x).toLowerCase()); return CLOSED.some((set) => all.every((x) => set.includes(x))); };
  const typedDrill = (d) => d.typed === true || typeof d.base === "string" || closedSet(d);

  /* ---------- pools: what a unit's rounds are made of, from its own material ---------- */
  // Pure functions of the course's own (English) unit, cached per unit. Indices are stable because content arrays only
  // grow at the end (tools/SCHEMA.md); text shown in the interface language is looked up by index in I.loc(unit).
  const raw = (u) => I.unitById(u.id);
  const POOL = {};
  // Not usable as a whole sentence: digits, arrows, a spaced dash (dialogue turns), slashes, gaps, brackets or quotes.
  const ODD = /\d|→|\s[-–—]\s|\/|\.\.\.|…|[()[\]{}"«»“”„]/;
  const ARTICLE = /^(il|lo|la|i|gli|le|un|uno|una) |^(l'|un')/i;
  const headOf = (v) => v[0].replace(ARTICLE, "").replace(/[.!?,;:]+$/, "").trim();
  const badHead = (w) => w.replace(/[^\p{L}]/gu, "").length < 2 || /[/(),]|\.\.\.|…/.test(w);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // whole-word matches of w in text, case-insensitive (an apostrophe may come before it: "dell'acqua")
  const findWord = (text, w) => [...text.matchAll(new RegExp("(^|[^\\p{L}])(" + esc(w) + ")(?!\\p{L})", "giu"))];
  const STOP = new Set(("a an the to of in on at for and or with is are am be was it its this that my your his her our their me you he she we they i " +
    "il lo la gli le l un uno una di da con su per e che è non mi ti si ci vi del della").split(" "));
  const words = (en) => new Set(String(en).toLowerCase().replace(/\([^)]*\)/g, " ").split(/[^\p{L}']+/u).map((w) => w.replace(/^'+|'+$/g, "")).filter((w) => w && !STOP.has(w)));
  // the voice Speech.say gives a sentence said on its own (the same rule as there, in js/core.js)
  const voiceOf = (text) => { let x = 0; for (let i = 0; i < text.length; i++) x = (x * 31 + text.charCodeAt(i)) >>> 0; return x % 2 ? "f" : "m"; };
  const overlap = (a, b) => { let n = 0; a.forEach((x) => { if (b.has(x)) n++; }); const all = a.size + b.size - n; return all ? n / all : 1; };
  // A vocab entry inside its own example: the gap replaces the word itself, never another form of it, and the translation
  // shown underneath is what decides the answer. The wrong options are words of the same class already taught (every
  // earlier unit, of this level and the ones before), never the unit's own, not even when an earlier unit teaches the
  // same word (they are often near-synonyms: malinteso, equivoco); later units of the level only make up a pool of five. Nouns keep their article and capitals stay beside
  // capitals, so neither gives anything away. A wrong option's gloss shares no word (or the start of one: "after",
  // "afterwards") with the answer's gloss or the translation shown, and the head's own gloss must show in the translation.
  const articleOf = (v) => (kind(v) === "n" ? v[0].match(/^(il |lo |la |i |gli |le |l')/i)[1].toLowerCase() : "");
  const VERB = /^\p{L}+(are|ere|ire|rre|(ar|er|ir|rr)(si|ne|ci|vi|la|lo|le|li|gli|sene|cene|cela|sela))$/u; // an infinitive, also "alzarsi", "valerne"
  // n + article, v (a verb, also "fare in tempo a", "non poterne più", "fregarsene"), x (any other expression of several words:
  // "a dire il vero"), o; P: a capital. A verb is an infinitive head (after "non") with an infinitive gloss ("to", "not to",
  // ", to"): "piacere" (nice to meet you) and "arrivederci" stay where they are.
  const verbal = (v) => VERB.test(headOf(v).toLowerCase().replace(/^non /, "").split(/\s+/)[0]) && /(^|, |not )to \p{L}/u.test(v[1]);
  const classOf = (v) => { const k = kind(v), w = headOf(v); return (k === "n" ? "n" + articleOf(v) : verbal(v) ? "v" : /\s/.test(w) || k === "v" ? "x" : "o") + (/^\p{Lu}/u.test(w) ? "P" : ""); };
  const like = (a, b) => a === b || (Math.min(a.length, b.length) >= 4 && (a.startsWith(b) || b.startsWith(a)));
  const shares = (A, B) => [...A].some((x) => [...B].some((y) => like(x, y)));
  // Pairs a translation cannot tell apart, found by reading every generated cloze (2026-12): never offered together. When
  // a cloze turns out to have a second right answer, add [answer, wrong option] here as `apart()` compares them: the head
  // without its article (headOf), lower case, accents as written ("perché", "è un peccato"); tests/deal.test.js checks it.
  const APART = [["poi", "dopo"], ["disponibile", "gentile"], ["nel complesso", "in fin dei conti"], ["disguido", "malinteso"], ["inoltrare", "riferire"],
    ["chiarire", "affrontare"], ["chiarire", "approfondire"], ["sogno nel cassetto", "desiderio"],
    ["confutare", "smentire"], ["d'accordo", "bene"], ["disguido", "contrattempo"], ["disguido", "imprevisto"], ["inoltrare", "mandare"], ["inoltrare", "spedire"],
    ["affinché", "perché"], ["mentre", "quando"], ["gentile", "buono"], ["egregio", "gentile"], ["egregio", "caro"], ["spettabile", "gentile"],
    ["spettabile", "caro"], ["è un peccato", "mi dispiace"], ["dare retta a", "ascoltare"], ["rimorso", "rimpianto"], ["conciliare", "combinare"],
    ["pernottare", "dormire"], ["prevedere", "immaginare"], ["largo", "grande"], ["spazioso", "grande"], ["prossimo", "dopo"], ["ormai", "già"],
    ["imprevisto", "incidente"], ["magari", "probabilmente"], ["a dire il vero", "in effetti"], ["luogo comune", "pregiudizio"],
    ["diffondere", "condividere"], ["influenzare", "convincere"], ["inoltrare", "consegnare"], ["inoltrare", "portare"], ["sollecitare", "pretendere"],
    ["mutuo", "prestito"], ["fattura", "bolletta"], ["fattura", "ricevuta"]];
  const apart = (a, b) => APART.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  function clozeOf(r, j) {
    const v = r.vocab[j], w = headOf(v), gloss = words(v[1]), sense = words(v[3]); // sense: the translation shown
    if (badHead(w) || !shares(gloss, sense)) return null;
    const hits = findWord(v[2], w);
    if (hits.length !== 1) return null;
    const at = hits[0].index + hits[0][1].length, seen = new Set([w].concat(r.vocab.map(headOf)).map((x) => x.toLowerCase())), taught = [], late = [], all = I.allUnits(), mine = all.indexOf(r);
    const before = v[2].slice(0, at).trim(), proper = /^\p{Lu}/u.test(hits[0][2]) && before && !/[.!?:\-–]$/.test(before); // "l'Impero romano": only capitals beside it
    const want = classOf(v).replace(/P$/, "") + (proper ? "P" : classOf(v).slice(-1) === "P" ? "P" : "");
    // taught: every earlier unit, of this level and the ones before; later units of this level (nearest first) only to make up five
    all.forEach((o, n) => { if (o !== r && (n < mine || I.levelOf(o) === I.levelOf(r))) o.vocab.forEach((x) => {
      const ow = headOf(x);
      if (classOf(x) !== want || badHead(ow) || seen.has(ow.toLowerCase()) || apart(ow.toLowerCase(), w.toLowerCase()) || findWord(v[2], ow).length || shares(words(x[1]), gloss) || shares(words(x[1]), sense)) return;
      seen.add(ow.toLowerCase()); (n < mine ? taught : late).push(ow);
    }); });
    const later = taught.length >= 5 ? [] : late.slice(0, 5 - taught.length);
    return taught.length + later.length >= 2 ? { at, len: hits[0][2].length, taught, later } : null;
  }
  // the rows of a conjugation table: subject (s) cells that are pronouns only, never a heading
  const conjRows = (g, PRON) => g.table.map((row, ri) => ri).filter((ri) => !(g.thead && ri === 0) && I.cellKinds(g, ri)[0] === "s" && PRON.test(String(g.table[ri][0]).trim()));
  // A two-column table marked `pairs` (its first two cells Italian): one item each way per row, when the word asked
  // for is the only one its prompt can mean (the prompt is in no other row of its column). "(m.)" and the like are dropped.
  const PAIRS = ["participle", "plural", "feminine", "opposite"];
  const pairCell = (c) => String(c).replace(/\s*\([^)]*\)/g, "").trim();
  function pairsOf(g) {
    if (!g.table || PAIRS.indexOf(g.pairs) < 0) return [];
    const ok = (c) => /^[\p{L}' ]+$/u.test(c) && c.length > 0;
    const rows = g.table.map((r, ri) => ri).filter((ri) => !(g.thead && ri === 0) && I.cellKinds(g, ri).slice(0, 2) === "ii" && ok(pairCell(g.table[ri][0])) && ok(pairCell(g.table[ri][1])));
    const col = (k) => g.table.map((r, ri) => (g.thead && ri === 0 ? null : pairCell(r[k])));
    const out = [];
    [0, 1].forEach((dir) => rows.forEach((ri) => {
      const from = pairCell(g.table[ri][dir]), form = pairCell(g.table[ri][1 - dir]);
      if (col(dir).filter((x) => x === from).length !== 1) return;
      const others = [...new Set(rows.map((x) => pairCell(g.table[x][1 - dir])))].filter((x) => x !== form);
      out.push({ ri, dir, from, form, others, say: from + ", " + form });
    }));
    return out.sort((a, b) => a.dir - b.dir || a.ri - b.ri);
  }
  const Pool = {
    apart, headOf, // for the tests
    // Vocab examples, grammar examples, dialogue lines and phrases as one list (phrases last: the array that grows).
    sentences(r) {
      if (POOL["s" + r.id]) return POOL["s" + r.id];
      const list = [];
      r.vocab.forEach((v, j) => list.push({ it: v[2], en: v[3], src: "v", j }));
      r.grammar.forEach((g, gi) => g.examples.forEach((e, j) => list.push({ it: e[0], en: e[1], src: "g", gi, j })));
      r.dialogue.lines.forEach((l, j) => list.push({ it: l[1], en: l[2], src: "d", j, who: l[0] }));
      r.phrases.forEach((p, j) => list.push({ it: p[0], en: p[1], src: "p", j }));
      const PRI = { p: 0, v: 1, g: 2, d: 3 }, best = {};
      list.forEach((s, i) => { s.i = i; const k = I.norm(s.it); if (best[k] == null || PRI[s.src] < PRI[list[best[k]].src]) best[k] = i; });
      list.forEach((s) => {
        // a dialogue line on its own is read in the voice picked for the sentence: only where that is the speaker's ("Sono italiana")
        const voice = s.src !== "d" || !s.who || I.genderOf(s.who) === voiceOf(s.it);
        const first = best[I.norm(s.it)] === s.i, ok = first && voice && !ODD.test(s.it), n = s.it.trim().split(/\s+/).length;
        s.n = n; s.ens = words(s.en); s.itw = words(s.it); s.enn = String(s.en).split(/\s+/).length;
        s.dict = ok && n >= 3 && n <= 9 && s.it.length <= 60;
        s.build = ok && n >= 3 && n <= 8 && s.it.length <= 48 && !/[.!?:;]/.test(s.it.replace(/[.!?]+$/, ""));
        s.mean = ok && n >= 2 && n <= 12; s.could = s.mean;
        s.cloze = first && s.src === "v" ? clozeOf(r, s.j) : null;
      });
      // other sentences whose meaning cannot pass for this one's: few shared words, in English and in Italian, similar length
      list.forEach((s) => {
        s.near = s.mean ? list.filter((o) => o.could && o !== s && Math.abs(o.enn - s.enn) <= 3 && overlap(o.ens, s.ens) < 0.5 && overlap(o.itw, s.itw) < 0.5).map((o) => o.i) : [];
        if (s.near.length < 2) s.mean = false;
        s.modes = [s.dict, s.build, s.mean, !!s.cloze].filter(Boolean).length;
      });
      return (POOL["s" + r.id] = list);
    },
    // Conjugation tables: rows whose subject is pronouns only, one item per form; the options are other forms of the same column.
    // With the section's `verb` (one infinitive per Italian column) a form can also be typed from its person and infinitive
    // (`verb`), and asked the other way, "who?", when it is in one row only (`who`: the other rows' subjects).
    // After every section's forms come the `pairs` items, section by section (both ways: `dir` 0 from the first column to
    // the second, 1 back), so the indices of the forms, which saved progress points at, never move.
    forms(r) {
      if (POOL["f" + r.id]) return POOL["f" + r.id];
      const PRON = /^(io|tu|lui|lei|Lei|noi|voi|loro)(\s*[,/]\s*(io|tu|lui|lei|Lei|noi|voi|loro))*$/, out = [];
      const fine = (c) => typeof c === "string" && c.trim() && !/[/()+=\d!?-]/.test(c);
      r.grammar.forEach((g, gi) => {
        if (!g.table) return;
        const rows = conjRows(g, PRON);
        if (rows.length < 3) return;
        for (let c = 1; c < g.table[rows[0]].length; c++) {
          if (!rows.every((ri) => I.cellKinds(g, ri)[c] === "i")) continue;
          const cells = rows.filter((ri) => fine(g.table[ri][c])), verb = Array.isArray(g.verb) && typeof g.verb[c - 1] === "string" ? g.verb[c - 1] : null;
          cells.forEach((ri) => {
            const form = g.table[ri][c].trim(), others = [...new Set(cells.map((x) => g.table[x][c].trim()))].filter((x) => x !== form);
            // who: only when no other row of the table has this form in this column (sono: io and loro), and the subjects differ
            const once = rows.filter((x) => String(g.table[x][c]).trim() === form).length === 1;
            const who = once ? [...new Set(rows.filter((x) => x !== ri).map((x) => g.table[x][0].trim()))].filter((s) => s !== g.table[ri][0].trim()) : [];
            if (others.length >= 2) out.push({ gi, ri, c, subj: g.table[ri][0].trim(), form, others, verb, who: who.length >= 2 ? who : null, say: I.tableSay({ table: [[g.table[ri][0], form]], tcols: "si" }, 0) });
          });
        }
      });
      r.grammar.forEach((g, gi) => { pairsOf(g).forEach((p) => out.push(Object.assign({ gi, pair: g.pairs }, p))); });
      return (POOL["f" + r.id] = out);
    },
    // Missing letters: a single-word headword (no article, lower-case letters only, 4 or more), the hard letters hidden:
    // a double consonant, gn, gl, sc, ch, gh, qu, an h, a final accent (the first two such places), else two consonants
    // (the first two after the first letter). { word, article, pattern, hidden } or null.
    letters(v) {
      const w = headOf(v), art = kind(v) === "n" ? articleOf(v) : "";
      if (!/^\p{Ll}{4,}$/u.test(w) || (kind(v) !== "n" && w !== v[0].replace(/[.!?]+$/, "").trim())) return null;
      const hard = [], CONS = /[bcdfghlmnpqrstvz]/;
      for (let i = 0; i < w.length;) {
        const two = w.slice(i, i + 2);
        if (i + 1 < w.length && w[i] === w[i + 1] && CONS.test(w[i])) { hard.push([i, i + 1]); i += 2; }
        else if (["gn", "gl", "sc", "ch", "gh", "qu"].includes(two)) { hard.push([i, i + 1]); i += 2; }
        else if (w[i] === "h" || (i === w.length - 1 && /[àèéìòù]/.test(w[i]))) { hard.push([i]); i++; }
        else i++;
      }
      let hide = hard.slice(0, 2).flat();
      if (!hide.length) hide = [...w].map((ch, i) => (i > 0 && CONS.test(ch) ? i : -1)).filter((i) => i >= 0).slice(0, 2);
      if (hide.length < 1 || w.length - hide.length < 2) return null;
      return { word: w, article: art, hidden: hide.length, pattern: [...w].map((ch, i) => (hide.includes(i) ? "_" : ch)).join("") };
    },
    typedDrill, closedSet,
    typable: (f) => !!(f.pair || f.verb),
  };
  // a sentence's English in the interface language
  const enOf = (u, s) => (s.src === "v" ? u.vocab[s.j][3] : s.src === "g" ? u.grammar[s.gi].examples[s.j][1] : s.src === "d" ? u.dialogue.lines[s.j][2] : u.phrases[s.j][1]);

  Object.assign(Q, {
    // Hear a sentence (or read it where there is no voice), choose what it means.
    meaning(unit, s) {
      const all = Pool.sentences(raw(unit)), mine = enOf(unit, s), seen = [I.norm(mine)], wrong = [];
      for (const k of shuffle(s.near)) {
        const en = enOf(unit, all[k]);
        if (wrong.length < 2 && seen.indexOf(I.norm(en)) < 0) { seen.push(I.norm(en)); wrong.push(en); }
      }
      if (wrong.length < 2) return null;
      const opts = shuffle([mine].concat(wrong)), hear = Speech.canSpeak();
      return { type: "choice", unit: unit.id, ask: hear ? t("Listen. What does the sentence mean?") : t("What does this mean?"), prompt: hear ? null : s.it, promptIt: true,
        audio: hear ? s.it : null, hidden: hear, options: opts.map((o) => ({ label: o })), answer: opts.indexOf(mine), after: s.it + " = " + mine };
    },
    // A word back into its own example sentence; the translation underneath is what makes the answer the only one.
    cloze(unit, s) {
      const c = s.cloze, v = unit.vocab[s.j], said = v[2].slice(c.at, c.at + c.len);
      const cap = (w) => (/^\p{Lu}/u.test(said) ? w.charAt(0).toUpperCase() + w.slice(1) : w); // as the words in the sentence are written
      // two wrong options at random, at least one of them a word already taught when there is one
      const one = pick(c.taught, 1), opts = shuffle([said].concat(one, pick(c.taught.concat(c.later).filter((x) => x !== one[0]), 2 - one.length)).map((x, n) => (n ? cap(x) : x)));
      return { type: "choice", unit: unit.id, ask: t("Complete the sentence so that it means what is written under it"), prompt: v[2].slice(0, c.at) + "___" + v[2].slice(c.at + c.len), promptIt: true, sub: v[3],
        options: opts.map((o) => ({ label: o, it: true })), answer: opts.indexOf(said), after: v[2], sayAfter: v[2] };
    },
    // A verb form from one of the unit's conjugation tables, or a word of a `pairs` table. mode: "choose" (the default),
    // "type" (strict; only where Pool.typable(f)) or "who" (the form shown, the person chosen; only where f.who). The
    // section's heading is shown under a typed or "who" item: it names the tense.
    form(unit, f, mode) {
      const g = unit.grammar[f.gi], heading = g.h;
      const ASK = { participle: [t("Type the past participle"), t("Type the infinitive")], plural: [t("Type the plural"), t("Type the singular")],
        feminine: [t("Type the feminine"), t("Type the masculine")], opposite: [t("Type the opposite"), t("Type the opposite")] };
      if (f.pair) {
        const ask = ASK[f.pair][f.dir], after = f.from + " → " + f.form;
        if (mode === "type") return { type: "type", form: true, unit: unit.id, ask, prompt: f.from, promptIt: true, sub: heading, answer: f.form, after, sayAfter: f.say, grammar: heading,
          grade: (x) => I.gradeForm(x, f.form), about: "Type the " + [["past participle", "infinitive"], ["plural", "singular"], ["feminine", "masculine"], ["opposite", "opposite"]][PAIRS.indexOf(f.pair)][f.dir] + " of \"" + f.from + "\" (table: " + raw(unit).grammar[f.gi].h + "). Correct answer: \"" + f.form + "\"." };
        const opts = shuffle([f.form].concat(pick(f.others, 2)));
        return { type: "choice", unit: unit.id, ask: t("Choose the right form"), prompt: f.from + " → ___", promptIt: true, sub: heading, options: opts.map((o) => ({ label: o, it: true })),
          answer: opts.indexOf(f.form), after, sayAfter: f.say, grammar: heading };
      }
      if (mode === "type" && f.verb) {
        const prompt = f.subj + " ___ (" + f.verb + ")";
        return { type: "type", form: true, unit: unit.id, ask: t("Type the verb form"), prompt, promptIt: true, sub: heading, answer: f.form, after: f.subj + " " + f.form, sayAfter: f.say, grammar: heading,
          grade: (x) => I.gradeForm(x, f.form), about: "Type the form: \"" + prompt + "\" (table: " + heading + "). Correct answer: \"" + f.form + "\"." };
      }
      if (mode === "who" && f.who) {
        const opts = shuffle([f.subj].concat(pick(f.who, 2)));
        return { type: "choice", unit: unit.id, ask: t("Who? Choose the person"), prompt: f.form, promptIt: true, sub: heading, options: opts.map((o) => ({ label: o, it: true })),
          answer: opts.indexOf(f.subj), after: f.subj + " " + f.form, sayAfter: f.say, grammar: heading };
      }
      const opts = shuffle([f.form].concat(pick(f.others, 2)));
      return { type: "choice", unit: unit.id, ask: t("Choose the right form"), prompt: f.subj + " ___", promptIt: true, options: opts.map((o) => ({ label: o, it: true })),
        answer: opts.indexOf(f.form), after: f.subj + " " + f.form, sayAfter: f.say, grammar: heading };
    },
    // A word from its letters: the meaning, the word with its hard letters hidden; the whole word is typed, strictly. A noun's
    // article is shown and may be typed or not.
    letters(unit, i) {
      const v = unit.vocab[i], L = Pool.letters(raw(unit).vocab[i]);
      if (!L) return null;
      const shown = (L.article ? L.article + (/'$/.test(L.article) ? "" : " ") : "") + L.pattern;
      const said = [...shown].map((ch) => (ch === "_" ? t("blank") : ch === " " ? "," : ch)).join(" ");
      const bare = (x) => (L.article ? String(x).replace(new RegExp("^\\s*" + L.article.replace("'", "['’]") + "\\s*", "i"), "") : x);
      return { type: "type", form: true, letters: true, unit: unit.id, ask: t("Complete the word: type all of it"), prompt: shown, promptIt: true, promptLabel: said, sub: v[1], answer: L.word,
        after: raw(unit).vocab[i][0] + " = " + v[1], sayAfter: raw(unit).vocab[i][0], grade: (x) => I.gradeForm(bare(x), L.word),
        about: "Missing letters: the learner saw \"" + shown + "\" (meaning: \"" + v[1] + "\") and had to type the whole word. Correct answer: \"" + L.word + "\"." };
    },
  });

  /* ---------- dealing: a unit's own rounds go through its items before any comes back ---------- */
  // Store.s.deal[unitId] = { k: seed, t: day last used, d|v|s|f: [cycle, ...32-bit words: bit i = item i dealt this cycle],
  //   m: { d|v|s|f: [items missed on the first try and not answered right since] } }. Safe to lose: it is rebuilt when
  // missing or malformed, and the worst that can happen is a few repeats. Pools: d drills, v vocab, s Pool.sentences, f Pool.forms,
  // dq the dialogue's questions, rq the reading's (dealt, never noted as missed: they make sense only beside their text).
  const fnv = (str) => { let x = 2166136261; for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; };
  const seeded = (n, seed) => { // mulberry32 + Fisher-Yates
    const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let x = seed; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const POOLS = ["d", "v", "s", "f"], DECKS = POOLS.concat(["dq", "rq"]), KEEP = 12, ints = (a) => Array.isArray(a) && a.every((x) => Number.isInteger(x) && x >= 0);
  const isObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);
  const has = (a, i) => ((a[1 + (i >> 5)] || 0) >>> (i & 31)) & 1;
  const mark = (a, i, on) => { const w = 1 + (i >> 5); while (a.length <= w) a.push(0); a[w] = (on ? a[w] | (1 << (i & 31)) : a[w] & ~(1 << (i & 31))) >>> 0; };
  let drawn = {}; // "unit|pool" -> indices dealt for the round being built, so a round never holds one item twice
  const Deal = {
    seed: () => Math.floor(Math.random() * 2147483647),
    all() { if (!isObj(Store.s.deal)) Store.s.deal = {}; return Store.s.deal; },
    rec(uid) {
      const all = Deal.all();
      let r = all[uid];
      if (!isObj(r) || !Number.isInteger(r.k)) r = all[uid] = { k: Deal.seed() };
      DECKS.forEach((p) => { if (r[p] !== undefined && !(ints(r[p]) && r[p].length)) delete r[p]; });
      if (!isObj(r.m)) r.m = {};
      POOLS.forEach((p) => { if (r.m[p] !== undefined) { if (ints(r.m[p])) r.m[p] = [...new Set(r.m[p])].slice(-6); else delete r.m[p]; } });
      return r;
    },
    missed(uid, p) { const r = isObj(Store.s.deal) && Store.s.deal[uid]; return isObj(r) && isObj(r.m) && ints(r.m[p]) ? [...new Set(r.m[p])] : []; },
    // want indices of n items, none dealt before in this cycle; o: { pred(i), rank(i) (lower first), missed: how many may be the learner's misses,
    //   group(i): items of different groups take turns (a unit's drills by grammar section), rec: a record kept elsewhere to use
    //   instead of Deal.rec(uid) (js/basics.js), misses: the list of misses to bring back instead of Deal.missed(uid, p) }
    take(uid, p, n, want, o) {
      o = o || {};
      const r = o.rec || Deal.rec(uid), a = r[p] || (r[p] = [0]), taken = drawn[uid + "|" + p] || (drawn[uid + "|" + p] = new Set());
      r.t = I.dayNum(); // only dealing counts as use: a miss noted elsewhere never outranks a unit's deck when records are pruned
      if (a.length > 1 + ((n + 31) >> 5)) a.length = 1 + ((n + 31) >> 5); // a mask longer than its pool (a damaged copy) is cut
      const pred = (i) => !taken.has(i) && (!o.pred || o.pred(i)), out = [];
      want = Math.min(want, [...Array(n).keys()].filter(pred).length);
      const got = (i, again) => { out.push({ i, again }); taken.add(i); mark(a, i, true); };
      const most = Math.min(o.missed || 0, want);
      if (most > 0) (o.misses || Deal.missed(uid, p)).filter((i) => i < n && pred(i)).slice(-most).forEach((i) => got(i, true));
      const order = () => {
        const c = seeded(n, fnv(uid + "|" + p + "|" + r.k + "|" + a[0])).filter((i) => pred(i) && !has(a, i));
        // with rank as well: lower ranks first, the groups taking turns within each rank (typed drills first in p2)
        const rk = o.rank || (() => 0);
        if (o.group) { const turn = {}; return c.map((i, k) => [i, k, (turn[rk(i) + "|" + o.group(i)] = (turn[rk(i) + "|" + o.group(i)] || 0) + 1), rk(i)]).sort((x, y) => x[3] - y[3] || x[2] - y[2] || x[1] - y[1]).map((x) => x[0]); }
        return o.rank ? c.map((i, k) => [i, k]).sort((x, y) => o.rank(x[0]) - o.rank(y[0]) || x[1] - y[1]).map((x) => x[0]) : c;
      };
      let next = order();
      while (out.length < want) {
        if (!next.length) { // every eligible item has been dealt: a new cycle, in a new order
          a[0]++;
          for (let i = 0; i < n; i++) if (pred(i)) mark(a, i, false);
          if (!(next = order()).length) break;
        }
        got(next.shift(), false);
      }
      return out;
    },
    // a first-try answer: a miss goes on the unit's list (at most 6 per pool), a right answer takes it off
    note(key, ok) {
      if (!key || POOLS.indexOf(key.p) < 0 || !Number.isInteger(key.i) || !I.unitById(key.u)) return;
      if (ok && !Deal.missed(key.u, key.p).length) return;
      const r = Deal.rec(key.u), m = r.m[key.p] || [], at = m.indexOf(key.i);
      if (ok ? at < 0 : at >= 0) return;
      if (ok) m.splice(at, 1); else { m.push(key.i); if (m.length > 6) m.shift(); }
      if (m.length) r.m[key.p] = m; else delete r.m[key.p];
      Deal.commit(key.u);
    },
    // keep the KEEP units most recently dealt from (the round just built first; then, among records never dealt from,
    // the one just noted), then save
    commit(noted) {
      const all = Deal.all(), now = Object.keys(drawn).map((k) => k.split("|")[0]);
      const today = I.dayNum(), t = (k) => (isObj(all[k]) && Number.isInteger(all[k].t) && all[k].t <= today ? all[k].t : 0), rank = (k) => (now.indexOf(k) >= 0 ? 2 : k === noted ? 1 : 0);
      Object.keys(all).sort((x, y) => (now.indexOf(y) >= 0) - (now.indexOf(x) >= 0) || t(y) - t(x) || rank(y) - rank(x)).slice(KEEP).forEach((k) => delete all[k]);
      drawn = {};
      Store.save();
    },
  };

  /* ---------- rounds ---------- */
  const keyed = (item, u, p, i, again) => (item ? Object.assign(item, { key: { u: u.id, p, i }, again: !!again }) : null);
  const sizeOf = (u, p) => { const r = raw(u); return p === "d" ? r.drills.length : p === "v" ? r.vocab.length : p === "s" ? Pool.sentences(r).length : p === "dq" ? r.dialogue.questions.length : p === "rq" ? r.reading.questions.length : Pool.forms(r).length; };
  // which sentences a mode may use; dialogue lines only once the unit's dialogue has been met
  const fits = (s, mode, dlg) => (s.src !== "d" || dlg) && (mode === "cloze" ? !!s.cloze : mode === "speak" ? s.dict : s[mode]);
  const MAKE = {
    build: (u, s) => Q.build(u, [s.it, enOf(u, s)]), dict: (u, s) => Q.dictation(u, [s.it, enOf(u, s)]),
    speak: (u, s) => Q.speak(u, [s.it, enOf(u, s)]), mean: (u, s) => Q.meaning(u, s), cloze: (u, s) => Q.cloze(u, s),
  };
  // dealt from the unit's own decks
  const deal = (u, p, want, o) => Deal.take(u.id, p, sizeOf(u, p), want, o);
  // once a unit's drills say which grammar section they practise (g), the sections take turns, so a round is never all one section
  const sectioned = (u) => { const r = raw(u); return r.drills.some((d) => Number.isInteger(d.g)) ? (i) => (Number.isInteger(r.drills[i].g) ? r.drills[i].g : -1) : null; };
  // One deck, two modes: a drill is chosen in p1 and typed in p2 and the weekly check (where typedDrill allows it). The cycle
  // is the deck's own, so every drill still comes once before any comes back, in whichever mode; p1 deals the drills that
  // cannot be typed first and the typed rounds those that can. typed: how many may be typed (0: none, as in p1).
  const drills = (u, n, missed, typed) => {
    const r = raw(u), can = (i) => typedDrill(r.drills[i]);
    let left = typed || 0;
    return deal(u, "d", n, { missed, group: sectioned(u), rank: (i) => (can(i) === !!typed ? 0 : 1) })
      .map(({ i, again }) => { const ty = left > 0 && can(i); if (ty) left--; return keyed(Q.drill(u, u.drills[i], ty), u, "d", i, again); });
  };
  // missing letters for vocab item i where the word allows it, else the given question
  const lettersOr = (u, i, other) => keyed(Q.letters(u, i) || other(), u, "v", i);
  const sent = (u, mode, n, dlg) => {
    const all = Pool.sentences(raw(u));
    // sentences fit for fewer modes go first, so the short ones stay for dictation and word order
    return deal(u, "s", n, { pred: (i) => fits(all[i], mode, dlg !== false), rank: (i) => all[i].modes }).map(({ i }) => keyed(MAKE[mode](u, all[i]), u, "s", i)).filter(Boolean);
  };
  // modes: one per item ("choose", "type", "who"); an item that cannot be asked in its mode is chosen. Typed rounds deal the
  // forms that can be typed first, the others those that cannot.
  const forms = (u, n, modes) => {
    const F = Pool.forms(raw(u)), m = (k) => (modes && modes[k]) || "choose", typed = (modes || []).includes("type");
    return deal(u, "f", n, { rank: (i) => (Pool.typable(F[i]) === typed ? 0 : 1) }).map(({ i }, k) => keyed(Q.form(u, F[i], m(k)), u, "f", i));
  };
  // verb forms where the unit has a conjugation table or a pairs table, word-in-context otherwise (or to make up the number)
  const formsOr = (u, n, modes) => { const f = Pool.forms(raw(u)).length >= 3 ? forms(u, n, modes) : []; return f.concat(sent(u, "cloze", n - f.length)); };
  // a round short of items (a first week has no earlier weeks; a unit with few clozes) is made up with sentences, then drills
  const fill = (u, list, n, dlg) => { if (list.length < n) list = list.concat(sent(u, "mean", n - list.length, dlg)); return list.length < n ? list.concat(drills(u, n - list.length)) : list; };
  const dealt = (items) => { Deal.commit(); return items; };
  // One item from a key, for the learner's misses and for stateless draws (another week, mixed practice).
  function fromKey(u, p, i, again) {
    if (p === "d") return u.drills[i] ? keyed(Q.drill(u, u.drills[i]), u, p, i, again) : null;
    if (p === "f") { const f = Pool.forms(raw(u))[i]; return f ? keyed(Q.form(u, f), u, p, i, again) : null; }
    if (p === "v") return u.vocab[i] ? keyed(Q.vocab(u, u.vocab[i], "en-it"), u, p, i, again) : null;
    const s = Pool.sentences(raw(u))[i];
    const mode = !s ? null : s.cloze ? "cloze" : s.build ? "build" : s.mean ? "mean" : s.dict ? "dict" : null;
    return mode ? keyed(MAKE[mode](u, s), u, p, i, again) : null;
  }
  function stateless(u, what) {
    const all = Pool.sentences(raw(u)), dlg = !!Store.unit(u.id).d, any = (list) => list[Math.floor(Math.random() * list.length)];
    if (what === "d") return fromKey(u, "d", Math.floor(Math.random() * u.drills.length));
    if (what === "vl" || what === "ve") { const i = Math.floor(Math.random() * u.vocab.length); return keyed(Q.vocab(u, u.vocab[i], what === "vl" ? "listen" : "en-it"), u, "v", i); }
    if (what === "fc" && Pool.forms(raw(u)).length >= 3) return fromKey(u, "f", Math.floor(Math.random() * Pool.forms(raw(u)).length));
    const mode = what === "fc" ? "cloze" : what === "b" ? "build" : "mean", s = any(all.filter((x) => fits(x, mode, dlg)));
    return s ? keyed(MAKE[mode](u, s), u, "s", s.i) : null;
  }
  // Items from the four weeks before: the learner's misses there first, then random ones.
  function earlier(u, n) {
    const all = I.allUnits(), at = all.indexOf(raw(u)), prev = all.slice(Math.max(0, at - 4), Math.max(0, at)).map(I.loc), out = [];
    shuffle(prev.flatMap((o) => POOLS.flatMap((p) => Deal.missed(o.id, p).map((i) => [o, p, i])))).forEach(([o, p, i]) => { if (out.length < n) { const it = fromKey(o, p, i, true); if (it) out.push(it); } });
    for (let k = 0; prev.length && out.length < n && k < 4 * n; k++) {
      const it = stateless(prev[Math.floor(Math.random() * prev.length)], ["d", "ve", "d", "fc"][k % 4]);
      if (it && !out.some((x) => x.key.u === it.key.u && x.key.p === it.key.p && x.key.i === it.key.i)) out.push(it);
    }
    return out;
  }

  const Rounds = {
    // Session 1: words and forms.
    p1(u) {
      const vs = deal(u, "v", 14).map(({ i }) => i), vq = (k, dir) => keyed(Q.vocab(u, u.vocab[vs[k]], dir), u, "v", vs[k]);
      // the last word from its missing letters where it can be; the forms: one chosen, one "who?"
      const rest = [].concat([5, 6, 7].map((k) => vq(k, "it-en")), [8, 9, 10].map((k) => vq(k, "listen")), [11, 12].map((k) => vq(k, "en-it")),
        vs.length > 13 ? lettersOr(u, vs[13], () => Q.vocab(u, u.vocab[vs[13]], "en-it")) : null, drills(u, 5), formsOr(u, 2, ["choose", "who"])).filter(Boolean);
      return dealt([Q.match(u, vs.slice(0, 5).map((i) => u.vocab[i]))].concat(shuffle(fill(u, rest, 16, false))));
    },
    // Session 2: sentences, typed gaps and forms, plus a few items from earlier weeks so they keep coming back.
    p2(u) {
      const vs = deal(u, "v", 3).map(({ i }, k) => (k === 0 ? lettersOr(u, i, () => Q.translate(u, u.vocab[i]))
        : keyed(u.vocab[i][0].split(" ").length <= 2 ? Q.translate(u, u.vocab[i]) : Q.vocab(u, u.vocab[i], "en-it"), u, "v", i)));
      // then at most two labelled, unscored items from the Basics steps of this unit the learner has passed (none, and no draws, otherwise)
      return dealt(shuffle(fill(u, [].concat(sent(u, "build", 4), drills(u, 5, 2, 5), formsOr(u, 1, ["type"]), sent(u, "cloze", 1), vs, sent(u, "mean", 2), earlier(u, 4)), 20))).concat(I.Basics ? I.Basics.forRound(u.id, 2) : []);
    },
    dictation(u) { return dealt(sent(u, "dict", 6)); },
    shadow(u) { return dealt(sent(u, "speak", 6)); },
    // The weekly check; a retake brings back up to three of the drills the learner missed. At most five of the sixteen are
    // typed: the dictation, two gaps, a form, a word from its letters.
    quiz(u) {
      const vs = deal(u, "v", 4).map(({ i }, k) => (k === 2 ? lettersOr(u, i, () => Q.vocab(u, u.vocab[i], "en-it")) : keyed(Q.vocab(u, u.vocab[i], k < 3 ? "en-it" : "listen"), u, "v", i)));
      return dealt(shuffle(fill(u, [].concat(drills(u, 7, Store.unit(u.id).q != null ? 3 : 0, 2), formsOr(u, 1, ["type"]), vs, sent(u, "mean", 1), sent(u, "build", 2), sent(u, "dict", 1)), 16)));
    },
    // A visit's comprehension questions, in the order written: 3 of the dialogue's, 4 of the text's. The unit's own block deals
    // them, so another visit brings the others while the unit has more; o.free draws at random and leaves the deck alone (the
    // mock exam); o.shown: the text is on the page already, so it is not repeated above the question (the tutor still gets it).
    listening(u, o) { const c = audioContext(u), text = u.dialogue.lines.map((l) => (l[0] ? l[0] + ": " : "") + l[1]).join("\n"); return asked(u, "dq", u.dialogue.questions, o).map((q) => Q.comp(q, c, { unit: u.id, text })); },
    reading(u, o) {
      const shown = !!(o && o.shown), c = shown ? null : { kind: "text", title: u.reading.title, text: u.reading.text };
      return asked(u, "rq", u.reading.questions, o).map((q) => Q.comp(q, c, { unit: u.id, text: shown ? u.reading.text : undefined }));
    },
    // Mixed practice: up to five of the learner's misses, then distinct random items. Never touches a unit's deck.
    mixed(units, n) {
      const out = [], seen = new Set(), add1 = (it) => { if (!it) return; const k = it.key.u + it.key.p + it.key.i; if (!seen.has(k)) { seen.add(k); out.push(it); } };
      shuffle(units.flatMap((u) => POOLS.flatMap((p) => Deal.missed(u.id, p).map((i) => [u, p, i])))).slice(0, 5).forEach(([u, p, i]) => add1(fromKey(u, p, i, true)));
      const plan = shuffle(["d", "d", "d", "d", "d", "fc", "fc", "b", "b", "b", "m", "m", "vl", "ve", "vl"]);
      for (let k = 0; out.length < n && k < 20 * n; k++) add1(stateless(units[Math.floor(Math.random() * units.length)], plan[k % plan.length]));
      return shuffle(out.slice(0, n));
    },
    // The listening and speaking labs: n distinct sentences from the given units. Never touches a unit's deck.
    lab(kind, units, n) {
      const all = units.flatMap((u) => { const dlg = !!Store.unit(u.id).d; return Pool.sentences(raw(u)).filter((s) => fits(s, "dict", dlg)).map((s) => [u, s]); });
      return pick(all, n).map(([u, s]) => keyed(MAKE[kind === "shadow" ? "speak" : "dict"](u, s), u, "s", s.i));
    },
  };
  const ASK = { dq: 3, rq: 4 };
  const asked = (u, p, list, o) => (o && o.free ? pick([...list.keys()], ASK[p]) : dealt(deal(u, p, ASK[p]).map(({ i }) => i))).sort((a, b) => a - b).map((i) => list[i]);
  function audioContext(u) {
    const names = [...new Set(u.dialogue.lines.map((l) => l[0]))];
    return { kind: "audio", title: u.dialogue.title, note: u.dialogue.setting, lines: I.cast(u.dialogue.lines) };
  }

  /* ---------- the runner ---------- */
  // opts: {title, retry, onFinish({pct, right, total}), onExit, quiet (no result screen)}
  function run(host, items, opts) {
    opts = opts || {};
    const queue = items.map((it) => ({ it, first: true }));
    const total = items.length;
    let pos = 0, right = 0, counted = 0, current = null, answered = false, keyHandler = null;
    const bar = h("div.rbar-fill"), count = h("span.rcount", { dir: "ltr" }); // "1 / 10", also in Hebrew
    const stage = h("div.stage"), foot = h("div.rfoot", { "aria-live": "polite" }); // the result is read out when it appears
    const root = h("div.runner",
      h("div.rtop", h("button.icon-btn", { type: "button", "aria-label": t("Leave this round"), title: t("Leave this round"), onclick: () => { done(); (opts.onExit || (() => {}))(); } }, icon("x")),
        h("div.rbar", bar), count), stage, foot);
    clear(host).append(root);
    const onKey = (e) => {
      if (e.key === "Enter" && answered) { e.preventDefault(); next(); return; }
      if (keyHandler && !answered) keyHandler(e);
    };
    document.addEventListener("keydown", onKey);
    let over = false;
    function done() { over = true; document.removeEventListener("keydown", onKey); Speech.stop(); }

    const api = {
      keys(f) { keyHandler = f; },
      answer(ok, info) {
        if (answered) return; answered = true; info = info || {};
        if (current.first && !current.it.extra) { counted++; if (ok) right++; } // extra: shown and kept by its owner, never scored here (Basics items in a unit's round)
        if (current.first && current.it.key && current.it.type !== "speak") Deal.note(current.it.key, ok);
        if (current.first && current.it.onFirst) current.it.onFirst(ok); // items without a key keep their own record (js/basics.js)
        if (!ok && opts.retry && current.first) queue.push({ it: current.it, first: false });
        clear(foot); foot.className = "rfoot show " + (ok ? "good" : "bad");
        const said = [info.detail ? h("div.rdetail", { dir: "auto" }, info.detail) : null, info.note ? h("div.rnote", { dir: "auto" }, info.note) : null];
        if (info.noteFirst) said.reverse(); // "Also right. The course's form:" comes before the form
        // right or wrong in words in the interface language and an icon, not only by colour; then the Italian title
        const verdict = h("span.verdict", { dir: "auto" }, icon(ok ? "check" : "x"), h("span", ok ? t("Right") : t("Wrong")));
        const body = h("div.rfoot-body", verdict, h("strong", h("span", { dir: "ltr" }, ok ? (info.title || "Giusto!") : (info.title || "Non proprio"))), said); // Italian titles: "Giusto!", not "!Giusto" in Hebrew
        const why = h("div.why", { dir: "auto" });
        const actions = h("div.rfoot-actions");
        if (!ok && current.it.type !== "speak" && current.it.type !== "match") {
          const it = current.it;
          actions.append(AI.slot("explain", () => h("button.btn.ghost.small", { type: "button", onclick: (e) => { e.target.disabled = true; explain(it, info.given, why, !opts.exam); } }, t("Why?"))));
        }
        const go = h("button.btn.primary", { type: "button", onclick: next }, t("Continue"), icon("next"));
        actions.append(go);
        foot.append(body, actions, why);
        if (info.say && !current.it.quiet) Speech.say(info.say); // quiet: a round played without listening says nothing
        go.focus({ preventScroll: true });
      },
      skip() { if (!answered) { answered = true; next(); } },
      // shown but not scored: an answer that may be right but cannot be checked (another word order). No note; with retry
      // it comes back once at the end, still unscored (only the exact order is then shown as right).
      pass(info) {
        if (answered) return; answered = true; info = info || {};
        if (opts.retry && current.first) queue.push({ it: current.it, first: false });
        clear(foot); foot.className = "rfoot show even";
        foot.append(h("div.rfoot-body", h("strong", h("span", { dir: "ltr" }, info.title || "Anche così?")), info.note ? h("div.rnote", { dir: "auto" }, info.note) : null,
          info.detail ? h("div.rdetail", { dir: "auto" }, info.detail) : null), h("div.rfoot-actions", h("button.btn.primary", { type: "button", onclick: next }, t("Continue"), icon("next"))));
        if (info.say && !current.it.quiet) Speech.say(info.say); // quiet: a round played without listening says nothing
        foot.querySelector(".btn.primary").focus({ preventScroll: true });
      },
    };
    function next() {
      Speech.stop(); pos++;
      if (pos >= queue.length) return finish();
      show();
    }
    function show() {
      current = queue[pos]; answered = false; keyHandler = null;
      bar.style.width = Math.round((pos / queue.length) * 100) + "%";
      count.textContent = (pos + 1) + " / " + queue.length;
      foot.className = "rfoot"; clear(foot);
      clear(stage);
      const it = current.it;
      if (!current.first) stage.append(h("div.pill.warn", t("One more try")));
      else if (it.again) stage.append(h("div.pill.warn", t("You missed this one earlier")));
      if (it.badge) stage.append(h("div.pill", it.badge()));
      if (it.context) stage.append(contextPanel(it.context, pos === 0 || queue[pos - 1].it.context !== it.context));
      stage.append(RENDER[it.type](it, api));
      stage.scrollTop = 0;
    }
    function finish() {
      done();
      // nothing scored (every answer shown, skipped or passed): no mark (pct null) and no XP
      const pct = counted ? Math.round((right / counted) * 100) : total ? null : 100;
      const xp = pct == null ? 0 : right * 10 + (pct >= 90 ? 20 : 0);
      if (xp) Store.addXP(xp);
      const res = { pct, right, total: counted, xp };
      if (opts.quiet) return opts.onFinish && opts.onFinish(res);
      clear(host).append(h("div.result",
        h("div.eyebrow", opts.title || t("Round complete")),
        h("div.score", { dir: "ltr" }, h("span.it", pct == null ? "–" : String(pct)), pct == null ? null : h("small", "%")),
        h("p.lead", h("span.it", { dir: "ltr" }, pct == null ? "Fatto." : pct >= 90 ? "Bravissimo!" : pct >= 70 ? "Ben fatto!" : "Continua così, ci sei quasi.")),
        h("p.muted", t("{r} of {n} right on the first try", { r: right, n: counted }), " · ", h("span", { dir: "ltr" }, "+" + xp + " XP")),
        opts.resultNote ? h("p.muted", opts.resultNote(res)) : null,
        h("div.row.center", h("button.btn.primary", { type: "button", onclick: () => opts.onFinish && opts.onFinish(res) }, t("Continue"), icon("next")))));
    }
    if (!total) { finish(); return { stop: done, get busy() { return !over; } }; }
    show();
    return { stop: done, get busy() { return !over; } };
  }

  function contextPanel(c, fresh) {
    if (c.kind === "text") return h("details.ctx", { open: true }, h("summary", c.title), h("div.reading.it", c.text.split(/\n{2,}/).map((p) => h("p", p))));
    const p = h("div.ctx.audio", h("div", h("div.eyebrow", t("Listening")), h("strong.it", c.title), c.note ? h("div.muted", { dir: "auto" }, c.note) : null),
      sayBtn(c.lines, { big: true, label: fresh ? t("Play") : t("Play again"), tutor: c.tutor }));
    return p;
  }

  // The text a comprehension question is about: the reading, or the listening text's lines (at most PASSAGE characters).
  const PASSAGE = 2000;
  const passageOf = (item) => {
    const c = item.context, text = item.source || (c && c.kind === "text" ? c.text : c && c.lines ? c.lines.map((l) => l.text).join("\n") : "");
    return text.length > PASSAGE ? text.slice(0, PASSAGE) + "…" : text;
  };
  // withText: false in a mock exam, where the passage could help with the section's other questions.
  async function explain(item, given, out, withText) {
    out.textContent = t("Thinking…");
    const level = item.level || I.levelOf({ id: item.unit || "a1" }), passage = withText ? passageOf(item) : "";
    given = given && String(given).slice(0, 300); // a typed answer can be any length; the task's size is fixed
    const about = item.about ? item.about : item.type === "build" ? "Translate into Italian: \"" + item.en + "\". Correct answer: \"" + item.it + "\"."
      : item.type === "type" ? (item.audio ? "Dictation of: \"" + item.answer + "\"." : "Translate \"" + item.prompt + "\" into Italian. Correct answer: \"" + item.answer + "\".")
      : "Question: \"" + (item.prompt || item.audio) + "\". Options: " + item.options.map((o) => o.label).join(" | ") + ". Correct answer: \"" + item.options[item.answer].label + "\"." +
        (item.sub ? " The learner was shown this meaning: \"" + String(item.sub).slice(0, 300) + "\"." : ""); // a cloze's translation is what decides it
    try {
      await AI.text("You are a patient Italian teacher. A learner at level " + level + " got an exercise wrong. " + about +
        (item.rules ? " Rules that apply: " + item.rules : "") +
        (passage ? "\nThe question is about this text:\n\"\"\"\n" + passage + "\n\"\"\"\n" : "") +
        (given ? " The learner answered: \"" + given + "\"." : "") + (item.grammar ? " Grammar topic of the unit: " + item.grammar + "." : "") +
        " In at most 50 words, in " + I.explainIn() + ", explain why the correct answer is right" + (passage ? " (point to the part of the text that shows it)" : "") + " and what was wrong with the learner's answer. If you state a rule, give its real scope, not \"always\" unless it is. Plain text, no markdown.",
        { kind: "explain", modelTier: "quick", signal: AI.signal(), onText: ({ text }) => { out.textContent = text; } });
    } catch (e) { out.textContent = AI.say(e.code); }
  }

  // was the last input a key (not a pointer)? Then a question without number keys focuses its first option.
  let byKeys = false;
  document.addEventListener("keydown", () => { byKeys = true; }, true);
  document.addEventListener("pointerdown", () => { byKeys = false; }, true);

  /* ---------- renderers ---------- */
  const RENDER = {
    choice(it, api) {
      // an option may carry node() (a picture shown instead of its label; the label stays the text for feedback and the tutor)
      // it.nokeys: no number badges or keys (on digit options, pressing 3 for "tre" would choose option 3). Its first option
      // takes the focus only for someone using the keyboard, and Enter on an option is ignored when held or within 400 ms
      // of the question appearing (the Enter that pressed Continue must not answer the next question).
      const shownAt = Date.now(), askId = "ask-" + shownAt + "-" + Math.floor(Math.random() * 1e6);
      const early = (e) => { if (e.key === "Enter" && (e.repeat || Date.now() - shownAt < 400)) { e.preventDefault(); e.stopPropagation(); } };
      const btns = it.options.map((o, i) => h("button.opt" + (o.it ? ".it" : ""), { type: "button", dir: o.it ? "ltr" : "auto", onclick: () => choose(i), onkeydown: it.nokeys ? early : null }, it.nokeys ? null : h("kbd", String(i + 1)), o.node ? o.node() : h("span", o.label)));
      function choose(i) {
        if (btns[0].disabled) return;
        btns.forEach((b, j) => { b.disabled = true; if (j === it.answer) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
        api.answer(i === it.answer, { detail: it.after || it.options[it.answer].label, given: it.options[i].label, say: it.sayAfter });
      }
      if (!it.nokeys) api.keys((e) => { const n = Number(e.key); if (n >= 1 && n <= btns.length) choose(n - 1); });
      else if (byKeys) setTimeout(() => { if (btns[0].isConnected && !btns[0].disabled) btns[0].focus({ preventScroll: true }); }, 30); // no number keys: Tab and Enter instead
      if (it.audio && it.hidden) Speech.say(it.audio);
      return h("div.q", h("div.ask", { id: askId }, it.ask), it.pic ? it.pic() : null,
        it.prompt ? h("div.prompt" + (it.promptIt ? ".it" : ""), { dir: it.promptIt ? "ltr" : "auto" }, it.prompt, it.audio && !it.hidden ? sayBtn(it.audio) : null) : null,
        it.audio && it.hidden ? listenRow(it.audio, true) : null,
        it.sub ? h("div.sub", { dir: "auto" }, it.sub) : null, h("div.opts" + (it.options.some((o) => o.node) ? ".pics" : ""), { role: "group", "aria-labelledby": askId }, btns));
    },
    type(it, api) {
      // no phone autocorrect or capitals: the strict checks would mark the rewritten Italian wrong
      // Italian (and digits) always left to right, also in Hebrew
      const shownAt = Date.now(), askId = "ask-" + shownAt + "-" + Math.floor(Math.random() * 1e6);
      const input = h("input.answer.it", { type: "text", id: "answer-input", dir: "ltr", autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", lang: it.digits ? null : "it",
        inputmode: it.inputmode || (it.digits ? "numeric" : null), placeholder: it.digits ? t("Type the digits") : t("Type in Italian"), "aria-label": t("Your answer"), "aria-describedby": askId });
      const check = h("button.btn.primary", { type: "button", onclick: submit }, t("Check"));
      function submit() {
        if (input.disabled || !input.value.trim()) return;
        let g = it.grade ? it.grade(input.value) : I.grade(input.value, it.answer); // it.grade: the item's own check ("alt", "joined": js/basics.js; I.gradeForm)
        let own = null; // an item's grade may also be { g, note }: its own note for this answer
        if (g && typeof g === "object") { own = g.note; g = g.g; }
        if (g === "wrong") g = "no"; // I.gradeForm's word for it
        if (g === "no" && it.article) g = I.grade(input.value, it.answer.replace(/^(il|lo|la|i|gli|le|un|uno|una) |^(l'|un')/i, "")) === "ok" ? "article" : "no";
        input.disabled = true; check.disabled = true;
        const note = { accent: t("Right letters, but check the accents."), typo: t("Almost: one small spelling slip."), article: t("Right word. Learn it with its article."),
          alt: t("Also right. The course's form:"), joined: t("Right. In Italian a number is written as one word."), bare: t("Right. Learn it with its article:") }[g] || own;
        // said after: never digits ("17"); an item may name its words (sayAfter)
        api.answer(g !== "no", { detail: it.after || it.answer, note, noteFirst: g === "alt" || g === "bare", given: input.value, say: it.audio ? null : it.sayAfter || (it.digits ? null : it.answer) });
      }
      // Enter held down does not check an answer. (The Enter that pressed Continue cannot reach this input: it is focused
      // 30 ms after the question is drawn, and an empty answer is never checked.)
      input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !input.disabled) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) submit(); } });
      if (it.audio) Speech.say(it.audio);
      setTimeout(() => input.focus({ preventScroll: true }), 30);
      // promptLabel: what a screen reader says for a prompt that is not words (a pattern of letters and blanks)
      const prompt = it.prompt ? h("div.prompt" + (it.promptIt ? ".it" : "") + (it.letters ? ".pattern" : ""), { dir: it.promptIt ? "ltr" : "auto" }, it.promptLabel ? h("span", { role: "img", "aria-label": it.promptLabel }, it.prompt) : it.prompt) : null;
      return h("div.q", h("div.ask", { id: askId }, it.ask), it.pic ? it.pic() : null, prompt, it.audio ? listenRow(it.audio, true) : null,
        it.sub ? h("div.sub", { dir: "auto" }, it.sub) : null, input, it.digits ? null : accentBar(input), h("div.row", check));
    },
    build(it, api) {
      const line = h("div.build-line.it", { "aria-label": t("Your sentence") }), bank = h("div.bank");
      const check = h("button.btn.primary", { type: "button", disabled: true, onclick: submit }, t("Check"));
      const tiles = it.tiles.map((w) => { const b = h("button.tile.it", { type: "button", onclick: () => { if (check.dataset.done) return; (b.parentNode === bank ? line : bank).append(b); check.disabled = !line.children.length; } }, w); return b; });
      add(bank, tiles);
      function submit() {
        const given = [...line.children].map((b) => b.textContent).join(" ");
        check.dataset.done = "1"; check.disabled = true;
        const bag = (x) => I.norm(x).split(" ").sort().join(" ");
        // the same words in another order: often right too, and nothing here can tell, so it is shown, not scored
        if (!it.exact && I.grade(given, it.it) === "no" && bag(given) === bag(it.it)) return api.pass({ note: t("Another order can also be right. The course's sentence:"), detail: it.it + " = " + it.en, say: it.it });
        api.answer(I.grade(given, it.it) !== "no", { detail: it.it, given, say: it.it });
      }
      return h("div.q", h("div.ask", it.ask || t("Build the sentence in Italian")), it.en ? h("div.prompt", { dir: "auto" }, it.en) : null, line, bank, h("div.row", check));
    },
    speak(it, api) {
      const heard = h("div.heard", { "aria-live": "polite" }), tries = { n: 0 };
      const target = h("div.prompt.it.speak-target", it.it.split(/\s+/).map((w) => h("span", w + " ")));
      const actions = h("div.row.wrap");
      const judge = (text, reason, score) => {
        if (!text) { heard.textContent = t("Nothing heard. Try again, a little closer to the microphone."); return; }
        tries.n++;
        const m = I.speechMatch(text, it.it);
        // With pronunciation scores (the course server), a word counts only if it was heard and said well.
        if (score) {
          const poor = score.words.filter((w) => w.error === "Mispronunciation" || w.error === "Omission").flatMap((w) => I.speechMatch("", w.word).tokens);
          m.hits = m.hits.map((hit, i) => { const at = poor.indexOf(m.tokens[i]); if (at < 0) return hit; poor.splice(at, 1); return false; });
          m.score = m.hits.length ? m.hits.filter(Boolean).length / m.hits.length : 0;
        }
        // colour each written word by whether its tokens were heard
        let k = 0;
        [...target.children].forEach((span) => { const n = I.speechMatch("", span.textContent).tokens.length; const ok = m.hits.slice(k, k + n).every(Boolean); k += n; span.className = ok ? "hit" : "miss"; });
        heard.textContent = t("Heard:") + " " + text + (score && score.overall != null ? " · " + t("Pronunciation: {n} out of 100", { n: score.overall }) : "");
        if (m.score >= 0.75) api.answer(true, { title: m.score === 1 ? "Perfetto!" : "Bene!", detail: it.it + " = " + it.en });
        else if (tries.n >= 3) api.answer(false, { title: "Ci riproviamo dopo", detail: it.it + " = " + it.en });
      };
      if (Speech.canListen()) {
        actions.append(micBtn({ onText: (x) => { heard.textContent = x; }, onEnd: judge }, { autoStop: true, ref: it.it }),
          h("button.btn.ghost.small", { type: "button", onclick: () => api.skip() }, t("I can't speak right now")));
      } else {
        actions.append(h("div.selfrate", h("span.muted", t("Say it aloud, compare with the recording, then rate yourself:")),
          h("div.row.wrap", h("button.btn.ghost", { type: "button", onclick: () => api.answer(false, { title: "Ci riproviamo dopo", detail: it.it }) }, t("Not yet")),
            h("button.btn.primary", { type: "button", onclick: () => api.answer(true, { title: "Bene!", detail: it.it + " = " + it.en }) }, t("I said it well")))));
      }
      Speech.say(it.it);
      return h("div.q", h("div.ask", t("Listen, then say it aloud")), target, h("div.sub", { dir: "auto" }, it.en), listenRow(it.it, true), heard, actions);
    },
    match(it, api) {
      let sel = null, left = it.pairs.length, slips = 0;
      const mk = (text, i, side) => { const b = h("button.tile.m" + (side ? "" : ".it"), { type: "button", dir: side && !it.ltr ? "auto" : "ltr", onclick: () => tap(b, i, side) }, text); return b; }; // it.ltr: the right column is digits
      const A = it.pairs.map((p, i) => mk(p[0], i, 0)), B = shuffle(it.pairs.map((p, i) => mk(p[1], i, 1)));
      function tap(b, i, side) {
        if (b.disabled) return;
        if (!side && !it.quiet) Speech.say(it.pairs[i][0]);
        if (!sel || sel.side === side) { sel && sel.b.classList.remove("sel"); sel = { b, i, side }; b.classList.add("sel"); return; }
        if (sel.i === i) { [b, sel.b].forEach((x) => { x.disabled = true; x.classList.remove("sel"); x.classList.add("right"); }); left--; }
        else { slips++; const o = sel.b; [b, o].forEach((x) => x.classList.add("wrong")); setTimeout(() => [b, o].forEach((x) => x.classList.remove("wrong", "sel")), 500); }
        sel = null;
        if (!left) api.answer(slips <= 1, { title: slips <= 1 ? "Giusto!" : "Fatto", detail: slips ? t("{n} slips", { n: slips }) : "" });
      }
      return h("div.q", h("div.ask", it.ask || t("Match each Italian word with its meaning")), h("div.match", h("div.col", A), h("div.col", B)));
    },
  };

  Object.assign(I, { icon, sayBtn, listenRow, micBtn, accentBar, Rounds, Q, Pool, Deal, run, audioContext });
})();
