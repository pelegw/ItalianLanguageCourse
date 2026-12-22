/* Screens and navigation. */
(function () {
  "use strict";
  const I = window.ITALIANO, { h, add, clear, Store, Speech, AI, Account, Refresh, sayBtn, icon, pick } = I;
  const t = (...a) => I.t(...a);
  const main = () => document.getElementById("main");
  let live = null; // running activity with a stop()
  // Also stops the tutor calls of the part being left: every switch inside a screen comes through here, as does render().
  const stopLive = () => { if (live && live.stop) live.stop(); live = null; Speech.stop(); AI.leave(); };

  /* ---------- course structure: one unit = one week = three sessions of short blocks, four where the unit has In pratica ---------- */
  /* i18n:start */
  const SESSIONS = [
    { it: "Impara", en: "Learn", blocks: ["w", "g", "p1"] },
    { it: "Ascolta e parla", en: "Listen and speak", blocks: ["d", "dt", "sh", "p2"] },
    { it: "In pratica", en: "In real life", blocks: ["tx", "pt", "p3"] },
    { it: "Verso l'esame", en: "Exam skills", blocks: ["r", "wr", "or", "c", "q"] },
  ];
  const BLOCKS = {
    w: ["Parole", "Words", 10], g: ["Grammatica", "Grammar", 10], p1: ["Pratica 1", "Practice: words and forms", 10],
    d: ["Dialogo", "Listening: dialogue", 10], dt: ["Dettato", "Dictation", 8], sh: ["Ripeti", "Speaking: repeat aloud", 8], p2: ["Pratica 2", "Practice: sentences", 12],
    tx: ["Situazione", "The situation: listen, then play a part", 12], pt: ["Testi", "Everyday texts and announcements", 12], p3: ["Pratica 3", "Practice: in real life", 10],
    r: ["Lettura", "Reading", 10], wr: ["Scrittura", "Writing task", 15], or: ["Orale", "Speaking task", 10], c: ["Conversazione", "Conversation with the tutor", 15], q: ["Verifica", "Weekly check", 10],
  };
  /* i18n:end */
  // a block a unit has: the session In pratica only where the unit has its material (tools/SCHEMA.md)
  const has = (u, b) => (b === "r" ? !!u.reading : b === "wr" ? !!(u.writing || u.writing2) : b === "or" ? !!u.speaking : b === "tx" ? !!u.pratica
    : b === "pt" ? !!((u.realia && u.realia.length) || (u.listen && u.listen.length)) : b === "p3" ? I.Pool.practical(u) : true);
  const blocksOf = (u) => SESSIONS.flatMap((s) => s.blocks).filter((b) => has(u, b));
  const nextBlock = (u) => blocksOf(u).find((b) => !Store.unit(u.id)[b]);
  const unitPct = (u) => { const bs = blocksOf(u); return Math.round((bs.filter((b) => Store.unit(u.id)[b]).length / bs.length) * 100); };
  const weekOf = (u) => Number(u.id.slice(3));
  const go = (hash) => { location.hash = hash; };
  const link = (hash, cls, ...kids) => {
    const a = h("a" + (cls || ""), { href: "#" + hash });
    if (kids[0] && typeof kids[0] === "object" && !kids[0].nodeType && !Array.isArray(kids[0])) { const at = kids.shift(); for (const k in at) a.setAttribute(k, at[k]); }
    return add(a, kids);
  };

  /* ---------- header ---------- */
  /* i18n:start */
  const NAV = [["path", "Percorso", "Course"], ["review", "Ripasso", "Review"], ["tutor", "Tutor", "Tutor"], ["listen", "Ascolto", "Listening"], ["speak", "Parlato", "Speaking"]];
  /* i18n:end */
  const setLang = (code) => { render.lang = code; Store.setPref("lang", code); I.applyLanguage(); render(); };
  // Switching rebuilds the screen, which would throw away a running round, a started conversation or half-typed text, so those wait.
  const unsaved = () => !!(live && live.busy) || [...main().querySelectorAll("textarea, input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button])")].some((x) => x.value.trim());
  let asking = 0, askedAt = 0, leaving = false; // asking: timer while the header button shows "Sign out?"
  // Nothing on screen can be lost by a reload (Refresh, while the tab is hidden): no round (also those not held in `live`:
  // .runner is I.run's root), no typed text, no audio or recording, no tutor call or reply, no flashcards, no sign-out.
  // A result screen (.result) counts too: the learner may still be reading it (a move away from it is a fine moment).
  const idle = () => !!Account.me && !leaving && !asking && !unsaved() && !Speech.busy() && !AI.busy && !main().querySelector(".runner, .flash, .result");
  const calm = () => { clearTimeout(asking); asking = 0; };
  async function leave() {
    if (leaving) return;
    leaving = true; header();
    let left = false;
    try { left = await Account.signOut(); } finally { if (!left) { leaving = false; header(); } }
  }
  function langTool() {
    const label = t("Interface and lesson language");
    return h("span.tool.top-lang", { title: label }, icon("globe"), h("span", { "aria-hidden": "true" }, I.lang().toUpperCase()),
      h("select", { id: "top-lang", "aria-label": label, autocomplete: "off",
        onchange: (e) => { if (unsaved()) { e.target.value = I.lang(); I.toast(t("Finish or leave this activity before changing the language.")); } else setLang(e.target.value); } },
      I.languages().map((l) => h("option", { value: l.code, lang: l.code, selected: l.code === I.lang() }, l.name))));
  }
  // Signing out wipes this browser's copy of progress, so the first press only asks; the 400 ms guard stops a double-tap from confirming.
  function signOutTool() {
    if (!Account.backend || (!Account.me && Store.cloud !== "checking")) return null;
    const label = asking ? t("Sign out?") : t("Sign out");
    return h("button.tool.top-out" + (asking ? ".sure" : ""), { type: "button", id: "top-signout", title: label, "aria-label": label, disabled: leaving || !Account.me,
      onkeydown: (e) => { if (e.repeat) e.preventDefault(); }, // a held Enter must not confirm
      onclick: () => {
        if (asking) { if (Date.now() - askedAt < 400) return; calm(); leave(); return; }
        askedAt = Date.now(); asking = setTimeout(() => { asking = 0; header(); }, 6000); header();
      } }, icon("out"), h("span.lbl", h("span.l-calm", t("Sign out")), h("span.l-ask", t("Sign out?"))));
  }
  function header(active) {
    active = active || main().dataset.view || "path";
    I.applyLanguage(); // progress arriving from another device can change the language
    const top = document.getElementById("top"), tabbable = () => [...top.querySelectorAll("a,button,select")], at = tabbable().indexOf(document.activeElement);
    const sync = { synced: t("Saved to your account"), local: t("Saved on this device only"), checking: t("Connecting…"), waiting: t("Can't reach your saved progress yet") }[Store.cloud];
    const out = signOutTool();
    if (!out) calm();
    clear(top).append(
      link("path", ".brand", h("span.it", "Italiano"), h("small", "A1 → B2")),
      h("nav.tabs", { "aria-label": t("Sections") }, NAV.map(([id, it, en]) => link(id, active === id ? ".on" : "", h("span.it", it), h("small", t(en))))),
      h("div.stats" + (out ? ".has-out" : "") + (asking ? ".asking" : ""), h("span.stat", { title: t("Days in a row") }, h("b", String(Store.streak())), " ", t("day streak")), h("span.stat", h("b", String(Store.s.xp)), " XP"), langTool(),
        link("options", ".stat.opt-link" + (active === "options" ? ".on" : ""), { title: sync }, h("i.dot." + Store.cloud), t("Options")),
        asking ? h("span.ask-q", { "aria-hidden": "true" }, t("Sign out?")) : null, out));
    const again = at >= 0 && tabbable()[at]; if (again) again.focus({ preventScroll: true });
    refreshNote();
  }

  // A new version of the course that this tab could not take by itself (Refresh in js/core.js): a short notice fixed at the
  // bottom of the window, with Reload and a close (for that version, in this tab). The page gets as much room at its end,
  // so nothing moves and nothing is out of reach. Its live region is made once and the line is drawn only when it comes,
  // goes or changes language, not on every redraw of the header (every save), so a screen reader hears it once.
  let noteFor = null;
  function refreshNote() {
    let box = document.getElementById("refresh-live");
    if (!box) { box = h("div#refresh-live", { role: "status" }); document.body.append(box); }
    const want = Refresh.note ? Refresh.latest + " " + I.lang() : null;
    if (want === noteFor) return;
    noteFor = want;
    document.documentElement.classList.toggle("has-note", !!want);
    if (!want) { clear(box); return; }
    const label = t("Reload"), btn = h("button.btn.small.primary", { type: "button", id: "refresh-now", title: t("Reload the page: this screen starts again."), onclick: async () => {
      if (btn.disabled) return;
      btn.disabled = true; btn.setAttribute("aria-busy", "true"); btn.textContent = t("Reloading…");
      if (await Refresh.go("asked")) return;
      btn.disabled = false; btn.removeAttribute("aria-busy"); btn.textContent = label;
      if (Refresh.pending && !leaving) I.toast(t("That did not work. Check your connection and try again."));
    } }, label);
    clear(box).append(h("div.refresh-note", { id: "refresh-note" }, h("span", t("The course has been updated.")), btn,
      h("button.icon-btn", { type: "button", id: "refresh-close", "aria-label": t("Close this notice"), title: t("Close this notice"), onclick: () => {
        // the button is about to go: the focus goes to the screen's heading (or the main region), not to the page's start
        const was = box.contains(document.activeElement);
        Refresh.close();
        const to = was && (document.querySelector("#main h1") || document.getElementById("main"));
        if (to) { if (!to.hasAttribute("tabindex")) to.setAttribute("tabindex", "-1"); to.focus({ preventScroll: true }); }
      } }, icon("x"))));
    document.documentElement.style.setProperty("--note-h", box.firstChild.offsetHeight + 16 + "px");
  }

  // An old result (before v: 2, see examView) is never shown as passed.
  const examNew = (r) => !!(r && r.v === 2);
  const examLabel = (r) => (!r ? t("Mock exam") : !examNew(r) || !r.pass ? t("Retake the mock exam")
    : r.un && Object.keys(r.un).length ? t("Mock exam passed ({n} of {m} sections marked)", { n: Object.keys(r.s).length, m: 5 }) : t("Mock exam passed"));

  /* ---------- home: the whole course ---------- */
  function home() {
    const hour = new Date().getHours();
    const hello = hour < 13 ? "Buongiorno" : hour < 18 ? "Buon pomeriggio" : "Buonasera";
    const nu = I.loc(Store.nextUnit()), nb = nextBlock(nu) || "w", L = I.levelOf(nu);
    const { due, fresh } = Store.due();
    const fresh0 = !Object.keys(Store.s.units).length;
    const el = h("div.home",
      h("section.hero",
        h("div.hero-main",
          h("button.hello.it", { type: "button", title: t("Listen"), onclick: () => Speech.say(hello + "!") }, hello, h("span.dotmark", ".")),
          h("p.lead", { dir: "auto" }, fresh0 ? t("Italian from zero to B2, built around the CILS exam. One unit a week, three sessions a week, each made of short blocks you can stop between.")
            : t("{level}, week {n}: you are {p}% through this week's unit.", { level: L, n: weekOf(nu), p: unitPct(nu) })),
          h("div.next-card", h("div", h("div.eyebrow", L + " · " + t("Week {n}", { n: weekOf(nu) }) + " · " + t(BLOCKS[nb][1])), h("div.it.next-title", nu.title), h("div.muted", { dir: "auto" }, nu.subtitle)),
            link(nu.id + "-" + nb, ".btn.primary.big", fresh0 ? t("Start lesson one") : t("Continue"), icon("next")))),
        h("div.hero-side",
          h("div.tile-stat", h("b.it", String(Store.todayXP())), h("span", t("XP today"))),
          h("div.tile-stat", h("b.it", String(Store.streak())), h("span", t("day streak"))),
          link("review", ".tile-stat.linky", h("b.it", String(due.length + Math.min(15, fresh.length))), h("span", t("words to review"))))),
      basicsHome(),
      I.order.filter((x) => I.levels[x]).map((Lv) => {
        const m = I.levels[Lv], p = Store.levelProgress(Lv), test = Store.s.tests[Lv];
        return h("section.level", { id: "level-" + Lv.toLowerCase() },
          h("header.level-head", h("div.level-code.it", Lv),
            h("div.level-info", h("h2.it", m.title), previewTag(Lv), h("p", { dir: "auto" }, I.levelBlurb(Lv)),
              h("div.meter", { role: "img", "aria-label": t("{d} of {n} weeks done", { d: p.done, n: p.total }) }, h("i", { style: "width:" + (p.total ? (p.done / p.total) * 100 : 0) + "%" })),
              h("small.muted", t("{d} of {n} weeks done", { d: p.done, n: p.total }) + " · " + t("about {n} weeks at 2-3 sessions a week", { n: p.total + 1 }))),
            I.examReady(Lv) ? link("esame-" + Lv.toLowerCase(), ".btn.ghost", examLabel(test)) : h("small.muted.exam-wait", { dir: "auto" }, t("The mock exam comes when the level is complete."))),
          h("ol.units", m.units.map((raw) => {
            const u = I.loc(raw), pct = unitPct(u), done = Store.isDone(u.id);
            return h("li", link(u.id, ".unit" + (done ? ".done" : pct ? ".going" : "") + (u.id === nu.id ? ".current" : ""),
              h("span.wk", t("Week {n}", { n: weekOf(u) })), h("span.it.ut", u.title), h("span.us", { dir: "auto" }, u.subtitle),
              h("span.umeter", h("i", { style: "width:" + pct + "%" })), done ? h("span.tick", icon("check")) : null));
          })));
      }));
    return el;
  }

  /* ---------- unit overview ---------- */
  function unitView(raw) {
    const u = I.loc(raw), L = I.levelOf(u), st = Store.unit(u.id), nb = nextBlock(u);
    return h("div.unit-page",
      link("path", ".back", icon("back"), t("Course")),
      h("header.unit-head", h("div.eyebrow", L + " · " + t("Week {n}", { n: weekOf(u) })), previewTag(L), h("h1.it", u.title), h("p.lead", { dir: "auto" }, u.subtitle),
        h("ul.goals", u.goals.map((g) => h("li", { dir: "auto" }, g))), basicsLink(u.id)),
      h("div.sessions", SESSIONS.filter((s) => s.blocks.some((b) => has(u, b))).map((s, i) => {
        const bs = s.blocks.filter((b) => has(u, b));
        return h("section.session", h("div.eyebrow", t("Session {n}", { n: i + 1 }) + " · " + t("about {n} min", { n: bs.reduce((a, b) => a + BLOCKS[b][2], 0) })),
          h("h2.it", s.it), h("p.muted", t(s.en)),
          h("ol.blocks", bs.map((b) => {
            const v = st[b];
            return h("li", link(u.id + "-" + b, ".block" + (v ? ".done" : "") + (b === nb ? ".current" : ""),
              h("span.b-name", h("span.it", BLOCKS[b][0]), h("small", t(BLOCKS[b][1]))),
              h("span.b-state", v ? (typeof v === "number" && v > 1 ? v + "%" : icon("check")) : BLOCKS[b][2] + " min")));
          })));
      })),
      Store.isDone(u.id) ? h("p.note.good", t("Week complete. Repeat any block whenever you like: practice rounds change every time.")) : h("p.note", { dir: "auto" }, t("The week counts as complete when you score 70% or more in the weekly check.")),
      h("aside.culture", h("div.eyebrow", t("Good to know")), h("p", { dir: "auto" }, u.culture)));
  }

  // "I can't listen right now" in In pratica: that round leaves out its questions on what is heard (monologues, gap
  // dictation). Not stored. Without a voice on the device they are left out anyway, and it says so.
  const listenSwitch = (state) => Speech.voiceSlot(
    () => (state.quiet = false, h("div.bquiet", h("label", { dir: "auto" }, h("input", { type: "checkbox", id: "pratica-quiet", onchange: (e) => { state.quiet = e.target.checked; } }), " ", t("I can't listen right now: leave out the questions on what is heard")))),
    () => (state.quiet = false, h("p.muted.bquiet", { dir: "auto" }, t("This device has no voice, so questions on what is heard are left out."))));

  /* ---------- one block ---------- */
  function blockView(raw, b) {
    const u = I.loc(raw), host = h("div.block-body");
    const mark = (v) => Store.mark(u.id, { [b]: typeof v === "number" ? Math.max(Store.unit(u.id)[b] > 1 ? Store.unit(u.id)[b] : 0, Math.max(2, v)) : 1 });
    const first = (xp) => { if (!Store.unit(u.id)[b]) Store.addXP(xp); mark(); };
    const after = () => {
      const bs = blocksOf(u), nx = bs[bs.indexOf(b) + 1];
      const nextUnit = I.allUnits()[I.allUnits().indexOf(raw) + 1];
      return h("div.row.wrap.after", nx ? link(u.id + "-" + nx, ".btn.primary", t("Next: {x}", { x: t(BLOCKS[nx][1]) }), icon("next")) : nextUnit && Store.isDone(u.id) ? link(nextUnit.id, ".btn.primary", t("Next week"), icon("next")) : null,
        link(u.id, ".btn.ghost", t("Back to the week")));
    };
    const round = (items, opts) => {
      live = I.run(host, items, Object.assign({ quiet: true, retry: true, onExit: () => go(u.id),
        onFinish: (res) => {
          if (b === "q" && res.pct == null) res = Object.assign({}, res, { pct: 0 }); // nothing scored (every answer shown, not marked): the week is not complete
          if (res.pct != null || !Store.unit(u.id)[b]) mark(res.pct); // null (nothing scored): visited, and an earlier mark is kept
          clear(host).append(h("div.result", h("div.eyebrow", BLOCKS[b][0]), h("div.score", h("span.it", res.pct == null ? "–" : String(res.pct)), res.pct == null ? null : h("small", "%")),
            h("p.lead", opts && opts.note ? opts.note(res) : res.pct == null ? "Fatto." : res.pct >= 90 ? "Bravissimo!" : res.pct >= 70 ? "Ben fatto!" : "Continua così, ci sei quasi."),
            h("p.muted", t("{r} of {n} right on the first try", { r: res.right, n: res.total }) + " · +" + res.xp + " XP"),
            res.pct != null && res.pct < 70 ? h("button.btn.ghost", { type: "button", onclick: () => render() }, t("Try this round again")) : null, after()));
        } }, opts));
    };
    const intro = (text, label, start) => clear(host).append(h("div.intro", h("p.lead", { dir: "auto" }, text), h("button.btn.primary.big", { type: "button", onclick: start }, label, icon("next"))));

    if (b === "w") {
      const grid = h("div.vocab");
      u.vocab.forEach((v) => grid.append(h("button.vcard", { type: "button", onclick: () => Speech.say(v[0]) },
        h("span.it.vw", v[0]), h("span.ve", { dir: "auto" }, v[1]), h("span.vx", h("span.it", v[2]), h("small", { dir: "auto" }, v[3]), sayBtn(v[2])))));
      add(host, h("p.tip", { dir: "auto" }, t("Tap a word to hear it and say it back aloud. Hide the meanings to test yourself. These words go into your review deck.")),
        h("div.row.wrap", I.toggle(t("Hide meanings"), false, (on) => grid.classList.toggle("hide-en", on), "hide-meanings"),
          h("button.btn.ghost", { type: "button", onclick: () => Speech.say(u.vocab.map((v) => ({ text: v[0] }))) }, icon("play"), t("Play all words")),
          h("button.btn.ghost", { type: "button", onclick: () => Speech.stop() }, icon("stop"), t("Stop"))), grid, after());
      first(10);
    } else if (b === "g") {
      u.grammar.forEach((g, gi) => {
        const more = h("div.md.more", { dir: "auto" });
        // a table with its forms marked (`verb`: the conjugated columns; `pairs`: the second column) can hide them to test
        // oneself: each hidden cell is a button that shows it. Unscored, and nothing is kept.
        const hides = (ri, i) => !(g.thead && ri === 0) && ((Array.isArray(g.verb) && I.cellKinds(g, ri)[0] === "s" && i >= 1 && i <= g.verb.length) || (g.pairs && I.cellKinds(g, ri).slice(0, 2) === "ii" && i === 1));
        const cells = [], tbl = g.table ? h("table.gt", g.table.map((r, ri) => { const k = I.cellKinds(g, ri), say = I.tableSay(g, ri); return h("tr", r.map((c, i) => { const td = h("td" + (k[i] === "i" || k[i] === "s" ? ".it" : ""), { dir: "auto" }, c); if (hides(ri, i) && c.trim()) cells.push([td, c]); return td; }), h("td.tsay", say ? sayBtn(say) : null)); })) : null;
        const hideForms = (on) => {
          tbl.classList.toggle("hiding", on);
          tbl.querySelectorAll(".tsay").forEach((x) => { x.style.visibility = on ? "hidden" : ""; }); // the voice would give them away
          cells.forEach(([td, c]) => { clear(td); if (!on) { td.classList.remove("hid"); td.append(c); return; } td.classList.add("hid"); const b = h("button.peek", { type: "button", "aria-label": t("Show this form") }, "?"); b.onclick = () => { clear(td); td.classList.remove("hid"); td.append(c); }; td.append(b); });
        };
        host.append(h("section.gram", h("h3", { dir: "auto" }, g.h), g.beyond ? h("p.pill.beyond", { dir: "auto" }, t("Beyond this level's exam: practised here, never asked in the mock exam")) : null, add(I.md(g.body), []),
          tbl ? h("div.table-wrap", tbl) : null,
          tbl && cells.length ? h("div.row.wrap", I.toggle(t("Hide the forms"), false, hideForms, "hide-forms-" + gi)) : null,
          h("ul.examples", g.examples.map((e) => h("li", h("span.it", e[0]), sayBtn(e[0]), h("small", { dir: "auto" }, e[1])))),
          AI.slot("more", () => h("button.btn.ghost.small", { type: "button", onclick: async (e) => {
            e.target.disabled = true; more.textContent = t("Thinking…");
            try {
              const { text } = await AI.text("You are an Italian teacher. A learner at level " + I.levelOf(u) + " has read this short grammar note and wants more.\nTopic: " + g.h + "\nNote: " + g.body + "\nIn " + I.explainIn() + ", in at most 180 words: explain it another way, point out a typical mistake learners make with this point (say nothing about speakers of a particular language unless you are certain), and give 4 new Italian examples with translations in brackets. State each rule with its real scope, not as \"always\" unless it is. Mark Italian with **double asterisks**. No headings or tables.", { kind: "more", signal: AI.signal(), onText: ({ text: x }) => { more.textContent = x; } });
              clear(more).append(...I.md(text).childNodes);
            } catch (err) { more.textContent = AI.say(err.code); } // "" when cancelled
            e.target.disabled = false;
          } }, t("Explain more"))), more));
      });
      host.querySelectorAll(".md").forEach((m) => m.setAttribute("dir", I.dirOf(m.textContent)));
      add(host, basicsLink(u.id), after()); first(10);
    } else if (b === "p1" || b === "p2") {
      intro(b === "p1" ? t("A round on this week's words and forms: matching, listening, meaning and gap fills. Anything you miss comes back once at the end.") : t("Sentence building, gap fills and translation, with a few questions from earlier weeks mixed in."), t("Start"), () => round(I.Rounds[b](u)));
    } else if (b === "tx") {
      // the transaction: hear and read it, its useful phrases, its questions, then the learner's part line by line (the
      // speaking check where there is one, otherwise the learner rates each line: never a faked check)
      const pr = u.pratica, qh = h("div.inline-runner");
      const runIt = (e, items) => {
        const btns = [...host.querySelectorAll(".tx-start")]; btns.forEach((x) => { x.hidden = true; });
        live = I.run(qh, items, { quiet: true, onExit: () => { clear(qh); btns.forEach((x) => { x.hidden = false; }); }, onFinish: (res) => { mark(res.pct); clear(qh).append(h("p.note.good", t("{r} of {n} right.", { r: res.right, n: res.total })), after()); btns.forEach((x) => { x.hidden = false; }); } });
      };
      add(host, I.dialoguePlayer(pr, { id: u.id + "-tx" }),
        pr.phrases && pr.phrases.length ? h("section.useful", h("h3", { dir: "auto" }, t("Useful phrases")), h("ul.useful-list", pr.phrases.map((x) => h("li", h("small.useful-fn", { dir: "auto" }, x[0]),
          h("span.useful-it", h("span.it", { dir: "ltr" }, x[1]), sayBtn(x[1], { name: x[1] })), h("small", { dir: "auto" }, x[2]))))) : null,
        h("p.muted", { dir: "auto" }, t("Your part:"), " ", h("bdi.it", { dir: "ltr" }, pr.learner), ". ", Speech.slot(() => t("Say each of your lines after the other person's: the app checks which words it heard."), () => t("Say each of your lines after the other person's, then rate yourself."))),
        h("div.row.wrap", (pr.tf || []).length || (pr.order || []).length ? h("button.btn.ghost.tx-start", { type: "button", onclick: (e) => runIt(e, I.Rounds.pratica(u)) }, t("Answer the questions")) : null,
          h("button.btn.primary.tx-start", { type: "button", id: "tx-role", onclick: (e) => runIt(e, I.Rounds.role(u)) }, t("Play your part"))), qh);
    } else if (b === "pt") {
      // the everyday texts and the monologues; "I can't listen right now" leaves the monologues' questions out
      const state = { quiet: false }, qh = h("div.inline-runner");
      // (a map's routes: "Show the route" here, where the map is read; its translation lists the routes' English)
      const realia = (u.realia || []).map((x) => { const tr = x.en ? (x.routes ? h("div.reading-en", { hidden: true }, h("p", { dir: "auto" }, x.en), h("ol", x.routes.map((r) => h("li", { dir: "auto" }, r[1])))) : h("p.reading-en", { hidden: true, dir: "auto" }, x.en)) : null;
        return h("article.reading-card.realia-card", I.realia(x, { paths: true }), tr ? h("div.row", h("button.btn.ghost.small", { type: "button", onclick: () => { tr.hidden = !tr.hidden; } }, t("Show translation"))) : null, tr); });
      const mono = (u.listen || []).map((x) => {
        const text = h("div.mono-text", { hidden: true }, h("p.reading.it", { dir: "ltr" }, x.text), h("p.reading-en", { dir: "auto" }, x.en));
        return h("article.reading-card.mono-card", h("div.eyebrow", { dir: "auto" }, t(I.LISTEN_KIND[x.kind] || "Message")), h("h3.it", { dir: "ltr" }, x.title),
          Speech.voiceSlot(() => sayBtn([{ text: x.text, g: x.voice }], { big: true, label: t("Listen"), name: x.title }), () => h("p.muted", { dir: "auto" }, t("This device has no voice: read the text instead. Questions on what is heard are left out."))),
          h("div.row", h("button.btn.ghost.small", { type: "button", onclick: () => { text.hidden = !text.hidden; } }, t("Show the text"))), text);
      });
      add(host, realia, mono, mono.length ? listenSwitch(state) : null, h("div.row", h("button.btn.primary", { type: "button", onclick: (e) => {
        e.target.hidden = true;
        live = I.run(qh, I.Rounds.texts(u, { quiet: state.quiet }), { quiet: true, onExit: () => { clear(qh); e.target.hidden = false; }, onFinish: (res) => { mark(res.pct); clear(qh).append(h("p.note.good", t("{r} of {n} right.", { r: res.right, n: res.total })), after()); } });
      } }, t("Answer the questions"))), qh);
    } else if (b === "p3") {
      const state = { quiet: false };
      clear(host).append(h("div.intro", h("p.lead", { dir: "auto" }, t("This week's situation and texts in practice: replies, everyday texts, a form to fill in and, with sound, announcements and gap dictation.")),
        listenSwitch(state), h("button.btn.primary.big", { type: "button", onclick: () => round(I.Rounds.p3(u, { quiet: state.quiet })) }, t("Start"), icon("next"))));
    } else if (b === "dt") {
      intro(t("You hear six sentences. Type each one exactly. Use the slow button as often as you need."), t("Start"), () => round(I.Rounds.dictation(u)));
    } else if (b === "sh") {
      intro(Speech.slot(() => t("You hear six sentences. Repeat each one aloud and the app checks which words it heard."), () => t("You hear six sentences. Repeat each one aloud and rate yourself.")), t("Start"), () => round(I.Rounds.shadow(u)));
    } else if (b === "q") {
      intro(I.Pool.practical(u) ? t("Twenty questions, no second tries. Score 70% or more to complete the week.") : t("Sixteen questions, no second tries. Score 70% or more to complete the week."), t("Start the check"), () => round(I.Rounds.quiz(u), { retry: false, note: (r) => (r.pct >= 70 ? "Settimana completata!" : t("Not there yet. Review the grammar and practice rounds, then try again.")) }));
    } else if (b === "d") {
      const qh = h("div.inline-runner");
      add(host, I.dialoguePlayer(u.dialogue, { id: u.id }), h("div.row", h("button.btn.primary", { type: "button", onclick: (e) => {
        e.target.hidden = true;
        live = I.run(qh, I.Rounds.listening(u), { quiet: true, onExit: () => { clear(qh); e.target.hidden = false; }, onFinish: (res) => { mark(res.pct); clear(qh).append(h("p.note.good", t("{r} of {n} right.", { r: res.right, n: res.total })), after()); } });
      } }, t("Answer the questions"))), qh);
    } else if (b === "r") {
      const qh = h("div.inline-runner"), tr = h("div.reading-en", { hidden: true, dir: "auto" }, (u.reading.en || "").split(/\n{2,}/).map((p) => h("p", p)));
      add(host, h("article.reading-card", h("h3.it", u.reading.title), h("div.reading.it", u.reading.text.split(/\n{2,}/).map((p) => h("p", p))),
        h("div.row.wrap", sayBtn(u.reading.text.split(/\n{2,}/).map((p) => ({ text: p })), { label: t("Listen") }), u.reading.en ? h("button.btn.ghost.small", { type: "button", onclick: () => { tr.hidden = !tr.hidden; } }, t("Show translation")) : null), tr),
        h("div.row", h("button.btn.primary", { type: "button", onclick: (e) => {
          e.target.hidden = true;
          live = I.run(qh, I.Rounds.reading(u, { shown: true }), { quiet: true, onExit: () => { clear(qh); e.target.hidden = false; }, onFinish: (res) => { mark(res.pct); clear(qh).append(h("p.note.good", t("{r} of {n} right.", { r: res.right, n: res.total })), after()); } });
        } }, t("Answer the questions"))), qh);
    } else if (b === "wr" && u.writing2) {
      // the writing block with a second task (tools/SCHEMA.md, writing2): a request, marked by the tutor like task 1, or
      // the unit's form filled in from its text and marked by rule. The block is done with task 1 (with task 2 when
      // there is no task 1).
      const w2 = u.writing2, th = h("div"), t2 = h("div"), done = h("div"), n = u.writing ? 2 : 1;
      const finish = (pct) => { mark(pct); clear(done).append(after()); };
      if (u.writing) add(host, h("div.eyebrow", t("Part {n} of {m}", { n: 1, m: 2 })), th);
      add(host, n === 2 ? h("div.eyebrow.task2-head", t("Part {n} of {m}", { n: 2, m: 2 })) : null, t2, done);
      if (u.writing) I.productionTask(th, "write", u, u.writing, () => finish());
      if (w2.kind === "form") {
        const raw = I.unitById(u.id), x = raw.realia[w2.realia], fh = h("div.inline-runner");
        add(t2, h("div.task", h("div.task-prompt", h("div.eyebrow", "Produzione scritta"), h("p.lead", { dir: "auto" }, w2.prompt || t("Fill in the form from the text."))),
          h("div.row", h("button.btn.primary", { type: "button", id: "write2-form", onclick: (e) => {
            e.target.hidden = true;
            live = I.run(fh, [I.Q.fill(x, (u.realia[w2.realia] || {}).en, { unit: u.id, itAsk: raw.qlang === "it" })], { quiet: true, onExit: () => { clear(fh); e.target.hidden = false; },
              onFinish: (res) => { clear(fh).append(h("p.note.good", t("{r} of {n} right.", { r: res.right, n: res.total }))); if (!u.writing) finish(res.pct); } });
          } }, t("Fill in the form"))), fh));
      } else I.productionTask(t2, "write", u, w2, () => { if (!u.writing) finish(); }, { second: true });
    } else if (b === "wr" || b === "or") {
      const th = h("div"), done = h("div");
      add(host, th, done);
      I.productionTask(th, b === "wr" ? "write" : "speak", u, b === "wr" ? u.writing : u.speaking, () => { mark(); clear(done).append(after()); });
    } else if (b === "c") {
      const ch = h("div"), done = h("div");
      add(host, ch, done);
      live = I.chat(ch, { level: I.levelOf(u), roleplay: u.roleplay, onTurns: (n) => { if (n === 4) { mark(); clear(done).append(h("p.note.good", t("Four exchanges done: this block is complete. Keep talking as long as you like.")), after()); } } });
      done.append(AI.slot("chat", null, () => after())); // without the tutor the block can be left at once
    }
    return h("div.block-page", link(u.id, ".back", icon("back"), h("bdi", { dir: "ltr" }, u.title)), // Italian: "Di dove sei?", not "?Di dove sei" in Hebrew
      h("header.block-head", h("div.eyebrow", I.levelOf(u) + " · " + t("Week {n}", { n: weekOf(u) }) + " · " + t(BLOCKS[b][1])), h("h1.it", BLOCKS[b][0])), host);
  }

  /* ---------- mock exam: the five CILS sections ---------- */
  // A result is saved as { v: 2, t, max, s: { section: mark out of max }, un: { section: why not marked }, pass, u }.
  // un[k] is { by: "self", label } (the learner rated themselves), { by: "skip" } (left without a mark: no tutor, no
  // microphone, or skipped) or { by: "none" } (nothing at this level to mark). An unmarked section takes no part in the
  // pass rule. A result without v: 2 was saved before (every section out of 20, and an unmarked writing or speaking
  // section counted as 12, a pass): it is shown as it was, out of 20, marked as old, and never counts as passed.
  function examView(Lv) {
    if (!I.examReady(Lv)) return h("div.block-page", link("path", ".back", icon("back"), t("Course")),
      h("header.block-head", h("div.eyebrow", Lv + " · " + I.levels[Lv].title), previewTag(Lv), h("h1.it", "Esame " + Lv)),
      h("p.lead.exam-wait", { dir: "auto" }, t("The mock exam comes when the level is complete.")));
    // ex: the level's own exam tasks (`exam` on the level): then the sections are built in the CILS shape from the units'
    // In pratica material, every question in Italian (Rounds.exam), and writing and speaking use the exam's own tasks
    const units = I.levels[Lv].units.map(I.loc), host = h("div.block-body"), prev = Store.s.tests[Lv], sc = I.examScale(Lv), ex = I.levelExam(Lv);
    /* i18n:start */
    const SECT = [["a", "Ascolto", "Listening"], ["l", "Comprensione della lettura", "Reading"], ["s", "Analisi delle strutture", "Grammar and vocabulary"], ["w", "Produzione scritta", "Writing"], ["o", "Produzione orale", "Speaking"]];
    /* i18n:end */
    const scores = {}, un = {}, used = {}, was = prev && prev.u && typeof prev.u === "object" ? prev.u : {};
    // two units for listening or reading, not those of the last attempt
    const fresh = (list, k) => { const avoid = Array.isArray(was[k]) ? was[k] : [], left = list.filter((u) => avoid.indexOf(u.id) < 0), got = pick(left.length >= 2 ? left : list, 2); used[k] = got.map((u) => u.id); return got; };
    let inner = null; // the running section's round; the exam itself is what counts as in progress, so a switch cannot discard earlier scores
    const exam = { get busy() { return true; }, stop() { inner && inner.stop(); } };
    const unNote = (x) => (x.by === "self" ? t("not marked · your own rating: {x}", { x: t(x.label) }) : x.by === "quiet" ? t("not marked · no sound") : t("not marked"));
    const unList = (u) => SECT.filter(([k]) => u[k]).map(([, , en]) => t(en)).join(", ");
    // r: a saved or new result. An old one (out of 20, before v: 2) is drawn on its own scale.
    const table = (r) => {
      const max = examNew(r) ? r.max : 20, pass = examNew(r) ? (r.max === 12 ? 7 : 11) : 11, s = r.s || {}, u = (examNew(r) && r.un) || {};
      const marked = SECT.filter(([k]) => s[k] != null), sum = marked.reduce((a, [k]) => a + s[k], 0);
      return h("table.gt.exam-table",
        SECT.filter(([k]) => s[k] != null || u[k]).map(([k, it, en]) => s[k] != null
          ? h("tr" + (s[k] >= pass ? ".ok" : ".ko"), h("td.it", it), h("td", t(en)), h("td.num", { dir: "ltr" }, s[k] + " / " + max))
          : h("tr.nm", h("td.it", it), h("td", t(en)), h("td.num", { dir: "auto" }, unNote(u[k])))),
        examNew(r) && marked.length ? h("tr.total", h("td.it", "Totale"), h("td", marked.length < SECT.length ? t("{n} of {m} sections marked", { n: marked.length, m: SECT.length }) : ""), h("td.num", { dir: "ltr" }, sum + " / " + max * marked.length)) : null);
    };
    function stage(i) {
      if (i >= SECT.length) return finish();
      live = exam;
      const [k, it, en] = SECT[i];
      // next(mark): a mark out of sc.max; next(null, why): the section is not marked
      const next = (mark, why) => { if (mark != null) { scores[k] = mark; delete un[k]; } else { un[k] = why || { by: "skip" }; delete scores[k]; } stage(i + 1); };
      // A quiz section: right answers out of those scored, on the level's scale, rounded down, so a fail is never rounded
      // up to a pass (7 of 12 needs 58.3%, 11 of 20 needs 55%). Only the tutor's mark out of 20 is rounded (I.fromTwenty).
      // exam: "Why?" is not given the reading or transcript, which could help with the section's other questions
      const quiz = (items) => { inner = I.run(host, items, { quiet: true, exam: true, onExit: () => go("path"), onFinish: (r) => (r.total ? next(Math.floor((r.right * sc.max) / r.total)) : next(null, { by: "none" })) }); };
      const start = () => {
        if (ex) return newStart();
        if (k === "a") quiz(fresh(units, "a").flatMap((u) => I.Rounds.listening(u, { free: true })));
        else if (k === "l") quiz(fresh(units.filter((u) => u.reading), "l").flatMap((u) => I.Rounds.reading(u, { free: true })));
        else if (k === "s") quiz(I.shuffle(pick(units.flatMap((u) => u.drills.map((d) => I.Q.drill(u, d))), 16).concat(pick(units, 4).map((u) => I.Q.vocab(u, pick(u.vocab, 1)[0], "en-it")))));
        else {
          const pool = units.filter((u) => (k === "w" ? u.writing : u.speaking)), u = pick(pool, 1)[0], th = h("div"), done = h("div");
          // Until the tutor marks the answer, the section can be left unmarked; a self-rating is kept but is not a mark.
          const skip = () => h("div.row.after", h("button.btn.ghost", { type: "button", onclick: () => next(null, { by: "skip" }) }, t("Leave this section unmarked"), icon("next")));
          clear(host).append(th, done);
          I.productionTask(th, k === "w" ? "write" : "speak", u, k === "w" ? u.writing : u.speaking, (mark, how) => clear(done).append(how && how.by === "tutor"
            ? h("div.row.after", h("button.btn.primary", { type: "button", onclick: () => next(mark) }, t("Next section"), icon("next")))
            : h("div.row.after", h("p.muted", { dir: "auto" }, t("Your own rating is not a mark: this section will be shown as not marked.")), h("button.btn.primary", { type: "button", onclick: () => next(null, how) }, t("Next section"), icon("next")))), { exam: true });
          done.append(skip());
        }
      };
      // The CILS-shaped sections. Writing: the exam's description (marked by the tutor) and a form filled in from a text
      // (marked by rule); the section's mark is the mean of the two, rounded down, and without the tutor's mark for the
      // first the section is not marked. Speaking: the examiner's questions (practised, never marked), then the exam's
      // monologue, marked by the tutor.
      const newStart = () => {
        if (k === "a" || k === "l" || k === "s") return quiz(I.Rounds.exam(units, k));
        const th = h("div"), done = h("div"), skip = () => h("div.row.after", h("button.btn.ghost", { type: "button", onclick: () => next(null, { by: "skip" }) }, t("Leave this section unmarked"), icon("next")));
        const nextBtn = (label, fn) => h("button.btn.primary", { type: "button", onclick: fn }, label, icon("next"));
        if (k === "w") {
          const task = pick(ex.writing, 1)[0], form = pick(ex.forms || [], 1)[0];
          clear(host).append(h("div.eyebrow", t("Part {n} of {m}", { n: 1, m: form ? 2 : 1 })), th, done);
          I.productionTask(th, "write", units[0], task, (m1, how) => {
            const end = (m2) => (how && how.by === "tutor" ? next(m2 == null ? m1 : Math.floor((m1 + m2) / 2)) : next(null, how));
            clear(done).append(h("div.row.after", how && how.by === "tutor" ? null : h("p.muted", { dir: "auto" }, t("Your own rating is not a mark: this section will be shown as not marked.")),
              // without the tutor's mark the section is not marked, so the form is not asked for
              nextBtn(form && how && how.by === "tutor" ? t("Part {n} of {m}", { n: 2, m: 2 }) : t("Next section"), () => {
                if (!form || !(how && how.by === "tutor")) return end(null);
                const fh = h("div");
                clear(host).append(h("div.eyebrow", t("Part {n} of {m}", { n: 2, m: 2 })), fh);
                inner = I.run(fh, [I.Q.fill(form, form.en, { itAsk: true })], { quiet: true, exam: true, onExit: () => go("path"), onFinish: (r) => end(r.total ? Math.floor((r.right * sc.max) / r.total) : null) });
              })));
          }, { exam: true });
          done.append(skip());
        } else {
          const task = pick(ex.speaking, 1)[0];
          clear(host).append(h("section.examiner", h("div.eyebrow", t("Part {n} of {m}", { n: 1, m: 2 })), h("h3", { dir: "auto" }, t("The examiner's questions")),
            h("p.muted", { dir: "auto" }, t("Answer each question aloud. This part is practice and is not marked.")),
            h("ol.examiner-list", (ex.questions || []).map((q) => { const m = h("p.it.examiner-model", { hidden: true, dir: "ltr" }, q[2]);
              return h("li", h("span.it", { dir: "ltr" }, q[0]), sayBtn(q[0], { name: q[0] }), h("small", { dir: "auto" }, q[1]), h("button.btn.ghost.small", { type: "button", onclick: () => { m.hidden = !m.hidden; } }, t("Show a model answer")), m); })),
            h("div.row.after", nextBtn(t("Part {n} of {m}", { n: 2, m: 2 }), () => {
              clear(host).append(h("div.eyebrow", t("Part {n} of {m}", { n: 2, m: 2 })), th, done);
              I.productionTask(th, "speak", units[0], task, (mark, how) => clear(done).append(how && how.by === "tutor"
                ? h("div.row.after", nextBtn(t("Next section"), () => next(mark)))
                : h("div.row.after", h("p.muted", { dir: "auto" }, t("Your own rating is not a mark: this section will be shown as not marked.")), nextBtn(t("Next section"), () => next(null, how)))), { exam: true });
              done.append(skip());
            }))));
        }
      };
      // listening needs a voice: without one, or when the learner cannot listen now, the section is not marked
      if (ex && k === "a") {
        const quietAway = h("button.btn.ghost", { type: "button", id: "exam-quiet", onclick: () => next(null, { by: "quiet" }) }, t("I can't listen right now: leave this section unmarked"));
        clear(host).append(h("div.intro", h("div.eyebrow", t("Section {n} of 5", { n: i + 1 })), h("h2.it", it), h("p.lead", t(en)),
          h("p.muted", { dir: "auto" }, t("Each recording can be played twice.")),
          Speech.voiceSlot(() => h("div.row.wrap", h("button.btn.primary.big", { type: "button", onclick: start }, t("Start section"), icon("next")), quietAway),
            () => h("div", h("p.note", { dir: "auto" }, t("This device has no voice, so the listening section cannot be done here: it is not marked.")), h("button.btn.primary", { type: "button", onclick: () => next(null, { by: "quiet" }) }, t("Next section"), icon("next"))))));
        return;
      }
      const missing = ex ? (k === "w" && !(ex.writing || []).length) || (k === "o" && !(ex.speaking || []).length) : (k === "l" && !units.some((u) => u.reading)) || (k === "w" && !units.some((u) => u.writing)) || (k === "o" && !units.some((u) => u.speaking));
      if (missing) { un[k] = { by: "none" }; return stage(i + 1); }
      clear(host).append(h("div.intro", h("div.eyebrow", t("Section {n} of 5", { n: i + 1 })), h("h2.it", it), h("p.lead", t(en)),
        h("button.btn.primary.big", { type: "button", onclick: start }, t("Start section"), icon("next"))));
    }
    function finish() {
      live = null;
      const marked = Object.keys(scores), some = Object.keys(un).length > 0;
      const pass = marked.length > 0 && marked.every((k) => scores[k] >= sc.pass);
      const r = Store.s.tests[Lv] = { v: 2, t: Date.now(), max: sc.max, s: scores, un, pass, u: used }; Store.addXP(100);
      clear(host).append(h("div.result", h("div.eyebrow", t("Mock exam") + " " + Lv), h("p.lead.it", pass ? (some ? "Superate le parti valutate." : "Esame superato!") : "Non ancora."), table(r),
        some ? h("p.note", { dir: "auto" }, (!marked.length ? t("No section was marked, so the exam is not passed. Not marked: {list}.", { list: unList(un) }) : pass ? t("Passed on the marked sections only. Not marked: {list}.", { list: unList(un) }) : t("Not passed, on the marked sections only. Not marked: {list}.", { list: unList(un) }))) : null,
        h("p.muted", { dir: "auto" }, pass ? (some ? t("You reached the pass mark in every section that was marked. In the real exam every section is marked, so sit the others with the tutor when you can.") : t("You reached the pass mark in every section. You are ready for the next level."))
          : t("In CILS at this level you need {p} out of {m} in every section. Rework the sections below {p}, then retake the exam: the questions change each time.", { p: sc.pass, m: sc.max })),
        h("div.row.center", link("path", ".btn.primary", t("Back to the course")))));
    }
    clear(host).append(h("div.intro",
      ex ? h("p.lead", { dir: "auto" }, t("The questions are in Italian, as in the exam. Writing and speaking use tasks you have not seen in the units.")) : null,
      h("p.lead", { dir: "auto" }, t("A practice exam in the five sections of the CILS: listening, reading, grammar, writing and speaking. Allow 45 to 60 minutes.") + " " +
        t("At this level each section is out of {m} and you pass with {p} or more in every section (so at least {n} out of {t} in all).", { m: sc.max, p: sc.pass, n: sc.pass * 5, t: sc.max * 5 })),
      h("p.muted", { dir: "auto" }, t("The tutor marks writing and speaking. Without it, a section you rate yourself or leave is shown as not marked, and the result is decided on the marked sections only.")),
      prev ? h("div", h("div.eyebrow", t("Your last result") + " · " + new Date(prev.t).toLocaleDateString()), table(prev),
        examNew(prev) ? null : h("p.note.old-result", { dir: "auto" }, t("This result was saved before the exam used the CILS scale for each level, when a writing or speaking section could count as passed without a mark. It no longer counts: retake the exam."))) : null,
      Store.levelProgress(Lv).done < I.levels[Lv].units.length ? h("p.note", { dir: "auto" }, t("You have not finished every week of this level yet. You can still sit the exam to see where you stand.")) : null,
      h("button.btn.primary.big", { type: "button", onclick: () => stage(0) }, t("Start the exam"), icon("next"))));
    return h("div.block-page", link("path", ".back", icon("back"), t("Course")),
      h("header.block-head", h("div.eyebrow", Lv + " · " + I.levels[Lv].title), h("h1.it", "Esame " + Lv)), host);
  }

  /* ---------- review ---------- */
  const startedUnits = () => { const s = I.allUnits().filter((u) => Store.started(u.id)); return (s.length ? s : I.allUnits().slice(0, 1)).map(I.loc); };
  function reviewView() {
    const host = h("div.block-body");
    const menu = () => {
      const { due, fresh, total } = Store.due(), n = due.length + Math.min(15, fresh.length);
      clear(host).append(h("div.cards2",
        h("section.card", h("h2.it", "Parole"), h("p", { dir: "auto" }, t("Flashcards on a schedule: each word comes back just before you would forget it. {d} due today, {f} new, {t} in your deck.", { d: due.length, f: Math.min(15, fresh.length), t: total })),
          h("button.btn.primary", { type: "button", disabled: !n, onclick: () => I.review(host, (seen) => { clear(host).append(h("div.result", h("p.lead.it", "Fatto!"), h("p.muted", t("{n} cards reviewed.", { n: seen })), h("div.row.center", h("button.btn.primary", { type: "button", onclick: menu }, t("Continue"))))); }) }, n ? t("Review {n} words", { n }) : total ? t("Nothing due today") : t("Start a lesson to fill your deck"))),
        h("section.card", h("h2.it", "Ripasso misto"), h("p", { dir: "auto" }, t("Fifteen mixed questions from every week you have started: listening, sentence building, grammar and vocabulary.")),
          h("button.btn.primary", { type: "button", onclick: () => { live = I.run(host, I.Rounds.mixed(startedUnits(), 15), { retry: true, title: "Ripasso misto", onExit: menu, onFinish: menu }); } }, t("Start mixed practice")))));
    };
    menu();
    return h("div.block-page", h("header.block-head", h("div.eyebrow", t("Review")), h("h1.it", "Ripasso")), host);
  }

  /* ---------- tutor ---------- */
  const levelSelect = (id, val, fn) => h("select", { id, onchange: (e) => fn(e.target.value) }, I.order.filter((x) => I.levels[x]).map((x) => h("option", { value: x, selected: x === val }, x)));
  function tutorView() {
    let Lv = I.levelOf(Store.nextUnit()), mode = "talk";
    const host = h("div.block-body"), scen = h("select", { id: "tutor-scenario" });
    const fill = () => { clear(scen).append(h("option", { value: "" }, t("Free conversation")), I.levels[Lv].units.map(I.loc).map((u) => h("option", { value: u.id }, u.title + ": " + u.roleplay.scenario.slice(0, 70)))); };
    const start = () => {
      stopLive();
      if (mode === "ask") return I.ask(host, Lv);
      const u = scen.value ? I.loc(I.unitById(scen.value)) : null;
      live = I.chat(host, { level: Lv, roleplay: u ? u.roleplay : null });
    };
    fill();
    const tabs = h("div.seg", [["talk", t("Conversation")], ["ask", t("Ask the teacher")]].map(([m, label]) => h("button" + (m === mode ? ".on" : ""), { type: "button", onclick: (e) => { mode = m; [...tabs.children].forEach((c) => c.classList.toggle("on", c === e.target)); scenWrap.hidden = m !== "talk"; start(); } }, label)));
    const scenWrap = h("label.field", h("span", t("Situation")), scen);
    scen.addEventListener("change", start);
    setTimeout(start, 0);
    return h("div.block-page", h("header.block-head", h("div.eyebrow", t("Tutor")), h("h1.it", "Parliamo!"),
      h("p.lead", { dir: "auto" }, t("Talk or type in Italian. The tutor answers at your level, corrects each message and can explain any rule."))),
      h("div.row.wrap.controls", tabs, h("label.field", h("span", t("Level")), levelSelect("tutor-level", Lv, (v) => { Lv = v; fill(); start(); })), scenWrap), host);
  }

  /* ---------- listening lab ---------- */
  function listenView() {
    const host = h("div.block-body");
    let Lv = I.levelOf(Store.nextUnit());
    const topic = h("input", { type: "text", id: "story-topic", dir: "auto", placeholder: t("Topic (optional): a train journey, football, my city…") });
    const menu = () => clear(host).append(h("div.cards2",
      h("section.card", h("h2.it", "Dettato"), h("p", { dir: "auto" }, t("Eight sentences from the weeks you have started. Listen and type exactly what you hear.")),
        h("button.btn.primary", { type: "button", onclick: () => { live = I.run(host, I.Rounds.lab("dictation", startedUnits(), 8), { retry: true, title: "Dettato", onExit: menu, onFinish: menu }); } }, t("Start dictation"))),
      h("section.card", h("h2.it", "Un testo nuovo"), h("p", { dir: "auto" }, t("The tutor writes a new listening text at your level, with exam-style questions. Different every time.")),
        h("div.row.wrap", h("label.field", h("span", t("Level")), levelSelect("story-level", Lv, (v) => { Lv = v; })), h("label.field.grow", h("span", t("Topic")), topic)),
        AI.slot("story", () => h("button.btn.primary", { type: "button", onclick: () => { const sh = h("div"); clear(host).append(h("button.btn.ghost.small", { type: "button", onclick: () => { stopLive(); menu(); } }, icon("back"), t("Listening")), sh); I.story(sh, Lv, topic.value.trim().slice(0, 120)); } }, t("Write me a text")),
          () => h("p.muted", t("Needs the tutor, which is not available in this view."))))),
      h("section.card", h("h2.it", "Tutti i dialoghi"), h("p", { dir: "auto" }, t("Every dialogue in the course. Replay the ones you know until you catch every word.")),
        I.order.filter((x) => I.levels[x]).map((x) => h("div.lib", h("b.it", x), h("div.lib-list", I.levels[x].units.map(I.loc).map((u) => link(u.id + "-d", ".chip" + (Store.unit(u.id).d ? ".done" : ""), u.dialogue.title)))))));
    menu();
    return h("div.block-page", h("header.block-head", h("div.eyebrow", t("Listening")), h("h1.it", "Ascolto")), host);
  }

  /* ---------- speaking lab ---------- */
  /* i18n:start */
  const SOUNDS = [
    ["a e i o u", "Five pure, short vowels. Never glide into a second vowel as English does.", ["amore", "sera", "vino", "sole", "luna"]],
    ["c + e, i", "Like ch in church.", ["cena", "ciao", "amici"]],
    ["c + a, o, u · ch", "Like k.", ["casa", "come", "chi", "anche"]],
    ["g + e, i", "Like j in jam.", ["gelato", "giorno", "oggi"]],
    ["g + a, o, u · gh", "Hard g as in go.", ["gatto", "prego", "spaghetti"]],
    ["gn", "Like ny in canyon.", ["gnocchi", "bagno", "signora"]],
    ["gli", "Close to lli in million.", ["famiglia", "figlio", "voglio"]],
    ["sc + e, i", "Like sh.", ["pesce", "uscita", "scienza"]],
    ["sch", "Like sk.", ["schermo", "pesche", "maschio"]],
    ["h", "Always silent.", ["ho", "hanno", "hotel"]],
    ["r", "Tapped or rolled with the tip of the tongue.", ["Roma", "sera", "arrivederci"]],
    ["z", "ts or dz.", ["pizza", "grazie", "zero"]],
    ["doppie", "Double consonants are held longer, and they change the meaning.", ["pala, palla", "sete, sette", "nono, nonno"]],
    ["accento", "Stress usually falls on the second-to-last syllable. A written accent marks a stressed final vowel.", ["amico", "città", "perché", "telefono"]],
  ];
  /* i18n:end */
  function speakView() {
    const host = h("div.block-body");
    const menu = () => clear(host).append(
      h("div.cards2",
        h("section.card", h("h2.it", "Ripeti"), h("p", { dir: "auto" }, Speech.slot(() => t("Eight sentences from the weeks you have started. Say each aloud and see which words were understood."), () => t("Eight sentences from the weeks you have started. Say each aloud and rate yourself."))),
          h("button.btn.primary", { type: "button", onclick: () => { live = I.run(host, I.Rounds.lab("shadow", startedUnits(), 8), { title: "Ripeti", onExit: menu, onFinish: menu }); } }, t("Start speaking practice"))),
        h("section.card", h("h2.it", "Conversazione"), h("p", { dir: "auto" }, t("Role-play real situations with the tutor by voice or keyboard, with a correction after every message.")), link("tutor", ".btn.primary", t("Open the tutor")))),
      h("section.card.sounds", h("h2.it", "I suoni dell'italiano"), h("p", { dir: "auto" }, t("Italian is spelled as it sounds. Learn these few rules and you can read any word aloud. Tap a word to hear it.")),
        h("div.table-wrap", h("table.gt", SOUNDS.map(([k, d, ex]) => h("tr", h("td.it.key", k), h("td", { dir: "auto" }, t(d)), h("td.ex", ex.map((w) => h("button.chip.it", { type: "button", onclick: () => Speech.say(w) }, w)))))))));
    menu();
    return h("div.block-page", h("header.block-head", h("div.eyebrow", t("Speaking")), h("h1.it", "Parlato")), host);
  }

  /* ---------- options ---------- */
  // Two menus: which voice plays men and which plays women, for the voice source in use.
  function voicePair() {
    const dv = Speech.italianVoices(), cast = Speech.deviceCast();
    const sample = { m: "Buongiorno, mi chiamo Marco e sono di Roma.", f: "Buongiorno, mi chiamo Giulia e sono di Milano." };
    const pickSel = (g, id, list, cur, key) => h("label.field", h("span", g === "m" ? t("Voice for men") : t("Voice for women")),
      h("select", { id, onchange: (e) => { Store.setPref(key, e.target.value); Speech.say([{ text: sample[g], g }]); } }, list.map((n) => h("option", { value: n, selected: n === cur }, n))));
    if (Speech.useRemote()) return h("div.field", h("small.muted", t("Dialogues are read by Italian voices from the course server, a man's and a woman's.")));
    if (dv.length < 2) return h("div.field", h("small.muted", t("This device has one Italian voice, so everyone is read in it. To get a real male voice as well, install a second Italian voice in your system settings (for example Luca on Apple devices, or Cosimo or Diego on Windows), then reload.")));
    const names = dv.map((v) => v.name);
    return h("div.field", h("div.row.wrap", pickSel("f", "opt-device-f", names, (cast.f || {}).name, "deviceF"), pickSel("m", "opt-device-m", names, (cast.m || {}).name, "deviceM")),
      h("small.muted", t("Each speaker in a dialogue gets the voice that matches them. Single sentences alternate, so you hear both.")));
  }
  // Only on the self-hosted course: who is signed in, and for admins the way to the people list and to sign-in problems.
  function accountField() {
    if (!Account.backend) return null;
    const me = Account.me;
    if (!me) return h("div.field", h("span", t("Account")), h("p.muted", t("You are signed out.")), h("div.row", h("button.btn.ghost", { type: "button", id: "opt-signin", onclick: () => Account.signIn() }, t("Sign in"))));
    return h("div.field", h("span", t("Account")), h("p.muted", { id: "opt-account" }, t("Signed in as {who}", { who: me.name ? me.name + " (" + me.email + ")" : me.email })),
      h("div.row.wrap", me.role === "admin" && link("people", ".btn.ghost", { id: "opt-people" }, t("People and access")),
        me.role === "admin" && link("access", ".btn.ghost", { id: "opt-access" }, t("Sign-in problems")),
        h("button.btn.ghost", { type: "button", id: "opt-signout", onclick: leave }, t("Sign out"))),
      me.role === "admin" ? previewField() : null,
      h("div.row.wrap", ["privacy", "terms"].map((page) => h("a.link", { href: page + "?lang=" + I.lang(), target: "_blank", rel: "noopener" }, page === "privacy" ? t("Privacy") : t("Terms of use")))));
  }

  // Admins only: the next A2 (content/next/a2.js) in place of today's, in this browser only, with its own progress (Store.preview).
  function previewField() {
    const box = h("input", { type: "checkbox", id: "opt-preview", checked: !!I.preview, onchange: async () => {
      box.disabled = true;
      if (await Store.preview(box.checked)) return; // the page reloads
      box.checked = !!I.preview; box.disabled = false; I.toast(t("That did not work. Check your connection and try again."));
    } });
    return h("div.field.opt-preview", h("label", { dir: "auto" }, box, " ", t("Preview the next A2")),
      h("small.muted", { dir: "auto" }, t("For checking the rebuilt A2 before it is published: only in this browser. Progress made in the preview is kept apart and never saved to your account.")));
  }
  // The preview is on: said at the top of every screen, with the way out.
  function previewBar() {
    if (!I.preview || document.getElementById("preview-bar")) return;
    const out = h("button.btn.small.ghost", { type: "button", id: "preview-leave", onclick: async () => { out.disabled = true; if (!(await Store.preview(false))) out.disabled = false; } }, t("Leave the preview"));
    document.body.insertBefore(h("div#preview-bar.preview-bar", { role: "note" }, h("span", { dir: "auto" }, I.previewing ? t("Preview of the next A2: only in this browser. Progress made here is kept apart and never saved to your account.")
      : t("The preview is on, but the next A2 could not be loaded: this is today's A2.")), out), document.getElementById("main"));
  }
  // A level in the preview (a staged module, `next`): its label on the home screen and on each of its units.
  const previewTag = (L) => (I.levels[L] && I.levels[L].next ? h("span.pill.warn.preview-tag", { dir: "auto" }, t("Preview: not published yet")) : null);

  /* ---------- people: admins see who has joined and can shut an account out ---------- */
  function peopleView() {
    const list = h("div.people"), note = h("p.muted", { role: "status" });
    const fail = (e) => { note.textContent = e && e.code === 409 ? t("This person is managed in the server settings and cannot be changed here.") : t("That did not work. Check your connection and try again."); };
    const act = (job) => { note.textContent = ""; return job.then(load, fail); };
    const row = (u) => {
      const set = (patch) => act(Account.api("PATCH", "admin/users/" + u.id, patch));
      const btn = (label, cls, fn) => h("button.btn.small" + cls, { type: "button", onclick: fn }, label);
      const seen = u.last_seen_at ? t("last seen {when}", { when: new Date(u.last_seen_at).toLocaleDateString() }) : t("has not signed in yet");
      const mine = Account.me && u.email === Account.me.email;
      return h("div.person." + u.status, { "data-email": u.email },
        h("div.person-who", h("b", { dir: "auto" }, u.name || u.email), u.name ? h("small.muted", u.email) : null,
          h("small.muted", (u.status === "blocked" ? t("Blocked") : t("Has access")) + (u.role === "admin" ? " · " + t("Admin") : "") + " · " + seen)),
        mine || u.fixed ? h("small.muted", mine ? t("You") : t("Set in the server settings")) : h("div.row.wrap",
          u.status === "blocked" ? btn(t("Unblock"), ".primary", () => set({ status: "active" })) : btn(t("Block"), ".ghost", () => set({ status: "blocked" })),
          u.status === "active" && btn(u.role === "admin" ? t("Remove admin") : t("Make admin"), ".ghost", () => set({ role: u.role === "admin" ? "learner" : "admin" })),
          btn(t("Delete"), ".ghost.bad", (e) => {
            const b = e.currentTarget;
            if (b.dataset.sure) return act(Account.api("DELETE", "admin/users/" + u.id));
            b.dataset.sure = "1"; b.textContent = t("Delete this person and their progress?");
          })));
    };
    function load() {
      return Account.api("GET", "admin/users").then((r) => { clear(list).append(...r.users.map(row)); },
        () => { clear(list).append(h("p.muted", t("Only admins can see this page."))); });
    }
    load();
    return h("div.block-page", h("header.block-head", h("div.eyebrow", t("People and access")), h("h1.it", "Persone")),
      h("div.block-body.options",
        h("p.muted", t("Everyone who joined with the invite code. Block someone to shut them out and keep them out; a deleted account can join again with the code.")),
        link("access", ".link", { id: "people-access" }, t("Someone cannot get in? See sign-in problems")),
        note, list, link("options", ".link", "← " + t("Options"))));
  }

  /* ---------- sign-in problems: who cannot get in right now, and how recent attempts ended (admins only) ---------- */
  // What happened, and what to do about it, for each kind of attempt the server reports.
  /* i18n:start */
  const ACCESS = {
    at_google: ["At Google right now", ""],
    no_return: ["Went to Google and did not come back", "Google stopped them, or they gave up. See “When Google stops someone” below."],
    retried: ["Went to Google, did not finish, and tried again from the same browser", ""],
    cancelled: ["Came back from Google without signing in", "They pressed Cancel, or Google refused. They can try again."],
    late: ["Came back from Google too late, or in a different browser", "A sign-in must be finished within {n} minutes, in the browser where it was started. They can try again."],
    unverified: ["Google has not verified this person's email address", "They should confirm the address with Google, or use another Google account."],
    failed: ["The server could not confirm the sign-in with Google", "This is on the server's side. If it repeats, check GOOGLE_CLIENT_SECRET and the server log."],
    in: ["Signed in", ""],
    code_wait: ["Waiting for the invite code", ""],
    code_expired: ["Did not get in with the invite code", "Their {n} minutes ran out, or every try was wrong. They can sign in again; check that they have the right code (capital letters matter)."],
    code_failed: ["Used up all {n} tries at the invite code", "They can sign in again for more tries. Check that they have the right code; capital letters matter."],
    joined: ["Joined with the invite code", ""],
    blocked: ["Turned away: this account is blocked", "Unblock them if this was not intended."],
    closed: ["Turned away: no invite code is set, so nobody new can join", "Set INVITE_CODE_SHA512 in the server settings."],
  };
  /* i18n:end */
  const ACCESS_TONE = { no_return: "warn", retried: "warn", cancelled: "warn", late: "warn", unverified: "warn", code_expired: "warn", failed: "bad", code_failed: "bad", blocked: "bad", closed: "bad" };
  // Kept across redraws (a language switch, an Unblock): which list, how much of it was loaded, the help block's state.
  const accessKeep = { all: false, shown: 20, help: null };
  function accessView() {
    const K = accessKeep, box = h("div.people.access", h("p.muted", t("Loading…"))), intro = h("p.muted");
    if (render.last !== "access") K.shown = 20; // opened afresh; a language switch or another redraw of this screen keeps the list as long as it was
    let data = null, rows = [], toggleSlot = null, moreSlot = null;
    const trouble = (retry) => h("div.row.wrap.acc-fail", { role: "status" }, h("small.bad-text", t("That did not work. Check your connection and try again.")),
      h("button.btn.small.ghost", { type: "button", onclick: retry }, t("Try again")));
    // A failure note where the action was (replacing an earlier one there), or in place of the list.
    const failed = (where, retry) => {
      if (!where || !where.isConnected) return clear(box).append(trouble(retry));
      where.querySelectorAll(".acc-fail").forEach((f) => f.remove());
      where.append(trouble(retry));
    };
    const unblock = (id) => h("button.btn.small.primary", { type: "button", onclick: (e) => {
      const row = e.currentTarget.closest(".access-row"), go = () => Account.api("PATCH", "admin/users/" + id, { status: "active" }).then(() => reload(row), () => failed(row, go));
      go();
    } }, t("Unblock"));
    // One line of what happened in bold, then who and when, then advice.
    const item = (tone, what, sub, advice, action, attrs) => h("div.person.access-row" + (tone ? "." + tone : ""), attrs || {},
      h("div.person-who", h("b", what), sub ? h("small.muted", sub) : null, [].concat(advice || []).filter(Boolean).map((x) => h("small", x))), action || null);
    const who = (email, name) => email ? h("span", name ? name + " " : "", h("span", { dir: "ltr" }, name ? "(" + email + ")" : email)) : h("span", t("Address not known"));
    const when = (e) => e.age_s < 60 ? t("Just now") : e.age_s < 3600 ? t("{n} min ago", { n: Math.floor(e.age_s / 60) })
      : new Date(e.at).toLocaleString(I.lang(), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    const attempt = (e) => {
      const L = data.limits, label = ACCESS[e.kind] || [e.kind, ""], stillBlocked = e.user_status === "blocked";
      const n = e.kind === "late" ? L.return_min : e.kind === "code_expired" ? L.ticket_min : L.tries;
      const said = e.detail && e.kind === "cancelled" ? t("Google said: {what}", { what: e.detail }) : e.detail && e.kind === "failed" ? t("Check that failed: {what}", { what: e.detail }) : "";
      const advice = [said, label[1] && !(e.kind === "blocked" && !stillBlocked) ? t(label[1], { n }) : ""]; // what Google or the check said on a line of its own
      return item(ACCESS_TONE[e.kind], t(label[0], { n }),
        h("span", who(e.email, e.name), " · ", when(e), e.device ? " · " + e.device : "", e.inapp ? " · " + t("opened inside another app") : ""),
        advice, e.kind === "blocked" && stillBlocked && e.user_id ? unblock(e.user_id) : null, { "data-kind": e.kind, "data-id": e.id });
    };
    const nowRows = (d) => {
      const N = d.now, out = [];
      if (!N.google) out.push(item("bad", t("Google sign-in is not set up on this server, so nobody can sign in.")));
      if (!N.open) out.push(item("bad", t("No invite code is set, so new people are turned away. People who already joined can still sign in.")));
      if (N.slow.wait_s > 0) out.push(item("bad", t("Too many wrong invite codes were tried, so nobody can enter a code for about {n} more minutes.", { n: Math.max(1, Math.ceil(N.slow.wait_s / 60)) })));
      if (N.last_day.no_return >= 3) out.push(item("warn", t("{n} sign-in attempts in the last 24 hours went to Google and did not come back. If nobody new can sign in, the Google app is probably still in “Testing”.", { n: N.last_day.no_return }), null, null, null, { id: "acc-lost" }));
      if (N.last_day.failed >= 3) out.push(item("bad", t("{n} sign-in attempts with Google in the last 24 hours failed on the server's side. Check GOOGLE_CLIENT_SECRET and the server log.", { n: N.last_day.failed }), null, null, null, { id: "acc-failed" }));
      N.blocked.forEach((u) => out.push(item("bad", t("Blocked by an admin."), who(u.email, u.name), "", unblock(u.id), { "data-email": u.email })));
      N.tickets.forEach((x) => out.push(item("", t("Signed in with Google and has not entered the invite code yet. Wrong tries: {n} of {max}. About {m} minutes left.", { n: x.tries, max: d.limits.tries, m: Math.max(1, Math.ceil(x.left_s / 60)) }), who(x.email, x.name), "", null, { "data-email": x.email })));
      if (N.unrecorded > 0) out.push(item("warn", t("{n} sign-in attempts in the last 10 minutes were not recorded because there were too many at once.", { n: N.unrecorded })));
      if (!out.length) out.push(h("p.note.good", t("The course itself is not blocking anyone right now.")));
      if (N.slow.count > 0 && !N.slow.wait_s) out.push(h("small.muted", t("Wrong invite codes in the last 10 minutes: {n} of {max}.", { n: N.slow.count, max: N.slow.limit })));
      return out;
    };
    const help = () => {
      const auto = rows.some((e) => e.kind === "no_return" || e.kind === "retried") || data.now.last_day.no_return >= 3;
      const d = h("details.ctx.access-help", { open: K.help == null ? auto : K.help });
      return add(d, h("summary", { onclick: () => { K.help = !d.open; } }, t("When Google stops someone")),
        h("p", t("The course only hears about a sign-in when Google sends the person back. If they never come back, the cause is on Google's screen or on their device:")),
        h("ul.fixes", [t("The Google app is still in “Testing”. Then only listed test users can sign in and everyone else sees “Access blocked”. Fix: Google Cloud console > Google Auth Platform > Audience: publish the app, or add the person as a test user."),
          t("The link was opened inside another app (Telegram, Facebook, Instagram). Google refuses to sign in there. Fix: open the link in Chrome or Safari."),
          t("A work, school or child's Google account that may not use outside apps. Fix: another Google account, or approval from whoever manages that account."),
          t("They closed the page or gave up. Ask them what they saw on Google's screen.")].map((x) => h("li", x))));
    };
    function draw() {
      const d = data, S = d.summary, pick = (on, label, id) => h("button.btn.small" + (on ? ".primary" : ".ghost"), { type: "button", id, "aria-pressed": on ? "true" : "false",
        onclick: () => { if (K.all !== (id === "acc-all")) setAll(!K.all); } }, label);
      // A failed switch leaves the list as it was, and "Try again" makes the same switch again.
      const setAll = (v) => { const was = [K.all, K.shown], slot = toggleSlot; K.all = v; K.shown = 20; reload(slot, () => { [K.all, K.shown] = was; }, () => setAll(v)); };
      intro.textContent = t("Who cannot get in right now, and what happened when people tried to sign in. Attempts are kept for {n} days.", { n: d.limits.keep_days });
      toggleSlot = h("div"); moreSlot = h("div", d.more ? h("button.btn.ghost", { type: "button", id: "acc-more", onclick: more }, t("Show more")) : null);
      clear(box).append(
        h("h2", t("Right now")), ...nowRows(d),
        h("h2", t("Recent sign-in attempts")),
        h("p.muted", t("Last 7 days: {ok} sign-ins worked, {lost} did not come back from Google, {other} other problems.", { ok: S.ok, lost: S.no_return, other: S.other })),
        h("div.row.wrap", pick(!K.all, t("Problems only"), "acc-problems"), pick(K.all, t("Everyone"), "acc-all")), toggleSlot,
        ...(rows.length ? rows.map(attempt) : [h("p.muted", K.all ? t("No sign-in attempts recorded yet.") : t("No sign-in problems in the last {n} days.", { n: d.limits.keep_days }))]),
        moreSlot, help());
    }
    const page = (before, limit) => Account.api("GET", "admin/access?limit=" + limit + (K.all ? "&all=1" : "") + (before ? "&before=" + before : ""));
    // The whole list again, as far down as it had been loaded. where: the element to show a failure in (or the list itself).
    async function reload(where, undo, again) {
      try {
        let got = [], r, before = null;
        do { r = await page(before, Math.min(50, K.shown - got.length)); got = got.concat(r.events); before = got.length ? got[got.length - 1].id : null; } while (r.more && got.length < K.shown);
        rows = got; data = r; draw();
      } catch (e) {
        if (undo) undo();
        if (e && (e.code === 401 || e.code === 403)) return clear(box).append(h("p.muted", t("Only admins can see this page.")));
        failed(where, again || (() => reload(where, undo)));
      }
    }
    function more() {
      clear(moreSlot).append(h("p.muted", t("Loading…")));
      page(rows[rows.length - 1].id, 20).then((r) => { rows = rows.concat(r.events); K.shown = rows.length; data = r; draw(); },
        () => clear(moreSlot).append(trouble(more)));
    }
    reload();
    return h("div.block-page", h("header.block-head", h("div.eyebrow", t("People and access")), h("h1.it", "Accessi")),
      h("div.block-body.options", intro, box, link("people", ".link", "← " + t("People and access"))));
  }

  function optionsView() {
    const p = Store.s.prefs, confirmBox = h("div");
    const sel = (id, opts, val, fn) => h("select", { id, onchange: (e) => fn(e.target.value) }, opts.map(([v, label]) => h("option", { value: v, selected: v === val }, label)));
    const rateOut = h("output", { for: "opt-rate" }, Math.round(p.rate * 100) + "%");
    return h("div.block-page", h("header.block-head", h("div.eyebrow", t("Options")), h("h1.it", "Opzioni")),
      h("div.block-body.options",
        h("label.field", h("span", t("Interface and lesson language")), sel("opt-lang", I.languages().map((l) => [l.code, l.name]), I.lang(), setLang),
          h("small.muted", t("More languages can be added as language packs."))),
        h("label.field", h("span", t("The tutor explains in")), sel("opt-explain", I.tutorLanguages().map((l) => [l.code, l.name]), I.explainCode(), (v) => Store.setPref("explain", v)),
          h("small.muted", t("Corrections, grammar answers and feedback from the tutor use this language."))),
        h("label.field", h("span", t("Speaking speed")), h("div.row", h("input", { type: "range", id: "opt-rate", min: 0.7, max: 1.2, step: 0.05, value: p.rate, oninput: (e) => { rateOut.textContent = Math.round(e.target.value * 100) + "%"; }, onchange: (e) => { Store.setPref("rate", Number(e.target.value)); Speech.say("Così va bene?"); } }), rateOut)),
        h("label.field", h("span", t("Voice")), sel("opt-voice", [["auto", t("Automatic (most natural Italian available)")], ["device", t("This device's Italian voice")]], Speech.voiceMode(), (v) => { Store.setPref("voice2", v); render(); Speech.say("Buongiorno, come stai? Oggi impariamo l'italiano."); }),
          h("small.muted", t("Pick whichever sounds most natural to you."))),
        voicePair(),
        accountField(),
        h("div.field", h("span", t("Your progress")), h("p.muted", Store.cloud === "synced" ? t("Saved to your account, so it follows you between your computer and phone.")
          : Store.cloud === "local" ? (Account.backend ? t("Saved in this browser only. Sign in to sync between devices.") : t("Saved in this browser only.")) : t("Connecting to your saved progress…")),
          h("button.btn.ghost.bad", { type: "button", onclick: () => clear(confirmBox).append(h("div.confirm", h("p", t("Erase all progress, scores and review history? This cannot be undone.")), h("div.row", h("button.btn.ghost", { type: "button", onclick: () => clear(confirmBox) }, t("Keep my progress")), h("button.btn.primary.danger", { type: "button", onclick: () => { Store.reset(); go("path"); } }, t("Erase everything"))))) }, t("Reset progress")), confirmBox)));
  }

  /* ---------- Basics ("Le basi"): the alphabet, numbers, countries, days, dates, clock times; generators and rounds in js/basics.js ---------- */
  const B = () => I.Basics;
  const stepHash = (id) => { const tp = B().topicOf(id); return "basics-" + tp.id + "-" + (tp.steps.indexOf(id) + 1); };
  // a card per topic (the home screen's "Le basi" section and the hub), as the units' cards
  const basicsCards = () => h("ol.units", B().topics().map((tp) => {
    const s = B().topicState(tp.id), done = s.done === s.total;
    return h("li", link("basics-" + tp.id, ".unit" + (done ? ".done" : s.done ? ".going" : ""), h("span.wk", t("{d} of {n} steps done", { d: s.done, n: s.total })),
      h("span.it.ut", tp.it), h("span.us", { dir: "auto" }, tp.sub ? tp.sub() : ""), h("span.umeter", h("i", { style: "width:" + (s.total ? (s.done / s.total) * 100 : 0) + "%" })),
      done ? h("span.tick", { title: t("Mastered") }, icon("check")) : null));
  }));
  const basicsHome = () => h("section.level.basics-home", { id: "basics-home" },
    h("header.basics-head", h("h2.it", link("basics", "", "Le basi")), h("p.muted", { dir: "auto" }, t("The alphabet, numbers, countries, days, dates and the time: short rounds you can play any time, beside the weekly units."))), basicsCards());
  // "Practise this any time:" under a unit's goals and after its grammar, for the units that teach a step: one link per topic
  const basicsLink = (unitId) => {
    const ids = B().linksFor(unitId);
    return ids.length ? h("p.basics-link", { dir: "auto" }, t("Practise this any time:"), " ",
      ...ids.flatMap((id, k) => [k ? ", " : null, link(stepHash(id), ".link", h("span.it", { dir: "ltr" }, B().topicOf(id).it + " · " + B().TITLE[id]))])) : null;
  };
  // Mixed practice: offered once two steps are passed (it says so before)
  const basicsMixCard = () => {
    const n = B().passedSteps().length, open = n >= B().MIXMIN;
    return h("section.bmix", h("h2", { dir: "auto" }, t("Mixed practice")),
      h("p.muted", { dir: "auto" }, open ? t("Ten questions from the steps you have passed. It brings back what you missed; it does not change a step's result.") : t("Mixed practice opens when you have passed two steps.")),
      open ? link("basics-mix", ".btn.primary", t("Start mixed practice"), icon("next")) : null);
  };
  // "I can't listen right now": that round's listening questions become reading ones and nothing is spoken. Not stored.
  // In a step with listening questions such a round is practice (it passes nothing; practice: true says so beside the
  // switch). Without any voice on the device the round does this by itself, says so, and counts. Redrawn in place when
  // the voice arrives or goes (Speech.voiceSlot), which also unticks it.
  const quietSwitch = (state, practice) => Speech.voiceSlot(
    () => (state.quiet = false, h("div.bquiet", h("label", { dir: "auto" }, h("input", { type: "checkbox", id: "basics-quiet", onchange: (e) => { state.quiet = e.target.checked; } }), " ", t("I can't listen right now: show listening questions as reading")),
      practice ? h("p.muted.bpractice", { dir: "auto" }, t("Practice round: this step is passed with listening on.")) : null)),
    () => (state.quiet = false, h("p.muted.bquiet", { dir: "auto" }, t("This device has no voice, so listening questions are shown as reading."))));
  function basicsMix() {
    const host = h("div.block-body"), state = { quiet: false };
    const intro = () => { live = null; state.quiet = false; clear(host).append(B().passedSteps().length < B().MIXMIN
      ? h("p.lead", { dir: "auto" }, t("Mixed practice opens when you have passed two steps."))
      : h("div.intro", h("p.lead", { dir: "auto" }, t("Ten questions from the steps you have passed. It brings back what you missed; it does not change a step's result.")), quietSwitch(state),
        h("button.btn.primary.big", { type: "button", onclick: start }, t("Start"), icon("next")))); };
    const result = (res) => {
      live = null;
      clear(host).append(h("div.result", h("div.eyebrow", t("Mixed practice")),
        h("div.score", { dir: "ltr" }, h("span.it", res.pct == null ? "–" : String(res.pct)), res.pct == null ? null : h("small", "%")),
        h("p.muted", t("{r} of {n} right on the first try", { r: res.right, n: res.total }), " · ", h("span", { dir: "ltr" }, "+" + res.xp + " XP")),
        h("div.row.wrap.after", h("button.btn.primary", { type: "button", onclick: start }, t("Another mixed round")), link("basics", ".btn.ghost", t("All topics")))));
    };
    const start = () => { live = I.run(host, B().mixed(10, { quiet: state.quiet }), { quiet: true, retry: true, onExit: intro, onFinish: result }); };
    intro();
    return h("div.block-page", link("basics", ".back", icon("back"), h("span.it", "Le basi")),
      h("header.block-head", h("div.eyebrow", t("Basics")), h("h1", { dir: "auto" }, t("Mixed practice"))), host);
  }
  function basicsView(topic, n) {
    if (topic === "mix") return basicsMix();
    const tp = B().topics().find((x) => x.id === topic);
    if (!tp) return h("div.block-page", link("path", ".back", icon("back"), t("Course")),
      h("header.block-head", h("div.eyebrow", t("Basics")), h("h1.it", "Le basi"),
        h("p.lead", { dir: "auto" }, t("Each step is a short round of questions, from recognising to writing. You pass a step at 80%; what you miss comes back next time."))), basicsCards(), basicsMixCard());
    const id = n && tp.steps[Number(n) - 1];
    if (!id) {
      const next = tp.steps.find((x) => !B().passed(x));
      return h("div.block-page", link("basics", ".back", icon("back"), h("span.it", "Le basi")),
        h("header.block-head", h("div.eyebrow", t("Basics")), h("h1.it", tp.it), h("p.lead", { dir: "auto" }, tp.sub ? tp.sub() : "")),
        h("ol.units.steps", tp.steps.map((s, k) => {
          const b = B().best(s), ok = B().passed(s);
          return h("li", link(stepHash(s), ".unit" + (ok ? ".done" : b != null ? ".going" : "") + (s === next ? ".current" : ""),
            h("span.wk", B().DECKS[s].level + " · " + t("Step {n}", { n: k + 1 }) + (s === next ? " · " + t("Up next") : "")),
            h("span.it.ut", B().TITLE[s]), h("span.us", { dir: "auto" }, B().name(s)),
            h("span.us", { dir: "auto" }, ok ? t("Passed. Best: {p}%", { p: b }) : b != null ? t("Best: {p}%", { p: b }) : ""), ok ? h("span.tick", { title: t("Passed") }, icon("check")) : null));
        })));
    }
    const host = h("div.block-body"), k = tp.steps.indexOf(id), nx = tp.steps[k + 1], state = { quiet: false };
    const row = (x) => { const c = B().card(x, id); return h("li", B().isFace(x) ? B().faceOf(x) : null, h("span.bdig", { dir: c.ltr ? "ltr" : "auto" }, c.label), h("span.it", c.it), sayBtn([{ text: c.say, g: c.g }], { name: c.it }), c.more ? h("span.it.bmore", c.more) : null); };
    // n1 and n2: every number, a small list per ten (B().grid)
    const groups = B().grid(id);
    const card = () => { live = null; clear(host).append(
      h("section.gram.bcard", h("h3", { dir: "auto" }, t("How it works")), I.md(B().rules(id).join("\n\n")),
        groups ? h("div.bgrid", groups.map((g) => h("ul.bex.bten", g.map(row)))) : h("ul.bex", B().examples(id).map(row))),
      h("div.intro", B().roundNote(id) ? h("p.muted.bnote", { dir: "auto" }, B().roundNote(id)) : null, h("p.lead", { dir: "auto" }, t("Score 80% or more to pass this step. What you missed comes back next time.")), quietSwitch(state, B().listens(id)),
        h("button.btn.primary.big", { type: "button", onclick: start }, t("Start"), icon("next")))); };
    const result = (res, practice) => {
      live = null;
      // ok: this round passed; kept: passed before (a weak replay does not undo it); practice: played without listening
      const ok = !practice && res.pct != null && res.pct >= B().PASS, b = B().best(id), kept = !practice && !ok && B().passed(id), on = ok || kept || (practice && B().passed(id));
      clear(host).append(h("div.result", h("div.eyebrow", h("span.it", { dir: "ltr" }, B().TITLE[id])),
        h("div.score", { dir: "ltr" }, h("span.it", res.pct == null ? "–" : String(res.pct)), res.pct == null ? null : h("small", "%")),
        h("p.lead", { dir: "auto" }, practice ? t("Practice round: this step is passed with listening on.") : ok ? t("Step passed.") : kept ? t("This step stays passed. Your best: {p}%", { p: b }) : t("Not passed yet. You need 80% on the first try.")),
        h("p.muted", t("{r} of {n} right on the first try", { r: res.right, n: res.total }), " · ", h("span", { dir: "ltr" }, "+" + res.xp + " XP"), b != null && !kept ? " · " + t("Best: {p}%", { p: b }) : null),
        h("div.row.wrap.after", on ? link(nx ? stepHash(nx) : "basics", ".btn.primary", nx ? t("Next step") : t("All topics"), icon("next")) : null,
          h("button.btn" + (on ? ".ghost" : ".primary"), { type: "button", onclick: start }, t("Try this round again")),
          link("basics-" + tp.id, ".btn.ghost", t("All steps")))));
    };
    // a round without listening in a step that has listening questions, on a device that can speak, is practice only
    const start = () => {
      const practice = state.quiet && Speech.canSpeak() && B().listens(id);
      live = I.run(host, B().round(id, { quiet: state.quiet }), { quiet: true, retry: true, onExit: card, onFinish: (res) => { if (!practice) B().finish(id, res.pct); result(res, practice); } });
    };
    card();
    return h("div.block-page", link("basics-" + tp.id, ".back", icon("back"), h("span.it", tp.it)),
      h("header.block-head", h("div.eyebrow", t("Basics") + " · " + B().DECKS[id].level + " · " + t("Step {n}", { n: k + 1 })), h("h1.it", B().TITLE[id]), h("p.lead", { dir: "auto" }, B().name(id))), host);
  }

  /* ---------- router ---------- */
  function render() {
    stopLive(); calm(); render.lang = I.lang(); // before building: building may save, which must not re-enter
    AI.leave(); // tutor calls of the screen being replaced stop (and stop costing)
    const hash = (location.hash || "").replace(/^#/, "");
    let m, view, active = "path";
    if ((m = hash.match(/^(a1|a2|b1|b2)-(\d\d)(?:-([a-z0-9]+))?$/)) && I.unitById(m[1] + "-" + m[2])) {
      const u = I.unitById(m[1] + "-" + m[2]);
      view = m[3] && BLOCKS[m[3]] && has(u, m[3]) ? blockView(u, m[3]) : unitView(u);
    } else if ((m = hash.match(/^esame-(a1|a2|b1|b2)$/)) && I.levels[m[1].toUpperCase()]) view = examView(m[1].toUpperCase());
    else if ((m = hash.match(/^basics(?:-(alphabet|numbers|countries|days|dates|time|mix)(?:-(\d))?)?$/))) view = basicsView(m[1] === "mix" && m[2] ? null : m[1], m[2]); // #basics-mix-1: the Basics home
    else if (hash === "review") { view = reviewView(); active = hash; }
    else if (hash === "tutor") { view = tutorView(); active = hash; }
    else if (hash === "listen") { view = listenView(); active = hash; }
    else if (hash === "speak") { view = speakView(); active = hash; }
    else if (hash === "options") { view = optionsView(); active = hash; }
    else if (hash === "people" && Account.admin) { view = peopleView(); active = "options"; }
    else if (hash === "access" && Account.admin) { view = accessView(); active = "options"; }
    else view = home();
    header(active);
    clear(main()).append(view);
    main().dataset.view = active;
    if (render.last !== hash) window.scrollTo(0, 0);
    render.last = hash; render.n = (render.n || 0) + 1;
  }
  // A move between screens: the moment a pending version of the course is taken (the screen is replaced anyway).
  // If the reload does not happen (offline, mid-deploy, session ended), the new screen is drawn as usual.
  async function onHash() {
    if (Account.me && !leaving && Refresh.due()) {
      const n = render.n;
      stopLive(); clear(main()).append(h("p.muted", t("Updating the course…")));
      if (await Refresh.go("move", () => render.n === n)) return; // the address already names the new screen
      if (render.n !== n) return; // something else drew the screen meanwhile
    }
    render(); Refresh.check();
  }
  let lastCloud = "", lastWho = "";
  function start() {
    I.applyLanguage();
    I.boot();
    previewBar();
    Refresh.safe = idle;
    window.addEventListener("hashchange", onHash);
    Store.onChange(() => {
      const hash = (location.hash || "").replace(/^#/, "");
      header(document.getElementById("main").dataset.view || "path");
      if (render.lang && I.lang() !== render.lang && !unsaved()) return render(); // the saved language arrived from another device
      // Progress arriving from another device: refresh the course overview if that is what is on screen.
      if (Store.cloud !== lastCloud) { lastCloud = Store.cloud; if (hash === "" || hash === "path") render(); }
      const who = Account.me ? Account.me.email + Account.me.role : "";
      if (who !== lastWho) { lastWho = who; if (hash === "options" || hash === "people" || hash === "access") render(); }
    });
    render();
    const y = Refresh.back(); if (y) window.scrollTo(0, y); // reloaded while hidden: back where the learner was
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
