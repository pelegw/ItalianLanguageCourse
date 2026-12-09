/* Programmatic format checks per kind: what the app's own code needs from a reply, and the limits the prompt sets.
   check(kind, raw, c, parseReply) -> { ok, fails: [string], parsed } where c is the case (level, lang).
   parseReply is the app's own function, taken from the captured git snapshot by the caller. */
"use strict";

const HE = /[֐-׿]/g, RU = /[Ѐ-ӿ]/g, LETTER = /\p{L}/gu;
const count = (s, re) => (String(s).match(re) || []).length;
// Is this text written in the learner's explanation language? Italian words inside are allowed, so for Hebrew and
// Russian a third of the letters in that script is enough. English cannot be told from Italian by script, so only
// the absence of Hebrew and Cyrillic is checked.
function inLang(s, lang) {
  s = String(s || ""); const letters = count(s, LETTER);
  if (!letters) return false;
  if (lang === "he") return count(s, HE) / letters >= 0.3;
  if (lang === "ru") return count(s, RU) / letters >= 0.3;
  return count(s, HE) + count(s, RU) === 0;
}
const italianOnly = (s) => !!String(s || "").trim() && count(s, HE) + count(s, RU) === 0;
const words = (s) => String(s || "").replace(/\*\*/g, "").trim().split(/\s+/).filter(Boolean).length;
const sentences = (s) => String(s || "").split(/[.!?…]+/).filter((x) => /\p{L}/u.test(x)).length;

function parseJson(raw) {
  const t = String(raw || "").trim();
  try { return { value: JSON.parse(t), strict: true }; } catch {}
  const m = t.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/);
  if (m) { try { return { value: JSON.parse(m[1]), strict: false }; } catch {} }
  return null;
}
const STORY_LEN = { A1: [5, 6], A2: [7, 8], B1: [9, 10], B2: [10, 12] };

function check(kind, raw, c, parseReply) {
  const fails = [], f = (cond, msg) => { if (!cond) fails.push(msg); };
  raw = String(raw || "");
  if (!raw.trim()) return { ok: false, fails: ["empty reply"], parsed: null };
  let parsed = null;
  if (kind === "chat") {
    parsed = parseReply(raw);
    f(raw.search(/\n\s*-{3,}/) >= 0, "no '---' separator (the app would show the whole reply as the turn and 'No mistakes')");
    f(/^FIX:/m.test(raw), "no FIX: line (the app would show 'No mistakes')");
    f(/^EN:/m.test(raw), "no EN: line");
    f(!!parsed.it, "empty Italian turn");
    f(italianOnly(parsed.it), "Italian turn contains Hebrew or Cyrillic");
    f(sentences(parsed.it) <= 3, "Italian turn longer than the 1-2 sentences asked (" + sentences(parsed.it) + ")");
    f(inLang(parsed.en, c.lang), "EN: translation is not in the learner's language");
    f(!parsed.note || inLang(parsed.note, c.lang), "NOTE: is not in the learner's language");
  } else if (kind === "explain" || kind === "more" || kind === "ask") {
    parsed = raw;
    const max = { explain: 50, more: 180, ask: 170 }[kind];
    f(words(raw) <= max, `longer than the ${max} words asked (${words(raw)})`);
    f(inLang(raw, c.lang), "not written in the learner's language");
    if (kind === "explain") f(!/\*\*|^#|^\s*[-*] /m.test(raw), "markdown in a plain-text answer");
    else { f(!/^#/m.test(raw), "has headings"); f(!/^\s*\|.*\|/m.test(raw), "has a table"); f(/\*\*[^*]+\*\*/.test(raw), "Italian not marked with **"); }
  } else {
    const j = parseJson(raw);
    if (!j) return { ok: false, fails: ["not JSON"], parsed: null };
    parsed = j.value;
    f(j.strict, "JSON wrapped in a code fence (the app would still fail to parse it with a schema-less parser)");
    if (kind === "hint") {
      const list = Array.isArray(parsed) ? parsed : parsed && parsed.replies;
      f(Array.isArray(list), "no list of replies");
      if (Array.isArray(list)) {
        f(list.length >= 2, "fewer than 2 replies");
        list.slice(0, 2).forEach((r, i) => {
          f(r && typeof r.it === "string" && typeof r.tr === "string", `reply ${i + 1} lacks it/tr`);
          if (r) { f(italianOnly(r.it), `reply ${i + 1}: 'it' not Italian`); f(inLang(r.tr, c.lang), `reply ${i + 1}: 'tr' not in the learner's language`); }
        });
      }
    } else if (kind === "feedback") {
      const o = parsed || {};
      f(Number.isInteger(o.score) && o.score >= 0 && o.score <= 20, "score is not an integer 0-20");
      f(typeof o.corrected === "string" && italianOnly(o.corrected), "corrected text missing or not Italian");
      f(typeof o.strengths === "string" && inLang(o.strengths, c.lang), "strengths missing or not in the learner's language");
      f(Array.isArray(o.fixes) && o.fixes.every((x) => typeof x === "string"), "fixes is not a list of strings");
      if (Array.isArray(o.fixes)) { f(o.fixes.length <= 4, "more than 4 fixes"); f(o.fixes.every((x) => inLang(x, c.lang)), "a fix is not in the learner's language"); }
    } else if (kind === "story") {
      const o = parsed || {}, [lo, hi] = STORY_LEN[c.level];
      f(typeof o.title === "string" && !!o.title, "no title");
      const ss = Array.isArray(o.sentences) ? o.sentences : [];
      f(ss.length >= lo && ss.length <= hi, `${ss.length} sentences, asked ${lo}-${hi}`);
      f(ss.every((s) => s && italianOnly(s.it) && inLang(s.tr, c.lang)), "a sentence lacks Italian 'it' or a translation in the learner's language");
      const qs = Array.isArray(o.questions) ? o.questions : [];
      f(qs.length === 4, `${qs.length} questions, asked exactly 4`);
      const qLang = c.level[0] === "A" ? (s) => inLang(s, c.lang) : italianOnly;
      qs.forEach((q, i) => {
        f(q && Array.isArray(q.options) && q.options.length === 3, `question ${i + 1} does not have 3 options`);
        f(q && Number.isInteger(q.a) && q.a >= 0 && q.a < ((q.options || []).length), `question ${i + 1}: 'a' is not a valid option index`);
        f(q && qLang(q.q), `question ${i + 1} not written in ${c.level[0] === "A" ? "the learner's language" : "Italian"}`);
      });
      f(qs.length < 2 || new Set(qs.map((q) => q && q.a)).size > 1, "every answer key is the same index (the prompt asks for varied)");
    }
  }
  return { ok: !fails.length, fails, parsed };
}

module.exports = { check, inLang, words, parseJson };
