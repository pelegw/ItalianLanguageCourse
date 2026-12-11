/* The A1 before the rebuild (the 20-unit A1 replaced it on 2026-12-11; see tools/content/specs/a1/README.md), kept for
   tests/content.test.js only: the content pipeline (tools/content/run.js) is tested on a level of the classic unit shape,
   and its expectations were written against this one. Never loaded by index.html. */
ITALIANO.register({
  level: "A1",
  title: "Primi passi",
  blurb: "After this level you can introduce yourself, order food and drink, get around town, talk about your family, home and routine, make simple plans and say what you did yesterday.",
  units: [
    /* ------------------------------------------------------------------ 1 */
    {
      id: "a1-01",
      title: "Ciao!",
      subtitle: "Greetings and introductions",
      goals: ["Greet people and say goodbye", "Say your name and ask someone else's", "Use basic polite words", "Choose between informal tu and formal Lei"],
      vocab: [
        ["ciao", "hi / bye", "Ciao, Marco!", "Hi, Marco!"],
        ["buongiorno", "good morning", "Buongiorno, professore!", "Good morning, professor!"],
        ["buonasera", "good evening", "Buonasera, signor Rossi!", "Good evening, Mr Rossi!"],
        ["buonanotte", "good night", "Buonanotte, Anna!", "Good night, Anna!"],
        ["arrivederci", "goodbye", "Arrivederci, signora!", "Goodbye, madam!"],
        ["a presto", "see you soon", "Ciao, a presto!", "Bye, see you soon!"],
        ["sì", "yes", "Sì, sono Paolo.", "Yes, I am Paolo."],
        ["no", "no", "No, non sono Marco.", "No, I am not Marco."],
        ["per favore", "please", "Un momento, per favore.", "One moment, please."],
        ["grazie", "thank you", "Grazie, Anna!", "Thank you, Anna!"],
        ["prego", "you're welcome", "Grazie! - Prego!", "Thank you! - You're welcome!"],
        ["scusa", "excuse me, sorry (informal)", "Scusa, sei Luca?", "Excuse me, are you Luca?"],
        ["scusi", "excuse me, sorry (formal)", "Scusi, Lei è il signor Bianchi?", "Excuse me, are you Mr Bianchi?"],
        ["piacere", "nice to meet you", "Piacere, sono Giulia.", "Nice to meet you, I'm Giulia."],
        ["come stai?", "how are you? (informal)", "Ciao, Sara! Come stai?", "Hi, Sara! How are you?"],
        ["bene", "well, fine", "Sto bene, grazie.", "I'm fine, thanks."],
        ["molto", "very", "Sto molto bene, grazie.", "I'm very well, thanks."],
        ["il signore", "gentleman, Mr", "Lei è il signor Rossi?", "Are you Mr Rossi?"],
        ["la signora", "lady, Mrs", "Buonasera, signora Bianchi!", "Good evening, Mrs Bianchi!"],
        ["l'amico", "friend (male)", "Paolo è l'amico di Anna.", "Paolo is Anna's friend."],
        ["l'amica", "friend (female)", "Sara è l'amica di Marco.", "Sara is Marco's friend."],
        ["e", "and", "Io sono Anna e lui è Marco.", "I am Anna and he is Marco."]
      ],
      grammar: [
        {
          h: "Subject pronouns and essere (to be): singular",
          body: "**Essere** means *to be*. Like every Italian verb, it changes its form for each person. Because the verb form already shows who is speaking, Italians usually leave the pronoun out: **Sono Marco** is just as correct as **Io sono Marco**.\n\nTo make a sentence negative, put **non** directly before the verb: **Non sono Marco**. To ask a question, keep the same word order and simply raise your voice at the end: **Sei Luca?**",
          table: [
            ["io", "sono", "I am"],
            ["tu", "sei", "you are (informal)"],
            ["lui / lei", "è", "he is / she is"],
            ["Lei", "è", "you are (formal)"]
          ],
          tcols: "sie",
          verb: ["essere"],
          examples: [
            ["Io sono Emma.", "I am Emma."],
            ["Sei Luca?", "Are you Luca?"],
            ["Lei è Sara.", "She is Sara."],
            ["Non sono Paolo.", "I am not Paolo."]
          ]
        },
        {
          h: "Saying your name: mi chiamo",
          body: "The usual way to give your name is **mi chiamo**, literally *I call myself*. Learn the three forms below as ready-made phrases. To ask, use **Come ti chiami?** with a friend or a young person and **Come si chiama?** with an adult you do not know.",
          table: [
            ["(io) mi chiamo", "my name is"],
            ["(tu) ti chiami", "your name is (informal)"],
            ["(lui / lei) si chiama", "his / her name is"],
            ["(Lei) si chiama", "your name is (formal)"]
          ],
          tcols: "ie",
          examples: [
            ["Mi chiamo Anna.", "My name is Anna."],
            ["Come ti chiami?", "What's your name? (informal)"],
            ["Come si chiama, signora?", "What is your name, madam?"]
          ]
        },
        {
          h: "Tu or Lei?",
          body: "Italian has two words for *you* when speaking to one person. Use **tu** with friends, family, children and people your own age in relaxed situations. Use **Lei** (written with a capital L) with strangers, older people and in shops or offices. **Lei** takes the same verb form as *he/she*: **Lei è** means both *she is* and *you (formal) are*.\n\nThe same split appears in everyday phrases: **scusa** and **come stai?** go with *tu*; **scusi** and **come sta?** go with *Lei*.",
          examples: [
            ["Ciao, Luca! Come stai?", "Hi, Luca! How are you?"],
            ["Buongiorno, signora. Come sta?", "Good morning, madam. How are you?"],
            ["Scusi, Lei è il signor Rossi?", "Excuse me, are you Mr Rossi?"]
          ]
        }
      ],
      phrases: [
        ["Ciao, come ti chiami?", "Hi, what's your name?"],
        ["Mi chiamo Anna, piacere.", "My name is Anna, nice to meet you."],
        ["Buongiorno, come si chiama?", "Good morning, what is your name?"],
        ["Io sono Marco, e tu?", "I'm Marco, and you?"],
        ["Sto molto bene, grazie.", "I'm very well, thank you."],
        ["Lei è la signora Rossi?", "Are you Mrs Rossi?"],
        ["No, non sono Paolo.", "No, I'm not Paolo."],
        ["Lui è l'amico di Sara.", "He is Sara's friend."],
        ["Scusa, sei Giulia?", "Excuse me, are you Giulia?"],
        ["Grazie e arrivederci, signora!", "Thank you and goodbye, madam!"],
        ["Grazie, Paolo, e a presto!", "Thank you, Paolo, and see you soon!"],
        ["Piacere, io sono l'amica di Marco.", "Nice to meet you, I'm Marco's friend."],
        ["Lui si chiama Luca e lei si chiama Anna.", "His name is Luca and her name is Anna."],
        ["Buonanotte, Anna, a presto!", "Good night, Anna, see you soon!"],
        ["Sì, sono Giulia, piacere!", "Yes, I'm Giulia, nice to meet you!"],
        ["Arrivederci, signor Rossi, e grazie!", "Goodbye, Mr Rossi, and thank you!"]
      ],
      dialogue: {
        title: "Piacere!",
        setting: "Two students meet on the first day at a language school in Bologna.",
        lines: [
          ["Marco", "Ciao! Io sono Marco. E tu, come ti chiami?", "Hi! I'm Marco. And you, what's your name?"],
          ["Emma", "Ciao, Marco! Mi chiamo Emma.", "Hi, Marco! My name is Emma."],
          ["Marco", "Piacere, Emma!", "Nice to meet you, Emma!"],
          ["Emma", "Piacere! Come stai?", "Nice to meet you! How are you?"],
          ["Marco", "Bene, grazie. E tu?", "Fine, thanks. And you?"],
          ["Emma", "Molto bene, grazie. Scusa, lui è Paolo?", "Very well, thanks. Excuse me, is he Paolo?"],
          ["Marco", "No, lui non è Paolo. Lui è Luca, l'amico di Paolo.", "No, he isn't Paolo. He's Luca, Paolo's friend."],
          ["Emma", "E lei? È Sara?", "And her? Is she Sara?"],
          ["Marco", "Sì, lei è Sara, l'amica di Luca.", "Yes, she is Sara, Luca's friend."],
          ["Emma", "Grazie, Marco. A presto!", "Thanks, Marco. See you soon!"],
          ["Marco", "Prego! Ciao, Emma!", "You're welcome! Bye, Emma!"]
        ],
        questions: [
          { q: "How is Emma feeling?", options: ["Not very well", "Very well", "She doesn't say"], a: 1 },
          { q: "Who is Luca?", options: ["Paolo's friend", "Emma's friend", "Marco's teacher"], a: 0 },
          { q: "Who is the woman they talk about?", options: ["Anna", "Giulia", "Sara"], a: 2 },
          { q: "How is Marco?", options: ["Fine", "Not well", "He doesn't say"], a: 0 },
          { q: "Who does Emma at first think the man is?", options: ["Marco", "Paolo", "Luca"], a: 1 },
          { q: "Whose friend is Sara?", options: ["Emma's", "Paolo's", "Luca's"], a: 2 }
        ]
      },
      drills: [
        { q: "Io ___ Marco.", a: "sono", options: ["sei", "sono", "è"], en: "I am Marco.", g: 0 },
        { q: "Tu ___ Anna?", a: "sei", options: ["sei", "sono", "è"], en: "Are you Anna?", g: 0 },
        { q: "Lui ___ Luca.", a: "è", options: ["sono", "sei", "è"], en: "He is Luca.", g: 0 },
        { q: "Come ti ___?", a: "chiami", options: ["chiamo", "chiami", "chiama"], en: "What's your name? (informal)", g: 1 },
        { q: "Mi ___ Giulia.", a: "chiamo", options: ["chiamo", "chiami", "chiama"], en: "My name is Giulia.", g: 1 },
        { q: "Buongiorno, signora. Come si ___?", a: "chiama", options: ["chiami", "chiamo", "chiama"], en: "Good morning, madam. What is your name?", g: 1 },
        { q: "Lei ___ la signora Rossi?", a: "è", options: ["sei", "è", "sono"], en: "Are you Mrs Rossi?" },
        { q: "No, ___ sono Paolo.", a: "non", options: ["no", "sì", "non"], en: "No, I am not Paolo.", g: 0 },
        { q: "___ sono Sara, e tu?", a: "Io", options: ["Io", "Tu", "Lui"], en: "I am Sara, and you?", g: 0 },
        { q: "Scusi, ___ è il signor Bianchi?", a: "Lei", options: ["tu", "Lei", "io"], en: "Excuse me, are you Mr Bianchi?", g: 2 },
        { q: "Ciao, Luca! Come ___?", a: "stai", options: ["sta", "sto", "stai"], en: "Hi, Luca! How are you?", g: 2 },
        { q: "Lei ___ chiama Anna.", a: "si", options: ["mi", "si", "ti"], en: "Her name is Anna.", g: 1 },
        { q: "Buongiorno, signora. Come ___?", a: "sta", options: ["stai", "sta", "sto"], en: "Good morning, madam. How are you?", g: 2 },
        { q: "___ è Sara, l'amica di Luca.", a: "Lei", options: ["Io", "Tu", "Lei"], en: "She is Sara, Luca's friend.", g: 0 },
        { q: "Tu ___ l'amico di Paolo?", a: "sei", options: ["sei", "è", "sono"], en: "Are you Paolo's friend?", g: 0 },
        { q: "Lui non ___ Marco.", a: "è", options: ["sei", "è", "sono"], en: "He is not Marco.", g: 0 },
        { q: "Come ___ chiami?", a: "ti", options: ["mi", "si", "ti"], en: "What's your name? (informal)", g: 1 },
        { q: "___ chiamo Paolo.", a: "Mi", options: ["Mi", "Ti", "Si"], en: "My name is Paolo.", g: 1 },
        { q: "Io ___ sono Luca, sono Marco.", a: "non", options: ["no", "non", "e"], en: "I'm not Luca, I'm Marco.", g: 0 },
        { q: "___, sei Giulia?", a: "Scusa", options: ["Scusi", "Prego", "Scusa"], en: "Excuse me, are you Giulia? (informal)", g: 2 },
        { q: "___, Lei è la signora Bianchi?", a: "Scusi", options: ["Scusi", "Scusa", "Prego"], en: "Excuse me, are you Mrs Bianchi? (formal)", g: 2 },
        { q: "Sara ___ l'amica di Marco.", a: "è", options: ["sono", "è", "sei"], en: "Sara is Marco's friend.", g: 0 },
        { q: "Lui si chiama Marco e io mi ___ Paolo.", a: "chiamo", options: ["chiama", "chiami", "chiamo"], en: "His name is Marco and my name is Paolo.", g: 1 },
        { q: "Ciao, Anna! Lui come si ___?", a: "chiama", options: ["chiamo", "chiama", "chiami"], en: "Hi, Anna! What's his name?", g: 1 },
        { q: "Buongiorno, signore! Lei ___ l'amico di Marco?", a: "è", options: ["è", "sono", "sei"], en: "Good morning, sir! Are you Marco's friend? (formal)", g: 2 },
        { q: "___, signora, come si chiama?", a: "Scusi", options: ["Scusi", "Grazie", "Scusa"], en: "Excuse me, madam, what is your name? (formal)", g: 2 },
        { q: "___, Marco, sei l'amico di Luca?", a: "Scusa", options: ["Grazie", "Scusi", "Scusa"], en: "Excuse me, Marco, are you Luca's friend? (informal)", g: 2 },
        { q: "Buonasera, signora! ___ è l'amica di Giulia?", a: "Lei", options: ["Tu", "Lei", "Io"], en: "Good evening, madam! Are you Giulia's friend? (formal)", g: 2 },
        { q: "Scusa, tu ___ Sara?", a: "sei", options: ["è", "sono", "sei"], en: "Excuse me, are you Sara? (informal)", g: 2 },
        { q: "Buonasera, signora Bianchi! Lei come ___?", a: "sta", options: ["sta", "sto", "stai"], en: "Good evening, Mrs Bianchi! How are you? (formal)", g: 2 },
        { q: "Ciao, Anna! ___ sei l'amica di Luca?", a: "Tu", options: ["Tu", "Io", "Lei"], en: "Hi, Anna! Are you Luca's friend? (informal)", g: 2 }
      ],
      reading: {
        title: "Un messaggio per Emma",
        text: "Ciao, Emma!\n\nMi chiamo Sara e sono l'amica di Marco. Piacere! Come stai? Io sto molto bene, grazie.\n\nIl professore si chiama Paolo Bianchi. Non è il signor Rossi! La signora Rossi è la professoressa di Luca. Luca è l'amico di Marco e sta bene. E tu, sei l'amica di Giulia? Giulia è molto simpatica.\n\nScusa, come si chiama l'amico di Giulia? È Luigi?\n\nGrazie e a presto!\nSara",
        en: "Hi, Emma!\n\nMy name is Sara and I am Marco's friend. Nice to meet you! How are you? I'm very well, thanks.\n\nThe teacher's name is Paolo Bianchi. He is not Mr Rossi! Mrs Rossi is Luca's teacher. Luca is Marco's friend and he is well. And you, are you Giulia's friend? Giulia is very nice.\n\nSorry, what is the name of Giulia's friend? Is it Luigi?\n\nThanks and see you soon!\nSara",
        questions: [
          { q: "Who is Sara?", options: ["Emma's teacher", "Marco's friend", "Luca's sister"], a: 1 },
          { q: "What is the teacher's name?", options: ["Paolo Bianchi", "Mr Rossi", "Luigi"], a: 0 },
          { q: "Who is Mrs Rossi?", options: ["Marco's friend", "Giulia's friend", "Luca's teacher"], a: 2 },
          { q: "How is Sara?", options: ["Very well", "Not well", "She doesn't say"], a: 0 },
          { q: "How is Luca?", options: ["The message doesn't say", "Not well", "Well"], a: 2 },
          { q: "What does Sara say about Giulia?", options: ["She is Marco's friend", "She is Luca's teacher", "She is very nice"], a: 2 }
        ]
      },
      writing: {
        prompt: "Write a short message to a new classmate. Greet them, say your name, ask their name and how they are, and say goodbye.",
        words: [25, 40],
        model: "Ciao! Mi chiamo Tom, piacere! E tu, come ti chiami? Sei l'amico di Marco? Come stai? Io sto molto bene, grazie. Scusa, come si chiama il professore? Grazie e a presto!"
      },
      speaking: {
        prompt: "You meet an older person for the first time at a formal event. Introduce yourself politely.",
        points: ["Greet the person formally", "Say your name", "Say how you are", "Ask their name"],
        model: "Buongiorno! Mi chiamo Emma, piacere. Sto molto bene, grazie. E Lei, come si chiama?"
      },
      roleplay: {
        scenario: "You are at a friend's party in Rome and someone you don't know comes over. Greet them, say your name, ask theirs and ask how they are.",
        role: "a friendly Italian guest of about your age at a party in Rome",
        starter: "Ciao! Io sono Chiara. E tu, come ti chiami?"
      },
      culture: "Ciao is only for people you would call tu; with strangers and in shops say buongiorno (until mid-afternoon) or buonasera (from about 5 pm). If you are unsure how formal to be, salve is a safe, neutral hello."
    },

    /* ------------------------------------------------------------------ 2 */
    {
      id: "a1-02",
      title: "Di dove sei?",
      subtitle: "Countries, nationalities and numbers 0-20",
      goals: ["Say where you are from", "Give your nationality and the languages you speak", "Count from 0 to 20"],
      vocab: [
        ["l'Italia", "Italy", "L'Italia è bella.", "Italy is beautiful."],
        ["italiano", "Italian", "Marco è italiano.", "Marco is Italian."],
        ["inglese", "English", "Emma è inglese.", "Emma is English."],
        ["americano", "American", "Tom è americano.", "Tom is American."],
        ["francese", "French", "Lei è francese?", "Is she French?"],
        ["tedesco", "German", "Karl è tedesco, di Berlino.", "Karl is German, from Berlin."],
        ["spagnolo", "Spanish", "Carmen è spagnola.", "Carmen is Spanish."],
        ["l'Inghilterra", "England", "Emma è di Londra, in Inghilterra.", "Emma is from London, in England."],
        ["gli Stati Uniti", "the United States", "Gli Stati Uniti sono grandi.", "The United States is big."],
        ["la Francia", "France", "Parigi è in Francia.", "Paris is in France."],
        ["il paese", "country", "Di che paese sei?", "What country are you from?"],
        ["la città", "city, town", "Roma è una città molto bella.", "Rome is a very beautiful city."],
        ["la lingua", "language", "L'italiano è una bella lingua.", "Italian is a beautiful language."],
        ["parlare", "to speak", "Parli inglese?", "Do you speak English?"],
        ["di dove sei?", "where are you from? (informal)", "Ciao! Di dove sei?", "Hi! Where are you from?"],
        ["dove", "where", "Dov'è Marco?", "Where is Marco?"],
        ["qui", "here", "Marco non è qui.", "Marco is not here."],
        ["lo studente", "student", "Lo studente è francese.", "The student is French."],
        ["bello", "beautiful", "Firenze è bella.", "Florence is beautiful."],
        ["grande", "big", "Milano è grande.", "Milan is big."],
        ["un po'", "a little", "Parlo un po' di italiano.", "I speak a little Italian."]
      ],
      grammar: [
        {
          h: "Essere: all six forms",
          body: "Here is the complete present tense of **essere** (*to be*). Notice that **sono** means both *I am* and *they are*; the context tells you which.\n\nTo say where you come from, use **essere di** + your city: **Sono di Londra**. The question is **Di dove sei?** (informal) or **Di dov'è?** (formal).",
          table: [
            ["io", "sono", "I am"],
            ["tu", "sei", "you are"],
            ["lui / lei / Lei", "è", "he / she is, you (formal) are"],
            ["noi", "siamo", "we are"],
            ["voi", "siete", "you (plural) are"],
            ["loro", "sono", "they are"]
          ],
          tcols: "sie",
          verb: ["essere"],
          examples: [
            ["Di dove sei? - Sono di Boston.", "Where are you from? - I'm from Boston."],
            ["Siamo inglesi.", "We are English."],
            ["Siete di Roma?", "Are you (all) from Rome?"],
            ["Loro sono di Parigi.", "They are from Paris."]
          ]
        },
        {
          h: "Adjectives agree: -o, -a, -i, -e",
          body: "An Italian adjective changes its ending to match the person or thing it describes. Adjectives ending in **-o** have four forms: **-o** (one male), **-a** (one female), **-i** (several males or a mixed group), **-e** (several females). Adjectives ending in **-e** have only two: **-e** for one person, **-i** for more than one.\n\nNationalities are written with a small letter. The name of a language is the same word as the masculine singular nationality: **Parlo italiano** (*I speak Italian*), **Parli inglese?** (*Do you speak English?*).",
          table: [
            ["italiano", "italiana", "italiani", "italiane"],
            ["americano", "americana", "americani", "americane"],
            ["inglese", "inglese", "inglesi", "inglesi"],
            ["francese", "francese", "francesi", "francesi"]
          ],
          tcols: "iiii",
          examples: [
            ["Marco è italiano e Giulia è italiana.", "Marco is Italian and Giulia is Italian."],
            ["Tom e Kate sono americani.", "Tom and Kate are American."],
            ["Anna e Sara sono italiane.", "Anna and Sara are Italian."],
            ["Emma è inglese.", "Emma is English."]
          ]
        },
        {
          h: "Numbers 0-20",
          body: "Learn the numbers from zero to twenty by heart; everything later is built on them. Watch the spelling of **quattro**, **cinque** and **dieci**, and notice that 11-16 end in **-dici** while 17-19 begin with **dici-**.",
          table: [
            ["0 zero", "1 uno", "2 due"],
            ["3 tre", "4 quattro", "5 cinque"],
            ["6 sei", "7 sette", "8 otto"],
            ["9 nove", "10 dieci", "11 undici"],
            ["12 dodici", "13 tredici", "14 quattordici"],
            ["15 quindici", "16 sedici", "17 diciassette"],
            ["18 diciotto", "19 diciannove", "20 venti"]
          ],
          tcols: "iii",
          examples: [
            ["Tre paesi e tre lingue.", "Three countries and three languages."],
            ["Siamo quindici studenti.", "We are fifteen students."]
          ]
        }
      ],
      phrases: [
        ["Scusa, di dove sei?", "Excuse me, where are you from?"],
        ["Sono di Londra, sono inglese.", "I'm from London, I'm English."],
        ["Siamo americani, di Boston.", "We are American, from Boston."],
        ["Parlo un po' di italiano.", "I speak a little Italian."],
        ["Di dov'è, signora?", "Where are you from, madam?"],
        ["Loro sono francesi, di Parigi.", "They are French, from Paris."],
        ["Roma è una città molto bella.", "Rome is a very beautiful city."],
        ["Anna e Sara sono italiane.", "Anna and Sara are Italian."],
        ["Non sono tedesco, sono inglese.", "I'm not German, I'm English."],
        ["Siete spagnoli? No, siamo italiani.", "Are you Spanish? No, we're Italian."],
        ["Marco è di Milano, in Italia.", "Marco is from Milan, in Italy."],
        ["L'Italia è un paese molto bello.", "Italy is a very beautiful country."],
        ["Gli Stati Uniti sono un paese grande.", "The United States is a big country."],
        ["Dove sono Anna e Sara?", "Where are Anna and Sara?"],
        ["Mi chiamo Emma e sono inglese.", "My name is Emma and I'm English."],
        ["Parlo inglese e un po' di francese.", "I speak English and a little French."]
      ],
      dialogue: {
        title: "Una classe internazionale",
        setting: "Giulia, an Italian student, chats with Tom during a break at the language school.",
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
          { q: "Where is Tom from?", options: ["London", "Madrid", "Boston"], a: 2 },
          { q: "What does Giulia say about Naples?", options: ["It is big and very beautiful", "It is small", "It is in France"], a: 0 },
          { q: "What nationality are Ana and Pablo?", options: ["American", "Spanish", "Italian"], a: 1 },
          { q: "What nationality is Tom?", options: ["English", "Spanish", "American"], a: 2 },
          { q: "Which city is Giulia from?", options: ["Boston", "Madrid", "Naples"], a: 2 },
          { q: "Which languages does Tom say he speaks a little?", options: ["English and Spanish", "Italian and French", "German and English"], a: 1 }
        ]
      },
      drills: [
        { q: "Noi ___ italiani.", a: "siamo", options: ["siete", "siamo", "sono"], en: "We are Italian.", g: 0 },
        { q: "Voi ___ di Roma?", a: "siete", options: ["siete", "siamo", "sei"], en: "Are you (all) from Rome?", g: 0 },
        { q: "Anna e Sara ___ inglesi.", a: "sono", options: ["è", "siete", "sono"], en: "Anna and Sara are English.", g: 0 },
        { q: "Emma è ___.", a: "inglese", options: ["inglesi", "inglese", "inglesa"], en: "Emma is English.", g: 1 },
        { q: "Giulia è ___.", a: "italiana", options: ["italiano", "italiani", "italiana"], en: "Giulia is Italian.", g: 1 },
        { q: "Tom e Bill sono ___.", a: "americani", options: ["americani", "americano", "americane"], en: "Tom and Bill are American.", g: 1 },
        { q: "Sara e Anna sono ___.", a: "italiane", options: ["italiani", "italiane", "italiana"], en: "Sara and Anna are Italian.", g: 1 },
        { q: "Paul e Marie sono ___.", a: "francesi", options: ["francese", "francesa", "francesi"], en: "Paul and Marie are French.", g: 1 },
        { q: "Di ___ sei?", a: "dove", options: ["dove", "come", "qui"], en: "Where are you from?" },
        { q: "Di dove sei? - Sono ___ Milano.", a: "di", options: ["e", "di", "il"], en: "Where are you from? - I'm from Milan.", g: 0 },
        { q: "Tre, quattro, ___, sei.", a: "cinque", options: ["sette", "due", "cinque"], en: "Three, four, five, six.", g: 2 },
        { q: "Roma è una città ___.", a: "bella", options: ["bello", "bella", "belli"], en: "Rome is a beautiful city.", g: 1 },
        { q: "Io ___ di Londra.", a: "sono", options: ["sei", "sono", "siamo"], en: "I am from London.", g: 0 },
        { q: "Tu ___ americano?", a: "sei", options: ["è", "siete", "sei"], en: "Are you American?", g: 0 },
        { q: "Lei ___ francese, di Parigi.", a: "è", options: ["è", "sono", "sei"], en: "She is French, from Paris.", g: 0 },
        { q: "Tom e io ___ studenti.", a: "siamo", options: ["siete", "siamo", "sono"], en: "Tom and I are students.", g: 0 },
        { q: "Carmen è ___.", a: "spagnola", options: ["spagnolo", "spagnoli", "spagnola"], en: "Carmen is Spanish.", g: 1 },
        { q: "Karl è ___.", a: "tedesco", options: ["tedesco", "tedesca", "tedesche"], en: "Karl is German.", g: 1 },
        { q: "Roma e Firenze sono ___.", a: "belle", options: ["belli", "belle", "bella"], en: "Rome and Florence are beautiful.", g: 1 },
        { q: "Milano è una città ___.", a: "grande", options: ["grandi", "granda", "grande"], en: "Milan is a big city.", g: 1 },
        { q: "Sette, otto, ___, dieci.", a: "nove", options: ["nove", "sei", "undici"], en: "Seven, eight, nine, ten.", g: 2 },
        { q: "Diciotto, diciannove, ___.", a: "venti", options: ["dodici", "venti", "diciassette"], en: "Eighteen, nineteen, twenty.", g: 2 },
        { q: "Marco ___ di Napoli.", a: "è", options: ["sono", "siamo", "è"], en: "Marco is from Naples.", g: 0 },
        { q: "Karl e Hans ___ tedeschi.", a: "sono", options: ["siete", "sono", "è"], en: "Karl and Hans are German.", g: 0 },
        { q: "Tu e Paul ___ francesi?", a: "siete", options: ["siamo", "sono", "siete"], en: "Are you and Paul French?", g: 0 },
        { q: "Io e Giulia ___ di Firenze.", a: "siamo", options: ["siete", "siamo", "sono"], en: "Giulia and I are from Florence.", g: 0 },
        { q: "Napoli e Milano sono ___.", a: "grandi", options: ["grando", "grandi", "grande"], en: "Naples and Milan are big.", g: 1 },
        { q: "Carmen e Ana sono ___.", a: "spagnole", options: ["spagnola", "spagnole", "spagnoli"], en: "Carmen and Ana are Spanish.", g: 1 },
        { q: "Siamo ___: dieci italiani e dieci americani.", a: "venti", options: ["venti", "dodici", "dieci"], en: "There are twenty of us: ten Italians and ten Americans.", g: 2 },
        { q: "Undici, dodici, ___, quattordici.", a: "tredici", options: ["tredici", "sedici", "tre"], en: "Eleven, twelve, thirteen, fourteen.", g: 2 },
        { q: "Due, quattro, sei, ___.", a: "otto", options: ["otto", "sette", "nove"], en: "Two, four, six, eight.", g: 2 },
        { q: "Parlo ___ lingue: italiano, inglese e francese.", a: "tre", options: ["tre", "due", "quattro"], en: "I speak three languages: Italian, English and French.", g: 2 },
        { q: "Gli studenti sono ___.", a: "undici", options: ["uno", "dodici", "undici"], en: "There are eleven students.", g: 2 },
        { q: "Siamo ___ amici.", a: "sei", options: ["sedici", "sei", "sette"], en: "We are six friends.", g: 2 },
        { q: "Dieci, nove, otto, ___.", a: "sette", options: ["sette", "sei", "diciassette"], en: "Ten, nine, eight, seven.", g: 2 },
        { q: "___, quindici, sedici.", a: "Quattordici", options: ["Dodici", "Quattro", "Quattordici"], en: "Fourteen, fifteen, sixteen.", g: 2 },
        { q: "Milano e Roma sono ___ città.", a: "due", options: ["due", "dodici", "dieci"], en: "Milan and Rome are two cities.", g: 2 }
      ],
      reading: {
        title: "Il profilo di Pablo",
        text: "Ciao a tutti!\n\nMi chiamo Pablo e sono spagnolo, di Madrid. Madrid è una città molto grande e molto bella. Parlo spagnolo, inglese e un po' di italiano.\n\nAna e io siamo qui a Bologna. Ana è spagnola, di Madrid. Siamo studenti.\n\nQui siamo dodici studenti di quattro paesi. Tom è americano, di Boston. Emma e Kate sono inglesi, di Londra. Marie è francese, di Parigi.\n\nE voi, di dove siete? Siete italiani?\n\nA presto!\nPablo",
        en: "Hi everyone!\n\nMy name is Pablo and I'm Spanish, from Madrid. Madrid is a very big and very beautiful city. I speak Spanish, English and a little Italian.\n\nAna and I are here in Bologna. Ana is Spanish, from Madrid. We are students.\n\nHere we are twelve students from four countries. Tom is American, from Boston. Emma and Kate are English, from London. Marie is French, from Paris.\n\nAnd you, where are you from? Are you Italian?\n\nSee you soon!\nPablo",
        questions: [
          { q: "Where is Pablo from?", options: ["Bologna", "Paris", "Madrid"], a: 2 },
          { q: "Which languages does Pablo speak?", options: ["Spanish, English and a little Italian", "Spanish and French", "Only Spanish"], a: 0 },
          { q: "How many students are there?", options: ["Four", "Twelve", "Twenty"], a: 1 },
          { q: "Who is from London?", options: ["Tom", "Marie", "Emma and Kate"], a: 2 },
          { q: "Where are Pablo and Ana now?", options: ["In Madrid", "In Boston", "In Bologna"], a: 2 },
          { q: "How many countries are the students from?", options: ["Twelve", "Two", "Four"], a: 2 }
        ]
      },
      writing: {
        prompt: "Write a short profile for your language school's online forum. Say your name, your city and nationality, and which languages you speak, and ask the reader one question.",
        words: [25, 40],
        model: "Ciao! Mi chiamo Emma e sono inglese, di Londra. Londra è una città molto grande. Parlo inglese e un po' di italiano. Qui a Bologna siamo quindici studenti. E tu, di dove sei?"
      },
      speaking: {
        prompt: "Introduce yourself to your new Italian class.",
        points: ["Your name", "Your nationality and city", "What your city is like", "The languages you speak"],
        model: "Mi chiamo Tom e sono americano. Sono di Boston, una città grande e bella. Parlo inglese e un po' di italiano. Non parlo francese."
      },
      roleplay: {
        scenario: "It is your first day at an Italian school in Florence. Tell a classmate where you are from, your nationality and which languages you speak, and ask the same questions back.",
        role: "a curious Italian classmate from Florence",
        starter: "Ciao! Io sono Francesca, sono di Firenze. E tu, di dove sei?"
      },
      culture: "Italians feel strongly attached to their home town or region, so the natural answer to Di dove sei? is a city (Sono di Napoli), not just a country. Remember that nationalities and languages take a small letter in Italian: italiano, inglese."
    },

    /* ------------------------------------------------------------------ 3 */
    {
      id: "a1-03",
      title: "Al bar",
      subtitle: "Ordering coffee and snacks",
      goals: ["Order something to drink and eat", "Ask how much something costs", "Understand prices and numbers up to 100"],
      vocab: [
        ["il bar", "café, bar", "Dov'è il bar?", "Where is the café?"],
        ["il caffè", "coffee (espresso)", "Un caffè, per favore.", "A coffee, please."],
        ["il cappuccino", "cappuccino", "Vorrei un cappuccino.", "I would like a cappuccino."],
        ["il tè", "tea", "Un tè, per favore.", "A tea, please."],
        ["il latte", "milk", "Vorrei un caffè con un po' di latte.", "I'd like a coffee with a little milk."],
        ["l'acqua", "water", "Un'acqua naturale, per favore.", "A still water, please."],
        ["il succo", "juice", "Vorrei un succo d'arancia.", "I'd like an orange juice."],
        ["la birra", "beer", "Due birre, per favore.", "Two beers, please."],
        ["il bicchiere", "glass", "Un bicchiere d'acqua, per favore.", "A glass of water, please."],
        ["il cornetto", "croissant", "Un cornetto e un caffè, per favore.", "A croissant and a coffee, please."],
        ["il panino", "sandwich, filled roll", "Vorrei un panino.", "I'd like a sandwich."],
        ["lo zucchero", "sugar", "Lo zucchero è qui.", "The sugar is here."],
        ["buono", "good, tasty", "Il caffè è buono.", "The coffee is good."],
        ["vorrei", "I would like", "Vorrei un tè.", "I would like a tea."],
        ["quanto costa?", "how much does it cost?", "Quanto costa un panino?", "How much does a sandwich cost?"],
        ["l'euro", "euro", "Un caffè costa un euro.", "A coffee costs one euro."],
        ["il conto", "bill, check", "Il conto, per favore.", "The bill, please."],
        ["ecco", "here is, here you are", "Ecco il caffè.", "Here is the coffee."],
        ["con", "with", "Un tè con zucchero, per favore.", "A tea with sugar, please."],
        ["senza", "without", "Un caffè senza zucchero.", "A coffee without sugar."]
      ],
      grammar: [
        {
          h: "Nouns: masculine or feminine, singular or plural",
          body: "Every Italian noun is either masculine or feminine. The last letter usually tells you which: nouns in **-o** are normally masculine, nouns in **-a** normally feminine, and nouns in **-e** can be either, so learn them with their article. The words **il, lo, la, l'** in the vocabulary lists all mean *the*; they show you the gender, and Unit 6 explains them fully.\n\nTo make the plural, change the final vowel: **-o** becomes **-i**, **-a** becomes **-e**, **-e** becomes **-i**. Nouns that end in an accented vowel or a consonant do not change: **un caffè, due caffè**; **un bar, due bar**.",
          table: [
            ["panino (m.)", "panini", "sandwich / sandwiches"],
            ["birra (f.)", "birre", "beer / beers"],
            ["bicchiere (m.)", "bicchieri", "glass / glasses"],
            ["caffè (m.)", "caffè", "coffee / coffees"],
            ["bar (m.)", "bar", "café / cafés"]
          ],
          tcols: "iie",
          pairs: "plural",
          examples: [
            ["Due cappuccini, per favore.", "Two cappuccinos, please."],
            ["Tre birre e due panini.", "Three beers and two sandwiches."],
            ["Due caffè, grazie.", "Two coffees, thanks."]
          ]
        },
        {
          h: "A / an: un, uno, una, un'",
          body: "The word for *a* or *an* depends on the gender and the first letters of the noun that follows. Use **un** with most masculine nouns and **una** with most feminine nouns. **Uno** is used with masculine nouns that begin with **s + consonant** or **z**, and **un'** with feminine nouns that begin with a vowel.",
          table: [
            ["un", "masculine", "un caffè, un amico"],
            ["uno", "masculine before s + consonant, z", "uno studente, uno zucchero"],
            ["una", "feminine before a consonant", "una birra, una signora"],
            ["un'", "feminine before a vowel", "un'acqua, un'amica"]
          ],
          tcols: "iei",
          examples: [
            ["Vorrei un panino e una birra.", "I'd like a sandwich and a beer."],
            ["Un'acqua naturale, per favore.", "A still water, please."],
            ["Luca è uno studente.", "Luca is a student."]
          ]
        },
        {
          h: "Numbers to 100, prices and ordering",
          body: "After **venti** (20) the tens are below. Add the units directly: **ventidue** (22), **trentacinque** (35). The tens drop their final vowel before **uno** and **otto**: **ventuno** (21), **ventotto** (28). A final **-tré** takes an accent: **ventitré** (23).\n\nThe word **euro** never changes in the plural: **due euro**. Prices are said as **due euro e cinquanta** (2,50). To order politely use **vorrei** + what you want. To ask a price say **Quanto costa?**; to ask for the total say **Quant'è?** The barista may ask **Altro?** (*Anything else?*).",
          table: [
            ["20 venti", "30 trenta", "40 quaranta"],
            ["50 cinquanta", "60 sessanta", "70 settanta"],
            ["80 ottanta", "90 novanta", "100 cento"],
            ["21 ventuno", "23 ventitré", "28 ventotto"]
          ],
          tcols: "iii",
          examples: [
            ["Quanto costa un cappuccino?", "How much does a cappuccino cost?"],
            ["Costa un euro e cinquanta.", "It costs one euro fifty."],
            ["Quant'è? - Sono quattro euro e venti.", "How much is it? - That's four euros twenty."]
          ]
        }
      ],
      phrases: [
        ["Vorrei un caffè, per favore.", "I'd like a coffee, please."],
        ["Un cappuccino e un cornetto, grazie.", "A cappuccino and a croissant, thanks."],
        ["Quanto costa un panino?", "How much does a sandwich cost?"],
        ["Costa tre euro e cinquanta.", "It costs three euros fifty."],
        ["Due birre e un'acqua, per favore.", "Two beers and a water, please."],
        ["Il conto, per favore.", "The bill, please."],
        ["Vorrei un tè senza zucchero.", "I'd like a tea without sugar."],
        ["Ecco il cappuccino, signora.", "Here is the cappuccino, madam."],
        ["Un bicchiere d'acqua, per favore.", "A glass of water, please."],
        ["Il caffè è molto buono.", "The coffee is very good."],
        ["Un succo d'arancia e un cornetto, grazie.", "An orange juice and a croissant, thanks."],
        ["Quanto costa un bicchiere di latte?", "How much does a glass of milk cost?"],
        ["Ecco il conto, signore.", "Here is the bill, sir."],
        ["Un cappuccino senza zucchero, per favore.", "A cappuccino without sugar, please."],
        ["Ecco due cornetti e un tè.", "Here are two croissants and a tea."],
        ["Sono cinque euro e ottanta, signora.", "That's five euros eighty, madam."]
      ],
      dialogue: {
        title: "Un cappuccino, per favore",
        setting: "Emma orders breakfast at the counter of a café in Bologna.",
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
          { q: "What does Emma order to drink first?", options: ["A cappuccino", "A tea", "An orange juice"], a: 0 },
          { q: "How much does the croissant cost?", options: ["1,00 euro", "1,50 euro", "1,20 euro"], a: 2 },
          { q: "How much does Emma pay in total?", options: ["4,70 euro", "3,70 euro", "3,20 euro"], a: 1 },
          { q: "What does Emma order to eat?", options: ["A sandwich", "A croissant", "A cake"], a: 1 },
          { q: "What does the barista ask after Emma orders the cappuccino?", options: ["Where she is from", "Whether she wants anything else", "Whether she wants sugar"], a: 1 },
          { q: "What does Emma ask for after the croissant?", options: ["A glass of milk", "A glass of water", "A coffee"], a: 1 }
        ]
      },
      drills: [
        { q: "Vorrei ___ caffè.", a: "un", options: ["una", "un", "uno"], en: "I'd like a coffee.", g: 1 },
        { q: "Vorrei ___ birra.", a: "una", options: ["una", "un", "un'"], en: "I'd like a beer.", g: 1 },
        { q: "___ acqua, per favore.", a: "Un'", options: ["Un", "Uno", "Un'"], en: "A water, please.", g: 1 },
        { q: "Vorrei ___ succo d'arancia.", a: "un", options: ["uno", "un", "una"], en: "I'd like an orange juice.", g: 1 },
        { q: "Luca è ___ studente.", a: "uno", options: ["uno", "un", "una"], en: "Luca is a student.", g: 1 },
        { q: "Sara è ___ amica.", a: "un'", options: ["un", "uno", "un'"], en: "Sara is a friend.", g: 1 },
        { q: "Due ___, per favore.", a: "panini", options: ["panino", "panini", "panine"], en: "Two sandwiches, please.", g: 0 },
        { q: "Tre ___, per favore.", a: "birre", options: ["birre", "birra", "birri"], en: "Three beers, please.", g: 0 },
        { q: "Due ___, per favore.", a: "caffè", options: ["caffi", "caffei", "caffè"], en: "Two coffees, please.", g: 0 },
        { q: "Quanto ___ un cappuccino?", a: "costa", options: ["costi", "costa", "sono"], en: "How much does a cappuccino cost?", g: 2 },
        { q: "Trenta, quaranta, ___, sessanta.", a: "cinquanta", options: ["cinquanta", "settanta", "quindici"], en: "Thirty, forty, fifty, sixty.", g: 2 },
        { q: "Due ___ d'acqua, per favore.", a: "bicchieri", options: ["bicchiere", "bicchiera", "bicchieri"], en: "Two glasses of water, please.", g: 0 },
        { q: "Vorrei ___ cornetto.", a: "un", options: ["un", "uno", "una"], en: "I'd like a croissant.", g: 1 },
        { q: "___ tè con zucchero, per favore.", a: "Un", options: ["Una", "Un", "Un'"], en: "A tea with sugar, please.", g: 1 },
        { q: "Vorrei ___ bicchiere d'acqua.", a: "un", options: ["uno", "un'", "un"], en: "I'd like a glass of water.", g: 1 },
        { q: "Tom è ___ amico di Giulia.", a: "un", options: ["un'", "un", "uno"], en: "Tom is a friend of Giulia's.", g: 1 },
        { q: "Due ___ e un tè, per favore.", a: "cappuccini", options: ["cappuccino", "cappuccini", "cappuccine"], en: "Two cappuccinos and a tea, please.", g: 0 },
        { q: "Tre ___, per favore.", a: "cornetti", options: ["cornetti", "cornetto", "cornette"], en: "Three croissants, please.", g: 0 },
        { q: "Il panino costa quattro ___.", a: "euro", options: ["euri", "eure", "euro"], en: "The sandwich costs four euros.", g: 2 },
        { q: "Venti, ventuno, ___, ventitré.", a: "ventidue", options: ["ventotto", "ventidue", "trentadue"], en: "Twenty, twenty-one, twenty-two, twenty-three.", g: 2 },
        { q: "Ottanta, novanta, ___.", a: "cento", options: ["cento", "sessanta", "venti"], en: "Eighty, ninety, a hundred.", g: 2 },
        { q: "___ un caffè, per favore.", a: "Vorrei", options: ["Costa", "Ecco", "Vorrei"], en: "I'd like a coffee, please." },
        { q: "Vorrei due ___ con zucchero.", a: "tè", options: ["tei", "tee", "tè"], en: "I'd like two teas with sugar.", g: 0 },
        { q: "Il Bar Roma e il Bar Sole sono due ___ molto belli.", a: "bar", options: ["barri", "bari", "bar"], en: "Bar Roma and Bar Sole are two very nice cafés.", g: 0 },
        { q: "La ___ Rossi è italiana.", a: "signora", options: ["signora", "signori", "signore"], en: "Mrs Rossi is Italian.", g: 0 },
        { q: "Luca e Marco sono ___.", a: "studenti", options: ["studenta", "studente", "studenti"], en: "Luca and Marco are students.", g: 0 },
        { q: "Un ___ e due cornetti, per favore.", a: "cappuccino", options: ["cappuccino", "cappuccini", "cappuccina"], en: "A cappuccino and two croissants, please.", g: 0 },
        { q: "L'italiano e il francese sono due ___ molto belle.", a: "lingue", options: ["lingui", "lingua", "lingue"], en: "Italian and French are two very beautiful languages.", g: 0 },
        { q: "Il francese è ___ lingua molto bella.", a: "una", options: ["un'", "una", "un"], en: "French is a very beautiful language.", g: 1 },
        { q: "Vorrei ___ acqua e un cornetto.", a: "un'", options: ["un", "uno", "un'"], en: "I'd like a water and a croissant.", g: 1 },
        { q: "Dieci, venti, ___, quaranta.", a: "trenta", options: ["tredici", "trenta", "tre"], en: "Ten, twenty, thirty, forty.", g: 2 },
        { q: "Venticinque, ventisei, ventisette, ___.", a: "ventotto", options: ["trentotto", "ventiotto", "ventotto"], en: "Twenty-five, twenty-six, twenty-seven, twenty-eight.", g: 2 },
        { q: "Un panino e un succo d'arancia: sono sei euro e ___.", a: "sessanta", options: ["sessanta", "sei", "sedici"], en: "A sandwich and an orange juice: that's six euros sixty.", g: 2 },
        { q: "___ costa un tè?", a: "Quanto", options: ["Quanti", "Quanta", "Quanto"], en: "How much does a tea cost?", g: 2 },
        { q: "Un tè costa due euro e ___.", a: "ottanta", options: ["otto", "ottanta", "diciotto"], en: "A tea costs two euros eighty.", g: 2 },
        { q: "Ecco il conto: ___ euro.", a: "ventuno", options: ["ventiuno", "ventuno", "trentuno"], en: "Here is the bill: twenty-one euros.", g: 2 },
        { q: "Sono ___ euro, signora.", a: "trentatré", options: ["tredici", "trentatré", "trentetré"], en: "That's thirty-three euros, madam.", g: 2 }
      ],
      reading: {
        title: "Il Bar Roma",
        text: "Il Bar Roma è un bar molto buono, qui a Bologna. Un caffè costa un euro e dieci e un cappuccino costa un euro e cinquanta. Il cappuccino è molto buono! Un tè costa due euro.\n\nUn cornetto costa un euro e venti. Un panino costa quattro euro, e un panino con una birra costa sette euro.\n\nSono qui con un'amica. Vorrei un tè senza zucchero e due cornetti. Quant'è? Sono quattro euro e quaranta. Grazie e arrivederci!",
        en: "Bar Roma is a very good café, here in Bologna. A coffee costs one euro ten and a cappuccino costs one euro fifty. The cappuccino is very good! A tea costs two euros.\n\nA croissant costs one euro twenty. A sandwich costs four euros, and a sandwich with a beer costs seven euros.\n\nI'm here with a friend. I'd like a tea without sugar and two croissants. How much is it? It's four euros forty. Thank you and goodbye!",
        questions: [
          { q: "How much does a cappuccino cost?", options: ["1,10 euro", "1,50 euro", "2 euro"], a: 1 },
          { q: "What costs four euros?", options: ["A sandwich", "A sandwich with a beer", "Two croissants"], a: 0 },
          { q: "Who is the writer with?", options: ["Nobody", "A student", "A friend"], a: 2 },
          { q: "How much is the writer's order in total?", options: ["4,00 euro", "4,40 euro", "7,00 euro"], a: 1 },
          { q: "In which city is the Bar Roma?", options: ["Rome", "Florence", "Bologna"], a: 2 },
          { q: "How much does a coffee cost at the Bar Roma?", options: ["2 euro", "1,10 euro", "1,20 euro"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write a short message to a friend from a café in Italy. Say where you are, what is good there and how much two or three things cost.",
        words: [25, 40],
        model: "Ciao Anna! Sono in un bar a Roma. Il caffè è molto buono e costa un euro. Un cornetto costa un euro e venti. Un panino con un bicchiere d'acqua costa cinque euro. A presto!"
      },
      speaking: {
        prompt: "You are at the counter of an Italian café. Order for yourself and a friend.",
        points: ["Greet the barista", "Order two drinks", "Ask the price of something to eat", "Ask for the bill"],
        model: "Buongiorno! Vorrei un cappuccino e un tè senza zucchero, per favore. Quanto costa un cornetto? Bene, due cornetti e il conto, grazie."
      },
      roleplay: {
        scenario: "You walk into a café in Rome in the morning. Order a drink and something to eat, ask how much it costs and pay.",
        role: "a friendly barista in a busy café in Rome",
        starter: "Buongiorno! Prego?"
      },
      culture: "Un caffè in Italy is always an espresso, usually drunk standing at the counter, where it is cheaper than at a table. Cappuccino is a breakfast drink: Italians rarely order one after about 11 am, and never after a meal."
    },

    /* ------------------------------------------------------------------ 4 */
    {
      id: "a1-04",
      title: "La famiglia",
      subtitle: "Family, age and possessives",
      goals: ["Talk about the people in your family", "Say how old someone is", "Say my, your, his and her"],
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
        ["avere", "to have", "Hai fratelli?", "Do you have any brothers?"],
        ["l'anno", "year", "Ho trentadue anni.", "I am thirty-two years old."],
        ["sposato", "married", "Mio fratello è sposato.", "My brother is married."],
        ["il cane", "dog", "Abbiamo un cane.", "We have a dog."],
        ["il gatto", "cat", "Ho due gatti.", "I have two cats."]
      ],
      grammar: [
        {
          h: "Avere (to have)",
          body: "**Avere** is the second essential verb. It is irregular, so learn all six forms. The letter **h** is never pronounced in Italian: **ho** sounds like *o* and **hanno** like *anno*.",
          table: [
            ["io", "ho", "I have"],
            ["tu", "hai", "you have"],
            ["lui / lei / Lei", "ha", "he / she has, you (formal) have"],
            ["noi", "abbiamo", "we have"],
            ["voi", "avete", "you (plural) have"],
            ["loro", "hanno", "they have"]
          ],
          tcols: "sie",
          verb: ["avere"],
          examples: [
            ["Ho una sorella.", "I have a sister."],
            ["Hai un cane?", "Do you have a dog?"],
            ["Non abbiamo figli.", "We don't have children."],
            ["I miei nonni hanno due gatti.", "My grandparents have two cats."]
          ]
        },
        {
          h: "Age: ho 30 anni",
          body: "In Italian you *have* years, you are not years old. Use **avere** + number + **anni**: **Ho trentadue anni**. Never use *essere* for age. The question is **Quanti anni hai?** (informal) or **Quanti anni ha?** (formal, or about another person).\n\nIn speech, numbers ending in a vowel are often shortened before **anni**: **vent'anni**, **trent'anni**.",
          examples: [
            ["Quanti anni hai?", "How old are you?"],
            ["Ho ventisei anni.", "I'm twenty-six."],
            ["Mia figlia ha tre anni.", "My daughter is three."]
          ]
        },
        {
          h: "My, your, his, her: possessives",
          body: "Possessives agree with the *thing owned*, not with the owner: **mio** for a masculine noun, **mia** for a feminine one. So **suo fratello** can mean *his brother* or *her brother*. Normally a possessive is used together with *the*: **il mio cane**, **la mia famiglia**, **i miei genitori**.\n\nThere is one important exception: with a *single* family member, drop the article: **mio padre**, **mia sorella**, **tuo zio**. In the plural the article comes back: **i miei fratelli**, **le mie sorelle**. (**Loro** always keeps it: **il loro padre**.)",
          table: [
            ["il mio / la mia", "i miei / le mie", "my"],
            ["il tuo / la tua", "i tuoi / le tue", "your"],
            ["il suo / la sua", "i suoi / le sue", "his / her"],
            ["il nostro / la nostra", "i nostri / le nostre", "our"],
            ["il vostro / la vostra", "i vostri / le vostre", "your (plural)"],
            ["il loro / la loro", "i loro / le loro", "their"]
          ],
          tcols: "iie",
          examples: [
            ["Mio padre si chiama Paolo.", "My father's name is Paolo."],
            ["La mia famiglia è di Napoli.", "My family is from Naples."],
            ["I tuoi genitori sono italiani?", "Are your parents Italian?"],
            ["Sua sorella ha vent'anni.", "His / her sister is twenty."]
          ]
        }
      ],
      phrases: [
        ["Ho un fratello e due sorelle.", "I have one brother and two sisters."],
        ["Quanti anni hai?", "How old are you?"],
        ["Ho trentadue anni.", "I am thirty-two years old."],
        ["Mio padre si chiama Paolo.", "My father's name is Paolo."],
        ["La mia famiglia è di Napoli.", "My family is from Naples."],
        ["Hai fratelli o sorelle?", "Do you have brothers or sisters?"],
        ["I miei genitori sono italiani.", "My parents are Italian."],
        ["Mia sorella ha un cane.", "My sister has a dog."],
        ["Abbiamo due figli.", "We have two children."],
        ["Mio fratello è sposato.", "My brother is married."],
        ["Mia nonna ha due gatti e un cane.", "My grandmother has two cats and a dog."],
        ["Mio zio è sposato e ha tre figli.", "My uncle is married and has three children."],
        ["Hai un cane o un gatto?", "Do you have a dog or a cat?"],
        ["Le mie sorelle hanno dieci e dodici anni.", "My sisters are ten and twelve."],
        ["Mia madre è francese e mio padre è tedesco.", "My mother is French and my father is German."],
        ["Mio marito ha quarantadue anni.", "My husband is forty-two."]
      ],
      dialogue: {
        title: "Hai fratelli o sorelle?",
        setting: "Giulia and Tom are having a coffee and talking about their families.",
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
          { q: "How old is Tom's sister?", options: ["Sixteen", "Twenty-six", "Thirty-six"], a: 1 },
          { q: "What nationality is Tom's mother?", options: ["English", "American", "Italian"], a: 0 },
          { q: "What pets does Giulia's family have?", options: ["A dog", "Two dogs", "Three cats"], a: 2 },
          { q: "What is the name of Tom's sister?", options: ["Kate", "Anna", "Giulia"], a: 0 },
          { q: "What does Tom say about his sister?", options: ["She is married and has a son", "She has two daughters", "She has no children"], a: 0 },
          { q: "What nationality is Tom's father?", options: ["American", "English", "Italian"], a: 0 }
        ]
      },
      drills: [
        { q: "Io ___ due fratelli.", a: "ho", options: ["ha", "ho", "hai"], en: "I have two brothers.", g: 0 },
        { q: "Tu ___ una sorella?", a: "hai", options: ["hai", "ho", "ha"], en: "Do you have a sister?", g: 0 },
        { q: "Mia madre ___ cinquantadue anni.", a: "ha", options: ["è", "hai", "ha"], en: "My mother is fifty-two.", g: 1 },
        { q: "Noi ___ un cane.", a: "abbiamo", options: ["avete", "abbiamo", "hanno"], en: "We have a dog.", g: 0 },
        { q: "Voi ___ figli?", a: "avete", options: ["avete", "abbiamo", "hanno"], en: "Do you (plural) have children?", g: 0 },
        { q: "I miei nonni ___ due gatti.", a: "hanno", options: ["ha", "avete", "hanno"], en: "My grandparents have two cats.", g: 0 },
        { q: "Ciao, Marco! Quanti anni ___?", a: "hai", options: ["sei", "hai", "avete"], en: "Hi, Marco! How old are you?", g: 1 },
        { q: "___ padre è italiano.", a: "Mio", options: ["Il mio", "Mia", "Mio"], en: "My father is Italian.", g: 2 },
        { q: "___ famiglia è grande.", a: "La mia", options: ["Mia", "La mia", "Il mio"], en: "My family is big.", g: 2 },
        { q: "___ sorella si chiama Anna.", a: "Mia", options: ["Mia", "La mia", "Mio"], en: "My sister's name is Anna.", g: 2 },
        { q: "___ genitori sono di Roma.", a: "I miei", options: ["Miei", "Le mie", "I miei"], en: "My parents are from Rome.", g: 2 },
        { q: "Ho trentadue ___.", a: "anni", options: ["anno", "anni", "anne"], en: "I am thirty-two years old.", g: 1 },
        { q: "Mio fratello ___ un cane.", a: "ha", options: ["ho", "ha", "hai"], en: "My brother has a dog.", g: 0 },
        { q: "Quanti anni ___ tua sorella?", a: "ha", options: ["ha", "hai", "è"], en: "How old is your sister?", g: 1 },
        { q: "Tom e Kate ___ un gatto.", a: "hanno", options: ["abbiamo", "ha", "hanno"], en: "Tom and Kate have a cat.", g: 0 },
        { q: "Io non ___ fratelli.", a: "ho", options: ["sono", "ho", "ha"], en: "I don't have any brothers.", g: 0 },
        { q: "___ madre è inglese.", a: "Mia", options: ["La mia", "Mio", "Mia"], en: "My mother is English.", g: 2 },
        { q: "___ cane si chiama Leo.", a: "Il mio", options: ["Il mio", "Mio", "La mia"], en: "My dog's name is Leo.", g: 2 },
        { q: "___ sorelle sono sposate.", a: "Le mie", options: ["Mie", "Le mie", "I miei"], en: "My sisters are married.", g: 2 },
        { q: "Come si chiama ___ fratello, Tom?", a: "tuo", options: ["tua", "il tuo", "tuo"], en: "What's your brother's name, Tom?", g: 2 },
        { q: "Marco ha una sorella. ___ sorella si chiama Sara.", a: "Sua", options: ["Sua", "Suo", "La sua"], en: "Marco has a sister. His sister's name is Sara.", g: 2 },
        { q: "Abbiamo due figli. ___ figli hanno sei e otto anni.", a: "I nostri", options: ["Nostri", "I nostri", "Le nostre"], en: "We have two children. Our children are six and eight.", g: 2 },
        { q: "La nonna di Marco ___ due cani.", a: "ha", options: ["ho", "ha", "hanno"], en: "Marco's grandmother has two dogs.", g: 0 },
        { q: "Tu e Anna ___ un cane?", a: "avete", options: ["abbiamo", "hai", "avete"], en: "Do you and Anna have a dog?", g: 0 },
        { q: "I miei genitori non ___ un cane.", a: "hanno", options: ["abbiamo", "ha", "hanno"], en: "My parents don't have a dog.", g: 0 },
        { q: "Io e mio fratello ___ due gatti.", a: "abbiamo", options: ["hanno", "avete", "abbiamo"], en: "My brother and I have two cats.", g: 0 },
        { q: "Mio nonno ___ settantotto anni.", a: "ha", options: ["è", "hanno", "ha"], en: "My grandfather is seventy-eight.", g: 1 },
        { q: "Quanti anni ___ i tuoi genitori?", a: "hanno", options: ["avete", "hanno", "ha"], en: "How old are your parents?", g: 1 },
        { q: "Io e mia sorella ___ quindici anni.", a: "abbiamo", options: ["hanno", "abbiamo", "siamo"], en: "My sister and I are fifteen.", g: 1 },
        { q: "Quanti anni ___, ragazzi?", a: "avete", options: ["avete", "hai", "siete"], en: "How old are you (plural), boys?", g: 1 },
        { q: "___ anni ha tuo fratello?", a: "Quanti", options: ["Quanti", "Quante", "Quanto"], en: "How old is your brother?", g: 1 },
        { q: "Ciao, sono Sara e ___ nove anni.", a: "ho", options: ["sono", "ho", "ha"], en: "Hi, I'm Sara and I'm nine.", g: 1 },
        { q: "Voi ___ sedici anni?", a: "avete", options: ["siete", "avete", "hanno"], en: "Are you (plural) sixteen?", g: 1 },
        { q: "Mio figlio ha un ___.", a: "anno", options: ["anne", "anno", "anni"], en: "My son is one year old.", g: 1 },
        { q: "Anna e Paolo hanno un figlio. ___ figlio ha due anni.", a: "Il loro", options: ["Suo", "Loro", "Il loro"], en: "Anna and Paolo have a son. Their son is two.", g: 2 },
        { q: "Marco e Sara, come si chiama ___ cane?", a: "il vostro", options: ["il vostro", "vostro", "la vostra"], en: "Marco and Sara, what is your (plural) dog called?", g: 2 }
      ],
      reading: {
        title: "La famiglia di Giulia",
        text: "Ciao! Mi chiamo Giulia e ho ventotto anni. La mia famiglia è grande.\n\nMio padre si chiama Paolo e ha sessantadue anni. Mia madre si chiama Anna e ha cinquantanove anni. I miei genitori sono di Napoli.\n\nHo due fratelli e una sorella. Mio fratello Luca è sposato e ha due figli. Mia sorella Sara ha ventidue anni. Mia nonna ha novantadue anni.\n\nNon abbiamo un cane, ma abbiamo tre gatti!",
        en: "Hi! My name is Giulia and I'm twenty-eight. My family is big.\n\nMy father's name is Paolo and he is sixty-two. My mother's name is Anna and she is fifty-nine. My parents are from Naples.\n\nI have two brothers and a sister. My brother Luca is married and has two children. My sister Sara is twenty-two. My grandmother is ninety-two.\n\nWe don't have a dog, but we have three cats!",
        questions: [
          { q: "How old is Giulia?", options: ["Twenty-eight", "Twenty-two", "Eighteen"], a: 0 },
          { q: "Where are her parents from?", options: ["Rome", "Bologna", "Naples"], a: 2 },
          { q: "Who is married with two children?", options: ["Her sister Sara", "Her brother Luca", "Giulia"], a: 1 },
          { q: "What pets does the family have?", options: ["A dog", "A dog and a cat", "Three cats"], a: 2 },
          { q: "What is Giulia's father's name?", options: ["Luca", "Paolo", "Marco"], a: 1 },
          { q: "How old is Giulia's mother?", options: ["Twenty-two", "Fifty-nine", "Sixty-two"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write a short email to an Italian pen friend about your family. Say who is in your family, give one or two names and an age, and ask a question.",
        words: [30, 45],
        model: "Ciao Marco! Ho una famiglia grande. Mio padre si chiama John e mia madre si chiama Mary. Ho un fratello e due sorelle. Mio fratello ha trentadue anni ed è sposato. Abbiamo un cane. E tu, hai fratelli?"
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
      culture: "Beware of a classic false friend: i parenti means relatives in general, not parents. Your parents are i genitori. In everyday speech Italians say mamma and papà far more often than madre and padre."
    },

    /* ------------------------------------------------------------------ 5 */
    {
      id: "a1-05",
      title: "La mia giornata",
      subtitle: "Daily routine and telling the time",
      goals: ["Describe a typical day", "Use regular -are verbs in the present", "Ask and tell the time", "Say when you do things"],
      vocab: [
        ["lavorare", "to work", "Lavoro in un bar.", "I work in a café."],
        ["studiare", "to study", "Studio italiano la sera.", "I study Italian in the evening."],
        ["abitare", "to live (reside)", "Abito a Londra.", "I live in London."],
        ["mangiare", "to eat", "Mangiamo a casa.", "We eat at home."],
        ["pranzare", "to have lunch", "Pranzo all'una.", "I have lunch at one."],
        ["cenare", "to have dinner", "Ceniamo alle otto.", "We have dinner at eight."],
        ["fare colazione", "to have breakfast", "Faccio colazione alle sette.", "I have breakfast at seven."],
        ["tornare", "to return, to go back", "Torno a casa alle sei.", "I go back home at six."],
        ["guardare", "to watch", "La sera guardo la TV.", "In the evening I watch TV."],
        ["cominciare", "to begin, to start", "Comincio alle nove.", "I start at nine."],
        ["il lavoro", "work, job", "Il lavoro comincia alle nove.", "Work starts at nine."],
        ["l'ufficio", "office", "Lavoro in un ufficio.", "I work in an office."],
        ["la casa", "home, house", "Sono a casa.", "I'm at home."],
        ["la mattina", "morning", "La mattina lavoro.", "In the morning I work."],
        ["il pomeriggio", "afternoon", "Il pomeriggio studio.", "In the afternoon I study."],
        ["la sera", "evening", "La sera ceniamo a casa.", "In the evening we have dinner at home."],
        ["l'ora", "hour; time", "Che ora è?", "What time is it?"],
        ["oggi", "today", "Oggi non lavoro.", "I'm not working today."],
        ["domani", "tomorrow", "Domani torno a Roma.", "Tomorrow I'm going back to Rome."],
        ["presto", "early", "La mattina comincio presto.", "In the morning I start early."],
        ["tardi", "late", "Torno a casa tardi.", "I get home late."],
        ["poi", "then, afterwards", "Ceno e poi guardo la TV.", "I have dinner and then I watch TV."]
      ],
      grammar: [
        {
          h: "Regular verbs in -are",
          body: "Most Italian verbs end in **-are** in the dictionary form (the infinitive). To say who does the action, remove **-are** and add the six endings **-o, -i, -a, -iamo, -ate, -ano**. One present tense covers both *I work* and *I am working*, and it is often used for the near future too: **Domani lavoro** (*I'm working tomorrow*).\n\nSpelling note: verbs whose stem ends in **-i**, like **studiare**, **mangiare** and **cominciare**, do not double the **i**: **tu studi**, **noi mangiamo**. The phrase **fare colazione** uses the irregular verb *fare* (Unit 8); for now just learn **faccio colazione**, *I have breakfast*.",
          table: [
            ["io", "lavoro", "I work"],
            ["tu", "lavori", "you work"],
            ["lui / lei / Lei", "lavora", "he / she works, you (formal) work"],
            ["noi", "lavoriamo", "we work"],
            ["voi", "lavorate", "you (plural) work"],
            ["loro", "lavorano", "they work"]
          ],
          tcols: "sie",
          verb: ["lavorare"],
          examples: [
            ["Dove abiti? - Abito a Milano.", "Where do you live? - I live in Milan."],
            ["Giulia lavora in un ufficio.", "Giulia works in an office."],
            ["Ceniamo alle otto.", "We have dinner at eight."],
            ["I miei genitori tornano domani.", "My parents are coming back tomorrow."]
          ]
        },
        {
          h: "Telling the time",
          body: "Ask **Che ora è?** or **Che ore sono?** (both mean *What time is it?*). Answer with **Sono le** + the number, because hours are plural: **Sono le tre**. One o'clock, noon and midnight are singular: **È l'una**, **È mezzogiorno**, **È mezzanotte**. Add minutes with **e** and subtract them with **meno**.\n\nTo say *at* a time, use **alle** + number: **alle otto**. The exceptions are **all'una**, **a mezzogiorno** and **a mezzanotte**. The question is **A che ora?**",
          table: [
            ["Sono le due.", "It's two o'clock."],
            ["È l'una.", "It's one o'clock."],
            ["Sono le sei e dieci.", "It's ten past six."],
            ["Sono le sei e un quarto.", "It's a quarter past six."],
            ["Sono le sei e mezza.", "It's half past six."],
            ["Sono le sette meno un quarto.", "It's a quarter to seven."],
            ["È mezzogiorno.", "It's noon."]
          ],
          tcols: "ie",
          examples: [
            ["Che ore sono? - Sono le dieci.", "What time is it? - It's ten o'clock."],
            ["A che ora cominci? - Alle nove.", "What time do you start? - At nine."],
            ["Pranziamo all'una.", "We have lunch at one."]
          ]
        },
        {
          h: "Parts of the day",
          body: "To say *in the morning*, *in the afternoon* or *in the evening* as a habit, Italian uses just the article, with no word for *in*: **la mattina**, **il pomeriggio**, **la sera**. These expressions can go at the start or the end of the sentence.",
          examples: [
            ["La mattina lavoro e il pomeriggio studio.", "In the morning I work and in the afternoon I study."],
            ["Guardiamo la TV la sera.", "We watch TV in the evening."],
            ["Oggi torno a casa presto.", "Today I'm going home early."]
          ]
        }
      ],
      phrases: [
        ["A che ora comincia il lavoro?", "What time does work start?"],
        ["Lavoro in un bar a Bologna.", "I work in a café in Bologna."],
        ["Abitiamo a Roma con i nostri figli.", "We live in Rome with our children."],
        ["Che ore sono? Sono le dieci.", "What time is it? It's ten o'clock."],
        ["La sera guardiamo la TV.", "In the evening we watch TV."],
        ["Torno a casa alle sei e mezza.", "I get home at half past six."],
        ["Scusa, dove abiti?", "Excuse me, where do you live?"],
        ["Studio italiano la mattina presto.", "I study Italian early in the morning."],
        ["I miei genitori cenano alle otto.", "My parents have dinner at eight."],
        ["Oggi mangio a casa.", "Today I'm eating at home."],
        ["Il pomeriggio mio fratello studia italiano.", "In the afternoon my brother studies Italian."],
        ["La mattina faccio colazione con mia sorella.", "In the morning I have breakfast with my sister."],
        ["Oggi torniamo alle tre e un quarto.", "Today we are going back at a quarter past three."],
        ["Domani cominciamo alle otto e mezza.", "Tomorrow we start at half past eight."],
        ["Il mio gatto mangia la sera.", "My cat eats in the evening."],
        ["Mia madre torna a casa tardi.", "My mother comes home late."]
      ],
      dialogue: {
        title: "Lavori o studi?",
        setting: "Giulia asks Tom about his daily routine in Bologna.",
        lines: [
          ["Giulia", "Tom, tu lavori o studi?", "Tom, do you work or study?"],
          ["Tom", "Lavoro e studio! La mattina lavoro in un bar.", "I work and study! In the morning I work in a café."],
          ["Giulia", "A che ora cominci?", "What time do you start?"],
          ["Tom", "Comincio presto, alle sette. E tu?", "I start early, at seven. And you?"],
          ["Giulia", "Io comincio alle nove. Lavoro in un ufficio.", "I start at nine. I work in an office."],
          ["Tom", "E a che ora torni a casa?", "And what time do you get home?"],
          ["Giulia", "Torno alle sei e mezza. Poi ceno e guardo la TV.", "I get back at half past six. Then I have dinner and watch TV."],
          ["Tom", "Io il pomeriggio studio italiano e la sera ceno con i miei amici. Mangiamo tardi!", "In the afternoon I study Italian and in the evening I have dinner with my friends. We eat late!"],
          ["Giulia", "Scusa, che ore sono?", "Sorry, what time is it?"],
          ["Tom", "Sono le otto e un quarto.", "It's a quarter past eight."],
          ["Giulia", "È tardi! Ciao, Tom, a domani!", "It's late! Bye, Tom, see you tomorrow!"]
        ],
        questions: [
          { q: "Where does Tom work in the morning?", options: ["In an office", "In a school", "In a café"], a: 2 },
          { q: "What time does Giulia start work?", options: ["At nine", "At seven", "At half past six"], a: 0 },
          { q: "What does Tom do in the afternoon?", options: ["He watches TV", "He studies Italian", "He works"], a: 1 },
          { q: "What time does Tom start work?", options: ["At eight", "At seven", "At nine"], a: 1 },
          { q: "Where does Giulia work?", options: ["In a café", "In an office", "At home"], a: 1 },
          { q: "What time does Giulia go home?", options: ["At a quarter past eight", "At half past six", "At six"], a: 1 }
        ]
      },
      drills: [
        { q: "Io ___ in un ufficio.", a: "lavoro", options: ["lavora", "lavoro", "lavori"], en: "I work in an office.", g: 0 },
        { q: "Tu dove ___?", a: "abiti", options: ["abiti", "abita", "abito"], en: "Where do you live?", g: 0 },
        { q: "Giulia ___ alle nove.", a: "comincia", options: ["comincio", "cominci", "comincia"], en: "Giulia starts at nine.", g: 0 },
        { q: "Noi ___ a casa.", a: "mangiamo", options: ["mangiate", "mangiamo", "mangiano"], en: "We eat at home.", g: 0 },
        { q: "Voi ___ italiano?", a: "studiate", options: ["studiate", "studiamo", "studiano"], en: "Do you (plural) study Italian?", g: 0 },
        { q: "I miei genitori ___ alle otto.", a: "cenano", options: ["cena", "cenate", "cenano"], en: "My parents have dinner at eight.", g: 0 },
        { q: "Tu ___ la TV la sera?", a: "guardi", options: ["guardo", "guardi", "guarda"], en: "Do you watch TV in the evening?", g: 0 },
        { q: "Sono ___ dieci.", a: "le", options: ["le", "la", "l'"], en: "It's ten o'clock.", g: 1 },
        { q: "Che ora è? - È ___.", a: "l'una", options: ["le una", "una", "l'una"], en: "What time is it? - It's one o'clock.", g: 1 },
        { q: "Torno a casa ___ sei.", a: "alle", options: ["a", "alle", "all'"], en: "I get home at six.", g: 1 },
        { q: "Pranziamo ___.", a: "all'una", options: ["all'una", "alle una", "a una"], en: "We have lunch at one.", g: 1 },
        { q: "Sono le sette e ___.", a: "mezza", options: ["meno", "quarto", "mezza"], en: "It's half past seven.", g: 1 },
        { q: "Io ___ a casa alle sei.", a: "torno", options: ["torni", "torno", "torna"], en: "I get home at six.", g: 0 },
        { q: "Tom ___ in un bar.", a: "lavora", options: ["lavora", "lavoro", "lavorano"], en: "Tom works in a café.", g: 0 },
        { q: "Noi ___ a Bologna.", a: "abitiamo", options: ["abitate", "abitano", "abitiamo"], en: "We live in Bologna.", g: 0 },
        { q: "Tu ___ italiano la sera?", a: "studi", options: ["studii", "studi", "studia"], en: "Do you study Italian in the evening?", g: 0 },
        { q: "Voi a che ora ___?", a: "pranzate", options: ["pranzate", "pranziamo", "pranzano"], en: "What time do you (plural) have lunch?", g: 0 },
        { q: "Giulia e Tom ___ la TV.", a: "guardano", options: ["guarda", "guardate", "guardano"], en: "Giulia and Tom watch TV.", g: 0 },
        { q: "Tu ___ carne?", a: "mangi", options: ["mangii", "mangi", "mangia"], en: "Do you eat meat?", g: 0 },
        { q: "È ___.", a: "mezzogiorno", options: ["le dodici", "una", "mezzogiorno"], en: "It's noon.", g: 1 },
        { q: "Ceniamo ___ otto.", a: "alle", options: ["alle", "all'", "a"], en: "We have dinner at eight.", g: 1 },
        { q: "___ mattina lavoro in ufficio.", a: "La", options: ["Il", "La", "In"], en: "In the morning I work in the office.", g: 2 },
        { q: "Torniamo alle cinque ___ un quarto.", a: "meno", options: ["mezza", "e", "meno"], en: "We go back at a quarter to five.", g: 1 },
        { q: "___ le quattro e dieci.", a: "Sono", options: ["Ha", "È", "Sono"], en: "It's ten past four.", g: 1 },
        { q: "Sono le due ___ venti.", a: "e", options: ["e", "meno", "alle"], en: "It's twenty past two.", g: 1 },
        { q: "È tardi, è ___!", a: "mezzanotte", options: ["mezzogiorno", "mezzanotte", "le dodici"], en: "It's late, it's midnight!", g: 1 },
        { q: "Comincio alle nove e un ___.", a: "quarto", options: ["mezza", "quarto", "meno"], en: "I start at a quarter past nine.", g: 1 },
        { q: "Il ___ studiamo italiano.", a: "pomeriggio", options: ["sera", "mattina", "pomeriggio"], en: "In the afternoon we study Italian.", g: 2 },
        { q: "Mia sorella lavora ___ sera.", a: "la", options: ["la", "in", "il"], en: "My sister works in the evening.", g: 2 },
        { q: "La ___ faccio colazione con mia madre.", a: "mattina", options: ["pomeriggio", "mattina", "sera"], en: "In the morning I have breakfast with my mother.", g: 2 },
        { q: "___ pomeriggio guardo la TV con mio fratello.", a: "Il", options: ["La", "In", "Il"], en: "In the afternoon I watch TV with my brother.", g: 2 },
        { q: "Studio con la mia amica il ___.", a: "pomeriggio", options: ["mattina", "pomeriggio", "sera"], en: "I study with my friend in the afternoon.", g: 2 },
        { q: "Mangiamo un panino ___ pomeriggio.", a: "il", options: ["in", "il", "la"], en: "We eat a sandwich in the afternoon.", g: 2 },
        { q: "Il gatto guarda la TV con noi la ___.", a: "sera", options: ["mattina", "sera", "pomeriggio"], en: "The cat watches TV with us in the evening.", g: 2 },
        { q: "Il mio cane mangia ___ mattina e la sera.", a: "la", options: ["la", "il", "in"], en: "My dog eats in the morning and in the evening.", g: 2 }
      ],
      reading: {
        title: "La giornata di Tom",
        text: "Ciao! Mi chiamo Tom e abito a Bologna.\n\nLa mattina faccio colazione presto, alle sei e mezza. Poi lavoro in un bar. Comincio alle sette.\n\nAll'una pranzo con Giulia. Giulia lavora in un ufficio e comincia alle nove. Torno a casa alle due e il pomeriggio studio italiano.\n\nLa sera ceno tardi, alle nove, con i miei amici. Poi guardiamo la TV o parliamo. Domani non lavoro!",
        en: "Hi! My name is Tom and I live in Bologna.\n\nIn the morning I have breakfast early, at half past six. Then I work in a café. I start at seven.\n\nAt one I have lunch with Giulia. Giulia works in an office and starts at nine. I go back home at two and in the afternoon I study Italian.\n\nIn the evening I have dinner late, at nine, with my friends. Then we watch TV or talk. Tomorrow I'm not working!",
        questions: [
          { q: "What time does Tom have breakfast?", options: ["At seven", "At half past six", "At nine"], a: 1 },
          { q: "Who does he have lunch with?", options: ["His friends", "Nobody", "Giulia"], a: 2 },
          { q: "What does he do in the afternoon?", options: ["He studies Italian", "He works in an office", "He watches TV"], a: 0 },
          { q: "What time does he have dinner?", options: ["At eight", "At nine", "At two"], a: 1 },
          { q: "Where does Tom live?", options: ["In Milan", "In Rome", "In Bologna"], a: 2 },
          { q: "What time does Tom go home?", options: ["At two", "At nine", "At one"], a: 0 }
        ]
      },
      writing: {
        prompt: "Write a short email to an Italian friend describing your typical day. Say where you live, what you do and at what times.",
        words: [30, 50],
        model: "Ciao Sara! Abito a Londra e lavoro in un ufficio. La mattina comincio alle nove. Pranzo all'una con i miei amici. Torno a casa alle sei, poi ceno e guardo la TV. La sera studio italiano."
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
      culture: "Train times, shop hours and TV schedules use the 24-hour clock (le diciotto e trenta = 18:30), but in conversation people say le sei e mezza. Lunch is typically around 1 pm and dinner rarely before 8 pm."
    },

    /* ------------------------------------------------------------------ 6 */
    {
      id: "a1-06",
      title: "In città",
      subtitle: "Places in town and simple directions",
      goals: ["Name places in a town", "Ask where something is and understand simple directions", "Use the right word for 'the'", "Say what there is in a place"],
      vocab: [
        ["la stazione", "station", "Scusi, dov'è la stazione?", "Excuse me, where is the station?"],
        ["la piazza", "square", "La piazza è molto bella.", "The square is very beautiful."],
        ["il centro", "city centre, downtown", "Abito in centro.", "I live in the centre."],
        ["la strada", "street, road", "È la strada per il centro?", "Is this the road to the centre?"],
        ["il museo", "museum", "Il museo è in centro.", "The museum is in the centre."],
        ["la farmacia", "pharmacy", "C'è una farmacia qui vicino?", "Is there a pharmacy near here?"],
        ["il supermercato", "supermarket", "Dov'è il supermercato?", "Where is the supermarket?"],
        ["la banca", "bank", "Mia madre lavora in banca.", "My mother works in a bank."],
        ["l'albergo", "hotel", "L'albergo è in centro.", "The hotel is in the centre."],
        ["il ristorante", "restaurant", "Ci sono due ristoranti in piazza.", "There are two restaurants in the square."],
        ["la fermata", "(bus) stop", "La fermata è a sinistra.", "The stop is on the left."],
        ["l'autobus", "bus", "L'autobus per il centro è qui.", "The bus to the centre is here."],
        ["il treno", "train", "Il treno per Roma è alle dieci.", "The train to Rome is at ten."],
        ["a destra", "on the right, to the right", "La banca è a destra.", "The bank is on the right."],
        ["a sinistra", "on the left, to the left", "Il bar è a sinistra.", "The café is on the left."],
        ["sempre dritto", "straight on", "La stazione? Sempre dritto!", "The station? Straight on!"],
        ["vicino", "near, close", "La stazione è vicina.", "The station is close."],
        ["lontano", "far", "Il museo è lontano?", "Is the museum far?"],
        ["dopo", "after, past", "La farmacia è dopo la banca.", "The pharmacy is after the bank."],
        ["a piedi", "on foot", "Torno a casa a piedi.", "I go home on foot."]
      ],
      grammar: [
        {
          h: "The: il, lo, l', la, i, gli, le",
          body: "Italian has seven words for *the*. Which one you need depends on the noun's gender, whether it is singular or plural, and its first letters. For masculine nouns use **il** before most consonants, **lo** before **s + consonant** or **z**, and **l'** before a vowel. For feminine nouns use **la** before a consonant and **l'** before a vowel.\n\nIn the plural, **il** becomes **i**, while **lo** and masculine **l'** both become **gli**. All feminine nouns take **le**. (Some plurals add an **h** to keep a hard sound: **albergo, alberghi**; **amica, amiche**.)",
          table: [
            ["il", "i", "il museo, i musei"],
            ["lo", "gli", "lo studente, gli studenti"],
            ["l' (masculine)", "gli", "l'albergo, gli alberghi"],
            ["la", "le", "la piazza, le piazze"],
            ["l' (feminine)", "le", "l'amica, le amiche"]
          ],
          tcols: ["iii", "iii", "mii", "iii", "mii"],
          pairs: "plural",
          examples: [
            ["Il museo è in piazza.", "The museum is in the square."],
            ["Gli alberghi in centro sono belli.", "The hotels in the centre are beautiful."],
            ["Lo zucchero è qui.", "The sugar is here."],
            ["Le farmacie sono lontane.", "The pharmacies are far away."]
          ]
        },
        {
          h: "There is / there are: c'è, ci sono",
          body: "Use **c'è** + a singular noun for *there is* and **ci sono** + a plural noun for *there are*. For a question, just change your intonation: **C'è una banca?** For the negative, put **non** in front: **Non c'è**, **Non ci sono**.\n\nDo not confuse **c'è** with **è**. Use **c'è** to say that something exists somewhere; use **è** to say where a known thing is: **C'è una farmacia?** - **Sì, è in piazza.**",
          table: [
            ["c'è", "there is", "C'è un bar."],
            ["ci sono", "there are", "Ci sono due bar."],
            ["non c'è", "there isn't", "Non c'è un museo."],
            ["non ci sono", "there aren't", "Non ci sono ristoranti."]
          ],
          tcols: "iei",
          examples: [
            ["C'è una farmacia qui vicino?", "Is there a pharmacy near here?"],
            ["In centro ci sono due musei.", "In the centre there are two museums."],
            ["Non c'è un supermercato qui.", "There isn't a supermarket here."]
          ]
        },
        {
          h: "A or in with places",
          body: "Italian uses the same preposition for being *in* a place and going *to* it. With cities use **a**: **Abito a Roma**. With countries and regions use **in**: **Abito in Italia**.\n\nWith everyday places there is no rule you can work out, so learn them as fixed phrases: **a casa** (*at home*) and **a scuola** (*at school*), but **in centro**, **in piazza**, **in banca**, **in ufficio**, **in farmacia**, **in albergo**.",
          table: [
            ["a + city", "a Roma, a Milano", "in / to Rome, Milan"],
            ["in + country", "in Italia, in Francia", "in / to Italy, France"],
            ["a + some places", "a casa, a scuola", "at home, at school"],
            ["in + many places", "in centro, in banca, in ufficio", "in the centre, at the bank, at the office"]
          ],
          tcols: "eie",
          examples: [
            ["Abito a Bologna, in Italia.", "I live in Bologna, in Italy."],
            ["Oggi lavoro a casa.", "Today I'm working at home."],
            ["Ceniamo in centro?", "Shall we have dinner in the centre?"]
          ]
        }
      ],
      phrases: [
        ["Scusi, dov'è la stazione?", "Excuse me, where is the station?"],
        ["C'è una farmacia qui vicino?", "Is there a pharmacy near here?"],
        ["La banca è a destra, dopo il bar.", "The bank is on the right, after the café."],
        ["In centro ci sono due musei.", "In the centre there are two museums."],
        ["Sempre dritto, poi a sinistra.", "Straight on, then left."],
        ["Abito a Bologna, in centro.", "I live in Bologna, in the centre."],
        ["Non c'è un supermercato qui vicino.", "There isn't a supermarket near here."],
        ["L'albergo è lontano da qui?", "Is the hotel far from here?"],
        ["La fermata è in piazza, a sinistra.", "The stop is in the square, on the left."],
        ["Torno in albergo a piedi.", "I'm going back to the hotel on foot."],
        ["Il museo è a destra, dopo la piazza.", "The museum is on the right, after the square."],
        ["In piazza ci sono due farmacie.", "In the square there are two pharmacies."],
        ["La stazione è vicina, sempre dritto.", "The station is near, straight on."],
        ["Mia madre torna a casa a piedi.", "My mother goes back home on foot."],
        ["Non ci sono alberghi in centro.", "There aren't any hotels in the centre."],
        ["Oggi pranziamo in piazza con i nonni.", "Today we're having lunch in the square with our grandparents."]
      ],
      dialogue: {
        title: "Scusi, dov'è la farmacia?",
        setting: "Emma, a tourist in Verona, stops a man in the street to ask for directions.",
        lines: [
          ["Emma", "Scusi, c'è una farmacia qui vicino?", "Excuse me, is there a pharmacy near here?"],
          ["Signore", "Sì, c'è una farmacia in piazza Garibaldi.", "Yes, there is a pharmacy in Piazza Garibaldi."],
          ["Emma", "È lontana?", "Is it far?"],
          ["Signore", "No, è vicina. Sempre dritto, poi a destra, dopo la banca.", "No, it's close. Straight on, then right, after the bank."],
          ["Emma", "Grazie. E dov'è la stazione?", "Thank you. And where is the station?"],
          ["Signore", "La stazione è lontana da qui. C'è l'autobus.", "The station is far from here. There's the bus."],
          ["Emma", "Dov'è la fermata?", "Where is the stop?"],
          ["Signore", "È qui a sinistra, dopo il supermercato.", "It's here on the left, after the supermarket."],
          ["Emma", "E in centro ci sono ristoranti buoni?", "And are there good restaurants in the centre?"],
          ["Signore", "Sì, ci sono due ristoranti molto buoni in piazza.", "Yes, there are two very good restaurants in the square."],
          ["Emma", "Grazie mille, Lei è molto gentile!", "Thank you very much, you are very kind!"],
          ["Signore", "Prego! Buona giornata!", "You're welcome! Have a nice day!"]
        ],
        questions: [
          { q: "Where is the pharmacy?", options: ["In a square, after the bank", "Next to the station", "In the supermarket"], a: 0 },
          { q: "How should Emma get to the station?", options: ["On foot", "By bus", "By train"], a: 1 },
          { q: "How many good restaurants are there in the square?", options: ["One", "Three", "Two"], a: 2 },
          { q: "Is the pharmacy far away?", options: ["No, it is near", "Yes, it is far", "It is in another town"], a: 0 },
          { q: "Where is the bus stop?", options: ["On the right, after the bank", "In front of the station", "On the left, after the supermarket"], a: 2 },
          { q: "After going straight on, which way does Emma turn for the pharmacy?", options: ["Right", "Left", "Back"], a: 0 }
        ]
      },
      drills: [
        { q: "___ stazione è lontana.", a: "La", options: ["Il", "La", "Le"], en: "The station is far.", g: 0 },
        { q: "___ museo è in centro.", a: "Il", options: ["Il", "Lo", "La"], en: "The museum is in the centre.", g: 0 },
        { q: "___ studente è inglese.", a: "Lo", options: ["Il", "L'", "Lo"], en: "The student is English.", g: 0 },
        { q: "___ albergo è vicino.", a: "L'", options: ["Lo", "L'", "Il"], en: "The hotel is close.", g: 0 },
        { q: "___ amici di Marco sono italiani.", a: "Gli", options: ["I", "Le", "Gli"], en: "Marco's friends are Italian.", g: 0 },
        { q: "___ ristoranti sono in piazza.", a: "I", options: ["I", "Gli", "Le"], en: "The restaurants are in the square.", g: 0 },
        { q: "___ piazze di Roma sono belle.", a: "Le", options: ["La", "Le", "I"], en: "The squares of Rome are beautiful.", g: 0 },
        { q: "In centro ___ una banca.", a: "c'è", options: ["ci sono", "è", "c'è"], en: "In the centre there is a bank.", g: 1 },
        { q: "In piazza ___ due bar.", a: "ci sono", options: ["ci sono", "c'è", "sono"], en: "In the square there are two cafés.", g: 1 },
        { q: "Abito ___ Milano.", a: "a", options: ["in", "a", "di"], en: "I live in Milan.", g: 2 },
        { q: "Roma è ___ Italia.", a: "in", options: ["a", "di", "in"], en: "Rome is in Italy.", g: 2 },
        { q: "Mia madre lavora ___ banca.", a: "in", options: ["a", "in", "di"], en: "My mother works in a bank.", g: 2 },
        { q: "___ zucchero è qui.", a: "Lo", options: ["Il", "Lo", "L'"], en: "The sugar is here.", g: 0 },
        { q: "___ autobus è in piazza.", a: "L'", options: ["L'", "Lo", "Il"], en: "The bus is in the square.", g: 0 },
        { q: "___ farmacia è a destra.", a: "La", options: ["Le", "L'", "La"], en: "The pharmacy is on the right.", g: 0 },
        { q: "___ studenti sono in centro.", a: "Gli", options: ["I", "Gli", "Le"], en: "The students are in the centre.", g: 0 },
        { q: "___ amiche di Sara sono inglesi.", a: "Le", options: ["Le", "Gli", "L'"], en: "Sara's friends are English.", g: 0 },
        { q: "___ c'è una farmacia qui vicino.", a: "Non", options: ["No", "Ci", "Non"], en: "There isn't a pharmacy near here.", g: 1 },
        { q: "Qui vicino ___ tre alberghi.", a: "ci sono", options: ["c'è", "ci sono", "è"], en: "Near here there are three hotels.", g: 1 },
        { q: "Parigi è ___ Francia.", a: "in", options: ["in", "a", "di"], en: "Paris is in France.", g: 2 },
        { q: "Stasera ceniamo ___ centro.", a: "in", options: ["a", "di", "in"], en: "Tonight we're having dinner in the centre.", g: 2 },
        { q: "Domani torno ___ Roma.", a: "a", options: ["in", "a", "il"], en: "Tomorrow I'm going back to Rome.", g: 2 },
        { q: "A Verona ___ due stazioni.", a: "ci sono", options: ["sono", "ci sono", "c'è"], en: "In Verona there are two stations.", g: 1 },
        { q: "___ un ristorante dopo la farmacia.", a: "C'è", options: ["C'è", "È", "Ci sono"], en: "There is a restaurant after the pharmacy.", g: 1 },
        { q: "Oggi non ___ treni per Roma.", a: "ci sono", options: ["ci sono", "c'è", "sono"], en: "Today there are no trains to Rome.", g: 1 },
        { q: "Scusi, ___ un bar in piazza?", a: "c'è", options: ["ci sono", "è", "c'è"], en: "Excuse me, is there a café in the square?", g: 1 },
        { q: "___ musei a Bologna?", a: "Ci sono", options: ["Sono", "Ci sono", "C'è"], en: "Are there museums in Bologna?", g: 1 },
        { q: "Qui non ___ ristoranti.", a: "ci sono", options: ["ci sono", "è", "c'è"], en: "There aren't any restaurants here.", g: 1 },
        { q: "Oggi Luca è ___ scuola.", a: "a", options: ["di", "a", "con"], en: "Today Luca is at school.", g: 2 }
      ],
      reading: {
        title: "Un messaggio dall'albergo",
        text: "Buongiorno, signora Smith!\n\nL'albergo Verdi è in centro, in via Roma. La stazione è vicina: dieci minuti a piedi. Sempre dritto, poi a sinistra dopo la banca.\n\nQui vicino ci sono due ristoranti e c'è un bar molto buono. In piazza Garibaldi c'è una farmacia. Il supermercato è lontano, ma c'è l'autobus: la fermata è in piazza, a destra.\n\nIl museo è vicino, in via Dante.\n\nA domani!\nLuca, albergo Verdi",
        en: "Good morning, Mrs Smith!\n\nThe Hotel Verdi is in the centre, in Via Roma. The station is close: ten minutes on foot. Straight on, then left after the bank.\n\nNear here there are two restaurants and there is a very good café. In Piazza Garibaldi there is a pharmacy. The supermarket is far, but there is the bus: the stop is in the square, on the right.\n\nThe museum is close, in Via Dante.\n\nSee you tomorrow!\nLuca, Hotel Verdi",
        questions: [
          { q: "Where is the hotel?", options: ["Next to the supermarket", "In Via Roma, in the centre", "In Piazza Garibaldi"], a: 1 },
          { q: "How far is the station?", options: ["Ten minutes on foot", "Ten minutes by bus", "Very far"], a: 0 },
          { q: "What is there in Piazza Garibaldi?", options: ["A museum", "A bank", "A pharmacy"], a: 2 },
          { q: "Which place is far from the hotel?", options: ["The supermarket", "The museum", "The café"], a: 0 },
          { q: "Where is the museum?", options: ["In Via Roma", "In Piazza Garibaldi", "In Via Dante"], a: 2 },
          { q: "Where is the bus stop?", options: ["In the square, on the right", "At the station", "In the square, on the left"], a: 0 }
        ]
      },
      writing: {
        prompt: "A friend is coming to visit you. Write a short message describing the area where you live: what there is nearby and how to find the bus stop.",
        words: [30, 50],
        model: "Ciao Anna! Abito in centro, in via Verdi. Qui vicino c'è un supermercato e ci sono due bar. La stazione è lontana, ma c'è l'autobus. La fermata è a destra, dopo la farmacia. A presto!"
      },
      speaking: {
        prompt: "Describe the town or city where you live.",
        points: ["Where you live", "What there is in the centre", "What is near and what is far", "How you get home"],
        model: "Abito a Bristol, in Inghilterra. In centro ci sono i musei, i ristoranti e una piazza molto bella. La stazione è vicina, ma il supermercato è lontano. Torno a casa a piedi."
      },
      roleplay: {
        scenario: "You are a tourist in Florence and you need a pharmacy and then the station. Stop a passer-by politely, ask where they are and whether they are far, and thank them.",
        role: "a helpful local in the centre of Florence who gives short, clear directions",
        starter: "Buongiorno! Sì, prego?"
      },
      culture: "On city buses you normally buy your ticket before boarding, at a tabaccheria (tobacconist's), a newsstand or a machine, and stamp it in the machine on board. Travelling with an unstamped ticket can earn you a fine."
    },

    /* ------------------------------------------------------------------ 7 */
    {
      id: "a1-07",
      title: "A tavola",
      subtitle: "Food, meals and eating out",
      goals: ["Talk about food and meals", "Order in a restaurant", "Use regular -ere and -ire verbs", "Say what you like and don't like"],
      vocab: [
        ["il pranzo", "lunch", "Il pranzo è all'una.", "Lunch is at one."],
        ["la cena", "dinner", "La cena è alle otto.", "Dinner is at eight."],
        ["la pasta", "pasta", "A pranzo mangio la pasta.", "I eat pasta for lunch."],
        ["il pane", "bread", "Vorrei un po' di pane.", "I'd like a little bread."],
        ["la carne", "meat", "Non mangio carne.", "I don't eat meat."],
        ["il pesce", "fish", "Il pesce è molto buono qui.", "The fish is very good here."],
        ["la verdura", "vegetables", "Preferisco la verdura.", "I prefer vegetables."],
        ["il formaggio", "cheese", "Mi piace il formaggio.", "I like cheese."],
        ["l'insalata", "salad", "Prendo un'insalata.", "I'll have a salad."],
        ["il dolce", "dessert", "Prendiamo un dolce?", "Shall we have a dessert?"],
        ["il vino", "wine", "Un bicchiere di vino, per favore.", "A glass of wine, please."],
        ["il tavolo", "table", "Un tavolo per due, per favore.", "A table for two, please."],
        ["prendere", "to take; to have (food, drink)", "Prendo la pasta.", "I'll have the pasta."],
        ["bere", "to drink", "Che cosa bevi?", "What are you drinking?"],
        ["leggere", "to read", "Leggo il menù.", "I'm reading the menu."],
        ["preferire", "to prefer", "Preferisco il pesce.", "I prefer fish."],
        ["capire", "to understand", "Non capisco il menù.", "I don't understand the menu."],
        ["finire", "to finish", "Il pranzo finisce alle due.", "Lunch finishes at two."],
        ["dormire", "to sleep", "Dormo otto ore.", "I sleep eight hours."],
        ["aprire", "to open", "Il ristorante apre alle sette.", "The restaurant opens at seven."],
        ["avere fame", "to be hungry", "Ho fame!", "I'm hungry!"],
        ["anche", "also, too", "Prendo anche un dolce.", "I'll have a dessert too."]
      ],
      grammar: [
        {
          h: "Regular verbs in -ere and -ire",
          body: "Verbs ending in **-ere** and **-ire** work like *-are* verbs: remove the ending and add a new one. The two groups are almost identical; only the *voi* form differs (**-ete** / **-ite**). Compared with *-are* verbs, the big changes are **-e** for *lui/lei* and **-ono** for *loro*. The table shows **prendere** and then **dormire**.\n\nThe verb **bere** (*to drink*) uses the stem **bev-** with the normal endings: **bevo, bevi, beve, beviamo, bevete, bevono**.",
          table: [
            ["io", "prendo", "dormo"],
            ["tu", "prendi", "dormi"],
            ["lui / lei / Lei", "prende", "dorme"],
            ["noi", "prendiamo", "dormiamo"],
            ["voi", "prendete", "dormite"],
            ["loro", "prendono", "dormono"]
          ],
          tcols: "sii",
          verb: ["prendere", "dormire"],
          examples: [
            ["Che cosa prendi? - Prendo il pesce.", "What are you having? - I'll have the fish."],
            ["Leggiamo il menù.", "We are reading the menu."],
            ["Il ristorante apre alle sette.", "The restaurant opens at seven."],
            ["I miei figli dormono molto.", "My children sleep a lot."]
          ]
        },
        {
          h: "-ire verbs with -isc-: preferire, capire, finire",
          body: "Many *-ire* verbs insert **-isc-** between the stem and the ending in four forms: *io, tu, lui/lei* and *loro*. The *noi* and *voi* forms stay regular. The most common ones are **preferire**, **capire** and **finire**; a dictionary will tell you which verbs belong to this group.\n\nPronunciation: **sc** sounds like *sk* before **o** (**capisco**) and like *sh* before **i** or **e** (**capisci**, **capisce**).",
          table: [
            ["io", "finisco", "I finish"],
            ["tu", "finisci", "you finish"],
            ["lui / lei / Lei", "finisce", "he / she finishes"],
            ["noi", "finiamo", "we finish"],
            ["voi", "finite", "you (plural) finish"],
            ["loro", "finiscono", "they finish"]
          ],
          tcols: "sie",
          verb: ["finire"],
          examples: [
            ["Scusi, non capisco.", "Sorry, I don't understand."],
            ["Preferisci la carne o il pesce?", "Do you prefer meat or fish?"],
            ["Finiamo alle sei.", "We finish at six."]
          ]
        },
        {
          h: "Mi piace / mi piacciono",
          body: "To say you like something, Italian says that the thing *is pleasing to me*. Use **mi piace** with a singular noun or with a verb in the infinitive, and **mi piacciono** with a plural noun. The noun keeps its article: **Mi piace il formaggio**.\n\nFor the negative put **non** first: **Non mi piace**. To ask a friend, change **mi** to **ti**: **Ti piace?** With *Lei*, use **Le**: **Le piace?**",
          table: [
            ["mi piace", "+ singular noun or verb", "Mi piace il pesce. Mi piace cucinare."],
            ["mi piacciono", "+ plural noun", "Mi piacciono i dolci."],
            ["ti piace / ti piacciono", "you like (informal)", "Ti piace la pasta?"],
            ["Le piace / Le piacciono", "you like (formal)", "Le piace il vino?"]
          ],
          tcols: "iei",
          examples: [
            ["Mi piace molto la pasta.", "I like pasta a lot."],
            ["Non mi piacciono i dolci.", "I don't like desserts."],
            ["Ti piace mangiare tardi?", "Do you like eating late?"]
          ]
        }
      ],
      phrases: [
        ["Un tavolo per due, per favore.", "A table for two, please."],
        ["Tu che cosa prendi?", "What are you having?"],
        ["Io prendo il pesce con l'insalata.", "I'll have the fish with salad."],
        ["Mi piace molto il formaggio.", "I like cheese a lot."],
        ["Non mi piacciono i dolci.", "I don't like desserts."],
        ["Preferisci la carne o il pesce?", "Do you prefer meat or fish?"],
        ["Scusi, non capisco il menù.", "Excuse me, I don't understand the menu."],
        ["Beviamo un bicchiere di vino?", "Shall we drink a glass of wine?"],
        ["Il ristorante apre alle sette e mezza.", "The restaurant opens at half past seven."],
        ["Ho fame, a che ora ceniamo?", "I'm hungry, what time are we having dinner?"],
        ["A pranzo mio figlio beve il latte.", "At lunch my son drinks milk."],
        ["Ho fame, prendo un panino con il formaggio.", "I'm hungry, I'll have a sandwich with cheese."],
        ["La sera leggo un po' con mia madre.", "In the evening I read a little with my mother."],
        ["Mi piace molto cenare con la famiglia.", "I really like having dinner with the family."],
        ["Il supermercato apre alle otto.", "The supermarket opens at eight."],
        ["Un'insalata e un panino, per favore.", "A salad and a sandwich, please."]
      ],
      dialogue: {
        title: "Al ristorante",
        setting: "Tom is having dinner on his own in a small restaurant in Bologna.",
        lines: [
          ["Cameriere", "Buonasera! Un tavolo per uno?", "Good evening! A table for one?"],
          ["Tom", "Buonasera. Sì, grazie.", "Good evening. Yes, thank you."],
          ["Cameriere", "Prego. Ecco il menù.", "This way. Here is the menu."],
          ["Tom", "Grazie. Che cosa c'è oggi?", "Thank you. What is there today?"],
          ["Cameriere", "Oggi abbiamo la pasta al pomodoro e il pesce con le verdure.", "Today we have pasta with tomato sauce and fish with vegetables."],
          ["Tom", "Mi piace molto il pesce. Prendo il pesce.", "I like fish a lot. I'll have the fish."],
          ["Cameriere", "Bene. E da bere? Preferisce il vino o la birra?", "Good. And to drink? Do you prefer wine or beer?"],
          ["Tom", "Prendo un bicchiere di vino e un po' d'acqua.", "I'll have a glass of wine and a little water."],
          ["Cameriere", "Prende anche un dolce?", "Will you have a dessert too?"],
          ["Tom", "No, grazie, non mi piacciono i dolci. Prendo un caffè.", "No, thanks, I don't like desserts. I'll have a coffee."],
          ["Cameriere", "Benissimo. Buon appetito!", "Very good. Enjoy your meal!"]
        ],
        questions: [
          { q: "What does Tom order to eat?", options: ["Pasta with tomato sauce", "Fish", "Meat"], a: 1 },
          { q: "What does he drink with his meal?", options: ["Beer", "Only water", "Wine and water"], a: 2 },
          { q: "Why doesn't he order a dessert?", options: ["He doesn't like desserts", "He isn't hungry", "It is too late"], a: 0 },
          { q: "What dishes does the restaurant have today?", options: ["Pasta with tomato sauce and fish with vegetables", "Cheese and bread", "Meat with salad"], a: 0 },
          { q: "What does the waiter offer Tom to drink?", options: ["Wine or beer", "Water or juice", "Coffee or tea"], a: 0 },
          { q: "What does Tom have at the end instead of a dessert?", options: ["A coffee", "A glass of milk", "A tea"], a: 0 }
        ]
      },
      drills: [
        { q: "Io ___ la pasta.", a: "prendo", options: ["prende", "prendo", "prendi"], en: "I'll have the pasta.", g: 0 },
        { q: "Tu che cosa ___?", a: "prendi", options: ["prendi", "prende", "prendo"], en: "What are you having?", g: 0 },
        { q: "Noi ___ il menù.", a: "leggiamo", options: ["leggete", "leggono", "leggiamo"], en: "We are reading the menu.", g: 0 },
        { q: "I miei figli ___ otto ore.", a: "dormono", options: ["dorme", "dormono", "dormite"], en: "My children sleep eight hours.", g: 0 },
        { q: "Io non ___ il menù.", a: "capisco", options: ["capo", "capisci", "capisco"], en: "I don't understand the menu.", g: 1 },
        { q: "Tu ___ la carne o il pesce?", a: "preferisci", options: ["preferisci", "preferi", "preferisce"], en: "Do you prefer meat or fish?", g: 1 },
        { q: "Noi ___ alle sei.", a: "finiamo", options: ["finisciamo", "finiamo", "finiscono"], en: "We finish at six.", g: 1 },
        { q: "Loro ___ il lavoro alle cinque.", a: "finiscono", options: ["finono", "finite", "finiscono"], en: "They finish work at five.", g: 1 },
        { q: "Il ristorante ___ alle sette.", a: "apre", options: ["apri", "apre", "aprisce"], en: "The restaurant opens at seven.", g: 0 },
        { q: "Mi ___ il formaggio.", a: "piace", options: ["piace", "piacciono", "piaccio"], en: "I like cheese.", g: 2 },
        { q: "Mi ___ i dolci.", a: "piacciono", options: ["piace", "piaci", "piacciono"], en: "I like desserts.", g: 2 },
        { q: "Non mi ___ mangiare tardi.", a: "piace", options: ["piacciono", "piace", "piaci"], en: "I don't like eating late.", g: 2 },
        { q: "Lei ___ un'insalata.", a: "prende", options: ["prendo", "prende", "prendi"], en: "She is having a salad.", g: 0 },
        { q: "Voi che cosa ___?", a: "prendete", options: ["prendete", "prendono", "prendiamo"], en: "What are you (plural) having?", g: 0 },
        { q: "I miei amici ___ la carne.", a: "prendono", options: ["prendete", "prende", "prendono"], en: "My friends are having the meat.", g: 0 },
        { q: "Tu ___ il menù?", a: "leggi", options: ["legge", "leggi", "leggo"], en: "Are you reading the menu?", g: 0 },
        { q: "Voi ___ bene?", a: "dormite", options: ["dormite", "dormete", "dormono"], en: "Do you (plural) sleep well?", g: 0 },
        { q: "Tom ___ il pesce.", a: "preferisce", options: ["preferisci", "prefere", "preferisce"], en: "Tom prefers fish.", g: 1 },
        { q: "Voi ___ l'italiano?", a: "capite", options: ["capiscete", "capite", "capiscono"], en: "Do you (plural) understand Italian?", g: 1 },
        { q: "Che cosa ___ tu? - Un bicchiere di vino.", a: "bevi", options: ["bevi", "beri", "beve"], en: "What are you drinking? - A glass of wine.", g: 0 },
        { q: "Ti ___ la pasta?", a: "piace", options: ["piacciono", "piace", "piaci"], en: "Do you like pasta?", g: 2 },
        { q: "Non mi ___ le verdure.", a: "piacciono", options: ["piace", "piaccio", "piacciono"], en: "I don't like vegetables.", g: 2 },
        { q: "Il cane ___ dopo pranzo.", a: "dorme", options: ["dormono", "dorme", "dormi"], en: "The dog sleeps after lunch.", g: 0 },
        { q: "Mia madre ___ l'insalata.", a: "preferisce", options: ["preferiscono", "preferisci", "preferisce"], en: "My mother prefers salad.", g: 1 },
        { q: "A cena io ___ l'acqua.", a: "preferisco", options: ["preferisco", "prefero", "preferisce"], en: "At dinner I prefer water.", g: 1 },
        { q: "Tu ___ l'inglese?", a: "capisci", options: ["capisci", "capisce", "capiscono"], en: "Do you understand English? (informal)", g: 1 },
        { q: "Il signore non ___ l'italiano.", a: "capisce", options: ["capisci", "capiamo", "capisce"], en: "The gentleman doesn't understand Italian.", g: 1 },
        { q: "Noi ___ bene il menù.", a: "capiamo", options: ["capiscono", "capisciamo", "capiamo"], en: "We understand the menu well.", g: 1 },
        { q: "La cena ___ alle nove.", a: "finisce", options: ["finiscono", "finisce", "finisci"], en: "Dinner finishes at nine.", g: 1 },
        { q: "Signore, ___ piace il tè?", a: "Le", options: ["mi", "ti", "Le"], en: "Sir, do you like tea? (formal)", g: 2 },
        { q: "Marco, ___ piace il latte?", a: "ti", options: ["ti", "tu", "mi"], en: "Marco, do you like milk? (informal)", g: 2 },
        { q: "A pranzo mi ___ i panini.", a: "piacciono", options: ["piacciono", "piace", "piaccio"], en: "At lunch I like sandwiches.", g: 2 },
        { q: "Mi ___ il pane con il formaggio.", a: "piace", options: ["piaci", "piace", "piacciono"], en: "I like bread with cheese.", g: 2 },
        { q: "Non mi ___ studiare la sera.", a: "piace", options: ["piaccio", "piace", "piacciono"], en: "I don't like studying in the evening.", g: 2 },
        { q: "Ti ___ i cani e i gatti?", a: "piacciono", options: ["piaci", "piacciono", "piace"], en: "Do you like dogs and cats? (informal)", g: 2 }
      ],
      reading: {
        title: "Trattoria Da Anna",
        text: "La Trattoria Da Anna è un ristorante in centro. Apre alle sette e mezza.\n\nIl menù è buono: ci sono la pasta, la carne, il pesce e le verdure. Io prendo la pasta con il formaggio: mi piace molto! Mio marito non mangia carne e preferisce il pesce con l'insalata.\n\nBeviamo un bicchiere di vino e un po' d'acqua. Mi piacciono anche i dolci, ma mio marito prende un caffè.\n\nIl conto? Cinquanta euro per due.",
        en: "Trattoria Da Anna is a restaurant in the centre. It opens at half past seven.\n\nThe menu is good: there is pasta, meat, fish and vegetables. I have the pasta with cheese: I like it a lot! My husband doesn't eat meat and prefers the fish with salad.\n\nWe drink a glass of wine and a little water. I like the desserts too, but my husband has a coffee.\n\nThe bill? Fifty euros for two.",
        questions: [
          { q: "What time does the restaurant open?", options: ["At seven", "At half past seven", "At eight"], a: 1 },
          { q: "What does the writer eat?", options: ["Fish with salad", "Meat", "Pasta with cheese"], a: 2 },
          { q: "What do we learn about her husband?", options: ["He doesn't eat meat", "He doesn't like fish", "He loves desserts"], a: 0 },
          { q: "How much is the bill?", options: ["Fifteen euros each", "Fifty euros each", "Fifty euros for two"], a: 2 },
          { q: "Where is the Trattoria Da Anna?", options: ["In the centre", "Near the station", "Far from the centre"], a: 0 },
          { q: "What do the writer and her husband drink?", options: ["Wine and a little water", "Juice", "Beer"], a: 0 }
        ]
      },
      writing: {
        prompt: "An Italian friend has invited you to dinner and asks what you eat. Reply with a short message: say what you like, what you don't like or don't eat, and what you drink.",
        words: [30, 50],
        model: "Ciao Giulia, grazie! Mi piace molto il pesce e mi piacciono le verdure. Non mangio carne e non mi piace il formaggio. Preferisco la pasta. Bevo vino, ma non bevo birra. Finisco il lavoro alle sette. A domani!"
      },
      speaking: {
        prompt: "Talk about what you like to eat and drink.",
        points: ["What you have for lunch", "What you prefer in the evening", "Something you don't like", "Something you like a lot"],
        model: "Mi piace molto mangiare! A pranzo prendo un panino o un'insalata. La sera preferisco la pasta o il pesce con le verdure. Non mi piacciono i dolci, ma mi piace il formaggio."
      },
      roleplay: {
        scenario: "You are having dinner in a trattoria in Bologna. Ask for a table, find out what there is, order food and a drink, and say what you like or don't like.",
        role: "a polite waiter in a family-run trattoria in Bologna",
        starter: "Buonasera! Ecco il menù. Che cosa prende?"
      },
      culture: "A full Italian meal has a primo (pasta, rice or soup) followed by a secondo (meat or fish), with vegetables ordered separately as a contorno; you are free to order just one course. Many restaurants add a small cover charge per person called il coperto."
    },

    /* ------------------------------------------------------------------ 8 */
    {
      id: "a1-08",
      title: "Il tempo libero",
      subtitle: "Hobbies, sports and the days of the week",
      goals: ["Talk about what you do in your free time", "Use the irregular verbs andare, fare, uscire, stare and venire", "Name the days of the week", "Say how often you do things"],
      vocab: [
        ["il tempo libero", "free time", "Non ho molto tempo libero.", "I don't have much free time."],
        ["lo sport", "sport", "Mi piace lo sport.", "I like sport."],
        ["il calcio", "football (soccer)", "Guardo il calcio in TV.", "I watch football on TV."],
        ["giocare", "to play (a sport or game)", "Giochiamo a tennis la domenica.", "We play tennis on Sundays."],
        ["ascoltare", "to listen to", "Ascolto musica italiana.", "I listen to Italian music."],
        ["il cinema", "cinema", "Andiamo al cinema?", "Shall we go to the cinema?"],
        ["il libro", "book", "Leggo un libro.", "I'm reading a book."],
        ["la palestra", "gym", "Vado in palestra il lunedì.", "I go to the gym on Mondays."],
        ["nuotare", "to swim", "Mi piace nuotare.", "I like swimming."],
        ["fare una passeggiata", "to go for a walk", "La sera facciamo una passeggiata.", "In the evening we go for a walk."],
        ["andare", "to go", "Vado a casa.", "I'm going home."],
        ["fare", "to do, to make", "Faccio sport il sabato.", "I do sport on Saturdays."],
        ["uscire", "to go out", "Esco con gli amici.", "I'm going out with friends."],
        ["venire", "to come", "Vieni con noi?", "Are you coming with us?"],
        ["stare", "to stay; to be (feeling)", "Oggi sto a casa.", "Today I'm staying at home."],
        ["il giorno", "day", "La settimana ha sette giorni.", "The week has seven days."],
        ["la settimana", "week", "La settimana comincia il lunedì.", "The week starts on Monday."],
        ["il fine settimana", "weekend", "Il fine settimana non lavoro.", "I don't work at the weekend."],
        ["stasera", "this evening, tonight", "Che cosa fai stasera?", "What are you doing this evening?"],
        ["qualche volta", "sometimes", "Qualche volta lavoro anche il sabato.", "Sometimes I work on Saturdays too."]
      ],
      grammar: [
        {
          h: "Irregular verbs: andare and fare",
          body: "**Andare** (*to go*) and **fare** (*to do, to make*) are irregular and extremely common, so learn them by heart. The table shows **andare** first, then **fare**.\n\n**Fare** appears in many everyday expressions: **fare colazione** (*to have breakfast*), **fare sport**, **fare una passeggiata** (*to go for a walk*), **fare la spesa** (*to do the food shopping*). With **andare**, remember the place phrases: **a casa**, **in palestra**, **in centro**, **al cinema**, **al mare**.",
          table: [
            ["io", "vado", "faccio"],
            ["tu", "vai", "fai"],
            ["lui / lei / Lei", "va", "fa"],
            ["noi", "andiamo", "facciamo"],
            ["voi", "andate", "fate"],
            ["loro", "vanno", "fanno"]
          ],
          tcols: "sii",
          verb: ["andare", "fare"],
          examples: [
            ["Dove vai? - Vado in palestra.", "Where are you going? - I'm going to the gym."],
            ["Che cosa fate stasera?", "What are you (plural) doing this evening?"],
            ["I miei amici vanno al cinema.", "My friends are going to the cinema."],
            ["Facciamo una passeggiata?", "Shall we go for a walk?"]
          ]
        },
        {
          h: "Irregular verbs: uscire, venire, stare",
          body: "Three more irregular verbs, shown in this order in the table: **uscire** (*to go out*), **venire** (*to come*), **stare** (*to stay*). In **uscire** and **venire** the *noi* and *voi* forms are regular; the other four change their stem.\n\n**Stare** means *to stay* (**Sto a casa**) and is also the verb used to talk about how you are: **Come stai?** - **Sto bene**.",
          table: [
            ["io", "esco", "vengo", "sto"],
            ["tu", "esci", "vieni", "stai"],
            ["lui / lei / Lei", "esce", "viene", "sta"],
            ["noi", "usciamo", "veniamo", "stiamo"],
            ["voi", "uscite", "venite", "state"],
            ["loro", "escono", "vengono", "stanno"]
          ],
          tcols: "siii",
          verb: ["uscire", "venire", "stare"],
          examples: [
            ["Esci stasera?", "Are you going out tonight?"],
            ["Vengo con voi!", "I'm coming with you!"],
            ["Stiamo a casa e guardiamo un film.", "We're staying at home and watching a film."]
          ]
        },
        {
          h: "Days of the week and how often",
          body: "The days are **lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica**. They are written with a small letter, and the week starts on Monday. Without an article a day means one specific day: **Sabato vado al cinema** (*this Saturday*). With the article it means *every*: **Il sabato vado al cinema** (*on Saturdays*). All the days are masculine except **la domenica**.\n\nWords that say *how often* usually come right after the verb: **Vado spesso al cinema**. For *never*, Italian needs two words around the verb: **non** ... **mai**.",
          table: [
            ["sempre", "always"],
            ["di solito", "usually"],
            ["spesso", "often"],
            ["qualche volta", "sometimes"],
            ["raramente", "rarely"],
            ["non ... mai", "never"]
          ],
          tcols: "ie",
          examples: [
            ["Il lunedì vado sempre in palestra.", "On Mondays I always go to the gym."],
            ["Usciamo spesso il venerdì sera.", "We often go out on Friday evenings."],
            ["Non gioco mai a calcio.", "I never play football."],
            ["Domenica vengono i miei genitori.", "My parents are coming on Sunday."]
          ]
        }
      ],
      phrases: [
        ["Che cosa fai il fine settimana?", "What do you do at the weekend?"],
        ["Il sabato vado spesso al cinema.", "On Saturdays I often go to the cinema."],
        ["Vieni con noi stasera?", "Are you coming with us tonight?"],
        ["Non esco mai il lunedì.", "I never go out on Mondays."],
        ["Facciamo una passeggiata in centro?", "Shall we go for a walk in the centre?"],
        ["Gioco a calcio con i miei amici.", "I play football with my friends."],
        ["Come stai? Sto bene, grazie.", "How are you? I'm fine, thanks."],
        ["La domenica stiamo sempre a casa.", "On Sundays we always stay at home."],
        ["Andiamo in palestra il martedì e il giovedì.", "We go to the gym on Tuesdays and Thursdays."],
        ["Qualche volta vengono anche i miei fratelli.", "Sometimes my brothers come too."],
        ["Il venerdì sera esco con mia sorella.", "On Friday evenings I go out with my sister."],
        ["Mio fratello nuota spesso il mercoledì.", "My brother often swims on Wednesdays."],
        ["Di solito leggo un libro la sera.", "I usually read a book in the evening."],
        ["Non vado mai in palestra la domenica.", "I never go to the gym on Sundays."],
        ["Stasera stiamo a casa e ascoltiamo musica.", "This evening we're staying at home and listening to music."],
        ["I miei nonni vengono a pranzo la domenica.", "My grandparents come for lunch on Sundays."]
      ],
      dialogue: {
        title: "Che cosa fai il fine settimana?",
        setting: "Giulia and Tom talk about their free time and make a plan for the evening.",
        lines: [
          ["Giulia", "Tom, che cosa fai il fine settimana?", "Tom, what do you do at the weekend?"],
          ["Tom", "Il sabato gioco a calcio con gli amici. E tu?", "On Saturdays I play football with friends. And you?"],
          ["Giulia", "Io vado spesso in palestra. Non gioco mai a calcio!", "I often go to the gym. I never play football!"],
          ["Tom", "E la sera? Esci spesso?", "And in the evening? Do you go out often?"],
          ["Giulia", "Sì, esco sempre il venerdì e il sabato.", "Yes, I always go out on Fridays and Saturdays."],
          ["Tom", "Dove vai di solito?", "Where do you usually go?"],
          ["Giulia", "Vado al cinema o in un ristorante con le mie amiche.", "I go to the cinema or to a restaurant with my friends."],
          ["Tom", "Io qualche volta sto a casa e leggo un libro.", "Sometimes I stay at home and read a book."],
          ["Giulia", "Stasera andiamo al cinema. Vieni con noi?", "Tonight we're going to the cinema. Are you coming with us?"],
          ["Tom", "Volentieri! A che ora?", "Gladly! What time?"],
          ["Giulia", "Il film comincia alle nove. Vengono anche Ana e Pablo.", "The film starts at nine. Ana and Pablo are coming too."],
          ["Tom", "Benissimo! A stasera!", "Great! See you tonight!"]
        ],
        questions: [
          { q: "What does Tom do on Saturdays?", options: ["He goes to the gym", "He stays at home", "He plays football"], a: 2 },
          { q: "When does Giulia always go out?", options: ["On Fridays and Saturdays", "On Sundays", "On Mondays"], a: 0 },
          { q: "What time does the film start?", options: ["At eight", "At nine", "At ten"], a: 1 },
          { q: "What does Giulia never do?", options: ["Go to the gym", "Go out on Saturdays", "Play football"], a: 2 },
          { q: "Who does Giulia go to the cinema or a restaurant with?", options: ["Her brother", "Her parents", "Her friends"], a: 2 },
          { q: "What does Tom sometimes do?", options: ["He stays at home and reads a book", "He goes to the gym", "He goes to a restaurant"], a: 0 }
        ]
      },
      drills: [
        { q: "Io ___ in palestra.", a: "vado", options: ["vai", "vado", "va"], en: "I go to the gym.", g: 0 },
        { q: "Tu dove ___ stasera?", a: "vai", options: ["vai", "va", "vado"], en: "Where are you going tonight?", g: 0 },
        { q: "Noi ___ al cinema.", a: "andiamo", options: ["andate", "vanno", "andiamo"], en: "We are going to the cinema.", g: 0 },
        { q: "Tu che cosa ___ il sabato?", a: "fai", options: ["fa", "fai", "faccio"], en: "What do you do on Saturdays?", g: 0 },
        { q: "I miei amici ___ sport.", a: "fanno", options: ["fanno", "fate", "facciamo"], en: "My friends do sport.", g: 0 },
        { q: "Voi ___ colazione a casa?", a: "fate", options: ["fanno", "facciamo", "fate"], en: "Do you (plural) have breakfast at home?", g: 0 },
        { q: "Io ___ con gli amici.", a: "esco", options: ["uscio", "esco", "esci"], en: "I go out with friends.", g: 1 },
        { q: "Loro ___ spesso la sera.", a: "escono", options: ["escono", "uscono", "usciamo"], en: "They often go out in the evening.", g: 1 },
        { q: "Tu ___ con noi?", a: "vieni", options: ["veni", "viene", "vieni"], en: "Are you coming with us?", g: 1 },
        { q: "Ana e Pablo ___ alle nove.", a: "vengono", options: ["venono", "vengono", "venite"], en: "Ana and Pablo are coming at nine.", g: 1 },
        { q: "Come ___, signora?", a: "sta", options: ["stai", "sto", "sta"], en: "How are you, madam?", g: 1 },
        { q: "___ esco mai il lunedì.", a: "Non", options: ["Non", "No", "Mai"], en: "I never go out on Mondays.", g: 2 },
        { q: "Giulia ___ spesso in palestra.", a: "va", options: ["vai", "va", "vanno"], en: "Giulia often goes to the gym.", g: 0 },
        { q: "Voi dove ___ sabato?", a: "andate", options: ["andate", "andiamo", "vanno"], en: "Where are you (plural) going on Saturday?", g: 0 },
        { q: "Io ___ colazione alle sette.", a: "faccio", options: ["fai", "fa", "faccio"], en: "I have breakfast at seven.", g: 0 },
        { q: "Tom ___ sport il sabato.", a: "fa", options: ["fai", "fa", "fanno"], en: "Tom does sport on Saturdays.", g: 0 },
        { q: "Giulia ___ il venerdì sera.", a: "esce", options: ["esci", "usce", "esce"], en: "Giulia goes out on Friday evenings.", g: 1 },
        { q: "Noi ___ alle otto.", a: "usciamo", options: ["usciamo", "esciamo", "uscite"], en: "We are going out at eight.", g: 1 },
        { q: "Io ___ con voi.", a: "vengo", options: ["vieni", "vengo", "veno"], en: "I'm coming with you.", g: 1 },
        { q: "Voi ___ al cinema con noi?", a: "venite", options: ["venete", "vengono", "venite"], en: "Are you (plural) coming to the cinema with us?", g: 1 },
        { q: "Oggi io ___ a casa.", a: "sto", options: ["sto", "stai", "sta"], en: "Today I'm staying at home.", g: 1 },
        { q: "I miei amici ___ a casa stasera.", a: "stanno", options: ["state", "stanno", "stano"], en: "My friends are staying at home tonight.", g: 1 },
        { q: "I miei nonni ___ in centro la mattina.", a: "vanno", options: ["vanno", "va", "andiamo"], en: "My grandparents go to the centre in the morning.", g: 0 },
        { q: "Signora, Lei ___ la spesa il sabato?", a: "fa", options: ["fanno", "fai", "fa"], en: "Madam, do you do the food shopping on Saturdays? (formal)", g: 0 },
        { q: "Voi ___ stasera?", a: "uscite", options: ["uscite", "usciamo", "escono"], en: "Are you (plural) going out this evening?", g: 1 },
        { q: "Il ___ Marco gioca a calcio.", a: "giovedì", options: ["giovedì", "domenica", "martedì"], en: "On Thursdays Marco plays football.", g: 2 },
        { q: "Anna va ___ al museo.", a: "spesso", options: ["mai", "volta", "spesso"], en: "Anna often goes to the museum.", g: 2 },
        { q: "Mia sorella non mangia ___ la carne.", a: "mai", options: ["mai", "sempre", "spesso"], en: "My sister never eats meat.", g: 2 },
        { q: "Il ___ pranzo con i nonni.", a: "sabato", options: ["mercoledì", "domenica", "sabato"], en: "On Saturdays I have lunch with my grandparents.", g: 2 },
        { q: "___ volta ceniamo al ristorante.", a: "Qualche", options: ["Spesso", "Qualche", "Sempre"], en: "Sometimes we have dinner at the restaurant.", g: 2 },
        { q: "Tom esce ___ il lunedì.", a: "raramente", options: ["spesso", "raramente", "mai"], en: "Tom rarely goes out on Mondays.", g: 2 },
        { q: "___ sera andiamo al ristorante.", a: "Venerdì", options: ["Venerdì", "Sabato", "Il venerdì"], en: "This Friday evening we're going to the restaurant.", g: 2 },
        { q: "___ mio padre guarda il calcio in TV.", a: "Il sabato", options: ["Il sabato", "Sabato", "La sabato"], en: "On Saturdays my father watches football on TV.", g: 2 },
        { q: "Il lunedì mio padre va ___ in ufficio.", a: "sempre", options: ["mai", "sempre", "volta"], en: "On Mondays my father always goes to the office.", g: 2 },
        { q: "Oggi è giovedì e domani è ___.", a: "venerdì", options: ["sabato", "venerdì", "mercoledì"], en: "Today is Thursday and tomorrow is Friday.", g: 2 },
        { q: "___ domenica dormo molto.", a: "La", options: ["La", "Il", "Lo"], en: "On Sundays I sleep a lot.", g: 2, also: ["Di"] }
      ],
      reading: {
        title: "Vieni con noi?",
        text: "Ciao Pablo!\n\nChe cosa fai sabato? Io di solito il sabato mattina vado in palestra e il pomeriggio gioco a calcio con gli amici. La sera esco sempre: andiamo al cinema o in un ristorante.\n\nLa domenica sto a casa. Leggo un libro, ascolto musica e qualche volta faccio una passeggiata in centro. Non lavoro mai il fine settimana!\n\nSabato sera viene anche Giulia. Vieni con noi? Il film comincia alle nove.\n\nA presto,\nTom",
        en: "Hi Pablo!\n\nWhat are you doing on Saturday? On Saturday mornings I usually go to the gym and in the afternoon I play football with friends. In the evening I always go out: we go to the cinema or to a restaurant.\n\nOn Sundays I stay at home. I read a book, listen to music and sometimes go for a walk in the centre. I never work at the weekend!\n\nOn Saturday evening Giulia is coming too. Are you coming with us? The film starts at nine.\n\nSee you soon,\nTom",
        questions: [
          { q: "What does Tom usually do on Saturday mornings?", options: ["He goes to the gym", "He plays football", "He stays at home"], a: 0 },
          { q: "What does Tom do on Sundays?", options: ["He works", "He goes to the cinema", "He stays at home"], a: 2 },
          { q: "Who else is coming on Saturday evening?", options: ["Ana", "Giulia", "Tom's brothers"], a: 1 },
          { q: "What time does the film start?", options: ["At eight", "At ten", "At nine"], a: 2 },
          { q: "What does Tom usually do on Saturday afternoons?", options: ["He goes to the gym", "He reads a book", "He plays football with friends"], a: 2 },
          { q: "When does Tom never work?", options: ["At the weekend", "On Mondays", "On Fridays"], a: 0 }
        ]
      },
      writing: {
        prompt: "Write a short message to a new Italian friend about your free time. Say what you do on different days, how often, and ask what they do.",
        words: [30, 50],
        model: "Ciao Anna! Il lunedì e il giovedì vado in palestra. Il sabato esco sempre con gli amici: andiamo al cinema o facciamo una passeggiata. La domenica sto spesso a casa e leggo. Non gioco mai a calcio. E tu, che cosa fai?"
      },
      speaking: {
        prompt: "Talk about what you do at the weekend.",
        points: ["Sports or activities you do", "Whether you go out and with whom", "What you do on Sundays", "Something you never do"],
        model: "Il fine settimana faccio molto sport: gioco a tennis e vado in palestra. Il sabato sera esco spesso con gli amici. La domenica sto a casa e ascolto musica. Non vado mai al cinema."
      },
      roleplay: {
        scenario: "An Italian friend asks what you do in your free time. Tell them about your hobbies and how often you do them, ask about theirs, and accept an invitation to do something together.",
        role: "a sporty, sociable Italian friend who likes making plans",
        starter: "Ciao! Che cosa fai di solito il fine settimana?"
      },
      culture: "In many Italian towns people of all ages go out for la passeggiata, a slow early-evening stroll through the centre to see friends and be seen. And when Italians say calcio they mean football (soccer), the national passion."
    },

    /* ------------------------------------------------------------------ 9 */
    {
      id: "a1-09",
      title: "Fare la spesa",
      subtitle: "Shopping for food and clothes",
      goals: ["Buy food at a market and clothes in a shop", "Ask for quantities and prices", "Point things out with questo and quello", "Say 'some' with del, della, dei"],
      vocab: [
        ["il negozio", "shop", "Il negozio apre alle nove.", "The shop opens at nine."],
        ["il mercato", "market", "Il sabato vado al mercato.", "On Saturdays I go to the market."],
        ["fare la spesa", "to do the food shopping", "Faccio la spesa al supermercato.", "I do the food shopping at the supermarket."],
        ["comprare", "to buy", "Compro il pane.", "I'm buying the bread."],
        ["pagare", "to pay", "Pago io!", "I'll pay!"],
        ["la carta", "(bank) card", "Pago con la carta.", "I'll pay by card."],
        ["il chilo", "kilo", "Vorrei un chilo di mele.", "I'd like a kilo of apples."],
        ["la bottiglia", "bottle", "Una bottiglia d'acqua, per favore.", "A bottle of water, please."],
        ["la mela", "apple", "Le mele sono buone.", "The apples are good."],
        ["il pomodoro", "tomato", "Mi piacciono i pomodori.", "I like tomatoes."],
        ["i vestiti", "clothes", "Compro i vestiti in centro.", "I buy my clothes in the centre."],
        ["la maglietta", "T-shirt", "Questa maglietta è bella.", "This T-shirt is nice."],
        ["i pantaloni", "trousers, pants", "Questi pantaloni sono grandi.", "These trousers are big."],
        ["le scarpe", "shoes", "Quanto costano queste scarpe?", "How much do these shoes cost?"],
        ["la giacca", "jacket", "Quella giacca è cara.", "That jacket is expensive."],
        ["caro", "expensive", "Questo vino è caro.", "This wine is expensive."],
        ["economico", "cheap, inexpensive", "Il mercato è economico.", "The market is cheap."],
        ["rosso", "red", "Vorrei delle mele rosse.", "I'd like some red apples."],
        ["bianco", "white", "Hai una maglietta bianca?", "Do you have a white T-shirt?"],
        ["nero", "black", "Le scarpe sono nere.", "The shoes are black."],
        ["verde", "green", "Preferisco la giacca verde.", "I prefer the green jacket."],
        ["blu", "blue", "Ho due magliette blu.", "I have two blue T-shirts."]
      ],
      grammar: [
        {
          h: "This and that: questo, quello",
          body: "**Questo** (*this*) is a normal four-form adjective: **questo, questa, questi, queste**. It goes before the noun: **questa giacca**, **questi pantaloni**.\n\n**Quello** (*that*) is trickier: before a noun its endings copy the word for *the*. If you would say **il negozio**, say **quel negozio**; if you would say **lo studente**, say **quello studente**, and so on, as in the table. Colours agree like other adjectives (**rosso, rossa, rossi, rosse**; **verde, verdi**) and come after the noun; **blu** never changes.",
          table: [
            ["il negozio", "quel negozio", "quei negozi"],
            ["lo studente", "quello studente", "quegli studenti"],
            ["l'albergo", "quell'albergo", "quegli alberghi"],
            ["la giacca", "quella giacca", "quelle giacche"],
            ["l'amica", "quell'amica", "quelle amiche"]
          ],
          tcols: "iii",
          examples: [
            ["Questa maglietta è molto bella.", "This T-shirt is very nice."],
            ["Preferisco quei pantaloni neri.", "I prefer those black trousers."],
            ["Quel negozio è caro.", "That shop is expensive."],
            ["Queste scarpe sono economiche.", "These shoes are cheap."]
          ]
        },
        {
          h: "Quanto costa? Quanto costano?",
          body: "You already know **Quanto costa?** for one thing. When you ask about more than one thing, or about something that is plural in Italian such as **i pantaloni** or **le scarpe**, the verb becomes plural too: **Quanto costano?** The answer follows the same pattern: **Costa dieci euro** / **Costano dieci euro**.",
          table: [
            ["Quanto costa ...?", "one thing", "Quanto costa questa giacca?"],
            ["Quanto costano ...?", "more than one thing", "Quanto costano queste scarpe?"]
          ],
          tcols: "iei",
          examples: [
            ["Quanto costa quella maglietta?", "How much does that T-shirt cost?"],
            ["Quanto costano i pomodori?", "How much do the tomatoes cost?"],
            ["Costano tre euro al chilo.", "They cost three euros a kilo."]
          ]
        },
        {
          h: "Some: del, della, dei ... and un po' di",
          body: "To say *some* or an unspecified amount, Italian joins **di** with the word for *the*: **di + il = del**, **di + la = della**, and so on. So **Compro del pane** means *I'm buying some bread*. With things you cannot count you can also use **un po' di** (*a bit of*): **un po' di formaggio**.\n\nAfter an exact quantity use plain **di**, with no article: **un chilo di mele**, **una bottiglia di vino**, **un bicchiere d'acqua**.",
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
          examples: [
            ["Vorrei del formaggio e delle mele.", "I'd like some cheese and some apples."],
            ["Compriamo dell'acqua?", "Shall we buy some water?"],
            ["Prendo un po' di insalata.", "I'll have a bit of salad."],
            ["Un chilo di pomodori, per favore.", "A kilo of tomatoes, please."]
          ]
        }
      ],
      phrases: [
        ["Quanto costa questa maglietta?", "How much does this T-shirt cost?"],
        ["Quanto costano quelle scarpe nere?", "How much do those black shoes cost?"],
        ["Vorrei un chilo di mele, per favore.", "I'd like a kilo of apples, please."],
        ["Compro del pane e del formaggio.", "I'm buying some bread and some cheese."],
        ["Questa giacca è molto cara.", "This jacket is very expensive."],
        ["Preferisco quei pantaloni blu.", "I prefer those blue trousers."],
        ["Vorrei un po' di formaggio.", "I'd like a bit of cheese."],
        ["Faccio la spesa il sabato mattina.", "I do the food shopping on Saturday mornings."],
        ["Avete delle magliette bianche?", "Do you have any white T-shirts?"],
        ["Va bene, pago con la carta.", "All right, I'll pay by card."],
        ["Quanto costano queste mele verdi?", "How much do these green apples cost?"],
        ["Il sabato faccio la spesa con mia madre.", "On Saturdays I do the food shopping with my mother."],
        ["Quella giacca verde è molto economica.", "That green jacket is very cheap."],
        ["Vorrei una bottiglia d'acqua e del pane.", "I'd like a bottle of water and some bread."],
        ["Questi pomodori rossi sono molto buoni.", "These red tomatoes are very good."],
        ["Mi piacciono quelle magliette blu.", "I like those blue T-shirts."]
      ],
      dialogue: {
        title: "Al mercato",
        setting: "Emma is buying fruit and vegetables at a market stall in Bologna.",
        lines: [
          ["Venditore", "Buongiorno, signora! Prego?", "Good morning, madam! What would you like?"],
          ["Emma", "Buongiorno. Vorrei delle mele. Quanto costano?", "Good morning. I'd like some apples. How much are they?"],
          ["Venditore", "Queste mele rosse costano due euro al chilo.", "These red apples cost two euros a kilo."],
          ["Emma", "E quelle verdi?", "And those green ones?"],
          ["Venditore", "Quelle costano due euro e cinquanta. Sono molto buone.", "Those cost two euros fifty. They are very good."],
          ["Emma", "Bene, prendo un chilo di mele rosse.", "Good, I'll take a kilo of red apples."],
          ["Venditore", "Ecco. Altro?", "Here you are. Anything else?"],
          ["Emma", "Sì, vorrei anche dei pomodori e un po' di insalata.", "Yes, I'd also like some tomatoes and a bit of salad."],
          ["Venditore", "Mezzo chilo di pomodori va bene?", "Is half a kilo of tomatoes all right?"],
          ["Emma", "Sì, va bene. Quant'è?", "Yes, that's fine. How much is it?"],
          ["Venditore", "Sono cinque euro e ottanta.", "That's five euros eighty."],
          ["Emma", "Ecco. Grazie e buona giornata!", "Here you are. Thank you and have a nice day!"]
        ],
        questions: [
          { q: "How much do the red apples cost?", options: ["2,50 euro a kilo", "2 euro a kilo", "5,80 euro a kilo"], a: 1 },
          { q: "Which apples does Emma buy?", options: ["The red ones", "The green ones", "Both kinds"], a: 0 },
          { q: "What else does she buy?", options: ["Bread and cheese", "Only tomatoes", "Tomatoes and salad"], a: 2 },
          { q: "How much do the green apples cost?", options: ["Five euros eighty", "Two euros", "Two euros fifty"], a: 2 },
          { q: "What does the seller say about the green apples?", options: ["They are very good", "They are not ready yet", "They are cheap"], a: 0 },
          { q: "How many tomatoes does the seller suggest?", options: ["Half a kilo", "One kilo", "Two kilos"], a: 0 }
        ]
      },
      drills: [
        { q: "___ maglietta è bella.", a: "Questa", options: ["Questo", "Questa", "Queste"], en: "This T-shirt is nice.", g: 0 },
        { q: "___ pantaloni sono cari.", a: "Questi", options: ["Questi", "Queste", "Questo"], en: "These trousers are expensive.", g: 0 },
        { q: "___ negozio è caro.", a: "Quel", options: ["Quello", "Quell'", "Quel"], en: "That shop is expensive.", g: 0 },
        { q: "___ scarpe sono belle.", a: "Quelle", options: ["Quei", "Quelle", "Quegli"], en: "Those shoes are nice.", g: 0 },
        { q: "Quanto ___ questa giacca?", a: "costa", options: ["costano", "costo", "costa"], en: "How much does this jacket cost?", g: 1 },
        { q: "Quanto ___ le scarpe?", a: "costano", options: ["costano", "costa", "costi"], en: "How much do the shoes cost?", g: 1 },
        { q: "Vorrei ___ pane.", a: "del", options: ["della", "del", "dei"], en: "I'd like some bread.", g: 2 },
        { q: "Compro ___ mele.", a: "delle", options: ["dei", "della", "delle"], en: "I'm buying some apples.", g: 2 },
        { q: "Vorrei ___ acqua.", a: "dell'", options: ["dell'", "della", "del"], en: "I'd like some water.", g: 2 },
        { q: "Prendo ___ pomodori.", a: "dei", options: ["degli", "dei", "delle"], en: "I'll take some tomatoes.", g: 2 },
        { q: "Vorrei un chilo ___ mele.", a: "di", options: ["da", "a", "di"], en: "I'd like a kilo of apples.", g: 2 },
        { q: "Le scarpe sono ___.", a: "nere", options: ["nero", "nere", "nera"], en: "The shoes are black.", g: 0 },
        { q: "___ scarpe sono care.", a: "Queste", options: ["Questi", "Queste", "Questa"], en: "These shoes are expensive.", g: 0 },
        { q: "___ giacca è bella.", a: "Quella", options: ["Quella", "Quel", "Quelle"], en: "That jacket is nice.", g: 0 },
        { q: "___ pantaloni sono economici.", a: "Quei", options: ["Quegli", "Quelle", "Quei"], en: "Those trousers are cheap.", g: 0 },
        { q: "___ studenti sono americani.", a: "Quegli", options: ["Quei", "Quegli", "Quelli"], en: "Those students are American.", g: 0 },
        { q: "___ albergo è caro.", a: "Quell'", options: ["Quell'", "Quel", "Quello"], en: "That hotel is expensive.", g: 0 },
        { q: "Quanto ___ questi pantaloni?", a: "costano", options: ["costa", "costate", "costano"], en: "How much do these trousers cost?", g: 1 },
        { q: "Vorrei ___ zucchero.", a: "dello", options: ["del", "dello", "della"], en: "I'd like some sugar.", g: 2 },
        { q: "Vorrei un po' ___ pane.", a: "di", options: ["di", "da", "a"], en: "I'd like a bit of bread.", g: 2 },
        { q: "La giacca è ___.", a: "rossa", options: ["rosso", "rossi", "rossa"], en: "The jacket is red.", g: 0 },
        { q: "Ho due magliette ___.", a: "verdi", options: ["verde", "verdi", "verda"], en: "I have two green T-shirts.", g: 0 },
        { q: "Le scarpe? ___ quaranta euro.", a: "Costano", options: ["Costa", "Costate", "Costano"], en: "The shoes? They cost forty euros.", g: 1 },
        { q: "Questa bottiglia d'acqua ___ un euro.", a: "costa", options: ["costa", "costano", "costiamo"], en: "This bottle of water costs one euro.", g: 1 },
        { q: "Quanto ___ un chilo di mele?", a: "costa", options: ["costa", "costano", "costi"], en: "How much does a kilo of apples cost?", g: 1 },
        { q: "Quanto ___ i vestiti al mercato?", a: "costano", options: ["costa", "costano", "costiamo"], en: "How much do clothes cost at the market?", g: 1 },
        { q: "Oggi i pomodori ___ quattro euro al chilo.", a: "costano", options: ["costate", "costa", "costano"], en: "Today the tomatoes cost four euros a kilo.", g: 1 },
        { q: "Il pane ___ tre euro al chilo.", a: "costa", options: ["costi", "costano", "costa"], en: "The bread costs three euros a kilo.", g: 1 },
        { q: "Signora, quanto ___ questo formaggio?", a: "costa", options: ["costano", "costa", "costate"], en: "Madam, how much does this cheese cost?", g: 1 },
        { q: "Le mele verdi ___ due euro e cinquanta.", a: "costano", options: ["costano", "costi", "costa"], en: "The green apples cost two euros fifty.", g: 1 },
        { q: "Un cornetto ___ un euro e venti.", a: "costa", options: ["costa", "costano", "costate"], en: "A croissant costs one euro twenty.", g: 1 },
        { q: "Al mercato compro ___ verdura.", a: "della", options: ["della", "delle", "dello"], en: "At the market I buy some vegetables.", g: 2 },
        { q: "Compro due chili ___ pomodori.", a: "di", options: ["a", "in", "di"], en: "I'm buying two kilos of tomatoes.", g: 2 },
        { q: "Oggi mangio ___ insalata.", a: "dell'", options: ["del", "dello", "dell'"], en: "Today I'm eating some salad.", g: 2 },
        { q: "Abbiamo ___ latte?", a: "del", options: ["dello", "della", "del"], en: "Do we have any milk?", g: 2 },
        { q: "Stasera vengono ___ amici a cena.", a: "degli", options: ["degli", "dei", "delle"], en: "Some friends are coming to dinner this evening.", g: 2 }
      ],
      reading: {
        title: "Al mercato in piazza",
        text: "Ciao Sara!\n\nOggi faccio la spesa al mercato in piazza. È molto economico! Le mele rosse costano due euro al chilo e i pomodori tre euro. Compro anche del pane, del formaggio e una bottiglia di vino.\n\nAl mercato ci sono anche dei vestiti. Questa maglietta bianca costa dieci euro e quei pantaloni neri costano venti euro. Mi piacciono molto! Quelle scarpe verdi sono belle, ma sono care: novanta euro!\n\nVieni anche tu?\nEmma",
        en: "Hi Sara!\n\nToday I'm doing the food shopping at the market in the square. It's very cheap! The red apples cost two euros a kilo and the tomatoes three euros. I'm also buying some bread, some cheese and a bottle of wine.\n\nAt the market there are some clothes too. This white T-shirt costs ten euros and those black trousers cost twenty euros. I like them a lot! Those green shoes are nice, but they are expensive: ninety euros!\n\nAre you coming too?\nEmma",
        questions: [
          { q: "How much do the red apples cost?", options: ["Three euros a kilo", "Two euros a kilo", "Ten euros a kilo"], a: 1 },
          { q: "What else does Emma buy to eat and drink?", options: ["Bread, cheese and wine", "Pasta and water", "Only tomatoes"], a: 0 },
          { q: "How much does the white T-shirt cost?", options: ["Twenty euros", "Ninety euros", "Ten euros"], a: 2 },
          { q: "What does Emma think of the green shoes?", options: ["They are cheap", "They are nice but expensive", "She doesn't like them"], a: 1 },
          { q: "How much do the tomatoes cost?", options: ["Two euros", "Twenty euros", "Three euros"], a: 2 },
          { q: "How much do the black trousers cost?", options: ["Ninety euros", "Twenty euros", "Ten euros"], a: 1 }
        ]
      },
      writing: {
        prompt: "Your flatmate is going to the supermarket. Write a short note saying what you would like, with quantities, and ask the price of one thing.",
        words: [30, 50],
        model: "Ciao Tom! Oggi vai al supermercato? Vorrei del pane, un chilo di mele rosse, dei pomodori e un po' di formaggio. Compri anche una bottiglia d'acqua, per favore? Io pago stasera. Quanto costa quel vino bianco? Grazie!"
      },
      speaking: {
        prompt: "Talk about your shopping habits.",
        points: ["When and where you buy food", "What you usually buy", "Where you buy clothes", "Clothes and colours you like"],
        model: "Faccio la spesa il sabato mattina al mercato. Compro della frutta, delle verdure e del pane. Per i vestiti preferisco i negozi in centro, ma sono cari. Mi piacciono le magliette blu e le scarpe nere."
      },
      roleplay: {
        scenario: "You are at a street market in Italy. Buy some fruit and vegetables: ask the prices, say how much you want and pay.",
        role: "a cheerful stallholder at a fruit and vegetable market",
        starter: "Buongiorno! Prego, che cosa prende oggi?"
      },
      culture: "At the deli counter Italians order in etti: un etto is 100 grams, so due etti di prosciutto is 200 grams of ham. Fare la spesa means food shopping only; shopping for clothes is fare shopping. At market stalls, let the seller pick the fruit rather than touching it yourself."
    },

    /* ----------------------------------------------------------------- 10 */
    {
      id: "a1-10",
      title: "Casa dolce casa",
      subtitle: "Your home, rooms and furniture",
      goals: ["Describe your home and its rooms", "Say where things are", "Combine prepositions with 'the' (nel, sul, al, dal, del)"],
      vocab: [
        ["l'appartamento", "apartment, flat", "Abito in un appartamento in centro.", "I live in an apartment in the centre."],
        ["la stanza", "room", "La mia casa ha cinque stanze.", "My house has five rooms."],
        ["la cucina", "kitchen", "Mangiamo in cucina.", "We eat in the kitchen."],
        ["il bagno", "bathroom", "Scusi, dov'è il bagno?", "Excuse me, where is the bathroom?"],
        ["la camera", "bedroom", "La camera è grande.", "The bedroom is big."],
        ["il soggiorno", "living room", "Il divano è nel soggiorno.", "The sofa is in the living room."],
        ["il giardino", "garden", "Il cane è in giardino.", "The dog is in the garden."],
        ["il balcone", "balcony", "Faccio colazione sul balcone.", "I have breakfast on the balcony."],
        ["la porta", "door", "Le scarpe sono vicino alla porta.", "The shoes are near the door."],
        ["la finestra", "window", "Apro la finestra.", "I'm opening the window."],
        ["il letto", "bed", "Il gatto dorme sul letto.", "The cat sleeps on the bed."],
        ["il divano", "sofa", "Leggo un libro sul divano.", "I'm reading a book on the sofa."],
        ["la sedia", "chair", "Ci sono quattro sedie in cucina.", "There are four chairs in the kitchen."],
        ["l'armadio", "wardrobe", "I vestiti sono nell'armadio.", "The clothes are in the wardrobe."],
        ["il frigorifero", "fridge", "Il latte è nel frigorifero.", "The milk is in the fridge."],
        ["vedere", "to see", "Dalla finestra vedo la piazza.", "From the window I can see the square."],
        ["sopra", "above, on top of", "Il libro è sopra il tavolo.", "The book is on top of the table."],
        ["sotto", "under", "Il gatto è sotto il letto.", "The cat is under the bed."],
        ["accanto a", "next to", "Il bagno è accanto alla cucina.", "The bathroom is next to the kitchen."],
        ["davanti a", "in front of", "Il divano è davanti alla finestra.", "The sofa is in front of the window."],
        ["dietro", "behind", "Il giardino è dietro la casa.", "The garden is behind the house."],
        ["tra", "between", "Il bagno è tra la cucina e la camera.", "The bathroom is between the kitchen and the bedroom."]
      ],
      grammar: [
        {
          h: "Preposition + the: al, dal, del, nel, sul",
          body: "When the prepositions **a** (*to, at*), **da** (*from*), **di** (*of*), **in** (*in*) and **su** (*on*) come before a word for *the*, the two fuse into one word. You already met this with **di** in Unit 9 (**del pane**) and in the time phrases **alle otto** and **all'una**. Notice that **in** changes to **ne-** and **di** to **de-**.\n\nThe ending is always the article you would use anyway: **il tavolo** gives **sul tavolo**, **l'armadio** gives **nell'armadio**, **la finestra** gives **dalla finestra**. The prepositions **con**, **per** and **tra** stay separate: **con il cane**.",
          table: [
            ["a", "al, allo, all', alla", "ai, agli, alle"],
            ["da", "dal, dallo, dall', dalla", "dai, dagli, dalle"],
            ["di", "del, dello, dell', della", "dei, degli, delle"],
            ["in", "nel, nello, nell', nella", "nei, negli, nelle"],
            ["su", "sul, sullo, sull', sulla", "sui, sugli, sulle"]
          ],
          tcols: "iii",
          examples: [
            ["Il gatto dorme sul divano.", "The cat sleeps on the sofa."],
            ["I vestiti sono nell'armadio.", "The clothes are in the wardrobe."],
            ["Torno dall'ufficio alle sei.", "I get back from the office at six."],
            ["La camera dei miei figli è grande.", "My children's bedroom is big."]
          ]
        },
        {
          h: "Saying where things are",
          body: "Some location words are followed directly by the noun: **sopra il tavolo**, **sotto il letto**, **dietro la casa**. Others need **a**, which then fuses with the article: **accanto al divano**, **davanti alla finestra**, **vicino alla porta**.\n\n**Su** means *on* (touching the surface), and **tra** means *between*.",
          table: [
            ["su", "on", "sul tavolo"],
            ["sopra", "above, on top of", "sopra il letto"],
            ["sotto", "under", "sotto la sedia"],
            ["dietro", "behind", "dietro la porta"],
            ["accanto a", "next to", "accanto al frigorifero"],
            ["davanti a", "in front of", "davanti alla casa"],
            ["vicino a", "near", "vicino alla stazione"],
            ["tra", "between", "tra la porta e la finestra"]
          ],
          tcols: "iei",
          examples: [
            ["Il bagno è accanto alla camera.", "The bathroom is next to the bedroom."],
            ["Le scarpe sono sotto il letto.", "The shoes are under the bed."],
            ["C'è una sedia davanti alla finestra.", "There is a chair in front of the window."]
          ]
        },
        {
          h: "In cucina, in bagno: rooms without the article",
          body: "With the rooms of a house Italians often use plain **in**, with no article: **in cucina**, **in bagno**, **in camera**, **in giardino**. The fused form is used when the room is described more precisely: **nella mia camera**, **nel bagno grande**. With **soggiorno** both **in soggiorno** and **nel soggiorno** are common.",
          examples: [
            ["Mangiamo sempre in cucina.", "We always eat in the kitchen."],
            ["Marco è in bagno.", "Marco is in the bathroom."],
            ["Nella mia camera ci sono due finestre.", "In my bedroom there are two windows."]
          ]
        }
      ],
      phrases: [
        ["Il gatto dorme sul divano.", "The cat sleeps on the sofa."],
        ["I libri sono sul tavolo.", "The books are on the table."],
        ["Il bagno è accanto alla camera.", "The bathroom is next to the bedroom."],
        ["Abito in un appartamento in centro.", "I live in an apartment in the centre."],
        ["Il latte è nel frigorifero.", "The milk is in the fridge."],
        ["Nel soggiorno ci sono due finestre.", "In the living room there are two windows."],
        ["Il giardino è dietro la casa.", "The garden is behind the house."],
        ["I vestiti sono nell'armadio.", "The clothes are in the wardrobe."],
        ["Torno dall'ufficio alle sei.", "I get back from the office at six."],
        ["C'è una sedia davanti alla finestra.", "There is a chair in front of the window."],
        ["Il cane dorme sotto il tavolo.", "The dog sleeps under the table."],
        ["Mia sorella studia in camera.", "My sister studies in the bedroom."],
        ["La cucina è accanto al soggiorno.", "The kitchen is next to the living room."],
        ["Ci sono tre sedie sul balcone.", "There are three chairs on the balcony."],
        ["La nonna fa colazione in giardino.", "Grandma has breakfast in the garden."],
        ["Il mio appartamento ha quattro stanze.", "My apartment has four rooms."]
      ],
      dialogue: {
        title: "Il nuovo appartamento",
        setting: "Tom shows Giulia around his new apartment in Bologna.",
        lines: [
          ["Giulia", "Che bello il tuo appartamento, Tom! Quante stanze ci sono?", "Your apartment is lovely, Tom! How many rooms are there?"],
          ["Tom", "Grazie! Ci sono tre stanze: il soggiorno, la camera e la cucina.", "Thanks! There are three rooms: the living room, the bedroom and the kitchen."],
          ["Giulia", "E il bagno dov'è?", "And where is the bathroom?"],
          ["Tom", "È accanto alla camera, a destra.", "It's next to the bedroom, on the right."],
          ["Giulia", "Il soggiorno è molto grande. Mi piace quel divano!", "The living room is very big. I like that sofa!"],
          ["Tom", "Anche a me! Il mio gatto dorme sempre sul divano.", "Me too! My cat always sleeps on the sofa."],
          ["Giulia", "Hai un gatto? Dov'è?", "You have a cat? Where is it?"],
          ["Tom", "È nella camera, sotto il letto.", "It's in the bedroom, under the bed."],
          ["Giulia", "C'è anche un balcone?", "Is there a balcony too?"],
          ["Tom", "Sì, è davanti alla cucina. La mattina faccio colazione sul balcone.", "Yes, it's in front of the kitchen. In the morning I have breakfast on the balcony."],
          ["Giulia", "E dalla finestra vedi la piazza!", "And from the window you can see the square!"],
          ["Tom", "Sì, è bella! Prendiamo un caffè in cucina?", "Yes, it's beautiful! Shall we have a coffee in the kitchen?"]
        ],
        questions: [
          { q: "Where is the bathroom?", options: ["Next to the bedroom", "Next to the kitchen", "In front of the living room"], a: 0 },
          { q: "Where is the cat right now?", options: ["On the sofa", "On the balcony", "Under the bed"], a: 2 },
          { q: "Where does Tom have breakfast in the morning?", options: ["In the kitchen", "On the balcony", "In the living room"], a: 1 },
          { q: "How many rooms does Tom say his apartment has?", options: ["Two", "Four", "Three"], a: 2 },
          { q: "Where is the balcony?", options: ["Next to the living room", "Behind the bedroom", "In front of the kitchen"], a: 2 },
          { q: "Which piece of furniture in the living room does Giulia like?", options: ["The chairs", "The table", "The sofa"], a: 2 }
        ]
      },
      drills: [
        { q: "Il gatto è ___ divano.", a: "sul", options: ["sulla", "sul", "sullo"], en: "The cat is on the sofa.", g: 0 },
        { q: "Il latte è ___ frigorifero.", a: "nel", options: ["nel", "nello", "nella"], en: "The milk is in the fridge.", g: 0, also: ["in"] },
        { q: "I vestiti sono ___ armadio.", a: "nell'", options: ["nel", "nello", "nell'"], en: "The clothes are in the wardrobe.", g: 0 },
        { q: "Stasera vado ___ cinema.", a: "al", options: ["allo", "al", "alla"], en: "Tonight I'm going to the cinema.", g: 0 },
        { q: "Il bagno è accanto ___ cucina.", a: "alla", options: ["alla", "al", "alle"], en: "The bathroom is next to the kitchen." },
        { q: "Torno ___ ufficio alle sei.", a: "dall'", options: ["dal", "dallo", "dall'"], en: "I get back from the office at six.", g: 0 },
        { q: "La camera ___ miei figli è grande.", a: "dei", options: ["degli", "dei", "delle"], en: "My children's bedroom is big.", g: 0 },
        { q: "I libri sono ___ sedie.", a: "sulle", options: ["sulle", "sugli", "sui"], en: "The books are on the chairs.", g: 0 },
        { q: "Il libro ___ studente è sul tavolo.", a: "dello", options: ["del", "dell'", "dello"], en: "The student's book is on the table.", g: 0 },
        { q: "La finestra ___ soggiorno è grande.", a: "del", options: ["dello", "del", "della"], en: "The living-room window is big.", g: 0 },
        { q: "Il gatto dorme ___ il letto.", a: "sotto", options: ["sotto", "accanto", "davanti"], en: "The cat sleeps under the bed.", g: 1 },
        { q: "Mangiamo ___ cucina.", a: "in", options: ["nel", "a", "in"], en: "We eat in the kitchen.", g: 2, also: ["nella"] },
        { q: "Faccio colazione ___ balcone.", a: "sul", options: ["sullo", "sul", "sulla"], en: "I have breakfast on the balcony.", g: 0, typed: false },
        { q: "Il divano è ___ soggiorno.", a: "nel", options: ["nel", "nella", "nello"], en: "The sofa is in the living room.", g: 0, also: ["in"] },
        { q: "Il bagno è vicino ___ camera.", a: "alla", options: ["al", "allo", "alla"], en: "The bathroom is near the bedroom." },
        { q: "Il tavolo è davanti ___ divano.", a: "al", options: ["allo", "al", "alla"], en: "The table is in front of the sofa." },
        { q: "___ finestra vedo il giardino.", a: "Dalla", options: ["Dalla", "Dal", "Dallo"], en: "From the window I can see the garden.", g: 0 },
        { q: "La porta ___ bagno è a destra.", a: "del", options: ["della", "dello", "del"], en: "The bathroom door is on the right.", g: 0 },
        { q: "I libri ___ studenti sono qui.", a: "degli", options: ["dei", "degli", "delle"], en: "The students' books are here.", g: 0 },
        { q: "I vestiti sono ___ armadi.", a: "negli", options: ["negli", "nei", "nelle"], en: "The clothes are in the wardrobes.", g: 0 },
        { q: "Il giardino è ___ la casa.", a: "dietro", options: ["accanto", "vicino", "dietro"], en: "The garden is behind the house.", g: 1 },
        { q: "Il bagno è ___ la cucina e la camera.", a: "tra", options: ["accanto", "tra", "davanti"], en: "The bathroom is between the kitchen and the bedroom.", g: 1 },
        { q: "Le scarpe sono ___ la sedia.", a: "sotto", options: ["dietro", "sotto", "tra"], en: "The shoes are under the chair.", g: 1 },
        { q: "Il cane dorme ___ alla porta.", a: "davanti", options: ["sotto", "tra", "davanti"], en: "The dog sleeps in front of the door.", g: 1 },
        { q: "Il frigorifero è ___ alla finestra.", a: "accanto", options: ["sopra", "dietro", "accanto"], en: "The fridge is next to the window.", g: 1 },
        { q: "La farmacia è ___ alla stazione.", a: "vicino", options: ["vicino", "sotto", "tra"], en: "The pharmacy is near the station.", g: 1 },
        { q: "Il gatto dorme ___ l'armadio.", a: "sopra", options: ["tra", "davanti", "sopra"], en: "The cat sleeps on top of the wardrobe.", g: 1 },
        { q: "Il pane è ___ tavolo.", a: "sul", options: ["sul", "sotto", "tra"], en: "The bread is on the table.", g: 1 },
        { q: "Il cane è ___ alla nonna.", a: "accanto", options: ["dietro", "sotto", "accanto"], en: "The dog is next to grandma.", g: 1 },
        { q: "Il gatto gioca ___ il tavolo.", a: "sotto", options: ["sotto", "accanto", "vicino"], en: "The cat plays under the table.", g: 1 },
        { q: "Il libro è ___ sedia.", a: "sulla", options: ["sotto", "tra", "sulla"], en: "The book is on the chair.", g: 1 },
        { q: "La mattina mio padre è sempre ___ bagno.", a: "in", options: ["nella", "in", "allo"], en: "In the morning my father is always in the bathroom.", g: 2 },
        { q: "Leggo un libro ___ camera.", a: "in", options: ["alla", "nel", "in"], en: "I read a book in the bedroom.", g: 2, also: ["nella"] },
        { q: "___ mia camera c'è un letto grande.", a: "Nella", options: ["Nel", "Nella", "In"], en: "In my bedroom there is a big bed.", g: 2 },
        { q: "___ nostro giardino c'è un tavolo.", a: "Nel", options: ["Nello", "In", "Nel"], en: "In our garden there is a table.", g: 2 },
        { q: "Dopo cena vado ___ camera.", a: "in", options: ["nel", "allo", "in"], en: "After dinner I go to the bedroom.", g: 2 },
        { q: "La nonna è ___ giardino con il cane.", a: "in", options: ["nella", "in", "allo"], en: "Grandma is in the garden with the dog.", g: 2, also: ["nel"] },
        { q: "___ mio appartamento ci sono tre stanze.", a: "Nel", options: ["Nello", "In", "Nel"], en: "In my apartment there are three rooms.", g: 2 }
      ],
      reading: {
        title: "Un appartamento in centro",
        text: "Appartamento grande in centro, vicino alla stazione. Ci sono quattro stanze: un soggiorno, una cucina e due camere. Il bagno è tra le due camere.\n\nNel soggiorno ci sono un divano, un tavolo e sei sedie. In cucina c'è un frigorifero grande. Nelle camere ci sono i letti e gli armadi.\n\nDavanti al soggiorno c'è un balcone: dal balcone vedi la piazza. Dietro la casa c'è un giardino.\n\nIl supermercato è accanto alla casa e la fermata dell'autobus è davanti alla porta.",
        en: "Large apartment in the centre, near the station. There are four rooms: a living room, a kitchen and two bedrooms. The bathroom is between the two bedrooms.\n\nIn the living room there are a sofa, a table and six chairs. In the kitchen there is a big fridge. In the bedrooms there are the beds and the wardrobes.\n\nIn front of the living room there is a balcony: from the balcony you can see the square. Behind the house there is a garden.\n\nThe supermarket is next to the house and the bus stop is in front of the door.",
        questions: [
          { q: "How many bedrooms are there?", options: ["Two", "Three", "Four"], a: 0 },
          { q: "Where is the bathroom?", options: ["Next to the kitchen", "In front of the living room", "Between the two bedrooms"], a: 2 },
          { q: "What can you see from the balcony?", options: ["The garden", "The square", "The station"], a: 1 },
          { q: "What is next to the house?", options: ["The bus stop", "The station", "The supermarket"], a: 2 },
          { q: "Where is the garden?", options: ["Behind the house", "Next to the station", "In front of the living room"], a: 0 },
          { q: "Where is the apartment?", options: ["In the centre, near the museum", "Outside the city, near the station", "In the centre, near the station"], a: 2 }
        ]
      },
      writing: {
        prompt: "Write a short email to an Italian friend describing your home. Say what kind of home it is, which rooms there are and where one or two things are.",
        words: [30, 50],
        model: "Ciao Luca! Abito in un appartamento vicino al centro. Ci sono tre stanze: la cucina, il soggiorno e la camera. Nel soggiorno c'è un divano davanti alla finestra. Il bagno è accanto alla camera. Non c'è un giardino, ma c'è un balcone."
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
      culture: "In Italian buildings the ground floor is il piano terra, so il primo piano (first floor) is one flight up. In a bar or restaurant the polite way to ask for the toilet is Scusi, dov'è il bagno?"
    },

    /* ----------------------------------------------------------------- 11 */
    {
      id: "a1-11",
      title: "Devo, posso, voglio",
      subtitle: "Plans, invitations, dates and weather",
      goals: ["Say what you must, can and want to do", "Invite someone and accept or refuse politely", "Say the date and name the months", "Talk about the weather"],
      vocab: [
        ["dovere", "to have to, must", "Devo lavorare domani.", "I have to work tomorrow."],
        ["potere", "can, to be able to", "Posso aprire la finestra?", "Can I open the window?"],
        ["volere", "to want", "Voglio parlare bene l'italiano.", "I want to speak Italian well."],
        ["la festa", "party", "Sabato c'è una festa a casa mia.", "On Saturday there's a party at my place."],
        ["il compleanno", "birthday", "Domani è il mio compleanno.", "Tomorrow is my birthday."],
        ["il regalo", "present, gift", "Compro un regalo per mia madre.", "I'm buying a present for my mother."],
        ["portare", "to bring", "Porto una bottiglia di vino.", "I'll bring a bottle of wine."],
        ["il mese", "month", "Un anno ha dodici mesi.", "A year has twelve months."],
        ["l'estate", "summer", "In estate andiamo al mare.", "In summer we go to the seaside."],
        ["l'inverno", "winter", "In inverno sto spesso a casa.", "In winter I often stay at home."],
        ["il tempo", "weather", "Che tempo fa oggi?", "What's the weather like today?"],
        ["piovere", "to rain", "Oggi piove.", "It's raining today."],
        ["caldo", "hot", "Oggi fa caldo.", "It's hot today."],
        ["freddo", "cold", "In inverno fa freddo.", "It's cold in winter."],
        ["il mare", "sea, seaside", "Il mare è bello.", "The sea is beautiful."],
        ["le vacanze", "holidays, vacation", "Ad agosto sono in vacanza.", "In August I'm on holiday."],
        ["libero", "free", "Sei libero sabato sera?", "Are you free on Saturday evening?"],
        ["impegnato", "busy", "Domani sono impegnato.", "I'm busy tomorrow."],
        ["insieme", "together", "Ceniamo insieme?", "Shall we have dinner together?"],
        ["mi dispiace", "I'm sorry", "Mi dispiace, non posso.", "I'm sorry, I can't."],
        ["volentieri", "gladly, with pleasure", "Vieni con noi? - Volentieri!", "Are you coming with us? - Gladly!"],
        ["d'accordo", "OK, agreed", "D'accordo, a sabato!", "OK, see you on Saturday!"]
      ],
      grammar: [
        {
          h: "Dovere, potere, volere + infinitive",
          body: "These three verbs say that you *must*, *can* or *want to* do something. They are irregular, and they are followed directly by a second verb in the infinitive, with nothing in between: **Devo lavorare**, **Posso venire**, **Voglio dormire**. The table shows **dovere**, **potere** and **volere** in that order.\n\nTo ask for something politely, **vorrei** (*I would like*) is softer than **voglio**. Use **Posso ...?** to ask permission and **Vuoi ...?** to invite a friend. **Non devo** usually means *I don't have to*.",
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
          examples: [
            ["Vuoi venire al cinema stasera?", "Do you want to come to the cinema tonight?"],
            ["Mi dispiace, non posso: devo studiare.", "I'm sorry, I can't: I have to study."],
            ["Possiamo cenare insieme domani.", "We can have dinner together tomorrow."],
            ["I miei amici vogliono andare al mare.", "My friends want to go to the seaside."]
          ]
        },
        {
          h: "Months and dates",
          body: "The months are written with a small letter. For dates Italian uses **il** + an ordinary number + the month: **il cinque maggio** (*the fifth of May*). Only the first of the month is different: **il primo maggio**. Before **otto** and **undici** the article is **l'**: **l'otto marzo**, **l'undici giugno**.\n\nTo say *in* a month use **a** (or **in**): **a maggio**, **ad agosto**. Dates are written day first: 15/6 is **il quindici giugno**.",
          table: [
            ["gennaio", "febbraio", "marzo"],
            ["aprile", "maggio", "giugno"],
            ["luglio", "agosto", "settembre"],
            ["ottobre", "novembre", "dicembre"]
          ],
          tcols: "iii",
          examples: [
            ["Che giorno è oggi? - È il tre ottobre.", "What's the date today? - It's the third of October."],
            ["Il mio compleanno è il dodici marzo.", "My birthday is on the twelfth of March."],
            ["A luglio andiamo in vacanza.", "In July we go on holiday."],
            ["La festa è il primo giugno.", "The party is on the first of June."]
          ]
        },
        {
          h: "The weather",
          body: "To ask about the weather say **Che tempo fa?** Many answers use **fa** (from *fare*): **Fa caldo**, **Fa freddo**, **Fa bel tempo**. Others use **c'è**: **C'è il sole**, **C'è vento**. Rain and snow have their own verbs, used only in the *lui/lei* form: **piove**, **nevica**.",
          table: [
            ["Fa caldo.", "It's hot."],
            ["Fa freddo.", "It's cold."],
            ["Fa bel tempo.", "The weather is nice."],
            ["Fa brutto tempo.", "The weather is bad."],
            ["C'è il sole.", "It's sunny."],
            ["C'è vento.", "It's windy."],
            ["Piove.", "It's raining."],
            ["Nevica.", "It's snowing."]
          ],
          tcols: "ie",
          examples: [
            ["Che tempo fa a Roma?", "What's the weather like in Rome?"],
            ["Oggi fa freddo e piove.", "Today it's cold and it's raining."],
            ["In estate fa molto caldo.", "In summer it's very hot."]
          ]
        }
      ],
      phrases: [
        ["Vuoi venire al cinema stasera?", "Do you want to come to the cinema tonight?"],
        ["Mi dispiace, non posso.", "I'm sorry, I can't."],
        ["Stasera devo lavorare.", "I have to work tonight."],
        ["Possiamo cenare insieme sabato?", "Can we have dinner together on Saturday?"],
        ["Che tempo fa oggi?", "What's the weather like today?"],
        ["Oggi fa freddo e piove.", "Today it's cold and it's raining."],
        ["Il mio compleanno è il dodici marzo.", "My birthday is on the twelfth of March."],
        ["Ad agosto andiamo al mare.", "In August we're going to the seaside."],
        ["Volete venire alla mia festa?", "Do you (plural) want to come to my party?"],
        ["Sei libero domenica pomeriggio?", "Are you free on Sunday afternoon?"],
        ["Devo studiare, ma domani sono libero.", "I have to study, but tomorrow I'm free."],
        ["Vuoi fare una passeggiata insieme?", "Do you want to go for a walk together?"],
        ["Sabato sono impegnata, mi dispiace.", "I'm busy on Saturday, I'm sorry."],
        ["A dicembre fa freddo e nevica.", "In December it's cold and it snows."],
        ["Il compleanno di mio padre è a maggio.", "My father's birthday is in May."],
        ["Oggi c'è vento e fa brutto tempo.", "Today it's windy and the weather is bad."]
      ],
      dialogue: {
        title: "Una festa di compleanno",
        setting: "Giulia invites Tom to her birthday party.",
        lines: [
          ["Giulia", "Ciao, Tom! Sei libero sabato sera?", "Hi, Tom! Are you free on Saturday evening?"],
          ["Tom", "Sabato... che giorno è? Il quattordici?", "Saturday... what's the date? The fourteenth?"],
          ["Giulia", "No, è il quindici giugno. È il mio compleanno e faccio una festa!", "No, it's the fifteenth of June. It's my birthday and I'm having a party!"],
          ["Tom", "Che bello! Vengo volentieri. Dov'è la festa?", "How lovely! I'd love to come. Where is the party?"],
          ["Giulia", "A casa mia, in giardino. A giugno fa caldo la sera.", "At my place, in the garden. In June it's warm in the evening."],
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
          { q: "What date does Tom first think Saturday is?", options: ["The fifteenth", "The twelfth", "The fourteenth"], a: 2 },
          { q: "What does Giulia say about the evenings in June?", options: ["It often rains", "It's cold", "It's hot"], a: 2 },
          { q: "What time can Tom come to the party?", options: ["At seven", "At eight", "At nine"], a: 1 }
        ]
      },
      drills: [
        { q: "Io ___ lavorare domani.", a: "devo", options: ["devi", "devo", "deve"], en: "I have to work tomorrow.", g: 0 },
        { q: "Tu ___ venire alla festa?", a: "puoi", options: ["puoi", "può", "posso"], en: "Can you come to the party?", g: 0 },
        { q: "Marco non ___ uscire stasera.", a: "può", options: ["puoi", "possono", "può"], en: "Marco can't go out tonight.", g: 0 },
        { q: "Noi ___ andare al mare.", a: "vogliamo", options: ["volete", "vogliamo", "vogliono"], en: "We want to go to the seaside.", g: 0 },
        { q: "Voi ___ studiare molto.", a: "dovete", options: ["dovete", "dobbiamo", "devono"], en: "You (plural) have to study a lot.", g: 0 },
        { q: "I miei amici ___ venire sabato.", a: "possono", options: ["possiamo", "potete", "possono"], en: "My friends can come on Saturday.", g: 0 },
        { q: "Tu che cosa ___ fare stasera?", a: "vuoi", options: ["vuole", "vuoi", "voglio"], en: "What do you want to do tonight?", g: 0 },
        { q: "Loro ___ comprare un regalo.", a: "vogliono", options: ["vogliono", "vogliamo", "vuole"], en: "They want to buy a present.", g: 0 },
        { q: "Voglio ___ bene l'italiano.", a: "parlare", options: ["parlo", "parla", "parlare"], en: "I want to speak Italian well.", g: 0 },
        { q: "Il mio compleanno è ___ otto maggio.", a: "l'", options: ["il", "l'", "lo"], en: "My birthday is on the eighth of May.", g: 1 },
        { q: "Oggi ___ caldo.", a: "fa", options: ["fa", "ha", "sta"], en: "It's hot today.", g: 2 },
        { q: "Andiamo in vacanza ___ agosto.", a: "ad", options: ["al", "su", "ad"], en: "We go on holiday in August.", g: 1 },
        { q: "Tu ___ studiare stasera?", a: "devi", options: ["devo", "devi", "deve"], en: "Do you have to study tonight?", g: 0 },
        { q: "Giulia ___ lavorare sabato.", a: "deve", options: ["deve", "devi", "devono"], en: "Giulia has to work on Saturday.", g: 0 },
        { q: "Noi ___ comprare un regalo.", a: "dobbiamo", options: ["dovete", "doviamo", "dobbiamo"], en: "We have to buy a present.", g: 0 },
        { q: "Io non ___ venire, mi dispiace.", a: "posso", options: ["puoi", "posso", "può"], en: "I can't come, I'm sorry.", g: 0 },
        { q: "Noi ___ cenare insieme domani.", a: "possiamo", options: ["possiamo", "potiamo", "potete"], en: "We can have dinner together tomorrow.", g: 0 },
        { q: "Io ___ fare una festa.", a: "voglio", options: ["vuoi", "volo", "voglio"], en: "I want to have a party.", g: 0 },
        { q: "Giulia ___ andare in vacanza.", a: "vuole", options: ["vuoi", "vuole", "vogliono"], en: "Giulia wants to go on holiday.", g: 0 },
        { q: "La festa è ___ primo giugno.", a: "il", options: ["il", "l'", "lo"], en: "The party is on the first of June.", g: 1 },
        { q: "Che tempo ___ oggi?", a: "fa", options: ["ha", "fa", "sta"], en: "What's the weather like today?", g: 2 },
        { q: "Oggi ___ il sole.", a: "c'è", options: ["ci sono", "ha", "c'è"], en: "It's sunny today.", g: 2 },
        { q: "Il compleanno di mia sorella è il venti ___.", a: "aprile", options: ["aprile", "maggio", "agosto"], en: "My sister's birthday is on the twentieth of April.", g: 1 },
        { q: "Oggi è il ___ marzo.", a: "primo", options: ["primo", "prima", "uno"], en: "Today is the first of March.", g: 1 },
        { q: "Le vacanze cominciano ___ luglio.", a: "a", options: ["al", "a", "ad"], en: "The holidays start in July.", g: 1 },
        { q: "Il primo mese dell'anno è ___.", a: "gennaio", options: ["febbraio", "gennaio", "dicembre"], en: "The first month of the year is January.", g: 1 },
        { q: "A ___ in Italia fa molto caldo.", a: "luglio", options: ["gennaio", "marzo", "luglio"], en: "In July it's very hot in Italy.", g: 1 },
        { q: "Il compleanno di Marco è il ___ novembre.", a: "nove", options: ["novo", "nono", "nove"], en: "Marco's birthday is on the ninth of November.", g: 1 },
        { q: "La festa di Luca è il trenta ___.", a: "settembre", options: ["novembre", "ottobre", "settembre"], en: "Luca's party is on the thirtieth of September.", g: 1 },
        { q: "Sabato è il ___ giugno.", a: "due", options: ["primo", "secondo", "due"], en: "Saturday is the second of June.", g: 1 },
        { q: "Dicembre è un ___ freddo.", a: "mese", options: ["mese", "anno", "giorno"], en: "December is a cold month.", g: 1 },
        { q: "A gennaio ___ freddo.", a: "fa", options: ["ha", "va", "fa"], en: "In January it's cold.", g: 2 },
        { q: "In Inghilterra ___ molto.", a: "piove", options: ["piove", "fa", "nevica"], en: "In England it rains a lot.", g: 2 },
        { q: "Oggi fa ___ tempo: c'è il sole.", a: "bel", options: ["brutto", "bel", "bello"], en: "The weather is nice today: it's sunny.", g: 2 },
        { q: "Piove e c'è vento: fa ___ tempo.", a: "brutto", options: ["caldo", "brutto", "bel"], en: "It's raining and it's windy: the weather is bad.", g: 2 },
        { q: "Ad agosto fa molto ___.", a: "caldo", options: ["freddo", "calda", "caldo"], en: "In August it's very hot.", g: 2 },
        { q: "In estate fa caldo, in inverno fa ___.", a: "freddo", options: ["caldo", "freddo", "fredda"], en: "In summer it's hot, in winter it's cold.", g: 2 },
        { q: "Oggi non ___: possiamo fare una passeggiata.", a: "piove", options: ["piovo", "piovi", "piove"], en: "It isn't raining today: we can go for a walk.", g: 2 },
        { q: "Che ___ fa al mare?", a: "tempo", options: ["ora", "giorno", "tempo"], en: "What's the weather like at the seaside?", g: 2 },
        { q: "Oggi c'è il ___: andiamo al mare!", a: "sole", options: ["sole", "caldo", "vento"], en: "It's sunny today: let's go to the seaside!", g: 2 }
      ],
      reading: {
        title: "Un invito",
        text: "Ciao Emma!\n\nSabato quindici giugno è il mio compleanno e voglio fare una festa a casa mia, in giardino. Vuoi venire? Puoi portare anche tua sorella.\n\nLa festa comincia alle otto. Non devi portare un regalo, ma puoi portare un dolce o una bottiglia di vino. Fa molto caldo a giugno, ma la festa è la sera.\n\nDomenica voglio andare al mare con Tom. Sei libera? Possiamo andare insieme.\n\nA presto,\nGiulia",
        en: "Hi Emma!\n\nSaturday the fifteenth of June is my birthday and I want to have a party at my place, in the garden. Do you want to come? You can bring your sister too.\n\nThe party starts at eight. You don't have to bring a present, but you can bring a dessert or a bottle of wine. It's very hot in June, but the party is in the evening.\n\nOn Sunday I want to go to the seaside with Tom. Are you free? We can go together.\n\nSee you soon,\nGiulia",
        questions: [
          { q: "When is Giulia's birthday?", options: ["15 June", "15 July", "16 June"], a: 0 },
          { q: "Who can Emma bring to the party?", options: ["Tom", "A friend", "Her sister"], a: 2 },
          { q: "What can Emma bring?", options: ["A present", "A dessert or a bottle of wine", "Nothing at all"], a: 1 },
          { q: "What does Giulia want to do on Sunday?", options: ["Go to the seaside", "Stay at home", "Have another party"], a: 0 },
          { q: "What time does the party start?", options: ["At eight", "At seven", "At ten"], a: 0 },
          { q: "Who does Giulia want to go to the seaside with on Sunday?", options: ["Her mother", "Tom", "Emma's sister"], a: 1 }
        ]
      },
      writing: {
        prompt: "An Italian friend has invited you to a party on Saturday, but you cannot go. Write a short reply: thank them, say why you can't come and suggest doing something together on another day.",
        words: [30, 50],
        model: "Ciao Giulia, grazie! Mi dispiace, sabato non posso venire: devo lavorare la sera. Sei libera domenica? Possiamo pranzare insieme in centro o andare al mare. Voglio portare un regalo per il tuo compleanno! D'accordo?"
      },
      speaking: {
        prompt: "Talk about your birthday and your plans.",
        points: ["The date of your birthday", "What you want to do for it", "What you must and can do this weekend", "Your plans for the summer"],
        model: "Il mio compleanno è il tre ottobre. Voglio fare una festa a casa con i miei amici. Sabato devo fare la spesa, ma domenica posso uscire. Ad agosto voglio andare al mare."
      },
      roleplay: {
        scenario: "An Italian friend invites you to dinner. You can't make the first day they suggest, so explain why, propose another day and agree on a time.",
        role: "an Italian friend who wants to organise a dinner at home",
        starter: "Ciao! Sei libero sabato sera? Vuoi venire a cena a casa mia?"
      },
      culture: "The fifteenth of August is Ferragosto, the peak of the Italian summer holidays: many shops, offices and restaurants in the cities close, and half the country is at the seaside. When you are invited to dinner, it is usual to bring wine or a dessert."
    },

    /* ----------------------------------------------------------------- 12 */
    {
      id: "a1-12",
      title: "Che cosa hai fatto?",
      subtitle: "Talking about the past",
      goals: ["Say what you did yesterday or last week", "Form the passato prossimo with avere and essere", "Use common time expressions for the past"],
      vocab: [
        ["ieri", "yesterday", "Ieri ho lavorato molto.", "Yesterday I worked a lot."],
        ["ieri sera", "yesterday evening, last night", "Ieri sera ho guardato un film.", "Last night I watched a film."],
        ["stamattina", "this morning", "Stamattina ho fatto colazione al bar.", "This morning I had breakfast at the café."],
        ["la settimana scorsa", "last week", "La settimana scorsa sono andato a Roma.", "Last week I went to Rome."],
        ["l'anno scorso", "last year", "L'anno scorso siamo stati in Italia.", "Last year we were in Italy."],
        ["fa", "ago", "Sono arrivato due giorni fa.", "I arrived two days ago."],
        ["già", "already", "Ho già mangiato.", "I have already eaten."],
        ["non ... ancora", "not yet", "Non ho ancora finito.", "I haven't finished yet."],
        ["partire", "to leave, to depart", "Il treno è partito alle otto.", "The train left at eight."],
        ["arrivare", "to arrive", "Siamo arrivati ieri.", "We arrived yesterday."],
        ["restare", "to stay, to remain", "Sono restata a casa.", "I stayed at home."],
        ["visitare", "to visit (a place)", "Abbiamo visitato il museo.", "We visited the museum."],
        ["incontrare", "to meet", "Ho incontrato un'amica in centro.", "I met a friend in the centre."],
        ["il viaggio", "trip, journey", "Ho fatto un viaggio in Francia.", "I took a trip to France."],
        ["il biglietto", "ticket", "Ho comprato i biglietti.", "I bought the tickets."],
        ["la foto", "photo", "Ho fatto molte foto.", "I took a lot of photos."],
        ["stanco", "tired", "Oggi sono stanca.", "I'm tired today."],
        ["divertente", "fun, entertaining", "La festa è stata divertente.", "The party was fun."],
        ["quando", "when", "Quando sei arrivato?", "When did you arrive?"],
        ["perché", "why; because", "Perché sei restato a casa?", "Why did you stay at home?"]
      ],
      grammar: [
        {
          h: "The passato prossimo with avere",
          body: "To talk about finished actions in the past, Italian uses the **passato prossimo**. It has two parts: the present of **avere** + the *past participle* of the main verb. Make the participle by changing **-are** to **-ato**, **-ere** to **-uto** and **-ire** to **-ito**: **parlare, parlato**; **avere, avuto**; **dormire, dormito**.\n\nThis one tense translates both *I ate* and *I have eaten*. For the negative, **non** goes before *avere*: **Non ho mangiato**. With *avere* the participle never changes.",
          table: [
            ["io", "ho mangiato", "I ate / I have eaten"],
            ["tu", "hai mangiato", "you ate"],
            ["lui / lei / Lei", "ha mangiato", "he / she ate"],
            ["noi", "abbiamo mangiato", "we ate"],
            ["voi", "avete mangiato", "you (plural) ate"],
            ["loro", "hanno mangiato", "they ate"]
          ],
          tcols: "sie",
          verb: ["mangiare"],
          examples: [
            ["Ieri ho studiato molto.", "Yesterday I studied a lot."],
            ["Hai dormito bene?", "Did you sleep well?"],
            ["Abbiamo comprato i biglietti.", "We bought the tickets."],
            ["Non ho capito.", "I didn't understand."]
          ]
        },
        {
          h: "The passato prossimo with essere",
          body: "A group of verbs forms the past with **essere** instead of *avere*. They are mostly verbs of movement or of staying: **andare, arrivare, partire, tornare, uscire, restare, stare** and **essere** itself.\n\nWith *essere* the participle behaves like an adjective and agrees with the subject: **-o** for one male, **-a** for one female, **-i** for several people, **-e** for several females. So a man says **sono andato** and a woman says **sono andata**.",
          table: [
            ["io", "sono andato / andata", "I went"],
            ["tu", "sei andato / andata", "you went"],
            ["lui / lei", "è andato / è andata", "he went / she went"],
            ["noi", "siamo andati / andate", "we went"],
            ["voi", "siete andati / andate", "you (plural) went"],
            ["loro", "sono andati / andate", "they went"]
          ],
          tcols: "sie",
          verb: ["andare"],
          examples: [
            ["Ieri sono andato al cinema.", "Yesterday I went to the cinema. (a man speaking)"],
            ["Giulia è tornata a casa tardi.", "Giulia got home late."],
            ["Siamo arrivati a Roma alle dieci.", "We arrived in Rome at ten."],
            ["Anna e Sara sono uscite insieme.", "Anna and Sara went out together."]
          ]
        },
        {
          h: "Four irregular participles and past time words",
          body: "Some very common verbs have an irregular participle that you simply have to learn. Start with these four: **fare, fatto**; **vedere, visto**; **prendere, preso**; **essere, stato**. The first three take *avere*; **stato** takes *essere* and agrees: **sono stato / sono stata**.\n\nUseful time words: **ieri**, **ieri sera**, **stamattina**, **la settimana scorsa**, **il mese scorso**, **l'anno scorso**, and **fa** after a period of time: **due giorni fa**. The words **già** (*already*) and **mai** (*ever*) go between the two parts of the verb: **Ho già mangiato**; **Sei mai stato in Italia?**",
          table: [
            ["fare", "fatto", "Ho fatto una passeggiata."],
            ["vedere", "visto", "Ho visto un film."],
            ["prendere", "preso", "Ho preso il treno."],
            ["essere", "stato / stata", "Sono stata a Milano."]
          ],
          tcols: "iii",
          pairs: "participle",
          examples: [
            ["Che cosa hai fatto ieri?", "What did you do yesterday?"],
            ["Ieri sera abbiamo visto un bel film.", "Last night we saw a good film."],
            ["Ho preso un caffè con Marco.", "I had a coffee with Marco."],
            ["Sei mai stato a Venezia?", "Have you ever been to Venice?"]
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
        ["Quando siete arrivati a Roma?", "When did you (plural) arrive in Rome?"],
        ["Stamattina ho fatto colazione con mia sorella.", "This morning I had breakfast with my sister."],
        ["Ieri pomeriggio abbiamo giocato a calcio.", "Yesterday afternoon we played football."],
        ["La festa di Marco è stata divertente.", "Marco's party was fun."],
        ["Sono arrivati alla stazione tre giorni fa.", "They arrived at the station three days ago."],
        ["L'anno scorso abbiamo fatto un viaggio in Francia.", "Last year we took a trip to France."],
        ["Ieri sera mia madre è uscita con le amiche.", "Last night my mother went out with her friends."]
      ],
      dialogue: {
        title: "Un fine settimana a Firenze",
        setting: "On Monday morning Giulia asks Tom about his weekend.",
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
          { q: "Where did Tom go at the weekend?", options: ["To Rome", "To Florence", "To the seaside"], a: 1 },
          { q: "How did Tom and Pablo travel?", options: ["By train", "By bus", "By car"], a: 0 },
          { q: "What did Giulia do last night?", options: ["She studied", "She had dinner in a restaurant", "She went to the cinema with her sister"], a: 2 },
          { q: "When did Tom and Pablo leave?", options: ["On Sunday morning", "On Saturday morning", "On Friday evening"], a: 1 },
          { q: "What did Tom do a lot of in Florence?", options: ["He took lots of photos", "He bought lots of presents", "He met lots of friends"], a: 0 },
          { q: "Where did Tom and Pablo have dinner on Saturday evening?", options: ["At a friend's house", "At the station", "In a restaurant in the centre"], a: 2 }
        ]
      },
      drills: [
        { q: "Ieri io ___ mangiato la pizza.", a: "ho", options: ["sono", "ho", "ha"], en: "Yesterday I ate pizza.", g: 0 },
        { q: "Maria ___ andata a Roma.", a: "è", options: ["è", "ha", "sono"], en: "Maria went to Rome.", g: 1 },
        { q: "Noi ___ visto un film.", a: "abbiamo", options: ["siamo", "avete", "abbiamo"], en: "We saw a film." },
        { q: "I miei amici ___ arrivati ieri.", a: "sono", options: ["hanno", "sono", "siete"], en: "My friends arrived yesterday.", g: 1 },
        { q: "Ho ___ italiano con Giulia.", a: "parlato", options: ["parlato", "parlata", "parlare"], en: "I spoke Italian with Giulia.", g: 0 },
        { q: "Che cosa hai ___ ieri?", a: "fatto", options: ["fare", "fato", "fatto"], en: "What did you do yesterday?", g: 2 },
        { q: "Giulia è ___ a casa tardi.", a: "tornata", options: ["tornato", "tornata", "tornati"], en: "Giulia got home late.", g: 1 },
        { q: "Tom e Pablo sono ___ sabato.", a: "partiti", options: ["partiti", "partito", "partite"], en: "Tom and Pablo left on Saturday.", g: 1 },
        { q: "Ho ___ il treno alle otto.", a: "preso", options: ["prenduto", "presi", "preso"], en: "I took the train at eight.", g: 2 },
        { q: "Tom e io siamo ___ in Italia.", a: "stati", options: ["stato", "stati", "stata"], en: "Tom and I have been to Italy." },
        { q: "Ieri sera abbiamo ___ un film.", a: "visto", options: ["visto", "vista", "vedere"], en: "Last night we saw a film.", g: 2 },
        { q: "Sono arrivato due giorni ___.", a: "fa", options: ["scorso", "fa", "ieri"], en: "I arrived two days ago.", g: 2 },
        { q: "Tu ___ comprato i biglietti?", a: "hai", options: ["sei", "hai", "ha"], en: "Did you buy the tickets?", g: 0 },
        { q: "Io ___ restata a casa.", a: "sono", options: ["sono", "ho", "è"], en: "I stayed at home.", g: 1 },
        { q: "Voi ___ usciti ieri sera?", a: "siete", options: ["avete", "sono", "siete"], en: "Did you (plural) go out last night?", g: 1 },
        { q: "I miei genitori ___ visitato Roma.", a: "hanno", options: ["sono", "hanno", "avete"], en: "My parents visited Rome.", g: 0 },
        { q: "Ho ___ otto ore.", a: "dormito", options: ["dormito", "dormuto", "dormato"], en: "I slept eight hours.", g: 0 },
        { q: "Abbiamo ___ molte foto.", a: "fatto", options: ["fatti", "fare", "fatto"], en: "We took a lot of photos.", g: 2 },
        { q: "Anna e Sara sono ___ al cinema.", a: "andate", options: ["andati", "andate", "andata"], en: "Anna and Sara went to the cinema.", g: 1 },
        { q: "Sei mai ___ a Venezia, Giulia?", a: "stata", options: ["stata", "stato", "stati"], en: "Have you ever been to Venice, Giulia?" },
        { q: "Ho ___ mangiato.", a: "già", options: ["fa", "già", "ieri"], en: "I have already eaten.", g: 2 },
        { q: "La settimana ___ ho lavorato molto.", a: "scorsa", options: ["scorso", "fa", "scorsa"], en: "Last week I worked a lot.", g: 2 },
        { q: "Stamattina noi ___ studiato italiano.", a: "abbiamo", options: ["abbiamo", "avete", "siamo"], en: "This morning we studied Italian.", g: 0 },
        { q: "Ieri sera Marco ___ guardato un film.", a: "ha", options: ["hanno", "è", "ha"], en: "Last night Marco watched a film.", g: 0 },
        { q: "Ieri ho ___ il lavoro alle sei.", a: "finito", options: ["finato", "finito", "finuto"], en: "Yesterday I finished work at six.", g: 0 },
        { q: "Voi ___ pranzato al ristorante?", a: "avete", options: ["avete", "siete", "hanno"], en: "Did you (plural) have lunch at the restaurant?", g: 0 },
        { q: "Ieri ho ___ molto lavoro.", a: "avuto", options: ["avere", "avito", "avuto"], en: "Yesterday I had a lot of work.", g: 0 },
        { q: "I ragazzi ___ giocato a calcio in giardino.", a: "hanno", options: ["sono", "ha", "hanno"], en: "The boys played football in the garden.", g: 0 },
        { q: "Paolo, ___ comprato il pane?", a: "hai", options: ["hai", "sei", "hanno"], en: "Paolo, did you buy the bread? (informal)", g: 0 },
        { q: "Stamattina mia madre è ___ al mercato.", a: "andata", options: ["andati", "andata", "andato"], en: "This morning my mother went to the market.", g: 1 },
        { q: "Domenica noi ___ restati a casa.", a: "siamo", options: ["sono", "abbiamo", "siamo"], en: "On Sunday we stayed at home.", g: 1 },
        { q: "Le mie sorelle sono ___ alle nove.", a: "arrivate", options: ["arrivati", "arrivata", "arrivate"], en: "My sisters arrived at nine.", g: 1 },
        { q: "Marco, a che ora ___ tornato ieri sera?", a: "sei", options: ["hai", "sei", "è"], en: "Marco, what time did you get back last night? (informal)", g: 1 },
        { q: "Luca e Anna sono ___ in Francia.", a: "andati", options: ["andati", "andato", "andate"], en: "Luca and Anna went to France.", g: 1 },
        { q: "L'anno scorso Giulia è ___ in Francia.", a: "stata", options: ["stato", "fatta", "stata"], en: "Last year Giulia was in France.", g: 2 },
        { q: "Ho ___ Marco in piazza due giorni fa.", a: "visto", options: ["vedito", "vedere", "visto"], en: "I saw Marco in the square two days ago.", g: 2 },
        { q: "Stamattina Anna ha ___ l'autobus.", a: "preso", options: ["prenduto", "prendito", "preso"], en: "This morning Anna took the bus.", g: 2 },
        { q: "Sono le due e Luca non ha ___ pranzato.", a: "ancora", options: ["fa", "ancora", "già"], en: "It's two o'clock and Luca hasn't had lunch yet.", g: 2 },
        { q: "Avete ___ visto il mare?", a: "mai", options: ["mai", "fa", "scorso"], en: "Have you (plural) ever seen the sea?", g: 2 }
      ],
      reading: {
        title: "Una settimana a Roma",
        text: "Cara Giulia,\n\nla settimana scorsa sono stata a Roma con mio marito. Siamo partiti lunedì mattina e abbiamo preso il treno. Siamo arrivati alle undici.\n\nAbbiamo visitato molti musei e abbiamo visto il Colosseo. Ho fatto molte foto! Mercoledì ho incontrato un'amica e abbiamo cenato insieme in un ristorante in centro.\n\nIeri siamo tornati a casa. Il viaggio è stato divertente, ma oggi sono molto stanca!\n\nA presto,\nEmma",
        en: "Dear Giulia,\n\nlast week I was in Rome with my husband. We left on Monday morning and took the train. We arrived at eleven.\n\nWe visited lots of museums and we saw the Colosseum. I took lots of photos! On Wednesday I met a friend and we had dinner together in a restaurant in the centre.\n\nYesterday we came back home. The trip was fun, but today I'm very tired!\n\nSee you soon,\nEmma",
        questions: [
          { q: "Who did Emma go to Rome with?", options: ["A friend", "Her husband", "Giulia"], a: 1 },
          { q: "How did they travel?", options: ["By train", "By car", "By bus"], a: 0 },
          { q: "What did Emma do on Wednesday?", options: ["She visited the Colosseum", "She went home", "She met a friend and they had dinner"], a: 2 },
          { q: "How does Emma feel today?", options: ["Very tired", "Hungry", "Sad"], a: 0 },
          { q: "On which day did Emma and her husband leave?", options: ["On Wednesday", "On Sunday", "On Monday"], a: 2 },
          { q: "What time did they arrive?", options: ["At nine", "At eleven", "At eight"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write a short email to an Italian friend about your last weekend. Say where you went, how you travelled, what you did, and ask about their weekend.",
        words: [30, 50],
        model: "Ciao Marco! Sabato sono andato al mare con i miei amici. Abbiamo preso il treno alle otto. Abbiamo mangiato il pesce in un ristorante e ho fatto molte foto. Domenica sono restato a casa e ho visto un film. E tu, che cosa hai fatto?"
      },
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
      culture: "The passato prossimo is the everyday spoken past tense in most of Italy, covering both 'I did' and 'I have done'. After a trip or an event, Italians will often ask Com'è andata? (How did it go?); a simple answer is Benissimo!"
    }
  ]
});
