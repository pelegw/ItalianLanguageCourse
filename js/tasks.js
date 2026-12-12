/* Larger activities: dialogue player, flashcard review, writing and speaking tasks with tutor feedback, tutor chat, stories. */
(function () {
  "use strict";
  const I = window.ITALIANO, { h, add, clear, Speech, Store, AI, sayBtn, micBtn, accentBar, icon } = I;
  const t = (...a) => I.t(...a);
  const wc = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
  const toggle = (label, on, fn, id) => h("label.switch", h("input", { type: "checkbox", id, checked: on, onchange: (e) => fn(e.target.checked) }), h("span", label));

  /* ---------- dialogue player ---------- */
  // lines: [[speaker, it, translation]]. opts.tutor: the text was written by the tutor (it is read aloud without being kept).
  function dialoguePlayer(d, opts) {
    opts = opts || {};
    const names = [...new Set(d.lines.map((l) => l[0]))];
    const read = I.cast(d.lines, d.cast); // d.cast: the voice of each speaker, where the text names it
    const rows = d.lines.map((l, i) => h("li.dl", h("span.who", l[0]),
      h("div.dl-text", h("div.it.dl-it", l[1]), h("div.dl-en", { dir: "auto" }, l[2])), sayBtn([read[i]], { tutor: opts.tutor })));
    const list = h("ol.dlg.hide-it.hide-en", rows);
    const mark = (i) => rows.forEach((r, j) => r.classList.toggle("now", j === i));
    const all = () => read;
    const play = (slow) => h("button.btn" + (slow ? ".ghost" : ".primary"), { type: "button", onclick: () => Speech.say(all(), { slow, onLine: mark, tutor: opts.tutor }).finally(() => mark(-1)) }, icon(slow ? "slow" : "play"), slow ? t("Play slowly") : t("Play the dialogue"));
    return h("div.player", h("div.player-head", h("div", h("h3.it", d.title), d.setting ? h("p.muted", { dir: "auto" }, d.setting) : null)),
      h("p.tip", { dir: "auto" }, t("Listen first without the text. Then show the Italian, and only then the translation.")),
      h("div.row.wrap", play(false), play(true), h("button.btn.ghost", { type: "button", onclick: () => Speech.stop() }, icon("stop"), t("Stop"))),
      h("div.row.wrap", toggle(t("Show Italian text"), false, (on) => list.classList.toggle("hide-it", !on), "dlg-it-" + (opts.id || "x")), toggle(t("Show translation"), false, (on) => list.classList.toggle("hide-en", !on), "dlg-en-" + (opts.id || "x"))),
      list);
  }

  /* ---------- flashcard review (spaced repetition) ---------- */
  function review(host, onDone) {
    const { due, fresh } = Store.due();
    const queue = I.shuffle(due).slice(0, 40).concat(fresh.slice(0, 15));
    let n = 0, seen = 0;
    if (!queue.length) { onDone && onDone(0); return; }
    const total = queue.length;
    function show() {
      if (n >= queue.length) { Store.addXP(seen * 4); return onDone && onDone(seen); }
      const c = queue[n], st = Store.card(c.key), u = I.loc(c.unit), v = u.vocab[Number(c.key.split(":")[1])];
      const toIt = st && st[3] >= 2; // once a word is familiar, recall the Italian from the meaning
      const back = h("div.fc-back", { hidden: true }, h("div" + (toIt ? ".it.fc-word" : ".fc-meaning"), { dir: toIt ? "ltr" : "auto" }, toIt ? v[0] : v[1]),
        h("div.fc-ex", h("span.it", v[2]), sayBtn(v[2])), h("div.muted", { dir: "auto" }, v[3]));
      const rateRow = h("div.rate", { hidden: true }, [[t("Again"), 0, "bad"], [t("Hard"), 1, ""], [t("Good"), 2, ""], [t("Easy"), 3, "good"]].map(([label, q, cls]) =>
        h("button.btn.ghost" + (cls ? "." + cls : ""), { type: "button", onclick: () => { Store.rate(c.key, q); if (q === 0) queue.push(c); seen++; n++; show(); } }, label)));
      const reveal = h("button.btn.primary", { type: "button", onclick: () => { back.hidden = false; rateRow.hidden = false; reveal.hidden = true; Speech.say(v[0]); } }, t("Show answer"));
      clear(host).append(h("div.flash",
        h("div.rtop", h("div.rbar", h("div.rbar-fill", { style: "width:" + Math.round((Math.min(n, total) / total) * 100) + "%" })), h("span.rcount", Math.min(n + 1, queue.length) + " / " + queue.length)),
        h("div.fc", h("div.eyebrow", u.title + " · " + (st ? t("review") : t("new word"))),
          h("div" + (toIt ? ".fc-meaning" : ".it.fc-word"), { dir: toIt ? "auto" : "ltr" }, toIt ? v[1] : v[0], toIt ? null : sayBtn(v[0])), back),
        reveal, rateRow));
      if (!toIt) Speech.say(v[0]);
      reveal.focus({ preventScroll: true });
    }
    show();
  }

  /* ---------- the mock exam's scale ---------- */
  // CILS: at A1 and A2 each of the five sections is out of 12 and passed at 7 (60 in all); at B1 and B2 out of 20,
  // passed at 11 (100 in all).
  const examScale = (L) => (L === "A1" || L === "A2" ? { max: 12, pass: 7 } : { max: 20, pass: 11 });
  // The tutor marks out of 20 at every level (the server checks 0-20); this puts that mark on the level's scale.
  // Math.round(s * 12 / 20) rounds to the nearest, halves up: 10 -> 6.0 -> 6 and 11 -> 6.6 -> 7, and since it never
  // decreases, every mark of 11 or more out of 20 becomes 7 or more out of 12 (a pass) and every mark of 10 or less
  // becomes 6 or less (a fail).
  const fromTwenty = (L, s) => Math.round((s * examScale(L).max) / 20);

  /* i18n:start */
  const SELF = ["Far off", "Partly", "Close", "As good"]; // self-rating buttons, worst to best
  /* i18n:end */

  /* ---------- writing and speaking tasks (exam skills) ---------- */
  // kind "write" | "speak". task = unit.writing | unit.writing2 (a request) | unit.speaking. opts: { exam, second (the
  // second task on a page: its own element ids) }.
  // onDone(mark, how): mark is the tutor's mark on the level's scale (examScale), how = { by: "tutor" }; after a
  // self-rating mark is null and how = { by: "self", label } (label: the English key of the button, e.g. "Partly").
  // A self-rating is the learner's own and is never a mark.
  function productionTask(host, kind, unit, task, onDone, opts) {
    const L = I.levelOf(unit), speak = kind === "speak", sc = examScale(L);
    const box = h("textarea.answer.it", { id: kind + "-answer" + (opts && opts.second ? "-2" : ""), rows: speak ? 5 : 8, lang: "it", spellcheck: false, placeholder: speak ? (Speech.canListen() ? t("Press Speak and talk. Your words appear here.") : t("Say it aloud. You can also type what you said to get feedback.")) : t("Write your answer in Italian") });
    const counter = h("span.muted"), out = h("div.feedback"), model = h("div.model", { hidden: true });
    const upd = () => { counter.textContent = t("{n} words", { n: wc(box.value) }) + (task.words ? " · " + t("target {a}-{b}", { a: task.words[0], b: task.words[1] }) : ""); };
    box.addEventListener("input", upd); upd();
    let base = "";
    // the microphone can arrive after the first paint (the course server's speaking check, the artifact's dictation)
    const mic = speak ? Speech.slot(() => {
      box.placeholder = t("Press Speak and talk. Your words appear here.");
      const m = micBtn({ onText: (x) => { box.value = (base + " " + x).trim(); upd(); }, onEnd: () => { base = box.value; } });
      m.addEventListener("click", () => { if (!m.classList.contains("on")) base = box.value; }, true);
      return m;
    }, () => { box.placeholder = t("Say it aloud. You can also type what you said to get feedback."); }, box) : null;
    add(model, h("div.eyebrow", t("Model answer")), h("p.it", task.model), sayBtn(task.model, { label: t("Listen") }));
    let finished = false;
    const finish = (mark, how) => { if (!finished) { finished = true; Store.addXP(25); } onDone && onDone(mark, how); };
    const self = h("div.selfrate", { hidden: true }, h("span.muted", t("Compare your answer with the model. How close were you?")),
      opts && opts.exam ? h("small.muted", { dir: "auto" }, t("This is your own rating: it is shown with your result, but it is not a mark and does not count towards passing.")) : null,
      h("div.row.wrap", SELF.map((label) => h("button.btn.ghost", { type: "button", onclick: () => { self.hidden = true; finish(null, { by: "self", label }); } }, t(label)))));
    // In the mock exam the model answer is shown only once the outcome is settled: the tutor's mark has arrived, there is
    // no tutor (the section can only be rated by the learner, which is not a mark), or the learner chose to rate
    // themselves instead (the tutor is then not asked). Otherwise it could be copied into the answer and marked as a pass.
    // And one tutor mark per section: after a mark, "Get feedback" stays off, so a failing mark cannot be retried.
    const exam = !!(opts && opts.exam);
    let selfOnly = false;
    const settled = () => !exam || !!out.dataset.scored || selfOnly || !AI.can("feedback");
    // Once the model answer has been shown in the exam, the section can no longer be marked by the tutor, even if the tutor
    // arrives later (it could be copied into the answer).
    const showModel = h("button.btn.ghost", { type: "button", onclick: () => { if (!settled()) return; model.hidden = false; showModel.hidden = true; if (exam && !out.dataset.scored) { selfOnly = true; ask.disabled = true; selfBtn.hidden = true; } if (!finished && !out.dataset.scored) self.hidden = false; } }, t("Show the model answer"));
    const lockModel = () => { showModel.disabled = !settled(); showModel.title = showModel.disabled ? t("In the exam the model answer is shown after the tutor's mark.") : ""; };
    const selfBtn = h("button.btn.ghost", { type: "button", id: kind + "-self-instead" + (opts && opts.second ? "-2" : ""), onclick: () => { selfOnly = true; ask.disabled = true; selfBtn.hidden = true; lockModel(); showModel.click(); } }, t("Rate myself instead (not marked)"));
    const ask = h("button.btn.primary", { type: "button", onclick: async () => {
      if (exam && (out.dataset.scored || selfOnly)) return;
      if (wc(box.value) < 3) { I.toast(t("Write or say a few words first.")); return; }
      ask.disabled = true; clear(out).append(h("p.muted", t("The tutor is reading your answer…")));
      try {
        const r = await AI.json(
          "You are a CILS examiner and an encouraging Italian tutor. Candidate level: " + L + ". Task given to the candidate: \"" + task.prompt + "\"" + (task.words ? " Target length: " + task.words.join("-") + " words." : "") +
          (speak ? " This was a SPOKEN answer transcribed by speech recognition: its punctuation, capitals and spelling come from the transcription and are never mistakes." : " This is a written answer.") +
          // in the exam the task is the unit's own, whose model answer the candidate may have seen: a copy is not a pass
          (exam && task.model ? "\nThe course's model answer to this task, which the candidate may have seen:\n\"\"\"\n" + String(task.model).slice(0, 3000) + "\n\"\"\"\nAn answer that copies the model answer or nearly copies it (the same sentences with a few words changed) has not done the task: never give it a pass mark; give it at most 10." : "") +
          "\nCandidate's answer:\n\"\"\"\n" + box.value.slice(0, 3000) + "\n\"\"\"\n" +
          "Mark it as CILS does for level " + L + ": task fulfilment, then range and accuracy for that level. Marks: 0-5 the task is not done or the text is mostly not understandable; 6-10 the task is partly done, or mistakes often get in the way; 11-15 the task is done and mistakes do not stop understanding (11 is the pass mark); 16-20 the task is fully done with good range for the level and only small mistakes. Count the words before saying anything about length.\n" +
          "Correct only real mistakes: grammar (including a wrong tense, mood, agreement, article or preposition), " + (speak ? "a wrong word" : "spelling, a wrong word") + ", or a register wrong for the task. Another way of saying something that is already correct is not a mistake. In \"corrected\", keep every correct word as it is" +
          (speak ? " and add normal punctuation and capitals; if there is no mistake, return the answer with only those added" : "; if there is no mistake, return the answer unchanged") + " and leave \"fixes\" empty. State each rule with its real scope, not as \"always\" unless it is.\n" +
          "Reply with only a JSON object, in this order: {\"corrected\": \"the candidate's answer with only its real mistakes corrected\", \"fixes\": [\"up to 4 real mistakes, most important first, in " + I.explainIn() + ": each quotes the mistake and gives its correction and the rule\"], \"strengths\": \"one sentence in " + I.explainIn() + "\", \"score\": integer 0-20}",
          { kind: "feedback", cache: false, signal: AI.signal() });
        // A reply without a usable mark is not read at all (a guessed 0 or a clamped 25 would count in the mock exam).
        const raw = r && (typeof r.score === "number" || (typeof r.score === "string" && /^\s*\d+(\.\d+)?\s*$/.test(r.score))) ? Number(r.score) : NaN;
        if (!(raw >= 0 && raw <= 20) || typeof r.corrected !== "string" || (r.fixes != null && !Array.isArray(r.fixes))) throw { code: "invalid_json" };
        const mark = fromTwenty(L, Math.round(raw)), ok = mark >= sc.pass;
        out.dataset.scored = "1"; self.hidden = true;
        clear(out).append(h("div.fb-score" + (ok ? ".good" : ".bad"), h("span", { dir: "ltr" }, h("span.it", String(mark)), h("small", " / " + sc.max)), h("span.muted", " · " + (ok ? t("exam pass mark is {n}", { n: sc.pass }) : t("below the exam pass mark of {n}", { n: sc.pass })))),
          h("p", { dir: "auto" }, String((r && r.strengths) || "")),
          h("div.eyebrow", t("Your answer, corrected")), h("p.it", String((r && r.corrected) || "")), r && r.corrected ? sayBtn(String(r.corrected), { label: t("Listen"), tutor: true }) : null,
          Array.isArray(r && r.fixes) && r.fixes.length ? h("ul.fixes", r.fixes.slice(0, 4).map((f) => h("li", { dir: "auto" }, String(f)))) : null);
        finish(mark, { by: "tutor" });
        if (exam) { selfBtn.hidden = true; lockModel(); return; } // one mark per section: the button stays off
      } catch (e) { if (e.code === "cancelled") return; clear(out).append(h("p.bad-text", AI.say(e.code))); }
      ask.disabled = false;
    } }, t("Get feedback from the tutor"));
    clear(host).append(h("div.task",
      h("div.task-prompt", h("div.eyebrow", speak ? "Produzione orale" : "Produzione scritta"), h("p.lead", { dir: "auto" }, task.prompt),
        task.points ? h("ul", task.points.map((p) => h("li", { dir: "auto" }, p))) : null),
      box, speak ? null : accentBar(box), h("div.row.wrap.between", h("div.row.wrap", mic, AI.slot("feedback", () => ask), exam ? AI.slot("feedback", () => { lockModel(); return h("span.row.wrap", showModel, out.dataset.scored ? null : selfBtn); }, () => { lockModel(); return showModel; }) : showModel), counter),
      AI.slot("feedback", null, () => h("p.muted", t("The tutor is not available in this view, so check yourself against the model answer."))), out, self, model));
  }

  /* ---------- tutor chat ---------- */
  function parseReply(raw) {
    const cut = raw.search(/\n\s*-{3,}/);
    const main = (cut < 0 ? raw : raw.slice(0, cut)).trim(), rest = cut < 0 ? "" : raw.slice(cut);
    const get = (k) => ((rest.match(new RegExp("^" + k + ":[ \\t]*(.*)$", "m")) || [])[1] || "").trim();
    const fix = get("FIX");
    return { it: main, en: get("EN"), fix: /^ok\.?$/i.test(fix) ? "" : fix, note: get("NOTE") };
  }
  // opts: {level, roleplay:{scenario, role, starter}, onTurns(n)}
  function chat(host, opts) {
    const L = opts.level, rp = opts.roleplay, lang = I.explainIn();
    const rules = "You are an Italian conversation partner and tutor inside a language-learning app. The learner is preparing for the CILS exam and is at CEFR level " + L + " (" + I.levelGuide[L] + ")\n" +
      (rp ? "Role-play. You play: " + rp.role + ". The learner was told: \"" + rp.scenario + "\" Stay in role.\n" : "Have a friendly everyday conversation and follow the learner's interests.\n") +
      "Rules:\n- Your turn is in Italian only: 1-2 short sentences at level " + L + ", ending with a question or prompt that keeps the learner talking.\n" +
      "- If the learner writes in another language or asks for help, give the Italian they need and continue.\n- The learner may be speaking through speech recognition: ignore punctuation and capital letters.\n" +
      "- Correct only real mistakes: grammar (including a wrong tense, mood, agreement, article or preposition), spelling, a wrong word. Never change something correct for style.\n- Always fill in the EN line.\n" +
      "Reply in exactly this format and nothing else:\n<your Italian turn>\n---\nEN: <translation of your turn into " + lang + ">\nFIX: <the learner's last message with only its real mistakes corrected, keeping their own words; OK if it had no real mistake>\nNOTE: <one short sentence in " + lang + " explaining the most useful real correction, or leave empty>";
    const starter = rp ? rp.starter : { A1: "Ciao! Come stai oggi?", A2: "Ciao! Che cosa hai fatto oggi?", B1: "Ciao! Come va? Raccontami un po' della tua settimana.", B2: "Ciao! Che cosa ne pensi delle ultime notizie? C'è qualcosa che ti ha colpito?" }[L];
    const turns = [{ role: "user", content: rules + "\n\nBegin the conversation now." }, { role: "assistant", content: starter + "\n---\nEN: \nFIX: OK\nNOTE: " }];
    let userTurns = 0, ctl = null, busy = false;

    const log = h("div.msgs", { "aria-live": "polite" });
    // On the course's own server a message is at most CAP characters (its tutor takes no more): typing stops there,
    // and dictation keeps what fits and says so. The artifact has no such limit.
    const self = !!I.Account.backend, CAP = 800;
    const input = h("textarea.answer", Object.assign({ id: "chat-input", rows: 2, lang: "it", placeholder: t("Answer in Italian. Mistakes are welcome.") }, self ? { maxLength: CAP } : {}));
    const send = h("button.btn.primary", { type: "button", onclick: () => submit() }, t("Send"));
    let base = "", cut = false;
    const fit = (x) => { if (!self || x.length <= CAP) return x; if (!cut) { cut = true; I.toast(t("Your message was cut to {n} characters.", { n: CAP })); } return x.slice(0, CAP); };
    const mic = Speech.slot(() => micBtn({ onText: (x) => { input.value = fit((base + " " + x).trim()); }, onEnd: () => { base = ""; cut = false; if (input.value.trim()) submit(); } }, { autoStop: true }), null, input);
    const hints = h("div.hints");
    // On the course's own server the button shows only while the server answers suggestions; on the artifact it is always there.
    const hintBtn = h("button.btn.ghost.small", { type: "button", onclick: suggest }, t("Suggest a reply"));
    const speakToggle = toggle(t("Read replies aloud"), Store.s.prefs.autoSpeak !== false, (on) => Store.setPref("autoSpeak", on), "chat-autospeak");

    function tutorBubble(p, streaming) {
      const it = h("div.it.b-it", p.it), en = h("div.b-en", { dir: "auto", hidden: true }, p.en);
      const tools = h("div.b-tools", sayBtn(() => it.textContent, { tutor: true }), h("button.link", { type: "button", onclick: () => { en.hidden = !en.hidden; } }, t("Translation")));
      const b = h("div.bubble.tutor", it, en, tools);
      b.update = (q) => { it.textContent = q.it; en.textContent = q.en; tools.lastChild.hidden = !q.en; };
      tools.lastChild.hidden = !p.en;
      log.append(b); log.scrollTop = log.scrollHeight;
      return b;
    }
    function fixNote(meBubble, p) {
      if (!p.fix) { meBubble.append(h("div.fix.ok", icon("check"), t("No mistakes"))); return; }
      meBubble.append(h("div.fix", h("div.it", p.fix), p.note ? h("div.muted", { dir: "auto" }, p.note) : null));
    }
    async function submit() {
      const text = input.value.trim();
      if (!text || busy) return;
      if (!AI.can("chat")) { I.toast(AI.say("not_granted")); return; }
      busy = true; send.disabled = true; input.value = ""; clear(hints);
      const me = h("div.bubble.me", h("div", text)); log.append(me);
      turns.push({ role: "user", content: text });
      const bub = tutorBubble({ it: "…", en: "" }, true);
      ctl = new AbortController();
      try {
        const keep = [turns[0]].concat(turns.slice(1).slice(-24));
        const { text: raw } = await AI.text(keep, { kind: "chat", cache: false, modelTier: "quick", signal: AI.signal(ctl.signal), onText: ({ text: x }) => { bub.update(parseReply(x)); log.scrollTop = log.scrollHeight; } });
        const p = parseReply(raw);
        bub.update(p); fixNote(me, p);
        turns.push({ role: "assistant", content: raw });
        userTurns++; Store.addXP(8); opts.onTurns && opts.onTurns(userTurns);
        if (Store.s.prefs.autoSpeak !== false) Speech.say(p.it, { tutor: true });
      } catch (e) {
        turns.pop(); bub.remove(); input.value = text;
        if (e.code !== "cancelled") log.append(h("div.bubble.sys", AI.say(e.code)));
      }
      busy = false; send.disabled = false; log.scrollTop = log.scrollHeight;
    }
    async function suggest() {
      if (!AI.can("hint") || busy) return;
      hintBtn.disabled = true; clear(hints).append(h("span.muted", t("Thinking…")));
      try {
        const last = parseReply(turns[turns.length - 1].content).it.slice(0, 1000); // within the task's size even after a long turn
        const r = await AI.json("An Italian learner at level " + L + " is in a conversation" + (rp ? " (" + rp.scenario + ")" : "") + ". The other person just said: \"" + last + "\". Suggest 2 different short replies the learner could give, at level " + L + ". Reply with only a JSON object: {\"replies\": [{\"it\": \"reply in Italian\", \"tr\": \"its translation into " + lang + "\"}]}", { kind: "hint", modelTier: "quick", cache: false, signal: AI.signal() });
        const list = (Array.isArray(r) ? r : (r && Array.isArray(r.replies) && r.replies) || []).filter((x) => x && typeof x.it === "string" && x.it.trim()).slice(0, 2);
        if (!list.length) throw { code: "invalid_json" };
        clear(hints);
        list.forEach((s) => hints.append(h("button.hint", { type: "button", onclick: () => { input.value = String(s.it || ""); input.focus(); } }, h("span.it", String(s.it || "")), h("small", { dir: "auto" }, String(s.tr || "")))));
      } catch (e) { clear(hints); if (e.code !== "cancelled") hints.append(h("span.muted", AI.say(e.code))); }
      hintBtn.disabled = false;
    }
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } });
    // The claude.ai sentence is for the artifact opened outside Claude; switched off here or on the server, AI.say's own.
    const note = () => h("p.muted", self || AI.off ? AI.say("not_granted") : t("The tutor is not available in this view. Open the page in the Claude app or on claude.ai while signed in."));
    clear(host).append(h("div.chat",
      rp ? h("div.scenario", h("div.eyebrow", t("Your situation")), h("p", { dir: "auto" }, rp.scenario)) : null,
      log, hints, h("div.composer", input, h("div.row.wrap.between", h("div.row.wrap", mic, self ? AI.slot("hint", () => hintBtn) : hintBtn, speakToggle), send)), accentBar(input),
      AI.slot("chat", null, note)));
    tutorBubble({ it: starter, en: "" });
    return { stop() { ctl && ctl.abort(); Speech.stop(); }, get busy() { return busy || userTurns > 0; } };
  }

  // Free question to the teacher, answered in the explanation language.
  function ask(host, level) {
    const input = h("textarea.answer", { id: "ask-input", rows: 2, dir: "auto", placeholder: t("For example: when do I use essere and when avere in the past?") });
    const out = h("div.md.answer-out", { dir: "auto" });
    let ctl = null;
    const go = h("button.btn.primary", { type: "button", onclick: async () => {
      const q = input.value.trim(); if (!q) return;
      if (!AI.can("ask")) { out.textContent = AI.say("not_granted"); return; }
      go.disabled = true; out.textContent = t("Thinking…"); ctl = new AbortController();
      try {
        const { text } = await AI.text("You are an expert Italian teacher preparing a learner for the CILS exam. The learner's level is " + L(level) + ". Answer the question below in " + I.explainIn() + ", in at most 170 words: a short direct explanation, then 2-4 Italian examples each followed by its translation in brackets. Keep the examples at the learner's level where you can, but answer the question asked correctly even if it goes beyond that level. State each rule with its real scope, not as \"always\" unless it is. Mark Italian words with **double asterisks**. No headings, no tables.\n\nQuestion: " + q.slice(0, 1500),
          { kind: "ask", signal: AI.signal(ctl.signal), onText: ({ text: x }) => { out.textContent = x; } });
        clear(out).append(...I.md(text).childNodes);
      } catch (e) { if (e.code !== "cancelled") out.textContent = AI.say(e.code); }
      go.disabled = false;
    } }, t("Ask"));
    const L = (x) => x + " (" + I.levelGuide[x] + ")";
    clear(host).append(h("div.task", input, h("div.row", go, h("button.btn.ghost", { type: "button", onclick: () => ctl && ctl.abort() }, t("Stop"))), out));
  }

  // A fresh listening text written by the tutor, with comprehension questions.
  async function story(host, level, topic) {
    clear(host).append(h("p.muted", t("The tutor is writing a new text for you. This can take up to a minute…")));
    try {
      const r = await AI.json("Write a short listening text in Italian for a CILS candidate at level " + level + " (" + I.levelGuide[level] + "). Topic: " + (topic || "an everyday situation of your choice, different each time") + ". Length: " + ({ A1: "5-6 very short sentences", A2: "7-8 short sentences", B1: "9-10 sentences", B2: "10-12 sentences" })[level] +
        ". Reply with only a JSON object: {\"title\": \"Italian title\", \"sentences\": [{\"it\": \"one sentence\", \"tr\": \"its translation into " + I.explainIn() + "\"}], \"questions\": [{\"q\": \"question\", \"options\": [\"a\", \"b\", \"c\"], \"a\": 0}]} with exactly 4 comprehension questions " + (level[0] === "A" ? "written in " + I.explainIn() : "written in Italian") + ", three options each, \"a\" the index of the correct option, varied.", { kind: "story", cache: false, signal: AI.signal() });
      const lines = (Array.isArray(r && r.sentences) ? r.sentences : []).filter((s) => s && typeof s.it === "string").map((s) => ["", s.it, typeof s.tr === "string" ? s.tr : ""]).filter((l) => l[1].trim());
      const qs = (Array.isArray(r && r.questions) ? r.questions : []).filter((q) => q && typeof q.q === "string" && Array.isArray(q.options) && q.options.length >= 2 && Number.isInteger(q.a) && q.a >= 0 && q.a < q.options.length).map((q) => ({ q: String(q.q), options: q.options.map(String), a: q.a }));
      // a text with no sentences, or questions that are not a list or have a key that is not an option, is not used
      if (!lines.length || !Array.isArray(r.questions) || qs.length < r.questions.length || !qs.length) throw { code: "invalid_json" };
      const d = { title: String(r.title || "Una storia"), setting: "", lines };
      const quizHost = h("div.inline-runner");
      const ctx = { kind: "audio", title: d.title, lines: lines.map((l) => ({ text: l[1] })), tutor: true };
      clear(host).append(dialoguePlayer(d, { id: "story", tutor: true }), qs.length ? h("button.btn.primary", { type: "button", onclick: (e) => { e.target.hidden = true; I.run(quizHost, qs.map((q) => I.Q.comp(q, ctx, { level })), { title: d.title, onFinish: () => clear(quizHost).append(h("p.muted", t("Done. Ask for another text whenever you like."))), onExit: () => clear(quizHost) }); } }, t("Answer the questions")) : null, quizHost);
    } catch (e) { if (e.code !== "cancelled") clear(host).append(h("p.bad-text", AI.say(e.code))); }
  }

  Object.assign(I, { examScale, fromTwenty, dialoguePlayer, review, productionTask, chat, ask, story, toggle });
})();
