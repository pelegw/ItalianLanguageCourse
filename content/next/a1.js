/* The rebuilt level, staged: written by tools/content/run.js (README.md there, "Whole units"). Never loaded by
   index.html; the units go into content/<level>.js only at the switch. */
ITALIANO.register({
  level: "A1",
  next: true,
  title: "Primi passi",
  blurb: "After this level you can introduce yourself, order food and drink, get around town, talk about your family, home and routine, make simple plans and say what you did yesterday.",
  units: [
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
        questions: []
      },
      drills: [],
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
        ]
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
          en: "Bar Roma\nCoffee: 1.10\nCroissant: 1.20\nFresh orange juice: 3.00\nTotal: 5.30\nCash: 10.00\nChange: 4.70"
        }
      ],
      reading: {
        title: "Il Bar Roma",
        text: "Il Bar Roma è un bar molto buono, qui a Bologna. Un caffè costa un euro e dieci e un cappuccino costa un euro e cinquanta. Il cappuccino è molto buono! Un tè costa due euro.\n\nUn cornetto costa un euro e venti. Un panino costa quattro euro, e un panino con una birra costa sette euro.\n\nSono qui con un'amica. Vorrei un tè senza zucchero e due cornetti. Quant'è? Sono quattro euro e quaranta. Grazie e arrivederci!",
        en: "Bar Roma is a very good café, here in Bologna. A coffee costs one euro ten and a cappuccino costs one euro fifty. The cappuccino is very good! A tea costs two euros.\n\nA croissant costs one euro twenty. A sandwich costs four euros, and a sandwich with a beer costs seven euros.\n\nI'm here with a friend. I'd like a tea without sugar and two croissants. How much is it? It's four euros forty. Thank you and goodbye!",
        questions: []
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
      culture: "Un caffè in Italy is always an espresso, usually drunk standing at the counter, where it is cheaper than at a table. Cappuccino is a breakfast drink: Italians rarely order one after about 11 am, and never after a meal."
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
        questions: []
      },
      drills: [],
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
        ]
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
          en: "Work\nRestaurant in via Dante is looking for a waiter or waitress.\nLanguages: Italian and English. Speak to Luigi.\nShop in via Irnerio is looking for a shop assistant with experience.\nSpeak to Silvia.\nCompany in via Marconi is looking for an English teacher.\nLanguages: English and German. Speak to Elena."
        },
        {
          type: "card",
          title: "Meccanica Reno",
          rows: [["Nome", "Daniel Walker"], ["Lavoro", "Ingegnere"], ["Azienda", "Meccanica Reno S.r.l."], ["Città", "Bologna"], ["Ufficio", "051 555 0162"], ["E-mail", "d.walker@example.com"]],
          en: "Meccanica Reno\nName: Daniel Walker\nJob: Engineer\nCompany: Meccanica Reno S.r.l.\nCity: Bologna\nOffice: 051 555 0162\nE-mail: d.walker@example.com"
        }
      ],
      reading: {
        title: "Gli studenti della scuola",
        text: "Sara Fabbri è di Bologna. Fa l'infermiera e lavora in un ospedale qui in città. A scuola studia spagnolo.\n\nMarco Colombo è di Milano. È studente e studia all'università di Bologna. Qui studia inglese: per lui è facile.\n\nMi chiamo Emma Walker e sono inglese. In Inghilterra sono insegnante, ma qui a Bologna non lavoro. Studio italiano: è difficile, ma la classe è molto bella!",
        en: "Sara Fabbri is from Bologna. She's a nurse and works in a hospital here in the city. At the school she studies Spanish.\n\nMarco Colombo is from Milan. He's a student and studies at the University of Bologna. Here he studies English: for him it's easy.\n\nMy name is Emma Walker and I'm English. In England I'm a teacher, but here in Bologna I don't work. I study Italian: it's difficult, but the class is very nice!",
        questions: []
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
      culture: "In Italy people often address a university graduate as dottore or dottoressa, even when the person is not a medical doctor. Professional titles such as ingegnere, avvocato and professore are used with the surname or instead of it: Buongiorno, ingegnere! Between colleagues, though, Italians usually use first names and tu."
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
        questions: []
      },
      drills: [],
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
        ]
      },
      realia: [
        {
          type: "form",
          title: "Biblioteca comunale: modulo di iscrizione",
          source: "Mi chiamo Emma Walker: Walker è il cognome. La mia data di nascita è 12/03/1995 e il mio luogo di nascita è Londra. Sono inglese. Abito in via Marconi 24, 40122 Bologna. Il mio cellulare è 333 555 0147 e la mia e-mail è emma.walker@example.com.",
          en: "Municipal library: enrolment form. My name is Emma Walker: Walker is the surname. My date of birth is 12/03/1995 and my place of birth is London. I am English. I live at via Marconi 24, 40122 Bologna. My mobile is 333 555 0147 and my e-mail is emma.walker@example.com."
        },
        {
          type: "card",
          title: "Carta d'identità",
          rows: [["Cognome", "Esposito"], ["Nome", "Giulia"], ["Data di nascita", "15/06/1997"], ["Luogo di nascita", "Napoli"], ["Cittadinanza", "italiana"], ["Residenza", "Bologna, via Saragozza 31"], ["Stato civile", "nubile"]],
          en: "Identity card: surname Esposito; first name Giulia; date of birth 15/06/1997; place of birth Naples; citizenship Italian; residence Bologna, via Saragozza 31; marital status single."
        }
      ],
      reading: {
        title: "Telefono e indirizzi",
        text: "Scuola di lingue Due Torri\nIndirizzo: via dei Mille 12, 40121 Bologna\nTelefono: 051 555 0130\n\nSiamo una scuola di lingue a Bologna: italiano per stranieri e lingue straniere per italiani.\n\nSegreteria: segreteria@example.com, per l'iscrizione e per i prezzi.\nDomande sui corsi: corsi@example.com.\nDirettore dei corsi: Paolo Bianchi, bianchi@example.com.\n\nPer l'iscrizione: il modulo, un documento e una foto, per e-mail a segreteria@example.com.\nIl modulo è sul sito web della scuola.",
        en: "Due Torri Language School\nAddress: via dei Mille 12, 40121 Bologna\nTelephone: 051 555 0130\n\nWe are a language school in Bologna: Italian for foreigners and foreign languages for Italians.\n\nSecretary's office: segreteria@example.com, for enrolment and for prices.\nQuestions about the courses: corsi@example.com.\nDirector of the courses: Paolo Bianchi, bianchi@example.com.\n\nFor enrolment: the form, a document and a photo, by e-mail to segreteria@example.com.\nThe form is on the school's website.",
        questions: []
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
      culture: "Italian forms put the surname (cognome) before the first name (nome), and Italians often say their surname first at a desk. Almost every form also asks for the codice fiscale, a personal tax code of sixteen letters and digits made from your name, date and place of birth; foreigners who live in Italy get one too. A signature (firma) closes every form."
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
        questions: []
      },
      drills: [],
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
        ]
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
          en: "Giulia's area. Via Saragozza runs from piazza della Pace to viale del Parco. Via Cavour, via Mazzini and via della Chiesa leave from via Saragozza. Places: the bus stop, the pharmacy, the bank, the supermarket, the church, the gym, Giulia's house, the Bar Sole and the park."
        },
        {
          type: "signs",
          title: "Cartelli in città",
          lines: ["CHIUSO IL LUNEDÌ", "ENTRATA", "USCITA", "VIETATO FUMARE", "SENSO UNICO", "MUSEO CIVICO: GRATIS LA PRIMA DOMENICA DEL MESE"],
          en: "Signs in town: Closed on Mondays. Entrance. Exit. No smoking. One way. Museo civico: free on the first Sunday of the month."
        }
      ],
      reading: {
        title: "Come venire a scuola",
        text: "Benvenuti alla Scuola di lingue Due Torri! La scuola è in via dei Mille 12.\n\nIn autobus: alla stazione prendete l'autobus 25. La vostra fermata è la terza. Dalla fermata sono due minuti a piedi: attraversate la strada al semaforo e andate a destra. L'entrata è accanto al Bar Roma.\n\nA piedi: sono quindici minuti. Uscite dalla stazione e girate a sinistra. Continuate sempre dritto fino alla piazza con la chiesa. Dopo la chiesa girate a destra: siete in via dei Mille. Non attraversate fuori dalle strisce pedonali: c'è molto traffico!",
        en: "Welcome to the Scuola di lingue Due Torri! The school is in via dei Mille 12.\n\nBy bus: at the station take bus 25. Your stop is the third one. From the stop it's two minutes on foot: cross the road at the traffic lights and go right. The entrance is next to the Bar Roma.\n\nOn foot: it's fifteen minutes. Leave the station and turn left. Carry straight on as far as the square with the church. After the church turn right: you are in via dei Mille. Don't cross away from the zebra crossings: there's a lot of traffic!",
        questions: []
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
      culture: "In an Italian address the number comes after the name of the street: via Saragozza 31, via dei Mille 12. The word before the name tells you the kind of street: a via is an ordinary street, a viale a wide avenue, often with trees, a corso a main street, usually in the centre, a piazza a square, and a vicolo a narrow lane. In many old town centres you will see a sign reading ZTL (zona a traffico limitato, limited-traffic zone): only residents and authorised vehicles may drive in, so visitors' cars are not allowed and cameras fine those that enter."
    }
  ]
});
