/* The rebuilt level, staged: written by tools/content/run.js (README.md there, "Whole units"). Never loaded by
   index.html; the units go into content/<level>.js only at the switch. */
ITALIANO.register({
  level: "A1",
  epoch: 2,
  title: "Primi passi",
  blurb: "After this level you can introduce yourself, order food and drink, get around town, talk about your family, home and routine, make simple plans and say what you did yesterday.",
  units: [
    {
      id: "a1-01",
      title: "Ciao, piacere!",
      subtitle: "Greetings, names, tu or Lei",
      goals: ["Greet people and say goodbye at different times of day", "Say your name and ask someone else's", "Ask how someone is and answer", "Choose between tu and Lei", "Ask someone to repeat, and spell your name"],
      fields: [
        { en: "greetings and meeting", from: 0, to: 9 },
        { en: "courtesy and classroom phrases", from: 10, to: 22 },
        { en: "people and how you are", from: 23, to: 34 }
      ],
      vocab: [
        ["ciao", "hi / bye", "Ciao, Marco!", "Hi, Marco!"],
        ["buongiorno", "good morning", "Buongiorno, professore!", "Good morning, professor!"],
        ["buonasera", "good evening", "Buonasera, signor Rossi!", "Good evening, Mr Rossi!"],
        ["buonanotte", "good night", "Buonanotte, Anna!", "Good night, Anna!"],
        ["arrivederci", "goodbye", "Arrivederci, signora!", "Goodbye, madam!"],
        ["a presto", "see you soon", "Ciao, a presto!", "Bye, see you soon!"],
        ["piacere", "nice to meet you", "Piacere, sono Giulia.", "Nice to meet you, I'm Giulia."],
        ["salve", "hello", "Salve! Io sono Chiara.", "Hello! I'm Chiara."],
        ["benvenuto", "welcome", "Benvenuto, Tom!", "Welcome, Tom!"],
        ["ci vediamo", "see you", "Grazie, Tom, ci vediamo!", "Thanks, Tom, see you!"],
        ["sì", "yes", "Sì, sono Paolo.", "Yes, I am Paolo."],
        ["no", "no", "No, non sono Marco.", "No, I am not Marco."],
        ["e", "and", "Io sono Anna e lui è Marco.", "I am Anna and he is Marco."],
        ["per favore", "please", "Come si chiama, per favore?", "What is your name, please?"],
        ["grazie", "thank you", "Grazie, Anna!", "Thank you, Anna!"],
        ["prego", "you're welcome", "Grazie! - Prego!", "Thank you! - You're welcome!"],
        ["scusa", "excuse me, sorry (informal)", "Scusa, sei Luca?", "Excuse me, are you Luca?"],
        ["scusi", "excuse me, sorry (formal)", "Scusi, Lei è il signor Bianchi?", "Excuse me, are you Mr Bianchi?"],
        ["la lezione", "lesson", "Scusi, la lezione è con Paolo Bianchi?", "Excuse me, is the lesson with Paolo Bianchi?"],
        ["la classe", "class", "Marie è nella classe A1 con Alice.", "Marie is in class A1 with Alice."],
        ["certo", "of course", "Marco, ci vediamo a lezione? - Certo, a presto!", "Marco, see you in class? - Of course, see you soon!"],
        ["come si scrive?", "how do you spell it?", "Walker? Come si scrive?", "Walker? How do you spell it?"],
        ["può ripetere?", "can you repeat? (formal)", "Scusi, signora, può ripetere?", "Excuse me, madam, can you repeat?"],
        ["come stai?", "how are you? (informal)", "Ciao, Sara! Come stai?", "Hi, Sara! How are you?"],
        ["bene", "well, fine", "Sto bene, grazie.", "I'm fine, thanks."],
        ["molto", "very", "Sto molto bene, grazie.", "I'm very well, thanks."],
        ["il signore", "gentleman, Mr", "Lei è il signor Rossi?", "Are you Mr Rossi?"],
        ["la signora", "lady, Mrs", "Buonasera, signora Rossi!", "Good evening, Mrs Rossi!"],
        ["l'amico", "friend (male)", "Marco è l'amico di Sara.", "Marco is Sara's friend."],
        ["l'amica", "friend (female)", "Sara è l'amica di Marco.", "Sara is Marco's friend."],
        ["benissimo", "very well", "Sto benissimo, grazie!", "I'm very well, thanks!"],
        ["così così", "so-so", "Luca sta così così.", "Luca is so-so."],
        ["male", "badly", "Chiara sta male.", "Chiara is not well."],
        ["la persona", "person", "La persona con Sara è Luca.", "The person with Sara is Luca."],
        ["la signorina", "young lady, Miss", "Scusi, signorina, come si chiama?", "Excuse me, miss, what is your name?"]
      ],
      grammar: [
        {
          h: "Subject pronouns and essere: singular",
          table: [["io", "sono", "I am"], ["tu", "sei", "you are (informal)"], ["lui / lei", "è", "he is / she is"], ["Lei", "è", "you are (formal)"]],
          tcols: "sie",
          verb: ["essere"],
          body: "**Essere** (to be) changes with the person: **io sono**, **tu sei**, **lui / lei è**, and **Lei è** when you speak formally to one person.\n\nThe verb form already shows who is meant, so the pronoun is usually left out: **Sono Emma** is enough. Say the pronoun only to stress or contrast: **Io sono Marco, e tu?**\n\nTo make a sentence negative, put **non** just before the verb: **Non sono Luca.**\n\nA yes/no question keeps the word order of the statement; only your voice rises at the end: **Sei Tom?**",
          examples: [["Ciao, io sono Sara.", "Hi, I'm Sara."], ["Scusa, sei Tom?", "Excuse me, are you Tom?"], ["No, non sono Giulia.", "No, I'm not Giulia."], ["Lui è Pablo, l'amico di Tom.", "He is Pablo, Tom's friend."]]
        },
        {
          h: "Saying your name: mi chiamo",
          table: [["(io) mi chiamo", "my name is"], ["(tu) ti chiami", "your name is (informal)"], ["(lui / lei) si chiama", "his / her name is"], ["(Lei) si chiama", "your name is (formal)"]],
          tcols: "ie",
          body: "To give your name, Italian says **mi chiamo** (literally 'I call myself'). For now, learn the three forms as ready-made phrases: **mi chiamo**, **ti chiami**, **si chiama**.\n\nAsk a friend or a classmate **Come ti chiami?** Ask the teacher or an adult you don't know **Come si chiama?** The same **si chiama** also means 'his name is' or 'her name is'.\n\nYou can also simply say **sono** and your name: **Sono Emma.**",
          examples: [["Mi chiamo Tom, piacere.", "My name is Tom, nice to meet you."], ["Ciao! Come ti chiami?", "Hi! What's your name?"], ["Buonasera, signora, come si chiama?", "Good evening, madam, what is your name?"]]
        },
        {
          h: "Tu or Lei?",
          table: [
            ["scusa", "scusi", "excuse me, sorry"],
            ["come stai?", "come sta?", "how are you?"],
            ["come ti chiami?", "come si chiama?", "what is your name?"],
            ["e tu?", "e Lei?", "and you?"],
            ["puoi ripetere?", "può ripetere?", "can you repeat?"]
          ],
          tcols: "iie",
          body: "Use **tu** with friends, family, classmates and children. Use **Lei** with adults you don't know, with staff in offices and shops, and with your teacher.\n\n**Lei** (written here with a capital letter) takes the same verb form as **lui / lei**: **Lei è**, **come sta?**, **come si chiama?**\n\nMany everyday phrases come in pairs, one for tu and one for Lei: **scusa / scusi**, **come stai? / come sta?**, **e tu? / e Lei?**\n\nTo ask someone to say something again, say **puoi ripetere?** with tu and **può ripetere?** with Lei. Learn them as fixed phrases, and add **per favore** to sound more polite.\n\nWith **Lei** you often use a title: **signore**, **signora**, **signorina**. Before a surname **signore** drops its final -e: **il signor Rossi**, **Buonasera, signor Rossi!** Alone it keeps it: **Grazie, signore.** **Signora** and **signorina** do not change: **la signora Rossi**.\n\nTo answer **come stai?** or **come sta?**, say **benissimo**, **molto bene**, **bene**, **così così** or **male**, often with **grazie**; then ask back with **e tu?** or **e Lei?**",
          examples: [
            ["Ciao, Ana! Come stai?", "Hi, Ana! How are you?"],
            ["Buongiorno, signore, come sta?", "Good morning, sir, how are you?"],
            ["Scusi, Lei è il professore?", "Excuse me, are you the teacher?"],
            ["Professore, può ripetere, per favore?", "Professor, can you repeat, please?"]
          ]
        }
      ],
      phrases: [
        ["Buongiorno, come si chiama?", "Good morning, what is your name?"],
        ["Io sono Marco, e tu?", "I'm Marco, and you?"],
        ["Sto molto bene, grazie.", "I'm very well, thank you."],
        ["Lei è la signora Rossi?", "Are you Mrs Rossi?"],
        ["Lui è l'amico di Sara.", "He is Sara's friend."],
        ["Scusa, sei Giulia?", "Excuse me, are you Giulia?"],
        ["Grazie e arrivederci, signora!", "Thank you and goodbye, madam!"],
        ["Piacere, io sono l'amica di Marco.", "Nice to meet you, I'm Marco's friend."],
        ["Sì, sono Giulia, piacere!", "Yes, I'm Giulia, nice to meet you!"],
        ["Salve, mi chiamo Emma Walker.", "Hello, my name is Emma Walker."],
        ["Scusa, Ana, come si scrive?", "Sorry, Ana, how do you spell it?"],
        ["Scusa, puoi ripetere?", "Sorry, can you repeat?"],
        ["Ciao, Pablo, benvenuto!", "Hi, Pablo, welcome!"],
        ["Ci vediamo a lezione, Tom!", "See you in class, Tom!"],
        ["Buonasera, signorina, come sta?", "Good evening, miss, how are you?"],
        ["Benissimo, grazie, e Lei?", "Very well, thank you, and you?"],
        ["Così così, e tu?", "So-so, and you?"],
        ["Sì, certo, sono Emma Walker.", "Yes, of course, I'm Emma Walker."],
        ["Buonasera, signore, e benvenuto!", "Good evening, sir, and welcome!"],
        ["Scusi, professore, come si scrive?", "Excuse me, professor, how do you spell it?"],
        ["Ciao, Marco! Come va?", "Hi, Marco! How's it going?"],
        ["Come, scusa? Puoi ripetere?", "Sorry, what? Can you repeat?"],
        ["Grazie mille, Sara! A presto!", "Thanks a lot, Sara! See you soon!"],
        ["Ciao, Luca! A dopo!", "Bye, Luca! See you later!"],
        ["Ciao, io sono Elena, e tu come ti chiami?", "Hi, I'm Elena, and what's your name?"],
        ["Va bene, grazie. Arrivederci!", "All right, thanks. Goodbye!"]
      ],
      dialogue: {
        title: "Piacere!",
        setting: "The school corridor on the first day.",
        cast: { Marco: "m", Emma: "f" },
        lines: [
          ["Marco", "Ciao! Io sono Marco. E tu, come ti chiami?", "Hi! I'm Marco. And you, what's your name?"],
          ["Emma", "Ciao, Marco! Mi chiamo Emma.", "Hi, Marco! My name is Emma."],
          ["Marco", "Piacere, Emma!", "Nice to meet you, Emma!"],
          ["Emma", "Piacere! Come stai?", "Nice to meet you! How are you?"],
          ["Marco", "Bene, grazie. E tu?", "Fine, thanks. And you?"],
          ["Emma", "Molto bene, grazie. Scusa, lui è Giorgio?", "Very well, thanks. Excuse me, is he Giorgio?"],
          ["Marco", "No, lui non è Giorgio. Lui è Luca, l'amico di Giorgio.", "No, he isn't Giorgio. He's Luca, Giorgio's friend."],
          ["Emma", "E lei? È Sara?", "And her? Is she Sara?"],
          ["Marco", "Sì, lei è Sara, l'amica di Luca.", "Yes, she is Sara, Luca's friend."],
          ["Emma", "Grazie, Marco. A presto!", "Thanks, Marco. See you soon!"],
          ["Marco", "Prego! Ciao, Emma!", "You're welcome! Bye, Emma!"]
        ],
        questions: [
          { q: "How is Marco?", options: ["So-so", "Fine", "Not well"], a: 1 },
          { q: "How is Emma?", options: ["So-so", "Very well", "Not well"], a: 1 },
          { q: "Who does Emma think the young man is?", options: ["Marco", "Luca", "Giorgio"], a: 2 },
          { q: "What is the young man's real name?", options: ["Marco", "Giorgio", "Luca"], a: 2 },
          { q: "According to Marco, the young man is a friend of...", options: ["Giorgio", "Emma", "Pablo"], a: 0 },
          { q: "Whose friend is Sara?", options: ["Emma's", "Giorgio's", "Luca's"], a: 2 }
        ],
        order: [[5, 9]]
      },
      drills: [
        { q: "Buongiorno, io ___ Chiara Rossi.", a: "sono", options: ["è", "sono", "sei"], en: "Good morning, I am Chiara Rossi.", g: 0, base: "essere", typed: true },
        { q: "No, io non ___ Sara, sono Giulia.", a: "sono", options: ["sono", "sei", "è"], en: "No, I am not Sara, I'm Giulia.", g: 0, base: "essere", typed: true },
        { q: "Ciao, Luca! Io ___ l'amica di Anna.", a: "sono", options: ["sono", "è", "sei"], en: "Hi, Luca! I am Anna's friend.", g: 0, base: "essere", typed: true },
        {
          q: "Buonasera, signora, io ___ l'amico di Marco.",
          a: "sono",
          options: ["sono", "sei", "è"],
          en: "Good evening, madam, I am Marco's friend.",
          g: 0,
          base: "essere",
          typed: true
        },
        { q: "Ciao, tu ___ Ana?", a: "sei", options: ["sono", "sei", "è"], en: "Hi, are you Ana?", g: 0, base: "essere", typed: true },
        {
          q: "Scusa, tu ___ l'amica di Giorgio?",
          a: "sei",
          options: ["è", "sei", "sono"],
          en: "Excuse me, are you Giorgio's friend?",
          g: 0,
          base: "essere",
          typed: true
        },
        {
          q: "Tu ___ nella classe di Paolo Bianchi?",
          a: "sei",
          options: ["sei", "sono", "è"],
          en: "Are you (informal) in Paolo Bianchi's class?",
          g: 0,
          base: "essere",
          typed: true
        },
        { q: "E tu, ___ l'amico di Luca?", a: "sei", options: ["sono", "è", "sei"], en: "And you, are you Luca's friend?", g: 0, base: "essere", typed: true },
        { q: "Lui ___ Tom, l'amico di Emma.", a: "è", options: ["sono", "è", "sei"], en: "He is Tom, Emma's friend.", g: 0, base: "essere", typed: true },
        { q: "Sara ___ l'amica di Chiara.", a: "è", options: ["è", "sono", "sei"], en: "Sara is Chiara's friend.", g: 0, base: "essere", typed: true },
        { q: "Alice ___ nella classe A1.", a: "è", options: ["sei", "sono", "è"], en: "Alice is in class A1.", g: 0, base: "essere", typed: true },
        {
          q: "Scusi, signora, Lei ___ la signora Rossi?",
          a: "è",
          options: ["sono", "è", "sei"],
          en: "Excuse me, madam, are you (formal) Mrs Rossi?",
          g: 0,
          base: "essere",
          typed: true
        },
        {
          q: "Buonasera, signorina, Lei ___ Alice Brown?",
          a: "è",
          options: ["sono", "è", "sei"],
          en: "Good evening, miss, are you Alice Brown?",
          g: 0,
          base: "essere",
          typed: true
        },
        {
          q: "Benvenuto, signore! Lei ___ l'amico di Paolo?",
          a: "è",
          options: ["è", "sono", "sei"],
          en: "Welcome, sir! Are you Paolo's friend? (formal)",
          g: 0,
          base: "essere",
          typed: true
        },
        { q: "Buongiorno, ___ Marie Dubois.", a: "mi chiamo", options: ["mi chiamo", "si chiama", "ti chiami"], en: "Good morning, my name is Marie Dubois.", g: 1 },
        { q: "Piacere, ___ Giorgio.", a: "mi chiamo", options: ["si chiama", "ti chiami", "mi chiamo"], en: "Nice to meet you, my name is Giorgio.", g: 1 },
        {
          q: "Salve, signora, ___ Pablo García.",
          a: "mi chiamo",
          options: ["ti chiami", "si chiama", "mi chiamo"],
          en: "Hello, madam, my name is Pablo García.",
          g: 1
        },
        { q: "Io ___ Luca, e tu?", a: "mi chiamo", options: ["si chiama", "mi chiamo", "ti chiami"], en: "My name is Luca, and you?", g: 1 },
        { q: "Ciao, sono Tom. E tu, come ___?", a: "ti chiami", options: ["si chiama", "ti chiami", "mi chiamo"], en: "Hi, I'm Tom. And you, what's your name?", g: 1 },
        { q: "Scusa, come ___? Sei Giulia?", a: "ti chiami", options: ["mi chiamo", "si chiama", "ti chiami"], en: "Sorry, what's your name? Are you Giulia?", g: 1 },
        { q: "Tu ___ Chiara?", a: "ti chiami", options: ["ti chiami", "mi chiamo", "si chiama"], en: "Is your name Chiara? (informal)", g: 1 },
        { q: "Scusa, tu ___ Pablo?", a: "ti chiami", options: ["mi chiamo", "ti chiami", "si chiama"], en: "Excuse me, is your name Pablo? (informal)", g: 1 },
        { q: "Lui ___ Giorgio.", a: "si chiama", options: ["si chiama", "ti chiami", "mi chiamo"], en: "His name is Giorgio.", g: 1 },
        { q: "L'amica di Marco ___ Sara.", a: "si chiama", options: ["mi chiamo", "ti chiami", "si chiama"], en: "Marco's friend's name is Sara.", g: 1 },
        {
          q: "Lei ___ Alice, l'amica di Emma.",
          a: "si chiama",
          options: ["mi chiamo", "si chiama", "ti chiami"],
          en: "Her name is Alice; she is Emma's friend.",
          g: 1
        },
        { q: "Scusi, signore, come ___?", a: "si chiama", options: ["ti chiami", "mi chiamo", "si chiama"], en: "Excuse me, sir, what is your name?", g: 1 },
        { q: "Buonasera! Lei ___ Rossi?", a: "si chiama", options: ["mi chiamo", "ti chiami", "si chiama"], en: "Good evening! Is your name Rossi? (formal)", g: 1 },
        {
          q: "Grazie, signora. E Lei, come ___?",
          a: "si chiama",
          options: ["mi chiamo", "ti chiami", "si chiama"],
          en: "Thank you, madam. And you, what is your name?",
          g: 1
        },
        { q: "Signorina, ___ Marie Dubois?", a: "si chiama", options: ["ti chiami", "mi chiamo", "si chiama"], en: "Miss, is your name Marie Dubois? (formal)", g: 1 },
        { q: "___, Emma, tu sei nella classe A1?", a: "Scusa", options: ["Arrivederci", "Scusa", "Scusi"], en: "Excuse me, Emma, are you in class A1?", g: 2 },
        { q: "___, signora, Lei è Marie Dubois?", a: "Scusi", options: ["Scusa", "Arrivederci", "Scusi"], en: "Excuse me, madam, are you Marie Dubois?", g: 2 },
        {
          q: "___, professore, Lei è Paolo Bianchi?",
          a: "Scusi",
          options: ["Scusi", "Arrivederci", "Scusa"],
          en: "Excuse me, professor, are you Paolo Bianchi?",
          g: 2
        },
        { q: "Buonasera, signor Rossi, come ___?", a: "sta", options: ["sto", "stai", "sta"], en: "Good evening, Mr Rossi, how are you?", g: 2 },
        { q: "Salve, signorina, come ___?", a: "sta", options: ["stai", "sto", "sta"], en: "Hello, miss, how are you? (formal)", g: 2 },
        {
          q: "Ciao! Io sono Pablo. Tu come ___?",
          a: "ti chiami",
          options: ["ti chiami", "si chiama", "mi chiamo"],
          en: "Hi! I'm Pablo. What's your name? (informal)",
          g: 2
        },
        { q: "Così così. E ___, Marco?", a: "tu", options: ["io", "Lei", "tu"], en: "So-so. And you, Marco? (informal)", g: 2 },
        {
          q: "Scusi, signora Rossi, ___?",
          a: "può ripetere",
          options: ["come stai", "puoi ripetere", "può ripetere"],
          en: "Excuse me, Mrs Rossi, can you (formal) repeat?",
          g: 2
        },
        { q: "Scusa, Tom, ___?", a: "puoi ripetere", options: ["come sta", "puoi ripetere", "può ripetere"], en: "Sorry, Tom, can you repeat?", g: 2 },
        {
          q: "Giorgio, ___, per favore?",
          a: "puoi ripetere",
          options: ["puoi ripetere", "può ripetere", "come sta"],
          en: "Giorgio, can you repeat, please? (informal)",
          g: 2
        },
        { q: "Ciao, Luca! Io sto bene. E tu, come ___?", a: "stai", options: ["sta", "sto", "stai"], en: "Hi, Luca! I'm fine. And you, how are you?", g: 2 },
        {
          q: "Buongiorno, signorina! Io sono Paolo Bianchi. E Lei, come ___?",
          a: "si chiama",
          options: ["si chiama", "mi chiamo", "ti chiami"],
          en: "Good morning, miss! I'm Paolo Bianchi. And you, what is your name?",
          g: 2
        },
        {
          q: "___, signore, Lei è l'amico di Paolo Bianchi?",
          a: "Scusi",
          options: ["Scusa", "Scusi", "Arrivederci"],
          en: "Excuse me, sir, are you Paolo Bianchi's friend?",
          g: 2
        },
        {
          q: "Ciao, Paola! Come stai? - ___, grazie.",
          a: "bene",
          options: ["benissimo", "male", "bene"],
          en: "Hi, Paola! How are you (informal)? - Fine, thanks.",
          g: 2
        },
        { q: "Chiara, come stai? - Molto ___.", a: "male", options: ["benissimo", "bene", "male"], en: "Chiara, how are you (informal)? - Very bad.", g: 2 },
        {
          q: "Buonasera, signora. Come sta? - ___, grazie. E Lei?",
          a: "Così così",
          options: ["Male", "Benissimo", "Così così"],
          en: "Good evening, madam. How are you (formal)? - So-so, thanks. And you?",
          g: 2
        },
        {
          q: "Scusa, come sta Laura? - Sta ___, grazie.",
          a: "bene",
          options: ["benissimo", "male", "bene"],
          en: "Excuse me, how is Laura? - She's fine, thanks.",
          g: 2
        },
        { q: "Buongiorno, ___ Conti! Come sta?", a: "signor", options: ["signora", "signor", "signore"], en: "Good morning, Mr Conti! How are you (formal)?", g: 2 },
        { q: "Scusi, Lei è il ___ Ricci?", a: "signor", options: ["signore", "signora", "signor"], en: "Excuse me, are you Mr Ricci? (formal)", g: 2 },
        { q: "Arrivederci, ___ Marini!", a: "signor", options: ["signora", "signore", "signor"], en: "Goodbye, Mr Marini!", g: 2 },
        { q: "Il ___ Moretti è l'amico di Franco.", a: "signor", options: ["signora", "signor", "signore"], en: "Mr Moretti is Franco's friend.", g: 2 },
        { q: "Luigi non sta bene: sta ___.", a: "male", options: ["benissimo", "bene", "male"], en: "Luigi isn't well: he feels bad.", g: 2 },
        {
          q: "Buongiorno, professore, come sta? - Molto ___, grazie. E Lei?",
          a: "bene",
          options: ["certo", "male", "bene"],
          en: "Good morning, professor, how are you? - Very well, thanks. And you? (formal)",
          g: 2
        },
        { q: "Grazie, ___, e arrivederci!", a: "signore", options: ["signor", "signorina", "signore"], en: "Thank you, sir, and goodbye!", g: 2 },
        { q: "Sì, ___, sono Emma Walker. Piacere!", a: "signore", options: ["signor", "signora", "signore"], en: "Yes, sir, I'm Emma Walker. Nice to meet you!", g: 2 },
        {
          q: "Scusi, ___ Galli, può ripetere, per favore?",
          a: "signor",
          options: ["signore", "signorina", "signor"],
          en: "Excuse me, Mr Galli, can you repeat, please? (formal)",
          g: 2
        },
        {
          q: "Come sta Tom? - Non sta male: sta molto ___.",
          a: "bene",
          options: ["così così", "bene", "male"],
          en: "How is Tom? - He isn't unwell: he's very well.",
          g: 2
        }
      ],
      pratica: {
        title: "Alla segreteria della scuola",
        setting: "The school office on the first morning. A new student gives her name and is sent to her class.",
        cast: { Segretaria: "f", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Segretaria", "Buongiorno, mi dica.", "Good morning, how can I help you?"],
          ["Emma", "Buongiorno! La classe A1, per favore?", "Good morning! Class A1, please?"],
          ["Segretaria", "Certo. Come si chiama?", "Of course. What is your name?"],
          ["Emma", "Mi chiamo Emma Walker.", "My name is Emma Walker."],
          ["Segretaria", "Scusi, come si scrive Walker?", "Excuse me, how do you spell Walker?"],
          ["Emma", "Doppia vu, a, elle, cappa, e, erre.", "W, A, L, K, E, R."],
          ["Segretaria", "Grazie. Sì, Lei è nella classe di Paolo Bianchi, la classe A1.", "Thank you. Yes, you are in Paolo Bianchi's class, class A1."],
          ["Emma", "Bene, grazie! Arrivederci.", "Good, thank you! Goodbye."],
          ["Segretaria", "Prego. Arrivederci, signora!", "You're welcome. Goodbye, madam!"]
        ],
        phrases: [
          ["Greeting an official", "Buongiorno, signora!", "Good morning, madam!"],
          ["Giving name and surname", "Io sono Emma Walker.", "I'm Emma Walker."],
          ["Asking how a name is written", "Scusi, come si scrive?", "Excuse me, how do you spell it?"],
          ["Asking to repeat (formal)", "Può ripetere, per favore?", "Can you repeat, please?"],
          ["Spelling a name", "Emma: e, emme, emme, a.", "Emma: E, M, M, A."],
          ["Saying you did not understand", "Come, scusi?", "Sorry, what?"],
          ["Confirming it is you", "Sì, certo, sono io.", "Yes, of course, that's me."],
          ["Thanking and leaving", "Grazie, arrivederci!", "Thank you, goodbye!"]
        ],
        tf: [
          ["Emma Walker è nella classe A1.", true, "Emma Walker is in class A1.", 6],
          ["Emma è nella classe B1.", false, "Emma is in class B1.", 6],
          ["Walker si scrive con la doppia vu.", true, "Walker is spelt with a W.", 5],
          ["Emma si chiama Emma Bianchi.", false, "Emma's name is Emma Bianchi.", 3],
          ["Il professore di Emma è Paolo Bianchi.", true, "Emma's teacher is Paolo Bianchi.", 6],
          ["Walker si scrive con la doppia elle.", false, "Walker is spelt with a double L.", 5],
          ["Walker si scrive con la cappa.", true, "Walker is spelt with a K.", 5],
          ["Emma non è nella classe A1.", false, "Emma is not in class A1.", 6]
        ],
        order: [[2, 6]]
      },
      realia: [
        {
          type: "table",
          title: "Classe A1 - Sala 3 - Professore: Paolo Bianchi",
          head: ["Nome", "Cognome", "Classe"],
          rows: [["Emma", "Walker", "A1"], ["Tom", "Harris", "A1"], ["Pablo", "García", "A1"], ["Ana", "García", "A1"], ["Alice", "Brown", "A1"], ["Marie", "Dubois", "A1"]],
          en: "Class A1 - Room 3 - Teacher: Paolo Bianchi\nName | Surname | Class\nEmma | Walker | A1\nTom | Harris | A1\nPablo | García | A1\nAna | García | A1\nAlice | Brown | A1\nMarie | Dubois | A1",
          tf: [
            ["Tom si chiama Tom Harris.", true, "Tom's name is Tom Harris.", "Tom Harris A1"],
            ["Alice si chiama Alice Dubois.", false, "Alice's name is Alice Dubois.", "Alice Brown A1"],
            ["La classe A1 è nella sala 3.", true, "Class A1 is in room 3.", "Classe A1 - Sala 3 - Professore: Paolo Bianchi"],
            ["Pablo si chiama Pablo Harris.", false, "Pablo's name is Pablo Harris.", "Pablo García A1"],
            ["Marie si chiama Marie Dubois.", true, "Marie's name is Marie Dubois.", "Marie Dubois A1"],
            ["Marie è nella classe B1.", false, "Marie is in class B1.", "Marie Dubois A1"],
            ["Emma è nella classe A1.", true, "Emma is in class A1.", "Emma Walker A1"],
            ["Emma si chiama Emma Brown.", false, "Emma's name is Emma Brown.", "Emma Walker A1"]
          ]
        },
        {
          type: "form",
          title: "Scuola Due Torri",
          source: "Ciao, mi chiamo Ana García. Sono nella classe A1. Il professore è Paolo Bianchi.",
          en: "Hi, my name is Ana García. I am in class A1. The teacher is Paolo Bianchi.",
          tf: [
            ["Ana è nella classe A1.", true, "Ana is in class A1.", "Sono nella classe A1"],
            ["Ana è nella classe B1.", false, "Ana is in class B1.", "Sono nella classe A1"],
            ["Ana si chiama Ana García.", true, "Ana's name is Ana García.", "mi chiamo Ana García"],
            ["Ana si chiama Ana Walker.", false, "Ana's name is Ana Walker.", "mi chiamo Ana García"],
            ["Il professore di Ana è Paolo Bianchi.", true, "Ana's teacher is Paolo Bianchi.", "Il professore è Paolo Bianchi"],
            ["Il professore di Ana è il signor Rossi.", false, "Ana's teacher is Mr Rossi.", "Il professore è Paolo Bianchi"],
            ["García si scrive con la cappa.", false, "García is spelt with a K.", "mi chiamo Ana García"],
            ["Ana si chiama Ana Bianchi.", false, "Ana's name is Ana Bianchi.", "mi chiamo Ana García"]
          ],
          fields: [
            ["Nome", "Ana"],
            ["Cognome", "García", ["Garcia"]],
            ["Classe", "A1"],
            ["Professore", "Paolo Bianchi"]
          ]
        }
      ],
      reading: {
        title: "Un messaggio per Emma",
        text: "Ciao, Emma!\n\nMi chiamo Sara e sono l'amica di Marco. Piacere! Come stai? Io sto molto bene, grazie.\n\nIl professore si chiama Paolo Bianchi. Non è il signor Rossi! La signora Rossi è la professoressa di Luca. Luca è l'amico di Marco e sta bene. E tu, sei l'amica di Giulia? Giulia è molto simpatica.\n\nScusa, come si chiama l'amico di Giulia? È Luigi?\n\nGrazie e a presto!\nSara",
        en: "Hi, Emma!\n\nMy name is Sara and I am Marco's friend. Nice to meet you! How are you? I'm very well, thanks.\n\nThe teacher's name is Paolo Bianchi. He is not Mr Rossi! Mrs Rossi is Luca's teacher. Luca is Marco's friend and he is well. And you, are you Giulia's friend? Giulia is very nice.\n\nSorry, what is the name of Giulia's friend? Is it Luigi?\n\nThanks and see you soon!\nSara",
        questions: [
          { q: "Whose friend is Sara?", options: ["Luigi's", "Luca's", "Marco's"], a: 2 },
          { q: "How is Sara?", options: ["Not well", "So-so", "Very well"], a: 2 },
          { q: "What is the teacher's name?", options: ["Mr Rossi", "Paolo Bianchi", "Luigi"], a: 1 },
          { q: "Who is Mrs Rossi?", options: ["Sara's friend", "Luca's teacher", "Giulia's friend"], a: 1 },
          { q: "How is Luca?", options: ["Not well", "Well", "So-so"], a: 1 },
          { q: "What does Sara ask Emma about Giulia?", options: ["How to spell Giulia", "Whether Emma is Giulia's friend", "How Giulia is"], a: 1 }
        ],
        tf: [
          ["Sara è l'amica di Marco.", true, "Sara is Marco's friend.", "sono l'amica di Marco"],
          ["Giulia non è simpatica.", false, "Giulia is not nice.", "Giulia è molto simpatica"],
          ["Luca è l'amico di Marco.", true, "Luca is Marco's friend.", "Luca è l'amico di Marco"],
          ["Il professore è il signor Rossi.", false, "The teacher is Mr Rossi.", "Non è il signor Rossi!"],
          ["La professoressa di Luca è la signora Rossi.", true, "Luca's teacher is Mrs Rossi.", "La signora Rossi è la professoressa di Luca"],
          ["Luca sta male.", false, "Luca is not well.", "Luca è l'amico di Marco e sta bene"],
          ["Giulia è molto simpatica.", true, "Giulia is very nice.", "Giulia è molto simpatica"],
          ["Il professore si chiama Luigi.", false, "The teacher's name is Luigi.", "Il professore si chiama Paolo Bianchi"]
        ]
      },
      writing: {
        prompt: "Write a short message to a new classmate. Greet them, say your name, ask their name and how they are, and say goodbye.",
        words: [20, 40],
        model: "Ciao! Mi chiamo Tom, piacere! E tu, come ti chiami? Sei l'amico di Marco? Come stai? Io sto molto bene, grazie. Scusa, come si chiama il professore? Grazie e a presto!"
      },
      writing2: { kind: "form", realia: 1, prompt: "Complete your own school name badge: name, surname, class and teacher." },
      speaking: {
        prompt: "You meet an older person for the first time at a formal event. Introduce yourself politely.",
        points: ["Greet the person formally", "Say your name", "Say you are pleased to meet them", "Ask their name"],
        model: "Buonasera, signore! Mi chiamo Emma Walker, piacere. E Lei, come si chiama?"
      },
      roleplay: {
        scenario: "You are at a friend's party in Rome and someone you don't know comes over. Greet them, say your name, ask theirs and ask how they are.",
        role: "a friendly Italian guest of about your age at a party in Rome",
        starter: "Ciao! Io sono Chiara. E tu, come ti chiami?"
      },
      culture: "Ciao is only for people you would call tu; with strangers and in shops say buongiorno (until mid-afternoon) or buonasera (from about 5 pm). If you are unsure how formal to be, salve is a safe, neutral hello.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [["Come ti chiami?", "Mi chiamo Tom."], ["Come stai?", "Molto bene, grazie."], ["Grazie!", "Prego!"], ["Sei Luca?", "No, non sono Luca."], ["Come si scrive Marco?", "Emme, a, erre, ci, o."]]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Scusi, può", "ripetere?"], ["Ciao, a", "presto!"], ["Sto molto", "bene, grazie."], ["Lei è il", "signor Rossi?"], ["Come si", "scrive?"]]
        },
        {
          t: "sort",
          ask: "Which do you say to a friend (tu) and which to an adult you don't know (Lei)?",
          bins: ["tu", "Lei"],
          items: [["Come stai?", 0], ["Come sta?", 1], ["Scusa!", 0], ["Scusi!", 1], ["Come ti chiami?", 0], ["Puoi ripetere?", 0], ["Può ripetere?", 1], ["E Lei?", 1], ["Lei è il signor Bianchi?", 1], ["Sei Luca?", 0]]
        },
        {
          t: "sort",
          ask: "How is the person?",
          bins: ["well", "so-so", "not well"],
          items: [["Sto benissimo.", 0], ["Sto molto bene.", 0], ["Sto bene, grazie.", 0], ["Così così.", 1], ["Sto così così, grazie.", 1], ["Sto male.", 2], ["Sto molto male.", 2]]
        },
        {
          t: "passage",
          title: "Ciao!",
          text: "Ciao! ___ Tom e sono nella classe A1. Lui ___ Pablo, l'amico di Emma. E tu, come ___? ___ l'amica di Marco? Come ___? Io sto molto bene. A presto!",
          gaps: [
            { a: "Mi chiamo", options: ["Mi chiamo", "Ti chiami", "Si chiama"] },
            { a: "è", base: "essere" },
            { a: "ti chiami", options: ["si chiama", "ti chiami", "mi chiamo"] },
            { a: "Sei", options: ["Sono", "È", "Sei"] },
            { a: "stai", options: ["stai", "sta", "sto"] }
          ],
          en: "Hi! My name is Tom and I'm in class A1. He is Pablo, Emma's friend. And you, what's your name? Are you Marco's friend? How are you? I'm very well. See you soon!"
        },
        {
          t: "transform",
          how: "formal",
          from: "Scusa, come ti chiami?",
          a: "Scusi, come si chiama?",
          also: ["Scusi, Lei come si chiama?"],
          en: "Excuse me, what is your name? (formal)"
        },
        { t: "transform", how: "formal", from: "Come stai?", a: "Come sta?", also: ["Lei come sta?"], en: "How are you? (formal)" },
        {
          t: "transform",
          how: "formal",
          from: "Sei l'amico di Marco?",
          a: "È l'amico di Marco?",
          also: ["Lei è l'amico di Marco?"],
          en: "Are you Marco's friend? (formal)"
        },
        { t: "transform", how: "informal", from: "Scusi, Lei è Tom?", a: "Scusa, sei Tom?", also: ["Scusa, tu sei Tom?"], en: "Excuse me, are you Tom? (informal)" },
        { t: "transform", how: "informal", from: "Bene, grazie, e Lei?", a: "Bene, grazie, e tu?", en: "Fine, thanks, and you? (informal)" },
        { t: "transform", how: "informal", from: "Lei come si chiama?", a: "Tu come ti chiami?", also: ["Come ti chiami?"], en: "What is your name? (informal)" },
        { t: "transform", how: "negative", from: "Sono Giulia.", a: "Non sono Giulia.", also: ["Io non sono Giulia."], en: "I am not Giulia." },
        { t: "transform", how: "negative", from: "Lui è il professore.", a: "Lui non è il professore.", also: ["Non è il professore."], en: "He is not the teacher." }
      ]
    },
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
        ["l'Austria", "Austria", "L'Austria è piccola, la Germania è grande.", "Austria is small, Germany is big."],
        ["il Brasile", "Brazil", "Il Brasile è grande e molto bello.", "Brazil is big and very beautiful."],
        ["la Cina", "China", "Ilaria è italiana, ma abita in Cina.", "Ilaria is Italian, but she lives in China."],
        ["la Germania", "Germany", "Roberto è svizzero, ma abita in Germania.", "Roberto is Swiss, but he lives in Germany."],
        ["il Giappone", "Japan", "Sono di Bologna, ma abito in Giappone.", "I'm from Bologna, but I live in Japan."],
        ["il Portogallo", "Portugal", "Il Portogallo è piccolo, ma molto bello.", "Portugal is small, but very beautiful."],
        ["la Spagna", "Spain", "La Spagna è un paese molto bello.", "Spain is a very beautiful country."],
        ["la Svizzera", "Switzerland", "La Svizzera è un paese piccolo.", "Switzerland is a small country."],
        ["il nord", "north", "In Italia, Milano è a nord e Napoli è a sud.", "In Italy, Milan is in the north and Naples is in the south."],
        ["il sud", "south", "Il sud è molto bello.", "The south is very beautiful."],
        ["italiano", "Italian", "Marco è italiano.", "Marco is Italian."],
        ["inglese", "English", "Emma è inglese.", "Emma is English."],
        ["americano", "American", "Tom è americano.", "Tom is American."],
        ["francese", "French", "Lei è francese?", "Is she French?"],
        ["tedesco", "German", "Franco non è tedesco, è svizzero.", "Franco isn't German, he's Swiss."],
        ["spagnolo", "Spanish", "Pablo è spagnolo, ma abita a Bologna.", "Pablo is Spanish, but he lives in Bologna."],
        ["austriaco", "Austrian", "Non sono tedesca: sono austriaca.", "I'm not German: I'm Austrian."],
        ["brasiliano", "Brazilian", "Siamo brasiliani, non portoghesi.", "We're Brazilian, not Portuguese."],
        ["cinese", "Chinese", "Parlo un po' di cinese.", "I speak a little Chinese."],
        ["giapponese", "Japanese", "Siete giapponesi? No, siamo cinesi.", "Are you Japanese? No, we're Chinese."],
        ["portoghese", "Portuguese", "Carla non è italiana: è portoghese.", "Carla isn't Italian: she's Portuguese."],
        ["svizzero", "Swiss", "Franco e Silvia sono svizzeri.", "Franco and Silvia are Swiss."],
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
        ["la capitale", "capital", "Roma è la capitale d'Italia.", "Rome is the capital of Italy."],
        ["il mondo", "world", "Il mondo è piccolo!", "It's a small world!"],
        ["lo straniero", "foreigner", "Qui a Bologna sono straniero.", "Here in Bologna I'm a foreigner."],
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
          examples: [
            ["Emma e Ana sono europee.", "Emma and Ana are European."],
            ["Marie è francese e Alice è inglese.", "Marie is French and Alice is English."],
            ["Pablo e Ana sono spagnoli.", "Pablo and Ana are Spanish."],
            ["Luca è italiano e Giulia è italiana.", "Luca is Italian and Giulia is Italian."]
          ]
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
          examples: [
            ["Tom non è inglese: è americano, di Boston.", "Tom isn't English: he's American, from Boston."],
            ["Ana è di Madrid, ma abita a Bologna.", "Ana is from Madrid, but she lives in Bologna."],
            ["Giulia è di Napoli, ma abita a Bologna.", "Giulia is from Naples, but she lives in Bologna."],
            ["Emma abita in via Marconi 24.", "Emma lives at via Marconi 24."],
            ["Abiti in Inghilterra? Sì, abito a Londra.", "Do you live in England? Yes, I live in London."]
          ]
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
        { q: "Luigi e Roberto ___ in Brasile.", a: "sono", options: ["siamo", "sono", "è"], en: "Luigi and Roberto are in Brazil.", g: 0, base: "essere", typed: true },
        { q: "Milano ___ una città molto grande.", a: "è", options: ["sei", "sono", "è"], en: "Milan is a very big city.", g: 0, base: "essere", typed: true },
        { q: "Di dove ___, Tom?", a: "sei", options: ["è", "siete", "sei"], en: "Where are you from, Tom? (informal)", g: 0, base: "essere", typed: true },
        { q: "Noi ___ di Napoli, in Italia.", a: "siamo", options: ["siamo", "sono", "siete"], en: "We are from Naples, in Italy.", g: 0, base: "essere", typed: true },
        { q: "Voi ___ studenti?", a: "siete", options: ["sono", "siete", "sei"], en: "Are you (plural) students?", g: 0, base: "essere", typed: true },
        { q: "Io ___ Elena e abito in Italia.", a: "sono", options: ["sei", "è", "sono"], en: "I'm Elena and I live in Italy.", g: 0, base: "essere", typed: true },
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
        {
          q: "Tu e Marco ___ di Milano?",
          a: "siete",
          options: ["sono", "siamo", "siete"],
          en: "Are you and Marco from Milan? (informal)",
          g: 0,
          base: "essere",
          typed: true
        },
        {
          q: "Sara è ___, di Bologna.",
          a: "italiana",
          options: ["italiane", "italiano", "italiana"],
          en: "Sara is Italian, from Bologna.",
          g: 1,
          base: "italiano",
          typed: true
        },
        {
          q: "Marco e Luca sono ___.",
          a: "italiani",
          options: ["italiane", "italiano", "italiani"],
          en: "Marco and Luca are Italian.",
          g: 1,
          base: "italiano",
          typed: true
        },
        {
          q: "Laura e Chiara sono ___.",
          a: "italiane",
          options: ["italiani", "italiana", "italiane"],
          en: "Laura and Chiara are Italian.",
          g: 1,
          base: "italiano",
          typed: true
        },
        {
          q: "Marco è ___, di Milano.",
          a: "italiano",
          options: ["italiana", "italiano", "italiani"],
          en: "Marco is Italian, from Milan.",
          g: 1,
          base: "italiano",
          typed: true
        },
        {
          q: "Tom è ___ e abita a Bologna.",
          a: "americano",
          options: ["americani", "americana", "americano"],
          en: "Tom is American and lives in Bologna.",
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
          q: "Elena è ___, di Parigi.",
          a: "francese",
          options: ["francese", "francesa", "francesi"],
          en: "Elena is French, from Paris.",
          g: 1,
          base: "francese",
          typed: true
        },
        {
          q: "Elena e Marie sono ___, di Parigi.",
          a: "francesi",
          options: ["francesa", "francesi", "francese"],
          en: "Elena and Marie are French, from Paris.",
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
          q: "Ana non è francese: è ___.",
          a: "spagnola",
          options: ["spagnole", "spagnolo", "spagnola"],
          en: "Ana isn't French: she's Spanish.",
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
        { q: "Franco abita ___ Firenze.", a: "a", options: ["di", "a", "in"], en: "Franco lives in Florence.", g: 2 },
        { q: "Abiti ___ Austria?", a: "in", options: ["di", "a", "in"], en: "Do you live in Austria? (informal)", g: 2 },
        { q: "Io ___ parlo tedesco, parlo inglese.", a: "non", options: ["no", "a", "non"], en: "I don't speak German, I speak English.", g: 2 },
        { q: "Tom è di Boston, ma abita ___ Bologna.", a: "a", options: ["di", "in", "a"], en: "Tom is from Boston, but he lives in Bologna.", g: 2 },
        { q: "Pablo non è di Roma: è ___ Madrid.", a: "di", options: ["in", "a", "di"], en: "Pablo isn't from Rome: he's from Madrid.", g: 2 },
        { q: "Ana e Pablo ___ sono italiani.", a: "non", options: ["di", "no", "non"], en: "Ana and Pablo aren't Italian.", g: 2 },
        { q: "Scusi, Lei abita ___ Milano?", a: "a", options: ["a", "in", "di"], en: "Excuse me, do you live in Milan? (formal)", g: 2 },
        { q: "Elena non abita a Parigi: abita ___ Italia.", a: "in", options: ["di", "a", "in"], en: "Elena doesn't live in Paris: she lives in Italy.", g: 2 },
        { q: "Io ___ abito a Roma, abito a Napoli.", a: "non", options: ["non", "in", "no"], en: "I don't live in Rome, I live in Naples.", g: 2 },
        { q: "Laura abita ___ via Dante 8.", a: "in", options: ["non", "di", "in"], en: "Laura lives on Via Dante 8.", g: 2 },
        { q: "Piacere, sono Chiara, ___ Roma.", a: "di", options: ["a", "in", "di"], en: "Nice to meet you, I'm Chiara, from Rome.", g: 2 },
        { q: "Il Portogallo ___ è un paese grande.", a: "non", options: ["in", "no", "non"], en: "Portugal isn't a big country.", g: 2 },
        { q: "Emma non abita a Londra: abita ___ Bologna.", a: "a", options: ["in", "di", "a"], en: "Emma doesn't live in London: she lives in Bologna.", g: 2 },
        { q: "Abiti ___ via Irnerio, Tom?", a: "in", options: ["in", "di", "nella"], en: "Do you live in via Irnerio, Tom? (informal)", g: 2 },
        { q: "Paola abita ___ piazza Garibaldi.", a: "in", options: ["in", "di", "nella"], en: "Paola lives in piazza Garibaldi.", g: 2 },
        { q: "Abito ___ piazza Verdi. E tu?", a: "in", options: ["in", "di", "nella"], en: "I live in piazza Verdi. And you? (informal)", g: 2 },
        { q: "Sono di Napoli, ma abito qui, ___ via Cavour.", a: "in", options: ["in", "di", "nella"], en: "I'm from Naples, but I live here, in via Cavour.", g: 2 },
        {
          q: "Ciao, Roberto! Abiti ___ piazza Garibaldi?",
          a: "in",
          options: ["in", "di", "nella"],
          en: "Hi, Roberto! Do you live in piazza Garibaldi? (informal)",
          g: 2
        },
        {
          q: "Franco non è austriaco: è ___.",
          a: "svizzero",
          options: ["svizzera", "Svizzera", "svizzero"],
          en: "Franco isn't Austrian: he's Swiss.",
          g: 1,
          typed: false
        },
        { q: "Parlo ___ e inglese.", a: "portoghese", options: ["Portogallo", "Portoghese", "portoghese"], en: "I speak Portuguese and English.", g: 1, typed: false },
        { q: "Pablo è di Madrid, in ___.", a: "Spagna", options: ["spagna", "Spagna", "spagnolo"], en: "Pablo is from Madrid, in Spain.", g: 1, typed: false },
        {
          q: "Giulia e Laura sono ___, di Napoli.",
          a: "italiane",
          options: ["Italia", "italiane", "Italiane"],
          en: "Giulia and Laura are Italian, from Naples.",
          g: 1,
          typed: false
        },
        { q: "Sono ___, ma abito in Italia.", a: "cinese", options: ["Cinese", "cinese", "Cina"], en: "I'm Chinese, but I live in Italy.", g: 1, typed: false },
        {
          q: "Silvia è svizzera e abita in ___.",
          a: "Svizzera",
          options: ["svizzero", "Svizzera", "svizzera"],
          en: "Silvia is Swiss and lives in Switzerland.",
          g: 1,
          typed: false
        },
        { q: "Abito a Parigi, in ___.", a: "Francia", options: ["francese", "Francia", "francia"], en: "I live in Paris, in France.", g: 1, typed: false },
        { q: "Scusa, parli ___?", a: "tedesco", options: ["Tedesco", "Germania", "tedesco"], en: "Excuse me, do you speak German? (informal)", g: 1, typed: false }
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
          ["Pablo è nella classe di Paolo Bianchi.", true, "Pablo is in Paolo Bianchi's class.", 8],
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
            ["Nazionalità", "spagnolo"],
            ["Città", "Madrid"],
            ["Paese", "Spagna"],
            [
              "Lingue",
              "spagnolo e inglese, e un po' di italiano",
              ["spagnolo, inglese e un po' di italiano", "spagnolo, inglese, un po' di italiano", "spagnolo e inglese, un po' di italiano", "spagnolo, inglese, italiano", "spagnolo, inglese e italiano"]
            ],
            ["Corso", "italiano A1", ["classe di italiano A1"]]
          ]
        }
      ],
      reading: {
        title: "Il profilo di Pablo",
        text: "Ciao a tutti!\n\nMi chiamo Pablo e sono spagnolo, di Madrid. Madrid è una città molto grande e molto bella. Parlo spagnolo, inglese e un po' di italiano.\n\nAna e io siamo qui a Bologna. Ana è spagnola, di Madrid. Siamo studenti.\n\nQui siamo dodici studenti di quattro paesi. Tom è americano, di Boston. Emma e Alice sono inglesi, di Londra. Marie è francese, di Parigi.\n\nE voi, di dove siete? Siete italiani?\n\nA presto!\nPablo",
        en: "Hi everyone!\n\nMy name is Pablo and I'm Spanish, from Madrid. Madrid is a very big and very beautiful city. I speak Spanish, English and a little Italian.\n\nAna and I are here in Bologna. Ana is Spanish, from Madrid. We are students.\n\nThere are twelve of us here, students from four countries. Tom is American, from Boston. Emma and Alice are English, from London. Marie is French, from Paris.\n\nAnd you, where are you from? Are you Italian?\n\nSee you soon!\nPablo",
        tf: [
          ["Pablo è di Madrid.", true, "Pablo is from Madrid.", "sono spagnolo, di Madrid"],
          ["Madrid è una città piccola.", false, "Madrid is a small city.", "una città molto grande"],
          ["Ana e Pablo sono a Bologna.", true, "Ana and Pablo are in Bologna.", "Ana e io siamo qui a Bologna"],
          ["Ana è italiana.", false, "Ana is Italian.", "Ana è spagnola, di Madrid"],
          ["Tom è di Boston.", true, "Tom is from Boston.", "Tom è americano, di Boston"],
          ["Gli studenti sono di tre paesi.", false, "The students are from three countries.", "dodici studenti di quattro paesi"],
          ["Alice è inglese.", true, "Alice is English.", "Emma e Alice sono inglesi"],
          ["Emma e Alice sono americane.", false, "Emma and Alice are American.", "Emma e Alice sono inglesi"]
        ],
        questions: [
          { q: "Which city is Pablo from?", options: ["Madrid", "Bologna", "Paris"], a: 0 },
          { q: "How does Pablo describe Madrid?", options: ["Very big and very beautiful", "Small but beautiful", "Big but not very beautiful"], a: 0 },
          { q: "How much Italian does Pablo speak?", options: ["None", "A little", "Very well"], a: 1 },
          { q: "Where are Pablo and Ana now?", options: ["In Bologna", "In London", "In Madrid"], a: 0 },
          { q: "What nationality is Ana?", options: ["Italian", "Spanish", "French"], a: 1 },
          { q: "How many students are there in the class?", options: ["Three", "Twelve", "Four"], a: 1 }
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
          text: "Ciao! Mi chiamo Laura e ___ italiana, di Napoli, ma abito a Bologna. Emma e Marco ___ amici di Tom. Tom ___ americano, di Boston. Ana e Pablo, voi ___ di Madrid? E tu, ___ di qui?",
          gaps: [
            { a: "sono", base: "essere" },
            { a: "sono", options: ["sono", "siamo", "è"] },
            { a: "è", base: "essere" },
            { a: "siete", options: ["siete", "sono", "sei"] },
            { a: "sei", base: "essere" }
          ],
          en: "Hi! My name is Laura and I'm Italian, from Naples, but I live in Bologna. Emma and Marco are friends of Tom's. Tom is American, from Boston. Ana and Pablo, are you from Madrid? And you, are you from here?"
        },
        { t: "transform", how: "negative", from: "Parlo tedesco.", a: "Non parlo tedesco.", also: ["Io non parlo tedesco."], en: "I don't speak German." },
        { t: "transform", how: "negative", from: "Marco è di Milano.", a: "Marco non è di Milano.", en: "Marco isn't from Milan." },
        { t: "transform", how: "singular", from: "Siete inglesi?", a: "Sei inglese?", also: ["Tu sei inglese?"], en: "Are you English? (informal)" },
        { t: "transform", how: "negative", from: "Abito a Roma.", a: "Non abito a Roma.", also: ["Io non abito a Roma."], en: "I don't live in Rome." },
        { t: "transform", how: "negative", from: "Sei di Napoli.", a: "Non sei di Napoli.", also: ["Tu non sei di Napoli."], en: "You aren't from Naples. (informal)" },
        { t: "transform", how: "negative", from: "Siamo di Firenze.", a: "Non siamo di Firenze.", also: ["Noi non siamo di Firenze."], en: "We aren't from Florence." }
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
        { en: "money and paying", from: 33, to: 51 }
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
        ["fare colazione", "to have breakfast", "Faccio colazione con un cappuccino e un cornetto.", "I have a cappuccino and a croissant for breakfast."],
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
        ["il prezzo", "price", "Tre euro per una spremuta d'arancia? È un buon prezzo!", "Three euros for a fresh orange juice? That's a good price!"],
        ["il resto", "change (money back)", "Ecco il resto, signora.", "Here is your change, madam."],
        ["la carta di credito", "credit card", "Ecco la carta di credito.", "Here is the credit card."],
        ["il totale", "total", "Il totale è sei euro e venti.", "The total is six euros twenty."],
        ["lo scontrino", "receipt", "Scusi, lo scontrino, per favore.", "Excuse me, the receipt, please."],
        ["il bancomat", "debit card; cash machine", "Vorrei pagare con il bancomat.", "I'd like to pay by debit card."],
        ["il centesimo", "cent (one hundredth of a euro)", "Scusi, il biscotto costa cinquanta centesimi?", "Excuse me, does the biscuit cost fifty cents?"]
      ],
      grammar: [
        {
          h: "Nouns: masculine or feminine, singular or plural",
          table: [
            ["panino (m.)", "panini", "sandwich / sandwiches"],
            ["birra (f.)", "birre", "beer / beers"],
            ["bicchiere (m.)", "bicchieri", "glass / glasses"],
            ["caffè (m.)", "caffè", "coffee / coffees"],
            ["bar (m.)", "bar", "café / cafés"],
            ["lezione (f.)", "lezioni", "lesson / lessons"],
            ["classe (f.)", "classi", "class / classes"]
          ],
          tcols: "iie",
          pairs: "plural",
          body: "Every Italian noun is **masculine** or **feminine**, and the ending usually tells you which. Nouns in **-o** are mostly masculine (**panino**, **cornetto**); nouns in **-a** are mostly feminine (**birra**, **tazza**).\n\nNouns in **-e** can be masculine or feminine: **il bicchiere** is masculine, **la chiave** and **la lezione** are feminine. Learn them with their gender. Nouns in **-zione** and **-tà** are feminine (**la lezione**, **la città**).\n\nTo make the plural, **-o** becomes **-i** (**panino**, **panini**), **-a** becomes **-e** (**birra**, **birre**) and **-e** becomes **-i** (**bicchiere**, **bicchieri**).\n\nNouns that end in an accented vowel or in a consonant do not change in the plural: **un caffè**, **due caffè**; **un bar**, **due bar**. The word for 'the' also changes with gender and number; Unit 4 explains it fully.",
          examples: [
            ["Due cappuccini, per favore.", "Two cappuccinos, please."],
            ["Tre panini e due birre, grazie.", "Three sandwiches and two beers, thanks."],
            ["Quattro caffè e due tè, per favore.", "Four coffees and two teas, please."],
            ["Una lezione di italiano e due lezioni di inglese.", "One Italian lesson and two English lessons."],
            ["Un bicchiere d'acqua e due bicchieri di latte.", "One glass of water and two glasses of milk."]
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
          examples: [
            ["Un caffè e una spremuta d'arancia, per favore.", "A coffee and a fresh orange juice, please."],
            ["Per me un'acqua frizzante.", "A sparkling water for me."],
            ["Tommaso è uno studente svizzero.", "Tommaso is a Swiss student."]
          ]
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
          body: "There are three easy ways to order. **Vorrei** (I would like) is the polite one: **Vorrei un cappuccino, per favore.** **Per me** (for me) simply names what you want: **Per me un caffè.** **Prendo** (I'll have) is a form of the verb **prendere**; for now, use it as a ready-made word. You will also hear **voglio** (I want), another fixed form for now: it is too direct for ordering, so order with **vorrei**, but people say **voglio** when they refuse or insist: **No, grazie, non voglio latte.**\n\nTo ask the price of one thing, say **Quanto costa?** or **Quanto costa un cornetto?** To ask the total, say **Quant'è?** The answer often starts with **Sono**: **Sono tre euro.**\n\n**Euro** never changes: **un euro**, **due euro**, **venti euro**. A price is said with **e** between the euros and the cents: **due euro e cinquanta** (2,50 euros; Italian writes a comma where English writes a point).\n\n**Con** means 'with' and **senza** means 'without': **un tè con latte**, **un caffè senza zucchero**.",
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
        ["Scusi, un po' di latte freddo, per favore.", "Excuse me, a little cold milk, please."],
        ["Prendo un toast e un'acqua naturale.", "I'll have a toasted sandwich and a still water."],
        ["Il totale è otto euro e quaranta.", "The total is eight euros forty."],
        ["Una spremuta d'arancia e un toast. Quant'è?", "A fresh orange juice and a toasted sandwich. How much is that?"],
        ["Offro io! Due caffè, per favore.", "My treat! Two coffees, please."],
        ["Per me un succo di frutta, per favore.", "A fruit juice for me, please."]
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
          q: "Vorrei due ___ e una birra.",
          a: "panini",
          options: ["panine", "panini", "panino"],
          en: "I'd like two sandwiches and a beer.",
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
        { q: "Due ___ di tè, per favore.", a: "tazze", options: ["tazze", "tazzi", "tazza"], en: "Two cups of tea, please.", g: 0, base: "tazza", typed: true },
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
        { q: "Due ___ di italiano e una di inglese.", a: "lezioni", options: ["lezioni", "lezione", "leziona"], en: "Two Italian lessons and one English one.", g: 0 },
        { q: "Qui le ___ sono piccole.", a: "classi", options: ["classe", "classi", "classa"], en: "The classes here are small.", g: 0 },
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
        { q: "Vorrei pagare ___ carta di credito.", a: "con", options: ["con", "in", "senza"], en: "I'd like to pay by credit card.", g: 2 },
        { q: "Un tramezzino ___ burro, per favore.", a: "senza", options: ["senza", "per", "con"], en: "A sandwich without butter, please.", g: 2 },
        { q: "Scusi, ___ costa il cappuccino?", a: "quanto", options: ["quanto", "quant'è", "prendo"], en: "Excuse me, how much is the cappuccino?", g: 2 },
        { q: "Buongiorno! ___ me un tè caldo, per favore.", a: "Per", options: ["Con", "Senza", "Per"], en: "Good morning! A hot tea for me, please.", g: 2 },
        { q: "Due cappuccini? ___!", a: "Subito", options: ["Quanto", "Senza", "Subito"], en: "Two cappuccinos? Straight away!", g: 2 },
        { q: "Matteo è ___ studente di Bologna.", a: "uno", options: ["una", "un", "uno"], en: "Matteo is a student from Bologna.", g: 1 },
        { q: "Emma è ___ amica di Paola.", a: "un'", options: ["uno", "un", "un'"], en: "Emma is a friend of Paola's.", g: 1 },
        { q: "Vorrei ___ acqua naturale e un toast.", a: "un'", options: ["un'", "un", "uno"], en: "I'd like a still water and a toasted sandwich.", g: 1 },
        { q: "Per Paola ___ cappuccino grande, per favore.", a: "un", options: ["una", "un", "uno"], en: "A large cappuccino for Paola, please.", g: 1 },
        { q: "Prendo un panino e ___ birra.", a: "una", options: ["una", "un'", "uno"], en: "I'll have a sandwich and a beer.", g: 1 },
        { q: "La lezione è molto ___.", a: "bella", options: ["bella", "bello", "belli"], en: "The lesson is very nice.", g: 0 },
        { q: "La colazione qui è molto ___.", a: "buona", options: ["buona", "buono", "buoni"], en: "Breakfast here is very good.", g: 0 },
        { q: "È ___ lezione di italiano.", a: "una", options: ["un", "una", "un'"], en: "It's an Italian lesson.", g: 0 },
        {
          q: "Buongiorno, signora. ___ una spremuta d'arancia, per favore.",
          a: "Vorrei",
          options: ["Vorrei", "Voglio", "Prego"],
          en: "Good morning, madam. I'd like a fresh orange juice, please.",
          g: 2
        },
        {
          q: "Scusi, ___ un toast e un'acqua naturale.",
          a: "vorrei",
          options: ["vorrei", "voglio", "ecco"],
          en: "Excuse me, I'd like a toasted sandwich and a still water.",
          g: 2
        },
        {
          q: "___ due cornetti e un caffè, per favore.",
          a: "Vorrei",
          options: ["Vorrei", "Voglio", "Costa"],
          en: "I'd like two croissants and a coffee, please.",
          g: 2
        },
        { q: "___ pagare in contanti, per favore.", a: "Vorrei", options: ["Vorrei", "Voglio", "Pago"], en: "I'd like to pay in cash, please.", g: 2 },
        {
          q: "___ un macchiato senza zucchero, per favore.",
          a: "Vorrei",
          options: ["Vorrei", "Voglio", "Prego"],
          en: "I'd like a macchiato without sugar, please.",
          g: 2
        },
        {
          q: "Buonasera. ___ una birra e un panino, per favore.",
          a: "Vorrei",
          options: ["Vorrei", "Voglio", "Grazie"],
          en: "Good evening. I'd like a beer and a sandwich, please.",
          g: 2
        },
        {
          q: "Scusi, ___ un bicchiere d'acqua frizzante.",
          a: "vorrei",
          options: ["voglio", "vorrei", "volere"],
          en: "Excuse me, I'd like a glass of sparkling water.",
          g: 2
        },
        {
          q: "Buonasera. ___ un'acqua naturale, per favore.",
          a: "Vorrei",
          options: ["Voglio", "Vorrei", "Volere"],
          en: "Good evening. I'd like a still water, please.",
          g: 2
        },
        {
          q: "Scusi, ___ una cioccolata calda, per favore.",
          a: "vorrei",
          options: ["volere", "voglio", "vorrei"],
          en: "Excuse me, I'd like a hot chocolate, please.",
          g: 2
        },
        {
          q: "Salve. ___ un tramezzino e un succo, per favore.",
          a: "Vorrei",
          options: ["Voglio", "Vorrei", "Volere"],
          en: "Hello. I'd like a sandwich and a juice, please.",
          g: 2
        },
        { q: "___ il conto, per favore.", a: "Vorrei", options: ["Vorrei", "Voglio", "Volere"], en: "I'd like the bill, please.", g: 2 },
        { q: "Scusi, il latte è ___?", a: "caldo", options: ["caldi", "calda", "caldo"], en: "Excuse me, is the milk hot?", g: 0 },
        { q: "Bologna è una città molto ___.", a: "bella", options: ["bello", "belle", "bella"], en: "Bologna is a very beautiful city.", g: 0 },
        { q: "Qui le lezioni sono molto ___.", a: "belle", options: ["belli", "belle", "bella"], en: "The lessons here are very nice.", g: 0 },
        { q: "Roma e Napoli sono due città ___.", a: "famose", options: ["famosi", "famose", "famosa"], en: "Rome and Naples are two famous cities.", g: 0 },
        { q: "Non ___ zucchero, grazie.", a: "voglio", options: ["volere", "vorrei", "voglio"], en: "I don't want sugar, thanks.", g: 2 },
        { q: "Io ___ un cappuccino, non un tè!", a: "voglio", options: ["vorrei", "sono", "voglio"], en: "I want a cappuccino, not a tea!", g: 2 },
        {
          q: "Buongiorno, signora. ___ una tazza di latte caldo, per favore.",
          a: "Vorrei",
          options: ["Sono", "Voglio", "Vorrei"],
          en: "Good morning, madam. I'd like a cup of hot milk, please.",
          g: 2
        },
        {
          q: "Per me una colazione ___: un macchiato e due biscotti.",
          a: "italiana",
          options: ["italiani", "italiana", "italiano"],
          en: "An Italian breakfast for me: a macchiato and two biscuits.",
          g: 0
        },
        { q: "Tom è ___ straniero qui a Bologna.", a: "uno", options: ["un", "uno", "un'"], en: "Tom is a foreigner here in Bologna.", g: 1 }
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
          ["Cassiera", "Sono due euro e settanta.", "That's two euros seventy."],
          ["Emma", "Ecco cinque euro. E lo scontrino, per favore.", "Here are five euros. And the receipt, please."],
          ["Cassiera", "Ecco lo scontrino e il resto: due euro e trenta.", "Here are the receipt and the change: two euros thirty."],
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
          en: "Price list\nBar Roma | Euros\nCoffee | 1.10\nCappuccino | 1.50\nTea | 2.00\nCroissant | 1.20\nSandwich | 4.00\nSandwich with beer | 7.00\nGlass of water | 1.00\nFresh orange juice | 3.00\nToasted sandwich | 3.50\nHot chocolate | 2.50",
          tf: [
            ["Il cappuccino costa 1,50 euro.", true, "The cappuccino costs 1.50 euros.", "Cappuccino 1,50"],
            ["Il tè costa 1,50 euro.", false, "The tea costs 1.50 euros.", "Tè 2,00"],
            ["Il panino costa 4,00 euro.", true, "The sandwich costs 4.00 euros.", "Panino 4,00"],
            ["Il panino con birra costa 4,00 euro.", false, "The sandwich with beer costs 4.00 euros.", "Panino con birra 7,00"],
            ["Un bicchiere d'acqua costa 1,00 euro.", true, "A glass of water costs 1.00 euro.", "Bicchiere d'acqua 1,00"],
            ["La spremuta d'arancia costa 2,50 euro.", false, "The fresh orange juice costs 2.50 euros.", "Spremuta d'arancia 3,00"],
            ["Il toast costa 3,50 euro.", true, "The toasted sandwich costs 3.50 euros.", "Toast 3,50"],
            ["La cioccolata costa 3,50 euro.", false, "The hot chocolate costs 3.50 euros.", "Cioccolata 2,50"]
          ]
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
        ["l'operaio", "factory worker (f. l'operaia)", "Roberto è operaio in una fabbrica in Germania.", "Roberto is a factory worker in a factory in Germany."],
        ["il commesso", "shop assistant (f. la commessa)", "La commessa parla inglese e francese.", "The shop assistant speaks English and French."],
        ["l'impiegato", "office worker (f. l'impiegata)", "Gli impiegati lavorano molto.", "The office workers work a lot."],
        ["il dottore", "doctor (f. la dottoressa)", "Il dottore è in ospedale.", "The doctor is at the hospital."],
        ["il cameriere", "waiter (f. la cameriera)", "Il cameriere è spagnolo e parla tre lingue.", "The waiter is Spanish and speaks three languages."],
        ["l'architetto", "architect", "L'architetto è francese, ma abita a Bologna.", "The architect is French, but lives in Bologna."],
        ["l'insegnante", "teacher", "L'insegnante di spagnolo è di Madrid.", "The Spanish teacher is from Madrid."],
        ["il cuoco", "cook (f. la cuoca)", "Il cuoco lavora in un ristorante.", "The cook works in a restaurant."],
        ["l'infermiere", "nurse (f. l'infermiera)", "L'infermiere parla con il dottore.", "The nurse is talking to the doctor."],
        ["il segretario", "secretary (f. la segretaria)", "La segretaria è in ufficio.", "The secretary is in the office."],
        ["il modello", "model (f. la modella)", "Valentina fa la modella a Milano.", "Valentina is a model in Milan."],
        ["il cantante", "singer", "La cantante è famosa in Italia.", "The singer is famous in Italy."],
        ["il professore", "teacher, professor (f. la professoressa)", "Il professore insegna italiano a Bologna.", "The teacher teaches Italian in Bologna."],
        ["il direttore", "director, manager", "Il direttore parla inglese e tedesco.", "The manager speaks English and German."],
        ["il gelataio", "ice-cream maker (f. la gelataia)", "Franco fa il gelataio a Firenze.", "Franco is an ice-cream maker in Florence."],
        ["il barista", "barista, barman", "Il barista del Bar Roma è molto bravo.", "The barista at the Bar Roma is very good."],
        ["lo scrittore", "writer (f. la scrittrice)", "Lo scrittore abita in una casa piccola.", "The writer lives in a small house."],
        ["l'attore", "actor (f. l'attrice)", "L'attrice è americana, ma parla italiano.", "The actress is American, but she speaks Italian."],
        ["il giornalista", "journalist", "Laura fa la giornalista e parla quattro lingue.", "Laura is a journalist and speaks four languages."],
        ["il musicista", "musician", "I musicisti aspettano al bar.", "The musicians are waiting at the café."],
        ["il giardiniere", "gardener (f. la giardiniera)", "Il giardiniere è qui, signora.", "The gardener is here, madam."],
        ["il programmatore", "programmer", "Il programmatore lavora in un'azienda di Milano.", "The programmer works at a company in Milan."],
        ["il dentista", "dentist", "Carla fa la dentista a Bologna.", "Carla is a dentist in Bologna."],
        ["l'ingegnere", "engineer", "Daniel fa l'ingegnere in un'azienda di Bologna.", "Daniel is an engineer at a company in Bologna."],
        ["il poliziotto", "police officer (f. la poliziotta)", "Il poliziotto parla con lo straniero.", "The police officer is talking to the foreigner."],
        ["l'ufficio", "office", "Lavoro in un ufficio.", "I work in an office."],
        ["il negozio", "shop", "Il negozio è piccolo, ma bello.", "The shop is small but nice."],
        ["il ristorante", "restaurant", "Ci sono due ristoranti in piazza.", "There are two restaurants in the square."],
        ["la fabbrica", "factory", "La fabbrica cerca operai con esperienza.", "The factory is looking for factory workers with experience."],
        ["l'ospedale", "hospital", "L'ospedale cerca due infermieri.", "The hospital is looking for two nurses."],
        ["la scuola", "school", "La scuola di lingue è grande e bella.", "The language school is big and beautiful."],
        ["la gelateria", "ice-cream shop", "Franco lavora in una gelateria a Firenze.", "Franco works in an ice-cream shop in Florence."],
        ["l'azienda", "company", "L'azienda di Luigi è piccola.", "Luigi's company is small."],
        ["l'università", "university", "L'università di Bologna è molto famosa.", "The University of Bologna is very famous."],
        ["la segreteria", "school office", "Scusi, dov'è la segreteria?", "Excuse me, where's the school office?"],
        ["lo studio", "practice, studio (of a dentist, architect)", "Lo studio del dentista è piccolo.", "The dentist's practice is small."],
        ["la clinica", "clinic", "La dottoressa lavora in una clinica.", "The doctor works in a clinic."],
        ["lavorare", "to work", "Lavoro in un bar.", "I work in a café."],
        ["studiare", "to study", "Studiamo italiano a scuola.", "We study Italian at school."],
        ["abitare", "to live (reside)", "Abito a Londra.", "I live in London."],
        ["il lavoro", "work, job", "Paola cerca un lavoro in un negozio.", "Paola is looking for a job in a shop."],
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
          table: [
            ["io", "faccio", "studio", "abito"],
            ["tu", "fai", "studi", "abiti"],
            ["lui / lei / Lei", "fa", "studia", "abita"],
            ["noi", "facciamo", "studiamo", "abitiamo"],
            ["voi", "fate", "studiate", "abitate"],
            ["loro", "fanno", "studiano", "abitano"]
          ],
          tcols: "siii",
          verb: ["fare", "studiare", "abitare"],
          body: "**Fare** (to do, to make) is irregular, so learn its forms by heart: **faccio, fai, fa, facciamo, fate, fanno**.\n\nTo ask someone's job, say **Che lavoro fai?** (tu) or **Che lavoro fa?** (Lei). To answer, use **faccio** + the article + the job (**Faccio l'infermiera**) or **sono** + the job with no article (**Sono infermiera**). To ask about studies, say **Che cosa studi?**\n\nVerbs whose stem ends in **-i**, like **studiare**, **mangiare** and **cominciare**, keep only one **i**: **tu studi**, **noi studiamo**.\n\nJob nouns follow patterns: **-o / -a** (**impiegato, impiegata**; **commesso, commessa**); **-iere / -iera** (**cameriere, cameriera**; **infermiere, infermiera**); **-tore / -trice** (**attore, attrice**); one form for both in **-ista** and **-ante** (**il barista, la barista**; **l'insegnante**; in the plural **-ista** splits into **i giornalisti** and **le giornaliste**, while **gli insegnanti** and **le insegnanti** stay the same); **-essa** (**studente, studentessa**; **dottore, dottoressa**). **Medico** is used for both men and women.",
          examples: [
            ["Che lavoro fai? - Faccio il cuoco.", "What do you do? - I'm a cook."],
            ["Luigi è impiegato in un'azienda piccola.", "Luigi is an office worker at a small company."],
            ["Ana studia inglese e italiano.", "Ana studies English and Italian."],
            ["Signora, che lavoro fa?", "Madam, what do you do?"]
          ]
        },
        {
          h: "The: il, lo, l', la, i, gli, le",
          table: [["il", "i", "il panino, i panini"], ["lo", "gli", "lo studente, gli studenti"], ["l' (masculine)", "gli", "l'ufficio, gli uffici"], ["la", "le", "la lingua, le lingue"], ["l' (feminine)", "le", "l'amica, le amiche"]],
          tcols: ["iii", "iii", "mii", "iii", "mii"],
          body: "Italian has seven words for *the*. The form depends on the noun's gender, on its number (singular or plural) and on its first letters.\n\nMasculine nouns take **il** before most consonants and **l'** before a vowel. **Lo**, and **gli** in the plural, come before **s** + consonant, **z**, **ps**, **gn** and **y**: **lo studente**, **lo zio**, **gli zii**, **lo psicologo**, **lo yogurt**, **gli gnocchi**. Feminine nouns take **la** before a consonant and **l'** before a vowel.\n\nIn the plural, **il** becomes **i**, **lo** and **l'** become **gli**, and **la** and **l'** become **le**: **l'ufficio, gli uffici**; **l'amica, le amiche** (with an **h** to keep the hard sound).\n\nCountries take the article: **L'Italia è bella**, **la Spagna**. After **in** a singular country usually has no article (**in Italia**, **in Brasile**). After **di** the article normally stays: **la capitale della Francia**, **il nord della Spagna** (a few set phrases drop it: **la capitale d'Italia**). A plural country such as **gli Stati Uniti** always keeps its article. With a language after **parlare** and **studiare** the article is optional: **parlo inglese** or **parlo l'inglese**.",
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
        ["Che cosa studi qui a Bologna?", "What are you studying here in Bologna?"],
        ["Studio inglese in una scuola di lingue.", "I study English at a language school."],
        ["Non lavoro, sono studente.", "I don't work, I'm a student."],
        ["Cerco un lavoro qui a Bologna.", "I'm looking for a job here in Bologna."],
        ["Parlo italiano e un po' di francese.", "I speak Italian and a little French."],
        ["Parli inglese o spagnolo?", "Do you speak English or Spanish?"],
        ["Il lavoro è difficile, ma bello.", "The work is difficult, but nice."],
        ["Il corso di inglese è facile.", "The English course is easy."],
        ["Faccio il cameriere in un ristorante.", "I'm a waiter in a restaurant."],
        ["Il collega di Elena è bravo.", "Elena's colleague is good."],
        ["Insegno inglese in una scuola.", "I teach English in a school."],
        ["Guadagni bene al bar?", "Do you earn well at the café?"],
        ["Studiamo italiano per l'esame.", "We're studying Italian for the exam."],
        ["Studi o lavori?", "Do you study or work?"],
        ["Pablo, cerchi lavoro qui in città?", "Pablo, are you looking for work here in the city?"],
        ["E tu, dove lavori?", "And you, where do you work?"]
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
          q: "Il signor Walker ___ in un'azienda di Bologna.",
          a: "lavora",
          options: ["lavora", "lavorano", "lavori"],
          en: "Mr Walker works at a company in Bologna.",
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
          q: "Gli studenti ___ qui a Bologna.",
          a: "abitano",
          options: ["abitiamo", "abita", "abitano"],
          en: "The students live here in Bologna.",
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
        { q: "Signora, Lei ___ l'insegnante?", a: "fa", options: ["fai", "fa", "fate"], en: "Madam, are you a teacher? (formal)", g: 1, base: "fare", typed: true },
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
          q: "Gli amici di Roberto ___ gli operai.",
          a: "fanno",
          options: ["facciamo", "fa", "fanno"],
          en: "Roberto's friends are factory workers.",
          g: 1,
          base: "fare",
          typed: true
        },
        { q: "Chiara ___ il medico a Roma.", a: "fa", options: ["faccio", "fa", "fai"], en: "Chiara is a doctor in Rome.", g: 1, base: "fare", typed: true },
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
          q: "Noi ___ spagnolo e francese.",
          a: "studiamo",
          options: ["studiiamo", "studiate", "studiamo"],
          en: "We study Spanish and French.",
          g: 1,
          base: "studiare",
          typed: true
        },
        { q: "Io ___ tedesco a scuola.", a: "studio", options: ["studio", "studi", "studia"], en: "I study German at school.", g: 1, base: "studiare", typed: true },
        {
          q: "Ana ___ italiano qui a Bologna.",
          a: "studia",
          options: ["studi", "studiano", "studia"],
          en: "Ana studies Italian here in Bologna.",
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
          q: "Paola e Chiara ___ spagnolo a scuola.",
          a: "studiano",
          options: ["studiano", "studia", "studiate"],
          en: "Paola and Chiara study Spanish at school.",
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
        { q: "___ cameriera parla spagnolo.", a: "La", options: ["L'", "La", "Il"], en: "The waitress speaks Spanish.", g: 2 },
        {
          q: "In ospedale le ___ lavorano molto.",
          a: "infermiere",
          options: ["infermieri", "infermiera", "infermiere"],
          en: "In the hospital the women nurses work a lot.",
          g: 1
        },
        {
          q: "L'amica di Paola fa la ___ in un ristorante.",
          a: "cameriera",
          options: ["cameriere", "camerieri", "cameriera"],
          en: "Paola's friend is a waitress in a restaurant.",
          g: 1
        },
        {
          q: "Lorenzo e Riccardo fanno i ___.",
          a: "giardinieri",
          options: ["giardiniera", "giardinieri", "giardiniere"],
          en: "Lorenzo and Riccardo are gardeners.",
          g: 1
        },
        { q: "Beatrice fa l'___: è molto famosa.", a: "attrice", options: ["attori", "attore", "attrice"], en: "Beatrice is an actress: she's very famous.", g: 1 },
        {
          q: "Silvia è ___ e insegna inglese.",
          a: "professoressa",
          options: ["professore", "professoressa", "professori"],
          en: "Silvia is a teacher and teaches English.",
          g: 1
        },
        { q: "Laura e Simone fanno i ___.", a: "giornalisti", options: ["giornalista", "giornaliste", "giornalisti"], en: "Laura and Simone are journalists.", g: 1 },
        { q: "Le amiche di Silvia fanno le ___.", a: "musiciste", options: ["musicisti", "musiciste", "musicista"], en: "Silvia's friends are musicians.", g: 1 },
        { q: "Ana è una ___ spagnola.", a: "studentessa", options: ["studente", "studentessa", "studentesse"], en: "Ana is a Spanish student.", g: 1 },
        {
          q: "Ana e Marie sono ___ a Bologna.",
          a: "studentesse",
          options: ["studenti", "studentessa", "studentesse"],
          en: "Ana and Marie are students in Bologna.",
          g: 1
        },
        { q: "La ___ Neri fa la dentista.", a: "dottoressa", options: ["dottore", "dottoressa", "dottoresse"], en: "Dr Neri is a dentist.", g: 1 },
        { q: "Chiara è ___ e lavora in un ospedale.", a: "medico", options: ["medici", "dottore", "medico"], en: "Chiara is a doctor and works in a hospital.", g: 1 },
        { q: "Due ___ lavorano in una clinica.", a: "medici", options: ["medico", "medici", "dottoressa"], en: "Two doctors work in a clinic.", g: 1 },
        {
          q: "Sara parla con due ___ in ospedale.",
          a: "dottoresse",
          options: ["dottoressa", "dottori", "dottoresse"],
          en: "Sara talks to two women doctors in the hospital.",
          g: 1
        },
        { q: "Marco è uno ___ di Milano.", a: "studente", options: ["studenti", "studentessa", "studente"], en: "Marco is a student from Milan.", g: 1 },
        { q: "Pablo e Ana sono ___.", a: "studenti", options: ["studentessa", "studentesse", "studenti"], en: "Pablo and Ana are students.", g: 1 },
        { q: "L'___ di spagnolo è una signora di Madrid.", a: "insegnante", options: ["insegnanta", "insegnante", "insegnantessa"], en: "The Spanish teacher is a lady from Madrid.", g: 1 },
        { q: "Qui lavorano due ___ di inglese.", a: "insegnanti", options: ["insegnante", "insegnantesse", "insegnanti"], en: "Two English teachers work here.", g: 1 },
        { q: "Sara fa l'infermiera, non il ___.", a: "medico", options: ["dottoressa", "medici", "medico"], en: "Sara is a nurse, not a doctor.", g: 1 },
        {
          q: "Tom fa il barista e Giulia fa l'___.",
          a: "impiegata",
          options: ["impiegate", "impiegato", "impiegata"],
          en: "Tom is a barista and Giulia is an office worker.",
          g: 1
        },
        { q: "Paola parla con ___ cameriere in italiano.", a: "il", options: ["lo", "l'", "il"], en: "Paola talks to the waiter in Italian.", g: 2 },
        { q: "Il professore aspetta ___ studente spagnolo.", a: "lo", options: ["il", "l'", "lo"], en: "The teacher is waiting for the Spanish student.", g: 2 },
        { q: "Pablo paga ___ cornetti al bar.", a: "i", options: ["le", "i", "gli"], en: "Pablo pays for the croissants at the café.", g: 2 },
        { q: "Sara cerca ___ amici di Marco in piazza.", a: "gli", options: ["le", "l'", "gli"], en: "Sara is looking for Marco's friends in the square.", g: 2 }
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
          ["Emma", "Grazie. Aspetto Daniel a casa.", "Thank you. I'll wait for Daniel at home."],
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
          ["Saying where you will wait", "Grazie, aspetto Luigi a casa.", "Thank you, I'll wait for Luigi at home."],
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
          ["Emma aspetta Daniel in ufficio.", false, "Emma is waiting for Daniel at the office.", 7]
        ],
        order: [[0, 4]]
      },
      realia: [
        {
          type: "ad",
          title: "Lavoro",
          lines: [
            "Ristorante in via Dante cerca cameriere o cameriera.",
            "Lingue: italiano e inglese. E-mail: tommaso@example.com",
            "Negozio in via Irnerio cerca commesso o commessa con esperienza.",
            "E-mail: stefania@example.com",
            "Azienda in via Marconi cerca insegnante di inglese.",
            "Lingue: inglese e tedesco. E-mail: beatrice@example.com"
          ],
          en: "Work\nRestaurant in via Dante is looking for a waiter or waitress.\nLanguages: Italian and English. E-mail: tommaso@example.com\nShop in via Irnerio is looking for a shop assistant with experience.\nE-mail: stefania@example.com\nCompany in via Marconi is looking for an English teacher.\nLanguages: English and German. E-mail: beatrice@example.com",
          tf: [
            ["Il ristorante in via Dante cerca un cameriere o una cameriera.", true, "The restaurant in via Dante is looking for a waiter or a waitress.", "Ristorante in via Dante cerca cameriere o cameriera."],
            ["beatrice@example.com è per il ristorante.", false, "beatrice@example.com is for the restaurant.", "Lingue: italiano e inglese. E-mail: tommaso@example.com"],
            ["Per il ristorante le lingue sono italiano e inglese.", true, "For the restaurant the languages are Italian and English.", "Lingue: italiano e inglese"],
            ["Il ristorante è in via Irnerio.", false, "The restaurant is in via Irnerio.", "Ristorante in via Dante"],
            ["Il negozio cerca un commesso o una commessa con esperienza.", true, "The shop is looking for a shop assistant with experience.", "Negozio in via Irnerio cerca commesso o commessa con esperienza."],
            ["Il negozio è in via Marconi.", false, "The shop is in via Marconi.", "Negozio in via Irnerio"],
            ["stefania@example.com è per il negozio.", true, "stefania@example.com is for the shop.", "E-mail: stefania@example.com"],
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
        title: "Tre studenti",
        text: "Sara Fabbri è di Bologna. Fa l'infermiera e lavora in un ospedale qui in città. A scuola studia spagnolo.\n\nMarco Colombo è di Milano. È studente e studia all'università di Bologna. Qui studia inglese. Per Marco l'inglese è facile.\n\nMi chiamo Emma Walker e sono inglese. In Inghilterra sono insegnante, ma qui a Bologna non lavoro. Studio italiano: è difficile, ma la classe è molto bella!",
        en: "Sara Fabbri is from Bologna. She's a nurse and works in a hospital here in the city. At the school she studies Spanish.\n\nMarco Colombo is from Milan. He's a student and studies at the University of Bologna. Here he studies English. For Marco, English is easy.\n\nMy name is Emma Walker and I'm English. In England I'm a teacher, but here in Bologna I don't work. I study Italian: it's difficult, but the class is very nice!",
        tf: [
          ["Sara lavora in un ospedale.", true, "Sara works in a hospital.", "lavora in un ospedale qui in città"],
          ["Sara fa la dottoressa.", false, "Sara is a doctor.", "Fa l'infermiera e lavora"],
          ["Marco studia all'università.", true, "Marco studies at university.", "studia all'università di Bologna"],
          ["A scuola Sara studia inglese.", false, "At the school Sara studies English.", "A scuola studia spagnolo"],
          ["Emma è inglese.", true, "Emma is English.", "Emma Walker e sono inglese"],
          ["Marco Colombo è di Bologna.", false, "Marco Colombo is from Bologna.", "Marco Colombo è di Milano"],
          ["In Inghilterra Emma fa l'insegnante.", true, "In England Emma is a teacher.", "In Inghilterra sono insegnante"],
          ["Per Marco l'inglese è difficile.", false, "For Marco English is difficult.", "Per Marco l'inglese è facile"]
        ],
        questions: [
          { q: "What is Sara's job?", options: ["She's a doctor", "She's a teacher", "She's a nurse"], a: 2 },
          { q: "What does Sara study at the school?", options: ["English", "Spanish", "Italian"], a: 1 },
          { q: "Where is Marco from?", options: ["England", "Milan", "Bologna"], a: 1 },
          { q: "Where does Marco study?", options: ["Only at the language school", "At the University of Milan", "At the University of Bologna"], a: 2 },
          { q: "How does Marco find English?", options: ["Boring", "Easy", "Difficult"], a: 1 },
          { q: "What nationality is Emma?", options: ["English", "American", "Italian"], a: 0 }
        ]
      },
      writing: {
        prompt: "Describe a person you know and their job: who they are, what they do, where they work and a language they speak (20-40 words).",
        words: [20, 40],
        model: "Paola è un'amica. È italiana e abita a Napoli. Fa la cuoca e lavora in un ristorante grande. Parla italiano, inglese e un po' di spagnolo."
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
        model: "Mi chiamo Martina e sono di Napoli, ma abito a Bologna. Faccio la commessa in un negozio qui in città. A scuola studio inglese e spagnolo. Parlo italiano e un po' di inglese. Il lavoro è facile, ma lo spagnolo è difficile!"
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
          body: "In Italian you have years: age is **avere** + number + **anni**: **Ho ventotto anni**. Never use **essere** for age. A number ending in -uno drops its final -o before **anni**: **ventun anni**, **trentun anni**. The question is **Quanti anni hai?** with tu, and **Quanti anni ha?** with Lei or about another person.\n\nTo ask for a piece of data (surname, address, number, nationality), use **Qual è** + **il tuo** or **la tua** + the noun: **Qual è il tuo cognome?**, **Qual è la tua nazionalità?** Write **Qual è** with no apostrophe. Use **il tuo** with a masculine noun and **la tua** with a feminine one.\n\nThe answer starts with **Il mio** or **La mia** (my): **Il mio indirizzo è via Saragozza 31.** For nationality the usual answer is simply **Sono** + the adjective: **Sono italiana.**\n\nHere you learn **tuo** and **mio** only inside these questions and answers; Unit 6 gives all the forms.",
          examples: [
            ["Quanti anni hai, Marco? - Ho ventiquattro anni.", "How old are you, Marco? - I'm twenty-four."],
            ["Qual è la tua e-mail, Sara?", "What is your e-mail, Sara?"],
            ["Tom ha venticinque anni.", "Tom is twenty-five."],
            ["Ana ha ventun anni e Pablo ha ventiquattro anni.", "Ana is twenty-one and Pablo is twenty-four."]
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
        ["Di che paese sei?", "What country are you from?"],
        ["Quanti anni hai? Io ho ventisei anni.", "How old are you? I'm twenty-six."]
      ],
      dialogue: {
        title: "Il modulo della biblioteca",
        setting: "At a table in the Biblioteca comunale, Giulia helps Emma with the application form.",
        cast: { Giulia: "f", Emma: "f" },
        lines: [
          ["Emma", "Giulia, hai una penna? Ho una matita e un quaderno, ma non ho una penna.", "Giulia, do you have a pen? I have a pencil and an exercise book, but I don't have a pen."],
          ["Giulia", "Sì, ecco una penna. Il cognome: come si scrive Walker?", "Yes, here's a pen. The surname: how do you spell Walker?"],
          ["Emma", "Walker si scrive doppia vu, a, elle, cappa, e, erre.", "Walker is spelt W-A-L-K-E-R."],
          ["Giulia", "Giusto. Nazionalità: di dove sei?", "Right. Nationality: where are you from?"],
          ["Emma", "Sono inglese, di Londra.", "I'm English, from London."],
          ["Giulia", "E che lavoro fai?", "And what job do you do?"],
          ["Emma", "Sono insegnante, ma in Italia non lavoro. Che cosa significa luogo di nascita?", "I'm a teacher, but in Italy I don't work. What does luogo di nascita mean?"],
          ["Giulia", "È la città: Londra, giusto?", "It's the city: London, right?"],
          ["Emma", "Sì, Londra. E qui c'è la data di nascita.", "Yes, London. And here there's the date of birth."],
          ["Giulia", "Quanti anni hai, Emma?", "How old are you, Emma?"],
          ["Emma", "Ho trentun anni. E tu?", "I'm thirty-one. And you?"],
          ["Giulia", "Io ho ventotto anni.", "I'm twenty-eight."]
        ],
        questions: [
          { q: "What doesn't Emma have?", options: ["An exercise book", "A pen", "A pencil"], a: 1 },
          {
            q: "How is Emma's surname spelt?",
            options: ["W-A-L-L-E-R", "W-A-L-T-E-R", "W-A-L-K-E-R"],
            a: 2,
            evidence: "doppia vu, a, elle, cappa, e, erre",
            why: { "W-A-L-L-E-R": "Emma says cappa (K), not a second elle.", "W-A-L-T-E-R": "Emma says cappa (K), not ti." }
          },
          { q: "What nationality is Emma?", options: ["English", "American", "Italian"], a: 0 },
          { q: "What is Emma's job?", options: ["A teacher", "A secretary", "A waitress"], a: 0 },
          { q: "Does Emma work in Italy?", options: ["Yes, at a school", "No, she doesn't", "Yes, in an office"], a: 1 },
          {
            q: "Which label of the form does Emma not understand?",
            options: ["Data di nascita", "Nazionalità", "Luogo di nascita"],
            a: 2,
            evidence: "Che cosa significa luogo di nascita?",
            why: {
              "Nazionalità": "Giulia asks 'di dove sei?' for it and Emma answers at once.",
              "Data di nascita": "Emma finds the date of birth herself: 'E qui c'è la data di nascita.'"
            }
          }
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
        {
          q: "Tom e Pablo ___ un quaderno e una penna.",
          a: "hanno",
          options: ["hanno", "ha", "abbiamo"],
          en: "Tom and Pablo have an exercise book and a pen.",
          g: 0,
          base: "avere",
          typed: true
        },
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
          q: "Qual è il tuo CAP? - Il ___ CAP è 40123.",
          a: "mio",
          options: ["tuo", "mio", "mia"],
          en: "What is your postcode? - My postcode is 40123. (informal)",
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
          q: "___ si scrive il tuo cognome? - E, esse, pi, o, esse, i, ti, o.",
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
          q: "___ studenti ci sono in classe? - Dodici.",
          a: "Quanti",
          options: ["Quanti", "Quanto", "Quale"],
          en: "How many students are there in the class? - Twelve.",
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
        { q: "Qual è ___ tua data di nascita?", a: "la", options: ["il", "lo", "la"], en: "What is your date of birth? (informal)", g: 1 },
        {
          q: "___ lingue parli? - Inglese e francese.",
          a: "Quali",
          options: ["Quali", "Quale", "Chi"],
          en: "Which languages do you speak? - English and French. (informal)",
          g: 2
        },
        {
          q: "___ è il tuo numero di cellulare? - 347 555 0119.",
          a: "Qual",
          options: ["Qual", "Quali", "Come"],
          en: "What is your mobile number? - 347 555 0119. (informal)",
          g: 2
        },
        {
          q: "___ documento ha? - La carta d'identità.",
          a: "Quale",
          options: ["Quale", "Quali", "Qual"],
          en: "Which document do you have? - The identity card. (formal)",
          g: 2
        },
        { q: "___ studenti sono inglesi? - Emma e Alice.", a: "Quali", options: ["Quali", "Quale", "Qual"], en: "Which students are English? - Emma and Alice.", g: 2 },
        {
          q: "___ è la Sua nazionalità? - Sono spagnolo.",
          a: "Qual",
          options: ["Qual", "Quali", "Dove"],
          en: "What is your nationality? - I'm Spanish. (formal)",
          g: 2
        },
        { q: "Qual è la ___ e-mail, signora?", a: "Sua", options: ["Sua", "tua", "Suo"], en: "What is your e-mail, madam? (formal)", g: 2 },
        { q: "Signora, qual è la ___ nazionalità?", a: "Sua", options: ["Suo", "Sua", "tua"], en: "Madam, what is your nationality? (formal)", g: 2 },
        { q: "Scusi, qual è il ___ luogo di nascita?", a: "Suo", options: ["tuo", "Sua", "Suo"], en: "Excuse me, what is your place of birth? (formal)", g: 2 },
        { q: "Professore, qual è la ___ e-mail?", a: "Sua", options: ["tuo", "Sua", "tua"], en: "Professor, what is your e-mail? (formal)", g: 2 },
        { q: "Signora, qual è il ___ numero di cellulare?", a: "Suo", options: ["tuo", "Sua", "Suo"], en: "Madam, what is your mobile number? (formal)", g: 2 },
        { q: "Scusi, qual è il ___ CAP?", a: "Suo", options: ["Sua", "tuo", "Suo"], en: "Excuse me, what is your postcode? (formal)", g: 2 },
        { q: "___ lingua studia Sara? - Lo spagnolo.", a: "Quale", options: ["Quali", "Quale", "Quanti"], en: "Which language does Sara study? - Spanish.", g: 2 },
        { q: "___ zaino è di Tom? - Lo zaino grande.", a: "Quale", options: ["Chi", "Quali", "Quale"], en: "Which rucksack is Tom's? - The big rucksack.", g: 2 }
      ],
      pratica: {
        title: "La tessera della biblioteca",
        setting: "At the desk of the Biblioteca comunale, Emma asks for a library card.",
        cast: { Bibliotecario: "m", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Emma", "Buongiorno, vorrei fare la tessera della biblioteca.", "Good morning, I'd like to get a library card."],
          ["Bibliotecario", "Certo. Qual è il Suo cognome?", "Of course. What is your surname?"],
          ["Emma", "Walker. Si scrive doppia vu, a, elle, cappa, e, erre.", "Walker. It's spelt W-A-L-K-E-R."],
          ["Bibliotecario", "Grazie. Il Suo indirizzo e il numero di telefono, per favore?", "Thank you. Your address and telephone number, please?"],
          [
            "Emma",
            "Abito in via Marconi 24, a Bologna. Il numero è tre tre tre, cinque cinque cinque, zero uno quattro sette.",
            "I live at via Marconi 24, in Bologna. The number is three three three, five five five, zero one four seven."
          ],
          ["Bibliotecario", "Benissimo. L'e-mail e un documento, per favore?", "Very good. Your e-mail and an ID, please?"],
          ["Emma", "L'e-mail è emma punto walker, chiocciola, example punto com. Ecco il passaporto.", "The e-mail is emma dot walker, at, example dot com. Here's my passport."],
          ["Bibliotecario", "Grazie. Ecco il passaporto e la Sua tessera.", "Thank you. Here's the passport and your card."],
          ["Emma", "Grazie, arrivederci!", "Thank you, goodbye!"]
        ],
        phrases: [
          ["Asking to enrol", "Vorrei fare l'iscrizione, per favore.", "I'd like to enrol, please."],
          ["Asking for a piece of data with Lei", "Qual è il Suo indirizzo, per favore?", "What is your address, please?"],
          ["Spelling a surname", "Si scrive bi, i, a, enne, ci, acca, i.", "It's spelt B, I, A, N, C, H, I."],
          ["Saying a phone number", "Tre tre tre, cinque cinque cinque, zero uno, quarantasette.", "Three three three, five five five, zero one, forty-seven."],
          ["Saying an e-mail address", "Giulia punto esposito, chiocciola, example punto com.", "Giulia dot esposito, at, example dot com."],
          ["Asking someone to repeat", "Scusi, può ripetere, per favore?", "Excuse me, can you repeat that, please?"],
          ["Asking where to sign", "Scusi, la firma è qui?", "Excuse me, does the signature go here?"],
          ["Handing over a document", "Ecco la mia carta d'identità.", "Here is my identity card."]
        ],
        tf: [
          ["Emma è in biblioteca per la tessera.", true, "Emma is at the library for the card.", 0],
          ["Emma abita a Londra.", false, "Emma lives in London.", 4],
          ["Il cognome di Emma si scrive doppia vu, a, elle, cappa, e, erre.", true, "Emma's surname is spelt W-A-L-K-E-R.", 2],
          ["Il numero civico di Emma è 42.", false, "Emma's house number is 42.", 4],
          ["Nell'e-mail di Emma c'è una chiocciola.", true, "In Emma's e-mail address there is an at sign.", 6],
          ["Emma non ha un indirizzo e-mail.", false, "Emma doesn't have an e-mail address.", 6],
          ["Il bibliotecario domanda il cognome di Emma.", true, "The librarian asks for Emma's surname.", 1],
          ["Emma è in biblioteca per un dizionario.", false, "Emma is at the library for a dictionary.", 0]
        ],
        order: [[4, 8]]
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
          ],
          fields: [
            ["Cognome", "Walker"],
            ["Nome", "Emma"],
            ["Data di nascita", "12/03/1995", ["12/3/1995", "12.03.1995", "12-03-1995"]],
            ["Luogo di nascita", "Londra"],
            ["Nazionalità", "inglese"],
            ["Via", "via Marconi", ["Marconi"]],
            ["Numero civico", "24"],
            ["CAP", "40122"],
            ["Città", "Bologna"],
            ["Cellulare", "333 555 0147", ["3335550147", "333 5550147"]],
            ["E-mail", "emma.walker@example.com"]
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
        model: "Mi chiamo Giulia Esposito. Esposito si scrive e, esse, pi, o, esse, i, ti, o. Ho ventotto anni e sono italiana, di Napoli. Abito a Bologna, in via Saragozza 31. Sono impiegata in un ufficio. Il mio cellulare è 339 555 0173."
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
            ["Come si scrive il tuo cognome?", "Effe, a, bi, bi, erre, i."]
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
          text: "Tom ___ venticinque anni. ___ americano, di Boston. Abita a Bologna, in via Irnerio 15, e ___ un passaporto americano. Tom compila il modulo per l'iscrizione. Il cognome ___ scrive acca, a, erre, erre, i, esse.",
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
        ["il ragazzo", "boy; boyfriend", "Il mio ragazzo si chiama Franco e lavora a Firenze.", "My boyfriend is called Franco and he works in Florence."],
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
        ["allegro", "cheerful", "I bambini di Paola sono allegri.", "Paola's children are cheerful."],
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
          body: "A possessive agrees with the *thing owned*, not with the owner. **Il mio zaino** is *my rucksack* whether a man or a woman says it; **la mia penna** is *my pen*, because **penna** is feminine. In the plural: **i miei amici**, **le mie amiche**.\n\nNormally the possessive comes together with the article: **il mio quaderno**, **la nostra classe**, **i vostri amici**.\n\n**Suo** means both *his* and *her*: **il suo cane** is his dog or her dog, and the situation tells you which. **Loro** (their) never changes its ending: **il loro gatto**, **la loro casa**, **i loro amici**.\n\nThere are six persons: **mio**, **tuo**, **suo**, **nostro**, **vostro**, **loro**. Written with a capital letter, **il Suo** / **la Sua** is the formal *your* you met in Unit 5: **Qual è il Suo cognome?**",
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
        ["Il ragazzo con la barba è mio cugino.", "The guy with the beard is my cousin."],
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
        ["I tuoi genitori lavorano?", "Do your parents work?"],
        ["Mio nonno è in pensione.", "My grandfather is retired."]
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
          q: "Luigi e Carla hanno un figlio. ___ figlio ha due anni.",
          a: "Il loro",
          options: ["Loro", "Il loro", "Suo"],
          en: "Luigi and Carla have a son. Their son is two.",
          g: 1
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
          q: "Matteo e Valentina parlano con ___ amiche.",
          a: "le loro",
          options: ["loro", "le sue", "le loro"],
          en: "Matteo and Valentina are talking with their friends.",
          g: 0
        },
        { q: "___ amiche abitano a Milano.", a: "Le tue", options: ["I tuoi", "Le tue", "Tue"], en: "Your (informal) friends live in Milan.", g: 0 },
        { q: "___ classe è grande.", a: "La mia", options: ["Il mio", "La mia", "Mia"], en: "My class is big.", g: 0 },
        { q: "___ amici sono simpatici.", a: "I miei", options: ["I miei", "Miei", "Le mie"], en: "My friends are nice.", g: 0 },
        { q: "Elena cerca ___ penne.", a: "le sue", options: ["le sue", "sue", "i suoi"], en: "Elena is looking for her pens.", g: 0 },
        { q: "___ genitori abitano a Bologna.", a: "I miei", options: ["Miei", "I miei", "Le mie"], en: "My parents live in Bologna.", g: 1 },
        { q: "Giulia, ___ sorella lavora?", a: "tua", options: ["la tua", "tua", "tuo"], en: "Giulia, does your sister work?", g: 1 },
        { q: "Elena, come si chiama ___ fidanzato?", a: "il tuo", options: ["la tua", "tuo", "il tuo"], en: "Elena, what's your boyfriend's name? (informal)", g: 1 },
        { q: "___ zio abita in Spagna.", a: "Nostro", options: ["Il nostro", "Nostra", "Nostro"], en: "Our uncle lives in Spain.", g: 1 },
        {
          q: "Chiara e Alessandro hanno una figlia. ___ figlia ha tre anni.",
          a: "La loro",
          options: ["Loro", "La loro", "Sua"],
          en: "Chiara and Alessandro have a daughter. Their daughter is three.",
          g: 1
        },
        { q: "Sara è con ___ ragazzo.", a: "il suo", options: ["la sua", "suo", "il suo"], en: "Sara is with her boyfriend.", g: 1 },
        {
          q: "Silvia e Lorenzo sono sposati. ___ figli sono allegri.",
          a: "I loro",
          options: ["I suoi", "Loro", "I loro"],
          en: "Silvia and Lorenzo are married. Their children are cheerful.",
          g: 1
        },
        { q: "Ho una sorella. ___ sorella abita a Roma.", a: "Mia", options: ["La mia", "Mia", "Mio"], en: "I have a sister. My sister lives in Rome.", g: 1 },
        { q: "Federica abita con ___ nonna.", a: "sua", options: ["la sua", "suo", "sua"], en: "Federica lives with her grandmother.", g: 1 },
        { q: "Mio fratello è molto ___.", a: "alto", options: ["alti", "alta", "alto"], en: "My brother is very tall.", g: 2, base: "alto", typed: true },
        { q: "La moglie di Luca è ___ e magra.", a: "alta", options: ["alte", "alto", "alta"], en: "Luca's wife is tall and thin.", g: 2, base: "alto", typed: true },
        { q: "I miei fratelli sono ___.", a: "alti", options: ["alte", "alto", "alti"], en: "My brothers are tall.", g: 2, base: "alto", typed: true },
        { q: "Le figlie di Paola sono ___.", a: "alte", options: ["alta", "alti", "alte"], en: "Paola's daughters are tall.", g: 2, base: "alto", typed: true },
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
          q: "I nonni di Lorenzo sono ___: abitano in Germania.",
          a: "tedeschi",
          options: ["tedesche", "tedesco", "tedeschi"],
          en: "Lorenzo's grandparents are German: they live in Germany.",
          g: 2,
          base: "tedesco",
          typed: true
        },
        {
          q: "Il padre di Lorenzo è ___, ma parla bene l'italiano.",
          a: "tedesco",
          options: ["tedeschi", "tedesca", "tedesco"],
          en: "Lorenzo's father is German, but he speaks Italian well.",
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
        { q: "Mia figlia ha i capelli ___.", a: "lunghi", options: ["lunghe", "lunghi", "lungo"], en: "My daughter has long hair.", g: 2, base: "lungo", typed: true },
        { q: "Federica va al mare con ___ nonni.", a: "i suoi", options: ["i suoi", "i loro", "suoi"], en: "Federica goes to the seaside with her grandparents.", g: 1 },
        { q: "___ suocero lavora in un ospedale.", a: "Mio", options: ["Il mio", "Mio", "Mia"], en: "My father-in-law works in a hospital.", g: 1 },
        { q: "Giulia ha una zia. ___ zia abita a Napoli.", a: "Sua", options: ["Suo", "La sua", "Sua"], en: "Giulia has an aunt. Her aunt lives in Naples.", g: 1 },
        { q: "Paola ha ___.", a: "un gatto nero", options: ["un gatto nero", "un nero gatto", "un gatto nera"], en: "Paola has a black cat.", g: 2 },
        {
          q: "Marie è ___.",
          a: "una ragazza francese",
          options: ["una ragazza francese", "una francese ragazza", "una ragazza francesi"],
          en: "Marie is a French girl.",
          g: 2
        },
        {
          q: "Pablo è ___.",
          a: "uno studente spagnolo",
          options: ["uno studente spagnolo", "uno spagnolo studente", "uno studente spagnola"],
          en: "Pablo is a Spanish student.",
          g: 2
        },
        {
          q: "Elena ha ___.",
          a: "un cugino inglese",
          options: ["un cugino inglese", "un inglese cugino", "un cugino inglesi"],
          en: "Elena has an English cousin.",
          g: 2
        },
        { q: "Carla ha ___.", a: "due gatti bianchi", options: ["due gatti bianchi", "due bianchi gatti", "due gatti bianche"], en: "Carla has two white cats.", g: 2 },
        {
          q: "Il marito di Paola è ___.",
          a: "un ingegnere tedesco",
          options: ["un ingegnere tedesco", "un tedesco ingegnere", "un ingegnere tedeschi"],
          en: "Paola's husband is a German engineer.",
          g: 2
        }
      ],
      pratica: {
        title: "Come ti riconosco?",
        setting: "Tom phones Federica, the conversation partner he found on the school's noticeboard. They agree to meet at the Bar Roma and say what they look like.",
        cast: { Federica: "f", Tom: "m" },
        learner: "Tom",
        lines: [
          [
            "Tom",
            "Pronto, Federica? Sono Tom, lo studente americano. Studio italiano. Parliamo in italiano e in inglese?",
            "Hello, Federica? It's Tom, the American student. I'm studying Italian. Shall we speak Italian and English?"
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
          lines: ["CERCHIAMO IL NOSTRO GATTO!", "Si chiama Romeo e ha tre anni.", "È bianco e nero.", "È molto socievole e simpatico.", "È il gatto di Chiara e Alessandro.", "Cellulare: 348 555 0126", "Grazie!"],
          en: "Notice\nWE ARE LOOKING FOR OUR CAT!\nHis name is Romeo and he is three.\nHe is white and black.\nHe is very sociable and friendly.\nHe is Chiara and Alessandro's cat.\nMobile: 348 555 0126\nThank you!",
          tf: [
            ["Il gatto si chiama Romeo.", true, "The cat's name is Romeo.", "Si chiama Romeo e ha tre anni."],
            ["Il gatto ha cinque anni.", false, "The cat is five.", "Si chiama Romeo e ha tre anni."],
            ["Il gatto è bianco e nero.", true, "The cat is white and black.", "È bianco e nero."],
            ["Il gatto si chiama Roberto.", false, "The cat's name is Roberto.", "Si chiama Romeo e ha tre anni."],
            ["Il gatto è simpatico.", true, "The cat is friendly.", "È molto socievole e simpatico."],
            ["Il gatto è timido.", false, "The cat is shy.", "È molto socievole e simpatico."],
            ["Il gatto è di Chiara e Alessandro.", true, "The cat is Chiara and Alessandro's.", "È il gatto di Chiara e Alessandro."],
            ["Il gatto è di Federica.", false, "The cat is Federica's.", "È il gatto di Chiara e Alessandro."]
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
          title: "La famiglia di Silvia",
          text: "Mi chiamo Silvia e ho trentaquattro anni. ___ marito si chiama Lorenzo. ___ figli sono piccoli: hanno cinque e tre anni. ___ genitori abitano in Svizzera. Mio padre è ___ e mia madre è molto ___.",
          gaps: [
            { a: "Mio", options: ["Mio", "Il mio", "Mia"] },
            { a: "I nostri", options: ["I nostri", "Nostri", "Le nostre"] },
            { a: "I miei", options: ["I miei", "Miei", "Le mie"] },
            { a: "anziano", options: ["anziano", "anziana", "anziani"] },
            { a: "simpatica", base: "simpatico" }
          ],
          en: "My name is Silvia and I'm thirty-four. My husband's name is Lorenzo. Our children are small: they are five and three. My parents live in Switzerland. My father is elderly and my mother is very nice."
        },
        { t: "transform", how: "plural", from: "Mio fratello è alto.", a: "I miei fratelli sono alti.", en: "My brothers are tall." },
        { t: "transform", how: "plural", from: "Mia sorella è simpatica.", a: "Le mie sorelle sono simpatiche.", en: "My sisters are nice." },
        { t: "transform", how: "plural", from: "Mio zio è tedesco.", a: "I miei zii sono tedeschi.", en: "My uncles are German." },
        { t: "transform", how: "singular", from: "Le mie amiche sono tedesche.", a: "La mia amica è tedesca.", en: "My friend is German." },
        { t: "transform", how: "formal", from: "I tuoi figli sono simpatici.", a: "I Suoi figli sono simpatici.", en: "Your children are nice. (formal)" },
        { t: "transform", how: "singular", from: "Le mie zie sono anziane.", a: "Mia zia è anziana.", en: "My aunt is elderly." },
        { t: "transform", how: "plural", from: "Tua figlia è alta.", a: "Le tue figlie sono alte.", en: "Your daughters are tall." },
        { t: "transform", how: "formal", from: "Tua madre è italiana?", a: "Sua madre è italiana?", en: "Is your mother Italian? (formal)" }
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
        ["il pranzo", "lunch", "Il pranzo è pronto.", "Lunch is ready."],
        ["la cena", "dinner", "La cena è a casa di Giulia.", "Dinner is at Giulia's house."],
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
        ["il formaggio", "cheese", "Paola prende il pane con il formaggio.", "Paola has bread with cheese."],
        ["l'insalata", "salad", "Prendo un'insalata.", "I'll have a salad."],
        ["il vino", "wine", "Un bicchiere di vino, per favore.", "A glass of wine, please."],
        ["la frutta", "fruit", "Per dolce prendo la frutta fresca.", "For dessert I'll have fresh fruit."],
        ["il riso", "rice", "Preferisci il riso o la pasta?", "Do you prefer rice or pasta?"],
        ["il pollo", "chicken", "Il bambino mangia il pollo con il riso.", "The child eats chicken with rice."],
        ["la pizza", "pizza", "A cena mangiamo una pizza?", "Shall we have a pizza for dinner?"],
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
        ["finire", "to finish", "Tom non finisce la pizza: è molto grande.", "Tom doesn't finish the pizza: it's very big."],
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
            ["Preferisco il riso, non la pasta.", "I prefer rice, not pasta."],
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
            ["A cena beviamo una bottiglia di vino bianco.", "At dinner we drink a bottle of white wine."],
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
        ["Il primo è buono, ma il secondo è cattivo.", "The first course is good, but the main course is bad."],
        ["Qual è il piatto del giorno?", "What is the dish of the day?"],
        ["A che nome è la prenotazione?", "What name is the booking under?"],
        ["Per quando è la prenotazione?", "When is the booking for?"],
        ["Prendiamo un caffè al bar?", "Shall we have a coffee at the café?"]
      ],
      dialogue: {
        title: "Cena alla trattoria",
        setting: "A small restaurant in Bologna in the evening.",
        cast: { Cameriere: "m", Tom: "m" },
        lines: [
          ["Cameriere", "Buonasera! Un tavolo per uno?", "Good evening! A table for one?"],
          ["Tom", "Buonasera. Sì, grazie.", "Good evening. Yes, thank you."],
          ["Cameriere", "Prego. Ecco il menù.", "This way. Here is the menu."],
          ["Tom", "Grazie. Che cosa c'è oggi?", "Thank you. What is there today?"],
          ["Cameriere", "Oggi abbiamo la pasta al pomodoro e il pesce con le verdure.", "Today we have pasta with tomato sauce and fish with vegetables."],
          ["Tom", "Preferisco il pesce. Prendo il pesce.", "I prefer fish. I'll have the fish."],
          ["Cameriere", "Bene. E da bere? Preferisce il vino o la birra?", "Good. And to drink? Do you prefer wine or beer?"],
          ["Tom", "Prendo un bicchiere di vino e un po' d'acqua.", "I'll have a glass of wine and a little water."],
          ["Cameriere", "Prende anche un dolce?", "Will you have a dessert too?"],
          ["Tom", "No, grazie, non prendo il dolce. Prendo un caffè.", "No, thanks, I won't have dessert. I'll have a coffee."],
          ["Cameriere", "Benissimo. Buon appetito!", "Very good. Enjoy your meal!"]
        ],
        questions: [
          {
            q: "What does Tom order to eat?",
            options: ["Meat", "Pasta with tomato sauce", "Fish"],
            a: 2,
            evidence: "Preferisco il pesce. Prendo il pesce.",
            why: { "Pasta with tomato sauce": "The waiter offers it, but Tom prefers the fish.", Meat: "There is no meat in the dialogue." }
          },
          { q: "What does he drink with his meal?", options: ["Beer", "Only water", "Wine and water"], a: 2 },
          { q: "What does the waiter offer Tom to drink?", options: ["Wine or beer", "Water or juice", "Coffee or tea"], a: 0 },
          { q: "What does Tom have at the end instead of a dessert?", options: ["A coffee", "A glass of milk", "A tea"], a: 0 },
          {
            q: "How many people is Tom's table for?",
            options: ["Two", "Four", "One"],
            a: 2,
            evidence: "Un tavolo per uno?",
            why: { Two: "The waiter asks about a table for one, and Tom says yes.", Four: "Tom is alone: the waiter offers a table for one." }
          },
          {
            q: "What does the waiter give Tom before he orders?",
            options: ["The bill", "The menu", "A glass of wine"],
            a: 1,
            evidence: "Prego. Ecco il menù.",
            why: {
              "The bill": "There is no bill in the dialogue; the waiter brings the menu.",
              "A glass of wine": "Tom orders the wine later; first the waiter gives him the menu."
            }
          }
        ],
        order: [[0, 4]]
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
          q: "Tu ___ a casa di Marco?",
          a: "dormi",
          options: ["dormite", "dorme", "dormi"],
          en: "Are you sleeping at Marco's house? (informal)",
          g: 0,
          base: "dormire",
          typed: true
        },
        { q: "Il gatto ___ con il cane.", a: "dorme", options: ["dormi", "dorme", "dormono"], en: "The cat sleeps with the dog.", g: 0, base: "dormire", typed: true },
        {
          q: "Noi ___ molto bene qui.",
          a: "dormiamo",
          options: ["dormiamo", "dormono", "dormite"],
          en: "We sleep very well here.",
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
          q: "La trattoria ___ anche la cena.",
          a: "serve",
          options: ["servi", "servono", "serve"],
          en: "The trattoria serves dinner too.",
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
        {
          q: "Io ___ il caffè e pago il conto.",
          a: "finisco",
          options: ["finisco", "finiamo", "finisce"],
          en: "I finish my coffee and pay the bill.",
          g: 1,
          base: "finire",
          typed: true
        },
        {
          q: "La cena ___ con il dolce.",
          a: "finisce",
          options: ["finiscono", "finisci", "finisce"],
          en: "Dinner finishes with dessert.",
          g: 1,
          base: "finire",
          typed: true
        },
        {
          q: "Oggi noi ___ il lavoro e mangiamo in trattoria.",
          a: "finiamo",
          options: ["finite", "finiamo", "finiscono"],
          en: "Today we finish work and eat at the trattoria.",
          g: 1,
          base: "finire",
          typed: true
        },
        {
          q: "I bambini ___ la pasta e prendono il gelato.",
          a: "finiscono",
          options: ["finiscono", "finite", "finisce"],
          en: "The children finish the pasta and have an ice cream.",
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
            ["PRIMI", ""],
            ["Pasta al formaggio", "10,00"],
            ["SECONDI CON CONTORNO", ""],
            ["Pesce con insalata", "16,00"],
            ["Pollo con verdure", "13,00"],
            ["DOLCI E BEVANDE", ""],
            ["Dolce della casa", "7,00"],
            ["Vino della casa, bicchiere", "4,00"],
            ["Acqua, bottiglia", "3,00"],
            ["Caffè", "2,00"],
            ["Coperto", "2,00"]
          ],
          en: "Trattoria Da Anna: menu\nSTARTERS | euros\nHam and cheese | 8.00\nFIRST COURSES | \nPasta with cheese | 10.00\nMAIN COURSES WITH A SIDE DISH | \nFish with salad | 16.00\nChicken with vegetables | 13.00\nDESSERTS AND DRINKS | \nHouse dessert | 7.00\nHouse wine, glass | 4.00\nWater, bottle | 3.00\nCoffee | 2.00\nCover charge | 2.00",
          tf: [
            ["Il pesce con l'insalata costa sedici euro.", true, "The fish with salad costs sixteen euros.", "Pesce con insalata 16,00"],
            ["Il dolce della casa costa otto euro.", false, "The house dessert costs eight euros.", "Dolce della casa 7,00"],
            ["Il pollo con le verdure costa tredici euro.", true, "The chicken with vegetables costs thirteen euros.", "Pollo con verdure 13,00"],
            ["La pasta al formaggio costa nove euro.", false, "The pasta with cheese costs nine euros.", "Pasta al formaggio 10,00"],
            ["Il coperto costa due euro.", true, "The cover charge is two euros.", "Coperto 2,00"],
            ["L'antipasto di prosciutto e formaggio costa sette euro.", false, "The ham and cheese starter costs seven euros.", "Prosciutto e formaggio 8,00"],
            ["Un bicchiere di vino della casa costa quattro euro.", true, "A glass of house wine costs four euros.", "Vino della casa, bicchiere 4,00"],
            ["Il caffè costa tre euro.", false, "The coffee costs three euros.", "Caffè 2,00"]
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
          ],
          tf: [
            ["In questo momento la trattoria è chiusa.", true, "At the moment the trattoria is closed.", "In questo momento la trattoria è chiusa"],
            ["In questo momento la trattoria risponde al telefono.", false, "At the moment the trattoria is answering the phone.", "la trattoria è chiusa e non rispondiamo"],
            ["La trattoria non serve il pranzo.", false, "The trattoria doesn't serve lunch.", "Serviamo il pranzo e la cena"],
            ["La trattoria serve anche la cena.", true, "The trattoria serves dinner too.", "Serviamo il pranzo e la cena"],
            ["La trattoria serve piatti tipici.", true, "The trattoria serves typical dishes.", "con piatti tipici di Bologna"],
            ["I piatti della trattoria sono tipici di Napoli.", false, "The trattoria's dishes are typical of Naples.", "con piatti tipici di Bologna"],
            ["Per prenotare, la trattoria domanda il nome.", true, "To book, the trattoria asks for the name.", "Per prenotare: nome, numero di telefono"],
            ["Al telefono la trattoria dice buongiorno.", false, "On the phone the trattoria says good morning.", "Trattoria Da Anna, buonasera."]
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
        { t: "transform", how: "plural", from: "Tu finisci il pranzo.", a: "Voi finite il pranzo.", en: "You (plural) finish lunch.", also: ["Finite il pranzo."] },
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
        ["giocare", "to play (a sport or game)", "Oggi Luigi e Franco giocano a tennis.", "Today Luigi and Franco are playing tennis."],
        ["ascoltare", "to listen to", "Ascolto musica italiana.", "I listen to Italian music."],
        ["il libro", "book", "Leggo un libro.", "I'm reading a book."],
        ["la palestra", "gym", "Oggi Chiara va in palestra con sua sorella.", "Today Chiara is going to the gym with her sister."],
        ["nuotare", "to swim", "Mi piace nuotare.", "I like swimming."],
        ["fare una passeggiata", "to go for a walk", "Stasera facciamo una passeggiata in centro.", "This evening we're going for a walk in the centre."],
        ["guardare", "to watch", "Stasera guardo un film in televisione.", "This evening I'm watching a film on TV."],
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
        ["Ti piacciono i concerti?", "Do you like concerts?"],
        ["Il calcio? Non mi piace per niente.", "Football? I don't like it at all."],
        ["Domenica non esco di casa.", "On Sunday I'm not leaving the house."],
        ["Sara fa sport: le piace nuotare.", "Sara does sport: she likes swimming."],
        ["Sabato Marie va a Parigi.", "On Saturday Marie is going to Paris."],
        ["Il sabato Giulia va in palestra.", "On Saturdays Giulia goes to the gym."],
        ["Domani Elena va in Messico.", "Tomorrow Elena is going to Mexico."],
        ["Domenica andiamo al mare con gli amici.", "On Sunday we're going to the seaside with our friends."],
        ["Stasera andiamo al ristorante con mio fratello.", "This evening we're going to a restaurant with my brother."],
        ["Oggi vado al bar con mia sorella.", "Today I'm going to the café with my sister."],
        ["Domani Roberto non va al lavoro.", "Tomorrow Roberto isn't going to work."],
        ["Mi piace fare ginnastica in palestra.", "I like doing exercises at the gym."]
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
          ["Tom", "Io domenica non esco con gli amici: leggo un libro a casa e faccio una passeggiata. E tu?", "On Sunday I'm not going out with friends: I'm reading a book at home and going for a walk. And you?"],
          [
            "Giulia",
            "Io domenica esco con gli amici. E sabato vado al cinema con Ana: mi piace tanto il cinema!",
            "On Sunday I'm going out with friends. And on Saturday I'm going to the cinema with Ana: I like the cinema so much!"
          ],
          ["Tom", "Anche a me! E mi piacciono molto i film italiani.", "Me too! And I really like Italian films."],
          ["Giulia", "Sabato c'è un film italiano. Vieni con noi, Tom?", "On Saturday there's an Italian film. Are you coming with us, Tom?"],
          ["Tom", "Sì, certo! Grazie, Giulia.", "Yes, of course! Thanks, Giulia."]
        ],
        questions: [
          { q: "What is Tom doing on Saturday?", options: ["He's going to the gym", "He's playing football with friends", "He's reading a book"], a: 1 },
          { q: "Does Giulia like football?", options: ["Yes, a lot", "No, not at all", "Only on TV"], a: 1 },
          {
            q: "Who is Giulia going to the cinema with?",
            options: ["Marco", "Pablo", "Ana"],
            a: 2,
            evidence: "sabato vado al cinema con Ana",
            why: { Pablo: "Giulia names only Ana; Pablo is not mentioned in the dialogue.", Marco: "Marco is not mentioned in the dialogue; she goes with Ana." }
          },
          { q: "What does Tom like doing?", options: ["Dancing", "Going to the gym", "Reading and watching television"], a: 2 },
          { q: "What does Giulia prefer to watching television?", options: ["Reading", "Going out", "Playing football"], a: 1 },
          { q: "What does Tom say he is doing on Sunday?", options: ["Reading a book at home", "Playing football", "Going to the gym"], a: 0 }
        ],
        order: [[0, 4]]
      },
      drills: [
        { q: "Mi ___ i dolci.", a: "piacciono", options: ["piacciono", "piace", "piaci"], en: "I like desserts.", g: 0, base: "piacere", typed: true },
        { q: "Non mi ___ le verdure.", a: "piacciono", options: ["piacciono", "piace", "piaccio"], en: "I don't like vegetables.", g: 0, base: "piacere", typed: true },
        { q: "Signore, ___ piace il tè?", a: "Le", options: ["mi", "ti", "Le"], en: "Sir, do you like tea? (formal)", g: 0 },
        { q: "Marco, ___ piace il latte?", a: "ti", options: ["tu", "ti", "mi"], en: "Marco, do you like milk? (informal)", g: 0 },
        {
          q: "Mi ___ il pane con il formaggio.",
          a: "piace",
          options: ["piace", "piaci", "piacciono"],
          en: "I like bread with cheese.",
          g: 0,
          base: "piacere",
          typed: true
        },
        {
          q: "Ti ___ i cani e i gatti?",
          a: "piacciono",
          options: ["piacciono", "piace", "piaci"],
          en: "Do you like dogs and cats? (informal)",
          g: 0,
          base: "piacere",
          typed: true
        },
        {
          q: "Non mi ___ studiare il fine settimana.",
          a: "piace",
          options: ["piace", "piacciono", "piaccio"],
          en: "I don't like studying at the weekend.",
          g: 0,
          base: "piacere",
          typed: true
        },
        { q: "Luigi ama lo sport: ___ piace molto il tennis.", a: "gli", options: ["le", "lui", "gli"], en: "Luigi loves sport: he likes tennis a lot.", g: 0 },
        {
          q: "Sara fa molto sport: ___ piace tanto la corsa.",
          a: "le",
          options: ["vi", "le", "gli"],
          en: "Sara does a lot of sport: she likes running so much.",
          g: 0
        },
        { q: "Io e Marco amiamo la musica: ___ piacciono i concerti.", a: "ci", options: ["vi", "gli", "ci"], en: "Marco and I love music: we like concerts.", g: 0 },
        { q: "Ragazzi, ___ piace lo spettacolo?", a: "vi", options: ["vi", "ti", "ci"], en: "Guys, do you (plural) like the show?", g: 0 },
        {
          q: "Signora, Le ___ le mostre?",
          a: "piacciono",
          options: ["piace", "piacciono", "piaccio"],
          en: "Madam, do you like exhibitions? (formal)",
          g: 0,
          base: "piacere",
          typed: true
        },
        { q: "A Giulia ___ ballare.", a: "piace", options: ["piaci", "piacciono", "piace"], en: "Giulia likes dancing.", g: 0, base: "piacere", typed: true },
        {
          q: "A Tom non ___ i film lunghi.",
          a: "piacciono",
          options: ["piace", "piacciono", "piacete"],
          en: "Tom doesn't like long films.",
          g: 0,
          base: "piacere",
          typed: true
        },
        {
          q: "I miei genitori amano il mare: ___ piace nuotare.",
          a: "gli",
          options: ["gli", "ci", "mi"],
          en: "My parents love the seaside: they like swimming.",
          g: 0
        },
        { q: "A ___ piace il nuoto, a lui no.", a: "me", options: ["me", "mi", "io"], en: "I like swimming, he doesn't.", g: 1 },
        { q: "Mi piace il cinema. E a ___, Paola?", a: "te", options: ["te", "ti", "tu"], en: "I like the cinema. And you, Paola? (informal)", g: 1 },
        { q: "Marco odia la televisione: a ___ piacciono i libri.", a: "lui", options: ["lui", "gli", "lei"], en: "Marco hates television: he likes books.", g: 1 },
        {
          q: "Elena non balla: a ___ non piacciono le discoteche.",
          a: "lei",
          options: ["lei", "le", "lui"],
          en: "Elena doesn't dance: she doesn't like nightclubs.",
          g: 1
        },
        { q: "Vado al cinema stasera. Vieni con ___?", a: "me", options: ["io", "mi", "me"], en: "I'm going to the cinema tonight. Are you coming with me?", g: 1 },
        { q: "Sara va in palestra e io vado con ___.", a: "lei", options: ["le", "lui", "lei"], en: "Sara is going to the gym and I'm going with her.", g: 1 },
        { q: "Tom gioca a tennis: io gioco con ___.", a: "lui", options: ["lei", "lui", "gli"], en: "Tom plays tennis: I play with him.", g: 1 },
        { q: "Paola, domani gioco a tennis con ___.", a: "te", options: ["tu", "te", "ti"], en: "Paola, tomorrow I'm playing tennis with you. (informal)", g: 1 },
        {
          q: "Ti piace il calcio? - A me ___, preferisco il tennis.",
          a: "no",
          options: ["no", "anche", "sì"],
          en: "Do you like football? - I don't, I prefer tennis.",
          g: 1
        },
        {
          q: "Non mi piace la corsa. - A me ___, è il mio sport preferito.",
          a: "sì",
          options: ["no", "sì", "neanche"],
          en: "I don't like running. - I do, it's my favourite sport.",
          g: 1
        },
        {
          q: "Io domani ___ in palestra con Chiara.",
          a: "vado",
          options: ["va", "vado", "vai"],
          en: "Tomorrow I'm going to the gym with Chiara.",
          g: 2,
          base: "andare",
          typed: true
        },
        {
          q: "Dove ___ domani, Carla?",
          a: "vai",
          options: ["va", "vai", "vado"],
          en: "Where are you going tomorrow, Carla? (informal)",
          g: 2,
          base: "andare",
          typed: true
        },
        {
          q: "Mia sorella ___ al mare con il marito.",
          a: "va",
          options: ["vanno", "va", "vai"],
          en: "My sister is going to the seaside with her husband.",
          g: 2,
          base: "andare",
          typed: true
        },
        {
          q: "Stasera io e Paola ___ a teatro.",
          a: "andiamo",
          options: ["andate", "andiamo", "vanno"],
          en: "Tonight Paola and I are going to the theatre.",
          g: 2,
          base: "andare",
          typed: true
        },
        {
          q: "Voi dove ___ sabato?",
          a: "andate",
          options: ["vanno", "andiamo", "andate"],
          en: "Where are you (plural) going on Saturday?",
          g: 2,
          base: "andare",
          typed: true
        },
        {
          q: "Laura e Silvia ___ al ristorante domani.",
          a: "vanno",
          options: ["va", "andate", "vanno"],
          en: "Laura and Silvia are going to the restaurant tomorrow.",
          g: 2,
          base: "andare",
          typed: true
        },
        {
          q: "Io stasera ___ con Laura e Roberto.",
          a: "esco",
          options: ["esce", "esci", "esco"],
          en: "This evening I'm going out with Laura and Roberto.",
          g: 2,
          base: "uscire",
          typed: true
        },
        {
          q: "Tu ___ domani con Marco?",
          a: "esci",
          options: ["esci", "esco", "esce"],
          en: "Are you going out with Marco tomorrow?",
          g: 2,
          base: "uscire",
          typed: true
        },
        {
          q: "Mio padre non ___ stasera: guarda la televisione.",
          a: "esce",
          options: ["esce", "escono", "esci"],
          en: "My father isn't going out this evening: he's watching television.",
          g: 2,
          base: "uscire",
          typed: true
        },
        {
          q: "Domenica noi ___ con Carla e Franco.",
          a: "usciamo",
          options: ["escono", "usciamo", "uscite"],
          en: "On Sunday we're going out with Carla and Franco.",
          g: 2,
          base: "uscire",
          typed: true
        },
        {
          q: "Ragazzi, ___ stasera?",
          a: "uscite",
          options: ["escono", "usciamo", "uscite"],
          en: "Guys, are you (plural) going out tonight?",
          g: 2,
          base: "uscire",
          typed: true
        },
        { q: "Sabato Marco va ___ Milano.", a: "a", options: ["a", "in", "al"], en: "On Saturday Marco is going to Milan.", g: 2 },
        { q: "Domenica Elena va ___ Roma.", a: "a", options: ["in", "a", "al"], en: "On Sunday Elena is going to Rome.", g: 2 },
        { q: "I miei nonni vanno ___ Francia.", a: "in", options: ["in", "al", "a"], en: "My grandparents are going to France.", g: 2 },
        { q: "Sabato Giulia va ___ cinema con Ana.", a: "al", options: ["a", "in", "al"], en: "On Saturday Giulia is going to the cinema with Ana.", g: 2 },
        { q: "Oggi mia madre va ___ palestra.", a: "in", options: ["al", "a", "in"], en: "Today my mother is going to the gym.", g: 2 },
        { q: "Paola, il libro è per ___.", a: "te", options: ["te", "tu", "ti"], en: "Paola, the book is for you. (informal)", g: 1 },
        {
          q: "Domani vado al mare. Vieni con ___?",
          a: "me",
          options: ["io", "me", "mi"],
          en: "Tomorrow I'm going to the seaside. Are you coming with me? (informal)",
          g: 1
        },
        {
          q: "Pablo e Ana amano il cinema: ___ piacciono i film italiani.",
          a: "gli",
          options: ["gli", "ci", "le"],
          en: "Pablo and Ana love the cinema: they like Italian films.",
          g: 0
        },
        { q: "Ragazzi, ___ piace ballare?", a: "vi", options: ["vi", "ci", "ti"], en: "Guys, do you (plural) like dancing?", g: 0 },
        { q: "Io e Sara facciamo sport: ___ piace molto nuotare.", a: "ci", options: ["ci", "vi", "gli"], en: "Sara and I do sport: we like swimming a lot.", g: 0 },
        { q: "A Giulia piace il cinema, e ___ a me.", a: "anche", options: ["anche", "neanche", "non"], en: "Giulia likes the cinema, and so do I.", g: 1 },
        { q: "A Tom non piace la discoteca, e ___ a me.", a: "neanche", options: ["neanche", "anche", "non"], en: "Tom doesn't like discos, and neither do I.", g: 1 },
        { q: "Mi piacciono i concerti. - Anche ___!", a: "a me", options: ["io", "mi", "a me"], en: "I like concerts. - Me too!", g: 1 },
        { q: "Non mi piace cucinare. - Neanche ___.", a: "a me", options: ["mi", "me", "a me"], en: "I don't like cooking. - Me neither.", g: 1 },
        {
          q: "A me non piace lo yoga. - ___ a me: preferisco la corsa.",
          a: "Neanche",
          options: ["Anche", "Neanche", "A"],
          en: "I don't like yoga. - Me neither: I prefer running.",
          g: 1
        },
        { q: "Mi piace molto ballare. - Anche ___!", a: "a me", options: ["me", "a me", "mi"], en: "I really like dancing. - Me too!", g: 1 },
        {
          q: "Non mi piacciono le mostre. - ___ a me piacciono: sono noiose.",
          a: "Neanche",
          options: ["Non anche", "Anche", "Neanche"],
          en: "I don't like exhibitions. - I don't like them either: they're boring.",
          g: 1
        },
        {
          q: "Mio marito non ama il mare e ___ a me piace: preferiamo la città.",
          a: "neanche",
          options: ["invece", "non", "neanche"],
          en: "My husband doesn't love the sea and I don't like it either: we prefer the city.",
          g: 1
        },
        {
          q: "A Tom piace il calcio. A Giulia, ___, non piace per niente.",
          a: "invece",
          options: ["anche", "neanche", "invece"],
          en: "Tom likes football. Giulia, on the other hand, doesn't like it at all.",
          g: 1
        },
        { q: "A Marco piace la musica, e ___ a me.", a: "anche", options: ["neanche", "anche", "invece"], en: "Marco likes music, and so do I.", g: 1 },
        {
          q: "Io vado in palestra. Mia sorella, ___, va a nuotare.",
          a: "invece",
          options: ["anche", "invece", "neanche"],
          en: "I go to the gym. My sister, on the other hand, goes swimming.",
          g: 1
        },
        {
          q: "Ti piace il tennis? A me piace molto, e mi piace ___ il nuoto.",
          a: "anche",
          options: ["invece", "neanche", "anche"],
          en: "Do you (informal) like tennis? I like it a lot, and I also like swimming.",
          g: 1
        },
        {
          q: "Oggi non lavoro; domani, ___, sì.",
          a: "invece",
          options: ["neanche", "invece", "anche"],
          en: "I'm not working today; tomorrow, on the other hand, I am.",
          g: 1
        },
        {
          q: "Mio fratello mangia la carne; io, ___, sono vegetariano.",
          a: "invece",
          options: ["neanche", "invece", "anche"],
          en: "My brother eats meat; I, on the other hand, am a vegetarian.",
          g: 1
        },
        { q: "Luigi gioca a tennis e ___ a calcio.", a: "anche", options: ["neanche", "anche", "invece"], en: "Luigi plays tennis and football too.", g: 1 },
        {
          q: "Chiara ama il teatro e ama ___ i concerti.",
          a: "anche",
          options: ["invece", "neanche", "anche"],
          en: "Chiara loves the theatre and she also loves concerts.",
          g: 1
        },
        {
          q: "Io preferisco il cinema. Laura, ___, preferisce il teatro.",
          a: "invece",
          options: ["neanche", "anche", "invece"],
          en: "I prefer the cinema. Laura, on the other hand, prefers the theatre.",
          g: 1
        },
        {
          q: "Stasera Pablo e Ana ___ con Marco.",
          a: "escono",
          options: ["esce", "uscite", "escono"],
          en: "This evening Pablo and Ana are going out with Marco.",
          g: 2,
          base: "uscire",
          typed: true
        },
        {
          q: "Paola, ___ con noi domani?",
          a: "esci",
          options: ["esco", "esce", "esci"],
          en: "Paola, are you (informal) going out with us tomorrow?",
          g: 2,
          base: "uscire",
          typed: true
        }
      ],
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
          ["Impiegato", "Sì, ecco i corsi: il nuoto è il martedì e il giovedì.", "Yes, here are the courses: swimming is on Tuesdays and Thursdays."],
          ["Tom", "Preferisco il giovedì. Quanto costa?", "I prefer Thursdays. How much is it?"],
          ["Impiegato", "Il corso costa quaranta euro al mese. Il Suo cognome e il Suo numero di telefono, per favore?", "The course costs forty euros a month. Your surname and your telephone number, please?"],
          ["Tom", "Harris: acca, a, erre, erre, i, esse. Il mio numero è 347 555 0119.", "Harris: H, A, R, R, I, S. My number is 347 555 0119."],
          ["Impiegato", "Grazie. Ecco la Sua tessera. Ci vediamo giovedì!", "Thank you. Here is your card. See you on Thursday!"],
          ["Tom", "Va bene, grazie. Arrivederci!", "All right, thank you. Goodbye!"]
        ],
        phrases: [
          ["Saying you want to sign up", "Vorrei fare l'iscrizione al corso di yoga.", "I'd like to sign up for the yoga course."],
          ["Asking which courses there are", "Quali corsi ci sono in palestra?", "Which courses are there at the gym?"],
          ["Saying what you like doing", "Mi piace molto nuotare.", "I really like swimming."],
          ["Asking which day a course is", "In che giorno c'è il corso di yoga?", "What day is the yoga course on?"],
          ["Asking the price per month", "Quanto costa il corso al mese?", "How much is the course per month?"],
          ["Asking someone formally what they like", "Le piace lo yoga?", "Do you like yoga?"],
          ["Saying you prefer another day", "Il lunedì no, preferisco il giovedì.", "Not Mondays, I prefer Thursdays."],
          ["Asking for the form", "Mi dà il modulo, per favore?", "Can you give me the form, please?"]
        ],
        tf: [
          ["A Tom piace molto il nuoto.", true, "Tom likes swimming a lot.", 3],
          ["Tom fa l'iscrizione a un corso di yoga.", false, "Tom is signing up for a yoga course.", 3],
          ["Il corso di nuoto è il martedì e il giovedì.", true, "The swimming course is on Tuesdays and Thursdays.", 4],
          ["Il corso di nuoto è il lunedì.", false, "The swimming course is on Mondays.", 4],
          ["Tom preferisce il giovedì.", true, "Tom prefers Thursdays.", 5],
          ["Il cognome di Tom è Harrison.", false, "Tom's surname is Harrison.", 7],
          ["Il corso di nuoto costa 40 euro al mese.", true, "The swimming course costs 40 euros a month.", 6],
          ["L'impiegato dà la tessera a Tom.", true, "The clerk gives Tom the card.", 8]
        ],
        order: [[3, 7]]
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
          en: "Palestra Energia: the courses\nCourse | Days | Time | Room\nYoga | Monday and Thursday | 18:30 | Room 1\nExercises | Tuesday and Friday | 19:00 | Room 2\nGentle exercises | Wednesday | 10:00 | Room 2\nSwimming | Tuesday and Thursday | 20:00 | Pool\nExercises for children | Saturday | 11:00 | Room 1",
          tf: [
            ["Il corso di yoga è il lunedì e il giovedì.", true, "The yoga course is on Mondays and Thursdays.", "Yoga lunedì e giovedì 18:30 Sala 1"],
            ["Il corso di yoga è il martedì.", false, "The yoga course is on Tuesdays.", "Yoga lunedì e giovedì 18:30 Sala 1"],
            ["La ginnastica è il martedì e il venerdì.", true, "Exercises are on Tuesdays and Fridays.", "Ginnastica martedì e venerdì 19:00 Sala 2"],
            ["Il corso di yoga è in Sala 2.", false, "The yoga course is in Room 2.", "Yoga lunedì e giovedì 18:30 Sala 1"],
            ["La ginnastica dolce è in Sala 2.", true, "Gentle exercises are in Room 2.", "Ginnastica dolce mercoledì 10:00 Sala 2"],
            ["La ginnastica dolce è il sabato.", false, "Gentle exercises are on Saturdays.", "Ginnastica dolce mercoledì 10:00 Sala 2"],
            ["Il mercoledì c'è un corso di ginnastica.", true, "On Wednesdays there is an exercise course.", "Ginnastica dolce mercoledì 10:00 Sala 2"],
            ["Il corso di nuoto è il lunedì.", false, "The swimming course is on Mondays.", "Nuoto martedì e giovedì 20:00 Piscina"]
          ]
        },
        {
          type: "form",
          title: "Palestra Energia: modulo di iscrizione",
          source: "Mi chiamo Tom Harris. La mia data di nascita è 23/09/2000 e il mio luogo di nascita è Boston. Abito in via Irnerio 15, 40126 Bologna. Il mio cellulare è 347 555 0119 e la mia e-mail è tom.harris@example.com. Mi piace nuotare: vorrei fare il corso di nuoto.",
          en: "My name is Tom Harris. My date of birth is 23/09/2000 and my place of birth is Boston. I live at via Irnerio 15, 40126 Bologna. My mobile is 347 555 0119 and my e-mail is tom.harris@example.com. I like swimming: I'd like to do the swimming course.",
          tf: [
            ["Il luogo di nascita di Tom è Boston.", true, "Tom's place of birth is Boston.", "il mio luogo di nascita è Boston"],
            ["Il nome di Tom è Harris.", false, "Tom's first name is Harris.", "Mi chiamo Tom Harris"],
            ["La data di nascita di Tom è 23/09/2000.", true, "Tom's date of birth is 23/09/2000.", "La mia data di nascita è 23/09/2000"],
            ["Tom abita a Boston.", false, "Tom lives in Boston.", "Abito in via Irnerio 15, 40126 Bologna"],
            ["Tom abita in via Irnerio.", true, "Tom lives in via Irnerio.", "Abito in via Irnerio 15"],
            ["Il numero civico di Tom è 50.", false, "Tom's house number is 50.", "via Irnerio 15"],
            ["Il CAP di Tom è 40126.", true, "Tom's postcode is 40126.", "via Irnerio 15, 40126 Bologna"],
            ["Tom non ha un'e-mail.", false, "Tom doesn't have an e-mail.", "la mia e-mail è tom.harris@example.com"]
          ],
          fields: [
            ["Cognome", "Harris"],
            ["Nome", "Tom"],
            ["Data di nascita", "23/09/2000", ["23/9/2000"]],
            ["Indirizzo", "via Irnerio 15, 40126 Bologna"],
            ["Cellulare", "347 555 0119", ["3475550119"]],
            ["E-mail", "tom.harris@example.com"],
            ["Corso", "nuoto", ["corso di nuoto"]]
          ]
        },
        {
          type: "notice",
          title: "Concerto",
          lines: ["CONCERTO DI MUSICA ITALIANA", "Suonano i musicisti dell'Università di Bologna.", "Sabato, 21:00", "Piazza Maggiore", "Ingresso libero", "Vi piace la musica? Vi aspettiamo!"],
          en: "Concert\nCONCERT OF ITALIAN MUSIC\nMusicians from the University of Bologna are playing.\nSaturday, 21:00\nPiazza Maggiore\nFree entry\nDo you like music? We look forward to seeing you!",
          tf: [
            ["Il concerto è di musica italiana.", true, "The concert is of Italian music.", "CONCERTO DI MUSICA ITALIANA"],
            ["Il concerto è di musica americana.", false, "The concert is of American music.", "CONCERTO DI MUSICA ITALIANA"],
            ["I musicisti sono dell'Università di Bologna.", true, "The musicians are from the University of Bologna.", "Suonano i musicisti dell'Università di Bologna."],
            ["I musicisti sono dell'Università di Roma.", false, "The musicians are from the University of Rome.", "Suonano i musicisti dell'Università di Bologna."],
            ["Il concerto è alle 21:00.", true, "The concert is at 21:00.", "Sabato, 21:00"],
            ["Il concerto è domenica.", false, "The concert is on Sunday.", "Sabato, 21:00"],
            ["Il concerto è in Piazza Maggiore.", true, "The concert is in Piazza Maggiore.", "Piazza Maggiore"],
            ["Il concerto è alle 12:00.", false, "The concert is at 12:00.", "Sabato, 21:00"]
          ]
        }
      ],
      reading: {
        title: "Vieni con noi?",
        text: "Ciao Pablo!\n\nOggi è sabato e non lavoro. Gioco a calcio con gli amici: mi piace tanto il calcio! Stasera, invece, vado al cinema con Giulia. A lei piacciono i film italiani, e anche a me.\n\nDomani, domenica, non esco con gli amici. Leggo un libro, ascolto musica e faccio una passeggiata in centro. La discoteca non mi piace per niente: preferisco i libri e la musica.\n\nE tu, che cosa fai stasera? Ti piacciono i film italiani? Vieni con noi al cinema?\n\nA presto,\nTom",
        en: "Hi Pablo!\n\nToday is Saturday and I'm not working. I'm playing football with my friends: I like football so much! This evening, on the other hand, I'm going to the cinema with Giulia. She likes Italian films, and so do I.\n\nTomorrow, Sunday, I'm not going out with my friends. I'm reading a book, listening to music and going for a walk in the centre. I don't like nightclubs at all: I prefer books and music.\n\nAnd you, what are you doing this evening? Do you like Italian films? Are you coming to the cinema with us?\n\nSee you soon,\nTom",
        tf: [
          ["Oggi Tom non lavora.", true, "Today Tom isn't working.", "Oggi è sabato e non lavoro"],
          ["Oggi è domenica.", false, "Today is Sunday.", "Oggi è sabato e non lavoro"],
          ["A Tom piace tanto il calcio.", true, "Tom likes football so much.", "mi piace tanto il calcio"],
          ["Stasera Tom va al cinema con Giulia.", true, "This evening Tom is going to the cinema with Giulia.", "vado al cinema con Giulia"],
          ["Stasera Tom va a teatro.", false, "This evening Tom is going to the theatre.", "Stasera, invece, vado al cinema"],
          ["A Giulia piacciono i film italiani.", true, "Giulia likes Italian films.", "A lei piacciono i film italiani"],
          ["Domenica Tom esce con gli amici.", false, "On Sunday Tom is going out with his friends.", "Domani, domenica, non esco"]
        ],
        questions: [
          { q: "What day is it when Tom writes?", options: ["Sunday", "Saturday", "Monday"], a: 1 },
          { q: "What does Tom play with his friends?", options: ["Tennis", "Football", "Nothing, he doesn't play"], a: 1 },
          { q: "Who is Tom going to the cinema with this evening?", options: ["Giulia", "His friends from football", "Pablo"], a: 0 },
          { q: "What does Giulia like?", options: ["Television", "Football", "Italian films"], a: 2 },
          { q: "Where does Tom go for a walk on Sunday?", options: ["At the seaside", "To the gym", "In the centre"], a: 2 },
          { q: "What else does Tom do on Sunday besides reading?", options: ["He cooks", "He listens to music", "He plays tennis"], a: 1 }
        ]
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
        model: "Il fine settimana faccio molto sport: gioco a tennis e vado in palestra. Il sabato esco con gli amici e andiamo al cinema. La domenica sono a casa: cucino e ascolto musica. Non mi piacciono le discoteche."
      },
      roleplay: {
        scenario: "An Italian friend asks what you do in your free time. Tell them about your hobbies and which ones you like most, ask about theirs, and accept an invitation to do something together.",
        role: "a sporty, sociable Italian friend who likes making plans",
        starter: "Ciao! Che cosa ti piace fare nel fine settimana?"
      },
      culture: "In many Italian towns people of all ages go out for la passeggiata, a slow early-evening stroll through the centre to see friends and be seen. And when Italians say calcio they mean football (soccer), the national passion.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Dove vai stasera?", "Al cinema."],
            ["Con chi esci sabato?", "Con Pablo e Ana."],
            ["Qual è il tuo sport preferito?", "Il nuoto."],
            ["Quanto costa il corso?", "Quaranta euro."],
            ["Ti piace il calcio?", "No, per niente."]
          ]
        },
        {
          t: "match",
          kind: "opposites",
          pairs: [["amare", "odiare"], ["interessante", "noioso"], ["anche a me", "neanche a me"], ["facile", "difficile"], ["grande", "piccolo"]]
        },
        {
          t: "sort",
          ask: "Mi piace or mi piacciono?",
          bins: ["mi piace", "mi piacciono"],
          items: [["il calcio", 0], ["i film", 1], ["ballare", 0], ["le mostre", 1], ["la musica", 0], ["i concerti", 1], ["nuotare", 0], ["gli spettacoli", 1]]
        },
        {
          t: "sort",
          ask: "You agree. Which answer?",
          bins: ["Anche a me.", "Neanche a me."],
          items: [["Mi piace nuotare.", 0], ["Non mi piacciono le discoteche.", 1], ["Mi piacciono i concerti.", 0], ["Non mi piace la corsa.", 1], ["Mi piace tanto il cinema.", 0], ["Lo yoga non mi piace per niente.", 1]]
        },
        {
          t: "passage",
          title: "Il tempo libero di Sara",
          text: "A Sara ___ molto lo sport. Oggi ___ in palestra e domani gioca a tennis con suo fratello. Il fine settimana ___ con le amiche: vanno ___ cinema. A Sara non ___ i film noiosi.",
          gaps: [
            { a: "piace", options: ["piace", "piacciono", "piaci"] },
            { a: "va", base: "andare" },
            { a: "esce", base: "uscire" },
            { a: "al", options: ["al", "a", "in"] },
            { a: "piacciono", options: ["piacciono", "piace", "piaccio"] }
          ],
          en: "Sara likes sport a lot. Today she's going to the gym and tomorrow she's playing tennis with her brother. At the weekend she goes out with her friends: they go to the cinema. Sara doesn't like boring films."
        },
        { t: "transform", how: "plural", from: "Vado al mare.", a: "Andiamo al mare.", en: "We're going to the seaside.", also: ["Noi andiamo al mare."] },
        { t: "transform", how: "plural", from: "Esci stasera?", a: "Uscite stasera?", en: "Are you (plural) going out tonight?", also: ["Voi uscite stasera?"] },
        { t: "transform", how: "singular", from: "I ragazzi vanno in palestra.", a: "Il ragazzo va in palestra.", en: "The boy goes to the gym." },
        {
          t: "transform",
          how: "singular",
          from: "Uscite con Marco?",
          a: "Esci con Marco?",
          en: "Are you going out with Marco? (informal)",
          also: ["Tu esci con Marco?"]
        },
        { t: "transform", how: "negative", from: "Mi piacciono i film lunghi.", a: "Non mi piacciono i film lunghi.", en: "I don't like long films." },
        { t: "transform", how: "formal", from: "Ti piace ballare?", a: "Le piace ballare?", en: "Do you like dancing? (formal)", also: ["A Lei piace ballare?"] },
        {
          t: "transform",
          how: "informal",
          from: "Lei dove va stasera?",
          a: "Tu dove vai stasera?",
          en: "Where are you going tonight? (informal)",
          also: ["Dove vai stasera?", "Dove vai tu stasera?"]
        },
        { t: "transform", how: "negative", from: "A Paola piace nuotare.", a: "A Paola non piace nuotare.", en: "Paola doesn't like swimming." }
      ]
    },
    {
      id: "a1-09",
      title: "Dalla mattina alla sera",
      subtitle: "Daily routine, times and how often",
      goals: ["Describe your day from morning to evening", "Say at what time and from when to when", "Say how often you do things", "Put actions in order", "Make an appointment by phone"],
      fields: [
        { en: "daily actions", from: 0, to: 17 },
        { en: "times of day", from: 18, to: 30 },
        { en: "order and frequency", from: 31, to: 44 }
      ],
      vocab: [
        ["tornare", "to return, to go back", "Torno a casa alle sei.", "I go back home at six."],
        ["cominciare", "to begin, to start", "Comincio alle nove.", "I start at nine."],
        ["pranzare", "to have lunch", "Pranzo all'una.", "I have lunch at one."],
        ["cenare", "to have dinner", "Ceniamo alle otto.", "We have dinner at eight."],
        ["aprire", "to open", "Il ristorante apre alle sette.", "The restaurant opens at seven."],
        ["svegliarsi", "to wake up", "Mi sveglio alle sette ogni giorno.", "I wake up at seven every day."],
        ["alzarsi", "to get up", "La domenica mi alzo tardi.", "On Sundays I get up late."],
        ["lavarsi", "to wash (oneself)", "La mattina mi lavo e poi faccio colazione.", "In the morning I wash and then have breakfast."],
        ["vestirsi", "to get dressed", "I bambini si vestono da soli.", "The children get dressed by themselves."],
        ["farsi la doccia", "to take a shower", "Mi faccio la doccia la sera.", "I take a shower in the evening."],
        ["addormentarsi", "to fall asleep", "I bambini si addormentano alle nove.", "The children fall asleep at nine."],
        ["chiudere", "to close", "La palestra chiude alle dieci.", "The gym closes at ten."],
        ["andare a letto", "to go to bed", "Stasera vado a letto presto.", "Tonight I'm going to bed early."],
        ["i compiti", "homework", "Il pomeriggio faccio i compiti di italiano.", "In the afternoon I do my Italian homework."],
        ["prepararsi", "to get ready", "Mi preparo in dieci minuti.", "I get ready in ten minutes."],
        ["arrabbiarsi", "to get angry", "Perché ti arrabbi?", "Why are you getting angry?"],
        ["rilassarsi", "to relax", "La sera mi rilasso con un libro.", "In the evening I relax with a book."],
        ["pettinarsi", "to comb one's hair", "Mi pettino dopo la doccia.", "I comb my hair after the shower."],
        ["la mattina", "morning", "La mattina lavoro.", "In the morning I work."],
        ["il pomeriggio", "afternoon", "Il pomeriggio studio.", "In the afternoon I study."],
        ["la sera", "evening", "La sera ceniamo a casa.", "In the evening we have dinner at home."],
        ["l'ora", "hour; time", "Che ora è?", "What time is it?"],
        ["presto", "early", "La mattina comincio presto.", "In the morning I start early."],
        ["tardi", "late", "Torno a casa tardi.", "I get home late."],
        ["il giorno", "day", "La settimana ha sette giorni.", "The week has seven days."],
        ["la settimana", "week", "Giulia lavora cinque giorni alla settimana.", "Giulia works five days a week."],
        ["la notte", "night", "Sara lavora di notte in ospedale.", "Sara works at night at the hospital."],
        ["il minuto", "minute", "Un'ora ha sessanta minuti.", "An hour has sixty minutes."],
        ["l'appuntamento", "appointment, date", "Domani ho un appuntamento alle quattro.", "Tomorrow I have an appointment at four."],
        ["la giornata", "day (the whole day)", "La mia giornata comincia presto.", "My day starts early."],
        ["il momento", "moment", "Scusi, ha un momento?", "Excuse me, do you have a moment?"],
        ["poi", "then, afterwards", "Ceno e poi guardo la TV.", "I have dinner and then I watch TV."],
        ["dopo", "after, past", "Dopo il lavoro vado in palestra.", "After work I go to the gym."],
        ["qualche volta", "sometimes", "Qualche volta pranzo al bar con i colleghi.", "Sometimes I have lunch at the café with my colleagues."],
        ["di solito", "usually", "Di solito faccio colazione al bar.", "I usually have breakfast at the café."],
        ["prima", "first, before", "Prima studio, poi esco con gli amici.", "First I study, then I go out with friends."],
        ["durante", "during", "Durante la lezione non parlo inglese.", "During the lesson I don't speak English."],
        ["sempre", "always", "Marco ascolta sempre la musica.", "Marco always listens to music."],
        ["spesso", "often", "Sara nuota spesso la sera.", "Sara often swims in the evening."],
        ["mai", "never", "Tom non cena mai presto.", "Tom never has dinner early."],
        ["una volta al giorno", "once a day", "Bevo un caffè una volta al giorno.", "I drink a coffee once a day."],
        ["raramente", "rarely", "Mangio raramente la carne.", "I rarely eat meat."],
        ["ogni tanto", "now and then", "Ogni tanto pranzo al bar con un collega.", "Now and then I have lunch at the café with a colleague."],
        ["infine", "finally", "Prima mi lavo, poi mi vesto e infine faccio colazione.", "First I wash, then I get dressed and finally I have breakfast."],
        ["ogni giorno", "every day", "Studio italiano ogni giorno.", "I study Italian every day."]
      ],
      grammar: [
        {
          h: "Reflexive verbs: svegliarsi, alzarsi",
          table: [
            ["io", "mi sveglio", "mi alzo", "apro"],
            ["tu", "ti svegli", "ti alzi", "apri"],
            ["lui / lei / Lei", "si sveglia", "si alza", "apre"],
            ["noi", "ci svegliamo", "ci alziamo", "apriamo"],
            ["voi", "vi svegliate", "vi alzate", "aprite"],
            ["loro", "si svegliano", "si alzano", "aprono"]
          ],
          tcols: "siii",
          verb: ["svegliarsi", "alzarsi", "aprire"],
          body: "Some verbs describe something you do to yourself. Their infinitive ends in **-si**: **svegliarsi** (to wake up), **alzarsi** (to get up), **lavarsi** (to wash). You already know one of them: **mi chiamo** (literally *I call myself*).\n\nConjugate the verb as usual and put the matching pronoun **mi, ti, si, ci, vi, si** before it: **mi alzo**, **ti alzi**, **si alza**. Verbs in -ere and -ire work the same way: **vestirsi** gives **mi vesto, ti vesti, si veste**.\n\nIn a negative sentence **non** goes before the pronoun: **Non mi sveglio presto.** **Lei** (formal you) takes the same form as **lui** and **lei**: **A che ora si alza?**\n\nThe last column of the table is **aprire** (to open): a regular -ire verb, not a reflexive one, so it takes no pronoun: **apro, apri, apre, apriamo, aprite, aprono**. **Il negozio apre alle nove.**",
          examples: [
            ["Emma si sveglia alle sette.", "Emma wakes up at seven."],
            ["A che ora ti alzi domani?", "What time are you getting up tomorrow?"],
            ["Oggi non mi alzo presto.", "Today I'm not getting up early."],
            ["Ci vestiamo e usciamo.", "We get dressed and go out."]
          ]
        },
        {
          h: "At what time? Parts of the day",
          table: [
            ["A che ora?", "at what time?", "A che ora cominci?"],
            ["alle + hour", "at", "Comincio alle nove."],
            ["all'una, a mezzogiorno, a mezzanotte", "at one, at noon, at midnight", "Pranzo all'una."],
            ["dalle ... alle ...", "from ... to ...", "Lavoro dalle nove alle sei."],
            ["dal lunedì al venerdì", "from Monday to Friday", "Lo studio è aperto dal lunedì al venerdì."],
            ["verso le ...", "at about", "Torno verso le sette."],
            ["la mattina, il pomeriggio, la sera", "in the morning, afternoon, evening", "La sera guardo la TV."]
          ],
          tcols: "iei",
          body: "Ask **A che ora?** to find out when something happens. Answer with **alle** + the hour, because hours are plural: **alle otto**, **alle nove e mezza**. One o'clock, noon and midnight are singular: **all'una**, **a mezzogiorno**, **a mezzanotte**.\n\nFor a stretch of time say **dalle ... alle ...**: **dalle nove alle sei**. Learn **dal lunedì al venerdì** as a ready-made phrase in the same way. For an approximate time put **verso** in front: **verso le sette**, **verso l'una**.\n\nFor something you do regularly at a part of the day, use **la mattina**, **il pomeriggio** or **la sera** with no preposition: **La mattina lavoro.** Telling the time itself is practised in Le basi.",
          examples: [
            ["A che ora comincia la lezione? Alle due e mezza.", "What time does the lesson start? At half past two."],
            ["Giulia lavora dalle nove alle sei.", "Giulia works from nine to six."],
            ["La sera esco verso le otto.", "In the evening I go out at about eight."]
          ]
        },
        {
          h: "How often, and in what order",
          table: [
            ["sempre", "always", "Faccio sempre colazione a casa."],
            ["di solito", "usually", "Di solito pranzo all'una."],
            ["spesso", "often", "Vado spesso in palestra."],
            ["qualche volta, ogni tanto", "sometimes, now and then", "Qualche volta ceno tardi."],
            ["raramente", "rarely", "Vado raramente al cinema."],
            ["non ... mai", "never", "Non mi alzo mai presto."],
            ["ogni giorno, tutti i giorni", "every day", "Lavoro tutti i giorni."],
            ["una volta alla settimana", "once a week", "Gioco a calcio una volta alla settimana."],
            ["prima, poi, dopo", "first, then, afterwards", "Prima ceno, poi leggo. Dopo cena esco."]
          ],
          tcols: "iei",
          body: "**Sempre**, **spesso** and **mai** usually come right after the verb: **Vado spesso in palestra.** For *never* Italian puts **non ... mai** around the verb: **Non ceno mai tardi.** Longer expressions such as **di solito**, **qualche volta**, **ogni tanto**, **raramente**, **ogni giorno**, **tutti i giorni** and **una volta alla settimana** usually open or close the sentence.\n\n**Ogni** is followed by a singular noun and never changes: **ogni giorno**, **ogni settimana**. **Tutti i** and **tutte le** take a plural: **tutti i giorni**, **tutte le sere**. To say how many times, use **volta / volte**: **una volta alla settimana**, **due volte al mese**.\n\n**Prima**, **poi** and **dopo** put actions in order: **Prima studio, poi esco.** To say before or after something, use **prima di** + noun (**prima di cena**) and **dopo** + noun or article + noun (**dopo cena**, **dopo il lavoro**).",
          examples: [
            ["Di solito Giulia va in palestra dopo il lavoro.", "Giulia usually goes to the gym after work."],
            ["Emma non guarda mai la televisione la mattina.", "Emma never watches television in the morning."],
            ["Prima mi faccio la doccia, poi faccio colazione. Dopo colazione vado al lavoro.", "First I take a shower, then I have breakfast. After breakfast I go to work."]
          ]
        }
      ],
      phrases: [
        ["A che ora ti svegli la mattina?", "What time do you wake up in the morning?"],
        ["Mi alzo presto tutti i giorni.", "I get up early every day."],
        ["Faccio colazione alle sette e mezza.", "I have breakfast at half past seven."],
        ["In ufficio comincio alle nove.", "At the office I start at nine."],
        ["Lavoro dalle nove alle cinque.", "I work from nine to five."],
        ["Pranzo verso l'una.", "I have lunch at about one."],
        ["Torno a casa la sera tardi.", "I get home late in the evening."],
        ["Prima ceno, poi guardo un film.", "First I have dinner, then I watch a film."],
        ["Dopo cena mi rilasso un po'.", "After dinner I relax a little."],
        ["Di solito vado a letto a mezzanotte.", "I usually go to bed at midnight."],
        ["Vai spesso in palestra?", "Do you often go to the gym?"],
        ["Esco con gli amici una volta alla settimana.", "I go out with friends once a week."],
        ["Non mi arrabbio mai.", "I never get angry."],
        ["Che cosa fai il pomeriggio?", "What do you do in the afternoon?"],
        ["Oggi esco presto dall'ufficio.", "Today I'm leaving the office early."],
        ["Domani mi alzo tardi.", "Tomorrow I'm getting up late."],
        ["Durante la settimana studio molto.", "During the week I study a lot."],
        ["Mangio sempre a casa.", "I always eat at home."],
        ["Ogni tanto faccio i compiti al bar.", "Now and then I do my homework at the café."],
        ["Ho un appuntamento alle dieci.", "I have an appointment at ten."],
        ["Mi lavo i denti dopo colazione.", "I brush my teeth after breakfast."],
        ["La sera vado a dormire alle undici.", "In the evening I go to sleep at eleven."]
      ],
      dialogue: {
        title: "Una giornata lunga",
        setting: "Giulia and Tom meet at the school café in the evening and compare their days.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Tom", "Ciao Giulia! Anche tu a scuola stasera?", "Hi Giulia! Are you at school this evening too?"],
          ["Giulia", "Sì, ho la lezione di inglese. E tu?", "Yes, I have my English lesson. And you?"],
          ["Tom", "Io faccio i compiti di italiano.", "I'm doing my Italian homework."],
          ["Giulia", "Tom, a che ora ti alzi la mattina?", "Tom, what time do you get up in the morning?"],
          ["Tom", "Mi alzo alle sei e faccio colazione alle sei e mezza.", "I get up at six and have breakfast at half past six."],
          ["Giulia", "Molto presto! Io mi alzo alle sette e mezza.", "Very early! I get up at half past seven."],
          ["Tom", "E in ufficio lavori dalle nove alle sei?", "And do you work at the office from nine to six?"],
          ["Giulia", "Sì, e torno a casa alle sei e mezza.", "Yes, and I get home at half past six."],
          ["Tom", "E dopo il lavoro vai in palestra?", "And after work do you go to the gym?"],
          ["Giulia", "Sì, spesso. Ma oggi no, oggi studio inglese.", "Yes, often. But not today, today I'm studying English."],
          ["Tom", "Io stasera esco con gli amici. Ceniamo alle nove.", "This evening I'm going out with friends. We're having dinner at nine."],
          ["Giulia", "Alle nove? Io di solito ceno alle otto!", "At nine? I usually have dinner at eight!"]
        ],
        questions: [
          { q: "Where are Tom and Giulia this evening?", options: ["At the gym", "At the office", "At school"], a: 2 },
          { q: "What does Giulia have this evening?", options: ["An appointment", "An English lesson", "An Italian lesson"], a: 1 },
          { q: "What is Tom doing at school?", options: ["His Italian homework", "Working", "Studying English"], a: 0 },
          { q: "What time does Tom get up?", options: ["At six", "At half past seven", "At half past six"], a: 0 },
          { q: "What time does Giulia get up?", options: ["At seven", "At six", "At half past seven"], a: 2 },
          { q: "When does Tom have breakfast?", options: ["At six", "At seven", "At half past six"], a: 2 }
        ],
        order: [[3, 7]]
      },
      drills: [
        {
          q: "Di solito io ___ alle sei e mezza.",
          a: "mi sveglio",
          options: ["si sveglia", "ti svegli", "mi sveglio"],
          en: "I usually wake up at half past six.",
          g: 0,
          base: "svegliarsi",
          typed: true
        },
        {
          q: "Tu ___ sempre presto?",
          a: "ti svegli",
          options: ["vi svegliate", "mi sveglio", "ti svegli"],
          en: "Do you always wake up early? (informal)",
          g: 0,
          base: "svegliarsi",
          typed: true
        },
        {
          q: "Signora Neri, a che ora ___ la mattina?",
          a: "si sveglia",
          options: ["ti svegli", "si sveglia", "si svegliano"],
          en: "Mrs Neri, what time do you wake up in the morning? (formal)",
          g: 0,
          base: "svegliarsi",
          typed: true
        },
        {
          q: "Mia madre ___ alle cinque e mezza.",
          a: "si sveglia",
          options: ["si sveglia", "mi sveglio", "si svegliano"],
          en: "My mother wakes up at half past five.",
          g: 0,
          base: "svegliarsi",
          typed: true
        },
        {
          q: "Noi ___ tardi quando non lavoriamo.",
          a: "ci svegliamo",
          options: ["vi svegliate", "si svegliano", "ci svegliamo"],
          en: "We wake up late when we don't work.",
          g: 0,
          base: "svegliarsi",
          typed: true
        },
        {
          q: "Ragazzi, a che ora ___ di solito?",
          a: "vi svegliate",
          options: ["ci svegliamo", "si svegliano", "vi svegliate"],
          en: "Guys, what time do you (plural) usually wake up?",
          g: 0,
          base: "svegliarsi",
          typed: true
        },
        {
          q: "Paola e Luigi ___ alle sei.",
          a: "si svegliano",
          options: ["si svegliano", "si sveglia", "ci svegliamo"],
          en: "Paola and Luigi wake up at six.",
          g: 0,
          base: "svegliarsi",
          typed: true
        },
        {
          q: "Oggi ___ alle otto, non ho lezione.",
          a: "mi alzo",
          options: ["si alza", "ti alzi", "mi alzo"],
          en: "Today I'm getting up at eight, I don't have class.",
          g: 0,
          base: "alzarsi",
          typed: true
        },
        {
          q: "Marco, perché ___ alle cinque? Oggi è domenica!",
          a: "ti alzi",
          options: ["si alzano", "ti alzi", "ci alziamo"],
          en: "Marco, why are you getting up at five? It's Sunday today! (informal)",
          g: 0,
          base: "alzarsi",
          typed: true
        },
        {
          q: "Professore, a che ora ___ di solito?",
          a: "si alza",
          options: ["vi alzate", "si alza", "ti alzi"],
          en: "Professor, what time do you usually get up? (formal)",
          g: 0,
          base: "alzarsi",
          typed: true
        },
        {
          q: "Quando non lavora, mio padre ___ tardi.",
          a: "si alza",
          options: ["si alzano", "si alza", "mi alzo"],
          en: "When he isn't working, my father gets up late.",
          g: 0,
          base: "alzarsi",
          typed: true
        },
        {
          q: "Io e mia sorella ___ alle sette.",
          a: "ci alziamo",
          options: ["vi alzate", "si alzano", "ci alziamo"],
          en: "My sister and I get up at seven.",
          g: 0,
          base: "alzarsi",
          typed: true
        },
        {
          q: "Voi ___ presto anche domani?",
          a: "vi alzate",
          options: ["ci alziamo", "si alza", "vi alzate"],
          en: "Are you (plural) getting up early tomorrow too?",
          g: 0,
          base: "alzarsi",
          typed: true
        },
        {
          q: "I bambini ___ alle sette e fanno colazione.",
          a: "si alzano",
          options: ["si alzano", "si alza", "ci alziamo"],
          en: "The children get up at seven and have breakfast.",
          g: 0,
          base: "alzarsi",
          typed: true
        },
        {
          q: "Dottore, Lei ___ presto la mattina?",
          a: "si sveglia",
          options: ["mi sveglio", "ti svegli", "si sveglia"],
          en: "Doctor, do you wake up early in the morning? (formal)",
          g: 0,
          base: "svegliarsi",
          typed: true
        },
        {
          q: "Signora Walker, ___ presto la mattina?",
          a: "si alza",
          options: ["si alzano", "ti alzi", "si alza"],
          en: "Mrs Walker, do you get up early in the morning? (formal)",
          g: 0,
          base: "alzarsi",
          typed: true
        },
        { q: "___ comincia la lezione di inglese?", a: "A che ora", options: ["A che ora", "Alle", "Dalle"], en: "What time does the English lesson start?", g: 1 },
        { q: "Oggi Marco pranza ___ con Sara.", a: "all'una", options: ["alle una", "all'una", "a una"], en: "Today Marco is having lunch at one with Sara.", g: 1 },
        { q: "Il bar apre ___ sette.", a: "alle", options: ["a", "alle", "al"], en: "The café opens at seven.", g: 1 },
        { q: "Di solito ceniamo ___ otto.", a: "alle", options: ["al", "a", "alle"], en: "We usually have dinner at eight.", g: 1 },
        { q: "Sara torna a casa ___ mezzanotte.", a: "a", options: ["a", "all'", "alle"], en: "Sara gets home at midnight.", g: 1 },
        { q: "Giulia e Tom pranzano ___ mezzogiorno.", a: "a", options: ["a", "alle", "al"], en: "Giulia and Tom have lunch at noon.", g: 1 },
        { q: "La lezione comincia ___ e mezza.", a: "all'una", options: ["all'una", "a una", "alle una"], en: "The lesson starts at half past one.", g: 1 },
        { q: "Lavoro ___ otto alle due.", a: "dalle", options: ["dalle", "alle", "dal"], en: "I work from eight to two.", g: 1 },
        { q: "Il negozio è aperto dalle nove ___ sette.", a: "alle", options: ["alle", "dalle", "al"], en: "The shop is open from nine to seven.", g: 1 },
        { q: "La scuola è aperta ___ lunedì al venerdì.", a: "dal", options: ["il", "dalle", "dal"], en: "The school is open from Monday to Friday.", g: 1 },
        { q: "Emma ha lezione dal lunedì ___ giovedì.", a: "al", options: ["il", "alle", "al"], en: "Emma has class from Monday to Thursday.", g: 1 },
        { q: "Giulia lavora dal lunedì ___ venerdì.", a: "al", options: ["dal", "alle", "al"], en: "Giulia works from Monday to Friday.", g: 1 },
        { q: "Torniamo ___ l'una.", a: "verso", options: ["dalle", "alle", "verso"], en: "We come back at about one.", g: 1 },
        { q: "___ mattina faccio colazione al bar.", a: "La", options: ["Le", "La", "Il"], en: "In the morning I have breakfast at the café.", g: 1 },
        { q: "___ sera Franco lavora in gelateria.", a: "La", options: ["Il", "Le", "La"], en: "In the evening Franco works at the ice-cream shop.", g: 1 },
        { q: "___ pomeriggio Ana studia italiano.", a: "Il", options: ["La", "Lo", "Il"], en: "In the afternoon Ana studies Italian.", g: 1 },
        { q: "Giulia non pranza ___ al bar.", a: "mai", options: ["ogni", "mai", "volta"], en: "Giulia never has lunch at the café.", g: 2 },
        { q: "Tom ___ beve mai il latte.", a: "non", options: ["sempre", "no", "non"], en: "Tom never drinks milk.", g: 2 },
        { q: "Io e Sara non ci arrabbiamo ___.", a: "mai", options: ["tutti", "ogni", "mai"], en: "Sara and I never get angry.", g: 2 },
        { q: "La domenica non mi sveglio ___ presto.", a: "mai", options: ["tutti", "qualche", "mai"], en: "On Sundays I never wake up early.", g: 2 },
        {
          q: "Marco va ___ in palestra: quattro volte alla settimana.",
          a: "spesso",
          options: ["mai", "spesso", "raramente"],
          en: "Marco often goes to the gym: four times a week.",
          g: 2
        },
        { q: "Emma beve ___ un caffè dopo pranzo.", a: "sempre", options: ["sempre", "volta", "ogni"], en: "Emma always drinks a coffee after lunch.", g: 2 },
        {
          q: "___ pranzo all'una, ma oggi pranzo alle due.",
          a: "Di solito",
          options: ["Di solito", "Mai", "Ogni"],
          en: "I usually have lunch at one, but today I'm having lunch at two.",
          g: 2
        },
        { q: "___ tanto Tom cena al ristorante.", a: "Ogni", options: ["Ogni", "Qualche", "Tutti"], en: "Now and then Tom has dinner at the restaurant.", g: 2 },
        { q: "Qualche ___ lavoro anche la domenica.", a: "volta", options: ["volte", "volta", "giorno"], en: "Sometimes I work on Sundays too.", g: 2 },
        {
          q: "Sara va ___ a teatro: una volta all'anno.",
          a: "raramente",
          options: ["raramente", "spesso", "sempre"],
          en: "Sara rarely goes to the theatre: once a year.",
          g: 2
        },
        { q: "Studio italiano ___ i giorni.", a: "tutti", options: ["ogni", "tutti", "tutte"], en: "I study Italian every day.", g: 2 },
        { q: "Pablo e Ana parlano italiano ___ giorno.", a: "ogni", options: ["tutti", "tutto", "ogni"], en: "Pablo and Ana speak Italian every day.", g: 2 },
        { q: "___ mi faccio la doccia, poi mi vesto.", a: "Prima", options: ["Mai", "Prima", "Poi"], en: "First I take a shower, then I get dressed.", g: 2 },
        { q: "Tom fa colazione ___ giorno.", a: "ogni", options: ["tutti", "ogni", "sempre"], en: "Tom has breakfast every day.", g: 2 },
        { q: "Giulia va in palestra ___ settimana.", a: "ogni", options: ["ogni", "tutti i", "tutte le"], en: "Giulia goes to the gym every week.", g: 2 },
        { q: "Elena va in palestra ___ mattine.", a: "tutte le", options: ["tutti i", "ogni", "tutte le"], en: "Elena goes to the gym every morning.", g: 2 },
        { q: "Marco ascolta la musica ___ sera.", a: "ogni", options: ["ogni", "tutte le", "tutti i"], en: "Marco listens to music every evening.", g: 2 },
        { q: "Pablo e Ana studiano ___ giorni.", a: "tutti i", options: ["tutti i", "tutte le", "ogni"], en: "Pablo and Ana study every day.", g: 2 },
        { q: "Tom studia italiano ___ pomeriggi.", a: "tutti i", options: ["tutti i", "ogni", "tutte le"], en: "Tom studies Italian every afternoon.", g: 2 },
        { q: "Sara nuota ___ il lavoro.", a: "dopo", options: ["dopo", "prima", "poi"], en: "Sara swims after work.", g: 2 },
        { q: "Faccio i compiti ___ cena.", a: "prima di", options: ["prima di", "prima", "poi"], en: "I do my homework before dinner.", g: 2 },
        { q: "Marco legge un libro ___ cena.", a: "dopo", options: ["dopo", "poi", "prima"], en: "Marco reads a book after dinner.", g: 2 },
        { q: "Pablo fa la doccia ___ colazione.", a: "prima di", options: ["prima di", "dopo di", "prima"], en: "Pablo has a shower before breakfast.", g: 2 },
        { q: "Ana legge ___ la lezione.", a: "dopo", options: ["dopo", "prima", "poi"], en: "Ana reads after the lesson.", g: 2 },
        { q: "Marco torna a Milano una volta ___ mese.", a: "al", options: ["alla", "dal", "al"], en: "Marco goes back to Milan once a month.", g: 2 },
        { q: "Laura nuota due ___ alla settimana.", a: "volte", options: ["volta", "giorno", "volte"], en: "Laura swims twice a week.", g: 2 },
        { q: "Giulia va in palestra tre volte ___ settimana.", a: "alla", options: ["al", "della", "alla"], en: "Giulia goes to the gym three times a week.", g: 2 },
        {
          q: "Emma e Daniel mangiano al ristorante due ___ al mese.",
          a: "volte",
          options: ["ora", "volte", "volta"],
          en: "Emma and Daniel eat at a restaurant twice a month.",
          g: 2
        },
        { q: "Mi faccio la doccia una ___ al giorno.", a: "volta", options: ["volte", "giorno", "volta"], en: "I have a shower once a day.", g: 2 },
        { q: "Non vado ___ in discoteca.", a: "mai", options: ["sempre", "mai", "spesso"], en: "I never go to the disco.", g: 2 },
        { q: "Pablo cucina ___: tutti i giorni.", a: "sempre", options: ["sempre", "raramente", "mai"], en: "Pablo always cooks: every day.", g: 2 },
        {
          q: "Marco ascolta la musica ogni giorno, ma va ___ ai concerti.",
          a: "raramente",
          options: ["sempre", "raramente", "spesso"],
          en: "Marco listens to music every day, but he rarely goes to concerts.",
          g: 2
        },
        { q: "Sara lavora molto e torna ___ a casa tardi: tre o quattro volte alla settimana.", a: "spesso", options: ["mai", "raramente", "spesso"], en: "Sara works a lot and often gets home late: three or four times a week.", g: 2 },
        { q: "In classe Emma parla ___ italiano: tutti i giorni, con tutti.", a: "sempre", options: ["raramente", "sempre", "mai"], en: "In class Emma always speaks Italian: every day, with everybody.", g: 2 },
        {
          q: "Giulia va ___ a Napoli: una o due volte all'anno.",
          a: "raramente",
          options: ["sempre", "spesso", "raramente"],
          en: "Giulia rarely goes to Naples: once or twice a year.",
          g: 2
        },
        {
          q: "Emma e Daniel fanno una passeggiata ___ cena.",
          a: "prima di",
          options: ["prima", "prima del", "prima di"],
          en: "Emma and Daniel go for a walk before dinner.",
          g: 2
        },
        {
          q: "Stasera Carla mangia una pizza ___ il cinema.",
          a: "dopo",
          options: ["prima di", "prima", "dopo"],
          en: "This evening Carla is having a pizza after the cinema.",
          g: 2
        },
        { q: "Silvia gioca a tennis due volte ___ mese.", a: "al", options: ["alla", "a", "al"], en: "Silvia plays tennis twice a month.", g: 2 },
        { q: "Laura va al mare una ___ al mese.", a: "volta", options: ["volte", "tempo", "volta"], en: "Laura goes to the seaside once a month.", g: 2 },
        {
          q: "Giulia ___ dopo la doccia.",
          a: "si veste",
          options: ["mi vesto", "si veste", "si vestono"],
          en: "Giulia gets dressed after her shower.",
          g: 0,
          base: "vestirsi",
          typed: true
        },
        { q: "___ la lezione Tom non parla inglese.", a: "Durante", options: ["Poi", "Durante", "Prima"], en: "During the lesson Tom doesn't speak English.", g: 2 },
        { q: "Prima mi alzo, ___ faccio colazione.", a: "poi", options: ["prima", "durante", "poi"], en: "First I get up, then I have breakfast.", g: 2 },
        { q: "___ cena guardo la TV.", a: "Dopo", options: ["Prima", "Dopo", "Poi"], en: "After dinner I watch TV.", g: 2 },
        {
          q: "Dopo la palestra Giulia ___ e torna a casa.",
          a: "si lava",
          options: ["mi lavo", "ti lavi", "si lava"],
          en: "After the gym Giulia washes and goes back home.",
          g: 0,
          base: "lavarsi",
          typed: true
        },
        { q: "Paola cucina al ristorante ___ sere.", a: "tutte le", options: ["tutte", "ogni", "tutte le"], en: "Paola cooks at the restaurant every evening.", g: 2 },
        {
          q: "___ Pablo fa i compiti, poi esce con Tom.",
          a: "Prima",
          options: ["Durante", "Mai", "Prima"],
          en: "First Pablo does his homework, then he goes out with Tom.",
          g: 2
        },
        { q: "Pablo pranza all'una, ___ dorme un po'.", a: "poi", options: ["mai", "durante", "poi"], en: "Pablo has lunch at one, then he sleeps a little.", g: 2 },
        { q: "Tom e Giulia parlano molto ___ il pranzo.", a: "durante", options: ["poi", "durante", "ogni"], en: "Tom and Giulia talk a lot during lunch.", g: 2 },
        { q: "Silvia lavora anche ___ il fine settimana.", a: "durante", options: ["prima", "mai", "durante"], en: "Silvia works at the weekend too.", g: 2 },
        {
          q: "Io e Franco ___ la gelateria alle dieci.",
          a: "apriamo",
          options: ["aprite", "aprono", "apriamo"],
          en: "Franco and I open the ice-cream shop at ten.",
          g: 0,
          base: "aprire",
          typed: true
        },
        {
          q: "Carla, a che ora ___ lo studio la mattina?",
          a: "apri",
          options: ["apro", "apre", "apri"],
          en: "Carla, what time do you open the surgery in the morning? (informal)",
          g: 0,
          base: "aprire",
          typed: true
        },
        {
          q: "La domenica i negozi ___ tardi.",
          a: "aprono",
          options: ["apriamo", "apre", "aprono"],
          en: "On Sundays the shops open late.",
          g: 0,
          base: "aprire",
          typed: true
        }
      ],
      pratica: {
        title: "Vorrei un appuntamento",
        setting: "Emma phones the dentist's surgery to make an appointment.",
        cast: { Segretaria: "f", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Segretaria", "Studio Neri, buongiorno.", "Neri surgery, good morning."],
          ["Emma", "Buongiorno. Vorrei un appuntamento, per favore.", "Good morning. I'd like an appointment, please."],
          ["Segretaria", "Certo. Martedì alle tre?", "Of course. Tuesday at three?"],
          ["Emma", "Martedì alle tre non va bene, ho lezione. Avete qualcosa più tardi?", "Tuesday at three doesn't suit me, I have class. Do you have anything later?"],
          ["Segretaria", "Giovedì alle quattro e mezza va bene?", "Is Thursday at half past four all right?"],
          ["Emma", "Sì, giovedì alle quattro e mezza va bene.", "Yes, Thursday at half past four is fine."],
          ["Segretaria", "Mi dà il Suo nome e un numero di telefono?", "Can you give me your name and a telephone number?"],
          ["Emma", "Emma Walker. Il mio cellulare è 333 555 0147.", "Emma Walker. My mobile is 333 555 0147."],
          ["Segretaria", "Grazie, signora Walker. Ci vediamo giovedì alle quattro e mezza.", "Thank you, Mrs Walker. See you on Thursday at half past four."],
          ["Emma", "Sì, giovedì alle quattro e mezza. Arrivederci!", "Yes, Thursday at half past four. Goodbye!"]
        ],
        phrases: [
          ["Asking for an appointment", "Vorrei un appuntamento con la dentista.", "I'd like an appointment with the dentist."],
          ["Asking when there is a free time", "Quando è libera la dentista?", "When is the dentist free?"],
          ["Saying a day and a time", "Le va bene giovedì alle dieci?", "Does Thursday at ten suit you?"],
          ["Saying a time does not suit", "Mi dispiace, martedì non va bene.", "I'm sorry, Tuesday doesn't suit me."],
          ["Asking for later", "C'è qualcosa più tardi?", "Is there anything later?"],
          ["Confirming day and time", "Va bene, mercoledì alle cinque.", "Fine, Wednesday at five."],
          ["Giving your name and number", "Sono Emma Walker. Le do il mio cellulare.", "This is Emma Walker. I'll give you my mobile number."],
          ["Thanking on the phone", "Benissimo, grazie. Arrivederci!", "Great, thank you. Goodbye!"]
        ],
        order: [[0, 5]],
        tf: [
          ["Emma ha un appuntamento giovedì.", true, "Emma has an appointment on Thursday.", 8],
          ["Martedì alle tre Emma ha lezione.", true, "On Tuesday at three Emma has class.", 3],
          ["Lo studio si chiama Studio Neri.", true, "The surgery is called Studio Neri.", 0],
          ["Emma dà il suo numero di cellulare alla segretaria.", true, "Emma gives the secretary her mobile number.", 7],
          ["Il cellulare di Emma è 333 555 0158.", false, "Emma's mobile is 333 555 0158.", 7],
          ["Martedì alle tre va bene per Emma.", false, "Tuesday at three suits Emma.", 3]
        ]
      },
      realia: [
        {
          type: "notice",
          title: "Studio dentistico",
          lines: ["DOTT.SSA NERI - DENTISTA", "Dal lunedì al venerdì", "Mattina: 9:00 - 13:00", "Pomeriggio: 15:00 - 19:00", "Sabato e domenica: chiuso", "Tel. 051 555 0158"],
          en: "Dental surgery\nDR NERI - DENTIST\nMonday to Friday\nMorning: 9:00 - 13:00\nAfternoon: 15:00 - 19:00\nSaturday and Sunday: closed\nTel. 051 555 0158",
          tf: [
            ["La dentista si chiama Neri.", true, "The dentist's name is Neri.", "DOTT.SSA NERI - DENTISTA"],
            ["Lo studio è aperto sabato.", false, "The surgery is open on Saturday.", "Sabato e domenica: chiuso"],
            ["La domenica lo studio è chiuso.", true, "On Sundays the surgery is closed.", "Sabato e domenica: chiuso"],
            ["La mattina lo studio chiude alle 12:00.", false, "In the morning the surgery closes at 12:00.", "Mattina: 9:00 - 13:00"],
            ["Lo studio è aperto dal lunedì al venerdì.", true, "The surgery is open from Monday to Friday.", "Dal lunedì al venerdì"],
            ["Il pomeriggio lo studio apre alle 14:00.", false, "In the afternoon the surgery opens at 14:00.", "Pomeriggio: 15:00 - 19:00"],
            ["La mattina lo studio apre alle 9:00.", true, "In the morning the surgery opens at 9:00.", "Mattina: 9:00 - 13:00"],
            ["Il numero di telefono dello studio è 051 555 0147.", false, "The surgery's telephone number is 051 555 0147.", "Tel. 051 555 0158"]
          ]
        }
      ],
      listen: [
        {
          kind: "machine",
          voice: "m",
          title: "Lo studio è chiuso",
          text: "Studio dentistico dott.ssa Neri, via Dante 10. Lo studio è aperto dal lunedì al venerdì, dalle nove all'una e dalle tre alle sette. Sabato e domenica è chiuso. Per un appuntamento: telefono 051 555 0158, la mattina, dalle nove all'una. Grazie.",
          en: "Dr Neri's dental surgery, via Dante 10. The surgery is open from Monday to Friday, from nine to one and from three to seven. On Saturday and Sunday it is closed. For an appointment: telephone 051 555 0158, in the morning, from nine to one. Thank you.",
          questions: [
            { q: "On which days is the surgery open?", options: ["Every day", "Monday to Friday", "Monday to Saturday"], a: 1 },
            { q: "When is the surgery open in the afternoon?", options: ["From four to eight", "From three to seven", "From two to six"], a: 1 },
            { q: "When is the surgery closed?", options: ["On Saturday and Sunday", "Only on Sunday", "On Monday"], a: 0 }
          ],
          tf: [
            ["Lo studio è in via Dante.", true, "The surgery is in via Dante.", "dott.ssa Neri, via Dante 10"],
            ["Lo studio è aperto il lunedì.", true, "The surgery is open on Mondays.", "è aperto dal lunedì al venerdì"],
            ["La mattina lo studio apre alle nove.", true, "In the morning the surgery opens at nine.", "dalle nove all'una e dalle tre"],
            ["La domenica lo studio è aperto.", false, "On Sundays the surgery is open.", "Sabato e domenica è chiuso"],
            ["Il sabato lo studio è aperto la mattina.", false, "On Saturdays the surgery is open in the morning.", "Sabato e domenica è chiuso"],
            ["La mattina lo studio chiude a mezzogiorno.", false, "In the morning the surgery closes at noon.", "dalle nove all'una e dalle tre"],
            ["Il pomeriggio lo studio chiude alle otto.", false, "In the afternoon the surgery closes at eight.", "dalle tre alle sette"],
            ["Lo studio è aperto sei giorni alla settimana.", false, "The surgery is open six days a week.", "è aperto dal lunedì al venerdì"]
          ]
        }
      ],
      reading: {
        title: "La giornata di Tom",
        text: "Ciao! Mi chiamo Tom e abito a Bologna.\n\nLa mattina faccio colazione presto, alle sei e mezza. Poi lavoro in un bar. Comincio alle sette.\n\nAll'una pranzo con Giulia. Giulia lavora in un ufficio e comincia alle nove. Torno a casa alle due e il pomeriggio studio italiano.\n\nLa sera ceno tardi, alle nove, con i miei amici. Poi guardiamo la TV o parliamo. Domani non lavoro!",
        en: "Hi! My name is Tom and I live in Bologna.\n\nIn the morning I have breakfast early, at half past six. Then I work in a café. I start at seven.\n\nAt one I have lunch with Giulia. Giulia works in an office and starts at nine. I go back home at two and in the afternoon I study Italian.\n\nIn the evening I have dinner late, at nine, with my friends. Then we watch TV or talk. Tomorrow I'm not working!",
        questions: [
          { q: "Where does Tom live?", options: ["In Rome", "In London", "In Bologna"], a: 2 },
          { q: "What time does Tom have breakfast?", options: ["At seven", "At six", "At half past six"], a: 2 },
          { q: "Where does Tom work?", options: ["At a school", "In a café", "In an office"], a: 1 },
          { q: "What time does Tom start work?", options: ["At nine", "At seven", "At half past six"], a: 1 },
          { q: "Who does Tom have lunch with?", options: ["His friends", "His family", "Giulia"], a: 2 },
          { q: "Where does Giulia work?", options: ["In a café", "In an office", "In a shop"], a: 1 }
        ],
        tf: [
          ["Tom abita a Bologna.", true, "Tom lives in Bologna.", "abito a Bologna"],
          ["Tom fa colazione alle sette.", false, "Tom has breakfast at seven.", "faccio colazione presto, alle sei e mezza"],
          ["Tom lavora in un bar.", true, "Tom works in a café.", "lavoro in un bar"],
          ["Tom comincia al bar alle nove.", false, "Tom starts at the café at nine.", "Comincio alle sette"],
          ["Tom pranza con Giulia.", true, "Tom has lunch with Giulia.", "pranzo con Giulia"],
          ["Giulia lavora in un bar.", false, "Giulia works in a café.", "Giulia lavora in un ufficio"],
          ["Giulia comincia alle nove.", true, "Giulia starts at nine.", "e comincia alle nove"],
          ["Tom torna a casa alle tre.", false, "Tom goes back home at three.", "Torno a casa alle due"]
        ]
      },
      writing: {
        prompt: "Write a short email to an Italian friend describing your typical day. Say where you live, what you do and at what times.",
        words: [20, 40],
        model: "Ciao Sara! Abito a Londra e lavoro in un ufficio. La mattina comincio alle nove. Pranzo all'una con i miei amici. Torno a casa alle sei, poi ceno e guardo la TV. La sera studio italiano."
      },
      writing2: {
        kind: "request",
        prompt: "Write a message to the dentist's surgery to move your appointment: say which appointment you have, why you cannot come, and ask for a new day and time (15-30 words).",
        words: [15, 30],
        model: "Buongiorno, sono Emma Walker. Ho un appuntamento con la dottoressa Neri giovedì alle quattro e mezza, ma giovedì ho un esame. Va bene venerdì alle dieci? Grazie."
      },
      speaking: {
        prompt: "Describe your typical day.",
        points: ["When you have breakfast and start work or study", "When you have lunch", "When you get home", "What you do in the evening"],
        model: "La mattina faccio colazione alle sette e comincio il lavoro alle nove. Pranzo all'una. Torno a casa alle sei e ceno alle otto. La sera guardo la TV."
      },
      roleplay: {
        scenario: "A new colleague wants to know about your typical day. Say where you live and work or study, and at what times you start, have lunch and get home; then ask about their day.",
        role: "a friendly Italian colleague chatting during a coffee break",
        starter: "Ciao! Tu lavori o studi? E a che ora cominci la mattina?"
      },
      culture: "Train times, shop hours and TV schedules use the 24-hour clock (le diciotto e trenta = 18:30), but in conversation people say le sei e mezza. Lunch is typically around 1 pm and dinner rarely before 8 pm.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["A che ora ti alzi la mattina?", "Alle sei e mezza."],
            ["Vai spesso in palestra?", "No, raramente."],
            ["Che cosa fai il pomeriggio?", "Studio italiano."],
            ["Dove pranzi?", "Di solito a casa."],
            ["Con chi esci stasera?", "Con gli amici."]
          ]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Giulia lavora dalle nove", "alle sei."], ["Il negozio è aperto dal lunedì", "al sabato."], ["Emma non si arrabbia", "mai."], ["Gioco a tennis una volta", "alla settimana."], ["Prima mi lavo,", "poi mi vesto."]]
        },
        {
          t: "sort",
          ask: "When do you usually do it: in the morning or in the evening?",
          bins: ["la mattina", "la sera"],
          items: [["Mi sveglio.", 0], ["Mi alzo.", 0], ["Faccio colazione.", 0], ["Ceno.", 1], ["Vado a letto.", 1], ["Mi addormento.", 1]]
        },
        {
          t: "sort",
          ask: "Is the verb reflexive?",
          bins: ["reflexive verb", "not reflexive"],
          items: [["mi alzo", 0], ["ceno", 1], ["ti vesti", 0], ["torno", 1], ["si sveglia", 0], ["pranzi", 1], ["ci rilassiamo", 0], ["comincia", 1]]
        },
        {
          t: "passage",
          title: "La giornata di Chiara",
          text: "Chiara si sveglia ___ sette. Prima ___ fa la doccia, poi fa colazione. Lavora in ospedale dalle nove ___ cinque e pranza ___ mezzogiorno. La sera ___ a casa verso le sei.",
          gaps: [
            { a: "alle", options: ["alle", "all'", "a"] },
            { a: "si", options: ["si", "mi", "ti"] },
            { a: "alle", options: ["alle", "dalle", "al"] },
            { a: "a", options: ["a", "alle", "al"] },
            { a: "torna", base: "tornare" }
          ],
          en: "Chiara wakes up at seven. First she takes a shower, then she has breakfast. She works at the hospital from nine to five and has lunch at noon. In the evening she goes back home at about six."
        },
        {
          t: "transform",
          how: "formal",
          from: "A che ora ti alzi?",
          a: "A che ora si alza?",
          also: ["Lei a che ora si alza?", "A che ora si alza Lei?"],
          en: "What time do you get up? (formal)"
        },
        {
          t: "transform",
          how: "informal",
          from: "A che ora si sveglia la mattina?",
          a: "A che ora ti svegli la mattina?",
          also: ["Tu a che ora ti svegli la mattina?"],
          en: "What time do you wake up in the morning? (informal)"
        },
        {
          t: "transform",
          how: "formal",
          from: "Ti rilassi la sera?",
          a: "Si rilassa la sera?",
          also: ["Lei si rilassa la sera?"],
          en: "Do you relax in the evening? (formal)"
        },
        { t: "transform", how: "plural", from: "Mi alzo alle sette.", a: "Ci alziamo alle sette.", also: ["Noi ci alziamo alle sette."], en: "We get up at seven." },
        {
          t: "transform",
          how: "plural",
          from: "Ti vesti in cinque minuti?",
          a: "Vi vestite in cinque minuti?",
          also: ["Voi vi vestite in cinque minuti?"],
          en: "Do you (plural) get dressed in five minutes?"
        },
        {
          t: "transform",
          how: "negative",
          from: "Mi sveglio presto la domenica.",
          a: "Non mi sveglio presto la domenica.",
          also: ["Io non mi sveglio presto la domenica.", "La domenica non mi sveglio presto."],
          en: "I don't wake up early on Sundays."
        }
      ]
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
          table: [
            ["io", "vengo", "sto", "sento"],
            ["tu", "vieni", "stai", "senti"],
            ["lui / lei / Lei", "viene", "sta", "sente"],
            ["noi", "veniamo", "stiamo", "sentiamo"],
            ["voi", "venite", "state", "sentite"],
            ["loro", "vengono", "stanno", "sentono"]
          ],
          tcols: "siii",
          verb: ["venire", "stare", "sentire"],
          body: "**Venire** (*to come*) and **stare** (*to stay*) are two irregular verbs: learn their six forms by heart. The third column of the table, **sentire** (*to hear, to feel*), is a regular **-ire** verb like **dormire**: it is there for comparison, so you can see how far **vengo**, **vieni**, **vengono** are from the regular forms.\n\nWith a place, **venire** takes the same small words as **andare**: **a** with a city or an event (**Vengo a Bologna**, **Vieni alla festa?**), **in** with a country (**Vengo in Italia**). To say who you come with, use **con**: **Vengo con mia sorella**.\n\n**Stare** means *to stay*, to be in a place for a while: **Sto a casa**. It is also the verb of **Come stai?** - **Sto bene**, which you know from Unit 1.",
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
        ["Ci vediamo venerdì alle sei?", "Shall we meet on Friday at six?"],
        ["Un brindisi a Giulia: salute!", "A toast to Giulia: cheers!"],
        ["Venerdì non posso. Facciamo sabato?", "I can't on Friday. Shall we make it Saturday?"],
        ["Devo portare un regalo alla festa?", "Do I have to bring a present to the party?"],
        ["Buona Pasqua a te e alla tua famiglia!", "Happy Easter to you and your family!"],
        ["Domani lavoro: non posso fare tardi.", "I'm working tomorrow: I can't stay out late."],
        ["Grazie, anche a te!", "Thanks, you too!"],
        ["Usciamo stasera dopo la lezione?", "Shall we go out this evening after the lesson?"],
        ["Con affetto, la tua amica Giulia.", "With love, your friend Giulia."],
        ["Tanti auguri di buon Natale!", "Best wishes for a merry Christmas!"]
      ],
      dialogue: {
        title: "La festa di sabato",
        setting: "Giulia meets Tom at the school.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Ciao, Tom! Sei libero sabato sera?", "Hi, Tom! Are you free on Saturday evening?"],
          ["Tom", "Sì, sono libero. Perché?", "Yes, I'm free. Why?"],
          ["Giulia", "Sabato quindici giugno è il mio compleanno e faccio una festa!", "Saturday the fifteenth of June is my birthday and I'm having a party!"],
          ["Tom", "Che bello! Vengo volentieri. Dov'è la festa?", "How lovely! I'd love to come. Where is the party?"],
          ["Giulia", "A casa mia, in giardino.", "At my place, in the garden."],
          ["Tom", "A che ora devo venire?", "What time should I come?"],
          ["Giulia", "Puoi venire alle otto. Vuoi portare un amico?", "You can come at eight. Do you want to bring a friend?"],
          ["Tom", "Sì, grazie! Posso portare anche una bottiglia di vino?", "Yes, thanks! Can I bring a bottle of wine too?"],
          ["Giulia", "Volentieri! Ma non devi comprare un regalo, d'accordo?", "With pleasure! But you don't have to buy a present, OK?"],
          ["Tom", "D'accordo... ma voglio fare un dolce!", "OK... but I want to make a dessert!"],
          ["Giulia", "Benissimo! A sabato, Tom!", "Great! See you on Saturday, Tom!"],
          ["Tom", "A sabato!", "See you on Saturday!"]
        ],
        questions: [
          { q: "When is Giulia's birthday?", options: ["14 June", "15 July", "15 June"], a: 2 },
          { q: "Where is the party?", options: ["In a restaurant", "In Giulia's garden", "At Tom's apartment"], a: 1 },
          { q: "What does Tom want to do for the party?", options: ["Make a dessert", "Buy a present", "Cook dinner"], a: 0 },
          { q: "What time can Tom come to the party?", options: ["At seven", "At eight", "At nine"], a: 1 },
          {
            q: "Who does Giulia say Tom can bring to the party?",
            options: ["Marco", "A friend", "His sister"],
            a: 1,
            evidence: "Vuoi portare un amico?",
            why: {
              "His sister": "Giulia says nothing about Tom's sister; she asks if he wants to bring a friend.",
              Marco: "Marco is not named in the dialogue; Giulia asks if Tom wants to bring a friend."
            }
          },
          {
            q: "What does Tom ask if he can bring?",
            options: ["A present", "His sister", "A bottle of wine"],
            a: 2,
            evidence: "Posso portare anche una bottiglia di vino?",
            why: {
              "A present": "Giulia says he does not have to buy a present; he asks about wine.",
              "His sister": "Nobody speaks of a sister; Giulia offers that he bring a friend, and he asks about wine."
            }
          }
        ],
        order: [[5, 9]]
      },
      drills: [
        {
          q: "Domani io ___ andare in ufficio alle otto.",
          a: "devo",
          options: ["devo", "devi", "deve"],
          en: "Tomorrow I have to go to the office at eight.",
          g: 0,
          base: "dovere",
          typed: true
        },
        {
          q: "Tom, ___ finire i compiti prima di cena.",
          a: "devi",
          options: ["devi", "deve", "devo"],
          en: "Tom, you have to finish your homework before dinner. (informal)",
          g: 0,
          base: "dovere",
          typed: true
        },
        {
          q: "Il dottore ___ lavorare anche la domenica.",
          a: "deve",
          options: ["devi", "devono", "deve"],
          en: "The doctor has to work on Sundays too.",
          g: 0,
          base: "dovere",
          typed: true
        },
        {
          q: "Noi non ___ lavorare domani: è Natale.",
          a: "dobbiamo",
          options: ["dovete", "devono", "dobbiamo"],
          en: "We don't have to work tomorrow: it's Christmas.",
          g: 0,
          base: "dovere",
          typed: true
        },
        {
          q: "Mamma, ___ uscire con Marco stasera?",
          a: "posso",
          options: ["posso", "puoi", "può"],
          en: "Mum, can I go out with Marco this evening?",
          g: 0,
          base: "potere",
          typed: true
        },
        {
          q: "Sara, ___ portare il dolce alla festa?",
          a: "puoi",
          options: ["può", "posso", "puoi"],
          en: "Sara, can you bring the dessert to the party? (informal)",
          g: 0,
          base: "potere",
          typed: true
        },
        {
          q: "Pablo non ___ venire al mare domenica.",
          a: "può",
          options: ["puoi", "possono", "può"],
          en: "Pablo can't come to the seaside on Sunday.",
          g: 0,
          base: "potere",
          typed: true
        },
        {
          q: "Signora Rossi, Lei ___ venire alle dieci?",
          a: "può",
          options: ["puoi", "può", "posso"],
          en: "Mrs Rossi, can you come at ten? (formal)",
          g: 0,
          base: "potere",
          typed: true
        },
        {
          q: "Sabato noi ___ festeggiare il compleanno di Laura al ristorante.",
          a: "possiamo",
          options: ["possiamo", "potete", "possono"],
          en: "On Saturday we can celebrate Laura's birthday at the restaurant.",
          g: 0,
          base: "potere",
          typed: true
        },
        {
          q: "Ragazzi, ___ venire alla festa alle otto?",
          a: "potete",
          options: ["potete", "possiamo", "possono"],
          en: "Guys, can you (plural) come to the party at eight?",
          g: 0,
          base: "potere",
          typed: true
        },
        {
          q: "Io ___ comprare un regalo per mio padre.",
          a: "voglio",
          options: ["vuole", "voglio", "vuoi"],
          en: "I want to buy a present for my father.",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Emma, ___ fare una passeggiata con me?",
          a: "vuoi",
          options: ["vuole", "vuoi", "volete"],
          en: "Emma, do you want to go for a walk with me? (informal)",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Signor Bianchi, Lei ___ bere un caffè?",
          a: "vuole",
          options: ["vuoi", "vuole", "voglio"],
          en: "Mr Bianchi, do you want to drink a coffee? (formal)",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Mio fratello ___ studiare in Italia.",
          a: "vuole",
          options: ["vogliono", "vuole", "vuoi"],
          en: "My brother wants to study in Italy.",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Voi che cosa ___ mangiare stasera?",
          a: "volete",
          options: ["volete", "vogliono", "vuoi"],
          en: "What do you (plural) want to eat this evening?",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Marco e Giulia ___ andare a teatro sabato.",
          a: "vogliono",
          options: ["vogliamo", "vogliono", "vuole"],
          en: "Marco and Giulia want to go to the theatre on Saturday.",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Domani io ___ a Bologna con mia madre.",
          a: "vengo",
          options: ["vieni", "vengo", "viene"],
          en: "Tomorrow I'm coming to Bologna with my mother.",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "Ana, ___ anche tu alla festa di Giulia?",
          a: "vieni",
          options: ["viene", "vieni", "venite"],
          en: "Ana, are you coming to Giulia's party too? (informal)",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "Tu ___ in Italia a Natale?",
          a: "vieni",
          options: ["viene", "vieni", "vengono"],
          en: "Are you coming to Italy at Christmas? (informal)",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "Chi ___ al mare domenica?",
          a: "viene",
          options: ["viene", "vengo", "vieni"],
          en: "Who's coming to the seaside on Sunday?",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "Signora, Lei ___ alla festa sabato?",
          a: "viene",
          options: ["vieni", "venite", "viene"],
          en: "Madam, are you coming to the party on Saturday? (formal)",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "Noi ___ a casa tua alle otto.",
          a: "veniamo",
          options: ["veniamo", "venite", "vengono"],
          en: "We're coming to your place at eight.",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "Voi ___ al concerto stasera?",
          a: "venite",
          options: ["vieni", "venite", "veniamo"],
          en: "Are you (plural) coming to the concert this evening?",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "I miei genitori ___ a Roma a Pasqua.",
          a: "vengono",
          options: ["viene", "veniamo", "vengono"],
          en: "My parents are coming to Rome at Easter.",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "Domenica io ___ a casa con il mio gatto.",
          a: "sto",
          options: ["stai", "sto", "sta"],
          en: "On Sunday I'm staying at home with my cat.",
          g: 1,
          base: "stare",
          typed: true
        },
        { q: "Ciao Pablo, come ___?", a: "stai", options: ["stai", "sta", "sto"], en: "Hi Pablo, how are you? (informal)", g: 1, base: "stare", typed: true },
        { q: "Il nonno ___ bene, grazie.", a: "sta", options: ["sta", "stanno", "stai"], en: "Grandpa is well, thanks.", g: 1, base: "stare", typed: true },
        {
          q: "A Ferragosto noi ___ al mare con gli amici.",
          a: "stiamo",
          options: ["state", "stanno", "stiamo"],
          en: "At Ferragosto we stay at the seaside with our friends.",
          g: 1,
          base: "stare",
          typed: true
        },
        { q: "Ragazzi, come ___?", a: "state", options: ["stanno", "stai", "state"], en: "Guys, how are you (plural)?", g: 1, base: "stare", typed: true },
        {
          q: "Pablo e Ana ___ in Italia per un anno.",
          a: "stanno",
          options: ["stiamo", "stanno", "sta"],
          en: "Pablo and Ana are staying in Italy for a year.",
          g: 1,
          base: "stare",
          typed: true
        },
        { q: "___ vado al cinema con Emma.", a: "Sabato", options: ["Il sabato", "Sabato", "La sabato"], en: "This Saturday I'm going to the cinema with Emma.", g: 2 },
        {
          q: "___ c'è la festa di Giulia: vieni?",
          a: "Sabato",
          options: ["La sabato", "Sabato", "Il sabato"],
          en: "This Saturday there's Giulia's party: are you coming? (informal)",
          g: 2
        },
        { q: "___ Giulia gioca a tennis.", a: "Il martedì", options: ["Martedì", "Il martedì", "La martedì"], en: "On Tuesdays Giulia plays tennis.", g: 2 },
        { q: "Il ___ vado in palestra.", a: "lunedì", options: ["lunedì", "settimana", "domenica"], en: "On Mondays I go to the gym.", g: 2 },
        {
          q: "___ di solito ceno con la mia famiglia.",
          a: "La domenica",
          options: ["Il domenica", "Domenica", "La domenica"],
          en: "On Sundays I usually have dinner with my family.",
          g: 2
        },
        {
          q: "___ sto a casa: domani ho un esame.",
          a: "Stasera",
          options: ["Il sabato", "Fra", "Stasera"],
          en: "This evening I'm staying at home: tomorrow I have an exam.",
          g: 2
        },
        {
          q: "___ ceniamo insieme al ristorante? - Sì, alle otto!",
          a: "Stasera",
          options: ["Il venerdì", "Fra", "Stasera"],
          en: "Shall we have dinner together at the restaurant this evening? - Yes, at eight!",
          g: 2
        },
        { q: "Oggi sono impegnato, ma ___ sono libero.", a: "domani", options: ["domani", "mai", "sempre"], en: "Today I'm busy, but tomorrow I'm free.", g: 2 },
        {
          q: "___ è il compleanno di Giulia: compro un regalo oggi.",
          a: "Domani",
          options: ["Domani", "Il sabato", "Fra"],
          en: "Tomorrow is Giulia's birthday: I'm buying a present today.",
          g: 2
        },
        { q: "Il compleanno di Sara è ___ tre giorni.", a: "fra", options: ["per", "fra", "a"], en: "Sara's birthday is in three days.", g: 2 },
        { q: "Il concerto è ___ una settimana.", a: "fra", options: ["a", "fra", "di"], en: "The concert is in a week.", g: 2 },
        { q: "Torno a casa ___ due ore.", a: "fra", options: ["di", "a", "fra"], en: "I'm going back home in two hours.", g: 2 },
        { q: "Venerdì ___ andiamo a teatro.", a: "prossimo", options: ["sempre", "prossima", "prossimo"], en: "Next Friday we're going to the theatre.", g: 2 },
        {
          q: "Perché impari l'italiano? - ___ voglio studiare in Italia.",
          a: "Perché",
          options: ["Perché", "Quando", "Come"],
          en: "Why are you learning Italian? - Because I want to study in Italy.",
          g: 2
        },
        { q: "Non vengo al mare, ___ sto male.", a: "perché", options: ["perché", "dove", "chi"], en: "I'm not coming to the seaside, because I'm not well.", g: 2 },
        { q: "Ana ___ un gelato.", a: "vuole", options: ["vuole", "vuoi", "vogliono"], en: "Ana wants an ice cream.", g: 0, base: "volere", typed: true },
        { q: "I bambini ___ la torta!", a: "vogliono", options: ["vogliono", "vuole", "volete"], en: "The children want the cake!", g: 0, base: "volere", typed: true },
        {
          q: "Stasera noi ___ una pizza.",
          a: "vogliamo",
          options: ["vogliamo", "vogliono", "volete"],
          en: "This evening we want a pizza.",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Ragazzi, ___ un caffè?",
          a: "volete",
          options: ["volete", "vuoi", "vogliono"],
          en: "Guys, do you (plural) want a coffee?",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Giulia ___ un dolce per la festa.",
          a: "vuole",
          options: ["vuole", "voglio", "vogliamo"],
          en: "Giulia wants a dessert for the party.",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "Tom, ___ il vino o la birra?",
          a: "vuoi",
          options: ["vuoi", "vuole", "voglio"],
          en: "Tom, do you want wine or beer? (informal)",
          g: 0,
          base: "volere",
          typed: true
        },
        {
          q: "___ vado al cinema con Sara: vuoi venire?",
          a: "Sabato",
          options: ["Sabato", "Il sabato", "La sabato"],
          en: "This Saturday I'm going to the cinema with Sara: do you want to come? (informal)",
          g: 2
        },
        {
          q: "Pablo, sei libero ___ sera?",
          a: "sabato",
          options: ["sabato", "il sabato", "la sabato"],
          en: "Pablo, are you free this Saturday evening? (informal)",
          g: 2
        },
        {
          q: "Emma, ___ vieni al mare con me e Tom?",
          a: "domenica",
          options: ["la domenica", "il domenica", "domenica"],
          en: "Emma, are you coming to the seaside with Tom and me this Sunday?",
          g: 2
        },
        {
          q: "Sara va sempre in palestra ___.",
          a: "la domenica",
          options: ["domenica", "la domenica", "il domenica"],
          en: "Sara always goes to the gym on Sundays.",
          g: 2
        },
        {
          q: "Ragazzi, domani voi ___ studiare per l'esame?",
          a: "dovete",
          options: ["deve", "devi", "dovete"],
          en: "Guys, do you (plural) have to study for the exam tomorrow?",
          g: 0,
          base: "dovere",
          typed: true
        },
        {
          q: "Pablo e Ana ___ andare all'università domani mattina.",
          a: "devono",
          options: ["deve", "dovete", "devono"],
          en: "Pablo and Ana have to go to the university tomorrow morning.",
          g: 0,
          base: "dovere",
          typed: true
        },
        {
          q: "Tom e Marco, a che ora ___ tornare a casa?",
          a: "dovete",
          options: ["devono", "dobbiamo", "dovete"],
          en: "Tom and Marco, what time do you (plural) have to go back home?",
          g: 0,
          base: "dovere",
          typed: true
        }
      ],
      pratica: {
        title: "Possiamo fare venerdì?",
        setting: "Emma has not listened to Marco's voicemail, so in the evening he calls her again. They were going to meet on Thursday to practise English and Italian, and now they move the meeting to Friday.",
        cast: { Marco: "m", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Marco", "Ciao Emma, sono Marco. Ti telefono per l'appuntamento di giovedì.", "Hi Emma, it's Marco. I'm calling about Thursday's meeting."],
          ["Emma", "Ciao, Marco! Che cosa c'è?", "Hi, Marco! What's up?"],
          ["Marco", "Giovedì non posso, perché devo studiare per un esame. Possiamo fare venerdì alle cinque?", "I can't on Thursday, because I have to study for an exam. Can we make it Friday at five?"],
          [
            "Emma",
            "Venerdì alle cinque non posso, perché devo andare a prendere mia sorella. Sei libero alle dieci di mattina?",
            "I can't on Friday at five, because I have to go and pick up my sister. Are you free at ten in the morning?"
          ],
          ["Marco", "Sì, alle dieci sono libero. Ci vediamo al Bar Roma, va bene?", "Yes, I'm free at ten. Shall we meet at the Bar Roma, OK?"],
          ["Emma", "Perfetto, al Bar Roma alle dieci. E sabato vieni alla festa di Giulia?", "Perfect, at the Bar Roma at ten. And are you coming to Giulia's party on Saturday?"],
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
        ],
        tf: [
          ["Marco telefona per l'appuntamento di giovedì.", true, "Marco is calling about Thursday's meeting.", 0],
          ["Emma telefona a Marco.", false, "Emma calls Marco.", 0],
          ["Giovedì Marco deve studiare per un esame.", true, "On Thursday Marco has to study for an exam.", 2],
          ["Emma è libera venerdì alle cinque.", false, "Emma is free on Friday at five.", 3],
          ["Venerdì alle cinque Emma deve andare a prendere sua sorella.", true, "On Friday at five Emma has to go and pick up her sister.", 3],
          ["L'appuntamento è venerdì alle dieci di sera.", false, "The meeting is on Friday at ten in the evening.", 3],
          ["L'appuntamento è al Bar Roma.", true, "The meeting is at the Bar Roma.", 5],
          ["La festa di Giulia è domenica.", false, "Giulia's party is on Sunday.", 5]
        ],
        order: [[2, 6]]
      },
      realia: [
        {
          type: "card",
          title: "Festa di compleanno",
          rows: [["Quando", "Sabato 15 giugno, alle 8 di sera"], ["Dove", "Via Saragozza 31, Bologna"], ["Da portare", "Un dolce o una bottiglia di vino"], ["Telefono", "339 555 0173, aspetto la tua risposta!"]],
          en: "Birthday party\nWhen: Saturday 15 June, at 8 in the evening\nWhere: Via Saragozza 31, Bologna\nTo bring: A dessert or a bottle of wine\nTelephone: 339 555 0173, I'm waiting for your reply!",
          tf: [
            ["È una festa di compleanno.", true, "It's a birthday party.", "Festa di compleanno"],
            ["È una festa per Natale.", false, "It's a party for Christmas.", "Festa di compleanno"],
            ["La festa è sabato.", true, "The party is on Saturday.", "Quando Sabato 15 giugno, alle 8 di sera"],
            ["La festa è domenica.", false, "The party is on Sunday.", "Quando Sabato 15 giugno, alle 8 di sera"],
            ["La festa è il 15 giugno.", true, "The party is on 15 June.", "Quando Sabato 15 giugno, alle 8 di sera"],
            ["La festa comincia alle 8 di mattina.", false, "The party starts at 8 in the morning.", "Quando Sabato 15 giugno, alle 8 di sera"],
            ["La festa è a Bologna.", true, "The party is in Bologna.", "Dove Via Saragozza 31, Bologna"],
            ["La festa è a Roma.", false, "The party is in Rome.", "Dove Via Saragozza 31, Bologna"]
          ]
        },
        {
          type: "card",
          title: "Buon compleanno!",
          rows: [["Per", "Giulia"], ["Auguri", "Tanti auguri per i tuoi 29 anni!"], ["Per te", "Una festa allegra e un anno felice!"], ["Firme", "Emma, Tom, Pablo e Ana"]],
          en: "Happy birthday!\nTo: Giulia\nWishes: Best wishes on your 29th birthday!\nFor you: A cheerful party and a happy year!\nSignatures: Emma, Tom, Pablo and Ana",
          tf: [
            ["Sono auguri di buon compleanno.", true, "They are happy birthday wishes.", "Buon compleanno!"],
            ["Sono auguri di Natale.", false, "They are Christmas wishes.", "Buon compleanno!"],
            ["Gli auguri sono per Giulia.", true, "The wishes are for Giulia.", "Per Giulia"],
            ["Gli auguri sono per Emma.", false, "The wishes are for Emma.", "Per Giulia"],
            ["Giulia ha 29 anni.", true, "Giulia is 29.", "Auguri Tanti auguri per i tuoi 29 anni!"],
            ["Giulia ha 19 anni.", false, "Giulia is 19.", "Auguri Tanti auguri per i tuoi 29 anni!"],
            ["Per Giulia: una festa allegra e un anno felice.", true, "For Giulia: a cheerful party and a happy year.", "Per te Una festa allegra e un anno felice!"],
            ["C'è la firma di Marco.", false, "Marco's signature is there.", "Firme Emma, Tom, Pablo e Ana"]
          ]
        }
      ],
      listen: [
        {
          kind: "voicemail",
          voice: "m",
          title: "Marco telefona a Emma",
          text: "Ciao Emma, sono Marco. Mi dispiace, giovedì non posso venire, perché ho un esame all'università e devo studiare. Possiamo fare venerdì alle cinque, come giovedì? Puoi telefonare stasera? Grazie, ciao!",
          en: "Hi Emma, it's Marco. I'm sorry, I can't come on Thursday, because I have an exam at the university and I have to study. Can we make it Friday at five, like Thursday? Can you call this evening? Thanks, bye!",
          questions: [
            { q: "Which day can't Marco come?", options: ["Saturday", "Thursday", "Friday"], a: 1 },
            { q: "Why can't Marco come?", options: ["He has to work", "He is going to the seaside", "He has an exam at the university"], a: 2 },
            { q: "Which day does Marco suggest instead?", options: ["Sunday", "Wednesday", "Friday"], a: 2 }
          ],
          tf: [
            ["Giovedì Marco non può venire.", true, "Marco can't come on Thursday.", "giovedì non posso venire"],
            ["Giovedì Marco può venire.", false, "Marco can come on Thursday.", "giovedì non posso venire"],
            ["Marco ha un esame all'università.", true, "Marco has an exam at the university.", "ho un esame all'università"],
            ["Marco deve studiare.", true, "Marco has to study.", "e devo studiare"],
            ["Marco vuole fare venerdì alle quattro.", false, "Marco wants to make it Friday at four.", "Possiamo fare venerdì alle cinque"],
            ["Marco domanda a Emma di telefonare stasera.", true, "Marco asks Emma to call this evening.", "Puoi telefonare stasera?"],
            ["Marco domanda a Emma di telefonare domani.", false, "Marco asks Emma to call tomorrow.", "Puoi telefonare stasera?"]
          ]
        }
      ],
      reading: {
        title: "Un invito",
        text: "Ciao Emma!\n\nSabato quindici giugno è il mio compleanno e voglio fare una festa a casa mia, in giardino. Vuoi venire? Puoi portare anche tua sorella.\n\nLa festa comincia alle otto. Non devi portare un regalo, ma puoi portare un dolce o una bottiglia di vino. Vengono anche Tom e Marco.\n\nDomenica voglio andare al mare con Tom. Sei libera? Possiamo andare insieme.\n\nA presto,\nGiulia",
        en: "Hi Emma!\n\nSaturday the fifteenth of June is my birthday and I want to have a party at my place, in the garden. Do you want to come? You can bring your sister too.\n\nThe party starts at eight. You don't have to bring a present, but you can bring a dessert or a bottle of wine. Tom and Marco are coming too.\n\nOn Sunday I want to go to the seaside with Tom. Are you free? We can go together.\n\nSee you soon,\nGiulia",
        questions: [
          { q: "Why is Giulia writing to Emma?", options: ["To move a meeting", "To invite her to a party", "To ask for a present"], a: 1 },
          { q: "When is Giulia's birthday?", options: ["On Saturday the fifteenth of June", "On Saturday the fifth of June", "On Sunday the fifteenth of June"], a: 0 },
          { q: "Where exactly is the party?", options: ["In the garden at Giulia's place", "In a restaurant", "At the seaside"], a: 0 },
          { q: "Who can Emma bring to the party?", options: ["Her brother", "Her mother", "Her sister"], a: 2 },
          { q: "What time does the party start?", options: ["At nine", "At seven", "At eight"], a: 2 },
          { q: "What can Emma bring?", options: ["Some bread", "Coffee", "A dessert or a bottle of wine"], a: 2 }
        ],
        tf: [
          ["Il compleanno di Giulia è sabato quindici giugno.", true, "Giulia's birthday is on Saturday the fifteenth of June.", "Sabato quindici giugno è il mio compleanno"],
          ["La festa è al ristorante.", false, "The party is at the restaurant.", "voglio fare una festa a casa mia"],
          ["La festa è in giardino.", true, "The party is in the garden.", "a casa mia, in giardino"],
          ["La festa comincia alle nove.", false, "The party starts at nine.", "La festa comincia alle otto"],
          ["Emma può portare anche sua sorella.", true, "Emma can bring her sister too.", "Puoi portare anche tua sorella"],
          ["Emma deve portare un regalo.", false, "Emma has to bring a present.", "Non devi portare un regalo"],
          ["Emma può portare un dolce o una bottiglia di vino.", true, "Emma can bring a dessert or a bottle of wine.", "puoi portare un dolce o una bottiglia di vino"],
          ["Tom e Marco non vengono alla festa.", false, "Tom and Marco aren't coming to the party.", "Vengono anche Tom e Marco"]
        ]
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
        model: "Ciao ragazzi! Sabato faccio una cena di Natale a casa mia, alle otto. Venite? Potete portare il vino o il pane. A presto!"
      },
      speaking: {
        prompt: "Talk about your birthday and your plans.",
        points: ["The date of your birthday", "What you want to do for it", "What you must and can do this weekend", "What you want to do next weekend"],
        model: "Il mio compleanno è il tre ottobre. Voglio fare una festa a casa con i miei amici. Sabato devo lavorare, ma domenica posso uscire. Il fine settimana prossimo voglio andare al mare con mia sorella."
      },
      roleplay: {
        scenario: "An Italian friend invites you to dinner. You can't make the first day they suggest, so explain why, propose another day and agree on a time.",
        role: "an Italian friend who wants to organise a dinner at home",
        starter: "Ciao! Sei libero sabato sera? Vuoi venire a cena a casa mia?"
      },
      culture: "The fifteenth of August is Ferragosto, the peak of the Italian summer holidays: many shops, offices and restaurants in the cities close, and half the country is at the seaside. When you are invited to dinner, it is usual to bring wine or a dessert.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["A che ora comincia la festa?", "Alle nove."],
            ["Perché non vieni?", "Perché devo lavorare."],
            ["Come stai?", "Sto bene, grazie."],
            ["Chi viene alla festa?", "Marco e Giulia."],
            ["Quando è il tuo compleanno?", "Il dodici marzo."]
          ]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Grazie per", "l'invito!"], ["Tanti auguri per", "il tuo compleanno!"], ["Facciamo un", "brindisi!"], ["Mi dispiace, sabato", "sono impegnata."], ["Buon Natale e", "buon anno!"]]
        },
        {
          t: "sort",
          ask: "Does the speaker accept or refuse the invitation?",
          bins: ["accepting", "refusing"],
          items: [
            ["Volentieri!", 0],
            ["Certo, vengo!", 0],
            ["Perfetto, a domani!", 0],
            ["Grazie, vengo volentieri!", 0],
            ["Mi dispiace, non posso.", 1],
            ["Purtroppo devo lavorare.", 1],
            ["Sabato sono impegnata.", 1],
            ["No, grazie, stasera sto a casa.", 1]
          ]
        },
        {
          t: "sort",
          ask: "Is it about every week or about one particular day?",
          bins: ["every week", "one particular day"],
          items: [
            ["Il lunedì vado in palestra.", 0],
            ["La domenica pranzo con i nonni.", 0],
            ["Il venerdì sera esco con gli amici.", 0],
            ["Il martedì studio l'inglese.", 0],
            ["Sabato vado al cinema con Tom.", 1],
            ["Domenica pranzo con mia madre.", 1],
            ["Venerdì prossimo ceno con Sara.", 1],
            ["Martedì ho un esame.", 1]
          ]
        },
        {
          t: "passage",
          title: "Un invito per Carla",
          text: "Ciao Carla! ___ libera venerdì sera? Faccio una festa per il mio compleanno. ___ venire? La festa ___ alle nove. ___ portare anche un amico! A presto, Laura",
          gaps: [
            { a: "Sei", options: ["Sei", "È", "Sono"] },
            { a: "Vuoi", options: ["Vuoi", "Vuole", "Vogliamo"] },
            { a: "comincia", base: "cominciare" },
            { a: "Puoi", options: ["Puoi", "Può", "Posso"] }
          ],
          en: "Hi Carla! Are you free on Friday evening? I'm having a party for my birthday. Do you want to come? The party starts at nine. You can bring a friend too! See you soon, Laura"
        },
        {
          t: "transform",
          how: "formal",
          from: "Puoi venire alle dieci?",
          a: "Può venire alle dieci?",
          also: ["Lei può venire alle dieci?"],
          en: "Can you come at ten? (formal)"
        },
        { t: "transform", how: "formal", from: "Vuoi un caffè?", a: "Vuole un caffè?", also: ["Lei vuole un caffè?"], en: "Do you want a coffee? (formal)" },
        { t: "transform", how: "informal", from: "Come sta?", a: "Come stai?", also: ["Tu come stai?", "Come stai tu?"], en: "How are you? (informal)" },
        {
          t: "transform",
          how: "informal",
          from: "Viene alla festa sabato?",
          a: "Vieni alla festa sabato?",
          also: ["Tu vieni alla festa sabato?"],
          en: "Are you coming to the party on Saturday? (informal)"
        },
        {
          t: "transform",
          how: "plural",
          from: "Vieni al mare con noi?",
          a: "Venite al mare con noi?",
          also: ["Voi venite al mare con noi?"],
          en: "Are you (plural) coming to the seaside with us?"
        },
        {
          t: "transform",
          how: "negative",
          from: "Domani devo lavorare.",
          a: "Domani non devo lavorare.",
          also: ["Non devo lavorare domani."],
          en: "Tomorrow I don't have to work."
        }
      ]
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
        ["davanti a", "in front of", "Aspetto Chiara davanti al cinema.", "I'm waiting for Chiara in front of the cinema."],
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
          body: "Some position words are followed directly by the noun: **dietro la banca**, **dentro il museo** (*inside the museum*). Others need **a**, which joins the article: **accanto al bar**, **davanti alla stazione**, **di fronte al museo**, **vicino alla piazza**.\n\n**Lontano** takes **da**: **lontano da qui**, **lontano da via Roma**. **Tra** goes with two places joined by **e**: **tra la banca e il bar**.\n\n**Vicino** and **lontano** are also adjectives. After **è** they can agree with the noun: **La stazione è vicina.** **La mia casa è lontana da qui.** They can also stay as they are: **La farmacia è vicino alla piazza.** Both are correct.\n\n**A destra** and **a sinistra** say on which side: **La farmacia è a sinistra.** **Qui** means *here* and **lì** means *there*.",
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
        ["Il negozio apre anche la domenica.", "The shop opens on Sundays too."],
        ["Dopo la lezione vado a casa.", "After the lesson I go home."],
        ["Andiamo a piedi? È vicino.", "Shall we go on foot? It's close."],
        ["Per il museo deve andare a destra.", "For the museum you have to go right."],
        ["Dopo la banca devi andare a sinistra.", "After the bank you have to go left."],
        ["Stasera andiamo in centro?", "Shall we go into the centre this evening?"]
      ],
      dialogue: {
        title: "Il quartiere di Giulia",
        setting: "On Saturday 8 June, a week before her party, Giulia shows Tom via Saragozza, the street where she lives: Tom is looking for a new place to live.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Tom, cerchi casa? Ecco la mia zona: via Saragozza.", "Tom, are you looking for a place to live? Here's my area: via Saragozza."],
          ["Tom", "È tranquilla! C'è un parco qui?", "It's quiet! Is there a park here?"],
          ["Giulia", "Sì, c'è un parco grande, vicino a casa mia.", "Yes, there's a big park, near my house."],
          ["Tom", "E ci sono negozi?", "And are there any shops?"],
          ["Giulia", "Pochi, ma c'è un supermercato: è lì, accanto alla banca.", "Few, but there's a supermarket: it's there, next to the bank."],
          ["Tom", "E dov'è la fermata?", "And where's the bus stop?"],
          ["Giulia", "In piazza, vicino alla farmacia. Per la scuola prendo il 25.", "In the square, near the pharmacy. To go to the school I take the 25."],
          ["Tom", "E la Palestra Energia è qui vicino, giusto?", "And the Palestra Energia is near here, right?"],
          ["Giulia", "È in via Mazzini, a destra: vado in palestra a piedi.", "It's in via Mazzini, on the right: I go to the gym on foot."],
          ["Tom", "E dov'è casa tua?", "And where's your house?"],
          ["Giulia", "Ecco, è il numero 31. Il Bar Sole è di fronte: è molto buono e ci sono sempre molte persone.", "Here it is, it's number 31. The Bar Sole is opposite: it's very good and there are always lots of people."],
          ["Tom", "Che bello! La zona mi piace molto.", "How lovely! I really like the area."]
        ],
        questions: [
          { q: "Com'è la zona di Giulia?", options: ["Tranquilla", "Vivace", "Brutta"], a: 0, en: "What is Giulia's area like?" },
          { q: "Dov'è il parco?", options: ["In via Mazzini", "Vicino a casa di Giulia", "In piazza"], a: 1, en: "Where is the park?" },
          { q: "Ci sono molti negozi?", options: ["No, non ci sono negozi", "No, pochi", "Sì, molti"], a: 1, en: "Are there many shops?" },
          { q: "Dov'è il supermercato?", options: ["Di fronte alla farmacia", "Dietro la banca", "Accanto alla banca"], a: 2, en: "Where is the supermarket?" },
          {
            q: "Dov'è la fermata?",
            options: ["Accanto al supermercato", "In via Mazzini, a destra", "In piazza, vicino alla farmacia"],
            a: 2,
            en: "Where is the bus stop?"
          },
          { q: "Che autobus prende Giulia per la scuola?", options: ["Il 31", "Il 25", "Il 15"], a: 1, en: "Which bus does Giulia take to the school?" }
        ],
        order: [[0, 4]]
      },
      drills: [
        { q: "In centro ___ una banca.", a: "c'è", options: ["ci sono", "c'è", "è"], en: "In the centre there is a bank.", g: 0 },
        { q: "A Verona ___ due stazioni.", a: "ci sono", options: ["ci sono", "sono", "c'è"], en: "In Verona there are two stations.", g: 0 },
        { q: "___ c'è una farmacia qui vicino.", a: "Non", options: ["No", "Non", "Ci"], en: "There isn't a pharmacy near here.", g: 0 },
        { q: "Scusi, ___ un bar in piazza?", a: "c'è", options: ["è", "ci sono", "c'è"], en: "Excuse me, is there a café in the square?", g: 0 },
        { q: "___ musei a Bologna?", a: "Ci sono", options: ["Ci sono", "Sono", "C'è"], en: "Are there museums in Bologna?", g: 0 },
        {
          q: "Qui ___ ristoranti: andiamo in centro.",
          a: "non ci sono",
          options: ["non c'è", "non sono", "non ci sono"],
          en: "There are no restaurants here: let's go to the centre.",
          g: 0
        },
        { q: "Vicino alla stazione ___ un albergo moderno.", a: "c'è", options: ["sono", "ci sono", "c'è"], en: "Near the station there's a modern hotel.", g: 0 },
        { q: "A Milano ci sono ___ palazzi moderni.", a: "molti", options: ["molte", "molto", "molti"], en: "In Milan there are many modern buildings.", g: 0 },
        { q: "A Roma ci sono ___ chiese antiche.", a: "molte", options: ["molta", "molti", "molte"], en: "In Rome there are many old churches.", g: 0 },
        { q: "In via Dante ci sono ___ negozi.", a: "pochi", options: ["pochi", "poche", "poco"], en: "There are few shops in via Dante.", g: 0 },
        {
          q: "La sera in piazza ci sono ___ persone.",
          a: "poche",
          options: ["pochi", "poco", "poche"],
          en: "In the evening there are few people in the square.",
          g: 0
        },
        {
          q: "Scusi, dov'è la banca? - ___ lì, a destra.",
          a: "È",
          options: ["Ci sono", "C'è", "È"],
          en: "Excuse me, where's the bank? - It's there, on the right.",
          g: 0
        },
        { q: "La biblioteca ___ in via Mazzini.", a: "è", options: ["c'è", "ci sono", "è"], en: "The library is in via Mazzini.", g: 0 },
        { q: "Dov'è il parcheggio? - ___ dietro la chiesa.", a: "È", options: ["È", "Ci sono", "C'è"], en: "Where's the car park? - It's behind the church.", g: 0 },
        {
          q: "Dov'è il comune? - ___ in piazza, accanto alla banca.",
          a: "È",
          options: ["Ci sono", "È", "C'è"],
          en: "Where's the town hall? - It's in the square, next to the bank.",
          g: 0
        },
        {
          q: "Qui ___ grattacieli: i palazzi sono antichi.",
          a: "non ci sono",
          options: ["ci sono", "non ci sono", "non c'è"],
          en: "There are no skyscrapers here: the buildings are old.",
          g: 0
        },
        { q: "Il sabato Marco va ___ stadio.", a: "allo", options: ["al", "alla", "allo"], en: "On Saturdays Marco goes to the stadium.", g: 1 },
        { q: "Domenica vado ___ museo con mia sorella.", a: "al", options: ["allo", "alla", "al"], en: "On Sunday I'm going to the museum with my sister.", g: 1 },
        { q: "Ci vediamo ___ stazione alle otto?", a: "alla", options: ["al", "alla", "all'"], en: "Shall we meet at the station at eight?", g: 1 },
        { q: "Studio ___ università di Bologna.", a: "all'", options: ["allo", "alla", "all'"], en: "I study at the University of Bologna.", g: 1 },
        { q: "Do i biscotti ___ bambini.", a: "ai", options: ["alle", "agli", "ai"], en: "I give the biscuits to the children.", g: 1 },
        { q: "Il professore dà i compiti ___ studenti.", a: "agli", options: ["alle", "agli", "ai"], en: "The teacher gives the homework to the students.", g: 1 },
        { q: "La biblioteca apre ___ nove.", a: "alle", options: ["alle", "ai", "al"], en: "The library opens at nine.", g: 1 },
        { q: "Il negozio chiude ___ sette e mezza.", a: "alle", options: ["ai", "alle", "alla"], en: "The shop closes at half past seven.", g: 1 },
        { q: "Ci vediamo ___ piazza alle sei?", a: "in", options: ["in", "al", "alla"], en: "Shall we meet in the square at six?", g: 1 },
        { q: "Stasera ceniamo ___ centro.", a: "in", options: ["in", "di", "a"], en: "Tonight we're having dinner in the centre.", g: 1 },
        { q: "Mio padre lavora ___ banca.", a: "in", options: ["al", "allo", "in"], en: "My father works in a bank.", g: 1 },
        { q: "Torno ___ casa alle sette.", a: "a", options: ["alla", "al", "a"], en: "I go back home at seven.", g: 1 },
        { q: "Compro il pane ___ supermercato.", a: "al", options: ["al", "alla", "allo"], en: "I buy bread at the supermarket.", g: 1 },
        { q: "Andiamo ___ bar? Prendo un caffè.", a: "al", options: ["allo", "al", "all'"], en: "Shall we go to the café? I'll have a coffee.", g: 1 },
        { q: "Mia sorella aspetta ___ fermata.", a: "alla", options: ["alla", "allo", "al"], en: "My sister is waiting at the stop.", g: 1 },
        { q: "La fermata è ___ alla banca.", a: "davanti", options: ["dietro", "davanti", "tra"], en: "The stop is in front of the bank.", g: 2 },
        { q: "Il parcheggio è ___ il museo.", a: "dietro", options: ["vicino", "accanto", "dietro"], en: "The car park is behind the museum.", g: 2 },
        { q: "La farmacia è accanto ___ stazione.", a: "alla", options: ["al", "alla", "la"], en: "The pharmacy is next to the station.", g: 2 },
        { q: "Il bar è di fronte ___ museo.", a: "al", options: ["il", "allo", "al"], en: "The café is opposite the museum.", g: 2 },
        { q: "Lo stadio è lontano ___ qui.", a: "da", options: ["in", "da", "a"], en: "The stadium is far from here.", g: 2 },
        { q: "Il bar è ___ la farmacia e la banca.", a: "tra", options: ["tra", "davanti", "accanto"], en: "The café is between the pharmacy and the bank.", g: 2 },
        { q: "La chiesa è ___ al parco.", a: "vicino", options: ["dietro", "vicino", "lontano"], en: "The church is near the park.", g: 2 },
        {
          q: "Scusi, la stazione è a destra? - No, è a ___.",
          a: "sinistra",
          options: ["dietro", "destra", "sinistra"],
          en: "Excuse me, is the station on the right? - No, it's on the left.",
          g: 2
        },
        { q: "Aspetto Laura ___ alla chiesa.", a: "davanti", options: ["tra", "davanti", "lontano"], en: "I'm waiting for Laura in front of the church.", g: 2 },
        { q: "La farmacia è ___ al ristorante.", a: "accanto", options: ["accanto", "dietro", "tra"], en: "The pharmacy is next to the restaurant.", g: 2 },
        {
          q: "L'ospedale è ___ da qui: prendo l'autobus.",
          a: "lontano",
          options: ["vicino", "lontano", "accanto"],
          en: "The hospital is far from here: I take the bus.",
          g: 2
        },
        { q: "Abito ___ alla scuola.", a: "di fronte", options: ["di fronte", "tra", "dietro"], en: "I live opposite the school.", g: 2 },
        { q: "Il comune è tra la chiesa ___ il museo.", a: "e", options: ["e", "da", "a"], en: "The town hall is between the church and the museum.", g: 2 },
        { q: "La stazione è vicino ___ piazza.", a: "alla", options: ["alla", "la", "al"], en: "The station is near the square.", g: 2 },
        {
          q: "Il cinema è a destra, il teatro è a ___.",
          a: "sinistra",
          options: ["fronte", "destra", "sinistra"],
          en: "The cinema is on the right, the theatre is on the left.",
          g: 2
        },
        {
          q: "Sono ___, davanti alla stazione. Dove sei?",
          a: "qui",
          options: ["qui", "lì", "tra"],
          en: "I'm here, in front of the station. Where are you? (informal)",
          g: 2
        },
        { q: "Scusi, c'è un supermercato ___ vicino?", a: "qui", options: ["dove", "qui", "lì"], en: "Excuse me, is there a supermarket near here?", g: 2 },
        { q: "Ecco casa mia: io abito ___.", a: "qui", options: ["dietro", "qui", "lì"], en: "Here's my house: I live here.", g: 2 },
        {
          q: "Scusi, il parcheggio è lontano? - Sì, da ___ sono trenta minuti a piedi.",
          a: "qui",
          options: ["in", "qui", "lì"],
          en: "Excuse me, is the car park far? - Yes, from here it's thirty minutes on foot.",
          g: 2
        },
        { q: "Siamo al parco. Vieni ___ anche tu?", a: "qui", options: ["a", "lì", "qui"], en: "We're at the park. Are you (informal) coming here too?", g: 2 },
        {
          q: "Io abito a Bologna, ma mio fratello abita a Napoli: ___ c'è il mare.",
          a: "lì",
          options: ["qui", "lì", "tra"],
          en: "I live in Bologna, but my brother lives in Naples: there's the sea there.",
          g: 2
        },
        { q: "Il bar non è qui: è ___, dietro la chiesa.", a: "lì", options: ["qui", "lì", "dove"], en: "The café isn't here: it's there, behind the church.", g: 2 },
        {
          q: "Sei al cinema? Io sono qui in piazza: vengo ___ subito.",
          a: "lì",
          options: ["qui", "in", "lì"],
          en: "Are you (informal) at the cinema? I'm here in the square: I'll come there right away.",
          g: 2
        },
        {
          q: "Il pomeriggio vado in biblioteca e studio ___ con Marco.",
          a: "lì",
          options: ["qui", "lì", "da"],
          en: "In the afternoon I go to the library and I study there with Marco.",
          g: 2
        }
      ],
      pratica: {
        title: "All'ufficio turistico",
        setting: "Emma goes to the tourist office in piazza Maggiore to ask what there is for her sister to do in the centre.",
        cast: { Impiegata: "f", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Emma", "Buongiorno. Che cosa c'è di interessante in centro? È per mia sorella.", "Good morning. What is there of interest in the centre? It's for my sister."],
          ["Impiegata", "Il centro storico è molto bello: ci sono palazzi antichi, molte chiese e il Museo civico.", "The old town is very beautiful: there are old buildings, many churches and the Museo civico."],
          ["Emma", "Il museo dov'è? Apre anche il lunedì?", "Where's the museum? Does it open on Mondays too?"],
          [
            "Impiegata",
            "È in via Dante, al numero quattro. Il lunedì no: apre dal martedì alla domenica, alle dieci, e chiude alle sei di sera.",
            "It's in via Dante, at number four. Not on Mondays: it opens from Tuesday to Sunday, at ten, and closes at six in the evening."
          ],
          ["Emma", "Quanto costa il biglietto per una persona?", "How much is the ticket for one person?"],
          ["Impiegata", "Otto euro, ma gli studenti pagano cinque euro.", "Eight euros, but students pay five euros."],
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
          ["Asking what there is to see", "Che cosa c'è di bello in città?", "What is there that's nice in the town?"],
          ["Asking where something is", "Scusi, dov'è il Museo civico?", "Excuse me, where is the Museo civico?"],
          ["Asking when a place is open", "Il museo apre anche la domenica?", "Does the museum open on Sundays too?"],
          ["Asking the price of a ticket", "Quanto costa un biglietto per il museo?", "How much is a ticket for the museum?"],
          ["Asking about a reduced ticket", "Per gli studenti quanto costa?", "How much is it for students?"],
          ["Asking for a map", "Mi può dare una cartina?", "Can you give me a map?"],
          ["Asking whether it is far", "Il museo è lontano da qui?", "Is the museum far from here?"],
          ["Thanking for the information", "Grazie, Lei è molto gentile.", "Thank you, you're very kind."]
        ],
        tf: [
          ["Emma domanda che cosa c'è di interessante in centro.", true, "Emma asks what there is of interest in the centre.", 0],
          ["Il museo è in via Roma.", false, "The museum is in via Roma.", 3],
          ["Il centro storico ha molte chiese.", true, "The old town has many churches.", 1],
          ["Il lunedì Emma e sua sorella possono andare al museo.", false, "On Mondays Emma and her sister can go to the museum.", 3],
          ["Alle sette di sera il museo è chiuso.", true, "At seven in the evening the museum is closed.", 3],
          ["Da via Roma al museo sono trenta minuti a piedi.", false, "From via Roma to the museum it's thirty minutes on foot.", 7],
          ["L'impiegata dà una cartina a Emma.", true, "The clerk gives Emma a map.", 7],
          ["Gli studenti pagano 8 euro.", false, "Students pay 8 euros.", 5]
        ],
        order: [[0, 3]]
      },
      realia: [
        {
          type: "table",
          title: "Museo civico",
          head: ["Indirizzo", "via Dante 4"],
          rows: [["Da martedì a domenica", "10:00-18:00"], ["Lunedì", "chiuso"], ["Prezzo", "8 euro"], ["Studenti e anziani", "5 euro"], ["Bambini e ragazzi", "non pagano"]],
          en: "Museo civico\nAddress | via Dante 4\nTuesday to Sunday | 10:00-18:00\nMonday | closed\nPrice | 8 euros\nStudents and senior citizens | 5 euros\nChildren and teenagers | do not pay",
          tf: [
            ["Il lunedì il museo è chiuso.", true, "On Mondays the museum is closed.", "Lunedì chiuso"],
            ["Gli anziani pagano 5 euro.", true, "Senior citizens pay 5 euros.", "Studenti e anziani 5 euro"],
            ["Il museo apre anche la domenica.", true, "The museum opens on Sundays too.", "Da martedì a domenica 10:00-18:00"],
            ["Il martedì il museo è chiuso.", false, "On Tuesdays the museum is closed.", "Da martedì a domenica 10:00-18:00"],
            ["I ragazzi pagano 8 euro.", false, "Teenagers pay 8 euros.", "Bambini e ragazzi non pagano"],
            ["Uno studente paga 8 euro per il biglietto.", false, "A student pays 8 euros for the ticket.", "Studenti e anziani 5 euro"],
            ["Il museo apre alle dieci.", true, "The museum opens at ten.", "Da martedì a domenica 10:00-18:00"],
            ["I bambini pagano 5 euro.", false, "Children pay 5 euros.", "Bambini e ragazzi non pagano"]
          ]
        }
      ],
      reading: {
        title: "Un messaggio dall'albergo",
        text: "Buongiorno, signora Smith!\n\nL'albergo Verdi è in centro, in via Roma. La stazione è vicina: dieci minuti a piedi. È dietro la banca.\n\nQui vicino ci sono due ristoranti e c'è un bar molto buono. In piazza Garibaldi c'è una farmacia. Il supermercato è lontano, ma c'è l'autobus: la fermata è in piazza, a destra.\n\nIl museo è vicino, in via Dante.\n\nA domani!\nStefano, albergo Verdi",
        en: "Good morning, Mrs Smith!\n\nThe Hotel Verdi is in the centre, in Via Roma. The station is close: ten minutes on foot. It's behind the bank.\n\nNear here there are two restaurants and there is a very good café. In Piazza Garibaldi there is a pharmacy. The supermarket is far, but there is the bus: the stop is in the square, on the right.\n\nThe museum is close, in Via Dante.\n\nSee you tomorrow!\nStefano, Hotel Verdi",
        questions: [
          { q: "Chi scrive il messaggio?", options: ["Stefano", "La signora Smith", "Emma"], a: 0, en: "Who writes the message?" },
          { q: "Dov'è l'albergo Verdi?", options: ["In via Dante", "In piazza Garibaldi", "In via Roma"], a: 2, en: "Where is the Hotel Verdi?" },
          {
            q: "La stazione è lontana?",
            options: ["No, dieci minuti a piedi", "No, cinque minuti a piedi", "Sì, trenta minuti a piedi"],
            a: 0,
            en: "Is the station far?"
          },
          { q: "Dov'è la stazione?", options: ["Dietro la banca", "Davanti alla banca", "Accanto alla banca"], a: 0, en: "Where is the station?" },
          { q: "Quanti ristoranti ci sono vicino all'albergo?", options: ["Tre", "Due", "Uno"], a: 1, en: "How many restaurants are there near the hotel?" },
          { q: "Com'è il bar?", options: ["Nuovo e moderno", "Molto buono", "Brutto"], a: 1, en: "What is the café like?" }
        ],
        tf: [
          ["L'albergo Verdi è in via Roma.", true, "The Hotel Verdi is in via Roma.", "è in centro, in via Roma"],
          ["La stazione è lontana.", false, "The station is far.", "La stazione è vicina"],
          ["Vicino all'albergo ci sono due ristoranti.", true, "Near the hotel there are two restaurants.", "Qui vicino ci sono due ristoranti"],
          ["La stazione è davanti alla banca.", false, "The station is in front of the bank.", "È dietro la banca"],
          ["La farmacia è in piazza Garibaldi.", true, "The pharmacy is in piazza Garibaldi.", "In piazza Garibaldi c'è una farmacia"],
          ["Vicino all'albergo ci sono tre bar.", false, "Near the hotel there are three cafés.", "c'è un bar molto buono"],
          ["Il museo è in via Dante.", true, "The museum is in via Dante.", "Il museo è vicino, in via Dante"],
          ["Il supermercato è vicino.", false, "The supermarket is close.", "Il supermercato è lontano"]
        ]
      },
      writing: {
        prompt: "A friend is coming to visit you. Write a short message describing the area where you live: what there is nearby and how to find the bus stop.",
        words: [20, 40],
        model: "Ciao Chiara! Abito in centro, in via Verdi. Qui vicino c'è un supermercato e ci sono due bar. La stazione è lontana, ma c'è l'autobus: la fermata è davanti alla farmacia. A presto!"
      },
      writing2: {
        kind: "request",
        prompt: "Write an e-mail to the tourist office: ask what there is to see in the town, when the Museo civico is open and how much it costs (15-30 words).",
        words: [15, 30],
        model: "Buongiorno, sabato vengo a Bologna con mia sorella. Che cosa possiamo fare in centro? Quando apre il Museo civico e quanto costa? Grazie, Francesca"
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
      culture: "In an Italian neighbourhood, look for a big T on a sign outside a small shop: it marks the tabaccheria. It sells far more than tobacco: bus tickets, stamps, top-ups for your phone and many small everyday things. With the bar and the newsstand, it is one of the places where a neighbourhood meets: people stop on their way to work, buy a ticket and say a few words to the owner.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["C'è una farmacia qui vicino?", "Sì, è in piazza, accanto alla banca."],
            ["Il museo è lontano?", "No, cinque minuti a piedi."],
            ["Quanto costa il biglietto?", "Otto euro."],
            ["Il museo apre anche il lunedì?", "No, il lunedì è chiuso."],
            ["A che ora chiude la farmacia?", "Alle sette e mezza."]
          ]
        },
        {
          t: "match",
          kind: "opposites",
          pairs: [["vicino", "lontano"], ["a destra", "a sinistra"], ["nuovo", "vecchio"], ["davanti a", "dietro"], ["dentro", "fuori"]]
        },
        {
          t: "sort",
          ask: "c'è or ci sono?",
          bins: ["c'è", "ci sono"],
          items: [["un parco", 0], ["due banche", 1], ["molti negozi", 1], ["una farmacia", 0], ["poche chiese", 1], ["un supermercato", 0], ["tre alberghi", 1], ["traffico", 0]]
        },
        {
          t: "passage",
          title: "Il mio quartiere",
          text: "Abito in un quartiere tranquillo. Qui ___ un parco grande e ___ due bar. Non c'è una farmacia, ma c'è un supermercato: è ___ alla banca. La sera vado ___ parco a piedi.",
          gaps: [
            { a: "c'è", options: ["c'è", "ci sono", "è"] },
            { a: "ci sono", options: ["ci sono", "c'è", "sono"] },
            { a: "accanto", options: ["accanto", "dietro", "tra"] },
            { a: "al", options: ["al", "allo", "alla"] }
          ],
          en: "I live in a quiet neighbourhood. Here there's a big park and there are two cafés. There isn't a pharmacy, but there's a supermarket: it's next to the bank. In the evening I go to the park on foot."
        },
        {
          t: "transform",
          how: "informal",
          from: "Abita lontano da qui?",
          a: "Abiti lontano da qui?",
          en: "Do you live far from here? (informal)",
          also: ["Tu abiti lontano da qui?"]
        },
        {
          t: "transform",
          how: "formal",
          from: "Vai in centro a piedi?",
          a: "Va in centro a piedi?",
          en: "Are you going to the centre on foot? (formal)",
          also: ["Lei va in centro a piedi?"]
        },
        {
          t: "sort",
          ask: "a + the article: al, alla or allo?",
          bins: ["al", "alla", "allo"],
          items: [["museo", 0], ["parco", 0], ["supermercato", 0], ["stazione", 1], ["fermata", 1], ["biblioteca", 1], ["stadio", 2], ["zio", 2]]
        },
        {
          t: "transform",
          how: "informal",
          from: "Abita vicino al parco?",
          a: "Abiti vicino al parco?",
          en: "Do you live near the park? (informal)",
          also: ["Tu abiti vicino al parco?"]
        },
        {
          t: "transform",
          how: "formal",
          from: "Lavori vicino alla stazione?",
          a: "Lavora vicino alla stazione?",
          en: "Do you work near the station? (formal)",
          also: ["Lei lavora vicino alla stazione?"]
        },
        { t: "transform", how: "plural", from: "La chiesa è antica.", a: "Le chiese sono antiche.", en: "The churches are old." },
        { t: "transform", how: "singular", from: "I palazzi sono moderni.", a: "Il palazzo è moderno.", en: "The building is modern." }
      ]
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
            ["avere", "abbi!", "abbiate!"],
            ["rimanere", "rimani!", "rimanete!"],
            ["leggere", "leggi!", "leggete!"]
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
        ["Sta' sul marciapiede, c'è traffico!", "Stay on the pavement, there's traffic!"],
        ["Senta, scusi, c'è una banca qui vicino?", "Excuse me, is there a bank near here?"]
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
          q: "Paola, ___ la seconda strada a destra!",
          a: "prendi",
          options: ["prende", "prendete", "prendi"],
          en: "Paola, take the second street on the right! (informal)",
          g: 0,
          base: "prendere",
          typed: true
        },
        {
          q: "Laura, ___ i compiti prima di cena!",
          a: "finisci",
          options: ["finite", "finisci", "finire"],
          en: "Laura, finish your homework before dinner! (informal)",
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
          q: "Franco, ___ il semaforo e poi attraversa!",
          a: "guarda",
          options: ["guarda", "guardare", "guardate"],
          en: "Franco, look at the traffic lights and then cross! (informal)",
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
          q: "Roberto, non ___ in biblioteca!",
          a: "parlare",
          options: ["parla", "parlate", "parlare"],
          en: "Roberto, don't talk in the library! (informal)",
          g: 1,
          base: "parlare",
          typed: true
        },
        {
          q: "Paola, non ___ qui: c'è molto traffico!",
          a: "attraversare",
          options: ["attraversa", "attraversate", "attraversare"],
          en: "Paola, don't cross here: there's a lot of traffic! (informal)",
          g: 1,
          base: "attraversare",
          typed: true
        },
        {
          q: "Paola, non parlare inglese in classe: ___ italiano!",
          a: "parla",
          options: ["parlate", "parlare", "parla"],
          en: "Paola, don't speak English in class: speak Italian! (informal)",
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
          q: "La casa di Laura è la ___ a destra, dopo la banca.",
          a: "quarta",
          options: ["quarto", "quarta", "quattro"],
          en: "Laura's house is the fourth on the right, after the bank.",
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
        {
          q: "Domani il figlio di Franco festeggia il ___ compleanno.",
          a: "nono",
          options: ["nono", "nona", "nove"],
          en: "Tomorrow Franco's son is celebrating his ninth birthday.",
          g: 2
        },
        { q: "Questo è il mio ___ caffè di oggi!", a: "decimo", options: ["decimo", "dieci", "decima"], en: "This is my tenth coffee today!", g: 2 },
        {
          q: "La scuola è la ___ a sinistra, dopo il bar.",
          a: "seconda",
          options: ["secondo", "seconda", "due"],
          en: "The school is the second on the left, after the café.",
          g: 2
        },
        {
          q: "Franco, la tua fermata è la ___ dopo la stazione.",
          a: "prima",
          options: ["uno", "primo", "prima"],
          en: "Franco, your stop is the first one after the station. (informal)",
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
        },
        {
          q: "Chiara, ___ gentile con la nonna!",
          a: "sii",
          options: ["siate", "sii", "sei"],
          en: "Chiara, be kind to your grandmother! (informal)",
          g: 0,
          base: "essere",
          typed: true
        },
        {
          q: "Ragazzi, ___ bravi in classe oggi!",
          a: "siate",
          options: ["sii", "siete", "siate"],
          en: "Kids, be good in class today! (plural)",
          g: 0,
          base: "essere",
          typed: true
        },
        {
          q: "Silvia, stasera ___ un libro e non guardare la televisione!",
          a: "leggi",
          options: ["leggete", "leggi", "leggere"],
          en: "Silvia, read a book this evening and don't watch television! (informal)",
          g: 0,
          base: "leggere",
          typed: true
        },
        {
          q: "Ragazzi, adesso ___ le domande e poi scrivete!",
          a: "leggete",
          options: ["leggi", "leggere", "leggete"],
          en: "Kids, now read the questions and then write! (plural)",
          g: 0,
          base: "leggere",
          typed: true
        },
        {
          q: "Carla, ___ a casa oggi e dormi!",
          a: "rimani",
          options: ["rimanete", "rimani", "rimanere"],
          en: "Carla, stay at home today and sleep! (informal)",
          g: 0,
          base: "rimanere",
          typed: true
        },
        {
          q: "Ragazzi, ___ in piazza: io vado in farmacia e torno subito!",
          a: "rimanete",
          options: ["rimanere", "rimanete", "rimani"],
          en: "Kids, stay in the square: I'm going to the pharmacy and I'll be right back! (plural)",
          g: 0,
          base: "rimanere",
          typed: true
        },
        {
          q: "Elena, prima ___ il menù e poi ordina!",
          a: "leggi",
          options: ["leggete", "leggi", "legge"],
          en: "Elena, first read the menu and then order! (informal)",
          g: 0,
          base: "leggere",
          typed: true
        },
        {
          q: "Laura, non andare in centro: ___ qui con noi!",
          a: "rimani",
          options: ["rimanete", "rimani", "rimanere"],
          en: "Laura, don't go into the centre: stay here with us! (informal)",
          g: 0,
          base: "rimanere",
          typed: true
        },
        {
          q: "Bambini, ___ a sinistra: c'è l'autobus!",
          a: "guardate",
          options: ["guarda", "guardate", "guardare"],
          en: "Children, look to the left: there's the bus! (plural)",
          g: 0,
          base: "guardare",
          typed: true
        },
        {
          q: "Chiara, ___ in classe: la lezione finisce alle quattro!",
          a: "rimani",
          options: ["rimanete", "rimani", "rimanere"],
          en: "Chiara, stay in class: the lesson ends at four! (informal)",
          g: 0,
          base: "rimanere",
          typed: true
        },
        {
          q: "Pablo, ___ sempre con te il passaporto!",
          a: "abbi",
          options: ["avere", "abbi", "abbiate"],
          en: "Pablo, always have your passport with you! (informal)",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Silvia, ___ sempre un po' di soldi con te!",
          a: "abbi",
          options: ["hai", "abbi", "avere"],
          en: "Silvia, always have a bit of money on you! (informal)",
          g: 0,
          base: "avere",
          typed: true
        },
        {
          q: "Pablo, ___ pronto alle sette e mezza: lo spettacolo comincia alle otto!",
          a: "sii",
          options: ["essere", "siate", "sii"],
          en: "Pablo, be ready at half past seven: the show starts at eight! (informal)",
          g: 0,
          base: "essere",
          typed: true
        },
        {
          q: "Ana, ___ tranquilla: la stazione è vicina!",
          a: "stai",
          options: ["state", "stare", "stai"],
          en: "Ana, don't worry: the station is close! (informal)",
          g: 0
        }
      ],
      pratica: {
        title: "Dove sei adesso?",
        setting: "Saturday 15 June, the evening of Giulia's party. Tom comes by bus on his own for the first time, gets off in Piazza della Pace and is not sure he remembers the way, so he phones Giulia and she guides him to her door.",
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
            ["La palestra è in via Mazzini.", true, "The gym is in via Mazzini.", "Al semaforo gira a destra in via Mazzini"],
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
            ["Qui è permesso fumare.", false, "Smoking is allowed here.", "VIETATO FUMARE"],
            ["Il lunedì è chiuso.", true, "It is closed on Mondays.", "CHIUSO IL LUNEDÌ"],
            ["Una volta al mese il museo civico è gratis.", true, "Once a month the Museo civico is free.", "GRATIS LA PRIMA DOMENICA DEL MESE"],
            ["Qui non c'è l'uscita.", false, "There is no exit here.", "USCITA"],
            ["Questa strada è a senso unico.", true, "This street is one-way.", "SENSO UNICO"],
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
          pairs: [["ENTRATA", "Entra da qui."], ["USCITA", "Esci da qui."], ["VIETATO FUMARE", "Qui non puoi fumare."], ["CHIUSO", "Oggi non puoi entrare."], ["GRATIS", "Non devi pagare."]]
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
    },
    {
      id: "a1-13",
      title: "Un biglietto per Firenze",
      subtitle: "Trains, tickets and timetables",
      goals: ["Buy a train ticket and ask for the time and the platform", "Read a departures board and a ticket", "Understand a station announcement", "Say how long a journey takes", "Ask a stranger for information with Sa ...?"],
      qlang: "it",
      fields: [
        { en: "transport", from: 0, to: 12 },
        { en: "at the station", from: 13, to: 25 },
        { en: "travel verbs and the verbs of the unit", from: 26, to: 34 }
      ],
      vocab: [
        ["il treno", "train", "Il treno per Roma è alle dieci.", "The train to Rome is at ten."],
        ["il viaggio", "trip, journey", "Il viaggio in pullman è lungo ma tranquillo.", "The coach journey is long but quiet."],
        ["la macchina", "car", "Paola va al lavoro in macchina.", "Paola goes to work by car."],
        ["la nave", "ship", "A Napoli prendo la nave per Capri.", "In Naples I take the ship to Capri."],
        ["la metropolitana", "underground", "A Milano prendo spesso la metropolitana.", "In Milan I often take the underground."],
        ["il tram", "tram", "Il tram si ferma davanti alla stazione.", "The tram stops in front of the station."],
        ["l'aereo", "aeroplane", "Roberto arriva da Londra in aereo.", "Roberto arrives from London by plane."],
        ["la bicicletta", "bicycle", "Chiara va al lavoro in bicicletta.", "Chiara goes to work by bicycle."],
        ["il motorino", "moped", "Mio cugino va a scuola in motorino.", "My cousin goes to school by moped."],
        ["l'aeroporto", "airport", "L'aeroporto è lontano dal centro.", "The airport is far from the centre."],
        ["il taxi", "taxi", "Di notte prendo un taxi.", "At night I take a taxi."],
        ["il pullman", "coach", "Il pullman per Firenze costa otto euro.", "The coach to Florence costs eight euros."],
        ["la moto", "motorbike", "Roberto ha una moto nuova.", "Roberto has a new motorbike."],
        ["il biglietto", "ticket", "Ho il biglietto per il treno delle otto.", "I have the ticket for the eight o'clock train."],
        ["l'ufficio informazioni", "information office", "L'ufficio informazioni è accanto alla biglietteria.", "The information office is next to the ticket office."],
        ["la biglietteria", "ticket office", "La biglietteria apre alle sei.", "The ticket office opens at six."],
        ["l'orario", "timetable; opening hours", "Guardo l'orario dei treni.", "I look at the train timetable."],
        ["intero", "full-price, of a ticket", "Il biglietto intero costa nove euro.", "The full-price ticket costs nine euros."],
        ["ridotto", "reduced, of a ticket", "I bambini hanno il biglietto ridotto.", "Children have a reduced ticket."],
        ["l'adulto", "adult", "Due adulti e un bambino, per favore.", "Two adults and a child, please."],
        ["la carrozza", "coach (of a train)", "La nostra carrozza è l'ultima.", "Our coach is the last one."],
        ["il binario", "platform", "Il treno per Ravenna parte dal binario tre.", "The train to Ravenna leaves from platform three."],
        ["la partenza", "departure", "La partenza è alle otto e dieci.", "Departure is at ten past eight."],
        ["l'arrivo", "arrival", "L'arrivo a Roma è alle undici.", "Arrival in Rome is at eleven."],
        ["il ritardo", "delay", "Il treno da Milano è in ritardo.", "The train from Milan is late."],
        ["il posto", "seat", "Il mio posto è accanto al tuo.", "My seat is next to yours."],
        ["partire", "to leave, to depart", "Il pullman parte alle sette.", "The coach leaves at seven."],
        ["arrivare", "to arrive", "Il pullman arriva a Firenze alle dieci.", "The coach arrives in Florence at ten."],
        ["dire", "to say, tell", "Scusa, che cosa dici? Non capisco.", "Sorry, what are you saying? I don't understand."],
        ["sapere", "to know", "Sara sa nuotare molto bene.", "Sara can swim very well."],
        ["chiedere", "to ask", "Chiedo l'orario all'ufficio informazioni.", "I ask for the timetable at the information office."],
        ["scendere", "to get off", "Emma scende dall'autobus in piazza.", "Emma gets off the bus in the square."],
        ["salire", "to get on", "Saliamo sul treno al binario sette.", "We get on the train at platform seven."],
        ["timbrare", "to validate (a ticket)", "Sull'autobus devi timbrare il biglietto.", "On the bus you have to validate the ticket."],
        ["se", "if", "Se è tardi, torno a casa in taxi.", "If it's late, I go home by taxi."]
      ],
      grammar: [
        {
          h: "Preposition + article: al, dal, del, nel, sul",
          table: [
            ["a", "al, allo, all', alla", "ai, agli, alle"],
            ["da", "dal, dallo, dall', dalla", "dai, dagli, dalle"],
            ["di", "del, dello, dell', della", "dei, degli, delle"],
            ["in", "nel, nello, nell', nella", "nei, negli, nelle"],
            ["su", "sul, sullo, sull', sulla", "sui, sugli, sulle"]
          ],
          tcols: "iii",
          body: "The prepositions **a** (to, at), **da** (from), **di** (of), **in** (in) and **su** (on) join the definite article that follows them into one word: **da** + **il** gives **dal**, **su** + **il** gives **sul**. You already know the **a** row from Unit 11: **al bar**, **alla stazione**.\n\nThe ending is always the article you would use anyway: **il binario** gives **dal binario**, **lo zaino** gives **nello zaino**, **l'aeroporto** gives **all'aeroporto**, **le otto** gives **delle otto**. Notice that **in** becomes **ne-** and **di** becomes **de-**: **in** + **la** gives **nella**, **di** + **i** gives **dei**.\n\nThe prepositions **con**, **per** and **tra** stay separate: **con il treno**, **per la stazione**.\n\nMost countries take **in** with no article (**in Italia**, **in Spagna**), but a country with a plural name takes **in** + the article: **negli Stati Uniti**, **nei Paesi Bassi**. With a city you normally use **a** alone, with no article: **a Boston**, **a Firenze**.",
          examples: [
            ["Il treno per Firenze parte dal binario sette.", "The train to Florence leaves from platform seven."],
            ["Prendiamo il treno delle otto e dieci.", "We are taking the ten past eight train."],
            ["I biglietti sono nello zaino.", "The tickets are in the rucksack."],
            ["La sorella di Tom abita negli Stati Uniti, a Boston.", "Tom's sister lives in the United States, in Boston."]
          ]
        },
        {
          h: "Dire and sapere",
          table: [
            ["io", "dico", "so", "parto"],
            ["tu", "dici", "sai", "parti"],
            ["lui / lei / Lei", "dice", "sa", "parte"],
            ["noi", "diciamo", "sappiamo", "partiamo"],
            ["voi", "dite", "sapete", "partite"],
            ["loro", "dicono", "sanno", "partono"]
          ],
          tcols: "siii",
          verb: ["dire", "sapere", "partire"],
          body: "**Dire** (to say, to tell) and **sapere** (to know) are irregular verbs: their forms do not follow the regular pattern, so learn them from the table. **Dire** has **dic-** in every form except **voi dite**. The table also gives **partire** (to leave): it is a regular **-ire** verb, like **dormire** (**parto, parti, parte** ...), and you need it in section 3.\n\n**Sa ...?** and **Sai ...?** open a question to someone who may know the answer. Use **Sa ...?** with a person you call Lei: **Scusi, sa dov'è il binario 7?** is the polite way to ask a stranger. Use **Sai ...?** with a friend you call tu: **Sai dov'è la fermata?**\n\nIf you do not know, the answer is **Non lo so** (I don't know): learn it as a whole.\n\n**Sapere** + infinitive means knowing how to do something: **So cucinare** (I can cook).\n\nTo ask for a word in Italian, use **Come si dice ...?** (How do you say ...?): **Come si dice 'ticket' in italiano?**",
          examples: [
            ["Scusi, sa dov'è la biglietteria?", "Excuse me, do you know where the ticket office is?"],
            ["Non lo so, devo chiedere a Sara.", "I don't know, I have to ask Sara."],
            ["Che cosa dice il professore?", "What is the teacher saying?"],
            ["Pablo sa parlare spagnolo e inglese.", "Pablo can speak Spanish and English."]
          ]
        },
        {
          h: "Ci vuole, ci vogliono; da ... a; partire per",
          table: [
            ["ci vuole (+ singular)", "it takes", "Ci vuole un'ora."],
            ["ci vogliono (+ plural)", "it takes", "Ci vogliono trentotto minuti."],
            ["Quanto tempo ci vuole?", "How long does it take?", "Quanto tempo ci vuole in treno?"],
            ["da ... a ...", "from ... to ...", "da Bologna a Firenze"],
            ["partire per", "to leave for", "Parto per Firenze."],
            ["partire da", "to leave from", "Il treno parte dal binario 5."],
            ["arrivare a", "to arrive in, at", "Arriviamo a Firenze alle nove."],
            ["in treno, in autobus, a piedi", "by train, by bus, on foot", "Vado a Firenze in treno."]
          ],
          tcols: ["mei", "mei", "iei", "iei", "iei", "iei", "iei", "iei"],
          body: "**Ci vuole** and **ci vogliono** say how long something takes: **ci vuole** goes with a singular (**ci vuole un'ora**), **ci vogliono** with a plural (**ci vogliono due ore**). The question is **Quanto tempo ci vuole?** The same two forms also say what is needed: **Per il treno ci vuole il biglietto** (for the train you need a ticket), **Per due persone ci vogliono due biglietti** (for two people you need two tickets).\n\nFor a route, use **da** ... **a** ...: **da Bologna a Firenze**. You **partire per** a destination (**parto per Roma**) and **partire da** a place or a platform (**parte dal binario 3**). You **arrivare a** a city (**arrivo a Firenze**), **arrivare in** a country or a region (**arrivare in Toscana**), and **arrivare alla stazione**.\n\nFor means of transport, use **in** with no article: **in treno**, **in autobus**, **in macchina**. When you mean a particular one, use **con** + the article: **con il treno delle 8:10**, **con l'autobus 25**. On foot is **a piedi**.\n\n**Se** (if) is learned here as one fixed pattern, a chunk to learn whole: **Se è tardi, torno a casa in taxi.** (If it's late, I go home by taxi.)",
          examples: [
            ["Domani vado al lavoro in bicicletta, non a piedi.", "Tomorrow I'm going to work by bicycle, not on foot."],
            ["Da Bologna a Modena ci vogliono trenta minuti in treno.", "From Bologna to Modena it takes thirty minutes by train."],
            ["Il treno per Venezia parte dal binario otto.", "The train to Venice leaves from platform eight."],
            ["Quanto tempo ci vuole a piedi fino alla stazione?", "How long does it take to the station on foot?"]
          ]
        }
      ],
      phrases: [
        ["Un biglietto per Firenze, per favore.", "A ticket to Florence, please."],
        ["A che ora parte il prossimo treno?", "What time does the next train leave?"],
        ["Da quale binario parte il treno?", "Which platform does the train leave from?"],
        ["Quanto tempo ci vuole in pullman?", "How long does it take by coach?"],
        ["In metropolitana ci vogliono dieci minuti.", "By underground it takes ten minutes."],
        ["Il treno è in ritardo?", "Is the train late?"],
        ["Scusi, sa dov'è l'ufficio informazioni?", "Excuse me, do you know where the information office is?"],
        ["Devo timbrare il biglietto?", "Do I have to validate the ticket?"],
        ["A quale fermata devo scendere?", "Which stop do I have to get off at?"],
        ["Posso pagare con la carta di credito?", "Can I pay by credit card?"],
        ["Scusi, il posto è libero?", "Excuse me, is the seat free?"],
        ["Sali sul treno, è tardi!", "Get on the train, it's late!"],
        ["Domani prendo il treno delle otto.", "Tomorrow I'm taking the eight o'clock train."],
        ["Vado alla stazione in autobus.", "I'm going to the station by bus."],
        ["Dove posso comprare il biglietto dell'autobus?", "Where can I buy the bus ticket?"],
        ["A che ora arriva il treno a Ravenna?", "What time does the train arrive in Ravenna?"],
        ["Dobbiamo partire presto domani.", "We have to leave early tomorrow."],
        ["Voglio andare a Firenze sabato.", "I want to go to Florence on Saturday."],
        ["Sai a che ora parte il pullman?", "Do you know what time the coach leaves?"],
        ["A piedi ci vuole un quarto d'ora.", "On foot it takes a quarter of an hour."],
        ["Domani andiamo a Ravenna in treno.", "Tomorrow we're going to Ravenna by train."],
        ["Dove posso fare il biglietto?", "Where can I get a ticket?"],
        ["Mi sa dire a che ora parte il treno?", "Can you tell me what time the train leaves?"],
        ["Non lo so: chiedi all'ufficio informazioni.", "I don't know: ask at the information office."],
        ["Preferisco andare in bicicletta, non in macchina.", "I prefer to go by bike, not by car."]
      ],
      dialogue: {
        title: "Treno o pullman?",
        setting: "At the school café, Pablo asks Sara how best to get to Florence.",
        cast: { Pablo: "m", Sara: "f" },
        lines: [
          ["Pablo", "Ciao Sara! Sabato io e Ana partiamo per Firenze.", "Hi Sara! On Saturday Ana and I are leaving for Florence."],
          ["Sara", "Che bello! Andate in treno o in pullman?", "How lovely! Are you going by train or by coach?"],
          ["Pablo", "Non lo so. Sai quanto tempo ci vuole in treno?", "I don't know. Do you know how long it takes by train?"],
          ["Sara", "Sì, in treno ci vogliono trentotto minuti.", "Yes, by train it takes thirty-eight minutes."],
          ["Pablo", "E in pullman?", "And by coach?"],
          ["Sara", "In pullman ci vogliono due ore.", "By coach it takes two hours."],
          ["Pablo", "Due ore? Sono tante! E quanto costa il biglietto?", "Two hours? That's a lot! And how much is the ticket?"],
          ["Sara", "Il treno costa quindici euro, il pullman otto.", "The train costs 15 euros, the coach 8."],
          ["Pablo", "Va bene, prendiamo il treno. A che ora parte?", "All right, we'll take the train. What time does it leave?"],
          ["Sara", "C'è un treno alle otto e dieci.", "There's a train at ten past eight."],
          ["Pablo", "E la sera, per tornare?", "And in the evening, to come back?"],
          ["Sara", "C'è un treno alle diciannove e venti. Comprate i biglietti in stazione!", "There's a train at 19:20. Buy the tickets at the station!"]
        ],
        questions: [
          { q: "Quando partono Pablo e Ana?", options: ["Domani", "Sabato", "Stasera"], a: 1, en: "When are Pablo and Ana leaving?" },
          { q: "Dove vanno Pablo e Ana?", options: ["A Firenze", "A Modena", "A Ravenna"], a: 0, en: "Where are Pablo and Ana going?" },
          {
            q: "Quanto tempo ci vuole in treno?",
            options: ["Due ore", "Trenta minuti", "Trentotto minuti"],
            a: 2,
            evidence: "in treno ci vogliono trentotto minuti",
            why: { "Due ore": "Two hours is the time by coach, not by train.", "Trenta minuti": "Sara says thirty-eight minutes, not thirty." },
            en: "How long does it take by train?"
          },
          {
            q: "Quanto tempo ci vuole in pullman?",
            options: ["Trentotto minuti", "Un'ora", "Due ore"],
            a: 2,
            evidence: "In pullman ci vogliono due ore.",
            why: { "Trentotto minuti": "Thirty-eight minutes is the time by train, not by coach.", "Un'ora": "Sara says two hours, not one hour." },
            en: "How long does it take by coach?"
          },
          { q: "Quanto costa il biglietto del treno?", options: ["8 euro", "15 euro", "9 euro"], a: 1, en: "How much is the train ticket?" },
          { q: "Quanto costa il biglietto del pullman?", options: ["15 euro", "9 euro", "8 euro"], a: 2, en: "How much is the coach ticket?" }
        ],
        order: [[2, 7]]
      },
      drills: [
        { q: "Stasera vado ___ cinema.", a: "al", options: ["alla", "allo", "al"], en: "Tonight I'm going to the cinema.", g: 0 },
        { q: "Torno ___ ufficio alle sei.", a: "dall'", options: ["dall'", "dallo", "dal"], en: "I get back from the office at six.", g: 0 },
        { q: "Il libro ___ studente è sul tavolo.", a: "dello", options: ["dell'", "dello", "del"], en: "The student's book is on the table.", g: 0 },
        { q: "I libri ___ studenti sono qui.", a: "degli", options: ["delle", "degli", "dei"], en: "The students' books are here.", g: 0 },
        {
          q: "Emma scende ___ macchina davanti alla scuola.",
          a: "dalla",
          options: ["della", "dalla", "dal"],
          en: "Emma gets out of the car in front of the school.",
          g: 0
        },
        { q: "Il passaporto è ___ zaino.", a: "nello", options: ["nella", "nel", "nello"], en: "The passport is in the rucksack.", g: 0 },
        { q: "Saliamo ___ pullman delle nove.", a: "sul", options: ["sulla", "sul", "sullo"], en: "We get on the nine o'clock coach.", g: 0 },
        { q: "Prendo il pullman ___ sette.", a: "delle", options: ["delle", "degli", "della"], en: "I'm taking the seven o'clock coach.", g: 0 },
        { q: "Il numero di telefono è ___ agenda.", a: "nell'", options: ["nell'", "nella", "nel"], en: "The phone number is in the diary.", g: 0 },
        { q: "Roberto va ___ aeroporto in macchina.", a: "all'", options: ["al", "all'", "alla"], en: "Roberto goes to the airport by car.", g: 0 },
        { q: "Il gatto dorme ___ macchina.", a: "sulla", options: ["sulle", "sul", "sulla"], en: "The cat is sleeping on the car.", g: 0 },
        { q: "Il ritardo ___ treno è di dieci minuti.", a: "del", options: ["dello", "della", "del"], en: "The train's delay is ten minutes.", g: 0 },
        { q: "Mia zia abita ___ Stati Uniti.", a: "negli", options: ["nelle", "nei", "negli"], en: "My aunt lives in the United States.", g: 0 },
        { q: "Il professore parla ___ studenti.", a: "agli", options: ["ai", "alle", "agli"], en: "The teacher talks to the students.", g: 0 },
        { q: "Scendo ___ tram davanti al museo.", a: "dal", options: ["dalla", "dallo", "dal"], en: "I get off the tram in front of the museum.", g: 0 },
        {
          q: "Scusi, ___ a che ora parte il treno per Modena?",
          a: "sa",
          options: ["sapete", "sai", "sa"],
          en: "Excuse me, do you know what time the train to Modena leaves? (formal)",
          g: 1,
          base: "sapere",
          typed: true
        },
        {
          q: "Marco, ___ dov'è la fermata dell'autobus?",
          a: "sai",
          options: ["sa", "sai", "so"],
          en: "Marco, do you know where the bus stop is? (informal)",
          g: 1,
          base: "sapere",
          typed: true
        },
        { q: "Io non ___ nuotare.", a: "so", options: ["sa", "sai", "so"], en: "I can't swim.", g: 1, base: "sapere", typed: true },
        {
          q: "Noi non ___ dov'è il binario tre.",
          a: "sappiamo",
          options: ["sappiamo", "sapete", "sanno"],
          en: "We don't know where platform three is.",
          g: 1,
          base: "sapere",
          typed: true
        },
        {
          q: "I miei genitori non ___ parlare inglese.",
          a: "sanno",
          options: ["sapete", "sa", "sanno"],
          en: "My parents can't speak English.",
          g: 1,
          base: "sapere",
          typed: true
        },
        { q: "Giulia ___ cucinare molto bene.", a: "sa", options: ["sai", "sanno", "sa"], en: "Giulia can cook very well.", g: 1, base: "sapere", typed: true },
        { q: "Io ___ sempre grazie.", a: "dico", options: ["dico", "dici", "dice"], en: "I always say thank you.", g: 1, base: "dire", typed: true },
        {
          q: "Tu che cosa ___, Marco? Treno o pullman?",
          a: "dici",
          options: ["dite", "dici", "dice"],
          en: "What do you say, Marco? Train or coach? (informal)",
          g: 1,
          base: "dire",
          typed: true
        },
        {
          q: "Il professore ___ sempre buongiorno agli studenti.",
          a: "dice",
          options: ["dice", "dicono", "dici"],
          en: "The teacher always says good morning to the students.",
          g: 1,
          base: "dire",
          typed: true
        },
        {
          q: "Noi ___ sempre buongiorno al barista.",
          a: "diciamo",
          options: ["dicono", "dite", "diciamo"],
          en: "We always say good morning to the barista.",
          g: 1,
          base: "dire",
          typed: true
        },
        {
          q: "Ragazzi, che cosa ___? Andiamo in treno?",
          a: "dite",
          options: ["dici", "dicono", "dite"],
          en: "Guys, what do you (plural) say? Shall we go by train?",
          g: 1,
          base: "dire",
          typed: true
        },
        {
          q: "Gli italiani ___ 'ciao' agli amici.",
          a: "dicono",
          options: ["diciamo", "dite", "dicono"],
          en: "Italians say 'ciao' to their friends.",
          g: 1,
          base: "dire",
          typed: true
        },
        {
          q: "Scusi, che cosa ___? Non capisco.",
          a: "dice",
          options: ["dite", "dice", "dici"],
          en: "Excuse me, what are you saying? I don't understand. (formal)",
          g: 1,
          base: "dire",
          typed: true
        },
        {
          q: "Ana, ___ a che ora apre la biglietteria?",
          a: "sai",
          options: ["sai", "sapete", "sa"],
          en: "Ana, do you know what time the ticket office opens? (informal)",
          g: 1,
          base: "sapere",
          typed: true
        },
        {
          q: "Professore, ___ quanto costa il biglietto per Ravenna?",
          a: "sa",
          options: ["so", "sa", "sai"],
          en: "Professor, do you know how much the ticket to Ravenna costs? (formal)",
          g: 1,
          base: "sapere",
          typed: true
        },
        {
          q: "Da casa mia all'università ci ___ venti minuti.",
          a: "vogliono",
          options: ["vogliono", "vuole", "vuoi"],
          en: "From my house to the university it takes twenty minutes.",
          g: 2
        },
        { q: "In aereo ci ___ un'ora.", a: "vuole", options: ["vuole", "vogliono", "vuoi"], en: "By plane it takes an hour.", g: 2 },
        {
          q: "Dalla stazione al museo ci ___ cinque minuti a piedi.",
          a: "vogliono",
          options: ["vuoi", "vuole", "vogliono"],
          en: "From the station to the museum it takes five minutes on foot.",
          g: 2
        },
        { q: "In motorino ci ___ un quarto d'ora.", a: "vuole", options: ["vuoi", "vogliono", "vuole"], en: "By moped it takes a quarter of an hour.", g: 2 },
        { q: "Domani Paola parte ___ Roma.", a: "per", options: ["in", "a", "per"], en: "Tomorrow Paola leaves for Rome.", g: 2 },
        {
          q: "Il pullman per Ravenna parte ___ stazione alle sette.",
          a: "dalla",
          options: ["della", "sulla", "dalla"],
          en: "The coach to Ravenna leaves from the station at seven.",
          g: 2
        },
        { q: "Da Roma ___ Napoli ci vogliono due ore in treno.", a: "a", options: ["a", "in", "per"], en: "From Rome to Naples it takes two hours by train.", g: 2 },
        {
          q: "___ Milano a Venezia ci vogliono tre ore in macchina.",
          a: "Da",
          options: ["In", "Per", "Da"],
          en: "From Milan to Venice it takes three hours by car.",
          g: 2
        },
        { q: "Vado al lavoro ___ metropolitana.", a: "in", options: ["a", "con", "in"], en: "I go to work by underground.", g: 2 },
        { q: "Mia madre va in centro ___ piedi.", a: "a", options: ["con", "in", "a"], en: "My mother goes into town on foot.", g: 2 },
        { q: "Paola arriva ___ Venezia alle dieci.", a: "a", options: ["per", "in", "a"], en: "Paola arrives in Venice at ten.", g: 2 },
        { q: "Silvia arriva ___ Italia domani.", a: "in", options: ["per", "in", "a"], en: "Silvia arrives in Italy tomorrow.", g: 2 },
        {
          q: "Quanto tempo ci ___ da qui all'aeroporto?",
          a: "vuole",
          options: ["vogliono", "vuole", "vuoi"],
          en: "How long does it take from here to the airport?",
          g: 2
        },
        { q: "Per arrivare al mare ci ___ due ore.", a: "vogliono", options: ["vogliono", "vuole", "vuoi"], en: "To get to the sea it takes two hours.", g: 2 },
        { q: "Vado a Firenze ___ il treno delle nove.", a: "con", options: ["a", "con", "in"], en: "I'm going to Florence on the nine o'clock train.", g: 2 },
        { q: "Partite ___ Capri domani?", a: "per", options: ["in", "a", "per"], en: "Are you (plural) leaving for Capri tomorrow?", g: 2 },
        { q: "Ecco i biglietti ___ bambini.", a: "dei", options: ["del", "degli", "dei"], en: "Here are the children's tickets.", g: 0 },
        { q: "Scendo ___ prossima fermata.", a: "alla", options: ["al", "alle", "alla"], en: "I'm getting off at the next stop.", g: 0 },
        { q: "È vietato fumare ___ treni.", a: "sui", options: ["sul", "sugli", "sui"], en: "Smoking is forbidden on trains.", g: 0 },
        { q: "La stazione è ___ centro della città.", a: "nel", options: ["nei", "nel", "nello"], en: "The station is in the centre of the city.", g: 0 },
        {
          q: "Chiara e Alessandro vanno ___ Paesi Bassi in aereo.",
          a: "nei",
          options: ["a", "nel", "nei"],
          en: "Chiara and Alessandro are going to the Netherlands by plane.",
          g: 0
        },
        { q: "Ci sono molti treni ___ Stati Uniti?", a: "negli", options: ["nello", "in", "negli"], en: "Are there many trains in the United States?", g: 0 },
        {
          q: "A Natale Tom torna ___ Stati Uniti, a Boston.",
          a: "negli",
          options: ["in", "agli", "negli"],
          en: "At Christmas Tom goes back to the United States, to Boston.",
          g: 0
        },
        { q: "Che lingua parlano ___ Paesi Bassi?", a: "nei", options: ["negli", "nei", "in"], en: "What language do they speak in the Netherlands?", g: 0 },
        {
          q: "Matteo è italiano, ma studia ___ Stati Uniti.",
          a: "negli",
          options: ["in", "nelle", "negli"],
          en: "Matteo is Italian, but he studies in the United States.",
          g: 0
        },
        {
          q: "I miei nonni abitano ___ Paesi Bassi, in una piccola città.",
          a: "nei",
          options: ["nelle", "in", "nei"],
          en: "My grandparents live in the Netherlands, in a small town.",
          g: 0
        },
        { q: "Sara va all'ospedale ___ autobus.", a: "in", options: ["da", "a", "in"], en: "Sara goes to the hospital by bus.", g: 2 },
        {
          q: "Paola torna a Napoli ___ pullman delle sette.",
          a: "con il",
          options: ["in", "al", "con il"],
          en: "Paola goes back to Naples on the seven o'clock coach.",
          g: 2
        },
        { q: "La stazione è vicina: andiamo ___ piedi.", a: "a", options: ["per", "con", "a"], en: "The station is near: we're going on foot.", g: 2 },
        {
          q: "Marco va all'università ___ tram numero sei.",
          a: "con il",
          options: ["in", "da", "con il"],
          en: "Marco goes to the university on the number six tram.",
          g: 2
        },
        {
          q: "Sabato io ___ presto: il treno è alle otto e dieci.",
          a: "parto",
          options: ["parti", "parto", "parte"],
          en: "On Saturday I'm leaving early: the train is at ten past eight.",
          g: 1,
          base: "partire",
          typed: true
        },
        {
          q: "Pablo e Ana ___ per Firenze sabato mattina.",
          a: "partono",
          options: ["parte", "partiamo", "partono"],
          en: "Pablo and Ana are leaving for Florence on Saturday morning.",
          g: 1,
          base: "partire",
          typed: true
        },
        {
          q: "Ragazzi, a che ora ___ domani?",
          a: "partite",
          options: ["parti", "partono", "partite"],
          en: "Guys, what time are you (plural) leaving tomorrow?",
          g: 1,
          base: "partire",
          typed: true
        }
      ],
      pratica: {
        title: "Alla biglietteria",
        setting: "At the ticket office of Bologna Centrale, Pablo buys return tickets to Florence for himself and his sister.",
        cast: { Bigliettaio: "m", Pablo: "m" },
        learner: "Pablo",
        lines: [
          ["Pablo", "Buongiorno. Sabato vado a Firenze con mia sorella: vorrei due biglietti.", "Good morning. On Saturday I'm going to Florence with my sister: I'd like two tickets."],
          ["Bigliettaio", "Andata o andata e ritorno?", "Single or return?"],
          ["Pablo", "Andata e ritorno: torniamo a Bologna sabato sera, con il treno delle diciannove e venti.", "Return: we're coming back to Bologna on Saturday evening, on the 19:20 train."],
          ["Bigliettaio", "Bene. E a che ora vuole partire sabato mattina?", "Fine. And what time do you want to leave on Saturday morning?"],
          ["Pablo", "Con il treno delle otto e dieci. Quanto costa in seconda classe?", "On the 8:10 train. How much is it in second class?"],
          ["Bigliettaio", "Quindici euro a persona l'andata e quindici il ritorno.", "Fifteen euros per person for the outward journey and fifteen for the return journey."],
          ["Pablo", "E da quale binario parte? Quanto tempo ci vuole?", "And which platform does it leave from? How long does it take?"],
          [
            "Bigliettaio",
            "Dal binario cinque. Arriva a Firenze alle otto e quarantotto: ci vogliono trentotto minuti. Per due persone, il totale è sessanta euro.",
            "From platform five. It arrives in Florence at eight forty-eight: it takes thirty-eight minutes. For two people, the total is sixty euros."
          ],
          ["Pablo", "Pago in contanti: ecco sessanta euro. Grazie e arrivederci!", "I'm paying cash: here are 60 euros. Thank you and goodbye!"]
        ],
        phrases: [
          ["Asking for a ticket to a place", "Vorrei un biglietto per Ravenna.", "I'd like a ticket to Ravenna."],
          ["Single or return", "Andata e ritorno per Modena, per favore.", "A return to Modena, please."],
          ["Asking when the next train leaves", "Quando parte il prossimo treno per Venezia?", "When does the next train to Venice leave?"],
          ["Asking which platform", "Da quale binario parte il treno per Rimini?", "Which platform does the train to Rimini leave from?"],
          ["Asking how long it takes", "Quanto tempo ci vuole per arrivare a Firenze?", "How long does it take to get to Florence?"],
          ["Asking whether you have to change", "Per Ravenna devo prendere un altro treno?", "For Ravenna, do I have to take another train?"],
          ["Asking the price", "Quanto costa un biglietto per Modena?", "How much is a ticket to Modena?"],
          ["Asking another traveller", "Scusi, sa a che ora arriva il treno?", "Excuse me, do you know what time the train arrives?"]
        ],
        tf: [
          ["Pablo va a Firenze con sua sorella.", true, "Pablo is going to Florence with his sister.", 0],
          ["Pablo vuole tre biglietti.", false, "Pablo wants three tickets.", 0],
          ["Pablo e sua sorella tornano a Bologna domenica.", false, "Pablo and his sister come back to Bologna on Sunday.", 2],
          ["Pablo e sua sorella tornano con il treno delle 19:20.", true, "Pablo and his sister come back on the 19:20 train.", 2],
          ["Pablo vuole partire con il treno delle 8:10.", true, "Pablo wants to leave on the 8:10 train.", 4],
          ["Pablo chiede il prezzo in prima classe.", false, "Pablo asks the price in first class.", 4],
          ["Il treno parte dal binario 8.", false, "The train leaves from platform 8.", 7],
          ["Il totale è 30 euro.", false, "The total is 30 euros.", 7]
        ],
        order: [[0, 4]]
      },
      realia: [
        {
          type: "table",
          title: "Partenze",
          head: ["Ora", "Destinazione", "Treno", "Binario", "Minuti di ritardo"],
          rows: [
            ["7:52", "Milano Centrale", "FR", "6", "0"],
            ["8:05", "Rimini", "REG", "2", "5"],
            ["8:10", "Firenze", "FR", "5", "0"],
            ["8:22", "Venezia", "FR", "8", "10"],
            ["8:36", "Ravenna", "REG", "3", "0"],
            ["8:50", "Modena", "REG", "4", "0"]
          ],
          en: "Departures\nTime | Destination | Train | Platform | Minutes late\n7:52 | Milano Centrale | High-speed | 6 | 0\n8:05 | Rimini | Regional | 2 | 5\n8:10 | Florence | High-speed | 5 | 0\n8:22 | Venice | High-speed | 8 | 10\n8:36 | Ravenna | Regional | 3 | 0\n8:50 | Modena | Regional | 4 | 0",
          tf: [
            ["Il treno per Milano Centrale parte alle 7:52.", true, "The train to Milano Centrale leaves at 7:52.", "7:52 Milano Centrale FR 6 0"],
            ["Il treno per Milano Centrale parte dal binario 2.", false, "The train to Milano Centrale leaves from platform 2.", "7:52 Milano Centrale FR 6 0"],
            ["Il treno per Rimini ha cinque minuti di ritardo.", true, "The train to Rimini is five minutes late.", "8:05 Rimini REG 2 5"],
            ["Il treno per Rimini parte alle 8:50.", false, "The train to Rimini leaves at 8:50.", "8:05 Rimini REG 2 5"],
            ["Il treno per Firenze è in ritardo.", false, "The train to Florence is late.", "8:10 Firenze FR 5 0"],
            ["Il treno delle 8:22 va a Venezia.", true, "The 8:22 train goes to Venice.", "8:22 Venezia FR 8 10"],
            ["Il treno per Venezia parte dal binario 6.", false, "The train to Venice leaves from platform 6.", "8:22 Venezia FR 8 10"],
            ["Il treno per Ravenna è in ritardo.", false, "The train to Ravenna is late.", "8:36 Ravenna REG 3 0"]
          ]
        },
        {
          type: "ticket",
          title: "Biglietto",
          rows: [["Da", "Bologna Centrale"], ["A", "Firenze"], ["Giorno", "06/07"], ["Partenza", "8:10"], ["Arrivo", "8:48"], ["Classe", "Seconda"], ["Carrozza e posto", "4, 12A"], ["Prezzo", "15,00 euro"]],
          en: "Ticket\nFrom: Bologna Centrale\nTo: Florence\nDay: 06/07\nDeparture: 8:10\nArrival: 8:48\nClass: Second\nCoach and seat: 4, 12A\nPrice: 15.00 euros",
          tf: [
            ["Il treno parte da Bologna Centrale.", true, "The train leaves from Bologna Centrale.", "Da Bologna Centrale"],
            ["Il treno parte da Firenze.", false, "The train leaves from Florence.", "Da Bologna Centrale"],
            ["Il biglietto è per Venezia.", false, "The ticket is for Venice.", "A Firenze"],
            ["Il biglietto è per il giorno 06/07.", true, "The ticket is for 06/07.", "Giorno 06/07"],
            ["Il treno parte alle 8:10.", true, "The train leaves at 8:10.", "Partenza 8:10"],
            ["Il treno parte alle 8:48.", false, "The train leaves at 8:48.", "Partenza 8:10"],
            ["Il treno arriva a Firenze alle 9:48.", false, "The train arrives in Florence at 9:48.", "Arrivo 8:48"],
            ["Il biglietto è di prima classe.", false, "The ticket is first class.", "Classe Seconda"]
          ]
        }
      ],
      listen: [
        {
          kind: "announcement",
          voice: "f",
          title: "Il treno per Firenze",
          text: "Signore e signori, buongiorno. Il treno per Firenze delle otto e dieci oggi non parte dal binario cinque. Il treno parte dal binario sette. Il treno delle otto e dieci per Firenze è al binario sette, non al binario cinque. Grazie.",
          en: "Ladies and gentlemen, good morning. The ten past eight train to Florence is not leaving from platform five today. The train leaves from platform seven. The ten past eight train to Florence is at platform seven, not at platform five. Thank you.",
          questions: [
            { q: "Per dove parte il treno?", options: ["Per Modena", "Per Firenze", "Per Venezia"], a: 1, en: "Where is the train going?" },
            { q: "A che ora parte il treno?", options: ["Alle sette e dieci", "Alle otto e dieci", "Alle otto"], a: 1, en: "What time does the train leave?" },
            {
              q: "Da quale binario parte oggi il treno?",
              options: ["Dal binario sette", "Dal binario otto", "Dal binario cinque"],
              a: 0,
              en: "Which platform is the train leaving from today?"
            }
          ],
          tf: [
            ["Il treno va a Firenze.", true, "The train is going to Florence.", "Il treno per Firenze"],
            ["Il treno va a Venezia.", false, "The train is going to Venice.", "Il treno per Firenze"],
            ["Il treno parte alle otto e dieci.", true, "The train leaves at ten past eight.", "delle otto e dieci"],
            ["Il treno parte alle sette e dieci.", false, "The train leaves at ten past seven.", "delle otto e dieci"],
            ["Oggi il treno parte dal binario sette.", true, "Today the train leaves from platform seven.", "Il treno parte dal binario sette."],
            ["Oggi il treno parte dal binario cinque.", false, "Today the train leaves from platform five.", "oggi non parte dal binario cinque"],
            ["Il treno è al binario otto.", false, "The train is at platform eight.", "è al binario sette"]
          ]
        },
        {
          kind: "announcement",
          voice: "m",
          title: "Il treno da Modena",
          text: "Signore e signori, buonasera. Il treno da Modena delle diciotto e quindici arriva con dieci minuti di ritardo, alle diciotto e venticinque. Il treno arriva al binario quattro. Scusate il ritardo.",
          en: "Ladies and gentlemen, good evening. The eighteen fifteen train from Modena is arriving ten minutes late, at eighteen twenty-five. The train arrives at platform four. Sorry for the delay.",
          questions: [
            { q: "Da dove arriva il treno?", options: ["Da Modena", "Da Firenze", "Da Ravenna"], a: 0, en: "Where is the train coming from?" },
            { q: "Quanti minuti di ritardo ha il treno?", options: ["Cinque", "Dieci", "Quindici"], a: 1, en: "How many minutes late is the train?" },
            {
              q: "A che ora arriva il treno?",
              options: ["Alle diciotto e dieci", "Alle diciotto e venticinque", "Alle diciotto e quindici"],
              a: 1,
              en: "What time does the train arrive?"
            }
          ],
          tf: [
            ["Il treno arriva da Modena.", true, "The train is coming from Modena.", "Il treno da Modena"],
            ["Il treno arriva da Firenze.", false, "The train is coming from Florence.", "Il treno da Modena"],
            ["Il treno è in ritardo.", true, "The train is late.", "arriva con dieci minuti di ritardo"],
            ["Il treno ha cinque minuti di ritardo.", false, "The train is five minutes late.", "arriva con dieci minuti di ritardo"],
            ["Il treno arriva alle diciotto e venticinque.", true, "The train arrives at eighteen twenty-five.", "alle diciotto e venticinque"],
            ["Il treno arriva alle diciotto e quindici.", false, "The train arrives at eighteen fifteen.", "di ritardo, alle diciotto e venticinque"],
            ["Il treno arriva al binario quattro.", true, "The train arrives at platform four.", "Il treno arriva al binario quattro."],
            ["Il treno arriva al binario cinque.", false, "The train arrives at platform five.", "Il treno arriva al binario quattro."]
          ]
        }
      ],
      reading: {
        title: "In treno a Ravenna",
        text: "Ciao, ragazzi!\n\nVenerdì andiamo a Ravenna in treno. Ci vediamo alle 8:15 alla stazione, davanti alla biglietteria. Il treno parte alle 8:36 dal binario 3 e arriva a Ravenna alle 9:50: ci vuole un'ora e un quarto.\n\nIl biglietto costa 9 euro. Dovete comprare il biglietto prima e portare una bottiglia d'acqua. Per tornare, prendiamo il treno delle 18:05.\n\nSe avete domande, scrivete a me o alla segreteria.\n\nA presto!\nPaolo Bianchi",
        en: "Hi, everyone!\n\nOn Friday we are going to Ravenna by train. We'll meet at 8:15 at the station, in front of the ticket office. The train leaves at 8:36 from platform 3 and arrives in Ravenna at 9:50: it takes an hour and a quarter.\n\nThe ticket costs 9 euros. You have to buy the ticket beforehand and bring a bottle of water. To come back, we are taking the 18:05 train.\n\nIf you have any questions, write to me or to the school office.\n\nSee you soon!\nPaolo Bianchi",
        questions: [
          { q: "Quando vanno a Ravenna i ragazzi?", options: ["Sabato", "Venerdì", "Stasera"], a: 1, en: "When are the young people going to Ravenna?" },
          { q: "Come vanno a Ravenna?", options: ["In treno", "In pullman", "In macchina"], a: 0, en: "How are they going to Ravenna?" },
          { q: "A che ora si vedono alla stazione?", options: ["Alle 8:15", "Alle 8:36", "Alle 9:50"], a: 0, en: "What time do they meet at the station?" },
          { q: "Dove si vedono?", options: ["Davanti alla biglietteria", "Al bar della stazione", "Al binario 3"], a: 0, en: "Where do they meet?" },
          { q: "Da quale binario parte il treno?", options: ["Dal binario 3", "Dal binario 4", "Dal binario 5"], a: 0, en: "Which platform does the train leave from?" },
          {
            q: "Quanto tempo ci vuole per arrivare a Ravenna?",
            options: ["Quaranta minuti", "Due ore", "Un'ora e un quarto"],
            a: 2,
            en: "How long does it take to get to Ravenna?"
          }
        ],
        tf: [
          ["I ragazzi vanno a Ravenna venerdì.", true, "The young people are going to Ravenna on Friday.", "Venerdì andiamo a Ravenna in treno"],
          ["I ragazzi vanno a Ravenna in pullman.", false, "The young people are going to Ravenna by coach.", "andiamo a Ravenna in treno"],
          ["L'appuntamento è davanti alla biglietteria.", true, "The meeting point is in front of the ticket office.", "davanti alla biglietteria"],
          ["L'appuntamento è alle 8:36.", false, "The meeting is at 8:36.", "Ci vediamo alle 8:15"],
          ["Il treno parte dal binario 3.", true, "The train leaves from platform 3.", "dal binario 3"],
          ["Il treno arriva a Ravenna alle 9:15.", false, "The train arrives in Ravenna at 9:15.", "arriva a Ravenna alle 9:50"],
          ["Per arrivare a Ravenna ci vogliono due ore.", false, "It takes two hours to get to Ravenna.", "ci vuole un'ora e un quarto"],
          ["Il treno parte alle 8:15.", false, "The train leaves at 8:15.", "Il treno parte alle 8:36"]
        ]
      },
      writing2: {
        kind: "request",
        prompt: "Write an e-mail to a coach or railway company (15-30 words): you want to travel from one city to another on a given day. Ask the departure times and the price of a return ticket.",
        words: [15, 30],
        model: "Buongiorno, sabato vorrei andare in treno da Bologna a Ferrara e tornare a Bologna la sera. A che ora partono i treni? Quanto costano i biglietti? Grazie, Emma Walker"
      },
      speaking: {
        prompt: "You are at a ticket office. Say where you want to go, when, and what kind of ticket you want; then ask three things.",
        points: ["where you want to go", "when you want to leave", "what kind of ticket you want", "three questions: the price, the platform and how long it takes"],
        model: "Buongiorno. Domani mattina vorrei andare a Venezia, con il treno delle nove. Vorrei un biglietto intero di andata e ritorno, in seconda classe. Quanto costa? Da quale binario parte il treno per Venezia? E quanto tempo ci vuole per arrivare? Grazie."
      },
      roleplay: {
        scenario: "You are at a small station and your train is not on the board. Ask the employee whether it is late, which platform it leaves from and how long the journey takes.",
        role: "an employee at a small railway station",
        starter: "Buonasera. Prego, mi dica."
      },
      culture: "On city buses you normally buy your ticket before boarding, at a tabaccheria (tobacconist's), a newsstand or a machine, and stamp it in the machine on board. Travelling with an unstamped ticket can earn you a fine.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["A che ora parte il treno per Modena?", "Alle otto e cinquanta."],
            ["Da quale binario parte?", "Dal binario quattro."],
            ["Quanto costa il biglietto?", "Dieci euro."],
            ["Quanto tempo ci vuole?", "Ci vogliono trenta minuti."],
            ["Il treno è in ritardo?", "Sì, di cinque minuti."]
          ]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Scusi, sa dov'è", "l'ufficio informazioni?"], ["Non lo", "so."], ["Vado in centro", "a piedi."], ["Sul tram devo", "timbrare il biglietto."], ["Il treno per Venezia parte", "dal binario otto."]]
        },
        {
          t: "sort",
          ask: "Ci vuole or ci vogliono?",
          bins: ["ci vuole", "ci vogliono"],
          items: [["un'ora", 0], ["due ore", 1], ["dieci minuti", 1], ["un quarto d'ora", 0], ["un giorno", 0], ["tre giorni", 1], ["una settimana", 0], ["venti minuti", 1]]
        },
        {
          t: "sort",
          ask: "Is the speaker using tu or Lei?",
          bins: ["tu", "Lei"],
          items: [
            ["Sai dov'è la stazione?", 0],
            ["Scusi, sa a che ora parte il pullman?", 1],
            ["Che cosa dici?", 0],
            ["Che cosa dice, signora?", 1],
            ["A che ora parti?", 0],
            ["Signora, vuole un biglietto intero?", 1],
            ["Prendi il treno o il pullman?", 0],
            ["Da quale binario parte, signor Rossi?", 1]
          ]
        },
        {
          t: "passage",
          title: "Emma va a Venezia",
          text: "Sabato Emma parte ___ Venezia. Va alla stazione ___ autobus e compra il biglietto ___ biglietteria. Il treno parte ___ binario otto alle 8:22. Da Bologna a Venezia ci ___ due ore.",
          gaps: [
            { a: "per", options: ["per", "a", "in"] },
            { a: "in", options: ["in", "con", "a"] },
            { a: "alla", options: ["alla", "al", "dalla"] },
            { a: "dal", options: ["dal", "del", "nel"] },
            { a: "vogliono", options: ["vogliono", "vuole", "vuoi"] }
          ],
          en: "On Saturday Emma leaves for Venice. She goes to the station by bus and buys the ticket at the ticket office. The train leaves from platform eight at 8:22. From Bologna to Venice it takes two hours."
        },
        {
          t: "transform",
          how: "formal",
          from: "Sai dov'è la biglietteria?",
          a: "Sa dov'è la biglietteria?",
          also: ["Lei sa dov'è la biglietteria?"],
          en: "Do you know where the ticket office is? (formal)"
        },
        {
          t: "transform",
          how: "plural",
          from: "Sai come si dice 'binario' in inglese?",
          a: "Sapete come si dice 'binario' in inglese?",
          also: ["Voi sapete come si dice 'binario' in inglese?"],
          en: "Do you (plural) know how to say 'binario' in English?"
        },
        {
          t: "transform",
          how: "plural",
          from: "Parti per Roma domani?",
          a: "Partite per Roma domani?",
          also: ["Voi partite per Roma domani?"],
          en: "Are you (plural) leaving for Rome tomorrow?"
        },
        {
          t: "transform",
          how: "plural",
          from: "Io dico sempre grazie.",
          a: "Noi diciamo sempre grazie.",
          also: ["Diciamo sempre grazie."],
          en: "We always say thank you."
        },
        { t: "transform", how: "singular", from: "I ragazzi non sanno nuotare.", a: "Il ragazzo non sa nuotare.", en: "The boy can't swim." },
        {
          t: "transform",
          how: "singular",
          from: "Gli studenti dicono buongiorno al professore.",
          a: "Lo studente dice buongiorno al professore.",
          en: "The student says good morning to the teacher."
        },
        {
          t: "transform",
          how: "negative",
          from: "So a che ora parte il pullman.",
          a: "Non so a che ora parte il pullman.",
          also: ["Io non so a che ora parte il pullman."],
          en: "I don't know what time the coach leaves."
        }
      ]
    },
    {
      id: "a1-14",
      title: "La spesa della settimana",
      subtitle: "Market, supermarket and quantities",
      goals: [
        "Ask for an amount of something and say how much you want",
        "Ask the price of one thing and of several",
        "Shop at a market stall and at a counter",
        "Say there is much, little or too much of something",
        "Follow a simple recipe"
      ],
      qlang: "it",
      fields: [
        { en: "shops", from: 0, to: 15 },
        { en: "fruit and vegetables", from: 16, to: 29 },
        { en: "groceries and quantities", from: 30, to: 46 },
        { en: "supermarket and cooking", from: 47, to: 62 }
      ],
      vocab: [
        ["il mercato", "market", "Il sabato vado al mercato.", "On Saturdays I go to the market."],
        ["fare la spesa", "to do the food shopping", "Faccio la spesa al supermercato.", "I do the food shopping at the supermarket."],
        ["caro", "expensive", "Questo vino è caro.", "This wine is expensive."],
        ["economico", "cheap, inexpensive", "Il mercato è economico.", "The market is cheap."],
        ["fare shopping", "to go shopping", "Il sabato Giulia fa shopping in centro.", "On Saturdays Giulia goes shopping in the centre."],
        ["la macelleria", "butcher's", "In macelleria compro il pollo.", "I buy chicken at the butcher's."],
        ["il forno", "bakery; oven", "Compro il pane al forno vicino a casa.", "I buy bread at the bakery near home."],
        ["la panetteria", "bakery", "La panetteria apre alle sette.", "The bakery opens at seven."],
        ["il fruttivendolo", "greengrocer", "Il fruttivendolo ha delle arance molto buone.", "The greengrocer has some very good oranges."],
        ["gli alimentari", "grocer's", "Il negozio di alimentari chiude alle otto.", "The grocer's closes at eight."],
        ["il cliente", "customer", "Il cliente aspetta alla cassa.", "The customer is waiting at the till."],
        ["il centro commerciale", "shopping centre", "Andiamo al centro commerciale in macchina.", "We're going to the shopping centre by car."],
        ["costare", "to cost", "Le banane costano poco.", "Bananas don't cost much."],
        ["l'offerta", "offer; in offerta: on offer", "Oggi il formaggio è in offerta.", "Today the cheese is on offer."],
        ["la pescheria", "fishmonger's", "Il venerdì compro il pesce in pescheria.", "On Fridays I buy fish at the fishmonger's."],
        ["la salumeria", "delicatessen", "La salumeria in piazza ha dei salumi molto buoni.", "The delicatessen in the square has some very good cold meats."],
        ["la mela", "apple", "Le mele sono buone.", "The apples are good."],
        ["il pomodoro", "tomato", "Mi piacciono i pomodori.", "I like tomatoes."],
        ["la patata", "potato", "Compro un chilo di patate.", "I'm buying a kilo of potatoes."],
        ["il fungo", "mushroom", "Non mi piacciono i funghi.", "I don't like mushrooms."],
        ["la carota", "carrot", "Taglia le carote, per favore.", "Cut the carrots, please."],
        ["la zucchina", "courgette", "Le zucchine costano tre euro al chilo.", "Courgettes cost three euros a kilo."],
        ["la cipolla", "onion", "Non metto la cipolla nel sugo.", "I don't put onion in the sauce."],
        ["l'aglio", "garlic", "Marco non mangia l'aglio.", "Marco doesn't eat garlic."],
        ["l'arancia", "orange", "Mangio un'arancia ogni giorno.", "I eat an orange every day."],
        ["la banana", "banana", "Tom mangia una banana a colazione.", "Tom eats a banana at breakfast."],
        ["la pera", "pear", "Le pere sono un po' care.", "The pears are a bit expensive."],
        ["l'oliva", "olive", "Metti delle olive nell'insalata.", "Put some olives in the salad."],
        ["la fragola", "strawberry", "Le fragole sono molto buone a maggio.", "Strawberries are very good in May."],
        ["il limone", "lemon", "Vorrei un tè con il limone.", "I'd like a tea with lemon."],
        ["il chilo", "kilo", "Vorrei un chilo di mele.", "I'd like a kilo of apples."],
        ["l'etto", "100 grams", "Un etto di olive, per favore.", "A hundred grams of olives, please."],
        ["la fetta", "slice", "Mi dà una fetta di torta?", "Can you give me a slice of cake?"],
        ["l'uovo", "egg", "A colazione mangio un uovo.", "At breakfast I eat an egg."],
        ["il salame", "salami", "Il salame è troppo salato per me.", "The salami is too salty for me."],
        ["il grammo", "gram", "Un etto è cento grammi.", "One etto is a hundred grams."],
        ["mezzo chilo", "half a kilo", "Compro mezzo chilo di pane.", "I'm buying half a kilo of bread."],
        ["il litro", "litre", "Bevo un litro d'acqua al giorno.", "I drink a litre of water a day."],
        ["l'olio", "oil", "L'olio italiano è buono ma caro.", "Italian oil is good but expensive."],
        ["il sale", "salt", "Nella pasta non metto molto sale.", "I don't put much salt in the pasta."],
        ["il pepe", "pepper", "Vuoi del pepe sulla pasta?", "Do you want some pepper on the pasta?"],
        ["la mozzarella", "mozzarella", "Compro una mozzarella per la pizza.", "I'm buying a mozzarella for the pizza."],
        ["la confezione", "pack", "Una confezione di biscotti costa due euro.", "A pack of biscuits costs two euros."],
        ["pesare", "to weigh", "Il fruttivendolo pesa le mele.", "The greengrocer weighs the apples."],
        ["i salumi", "cold meats", "Mio marito non mangia i salumi.", "My husband doesn't eat cold meats."],
        ["la farina", "flour", "Per la torta ci vuole mezzo chilo di farina.", "For the cake you need half a kilo of flour."],
        ["la scatola", "box, tin", "Compro una scatola di pomodori.", "I'm buying a tin of tomatoes."],
        ["la carta", "(bank) card", "Pago con la carta.", "I'll pay by card."],
        ["mettere", "to put", "Metto il latte nel caffè.", "I put milk in my coffee."],
        ["il condimento", "seasoning", "Per l'insalata il condimento è olio e sale.", "For the salad, the seasoning is oil and salt."],
        ["la pentola", "pot", "Metti l'acqua nella pentola.", "Put the water in the pot."],
        ["la padella", "frying pan", "Cucino i funghi in padella.", "I cook the mushrooms in a frying pan."],
        ["il carrello", "trolley", "Prendo un carrello all'entrata.", "I take a trolley at the entrance."],
        ["il sacchetto", "bag (plastic or paper)", "Vuole un sacchetto, signora?", "Would you like a bag, madam?"],
        ["la cassa", "till", "Paghiamo alla cassa.", "We pay at the till."],
        ["assaggiare", "to taste", "Posso assaggiare il formaggio?", "Can I taste the cheese?"],
        ["l'ingrediente", "ingredient", "Quali ingredienti ci vogliono?", "Which ingredients do you need?"],
        ["tagliare", "to cut", "Taglio il pane per la colazione.", "I cut the bread for breakfast."],
        ["la fila", "queue", "Al supermercato c'è sempre la fila.", "At the supermarket there's always a queue."],
        ["la lista della spesa", "shopping list", "Scrivo la lista della spesa.", "I write the shopping list."],
        ["aggiungere", "to add", "Aggiungo un po' di sale.", "I add a bit of salt."],
        ["mescolare", "to stir, to mix", "Mescola il sugo con il cucchiaio.", "Stir the sauce with the spoon."],
        ["cuocere", "to cook (food in a pan or pot)", "Cuoci le zucchine in padella per dieci minuti.", "Cook the courgettes in a frying pan for ten minutes."]
      ],
      grammar: [
        {
          h: "Some: del, della, dei ... and un po' di",
          table: [
            ["di + il", "del", "del pane"],
            ["di + lo", "dello", "dello zucchero"],
            ["di + l'", "dell'", "dell'acqua"],
            ["di + la", "della", "della pasta"],
            ["di + i", "dei", "dei pomodori"],
            ["di + gli", "degli", "degli amici"],
            ["di + le", "delle", "delle mele"]
          ],
          tcols: "iii",
          body: "As the table in Unit 13 showed, **di** joins with the word for *the*: **di + il = del**, **di + la = della**, **di + i = dei**, and so on. Before a noun these forms also mean *some*, an amount you do not say exactly: **Compro del pane** means *I'm buying some bread*, and **Vorrei delle mele** means *I'd like some apples*.\n\nWith things you cannot count, such as milk, salt or cheese, you can also say **un po' di** (*a bit of*): **un po' di latte**, **un po' di sale**.\n\nAfter an exact amount use plain **di**, with no article: **un chilo di mele**, **una bottiglia di vino**, **due etti di prosciutto**. Before a vowel **di** often becomes **d'**: **un bicchiere d'acqua**.",
          examples: [
            ["Vorrei del pane e delle olive.", "I'd like some bread and some olives."],
            ["Bevo un po' di latte la mattina.", "I drink a bit of milk in the morning."],
            ["Compro mezzo chilo di funghi.", "I'm buying half a kilo of mushrooms."],
            ["Prendi dell'acqua o della birra?", "Will you have some water or some beer?"]
          ]
        },
        {
          h: "How much, how many: quanto, quanta, quanti, quante; and Quanto costa, quanto costano?",
          table: [
            ["quanto", "how much (masculine)", "Quanto pane vuole?"],
            ["quanta", "how much (feminine)", "Quanta pasta compro?"],
            ["quanti", "how many (masculine)", "Quanti pomodori vuole?"],
            ["quante", "how many (feminine)", "Quante mele prende?"],
            ["un chilo di, mezzo chilo di", "a kilo of, half a kilo of", "un chilo di mele"],
            ["un etto di", "100 grams of", "due etti di formaggio"],
            ["un litro di", "a litre of", "un litro di latte"],
            ["Quanto costa? / Quanto costano?", "how much is it? / are they?", "Quanto costano i pomodori?"]
          ],
          tcols: "iei",
          body: "Before a noun, **quanto** means *how much* or *how many* and agrees with the noun like an adjective: **Quanto pane?**, **Quanta pasta?**, **Quanti pomodori?**, **Quante mele?**\n\nTo ask a price, use **quanto** with **costare**. Here **quanto** never changes; the verb agrees with the thing you ask about: **Quanto costa il formaggio?** for one thing, **Quanto costano le pere?** for several.\n\nAn amount is followed by plain **di**: **un chilo di**, **mezzo chilo di**, **un etto di** (100 grams, so **due etti** are 200 grams), **un litro di**. The price per kilo is **al chilo**: **Le mele costano due euro al chilo.**",
          examples: [
            ["Quante arance vuole, signora?", "How many oranges would you like, madam?"],
            ["Quanto costano le zucchine? Due euro al chilo.", "How much are the courgettes? Two euros a kilo."],
            ["Vorrei tre etti di salame.", "I'd like three hundred grams of salami."],
            ["Quanta farina ci vuole?", "How much flour do you need?"]
          ]
        },
        {
          h: "Molto, poco, tanto, troppo, tutto",
          table: [["molto", "molta", "molti", "molte"], ["poco", "poca", "pochi", "poche"], ["tanto", "tanta", "tanti", "tante"], ["troppo", "troppa", "troppi", "troppe"], ["tutto", "tutta", "tutti", "tutte"]],
          tcols: "iiii",
          body: "Before a noun, **molto**, **poco**, **tanto**, **troppo** and **tutto** agree with it like adjectives: **molta frutta** (a lot of fruit), **pochi soldi** (little money), **troppe cose** (too many things).\n\nWith a verb, or before an adjective, **molto**, **poco**, **tanto** and **troppo** are adverbs and never change: **mangio molto** (I eat a lot), **è troppo caro** (it's too expensive), **la pasta è molto buona** (the pasta is very good).\n\nOn its own, **tutto** means *everything*: **Mangio tutto.** Before a noun, **tutto** also takes the article: **tutto il giorno** (all day), **tutta la settimana** (all week), **tutti i giorni** (every day).",
          examples: [
            ["Giulia mangia molta frutta.", "Giulia eats a lot of fruit."],
            ["Oggi il fruttivendolo ha poche fragole.", "Today the greengrocer has few strawberries."],
            ["Le pere sono troppo care.", "The pears are too expensive."],
            ["Sara studia tutto il pomeriggio.", "Sara studies all afternoon."]
          ]
        }
      ],
      phrases: [
        ["Vorrei un chilo di mele, per favore.", "I'd like a kilo of apples, please."],
        ["Compro del pane e del formaggio.", "I'm buying some bread and some cheese."],
        ["Vorrei un po' di formaggio.", "I'd like a bit of cheese."],
        ["Faccio la spesa il sabato mattina.", "I do the food shopping on Saturday mornings."],
        ["Va bene, pago con la carta.", "All right, I'll pay by card."],
        ["Mi fa il conto, per favore?", "Could you make up the bill for me, please?"],
        ["Vorrei una bottiglia d'acqua e del pane.", "I'd like a bottle of water and some bread."],
        ["Quanto costano le arance al chilo?", "How much are the oranges per kilo?"],
        ["Mi dà mezzo chilo di funghi?", "Can you give me half a kilo of mushrooms?"],
        ["Quanti pomodori ci vogliono per il sugo?", "How many tomatoes do you need for the sauce?"],
        ["Oggi le fragole costano troppo.", "Strawberries cost too much today."],
        ["Abbiamo poca pasta e poco latte.", "We have little pasta and little milk."],
        ["Al mercato c'è molta frutta.", "There is a lot of fruit at the market."],
        ["Le zucchine sono in offerta oggi.", "Courgettes are on offer today."],
        ["Il pane del forno è molto buono.", "The bread from the bakery is very good."],
        ["Mangio tutto, anche l'aglio.", "I eat everything, even garlic."],
        ["Faccio la spesa tutte le settimane.", "I do the food shopping every week."],
        ["Quanto costa un litro di latte?", "How much is a litre of milk?"],
        ["Prendi il carrello, io prendo la lista.", "Take the trolley, I'll take the list."],
        ["Alla cassa ci sono troppi clienti.", "There are too many customers at the till."],
        ["Buongiorno, signora, mi dica.", "Good morning, madam, what can I get you?"],
        ["Scusi, quanto viene al chilo?", "Excuse me, how much is it a kilo?"],
        ["Scusi, quanto pesa la mozzarella?", "Excuse me, how much does the mozzarella weigh?"]
      ],
      dialogue: {
        title: "Al banco della frutta",
        setting: "A fruit and vegetable stall at the market in the square.",
        cast: { Venditore: "m", Emma: "f" },
        lines: [
          ["Venditore", "Buongiorno, signora! Prego?", "Good morning, madam! What would you like?"],
          ["Emma", "Buongiorno. Vorrei delle mele. Quanto costano?", "Good morning. I'd like some apples. How much are they?"],
          ["Venditore", "Le mele costano due euro al chilo.", "The apples cost two euros a kilo."],
          ["Emma", "E le pere, quanto costano?", "And the pears, how much are they?"],
          ["Venditore", "Le pere costano tre euro e cinquanta al chilo, ma sono molto buone.", "The pears cost three euros fifty a kilo, but they are very good."],
          ["Emma", "Bene, prendo un chilo di mele.", "Good, I'll take a kilo of apples."],
          ["Venditore", "Ecco. Altro?", "Here you are. Anything else?"],
          ["Emma", "Sì, vorrei anche dei pomodori e un po' di insalata.", "Yes, I'd also like some tomatoes and a bit of salad."],
          ["Venditore", "Mezzo chilo di pomodori va bene?", "Is half a kilo of tomatoes all right?"],
          ["Emma", "Sì, va bene. Quant'è?", "Yes, that's fine. How much is it?"],
          ["Venditore", "Sono cinque euro e ottanta.", "That's five euros eighty."],
          ["Emma", "Ecco. Grazie e buona giornata!", "Here you are. Thank you and have a nice day!"]
        ],
        questions: [
          { q: "Quanto costano le mele?", options: ["3,50 euro al chilo", "Cinque euro al chilo", "Due euro al chilo"], a: 2, en: "How much are the apples?" },
          { q: "Quanto costano le pere?", options: ["3,50 euro al chilo", "Cinque euro al chilo", "Due euro al chilo"], a: 0, en: "How much are the pears?" },
          {
            q: "Come sono le pere, secondo il venditore?",
            options: ["Piccole", "Molto buone", "Economiche"],
            a: 1,
            en: "What are the pears like, according to the seller?"
          },
          { q: "Quante mele prende Emma?", options: ["Mezzo chilo", "Un chilo", "Due chili"], a: 1, en: "How many apples does Emma take?" },
          {
            q: "Che cos'altro vuole Emma?",
            options: ["Delle patate e delle carote", "Delle pere e delle fragole", "Dei pomodori e un po' di insalata"],
            a: 2,
            en: "What else does Emma want?"
          },
          { q: "Quanti pomodori prende Emma?", options: ["Due etti", "Un chilo", "Mezzo chilo"], a: 2, en: "How many tomatoes does Emma take?" }
        ],
        order: [[6, 11]]
      },
      drills: [
        { q: "Compro ___ mele.", a: "delle", options: ["delle", "dei", "della"], en: "I'm buying some apples.", g: 0 },
        { q: "Vorrei ___ acqua.", a: "dell'", options: ["del", "della", "dell'"], en: "I'd like some water.", g: 0 },
        { q: "Prendo ___ pomodori.", a: "dei", options: ["degli", "delle", "dei"], en: "I'll take some tomatoes.", g: 0 },
        { q: "Vorrei ___ zucchero.", a: "dello", options: ["dello", "della", "del"], en: "I'd like some sugar.", g: 0 },
        { q: "Al mercato compro ___ verdura.", a: "della", options: ["della", "delle", "dello"], en: "At the market I buy some vegetables.", g: 0 },
        { q: "Compro due chili ___ pomodori.", a: "di", options: ["in", "a", "di"], en: "I'm buying two kilos of tomatoes.", g: 0 },
        { q: "Oggi mangio ___ insalata.", a: "dell'", options: ["dello", "del", "dell'"], en: "Today I'm eating some salad.", g: 0 },
        { q: "Abbiamo ___ latte?", a: "del", options: ["dello", "della", "del"], en: "Do we have any milk?", g: 0 },
        { q: "Stasera vengono ___ amici a cena.", a: "degli", options: ["delle", "dei", "degli"], en: "Some friends are coming to dinner this evening.", g: 0 },
        { q: "Vorrei un chilo ___ arance.", a: "di", options: ["a", "di", "delle"], en: "I'd like a kilo of oranges.", g: 0 },
        { q: "Mi dà tre etti ___ salame?", a: "di", options: ["dello", "di", "del"], en: "Can you give me three hundred grams of salami?", g: 0 },
        { q: "Metto un po' ___ pepe sulla pasta.", a: "di", options: ["del", "di", "al"], en: "I put a bit of pepper on the pasta.", g: 0 },
        { q: "Nel carrello ci sono ___ banane.", a: "delle", options: ["dei", "delle", "della"], en: "There are some bananas in the trolley.", g: 0 },
        { q: "Per la torta compro ___ farina.", a: "della", options: ["della", "delle", "del"], en: "For the cake I'm buying some flour.", g: 0 },
        { q: "Al forno prendo ___ pane.", a: "del", options: ["dello", "del", "della"], en: "At the bakery I get some bread.", g: 0 },
        { q: "Il fruttivendolo ha ___ limoni.", a: "dei", options: ["delle", "degli", "dei"], en: "The greengrocer has some lemons.", g: 0 },
        { q: "___ pane compro?", a: "Quanto", options: ["Quanta", "Quanti", "Quanto"], en: "How much bread shall I buy?", g: 1 },
        { q: "___ farina vuole, signora?", a: "Quanta", options: ["Quanta", "Quante", "Quanto"], en: "How much flour would you like, madam?", g: 1 },
        { q: "___ patate prendo?", a: "Quante", options: ["Quanta", "Quante", "Quanti"], en: "How many potatoes shall I take?", g: 1 },
        { q: "___ funghi vuole Marco?", a: "Quanti", options: ["Quante", "Quanti", "Quanto"], en: "How many mushrooms does Marco want?", g: 1 },
        { q: "___ costano le carote?", a: "Quanto", options: ["Quanti", "Quante", "Quanto"], en: "How much are the carrots?", g: 1 },
        { q: "Quanto ___ la mozzarella?", a: "costa", options: ["costi", "costa", "costano"], en: "How much is the mozzarella?", g: 1 },
        { q: "Quanto ___ le fragole oggi?", a: "costano", options: ["costano", "costa", "costate"], en: "How much do the strawberries cost today?", g: 1 },
        { q: "___ costa la pasta?", a: "Quanto", options: ["Quante", "Quanta", "Quanto"], en: "How much does the pasta cost?", g: 1 },
        { q: "I limoni ___ tre euro al chilo.", a: "costano", options: ["costano", "costa", "costi"], en: "Lemons cost three euros a kilo.", g: 1 },
        { q: "Vorrei mezzo ___ di pomodori.", a: "chilo", options: ["litro", "grammo", "chilo"], en: "I'd like half a kilo of tomatoes.", g: 1 },
        { q: "Compro un ___ di latte.", a: "litro", options: ["etto", "chilo", "litro"], en: "I'm buying a litre of milk.", g: 1 },
        { q: "Mi dà due ___ di prosciutto?", a: "etti", options: ["etti", "litri", "etto"], en: "Can you give me 200 grams of ham?", g: 1 },
        { q: "___ bottiglie di vino compriamo?", a: "Quante", options: ["Quanta", "Quanti", "Quante"], en: "How many bottles of wine shall we buy?", g: 1 },
        { q: "___ olio metto nella padella?", a: "Quanto", options: ["Quanti", "Quanta", "Quanto"], en: "How much oil do I put in the frying pan?", g: 1 },
        { q: "___ acqua bevi al giorno?", a: "Quanta", options: ["Quanto", "Quante", "Quanta"], en: "How much water do you drink a day? (informal)", g: 1 },
        { q: "Quanto ___ un chilo di arance?", a: "costa", options: ["costi", "costano", "costa"], en: "How much is a kilo of oranges?", g: 1 },
        { q: "Al mercato ci sono ___ clienti.", a: "molti", options: ["molti", "molto", "molte"], en: "There are a lot of customers at the market.", g: 2 },
        { q: "Paola compra ___ frutta.", a: "molta", options: ["molta", "molte", "molto"], en: "Paola buys a lot of fruit.", g: 2 },
        { q: "Questi limoni sono ___ buoni.", a: "molto", options: ["molte", "molto", "molti"], en: "These lemons are very good.", g: 2 },
        { q: "Il prosciutto è ___ caro per me.", a: "troppo", options: ["troppo", "troppi", "troppa"], en: "The ham is too expensive for me.", g: 2 },
        { q: "Nel sugo metto ___ sale.", a: "poco", options: ["poca", "poco", "pochi"], en: "I put little salt in the sauce.", g: 2 },
        { q: "Il negozio ha ___ banane oggi.", a: "poche", options: ["poche", "pochi", "poca"], en: "The shop has few bananas today.", g: 2 },
        { q: "Abbiamo ___ pomodori per il sugo.", a: "pochi", options: ["poche", "pochi", "poco"], en: "We have few tomatoes for the sauce.", g: 2 },
        { q: "Nel carrello ci sono ___ cose!", a: "troppe", options: ["troppo", "troppe", "troppi"], en: "There are too many things in the trolley!", g: 2 },
        { q: "Marco mangia ___ biscotti.", a: "troppi", options: ["troppo", "troppi", "troppe"], en: "Marco eats too many biscuits.", g: 2 },
        { q: "Vado al mercato ___ i giorni.", a: "tutti", options: ["tutte", "tutto", "tutti"], en: "I go to the market every day.", g: 2 },
        { q: "Lavoro ___ la settimana.", a: "tutta", options: ["tutto", "tutte", "tutta"], en: "I work all week.", g: 2 },
        { q: "___ le mele sono buone.", a: "Tutte", options: ["Tutti", "Tutta", "Tutte"], en: "All the apples are good.", g: 2 },
        { q: "Il cane mangia ___.", a: "molto", options: ["molti", "molto", "molta"], en: "The dog eats a lot.", g: 2 },
        { q: "La pasta è ___ salata.", a: "troppo", options: ["troppo", "troppa", "troppe"], en: "The pasta is too salty.", g: 2 },
        { q: "Emma compra ___ arance.", a: "molte", options: ["molto", "molte", "molti"], en: "Emma buys a lot of oranges.", g: 2 },
        { q: "Al mercato ci sono ___ fragole!", a: "tante", options: ["tanti", "tante", "tanta"], en: "There are so many strawberries at the market!", g: 2 },
        {
          q: "Le fragole sono ___ care: sei euro al chilo!",
          a: "molto",
          options: ["molto", "molte", "molti"],
          en: "The strawberries are very expensive: six euros a kilo!",
          g: 2
        },
        {
          q: "La mattina Tom mangia ___ e beve un caffè.",
          a: "poco",
          options: ["poco", "poca", "pochi"],
          en: "In the morning Tom eats little and drinks a coffee.",
          g: 2
        },
        { q: "Al mercato le zucchine costano ___.", a: "poco", options: ["poca", "poche", "poco"], en: "At the market courgettes cost little.", g: 2 },
        { q: "Questa mozzarella è ___ fresca.", a: "molto", options: ["molta", "molte", "molto"], en: "This mozzarella is very fresh.", g: 2 },
        { q: "C'è ___ farina: non posso fare la torta.", a: "poca", options: ["poco", "poche", "poca"], en: "There's little flour: I can't make the cake.", g: 2 },
        { q: "Per la pasta ci vuole ___ acqua.", a: "molta", options: ["molti", "molto", "molta"], en: "For pasta you need a lot of water.", g: 2 },
        { q: "Sara beve ___ birra.", a: "poca", options: ["poche", "poca", "pochi"], en: "Sara drinks little beer.", g: 2 },
        {
          q: "Daniel non mangia la carne, ma mangia ___ verdura.",
          a: "molta",
          options: ["molte", "molta", "molti"],
          en: "Daniel doesn't eat meat, but he eats a lot of vegetables.",
          g: 2
        }
      ],
      pratica: {
        title: "Al banco dei salumi",
        setting: "The deli counter of a supermarket: Emma takes a number and waits her turn.",
        cast: { Commessa: "f", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Commessa", "Buongiorno! Il trentasei?", "Good morning! Number thirty-six?"],
          ["Emma", "Sì, sono io. Vorrei due etti di prosciutto, per favore.", "Yes, that's me. I'd like 200 grams of ham, please."],
          ["Commessa", "Ecco. Così va bene o un po' di più?", "There. Is this all right, or a bit more?"],
          ["Emma", "Un po' di più. Vorrei anche del formaggio: quanto costa al chilo?", "A bit more. I'd also like some cheese: how much is it per kilo?"],
          ["Commessa", "Costa diciotto euro al chilo. Quanto formaggio vuole?", "It's eighteen euros a kilo. How much cheese would you like?"],
          ["Emma", "Due etti, per favore.", "200 grams, please."],
          ["Commessa", "Ecco a Lei. Altro?", "Here you are. Anything else?"],
          ["Emma", "No, grazie, basta così. Posso pagare con il bancomat?", "No, thank you, that's all. Can I pay by debit card?"],
          ["Commessa", "Sì, certo. Deve pagare alla cassa.", "Yes, of course. You have to pay at the till."],
          ["Emma", "Va bene. Grazie, buona giornata!", "All right. Thank you, have a nice day!"]
        ],
        phrases: [
          ["Saying it is your turn", "Sono io, buongiorno.", "That's me, good morning."],
          ["Asking for an amount in etti", "Volevo tre etti di prosciutto.", "I'd like three hundred grams of ham."],
          ["Saying a little more", "Un po' di più, per favore.", "A little more, please."],
          ["Saying that is too much", "No, così è troppo.", "No, that's too much."],
          ["Asking the price per kilo", "Quanto costa il salame al chilo?", "How much is the salami per kilo?"],
          ["Asking for some slices", "Mi dà sei fette di salame?", "Can you give me six slices of salami?"],
          ["Saying that is all", "Basta così, grazie.", "That's all, thank you."],
          ["Asking whether you can pay by card", "Posso pagare con la carta?", "Can I pay by card?"],
          ["Asking whether the customer wants anything else", "Vuole altro, signora?", "Anything else, madam?"]
        ],
        tf: [
          ["Emma ha il numero trentasei.", true, "Emma has number thirty-six.", 1],
          ["La commessa chiede se va bene così.", true, "The shop assistant asks if this is all right.", 2],
          ["Emma vuole anche del formaggio.", true, "Emma also wants some cheese.", 3],
          ["Il formaggio costa diciotto euro al chilo.", true, "The cheese costs eighteen euros a kilo.", 4],
          ["Emma vuole tre etti di formaggio.", false, "Emma wants three hundred grams of cheese.", 5],
          ["La commessa chiede a Emma se vuole altro.", true, "The shop assistant asks Emma if she wants anything else.", 6],
          ["Emma vuole pagare in contanti.", false, "Emma wants to pay in cash.", 7],
          ["La commessa dice che Emma non può pagare con il bancomat.", false, "The shop assistant says that Emma can't pay by debit card.", 8]
        ],
        order: [[4, 9]]
      },
      realia: [
        {
          type: "ad",
          title: "Supermercato: le offerte della settimana",
          lines: [
            "Dall'8 al 14 luglio",
            "Prosciutto, 1 etto: 2,20 euro",
            "Mozzarella, 1 confezione: 1,10 euro",
            "Pasta, 1 chilo: 1,60 euro",
            "Olio, 1 litro: 6,90 euro, prima 8,50 euro",
            "Pomodori, 1 chilo: 2,40 euro",
            "Arance, 2 chili: 2,90 euro, prima 3,80 euro"
          ],
          en: "Supermarket: this week's offers\nFrom 8 to 14 July\nHam, 1 etto (100 g): 2.20 euros\nMozzarella, 1 pack: 1.10 euros\nPasta, 1 kilo: 1.60 euros\nOil, 1 litre: 6.90 euros, was 8.50 euros\nTomatoes, 1 kilo: 2.40 euros\nOranges, 2 kilos: 2.90 euros, was 3.80 euros",
          tf: [
            ["Le offerte sono di un supermercato.", true, "The offers are from a supermarket.", "Supermercato: le offerte della settimana"],
            ["Le offerte sono dall'8 al 14 luglio.", true, "The offers are from 8 to 14 July.", "Dall'8 al 14 luglio"],
            ["Un etto di prosciutto costa 2,20 euro.", true, "100 grams of ham costs 2.20 euros.", "Prosciutto, 1 etto: 2,20 euro"],
            ["Una confezione di mozzarella costa 1,60 euro.", false, "A pack of mozzarella costs 1.60 euros.", "Mozzarella, 1 confezione: 1,10 euro"],
            ["Oggi un litro di olio costa 8,50 euro.", false, "Today a litre of oil costs 8.50 euros.", "Olio, 1 litro: 6,90 euro, prima 8,50 euro"],
            ["Un chilo di pomodori costa 2,90 euro.", false, "A kilo of tomatoes costs 2.90 euros.", "Pomodori, 1 chilo: 2,40 euro"],
            ["Due chili di arance costano 3,80 euro.", false, "Two kilos of oranges cost 3.80 euros.", "Arance, 2 chili: 2,90 euro, prima 3,80 euro"],
            ["Le offerte sono per tutto il mese.", false, "The offers are for the whole month.", "Supermercato: le offerte della settimana"]
          ]
        },
        {
          type: "ticket",
          title: "Scontrino",
          rows: [
            ["Prosciutto, 2 etti e mezzo", "5,50 euro"],
            ["Formaggio, 2 etti", "3,60 euro"],
            ["Mozzarella, 1 confezione", "1,10 euro"],
            ["Pasta, 1 chilo", "1,60 euro"],
            ["Latte, 1 litro", "1,30 euro"],
            ["Pane, mezzo chilo", "1,90 euro"],
            ["Olio, 1 litro", "6,90 euro"],
            ["Totale", "21,90 euro"],
            ["Pagamento", "bancomat"]
          ],
          en: "Receipt\nHam, 2 and a half etti (250 g): 5.50 euros\nCheese, 2 etti (200 g): 3.60 euros\nMozzarella, 1 pack: 1.10 euros\nPasta, 1 kilo: 1.60 euros\nMilk, 1 litre: 1.30 euros\nBread, half a kilo: 1.90 euros\nOil, 1 litre: 6.90 euros\nTotal: 21.90 euros\nPayment: debit card",
          tf: [
            ["Il cliente compra due etti e mezzo di prosciutto.", true, "The customer buys 250 grams of ham.", "Prosciutto, 2 etti e mezzo 5,50 euro"],
            ["Due etti di formaggio costano 5,50 euro.", false, "200 grams of cheese cost 5.50 euros.", "Formaggio, 2 etti 3,60 euro"],
            ["Il cliente compra una confezione di mozzarella.", true, "The customer buys a pack of mozzarella.", "Mozzarella, 1 confezione 1,10 euro"],
            ["Il cliente compra due chili di pasta.", false, "The customer buys two kilos of pasta.", "Pasta, 1 chilo 1,60 euro"],
            ["Il cliente compra due litri di latte.", false, "The customer buys two litres of milk.", "Latte, 1 litro 1,30 euro"],
            ["Il cliente compra un chilo di pane.", false, "The customer buys a kilo of bread.", "Pane, mezzo chilo 1,90 euro"],
            ["Mezzo chilo di pane costa 1,90 euro.", true, "Half a kilo of bread costs 1.90 euros.", "Pane, mezzo chilo 1,90 euro"],
            ["Il cliente paga in contanti.", false, "The customer pays in cash.", "Pagamento bancomat"]
          ]
        },
        {
          type: "steps",
          title: "Pasta al pomodoro",
          lines: [
            "Ingredienti per 4 persone",
            "4 etti di pasta",
            "1 chilo di pomodori",
            "1 cipolla",
            "4 cucchiai di olio",
            "1 etto di formaggio",
            "un po' di sale",
            "1. Taglia la cipolla e i pomodori.",
            "2. Metti l'olio in una padella e cuoci la cipolla per due minuti.",
            "3. Aggiungi i pomodori e il sale. Cuoci il sugo per quindici minuti.",
            "4. Cuoci la pasta in una pentola con molta acqua salata.",
            "5. Metti la pasta nella padella con il sugo, mescola e aggiungi il formaggio."
          ],
          en: "Tomato pasta\nIngredients for 4 people\n4 etti (400 g) of pasta\n1 kilo of tomatoes\n1 onion\n4 spoonfuls of oil\n1 etto (100 g) of cheese\na bit of salt\n1. Cut the onion and the tomatoes.\n2. Put the oil in a frying pan and cook the onion for two minutes.\n3. Add the tomatoes and the salt. Cook the sauce for fifteen minutes.\n4. Cook the pasta in a pot with a lot of salted water.\n5. Put the pasta in the frying pan with the sauce, stir and add the cheese.",
          tf: [
            ["Gli ingredienti sono per quattro persone.", true, "The ingredients are for four people.", "Ingredienti per 4 persone"],
            ["Ci vogliono quattro etti di pasta.", true, "You need 400 grams of pasta.", "4 etti di pasta"],
            ["Ci vogliono due chili di pomodori.", false, "You need two kilos of tomatoes.", "1 chilo di pomodori"],
            ["Ci vogliono due cipolle.", false, "You need two onions.", "1 cipolla"],
            ["Ci vuole un po' di sale.", true, "You need a bit of salt.", "un po' di sale"],
            ["Prima tagli la cipolla e i pomodori.", true, "First you cut the onion and the tomatoes.", "1. Taglia la cipolla e i pomodori."],
            ["Metti l'olio in una pentola.", false, "You put the oil in a pot.", "2. Metti l'olio in una padella e cuoci la cipolla per due minuti."],
            ["Cuoci il sugo per cinque minuti.", false, "You cook the sauce for five minutes.", "3. Aggiungi i pomodori e il sale. Cuoci il sugo per quindici minuti."]
          ]
        }
      ],
      listen: [
        {
          kind: "announcement",
          voice: "m",
          title: "Annuncio al supermercato",
          text: "Gentili clienti, buongiorno! Oggi in salumeria c'è un'offerta: il salame costa quindici euro al chilo, invece di diciotto. Anche la mozzarella è in offerta. Il supermercato oggi chiude alle venti. Grazie e buona spesa!",
          en: "Dear customers, good morning! Today at the deli counter there is an offer: salami costs fifteen euros a kilo, instead of eighteen. The mozzarella is on offer too. Today the supermarket closes at 20:00. Thank you and happy shopping!",
          tf: [
            ["Oggi c'è un'offerta in salumeria.", true, "Today there is an offer at the deli counter.", "Oggi in salumeria c'è un'offerta"],
            ["Oggi il salame costa quindici euro al chilo.", true, "Today salami costs fifteen euros a kilo.", "il salame costa quindici euro al chilo"],
            ["Oggi il salame costa diciotto euro al chilo.", false, "Today salami costs eighteen euros a kilo.", "costa quindici euro al chilo, invece di diciotto"],
            ["Senza l'offerta il salame costa diciotto euro al chilo.", true, "Without the offer salami costs eighteen euros a kilo.", "quindici euro al chilo, invece di diciotto"],
            ["Il salame costa quindici euro all'etto.", false, "Salami costs fifteen euros per 100 grams.", "il salame costa quindici euro al chilo"],
            ["La mozzarella non è in offerta.", false, "The mozzarella isn't on offer.", "Anche la mozzarella è in offerta."],
            ["Oggi il supermercato chiude alle diciotto.", false, "Today the supermarket closes at 18:00.", "Il supermercato oggi chiude alle venti."],
            ["Oggi il supermercato chiude alle ventidue.", false, "Today the supermarket closes at 22:00.", "Il supermercato oggi chiude alle venti."]
          ],
          questions: [
            { q: "Dove c'è un'offerta oggi?", options: ["In salumeria", "In macelleria", "In pescheria"], a: 0, en: "Where is there an offer today?" },
            {
              q: "Quanto costa oggi il salame?",
              options: ["Diciotto euro al chilo", "Quindici euro al chilo", "Dodici euro al chilo"],
              a: 1,
              evidence: "il salame costa quindici euro al chilo",
              why: { "Diciotto euro al chilo": "Eighteen euros is the price without the offer.", "Dodici euro al chilo": "The announcement does not say twelve euros." },
              en: "How much does the salami cost today?"
            },
            {
              q: "Quanto costa il salame senza l'offerta?",
              options: ["Dodici euro al chilo", "Quindici euro al chilo", "Diciotto euro al chilo"],
              a: 2,
              evidence: "quindici euro al chilo, invece di diciotto",
              why: { "Quindici euro al chilo": "Fifteen euros is today's offer price.", "Dodici euro al chilo": "The announcement does not say twelve euros." },
              en: "How much does the salami cost without the offer?"
            }
          ]
        }
      ],
      reading: {
        title: "Al mercato in piazza",
        text: "Ciao Sara!\n\nOggi faccio la spesa al mercato in piazza. È molto economico! Le mele costano due euro al chilo e i pomodori tre euro. Compro anche del pane, del formaggio e una bottiglia di vino.\n\nAl mercato c'è anche molta verdura: patate, carote, zucchine e funghi. Le fragole sono molto buone, ma costano troppo: sei euro al chilo! Oggi ci sono poche pere.\n\nVieni anche tu?\nEmma",
        en: "Hi Sara!\n\nToday I'm doing the food shopping at the market in the square. It's very cheap! The apples cost two euros a kilo and the tomatoes three euros. I'm also buying some bread, some cheese and a bottle of wine.\n\nAt the market there are also a lot of vegetables: potatoes, carrots, courgettes and mushrooms. The strawberries are very good, but they cost too much: six euros a kilo! Today there are few pears.\n\nAre you coming too?\nEmma",
        questions: [
          {
            q: "Dove fa la spesa Emma oggi?",
            options: ["Al supermercato", "Al mercato in piazza", "In salumeria"],
            a: 1,
            en: "Where is Emma doing the food shopping today?"
          },
          { q: "Com'è il mercato, secondo Emma?", options: ["Molto piccolo", "Molto caro", "Molto economico"], a: 2, en: "What is the market like, according to Emma?" },
          { q: "Quanto costano i pomodori?", options: ["Due euro al chilo", "Tre euro", "Sei euro al chilo"], a: 1, en: "How much are the tomatoes?" },
          {
            q: "Che cosa compra Emma da bere?",
            options: ["Una bottiglia di vino", "Un litro di latte", "Una bottiglia d'acqua"],
            a: 0,
            en: "What does Emma buy to drink?"
          },
          {
            q: "Che verdura c'è al mercato?",
            options: ["Cipolle e aglio", "Insalata e cipolle", "Patate, carote, zucchine e funghi"],
            a: 2,
            en: "What vegetables are there at the market?"
          },
          { q: "Come sono le fragole?", options: ["Buone ed economiche", "Poco buone", "Molto buone ma care"], a: 2, en: "What are the strawberries like?" }
        ],
        tf: [
          ["Emma fa la spesa al supermercato.", false, "Emma does the food shopping at the supermarket.", "faccio la spesa al mercato in piazza"],
          ["Secondo Emma, il mercato è molto economico.", true, "According to Emma, the market is very cheap.", "È molto economico!"],
          ["Le mele costano due euro al chilo.", true, "The apples cost two euros a kilo.", "Le mele costano due euro al chilo"],
          ["I pomodori costano quattro euro.", false, "The tomatoes cost four euros.", "i pomodori tre euro"],
          ["Emma compra una bottiglia di vino.", true, "Emma buys a bottle of wine.", "una bottiglia di vino"],
          ["Le fragole costano poco.", false, "The strawberries don't cost much.", "ma costano troppo: sei euro al chilo!"],
          ["Le fragole non sono buone.", false, "The strawberries aren't good.", "Le fragole sono molto buone"],
          ["Oggi ci sono molte pere.", false, "Today there are a lot of pears.", "Oggi ci sono poche pere."]
        ]
      },
      writing: {
        prompt: "Your flatmate is going to the supermarket. Write a short note saying what you would like, with quantities, and ask the price of one thing.",
        words: [20, 40],
        model: "Ciao Elena! Oggi vai al supermercato? Vorrei del pane, un chilo di mele, dei pomodori e un po' di formaggio. Compri anche una bottiglia d'acqua, per favore? Ti do i soldi stasera. Quanto costa il prosciutto? Grazie!"
      },
      writing2: {
        kind: "request",
        prompt: "A friend is going to the shop for your dinner for four tonight. Send a message with a shopping list with amounts, and ask about one price (15-30 words).",
        words: [15, 30],
        model: "Ciao Paola! Stasera siamo in quattro a cena. Compra mezzo chilo di pasta, un chilo di pomodori, due etti di formaggio e del vino. Quanto costa l'olio? Grazie!"
      },
      speaking: {
        prompt: "Talk about your shopping habits.",
        points: ["When and where you buy food", "What you usually buy", "How much you buy", "What is dear where you live"],
        model: "Faccio la spesa al supermercato il venerdì sera, e il sabato vado al mercato. Di solito compro frutta, verdura, pane e latte. Compro molta frutta: due chili di mele e un chilo di arance. Qui la carne e il pesce sono cari, ma la verdura costa poco."
      },
      roleplay: {
        scenario: "You are at a street market in Italy. Buy some fruit and vegetables: ask the prices, say how much you want and pay.",
        role: "a cheerful stallholder at a fruit and vegetable market",
        starter: "Buongiorno! Prego, che cosa prende oggi?"
      },
      culture: "At the deli counter Italians order in etti: un etto is 100 grams, so due etti di prosciutto is 200 grams of ham. Fare la spesa means food shopping only; shopping for clothes is fare shopping. At market stalls, let the seller pick the fruit rather than touching it yourself.",
      tasks: [
        {
          t: "match",
          kind: "halves",
          pairs: [
            ["In macelleria compro", "la carne."],
            ["In pescheria compro", "il pesce."],
            ["Al forno compro", "il pane."],
            ["Dal fruttivendolo compro", "la frutta e la verdura."],
            ["In salumeria compro", "il prosciutto e il salame."]
          ]
        },
        { t: "match", kind: "opposites", pairs: [["caro", "economico"], ["molto", "poco"], ["aperto", "chiuso"], ["vicino", "lontano"], ["grande", "piccolo"]] },
        {
          t: "sort",
          ask: "Where do you buy it?",
          bins: ["al forno", "dal fruttivendolo", "in macelleria"],
          items: [["il pane", 0], ["i cornetti", 0], ["le mele", 1], ["le carote", 1], ["le zucchine", 1], ["i limoni", 1], ["il pollo", 2], ["la bistecca", 2]]
        },
        {
          t: "sort",
          ask: "Which word asks how much or how many?",
          bins: ["Quanta ...?", "Quanti ...?", "Quante ...?"],
          items: [["pasta", 0], ["farina", 0], ["frutta", 0], ["pomodori", 1], ["funghi", 1], ["limoni", 1], ["mele", 2], ["patate", 2], ["arance", 2]]
        },
        {
          t: "passage",
          title: "Al mercato",
          text: "Il sabato Emma fa la spesa ___ mercato. Compra un chilo ___ mele e ___ pomodori. Le fragole sono buone, ma costano ___. Emma paga e torna a casa.",
          gaps: [
            { a: "al", options: ["al", "il", "in"] },
            { a: "di", options: ["di", "delle", "dei"] },
            { a: "dei", options: ["dei", "delle", "degli"] },
            { a: "troppo", options: ["troppo", "troppe", "troppa"] }
          ],
          en: "On Saturdays Emma does the food shopping at the market. She buys a kilo of apples and some tomatoes. The strawberries are good, but they cost too much. Emma pays and goes back home."
        },
        { t: "transform", how: "plural", from: "Quanto costa la mela?", a: "Quanto costano le mele?", en: "How much are the apples?" },
        { t: "transform", how: "plural", from: "La pera è molto buona.", a: "Le pere sono molto buone.", en: "The pears are very good." },
        { t: "transform", how: "plural", from: "L'arancia è cara.", a: "Le arance sono care.", en: "The oranges are expensive." },
        { t: "transform", how: "singular", from: "I pomodori costano troppo.", a: "Il pomodoro costa troppo.", en: "The tomato costs too much." },
        { t: "transform", how: "singular", from: "Prendiamo del pane.", a: "Prendo del pane.", also: ["Io prendo del pane."], en: "I'll take some bread." },
        {
          t: "transform",
          how: "informal",
          from: "Paga con la carta?",
          a: "Paghi con la carta?",
          also: ["Tu paghi con la carta?"],
          en: "Are you paying by card? (informal)"
        },
        {
          t: "transform",
          how: "negative",
          from: "Al mercato compro il pesce.",
          a: "Al mercato non compro il pesce.",
          en: "I don't buy fish at the market.",
          also: ["Non compro il pesce al mercato."]
        }
      ]
    },
    {
      id: "a1-15",
      title: "Posso provarlo?",
      subtitle: "Clothes, colours and sizes",
      goals: ["Name clothes and say what someone is wearing", "Say the colour of something", "Point things out with questo and quello", "Ask for a size, try something on and ask the price", "Say 'it' and 'them' with lo, la, li, le"],
      qlang: "it",
      fields: [
        { en: "clothes", from: 0, to: 17 },
        { en: "colours", from: 18, to: 29 },
        { en: "size and fit", from: 30, to: 42 }
      ],
      vocab: [
        ["i vestiti", "clothes", "Compro i vestiti in centro.", "I buy clothes in the centre."],
        ["la maglietta", "T-shirt", "Questa maglietta è bella.", "This T-shirt is nice."],
        ["i pantaloni", "trousers, pants", "Questi pantaloni sono grandi.", "These trousers are big."],
        ["le scarpe", "shoes", "Quanto costano queste scarpe?", "How much do these shoes cost?"],
        ["la giacca", "jacket", "Quella giacca è cara.", "That jacket is expensive."],
        ["la camicia", "shirt", "La camicia bianca? La metto domani.", "The white shirt? I'll wear it tomorrow."],
        ["il maglione", "sweater / jumper", "Il maglione rosso è molto caldo.", "The red sweater is very warm."],
        ["la gonna", "skirt", "Questa gonna è troppo corta.", "This skirt is too short."],
        ["gli stivali", "boots", "Questi stivali marroni sono comodi.", "These brown boots are comfortable."],
        ["la sciarpa", "scarf", "Questa sciarpa è un regalo per Ana.", "This scarf is a present for Ana."],
        ["il cappello", "hat", "Tom porta un cappello blu.", "Tom is wearing a blue hat."],
        ["il vestito", "dress", "Giulia mette un vestito rosso per la festa.", "Giulia puts on a red dress for the party."],
        ["la borsa", "bag", "La borsa di Sara è nera.", "Sara's bag is black."],
        ["un paio di", "a pair of", "Vorrei un paio di scarpe nere.", "I'd like a pair of black shoes."],
        ["i jeans", "jeans", "Il sabato Marco porta sempre i jeans.", "On Saturdays Marco always wears jeans."],
        ["l'abbigliamento", "clothing", "In questa via ci sono tre negozi di abbigliamento.", "In this street there are three clothes shops."],
        ["la cintura", "belt", "Questa cintura è troppo lunga.", "This belt is too long."],
        ["il cappotto", "coat", "Il cappotto grigio costa novanta euro.", "The grey coat costs ninety euros."],
        ["rosso", "red", "Vorrei delle mele rosse.", "I'd like some red apples."],
        ["verde", "green", "Preferisco la giacca verde.", "I prefer the green jacket."],
        ["blu", "blue", "Ho due magliette blu.", "I have two blue T-shirts."],
        ["rosa", "pink", "Laura ha una borsa rosa.", "Laura has a pink bag."],
        ["marrone", "brown", "Daniel ha un cappotto marrone.", "Daniel has a brown coat."],
        ["giallo", "yellow", "Chiara porta una maglietta gialla.", "Chiara is wearing a yellow T-shirt."],
        ["viola", "purple", "Elena porta una gonna viola.", "Elena is wearing a purple skirt."],
        ["grigio", "grey", "Franco cerca dei pantaloni grigi.", "Franco is looking for some grey trousers."],
        ["arancione", "orange", "Questa giacca arancione è bella, ma cara.", "This orange jacket is nice, but expensive."],
        ["azzurro", "light blue", "Pablo prova una camicia azzurra.", "Pablo tries on a light blue shirt."],
        ["il colore", "colour", "Di che colore è la tua borsa?", "What colour is your bag?"],
        ["beige", "beige", "Silvia porta un cappotto beige.", "Silvia is wearing a beige coat."],
        ["la taglia", "size (clothes)", "Che taglia porta, signora?", "What size do you take, madam?"],
        ["il camerino", "fitting room", "Il camerino è in fondo a destra.", "The fitting room is at the back on the right."],
        ["provare", "to try on", "Posso provare questi pantaloni?", "Can I try these trousers on?"],
        ["stretto", "tight / narrow", "Questi pantaloni sono un po' stretti.", "These trousers are a bit tight."],
        ["largo", "loose / wide", "Il maglione è troppo largo.", "The sweater is too loose."],
        ["lo sconto", "discount", "C'è uno sconto del venti per cento.", "There is a twenty per cent discount."],
        ["comodo", "comfortable", "Queste scarpe sono molto comode.", "These shoes are very comfortable."],
        ["scomodo", "uncomfortable", "Gli stivali neri sono scomodi.", "The black boots are uncomfortable."],
        ["cambiare", "to change, to exchange", "Il maglione è stretto: lo cambio.", "The sweater is tight: I'll exchange it."],
        ["spendere", "to spend (money)", "Non voglio spendere molto per un regalo.", "I don't want to spend a lot on a present."],
        ["il numero", "size (of shoes)", "Per le scarpe porto il numero quaranta.", "For shoes I take a size forty."],
        ["i saldi", "the sales", "I saldi cominciano a luglio.", "The sales start in July."],
        ["stare bene", "to suit, to fit (of clothes)", "Questa giacca ti sta molto bene.", "This jacket suits you very well."]
      ],
      grammar: [
        {
          h: "This and that: questo, quello",
          table: [
            ["il negozio", "quel negozio", "quei negozi"],
            ["lo studente", "quello studente", "quegli studenti"],
            ["l'albergo", "quell'albergo", "quegli alberghi"],
            ["la giacca", "quella giacca", "quelle giacche"],
            ["l'amica", "quell'amica", "quelle amiche"]
          ],
          tcols: "iii",
          body: "**Questo** (*this*) is a normal four-form adjective: **questo, questa, questi, queste**. It goes before the noun: **questa giacca**, **questi pantaloni**. Before a vowel you can also write **quest'**: **quest'anno**.\n\n**Quello** (*that*) is trickier: before a noun its endings copy the word for *the*. If you would say **il negozio**, say **quel negozio**; if you would say **lo studente**, say **quello studente**, and so on, as in the table. So **quello** has seven forms before a noun: **quel, quello, quell', quella, quei, quegli, quelle**.\n\n**Bello** before a noun takes the same endings as **quello**: **bel tempo**, **bei pantaloni**, **un bell'albergo**. After the noun or after **è** it is a normal adjective: **la giacca è bella**.\n\nIn shops you also hear **volevo** + infinitive or noun: **Volevo vedere la sciarpa verde in vetrina**. It is a past form used as a fixed phrase, and it is as polite as **vorrei**.",
          examples: [
            ["Questa camicia è bella, ma quella giacca è cara.", "This shirt is nice, but that jacket is expensive."],
            ["Quei jeans sono troppo stretti.", "Those jeans are too tight."],
            ["Quegli stivali sono di Giulia.", "Those boots are Giulia's."],
            ["Queste scarpe rosse costano troppo.", "These red shoes cost too much."]
          ]
        },
        {
          h: "Colours",
          table: [["rosso", "rossa", "rossi", "rosse"], ["nero", "nera", "neri", "nere"], ["bianco", "bianca", "bianchi", "bianche"], ["verde", "verde", "verdi", "verdi"], ["blu", "blu", "blu", "blu"]],
          tcols: "iiii",
          body: "Colours agree like other adjectives (**rosso, rossa, rossi, rosse**; **verde, verdi**) and come after the noun; **blu** never changes.\n\nThere are three kinds of colour. Four forms, like **rosso**: **bianco**, **nero**, **giallo**, **grigio** and **azzurro** (**bianco** gives **bianchi, bianche**, and **grigio** gives **grigi, grigie**). Two forms, like **verde**: **marrone** and **arancione**, with **-e** in the singular and **-i** in the plural: **le scarpe marroni**. One form, like **blu**: **rosa**, **viola** and also **beige** never change: **due borse rosa**.\n\nTo ask the colour, say **Di che colore è?** for one thing and **Di che colore sono?** for more than one.\n\nSome clothes are plural in Italian, like **i pantaloni** and **le scarpe**, so you ask **Quanto costano?**, not **Quanto costa?**: **Quanto costano le scarpe nere?**",
          examples: [
            ["Laura porta una gonna gialla.", "Laura is wearing a yellow skirt."],
            ["Cerco delle scarpe marroni.", "I'm looking for some brown shoes."],
            ["Vorrei quei jeans blu.", "I'd like those blue jeans."],
            ["Di che colore sono i tuoi stivali?", "What colour are your boots?"]
          ]
        },
        {
          h: "It and them: lo, la, li, le",
          table: [
            ["lo", "him, it (masculine)", "Il maglione? Lo prendo."],
            ["la", "her, it (feminine)", "La giacca? La provo."],
            ["li", "them (masculine)", "I pantaloni? Li compro."],
            ["le", "them (feminine)", "Le scarpe? Le prendo."],
            ["provarlo, provarla, provarli, provarle", "to try it, them on", "La gonna? Posso provarla?"],
            ["mi, ti, ci, vi", "me, you, us, you (plural)", "Mi chiami stasera? Ti vedo domani."]
          ],
          tcols: "iei",
          beyond: true,
          body: "**Lo**, **la**, **li** and **le** replace a noun you have already named, and they go **before** the verb: **Il maglione? Lo prendo.** **Lo** and **li** are for masculine nouns, **la** and **le** for feminine ones. In the negative, **non** goes before the pronoun: **non la compro**.\n\nWith **potere**, **volere** and **dovere** + infinitive, the pronoun can join the end of the infinitive, which loses its **-e**: **posso provarlo**. Or it goes before the modal verb: **lo posso provare**. Both mean the same. Now **Non lo so** is clear: *I don't know (it)*.\n\n**Mi** (*me*), **ti** (*you*), **ci** (*us*) and **vi** (*you*, plural) also go before the verb: **Mi chiami stasera?**, **Ti vedo domani**. The formal *you* is **La**, which is **la** with a capital letter: **La chiamo domani**. You have already met these little words in fixed phrases (**Mi dica**, **Ci vediamo domani**, **Vi aspettiamo**); with **piacere** they mean *to me, to you*, and there the formal *to you* is **Le**, not **La**: **Mi piace**, **Ti piace?**, **Le piace?**",
          examples: [
            ["Questo cappotto è bello: posso provarlo?", "This coat is nice: can I try it on?"],
            ["Le scarpe gialle? No, non le compro.", "The yellow shoes? No, I'm not buying them."],
            ["Ciao Marco, ti chiamo domani mattina.", "Hi Marco, I'll call you tomorrow morning."]
          ]
        }
      ],
      phrases: [
        ["Scusi, dov'è il camerino?", "Excuse me, where is the fitting room?"],
        ["Avete questa camicia in blu?", "Have you got this shirt in blue?"],
        ["Che numero porta, signore?", "What shoe size do you take, sir?"],
        ["Posso provare queste scarpe?", "Can I try on these shoes?"],
        ["Questa giacca è troppo stretta.", "This jacket is too tight."],
        ["Il cappotto è un po' largo.", "The coat is a bit loose."],
        ["Quanto costano quei pantaloni grigi?", "How much are those grey trousers?"],
        ["C'è uno sconto sulle scarpe?", "Is there a discount on the shoes?"],
        ["Mi piace, la prendo.", "I like it, I'll take it."],
        ["Mi dispiace, è troppo caro.", "I'm sorry, it's too expensive."],
        ["Di che colore è la sciarpa?", "What colour is the scarf?"],
        ["Questo colore ti sta bene.", "This colour suits you."],
        ["Posso pagare con la carta?", "Can I pay by card?"],
        ["Questi jeans sono stretti e scomodi.", "These jeans are tight and uncomfortable."],
        ["Preferisco quella borsa bianca.", "I prefer that white bag."],
        ["Cerco un paio di stivali neri.", "I'm looking for a pair of black boots."],
        ["Che cosa metti stasera?", "What are you wearing tonight?"],
        ["Quei jeans sono troppo cari.", "Those jeans are too expensive."],
        ["Durante i saldi spendo sempre troppo.", "During the sales I always spend too much."],
        ["Questa borsa è economica e bella.", "This bag is cheap and nice."],
        ["Che taglia porta, signore?", "What size do you take, sir?"],
        ["Queste scarpe? Che numero ha?", "These shoes? What size do you take?"]
      ],
      dialogue: {
        title: "Un regalo per Ana",
        setting: "Pablo and Giulia stop in front of a shop window in the centre: Ana's birthday is on Thursday.",
        cast: { Pablo: "m", Giulia: "f" },
        lines: [
          ["Pablo", "Giulia, giovedì è il compleanno di Ana. Che cosa compro?", "Giulia, Ana's birthday is on Thursday. What shall I buy?"],
          ["Giulia", "Guarda, ci sono i saldi! Ad Ana piacciono le cose verdi e blu.", "Look, the sales are on! Ana likes green and blue things."],
          ["Pablo", "Ti piace quella gonna verde?", "Do you like that green skirt?"],
          ["Giulia", "È bella, ma Ana non porta mai la gonna.", "It's nice, but Ana never wears a skirt."],
          ["Pablo", "E quel cappello blu? O quegli stivali marroni?", "And that blue hat? Or those brown boots?"],
          ["Giulia", "Quanto costano gli stivali?", "How much are the boots?"],
          ["Pablo", "Costano novanta euro. Sono troppo cari.", "They cost ninety euros. They're too expensive."],
          ["Giulia", "Guarda questa sciarpa verde: è bella, perfetta per Ana.", "Look at this green scarf: it's pretty, perfect for Ana."],
          ["Pablo", "Sì, mi piace. Quanto costa?", "Yes, I like it. How much is it?"],
          ["Giulia", "Costa venticinque euro, ma con lo sconto costa diciotto. È economica!", "It costs twenty-five euros, but with the discount it costs eighteen. It's cheap!"],
          ["Pablo", "Perfetto, la prendo. E per me? Quella camicia azzurra? E quei pantaloni bianchi?", "Perfect, I'll take it. And for me? That light blue shirt? And those white trousers?"],
          ["Giulia", "La camicia sì, è molto bella. Ma i pantaloni bianchi no: li preferisco neri. Entriamo!", "The shirt, yes, it's very nice. But not the white trousers: I prefer them black. Let's go in!"]
        ],
        questions: [
          { q: "Quando è il compleanno di Ana?", options: ["Sabato", "Lunedì", "Giovedì"], a: 2, en: "When is Ana's birthday?" },
          {
            q: "Quali colori piacciono ad Ana?",
            options: ["Il rosso e il nero", "Il bianco e il grigio", "Il verde e il blu"],
            a: 2,
            en: "Which colours does Ana like?"
          },
          {
            q: "Perché Giulia non vuole la gonna per Ana?",
            options: ["Perché Ana non porta mai la gonna", "Perché è brutta", "Perché è cara"],
            a: 0,
            en: "Why doesn't Giulia want the skirt for Ana?"
          },
          { q: "Quanto costano gli stivali?", options: ["18 euro", "25 euro", "90 euro"], a: 2, en: "How much are the boots?" },
          { q: "Di che colore sono gli stivali?", options: ["Neri", "Blu", "Marroni"], a: 2, en: "What colour are the boots?" },
          {
            q: "Com'è la sciarpa?",
            options: ["Grande e cara", "Bella, perfetta per Ana", "Stretta e scomoda"],
            a: 1,
            evidence: "è bella, perfetta per Ana",
            why: { "Stretta e scomoda": "Giulia dice che è bella e perfetta per Ana.", "Grande e cara": "Non è cara: con lo sconto costa diciotto euro, è economica." },
            en: "What is the scarf like?"
          }
        ],
        order: [[5, 10]]
      },
      drills: [
        { q: "___ stivali sono comodi.", a: "Quegli", options: ["Quelle", "Quei", "Quegli"], en: "Those boots are comfortable.", g: 0, base: "quello", typed: true },
        { q: "___ amica è francese.", a: "Quell'", options: ["Quel", "Quell'", "Quelle"], en: "That friend is French.", g: 0, base: "quello", typed: true },
        { q: "___ cappello blu è caro.", a: "Quel", options: ["Quello", "Quei", "Quel"], en: "That blue hat is expensive.", g: 0, base: "quello", typed: true },
        {
          q: "___ maglietta gialla è di Chiara.",
          a: "Quella",
          options: ["Quel", "Quelle", "Quella"],
          en: "That yellow T-shirt is Chiara's.",
          g: 0,
          base: "quello",
          typed: true
        },
        { q: "Mi piacciono ___ scarpe nere.", a: "quelle", options: ["quegli", "quelle", "quei"], en: "I like those black shoes.", g: 0, base: "quello", typed: true },
        { q: "___ jeans sono di Marco.", a: "Quei", options: ["Quei", "Quegli", "Quelle"], en: "Those jeans are Marco's.", g: 0, base: "quello", typed: true },
        {
          q: "___ albergo in piazza è nuovo.",
          a: "Quell'",
          options: ["Quella", "Quell'", "Quello"],
          en: "That hotel in the square is new.",
          g: 0,
          base: "quello",
          typed: true
        },
        {
          q: "___ studenti parlano inglese.",
          a: "Quegli",
          options: ["Quei", "Quelle", "Quegli"],
          en: "Those students speak English.",
          g: 0,
          base: "quello",
          typed: true
        },
        { q: "Chi è ___ studente?", a: "quello", options: ["quegli", "quello", "quel"], en: "Who is that student?", g: 0, base: "quello", typed: true },
        { q: "___ negozio di scarpe è nuovo.", a: "Quel", options: ["Quello", "Quel", "Quell'"], en: "That shoe shop is new.", g: 0, base: "quello", typed: true },
        {
          q: "___ maglione è troppo largo.",
          a: "Questo",
          options: ["Questa", "Questo", "Questi"],
          en: "This sweater is too loose.",
          g: 0,
          base: "questo",
          typed: true
        },
        {
          q: "Mi piace ___ camicia azzurra.",
          a: "questa",
          options: ["questo", "queste", "questa"],
          en: "I like this light blue shirt.",
          g: 0,
          base: "questo",
          typed: true
        },
        {
          q: "Quanto costano ___ stivali?",
          a: "questi",
          options: ["questo", "queste", "questi"],
          en: "How much do these boots cost?",
          g: 0,
          base: "questo",
          typed: true
        },
        {
          q: "___ gonne sono troppo corte.",
          a: "Queste",
          options: ["Queste", "Questi", "Questa"],
          en: "These skirts are too short.",
          g: 0,
          base: "questo",
          typed: true
        },
        { q: "Marco ha un ___ cappotto.", a: "bel", options: ["bella", "bello", "bel"], en: "Marco has a nice coat.", g: 0, base: "bello", typed: true },
        {
          q: "Il nonno di Chiara ha i capelli ___.",
          a: "grigi",
          options: ["grigio", "grigi", "grigia"],
          en: "Chiara's grandfather has grey hair.",
          g: 1,
          base: "grigio",
          typed: true
        },
        { q: "Sara compra una borsa ___.", a: "rossa", options: ["rosse", "rossa", "rosso"], en: "Sara buys a red bag.", g: 1, base: "rosso", typed: true },
        { q: "Mi piacciono gli stivali ___.", a: "rossi", options: ["rosse", "rosso", "rossi"], en: "I like the red boots.", g: 1, base: "rosso", typed: true },
        {
          q: "Paola cerca delle scarpe ___.",
          a: "rosse",
          options: ["rosse", "rossa", "rossi"],
          en: "Paola is looking for some red shoes.",
          g: 1,
          base: "rosso",
          typed: true
        },
        { q: "Tom ha un cappotto ___.", a: "nero", options: ["nera", "neri", "nero"], en: "Tom has a black coat.", g: 1, base: "nero", typed: true },
        { q: "La gonna di Elena è ___.", a: "nera", options: ["nero", "nera", "nere"], en: "Elena's skirt is black.", g: 1, base: "nero", typed: true },
        { q: "Marco porta i pantaloni ___.", a: "neri", options: ["nero", "neri", "nere"], en: "Marco is wearing black trousers.", g: 1, base: "nero", typed: true },
        {
          q: "Queste scarpe ___ sono comode.",
          a: "nere",
          options: ["nere", "nera", "neri"],
          en: "These black shoes are comfortable.",
          g: 1,
          base: "nero",
          typed: true
        },
        {
          q: "Franco porta un cappello ___.",
          a: "bianco",
          options: ["bianchi", "bianco", "bianca"],
          en: "Franco is wearing a white hat.",
          g: 1,
          base: "bianco",
          typed: true
        },
        { q: "Vorrei una camicia ___.", a: "bianca", options: ["bianco", "bianca", "bianche"], en: "I'd like a white shirt.", g: 1, base: "bianco", typed: true },
        { q: "Ana ha due vestiti ___.", a: "bianchi", options: ["bianchi", "bianci", "bianche"], en: "Ana has two white dresses.", g: 1, base: "bianco", typed: true },
        {
          q: "Le magliette ___ sono in offerta.",
          a: "bianche",
          options: ["bianchi", "bianche", "bianca"],
          en: "The white T-shirts are on offer.",
          g: 1,
          base: "bianco",
          typed: true
        },
        {
          q: "Chiara porta una sciarpa ___.",
          a: "verde",
          options: ["verde", "verdi", "verda"],
          en: "Chiara is wearing a green scarf.",
          g: 1,
          base: "verde",
          typed: true
        },
        {
          q: "I pantaloni ___ sono troppo stretti.",
          a: "verdi",
          options: ["verdo", "verdi", "verde"],
          en: "The green trousers are too tight.",
          g: 1,
          base: "verde",
          typed: true
        },
        { q: "Le scarpe ___ sono di Ana.", a: "blu", options: ["blu", "blui", "blue"], en: "The blue shoes are Ana's.", g: 1, base: "blu", typed: true },
        {
          q: "Cerco degli stivali ___.",
          a: "marroni",
          options: ["marrone", "marrona", "marroni"],
          en: "I'm looking for some brown boots.",
          g: 1,
          base: "marrone",
          typed: true
        },
        {
          q: "Quella gonna viola è bella: posso ___?",
          a: "provarla",
          options: ["provarla", "provarle", "provarlo"],
          en: "That purple skirt is nice: can I try it on?",
          g: 2
        },
        { q: "Quella sciarpa è bella: ___ prendo.", a: "la", options: ["le", "lo", "la"], en: "That scarf is nice: I'll take it.", g: 2 },
        { q: "Gli stivali marroni? Non ___ porto mai.", a: "li", options: ["li", "lo", "le"], en: "The brown boots? I never wear them.", g: 2 },
        { q: "Le magliette rosa? ___ cambio domani.", a: "Le", options: ["Le", "La", "Li"], en: "The pink T-shirts? I'll exchange them tomorrow.", g: 2 },
        {
          q: "Queste gonne sono belle: voglio ___.",
          a: "provarle",
          options: ["provarle", "provarla", "provarli"],
          en: "These skirts are nice: I want to try them on.",
          g: 2
        },
        { q: "Ana, ___ chiami domani?", a: "mi", options: ["ti", "mi", "me"], en: "Ana, will you call me tomorrow? (informal)", g: 2 },
        { q: "Ciao Laura, ___ aspetto al bar.", a: "ti", options: ["ti", "te", "vi"], en: "Hi Laura, I'll wait for you at the bar. (informal)", g: 2 },
        { q: "Marco e Paola ___ invitano alla festa.", a: "ci", options: ["noi", "ci", "vi"], en: "Marco and Paola are inviting us to the party.", g: 2 },
        { q: "Ragazzi, ___ chiamo domani mattina.", a: "vi", options: ["ti", "vi", "voi"], en: "Guys, I'll call you (plural) tomorrow morning.", g: 2 },
        { q: "Signora, ___ aspetto alla cassa.", a: "La", options: ["Li", "La", "Ti"], en: "Madam, I'll wait for you at the till. (formal)", g: 2 },
        { q: "La borsa nera? Sara ___ porta sempre.", a: "la", options: ["le", "la", "lo"], en: "The black bag? Sara always carries it.", g: 2 },
        { q: "Le scarpe sono strette: ___ posso cambiare?", a: "le", options: ["li", "la", "le"], en: "The shoes are tight: can I exchange them?", g: 2 },
        {
          q: "Questi stivali sono belli: posso ___?",
          a: "provarli",
          options: ["provarli", "provarle", "provarlo"],
          en: "These boots are nice: can I try them on?",
          g: 2
        },
        { q: "Mi piacciono ___ scarpe rosse.", a: "queste", options: ["queste", "questi", "questo"], en: "I like these red shoes.", g: 0 },
        {
          q: "Buongiorno, ___ vedere la giacca nera in vetrina.",
          a: "volevo",
          options: ["volevo", "volere", "vuoi"],
          en: "Good morning, I wanted to see the black jacket in the window.",
          g: 0
        },
        {
          q: "Scusi, ___ provare queste scarpe marroni.",
          a: "volevo",
          options: ["volevo", "vuole", "volere"],
          en: "Excuse me, I wanted to try on these brown shoes.",
          g: 0
        },
        { q: "Buonasera, ___ un paio di jeans blu.", a: "volevo", options: ["volevo", "voglio", "volere"], en: "Good evening, I wanted a pair of blue jeans.", g: 0 },
        { q: "___ vedere quel cappello grigio, per favore.", a: "Volevo", options: ["Volevo", "Vuoi", "Volere"], en: "I wanted to see that grey hat, please.", g: 0 },
        {
          q: "Buongiorno, ___ cambiare questa camicia: è troppo stretta.",
          a: "volevo",
          options: ["volevo", "vuoi", "vuole"],
          en: "Good morning, I wanted to change this shirt: it's too tight.",
          g: 0
        },
        {
          q: "Senta, ___ sapere il prezzo di quella borsa.",
          a: "volevo",
          options: ["volevo", "volere", "vuole"],
          en: "Excuse me, I wanted to know the price of that bag.",
          g: 0
        },
        {
          q: "Buongiorno, ___ una sciarpa rossa per un regalo.",
          a: "volevo",
          options: ["volevo", "vuoi", "volere"],
          en: "Good morning, I wanted a red scarf for a present.",
          g: 0
        },
        { q: "Scusi, ___ provare la taglia M.", a: "volevo", options: ["volevo", "vuole", "vuoi"], en: "Excuse me, I wanted to try size M.", g: 0 },
        {
          q: "La giacca è bella, ma non ___ posso comprare: è cara.",
          a: "la",
          options: ["la", "le", "lo"],
          en: "The jacket is nice, but I can't buy it: it's expensive.",
          g: 2
        },
        {
          q: "I jeans blu? Voglio ___ subito.",
          a: "provarli",
          options: ["provarli", "provarlo", "provarle"],
          en: "The blue jeans? I want to try them on straight away.",
          g: 2
        },
        {
          q: "Signora Rossi, un signore ___ cerca in segreteria.",
          a: "La",
          options: ["Le", "Ti", "La"],
          en: "Mrs Rossi, a gentleman is looking for you in the office. (formal)",
          g: 2
        },
        { q: "Marco, ___ aspetti dopo la lezione?", a: "mi", options: ["ci", "vi", "mi"], en: "Marco, will you wait for me after the lesson? (informal)", g: 2 },
        { q: "Signora, un momento: ___ servo subito.", a: "La", options: ["Ti", "La", "Le"], en: "Madam, one moment: I'll serve you right away. (formal)", g: 2 },
        {
          q: "Signore, la giacca è pronta: ___ aspettiamo in negozio.",
          a: "La",
          options: ["Lo", "Ti", "La"],
          en: "Sir, the jacket is ready: we're waiting for you in the shop. (formal)",
          g: 2
        },
        {
          q: "Giulia e Sara, ___ vedo stasera al bar?",
          a: "vi",
          options: ["ti", "vi", "li"],
          en: "Giulia and Sara, will I see you (plural) at the bar this evening?",
          g: 2
        },
        {
          q: "Signora, ___ vediamo domani al ristorante?",
          a: "La",
          options: ["La", "Vi", "Ti"],
          en: "Madam, will we see you at the restaurant tomorrow? (formal)",
          g: 2
        },
        {
          q: "Buongiorno, signora. ___ chiamo per la prenotazione.",
          a: "La",
          options: ["Ti", "La", "Vi"],
          en: "Good morning, madam. I'm calling you about the booking. (formal)",
          g: 2
        },
        {
          q: "Sara e Marco, ___ aspettate davanti alla scuola?",
          a: "ci",
          options: ["vi", "ci", "li"],
          en: "Sara and Marco, will you (plural) wait for us in front of the school?",
          g: 2
        },
        { q: "Tom, ___ chiamo stasera dopo il lavoro.", a: "ti", options: ["lo", "vi", "ti"], en: "Tom, I'll call you this evening after work. (informal)", g: 2 },
        { q: "Signora, ___ posso chiamare domani?", a: "La", options: ["ti", "La", "le"], en: "Madam, can I call you tomorrow? (formal)", g: 2 },
        {
          q: "Professore, ___ invito alla mia festa sabato.",
          a: "La",
          options: ["ti", "vi", "La"],
          en: "Professor, I'm inviting you to my party on Saturday. (formal)",
          g: 2
        },
        {
          q: "___ pantaloni grigi sono comodi, ma un po' lunghi.",
          a: "Questi",
          options: ["Queste", "Questi", "Questa"],
          en: "These grey trousers are comfortable, but a bit long.",
          g: 0,
          base: "questo",
          typed: true
        },
        { q: "Laura ha due borse ___.", a: "rosa", options: ["rose", "rosi", "rosa"], en: "Laura has two pink bags.", g: 1, base: "rosa", typed: true },
        {
          q: "Ti piacciono le borse ___?",
          a: "viola",
          options: ["viole", "violi", "viola"],
          en: "Do you like the purple bags? (informal)",
          g: 1,
          base: "viola",
          typed: true
        },
        {
          q: "Roberto compra due maglioni ___.",
          a: "blu",
          options: ["blui", "blue", "blu"],
          en: "Roberto is buying two blue sweaters.",
          g: 1,
          base: "blu",
          typed: true
        },
        {
          q: "Di che colore è la camicia di Pablo? È ___.",
          a: "azzurra",
          options: ["azzurro", "azzurre", "azzurra"],
          en: "What colour is Pablo's shirt? It's light blue.",
          g: 1,
          base: "azzurro",
          typed: true
        },
        { q: "Luigi porta un cappello ___.", a: "rosa", options: ["roso", "rosa", "rosi"], en: "Luigi is wearing a pink hat.", g: 1, base: "rosa", typed: true },
        {
          q: "Il vestito ___ di Elena è molto bello.",
          a: "viola",
          options: ["violo", "viola", "viole"],
          en: "Elena's purple dress is very nice.",
          g: 1,
          base: "viola",
          typed: true
        },
        {
          q: "Mi piacciono queste scarpe ___, ma sono un po' strette.",
          a: "beige",
          options: ["beigi", "beiges", "beige"],
          en: "I like these beige shoes, but they're a bit tight.",
          g: 1,
          base: "beige",
          typed: true
        },
        {
          q: "Prendo ___ maglione rosso, grazie.",
          a: "questo",
          options: ["questa", "queste", "questo"],
          en: "I'll take this red jumper, thanks.",
          g: 0,
          base: "questo",
          typed: true
        },
        {
          q: "___ borsa marrone costa trenta euro.",
          a: "Questa",
          options: ["Questo", "Questi", "Questa"],
          en: "This brown bag costs thirty euros.",
          g: 0,
          base: "questo",
          typed: true
        },
        {
          q: "Ti sta bene ___ giacca verde.",
          a: "questa",
          options: ["queste", "questa", "questi"],
          en: "This green jacket suits you. (informal)",
          g: 0,
          base: "questo",
          typed: true
        },
        {
          q: "Il cappotto marrone? Non ___ compro: costa troppo.",
          a: "lo",
          options: ["la", "li", "lo"],
          en: "The brown coat? I'm not buying it: it costs too much.",
          g: 2
        },
        { q: "Questo vestito rosso mi piace: ___ prendo.", a: "lo", options: ["li", "lo", "la"], en: "I like this red dress: I'll take it.", g: 2 },
        {
          q: "Il maglione grigio? Posso ___ in camerino?",
          a: "provarlo",
          options: ["provarla", "provarlo", "provarli"],
          en: "The grey jumper? Can I try it on in the fitting room?",
          g: 2
        },
        { q: "Mi piace ___ zaino nero.", a: "quello", options: ["quell'", "quel", "quello"], en: "I like that black rucksack.", g: 0 },
        { q: "Quanto costa ___ borsa gialla?", a: "quella", options: ["quelle", "quell'", "quella"], en: "How much is that yellow bag?", g: 0 },
        { q: "Ti piacciono ___ cappelli rosa?", a: "quei", options: ["quegli", "quelli", "quei"], en: "Do you like those pink hats? (informal)", g: 0 },
        { q: "Laura compra ___ magliette arancioni.", a: "quelle", options: ["quella", "quelle", "quei"], en: "Laura is buying those orange T-shirts.", g: 0 }
      ],
      pratica: {
        title: "In un negozio di abbigliamento",
        setting: "Inside the shop, Pablo buys the green scarf for Ana and tries on a shirt for himself.",
        cast: { Commesso: "m", Pablo: "m" },
        learner: "Pablo",
        lines: [
          ["Commesso", "Buongiorno, mi dica.", "Good morning, how can I help you?"],
          ["Pablo", "Buongiorno. Volevo vedere la sciarpa in vetrina. È un regalo.", "Good morning. I wanted to see the scarf in the window. It's a present."],
          ["Commesso", "Ecco. Ci sono tre colori: verde, blu e grigio. Quale preferisce?", "Here it is. There are three colours: green, blue and grey. Which do you prefer?"],
          ["Pablo", "Verde, per favore. E quella camicia azzurra? Posso provarla?", "Green, please. And that light blue shirt? Can I try it on?"],
          ["Commesso", "Certo, è una L. Il camerino è lì, a sinistra.", "Of course, it's an L. The fitting room is there, on the left."],
          ["Pablo", "Scusi, la L è troppo larga. Ha la taglia M?", "Excuse me, the L is too big. Do you have size M?"],
          ["Commesso", "Sì, ecco la M. Le sta bene?", "Yes, here's the M. Does it fit you?"],
          ["Pablo", "Sì, è comoda. Quanto costa con lo sconto?", "Yes, it's comfortable. How much is it with the discount?"],
          ["Commesso", "Costa quaranta euro, con lo sconto ventotto. Con la sciarpa sono quarantasei euro.", "It costs forty euros, twenty-eight with the discount. With the scarf it's forty-six euros."],
          ["Pablo", "Bene, prendo la camicia e la sciarpa e pago con la carta. Grazie!", "Good, I'll take the shirt and the scarf and pay by card. Thank you!"]
        ],
        phrases: [
          ["Saying what you are looking for", "Volevo vedere la sciarpa verde in vetrina.", "I wanted to see the green scarf in the window."],
          ["Saying you are just looking", "Do solo un'occhiata, grazie.", "I'm just having a look, thanks."],
          ["Asking for a colour", "Ha questa giacca in grigio?", "Do you have this jacket in grey?"],
          ["Asking for a size", "Ha una taglia più piccola?", "Do you have a smaller size?"],
          ["Asking to try something on", "Posso provarlo nel camerino?", "Can I try it on in the fitting room?"],
          ["Saying it is too tight or too big", "Questa camicia è troppo stretta.", "This shirt is too tight."],
          ["Asking the price and the reduction", "Quanto costa? C'è uno sconto?", "How much is it? Is there a discount?"],
          ["Saying you take it or leave it", "No, grazie, non la prendo.", "No, thanks, I won't take it."]
        ],
        tf: [
          ["Pablo vuole vedere la sciarpa in vetrina.", true, "Pablo wants to see the scarf in the window.", 1],
          ["La sciarpa è un regalo.", true, "The scarf is a present.", 1],
          ["La sciarpa c'è in quattro colori.", false, "The scarf comes in four colours.", 2],
          ["Pablo preferisce la sciarpa grigia.", false, "Pablo prefers the grey scarf.", 3],
          ["Pablo vuole provare una camicia azzurra.", true, "Pablo wants to try on a light blue shirt.", 3],
          ["Il camerino è a destra.", false, "The fitting room is on the right.", 4],
          ["La camicia M è scomoda.", false, "The M shirt is uncomfortable.", 7],
          ["Pablo paga 40 euro in tutto.", false, "Pablo pays 40 euros in all.", 8]
        ],
        order: [[4, 8]]
      },
      realia: [
        {
          type: "signs",
          title: "Saldi in vetrina",
          lines: ["SALDI! SCONTI FINO AL 30% SU TUTTO", "GIACCHE E CAPPOTTI: PRIMA 100 EURO, ADESSO 70 EURO", "SALDI FINO AL 31 AGOSTO", "I VESTITI IN SALDO NON SI CAMBIANO"],
          en: "Sales in the window\nSALES! UP TO 30% OFF EVERYTHING\nJACKETS AND COATS: WAS 100 EUROS, NOW 70 EUROS\nSALES UNTIL 31 AUGUST\nSALE CLOTHES CANNOT BE EXCHANGED",
          tf: [
            ["Ci sono sconti fino al 30%.", true, "There are discounts of up to 30%.", "SALDI! SCONTI FINO AL 30% SU TUTTO"],
            ["Lo sconto è solo sulle giacche.", false, "The discount is only on jackets.", "SALDI! SCONTI FINO AL 30% SU TUTTO"],
            ["C'è uno sconto del 50%.", false, "There is a 50% discount.", "SALDI! SCONTI FINO AL 30% SU TUTTO"],
            ["Adesso i cappotti costano 70 euro.", true, "Now the coats cost 70 euros.", "PRIMA 100 EURO, ADESSO 70 EURO"],
            ["Sui cappotti lo sconto è di 30 euro.", true, "On the coats the discount is 30 euros.", "PRIMA 100 EURO, ADESSO 70 EURO"],
            ["Adesso le giacche costano 30 euro.", false, "Now the jackets cost 30 euros.", "PRIMA 100 EURO, ADESSO 70 EURO"],
            ["I saldi finiscono il 31 agosto.", true, "The sales end on 31 August.", "SALDI FINO AL 31 AGOSTO"],
            ["I saldi finiscono a luglio.", false, "The sales end in July.", "SALDI FINO AL 31 AGOSTO"]
          ]
        },
        {
          type: "notice",
          title: "Prezzo e taglia",
          lines: ["CAMICIA", "Taglia: M", "Colore: azzurro", "Prezzo: 40 euro", "Saldi: 28 euro", "Lavare a 30°"],
          en: "Price and size\nSHIRT\nSize: M\nColour: light blue\nPrice: 40 euros\nSales: 28 euros\nWash at 30°",
          tf: [
            ["È il prezzo di una camicia.", true, "It is the price of a shirt.", "CAMICIA"],
            ["È il prezzo di una giacca.", false, "It is the price of a jacket.", "CAMICIA"],
            ["La taglia è M.", true, "The size is M.", "Taglia: M"],
            ["La taglia è L.", false, "The size is L.", "Taglia: M"],
            ["La camicia è azzurra.", true, "The shirt is light blue.", "Colore: azzurro"],
            ["La camicia è bianca.", false, "The shirt is white.", "Colore: azzurro"],
            ["Con i saldi la camicia costa 40 euro.", false, "In the sales the shirt costs 40 euros.", "Saldi: 28 euro"],
            ["La camicia si lava a 60°.", false, "The shirt is washed at 60°.", "Lavare a 30°"]
          ]
        }
      ],
      reading: {
        title: "Giacca di jeans",
        text: "Una giacca di jeans bella e comoda, perfetta per tutti i giorni. Ci sono tre colori: blu, nero e bianco. Taglie: S, M, L e XL.\n\nPrezzo: 60 euro. Con i saldi: 42 euro! La giacca sta bene con una maglietta bianca, con una gonna o con i pantaloni neri. Arriva a casa in tre giorni.\n\nPaola: La porto sempre, è molto comoda!\nFranco: È bella, ma la taglia M è un po' stretta per me.",
        en: "A nice, comfortable denim jacket, perfect for every day. There are three colours: blue, black and white. Sizes: S, M, L and XL.\n\nPrice: 60 euros. In the sales: 42 euros! The jacket goes well with a white T-shirt, with a skirt or with black trousers. It arrives at your home in three days.\n\nPaola: I wear it all the time, it's very comfortable!\nFranco: It's nice, but size M is a bit tight for me.",
        tf: [
          ["La giacca è bella e comoda.", true, "The jacket is nice and comfortable.", "bella e comoda"],
          ["La giacca c'è in quattro colori.", false, "The jacket comes in four colours.", "Ci sono tre colori"],
          ["La giacca c'è anche in rosso.", false, "The jacket also comes in red.", "blu, nero e bianco"],
          ["C'è anche la taglia XL.", true, "There is also size XL.", "Taglie: S, M, L e XL"],
          ["Con i saldi la giacca costa 42 euro.", true, "In the sales the jacket costs 42 euros.", "Con i saldi: 42 euro!"],
          ["Senza saldi la giacca costa 50 euro.", false, "Without the sales the jacket costs 50 euros.", "Prezzo: 60 euro"],
          ["La giacca arriva a casa in una settimana.", false, "The jacket arrives at your home in a week.", "Arriva a casa in tre giorni"],
          ["Per Franco la taglia M è un po' larga.", false, "For Franco size M is a bit loose.", "un po' stretta per me"]
        ],
        questions: [
          {
            q: "Com'è la giacca?",
            options: ["Grande e cara", "Stretta e scomoda", "Bella e comoda"],
            a: 2,
            evidence: "Una giacca di jeans bella e comoda",
            why: {
              "Grande e cara": "Il testo non dice che è grande, e con i saldi costa solo 42 euro.",
              "Stretta e scomoda": "Il testo dice che è comoda; solo per Franco la taglia M è un po' stretta."
            },
            en: "What is the jacket like?"
          },
          { q: "Quanti colori ci sono?", options: ["Due", "Tre", "Quattro"], a: 1, en: "How many colours are there?" },
          { q: "Quali taglie ci sono?", options: ["S, M, L e XL", "S, M e L", "Solo M e L"], a: 0, en: "Which sizes are there?" },
          { q: "Quanto costa la giacca senza i saldi?", options: ["90 euro", "42 euro", "60 euro"], a: 2, en: "How much is the jacket without the sales?" },
          { q: "Quanto costa la giacca con i saldi?", options: ["42 euro", "60 euro", "30 euro"], a: 0, en: "How much is the jacket in the sales?" },
          {
            q: "Con che cosa sta bene la giacca?",
            options: ["Con una maglietta bianca", "Con gli stivali rossi", "Con un cappotto grigio"],
            a: 0,
            en: "What does the jacket go well with?"
          }
        ]
      },
      writing: {
        prompt: "Describe what a person you can see or imagine is wearing today: four garments with their colours, and one thing you like (20-40 words).",
        words: [20, 40],
        model: "Oggi Sara porta una maglietta bianca, i jeans blu, una giacca verde e le scarpe nere. Ha anche una borsa rossa. Mi piace molto la sua borsa: è bella e grande."
      },
      writing2: {
        kind: "request",
        prompt: "Write a message to a shop: you saw a garment on its website. Ask if they have it in your size and in another colour, and how much it costs (15-30 words).",
        words: [15, 30],
        model: "Buongiorno,\nsul vostro sito web c'è un cappotto grigio molto bello. Avete la taglia M? C'è anche in blu? E quanto costa?\nGrazie,\nEmma Walker"
      },
      speaking: {
        prompt: "Talk about your clothes.",
        points: ["what you wear to work or school", "what you wear at the weekend", "your favourite colours", "where you buy clothes", "what you want to buy next"],
        model: "Al lavoro porto pantaloni neri, una camicia bianca e scarpe comode. Il fine settimana porto i jeans e una maglietta. I miei colori preferiti sono il blu e il verde. Compro i vestiti in un negozio vicino a casa, di solito durante i saldi. Il mese prossimo voglio comprare un cappotto nuovo, perché il mio è vecchio."
      },
      roleplay: {
        scenario: "You are in a shoe shop. Ask for a pair of shoes you saw in the window, in your size, try them on, say they are too tight, and decide.",
        role: "a shop assistant in a shoe shop",
        starter: "Buongiorno! Cerca un paio di scarpe?"
      },
      culture: "In a small Italian shop you greet the assistant when you come in (Buongiorno or Buonasera) and say goodbye when you leave (Arrivederci, grazie), even if you buy nothing. If you only want to look around, say Do solo un'occhiata, grazie: it is the polite way to do it, and the assistant leaves you in peace. The sales, i saldi, run twice a year, in January and in July.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Che taglia porta?", "La M."],
            ["Di che colore è la borsa?", "È rossa."],
            ["Di che colore sono i pantaloni?", "Sono grigi."],
            ["Quanto costano le scarpe?", "Sessanta euro."],
            ["Posso provare la giacca?", "Certo, il camerino è a destra."]
          ]
        },
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Avete questa gonna in blu?", "No, solo in nero e in rosso."],
            ["Le sta bene la camicia?", "No, è troppo larga."],
            ["Dov'è il camerino?", "Lì, a sinistra."],
            ["Quanto costa il cappello?", "Venti euro."],
            ["Che cosa metti stasera?", "Il vestito rosso."],
            ["Ti piacciono questi stivali?", "Sì, li compro."]
          ]
        },
        {
          t: "sort",
          ask: "Who says it: the customer or the shop assistant?",
          bins: ["the customer", "the shop assistant"],
          items: [
            ["Mi dica.", 1],
            ["Posso provare questi pantaloni?", 0],
            ["Che taglia porta?", 1],
            ["Ha una taglia più piccola?", 0],
            ["Il camerino è a destra.", 1],
            ["Do solo un'occhiata, grazie.", 0],
            ["Le sta bene?", 1],
            ["Posso pagare con la carta?", 0]
          ]
        },
        {
          t: "sort",
          ask: "Which form of quello goes before the noun?",
          bins: ["quel", "quello", "quell'"],
          items: [["cappello", 0], ["maglione", 0], ["cappotto", 0], ["zaino", 1], ["sconto", 1], ["studente", 1], ["albergo", 2], ["amica", 2], ["ufficio", 2]]
        },
        {
          t: "passage",
          title: "Ai saldi",
          text: "Sara e Paola fanno shopping durante i saldi. Sara vede ___ stivali neri in vetrina: 'Sono belli! ___ provo subito.' Paola guarda una borsa rosa: '___ borsa è bella, ma costa 80 euro.' Poi vede lo sconto del 50%: 'Costa solo 40 euro! ___ prendo!'",
          gaps: [
            { a: "quegli", options: ["quei", "quegli", "quelle"] },
            { a: "Li", options: ["Li", "Le", "Lo"] },
            { a: "Quella", options: ["Quel", "Quelle", "Quella"] },
            { a: "La", options: ["Lo", "La", "Le"] }
          ],
          en: "Sara and Paola go shopping during the sales. Sara sees those black boots in the window: 'They're nice! I'll try them on right away.' Paola looks at a pink bag: 'That bag is nice, but it costs 80 euros.' Then she sees the 50% discount: 'It only costs 40 euros! I'll take it!'"
        },
        { t: "transform", how: "negative", from: "Posso provarlo.", a: "Non posso provarlo.", also: ["Non lo posso provare."], en: "I can't try it on." },
        {
          t: "transform",
          how: "formal",
          from: "Che taglia porti?",
          a: "Che taglia porta?",
          also: ["Lei che taglia porta?", "Che taglia porta Lei?"],
          en: "What size do you take? (formal)"
        },
        {
          t: "transform",
          how: "informal",
          from: "Le sta bene la giacca?",
          a: "Ti sta bene la giacca?",
          also: ["La giacca ti sta bene?"],
          en: "Does the jacket fit you? (informal)"
        },
        {
          t: "transform",
          how: "formal",
          from: "Vuoi provarla?",
          a: "Vuole provarla?",
          also: ["Lei vuole provarla?", "La vuole provare?"],
          en: "Do you want to try it on? (formal)"
        },
        { t: "transform", how: "plural", from: "Questa giacca è rossa.", a: "Queste giacche sono rosse.", en: "These jackets are red." },
        { t: "transform", how: "negative", from: "Gli stivali? Li compro.", a: "Gli stivali? Non li compro.", en: "The boots? I'm not buying them." },
        {
          t: "transform",
          how: "informal",
          from: "Che numero porta?",
          a: "Che numero porti?",
          also: ["Tu che numero porti?", "Che numero porti tu?"],
          en: "What shoe size do you take? (informal)"
        }
      ]
    },
    {
      id: "a1-16",
      title: "Casa dolce casa",
      subtitle: "Homes, rooms and renting",
      goals: ["Describe your home and its rooms", "Say where the furniture is", "Understand a rental advert and phone about it", "Say since when and what for", "Use the plurals that change spelling or do not change"],
      qlang: "it",
      fields: [
        { en: "rooms", from: 0, to: 9 },
        { en: "furniture and appliances", from: 10, to: 24 },
        { en: "the building and renting", from: 25, to: 37 }
      ],
      vocab: [
        ["la stanza", "room", "La mia casa ha cinque stanze.", "My house has five rooms."],
        ["la cucina", "kitchen", "Mangiamo in cucina.", "We eat in the kitchen."],
        ["il bagno", "bathroom", "Scusi, dov'è il bagno?", "Excuse me, where is the bathroom?"],
        ["la camera", "bedroom", "La camera è grande.", "The bedroom is big."],
        ["il soggiorno", "living room", "Il divano è nel soggiorno.", "The sofa is in the living room."],
        ["il giardino", "garden", "Il cane è in giardino.", "The dog is in the garden."],
        ["il balcone", "balcony", "Faccio colazione sul balcone.", "I have breakfast on the balcony."],
        ["il terrazzo", "terrace", "L'appartamento all'ultimo piano ha un grande terrazzo.", "The top-floor flat has a big terrace."],
        ["l'ingresso", "hall, entrance hall", "Nell'ingresso c'è un armadio piccolo.", "In the hall there is a small wardrobe."],
        ["il garage", "garage", "La macchina è in garage.", "The car is in the garage."],
        ["la porta", "door", "Le scarpe sono vicino alla porta.", "The shoes are near the door."],
        ["la finestra", "window", "Apro la finestra.", "I'm opening the window."],
        ["il letto", "bed", "Il gatto dorme sul letto.", "The cat sleeps on the bed."],
        ["il divano", "sofa", "Leggo un libro sul divano.", "I'm reading a book on the sofa."],
        ["la sedia", "chair", "Ci sono quattro sedie in cucina.", "There are four chairs in the kitchen."],
        ["l'armadio", "wardrobe", "I vestiti sono nell'armadio.", "The clothes are in the wardrobe."],
        ["il frigorifero", "fridge", "Il latte è nel frigorifero.", "The milk is in the fridge."],
        ["sopra", "above, on top of", "Il libro è sopra il tavolo.", "The book is on top of the table."],
        ["sotto", "under", "Il gatto è sotto il letto.", "The cat is under the bed."],
        ["il lavandino", "sink", "Il lavandino del bagno è piccolo.", "The sink in the bathroom is small."],
        ["la doccia", "shower", "La doccia è accanto al lavandino.", "The shower is next to the sink."],
        ["lo specchio", "mirror", "C'è uno specchio sopra il lavandino.", "There is a mirror above the sink."],
        ["la libreria", "bookcase", "In soggiorno c'è una libreria bianca.", "In the living room there is a white bookcase."],
        ["la lavatrice", "washing machine", "Non ho una lavatrice.", "I don't have a washing machine."],
        ["la lampada", "lamp", "C'è una lampada sul tavolo.", "There is a lamp on the table."],
        ["l'appartamento", "apartment, flat", "Abito in un appartamento in centro.", "I live in an apartment in the centre."],
        ["vedere", "to see", "Dalla finestra vedo la piazza.", "From the window I can see the square."],
        ["la villetta", "small detached house", "I miei genitori abitano in una villetta con giardino.", "My parents live in a small detached house with a garden."],
        ["silenzioso", "quiet", "La mia camera è molto silenziosa.", "My bedroom is very quiet."],
        ["rumoroso", "noisy", "Il mio appartamento è rumoroso: c'è molto traffico.", "My flat is noisy: there is a lot of traffic."],
        ["la chiave", "key", "Dove sono le chiavi di casa?", "Where are the house keys?"],
        ["la periferia", "outskirts", "Abitiamo in periferia, lontano dal centro.", "We live on the outskirts, far from the centre."],
        ["l'affitto", "rent", "L'affitto è di seicento euro al mese.", "The rent is six hundred euros a month."],
        ["l'annuncio", "advert", "Questo annuncio è interessante.", "This advert is interesting."],
        ["il piano", "floor, storey", "Abito al terzo piano.", "I live on the third floor."],
        ["arredato", "furnished", "L'appartamento è arredato: c'è anche la lavatrice.", "The flat is furnished: there is a washing machine too."],
        ["l'ascensore", "lift", "Il palazzo non ha l'ascensore.", "The building has no lift."],
        ["il proprietario", "owner, landlord", "Il proprietario abita al primo piano.", "The owner lives on the first floor."]
      ],
      grammar: [
        {
          h: "In cucina, in bagno, a casa: rooms without the article",
          table: [
            ["in cucina", "in the kitchen"],
            ["in bagno", "in the bathroom"],
            ["in camera", "in the bedroom"],
            ["in giardino", "in the garden"],
            ["in soggiorno / nel soggiorno", "in the living room"],
            ["a casa", "at home"],
            ["nella mia camera", "in my bedroom"]
          ],
          tcols: "ie",
          body: "To say where someone is or what they do in a room, Italian usually uses plain **in** with no article: **in cucina**, **in bagno**, **in camera**, **in giardino**. 'At home' is **a casa**.\n\nWhen you say more about the room (whose it is, or what it is like), the article comes back and joins **in**: **nella mia camera**, **nella cucina di Giulia**. So **Sono in cucina** (I'm in the kitchen), but **Sono nella cucina nuova** (I'm in the new kitchen).\n\nWith the living room both forms are common: **in soggiorno** and **nel soggiorno** mean the same.",
          examples: [
            ["La sera la mia famiglia cena in cucina.", "In the evening my family has dinner in the kitchen."],
            ["Marco è in bagno.", "Marco is in the bathroom."],
            ["Nella mia camera c'è una lampada blu.", "In my bedroom there is a blue lamp."]
          ]
        },
        {
          h: "The simple prepositions; da + time; per + infinitive",
          table: [
            ["di", "of; from (origin)", "la casa di Tom"],
            ["a", "to, at; in (a city)", "Abito a Bologna."],
            ["da", "from; since, for (time)", "Abito qui da due mesi."],
            ["in", "in, to (a country, a room)", "in Italia, in cucina"],
            ["con", "with", "Abito con un'amica."],
            ["su", "on", "Il gatto dorme sul divano."],
            ["per", "for; in order to", "Sono qui per studiare."],
            ["tra / fra", "between; in (time)", "tra la cucina e il bagno"]
          ],
          tcols: "iei",
          body: "Italian has eight simple prepositions: **di**, **a**, **da**, **in**, **con**, **su**, **per** and **tra** / **fra**. Each has several uses; the table gives the main ones. **Tra** and **fra** are the same word: use either.\n\n**Da** with a verb in the present says since when or for how long something has been going on: **Abito qui da marzo** (I have lived here since March), **Studio italiano da due mesi** (I have been studying Italian for two months). English uses 'have lived' or 'have been studying'; Italian uses the present. To ask, say **Da quanto tempo ...?** (How long have you ...?) and answer with **da** + time: **Da quanto tempo abiti qui? Da due mesi.** (How long have you lived here? For two months.)\n\n**Per** with an infinitive says what something is for, or why you do it: **Sono a Bologna per lavorare** (I'm in Bologna to work).\n\nInside and outside: **dentro** (**dentro l'armadio**, inside the wardrobe) and **fuori** (**fuori dalla porta**, outside the door).",
          examples: [
            ["Tom abita a Bologna da marzo.", "Tom has lived in Bologna since March."],
            ["Sara lavora in ospedale da cinque anni.", "Sara has worked at the hospital for five years."],
            ["Pablo è in Italia per studiare.", "Pablo is in Italy to study."],
            ["Questo è l'appartamento di Tom.", "This is Tom's flat."]
          ]
        },
        {
          h: "Plurals that change spelling or do not change",
          table: [
            ["il parco", "i parchi", "park / parks"],
            ["il medico", "i medici", "doctor / doctors"],
            ["l'amico", "gli amici", "friend / friends (m.)"],
            ["l'amica", "le amiche", "friend / friends (f.)"],
            ["la banca", "le banche", "bank / banks"],
            ["l'albergo", "gli alberghi", "hotel / hotels"],
            ["largo, larga", "larghi, larghe", "wide"],
            ["simpatico, simpatica", "simpatici, simpatiche", "nice"],
            ["la città", "le città", "city / cities"],
            ["il cinema", "i cinema", "cinema / cinemas"],
            ["l'autobus", "gli autobus", "bus / buses"],
            ["lo sport", "gli sport", "sport / sports"],
            ["l'uovo", "le uova", "egg / eggs"]
          ],
          tcols: "iie",
          pairs: "plural",
          body: "Words in **-go** almost always add an **h** in the plural, to keep the hard sound: **albergo**, **alberghi**; **largo**, **larghi**; **dialogo**, **dialoghi**.\n\nWith **-co** it depends on the stress. If the stress falls on the syllable just before **-co**, the plural is usually **-chi**: **tedeschi**, **bianchi**, **pochi**, **parchi**. If the stress falls earlier, it is usually **-ci**: **simpatici**, **medici**, **economici**. **Amico** gives **amici** and **greco** gives **greci**: they break the pattern, so learn each one.\n\nThe feminine **-ca** and **-ga** always give **-che** and **-ghe**: **amiche**, **banche**, **larghe**.\n\nSome nouns never change, and only the article shows the plural: nouns ending in an accented vowel (**le città**), nouns ending in a consonant (**gli autobus**, **gli sport**) and shortened nouns (**i cinema**). **L'uovo** is masculine, but its plural **le uova** is feminine.",
          examples: [
            ["In centro ci sono due alberghi e tre banche.", "In the centre there are two hotels and three banks."],
            ["Marco ha molti amici e molte amiche.", "Marco has a lot of male friends and a lot of female friends."],
            ["Nel quartiere ci sono due cinema.", "There are two cinemas in the neighbourhood."],
            ["Per la torta ci vogliono sei uova.", "For the cake you need six eggs."],
            ["A Bologna ci sono molti parchi.", "There are a lot of parks in Bologna."],
            ["I medici di questo ospedale sono molto simpatici.", "The doctors at this hospital are very nice."]
          ]
        }
      ],
      phrases: [
        ["I libri sono sul tavolo.", "The books are on the table."],
        ["Il bagno è accanto alla camera.", "The bathroom is next to the bedroom."],
        ["Nel soggiorno ci sono due finestre.", "In the living room there are two windows."],
        ["Il giardino è dietro la casa.", "The garden is behind the house."],
        ["C'è una sedia davanti alla finestra.", "There is a chair in front of the window."],
        ["Il cane dorme sotto il tavolo.", "The dog sleeps under the table."],
        ["Mia sorella studia in camera.", "My sister studies in the bedroom."],
        ["La cucina è accanto al soggiorno.", "The kitchen is next to the living room."],
        ["Ci sono tre sedie sul balcone.", "There are three chairs on the balcony."],
        ["La nonna fa colazione in giardino.", "Grandma has breakfast in the garden."],
        ["Il mio appartamento ha quattro stanze.", "My apartment has four rooms."],
        ["Abito qui da tre mesi.", "I have lived here for three months."],
        ["Il mio appartamento è al secondo piano.", "My flat is on the second floor."],
        ["C'è l'ascensore nel palazzo?", "Is there a lift in the building?"],
        ["Quanto è l'affitto al mese?", "How much is the rent a month?"],
        ["L'appartamento è arredato?", "Is the flat furnished?"],
        ["La lampada è tra il letto e la finestra.", "The lamp is between the bed and the window."],
        ["Lo specchio è dietro la porta.", "The mirror is behind the door."],
        ["La fermata è vicino a casa mia.", "The stop is near my house."],
        ["Il supermercato è davanti al palazzo.", "The supermarket is in front of the building."],
        ["La camera da letto è accanto al bagno.", "The bedroom is next to the bathroom."],
        ["La sera faccio il bagno, non la doccia.", "In the evening I have a bath, not a shower."],
        ["Da quanto tempo studi italiano?", "How long have you been studying Italian?"]
      ],
      dialogue: {
        title: "Il nuovo appartamento",
        setting: "Tom now lives in a flat of his own in via Cavour. Giulia comes to see it for the first time, and he shows her around.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Che bello il tuo appartamento, Tom! Quante stanze ci sono?", "Your apartment is lovely, Tom! How many rooms are there?"],
          ["Tom", "Grazie! Ci sono tre stanze: il soggiorno, la camera e la cucina.", "Thanks! There are three rooms: the living room, the bedroom and the kitchen."],
          ["Giulia", "E il bagno dov'è?", "And where is the bathroom?"],
          ["Tom", "È accanto alla camera, a destra.", "It's next to the bedroom, on the right."],
          ["Giulia", "Il soggiorno è molto grande. Mi piace quel divano!", "The living room is very big. I like that sofa!"],
          ["Tom", "Anche a me! Il mio gatto dorme sempre sul divano.", "Me too! My cat always sleeps on the sofa."],
          ["Giulia", "Hai un gatto? Dov'è?", "You have a cat? Where is it?"],
          ["Tom", "È in camera, sotto il letto.", "It's in the bedroom, under the bed."],
          ["Giulia", "C'è anche un balcone?", "Is there a balcony too?"],
          ["Tom", "Sì, è davanti alla cucina. La mattina faccio colazione sul balcone.", "Yes, it's in front of the kitchen. In the morning I have breakfast on the balcony."],
          ["Giulia", "E dalla finestra vedi la piazza!", "And from the window you can see the square!"],
          ["Tom", "Sì, è bella! Prendiamo un caffè in cucina?", "Yes, it's beautiful! Shall we have a coffee in the kitchen?"]
        ],
        questions: [
          { q: "Quante stanze ci sono nell'appartamento di Tom?", options: ["Quattro", "Due", "Tre"], a: 2, en: "How many rooms are there in Tom's flat?" },
          { q: "Dov'è il bagno?", options: ["Accanto alla cucina", "Accanto alla camera", "Davanti alla camera"], a: 1, en: "Where is the bathroom?" },
          { q: "Com'è il soggiorno?", options: ["Piccolo", "Rumoroso", "Molto grande"], a: 2, en: "What is the living room like?" },
          { q: "Che cosa piace a Giulia nel soggiorno?", options: ["La lampada", "Il divano", "Il letto"], a: 1, en: "What does Giulia like in the living room?" },
          { q: "Dove dorme sempre il gatto di Tom?", options: ["Sul balcone", "Sul divano", "Sul letto"], a: 1, en: "Where does Tom's cat always sleep?" },
          { q: "Dov'è il balcone?", options: ["Davanti alla camera", "Accanto al bagno", "Davanti alla cucina"], a: 2, en: "Where is the balcony?" }
        ],
        order: [[0, 3]]
      },
      drills: [
        { q: "Paola si fa la doccia ___ bagno.", a: "in", options: ["di", "su", "in"], en: "Paola has a shower in the bathroom.", g: 0 },
        { q: "I bambini giocano ___ giardino della nonna.", a: "nel", options: ["in", "nel", "al"], en: "The children play in grandma's garden.", g: 0 },
        { q: "Stasera ceno ___ casa con la mia famiglia.", a: "a", options: ["a", "su", "di"], en: "This evening I'm having dinner at home with my family.", g: 0 },
        { q: "Mio fratello legge un libro ___ sua camera.", a: "nella", options: ["a", "in", "nella"], en: "My brother is reading a book in his bedroom.", g: 0 },
        { q: "Le scarpe sono ___ mia camera.", a: "nella", options: ["nella", "a", "in"], en: "The shoes are in my bedroom.", g: 0 },
        { q: "Il frigorifero ___ cucina di Giulia è nuovo.", a: "nella", options: ["a", "in", "nella"], en: "The fridge in Giulia's kitchen is new.", g: 0 },
        { q: "Tom guarda la televisione ___ soggiorno.", a: "in", options: ["su", "a", "in"], en: "Tom watches television in the living room.", g: 0 },
        { q: "La domenica pranziamo ___ giardino.", a: "in", options: ["in", "a", "su"], en: "On Sundays we have lunch in the garden.", g: 0 },
        { q: "I bambini fanno i compiti ___ cucina.", a: "in", options: ["di", "a", "in"], en: "The children do their homework in the kitchen.", g: 0 },
        { q: "C'è una lavatrice ___ bagno nuovo.", a: "nel", options: ["in", "nel", "a"], en: "There is a washing machine in the new bathroom.", g: 0 },
        { q: "Oggi mio padre lavora ___ casa.", a: "a", options: ["a", "su", "di"], en: "Today my father is working at home.", g: 0 },
        { q: "Il divano ___ mio soggiorno è blu.", a: "nel", options: ["nel", "in", "a"], en: "The sofa in my living room is blue.", g: 0 },
        { q: "Mia madre prepara la cena ___ cucina.", a: "in", options: ["a", "in", "su"], en: "My mother makes dinner in the kitchen.", g: 0 },
        { q: "I ragazzi giocano a calcio ___ giardino.", a: "in", options: ["a", "in", "di"], en: "The boys play football in the garden.", g: 0 },
        { q: "Roberto abita in Germania ___ sei anni.", a: "da", options: ["di", "da", "su"], en: "Roberto has lived in Germany for six years.", g: 1 },
        { q: "Studio italiano ___ settembre.", a: "da", options: ["da", "con", "di"], en: "I have been studying Italian since September.", g: 1 },
        { q: "Marco è a Firenze ___ lavorare.", a: "per", options: ["da", "per", "con"], en: "Marco is in Florence to work.", g: 1 },
        { q: "Vado al supermercato ___ comprare il latte.", a: "per", options: ["su", "di", "per"], en: "I'm going to the supermarket to buy milk.", g: 1 },
        { q: "Mia zia abita ___ Venezia.", a: "a", options: ["di", "a", "su"], en: "My aunt lives in Venice.", g: 1 },
        { q: "Mio fratello lavora ___ Germania.", a: "in", options: ["a", "di", "in"], en: "My brother works in Germany.", g: 1 },
        { q: "Vado al cinema ___ Giulia.", a: "con", options: ["tra", "con", "su"], en: "I'm going to the cinema with Giulia.", g: 1 },
        { q: "Il cellulare è ___ letto.", a: "sul", options: ["del", "sul", "dal"], en: "The mobile phone is on the bed.", g: 1 },
        { q: "Il bagno è ___ la camera e la cucina.", a: "tra", options: ["tra", "su", "con"], en: "The bathroom is between the bedroom and the kitchen.", g: 1 },
        { q: "Il treno parte ___ dieci minuti.", a: "tra", options: ["da", "tra", "di"], en: "The train leaves in ten minutes.", g: 1 },
        { q: "Stefania lavora in questo bar ___ maggio.", a: "da", options: ["con", "su", "da"], en: "Stefania has worked in this bar since May.", g: 1 },
        { q: "Sono qui ___ imparare l'italiano.", a: "per", options: ["per", "da", "su"], en: "I'm here to learn Italian.", g: 1 },
        { q: "Sono ___ Milano, ma abito a Roma.", a: "di", options: ["su", "con", "di"], en: "I'm from Milan, but I live in Rome.", g: 1 },
        { q: "Le chiavi sono ___ divano.", a: "sul", options: ["del", "sul", "dal"], en: "The keys are on the sofa.", g: 1 },
        { q: "La lampada è ___ il divano e la finestra.", a: "fra", options: ["su", "fra", "di"], en: "The lamp is between the sofa and the window.", g: 1 },
        {
          q: "Vicino alla stazione ci sono due ___.",
          a: "alberghi",
          options: ["alberghi", "albergi", "albergo"],
          en: "There are two hotels near the station.",
          g: 2,
          base: "albergo",
          typed: true
        },
        {
          q: "Le mie ___ abitano a Roma.",
          a: "amiche",
          options: ["amiche", "amice", "amica"],
          en: "My (female) friends live in Rome.",
          g: 2,
          base: "amica",
          typed: true
        },
        {
          q: "Tom ha molti ___ in Italia.",
          a: "amici",
          options: ["amico", "amici", "amichi"],
          en: "Tom has a lot of friends in Italy.",
          g: 2,
          base: "amico",
          typed: true
        },
        {
          q: "In questa via ci sono due ___.",
          a: "banche",
          options: ["bance", "banca", "banche"],
          en: "There are two banks in this street.",
          g: 2,
          base: "banca",
          typed: true
        },
        {
          q: "Le strade del centro sono ___.",
          a: "larghe",
          options: ["large", "larghe", "larghi"],
          en: "The streets in the centre are wide.",
          g: 2,
          base: "largo",
          typed: true
        },
        {
          q: "I pantaloni di Marco sono ___.",
          a: "larghi",
          options: ["larghe", "larghi", "largi"],
          en: "Marco's trousers are loose.",
          g: 2,
          base: "largo",
          typed: true
        },
        {
          q: "Bologna e Firenze sono due ___ molto belle.",
          a: "città",
          options: ["citte", "citti", "città"],
          en: "Bologna and Florence are two very beautiful cities.",
          g: 2,
          base: "città",
          typed: true
        },
        {
          q: "In questa città ci sono quattro ___.",
          a: "cinema",
          options: ["cinemi", "cinema", "cineme"],
          en: "In this city there are four cinemas.",
          g: 2,
          base: "cinema",
          typed: true
        },
        {
          q: "Gli ___ per la stazione partono dalla piazza.",
          a: "autobus",
          options: ["autobi", "autobus", "autobusi"],
          en: "The buses to the station leave from the square.",
          g: 2,
          base: "autobus",
          typed: true
        },
        {
          q: "Mio fratello ama tutti gli ___.",
          a: "sport",
          options: ["sports", "sporti", "sport"],
          en: "My brother loves all sports.",
          g: 2,
          base: "sport",
          typed: true
        },
        { q: "Al mercato compro dieci ___.", a: "uova", options: ["uova", "uove", "uovi"], en: "At the market I buy ten eggs.", g: 2, base: "uovo", typed: true },
        {
          q: "I miei amici ___ arrivano domani.",
          a: "tedeschi",
          options: ["tedesche", "tedesci", "tedeschi"],
          en: "My German friends arrive tomorrow.",
          g: 2,
          base: "tedesco",
          typed: true
        },
        {
          q: "I tuoi genitori sono molto ___.",
          a: "simpatici",
          options: ["simpatiche", "simpatichi", "simpatici"],
          en: "Your parents are very nice. (informal)",
          g: 2,
          base: "simpatico",
          typed: true
        },
        { q: "Ho due gatti ___.", a: "bianchi", options: ["bianche", "bianci", "bianchi"], en: "I have two white cats.", g: 2, base: "bianco", typed: true },
        {
          q: "Questi ristoranti sono ___.",
          a: "economici",
          options: ["economichi", "economiche", "economici"],
          en: "These restaurants are cheap.",
          g: 2,
          base: "economico",
          typed: true
        },
        { q: "Queste ___ sono nuove.", a: "giacche", options: ["giacca", "giacchi", "giacche"], en: "These jackets are new.", g: 2, base: "giacca", typed: true },
        { q: "Le chiavi sono ___ la borsa.", a: "dentro", options: ["dentro", "sopra", "fuori"], en: "The keys are inside the bag.", g: 1 },
        { q: "Il gatto dorme ___ la scatola.", a: "dentro", options: ["dentro", "dietro", "sopra"], en: "The cat sleeps inside the box.", g: 1 },
        { q: "Il latte è ___ il frigorifero.", a: "dentro", options: ["dentro", "sotto", "davanti"], en: "The milk is inside the fridge.", g: 1 },
        {
          q: "Oggi non pranziamo in cucina: pranziamo ___, sul terrazzo.",
          a: "fuori",
          options: ["dentro", "tra", "fuori"],
          en: "Today we're not having lunch in the kitchen: we're having lunch outside, on the terrace.",
          g: 1
        },
        { q: "Il passaporto è ___ lo zaino.", a: "dentro", options: ["dentro", "fuori", "tra"], en: "The passport is inside the rucksack.", g: 1 },
        {
          q: "Sara non aspetta fuori: aspetta ___.",
          a: "dentro",
          options: ["dentro", "sotto", "sopra"],
          en: "Sara isn't waiting outside: she's waiting inside.",
          g: 1
        },
        { q: "Il pane è ___ il sacchetto.", a: "dentro", options: ["dentro", "sopra", "dietro"], en: "The bread is inside the bag.", g: 1 },
        { q: "Le scarpe di Tom sono ___ il letto.", a: "sotto", options: ["sopra", "sotto", "tra"], en: "Tom's shoes are under the bed.", g: 1 },
        { q: "Il cane dorme ___ il tavolo della cucina.", a: "sotto", options: ["su", "sopra", "sotto"], en: "The dog sleeps under the kitchen table.", g: 1 },
        {
          q: "La lampada è ___ il tavolo, accanto ai libri.",
          a: "sopra",
          options: ["fuori", "sotto", "sopra"],
          en: "The lamp is on top of the table, next to the books.",
          g: 1
        },
        { q: "La borsa di Emma è ___ la sedia.", a: "sotto", options: ["dentro", "sopra", "sotto"], en: "Emma's bag is under the chair.", g: 1 },
        {
          q: "Metto le scatole ___ l'armadio, perché dentro non c'è posto.",
          a: "sopra",
          options: ["sotto", "tra", "sopra"],
          en: "I put the boxes on top of the wardrobe, because there is no room inside.",
          g: 1
        },
        {
          q: "La camera è al secondo piano e la cucina è ___, al primo.",
          a: "sotto",
          options: ["sopra", "fuori", "sotto"],
          en: "The bedroom is on the second floor and the kitchen is below, on the first.",
          g: 1
        },
        { q: "Da ___ tempo giochi a calcio?", a: "quanto", options: ["come", "quanto", "quando"], en: "How long have you been playing football? (informal)", g: 1 },
        {
          q: "Elena abita in questo quartiere ___ due anni.",
          a: "da",
          options: ["fra", "per", "da"],
          en: "Elena has been living in this neighbourhood for two years.",
          g: 1
        },
        { q: "Elena lavora in banca ___ dieci anni.", a: "da", options: ["di", "a", "da"], en: "Elena has been working at the bank for ten years.", g: 1 },
        { q: "Luigi aspetta l'autobus ___ venti minuti.", a: "da", options: ["per", "da", "tra"], en: "Luigi has been waiting for the bus for twenty minutes.", g: 1 },
        { q: "Da ___ tempo è chiuso l'appartamento?", a: "quanto", options: ["che", "quanto", "quando"], en: "How long has the flat been closed?", g: 1 },
        { q: "___ quanto tempo vai in palestra?", a: "Da", options: ["Di", "Da", "Con"], en: "How long have you been going to the gym? (informal)", g: 1 },
        { q: "Da quanto ___ aspetti il treno?", a: "tempo", options: ["ora", "volta", "tempo"], en: "How long have you been waiting for the train? (informal)", g: 1 },
        {
          q: "Pablo, ___ tempo abiti in via Zamboni?",
          a: "da quanto",
          options: ["quanto", "da quando", "da quanto"],
          en: "Pablo, how long have you been living in via Zamboni? (informal)",
          g: 1
        },
        { q: "Signora, ___ quanto tempo abita a Bologna?", a: "da", options: ["a", "in", "da"], en: "Madam, how long have you lived in Bologna? (formal)", g: 1 },
        { q: "Laura, ___ quanto tempo fai la giornalista?", a: "da", options: ["con", "da", "su"], en: "Laura, how long have you been a journalist? (informal)", g: 1 }
      ],
      pratica: {
        title: "Telefono per l'annuncio",
        setting: "In July Tom phones the owner about the advert for the flat in via Cavour.",
        cast: { Proprietaria: "f", Tom: "m" },
        learner: "Tom",
        lines: [
          ["Proprietaria", "Pronto, buongiorno.", "Hello, good morning."],
          [
            "Tom",
            "Buongiorno, signora. Sono Tom Harris. Chiamo per l'annuncio dell'appartamento in via Cavour: è libero?",
            "Good morning, madam. I'm Tom Harris. I'm calling about the advert for the flat in via Cavour: is it free?"
          ],
          ["Proprietaria", "Sì, è libero. Mi dica.", "Yes, it's free. Go ahead."],
          ["Tom", "Quante stanze ha? A che piano è? C'è l'ascensore?", "How many rooms does it have? Which floor is it on? Is there a lift?"],
          [
            "Proprietaria",
            "Ha tre stanze: soggiorno, camera e cucina. C'è anche un balcone. È al secondo piano, ma non c'è l'ascensore.",
            "It has three rooms: living room, bedroom and kitchen. There is a balcony too. It's on the second floor, but there is no lift."
          ],
          ["Tom", "Quanto è l'affitto? E ci sono la lavatrice e il frigorifero?", "How much is the rent? And are there a washing machine and a fridge?"],
          ["Proprietaria", "Sono seicentocinquanta euro al mese. Sì, l'appartamento è arredato e c'è tutto.", "It's 650 euros a month. Yes, the flat is furnished and everything is there."],
          ["Tom", "Bene. Da quando è libero? Posso vedere l'appartamento questa settimana?", "Good. From when is it free? Can I see the flat this week?"],
          ["Proprietaria", "È libero da agosto. Può venire mercoledì alle sei? L'indirizzo è via Cavour 8.", "It's free from August. Can you come on Wednesday at six? The address is via Cavour 8."],
          ["Tom", "Perfetto: mercoledì alle sei, via Cavour 8. Grazie, arrivederci!", "Perfect: Wednesday at six, via Cavour 8. Thank you, goodbye!"]
        ],
        phrases: [
          ["Saying you are calling about an advert", "Chiamo per l'annuncio dell'appartamento.", "I'm calling about the advert for the flat."],
          ["Asking whether it is still free", "L'appartamento è libero?", "Is the flat free?"],
          ["Asking how many rooms", "Quante stanze ha l'appartamento?", "How many rooms does the flat have?"],
          ["Asking which floor", "A che piano è l'appartamento?", "Which floor is the flat on?"],
          ["Asking the rent and what it includes", "Quanto costa l'affitto? È arredato?", "How much is the rent? Is it furnished?"],
          ["Asking from when", "Da quando è libero l'appartamento?", "From when is the flat free?"],
          ["Asking to see it", "Posso vedere l'appartamento mercoledì?", "Can I see the flat on Wednesday?"],
          ["Confirming day, hour and address", "Mercoledì alle sei in via Cavour, va bene?", "Wednesday at six in via Cavour, all right?"]
        ],
        tf: [
          ["Tom chiama per l'annuncio dell'appartamento in via Cavour.", true, "Tom is calling about the advert for the flat in via Cavour.", 1],
          ["L'appartamento non è libero.", false, "The flat is not free.", 2],
          ["L'appartamento ha quattro stanze.", false, "The flat has four rooms.", 4],
          ["L'appartamento ha un balcone.", true, "The flat has a balcony.", 4],
          ["L'appartamento è al terzo piano.", false, "The flat is on the third floor.", 4],
          ["Nel palazzo c'è l'ascensore.", false, "There is a lift in the building.", 4],
          ["L'affitto è di 650 euro al mese.", true, "The rent is 650 euros a month.", 6],
          ["L'appartamento non è arredato.", false, "The flat is not furnished.", 6]
        ],
        order: [[5, 9]]
      },
      realia: [
        {
          type: "ad",
          title: "Annunci: appartamenti in affitto",
          lines: [
            "Un appartamento in centro",
            "Appartamento grande in centro, vicino alla stazione. Ci sono quattro stanze: un soggiorno, una cucina e due camere. Il bagno è tra le due camere.",
            "Nel soggiorno ci sono un divano, un tavolo e sei sedie. In cucina c'è un frigorifero grande. Nelle camere ci sono i letti e gli armadi.",
            "Davanti al soggiorno c'è un balcone: dal balcone vedi la piazza. Dietro la casa c'è un giardino.",
            "Il supermercato è accanto alla casa e la fermata dell'autobus è davanti alla porta.",
            "Appartamento in via Cavour",
            "Secondo piano, senza ascensore, arredato. Tre stanze: soggiorno, camera e cucina. Bagno e balcone.",
            "Vicino alla fermata dell'autobus 25 e al supermercato. Affitto: 650 euro al mese.",
            "Libero da agosto. Telefono: 051 555 0188",
            "Camera vicino all'università",
            "Una camera arredata in un appartamento di quattro stanze, con due studenti. Terzo piano, con ascensore. Zona tranquilla.",
            "Affitto: 380 euro al mese. Libera da settembre. Telefono: 348 555 0152"
          ],
          en: "Adverts: flats to rent\nAn apartment in the centre\nLarge apartment in the centre, near the station. There are four rooms: a living room, a kitchen and two bedrooms. The bathroom is between the two bedrooms.\nIn the living room there are a sofa, a table and six chairs. In the kitchen there is a big fridge. In the bedrooms there are the beds and the wardrobes.\nIn front of the living room there is a balcony: from the balcony you can see the square. Behind the house there is a garden.\nThe supermarket is next to the house and the bus stop is in front of the door.\nFlat in via Cavour\nSecond floor, no lift, furnished. Three rooms: living room, bedroom and kitchen. Bathroom and balcony.\nNear the bus 25 stop and the supermarket. Rent: 650 euros a month.\nFree from August. Telephone: 051 555 0188\nRoom near the university\nA furnished room in a four-room flat, with two students. Third floor, with lift. Quiet area.\nRent: 380 euros a month. Free from September. Telephone: 348 555 0152",
          tf: [
            ["L'appartamento in via Cavour è al secondo piano.", true, "The flat in via Cavour is on the second floor.", "Secondo piano, senza ascensore, arredato."],
            ["Nel palazzo di via Cavour c'è l'ascensore.", false, "There is a lift in the building in via Cavour.", "Secondo piano, senza ascensore, arredato."],
            ["L'appartamento in via Cavour ha un balcone.", true, "The flat in via Cavour has a balcony.", "Tre stanze: soggiorno, camera e cucina. Bagno e balcone."],
            ["L'affitto dell'appartamento in via Cavour è di 650 euro al mese.", true, "The rent of the flat in via Cavour is 650 euros a month.", "Affitto: 650 euro al mese."],
            ["L'appartamento in via Cavour è libero da settembre.", false, "The flat in via Cavour is free from September.", "Libero da agosto. Telefono: 051 555 0188"],
            ["La camera vicino all'università è in un appartamento di quattro stanze.", true, "The room near the university is in a four-room flat.", "Una camera arredata in un appartamento di quattro stanze, con due studenti."],
            ["La camera vicino all'università è al terzo piano.", true, "The room near the university is on the third floor.", "Terzo piano, con ascensore. Zona tranquilla."],
            ["La camera è in una zona rumorosa.", false, "The room is in a noisy area.", "Terzo piano, con ascensore. Zona tranquilla."]
          ]
        }
      ],
      listen: [
        {
          kind: "voicemail",
          voice: "f",
          title: "Messaggio della signora Ferri",
          text: "Buongiorno, signor Harris, sono la signora Ferri, la proprietaria dell'appartamento di via Cavour. Mercoledì purtroppo non posso. Possiamo vedere l'appartamento giovedì alle sei? L'indirizzo è via Cavour 8, secondo piano. Può richiamare per confermare? Grazie, arrivederci!",
          en: "Good morning, Mr Harris, this is Mrs Ferri, the owner of the flat in via Cavour. Unfortunately I can't on Wednesday. Can we see the flat on Thursday at six? The address is via Cavour 8, second floor. Can you call back to confirm? Thank you, goodbye!",
          questions: [
            { q: "Chi è la signora Ferri?", options: ["Un'amica di Tom", "La proprietaria dell'appartamento", "L'insegnante di Tom"], a: 1, en: "Who is Mrs Ferri?" },
            { q: "Quale giorno non può la signora Ferri?", options: ["Giovedì", "Sabato", "Mercoledì"], a: 2, en: "Which day can't Mrs Ferri do?" },
            {
              q: "Quando possono vedere l'appartamento?",
              options: ["Giovedì alle sei", "Giovedì alle otto", "Mercoledì alle sei"],
              a: 0,
              en: "When can they see the flat?"
            }
          ],
          tf: [
            ["La signora Ferri è la proprietaria dell'appartamento.", true, "Mrs Ferri is the owner of the flat.", "la proprietaria dell'appartamento di via Cavour"],
            ["Mercoledì la signora Ferri non può.", true, "Mrs Ferri can't on Wednesday.", "Mercoledì purtroppo non posso"],
            ["La signora Ferri può giovedì alle sei.", true, "Mrs Ferri can do Thursday at six.", "vedere l'appartamento giovedì alle sei"],
            ["La signora Ferri può giovedì alle otto.", false, "Mrs Ferri can do Thursday at eight.", "vedere l'appartamento giovedì alle sei"],
            ["L'indirizzo è via Cavour 8.", true, "The address is via Cavour 8.", "L'indirizzo è via Cavour 8, secondo piano"],
            ["L'appartamento è al primo piano.", false, "The flat is on the first floor.", "L'indirizzo è via Cavour 8, secondo piano"]
          ]
        }
      ],
      reading: {
        title: "Il Suo nuovo appartamento",
        text: "Gentile signor Harris,\n\nbenvenuto in via Cavour! La signora Carla abita al primo piano e ha le chiavi. È sempre a casa dopo le 17:00. L'appartamento è chiuso da luglio.\n\nLa lavatrice è in bagno, accanto alla doccia, e il frigorifero è in cucina, vicino alla finestra. La carta e le bottiglie vanno in garage: ci sono due scatole grandi accanto alla porta.\n\nDeve pagare l'affitto il primo del mese. Per parlare con me, può chiamare il 051 555 0188.\n\nA presto,\nPaola Ferri",
        en: "Dear Mr Harris,\n\nwelcome to via Cavour! Signora Carla lives on the first floor and has the keys. She is always at home after 17:00. The flat has been closed since July.\n\nThe washing machine is in the bathroom, next to the shower, and the fridge is in the kitchen, near the window. Paper and bottles go in the garage: there are two big boxes next to the door.\n\nYou must pay the rent on the first of the month. To speak to me, you can call 051 555 0188.\n\nSee you soon,\nPaola Ferri",
        tf: [
          ["La signora Carla ha le chiavi.", true, "Signora Carla has the keys.", "abita al primo piano e ha le chiavi"],
          ["La signora Carla abita al secondo piano.", false, "Signora Carla lives on the second floor.", "La signora Carla abita al primo piano"],
          ["La signora Carla è a casa dopo le 17:00.", true, "Signora Carla is at home after 17:00.", "sempre a casa dopo le 17:00"],
          ["L'appartamento è chiuso da luglio.", true, "The flat has been closed since July.", "L'appartamento è chiuso da luglio"],
          ["La lavatrice è in cucina.", false, "The washing machine is in the kitchen.", "La lavatrice è in bagno"],
          ["La carta e le bottiglie vanno in cucina.", false, "Paper and bottles go in the kitchen.", "La carta e le bottiglie vanno in garage"],
          ["In garage ci sono tre scatole.", false, "There are three boxes in the garage.", "ci sono due scatole grandi accanto alla porta"],
          ["Il signor Harris deve pagare l'affitto il dieci del mese.", false, "Mr Harris must pay the rent on the tenth of the month.", "Deve pagare l'affitto il primo del mese"]
        ],
        questions: [
          {
            q: "Chi ha le chiavi?",
            options: ["La signora Ferri", "Il signor Harris", "La signora Carla"],
            a: 2,
            evidence: "La signora Carla abita al primo piano e ha le chiavi",
            why: {
              "La signora Ferri": "She writes the e-mail; Signora Carla has the keys.",
              "Il signor Harris": "He gets the keys from Signora Carla; he does not have them yet."
            },
            en: "Who has the keys?"
          },
          {
            q: "A che piano abita la signora Carla?",
            options: ["Al terzo piano", "Al secondo piano", "Al primo piano"],
            a: 2,
            en: "Which floor does Signora Carla live on?"
          },
          {
            q: "Quando è a casa la signora Carla?",
            options: ["Prima delle 17:00", "La mattina", "Dopo le 17:00"],
            a: 2,
            evidence: "È sempre a casa dopo le 17:00",
            why: { "La mattina": "The e-mail says after 17:00, not in the morning.", "Prima delle 17:00": "The e-mail says after 17:00, not before." },
            en: "When is Signora Carla at home?"
          },
          {
            q: "Da quando è chiuso l'appartamento?",
            options: ["Da giugno", "Da agosto", "Da luglio"],
            a: 2,
            evidence: "L'appartamento è chiuso da luglio",
            why: { "Da agosto": "The e-mail says since July, not since August.", "Da giugno": "The e-mail says since July, not since June." },
            en: "Since when has the flat been closed?"
          },
          { q: "Dov'è la lavatrice?", options: ["In cucina", "In garage", "In bagno"], a: 2, en: "Where is the washing machine?" },
          {
            q: "Dov'è il frigorifero?",
            options: ["In cucina, vicino alla finestra", "In bagno, accanto alla doccia", "In cucina, accanto alla porta"],
            a: 0,
            en: "Where is the fridge?"
          }
        ]
      },
      writing: {
        prompt: "Write a short email to an Italian friend describing your home. Say what kind of home it is, which rooms there are and where one or two things are.",
        words: [20, 40],
        model: "Ciao Luca! Abito in un appartamento vicino al centro. Ci sono tre stanze: la cucina, il soggiorno e la camera. Nel soggiorno c'è un divano davanti alla finestra. Non c'è un giardino, ma c'è un balcone."
      },
      writing2: {
        kind: "request",
        prompt: "Reply to a rental advert: say who you are and since when you have been in the city, say what you are looking for, and ask to see the flat (15-30 words).",
        words: [15, 30],
        model: "Buongiorno, sono Tom Harris, americano. Abito a Bologna da marzo e cerco un appartamento arredato in centro. Posso vedere il Suo appartamento sabato mattina? Grazie."
      },
      speaking: {
        prompt: "Describe your home.",
        points: ["House or apartment", "The rooms", "A room you like and what is in it", "Where the bathroom is"],
        model: "Abito in una casa con un giardino. Ci sono cinque stanze: la cucina, il soggiorno e tre camere. Mi piace molto la cucina: è grande e c'è un tavolo davanti alla finestra. Il bagno è accanto alla mia camera."
      },
      roleplay: {
        scenario: "An Italian friend wants to know what your home is like. Describe the rooms, say where a few pieces of furniture are, and ask about their home.",
        role: "a curious Italian friend who is looking for a new apartment",
        starter: "Com'è la tua casa? Quante stanze ci sono?"
      },
      culture: "In Italian buildings the ground floor is il piano terra, so il primo piano (first floor) is one flight up. In a bar or restaurant the polite way to ask for the toilet is Scusi, dov'è il bagno?",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Quante stanze ha l'appartamento?", "Tre: soggiorno, camera e cucina."],
            ["A che piano è?", "Al secondo piano."],
            ["Quanto è l'affitto?", "650 euro al mese."],
            ["Da quando è libero?", "Da agosto."],
            ["C'è l'ascensore?", "No, non c'è."]
          ]
        },
        {
          t: "match",
          kind: "opposites",
          pairs: [["silenzioso", "rumoroso"], ["sopra", "sotto"], ["vicino", "lontano"], ["grande", "piccolo"], ["nuovo", "vecchio"], ["a destra", "a sinistra"]]
        },
        {
          t: "sort",
          ask: "A room, or a piece of furniture or an appliance?",
          bins: ["a room", "furniture or an appliance"],
          items: [["la cucina", 0], ["il divano", 1], ["il bagno", 0], ["l'armadio", 1], ["il soggiorno", 0], ["la lavatrice", 1], ["l'ingresso", 0], ["la sedia", 1], ["il frigorifero", 1]]
        },
        {
          t: "sort",
          ask: "Who says it on the phone: Tom or the owner?",
          bins: ["Tom", "the owner"],
          items: [
            ["Chiamo per l'annuncio.", 0],
            ["Sì, è libero. Mi dica.", 1],
            ["A che piano è?", 0],
            ["È al secondo piano.", 1],
            ["Quanto è l'affitto?", 0],
            ["Sono 650 euro al mese.", 1],
            ["Posso vedere l'appartamento?", 0],
            ["Può venire mercoledì?", 1]
          ]
        },
        {
          t: "passage",
          title: "Studio a Bologna",
          text: "Abito ___ Bologna ___ due anni. Il mio appartamento è piccolo, ma bello. La mattina faccio colazione ___ cucina e la sera leggo ___ divano. Sono qui ___ studiare all'università.",
          gaps: [
            { a: "a", options: ["a", "di", "su"] },
            { a: "da", options: ["con", "da", "di"] },
            { a: "in", options: ["su", "a", "in"] },
            { a: "sul", options: ["sul", "nel", "del"] },
            { a: "per", options: ["da", "per", "di"] }
          ],
          en: "I have lived in Bologna for two years. My flat is small but nice. In the morning I have breakfast in the kitchen and in the evening I read on the sofa. I'm here to study at the university."
        },
        {
          t: "transform",
          how: "plural",
          from: "L'albergo è vicino alla stazione.",
          a: "Gli alberghi sono vicino alla stazione.",
          also: ["Gli alberghi sono vicini alla stazione."],
          en: "The hotels are near the station."
        },
        { t: "transform", how: "plural", from: "La banca è chiusa.", a: "Le banche sono chiuse.", en: "The banks are closed." },
        { t: "transform", how: "plural", from: "Il mio amico è tedesco.", a: "I miei amici sono tedeschi.", en: "My friends are German." },
        { t: "transform", how: "plural", from: "L'autobus è in ritardo.", a: "Gli autobus sono in ritardo.", en: "The buses are late." },
        { t: "transform", how: "plural", from: "La città è grande.", a: "Le città sono grandi.", en: "The cities are big." },
        { t: "transform", how: "singular", from: "Le mie amiche sono simpatiche.", a: "La mia amica è simpatica.", en: "My (female) friend is nice." },
        {
          t: "transform",
          how: "formal",
          from: "Puoi venire giovedì?",
          a: "Può venire giovedì?",
          also: ["Lei può venire giovedì?"],
          en: "Can you come on Thursday? (formal)"
        },
        {
          t: "transform",
          how: "formal",
          from: "Da quanto tempo abiti qui?",
          a: "Da quanto tempo abita qui?",
          also: ["Lei da quanto tempo abita qui?", "Da quanto tempo Lei abita qui?"],
          en: "How long have you lived here? (formal)"
        }
      ]
    },
    {
      id: "a1-17",
      title: "Una camera per due notti",
      subtitle: "Hotels, bookings and dates",
      goals: [
        "Book a room by phone and say for which dates",
        "Check in and give your data",
        "Say that something is missing or does not work",
        "Say and write a date, a month and a year",
        "Understand the notices and rules of a hotel"
      ],
      qlang: "it",
      fields: [
        { en: "hotel and booking", from: 0, to: 13 },
        { en: "problems", from: 14, to: 21 },
        { en: "dates and periods", from: 22, to: 27 }
      ],
      vocab: [
        ["l'hotel", "hotel", "L'hotel è in centro, vicino alla stazione.", "The hotel is in the centre, near the station."],
        ["l'aria condizionata", "air conditioning", "In camera c'è l'aria condizionata.", "There is air conditioning in the room."],
        ["il wi-fi", "wi-fi", "Il wi-fi dell'albergo è gratis.", "The hotel's wi-fi is free."],
        ["la colazione inclusa", "breakfast included", "Costa novanta euro a notte, colazione inclusa.", "It costs ninety euros a night, breakfast included."],
        ["la camera doppia", "twin room", "La camera doppia ha due letti.", "The twin room has two beds."],
        ["la camera singola", "single room", "Vorrei una camera singola con bagno.", "I'd like a single room with a bathroom."],
        ["la camera matrimoniale", "double room", "Prendiamo una camera matrimoniale per due notti.", "We're taking a double room for two nights."],
        ["la sistemazione", "accommodation", "Cerchiamo una sistemazione economica in centro.", "We're looking for cheap accommodation in the centre."],
        ["il bed and breakfast", "bed and breakfast", "Il bed and breakfast ha quattro camere.", "The bed and breakfast has four rooms."],
        ["i servizi", "facilities", "L'albergo ha molti servizi: wi-fi, parcheggio e palestra.", "The hotel has many facilities: wi-fi, car park and gym."],
        ["la reception", "reception (desk)", "La chiave è alla reception.", "The key is at reception."],
        ["il receptionist", "receptionist", "Il receptionist parla inglese e francese.", "The receptionist speaks English and French."],
        ["l'ospite", "guest", "Gli ospiti fanno colazione al primo piano.", "The guests have breakfast on the first floor."],
        ["confermare", "to confirm", "Confermo la prenotazione per tre notti.", "I'm confirming the booking for three nights."],
        ["pulito", "clean", "Le camere sono pulite e grandi.", "The rooms are clean and big."],
        ["sporco", "dirty", "Il bicchiere in bagno è sporco.", "The glass in the bathroom is dirty."],
        ["rotto", "broken", "La sedia del balcone è rotta.", "The balcony chair is broken."],
        ["il tecnico", "technician", "Il tecnico viene domani mattina.", "The technician is coming tomorrow morning."],
        ["la password", "password", "Il receptionist mi dà la password.", "The receptionist gives me the password."],
        ["funzionare", "to work (of a thing)", "La doccia funziona bene.", "The shower works well."],
        ["mancare", "to be missing", "Nella camera manca una sedia.", "A chair is missing in the room."],
        ["l'asciugamano", "towel", "Ci sono due asciugamani puliti sul letto.", "There are two clean towels on the bed."],
        ["la data", "date", "Scrivo la data sul modulo.", "I write the date on the form."],
        ["l'inizio", "beginning, start", "L'inizio del corso è l'otto aprile.", "The start of the course is the eighth of April."],
        ["la fine", "end", "Lucy torna a Londra alla fine di giugno.", "Lucy goes back to London at the end of June."],
        ["da ... a", "from ... to", "Il bar ha i tavoli fuori da maggio a settembre.", "The café has tables outside from May to September."],
        ["durare", "to last", "La lezione dura un'ora e mezza.", "The lesson lasts an hour and a half."],
        ["il periodo", "period", "In questo periodo Giulia studia molto.", "Giulia is studying a lot in this period."]
      ],
      grammar: [
        {
          h: "Dates: il 3 maggio, dal ... al ..., a maggio, nel 2026",
          table: [
            ["il + number + month", "the date", "il tre maggio"],
            ["il primo + month", "the first of", "il primo giugno"],
            ["l'otto, l'undici", "the 8th, the 11th", "l'otto marzo, l'undici luglio"],
            ["dal ... al ...", "from ... to ...", "dal due al quattro agosto"],
            ["a + month", "in a month", "a maggio, ad agosto"],
            ["nel + year", "in a year", "nel 2026"],
            ["Che giorno è oggi?", "What is the date today?", "È il tre ottobre."]
          ],
          tcols: "iei",
          body: "To say a date, use **il** + an ordinary number + the month: **il tre maggio**, **il quindici giugno**. Only the first of the month takes an ordinal: **il primo giugno**. Before **otto** and **undici**, which start with a vowel, **il** becomes **l'**: **l'otto marzo**, **l'undici luglio**. Dates are written day first (15/6 is **il quindici giugno**), and the months have a small letter: **gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre**.\n\nFor a stay, say **dal** ... **al** ...: **dal due al quattro agosto**. Before a vowel they become **dall'** and **all'**: **dall'otto all'undici agosto**. With months alone, use **da** ... **a** ... without the article: **da maggio a settembre**. With the weekday there is no article: **venerdì 2 agosto**.\n\nTo say *in* a month, use **a** (before a vowel **ad**) or **in**: **a maggio**, **ad agosto**, **in agosto**. For a year, use **nel**: **nel 2026**, and read the year as one number.\n\n**Che giorno è oggi?** is answered with the weekday (**È lunedì**) or with the date (**È il tre ottobre**). You will also hear **Quanti ne abbiamo?**, which asks only for the date.",
          examples: [
            ["Il compleanno di Ana è il diciotto luglio.", "Ana's birthday is on the eighteenth of July."],
            ["Lucy è a Bologna dal quattordici al ventotto giugno.", "Lucy is in Bologna from the fourteenth to the twenty-eighth of June."],
            ["Ad agosto la scuola è chiusa per due settimane.", "In August the school is closed for two weeks."],
            ["Nel 2027 Tom torna negli Stati Uniti.", "In 2027 Tom goes back to the United States."]
          ]
        },
        {
          h: "Niente, nessuno, qualcosa, qualcuno",
          table: [
            ["qualcosa", "something", "Vuole qualcosa da bere?"],
            ["qualcuno", "someone", "C'è qualcuno alla reception?"],
            ["non ... niente", "nothing, not anything", "Non funziona niente."],
            ["non ... nessuno", "nobody, not anyone", "Non c'è nessuno."],
            ["Nessuno ...", "nobody (at the start)", "Nessuno risponde."]
          ],
          tcols: "iei",
          body: "**Qualcosa** means *something* and **qualcuno** means *someone*: **C'è qualcosa in frigorifero?** (*Is there something in the fridge?*), **C'è qualcuno alla reception?** (*Is there someone at reception?*).\n\nWhen **niente** (*nothing*) or **nessuno** (*nobody*) comes after the verb, the verb needs **non** before it: **Non c'è niente** (*There is nothing*), **Non c'è nessuno** (*There is nobody*), **Non funziona niente** (*Nothing works*).\n\nWhen **nessuno** starts the sentence, there is no **non**: **Nessuno risponde** (*Nobody answers*).\n\nFor *something to* do, use **qualcosa da** + infinitive: **qualcosa da bere** (*something to drink*), **qualcosa da mangiare** (*something to eat*).",
          examples: [
            ["Prendi qualcosa da bere, Marco?", "Are you having something to drink, Marco?"],
            ["Scusi, qualcuno parla inglese qui?", "Excuse me, does anyone here speak English?"],
            ["Oggi Giulia non mangia niente.", "Today Giulia isn't eating anything."],
            ["Alla reception non risponde nessuno.", "Nobody answers at reception."]
          ]
        },
        {
          h: "Reading notices: vietato, è permesso, non puoi, si prega di",
          table: [
            ["vietato + infinitive", "it is forbidden to", "Vietato fumare."],
            ["è vietato + infinitive", "it is forbidden to", "È vietato entrare."],
            ["è permesso / non è permesso", "it is allowed / not allowed", "Non è permesso portare animali."],
            ["non puoi + infinitive", "you cannot", "Qui non puoi fumare."],
            ["non si può + infinitive", "you cannot (anybody)", "Non si può entrare."],
            ["si prega di + infinitive", "please (written, formal)", "Si prega di chiudere la porta."]
          ],
          tcols: "iei",
          body: "Most public notices use the infinitive, not the imperative. **Vietato** + infinitive forbids something: **Vietato fumare**, **È vietato entrare**. **Non** + infinitive is a notice of its own: **Non toccare**, **Non fumare**. Some notices use the voi imperative: **Spegnete i cellulari**.\n\nWith a noun, **vietato** agrees with it like any adjective: **Vietato l'ingresso**, **Vietata la sosta**.\n\n**È permesso** + infinitive says that something is allowed, and **non è permesso** that it is not. **Si prega di** + infinitive is a polite written request, often to guests or customers: **Si prega di chiudere la porta**.\n\nIn speech the same rule sounds different: to a friend you say **Qui non puoi** + infinitive (**Qui non puoi fumare**), and for everybody **Non si può** + infinitive (**Non si può entrare**). You need to read the notices and to say the spoken kind.",
          examples: [
            ["È vietato fumare in tutto l'albergo.", "Smoking is forbidden in the whole hotel."],
            ["In questo ristorante è permesso portare i cani.", "In this restaurant you are allowed to bring dogs."],
            ["Tom, qui non puoi parcheggiare la macchina.", "Tom, you can't park the car here."],
            ["Si prega di fare colazione prima delle dieci.", "Please have breakfast before ten."],
            ["Scusi, qui non si può parcheggiare.", "Excuse me, you can't park here."],
            ["Vietata la sosta davanti alla scuola.", "No parking in front of the school."]
          ]
        }
      ],
      phrases: [
        ["Avete una camera libera per stasera?", "Do you have a free room for tonight?"],
        ["Vorrei una camera singola per una notte.", "I'd like a single room for one night."],
        ["Quanto costa la camera doppia a notte?", "How much is the twin room a night?"],
        ["La colazione è inclusa nel prezzo?", "Is breakfast included in the price?"],
        ["Posso pagare con la carta?", "Can I pay by card?"],
        ["Non posso aprire la finestra.", "I can't open the window."],
        ["Non posso chiudere la porta del bagno.", "I can't close the bathroom door."],
        ["Il letto della camera è rotto.", "The bed in the room is broken."],
        ["Gli asciugamani non sono puliti.", "The towels are not clean."],
        ["Scusi, c'è qualcuno qui?", "Excuse me, is anyone here?"],
        ["Qual è la password del wi-fi?", "What is the wi-fi password?"],
        ["Il wi-fi non funziona in camera.", "The wi-fi doesn't work in the room."],
        ["Quando viene il tecnico?", "When is the technician coming?"],
        ["Siamo qui per il fine settimana.", "We're here for the weekend."],
        ["Partiamo domenica mattina.", "We're leaving on Sunday morning."],
        ["Cerco una sistemazione per una settimana.", "I'm looking for accommodation for a week."],
        ["Il bed and breakfast è vicino alla stazione.", "The bed and breakfast is near the station."],
        ["Quali servizi ha l'hotel?", "What facilities does the hotel have?"],
        ["Non c'è niente nel frigorifero.", "There's nothing in the fridge."],
        ["Nessuno sa la password del wi-fi.", "Nobody knows the wi-fi password."],
        ["Scusi, ho un problema con la camera.", "Excuse me, I have a problem with the room."],
        ["Non c'è problema, signora.", "No problem, madam."],
        ["In che anno siamo?", "What year is it?"]
      ],
      dialogue: {
        title: "Una camera a Verona",
        setting: "Emma phones the Hotel Aurora from Bologna: she wants a room for the first weekend of August.",
        cast: { Receptionist: "m", Emma: "f" },
        lines: [
          ["Receptionist", "Hotel Aurora, buonasera.", "Hotel Aurora, good evening."],
          ["Emma", "Buonasera. Avete una camera libera dal 2 al 4 agosto?", "Good evening. Do you have a free room from 2 to 4 August?"],
          ["Receptionist", "Per quante persone?", "For how many people?"],
          ["Emma", "Per due: io e mio marito. Una camera matrimoniale, per favore.", "For two: my husband and me. A double room, please."],
          ["Receptionist", "Per due notti, sì: c'è una camera matrimoniale con bagno.", "For two nights, yes: there is a double room with a bathroom."],
          ["Emma", "Quanto costa? E la colazione è inclusa?", "How much is it? And is breakfast included?"],
          ["Receptionist", "Sì, è inclusa. La camera costa novantacinque euro a notte.", "Yes, it's included. The room costs ninety-five euros a night."],
          ["Emma", "Va bene, la prendo.", "All right, I'll take it."],
          ["Receptionist", "Il Suo nome, per favore?", "Your name, please?"],
          ["Emma", "Mi chiamo Emma Walker: doppia vu, a, elle, cappa, e, erre.", "My name is Emma Walker: W, A, L, K, E, R."],
          ["Receptionist", "Grazie, signora. Adesso non deve pagare niente: paga qui all'arrivo.", "Thank you, madam. You don't have to pay anything now: you pay here on arrival."],
          ["Emma", "Perfetto. Mi conferma tutto per e-mail? Il mio indirizzo è emma punto walker, chiocciola, example punto com.", "Perfect. Will you confirm everything by e-mail? My address is emma.walker@example.com."]
        ],
        questions: [
          {
            q: "Per quali giorni cerca una camera Emma?",
            options: ["Dal 2 al 4 agosto", "Dal 2 al 4 aprile", "Dal 4 al 6 agosto"],
            a: 0,
            en: "For which days is Emma looking for a room?"
          },
          { q: "Per quante persone è la camera?", options: ["Per tre persone", "Per una persona", "Per due persone"], a: 2, en: "How many people is the room for?" },
          {
            q: "Che cosa ha la camera?",
            options: ["Il bagno", "Il balcone", "La cucina"],
            a: 0,
            evidence: "c'è una camera matrimoniale con bagno",
            why: {
              "Il balcone": "The receptionist names only the bathroom; no balcony is mentioned.",
              "La cucina": "The receptionist names only the bathroom; no kitchen is mentioned."
            },
            en: "What does the room have?"
          },
          { q: "La colazione è inclusa?", options: ["No, non c'è colazione.", "Sì, è inclusa.", "No, costa cinque euro."], a: 1, en: "Is breakfast included?" },
          { q: "Quanto costa la camera a notte?", options: ["190 euro", "90 euro", "95 euro"], a: 2, en: "How much does the room cost a night?" },
          { q: "Quando paga Emma?", options: ["All'arrivo, in hotel", "Dopo la partenza", "Adesso, al telefono"], a: 0, en: "When does Emma pay?" }
        ],
        order: [[0, 4]]
      },
      drills: [
        { q: "Il mio compleanno è ___ otto maggio.", a: "l'", options: ["il", "lo", "l'"], en: "My birthday is on the eighth of May.", g: 0 },
        { q: "La festa è ___ primo giugno.", a: "il", options: ["l'", "il", "lo"], en: "The party is on the first of June.", g: 0 },
        { q: "Oggi è il ___ marzo.", a: "primo", options: ["primo", "prima", "uno"], en: "Today is the first of March.", g: 0 },
        { q: "Il primo mese dell'anno è ___.", a: "gennaio", options: ["gennaio", "dicembre", "febbraio"], en: "The first month of the year is January.", g: 0 },
        { q: "Il compleanno di Laura è ___ venti aprile.", a: "il", options: ["il", "al", "nel"], en: "Laura's birthday is on the twentieth of April.", g: 0 },
        {
          q: "Emma e Daniel sono a Verona ___ due al quattro agosto.",
          a: "dal",
          options: ["dal", "al", "da"],
          en: "Emma and Daniel are in Verona from the second to the fourth of August.",
          g: 0
        },
        {
          q: "L'hotel è chiuso ___ undici al venti gennaio.",
          a: "dall'",
          options: ["dall'", "da", "dal"],
          en: "The hotel is closed from the eleventh to the twentieth of January.",
          g: 0
        },
        { q: "Il corso è dal tre ___ otto ottobre.", a: "all'", options: ["all'", "al", "a"], en: "The course is from the third to the eighth of October.", g: 0 },
        { q: "___ agosto molti negozi sono chiusi.", a: "Ad", options: ["Al", "Ad", "Nel"], en: "In August many shops are closed.", g: 0 },
        { q: "Chiara comincia il nuovo lavoro ___ settembre.", a: "a", options: ["ad", "a", "al"], en: "Chiara starts the new job in September.", g: 0, also: ["in"] },
        {
          q: "Matteo studia all'università negli Stati Uniti e torna in Italia ___ 2028.",
          a: "nel",
          options: ["il", "a", "nel"],
          en: "Matteo studies at university in the United States and comes back to Italy in 2028.",
          g: 0
        },
        {
          q: "Il bed and breakfast è aperto ___ aprile a ottobre.",
          a: "da",
          options: ["da", "dall'", "dal"],
          en: "The bed and breakfast is open from April to October.",
          g: 0
        },
        { q: "Lucy parte ___ ventotto giugno.", a: "il", options: ["il", "al", "nel"], en: "Lucy leaves on the twenty-eighth of June.", g: 0 },
        { q: "Oggi è ___ undici novembre.", a: "l'", options: ["il", "lo", "l'"], en: "Today is the eleventh of November.", g: 0 },
        { q: "Siamo a Roma ___ primo al cinque maggio.", a: "dal", options: ["dal", "dall'", "da"], en: "We are in Rome from the first to the fifth of May.", g: 0 },
        { q: "Ana finisce l'università ___ 2028.", a: "nel", options: ["a", "al", "nel"], en: "Ana finishes university in 2028.", g: 0 },
        { q: "Vuoi ___ da mangiare?", a: "qualcosa", options: ["nessuno", "qualcuno", "qualcosa"], en: "Do you want something to eat? (informal)", g: 1 },
        {
          q: "C'è ___ in bagno? La porta è chiusa.",
          a: "qualcuno",
          options: ["qualcuno", "qualcosa", "niente"],
          en: "Is there someone in the bathroom? The door is closed.",
          g: 1
        },
        { q: "Nell'armadio non c'è ___.", a: "niente", options: ["qualcuno", "qualcosa", "niente"], en: "There's nothing in the wardrobe.", g: 1 },
        {
          q: "Alla reception non c'è ___: aspettiamo.",
          a: "nessuno",
          options: ["niente", "nessuno", "qualcuno"],
          en: "There's nobody at reception: let's wait.",
          g: 1
        },
        { q: "___ parla tedesco in questo albergo.", a: "Nessuno", options: ["Niente", "Nessuno", "Qualcosa"], en: "Nobody speaks German in this hotel.", g: 1 },
        {
          q: "Scusi, ___ sa dov'è la stazione?",
          a: "qualcuno",
          options: ["qualcosa", "niente", "qualcuno"],
          en: "Excuse me, does anyone know where the station is?",
          g: 1
        },
        { q: "Daniel non beve ___ a colazione.", a: "niente", options: ["nessuno", "qualcuno", "niente"], en: "Daniel doesn't drink anything at breakfast.", g: 1 },
        { q: "Al telefono non risponde ___.", a: "nessuno", options: ["qualcosa", "nessuno", "niente"], en: "Nobody answers the phone.", g: 1 },
        { q: "Prendiamo ___ da bere al bar?", a: "qualcosa", options: ["qualcosa", "qualcuno", "niente"], en: "Shall we have something to drink at the bar?", g: 1 },
        { q: "In questa camera non funziona ___!", a: "niente", options: ["niente", "qualcuno", "nessuno"], en: "Nothing works in this room!", g: 1 },
        { q: "Ho ___ per te: è un regalo!", a: "qualcosa", options: ["niente", "qualcosa", "qualcuno"], en: "I have something for you: it's a present!", g: 1 },
        {
          q: "___ vuole la camera singola: è piccola e rumorosa.",
          a: "Nessuno",
          options: ["Niente", "Qualcosa", "Nessuno"],
          en: "Nobody wants the single room: it's small and noisy.",
          g: 1
        },
        { q: "Stasera viene ___ a cena?", a: "qualcuno", options: ["niente", "qualcosa", "qualcuno"], en: "Is someone coming to dinner tonight?", g: 1 },
        { q: "Grazie, non voglio ___.", a: "niente", options: ["qualcuno", "nessuno", "niente"], en: "Thank you, I don't want anything.", g: 1 },
        { q: "La sera nel parco non c'è ___.", a: "nessuno", options: ["nessuno", "qualcosa", "qualcuno"], en: "In the evening there's nobody in the park.", g: 1 },
        {
          q: "Mi dispiace, oggi non posso comprare ___: il negozio è chiuso.",
          a: "niente",
          options: ["niente", "nessuno", "qualcuno"],
          en: "I'm sorry, I can't buy anything today: the shop is closed.",
          g: 1
        },
        { q: "In giardino è ___ giocare a calcio.", a: "permesso", options: ["permesso", "vietato", "prega"], en: "Playing football is allowed in the garden.", g: 2 },
        { q: "Si ___ di pagare alla cassa.", a: "prega", options: ["prega", "puoi", "permesso"], en: "Please pay at the till.", g: 2 },
        { q: "Marco, in biblioteca non ___ mangiare.", a: "puoi", options: ["posso", "può", "puoi"], en: "Marco, you (informal) can't eat in the library.", g: 2 },
        {
          q: "È vietato ___ in cucina.",
          a: "entrare",
          options: ["entra", "entri", "entrare"],
          en: "It is forbidden to go into the kitchen.",
          g: 2,
          base: "entrare",
          typed: true
        },
        { q: "Vietato ___ sul treno.", a: "mangiare", options: ["mangia", "mangiare", "mangiate"], en: "No eating on the train.", g: 2, base: "mangiare", typed: true },
        {
          q: "Non è ___ parcheggiare davanti alla scuola.",
          a: "permesso",
          options: ["permesso", "prega", "vietato"],
          en: "Parking is not allowed in front of the school.",
          g: 2
        },
        {
          q: "Si prega di ___ la chiave alla reception.",
          a: "portare",
          options: ["portate", "portare", "porta"],
          en: "Please bring the key to reception.",
          g: 2,
          base: "portare",
          typed: true
        },
        { q: "In biblioteca non si ___ mangiare.", a: "può", options: ["puoi", "può", "prega"], en: "You can't eat in the library.", g: 2 },
        { q: "___ la sosta davanti al garage.", a: "Vietata", options: ["Vietato", "Vietata", "Vietati"], en: "No parking in front of the garage.", g: 2 },
        { q: "___ l'ingresso ai cani.", a: "Vietato", options: ["Vietato", "Vietati", "Vietata"], en: "No entry for dogs.", g: 2 },
        {
          q: "Luca, con il semaforo rosso non ___ attraversare.",
          a: "puoi",
          options: ["può", "possono", "puoi"],
          en: "Luca, you (informal) can't cross on a red light.",
          g: 2
        },
        {
          q: "Si prega di non ___ le finestre.",
          a: "aprire",
          options: ["aprite", "apri", "aprire"],
          en: "Please do not open the windows.",
          g: 2,
          base: "aprire",
          typed: true
        },
        { q: "___ vietato entrare con il gelato.", a: "È", options: ["È", "Non", "Si"], en: "It is forbidden to come in with an ice cream.", g: 2 },
        { q: "Qui non ___ può fumare: è vietato.", a: "si", options: ["si", "è", "di"], en: "You can't smoke here: it is forbidden.", g: 2 },
        { q: "Il corso di yoga comincia ___ gennaio.", a: "a", options: ["a", "ad", "il"], en: "The yoga course starts in January.", g: 0, also: ["in"] },
        {
          q: "La biblioteca è chiusa una settimana ___ dicembre.",
          a: "a",
          options: ["a", "ad", "al"],
          en: "The library is closed for a week in December.",
          g: 0,
          also: ["in"]
        },
        { q: "Il nuovo supermercato apre ___ maggio.", a: "a", options: ["a", "ad", "il"], en: "The new supermarket opens in May.", g: 0, also: ["in"] },
        { q: "Il nuovo museo apre ___ 2027.", a: "nel", options: ["nel", "il", "a"], en: "The new museum opens in 2027.", g: 0 },
        { q: "Franco e Carla vanno in Giappone ___ 2028.", a: "nel", options: ["a", "nel", "al"], en: "Franco and Carla are going to Japan in 2028.", g: 0 },
        {
          q: "Laura comincia un nuovo lavoro da giornalista ___ 2027.",
          a: "nel",
          options: ["il", "nel", "a"],
          en: "Laura starts a new job as a journalist in 2027.",
          g: 0
        },
        { q: "Roberto compra una casa al mare ___ 2029.", a: "nel", options: ["nel", "al", "il"], en: "Roberto is buying a house by the sea in 2029.", g: 0 },
        { q: "Silvia viene a Bologna ___ settembre.", a: "a", options: ["nel", "il", "a"], en: "Silvia is coming to Bologna in September.", g: 0, also: ["in"] },
        {
          q: "Tom e Pablo vanno a Firenze ___ agosto.",
          a: "in",
          options: ["il", "in", "dal"],
          en: "Tom and Pablo are going to Florence in August.",
          g: 0,
          also: ["ad"]
        }
      ],
      pratica: {
        title: "Alla reception",
        setting: "On Friday evening Emma and Daniel arrive at the Hotel Aurora in Verona, and Emma speaks at the desk. Twenty minutes later she comes back down: there is a problem in the room.",
        cast: { Receptionist: "m", Emma: "f" },
        learner: "Emma",
        lines: [
          ["Receptionist", "Buonasera, benvenuti all'Hotel Aurora.", "Good evening, welcome to the Hotel Aurora."],
          ["Emma", "Buonasera. Abbiamo una prenotazione per due notti, a nome Walker.", "Good evening. We have a booking for two nights, in the name of Walker."],
          ["Receptionist", "Sì, una camera matrimoniale. Ha un documento, per favore?", "Yes, a double room. Do you have an ID, please?"],
          ["Emma", "Sì, ecco i nostri passaporti.", "Yes, here are our passports."],
          ["Receptionist", "Grazie. È la camera 12, al primo piano. L'ascensore è in fondo, a sinistra.", "Thank you. It's room 12, on the first floor. The lift is at the end, on the left."],
          ["Emma", "A che ora c'è la colazione?", "What time is breakfast?"],
          ["Receptionist", "Dalle sette alle dieci, qui dietro la reception.", "From seven to ten, here behind reception."],
          ["Emma", "Scusi, nella camera 12 l'aria condizionata non funziona, e in bagno non ci sono asciugamani.", "Excuse me, in room 12 the air conditioning doesn't work, and there are no towels in the bathroom."],
          ["Receptionist", "Mi dispiace molto. Se vuole, può cambiare camera: la 14 è libera.", "I'm very sorry. If you like, you can change rooms: 14 is free."],
          ["Emma", "Sì, grazie, è molto gentile.", "Yes, thank you, that's very kind."]
        ],
        phrases: [
          ["Saying you have a booking", "Ho una prenotazione per due notti.", "I have a booking for two nights."],
          ["Asking what time breakfast is", "Da che ora c'è la colazione?", "From what time is breakfast?"],
          ["Asking for the key", "Posso avere la chiave della camera?", "Can I have the room key?"],
          ["Saying something does not work", "La doccia non funziona bene.", "The shower doesn't work properly."],
          ["Saying something is missing", "Manca un asciugamano in bagno.", "A towel is missing in the bathroom."],
          ["Asking to change room", "Vorrei cambiare camera, per favore.", "I'd like to change rooms, please."],
          ["Asking by what hour you have to leave the room", "Fino a che ora posso stare in camera?", "Until what time can I stay in the room?"],
          ["Asking for the bill", "Vorrei pagare il conto, per favore.", "I'd like to pay the bill, please."]
        ],
        tf: [
          ["Emma ha una prenotazione per due notti.", true, "Emma has a booking for two nights.", 1],
          ["La prenotazione è a nome Walker.", true, "The booking is in the name of Walker.", 1],
          ["La camera di Emma è una camera singola.", false, "Emma's room is a single room.", 2],
          ["Emma dà i passaporti al receptionist.", true, "Emma gives the passports to the receptionist.", 3],
          ["La camera 12 è al secondo piano.", false, "Room 12 is on the second floor.", 4],
          ["L'ascensore è in fondo, a destra.", false, "The lift is at the end, on the right.", 4],
          ["La colazione è in camera.", false, "Breakfast is in the room.", 6],
          ["Nella camera 12 l'aria condizionata funziona bene.", false, "In room 12 the air conditioning works well.", 7]
        ],
        order: [[0, 4]]
      },
      realia: [
        {
          type: "card",
          title: "Hotel Aurora - Prenotazione confermata",
          rows: [
            ["Ospite", "Emma Walker"],
            ["Camera", "matrimoniale con bagno"],
            ["Arrivo", "venerdì 2 agosto"],
            ["Partenza", "domenica 4 agosto"],
            ["Notti", "2"],
            ["Prezzo a notte", "95,00 euro"],
            ["Totale", "190,00 euro"],
            ["Colazione", "inclusa"]
          ],
          en: "Hotel Aurora - Booking confirmed\nGuest: Emma Walker\nRoom: double with bathroom\nArrival: Friday 2 August\nDeparture: Sunday 4 August\nNights: 2\nPrice per night: 95.00 euros\nTotal: 190.00 euros\nBreakfast: included",
          tf: [
            ["La prenotazione è per Emma Walker.", true, "The booking is for Emma Walker.", "Ospite Emma Walker"],
            ["La camera è singola.", false, "The room is a single.", "Camera matrimoniale con bagno"],
            ["La camera ha il bagno.", true, "The room has a bathroom.", "Camera matrimoniale con bagno"],
            ["Emma arriva venerdì 2 agosto.", true, "Emma arrives on Friday 2 August.", "Arrivo venerdì 2 agosto"],
            ["Emma arriva sabato.", false, "Emma arrives on Saturday.", "Arrivo venerdì 2 agosto"],
            ["Emma parte lunedì.", false, "Emma leaves on Monday.", "Partenza domenica 4 agosto"],
            ["Emma sta in hotel tre notti.", false, "Emma stays at the hotel three nights.", "Notti 2"],
            ["Il totale è 200 euro.", false, "The total is 200 euros.", "Totale 190,00 euro"]
          ]
        },
        {
          type: "notice",
          title: "Hotel Aurora: per gli ospiti",
          lines: [
            "GENTILI OSPITI",
            "Vietato fumare in camera e sul balcone.",
            "In giardino è permesso fumare.",
            "Non è permesso portare animali in hotel.",
            "È vietato mangiare in camera.",
            "Si prega di chiudere le finestre prima di uscire.",
            "Colazione: dalle 7:00 alle 10:00.",
            "Il giorno della partenza la camera deve essere libera prima delle 11:00."
          ],
          en: "Hotel Aurora: for guests\nDEAR GUESTS\nNo smoking in the room or on the balcony.\nSmoking is allowed in the garden.\nAnimals are not allowed in the hotel.\nEating in the room is forbidden.\nPlease close the windows before going out.\nBreakfast: from 7:00 to 10:00.\nOn the day of departure the room must be free before 11:00.",
          tf: [
            ["In camera è vietato fumare.", true, "Smoking is forbidden in the room.", "Vietato fumare in camera e sul balcone."],
            ["Sul balcone è permesso fumare.", false, "Smoking is allowed on the balcony.", "Vietato fumare in camera e sul balcone."],
            ["Gli ospiti possono fumare in giardino.", true, "Guests can smoke in the garden.", "In giardino è permesso fumare."],
            ["Gli ospiti possono portare il cane in hotel.", false, "Guests can bring their dog into the hotel.", "Non è permesso portare animali in hotel."],
            ["In camera è permesso mangiare.", false, "Eating is allowed in the room.", "È vietato mangiare in camera."],
            ["L'hotel chiede di chiudere le finestre prima di uscire.", true, "The hotel asks guests to close the windows before going out.", "Si prega di chiudere le finestre prima di uscire."],
            ["La colazione finisce alle undici.", false, "Breakfast ends at eleven.", "Colazione: dalle 7:00 alle 10:00."],
            [
              "Il giorno della partenza gli ospiti possono stare in camera fino alle dodici.",
              false,
              "On the day of departure guests can stay in the room until twelve.",
              "Il giorno della partenza la camera deve essere libera prima delle 11:00."
            ]
          ]
        }
      ],
      listen: [
        {
          kind: "machine",
          voice: "f",
          title: "Hotel Aurora, Verona",
          text: "Hotel Aurora di Verona, buongiorno. La nostra reception è aperta giorno e notte. La colazione per gli ospiti è dalle sette alle dieci. Per prenotare una camera premete uno, o aspettate: un receptionist risponde fra un momento.",
          en: "Hotel Aurora in Verona, good morning. Our reception is open day and night. Breakfast for guests is from seven to ten. To book a room, press one, or wait: a receptionist will answer in a moment.",
          tf: [
            ["L'Hotel Aurora è a Verona.", true, "The Hotel Aurora is in Verona.", "Hotel Aurora di Verona"],
            ["L'Hotel Aurora è a Bologna.", false, "The Hotel Aurora is in Bologna.", "Hotel Aurora di Verona"],
            ["La reception è aperta giorno e notte.", true, "Reception is open day and night.", "La nostra reception è aperta giorno e notte."],
            ["Di notte la reception è chiusa.", false, "At night reception is closed.", "La nostra reception è aperta giorno e notte."],
            ["La colazione è per gli ospiti dell'hotel.", true, "Breakfast is for the hotel's guests.", "La colazione per gli ospiti"],
            ["Gli ospiti fanno colazione dalle sette alle dieci.", true, "Guests have breakfast from seven to ten.", "La colazione per gli ospiti è dalle sette alle dieci"],
            ["Per prenotare una camera, gli ospiti premono due.", false, "To book a room, guests press two.", "Per prenotare una camera premete uno"],
            ["Al telefono non risponde nessuno.", false, "Nobody answers the phone.", "un receptionist risponde fra un momento"]
          ],
          questions: [
            { q: "Quando è aperta la reception?", options: ["Solo di giorno", "Dalle 7:00 alle 10:00", "Giorno e notte"], a: 2, en: "When is reception open?" },
            { q: "A che ora comincia la colazione?", options: ["Alle 8:00", "Alle 10:00", "Alle 7:00"], a: 2, en: "What time does breakfast start?" },
            { q: "Fino a che ora c'è la colazione?", options: ["Fino alle 11:00", "Fino alle 9:00", "Fino alle 10:00"], a: 2, en: "Until what time is breakfast?" }
          ]
        }
      ],
      reading: {
        title: "Hotel Aurora: gli ospiti scrivono",
        text: "Chiara, Roma - Un albergo bello e tranquillo, a dieci minuti a piedi dal centro storico. Le camere sono grandi e pulite e il wi-fi funziona bene. La colazione è buona, con dolci freschi e frutta. Alla reception c'è sempre qualcuno, giorno e notte. Il prezzo, 95 euro a notte, è giusto.\n\nRoberto, Germania - L'hotel è in una zona comoda, ma la mia camera è piccola e rumorosa. In camera l'aria condizionata non funziona, e ad agosto la camera è molto calda. A colazione non c'è niente di salato, e io non mangio dolci. E 95 euro a notte sono troppi.",
        en: "Chiara, Rome - A nice, quiet hotel, ten minutes on foot from the old town. The rooms are big and clean and the wi-fi works well. Breakfast is good, with fresh pastries and fruit. There is always someone at reception, day and night. The price, 95 euros a night, is right.\n\nRoberto, Germany - The hotel is in a convenient area, but my room is small and noisy. The air conditioning in the room doesn't work, and in August the room is very hot. At breakfast there is nothing savoury, and I don't eat sweet things. And 95 euros a night is too much.",
        tf: [
          ["Per Chiara l'albergo è bello e tranquillo.", true, "For Chiara the hotel is nice and quiet.", "Un albergo bello e tranquillo"],
          ["L'hotel è a dieci minuti a piedi dal centro storico.", true, "The hotel is ten minutes on foot from the old town.", "a dieci minuti a piedi dal centro storico"],
          ["Per Chiara il wi-fi non funziona.", false, "For Chiara the wi-fi doesn't work.", "il wi-fi funziona bene"],
          ["A colazione ci sono dolci e frutta.", true, "At breakfast there are pastries and fruit.", "con dolci freschi e frutta"],
          ["Di notte alla reception non c'è nessuno.", false, "At night there is nobody at reception.", "c'è sempre qualcuno, giorno e notte"],
          ["La camera di Roberto è grande e silenziosa.", false, "Roberto's room is big and quiet.", "la mia camera è piccola e rumorosa"],
          ["Nella camera di Roberto l'aria condizionata funziona.", false, "In Roberto's room the air conditioning works.", "In camera l'aria condizionata non funziona"],
          ["Per Roberto il prezzo è giusto.", false, "For Roberto the price is right.", "E 95 euro a notte sono troppi"]
        ],
        questions: [
          {
            q: "Quanto è lontano l'albergo dal centro storico?",
            options: ["Dieci minuti a piedi", "Dieci minuti in autobus", "Venti minuti a piedi"],
            a: 0,
            en: "How far is the hotel from the old town?"
          },
          {
            q: "Come sono le camere per Chiara?",
            options: ["Piccole e rumorose", "Grandi ma sporche", "Grandi e pulite"],
            a: 2,
            en: "What are the rooms like for Chiara?"
          },
          {
            q: "Che cosa c'è a colazione, per Chiara?",
            options: ["Pane e formaggio", "Dolci freschi e frutta", "Prosciutto e uova"],
            a: 1,
            en: "What is there at breakfast, for Chiara?"
          },
          { q: "Quando c'è qualcuno alla reception?", options: ["Solo la mattina", "Solo la sera", "Giorno e notte"], a: 2, en: "When is there someone at reception?" },
          { q: "Quanto costa una notte?", options: ["90 euro", "95 euro", "190 euro"], a: 1, en: "How much does one night cost?" },
          { q: "Com'è la zona dell'hotel per Roberto?", options: ["Comoda", "Brutta", "Lontana dal centro"], a: 0, en: "What is the hotel's area like for Roberto?" }
        ]
      },
      writing2: {
        kind: "request",
        prompt: "Write an e-mail to a hotel to book a room: say the kind of room, the dates (dal ... al ...) and how many people, and ask one question (15-30 words).",
        words: [15, 30],
        model: "Buongiorno, vorrei prenotare una camera doppia per due persone, dal 10 al 13 settembre. Quanto costa a notte, con la colazione? Grazie. Pablo García"
      },
      speaking: {
        prompt: "You arrive at a hotel where you have a booking. Check in.",
        points: ["say you have a booking and give your name", "give the dates of your stay", "ask about breakfast", "ask for the key", "ask by what time you must leave the room"],
        model: "Buonasera. Ho una prenotazione a nome Harris: una camera doppia per una notte, dal 3 al 4 agosto. Ecco il mio passaporto. La colazione è inclusa? Da che ora è? Mi può dare la chiave, per favore? E domani a che ora deve essere libera la camera?"
      },
      roleplay: {
        scenario: "You arrive at a small hotel without a booking. Ask for a room for two nights, the price and what it includes; then report one problem with the room you are given.",
        role: "the receptionist of a small hotel, who says Lei to the guest",
        starter: "Buonasera! Ha una prenotazione?"
      },
      culture: "In Italy every guest shows a passport or identity card at check-in, not only the person who booked: hotels must register everybody who stays with them, so the receptionist may keep the documents for a few minutes. Many towns also add a small tourist tax, per person and per night, to the bill; it is often paid at the hotel at the end of the stay.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Per quante persone è la camera?", "Per due persone: io e mia moglie."],
            ["Quanto costa a notte?", "Ottanta euro, colazione inclusa."],
            ["A che ora c'è la colazione?", "Dalle sette alle dieci."],
            ["Ha un documento, per favore?", "Sì, ecco la mia carta d'identità."],
            ["Quante notti state?", "Due notti, fino a domenica."]
          ]
        },
        {
          t: "match",
          kind: "opposites",
          pairs: [["pulito", "sporco"], ["grande", "piccolo"], ["rumoroso", "silenzioso"], ["aperto", "chiuso"], ["l'arrivo", "la partenza"], ["l'inizio", "la fine"]]
        },
        {
          t: "sort",
          ask: "Who says it: the guest or the receptionist?",
          bins: ["the guest", "the receptionist"],
          items: [
            ["Ho una prenotazione a nome Rossi.", 0],
            ["Ha un documento, per favore?", 1],
            ["La Sua camera è al secondo piano.", 1],
            ["Posso avere la chiave?", 0],
            ["A che ora c'è la colazione?", 0],
            ["Benvenuti in albergo!", 1],
            ["Il wi-fi in camera non funziona.", 0],
            ["La password è sul foglio, in camera.", 1]
          ]
        },
        {
          t: "sort",
          ask: "Does it say a day, a month or a year?",
          bins: ["a day", "a month", "a year"],
          items: [["il tre maggio", 0], ["l'otto marzo", 0], ["il primo giugno", 0], ["ad agosto", 1], ["a dicembre", 1], ["a febbraio", 1], ["nel 2026", 2], ["nel 1999", 2]]
        },
        {
          t: "passage",
          title: "Una prenotazione",
          text: "Buongiorno, vorrei una camera singola ___ dieci al dodici marzo. Arrivo ___ dieci marzo, la sera. La colazione è ___? Pago ___ arrivo con la carta di credito. Grazie, Pablo García",
          gaps: [
            { a: "dal", options: ["dal", "da", "al"] },
            { a: "il", options: ["il", "l'", "al"] },
            { a: "inclusa", options: ["inclusa", "incluso", "inclusi"] },
            { a: "all'", options: ["all'", "al", "a"] }
          ],
          en: "Good morning, I'd like a single room from the tenth to the twelfth of March. I arrive on the tenth of March, in the evening. Is breakfast included? I'll pay on arrival by credit card. Thank you, Pablo García"
        },
        {
          t: "transform",
          how: "formal",
          from: "Puoi cambiare camera, se vuoi.",
          a: "Può cambiare camera, se vuole.",
          also: ["Lei può cambiare camera, se vuole.", "Se vuole, può cambiare camera."],
          en: "You can change rooms, if you like. (formal)"
        },
        {
          t: "transform",
          how: "informal",
          from: "Vuole qualcosa da bere?",
          a: "Vuoi qualcosa da bere?",
          also: ["Tu vuoi qualcosa da bere?"],
          en: "Do you want something to drink? (informal)"
        },
        {
          t: "transform",
          how: "negative",
          from: "C'è qualcuno alla reception.",
          a: "Non c'è nessuno alla reception.",
          also: ["Alla reception non c'è nessuno."],
          en: "There is nobody at reception."
        },
        {
          t: "transform",
          how: "negative",
          from: "Qualcuno risponde al telefono.",
          a: "Nessuno risponde al telefono.",
          also: ["Al telefono non risponde nessuno.", "Non risponde nessuno al telefono."],
          en: "Nobody answers the phone."
        },
        {
          t: "transform",
          how: "formal",
          from: "Hai la chiave della camera?",
          a: "Ha la chiave della camera?",
          also: ["Lei ha la chiave della camera?"],
          en: "Do you have the room key? (formal)"
        },
        {
          t: "transform",
          how: "plural",
          from: "Puoi pagare all'arrivo.",
          a: "Potete pagare all'arrivo.",
          also: ["Voi potete pagare all'arrivo."],
          en: "You (plural) can pay on arrival."
        },
        {
          t: "transform",
          how: "informal",
          from: "Scusi, può ripetere la password?",
          a: "Scusa, puoi ripetere la password?",
          en: "Excuse me, can you repeat the password? (informal)"
        }
      ]
    },
    {
      id: "a1-18",
      title: "Che cosa hai fatto?",
      subtitle: "The weekend and the post office",
      goals: ["Say what you did yesterday and last weekend", "Ask someone about their weekend", "Choose avere or essere for the past", "Use the time words of the past", "Send a parcel and buy stamps at the post office"],
      qlang: "it",
      fields: [
        { en: "the past and travel", from: 0, to: 19 },
        { en: "weekend and post office", from: 20, to: 29 }
      ],
      vocab: [
        ["ieri", "yesterday", "Ieri ho lavorato molto.", "Yesterday I worked a lot."],
        ["ieri sera", "yesterday evening, last night", "Ieri sera ho guardato un film.", "Last night I watched a film."],
        ["stamattina", "this morning", "Stamattina ho fatto colazione al bar.", "This morning I had breakfast at the café."],
        ["la settimana scorsa", "last week", "La settimana scorsa sono andato a Roma.", "Last week I went to Rome."],
        ["l'anno scorso", "last year", "L'anno scorso siamo stati in Italia.", "Last year we were in Italy."],
        ["fa", "ago", "Sono arrivato due giorni fa.", "I arrived two days ago."],
        ["già", "already", "Ho già mangiato.", "I have already eaten."],
        ["non ... ancora", "not yet", "Non ho ancora finito.", "I haven't finished yet."],
        ["restare", "to stay, to remain", "Sono restata a casa.", "I stayed at home."],
        ["visitare", "to visit (a place)", "Abbiamo visitato il museo.", "We visited the museum."],
        ["incontrare", "to meet", "Ho incontrato un'amica in centro.", "I met a friend in the centre."],
        ["la foto", "photo", "Ho fatto molte foto.", "I took a lot of photos."],
        ["stanco", "tired", "Oggi sono stanca.", "I'm tired today."],
        ["divertente", "fun, entertaining", "La festa è stata divertente.", "The party was fun."],
        ["ieri mattina", "yesterday morning", "Ieri mattina sono andata in palestra.", "Yesterday morning I went to the gym."],
        ["oggi pomeriggio", "this afternoon", "Oggi pomeriggio ho studiato in biblioteca.", "This afternoon I studied at the library."],
        ["alla fine", "in the end", "Alla fine abbiamo preso un taxi.", "In the end we took a taxi."],
        ["l'altro ieri", "the day before yesterday", "L'altro ieri sono tornato a casa tardi.", "The day before yesterday I got home late."],
        ["divertirsi", "to have fun", "Alle feste di Giulia ci divertiamo sempre.", "We always have fun at Giulia's parties."],
        ["conoscere", "to get to know, to meet", "Vorrei conoscere la tua famiglia.", "I'd like to meet your family."],
        ["il mittente", "sender", "Il nome del mittente è sul pacco.", "The sender's name is on the parcel."],
        ["il destinatario", "recipient", "Scrivi qui l'indirizzo del destinatario.", "Write the recipient's address here."],
        ["il contenuto", "contents", "Deve scrivere il contenuto sul modulo.", "You must write the contents on the form."],
        ["il peso", "weight", "Qual è il peso del pacco?", "What is the weight of the parcel?"],
        ["la lettera", "letter", "Ieri ho ricevuto una lettera da mia madre.", "Yesterday I received a letter from my mother."],
        ["il pacco", "parcel", "Ho spedito un pacco a mia sorella.", "I sent a parcel to my sister."],
        ["il francobollo", "stamp", "Quanto costa un francobollo per la Spagna?", "How much is a stamp for Spain?"],
        ["spedire", "to send", "Devo spedire questa lettera oggi.", "I have to send this letter today."],
        ["lo sportello", "counter, window", "C'è una lunga fila allo sportello.", "There's a long queue at the counter."],
        ["l'ufficio postale", "post office", "L'ufficio postale apre alle otto e mezza.", "The post office opens at half past eight."]
      ],
      grammar: [
        {
          h: "The passato prossimo with avere",
          table: [
            ["io", "ho mangiato", "I ate / I have eaten"],
            ["tu", "hai mangiato", "you ate"],
            ["lui / lei / Lei", "ha mangiato", "he / she ate"],
            ["noi", "abbiamo mangiato", "we ate"],
            ["voi", "avete mangiato", "you (plural) ate"],
            ["loro", "hanno mangiato", "they ate"]
          ],
          tcols: "sie",
          body: "The **passato prossimo** has two parts: the present of **avere** (**ho, hai, ha, abbiamo, avete, hanno**) and the past participle of the verb. Verbs in -are give **-ato** (mangiare, **mangiato**), verbs in -ere give **-uto** (ricevere, **ricevuto**) and verbs in -ire give **-ito** (dormire, **dormito**).\n\nItalian uses this one tense for both 'I ate' and 'I have eaten': **Ho mangiato** can mean either.\n\nFor the negative, put **non** before avere: **Non ho mangiato**. With avere the participle does not change: **Giulia ha mangiato**, **le ragazze hanno mangiato**.\n\nA verb followed by a direct object (it answers 'what?' or 'whom?') takes avere: **Ho mangiato una pizza**, **Ho visto Giulia**.",
          examples: [
            ["Ieri Sara ha lavorato in ospedale.", "Yesterday Sara worked at the hospital."],
            ["Hai dormito bene?", "Did you sleep well?"],
            ["Abbiamo comprato un regalo per Ana.", "We bought a present for Ana."],
            ["Marco non ha cenato a casa.", "Marco didn't have dinner at home."]
          ]
        },
        {
          h: "The passato prossimo with essere",
          table: [
            ["io", "sono andato / andata", "I went"],
            ["tu", "sei andato / andata", "you went"],
            ["lui / lei", "è andato / è andata", "he went / she went"],
            ["noi", "siamo andati / andate", "we went"],
            ["voi", "siete andati / andate", "you (plural) went"],
            ["loro", "sono andati / andate", "they went"]
          ],
          tcols: "sie",
          body: "A group of verbs takes **essere** instead of avere. They are mostly verbs of movement or of staying: **andare, arrivare, partire, tornare, uscire, entrare, restare, stare, essere**. These verbs never have a direct object.\n\nWith essere the participle agrees with the subject, like an adjective: **Tom è andato**, **Giulia è andata**, **Tom e Pablo sono andati**, **Giulia e Marta sono andate**.\n\nA group of men and women takes the masculine plural: **Emma e Daniel sono andati** a Roma.",
          examples: [
            ["Pablo è andato in biblioteca.", "Pablo went to the library."],
            ["Sara è tornata a casa tardi.", "Sara came home late."],
            ["Gli studenti sono arrivati alle due e mezza.", "The students arrived at half past two."],
            ["Emma e Lucy sono uscite insieme.", "Emma and Lucy went out together."]
          ]
        },
        {
          h: "Irregular participles, avuto, and past time words",
          table: [
            ["fare", "fatto", "Ho fatto una passeggiata."],
            ["vedere", "visto", "Ho visto un film."],
            ["prendere", "preso", "Ho preso il treno."],
            ["essere", "stato / stata", "Sono stata a Milano."],
            ["avere", "avuto", "Ieri ho avuto un esame."]
          ],
          tcols: "iii",
          pairs: "participle",
          body: "Some verbs have an irregular participle. The first four rows of the table are irregular: **fatto** (fare), **visto** (vedere) and **preso** (prendere), all three with avere, and **stato / stata** (essere), which takes essere and agrees with the subject like an adjective. The last row of the table, **avuto** (avere), is regular (-ere gives -uto), and avere takes avere: **Ieri ho avuto un esame**.\n\nThe time words of the past: **ieri**, **ieri sera**, **stamattina**, **la settimana scorsa**, **il mese scorso**, **l'anno scorso**. **Fa** (ago) comes after a period of time: **due giorni fa**, **un mese fa**.\n\n**Già** (already) and **mai** (ever) go between the two parts of the verb: **Ho già mangiato**, **Sei mai stato a Roma?** For 'not yet', put **non** before the verb and **ancora** between the two parts: **Non ho ancora finito**.",
          examples: [
            ["Che cosa hai fatto ieri, Pablo?", "What did you do yesterday, Pablo?"],
            ["Ieri sera abbiamo visto un film francese.", "Last night we saw a French film."],
            ["Stamattina ho preso un caffè con Marco.", "This morning I had a coffee with Marco."],
            ["Sei mai stata a Napoli, Ana?", "Have you ever been to Naples, Ana?"]
          ]
        }
      ],
      phrases: [
        ["Che cosa hai fatto ieri?", "What did you do yesterday?"],
        ["Ieri sera ho visto un film.", "Last night I saw a film."],
        ["Sabato siamo andati al mare.", "On Saturday we went to the seaside."],
        ["Ho preso il treno alle otto.", "I took the train at eight."],
        ["Sei mai stato in Italia?", "Have you ever been to Italy?"],
        ["La settimana scorsa ho lavorato molto.", "Last week I worked a lot."],
        ["Non ho ancora comprato i biglietti.", "I haven't bought the tickets yet."],
        ["Giulia è tornata a casa tardi.", "Giulia got home late."],
        ["Abbiamo mangiato in un ristorante molto buono.", "We ate in a very good restaurant."],
        ["Stamattina ho fatto colazione con mia sorella.", "This morning I had breakfast with my sister."],
        ["Ieri pomeriggio abbiamo giocato a calcio.", "Yesterday afternoon we played football."],
        ["Sono arrivati alla stazione tre giorni fa.", "They arrived at the station three days ago."],
        ["L'anno scorso abbiamo fatto un viaggio in Francia.", "Last year we took a trip to France."],
        ["Ieri sera mia madre è uscita con le amiche.", "Last night my mother went out with her friends."],
        ["Com'è andato il fine settimana?", "How did the weekend go?"],
        ["Siamo partiti presto e siamo tornati tardi.", "We left early and came back late."],
        ["Domenica sera siamo andati al cinema.", "On Sunday evening we went to the cinema."],
        ["Ieri mattina ho spedito un pacco.", "Yesterday morning I sent a parcel."],
        ["Hai già visitato il museo?", "Have you already visited the museum?"],
        ["Alla fine siamo restati a casa.", "In the end we stayed at home."],
        ["Sabato abbiamo fatto un giro in centro.", "On Saturday we went for a stroll around the centre."],
        ["Sono stata a Roma due anni fa.", "I was in Rome two years ago."],
        ["Ho cominciato il corso un mese fa.", "I started the course a month ago."],
        ["Ho visto questo film tre settimane fa.", "I saw this film three weeks ago."],
        ["Abbiamo fatto una foto davanti al Duomo.", "We took a photo in front of the cathedral."]
      ],
      dialogue: {
        title: "Un fine settimana a Firenze",
        setting: "On Monday evening at the school Giulia, whose sister Marta is visiting from Napoli, asks Tom about his weekend.",
        cast: { Giulia: "f", Tom: "m" },
        lines: [
          ["Giulia", "Ciao, Tom! Che cosa hai fatto nel fine settimana?", "Hi, Tom! What did you do at the weekend?"],
          ["Tom", "Sono andato a Firenze con Pablo.", "I went to Florence with Pablo."],
          ["Giulia", "Che bello! Avete preso il treno?", "How lovely! Did you take the train?"],
          ["Tom", "Sì, siamo partiti sabato mattina alle otto.", "Yes, we left on Saturday morning at eight."],
          ["Giulia", "E che cosa avete visto?", "And what did you see?"],
          ["Tom", "Abbiamo visitato un museo e abbiamo visto il Duomo. Ho fatto molte foto!", "We visited a museum and we saw the cathedral. I took lots of photos!"],
          ["Giulia", "Avete mangiato bene?", "Did you eat well?"],
          ["Tom", "Benissimo! Sabato sera abbiamo cenato in un ristorante in centro.", "Really well! On Saturday evening we had dinner in a restaurant in the centre."],
          ["Giulia", "Io sono restata a casa e ho studiato molto.", "I stayed at home and studied a lot."],
          ["Tom", "Non sei uscita?", "Didn't you go out?"],
          ["Giulia", "Sì, ieri sera sono stata al cinema con mia sorella.", "Yes, I did: last night I went to the cinema with my sister."],
          ["Tom", "Brava! Io oggi sono molto stanco: siamo tornati tardi.", "Good for you! I'm very tired today: we got back late."]
        ],
        questions: [
          { q: "Con chi è andato a Firenze Tom?", options: ["Con sua sorella", "Con Giulia", "Con Pablo"], a: 2, en: "Who did Tom go to Florence with?" },
          { q: "Quando sono partiti Tom e Pablo?", options: ["Sabato mattina", "Sabato sera", "Domenica mattina"], a: 0, en: "When did Tom and Pablo leave?" },
          { q: "A che ora sono partiti?", options: ["Alle otto", "Alle undici", "Alle nove"], a: 0, en: "What time did they leave?" },
          { q: "Che cosa hanno visto a Firenze?", options: ["Il Colosseo", "Il Duomo", "Lo stadio"], a: 1, en: "What did they see in Florence?" },
          { q: "Chi ha fatto molte foto?", options: ["Pablo", "Giulia", "Tom"], a: 2, en: "Who took lots of photos?" },
          {
            q: "Dove hanno cenato sabato sera?",
            options: ["In un bar vicino al Duomo", "In un ristorante in centro", "A casa di Pablo"],
            a: 1,
            en: "Where did they have dinner on Saturday evening?"
          }
        ],
        order: [[8, 11]]
      },
      drills: [
        {
          q: "Ieri io ___ molto in ufficio.",
          a: "ho lavorato",
          options: ["ho lavorato", "hai lavorato", "sono lavorato"],
          en: "Yesterday I worked a lot at the office.",
          g: 0,
          base: "lavorare",
          typed: true
        },
        {
          q: "Tu ___ la lettera di Giulia?",
          a: "hai ricevuto",
          options: ["hai ricevuto", "ha ricevuto", "sei ricevuto"],
          en: "Did you get Giulia's letter? (informal)",
          g: 0,
          base: "ricevere",
          typed: true
        },
        {
          q: "Noi ___ il pranzo per i nonni.",
          a: "abbiamo preparato",
          options: ["siamo preparati", "avete preparato", "abbiamo preparato"],
          en: "We made lunch for the grandparents.",
          g: 0,
          base: "preparare",
          typed: true
        },
        {
          q: "Voi ___ il calcio alla televisione?",
          a: "avete guardato",
          options: ["siete guardati", "abbiamo guardato", "avete guardato"],
          en: "Did you (plural) watch the football on television?",
          g: 0,
          base: "guardare",
          typed: true
        },
        {
          q: "Pablo e Tom ___ un regalo per Giulia.",
          a: "hanno comprato",
          options: ["hanno comprato", "sono comprati", "ha comprato"],
          en: "Pablo and Tom bought a present for Giulia.",
          g: 0,
          base: "comprare",
          typed: true
        },
        {
          q: "Professore, ___ bene?",
          a: "ha dormito",
          options: ["è dormito", "ha dormito", "hai dormito"],
          en: "Professor, did you sleep well? (formal)",
          g: 0,
          base: "dormire",
          typed: true
        },
        {
          q: "Scusi, ___ il modulo?",
          a: "ha compilato",
          options: ["ha compilato", "hai compilato", "avete compilato"],
          en: "Excuse me, have you filled in the form? (formal)",
          g: 0,
          base: "compilare",
          typed: true
        },
        {
          q: "Lei ___ con il bancomat?",
          a: "ha pagato",
          options: ["è pagata", "ha pagato", "hai pagato"],
          en: "Did you pay by debit card? (formal)",
          g: 0,
          base: "pagare",
          typed: true
        },
        {
          q: "Ieri sera io non ___ con la mia famiglia.",
          a: "ho cenato",
          options: ["hai cenato", "ho cenato", "sono cenato"],
          en: "Last night I didn't have dinner with my family.",
          g: 0,
          base: "cenare",
          typed: true
        },
        {
          q: "Tu ___ il museo con Pablo?",
          a: "hai visitato",
          options: ["hanno visitato", "hai visitato", "sei visitato"],
          en: "Did you visit the museum with Pablo? (informal)",
          g: 0,
          base: "visitare",
          typed: true
        },
        {
          q: "Sara e Marta ___ Giulia alla stazione.",
          a: "hanno incontrato",
          options: ["abbiamo incontrato", "sono incontrate", "hanno incontrato"],
          en: "Sara and Marta met Giulia at the station.",
          g: 0,
          base: "incontrare",
          typed: true
        },
        {
          q: "L'anno scorso noi ___ l'italiano a Bologna.",
          a: "abbiamo studiato",
          options: ["abbiamo studiato", "siamo studiati", "hanno studiato"],
          en: "Last year we studied Italian in Bologna.",
          g: 0,
          base: "studiare",
          typed: true
        },
        {
          q: "Ragazzi, ___ i compiti?",
          a: "avete finito",
          options: ["hai finito", "siete finiti", "avete finito"],
          en: "Guys, have you (plural) finished your homework?",
          g: 0,
          base: "finire",
          typed: true
        },
        {
          q: "Ieri pomeriggio io ___ musica italiana.",
          a: "ho ascoltato",
          options: ["ho ascoltato", "sono ascoltato", "ha ascoltato"],
          en: "Yesterday afternoon I listened to Italian music.",
          g: 0,
          base: "ascoltare",
          typed: true
        },
        {
          q: "Emma e Daniel ___ una camera matrimoniale.",
          a: "hanno prenotato",
          options: ["sono prenotati", "hanno prenotato", "avete prenotato"],
          en: "Emma and Daniel booked a double room.",
          g: 0,
          base: "prenotare",
          typed: true
        },
        {
          q: "Ieri sera Giulia ___ con Marta.",
          a: "è uscita",
          options: ["ha uscito", "è uscita", "è uscito"],
          en: "Last night Giulia went out with Marta.",
          g: 1,
          base: "uscire",
          typed: true
        },
        {
          q: "Sono Tom. Stamattina ___ al lavoro alle sette.",
          a: "sono arrivato",
          options: ["sono arrivato", "sono arrivata", "ho arrivato"],
          en: "I'm Tom. This morning I got to work at seven.",
          g: 1,
          base: "arrivare",
          typed: true
        },
        {
          q: "Sono Ana. Domenica ___ a casa con un'amica.",
          a: "sono restata",
          options: ["sono restata", "ho restato", "sono restato"],
          en: "I'm Ana. On Sunday I stayed at home with a friend.",
          g: 1
        },
        {
          q: "Marco, quando ___ da Londra?",
          a: "sei tornato",
          options: ["sei tornato", "è tornato", "sei tornata"],
          en: "Marco, when did you get back from London? (informal)",
          g: 1,
          base: "tornare",
          typed: true
        },
        {
          q: "Ana, a che ora ___ ieri sera?",
          a: "sei uscita",
          options: ["è uscita", "sei uscita", "sei uscito"],
          en: "Ana, what time did you go out last night? (informal)",
          g: 1,
          base: "uscire",
          typed: true
        },
        {
          q: "Ragazzi, ___ alla stazione in taxi?",
          a: "siete andati",
          options: ["siete andati", "siamo andati", "sei andato"],
          en: "Guys, did you (plural) go to the station by taxi?",
          g: 1
        },
        {
          q: "Giulia e Marta, ___ a Roma in treno?",
          a: "siete arrivate",
          options: ["siete arrivate", "siete arrivati", "sono arrivate"],
          en: "Giulia and Marta, did you (plural) arrive in Rome by train?",
          g: 1,
          base: "arrivare",
          typed: true
        },
        {
          q: "Io e Pablo ___ per Firenze sabato mattina.",
          a: "siamo partiti",
          options: ["siamo partiti", "abbiamo partito", "siamo partite"],
          en: "Pablo and I left for Florence on Saturday morning.",
          g: 1,
          base: "partire",
          typed: true
        },
        {
          q: "Sono Giulia. Io e mia sorella ___ al cinema domenica sera.",
          a: "siamo andate",
          options: ["siamo andate", "sono andate", "siamo andati"],
          en: "I'm Giulia. My sister and I went to the cinema on Sunday evening.",
          g: 1,
          base: "andare",
          typed: true
        },
        {
          q: "Io e Pablo ___ a Firenze due giorni.",
          a: "siamo restati",
          options: ["siamo restati", "abbiamo restato", "siamo restate"],
          en: "Pablo and I stayed in Florence for two days.",
          g: 1
        },
        {
          q: "L'altro ieri Daniel ___ dal lavoro alle dieci.",
          a: "è tornato",
          options: ["ha tornato", "è tornata", "è tornato"],
          en: "The day before yesterday Daniel came back from work at ten.",
          g: 1,
          base: "tornare",
          typed: true
        },
        {
          q: "Gli studenti ___ in classe alle nove.",
          a: "sono entrati",
          options: ["hanno entrato", "sono entrate", "sono entrati"],
          en: "The students went into the classroom at nine.",
          g: 1
        },
        {
          q: "Carla e Laura ___ per Londra ieri mattina.",
          a: "sono partite",
          options: ["siete partite", "sono partiti", "sono partite"],
          en: "Carla and Laura left for London yesterday morning.",
          g: 1
        },
        {
          q: "Il treno ___ in ritardo.",
          a: "è arrivato",
          options: ["è arrivato", "è arrivata", "sono arrivati"],
          en: "The train arrived late.",
          g: 1,
          base: "arrivare",
          typed: true
        },
        {
          q: "Sono Sara. La settimana scorsa ___ a Londra in aereo.",
          a: "sono andata",
          options: ["sono andato", "sono andata", "ho andato"],
          en: "I'm Sara. Last week I went to London by plane.",
          g: 1,
          base: "andare",
          typed: true
        },
        {
          q: "Marco, ___ in palestra stamattina?",
          a: "sei andato",
          options: ["sei andata", "sei andato", "siete andati"],
          en: "Marco, did you go to the gym this morning? (informal)",
          g: 1,
          base: "andare",
          typed: true
        },
        {
          q: "Ieri sera Marco ha ___ un film alla televisione.",
          a: "visto",
          options: ["vista", "visto", "vedito"],
          en: "Last night Marco saw a film on television.",
          g: 2,
          base: "vedere",
          typed: true
        },
        {
          q: "Ho ___ Sara in centro tre giorni fa.",
          a: "visto",
          options: ["vedito", "visto", "vista"],
          en: "I saw Sara in the centre three days ago.",
          g: 2,
          base: "vedere",
          typed: true
        },
        {
          q: "Stamattina Ana ha ___ una passeggiata nel parco.",
          a: "fatto",
          options: ["fatta", "fatto", "fatti"],
          en: "This morning Ana went for a walk in the park.",
          g: 2,
          base: "fare",
          typed: true
        },
        {
          q: "Che cosa avete ___ sabato sera, ragazzi?",
          a: "fatto",
          options: ["fatti", "fatte", "fatto"],
          en: "What did you (plural) do on Saturday evening, guys?",
          g: 2,
          base: "fare",
          typed: true
        },
        {
          q: "Ieri mia madre ha ___ una torta per il compleanno di mio padre.",
          a: "fatto",
          options: ["fatte", "fatto", "fatta"],
          en: "Yesterday my mother made a cake for my father's birthday.",
          g: 2,
          base: "fare",
          typed: true
        },
        {
          q: "Stamattina ho ___ l'autobus delle sette.",
          a: "preso",
          options: ["prenduto", "preso", "presa"],
          en: "This morning I took the seven o'clock bus.",
          g: 2,
          base: "prendere",
          typed: true
        },
        {
          q: "Emma e Daniel hanno ___ un taxi per l'aeroporto.",
          a: "preso",
          options: ["prenduto", "presi", "preso"],
          en: "Emma and Daniel took a taxi to the airport.",
          g: 2,
          base: "prendere",
          typed: true
        },
        {
          q: "Che cosa hai ___ al bar, Chiara?",
          a: "preso",
          options: ["prenduto", "presa", "preso"],
          en: "What did you (informal) have at the café, Chiara?",
          g: 2,
          base: "prendere",
          typed: true
        },
        {
          q: "Sei mai ___ a Londra, Pablo?",
          a: "stato",
          options: ["stato", "stati", "stata"],
          en: "Have you ever been to London, Pablo?",
          g: 2,
          base: "essere",
          typed: true
        },
        {
          q: "L'anno scorso le mie sorelle sono ___ in Spagna.",
          a: "state",
          options: ["state", "stata", "stati"],
          en: "Last year my sisters were in Spain.",
          g: 2,
          base: "essere",
          typed: true
        },
        {
          q: "Sabato Tom e Pablo sono ___ a Firenze.",
          a: "stati",
          options: ["stato", "stati", "state"],
          en: "On Saturday Tom and Pablo were in Florence.",
          g: 2,
          base: "essere",
          typed: true
        },
        {
          q: "Il 6 luglio Ana è ___ a Firenze con Pablo.",
          a: "stata",
          options: ["stata", "stati", "stato"],
          en: "On 6 July Ana was in Florence with Pablo.",
          g: 2,
          base: "essere",
          typed: true
        },
        { q: "Sono arrivata a Bologna due mesi ___.", a: "fa", options: ["scorso", "fa", "già"], en: "I arrived in Bologna two months ago.", g: 2 },
        { q: "Ho ___ comprato i biglietti per il concerto.", a: "già", options: ["già", "ancora", "fa"], en: "I've already bought the tickets for the concert.", g: 2 },
        { q: "Marco non ha ___ finito il lavoro.", a: "ancora", options: ["ancora", "fa", "già"], en: "Marco hasn't finished the work yet.", g: 2 }
      ],
      pratica: {
        title: "Alla posta",
        setting: "At the post office, Tom sends a parcel to his sister in Boston and buys two stamps.",
        cast: { Impiegata: "f", Tom: "m" },
        learner: "Tom",
        lines: [
          ["Tom", "Buongiorno. Vorrei spedire questo pacco negli Stati Uniti.", "Good morning. I'd like to send this parcel to the United States."],
          ["Impiegata", "Buongiorno. Che cosa c'è dentro?", "Good morning. What's inside?"],
          ["Tom", "Un libro e una maglietta. Ho già compilato il modulo.", "A book and a T-shirt. I've already filled in the form."],
          ["Impiegata", "Bene, pesa un chilo. Posta ordinaria o veloce?", "Good, it weighs one kilo. Ordinary or fast post?"],
          ["Tom", "Ordinaria, per favore. Quanti giorni ci vogliono? E quanto costa?", "Ordinary, please. How many days does it take? And how much is it?"],
          ["Impiegata", "Di solito ci vogliono dieci giorni. Sono ventotto euro.", "It usually takes ten days. That's twenty-eight euros."],
          ["Tom", "D'accordo. Vorrei anche due francobolli per gli Stati Uniti.", "All right. I'd also like two stamps for the United States."],
          ["Impiegata", "Ecco i francobolli. In tutto sono trentatré euro.", "Here are the stamps. That's thirty-three euros altogether."],
          ["Tom", "Pago con il bancomat. Mi dà la ricevuta, per favore?", "I'll pay by debit card. Can you give me the receipt, please?"],
          ["Impiegata", "Certo, ecco la ricevuta. Grazie e buona giornata!", "Of course, here's the receipt. Thank you and have a good day!"]
        ],
        phrases: [
          ["Saying you want to send something", "Vorrei spedire un pacco a mia sorella.", "I'd like to send a parcel to my sister."],
          ["Saying where to", "Il pacco va a Boston, negli Stati Uniti.", "The parcel is going to Boston, in the United States."],
          ["Saying what is inside", "Dentro ci sono un libro e una maglietta.", "Inside there's a book and a T-shirt."],
          ["Asking how long it takes", "Quanti giorni ci vogliono per Boston?", "How many days does it take to Boston?"],
          ["Asking the price", "Quanto costa la posta veloce?", "How much is fast post?"],
          ["Choosing the kind of post", "Preferisco la posta ordinaria.", "I prefer ordinary post."],
          ["Asking for stamps", "Vorrei anche due francobolli, per favore.", "I'd also like two stamps, please."],
          ["Saying you have filled in the form", "Ho già compilato il modulo per il pacco.", "I've already filled in the form for the parcel."],
          ["Asking for the receipt", "Posso avere la ricevuta, per favore?", "Can I have the receipt, please?"]
        ],
        tf: [
          ["Tom vuole spedire un pacco negli Stati Uniti.", true, "Tom wants to send a parcel to the United States.", 0],
          ["Nel pacco ci sono due libri.", false, "There are two books in the parcel.", 2],
          ["Tom non ha ancora compilato il modulo.", false, "Tom hasn't filled in the form yet.", 2],
          ["Il pacco pesa un chilo.", true, "The parcel weighs one kilo.", 3],
          ["Tom sceglie la posta veloce.", false, "Tom chooses fast post.", 4],
          ["Di solito ci vogliono dieci giorni.", true, "It usually takes ten days.", 5],
          ["Il pacco costa 33 euro.", false, "The parcel costs 33 euros.", 5],
          ["Tom paga in contanti.", false, "Tom pays in cash.", 8]
        ],
        order: [[5, 9]]
      },
      realia: [
        {
          type: "form",
          title: "Ufficio postale: modulo per pacchi",
          source: "Mi chiamo Tom Harris e abito in via Cavour 8, 40124 Bologna. Venerdì ho comprato un libro e una maglietta per mia sorella. Mia sorella si chiama Kate Miller e abita a Boston, negli Stati Uniti. Il suo indirizzo è 45 Maple Street. Ieri sera ho compilato il modulo e stamattina sono andato all'ufficio postale. Ho spedito il pacco con la posta ordinaria: pesa un chilo.",
          en: "My name is Tom Harris and I live at via Cavour 8, 40124 Bologna. On Friday I bought a book and a T-shirt for my sister. My sister is called Kate Miller and she lives in Boston, in the United States. Her address is 45 Maple Street. Last night I filled in the form and this morning I went to the post office. I sent the parcel by ordinary post: it weighs one kilo.",
          tf: [
            ["Tom abita a Firenze.", false, "Tom lives in Florence.", "abito in via Cavour 8, 40124 Bologna"],
            ["Tom ha comprato un libro e una maglietta.", true, "Tom bought a book and a T-shirt.", "ho comprato un libro e una maglietta"],
            ["Tom ha comprato i regali domenica.", false, "Tom bought the presents on Sunday.", "Venerdì ho comprato un libro"],
            ["La sorella di Tom si chiama Kate Miller.", true, "Tom's sister is called Kate Miller.", "Mia sorella si chiama Kate Miller"],
            ["Kate abita a Londra.", false, "Kate lives in London.", "abita a Boston, negli Stati Uniti"],
            ["L'indirizzo di Kate è 45 Maple Street.", true, "Kate's address is 45 Maple Street.", "Il suo indirizzo è 45 Maple Street."],
            ["Tom ha compilato il modulo stamattina.", false, "Tom filled in the form this morning.", "Ieri sera ho compilato il modulo"],
            ["Il pacco pesa due chili.", false, "The parcel weighs two kilos.", "pesa un chilo"]
          ],
          fields: [
            ["Mittente: nome e cognome", "Tom Harris"],
            ["Indirizzo del mittente", "via Cavour 8"],
            ["CAP", "40124"],
            ["Città", "Bologna"],
            ["Destinatario: nome e cognome", "Kate Miller"],
            ["Indirizzo del destinatario", "45 Maple Street"],
            ["Città del destinatario", "Boston"],
            ["Paese del destinatario", "Stati Uniti", ["gli Stati Uniti"]],
            ["Contenuto", "un libro e una maglietta", ["libro e maglietta", "un libro, una maglietta"]],
            ["Peso", "un chilo", ["1 chilo", "1 kg"]],
            ["Spedizione", "posta ordinaria", ["ordinaria"]]
          ]
        }
      ],
      reading: {
        title: "Una settimana a Roma",
        text: "Cara Giulia,\n\nla settimana scorsa sono stata a Roma con mio marito. Siamo partiti lunedì mattina e abbiamo preso il treno. Siamo arrivati alle undici.\n\nAbbiamo visitato molti musei e abbiamo visto il Colosseo. Ho fatto molte foto! Mercoledì ho incontrato un'amica e abbiamo cenato insieme in un ristorante in centro.\n\nIeri siamo tornati a casa. Il viaggio è stato divertente, ma oggi sono molto stanca!\n\nA presto,\nEmma",
        en: "Dear Giulia,\n\nlast week I was in Rome with my husband. We left on Monday morning and took the train. We arrived at eleven.\n\nWe visited lots of museums and we saw the Colosseum. I took lots of photos! On Wednesday I met a friend and we had dinner together in a restaurant in the centre.\n\nYesterday we came back home. The trip was fun, but today I'm very tired!\n\nSee you soon,\nEmma",
        questions: [
          { q: "Con chi è andata a Roma Emma?", options: ["Con un'amica", "Con suo marito", "Con Giulia"], a: 1, en: "Who did Emma go to Rome with?" },
          { q: "Quando sono partiti?", options: ["Lunedì mattina", "Mercoledì sera", "Sabato mattina"], a: 0, en: "When did they leave?" },
          { q: "Come sono andati a Roma?", options: ["In treno", "In aereo", "In macchina"], a: 0, en: "How did they travel to Rome?" },
          { q: "A che ora sono arrivati?", options: ["Alle nove", "Alle otto", "Alle undici"], a: 2, en: "What time did they arrive?" },
          { q: "Che cosa hanno visto?", options: ["Il Colosseo", "Lo stadio", "Il Duomo"], a: 0, en: "What did they see?" },
          { q: "Chi ha incontrato Emma mercoledì?", options: ["Un'amica", "Giulia", "Suo marito"], a: 0, en: "Who did Emma meet on Wednesday?" }
        ],
        tf: [
          ["Emma è stata a Roma con suo marito.", true, "Emma was in Rome with her husband.", "sono stata a Roma con mio marito"],
          ["Emma e suo marito sono partiti sabato.", false, "Emma and her husband left on Saturday.", "Siamo partiti lunedì mattina"],
          ["Sono andati a Roma in macchina.", false, "They went to Rome by car.", "abbiamo preso il treno"],
          ["Sono arrivati alle undici.", true, "They arrived at eleven.", "Siamo arrivati alle undici."],
          ["Hanno visto il Colosseo.", true, "They saw the Colosseum.", "abbiamo visto il Colosseo"],
          ["Emma non ha fatto foto.", false, "Emma didn't take any photos.", "Ho fatto molte foto!"],
          ["Emma e l'amica hanno cenato a casa.", false, "Emma and her friend had dinner at home.", "abbiamo cenato insieme in un ristorante in centro"],
          ["Il viaggio è stato noioso.", false, "The trip was boring.", "Il viaggio è stato divertente"]
        ]
      },
      writing: {
        prompt: "Write a short email to an Italian friend about your last weekend. Say where you went, how you travelled, what you did, and ask about their weekend.",
        words: [20, 40],
        model: "Ciao Marco! Sabato sono andato al mare con i miei amici. Abbiamo preso il treno. Abbiamo mangiato il pesce e ho fatto molte foto. Domenica sono restato a casa e ho visto un film. E tu, che cosa hai fatto?"
      },
      writing2: { kind: "form", realia: 0, prompt: "Fill in the parcel form for a parcel you send to a friend abroad." },
      speaking: {
        prompt: "Say what you did yesterday and recently.",
        points: ["Your day yesterday", "Yesterday evening", "This morning", "A recent trip"],
        model: "Ieri ho lavorato molto e sono tornato a casa alle sette. Ho cenato con la mia famiglia e poi abbiamo visto un film. Stamattina ho fatto colazione al bar. La settimana scorsa sono stato a Londra."
      },
      roleplay: {
        scenario: "It is Monday and an Italian friend asks about your weekend. Say where you went, what you did and saw, who you were with, and ask what they did.",
        role: "a friendly Italian colleague catching up on Monday morning",
        starter: "Ciao! Che cosa hai fatto nel fine settimana?"
      },
      culture: "The passato prossimo is the everyday spoken past tense in most of Italy, covering both 'I did' and 'I have done'. After a trip or an event, Italians will often ask Com'è andata? (How did it go?); a simple answer is Benissimo!",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Che cosa hai visto al cinema?", "Un film francese."],
            ["Dove sei andata sabato?", "Al mare."],
            ["Con chi hai cenato ieri?", "Con mia sorella."],
            ["A che ora sei tornato a casa?", "Alle undici."],
            ["Hai già spedito il pacco?", "No, non ancora."]
          ]
        },
        {
          t: "match",
          kind: "halves",
          pairs: [["Stamattina ho preso", "l'autobus delle otto."], ["La settimana scorsa siamo stati", "a Napoli."], ["Ho fatto", "molte foto al mare."], ["Non ho ancora", "finito i compiti."], ["Sono arrivati due giorni", "fa."]]
        },
        {
          t: "sort",
          ask: "Which verb does it take in the passato prossimo: avere or essere?",
          bins: ["avere", "essere"],
          items: [["mangiare", 0], ["andare", 1], ["visitare", 0], ["partire", 1], ["comprare", 0], ["tornare", 1], ["dormire", 0], ["restare", 1]]
        },
        {
          t: "sort",
          ask: "Does it talk about the past, or about now and later?",
          bins: ["the past", "now or later"],
          items: [["ieri sera", 0], ["domani", 1], ["la settimana scorsa", 0], ["stasera", 1], ["due giorni fa", 0], ["il mese prossimo", 1], ["l'altro ieri", 0], ["adesso", 1]]
        },
        {
          t: "passage",
          title: "Il sabato di Marco",
          text: "Sabato mattina Marco ___ in palestra. Poi ___ un caffè al bar con Pablo. Il pomeriggio ___ a casa e ___ un film. La sera ___ con gli amici e ___ a casa tardi.",
          gaps: [
            { a: "è andato", base: "andare" },
            { a: "ha preso", options: ["ha preso", "ha prenduto", "è preso"] },
            { a: "è restato", base: "restare" },
            { a: "ha visto", options: ["ha visto", "è visto", "ha vista"] },
            { a: "è uscito", base: "uscire" },
            { a: "è tornato", base: "tornare" }
          ],
          en: "On Saturday morning Marco went to the gym. Then he had a coffee at the café with Pablo. In the afternoon he stayed at home and watched a film. In the evening he went out with his friends and came home late."
        },
        { t: "transform", how: "negative", from: "Ho visto il Duomo.", a: "Non ho visto il Duomo.", en: "I didn't see the cathedral." },
        { t: "transform", how: "negative", from: "Marco è andato al cinema.", a: "Marco non è andato al cinema.", en: "Marco didn't go to the cinema." },
        {
          t: "transform",
          how: "formal",
          from: "Hai spedito la lettera?",
          a: "Ha spedito la lettera?",
          also: ["Lei ha spedito la lettera?"],
          en: "Did you send the letter? (formal)"
        },
        {
          t: "transform",
          how: "informal",
          from: "Dove ha comprato il biglietto?",
          a: "Dove hai comprato il biglietto?",
          also: ["Tu dove hai comprato il biglietto?", "Dove hai comprato il biglietto tu?"],
          en: "Where did you buy the ticket? (informal)"
        },
        { t: "transform", how: "plural", from: "La ragazza è tornata tardi.", a: "Le ragazze sono tornate tardi.", en: "The girls came home late." },
        { t: "transform", how: "formal", from: "Sei stata a Roma?", a: "È stata a Roma?", also: ["Lei è stata a Roma?"], en: "Have you been to Rome? (formal)" }
      ]
    },
    {
      id: "a1-19",
      title: "Di ritorno dalle vacanze",
      subtitle: "Holidays, the weather and a lost rucksack",
      goals: ["Tell someone about a trip", "Say what the weather is like and what it was like", "Say how a place or a holiday was", "Report a lost thing and describe it", "Write a postcard"],
      qlang: "it",
      fields: [
        { en: "weather", from: 0, to: 10 },
        { en: "seasons and holidays", from: 11, to: 28 },
        { en: "luggage and describing a thing", from: 29, to: 42 }
      ],
      vocab: [
        ["il tempo", "weather", "Che tempo fa oggi?", "What's the weather like today?"],
        ["piovere", "to rain", "Oggi piove.", "It's raining today."],
        ["il sole", "sun", "D'estate al lago c'è sempre il sole.", "In summer there's always sun at the lake."],
        ["nevicare", "to snow", "In inverno in montagna nevica spesso.", "In winter it often snows in the mountains."],
        ["il vento", "wind", "Oggi al mare c'è molto vento.", "Today it's very windy at the seaside."],
        ["nuvoloso", "cloudy", "Stamattina è nuvoloso, ma non piove.", "This morning it's cloudy, but it isn't raining."],
        ["la temperatura", "temperature", "Oggi la temperatura è di trenta gradi.", "Today the temperature is thirty degrees."],
        ["sereno", "clear, fine (of the sky)", "Oggi è sereno e fa bel tempo.", "Today it's clear and the weather is fine."],
        ["la nuvola", "cloud", "C'è una nuvola nera sopra il lago.", "There's a black cloud over the lake."],
        ["il temporale", "storm", "Ieri sera c'è stato un temporale.", "Yesterday evening there was a storm."],
        ["il grado", "degree", "Stamattina a Trento ci sono quindici gradi.", "This morning it's fifteen degrees in Trento."],
        ["l'estate", "summer", "In estate andiamo al mare.", "In summer we go to the seaside."],
        ["l'inverno", "winter", "In inverno sto spesso a casa.", "In winter I often stay at home."],
        ["le vacanze", "holidays, vacation", "Ad agosto sono in vacanza.", "In August I'm on holiday."],
        ["rimanere", "to stay / to remain", "Siamo rimasti a Firenze due giorni.", "We stayed in Florence for two days."],
        ["l'agriturismo", "farm holiday", "Abbiamo dormito in un agriturismo in campagna.", "We slept at a farm stay in the countryside."],
        ["la primavera", "spring", "In primavera il parco è molto bello.", "In spring the park is very beautiful."],
        ["l'autunno", "autumn", "In autunno a Bologna piove spesso.", "In autumn it often rains in Bologna."],
        ["la montagna", "mountains", "Ad agosto vado in montagna con gli amici.", "In August I go to the mountains with my friends."],
        ["la spiaggia", "beach", "La spiaggia è piena di turisti.", "The beach is full of tourists."],
        ["la visita guidata", "guided tour", "La visita guidata del museo dura un'ora.", "The guided tour of the museum lasts an hour."],
        ["la natura", "nature", "Mi piace la natura, e vado spesso in montagna.", "I like nature, and I often go to the mountains."],
        ["la campagna", "countryside", "I miei nonni abitano in campagna.", "My grandparents live in the countryside."],
        ["il campeggio", "campsite", "Il campeggio è vicino al lago.", "The campsite is near the lake."],
        ["passare", "to spend (time)", "Abbiamo passato una settimana al mare.", "We spent a week at the seaside."],
        ["la cartolina", "postcard", "Ho comprato una cartolina per mia madre.", "I bought a postcard for my mother."],
        ["la gita", "day trip", "Domenica facciamo una gita a Ferrara.", "On Sunday we're going on a day trip to Ferrara."],
        ["il lago", "lake", "L'acqua del lago è fresca.", "The water of the lake is cool."],
        ["l'isola", "island", "La Sicilia è un'isola molto grande.", "Sicily is a very big island."],
        ["la valigia", "suitcase", "Ho messo tutto in una valigia piccola.", "I put everything in a small suitcase."],
        ["perdere", "to lose / to miss", "Ho perso il treno delle otto.", "I missed the eight o'clock train."],
        ["nascere", "to be born", "Pablo è nato a Madrid.", "Pablo was born in Madrid."],
        ["l'ombrello", "umbrella", "Prendi l'ombrello, oggi piove!", "Take the umbrella, it's raining today!"],
        ["la macchina fotografica", "camera", "Ho una macchina fotografica nuova.", "I have a new camera."],
        ["le scarpe da trekking", "walking boots", "In montagna porto sempre le scarpe da trekking.", "In the mountains I always wear walking boots."],
        ["la crema solare", "sun cream", "Al mare metto sempre la crema solare.", "At the seaside I always put on sun cream."],
        ["la guida", "guidebook", "Ho comprato una guida di Verona.", "I bought a guidebook to Verona."],
        ["gli occhiali da sole", "sunglasses", "Ho perso gli occhiali da sole in spiaggia.", "I lost my sunglasses on the beach."],
        ["il costume", "swimsuit", "Metti il costume nella valigia!", "Put the swimsuit in the suitcase!"],
        ["il bagaglio", "luggage", "Il mio bagaglio è arrivato in ritardo.", "My luggage arrived late."],
        ["l'ufficio oggetti smarriti", "lost property office", "L'ufficio oggetti smarriti è in stazione.", "The lost property office is in the station."],
        ["pieno", "full", "Il treno era pieno.", "The train was full."],
        ["vuoto", "empty", "Il frigorifero è vuoto.", "The fridge is empty."]
      ],
      grammar: [
        {
          h: "Nine more irregular participles",
          table: [
            ["dire", "detto", "said"],
            ["leggere", "letto", "read"],
            ["scrivere", "scritto", "written"],
            ["mettere", "messo", "put"],
            ["chiedere", "chiesto", "asked"],
            ["aprire", "aperto", "opened"],
            ["chiudere", "chiuso", "closed"],
            ["perdere", "perso", "lost"],
            ["bere", "bevuto", "drunk"]
          ],
          tcols: "iie",
          pairs: "participle",
          body: "Many everyday verbs, most of them in **-ere**, have a participle that you learn by heart, together with the infinitive: **dire** gives **detto**, **leggere** gives **letto**, **chiudere** gives **chiuso**. The table has nine of these verbs.\n\nAll nine verbs in the table take **avere** in the passato prossimo: **Ho detto**, **Hai letto**, **Abbiamo bevuto**.",
          examples: [
            ["Daniel ha perso la guida sul treno.", "Daniel lost the guidebook on the train."],
            ["Tom ha scritto e spedito una cartolina a Kate.", "Tom wrote and sent a postcard to Kate."],
            ["Emma ha letto due libri in spiaggia.", "Emma read two books on the beach."],
            ["Pablo ha chiesto un modulo allo sportello.", "Pablo asked for a form at the counter."]
          ]
        },
        {
          h: "Nato, rimasto, venuto; and ci for a place",
          table: [["nascere", "nato / nata", "Sono nata a Londra."], ["rimanere", "rimasto / rimasta", "Siamo rimasti una settimana."], ["venire", "venuto / venuta", "È venuta anche Ana."]],
          tcols: "iii",
          pairs: "participle",
          body: "Three more irregular participles take **essere**, so they agree with the subject: **nato / nata**, **rimasto / rimasta**, **venuto / venuta**, and **-i** or **-e** in the plural.\n\nTo say where and when you were born: **sono nato a** (a man) or **sono nata a** (a woman) + city, and **nel** + year. **Rimanere** means to stay: **Siamo rimasti tre giorni**.\n\n**Ci** stands for a place you have just named, so you do not repeat it. It goes before the verb: **Ci vado spesso** (I often go there), **Ci sono stato due volte** (I have been there twice), **Non ci sono mai stata** (I have never been there).",
          examples: [
            ["Tom è nato a Boston nel 2000.", "Tom was born in Boston in 2000."],
            ["Emma e Daniel sono rimasti tre giorni a Verona.", "Emma and Daniel stayed in Verona for three days."],
            ["Il lago di Garda? Ci vado ogni estate.", "Lake Garda? I go there every summer."],
            ["La Sicilia? Roberto non ci è mai stato.", "Sicily? Roberto has never been there."]
          ]
        },
        {
          h: "Ero, eri, era: how it was; and the weather",
          table: [
            ["io", "ero", "I was"],
            ["tu", "eri", "you were"],
            ["lui / lei / Lei", "era", "he / she was, you (formal) were"],
            ["noi", "eravamo", "we were"],
            ["voi", "eravate", "you (plural) were"],
            ["loro", "erano", "they were"],
            ["c'era", "there was"],
            ["c'erano", "there were"]
          ],
          tcols: ["sie", "sie", "sie", "sie", "sie", "sie", "ie", "ie"],
          beyond: true,
          body: "The imperfetto of **essere** says how things were: what a place, a person or a feeling was like. **Il mare era bello**. **Eravamo stanchi**.\n\n**C'era** and **c'erano** are the past of **c'è** and **ci sono**: **C'era un bar**, **C'erano molti turisti**.\n\nThe weather now: **Che tempo fa?** **Fa caldo**, **fa freddo**, **fa bel tempo**, **fa brutto tempo**, **c'è il sole**, **c'è vento**, **piove**, **nevica**.\n\nThe weather then: **Che tempo ha fatto?** **Ha fatto caldo**, **ha fatto freddo**, **c'era il sole**, **era brutto**, **ha piovuto**.",
          examples: [
            ["L'albergo era vecchio ma pulito.", "The hotel was old but clean."],
            ["Dopo il viaggio eravamo molto stanchi.", "After the journey we were very tired."],
            ["In piazza c'erano tanti turisti.", "In the square there were lots of tourists."],
            ["Sabato c'era il sole, ma domenica ha piovuto.", "On Saturday it was sunny, but on Sunday it rained."]
          ]
        }
      ],
      phrases: [
        ["Com'è andato il viaggio?", "How did the journey go?"],
        ["Che tempo fa da voi?", "What's the weather like where you are?"],
        ["Stamattina fa un po' freddo.", "It's a bit cold this morning."],
        ["Ieri ha piovuto tutto il giorno.", "Yesterday it rained all day."],
        ["Il mare era pulito e caldo.", "The sea was clean and warm."],
        ["Eravamo stanchi ma felici.", "We were tired but happy."],
        ["Siamo rimasti tre giorni in campagna.", "We stayed in the countryside for three days."],
        ["Ci andiamo spesso in primavera.", "We often go there in spring."],
        ["Tu ci sei mai stato?", "Have you ever been there?"],
        ["Sono nata a Bologna, e tu?", "I was born in Bologna, and you?"],
        ["Ho scritto una cartolina ai miei nonni.", "I wrote a postcard to my grandparents."],
        ["Abbiamo fatto una gita in montagna.", "We went on a day trip to the mountains."],
        ["La visita guidata è stata divertente.", "The guided tour was fun."],
        ["Sono partiti la settimana scorsa.", "They left last week."],
        ["Sono tornata una settimana fa.", "I came back a week ago."],
        ["Abbiamo passato due notti in un agriturismo.", "We spent two nights at a farm stay."],
        ["Siamo arrivati a Bologna in ritardo.", "We arrived in Bologna late."],
        ["Guarda le foto della spiaggia!", "Look at the photos of the beach!"],
        ["Hai messo la crema solare?", "Have you put on sun cream?"],
        ["Ho perso l'ombrello sull'autobus.", "I lost my umbrella on the bus."],
        ["Oggi fa bel tempo: andiamo al mare?", "The weather's fine today: shall we go to the seaside?"],
        ["Tanti saluti dal lago di Garda!", "Best wishes from Lake Garda!"],
        ["Un abbraccio a tutti, a presto!", "A hug to everyone, see you soon!"],
        ["Un bacio e a presto!", "A kiss, and see you soon!"],
        ["In agosto vado in vacanza in montagna.", "In August I'm going on holiday to the mountains."],
        ["Al mare fa caldo anche la sera.", "At the seaside it's hot in the evening too."],
        ["In montagna la sera fa freddo.", "In the mountains it's cold in the evening."],
        ["Fa brutto tempo: restiamo a casa.", "The weather's bad: let's stay at home."],
        ["Ho caldo: apri la finestra, per favore.", "I'm hot: open the window, please."],
        ["Hai freddo? Ecco il mio maglione.", "Are you cold? Here's my jumper."]
      ],
      dialogue: {
        title: "Di nuovo a scuola",
        setting: "Sara and Pablo meet at the school café on the day the school opens again after the summer break.",
        cast: { Sara: "f", Pablo: "m" },
        lines: [
          ["Sara", "Pablo, ciao! Sei già tornato dalla Spagna?", "Pablo, hi! Are you already back from Spain?"],
          ["Pablo", "Sì, siamo arrivati ieri. Siamo rimasti due settimane: una a Madrid e una al mare.", "Yes, we arrived yesterday. We stayed two weeks: one in Madrid and one at the seaside."],
          ["Sara", "Che tempo ha fatto?", "What was the weather like?"],
          ["Pablo", "Ha fatto caldo, molto caldo! Al mare c'era il sole dalla mattina alla sera.", "It was hot, very hot! At the seaside it was sunny from morning to evening."],
          ["Sara", "Io invece sono andata in Trentino, in montagna, e ha piovuto per tre giorni.", "I, on the other hand, went to Trentino, to the mountains, and it rained for three days."],
          ["Pablo", "Mi dispiace! Ma il posto era bello?", "I'm sorry! But was the place nice?"],
          ["Sara", "Sì, molto. Ci sono già stata tre volte.", "Yes, very. I've already been there three times."],
          ["Pablo", "E che cosa avete fatto nei giorni di brutto tempo?", "And what did you do on the days of bad weather?"],
          ["Sara", "Abbiamo scritto cartoline e letto tanto. E voi?", "We wrote postcards and read a lot. And you two?"],
          ["Pablo", "Noi abbiamo nuotato ogni giorno e abbiamo bevuto litri d'acqua!", "We swam every day and drank litres of water!"],
          ["Sara", "E il viaggio? Siete stanchi?", "And the journey? Are you tired?"],
          ["Pablo", "Un po'. E ho perso il mio zaino sul treno da Milano: oggi vado all'ufficio oggetti smarriti.", "A bit. And I lost my rucksack on the train from Milan: today I'm going to the lost property office."]
        ],
        questions: [
          { q: "Da dove è tornato Pablo?", options: ["Dalla Francia", "Dal Trentino", "Dalla Spagna"], a: 2, en: "Where has Pablo come back from?" },
          { q: "Quando è arrivato Pablo?", options: ["La settimana scorsa", "Oggi", "Ieri"], a: 2, en: "When did Pablo arrive?" },
          { q: "Quanto tempo è rimasto in Spagna Pablo?", options: ["Una settimana", "Due settimane", "Tre giorni"], a: 1, en: "How long did Pablo stay in Spain?" },
          { q: "Che tempo ha fatto al mare?", options: ["C'era vento", "Ha piovuto", "C'era il sole"], a: 2, en: "What was the weather like at the seaside?" },
          { q: "Dove è andata in vacanza Sara?", options: ["In Trentino", "In Spagna", "Al mare"], a: 0, en: "Where did Sara go on holiday?" },
          {
            q: "Che tempo ha fatto in Trentino?",
            options: ["Ha fatto molto caldo", "Ha nevicato", "Ha piovuto per tre giorni"],
            a: 2,
            en: "What was the weather like in Trentino?"
          }
        ],
        order: [[0, 4]]
      },
      drills: [
        { q: "Dove ___ le chiavi, Marco?", a: "hai messo", options: ["hai messo", "hai mettuto", "sei messo"], en: "Where did you put the keys, Marco?", g: 0 },
        {
          q: "Avete ___ il conto?",
          a: "chiesto",
          options: ["chieduto", "chiesto", "chiesti"],
          en: "Have you (plural) asked for the bill?",
          g: 0,
          base: "chiedere",
          typed: true
        },
        {
          q: "Ho ___ il libro in due giorni.",
          a: "letto",
          options: ["leggiuto", "letto", "letti"],
          en: "I read the book in two days.",
          g: 0,
          base: "leggere",
          typed: true
        },
        { q: "Chi ha ___ la porta?", a: "chiuso", options: ["chiuso", "chiuduto", "chiudito"], en: "Who closed the door?", g: 0, base: "chiudere", typed: true },
        {
          q: "Ieri sera abbiamo ___ un buon vino rosso.",
          a: "bevuto",
          options: ["bevito", "bevuto", "beuto"],
          en: "Last night we drank a good red wine.",
          g: 0,
          base: "bere",
          typed: true
        },
        { q: "Hai ___ la finestra?", a: "aperto", options: ["aperta", "aperto", "aprito"], en: "Did you open the window?", g: 0, base: "aprire", typed: true },
        {
          q: "Chiara ___ una cartolina alla nonna.",
          a: "ha scritto",
          options: ["ha scrivuto", "è scritta", "ha scritto"],
          en: "Chiara wrote a postcard to her grandmother.",
          g: 0
        },
        {
          q: "Ieri Luca ___ l'ombrello al ristorante.",
          a: "ha perso",
          options: ["perde", "ha perso", "è perso"],
          en: "Yesterday Luca lost his umbrella at the restaurant.",
          g: 0,
          base: "perdere",
          also: ["ha perduto"],
          typed: true
        },
        {
          q: "Che cosa avete ___ al bar?",
          a: "bevuto",
          options: ["bevete", "bere", "bevuto"],
          en: "What did you (plural) drink at the bar?",
          g: 0,
          base: "bere",
          typed: true
        },
        { q: "Marco non ha ___ niente.", a: "detto", options: ["dice", "detto", "dire"], en: "Marco didn't say anything.", g: 0, base: "dire", typed: true },
        { q: "Il museo ha ___ alle sei.", a: "chiuso", options: ["chiude", "chiuso", "chiudito"], en: "The museum closed at six.", g: 0 },
        {
          q: "Ho ___ gli occhiali da sole nello zaino.",
          a: "messo",
          options: ["mettato", "mettuto", "messo"],
          en: "I put the sunglasses in the rucksack.",
          g: 0,
          base: "mettere",
          typed: true
        },
        {
          q: "Ieri al ristorante Pablo ___ il menù in inglese.",
          a: "ha chiesto",
          options: ["ha chiesto", "ha chieduto", "è chiesto"],
          en: "Yesterday at the restaurant Pablo asked for the menu in English.",
          g: 0,
          base: "chiedere",
          typed: true
        },
        {
          q: "Hai ___ la guida del museo?",
          a: "letto",
          options: ["letto", "leggi", "leggere"],
          en: "Have you read the museum guidebook?",
          g: 0,
          base: "leggere",
          typed: true
        },
        {
          q: "Dopo la palestra i ragazzi ___ un litro d'acqua.",
          a: "hanno bevuto",
          options: ["hanno bevuto", "sono bevuti", "hanno bevito"],
          en: "After the gym the boys drank a litre of water.",
          g: 0,
          base: "bere",
          typed: true
        },
        {
          q: "Mia sorella Ana ___ a Madrid.",
          a: "è nata",
          options: ["ha nato", "è nato", "è nata"],
          en: "My sister Ana was born in Madrid.",
          g: 1,
          base: "nascere",
          typed: true
        },
        { q: "Mio fratello è ___ nel 1998.", a: "nato", options: ["nato", "nata", "nati"], en: "My brother was born in 1998.", g: 1, base: "nascere", typed: true },
        {
          q: "Le mie sorelle sono ___ a Bologna.",
          a: "nate",
          options: ["nate", "nata", "nati"],
          en: "My sisters were born in Bologna.",
          g: 1,
          base: "nascere",
          typed: true
        },
        {
          q: "Ieri Paola ___ a casa tutto il giorno.",
          a: "è rimasta",
          options: ["è rimasta", "ha rimasto", "è rimasto"],
          en: "Yesterday Paola stayed at home all day.",
          g: 1,
          base: "rimanere",
          typed: true
        },
        {
          q: "Io e Luigi siamo ___ al lago una settimana.",
          a: "rimasti",
          options: ["rimaste", "rimasti", "rimasto"],
          en: "Luigi and I stayed at the lake for a week.",
          g: 1,
          base: "rimanere",
          typed: true
        },
        {
          q: "Carla e Laura sono ___ in albergo due notti.",
          a: "rimaste",
          options: ["rimasti", "rimasta", "rimaste"],
          en: "Carla and Laura stayed at the hotel for two nights.",
          g: 1,
          base: "rimanere",
          typed: true
        },
        {
          q: "Tom, quanto tempo sei ___ a Firenze?",
          a: "rimasto",
          options: ["rimasti", "rimasto", "rimasta"],
          en: "Tom, how long did you stay in Florence?",
          g: 1,
          base: "rimanere",
          typed: true
        },
        {
          q: "Alla festa è ___ anche Roberto.",
          a: "venuto",
          options: ["venuti", "venuto", "venuta"],
          en: "Roberto came to the party too.",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "Ieri Emma ___ a scuola in bicicletta.",
          a: "è venuta",
          options: ["è venuta", "è venuto", "ha venuto"],
          en: "Yesterday Emma came to school by bike.",
          g: 1,
          base: "venire",
          typed: true
        },
        {
          q: "I tuoi amici sono ___ alla festa?",
          a: "venuti",
          options: ["venuto", "venuti", "venute"],
          en: "Did your friends come to the party?",
          g: 1,
          base: "venire",
          typed: true
        },
        { q: "Verona? ___ vado ogni anno.", a: "Ci", options: ["La", "Ci", "Lo"], en: "Verona? I go there every year.", g: 1 },
        {
          q: "La Sicilia? Franco ci ___ l'anno scorso.",
          a: "è andato",
          options: ["è andata", "ha andato", "è andato"],
          en: "Sicily? Franco went there last year.",
          g: 1,
          base: "andare",
          typed: true
        },
        { q: "Al lago? Sì, ___ andiamo domenica.", a: "ci", options: ["lo", "ci", "la"], en: "To the lake? Yes, we're going there on Sunday.", g: 1 },
        {
          q: "Sei mai stata a Firenze? No, non ___ sono mai stata.",
          a: "ci",
          options: ["la", "lo", "ci"],
          en: "Have you ever been to Florence? No, I've never been there.",
          g: 1
        },
        {
          q: "I miei nonni ___ in Italia nel 1950.",
          a: "sono nati",
          options: ["hanno nato", "sono nate", "sono nati"],
          en: "My grandparents were born in Italy in 1950.",
          g: 1,
          base: "nascere",
          typed: true
        },
        {
          q: "Signora, Lei dove ___?",
          a: "è nata",
          options: ["è nata", "sei nata", "è nato"],
          en: "Where were you born? (formal)",
          g: 1,
          base: "nascere",
          typed: true
        },
        { q: "Da piccola Sara ___ molto timida.", a: "era", options: ["erano", "era", "ero"], en: "As a child Sara was very shy.", g: 2 },
        { q: "Nel mio paese non ___ molti negozi.", a: "c'erano", options: ["c'era", "c'erano", "c'eravamo"], en: "In my village there weren't many shops.", g: 2 },
        { q: "Tu ___ timido da bambino?", a: "eri", options: ["ero", "eri", "era"], en: "Were you shy as a child? (informal)", g: 2 },
        {
          q: "Quando ero piccola, vicino a casa mia ___ un cinema.",
          a: "c'era",
          options: ["c'è", "c'era", "c'erano"],
          en: "When I was little, there was a cinema near my house.",
          g: 2
        },
        { q: "Ieri io ___ molto stanco dopo il lavoro.", a: "ero", options: ["eri", "ero", "eravamo"], en: "Yesterday I was very tired after work.", g: 2 },
        {
          q: "Ieri sera io e Luigi ___ al cinema.",
          a: "eravamo",
          options: ["erano", "eravate", "eravamo"],
          en: "Yesterday evening Luigi and I were at the cinema.",
          g: 2
        },
        { q: "Ragazzi, dove ___ ieri sera?", a: "eravate", options: ["eravamo", "eravate", "erano"], en: "Guys, where were you (plural) yesterday evening?", g: 2 },
        { q: "Le camere dell'albergo ___ piccole ma pulite.", a: "erano", options: ["erano", "eravate", "era"], en: "The hotel rooms were small but clean.", g: 2 },
        { q: "Al concerto ___ tante persone.", a: "c'erano", options: ["c'erano", "erano", "c'era"], en: "There were lots of people at the concert.", g: 2 },
        { q: "In spiaggia ___ molto vento.", a: "c'era", options: ["era", "c'era", "c'erano"], en: "There was a lot of wind on the beach.", g: 2 },
        {
          q: "Signor Rossi, Lei ___ in vacanza la settimana scorsa?",
          a: "era",
          options: ["ero", "eri", "era"],
          en: "Mr Rossi, were you on holiday last week? (formal)",
          g: 2
        },
        { q: "Il viaggio ___ lungo ma interessante.", a: "era", options: ["eri", "era", "erano"], en: "The journey was long but interesting.", g: 2 },
        { q: "Domenica in montagna ___ il sole.", a: "c'era", options: ["c'era", "c'erano", "era"], en: "On Sunday it was sunny in the mountains.", g: 2 },
        {
          q: "Alla fine della gita Pablo e Tom ___ stanchi ma felici.",
          a: "erano",
          options: ["eravamo", "erano", "era"],
          en: "At the end of the day trip Pablo and Tom were tired but happy.",
          g: 2
        },
        { q: "Voi ___ stanchi dopo il viaggio?", a: "eravate", options: ["eravate", "eravamo", "erano"], en: "Were you (plural) tired after the journey?", g: 2 },
        { q: "Scusa, ieri tu non ___ a scuola?", a: "eri", options: ["ero", "eri", "era"], en: "Sorry, weren't you at school yesterday? (informal)", g: 2 },
        { q: "Oggi ___ caldo.", a: "fa", options: ["fa", "ha", "sta"], en: "It's hot today.", g: 2 },
        { q: "Che tempo ___ oggi?", a: "fa", options: ["ha", "fa", "sta"], en: "What's the weather like today?", g: 2 },
        { q: "Oggi ___ il sole.", a: "c'è", options: ["ci sono", "ha", "c'è"], en: "It's sunny today.", g: 2 },
        { q: "A gennaio ___ freddo.", a: "fa", options: ["ha", "va", "fa"], en: "In January it's cold.", g: 2 },
        { q: "In Inghilterra ___ molto.", a: "piove", options: ["piove", "fa", "nevica"], en: "In England it rains a lot.", g: 2 },
        { q: "Oggi fa ___ tempo: c'è il sole.", a: "bel", options: ["brutto", "bel", "bello"], en: "The weather is nice today: it's sunny.", g: 2 },
        { q: "Piove e c'è vento: fa ___ tempo.", a: "brutto", options: ["caldo", "brutto", "bel"], en: "It's raining and it's windy: the weather is bad.", g: 2 },
        { q: "Ad agosto fa molto ___.", a: "caldo", options: ["freddo", "calda", "caldo"], en: "In August it's very hot.", g: 2 },
        { q: "In estate fa caldo, in inverno fa ___.", a: "freddo", options: ["caldo", "freddo", "fredda"], en: "In summer it's hot, in winter it's cold.", g: 2 },
        {
          q: "Oggi non ___: possiamo fare una passeggiata.",
          a: "piove",
          options: ["piovo", "piovi", "piove"],
          en: "It isn't raining today: we can go for a walk.",
          g: 2
        },
        { q: "Che ___ fa al mare?", a: "tempo", options: ["ora", "giorno", "tempo"], en: "What's the weather like at the seaside?", g: 2 },
        { q: "Oggi c'è il ___: andiamo al mare!", a: "sole", options: ["sole", "caldo", "vento"], en: "It's sunny today: let's go to the seaside!", g: 2 },
        {
          q: "Elena ama il mare: ___ ogni estate.",
          a: "ci va",
          options: ["ci va", "va ci", "ci vai"],
          en: "Elena loves the seaside: she goes there every summer.",
          g: 1
        },
        {
          q: "Il museo è vicino a casa mia: ___ spesso il sabato.",
          a: "ci vado",
          options: ["ci vado", "vado ci", "ci vai"],
          en: "The museum is near my house: I often go there on Saturdays.",
          g: 1
        },
        {
          q: "Siamo stati in Trentino l'anno scorso e ___ anche quest'anno.",
          a: "ci torniamo",
          options: ["ci torniamo", "torniamo ci", "ci tornate"],
          en: "We were in Trentino last year and we're going back there this year too.",
          g: 1
        },
        {
          q: "Conosci Ferrara? Sì, ___ sono stata a giugno.",
          a: "ci",
          options: ["la", "di", "ci"],
          en: "Do you (informal) know Ferrara? Yes, I was there in June.",
          g: 1
        },
        {
          q: "Alla festa Giulia ha ___ il regalo di Tom.",
          a: "aperto",
          options: ["aperti", "apri", "aperto"],
          en: "At the party Giulia opened Tom's present.",
          g: 0,
          base: "aprire",
          typed: true
        },
        {
          q: "In albergo Emma ha ___ la valigia e ha preso il costume.",
          a: "aperto",
          options: ["apre", "aperto", "aprito"],
          en: "At the hotel Emma opened the suitcase and took her swimsuit.",
          g: 0,
          base: "aprire",
          typed: true
        },
        {
          q: "Alle sette il bar ha già ___.",
          a: "aperto",
          options: ["aprito", "aperta", "aperto"],
          en: "At seven the bar has already opened.",
          g: 0,
          base: "aprire",
          typed: true
        },
        { q: "Che cosa ha ___ il professore?", a: "detto", options: ["dito", "diceto", "detto"], en: "What did the teacher say?", g: 0, base: "dire", typed: true },
        {
          q: "Pablo ha ___ a Sara che il viaggio è stato lungo.",
          a: "detto",
          options: ["detta", "dicato", "detto"],
          en: "Pablo told Sara that the journey was long.",
          g: 0,
          base: "dire",
          typed: true
        },
        {
          q: "Hai ___ grazie all'impiegato?",
          a: "detto",
          options: ["dito", "dato", "detto"],
          en: "Did you say thank you to the clerk? (informal)",
          g: 0,
          base: "dire",
          typed: true
        },
        { q: "Ana ha ___ il biglietto del treno.", a: "perso", options: ["persa", "perdito", "perso"], en: "Ana lost her train ticket.", g: 0 },
        {
          q: "Domenica ho ___ gli occhiali da sole in spiaggia.",
          a: "perso",
          options: ["perdo", "persi", "perso"],
          en: "On Sunday I lost my sunglasses on the beach.",
          g: 0
        },
        {
          q: "Luigi e Carla hanno ___ il treno delle otto.",
          a: "perso",
          options: ["perdono", "persi", "perso"],
          en: "Luigi and Carla missed the eight o'clock train.",
          g: 0
        },
        {
          q: "Ieri Emma ha ___ un'e-mail a Lucy.",
          a: "scritto",
          options: ["scritta", "scrivuto", "scritto"],
          en: "Yesterday Emma wrote an e-mail to Lucy.",
          g: 0,
          base: "scrivere",
          typed: true
        },
        {
          q: "Chi ha ___ questa lettera?",
          a: "scritto",
          options: ["scriveto", "scrive", "scritto"],
          en: "Who wrote this letter?",
          g: 0,
          base: "scrivere",
          typed: true
        },
        {
          q: "Giulia ha ___ il suo indirizzo sul modulo.",
          a: "scritto",
          options: ["scrivo", "scritti", "scritto"],
          en: "Giulia wrote her address on the form.",
          g: 0,
          base: "scrivere",
          typed: true
        }
      ],
      pratica: {
        title: "All'ufficio oggetti smarriti",
        setting: "At the lost property office of Bologna station, Pablo reports the rucksack he lost on the train.",
        cast: { Impiegato: "m", Pablo: "m" },
        learner: "Pablo",
        lines: [
          ["Pablo", "Buongiorno, ho perso uno zaino.", "Good morning, I've lost a rucksack."],
          ["Impiegato", "Su quale treno, e quando?", "On which train, and when?"],
          ["Pablo", "Sul treno delle diciassette e quaranta da Milano a Bologna, ieri, domenica 25 agosto.", "On the 17:40 train from Milan to Bologna, yesterday, Sunday 25 August."],
          ["Impiegato", "Com'è lo zaino? E che cosa c'era dentro?", "What is the rucksack like? And what was in it?"],
          ["Pablo", "È piccolo e blu. Dentro c'erano un libro, un paio di occhiali da sole e una bottiglia d'acqua.", "It's small and blue. In it there were a book, a pair of sunglasses and a bottle of water."],
          ["Impiegato", "Il Suo nome e il Suo numero di telefono, per favore?", "Your name and your telephone number, please?"],
          ["Pablo", "Pablo García. Il mio numero è 320 555 0164.", "Pablo García. My number is 320 555 0164."],
          [
            "Impiegato",
            "Non è ancora arrivato niente. Deve compilare questo modulo, e quando arriva lo zaino La chiamiamo noi.",
            "Nothing has arrived yet. You must fill in this form, and when the rucksack arrives we'll call you."
          ],
          ["Pablo", "Grazie mille, arrivederci.", "Thank you very much, goodbye."]
        ],
        phrases: [
          ["Saying you have lost something", "Ho perso il mio zaino.", "I've lost my rucksack."],
          ["Saying where you left it", "Ho perso lo zaino sul treno da Milano.", "I lost my rucksack on the train from Milan."],
          ["Saying when", "Ho perso lo zaino ieri sera.", "I lost my rucksack yesterday evening."],
          ["Describing its size and colour", "È uno zaino piccolo e blu.", "It's a small blue rucksack."],
          ["Saying what was in it", "Dentro c'erano un libro e gli occhiali da sole.", "In it there were a book and my sunglasses."],
          ["Asking whether someone has found it", "Qualcuno ha portato qui uno zaino blu?", "Has anyone brought a blue rucksack here?"],
          ["Asking when you can come back", "Quando posso tornare qui?", "When can I come back here?"],
          ["Giving your number", "Le do il mio numero di cellulare.", "I'll give you my mobile number."]
        ],
        tf: [
          ["Pablo ha perso uno zaino.", true, "Pablo has lost a rucksack.", 0],
          ["Pablo ha perso lo zaino su un autobus.", false, "Pablo lost the rucksack on a bus.", 2],
          ["Il treno delle 17:40 va da Milano a Bologna.", true, "The 17:40 train goes from Milan to Bologna.", 2],
          ["Pablo ha perso lo zaino sabato.", false, "Pablo lost the rucksack on Saturday.", 2],
          ["Lo zaino è grande e rosso.", false, "The rucksack is big and red.", 4],
          ["Nello zaino c'era una bottiglia d'acqua.", true, "In the rucksack there was a bottle of water.", 4],
          ["Lo zaino è già arrivato all'ufficio.", false, "The rucksack has already arrived at the office.", 7],
          ["Pablo deve chiamare l'ufficio quando arriva lo zaino.", false, "Pablo must call the office when the rucksack arrives.", 7]
        ],
        order: [[0, 4]]
      },
      realia: [
        {
          type: "form",
          title: "Ufficio oggetti smarriti: modulo",
          source: "Mi chiamo Pablo García e abito in via Zamboni 22, 40126 Bologna. Il mio numero di telefono è 320 555 0164. Domenica 25 agosto ho perso uno zaino piccolo, di colore blu, sul treno delle 17:40 da Milano a Bologna. Dentro c'erano un libro, un paio di occhiali da sole e una bottiglia d'acqua.",
          en: "My name is Pablo García and I live at via Zamboni 22, 40126 Bologna. My telephone number is 320 555 0164. On Sunday 25 August I lost a small rucksack, blue in colour, on the 17:40 train from Milan to Bologna. In it there were a book, a pair of sunglasses and a bottle of water.",
          tf: [
            ["Pablo abita a Bologna.", true, "Pablo lives in Bologna.", "abito in via Zamboni 22, 40126 Bologna"],
            ["Pablo abita in via Zamboni 12.", false, "Pablo lives at via Zamboni 12.", "abito in via Zamboni 22"],
            ["Il CAP di Pablo è 40126.", true, "Pablo's postcode is 40126.", "via Zamboni 22, 40126 Bologna"],
            ["Pablo ha perso lo zaino sabato 25 agosto.", false, "Pablo lost the rucksack on Saturday 25 August.", "Domenica 25 agosto ho perso"],
            ["Lo zaino è piccolo.", true, "The rucksack is small.", "uno zaino piccolo"],
            ["Lo zaino è nero.", false, "The rucksack is black.", "di colore blu"],
            ["Pablo ha perso lo zaino sul treno da Bologna a Milano.", false, "Pablo lost the rucksack on the train from Bologna to Milan.", "da Milano a Bologna"],
            ["Nello zaino c'erano due libri.", false, "In the rucksack there were two books.", "Dentro c'erano un libro"]
          ],
          fields: [
            ["Nome", "Pablo"],
            ["Cognome", "García", ["Garcia"]],
            ["Indirizzo", "via Zamboni 22"],
            ["CAP", "40126"],
            ["Città", "Bologna"],
            ["Numero di telefono", "320 555 0164", ["3205550164"]],
            ["Data", "domenica 25 agosto", ["25 agosto"]],
            ["Oggetto", "zaino", ["uno zaino"]],
            ["Colore", "blu"],
            ["Treno", "17:40 da Milano a Bologna", ["treno delle 17:40 da Milano a Bologna"]],
            ["Contenuto", "un libro, un paio di occhiali da sole e una bottiglia d'acqua"]
          ]
        },
        {
          type: "table",
          title: "Il tempo nei prossimi giorni",
          head: ["Città", "Martedì", "Mercoledì", "Giovedì"],
          rows: [["Bologna", "sereno, 32°", "nuvoloso, 30°", "temporale, 26°"], ["Rimini", "sole, 30°", "sereno, 31°", "vento, 27°"], ["Trento", "nuvoloso, 25°", "temporale, 21°", "sereno, 23°"]],
          en: "The weather in the next few days\nCity | Tuesday | Wednesday | Thursday\nBologna | clear, 32° | cloudy, 30° | storm, 26°\nRimini | sun, 30° | clear, 31° | wind, 27°\nTrento | cloudy, 25° | storm, 21° | clear, 23°",
          tf: [
            ["Martedì a Bologna è sereno.", true, "On Tuesday it's clear in Bologna.", "Bologna sereno, 32° nuvoloso, 30° temporale, 26°"],
            ["Mercoledì a Bologna ci sono trentadue gradi.", false, "On Wednesday it's thirty-two degrees in Bologna.", "Bologna sereno, 32° nuvoloso, 30° temporale, 26°"],
            ["Giovedì a Bologna c'è un temporale.", true, "On Thursday there's a storm in Bologna.", "Bologna sereno, 32° nuvoloso, 30° temporale, 26°"],
            ["Martedì a Rimini ci sono trenta gradi.", true, "On Tuesday it's thirty degrees in Rimini.", "Rimini sole, 30° sereno, 31° vento, 27°"],
            ["Mercoledì a Rimini ci sono ventisette gradi.", false, "On Wednesday it's twenty-seven degrees in Rimini.", "Rimini sole, 30° sereno, 31° vento, 27°"],
            ["Martedì a Trento è sereno.", false, "On Tuesday it's clear in Trento.", "Trento nuvoloso, 25° temporale, 21° sereno, 23°"],
            ["Giovedì a Trento è nuvoloso.", false, "On Thursday it's cloudy in Trento.", "Trento nuvoloso, 25° temporale, 21° sereno, 23°"],
            ["Giovedì a Bologna ci sono trentadue gradi.", false, "On Thursday it's thirty-two degrees in Bologna.", "Bologna sereno, 32° nuvoloso, 30° temporale, 26°"]
          ]
        }
      ],
      listen: [
        {
          kind: "forecast",
          voice: "m",
          title: "Il tempo di domani",
          text: "Buonasera. Ecco il tempo di domani. Al nord ci sono molte nuvole e in montagna piove. Al centro c'è il sole e fa molto caldo. Al sud fa bel tempo, ma c'è vento. A Bologna la temperatura va da diciotto a ventiquattro gradi.",
          en: "Good evening. Here is tomorrow's weather. In the north there are a lot of clouds and it's raining in the mountains. In the centre the sun is out and it's very hot. In the south the weather is fine, but it's windy. In Bologna the temperature goes from eighteen to twenty-four degrees.",
          tf: [
            ["Domani al nord ci sono molte nuvole.", true, "Tomorrow in the north there are a lot of clouds.", "Al nord ci sono molte nuvole"],
            ["Domani in montagna nevica.", false, "Tomorrow it's snowing in the mountains.", "in montagna piove"],
            ["Al centro fa freddo.", false, "In the centre it's cold.", "Al centro c'è il sole e fa molto caldo"],
            ["Al centro c'è il sole.", true, "In the centre the sun is out.", "Al centro c'è il sole"],
            ["Al sud c'è vento.", true, "In the south it's windy.", "Al sud fa bel tempo, ma c'è vento"],
            ["Al sud fa brutto tempo.", false, "In the south the weather is bad.", "Al sud fa bel tempo, ma c'è vento"],
            ["A Bologna la temperatura va da venti a trenta gradi.", false, "In Bologna the temperature goes from twenty to thirty degrees.", "da diciotto a ventiquattro gradi"],
            ["A Bologna la temperatura arriva a ventiquattro gradi.", true, "In Bologna the temperature reaches twenty-four degrees.", "da diciotto a ventiquattro gradi"]
          ],
          questions: [
            { q: "Che tempo fa domani in montagna?", options: ["C'è il sole", "Nevica", "Piove"], a: 2, en: "What will the weather be like in the mountains tomorrow?" },
            {
              q: "Che tempo fa al centro?",
              options: ["C'è vento", "Ci sono molte nuvole", "C'è il sole e fa molto caldo"],
              a: 2,
              en: "What is the weather like in the centre?"
            },
            { q: "Dove c'è vento?", options: ["Al nord", "Al centro", "Al sud"], a: 2, en: "Where is it windy?" }
          ]
        }
      ],
      reading: {
        title: "Dal lago di Garda",
        text: "Ciao a tutti!\n\nSono al lago di Garda con la mia famiglia da dieci giorni. Qui fa bel tempo: c'è il sole e fa caldo, ma la sera c'è un po' di vento.\n\nHo nuotato ogni giorno, ho letto tre libri e ho scritto molte cartoline. Giovedì siamo andati a Sirmione in pullman: è una piccola città antica sul lago, molto bella. Il centro storico era pieno di turisti, ma è stata una giornata divertente.\n\nTorno a Bologna sabato. Ci vediamo lunedì a scuola!\n\nMarco",
        en: "Hi everyone!\n\nI've been at Lake Garda with my family for ten days. The weather here is fine: the sun is out and it's hot, but in the evening it's a bit windy.\n\nI've swum every day, I've read three books and I've written lots of postcards. On Thursday we went to Sirmione by coach: it's a small old town on the lake, very beautiful. The historic centre was full of tourists, but it was a fun day.\n\nI'm coming back to Bologna on Saturday. See you on Monday at school!\n\nMarco",
        questions: [
          {
            q: "Con chi è Marco al lago di Garda?",
            options: ["Con gli amici", "Con la sua classe", "Con la sua famiglia"],
            a: 2,
            en: "Who is Marco with at Lake Garda?"
          },
          { q: "Da quanto tempo è al lago Marco?", options: ["Da due settimane", "Da dieci giorni", "Da tre giorni"], a: 1, en: "How long has Marco been at the lake?" },
          { q: "Che tempo fa la sera?", options: ["Piove", "C'è un po' di vento", "Fa freddo"], a: 1, en: "What is the weather like in the evening?" },
          { q: "Quanti libri ha letto Marco?", options: ["Tre", "Due", "Quattro"], a: 0, en: "How many books has Marco read?" },
          { q: "Quando è andato a Sirmione Marco?", options: ["Lunedì", "Giovedì", "Sabato"], a: 1, en: "When did Marco go to Sirmione?" },
          { q: "Come sono andati a Sirmione?", options: ["In treno", "In macchina", "In pullman"], a: 2, en: "How did they get to Sirmione?" }
        ],
        tf: [
          ["Marco è al lago di Garda con la sua famiglia.", true, "Marco is at Lake Garda with his family.", "con la mia famiglia da dieci giorni"],
          ["Marco è al lago da una settimana.", false, "Marco has been at the lake for a week.", "da dieci giorni"],
          ["Al lago piove ogni giorno.", false, "At the lake it rains every day.", "c'è il sole e fa caldo"],
          ["La sera c'è un po' di vento.", true, "In the evening it's a bit windy.", "la sera c'è un po' di vento"],
          ["Marco ha letto tre libri.", true, "Marco has read three books.", "ho letto tre libri"],
          ["Marco non ha scritto cartoline.", false, "Marco hasn't written any postcards.", "ho scritto molte cartoline"],
          ["Giovedì Marco è andato a Sirmione in treno.", false, "On Thursday Marco went to Sirmione by train.", "siamo andati a Sirmione in pullman"],
          ["Sirmione è una grande città moderna.", false, "Sirmione is a big modern town.", "è una piccola città antica sul lago"]
        ]
      },
      writing: {
        prompt: "Write a postcard to a friend from your holiday: where you are, what the weather is like, two things you have done and what the place is like.",
        words: [20, 40],
        model: "Ciao Paola! Sono al mare in Puglia con Luigi. Fa caldo e c'è sempre il sole. Ieri abbiamo visitato Lecce e abbiamo mangiato il pesce. Il posto è bello e tranquillo. A presto! Carla"
      },
      writing2: { kind: "form", realia: 0, prompt: "Fill in the lost property form for something you have lost: describe it and say where and when you lost it." },
      speaking: {
        prompt: "Tell someone about a trip you have made.",
        points: ["where you went and who with", "how long you stayed", "what you did", "what the weather and the place were like"],
        model: "A luglio sono andato in montagna con due amici. Siamo rimasti cinque giorni in un campeggio vicino a un lago. Abbiamo fatto molte passeggiate e io ho fatto tante foto. Il primo giorno ha piovuto, poi c'era sempre il sole. Il posto era molto bello e tranquillo, ma le notti erano fredde."
      },
      roleplay: {
        scenario: "You are back from a holiday and meet an Italian friend in the street. Say where you were, what the weather was like and what you did, and say whether you want to go back there.",
        role: "an Italian friend who is curious about your holiday",
        starter: "Ciao! Dove hai passato le vacanze?"
      },
      culture: "In August many Italian shops, cafés and offices close for two or three weeks, and a sign on the door says 'chiuso per ferie' (closed for the holidays). On the beaches, most of the sand belongs to bathing establishments: you pay by the day and rent a beach umbrella and two sunbeds.",
      tasks: [
        {
          t: "match",
          kind: "qa",
          pairs: [
            ["Che tempo fa da voi?", "Piove e fa freddo."],
            ["Dove sei nato?", "A Madrid."],
            ["Quanto tempo siete rimasti?", "Tre giorni."],
            ["Com'era l'albergo?", "Vecchio ma pulito."],
            ["Che cosa hai perso?", "Il mio ombrello."]
          ]
        },
        {
          t: "match",
          kind: "opposites",
          pairs: [["pieno", "vuoto"], ["caldo", "freddo"], ["aperto", "chiuso"], ["bello", "brutto"], ["vecchio", "nuovo"], ["l'estate", "l'inverno"]]
        },
        {
          t: "sort",
          ask: "A word for the weather, or a thing you pack?",
          bins: ["the weather", "things you pack"],
          items: [["il temporale", 0], ["la nuvola", 0], ["nevicare", 0], ["sereno", 0], ["il costume", 1], ["la crema solare", 1], ["la macchina fotografica", 1], ["le scarpe da trekking", 1]]
        },
        {
          t: "sort",
          ask: "The weather now, or the weather in the past?",
          bins: ["the weather now", "the weather in the past"],
          items: [["Fa caldo.", 0], ["C'era il sole.", 1], ["Piove.", 0], ["Ha piovuto.", 1], ["C'è vento.", 0], ["Era brutto.", 1], ["Nevica.", 0], ["C'era molto vento.", 1]]
        },
        {
          t: "passage",
          title: "Una cartolina dalla Sicilia",
          text: "Cara Paola, sono in Sicilia con Luigi. Qui ___ bel tempo e c'è sempre il sole. Ieri abbiamo ___ il museo della città: ___ molto interessante. La sera abbiamo mangiato il pesce e abbiamo ___ un buon vino bianco. ___ torniamo l'anno prossimo! A presto, Carla",
          gaps: [
            { a: "fa", options: ["fa", "è", "ha"] },
            { a: "visitato", base: "visitare" },
            { a: "era", options: ["era", "erano", "eri"] },
            { a: "bevuto", base: "bere" },
            { a: "Ci", options: ["Ci", "Lo", "La"] }
          ],
          en: "Dear Paola, I'm in Sicily with Luigi. The weather here is fine and it's always sunny. Yesterday we visited the city museum: it was very interesting. In the evening we ate fish and drank a good white wine. We'll come back here next year! See you soon, Carla"
        },
        { t: "transform", how: "singular", from: "Siamo nate a Bologna.", a: "Sono nata a Bologna.", also: ["Io sono nata a Bologna."], en: "I was born in Bologna." },
        {
          t: "transform",
          how: "informal",
          from: "Ha letto la guida di Verona?",
          a: "Hai letto la guida di Verona?",
          also: ["Tu hai letto la guida di Verona?"],
          en: "Have you read the guidebook to Verona? (informal)"
        },
        { t: "transform", how: "singular", from: "I ragazzi sono venuti alla festa.", a: "Il ragazzo è venuto alla festa.", en: "The boy came to the party." },
        { t: "transform", how: "plural", from: "La camera era piccola.", a: "Le camere erano piccole.", en: "The rooms were small." },
        { t: "transform", how: "informal", from: "Lei era in vacanza?", a: "Tu eri in vacanza?", also: ["Eri in vacanza?"], en: "Were you on holiday? (informal)" },
        { t: "transform", how: "plural", from: "Il museo era chiuso.", a: "I musei erano chiusi.", en: "The museums were closed." }
      ]
    },
    {
      id: "a1-20",
      title: "Come ti senti?",
      subtitle: "Feeling ill and getting advice",
      goals: ["Name the parts of the body", "Say what hurts and how you feel", "Ask for a remedy at the pharmacy", "Give and follow advice and instructions", "Cancel an appointment or say you are not coming"],
      qlang: "it",
      fields: [
        { en: "body", from: 0, to: 16 },
        { en: "ailments", from: 17, to: 27 },
        { en: "remedies and pharmacy", from: 28, to: 40 },
        { en: "expressions with avere", from: 41, to: 47 }
      ],
      vocab: [
        ["la testa", "head", "Mi fa male la testa da stamattina.", "My head has been hurting since this morning."],
        ["la gola", "throat", "Ho mal di gola: non posso parlare.", "I have a sore throat: I can't talk."],
        ["la bocca", "mouth", "Apri la bocca, per favore.", "Open your mouth, please."],
        ["lo stomaco", "stomach", "Non bere caffè a stomaco vuoto.", "Don't drink coffee on an empty stomach."],
        ["la schiena", "back", "Dopo la palestra mi fa male la schiena.", "After the gym my back hurts."],
        ["il braccio", "arm (plural: le braccia)", "Alza il braccio destro, per favore.", "Raise your right arm, please."],
        ["la gamba", "leg", "Dopo la corsa mi fanno male le gambe.", "After my run my legs hurt."],
        ["la mano", "hand", "Lavati le mani prima di mangiare.", "Wash your hands before eating."],
        ["il dito", "finger", "Mi fa male questo dito.", "This finger hurts."],
        ["l'orecchio", "ear", "Il gatto ha un orecchio bianco e uno nero.", "The cat has one white ear and one black one."],
        ["il ginocchio", "knee", "Roberto non gioca a calcio sabato: gli fa male il ginocchio.", "Roberto isn't playing football on Saturday: his knee hurts."],
        ["l'occhio", "eye", "Chiara ha gli occhi azzurri.", "Chiara has blue eyes."],
        ["il naso", "nose", "Ho il naso rosso per il raffreddore.", "My nose is red because of my cold."],
        ["il piede", "foot", "Queste scarpe sono strette: mi fanno male i piedi.", "These shoes are tight: my feet hurt."],
        ["il dente", "tooth", "Ho mal di denti: devo andare dal dentista.", "I have toothache: I have to go to the dentist's."],
        ["il collo", "neck", "Ho dormito male e mi fa male il collo.", "I slept badly and my neck hurts."],
        ["la pancia", "tummy, belly", "Ho mangiato troppo: adesso mi fa male la pancia.", "I ate too much: now my tummy hurts."],
        ["la febbre", "fever / temperature", "Hai la febbre? Resta a letto!", "Have you got a temperature? Stay in bed!"],
        ["la tosse", "cough", "Per la tosse prendi questo sciroppo.", "For your cough, take this syrup."],
        ["il raffreddore", "cold (illness)", "Ho preso il raffreddore in treno.", "I caught a cold on the train."],
        ["il mal di testa", "headache", "Quando ho mal di testa, dormo un po'.", "When I have a headache, I sleep for a while."],
        ["fare male", "to hurt / to ache", "Dove ti fa male?", "Where does it hurt?"],
        ["sentirsi", "to feel", "Come ti senti oggi?", "How do you feel today?"],
        ["l'influenza", "flu", "Silvia ha l'influenza e resta a letto.", "Silvia has flu and is staying in bed."],
        ["respirare", "to breathe", "Con questo raffreddore respiro male.", "With this cold I don't breathe well."],
        ["il dolore", "pain", "Ho un forte dolore alla schiena.", "I have a bad pain in my back."],
        ["il mal di gola", "sore throat", "Per il mal di gola bevi un tè caldo.", "For a sore throat, drink a hot tea."],
        ["la nausea", "nausea", "Non mangio niente: ho la nausea.", "I'm not eating anything: I feel sick."],
        ["la medicina", "medicine", "Prendi la medicina dopo pranzo.", "Take the medicine after lunch."],
        ["la ricetta", "prescription / recipe", "Per questa medicina serve la ricetta.", "You need a prescription for this medicine."],
        ["la pastiglia", "tablet / pill", "Prendete una pastiglia la mattina e una la sera.", "Take one tablet in the morning and one in the evening."],
        ["lo sciroppo", "syrup / cough mixture", "Lo sciroppo è dolce: ai bambini piace.", "The syrup is sweet: children like it."],
        ["guarire", "to get better / to recover", "Mia nonna è guarita in una settimana.", "My grandmother got better in a week."],
        ["consigliare", "to advise, recommend", "Il medico mi consiglia di dormire molto.", "The doctor advises me to sleep a lot."],
        ["il medico", "doctor", "Domani vado dal medico alle nove.", "Tomorrow I'm going to the doctor's at nine."],
        ["il farmacista", "pharmacist", "Il farmacista mi ha dato uno sciroppo.", "The pharmacist gave me a syrup."],
        ["riposare", "to rest", "Dopo il lavoro riposo un'ora sul divano.", "After work I rest for an hour on the sofa."],
        ["forte", "strong", "Questo caffè è troppo forte per me.", "This coffee is too strong for me."],
        ["l'emergenza", "emergency", "Questa è un'emergenza: dov'è l'ospedale?", "This is an emergency: where is the hospital?"],
        ["le gocce", "drops", "Prendi venti gocce prima di dormire.", "Take twenty drops before you go to sleep."],
        ["l'antibiotico", "antibiotic", "Per il raffreddore non serve l'antibiotico.", "You don't need an antibiotic for a cold."],
        ["avere ragione", "to be right", "Paola ha ragione: il museo è chiuso.", "Paola is right: the museum is closed."],
        ["avere torto", "to be wrong", "Scusa, hai ragione tu e io ho torto.", "Sorry, you're right and I'm wrong."],
        ["avere fretta", "to be in a hurry", "Non posso parlare adesso: ho fretta.", "I can't talk now: I'm in a hurry."],
        ["avere sonno", "to be sleepy", "Dopo pranzo ho sempre sonno.", "After lunch I'm always sleepy."],
        ["avere bisogno di", "to need", "Ho bisogno di una medicina per la tosse.", "I need some medicine for my cough."],
        ["avere paura", "to be afraid", "Il mio gatto ha paura dei cani.", "My cat is afraid of dogs."],
        ["avere voglia di", "to feel like", "Stasera non ho voglia di uscire.", "This evening I don't feel like going out."]
      ],
      grammar: [
        {
          h: "Ho mal di ..., mi fa male; expressions with avere",
          table: [
            ["ho mal di (+ part)", "I have a ...ache", "Ho mal di testa."],
            ["mi fa male (+ singular)", "my ... hurts", "Mi fa male la gola."],
            ["mi fanno male (+ plural)", "my ... hurt", "Mi fanno male le gambe."],
            ["avere fame, avere sete", "to be hungry, thirsty", "Ho sete."],
            ["avere caldo, avere freddo", "to be hot, cold", "Hai freddo?"],
            ["avere sonno", "to be sleepy", "Ho sonno."],
            ["avere paura", "to be afraid", "Ha paura del medico."],
            ["avere fretta", "to be in a hurry", "Abbiamo fretta."],
            ["avere ragione, avere torto", "to be right, to be wrong", "Hai ragione."],
            ["avere bisogno di, avere voglia di", "to need, to feel like", "Ho bisogno di dormire."]
          ],
          tcols: ["mei", "mei", "mei", "iei", "iei", "iei", "iei", "iei", "iei", "iei"],
          body: "To say that something aches, use **ho mal di** + the part of the body, with no article: **ho mal di testa**, **ho mal di gola**, **ho mal di denti**.\n\nOr use **fare male**, built like **mi piace**: the part of the body is the subject, and the verb agrees with it. Say **mi fa male** + a singular and **mi fanno male** + a plural. Use the article and no possessive: **mi fa male la schiena** (my back hurts), **ti fanno male i piedi?** (do your feet hurt?).\n\nItalian says many states with **avere** where English uses 'to be': **ho fame**, **ho freddo**, **ho sonno**, **ho fretta**, **hai ragione**. **Avere bisogno di** and **avere voglia di** take a noun or an infinitive: **ho bisogno di riposare**.\n\nTo say how you feel in general, use **mi sento bene** or **mi sento male**.",
          examples: [
            ["Paola ha mal di denti.", "Paola has toothache."],
            ["Ti fa male il piede?", "Does your foot hurt?"],
            ["A Carla fanno male le orecchie.", "Carla's ears hurt."],
            ["Ho bisogno di bere un po' d'acqua.", "I need to drink a little water."]
          ]
        },
        {
          h: "Body plurals: le mani, le braccia, le dita, le orecchie, le ginocchia",
          table: [
            ["la mano", "le mani", "hand / hands"],
            ["il braccio", "le braccia", "arm / arms"],
            ["il dito", "le dita", "finger / fingers"],
            ["l'orecchio", "le orecchie", "ear / ears"],
            ["il ginocchio", "le ginocchia", "knee / knees"]
          ],
          tcols: "iie",
          pairs: "plural",
          body: "**La mano** is feminine although it ends in **-o**: **la mano**, **le mani**.\n\n**Il braccio**, **il dito** and **il ginocchio** are masculine in the singular, but their plurals are feminine and end in **-a**: **le braccia**, **le dita**, **le ginocchia**. You saw the same thing with **l'uovo**, **le uova** (Unit 16). An adjective with these plurals is feminine plural too: **le dita lunghe**.\n\n**L'orecchio** gives **le orecchie**: feminine, ending in **-e**.\n\nMost other parts of the body are regular: **l'occhio**, **gli occhi**; **il piede**, **i piedi**; **la gamba**, **le gambe**.",
          examples: [["Ho le mani fredde.", "My hands are cold."], ["Dopo il calcio mi fanno male le ginocchia.", "After football my knees hurt."], ["Stasera ho le braccia molto stanche.", "This evening my arms are very tired."]]
        },
        {
          h: "Cominciare a, continuare a, finire di, cercare di; dal medico; da ieri",
          table: [
            ["cominciare a + infinitive", "to start doing", "Comincio a lavorare alle sette."],
            ["continuare a + infinitive", "to go on doing", "Continua a prendere lo sciroppo."],
            ["finire di + infinitive", "to finish doing", "Finisco di lavorare alle sei."],
            ["cercare di + infinitive", "to try to", "Cerca di dormire."],
            ["da + person", "at, to someone's place", "Vado dal medico."],
            ["da + time", "since, for", "Ho la febbre da ieri."]
          ],
          tcols: "iei",
          body: "Some verbs join a following infinitive with **a**: **cominciare a**, **continuare a**. Others use **di**: **finire di**, **cercare di**. The modal verbs **dovere**, **potere** and **volere** take nothing: **devo dormire**, **posso uscire**.\n\n**Da** + a person means at or to that person's place. With a name there is no article: **vado da Giulia**. With a common noun, **da** joins the article: **dal medico**, **dalla farmacista**, **dalla nonna**.\n\n**Da** + a time, with the present, says since when something has been going on, as in Unit 16: **ho la tosse da ieri**, **sto male da due giorni**. English uses 'have been' or 'have had' here.",
          examples: [
            ["Comincio ad avere fame.", "I'm starting to get hungry."],
            ["Continua a bere molta acqua!", "Keep drinking lots of water!"],
            ["Domani vado dalla farmacista.", "Tomorrow I'm going to the pharmacist's."],
            ["Elena ha l'influenza da tre giorni.", "Elena has had flu for three days."]
          ]
        }
      ],
      phrases: [
        ["Non mi sento molto bene oggi.", "I don't feel very well today."],
        ["Ho mal di stomaco da ieri sera.", "I've had a stomach ache since yesterday evening."],
        ["Mi fanno male le gambe e i piedi.", "My legs and feet hurt."],
        ["Comincio ad avere mal di testa.", "I'm starting to get a headache."],
        ["Ho freddo e ho sonno.", "I'm cold and I'm sleepy."],
        ["Resta a letto e bevi molto.", "Stay in bed and drink a lot."],
        ["Non andare a scuola domani.", "Don't go to school tomorrow."],
        ["Cerca di dormire un po'.", "Try to sleep a little."],
        ["Vado dal medico stamattina.", "I'm going to the doctor's this morning."],
        ["Posso avere un appuntamento per domani?", "Can I have an appointment for tomorrow?"],
        ["Mi dispiace, domani non posso venire.", "I'm sorry, I can't come tomorrow."],
        ["Oggi non vengo a lezione.", "I'm not coming to class today."],
        ["Che cosa mi consiglia per il raffreddore?", "What do you recommend for a cold?"],
        ["Hai ragione, devo riposare.", "You're right, I must rest."],
        ["Ho bisogno di una pastiglia per la gola.", "I need a throat tablet."],
        ["Non ho fame, ma ho sete.", "I'm not hungry, but I'm thirsty."],
        ["Riposa e guarisci presto!", "Rest and get well soon!"],
        ["Puoi andare in farmacia per me?", "Can you go to the pharmacy for me?"],
        ["Ho la febbre da due giorni.", "I've had a temperature for two days."],
        ["Quando torni al lavoro?", "When are you going back to work?"],
        ["Ho il naso chiuso.", "My nose is blocked."],
        ["Ho mal di gola e non posso parlare.", "I have a sore throat and I can't talk."]
      ],
      dialogue: {
        title: "Al telefono con Sara",
        setting: "Sara phones Tom, who was not at the Bar Roma today.",
        cast: { Sara: "f", Tom: "m" },
        lines: [
          ["Sara", "Ciao Tom! Oggi non sei venuto al Bar Roma. Come ti senti?", "Hi Tom! You didn't come to the Bar Roma today. How do you feel?"],
          ["Tom", "Male, Sara. Ho il raffreddore e ho mal di gola.", "Not well, Sara. I have a cold and a sore throat."],
          ["Sara", "Da quando?", "Since when?"],
          ["Tom", "Da domenica. E oggi mi fa male anche la testa.", "Since Sunday. And today my head hurts too."],
          ["Sara", "E hai anche la febbre?", "And do you have a temperature too?"],
          ["Tom", "Un po': trentasette e otto. E mi fanno male gli occhi.", "A little: thirty-seven point eight. And my eyes hurt."],
          ["Sara", "Resta a casa oggi e domani, e bevi molta acqua.", "Stay at home today and tomorrow, and drink a lot of water."],
          ["Tom", "Ma domani devo andare al lavoro.", "But tomorrow I have to go to work."],
          ["Sara", "No, non andare al lavoro! Dormi e cerca di riposare.", "No, don't go to work! Sleep and try to rest."],
          ["Tom", "Hai ragione. Sono molto stanco.", "You're right. I'm very tired."],
          ["Sara", "Se la febbre continua, vai dal medico. E guarisci presto!", "If the fever goes on, go to the doctor's. And get well soon!"],
          ["Tom", "D'accordo. Grazie, Sara, sei molto gentile.", "All right. Thanks, Sara, you're very kind."]
        ],
        questions: [
          {
            q: "Perché Sara telefona a Tom?",
            options: ["Perché vuole andare al cinema", "Perché ha bisogno di una medicina", "Perché Tom oggi non è venuto al Bar Roma"],
            a: 2,
            evidence: "Oggi non sei venuto al Bar Roma.",
            why: { "Perché vuole andare al cinema": "Sara never speaks of the cinema.", "Perché ha bisogno di una medicina": "Tom is the one who is ill, not Sara." },
            en: "Why does Sara phone Tom?"
          },
          { q: "Che cosa ha Tom?", options: ["Mal di denti", "Il raffreddore e mal di gola", "Mal di stomaco e la nausea"], a: 1, en: "What's wrong with Tom?" },
          {
            q: "Da quando sta male Tom?",
            options: ["Da sabato", "Da venerdì", "Da domenica"],
            a: 2,
            evidence: "Da domenica. E oggi mi fa male anche la testa.",
            why: { "Da sabato": "Tom says since Sunday, not Saturday.", "Da venerdì": "Tom says since Sunday, not Friday." },
            en: "Since when has Tom been ill?"
          },
          { q: "Che cosa fa male a Tom oggi?", options: ["Lo stomaco", "La testa", "La schiena"], a: 1, en: "What hurts Tom today?" },
          {
            q: "Quanta febbre ha Tom?",
            options: ["Trentanove", "Trentotto e sette", "Trentasette e otto"],
            a: 2,
            evidence: "Un po': trentasette e otto.",
            why: {
              "Trentotto e sette": "The figures are the other way round: Tom says thirty-seven point eight.",
              Trentanove: "Tom has only a little temperature: thirty-seven point eight."
            },
            en: "How high is Tom's temperature?"
          },
          {
            q: "Che cosa consiglia Sara a Tom?",
            options: ["Di restare a casa e bere molta acqua", "Di andare in farmacia", "Di andare al lavoro"],
            a: 0,
            en: "What does Sara advise Tom?"
          }
        ],
        order: [[0, 4]]
      },
      drills: [
        { q: "Mi ___ male lo stomaco.", a: "fa", options: ["fa", "ho", "fanno"], en: "My stomach hurts.", g: 0 },
        { q: "Dopo la palestra mi ___ male le gambe.", a: "fanno", options: ["fa", "fanno", "ho"], en: "After the gym my legs hurt.", g: 0 },
        { q: "Ho ___ di gola da ieri.", a: "mal", options: ["ragione", "mal", "fame"], en: "I've had a sore throat since yesterday.", g: 0 },
        { q: "Ho ___: vorrei un panino.", a: "fame", options: ["torto", "sete", "fame"], en: "I'm hungry: I'd like a sandwich.", g: 0 },
        {
          q: "Fa caldo e ho ___: vorrei un bicchiere d'acqua.",
          a: "sete",
          options: ["paura", "sete", "fame"],
          en: "It's hot and I'm thirsty: I'd like a glass of water.",
          g: 0
        },
        { q: "Hai ___? Chiudo la finestra.", a: "freddo", options: ["freddo", "caldo", "fame"], en: "Are you (informal) cold? I'll close the window.", g: 0 },
        {
          q: "Sono le undici di sera e i bambini hanno ___: vanno a letto.",
          a: "sonno",
          options: ["sonno", "ragione", "fame"],
          en: "It's eleven in the evening and the children are sleepy: they're going to bed.",
          g: 0
        },
        { q: "Chiara ha ___ del dentista.", a: "paura", options: ["paura", "sete", "fame"], en: "Chiara is afraid of the dentist.", g: 0 },
        {
          q: "Scusa, non posso parlare: ho ___, il treno parte alle otto.",
          a: "fretta",
          options: ["torto", "sonno", "fretta"],
          en: "Sorry, I can't talk: I'm in a hurry, the train leaves at eight.",
          g: 0
        },
        {
          q: "Sì, hai ___: Roma è la capitale d'Italia.",
          a: "ragione",
          options: ["ragione", "torto", "paura"],
          en: "Yes, you're right: Rome is the capital of Italy.",
          g: 0
        },
        { q: "Sono molto stanco: ho ___ di dormire.", a: "bisogno", options: ["fame", "bisogno", "ragione"], en: "I'm very tired: I need to sleep.", g: 0 },
        { q: "Fa freddo e non ho ___ di uscire.", a: "voglia", options: ["voglia", "ragione", "sonno"], en: "It's cold and I don't feel like going out.", g: 0 },
        {
          q: "Prima di pranzo i bambini si lavano le ___.",
          a: "mani",
          options: ["mano", "mane", "mani"],
          en: "Before lunch the children wash their hands.",
          g: 1,
          base: "mano",
          typed: true
        },
        { q: "Carla ha le ___ piccole.", a: "mani", options: ["mano", "mani", "mane"], en: "Carla has small hands.", g: 1, base: "mano", typed: true },
        {
          q: "Alza le ___, per favore.",
          a: "braccia",
          options: ["bracci", "braccia", "braccio"],
          en: "Raise your arms, please. (informal)",
          g: 1,
          base: "braccio",
          typed: true
        },
        { q: "Il musicista ha le ___ lunghe.", a: "dita", options: ["diti", "dito", "dita"], en: "The musician has long fingers.", g: 1, base: "dito", typed: true },
        {
          q: "Il mio cane ha le ___ lunghe.",
          a: "orecchie",
          options: ["orecchie", "orecchia", "orecchio"],
          en: "My dog has long ears.",
          g: 1,
          base: "orecchio",
          typed: true
        },
        {
          q: "Quando piove, al nonno fanno male le ___.",
          a: "ginocchia",
          options: ["ginocchio", "ginocchia", "ginocchie"],
          en: "When it rains, Grandpa's knees hurt.",
          g: 1
        },
        { q: "Dopo il nuoto ho le braccia ___.", a: "stanche", options: ["stanche", "stanco", "stanchi"], en: "After swimming my arms are tired.", g: 1 },
        { q: "Mia sorella ha le dita molto ___.", a: "lunghe", options: ["lunga", "lunghe", "lunghi"], en: "My sister has very long fingers.", g: 1 },
        { q: "Mi fa male ___ mano.", a: "la", options: ["la", "il", "lo"], en: "My hand hurts.", g: 1 },
        {
          q: "Mio fratello ha gli ___ castani.",
          a: "occhi",
          options: ["occhi", "occhia", "occhie"],
          en: "My brother has brown eyes.",
          g: 1,
          base: "occhio",
          typed: true
        },
        { q: "Domani comincio ___ lavorare in un nuovo ufficio.", a: "a", options: ["a", "da", "di"], en: "Tomorrow I start working in a new office.", g: 2 },
        { q: "Continua ___ piovere.", a: "a", options: ["di", "a", "da"], en: "It keeps raining.", g: 2 },
        { q: "Silvia comincia ___ studiare l'italiano.", a: "a", options: ["da", "a", "di"], en: "Silvia is starting to study Italian.", g: 2 },
        { q: "Continuo ___ prendere le pastiglie per la gola.", a: "a", options: ["di", "da", "a"], en: "I keep taking the throat tablets.", g: 2 },
        { q: "Alle sei Franco finisce ___ lavorare e torna a casa.", a: "di", options: ["a", "di", "da"], en: "At six Franco finishes work and goes home.", g: 2 },
        { q: "Cerco ___ mangiare poco la sera.", a: "di", options: ["a", "da", "di"], en: "I try to eat little in the evening.", g: 2 },
        { q: "Abbiamo finito ___ mangiare: possiamo avere il conto?", a: "di", options: ["a", "di", "da"], en: "We've finished eating: can we have the bill?", g: 2 },
        { q: "Cercate ___ arrivare presto domani!", a: "di", options: ["a", "da", "di"], en: "Try to arrive early tomorrow! (plural)", g: 2 },
        { q: "Se la tosse continua, Elena va ___ medico.", a: "dal", options: ["dal", "del", "da"], en: "If the cough goes on, Elena goes to the doctor's.", g: 2 },
        { q: "Stasera ceniamo ___ Giulia.", a: "da", options: ["dal", "da", "a"], en: "This evening we're having dinner at Giulia's.", g: 2 },
        { q: "Domenica andiamo ___ nonni.", a: "dai", options: ["dei", "dai", "da"], en: "On Sunday we're going to our grandparents'.", g: 2 },
        {
          q: "Domani Paola va ___ farmacista per uno sciroppo.",
          a: "dal",
          options: ["dal", "di", "da"],
          en: "Tomorrow Paola is going to the pharmacist's for a syrup.",
          g: 2
        },
        { q: "Ho mal di schiena ___ sabato.", a: "da", options: ["da", "a", "di"], en: "I've had back pain since Saturday.", g: 2 },
        { q: "Silvia ha la tosse ___ una settimana.", a: "da", options: ["da", "di", "a"], en: "Silvia has had a cough for a week.", g: 2 },
        { q: "Abito in questo quartiere ___ due anni.", a: "da", options: ["da", "fa", "a"], en: "I've lived in this neighbourhood for two years.", g: 2 },
        {
          q: "Non mangio niente ___ ieri sera: ho la nausea.",
          a: "da",
          options: ["di", "a", "da"],
          en: "I haven't eaten anything since yesterday evening: I feel sick.",
          g: 2
        },
        {
          q: "Dopo la ginnastica mi fanno male le ___.",
          a: "ginocchia",
          options: ["ginocchie", "ginocchia", "ginocchio"],
          en: "After gymnastics my knees hurt.",
          g: 1,
          base: "ginocchio",
          typed: true
        },
        {
          q: "Mia figlia ha le ___ piccole.",
          a: "orecchie",
          options: ["orecchia", "orecchie", "orecchio"],
          en: "My daughter has small ears.",
          g: 1,
          base: "orecchio",
          typed: true
        },
        {
          q: "Dopo il tennis mi fanno male le ___.",
          a: "braccia",
          options: ["braccia", "bracci", "braccio"],
          en: "After tennis my arms hurt.",
          g: 1,
          base: "braccio",
          typed: true
        },
        { q: "Ho le ___ fredde.", a: "dita", options: ["dita", "dito", "diti"], en: "My fingers are cold.", g: 1, base: "dito", typed: true }
      ],
      pratica: {
        title: "In farmacia",
        setting: "At the pharmacy in piazza della Pace, near his new flat, Tom asks for something for his cold.",
        cast: { Farmacista: "f", Tom: "m" },
        learner: "Tom",
        lines: [
          ["Farmacista", "Buongiorno, mi dica.", "Good morning, how can I help?"],
          ["Tom", "Buongiorno. Ho la tosse e mi fa male la gola.", "Good morning. I have a cough and my throat hurts."],
          ["Farmacista", "Da quando? Ha anche la febbre?", "Since when? Do you have a temperature too?"],
          ["Tom", "Da domenica. Sì, ho trentasette e otto di febbre.", "Since Sunday. Yes, I have a temperature of thirty-seven point eight."],
          [
            "Farmacista",
            "Le consiglio questo sciroppo e queste pastiglie per la gola. Deve prendere un cucchiaio di sciroppo tre volte al giorno, dopo i pasti.",
            "I recommend this syrup and these throat tablets. You must take one spoonful of syrup three times a day, after meals."
          ],
          ["Tom", "E le pastiglie, quante al giorno?", "And the tablets, how many a day?"],
          ["Farmacista", "Al massimo sei. E non deve andare al lavoro: se la febbre continua, deve andare dal medico.", "Six at most. And you mustn't go to work: if the fever goes on, you must go to the doctor's."],
          ["Tom", "D'accordo. Quanto costa tutto? Pago con la carta.", "All right. How much is it all? I'll pay by card."],
          ["Farmacista", "Sono quattordici euro e trenta. Ecco lo scontrino. Buona guarigione!", "That's fourteen euros thirty. Here's the receipt. Get well soon!"],
          ["Tom", "Grazie, arrivederci!", "Thank you, goodbye!"]
        ],
        phrases: [
          ["Saying what hurts", "Mi fanno male le orecchie.", "My ears hurt."],
          ["Saying you have a temperature or a cough", "Ho la febbre e la tosse.", "I have a temperature and a cough."],
          ["Asking for something for an ailment", "Ha qualcosa per il mal di gola?", "Do you have something for a sore throat?"],
          ["Asking how many times a day", "Quante volte al giorno, al massimo?", "How many times a day, at most?"],
          ["Asking before or after meals", "Lo prendo prima o dopo i pasti?", "Do I take it before or after meals?"],
          ["Asking whether you need a prescription", "Ci vuole la ricetta?", "Is a prescription needed?"],
          ["Saying since when", "Sto male da tre giorni.", "I've been ill for three days."],
          ["Asking whether to see a doctor", "Devo andare dal medico?", "Do I have to go to the doctor's?"]
        ],
        tf: [
          ["Tom ha la tosse.", true, "Tom has a cough.", 1],
          ["Tom sta male da sabato.", false, "Tom has been ill since Saturday.", 3],
          ["Tom ha la febbre.", true, "Tom has a temperature.", 3],
          ["Tom deve prendere lo sciroppo prima dei pasti.", false, "Tom must take the syrup before meals.", 4],
          ["La farmacista consiglia uno sciroppo e delle pastiglie.", true, "The pharmacist recommends a syrup and some tablets.", 4],
          ["Tom può prendere al massimo dieci pastiglie al giorno.", false, "Tom can take ten tablets a day at most.", 6],
          ["Tom deve prendere lo sciroppo tre volte al giorno.", true, "Tom must take the syrup three times a day.", 4],
          ["La farmacista dice che Tom può andare al lavoro.", false, "The pharmacist says Tom can go to work.", 6]
        ],
        order: [[0, 5]]
      },
      realia: [
        {
          type: "steps",
          title: "Sciroppo per la tosse",
          lines: [
            "Per la tosse e il raffreddore.",
            "Un cucchiaio tre volte al giorno.",
            "Prendere dopo colazione, pranzo e cena.",
            "Prendere per cinque giorni.",
            "Non dare ai bambini sotto i sei anni.",
            "Se la tosse continua, andare dal medico."
          ],
          en: "Cough syrup\nFor coughs and colds.\nOne spoonful three times a day.\nTake after breakfast, lunch and dinner.\nTake for five days.\nDo not give to children under six.\nIf the cough goes on, go to the doctor.",
          tf: [
            ["Lo sciroppo è per la tosse e il raffreddore.", true, "The syrup is for coughs and colds.", "Per la tosse e il raffreddore."],
            ["Devi prendere lo sciroppo due volte al giorno.", false, "You must take the syrup twice a day.", "Un cucchiaio tre volte al giorno."],
            ["Devi prendere un cucchiaio tre volte al giorno.", true, "You must take one spoonful three times a day.", "Un cucchiaio tre volte al giorno."],
            ["Devi prendere lo sciroppo prima dei pasti.", false, "You must take the syrup before meals.", "Prendere dopo colazione, pranzo e cena."],
            ["Devi prendere lo sciroppo anche dopo cena.", true, "You must take the syrup after dinner too.", "Prendere dopo colazione, pranzo e cena."],
            ["Devi prendere lo sciroppo solo la sera.", false, "You must take the syrup only in the evening.", "Prendere dopo colazione, pranzo e cena."],
            ["Devi prendere lo sciroppo per cinque giorni.", true, "You must take the syrup for five days.", "Prendere per cinque giorni."],
            ["Devi prendere lo sciroppo per due settimane.", false, "You must take the syrup for two weeks.", "Prendere per cinque giorni."]
          ]
        },
        {
          type: "table",
          title: "Studio del dott. Riva",
          head: ["Giorno", "Orario"],
          rows: [
            ["Lunedì", "8:30-12:30"],
            ["Martedì", "15:00-19:00"],
            ["Mercoledì", "8:30-12:30"],
            ["Giovedì", "15:00-19:00"],
            ["Venerdì", "8:30-12:30"],
            ["Visite", "su appuntamento"],
            ["Telefono", "051 555 0155"],
            ["Emergenze", "112"]
          ],
          en: "Dr Riva's surgery\nDay | Hours\nMonday | 8:30-12:30\nTuesday | 15:00-19:00\nWednesday | 8:30-12:30\nThursday | 15:00-19:00\nFriday | 8:30-12:30\nVisits | by appointment\nTelephone | 051 555 0155\nEmergencies | 112",
          tf: [
            ["Il lunedì lo studio apre alle 8:30.", true, "On Mondays the surgery opens at 8:30.", "Lunedì 8:30-12:30"],
            ["Il martedì lo studio è aperto la mattina.", false, "On Tuesdays the surgery is open in the morning.", "Martedì 15:00-19:00"],
            ["Il giovedì lo studio chiude alle 19:00.", true, "On Thursdays the surgery closes at 19:00.", "Giovedì 15:00-19:00"],
            ["Il mercoledì lo studio è aperto il pomeriggio.", false, "On Wednesdays the surgery is open in the afternoon.", "Mercoledì 8:30-12:30"],
            ["Il venerdì lo studio chiude alle 12:30.", true, "On Fridays the surgery closes at 12:30.", "Venerdì 8:30-12:30"],
            ["Per le emergenze il numero è 118.", false, "For emergencies the number is 118.", "Emergenze 112"],
            ["Per una visita serve un appuntamento.", true, "For a visit you need an appointment.", "Visite su appuntamento"],
            ["Il lunedì lo studio chiude alle 19:00.", false, "On Mondays the surgery closes at 19:00.", "Lunedì 8:30-12:30"]
          ]
        }
      ],
      listen: [
        {
          kind: "machine",
          voice: "f",
          title: "Lo studio del dottor Riva",
          text: "Studio del dottor Riva, buongiorno. Lo studio è aperto il lunedì, il mercoledì e il venerdì dalle otto e mezza alle dodici e mezza, il martedì e il giovedì dalle quindici alle diciannove. Per un appuntamento può telefonare in questi orari. Per un'emergenza il numero è uno uno due.",
          en: "Dr Riva's surgery, good morning. The surgery is open on Mondays, Wednesdays and Fridays from half past eight to half past twelve, and on Tuesdays and Thursdays from three to seven p.m. For an appointment you can phone during these hours. For an emergency the number is one one two.",
          tf: [
            ["Lo studio è aperto il martedì pomeriggio.", true, "The surgery is open on Tuesday afternoon.", "il martedì e il giovedì dalle quindici alle diciannove"],
            ["Il venerdì lo studio apre alle quindici.", false, "On Friday the surgery opens at three p.m.", "il venerdì dalle otto e mezza alle dodici e mezza"],
            ["Il lunedì lo studio è aperto la mattina.", true, "On Monday the surgery is open in the morning.", "il lunedì, il mercoledì e il venerdì dalle otto e mezza alle dodici e mezza"],
            ["Il giovedì lo studio chiude alle diciannove.", true, "On Thursday the surgery closes at seven p.m.", "il martedì e il giovedì dalle quindici alle diciannove"],
            ["Per un'emergenza il numero è 051 555 0155.", false, "For an emergency the number is 051 555 0155.", "Per un'emergenza il numero è uno uno due."],
            ["Il mercoledì lo studio è aperto il pomeriggio.", false, "On Wednesday the surgery is open in the afternoon.", "il lunedì, il mercoledì e il venerdì dalle otto e mezza alle dodici e mezza"],
            [
              "Lo studio è aperto cinque giorni alla settimana.",
              true,
              "The surgery is open five days a week.",
              "il lunedì, il mercoledì e il venerdì dalle otto e mezza alle dodici e mezza, il martedì e il giovedì dalle quindici alle diciannove"
            ],
            ["Il martedì lo studio apre alle otto e mezza.", false, "On Tuesday the surgery opens at half past eight.", "il martedì e il giovedì dalle quindici alle diciannove"]
          ],
          questions: [
            {
              q: "Quali giorni è aperto lo studio la mattina?",
              options: ["Il martedì e il giovedì", "Il lunedì, il mercoledì e il venerdì", "Tutti i giorni"],
              a: 1,
              en: "Which days is the surgery open in the morning?"
            },
            { q: "A che ora chiude lo studio il venerdì?", options: ["Alle 12:30", "Alle 15:00", "Alle 19:00"], a: 0, en: "What time does the surgery close on Fridays?" },
            { q: "A che ora apre lo studio il giovedì?", options: ["Alle 15:00", "Alle 19:00", "Alle 8:30"], a: 0, en: "What time does the surgery open on Thursdays?" }
          ]
        }
      ],
      reading: {
        title: "Oggi non vengo a lezione",
        text: "Gentile professore,\n\noggi e domani non vengo a lezione perché sto male. Ho il raffreddore da domenica: ho la tosse, mal di gola e un po' di febbre, e sono molto stanco.\n\nIeri sono andato in farmacia. La farmacista mi ha dato uno sciroppo e delle pastiglie per la gola. Devo restare a casa e bere molta acqua.\n\nHo già fatto i compiti per oggi. Quali sono i compiti per giovedì?\n\nGrazie e a presto,\nTom Harris",
        en: "Dear Professor,\n\ntoday and tomorrow I'm not coming to class because I'm ill. I've had a cold since Sunday: I have a cough, a sore throat and a slight temperature, and I'm very tired.\n\nYesterday I went to the pharmacy. The pharmacist gave me a syrup and some throat tablets. I have to stay at home and drink a lot of water.\n\nI've already done the homework for today. What is the homework for Thursday?\n\nThank you, and see you soon,\nTom Harris",
        tf: [
          ["Tom non va a lezione oggi e domani.", true, "Tom isn't going to class today and tomorrow.", "oggi e domani non vengo a lezione"],
          ["Tom ha il raffreddore da lunedì.", false, "Tom has had a cold since Monday.", "Ho il raffreddore da domenica"],
          ["Tom ha mal di gola.", true, "Tom has a sore throat.", "ho la tosse, mal di gola"],
          ["Tom non ha la febbre.", false, "Tom doesn't have a temperature.", "un po' di febbre"],
          ["Tom è molto stanco.", true, "Tom is very tired.", "e sono molto stanco"],
          ["Tom deve restare a casa.", true, "Tom has to stay at home.", "Devo restare a casa"],
          ["La farmacista ha dato a Tom uno sciroppo.", true, "The pharmacist gave Tom a syrup.", "La farmacista mi ha dato uno sciroppo"],
          ["Tom non ha fatto i compiti per oggi.", false, "Tom hasn't done the homework for today.", "Ho già fatto i compiti per oggi"]
        ],
        questions: [
          { q: "A chi scrive Tom?", options: ["Alla farmacista", "Al professore", "A un collega"], a: 1, en: "Who is Tom writing to?" },
          { q: "Quando non va a lezione Tom?", options: ["Giovedì", "Oggi e domani", "Solo oggi"], a: 1, en: "When isn't Tom going to class?" },
          { q: "Da quando ha il raffreddore Tom?", options: ["Da domenica", "Da ieri", "Da sabato"], a: 0, en: "Since when has Tom had a cold?" },
          { q: "Tom ha la febbre?", options: ["No, non ha la febbre", "Sì, un po'", "Sì, molto alta"], a: 1, en: "Does Tom have a temperature?" },
          { q: "Dove è andato Tom ieri?", options: ["Al bar", "In farmacia", "Dal medico"], a: 1, en: "Where did Tom go yesterday?" },
          {
            q: "Che cosa ha dato la farmacista a Tom?",
            options: ["Uno sciroppo e delle pastiglie", "Delle gocce", "Un antibiotico"],
            a: 0,
            en: "What did the pharmacist give Tom?"
          }
        ]
      },
      writing2: {
        kind: "request",
        prompt: "Write a short message to your Italian teacher: say that you cannot come to the lesson tomorrow because you are ill, say how you feel, and ask what the homework is (15-30 words).",
        words: [15, 30],
        model: "Gentile professore, domani non posso venire a lezione: ho l'influenza e mi fa male la schiena. Che cosa devo fare per la prossima lezione? Grazie, Emma Walker"
      },
      speaking: {
        prompt: "Say how you feel today and what you do when you have a cold.",
        points: ["how you feel today", "what hurts when you have a cold", "what you take, eat and drink", "when you go to the doctor's"],
        model: "Oggi mi sento bene, ma ho sonno. Quando ho il raffreddore, mi fanno male la testa e la gola. Prendo uno sciroppo, bevo molto tè caldo e mangio una minestra, ma di solito non ho fame. Resto a casa e dormo molto. Se la febbre continua, vado dal medico."
      },
      roleplay: {
        scenario: "Your Italian friend looks ill. Ask how they feel and what hurts, give four pieces of advice with the imperative, and offer to go to the pharmacy for them.",
        role: "an Italian friend who has a bad cold",
        starter: "Ciao. Scusa, oggi non mi sento per niente bene."
      },
      culture: "Everyone who lives in Italy chooses a family doctor, il medico di base, and the visits are free. At night and at weekends a duty doctor, la guardia medica, answers instead. In an emergency, call 112: it is the single emergency number.",
      tasks: [
        {
          t: "match",
          kind: "colloc",
          pairs: [["Ho mal", "di testa"], ["Mi fanno male", "le ginocchia"], ["Mi fa male", "il collo"], ["Cerco", "di dormire"], ["Comincio", "a lavorare"]]
        },
        {
          t: "match",
          kind: "opposites",
          pairs: [["bene", "male"], ["avere ragione", "avere torto"], ["cominciare", "finire"], ["aperto", "chiuso"], ["caldo", "freddo"]]
        },
        {
          t: "sort",
          ask: "Who says it: the customer or the pharmacist?",
          bins: ["the customer", "the pharmacist"],
          items: [
            ["Ho mal di gola da ieri.", 0],
            ["Ha qualcosa per la tosse?", 0],
            ["Ci vuole la ricetta?", 0],
            ["Quanto costa?", 0],
            ["Mi dica.", 1],
            ["Le consiglio queste pastiglie.", 1],
            ["Deve prendere un cucchiaio dopo i pasti.", 1],
            ["Per questo antibiotico serve la ricetta.", 1]
          ]
        },
        {
          t: "sort",
          ask: "Singular or plural?",
          bins: ["singular", "plural"],
          items: [["le dita", 1], ["la mano", 0], ["le braccia", 1], ["il ginocchio", 0], ["le orecchie", 1], ["il dito", 0], ["le mani", 1], ["l'orecchio", 0]]
        },
        {
          t: "passage",
          title: "Elena sta male",
          text: "Oggi Elena non va al lavoro perché sta male. Ha la febbre ___ ieri sera e le ___ male la testa e la gola. Stamattina è andata ___ medico. Il medico le ha detto che deve restare a letto e deve ___ molto. Elena ha anche ___ di dormire.",
          gaps: [
            { a: "da", options: ["da", "a", "di"] },
            { a: "fanno", options: ["fa", "fanno", "ha"] },
            { a: "dal", options: ["dal", "da", "del"] },
            { a: "bere", options: ["beve", "bevi", "bere"] },
            { a: "bisogno", options: ["fame", "bisogno", "ragione"] }
          ],
          en: "Today Elena isn't going to work because she's ill. She's had a temperature since yesterday evening and her head and throat hurt. This morning she went to the doctor's. The doctor told her that she must stay in bed and must drink a lot. Elena also needs to sleep."
        },
        {
          t: "transform",
          how: "formal",
          from: "Come ti senti?",
          a: "Come si sente?",
          also: ["Lei come si sente?", "Come si sente Lei?"],
          en: "How do you feel? (formal)"
        },
        {
          t: "transform",
          how: "formal",
          from: "Hai bisogno di una medicina?",
          a: "Ha bisogno di una medicina?",
          also: ["Lei ha bisogno di una medicina?"],
          en: "Do you need some medicine? (formal)"
        },
        { t: "transform", how: "informal", from: "Ha la febbre?", a: "Hai la febbre?", also: ["Tu hai la febbre?"], en: "Do you have a temperature? (informal)" },
        { t: "transform", how: "plural", from: "Hai freddo?", a: "Avete freddo?", also: ["Voi avete freddo?"], en: "Are you (plural) cold?" },
        { t: "transform", how: "plural", from: "Mi fa male il braccio.", a: "Mi fanno male le braccia.", en: "My arms hurt." },
        { t: "transform", how: "negative", from: "Ho fame.", a: "Non ho fame.", en: "I'm not hungry.", also: ["Io non ho fame."] }
      ]
    }
  ],
  exam: {
    writing: [
      {
        prompt: "Write an e-mail to a friend inviting them to the cinema at the weekend: the day, the time, where you meet.",
        words: [20, 40],
        model: "Ciao Martina! Sabato sera vado al cinema con Matteo: c'è un film italiano alle nove. Vuoi venire con noi? Ci vediamo alle otto e mezza davanti al cinema. A presto! Laura"
      },
      {
        prompt: "Write a message to thank a friend for dinner at their home: say what you enjoyed and what you want to do next time.",
        words: [20, 40],
        model: "Ciao Paola! Grazie per la cena di ieri sera: cucini benissimo! La torta al limone era molto buona e i tuoi amici sono simpatici. È stata una bella serata. La prossima volta cucino io! A presto!"
      },
      {
        prompt: "Write a note to a neighbour: you are away for a few days. Ask them to do something for you, say when you are back and thank them.",
        words: [20, 40],
        model: "Ciao Ilaria! Questa settimana sono a Milano per lavoro. Puoi dare da mangiare al mio gatto, la mattina e la sera? Ecco le chiavi. Torno venerdì sera. Grazie mille! Laura"
      }
    ],
    speaking: [
      {
        prompt: "Talk about learning Italian.",
        points: ["how long you have been learning Italian and where", "when you have lessons", "what you enjoy and what is hard for you", "what you want to do with your Italian"],
        model: "Da gennaio faccio un corso di italiano in una piccola scuola vicino al mio ufficio. Ho lezione due volte alla settimana, il martedì e il giovedì sera. In classe parlo volentieri, ma scrivere per me è difficile. Voglio parlare bene perché l'anno prossimo vado a lavorare in Italia."
      },
      {
        prompt: "Talk about your country.",
        points: ["where it is", "the capital and the language", "what it is famous for", "what the summer is like"],
        model: "Sono francese: il mio paese è vicino all'Italia, tra la Spagna e la Germania. La capitale è Parigi e la lingua è il francese. La Francia è famosa per il formaggio, per il vino e per i suoi musei. In estate fa caldo e arrivano tanti turisti."
      },
      {
        prompt: "Talk about a festival you celebrate every year, for example Christmas or New Year.",
        points: ["which festival it is", "who you celebrate it with", "what you eat and do", "what you did last year"],
        model: "Ogni anno festeggio il Capodanno a Parigi, a casa di mio fratello, con mia sorella e i nostri amici. A cena mangiamo sempre il pesce, poi ascoltiamo musica e balliamo. A mezzanotte usciamo tutti insieme e andiamo in piazza: c'è una grande festa. L'anno scorso, invece, sono rimasta in Italia e ho festeggiato con due amiche."
      }
    ],
    forms: [
      {
        title: "Comune di Bologna: modulo per la carta d'identità",
        fields: [
          ["Cognome", "Rinaldi"],
          ["Nome", "Laura"],
          ["Data di nascita", "21/10/1992"],
          ["Luogo di nascita", "Napoli"],
          ["Cittadinanza", "italiana"],
          ["Residenza", "Bologna"],
          ["Professione", "giornalista"],
          ["E-mail", "laura.rinaldi@example.com"]
        ],
        source: "Buongiorno, sono Laura Rinaldi e vorrei fare la carta d'identità. Sono italiana e sono nata a Napoli il 21/10/1992. Adesso abito e lavoro a Bologna: faccio la giornalista. La mia e-mail è laura.rinaldi@example.com.",
        en: "Good morning, I'm Laura Rinaldi and I would like to get an identity card. I am Italian and I was born in Naples on 21/10/1992. Now I live and work in Bologna: I am a journalist. My e-mail is laura.rinaldi@example.com."
      },
      {
        title: "Scuola di lingue Due Torri: iscrizione al corso",
        fields: [
          ["Cognome", "Conti"],
          ["Nome", "Carla"],
          ["Data di nascita", "07/05/1990", ["7/5/1990"]],
          ["Luogo di nascita", "Modena"],
          ["Professione", "dentista"],
          ["Corso", "francese"],
          ["Cellulare", "348 555 0191", ["3485550191"]],
          ["E-mail", "carla.conti@example.com"]
        ],
        source: "Buonasera, mi chiamo Carla Conti. Sono nata a Modena il 07/05/1990. Sono dentista e lavoro in uno studio in centro. Vorrei studiare francese la sera. Il mio cellulare è 348 555 0191 e la mia e-mail è carla.conti@example.com.",
        en: "Good evening, my name is Carla Conti. I was born in Modena on 07/05/1990. I am a dentist and I work in a surgery in the centre. I would like to study French in the evening. My mobile is 348 555 0191 and my e-mail is carla.conti@example.com."
      }
    ],
    questions: [
      ["Come ti chiami?", "What's your name?", "Mi chiamo Sophie."],
      ["Di dove sei?", "Where are you from?", "Sono di Parigi, in Francia."],
      ["Dove abiti?", "Where do you live?", "Abito a Bologna, in via Roma."],
      ["Che lavoro fai?", "What's your job?", "Sono infermiera e lavoro in ospedale."],
      ["Quanti anni hai?", "How old are you?", "Ho trentadue anni."],
      ["Hai fratelli o sorelle?", "Do you have brothers or sisters?", "Sì, ho un fratello e una sorella."],
      ["Che cosa fai nel tempo libero?", "What do you do in your free time?", "Leggo, ascolto la musica e qualche volta vado al cinema."],
      ["A che ora ti alzi la mattina?", "What time do you get up in the morning?", "Mi alzo alle sette."],
      ["Come vai al lavoro?", "How do you get to work?", "Vado al lavoro in autobus."],
      ["Che lingue parli?", "What languages do you speak?", "Parlo francese, inglese e un po' di italiano."]
    ]
  }
});
