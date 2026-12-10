/* Italiano core: content registry, saved progress, speech, tutor access, helpers. */
(function () {
  "use strict";
  // The admins' preview of a rebuilt level on the self-hosted copy (Options, "Preview the next A1"): this browser only. The
  // flag is read here, before any content: it makes this script load content/next/a1.js (a module with `next: true`)
  // straight after itself, and the A1 that registers later (content/a1.js) is then ignored. Progress made in preview lives
  // under its own keys and is never synced. On the artifact (no backend tag) the flag means nothing.
  const K_PREVIEW = "italiano.preview.v1";
  const backend = (() => { const m = document.querySelector('meta[name="italiano-backend"]'); return m ? m.content : ""; })();
  const preview = (() => { try { return !!backend && localStorage.getItem(K_PREVIEW) === "a1"; } catch (e) { return false; } })();
  const I = (window.ITALIANO = {
    levels: {},
    order: ["A1", "A2", "B1", "B2"],
    preview, // the preview flag is on (I.previewing: and the next A1 did load)
    register(m) {
      if (m.next) { if (preview) { this.levels[m.level] = m; this.previewing = true; } return; } // a staging file counts only in preview
      if (this.levels[m.level] && this.levels[m.level].next) return;
      this.levels[m.level] = m;
    },
  });
  if (preview) document.write('<script src="content/next/a1.js"></script>');

  /* ---------- DOM helpers ---------- */
  // h("div.card.big#id", {onclick, title, ...}, child, child...) ; strings become text nodes.
  function h(sel, attrs, ...kids) {
    const m = sel.match(/^([a-z0-9]+)?(.*)$/i);
    const el = document.createElement(m[1] || "div");
    (m[2].match(/[.#][^.#]+/g) || []).forEach((t) => {
      if (t[0] === "#") el.id = t.slice(1); else el.classList.add(t.slice(1));
    });
    if (attrs && (attrs.nodeType || typeof attrs !== "object" || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "class") v.split(" ").filter(Boolean).forEach((c) => el.classList.add(c));
      else if (k === "html") el.innerHTML = v;
      else if (k in el && k !== "list" && typeof v !== "string") el[k] = v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    add(el, kids);
    // dir="auto" goes by the first letter, which is wrong for a Hebrew sentence that opens with an Italian word.
    if (attrs && attrs.dir === "auto" && el.textContent) el.setAttribute("dir", dirOf(el.textContent));
    return el;
  }
  /* Grammar tables: which cells of row `ri` are Italian ("i", or "s": Italian and read together with the next cell; serif,
     spoken), English explanation ("e"), mixed ("m": English annotation after Italian words, translated like "e", the
     voice reads the part before " ("), or neither ("-", shown as is). Set by `tcols` / `thead` (tools/SCHEMA.md).
     A heading row (`thead`) is never spoken; its cells are "e" unless `tcols` is an array that says otherwise. */
  const cellKinds = (g, ri) => {
    const n = g.table[ri].length;
    const k = Array.isArray(g.tcols) ? g.tcols[ri] : g.tcols;
    if (g.thead && ri === 0 && !(Array.isArray(g.tcols) && typeof k === "string" && k.length === n)) return "e".repeat(n);
    return typeof k === "string" && k.length === n ? k : "-".repeat(n);
  };
  /* Display text -> what the voice is given (Speech.say does this for everything). Only rules that are safe in running
     prose, symbols only, no guessing about words; the screen is not changed: a spaced " / " between alternatives and a
     spaced " ... " gap become a pause (a comma, or just a space after . ! ?), "→" a sentence break, a spaced dash " - "
     (a dialogue turn) a pause. */
  const spoken = (text) => {
    let s = String(text == null ? "" : text);
    // (spaces and tabs only: a line break is kept, so a title or signature stays a line of its own)
    s = s.replace(/[^\S\n]*→[^\S\n]*/g, (m, at, all) => (!all.slice(0, at).trim() ? "" : /[.!?…»"”]$/.test(all.slice(0, at)) ? " " : ". "));
    s = s.replace(/([.!?…»:])[^\S\n]+[-–—\/][^\S\n]+/g, "$1 ");
    s = s.replace(/[^\S\n]+[-–—\/][^\S\n]+/g, (m, at, all) => (/\d/.test(all[at - 1] || "") && /\d/.test(all[at + m.length] || "") ? m : ", "));   // not "3 - 1" or "1 / 2"
    s = s.replace(/[^\S\n]+\.\.\.[^\S\n]+(?=\p{L})/gu, ", ");
    s = s.replace(/(^|[^.…])\.»([,;:.?!])?/g, (m, a, p) => a + "»" + (p || "."));   // the voice reads a full stop before » as "punto": «Sono stanca.» → «Sono stanca».
    s = s.replace(/[^\S\n]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/,(\s*,)+/g, ",").trim();
    return /[\p{L}\d]/u.test(s) ? s : "";
  };
  // Table cells only: the extra clean-up that is not safe in prose ("x/y", "partito/a", stems, "(m.)", brackets, "=", a leading number).
  const tableCell = (c) => {
    let s = String(c);
    s = s.replace(/\s*\([a-zà-ù]{1,2}\.\)/gi, "").replace(/^=\s+/, "").replace(/^\d+\s+(?=\p{L}+$)/u, "");
    s = s.replace(/(^|[\s(/])\p{L}+-(?=[\s)/,]|$)/gu, "$1").replace(/(^|\s)-\p{L}+(?=\s|$)/gu, "$1");
    s = s.replace(/^\.\.\.\s*/, "").replace(/\s+\.\.\.(?=[\s?!.,;:)]*$|[?!.,;:)])/g, "").replace(/\s+\.\.\.\s+/g, ", ");
    s = spoken(s).replace(/^[\s,/]+|[\s,/]+$/g, "");
    s = s.replace(/(\p{L}{2,})\/\p{L}(?!\p{L})/gu, "$1").replace(/\s*\/\s*/g, ", ").replace(/[()]/g, " ");
    return spoken(s).replace(/\s+([,.;?!])/g, "$1").replace(/[\s,]+$/, "");
  };
  const tableSay = (g, ri) => {
    if (g.thead && ri === 0) return "";
    const k = cellKinds(g, ri);
    let out = "", joinWith = "";
    g.table[ri].forEach((c, j) => {
      if ("ism".indexOf(k[j]) < 0 || (k[j] !== "m" && /\+/.test(c))) return;   // English, neither, or a formula
      const t = tableCell(k[j] === "m" ? c.split(" (")[0] : c);
      if (!t) return;
      if (out) out += joinWith === " " || /[.!?,»:;]$/.test(out) ? " " : ", ";
      out += t; joinWith = k[j] === "s" ? " " : ",";
    });
    return out;
  };
  // Right-to-left as soon as the text has any Hebrew or Arabic letter; Italian inside it is isolated by its own class.
  const dirOf = (text) => (/[\u0590-\u08FF]/.test(text) ? "rtl" : "ltr");
  function add(el, ...kids) {
    for (const k of kids.flat(Infinity)) {
      if (k == null || k === false) continue;
      el.append(k.nodeType ? k : document.createTextNode(String(k)));
    }
    return el;
  }
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };

  // Tiny safe markdown: **bold** (Italian forms), *emphasis*, blank line = paragraph.
  function md(text, cls) {
    const wrap = h("div.md" + (cls ? "." + cls : ""));
    String(text || "").split(/\n{2,}/).forEach((para) => {
      const p = h("p");
      para.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g).forEach((part) => {
        if (/^\*\*.+\*\*$/.test(part)) p.append(h("b.itx", part.slice(2, -2)));
        else if (/^\*.+\*$/.test(part)) p.append(h("em", part.slice(1, -1)));
        else if (part) p.append(part);
      });
      wrap.append(p);
    });
    wrap.setAttribute("dir", dirOf(wrap.textContent));
    return wrap;
  }

  function toast(msg, ms) {
    let t = document.getElementById("toast");
    if (!t) { t = h("div#toast", { role: "status", "aria-live": "polite" }); document.body.append(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("on"), ms || 3600);
  }

  /* ---------- small utilities ---------- */
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  const dayNum = (d) => { d = d || new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
  const dayKey = (n) => new Date((n == null ? dayNum() : n) * 86400000).toISOString().slice(0, 10);

  const strip = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  function norm(s) {
    return String(s || "").normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'") // NFC: "e" + a combining accent is "è"
      .replace(/[.,!?;:"«»()\[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
  }
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  // Every Italian word the course shows (accents off): vocab entries and examples, grammar tables' Italian cells and
  // examples, drills (filled in), phrases and dialogue lines. Built once, on the first slip that needs it (a few ms).
  // knownWords(true): the same, with accents kept and whole words ("c'è", "parlò"), for gradeForm.
  let KNOWN = null, KNOWN_ACC = null;
  const knownWords = (accents) => {
    if (accents ? KNOWN_ACC : KNOWN) return accents ? KNOWN_ACC : KNOWN;
    const set = new Set(), put = accents ? (s) => norm(s).split(" ").forEach((w) => { if (w) set.add(w); }) : (s) => strip(norm(s)).replace(/'/g, "' ").split(" ").forEach((w) => { if (w) set.add(w); });
    allUnits().forEach((u) => {
      u.vocab.forEach((v) => { put(v[0]); put(v[2]); });
      u.grammar.forEach((g) => { (g.examples || []).forEach((e) => put(e[0])); (g.table || []).forEach((r, ri) => { const k = cellKinds(g, ri); r.forEach((c, j) => { if (k[j] === "i" || k[j] === "s") put(c); }); }); });
      u.drills.forEach((d) => put(d.q.replace("___", d.a)));
      u.phrases.forEach((p) => put(p[0])); u.dialogue.lines.forEach((l) => put(l[1]));
    });
    return accents ? (KNOWN_ACC = set) : (KNOWN = set);
  };
  // "ok" exact, "accent" right letters but an accent is off, "typo" one slip in a longer answer, "no". A slip is not
  // forgiven when it makes another word the course uses ("parlato" typed for "parlano"): that is a wrong form, not a slip.
  function grade(given, expected) {
    const g = norm(given), e = norm(expected);
    if (!g) return "no";
    if (g === e) return "ok";
    if (strip(g) === strip(e)) return "accent";
    if (e.length >= 7 && lev(strip(g), strip(e)) <= 1) {
      const mine = words(e), other = words(g).filter((w) => { const at = mine.indexOf(w); if (at < 0) return true; mine.splice(at, 1); return false; });
      return other.some((w) => knownWords().has(w)) ? "no" : "typo";
    }
    return "no";
  }
  /* A typed form (a gap, a verb form, a word from its letters): strict. Before comparing: case, punctuation and spaces;
     "e'" at the start is "è"; "l' amico" is "l'amico"; an apostrophe typed for a final accent ("perche'") counts as that
     accent missing. "ok" the answer; "alt" one of `also` (right, shown with the course's form); "accent" the same letters
     with accents off (right, with a note) unless that makes another word (ACCENTED: "e" for "è"; or any word the course
     uses, accents kept: "parlo" for "parlò"): then "wrong". No
     one-letter tolerance: one letter is all that tells "italiano" from "italiana". */
  // words that an accent turns into another word, written without it (the plain form is a word too); beside APART in js/exercises.js
  const ACCENTED = ["e", "da", "la", "li", "si", "ne", "te", "se", "di", "papa"];
  // (an elision ends in a consonant: "l' amico", "dell' acqua"; after a vowel the apostrophe is an accent or "po'", never joined)
  const formPrep = (s) => norm(s).replace(/^e' /, "è ").replace(/^e'$/, "è").replace(/([^\saeiouàèéìòù])' +(?=\p{L})/gu, "$1'");
  function gradeForm(typed, answer, also) {
    const g = formPrep(typed), a = formPrep(answer), alts = (also || []).map(formPrep);
    if (!g) return "wrong";
    if (g === a) return "ok";
    if (alts.includes(g)) return "alt";
    // word by word: the same letters, accents apart; an apostrophe typed after a final vowel stands for its accent
    const near = (want) => {
      const G = g.split(" "), W = want.split(" ");
      if (G.length !== W.length) return false;
      return G.every((x, i) => {
        const w = W[i], meant = /[aeiou]'$/.test(x) && !/'$/.test(w), y = meant ? x.slice(0, -1) : x;
        if (x === w) return true;
        if (strip(y) !== strip(w)) return false;
        // another word: the plain form typed for the accented one, or the reverse ("e" for "è", "dà" for "da", "e'" for "e")
        if (meant) return !(w === strip(w) && ACCENTED.includes(w));
        // the spelling typed is itself a word the course uses ("parlo" for "parlò", "parti" for "partì"): another word, wrong
        if (knownWords(true).has(y)) return false;
        return !(ACCENTED.includes(strip(w)) && (y === strip(y)) !== (w === strip(w)));
      });
    };
    if (near(a)) return "accent";
    if (alts.some(near)) return "alt";
    return "wrong";
  }
  const words = (s) => strip(norm(s)).replace(/'/g, "' ").split(" ").filter(Boolean);
  // Which expected words were heard, in order (longest common subsequence). Returns {score, hits[]}.
  function speechMatch(heard, expected) {
    const a = words(expected), b = words(heard);
    const near = (x, y) => x === y || (x.length > 3 && lev(x, y) <= 1);
    const t = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
      t[i][j] = near(a[i], b[j]) ? 1 + t[i + 1][j + 1] : Math.max(t[i + 1][j], t[i][j + 1]);
    const hits = new Array(a.length).fill(false);
    let i = 0, j = 0;
    while (i < a.length && j < b.length) {
      if (near(a[i], b[j])) { hits[i] = true; i++; j++; }
      else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++;
    }
    return { score: a.length ? t[0][0] / a.length : 0, hits, tokens: a };
  }

  const hash = (str) => { let x = 0; for (let i = 0; i < str.length; i++) x = (x * 31 + str.charCodeAt(i)) >>> 0; return x; };
  // Speaker labels in the dialogues are Italian first names or roles.
  const MALE = /^(andrea|luca|nicola|mattia|elia|guida|barista|cameriere|venditore|fruttivendolo|signore|reed|tom)\b/i;
  const FEMALE = /^(irene|conti|beatrice|alice|rachele|adele|ester|carmen|signora|dottoressa|commessa|impiegata)\b/i;
  const genderOf = (name) => (MALE.test(name) ? "m" : FEMALE.test(name) ? "f" : /a$/i.test(name.trim()) ? "f" : "m");
  // Dialogue lines [[speaker, italian, ...]] -> lines to read, each with its speaker's voice. who: the text's `cast`
  // ({ speaker: "m" | "f" }, tools/SCHEMA.md), which names the voice instead of guessing it from the name.
  function cast(lines, who) {
    const names = [...new Set(lines.map((l) => l[0]))], g = (n) => (who && (who[n] === "m" || who[n] === "f") ? who[n] : genderOf(n));
    const same = names.length > 1 && g(names[0]) === g(names[1]);
    return lines.map((l) => ({ text: l[1], g: l[0] ? g(l[0]) : undefined, alt: same && l[0] === names[1] }));
  }

  /* ---------- curriculum lookups ---------- */
  const allUnits = () => I.order.flatMap((L) => (I.levels[L] ? I.levels[L].units : []));
  const unitById = (id) => allUnits().find((u) => u.id === id);
  const levelOf = (u) => u.id.slice(0, 2).toUpperCase();

  /* ---------- content numbers: a level rebuilt so that saved progress no longer points at the same items ---------- */
  // A level module may carry `epoch: N` (tools/SCHEMA.md; 1 without it). Each saved document keeps the number it last saw
  // per level (`ep: { A1: 2 }`, only numbers above 1). When the loaded level's number is higher, that level's unit marks,
  // deal records (with their misses) and mock-exam result go from the progress document and its flashcards from the cards
  // document; XP, the streak, the days, settings, Le basi and the other levels stay. Between two copies of a document (one
  // from the account, one in this browser) the level's part always comes from the copy with the higher number, whichever is
  // newer, so a device still holding the old level can never bring it back.
  const epochOf = (L) => { const m = I.levels[L]; return m && Number.isInteger(m.epoch) && m.epoch > 1 ? m.epoch : 1; };
  const docEp = (doc, L) => { const e = doc && doc.ep && typeof doc.ep === "object" ? doc.ep[L] : 1; return Number.isInteger(e) && e > 1 ? e : 1; };
  const nowEp = () => { const o = {}; I.order.forEach((L) => { if (epochOf(L) > 1) o[L] = epochOf(L); }); return o; };
  const mine = (L) => (key) => String(key).slice(0, 3) === L.toLowerCase() + "-"; // "a1-03", "a1-03:7"
  // doc's part of level L replaced by from's (from: {} wipes it)
  function takeLevel(which, doc, from, L) {
    const ofL = mine(L), move = (k) => {
      const a = doc[k] && typeof doc[k] === "object" ? doc[k] : null, b = from[k] && typeof from[k] === "object" ? from[k] : {};
      if (!a && !Object.keys(b).some(ofL)) return;
      const o = {}; for (const x in a || {}) if (!ofL(x)) o[x] = a[x];
      for (const x in b) if (ofL(x)) o[x] = JSON.parse(JSON.stringify(b[x]));
      doc[k] = o;
    };
    if (which === "srs") return move("c");
    move("units"); move("deal");
    const tests = Object.assign({}, doc.tests); delete tests[L];
    if (from.tests && from.tests[L] !== undefined) tests[L] = JSON.parse(JSON.stringify(from.tests[L]));
    doc.tests = tests;
  }
  // Brings doc to the content's numbers, taking a level's part from other where other's number is higher (other: the copy
  // doc replaces, or null). True when doc changed.
  function epochs(which, doc, other) {
    let moved = false;
    for (const L of I.order) {
      let e = docEp(doc, L);
      if (other && docEp(other, L) > e) { takeLevel(which, doc, other, L); e = docEp(other, L); moved = true; }
      if (epochOf(L) > e) { takeLevel(which, doc, {}, L); e = epochOf(L); moved = true; }
      if (e !== docEp(doc, L)) { doc.ep = Object.assign({}, doc.ep, { [L]: e }); moved = true; }
    }
    return moved;
  }
  // other has a level at a lower number than doc: the account's copy still holds an old level and needs doc
  const behind = (other, doc) => !!other && I.order.some((L) => docEp(other, L) < docEp(doc, L));

  /* ---------- saved progress ---------- */
  const K_STATE = preview ? "italiano.preview.state.v1" : "italiano.state.v1", K_SRS = preview ? "italiano.preview.srs.v1" : "italiano.srs.v1", K_OWNER = "italiano.owner.v1", K_BASED = "italiano.based.v1";
  const K_REAL = ["italiano.state.v1", "italiano.srs.v1"], K_PREV = ["italiano.preview.state.v1", "italiano.preview.srs.v1"];
  const blank = () => ({ v: 1, t: 0, xp: 0, streak: { last: "", n: 0, best: 0 }, units: {}, tests: {}, days: {}, prefs: { rate: 0.9, voice: "claude", autoSpeak: true }, ep: nowEp() });
  const read = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : def; } catch (e) { return def; } };
  let state = Object.assign(blank(), read(K_STATE, {}));
  state.prefs = Object.assign(blank().prefs, state.prefs || {});
  let srs = Object.assign({ t: 0, c: {} }, read(K_SRS, {}));
  const blankSrs = () => ({ t: 0, c: {}, ep: nowEp() });

  const cloud = { status: "checking", refs: null, pull: null, lost: false, ready: { state: false, srs: false }, busy: {}, dirty: {}, timer: {} };
  const listeners = new Set();
  const changed = () => listeners.forEach((f) => { try { f(); } catch (e) { console.error(e); } });

  // after: the time of a copy this one must be newer than (a merge with a copy from a device whose clock runs ahead)
  function persist(which, after) {
    const obj = which === "srs" ? srs : state;
    obj.t = Math.max(Date.now(), (after || 0) + 1);
    try { localStorage.setItem(which === "srs" ? K_SRS : K_STATE, JSON.stringify(obj)); } catch (e) { /* storage may be off */ }
    pushSoon(which);
  }
  // Nothing of this learner stays in the browser: progress, the preview's progress and its switch included.
  function wipeLocal() {
    state = blank(); srs = blankSrs();
    try { K_REAL.concat(K_PREV, [K_OWNER, K_BASED, K_PREVIEW]).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
  }
  // At start, once the content has registered: this browser's copies brought to the content's numbers. Their time is left
  // as it was, so a copy older than the account's still loses to it (newest wins); a wiped copy that is the newest is sent
  // up after the first full load (arrive).
  function localEpochs() {
    for (const which of ["state", "srs"]) {
      const doc = which === "srs" ? srs : state;
      if (epochs(which, doc, null)) try { localStorage.setItem(which === "srs" ? K_SRS : K_STATE, JSON.stringify(doc)); } catch (e) { /* storage may be off */ }
    }
  }
  function pushSoon(which) {
    if (!cloud.refs || !cloud.ready[which]) return;
    cloud.dirty[which] = true;
    clearTimeout(cloud.timer[which]);
    cloud.timer[which] = setTimeout(() => push(which), 2500);
  }
  // cloud.busy[which] is the running save (a promise) so a sign-out can wait for it. Resolves false when the save did not
  // reach the server; the change then stays marked as unsaved and the dot says so. Never rejects, and busy always clears.
  function push(which) {
    if (!cloud.refs || cloud.busy[which] || !cloud.dirty[which]) return Promise.resolve(true);
    cloud.dirty[which] = false;
    const run = (async () => {
      let ok = true;
      try { await cloud.refs[which].set(JSON.parse(JSON.stringify(which === "srs" ? srs : state))); setCloud("synced"); }
      catch (e) {
        if (e && e.code === 401) { cloud.lost = true; ok = false; setCloud("local"); } // the session is gone: nothing was stored
        else if (e && (e.code === "invalid_argument" || e.code === "revoked" || e.code === "not_granted")) setCloud("local");
        else if (e && e.code === 409 && e.data) arrive(which, e.data.current, true); // another device saved something newer
        else { ok = false; setCloud("waiting"); }
      }
      if (cloud.dirty[which]) pushSoon(which);
      if (!ok) cloud.dirty[which] = true;
      return ok;
    })().catch(() => { cloud.dirty[which] = true; return false; });
    cloud.busy[which] = run;
    run.then(() => { if (cloud.busy[which] === run) cloud.busy[which] = null; }); // after the assignment, so even an instant failure clears it
    return run;
  }
  function setCloud(s) { if (cloud.status !== s) { cloud.status = s; changed(); } }

  // A copy of one saved document has arrived from the account. full: the store answered in full, not from a cache.
  // On the self-hosted server a browser copy that has never been in step with this account (K_BASED holds the e-mail once both
  // documents have arrived in full) must not replace what the account has saved, however new its timestamp: it may be a blank copy
  // stamped "now" by a first save made before the load finished. Whatever such a copy held is dropped, including a language picked meanwhile.
  const basedOn = () => { try { return !Account.backend || (!!Account.me && localStorage.getItem(K_BASED) === Account.me.email); } catch (e) { return true; } };
  // Content numbers (epochs above): a level's part comes from the copy with the higher number; if the kept copy had to change
  // for that, or the account's copy is behind, the kept copy is saved anew (a newer time) and goes up.
  function arrive(which, remote, full) {
    let local = which === "srs" ? srs : state;
    if (remote && ((remote.t || 0) > (local.t || 0) || !basedOn())) {
      const copy = JSON.parse(JSON.stringify(remote));
      const fixed = epochs(which, copy, basedOn() ? local : null); // a copy never in step with the account gives nothing
      if (which === "srs") srs = Object.assign({ t: 0, c: {} }, copy);
      else { state = Object.assign(blank(), copy); state.prefs = Object.assign(blank().prefs, state.prefs || {}); }
      try { localStorage.setItem(which === "srs" ? K_SRS : K_STATE, JSON.stringify(copy)); } catch (e) { /* ignore */ }
      if (fixed) persist(which, remote.t);
      changed();
    } else if (remote && (epochs(which, local, remote) || behind(remote, local))) { persist(which, remote.t); changed(); }
    if (full) {
      local = which === "srs" ? srs : state;
      const first = !cloud.ready[which];
      cloud.ready[which] = true;
      // Only now is it safe to write: the store has answered in full.
      if (first && (local.t || 0) > ((remote && remote.t) || 0)) pushSoon(which);
      if (cloud.ready.state && cloud.ready.srs) {
        if (Account.backend && Account.me) try { localStorage.setItem(K_BASED, Account.me.email); } catch (e) { /* ignore */ }
        setCloud("synced");
      }
    }
  }

  async function initCloud() {
    if (Account.backend) return initServer();
    const use = (n) => (window.claude && window.claude.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null));
    const [db, user] = await Promise.all([use("db"), use("user")]);
    const id = db && user ? await user.id().catch(() => null) : null;
    if (!id) return setCloud("local");
    const col = db.collection("data/users/" + id);
    cloud.refs = { state: col.doc("progress"), srs: col.doc("srs") };
    const slow = setTimeout(() => { if (cloud.status === "checking") setCloud("waiting"); }, 10000);
    const watch = (which) => cloud.refs[which].onSnapshot((snap) => {
      const full = !snap.metadata || !snap.metadata.fromCache;
      if (full) clearTimeout(slow);
      arrive(which, snap.exists ? snap.data() : null, full);
    }, () => { clearTimeout(slow); setCloud("local"); });
    watch("state"); watch("srs");
  }
  // The self-hosted server: same documents, fetched when the page opens and whenever it comes back into view.
  async function initServer() {
    const me = await Account.init();
    if (!me) return setCloud("local");
    // In preview nothing is synced; only the admin who switched it on keeps it (anyone else: the switch goes, and the page reloads).
    if (preview) {
      let owner = null; try { owner = localStorage.getItem(K_OWNER); } catch (e) { /* storage may be off */ }
      if (!Account.admin || owner !== me.email) { try { K_PREV.forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ } Store.preview(false); return; }
      Account.api("GET", "speech/config").then((c) => { Speech.remote = c; changed(); }, () => {});
      Account.api("GET", "tutor/config").then((c) => { if (c && c.on) { AI.kinds = c.kinds || []; AI.fn = remoteTutor; changed(); } }, () => {});
      return setCloud("local");
    }
    // One browser, several learners: what is kept here belongs to whoever signed in last, so start
    // clean for anyone else instead of handing them (and saving to their account) another person's progress.
    let owner = null; try { owner = localStorage.getItem(K_OWNER); } catch (e) { /* storage may be off */ }
    if (owner !== me.email) {
      if (owner || state.t || srs.t) { wipeLocal(); changed(); }
      try { localStorage.setItem(K_OWNER, me.email); localStorage.removeItem(K_BASED); } catch (e) { /* ignore */ }
    }
    Account.api("GET", "speech/config").then((c) => { Speech.remote = c; changed(); }, () => {});
    Account.api("GET", "tutor/config").then((c) => { if (c && c.on) { AI.kinds = c.kinds || []; AI.fn = remoteTutor; changed(); } }, () => {});
    const ref = (which) => ({ set: (obj) => Account.api("PUT", "progress/" + which, obj) });
    cloud.refs = { state: ref("state"), srs: ref("srs") };
    let pulling = null;
    const pull = () => pulling || (pulling = (async () => {
      try { const r = await Account.api("GET", "progress"); if (cloud.refs) { arrive("state", r.state, true); arrive("srs", r.srs, true); } } // not after sign-out: that would put progress back
      catch (e) { if (e && e.code === 401) cloud.lost = true; setCloud(e && e.code === 401 ? "local" : cloud.status === "checking" ? "waiting" : cloud.status); }
      pulling = null;
    })());
    cloud.pull = pull;
    // Back in view or back online: look again, and send whatever a failed save left behind (no retry loop while offline).
    const again = () => { pull(); for (const which of ["state", "srs"]) if (cloud.dirty[which]) pushSoon(which); };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) again(); });
    window.addEventListener("online", again);
    return pull();
  }

  /* ---------- account: who is signed in when the course runs on its own server ---------- */
  // nginx adds <meta name="italiano-backend"> to the page it serves (read at the top, `backend`); the published artifact has none.
  const SIGNOUT_WAIT = 15000;
  const Account = {
    backend: !!backend, me: null,
    // ms (optional): give up after that long. Only sign-out sets it; other calls, such as audio uploads, may be slow.
    async api(method, path, body, ms) {
      const ctl = ms ? new AbortController() : null, timer = ms ? setTimeout(() => ctl.abort(), ms) : 0;
      try {
        const r = await fetch(backend + path, { method, credentials: "same-origin", signal: ctl ? ctl.signal : undefined, body: body ? JSON.stringify(body) : undefined,
          headers: Object.assign({ "X-Requested-With": "italiano" }, body ? { "Content-Type": "application/json" } : {}) });
        const data = await r.json().catch(() => null);
        if (r.status === 401 && Account.me) { Account.me = null; changed(); }
        if (!r.ok) throw { code: r.status, data };
        return data;
      } finally { clearTimeout(timer); }
    },
    async init() {
      try { Account.me = await Account.api("GET", "me"); } catch (e) { Account.me = null; }
      changed();
      return Account.me;
    },
    get admin() { return !!Account.me && Account.me.role === "admin"; },
    signIn() { location.href = "login"; },
    leaving: false, // true while signOut runs (Refresh does not reload then)
    // Saves anything still waiting, then leaves nothing of this learner behind in the browser. If the server cannot be reached
    // the learner stays signed in with their progress intact; resolves whether they left.
    async signOut() {
      Account.leaving = true; cloud.lost = false;
      const loaded = () => cloud.ready.state && cloud.ready.srs;
      // Progress that was never fetched is not safe to leave behind: fetch it first, so local changes are compared with it
      // (the newer copy wins; a newer local copy is then queued for upload below) instead of being wiped unseen.
      // A request that never answers must not leave the button disabled for ever: after SIGNOUT_WAIT the flush counts as failed.
      const flush = async () => {
        if (preview) return true; // nothing is synced in preview: what it holds is thrown away
        if (cloud.pull && !loaded()) await cloud.pull();
        let all = loaded();
        for (const which of all ? ["state", "srs"] : []) {
          clearTimeout(cloud.timer[which]);
          while (cloud.busy[which]) await cloud.busy[which];
          if (!(await push(which)) || cloud.dirty[which]) all = false;
        }
        return all;
      };
      let ok = await Promise.race([flush(), new Promise((r) => setTimeout(() => r(false), SIGNOUT_WAIT))]);
      // Session already gone (401): the server stored nothing, so keep the local copy for this learner's next sign-in.
      if (cloud.lost) { cloud.refs = null; location.href = "login"; return true; }
      if (ok) ok = await Account.api("POST", "auth/logout", null, SIGNOUT_WAIT).then(() => true, (e) => !!e && e.code === 401); // 2xx or 401 (already out); anything else, stay
      if (!ok) { Account.leaving = false; toast(I.t("Could not reach the server, so you are still signed in. Your progress on this device is kept.")); return false; }
      // Something changed while the requests above ran: it was never sent, so keep the copy, as after a 401. The same learner's
      // next sign-in uploads it (marker and owner key stay); anyone else's sign-in wipes it.
      const unsent = cloud.dirty.state || cloud.dirty.srs || cloud.busy.state || cloud.busy.srs;
      cloud.refs = null; if (!unsent) wipeLocal();
      location.href = "login";
      return true;
    },
  };

  const Store = {
    get s() { return state; },
    get cards() { return srs.c; },
    get cloud() { return cloud.status; },
    onChange(f) { listeners.add(f); return () => listeners.delete(f); },
    get listening() { return listeners.size; }, // for the tests: what is following changes right now
    save() { persist("state"); changed(); },
    unit(id) { return state.units[id] || {}; },
    mark(id, patch) {
      const u = (state.units[id] = Object.assign({}, state.units[id], patch));
      if ((u.q || 0) >= 70 && !u.done) u.done = Date.now();
      Store.save();
    },
    isDone(id) { return !!(state.units[id] && state.units[id].done); },
    started(id) { const u = state.units[id]; return !!(u && Object.keys(u).length); },
    addXP(n) {
      const today = dayKey();
      state.xp += n; state.days[today] = (state.days[today] || 0) + n;
      if (state.streak.last !== today) {
        state.streak.n = state.streak.last === dayKey(dayNum() - 1) ? state.streak.n + 1 : 1;
        state.streak.last = today; state.streak.best = Math.max(state.streak.best || 0, state.streak.n);
      }
      const keys = Object.keys(state.days).sort(); while (keys.length > 90) delete state.days[keys.shift()];
      Store.save();
    },
    streak() { const s = state.streak; return s.last === dayKey() || s.last === dayKey(dayNum() - 1) ? s.n : 0; },
    todayXP() { return state.days[dayKey()] || 0; },
    setPref(k, v) { state.prefs[k] = v; Store.save(); },
    nextUnit() { const u = allUnits(); return u.find((x) => !Store.isDone(x.id)) || u[u.length - 1]; },
    levelProgress(L) { const us = (I.levels[L] || { units: [] }).units; return { done: us.filter((u) => Store.isDone(u.id)).length, total: us.length }; },
    /* spaced repetition: card key "unitId:index" -> [dueDay, intervalDays, ease, reps] */
    deck() {
      const out = [];
      allUnits().forEach((u) => { if (Store.started(u.id)) u.vocab.forEach((v, i) => out.push({ key: u.id + ":" + i, v, unit: u })); });
      return out;
    },
    due() {
      const today = dayNum(), deck = Store.deck();
      const due = deck.filter((c) => srs.c[c.key] && srs.c[c.key][0] <= today);
      const fresh = deck.filter((c) => !srs.c[c.key]);
      return { due, fresh, total: deck.length };
    },
    rate(key, q) { // q: 0 again, 1 hard, 2 good, 3 easy
      let [, ivl, ease, reps] = srs.c[key] || [0, 0, 2.5, 0];
      if (q === 0) { ivl = 0; reps = 0; ease = Math.max(1.3, ease - 0.2); }
      else if (q === 1) { ivl = Math.max(1, ivl * 1.2); ease = Math.max(1.3, ease - 0.15); reps++; }
      else if (q === 2) { ivl = reps === 0 ? 1 : reps === 1 ? 3 : ivl * ease; reps++; }
      else { ivl = reps === 0 ? 3 : Math.max(4, ivl * ease * 1.3); ease += 0.15; reps++; }
      ivl = Math.round(ivl * 10) / 10;
      srs.c[key] = [dayNum() + Math.round(ivl), ivl, Math.round(ease * 100) / 100, reps];
      persist("srs");
    },
    card(key) { return srs.c[key]; },
    reset() { state = blank(); srs = blankSrs(); persist("state"); persist("srs"); changed(); },
    // The admins' preview of the next A1 (top of this file): on, after what is waiting has reached the account, or off.
    // The page reloads; resolves false when it could not switch (the account out of reach).
    async preview(on) {
      if (on && !(Account.backend && Account.admin)) return false;
      if (on && !(await Store.settle(5000))) return false;
      try { if (on) localStorage.setItem(K_PREVIEW, "a1"); else { localStorage.removeItem(K_PREVIEW); if (!Account.admin) K_PREV.forEach((k) => localStorage.removeItem(k)); } } catch (e) { return false; }
      location.reload();
      return true;
    },
    // Before Refresh reloads the page: true when a reload cannot lose progress. Either everything waiting has reached the
    // server within ms, or this browser holds the newest copy of both documents (persist() writes it at once, and after the
    // reload initServer's first pull uploads a browser copy that is newer, as the italiano.based.v1 marker survives a reload).
    async settle(ms) {
      const flush = async () => {
        for (const which of ["state", "srs"]) {
          if (!cloud.refs || !cloud.ready[which]) continue;
          clearTimeout(cloud.timer[which]);
          while (cloud.busy[which]) await cloud.busy[which];
          await push(which);
        }
        return !cloud.dirty.state && !cloud.dirty.srs;
      };
      const kept = () => {
        try { return [[state, K_STATE], [srs, K_SRS]].every(([doc, key]) => !doc.t || (JSON.parse(localStorage.getItem(key)) || {}).t === doc.t); } catch (e) { return false; }
      };
      return (await Promise.race([flush(), new Promise((r) => setTimeout(() => r(false), ms))])) || kept();
    },
  };

  /* ---------- speech out (listening) and in (speaking) ---------- */
  const use = (n) => (window.claude && window.claude.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null));
  // The microphone as a 16 kHz mono WAV, which is what the course server's speaking check takes.
  // ctl.stop() ends it; with ctl.autoStop it also ends after a pause once something was said.
  async function recordWav(ctl) {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(stream), node = ctx.createScriptProcessor(4096, 1, 1);
    const chunks = []; let n = 0, spoke = false, quiet = 0, done = false;
    return new Promise((resolve) => {
      const finish = () => {
        if (done) return; done = true;
        clearTimeout(timer); node.onaudioprocess = null;
        try { node.disconnect(); src.disconnect(); } catch (e) { /* already gone */ }
        stream.getTracks().forEach((t) => t.stop()); ctx.close().catch(() => {});
        resolve(wav16k(chunks, n, ctx.sampleRate));
      };
      const timer = setTimeout(finish, ctl.max || 25000);
      node.onaudioprocess = (e) => {
        const d = e.inputBuffer.getChannelData(0);
        chunks.push(new Float32Array(d)); n += d.length;
        let sum = 0; for (let i = 0; i < d.length; i++) sum += d[i] * d[i];
        if (Math.sqrt(sum / d.length) > 0.02) { spoke = true; quiet = 0; }
        else if (spoke) { quiet += d.length / ctx.sampleRate; if (ctl.autoStop && quiet > 1.6) finish(); }
      };
      src.connect(node); node.connect(ctx.destination); // the node only runs while connected; it outputs silence
      ctl.stop = finish;
      ctl.onStart && ctl.onStart();
    });
  }
  function wav16k(chunks, n, rate) {
    const all = new Float32Array(n); let at = 0;
    for (const c of chunks) { all.set(c, at); at += c.length; }
    const step = rate / 16000, len = Math.floor(n / step), view = new DataView(new ArrayBuffer(44 + len * 2));
    const str = (o, x) => { for (let i = 0; i < x.length; i++) view.setUint8(o + i, x.charCodeAt(i)); };
    str(0, "RIFF"); view.setUint32(4, 36 + len * 2, true); str(8, "WAVE"); str(12, "fmt "); view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, 16000, true); view.setUint32(28, 32000, true);
    view.setUint16(32, 2, true); view.setUint16(34, 16, true); str(36, "data"); view.setUint32(40, len * 2, true);
    for (let i = 0; i < len; i++) { // average each stretch of input samples into one output sample
      const a = Math.floor(i * step), b = Math.max(a + 1, Math.min(n, Math.floor((i + 1) * step)));
      let x = 0; for (let j = a; j < b; j++) x += all[j];
      view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x / (b - a))) * 0x7fff, true);
    }
    return new Blob([view.buffer], { type: "audio/wav" });
  }

  // A piece of a screen that depends on something that can arrive after the first paint (the tutor, the microphone):
  // on() while can() holds, off() (or nothing) while it does not. Only the slot's own contents are swapped when it
  // changes, so nothing else on the screen is redrawn (no typed text, choice or playing audio is lost). It stops
  // following once it is off the page: checked one task after it was made (screens are built and attached in one go),
  // and again whenever it is asked to redraw, or another slot is made (so slots of screens that are gone do not pile up
  // between changes). back: where the keyboard focus goes if it was inside what was swapped out.
  const slots = new Map(); // draw -> its box, once settled
  function slotWhen(sel, can, on, off, back) {
    slots.forEach((b, d) => { if (!b.isConnected) { listeners.delete(d); slots.delete(d); } });
    const box = h(sel);
    let now = null, settled = false;
    const draw = () => {
      if (settled && !box.isConnected) { listeners.delete(draw); slots.delete(draw); return; }
      const c = can(); if (c === now) return; now = c;
      const el = c ? on && on() : off && off(), had = box.contains(document.activeElement);
      box.replaceChildren(...(el ? [el] : []));
      if (had && back && !box.contains(document.activeElement)) back.focus({ preventScroll: true });
    };
    draw(); listeners.add(draw);
    setTimeout(() => { settled = true; if (!box.isConnected) listeners.delete(draw); else slots.set(draw, box); }, 0);
    return box;
  }

  const Speech = {
    tts: null, dict: null, ttsOff: false, warned: false, handler: null, buffer: "", partial: "", listening: false,
    remote: null, audio: null, turn: 0, rec: null, settle: null, // the self-hosted course server's voice and speaking check
    async init() {
      use("tts").then(async (t) => {
        Speech.tts = t;
        // Does the Claude voice know Italian here? If not, it guesses the language word by word.
        const langs = t && t.languages ? await t.languages().catch(() => null) : null;
        Speech.itOK = Array.isArray(langs) && langs.some((l) => /^it\b/i.test(l));
        changed();
      });
      use("dictation").then((d) => {
        if (!d) return;
        Speech.dict = d;
        d.onPartial(({ text }) => { Speech.partial = text; Speech.emit(); });
        d.onFinal(({ text }) => { Speech.buffer += Speech.buffer ? text : text.replace(/^\s+/, ""); Speech.partial = ""; Speech.emit(true); });
        d.onState(({ state: st, reason }) => {
          const was = Speech.listening;
          Speech.listening = st !== "idle";
          const hd = Speech.handler;
          if (hd && hd.onState) hd.onState(st);
          if (was && st === "idle" && hd) {
            Speech.handler = null;
            if (reason === "unavailable" || reason === "not_granted") { Speech.dict = null; changed(); }
            hd.onEnd && hd.onEnd(Speech.buffer.trim(), reason);
          }
        });
        changed();
      });
      if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) { /* ignore */ } }
    },
    emit(final) { const hd = Speech.handler; if (hd && hd.onText) hd.onText((Speech.buffer + " " + Speech.partial).trim(), !!final); },
    canRecord() { return !!(Speech.remote && Speech.remote.listen && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext)); },
    canListen() { return !!Speech.dict || Speech.canRecord(); },
    // The microphone's parts of a screen (the Speak button, a sentence that depends on it), swapped in place when the
    // dictation capability or the course server's speaking check arrives after the first paint (AI.slot's rule). back:
    // the text field the Speak button fills, which takes the focus if the button goes (the microphone refused).
    slot(on, off, back) { return slotWhen("span.mic-slot", () => Speech.canListen(), on, off, back); },
    voiceSlot(on, off) { return slotWhen("span.voice-slot", () => Speech.canSpeak(), on, off); }, // the same, for a voice
    // The course server: record, send, and get back what was heard, with pronunciation scores when handler.ref
    // names the sentence the learner is reading. There is no live text while speaking.
    listenRemote(handler) {
      Speech.stop();
      const ctl = { autoStop: !!handler.autoStop, max: handler.ref ? 28000 : 55000, onStart: () => { Speech.listening = true; handler.onState && handler.onState("listening"); } };
      Speech.rec = ctl; Speech.handler = handler;
      const end = (text, reason, score) => {
        Speech.listening = false; if (Speech.rec === ctl) Speech.rec = null; if (Speech.handler === handler) Speech.handler = null;
        handler.onState && handler.onState("idle");
        handler.onEnd && handler.onEnd(text, reason, score);
      };
      recordWav(ctl).then(async (wav) => {
        const r = await fetch(backend + "speech/assess" + (handler.ref ? "?ref=" + encodeURIComponent(handler.ref) : ""),
          { method: "POST", credentials: "same-origin", headers: { "Content-Type": "audio/wav", "X-Requested-With": "italiano" }, body: wav });
        const out = await r.json().catch(() => null);
        if (!r.ok || !out) return end("", out && out.error === "daily_limit" ? "daily_limit" : r.status === 429 || r.status === 503 ? "rate_limited" : "upstream_error");
        if (out.text && handler.onText) handler.onText(out.text, true);
        end(out.text || "", undefined, out.score ? Object.assign({ words: out.words || [] }, out.score) : null);
      }).catch((e) => end("", e && /NotAllowed|NotFound|Security/.test(e.name) ? "not_granted" : "unavailable"));
      return true;
    },
    // Must be called directly from a click or key press.
    listen(handler) {
      if (!Speech.dict) return Speech.canRecord() ? Speech.listenRemote(handler) : false;
      Speech.stop();
      Speech.buffer = ""; Speech.partial = ""; Speech.handler = handler;
      Speech.dict.start({ language: "it" }).catch((e) => {
        const code = e && e.code;
        if (Speech.handler === handler) Speech.handler = null;
        if (code === "not_granted" || code === "unavailable") { Speech.dict = null; changed(); }
        handler.onEnd && handler.onEnd("", code || "upstream_error");
      });
      return true;
    },
    stopListening() { if (Speech.rec && Speech.rec.stop) Speech.rec.stop(); if (Speech.dict) Speech.dict.stop().catch(() => {}); },
    canSpeak() { return Speech.useRemote() || (!!Speech.tts && !Speech.ttsOff) || (!!window.speechSynthesis && !Speech.ttsOff); },
    useRemote() { return !!(Speech.remote && Speech.remote.voice) && Speech.voiceMode() !== "device"; },
    // The course server's voices: one stored recording per sentence, played in order. Speed is set on playback,
    // so the server keeps a single copy of each sentence. Text the tutor wrote (opts.tutor) goes in a request body
    // instead of the address, and the server makes it without keeping it (POST speech/say).
    async sayRemote(lines, rate, opts) {
      const mine = ++Speech.turn, a = Speech.audio || (Speech.audio = new Audio());
      if (Speech.settle) Speech.settle(null);
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i];
        if (opts.tutor) {
          const src = await Speech.privateAudio(l);
          if (mine !== Speech.turn) { if (src) URL.revokeObjectURL(src); return false; }
          if (Speech.blob) URL.revokeObjectURL(Speech.blob);
          Speech.blob = src; a.src = src || "";
        } else a.src = backend + "speech/tts?" + new URLSearchParams({ t: l.text, g: l.g, alt: l.alt ? "1" : "0" });
        a.defaultPlaybackRate = rate; a.playbackRate = rate;
        opts.onLine && opts.onLine(i);
        const how = await new Promise((res) => {
          Speech.settle = res;
          a.onended = () => res(true); a.onerror = () => res(false);
          a.play().catch((e) => res(e && e.name === "AbortError" ? null : false));
        });
        Speech.settle = null;
        if (how === null || mine !== Speech.turn) return false; // stopped, or something else started speaking
        if (!how) { // could not get or play it: let the device read the rest
          if (!window.speechSynthesis) return false;
          if (!Speech.warned) { Speech.warned = true; toast(I.t("The course voice is not available right now. Using your device's Italian voice for now.")); }
          return Speech.device(lines.slice(i), rate, { onLine: (n) => opts.onLine && opts.onLine(n + i) });
        }
      }
      return true;
    },
    // One line of tutor text as a playable address (a blob in this page only), or null.
    async privateAudio(l) {
      try {
        const r = await fetch(backend + "speech/say", { method: "POST", credentials: "same-origin", cache: "no-store",
          headers: { "Content-Type": "application/json", "X-Requested-With": "italiano" }, body: JSON.stringify({ t: l.text, g: l.g, alt: !!l.alt }) });
        return r.ok ? URL.createObjectURL(await r.blob()) : null;
      } catch (e) { return null; }
    },
    // What is being read aloud now (one token per Speech.say not yet settled; stop() empties it), and whether the voice or
    // the microphone is in use: Refresh does not reload the page while it is (busy()).
    saying: new Set(),
    busy() { return Speech.listening || Speech.saying.size > 0; },
    stop() {
      Speech.turn++; Speech.saying.clear();
      if (Speech.audio) { try { Speech.audio.pause(); } catch (e) { /* ignore */ } }
      if (Speech.settle) Speech.settle(null);
      if (Speech.tts) Speech.tts.stop().catch(() => {});
      if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
    },
    // what: Italian string, or [{text, voice}] lines read in order. opts: {slow, onLine(i)}
    say(what, opts) {
      const mine = {}; Speech.saying.add(mine);
      const run = Speech.sayNow(what, opts);
      run.then(() => Speech.saying.delete(mine), () => Speech.saying.delete(mine));
      return run;
    },
    async sayNow(what, opts) {
      opts = opts || {};
      if (Speech.ttsOff) return false;
      const rate = Math.max(0.7, Math.min(1.5, (state.prefs.rate || 0.9) * (opts.slow ? 0.8 : 1)));
      // One voice for everything, and the language named on every line, so the sound stays consistent.
      // Every line gets a male or female voice: the speaker's in a dialogue, otherwise a fixed pick per sentence
      // so the same sentence always sounds the same and both kinds of voice are heard.
      const lines = (Array.isArray(what) ? what : [{ text: what }]).map((l, i) => {
        const g = l.g || (hash(l.text) % 2 ? "f" : "m");
        return { text: spoken(l.text), language: "it", id: "l" + i, g, alt: !!l.alt, voice: Speech.claudeVoice(g), idx: i };
      });
      // A line with nothing to say is not sent anywhere (the server would refuse it); onLine keeps the original numbering.
      if (lines.some((l) => !l.text)) {
        const kept = lines.filter((l) => l.text), onLine = opts.onLine;
        if (!kept.length) return false;
        lines.length = 0; lines.push(...kept);
        if (onLine) opts = Object.assign({}, opts, { onLine: (n) => onLine(kept[n] ? kept[n].idx : n) });
      }
      if (Speech.useRemote()) return Speech.sayRemote(lines, rate, opts);
      if (Speech.useClaude()) {
        let off = null;
        try {
          if (opts.onLine) off = Speech.tts.onLine(({ line }) => opts.onLine(line));
          await Speech.tts.speak(lines.map((l) => ({ text: l.text, language: l.language, id: l.id, voice: l.voice })), { language: "it", rate });
          return true;
        } catch (e) {
          const code = e && e.code;
          if (code === "not_granted") { Speech.ttsOff = true; changed(); toast(I.t("Reading aloud is switched off for this page. Turn it back on in the page's Permissions menu.")); return false; }
          if (code === "stopped" || code === "no_gesture" || code === "busy") return false;
          if (!Speech.warned && window.speechSynthesis) { Speech.warned = true; toast(I.t("The Claude voice is taking a break. Using your device's Italian voice for now.")); }
        } finally { if (off) off(); }
      }
      return Speech.device(lines, rate, opts);
    },
    italianVoices() { try { return (window.speechSynthesis.getVoices() || []).filter((v) => /^it/i.test(v.lang)); } catch (e) { return []; } },
    // One Claude voice for everyone unless the learner has picked a separate one for men that sounds right to them.
    claudeVoice(g) { const p = state.prefs, f = p.claudeF || "airy"; return g === "m" ? p.claudeM2 || f : f; },
    // Which of this device's Italian voices play men and women. cast.split says they really differ.
    deviceCast() {
      const all = Speech.italianVoices(), p = state.prefs;
      const good = (v) => (/google|natural|premium|enhanced|neural|online/i.test(v.name) ? 1 : 0);
      const sorted = all.slice().sort((a, b) => good(b) - good(a));
      const M = /luca|cosimo|diego|giuseppe|benigno|calimero|cataldo|gianni|lisandro|rinaldo|roberto|marcello|alessio|eddy|grandpa|reed|rocko|\bmale\b|uomo|maschile/i;
      const F = /alice|federica|elsa|isabella|paola|emma|silvia|carla|lucia|fiamma|fabiola|imelda|irma|palmira|pierina|bianca|flo|grandma|sandy|shelley|female|donna|femminile|google italiano/i;
      const byName = (n) => all.find((v) => v.name === n);
      const m = byName(p.deviceM) || sorted.find((v) => M.test(v.name) && !F.test(v.name));
      const f = byName(p.deviceF) || sorted.find((v) => F.test(v.name)) || sorted.find((v) => v !== m);
      const any = sorted[0] || null;
      return { m: m || f || any, f: f || m || any, split: !!(m && f && m !== f) };
    },
    voiceMode() { const v = state.prefs.voice2; return v === "claude" || v === "device" ? v : "auto"; },
    // Automatic: the Claude voice only where it speaks Italian natively, otherwise this device's Italian voice.
    useClaude() {
      if (!Speech.tts) return false;
      const m = Speech.voiceMode();
      if (m === "claude") return true;
      if (m === "device") return !window.speechSynthesis;
      return Speech.itOK || !Speech.italianVoices().length;
    },
    device(lines, rate, opts) {
      const synth = window.speechSynthesis;
      if (!synth || !window.SpeechSynthesisUtterance) { if (!Speech.warned) { Speech.warned = true; toast(I.t("No voice is available in this view. Open the page in Chrome or the Claude desktop app to hear Italian.")); } return Promise.resolve(false); }
      synth.cancel();
      const cast = Speech.deviceCast();
      return new Promise((res) => {
        let i = 0;
        const next = () => {
          if (i >= lines.length) return res(true);
          const u = new SpeechSynthesisUtterance(lines[i].text);
          const g = lines[i].g, v = cast[g];
          u.lang = "it-IT"; if (v) u.voice = v; u.rate = rate;
          u.pitch = 1; // never fake a second voice by shifting pitch: it does not sound Italian
          const n = i++;
          u.onstart = () => opts.onLine && opts.onLine(n);
          u.onend = next; u.onerror = () => res(false);
          synth.speak(u);
        };
        next();
      });
    },
  };

  /* ---------- the tutor (Claude) ---------- */
  // Every task that asks the tutor, by the name the course's own server knows it by (server/src/tutor.js, KINDS).
  const TUTOR_TASKS = ["chat", "hint", "explain", "more", "ask", "feedback", "story"];
  // On the course's own server the tutor is server/src/tutor.js, with the same contract as the artifact's `sample`:
  // fn(input, opts) gives { text }, fn.json(input, opts) the parsed value, opts.onText({ text }) gets the reply so far.
  // The reply streams as server-sent events; where the browser cannot read a body as it arrives, it comes whole.
  const remoteTutor = (input, opts) => askServer(input, opts).then((end) => ({ text: end.text }));
  remoteTutor.json = (input, opts) => askServer(input, opts).then((end) => end.json);
  async function askServer(input, opts) {
    opts = opts || {};
    const gone = (e) => ({ code: e && e.name === "AbortError" ? "cancelled" : "upstream_error" });
    let r;
    try {
      r = await fetch(backend + "tutor/ask", { method: "POST", credentials: "same-origin", signal: opts.signal, body: JSON.stringify({ kind: opts.kind, input }),
        headers: { "X-Requested-With": "italiano", "Content-Type": "application/json" } });
    } catch (e) { throw gone(e); }
    if (!r.ok) {
      const data = await r.json().catch(() => null), err = (data && data.error) || "";
      if (r.status === 401) { if (Account.me) { Account.me = null; changed(); } throw { code: "session_expired" }; }
      if (r.status === 404) throw { code: "not_granted" };
      if (r.status === 413) throw { code: "too_long" };
      if (r.status === 429 && (err === "daily_limit" || err === "month_limit")) throw { code: err };
      throw { code: r.status === 429 || r.status === 503 ? "rate_limited" : "upstream_error" };
    }
    let soFar = "", end = null;
    const take = (chunk) => { // reads the complete events in chunk and returns the unfinished rest
      const events = chunk.split(/\r?\n\r?\n/), rest = events.pop();
      events.forEach((ev) => ev.split(/\r?\n/).forEach((line) => {
        if (line.slice(0, 5) !== "data:") return; // ": ok" and ": hb" are only there to keep the line open
        let o = null; try { o = JSON.parse(line.slice(5)); } catch (e) { return; }
        if (o && o.t === "text") { soFar += o.d; if (opts.onText) opts.onText({ text: soFar }); }
        else if (o && (o.t === "done" || o.t === "error")) end = o;
      }));
      return rest;
    };
    try {
      if (r.body && r.body.getReader && window.TextDecoder) {
        const reader = r.body.getReader(), dec = new TextDecoder();
        let buf = "";
        for (;;) { const step = await reader.read(); if (step.done) break; buf = take(buf + dec.decode(step.value, { stream: true })); }
        take(buf + dec.decode() + "\n\n");
      } else take((await r.text()) + "\n\n");
    } catch (e) { throw gone(e); }
    if (!end) throw { code: "upstream_error" }; // the line broke before the end
    if (end.t === "error") throw { code: end.code || "upstream_error" };
    return end;
  }
  // The artifact's `sample` gets the options it knows: the task name is for the course's own server only.
  const forSample = (opts) => { if (Account.backend || !opts || !("kind" in opts)) return opts; const o = Object.assign({}, opts); delete o.kind; return o; };
  const AI = {
    fn: null, off: false,
    kinds: null, // on the course's own server: the tasks it answers (GET api/tutor/config); null on the artifact, where sample does all
    async init() { if (Account.backend) return; AI.fn = await use("sample"); changed(); }, // the server's answer arrives in initServer
    // The one rule: AI.can(task) says whether that tutor task works here (the artifact's sample does every task; the
    // course's own server lists the ones it answers). AI.ok: every task does. Screens ask AI.can, through AI.slot.
    get ok() { return TUTOR_TASKS.every((k) => AI.can(k)); },
    can(task) { return !!AI.fn && !AI.off && (!AI.kinds || AI.kinds.includes(task)); },
    // A piece of a screen that depends on one task: on() while it works, off() (or nothing) while it does not. The
    // tutor's availability arrives after the first paint (the server's answer, the artifact's sample) and can drop
    // (switched off for the page): the slot swaps only its own contents then, so nothing else on the screen is redrawn
    // (no typed text, choice or playing audio is lost). It stops following once it is off the page: checked one task
    // after it was made (screens are built and attached in one go), and again whenever it is asked to redraw.
    slot(task, on, off) { return slotWhen("span.tutor-slot", () => AI.can(task), on, off); },
    // Every tutor call is given AI.signal(): it is cancelled when the learner leaves the screen (AI.leave, called on
    // every navigation), and also by `own` when given (a Stop button). A cancelled call shows nothing.
    screen: new AbortController(),
    leave() { AI.screen.abort(); AI.screen = new AbortController(); AI.shown = false; },
    // For Refresh, which does not reload while a tutor call runs (pending) or a reply is on screen (shown: a reply has
    // arrived since the last AI.leave, which every navigation and every switch inside a screen calls).
    pending: 0, shown: false,
    get busy() { return AI.pending > 0 || AI.shown; },
    track(run) { AI.pending++; const end = () => { AI.pending = Math.max(0, AI.pending - 1); }; run.then(end, end); return run; },
    signal(own) {
      const c = new AbortController(), stop = () => c.abort();
      [AI.screen.signal, own].forEach((s) => { if (!s) return; if (s.aborted) stop(); else s.addEventListener("abort", stop, { once: true }); });
      return c.signal;
    },
    fail(e, opts) {
      // a call stopped on purpose (screen left, Stop pressed) is "cancelled", however the copy reports it
      if ((opts && opts.signal && opts.signal.aborted) || (e && e.name === "AbortError")) return "cancelled";
      const code = (e && e.code) || "upstream_error";
      if (["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(code)) { AI.off = true; changed(); }
      return code;
    },
    // A reply that arrives after its call was stopped (a copy whose `sample` ignores the signal) is not used.
    text(input, opts) { return AI.track(AI.fn(input, forSample(opts)).then(AI.kept(opts), (e) => { throw { code: AI.fail(e, opts), text: e && e.text }; })); },
    json(input, opts) { return AI.track(AI.fn.json(input, forSample(opts)).then(AI.kept(opts), (e) => { throw { code: AI.fail(e, opts), text: e && e.text }; })); },
    kept: (opts) => (v) => { if (opts && opts.signal && opts.signal.aborted) throw { code: "cancelled" }; AI.shown = true; return v; },
    say(code) {
      /* i18n:start */
      const SAY = {
        cancelled: "", rate_limited: "The tutor is busy or you have reached a usage limit. Try again in a little while.",
        session_expired: "Your Claude session expired. Sign in again, then retry.", refused: "The tutor could not answer that. Try rephrasing.",
        invalid_json: "The tutor's answer came back garbled. Try again.", not_granted: "The tutor is switched off for this page. Allow it in the page's Permissions menu to use this.",
        other: "The tutor could not be reached. Check your connection and try again.",
        daily_limit: "You have reached today's limit for the tutor. Try again tomorrow.",
        month_limit: "The tutor has reached its limit for this month. It will be back next month.",
        too_long: "That is too long for the tutor. Shorten it and try again.",
        // on the course's own server, where these say something else
        session_expired_here: "Your session has ended. Sign in again, then retry.",
        not_granted_here: "The tutor is not available on this course server right now.",
      };
      /* i18n:end */
      if (code === "cancelled") return "";
      const key = Account.backend && SAY[code + "_here"] ? code + "_here" : code;
      return I.t(SAY[key] ?? SAY.other);
    },
  };

  const levelGuide = {
    A1: "A1: present tense only, very common everyday words, sentences of at most 8 words.",
    A2: "A2: present, passato prossimo, imperfetto and simple future; common words; short sentences.",
    B1: "B1: all common tenses, conditional and present subjunctive where natural; everyday and work vocabulary.",
    B2: "B2: natural adult Italian with idioms, subjunctive and hypotheticals, at a normal conversational length.",
  };

  /* ---------- a new version of the course: an open page picks it up by itself (self-hosted copy only) ---------- */
  // nginx puts the version of the course files in <meta name="italiano-version"> and answers GET api/version with the
  // version it serves now (nginx/version.sh). When they differ, the page reloads itself once per version per tab, only
  // when nothing can be lost: on the next move between screens (that screen is replaced anyway), or after a while hidden
  // and idle (Refresh.safe, set by js/app.js). Before any automatic reload it asks for the version and the session again
  // and settles progress, so it never reloads offline, in the middle of a deploy or into the sign-in page. Otherwise, or
  // if a reload did not bring the version, a notice (js/app.js) offers a Reload button; it can be closed for that version.
  // After an automatic attempt that failed (a request failed or timed out), none is tried for cfg.gap, so moves are not
  // held up again and again while the server half-answers. Without the backend tag (the artifact) nothing here runs.
  // A check that fails does nothing.
  const K_REFRESH = "italiano.refresh.v1"; // sessionStorage: per tab, survives the reload: { v, at, y, hash }
  const K_CLOSED = "italiano.refresh.closed.v1"; // sessionStorage: the version whose notice was closed in this tab
  const Refresh = (() => {
    const meta = document.querySelector('meta[name="italiano-version"]');
    const loaded = meta ? meta.content : "";
    // every: a check while open; gap: the least time between checks on moves and returns; hiddenFor: hidden this long
    // (and idle) before a reload; noteAfter: a pending version shows the notice after this long; wait: each request's limit.
    const cfg = { every: 600000, gap: 60000, hiddenFor: 60000, noteAfter: 900000, wait: 4000 };
    let latest = "", since = 0, going = false, last = null, hidAt = 0, hideTimer = 0, noteTimer = 0, started = false, canWrite = null, told = false, failedAt = null, inflight = null;
    const ago = (at) => Math.abs(Date.now() - at); // intervals on this device only; a clock set back cannot block anything
    const record = () => { try { const r = JSON.parse(sessionStorage.getItem(K_REFRESH)); return r && typeof r === "object" ? r : null; } catch (e) { return null; } };
    const writable = () => {
      if (canWrite === null) try { sessionStorage.setItem(K_REFRESH + ".probe", "1"); sessionStorage.removeItem(K_REFRESH + ".probe"); canWrite = true; } catch (e) { canWrite = false; }
      return canWrite;
    };
    const tried = () => !!latest && (record() || {}).v === latest;
    // the closed version is also kept here, so Close works when sessionStorage cannot be written
    let shut = "";
    const closed = () => { try { return sessionStorage.getItem(K_CLOSED) || shut; } catch (e) { return shut; } };
    const tell = () => { if (R.note !== told) { told = R.note; changed(); } }; // the header redraws when the notice comes or goes
    // The version now served, or "" (offline, an older nginx without it, an error, no answer within cfg.wait). Never throws.
    async function ask() {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), cfg.wait);
      try {
        // ?t=: a cache in front (a Cloudflare rule that overrides the origin's no-store) cannot keep an old answer; nginx's
        // exact location ignores the query, and its log leaves queries out
        const r = await fetch(backend + "version?t=" + Date.now(), { cache: "no-store", credentials: "same-origin", signal: ctl.signal });
        const d = r.status === 200 ? await r.json() : null;
        return d && typeof d.v === "string" && /^[\w.-]{1,64}$/.test(d.v) ? d.v : "";
      } catch (e) { return ""; } finally { clearTimeout(timer); }
    }
    // One reload attempt (see go): resolves false when it did not reload.
    async function attempt(why, still) {
      const auto = why !== "asked", failed = () => { if (auto) failedAt = Date.now(); return false; };
      if (auto && !R.due()) return false;
      if (why === "hidden" && !R.safe()) return false;
      going = true;
      try {
        const v = await ask();
        if (!v) return failed();
        if (v === loaded) { latest = ""; tell(); return false; }
        latest = v;
        if (auto) {
          if (!R.due()) return false;
          // a 401: the session ended without the page knowing, and a reload would land on the sign-in page; a 502:
          // the app is still being rebuilt
          try { await Account.api("GET", "me", null, cfg.wait); } catch (e) { return failed(); }
        }
        if (!(await Store.settle(cfg.wait))) return failed();
        if (Account.leaving || (still && !still())) return false;
        if (why === "hidden" && !(document.hidden && R.safe())) return false;
        try { sessionStorage.setItem(K_REFRESH, JSON.stringify({ v, at: Date.now(), y: why === "hidden" ? Math.round(window.scrollY) : 0, hash: location.hash })); }
        catch (e) { if (auto) return false; }
        // a notice closed before: if this reload does not bring the version, the notice comes back (no attempt is left)
        try { sessionStorage.removeItem(K_CLOSED); } catch (e) { /* nothing kept */ }
        location.reload();
        return true;
      } finally { going = false; }
    }
    const R = {
      cfg, get loaded() { return loaded; }, get latest() { return latest; }, get going() { return going; },
      get pending() { return latest !== "" && latest !== loaded; },
      // an automatic reload is still allowed for the pending version (and the last attempt did not just fail)
      due() { return R.pending && !tried() && writable() && (failedAt === null || ago(failedAt) >= cfg.gap); },
      // the notice shows: this tab already reloaded for this version, cannot keep a record, or waited long enough; and
      // it was not closed for this version
      get note() { return R.pending && closed() !== latest && (tried() || !writable() || ago(since) >= cfg.noteAfter); },
      close() { shut = latest; try { sessionStorage.setItem(K_CLOSED, latest); } catch (e) { /* kept in shut for this page */ } tell(); },
      safe: () => !document.querySelector("#main > *"), // nothing was ever drawn; js/app.js replaces it with its idle()
      async check(force) {
        if (!Account.backend) return;
        if (!force && last !== null && ago(last) < cfg.gap) return;
        last = Date.now();
        const v = await ask();
        if (!v) return;
        if (v === loaded) latest = ""; // a rolled-back deploy withdraws the notice
        else if (v !== latest) {
          latest = v; since = Date.now();
          clearTimeout(noteTimer); noteTimer = setTimeout(tell, cfg.noteAfter + 50);
        }
        tell();
        if (document.hidden && hidAt && ago(hidAt) >= cfg.hiddenFor) R.go("hidden");
      },
      // why: "move" (the hash changed: the new screen is about to be drawn), "hidden" (hidden and idle), "asked" (the
      // notice's button). still(): for a move, false once something else has drawn a screen meanwhile. Resolves false
      // when it did not reload.
      go(why, still) {
        // the Reload button pressed while an automatic attempt runs: its outcome, then (if it did not reload) one of its own
        if (going && why === "asked" && inflight) return inflight.then((ok) => ok || R.go(why, still));
        if (!Account.backend || going || Account.leaving || !R.pending) return Promise.resolve(false);
        return (inflight = attempt(why, still));
      },
      // Where a reload while hidden left the page: the same screen, scrolled as it was (js/app.js, after the first draw).
      back() { const r = record(); return r && ago(r.at || 0) < 15000 && r.hash === location.hash && r.y > 0 ? r.y : 0; },
      start() {
        if (!Account.backend || started) return;
        started = true;
        setInterval(() => R.check(true), cfg.every);
        const hide = () => { clearTimeout(hideTimer); hidAt = Date.now(); hideTimer = setTimeout(() => R.go("hidden"), cfg.hiddenFor); };
        document.addEventListener("visibilitychange", () => {
          if (document.hidden) hide();
          else { clearTimeout(hideTimer); hidAt = 0; R.check(); }
        });
        window.addEventListener("pageshow", (e) => { if (e.persisted) R.check(); });
        if (document.hidden) hide(); // opened in a background tab
        R.check(true);
      },
    };
    return R;
  })();

  Object.assign(I, { genderOf, cast, h, add, dirOf, cellKinds, tableSay, spoken, clear, md, toast, shuffle, pick, dayNum, dayKey, norm, strip, grade, gradeForm, ACCENTED, speechMatch, allUnits, unitById, levelOf, Store, Speech, AI, Account, Refresh, levelGuide });
  I.boot = function () { localEpochs(); initCloud(); Speech.init(); AI.init(); };
  I.epochs = epochs; // for the tests
  // Started here, not from I.boot: a tab whose later scripts failed to load in the middle of a deploy still heals.
  Refresh.start();
})();
