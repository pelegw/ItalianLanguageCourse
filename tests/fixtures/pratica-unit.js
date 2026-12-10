/* A complete small unit with every In pratica field (tools/SCHEMA.md), and the level's own exam tasks, for the tests only:
   never loaded by index.html. In a browser it is appended to the A1 file (the tests serve content/a1.js with it at the
   end): the unit joins A1 as its last unit and A1 gets `exam`. In Node, require() gives { unit, exam } (the unit
   without an id). Its Italian was written for the tests; it is not course content. */
(function () {
  "use strict";
  const unit = {
    title: "Un biglietto, per favore",
    subtitle: "Tickets, timetables and announcements",
    goals: ["Buy a train ticket", "Read a departures board and a ticket", "Understand a station announcement"],
    qlang: "it",
    vocab: [
      ["il treno", "the train", "Il treno parte alle otto.", "The train leaves at eight."],
      ["il binario", "the platform", "Il treno per Firenze parte dal binario tre.", "The train to Florence leaves from platform three."],
      ["il biglietto", "the ticket", "Ho già il biglietto.", "I already have the ticket."],
      ["la biglietteria", "the ticket office", "La biglietteria è a destra.", "The ticket office is on the right."],
      ["l'orario", "the timetable", "Guardo l'orario dei treni.", "I look at the train timetable."],
      ["la partenza", "the departure", "La partenza è alle nove.", "The departure is at nine."],
      ["l'arrivo", "the arrival", "L'arrivo è alle dieci.", "The arrival is at ten."],
      ["il ritardo", "the delay", "Scusate il ritardo.", "Sorry for the delay."],
      ["solo andata", "one way", "Vorrei un biglietto di solo andata.", "I'd like a one-way ticket."],
      ["andata e ritorno", "return (ticket)", "Un biglietto di andata e ritorno, per favore.", "A return ticket, please."],
      ["la classe", "the class", "Viaggio in seconda classe.", "I travel in second class."],
      ["il posto", "the seat", "Il mio posto è vicino al finestrino.", "My seat is by the window."],
      ["partire", "to leave", "A che ora parte il treno?", "What time does the train leave?"],
      ["arrivare", "to arrive", "Arriviamo a Firenze alle undici.", "We arrive in Florence at eleven."],
      ["cambiare", "to change", "Devo cambiare treno a Bologna?", "Do I have to change trains in Bologna?"],
      ["la stazione", "the station", "La stazione è vicino al centro.", "The station is near the centre."]
    ],
    grammar: [
      {
        h: "Partire and arrivare",
        body: "**Partire** (to leave) is a regular verb in -ire and **arrivare** (to arrive) a regular verb in -are.\n\nYou leave **da** a place and arrive **a** a city.",
        table: [["io", "parto", "arrivo"], ["tu", "parti", "arrivi"], ["lui / lei / Lei", "parte", "arriva"], ["noi", "partiamo", "arriviamo"], ["voi", "partite", "arrivate"], ["loro", "partono", "arrivano"]],
        tcols: "sii", verb: ["partire", "arrivare"],
        examples: [["Parto alle otto.", "I leave at eight."], ["Arriviamo a Firenze alle undici.", "We arrive in Florence at eleven."]]
      },
      {
        h: "Ci vuole, ci vogliono",
        body: "**Ci vuole** with a singular and **ci vogliono** with a plural say how long something takes.",
        examples: [["Ci vuole un'ora.", "It takes an hour."], ["Ci vogliono quaranta minuti.", "It takes forty minutes."]],
        beyond: true
      }
    ],
    phrases: [
      ["A che ora parte il prossimo treno?", "What time does the next train leave?"],
      ["Da quale binario parte?", "Which platform does it leave from?"],
      ["Quanto costa il biglietto?", "How much is the ticket?"],
      ["Devo cambiare a Bologna?", "Do I have to change in Bologna?"],
      ["Il treno è in ritardo.", "The train is late."],
      ["Vorrei due biglietti per Roma.", "I'd like two tickets to Rome."],
      ["Posso pagare con la carta?", "Can I pay by card?"],
      ["Il viaggio dura due ore.", "The journey takes two hours."],
      ["Scusi, dov'è la biglietteria?", "Excuse me, where is the ticket office?"],
      ["Arrivo alle sette e mezza.", "I arrive at half past seven."]
    ],
    dialogue: {
      title: "Domani a Firenze",
      setting: "Laura tells her friend Franco about tomorrow's trip.",
      cast: { Laura: "f", Franco: "m" },
      lines: [
        ["Laura", "Franco, domani vado a Firenze.", "Franco, tomorrow I'm going to Florence."],
        ["Franco", "In treno o in pullman?", "By train or by coach?"],
        ["Laura", "In treno. È più veloce.", "By train. It's faster."],
        ["Franco", "A che ora parti?", "What time are you leaving?"],
        ["Laura", "Parto alle otto e arrivo alle nove meno dieci.", "I leave at eight and arrive at ten to nine."],
        ["Franco", "Hai già il biglietto?", "Do you already have the ticket?"],
        ["Laura", "No, lo compro stasera in stazione.", "No, I'm buying it this evening at the station."],
        ["Franco", "Allora buon viaggio!", "Have a good trip, then!"]
      ],
      questions: [
        { q: "Dove va Laura domani?", options: ["A Firenze", "A Roma", "A Bologna"], a: 0, en: "Where is Laura going tomorrow?" },
        { q: "Come viaggia Laura?", options: ["In pullman", "In treno", "In macchina"], a: 1, en: "How is Laura travelling?" },
        { q: "Quando compra il biglietto?", options: ["Domani mattina", "Adesso", "Stasera"], a: 2, en: "When is she buying the ticket?" }
      ],
      tf: [
        ["Laura va a Firenze in treno.", true, "Laura is going to Florence by train.", 2],
        ["Laura parte alle nove.", false, "Laura leaves at nine.", 4],
        ["Laura ha già il biglietto.", false, "Laura already has the ticket.", 6],
        ["Franco augura buon viaggio a Laura.", true, "Franco wishes Laura a good trip.", 7]
      ]
    },
    drills: [
      { q: "Il treno ___ alle otto.", a: "parte", options: ["parto", "parte", "partono"], en: "The train leaves at eight.", g: 0 },
      { q: "Noi ___ a Firenze alle undici.", a: "arriviamo", options: ["arrivate", "arrivano", "arriviamo"], en: "We arrive in Florence at eleven.", g: 0 },
      { q: "Tu a che ora ___?", a: "parti", options: ["parti", "parte", "partite"], en: "What time do you leave?", g: 0 },
      { q: "I miei amici ___ stasera.", a: "arrivano", options: ["arriva", "arrivano", "arrivi"], en: "My friends arrive this evening.", g: 0 },
      { q: "Voi ___ domani?", a: "partite", options: ["partiamo", "partono", "partite"], en: "Are you (plural) leaving tomorrow?", g: 0 },
      { q: "Io ___ alle nove meno dieci.", a: "arrivo", options: ["arrivo", "arriva", "arrivi"], en: "I arrive at ten to nine.", g: 0 },
      { q: "Ci ___ un'ora in treno.", a: "vuole", options: ["vuole", "vogliono", "vuoi"], en: "It takes an hour by train.", g: 1 },
      { q: "Ci ___ due ore in pullman.", a: "vogliono", options: ["vuole", "vogliono", "volete"], en: "It takes two hours by coach.", g: 1 },
      { q: "Il treno parte ___ binario sette.", a: "dal", options: ["al", "dal", "del"], en: "The train leaves from platform seven." },
      { q: "Vorrei un biglietto ___ Roma.", a: "per", options: ["a", "per", "da"], en: "I'd like a ticket to Rome." },
      { q: "Laura ___ il biglietto in stazione.", a: "compra", base: "comprare", options: ["compra", "compri", "comprano"], en: "Laura buys the ticket at the station." }
    ],
    reading: {
      title: "Gita a Verona",
      text: "Cari studenti,\n\nsabato andiamo a Verona in treno. Ci vediamo alle otto davanti alla biglietteria della stazione. Il treno parte alle otto e venti dal binario quattro e arriva a Verona alle nove e mezza. Il biglietto costa dodici euro, andata e ritorno. Portate l'acqua e un panino! Il treno per tornare parte alle sei di sera.\n\nA sabato,\nChiara",
      en: "Dear students,\n\non Saturday we are going to Verona by train. We meet at eight in front of the station's ticket office. The train leaves at twenty past eight from platform four and arrives in Verona at half past nine. The ticket costs twelve euros, return. Bring water and a sandwich! The train back leaves at six in the evening.\n\nSee you on Saturday,\nChiara",
      questions: [
        { q: "Dove si incontrano gli studenti?", options: ["Davanti alla biglietteria", "Al binario quattro", "A Verona"], a: 0, en: "Where do the students meet?" },
        { q: "A che ora parte il treno?", options: ["Alle otto", "Alle otto e venti", "Alle nove e mezza"], a: 1, en: "What time does the train leave?" },
        { q: "Quanto costa il biglietto?", options: ["Sei euro", "Venti euro", "Dodici euro"], a: 2, en: "How much is the ticket?" },
        { q: "Che cosa portano gli studenti?", options: ["L'acqua e un panino", "Un libro", "Un ombrello"], a: 0, en: "What do the students bring?" }
      ],
      tf: [
        ["Gli studenti vanno a Verona in pullman.", false, "The students go to Verona by coach.", "andiamo a Verona in treno"],
        ["Il treno arriva a Verona alle nove e mezza.", true, "The train arrives in Verona at half past nine.", "arriva a Verona alle nove e mezza"],
        ["Il biglietto è di solo andata.", false, "The ticket is one way.", "costa dodici euro, andata e ritorno"],
        ["Il treno per tornare parte alle sei di sera.", true, "The train back leaves at six in the evening.", "Il treno per tornare parte alle sei di sera"]
      ]
    },
    tasks: [
      { t: "match", kind: "qa", pairs: [["A che ora parte il treno?", "Alle otto e venti."], ["Da quale binario parte?", "Dal binario quattro."], ["Quanto costa il biglietto?", "Dodici euro."], ["Devo cambiare?", "No, è un treno diretto."], ["Quanto tempo ci vuole?", "Un'ora e mezza."]] },
      { t: "sort", ask: "Who says it: the traveller or the ticket clerk?", bins: ["the traveller", "the ticket clerk"], items: [["Mi dica.", 1], ["Vorrei un biglietto per Roma.", 0], ["Solo andata o andata e ritorno?", 1], ["Andata e ritorno, per favore.", 0], ["Sono trenta euro.", 1], ["Posso pagare con la carta?", 0]] },
      { t: "transform", how: "formal", from: "A che ora parti?", a: "A che ora parte?", en: "What time are you leaving? (formal)" },
      { t: "passage", title: "In stazione", text: "Ogni lunedì Laura ___ il treno delle otto. Il treno ___ dal binario due e ___ a Bologna alle nove. Laura compra il biglietto ___ biglietteria.",
        gaps: [{ a: "prende", options: ["prende", "prendi", "prendono"] }, { a: "parte", base: "partire" }, { a: "arriva", base: "arrivare" }, { a: "alla", options: ["alla", "al", "dalla"] }],
        en: "Every Monday Laura takes the eight o'clock train. The train leaves from platform two and arrives in Bologna at nine. Laura buys the ticket at the ticket office." }
    ],
    pratica: {
      title: "Alla biglietteria",
      setting: "At a station's ticket office, a traveller buys two tickets to Florence.",
      cast: { Bigliettaio: "m", Laura: "f" },
      learner: "Laura",
      lines: [
        ["Bigliettaio", "Buongiorno, mi dica.", "Good morning, how can I help?"],
        ["Laura", "Buongiorno. Vorrei due biglietti per Firenze.", "Good morning. I'd like two tickets to Florence."],
        ["Bigliettaio", "Solo andata o andata e ritorno?", "One way or return?"],
        ["Laura", "Andata e ritorno, per favore. A che ora parte il prossimo treno?", "Return, please. What time does the next train leave?"],
        ["Bigliettaio", "Alle otto e dieci, dal binario cinque.", "At ten past eight, from platform five."],
        ["Laura", "Quanto costano i biglietti?", "How much are the tickets?"],
        ["Bigliettaio", "Sono sessanta euro in tutto.", "That's sixty euros altogether."],
        ["Laura", "Ecco a Lei. Grazie, arrivederci!", "Here you are. Thank you, goodbye!"]
      ],
      phrases: [
        ["Asking for a ticket", "Vorrei un biglietto per Firenze.", "I'd like a ticket to Florence."],
        ["One way or return", "Andata e ritorno, per favore.", "Return, please."],
        ["Asking when the train leaves", "A che ora parte il prossimo treno?", "What time does the next train leave?"],
        ["Asking the platform", "Da quale binario parte?", "Which platform does it leave from?"],
        ["Asking the price", "Quanto costa?", "How much is it?"],
        ["Asking about a change", "Devo cambiare?", "Do I have to change?"]
      ],
      tf: [
        ["Laura vuole due biglietti.", true, "Laura wants two tickets.", 1],
        ["Laura compra due biglietti di solo andata.", false, "Laura buys two one-way tickets.", 3],
        ["Il treno parte dal binario cinque.", true, "The train leaves from platform five.", 4],
        ["I biglietti costano trenta euro in tutto.", false, "The tickets cost thirty euros altogether.", 6]
      ],
      order: [[0, 4]]
    },
    realia: [
      { type: "table", title: "Partenze", head: ["Ora", "Destinazione", "Treno", "Binario", "Ritardo"],
        rows: [["8:10", "Firenze", "Frecciarossa", "5", ""], ["8:36", "Ravenna", "Regionale", "3", "10 minuti"], ["9:05", "Milano", "Intercity", "7", ""], ["9:20", "Venezia", "Regionale", "2", "5 minuti"]],
        en: "Departures: time, destination, train, platform, delay.",
        tf: [
          ["Il treno per Firenze parte dal binario 5.", true, "The train to Florence leaves from platform 5.", "8:10 Firenze Frecciarossa 5"],
          ["Il regionale per Ravenna è in ritardo.", true, "The regional train to Ravenna is late.", "Ravenna Regionale 3 10 minuti"],
          ["Il treno per Venezia parte alle 9:05.", false, "The train to Venice leaves at 9:05.", "9:20 Venezia Regionale"],
          ["Il treno per Milano è un regionale.", false, "The train to Milan is a regional train.", "9:05 Milano Intercity"]
        ],
        questions: [{ q: "A che ora parte il treno per Milano?", options: ["Alle 8:36", "Alle 9:05", "Alle 9:20"], a: 1, en: "What time does the train to Milan leave?" }] },
      { type: "ticket", title: "Biglietto", rows: [["Da", "Bologna Centrale"], ["A", "Firenze Santa Maria Novella"], ["Data", "06/07"], ["Partenza", "8:10"], ["Arrivo", "8:48"], ["Classe", "2"], ["Carrozza", "4"], ["Posto", "12A"], ["Prezzo", "15,00 euro"]],
        en: "Ticket: from Bologna Centrale to Florence Santa Maria Novella, 6 July, leaving 8:10, arriving 8:48, second class, coach 4, seat 12A, price 15.00 euros.",
        tf: [
          ["Il treno arriva a Firenze alle 8:48.", true, "The train arrives in Florence at 8:48.", "Arrivo 8:48"],
          ["Il posto è in prima classe.", false, "The seat is in first class.", "Classe 2"],
          ["Il biglietto costa 15 euro.", true, "The ticket costs 15 euros.", "Prezzo 15,00 euro"],
          ["Il posto è nella carrozza 12.", false, "The seat is in coach 12.", "Carrozza 4"]
        ] },
      { type: "notice", title: "Avviso", lines: ["AVVISO AI VIAGGIATORI", "Sabato e domenica la biglietteria è chiusa.", "I biglietti si comprano alle macchinette automatiche.", "Grazie per la collaborazione."],
        en: "Notice to travellers. On Saturday and Sunday the ticket office is closed. Tickets can be bought from the ticket machines. Thank you for your cooperation.",
        tf: [
          ["La biglietteria è aperta il sabato.", false, "The ticket office is open on Saturday.", "Sabato e domenica la biglietteria è chiusa."],
          ["Il fine settimana si comprano i biglietti alle macchinette.", true, "At the weekend tickets are bought from the machines.", "I biglietti si comprano alle macchinette automatiche."],
          ["L'avviso è per i viaggiatori.", true, "The notice is for travellers.", "AVVISO AI VIAGGIATORI"],
          ["La domenica la biglietteria apre alle otto.", false, "On Sunday the ticket office opens at eight.", "Sabato e domenica la biglietteria è chiusa."]
        ] },
      { type: "form", title: "Biblioteca comunale: modulo di iscrizione",
        fields: [["Cognome", "Walker"], ["Nome", "Emma"], ["Data di nascita", "12/03/1995", ["12/3/1995", "12-03-1995", "12.03.1995"]], ["Nazionalità", "inglese"], ["Telefono", "333 555 0147", ["3335550147"]], ["E-mail", "emma.walker@example.com"]],
        source: "Mi chiamo Emma Walker. Sono inglese e la mia data di nascita è il 12/03/1995. Il mio numero di telefono è 333 555 0147 e la mia e-mail è emma.walker@example.com.",
        en: "My name is Emma Walker. I am English and my date of birth is 12/03/1995. My phone number is 333 555 0147 and my e-mail is emma.walker@example.com." }
    ],
    listen: [
      { kind: "announcement", voice: "f", title: "Annuncio in stazione",
        text: "Attenzione, per favore. Il treno regionale per Ravenna delle otto e trentasei parte dal binario sette, non dal binario tre. Il treno ha dieci minuti di ritardo. Ci scusiamo per il disagio.",
        en: "Attention, please. The 8:36 regional train to Ravenna leaves from platform seven, not platform three. The train is ten minutes late. We apologise for the inconvenience.",
        tf: [
          ["Il treno va a Ravenna.", true, "The train is going to Ravenna.", "Il treno regionale per Ravenna"],
          ["Il treno parte dal binario tre.", false, "The train leaves from platform three.", "parte dal binario sette, non dal binario tre"],
          ["Il treno è in orario.", false, "The train is on time.", "Il treno ha dieci minuti di ritardo."],
          ["È un treno regionale.", true, "It is a regional train.", "Il treno regionale per Ravenna"]
        ],
        questions: [
          { q: "Da quale binario parte il treno?", options: ["Dal binario tre", "Dal binario sette", "Dal binario otto"], a: 1, en: "Which platform does the train leave from?" },
          { q: "Quanti minuti di ritardo ha il treno?", options: ["Cinque", "Dieci", "Trentasei"], a: 1, en: "How many minutes late is the train?" }
        ] },
      { kind: "voicemail", voice: "m", title: "Un messaggio in segreteria",
        text: "Ciao Laura, sono Franco. Domani non posso venire a Firenze con te: devo lavorare. Il mio biglietto è per il treno delle otto e dieci. Lo vuoi tu? Chiamami stasera. Ciao!",
        en: "Hi Laura, it's Franco. Tomorrow I can't come to Florence with you: I have to work. My ticket is for the ten past eight train. Do you want it? Call me this evening. Bye!",
        questions: [
          { q: "Perché Franco non va a Firenze?", options: ["Perché è malato", "Perché deve lavorare", "Perché il treno è in ritardo"], a: 1, en: "Why isn't Franco going to Florence?" },
          { q: "Quando deve chiamare Laura?", options: ["Stasera", "Domani mattina", "Alle otto e dieci"], a: 0, en: "When should Laura call?" }
        ] }
    ],
    writing2: { kind: "form", realia: 3, prompt: "Fill in the library's form for Emma." },
    writing: { prompt: "Write a short message to a friend: where you are going by train, when you leave and when you arrive.", words: [20, 40],
      model: "Ciao Paola! Sabato vado a Verona in treno con la mia classe. Parto alle otto e venti e arrivo alle nove e mezza. Torno la sera. A presto!" },
    speaking: { prompt: "Talk about a train journey you often make.", points: ["where you go", "when you leave", "how long it takes"],
      model: "Il venerdì vado a Bologna in treno. Parto alle sei di sera e arrivo alle sette. Ci vuole un'ora. Leggo un libro sul treno." },
    roleplay: { scenario: "You are at a ticket office. Buy a return ticket to Florence and ask about the platform.", role: "a ticket clerk at a station", starter: "Buongiorno, mi dica." },
    culture: "In Italy a regional train ticket bought on paper must be validated in a machine on the platform before you get on."
  };
  const exam = {
    writing: [{ prompt: "Write an e-mail to a friend about a day trip by train: where you go, when you leave and come back, and what you do there.", words: [20, 40],
      model: "Ciao Silvia! Domenica vado a Ravenna in treno con Marco. Partiamo alle nove dal binario due e torniamo alle sette di sera. Visitiamo il centro e mangiamo in una trattoria. A presto!" }],
    forms: [{ title: "Piscina comunale: modulo di iscrizione", fields: [["Cognome", "Rossi"], ["Nome", "Carla"], ["Età", "34", ["trentaquattro"]], ["Città", "Bologna"], ["Telefono", "347 555 0188", ["3475550188"]]],
      source: "Mi chiamo Carla Rossi e ho trentaquattro anni. Abito a Bologna. Il mio numero di telefono è 347 555 0188.",
      en: "My name is Carla Rossi and I am thirty-four. I live in Bologna. My phone number is 347 555 0188." }],
    speaking: [{ prompt: "Talk about your town and how you travel in it.", points: ["where you live", "how you go to work or school", "a trip you like"],
      model: "Abito a Bologna, in centro. Vado a scuola a piedi o in autobus. Il fine settimana prendo il treno e vado al mare." }],
    questions: [["Come ti chiami?", "What's your name?", "Mi chiamo Laura."], ["Di dove sei?", "Where are you from?", "Sono di Bologna."], ["Dove abiti?", "Where do you live?", "Abito in via Roma."], ["Che lavoro fai?", "What do you do?", "Sono impiegata."]]
  };
  if (typeof ITALIANO !== "undefined" && ITALIANO.levels && ITALIANO.levels.A1) {
    const L = ITALIANO.levels.A1;
    unit.id = "a1-" + String(L.units.length + 1).padStart(2, "0");
    L.units.push(unit); L.exam = exam;
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { unit, exam };
})();
