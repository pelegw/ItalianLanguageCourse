/* Italiano core: content registry, saved progress, speech, tutor access, helpers. */
(function () {
  "use strict";
  const I = (window.ITALIANO = {
    levels: {},
    order: ["A1", "A2", "B1", "B2"],
    register(m) { this.levels[m.level] = m; },
  });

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
    return el;
  }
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
    return String(s || "").toLowerCase().replace(/[‘’`´]/g, "'")
      .replace(/[.,!?;:"«»()\[\]…–—]/g, " ").replace(/\s+/g, " ").trim();
  }
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  // "ok" exact, "accent" right letters but an accent is off, "typo" one slip in a longer answer, "no".
  function grade(given, expected) {
    const g = norm(given), e = norm(expected);
    if (!g) return "no";
    if (g === e) return "ok";
    if (strip(g) === strip(e)) return "accent";
    if (e.length >= 7 && lev(strip(g), strip(e)) <= 1) return "typo";
    return "no";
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
  // Dialogue lines [[speaker, italian, ...]] -> lines to read, each with its speaker's voice.
  function cast(lines) {
    const names = [...new Set(lines.map((l) => l[0]))];
    const same = names.length > 1 && genderOf(names[0]) === genderOf(names[1]);
    return lines.map((l) => ({ text: l[1], g: l[0] ? genderOf(l[0]) : undefined, alt: same && l[0] === names[1] }));
  }

  /* ---------- curriculum lookups ---------- */
  const allUnits = () => I.order.flatMap((L) => (I.levels[L] ? I.levels[L].units : []));
  const unitById = (id) => allUnits().find((u) => u.id === id);
  const levelOf = (u) => u.id.slice(0, 2).toUpperCase();

  /* ---------- saved progress ---------- */
  const K_STATE = "italiano.state.v1", K_SRS = "italiano.srs.v1";
  const blank = () => ({ v: 1, t: 0, xp: 0, streak: { last: "", n: 0, best: 0 }, units: {}, tests: {}, days: {}, prefs: { rate: 0.9, voice: "claude", autoSpeak: true } });
  const read = (k, def) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : def; } catch (e) { return def; } };
  let state = Object.assign(blank(), read(K_STATE, {}));
  state.prefs = Object.assign(blank().prefs, state.prefs || {});
  let srs = Object.assign({ t: 0, c: {} }, read(K_SRS, {}));

  const cloud = { status: "checking", refs: null, ready: { state: false, srs: false }, busy: {}, dirty: {}, timer: {} };
  const listeners = new Set();
  const changed = () => listeners.forEach((f) => { try { f(); } catch (e) { console.error(e); } });

  function persist(which) {
    const obj = which === "srs" ? srs : state;
    obj.t = Date.now();
    try { localStorage.setItem(which === "srs" ? K_SRS : K_STATE, JSON.stringify(obj)); } catch (e) { /* storage may be off */ }
    pushSoon(which);
  }
  function pushSoon(which) {
    if (!cloud.refs || !cloud.ready[which]) return;
    cloud.dirty[which] = true;
    clearTimeout(cloud.timer[which]);
    cloud.timer[which] = setTimeout(() => push(which), 2500);
  }
  async function push(which) {
    if (cloud.busy[which] || !cloud.dirty[which]) return;
    cloud.busy[which] = true; cloud.dirty[which] = false;
    try { await cloud.refs[which].set(JSON.parse(JSON.stringify(which === "srs" ? srs : state))); setCloud("synced"); }
    catch (e) { if (e && (e.code === "invalid_argument" || e.code === "revoked" || e.code === "not_granted")) setCloud("local"); }
    cloud.busy[which] = false;
    if (cloud.dirty[which]) pushSoon(which);
  }
  function setCloud(s) { if (cloud.status !== s) { cloud.status = s; changed(); } }

  async function initCloud() {
    const use = (n) => (window.claude && window.claude.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null));
    const [db, user] = await Promise.all([use("db"), use("user")]);
    const id = db && user ? await user.id().catch(() => null) : null;
    if (!id) return setCloud("local");
    const col = db.collection("data/users/" + id);
    cloud.refs = { state: col.doc("progress"), srs: col.doc("srs") };
    const slow = setTimeout(() => { if (cloud.status === "checking") setCloud("waiting"); }, 10000);
    const watch = (which) => cloud.refs[which].onSnapshot((snap) => {
      const remote = snap.exists ? snap.data() : null;
      const local = which === "srs" ? srs : state;
      if (remote && (remote.t || 0) > (local.t || 0)) {
        const copy = JSON.parse(JSON.stringify(remote));
        if (which === "srs") srs = Object.assign({ t: 0, c: {} }, copy);
        else { state = Object.assign(blank(), copy); state.prefs = Object.assign(blank().prefs, state.prefs || {}); }
        try { localStorage.setItem(which === "srs" ? K_SRS : K_STATE, JSON.stringify(copy)); } catch (e) { /* ignore */ }
        changed();
      }
      if (!snap.metadata || !snap.metadata.fromCache) {
        clearTimeout(slow);
        const first = !cloud.ready[which];
        cloud.ready[which] = true;
        // Only now is it safe to write: the store has answered in full.
        if (first && (local.t || 0) > ((remote && remote.t) || 0)) pushSoon(which);
        if (cloud.ready.state && cloud.ready.srs) setCloud("synced");
      }
    }, () => { clearTimeout(slow); setCloud("local"); });
    watch("state"); watch("srs");
  }

  const Store = {
    get s() { return state; },
    get cards() { return srs.c; },
    get cloud() { return cloud.status; },
    onChange(f) { listeners.add(f); return () => listeners.delete(f); },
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
    reset() { state = blank(); srs = { t: 0, c: {} }; persist("state"); persist("srs"); changed(); },
  };

  /* ---------- speech out (listening) and in (speaking) ---------- */
  const use = (n) => (window.claude && window.claude.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null));
  const Speech = {
    tts: null, dict: null, ttsOff: false, warned: false, handler: null, buffer: "", partial: "", listening: false,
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
    canListen() { return !!Speech.dict; },
    // Must be called directly from a click or key press.
    listen(handler) {
      if (!Speech.dict) return false;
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
    stopListening() { if (Speech.dict) Speech.dict.stop().catch(() => {}); },
    canSpeak() { return (!!Speech.tts && !Speech.ttsOff) || (!!window.speechSynthesis && !Speech.ttsOff); },
    stop() {
      if (Speech.tts) Speech.tts.stop().catch(() => {});
      if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
    },
    // what: Italian string, or [{text, voice}] lines read in order. opts: {slow, onLine(i)}
    async say(what, opts) {
      opts = opts || {};
      if (Speech.ttsOff) return false;
      const rate = Math.max(0.7, Math.min(1.5, (state.prefs.rate || 0.9) * (opts.slow ? 0.8 : 1)));
      // One voice for everything, and the language named on every line, so the sound stays consistent.
      // Every line gets a male or female voice: the speaker's in a dialogue, otherwise a fixed pick per sentence
      // so the same sentence always sounds the same and both kinds of voice are heard.
      const lines = (Array.isArray(what) ? what : [{ text: what }]).map((l, i) => {
        const g = l.g || (hash(l.text) % 2 ? "f" : "m");
        return { text: l.text, language: "it", id: "l" + i, g, alt: !!l.alt, voice: Speech.claudeVoice(g) };
      });
      if (Speech.useClaude()) {
        let off = null;
        try {
          if (opts.onLine) off = Speech.tts.onLine(({ line }) => opts.onLine(line));
          await Speech.tts.speak(lines.map((l) => ({ text: l.text, language: l.language, id: l.id, voice: l.voice })), { language: "it", rate });
          return true;
        } catch (e) {
          const code = e && e.code;
          if (code === "not_granted") { Speech.ttsOff = true; changed(); toast("Reading aloud is switched off for this page. Turn it back on in the page's Permissions menu."); return false; }
          if (code === "stopped" || code === "no_gesture" || code === "busy") return false;
          if (!Speech.warned && window.speechSynthesis) { Speech.warned = true; toast("The Claude voice is taking a break. Using your device's Italian voice for now."); }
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
      if (!synth || !window.SpeechSynthesisUtterance) { if (!Speech.warned) { Speech.warned = true; toast("No voice is available in this view. Open the page in Chrome or the Claude desktop app to hear Italian."); } return Promise.resolve(false); }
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
  const AI = {
    fn: null, off: false,
    async init() { AI.fn = await use("sample"); changed(); },
    get ok() { return !!AI.fn && !AI.off; },
    fail(e) {
      const code = (e && e.code) || "upstream_error";
      if (["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(code)) { AI.off = true; changed(); }
      return code;
    },
    text(input, opts) { return AI.fn(input, opts).catch((e) => { throw { code: AI.fail(e), text: e && e.text }; }); },
    json(input, opts) { return AI.fn.json(input, opts).catch((e) => { throw { code: AI.fail(e), text: e && e.text }; }); },
    say(code) {
      return ({
        cancelled: "", rate_limited: "The tutor is busy or you have reached a usage limit. Try again in a little while.",
        session_expired: "Your Claude session expired. Sign in again, then retry.", refused: "The tutor could not answer that. Try rephrasing.",
        invalid_json: "The tutor's answer came back garbled. Try again.", not_granted: "The tutor is switched off for this page. Allow it in the page's Permissions menu to use this.",
      })[code] ?? "The tutor could not be reached. Check your connection and try again.";
    },
  };

  const levelGuide = {
    A1: "A1: present tense only, very common everyday words, sentences of at most 8 words.",
    A2: "A2: present, passato prossimo, imperfetto and simple future; common words; short sentences.",
    B1: "B1: all common tenses, conditional and present subjunctive where natural; everyday and work vocabulary.",
    B2: "B2: natural adult Italian with idioms, subjunctive and hypotheticals, at a normal conversational length.",
  };

  Object.assign(I, { genderOf, cast, h, add, clear, md, toast, shuffle, pick, dayNum, dayKey, norm, strip, grade, speechMatch, allUnits, unitById, levelOf, Store, Speech, AI, levelGuide });
  I.boot = function () { initCloud(); Speech.init(); AI.init(); };
})();
