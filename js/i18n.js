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

  // A staged level (the admins' preview, js/core.js) has no translations yet: a pack's entries for its unit ids belong to the
  // published level, so it is shown in English.
  const staged = (L) => !!(I.levels[L] && I.levels[L].next);
  const or = (a, b) => (a == null || a === "" || /^EN: /.test(a) ? b : a);
  // A unit with its English replaced by the active pack wherever the pack has a translation.
  I.loc = function (unit) {
    const code = I.lang();
    if (code === "en" || staged(I.levelOf(unit))) return unit;
    const key = code + ":" + unit.id;
    if (cache[key]) return cache[key];
    const p = packs[code].units[unit.id] || {};
    const u = JSON.parse(JSON.stringify(unit));
    u.subtitle = or(p.subtitle, u.subtitle);
    u.goals = u.goals.map((g, i) => or((p.goals || [])[i], g));
    u.vocab.forEach((v, i) => { const t = (p.vocab || [])[i] || []; v[1] = or(t[0], v[1]); v[3] = or(t[1], v[3]); });
    (u.fields || []).forEach((f, i) => { f.en = or((p.fields || [])[i], f.en); }); // the vocabulary's fields: their English names
    u.grammar.forEach((g, i) => {
      const t = (p.grammar || [])[i] || {};
      g.h = or(t.h, g.h); g.body = or(t.body, g.body); if (t.table) g.table = g.table.map((r, ri) => { const k = I.cellKinds(g, ri); return r.map((c, j) => (k[j] === "e" || k[j] === "m" ? or((t.table[ri] || [])[j], c) : c)); });
      g.examples.forEach((e, j) => { e[1] = or((t.examples || [])[j], e[1]); });
    });
    u.phrases.forEach((ph, i) => { ph[1] = or((p.phrases || [])[i], ph[1]); });
    // questions: in the interface language (q and options translated), or in Italian (`qlang: "it"`), when only the
    // English gloss shown after the answer (en) is translated
    const qs = (list, tl) => (list || []).forEach((q, i) => { const t = (tl || [])[i] || {}; if (q.en != null) { q.en = or(t.en, q.en); return; } q.q = or(t.q, q.q); if (t.options) q.options = q.options.map((o, j) => or(t.options[j], o)); });
    const tfs = (list, tl) => (list || []).forEach((x, i) => { x[2] = or((tl || [])[i], x[2]); });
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
    if (u.writing2 && u.writing2.prompt) u.writing2.prompt = or((p.writing2 || {}).prompt, u.writing2.prompt);
    if (u.speaking) { const t = p.speaking || {}; u.speaking.prompt = or(t.prompt, u.speaking.prompt); u.speaking.points = u.speaking.points.map((x, i) => or((t.points || [])[i], x)); }
    // In pratica (tools/SCHEMA.md): the transaction's setting, line translations, useful phrases' functions and
    // translations, true/false; each realia's and monologue's translation, true/false and questions
    if (u.pratica) {
      const t = p.pratica || {};
      u.pratica.setting = or(t.setting, u.pratica.setting);
      u.pratica.lines.forEach((l, i) => { l[2] = or((t.lines || [])[i], l[2]); });
      (u.pratica.phrases || []).forEach((x, i) => { const y = (t.phrases || [])[i] || []; x[0] = or(y[0], x[0]); x[2] = or(y[1], x[2]); });
      tfs(u.pratica.tf, t.tf);
    }
    ["realia", "listen"].forEach((k) => (u[k] || []).forEach((x, i) => { const t = (p[k] || [])[i] || {}; if (x.en != null) x.en = or(t.en, x.en); tfs(x.tf, t.tf); qs(x.questions, t.questions);
      (x.routes || []).forEach((r, j) => { r[1] = or((t.routes || [])[j], r[1]); }); })); // a map's routes: their English
    return (cache[key] = u);
  };
  // A level's own mock-exam tasks (`exam` on the level, tools/SCHEMA.md) in the interface language, or null.
  I.levelExam = function (L) {
    const ex = I.levels[L] && I.levels[L].exam;
    if (!ex) return null;
    const code = I.lang(), key = code + ":exam:" + L;
    if (code === "en" || staged(L)) return ex;
    if (cache[key]) return cache[key];
    const t = ((packs[code].levels || {})[L] || {}).exam || {}, x = JSON.parse(JSON.stringify(ex));
    (x.writing || []).forEach((w, i) => { w.prompt = or(((t.writing || [])[i] || {}).prompt, w.prompt); });
    (x.forms || []).forEach((f, i) => { if (f.en != null) f.en = or(((t.forms || [])[i] || {}).en, f.en); });
    (x.speaking || []).forEach((s, i) => { const y = (t.speaking || [])[i] || {}; s.prompt = or(y.prompt, s.prompt); s.points = (s.points || []).map((pt, j) => or((y.points || [])[j], pt)); });
    (x.questions || []).forEach((q, i) => { q[1] = or((t.questions || [])[i], q[1]); });
    return (cache[key] = x);
  };
  I.levelBlurb = (L) => (staged(L) ? I.levels[L].blurb : or((I.pack().levels[L] || {}).blurb, I.levels[L].blurb));
  I.applyLanguage = function () {
    const p = I.pack();
    document.documentElement.lang = p.code;
    document.documentElement.dir = p.dir;
  };
})();
