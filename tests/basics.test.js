// Basics: the generators against expectations written by hand (never by calling the generator again), the strict
// typed-answer check, and the frozen decks. A learner must never be taught "ventiuno", "sono l'una" or "il otto marzo",
// and a right answer must never be marked wrong.
const { chromium } = require('playwright');
const OUT = (process.env.OUT || require('path').join(__dirname, 'out')) + '/'; require('fs').mkdirSync(OUT, { recursive: true });

// the words for 0–99, typed out
const L = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove',
  'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove',
  'venti', 'ventuno', 'ventidue', 'ventitré', 'ventiquattro', 'venticinque', 'ventisei', 'ventisette', 'ventotto', 'ventinove',
  'trenta', 'trentuno', 'trentadue', 'trentatré', 'trentaquattro', 'trentacinque', 'trentasei', 'trentasette', 'trentotto', 'trentanove',
  'quaranta', 'quarantuno', 'quarantadue', 'quarantatré', 'quarantaquattro', 'quarantacinque', 'quarantasei', 'quarantasette', 'quarantotto', 'quarantanove',
  'cinquanta', 'cinquantuno', 'cinquantadue', 'cinquantatré', 'cinquantaquattro', 'cinquantacinque', 'cinquantasei', 'cinquantasette', 'cinquantotto', 'cinquantanove',
  'sessanta', 'sessantuno', 'sessantadue', 'sessantatré', 'sessantaquattro', 'sessantacinque', 'sessantasei', 'sessantasette', 'sessantotto', 'sessantanove',
  'settanta', 'settantuno', 'settantadue', 'settantatré', 'settantaquattro', 'settantacinque', 'settantasei', 'settantasette', 'settantotto', 'settantanove',
  'ottanta', 'ottantuno', 'ottantadue', 'ottantatré', 'ottantaquattro', 'ottantacinque', 'ottantasei', 'ottantasette', 'ottantotto', 'ottantanove',
  'novanta', 'novantuno', 'novantadue', 'novantatré', 'novantaquattro', 'novantacinque', 'novantasei', 'novantasette', 'novantotto', 'novantanove'];
const TRICKY = [[21, 'ventuno'], [23, 'ventitré'], [28, 'ventotto'], [33, 'trentatré'], [38, 'trentotto'], [68, 'sessantotto'],
  [71, 'settantuno'], [83, 'ottantatré'], [100, 'cento'], [101, 'centouno'], [103, 'centotré'], [108, 'centootto'],
  [113, 'centotredici'], [180, 'centottanta'], [188, 'centottantotto'], [280, 'duecentottanta'], [808, 'ottocentootto'],
  [880, 'ottocentottanta'], [1000, 'mille'], [1001, 'milleuno'], [1003, 'milletré'], [1008, 'milleotto'], [1080, 'milleottanta'],
  [1100, 'millecento'], [1861, 'milleottocentosessantuno'], [1990, 'millenovecentonovanta'], [1999, 'millenovecentonovantanove'],
  [2000, 'duemila'], [2001, 'duemilauno'], [2008, 'duemilaotto'], [2023, 'duemilaventitré'], [2026, 'duemilaventisei'],
  [10000, 'diecimila'], [21000, 'ventunomila'], [23000, 'ventitremila'], [28000, 'ventottomila'], [33003, 'trentatremilatré'],
  [100000, 'centomila'], [180000, 'centottantamila'], [999999, 'novecentonovantanovemilanovecentonovantanove'],
  [1000000, 'un milione'], [2000000, 'due milioni'], [1000000000, 'un miliardo']];
// clock faces: the hour phrases and the tails for :00, :05 … :55 ("meno" tails take the next hour)
const FACE_H = ["l'una", 'le due', 'le tre', 'le quattro', 'le cinque', 'le sei', 'le sette', 'le otto', 'le nove', 'le dieci', 'le undici', 'le dodici'];
const FACE_T = ['', 'e cinque', 'e dieci', 'e un quarto', 'e venti', 'e venticinque', 'e mezza', 'e trentacinque', 'meno venti', 'meno un quarto', 'meno dieci', 'meno cinque'];
const FACE_SPOT = [[1, 0, 'È l\'una.'], [12, 45, 'È l\'una meno un quarto.'], [1, 45, 'Sono le due meno un quarto.'], [11, 45, 'Sono le dodici meno un quarto.'],
  [12, 30, 'Sono le dodici e mezza.'], [3, 25, 'Sono le tre e venticinque.'], [6, 35, 'Sono le sei e trentacinque.']];
// timetable: 23 hour phrases and the minute words for :00 … :55
const TT_H = ["l'una", 'le due', 'le tre', 'le quattro', 'le cinque', 'le sei', 'le sette', 'le otto', 'le nove', 'le dieci', 'le undici', 'le dodici',
  'le tredici', 'le quattordici', 'le quindici', 'le sedici', 'le diciassette', 'le diciotto', 'le diciannove', 'le venti', 'le ventuno', 'le ventidue', 'le ventitré'];
const TT_M = ['', 'cinque', 'dieci', 'quindici', 'venti', 'venticinque', 'trenta', 'trentacinque', 'quaranta', 'quarantacinque', 'cinquanta', 'cinquantacinque'];
const TT_SPOT = [[13, 0, 'le tredici'], [1, 30, "l'una e trenta"], [21, 15, 'le ventuno e quindici'], [23, 45, 'le ventitré e quarantacinque'], [20, 20, 'le venti e venti']];
// dates: the 31 day phrases, the months and their lengths in a leap year
const DAY_P = ['il primo', 'il due', 'il tre', 'il quattro', 'il cinque', 'il sei', 'il sette', "l'otto", 'il nove', 'il dieci', "l'undici", 'il dodici',
  'il tredici', 'il quattordici', 'il quindici', 'il sedici', 'il diciassette', 'il diciotto', 'il diciannove', 'il venti', 'il ventuno', 'il ventidue',
  'il ventitré', 'il ventiquattro', 'il venticinque', 'il ventisei', 'il ventisette', 'il ventotto', 'il ventinove', 'il trenta', 'il trentuno'];
const MON = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const MLEN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const DATE_SPOT = [[1, 5, 'il primo maggio'], [2, 6, 'il due giugno'], [8, 3, "l'otto marzo"], [11, 6, "l'undici giugno"], [18, 8, 'il diciotto agosto'],
  [3, 10, 'il tre ottobre'], [23, 12, 'il ventitré dicembre'], [29, 2, 'il ventinove febbraio']];
// typed answers: [item, given, expected result]
const TYPED = [
  [['num', 23], 'ventitré', 'ok'], [['num', 23], 'ventitre', 'accent'], [['num', 23], 'ventitrè', 'accent'], [['num', 23], 'venti tre', 'joined'], [['num', 23], 'ventitrei', 'no'],
  [['num', 21], 'ventiuno', 'no'], [['num', 28], 'ventiotto', 'no'], [['num', 38], 'trentaotto', 'no'],
  [['num', 4], 'quatro', 'no'], [['num', 17], 'diciasette', 'no'], [['num', 19], 'dicianove', 'no'],
  [['num', 101], 'centuno', 'alt'], [['num', 108], 'centotto', 'alt'], [['num', 180], 'centoottanta', 'alt'],
  [['num', 100], 'unocento', 'no'], [['num', 2000], 'duemille', 'no'], [['num', 1000], 'unomila', 'no'], [['num', 1000], 'un mille', 'no'],
  [['clock', 6, 30], 'Sono le sei e mezza', 'ok'], [['clock', 6, 30], 'SONO LE SEI E MEZZA!', 'ok'], [['clock', 6, 30], 'sono le sei e mezza.', 'ok'],
  [['clock', 6, 30], 'le sei e mezza', 'alt'], [['clock', 6, 30], 'sono le sei e mezzo', 'alt'], [['clock', 6, 30], 'sono le sei e trenta', 'alt'],
  [['clock', 6, 30], 'sono le diciotto e trenta', 'alt'],
  [['clock', 6, 30], 'è le sei e mezza', 'no'], [['clock', 6, 30], 'sono sei e mezza', 'no'], [['clock', 6, 30], 'sei e mezza', 'no'], [['clock', 6, 30], 'sono le sette e mezza', 'no'],
  [['clock', 1, 0], "è l'una", 'ok'], [['clock', 1, 0], "e l'una", 'accent'], [['clock', 1, 0], "E' l'una", 'ok'], [['clock', 1, 0], "È l' una.", 'ok'], [['clock', 1, 0], 'sono le tredici', 'alt'],
  [['clock', 1, 0], "sono l'una", 'no'], [['clock', 1, 0], 'sono le una', 'no'], [['clock', 1, 0], "è l'uno", 'no'],
  [['clock', 6, 45], 'sono le sette meno un quarto', 'ok'], [['clock', 6, 45], 'sono le sei e quarantacinque', 'alt'], [['clock', 6, 45], 'sono le sei e tre quarti', 'alt'],
  [['clock', 6, 45], 'sono le sette meno quindici', 'alt'],
  [['clock', 6, 45], 'sono le sette meno quarto', 'alt'], [['clock', 6, 45], 'le sette meno quarto', 'alt'], [['clock', 12, 45], "è l'una meno quarto", 'alt'],
  [['clock', 6, 45], 'sono le sei meno un quarto', 'no'], [['clock', 6, 45], 'sono le sette e un quarto', 'no'], [['clock', 6, 45], 'sono le sei meno quarto', 'no'],
  [['clock', 6, 0], 'sono le sei', 'ok'], [['clock', 6, 0], 'sono le sei in punto', 'alt'], [['clock', 6, 0], 'le sei in punto', 'alt'], [['clock', 1, 0], "è l'una in punto", 'alt'],
  [['clock', 12, 0], 'è mezzogiorno in punto', 'alt'], [['clock', 12, 0], 'è mezzanotte in punto', 'alt'], [['clock', 6, 30], 'sono le sei e mezza in punto', 'no'], [['clock', 6, 5], 'sono le sei in punto', 'no'],
  [['noon'], 'è mezzogiorno in punto', 'alt'], [['noon'], 'sono le dodici in punto', 'alt'], [['midnight'], 'è mezzanotte in punto', 'alt'], [['midnight'], 'mezzanotte in punto', 'alt'],
  [['time24', 18, 0], 'le diciotto in punto', 'alt'], [['time24', 18, 30], 'le diciotto in punto', 'no'],
  [['num', 21000], 'ventunomila', 'ok'], [['num', 21000], 'ventunmila', 'alt'], [['num', 21000], 'ventun mila', 'joined'], [['num', 31005], 'trentunmilacinque', 'alt'],
  [['num', 101000], 'centunmila', 'alt'], [['num', 101000], 'centounomila', 'ok'], [['num', 11000], 'undicimila', 'ok'], [['num', 11000], 'undicmila', 'no'], [['num', 1000], 'unmila', 'no'],
  [['noon'], 'è mezzogiorno', 'ok'], [['noon'], 'sono le dodici', 'alt'], [['noon'], 'è mezzanotte', 'no'], [['noon'], 'sono mezzogiorno', 'no'],
  [['midnight'], 'sono le dodici', 'alt'], [['midnight'], 'è mezzogiorno', 'no'],
  [['time24', 18, 30], 'le diciotto e trenta', 'ok'], [['time24', 18, 30], 'alle diciotto e trenta', 'alt'], [['time24', 18, 30], 'le diciotto e mezza', 'alt'],
  [['time24', 18, 30], 'le sei e mezza', 'no'], [['time24', 18, 30], 'le sedici e trenta', 'no'],
  [['date', 8, 3], "l'otto marzo", 'ok'], [['date', 8, 3], "L'otto Marzo", 'ok'], [['date', 8, 3], 'l’otto marzo', 'ok'], [['date', 8, 3], "l'otto di marzo", 'alt'],
  [['date', 8, 3], 'il otto marzo', 'no'], [['date', 8, 3], 'lo otto marzo', 'no'], [['date', 8, 3], 'otto marzo', 'bare'], [['date', 8, 3], "l'ottavo marzo", 'no'],
  [['date', 1, 5], 'il primo maggio', 'ok'], [['date', 1, 5], 'il primo di maggio', 'alt'],
  [['date', 1, 5], "l'uno maggio", 'no'], [['date', 1, 5], 'il uno maggio', 'no'], [['date', 1, 5], 'primo maggio', 'bare'],
  [['euro', 21, 0], 'ventuno euro', 'ok'], [['euro', 21, 0], 'ventun euro', 'alt'], [['euro', 2, 50], 'due euro e cinquanta', 'ok'],
  [['euro', 2, 50], 'due euro e cinquanta centesimi', 'alt'], [['euro', 2, 50], 'due e cinquanta', 'alt'], [['euro', 1, 50], 'uno e cinquanta', 'alt'],
  [['euro', 2, 0], 'due euri', 'no'], [['euro', 2, 50], 'due euri e cinquanta', 'no'], [['euro', 1, 0], 'uno euro', 'no'], [['euro', 21, 0], 'uno euro', 'no'],
  [['euro', 2, 50], 'due euro cinquanta', 'no'],
  [['day', 0], 'lunedi', 'accent'], [['day', 0], 'Lunedì', 'ok'], [['day', 0], 'martedì', 'no'],
  // review round of slices 1-3: an apostrophe for the accent
  [['num', 23], "ventitre'", 'accent'], [['num', 33], "trentatre'", 'accent'], [['day', 0], "lunedi'", 'accent'], [['date', 23, 12], "il ventitre' dicembre", 'accent'],
  [['time24', 23, 45], "le ventitre' e quarantacinque", 'accent'], [['day', 4], "venerdi'.", 'accent'],
  // prices: e mezzo, cent
  [['euro', 1, 50], 'un euro e mezzo', 'alt'], [['euro', 2, 50], 'due euro e mezzo', 'alt'], [['euro', 21, 50], 'ventun euro e mezzo', 'alt'], [['euro', 1, 50], 'uno e mezzo', 'alt'],
  [['euro', 2, 50], 'due e mezzo', 'alt'], [['euro', 2, 50], 'due euro e cinquanta cent', 'alt'], [['euro', 2, 40], 'due euro e mezzo', 'no'], [['euro', 2, 50], 'due euro e mezza', 'no'],
  // timetable
  [['time24', 12, 0], 'mezzogiorno', 'alt'], [['time24', 12, 0], 'è mezzogiorno', 'alt'], [['time24', 12, 30], 'mezzogiorno e mezza', 'alt'], [['time24', 12, 30], 'mezzogiorno e mezzo', 'alt'],
  [['time24', 18, 30], 'diciotto e trenta', 'alt'], [['time24', 13, 0], 'tredici', 'alt'], [['time24', 18, 30], 'le ore diciotto e trenta', 'alt'],
  [['time24', 8, 45], 'le nove meno un quarto', 'alt'], [['time24', 7, 40], 'le otto meno venti', 'alt'], [['time24', 8, 15], 'le otto e un quarto', 'alt'],
  // "meno" with the next hour in the same 24-hour clock, as 08:45 le nove meno un quarto; never the other half of the day
  [['time24', 20, 45], 'le ventuno meno un quarto', 'alt'], [['time24', 19, 40], 'le venti meno venti', 'alt'], [['time24', 12, 45], 'le tredici meno un quarto', 'alt'], [['time24', 12, 45], "l'una meno un quarto", 'alt'],
  [['time24', 23, 45], 'mezzogiorno meno un quarto', 'no'], [['time24', 23, 45], 'mezzanotte meno un quarto', 'alt'], [['time24', 23, 45], 'le ventiquattro meno un quarto', 'no'],
  [['time24', 12, 30], 'mezzanotte e mezza', 'no'], [['time24', 12, 0], 'mezzanotte', 'no'], [['time24', 0 + 18, 0], 'mezzogiorno', 'no'], [['time24', 8, 45], 'le otto meno un quarto', 'no'],
  // clock
  [['clock', 6, 15], 'sono le sei e quarto', 'alt'], [['clock', 2, 0], 'sono le due precise', 'alt'], [['clock', 1, 0], "è l'una precisa", 'alt'], [['clock', 2, 30], 'sono le due precise', 'no'],
  [['clock', 6, 45], 'manca un quarto alle sette', 'no'],
  // dates
  [['date', 3, 10], 'tre ottobre', 'bare'], [['date', 1, 4], "il primo d'aprile", 'alt'], [['date', 8, 8], "l'otto d'agosto", 'alt'], [['date', 8, 3], "l'otto d'marzo", 'no'],
  // a number written apart inside a longer answer
  [['date', 23, 12], 'il venti tre dicembre', 'joined'], [['clock', 6, 25], 'sono le sei e venti cinque', 'joined'], [['time24', 23, 45], 'le venti tre e quarantacinque', 'joined'],
  [['num', 1990, true], 'mille novecento novanta', 'joined'], [['num', 2000], 'due mila', 'joined'],
  // numbers: the spoken "e"
  [['num', 101], 'cento e uno', 'alt'], [['num', 1001], 'mille e uno', 'alt'], [['num', 2001], 'duemila e uno', 'alt'], [['num', 1100], 'mille e cento', 'alt'], [['num', 120], 'cento e venti', 'no'],
  // not "joined": right only as two words, or cut anywhere
  [['num', 1000000], 'unmilione', 'no'], [['num', 2000000], 'duemilioni', 'no'], [['euro', 1, 0], 'uneuro', 'no'], [['euro', 2, 0], 'dueeuro', 'no'],
  // review round 2: noon and midnight by name, hyphens, things that must stay wrong
  [['time24', 11, 45], 'mezzogiorno meno un quarto', 'alt'], [['time24', 12, 30], 'mezzogiorno e trenta', 'alt'], [['time24', 12, 30], 'mezzogiorno e mezza', 'alt'],
  [['time24', 12, 15], 'mezzogiorno e un quarto', 'alt'], [['time24', 23, 45], 'mezzanotte meno un quarto', 'alt'], [['time24', 23, 45], 'è mezzanotte meno un quarto', 'alt'],
  [['time24', 12, 45], 'mezzogiorno e tre quarti', 'no'], [['time24', 12, 0], 'mezzogiorno preciso', 'no'], [['time24', 13, 45], 'mezzogiorno meno un quarto', 'no'], [['time24', 11, 45], 'mezzanotte meno un quarto', 'no'],
  [['clock', 11, 45], 'È mezzogiorno meno un quarto', 'alt'], [['clock', 12, 30], 'è mezzogiorno e mezza', 'alt'], [['clock', 12, 15], 'è mezzogiorno e un quarto', 'alt'],
  [['num', 22], 'venti-due', 'joined'], [['num', 22], 'venti - due', 'joined'], [['num', 22], 'venti -due', 'joined'], [['time24', 20, 45], 'le nove meno un quarto', 'no'], [['num', 1990, true], 'mille e novecentonovanta', 'no'],
  [['time24', 18, 30], 'le sei e mezza', 'no'], [['time24', 6, 30], 'le sei e mezza', 'alt'],
  [['num', 9], 'no ve', 'no'], [['num', 4], 'qu attro', 'no'], [['num', 21], 'vent uno', 'no'], [['num', 21], 'venti uno', 'no'],
];
const DIGITS = [
  [['num', 23], '23', 'ok'], [['num', 23], '32', 'no'], [['num', 10000], '10.000', 'ok'], [['num', 10000], '10 000', 'ok'], [['num', 1000000000], '1.000.000.000', 'ok'],
  [['num', 1990, true], '1990', 'ok'], [['num', 20], '20,0', 'no'],
  [['euro', 4, 20], '4,20', 'ok'], [['euro', 4, 20], '4.20', 'ok'], [['euro', 4, 20], '4,20 €', 'ok'], [['euro', 4, 20], '€4,20', 'ok'], [['euro', 4, 20], '4,2', 'no'], [['euro', 4, 0], '4', 'ok'],
  [['clock', 6, 45], '6:45', 'ok'], [['clock', 6, 45], '6.45', 'ok'], [['clock', 6, 45], '06:45', 'ok'], [['clock', 6, 45], '18:45', 'ok'], [['clock', 6, 45], '7:45', 'no'], [['clock', 6, 45], '645', 'no'],
  [['time24', 18, 30], '18:30', 'ok'], [['time24', 18, 30], '6:30', 'no'], [['time24', 9, 5], '09:05', 'ok'], [['time24', 9, 5], '9.05', 'ok'], [['time24', 9, 5], '9,05', 'ok'],
  [['num', 7], '07', 'ok'], [['num', 1], '1.0', 'no'], [['num', 10], '1.0', 'no'], [['num', 1000], '1.000', 'ok'], [['num', 1000], '10.00', 'no'],
];
// deck sizes and checksums (FNV-1a of the canonical texts joined by "\n"): a reorder or a changed word fails here
// (recorded 2026-12-10, after the generators had passed group A)
const DECKS = { n1: [21, 2314744332], n2: [80, 3334012506], n3: [500, 3922668077], n4: [899, 4201970629], n5: [227, 1390923663], d1: [7, 3192585769],
  m1: [12, 2357014997], m2: [366, 93266757], t1: [13, 4063175296], t2: [36, 665291810], t3: [132, 2022580360], t4: [276, 446901793],
  // the alphabet and countries (recorded 2026-12-10)
  l1: [26, 4089458929], l2: [33, 3777956171], c1: [29, 3893319027], c2: [58, 1726128343], c3: [29, 3276653958], c4: [6, 3537708182] };

