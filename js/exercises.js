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
      type: "button", title: opts.slow ? t("Play slowly") : t("Listen"), "aria-label": opts.slow ? t("Play slowly") : t("Listen"),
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
    drill(unit, d) {
      const opts = shuffle(d.options);
      return { type: "choice", unit: unit.id, ask: t("Fill the gap"), prompt: d.q, promptIt: true, sub: d.en, options: opts.map((o) => ({ label: o, it: true })), answer: opts.indexOf(d.a), after: d.q.replace("___", d.a), sayAfter: d.q.replace("___", d.a), grammar: unit.grammar.map((g) => g.h).join("; ") };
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
  const short = (unit, n) => pick(unit.phrases.filter((p) => p[0].split(/\s+/).length <= 9).length >= n ? unit.phrases.filter((p) => p[0].split(/\s+/).length <= 9) : unit.phrases, n);
  const earlier = (unit, n) => { const all = I.allUnits(); return pick(all.slice(Math.max(0, all.indexOf(I.unitById(unit.id)) - 4), all.indexOf(I.unitById(unit.id))), n).map(I.loc); };

  const Rounds = {
    // Session 1: words and forms.
    p1(u) {
      const vs = shuffle(u.vocab);
      return [Q.match(u, vs.slice(0, 5))]
        .concat(shuffle([].concat(
          vs.slice(5, 9).map((v) => Q.vocab(u, v, "it-en")), vs.slice(9, 12).map((v) => Q.vocab(u, v, "listen")),
          vs.slice(12, 15).map((v) => Q.vocab(u, v, "en-it")), pick(u.drills, 6).map((d) => Q.drill(u, d)))));
    },
    // Session 2: sentences, plus a few items from earlier weeks so they keep coming back.
    p2(u) {
      const old = earlier(u, 3).flatMap((o) => [Q.drill(o, pick(o.drills, 1)[0]), Q.vocab(o, pick(o.vocab, 1)[0], "it-en")]).slice(0, 4);
      return shuffle([].concat(short(u, 4).map((p) => Q.build(u, p)), pick(u.drills, 7).map((d) => Q.drill(u, d)),
        pick(u.vocab.filter((v) => v[0].split(" ").length <= 2), 3).map((v) => Q.translate(u, v)), pick(u.vocab, 2).map((v) => Q.vocab(u, v, "listen")), old));
    },
    dictation(u) { return short(u, 6).map((p) => Q.dictation(u, p)); },
    shadow(u) { return short(u, 6).map((p) => Q.speak(u, p)); },
    quiz(u) {
      return shuffle([].concat(pick(u.drills, 8).map((d) => Q.drill(u, d)), pick(u.vocab, 3).map((v) => Q.vocab(u, v, "en-it")),
        pick(u.vocab, 2).map((v) => Q.vocab(u, v, "listen")), short(u, 2).map((p) => Q.build(u, p)), short(u, 1).map((p) => Q.dictation(u, p))));
    },
    listening(u) { const c = audioContext(u); const text = u.dialogue.lines.map((l) => (l[0] ? l[0] + ": " : "") + l[1]).join("\n"); return u.dialogue.questions.map((q) => Q.comp(q, c, { unit: u.id, text })); },
    reading(u) { const c = { kind: "text", title: u.reading.title, text: u.reading.text }; return u.reading.questions.map((q) => Q.comp(q, c, { unit: u.id })); },
    mixed(units, n) {
      const out = [];
      for (let i = 0; i < n; i++) {
        const u = units[Math.floor(Math.random() * units.length)], r = i % 5;
        out.push(r === 0 ? Q.build(u, short(u, 1)[0]) : r === 1 ? Q.vocab(u, pick(u.vocab, 1)[0], "listen") : r === 2 ? Q.vocab(u, pick(u.vocab, 1)[0], "en-it") : Q.drill(u, pick(u.drills, 1)[0]));
      }
      return out;
    },
  };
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
    const bar = h("div.rbar-fill"), count = h("span.rcount");
    const stage = h("div.stage"), foot = h("div.rfoot");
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
        if (current.first) { counted++; if (ok) right++; }
        if (!ok && opts.retry && current.first) queue.push({ it: current.it, first: false });
        clear(foot); foot.className = "rfoot show " + (ok ? "good" : "bad");
        const body = h("div.rfoot-body", h("strong", ok ? (info.title || "Giusto!") : (info.title || "Non proprio")),
          info.detail ? h("div.rdetail", { dir: "auto" }, info.detail) : null, info.note ? h("div.rnote", { dir: "auto" }, info.note) : null);
        const why = h("div.why", { dir: "auto" });
        const actions = h("div.rfoot-actions");
        if (!ok && current.it.type !== "speak" && current.it.type !== "match") {
          const it = current.it;
          actions.append(AI.slot("explain", () => h("button.btn.ghost.small", { type: "button", onclick: (e) => { e.target.disabled = true; explain(it, info.given, why, !opts.exam); } }, t("Why?"))));
        }
        const go = h("button.btn.primary", { type: "button", onclick: next }, t("Continue"), icon("next"));
        actions.append(go);
        foot.append(body, actions, why);
        if (info.say) Speech.say(info.say);
        go.focus({ preventScroll: true });
      },
      skip() { if (!answered) { answered = true; next(); } },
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
      if (it.context) stage.append(contextPanel(it.context, pos === 0 || queue[pos - 1].it.context !== it.context));
      stage.append(RENDER[it.type](it, api));
      stage.scrollTop = 0;
    }
    function finish() {
      done();
      const pct = counted ? Math.round((right / counted) * 100) : 100;
      const xp = right * 10 + (pct >= 90 ? 20 : 0);
      if (xp) Store.addXP(xp);
      const res = { pct, right, total: counted, xp };
      if (opts.quiet) return opts.onFinish && opts.onFinish(res);
      clear(host).append(h("div.result",
        h("div.eyebrow", opts.title || t("Round complete")),
        h("div.score", h("span.it", String(pct)), h("small", "%")),
        h("p.lead", pct >= 90 ? "Bravissimo!" : pct >= 70 ? "Ben fatto!" : "Continua così, ci sei quasi."),
        h("p.muted", t("{r} of {n} right on the first try", { r: right, n: counted }) + " · +" + xp + " XP"),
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
    const about = item.type === "build" ? "Translate into Italian: \"" + item.en + "\". Correct answer: \"" + item.it + "\"."
      : item.type === "type" ? (item.audio ? "Dictation of: \"" + item.answer + "\"." : "Translate \"" + item.prompt + "\" into Italian. Correct answer: \"" + item.answer + "\".")
      : "Question: \"" + (item.prompt || item.audio) + "\". Options: " + item.options.map((o) => o.label).join(" | ") + ". Correct answer: \"" + item.options[item.answer].label + "\".";
    try {
      await AI.text("You are a patient Italian teacher. A learner at level " + level + " got an exercise wrong. " + about +
        (passage ? "\nThe question is about this text:\n\"\"\"\n" + passage + "\n\"\"\"\n" : "") +
        (given ? " The learner answered: \"" + given + "\"." : "") + (item.grammar ? " Grammar topic of the unit: " + item.grammar + "." : "") +
        " In at most 50 words, in " + I.explainIn() + ", explain why the correct answer is right" + (passage ? " (point to the part of the text that shows it)" : "") + " and what was wrong with the learner's answer. If you state a rule, give its real scope, not \"always\" unless it is. Plain text, no markdown.",
        { kind: "explain", modelTier: "quick", signal: AI.signal(), onText: ({ text }) => { out.textContent = text; } });
    } catch (e) { out.textContent = AI.say(e.code); }
  }

  /* ---------- renderers ---------- */
  const RENDER = {
    choice(it, api) {
      const btns = it.options.map((o, i) => h("button.opt" + (o.it ? ".it" : ""), { type: "button", dir: o.it ? "ltr" : "auto", onclick: () => choose(i) }, h("kbd", String(i + 1)), h("span", o.label)));
      function choose(i) {
        if (btns[0].disabled) return;
        btns.forEach((b, j) => { b.disabled = true; if (j === it.answer) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
        api.answer(i === it.answer, { detail: it.after || it.options[it.answer].label, given: it.options[i].label, say: it.sayAfter });
      }
      api.keys((e) => { const n = Number(e.key); if (n >= 1 && n <= btns.length) choose(n - 1); });
      if (it.audio && it.hidden) Speech.say(it.audio);
      return h("div.q", h("div.ask", it.ask),
        it.prompt ? h("div.prompt" + (it.promptIt ? ".it" : ""), { dir: it.promptIt ? "ltr" : "auto" }, it.prompt, it.audio && !it.hidden ? sayBtn(it.audio) : null) : null,
        it.audio && it.hidden ? listenRow(it.audio, true) : null,
        it.sub ? h("div.sub", { dir: "auto" }, it.sub) : null, h("div.opts", btns));
    },
    type(it, api) {
      const input = h("input.answer.it", { type: "text", id: "answer-input", autocomplete: "off", autocapitalize: "off", spellcheck: false, lang: "it", placeholder: t("Type in Italian"), "aria-label": t("Your answer") });
      const check = h("button.btn.primary", { type: "button", onclick: submit }, t("Check"));
      function submit() {
        if (input.disabled || !input.value.trim()) return;
        let g = I.grade(input.value, it.answer);
        if (g === "no" && it.article) g = I.grade(input.value, it.answer.replace(/^(il|lo|la|i|gli|le|un|uno|una) |^(l'|un')/i, "")) === "ok" ? "article" : "no";
        input.disabled = true; check.disabled = true;
        const note = { accent: t("Right letters, but check the accents."), typo: t("Almost: one small spelling slip."), article: t("Right word. Learn it with its article.") }[g];
        api.answer(g !== "no", { detail: it.after || it.answer, note, given: input.value, say: it.audio ? null : it.answer });
      }
      input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !input.disabled) { e.preventDefault(); e.stopPropagation(); submit(); } });
      if (it.audio) Speech.say(it.audio);
      setTimeout(() => input.focus({ preventScroll: true }), 30);
      return h("div.q", h("div.ask", it.ask), it.prompt ? h("div.prompt", { dir: "auto" }, it.prompt) : null, it.audio ? listenRow(it.audio, true) : null,
        input, accentBar(input), h("div.row", check));
    },
    build(it, api) {
      const line = h("div.build-line.it", { "aria-label": t("Your sentence") }), bank = h("div.bank");
      const check = h("button.btn.primary", { type: "button", disabled: true, onclick: submit }, t("Check"));
      const tiles = it.tiles.map((w) => { const b = h("button.tile.it", { type: "button", onclick: () => { if (check.dataset.done) return; (b.parentNode === bank ? line : bank).append(b); check.disabled = !line.children.length; } }, w); return b; });
      add(bank, tiles);
      function submit() {
        const given = [...line.children].map((b) => b.textContent).join(" ");
        check.dataset.done = "1"; check.disabled = true;
        api.answer(I.grade(given, it.it) !== "no", { detail: it.it, given, say: it.it });
      }
      return h("div.q", h("div.ask", t("Build the sentence in Italian")), h("div.prompt", { dir: "auto" }, it.en), line, bank, h("div.row", check));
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
      const mk = (text, i, side) => { const b = h("button.tile.m" + (side ? "" : ".it"), { type: "button", dir: side ? "auto" : "ltr", onclick: () => tap(b, i, side) }, text); return b; };
      const A = it.pairs.map((p, i) => mk(p[0], i, 0)), B = shuffle(it.pairs.map((p, i) => mk(p[1], i, 1)));
      function tap(b, i, side) {
        if (b.disabled) return;
        if (!side) Speech.say(it.pairs[i][0]);
        if (!sel || sel.side === side) { sel && sel.b.classList.remove("sel"); sel = { b, i, side }; b.classList.add("sel"); return; }
        if (sel.i === i) { [b, sel.b].forEach((x) => { x.disabled = true; x.classList.remove("sel"); x.classList.add("right"); }); left--; }
        else { slips++; const o = sel.b; [b, o].forEach((x) => x.classList.add("wrong")); setTimeout(() => [b, o].forEach((x) => x.classList.remove("wrong", "sel")), 500); }
        sel = null;
        if (!left) api.answer(slips <= 1, { title: slips <= 1 ? "Giusto!" : "Fatto", detail: slips ? t("{n} slips", { n: slips }) : "" });
      }
      return h("div.q", h("div.ask", t("Match each Italian word with its meaning")), h("div.match", h("div.col", A), h("div.col", B)));
    },
  };

  Object.assign(I, { icon, sayBtn, listenRow, micBtn, accentBar, Rounds, Q, run, audioContext });
})();
