/* Basics ("Le basi"): numbers, days, months and dates, clock times. Every exercise is made by rule from the generators
   here, so they must never teach a wrong form ("ventiuno", "sono l'una", "il otto marzo"). The decks ("steps") are
   frozen lists: saved progress points at an item by its index, so to change a deck add a new step id instead. */
(function () {
  "use strict";
  const I = window.ITALIANO;

  /* ---------- generators (pure; RangeError outside their domain; NFC, plain apostrophe) ---------- */
  const U = ["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci", "undici", "dodici",
    "tredici", "quattordici", "quindici", "sedici", "diciassette", "diciotto", "diciannove"];
  const T = ["", "", "venti", "trenta", "quaranta", "cinquanta", "sessanta", "settanta", "ottanta", "novanta"];
  const DAYS = ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"];
  const MONTHS = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  const LEN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];   // a leap year
  const BIG = new Map([[1e6, "un milione"], [2e6, "due milioni"], [5e6, "cinque milioni"], [1e7, "dieci milioni"], [1e9, "un miliardo"]]);
  const int = (x, lo, hi) => typeof x === "number" && Number.isInteger(x) && x >= lo && x <= hi;
  const need = (ok, what) => { if (!ok) throw new RangeError("Basics: " + what); };

  // 0–99: tens + unit in one word; the tens lose their last vowel before "uno" and "otto"
  const two = (n) => {
    if (n < 20) return U[n];
    const t = T[Math.floor(n / 10)], u = n % 10;
    return !u ? t : u === 1 || u === 8 ? t.slice(0, -1) + U[u] : t + U[u];
  };
  // does a three-digit group have the other "cento" spelling (…01, …08, …80–89)?
  const choice = (n) => { const r = n % 100; return n >= 100 && (r === 1 || r === 8 || (r >= 80 && r <= 89)); };
  // 0–999; "cento" loses its o only before 80–89 (centottanta), keeps it before uno and otto (centouno, centootto);
  // flip gives the other spelling where there is one (centoottanta, centuno, centotto)
  const three = (n, flip) => {
    const h = Math.floor(n / 100), r = n % 100;
    if (!h) return two(r);
    const c = h === 1 ? "cento" : U[h] + "cento";
    if (!r) return c;
    const cut = (r >= 80 && r <= 89) !== !!(flip && choice(n));
    return (cut ? c.slice(0, -1) : c) + two(r);
  };
  // cut: a thousands group ending in "uno" drops its o (ventunmila beside ventunomila)
  const words = (n, fk, fr, cut) => {
    const k = Math.floor(n / 1000), r = n % 1000;
    let s = !k ? "" : k === 1 ? "mille" : three(k, fk).replace(cut ? /uno$/ : /$^/, "un") + "mila";
    if (!k || r) s += three(r, fr);
    return n % 10 === 3 && n % 100 !== 13 && n > 3 ? s.slice(0, -1) + "é" : s;   // ventitré, centotré, duemilatré
  };
  const isNum = (n) => int(n, 0, 999999) || (typeof n === "number" && BIG.has(n));
  function num(n) {
    need(isNum(n), "no Italian number for " + String(n));
    return BIG.has(n) ? BIG.get(n) : words(n, false, false);
  }
  // the same number with the other "cento" spelling in one or both three-digit groups, and with "-un-mila" for a
  // thousands group ending in "uno" ([] when there is none)
  function numAlt(n) {
    need(isNum(n), "no Italian number for " + String(n));
    if (BIG.has(n)) return [];
    const c = words(n, false, false), all = [];
    for (const cut of [false, true]) for (const fk of [false, true]) for (const fr of [false, true]) all.push(words(n, fk, fr, cut));
    return [...new Set(all)].filter((x) => x !== c);
  }
  // the spoken "e" after a round hundred or thousand: cento e uno, mille e uno, duemila e venti, mille e cento
  const spokenE = (n) => {
    if (!int(n, 101, 999999)) return [];
    const k = Math.floor(n / 1000), r = n % 1000, h = Math.floor(r / 100), r2 = n % 100, out = [];
    if (k && r && (r < 100 || !r2)) out.push(words(k * 1000, false, false) + " e " + num(r));
    if (!k && h && r2 && r2 <= 10) out.push(three(h * 100) + " e " + num(r2));
    return out;
  };

  // prices: e 1–999 euro, c 0–99 cents
  function euro(e, c) {
    need(int(e, 1, 999) && int(c, 0, 99), "no price " + e + "," + c);
    return (e === 1 ? "un" : num(e)) + " euro" + (c ? " e " + num(c) : "");
  }
  const lastUno = (w, n) => (n > 20 && n % 10 === 1 && /uno$/.test(w) ? [w.slice(0, -1)] : []);   // ventuno → ventun
  function euroAlt(e, c) {
    const canon = euro(e, c), ws = [num(e)].concat(numAlt(e));
    const heads = e === 1 ? ["un euro"] : ws.flatMap((w) => [w].concat(lastUno(w, e)).map((x) => x + " euro"));
    const cents = !c ? [""] : [" e " + num(c)].concat(c === 1 ? [" e un centesimo", " e un cent"] : [num(c)].concat(lastUno(num(c), c)).flatMap((x) => [" e " + x + " centesimi", " e " + x + " cent"]));
    if (c === 50) cents.push(" e mezzo");
    const all = heads.flatMap((x) => cents.map((y) => x + y));
    if (c) (e === 1 ? ["uno"] : ws).forEach((w) => { all.push(w + " e " + num(c)); if (c === 50) all.push(w + " e mezzo"); });   // due e cinquanta, uno e mezzo
    return [...new Set(all)].filter((x) => x !== canon);
  }

  // clock times on a 12-hour face
  const hourOf = (H) => (H === 1 ? "l'una" : "le " + num(H));
  const verbOf = (H) => (H === 1 ? "È" : "Sono");
  const MENO = [40, 45, 50, 55];
  function clock(h, m) {
    need(int(h, 1, 12) && int(m, 0, 59), "no clock time " + h + ":" + m);
    const meno = MENO.includes(m), H = meno ? h % 12 + 1 : h;
    const tail = !m ? "" : m === 15 ? " e un quarto" : m === 30 ? " e mezza" : meno ? " meno " + (m === 45 ? "un quarto" : num(60 - m)) : " e " + num(m);
    return verbOf(H) + " " + hourOf(H) + tail + ".";
  }
  const NOON = "È mezzogiorno.", MIDNIGHT = "È mezzanotte.";
  // every way to say an hour: [verb, words]
  const hourForms = (H) => [[verbOf(H), hourOf(H)]]
    .concat(H <= 11 ? [["Sono", "le " + num(H + 12)]] : [["È", "mezzogiorno"], ["È", "mezzanotte"]]);
  function clockAlt(h, m) {
    const canon = clock(h, m), next = h % 12 + 1, meno = MENO.includes(m);
    const tails = [meno ? [next, canon.slice(canon.indexOf(" meno "), -1)] : [h, canon.slice(hourForms(h)[0].join(" ").length, -1)]];
    if (m === 15) tails.push([h, " e quindici"], [h, " e quarto"]);
    if (m === 30) tails.push([h, " e mezzo"], [h, " e trenta"]);
    if (m === 0) tails.push([h, " in punto"]);
    if (m === 45) tails.push([h, " e quarantacinque"], [h, " e tre quarti"], [next, " meno quindici"], [next, " meno quarto"]);
    if (m === 40 || m === 50 || m === 55) tails.push([h, " e " + num(m)]);
    if (m === 35) tails.push([next, " meno venticinque"]);
    const all = [];
    for (const [H, tail] of tails) for (const [v, p] of hourForms(H)) all.push(v + " " + p + tail + ".", p + tail);
    // on the hour: "Sono le due precise", "È l'una precisa"
    if (m === 0) for (const [v, p] of hourForms(h)) if (/^l/.test(p)) { const w = p + (p === "l'una" ? " precisa" : " precise"); all.push(v + " " + w + ".", w); }
    return [...new Set(all)].filter((x) => x !== canon);
  }
  const specialAlt = (word) => [word, "È " + word + " in punto.", word + " in punto", "Sono le dodici.", "le dodici", "Sono le dodici in punto.", "le dodici in punto"];

  // timetable times: 24-hour, h 1–23 (hour 0 left out on purpose), no verb, no full stop
  function time24(h, m) {
    need(int(h, 1, 23) && int(m, 0, 59), "no timetable time " + h + ":" + m);
    return hourOf(h) + (m ? " e " + num(m) : "");
  }
  function time24Alt(h, m) {
    const canon = time24(h, m), p = hourOf(h);
    // with a verb, with "alle", without the article (diciotto e trenta), as announced (le ore diciotto e trenta)
    const heads = [p, (h === 1 ? "è " : "sono ") + p, h === 1 ? "all'una" : "alle " + num(h), h === 1 ? "una" : num(h)].concat(h > 1 ? ["le ore " + num(h), "ore " + num(h)] : []);
    const tails = !m ? ["", " in punto"] : [" e " + num(m)].concat(m === 15 ? [" e un quarto"] : m === 30 ? [" e mezza", " e mezzo"] : m === 5 ? [" e zero cinque"] : []);
    const all = heads.flatMap((x) => tails.map((y) => x + y));
    // noon by name: mezzogiorno, mezzogiorno e un quarto / e trenta / e mezza; and the quarter before noon or midnight
    if (h === 12) ["mezzogiorno", "è mezzogiorno"].forEach((x) => (!m ? ["", " in punto"] : [" e " + num(m)].concat(m === 15 ? [" e un quarto"] : m === 30 ? [" e mezza", " e mezzo"] : [])).forEach((y) => all.push(x + y)));
    if ((h === 11 || h === 23) && MENO.includes(m)) { const w = h === 11 ? "mezzogiorno" : "mezzanotte"; [w, "è " + w].forEach((x) => all.push(x + " meno " + (m === 45 ? "un quarto" : num(60 - m)))); }
    // the next hour "meno", in the same 24-hour clock: 08:45 le nove meno un quarto, 20:45 le ventuno meno un quarto
    // (12:45 also l'una meno un quarto); never the other half of the day (20:45 le nove meno un quarto stays wrong)
    if (h <= 22 && MENO.includes(m)) for (const H of h === 12 ? [13, 1] : [h + 1]) (m === 45 ? [" meno un quarto", " meno quarto", " meno quindici"] : [" meno " + num(60 - m)]).forEach((y) => all.push(hourOf(H) + y, (H === 1 ? "è " : "sono ") + hourOf(H) + y));
    return [...new Set(all)].filter((x) => x !== canon);
  }

  // dates: a real day of a leap year (d day, m month 1–12)
  const article = (d) => (d === 1 ? "il primo" : d === 8 || d === 11 ? "l'" + num(d) : "il " + num(d));
  function date(d, m) {
    need(int(m, 1, 12) && int(d, 1, LEN[m - 1]), "no date " + d + "/" + m);
    return article(d) + " " + MONTHS[m - 1];
  }
  const dateAlt = (d, m) => { date(d, m); const M = MONTHS[m - 1]; return [article(d) + " di " + M].concat(/^[aeiou]/.test(M) ? [article(d) + " d'" + M] : []); };
  // a date without its article (tre ottobre, primo maggio): right, with a note
  const bare = (d, m) => date(d, m).replace(/^il |^l'/, "");

  /* ---------- the alphabet: letter names, spelling (frozen tables: deck items point at them by index) ---------- */
  // [letter, its name]; j, k, w, x, y only in words from other languages
  const LETTERS = [["A", "a"], ["B", "bi"], ["C", "ci"], ["D", "di"], ["E", "e"], ["F", "effe"], ["G", "gi"], ["H", "acca"], ["I", "i"], ["J", "i lunga"],
    ["K", "cappa"], ["L", "elle"], ["M", "emme"], ["N", "enne"], ["O", "o"], ["P", "pi"], ["Q", "cu"], ["R", "erre"], ["S", "esse"], ["T", "ti"], ["U", "u"],
    ["V", "vu"], ["W", "doppia vu"], ["X", "ics"], ["Y", "ipsilon"], ["Z", "zeta"]];
  const FOREIGN = "JKWXY";
  // the other names people use (accepted when typed, never offered as a wrong option)
  const LETTER_ALT = { K: ["kappa"], V: ["vi"], W: ["vu doppia", "doppia vi", "doppio vu"], Y: ["ìpsilon", "i greca"] };
  const LNAME = Object.fromEntries(LETTERS);
  const letterIdx = (L) => LETTERS.findIndex((x) => x[0] === L);
  // the telephone alphabet: a city for each of the 21 letters (recognition only)
  const CITY = { A: "Ancona", B: "Bologna", C: "Como", D: "Domodossola", E: "Empoli", F: "Firenze", G: "Genova", H: "hotel", I: "Imola", L: "Livorno", M: "Milano",
    N: "Napoli", O: "Otranto", P: "Palermo", Q: "Quarto", R: "Roma", S: "Savona", T: "Torino", U: "Udine", V: "Venezia", Z: "Zara" };
  // names, surnames, words with the foreign letters, two surnames with a space or an apostrophe, e-mail addresses
  const SPELL = ["Marco", "Anna", "Luca", "Giulia", "Chiara", "Paolo", "Sofia", "Matteo", "Giorgio", "Francesca",
    "Rossi", "Russo", "Bianchi", "Ferrari", "Esposito", "Romano", "Colombo", "Ricci", "Gallo", "Conti", "Greco", "Bruno",
    "Jacopo", "Walter", "Kevin", "Yuri", "Max", "De Luca", "D'Amico",
    "anna.rossi@esempio.it", "marco-bianchi@esempio.it", "luca.conti@esempio.it", "giulia@esempio.it"];
  const SIGN = { ".": "punto", "@": "chiocciola", "-": "trattino", "'": "apostrofo", " ": "spazio" };
  const DOMAIN = "esempio.it", DOMAIN_SAID = "esempio punto it";   // an address's domain is said as words, not spelled
  // a word as units to say: { L letter or null, v: [the course's form, other accepted forms] }; a capital letter after
  // the first is "maiuscola" (D'Amico: di, apostrofo, a maiuscola, ...); for the first letter it is accepted, never asked
  function spellUnits(word) {
    const at = word.indexOf("@"), local = at < 0 ? word : word.slice(0, at), out = [];
    need(at < 0 || word.slice(at + 1) === DOMAIN, "no spelling for " + word);
    [...local].forEach((ch, k) => {
      const L = ch.toUpperCase();
      if (LNAME[L]) { const big = k > 0 && ch !== ch.toLowerCase(), v = [LNAME[L]].concat(LETTER_ALT[L] || []); out.push({ L, big, v: big ? v.map((s) => s + " maiuscola") : k === 0 && ch !== ch.toLowerCase() ? v.concat(v.map((s) => s + " maiuscola")) : v }); }
      else { need(SIGN[ch], "no spelling for " + ch); out.push({ L: null, v: [SIGN[ch]] }); }
    });
    if (at >= 0) out.push({ L: null, v: ["chiocciola"] }, { L: null, v: [DOMAIN_SAID] });
    return out;
  }
  const spelled = (word) => spellUnits(word).map((u) => u.v[0]).join(", ");
  // "erre come Roma, o come Otranto, ...": only for plain words of the 21 letters
  const comeOf = (word) => (/^[a-z]+$/i.test(word) && ![...word.toUpperCase()].some((L) => FOREIGN.includes(L)) ? [...word.toUpperCase()].map((L) => LNAME[L] + " come " + CITY[L]).join(", ") : null);

  /* ---------- countries, nationalities, capitals, continents (from tools/content/specs/a1/basics-countries.json, with
     i Paesi Bassi added for "dei"); frozen: deck items point at rows by index ---------- */
  // [country with its article, nationality m, f, capital, continent (index in CONTINENTS; -1: in two, never asked), other nationality forms]
  const COUNTRIES = [
    ["l'Argentina", "argentino", "argentina", "Buenos Aires", 4], ["l'Australia", "australiano", "australiana", "Canberra", 5],
    ["l'Austria", "austriaco", "austriaca", "Vienna", 0], ["il Belgio", "belga", "belga", "Bruxelles", 0],
    ["il Brasile", "brasiliano", "brasiliana", "Brasilia", 4], ["il Canada", "canadese", "canadese", "Ottawa", 3],
    ["la Cina", "cinese", "cinese", "Pechino", 2], ["l'Egitto", "egiziano", "egiziana", "il Cairo", 1],
    ["la Francia", "francese", "francese", "Parigi", 0], ["la Germania", "tedesco", "tedesca", "Berlino", 0],
    ["il Giappone", "giapponese", "giapponese", "Tokyo", 2], ["la Grecia", "greco", "greca", "Atene", 0],
    ["l'India", "indiano", "indiana", "Nuova Delhi", 2], ["l'Inghilterra", "inglese", "inglese", "Londra", 0],
    ["l'Irlanda", "irlandese", "irlandese", "Dublino", 0], ["l'Italia", "italiano", "italiana", "Roma", 0],
    ["il Marocco", "marocchino", "marocchina", "Rabat", 1], ["il Messico", "messicano", "messicana", "Città del Messico", 3],
    ["il Perù", "peruviano", "peruviana", "Lima", 4], ["la Polonia", "polacco", "polacca", "Varsavia", 0],
    ["il Portogallo", "portoghese", "portoghese", "Lisbona", 0], ["la Russia", "russo", "russa", "Mosca", -1],
    ["la Spagna", "spagnolo", "spagnola", "Madrid", 0], ["gli Stati Uniti", "statunitense", "statunitense", "Washington", 3, ["americano", "americana"]],
    ["la Svezia", "svedese", "svedese", "Stoccolma", 0], ["la Svizzera", "svizzero", "svizzera", "Berna", 0],
    ["la Tunisia", "tunisino", "tunisina", "Tunisi", 1], ["la Turchia", "turco", "turca", "Ankara", -1],
    ["i Paesi Bassi", "olandese", "olandese", "Amsterdam", 0],
  ];
  // other right names for a country (typed), and for "of" + country in the capitals step
  const COUNTRY_ALT = { "i Paesi Bassi": ["l'Olanda"], "gli Stati Uniti": ["gli Stati Uniti d'America"] };
  const CAP_ALT = { Londra: ["del Regno Unito"], Amsterdam: ["dell'Olanda"], Washington: ["degli Stati Uniti d'America"] };
  const CONTINENTS = ["l'Europa", "l'Africa", "l'Asia", "il Nord America", "il Sud America", "l'Oceania"];
  const CONT_ALT = { "il Nord America": ["l'America del Nord"], "il Sud America": ["l'America del Sud"] };
  // di + the article, by rule
  const DI = { "la": "della", "il": "del", "l'": "dell'", "gli": "degli", "i": "dei" };
  const split = (s) => { const m = s.match(/^(il|la|gli|i) (.+)$|^(l')(.+)$/); need(m, "no article in " + s); return m[1] ? [m[1], m[2]] : [m[3], m[4]]; };
  const ofCountry = (s) => { const [a, n] = split(s); return DI[a] + (a === "l'" ? "" : " ") + n; };   // della Francia, dell'Italia
  const ofCity = (c) => (/^il /.test(c) ? "del " + c.slice(3) : "di " + c);   // di Berlino, del Cairo
  const upper = (s) => s[0].toUpperCase() + s.slice(1);

  /* ---------- items: one thing to say, with its display form ---------- */
  const pad = (x) => String(x).padStart(2, "0");
  const digits = (n, year) => (year || n < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."));
  const MAKE = {
    num: (n, year) => ({ kind: "num", n, year: !!year, text: num(n), show: digits(n, year) }),
    euro: (e, c) => ({ kind: "euro", e, c, text: euro(e, c), show: e + "," + pad(c) + " €" }),
    clock: (h, m) => ({ kind: "clock", h, m, text: clock(h, m), show: h + ":" + pad(m) }),
    noon: () => ({ kind: "noon", h: 12, m: 0, text: NOON, show: "12:00" }),
    midnight: () => ({ kind: "midnight", h: 0, m: 0, text: MIDNIGHT, show: "00:00" }),
    time24: (h, m) => ({ kind: "time24", h, m, text: time24(h, m), show: pad(h) + ":" + pad(m) }),
    date: (d, m) => ({ kind: "date", d, m, text: date(d, m), show: d + "/" + m, long: d + " " + MONTHS[m - 1] }),
    day: (i) => { need(int(i, 0, 6), "no day " + i); return { kind: "day", i, text: DAYS[i] }; },
    month: (i) => { need(int(i, 0, 11), "no month " + i); return { kind: "month", i, text: MONTHS[i], show: String(i + 1) }; },
    // a letter: its name is what is said, the letter what is shown
    letter: (i) => { need(int(i, 0, 25), "no letter " + i); return { kind: "letter", i, text: LETTERS[i][1], show: LETTERS[i][0] }; },
    // a word to spell: the word is typed or shown, never said; the spelling (and the city spelling) is said
    spell: (i) => { need(int(i, 0, SPELL.length - 1), "no word " + i); const w = SPELL[i]; return { kind: "spell", i, text: w, show: w, spelled: spelled(w), come: comeOf(w) }; },
    country: (i) => { need(int(i, 0, COUNTRIES.length - 1), "no country " + i); const c = COUNTRIES[i][0]; return { kind: "country", i, c: i, text: c, bare: split(c)[1] }; },
    // a nationality: i = 2 × country + (0 him, 1 her); shown in "Lui è di Berlino.", said as "Lui è di Berlino. È tedesco."
    nat: (i) => {
      need(int(i, 0, 2 * COUNTRIES.length - 1), "no nationality " + i);
      const c = i >> 1, f = i & 1, row = COUNTRIES[c], show = (f ? "Lei" : "Lui") + " è " + ofCity(row[3]) + ".";
      return { kind: "nat", i, c, f, text: row[1 + f], show, say: show + " È " + row[1 + f] + "." };
    },
    // a capital: what is chosen or typed is "della Francia"; said "Parigi è la capitale della Francia."
    cap: (i) => { need(int(i, 0, COUNTRIES.length - 1), "no capital " + i); const row = COUNTRIES[i], of = ofCountry(row[0]); return { kind: "cap", i, c: i, text: of, show: upper(row[3]), say: upper(row[3]) + " è la capitale " + of + "." }; },
    cont: (i) => { need(int(i, 0, 5), "no continent " + i); return { kind: "cont", i, text: CONTINENTS[i], bare: split(CONTINENTS[i])[1] }; },
  };
  const item = (kind, a, b) => { need(MAKE.hasOwnProperty(kind), "no item kind " + kind); return MAKE[kind](a, b); };
  const ALT = {
    num: (x) => numAlt(x.n).concat(spokenE(x.n)), euro: (x) => euroAlt(x.e, x.c), clock: (x) => clockAlt(x.h, x.m),
    noon: () => specialAlt("mezzogiorno"), midnight: () => specialAlt("mezzanotte"),
    time24: (x) => time24Alt(x.h, x.m), date: (x) => dateAlt(x.d, x.m), day: () => [], month: () => [],
    letter: (x) => LETTER_ALT[x.show] || [], spell: () => [], country: (x) => COUNTRY_ALT[x.text] || [], nat: (x) => (COUNTRIES[x.c][5] ? [COUNTRIES[x.c][5][x.f]] : []),
    cap: (x) => CAP_ALT[COUNTRIES[x.c][3]] || [], cont: (x) => CONT_ALT[x.text] || [],
  };
  const alts = (x) => ALT[x.kind](x);

  /* ---------- decks (steps): the index-to-item mapping is frozen once published ---------- */
  const DECKS = {};
  const deck = (id, topic, level, units, size, at) => { DECKS[id] = { id, topic, level, units, size, at }; };
  const N5 = (() => {
    const a = [];
    for (let x = 1000; x <= 9900; x += 100) a.push([x, false]);
    for (let y = 1900; y <= 2030; y++) if (y % 100) a.push([y, true]);   // 1900 and 2000 are already listed
    [1e4, 2e4, 5e4, 1e5, 5e5, 1e6, 2e6, 1e9].forEach((x) => a.push([x, false]));
    return a;
  })();
  const DATES = MONTHS.flatMap((_, m) => Array.from({ length: LEN[m] }, (__, d) => [d + 1, m + 1]));
  deck("n1", "numbers", "A1", ["a1-02", "a1-05"], 21, (i) => item("num", i));
  deck("n2", "numbers", "A1", ["a1-03"], 80, (i) => item("num", 21 + i));
  deck("n3", "numbers", "A1", ["a1-03"], 500, (i) => item("euro", 1 + Math.floor(i / 10), (i % 10) * 10));
  deck("n4", "numbers", "A1", ["a1-16", "a1-17"], 899, (i) => item("num", 101 + i));
  deck("n5", "numbers", "A1", ["a1-17"], N5.length, (i) => item("num", N5[i][0], N5[i][1]));
  deck("d1", "days", "A1", ["a1-08", "a1-09"], 7, (i) => item("day", i));
  deck("m1", "dates", "A1", ["a1-10", "a1-17"], 12, (i) => item("month", i));
  deck("m2", "dates", "A1", ["a1-17"], DATES.length, (i) => item("date", DATES[i][0], DATES[i][1]));
  deck("t1", "time", "A1", ["a1-09"], 13, (i) => (i < 11 ? item("clock", i + 1, 0) : item(i === 11 ? "noon" : "midnight")));
  deck("t2", "time", "A1", ["a1-09"], 36, (i) => item("clock", 1 + Math.floor(i / 3), [15, 30, 45][i % 3]));
  deck("t3", "time", "A1", ["a1-09"], 132, (i) => item("clock", 1 + Math.floor(i / 11), 5 * (1 + (i % 11))));
  deck("t4", "time", "A1", ["a1-13"], 276, (i) => item("time24", 1 + Math.floor(i / 12), 5 * (i % 12)));
  deck("l1", "alphabet", "A1", ["a1-01"], 26, (i) => item("letter", i));
  deck("l2", "alphabet", "A1", ["a1-01", "a1-05"], SPELL.length, (i) => item("spell", i));
  deck("c1", "countries", "A1", ["a1-02"], COUNTRIES.length, (i) => item("country", i));
  deck("c2", "countries", "A1", ["a1-02"], 2 * COUNTRIES.length, (i) => item("nat", i));
  deck("c3", "countries", "A1", ["a1-02"], COUNTRIES.length, (i) => item("cap", i));
  deck("c4", "countries", "A1", ["a1-02"], CONTINENTS.length, (i) => item("cont", i));
  const made = {};
  const items = (id) => {
    need(DECKS.hasOwnProperty(id), "no step " + id);
    return made[id] || (made[id] = Array.from({ length: DECKS[id].size }, (_, i) => Object.assign(DECKS[id].at(i), { step: id, idx: i })));
  };

  /* ---------- typed answers ---------- */
  // what the learner typed: "E' l'una" → "è l'una", "l' una" → "l'una"; an apostrophe typed for an accent at a word's end
  // ("ventitre'", "lunedi'") becomes the bare vowel, so it is graded as an accent slip
  const prep = (s) => I.norm(s).replace(/^e' /, "è ").replace(/([aeiou])'(?=\s|$|[.,;!?])/g, "$1").replace(/' +/g, "'");
  const formCache = new WeakMap();
  const forms = (x) => {
    let f = formCache.get(x);
    if (!f) formCache.set(x, (f = { c: I.norm(x.text), a: alts(x).map(I.norm) }));
    return f;
  };
  // the words a number is made of: every number word 0–999 and the parts cento, mila, mille (accents off). A number
  // written apart counts as "joined" only when every piece is one of these (venti tre, cento venti, due mila), never
  // an arbitrary cut (no ve, vent uno) and never a form that is right as two words (un milione, due euro).
  let PIECES = null;
  const pieces = () => {
    if (PIECES) return PIECES;
    const all = ["cento", "mila", "mille"];
    for (let n = 0; n < 1000; n++) all.push(num(n), ...numAlt(n), num(n * 1000), ...lastUno(num(n), n));   // ventun (ventun mila)
    for (let k = 1; k < 100; k++) for (let h = 1; h <= 9; h++) all.push(num(k * 1000 + h * 100));   // millenovecento, duemilacinquecento
    return (PIECES = new Set(all.map(I.strip)));
  };
  // the typed answer with every run of number pieces put together ("il venti tre dicembre" → "il ventitre dicembre"); null when there is none
  const together = (g) => {
    const P = pieces(), out = [];
    let run = [], merged = false;
    const flush = () => { if (run.length > 1) merged = true; if (run.length) out.push(run.join("")); run = []; };
    for (const w of I.strip(g).replace(/-/g, " ").split(/\s+/).filter(Boolean)) { if (P.has(w.replace(/[.,;!?]+$/, "")) && !/[.,;!?]$/.test(run[run.length - 1] || "")) run.push(w); else { flush(); out.push(w); } }
    flush();
    return merged ? out.join(" ") : null;
  };
  // "ok" the course's form; "alt" another right form; "accent" right letters, accents off; "joined" a number written
  // apart; "bare" a date without its article; "no". Strict on purpose: no one-letter tolerance, because that is exactly
  // where "ventiuno" hides.
  function check(x, given) {
    if (x.kind === "spell") return checkWord(x, given);
    const g = prep(given), f = forms(x), S = I.strip;
    if (!g) return "no";
    if (g === f.c) return "ok";
    if (f.a.includes(g)) return "alt";
    const sg = S(g);
    if (sg === S(f.c)) return "accent";
    if (f.a.some((a) => S(a) === sg)) return "alt";
    const jg = together(g);
    if (jg && [f.c].concat(f.a).some((a) => S(a) === jg)) return "joined";
    if (x.kind === "date") { const b = S(bare(x.d, x.m)); if (sg === b || jg === b) return "bare"; }
    if (x.bare && sg === S(I.norm(x.bare))) return "bare";   // a country or continent without its article
    return "no";
  }
  // a spelled word typed back: as written (an address keeps its dots, @ and hyphens), capitals and spaces around an
  // apostrophe aside; "ok" or "no"
  const wnorm = (s) => String(s == null ? "" : s).normalize("NFC").toLowerCase().replace(/[‘’`´]/g, "'").replace(/\s*'\s*/g, "'").replace(/\s+/g, " ").trim();
  const checkWord = (x, given) => (wnorm(given) && wnorm(given) === wnorm(x.text) ? "ok" : "no");
  // a word spelled out by its letters' names, typed: any separator (spaces, commas, hyphens, dots); "ok" the course's
  // names, "alt" other accepted names (vi, i greca, doppia vu ...) or "doppia esse" for two the same, "no"
  const toks = (s) => I.strip(String(s == null ? "" : s).normalize("NFC").toLowerCase()).split(/[\s,;:.\-–—\/·|]+/).filter(Boolean);
  function checkSpelling(x, given) {
    const W = toks(given), U = spellUnits(x.text).map((u) => Object.assign({}, u, { v: u.v.map(toks) }));
    if (!W.length) return "no";
    if (W.join(" ") === toks(x.spelled).join(" ")) return "ok";
    const at = (w, k) => w.every((s, j) => W[k + j] === s);
    const memo = new Map();
    const go = (u, k) => {
      if (u === U.length) return k === W.length;
      const key = u + "/" + k;
      if (memo.has(key)) return memo.get(key);
      let ok = U[u].v.some((w) => at(w, k) && go(u + 1, k + w.length));
      // two letters the same: "doppia esse" (not with maiuscola)
      if (!ok && U[u].L && U[u + 1] && U[u + 1].L === U[u].L && !U[u].big && !U[u + 1].big) ok = U[u].v.some((w) => W[k] === "doppia" && at(w, k + 1) && go(u + 2, k + 1 + w.length));
      memo.set(key, ok);
      return ok;
    };
    return go(0, 0) ? "alt" : "no";
  }
  // "type the digits": "ok" or "no"
  function checkDigits(x, given) {
    if (!["num", "euro", "clock", "noon", "midnight", "time24"].includes(x.kind)) return "no";
    const s = String(given == null ? "" : given).trim();
    let m;
    // whole numbers: digits, or groups of three after a dot or a space (10.000); a leading zero is fine ("07"), "1.0" is not
    if (x.kind === "num") return /^\d+$|^\d{1,3}([. ]\d{3})+$/.test(s) && s.replace(/[\s.]/g, "").replace(/^0+(?=\d)/, "") === String(x.n) ? "ok" : "no";
    if (x.kind === "euro") {
      m = s.match(/^(?:€\s*)?(\d{1,3})(?:[,.](\d{2}))?\s*€?$/);
      return m && +m[1] === x.e && (m[2] ? +m[2] : 0) === x.c ? "ok" : "no";
    }
    m = s.match(/^(\d{1,2})[:.,](\d{2})$/);   // 18:30, 18.30 or 18,30
    if (!m) return "no";
    const H = +m[1], M = +m[2];
    if (M !== x.m) return "no";
    if (x.kind === "clock") return H === x.h || H === x.h + 12 || (x.h === 12 && H === 0) ? "ok" : "no";
    if (x.kind === "noon") return H === 12 ? "ok" : "no";
    if (x.kind === "midnight") return H === 0 || H === 24 ? "ok" : "no";
    if (x.kind === "time24") return H === x.h ? "ok" : "no";
    return "no";
  }

  /* ---------- everything Basics can hand to a voice ---------- */
  const runs = () => {
    const out = [];
    for (let n = 4; n <= 7; n++) for (let s = 0; s + n <= 7; s++) out.push(DAYS.slice(s, s + n).join(", "));
    for (let s = 0; s + 4 <= 12; s++) out.push(MONTHS.slice(s, s + 4).join(", "));
    return out;
  };
  const todayTomorrow = (i) => "Oggi è " + DAYS[i] + ". Domani è " + DAYS[(i + 1) % 7] + ".";
  // what an item may have said: its text, but a word to spell only by its spelling (an address is never read as one
  // word), a nationality and a capital only in their sentence
  const sayOf = (x) => (x.kind === "spell" ? [x.spelled].concat(x.come ? [x.come] : []) : x.say ? [x.say] : [x.text]);
  // every text with its voice ({ text, g }): a step's items in its topic's voice (VOICE), the runs of days and of months
  // and "Oggi è …" in the voice of days and of dates
  function sayable() {
    const all = new Map(), add = (text, g) => all.set(g + "\n" + text, { text, g });
    Object.keys(DECKS).forEach((id) => items(id).forEach((x) => sayOf(x).forEach((s) => add(s, voiceOf(id)))));
    runs().forEach((x) => add(x, MONTHS.some((m) => x.startsWith(m)) ? VOICE.dates : VOICE.days));
    DAYS.forEach((_, i) => add(todayTomorrow(i), VOICE.days));
    return [...all.values()];
  }

  /* ---------- steps: names, rules, examples ---------- */
  // Every English string is a literal call of t with a quoted string (tools/make-pack.js finds only those). rulesEn() runs the same rule
  // functions with `raw` on, so the tutor gets the English and each rule is written once.
  let raw = false;
  const t = (s, v) => { if (!raw) return I.t(s, v); let out = s; for (const k in v || {}) out = out.split("{" + k + "}").join(v[k]); return out; };
  const PASS = 80;
  // topics in the order shown; a topic is listed once it has a step that can be played (PLAN)
  const TOPICS = [
    { id: "alphabet", it: "L'alfabeto", steps: ["l1", "l2"], sub: () => t("The letters, and spelling a name or an e-mail address") },
    { id: "numbers", it: "I numeri", steps: ["n1", "n2", "n3", "n4", "n5"], sub: () => t("Counting, prices, hundreds, thousands and years") },
    { id: "countries", it: "Paesi e nazionalità", steps: ["c1", "c2", "c3", "c4"], sub: () => t("Countries, nationalities, capitals and continents") },
    { id: "days", it: "I giorni", steps: ["d1"], sub: () => t("The days of the week") },
    { id: "dates", it: "I mesi e le date", steps: ["m1", "m2"], sub: () => t("The months and dates") },
    { id: "time", it: "Che ore sono?", steps: ["t1", "t2", "t3", "t4"], sub: () => t("Telling the time, on a clock and in timetables") },
  ];
  // One voice per topic for everything a topic says (cards, step rounds, the mix, the extras in unit rounds): going down
  // the letters or the numbers the voice never changes. The same for all six: no Basics text has a speaker of its own
  // (no dialogue), and "f" is the voice Speech falls back to (Speech.claudeVoice). Unit content keeps Speech.say's rule.
  const VOICE = { alphabet: "f", numbers: "f", countries: "f", days: "f", dates: "f", time: "f" };
  const voiceOf = (id) => VOICE[TOPICS.find((tp) => tp.steps.includes(id)).id];
  const TITLE = { n1: "Da 0 a 20", n2: "Da 21 a 100", n3: "I prezzi", n4: "Da 101 a 999", n5: "Migliaia e anni", d1: "I giorni della settimana",
    m1: "I mesi", m2: "Le date", t1: "Le ore", t2: "Quarti e mezze", t3: "Ogni cinque minuti", t4: "L'orario",
    l1: "Le lettere", l2: "Come si scrive?", c1: "I paesi", c2: "Le nazionalità", c3: "Le capitali", c4: "I continenti" };   // Italian, never translated
  const NAME = {
    n1: () => t("The first twenty"), n2: () => t("Tens and units"), n3: () => t("Prices in euro"), n4: () => t("Hundreds"),
    n5: () => t("Thousands, years and millions"), d1: () => t("The days of the week"), m1: () => t("The twelve months"), m2: () => t("Day and month"),
    t1: () => t("Whole hours, noon and midnight"), t2: () => t("Quarter past, half past, quarter to"), t3: () => t("Every five minutes"), t4: () => t("The 24-hour clock of timetables"),
    l1: () => t("The names of the letters"), l2: () => t("Spelling names, surnames and e-mail addresses"),
    c1: () => t("Countries with their article"), c2: () => t("Nationalities, for him and for her"), c3: () => t("Capitals, and di + the article"), c4: () => t("The continents"),
  };
  const RULES = {
    n1: () => [t("Learn 0 to 20 by heart: every larger number is built from them."),
      t("Watch the spelling: **quattro** has two t's, **cinque** ends in **-que**, **dieci** has an **i** before the **e**."),
      t("11 to 16 end in **-dici**; 17 to 19 begin with **dici-**: **diciassette**, **diciotto**, **diciannove**.")],
    n2: () => [t("Tens and units are one word: **ventidue**, **trentacinque**."),
      t("The tens lose their last vowel before **uno** and **otto**: **ventuno**, **ventotto**."),
      t("A number that ends in **-tré** has an accent: **ventitré**. On its own, **tre** has none.")],
    n3: () => [t("The word **euro** never changes: **un euro**, **due euro**."),
      t("Cents follow with **e**: **due euro e cinquanta** is **2,50 €**. Italian writes prices with a comma."),
      t("Under one euro people say **centesimi**: **cinquanta centesimi** is **0,50 €**. This step practises prices from one euro up.")],
    n4: () => [t("**cento** never changes: **duecento**, **trecento**, **novecento**."),
      t("The rest follows in the same word: **centoventi**, **duecentocinquanta**."),
      t("Before **ottanta** the **o** of **cento** is usually dropped: **centottanta**. Before **uno** and **otto** it stays: **centouno**, **centootto**.")],
    n5: () => [t("1000 is **mille**; from 2000 it is **-mila**: **duemila**, **diecimila**."),
      t("Years are read as ordinary numbers: **millenovecentonovanta**, **duemilaventisei**."),
      t("Italian writes a dot in large numbers: **10.000**. Four-digit numbers often go without it (**9900**), and years never take it (**2026**). A million is **un milione**, two million **due milioni**; a billion is **un miliardo**.")],
    d1: () => [t("The week starts on Monday. Days take a small letter."),
      t("The five days in **-dì** have an accent on the last letter."),
      t("**sabato** is this Saturday; **il sabato** is every Saturday. All days are masculine except **la domenica**.")],
    m1: () => [t("Months take a small letter."),
      t("For *in* a month say **a** or **in**: **a maggio**, **in maggio**. Before **aprile** and **agosto** it is usually **ad**: **ad aprile**, **ad agosto**; otherwise plain **a**, also before a vowel: **a ottobre**.")],
    m2: () => [t("**il** + number + month: **il cinque maggio**. The day comes first: **15/6** is **il quindici giugno**."),
      t("Only the first is different: **il primo maggio**."),
      t("Before **otto** and **undici** the article is **l'**: **l'otto marzo**, **l'undici giugno**.")],
    t1: () => [t("**Che ora è?** and **Che ore sono?** both ask the time."),
      t("Hours are plural: **Sono le due**. One o'clock is singular: **È l'una**."),
      t("Noon is **È mezzogiorno**, midnight **È mezzanotte**.")],
    t2: () => [t("Add minutes with **e**: **e un quarto**, **e mezza** (you will also hear **e mezzo**)."),
      t("Count back from the next hour with **meno**: **6:45** is **Sono le sette meno un quarto**.")],
    t3: () => [t("Up to half past: the hour, **e**, the minutes: **Sono le sei e venti**."),
      t("After that people often say the next hour **meno** the minutes left: **Sono le sette meno venti**. **Sono le sei e quaranta** is also right."),
      t("For *at* a time say **alle**: **alle otto**; but **all'una**, **a mezzogiorno**, **a mezzanotte**.")],
    t4: () => [t("Timetables, shops and television use the 24-hour clock: **18:30** is **le diciotto e trenta**."),
      t("A timetable gives the minutes as plain numbers, without **quarto**, **mezza** or **meno**: **le diciotto e quindici**."),
      t("In conversation **18:30** is **le sei e mezza**; you will also hear **le diciotto e mezza**, and it is accepted here.")],
    l1: () => [t("Italian has 21 letters of its own. **j**, **k**, **w**, **x** and **y** appear in words from other languages."),
      t("Say a letter by its name: **acca** (h), **cu** (q), **erre** (r), **zeta** (z)."),
      t("**v** is **vu** or **vi**; **w** is **doppia vu**; **y** is **ipsilon** or **i greca**; **j** is **i lunga**.")],
    l2: () => [t("To spell, say the letters one by one: **Rossi** is **erre, o, esse, esse, i**. For two the same you can also say **doppia esse**."),
      t("On the phone people add a city to each letter: **erre come Roma**, **a come Ancona**."),
      t("In an e-mail address **@** is **chiocciola**, **.** is **punto** and **-** is **trattino**; the part after **@** is read as words: **esempio punto it**."),
      t("In a name **'** is **apostrofo** and a space is **spazio**. Say **maiuscola** for a capital letter inside the name: **D'Amico** is **di, apostrofo, a maiuscola, emme, i, ci, o**. The first letter needs nothing.")],
    c1: () => [t("A country takes the article: **la Germania**, **il Brasile**, **l'Italia**, **gli Stati Uniti**, **i Paesi Bassi**."),
      t("Most countries ending in **-a** are feminine: **la Francia**, **la Spagna**. Not all: **il Canada**."),
      t("*In* a country is **in**, without the article: **in Italia**, **in Germania**; but **negli Stati Uniti**, **nei Paesi Bassi**.")],
    c2: () => [t("Nationalities take a small letter: **tedesco**, **italiana**."),
      t("Those in **-o** have a feminine in **-a**: **lui è russo**, **lei è russa**. Those in **-e** stay the same: **lui è francese**, **lei è francese**."),
      t("For the United States the exact word is **statunitense**; **americano** is also common. **belga** is the same for him and her."),
      t("*From* a city is **di**: **Lui è di Berlino.** Of the cities here only **il Cairo** keeps its article: **Lei è del Cairo.**")],
    c3: () => [t("**di** and the article make one word: **della** (la), **del** (il), **dell'** (l'), **degli** (gli), **dei** (i)."),
      t("For example: **Parigi è la capitale della Francia.** **Roma è la capitale dell'Italia.** **Washington è la capitale degli Stati Uniti.**"),
      t("A city has no article: **di Berlino**. One exception here is **il Cairo**: **del Cairo**.")],
    c4: () => [t("The continents: **l'Europa**, **l'Africa**, **l'Asia**, **l'Oceania**, **il Nord America**, **il Sud America**."),
      t("You will also hear **l'America del Nord** and **l'America del Sud**."),
      t("*In* a continent is **in**: **in Europa**, **in Asia**, **in Africa**; with the two Americas **nel Nord America**, **nel Sud America**, or **in America del Nord**.")],
  };
  // a round of ten (n1: 21), recognition first, production last (plan, section 7)
  const NUMS = ["match", "hear", "hear", "hear", "pick", "seq", "dict", "write", "write", "write"], BIGS = ["match", "hear", "hear", "hear", "pick", "pick", "dict", "dict", "write", "write"];
  const FACES = ["face", "face", "face", "pick", "pick", "pick", "dict", "write", "write", "write"];
  // n1: every number 0–20 once (21 questions, no match: each question is one number), in the same proportions
  const N1 = ["hear", "hear", "hear", "hear", "hear", "hear", "pick", "pick", "pick", "seq", "seq", "seq", "dict", "dict", "dict", "write", "write", "write", "write", "write", "write"];
  const PLAN = {
    n1: N1, n2: NUMS, n3: ["hear", "hear", "hear", "hear", "pick", "pick", "dict", "dict", "write", "write"], n4: BIGS, n5: BIGS,
    d1: ["match", "hear", "hear", "seq", "seq", "next", "order", "write", "write", "write"],
    m1: ["match", "hear", "hear", "seq", "seq", "pick", "order", "write", "write", "write"],
    m2: ["hear", "hear", "hear", "pick", "pick", "art", "art", "write", "write", "write"],
    t1: ["match", "verb", "verb", "face", "face", "pick", "pick", "write", "write", "write"], t2: FACES, t3: FACES,
    t4: ["hear", "hear", "hear", "pick", "pick", "conv", "dict", "write", "write", "write"],
    l1: ["match", "hear", "hear", "hear", "pick", "pick", "pick", "write", "write", "write"],
    l2: ["dict", "dict", "dict", "come", "come", "pick", "pick", "write", "write", "write"],
    c1: ["match", "hear", "hear", "hear", "pick", "pick", "pick", "write", "write", "write"],
    c2: ["pick", "pick", "pick", "pick", "pick", "write", "write", "write", "write", "write"],
    c3: ["pick", "pick", "pick", "prep", "prep", "prep", "write", "write", "write", "write"],
    c4: ["match", "hear", "hear", "pick", "pick", "where", "where", "where", "write", "write"],
  };
  // the examples on a step's card, by their display form (deck items, so every one is in sayable())
  // n1 and n2: every number, shown by tens (GRID)
  const EXAMPLES = {
    n1: null, n2: null,
    n3: ["1,00 €", "1,50 €", "2,50 €", "4,20 €", "10,00 €", "21,00 €", "23,90 €", "50,00 €"],
    n4: ["101", "108", "115", "180", "200", "288", "350", "500", "808", "999"],
    n5: ["1000", "1100", "2000", "9900", "1990", "2001", "2026", "10.000", "100.000", "1.000.000", "2.000.000", "1.000.000.000"],
    d1: null, m1: null, m2: ["1/5", "2/6", "8/3", "11/6", "18/8", "3/10", "23/12", "25/12"],
    t1: null, t2: ["1:15", "1:30", "1:45", "6:15", "6:30", "6:45", "12:30", "12:45"], t3: ["3:05", "3:25", "6:20", "6:35", "6:40", "9:50", "11:55"],
    t4: ["01:30", "09:05", "13:00", "18:30", "20:20", "21:15", "23:45"],
    // by index: l1 every letter; c1 every country; c2 every nationality (for him and for her: a sample showed mostly
    // -ese, which never changes, and hid the -o / -a pairs); c3 every capital; c4 every continent
    l1: null, l2: [10, 0, 3, 4, 5, 6, 7, 22, 25, 27, 28, 29, 30, 32], c1: null, c2: null, c3: null, c4: null,
  };
  // the steps a unit's lessons teach, linked from the unit and drawn into its practice round (the rebuilt A1's links,
  // tools/content/specs/a1/README.md: hundreds, thousands and the 24-hour clock are A1 now, from a1-13, a1-16 and a1-17)
  // (one table, the one that counts, so that renumbering the A1 units changes only this line and the decks' own lists above;
  // a unit may link to steps of several topics)
  const UNITS = { "a1-01": ["l1", "l2"], "a1-02": ["n1", "c1", "c2", "c3", "c4"], "a1-03": ["n2", "n3"], "a1-05": ["l2", "n1"], "a1-08": ["d1"],
    "a1-09": ["t1", "t2", "t3", "d1"], "a1-10": ["m1"], "a1-13": ["t4"], "a1-16": ["n4"], "a1-17": ["m1", "m2", "n4", "n5"] };
  const playable = (id) => !!PLAN[id];
  const topics = () => TOPICS.filter((tp) => tp.steps.some(playable)).map((tp) => Object.assign({}, tp, { steps: tp.steps.filter(playable) }));
  const topicOf = (id) => topics().find((tp) => tp.steps.includes(id));
  const name = (id) => NAME[id]();
  const rules = (id) => RULES[id]();
  const rulesEn = (id) => { raw = true; try { return RULES[id](); } finally { raw = false; } };
  const examples = (id) => (EXAMPLES[id] ? EXAMPLES[id].map((v) => (typeof v === "number" ? items(id)[v] : items(id).find((x) => x.show === v))) : items(id));
  // the card of n1 and n2 lists every number in groups by tens (deck indices where each group starts): 0–9, 10–20;
  // 21–29, 30–39 … 90–100
  const GRID = { n1: [0, 10], n2: [0, 9, 19, 29, 39, 49, 59, 69] };
  const grid = (id) => (GRID[id] ? GRID[id].map((s, k, a) => items(id).slice(s, k + 1 < a.length ? a[k + 1] : DECKS[id].size)) : null);

  /* ---------- progress: Store.s.basics[step] = { k seed, t day last dealt, d [cycle, ...mask words], m misses,
     b best %, n rounds finished, p the last round's items (n1, n2 only) } ---------- */
  // Safe to lose except b. A record is repaired field by field; step ids this version does not know are left alone, so
  // an older tab and a newer one cannot delete each other's steps. Kept apart from Store.s.deal, which keeps 12 units.
  const isObj = (o) => !!o && typeof o === "object" && !Array.isArray(o);
  const ints = (a) => Array.isArray(a) && a.every((x) => Number.isInteger(x) && x >= 0);
  const Store = () => I.Store;
  const all = () => { if (!isObj(Store().s.basics)) Store().s.basics = {}; return Store().s.basics; };
  function rec(id) {
    need(DECKS.hasOwnProperty(id), "no step " + id);
    const A = all();
    let r = A[id];
    if (!isObj(r)) r = A[id] = {};
    if (!Number.isInteger(r.k)) r.k = I.Deal.seed();
    if (r.d !== undefined && !(ints(r.d) && r.d.length)) delete r.d;
    if (r.t !== undefined && !Number.isInteger(r.t)) delete r.t;
    r.m = ints(r.m) ? [...new Set(r.m)].filter((i) => i < DECKS[id].size).slice(-6) : [];
    if (r.b !== undefined && !(typeof r.b === "number" && r.b >= 0 && r.b <= 100)) delete r.b;
    if (!(Number.isInteger(r.n) && r.n >= 0)) r.n = 0;
    if (r.p !== undefined && !(ints(r.p) && r.p.length <= 21 && r.p.every((i) => i < DECKS[id].size))) delete r.p;
    return r;
  }
  const peek = (id) => { const A = Store().s.basics, r = isObj(A) && A[id]; return isObj(r) ? r : {}; };
  const best = (id) => { const b = peek(id).b; return typeof b === "number" && b >= 0 && b <= 100 ? b : null; };
  const passed = (id) => best(id) != null && best(id) >= PASS;
  // n2: how many of its numbers this pass through the deck has dealt (the cycle mask d), and whether a pass was completed
  // before (d[0], the cycle count); null for the other steps. Dealt counts: a round is dealt when it starts.
  const COUNTED = ["n2"];
  function practised(id) {
    if (!COUNTED.includes(id)) return null;
    const d = peek(id).d, size = DECKS[id].size;
    let n = 0;
    if (ints(d) && d.length) for (let i = 0; i < size; i++) n += ((d[1 + (i >> 5)] || 0) >>> (i & 31)) & 1;
    return { n, of: size, again: ints(d) && d[0] > 0 && n < size };
  }
  // the line on the step's card (each a literal t())
  const roundNote = (id) => {
    if (id === "n1") return t("Each round asks every number from 0 to 20 once.");
    const c = practised(id);
    if (!c) return null;
    return c.again ? t("You have practised all {total} numbers. This time round: {n} of {total}.", { n: c.n, total: c.of })
      : t("Numbers practised so far: {n} of {total}. The rounds go through all of them before any comes back.", { n: c.n, total: c.of });
  };
  const topicState = (topic) => { const tp = topics().find((x) => x.id === topic); return tp ? { done: tp.steps.filter(passed).length, total: tp.steps.length } : { done: 0, total: 0 }; };
  // a first-try answer: a miss goes on the step's list (at most 6), a right answer takes it off
  // a miss is kept from any mode, but cleared only by a right answer in the mode misses come back in (MISS: writing),
  // so recognising a number does not clear a spelling slip
  function note(id, i, ok, clears) {
    const r = rec(id), at = r.m.indexOf(i);
    if (ok ? at < 0 || !clears : at >= 0) return;
    if (ok) r.m.splice(at, 1); else { r.m.push(i); if (r.m.length > 6) r.m.shift(); }
    Store().save();
  }
  function finish(id, pct) {
    const r = rec(id);
    r.n++;
    if (typeof pct === "number") r.b = Math.max(best(id) || 0, pct);
    Store().save();
    return passed(id);
  }
  // the first step not yet passed among those a unit teaches (or its first, once all are passed)
  const forUnit = (unitId) => { const s = (UNITS[unitId] || []).filter(playable); return s.find((id) => !passed(id)) || s[0] || null; };
  // the same for each topic the unit teaches: one link per topic (a1-09: the time and the days)
  const linksFor = (unitId) => { const s = (UNITS[unitId] || []).filter(playable), out = []; for (const id of s) { const tp = topicOf(id).id; if (!out.some((x) => topicOf(x).id === tp)) out.push(s.filter((y) => topicOf(y).id === tp).find((y) => !passed(y)) || id); } return out; };

  /* ---------- items ---------- */
  const shuffle = (a) => I.shuffle(a), any = (a) => a[Math.floor(Math.random() * a.length)];
  // what a day or a month means, in the interface language (each a literal t(): no table of English)
  const DAYNAME = [() => t("Monday"), () => t("Tuesday"), () => t("Wednesday"), () => t("Thursday"), () => t("Friday"), () => t("Saturday"), () => t("Sunday")];
  const MONTHNAME = [() => t("January"), () => t("February"), () => t("March"), () => t("April"), () => t("May"), () => t("June"), () => t("July"),
    () => t("August"), () => t("September"), () => t("October"), () => t("November"), () => t("December")];
  // the countries and the continents, in the order of COUNTRIES and CONTINENTS
  const COUNTRYNAME = [() => t("Argentina"), () => t("Australia"), () => t("Austria"), () => t("Belgium"), () => t("Brazil"), () => t("Canada"), () => t("China"),
    () => t("Egypt"), () => t("France"), () => t("Germany"), () => t("Japan"), () => t("Greece"), () => t("India"), () => t("England"), () => t("Ireland"),
    () => t("Italy"), () => t("Morocco"), () => t("Mexico"), () => t("Peru"), () => t("Poland"), () => t("Portugal"), () => t("Russia"), () => t("Spain"),
    () => t("the United States"), () => t("Sweden"), () => t("Switzerland"), () => t("Tunisia"), () => t("Turkey"), () => t("the Netherlands")];
  const CONTNAME = [() => t("Europe"), () => t("Africa"), () => t("Asia"), () => t("North America"), () => t("South America"), () => t("Oceania")];
  // items shown by what they mean (a day, a month, a country, a continent, a capital's country)
  const named = (x) => ["day", "month", "country", "cont", "cap"].includes(x.kind);
  const meaning = (x) => (x.kind === "day" ? DAYNAME[x.i] : x.kind === "month" ? MONTHNAME[x.i] : x.kind === "cont" ? CONTNAME[x.i] : COUNTRYNAME[x.c])();
  const meaningEn = (x) => { raw = true; try { return meaning(x); } finally { raw = false; } };
  // how an item is shown: digits, a price, a date, a time, or (days and months) what it means
  const label = (x) => (named(x) ? meaning(x) : x.show);
  // a row of a step's card: what is shown first (dir: ltr for digits, letters and Italian), the Italian, what is said
  const card = (x, id) => ({ g: voiceOf(id),  label: x.kind === "nat" ? COUNTRYNAME[x.c]() : label(x), ltr: !named(x) && x.kind !== "nat" && x.kind !== "month" && !!x.show, it: x.kind === "spell" ? x.spelled : x.say || x.text, say: sayOf(x)[0],
    more: x.kind === "spell" && x.come ? x.come : null });   // the same word with a city for each letter, as a round can say it
  const isFace = (x) => x.kind === "clock" || x.kind === "noon" || x.kind === "midnight";

  /* the clock face: an inline SVG, never mirrored (it is drawn left to right whatever the page's direction) */
  const SVGNS = "http://www.w3.org/2000/svg";
  const svg = (tag, at, text) => { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; return e; };
  // h 1–12, m 0–59; mark "sun" (noon) or "moon" (midnight) adds a small picture and the caption 12:00 or 00:00
  function face(h, m, mark) {
    need(int(h, 1, 12) && int(m, 0, 59), "no clock face " + h + ":" + m);
    const at = (deg, r) => [(50 + r * Math.sin((deg * Math.PI) / 180)).toFixed(1), (50 - r * Math.cos((deg * Math.PI) / 180)).toFixed(1)];
    const s = svg("svg", { viewBox: "0 0 100 100", role: "img", "aria-label": mark === "moon" ? "00:00" : h + ":" + pad(m), class: "clock", direction: "ltr" });
    s.append(svg("circle", { cx: 50, cy: 50, r: 46, fill: "none", stroke: "currentColor", "stroke-width": 2.5 }));
    for (let k = 1; k <= 12; k++) { const [x, y] = at(k * 30, 36.5); s.append(svg("text", { x, y: (Number(y) + 3.6).toFixed(1), "text-anchor": "middle", "font-size": 10.5, fill: "currentColor" }, String(k))); }
    for (let k = 0; k < 60; k++) if (k % 5) { const [x1, y1] = at(k * 6, 44), [x2, y2] = at(k * 6, 42); s.append(svg("line", { x1, y1, x2, y2, stroke: "currentColor", "stroke-width": 0.8, opacity: 0.5 })); }
    if (mark === "sun") { s.append(svg("circle", { cx: 50, cy: 59, r: 3.6, fill: "currentColor" })); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; s.append(svg("line", { x1: (50 + 5.4 * Math.cos(a)).toFixed(1), y1: (59 + 5.4 * Math.sin(a)).toFixed(1), x2: (50 + 7.6 * Math.cos(a)).toFixed(1), y2: (59 + 7.6 * Math.sin(a)).toFixed(1), stroke: "currentColor", "stroke-width": 1.2, "stroke-linecap": "round" })); } }
    if (mark === "moon") s.append(svg("path", { d: "M52.5 52.5a7 7 0 1 0 0 13a5.4 5.4 0 1 1 0-13z", fill: "currentColor" }));
    if (mark) s.append(svg("text", { x: 50, y: 76.5, "text-anchor": "middle", "font-size": 7.5, "font-weight": 700, fill: "currentColor" }, mark === "moon" ? "00:00" : "12:00"));
    const hand = (deg, r, w) => { const [x2, y2] = at(deg, r); return svg("line", { x1: 50, y1: 50, x2, y2, stroke: "currentColor", "stroke-width": w, "stroke-linecap": "round" }); };
    s.append(hand((h % 12) * 30 + m / 2, 21, 4.6), hand(m * 6, 31, 2.6), svg("circle", { cx: 50, cy: 50, r: 3, fill: "currentColor" }));
    return s;
  }
  const faceOf = (x) => (x.kind === "noon" ? face(12, 0, "sun") : x.kind === "midnight" ? face(12, 0, "moon") : face(x.h, x.m));

  /* wrong options: the closest confusions by rule, then other items of the deck; never an accepted form of the answer */
  // the nearest confusions of a number: last two digits swapped, the teen and its tens, ±1, ±10, ±100, ±1000
  const near = (n) => {
    const d = n % 100, tens = Math.floor(d / 10), u = d % 10, base = n - d, out = [];
    if (d >= 10 && u !== tens) out.push(base + u * 10 + tens);
    if (d >= 13 && d <= 19) out.push(base + (d - 10) * 10);
    if (d >= 30 && !u) out.push(base + 10 + tens);
    if (tens === 6 || tens === 7) out.push(base + (13 - tens) * 10 + u);   // sessanta / settanta
    if (d === 16 || d === 17) out.push(base + 33 - d);
    out.push(n + 1, n - 1, n + 10, n - 10);
    if (n >= 100) out.push(n + 100, n - 100);
    if (n >= 1000) out.push(n + 1000, n - 1000);
    return out;
  };
  // letters whose names sound alike
  const SOUNDS = { A: "EO", B: "DPV", C: "GKS", D: "BTP", E: "IA", F: "SV", G: "CJ", H: "KA", I: "EJY", J: "GIY", K: "CQH", L: "NMR", M: "NL", N: "ML",
    O: "UA", P: "BTD", Q: "KCU", R: "LS", S: "FZC", T: "DP", U: "OVW", V: "WBF", W: "VU", X: "SK", Y: "IJ", Z: "SC" };
  function confusions(x) {
    const out = [], K = x.kind;
    if (K === "num") near(x.n).forEach((c) => out.push(["num", c]));
    if (K === "euro") [[1, 0], [-1, 0], [0, 10], [0, -10], [10, 0], [-10, 0]].forEach(([de, dc]) => out.push(["euro", x.e + de, x.c + dc]));
    if (K === "date") { if (x.d <= 12 && x.d !== x.m) out.push(["date", x.m, x.d]); [[0, 1], [0, -1], [1, 0], [-1, 0], [10, 0], [-10, 0]].forEach(([dd, dm]) => out.push(["date", x.d + dd, x.m + dm])); }
    if (K === "clock") { const nx = x.h % 12 + 1, pv = ((x.h + 10) % 12) + 1; if (x.m && x.m !== 30) out.push(["clock", x.h, 60 - x.m], ["clock", nx, 60 - x.m]); out.push(["clock", nx, x.m], ["clock", pv, x.m]); }
    if (K === "noon") out.push(["midnight"]);
    if (K === "midnight") out.push(["noon"]);
    if (K === "time24") { out.push(["time24", x.h + 12, x.m], ["time24", x.h - 12, x.m], ["time24", x.h + 1, x.m], ["time24", x.h - 1, x.m]); if (x.m && x.m !== 30) out.push(["time24", x.h, 60 - x.m]); }
    if (K === "day" || K === "month") { const N = K === "day" ? 7 : 12; [1, -1, 2, -2, 3].forEach((d) => out.push([K, (x.i + d + N) % N])); }
    if (K === "letter") [...(SOUNDS[x.show] || "")].forEach((L) => out.push(["letter", letterIdx(L)]));
    if (K === "nat") out.push(["nat", x.i ^ 1]);   // the same country for the other person (tedesca for tedesco)
    if (K === "spell") SPELL.forEach((w, i) => { if (i !== x.i && w[0] === x.text[0] && /@/.test(w) === /@/.test(x.text)) out.push(["spell", i]); });   // Rossi, Russo, Ricci
    return out.map((c) => { try { return item(...c); } catch (e) { return null; } }).filter(Boolean);
  }
  // k wrong items for x: distinct, never accepted for x (nor x for them), shown differently; from the deck `from` when the rule runs short
  function wrongs(from, x, k, keep) {
    const seen = new Set([I.norm(x.text)]), shown = new Set([label(x)]), out = [];
    const inDeck = deckTexts(from);
    const fits = (c) => c && inDeck.has(c.text) && (c.kind === x.kind || (isFace(c) && isFace(x))) && !seen.has(I.norm(c.text)) && !shown.has(label(c)) &&
      check(x, c.text) === "no" && check(c, x.text) === "no" && (!c.show || checkDigits(x, c.show) === "no") && (!keep || keep(c));
    const take = (c) => { if (out.length < k && fits(c)) { seen.add(I.norm(c.text)); shown.add(label(c)); out.push(c); } };
    shuffle(confusions(x).filter(fits).slice(0, k + 1)).forEach(take);
    const deck = items(from);
    for (let n = 0; out.length < k && n < 300; n++) take(any(deck));
    for (const c of deck) take(c);
    return out;
  }
  const texts = {};
  const deckTexts = (id) => texts[id] || (texts[id] = new Set(items(id).map((y) => y.text)));   // wrong options only from what the step teaches
  const flat = (id) => rulesEn(id).join(" ").replace(/\*/g, "");
  const quote = (s) => "\"" + s + "\"";
  // what the learner had to find, for the tutor
  const FOUND = { num: "the number in digits", euro: "the price", date: "the date (day/month)", time24: "the time", day: "what it means", month: "what it means",
    letter: "the letter", country: "what it means", cont: "what it means" };
  const seenAs = (x) => (x.kind === "letter" ? "the letter " + x.show : x.kind === "spell" ? "the word " + quote(x.text) : x.kind === "nat" ? quote(x.show)
    : x.kind === "cap" ? quote(x.show + " è la capitale ___.") + " (the country: " + meaningEn(x) + ")" : isFace(x) ? "a clock showing " + x.show + (x.kind === "noon" ? " with a sun (noon)" : x.kind === "midnight" ? " with a moon (midnight)" : "")
    : named(x) ? "the English word " + quote(meaningEn(x)) : x.kind === "date" ? "the date " + x.show + " (day/month)" : x.kind === "euro" ? "the price " + x.show
      : x.kind === "time24" ? "the timetable time " + x.show : "the number " + x.show);
  // the instruction lines, by mode and kind (each a literal t())
  const ASK = {
    hear: { num: () => t("Listen. Which number is it?"), euro: () => t("Listen. Which price is it?"), date: () => t("Listen. Which date is it?"), time24: () => t("Listen. Which time is it?"), day: () => t("Listen. What does it mean?"), month: () => t("Listen. What does it mean?"),
      letter: () => t("Listen. Which letter is it?"), country: () => t("Listen. What does it mean?"), cont: () => t("Listen. What does it mean?") },
    read: { num: () => t("Which number is this?"), euro: () => t("Which price is this?"), date: () => t("Which date is this?"), time24: () => t("Which time is this?"), day: () => t("What does this mean?"), month: () => t("What does this mean?"),
      letter: () => t("Which letter has this name?"), country: () => t("What does this mean?"), cont: () => t("What does this mean?") },
    dict: { num: () => t("Type the number you hear, in digits"), euro: () => t("Type the price you hear, in digits"), clock: () => t("Type the time you hear, in digits"), time24: () => t("Type the time you hear, in digits") },
    digits: { num: () => t("Write this number in digits"), euro: () => t("Write this price in digits"), clock: () => t("Write this time in digits"), time24: () => t("Write this time in digits") },
    write: { num: () => t("Write this number in Italian words"), euro: () => t("Write this price in Italian words"), date: () => t("Write this date in Italian words"),
      time24: () => t("Write this timetable time in Italian words"), clock: () => t("Write the time in Italian, as a sentence"), day: () => t("Write it in Italian"), month: () => t("Write it in Italian") },
  };
  const kindOf = (x) => (isFace(x) ? "clock" : x.kind);
  // One item of a step in one mode: a plain object for an existing renderer (js/exercises.js), without a `key`, so the
  // units' dealing never sees it; onFirst keeps the step's misses. Options carry `ref`, the item they stand for.
  // o.quiet: "can't listen now" (or no voice on this device): every listening item becomes its reading counterpart
  function make(id, i, mode, again, o) {
    const x = items(id)[i], D = DECKS[id], voice = !(o && o.quiet) && I.Speech.canSpeak(), K = kindOf(x), words = x.text;
    // nokeys: no number keys on the options (pressing 3 for "tre" must not choose option 3)
    // quiet: nothing in this item is spoken (the runner skips its sounds)
    // g: the topic's voice for everything the item says (js/exercises.js, voiced)
    const it = { level: D.level, rules: flat(id), again: !!again, nokeys: true, quiet: !!(o && o.quiet), g: voiceOf(id), basics: { step: id, i, mode }, onFirst: (ok) => note(id, i, ok, mode === MISS) };
    const pic = isFace(x) ? () => faceOf(x) : null;
    const choose = (list, lab, isIt, node) => { const o = shuffle(list); return { options: o.map((c) => ({ label: lab(c), it: isIt, ref: c, node: node ? () => node(c) : undefined })), answer: o.indexOf(list[0]), labels: o.map(lab) }; };
    const about = (s, c, right) => s + " Options: " + c.labels.join(" | ") + ". Correct answer: " + right + ".";
    if (MORE.includes(x.kind)) return makeMore(id, x, mode, it, voice, choose, about);
    if (mode === "hear") {
      const c = choose([x].concat(wrongs(id, x, 3)), label, !named(x));
      return Object.assign(it, { type: "choice", ask: (voice ? ASK.hear : ASK.read)[K](), prompt: voice ? null : words, promptIt: true, audio: voice ? words : null, hidden: voice,
        options: c.options, answer: c.answer, after: named(x) ? words : x.show + " = " + words, sayAfter: words,
        about: about("The learner " + (voice ? "heard" : "read") + " " + quote(words) + " and had to pick " + FOUND[x.kind] + ".", c, named(x) ? quote(meaningEn(x)) : x.show) });
    }
    if (mode === "face") {
      const c = choose([x].concat(wrongs(id, x, 2)), (y) => y.show, true, faceOf);
      return Object.assign(it, { type: "choice", ask: voice ? t("Listen. Which clock shows this time?") : t("Which clock shows this time?"), prompt: voice ? null : words, promptIt: true,
        audio: voice ? words : null, hidden: voice, options: c.options, answer: c.answer, after: x.show + " = " + words, sayAfter: words,
        about: about("The learner " + (voice ? "heard" : "read") + " " + quote(words) + " and had to pick the clock face showing that time (options are the times the faces show).", c, x.show) });
    }
    if (mode === "pick") {
      const c = choose([x].concat(wrongs(id, x, 3)), (y) => y.text, true);
      return Object.assign(it, { type: "choice", ask: x.kind === "month" ? t("Which month has this number?") : t("How do you say this in Italian?"), pic, prompt: pic ? null : x.show, promptIt: true,
        options: c.options, answer: c.answer, after: (pic ? "" : x.show + " = ") + words, sayAfter: words,
        about: about("The learner saw " + (x.kind === "month" ? "the month number " + x.show : seenAs(x)) + " and had to pick how to say it in Italian.", c, quote(words)) });
    }
    if (mode === "seq" && x.kind === "num") {
      // three terms (two could also double or halve: uno, due → quattro), all inside the step's range
      const xs = items(id), lo = xs[0].n, hi = xs[xs.length - 1].n, n = x.n, okUp = (d) => n - 3 * d >= lo, okDown = (d) => n + 3 * d <= hi;
      const d = any((n <= 20 ? [1, 2] : n % 5 ? [1, 10] : [1, 5, 10]).filter((d) => okUp(d) || okDown(d)));
      const up = okUp(d) && (!okDown(d) || Math.random() < 0.75), shown = [3, 2, 1].map((k) => (up ? n - k * d : n + k * d));
      const prompt = shown.map(num).join(", ") + ", ___", c = choose([x].concat(wrongs(id, x, 3, (y) => !shown.includes(y.n))), (y) => y.text, true);
      return Object.assign(it, { type: "choice", ask: t("Which number comes next?"), prompt, promptIt: true, options: c.options, answer: c.answer, after: shown.map(num).join(", ") + ", " + words, sayAfter: words,
        about: about("The learner saw the sequence " + quote(prompt) + " and had to pick the number that comes next.", c, quote(words)) });
    }
    if (mode === "seq") {
      const N = x.kind === "day" ? 7 : 12, names = x.kind === "day" ? DAYS : MONTHS, a = (x.i + N - 2) % N, b = (x.i + N - 1) % N, prompt = names[a] + ", " + names[b] + ", ___";
      const c = choose([x].concat(wrongs(id, x, 3, (y) => y.i !== a && y.i !== b)), (y) => y.text, true);
      return Object.assign(it, { type: "choice", ask: x.kind === "day" ? t("Which day comes next?") : t("Which month comes next?"), prompt, promptIt: true, options: c.options, answer: c.answer,
        after: names[a] + ", " + names[b] + ", " + words, sayAfter: words, about: about("The learner saw " + quote(prompt) + " and had to pick what comes next.", c, quote(words)) });
    }
    if (mode === "next") {
      const today = (x.i + 6) % 7, prompt = "Oggi è " + DAYS[today] + ". Domani è ___.", c = choose([x].concat(wrongs(id, x, 3, (y) => y.i !== today)), (y) => y.text, true);
      return Object.assign(it, { type: "choice", ask: t("Fill the gap"), prompt, promptIt: true, options: c.options, answer: c.answer, after: todayTomorrow(today), sayAfter: todayTomorrow(today),
        about: about("The learner had to complete " + quote(prompt) + " (today is " + DAYS[today] + ", so the gap is tomorrow).", c, quote(words)) });
    }
    if (mode === "order") {
      const N = x.kind === "day" ? 7 : 12, names = x.kind === "day" ? DAYS : MONTHS, L = x.kind === "day" ? 4 + Math.floor(Math.random() * 4) : 4;
      const lo = Math.max(0, x.i - L + 1), hi = Math.min(x.i, N - L), s = lo + Math.floor(Math.random() * (hi - lo + 1)), run = names.slice(s, s + L);
      let tiles = run; while (tiles.join() === run.join()) tiles = shuffle(run);
      // days: the ask names the first day, so a learner whose week starts on Sunday knows the order wanted (the word sits in
      // Unicode isolates inside the translated line); months never wrap, so January first is unambiguous
      return Object.assign(it, { type: "build", exact: true, ask: x.kind === "day" ? t("Put the days in order, starting from {day}", { day: "\u2068" + run[0] + "\u2069" }) : t("Put the months in order"), it: run.join(", "), en: null, tiles,
        about: "The learner had to put these " + (x.kind === "day" ? "days" : "months") + " in order: " + tiles.join(", ") + ". Correct order: " + quote(run.join(", ")) + "." });
    }
    if (mode === "art") {
      // the article (or "primo"): a wrong word is only ever an option, never shown inside the finished sentence
      const one = x.d === 1, rest = num(x.d) + " " + MONTHS[x.m - 1], prompt = one ? "il ___ " + MONTHS[x.m - 1] : "___ " + rest;
      const right = one ? "primo" : x.d === 8 || x.d === 11 ? "l'" : "il", o = shuffle(one ? ["primo", "uno", "un"] : ["il", "l'", "lo"]);
      return Object.assign(it, { type: "choice", ask: t("Fill the gap"), prompt, promptIt: true, options: o.map((w) => ({ label: w, it: true })), answer: o.indexOf(right), after: words, sayAfter: words,
        about: "The learner had to complete " + quote(prompt) + ". Options: " + o.join(" | ") + ". Correct answer: " + quote(words) + "." });
    }
    if (mode === "verb") {
      const right = x.kind === "clock" ? verbOf(x.h) : "È", rest = words.slice(words.indexOf(" ") + 1), prompt = "___ " + rest, o = shuffle(["È", "Sono", "Siamo"]);
      return Object.assign(it, { type: "choice", ask: t("Fill the gap"), pic, prompt, promptIt: true, options: o.map((w) => ({ label: w, it: true })), answer: o.indexOf(right), after: words, sayAfter: words,
        about: "The learner saw " + seenAs(x) + " and had to complete " + quote(prompt) + ". Options: " + o.join(" | ") + ". Correct answer: " + quote(words) + "." });
    }
    if (mode === "conv") {
      // 13:00–23:55 as people say it: a sentence of the 12-hour clock (the face steps' own texts)
      const y = item("clock", x.h - 12, x.m), c = choose([y].concat(wrongs(x.m ? "t3" : "t1", y, 3)), (z) => z.text, true);
      return Object.assign(it, { type: "choice", ask: t("How do people usually say this time in conversation?"), prompt: x.show, promptIt: true, options: c.options, answer: c.answer,
        after: x.show + " = " + y.text, sayAfter: y.text, basics: Object.assign(it.basics, { target: y }),
        about: about("The learner saw the timetable time " + x.show + " and had to pick how people usually say it in conversation (12-hour clock).", c, quote(y.text)) });
    }
    if (mode === "dict") {
      // the keyboard: digits for whole numbers, a decimal point for prices, text for times (18:30 needs the colon)
      return Object.assign(it, { type: "type", digits: true, inputmode: x.kind === "num" ? "numeric" : x.kind === "euro" ? "decimal" : "text", ask: (voice ? ASK.dict : ASK.digits)[K](), prompt: voice ? null : words, promptIt: true,
        audio: voice ? words : null, answer: x.show, after: x.show + " = " + words, sayAfter: words, grade: (g) => checkDigits(x, g),
        about: "The learner " + (voice ? "heard" : "read") + " " + quote(words) + " and had to type it in digits. Correct answer: " + x.show + (isFace(x) ? " (or the same time + 12 hours)" : "") + "." });
    }
    if (mode === "write") {
      const also = alts(x);
      // a timetable time given in the 12-hour form ("le sei e mezza" for 18:30) stays wrong, with a note on what the step wants
      const grade = (g) => { const r = check(x, g); return r === "no" && x.kind === "time24" && twelve(x, g) ? { g: "no", note: t("Here the timetable form is wanted (24-hour clock).") } : r; };
      return Object.assign(it, { type: "type", ask: ASK.write[K](), pic, prompt: pic ? null : label(x), promptIt: !named(x), answer: words, after: words, grade,
        about: "The learner saw " + seenAs(x) + " and had to write it in Italian. Correct answer: " + quote(words) + "." +
          (also.length ? " Also accepted: " + also.slice(0, 8).map(quote).join(", ") + (also.length > 8 ? " and other correct forms" : "") + "." : "") +
          " Spelling is checked strictly; a missing or wrong accent is accepted with a note." });
    }
    throw new RangeError("Basics: no mode " + mode + " for " + x.kind);
  }
  // the alphabet and the countries: letters, spelling, countries, nationalities, capitals, continents
  const MORE = ["letter", "spell", "country", "nat", "cap", "cont"];
  function makeMore(id, x, mode, it, voice, choose, about) {
    const K = x.kind, words = x.text, from = (k, keep) => [x].concat(wrongs(id, x, k, keep)), alsoSay = (also) => (also.length ? " Also accepted: " + also.map(quote).join(", ") + "." : "");
    const named3 = K === "country" || K === "cont";
    if (K === "letter" || named3) {
      if (mode === "hear") {
        // the voice says the letter's NAME ("acca"), never the bare letter
        const c = choose(from(3), label, K === "letter");
        return Object.assign(it, { type: "choice", ask: (voice ? ASK.hear : ASK.read)[K](), prompt: voice ? null : words, promptIt: true, audio: voice ? words : null, hidden: voice,
          options: c.options, answer: c.answer, after: label(x) + " = " + words, sayAfter: words,
          about: about("The learner " + (voice ? "heard" : "read") + " " + quote(words) + " and had to pick " + FOUND[K] + ".", c, K === "letter" ? x.show : quote(meaningEn(x))) });
      }
      if (mode === "pick") {
        const c = choose(from(3), (y) => y.text, true);
        return Object.assign(it, { type: "choice", ask: K === "letter" ? t("What is this letter called?") : t("How do you say this in Italian?"), prompt: label(x), promptIt: K === "letter",
          options: c.options, answer: c.answer, after: label(x) + " = " + words, sayAfter: words,
          about: about("The learner saw " + seenAs(x) + " and had to pick its Italian name.", c, quote(words)) });
      }
      if (mode === "where" && K === "cont") {
        // a country of that continent (la Russia and la Turchia, in two, are never asked)
        const row = any(COUNTRIES.filter((r) => r[4] === x.i)), c = choose(from(3), (y) => y.text, true);
        return Object.assign(it, { type: "choice", ask: t("Which continent is it in?"), prompt: row[0], promptIt: true, options: c.options, answer: c.answer,
          after: row[0] + ": " + words, sayAfter: words, basics: Object.assign(it.basics, { country: row[0] }),
          about: about("The learner saw the country " + quote(row[0]) + " and had to pick the continent it is in.", c, quote(words)) });
      }
      if (mode === "write") {
        return Object.assign(it, { type: "type", ask: K === "letter" ? t("Write the name of this letter") : t("Write it in Italian, with its article"), prompt: label(x), promptIt: K === "letter",
          answer: words, after: K === "letter" ? x.show + " = " + words : words, sayAfter: words, grade: (g) => check(x, g),
          about: "The learner saw " + seenAs(x) + " and had to write " + (K === "letter" ? "the name of the letter" : "it in Italian with its article") + ". Correct answer: " + quote(words) + "." + alsoSay(alts(x)) +
            (named3 ? " Without the article it is accepted with a note." : "") + " Spelling is checked strictly." });
      }
    }
    if (K === "nat") {
      const prompt = x.show + " È ___.";
      if (mode === "pick") {
        // wrong options for the same person, or the same country for the other one (tedesco for "Lei")
        const c = choose(from(3, (y) => y.f === x.f || y.c === x.c), (y) => y.text, true);
        return Object.assign(it, { type: "choice", ask: t("Fill the gap"), prompt, promptIt: true, options: c.options, answer: c.answer, after: x.say, sayAfter: x.say,
          about: about("The learner had to complete " + quote(prompt) + " with the nationality.", c, quote(words)) });
      }
      if (mode === "write") {
        const other = items(id)[x.i ^ 1];
        const grade = (g) => { const r = check(x, g); return r === "no" && other.text !== words && check(other, g) !== "no" ? { g: "no", note: t("Right nationality, but check the ending: is it a man or a woman?") } : r; };
        return Object.assign(it, { type: "type", ask: t("Write the missing word"), prompt, promptIt: true, answer: words, after: x.say, sayAfter: x.say, grade,
          about: "The learner had to complete " + quote(prompt) + " with the nationality. Correct answer: " + quote(words) + "." + alsoSay(alts(x)) + " Spelling is checked strictly." });
      }
    }
    if (K === "cap") {
      const prompt = x.show + " è la capitale ___.", [a, noun] = split(COUNTRIES[x.c][0]);
      if (mode === "pick") {
        const c = choose(from(3), (y) => y.text, true);
        return Object.assign(it, { type: "choice", ask: t("Fill the gap"), prompt, promptIt: true, options: c.options, answer: c.answer, after: x.say, sayAfter: x.say,
          about: about("The learner had to complete " + quote(prompt) + " with the country.", c, quote(words)) });
      }
      if (mode === "prep") {
        // di + the article: the right one and three others; the wrong word is only an option, never shown in the sentence
        const right = DI[a], o = shuffle([right].concat(shuffle(Object.values(DI).filter((w) => w !== right)).slice(0, 3))), p = x.show + " è la capitale ___ " + noun + ".";
        return Object.assign(it, { type: "choice", ask: t("Fill the gap"), prompt: p, promptIt: true, options: o.map((w) => ({ label: w, it: true })), answer: o.indexOf(right), after: x.say, sayAfter: x.say,
          about: "The learner had to complete " + quote(p) + " (the country is " + quote(COUNTRIES[x.c][0]) + "). Options: " + o.join(" | ") + ". Correct answer: " + quote(x.say) + "." });
      }
      if (mode === "write") {
        // the country without di + its article ("Francia", "di Francia", "la Francia") is wrong, with a note
        const grade = (g) => { const r = check(x, g); return r === "no" && I.strip(prep(g)).split(" ").includes(I.strip(I.norm(noun)).split(" ").pop()) ? { g: "no", note: t("Put **di** and the article together: **della**, **del**, **dell'**, **degli**, **dei**.") } : r; };
        return Object.assign(it, { type: "type", ask: t("Write the missing words"), prompt, promptIt: true, sub: meaning(x), answer: words, after: x.say, sayAfter: x.say, grade,
          about: "The learner had to complete " + quote(prompt) + " (the country: " + meaningEn(x) + "), with di + the article and the country. Correct answer: " + quote(words) + "." + alsoSay(alts(x)) + " Spelling is checked strictly." });
      }
    }
    if (K === "spell") {
      const mail = (y) => /@/.test(y.text) === /@/.test(words);   // names with names, addresses with addresses
      if (mode === "dict") {
        return Object.assign(it, { type: "type", ask: voice ? t("Listen to the spelling and type the word") : t("Read the spelling and type the word"), prompt: voice ? null : x.spelled, promptIt: true,
          audio: voice ? x.spelled : null, inputmode: /@/.test(words) ? "email" : "text", answer: words, after: words + " = " + x.spelled, sayAfter: x.spelled, grade: (g) => checkWord(x, g),
          about: "The learner " + (voice ? "heard" : "read") + " the spelling " + quote(x.spelled) + " and had to type the word. Correct answer: " + quote(words) + "." });
      }
      if (mode === "come") {
        // the telephone alphabet, to recognise only: never typed
        const c = choose(from(3, mail), (y) => y.text, true);
        return Object.assign(it, { type: "choice", ask: voice ? t("Listen. Which name is spelled?") : t("Which name is spelled here?"), prompt: voice ? null : x.come, promptIt: true,
          audio: voice ? x.come : null, hidden: voice, options: c.options, answer: c.answer, after: words + " = " + x.come, sayAfter: x.come,
          about: about("The learner " + (voice ? "heard" : "read") + " " + quote(x.come) + " (a city for each letter) and had to pick the name.", c, quote(words)) });
      }
      if (mode === "pick") {
        const c = choose(from(3, mail), (y) => y.spelled, true);
        return Object.assign(it, { type: "choice", ask: t("Which is the right spelling?"), prompt: words, promptIt: true, options: c.options, answer: c.answer, after: words + " = " + x.spelled, sayAfter: x.spelled,
          about: about("The learner saw " + quote(words) + " and had to pick how it is spelled.", c, quote(x.spelled)) });
      }
      if (mode === "write") {
        return Object.assign(it, { type: "type", ask: t("Spell it: write the names of the letters, one by one"), prompt: words, promptIt: true, answer: x.spelled, after: x.spelled, sayAfter: x.spelled,
          grade: (g) => checkSpelling(x, g),
          about: "The learner saw " + quote(words) + " and had to spell it with the names of the letters. Correct answer: " + quote(x.spelled) + ". Also accepted: vi for v, i greca for y, doppia vu variants, \"doppia\" + a letter for two the same; \"maiuscola\" after the first letter when it is a capital; any separator." });
      }
    }
    throw new RangeError("Basics: no mode " + mode + " for " + K);
  }
  // an afternoon or evening timetable time given in the 12-hour form, with an hour word 1–12 (18:30 "le sei e mezza"):
  // not "mezzogiorno"/"mezzanotte" (the other half of the day, or already plain wrong) and never a 24-hour hour word
  function twelve(x, g) {
    if (x.h <= 12) return false;
    const y = item("clock", x.h - 12, x.m), S = I.strip, sg = S(prep(g)), hours = new Set(Array.from({ length: 12 }, (_, k) => S(hourOf(k + 1))));
    return [y.text].concat(alts(y)).some((f) => {
      const p = S(I.norm(f)).replace(/^(sono|e) /, "").split(/ e | meno | in punto| precis/)[0];
      return hours.has(p) && S(I.norm(f)) === sg;
    });
  }
  // five items to match: Italian on the left, digits, a time or (days and months) the meaning on the right; one item, no misses
  const matchOf = (id, list, o) => {
    const xs = list.map((i) => items(id)[i]), mean = named(xs[0]);
    return { type: "match", nokeys: true, quiet: !!(o && o.quiet), g: voiceOf(id), ask: mean ? undefined : isFace(xs[0]) ? t("Match each time with its digits") : xs[0].kind === "letter" ? t("Match each letter with its name") : t("Match each number with its digits"), ltr: !mean, level: DECKS[id].level,
      basics: { step: id, list, mode: "match" }, pairs: xs.map((x) => [x.text, label(x)]) };
  };
  // the mode misses come back in, and the only one that clears them: writing (every step has it)
  const MISS = "write";
  // does a step have listening questions (so a round without listening is only practice)?
  const listens = (id) => PLAN[id].some((m) => m === "hear" || m === "face" || m === "dict" || m === "come");
  // which items a mode can use
  const FITS = { conv: (x) => x.h >= 13, come: (x) => !!x.come };

  // A round of a step: each mode group is dealt from the step's own record with its own uid, so one item never comes
  // twice in one mode, and every item once before any returns. Up to 2 misses come back first, labelled.
  // the "art" items: about half on the days with another word (il primo, l'otto, l'undici), or "il" would be right 9 times in 10
  const ODD = (x) => x.d === 1 || x.d === 8 || x.d === 11;
  // n1 and n2 are dealt as one pool (ONE): the whole round in one take, so no number is in a round twice, even where a
  // pass through the deck ends and the next begins; n1's round is the whole deck. Misses (up to 2) come back first, written.
  const ONE = ["n1", "n2"];
  function roundOne(id, o) {
    const r = rec(id), D = DECKS[id], plan = PLAN[id], out = [];
    const want = Math.min(D.size, plan.reduce((s, m) => s + (m === "match" ? 5 : 1), 0));
    // the last round's numbers go last in the order (rank), so where a pass ends and the next begins, the next does not
    // start with what was just asked; rank changes only the order, never what counts as dealt
    const last = new Set(r.p || []);
    const got = I.Deal.take("basics-" + id, "d", D.size, want, { rec: r, misses: r.m, missed: Math.min(2, plan.filter((m) => m === MISS).length), rank: (i) => (last.has(i) ? 1 : 0) });
    r.p = got.map((g) => g.i);
    const again = got.filter((g) => g.again), fresh = got.filter((g) => !g.again).map((g) => g.i);
    let back = again.length;   // the written slots the misses take
    for (const m of plan) {
      if (m === "match") { const list = fresh.splice(0, 5); if (list.length >= 2) out.push(matchOf(id, list, o)); else fresh.unshift(...list); continue; }
      if (m === MISS && back > 0) { back--; continue; }
      if (fresh.length) out.push(make(id, fresh.shift(), m, false, o));
    }
    I.Deal.commit();
    return again.map((g) => make(id, g.i, MISS, true, o)).concat(out);
  }
  function round(id, o) {
    need(playable(id), "no round for " + id);
    if (ONE.includes(id)) return roundOne(id, o);
    const r = rec(id), D = DECKS[id], groups = [], out = [], xs = items(id);
    PLAN[id].forEach((m) => { const g = groups.find((x) => x.mode === m); if (g) g.n++; else groups.push({ mode: m, n: 1 }); });
    const firstOne = groups.find((g) => g.mode === MISS);
    for (const g of groups) {
      const fit = FITS[g.mode], pred = fit ? (i) => fit(xs[i]) : undefined, uid = "basics-" + id + "/" + g.mode;
      const got = g.mode === "art"
        ? shuffle(I.Deal.take(uid, "d", D.size, Math.ceil(g.n / 2), { rec: r, pred: (i) => ODD(xs[i]) }).concat(I.Deal.take(uid, "d", D.size, Math.floor(g.n / 2), { rec: r, pred: (i) => !ODD(xs[i]) })))
        : I.Deal.take(uid, "d", D.size, g.mode === "match" ? 5 : g.n, { rec: r, misses: r.m, missed: g === firstOne ? 2 : 0, pred });
      if (g.mode === "match") { if (got.length >= 2) out.push(matchOf(id, got.map((x) => x.i), o)); }
      else got.forEach(({ i, again }) => out.push(make(id, i, g.mode, again, o)));
    }
    I.Deal.commit(); // clears the round's draw sets and saves; its pruning touches only Store.s.deal
    return out.filter((x) => x.again).concat(out.filter((x) => !x.again));
  }

  // Mixed practice: ten items across the steps the learner has passed (at least two), misses first (as writing), no
  // more than three of one mode, at least one written answer. Dealt through each step's own record, so it does not repeat
  // what a step round has just shown. It keeps misses like any round but passes or fails nothing.
  const MIXMIN = 2;
  const passedSteps = () => Object.keys(DECKS).filter(passed);
  function mixed(n, o) {
    const ids = passedSteps(), out = [], count = {}, seen = new Set();
    need(ids.length >= MIXMIN, "mixed practice needs " + MIXMIN + " passed steps");
    n = n || 10;
    const put = (id, i, mode, again) => { const k = id + "/" + i; if (seen.has(k)) return false; seen.add(k); out.push(make(id, i, mode, again, o)); count[mode] = (count[mode] || 0) + 1; return true; };
    // misses first: up to two, written
    shuffle(ids.flatMap((id) => rec(id).m.map((i) => [id, i]))).slice(0, 2).forEach(([id, i]) => put(id, i, MISS, true));
    const modesOf = (id) => [...new Set(PLAN[id])].filter((m) => m !== "match");
    let order = shuffle(ids), k = 0;
    for (let guard = 0; out.length < n && guard < 20 * n; guard++) {
      const id = order[k++ % order.length], xs = items(id);
      // the first new item is written when nothing written came back as a miss
      const left = modesOf(id).filter((m) => (count[m] || 0) < 3), mode = !count[MISS] && left.includes(MISS) ? MISS : any(left.length ? left : modesOf(id));
      if (!mode) continue;
      const fit = FITS[mode];
      const got = I.Deal.take("basics-" + id + "/" + mode, "d", DECKS[id].size, 1, { rec: rec(id), pred: (i) => !seen.has(id + "/" + i) && (!fit || fit(xs[i])) });
      if (got.length) put(id, got[0].i, mode, false);
    }
    I.Deal.commit();
    return out.filter((x) => x.again).concat(shuffle(out.filter((x) => !x.again)));
  }
  // At most two items for a unit's practice round (p2), only from that unit's steps the learner has passed; none (and
  // no random draws) when there is none. They are extras: labelled, and not scored by the runner.
  function forRound(unitId, n) {
    const ids = (UNITS[unitId] || []).filter(passed);
    if (!ids.length) return [];
    const out = [];
    for (let k = 0; k < (n || 2); k++) {
      // each slot: any of the unit's passed steps, any of its modes (but match); random only when a step is passed
      const id = any(ids), mode = any([...new Set(PLAN[id])].filter((m) => m !== "match")), fit = FITS[mode], xs = items(id);
      const got = I.Deal.take("basics-" + id + "/" + mode, "d", DECKS[id].size, 1, { rec: rec(id), pred: (i) => !out.some((x) => x.basics.step === id && x.basics.i === i) && (!fit || fit(xs[i])) });
      if (got.length) out.push(Object.assign(make(id, got[0].i, mode, false), { extra: true, badge: () => I.h("span", t("Extra practice from"), " ", I.h("span.it", { dir: "ltr" }, "Le basi")) }));
    }
    I.Deal.commit();
    return out;
  }

  I.Basics = {
    DAYS, MONTHS, num, numAlt, euro, euroAlt, clock, clockAlt, NOON, MIDNIGHT, time24, time24Alt, date, dateAlt,
    item, alts, DECKS, items, check, checkDigits, checkSpelling, runs, todayTomorrow, sayable, sayOf, card, VOICE, voiceOf, named, LETTERS, SPELL, COUNTRIES, CONTINENTS, CITY, linksFor, UNITS,
    PASS, TITLE, topics, topicOf, playable, name, rules, rulesEn, examples, grid, practised, roundNote, rec, best, passed, topicState, note, finish, forUnit, make, round,
    meaning, label, isFace, face, faceOf, wrongs, mixed, forRound, passedSteps, MIXMIN, PLAN, listens, twelve,
  };
})();