// the alphabet, typed out: the letters' names, spellings, the "di" + article of every capital
const LETTER_N = ['a', 'bi', 'ci', 'di', 'e', 'effe', 'gi', 'acca', 'i', 'i lunga', 'cappa', 'elle', 'emme', 'enne', 'o', 'pi', 'cu', 'erre', 'esse', 'ti', 'u', 'vu', 'doppia vu', 'ics', 'ipsilon', 'zeta'];
const SPELL_SPOT = [[10, 'Rossi', 'erre, o, esse, esse, i', 'erre come Roma, o come Otranto, esse come Savona, esse come Savona, i come Imola'],
  [4, 'Chiara', 'ci, acca, i, a, erre, a', 'ci come Como, acca come hotel, i come Imola, a come Ancona, erre come Roma, a come Ancona'],
  [23, 'Walter', 'doppia vu, a, elle, ti, e, erre', null], [25, 'Yuri', 'ipsilon, u, erre, i', null], [27, 'De Luca', 'di, e, spazio, elle maiuscola, u, ci, a', null],
  [28, "D'Amico", "di, apostrofo, a maiuscola, emme, i, ci, o", null],
  [30, 'marco-bianchi@esempio.it', 'emme, a, erre, ci, o, trattino, bi, i, a, enne, ci, acca, i, chiocciola, esempio punto it', null]];
const SPELLING = [[10, 'erre, o, esse, esse, i', 'ok'], [10, 'erre o esse esse i', 'ok'], [10, 'Erre-O-Esse-Esse-I.', 'ok'], [10, 'erre, o, doppia esse, i', 'alt'],
  [10, 'erre o esse i', 'no'], [10, 'r o s s i', 'no'], [10, 'erre o esse esse', 'no'], [10, 'erre o esse esse i i', 'no'], [7, 'emme a doppia ti e o', 'alt'],
  [24, 'cappa, e, vu, i, enne', 'ok'], [24, 'kappa e vi i enne', 'alt'], [24, 'ci e vu i enne', 'no'], [23, 'vu doppia a elle ti e erre', 'alt'], [23, 'vu a elle ti e erre', 'no'],
  [25, 'i greca u erre i', 'alt'], [22, 'i a ci o pi o', 'no'], [22, 'i lunga a ci o pi o', 'ok'], [28, 'di apostrofo a maiuscola emme i ci o', 'ok'], [28, 'di apostrofo a emme i ci o', 'no'],
  [28, 'di, apostrofo, doppia a maiuscola', 'no'], [27, 'di e elle maiuscola u ci a', 'no'],
  [29, 'a enne enne a punto erre o esse esse i chiocciola esempio punto it', 'ok'], [29, 'a, doppia enne, a, punto, erre, o, doppia esse, i, chiocciola, esempio punto it', 'alt'],
  [29, 'a enne enne a punto erre o esse esse i chiocciola esempio it', 'no'], [29, 'a enne enne a erre o esse esse i chiocciola esempio punto it', 'no'], [29, 'a enne enne a punto erre o esse esse i @ esempio punto it', 'no']];
const CAP_OF = ["dell'Argentina", "dell'Australia", "dell'Austria", 'del Belgio', 'del Brasile', 'del Canada', 'della Cina', "dell'Egitto", 'della Francia', 'della Germania',
  'del Giappone', 'della Grecia', "dell'India", "dell'Inghilterra", "dell'Irlanda", "dell'Italia", 'del Marocco', 'del Messico', 'del Perù', 'della Polonia', 'del Portogallo',
  'della Russia', 'della Spagna', 'degli Stati Uniti', 'della Svezia', 'della Svizzera', 'della Tunisia', 'della Turchia', 'dei Paesi Bassi'];
const SAY_SPOT = [['c2', 18, 'Lui è di Berlino. È tedesco.'], ['c2', 19, 'Lei è di Berlino. È tedesca.'], ['c2', 15, 'Lei è del Cairo. È egiziana.'], ['c2', 7, 'Lei è di Bruxelles. È belga.'],
  ['c2', 47, 'Lei è di Washington. È statunitense.'], ['c2', 57, 'Lei è di Amsterdam. È olandese.'], ['c2', 22, 'Lui è di Atene. È greco.'], ['c2', 39, 'Lei è di Varsavia. È polacca.'],
  ['c3', 7, "Il Cairo è la capitale dell'Egitto."], ['c3', 17, 'Città del Messico è la capitale del Messico.'], ['c3', 23, 'Washington è la capitale degli Stati Uniti.']];
