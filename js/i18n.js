/* Language packs: every English string in the interface and the lessons can be replaced by another
   explanation language (Russian, Hebrew, ...) without touching the course itself.
   A pack is one file that calls ITALIANO.addLanguage({...}); see LANGUAGE-PACKS.md. */
(function () {
  "use strict";
  const I = window.ITALIANO;
  const packs = { en: { code: "en", name: "English", english: "English", dir: "ltr", ui: {}, units: {}, levels: {} } };
  // Languages the tutor can explain in even before a pack exists for them.
  const tutorLangs = { en: ["English", "English"], ru: ["Русский", "Russian"], he: ["עברית", "Hebrew"] };
  const cache = {};

  I.addLanguage = function (pack) {
    packs[pack.code] = Object.assign({ dir: "ltr", ui: {}, units: {}, levels: {} }, pack);
    tutorLangs[pack.code] = [pack.name, pack.english || pack.name];
  };
  I.languages = () => Object.values(packs);
  I.tutorLanguages = () => Object.keys(tutorLangs).map((c) => ({ code: c, name: tutorLangs[c][0] }));
  I.lang = () => (packs[I.Store.s.prefs.lang] ? I.Store.s.prefs.lang : "en");
  I.pack = () => packs[I.lang()];
  // The language the tutor writes explanations and feedback in.
  I.explainIn = () => (tutorLangs[I.Store.s.prefs.explain] || tutorLangs[I.lang()] || tutorLangs.en)[1];
  I.explainCode = () => (tutorLangs[I.Store.s.prefs.explain] ? I.Store.s.prefs.explain : I.lang());

  // t("Week {n} of {m}", {n: 3, m: 12}) : the English text is the key.
  I.t = function (s, vars) {
    let out = or(I.pack().ui[s], s);
    for (const k in vars || {}) out = out.split("{" + k + "}").join(vars[k]);
    return out;
  };

  const or = (a, b) => (a == null || a === "" || /^EN: /.test(a) ? b : a);
  // A unit with its English replaced by the active pack wherever the pack has a translation.
  I.loc = function (unit) {
    const code = I.lang();
    if (code === "en") return unit;
    const key = code + ":" + unit.id;
    if (cache[key]) return cache[key];
    const p = packs[code].units[unit.id] || {};
    const u = JSON.parse(JSON.stringify(unit));
    u.subtitle = or(p.subtitle, u.subtitle);
    u.goals = u.goals.map((g, i) => or((p.goals || [])[i], g));
    u.vocab.forEach((v, i) => { const t = (p.vocab || [])[i] || []; v[1] = or(t[0], v[1]); v[3] = or(t[1], v[3]); });
    u.grammar.forEach((g, i) => {
      const t = (p.grammar || [])[i] || {};
      g.h = or(t.h, g.h); g.body = or(t.body, g.body); if (t.table) g.table = g.table.map((r, ri) => { const k = I.cellKinds(g, ri); return r.map((c, j) => (k[j] === "e" || k[j] === "m" ? or((t.table[ri] || [])[j], c) : c)); });
      g.examples.forEach((e, j) => { e[1] = or((t.examples || [])[j], e[1]); });
    });
    u.phrases.forEach((ph, i) => { ph[1] = or((p.phrases || [])[i], ph[1]); });
    const qs = (list, tl) => (list || []).forEach((q, i) => { const t = (tl || [])[i] || {}; q.q = or(t.q, q.q); if (t.options) q.options = q.options.map((o, j) => or(t.options[j], o)); });
    const pd = p.dialogue || {};
    u.dialogue.setting = or(pd.setting, u.dialogue.setting);
    u.dialogue.lines.forEach((l, i) => { l[2] = or((pd.lines || [])[i], l[2]); });
    qs(u.dialogue.questions, pd.questions);
    u.drills.forEach((d, i) => { d.en = or((p.drills || [])[i], d.en); });
    // true or false: the statement's translation (the reading's below); tasks: a sort's ask and bins, a passage's or a transformation's en, the
    // meanings of a "signs" match (all by position, like everything else)
    if (u.dialogue.tf) u.dialogue.tf.forEach((x, i) => { x[2] = or((pd.tf || [])[i], x[2]); });
    (u.tasks || []).forEach((k, i) => {
      const t = (p.tasks || [])[i] || {};
      if (k.t === "sort") { k.ask = or(t.ask, k.ask); if (!k.binsIt) k.bins = k.bins.map((b, j) => or((t.bins || [])[j], b)); }
      if (k.t === "passage" || k.t === "transform") k.en = or(t.en, k.en);
      if (k.t === "match" && k.kind === "signs") k.pairs.forEach((pr, j) => { pr[1] = or((t.right || [])[j], pr[1]); });
    });
    u.roleplay.scenario = or((p.roleplay || {}).scenario, u.roleplay.scenario);
    u.culture = or(p.culture, u.culture);
    if (u.reading) { const t = p.reading || {}; if (u.reading.en) u.reading.en = or(t.en, u.reading.en); qs(u.reading.questions, t.questions); }
    if (u.reading && u.reading.tf) u.reading.tf.forEach((x, i) => { x[2] = or(((p.reading || {}).tf || [])[i], x[2]); });
    if (u.writing) u.writing.prompt = or((p.writing || {}).prompt, u.writing.prompt);
    if (u.speaking) { const t = p.speaking || {}; u.speaking.prompt = or(t.prompt, u.speaking.prompt); u.speaking.points = u.speaking.points.map((x, i) => or((t.points || [])[i], x)); }
    return (cache[key] = u);
  };
  I.levelBlurb = (L) => or((I.pack().levels[L] || {}).blurb, I.levels[L].blurb);
  I.applyLanguage = function () {
    const p = I.pack();
    document.documentElement.lang = p.code;
    document.documentElement.dir = p.dir;
  };
})();
