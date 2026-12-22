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
  // an item's text in the item's own voice: an item with g (Le basi: one voice per topic) says every line in that voice;
  // without it the text goes as it is (Speech.say's own rule)
  const voiced = (it, s) => (s && it && it.g && typeof s === "string" ? [{ text: s, g: it.g }] : s);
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
  // input: the text field, or a function giving the one in use (a form of several fields)
  function accentBar(field) {
    return h("div.accents", { "aria-label": t("Accented letters") }, ["à", "è", "é", "ì", "ò", "ù"].map((c) =>
      h("button", { type: "button", tabIndex: -1, onclick: () => {
        const input = typeof field === "function" ? field() : field;
        if (!input || input.disabled) return;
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
        return { type: "type", form: true, unit: unit.id, ik: "typed", ask: t("Type the missing word"), prompt, promptIt: true, sub: d.en, answer: d.a, after: whole, sayAfter: whole, grammar,
          grade: (g) => I.gradeForm(g, d.a, d.also),
          about: "Fill the gap, typed (no options): \"" + prompt + "\" (meaning: \"" + String(d.en).slice(0, 300) + "\"). Correct answer: \"" + d.a + "\"" + (d.also && d.also.length ? ", also accepted: \"" + d.also.join("\", \"") + "\"" : "") + "." };
      }
      const opts = shuffle(d.options);
      return { type: "choice", unit: unit.id, ik: "drill", ask: t("Fill the gap"), prompt: d.q, promptIt: true, sub: d.en, options: opts.map((o) => ({ label: o, it: true })), answer: opts.indexOf(d.a), after: whole, sayAfter: whole, grammar };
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
    // A question in Italian (a unit with qlang "it": it carries `en`, its gloss in the interface language) is shown in
    // Italian, its instruction too, and the gloss comes after the answer.
    comp(q, context, from) {
      from = from || {};
      const it = q.en != null;
      return { type: "choice", ik: "comp", itAsk: it, ask: t("Choose the right answer"), prompt: q.q, promptIt: it, options: q.options.map((o) => ({ label: o, it })), answer: q.a, context, unit: from.unit, level: from.level, source: from.text, note: it ? q.en : undefined };
    },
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
  // typed: false takes a drill out of the closed-set rule (a second right answer that `also` cannot list safely)
  const typedDrill = (d) => d.typed !== false && (d.typed === true || typeof d.base === "string" || closedSet(d));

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
        const voice = s.src !== "d" || !s.who || ((r.dialogue.cast || {})[s.who] || I.genderOf(s.who)) === voiceOf(s.it); // the dialogue's cast names it
        const first = best[I.norm(s.it)] === s.i, ok = first && voice && !ODD.test(s.it), n = s.it.trim().split(/\s+/).length;
        s.ok = ok; s.n = n; s.ens = words(s.en); s.itw = words(s.it); s.enn = String(s.en).split(/\s+/).length;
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
    // The `pairs` tables are in Pool.pairs (deck "fp").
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
      return (POOL["f" + r.id] = out);
    },
    // The `pairs` items, section by section (both ways: `dir` 0 from the first column to the second, 1 back): their own
    // deck "fp", so a conjugation table added later never moves them, nor they the forms.
    pairs(r) {
      if (POOL["fp" + r.id]) return POOL["fp" + r.id];
      const out = [];
      r.grammar.forEach((g, gi) => { pairsOf(g).forEach((p) => out.push(Object.assign({ gi, pair: g.pairs }, p))); });
      return (POOL["fp" + r.id] = out);
    },
    // Missing letters: a single-word headword (no article, lower-case letters only, 4 or more), the hard letters hidden:
    // a double consonant, gn, gl, sc, ch, gh, qu, an h, a final accent (the first two such places), else two consonants
    // (the first two after the first letter). { word, article, pattern, hidden } or null.
    letters(v) {
      const w = headOf(v), art = kind(v) === "n" ? articleOf(v).trim() : ""; // "il", not "il " (shown as "il fi_e_tra")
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
    // Does the unit have any of the written formats (`tasks`, `tf`, `order`)? Only such units get them, and the generated
    // sorts, in their rounds; every other unit's rounds stay as they were.
    formats: (r) => !!((r.tasks && r.tasks.length) || (r.dialogue && (r.dialogue.tf || r.dialogue.order)) || (r.reading && (r.reading.tf || r.reading.order))),
    // A text's sentences, as `order` on a reading counts them: paragraphs, then a break after . ! ? before a capital.
    // tools/validate.js splits the same way.
    textSentences: (text) => String(text).split(/\n{2,}/).flatMap((p) => p.trim().split(/(?<=[.!?])\s+(?=\p{Lu})/u)).filter(Boolean),
    // Deck "x": true or false (F4), ordering (F6) and the generated sorts (F5), in fixed slots, so each list can grow at its
    // end without moving another's (saved progress points at a slot): XS. An entry is null where the unit has nothing.
    marks(r) {
      if (POOL["x" + r.id]) return POOL["x" + r.id];
      const out = new Array(XS.n).fill(null), d = r.dialogue || {}, rd = r.reading || {};
      (d.tf || []).slice(0, 16).forEach((x, j) => { out[XS.dtf + j] = { kind: "tf", src: "d", j }; });
      (rd.tf || []).slice(0, 16).forEach((x, j) => { out[XS.rtf + j] = { kind: "tf", src: "r", j }; });
      (d.order || []).slice(0, 8).forEach((x, j) => { out[XS.dord + j] = { kind: "order", src: "d", j }; });
      (rd.order || []).slice(0, 8).forEach((x, j) => { out[XS.rord + j] = { kind: "order", src: "r", j }; });
      out[XS.gender] = Pool.gender(r); out[XS.speaker] = Pool.speaker(r);
      return (POOL["x" + r.id] = out);
    },
    // Generated sort: masculine or feminine, from the unit's nouns with il, lo, la, i, gli or le (not l', which tells
    // nothing; not words that name a person of either sex: -ista, -ante, -ente...; not a word that has the other article
    // anywhere in the course). Shown without the article. 6-8 nouns, at least 2 a side, or null.
    gender(r) {
      const both = new Set(), seen = {}, items = [];
      I.allUnits().forEach((o) => o.vocab.forEach((v) => { const m = v[0].match(/^(il|lo|la|i|gli|le) (\p{Ll}+)$/u); if (!m) return; const g = /^(la|le)$/.test(m[1]) ? 1 : 0; if (seen[m[2]] != null && seen[m[2]] !== g) both.add(m[2]); seen[m[2]] = g; }));
      r.vocab.forEach((v) => {
        const m = v[0].match(/^(il|lo|la|i|gli|le) (\p{Ll}+)$/u);
        if (!m || both.has(m[2]) || /(ista|isti|iste|ante|anti|ente|enti|ese|esi|ote|oti|ane|ani|ega|eta|atra|ide|cida)$/.test(m[2]) || items.some((x) => x[0] === m[2])) return;
        items.push([m[2], /^(la|le)$/.test(m[1]) ? 1 : 0]);
      });
      const side = (b) => items.filter((x) => x[1] === b).slice(0, 4), m = side(0), f = side(1);
      const take = m.concat(f, items.filter((x) => !m.includes(x) && !f.includes(x))).slice(0, 8);
      if (take.length < 6 || take.filter((x) => x[1] === 0).length < 2 || take.filter((x) => x[1] === 1).length < 2) return null;
      return { kind: "sort", rule: "gender", items: take };
    },
    // Generated sort: who says it, from the dialogue's two speakers: lines of 4 words or more that only one of them says,
    // at most 4 a speaker, at least 2 each and 6 in all, or null. Only after the dialogue has been met.
    speaker(r) {
      const L = r.dialogue.lines, names = [...new Set(L.map((l) => l[0]).filter(Boolean))];
      if (names.length !== 2) return null;
      const said = (l) => L.filter((o) => I.norm(o[1]) === I.norm(l[1])).map((o) => o[0]);
      const ok = (l) => l[0] && l[1].trim().split(/\s+/).length >= 4 && new Set(said(l)).size === 1 && !ODD.test(l[1]);
      const take = names.flatMap((n, b) => L.filter((l) => l[0] === n && ok(l)).slice(0, 4).map((l) => [l[1], b]));
      if (take.length < 6 || names.some((n, b) => take.filter((x) => x[1] === b).length < 2)) return null;
      return { kind: "sort", rule: "speaker", bins: names, items: take };
    },
  };
  // the slots of deck "x" (Pool.marks): 16 true/false statements on the dialogue, 16 on the reading, 8 ordering runs on
  // each, then the two generated sorts
  const XS = { dtf: 0, rtf: 16, dord: 32, rord: 40, gender: 48, speaker: 49, n: 50 };
  // a sentence's English in the interface language
  const enOf = (u, s) => (s.src === "v" ? u.vocab[s.j][3] : s.src === "g" ? u.grammar[s.gi].examples[s.j][1] : s.src === "d" ? u.dialogue.lines[s.j][2] : u.phrases[s.j][1]);

  /* ---------- In pratica (tools/SCHEMA.md): the transaction (`pratica`), everyday texts (`realia`), monologues (`listen`) ---------- */
  // Does the unit have any of it? Only such a unit gets the session "In pratica" (tx, pt, p3) and the 20-question weekly
  // check; every other unit plays exactly as before.
  const practical = (r) => !!(r && (r.pratica || (r.realia && r.realia.length) || (r.listen && r.listen.length)));
  // A realia's render shape, by its type: labelled rows, a grid, lines of text, a form with fields, a map drawn from data.
  const SHAPE = { form: "form", table: "grid", card: "rows", ticket: "rows", notice: "text", sign: "text", signs: "text", ad: "text", steps: "text", poster: "text", map: "map" };
  // Every word a realia shows (its proofs are quoted from it; the tutor's "Why?" gets it); tools/validate.js has the same.
  const realiaText = (x) => [x.title].concat(x.head || [], (x.rows || []).map((r) => r.join(" ")), x.lines || [], (x.fields || []).map((f) => f[0] + (f[1] != null ? ": " + f[1] : "")), x.source ? [x.source] : [],
    (x.streets || []).map((y) => y[0]), (x.places || []).map((y) => y[0]), (x.routes || []).map((y) => y[0])).filter(Boolean).join("\n");
  // Deck "pq" in fixed slots, so each list may grow at its end without moving another (saved progress points at a slot):
  // the transaction's true/false 0-15, its ordering runs 16-19, "what do you answer?" 20-31 (its learner's lines that
  // answer the other speaker, in order); each of up to 4 realia 24 slots from 32 (true/false 0-15, questions 16-23); each
  // of up to 4 monologues 24 slots from 128 (the same); a form to fill in 224-227 (by the realia's index). Dealt with their
  // text, never noted as missed (like dq and rq).
  const PS = { ptf: 0, pord: 16, prep: 20, real: 32, lis: 128, form: 224, per: 24, n: 228 };
  // Italian instructions, shown (with the interface language under them) on items asked in Italian: a unit with
  // `qlang: "it"` (its comprehension items) and the mock exam of a level with its own exam tasks.
  const IT_ASK = { tf: "Vero o falso?", comp: "Scegli la risposta giusta.", reply: "Che cosa rispondi?", gap: "Ascolta e scrivi la parola che manca.", form: "Completa il modulo.",
    order: "Metti in ordine.", drill: "Completa la frase.", typed: "Scrivi la parola che manca.", passage: "Completa il testo.", transform: "Trasforma la frase.", match: "Abbina le due parti.", sort: "Metti ogni elemento nel gruppo giusto." };
  Object.assign(Pool, {
    practical, realiaText, SHAPE, PS,
    // "What do you answer?": the learner's lines that answer the other speaker's line before them, when the learner has
    // at least three different lines (the right one and two others are the options).
    replies(r) {
      const pr = r.pratica;
      if (!pr || !pr.learner) return [];
      if (new Set(pr.lines.filter((l) => l[0] === pr.learner).map((l) => I.norm(l[1]))).size < 3) return [];
      return pr.lines.map((l, j) => j).filter((j) => j > 0 && pr.lines[j][0] === pr.learner && pr.lines[j - 1][0] !== pr.learner);
    },
    practice(r) {
      if (POOL["pq" + r.id]) return POOL["pq" + r.id];
      const out = new Array(PS.n).fill(null), pr = r.pratica;
      if (pr) {
        (pr.tf || []).slice(0, 16).forEach((x, j) => { out[PS.ptf + j] = { kind: "tf", src: "p", j }; });
        (pr.order || []).slice(0, 4).forEach((x, j) => { out[PS.pord + j] = { kind: "order", src: "p", j }; });
        Pool.replies(r).slice(0, 12).forEach((j, k) => { out[PS.prep + k] = { kind: "reply", src: "p", j }; });
      }
      (r.realia || []).slice(0, 4).forEach((x, k) => {
        (x.tf || []).slice(0, 16).forEach((y, j) => { out[PS.real + k * PS.per + j] = { kind: "tf", src: "r", k, j }; });
        (x.questions || []).slice(0, 8).forEach((y, j) => { out[PS.real + k * PS.per + 16 + j] = { kind: "q", src: "r", k, j }; });
        if (x.type === "form" && x.source && (x.fields || []).some((f) => f[1] != null)) out[PS.form + k] = { kind: "form", src: "r", k, audio: !!x.voice };
      });
      (r.listen || []).slice(0, 4).forEach((x, k) => {
        (x.tf || []).slice(0, 16).forEach((y, j) => { out[PS.lis + k * PS.per + j] = { kind: "tf", src: "l", k, j, audio: true }; });
        (x.questions || []).slice(0, 8).forEach((y, j) => { out[PS.lis + k * PS.per + 16 + j] = { kind: "q", src: "l", k, j, audio: true }; });
      });
      return (POOL["pq" + r.id] = out);
    },
    // F9 gap dictation: a sentence of the unit (Pool.sentences, by its index) that holds exactly one of the unit's
    // single-word headwords (4 letters or more), once; the word is the gap. { [index]: { word, at, len } }.
    gaps(r) {
      if (POOL["g" + r.id]) return POOL["g" + r.id];
      const heads = [...new Set(r.vocab.map(headOf).filter((w) => /^\p{Ll}{4,}$/u.test(w)))], out = {};
      Pool.sentences(r).forEach((s) => {
        if (!s.ok || s.n < 4 || s.n > 14) return;
        const hits = heads.map((w) => findWord(s.it, w)).filter((x) => x.length);
        if (hits.length !== 1 || hits[0].length !== 1) return;
        const m = hits[0][0], at = m.index + m[1].length;
        out[s.i] = { word: m[2], at, len: m[2].length };
      });
      return (POOL["g" + r.id] = out);
    },
  });
  // The kinds of monologue, named for the learner.
  /* i18n:start */
  const LISTEN_KIND = { announcement: "Announcement", machine: "Answering machine", voicemail: "Voicemail", forecast: "Weather forecast", message: "Message", guide: "Guide", radio: "Radio" };
  const REALIA_KIND = { form: "Form", table: "Table", card: "Card", ticket: "Ticket", notice: "Notice", sign: "Sign", signs: "Signs", ad: "Advert", steps: "Instructions", poster: "Poster", map: "Street map" };
  /* i18n:end */
  // A realia as a figure: Italian, left to right also in Hebrew; tables are real tables (th scope); a grid scrolls inside
  // its own box on a phone. o.filled: a form shows its answers.
  function realiaNode(x, o) {
    const shape = SHAPE[x.type];
    let body;
    if (shape === "rows") body = h("table.realia-rows", h("tbody", x.rows.map((r) => h("tr", h("th", { scope: "row" }, r[0]), h("td", r[1])))));
    else if (shape === "grid") body = h("div.realia-scroll", { tabindex: "0", role: "region", "aria-label": x.title }, h("table.realia-grid", h("thead", h("tr", x.head.map((c) => h("th", { scope: "col" }, c)))),
      h("tbody", x.rows.map((r) => h("tr", r.map((c, j) => (j === 0 ? h("th", { scope: "row" }, c) : h("td", c))))))));
    else if (shape === "text") body = x.type === "steps" ? h("ol.realia-lines", x.lines.map((l) => h("li", l))) : x.type === "signs" ? h("div.realia-signs", x.lines.map((l) => h("p.realia-sign", l)))
      : h("div.realia-lines", x.lines.map((l, j) => h(j === 0 ? "p.realia-head" : "p", l)));
    else if (shape === "map") body = mapNode(x, o);
    else body = h("div.realia-fields", x.fields.map((f) => h("div.realia-field", h("span.realia-label", f[0]), h("span.realia-value", o && o.filled && f[1] != null ? f[1] : ""))));
    return h("figure.realia.realia-" + shape + ".it", { dir: "ltr", lang: "it" },
      h("figcaption", h("span.realia-kind", { dir: "auto", lang: I.lang() }, t(REALIA_KIND[x.type] || "Notice")), h("span.realia-title", x.title)), body);
  }
  // A map (type "map", tools/SCHEMA.md) drawn from its data, no images: streets as bands on a grid of 12 x 8, places as
  // dots with their names, and under it the routes in Italian, each with "Show the route" (o.paths: only where the map
  // is read, never beside a question it would answer). The drawing is hidden from screen readers, which get the streets
  // and each place with its nearest street instead. Italian, left to right also in Hebrew (the figure's dir).
  let mapN = 0;
  function mapNode(x, o) {
    const NS = "http://www.w3.org/2000/svg", C = 40, M = 26, W = 12 * C + 2 * M, H = 8 * C + 2 * M, at = (v) => M + v * C, id = "map" + (++mapN);
    const el = (tag, attrs, ...kids) => { const e = document.createElementNS(NS, tag); Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v)); kids.forEach((k) => e.append(k)); return e; };
    const svg = el("svg", { viewBox: "0 0 " + W + " " + H, class: "map-svg", "aria-hidden": "true", focusable: "false" }, el("rect", { x: 0, y: 0, width: W, height: H, class: "map-ground", rx: 10 }));
    x.streets.forEach(([, a, b]) => svg.append(el("line", { x1: at(a[0]), y1: at(a[1]), x2: at(b[0]), y2: at(b[1]), class: "map-street" })));
    x.streets.forEach(([name, a, b]) => {
      let ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; if (ang > 90) ang -= 180; if (ang <= -90) ang += 180; // never upside down
      const mx = (at(a[0]) + at(b[0])) / 2, my = (at(a[1]) + at(b[1])) / 2;
      svg.append(el("text", { x: mx, y: my, dy: "0.35em", class: "map-street-name", "text-anchor": "middle", transform: "rotate(" + ang.toFixed(1) + " " + mx + " " + my + ")" }, name));
    });
    const routes = (x.routes || []).map((r) => (Array.isArray(r[3]) ? el("polyline", { points: r[3].map((p) => at(p[0]) + "," + at(p[1])).join(" "), class: "map-route", style: "display:none" }) : null));
    routes.forEach((r) => { if (r) svg.append(r); });
    x.places.forEach(([name, px, py]) => {
      const right = px > 8;
      svg.append(el("circle", { cx: at(px), cy: at(py), r: 7, class: "map-place" }), el("text", { x: at(px) + (right ? -11 : 11), y: at(py), dy: "0.35em", "text-anchor": right ? "end" : "start", class: "map-place-name" }, name));
    });
    // for screen readers: each place with the street nearest to it
    const near = (px, py) => { let best = null, d = Infinity; x.streets.forEach(([name, a, b]) => { const vx = b[0] - a[0], vy = b[1] - a[1], k = Math.max(0, Math.min(1, ((px - a[0]) * vx + (py - a[1]) * vy) / (vx * vx + vy * vy))), dd = Math.hypot(a[0] + k * vx - px, a[1] + k * vy - py); if (dd < d) { d = dd; best = name; } }); return best; };
    const sr = h("div.sr", h("p", h("span", { lang: I.lang(), dir: "auto" }, t("Streets") + ": "), x.streets.map((s) => s[0]).join(", ")),
      h("p", { lang: I.lang(), dir: "auto" }, t("Places on the map, with the nearest street") + ":"), h("ul", x.places.map(([name, px, py]) => h("li", name + " – " + near(px, py)))));
    const list = (x.routes || []).length ? h("ol.realia-routes", x.routes.map((r, i) => h("li", h("span", r[0]), o && o.paths && routes[i] ? h("button.btn.ghost.small.map-show", { type: "button", "aria-pressed": "false", lang: I.lang(), dir: "auto", onclick: (e) => {
      const on = routes[i].style.display === "none";
      routes.forEach((y, j) => { if (y) y.style.display = on && j === i ? "" : "none"; });
      e.currentTarget.closest("ol").querySelectorAll(".map-show").forEach((b) => { b.setAttribute("aria-pressed", "false"); b.textContent = t("Show the route"); });
      if (on) { e.currentTarget.setAttribute("aria-pressed", "true"); e.currentTarget.textContent = t("Hide the route"); }
    } }, t("Show the route")) : null))) : null;
    return h("div.realia-map", { id }, h("div.map-box", svg), sr, list);
  }
  // A statement keyed null is one the text leaves open ("Non si sa", on a reading only: tools/SCHEMA.md). A reading with
  // one offers the third answer on all its statements (`three`), so the option itself gives nothing away.
  const tfThree = (list) => (list || []).some((x) => x && x[1] === null);
  const tfItem = (unit, x, context, proof, itAsk, about, three) => Object.assign({ type: "choice", unit: unit.id, ik: "tf", itAsk, ask: three ? t("True, false or not said?") : t("True or false?"), prompt: x[0], promptIt: true, long: true,
    options: [{ label: "Vero", it: true }, { label: "Falso", it: true }].concat(three ? [{ label: "Non si sa", it: true }] : []), answer: x[1] === null ? 2 : x[1] ? 0 : 1, context,
    after: x[1] === null ? t("The text does not say. It says only: {q}", { q: proof }) : proof, note: x[2],
    about: "True or false: \"" + x[0] + "\" Correct answer: " + (x[1] === null ? "the text does not say (Non si sa)" : x[1] ? "true (Vero)" : "false (Falso)") + ". " + (about || "The text says: \"" + proof + "\".") },
    three ? { askIt: "Vero, falso o non si sa?" } : {});
  const CTX = {}; // the contexts of a unit's practice items, one object per text, so a run of its questions shares one panel
  Object.assign(Q, {
    // One slot of deck "pq". o: { memo (contexts made for this round, the mock exam's own), limit (plays of a listening
    // text, the exam: 2), listen (the transaction's true/false heard, not read), exam (every instruction in Italian) }
    pq(unit, i, o) {
      o = o || {};
      const r = raw(unit), m = Pool.practice(r)[i];
      if (!m) return null;
      const itAsk = r.qlang === "it" || !!o.exam, key = I.lang() + "|" + r.id, memo = o.memo || CTX[key] || (CTX[key] = {});
      const ctx = (k, make) => memo[k] || (memo[k] = Object.assign(make(), o.limit ? { limit: o.limit } : {}));
      const lineOf = (l) => l[0] + ": " + l[1];
      if (m.src === "p") {
        const pr = r.pratica, lp = unit.pratica;
        const c = ctx(o.listen ? "pa" : "p", () => (o.listen ? { kind: "audio", title: pr.title, note: lp.setting, lines: I.cast(pr.lines, pr.cast) } : { kind: "text", title: pr.title, text: pr.lines.map(lineOf).join("\n\n") }));
        if (m.kind === "tf") { const x = pr.tf[m.j]; return tfItem(unit, lp.tf[m.j], c, lineOf(pr.lines[x[3]]), itAsk); }
        if (m.kind === "order") {
          const [from, to] = pr.order[m.j], lines = pr.lines.slice(from, to + 1).map((l) => ({ who: l[0], text: l[1] }));
          let order = shuffle(lines.map((l, n) => n));
          if (order.every((k, n) => k === n)) order = order.slice(1).concat(order[0]);
          return { type: "order", unit: unit.id, ik: "order", itAsk, ask: t("Put the lines of the conversation in order"), title: pr.title, lines, order, about: "Put in order: " + lines.map((l) => l.who + ": " + l.text).join(" / ") + " (this is the right order)." };
        }
        // what do you answer: the other speaker's line, the learner's reply among two other lines of the learner's
        const right = pr.lines[m.j][1], others = pick([...new Set(pr.lines.filter((l) => l[0] === pr.learner && I.norm(l[1]) !== I.norm(right)).map((l) => l[1]))], 2), opts = shuffle([right].concat(others));
        return { type: "choice", unit: unit.id, ik: "reply", itAsk, ask: t("What do you answer?"), prompt: lineOf(pr.lines[m.j - 1]), promptIt: true, long: true, options: opts.map((x) => ({ label: x, it: true })),
          answer: opts.indexOf(right), after: pr.learner + ": " + right, note: lp.lines[m.j][2], about: "In the conversation \"" + pr.title + "\" the other person says \"" + pr.lines[m.j - 1][1] + "\". The right reply is \"" + right + "\"." };
      }
      const x = (m.src === "r" ? r.realia : r.listen)[m.k], lx = (m.src === "r" ? unit.realia : unit.listen)[m.k];
      if (m.kind === "form") return Q.fill(x, lx.en, { unit: unit.id, itAsk });
      const c = m.src === "r" ? ctx("r" + m.k, () => ({ kind: "realia", title: x.title, realia: x }))
        : ctx("l" + m.k, () => ({ kind: "audio", title: x.title, note: t(LISTEN_KIND[x.kind] || "Message"), lines: [{ text: x.text, g: x.voice }] }));
      const text = m.src === "r" ? realiaText(x) : x.text;
      if (m.kind === "tf") return tfItem(unit, lx.tf[m.j], c, x.tf[m.j][3], itAsk, "The text: \"" + text.slice(0, 1200) + "\". The words that decide it: \"" + x.tf[m.j][3] + "\".");
      return Object.assign(Q.comp(lx.questions[m.j], c, { unit: unit.id, text }), itAsk ? { itAsk } : {});
    },
    // F11: a form filled in from a short text (or from its recording, `voice`): each field with an answer one typed
    // answer, strict (ITALIANO.gradeForm with the field's `also`); the item scores one per field. o: { unit, itAsk }.
    fill(x, en, o) {
      o = o || {};
      const fields = x.fields.filter((f) => f[1] != null).map((f) => ({ label: f[0], answer: f[1], also: f[2] || [] }));
      return { type: "form", unit: o.unit, ik: "form", itAsk: !!o.itAsk, ask: t("Fill in the form"), title: x.title, fields, source: x.voice ? null : x.source, audio: x.voice ? [{ text: x.source, g: x.voice }] : null,
        listens: !!x.voice, note: en || null, about: "Fill in the form \"" + x.title + "\" from this text: \"" + x.source + "\". The answers: " + fields.map((f) => f.label + ": " + f.answer).join("; ") + "." };
    },
    // F9: hear a sentence, type the word that is missing from it (strict). Needs a voice: never offered without one.
    gap(unit, i) {
      const r = raw(unit), s = Pool.sentences(r)[i], g = Pool.gaps(r)[i];
      if (!s || !g) return null;
      const prompt = s.it.slice(0, g.at) + "___" + s.it.slice(g.at + g.len);
      return { type: "type", form: true, unit: unit.id, ik: "gap", itAsk: r.qlang === "it", ask: t("Listen and type the missing word"), prompt, promptIt: true, audio: s.it, answer: g.word, after: s.it, note: enOf(unit, s),
        grade: (x) => I.gradeForm(x, g.word), about: "Gap dictation: the learner heard \"" + s.it + "\" and saw \"" + prompt + "\". Correct answer: \"" + g.word + "\"." };
    },
    // The transaction's role play: each of the learner's lines, said after the other speaker's line before it (cue).
    role(unit) {
      const pr = raw(unit).pratica, lp = unit.pratica, cast = I.cast(pr.lines, pr.cast);
      return pr.lines.map((l, j) => j).filter((j) => pr.lines[j][0] === pr.learner).map((j) => ({ type: "speak", unit: unit.id, it: pr.lines[j][1], en: lp.lines[j][2], g: cast[j].g,
        cue: j > 0 && pr.lines[j - 1][0] !== pr.learner ? { who: pr.lines[j - 1][0], text: pr.lines[j - 1][1], g: cast[j - 1].g } : null }));
    },
  });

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
      // the article is taken off only as a word of its own ("la lavagna", "l'acqua"), never from a word that starts with its
      // letters ("lavagna", "lampada")
      const bare = (x) => (L.article ? String(x).replace(new RegExp("^\\s*" + L.article.replace("'", "['’]") + (/'$/.test(L.article) ? "\\s*" : "\\s+"), "i"), "") : x);
      return { type: "type", form: true, letters: true, unit: unit.id, ask: t("Complete the word: type all of it"), prompt: shown, promptIt: true, promptLabel: said, sub: v[1], answer: L.word,
        after: raw(unit).vocab[i][0] + " = " + v[1], sayAfter: raw(unit).vocab[i][0], grade: (x) => I.gradeForm(bare(x), L.word),
        about: "Missing letters: the learner saw \"" + shown + "\" (meaning: \"" + v[1] + "\") and had to type the whole word. Correct answer: \"" + L.word + "\"." };
    },
    // One of the unit's written `tasks` (F3 match, F5 sort, F7 passage, F10 transform), by its index.
    task(unit, i) {
      const k = unit.tasks && unit.tasks[i], rk = raw(unit).tasks[i];
      if (!k) return null;
      if (k.t === "match") {
        const ASK = { qa: t("Match each question with its answer"), halves: t("Join the two halves of each sentence"), colloc: t("Match each verb with the words that go with it"),
          opposites: t("Match each word with its opposite"), signs: t("Match each sign with its meaning") };
        return { type: "match", unit: unit.id, task: true, quiet: true, ik: "match", ask: ASK[k.kind], bothIt: k.kind !== "signs", pairs: k.pairs.map((p) => [p[0], p[1]]) };
      }
      if (k.t === "sort") {
        const items = shuffle(rk.items.map((x) => ({ text: x[0], bin: x[1] })));
        return { type: "sort", unit: unit.id, ik: "sort", itAsk: !!rk.askIt, askIt: rk.askIt, ask: k.ask, bins: (rk.binsIt ? rk.bins : k.bins).slice(), binsIt: !!rk.binsIt, items,
          about: "Sort into groups (" + rk.bins.join(" / ") + "): " + rk.items.map((x) => x[0] + " → " + rk.bins[x[1]]).join("; ") + "." };
      }
      if (k.t === "passage") {
        return { type: "passage", unit: unit.id, ik: "passage", ask: t("Complete the text"), title: rk.title || null, text: rk.text, en: k.en,
          gaps: rk.gaps.map((g) => (g.options ? { a: g.a, options: shuffle(g.options) } : { a: g.a, base: g.base, also: g.also || [] })),
          about: "A text with gaps: \"" + rk.text.slice(0, 600) + "\". The answers in order: " + rk.gaps.map((g) => "\"" + g.a + "\"").join(", ") + "." };
      }
      if (k.t === "transform") {
        const HOW = { formal: t("Say it formally, with Lei"), informal: t("Say it informally, with tu"), plural: t("Put it in the plural"), singular: t("Put it in the singular"),
          negative: t("Make it negative"), past: t("Put it in the passato prossimo"), imperfect: t("Put it in the imperfetto"), future: t("Put it in the futuro semplice"), pronoun: t("Rewrite it with a pronoun"), question: t("Make it a question"),
          join: t("Make one sentence, with the word in brackets"), impersonal: t("Say it with si, about people in general") };
        const after = rk.from + " → " + rk.a;
        return { type: "type", form: true, unit: unit.id, ik: "transform", ask: HOW[k.how], prompt: rk.from, promptIt: true, long: true, sub: k.en, answer: rk.a, after, sayAfter: rk.a,
          grade: (x) => I.gradeForm(x, rk.a, rk.also),
          about: "Rewrite the sentence (" + rk.how + "): \"" + rk.from + "\" (meaning of the answer: \"" + String(k.en).slice(0, 300) + "\"). Correct answer: \"" + rk.a + "\"" + (rk.also && rk.also.length ? ", also accepted: \"" + rk.also.join("\", \"") + "\"" : "") + "." };
      }
      return null;
    },
    // One slot of deck "x" (Pool.marks): a true/false statement (the text shown with it; the line that proves the answer
    // and the statement's translation come after the answer), an ordering run, or a generated sort.
    mark(unit, i) {
      const m = Pool.marks(raw(unit))[i], r = raw(unit);
      if (!m) return null;
      const lineOf = (l) => (l[0] ? l[0] + ": " : "") + l[1];
      if (m.kind === "tf") {
        const src = m.src === "d" ? r.dialogue : r.reading, x = src.tf[m.j], en = (m.src === "d" ? unit.dialogue : unit.reading).tf[m.j][2];
        const context = m.src === "d" ? { kind: "text", title: r.dialogue.title, text: r.dialogue.lines.map(lineOf).join("\n\n") } : { kind: "text", title: r.reading.title, text: r.reading.text };
        const proof = m.src === "d" ? lineOf(r.dialogue.lines[x[3]]) : x[3];
        return tfItem(unit, [x[0], x[1], en], context, proof, r.qlang === "it", null, m.src === "r" && tfThree(src.tf));
      }
      if (m.kind === "order") {
        const runs = m.src === "d" ? r.dialogue.order : r.reading.order, [from, to] = runs[m.j];
        const lines = m.src === "d" ? r.dialogue.lines.slice(from, to + 1).map((l) => ({ who: l[0], text: l[1] })) : Pool.textSentences(r.reading.text).slice(from, to + 1).map((s) => ({ who: "", text: s }));
        let order = shuffle(lines.map((l, n) => n));
        if (order.every((k, n) => k === n)) order = order.slice(1).concat(order[0]); // never already in order
        return { type: "order", unit: unit.id, ik: "order", itAsk: r.qlang === "it", ask: m.src === "d" ? t("Put the lines of the conversation in order") : t("Put the sentences in order"), title: m.src === "d" ? r.dialogue.title : r.reading.title, lines, order,
          about: "Put in order: " + lines.map((l) => (l.who ? l.who + ": " : "") + l.text).join(" / ") + " (this is the right order)." };
      }
      if (m.rule === "gender") return { type: "sort", unit: unit.id, ask: t("Masculine or feminine? Sort each noun."), bins: [t("Masculine"), t("Feminine")], items: shuffle(m.items.map((x) => ({ text: x[0], bin: x[1] }))),
        about: "Sort the nouns by gender: " + m.items.map((x) => x[0] + " (" + (x[1] ? "feminine" : "masculine") + ")").join(", ") + "." };
      return { type: "sort", unit: unit.id, ask: t("Who says it? Sort each line of the conversation."), bins: m.bins.slice(), binsIt: true, items: shuffle(m.items.map((x) => ({ text: x[0], bin: x[1] }))),
        about: "Who says each line in the dialogue \"" + r.dialogue.title + "\": " + m.items.map((x) => m.bins[x[1]] + ": " + x[0]).join(" / ") + "." };
    },
  });

  /* ---------- dealing: a unit's own rounds go through its items before any comes back ---------- */
  // Store.s.deal[unitId] = { k: seed, t: day last used, d|v|s|f|fp|tk|x: [cycle, ...32-bit words: bit i = item i dealt this cycle],
  //   m: { d|v|s|f|fp|tk|x: [items missed on the first try and not answered right since] } }. Safe to lose: it is rebuilt when
  // missing or malformed, and the worst that can happen is a few repeats. Pools: d drills, v vocab, s Pool.sentences, f Pool.forms,
  // fp Pool.pairs,
  // tk the unit's written tasks (not "t": that is the record's day), x the slots of Pool.marks (true or false, ordering, the generated sorts),
  // dq the dialogue's questions, rq the reading's, pq the slots of Pool.practice (dealt, never noted as missed: they make sense only beside their text).
  const fnv = (str) => { let x = 2166136261; for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; };
  const seeded = (n, seed) => { // mulberry32 + Fisher-Yates
    const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let x = seed; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const POOLS = ["d", "v", "s", "f", "fp", "tk", "x"], DECKS = POOLS.concat(["dq", "rq", "pq"]), KEEP = 12, ints = (a) => Array.isArray(a) && a.every((x) => Number.isInteger(x) && x >= 0);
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
    //   instead of Deal.rec(uid) (js/basics.js), misses: the list of misses to bring back instead of Deal.missed(uid, p),
    //   noCycle: never start a new cycle (fewer items when the eligible ones of this cycle are used up), after: see order() }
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
        // o.after: items of the same round dealt by an earlier call, whose groups have had their turns already
        // (then the turns are counted across ranks, so the sections stay even over the whole round)
        const tk = (i) => (o.after ? "" : rk(i)) + "|" + o.group(i);
        if (o.group) { const turn = {}; (o.after || []).forEach((i) => { turn[tk(i)] = (turn[tk(i)] || 0) + 1; }); return c.map((i, k) => [i, k, (turn[tk(i)] = (turn[tk(i)] || 0) + 1), rk(i)]).sort((x, y) => x[3] - y[3] || x[2] - y[2] || x[1] - y[1]).map((x) => x[0]); }
        return o.rank ? c.map((i, k) => [i, k]).sort((x, y) => o.rank(x[0]) - o.rank(y[0]) || x[1] - y[1]).map((x) => x[0]) : c;
      };
      let next = order();
      while (out.length < want) {
        if (!next.length) { // every eligible item has been dealt: a new cycle, in a new order (o.noCycle: none, fewer items instead)
          if (o.noCycle) break;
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
  const sizeOf = (u, p) => { const r = raw(u); return p === "d" ? r.drills.length : p === "v" ? r.vocab.length : p === "s" ? Pool.sentences(r).length : p === "dq" ? r.dialogue.questions.length : p === "rq" ? r.reading.questions.length : p === "tk" ? (r.tasks || []).length : p === "x" ? XS.n : p === "pq" ? PS.n : p === "fp" ? Pool.pairs(r).length : Pool.forms(r).length; };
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
  // A round that types only some of its drills (the weekly check: two) deals those first from the drills that can be typed,
  // then the rest from the ones that cannot, so it does not use up in choice mode the drills that p2 would type.
  const drills = (u, n, missed, typed) => {
    const r = raw(u), can = (i) => typedDrill(r.drills[i]);
    if (typed && typed < n) {
      const first = deal(u, "d", typed, { missed, pred: can, group: sectioned(u), noCycle: true }).map(({ i, again }) => keyed(Q.drill(u, u.drills[i], true), u, "d", i, again));
      const back = first.filter((x) => x.again).length;
      const sec = sectioned(u), after = first.map((x) => x.key.i);
      return first.concat(deal(u, "d", n - first.length, { missed: Math.max(0, (missed || 0) - back), group: sec, rank: (i) => (can(i) ? 1 : 0), after })
        .map(({ i, again }) => keyed(Q.drill(u, u.drills[i]), u, "d", i, again)));
    }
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
    const r = raw(u), F = Pool.forms(r), P = Pool.pairs(r), m = (k) => (modes && modes[k]) || "choose", typed = (modes || []).includes("type");
    // conjugation forms (deck f) and pairs (deck fp) share the round in proportion to their sizes
    let nf = 0;
    for (let k = 0; k < n; k++) if (!P.length || (F.length && Math.random() < F.length / (F.length + P.length))) nf++;
    const out = deal(u, "f", Math.min(nf, F.length), { rank: (i) => (Pool.typable(F[i]) === typed ? 0 : 1) }).map(({ i }) => [F[i], "f", i]);
    out.push(...deal(u, "fp", n - out.length).map(({ i }) => [P[i], "fp", i]));
    return out.map(([f, p, i], k) => keyed(Q.form(u, f, m(k)), u, p, i));
  };
  const formCount = (r) => Pool.forms(r).length + Pool.pairs(r).length;
  // verb forms where the unit has a conjugation table or a pairs table, word-in-context otherwise (or to make up the number)
  const formsOr = (u, n, modes) => { const f = formCount(raw(u)) >= 3 ? forms(u, n, modes) : []; return f.concat(sent(u, "cloze", n - f.length)); };
  // a round short of items (a first week has no earlier weeks; a unit with few clozes) is made up with sentences, then drills
  const fill = (u, list, n, dlg) => { if (list.length < n) list = list.concat(sent(u, "mean", n - list.length, dlg)); return list.length < n ? list.concat(drills(u, n - list.length)) : list; };
  const dealt = (items) => { Deal.commit(); return items; };
  // One item from a key, for the learner's misses and for stateless draws (another week, mixed practice).
  function fromKey(u, p, i, again) {
    if (p === "d") return u.drills[i] ? keyed(Q.drill(u, u.drills[i]), u, p, i, again) : null;
    if (p === "f" || p === "fp") { const f = (p === "f" ? Pool.forms : Pool.pairs)(raw(u))[i]; return f ? keyed(Q.form(u, f), u, p, i, again) : null; }
    if (p === "v") return u.vocab[i] ? keyed(Q.vocab(u, u.vocab[i], "en-it"), u, p, i, again) : null;
    if (p === "tk") return keyed(Q.task(u, i), u, p, i, again);
    if (p === "x") return keyed(Q.mark(u, i), u, p, i, again);
    const s = Pool.sentences(raw(u))[i];
    const mode = !s ? null : s.cloze ? "cloze" : s.build ? "build" : s.mean ? "mean" : s.dict ? "dict" : null;
    return mode ? keyed(MAKE[mode](u, s), u, p, i, again) : null;
  }
  function stateless(u, what) {
    const all = Pool.sentences(raw(u)), dlg = !!Store.unit(u.id).d, any = (list) => list[Math.floor(Math.random() * list.length)];
    if (what === "d") return fromKey(u, "d", Math.floor(Math.random() * u.drills.length));
    if (what === "vl" || what === "ve") { const i = Math.floor(Math.random() * u.vocab.length); return keyed(Q.vocab(u, u.vocab[i], what === "vl" ? "listen" : "en-it"), u, "v", i); }
    if (what === "fc" && formCount(raw(u)) >= 3) { const k = Math.floor(Math.random() * formCount(raw(u))), nf = Pool.forms(raw(u)).length; return k < nf ? fromKey(u, "f", k) : fromKey(u, "fp", k - nf); }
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

  // The written formats and the generated sorts, only in a unit that has formats (Pool.formats); the round keeps its
  // length (each extra replaces an item). p1: one match or sort, and the generated gender sort. p2: one passage,
  // transformation or match, and one true/false, ordering or "who says it" on the dialogue. The weekly check: one match,
  // sort or transformation (never a passage, which is several answers) and one true/false or ordering. The kinds take
  // turns; in p2 and the check a miss comes back first, labelled.
  const KINDS = { p1: ["match", "sort"], p2: ["passage", "transform", "match"], q: ["match", "sort", "transform"] };
  const FIT = { p1: (m) => m.rule === "gender", p2: (m) => m.src === "d" || m.rule === "speaker", q: (m) => m.kind !== "sort" };
  const extras = (u, round) => {
    const r = raw(u), out = [];
    if (!Pool.formats(r)) return out;
    const T = r.tasks || [], M = Pool.marks(r), missed = round === "p1" ? 0 : 1;
    if (T.some((x) => KINDS[round].includes(x.t))) deal(u, "tk", 1, { pred: (i) => KINDS[round].includes(T[i].t), missed, group: (i) => T[i].t }).forEach(({ i, again }) => out.push(keyed(Q.task(u, i), u, "tk", i, again)));
    // "who says it" only once the unit's dialogue block has been opened (Store): before, the lines mean nothing yet
    const met = !!Store.unit(u.id).d, fit = (m) => !!m && FIT[round](m) && (m.rule !== "speaker" || met);
    if (M.some(fit)) deal(u, "x", 1, { pred: (i) => fit(M[i]), missed, group: (i) => M[i].kind }).forEach(({ i, again }) => out.push(keyed(Q.mark(u, i), u, "x", i, again)));
    return out.filter(Boolean);
  };

  const Rounds = {
    // Session 1: words and forms.
    p1(u) {
      const ex = extras(u, "p1"), L = ex.length ? 2 : 3; // with the formats: one word heard and one drill fewer
      const vs = deal(u, "v", 11 + L).map(({ i }) => i), vq = (k, dir) => keyed(Q.vocab(u, u.vocab[vs[k]], dir), u, "v", vs[k]), at = (from, n) => [...Array(n).keys()].map((k) => from + k);
      // the last word from its missing letters where it can be; the forms: one chosen, one "who?"
      const rest = [].concat(at(5, 3).map((k) => vq(k, "it-en")), at(8, L).map((k) => vq(k, "listen")), at(8 + L, 2).map((k) => vq(k, "en-it")),
        vs.length > 10 + L ? lettersOr(u, vs[10 + L], () => Q.vocab(u, u.vocab[vs[10 + L]], "en-it")) : null, drills(u, ex.length > 1 ? 4 : 5), formsOr(u, 2, ["choose", "who"]), ex).filter(Boolean);
      return dealt([Q.match(u, vs.slice(0, 5).map((i) => u.vocab[i]))].concat(shuffle(fill(u, rest, 16, false))));
    },
    // Session 2: sentences, typed gaps and forms, plus a few items from earlier weeks so they keep coming back.
    p2(u) {
      const ex = extras(u, "p2");
      const vs = deal(u, "v", 3).map(({ i }, k) => (k === 0 ? lettersOr(u, i, () => Q.translate(u, u.vocab[i]))
        : keyed(u.vocab[i][0].split(" ").length <= 2 ? Q.translate(u, u.vocab[i]) : Q.vocab(u, u.vocab[i], "en-it"), u, "v", i)));
      // then at most two labelled, unscored items from the Basics steps of this unit the learner has passed (none, and no draws, otherwise)
      return dealt(shuffle(fill(u, [].concat(sent(u, "build", 4), drills(u, 5, 2, 5), formsOr(u, 1, ["type"]), sent(u, "cloze", 1), vs, sent(u, "mean", 2), earlier(u, 4 - ex.length), ex), 20))).concat(I.Basics ? I.Basics.forRound(u.id, 2) : []);
    },
    dictation(u) { return dealt(sent(u, "dict", 6)); },
    shadow(u) { return dealt(sent(u, "speak", 6)); },
    // The weekly check; a retake brings back up to three of the drills the learner missed. At most five of the sixteen are
    // typed: the dictation, two gaps, a form, a word from its letters.
    // With the formats, two of the drills give way to them, and a transformation (typed) takes the place of a typed drill.
    quiz(u) {
      if (practical(raw(u))) return quiz20(u);
      const ex = extras(u, "q"), typedTask = ex.some((it) => it.type === "type");
      const vs = deal(u, "v", 4).map(({ i }, k) => (k === 2 ? lettersOr(u, i, () => Q.vocab(u, u.vocab[i], "en-it")) : keyed(Q.vocab(u, u.vocab[i], k < 3 ? "en-it" : "listen"), u, "v", i)));
      return dealt(shuffle(fill(u, [].concat(drills(u, 7 - ex.length, Store.unit(u.id).q != null ? 3 : 0, typedTask ? 1 : 2), formsOr(u, 1, ["type"]), vs, sent(u, "mean", 1), sent(u, "build", 2), sent(u, "dict", 1), ex), 16)));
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
  /* ---------- In pratica: the rounds ---------- */
  // items of deck "pq" whose slot passes pred(slot)
  const pqDeal = (u, n, pred, o) => { const P = Pool.practice(raw(u)); return n > 0 ? deal(u, "pq", n, Object.assign({ pred: (i) => !!P[i] && pred(P[i]) }, o || {})).map(({ i }) => keyed(Q.pq(u, i), u, "pq", i)).filter(Boolean) : []; };
  // a listening item only with a voice, and not when the learner said "I can't listen right now" (o.quiet): never faked
  const hears = (o) => Speech.canSpeak() && !(o && o.quiet);
  const gapsFor = (u, n, dlg) => { const r = raw(u), G = Pool.gaps(r), S = Pool.sentences(r); return deal(u, "s", n, { pred: (i) => !!G[i] && (S[i].src !== "d" || dlg) }).map(({ i }) => keyed(Q.gap(u, i), u, "s", i)).filter(Boolean); };
  // The weekly check of a unit with In pratica: twenty questions (tools/SCHEMA.md): 6 gaps with options, 3 typed (2 gaps,
  // 1 form), 3 words (2 chosen, 1 from its missing letters), 2 sentences (word order, meaning), 1 gap dictation (or a
  // dictation; without a voice a sentence's meaning, read), 2 true or false on one realia (else the transaction's, else the
  // dialogue's), 1 match, 1 sort, 1 transformation (the unit's tasks; else a word match, the generated sort, and what is
  // missing is made up with sentences and drills, as in the other rounds). A retake brings back up to three missed drills.
  function quiz20(u) {
    const r = raw(u), ear = Speech.canSpeak(), T = r.tasks || [], dlg = !!Store.unit(u.id).d;
    const tk = (kind) => (T.some((x) => x.t === kind) ? deal(u, "tk", 1, { pred: (i) => T[i].t === kind, missed: 1 }).map(({ i, again }) => keyed(Q.task(u, i), u, "tk", i, again)) : []);
    const R = (r.realia || []).slice(0, 4).map((x, k) => k).filter((k) => (r.realia[k].tf || []).length >= 2);
    let tf = [];
    if (R.length) { const k = R[Math.floor(Math.random() * R.length)]; tf = pqDeal(u, 2, (m) => m.src === "r" && m.k === k && m.kind === "tf"); }
    else if (r.pratica && (r.pratica.tf || []).length >= 2) tf = pqDeal(u, 2, (m) => m.src === "p" && m.kind === "tf");
    else { const M = Pool.marks(r); tf = deal(u, "x", 2, { pred: (i) => !!M[i] && M[i].kind === "tf" && M[i].src === "d" }).map(({ i }) => keyed(Q.mark(u, i), u, "x", i)); }
    const match = tk("match");
    if (!match.length) { const vs = deal(u, "v", 5).map(({ i }) => u.vocab[i]); if (vs.length >= 4) match.push(Q.match(u, vs)); }
    const sort = tk("sort");
    if (!sort.length) { const M = Pool.marks(r), at = [XS.gender].concat(dlg ? [XS.speaker] : []).find((i) => M[i]); if (at != null) sort.push(keyed(Q.mark(u, at), u, "x", at)); }
    const words = deal(u, "v", 3).map(({ i }, k) => (k === 2 ? lettersOr(u, i, () => Q.vocab(u, u.vocab[i], "en-it")) : keyed(Q.vocab(u, u.vocab[i], "en-it"), u, "v", i)));
    const heard = ear ? gapsFor(u, 1, true) : [];
    const items = [].concat(drills(u, 8, Store.unit(u.id).q != null ? 3 : 0, 2), formsOr(u, 1, ["type"]), words, sent(u, "build", 1), sent(u, "mean", 1),
      heard.length ? heard : sent(u, ear ? "dict" : "mean", 1), tf, match, sort, tk("transform")).filter(Boolean);
    return dealt(shuffle(fill(u, items, 20)).slice(0, 20));
  }
  Object.assign(Rounds, {
    // p3: the transaction's lines ("what do you answer?", true/false or ordering), the realia's questions, a form to fill in,
    // the monologues' questions and two gap dictations (these two only with a voice and without "I can't listen"),
    // made up to twelve with typed drills. In this order, so the questions on one text come together.
    p3(u, o) {
      const ear = hears(o), out = [].concat(pqDeal(u, 2, (m) => m.kind === "reply"), pqDeal(u, 1, (m) => m.src === "p" && (m.kind === "tf" || m.kind === "order")),
        pqDeal(u, 4, (m) => m.src === "r" && m.kind !== "form"), pqDeal(u, 1, (m) => m.kind === "form" && (ear || !m.audio)),
        ear ? pqDeal(u, 2, (m) => m.src === "l") : [], ear ? gapsFor(u, 2, !!Store.unit(u.id).d) : []);
      return dealt(out.length < 12 ? out.concat(drills(u, 12 - out.length, 1, 12 - out.length)) : out);
    },
    // pt: the everyday texts, up to three questions on each and the form; the monologues' questions only with a voice
    texts(u, o) {
      const r = raw(u), ear = hears(o), out = [];
      (r.realia || []).slice(0, 4).forEach((x, k) => { out.push(...pqDeal(u, 3, (m) => m.src === "r" && m.k === k && m.kind !== "form"), ...pqDeal(u, 1, (m) => m.kind === "form" && m.k === k && (ear || !m.audio))); });
      if (ear) (r.listen || []).slice(0, 4).forEach((x, k) => out.push(...pqDeal(u, 3, (m) => m.src === "l" && m.k === k)));
      return dealt(out);
    },
    // tx: the transaction's own questions (up to four true/false and one ordering), read beside its text
    pratica(u) { return dealt(pqDeal(u, 4, (m) => m.src === "p" && m.kind === "tf").concat(pqDeal(u, 1, (m) => m.src === "p" && m.kind === "order"))); },
    role(u) { return Q.role(u); },
    // The mock exam of a level with its own exam tasks: a section's items, in Italian, drawn at random from the level's
    // units (never from their decks). k: "a" listening, "l" reading, "s" grammar.
    exam(units, k) {
      const R = raw, idx = (P, f) => P.map((m, i) => (m && f(m) ? i : -1)).filter((i) => i >= 0), num = (a, b) => a - b, out = [], memo = {};
      const lineOf = (l) => l[0] + ": " + l[1];
      if (k === "a") {
        const o = { memo, limit: 2, listen: true, exam: true };
        // 1: a transaction (else a dialogue), four true/false statements, heard
        const tp = units.filter((u) => R(u).pratica && (R(u).pratica.tf || []).length >= 4), td = units.filter((u) => (R(u).dialogue.tf || []).length >= 4);
        if (tp.length) { const u = pick(tp, 1)[0]; out.push(...pick(idx(Pool.practice(R(u)), (m) => m.src === "p" && m.kind === "tf"), 4).sort(num).map((i) => Q.pq(u, i, o))); }
        else if (td.length) {
          const u = pick(td, 1)[0], d = R(u).dialogue, c = { kind: "audio", title: d.title, note: u.dialogue.setting, lines: I.cast(d.lines, d.cast), limit: 2 };
          out.push(...pick([...d.tf.keys()], 4).sort(num).map((j) => tfItem(u, u.dialogue.tf[j], c, lineOf(d.lines[d.tf[j][3]]), true)));
        }
        // 2: two monologues, two questions each (questions in Italian; else true/false)
        pick(units.flatMap((u) => (R(u).listen || []).slice(0, 4).map((x, n) => [u, n])), 2).forEach(([u, n]) => {
          out.push(...pick(idx(Pool.practice(R(u)), (m) => m.src === "l" && m.k === n && (m.kind === "tf" || R(u).qlang === "it")), 2).sort(num).map((i) => Q.pq(u, i, o)));
        });
        // 3: gap dictation, four sentences
        pick(units.flatMap((u) => Object.keys(Pool.gaps(R(u))).map((i) => [u, Number(i)])), 4).forEach(([u, i]) => out.push(Q.gap(u, i)));
      } else if (k === "l") {
        // 1: a reading, four questions in Italian (a unit with qlang "it"), else four of its true/false statements
        const rq = units.filter((u) => u.reading && R(u).qlang === "it" && R(u).reading.questions.length >= 4), rt = units.filter((u) => u.reading && (R(u).reading.tf || []).length >= 4);
        if (rq.length) out.push(...Rounds.reading(pick(rq, 1)[0], { free: true }));
        else if (rt.length) { const u = pick(rt, 1)[0], rd = R(u).reading, c = { kind: "text", title: rd.title, text: rd.text }; out.push(...pick([...rd.tf.keys()], 4).sort(num).map((j) => tfItem(u, u.reading.tf[j], c, rd.tf[j][3], true, null, tfThree(rd.tf)))); }
        // 2: two realia, two true/false statements each
        pick(units.flatMap((u) => (R(u).realia || []).slice(0, 4).map((x, n) => [u, n]).filter(([v, n]) => (R(v).realia[n].tf || []).length >= 2)), 2).forEach(([u, n]) => {
          out.push(...pick(idx(Pool.practice(R(u)), (m) => m.src === "r" && m.k === n && m.kind === "tf"), 2).sort(num).map((i) => Q.pq(u, i, { memo, exam: true })));
        });
        // 3: a match (question and answer, or two halves: both sides Italian), else putting lines in order
        const ma = units.flatMap((u) => (R(u).tasks || []).map((x, i) => [u, i]).filter(([v, i]) => R(v).tasks[i].t === "match" && ["qa", "halves"].includes(R(v).tasks[i].kind)));
        if (ma.length) { const [u, i] = pick(ma, 1)[0]; out.push(Q.task(u, i)); }
        else {
          const ru = units.flatMap((u) => idx(Pool.practice(R(u)), (m) => m.kind === "order").map((i) => [u, i]));
          if (ru.length) { const [u, i] = pick(ru, 1)[0]; out.push(Q.pq(u, i, { memo, exam: true })); }
        }
      } else {
        // never from a section marked `beyond`
        const beyond = (u, d) => Number.isInteger(d.g) && !!(R(u).grammar[d.g] || {}).beyond;
        const D = units.flatMap((u) => R(u).drills.map((d, i) => [u, i]).filter(([v, i]) => !beyond(v, R(v).drills[i])));
        const tasks = (kind) => units.flatMap((u) => (R(u).tasks || []).map((x, i) => [u, i]).filter(([v, i]) => R(v).tasks[i].t === kind));
        // 1: a text with gaps; 2: six typed gaps; 3: four transformations, else six drills with options
        const pa = tasks("passage");
        if (pa.length) { const [u, i] = pick(pa, 1)[0]; out.push(Q.task(u, i)); }
        const typed = pick(D.filter(([u, i]) => typedDrill(R(u).drills[i])), 6);
        out.push(...typed.map(([u, i]) => Q.drill(u, u.drills[i], true)));
        const tr = tasks("transform");
        if (tr.length >= 4) out.push(...pick(tr, 4).map(([u, i]) => Q.task(u, i)));
        else out.push(...pick(D.filter((x) => !typed.includes(x)), 6).map(([u, i]) => Q.drill(u, u.drills[i])));
      }
      return out.filter(Boolean).map((x) => Object.assign(x, { itAsk: true }));
    },
  });
  const ASK = { dq: 3, rq: 4 };
  const asked = (u, p, list, o) => (o && o.free ? pick([...list.keys()], ASK[p]) : dealt(deal(u, p, ASK[p]).map(({ i }) => i))).sort((a, b) => a - b).map((i) => list[i]);
  function audioContext(u) {
    const names = [...new Set(u.dialogue.lines.map((l) => l[0]))];
    return { kind: "audio", title: u.dialogue.title, note: u.dialogue.setting, lines: I.cast(u.dialogue.lines, u.dialogue.cast) };
  }

  /* ---------- the runner ---------- */
  const XPMAX = 3;
  // opts: {title, retry, onFinish({pct, right, total}), onExit, quiet (no result screen)}
  function run(host, items, opts) {
    opts = opts || {};
    const queue = items.map((it) => ({ it, first: true }));
    const total = items.length;
    let pos = 0, right = 0, counted = 0, current = null, answered = false, keyHandler = null, xpRight = 0;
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
        // extra: shown and kept by its owner, never scored here (Basics items in a unit's round). score: an item of several
        // answers (a text with gaps) counts each one: { right, of }
        // XP: an item of several answers earns as at most XPMAX answers (a text with gaps is one task, not six questions)
        if (current.first && !current.it.extra) { const sc = info.score; counted += sc ? sc.of : 1; right += sc ? sc.right : ok ? 1 : 0; xpRight += sc ? Math.round((sc.right * Math.min(XPMAX, sc.of)) / sc.of) : ok ? 1 : 0; }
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
        if (info.say && !current.it.quiet) Speech.say(voiced(current.it, info.say)); // quiet: a round played without listening says nothing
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
        if (info.say && !current.it.quiet) Speech.say(voiced(current.it, info.say)); // quiet: a round played without listening says nothing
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
      const xp = pct == null ? 0 : xpRight * 10 + (pct >= 90 ? 20 : 0);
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
    if (c.kind === "realia") return h("div.ctx.ctx-realia", realiaNode(c.realia));
    // c.limit: the text can be played that many times in all (the mock exam: twice), counted across its questions
    let play;
    if (c.limit) {
      c.plays = c.plays || 0;
      const lbl = h("span"), draw = () => { const left = c.limit - c.plays; lbl.textContent = left > 0 ? t("Play ({n} left)", { n: left }) : t("No more plays"); play.disabled = left <= 0; };
      play = h("button.say.big", { type: "button", onclick: () => { if (c.plays >= c.limit) return; c.plays++; draw(); play.classList.add("on"); Speech.say(c.lines).finally(() => play.classList.remove("on")); } }, icon("play"), lbl);
      draw();
    } else play = sayBtn(c.lines, { big: true, label: fresh ? t("Play") : t("Play again"), tutor: c.tutor });
    return h("div.ctx.audio", h("div", h("div.eyebrow", t("Listening")), h("strong.it", c.title), c.note ? h("div.muted", { dir: "auto" }, c.note) : null), play);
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
  // Enter on a control is ignored when held or within 400 ms of the question appearing (the Enter that pressed Continue)
  const early = (shownAt) => (e) => { if (e.key === "Enter" && (e.repeat || Date.now() - shownAt < 400)) { e.preventDefault(); e.stopPropagation(); } };
  // the first control takes the focus only for someone using the keyboard
  const firstFocus = (b) => { if (byKeys && b) setTimeout(() => { if (b.isConnected && !b.disabled && !b.hidden) b.focus({ preventScroll: true }); }, 30); };

  // The instruction: in Italian with the interface language under it when the item is asked in Italian (itAsk: a unit
  // with qlang "it", the mock exam of a level with its own tasks), otherwise in the interface language.
  const askNode = (it, id, fallback) => {
    const itk = it.itAsk && (it.askIt || IT_ASK[it.ik]);
    return h("div.ask", id ? { id, dir: "auto" } : { dir: "auto" }, itk ? [h("span.it.ask-it", { dir: "ltr", lang: "it" }, itk), " ", h("small.ask-tr", { dir: "auto" }, it.ask || fallback)] : it.ask || fallback);
  };

  /* ---------- renderers ---------- */
  const RENDER = {
    // F11: a form with a field per answer, filled from a text (shown) or its recording (heard). Tab or Enter moves to the
    // next field; Enter on the last checks. Each field is checked strictly and marked right or wrong in words and an
    // icon, with the course's answer beside it; the item scores one per field.
    form(it, api) {
      const id = "ask-" + Date.now() + "-" + Math.floor(Math.random() * 1e6);
      let cur = null;
      const inputs = it.fields.map((f, j) => h("input.answer.it.form-in", { type: "text", id: id + "-f" + j, dir: "ltr", lang: "it", autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false",
        "aria-describedby": it.source ? id + "-src" : null, onfocus: (e) => { cur = e.target; } }));
      const marks = it.fields.map(() => h("span.form-mark"));
      const rows = it.fields.map((f, j) => h("div.form-row", h("label.form-label", { for: inputs[j].id }, f.label), inputs[j], marks[j]));
      const check = h("button.btn.primary", { type: "button", onclick: submit }, t("Check"));
      function submit() {
        if (check.disabled || inputs.every((x) => !x.value.trim())) return;
        check.disabled = true;
        let right = 0;
        it.fields.forEach((f, j) => {
          const g = I.gradeForm(inputs[j].value, f.answer, f.also), ok = g !== "wrong";
          if (ok) right++;
          inputs[j].disabled = true; rows[j].classList.add(ok ? "right" : "wrong");
          marks[j].append(icon(ok ? "check" : "x"), h("span.sr", ok ? t("Right") : t("Wrong")), g === "ok" ? null : h("span.it.form-key", { dir: "ltr" }, f.answer));
        });
        const n = it.fields.length;
        api.answer(right === n, { score: { right, of: n }, title: right === n ? "Giusto!" : "Non proprio", detail: t("{r} of {n} fields right", { r: right, n }), note: it.note });
      }
      inputs.forEach((x, j) => x.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" || x.disabled) return;
        e.preventDefault(); e.stopPropagation();
        if (e.repeat) return;
        if (j < inputs.length - 1) inputs[j + 1].focus(); else submit();
      }));
      if (it.audio) Speech.say(voiced(it, it.audio));
      setTimeout(() => inputs[0].focus({ preventScroll: true }), 30);
      return h("div.q", askNode(it, id), it.source ? h("div.form-src.it", { id: id + "-src", dir: "ltr", lang: "it" }, it.source) : null, it.audio ? listenRow(voiced(it, it.audio), true) : null,
        h("div.realia.realia-form.form-fill.it", { dir: "ltr", lang: "it" }, h("div.realia-title", it.title), rows), accentBar(() => cur || inputs[0]), h("div.row", check));
    },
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
        api.answer(i === it.answer, { detail: it.after || it.options[it.answer].label, note: it.note, given: it.options[i].label, say: it.sayAfter });
      }
      if (!it.nokeys) api.keys((e) => { const n = Number(e.key); if (n >= 1 && n <= btns.length) choose(n - 1); });
      else if (byKeys) setTimeout(() => { if (btns[0].isConnected && !btns[0].disabled) btns[0].focus({ preventScroll: true }); }, 30); // no number keys: Tab and Enter instead
      if (it.audio && it.hidden) Speech.say(voiced(it, it.audio));
      return h("div.q", askNode(it, askId), it.pic ? it.pic() : null,
        it.prompt ? h("div.prompt" + (it.promptIt ? ".it" : "") + (it.long ? ".long" : ""), { dir: it.promptIt ? "ltr" : "auto" }, it.prompt, it.audio && !it.hidden ? sayBtn(voiced(it, it.audio)) : null) : null,
        it.audio && it.hidden ? listenRow(voiced(it, it.audio), true) : null,
        it.sub ? h("div.sub", { dir: "auto" }, it.sub) : null, h("div.opts" + (it.options.some((o) => o.node) ? ".pics" : ""), { role: "group", "aria-labelledby": askId }, btns));
    },
    type(it, api) {
      // no phone autocorrect or capitals: the strict checks would mark the rewritten Italian wrong
      // Italian (and digits) always left to right, also in Hebrew
      const shownAt = Date.now(), askId = "ask-" + shownAt + "-" + Math.floor(Math.random() * 1e6);
      const input = h("input.answer.it", { type: "text", id: "answer-input", dir: "ltr", autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", lang: it.digits ? null : "it",
        inputmode: it.inputmode || (it.digits ? "numeric" : null), placeholder: it.digits ? t("Type the digits") : t("Type in Italian"), "aria-label": t("Your answer"),
        // described by the question, the sentence or word (with its base form in brackets) and the translation under it
        "aria-describedby": [askId, it.prompt ? askId + "-p" : null, it.sub ? askId + "-s" : null].filter(Boolean).join(" ") });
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
      if (it.audio) Speech.say(voiced(it, it.audio));
      setTimeout(() => input.focus({ preventScroll: true }), 30);
      // promptLabel: what a screen reader says for a prompt that is not words (a pattern of letters and blanks)
      const prompt = it.prompt ? h("div.prompt" + (it.promptIt ? ".it" : "") + (it.letters ? ".pattern" : "") + (it.long ? ".long" : ""), { id: askId + "-p", dir: it.promptIt ? "ltr" : "auto" }, it.promptLabel ? h("span", { role: "img", "aria-label": it.promptLabel }, it.prompt) : it.prompt) : null;
      return h("div.q", askNode(it, askId), it.pic ? it.pic() : null, prompt, it.audio ? listenRow(voiced(it, it.audio), true) : null,
        it.sub ? h("div.sub", { id: askId + "-s", dir: "auto" }, it.sub) : null, input, it.digits ? null : accentBar(input), h("div.row", check));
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
      // a line of a role play: the other speaker's line (cue) is heard in its voice and shown, then the learner says theirs;
      // the model is there to hear (in the line's own voice, it.g)
      const model = it.g ? [{ text: it.it, g: it.g }] : it.it;
      if (it.cue) Speech.say([{ text: it.cue.text, g: it.cue.g }]); else Speech.say(model);
      return h("div.q", h("div.ask", { dir: "auto" }, it.cue || it.g ? t("Your turn: say your line aloud") : t("Listen, then say it aloud")),
        it.cue ? h("div.cue.it", { dir: "ltr" }, h("span.who", it.cue.who + ": "), h("span", it.cue.text), sayBtn([{ text: it.cue.text, g: it.cue.g }], { name: it.cue.who })) : null,
        target, h("div.sub", { dir: "auto" }, it.en), listenRow(model, true), heard, actions);
    },
    match(it, api) {
      // it.bothIt: both columns Italian (a written matching task); it.ltr: the right column is digits. Each tile says whether it
      // is picked (aria-pressed), and what happened is said in a live region, not only by colour.
      let sel = null, left = it.pairs.length, slips = 0;
      const said = h("div.sr", { "aria-live": "polite" });
      const mk = (text, i, side) => { const itSide = !side || it.bothIt; const b = h("button.tile.m" + (itSide ? ".it" : ""), { type: "button", dir: itSide || it.ltr ? "ltr" : "auto", "aria-pressed": "false", onclick: () => tap(b, i, side) }, text); return b; };
      const A = it.pairs.map((p, i) => mk(p[0], i, 0)), B = shuffle(it.pairs.map((p, i) => mk(p[1], i, 1)));
      const pick1 = (x, on) => { x.classList.toggle("sel", on); x.setAttribute("aria-pressed", on ? "true" : "false"); };
      function tap(b, i, side) {
        if (b.disabled) return;
        // a tile picked while it still shows a wrong pair: its pending reset is cancelled, so it stays picked
        if (b._reset) { clearTimeout(b._reset); b._reset = null; b.classList.remove("wrong"); }
        if (!side && !it.quiet) Speech.say(voiced(it, it.pairs[i][0]));
        if (!sel || sel.side === side) { sel && pick1(sel.b, false); sel = { b, i, side }; pick1(b, true); return; }
        if (sel.i === i) {
          [b, sel.b].forEach((x) => { x.disabled = true; pick1(x, false); x.classList.add("right"); }); left--; said.textContent = t("Right") + ": " + it.pairs[i][0] + " – " + it.pairs[i][1];
          // the focus leaves the tile that is now disabled: to the first left tile still to pair
          const nx = A.find((x) => !x.disabled); if (nx) nx.focus({ preventScroll: true });
        } else {
          slips++; const o = sel.b; [b, o].forEach((x) => { x.classList.add("wrong"); pick1(x, false); x._reset = setTimeout(() => { x._reset = null; x.classList.remove("wrong"); }, 500); });
          said.textContent = t("Not a pair. Try again.");
        }
        sel = null;
        if (!left) api.answer(slips <= 1, { title: slips <= 1 ? "Giusto!" : "Fatto", detail: slips ? t("{n} slips", { n: slips }) : "" });
      }
      return h("div.q", askNode(it, null, t("Match each Italian word with its meaning")), h("div.match", h("div.col", A), h("div.col", B)), said);
    },
    // F5: one card at a time, a button per group (keys 1-3). Each card goes into its right group at once, marked right or
    // wrong in words and an icon. One scored answer for the set: right with at most one slip.
    sort(it, api) {
      const shownAt = Date.now(), n = it.items.length, placed = it.bins.map(() => h("ul.sort-list"));
      let k = 0, slips = 0;
      const card = h("div.sort-card.it", { dir: "ltr" }), count = h("span.sort-count", { dir: "ltr" }), said = h("div.sr", { "aria-live": "polite" });
      const btns = it.bins.map((b, j) => h("button.opt.sort-bin" + (it.binsIt ? ".it" : ""), { type: "button", dir: it.binsIt ? "ltr" : "auto", onclick: () => put(j), onkeydown: early(shownAt) }, h("kbd", String(j + 1)), h("span", b)));
      const draw = () => { card.textContent = it.items[k].text; count.textContent = (k + 1) + " / " + n; };
      function put(j) {
        if (k >= n) return;
        const x = it.items[k], ok = x.bin === j;
        if (!ok) slips++;
        placed[x.bin].append(h("li." + (ok ? "right" : "wrong"), icon(ok ? "check" : "x"), h("span.sr", ok ? t("Right") : t("Wrong")), h("span.it", { dir: "ltr" }, x.text)));
        // the live region says what happened and then the next card (the card itself is not a live region: one message)
        said.textContent = (ok ? t("Right") : t("Wrong")) + ": " + x.text + " → " + it.bins[x.bin] + (k + 1 < n ? ". " + t("Next: {x}", { x: it.items[k + 1].text }) : "");
        if (++k < n) return draw();
        btns.forEach((b) => { b.disabled = true; }); card.textContent = ""; count.textContent = "";
        api.answer(slips <= 1, { title: slips <= 1 ? "Giusto!" : "Non proprio", detail: slips ? t("{n} slips", { n: slips }) : t("No slips") });
      }
      api.keys((e) => { const m = Number(e.key); if (m >= 1 && m <= btns.length) put(m - 1); });
      firstFocus(btns[0]);
      draw();
      return h("div.q", askNode(it, "ask-" + shownAt), h("div.sort-now", card, count),
        h("div.opts.sort-bins", { role: "group", "aria-labelledby": "ask-" + shownAt }, btns),
        h("div.sort-out", it.bins.map((b, j) => h("div.sort-col", h("div.sort-head" + (it.binsIt ? ".it" : ""), { dir: it.binsIt ? "ltr" : "auto" }, b), placed[j]))), said);
    },
    // F6: the lines in a shuffled list; tap (or Enter on) a line to put it next; Backspace takes the last one back. Only the
    // order written is right (one possible order: two blind solvers rebuild it before a run is marked).
    order(it, api) {
      const shownAt = Date.now(), chosen = [], line = (l) => [l.who ? h("span.who", l.who + ": ") : null, h("span", l.text)];
      const list = h("ol.order-list.it", { dir: "ltr", "aria-label": t("Your order") }), said = h("div.sr", { "aria-live": "polite" });
      const check = h("button.btn.primary", { type: "button", disabled: true, onclick: submit }, t("Check"));
      const back = h("button.btn.ghost.small", { type: "button", disabled: true, onclick: undo }, t("Take back the last line"));
      const tiles = it.order.map((k) => { const b = h("button.order-tile.it", { type: "button", dir: "ltr", onclick: () => place(k, b), onkeydown: early(shownAt) }, line(it.lines[k])); return b; });
      function place(k, b) {
        if (check.dataset.done) return;
        chosen.push([k, b]); b.hidden = true; list.append(h("li", line(it.lines[k])));
        said.textContent = t("Line {n} of {m}", { n: chosen.length, m: it.lines.length }) + ": " + it.lines[k].text;
        back.disabled = false; check.disabled = chosen.length !== it.lines.length;
        const nx = tiles.find((x) => !x.hidden);
        (nx || check).focus({ preventScroll: true });
      }
      function undo() {
        if (check.dataset.done || !chosen.length) return;
        const [, b] = chosen.pop(); b.hidden = false; list.lastChild.remove();
        said.textContent = t("Taken back"); back.disabled = !chosen.length; check.disabled = true; b.focus({ preventScroll: true });
      }
      function submit() {
        if (check.dataset.done || chosen.length !== it.lines.length) return;
        check.dataset.done = "1"; check.disabled = true; back.disabled = true;
        const ok = chosen.every(([k], n) => k === n);
        api.answer(ok, { detail: it.lines.map((l) => (l.who ? l.who + ": " : "") + l.text).join("\n"), given: chosen.map(([k]) => it.lines[k].text).join(" / ") });
      }
      api.keys((e) => { if (e.key === "Backspace") { e.preventDefault(); undo(); } });
      firstFocus(tiles[0]);
      return h("div.q", askNode(it), it.title ? h("div.muted.it", { dir: "ltr" }, it.title) : null, list, h("div.order-bank", tiles), h("div.row.wrap", back, check), said);
    },
    // F7: the text with its gaps numbered; one gap at a time, with options (keys 1-4) or typed (strict, with its base form).
    // Each gap is one answer, filled in the text as soon as it is answered; the item scores one per gap, and comes back
    // whole (a miss) if any gap was wrong. The translation comes after the last gap.
    passage(it, api) {
      const parts = it.text.split("___"), n = it.gaps.length;
      let k = 0, right = 0;
      const slots = it.gaps.map((g, j) => h("span.gap", { dir: "ltr" }, "(" + (j + 1) + ") ___" + (g.base ? " (" + g.base + ")" : "")));
      const text = h("p.passage.it", { dir: "ltr" }, parts.flatMap((p, j) => (j < n ? [p, slots[j]] : [p])));
      const area = h("div.passage-ask"), last = h("div.passage-last", { dir: "auto", "aria-live": "polite" });
      let keyed1 = null;
      function draw() {
        const g = it.gaps[k], shownAt = Date.now(), id = "gap-" + shownAt;
        slots.forEach((x, j) => x.classList.toggle("now", j === k));
        clear(area); keyed1 = null;
        const head = h("div.muted", { id, dir: "auto" }, t("Gap {n} of {m}", { n: k + 1, m: n }));
        if (g.options) {
          const btns = g.options.map((o, i) => h("button.opt.it", { type: "button", dir: "ltr", onclick: () => choose(i), onkeydown: early(shownAt) }, h("kbd", String(i + 1)), h("span", o)));
          const choose = (i) => { if (btns[0].disabled) return; btns.forEach((b) => { b.disabled = true; }); done1(g.options[i] === g.a, g.options[i]); };
          keyed1 = (e) => { const m = Number(e.key); if (m >= 1 && m <= btns.length) choose(m - 1); };
          area.append(head, h("div.opts", { role: "group", "aria-labelledby": id }, btns));
          firstFocus(btns[0]);
        } else {
          const input = h("input.answer.it", { type: "text", dir: "ltr", lang: "it", autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", placeholder: t("Type in Italian"), "aria-label": t("Your answer"), "aria-describedby": id });
          const go = () => { if (input.disabled || !input.value.trim()) return; input.disabled = true; const r = I.gradeForm(input.value, g.a, g.also); done1(r !== "wrong", input.value, { accent: t("Right letters, but check the accents."), alt: t("Also right. The course's form:") }[r]); };
          input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); if (!e.repeat) go(); } });
          area.append(head, input, accentBar(input), h("div.row", h("button.btn.primary", { type: "button", onclick: go }, t("Check"))));
          setTimeout(() => input.focus({ preventScroll: true }), 30);
        }
      }
      function done1(ok, given, note) {
        const g = it.gaps[k], s = slots[k];
        if (ok) right++;
        clear(s); s.classList.remove("now"); s.classList.add(ok ? "right" : "wrong");
        s.append(...[icon(ok ? "check" : "x"), h("span.sr", ok ? t("Right") : t("Wrong")), g.a, ok || !given ? null : h("s", " " + given)].filter(Boolean));
        last.textContent = (ok ? t("Right") : t("Wrong")) + " (" + (k + 1) + "): " + (note ? note + " " : "") + g.a;
        if (++k < n) return draw();
        clear(area);
        api.answer(right === n, { score: { right, of: n }, title: right === n ? "Giusto!" : "Non proprio", detail: t("{r} of {n} gaps right", { r: right, n }), note: it.en });
      }
      api.keys((e) => { if (keyed1) keyed1(e); });
      draw();
      return h("div.q", askNode(it), it.title ? h("div.muted.it", { dir: "ltr" }, it.title) : null, text, last, area);
    },
  };

  Object.assign(I, { icon, sayBtn, listenRow, micBtn, accentBar, Rounds, Q, Pool, Deal, run, audioContext, realia: realiaNode, IT_ASK, LISTEN_KIND, REALIA_KIND });
})();
