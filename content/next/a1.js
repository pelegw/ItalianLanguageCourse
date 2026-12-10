/* The rebuilt level, staged: written by tools/content/run.js (README.md there, "Whole units"). Never loaded by
   index.html; the units go into content/<level>.js only at the switch. */
ITALIANO.register({
  level: "A1",
  next: true,
  title: "Primi passi",
  blurb: "After this level you can introduce yourself, order food and drink, get around town, talk about your family, home and routine, make simple plans and say what you did yesterday.",
  units: [
    {
      id: "a1-02",
      title: "Paesi e lingue",
      subtitle: "Countries, nationalities and languages",
      goals: ["Say where you are from and ask others", "Give your nationality", "Say which languages you speak", "Say where you live", "Say what you are not, with non"],
      fields: [
        { en: "countries", from: 0, to: 14 },
        { en: "nationalities", from: 15, to: 28 },
        { en: "languages and first adjectives", from: 29, to: 44 }
      ],
      vocab: [
        ["l'Italia", "Italy", "L'Italia è bella.", "Italy is beautiful."],
        ["l'Inghilterra", "England", "Emma è di Londra, in Inghilterra.", "Emma is from London, in England."],
        ["gli Stati Uniti", "the United States", "Gli Stati Uniti sono grandi.", "The United States is big."],
        ["la Francia", "France", "Parigi è in Francia.", "Paris is in France."],
        ["il paese", "country", "Di che paese sei?", "What country are you from?"],
        ["l'Austria", "Austria", "L'Austria è a nord dell'Italia.", "Austria is north of Italy."],
        ["il Brasile", "Brazil", "Il Brasile è un paese molto grande.", "Brazil is a very big country."],
        ["la Cina", "China", "Elena è in Cina con un'amica.", "Elena is in China with a friend."],
        ["la Germania", "Germany", "Roberto abita in Germania.", "Roberto lives in Germany."],
        ["il Giappone", "Japan", "Laura abita in Giappone.", "Laura lives in Japan."],
        ["il Portogallo", "Portugal", "Il Portogallo è piccolo, ma molto bello.", "Portugal is small, but very beautiful."],
        ["la Spagna", "Spain", "La Spagna è un paese molto bello.", "Spain is a very beautiful country."],
        ["la Svizzera", "Switzerland", "La Svizzera è un paese piccolo.", "Switzerland is a small country."],
        ["il nord", "north", "Milano è nel nord dell'Italia.", "Milan is in the north of Italy."],
        ["il sud", "south", "Il sud dell'Italia è molto bello.", "The south of Italy is very beautiful."],
        ["italiano", "Italian", "Marco è italiano.", "Marco is Italian."],
        ["inglese", "English", "Emma è inglese.", "Emma is English."],
        ["americano", "American", "Tom è americano.", "Tom is American."],
        ["francese", "French", "Lei è francese?", "Is she French?"],
        ["tedesco", "German", "Franco non è tedesco, è svizzero.", "Franco isn't German, he's Swiss."],
        ["spagnolo", "Spanish", "Pablo è spagnolo, ma abita a Bologna.", "Pablo is Spanish, but he lives in Bologna."],
        ["austriaco", "Austrian", "Silvia non è tedesca: è austriaca.", "Silvia isn't German: she's Austrian."],
        ["brasiliano", "Brazilian", "Luigi e Paola sono brasiliani.", "Luigi and Paola are Brazilian."],
        ["cinese", "Chinese", "Parlo un po' di cinese.", "I speak a little Chinese."],
        ["giapponese", "Japanese", "Siete giapponesi? No, siamo cinesi.", "Are you Japanese? No, we're Chinese."],
        ["portoghese", "Portuguese", "Luigi e Carla non sono italiani: sono portoghesi.", "Luigi and Carla aren't Italian: they're Portuguese."],
        ["svizzero", "Swiss", "Roberto e Silvia sono svizzeri.", "Roberto and Silvia are Swiss."],
        ["europeo", "European", "Emma e Pablo sono europei, Tom no.", "Emma and Pablo are European; Tom isn't."],
        ["il continente", "continent", "Il Brasile è un paese, non un continente.", "Brazil is a country, not a continent."],
        ["la città", "city, town", "Roma è una città molto bella.", "Rome is a very beautiful city."],
        ["la lingua", "language", "L'italiano è una bella lingua.", "Italian is a beautiful language."],
        ["parlare", "to speak", "Parli inglese?", "Do you speak English?"],
        ["di dove sei?", "where are you from? (informal)", "Ciao! Di dove sei?", "Hi! Where are you from?"],
        ["dove", "where", "Dov'è Marco?", "Where is Marco?"],
        ["qui", "here", "Marco non è qui.", "Marco is not here."],
        ["lo studente", "student", "Lo studente è francese.", "The student is French."],
        ["bello", "beautiful", "Firenze è bella.", "Florence is beautiful."],
        ["grande", "big", "Milano è grande.", "Milan is big."],
        ["un po'", "a little", "Parlo un po' di italiano.", "I speak a little Italian."],
        ["piccolo", "small", "Siamo una classe piccola.", "We're a small class."],
        ["la capitale", "capital", "Roma è la capitale dell'Italia.", "Rome is the capital of Italy."],
        ["il mondo", "world", "Il mondo è piccolo!", "It's a small world!"],
        ["lo straniero", "foreigner", "Qui a Bologna sono uno straniero.", "Here in Bologna I'm a foreigner."],
        ["famoso", "famous", "Firenze è una città famosa.", "Florence is a famous city."],
        ["la parola", "word", "Ciao è una parola italiana.", "Ciao is an Italian word."]
      ],
      grammar: [
        {
          h: "Essere: all six forms",
          table: [["io", "sono", "I am"], ["tu", "sei", "you are"], ["lui / lei / Lei", "è", "he / she is, you (formal) are"], ["noi", "siamo", "we are"], ["voi", "siete", "you (plural) are"], ["loro", "sono", "they are"]],
          tcols: "sie",
          verb: ["essere"],
          body: "**Essere** (to be) is irregular: learn its six forms by heart. Italian usually leaves out the subject pronoun, because the verb already shows who is speaking: **Sono di Londra** means I am from London.\n\n**Sono** is both I am and they are: **sono inglese** (I am English), **sono inglesi** (they are English). The rest of the sentence, or the subject, tells you which one is meant.\n\nTo say which city you are from, use **essere di** + city: **Sono di Napoli**, **Siamo di Madrid**.\n\nTo ask, say **Di dove sei?** to a friend and **Di dov'è?** to someone you call Lei. **Dov'è** is short for **dove è**.",
          examples: [
            ["Di dove sei, Marie? Sono di Parigi.", "Where are you from, Marie? I'm from Paris."],
            ["Emma e io siamo inglesi.", "Emma and I are English."],
            ["Pablo, Ana, siete di Madrid?", "Pablo, Ana, are you from Madrid?"],
            ["Giulia e Marco sono italiani, ma non sono di Bologna.", "Giulia and Marco are Italian, but they aren't from Bologna."]
          ]
        },
        {
          h: "Adjectives agree: -o, -a, -i, -e",
          table: [["italiano", "italiana", "italiani", "italiane"], ["americano", "americana", "americani", "americane"], ["inglese", "inglese", "inglesi", "inglesi"], ["francese", "francese", "francesi", "francesi"]],
          tcols: "iiii",
          body: "An adjective agrees with the person or thing it describes. Adjectives in **-o** have four forms: **-o** for one man, **-a** for one woman, **-i** for men, **-e** for women: **americano, americana, americani, americane**.\n\nAdjectives in **-e** have only two forms, the same for men and women: **-e** in the singular and **-i** in the plural: **inglese, inglesi**. A group of men and women takes the masculine plural: **Tom e Kate sono americani**.\n\nNationalities take a small letter: **italiano**, **francese**. The name of a language is the masculine singular of the nationality: **Parlo italiano**, **Parlo francese**.\n\nCapital letters: names, cities and countries take a capital (**Emma**, **Londra**, **l'Inghilterra**); nationalities, languages, days and months do not. **Lei**, the formal you, is often written with a capital.",
          examples: [["Emma e Ana sono europee.", "Emma and Ana are European."], ["Marie è francese e Alice è inglese.", "Marie is French and Alice is English."]]
        },
        {
          h: "Non, and di, a, in with cities and countries",
          table: [
            ["non + verb", "Non sono inglese.", "I am not English."],
            ["di + city", "Sono di Madrid.", "I am from Madrid."],
            ["a + city", "Abito a Bologna.", "I live in Bologna."],
            ["in + country", "Bologna è in Italia.", "Bologna is in Italy."],
            ["in + via / piazza", "Abito in via Zamboni.", "I live in via Zamboni."]
          ],
          tcols: "eie",
          body: "**Non** goes directly before the verb: **Non sono inglese**, **Non parlo francese**. A short answer can start with **no** and then put **non** before the verb: **No, non sono di Roma**.\n\n**Di** + city says where you are from: **Sono di Madrid**. To say where you are or where you live, use **a** + city and **in** + country: **Abito a Bologna**, **Bologna è in Italia**.\n\nFor a street or a square it is also **in**, with no article: **Abito in via Zamboni**, **in piazza Maggiore**. The house number follows the name: **in via Zamboni 22**.\n\nLearn **abito** (I live), **abiti** (you live) and **abita** (he or she lives; you live, with Lei) as ready-made forms, like **parlo** (I speak) and **parli** (you speak). The whole verb comes in a later unit.",
          examples: [["Tom non è inglese: è americano, di Boston.", "Tom isn't English: he's American, from Boston."], ["Ana è di Madrid, ma abita a Bologna.", "Ana is from Madrid, but she lives in Bologna."]]
        }
      ],
      phrases: [
        ["Scusa, di dove sei?", "Excuse me, where are you from?"],
        ["Sono di Londra, sono inglese.", "I'm from London, I'm English."],
        ["Siamo americani, di Boston.", "We are American, from Boston."],
        ["Di dov'è, signora?", "Where are you from, madam?"],
        ["Loro sono francesi, di Parigi.", "They are French, from Paris."],
        ["Anna e Sara sono italiane.", "Anna and Sara are Italian."],
        ["Non sono tedesco, sono inglese.", "I'm not German, I'm English."],
        ["Siete spagnoli? No, siamo italiani.", "Are you Spanish? No, we're Italian."],
        ["Marco è di Milano, in Italia.", "Marco is from Milan, in Italy."],
        ["L'Italia è un paese molto bello.", "Italy is a very beautiful country."],
        ["Gli Stati Uniti sono un paese grande.", "The United States is a big country."],
        ["Dove sono Anna e Sara?", "Where are Anna and Sara?"],
        ["Mi chiamo Emma e sono inglese.", "My name is Emma and I'm English."],
        ["Parlo inglese e un po' di francese.", "I speak English and a little French."],
        ["Piacere, sono Pablo, di Madrid.", "Nice to meet you, I'm Pablo, from Madrid."],
        ["Ciao, come stai? Sei di qui?", "Hi, how are you? Are you from here?"],
        ["Scusi, Lei è svizzero?", "Excuse me, are you Swiss?"],
        ["L'amico di Marco è austriaco.", "Marco's friend is Austrian."],
        ["L'amica di Sara è portoghese.", "Sara's friend is Portuguese."],
        ["Grazie, ma non parlo molto bene.", "Thanks, but I don't speak very well."]
      ],
      dialogue: {
        title: "Una classe internazionale",
        setting: "Giulia, an Italian student, chats with Tom during a break at the language school.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Ciao! Sei inglese?", "Hi! Are you English?"],
          ["Tom", "No, non sono inglese. Sono americano.", "No, I'm not English. I'm American."],
          ["Giulia", "Di dove sei?", "Where are you from?"],
          ["Tom", "Sono di Boston. E tu, di dove sei?", "I'm from Boston. And you, where are you from?"],
          ["Giulia", "Sono italiana, di Napoli.", "I'm Italian, from Naples."],
          ["Tom", "Napoli è una città grande?", "Is Naples a big city?"],
          ["Giulia", "Sì, è grande e molto bella. Parli bene italiano!", "Yes, it's big and very beautiful. You speak Italian well!"],
          ["Tom", "Grazie! Parlo un po' di italiano e un po' di francese.", "Thanks! I speak a little Italian and a little French."],
          ["Giulia", "E loro? Sono americani?", "And them? Are they American?"],
          ["Tom", "No, Ana e Pablo sono spagnoli, di Madrid.", "No, Ana and Pablo are Spanish, from Madrid."],
          ["Giulia", "Tre paesi e tre lingue!", "Three countries and three languages!"]
        ],
        questions: [
          { q: "Is Tom English?", options: ["No, he's American", "No, he's Spanish", "Yes, he's English"], a: 0 },
          { q: "Which city is Tom from?", options: ["Boston", "London", "Madrid"], a: 0 },
          { q: "Which city is Giulia from?", options: ["Naples", "Milan", "Rome"], a: 0 },
          { q: "What is Naples like, according to Giulia?", options: ["Small but beautiful", "Big but not beautiful", "Big and very beautiful"], a: 2 },
          { q: "What does Giulia say about Tom's Italian?", options: ["He speaks it badly", "He doesn't speak it", "He speaks it well"], a: 2 },
          { q: "Which languages does Tom speak a little?", options: ["Italian and Spanish", "French and Spanish", "Italian and French"], a: 2 }
        ],
        order: [[0, 4]]
      },
      drills: [
        {
          q: "Io ___ di Firenze, e tu?",
          a: "sono",
          options: ["sono", "siamo", "sei"],
          en: "I'm from Florence, and you (informal)?",
          g: 0,
          base: "essere",
          typed: true
        },
        { q: "Marie, tu ___ francese?", a: "sei", options: ["sei", "siete", "è"], en: "Marie, are you French? (informal)", g: 0, base: "essere", typed: true },
        {
          q: "Scusi, signora, Lei ___ di Roma?",
          a: "è",
          options: ["è", "siete", "sei"],
          en: "Excuse me, madam, are you from Rome? (formal)",
          g: 0,
          base: "essere",
          typed: true
        },
        { q: "Laura e io ___ a Bologna.", a: "siamo", options: ["siamo", "sono", "siete"], en: "Laura and I are in Bologna.", g: 0, base: "essere", typed: true },
        {
          q: "Emma e Alice, voi ___ di Londra?",
          a: "siete",
          options: ["siete", "sono", "sei"],
          en: "Emma and Alice, are you (plural) from London?",
          g: 0,
          base: "essere",
          typed: true
        },
        { q: "Luigi e Paola ___ di Napoli.", a: "sono", options: ["siamo", "sono", "è"], en: "Luigi and Paola are from Naples.", g: 0, base: "essere", typed: true },
        { q: "Milano ___ una città molto grande.", a: "è", options: ["sei", "sono", "è"], en: "Milan is a very big city.", g: 0, base: "essere", typed: true },
        { q: "Di dove ___, Tom?", a: "sei", options: ["è", "siete", "sei"], en: "Where are you from, Tom? (informal)", g: 0, base: "essere", typed: true },
        { q: "Noi ___ di Napoli, in Italia.", a: "siamo", options: ["siamo", "sono", "siete"], en: "We are from Naples, in Italy.", g: 0, base: "essere", typed: true },
        { q: "Voi ___ studenti?", a: "siete", options: ["sono", "siete", "sei"], en: "Are you (plural) students?", g: 0, base: "essere", typed: true },
        { q: "Io ___ Elena, di Milano.", a: "sono", options: ["sei", "sono", "è"], en: "I'm Elena, from Milan.", g: 0, base: "essere", typed: true },
        {
          q: "Signor Bianchi, Lei ___ italiano?",
          a: "è",
          options: ["sei", "è", "sono"],
          en: "Mr Bianchi, are you Italian? (formal)",
          g: 0,
          base: "essere",
          typed: true
        },
        { q: "Sara, ___ di qui?", a: "sei", options: ["è", "sei", "siamo"], en: "Sara, are you from here? (informal)", g: 0, base: "essere", typed: true },
        { q: "Carla e Luigi ___ amici.", a: "sono", options: ["siamo", "siete", "sono"], en: "Carla and Luigi are friends.", g: 0, base: "essere", typed: true },
        { q: "Il Giappone ___ un paese grande.", a: "è", options: ["sono", "siete", "è"], en: "Japan is a big country.", g: 0, base: "essere", typed: true },
        { q: "Tu e Marco ___ di Roma?", a: "siete", options: ["sono", "siamo", "siete"], en: "Are you and Marco from Rome?", g: 0, base: "essere", typed: true },
        {
          q: "Sara è ___, di Roma.",
          a: "italiana",
          options: ["italiane", "italiana", "italiano"],
          en: "Sara is Italian, from Rome.",
          g: 1,
          base: "italiano",
          typed: true
        },
        {
          q: "Marco e Luigi sono ___.",
          a: "italiani",
          options: ["italiano", "italiani", "italiane"],
          en: "Marco and Luigi are Italian.",
          g: 1,
          base: "italiano",
          typed: true
        },
        {
          q: "Anna e Giulia sono ___, di Milano.",
          a: "italiane",
          options: ["italiani", "italiane", "italiana"],
          en: "Anna and Giulia are Italian, from Milan.",
          g: 1,
          base: "italiano",
          typed: true
        },
        {
          q: "Paolo è ___, di Napoli.",
          a: "italiano",
          options: ["italiana", "italiani", "italiano"],
          en: "Paolo is Italian, from Naples.",
          g: 1,
          base: "italiano",
          typed: true
        },
        {
          q: "Roberto è ___, di Boston.",
          a: "americano",
          options: ["americano", "americana", "americani"],
          en: "Roberto is American, from Boston.",
          g: 1,
          base: "americano",
          typed: true
        },
        {
          q: "Alice è ___, di Londra.",
          a: "inglese",
          options: ["inglese", "inglesi", "inglesa"],
          en: "Alice is English, from London.",
          g: 1,
          base: "inglese",
          typed: true
        },
        {
          q: "Ana e Marie non sono ___.",
          a: "inglesi",
          options: ["inglesa", "inglesi", "inglese"],
          en: "Ana and Marie aren't English.",
          g: 1,
          base: "inglese",
          typed: true
        },
        {
          q: "Paola è ___, di Parigi.",
          a: "francese",
          options: ["francese", "francesa", "francesi"],
          en: "Paola is French, from Paris.",
          g: 1,
          base: "francese",
          typed: true
        },
        {
          q: "Marie e Luigi sono ___, di Parigi.",
          a: "francesi",
          options: ["francesa", "francesi", "francese"],
          en: "Marie and Luigi are French, from Paris.",
          g: 1,
          base: "francese",
          typed: true
        },
        {
          q: "Pablo non è ___, è spagnolo.",
          a: "francese",
          options: ["francesa", "francesi", "francese"],
          en: "Pablo isn't French, he's Spanish.",
          g: 1,
          base: "francese",
          typed: true
        },
        {
          q: "Ana e Paola sono ___, di Madrid.",
          a: "spagnole",
          options: ["spagnoli", "spagnole", "spagnola"],
          en: "Ana and Paola are Spanish, from Madrid.",
          g: 1,
          base: "spagnolo",
          typed: true
        },
        { q: "Napoli è una città ___.", a: "bella", options: ["bello", "belli", "bella"], en: "Naples is a beautiful city.", g: 1, base: "bello", typed: true },
        {
          q: "La Svizzera e il Portogallo sono paesi ___.",
          a: "piccoli",
          options: ["piccole", "piccolo", "piccoli"],
          en: "Switzerland and Portugal are small countries.",
          g: 1,
          base: "piccolo",
          typed: true
        },
        { q: "Sara abita ___ Firenze.", a: "a", options: ["di", "a", "in"], en: "Sara lives in Florence.", g: 2 },
        { q: "Roberto abita ___ Svizzera.", a: "in", options: ["di", "in", "a"], en: "Roberto lives in Switzerland.", g: 2 },
        { q: "Io ___ parlo tedesco, parlo inglese.", a: "non", options: ["no", "a", "non"], en: "I don't speak German, I speak English.", g: 2 },
        { q: "Tom abita ___ Boston.", a: "a", options: ["di", "in", "a"], en: "Tom lives in Boston.", g: 2 },
        { q: "Pablo non è di Roma: è ___ Madrid.", a: "di", options: ["in", "a", "di"], en: "Pablo isn't from Rome: he's from Madrid.", g: 2 },
        { q: "Ana e Pablo ___ sono italiani.", a: "non", options: ["di", "no", "non"], en: "Ana and Pablo aren't Italian.", g: 2 },
        { q: "Scusi, Lei abita ___ Milano?", a: "a", options: ["a", "in", "di"], en: "Excuse me, do you live in Milan? (formal)", g: 2 },
        { q: "Elena abita ___ Cina.", a: "in", options: ["in", "a", "di"], en: "Elena lives in China.", g: 2 },
        { q: "Io ___ abito a Roma, abito a Napoli.", a: "non", options: ["non", "in", "no"], en: "I don't live in Rome, I live in Naples.", g: 2 },
        { q: "Laura abita ___ via Dante 8.", a: "in", options: ["non", "di", "in"], en: "Laura lives on Via Dante 8.", g: 2 },
        { q: "Di dove sei, Elena? Sono ___ Firenze.", a: "di", options: ["a", "in", "di"], en: "Where are you from, Elena? I'm from Florence.", g: 2 },
        { q: "Il Portogallo ___ è un paese grande.", a: "non", options: ["in", "no", "non"], en: "Portugal isn't a big country.", g: 2 },
        { q: "Emma non abita a Londra: abita ___ Roma.", a: "a", options: ["in", "di", "a"], en: "Emma doesn't live in London: she lives in Rome.", g: 2 }
      ],
      pratica: {
        title: "L'iscrizione",
        setting: "At the desk of the school office, Pablo signs up for the Italian class.",
        cast: { Segretaria: "f", Pablo: "m" },
        learner: "Pablo",
        lines: [
          ["Segretaria", "Salve! Prego.", "Hello! Can I help you?"],
          ["Pablo", "Buongiorno. Sono Pablo García, per la classe di italiano.", "Good morning. I'm Pablo García, for the Italian class."],
          ["Segretaria", "Come si scrive García?", "How do you spell García?"],
          ["Pablo", "Gi, a, erre, ci, i, a.", "G, A, R, C, I, A."],
          ["Segretaria", "Grazie. Lei è spagnolo?", "Thank you. Are you Spanish?"],
          ["Pablo", "Sì, sono spagnolo, di Madrid. Ma abito qui a Bologna.", "Yes, I'm Spanish, from Madrid. But I live here in Bologna."],
          ["Segretaria", "E l'italiano?", "And Italian?"],
          ["Pablo", "Un po'. Ma parlo bene spagnolo e inglese.", "A little. But I speak Spanish and English well."],
          ["Segretaria", "Benissimo. Lei è nella classe A1, con Paolo Bianchi.", "Very good. You're in the A1 class, with Paolo Bianchi."],
          ["Pablo", "Grazie! A presto, signora.", "Thank you! See you soon, madam."]
        ],
        phrases: [
          ["Asking and giving nationality (formal)", "È italiano? No, sono spagnolo.", "Are you Italian? No, I'm Spanish."],
          ["Asking and giving origin (formal)", "Scusi, di dov'è? Sono di Madrid, in Spagna.", "Excuse me, where are you from? I'm from Madrid, in Spain."],
          ["Saying where you live", "Abito qui, in via Zamboni.", "I live here, on Via Zamboni."],
          ["Saying which languages you speak", "Parlo spagnolo, inglese e italiano.", "I speak Spanish, English and Italian."],
          ["Saying 'a little'", "Francese? Sì, un po'.", "French? Yes, a little."],
          ["Denying with non", "Non abito a Madrid, abito a Bologna.", "I don't live in Madrid, I live in Bologna."],
          ["Asking 'and you?' formally", "Bene, grazie. E Lei?", "Fine, thanks. And you?"],
          ["Thanking", "Grazie e arrivederci, signora!", "Thank you and goodbye, madam!"]
        ],
        tf: [
          ["Pablo è spagnolo, di Madrid.", true, "Pablo is Spanish, from Madrid.", 5],
          ["Pablo abita a Madrid.", false, "Pablo lives in Madrid.", 5],
          ["Pablo è nella classe A1.", true, "Pablo is in the A1 class.", 8],
          ["Pablo è di Bologna.", false, "Pablo is from Bologna.", 5],
          ["Pablo abita qui a Bologna.", true, "Pablo lives here in Bologna.", 5],
          ["Pablo è qui per la classe di inglese.", false, "Pablo is here for the English class.", 1],
          ["Pablo abita a Bologna.", true, "Pablo lives in Bologna.", 5],
          ["Pablo è nella classe B1.", false, "Pablo is in the B1 class.", 8]
        ],
        order: [[0, 4]]
      },
      realia: [
        {
          type: "form",
          title: "Scuola di lingue Due Torri: modulo di iscrizione",
          source: "Mi chiamo Pablo García. Sono spagnolo, di Madrid, in Spagna. Parlo spagnolo e inglese, e un po' di italiano. Sono nella classe di italiano A1.",
          en: "My name is Pablo García. I'm Spanish, from Madrid, in Spain. I speak Spanish and English, and a little Italian. I'm in the A1 Italian class.",
          tf: [
            ["Pablo è spagnolo.", true, "Pablo is Spanish.", "Sono spagnolo, di Madrid"],
            ["Pablo è di Bologna.", false, "Pablo is from Bologna.", "di Madrid, in Spagna"],
            ["Madrid è in Spagna.", true, "Madrid is in Spain.", "di Madrid, in Spagna"],
            ["Pablo è nella classe di francese.", false, "Pablo is in the French class.", "nella classe di italiano A1"],
            ["Pablo è nella classe A1.", true, "Pablo is in the A1 class.", "classe di italiano A1"],
            ["Pablo è francese, di Parigi.", false, "Pablo is French, from Paris.", "Sono spagnolo, di Madrid"],
            ["Pablo è nella classe di italiano.", true, "Pablo is in the Italian class.", "nella classe di italiano A1"],
            ["Madrid è in Italia.", false, "Madrid is in Italy.", "di Madrid, in Spagna"]
          ],
          fields: [
            ["Nome", "Pablo"],
            ["Cognome", "García", ["Garcia"]],
            ["Nazionalità", "spagnolo", ["spagnola"]],
            ["Città", "Madrid"],
            ["Paese", "Spagna"]
          ]
        }
      ],
      reading: {
        title: "Il profilo di Pablo",
        text: "Ciao a tutti!\n\nMi chiamo Pablo e sono spagnolo, di Madrid. Madrid è una città molto grande e molto bella. Parlo spagnolo, inglese e un po' di italiano.\n\nAna e io siamo qui a Bologna. Ana è spagnola, di Madrid. Siamo studenti.\n\nQui siamo dodici studenti di quattro paesi. Tom è americano, di Boston. Emma e Alice sono inglesi, di Londra. Marie è francese, di Parigi.\n\nE voi, di dove siete? Siete italiani?\n\nA presto!\nPablo",
        en: "Hi everyone!\n\nMy name is Pablo and I'm Spanish, from Madrid. Madrid is a very big and very beautiful city. I speak Spanish, English and a little Italian.\n\nAna and I are here in Bologna. Ana is Spanish, from Madrid. We are students.\n\nHere we are twelve students from four countries. Tom is American, from Boston. Emma and Alice are English, from London. Marie is French, from Paris.\n\nAnd you, where are you from? Are you Italian?\n\nSee you soon!\nPablo",
        questions: [
          { q: "Which city is Pablo from?", options: ["Madrid", "Bologna", "Paris"], a: 0 },
          { q: "How does Pablo describe Madrid?", options: ["Very big and very beautiful", "Small but beautiful", "Big but not very beautiful"], a: 0 },
          { q: "How much Italian does Pablo speak?", options: ["None", "A little", "Very well"], a: 1 },
          { q: "Where are Pablo and Ana now?", options: ["In Bologna", "In London", "In Madrid"], a: 0 },
          { q: "What nationality is Ana?", options: ["Italian", "Spanish", "French"], a: 1 },
          { q: "How many students are there in the class?", options: ["Three", "Twelve", "Four"], a: 1 }
        ],
        tf: [
          ["Pablo è di Madrid.", true, "Pablo is from Madrid.", "sono spagnolo, di Madrid"],
          ["Madrid è una città piccola.", false, "Madrid is a small city.", "una città molto grande"],
          ["Ana e Pablo sono a Bologna.", true, "Ana and Pablo are in Bologna.", "Ana e io siamo qui a Bologna"],
          ["Ana è italiana.", false, "Ana is Italian.", "Ana è spagnola, di Madrid"],
          ["Tom è di Boston.", true, "Tom is from Boston.", "Tom è americano, di Boston"],
          ["Gli studenti sono di tre paesi.", false, "The students are from three countries.", "dodici studenti di quattro paesi"],
          ["Alice è inglese.", true, "Alice is English.", "Emma e Alice sono inglesi"],
          ["Emma e Alice sono americane.", false, "Emma and Alice are American.", "Emma e Alice sono inglesi"]
        ]
      },
      writing: {
        prompt: "Write a short profile for your language school's online forum. Say your name, your city and nationality, and which languages you speak, and ask the reader one question.",
        words: [20, 40],
        model: "Ciao! Mi chiamo Emma e sono inglese, di Londra. Londra è una città molto grande. Parlo inglese e un po' di italiano. Qui a Bologna siamo dodici studenti. E tu, di dove sei?"
      },
      writing2: { kind: "form", realia: 0, prompt: "Fill in the school's enrolment form with your own details." },
      speaking: {
        prompt: "Introduce yourself to your new Italian class.",
        points: ["Your name", "Your nationality and city", "What your city is like", "The languages you speak"],
        model: "Mi chiamo Tom e sono americano. Sono di Boston, una città grande e bella. Parlo inglese e un po' di italiano. Non parlo spagnolo."
      },
      roleplay: {
        scenario: "It is your first day at an Italian school in Florence. Tell a classmate where you are from, your nationality and which languages you speak, and ask the same questions back.",
        role: "a curious Italian classmate from Florence",
        starter: "Ciao! Io sono Francesca, sono di Firenze. E tu, di dove sei?"
      },
      culture: "Italians feel strongly attached to their home town or region, so the natural answer to Di dove sei? is a city (Sono di Napoli), not just a country. Remember that nationalities and languages take a small letter in Italian: italiano, inglese.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [["Di dove sei?", "Sono di Napoli."], ["Parli inglese?", "Sì, e un po' di francese."], ["Sei americano?", "No, sono inglese."], ["Dov'è Marco?", "È a Roma."], ["Come stai?", "Bene, grazie."]]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Io", "sono spagnolo."], ["Tu", "sei inglese?"], ["Noi", "siamo italiani."], ["Voi", "siete di Parigi?"], ["Emma e Alice", "sono inglesi."]]
        },
        {
          t: "sort",
          ask: "Who can it describe: only a man, only a woman, or a man or a woman?",
          bins: ["only a man", "only a woman", "a man or a woman"],
          items: [["italiano", 0], ["spagnola", 1], ["inglese", 2], ["americano", 0], ["francese", 2], ["tedesca", 1], ["cinese", 2], ["svizzera", 1]]
        },
        {
          t: "sort",
          ask: "A country or a city?",
          bins: ["a country", "a city"],
          items: [["la Spagna", 0], ["la Francia", 0], ["il Giappone", 0], ["la Svizzera", 0], ["Madrid", 1], ["Parigi", 1], ["Boston", 1], ["Londra", 1], ["Napoli", 1]]
        },
        {
          t: "passage",
          title: "Di dove siete?",
          text: "Ciao! Mi chiamo Laura e ___ italiana, di Firenze, ma abito a Bologna. Marie e Paola ___ francesi, di Parigi. Tom ___ americano, di Boston. Ana e Pablo, voi ___ di Madrid? E tu, ___ di qui?",
          gaps: [
            { a: "sono", base: "essere" },
            { a: "sono", options: ["sono", "siamo", "è"] },
            { a: "è", base: "essere" },
            { a: "siete", options: ["siete", "sono", "sei"] },
            { a: "sei", base: "essere" }
          ],
          en: "Hi! My name is Laura and I'm Italian, from Florence, but I live in Bologna. Marie and Paola are French, from Paris. Tom is American, from Boston. Ana and Pablo, are you from Madrid? And you, are you from here?"
        },
        { t: "transform", how: "negative", from: "Parlo tedesco.", a: "Non parlo tedesco.", also: ["Io non parlo tedesco."], en: "I don't speak German." },
        { t: "transform", how: "negative", from: "Marco è di Milano.", a: "Marco non è di Milano.", en: "Marco isn't from Milan." },
        { t: "transform", how: "singular", from: "Siete inglesi?", a: "Sei inglese?", also: ["Tu sei inglese?"], en: "Are you English? (informal)" },
        { t: "transform", how: "negative", from: "Abito a Roma.", a: "Non abito a Roma.", also: ["Io non abito a Roma."], en: "I don't live in Rome." },
        { t: "transform", how: "negative", from: "Sei di Napoli.", a: "Non sei di Napoli.", also: ["Tu non sei di Napoli."], en: "You aren't from Naples. (informal)" }
      ]
    },
    {
      id: "a1-03",
      title: "Un caffè, per favore",
      subtitle: "Ordering, prices and paying at the café",
      goals: ["Order something to drink and eat", "Ask the price of one thing and the total", "Pay, and understand the amount", "Say what you want with or without", "Read a price list and a receipt"],
      fields: [
        { en: "drinks", from: 0, to: 16 },
        { en: "breakfast and snacks", from: 17, to: 32 },
        { en: "money and paying", from: 33, to: 50 }
      ],
      vocab: [
        ["il caffè", "coffee (espresso)", "Un caffè, per favore.", "A coffee, please."],
        ["il cappuccino", "cappuccino", "Vorrei un cappuccino.", "I would like a cappuccino."],
        ["il tè", "tea", "Un tè, per favore.", "A tea, please."],
        ["il latte", "milk", "Vorrei un caffè con un po' di latte.", "I'd like a coffee with a little milk."],
        ["l'acqua", "water", "Un'acqua naturale, per favore.", "A still water, please."],
        ["il succo", "juice", "Vorrei un succo d'arancia.", "I'd like an orange juice."],
        ["la birra", "beer", "Due birre, per favore.", "Two beers, please."],
        ["il bicchiere", "glass", "Un bicchiere d'acqua, per favore.", "A glass of water, please."],
        ["caldo", "hot", "Il tè è molto caldo.", "The tea is very hot."],
        ["freddo", "cold", "Scusi, la birra è fredda?", "Excuse me, is the beer cold?"],
        ["la spremuta d'arancia", "fresh orange juice", "Una spremuta d'arancia grande, per favore.", "A large fresh orange juice, please."],
        ["naturale", "still (of water)", "L'acqua naturale costa un euro.", "Still water costs one euro."],
        ["frizzante", "sparkling", "L'acqua frizzante è fredda?", "Is the sparkling water cold?"],
        ["la tazza", "cup", "Un tè in tazza grande, per favore.", "A tea in a large cup, please."],
        ["la bevanda", "drink", "Il tè è una bevanda calda.", "Tea is a hot drink."],
        ["il macchiato", "espresso with a dash of milk", "Per me un macchiato, per favore.", "A macchiato for me, please."],
        ["la cioccolata", "hot chocolate", "Prendo una cioccolata e un cornetto.", "I'll have a hot chocolate and a croissant."],
        ["il bar", "café, bar", "Dov'è il bar?", "Where is the café?"],
        ["il cornetto", "croissant", "Un cornetto e un caffè, per favore.", "A croissant and a coffee, please."],
        ["il panino", "sandwich, filled roll", "Vorrei un panino.", "I'd like a sandwich."],
        ["lo zucchero", "sugar", "Lo zucchero è qui.", "The sugar is here."],
        ["buono", "good, tasty", "Il caffè è buono.", "The coffee is good."],
        ["fare colazione", "to have breakfast", "Fare colazione al bar è molto italiano.", "Having breakfast at the café is very Italian."],
        ["la colazione", "breakfast", "Per colazione prendo un caffè e un biscotto.", "For breakfast I have a coffee and a biscuit."],
        ["il biscotto", "biscuit", "Un caffè con due biscotti, per favore.", "A coffee with two biscuits, please."],
        ["i cereali", "cereal", "Per colazione vorrei uno yogurt con i cereali.", "For breakfast I'd like a yoghurt with cereal."],
        ["il burro", "butter", "Vorrei un toast senza burro, per favore.", "I'd like a toasted sandwich without butter, please."],
        ["il prosciutto", "ham", "Il prosciutto è molto buono.", "The ham is very good."],
        ["lo yogurt", "yoghurt", "Uno yogurt e un caffè, per favore.", "A yoghurt and a coffee, please."],
        ["il toast", "toasted sandwich", "Un toast e un tè, per favore.", "A toasted sandwich and a tea, please."],
        ["salato", "savoury, salty", "Per me un cornetto salato, per favore.", "A savoury croissant for me, please."],
        ["il tramezzino", "sandwich (triangle of soft bread)", "Un tramezzino e un'acqua frizzante, per favore.", "A sandwich and a sparkling water, please."],
        ["la marmellata", "jam", "Un cornetto con la marmellata, per favore.", "A croissant with jam, please."],
        ["vorrei", "I would like", "Vorrei un tè.", "I would like a tea."],
        ["quanto costa?", "how much does it cost?", "Quanto costa un panino?", "How much does a sandwich cost?"],
        ["l'euro", "euro", "Un caffè costa un euro.", "A coffee costs one euro."],
        ["il conto", "bill, check", "Il conto, per favore.", "The bill, please."],
        ["ecco", "here is, here you are", "Ecco il caffè.", "Here is the coffee."],
        ["con", "with", "Un tè con zucchero, per favore.", "A tea with sugar, please."],
        ["senza", "without", "Un caffè senza zucchero.", "A coffee without sugar."],
        ["pagare", "to pay", "Vorrei pagare, per favore.", "I'd like to pay, please."],
        ["in contanti", "in cash", "Vorrei pagare in contanti.", "I'd like to pay in cash."],
        ["il listino prezzi", "price list", "Scusi, dov'è il listino prezzi?", "Excuse me, where is the price list?"],
        ["i soldi", "money", "I soldi sono qui.", "The money is here."],
        ["subito", "straight away", "Due caffè? Subito!", "Two coffees? Straight away!"],
        ["il prezzo", "price", "Il prezzo del cappuccino è un euro e cinquanta.", "The price of the cappuccino is one euro fifty."],
        ["il resto", "change (money back)", "Ecco il resto, signora.", "Here is your change, madam."],
        ["la carta di credito", "credit card", "Ecco la carta di credito.", "Here is the credit card."],
        ["il totale", "total", "Il totale è sei euro e venti.", "The total is six euros twenty."],
        ["lo scontrino", "receipt", "Il prezzo è sullo scontrino.", "The price is on the receipt."],
        ["il bancomat", "debit card; cash machine", "Vorrei pagare con il bancomat.", "I'd like to pay by debit card."]
      ],
      grammar: [
        {
          h: "Nouns: masculine or feminine, singular or plural",
          table: [
            ["panino (m.)", "panini", "sandwich / sandwiches"],
            ["birra (f.)", "birre", "beer / beers"],
            ["bicchiere (m.)", "bicchieri", "glass / glasses"],
            ["caffè (m.)", "caffè", "coffee / coffees"],
            ["bar (m.)", "bar", "café / cafés"]
          ],
          tcols: "iie",
          pairs: "plural",
          body: "Every Italian noun is **masculine** or **feminine**, and the ending usually tells you which. Nouns in **-o** are mostly masculine (**panino**, **cornetto**); nouns in **-a** are mostly feminine (**birra**, **tazza**).\n\nNouns in **-e** can be masculine or feminine: **il bicchiere** is masculine, **la chiave** and **la lezione** are feminine. Learn them with their gender. Nouns in **-zione** and **-tà** are feminine (**la lezione**, **la città**).\n\nTo make the plural, **-o** becomes **-i** (**panino**, **panini**), **-a** becomes **-e** (**birra**, **birre**) and **-e** becomes **-i** (**bicchiere**, **bicchieri**).\n\nNouns that end in an accented vowel or in a consonant do not change in the plural: **un caffè**, **due caffè**; **un bar**, **due bar**. The word for 'the' also changes with gender and number; Unit 4 explains it fully.",
          examples: [
            ["Due cappuccini, per favore.", "Two cappuccinos, please."],
            ["Tre panini e due birre, grazie.", "Three sandwiches and two beers, thanks."],
            ["Quattro caffè e due tè, per favore.", "Four coffees and two teas, please."]
          ]
        },
        {
          h: "A / an: un, uno, una, un'",
          table: [
            ["un", "masculine", "un caffè, un amico"],
            ["uno", "masculine before s + consonant, z, ps, gn, y", "uno studente, uno yogurt"],
            ["una", "feminine before a consonant", "una birra, una signora"],
            ["un'", "feminine before a vowel", "un'acqua, un'amica"]
          ],
          tcols: "iei",
          body: "**Un**, **uno**, **una** and **un'** all mean 'a' or 'an'. The form depends on the gender of the noun and on its first letters.\n\nMasculine nouns take **un**: **un caffè**, **un amico**. Before **s** + consonant, **z**, **ps**, **gn** and **y** they take **uno**: **uno studente**, **uno zio**, **uno psicologo**, **uno yogurt**. Masculine **un** never takes an apostrophe.\n\nFeminine nouns take **una** before a consonant (**una birra**, **una signora**) and **un'** before a vowel (**un'acqua**, **un'amica**).\n\n**Buono** before a noun shortens like **un**: **buon caffè**, **buon appetito**. The feminine stays **buona**: **buona giornata**.",
          examples: [["Un caffè e una spremuta d'arancia, per favore.", "A coffee and a fresh orange juice, please."], ["Per me un'acqua frizzante.", "A sparkling water for me."]]
        },
        {
          h: "Ordering and paying",
          table: [
            ["Vorrei un caffè.", "I would like a coffee."],
            ["Per me un tè.", "A tea for me."],
            ["Prendo un cornetto.", "I'll have a croissant."],
            ["Quanto costa?", "How much is it?"],
            ["Quant'è?", "How much is that altogether?"],
            ["con / senza zucchero", "with / without sugar"]
          ],
          tcols: "ie",
          body: "There are three easy ways to order. **Vorrei** (I would like) is the polite one: **Vorrei un cappuccino, per favore.** **Per me** (for me) simply names what you want: **Per me un caffè.** **Prendo** (I'll have) is a form of the verb **prendere**; for now, use it as a ready-made word.\n\nTo ask the price of one thing, say **Quanto costa?** or **Quanto costa un cornetto?** To ask the total, say **Quant'è?** The answer often starts with **Sono**: **Sono tre euro.**\n\n**Euro** never changes: **un euro**, **due euro**, **venti euro**. A price is said with **e** between the euros and the cents: **due euro e cinquanta** (2,50 euros; Italian writes a comma where English writes a point).\n\n**Con** means 'with' and **senza** means 'without': **un tè con latte**, **un caffè senza zucchero**.",
          examples: [
            ["Vorrei una cioccolata calda, per favore.", "I would like a hot chocolate, please."],
            ["Quanto costa il toast? Tre euro e cinquanta.", "How much is the toasted sandwich? Three euros fifty."],
            ["Quant'è? Sono cinque euro e sessanta.", "How much is that altogether? That's five euros sixty."],
            ["Per me un macchiato senza zucchero.", "A macchiato without sugar for me."]
          ]
        }
      ],
      phrases: [
        ["Vorrei un caffè, per favore.", "I'd like a coffee, please."],
        ["Un cappuccino e un cornetto, grazie.", "A cappuccino and a croissant, thanks."],
        ["Costa tre euro e cinquanta.", "It costs three euros fifty."],
        ["Due birre e un'acqua, per favore.", "Two beers and a water, please."],
        ["Vorrei un tè senza zucchero.", "I'd like a tea without sugar."],
        ["Ecco il cappuccino, signora.", "Here is the cappuccino, madam."],
        ["Il caffè è molto buono.", "The coffee is very good."],
        ["Un succo d'arancia e un cornetto, grazie.", "An orange juice and a croissant, thanks."],
        ["Quanto costa un bicchiere di latte?", "How much does a glass of milk cost?"],
        ["Ecco il conto, signore.", "Here is the bill, sir."],
        ["Un cappuccino senza zucchero, per favore.", "A cappuccino without sugar, please."],
        ["Ecco due cornetti e un tè.", "Here are two croissants and a tea."],
        ["Sono cinque euro e ottanta, signora.", "That's five euros eighty, madam."],
        ["Scusi, quanto costa la spremuta d'arancia?", "Excuse me, how much is the fresh orange juice?"],
        ["Per me un macchiato e un biscotto.", "A macchiato and a biscuit for me."],
        ["Vorrei un cappuccino grande, per favore.", "I'd like a large cappuccino, please."],
        ["Un tè con un po' di latte, grazie.", "A tea with a little milk, thanks."],
        ["Prendo un toast e un'acqua naturale.", "I'll have a toasted sandwich and a still water."],
        ["Il totale è otto euro e quaranta.", "The total is eight euros forty."],
        ["Grazie, arrivederci e buona giornata!", "Thank you, goodbye and have a nice day!"]
      ],
      dialogue: {
        title: "Un cappuccino, per favore",
        setting: "Emma orders breakfast at the counter of a café in Bologna.",
        cast: { Barista: "m", Emma: "f" },
        lines: [
          ["Barista", "Buongiorno! Prego?", "Good morning! What can I get you?"],
          ["Emma", "Buongiorno. Vorrei un cappuccino, per favore.", "Good morning. I'd like a cappuccino, please."],
          ["Barista", "Un cappuccino. Altro?", "One cappuccino. Anything else?"],
          ["Emma", "Sì, un cornetto. Quanto costa?", "Yes, a croissant. How much does it cost?"],
          ["Barista", "Il cornetto costa un euro e venti.", "The croissant costs one euro twenty."],
          ["Emma", "Bene. E un bicchiere d'acqua, per favore.", "Good. And a glass of water, please."],
          ["Barista", "Ecco il cappuccino, il cornetto e l'acqua.", "Here are the cappuccino, the croissant and the water."],
          ["Emma", "Grazie. Quant'è?", "Thank you. How much is it?"],
          ["Barista", "Sono tre euro e settanta.", "That's three euros seventy."],
          ["Emma", "Ecco quattro euro.", "Here are four euros."],
          ["Barista", "Grazie! Arrivederci e buona giornata!", "Thank you! Goodbye and have a nice day!"],
          ["Emma", "Grazie, arrivederci!", "Thanks, goodbye!"]
        ],
        questions: [
          { q: "What does Emma order first?", options: ["A tea", "A coffee", "A cappuccino"], a: 2 },
          { q: "What does Emma ask the price of?", options: ["The cappuccino", "The croissant", "The water"], a: 1 },
          { q: "How much does the croissant cost?", options: ["Two euros", "One euro fifty", "One euro twenty"], a: 2 },
          { q: "What else does Emma order?", options: ["A glass of water", "An orange juice", "A glass of milk"], a: 0 },
          { q: "How much is it altogether?", options: ["Three euros seventy", "Four euros", "Three euros twenty"], a: 0 },
          { q: "How much money does Emma hand over?", options: ["Three euros", "Four euros", "Five euros"], a: 1 }
        ],
        order: [[0, 5]]
      },
      drills: [
        {
          q: "Tre ___ e un tè, per favore.",
          a: "cornetti",
          options: ["cornetti", "cornette", "cornetto"],
          en: "Three croissants and a tea, please.",
          g: 0,
          base: "cornetto",
          typed: true
        },
        { q: "Due ___ fredde, per favore.", a: "birre", options: ["birri", "birra", "birre"], en: "Two cold beers, please.", g: 0, base: "birra", typed: true },
        {
          q: "Vorrei due ___ d'acqua.",
          a: "bicchieri",
          options: ["bicchiera", "bicchiere", "bicchieri"],
          en: "I'd like two glasses of water.",
          g: 0,
          base: "bicchiere",
          typed: true
        },
        {
          q: "Per me due ___ senza zucchero.",
          a: "caffè",
          options: ["caffi", "caffè", "caffei"],
          en: "Two coffees without sugar for me.",
          g: 0,
          base: "caffè",
          typed: true
        },
        {
          q: "Il Bar Roma e il Bar Italia sono due ___ molto buoni.",
          a: "bar",
          options: ["bar", "bari", "bare"],
          en: "Bar Roma and Bar Italia are two very good cafés.",
          g: 0,
          base: "bar",
          typed: true
        },
        {
          q: "Vorrei due ___ con il prosciutto.",
          a: "panini",
          options: ["panine", "panini", "panino"],
          en: "I'd like two sandwiches with ham.",
          g: 0,
          base: "panino",
          typed: true
        },
        {
          q: "Due ___ d'arancia, per favore.",
          a: "spremute",
          options: ["spremute", "spremuti", "spremuta"],
          en: "Two fresh orange juices, please.",
          g: 0,
          base: "spremuta",
          typed: true
        },
        { q: "Due ___ grandi, per favore.", a: "tazze", options: ["tazze", "tazzi", "tazza"], en: "Two large cups, please.", g: 0, base: "tazza", typed: true },
        {
          q: "Per colazione prendo due ___.",
          a: "biscotti",
          options: ["biscotti", "biscotte", "biscotto"],
          en: "For breakfast I have two biscuits.",
          g: 0,
          base: "biscotto",
          typed: true
        },
        { q: "Vorrei tre ___ e un tè.", a: "cappuccini", options: ["cappuccine", "cappuccino", "cappuccini"], en: "I'd like three cappuccinos and a tea.", g: 0 },
        {
          q: "Vorrei due ___ e una birra.",
          a: "toast",
          options: ["toasti", "toaste", "toast"],
          en: "I'd like two toasted sandwiches and a beer.",
          g: 0,
          base: "toast",
          typed: true
        },
        { q: "Vorrei una ___ fredda.", a: "birra", options: ["birra", "birre", "birri"], en: "I'd like a cold beer.", g: 0, base: "birra", typed: true },
        {
          q: "Un ___ e due tè, per favore.",
          a: "macchiato",
          options: ["macchiati", "macchiato", "macchiate"],
          en: "A macchiato and two teas, please.",
          g: 0,
          base: "macchiato",
          typed: true
        },
        {
          q: "Vorrei tre ___, per favore.",
          a: "tramezzini",
          options: ["tramezzino", "tramezzini", "tramezzine"],
          en: "I'd like three sandwiches, please.",
          g: 0,
          base: "tramezzino",
          typed: true
        },
        { q: "Prendo ___ spremuta d'arancia.", a: "una", options: ["un'", "una", "uno"], en: "I'll have a fresh orange juice.", g: 1 },
        { q: "Luigi è ___ amico di Emma.", a: "un", options: ["un", "un'", "uno"], en: "Luigi is a friend of Emma's.", g: 1 },
        { q: "Vorrei ___ tazza di tè.", a: "una", options: ["una", "un", "un'"], en: "I'd like a cup of tea.", g: 1 },
        { q: "Per colazione prendo ___ cornetto con la marmellata.", a: "un", options: ["un", "uno", "una"], en: "For breakfast I have a croissant with jam.", g: 1 },
        { q: "Prendo ___ birra fredda.", a: "una", options: ["uno", "un'", "una"], en: "I'll have a cold beer.", g: 1 },
        { q: "Per me ___ toast e una birra.", a: "un", options: ["uno", "una", "un"], en: "A toasted sandwich and a beer for me.", g: 1 },
        { q: "Vorrei ___ bevanda calda.", a: "una", options: ["una", "un", "un'"], en: "I'd like a hot drink.", g: 1 },
        { q: "___ cioccolata e due biscotti, per favore.", a: "Una", options: ["Una", "Uno", "Un'"], en: "A hot chocolate and two biscuits, please.", g: 1 },
        { q: "___ un tè freddo, per favore.", a: "Vorrei", options: ["Senza", "Vorrei", "Quanto"], en: "I would like an iced tea, please.", g: 2 },
        { q: "Un tè ___ latte, per favore.", a: "con", options: ["senza", "per", "con"], en: "A tea with milk, please.", g: 2 },
        { q: "Una cioccolata ___ zucchero, per favore.", a: "senza", options: ["per", "senza", "con"], en: "A hot chocolate without sugar, please.", g: 2 },
        { q: "Quant'è? ___ sei euro e cinquanta.", a: "Sono", options: ["Prendo", "Sono", "Vorrei"], en: "How much is that altogether? That's six euros fifty.", g: 2 },
        {
          q: "Una cioccolata costa due ___ e cinquanta.",
          a: "euro",
          options: ["euro", "euri", "eure"],
          en: "A hot chocolate costs two euros fifty.",
          g: 2,
          base: "euro",
          typed: true
        },
        {
          q: "___? Sono otto euro e quaranta.",
          a: "Quant'è",
          options: ["Vorrei", "Quant'è", "Prendo"],
          en: "How much is that altogether? That's eight euros forty.",
          g: 2
        },
        { q: "___ costa un tramezzino?", a: "Quanto", options: ["Quant'è", "Vorrei", "Quanto"], en: "How much does a sandwich cost?", g: 2 },
        { q: "Per ___ un succo d'arancia.", a: "me", options: ["senza", "con", "me"], en: "An orange juice for me.", g: 2 },
        { q: "___ il caffè, signore.", a: "Ecco", options: ["Senza", "Quanto", "Ecco"], en: "Here is the coffee, sir.", g: 2 },
        { q: "Vorrei pagare ___ la carta di credito.", a: "con", options: ["con", "in", "senza"], en: "I'd like to pay by credit card.", g: 2 },
        { q: "Un tramezzino ___ burro, per favore.", a: "senza", options: ["senza", "per", "con"], en: "A sandwich without butter, please.", g: 2 },
        { q: "Scusi, ___ costa il cappuccino?", a: "quanto", options: ["quanto", "quant'è", "prendo"], en: "Excuse me, how much is the cappuccino?", g: 2 },
        { q: "Buongiorno! ___ me un tè caldo, per favore.", a: "Per", options: ["Con", "Senza", "Per"], en: "Good morning! A hot tea for me, please.", g: 2 },
        { q: "Due cappuccini? ___!", a: "Subito", options: ["Quanto", "Senza", "Subito"], en: "Two cappuccinos? Straight away!", g: 2 }
      ],
      pratica: {
        title: "Alla cassa",
        setting: "A busy morning at the Bar Roma: Emma pays at the till first, then takes the receipt to the counter.",
        cast: { Cassiera: "f", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Cassiera", "Buongiorno, signora. Prego?", "Good morning, madam. What would you like?"],
          ["Emma", "Buongiorno. Vorrei un cappuccino e un cornetto, per favore.", "Good morning. I'd like a cappuccino and a croissant, please."],
          ["Cassiera", "Un cappuccino e un cornetto. Altro?", "A cappuccino and a croissant. Anything else?"],
          ["Emma", "No, grazie, signora. Quant'è?", "No, thank you, madam. How much is that?"],
          ["Cassiera", "Sono 2,70 euro.", "That's 2.70 euros."],
          ["Emma", "Ecco 5 euro. E lo scontrino, per favore.", "Here are 5 euros. And the receipt, please."],
          ["Cassiera", "Ecco lo scontrino e il resto: 2,30 euro.", "Here are the receipt and the change: 2.30 euros."],
          ["Emma", "Grazie. E il cappuccino?", "Thank you. And the cappuccino?"],
          ["Cassiera", "Lo scontrino al barista, prego.", "Take the receipt to the barista, please."],
          ["Emma", "Grazie, buona giornata!", "Thanks, have a nice day!"]
        ],
        phrases: [
          ["Ordering politely", "Vorrei una spremuta d'arancia, per favore.", "I'd like a fresh orange juice, please."],
          ["Ordering for me", "Per me un caffè e un cornetto.", "A coffee and a croissant for me."],
          ["Adding one more thing", "E un'acqua frizzante, per favore.", "And a sparkling water, please."],
          ["Saying that's all", "No, grazie, signora.", "No, thank you, madam."],
          ["Asking the total", "Quant'è in totale, per favore?", "How much is it altogether, please?"],
          ["Handing over money", "Ecco dieci euro, signora.", "Here are ten euros, madam."],
          ["Asking for the receipt", "Lo scontrino, per favore.", "The receipt, please."],
          ["Thanking and wishing a good day", "Grazie e buona giornata!", "Thank you and have a nice day!"]
        ],
        tf: [
          ["Per Emma un cappuccino e un cornetto.", true, "A cappuccino and a croissant for Emma.", 1],
          ["Per Emma un tè e un cornetto.", false, "A tea and a croissant for Emma.", 1],
          ["Il totale è 2,70 euro.", true, "The total is 2.70 euros.", 4],
          ["Il totale è 5 euro.", false, "The total is 5 euros.", 4],
          ["Il resto è 2,30 euro.", true, "The change is 2.30 euros.", 6],
          ["Il resto è 2,70 euro.", false, "The change is 2.70 euros.", 6],
          ["Lo scontrino è per il barista.", true, "The receipt is for the barista.", 8],
          ["Lo scontrino è per la cassiera.", false, "The receipt is for the cashier.", 8]
        ],
        order: [[2, 7]]
      },
      realia: [
        {
          type: "table",
          title: "Listino prezzi",
          head: ["Bar Roma", "Euro"],
          rows: [
            ["Caffè", "1,10"],
            ["Cappuccino", "1,50"],
            ["Tè", "2,00"],
            ["Cornetto", "1,20"],
            ["Panino", "4,00"],
            ["Panino con birra", "7,00"],
            ["Bicchiere d'acqua", "1,00"],
            ["Spremuta d'arancia", "3,00"],
            ["Toast", "3,50"],
            ["Cioccolata", "2,50"]
          ],
          en: "Price list\nBar Roma | Euros\nCoffee | 1.10\nCappuccino | 1.50\nTea | 2.00\nCroissant | 1.20\nSandwich | 4.00\nSandwich with beer | 7.00\nGlass of water | 1.00\nFresh orange juice | 3.00\nToasted sandwich | 3.50\nHot chocolate | 2.50"
        },
        {
          type: "ticket",
          title: "Bar Roma",
          rows: [["Caffè", "1,10"], ["Cornetto", "1,20"], ["Spremuta d'arancia", "3,00"], ["Totale", "5,30"], ["Contanti", "10,00"], ["Resto", "4,70"]],
          en: "Bar Roma\nCoffee: 1.10\nCroissant: 1.20\nFresh orange juice: 3.00\nTotal: 5.30\nCash: 10.00\nChange: 4.70",
          tf: [
            ["Il totale è 5,30 euro.", true, "The total is 5.30 euros.", "Totale 5,30"],
            ["Il totale è 4,70 euro.", false, "The total is 4.70 euros.", "Totale 5,30"],
            ["Il resto è 4,70 euro.", true, "The change is 4.70 euros.", "Resto 4,70"],
            ["Il resto è 5,30 euro.", false, "The change is 5.30 euros.", "Resto 4,70"],
            ["Il caffè costa 1,10 euro.", true, "The coffee costs 1.10 euros.", "Caffè 1,10"],
            ["Il cornetto costa 3,00 euro.", false, "The croissant costs 3.00 euros.", "Cornetto 1,20"],
            ["La spremuta d'arancia costa 3,00 euro.", true, "The fresh orange juice costs 3.00 euros.", "Spremuta d'arancia 3,00"],
            ["Il caffè costa 1,20 euro.", false, "The coffee costs 1.20 euros.", "Caffè 1,10"]
          ]
        }
      ],
      reading: {
        title: "Il Bar Roma",
        text: "Il Bar Roma è un bar molto buono, qui a Bologna. Un caffè costa un euro e dieci e un cappuccino costa un euro e cinquanta. Il cappuccino è molto buono! Un tè costa due euro.\n\nUn cornetto costa un euro e venti. Un panino costa quattro euro, e un panino con una birra costa sette euro.\n\nSono qui con un'amica. Vorrei un tè senza zucchero e due cornetti. Quant'è? Sono quattro euro e quaranta. Grazie e arrivederci!",
        en: "Bar Roma is a very good café, here in Bologna. A coffee costs one euro ten and a cappuccino costs one euro fifty. The cappuccino is very good! A tea costs two euros.\n\nA croissant costs one euro twenty. A sandwich costs four euros, and a sandwich with a beer costs seven euros.\n\nI'm here with a friend. I'd like a tea without sugar and two croissants. How much is it? It's four euros forty. Thank you and goodbye!",
        questions: [
          { q: "Where is Bar Roma?", options: ["In Florence", "In Rome", "In Bologna"], a: 2 },
          { q: "How much is a coffee?", options: ["Two euros", "One euro fifty", "One euro ten"], a: 2 },
          { q: "How much is a cappuccino?", options: ["One euro fifty", "Two euros", "One euro ten"], a: 0 },
          { q: "What does the writer say is very good?", options: ["The cappuccino", "The sandwich", "The tea"], a: 0 },
          { q: "How much is a tea?", options: ["Two euros", "One euro twenty", "Four euros"], a: 0 },
          { q: "How much is a croissant?", options: ["One euro twenty", "One euro ten", "Two euros"], a: 0 }
        ],
        tf: [
          ["Il Bar Roma è a Bologna.", true, "Bar Roma is in Bologna.", "qui a Bologna"],
          ["Il Bar Roma è a Roma.", false, "Bar Roma is in Rome.", "un bar molto buono, qui a Bologna"],
          ["Un caffè costa un euro e dieci.", true, "A coffee costs one euro ten.", "Un caffè costa un euro e dieci"],
          ["Un cappuccino costa due euro.", false, "A cappuccino costs two euros.", "un cappuccino costa un euro e cinquanta"],
          ["Un tè costa due euro.", true, "A tea costs two euros.", "Un tè costa due euro"],
          ["Un cornetto costa un euro e cinquanta.", false, "A croissant costs one euro fifty.", "Un cornetto costa un euro e venti"],
          ["Un panino con una birra costa sette euro.", true, "A sandwich with a beer costs seven euros.", "un panino con una birra costa sette euro"],
          ["Un panino costa cinque euro.", false, "A sandwich costs five euros.", "Un panino costa quattro euro"]
        ]
      },
      writing: {
        prompt: "Write a short message to a friend from a café in Italy. Say where you are, what is good there and how much two or three things cost.",
        words: [20, 40],
        model: "Ciao Anna! Sono in un bar a Roma. Il caffè è molto buono e costa un euro. Un cornetto costa un euro e venti. Un panino con un bicchiere d'acqua costa cinque euro. A presto!"
      },
      writing2: {
        kind: "request",
        prompt: "Write a note to the café with the order for three colleagues: say what each one wants, with or without something, and ask about the total (15-30 words).",
        words: [15, 30],
        model: "Buongiorno! Per Paola un cappuccino senza zucchero. Per Luigi un tè con latte. Per Carla un macchiato e un cornetto. Quant'è in totale? Grazie!"
      },
      speaking: {
        prompt: "You are at the counter of an Italian café. Order for yourself and a friend.",
        points: ["Greet the barista", "Order two drinks", "Ask the price of something to eat", "Ask how much it is altogether"],
        model: "Buongiorno! Vorrei un cappuccino e un tè senza zucchero, per favore. Quanto costa un cornetto? Bene, due cornetti, per favore. Quant'è?"
      },
      roleplay: {
        scenario: "You walk into a café in Rome in the morning. Order a drink and something to eat, ask how much it costs and pay.",
        role: "a friendly barista in a busy café in Rome",
        starter: "Buongiorno! Prego?"
      },
      culture: "Un caffè in Italy is always an espresso, usually drunk standing at the counter, where it is cheaper than at a table. Cappuccino is a breakfast drink: Italians rarely order one after about 11 am, and never after a meal.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [["Quanto costa il toast?", "Tre euro e cinquanta."], ["Altro?", "No, grazie."], ["Il tè è caldo?", "Sì, molto caldo."], ["Dov'è il bar?", "È qui, a Bologna."], ["Come stai?", "Benissimo, grazie."]]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Vorrei pagare", "in contanti."], ["Un caffè senza", "zucchero."], ["Ecco il resto,", "signora."], ["Una spremuta", "d'arancia."], ["Grazie e buona", "giornata!"]]
        },
        {
          t: "sort",
          ask: "Who says it: the customer or the barista?",
          bins: ["the customer", "the barista"],
          items: [["Prego?", 1], ["Altro?", 1], ["Vorrei un cornetto, per favore.", 0], ["Quant'è?", 0], ["Ecco il resto, signora.", 1], ["Il conto, per favore.", 0], ["Subito!", 1], ["Vorrei pagare in contanti.", 0]]
        },
        {
          t: "sort",
          ask: "Masculine or feminine?",
          bins: ["masculine", "feminine"],
          items: [["cornetto", 0], ["birra", 1], ["bicchiere", 0], ["tazza", 1], ["latte", 0], ["spremuta", 1], ["bevanda", 1], ["panino", 0], ["colazione", 1], ["zucchero", 0]]
        },
        {
          t: "passage",
          title: "Al bar",
          text: "Buongiorno! ___ un cappuccino e due ___, per favore. Il cappuccino ___ zucchero, grazie. Quant'è? ___ quattro euro.",
          gaps: [
            { a: "Vorrei", options: ["Vorrei", "Quanto", "Senza"] },
            { a: "cornetti", base: "cornetto" },
            { a: "senza", options: ["senza", "quanto", "ecco"] },
            { a: "Sono", options: ["Sono", "Vorrei", "Prendo"] }
          ],
          en: "Good morning! I'd like a cappuccino and two croissants, please. The cappuccino without sugar, thanks. How much is that? That's four euros."
        },
        { t: "transform", how: "plural", from: "Vorrei un panino.", a: "Vorrei due panini.", en: "I'd like two sandwiches." },
        { t: "transform", how: "plural", from: "Una birra fredda, per favore.", a: "Due birre fredde, per favore.", en: "Two cold beers, please." },
        {
          t: "transform",
          how: "plural",
          from: "Un caffè e un cornetto, grazie.",
          a: "Due caffè e due cornetti, grazie.",
          en: "Two coffees and two croissants, thanks."
        },
        { t: "transform", how: "singular", from: "Tre cappuccini, per favore.", a: "Un cappuccino, per favore.", en: "A cappuccino, please." },
        { t: "transform", how: "singular", from: "Due spremute d'arancia, grazie.", a: "Una spremuta d'arancia, grazie.", en: "A fresh orange juice, thanks." },
        { t: "transform", how: "singular", from: "Prendo due toast.", a: "Prendo un toast.", en: "I'll have a toasted sandwich." }
      ]
    },
    {
      id: "a1-04",
      title: "Studio e lavoro",
      subtitle: "Jobs, workplaces and studies",
      goals: ["Say what your job is and where you work", "Ask someone what they do, with tu and with Lei", "Say what you study", "Use regular -are verbs for all persons", "Use il, lo, la and their plurals"],
      fields: [
        { en: "jobs", from: 0, to: 24 },
        { en: "workplaces", from: 25, to: 36 },
        { en: "work and study", from: 37, to: 57 }
      ],
      vocab: [
        ["l'operaio", "factory worker (f. l'operaia)", "Roberto è operaio in una fabbrica di Bologna.", "Roberto is a factory worker in a factory in Bologna."],
        ["il commesso", "shop assistant (f. la commessa)", "La commessa parla inglese e francese.", "The shop assistant speaks English and French."],
        ["l'impiegato", "office worker (f. l'impiegata)", "Gli impiegati lavorano molto.", "The office workers work a lot."],
        ["il dottore", "doctor (f. la dottoressa)", "Il dottore è in ospedale.", "The doctor is at the hospital."],
        ["il cameriere", "waiter (f. la cameriera)", "Il cameriere è spagnolo e parla tre lingue.", "The waiter is Spanish and speaks three languages."],
        ["l'architetto", "architect", "L'architetto è francese, ma abita a Bologna.", "The architect is French, but lives in Bologna."],
        ["l'insegnante", "teacher", "L'insegnante di spagnolo è di Madrid.", "The Spanish teacher is from Madrid."],
        ["il cuoco", "cook (f. la cuoca)", "Il cuoco del ristorante è bravo.", "The restaurant's cook is good."],
        ["l'infermiere", "nurse (f. l'infermiera)", "L'infermiere parla con il dottore.", "The nurse is talking to the doctor."],
        ["il segretario", "secretary (f. la segretaria)", "La segretaria è in ufficio.", "The secretary is in the office."],
        ["il modello", "model (f. la modella)", "Chiara fa la modella a Milano.", "Chiara is a model in Milan."],
        ["il cantante", "singer", "La cantante è famosa in Italia.", "The singer is famous in Italy."],
        ["il professore", "teacher, professor (f. la professoressa)", "Il professore insegna italiano agli stranieri.", "The teacher teaches Italian to foreigners."],
        ["il direttore", "director, manager", "Il direttore della fabbrica parla inglese.", "The factory manager speaks English."],
        ["il gelataio", "ice-cream maker (f. la gelataia)", "Franco fa il gelataio a Bologna.", "Franco is an ice-cream maker in Bologna."],
        ["il barista", "barista, barman", "Il barista del Bar Roma è molto bravo.", "The barista at the Bar Roma is very good."],
        ["lo scrittore", "writer (f. la scrittrice)", "Lo scrittore abita in una casa piccola.", "The writer lives in a small house."],
        ["l'attore", "actor (f. l'attrice)", "L'attrice è americana, ma parla italiano.", "The actress is American, but she speaks Italian."],
        ["il giornalista", "journalist", "Laura fa la giornalista e parla quattro lingue.", "Laura is a journalist and speaks four languages."],
        ["il musicista", "musician", "I musicisti aspettano al bar.", "The musicians are waiting at the café."],
        ["il giardiniere", "gardener (f. la giardiniera)", "Il giardiniere è qui, signora.", "The gardener is here, madam."],
        ["il programmatore", "programmer", "Il programmatore lavora in un'azienda di Milano.", "The programmer works at a company in Milan."],
        ["il dentista", "dentist", "Carla fa la dentista a Londra.", "Carla is a dentist in London."],
        ["l'ingegnere", "engineer", "Daniel fa l'ingegnere in un'azienda di Bologna.", "Daniel is an engineer at a company in Bologna."],
        ["il poliziotto", "police officer (f. la poliziotta)", "Il poliziotto parla con lo straniero.", "The police officer is talking to the foreigner."],
        ["l'ufficio", "office", "Lavoro in un ufficio.", "I work in an office."],
        ["il negozio", "shop", "Il negozio è piccolo, ma bello.", "The shop is small but nice."],
        ["il ristorante", "restaurant", "Ci sono due ristoranti in piazza.", "There are two restaurants in the square."],
        ["la fabbrica", "factory", "La fabbrica cerca operai con esperienza.", "The factory is looking for factory workers with experience."],
        ["l'ospedale", "hospital", "L'ospedale cerca due infermieri.", "The hospital is looking for two nurses."],
        ["la scuola", "school", "La scuola di lingue è grande e bella.", "The language school is big and beautiful."],
        ["la gelateria", "ice-cream shop", "Paola lavora in una gelateria.", "Paola works in an ice-cream shop."],
        ["l'azienda", "company", "L'azienda di Luigi è piccola.", "Luigi's company is small."],
        ["l'università", "university", "Pablo studia all'università di Bologna.", "Pablo studies at the University of Bologna."],
        ["la segreteria", "school office", "Scusi, dov'è la segreteria?", "Excuse me, where's the school office?"],
        ["lo studio", "practice, studio (of a dentist, architect)", "Lo studio del dentista è piccolo.", "The dentist's practice is small."],
        ["la clinica", "clinic", "La dottoressa lavora in una clinica.", "The doctor works in a clinic."],
        ["lavorare", "to work", "Lavoro in un bar.", "I work in a café."],
        ["studiare", "to study", "Studiamo italiano a scuola.", "We study Italian at school."],
        ["abitare", "to live (reside)", "Abito a Londra.", "I live in London."],
        ["il lavoro", "work, job", "Il lavoro comincia alle nove.", "Work starts at nine."],
        ["la casa", "home, house", "Sono a casa.", "I'm at home."],
        ["fare", "to do, to make", "Che cosa fate qui?", "What are you doing here?"],
        ["cercare", "to look for", "Cerco un lavoro in un bar.", "I'm looking for a job in a café."],
        ["aspettare", "to wait, to wait for", "Aspetto Marco al bar.", "I'm waiting for Marco at the café."],
        ["domandare", "to ask", "Domando il prezzo al barista.", "I ask the barista the price."],
        ["pensare", "to think", "Penso molto al lavoro.", "I think about work a lot."],
        ["bravo", "good, clever", "Sara è un'infermiera molto brava.", "Sara is a very good nurse."],
        ["insegnare", "to teach", "Paolo Bianchi insegna italiano.", "Paolo Bianchi teaches Italian."],
        ["il corso", "course", "Il corso di italiano è bello.", "The Italian course is nice."],
        ["facile", "easy", "La lezione è facile.", "The lesson is easy."],
        ["difficile", "difficult", "Il lavoro del dottore è difficile.", "The doctor's job is difficult."],
        ["il collega", "colleague", "Il collega di Giulia è di Napoli.", "Giulia's colleague is from Naples."],
        ["guadagnare", "to earn", "Il cameriere non guadagna molto.", "The waiter doesn't earn much."],
        ["pronto", "hello (on the phone)", "Pronto? Sono Tom.", "Hello? It's Tom."],
        ["l'esperienza", "experience", "Cerchiamo un cuoco con esperienza.", "We're looking for a cook with experience."],
        ["imparare", "to learn", "Imparo l'italiano a Bologna.", "I'm learning Italian in Bologna."],
        ["l'esame", "exam", "L'esame di inglese è difficile?", "Is the English exam difficult?"]
      ],
      grammar: [
        {
          h: "Regular verbs in -are; verbs in -care and -gare",
          table: [
            ["io", "lavoro", "cerco", "pago"],
            ["tu", "lavori", "cerchi", "paghi"],
            ["lui / lei / Lei", "lavora", "cerca", "paga"],
            ["noi", "lavoriamo", "cerchiamo", "paghiamo"],
            ["voi", "lavorate", "cercate", "pagate"],
            ["loro", "lavorano", "cercano", "pagano"]
          ],
          tcols: "siii",
          verb: ["lavorare", "cercare", "pagare"],
          body: "Most Italian verbs end in **-are** in the dictionary form (the infinitive), like **lavorare** (to work). To make the present, take off **-are** and add the six endings **-o, -i, -a, -iamo, -ate, -ano**: **lavoro, lavori, lavora, lavoriamo, lavorate, lavorano**.\n\nItalian has one present tense for both 'I work' and 'I am working': **Lavoro in un bar** can mean either.\n\nVerbs in **-care** and **-gare**, like **cercare** (to look for) and **pagare** (to pay), add an **h** before **-i** and **-iamo** to keep the hard sound of c and g: **cerchi, cerchiamo**; **paghi, paghiamo**.",
          examples: [
            ["Sara lavora in un ospedale.", "Sara works in a hospital."],
            ["Abiti a Bologna?", "Do you live in Bologna?"],
            ["Paghiamo in contanti.", "We pay in cash."],
            ["Gli studenti aspettano il professore.", "The students are waiting for the teacher."]
          ]
        },
        {
          h: "Fare, and saying what you do",
          table: [["io", "faccio", "studio"], ["tu", "fai", "studi"], ["lui / lei / Lei", "fa", "studia"], ["noi", "facciamo", "studiamo"], ["voi", "fate", "studiate"], ["loro", "fanno", "studiano"]],
          tcols: "sii",
          verb: ["fare", "studiare"],
          body: "**Fare** (to do, to make) is irregular, so learn its forms by heart: **faccio, fai, fa, facciamo, fate, fanno**.\n\nTo ask someone's job, say **Che lavoro fai?** (tu) or **Che lavoro fa?** (Lei). To answer, use **faccio** + the article + the job (**Faccio l'infermiera**) or **sono** + the job with no article (**Sono infermiera**). To ask about studies, say **Che cosa studi?**\n\nVerbs whose stem ends in **-i**, like **studiare**, **mangiare** and **cominciare**, keep only one **i**: **tu studi**, **noi studiamo**.\n\nJob nouns follow patterns: **-o / -a** (**impiegato, impiegata**; **commesso, commessa**); **-iere / -iera** (**cameriere, cameriera**; **infermiere, infermiera**); **-tore / -trice** (**attore, attrice**); one form for both in **-ista** and **-ante** (**il barista, la barista**; **l'insegnante**); **-essa** (**studente, studentessa**; **dottore, dottoressa**). **Medico** is used for both men and women.",
          examples: [
            ["Che lavoro fai? - Faccio il cuoco.", "What do you do? - I'm a cook."],
            ["Luigi è cuoco in un ristorante.", "Luigi is a cook in a restaurant."],
            ["Ana studia inglese e italiano.", "Ana studies English and Italian."],
            ["Signora, che lavoro fa?", "Madam, what do you do?"]
          ]
        },
        {
          h: "The: il, lo, l', la, i, gli, le",
          table: [["il", "i", "il panino, i panini"], ["lo", "gli", "lo studente, gli studenti"], ["l' (masculine)", "gli", "l'ufficio, gli uffici"], ["la", "le", "la lingua, le lingue"], ["l' (feminine)", "le", "l'amica, le amiche"]],
          tcols: ["iii", "iii", "mii", "iii", "mii"],
          body: "Italian has seven words for *the*. The form depends on the noun's gender, on its number (singular or plural) and on its first letters.\n\nMasculine nouns take **il** before most consonants and **l'** before a vowel. **Lo**, and **gli** in the plural, come before **s** + consonant, **z**, **ps**, **gn** and **y**: **lo studente**, **lo zio**, **gli zii**, **lo psicologo**, **lo yogurt**, **gli gnocchi**. Feminine nouns take **la** before a consonant and **l'** before a vowel.\n\nIn the plural, **il** becomes **i**, **lo** and **l'** become **gli**, and **la** and **l'** become **le**: **l'ufficio, gli uffici**; **l'amica, le amiche** (with an **h** to keep the hard sound).\n\nCountries take the article: **L'Italia è bella**, **la Spagna**. After **in** a singular country usually has no article (**in Italia**, **in Brasile**), and after **di** it is often left out too (**la capitale d'Italia**); a plural country such as **gli Stati Uniti** keeps it. With a language after **parlare** and **studiare** the article is optional: **parlo inglese** or **parlo l'inglese**.",
          examples: [
            ["Il direttore è in ufficio.", "The manager is in the office."],
            ["Gli ingegneri lavorano in fabbrica.", "The engineers work in the factory."],
            ["Lo studente aspetta in segreteria.", "The student is waiting in the school office."],
            ["Le commesse parlano inglese.", "The shop assistants speak English."]
          ]
        }
      ],
      phrases: [
        ["Scusa, che lavoro fai?", "Excuse me, what do you do?"],
        ["E Lei, che lavoro fa?", "And you, what do you do?"],
        ["Faccio l'impiegato in un'azienda.", "I'm an office worker at a company."],
        ["Sono infermiera in un ospedale.", "I'm a nurse in a hospital."],
        ["Lavoro in un negozio qui in città.", "I work in a shop here in the city."],
        ["Lei dove lavora?", "Where do you work?"],
        ["Che cosa studi all'università?", "What are you studying at university?"],
        ["Studio inglese in una scuola di lingue.", "I study English at a language school."],
        ["Non lavoro, sono studente.", "I don't work, I'm a student."],
        ["Cerco un lavoro qui a Bologna.", "I'm looking for a job here in Bologna."],
        ["Parlo italiano e un po' di francese.", "I speak Italian and a little French."],
        ["Parli inglese o spagnolo?", "Do you speak English or Spanish?"],
        ["Il lavoro è difficile, ma bello.", "The work is difficult, but nice."],
        ["Il corso di inglese è facile.", "The English course is easy."],
        ["Faccio il cameriere in un ristorante.", "I'm a waiter in a restaurant."],
        ["Il collega di Elena è bravo.", "Elena's colleague is good."],
        ["Insegno italiano agli stranieri.", "I teach Italian to foreigners."],
        ["Guadagni bene al bar?", "Do you earn well at the café?"],
        ["Studiamo italiano per l'esame.", "We're studying Italian for the exam."],
        ["Studi o lavori?", "Do you study or work?"]
      ],
      dialogue: {
        title: "Lavori o studi?",
        setting: "A break at the school: Giulia and Tom talk about their jobs and studies.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Tom, lavori o studi?", "Tom, do you work or do you study?"],
          ["Tom", "Lavoro e studio. Faccio il barista.", "I work and I study. I'm a barista."],
          ["Giulia", "E dove lavori?", "And where do you work?"],
          ["Tom", "In un bar, qui a Bologna. E tu, che lavoro fai?", "In a café, here in Bologna. And you, what do you do?"],
          ["Giulia", "Sono impiegata e lavoro in un ufficio.", "I'm an office worker and I work in an office."],
          ["Tom", "E qui a scuola che cosa studi?", "And what do you study here at the school?"],
          ["Giulia", "Studio inglese. E tu studi italiano, no?", "I study English. And you study Italian, don't you?"],
          ["Tom", "Sì, ma l'italiano è difficile!", "Yes, but Italian is difficult!"],
          ["Giulia", "No, sei bravo! Parli bene.", "No, you're good! You speak well."],
          ["Tom", "Grazie! Al bar cercano un cameriere. Cerchi lavoro?", "Thanks! At the café they're looking for a waiter. Are you looking for work?"],
          ["Giulia", "No, grazie! Il lavoro in ufficio è bello.", "No, thanks! The job in the office is nice."]
        ],
        questions: [
          { q: "What is Tom's job?", options: ["He's an office worker", "He's a barista", "He's a waiter"], a: 1 },
          { q: "Where does Tom work?", options: ["In an office", "At the school", "In a café in Bologna"], a: 2 },
          { q: "What is Giulia's job?", options: ["She's a waitress", "She's a barista", "She's an office worker"], a: 2 },
          { q: "What does Giulia study at the school?", options: ["Italian", "English", "Spanish"], a: 1 },
          { q: "What does Tom say about Italian?", options: ["It's easy", "It's nice", "It's difficult"], a: 2 },
          { q: "What does Giulia think of Tom's Italian?", options: ["He speaks well", "He speaks badly", "He speaks a little"], a: 0 }
        ],
        order: [[0, 4]]
      },
      drills: [
        {
          q: "Io ___ la segreteria della scuola.",
          a: "cerco",
          options: ["cerco", "cerchi", "cerca"],
          en: "I'm looking for the school office.",
          g: 0,
          base: "cercare",
          typed: true
        },
        {
          q: "Marco, tu ___ un lavoro in un negozio?",
          a: "cerchi",
          options: ["cerci", "cerca", "cerchi"],
          en: "Marco, are you looking for a job in a shop? (informal)",
          g: 0,
          base: "cercare",
          typed: true
        },
        {
          q: "Noi ___ due camerieri per il ristorante.",
          a: "cerchiamo",
          options: ["cercate", "cerciamo", "cerchiamo"],
          en: "We're looking for two waiters for the restaurant.",
          g: 0,
          base: "cercare",
          typed: true
        },
        {
          q: "Tu ___ il caffè, Tom?",
          a: "paghi",
          options: ["pagi", "paghi", "paga"],
          en: "Are you paying for the coffee, Tom? (informal)",
          g: 0,
          base: "pagare",
          typed: true
        },
        {
          q: "Noi ___ con la carta di credito.",
          a: "paghiamo",
          options: ["paghiamo", "pagate", "pagiamo"],
          en: "We pay by credit card.",
          g: 0,
          base: "pagare",
          typed: true
        },
        {
          q: "Gli studenti ___ il conto al bar.",
          a: "pagano",
          options: ["pagano", "paga", "paghiamo"],
          en: "The students pay the bill at the café.",
          g: 0,
          base: "pagare",
          typed: true
        },
        {
          q: "Il signor Walker ___ in fabbrica.",
          a: "lavora",
          options: ["lavora", "lavorano", "lavori"],
          en: "Mr Walker works at the factory.",
          g: 0,
          base: "lavorare",
          typed: true
        },
        {
          q: "Voi ___ in un ospedale?",
          a: "lavorate",
          options: ["lavoriamo", "lavorano", "lavorate"],
          en: "Do you (plural) work in a hospital?",
          g: 0,
          base: "lavorare",
          typed: true
        },
        {
          q: "Io ___ in una gelateria.",
          a: "lavoro",
          options: ["lavorano", "lavora", "lavoro"],
          en: "I work in an ice-cream shop.",
          g: 0,
          base: "lavorare",
          typed: true
        },
        {
          q: "Sara e Marco ___ a Milano.",
          a: "abitano",
          options: ["abitiamo", "abita", "abitano"],
          en: "Sara and Marco live in Milan.",
          g: 0,
          base: "abitare",
          typed: true
        },
        {
          q: "Voi ___ Elena al bar?",
          a: "aspettate",
          options: ["aspettiamo", "aspettano", "aspettate"],
          en: "Are you (plural) waiting for Elena at the café?",
          g: 0,
          base: "aspettare",
          typed: true
        },
        {
          q: "Tu ___ molto al lavoro, Paola!",
          a: "pensi",
          options: ["pensi", "pensa", "penso"],
          en: "You think about work a lot, Paola! (informal)",
          g: 0,
          base: "pensare",
          typed: true
        },
        {
          q: "Il professore ___ inglese a Londra.",
          a: "insegna",
          options: ["insegni", "insegnano", "insegna"],
          en: "The teacher teaches English in London.",
          g: 0,
          base: "insegnare",
          typed: true
        },
        {
          q: "Noi ___ l'italiano a scuola.",
          a: "impariamo",
          options: ["imparano", "impariamo", "imparate"],
          en: "We're learning Italian at school.",
          g: 0,
          base: "imparare",
          typed: true
        },
        {
          q: "I commessi non ___ molto.",
          a: "guadagnano",
          options: ["guadagna", "guadagnano", "guadagniamo"],
          en: "The shop assistants don't earn much.",
          g: 0,
          base: "guadagnare",
          typed: true
        },
        {
          q: "Lo studente ___ il prezzo del corso.",
          a: "domanda",
          options: ["domandi", "domanda", "domandano"],
          en: "The student asks the price of the course.",
          g: 0,
          base: "domandare",
          typed: true
        },
        { q: "Signora Fabbri, che lavoro ___?", a: "fa", options: ["fai", "fa", "fate"], en: "Mrs Fabbri, what do you do? (formal)", g: 1, base: "fare", typed: true },
        { q: "Tom, che lavoro ___?", a: "fai", options: ["fate", "fai", "fa"], en: "Tom, what do you do? (informal)", g: 1, base: "fare", typed: true },
        { q: "Io ___ l'architetto a Bologna.", a: "faccio", options: ["fanno", "faccio", "fa"], en: "I'm an architect in Bologna.", g: 1, base: "fare", typed: true },
        {
          q: "Noi ___ colazione al bar.",
          a: "facciamo",
          options: ["facciamo", "fanno", "fate"],
          en: "We have breakfast at the café.",
          g: 1,
          base: "fare",
          typed: true
        },
        { q: "Voi, che lavoro ___?", a: "fate", options: ["fanno", "fate", "fa"], en: "What do you (plural) do?", g: 1, base: "fare", typed: true },
        {
          q: "Roberto e Franco ___ gli operai.",
          a: "fanno",
          options: ["facciamo", "fa", "fanno"],
          en: "Roberto and Franco are factory workers.",
          g: 1,
          base: "fare",
          typed: true
        },
        { q: "Chiara ___ la dentista a Bologna.", a: "fa", options: ["faccio", "fai", "fa"], en: "Chiara is a dentist in Bologna.", g: 1, base: "fare", typed: true },
        {
          q: "Tu ___ inglese o francese?",
          a: "studi",
          options: ["studia", "studii", "studi"],
          en: "Do you study English or French? (informal)",
          g: 1,
          base: "studiare",
          typed: true
        },
        {
          q: "Noi ___ spagnolo all'università.",
          a: "studiamo",
          options: ["studiamo", "studiiamo", "studiate"],
          en: "We study Spanish at university.",
          g: 1,
          base: "studiare",
          typed: true
        },
        { q: "Io ___ tedesco a scuola.", a: "studio", options: ["studio", "studi", "studia"], en: "I study German at school.", g: 1, base: "studiare", typed: true },
        {
          q: "Marco ___ all'università di Milano.",
          a: "studia",
          options: ["studia", "studiano", "studi"],
          en: "Marco studies at the University of Milan.",
          g: 1,
          base: "studiare",
          typed: true
        },
        {
          q: "Voi ___ cinese o giapponese?",
          a: "studiate",
          options: ["studiano", "studiamo", "studiate"],
          en: "Do you (plural) study Chinese or Japanese?",
          g: 1,
          base: "studiare",
          typed: true
        },
        {
          q: "Sara e Giulia ___ spagnolo a scuola.",
          a: "studiano",
          options: ["studiano", "studia", "studiate"],
          en: "Sara and Giulia study Spanish at school.",
          g: 1,
          base: "studiare",
          typed: true
        },
        {
          q: "Signora, Lei che cosa ___?",
          a: "studia",
          options: ["studiate", "studia", "studi"],
          en: "Madam, what do you study? (formal)",
          g: 1,
          base: "studiare",
          typed: true
        },
        { q: "Sara è ___ in un ospedale.", a: "infermiera", options: ["infermieri", "infermiera", "infermiere"], en: "Sara is a nurse in a hospital.", g: 1 },
        { q: "Paola è ___ in un ristorante.", a: "cuoca", options: ["cuochi", "cuoca", "cuoco"], en: "Paola is a cook in a restaurant.", g: 1 },
        { q: "___ scrittori sono famosi.", a: "Gli", options: ["I", "Le", "Gli"], en: "The writers are famous.", g: 2 },
        { q: "___ ingegnere parla tedesco.", a: "L'", options: ["Lo", "L'", "Il"], en: "The engineer speaks German.", g: 2 },
        { q: "___ azienda di Elena è grande.", a: "L'", options: ["La", "L'", "Lo"], en: "Elena's company is big.", g: 2 },
        { q: "___ uffici sono in via Marconi.", a: "Gli", options: ["I", "Gli", "Le"], en: "The offices are in via Marconi.", g: 2 },
        { q: "___ scuole di lingue sono grandi.", a: "Le", options: ["Gli", "Le", "La"], en: "The language schools are big.", g: 2 },
        { q: "___ ospedale cerca un dottore.", a: "L'", options: ["Il", "Lo", "L'"], en: "The hospital is looking for a doctor.", g: 2 },
        { q: "___ cuoco è di Napoli.", a: "Il", options: ["Il", "Lo", "La"], en: "The cook is from Naples.", g: 2 },
        { q: "___ gelateria è in piazza.", a: "La", options: ["L'", "Le", "La"], en: "The ice-cream shop is in the square.", g: 2 },
        { q: "___ negozi di via Irnerio sono piccoli.", a: "I", options: ["Le", "Gli", "I"], en: "The shops in via Irnerio are small.", g: 2 },
        { q: "___ esame di italiano è facile.", a: "L'", options: ["L'", "Lo", "Il"], en: "The Italian exam is easy.", g: 2 },
        { q: "___ studio dell'architetto è grande.", a: "Lo", options: ["Lo", "L'", "Il"], en: "The architect's studio is big.", g: 2 },
        { q: "___ operai lavorano molto.", a: "Gli", options: ["Gli", "I", "Le"], en: "The factory workers work a lot.", g: 2 },
        { q: "___ amiche di Giulia studiano inglese.", a: "Le", options: ["L'", "Le", "Gli"], en: "Giulia's friends study English.", g: 2 },
        { q: "___ cameriera parla spagnolo.", a: "La", options: ["L'", "La", "Il"], en: "The waitress speaks Spanish.", g: 2 }
      ],
      pratica: {
        title: "Pronto, chi parla?",
        setting: "Emma phones Meccanica Reno and asks for her husband, Daniel Walker; he is at the factory.",
        cast: { Impiegata: "f", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Impiegata", "Meccanica Reno, buongiorno.", "Meccanica Reno, good morning."],
          ["Emma", "Buongiorno. Cerco il signor Walker, per favore.", "Good morning. I'm looking for Mr Walker, please."],
          ["Impiegata", "Chi parla, scusi?", "Who's speaking, sorry?"],
          ["Emma", "Sono Emma Walker.", "It's Emma Walker."],
          ["Impiegata", "Buongiorno, signora. Un momento.", "Good morning, madam. One moment."],
          ["Emma", "Certo, grazie.", "Of course, thank you."],
          ["Impiegata", "Signora, il signor Walker non c'è: è in fabbrica.", "Madam, Mr Walker isn't here: he's at the factory."],
          ["Emma", "Grazie. Se Daniel mi cerca, sono a casa.", "Thank you. If Daniel looks for me, I'm at home."],
          ["Impiegata", "Certo, signora, arrivederci.", "Of course, madam, goodbye."],
          ["Emma", "Grazie, arrivederci.", "Thank you, goodbye."]
        ],
        phrases: [
          ["Answering the phone", "Segreteria della scuola, buongiorno.", "School office, good morning."],
          ["Asking for a person", "Vorrei parlare con Luigi, per favore.", "I'd like to speak to Luigi, please."],
          ["Saying who you are on the phone", "Buongiorno, sono Franco, un collega.", "Good morning, it's Franco, a colleague."],
          ["Asking who is speaking", "Pronto? Chi parla?", "Hello? Who's speaking?"],
          ["Saying someone is not here", "Il dottore non c'è, è in ospedale.", "The doctor isn't here, he's at the hospital."],
          ["Asking someone to wait a moment", "Un momento, per favore.", "One moment, please."],
          ["Leaving a message", "Se Luigi mi cerca, sono a casa.", "If Luigi looks for me, I'm at home."],
          ["Saying goodbye on the phone", "Grazie e arrivederci, signore.", "Thank you and goodbye, sir."]
        ],
        tf: [
          ["L'azienda si chiama Meccanica Reno.", true, "The company is called Meccanica Reno.", 0],
          ["Emma cerca la signora Walker.", false, "Emma is looking for Mrs Walker.", 1],
          ["Emma cerca il signor Walker.", true, "Emma is looking for Mr Walker.", 1],
          ["Emma domanda chi parla.", false, "Emma asks who is speaking.", 2],
          ["L'impiegata domanda chi parla.", true, "The office worker asks who is speaking.", 2],
          ["Il signor Walker è in ufficio.", false, "Mr Walker is in the office.", 6],
          ["Il signor Walker non c'è.", true, "Mr Walker isn't there.", 6],
          ["Il signor Walker è a casa.", false, "Mr Walker is at home.", 6]
        ],
        order: [[0, 4]]
      },
      realia: [
        {
          type: "ad",
          title: "Lavoro",
          lines: [
            "Ristorante in via Dante cerca cameriere o cameriera.",
            "Lingue: italiano e inglese. Parlare con Luigi.",
            "Negozio in via Irnerio cerca commesso o commessa con esperienza.",
            "Parlare con Silvia.",
            "Azienda in via Marconi cerca insegnante di inglese.",
            "Lingue: inglese e tedesco. Parlare con Elena."
          ],
          en: "Work\nRestaurant in via Dante is looking for a waiter or waitress.\nLanguages: Italian and English. Speak to Luigi.\nShop in via Irnerio is looking for a shop assistant with experience.\nSpeak to Silvia.\nCompany in via Marconi is looking for an English teacher.\nLanguages: English and German. Speak to Elena.",
          tf: [
            ["Il ristorante in via Dante cerca un cameriere o una cameriera.", true, "The restaurant in via Dante is looking for a waiter or a waitress.", "Ristorante in via Dante cerca cameriere o cameriera."],
            ["Elena è la persona del ristorante.", false, "Elena is the restaurant's contact person.", "Lingue: italiano e inglese. Parlare con Luigi."],
            ["Per il ristorante le lingue sono italiano e inglese.", true, "For the restaurant the languages are Italian and English.", "Lingue: italiano e inglese"],
            ["Il ristorante è in via Irnerio.", false, "The restaurant is in via Irnerio.", "Ristorante in via Dante"],
            ["Il negozio cerca un commesso o una commessa con esperienza.", true, "The shop is looking for a shop assistant with experience.", "Negozio in via Irnerio cerca commesso o commessa con esperienza."],
            ["Il negozio è in via Marconi.", false, "The shop is in via Marconi.", "Negozio in via Irnerio"],
            ["Silvia è la persona del negozio.", true, "Silvia is the shop's contact person.", "Parlare con Silvia."],
            ["Il negozio cerca una persona senza esperienza.", false, "The shop is looking for a person without experience.", "commessa con esperienza"]
          ]
        },
        {
          type: "card",
          title: "Meccanica Reno",
          rows: [["Nome", "Daniel Walker"], ["Lavoro", "Ingegnere"], ["Azienda", "Meccanica Reno S.r.l."], ["Città", "Bologna"], ["Ufficio", "051 555 0162"], ["E-mail", "d.walker@example.com"]],
          en: "Meccanica Reno\nName: Daniel Walker\nJob: Engineer\nCompany: Meccanica Reno S.r.l.\nCity: Bologna\nOffice: 051 555 0162\nE-mail: d.walker@example.com",
          tf: [
            ["Il nome è Daniel Walker.", true, "The name is Daniel Walker.", "Nome Daniel Walker"],
            ["Il nome è Emma Walker.", false, "The name is Emma Walker.", "Nome Daniel Walker"],
            ["Daniel Walker fa l'ingegnere.", true, "Daniel Walker is an engineer.", "Lavoro Ingegnere"],
            ["Daniel Walker fa l'architetto.", false, "Daniel Walker is an architect.", "Lavoro Ingegnere"],
            ["Daniel lavora in un'azienda.", true, "Daniel works at a company.", "Azienda Meccanica Reno S.r.l."],
            ["Daniel Walker è un insegnante.", false, "Daniel Walker is a teacher.", "Lavoro Ingegnere"],
            ["L'azienda di Daniel si chiama Meccanica Reno.", true, "Daniel's company is called Meccanica Reno.", "Azienda Meccanica Reno S.r.l."],
            ["Daniel lavora in un ospedale.", false, "Daniel works in a hospital.", "Azienda Meccanica Reno S.r.l."]
          ]
        }
      ],
      reading: {
        title: "Gli studenti della scuola",
        text: "Sara Fabbri è di Bologna. Fa l'infermiera e lavora in un ospedale qui in città. A scuola studia spagnolo.\n\nMarco Colombo è di Milano. È studente e studia all'università di Bologna. Qui studia inglese: per lui è facile.\n\nMi chiamo Emma Walker e sono inglese. In Inghilterra sono insegnante, ma qui a Bologna non lavoro. Studio italiano: è difficile, ma la classe è molto bella!",
        en: "Sara Fabbri is from Bologna. She's a nurse and works in a hospital here in the city. At the school she studies Spanish.\n\nMarco Colombo is from Milan. He's a student and studies at the University of Bologna. Here he studies English: for him it's easy.\n\nMy name is Emma Walker and I'm English. In England I'm a teacher, but here in Bologna I don't work. I study Italian: it's difficult, but the class is very nice!",
        questions: [
          { q: "What is Sara's job?", options: ["She's a doctor", "She's a teacher", "She's a nurse"], a: 2 },
          { q: "What does Sara study at the school?", options: ["English", "Spanish", "Italian"], a: 1 },
          { q: "Where is Marco from?", options: ["England", "Milan", "Bologna"], a: 1 },
          { q: "Where does Marco study?", options: ["Only at the language school", "At the University of Milan", "At the University of Bologna"], a: 2 },
          { q: "How does Marco find English?", options: ["Boring", "Easy", "Difficult"], a: 1 },
          { q: "What nationality is Emma?", options: ["English", "American", "Italian"], a: 0 }
        ],
        tf: [
          ["Sara lavora in un ospedale.", true, "Sara works in a hospital.", "lavora in un ospedale qui in città"],
          ["Sara fa la dottoressa.", false, "Sara is a doctor.", "Fa l'infermiera e lavora"],
          ["Marco studia all'università.", true, "Marco studies at university.", "studia all'università di Bologna"],
          ["A scuola Sara studia inglese.", false, "At the school Sara studies English.", "A scuola studia spagnolo"],
          ["Emma è inglese.", true, "Emma is English.", "Emma Walker e sono inglese"],
          ["Marco Colombo è di Bologna.", false, "Marco Colombo is from Bologna.", "Marco Colombo è di Milano"],
          ["In Inghilterra Emma fa l'insegnante.", true, "In England Emma is a teacher.", "In Inghilterra sono insegnante"],
          ["Per Marco l'inglese è difficile.", false, "For Marco English is difficult.", "per lui è facile"]
        ]
      },
      writing: {
        prompt: "Describe a person you know and their job: who they are, what they do, where they work and a language they speak (20-40 words).",
        words: [20, 40],
        model: "Paola è un'amica. È italiana, ma abita a Londra. Fa la giornalista e lavora in un ufficio grande. Parla italiano, inglese e un po' di spagnolo."
      },
      writing2: {
        kind: "request",
        prompt: "Reply to one of the three job adverts: say who you are, what you do now and which languages you speak (15-30 words).",
        words: [15, 30],
        model: "Buongiorno, sono Tom Harris e sono americano. Faccio il barista in un bar qui a Bologna. Parlo inglese, italiano e un po' di francese."
      },
      speaking: {
        prompt: "Talk about your work or your studies.",
        points: ["what you do", "where you work or study", "what you study", "which languages you speak"],
        model: "Mi chiamo Laura e sono di Bologna. Faccio la commessa in un negozio qui in città. A scuola studio inglese e spagnolo. Parlo italiano e un po' di inglese. Il lavoro è facile, ma lo spagnolo è difficile!"
      },
      roleplay: {
        scenario: "You are at a party. An Italian guest asks what you do. Say your job and where you work, ask about theirs, and say what you study.",
        role: "an Italian guest at a party",
        starter: "Ciao, piacere, sono Franco! Tu lavori o studi?"
      },
      culture: "In Italy people often address a university graduate as dottore or dottoressa, even when the person is not a medical doctor. Professional titles such as ingegnere, avvocato and professore are used with the surname or instead of it: Buongiorno, ingegnere! Between colleagues, though, Italians usually use first names and tu.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Che lavoro fai?", "Faccio la commessa."],
            ["Dove lavori?", "In un negozio in via Dante."],
            ["Che cosa studi?", "Studio tedesco."],
            ["Di dove sei?", "Sono di Napoli."],
            ["Parli francese?", "Sì, e un po' di spagnolo."]
          ]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Gli studenti", "aspettano il professore."], ["Io", "lavoro in un ufficio."], ["Tu", "cerchi lavoro?"], ["Noi", "paghiamo il conto."], ["Voi", "fate colazione al bar?"], ["Sara", "fa l'infermiera."]]
        },
        {
          t: "sort",
          ask: "Is it a job or a place of work?",
          bins: ["a job", "a place of work"],
          items: [["il cuoco", 0], ["l'ospedale", 1], ["l'infermiera", 0], ["la fabbrica", 1], ["l'impiegato", 0], ["il negozio", 1], ["il barista", 0], ["l'ufficio", 1]]
        },
        {
          t: "sort",
          ask: "Which word for 'the' goes with each plural?",
          bins: ["i", "gli", "le"],
          items: [["ristoranti", 0], ["negozi", 0], ["studenti", 1], ["uffici", 1], ["ingegneri", 1], ["scuole", 2], ["amiche", 2], ["lingue", 2]]
        },
        {
          t: "passage",
          title: "Tom e Giulia",
          text: "Tom ___ il barista in un bar di Bologna. Giulia ___ in un ufficio. A scuola Tom studia italiano e Giulia ___ inglese. I colleghi di Tom ___ un cameriere, ma Giulia non cerca lavoro.",
          gaps: [
            { a: "fa", options: ["fa", "fai", "fanno"] },
            { a: "lavora", base: "lavorare" },
            { a: "studia", base: "studiare" },
            { a: "cercano", options: ["cercano", "cerca", "cerchiamo"] }
          ],
          en: "Tom is a barista in a café in Bologna. Giulia works in an office. At the school Tom studies Italian and Giulia studies English. Tom's colleagues are looking for a waiter, but Giulia isn't looking for work."
        },
        {
          t: "transform",
          how: "formal",
          from: "Che lavoro fai?",
          a: "Che lavoro fa?",
          also: ["Lei che lavoro fa?", "Che lavoro fa Lei?"],
          en: "What do you do? (formal)"
        },
        { t: "transform", how: "formal", from: "Dove lavori?", a: "Dove lavora?", also: ["Lei dove lavora?", "Dove lavora Lei?"], en: "Where do you work? (formal)" },
        { t: "transform", how: "informal", from: "Parla inglese?", a: "Parli inglese?", also: ["Tu parli inglese?"], en: "Do you speak English? (informal)" },
        { t: "transform", how: "plural", from: "Il cameriere parla spagnolo.", a: "I camerieri parlano spagnolo.", en: "The waiters speak Spanish." },
        {
          t: "transform",
          how: "plural",
          from: "Lo studente cerca la segreteria.",
          a: "Gli studenti cercano la segreteria.",
          en: "The students are looking for the school office."
        },
        {
          t: "transform",
          how: "plural",
          from: "L'ingegnere fa colazione al bar.",
          a: "Gli ingegneri fanno colazione al bar.",
          en: "The engineers have breakfast at the café."
        },
        {
          t: "transform",
          how: "singular",
          from: "Le commesse lavorano in un negozio.",
          a: "La commessa lavora in un negozio.",
          en: "The shop assistant works in a shop."
        },
        {
          t: "transform",
          how: "negative",
          from: "Lavoro in un ufficio.",
          a: "Non lavoro in un ufficio.",
          en: "I don't work in an office.",
          also: ["Io non lavoro in un ufficio."]
        }
      ]
    },
    {
      id: "a1-05",
      title: "I miei dati",
      subtitle: "Personal data, forms and spelling",
      goals: ["Give your name, surname, age, address, telephone and e-mail", "Ask someone for the same, with tu and with Lei", "Spell a surname and an e-mail address", "Fill in a form with personal data", "Use the question words"],
      fields: [
        { en: "personal data and documents", from: 0, to: 19 },
        { en: "contact details", from: 20, to: 32 },
        { en: "asking and answering", from: 33, to: 44 },
        { en: "school things", from: 45, to: 55 }
      ],
      vocab: [
        ["avere", "to have", "Ho un passaporto inglese.", "I have an English passport."],
        ["l'anno", "year", "Ho trentadue anni.", "I am thirty-two years old."],
        ["sposato", "married", "Daniel è sposato con Emma.", "Daniel is married to Emma."],
        ["il cognome", "surname", "Il cognome di Pablo è García.", "Pablo's surname is García."],
        ["la nazionalità", "nationality", "La nazionalità di Ana è spagnola.", "Ana's nationality is Spanish."],
        ["la carta d'identità", "identity card", "Giulia ha una carta d'identità italiana.", "Giulia has an Italian identity card."],
        ["il nome", "first name", "Tom è il nome, Harris è il cognome.", "Tom is the first name, Harris is the surname."],
        ["la professione", "profession", "Qual è la Sua professione?", "What is your profession?"],
        ["l'iscrizione", "enrolment", "L'iscrizione al corso costa cinquanta euro.", "Enrolment on the course costs fifty euros."],
        ["il passaporto", "passport", "Pablo ha un passaporto spagnolo.", "Pablo has a Spanish passport."],
        ["il documento", "document, ID", "Il documento è nello zaino.", "The ID is in the rucksack."],
        ["la residenza", "residence (on a form)", "La residenza di Pablo è a Bologna.", "Pablo's residence is in Bologna."],
        ["i dati", "personal details", "I dati sono sul modulo.", "The personal details are on the form."],
        ["la data di nascita", "date of birth", "La data di nascita è sulla carta d'identità.", "The date of birth is on the identity card."],
        ["la firma", "signature", "Qui c'è la firma del professore.", "Here is the teacher's signature."],
        ["il modulo", "form", "Il modulo per l'iscrizione è facile.", "The enrolment form is easy."],
        ["la tessera", "membership card", "Ecco la tessera per il corso di italiano.", "Here is the card for the Italian course."],
        ["la cittadinanza", "citizenship", "Pablo ha la cittadinanza spagnola.", "Pablo has Spanish citizenship."],
        ["il luogo di nascita", "place of birth", "Il luogo di nascita di Marco è Milano.", "Marco's place of birth is Milan."],
        ["lo stato civile", "marital status", "Lo stato civile è sul modulo?", "Is marital status on the form?"],
        ["l'indirizzo", "address", "L'indirizzo di Tom è via Irnerio 15.", "Tom's address is via Irnerio 15."],
        ["il numero di telefono", "telephone number", "Il numero di telefono della scuola è 051 555 0130.", "The school's telephone number is 051 555 0130."],
        ["il CAP", "postcode", "Il CAP di via Marconi è 40122.", "The postcode of via Marconi is 40122."],
        ["il biglietto da visita", "business card", "Daniel ha un biglietto da visita.", "Daniel has a business card."],
        ["il telefono fisso", "landline", "Giulia non ha il telefono fisso.", "Giulia doesn't have a landline."],
        ["il cellulare", "mobile phone", "Il cellulare di Pablo è 320 555 0164.", "Pablo's mobile is 320 555 0164."],
        ["l'e-mail", "e-mail", "L'e-mail di Giulia è giulia.esposito@example.com.", "Giulia's e-mail is giulia.esposito@example.com."],
        ["il sito web", "website", "La scuola ha un sito web.", "The school has a website."],
        ["la chiocciola", "at sign (@)", "Nell'e-mail c'è una chiocciola.", "In the e-mail address there is an at sign."],
        ["il punto", "dot", "Nell'e-mail c'è un punto tra nome e cognome.", "In the e-mail address there is a dot between the first name and the surname."],
        ["la via", "street (in addresses)", "Giulia abita in via Saragozza.", "Giulia lives in via Saragozza."],
        ["il numero civico", "house number", "Il numero civico di Giulia è 31.", "Giulia's house number is 31."],
        ["il trattino", "hyphen, dash", "Nel cognome c'è un trattino?", "Is there a hyphen in the surname?"],
        ["quando", "when", "Quando studi italiano?", "When do you study Italian?"],
        ["perché", "why; because", "Studio italiano perché abito a Bologna.", "I study Italian because I live in Bologna."],
        ["scrivere", "to write", "Vorrei scrivere un'e-mail al professore.", "I'd like to write an e-mail to the teacher."],
        ["chi", "who", "Chi è Pablo García?", "Who is Pablo García?"],
        ["la domanda", "question", "La domanda è facile.", "The question is easy."],
        ["che cosa", "what", "Che cosa studia Marco?", "What does Marco study?"],
        ["come", "how", "Come si scrive Fabbri?", "How do you spell Fabbri?"],
        ["quanto", "how much, how many", "Quanti studenti ci sono in classe?", "How many students are there in the class?"],
        ["giusto", "right, correct", "Il numero di telefono è giusto.", "The telephone number is right."],
        ["sbagliato", "wrong", "L'indirizzo è sbagliato.", "The address is wrong."],
        ["compilare", "to fill in", "Emma compila il modulo.", "Emma fills in the form."],
        ["quale", "which", "Quale penna è di Ana?", "Which pen is Ana's?"],
        ["la lavagna", "board (in a classroom)", "Il professore è alla lavagna.", "The teacher is at the board."],
        ["la penna", "pen", "La penna è nell'astuccio.", "The pen is in the pencil case."],
        ["il quaderno", "exercise book", "Ho un quaderno per l'italiano.", "I have an exercise book for Italian."],
        ["il foglio", "sheet of paper", "Hai un foglio, per favore?", "Do you have a sheet of paper, please?"],
        ["lo zaino", "rucksack", "Lo zaino di Tom è grande.", "Tom's rucksack is big."],
        ["la matita", "pencil", "Non ho una matita.", "I don't have a pencil."],
        ["il dizionario", "dictionary", "Pablo cerca un dizionario di italiano.", "Pablo is looking for an Italian dictionary."],
        ["l'agenda", "diary", "Il numero di Sara è nell'agenda.", "Sara's number is in the diary."],
        ["l'evidenziatore", "highlighter", "Emma ha un evidenziatore e una penna.", "Emma has a highlighter and a pen."],
        ["la gomma", "rubber, eraser", "La gomma è sul quaderno.", "The rubber is on the exercise book."],
        ["l'astuccio", "pencil case", "Nell'astuccio ho una gomma e due penne.", "In my pencil case I have a rubber and two pens."]
      ],
      grammar: [
        {
          h: "Avere (to have)",
          table: [["io", "ho", "I have"], ["tu", "hai", "you have"], ["lui / lei / Lei", "ha", "he / she has, you (formal) have"], ["noi", "abbiamo", "we have"], ["voi", "avete", "you (plural) have"], ["loro", "hanno", "they have"]],
          tcols: "sie",
          verb: ["avere"],
          body: "**Avere** (to have) is the second essential verb after **essere**. It is irregular, so learn all six forms: **ho**, **hai**, **ha**, **abbiamo**, **avete**, **hanno**.\n\nThe letter **h** is never pronounced in Italian: **ho** sounds like *o*, **ha** like *a* and **hanno** like *anno*. The **h** is there only in writing, to tell **ho** (I have) from **o** (or), **ha** from **a** (to, at) and **hanno** from **anno** (year).\n\nUse **avere** for the things you have: **Ho un passaporto**, **Hai un dizionario?** For a negative, put **non** before the verb: **Non ho il cellulare**.",
          examples: [
            ["Ho la carta d'identità nello zaino.", "I have my identity card in my rucksack."],
            ["Hai un indirizzo e-mail?", "Do you have an e-mail address?"],
            ["Non abbiamo il telefono fisso.", "We don't have a landline."],
            ["Pablo e Ana hanno un cellulare italiano.", "Pablo and Ana have an Italian mobile."]
          ]
        },
        {
          h: "Age, and Qual è il tuo ...?",
          table: [
            ["Quanti anni hai?", "Ho ventotto anni.", "How old are you? - I am twenty-eight."],
            ["Qual è il tuo cognome?", "Il mio cognome è Esposito.", "What is your surname? - My surname is Esposito."],
            ["Qual è il tuo indirizzo?", "Il mio indirizzo è via Saragozza 31.", "What is your address? - My address is via Saragozza 31."],
            ["Qual è il tuo numero di telefono?", "Il mio numero è 339 555 0173.", "What is your phone number? - My number is 339 555 0173."],
            ["Qual è la tua nazionalità?", "Sono italiana.", "What is your nationality? - I am Italian."]
          ],
          tcols: "iie",
          body: "In Italian you have years: age is **avere** + number + **anni**: **Ho ventotto anni**. Never use **essere** for age. The question is **Quanti anni hai?** with tu, and **Quanti anni ha?** with Lei or about another person.\n\nTo ask for a piece of data (surname, address, number, nationality), use **Qual è** + **il tuo** or **la tua** + the noun: **Qual è il tuo cognome?**, **Qual è la tua nazionalità?** Write **Qual è** with no apostrophe. Use **il tuo** with a masculine noun and **la tua** with a feminine one.\n\nThe answer starts with **Il mio** or **La mia** (my): **Il mio indirizzo è via Saragozza 31.** For nationality the usual answer is simply **Sono** + the adjective: **Sono italiana.**\n\nHere you learn **tuo** and **mio** only inside these questions and answers; Unit 6 gives all the forms.",
          examples: [
            ["Quanti anni hai, Marco? - Ho ventiquattro anni.", "How old are you, Marco? - I'm twenty-four."],
            ["Qual è la tua e-mail, Sara?", "What is your e-mail, Sara?"],
            ["Tom ha venticinque anni.", "Tom is twenty-five."],
            ["Quanti anni hai, Pablo? - Ho ventiquattro anni.", "How old are you, Pablo? - I'm twenty-four."]
          ]
        },
        {
          h: "Question words; from tu to Lei",
          table: [
            ["chi", "who", "Chi è il professore?"],
            ["che cosa", "what", "Che cosa studi?"],
            ["come", "how", "Come si scrive?"],
            ["dove", "where", "Dove abiti?"],
            ["di dove", "where from", "Di dove sei?"],
            ["quando", "when", "Quando lavori?"],
            ["perché", "why", "Perché studi italiano?"],
            ["quale / quali", "which, what", "Qual è il tuo indirizzo?"],
            ["quanto", "how much, how many", "Quanti anni hai?"]
          ],
          tcols: "iei",
          body: "Learn the nine question words as a set: **chi** (who), **che cosa** (what), **come** (how), **dove** (where), **di dove** (where from), **quando** (when), **perché** (why), **quale** (which, what) and **quanto** (how much, how many). The question word comes first: **Dove abita Giulia?**\n\n**Quale** becomes **qual** before **è**, with no apostrophe: **Qual è il tuo indirizzo?** Its plural is **quali**: **Quali lingue parli?** When **quanto** means how many, it agrees with the noun: **Quanti anni hai?**\n\n**Perché** also means because: **Perché studi italiano? - Perché abito a Bologna.** There is more on this in Unit 10.\n\nTo turn a tu question into a Lei question, put the verb in the lui/lei form and change **tuo** to **Suo** (and **tua** to **Sua**): **Dove abiti?** becomes **Dove abita?**, and **Qual è il tuo cognome?** becomes **Qual è il Suo cognome?** Use Lei at a desk or a counter and with people you don't know.",
          examples: [
            ["Dove lavori? - Dove lavora, signora?", "Where do you work? - Where do you work, madam?"],
            ["Buongiorno, qual è il Suo numero di cellulare?", "Good morning, what is your mobile number?"],
            ["Chi è la persona sul passaporto?", "Who is the person on the passport?"],
            ["Perché impari l'italiano, Tom? - Perché lavoro in Italia.", "Why are you learning Italian, Tom? - Because I work in Italy."]
          ]
        }
      ],
      phrases: [
        ["Qual è il Suo cognome, scusi?", "Excuse me, what is your surname?"],
        ["Come si scrive il Suo nome?", "How do you spell your name?"],
        ["La tua e-mail è sul biglietto da visita?", "Is your e-mail on the business card?"],
        ["Hai un biglietto da visita?", "Do you have a business card?"],
        ["Il telefono fisso è in ufficio.", "The landline is in the office."],
        ["Il biglietto da visita è nell'agenda.", "The business card is in the diary."],
        ["Il numero è sbagliato.", "The number is wrong."],
        ["Il CAP è giusto?", "Is the postcode right?"],
        ["Qual è il numero civico?", "What is the house number?"],
        ["Il trattino o il punto?", "The hyphen or the dot?"],
        ["Che cosa significa la parola firma?", "What does the word firma mean?"],
        ["Compilo il modulo a penna.", "I fill in the form in pen."],
        ["Hai una gomma e una matita?", "Do you have a rubber and a pencil?"],
        ["Il dizionario è nello zaino.", "The dictionary is in the rucksack."],
        ["Che cosa c'è nell'astuccio?", "What is in the pencil case?"],
        ["Ho una domanda, professore.", "I have a question, professor."],
        ["La domanda è sulla lavagna.", "The question is on the board."],
        ["Quanto costa il quaderno?", "How much is the exercise book?"],
        ["Avete un dizionario di italiano?", "Do you have an Italian dictionary?"],
        ["Di che paese sei?", "What country are you from?"]
      ],
      dialogue: {
        title: "Il modulo della biblioteca",
        setting: "At a table in the Biblioteca comunale, Giulia helps Emma with the application form.",
        cast: { Giulia: "f", Emma: "f" },
        lines: [
          ["Emma", "Giulia, hai una penna? Ho una matita e un quaderno, ma non ho una penna.", "Giulia, do you have a pen? I have a pencil and an exercise book, but I don't have a pen."],
          ["Giulia", "Sì, ecco una penna. Il cognome: come si scrive Walker?", "Yes, here's a pen. The surname: how do you spell Walker?"],
          ["Emma", "W, A, L, K, E, R.", "W, A, L, K, E, R."],
          ["Giulia", "Giusto. Nazionalità: di dove sei?", "Right. Nationality: where are you from?"],
          ["Emma", "Sono inglese, di Londra.", "I'm English, from London."],
          ["Giulia", "Professione: che lavoro fai?", "Profession: what job do you do?"],
          ["Emma", "Sono insegnante, ma in Italia non lavoro. Che cosa significa stato civile?", "I'm a teacher, but in Italy I don't work. What does stato civile mean?"],
          ["Giulia", "Sei sposata o no?", "Are you married or not?"],
          ["Emma", "Sì, sono sposata. E qui c'è la data di nascita.", "Yes, I'm married. And here there's the date of birth."],
          ["Giulia", "Quanti anni hai, Emma?", "How old are you, Emma?"],
          ["Emma", "Ho trentun anni. E tu?", "I'm thirty-one. And you?"],
          ["Giulia", "Io ho ventotto anni.", "I'm twenty-eight."]
        ],
        questions: [
          { q: "What doesn't Emma have?", options: ["An exercise book", "A pen", "A pencil"], a: 1 },
          { q: "How is Emma's surname spelt?", options: ["W, A, L, L, E, R", "W, A, L, K, E, R", "W, A, L, T, E, R"], a: 1 },
          { q: "What nationality is Emma?", options: ["English", "American", "Italian"], a: 0 },
          { q: "What is Emma's job?", options: ["A teacher", "A secretary", "A waitress"], a: 0 },
          { q: "Does Emma work in Italy?", options: ["Yes, at a school", "No, she doesn't", "Yes, in an office"], a: 1 },
          { q: "What does Emma not understand on the form?", options: ["Nazionalità", "Stato civile", "Data di nascita"], a: 1 }
        ],
        order: [[0, 4]]
      },
      drills: [
        { q: "Emma, ___ una gomma?", a: "hai", options: ["ha", "hai", "avete"], en: "Emma, do you have a rubber? (informal)", g: 0, base: "avere", typed: true },
        {
          q: "Giulia ___ il cellulare nello zaino.",
          a: "ha",
          options: ["hai", "ha", "hanno"],
          en: "Giulia has her mobile in her rucksack.",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Noi ___ un modulo per l'iscrizione.",
          a: "abbiamo",
          options: ["avete", "abbiamo", "hanno"],
          en: "We have an enrolment form.",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Tom e Pablo, ___ un foglio, per favore?",
          a: "avete",
          options: ["hanno", "abbiamo", "avete"],
          en: "Tom and Pablo, do you (plural) have a sheet of paper, please?",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Pablo e Ana ___ la cittadinanza spagnola.",
          a: "hanno",
          options: ["avete", "hanno", "ha"],
          en: "Pablo and Ana have Spanish citizenship.",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Signora, ___ un documento, per favore?",
          a: "ha",
          options: ["ha", "hai", "ho"],
          en: "Madam, do you have an ID, please? (formal)",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Non ___ il telefono fisso, ma ho il cellulare.",
          a: "ho",
          options: ["hanno", "ho", "ha"],
          en: "I don't have a landline, but I have a mobile.",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Io e Giulia ___ due penne e una matita.",
          a: "abbiamo",
          options: ["abbiamo", "avete", "hanno"],
          en: "Giulia and I have two pens and a pencil.",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Emma e Daniel non ___ il telefono fisso.",
          a: "hanno",
          options: ["hanno", "ha", "abbiamo"],
          en: "Emma and Daniel don't have a landline.",
          g: 0,
          base: "avere",
          typed: true
        },
        { q: "Giulia abita ___ Bologna.", a: "a", options: ["ho", "a", "ha"], en: "Giulia lives in Bologna.", g: 0 },
        {
          q: "Marco e Sara ___ un dizionario di inglese.",
          a: "hanno",
          options: ["anno", "ha", "hanno"],
          en: "Marco and Sara have an English dictionary.",
          g: 0,
          base: "avere",
          typed: true
        },
        { q: "Il cognome è Fabbri ___ Fabri?", a: "o", options: ["a", "o", "ho"], en: "Is the surname Fabbri or Fabri?", g: 0 },
        { q: "Emma scrive un'e-mail ___ Giulia.", a: "a", options: ["hanno", "ha", "a"], en: "Emma writes an e-mail to Giulia.", g: 0 },
        { q: "Ho ventidue ___.", a: "anni", options: ["anno", "hanno", "anni"], en: "I'm twenty-two.", g: 1 },
        { q: "___ anni ha il professore?", a: "Quanti", options: ["Quante", "Quanto", "Quanti"], en: "How old is the teacher?", g: 1 },
        {
          q: "Qual è la tua nazionalità? - ___ americano.",
          a: "Sono",
          options: ["È", "Sono", "Ho"],
          en: "What is your nationality? - I'm American. (informal)",
          g: 1,
          base: "essere",
          typed: true
        },
        {
          q: "Qual è la tua data di nascita? - La ___ data di nascita è 15/06/1997.",
          a: "mia",
          options: ["tua", "mio", "mia"],
          en: "What is your date of birth? - My date of birth is 15/06/1997. (informal)",
          g: 1
        },
        { q: "Quanti anni ___ Pablo e Ana?", a: "hanno", options: ["avete", "hanno", "ha"], en: "How old are Pablo and Ana?", g: 1, base: "avere", typed: true },
        { q: "Signora, quanti anni ___?", a: "ha", options: ["ha", "hai", "è"], en: "Madam, how old are you? (formal)", g: 1, base: "avere", typed: true },
        {
          q: "Emma è inglese e ___ trentun anni.",
          a: "ha",
          options: ["hanno", "è", "ha"],
          en: "Emma is English and she is thirty-one.",
          g: 1,
          base: "avere",
          typed: true
        },
        { q: "___ è la signora alla lavagna? - È Sara.", a: "Chi", options: ["Come", "Quando", "Chi"], en: "Who is the lady at the board? - She's Sara.", g: 2 },
        {
          q: "___ c'è nello zaino? - Un dizionario e un quaderno.",
          a: "Che cosa",
          options: ["Che cosa", "Dove", "Chi"],
          en: "What is in the rucksack? - A dictionary and an exercise book.",
          g: 2
        },
        {
          q: "___ si scrive il tuo cognome? - E, S, P, O, S, I, T, O.",
          a: "Come",
          options: ["Quanto", "Dove", "Come"],
          en: "How do you spell your surname? - E, S, P, O, S, I, T, O. (informal)",
          g: 2
        },
        { q: "___ abiti, Marco? - In via Irnerio.", a: "Dove", options: ["Quando", "Dove", "Chi"], en: "Where do you live, Marco? - In via Irnerio. (informal)", g: 2 },
        {
          q: "___ sei, Ana? - Sono spagnola, di Madrid.",
          a: "Di dove",
          options: ["Di dove", "Dove", "Come"],
          en: "Where are you from, Ana? - I'm Spanish, from Madrid. (informal)",
          g: 2
        },
        {
          q: "___ compili il modulo? - Subito.",
          a: "Quando",
          options: ["Quando", "Chi", "Quanto"],
          en: "When are you filling in the form? - Straight away. (informal)",
          g: 2
        },
        {
          q: "___ cerchi un dizionario? - Perché ho un esame di italiano.",
          a: "Perché",
          options: ["Quando", "Perché", "Chi"],
          en: "Why are you looking for a dictionary? - Because I have an Italian exam. (informal)",
          g: 2
        },
        { q: "___ è il CAP di via dei Mille? - 40121.", a: "Qual", options: ["Qual", "Chi", "Quali"], en: "What is the postcode of via dei Mille? - 40121.", g: 2 },
        {
          q: "___ documenti hai? - Il passaporto e la carta d'identità.",
          a: "Quali",
          options: ["Chi", "Quale", "Quali"],
          en: "Which documents do you have? - My passport and my identity card. (informal)",
          g: 2
        },
        { q: "___ costa il dizionario? - Venti euro.", a: "Quanto", options: ["Quanto", "Quanti", "Come"], en: "How much is the dictionary? - Twenty euros.", g: 2 },
        {
          q: "___ penne hai nell'astuccio? - Tre.",
          a: "Quante",
          options: ["Quante", "Quanti", "Quanto"],
          en: "How many pens do you have in your pencil case? - Three. (informal)",
          g: 2
        },
        { q: "Qual è la ___ e-mail, signor Bianchi?", a: "Sua", options: ["Suo", "Sua", "tua"], en: "What is your e-mail, Mr Bianchi? (formal)", g: 2 },
        {
          q: "Che cosa ___, signora? - Studio tedesco.",
          a: "studia",
          options: ["studi", "studiano", "studia"],
          en: "What are you studying, madam? - I'm studying German. (formal)",
          g: 2,
          base: "studiare",
          typed: true
        },
        {
          q: "Di dove ___, signor García? - Sono spagnolo.",
          a: "è",
          options: ["siete", "è", "sei"],
          en: "Where are you from, Mr García? - I'm Spanish. (formal)",
          g: 2,
          base: "essere",
          typed: true
        },
        { q: "Qual è il ___ indirizzo, Sara?", a: "tuo", options: ["tua", "tuo", "mia"], en: "What is your address, Sara? (informal)", g: 1 },
        { q: "Qual è la ___ nazionalità, Tom?", a: "tua", options: ["tua", "mia", "tuo"], en: "What is your nationality, Tom? (informal)", g: 1 },
        {
          q: "Qual è il tuo cognome? - Il ___ cognome è Fabbri.",
          a: "mio",
          options: ["mio", "tuo", "mia"],
          en: "What is your surname? - My surname is Fabbri. (informal)",
          g: 1
        },
        { q: "Io ___ quarantun anni.", a: "ho", options: ["ho", "hai", "sono"], en: "I'm forty-one.", g: 1, base: "avere", typed: true },
        { q: "Quanti anni ___, Giulia?", a: "hai", options: ["sei", "avete", "hai"], en: "How old are you, Giulia? (informal)", g: 1, base: "avere", typed: true },
        {
          q: "Qual è il tuo ___? - Via Saragozza 31.",
          a: "indirizzo",
          options: ["nome", "cognome", "indirizzo"],
          en: "What is your address? - Via Saragozza 31. (informal)",
          g: 1
        },
        { q: "Qual è ___ tua data di nascita?", a: "la", options: ["il", "lo", "la"], en: "What is your date of birth? (informal)", g: 1 }
      ],
      pratica: {
        title: "La tessera della biblioteca",
        setting: "At the desk of the Biblioteca comunale, Emma asks for a library card.",
        cast: { Bibliotecario: "m", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Emma", "Buongiorno, vorrei fare la tessera della biblioteca.", "Good morning, I'd like to get a library card."],
          ["Bibliotecario", "Certo. Qual è il Suo cognome?", "Of course. What is your surname?"],
          ["Emma", "Walker. Si scrive W, A, L, K, E, R.", "Walker. It's spelt W, A, L, K, E, R."],
          ["Bibliotecario", "Grazie. E il Suo indirizzo?", "Thank you. And your address?"],
          ["Emma", "Abito in via Marconi 24, a Bologna.", "I live at via Marconi 24, in Bologna."],
          ["Bibliotecario", "Il numero di telefono e l'e-mail, per favore?", "Your telephone number and e-mail, please?"],
          [
            "Emma",
            "Tre tre tre, cinque cinque cinque, zero uno quattro sette. L'e-mail è emma punto walker, chiocciola, example punto com.",
            "Three three three, five five five, zero one four seven. The e-mail is emma dot walker, at, example dot com."
          ],
          ["Bibliotecario", "Benissimo. Ha un documento?", "Very good. Do you have an ID?"],
          ["Emma", "Sì, ecco il passaporto.", "Yes, here's my passport."],
          ["Bibliotecario", "Grazie. Ecco il passaporto e la Sua tessera.", "Thank you. Here's the passport and your card."]
        ],
        phrases: [
          ["Asking to enrol", "Vorrei fare l'iscrizione, per favore.", "I'd like to enrol, please."],
          ["Asking for a piece of data with Lei", "Qual è il Suo indirizzo, per favore?", "What is your address, please?"],
          ["Spelling a surname", "Si scrive B, I, A, N, C, H, I.", "It's spelt B, I, A, N, C, H, I."],
          ["Saying a phone number", "Tre tre tre, cinque cinque cinque, zero uno, quarantasette.", "Three three three, five five five, zero one, forty-seven."],
          ["Saying an e-mail address", "Giulia punto esposito, chiocciola, example punto com.", "Giulia dot esposito, at, example dot com."],
          ["Asking someone to repeat", "Scusi, può ripetere, per favore?", "Excuse me, can you repeat that, please?"],
          ["Asking where to sign", "Scusi, la firma è qui?", "Excuse me, does the signature go here?"],
          ["Handing over a document", "Ecco la mia carta d'identità.", "Here is my identity card."]
        ],
        tf: [
          ["Emma è in biblioteca per la tessera.", true, "Emma is at the library for the card.", 0],
          ["Emma abita a Londra.", false, "Emma lives in London.", 4],
          ["Il cognome di Emma si scrive W, A, L, K, E, R.", true, "Emma's surname is spelt W, A, L, K, E, R.", 2],
          ["Il numero civico di Emma è 42.", false, "Emma's house number is 42.", 4],
          ["Nell'e-mail di Emma c'è una chiocciola.", true, "In Emma's e-mail address there is an at sign.", 6],
          ["Emma non ha un indirizzo e-mail.", false, "Emma doesn't have an e-mail address.", 6],
          ["Il bibliotecario domanda il cognome di Emma.", true, "The librarian asks for Emma's surname.", 1],
          ["Emma è in biblioteca per un dizionario.", false, "Emma is at the library for a dictionary.", 0]
        ],
        order: [[5, 9]]
      },
      realia: [
        {
          type: "form",
          title: "Biblioteca comunale: modulo di iscrizione",
          source: "Mi chiamo Emma Walker: Walker è il cognome. La mia data di nascita è 12/03/1995 e il mio luogo di nascita è Londra. Sono inglese. Abito in via Marconi 24, 40122 Bologna. Il mio cellulare è 333 555 0147 e la mia e-mail è emma.walker@example.com.",
          en: "Municipal library: enrolment form. My name is Emma Walker: Walker is the surname. My date of birth is 12/03/1995 and my place of birth is London. I am English. I live at via Marconi 24, 40122 Bologna. My mobile is 333 555 0147 and my e-mail is emma.walker@example.com.",
          tf: [
            ["Il cognome è Walker.", true, "The surname is Walker.", "Walker è il cognome"],
            ["Il nome è Walker e il cognome è Emma.", false, "The first name is Walker and the surname is Emma.", "Mi chiamo Emma Walker: Walker è il cognome"],
            ["Il luogo di nascita di Emma è Londra.", true, "Emma's place of birth is London.", "il mio luogo di nascita è Londra"],
            ["Emma è americana.", false, "Emma is American.", "Sono inglese. Abito in via Marconi"],
            ["La data di nascita di Emma è 12/03/1995.", true, "Emma's date of birth is 12/03/1995.", "La mia data di nascita è 12/03/1995"],
            ["Emma abita a Londra.", false, "Emma lives in London.", "Abito in via Marconi 24, 40122 Bologna"],
            ["Il numero civico di Emma è 24.", true, "Emma's house number is 24.", "in via Marconi 24"],
            ["Il CAP di Emma è 40121.", false, "Emma's postcode is 40121.", "via Marconi 24, 40122 Bologna"]
          ]
        },
        {
          type: "card",
          title: "Carta d'identità",
          rows: [["Cognome", "Esposito"], ["Nome", "Giulia"], ["Data di nascita", "15/06/1997"], ["Luogo di nascita", "Napoli"], ["Cittadinanza", "italiana"], ["Residenza", "Bologna, via Saragozza 31"], ["Stato civile", "nubile"]],
          en: "Identity card\nSurname: Esposito\nFirst name: Giulia\nDate of birth: 15/06/1997\nPlace of birth: Naples\nCitizenship: Italian\nResidence: Bologna, via Saragozza 31\nMarital status: single",
          tf: [
            ["Il luogo di nascita di Giulia è Napoli.", true, "Giulia's place of birth is Naples.", "Luogo di nascita Napoli"],
            ["Giulia abita a Napoli.", false, "Giulia lives in Naples.", "Residenza Bologna, via Saragozza 31"],
            ["Giulia abita in via Saragozza.", true, "Giulia lives in via Saragozza.", "Bologna, via Saragozza 31"],
            ["Il numero civico di Giulia è 13.", false, "Giulia's house number is 13.", "via Saragozza 31"],
            ["La data di nascita di Giulia è 15/06/1997.", true, "Giulia's date of birth is 15/06/1997.", "Data di nascita 15/06/1997"],
            ["La data di nascita di Giulia è 12/03/1995.", false, "Giulia's date of birth is 12/03/1995.", "Data di nascita 15/06/1997"],
            ["Sulla carta d'identità c'è lo stato civile.", true, "The marital status is on the identity card.", "Stato civile nubile"],
            ["Giulia è sposata.", false, "Giulia is married.", "Stato civile nubile"]
          ]
        }
      ],
      reading: {
        title: "Telefono e indirizzi",
        text: "Scuola di lingue Due Torri\nIndirizzo: via dei Mille 12, 40121 Bologna\nTelefono: 051 555 0130\n\nSiamo una scuola di lingue a Bologna: italiano per stranieri e lingue straniere per italiani.\n\nSegreteria: segreteria@example.com, per l'iscrizione e per i prezzi.\nDomande sui corsi: corsi@example.com.\nDirettore dei corsi: Paolo Bianchi, bianchi@example.com.\n\nPer l'iscrizione: il modulo, un documento e una foto, per e-mail a segreteria@example.com.\nIl modulo è sul sito web della scuola.",
        en: "Due Torri Language School\nAddress: via dei Mille 12, 40121 Bologna\nTelephone: 051 555 0130\n\nWe are a language school in Bologna: Italian for foreigners and foreign languages for Italians.\n\nSecretary's office: segreteria@example.com, for enrolment and for prices.\nQuestions about the courses: corsi@example.com.\nDirector of the courses: Paolo Bianchi, bianchi@example.com.\n\nFor enrolment: the form, a document and a photo, by e-mail to segreteria@example.com.\nThe form is on the school's website.",
        questions: [
          { q: "In which city is the school?", options: ["In Naples", "In Milan", "In Bologna"], a: 2 },
          { q: "What is the school's street address?", options: ["Via dei Mille 12", "Via Irnerio 15", "Via Marconi 24"], a: 0 },
          { q: "Who are the school's courses for?", options: ["Foreigners and Italians", "Only foreigners", "Only Italians"], a: 0 },
          { q: "Which e-mail address is for prices?", options: ["bianchi@example.com", "segreteria@example.com", "corsi@example.com"], a: 1 },
          { q: "Where do you write with questions about the courses?", options: ["bianchi@example.com", "segreteria@example.com", "corsi@example.com"], a: 2 },
          { q: "Who is Paolo Bianchi?", options: ["The director of the courses", "A student", "The secretary"], a: 0 }
        ],
        tf: [
          ["Il CAP della scuola è 40121.", true, "The school's postcode is 40121.", "via dei Mille 12, 40121 Bologna"],
          ["L'indirizzo della scuola è via Marconi 24.", false, "The school's address is via Marconi 24.", "Indirizzo: via dei Mille 12"],
          ["La scuola ha corsi di italiano per stranieri.", true, "The school has Italian courses for foreigners.", "italiano per stranieri"],
          ["Per i prezzi c'è l'e-mail corsi@example.com.", false, "For prices there is the e-mail corsi@example.com.", "segreteria@example.com, per l'iscrizione e per i prezzi"],
          ["Il direttore dei corsi è Paolo Bianchi.", true, "The director of the courses is Paolo Bianchi.", "Direttore dei corsi: Paolo Bianchi"],
          ["La scuola non ha un numero di telefono.", false, "The school doesn't have a telephone number.", "Telefono: 051 555 0130"],
          ["Il modulo per l'iscrizione è sul sito web.", true, "The enrolment form is on the website.", "Il modulo è sul sito web della scuola"],
          ["Per le domande sui corsi c'è l'e-mail bianchi@example.com.", false, "For questions about the courses there is the e-mail bianchi@example.com.", "Domande sui corsi: corsi@example.com"]
        ]
      },
      writing: {
        prompt: "Describe yourself for the 'about me' box of a form: your name, age, nationality, job, where you live and the languages you speak.",
        words: [20, 40],
        model: "Mi chiamo Tom Harris e ho venticinque anni. Sono americano, di Boston. Lavoro in un bar e studio italiano. Abito a Bologna, in via Irnerio 15. Parlo inglese, un po' di italiano e un po' di francese."
      },
      writing2: { kind: "form", realia: 0, prompt: "Fill in the library's enrolment form with your own data." },
      speaking: {
        prompt: "Answer the examiner's personal questions.",
        points: ["your name, and spell your surname", "your age", "your nationality", "where you live", "your job", "your telephone number"],
        model: "Mi chiamo Giulia Esposito. Esposito si scrive E, S, P, O, S, I, T, O. Ho ventotto anni e sono italiana, di Napoli. Abito a Bologna, in via Saragozza 31. Sono impiegata in un ufficio. Il mio cellulare è 339 555 0173."
      },
      roleplay: {
        scenario: "You enrol at a sports club. The employee at the desk fills in your form: answer each question and spell what you are asked to spell.",
        role: "an employee at the desk of a sports club who fills in the learner's form, asks for each piece of data with Lei (surname, first name, age, nationality, address, telephone, e-mail) and asks the learner to spell twice (the surname and the e-mail address)",
        starter: "Buongiorno! Per l'iscrizione, qual è il Suo cognome?"
      },
      culture: "Italian forms put the surname (cognome) before the first name (nome), and Italians often say their surname first at a desk. Almost every form also asks for the codice fiscale, a personal tax code of sixteen letters and digits made from your name, date and place of birth; foreigners who live in Italy get one too. A signature (firma) closes every form.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Quanti anni hai?", "Ho ventisei anni."],
            ["Di dove sei?", "Sono portoghese, di Lisbona."],
            ["Dove abiti?", "In via Saragozza 31."],
            ["Che lavoro fai?", "Sono cameriere."],
            ["Come si scrive il tuo cognome?", "F, A, B, B, R, I."]
          ]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Il professore è", "alla lavagna."], ["Nell'indirizzo e-mail c'è", "una chiocciola."], ["Emma compila", "il modulo per la tessera."], ["Quanti anni", "ha Giulia?"], ["Qual è il Suo", "numero di cellulare?"]]
        },
        {
          t: "sort",
          ask: "Which article goes with each noun: il or la?",
          bins: ["il", "la"],
          items: [["cognome", 0], ["penna", 1], ["quaderno", 0], ["matita", 1], ["passaporto", 0], ["firma", 1], ["modulo", 0], ["tessera", 1]]
        },
        {
          t: "sort",
          ask: "Is the question with tu (informal) or with Lei (formal)?",
          bins: ["tu", "Lei"],
          items: [
            ["Quanti anni hai?", 0],
            ["Dove abita, signora?", 1],
            ["Qual è il tuo cognome?", 0],
            ["Qual è la Sua e-mail?", 1],
            ["Di dove sei?", 0],
            ["Ha un documento, signore?", 1],
            ["Hai un documento?", 0],
            ["Come si scrive il Suo nome?", 1]
          ]
        },
        {
          t: "passage",
          title: "Il modulo di Tom",
          text: "Tom ___ venticinque anni. ___ americano, di Boston. Abita a Bologna, in via Irnerio 15, e ___ un passaporto americano. Tom compila il modulo per l'iscrizione. Il cognome ___ scrive H, A, R, R, I, S.",
          gaps: [
            { a: "ha", options: ["ha", "è", "hai"] },
            { a: "È", options: ["È", "Ha", "Sono"] },
            { a: "ha", base: "avere" },
            { a: "si", options: ["si", "è", "ha"] }
          ],
          en: "Tom is twenty-five. He is American, from Boston. He lives in Bologna, at via Irnerio 15, and he has an American passport. Tom fills in the enrolment form. The surname is spelt H, A, R, R, I, S."
        },
        { t: "transform", how: "formal", from: "Qual è il tuo cognome?", a: "Qual è il Suo cognome?", en: "What is your surname? (formal)" },
        { t: "transform", how: "formal", from: "Hai un documento?", a: "Ha un documento?", en: "Do you have an ID? (formal)", also: ["Lei ha un documento?"] },
        {
          t: "transform",
          how: "negative",
          from: "Ho il telefono fisso.",
          a: "Non ho il telefono fisso.",
          en: "I don't have a landline.",
          also: ["Io non ho il telefono fisso."]
        },
        {
          t: "transform",
          how: "singular",
          from: "Noi abbiamo una tessera della biblioteca.",
          a: "Io ho una tessera della biblioteca.",
          also: ["Ho una tessera della biblioteca."],
          en: "I have a library card."
        },
        {
          t: "transform",
          how: "formal",
          from: "Qual è la tua e-mail?",
          a: "Qual è la Sua e-mail?",
          en: "What is your e-mail? (formal)",
          also: ["Qual è la sua email?"]
        },
        { t: "transform", how: "plural", from: "Hai una penna?", a: "Avete una penna?", en: "Do you (plural) have a pen?", also: ["Voi avete una penna?"] }
      ]
    },
    {
      id: "a1-06",
      title: "Questa è la mia famiglia",
      subtitle: "Family, looks and character",
      goals: ["Name the people in your family", "Say whose something or someone is", "Say how old relatives are and whether they are married", "Describe what a person looks like", "Say what a person is like"],
      fields: [
        { en: "family", from: 0, to: 27 },
        { en: "looks", from: 28, to: 44 },
        { en: "character", from: 45, to: 51 }
      ],
      vocab: [
        ["la famiglia", "family", "La mia famiglia è grande.", "My family is big."],
        ["il padre", "father", "Mio padre è italiano.", "My father is Italian."],
        ["la madre", "mother", "Mia madre si chiama Anna.", "My mother's name is Anna."],
        ["i genitori", "parents", "I miei genitori sono di Roma.", "My parents are from Rome."],
        ["il fratello", "brother", "Ho un fratello.", "I have a brother."],
        ["la sorella", "sister", "Ho due sorelle.", "I have two sisters."],
        ["il figlio", "son", "Mio figlio ha sei anni.", "My son is six years old."],
        ["la figlia", "daughter", "Mia figlia si chiama Sara.", "My daughter's name is Sara."],
        ["il marito", "husband", "Mio marito è inglese.", "My husband is English."],
        ["la moglie", "wife", "Mia moglie è francese.", "My wife is French."],
        ["il nonno", "grandfather", "Mio nonno ha settantadue anni.", "My grandfather is seventy-two."],
        ["la nonna", "grandmother", "Mia nonna è di Napoli.", "My grandmother is from Naples."],
        ["lo zio", "uncle", "Mio zio ha un bar.", "My uncle has a café."],
        ["la zia", "aunt", "Mia zia è americana.", "My aunt is American."],
        ["il ragazzo", "boy; boyfriend", "Il ragazzo di Sara è spagnolo.", "Sara's boyfriend is Spanish."],
        ["il cane", "dog", "Abbiamo un cane.", "We have a dog."],
        ["il gatto", "cat", "Ho due gatti.", "I have two cats."],
        ["il papà", "dad", "Il mio papà fa il cuoco.", "My dad is a cook."],
        ["la mamma", "mum", "La mamma di Marco è di Milano.", "Marco's mum is from Milan."],
        ["il nipote", "nephew, grandson", "Mio nipote ha cinque anni.", "My nephew is five years old."],
        ["il cugino", "cousin", "Mio cugino studia a Bologna.", "My cousin studies in Bologna."],
        ["i parenti", "relatives", "I miei parenti abitano in Spagna.", "My relatives live in Spain."],
        ["l'animale", "animal", "Mia nonna non ha animali.", "My grandmother has no animals."],
        ["il bambino", "child", "Il bambino di Paola ha due anni.", "Paola's child is two years old."],
        ["il cognato", "brother-in-law", "Mio cognato è ingegnere.", "My brother-in-law is an engineer."],
        ["il suocero", "father-in-law", "Mio suocero è molto simpatico.", "My father-in-law is very nice."],
        ["il fidanzato", "boyfriend, fiancé", "Il fidanzato di Elena è tedesco.", "Elena's boyfriend is German."],
        ["il gemello", "twin", "Franco e Roberto sono gemelli.", "Franco and Roberto are twins."],
        ["bianco", "white", "Mio nonno ha i capelli bianchi.", "My grandfather has white hair."],
        ["nero", "black", "Il cane di Carla è nero.", "Carla's dog is black."],
        ["i capelli", "hair", "Emma ha i capelli corti e castani.", "Emma has short brown hair."],
        ["gli occhiali", "glasses", "Giulia ha gli occhiali.", "Giulia wears glasses."],
        ["alto", "tall", "Marco è molto alto.", "Marco is very tall."],
        ["giovane", "young", "Sara è giovane: ha ventisei anni.", "Sara is young: she is twenty-six."],
        ["anziano", "elderly", "La nonna di Giulia è anziana: ha novantadue anni.", "Giulia's grandmother is elderly: she is ninety-two."],
        ["biondo", "blond, fair", "Federica ha i capelli lunghi e biondi.", "Federica has long fair hair."],
        ["basso", "short (of height)", "Luigi non è alto: è basso.", "Luigi isn't tall: he's short."],
        ["castano", "brown (of hair)", "Laura ha i capelli castani.", "Laura has brown hair."],
        ["magro", "thin", "Marco è alto e magro.", "Marco is tall and thin."],
        ["moro", "dark (of hair)", "Giulia ha i capelli lunghi e mori.", "Giulia has long dark hair."],
        ["robusto", "sturdy, stocky", "Mio zio è basso e robusto.", "My uncle is short and stocky."],
        ["lungo", "long", "Mia sorella ha i capelli molto lunghi.", "My sister has very long hair."],
        ["corto", "short (of length)", "Tom ha i capelli corti.", "Tom has short hair."],
        ["la barba", "beard", "Mio padre ha la barba.", "My father has a beard."],
        ["riccio", "curly", "Chiara ha i capelli ricci.", "Chiara has curly hair."],
        ["timido", "shy", "Roberto è un ragazzo timido.", "Roberto is a shy boy."],
        ["simpatico", "nice, friendly", "Il professore è simpatico.", "The teacher is nice."],
        ["socievole", "sociable", "Ana è una ragazza socievole.", "Ana is a sociable girl."],
        ["antipatico", "unpleasant", "Il cameriere è antipatico.", "The waiter is unpleasant."],
        ["felice", "happy", "Elena è molto felice a Bologna.", "Elena is very happy in Bologna."],
        ["allegro", "cheerful", "I bambini di Luigi sono allegri.", "Luigi's children are cheerful."],
        ["gentile", "kind", "La segretaria della scuola è molto gentile.", "The school secretary is very kind."]
      ],
      grammar: [
        {
          h: "My, your, his, her: possessives",
          table: [
            ["il mio / la mia", "i miei / le mie", "my"],
            ["il tuo / la tua", "i tuoi / le tue", "your"],
            ["il suo / la sua", "i suoi / le sue", "his / her"],
            ["il nostro / la nostra", "i nostri / le nostre", "our"],
            ["il vostro / la vostra", "i vostri / le vostre", "your (plural)"],
            ["il loro / la loro", "i loro / le loro", "their"]
          ],
          tcols: "iie",
          body: "A possessive agrees with the *thing owned*, not with the owner. **Il mio zaino** is *my rucksack* whether a man or a woman says it; **la mia penna** is *my pen*, because **penna** is feminine. In the plural: **i miei amici**, **le mie amiche**.\n\nNormally the possessive comes together with the article: **il mio quaderno**, **la nostra classe**, **i vostri amici**.\n\n**Suo** means both *his* and *her*: **il suo cane** is his dog or her dog, and the situation tells you which. **Loro** (their) never changes its ending: **il loro gatto**, **la loro casa**, **i loro amici**.\n\nThere are six persons: **mio**, **tuo**, **suo**, **nostro**, **vostro**, **loro**. Written with a capital letter, **il Suo** / **la Sua** is the formal *your* you met in a1-05: **Qual è il Suo cognome?**",
          examples: [
            ["Il mio zaino è piccolo.", "My rucksack is small."],
            ["Sara cerca il suo quaderno.", "Sara is looking for her notebook."],
            ["Le mie amiche sono spagnole.", "My friends are Spanish."],
            ["Il vostro cane è molto bello!", "Your dog is very beautiful!"]
          ]
        },
        {
          h: "Possessives with family words",
          table: [
            ["mio padre", "i miei genitori", "my father / my parents"],
            ["mia sorella", "le mie sorelle", "my sister / my sisters"],
            ["tuo fratello", "i tuoi fratelli", "your brother / your brothers"],
            ["sua madre", "i suoi nonni", "his or her mother / his or her grandparents"],
            ["nostro zio", "i nostri zii", "our uncle / our uncles"],
            ["il loro padre", "i loro figli", "their father / their children"]
          ],
          tcols: "iie",
          body: "With a *single* family member, drop the article: **mio padre**, **mia sorella**, **tuo zio**, **sua madre**.\n\nWith more than one, the article comes back: **i miei fratelli**, **le mie sorelle**, **i suoi nonni**. **Loro** always keeps it, even with one person: **il loro padre**, **la loro figlia**. On its own, **i miei** can mean *my parents*.\n\nThe article also stays with **ragazzo** / **ragazza** and **fidanzato** / **fidanzata**: **il mio ragazzo**, never **mio ragazzo**. It usually stays when the family word is changed by an adjective or a suffix (**la mia sorella piccola**, **la mia sorellina**), and in speech with **mamma** and **papà** (**la mia mamma**).",
          examples: [
            ["Mio fratello lavora a Milano.", "My brother works in Milan."],
            ["I miei fratelli lavorano a Milano.", "My brothers work in Milan."],
            ["Dove abitano i tuoi genitori?", "Where do your parents live?"],
            ["Il loro figlio studia a Bologna.", "Their son studies in Bologna."]
          ]
        },
        {
          h: "Describing people",
          table: [
            ["alto", "alti", "tall (m.)"],
            ["alta", "alte", "tall (f.)"],
            ["simpatico", "simpatici", "nice (m.)"],
            ["simpatica", "simpatiche", "nice (f.)"],
            ["tedesco", "tedeschi", "German (m.)"],
            ["tedesca", "tedesche", "German (f.)"],
            ["giovane", "giovani", "young"]
          ],
          tcols: "iie",
          pairs: "plural",
          body: "To describe build and character, use **essere** + adjective: **Marco è alto**, **Sara è simpatica**. To describe hair, use **avere** + **i capelli** + adjective: **Tom ha i capelli corti**.\n\nAdjectives in **-co** need care. The feminine is regular, and its plural always ends in **-che**: **simpatica**, **simpatiche**; **tedesca**, **tedesche**. The masculine plural ends in **-ci** for some words and **-chi** for others: **simpatico** gives **simpatici**, but **tedesco** gives **tedeschi** and **bianco** gives **bianchi**. The singular does not show which ending a word takes, so learn the masculine plural together with the word. Unit 16 explains the general tendency; until then, learn each plural as you meet it.\n\n**Molto** before an adjective never changes: **una ragazza molto alta**, **due amici molto simpatici**.\n\nAdjectives usually come after the noun: **una ragazza simpatica**, **un ragazzo alto**. A few short, common ones often come before it: **bello**, **buono**, **grande**, **piccolo** (**una bella casa**, **una piccola città**).",
          examples: [
            ["Tom è alto e ha i capelli corti e biondi.", "Tom is tall and has short fair hair."],
            ["Le mie sorelle sono alte e magre.", "My sisters are tall and thin."],
            ["La zia di Chiara è molto gentile.", "Chiara's aunt is very kind."],
            ["I nonni di Elena sono molto simpatici.", "Elena's grandparents are very nice."]
          ]
        }
      ],
      phrases: [
        ["Ho un fratello e due sorelle.", "I have one brother and two sisters."],
        ["Hai fratelli o sorelle?", "Do you have brothers or sisters?"],
        ["I miei genitori sono italiani.", "My parents are Italian."],
        ["Mio fratello è sposato.", "My brother is married."],
        ["Mio zio è sposato e ha tre figli.", "My uncle is married and has three children."],
        ["Mia madre è francese e mio padre è tedesco.", "My mother is French and my father is German."],
        ["Mio marito ha quarantadue anni.", "My husband is forty-two."],
        ["Chi è il ragazzo con la barba?", "Who is the boy with the beard?"],
        ["Mia sorella è sposata con un tedesco.", "My sister is married to a German."],
        ["Abbiamo molti parenti in Italia.", "We have a lot of relatives in Italy."],
        ["Mio nonno è anziano ma molto allegro.", "My grandfather is elderly but very cheerful."],
        ["La mia famiglia non è grande.", "My family isn't big."],
        ["Ho i capelli corti e castani.", "I have short brown hair."],
        ["Mia madre ha i capelli lunghi e neri.", "My mother has long black hair."],
        ["Mio cugino è alto e robusto.", "My cousin is tall and stocky."],
        ["Il cane è di mia sorella.", "The dog is my sister's."],
        ["Di chi è il gatto nero?", "Whose is the black cat?"],
        ["La mia amica Laura è molto simpatica.", "My friend Laura is very nice."],
        ["Il mio amico Franco è un po' timido.", "My friend Franco is a bit shy."],
        ["I tuoi genitori lavorano?", "Do your parents work?"]
      ],
      dialogue: {
        title: "Hai fratelli o sorelle?",
        setting: "Giulia and Tom are having a coffee and talking about their families.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Tom, hai fratelli o sorelle?", "Tom, do you have brothers or sisters?"],
          ["Tom", "Sì, ho una sorella. Si chiama Kate.", "Yes, I have a sister. Her name is Kate."],
          ["Giulia", "Quanti anni ha?", "How old is she?"],
          ["Tom", "Ha ventisei anni. È sposata e ha un figlio.", "She's twenty-six. She's married and has a son."],
          ["Giulia", "Che bello! E i tuoi genitori?", "How lovely! And your parents?"],
          ["Tom", "Mio padre è americano e mia madre è inglese. E tu? Hai una famiglia grande?", "My father is American and my mother is English. And you? Do you have a big family?"],
          ["Giulia", "Sì! Ho due fratelli e una sorella.", "Yes! I have two brothers and a sister."],
          ["Tom", "E avete un cane?", "And do you have a dog?"],
          ["Giulia", "No, ma abbiamo tre gatti.", "No, but we have three cats."],
          ["Tom", "Tre gatti! E i tuoi nonni?", "Three cats! And your grandparents?"],
          ["Giulia", "Mia nonna ha novantadue anni. È di Napoli.", "My grandmother is ninety-two. She's from Naples."]
        ],
        questions: [
          { q: "How many sisters does Tom have?", options: ["Two", "One", "None"], a: 1 },
          { q: "What is Tom's sister's name?", options: ["Giulia", "Anna", "Kate"], a: 2 },
          { q: "How old is Kate?", options: ["Twenty-six", "Twenty-eight", "Twenty-two"], a: 0 },
          { q: "What do we learn about Kate's family?", options: ["She is married and has a son", "She is married but has no children", "She is not married"], a: 0 },
          { q: "Where is Tom's father from?", options: ["Italy", "America", "England"], a: 1 },
          { q: "Where is Tom's mother from?", options: ["England", "America", "Naples"], a: 0 }
        ],
        order: [[0, 5]]
      },
      drills: [
        { q: "___ cane si chiama Leo.", a: "Il mio", options: ["La mia", "Mio", "Il mio"], en: "My dog's name is Leo.", g: 0 },
        {
          q: "Marco e Sara, come si chiama ___ cane?",
          a: "il vostro",
          options: ["la vostra", "vostro", "il vostro"],
          en: "Marco and Sara, what is your (plural) dog called?",
          g: 0
        },
        {
          q: "Anna e Paolo hanno un figlio. ___ figlio ha due anni.",
          a: "Il loro",
          options: ["Loro", "Il loro", "Suo"],
          en: "Anna and Paolo have a son. Their son is two.",
          g: 0
        },
        { q: "___ sorelle sono sposate.", a: "Le mie", options: ["I miei", "Le mie", "Mie"], en: "My sisters are married.", g: 0 },
        { q: "Giulia, ___ zaino è piccolo.", a: "il tuo", options: ["tuo", "la tua", "il tuo"], en: "Giulia, your rucksack is small.", g: 0 },
        { q: "Tom cerca ___ dizionario.", a: "il suo", options: ["suo", "il suo", "la sua"], en: "Tom is looking for his dictionary.", g: 0 },
        { q: "Sara ha un cane. ___ cane è nero.", a: "Il suo", options: ["Suo", "Il suo", "La sua"], en: "Sara has a dog. Her dog is black.", g: 0 },
        { q: "Signora, qual è ___ indirizzo?", a: "il Suo", options: ["il tuo", "il Suo", "la Sua"], en: "Madam, what is your address? (formal)", g: 0 },
        {
          q: "Abitiamo a Roma. ___ casa è piccola.",
          a: "La nostra",
          options: ["Il nostro", "La nostra", "Le nostre"],
          en: "We live in Rome. Our house is small.",
          g: 0
        },
        { q: "Ragazzi, dove sono ___ zaini?", a: "i vostri", options: ["le vostre", "vostri", "i vostri"], en: "Guys, where are your (plural) rucksacks?", g: 0 },
        {
          q: "Chiara e Roberto hanno due gatti. ___ gatti sono bianchi.",
          a: "I loro",
          options: ["I loro", "I suoi", "Loro"],
          en: "Chiara and Roberto have two cats. Their cats are white.",
          g: 0
        },
        { q: "___ amiche abitano a Milano.", a: "Le tue", options: ["I tuoi", "Le tue", "Tue"], en: "Your (informal) friends live in Milan.", g: 0 },
        { q: "___ classe è grande.", a: "La mia", options: ["Il mio", "La mia", "Mia"], en: "My class is big.", g: 0 },
        { q: "___ amici sono simpatici.", a: "I miei", options: ["I miei", "Miei", "Le mie"], en: "My friends are nice.", g: 0 },
        { q: "Elena cerca ___ penne.", a: "le sue", options: ["le sue", "sue", "i suoi"], en: "Elena is looking for her pens.", g: 0 },
        { q: "Ragazzi, com'è ___ classe?", a: "la vostra", options: ["vostra", "il vostro", "la vostra"], en: "Guys, what is your (plural) class like?", g: 0 },
        { q: "___ genitori abitano a Bologna.", a: "I miei", options: ["Miei", "I miei", "Le mie"], en: "My parents live in Bologna.", g: 1 },
        { q: "Giulia, ___ fratelli lavorano?", a: "i tuoi", options: ["le tue", "tuoi", "i tuoi"], en: "Giulia, do your brothers work?", g: 1 },
        { q: "Chiara, come si chiama ___ fidanzato?", a: "il tuo", options: ["il tuo", "la tua", "tuo"], en: "Chiara, what's your boyfriend's name?", g: 1 },
        { q: "___ zii abitano in Spagna.", a: "I nostri", options: ["I nostri", "Nostri", "Le nostre"], en: "Our uncles live in Spain.", g: 1 },
        {
          q: "Chiara e Roberto hanno una figlia. ___ figlia ha tre anni.",
          a: "La loro",
          options: ["La loro", "Sua", "Loro"],
          en: "Chiara and Roberto have a daughter. Their daughter is three.",
          g: 1
        },
        { q: "Sara è con ___ ragazzo.", a: "il suo", options: ["la sua", "suo", "il suo"], en: "Sara is with her boyfriend.", g: 1 },
        {
          q: "Luigi e Laura sono sposati. ___ figli sono allegri.",
          a: "I loro",
          options: ["I suoi", "Loro", "I loro"],
          en: "Luigi and Laura are married. Their children are cheerful.",
          g: 1
        },
        { q: "Ho due sorelle. ___ sorelle abitano a Roma.", a: "Le mie", options: ["Le mie", "Mie", "Mia"], en: "I have two sisters. My sisters live in Rome.", g: 1 },
        { q: "Federica abita con ___ nonni.", a: "i suoi", options: ["i suoi", "i loro", "suoi"], en: "Federica lives with her grandparents.", g: 1 },
        { q: "Mio fratello è molto ___.", a: "alto", options: ["alti", "alta", "alto"], en: "My brother is very tall.", g: 2, base: "alto", typed: true },
        { q: "La moglie di Luca è ___ e magra.", a: "alta", options: ["alte", "alto", "alta"], en: "Luca's wife is tall and thin.", g: 2, base: "alto", typed: true },
        { q: "I miei fratelli sono ___.", a: "alti", options: ["alte", "alto", "alti"], en: "My brothers are tall.", g: 2, base: "alto", typed: true },
        { q: "Le figlie di Anna sono ___.", a: "alte", options: ["alta", "alti", "alte"], en: "Anna's daughters are tall.", g: 2, base: "alto", typed: true },
        {
          q: "Il nonno di Tom è molto ___.",
          a: "simpatico",
          options: ["simpatica", "simpatici", "simpatico"],
          en: "Tom's grandfather is very nice.",
          g: 2,
          base: "simpatico",
          typed: true
        },
        {
          q: "I miei colleghi sono ___.",
          a: "simpatici",
          options: ["simpatici", "simpatichi", "simpatiche"],
          en: "My colleagues are nice.",
          g: 2,
          base: "simpatico",
          typed: true
        },
        {
          q: "La mia insegnante è ___.",
          a: "simpatica",
          options: ["simpatiche", "simpatica", "simpatico"],
          en: "My teacher is nice.",
          g: 2,
          base: "simpatico",
          typed: true
        },
        {
          q: "Le amiche di Sara sono ___.",
          a: "simpatiche",
          options: ["simpatiche", "simpatice", "simpatici"],
          en: "Sara's friends are nice.",
          g: 2,
          base: "simpatico",
          typed: true
        },
        {
          q: "Il marito di Laura è ___.",
          a: "tedesco",
          options: ["tedesco", "tedesca", "tedeschi"],
          en: "Laura's husband is German.",
          g: 2,
          base: "tedesco",
          typed: true
        },
        {
          q: "I genitori di Emma sono ___.",
          a: "tedeschi",
          options: ["tedesci", "tedeschi", "tedesche"],
          en: "Emma's parents are German.",
          g: 2,
          base: "tedesco",
          typed: true
        },
        {
          q: "La nonna di Federica è ___.",
          a: "tedesca",
          options: ["tedesca", "tedesco", "tedesche"],
          en: "Federica's grandmother is German.",
          g: 2,
          base: "tedesco",
          typed: true
        },
        { q: "Le mie zie sono ___.", a: "tedesche", options: ["tedesce", "tedesche", "tedeschi"], en: "My aunts are German.", g: 2, base: "tedesco", typed: true },
        {
          q: "Mia madre è ___: ha trentotto anni.",
          a: "giovane",
          options: ["giovane", "giovana", "giovani"],
          en: "My mother is young: she is thirty-eight.",
          g: 2,
          base: "giovane",
          typed: true
        },
        {
          q: "I genitori di Marco sono ___.",
          a: "giovani",
          options: ["giovano", "giovani", "giovane"],
          en: "Marco's parents are young.",
          g: 2,
          base: "giovane",
          typed: true
        },
        { q: "Mio zio ha i capelli ___.", a: "bianchi", options: ["bianchi", "bianche", "bianci"], en: "My uncle has white hair.", g: 2, base: "bianco", typed: true },
        { q: "Mia figlia ha i capelli ___.", a: "lunghi", options: ["lunghe", "lunghi", "lungo"], en: "My daughter has long hair.", g: 2, base: "lungo", typed: true }
      ],
      pratica: {
        title: "Come ti riconosco?",
        setting: "Tom phones Federica, the conversation partner he found on the school's noticeboard. They agree to meet at the Bar Roma and say what they look like.",
        cast: { Federica: "f", Tom: "m" },
        learner: "Tom",
        lines: [
          [
            "Tom",
            "Pronto, Federica? Sono Tom, lo studente americano. Studio italiano e cerco una persona per parlare in italiano.",
            "Hello, Federica? It's Tom, the American student. I'm studying Italian and I'm looking for someone to speak Italian with."
          ],
          ["Federica", "Ciao, Tom! Piacere. Ci vediamo al Bar Roma?", "Hi, Tom! Nice to meet you. Shall we meet at the Bar Roma?"],
          ["Tom", "Sì, certo. Ma come ti riconosco?", "Yes, of course. But how will I recognise you?"],
          ["Federica", "Sono alta, ho i capelli lunghi e biondi e porto gli occhiali. E tu?", "I'm tall, I have long fair hair and I wear glasses. And you?"],
          ["Tom", "Sono alto, con i capelli corti e biondi.", "I'm tall, with short fair hair."],
          ["Federica", "Bene. Porto anche il mio cane. È piccolo e nero.", "Good. I'm bringing my dog too. He's small and black."],
          ["Tom", "Un cane piccolo e nero, giusto?", "A small black dog, right?"],
          ["Federica", "Sì, giusto! A presto, Tom.", "Yes, that's right! See you soon, Tom."],
          ["Tom", "Ciao, Federica, a presto!", "Bye, Federica, see you soon!"]
        ],
        phrases: [
          ["Saying who you are on the phone", "Pronto, sono Tom.", "Hello, it's Tom."],
          ["Asking what someone looks like", "Come ti riconosco?", "How will I recognise you?"],
          ["Saying your height", "Sono un ragazzo alto.", "I'm a tall guy."],
          ["Describing your hair", "Ho i capelli corti e biondi.", "I have short fair hair."],
          ["Saying you wear glasses", "Porto gli occhiali.", "I wear glasses."],
          ["Saying who or what you bring", "Porto anche il mio cane.", "I'm bringing my dog too."],
          ["Checking you understood", "Al Bar Roma, giusto?", "At the Bar Roma, right?"],
          ["Closing the call", "Ciao, a presto!", "Bye, see you soon!"]
        ],
        tf: [
          ["Tom è uno studente americano.", true, "Tom is an American student.", 0],
          ["Federica è bassa.", false, "Federica is short.", 3],
          ["Federica porta gli occhiali.", true, "Federica wears glasses.", 3],
          ["Federica ha i capelli corti.", false, "Federica has short hair.", 3],
          ["Tom è alto.", true, "Tom is tall.", 4],
          ["Tom ha i capelli lunghi.", false, "Tom has long hair.", 4],
          ["Tom ha i capelli biondi.", true, "Tom has fair hair.", 4],
          ["Il cane di Federica è grande.", false, "Federica's dog is big.", 5]
        ],
        order: [[2, 7]]
      },
      realia: [
        {
          type: "notice",
          title: "Avviso",
          lines: ["CERCHIAMO IL NOSTRO GATTO!", "Si chiama Romeo e ha tre anni.", "È bianco e nero.", "È molto socievole e simpatico.", "È il gatto di Chiara e Roberto.", "Cellulare: 348 555 0126", "Grazie!"],
          en: "Notice\nWE ARE LOOKING FOR OUR CAT!\nHis name is Romeo and he is three.\nHe is white and black.\nHe is very sociable and friendly.\nHe is Chiara and Roberto's cat.\nMobile: 348 555 0126\nThank you!",
          tf: [
            ["Il gatto si chiama Romeo.", true, "The cat's name is Romeo.", "Si chiama Romeo e ha tre anni."],
            ["Il gatto ha cinque anni.", false, "The cat is five.", "Si chiama Romeo e ha tre anni."],
            ["Il gatto è bianco e nero.", true, "The cat is white and black.", "È bianco e nero."],
            ["Il gatto si chiama Roberto.", false, "The cat's name is Roberto.", "Si chiama Romeo e ha tre anni."],
            ["Il gatto è simpatico.", true, "The cat is friendly.", "È molto socievole e simpatico."],
            ["Il gatto è timido.", false, "The cat is shy.", "È molto socievole e simpatico."],
            ["Il gatto è di Chiara e Roberto.", true, "The cat is Chiara and Roberto's.", "È il gatto di Chiara e Roberto."],
            ["Il gatto è di Federica.", false, "The cat is Federica's.", "È il gatto di Chiara e Roberto."]
          ]
        }
      ],
      reading: {
        title: "La famiglia di Giulia",
        text: "Ciao! Mi chiamo Giulia e ho ventotto anni. La mia famiglia è grande.\n\nMio padre si chiama Paolo e ha sessantadue anni. Mia madre si chiama Anna e ha cinquantanove anni. I miei genitori sono di Napoli.\n\nHo due fratelli e una sorella. Mio fratello Luca è sposato e ha due figli. Mia sorella Marta ha ventidue anni. Mia nonna ha novantadue anni.\n\nNon abbiamo un cane, ma abbiamo tre gatti!",
        en: "Hi! My name is Giulia and I'm twenty-eight. My family is big.\n\nMy father's name is Paolo and he is sixty-two. My mother's name is Anna and she is fifty-nine. My parents are from Naples.\n\nI have two brothers and a sister. My brother Luca is married and has two children. My sister Marta is twenty-two. My grandmother is ninety-two.\n\nWe don't have a dog, but we have three cats!",
        questions: [
          { q: "How old is Giulia?", options: ["Twenty-six", "Twenty-two", "Twenty-eight"], a: 2 },
          { q: "What is Giulia's father's name?", options: ["Paolo", "Marco", "Luca"], a: 0 },
          { q: "How old is Giulia's mother?", options: ["Ninety-two", "Fifty-nine", "Sixty-two"], a: 1 },
          { q: "Where are Giulia's parents from?", options: ["Milan", "Naples", "Rome"], a: 1 },
          { q: "Who is Luca?", options: ["Giulia's father", "Giulia's brother", "Giulia's son"], a: 1 },
          { q: "How many children does Luca have?", options: ["Two", "One", "None"], a: 0 }
        ],
        tf: [
          ["Giulia ha ventotto anni.", true, "Giulia is twenty-eight.", "ho ventotto anni"],
          ["La famiglia di Giulia è piccola.", false, "Giulia's family is small.", "La mia famiglia è grande"],
          ["Il padre di Giulia si chiama Paolo.", true, "Giulia's father's name is Paolo.", "Mio padre si chiama Paolo"],
          ["La madre di Giulia ha sessantadue anni.", false, "Giulia's mother is sixty-two.", "Anna e ha cinquantanove anni"],
          ["I genitori di Giulia sono di Napoli.", true, "Giulia's parents are from Naples.", "I miei genitori sono di Napoli"],
          ["Giulia ha due sorelle.", false, "Giulia has two sisters.", "Ho due fratelli e una sorella"],
          ["Luca è sposato.", true, "Luca is married.", "Mio fratello Luca è sposato"],
          ["Luca non ha figli.", false, "Luca has no children.", "è sposato e ha due figli"]
        ]
      },
      writing: {
        prompt: "Describe one relative or friend: who they are, how old they are, what they look like and what they are like (20-40 words).",
        words: [20, 40],
        model: "La mia amica si chiama Chiara e ha trentadue anni. È sposata e lavora in un ospedale. È alta e magra e ha i capelli ricci e castani. È molto allegra e gentile."
      },
      writing2: {
        kind: "request",
        prompt: "Write a short notice for a noticeboard: you have lost a pet or found one. Say what it looks like and how to reach you (15-30 words).",
        words: [15, 30],
        model: "Cerco il mio cane, Leo. È piccolo, bianco e nero, e molto socievole. Ha due anni. Il mio cellulare è 349 555 0137. Grazie!"
      },
      speaking: {
        prompt: "Talk about yourself and your family.",
        points: ["Your age", "Whether you are married", "Your children, brothers or sisters", "Your parents"],
        model: "Ho trentacinque anni e sono sposato. Mia moglie si chiama Laura. Abbiamo due figli: mio figlio ha sei anni e mia figlia ha quattro anni. I miei genitori sono inglesi."
      },
      roleplay: {
        scenario: "A new Italian friend is asking about your family. Say who is in your family, give some names and ages, and ask about their family too.",
        role: "a warm, talkative Italian friend who loves hearing about families",
        starter: "Ecco la mia famiglia! E tu, hai fratelli o sorelle?"
      },
      culture: "Beware of a classic false friend: i parenti means relatives in general, not parents. Your parents are i genitori. In everyday speech Italians say mamma and papà far more often than madre and padre.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Hai fratelli o sorelle?", "Sì, ho un fratello."],
            ["Quanti anni ha tua nonna?", "Ha ottantacinque anni."],
            ["Di chi è il gatto nero?", "È di mia sorella."],
            ["Com'è tuo padre?", "È alto e simpatico."],
            ["Di dov'è tua madre?", "È di Napoli."]
          ]
        },
        { t: "match", kind: "opposites", pairs: [["alto", "basso"], ["giovane", "anziano"], ["lungo", "corto"], ["simpatico", "antipatico"], ["bianco", "nero"]] },
        {
          t: "sort",
          ask: "Does the word describe looks or character?",
          bins: ["looks", "character"],
          items: [["alto", 0], ["magro", 0], ["robusto", 0], ["biondo", 0], ["basso", 0], ["timido", 1], ["simpatico", 1], ["socievole", 1], ["allegro", 1], ["gentile", 1]]
        },
        {
          t: "sort",
          ask: "Is it a man or a woman?",
          bins: ["a man", "a woman"],
          items: [["il padre", 0], ["il marito", 0], ["il nonno", 0], ["il cognato", 0], ["la zia", 1], ["la figlia", 1], ["la moglie", 1], ["la sorella", 1]]
        },
        {
          t: "passage",
          title: "La famiglia di Laura",
          text: "Mi chiamo Laura e ho trentaquattro anni. ___ marito si chiama Franco. ___ figli sono piccoli: hanno sei e quattro anni. ___ genitori abitano a Napoli. Mio padre è ___ e mia madre è molto ___.",
          gaps: [
            { a: "Mio", options: ["Mio", "Il mio", "Mia"] },
            { a: "I nostri", options: ["I nostri", "Nostri", "Le nostre"] },
            { a: "I miei", options: ["I miei", "Miei", "Le mie"] },
            { a: "anziano", options: ["anziano", "anziana", "anziani"] },
            { a: "simpatica", base: "simpatico" }
          ],
          en: "My name is Laura and I'm thirty-four. My husband's name is Franco. Our children are small: they are six and four. My parents live in Naples. My father is elderly and my mother is very nice."
        },
        { t: "transform", how: "plural", from: "Mio fratello è alto.", a: "I miei fratelli sono alti.", en: "My brothers are tall." },
        { t: "transform", how: "plural", from: "Mia sorella è simpatica.", a: "Le mie sorelle sono simpatiche.", en: "My sisters are nice." },
        { t: "transform", how: "plural", from: "Mio zio è tedesco.", a: "I miei zii sono tedeschi.", en: "My uncles are German." },
        { t: "transform", how: "singular", from: "Le mie amiche sono tedesche.", a: "La mia amica è tedesca.", en: "My friend is German." },
        { t: "transform", how: "formal", from: "I tuoi figli sono simpatici.", a: "I Suoi figli sono simpatici.", en: "Your children are nice. (formal)" }
      ]
    },
    {
      id: "a1-07",
      title: "A pranzo e a cena",
      subtitle: "Meals, ordering and booking a table",
      goals: ["Say what you eat and drink at each meal", "Order a meal and ask what there is", "Say what you prefer", "Book a table by phone", "Read a menu"],
      fields: [
        { en: "meals and courses", from: 0, to: 13 },
        { en: "food", from: 14, to: 30 },
        { en: "at the table", from: 31, to: 49 },
        { en: "the verbs of the unit", from: 50, to: 59 }
      ],
      vocab: [
        ["il pranzo", "lunch", "Il pranzo è all'una.", "Lunch is at one."],
        ["la cena", "dinner", "La cena è alle otto.", "Dinner is at eight."],
        ["il dolce", "dessert", "Prendiamo un dolce?", "Shall we have a dessert?"],
        ["mangiare", "to eat", "Mangiamo a casa.", "We eat at home."],
        ["la merenda", "afternoon snack", "Per merenda mia figlia prende uno yogurt.", "For her afternoon snack my daughter has a yogurt."],
        ["l'antipasto", "starter", "L'antipasto di oggi è il prosciutto con il formaggio.", "Today's starter is ham with cheese."],
        ["il primo", "first course", "Come primo prendo la minestra.", "As a first course I'll have the soup."],
        ["il secondo", "main course", "Di secondo prendo il pollo.", "For the main course I'll have the chicken."],
        ["il contorno", "side dish", "Che cosa c'è di contorno?", "What is there as a side dish?"],
        ["il gelato", "ice cream", "I bambini preferiscono il gelato.", "The children prefer ice cream."],
        ["il menù", "menu", "Il menù è anche in inglese.", "The menu is in English too."],
        ["tipico", "typical", "La pizza è un piatto tipico di Napoli.", "Pizza is a typical dish of Naples."],
        ["lo spuntino", "snack", "Al bar faccio uno spuntino.", "I have a snack at the café."],
        ["la specialità", "speciality", "Qual è la specialità della casa?", "What is the house speciality?"],
        ["la pasta", "pasta", "A pranzo mangio la pasta.", "I eat pasta for lunch."],
        ["il pane", "bread", "Vorrei un po' di pane.", "I'd like a little bread."],
        ["la carne", "meat", "Non mangio carne.", "I don't eat meat."],
        ["il pesce", "fish", "Il pesce è molto buono qui.", "The fish is very good here."],
        ["la verdura", "vegetables", "Preferisco la verdura.", "I prefer vegetables."],
        ["il formaggio", "cheese", "Mi piace il formaggio.", "I like cheese."],
        ["l'insalata", "salad", "Prendo un'insalata.", "I'll have a salad."],
        ["il vino", "wine", "Un bicchiere di vino, per favore.", "A glass of wine, please."],
        ["la frutta", "fruit", "Per dolce prendo la frutta fresca.", "For dessert I'll have fresh fruit."],
        ["il riso", "rice", "Preferisci il riso o la pasta?", "Do you prefer rice or pasta?"],
        ["il pollo", "chicken", "Il bambino mangia il pollo con il riso.", "The child eats chicken with rice."],
        ["la pizza", "pizza", "Stasera mangiamo una pizza?", "Shall we have a pizza this evening?"],
        ["la bistecca", "steak", "Una bistecca con l'insalata, per favore.", "A steak with salad, please."],
        ["misto", "mixed", "Prendo un'insalata mista.", "I'll have a mixed salad."],
        ["il cibo", "food", "Il cibo qui è buono e fresco.", "The food here is good and fresh."],
        ["la minestra", "soup", "La minestra è molto calda.", "The soup is very hot."],
        ["il sugo", "pasta sauce", "La nonna fa un sugo molto buono.", "Grandma makes a very good sauce."],
        ["il tavolo", "table", "Un tavolo per due, per favore.", "A table for two, please."],
        ["avere fame", "to be hungry", "Ho fame!", "I'm hungry!"],
        ["anche", "also, too", "Prendo anche un dolce.", "I'll have a dessert too."],
        ["oggi", "today", "Oggi non lavoro.", "I'm not working today."],
        ["la bottiglia", "bottle", "Una bottiglia d'acqua, per favore.", "A bottle of water, please."],
        ["cattivo", "bad, nasty", "Il caffè qui è cattivo.", "The coffee here is bad."],
        ["il coltello", "knife", "Scusi, non ho il coltello.", "Excuse me, I don't have a knife."],
        ["la forchetta", "fork", "Mi dà una forchetta, per favore?", "Could you give me a fork, please?"],
        ["il cucchiaio", "spoon", "Mangio la minestra con il cucchiaio.", "I eat the soup with a spoon."],
        ["il cucchiaino", "teaspoon", "Il cucchiaino è per il caffè.", "The teaspoon is for the coffee."],
        ["il piatto", "plate; dish", "Il piatto è molto grande.", "The plate is very big."],
        ["avere sete", "to be thirsty", "Ho sete: un bicchiere d'acqua, per favore.", "I'm thirsty: a glass of water, please."],
        ["fresco", "fresh", "Il pesce è fresco?", "Is the fish fresh?"],
        ["vegetariano", "vegetarian", "Mia moglie è vegetariana.", "My wife is a vegetarian."],
        ["prenotare", "to book", "Prenoto un tavolo per sei.", "I'm booking a table for six."],
        ["la prenotazione", "booking", "Ho una prenotazione per due persone.", "I have a booking for two people."],
        ["la trattoria", "trattoria, small restaurant", "Mangiamo in una trattoria tipica.", "We eat in a typical trattoria."],
        ["il tovagliolo", "napkin", "Un tovagliolo, per favore.", "A napkin, please."],
        ["il coperto", "cover charge", "Il coperto è di due euro.", "The cover charge is two euros."],
        ["prendere", "to take; to have (food, drink)", "Prendo la pasta.", "I'll have the pasta."],
        ["bere", "to drink", "Che cosa bevi?", "What are you drinking?"],
        ["preferire", "to prefer", "Preferisco il pesce.", "I prefer fish."],
        ["capire", "to understand", "Non capisco il menù.", "I don't understand the menu."],
        ["finire", "to finish", "Il pranzo finisce alle due.", "Lunch finishes at two."],
        ["dormire", "to sleep", "Il bambino dorme e noi mangiamo.", "The child is sleeping and we are eating."],
        ["dare", "to give", "Il cameriere dà il menù a Tom.", "The waiter gives Tom the menu."],
        ["ordinare", "to order", "Ordiniamo il vino?", "Shall we order the wine?"],
        ["servire", "to serve", "Il ristorante serve anche la pizza.", "The restaurant serves pizza too."],
        ["scegliere", "to choose", "Che cosa scegli come secondo?", "What are you choosing as a main course?"]
      ],
      grammar: [
        {
          h: "Regular verbs in -ere and -ire",
          table: [["io", "prendo", "dormo"], ["tu", "prendi", "dormi"], ["lui / lei / Lei", "prende", "dorme"], ["noi", "prendiamo", "dormiamo"], ["voi", "prendete", "dormite"], ["loro", "prendono", "dormono"]],
          tcols: "sii",
          verb: ["prendere", "dormire"],
          body: "Regular verbs in **-ere** and **-ire** work like the -are verbs: take off the ending of the infinitive and add a personal ending. **Prendere** (to take, to have) gives **prendo, prendi, prende**; **dormire** (to sleep) gives **dormo, dormi, dorme**.\n\nThe two groups share almost all their endings: **-o, -i, -e, -iamo, -ono**. Only **voi** is different: **prendete** with -ete, **dormite** with -ite.\n\nWatch the third persons. For lui, lei and Lei the ending is **-e** (**prende, dorme**), not -a as in the -are verbs, and for loro it is **-ono** (**prendono, dormono**).",
          examples: [
            ["Che cosa prendi? Prendo il riso con le verdure.", "What are you having? I'm having the rice with vegetables."],
            ["Noi prendiamo un antipasto misto.", "We're having a mixed starter."],
            ["Marco e Sara prendono una pizza.", "Marco and Sara are having a pizza."],
            ["Che cosa prendete di secondo?", "What are you having for the main course?"]
          ]
        },
        {
          h: "-ire verbs with -isc-: finire, preferire, capire",
          table: [
            ["io", "finisco", "preferisco", "capisco"],
            ["tu", "finisci", "preferisci", "capisci"],
            ["lui / lei / Lei", "finisce", "preferisce", "capisce"],
            ["noi", "finiamo", "preferiamo", "capiamo"],
            ["voi", "finite", "preferite", "capite"],
            ["loro", "finiscono", "preferiscono", "capiscono"]
          ],
          tcols: "siii",
          verb: ["finire", "preferire", "capire"],
          body: "Some -ire verbs add **-isc-** before the ending in four persons: io, tu, lui/lei/Lei and loro. So **finire** (to finish) gives **finisco, finisci, finisce, finiscono**, and **preferire** (to prefer) and **capire** (to understand) work the same way.\n\n**Noi** and **voi** have no -isc-: they are regular, like dormire: **finiamo, finite**; **preferiamo, preferite**; **capiamo, capite**.\n\nListen to **sc**. Before **o** it sounds like 'sk': **capisco**, **preferiscono**. Before **i** and **e** it sounds like English 'sh': **capisci**, **capisce**.",
          examples: [
            ["Non capisco bene il menù italiano.", "I don't understand the Italian menu well."],
            ["Tra la pasta e il riso, preferisco il riso.", "Between pasta and rice, I prefer rice."],
            ["Finiamo la cena e paghiamo il conto.", "We finish dinner and pay the bill."],
            ["Preferisce il pesce o la carne, signora?", "Do you prefer fish or meat, madam?"]
          ]
        },
        {
          h: "Bere and dare",
          table: [["io", "bevo", "do"], ["tu", "bevi", "dai"], ["lui / lei / Lei", "beve", "dà"], ["noi", "beviamo", "diamo"], ["voi", "bevete", "date"], ["loro", "bevono", "danno"]],
          tcols: "sii",
          verb: ["bere", "dare"],
          body: "**Bere** (to drink) uses the stem **bev-** and then the normal -ere endings: **bevo, bevi, beve, beviamo, bevete, bevono**.\n\n**Dare** (to give) is irregular. Two forms need care in writing: **dà** (he or she gives; you give, formal) has an accent, which tells it apart from the preposition **da**, and **danno** (they give) has a double **n**.\n\nAt a counter or in a restaurant, **Mi dà ...?** (literally 'Do you give me ...?') is a polite way to ask for something: **Mi dà un cucchiaio?**",
          examples: [
            ["A pranzo Giulia beve l'acqua frizzante.", "At lunch Giulia drinks sparkling water."],
            ["Scusi, mi dà il menù?", "Excuse me, could you give me the menu?"],
            ["Stasera beviamo una bottiglia di vino bianco.", "This evening we're drinking a bottle of white wine."],
            ["Sara dà il pane a Marco.", "Sara gives Marco the bread."]
          ]
        }
      ],
      phrases: [
        ["Tu che cosa prendi?", "What are you having?"],
        ["Io prendo il pesce con l'insalata.", "I'll have the fish with salad."],
        ["Preferisci la carne o il pesce?", "Do you prefer meat or fish?"],
        ["Scusi, non capisco il menù.", "Excuse me, I don't understand the menu."],
        ["Beviamo un bicchiere di vino?", "Shall we drink a glass of wine?"],
        ["A pranzo mio figlio beve il latte.", "At lunch my son drinks milk."],
        ["Ho fame, prendo un panino con il formaggio.", "I'm hungry, I'll have a sandwich with cheese."],
        ["Un'insalata e un panino, per favore.", "A salad and a sandwich, please."],
        ["Ho sete, prendo una bottiglia d'acqua.", "I'm thirsty, I'll have a bottle of water."],
        ["Prendo il pollo senza contorno.", "I'll have the chicken without a side dish."],
        ["Avete un piatto vegetariano?", "Do you have a vegetarian dish?"],
        ["Noi beviamo l'acqua naturale, grazie.", "We drink still water, thank you."],
        ["Per me un caffè senza zucchero.", "A coffee without sugar for me."],
        ["La cena finisce con un caffè.", "Dinner finishes with a coffee."],
        ["Mi dà un bicchiere d'acqua, per favore?", "Could you give me a glass of water, please?"],
        ["Preferite il vino bianco o la birra?", "Do you prefer white wine or beer?"],
        ["Mia moglie prende il riso con le verdure.", "My wife is having the rice with vegetables."],
        ["A merenda i bambini mangiano la frutta.", "For their afternoon snack the children eat fruit."],
        ["Ordiniamo un antipasto misto per due?", "Shall we order a mixed starter for two?"],
        ["Il primo è buono, ma il secondo è cattivo.", "The first course is good, but the main course is bad."]
      ],
      dialogue: {
        title: "Un tavolo per Tom",
        setting: "A small restaurant in Bologna in the evening. Tom orders his dinner.",
        cast: { Cameriere: "m", Tom: "m" },
        lines: [
          ["Cameriere", "Buonasera. Ecco il tavolo e il menù.", "Good evening. Here is the table and the menu."],
          ["Tom", "Grazie. Che cosa avete di primo?", "Thank you. What do you have as a first course?"],
          ["Cameriere", "C'è il riso con le verdure o la minestra di pesce.", "There is rice with vegetables or fish soup."],
          ["Tom", "Prendo il riso. E di secondo?", "I'll have the rice. And for the main course?"],
          ["Cameriere", "Oggi c'è il pollo con l'insalata o la bistecca.", "Today there is chicken with salad or steak."],
          ["Tom", "Prendo il pollo, grazie.", "I'll have the chicken, thank you."],
          ["Cameriere", "Benissimo. E da bere, signore?", "Very good. And to drink, sir?"],
          ["Tom", "Un bicchiere di vino bianco e una bottiglia d'acqua.", "A glass of white wine and a bottle of water."],
          ["Cameriere", "Preferisce l'acqua naturale o frizzante?", "Do you prefer still or sparkling water?"],
          ["Tom", "Naturale, grazie.", "Still, thank you."],
          ["Cameriere", "E per dolce? Oggi c'è il gelato al caffè.", "And for dessert? Today there is coffee ice cream."],
          ["Tom", "Il dolce no, grazie, ma un caffè sì.", "No dessert, thanks, but a coffee, yes."]
        ],
        questions: [
          { q: "What does the waiter bring Tom first?", options: ["The bill", "The table and the menu", "A glass of water"], a: 1 },
          { q: "What first courses are there?", options: ["Chicken or steak", "Rice with vegetables or fish soup", "Pasta with cheese or rice"], a: 1 },
          { q: "Which first course does Tom choose?", options: ["The fish soup", "The pasta", "The rice"], a: 2 },
          { q: "What main courses are there today?", options: ["Chicken with rice or fish", "Fish or steak", "Chicken with salad or steak"], a: 2 },
          { q: "Which main course does Tom order?", options: ["The chicken", "The fish", "The steak"], a: 0 },
          {
            q: "What does Tom order to drink?",
            options: ["A bottle of white wine", "A beer and a bottle of water", "A glass of white wine and a bottle of water"],
            a: 2
          }
        ],
        order: [[1, 6]]
      },
      drills: [
        {
          q: "Io ___ un caffè senza zucchero.",
          a: "prendo",
          options: ["prendi", "prende", "prendo"],
          en: "I'm having a coffee without sugar.",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "Tu ___ il tè o il caffè?",
          a: "prendi",
          options: ["prendo", "prende", "prendi"],
          en: "Are you having tea or coffee? (informal)",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "Signora, Lei che cosa ___ di primo?",
          a: "prende",
          options: ["prendi", "prende", "prendete"],
          en: "Madam, what are you having as a first course? (formal)",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "Noi ___ la minestra e il pollo.",
          a: "prendiamo",
          options: ["prendiamo", "prendono", "prendete"],
          en: "We're having the soup and the chicken.",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "Ragazzi, che cosa ___ da bere?",
          a: "prendete",
          options: ["prendiamo", "prendete", "prendono"],
          en: "Guys, what are you (plural) having to drink?",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "Voi ___ il pesce o la carne?",
          a: "prendete",
          options: ["prendete", "prendi", "prendono"],
          en: "Are you (plural) having fish or meat?",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "I bambini ___ un gelato.",
          a: "prendono",
          options: ["prendete", "prende", "prendono"],
          en: "The children are having an ice cream.",
          g: 0,
          base: "prendere",
          typed: true
        },
        { q: "Io non ___ bene.", a: "dormo", options: ["dormi", "dorme", "dormo"], en: "I don't sleep well.", g: 0, base: "dormire", typed: true },
        {
          q: "Tu ___ a casa di Marco stasera?",
          a: "dormi",
          options: ["dormite", "dorme", "dormi"],
          en: "Are you sleeping at Marco's house this evening? (informal)",
          g: 0,
          base: "dormire",
          typed: true
        },
        { q: "Il gatto ___ con il cane.", a: "dorme", options: ["dormi", "dorme", "dormono"], en: "The cat sleeps with the dog.", g: 0, base: "dormire", typed: true },
        {
          q: "Stasera noi ___ a casa.",
          a: "dormiamo",
          options: ["dormiamo", "dormono", "dormite"],
          en: "This evening we're sleeping at home.",
          g: 0,
          base: "dormire",
          typed: true
        },
        {
          q: "Ragazzi, ___ bene qui?",
          a: "dormite",
          options: ["dormete", "dormite", "dormiamo"],
          en: "Guys, are you (plural) sleeping well here?",
          g: 0,
          base: "dormire",
          typed: true
        },
        {
          q: "I bambini ___ e la mamma lavora.",
          a: "dormono",
          options: ["dormite", "dormono", "dorme"],
          en: "The children are sleeping and Mum is working.",
          g: 0,
          base: "dormire",
          typed: true
        },
        {
          q: "Voi ___ un'e-mail al professore?",
          a: "scrivete",
          options: ["scrivite", "scriviamo", "scrivete"],
          en: "Are you (plural) writing an email to the teacher?",
          g: 0,
          base: "scrivere",
          typed: true
        },
        {
          q: "La trattoria ___ la cena alle otto.",
          a: "serve",
          options: ["serva", "servono", "serve"],
          en: "The trattoria serves dinner at eight.",
          g: 0,
          base: "servire",
          typed: true
        },
        {
          q: "Voi ___ la pizza anche a pranzo?",
          a: "servite",
          options: ["serviamo", "servite", "servete"],
          en: "Do you (plural) serve pizza at lunch too?",
          g: 0,
          base: "servire",
          typed: true
        },
        { q: "Io ___ il lavoro alle sei.", a: "finisco", options: ["finisco", "finiamo", "finisce"], en: "I finish work at six.", g: 1, base: "finire", typed: true },
        {
          q: "La lezione ___ alle undici.",
          a: "finisce",
          options: ["finiscono", "finisci", "finisce"],
          en: "The lesson finishes at eleven.",
          g: 1,
          base: "finire",
          typed: true
        },
        {
          q: "Oggi noi ___ il lavoro alle cinque.",
          a: "finiamo",
          options: ["finite", "finiamo", "finiscono"],
          en: "Today we finish work at five.",
          g: 1,
          base: "finire",
          typed: true
        },
        {
          q: "I bambini ___ la scuola alle quattro.",
          a: "finiscono",
          options: ["finiscono", "finite", "finisce"],
          en: "The children finish school at four.",
          g: 1,
          base: "finire",
          typed: true
        },
        {
          q: "Io ___ l'acqua frizzante.",
          a: "preferisco",
          options: ["preferisco", "preferisce", "preferiamo"],
          en: "I prefer sparkling water.",
          g: 1,
          base: "preferire",
          typed: true
        },
        {
          q: "Tu ___ la pizza o un panino?",
          a: "preferisci",
          options: ["preferisco", "preferite", "preferisci"],
          en: "Do you prefer pizza or a sandwich? (informal)",
          g: 1,
          base: "preferire",
          typed: true
        },
        {
          q: "Mia sorella non mangia carne: ___ il pesce.",
          a: "preferisce",
          options: ["preferisce", "preferiscono", "preferisci"],
          en: "My sister doesn't eat meat: she prefers fish.",
          g: 1,
          base: "preferire",
          typed: true
        },
        {
          q: "Noi ___ mangiare a casa.",
          a: "preferiamo",
          options: ["preferiscono", "preferiamo", "preferisce"],
          en: "We prefer to eat at home.",
          g: 1,
          base: "preferire",
          typed: true
        },
        {
          q: "Voi ___ la carne o il pesce?",
          a: "preferite",
          options: ["preferiamo", "preferiscite", "preferite"],
          en: "Do you (plural) prefer meat or fish?",
          g: 1,
          base: "preferire",
          typed: true
        },
        {
          q: "I miei genitori ___ il vino bianco.",
          a: "preferiscono",
          options: ["preferisce", "preferiscono", "preferite"],
          en: "My parents prefer white wine.",
          g: 1,
          base: "preferire",
          typed: true
        },
        {
          q: "Scusi, non ___ la domanda.",
          a: "capisco",
          options: ["capisce", "capiamo", "capisco"],
          en: "Excuse me, I don't understand the question.",
          g: 1,
          base: "capire",
          typed: true
        },
        {
          q: "Tu ___ l'inglese?",
          a: "capisci",
          options: ["capite", "capisce", "capisci"],
          en: "Do you understand English? (informal)",
          g: 1,
          base: "capire",
          typed: true
        },
        {
          q: "Il cameriere non ___ il tedesco.",
          a: "capisce",
          options: ["capiscono", "capisci", "capisce"],
          en: "The waiter doesn't understand German.",
          g: 1,
          base: "capire",
          typed: true
        },
        {
          q: "Noi non ___ il menù.",
          a: "capiamo",
          options: ["capiscono", "capite", "capiamo"],
          en: "We don't understand the menu.",
          g: 1,
          base: "capire",
          typed: true
        },
        {
          q: "Ragazzi, ___ la lezione?",
          a: "capite",
          options: ["capite", "capiamo", "capiscite"],
          en: "Guys, do you (plural) understand the lesson?",
          g: 1,
          base: "capire",
          typed: true
        },
        {
          q: "A cena io ___ un bicchiere di vino.",
          a: "bevo",
          options: ["bevi", "beve", "bevo"],
          en: "At dinner I drink a glass of wine.",
          g: 2,
          base: "bere",
          typed: true
        },
        {
          q: "Tu che cosa ___ a colazione?",
          a: "bevi",
          options: ["bevete", "beve", "bevi"],
          en: "What do you drink at breakfast? (informal)",
          g: 2,
          base: "bere",
          typed: true
        },
        {
          q: "Mio padre ___ il caffè senza zucchero.",
          a: "beve",
          options: ["bevo", "bevono", "beve"],
          en: "My father drinks coffee without sugar.",
          g: 2,
          base: "bere",
          typed: true
        },
        {
          q: "Mia moglie non ___ vino: prende l'acqua.",
          a: "beve",
          options: ["beve", "bevi", "bevono"],
          en: "My wife doesn't drink wine: she has water.",
          g: 2,
          base: "bere",
          typed: true
        },
        { q: "Noi ___ un tè caldo.", a: "beviamo", options: ["bevete", "beviamo", "bevono"], en: "We're drinking a hot tea.", g: 2, base: "bere", typed: true },
        {
          q: "Che cosa ___ voi, ragazzi?",
          a: "bevete",
          options: ["bevite", "beviamo", "bevete"],
          en: "What are you (plural) drinking, guys?",
          g: 2,
          base: "bere",
          typed: true
        },
        {
          q: "I bambini ___ il latte a merenda.",
          a: "bevono",
          options: ["beve", "bevete", "bevono"],
          en: "The children drink milk for their afternoon snack.",
          g: 2,
          base: "bere",
          typed: true
        },
        { q: "Io ___ il pane al bambino.", a: "do", options: ["dà", "do", "danno"], en: "I give the child the bread.", g: 2, base: "dare", typed: true },
        {
          q: "Mi ___ il tuo numero di telefono?",
          a: "dai",
          options: ["dai", "dà", "date"],
          en: "Will you give me your phone number? (informal)",
          g: 2,
          base: "dare",
          typed: true
        },
        { q: "Scusi, mi ___ un tovagliolo?", a: "dà", options: ["da", "dà", "dai"], en: "Excuse me, could you give me a napkin?", g: 2, base: "dare", typed: true },
        { q: "Il cameriere ___ il conto a Emma.", a: "dà", options: ["danno", "da", "dà"], en: "The waiter gives Emma the bill.", g: 2, base: "dare", typed: true },
        { q: "La nonna ___ un biscotto al bambino.", a: "dà", options: ["da", "do", "dà"], en: "Grandma gives the child a biscuit.", g: 2, base: "dare", typed: true },
        { q: "Noi ___ un caffè a Marco.", a: "diamo", options: ["danno", "date", "diamo"], en: "We give Marco a coffee.", g: 2, base: "dare", typed: true },
        { q: "Voi ___ il pane al cane?", a: "date", options: ["date", "danno", "diamo"], en: "Do you (plural) give the dog bread?", g: 2, base: "dare", typed: true },
        {
          q: "I nonni ___ un gelato ai bambini.",
          a: "danno",
          options: ["danno", "dà", "dano"],
          en: "The grandparents give the children an ice cream.",
          g: 2,
          base: "dare",
          typed: true
        },
        {
          q: "Marco e Sara ___ una bottiglia di vino a Paola.",
          a: "danno",
          options: ["diamo", "date", "danno"],
          en: "Marco and Sara give Paola a bottle of wine.",
          g: 2,
          base: "dare",
          typed: true
        }
      ],
      pratica: {
        title: "Un tavolo per stasera",
        setting: "Emma phones the Trattoria Da Anna to book a table for four for this evening.",
        cast: { Cameriera: "f", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Cameriera", "Pronto, Trattoria Da Anna, mi dica.", "Hello, Trattoria Da Anna, how can I help?"],
          ["Emma", "Buonasera, vorrei fare una prenotazione.", "Good evening, I'd like to make a booking."],
          ["Cameriera", "Sì, certo. Quante persone?", "Yes, of course. How many people?"],
          ["Emma", "Quattro persone: io, mio marito e due amici. Per stasera, alle otto.", "Four people: me, my husband and two friends. For this evening, at eight."],
          ["Cameriera", "Bene, c'è un tavolo. Il nome, per favore?", "Fine, there is a table. The name, please?"],
          ["Emma", "Walker: doppia vu, a, elle, cappa, e, erre.", "Walker: W, A, L, K, E, R."],
          ["Cameriera", "Grazie, signora Walker.", "Thank you, Mrs Walker."],
          ["Emma", "Mio marito non mangia la carne: c'è anche il pesce?", "My husband doesn't eat meat: is there fish too?"],
          ["Cameriera", "Sì, oggi abbiamo il pesce fresco. Bene: quattro persone alle otto. A stasera!", "Yes, today we have fresh fish. Good: four people at eight. See you this evening!"],
          ["Emma", "Grazie, arrivederci!", "Thank you, goodbye!"]
        ],
        phrases: [
          ["Asking to book", "Vorrei fare una prenotazione per stasera.", "I'd like to make a booking for this evening."],
          ["Saying for how many", "Un tavolo per quattro persone, per favore.", "A table for four people, please."],
          ["Saying for when", "Prenoto per stasera, alle otto.", "I'm booking for this evening, at eight."],
          ["Giving the name for the booking", "A nome Walker, per favore.", "In the name of Walker, please."],
          ["Asking if there is a table free", "C'è un tavolo per quattro stasera?", "Is there a table for four this evening?"],
          ["Saying someone does not eat something", "Il mio amico non mangia carne.", "My friend doesn't eat meat."],
          ["Asking what there is today", "Che cosa avete oggi?", "What do you have today?"],
          ["Asking for the bill", "Senta, il conto, per favore.", "Excuse me, the bill, please."]
        ],
        tf: [
          ["Il cognome di Emma è Walker.", true, "Emma's surname is Walker.", 5],
          ["Emma prenota un tavolo per due persone.", false, "Emma books a table for two people.", 3],
          ["Il marito di Emma non mangia la carne.", true, "Emma's husband doesn't eat meat.", 7],
          ["Per stasera non c'è un tavolo.", false, "There is no table for this evening.", 4],
          ["Il pesce di oggi è fresco.", true, "Today's fish is fresh.", 8],
          ["La prenotazione è per le nove.", false, "The booking is for nine o'clock.", 3],
          ["Con Emma e il marito ci sono due amici.", true, "There are two friends with Emma and her husband.", 3],
          ["Oggi la trattoria non ha il pesce.", false, "Today the trattoria has no fish.", 8]
        ],
        order: [[1, 6]]
      },
      realia: [
        {
          type: "table",
          title: "Trattoria Da Anna: menù",
          head: ["ANTIPASTI", "euro"],
          rows: [
            ["Prosciutto e formaggio", "8,00"],
            ["Antipasto misto di verdure", "7,00"],
            ["PRIMI", ""],
            ["Pasta al formaggio", "10,00"],
            ["Riso con le verdure", "9,00"],
            ["SECONDI CON CONTORNO", ""],
            ["Pesce con insalata", "16,00"],
            ["Pollo con verdure", "13,00"],
            ["DOLCI E BEVANDE", ""],
            ["Dolce della casa", "5,00"],
            ["Vino della casa, bicchiere", "4,00"],
            ["Coperto", "2,00"]
          ],
          en: "Trattoria Da Anna: menu\nSTARTERS | euros\nHam and cheese | 8,00\nMixed vegetable starter | 7,00\nFIRST COURSES | \nPasta with cheese | 10,00\nRice with vegetables | 9,00\nMAIN COURSES WITH A SIDE DISH | \nFish with salad | 16,00\nChicken with vegetables | 13,00\nDESSERTS AND DRINKS | \nHouse dessert | 5,00\nHouse wine, glass | 4,00\nCover charge | 2,00",
          tf: [
            ["Il pesce con l'insalata costa sedici euro.", true, "The fish with salad costs sixteen euros.", "Pesce con insalata 16,00"],
            ["Il dolce della casa costa otto euro.", false, "The house dessert costs eight euros.", "Dolce della casa 5,00"],
            ["Il pollo con le verdure costa tredici euro.", true, "The chicken with vegetables costs thirteen euros.", "Pollo con verdure 13,00"],
            ["La pasta al formaggio costa nove euro.", false, "The pasta with cheese costs nine euros.", "Pasta al formaggio 10,00"],
            ["Il coperto costa due euro.", true, "The cover charge is two euros.", "Coperto 2,00"],
            ["L'antipasto di prosciutto e formaggio costa sette euro.", false, "The ham and cheese starter costs seven euros.", "Prosciutto e formaggio 8,00"],
            ["Un bicchiere di vino della casa costa quattro euro.", true, "A glass of house wine costs four euros.", "Vino della casa, bicchiere 4,00"],
            ["Il riso con le verdure costa dieci euro.", false, "The rice with vegetables costs ten euros.", "Riso con le verdure 9,00"]
          ]
        }
      ],
      listen: [
        {
          kind: "machine",
          voice: "f",
          title: "Trattoria Da Anna: segreteria",
          text: "Trattoria Da Anna, buonasera. In questo momento la trattoria è chiusa e non rispondiamo. Serviamo il pranzo e la cena, con piatti tipici di Bologna. Per prenotare: nome, numero di telefono, numero di persone. Grazie e a presto!",
          en: "Trattoria Da Anna, good evening. At the moment the trattoria is closed and we are not answering. We serve lunch and dinner, with typical dishes of Bologna. To book: name, telephone number, number of people. Thank you and see you soon!",
          questions: [
            { q: "Why does nobody answer the phone?", options: ["The staff are on holiday", "The line is busy", "The trattoria is closed at the moment"], a: 2 },
            { q: "Which meals does the trattoria serve?", options: ["Lunch and dinner", "Only dinner", "Only lunch"], a: 0 },
            { q: "What kind of dishes does the trattoria serve?", options: ["Typical dishes of Bologna", "Only vegetarian dishes", "Typical dishes of Naples"], a: 0 }
          ]
        }
      ],
      reading: {
        title: "Trattoria Da Anna",
        text: "La Trattoria Da Anna è un ristorante in centro.\n\nIl menù è buono: ci sono la pasta, la carne, il pesce e le verdure. Io prendo la pasta con il formaggio: è molto buona! Mio marito non mangia carne e preferisce il pesce con l'insalata.\n\nBeviamo un bicchiere di vino e un po' d'acqua. Io prendo anche un dolce, ma mio marito prende un caffè.\n\nIl conto? Cinquanta euro per due.",
        en: "Trattoria Da Anna is a restaurant in the centre.\n\nThe menu is good: there is pasta, meat, fish and vegetables. I have the pasta with cheese: it's very good! My husband doesn't eat meat and prefers the fish with salad.\n\nWe drink a glass of wine and a little water. I have a dessert too, but my husband has a coffee.\n\nThe bill? Fifty euros for two.",
        questions: [
          { q: "Where is the Trattoria Da Anna?", options: ["Near the station", "In the centre", "In Naples"], a: 1 },
          { q: "What is on the menu?", options: ["Only pizza and pasta", "Only fish", "Pasta, meat, fish and vegetables"], a: 2 },
          { q: "What does the writer have?", options: ["Pasta with cheese", "Fish with salad", "Chicken"], a: 0 },
          { q: "What does the writer think of her pasta?", options: ["It is cold", "It is bad", "It is very good"], a: 2 },
          { q: "What doesn't her husband eat?", options: ["Pasta", "Meat", "Fish"], a: 1 },
          { q: "What does her husband choose?", options: ["Fish with salad", "Rice with vegetables", "Pasta with cheese"], a: 0 }
        ],
        tf: [
          ["La trattoria è in centro.", true, "The trattoria is in the centre.", "un ristorante in centro"],
          ["Nel menù non c'è il pesce.", false, "There is no fish on the menu.", "la carne, il pesce e le verdure"],
          ["Chi scrive prende la pasta con il formaggio.", true, "The writer has the pasta with cheese.", "Io prendo la pasta con il formaggio"],
          ["La pasta non è buona.", false, "The pasta is not good.", "è molto buona"],
          ["Il marito preferisce il pesce con l'insalata.", true, "The husband prefers the fish with salad.", "preferisce il pesce con l'insalata"],
          ["Il marito mangia la carne.", false, "The husband eats meat.", "Mio marito non mangia carne"],
          ["Bevono anche un po' d'acqua.", true, "They also drink a little water.", "e un po' d'acqua"],
          ["Bevono una bottiglia di vino.", false, "They drink a bottle of wine.", "Beviamo un bicchiere di vino"]
        ]
      },
      writing: {
        prompt: "Write what you eat and drink at breakfast, at lunch and at dinner, and one thing you do not eat (20-40 words).",
        words: [20, 40],
        model: "A colazione bevo un caffè con il latte e mangio un cornetto. A pranzo prendo un panino o un'insalata. A cena mangio la pasta o il pesce con le verdure e bevo l'acqua. Non mangio la carne."
      },
      writing2: {
        kind: "request",
        prompt: "Write a message to a trattoria to book a table: for how many people, for when (this evening or tomorrow), in what name, and one request (15-30 words).",
        words: [15, 30],
        model: "Buongiorno, vorrei prenotare un tavolo per tre persone per domani, a nome Harris. Una persona è vegetariana: c'è un piatto senza carne? Grazie. Tom Harris"
      },
      speaking: {
        prompt: "Talk about what you eat and drink.",
        points: ["What you have for lunch", "What you prefer in the evening", "Something you don't eat", "What you prefer to drink"],
        model: "A pranzo mangio un primo: la pasta o il riso. A cena preferisco il pesce con un contorno di verdure. Non mangio la bistecca. Da bere preferisco l'acqua frizzante o un bicchiere di vino bianco."
      },
      roleplay: {
        scenario: "You are having dinner in a trattoria in Bologna. Ask for a table, find out what there is, order food and a drink, and say what you prefer.",
        role: "a polite waiter in a family-run trattoria in Bologna",
        starter: "Buonasera! Ecco il menù. Che cosa prende?"
      },
      culture: "A full Italian meal has a primo (pasta, rice or soup) followed by a secondo (meat or fish), with vegetables ordered separately as a contorno; you are free to order just one course. Many restaurants add a small cover charge per person called il coperto.",
      tasks: [
        {
          t: "match",
          kind: "halves",
          pairs: [
            ["Vorrei fare", "una prenotazione per stasera."],
            ["Mio marito non mangia", "la carne: preferisce il pesce."],
            ["Ho sete:", "mi dà un bicchiere d'acqua?"],
            ["Ho fame:", "prendo un panino."],
            ["Prenoto un tavolo", "per quattro persone."]
          ]
        },
        { t: "match", kind: "opposites", pairs: [["buono", "cattivo"], ["caldo", "freddo"], ["grande", "piccolo"], ["alto", "basso"], ["giovane", "anziano"]] },
        {
          t: "sort",
          ask: "Who says it: the customer or the waiter?",
          bins: ["the customer", "the waiter"],
          items: [
            ["Ecco il menù.", 1],
            ["Che cosa prende da bere?", 1],
            ["Mi dà il conto, per favore?", 0],
            ["Prendo la bistecca con l'insalata.", 0],
            ["Oggi c'è il pesce fresco.", 1],
            ["Per me un'insalata mista.", 0],
            ["Avete un piatto vegetariano?", 0],
            ["Benissimo, subito.", 1]
          ]
        },
        {
          t: "sort",
          ask: "Which course is it: primo, secondo or dolce?",
          bins: ["primo", "secondo", "dolce"],
          items: [["la minestra", 0], ["la pasta al sugo", 0], ["il riso con le verdure", 0], ["il pollo con l'insalata", 1], ["la bistecca", 1], ["il gelato", 2], ["il dolce della casa", 2]]
        },
        {
          t: "passage",
          title: "A cena con Paola",
          text: "Stasera io e Paola ___ in una trattoria. Paola non mangia carne e ___ il pesce. Io ___ la pasta al sugo. Noi ___ una bottiglia d'acqua. Il cameriere ___ a Paola il menù in inglese, ma noi ___ bene l'italiano.",
          gaps: [
            { a: "mangiamo", options: ["mangiamo", "mangiano", "mangiate"] },
            { a: "preferisce", base: "preferire" },
            { a: "prendo", options: ["prendo", "prende", "prendi"] },
            { a: "beviamo", base: "bere" },
            { a: "dà", options: ["dà", "da", "danno"] },
            { a: "capiamo", base: "capire" }
          ],
          en: "This evening Paola and I are eating in a trattoria. Paola doesn't eat meat and prefers fish. I'm having pasta with sauce. We're drinking a bottle of water. The waiter gives Paola the menu in English, but we understand Italian well."
        },
        {
          t: "transform",
          how: "formal",
          from: "Preferisci la minestra o l'insalata?",
          a: "Preferisce la minestra o l'insalata?",
          en: "Do you prefer the soup or the salad? (formal)",
          also: ["Lei preferisce la minestra o l'insalata?"]
        },
        {
          t: "transform",
          how: "informal",
          from: "Mi dà un cucchiaio, per favore?",
          a: "Mi dai un cucchiaio, per favore?",
          en: "Could you give me a spoon, please? (informal)",
          also: ["Tu mi dai un cucchiaio, per favore?"]
        },
        {
          t: "transform",
          how: "informal",
          from: "Capisce il menù?",
          a: "Capisci il menù?",
          en: "Do you understand the menu? (informal)",
          also: ["Tu capisci il menù?"]
        },
        { t: "transform", how: "plural", from: "Il bambino dorme.", a: "I bambini dormono.", en: "The children are sleeping." },
        { t: "transform", how: "plural", from: "Tu finisci alle sei.", a: "Voi finite alle sei.", en: "You (plural) finish at six.", also: ["Finite alle sei."] },
        { t: "transform", how: "singular", from: "Le ragazze preferiscono la frutta.", a: "La ragazza preferisce la frutta.", en: "The girl prefers fruit." },
        {
          t: "transform",
          how: "negative",
          from: "Capisco il tedesco.",
          a: "Non capisco il tedesco.",
          en: "I don't understand German.",
          also: ["Io non capisco il tedesco."]
        }
      ]
    },
    {
      id: "a1-08",
      title: "Il tempo libero",
      subtitle: "Likes, hobbies and going out",
      goals: ["Say what you like and do not like, and ask others", "Agree and disagree with someone's taste", "Say what you do in your free time", "Say where you go and who with", "Sign up for a course"],
      fields: [
        { en: "sport and hobbies", from: 0, to: 21 },
        { en: "going out", from: 22, to: 35 },
        { en: "opinions", from: 36, to: 43 }
      ],
      vocab: [
        ["il tempo libero", "free time", "Non ho molto tempo libero.", "I don't have much free time."],
        ["lo sport", "sport", "Mi piace lo sport.", "I like sport."],
        ["il calcio", "football (soccer)", "Guardo il calcio in TV.", "I watch football on TV."],
        ["giocare", "to play (a sport or game)", "Giochiamo a tennis la domenica.", "We play tennis on Sundays."],
        ["ascoltare", "to listen to", "Ascolto musica italiana.", "I listen to Italian music."],
        ["il libro", "book", "Leggo un libro.", "I'm reading a book."],
        ["la palestra", "gym", "Vado in palestra il lunedì.", "I go to the gym on Mondays."],
        ["nuotare", "to swim", "Mi piace nuotare.", "I like swimming."],
        ["fare una passeggiata", "to go for a walk", "La sera facciamo una passeggiata.", "In the evening we go for a walk."],
        ["guardare", "to watch", "La sera guardo la TV.", "In the evening I watch TV."],
        ["leggere", "to read", "Leggo il menù.", "I'm reading the menu."],
        ["cucinare", "to cook", "Mi piace cucinare per gli amici.", "I like cooking for friends."],
        ["la televisione", "television, TV", "Mio padre guarda molto la televisione.", "My father watches a lot of television."],
        ["la ginnastica", "exercises, gym", "Faccio ginnastica in palestra.", "I do exercises at the gym."],
        ["la musica", "music", "Ti piace la musica italiana?", "Do you like Italian music?"],
        ["il tennis", "tennis", "Gioco a tennis con mio fratello.", "I play tennis with my brother."],
        ["il nuoto", "swimming", "Sara ama il nuoto.", "Sara loves swimming."],
        ["la corsa", "running", "La corsa è il mio sport preferito.", "Running is my favourite sport."],
        ["lo yoga", "yoga", "Per me lo yoga è difficile.", "For me yoga is difficult."],
        ["ballare", "to dance", "Elena balla molto bene.", "Elena dances very well."],
        ["suonare", "to play (an instrument)", "Il mio amico suona in un ristorante.", "My friend plays in a restaurant."],
        ["dipingere", "to paint", "Laura dipinge a casa nel tempo libero.", "Laura paints at home in her free time."],
        ["il cinema", "cinema", "Andiamo al cinema?", "Shall we go to the cinema?"],
        ["andare", "to go", "Vado a casa.", "I'm going home."],
        ["uscire", "to go out", "Esco con gli amici.", "I'm going out with friends."],
        ["il fine settimana", "weekend", "Il fine settimana non lavoro.", "I don't work at the weekend."],
        ["stasera", "this evening, tonight", "Che cosa fai stasera?", "What are you doing this evening?"],
        ["domani", "tomorrow", "Domani andiamo al ristorante.", "Tomorrow we're going to the restaurant."],
        ["il mare", "sea, seaside", "Il mare è bello.", "The sea is beautiful."],
        ["il weekend", "weekend (from English)", "Il weekend Carla cucina per la famiglia.", "At the weekend Carla cooks for the family."],
        ["il film", "film", "Guardiamo un film stasera?", "Shall we watch a film tonight?"],
        ["il teatro", "theatre", "Andiamo a teatro domani?", "Shall we go to the theatre tomorrow?"],
        ["il concerto", "concert", "Il concerto è sabato.", "The concert is on Saturday."],
        ["lo spettacolo", "show", "Lo spettacolo è molto bello.", "The show is very good."],
        ["la discoteca", "nightclub", "Laura e Silvia vanno in discoteca.", "Laura and Silvia are going to a nightclub."],
        ["la mostra", "exhibition", "La mostra è in centro.", "The exhibition is in the centre."],
        ["amare", "to love", "Giulia ama il cinema.", "Giulia loves the cinema."],
        ["interessante", "interesting", "Il libro è molto interessante.", "The book is very interesting."],
        ["preferito", "favourite", "Qual è il tuo film preferito?", "What is your favourite film?"],
        ["invece", "instead, on the other hand", "Io vado al cinema, Tom invece gioca a calcio.", "I'm going to the cinema; Tom, on the other hand, is playing football."],
        ["odiare", "to hate", "Mio fratello odia il calcio.", "My brother hates football."],
        ["noioso", "boring", "Per me il tennis è noioso.", "For me tennis is boring."],
        ["tanto", "a lot", "Mi piace tanto ballare.", "I like dancing a lot."],
        ["per niente", "not at all", "Lo yoga non mi piace per niente.", "I don't like yoga at all."]
      ],
      grammar: [
        {
          h: "Mi piace, mi piacciono",
          table: [
            ["mi piace", "mi piacciono", "I like"],
            ["ti piace", "ti piacciono", "you like"],
            ["gli piace", "gli piacciono", "he likes"],
            ["le piace", "le piacciono", "she likes"],
            ["Le piace", "Le piacciono", "you like (formal)"],
            ["ci piace", "ci piacciono", "we like"],
            ["vi piace", "vi piacciono", "you (plural) like"],
            ["gli piace (a loro)", "gli piacciono (a loro)", "they like"]
          ],
          tcols: "iie",
          body: "To say you like something, Italian says that the thing is pleasing to you: the thing liked is the subject. Use **piace** with a singular noun or with a verb in the infinitive (**Mi piace il teatro**, **Mi piace ballare**) and **piacciono** with a plural noun (**Mi piacciono i film**).\n\nThe noun keeps its article: **Mi piace la musica**. Names of cities take no article: **Mi piace Bologna**. For the negative, **non** goes before the pronoun: **Non mi piace il calcio**.\n\nThe pronoun shows who likes it: **mi** (I), **ti** (you), **gli** (he), **le** (she), **Le** (you, formal). For we and you (plural) use **ci piace** and **vi piace**. For they use **gli piace** (it pleases them); in writing you also find **a loro piace**.\n\nWith a name, use **a**: **A Tom piace leggere**, **A Giulia piacciono i film**.",
          examples: [
            ["Mi piace cucinare la pasta.", "I like cooking pasta."],
            ["Non mi piacciono i film noiosi.", "I don't like boring films."],
            ["Ti piace il teatro?", "Do you like the theatre?"],
            ["A Marco piace molto la musica.", "Marco likes music a lot."]
          ]
        },
        {
          h: "A me, a te, a lui, a lei; anche a me, neanche a me",
          table: [
            ["a me", "to me", "A me piace il calcio."],
            ["a te", "to you", "E a te?"],
            ["a lui", "to him", "A lui non piace nuotare."],
            ["a lei", "to her", "A lei piacciono i libri."],
            ["anche a me", "me too", "Mi piace il cinema. - Anche a me."],
            ["neanche a me", "me neither", "Non mi piace il calcio. - Neanche a me."],
            ["con me, con te, con lui, con lei", "with me, you, him, her", "Giochi con me?"]
          ],
          tcols: "iei",
          body: "After **a** Italian uses the stressed forms **me**, **te**, **lui**, **lei**. Use them for contrast and in short answers: **A me piace il calcio, a lei no.** **E a te?**\n\nTo agree with a like, say **Anche a me** (me too); to agree with a dislike, say **Neanche a me** (me neither). To disagree, say **A me no** after a like and **A me sì** after a dislike. Use one form or the other, never both: say **a me piace** or **mi piace**, never \"a me mi piace\".\n\nThe same forms follow other prepositions: **con me**, **con te**, **con lui**, **con lei**, **per te**. **Con noi**, **con voi** and **con loro** work the same way, as in **Vieni con noi?**\n\n**Anch'io** (me too) answers a verb other than piacere: **Gioco a tennis. - Anch'io.**",
          examples: [["Mi piace lo yoga. - Anche a me.", "I like yoga. - Me too."], ["Non mi piace la corsa. - Neanche a me.", "I don't like running. - Me neither."], ["Fai una passeggiata con me?", "Will you go for a walk with me?"]]
        },
        {
          h: "Andare and uscire; where you go",
          table: [["io", "vado", "esco"], ["tu", "vai", "esci"], ["lui / lei / Lei", "va", "esce"], ["noi", "andiamo", "usciamo"], ["voi", "andate", "uscite"], ["loro", "vanno", "escono"]],
          tcols: "sii",
          verb: ["andare", "uscire"],
          body: "**Andare** (to go) and **uscire** (to go out) are irregular: learn the forms in the table by heart.\n\nWith **andare** use **a** + a city (**Vado a Roma**) and **a casa** (**Vado a casa**), and **in** + a country (**Vado in Spagna**). Learn these as fixed phrases: **in palestra**, **in centro**, **al cinema**, **al mare**, **al ristorante**.\n\n**Uscire** means to go out. To say who with, use **con** + the person: **Esco con Marco**, **Esci con Giulia?**",
          examples: [
            ["Dove vai, Paola? - Vado in centro.", "Where are you going, Paola? - I'm going to the centre."],
            ["Stasera esco con Carla e Silvia.", "Tonight I'm going out with Carla and Silvia."],
            ["Sabato andiamo al mare?", "Shall we go to the seaside on Saturday?"],
            ["I miei genitori vanno in Spagna.", "My parents are going to Spain."]
          ]
        }
      ],
      phrases: [
        ["Che cosa ti piace fare?", "What do you like doing?"],
        ["Mi piace molto ascoltare la musica.", "I really like listening to music."],
        ["Odio i film lunghi.", "I hate long films."],
        ["Anche a me piace il teatro.", "I like the theatre too."],
        ["Neanche a me piace la televisione.", "I don't like television either."],
        ["Vieni con noi?", "Are you coming with us?"],
        ["Dove vai stasera?", "Where are you going tonight?"],
        ["Esci con noi stasera?", "Are you going out with us tonight?"],
        ["Qual è il tuo sport preferito?", "What is your favourite sport?"],
        ["Che cosa fai nel tempo libero?", "What do you do in your free time?"],
        ["Oggi mangiamo al ristorante?", "Shall we eat at the restaurant today?"],
        ["Stasera preferisco cucinare a casa.", "Tonight I prefer to cook at home."],
        ["Mio fratello ama il calcio.", "My brother loves football."],
        ["Mia sorella fa molto sport.", "My sister does a lot of sport."],
        ["Il film è interessante?", "Is the film interesting?"],
        ["Per me è molto noioso.", "For me it's very boring."],
        ["A me sì, molto!", "I do, a lot!"],
        ["A me no, preferisco il teatro.", "I don't, I prefer the theatre."],
        ["Andiamo al cinema con gli amici?", "Shall we go to the cinema with our friends?"],
        ["Ti piacciono i concerti?", "Do you like concerts?"]
      ],
      dialogue: {
        title: "Che cosa fai il fine settimana?",
        setting: "The school café: Giulia and Tom talk about what they like and about their weekend.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Tom, che cosa fai sabato?", "Tom, what are you doing on Saturday?"],
          ["Tom", "Gioco a calcio con gli amici. Ti piace il calcio?", "I'm playing football with my friends. Do you like football?"],
          ["Giulia", "No, non mi piace per niente. Sabato vado in palestra.", "No, I don't like it at all. On Saturday I'm going to the gym."],
          ["Tom", "Io invece non vado in palestra. Mi piace leggere e guardare la televisione.", "I, on the other hand, don't go to the gym. I like reading and watching television."],
          ["Giulia", "Guardare la televisione? A me no. Preferisco uscire.", "Watching television? Not me. I prefer going out."],
          ["Tom", "Io domenica non esco: leggo un libro a casa. E tu?", "On Sunday I'm not going out: I'm reading a book at home. And you?"],
          ["Giulia", "Io esco con Pablo e Ana: andiamo al cinema. Mi piace tanto il cinema!", "I'm going out with Pablo and Ana: we're going to the cinema. I like the cinema so much!"],
          ["Tom", "Anche a me! E mi piacciono molto i film italiani.", "Me too! And I really like Italian films."],
          ["Giulia", "Domenica c'è un film italiano. Vieni con noi?", "On Sunday there's an Italian film. Are you coming with us?"],
          ["Tom", "Sì, certo! Grazie, Giulia.", "Yes, of course! Thanks, Giulia."]
        ],
        questions: []
      },
      drills: [],
      pratica: {
        title: "L'iscrizione in palestra",
        setting: "The desk of the Palestra Energia: Tom wants to sign up for a course.",
        cast: { Impiegato: "m", Tom: "m" },
        learner: "Tom",
        lines: [
          ["Impiegato", "Buongiorno, mi dica.", "Good morning, how can I help?"],
          ["Tom", "Buongiorno. Vorrei fare l'iscrizione a un corso.", "Good morning. I'd like to sign up for a course."],
          ["Impiegato", "Certo. Che cosa Le piace fare?", "Of course. What do you like doing?"],
          ["Tom", "Mi piace molto il nuoto. C'è un corso di nuoto?", "I like swimming a lot. Is there a swimming course?"],
          ["Impiegato", "Sì, ecco i corsi: il nuoto è martedì e giovedì.", "Yes, here are the courses: swimming is on Tuesday and Thursday."],
          ["Tom", "Preferisco giovedì. Quanto costa?", "I prefer Thursday. How much is it?"],
          ["Impiegato", "Otto lezioni costano 40 euro. Il Suo cognome e il Suo numero di telefono, per favore?", "Eight lessons cost 40 euros. Your surname and your telephone number, please?"],
          ["Tom", "Harris, H-A-R-R-I-S. Il mio numero è 347 555 0119.", "Harris, H-A-R-R-I-S. My number is 347 555 0119."],
          ["Impiegato", "Grazie. Per giovedì: la Sua carta d'identità e una bottiglia d'acqua.", "Thank you. For Thursday: your identity card and a bottle of water."],
          ["Tom", "Va bene, grazie. Arrivederci!", "All right, thank you. Goodbye!"]
        ],
        phrases: [
          ["Saying you want to sign up", "Vorrei fare l'iscrizione al corso di yoga.", "I'd like to sign up for the yoga course."],
          ["Asking which courses there are", "Quali corsi ci sono in palestra?", "Which courses are there at the gym?"],
          ["Saying what you like doing", "Mi piace molto nuotare.", "I really like swimming."],
          ["Asking which day a course is", "In che giorno c'è il corso di yoga?", "What day is the yoga course on?"],
          ["Asking the price", "Quanto costa il corso di nuoto?", "How much is the swimming course?"],
          ["Asking someone formally what they like", "Le piace lo yoga?", "Do you like yoga?"],
          ["Saying you prefer another day", "Lunedì no, preferisco giovedì.", "Not Monday, I prefer Thursday."],
          ["Asking for the form", "Mi dà il modulo, per favore?", "Can you give me the form, please?"]
        ]
      },
      realia: [
        {
          type: "table",
          title: "Palestra Energia: i corsi",
          head: ["Corso", "Giorni", "Ora", "Sala"],
          rows: [
            ["Yoga", "lunedì e giovedì", "18:30", "Sala 1"],
            ["Ginnastica", "martedì e venerdì", "19:00", "Sala 2"],
            ["Ginnastica dolce", "mercoledì", "10:00", "Sala 2"],
            ["Nuoto", "martedì e giovedì", "20:00", "Piscina"],
            ["Ginnastica per bambini", "sabato", "11:00", "Sala 1"]
          ],
          en: "Palestra Energia: the courses\nCourse | Days | Time | Room\nYoga | Monday and Thursday | 18:30 | Room 1\nExercises | Tuesday and Friday | 19:00 | Room 2\nGentle exercises | Wednesday | 10:00 | Room 2\nSwimming | Tuesday and Thursday | 20:00 | Pool\nExercises for children | Saturday | 11:00 | Room 1"
        },
        {
          type: "form",
          title: "Palestra Energia: modulo di iscrizione",
          source: "Mi chiamo Tom Harris. La mia data di nascita è 23/09/2000 e il mio luogo di nascita è Boston. Abito in via Irnerio 15, 40126 Bologna. Il mio cellulare è 347 555 0119 e la mia e-mail è tom.harris@example.com. Mi piace nuotare: vorrei fare il corso di nuoto.",
          en: "My name is Tom Harris. My date of birth is 23/09/2000 and my place of birth is Boston. I live at via Irnerio 15, 40126 Bologna. My mobile is 347 555 0119 and my e-mail is tom.harris@example.com. I like swimming: I'd like to do the swimming course."
        },
        {
          type: "notice",
          title: "Concerto",
          lines: ["CONCERTO DI MUSICA ITALIANA", "Suonano i musicisti dell'Università di Bologna.", "Sabato, 21:00", "Piazza Maggiore", "Ingresso libero", "Vi piace la musica? Vi aspettiamo!"],
          en: "Concert\nCONCERT OF ITALIAN MUSIC\nMusicians from the University of Bologna are playing.\nSaturday, 21:00\nPiazza Maggiore\nFree entry\nDo you like music? We look forward to seeing you!"
        }
      ],
      reading: {
        title: "Vieni con noi?",
        text: "Ciao Pablo!\n\nOggi è sabato e non lavoro. Gioco a calcio con gli amici: mi piace tanto il calcio! Stasera, invece, vado al cinema con Giulia. A lei piacciono i film italiani, e anche a me.\n\nDomani, domenica, non esco. Leggo un libro, ascolto musica e faccio una passeggiata in centro. La televisione non mi piace per niente: preferisco i libri.\n\nE tu, che cosa fai stasera? Ti piace il cinema? Vieni con noi?\n\nA presto,\nTom",
        en: "Hi Pablo!\n\nToday is Saturday and I'm not working. I'm playing football with my friends: I like football so much! This evening, on the other hand, I'm going to the cinema with Giulia. She likes Italian films, and so do I.\n\nTomorrow, Sunday, I'm not going out. I'm reading a book, listening to music and going for a walk in the centre. I don't like television at all: I prefer books.\n\nAnd you, what are you doing this evening? Do you like the cinema? Are you coming with us?\n\nSee you soon,\nTom",
        questions: []
      },
      writing: {
        prompt: "Write a short message to a new Italian friend about your free time. Say what you like doing, where you go and who with, and ask what they do.",
        words: [20, 40],
        model: "Ciao Chiara! Nel tempo libero mi piace molto nuotare e leggere. Sabato vado al mare con mia sorella. Domenica esco con gli amici: andiamo a teatro. Non mi piace la televisione. E tu, che cosa fai?"
      },
      writing2: { kind: "form", realia: 1, prompt: "Fill in the gym's sign-up form with your own details and the course you choose from the timetable." },
      speaking: {
        prompt: "Talk about what you do at the weekend.",
        points: ["Sports or activities you do", "Whether you go out and with whom", "What you do on Sundays", "Something you do not like"],
        model: "Il fine settimana faccio molto sport: gioco a tennis e vado in palestra. Sabato esco con gli amici e andiamo al cinema. Domenica sono a casa: cucino e ascolto musica. Non mi piacciono le discoteche."
      },
      roleplay: {
        scenario: "An Italian friend asks what you do in your free time. Tell them about your hobbies and which ones you like most, ask about theirs, and accept an invitation to do something together.",
        role: "a sporty, sociable Italian friend who likes making plans",
        starter: "Ciao! Che cosa ti piace fare nel fine settimana?"
      },
      culture: "In many Italian towns people of all ages go out for la passeggiata, a slow early-evening stroll through the centre to see friends and be seen. And when Italians say calcio they mean football (soccer), the national passion."
    },
    {
      id: "a1-10",
      title: "Sei libero sabato?",
      subtitle: "Invitations, plans and good wishes",
      goals: ["Invite someone and accept or refuse politely", "Say what you must, can and want to do", "Fix a day and move a meeting", "Say why, with perché", "Give good wishes for a birthday or a festival"],
      fields: [
        { en: "parties and invitations", from: 0, to: 12 },
        { en: "wishes, festivals and the calendar", from: 13, to: 25 },
        { en: "plans and replies", from: 26, to: 39 }
      ],
      vocab: [
        ["la festa", "party", "Sabato c'è una festa a casa mia.", "On Saturday there's a party at my place."],
        ["il compleanno", "birthday", "Domani è il mio compleanno.", "Tomorrow is my birthday."],
        ["il regalo", "present, gift", "Compro un regalo per mia madre.", "I'm buying a present for my mother."],
        ["portare", "to bring", "Porto una bottiglia di vino.", "I'll bring a bottle of wine."],
        ["venire", "to come", "Vieni con noi?", "Are you coming with us?"],
        ["comprare", "to buy", "Compro il pane.", "I'm buying the bread."],
        ["la torta", "cake", "Mia madre fa sempre una torta per il mio compleanno.", "My mother always makes a cake for my birthday."],
        ["ricevere", "to receive", "A Natale ricevo molti regali.", "At Christmas I receive a lot of presents."],
        ["spegnere le candeline", "to blow out the candles", "Giulia spegne le candeline sulla torta.", "Giulia blows out the candles on the cake."],
        ["festeggiare", "to celebrate", "Festeggiamo il compleanno di Sara al ristorante.", "We're celebrating Sara's birthday at the restaurant."],
        ["preparare", "to prepare", "Sabato preparo la cena per i miei amici.", "On Saturday I'm preparing dinner for my friends."],
        ["invitare", "to invite", "Invito i miei amici a cena.", "I'm inviting my friends to dinner."],
        ["l'invito", "invitation", "Grazie per l'invito!", "Thanks for the invitation!"],
        ["il mese", "month", "Un anno ha dodici mesi.", "A year has twelve months."],
        ["il brindisi", "toast, a drink to someone", "Facciamo un brindisi a Giulia!", "Let's drink a toast to Giulia!"],
        ["il Capodanno", "New Year's Day", "A Capodanno non lavoro.", "On New Year's Day I don't work."],
        ["l'Epifania", "Epiphany", "L'Epifania è una festa tradizionale italiana.", "Epiphany is a traditional Italian holiday."],
        ["la Pasqua", "Easter", "A Pasqua pranziamo con i nonni.", "At Easter we have lunch with our grandparents."],
        ["il Ferragosto", "15 August holiday", "A Ferragosto molte persone vanno al mare.", "At Ferragosto a lot of people go to the seaside."],
        ["il Natale", "Christmas", "Il Natale è la mia festa preferita.", "Christmas is my favourite holiday."],
        ["gli auguri", "best wishes", "Tanti auguri per il tuo compleanno!", "Best wishes for your birthday!"],
        ["tradizionale", "traditional", "A Natale mangiamo un dolce tradizionale.", "At Christmas we eat a traditional dessert."],
        ["il Carnevale", "Carnival", "Il Carnevale è una festa allegra.", "Carnival is a cheerful festival."],
        ["la tradizione", "tradition", "Cenare insieme a Natale è una tradizione di famiglia.", "Having dinner together at Christmas is a family tradition."],
        ["buon compleanno", "happy birthday", "Buon compleanno, Giulia!", "Happy birthday, Giulia!"],
        ["cin cin", "cheers", "Cin cin, e buon compleanno!", "Cheers, and happy birthday!"],
        ["dovere", "to have to, must", "Devo lavorare domani.", "I have to work tomorrow."],
        ["potere", "can, to be able to", "Posso venire con mia sorella?", "Can I come with my sister?"],
        ["volere", "to want", "Voglio parlare bene l'italiano.", "I want to speak Italian well."],
        ["libero", "free", "Sei libero sabato sera?", "Are you free on Saturday evening?"],
        ["impegnato", "busy", "Domani sono impegnato.", "I'm busy tomorrow."],
        ["insieme", "together", "Ceniamo insieme?", "Shall we have dinner together?"],
        ["mi dispiace", "I'm sorry", "Mi dispiace, non posso.", "I'm sorry, I can't."],
        ["volentieri", "gladly, with pleasure", "Vieni con noi? - Volentieri!", "Are you coming with us? - Gladly!"],
        ["d'accordo", "OK, agreed", "D'accordo, a sabato!", "OK, see you on Saturday!"],
        ["stare", "to stay; to be (feeling)", "Oggi sto a casa.", "Today I'm staying at home."],
        ["prossimo", "next", "Sabato prossimo andiamo al mare.", "Next Saturday we're going to the seaside."],
        ["il programma", "plan", "Qual è il programma per stasera?", "What's the plan for this evening?"],
        ["purtroppo", "unfortunately", "Purtroppo sabato devo lavorare.", "Unfortunately I have to work on Saturday."],
        ["perfetto", "perfect", "Venerdì alle sei? Perfetto!", "Friday at six? Perfect!"]
      ],
      grammar: [
        {
          h: "Dovere, potere, volere + infinitive",
          table: [
            ["io", "devo", "posso", "voglio"],
            ["tu", "devi", "puoi", "vuoi"],
            ["lui / lei / Lei", "deve", "può", "vuole"],
            ["noi", "dobbiamo", "possiamo", "vogliamo"],
            ["voi", "dovete", "potete", "volete"],
            ["loro", "devono", "possono", "vogliono"]
          ],
          tcols: "siii",
          verb: ["dovere", "potere", "volere"],
          body: "**Dovere** (*to have to, must*), **potere** (*can, to be able to*) and **volere** (*to want*) are three irregular verbs. A second verb in the infinitive follows them directly, with no word in between: **Devo lavorare**, **Puoi venire**, **Vogliamo mangiare**.\n\n**Posso ...?** asks permission: **Posso pagare con la carta di credito?** **Vuoi ...?** invites: **Vuoi venire a cena?**\n\n**Non devo** often means *I don't have to*: **Domani non devo lavorare** (*I don't have to work tomorrow*). In a rule it means *must not*: **Non devi parlare durante l'esame** (*you must not talk during the exam*). The situation tells you which.\n\n**Volere** can also take a noun: **Voglio un gelato**. But to order, say **vorrei** (*I would like*): it is softer and more polite than **voglio**: **Vorrei un cappuccino, per favore.**",
          examples: [
            ["Vuoi venire alla festa di Giulia?", "Do you want to come to Giulia's party?"],
            ["Non posso uscire stasera: devo studiare.", "I can't go out this evening: I have to study."],
            ["Possiamo andare al cinema domani.", "We can go to the cinema tomorrow."],
            ["Pablo e Ana vogliono festeggiare il Natale in Italia.", "Pablo and Ana want to celebrate Christmas in Italy."]
          ]
        },
        {
          h: "Venire and stare",
          table: [["io", "vengo", "sto"], ["tu", "vieni", "stai"], ["lui / lei / Lei", "viene", "sta"], ["noi", "veniamo", "stiamo"], ["voi", "venite", "state"], ["loro", "vengono", "stanno"]],
          tcols: "sii",
          verb: ["venire", "stare"],
          body: "**Venire** (*to come*) and **stare** (*to stay*) are two irregular verbs: learn all six forms in the table.\n\nWith a place, **venire** takes the same small words as **andare**: **a** with a city or an event (**Vengo a Bologna**, **Vieni alla festa?**), **in** with a country (**Vengo in Italia**). To say who you come with, use **con**: **Vengo con mia sorella**.\n\n**Stare** means *to stay*, to be in a place for a while: **Sto a casa**. It is also the verb of **Come stai?** - **Sto bene**, which you know from Unit 1.",
          examples: [
            ["Sabato? Sì, vengo volentieri!", "Saturday? Yes, I'd love to come!"],
            ["Chi viene alla festa?", "Who's coming to the party?"],
            ["Domenica stiamo a casa con i bambini.", "On Sunday we're staying at home with the children."],
            ["Venite al cinema con noi stasera?", "Are you (plural) coming to the cinema with us this evening?"]
          ]
        },
        {
          h: "When and why: sabato or il sabato, fra due giorni, perché",
          table: [
            ["sabato", "on Saturday (this one)", "Sabato faccio una festa."],
            ["il sabato", "on Saturdays", "Il sabato gioco a calcio."],
            ["stasera", "this evening", "Stasera sto a casa."],
            ["domani", "tomorrow", "Domani devo lavorare."],
            ["fra due giorni", "in two days", "La festa è fra due giorni."],
            ["Perché? - Perché ...", "Why? - Because ...", "Perché non vieni? - Perché devo studiare."]
          ],
          tcols: "iei",
          body: "A day without the article means one particular day, usually the next one: **Sabato faccio una festa** (*this Saturday*). With the article it means every week: **Il sabato gioco a calcio** (*on Saturdays*). All the days are masculine except **la domenica**.\n\nOther time words work the same way, with the present tense: **stasera** (*this evening*), **domani** (*tomorrow*), **dopodomani** (*the day after tomorrow*), and **fra** + a time: **fra due giorni** (*in two days*). The present with one of these words says what is going to happen.\n\n**Perché?** asks *why?*, and the answer starts with the same word, **perché** (*because*): **Perché stai a casa? - Perché devo lavorare.**\n\nThe date of an event is **il** + number + month: **il quindici giugno**. Unit 17 has the rules.",
          examples: [
            ["Sabato vado al mare, ma il sabato di solito lavoro.", "This Saturday I'm going to the seaside, but on Saturdays I usually work."],
            ["Domani sera usciamo con Marco.", "Tomorrow evening we're going out with Marco."],
            ["Fra tre giorni è Natale.", "Christmas is in three days."],
            ["Perché stai a casa stasera? - Perché sto male.", "Why are you staying at home this evening? - Because I'm not well."]
          ]
        }
      ],
      phrases: [
        ["Vuoi venire al cinema stasera?", "Do you want to come to the cinema tonight?"],
        ["Stasera devo lavorare.", "I have to work tonight."],
        ["Possiamo cenare insieme sabato?", "Can we have dinner together on Saturday?"],
        ["Il mio compleanno è il dodici marzo.", "My birthday is on the twelfth of March."],
        ["Sei libero domenica pomeriggio?", "Are you free on Sunday afternoon?"],
        ["Devo studiare, ma domani sono libero.", "I have to study, but tomorrow I'm free."],
        ["Vuoi fare una passeggiata insieme?", "Do you want to go for a walk together?"],
        ["Sabato sono impegnata, mi dispiace.", "I'm busy on Saturday, I'm sorry."],
        ["Buon Natale e buon anno!", "Merry Christmas and Happy New Year!"],
        ["Hai un programma per il fine settimana?", "Do you have a plan for the weekend?"],
        ["Grazie per l'invito, vengo volentieri!", "Thanks for the invitation, I'd love to come!"],
        ["Purtroppo venerdì sera non posso uscire.", "Unfortunately I can't go out on Friday evening."],
        ["Che cosa fai dopodomani?", "What are you doing the day after tomorrow?"],
        ["A che ora comincia la festa?", "What time does the party start?"],
        ["Porto il vino o il dolce?", "Shall I bring the wine or the dessert?"],
        ["Perché non vieni al mare con noi?", "Why don't you come to the seaside with us?"],
        ["Posso venire, ma un po' tardi.", "I can come, but a bit late."],
        ["Facciamo un brindisi! Cin cin!", "Let's drink a toast! Cheers!"],
        ["Domani esco con mia sorella.", "Tomorrow I'm going out with my sister."],
        ["Ci vediamo venerdì alle sei?", "Shall we meet on Friday at six?"]
      ],
      dialogue: {
        title: "Un invito per Tom",
        setting: "Giulia meets Tom at the school.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Tom", "Ciao, Giulia! Come stai?", "Hi, Giulia! How are you?"],
          ["Giulia", "Bene, grazie! Tom, sei libero sabato quindici giugno?", "Fine, thanks! Tom, are you free on Saturday the fifteenth of June?"],
          ["Tom", "Sì, sono libero. Perché?", "Yes, I'm free. Why?"],
          ["Giulia", "Festeggio il mio compleanno con una festa a casa mia. Vuoi venire?", "I'm celebrating my birthday with a party at my place. Do you want to come?"],
          ["Tom", "Certo, vengo! A che ora comincia?", "Of course, I'm coming! What time does it start?"],
          ["Giulia", "Alle 8 di sera. Se vuoi, puoi venire con un amico.", "At 8 in the evening. If you want, you can come with a friend."],
          ["Tom", "Grazie! Posso preparare una torta?", "Thanks! Can I make a cake?"],
          ["Giulia", "Una torta? Perfetto! Ma non devi portare un regalo.", "A cake? Perfect! But you don't have to bring a present."],
          ["Tom", "D'accordo, come vuoi.", "OK, as you like."],
          ["Giulia", "E domenica vuoi venire al mare con me?", "And on Sunday do you want to come to the seaside with me?"],
          ["Tom", "Volentieri! A sabato, Giulia!", "Gladly! See you on Saturday, Giulia!"],
          ["Giulia", "A sabato, ciao!", "See you on Saturday, bye!"]
        ],
        questions: []
      },
      drills: [],
      pratica: {
        title: "Possiamo fare venerdì?",
        setting: "Marco calls Emma back after his voicemail. They were going to meet on Thursday to practise English and Italian, and now they move the meeting to Friday.",
        cast: { Marco: "m", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Marco", "Ciao Emma, sono Marco. Ti telefono per l'appuntamento di giovedì.", "Hi Emma, it's Marco. I'm calling about Thursday's meeting."],
          ["Emma", "Ciao, Marco! Che cosa c'è?", "Hi, Marco! What's up?"],
          ["Marco", "Giovedì non posso, perché devo studiare per un esame. Possiamo fare venerdì alle 5?", "I can't on Thursday, because I have to study for an exam. Can we make it Friday at 5?"],
          ["Emma", "Venerdì alle 5 non posso, perché devo andare a prendere mia sorella. Sei libero alle 10 di mattina?", "I can't on Friday at 5, because I have to go and pick up my sister. Are you free at 10 in the morning?"],
          ["Marco", "Sì, alle 10 sono libero. Ci vediamo al Bar Roma?", "Yes, I'm free at 10. Shall we meet at the Bar Roma?"],
          ["Emma", "Perfetto, al Bar Roma alle 10. E sabato vieni alla festa di Giulia?", "Perfect, at the Bar Roma at 10. And are you coming to Giulia's party on Saturday?"],
          ["Marco", "Certo, vengo! Tu vieni con tua sorella?", "Of course, I'm coming! Are you coming with your sister?"],
          ["Emma", "Sì, veniamo insieme. A venerdì, Marco!", "Yes, we're coming together. See you on Friday, Marco!"],
          ["Marco", "A venerdì, ciao!", "See you on Friday, bye!"]
        ],
        phrases: [
          ["Saying you cannot make it", "Giovedì non posso venire.", "I can't come on Thursday."],
          ["Giving a reason", "Non posso, perché ho un esame.", "I can't, because I have an exam."],
          ["Proposing another day", "Possiamo fare venerdì invece?", "Can we make it Friday instead?"],
          ["Asking if someone is free", "Sei libera venerdì mattina?", "Are you free on Friday morning?"],
          ["Accepting", "D'accordo, per me va bene.", "OK, that's fine for me."],
          ["Refusing with regret", "Mi dispiace, venerdì pomeriggio sono impegnata.", "I'm sorry, I'm busy on Friday afternoon."],
          ["Fixing the hour and the place", "Ci vediamo alle dieci al bar.", "Let's meet at ten at the café."],
          ["Saying see you on a day", "Ciao, a venerdì!", "Bye, see you on Friday!"]
        ]
      },
      realia: [
        {
          type: "card",
          title: "Festa di compleanno",
          rows: [["Quando", "Sabato 15 giugno, alle 8 di sera"], ["Dove", "Via Saragozza 31, Bologna"], ["Da portare", "Un dolce o una bottiglia di vino"], ["Telefono", "339 555 0173, aspetto la tua risposta!"]],
          en: "Birthday party\nWhen: Saturday 15 June, at 8 in the evening\nWhere: Via Saragozza 31, Bologna\nTo bring: A dessert or a bottle of wine\nTelephone: 339 555 0173, I'm waiting for your reply!"
        },
        {
          type: "card",
          title: "Buon compleanno!",
          rows: [["Per", "Giulia"], ["Auguri", "Tanti auguri per i tuoi 29 anni!"], ["Per te", "Una festa allegra e un anno felice!"], ["Firme", "Emma, Tom, Pablo e Ana"]],
          en: "Happy birthday!\nTo: Giulia\nWishes: Best wishes on your 29th birthday!\nFor you: A cheerful party and a happy year!\nSignatures: Emma, Tom, Pablo and Ana"
        }
      ],
      listen: [
        {
          kind: "voicemail",
          voice: "m",
          title: "Marco telefona a Emma",
          text: "Ciao Emma, sono Marco. Mi dispiace, giovedì non posso venire, perché ho un esame all'università e devo studiare. Possiamo fare venerdì alle cinque, come giovedì? Puoi telefonare stasera? Grazie, ciao!",
          en: "Hi Emma, it's Marco. I'm sorry, I can't come on Thursday, because I have an exam at the university and I have to study. Can we make it Friday at five, like Thursday? Can you call this evening? Thanks, bye!"
        }
      ],
      reading: {
        title: "Un invito",
        text: "Ciao Emma!\n\nSabato quindici giugno è il mio compleanno e voglio fare una festa a casa mia, in giardino. Vuoi venire? Puoi portare anche tua sorella.\n\nLa festa comincia alle otto. Non devi portare un regalo, ma puoi portare un dolce o una bottiglia di vino. Vengono anche Tom e Marco.\n\nDomenica voglio andare al mare con Tom. Sei libera? Possiamo andare insieme.\n\nA presto,\nGiulia",
        en: "Hi Emma!\n\nSaturday the fifteenth of June is my birthday and I want to have a party at my place, in the garden. Do you want to come? You can bring your sister too.\n\nThe party starts at eight. You don't have to bring a present, but you can bring a dessert or a bottle of wine. Tom and Marco are coming too.\n\nOn Sunday I want to go to the seaside with Tom. Are you free? We can go together.\n\nSee you soon,\nGiulia",
        questions: []
      },
      writing: {
        prompt: "An Italian friend has invited you to a party on Saturday, but you cannot go. Write a short reply: thank them, say why you can't come and suggest doing something together on another day.",
        words: [20, 40],
        model: "Ciao Giulia, grazie! Mi dispiace, sabato non posso venire: devo lavorare la sera. Sei libera domenica? Possiamo pranzare insieme o andare al mare. Voglio portare un regalo per il tuo compleanno! D'accordo?"
      },
      writing2: {
        kind: "request",
        prompt: "Write an invitation to a party or a dinner: say what the occasion is, the day and the time, the place, and one thing the guest can bring (15-30 words).",
        words: [15, 30],
        model: "Ciao Laura! Sabato prossimo faccio una cena a casa mia per il mio compleanno. Comincia alle otto. Vuoi venire? Puoi portare il dolce. A presto!"
      },
      speaking: {
        prompt: "Talk about your birthday and your plans.",
        points: ["The date of your birthday", "What you want to do for it", "What you must and can do this weekend", "What you want to do next weekend"],
        model: "Il mio compleanno è il tre ottobre. Voglio fare una festa a casa con i miei amici. Sabato devo fare la spesa, ma domenica posso uscire. Il fine settimana prossimo voglio andare al mare con mia sorella."
      },
      roleplay: {
        scenario: "An Italian friend invites you to dinner. You can't make the first day they suggest, so explain why, propose another day and agree on a time.",
        role: "an Italian friend who wants to organise a dinner at home",
        starter: "Ciao! Sei libero sabato sera? Vuoi venire a cena a casa mia?"
      },
      culture: "The fifteenth of August is Ferragosto, the peak of the Italian summer holidays: many shops, offices and restaurants in the cities close, and half the country is at the seaside. When you are invited to dinner, it is usual to bring wine or a dessert."
    },
    {
      id: "a1-11",
      title: "Il mio quartiere",
      subtitle: "Places in town: what there is and where",
      goals: ["Name the places in a town", "Say what there is and is not in an area", "Say where a place is in relation to another", "Say whether there are many or few of something", "Ask for information at a tourist office"],
      qlang: "it",
      fields: [
        { en: "places", from: 0, to: 20 },
        { en: "describing a place", from: 21, to: 32 },
        { en: "position", from: 33, to: 43 }
      ],
      vocab: [
        ["la stazione", "station", "Scusi, dov'è la stazione?", "Excuse me, where is the station?"],
        ["la piazza", "square", "La piazza è molto bella.", "The square is very beautiful."],
        ["il centro", "city centre, downtown", "Abito in centro.", "I live in the centre."],
        ["il museo", "museum", "Il museo è in centro.", "The museum is in the centre."],
        ["la farmacia", "pharmacy", "C'è una farmacia qui vicino?", "Is there a pharmacy near here?"],
        ["il supermercato", "supermarket", "Dov'è il supermercato?", "Where is the supermarket?"],
        ["la banca", "bank", "Mia madre lavora in banca.", "My mother works in a bank."],
        ["l'albergo", "hotel", "L'albergo è in centro.", "The hotel is in the centre."],
        ["la fermata", "(bus) stop", "La fermata è a sinistra.", "The stop is on the left."],
        ["l'autobus", "bus", "L'autobus per il centro è qui.", "The bus to the centre is here."],
        ["lo stadio", "stadium", "Lo stadio è grande e moderno.", "The stadium is big and modern."],
        ["la chiesa", "church", "In piazza c'è una chiesa antica.", "There is an old church in the square."],
        ["il parcheggio", "car park", "Il parcheggio è dietro il supermercato.", "The car park is behind the supermarket."],
        ["il palazzo", "building, palace", "Il mio ufficio è in un palazzo moderno.", "My office is in a modern building."],
        ["il grattacielo", "skyscraper", "A Milano ci sono molti grattacieli.", "There are many skyscrapers in Milan."],
        ["il ponte", "bridge", "Il ponte è vecchio, ma è bello.", "The bridge is old, but it's beautiful."],
        ["il quartiere", "neighbourhood", "Abito in un quartiere vecchio.", "I live in an old neighbourhood."],
        ["il centro storico", "old town", "Il centro storico di Bologna è molto bello.", "Bologna's old town is very beautiful."],
        ["il parco", "park", "La domenica faccio una passeggiata al parco.", "On Sundays I go for a walk in the park."],
        ["la biblioteca", "library", "Studio in biblioteca il pomeriggio.", "I study in the library in the afternoon."],
        ["il comune", "town hall", "Il comune è in piazza, di fronte alla chiesa.", "The town hall is in the square, opposite the church."],
        ["vicino", "near, close", "La stazione è vicina.", "The station is close."],
        ["lontano", "far", "Il museo è lontano?", "Is the museum far?"],
        ["a piedi", "on foot", "Torno a casa a piedi.", "I go home on foot."],
        ["nuovo", "new", "Il supermercato è nuovo e molto grande.", "The supermarket is new and very big."],
        ["vecchio", "old", "Mio nonno abita in una casa vecchia.", "My grandfather lives in an old house."],
        ["brutto", "ugly", "Il grattacielo è alto e brutto.", "The skyscraper is tall and ugly."],
        ["la zona", "area", "In zona ci sono due farmacie.", "There are two pharmacies in the area."],
        ["antico", "old, ancient", "Il ponte è molto antico.", "The bridge is very old."],
        ["moderno", "modern", "La stazione è nuova e moderna.", "The station is new and modern."],
        ["il traffico", "traffic", "In centro c'è sempre traffico.", "There is always traffic in the centre."],
        ["tranquillo", "quiet, peaceful", "La sera il parco è tranquillo.", "In the evening the park is quiet."],
        ["vivace", "lively", "Il quartiere è vivace: ci sono molti bar.", "The neighbourhood is lively: there are many cafés."],
        ["a destra", "on the right, to the right", "La banca è a destra.", "The bank is on the right."],
        ["a sinistra", "on the left, to the left", "Il bar è a sinistra.", "The café is on the left."],
        ["accanto a", "next to", "La farmacia è accanto al supermercato.", "The pharmacy is next to the supermarket."],
        ["davanti a", "in front of", "Ti aspetto davanti al cinema.", "I'll wait for you in front of the cinema."],
        ["dietro", "behind", "Il giardino è dietro la casa.", "The garden is behind the house."],
        ["tra", "between", "La banca è tra il bar e la farmacia.", "The bank is between the café and the pharmacy."],
        ["di fronte a", "opposite", "La fermata è di fronte all'ospedale.", "The stop is opposite the hospital."],
        ["dentro", "inside", "Dentro il museo non c'è un bar.", "There isn't a café inside the museum."],
        ["lì", "there", "La palestra è lì, a destra.", "The gym is there, on the right."],
        ["fuori", "outside", "Il cane aspetta fuori.", "The dog is waiting outside."],
        ["in mezzo a", "in the middle of", "In mezzo alla piazza c'è un piccolo bar.", "In the middle of the square there's a small café."]
      ],
      grammar: [
        {
          h: "There is, there are: c'è, ci sono; molti, pochi",
          table: [
            ["c'è", "there is", "C'è un bar."],
            ["ci sono", "there are", "Ci sono due bar."],
            ["non c'è", "there isn't", "Non c'è un museo."],
            ["non ci sono", "there aren't", "Non ci sono ristoranti."],
            ["ci sono molti / molte", "there are many", "Ci sono molti negozi."],
            ["ci sono pochi / poche", "there are few", "Ci sono poche farmacie."]
          ],
          tcols: "iei",
          body: "Use **c'è** + a singular noun for *there is* and **ci sono** + a plural noun for *there are*. For a question, just change your intonation: **C'è una banca?** For the negative, put **non** in front: **non c'è**, **non ci sono**.\n\nDo not confuse **c'è** with **è**. **C'è** says that something exists somewhere; **è** says where a known thing is: **C'è un parco?** - **Sì, è lì, a destra.**\n\nTo say *many* or *few*, put **molti** or **pochi** before the noun. They agree with it: **molti negozi**, **molte chiese**, **pochi bar**, **poche farmacie**. Unit 14 has the whole family.",
          examples: [
            ["Scusi, c'è una farmacia in zona?", "Excuse me, is there a pharmacy in the area?"],
            ["In centro ci sono molti negozi e due musei.", "In the centre there are many shops and two museums."],
            ["Qui non c'è un parcheggio.", "There isn't a car park here."],
            ["C'è un supermercato? Sì, è accanto alla banca.", "Is there a supermarket? Yes, it's next to the bank."]
          ]
        },
        {
          h: "A + article: al, allo, all', alla, ai, agli, alle; and in centro, in banca",
          table: [
            ["a + il", "al", "al museo"],
            ["a + lo", "allo", "allo stadio"],
            ["a + l'", "all'", "all'ufficio turistico"],
            ["a + la", "alla", "alla stazione"],
            ["a + i", "ai", "ai musei"],
            ["a + gli", "agli", "agli studenti"],
            ["a + le", "alle", "alle fermate"]
          ],
          tcols: "iii",
          body: "**A** joins the article that follows it: **a + il** becomes **al**, **a + la** becomes **alla**, and so on. You already say **alle otto**, **all'una** and **al cinema**.\n\nWith everyday places there is no rule you can work out. Many take **in** without an article: **in centro**, **in piazza**, **in banca**, **in farmacia**, **in ufficio**, **in albergo**. A few take **a** alone: **a casa**, **a scuola**. Others take **a** + article: **al supermercato**, **al bar**, **alla stazione**. Learn each place together with its little word.\n\nWhen the place is named or described, the article comes back: **in banca**, but **alla banca di piazza della Pace**; **in albergo**, but **all'albergo Verdi**.",
          examples: [
            ["Il sabato vado al supermercato.", "On Saturdays I go to the supermarket."],
            ["Domani vado in farmacia.", "Tomorrow I'm going to the pharmacy."],
            ["Paola è a casa, ma Luigi è in ufficio.", "Paola is at home, but Luigi is at the office."],
            ["La domenica Chiara va ai concerti in piazza.", "On Sundays Chiara goes to the concerts in the square."]
          ]
        },
        {
          h: "Where things are: davanti a, dietro, accanto a, di fronte a, vicino a, lontano da, tra",
          table: [
            ["davanti a", "in front of", "davanti alla stazione"],
            ["dietro", "behind", "dietro la banca"],
            ["accanto a", "next to", "accanto al bar"],
            ["di fronte a", "opposite", "di fronte al museo"],
            ["vicino a", "near", "vicino alla piazza"],
            ["lontano da", "far from", "lontano da qui"],
            ["tra", "between", "tra la banca e il bar"],
            ["a destra, a sinistra", "on the right, on the left", "La fermata è a destra."]
          ],
          tcols: "iei",
          body: "Some position words are followed directly by the noun: **dietro la banca**, **dentro il museo** (*inside the museum*). Others need **a**, which joins the article: **accanto al bar**, **davanti alla stazione**, **di fronte al museo**, **vicino alla piazza**.\n\n**Lontano** takes **da**: **lontano da qui**, **lontano da via Roma**. **Tra** goes with two places joined by **e**: **tra la banca e il bar**.\n\n**A destra** and **a sinistra** say on which side: **La farmacia è a sinistra.** **Qui** means *here* and **lì** means *there*.",
          examples: [
            ["Il negozio di Elena è accanto alla farmacia.", "Elena's shop is next to the pharmacy."],
            ["Il bar è di fronte al comune.", "The café is opposite the town hall."],
            ["Il parcheggio è tra la chiesa e il parco.", "The car park is between the church and the park."],
            ["La palestra è vicino a casa mia, ma l'ufficio è lontano da qui.", "The gym is near my house, but the office is far from here."]
          ]
        }
      ],
      phrases: [
        ["Abito in un quartiere molto tranquillo.", "I live in a very quiet neighbourhood."],
        ["C'è un bancomat qui vicino?", "Is there a cash machine near here?"],
        ["Ci sono molti ristoranti in centro.", "There are many restaurants in the centre."],
        ["Qui ci sono pochi negozi.", "There are few shops here."],
        ["La fermata è davanti alla chiesa.", "The stop is in front of the church."],
        ["La farmacia chiude alle sette e mezza.", "The pharmacy closes at half past seven."],
        ["Scusi, è lontano il centro storico?", "Excuse me, is the old town far?"],
        ["No, è vicino: cinque minuti a piedi.", "No, it's close: five minutes on foot."],
        ["Vado in palestra ogni giorno.", "I go to the gym every day."],
        ["Il mio quartiere è bello e vivace.", "My neighbourhood is nice and lively."],
        ["La sera non c'è traffico.", "In the evening there's no traffic."],
        ["Il parco è grande e molto bello.", "The park is big and very beautiful."],
        ["Abiti vicino alla stazione?", "Do you live near the station?"],
        ["La mia casa è lontana da qui.", "My house is far from here."],
        ["Il ristorante è tra la banca e il cinema.", "The restaurant is between the bank and the cinema."],
        ["Dentro la stazione c'è un bar.", "There's a café inside the station."],
        ["Ci vediamo davanti al museo?", "Shall we meet in front of the museum?"],
        ["Andiamo al parco a piedi?", "Shall we go to the park on foot?"],
        ["Il palazzo di fronte è molto antico.", "The building opposite is very old."],
        ["Il negozio apre anche la domenica.", "The shop opens on Sundays too."]
      ],
      dialogue: {
        title: "Il quartiere di Giulia",
        setting: "On a Saturday morning Giulia and Tom walk along via Saragozza, the street where she lives.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Ecco la mia zona, Tom: via Saragozza.", "Here's my area, Tom: via Saragozza."],
          ["Tom", "È tranquilla! C'è un parco qui?", "It's quiet! Is there a park here?"],
          ["Giulia", "Sì, c'è un parco grande, vicino a casa mia.", "Yes, there's a big park, near my house."],
          ["Tom", "E ci sono negozi?", "And are there any shops?"],
          ["Giulia", "Pochi, ma c'è un supermercato: è lì, accanto alla banca.", "Few, but there's a supermarket: it's there, next to the bank."],
          ["Tom", "E dov'è la fermata?", "And where's the bus stop?"],
          ["Giulia", "In piazza, vicino alla farmacia. Per la scuola prendo il 25.", "In the square, near the pharmacy. To go to the school I take the 25."],
          ["Tom", "E la palestra dov'è?", "And where's the gym?"],
          ["Giulia", "È in via Mazzini, a destra: vado in palestra a piedi.", "It's in via Mazzini, on the right: I go to the gym on foot."],
          ["Tom", "E dov'è casa tua?", "And where's your house?"],
          ["Giulia", "Ecco, è il numero 31. Il Bar Sole è di fronte: è molto buono e ci sono sempre molte persone.", "Here it is, it's number 31. The Bar Sole is opposite: it's very good and there are always lots of people."],
          ["Tom", "Che bello! La zona mi piace molto.", "How lovely! I really like the area."]
        ],
        questions: []
      },
      drills: [],
      pratica: {
        title: "All'ufficio turistico",
        setting: "Emma goes to the tourist office in piazza Maggiore to ask what there is for her sister to do in the centre.",
        cast: { Impiegata: "f", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Emma", "Buongiorno. Che cosa c'è da fare in centro? È per mia sorella.", "Good morning. What is there to do in the centre? It's for my sister."],
          ["Impiegata", "Il centro storico è molto bello: ci sono palazzi antichi, molte chiese e il Museo civico.", "The old town is very beautiful: there are old buildings, many churches and the Museo civico."],
          ["Emma", "Il museo dov'è? Apre anche il lunedì?", "Where's the museum? Does it open on Mondays too?"],
          [
            "Impiegata",
            "È in via Dante, al numero 4. Il lunedì no: apre da martedì a domenica, alle 10, e chiude alle 6 di sera.",
            "It's in via Dante, at number 4. Not on Mondays: it opens from Tuesday to Sunday, at 10, and closes at 6 in the evening."
          ],
          ["Emma", "Quanto costa il biglietto per una persona?", "How much is the ticket for one person?"],
          ["Impiegata", "8 euro, ma gli studenti pagano 5 euro.", "8 euros, but students pay 5 euros."],
          [
            "Emma",
            "Ha anche una cartina? Mia sorella sta all'albergo Verdi, in via Roma. Il museo è lontano da via Roma?",
            "Do you also have a map? My sister is staying at the Hotel Verdi, in via Roma. Is the museum far from via Roma?"
          ],
          ["Impiegata", "Ecco una cartina. No, il museo è vicino: quindici minuti a piedi.", "Here's a map. No, the museum is close: fifteen minutes on foot."],
          ["Emma", "Perfetto! Grazie, è molto gentile.", "Perfect! Thank you, that's very kind of you."],
          ["Impiegata", "Prego, buona giornata.", "You're welcome, have a nice day."]
        ],
        phrases: [
          ["Asking what there is to see", "Che cosa c'è da fare in città?", "What is there to do in the town?"],
          ["Asking where something is", "Scusi, dov'è il Museo civico?", "Excuse me, where is the Museo civico?"],
          ["Asking when a place is open", "Il museo apre anche la domenica?", "Does the museum open on Sundays too?"],
          ["Asking the price of a ticket", "Quanto costa un biglietto per il museo?", "How much is a ticket for the museum?"],
          ["Asking about a reduced ticket", "Per gli studenti quanto costa?", "How much is it for students?"],
          ["Asking for a map", "Mi può dare una cartina?", "Can you give me a map?"],
          ["Asking whether it is far", "Il museo è lontano da qui?", "Is the museum far from here?"],
          ["Thanking for the information", "Grazie, Lei è molto gentile.", "Thank you, you're very kind."]
        ]
      },
      realia: [
        {
          type: "table",
          title: "Museo civico",
          head: ["Indirizzo", "via Dante 4"],
          rows: [["Da martedì a domenica", "10:00-18:00"], ["Lunedì", "chiuso"], ["Prezzo", "8 euro"], ["Studenti e anziani", "5 euro"], ["Bambini e ragazzi", "non pagano"]],
          en: "Museo civico\nAddress | via Dante 4\nTuesday to Sunday | 10:00-18:00\nMonday | closed\nPrice | 8 euros\nStudents and senior citizens | 5 euros\nChildren and teenagers | do not pay"
        }
      ],
      reading: {
        title: "Un messaggio dall'albergo",
        text: "Buongiorno, signora Smith!\n\nL'albergo Verdi è in centro, in via Roma. La stazione è vicina: dieci minuti a piedi. È dietro la banca.\n\nQui vicino ci sono due ristoranti e c'è un bar molto buono. In piazza Garibaldi c'è una farmacia. Il supermercato è lontano, ma c'è l'autobus: la fermata è in piazza, a destra.\n\nIl museo è vicino, in via Dante.\n\nA domani!\nStefano, albergo Verdi",
        en: "Good morning, Mrs Smith!\n\nThe Hotel Verdi is in the centre, in Via Roma. The station is close: ten minutes on foot. It's behind the bank.\n\nNear here there are two restaurants and there is a very good café. In Piazza Garibaldi there is a pharmacy. The supermarket is far, but there is the bus: the stop is in the square, on the right.\n\nThe museum is close, in Via Dante.\n\nSee you tomorrow!\nStefano, Hotel Verdi",
        questions: []
      },
      writing: {
        prompt: "A friend is coming to visit you. Write a short message describing the area where you live: what there is nearby and how to find the bus stop.",
        words: [20, 40],
        model: "Ciao Anna! Abito in centro, in via Verdi. Qui vicino c'è un supermercato e ci sono due bar. La stazione è lontana, ma c'è l'autobus. La fermata è a destra, accanto alla farmacia. A presto!"
      },
      writing2: {
        kind: "request",
        prompt: "Write an e-mail to the tourist office: ask what there is to see in the town, when the Museo civico is open and how much it costs (15-30 words).",
        words: [15, 30],
        model: "Buongiorno, sabato vengo a Bologna con mia sorella. Che cosa possiamo fare in centro? Quando apre il Museo civico e quanto costa? Grazie, Laura"
      },
      speaking: {
        prompt: "Describe the town or city where you live.",
        points: ["Where you live", "What there is in the centre", "What is near and what is far", "How you get home"],
        model: "Abito a Bristol, in Inghilterra. In centro ci sono musei, ristoranti e una piazza molto bella. La stazione è vicina, ma il supermercato è lontano. Torno a casa a piedi."
      },
      roleplay: {
        scenario: "A new neighbour has just moved in next door. They ask you what there is in the area and where it is. Answer, and recommend one place you like.",
        role: "a new neighbour who has just moved in next door",
        starter: "Buongiorno! Sono nuovo qui. Scusi, c'è un supermercato in zona?"
      },
      culture: "In an Italian neighbourhood, look for a big T on a sign outside a small shop: it marks the tabaccheria. It sells far more than tobacco: bus tickets, stamps, top-ups for your phone and many small everyday things. With the bar and the newsstand, it is one of the places where a neighbourhood meets: people stop on their way to work, buy a ticket and say a few words to the owner."
    },
    {
      id: "a1-12",
      title: "Sempre dritto!",
      subtitle: "Asking the way and giving directions",
      goals: ["Ask the way politely", "Give directions to a friend", "Follow directions on a map", "Tell someone what not to do", "Understand common street signs"],
      qlang: "it",
      fields: [
        { en: "directions", from: 0, to: 12 },
        { en: "street words", from: 13, to: 20 },
        { en: "signs", from: 21, to: 31 },
        { en: "ordinal numbers", from: 32, to: 43 }
      ],
      vocab: [
        ["sempre dritto", "straight on", "La stazione? Sempre dritto!", "The station? Straight on!"],
        ["continuare", "to continue, go on", "Continuate fino alla piazza e poi girate a destra.", "Carry on as far as the square and then turn right."],
        ["girare", "to turn", "Al secondo incrocio giro a sinistra.", "At the second crossroads I turn left."],
        ["adesso", "now", "Adesso sono alla fermata dell'autobus.", "I'm at the bus stop now."],
        ["attraversare", "to cross", "Attraversiamo la strada al semaforo.", "We cross the road at the traffic lights."],
        ["fino a", "as far as, until", "Va' dritto fino alla farmacia.", "Go straight on as far as the pharmacy."],
        ["indietro", "back, backwards", "La banca è chiusa: torniamo indietro.", "The bank is closed: we're going back."],
        ["seguire", "to follow", "Seguite il professore, ragazzi!", "Follow the teacher, guys!"],
        ["in fondo a", "at the end of", "Il bar è in fondo alla strada, a destra.", "The café is at the end of the street, on the right."],
        ["superare", "to go past", "Supera la chiesa e gira a sinistra.", "Go past the church and turn left."],
        ["fermarsi", "to stop", "L'autobus si ferma davanti alla stazione.", "The bus stops in front of the station."],
        ["la direzione", "direction", "Scusi, è la direzione giusta per il centro?", "Excuse me, is this the right direction for the centre?"],
        ["verso", "towards", "Andiamo verso il parco.", "We're going towards the park."],
        ["la strada", "street, road", "È la strada per il centro?", "Is this the road to the centre?"],
        ["l'incrocio", "crossroads", "All'incrocio c'è un semaforo.", "There are traffic lights at the crossroads."],
        ["il semaforo", "traffic lights", "Aspetta al semaforo!", "Wait at the traffic lights!"],
        ["il turista", "tourist", "Il turista cerca la stazione.", "The tourist is looking for the station."],
        ["l'angolo", "corner", "La banca è all'angolo, a sinistra.", "The bank is on the corner, on the left."],
        ["le strisce pedonali", "zebra crossing", "Attraversa sempre sulle strisce pedonali.", "Always cross at the zebra crossing."],
        ["il marciapiede", "pavement", "I bambini giocano sul marciapiede.", "The children are playing on the pavement."],
        ["la rotonda", "roundabout", "Alla rotonda prendi la seconda strada.", "At the roundabout take the second road."],
        ["chiuso", "closed", "La biblioteca è chiusa la domenica.", "The library is closed on Sundays."],
        ["aperto", "open", "Il supermercato è aperto fino alle nove di sera.", "The supermarket is open until nine in the evening."],
        ["l'entrata", "entrance", "L'entrata del museo è in piazza.", "The entrance to the museum is in the square."],
        ["gratis", "free of charge", "Per i bambini il museo è gratis.", "The museum is free for children."],
        ["vietato", "forbidden", "Vietato fumare in biblioteca.", "No smoking in the library."],
        ["permesso", "allowed", "È permesso fumare qui?", "Is smoking allowed here?"],
        ["parcheggiare", "to park", "Non posso parcheggiare in centro.", "I can't park in the centre."],
        ["fumare", "to smoke", "Mio padre non fuma.", "My father doesn't smoke."],
        ["entrare", "to go in", "Entriamo nel museo?", "Shall we go into the museum?"],
        ["l'uscita", "exit", "L'uscita della stazione è a sinistra.", "The station exit is on the left."],
        ["il senso unico", "one way", "In centro ci sono molti sensi unici.", "In the centre there are a lot of one-way streets."],
        ["primo", "first", "È il mio primo giorno a Bologna.", "It's my first day in Bologna."],
        ["secondo", "second", "La seconda lezione comincia alle tre.", "The second lesson starts at three."],
        ["terzo", "third", "Il terzo esame è facile.", "The third exam is easy."],
        ["quarto", "fourth", "Aprile è il quarto mese dell'anno.", "April is the fourth month of the year."],
        ["quinto", "fifth", "Oggi sono al quinto caffè!", "Today I'm on my fifth coffee!"],
        ["sesto", "sixth", "Sabato è il sesto giorno della settimana.", "Saturday is the sixth day of the week."],
        ["settimo", "seventh", "Luglio è il settimo mese dell'anno.", "July is the seventh month of the year."],
        ["ottavo", "eighth", "L'ottava fermata è la stazione.", "The eighth stop is the station."],
        ["nono", "ninth", "Siamo alla nona lezione.", "We're on the ninth lesson."],
        ["decimo", "tenth", "Paola festeggia il decimo compleanno di sua figlia.", "Paola is celebrating her daughter's tenth birthday."],
        ["ultimo", "last", "L'ultimo autobus è alle undici e mezza.", "The last bus is at half past eleven."],
        ["la volta", "time, occasion", "È la prima volta che vengo a Ferrara.", "It's the first time I've come to Ferrara."]
      ],
      grammar: [
        {
          h: "The imperative: tu and voi",
          table: [
            ["guardare", "guarda!", "guardate!"],
            ["prendere", "prendi!", "prendete!"],
            ["aprire", "apri!", "aprite!"],
            ["finire", "finisci!", "finite!"],
            ["andare", "vai! / va'!", "andate!"],
            ["fare", "fai! / fa'!", "fate!"],
            ["dare", "dai! / da'!", "date!"],
            ["stare", "stai! / sta'!", "state!"],
            ["dire", "di'!", "dite!"],
            ["essere", "sii!", "siate!"],
            ["avere", "abbi!", "abbiate!"]
          ],
          tcols: "iii",
          body: "The imperative gives instructions and directions. Use the **tu** form to one person you call tu, and the **voi** form to several people (a group, a class).\n\nRegular verbs, tu form: **-are** verbs end in **-a** (**guarda!**); **-ere** and **-ire** verbs have the same form as the present (**prendi!**, **apri!**, **finisci!**). Regular verbs, voi form: the same form as the present (**guardate!**, **prendete!**, **aprite!**, **finite!**).\n\n**Andare**, **fare**, **dare** and **stare** have a short tu form beside the present form (**vai!** or **va'!**); **dire** has **di'!**. **Essere** and **avere** are irregular in both persons, as the table gives them: **sii!**, **siate!**; **abbi!**, **abbiate!**.\n\nThe negative tu form is **non** + the infinitive (see section 2).\n\nWith people you call **Lei**, at this level we use **deve** or **può** + infinitive (**Deve girare a destra.**, **Può prendere l'autobus.**). **Scusi** and **senta** are Lei forms, learned now as fixed words for getting someone's attention; the other Lei forms come later.",
          examples: [
            ["Gira a destra dopo la farmacia.", "Turn right after the pharmacy."],
            ["Ragazzi, aprite il libro e guardate la lavagna!", "Guys, open the book and look at the board!"],
            ["Va' sempre dritto fino al ponte.", "Go straight on as far as the bridge."],
            ["Sii bravo a scuola!", "Be good at school!"]
          ]
        },
        {
          h: "The negative imperative",
          table: [["tu", "Parla!", "Non parlare!"], ["voi", "Parlate!", "Non parlate!"], ["tu", "Vai!", "Non andare!"], ["voi", "Andate!", "Non andate!"]],
          tcols: "sii",
          body: "To tell one person you call **tu** not to do something, use **non** + the infinitive: **Non girare!**, **Non attraversare qui!** This surprises English speakers, but it is the only form.\n\nFor **voi** nothing special happens: put **non** before the normal form: **Non girate!**, **Non andate a piedi!**\n\nThe short forms have no negative of their own: **va'!** becomes **non andare!**, **fa'!** becomes **non fare!**",
          examples: [
            ["Non prendere via Cavour, è la strada sbagliata!", "Don't take via Cavour, it's the wrong street!"],
            ["Ragazzi, non parlate durante l'esame!", "Guys, don't talk during the exam!"],
            ["Gira a destra, non girare a sinistra!", "Turn right, don't turn left!"]
          ]
        },
        {
          h: "Ordinal numbers: primo to decimo",
          table: [
            ["1º", "primo", "first"],
            ["2º", "secondo", "second"],
            ["3º", "terzo", "third"],
            ["4º", "quarto", "fourth"],
            ["5º", "quinto", "fifth"],
            ["6º", "sesto", "sixth"],
            ["7º", "settimo", "seventh"],
            ["8º", "ottavo", "eighth"],
            ["9º", "nono", "ninth"],
            ["10º", "decimo", "tenth"]
          ],
          tcols: "-ie",
          body: "Ordinal numbers say which one in a row: first, second, third. They work like adjectives in **-o** and agree with the noun: **primo**, **prima**, **primi**, **prime**. They stand before the noun: **la prima strada**, **il secondo semaforo**, **la terza fermata**.\n\nIn directions the noun is often left out when it is clear: **la seconda a destra** (the second street on the right), **la terza a sinistra**.\n\nIn figures they are written with a small raised letter: **1º** for **primo**, **1ª** for **prima**. **Ultimo** (last) works the same way: **l'ultima fermata**.",
          examples: [
            ["La farmacia è nella prima strada a destra.", "The pharmacy is in the first street on the right."],
            ["La nostra fermata è la terza.", "Our stop is the third one."],
            ["Il museo? È la seconda a sinistra.", "The museum? It's the second on the left."],
            ["L'albergo è il secondo palazzo a sinistra.", "The hotel is the second building on the left."]
          ]
        }
      ],
      phrases: [
        ["Scusi, dov'è la stazione?", "Excuse me, where is the station?"],
        ["C'è una farmacia qui vicino?", "Is there a pharmacy near here?"],
        ["La banca è a destra, dopo il bar.", "The bank is on the right, after the café."],
        ["Sempre dritto, poi a sinistra.", "Straight on, then left."],
        ["L'albergo è lontano da qui?", "Is the hotel far from here?"],
        ["La fermata è in piazza, a sinistra.", "The stop is in the square, on the left."],
        ["Il museo è a destra, dopo la piazza.", "The museum is on the right, after the square."],
        ["La stazione è vicina, sempre dritto.", "The station is near, straight on."],
        ["Gira a sinistra al secondo semaforo.", "Turn left at the second traffic lights."],
        ["Attraversate la strada sulle strisce pedonali!", "Cross the road at the zebra crossing!"],
        ["Non parcheggiare sulle strisce pedonali!", "Don't park on the zebra crossing!"],
        ["Scusi, il museo è aperto oggi?", "Excuse me, is the museum open today?"],
        ["La farmacia è aperta anche la domenica.", "The pharmacy is open on Sundays too."],
        ["L'entrata è gratis per gli studenti.", "Entry is free for students."],
        ["Continua fino alla rotonda, poi gira a destra.", "Carry on as far as the roundabout, then turn right."],
        ["Torna indietro fino alla piazza.", "Go back as far as the square."],
        ["C'è una gelateria all'angolo.", "There's an ice-cream shop on the corner."],
        ["Non fumate davanti alla scuola!", "Don't smoke in front of the school!"],
        ["Il parcheggio è in fondo alla strada.", "The car park is at the end of the street."],
        ["Sta' sul marciapiede, c'è traffico!", "Stay on the pavement, there's traffic!"]
      ],
      dialogue: {
        title: "Scusi, dov'è la farmacia?",
        setting: "A street in Ferrara, Saturday 22 June. Emma is spending the day in Ferrara with her sister Lucy and stops a man in the street to ask the way.",
        cast: { Emma: "f", Signore: "m" },
        lines: [
          ["Emma", "Scusi, c'è una farmacia qui vicino?", "Excuse me, is there a pharmacy near here?"],
          ["Signore", "Sì, c'è una farmacia in piazza Garibaldi.", "Yes, there is a pharmacy in Piazza Garibaldi."],
          ["Emma", "È lontana?", "Is it far?"],
          [
            "Signore",
            "No, è vicina. Deve andare sempre dritto e poi girare alla prima strada a destra, dopo la banca.",
            "No, it's close. You have to go straight on and then turn into the first street on the right, after the bank."
          ],
          ["Emma", "Grazie. E dov'è la stazione?", "Thank you. And where is the station?"],
          ["Signore", "La stazione è lontana da qui. C'è l'autobus.", "The station is far from here. There's the bus."],
          ["Emma", "Dov'è la fermata?", "Where is the stop?"],
          ["Signore", "Può attraversare qui e andare a sinistra: la fermata è dopo il supermercato.", "You can cross here and go left: the stop is after the supermarket."],
          ["Emma", "E in centro ci sono ristoranti buoni?", "And are there good restaurants in the centre?"],
          ["Signore", "Sì, ci sono due ristoranti molto buoni in piazza.", "Yes, there are two very good restaurants in the square."],
          ["Emma", "Grazie mille, Lei è molto gentile!", "Thank you very much, you are very kind!"],
          ["Signore", "Prego! Buona giornata!", "You're welcome! Have a nice day!"]
        ],
        questions: [
          { q: "Che cosa cerca Emma prima?", options: ["Un supermercato", "Una banca", "Una farmacia"], a: 2, en: "What is Emma looking for first?" },
          { q: "Dov'è la farmacia?", options: ["In via Mazzini", "In piazza Garibaldi", "In piazza della Pace"], a: 1, en: "Where is the pharmacy?" },
          { q: "La farmacia è lontana?", options: ["Sì, è lontana", "Sì, c'è l'autobus", "No, è vicina"], a: 2, en: "Is the pharmacy far?" },
          {
            q: "Dove deve girare Emma per la farmacia?",
            options: ["Alla seconda strada a destra", "Alla prima strada a sinistra", "Alla prima strada a destra"],
            a: 2,
            en: "Where does Emma have to turn for the pharmacy?"
          },
          { q: "Dov'è la fermata dell'autobus?", options: ["Davanti alla farmacia", "Dopo il supermercato", "Dopo la banca"], a: 1, en: "Where is the bus stop?" },
          { q: "Quanti ristoranti buoni ci sono in piazza?", options: ["Tre", "Uno", "Due"], a: 2, en: "How many good restaurants are there in the square?" }
        ],
        order: [[4, 7]]
      },
      drills: [
        {
          q: "Lucy, ___ via Cavour fino alla piazza!",
          a: "prendi",
          options: ["prende", "prendete", "prendi"],
          en: "Lucy, take via Cavour as far as the square! (informal)",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "Anna, ___ i compiti prima di cena!",
          a: "finisci",
          options: ["finite", "finisci", "finire"],
          en: "Anna, finish your homework before dinner! (informal)",
          g: 0,
          base: "finire",
          typed: true
        },
        {
          q: "Sara, ___ una passeggiata in centro!",
          a: "fai",
          options: ["fate", "fare", "fai"],
          en: "Sara, go for a walk in the centre! (informal)",
          g: 0,
          base: "fare",
          also: ["fa'"],
          typed: true
        },
        {
          q: "Emma, ___ il libro a tua sorella!",
          a: "dai",
          options: ["dai", "date", "dare"],
          en: "Emma, give the book to your sister! (informal)",
          g: 0,
          base: "dare",
          also: ["da'"],
          typed: true
        },
        { q: "Tom, ___ a Giulia dove sei!", a: "di'", options: ["dire", "dite", "di'"], en: "Tom, tell Giulia where you are! (informal)", g: 0 },
        {
          q: "Luca, ___ il semaforo prima di attraversare!",
          a: "guarda",
          options: ["guarda", "guardare", "guardate"],
          en: "Luca, look at the traffic lights before crossing! (informal)",
          g: 0,
          base: "guardare",
          typed: true
        },
        {
          q: "Emma, non ___ alla rotonda: continua dritto!",
          a: "girare",
          options: ["gira", "girate", "girare"],
          en: "Emma, don't turn at the roundabout: carry straight on! (informal)",
          g: 1,
          base: "girare",
          typed: true
        },
        {
          q: "Papà, non ___ sul marciapiede!",
          a: "parcheggiare",
          options: ["parcheggia", "parcheggiate", "parcheggiare"],
          en: "Dad, don't park on the pavement! (informal)",
          g: 1,
          base: "parcheggiare",
          typed: true
        },
        {
          q: "Sara, non ___ a piedi: prendi l'autobus!",
          a: "andare",
          options: ["andate", "andare", "vai"],
          en: "Sara, don't go on foot: take the bus! (informal)",
          g: 1,
          base: "andare",
          typed: true
        },
        { q: "Tom, non andare a sinistra: ___ a destra!", a: "vai", options: ["andare", "vai", "andate"], en: "Tom, don't go left: go right! (informal)", g: 1 },
        {
          q: "Anna, non ___ al telefono in biblioteca!",
          a: "parlare",
          options: ["parla", "parlate", "parlare"],
          en: "Anna, don't talk on the phone in the library! (informal)",
          g: 1,
          base: "parlare",
          typed: true
        },
        {
          q: "Lucy, non ___ qui: c'è molto traffico!",
          a: "attraversare",
          options: ["attraversa", "attraversate", "attraversare"],
          en: "Lucy, don't cross here: there's a lot of traffic! (informal)",
          g: 1,
          base: "attraversare",
          typed: true
        },
        {
          q: "Luca, non parlare inglese con Giulia: ___ italiano!",
          a: "parla",
          options: ["parlare", "parlate", "parla"],
          en: "Luca, don't speak English with Giulia: speak Italian! (informal)",
          g: 1,
          base: "parlare",
          typed: true
        },
        {
          q: "Il Bar Roma? È dopo il ___ semaforo.",
          a: "secondo",
          options: ["secondo", "due", "seconda"],
          en: "The Bar Roma? It's after the second traffic lights.",
          g: 2
        },
        {
          q: "È la ___ volta che prendo questo autobus oggi!",
          a: "terza",
          options: ["tre", "terza", "terzo"],
          en: "It's the third time I've taken this bus today!",
          g: 2
        },
        {
          q: "Giulia abita nella ___ casa dopo la chiesa.",
          a: "quarta",
          options: ["quarto", "quarta", "quattro"],
          en: "Giulia lives in the fourth house after the church.",
          g: 2
        },
        {
          q: "Il museo è alla ___ fermata dell'autobus 25.",
          a: "quinta",
          options: ["quinto", "quinta", "cinque"],
          en: "The museum is at the fifth stop of the number 25 bus.",
          g: 2
        },
        { q: "Questo è il mio ___ esame di italiano.", a: "sesto", options: ["sesta", "sei", "sesto"], en: "This is my sixth Italian exam.", g: 2 },
        { q: "Oggi è il ___ giorno del corso.", a: "settimo", options: ["settima", "sette", "settimo"], en: "Today is the seventh day of the course.", g: 2 },
        { q: "Oggi c'è l'___ lezione di yoga.", a: "ottava", options: ["ottava", "otto", "ottavo"], en: "Today there's the eighth yoga lesson.", g: 2 },
        { q: "Domani Luca festeggia il ___ compleanno.", a: "nono", options: ["nono", "nona", "nove"], en: "Tomorrow Luca is celebrating his ninth birthday.", g: 2 },
        { q: "Questo è il mio ___ caffè di oggi!", a: "decimo", options: ["decimo", "dieci", "decima"], en: "This is my tenth coffee today!", g: 2 },
        {
          q: "La scuola è la ___ a sinistra, dopo il bar.",
          a: "seconda",
          options: ["secondo", "seconda", "due"],
          en: "The school is the second on the left, after the café.",
          g: 2
        },
        {
          q: "Tom, la mia casa è la ___ a destra, dopo il semaforo.",
          a: "sesta",
          options: ["sesto", "sesta", "sei"],
          en: "Tom, my house is the sixth on the right, after the traffic lights.",
          g: 2
        },
        { q: "I ___ giorni del corso sono difficili.", a: "primi", options: ["primi", "primo", "prime"], en: "The first days of the course are difficult.", g: 2 },
        { q: "Le ___ due fermate sono in centro.", a: "prime", options: ["primi", "prima", "prime"], en: "The first two stops are in the centre.", g: 2 },
        { q: "Il parco è all'___ fermata dell'autobus.", a: "ultima", options: ["ultima", "ultimo", "ultime"], en: "The park is at the last stop of the bus.", g: 2 },
        {
          q: "Il nostro albergo è il ___ palazzo dopo il ponte.",
          a: "quinto",
          options: ["quinto", "quinta", "cinque"],
          en: "Our hotel is the fifth building after the bridge.",
          g: 2
        },
        {
          q: "Ragazzi, ___ il dizionario e cercate la parola!",
          a: "aprite",
          options: ["aprire", "apri", "aprite"],
          en: "Guys, open the dictionary and look for the word! (plural)",
          g: 0,
          base: "aprire",
          typed: true
        },
        {
          q: "Bambini, ___ sul marciapiede: c'è molto traffico!",
          a: "state",
          options: ["state", "stare", "stai"],
          en: "Children, stay on the pavement: there's a lot of traffic! (plural)",
          g: 0,
          base: "stare",
          typed: true
        },
        {
          q: "Ragazzi, ___ gentili con i turisti!",
          a: "siate",
          options: ["essere", "sii", "siate"],
          en: "Guys, be kind to the tourists! (plural)",
          g: 0,
          base: "essere",
          typed: true
        },
        {
          q: "Ragazzi, ___ il vostro nome al professore!",
          a: "dite",
          options: ["dire", "di'", "dite"],
          en: "Guys, tell the teacher your name! (plural)",
          g: 0,
          base: "dire",
          typed: true
        },
        {
          q: "Ragazzi, ___ l'autobus 12 per il centro!",
          a: "prendete",
          options: ["prendi", "prendere", "prendete"],
          en: "Guys, take the number 12 bus to the centre! (plural)",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "Ragazzi, ___ colazione con noi domani!",
          a: "fate",
          options: ["fare", "fai", "fate"],
          en: "Guys, have breakfast with us tomorrow! (plural)",
          g: 0,
          base: "fare",
          typed: true
        },
        {
          q: "Marco, ___ fino al semaforo e poi gira a destra!",
          a: "continua",
          options: ["continuate", "continua", "continuare"],
          en: "Marco, carry on as far as the traffic lights and then turn right! (informal)",
          g: 0,
          base: "continuare",
          typed: true
        },
        {
          q: "Ragazzi, ___ la piazza e girate a destra!",
          a: "attraversate",
          options: ["attraversate", "attraversare", "attraversa"],
          en: "Guys, cross the square and turn right! (plural)",
          g: 0,
          base: "attraversare",
          typed: true
        },
        {
          q: "Ragazzi, ___ in biblioteca e studiate!",
          a: "andate",
          options: ["andate", "vai", "andare"],
          en: "Guys, go to the library and study! (plural)",
          g: 0,
          base: "andare",
          typed: true
        },
        {
          q: "Ragazzi, non ___ in via Mazzini!",
          a: "girate",
          options: ["girate", "gira", "girare"],
          en: "Guys, don't turn into via Mazzini! (plural)",
          g: 1,
          base: "girare",
          typed: true
        },
        {
          q: "Bambini, non ___ in strada: c'è molto traffico!",
          a: "giocate",
          options: ["giocare", "giocate", "gioca"],
          en: "Children, don't play in the street: there's a lot of traffic! (plural)",
          g: 1,
          base: "giocare",
          typed: true
        },
        {
          q: "Ragazzi, non ___ a piedi: è lontano!",
          a: "andate",
          options: ["andate", "andare", "vai"],
          en: "Guys, don't go on foot: it's far! (plural)",
          g: 1,
          base: "andare",
          typed: true
        },
        {
          q: "Tom, non ___ l'autobus 25: è la direzione sbagliata!",
          a: "prendere",
          options: ["prendere", "prendi", "prendete"],
          en: "Tom, don't take the number 25 bus: it's the wrong direction! (informal)",
          g: 1,
          base: "prendere",
          typed: true
        },
        {
          q: "Nonno, non ___ in casa!",
          a: "fumare",
          options: ["fuma", "fumate", "fumare"],
          en: "Grandpa, don't smoke in the house! (informal)",
          g: 1,
          base: "fumare",
          typed: true
        },
        {
          q: "Ragazzi, non ___ qui: attraversate al semaforo!",
          a: "attraversate",
          options: ["attraversate", "attraversa", "attraversare"],
          en: "Guys, don't cross here: cross at the traffic lights! (plural)",
          g: 1,
          base: "attraversare",
          typed: true
        },
        {
          q: "Ragazzi, non ___ inglese durante la lezione!",
          a: "parlate",
          options: ["parla", "parlare", "parlate"],
          en: "Guys, don't speak English during the lesson! (plural)",
          g: 1,
          base: "parlare",
          typed: true
        }
      ],
      pratica: {
        title: "Dove sei adesso?",
        setting: "Tom has got off the bus in Piazza della Pace on his way to Giulia's. He phones her and she guides him to her door.",
        cast: { Giulia: "f", Tom: "m" },
        learner: "Tom",
        lines: [
          ["Giulia", "Ciao Tom! Dove sei?", "Hi Tom! Where are you?"],
          ["Tom", "Sono in piazza della Pace. Qui ci sono la fermata del 25 e una farmacia.", "I'm in Piazza della Pace. There's the number 25 stop here and a pharmacy."],
          ["Giulia", "Perfetto. Segui via Saragozza, sempre dritto.", "Perfect. Follow via Saragozza, straight on."],
          ["Tom", "Va bene. E dove giro?", "OK. And where do I turn?"],
          ["Giulia", "Continua dritto e supera la banca e il supermercato.", "Carry straight on and go past the bank and the supermarket."],
          ["Tom", "E via Mazzini? È al semaforo, giusto?", "And via Mazzini? It's at the traffic lights, right?"],
          ["Giulia", "Sì, ma non girare in via Mazzini! Attraversa al semaforo e continua.", "Yes, but don't turn into via Mazzini! Cross at the traffic lights and carry on."],
          ["Tom", "E poi? Dov'è la tua casa?", "And then? Where's your house?"],
          ["Giulia", "La mia casa è la terza a sinistra, di fronte al Bar Sole.", "My house is the third on the left, opposite the Bar Sole."],
          ["Tom", "Bene: la terza casa a sinistra. Vedo il Bar Sole! E vedo anche te!", "Good: the third house on the left. I can see the Bar Sole! And I can see you too!"]
        ],
        phrases: [
          ["Saying where you are", "Sono alla fermata dell'autobus, vicino alla stazione.", "I'm at the bus stop, near the station."],
          ["Asking which way to go", "Scusa, dove giro?", "Sorry, where do I turn?"],
          ["Telling someone to go straight on", "Continua dritto fino in fondo alla strada.", "Carry straight on to the end of the street."],
          ["Telling someone to turn", "Al semaforo gira a sinistra.", "At the traffic lights turn left."],
          ["Telling someone not to take a street", "Non prendere la seconda strada a destra.", "Don't take the second street on the right."],
          ["Telling someone to cross", "Attraversa all'incrocio, vicino al bar.", "Cross at the crossroads, near the café."],
          ["Saying which door or building it is", "La mia casa è di fronte alla chiesa.", "My house is opposite the church."],
          ["Checking you understood", "Giro alla terza a destra, giusto?", "I turn into the third on the right, is that right?"]
        ],
        tf: [
          ["Tom è in piazza della Pace.", true, "Tom is in Piazza della Pace.", 1],
          ["In piazza della Pace ci sono la fermata del 25 e una banca.", false, "In Piazza della Pace there are the number 25 stop and a bank.", 1],
          ["Tom deve superare la banca e il supermercato.", true, "Tom has to go past the bank and the supermarket.", 4],
          ["La casa di Giulia è la seconda a sinistra.", false, "Giulia's house is the second on the left.", 8],
          ["Tom deve attraversare al semaforo.", true, "Tom has to cross at the traffic lights.", 6],
          ["Tom è alla stazione.", false, "Tom is at the station.", 1],
          ["La casa di Giulia è di fronte al Bar Sole.", true, "Giulia's house is opposite the Bar Sole.", 8],
          ["Tom vede il Bar Sole.", true, "Tom can see the Bar Sole.", 9]
        ],
        order: [[5, 9]]
      },
      realia: [
        {
          type: "map",
          title: "Il quartiere di Giulia",
          streets: [
            ["piazza della Pace", [0, 4], [2, 4]],
            ["via Saragozza", [2, 4], [11, 4]],
            ["via Cavour", [2, 4], [2, 8]],
            ["via Mazzini", [7, 4], [7, 8]],
            ["via della Chiesa", [6, 0], [6, 4]],
            ["viale del Parco", [11, 0], [11, 8]]
          ],
          places: [
            ["la fermata dell'autobus", 1, 3],
            ["la farmacia", 1, 5],
            ["la banca", 3, 3],
            ["il supermercato", 4, 3],
            ["la chiesa", 5, 1],
            ["la palestra", 8, 6],
            ["la casa di Giulia", 10, 3],
            ["il Bar Sole", 10, 5],
            ["il parco", 12, 4]
          ],
          routes: [
            [
              "Prendi via Saragozza e va' sempre dritto. Attraversa al semaforo: è a sinistra, di fronte al Bar Sole.",
              "Take via Saragozza and go straight on. Cross at the traffic lights: it's on the left, opposite the Bar Sole.",
              "la casa di Giulia",
              [[1, 4], [2, 4], [7, 4], [10, 4]]
            ],
            [
              "Va' sempre dritto in via Saragozza. Al semaforo gira a destra in via Mazzini. È a sinistra.",
              "Go straight on along via Saragozza. At the traffic lights turn right into via Mazzini. It's on the left.",
              "la palestra",
              [[1, 4], [2, 4], [7, 4], [7, 6]]
            ],
            [
              "Prendi via Saragozza. Dopo il supermercato gira a sinistra in via della Chiesa e continua dritto. È a sinistra.",
              "Take via Saragozza. After the supermarket turn left into via della Chiesa and carry straight on. It's on the left.",
              "la chiesa",
              [[1, 4], [2, 4], [6, 4], [6, 1]]
            ],
            [
              "Segui via Saragozza fino in fondo e attraversa: è di fronte.",
              "Follow via Saragozza to the end and cross: it's opposite.",
              "il parco",
              [[1, 4], [2, 4], [11, 4]]
            ]
          ],
          en: "Giulia's area. Via Saragozza runs from piazza della Pace to viale del Parco. Via Cavour, via Mazzini and via della Chiesa leave from via Saragozza. Places: the bus stop, the pharmacy, the bank, the supermarket, the church, the gym, Giulia's house, the Bar Sole and the park.",
          tf: [
            ["Nel quartiere c'è una fermata dell'autobus.", true, "There is a bus stop in the area.", "la fermata dell'autobus"],
            ["Per via Mazzini, al semaforo giri a sinistra.", false, "For via Mazzini, you turn left at the traffic lights.", "Al semaforo gira a destra in via Mazzini"],
            ["È il quartiere di Giulia.", true, "It is Giulia's area.", "Il quartiere di Giulia"],
            ["Via della Chiesa è prima del supermercato.", false, "Via della Chiesa is before the supermarket.", "Dopo il supermercato gira a sinistra in via della Chiesa"],
            ["Nel quartiere c'è un viale.", true, "There is an avenue in the area.", "viale del Parco"],
            ["Il bar del quartiere è il Bar Roma.", false, "The café in the area is the Bar Roma.", "il Bar Sole"],
            ["Nel quartiere c'è piazza Garibaldi.", false, "Piazza Garibaldi is in the area.", "piazza della Pace"],
            ["Il viale del quartiere è viale della Pace.", false, "The avenue in the area is viale della Pace.", "viale del Parco"]
          ]
        },
        {
          type: "signs",
          title: "Cartelli in città",
          lines: ["CHIUSO IL LUNEDÌ", "ENTRATA", "USCITA", "VIETATO FUMARE", "SENSO UNICO", "MUSEO CIVICO: GRATIS LA PRIMA DOMENICA DEL MESE"],
          en: "Signs in town\nClosed on Mondays\nEntrance\nExit\nNo smoking\nOne way\nCity museum: free on the first Sunday of the month",
          tf: [
            ["Il museo civico è gratis la prima domenica del mese.", true, "The Museo civico is free on the first Sunday of the month.", "GRATIS LA PRIMA DOMENICA DEL MESE"],
            ["Il museo civico è gratis ogni domenica.", false, "The Museo civico is free every Sunday.", "GRATIS LA PRIMA DOMENICA DEL MESE"],
            ["I cartelli sono in città.", true, "The signs are in town.", "Cartelli in città"],
            ["Il museo civico è gratis il primo lunedì del mese.", false, "The Museo civico is free on the first Monday of the month.", "GRATIS LA PRIMA DOMENICA DEL MESE"],
            ["Una volta al mese il museo civico è gratis.", true, "Once a month the Museo civico is free.", "GRATIS LA PRIMA DOMENICA DEL MESE"],
            ["Il museo civico è gratis l'ultima domenica del mese.", false, "The Museo civico is free on the last Sunday of the month.", "GRATIS LA PRIMA DOMENICA DEL MESE"],
            ["C'è un cartello per il museo civico.", true, "There is a sign for the Museo civico.", "MUSEO CIVICO: GRATIS LA PRIMA DOMENICA DEL MESE"],
            ["Il museo civico non è mai gratis.", false, "The Museo civico is never free.", "MUSEO CIVICO: GRATIS LA PRIMA DOMENICA"]
          ]
        }
      ],
      reading: {
        title: "Come venire a scuola",
        text: "Benvenuti alla Scuola di lingue Due Torri! La scuola è in via dei Mille 12.\n\nIn autobus: alla stazione prendete l'autobus 25. La vostra fermata è la terza. Dalla fermata sono due minuti a piedi: attraversate la strada al semaforo e andate a destra. L'entrata è accanto al Bar Roma.\n\nA piedi: sono quindici minuti. Uscite dalla stazione e girate a sinistra. Continuate sempre dritto fino alla piazza con la chiesa. Dopo la chiesa girate a destra: siete in via dei Mille. Non attraversate fuori dalle strisce pedonali: c'è molto traffico!",
        en: "Welcome to the Scuola di lingue Due Torri! The school is in via dei Mille 12.\n\nBy bus: at the station take bus 25. Your stop is the third one. From the stop it's two minutes on foot: cross the road at the traffic lights and go right. The entrance is next to the Bar Roma.\n\nOn foot: it's fifteen minutes. Leave the station and turn left. Carry straight on as far as the square with the church. After the church turn right: you are in via dei Mille. Don't cross away from the zebra crossings: there's a lot of traffic!",
        questions: [
          { q: "Dov'è la scuola?", options: ["In via dei Mille 25", "In piazza, accanto alla chiesa", "In via dei Mille 12"], a: 2, en: "Where is the school?" },
          { q: "Quale autobus prendono gli studenti alla stazione?", options: ["Il 25", "Il 12", "Il 3"], a: 0, en: "Which bus do the students take at the station?" },
          { q: "Qual è la fermata giusta?", options: ["La seconda", "La quinta", "La terza"], a: 2, en: "Which is the right stop?" },
          {
            q: "Quanti minuti a piedi ci sono dalla fermata alla scuola?",
            options: ["Due", "Quindici", "Dieci"],
            a: 0,
            en: "How many minutes on foot is it from the stop to the school?"
          },
          {
            q: "Dove attraversano la strada dalla fermata?",
            options: ["Al semaforo", "All'angolo", "Alla rotonda"],
            a: 0,
            en: "Where do they cross the road from the stop?"
          },
          {
            q: "Dov'è l'entrata della scuola?",
            options: ["Accanto al Bar Roma", "Dietro la chiesa", "Di fronte al Bar Roma"],
            a: 0,
            en: "Where is the school entrance?"
          }
        ],
        tf: [
          ["La scuola è in via dei Mille.", true, "The school is in via dei Mille.", "La scuola è in via dei Mille 12"],
          ["Alla stazione prendete l'autobus 12.", false, "At the station you (plural) take bus 12.", "alla stazione prendete l'autobus 25"],
          ["L'entrata è accanto al Bar Roma.", true, "The entrance is next to the Bar Roma.", "L'entrata è accanto al Bar Roma"],
          ["La fermata per la scuola è la quarta.", false, "The stop for the school is the fourth one.", "La vostra fermata è la terza"],
          ["Dalla stazione a piedi sono quindici minuti.", true, "From the station it's fifteen minutes on foot.", "A piedi: sono quindici minuti"],
          ["Dalla fermata alla scuola sono dieci minuti a piedi.", false, "From the stop to the school it's ten minutes on foot.", "Dalla fermata sono due minuti a piedi"],
          ["Nella piazza c'è una chiesa.", true, "There is a church in the square.", "fino alla piazza con la chiesa"],
          ["È una scuola di musica.", false, "It's a music school.", "Scuola di lingue Due Torri"]
        ]
      },
      writing: {
        prompt: "Write directions for a friend from a bus stop or station to your home: three or four steps with tu imperatives and one landmark (20-40 words).",
        words: [20, 40],
        model: "Ciao Chiara! Dalla stazione prendi l'autobus 25. La mia fermata è la quarta, in piazza. Attraversa la piazza e gira a destra. La mia casa è la seconda a sinistra, di fronte alla farmacia. A presto!"
      },
      speaking: {
        prompt: "Look at the map of Giulia's area and explain the way from the bus stop to two places, step by step.",
        points: ["where you start", "which street to take and where to turn", "what you pass on the way", "where each place is"],
        model: "Dalla fermata dell'autobus prendi via Saragozza e va' sempre dritto. Al semaforo gira a destra in via Mazzini: la palestra è a sinistra. Per il parco, invece, non girare in via Mazzini: attraversa al semaforo e continua fino in fondo alla strada. Il parco è di fronte."
      },
      roleplay: {
        scenario: "You are a tourist in Florence and you need a pharmacy and then the station. Stop a passer-by politely, ask where they are and whether they are far, and thank them.",
        role: "a helpful local in the centre of Florence who gives short, clear directions",
        starter: "Buongiorno! Sì, prego?"
      },
      culture: "In an Italian address the number comes after the name of the street: via Saragozza 31, via dei Mille 12. The word before the name tells you the kind of street: a via is an ordinary street, a viale a wide avenue, often with trees, a corso a main street, usually in the centre, a piazza a square, and a vicolo a narrow lane. In many old town centres you will see a sign reading ZTL (zona a traffico limitato, limited-traffic zone): only residents and authorised vehicles may drive in, so visitors' cars are not allowed and cameras fine those that enter.",
      tasks: [
        {
          t: "match",
          kind: "signs",
          pairs: [["ENTRATA", "Questa è la porta per entrare."], ["USCITA", "Questa è la porta per uscire."], ["VIETATO FUMARE", "Qui non puoi fumare."], ["CHIUSO", "Oggi non puoi entrare."], ["GRATIS", "Non devi pagare."]]
        },
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Scusi, c'è una farmacia qui vicino?", "Sì, in piazza, accanto alla banca."],
            ["La stazione è lontana?", "No, sono cinque minuti a piedi."],
            ["Il museo è aperto oggi?", "No, è chiuso il lunedì."],
            ["Dove giro?", "Alla seconda strada a sinistra."],
            ["Quanto costa l'entrata?", "È gratis per gli studenti."],
            ["È permesso fumare qui?", "No, è vietato."]
          ]
        },
        {
          t: "sort",
          ask: "An ordinal number or a cardinal number?",
          bins: ["an ordinal number", "a cardinal number"],
          items: [["terzo", 0], ["tre", 1], ["nono", 0], ["nove", 1], ["settimo", 0], ["sette", 1], ["decimo", 0], ["dieci", 1]]
        },
        {
          t: "sort",
          ask: "Who says it: the person asking the way or the person giving directions?",
          bins: ["asking the way", "giving directions"],
          items: [
            ["Scusi, dov'è la fermata?", 0],
            ["È lontano da qui?", 0],
            ["Dove giro?", 0],
            ["C'è una banca qui vicino?", 0],
            ["Gira alla seconda a destra.", 1],
            ["Sempre dritto fino al semaforo.", 1],
            ["Attraversa la strada e continua.", 1],
            ["Prendi la prima a sinistra.", 1]
          ]
        },
        {
          t: "passage",
          title: "La festa",
          text: "Ciao ragazzi! La festa è a casa mia, in via Verdi 8. Dalla piazza ___ via Roma e andate sempre dritto. Al secondo semaforo ___ a sinistra. Non ___ la strada fuori dalle strisce pedonali: c'è traffico! La mia casa è la ___ a destra, accanto alla gelateria.",
          gaps: [
            { a: "prendete", options: ["prendete", "prendi", "prendere"] },
            { a: "girate", base: "girare" },
            { a: "attraversate", options: ["attraversate", "attraversare", "attraversa"] },
            { a: "terza", options: ["terza", "terzo", "tre"] }
          ],
          en: "Hi guys! The party is at my house, in via Verdi 8. From the square take via Roma and go straight on. At the second traffic lights turn left. Don't cross the road away from the zebra crossing: there's traffic! My house is the third on the right, next to the ice-cream shop."
        },
        { t: "transform", how: "negative", from: "Gira a destra!", a: "Non girare a destra!", en: "Don't turn right! (informal)" },
        { t: "transform", how: "negative", from: "Attraversate qui!", a: "Non attraversate qui!", en: "Don't cross here! (plural)" },
        { t: "transform", how: "negative", from: "Va' in centro!", a: "Non andare in centro!", en: "Don't go to the centre! (informal)" },
        { t: "transform", how: "negative", from: "Prendi questa strada!", a: "Non prendere questa strada!", en: "Don't take this road! (informal)" },
        { t: "transform", how: "plural", from: "Continua fino alla piazza!", a: "Continuate fino alla piazza!", en: "Carry on as far as the square! (plural)" },
        { t: "transform", how: "plural", from: "Non parcheggiare qui!", a: "Non parcheggiate qui!", en: "Don't park here! (plural)" },
        { t: "transform", how: "singular", from: "Seguite via Roma!", a: "Segui via Roma!", en: "Follow via Roma! (informal)" },
        {
          t: "transform",
          how: "singular",
          from: "Non fumate davanti all'entrata!",
          a: "Non fumare davanti all'entrata!",
          en: "Don't smoke in front of the entrance! (informal)"
        }
      ]
    }
  ]
});