TYPED.push(
  [['letter', 21], 'vu', 'ok'], [['letter', 21], 'vi', 'alt'], [['letter', 21], 'v', 'no'], [['letter', 24], 'i greca', 'alt'], [['letter', 24], 'ìpsilon', 'alt'], [['letter', 24], 'Ipsilon', 'ok'],
  [['letter', 22], 'doppia vi', 'alt'], [['letter', 22], 'vu doppia', 'alt'], [['letter', 22], 'doppia', 'no'], [['letter', 9], 'i lunga', 'ok'], [['letter', 9], 'i', 'no'], [['letter', 8], 'i lunga', 'no'],
  [['letter', 7], 'acca', 'ok'], [['letter', 7], 'aca', 'no'], [['letter', 16], 'qu', 'no'], [['letter', 10], 'kappa', 'alt'], [['letter', 23], 'ics', 'ok'], [['letter', 25], 'zeta', 'ok'],
  [['country', 9], 'la Germania', 'ok'], [['country', 9], 'Germania', 'bare'], [['country', 9], 'il Germania', 'no'], [['country', 23], 'gli Stati Uniti', 'ok'], [['country', 23], 'Stati Uniti', 'bare'],
  [['country', 23], 'i Stati Uniti', 'no'], [['country', 28], "l'Olanda", 'alt'], [['country', 28], 'i paesi bassi', 'ok'], [['country', 18], 'il Peru', 'accent'], [['country', 13], 'il Regno Unito', 'no'],
  [['country', 5], 'la Canada', 'no'], [['country', 15], "l' Italia", 'ok'],
  [['nat', 18], 'tedesco', 'ok'], [['nat', 19], 'tedesca', 'ok'], [['nat', 19], 'tedesco', 'no'], [['nat', 47], 'americana', 'alt'], [['nat', 46], 'americano', 'alt'], [['nat', 46], 'americana', 'no'],
  [['nat', 16], 'francese', 'ok'], [['nat', 17], 'francesa', 'no'], [['nat', 7], 'belga', 'ok'], [['nat', 26], 'inglese', 'ok'], [['nat', 26], 'britannico', 'no'], [['nat', 56], 'olandese', 'ok'],
  [['cap', 8], 'della Francia', 'ok'], [['cap', 8], 'di Francia', 'no'], [['cap', 8], 'del Francia', 'no'], [['cap', 15], "dell'Italia", 'ok'], [['cap', 15], "dell' Italia", 'ok'], [['cap', 15], 'della Italia', 'no'],
  [['cap', 23], 'degli Stati Uniti', 'ok'], [['cap', 23], 'dei Stati Uniti', 'no'], [['cap', 28], 'dei Paesi Bassi', 'ok'], [['cap', 28], "dell'Olanda", 'alt'], [['cap', 13], 'del Regno Unito', 'alt'],
  [['cap', 18], 'del Peru', 'accent'], [['cap', 7], "dell'Egitto", 'ok'],
  [['cont', 3], 'il Nord America', 'ok'], [['cont', 3], "l'America del Nord", 'alt'], [['cont', 0], 'Europa', 'bare'], [['cont', 0], 'la Europa', 'no'], [['cont', 4], 'il Nord America', 'no'],
  [['spell', 10], 'Rossi', 'ok'], [['spell', 10], 'rossi', 'ok'], [['spell', 10], 'Rosi', 'no'], [['spell', 28], "D'Amico", 'ok'], [['spell', 28], 'd’amico', 'ok'], [['spell', 28], "D' Amico", 'ok'],
  [['spell', 27], 'De Luca', 'ok'], [['spell', 27], 'Deluca', 'no'], [['spell', 29], 'anna.rossi@esempio.it', 'ok'], [['spell', 29], 'anna rossi@esempio.it', 'no'], [['spell', 29], 'annarossi@esempio.it', 'no']);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const errs = [];
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message));
  // a broken part fails with its name, and the rest of the file still runs
  p.setDefaultTimeout(8000);
  const sec = async (name, f) => { try { await f(); } catch (e) { errs.push(name + ' crashed: ' + String((e && e.message) || e).split('\n')[0]); } };
  try {
  await p.goto((process.env.BASE || 'http://localhost:8765') + '/index.html'); await p.waitForTimeout(500);

  await sec('A-C', async () => errs.push(...await p.evaluate((X) => {
    const I = ITALIANO, B = I.Basics, bad = [], S = I.strip, eq = (what, got, want) => { if (got !== want) bad.push(what + ': got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want)); };
    const throws = (what, f) => { try { f(); bad.push(what + ' should throw'); } catch (e) { if (!(e instanceof RangeError)) bad.push(what + ' threw ' + e); } };

    /* A. generators */
    X.L.forEach((w, n) => eq('num ' + n, B.num(n), w));
    X.TRICKY.forEach(([n, w]) => eq('num ' + n, B.num(n), w));
    // a reader written apart from the generator, from the hand-typed words only
    const W = {}; X.L.forEach((w, i) => { W[S(w)] = i; });
    const read999 = (s) => {
      if (s in W) return W[s];
      const m = s.match(/^(due|tre|quattro|cinque|sei|sette|otto|nove)?cent/); if (!m) return NaN;
      const h = m[1] ? W[m[1]] : 1, rest = s.slice(m[0].length);
      if (rest === 'o') return h * 100;
      const full = rest[0] === 'o' ? W[rest.slice(1)] : undefined, cut = W[rest];
      if (full >= 1 && !(full >= 80 && full <= 89)) return h * 100 + full;
      if (cut >= 80 && cut <= 89) return h * 100 + cut;
      return NaN;
    };
    const read = (s) => {
      if (s.startsWith('mille')) return 1000 + (s.length > 5 ? read999(s.slice(5)) : 0);
      const at = s.lastIndexOf('mila'); if (at < 0) return read999(s);
      const k = read999(s.slice(0, at)); if (!(k >= 2)) return NaN;
      const rest = s.slice(at + 4); return k * 1000 + (rest ? read999(rest) : 0);
    };
    for (const w of ['ventiuno', 'ventiotto', 'trentaotto', 'centoottanta', 'centotto', 'centuno', 'duemille', 'unomila', 'unocento']) if (!Number.isNaN(read(w))) bad.push('the reader accepts ' + w);
    let wrong = 0;
    for (let n = 0; n <= 999999; n++) {
      const w = B.num(n), acc = n % 10 === 3 && n % 100 !== 13 && n > 3;
      if (!/^[a-z]+é?$/.test(w) || read(S(w)) !== n || w.endsWith('é') !== acc || w !== w.normalize('NFC')) { if (wrong++ < 10) bad.push('num ' + n + ' = ' + w); }
    }
    for (const x of [-1, 1.5, NaN, '12', 1000001, 3000000, Infinity, null]) throws('num(' + String(x) + ')', () => B.num(x));
    eq('numAlt 101', JSON.stringify(B.numAlt(101)), '["centuno"]'); eq('numAlt 108', JSON.stringify(B.numAlt(108)), '["centotto"]');
    eq('numAlt 180', JSON.stringify(B.numAlt(180)), '["centoottanta"]'); eq('numAlt 23', JSON.stringify(B.numAlt(23)), '[]');
    // clock faces, all 144
    for (let h = 1; h <= 12; h++) for (let j = 0; j < 12; j++) {
      const H = j >= 8 ? h % 12 + 1 : h, tail = X.FACE_T[j];
      eq('clock ' + h + ':' + 5 * j, B.clock(h, 5 * j), (H === 1 ? 'È ' : 'Sono ') + X.FACE_H[H - 1] + (tail ? ' ' + tail : '') + '.');
    }
    X.FACE_SPOT.forEach(([h, m, w]) => eq('clock ' + h + ':' + m, B.clock(h, m), w));
    for (const [h, m] of [[0, 0], [13, 0], [6, 60], [6, -1], [6, 1.5]]) throws('clock(' + h + ',' + m + ')', () => B.clock(h, m));
    // timetable, all 276
    for (let h = 1; h <= 23; h++) for (let j = 0; j < 12; j++) eq('time24 ' + h + ':' + 5 * j, B.time24(h, 5 * j), X.TT_H[h - 1] + (j ? ' e ' + X.TT_M[j] : ''));
    X.TT_SPOT.forEach(([h, m, w]) => eq('time24 ' + h + ':' + m, B.time24(h, m), w));
    for (const [h, m] of [[0, 30], [24, 0], [12, 60]]) throws('time24(' + h + ',' + m + ')', () => B.time24(h, m));
    // dates, all 366
    let days = 0;
    X.MON.forEach((mo, m) => { for (let d = 1; d <= X.MLEN[m]; d++, days++) eq('date ' + d + '/' + (m + 1), B.date(d, m + 1), X.DAY_P[d - 1] + ' ' + mo); });
    eq('days in the year', days, 366);
    X.DATE_SPOT.forEach(([d, m, w]) => eq('date ' + d + '/' + m, B.date(d, m), w));
    for (const [d, m] of [[30, 2], [31, 4], [0, 1], [1, 13], [1, 0]]) throws('date(' + d + ',' + m + ')', () => B.date(d, m));
    // prices, all 500 of the deck
    for (let e = 1; e <= 50; e++) for (let c = 0; c < 100; c += 10) eq('euro ' + e + ',' + c, B.euro(e, c), (e === 1 ? 'un' : X.L[e]) + ' euro' + (c ? ' e ' + X.L[c] : ''));
    eq('euro 1,00', B.euro(1, 0), 'un euro'); eq('euro 1,50', B.euro(1, 50), 'un euro e cinquanta'); eq('euro 21,00', B.euro(21, 0), 'ventuno euro'); eq('euro 23,90', B.euro(23, 90), 'ventitré euro e novanta');
    for (const [e, c] of [[0, 50], [1000, 0], [2, 100], [2, 5.5]]) throws('euro(' + e + ',' + c + ')', () => B.euro(e, c));
    eq('days', B.DAYS.join(' '), 'lunedì martedì mercoledì giovedì venerdì sabato domenica');
    eq('months', B.MONTHS.join(' '), X.MON.join(' '));
    throws('item day 7', () => B.item('day', 7)); throws('item month 12', () => B.item('month', 12)); throws('item kind', () => B.item('nope'));

    // the alphabet and the countries against the hand-typed lists
    X.LETTER_N.forEach((w, i) => { const x = B.item('letter', i); eq('letter ' + i, x.text + ' ' + x.show, w + ' ' + String.fromCharCode(65 + i)); });
    X.SPELL_SPOT.forEach(([i, w, sp, come]) => { const x = B.item('spell', i); eq('spell ' + w, [x.text, x.spelled, x.come].join(' / '), [w, sp, come].join(' / ')); });
    X.SPELLING.forEach(([i, given, want]) => eq('spelling ' + B.SPELL[i] + ' ' + JSON.stringify(given), B.checkSpelling(B.item('spell', i), given), want));
    X.CAP_OF.forEach((w, i) => eq('capital ' + i, B.item('cap', i).text, w));
    X.SAY_SPOT.forEach(([id, i, w]) => eq(id + ' ' + i, B.items(id)[i].say, w));
    // every country's article and nationality forms: -o/-a, or one form in -e (and belga)
    B.COUNTRIES.forEach(([c, m, f]) => { if (!/^(il|la|gli|i) [A-Z]|^l'[AEIOU]/.test(c) || !(m === f ? /(ese|ense|a)$/.test(m) : m.slice(0, -1) === f.slice(0, -1) && /o$/.test(m) && /a$/.test(f))) bad.push('country row ' + c + ' ' + m + ' ' + f); });
    throws('item letter 26', () => B.item('letter', 26)); throws('item spell', () => B.item('spell', B.SPELL.length)); throws('item nat', () => B.item('nat', 2 * B.COUNTRIES.length));

    /* B. typed answers */
    X.TYPED.forEach(([it, given, want]) => eq('check ' + JSON.stringify(it) + ' ' + JSON.stringify(given), B.check(B.item(...it), given), want));
    X.DIGITS.forEach(([it, given, want]) => eq('checkDigits ' + JSON.stringify(it) + ' ' + JSON.stringify(given), B.checkDigits(B.item(...it), given), want));
    // no item accepts another item's canonical form; no alternative is another item's canonical form
    const ids = Object.keys(B.DECKS);
    for (const id of ids) {
      // (a nationality in -e is the same word for him and her: two items, one text)
      const xs = B.items(id), canon = new Map(xs.map((x) => [I.norm(x.text), x.i])), same = (a, o) => a.kind === 'nat' && o.c === a.c;
      if (canon.size !== xs.length - xs.filter((x) => x.kind === 'nat' && x.f && x.text === xs[x.i - 1].text).length) bad.push(id + ': two items say the same');
      for (const a of xs) {
        for (const alt of B.alts(a)) if (canon.has(I.norm(alt)) && !same(a, xs[canon.get(I.norm(alt))])) bad.push(id + ': ' + a.text + ' accepts ' + alt + ', which is item ' + canon.get(I.norm(alt)));
        if (B.check(a, a.text) !== 'ok') bad.push(id + ': ' + a.text + ' does not accept itself');
        for (const alt of B.alts(a)) if (B.check(a, alt) !== 'alt') bad.push(id + ': ' + a.text + ' gives ' + B.check(a, alt) + ' for its alternative ' + alt);
        // all pairs in decks up to 400; in bigger ones the near neighbours and 200 others
        const others = xs.length <= 400 ? xs : [-10, -1, 1, 10].map((d) => xs[a.i + d]).concat(Array.from({ length: 200 }, (_, k) => xs[(a.i * 7919 + k * 104729) % xs.length]));
        for (const o of others) if (o && o !== a && !(same(a, o) && o.text === a.text) && B.check(a, o.text) !== 'no') bad.push(id + ': ' + a.text + ' accepts ' + o.text);
      }
    }

    /* C. decks and everything that can be said */
    const fnv = (str) => { let x = 2166136261; for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x; };
    const sums = {};
    for (const id of ids) sums[id] = [B.items(id).length, fnv(B.items(id).map((x) => x.text).join('\n'))];
    if (JSON.stringify(Object.keys(sums)) !== JSON.stringify(Object.keys(X.DECKS))) bad.push('steps: ' + Object.keys(sums));
    for (const id in X.DECKS) { eq(id + ' size', sums[id][0], X.DECKS[id][0]); eq(id + ' checksum', sums[id][1], X.DECKS[id][1]); eq(id + ' declared size', B.DECKS[id].size, X.DECKS[id][0]); }
    const n5 = B.items('n5');
    eq('n5 years', n5.filter((x) => x.year).length, 129);
    eq('n5 shows', [n5[0].show, n5.find((x) => x.n === 1990).show, n5.find((x) => x.n === 10000).show, n5[n5.length - 1].show].join(' '), '1000 1990 10.000 1.000.000.000');
    eq('n3 show', B.items('n3')[32].show, '4,20 €'); eq('m2 show', B.items('m2')[31 + 29 + 2].show + ' ' + B.items('m2')[31 + 29 + 2].long, '3/3 3 marzo');
    eq('t1 ends', B.items('t1').slice(10).map((x) => x.text + ' ' + x.show).join(' | '), 'Sono le undici. 11:00 | È mezzogiorno. 12:00 | È mezzanotte. 00:00');
    eq('t4 show', B.items('t4')[17 * 12 + 6].show, '18:30');
    const sayV = B.sayable(), say = sayV.map((x) => x.text);
    eq('sayable count', say.length, 2762);
    if (new Set(say).size !== say.length) bad.push('sayable has duplicates');
    // one voice per topic (the owner's rule: the letters, the numbers … never alternate voices): every text of a topic's
    // steps, and the runs and "Oggi è …", in that topic's voice from the one table
    const voiceSay = new Map(sayV.map((x) => [x.text, x.g]));
    if (JSON.stringify(Object.keys(B.VOICE)) !== JSON.stringify(B.topics().map((tp) => tp.id)) || Object.values(B.VOICE).some((g) => !['m', 'f'].includes(g))) bad.push('VOICE: ' + JSON.stringify(B.VOICE));
    for (const tp of B.topics()) {
      const gs = new Set();
      for (const id of tp.steps) { if (B.voiceOf(id) !== B.VOICE[tp.id]) bad.push(id + ': voiceOf ' + B.voiceOf(id)); B.items(id).forEach((x) => B.sayOf(x).forEach((t) => gs.add(voiceSay.get(t)))); }
      if (gs.size !== 1 || !gs.has(B.VOICE[tp.id])) bad.push(tp.id + ': sayable voices ' + [...gs]);
    }
    B.runs().concat([0, 1, 2, 3, 4, 5, 6].map(B.todayTomorrow)).forEach((t) => { if (![B.VOICE.days, B.VOICE.dates].includes(voiceSay.get(t))) bad.push('run voice: ' + t); });
    // a spelling is long ("... chiocciola, esempio punto it"); no word to spell is ever said as it is written
    const spells = new Set(B.items('l2').flatMap((x) => [x.spelled, x.come]));
    B.items('l2').forEach((x) => { if (say.includes(x.text)) bad.push('sayable has the word to spell ' + x.text); });
    B.items('l1').forEach((x) => { if (say.includes(x.show)) bad.push('sayable has the bare letter ' + x.show); });
    say.forEach((x) => {
      // the full week in order, with commas for the pauses, is the one text over 60 characters (62)
      if (/\d/.test(x) || (x.length > 62 && !spells.has(x)) || /[@]/.test(x) || I.spoken(x) !== x || x !== x.normalize('NFC') || /[’‘]/.test(x)) bad.push('sayable: ' + x);
    });
    window.__sums = sums; window.__say = [say.length, say.join('').length];
    return bad;
  }, { L, TRICKY, FACE_H, FACE_T, FACE_SPOT, TT_H, TT_M, TT_SPOT, DAY_P, MON, MLEN, DATE_SPOT, TYPED, DIGITS, DECKS, LETTER_N, SPELL_SPOT, SPELLING, CAP_OF, SAY_SPOT })));

  if (process.env.SUMS) console.log(JSON.stringify(await p.evaluate(() => [window.__sums, window.__say])));
  const base = (process.env.BASE || 'http://localhost:8765') + '/index.html';

  /* D. rounds (40 per playable step) and the progress record */
  await sec('D-E', async () => errs.push(...await p.evaluate((LN) => {
    const I = ITALIANO, B = I.Basics, S = I.Store, bad = [], R = I.Rounds;
    window.__sayable = new Set(B.sayable().map((x) => x.text));
    S.s.deal = { 'a1-01': { k: 1, t: I.dayNum(), d: [0, 3] } }; // a unit's record: Basics must leave it as it is
    const dealBefore = JSON.stringify(S.s.deal);
    delete S.s.basics;
    const steps = B.topics().flatMap((tp) => tp.steps);
    if (steps.join() !== 'l1,l2,n1,n2,n3,n4,n5,c1,c2,c3,c4,d1,m1,m2,t1,t2,t3,t4') bad.push('steps: ' + steps);
    const idxs = (r) => r.flatMap((it) => (it.type === 'match' ? it.basics.list : [it.basics.i]));
    const SIZE = { face: 3, art: 3, verb: 3 }, PREPS = ['della', 'del', "dell'", 'degli', 'dei'], joinGap = (p, w) => p.replace('___', w).replace("' ", "'");
    const artOdd = [0, 0], artFirst = [0, 0]; // artFirst: rounds whose first "art" item is on day 1, 8 or 11, of all
    for (const id of steps) {
      let prev = null;
      try {
      for (let k = 0; k < 40; k++) {
        const r = B.round(id), seen = {}, xs = B.items(id);
        const art1 = r.find((it) => it.basics.mode === 'art'); if (art1) { artFirst[1]++; if ([1, 8, 11].includes(xs[art1.basics.i].d)) artFirst[0]++; }
        // no more than four of one mode in ten (every step has three or more modes); n1 asks all 21 numbers, six at most
        const per = {}; r.forEach((it) => { per[it.basics.mode] = (per[it.basics.mode] || 0) + 1; });
        if (Object.keys(per).length >= 3 && Math.max(...Object.values(per)) > (id === 'n1' ? 6 : 4)) bad.push(id + ': a mode too often: ' + JSON.stringify(per));
        if (r.length !== (id === 'n1' ? 21 : 10)) bad.push(id + ': a round of ' + r.length + ' ' + r.map((it) => it.basics.mode));
        // n1 and n2 are dealt as one pool: a number is never twice in a round, whatever the mode
        if ((id === 'n1' || id === 'n2') && new Set(idxs(r)).size !== idxs(r).length) bad.push(id + ': a number twice in one round: ' + idxs(r).sort((a, b) => a - b));
        if (id === 'n1' && idxs(r).slice().sort((a, b) => a - b).join() !== Array.from({ length: 21 }, (_, i) => i).join()) bad.push('n1: a round must ask every number 0-20 once: ' + idxs(r));
        if (r.filter((it) => it.again).length > 2 || r.some((it, j) => it.again && j > 1)) bad.push(id + ': misses must be at most 2, first');
        for (const it of r) {
          if (it.key) bad.push(id + ': an item with a key');
          (it.type === 'match' ? it.basics.list : [it.basics.i]).forEach((i) => { const kk = it.basics.mode + i; if (seen[kk]) bad.push(id + ': item ' + i + ' twice in ' + it.basics.mode); seen[kk] = 1; });
          if (it.type === 'match') {
            if (it.g !== B.voiceOf(id)) bad.push(id + ' match: not in the topic\'s voice: ' + it.g);
            const ok = it.basics.list.every((i, j) => it.pairs[j][0] === xs[i].text && it.pairs[j][1] === B.label(xs[i]));
            if (it.pairs.length !== 5 || new Set(it.pairs.map((x) => x[1])).size !== 5 || new Set(it.pairs.map((x) => x[0])).size !== 5 || !ok || it.ltr !== !B.named(xs[it.basics.list[0]])) bad.push(id + ': match pairs ' + JSON.stringify(it.pairs));
            continue;
          }
          const mode = it.basics.mode, x = xs[it.basics.i], want = mode === 'conv' ? it.basics.target : x;
          if (!it.about || !it.rules || it.level !== B.DECKS[id].level || /undefined|\[object|NaN/.test(it.about + it.rules + (it.prompt || '') + (it.after || '') + (it.ask || ''))) bad.push(id + ': tutor fields of ' + mode + ': ' + it.about);
          if (it.sayAfter && !window.__sayable.has(it.sayAfter)) bad.push(id + ' ' + mode + ': says what sayable() does not list: ' + it.sayAfter);
          if (it.audio && !window.__sayable.has(it.audio)) bad.push(id + ' ' + mode + ': plays what sayable() does not list: ' + it.audio);
          if (it.g !== B.voiceOf(id)) bad.push(id + ' ' + mode + ': not in the topic\'s voice: ' + it.g);
          // a letter is heard by its name ("acca"), never as the bare letter
          if (x.kind === 'letter' && (it.audio || it.sayAfter) && [it.audio, it.sayAfter].some((a) => a && a !== LN[x.i])) bad.push(id + ': the voice is given ' + it.audio + ' / ' + it.sayAfter + ' for ' + x.show);
          if (it.type === 'choice') {
            const labels = it.options.map((o) => o.label), n = SIZE[mode] || 4;
            if (!it.nokeys) bad.push(id + ' ' + mode + ': a Basics choice must not take number keys');
            if (new Set(labels).size !== labels.length || labels.length !== n || !(it.answer >= 0 && it.answer < n)) bad.push(id + ' ' + mode + ': options ' + labels);
            const named = B.named(x);
            if (!it.options.every((o) => o.it === !(mode === 'hear' && named))) bad.push(id + ' ' + mode + ': options must be marked Italian or digits (left to right), meanings not');
            if (mode === 'prep') {
              // di + the article: one of the five, the right one by the country's article, and the sentence the item says
              if (joinGap(it.prompt, labels[it.answer]) !== x.say || it.after !== x.say || it.sayAfter !== x.say || labels[it.answer] !== x.text.split(/ |(?<=')/)[0] || !labels.every((w) => PREPS.includes(w))) bad.push(id + ' prep: ' + it.prompt + ' / ' + labels);
              continue;
            }
            if (mode === 'art' || mode === 'verb') {
              // the wrong word is only an option: what is shown and said after is the item itself
              if (joinGap(it.prompt, labels[it.answer]) !== x.text || it.after !== x.text || it.sayAfter !== x.text) bad.push(id + ' ' + mode + ': ' + it.prompt + ' / ' + labels[it.answer] + ' / ' + it.after);
              if (labels.sort().join() !== (mode === 'verb' ? 'Siamo,Sono,È' : x.d === 1 ? 'primo,un,uno' : "il,l',lo")) bad.push(id + ' ' + mode + ': options ' + labels);
              if (mode === 'art') artOdd[[1, 8, 11].includes(x.d) ? 0 : 1]++;
              continue;
            }
            it.options.forEach((o, j) => {
              const y = o.ref;
              if (!y || B.check(y, y.text) !== 'ok') bad.push(id + ' ' + mode + ': option ' + o.label + ' is not an item of its own');
              else if (!['pick', 'seq', 'next', 'conv', 'come', 'where'].includes(mode) && o.label !== B.label(y)) bad.push(id + ' ' + mode + ': option label ' + o.label + ' is not what its item shows');
              // (a spelling option shows the word spelled out)
              if (['pick', 'seq', 'next', 'conv', 'come', 'where'].includes(mode) && o.label !== (y.kind === 'spell' && mode === 'pick' ? y.spelled : y.text)) bad.push(id + ' ' + mode + ': option label ' + o.label + ' is not its item');
              const acc = B.check(want, y.text) !== 'no' || B.check(y, want.text) !== 'no' || (!named && y.show && B.checkDigits(want, y.show) !== 'no');
              if (acc !== (j === it.answer)) bad.push(id + ' ' + mode + ': option ' + o.label + (acc ? ' is accepted but wrong' : ' is the answer but not accepted') + ' for ' + want.text);
              // (noon and midnight both accept "Sono le dodici.", yet each is a wrong option of the other: only the answer's own forms count)
              if (j !== it.answer && B.alts(want).concat([want.text]).some((a) => I.norm(a) === I.norm(y.text) || B.checkDigits(want, a) !== 'no')) bad.push(id + ' ' + mode + ': wrong option ' + y.text + ' is a form of ' + want.text);
            });
            if (mode === 'face' && !it.options.every((o) => typeof o.node === 'function')) bad.push(id + ': a face option without its clock');
            const deckOf = (y) => (mode === 'conv' ? (want.m ? 't3' : 't1') : id);
            it.options.forEach((o) => { if (o.ref && !B.items(deckOf(o.ref)).some((z) => z.text === o.ref.text)) bad.push(id + ' ' + mode + ': option ' + o.label + ' is not taught by the step'); });
            if (mode === 'seq' && !named) {
              // three terms in step, inside the step's range, leading to the answer
              const val = new Map(xs.map((z) => [z.text, z.n])), sh = it.prompt.split(', ').slice(0, 3).map((w) => val.get(w)), d = sh[1] - sh[0];
              if (sh.length !== 3 || sh.some((v) => v === undefined) || !d || sh[2] - sh[1] !== d || sh[2] + d !== x.n) bad.push(id + ': sequence ' + it.prompt + ' does not lead to ' + x.text);
            }
            if (mode === 'seq' && named) { const sh = it.prompt.split(', ').slice(0, 2); if (it.options.some((o) => sh.includes(o.label))) bad.push(id + ': a shown name is an option: ' + it.prompt); }
          } else if (it.type === 'type') {
            // a word to spell: written as its letters' names
            const typed = it.digits ? x.show : x.kind === 'spell' && mode === 'write' ? x.spelled : x.text;
            if (it.grade(typed) !== 'ok' || it.grade('ciao') !== 'no') bad.push(id + ' ' + mode + ': the typed check of ' + x.text);
            if (!it.digits) { if (it.answer !== typed) bad.push(id + ': what is said after a written answer must be the item'); B.alts(x).forEach((a) => { if (it.grade(a) === 'no') bad.push(id + ': an accepted form is refused: ' + a); }); }
          } else if (it.type === 'build') {
            const run = it.it.split(', '), names = x.kind === 'day' ? B.DAYS : B.MONTHS, s0 = names.indexOf(run[0]);
            if (!B.runs().includes(it.it) || !it.about || /undefined/.test(it.about)) bad.push(id + ': order text or tutor note: ' + it.it + ' / ' + it.about);
            // days: the ask names the first day of the order wanted (a week may start on Sunday elsewhere)
            if (x.kind === 'day' && it.ask.replace(/[\u2068\u2069]/g, '').indexOf(' ' + run[0]) < 0) bad.push(id + ': the order ask does not name its start: ' + it.ask);
            if (!it.exact || run.join() !== names.slice(s0, s0 + run.length).join() || !run.includes(x.text) || (x.kind === 'day' ? run.length < 4 || run.length > 7 : run.length !== 4) ||
              it.tiles.slice().sort().join() !== run.slice().sort().join() || it.tiles.join() === run.join() || !window.__sayable.has(it.it)) bad.push(id + ': order ' + it.it + ' / ' + it.tiles);
          } else bad.push(id + ': unexpected ' + it.type);
        }
        if (id === 'n2' && k === 1) { const a = new Set(idxs(prev)), shared = idxs(r.filter((it) => !it.again)).filter((i) => a.has(i)); if (shared.length) bad.push('n2: two rounds in a row share ' + shared); }
        r.forEach((it) => it.onFirst && it.onFirst(Math.random() < 0.8));
        B.finish(id, 50);
        prev = r;
      }
      } catch (e) { bad.push(id + ': rounds threw ' + e.message); }
    }
    // the article items: about half on il primo, l'otto, l'undici
    // the two takes (days 1, 8, 11 and the others) are shuffled together: either may come first
    if (!(artFirst[1] >= 20 && artFirst[0] > 0.2 * artFirst[1] && artFirst[0] < 0.8 * artFirst[1])) bad.push('art: the first item is on day 1, 8 or 11 in ' + artFirst[0] + ' of ' + artFirst[1] + ' rounds');
    if (!(artOdd[0] >= 0.4 * (artOdd[0] + artOdd[1]))) bad.push('art items on days 1, 8, 11: ' + artOdd[0] + ' of ' + (artOdd[0] + artOdd[1]));
    // worst case with all twelve steps: 1,988 bytes (every mask word 10 digits, six 3-digit misses, 9,999 rounds; random
    // play over 30 x 60 rounds reached 1,838), so 2,304 leaves about 15% headroom
    if (JSON.stringify(S.s.basics).length >= 3456) bad.push('basics record too big: ' + JSON.stringify(S.s.basics).length);
    window.__basicsSize = JSON.stringify(S.s.basics).length;
    if (JSON.stringify(S.s.deal) !== dealBefore) bad.push('Basics changed Store.s.deal: ' + JSON.stringify(S.s.deal));
    // misses: at most 2 come back first, labelled; a right answer clears one
    delete S.s.basics;
    const r0 = B.round('n2'), three = r0.filter((it) => it.onFirst).slice(0, 3);
    three.forEach((it) => it.onFirst(false));
    const missed = B.rec('n2').m.slice(), r1 = B.round('n2'), ag = r1.filter((it) => it.again);
    try {
    if (missed.length !== 3 || ag.length !== 2 || !r1[0].again || !r1[1].again || !ag.every((it) => missed.includes(it.basics.i))) bad.push('misses should come back two at a time, first: ' + missed + ' / ' + ag.map((it) => it.basics.i));
    // a right answer elsewhere (recognising) does not clear a miss; only writing it right does
    const other = r1.find((it) => it.onFirst && it.basics.mode !== 'write' && missed.includes(it.basics.i)) || Object.assign(B.make('n2', ag[0].basics.i, 'hear'), {});
    other.onFirst(true);
    if (!B.rec('n2').m.includes(other.basics.i)) bad.push('a right answer in ' + other.basics.mode + ' must not clear a miss');
    if (ag.some((it) => it.basics.mode !== 'write')) bad.push('misses should come back as writing: ' + ag.map((it) => it.basics.mode));
    ag[0].onFirst(true);
    if (B.rec('n2').m.includes(ag[0].basics.i) || B.rec('n2').m.length !== 2) bad.push('a right answer should clear a miss: ' + B.rec('n2').m);
    } catch (e) { bad.push('misses did not come back (' + e.message + '): ' + missed + ' / ' + ag.length); }
    // damaged records
    for (const junk of [undefined, null, 5, 'x', [], { n1: 'x' }, { n1: { k: 'no', d: 'x', m: 4, b: 'z', n: -1, t: 'q' } }, { n1: { k: 3, d: [1, -2, 'x'], m: [1, 1, 900, 'y'], b: 300, p: [1, 99, 'z'] } },
      { n1: { k: 3, d: [0].concat(new Array(5000).fill(0)), m: [1, 1, 900, 2] } }]) {
      S.s.basics = junk;
      try {
        const r = B.round('n1'), rec = B.rec('n1');
        if (r.length !== 21) bad.push('damaged record ' + JSON.stringify(junk) + ': a round of ' + r.length);
        if (!Number.isInteger(rec.k) || !rec.m.every((i) => Number.isInteger(i) && i < 21) || new Set(rec.m).size !== rec.m.length || rec.d.length > 2 || !Number.isInteger(rec.n) || (rec.b !== undefined && !(rec.b >= 0 && rec.b <= 100))) bad.push('damaged record not repaired: ' + JSON.stringify(rec).slice(0, 200));
      } catch (e) { bad.push('damaged record ' + JSON.stringify(junk).slice(0, 80) + ' threw ' + e.message); }
    }
    // the units' dealing keeps 12 records: Basics lives elsewhere and survives 13 units' rounds
    delete S.s.basics; B.round('n1'); B.round('n2');
    I.allUnits().slice(0, 13).forEach((u) => R.dictation(I.loc(u)));
    if (!S.s.basics || !S.s.basics.n1 || !S.s.basics.n2 || Object.keys(S.s.deal).length !== 12) bad.push('Basics records should survive 13 units of dealing: ' + Object.keys(S.s.basics || {}));

    /* E. passing a step and a topic */
    delete S.s.basics;
    B.finish('n1', 70);
    if (B.passed('n1')) bad.push('70% should not pass a step');
    B.finish('n1', 80);
    if (!B.passed('n1') || JSON.stringify(B.topicState('numbers')) !== '{"done":1,"total":5}') bad.push('80% should pass a step: ' + JSON.stringify(B.topicState('numbers')));
    B.finish('n1', 40);
    if (!B.passed('n1') || B.best('n1') !== 80) bad.push('a worse round must not lower the best score');
    B.finish('n2', 90);
    // a learner who passed n1 and n2 before the other steps existed simply has 2 of 5
    if (JSON.stringify(B.topicState('numbers')) !== '{"done":2,"total":5}') bad.push('n1 and n2 passed should be 2 of 5: ' + JSON.stringify(B.topicState('numbers')));
    if (B.forUnit('a1-03') !== 'n3') bad.push('a1-03 should link its first step not passed: ' + B.forUnit('a1-03'));
    ['n3', 'n4', 'n5'].forEach((id) => B.finish(id, 100));
    if (JSON.stringify(B.topicState('numbers')) !== '{"done":5,"total":5}') bad.push('the topic should be mastered');
    S.s.basics.zz9 = { b: 5, q: 'kept' }; S.save();
    const links = ['a1-02', 'a1-03', 'a1-04', 'a1-09', 'a1-08', 'a1-10'].map(B.forUnit).join();
    if (links !== 'c1,n2,,t1,d1,m1') bad.push('unit links: ' + links);
    // one link per topic a unit teaches
    const per = ['a1-01', 'a1-02', 'a1-04', 'a1-05', 'a1-09'].map((u) => B.linksFor(u).join('+')).join();
    if (per !== 'l1,n1+c1,,l2+n1,t1+d1') bad.push('unit links per topic: ' + per);
    return bad;
  }, LETTER_N)));
  await sec('E screens', async () => {
  await p.goto(base + '#'); await p.waitForTimeout(300);
  if (!(await p.$('#basics-home .unit.done .tick'))) errs.push('the home card should show the topic as mastered');
  await p.reload(); await p.waitForTimeout(400);
  if (!(await p.evaluate(() => ITALIANO.Store.s.basics.zz9 && ITALIANO.Store.s.basics.zz9.q === 'kept' && (ITALIANO.Basics.round('n1'), ITALIANO.Store.s.basics.zz9)))) errs.push('an unknown step id should survive a save and a round');
  for (const [unit, step] of [['a1-01', 'basics-alphabet-1'], ['a1-02', 'basics-numbers-1'], ['a1-02', 'basics-countries-1'], ['a1-03', 'basics-numbers-2'], ['a1-09', 'basics-time-1'], ['a1-05', 'basics-alphabet-2'], ['a1-08', 'basics-days-1'], ['a1-10', 'basics-dates-1'], ['a1-13', 'basics-time-4'], ['a1-17', 'basics-dates-1']]) {
    await p.goto(base + '#' + unit); await p.waitForTimeout(150);
    if (!(await p.$('.unit-head .basics-link a[href="#' + step + '"]'))) errs.push(unit + ': no link to ' + step + ' under the goals');
    await p.goto(base + '#' + unit + '-g'); await p.waitForTimeout(150);
    if (!(await p.$('.block-body .basics-link a[href="#' + step + '"]'))) errs.push(unit + ': no link to ' + step + ' after the grammar');
  }
  await p.goto(base + '#a1-04'); await p.waitForTimeout(150);
  if (await p.$('.basics-link')) errs.push('a1-04 teaches no step, so it links to none');
  });

  /* N. numbers: every number on the cards of n1 and n2, n1 asks all 21, n2's rounds go through all 80 before any comes
     back, and records saved by the rounds of ten before keep working */
  await sec('N numbers', async () => {
  errs.push(...await p.evaluate((L) => {
    const I = ITALIANO, B = I.Basics, S = I.Store, bad = [], snap = JSON.stringify(S.s.basics || null);
    const idxs = (r) => r.flatMap((it) => (it.type === 'match' ? it.basics.list : [it.basics.i]));
    const count = (r) => { const per = {}; r.forEach((it) => { per[it.basics.mode] = (per[it.basics.mode] || 0) + 1; }); return per; };
    // the cards' groups: 0-9 and 10-20; 21-29, 30-39 … 90-100 (with 100), every number once and in order
    const g1 = B.grid('n1'), g2 = B.grid('n2');
    if (JSON.stringify(g1.map((g) => g.map((x) => x.n))) !== JSON.stringify([[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]])) bad.push('n1 card groups: ' + JSON.stringify(g1.map((g) => g.map((x) => x.n))));
    const tens = g2.map((g) => g[0].n + '-' + g[g.length - 1].n).join();
    if (tens !== '21-29,30-39,40-49,50-59,60-69,70-79,80-89,90-100' || g2.flat().map((x) => x.n).join() !== Array.from({ length: 80 }, (_, i) => 21 + i).join()) bad.push('n2 card groups: ' + tens);
    g1.concat(g2).flat().forEach((x) => { if (x.text !== L[x.n] && !(x.n === 100 && x.text === 'cento')) bad.push('card word for ' + x.n + ': ' + x.text); });
    if (B.grid('n3') !== null || B.roundNote('n3') !== null || B.practised('n1') !== null) bad.push('only n1 and n2 have the full card, the note and the count');
    // n1: 21 questions, each number once, the modes spread as planned, in mixed order (not 0, 1, 2 …)
    delete S.s.basics;
    let inOrder = 0;
    for (let k = 0; k < 10; k++) {
      const r = B.round('n1'), ix = idxs(r), per = count(r);
      if (r.length !== 21 || ix.slice().sort((a, b) => a - b).join() !== Array.from({ length: 21 }, (_, i) => i).join()) bad.push('n1 round: ' + ix);
      if (JSON.stringify(per) !== '{"hear":6,"pick":3,"seq":3,"dict":3,"write":6}' || r.some((it) => it.type === 'match')) bad.push('n1 modes: ' + JSON.stringify(per));
      if (ix.every((v, j) => !j || v > ix[j - 1])) inOrder++;
      r.forEach((it) => it.onFirst && it.onFirst(true));
    }
    if (inOrder) bad.push('n1: a round asked the numbers in order');
    // n1 misses: two come back first, written and labelled, and the round still asks each number once
    B.rec('n1').m.push(4, 17, 19);
    const rm = B.round('n1');
    if (!(rm[0].again && rm[1].again && !rm[2].again && rm[0].basics.mode === 'write' && rm[1].basics.mode === 'write') || rm.length !== 21 || new Set(idxs(rm)).size !== 21 || ![4, 17, 19].includes(rm[0].basics.i)) bad.push('n1 misses: ' + rm.map((it) => it.basics.i + (it.again ? '!' : '')).join());
    if (rm.filter((it) => it.basics.mode === 'write').length !== 6) bad.push('n1 with misses: six written questions in all');
    // n2: ten questions a round; with every answer right, the first 80 numbers dealt are all 80, a round never holds a
    // number twice (also where one pass ends and the next begins), and no number is in two rounds in a row
    delete S.s.basics;
    const fresh = [];
    let prevR = [];
    for (let k = 0; k < 30; k++) {
      const c = B.practised('n2');
      // before each of the first six rounds: 14 more numbers each round (a match of five and nine single questions)
      if (k < 6 && (c.n !== 14 * k || c.of !== 80 || c.again)) bad.push('n2 count before round ' + (k + 1) + ': ' + JSON.stringify(c));
      if (k === 6 && !(c.again && c.n === 14)) bad.push('n2 count after a full pass: ' + JSON.stringify(c));
      const r = B.round('n2'), ix = idxs(r.filter((it) => !it.again));
      if (r.length !== 10 || new Set(idxs(r)).size !== idxs(r).length) bad.push('n2 round ' + (k + 1) + ': ' + idxs(r));
      fresh.push(...ix);
      if (ix.some((i) => prevR.includes(i))) bad.push('n2: rounds ' + k + ' and ' + (k + 1) + ' share ' + ix.filter((i) => prevR.includes(i)));
      prevR = ix;
      r.forEach((it) => it.onFirst && it.onFirst(true));
    }
    if (new Set(fresh.slice(0, 80)).size !== 80) bad.push('n2: the first 80 numbers dealt are not all 80: ' + new Set(fresh.slice(0, 80)).size);
    // the card line follows the count
    delete S.s.basics;
    if (!/0 of 80/.test(B.roundNote('n2'))) bad.push('n2 note: ' + B.roundNote('n2'));
    B.round('n2');
    if (!/14 of 80/.test(B.roundNote('n2'))) bad.push('n2 note after a round: ' + B.roundNote('n2'));
    // records saved by the rounds of ten (n1 dealt ten at a time, n2 by mode) keep working: no reset, the best score
    // and the misses kept, n2's pass through the deck goes on from where it was
    const mask = (list) => { const a = [0]; list.forEach((i) => { const w = 1 + (i >> 5); while (a.length <= w) a.push(0); a[w] = (a[w] | (1 << (i & 31))) >>> 0; }); return a; };
    const n2seen = Array.from({ length: 50 }, (_, i) => (i * 7) % 80);   // 50 numbers dealt before
    S.s.basics = { n1: { k: 77, t: I.dayNum() - 3, d: mask([0, 1, 2, 5, 8, 9, 13, 14, 20]), m: [6, 11], b: 70, n: 4 }, n2: { k: 5, t: I.dayNum() - 1, d: mask(n2seen), m: [12], b: 90, n: 9 } };
    S.s.basics.n2.d[0] = 2;   // two passes made before
    const before = B.practised('n2');
    if (before.n !== 50 || !before.again) bad.push('old n2 record: count ' + JSON.stringify(before));
    if (B.best('n1') !== 70 || B.passed('n1') || B.best('n2') !== 90 || !B.passed('n2')) bad.push('old records: best scores not kept');
    const o1 = B.round('n1'), o2 = B.round('n2');
    if (o1.length !== 21 || new Set(idxs(o1)).size !== 21 || !o1[0].again || ![6, 11].includes(o1[0].basics.i)) bad.push('old n1 record: ' + idxs(o1));
    if (o2.length !== 10 || !o2[0].again || o2[0].basics.i !== 12 || idxs(o2.filter((it) => !it.again)).some((i) => n2seen.includes(i))) bad.push('old n2 record: the round did not go on with the numbers not yet dealt: ' + idxs(o2));
    if (B.practised('n2').n !== 50 + idxs(o2.filter((it) => !it.again)).length) bad.push('old n2 record: count after a round ' + JSON.stringify(B.practised('n2')));
    if (B.best('n1') !== 70 || B.rec('n1').k !== 77 || B.rec('n1').n !== 4) bad.push('old n1 record changed: ' + JSON.stringify(B.rec('n1')));
    // passing n1: 80% of 21 (the runner rounds: 17 right is 81%, 16 is 76%)
    B.finish('n1', Math.round(16 / 21 * 100)); if (B.passed('n1')) bad.push('16 of 21 should not pass n1');
    B.finish('n1', Math.round(17 / 21 * 100)); if (!B.passed('n1')) bad.push('17 of 21 should pass n1');
    S.s.basics = JSON.parse(snap); if (S.s.basics === null) delete S.s.basics; S.save();
    return bad;
  }, L));
  // on screen: every number on the card (its digits, its word, a Listen button naming it), the n2 count, in Hebrew too
  for (const code of ['en', 'he']) {
    await p.goto(base + '#basics'); await p.waitForTimeout(100); await p.selectOption('#top-lang', code); await p.waitForTimeout(200);
    for (const [hash, from, to, groups] of [['basics-numbers-1', 0, 20, 2], ['basics-numbers-2', 21, 100, 8]]) {
      await p.goto(base + '#' + hash); await p.waitForTimeout(150);
      const got = await p.evaluate(() => ({ groups: document.querySelectorAll('.bgrid ul.bten').length,
        cells: [...document.querySelectorAll('.bgrid li')].map((li) => [li.querySelector('.bdig').textContent, li.querySelector('.it').textContent, (li.querySelector('button.say') || { getAttribute: () => '' }).getAttribute('aria-label')]),
        note: (document.querySelector('.intro .bnote') || {}).textContent || '', dirs: [...document.querySelectorAll('.bgrid .bdig, .bgrid .it')].map((e) => getComputedStyle(e).direction) }));
      const want = Array.from({ length: to - from + 1 }, (_, k) => String(from + k));
      if (got.groups !== groups || got.cells.map((c) => c[0]).join() !== want.join()) errs.push(code + ' ' + hash + ': the card should list every number by tens: ' + got.groups + ' / ' + got.cells.map((c) => c[0]).join());
      const words = await p.evaluate((ns) => ns.map((n) => ITALIANO.Basics.num(Number(n))), want);
      got.cells.forEach((c, k) => { if (c[1] !== words[k] || !c[2].includes(words[k])) errs.push(code + ' ' + hash + ': card cell ' + c.join(' / ')); });
      if (got.dirs.some((d) => d !== 'ltr')) errs.push(code + ' ' + hash + ': card digits and words must read left to right');
      if (!got.note || (code === 'he' && !/[֐-׿]/.test(got.note)) || (from === 21 && !/\d+\D+80\b/.test(got.note))) errs.push(code + ' ' + hash + ': the round note: ' + got.note);
    }
  }
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(150);
  });

  // card example words that break across lines or stick out of their cell (a wrap between words is fine)
  const splitWords = () => {
    const out = [];
    document.querySelectorAll('.bex .it').forEach((el) => {
      const tn = el.firstChild; if (!tn || tn.nodeType !== 3) return;
      if (el.scrollWidth > el.clientWidth + 1) out.push('overflow: ' + tn.textContent);
      let at = 0;
      for (const w of tn.textContent.split(' ')) {
        const r = document.createRange(); r.setStart(tn, at); r.setEnd(tn, at + w.length);
        if ([...r.getClientRects()].filter((x) => x.width > 0).length > 1) out.push(w);
        at += w.length + 1;
      }
    });
    return out;
  };
  /* F and G. play every step in en, ru and he at phone width, with the voice recorded (as tools/voice-list.js does) */
  // a saved learner from before Basics: no basics and no deal record
  await p.setViewportSize({ width: 380, height: 800 });
  await p.evaluate(() => { localStorage.setItem('italiano.state.v1', JSON.stringify({ v: 1, t: 1, xp: 120, streak: { last: '', n: 0, best: 0 }, units: { 'a1-01': { w: 1, g: 1 } }, tests: {}, days: {}, prefs: { rate: 0.9, voice: 'claude', autoSpeak: true }, ep: { A1: 2 } })); });
  await p.reload(); await p.waitForTimeout(500);
  if (await p.evaluate(() => 'basics' in ITALIANO.Store.s || 'deal' in ITALIANO.Store.s || ITALIANO.Store.s.xp !== 120)) errs.push('test setup: the old saved state did not load');
  await p.evaluate(() => {
    const S = ITALIANO.Speech; window.__said = [];
    S.remote = { voice: true, listen: false }; S.ttsOff = false;
    // each line with its voice: what is said must be in sayable() with that same voice
    S.sayRemote = (lines) => { for (const l of lines) window.__said.push(l.g + '\n' + String(l.text || '').normalize('NFC').replace(/\s+/g, ' ').trim()); return Promise.resolve(true); };
  });
  const over = async (what) => { const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 2) errs.push(what + ': scrolls sideways by ' + o + 'px'); };
  const shot = (name) => p.screenshot({ path: OUT + name + '.png' });
  // the item on screen: the runner asks each item for its type when it draws it
  await p.evaluate(() => {
    const B = ITALIANO.Basics, round = B.round, mixed = B.mixed;
    const watch = (it) => { let ty = it.type; Object.defineProperty(it, 'type', { get() { window.__cur = it; return ty; }, set(v) { ty = v; }, enumerable: true, configurable: true }); return it; };
    B.round = (id, o) => round(id, o).map(watch);
    // every run started, so that runs the tests start by hand can be stopped (a run left waiting keeps its Enter key)
    const run = ITALIANO.run; window.__runs = []; ITALIANO.run = (...a) => { const r = run(...a); window.__runs.push(r); return r; };
    // every mix built anywhere in the tests has at least one written item
    window.__mixes = 0; window.__mixBad = [];
    B.mixed = (n, o) => { const r = mixed(n, o); window.__mixes++; if (!r.some((it) => it.basics.mode === 'write')) window.__mixBad.push(r.map((it) => it.basics.mode).join()); return r.map(watch); };
  });
  const STEPS = await p.evaluate(() => ITALIANO.Basics.topics().flatMap((tp) => tp.steps.map((id, j) => [id, tp.id + '-' + (j + 1)])));
  for (const code of ['en', 'ru', 'he']) {
    await p.goto(base + '#'); await p.waitForTimeout(200);
    await p.selectOption('#top-lang', code); await p.waitForTimeout(300);
    await p.evaluate(() => window.scrollTo(0, document.getElementById('basics-home').getBoundingClientRect().top + scrollY - 120)); await p.waitForTimeout(100);
    if ((await p.$$('#basics-home .unit')).length !== 6) errs.push(code + ': the home section should list six topics');
    await over(code + ' home'); await shot('basics-home-' + code);
    await p.goto(base + '#basics'); await p.waitForTimeout(200); await over(code + ' #basics'); await shot('basics-hub-' + code);
    for (const tp of ['alphabet', 'numbers', 'countries', 'days', 'dates', 'time']) { await p.goto(base + '#basics-' + tp); await p.waitForTimeout(200); await over(code + ' #basics-' + tp); if (tp !== 'days') await shot('basics-' + tp + '-' + code); }
    const shots = {};
    const once = async (name) => { if (!shots[name] && code !== 'ru') { shots[name] = 1; await p.screenshot({ path: OUT + name + '-' + code + '.png', fullPage: true }); } };
    for (const [id, hash] of STEPS) {
      try {
      await p.goto(base + '#basics-' + hash); await p.waitForTimeout(200); await over(code + ' ' + id);
      await p.$$eval('#main button.say:not(.slow)', (bs) => bs.forEach((x) => x.click()));
      const split = await p.evaluate(splitWords);
      if (split.length) errs.push(code + ' ' + id + ': card example words split across lines: ' + split.slice(0, 5));
      const unnamed = await p.$$eval('.bex button.say', (bs) => bs.filter((b) => !b.getAttribute('aria-label').includes(b.closest('li').querySelector('.it').textContent)).length);
      if (unnamed) errs.push(code + ' ' + id + ': ' + unnamed + ' card Listen buttons do not name their word');
      if (code === 'he') {
        const d = await p.evaluate(() => [...document.querySelectorAll('.bex .bdig[dir=ltr], .bex .it')].map((e) => getComputedStyle(e).direction));
        if (!d.length || d.some((x) => x !== 'ltr')) errs.push('he ' + id + ': the card examples must read left to right');
      }
      await p.click('.intro .btn.primary');
      const did = {};
      let n = 0;
      for (; n < 60; n++) {
        await p.waitForTimeout(40);
        if (await p.$('.result')) break;
        const cont = await p.$('.rfoot.show .btn.primary');
        if (cont) { await cont.click(); continue; }
        const q = await p.evaluate(() => {
          const q = document.querySelector('.stage .q'), it = window.__cur; if (!q || !it) return { kind: 'none' };
          const pr = q.querySelector('.prompt'), dir = (e) => e && getComputedStyle(e).direction, bad = [];
          if (pr && it.promptIt && dir(pr) !== 'ltr') bad.push('prompt ' + pr.textContent);
          const also = [];
          if (it.audio && it.hidden && q.querySelector('.prompt')) also.push('a hidden-audio item shows ' + q.querySelector('.prompt').textContent);
          if (q.querySelector('.opt kbd')) also.push('number badges on Basics options');
          // played by mouse here: nothing takes the focus (by keyboard, the first option does: section K)
          if (it.type === 'choice' && it.nokeys && q.contains(document.activeElement) && document.activeElement.matches('.opt')) also.push('an option took the focus in a round played by mouse');
          if (it.type === 'choice' && q.querySelector('.opts').getAttribute('aria-labelledby') !== q.querySelector('.ask').id) also.push('the options are not labelled by the question');
          const inp = q.querySelector('input.answer');
          if (inp && (inp.getAttribute('autocorrect') !== 'off' || inp.getAttribute('autocapitalize') !== 'off' || inp.getAttribute('spellcheck') !== 'false')) also.push('the answer field lets the keyboard rewrite');
          if (inp && it.digits) { const x = ITALIANO.Basics.items(it.basics.step)[it.basics.i], want = x.kind === 'num' ? 'numeric' : x.kind === 'euro' ? 'decimal' : 'text'; if (inp.getAttribute('inputmode') !== want) also.push('digits field inputmode ' + inp.getAttribute('inputmode') + ', want ' + want); }
          q.querySelectorAll('.opt').forEach((o, j) => { if (it.options[j].it && dir(o) !== 'ltr') bad.push('option ' + o.textContent); });
          if (it.ltr) q.querySelectorAll('.match .col:last-child .tile').forEach((o) => { if (dir(o) !== 'ltr') bad.push('match ' + o.textContent); });
          q.querySelectorAll('.tile.it').forEach((o) => { if (dir(o) !== 'ltr') bad.push('tile ' + o.textContent); });
          // a clock face is never mirrored: no transform, drawn left to right, 3 to the right of 9
          q.querySelectorAll('svg.clock').forEach((c) => {
            const tx = [...c.querySelectorAll('text')], at = (s) => tx.find((e) => e.textContent === s).getBoundingClientRect().left;
            if (getComputedStyle(c).transform !== 'none' || getComputedStyle(c).direction !== 'ltr' || !(at('3') > at('9')) || !/^\d{1,2}:\d\d$/.test(c.getAttribute('aria-label'))) bad.push('clock ' + c.getAttribute('aria-label'));
          });
          return { also, kind: it.type, mode: it.basics.mode, ask: (q.querySelector('.ask') || {}).textContent || '', bad, answer: it.answer, show: it.options ? null : undefined,
            text: B_text(it), alts: it.basics.i != null ? ITALIANO.Basics.alts(ITALIANO.Basics.items(it.basics.step)[it.basics.i]) : [], digits: !!it.digits, it: it.it, pairs: it.pairs, n: it.options ? it.options.length : 0 };
          function B_text(it) { const B = ITALIANO.Basics; return it.basics.i != null ? B.items(it.basics.step)[it.basics.i] : null; }
        });
        if (code === 'he') {
          if (!/[֐-׿]/.test(q.ask)) errs.push('he: an instruction line in English: ' + q.ask);
          if (q.bad && q.bad.length) errs.push('he ' + id + ' ' + q.mode + ': not left to right: ' + q.bad.join(' | '));
        } else if (q.bad && q.bad.some((x) => /^clock/.test(x))) errs.push(code + ' ' + id + ': ' + q.bad.join(' | '));
        if (q.also && q.also.length) errs.push(code + ' ' + id + ' ' + q.mode + ': ' + q.also.join(' | '));
        const x = q.text;
        if (q.kind === 'choice') {
          if (q.mode === 'hear' && !did.key) { did.key = 1; await p.keyboard.press('3'); await p.waitForTimeout(30); if (await p.$('.rfoot.show')) errs.push(code + ' ' + id + ': the 3 key chose an option'); }
          if (q.mode === 'hear' && id === 'n1') await once('basics-hear');
          if (q.mode === 'face') await once('basics-face');
          if (q.mode === 'art') await once('basics-art');
          if (q.mode === 'hear' && id === 'n3') await once('basics-price');
          if (q.mode === 'pick' && id === 't4') await once('basics-timetable');
          const pickAt = n % 3 === 2 ? (q.answer + 1) % q.n : q.answer;
          await p.click('.opt >> nth=' + pickAt);
        } else if (q.kind === 'build') {
          await once('basics-order');
          for (const w of q.it.split(', ')) await p.click('.bank .tile:text-is("' + w + '")');
          await p.click('.q .btn.primary');
        } else if (q.kind === 'type') {
          let text = q.answer;   // what the item wants: digits, words, or a word spelled out
          const isNum = x.kind === 'num' && !q.digits, isClock = /^(clock|noon|midnight)$/.test(x.kind) && !q.digits;
          // an accepted other form that says the same 12-hour time another way (e quaranta / meno venti, e mezzo, without "Sono")
          const alt = id === 't1' ? null : q.alts.find((a) => a !== x.text && a.split(' ').length > 3 && !/ in punto|tredici|quattordici|sedici|diciassette|diciotto|diciannove|venti(?!cinque)\b|ventuno|ventidue|ventitré/.test(a.split(/ e | meno /)[0]));
          if (isNum && !did.wrong && id === 'n1') text = 'ventiuno';
          else if (isNum && !did.note && x.text.length > 4) text = await p.evaluate((x) => { const B = ITALIANO.Basics, y = B.items(x.step)[x.idx]; for (let k = 2; k < y.text.length - 1; k++) { const g = y.text.slice(0, k) + ' ' + y.text.slice(k); if (B.check(y, g) === 'joined') return g; } return y.text; }, x);
          else if (isClock && !did.alt && alt) text = alt;
          // the other accepted names: vi, i greca, doppia vi; americano; l'Olanda; l'America del Nord; "doppia esse" in a spelling
          else if (/^(letter|country|cont|nat|cap)$/.test(x.kind) && q.alts.length && !did['v' + id]) { did['v' + id] = 1; text = q.alts[q.alts.length - 1]; }
          else if (x.kind === 'spell' && q.mode === 'write' && !did.doppia && /(\b[a-z]+), \1,/.test(text)) { did.doppia = 1; text = text.replace(/(\b[a-z]+), \1,/, 'doppia $1,'); }
          await p.fill('input.answer', text); await p.click('.q .btn.primary'); await p.waitForTimeout(80);
          const note = await p.evaluate(() => { const r = document.querySelector('.rfoot.show'); return r && r.className + ' ' + (r.querySelector('.rnote') || {}).textContent; });
          if (code === 'he' && !(await p.$('.rfoot.show strong span[dir=ltr]'))) errs.push('he: the feedback title is not in a left-to-right span');
          if (isNum && !did.wrong && id === 'n1') { did.wrong = 1; await once('basics-write-wrong'); }
          else if (isNum && !did.note && text !== x.text) {
            did.note = 1;
            if (!/good/.test(note) || !/one word|одним словом|מילה אחת/.test(note)) errs.push(code + ': a number written apart should be right, with its note: ' + note);
            if (id === 'n1') await once('basics-write-note');
          } else if (isClock && !did.alt && text === alt) {
            did.alt = 1;
            if (!/good/.test(note) || / undefined$/.test(note)) errs.push(code + ' ' + id + ': an accepted other form should be right, with its note: ' + text + ' / ' + note);
            await once('basics-write-time-alt');
          } else if (!/good/.test(note)) errs.push(code + ' ' + id + ': the right answer was refused: ' + text + ' / ' + note);
        } else if (q.kind === 'match') {
          for (const [w, d] of q.pairs) {
            await p.click('.match .col:first-child .tile:text-is("' + w + '")');
            await p.click('.match .col:last-child .tile:text-is("' + d + '")');
          }
        } else { errs.push(code + ' ' + id + ': stuck on ' + q.kind); break; }
      }
      if (!(await p.$('.result'))) errs.push(code + ' ' + id + ': the round did not finish');
      else if (code === 'he' && (await p.evaluate(() => [...document.querySelectorAll('.result .score, .result .muted span[dir=ltr]')].map((e) => getComputedStyle(e).direction).join())) !== 'ltr,ltr') errs.push('he ' + id + ': the score or XP is not left to right');
      await over(code + ' result'); if (id === 'n1') await once('basics-result');
      } catch (e) { errs.push(code + ' ' + id + ': play crashed: ' + String(e.message).split('\n')[0]); await p.goto(base + '#basics'); }
    }
  }
  await sec('F after', async () => {
  const kept = await p.evaluate(() => { const S = ITALIANO.Store.s; return [S.units['a1-01'] && S.units['a1-01'].w, S.xp >= 120].concat(ITALIANO.Basics.topics().flatMap((tp) => tp.steps).map((id) => S.basics && S.basics[id] && S.basics[id].n)); });
  if (JSON.stringify(kept) !== '[1,true' + ',3'.repeat(18) + ']') errs.push('a learner from before Basics should keep units and XP, and have three rounds per step: ' + JSON.stringify(kept));
  const unsaid = await p.evaluate(() => { const ok = new Set(ITALIANO.Basics.sayable().map((x) => x.g + '\n' + x.text)); return [window.__said.length, [...new Set(window.__said.filter((x) => !ok.has(x)))]]; });
  if (unsaid[0] < 50 || unsaid[1].length) errs.push('the voice was given text outside sayable(): ' + JSON.stringify(unsaid));
  if (!/Basics\.sayable/.test(require('fs').readFileSync(require('path').join(__dirname, '..', 'tools', 'voice-list.js'), 'utf8'))) errs.push('tools/voice-list.js does not list Basics.sayable()');
  });
  // one voice per topic, as heard: every Listen button on every step's card, and a mix and a unit's extras played
  // through the runner, give the voice only lines in their topic's voice (VOICE)
  await sec('one voice per topic', async () => {
  await p.evaluate(() => { const S = ITALIANO.Speech; S.__sayV = S.sayRemote; S.remote = { voice: true, listen: false }; S.ttsOff = false; window.__heard = []; S.sayRemote = (lines) => { window.__heard.push(...lines.map((l) => l.g)); return Promise.resolve(true); }; });
  for (const [id, hash] of STEPS) {
    await p.goto(base + '#basics-' + hash); await p.waitForTimeout(120);
    const r = await p.evaluate(async (id) => { window.__heard = []; const bs = [...document.querySelectorAll('.bcard .bex button.say')]; bs.forEach((b) => b.click()); await new Promise((go) => setTimeout(go, 60)); return [bs.length, window.__heard.splice(0), ITALIANO.Basics.voiceOf(id)]; }, id);
    if (!r[0] || r[1].length !== r[0] || r[1].some((g) => g !== r[2])) errs.push('card ' + id + ': ' + r[0] + ' buttons, voices ' + [...new Set(r[1])] + ' (want ' + r[2] + ')');
  }
  errs.push(...await p.evaluate(async () => {
    const I = ITALIANO, B = I.Basics, S = I.Store, bad = [], host = document.getElementById('main'), wait = (ms) => new Promise((go) => setTimeout(go, ms));
    const snap = JSON.stringify([S.s.deal, S.s.basics]);
    ['l1', 'n1', 'c1', 'd1', 'm1', 't1', 'n4'].forEach((id) => B.finish(id, 100));
    const its = [];
    for (let k = 0; k < 6; k++) its.push(...B.mixed(10));
    for (const u of Object.keys(B.UNITS)) its.push(...B.forRound(u, 2));
    for (const it of its) {
      if (it.g !== B.voiceOf(it.basics.step)) { bad.push('mix/extra ' + it.basics.step + ' ' + it.basics.mode + ': voice ' + it.g); continue; }
      // played: the question, and a wrong answer's feedback (which says the answer)
      host.textContent = ''; window.__heard = []; const run = I.run(host, [it], { quiet: true }); await wait(30);
      const opt = host.querySelector('.opt'), inp = host.querySelector('input.answer'), tile = host.querySelector('.match .col:first-child .tile');
      if (opt) opt.click(); else if (inp) { inp.value = 'xyz'; host.querySelector('.q .btn.primary').click(); } else if (tile) tile.click();
      await wait(30); run.stop();
      if (window.__heard.some((g) => g !== B.voiceOf(it.basics.step))) bad.push('mix/extra ' + it.basics.step + ' ' + it.basics.mode + ' said in ' + [...new Set(window.__heard)]);
    }
    if (its.length < 40) bad.push('one voice: only ' + its.length + ' mix and extra items');
    const [d, b] = JSON.parse(snap); S.s.deal = d; S.s.basics = b; S.save();
    return bad;
  }));
  await p.evaluate(() => { const S = ITALIANO.Speech; S.sayRemote = S.__sayV; });
  });
  // every card at 320 and 1200 px, in English and Hebrew: no word split, nothing sideways
  await sec('card widths', async () => {
  for (const code of ['en', 'he']) {
    await p.goto(base + '#basics'); await p.waitForTimeout(100); await p.selectOption('#top-lang', code); await p.waitForTimeout(200);
    for (const w of [320, 1200]) {
      await p.setViewportSize({ width: w, height: 800 });
      for (const [id, hash] of STEPS) {
        await p.goto(base + '#basics-' + hash); await p.waitForTimeout(120);
        const split = await p.evaluate(splitWords);
        if (split.length) errs.push(code + ' ' + w + 'px ' + id + ': card words split: ' + split.slice(0, 5));
        await over(code + ' ' + w + 'px card ' + id);
      }
    }
  }
  });
  await p.setViewportSize({ width: 380, height: 800 });
  // the runner's seams, in the UI: the strict check (not the tolerant one), onFirst keeping a miss
  await p.goto(base + '#basics'); await p.waitForTimeout(100);
  await sec('runner seams', async () => { const ui = await p.evaluate(async () => {
    const B = ITALIANO.Basics, host = document.getElementById('main'), out = [], wait = (ms) => new Promise((r) => setTimeout(r, ms));
    delete ITALIANO.Store.s.basics;
    host.textContent = ''; ITALIANO.run(host, [B.make('n2', 0, 'write')], {});   // 21
    host.querySelector('input.answer').value = 'ventiuno'; host.querySelector('.q .btn.primary').click(); await wait(50);
    if (!host.querySelector('.rfoot.show.bad')) out.push('"ventiuno" for 21 must be marked wrong in the runner');
    if (!B.rec('n2').m.includes(0)) out.push('a miss in play must be kept (onFirst): ' + B.rec('n2').m);
    host.textContent = ''; ITALIANO.run(host, [B.make('n2', 0, 'pick')], {});
    const opts = [...host.querySelectorAll('.opt')], right = opts.findIndex((o) => o.textContent.trim() === 'ventuno');
    opts[right].click(); await wait(30);
    if (!B.rec('n2').m.includes(0)) out.push('picking 21 right must not clear its spelling miss');
    return out;
  });
  errs.push(...ui); });
  // a weak replay of a passed step: it stays passed
  await sec('weak replay', async () => {
  await p.evaluate(() => { ITALIANO.Basics.finish('n1', 100); });
  await p.goto(base + '#basics-numbers-1'); await p.waitForTimeout(150); await p.click('.intro .btn.primary');
  for (let k = 0; k < 160 && !(await p.$('.result')); k++) {
    const cont = await p.$('.rfoot.show .btn.primary'); if (cont) { await cont.click(); continue; }
    if (await p.$('.opt:not(:disabled)')) { await p.click('.opt:not(.right) >> nth=0'); continue; }
    if (await p.$('input.answer')) { await p.fill('input.answer', 'xx'); await p.click('.q .btn.primary'); continue; }
    if (await p.$('.match')) { for (const [w, d] of await p.evaluate(() => window.__cur.pairs)) { await p.click('.match .col:first-child .tile:text-is("' + w + '")'); await p.click('.match .col:last-child .tile:text-is("' + d + '")'); } continue; }
    await p.waitForTimeout(30);
  }
  if (await p.$('.result')) {
    const lead = await p.textContent('.result .lead');
    const want = await p.evaluate(() => ITALIANO.t('This step stays passed. Your best: {p}%', { p: 100 }));
    if (lead.trim() !== want) errs.push('a weak replay of a passed step should say it stays passed: ' + lead);
  } else errs.push('weak replay: the round did not finish');
  });
  // a language switch waits while a round runs
  await sec('language lock and no tutor', async () => {
  await p.goto(base + '#basics'); await p.waitForTimeout(100); await p.selectOption('#top-lang', 'he'); await p.waitForTimeout(200);
  await p.goto(base + '#basics-numbers-1'); await p.waitForTimeout(200); await p.click('.intro .btn.primary'); await p.waitForSelector('.stage .q');
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(200);
  if ((await p.evaluate(() => ITALIANO.lang())) !== 'he') errs.push('the language must not switch during a Basics round');
  await p.goto(base + '#basics'); await p.waitForTimeout(100); await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(200);
  // without the tutor there is no "Why?"
  await p.evaluate(() => { const B = ITALIANO.Basics, host = document.getElementById('main'); host.textContent = ''; ITALIANO.run(host, [B.make('n1', 5, 'write')], {}); });
  await p.fill('input.answer', 'sei sei'); await p.click('.q .btn.primary'); await p.waitForTimeout(100);
  if (await p.$('.rfoot.show button:has-text("Why?")')) errs.push('without the tutor there must be no "Why?"');
  });

  /* H. "Why?" with the artifact's tutor (a stand-in for `sample`, as in tests/tutor.test.js) */
  await sec('H tutor', async () => {
  const p2 = await b.newPage();
  p2.on('pageerror', (e) => errs.push('PAGEERR(tutor) ' + e.message));
  await p2.addInitScript(() => {
    window.__calls = [];
    const sample = async (input, opts) => { window.__calls.push({ keys: Object.keys(opts || {}).sort(), prompt: String(input) }); if (opts && opts.onText) opts.onText({ text: 'Perché sì.' }); return { text: 'Perché sì.' }; };
    sample.json = async () => ({});
    window.claude = { use: (n) => (n === 'sample' ? Promise.resolve(sample) : Promise.reject(new Error('not here'))) };
  });
  await p2.goto(base + '#basics'); await p2.waitForFunction(() => ITALIANO.AI.can('explain'));
  for (const [mode, wrong] of [['pick', 'option'], ['write', 'ventiuno'], ['hear', 'option']]) {
    const at = await p2.evaluate((mode) => { const B = ITALIANO.Basics, host = document.getElementById('main'), it = B.make(mode === 'write' ? 'n2' : 'n1', mode === 'write' ? 7 : 13, mode); host.textContent = ''; ITALIANO.run(host, [it], {}); return it.type === 'choice' ? (it.answer + 1) % 4 : -1; }, mode);
    if (wrong === 'option') await p2.click('.opt >> nth=' + at);
    else { await p2.fill('input.answer', wrong); await p2.click('.q .btn.primary'); }
    await p2.waitForTimeout(100);
    if (await p2.$('.rfoot.show.good')) { errs.push('tutor test: the ' + mode + ' answer was right by chance'); continue; }
    await p2.click('.rfoot.show button:has-text("Why?")');
    await p2.waitForFunction(() => /Perché/.test((document.querySelector('.why') || {}).textContent || ''));
    const call = await p2.evaluate(() => window.__calls[window.__calls.length - 1]);
    const want = mode === 'write' ? ['level A1', '"ventotto"', 'The learner answered: "ventiuno"', 'Rules that apply: Tens and units are one word'] : ['level A1', 'Correct answer:', 'The learner answered: "', 'Rules that apply: Learn 0 to 20 by heart'];
    want.forEach((w) => { if (call.prompt.indexOf(w) < 0) errs.push('tutor prompt (' + mode + ') lacks ' + w + ': ' + call.prompt); });
    if (/undefined|\[object|\*\*/.test(call.prompt) || call.prompt.length >= 3200 || call.keys.includes('kind')) errs.push('tutor prompt (' + mode + ') is malformed: ' + call.prompt.length + ' ' + call.prompt);
  }
  await p2.close();
  });

  /* J. second review and the last slice: faces, single modes, the 24-hour note, the late voice, mixed practice,
     "can't listen now", Basics items in a unit's practice round */
  await sec('J', async () => {
  await p.goto(base + '#basics'); await p.waitForTimeout(150);
  errs.push(...await p.evaluate(async () => {
    const I = ITALIANO, B = I.Basics, S = I.Store, bad = [], wait = (ms) => new Promise((r) => setTimeout(r, ms));
    // clock hands: [hour end, minute end]; the hour hand moves with the minutes
    const hands = (svg) => { const l = [...svg.querySelectorAll('line')].filter((e) => e.getAttribute('x1') === '50' && e.getAttribute('y1') === '50'); const at = (w) => l.find((e) => e.getAttribute('stroke-width') === w); return [at('4.6'), at('2.6')].map((e) => e && e.getAttribute('x2') + ',' + e.getAttribute('y2')).join(' '); };
    if (hands(B.face(6, 30)) !== '44.6,70.3 50.0,81.0') bad.push('face 6:30 hands: ' + hands(B.face(6, 30)));
    if (hands(B.face(8, 45)) !== '29.2,52.7 19.0,50.0') bad.push('face 8:45 hands: ' + hands(B.face(8, 45)));
    const noon = B.faceOf(B.items('t1')[11]), night = B.faceOf(B.items('t1')[12]), txt = (svg) => [...svg.querySelectorAll('text')].map((e) => e.textContent);
    const rays = (svg) => [...svg.querySelectorAll('line')].filter((e) => e.getAttribute('stroke-linecap') === 'round' && e.getAttribute('x1') !== '50').length;
    if (!txt(noon).includes('12:00') || rays(noon) !== 8 || noon.querySelector('path') || noon.getAttribute('aria-label') !== '12:00') bad.push('noon: sun rays and 12:00');
    if (!txt(night).includes('00:00') || !night.querySelector('path') || rays(night) || night.getAttribute('aria-label') !== '00:00') bad.push('midnight: moon and 00:00');
    for (let i = 0; i < 7; i++) {
      const nx = B.make('d1', i, 'next'), sq = B.make('d1', i, 'seq');
      if (nx.prompt !== 'Oggi è ' + B.DAYS[(i + 6) % 7] + '. Domani è ___.' || nx.options[nx.answer].label !== B.DAYS[i]) bad.push('next for ' + B.DAYS[i] + ': ' + nx.prompt);
      if (sq.prompt !== B.DAYS[(i + 5) % 7] + ', ' + B.DAYS[(i + 6) % 7] + ', ___' || sq.options[sq.answer].label !== B.DAYS[i]) bad.push('day sequence for ' + B.DAYS[i] + ': ' + sq.prompt);
    }
    if (B.make('m1', 2, 'pick').prompt !== '3') bad.push('the number of marzo should be 3');
    for (const at of [17 * 12 + 6, 13 * 12 + 0, 22 * 12 + 9]) {
      const x = B.items('t4')[at], c = B.make('t4', at, 'conv'), y = c.basics.target;
      if (y.h !== x.h - 12 || y.m !== x.m || c.options[c.answer].label !== B.clock(x.h - 12, x.m)) bad.push('conv for ' + x.show + ': ' + y.text);
    }
    // the 24-hour step: the 12-hour form stays wrong, with a note; for 06:30 it is right
    const w18 = B.make('t4', 17 * 12 + 6, 'write'), g18 = w18.grade('le sei e mezza');
    if (!g18 || g18.g !== 'no' || !g18.note) bad.push('18:30 "le sei e mezza" should be wrong with a note: ' + JSON.stringify(g18));
    if (B.make('t4', 5 * 12 + 6, 'write').grade('le sei e mezza') !== 'alt') bad.push('06:30 "le sei e mezza" should be right');
    // a digits answer when the voice arrives late: nothing said has digits
    const Sp = I.Speech, can = Sp.canSpeak, say = Sp.say, said = [];
    Sp.canSpeak = () => false; const d = B.make('n2', 5, 'dict'); Sp.canSpeak = can;
    Sp.say = (x) => { said.push(String(x)); return Promise.resolve(); };
    const host = document.getElementById('main'); host.textContent = ''; I.run(host, [d], {});
    host.querySelector('input.answer').value = '26'; host.querySelector('.q .btn.primary').click(); await wait(30);
    Sp.say = say;
    if (said.some((x) => /\d/.test(x))) bad.push('a digits answer was said with digits: ' + said);
    // "can't listen now": no listening item in the round
    for (const id of ['n1', 'n3', 't2', 't4', 'm2', 'd1', 'l1', 'l2', 'c1', 'c4']) { const r = B.round(id, { quiet: true }); if (r.some((it) => it.audio || it.hidden)) bad.push(id + ': a listening item in a quiet round'); }
    // mixed practice: closed below two passed steps, then ten items from passed steps, no mode over three, one written at least, misses first
    delete S.s.basics; B.finish('n1', 100);
    try { B.mixed(10); bad.push('mixed practice with one passed step'); } catch (e) { /* closed */ }
    B.finish('t1', 90); B.finish('d1', 85); B.rec('t1').m.push(3); B.rec('d1').m.push(2);
    const best = JSON.stringify(['n1', 't1', 'd1'].map(B.best));
    for (let k = 0; k < 20; k++) {
      const r = B.mixed(10, k % 2 ? { quiet: true } : undefined), per = {};
      r.forEach((it) => { per[it.basics.mode] = (per[it.basics.mode] || 0) + 1; });
      if (r.length !== 10 || Math.max(...Object.values(per)) > 3 || !per.write || r.some((it) => !['n1', 't1', 'd1'].includes(it.basics.step)) || r.some((it) => it.key)) bad.push('mixed round: ' + r.length + ' ' + JSON.stringify(per));
      if (k === 0 && !(r[0].again && r[1].again && r[0].basics.mode === 'write')) bad.push('mixed: misses should come first, written');
      if (k % 2 && r.some((it) => it.audio)) bad.push('quiet mixed round with audio');
      if (new Set(r.map((it) => it.basics.step + it.basics.i)).size !== r.length) bad.push('mixed: an item twice');
      r.forEach((it) => it.onFirst && it.onFirst(true));
    }
    if (JSON.stringify(['n1', 't1', 'd1'].map(B.best)) !== best || B.passedSteps().join() !== 'n1,d1,t1') bad.push('mixed practice changed a step result');
    // a unit's practice round (p2): without progress exactly as before (seeded), with progress at most two labelled, unscored items at the end
    const seeded = (f) => { const keep = Math.random; let x = 12345; Math.random = () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648); try { return f(); } finally { Math.random = keep; } };
    const u = I.loc(I.unitById('a1-02')), snap = () => JSON.stringify([S.s.deal, S.s.basics]), state = (v) => { const [d, b] = JSON.parse(v); S.s.deal = d; if (b) S.s.basics = b; else delete S.s.basics; };
    const show = (r) => JSON.stringify(r, (k, v) => (typeof v === 'function' ? 'fn' : v));
    delete S.s.basics; const s0 = snap();
    const withB = show(seeded(() => I.Rounds.p2(u))); state(s0);
    const keepB = I.Basics; I.Basics = undefined; const without = show(seeded(() => I.Rounds.p2(u))); I.Basics = keepB; state(s0);
    if (withB !== without) bad.push('a unit p2 round without Basics progress is not what it was');
    B.finish('n1', 100);
    const r2 = I.Rounds.p2(u), ex = r2.filter((it) => it.extra);
    if (ex.length < 1 || ex.length > 2 || r2.slice(-ex.length).some((it) => !it.extra) || ex.some((it) => it.key || !it.badge || it.basics.step !== 'n1') || r2.length - ex.length !== 20) bad.push('p2 with progress: ' + ex.length + ' extras of ' + r2.length);
    if (I.Rounds.quiz(u).some((it) => it.extra)) bad.push('Basics items in the weekly check');
    if (I.Rounds.p2(I.loc(I.unitById('a1-04'))).some((it) => it.extra)) bad.push('Basics items in a unit that teaches no step');
    // extras are not scored
    let res = null; host.textContent = ''; I.run(host, [ex[0]], { quiet: true, onFinish: (x) => { res = x; } });
    const o = host.querySelector('.opt'), inp = host.querySelector('input.answer');
    if (!host.querySelector('.stage .pill')) bad.push('a Basics item in a unit round is not labelled');
    if (o) o.click(); else { inp.value = 'x'; host.querySelector('.q .btn.primary').click(); }
    await wait(30); host.querySelector('.rfoot.show .btn.primary').click(); await wait(30);
    if (!res || res.total !== 0) bad.push('a Basics extra was scored: ' + JSON.stringify(res));
    // number keys still work on the units' own choices, and nothing is focused there
    const unitChoice = r2.find((it) => it.type === 'choice' && !it.extra);
    if (unitChoice) { host.textContent = ''; I.run(host, [unitChoice], {}); await wait(50); if (!host.querySelector('.opt kbd') || document.activeElement === host.querySelector('.opt')) bad.push('a unit choice lost its number keys or got focus'); }
    B.finish('t1', 90); B.finish('d1', 85); S.save(); // three steps passed for the screens below
    return bad;
  }));
  // screens: the mix, the quiet switch, a unit round showing a Basics item, the days order ask
  for (const code of ['en', 'he']) {
    await p.goto(base + '#'); await p.waitForTimeout(100); await p.goto(base + '#basics'); await p.waitForTimeout(100); await p.selectOption('#top-lang', code); await p.waitForTimeout(200);
    if (!(await p.$('.bmix a[href="#basics-mix"]'))) errs.push(code + ': the hub offers no mixed practice with three steps passed');
    await p.goto(base + '#basics-mix'); await p.waitForTimeout(200);
    await p.check('#basics-quiet'); await p.screenshot({ path: OUT + 'basics-quiet-' + code + '.png' });
    await p.click('.intro .btn.primary'); await p.waitForSelector('.stage .q'); await over(code + ' mix');
    if (await p.evaluate(() => !!window.__cur.audio)) errs.push(code + ': a listening item with "can\'t listen" on');
    await p.screenshot({ path: OUT + 'basics-mix-' + code + '.png', fullPage: true });
    await p.goto(base + '#basics-days-1'); await p.waitForTimeout(150);
    await p.evaluate(() => { const B = ITALIANO.Basics, host = document.querySelector('.block-body'); host.textContent = ''; ITALIANO.run(host, [B.make('d1', 6, 'order')], {}); });
    await p.waitForTimeout(100); await p.screenshot({ path: OUT + 'basics-order-ask-' + code + '.png', fullPage: true });
    await p.goto(base + '#a1-02-p2'); await p.waitForTimeout(200);
    await p.evaluate(() => { const r = ITALIANO.Rounds.p2(ITALIANO.loc(ITALIANO.unitById('a1-02'))).filter((it) => it.extra), host = document.querySelector('.block-body') || document.getElementById('main'); host.textContent = ''; ITALIANO.run(host, r, {}); });
    await p.waitForTimeout(150); await p.screenshot({ path: OUT + 'basics-unit-p2-' + code + '.png', fullPage: true });
    // "1 / 2" and the unit's Italian title ("Di dove sei?") read left to right in Hebrew too
    if (code === 'he') {
      const d = await p.evaluate(() => [document.querySelector('.rcount'), document.querySelector('.block-page > .back bdi')].map((e) => e ? getComputedStyle(e).direction + ':' + e.textContent : 'none'));
      if (!/^ltr:\d+ \/ \d+$/.test(d[0]) || !/^ltr:\S/.test(d[1])) errs.push('he: the round counter or the unit back link is not isolated left to right: ' + d);
    }
  }
  await p.goto(base + '#basics'); await p.waitForTimeout(100); await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(150);
  // no voice on the device: the card says so, and there is no switch
  await p.evaluate(() => { ITALIANO.Speech.__can = ITALIANO.Speech.canSpeak; ITALIANO.Speech.canSpeak = () => false; });
  await p.goto(base + '#basics-numbers-1'); await p.waitForTimeout(150);
  if ((await p.$('#basics-quiet')) || !(await p.$('p.bquiet'))) errs.push('without a voice the card should say so instead of offering the switch');
  await p.evaluate(() => { ITALIANO.Speech.canSpeak = ITALIANO.Speech.__can; });
  });

  /* K. keyboard, rounds without listening (silent, practice only), the mix to its end, unit extras, small routes */
  await sec('K', async () => {
  await p.goto(base + '#'); await p.waitForTimeout(100); await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(150);
  await p.evaluate(() => { const Sp = ITALIANO.Speech; Sp.__say = Sp.say; Sp.__canK = Sp.canSpeak; window.__said2 = []; Sp.say = (x) => { window.__said2.push(String(x)); return Promise.resolve(true); }; Sp.canSpeak = () => true; });
  const said = () => p.evaluate(() => window.__said2.splice(0));
  const recs = () => p.evaluate(() => JSON.stringify(ITALIANO.Basics.topics().flatMap((tp) => tp.steps).map((id) => { const r = ITALIANO.Store.s.basics && ITALIANO.Store.s.basics[id]; return [id, r ? r.b : null, r ? r.n : 0, ITALIANO.Basics.passed(id)]; })));
  // plays the round on screen to its end by mouse (every fourth answer wrong); look(item) sees each item
  const playOut = async (look) => {
    for (let n = 0; n < 80; n++) {
      await p.waitForTimeout(40);
      if (await p.$('.result')) return true;
      const cont = await p.$('.rfoot.show .btn.primary'); if (cont) { await cont.click(); continue; }
      const q = await p.evaluate(() => { const it = window.__cur; if (!it || !document.querySelector('.stage .q')) return null; const B = ITALIANO.Basics, x = it.basics && it.basics.i != null ? B.items(it.basics.step)[it.basics.i] : null;
        return { type: it.type, quiet: it.quiet, audio: !!it.audio, hidden: !!it.hidden, step: it.basics && it.basics.step, mode: it.basics && it.basics.mode, answer: it.answer, n: it.options ? it.options.length : 0, it: it.it, pairs: it.pairs, text: x && (it.digits ? x.show : x.text) }; });
      if (!q) continue;
      look(q);
      const wrong = n % 4 === 3;
      if (q.type === 'choice') await p.click('.opt >> nth=' + (wrong ? (q.answer + 1) % q.n : q.answer));
      else if (q.type === 'type') { await p.fill('input.answer', wrong ? 'xyz' : q.answer); await p.click('.q .btn.primary'); }
      else if (q.type === 'build') { for (const w of q.it.split(', ')) await p.click('.bank .tile:text-is("' + w + '")'); await p.click('.q .btn.primary'); }
      else if (q.type === 'match') { for (const [w, d] of q.pairs) { await p.click('.match .col:first-child .tile:text-is("' + w + '")'); await p.click('.match .col:last-child .tile:text-is("' + d + '")'); } }
      else { errs.push('K: stuck on ' + q.type); return false; }
    }
    return !!(await p.$('.result'));
  };
  const quietLook = (where) => (q) => { if (!q.quiet || q.audio || q.hidden) errs.push(where + ': an item that is not quiet, or listens: ' + q.step + ' ' + q.mode); };

  // 1. quiet items say nothing: not the answer after a question, not a match tile; the same items not quiet do
  errs.push(...await p.evaluate(async () => {
    const I = ITALIANO, B = I.Basics, bad = [], wait = (ms) => new Promise((r) => setTimeout(r, ms)), host = document.getElementById('main');
    const tryIt = async (it, act) => { host.textContent = ''; window.__said2.length = 0; I.run(host, [it], { quiet: true }); await wait(40); act(); await wait(40); return window.__said2.splice(0); };
    for (const quiet of [true, false]) {
      const o = quiet ? { quiet: true } : undefined, what = quiet ? 'a quiet ' : 'a voiced ';
      const w = B.make('n2', 5, 'write', false, o), art = B.make('m2', 0, 'art', false, o), m = B.round('t1', o).find((it) => it.type === 'match');
      if (!!w.quiet !== quiet || !!art.quiet !== quiet || !m || !!m.quiet !== quiet) bad.push(what + 'item is not marked as such');
      const s1 = await tryIt(w, () => { host.querySelector('input.answer').value = 'xyz'; host.querySelector('.q .btn.primary').click(); });
      const s2 = await tryIt(art, () => host.querySelector('.opt').click());
      const s3 = await tryIt(m, () => host.querySelector('.match .col:first-child .tile').click());
      for (const [k, s] of [['written answer', s1], ['article', s2], ['match tile', s3]]) if (quiet ? s.length : !s.length) bad.push(what + k + (quiet ? ' said ' + s : ' said nothing'));
    }
    // the runner shows an item's own verdict and note: a 12-hour answer to a timetable item is wrong on screen, with its note
    host.textContent = ''; I.run(host, [B.make('t4', 17 * 12 + 6, 'write')], { quiet: true }); await wait(30);
    host.querySelector('input.answer').value = 'le sei e mezza'; host.querySelector('.q .btn.primary').click(); await wait(40);
    const f = host.querySelector('.rfoot.show');
    if (!f || /good/.test(f.className) || !/timetable form/.test((f.querySelector('.rnote') || {}).textContent || '')) bad.push('18:30 "le sei e mezza" on screen: ' + (f ? f.className + ' / ' + f.textContent : 'no feedback'));
    host.textContent = ''; I.run(host, [B.make('t4', 17 * 12 + 6, 'write')], { quiet: true }); await wait(30);
    host.querySelector('input.answer').value = 'le venti e mezza'; host.querySelector('.q .btn.primary').click(); await wait(40);
    if (/timetable form/.test(host.querySelector('.rfoot.show').textContent)) bad.push('18:30 "le venti e mezza" (24-hour, wrong) got the 12-hour note');
    // the timetable note: only for a 12-hour form of an afternoon or evening time
    const t4 = B.items('t4'), note = (x, g) => { const r = B.make('t4', t4.indexOf(x), 'write').grade(g); return r && r.note; };
    if (!note(t4[19 * 12 + 9], 'le nove meno un quarto')) bad.push('20:45 "le nove meno un quarto" should get the note');
    if (note(t4[22 * 12 + 9], 'mezzogiorno meno un quarto')) bad.push('23:45 "mezzogiorno meno un quarto" is plain wrong, no note');
    if (note(t4[11 * 12 + 6], 'mezzanotte e mezza')) bad.push('12:30 "mezzanotte e mezza" is plain wrong, no note');
    for (const x of t4.filter((x) => x.h < 12)) for (const y of [x.h + 1, x.h + 2, x.h + 13].map((h) => B.item('clock', (h - 1) % 12 + 1, x.m))) if (note(x, y.text)) bad.push('a wrong morning answer got the note: ' + x.show + ' / ' + y.text);
    for (const x of t4.filter((x, k) => x.h > 12 && k % 5 === 0)) for (const y of t4.filter((y) => y.h >= 13 && y !== x)) for (const g of [y.text].concat(B.alts(y))) if (B.check(x, g) === 'no' && note(x, g)) bad.push('a 24-hour answer got the note: ' + x.show + ' / ' + g);
    // the mix never brings back misses of a step not passed
    const S = I.Store; B.rec('n2').m.splice(0, 9, 1, 2, 3, 4);
    if (B.passed('n2')) bad.push('n2 should not be passed here');
    for (let k = 0; k < 30; k++) if (B.mixed(10).some((it) => it.basics.step === 'n2')) { bad.push('a miss of an unpassed step in the mix'); break; }
    B.rec('n2').m.length = 0;
    // a unit's extras reach every passed step, in either slot, each also as a written item
    const snap = JSON.stringify([S.s.deal, S.s.basics]);
    ['t1', 't2', 't3'].forEach((id) => B.finish(id, 100));
    const slot = [{}, {}], wrote = {};
    for (let k = 0; k < 120; k++) B.forRound('a1-09', 2).forEach((it, j) => { slot[j][it.basics.step] = 1; if (it.basics.mode === 'write') wrote[it.basics.step] = 1; });
    for (const id of ['t1', 't2', 't3']) { if (!slot[0][id] || !slot[1][id]) bad.push('unit extras: ' + id + ' not in both slots ' + JSON.stringify(slot)); if (!wrote[id]) bad.push('unit extras: ' + id + ' never written'); }
    const [d, b] = JSON.parse(snap); S.s.deal = d; S.s.basics = b; S.save();
    return bad;
  }));

  // 2. Enter: by keyboard the first option has the focus; the Enter that leaves an answer does not answer the next one,
  // held or pressed twice; by mouse nothing is focused
  await p.goto(base + '#basics'); await p.waitForTimeout(100);
  await p.evaluate(() => { window.__runs.splice(0).forEach((r) => r.stop()); const B = ITALIANO.Basics, host = document.querySelector('.block-page') || document.getElementById('main'), its = [0, 1, 2, 3].map((i) => B.make('d1', i, 'next'));
    host.textContent = ''; const go = document.createElement('button'); go.id = 'kgo'; go.textContent = 'go'; go.onclick = () => ITALIANO.run(host, its, { quiet: true }); host.append(go); });
  const at = () => p.evaluate(() => [(document.querySelector('.rcount') || {}).textContent, !!document.querySelector('.rfoot.show'), document.activeElement && document.activeElement.matches('.opt') && document.activeElement === document.querySelector('.opt')].join('|'));
  await p.focus('#kgo'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
  if (await at() !== '1 / 4|false|true') errs.push('keyboard: the first option should have the focus: ' + await at());
  await p.waitForTimeout(400); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
  if (!/^1 \/ 4\|true/.test(await at())) errs.push('keyboard: Enter on the option should answer: ' + await at());
  await p.keyboard.press('Enter'); await p.waitForTimeout(80); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
  if (await at() !== '2 / 4|false|true') errs.push('keyboard: a second Enter after Continue answered the next question: ' + await at());
  await p.waitForTimeout(400); await p.keyboard.press('Enter'); await p.waitForTimeout(60);
  await p.keyboard.down('Enter'); await p.waitForTimeout(500); await p.keyboard.down('Enter'); await p.waitForTimeout(60); await p.keyboard.up('Enter'); await p.waitForTimeout(60);
  if (await at() !== '3 / 4|false|true') errs.push('keyboard: a held Enter went past the next question: ' + await at());
  await p.click('.opt >> nth=0'); await p.waitForTimeout(60); await p.click('.rfoot.show .btn.primary'); await p.waitForTimeout(100);
  if (await at() !== '4 / 4|false|false') errs.push('mouse: nothing should take the focus: ' + await at());

  // 3. a step round without listening: silent, every item quiet, and practice only (best, rounds and passed unchanged)
  await p.goto(base + '#'); await p.waitForTimeout(80); await p.goto(base + '#basics-time-1'); await p.waitForTimeout(150);
  if (!/passed with listening on/.test(await p.textContent('.bquiet'))) errs.push('the step card should say a round without listening is practice');
  let before = await recs(); await said();
  await p.check('#basics-quiet'); await p.click('.intro .btn.primary');
  if (!await playOut(quietLook('quiet step round'))) errs.push('the quiet step round did not finish');
  if ((await said()).length) errs.push('a quiet step round said something');
  if (await recs() !== before) errs.push('a round without listening changed a step result: ' + before + ' / ' + await recs());
  if (!/passed with listening on/.test(await p.textContent('.result .lead'))) errs.push('the result of a quiet round should say it was practice');
  await p.screenshot({ path: OUT + 'basics-practice-en.png', fullPage: true });
  // with listening the same round counts (and speaks)
  await p.goto(base + '#'); await p.waitForTimeout(80); await p.goto(base + '#basics-time-1'); await p.waitForTimeout(150);
  before = JSON.parse(await recs()).find((x) => x[0] === 't1');
  await p.click('.intro .btn.primary'); await playOut(() => {});
  if (JSON.parse(await recs()).find((x) => x[0] === 't1')[2] !== before[2] + 1) errs.push('a round with listening should count');
  if (!(await said()).length) errs.push('a round with listening said nothing (the stand-in is not working)');
  // no voice on the device: no switch, a line instead; the round counts; the switch appears when a voice arrives
  await p.evaluate(() => { ITALIANO.Speech.canSpeak = () => false; });
  await p.goto(base + '#'); await p.waitForTimeout(80); await p.goto(base + '#basics-time-1'); await p.waitForTimeout(150);
  if (await p.$('#basics-quiet') || !(await p.$('p.bquiet'))) errs.push('no voice: the card should say so instead of the switch');
  before = JSON.parse(await recs()).find((x) => x[0] === 't1');
  await p.click('.intro .btn.primary'); await playOut((q) => { if (q.audio || q.hidden) errs.push('no voice: a listening item ' + q.mode); });
  if (JSON.parse(await recs()).find((x) => x[0] === 't1')[2] !== before[2] + 1) errs.push('without a voice on the device a round should count');
  await p.goto(base + '#'); await p.waitForTimeout(80); await p.goto(base + '#basics-time-1'); await p.waitForTimeout(150);
  await p.evaluate(() => { ITALIANO.Speech.canSpeak = () => true; ITALIANO.Store.save(); }); await p.waitForTimeout(80);
  if (!(await p.$('#basics-quiet')) || await p.$('p.bquiet')) errs.push('the switch should appear in place when a voice arrives');

  // 4. the mix played to its end, without listening and with it: silent when quiet, and no step record changes
  for (const quiet of [true, false]) {
    await p.goto(base + '#'); await p.waitForTimeout(80); await p.goto(base + '#basics-mix'); await p.waitForTimeout(150);
    before = await recs(); await said();
    if (quiet) await p.check('#basics-quiet');
    await p.click('.intro .btn.primary');
    if (!await playOut(quiet ? quietLook('quiet mix') : () => {})) errs.push('the mix did not finish');
    const s = await said();
    if (quiet ? s.length : !s.length) errs.push('mix ' + (quiet ? 'without listening said ' + s : 'with listening said nothing'));
    if (await recs() !== before) errs.push('a mix changed a step result: ' + before + ' / ' + await recs());
  }
  const mixes = await p.evaluate(() => [window.__mixes, window.__mixBad]);
  if (!(mixes[0] >= 20) || mixes[1].length) errs.push('mix rounds without a written item: ' + JSON.stringify(mixes));

  // 5. #basics-mix-1 is not a screen: the Basics home, as other unknown Basics routes
  await p.goto(base + '#basics-mix-1'); await p.waitForTimeout(150);
  if ((await p.textContent('.block-head h1')) !== 'Le basi' || await p.$('.intro')) errs.push('#basics-mix-1 should show the Basics home');
  // the switch and its practice line in Hebrew
  await p.selectOption('#top-lang', 'he'); await p.waitForTimeout(200); await p.goto(base + '#basics-time-1'); await p.waitForTimeout(150);
  if (!/[֐-׿]/.test(await p.textContent('.bpractice'))) errs.push('he: the practice line is not translated');
  await p.screenshot({ path: OUT + 'basics-practice-card-he.png', fullPage: true });
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(150);
  await p.evaluate(() => { const Sp = ITALIANO.Speech; Sp.say = Sp.__say; Sp.canSpeak = Sp.__canK; });
  });

  /* L. the alphabet and countries steps by keyboard only, in Hebrew, without listening: every item quiet, nothing said */
  await sec('L keyboard', async () => {
  await p.goto(base + '#basics'); await p.waitForTimeout(100); await p.selectOption('#top-lang', 'he'); await p.waitForTimeout(200);
  await p.evaluate(() => { const Sp = ITALIANO.Speech; Sp.__sayL = Sp.say; window.__said3 = []; Sp.say = (x) => { window.__said3.push(String(x)); return Promise.resolve(true); }; Sp.__canL = Sp.canSpeak; Sp.canSpeak = () => true; });
  for (const [id, hash] of STEPS.filter(([id]) => /^[lc]\d$/.test(id))) {
    await p.goto(base + '#'); await p.waitForTimeout(60); await p.goto(base + '#basics-' + hash); await p.waitForTimeout(150);
    const before = await p.evaluate((id) => JSON.stringify(ITALIANO.Store.s.basics && ITALIANO.Store.s.basics[id] || {}), id);
    // the switch (when the step listens) and Start, by keyboard
    if (await p.$('#basics-quiet')) { await p.focus('#basics-quiet'); await p.keyboard.press('Space'); if (!(await p.isChecked('#basics-quiet'))) errs.push('L ' + id + ': the switch did not take Space'); }
    await p.focus('.intro .btn.primary'); await p.keyboard.press('Enter');
    let n = 0;
    for (; n < 60; n++) {
      await p.waitForTimeout(60);
      if (await p.$('.result')) break;
      if (await p.$('.rfoot.show .btn.primary')) { await p.waitForTimeout(420); await p.keyboard.press('Enter'); continue; }
      const q = await p.evaluate(() => { const it = window.__cur; if (!it || !document.querySelector('.stage .q')) return null; return { type: it.type, quiet: !!it.quiet, audio: !!it.audio, answer: it.answer, pairs: it.pairs, n: it.options ? it.options.length : 0, mode: it.basics.mode, ask: (document.querySelector('.stage .ask') || {}).textContent || '' }; });
      if (!q) continue;
      if (!q.quiet || q.audio) errs.push('L ' + id + ' ' + q.mode + ': not quiet, or listens');
      if (q.ask && !/[\u0590-\u05ff]/.test(q.ask)) errs.push('L he: an instruction line in English: ' + q.ask);
      if (q.type === 'choice') {
        // the first option takes the focus after a key; Tab to the right one, then Enter (not within 400 ms)
        await p.keyboard.press('Shift'); await p.waitForTimeout(80);
        for (let k = 0; k < q.answer; k++) await p.keyboard.press('Tab');
        const ok = await p.evaluate((a) => document.activeElement === document.querySelectorAll('.stage .opt')[a], q.answer);
        if (!ok) { errs.push('L ' + id + ': Tab did not reach option ' + q.answer); await p.evaluate((a) => document.querySelectorAll('.stage .opt')[a].focus(), q.answer); }
        await p.waitForTimeout(420); await p.keyboard.press('Enter');
      } else if (q.type === 'type') {
        await p.waitForTimeout(60); await p.keyboard.type(q.answer); await p.keyboard.press('Enter');
      } else if (q.type === 'match') {
        for (const [w, d] of q.pairs) for (const [col, t] of [['first', w], ['last', d]]) {
          await p.evaluate(([col, t]) => [...document.querySelectorAll('.match .col:' + col + '-child .tile')].find((e) => e.textContent === t).focus(), [col, t]);
          await p.keyboard.press('Enter'); await p.waitForTimeout(30);
        }
      } else { errs.push('L ' + id + ': stuck on ' + q.type); break; }
    }
    const res = await p.$('.result') ? await p.textContent('.result .score') : null;
    if (res !== '100%') errs.push('L ' + id + ': played by keyboard, the round ended with ' + res);
    const after = await p.evaluate((id) => JSON.stringify(ITALIANO.Store.s.basics && ITALIANO.Store.s.basics[id] || {}), id);
    // a step that listens: a quiet round is practice; one without listening questions counts
    const listens = await p.evaluate((id) => ITALIANO.Basics.listens(id), id), b0 = JSON.parse(before), b1 = JSON.parse(after);
    if (listens ? (b1.n || 0) !== (b0.n || 0) : (b1.n || 0) !== (b0.n || 0) + 1) errs.push('L ' + id + ': rounds before/after ' + b0.n + '/' + b1.n + (listens ? ' (practice must not count)' : ' (should count)'));
  }
  const said = await p.evaluate(() => window.__said3.splice(0));
  if (said.length) errs.push('L: a round without listening said ' + said.slice(0, 5));
  await p.evaluate(() => { const Sp = ITALIANO.Speech; Sp.say = Sp.__sayL; Sp.canSpeak = Sp.__canL; });
  await p.selectOption('#top-lang', 'en'); await p.waitForTimeout(150);
  });

  /* I. the language packs: every Basics string translated, its Italian (**…**) untouched */
  const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
  const keys = new Set(), src = fs.readFileSync(path.join(root, 'js', 'basics.js'), 'utf8'), app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
  const appPart = app.slice(app.indexOf('/* ---------- Basics'), app.indexOf('/* ---------- router'));
  for (const s of [src, appPart]) for (const m of s.matchAll(/\bt\("((?:[^"\\]|\\.)*)"/g)) keys.add(JSON.parse('"' + m[1] + '"'));
  ['Type the digits', "Also right. The course's form:", 'Right. In Italian a number is written as one word.', 'Right. Learn it with its article:'].forEach((k) => keys.add(k));
  if (keys.size < 30) errs.push('packs: only ' + keys.size + ' Basics strings found');
  const bold = (s) => (s.match(/\*\*[^*]+\*\*/g) || []).sort().join('|');
  for (const [code, script] of [['ru', /[Ѐ-ӿ]/], ['he', /[֐-׿]/]]) {
    let pack = null; global.ITALIANO = { addLanguage: (x) => { pack = x; } };
    new Function(fs.readFileSync(path.join(root, 'content', 'lang', code + '.js'), 'utf8'))();
    if (code === 'ru' && !['Start mixed practice', 'Mixed practice'].every((k) => /практик/.test(pack.ui[k]))) errs.push('ru: the mix button and heading should use one word (практика)');
    for (const k of keys) {
      const v = pack.ui[k];
      if (!v || /^EN: /.test(v) || !script.test(v)) errs.push(code + ': not translated: ' + k);
      else if (bold(v) !== bold(k)) errs.push(code + ': the Italian in **…** must stay as it is: ' + k + ' / ' + v);
      else if ((k.match(/\{\w+\}/g) || []).sort().join() !== (v.match(/\{\w+\}/g) || []).sort().join()) errs.push(code + ': placeholders differ: ' + k);
    }
  }

  } catch (e) { errs.push('crashed: ' + String((e && e.message) || e).split('\n')[0]); }
  console.log('ERRORS', errs.slice(0, 30));
  await b.close();
})();
