ITALIANO.register({
  level: "A2",
  title: "In viaggio",
  blurb: "After this level you can talk about the past and the future, tell simple stories, and handle shopping, travel, health and everyday comparisons in natural Italian.",
  units: [
    // ------------------------------------------------------------------ a2-01
    {
      id: "a2-01",
      title: "Un fine settimana a Firenze",
      subtitle: "Travel, sightseeing and the passato prossimo in depth",
      goals: [
        "Say what you did on a trip",
        "Choose between essere and avere in the past",
        "Use common irregular past participles",
        "Make the participle agree after essere"
      ],
      vocab: [
        ["il viaggio", "trip / journey", "Il viaggio in treno è stato comodo.", "The train journey was comfortable."],
        ["il fine settimana", "weekend", "Ho passato il fine settimana a Firenze.", "I spent the weekend in Florence."],
        ["la valigia", "suitcase", "Ho messo tutto in una valigia piccola.", "I put everything in a small suitcase."],
        ["il museo", "museum", "Sabato abbiamo visitato un museo.", "On Saturday we visited a museum."],
        ["la mostra", "exhibition", "Abbiamo visto una mostra molto interessante.", "We saw a very interesting exhibition."],
        ["il ponte", "bridge", "Abbiamo fatto una passeggiata sul ponte.", "We went for a walk on the bridge."],
        ["la chiesa", "church", "Siamo entrati in una chiesa antica.", "We went into an old church."],
        ["il duomo", "cathedral", "Il duomo di Firenze è famoso in tutto il mondo.", "Florence cathedral is famous all over the world."],
        ["il centro storico", "old town / historic centre", "Il nostro albergo è nel centro storico.", "Our hotel is in the old town."],
        ["la guida", "guide / guidebook", "La guida ha parlato in italiano e in inglese.", "The guide spoke in Italian and in English."],
        ["il panorama", "view / panorama", "Dalla collina abbiamo visto un bel panorama.", "From the hill we saw a lovely view."],
        ["la coda", "queue / line", "Abbiamo fatto la coda per un'ora.", "We queued for an hour."],
        ["l'ingresso", "entrance / admission", "L'ingresso al museo costa dodici euro.", "Admission to the museum costs twelve euros."],
        ["visitare", "to visit (a place)", "Avete visitato il museo di scienze?", "Did you visit the science museum?"],
        ["partire", "to leave / to set off", "Siamo partiti venerdì sera.", "We left on Friday evening."],
        ["tornare", "to come back / to return", "Sono tornata a casa domenica.", "I came back home on Sunday."],
        ["rimanere", "to stay / to remain", "Siamo rimasti a Firenze due giorni.", "We stayed in Florence for two days."],
        ["salire", "to go up / to get on", "Siamo saliti sulla cupola del duomo.", "We went up the dome of the cathedral."],
        ["scendere", "to go down / to get off", "Siamo scesi dal treno a Firenze.", "We got off the train in Florence."],
        ["perdere", "to lose / to miss", "Ho perso il treno delle otto.", "I missed the eight o'clock train."],
        ["scattare una foto", "to take a photo", "Ho scattato molte foto dal ponte.", "I took a lot of photos from the bridge."],
        ["scorso", "last (previous)", "Il mese scorso sono andata a Roma.", "Last month I went to Rome."]
      ],
      grammar: [
        {
          h: "Passato prossimo: avere or essere?",
          body: "The passato prossimo is made of two words: the present of **avere** or **essere** plus the past participle (**-ato**, **-uto**, **-ito**). It covers both English *I visited* and *I have visited*.\n\nMost verbs take **avere**, including every verb that has a direct object (**ho visitato il museo**). A smaller group takes **essere**: mainly verbs of movement from A to B, verbs of staying, and verbs of change. Learn the essere verbs as a list; everything else is avere.",
          table: [
            ["avere + participle", "ho visitato, hai mangiato, abbiamo dormito", "most verbs"],
            ["essere: movement", "andare, venire, arrivare, partire, tornare, entrare, uscire, salire, scendere, cadere", "sono andato/a"],
            ["essere: staying", "essere, stare, restare, rimanere", "sono rimasto/a"],
            ["essere: change", "nascere, morire, diventare", "sono nato/a"]
          ],
          tcols: ["eie", "eii", "eii", "eii"],
          examples: [
            ["Ho visitato il duomo.", "I visited the cathedral."],
            ["Sono arrivato a Firenze alle dieci.", "I arrived in Florence at ten."],
            ["Abbiamo camminato molto.", "We walked a lot."],
            ["Sei mai stato a Venezia?", "Have you ever been to Venice?"]
          ]
        },
        {
          h: "Agreement of the participle with essere",
          body: "With **essere**, the participle behaves like an adjective: it agrees with the *subject* in gender and number (**-o, -a, -i, -e**). With **avere** it does not change: **Maria ha mangiato**, **le ragazze hanno mangiato**.\n\nA mixed group, or a group you do not specify, takes the masculine plural **-i**.",
          table: [
            ["Marco", "è andato", "-o"],
            ["Giulia", "è andata", "-a"],
            ["Marco e Luca / Marco e Giulia", "sono andati", "-i"],
            ["Giulia e Sara", "sono andate", "-e"]
          ],
          tcols: "si-",
          examples: [
            ["Giulia è partita ieri.", "Giulia left yesterday."],
            ["I miei amici sono rimasti in albergo.", "My friends stayed at the hotel."],
            ["Anna e Sara sono tornate tardi.", "Anna and Sara came back late."]
          ]
        },
        {
          h: "Common irregular participles",
          body: "Many everyday verbs, especially **-ere** verbs, have an irregular participle. There is no shortcut: learn them in pairs, infinitive plus participle. The auxiliary follows the normal rule, so **rimasto**, **sceso**, **venuto**, **nato** and **stato** go with essere.",
          table: [
            ["fare", "fatto", "done / made"],
            ["dire", "detto", "said"],
            ["vedere", "visto", "seen"],
            ["prendere", "preso", "taken"],
            ["mettere", "messo", "put"],
            ["leggere", "letto", "read"],
            ["scrivere", "scritto", "written"],
            ["chiedere", "chiesto", "asked"],
            ["rispondere", "risposto", "answered"],
            ["aprire", "aperto", "opened"],
            ["chiudere", "chiuso", "closed"],
            ["perdere", "perso", "lost / missed"],
            ["bere", "bevuto", "drunk"],
            ["rimanere", "rimasto", "stayed"],
            ["scendere", "sceso", "gone down"],
            ["venire", "venuto", "come"],
            ["nascere", "nato", "born"],
            ["essere / stare", "stato", "been"]
          ],
          tcols: "iie",
          examples: [
            ["Che cosa hai fatto sabato?", "What did you do on Saturday?"],
            ["Abbiamo preso il treno delle nove.", "We took the nine o'clock train."],
            ["Ho scritto una cartolina a mia nonna.", "I wrote a postcard to my grandmother."],
            ["Sara è nata a Firenze.", "Sara was born in Florence."]
          ]
        }
      ],
      phrases: [
        ["Siamo partiti venerdì sera.", "We left on Friday evening."],
        ["Che cosa hai visto a Firenze?", "What did you see in Florence?"],
        ["Ho perso il treno delle otto.", "I missed the eight o'clock train."],
        ["Siamo rimasti in centro due giorni.", "We stayed in the centre for two days."],
        ["Giulia è salita sulla cupola del duomo.", "Giulia went up the dome of the cathedral."],
        ["Abbiamo fatto la coda per un'ora.", "We queued for an hour."],
        ["Non ho preso la valigia grande.", "I didn't take the big suitcase."],
        ["Le ragazze sono tornate domenica sera.", "The girls came back on Sunday evening."],
        ["Hai scattato molte foto?", "Did you take a lot of photos?"],
        ["Abbiamo visto una mostra molto interessante.", "We saw a very interesting exhibition."]
      ],
      dialogue: {
        title: "Lunedì mattina in ufficio",
        setting: "On Monday morning Luca asks his colleague Sara about her weekend.",
        lines: [
          ["Luca", "Ciao Sara! Che cosa hai fatto questo fine settimana?", "Hi Sara! What did you do this weekend?"],
          ["Sara", "Sono andata a Firenze con mia sorella. Siamo partite venerdì sera.", "I went to Florence with my sister. We left on Friday evening."],
          ["Luca", "Che bello! Siete andate in macchina?", "How nice! Did you go by car?"],
          ["Sara", "No, abbiamo preso il treno. Il viaggio è stato comodo e veloce.", "No, we took the train. The journey was comfortable and fast."],
          ["Luca", "E che cosa avete visto?", "And what did you see?"],
          ["Sara", "Sabato abbiamo visitato gli Uffizi e siamo salite sulla cupola del duomo.", "On Saturday we visited the Uffizi and went up the dome of the cathedral."],
          ["Luca", "Avete fatto molta coda?", "Did you have to queue for long?"],
          ["Sara", "Sì, siamo rimaste in coda quasi un'ora, ma il panorama è stupendo.", "Yes, we stood in the queue for almost an hour, but the view is wonderful."],
          ["Luca", "E domenica? Siete tornate presto?", "And on Sunday? Did you get back early?"],
          ["Sara", "No, abbiamo perso il treno delle sei e siamo arrivate a casa a mezzanotte!", "No, we missed the six o'clock train and got home at midnight!"],
          ["Luca", "Mamma mia! Allora oggi sei stanca.", "Good grief! So you're tired today."],
          ["Sara", "Un po', ma sono contenta. Ho scattato duecento foto!", "A bit, but I'm happy. I took two hundred photos!"]
        ],
        questions: [
          { q: "How did Sara and her sister travel to Florence?", options: ["By car", "By train", "By coach"], a: 1 },
          { q: "What did they do on Saturday?", options: ["They visited the Uffizi and climbed the dome", "They went shopping in the centre", "They stayed at the hotel"], a: 0 },
          { q: "Why did they get home at midnight?", options: ["The queue was too long", "They had dinner in Florence", "They missed their train"], a: 2 }
        ]
      },
      drills: [
        { q: "Ieri Marta ___ al museo.", a: "è andata", options: ["ha andato", "è andata", "è andato"], en: "Yesterday Marta went to the museum." },
        { q: "Noi ___ il treno delle nove.", a: "abbiamo preso", options: ["siamo presi", "abbiamo prenduto", "abbiamo preso"], en: "We took the nine o'clock train." },
        { q: "Che cosa hai ___ a Roma?", a: "visto", options: ["visto", "vedi", "vedere"], en: "What did you see in Rome?" },
        { q: "I ragazzi sono ___ tardi.", a: "arrivati", options: ["arrivato", "arrivate", "arrivati"], en: "The boys arrived late." },
        { q: "Ho ___ una cartolina a mia nonna.", a: "scritto", options: ["scrivuto", "scritto", "scrivato"], en: "I wrote a postcard to my grandmother." },
        { q: "Paola e Anna ___ a casa domenica.", a: "sono rimaste", options: ["hanno rimasto", "sono rimasti", "sono rimaste"], en: "Paola and Anna stayed at home on Sunday." },
        { q: "Dove ___ le chiavi, Marco?", a: "hai messo", options: ["hai messo", "sei messo", "hai mettuto"], en: "Where did you put the keys, Marco?" },
        { q: "Il treno ___ alle sette in punto.", a: "è partito", options: ["ha partito", "è partito", "è partita"], en: "The train left at seven o'clock sharp." },
        { q: "Abbiamo ___ la coda per due ore.", a: "fatto", options: ["fatti", "facciato", "fatto"], en: "We queued for two hours." },
        { q: "Mia sorella ___ a Firenze nel 1995.", a: "è nata", options: ["è nato", "è nata", "ha nato"], en: "My sister was born in Florence in 1995." },
        { q: "Avete ___ il conto?", a: "chiesto", options: ["chiesto", "chieduto", "chiesti"], en: "Have you asked for the bill?" },
        { q: "Signora, ___ mai a Venezia?", a: "è stata", options: ["ha stato", "è stato", "è stata"], en: "Madam, have you ever been to Venice?" },
        { q: "Ieri sera noi ___ in un ristorante del centro.", a: "abbiamo mangiato", options: ["siamo mangiati", "abbiamo mangiato", "abbiamo mangiati"], en: "Last night we ate in a restaurant in the centre." },
        { q: "Luca ___ dal treno a Bologna.", a: "è sceso", options: ["ha sceso", "è scesa", "è sceso"], en: "Luca got off the train in Bologna." },
        { q: "Ragazze, a che ora ___ ieri sera?", a: "siete tornate", options: ["siete tornate", "avete tornato", "siete tornati"], en: "Girls, what time did you get back last night?" },
        { q: "Ho ___ il libro in due giorni.", a: "letto", options: ["leggiuto", "letto", "letti"], en: "I read the book in two days." },
        { q: "Che cosa ha ___ la guida?", a: "detto", options: ["dito", "diciuto", "detto"], en: "What did the guide say?" },
        { q: "Io e Paolo ___ in albergo tutto il giorno.", a: "siamo rimasti", options: ["abbiamo rimasto", "siamo rimasti", "sono rimasti"], en: "Paolo and I stayed at the hotel all day." },
        { q: "Hai ___ la finestra?", a: "aperto", options: ["aperto", "aprito", "aperta"], en: "Did you open the window?" },
        { q: "Maria non ___ alla mia domanda.", a: "ha risposto", options: ["è risposta", "ha risposto", "ha risponduto"], en: "Maria didn't answer my question." },
        { q: "Quanto ___ i biglietti?", a: "sono costati", options: ["hanno costato", "è costato", "sono costati"], en: "How much did the tickets cost?" },
        { q: "Anna, dove ___ ieri?", a: "sei stata", options: ["sei stato", "sei stata", "hai stato"], en: "Anna, where were you yesterday?" }
      ],
      reading: {
        title: "Un'email da Firenze",
        text: "Cara Marta,\n\nsono tornata ieri da Firenze e sono ancora stanca, ma molto contenta. Io e Paolo siamo partiti venerdì pomeriggio in treno e siamo arrivati alle sette di sera. Abbiamo trovato un albergo piccolo ma comodo nel centro storico.\n\nSabato mattina abbiamo visitato il duomo e siamo saliti sulla cupola a piedi. Il panorama è stupendo e ho scattato molte foto. Nel pomeriggio abbiamo fatto la coda per un'ora davanti a un museo, ma abbiamo visto una mostra molto interessante. La sera abbiamo mangiato in un ristorante vicino al Ponte Vecchio.\n\nDomenica Paolo è rimasto in albergo perché ha dormito male. Io invece ho fatto una passeggiata e ho comprato un regalo per te. Purtroppo abbiamo perso il treno delle cinque e siamo tornati a casa a mezzanotte.\n\nA presto,\nGiulia",
        en: "Dear Marta,\n\nI got back from Florence yesterday and I'm still tired, but very happy. Paolo and I left on Friday afternoon by train and arrived at seven in the evening. We found a small but comfortable hotel in the old town.\n\nOn Saturday morning we visited the cathedral and went up the dome on foot. The view is wonderful and I took lots of photos. In the afternoon we queued for an hour outside a museum, but we saw a very interesting exhibition. In the evening we ate in a restaurant near the Ponte Vecchio.\n\nOn Sunday Paolo stayed at the hotel because he had slept badly. I went for a walk instead and bought a present for you. Unfortunately we missed the five o'clock train and got home at midnight.\n\nSee you soon,\nGiulia",
        questions: [
          { q: "How did Giulia and Paolo travel to Florence?", options: ["By train", "By car", "By plane"], a: 0 },
          { q: "What did they do on Saturday afternoon?", options: ["They climbed the dome", "They went shopping", "They queued and saw an exhibition"], a: 2 },
          { q: "Why did Paolo stay at the hotel on Sunday?", options: ["He had work to do", "He had slept badly", "He had lost his ticket"], a: 1 },
          { q: "What did Giulia buy on Sunday?", options: ["Train tickets", "A guidebook", "A present for Marta"], a: 2 }
        ]
      },
      writing: {
        prompt: "Write an email to an Italian friend about a weekend trip you took recently. Say where you went and with whom, how you travelled, and two things you did or saw.",
        words: [50, 80],
        model: "Ciao Luca,\ncome stai? Il fine settimana scorso sono andato a Verona con mia moglie. Siamo partiti sabato mattina e abbiamo preso il treno delle otto. Abbiamo visitato il centro storico e siamo saliti su una torre: il panorama è molto bello. La sera abbiamo mangiato in un ristorante tipico. Domenica abbiamo visto una mostra di fotografia e siamo tornati a casa alle nove. E tu, che cosa hai fatto?\nA presto,\nTom"
      },
      speaking: {
        prompt: "Talk for about a minute about a city or place you have visited.",
        points: ["Where and when you went", "Who you went with and how you travelled", "What you saw and did", "Your opinion of the trip"],
        model: "L'anno scorso sono stata a Venezia con due amiche. Siamo partite a maggio: abbiamo preso l'aereo fino a Verona e poi il treno. Siamo rimaste tre giorni in un piccolo albergo vicino alla stazione. Abbiamo visitato Piazza San Marco, abbiamo visto molte chiese e abbiamo fatto un giro in barca. Ho scattato molte foto e ho comprato un regalo per i miei genitori. È stato un viaggio molto bello e voglio tornare presto."
      },
      roleplay: {
        scenario: "You have just come back from a weekend in an Italian city. Tell your friend where you went, how you travelled, what you saw and one thing that went wrong.",
        role: "a curious Italian friend who asks follow-up questions about your weekend",
        starter: "Ciao! Allora, dove sei stato questo fine settimana?"
      },
      culture: "Major sights such as the Uffizi or the dome of Florence cathedral often need a timed reservation, so Italians book online to avoid the queue. Many state museums offer free admission on the first Sunday of the month."
    },

    // ------------------------------------------------------------------ a2-02
    {
      id: "a2-02",
      title: "La mattina mi sveglio presto",
      subtitle: "Daily routines and reflexive verbs",
      goals: [
        "Describe your morning and evening routine",
        "Use reflexive verbs in the present",
        "Use reflexive verbs in the passato prossimo",
        "Place the reflexive pronoun with modal verbs"
      ],
      vocab: [
        ["svegliarsi", "to wake up", "Mi sveglio alle sette ogni giorno.", "I wake up at seven every day."],
        ["alzarsi", "to get up", "Ti alzi subito o resti a letto?", "Do you get up straight away or stay in bed?"],
        ["lavarsi", "to wash (oneself)", "Mi lavo le mani prima di mangiare.", "I wash my hands before eating."],
        ["farsi la doccia", "to take a shower", "Mi faccio la doccia la sera.", "I take a shower in the evening."],
        ["vestirsi", "to get dressed", "I bambini si vestono da soli.", "The children get dressed by themselves."],
        ["mettersi", "to put on (clothes)", "Oggi mi metto la giacca blu.", "Today I'm putting on my blue jacket."],
        ["truccarsi", "to put on make-up", "Mia sorella si trucca in cinque minuti.", "My sister puts on her make-up in five minutes."],
        ["farsi la barba", "to shave", "Paolo si fa la barba ogni mattina.", "Paolo shaves every morning."],
        ["pettinarsi", "to comb one's hair", "Mi pettino davanti allo specchio.", "I comb my hair in front of the mirror."],
        ["prepararsi", "to get ready", "Ci prepariamo per uscire.", "We are getting ready to go out."],
        ["sbrigarsi", "to hurry up", "Dobbiamo sbrigarci, è tardi!", "We have to hurry up, it's late!"],
        ["riposarsi", "to rest", "La domenica mi riposo.", "On Sundays I rest."],
        ["addormentarsi", "to fall asleep", "Ieri mi sono addormentato sul divano.", "Yesterday I fell asleep on the sofa."],
        ["divertirsi", "to have fun", "Vi siete divertiti alla festa?", "Did you have fun at the party?"],
        ["annoiarsi", "to get bored", "Mi annoio quando non ho niente da fare.", "I get bored when I have nothing to do."],
        ["la sveglia", "alarm clock", "La sveglia suona alle sei e mezza.", "The alarm clock goes off at half past six."],
        ["lo specchio", "mirror", "Lo specchio è in bagno.", "The mirror is in the bathroom."],
        ["lo spazzolino", "toothbrush", "Ho dimenticato lo spazzolino a casa.", "I left my toothbrush at home."],
        ["il dentifricio", "toothpaste", "Il dentifricio è finito.", "The toothpaste has run out."],
        ["l'asciugamano", "towel", "Posso avere un asciugamano pulito?", "Can I have a clean towel?"],
        ["di solito", "usually", "Di solito faccio colazione al bar.", "I usually have breakfast at the café."],
        ["in ritardo", "late (behind schedule)", "Stamattina sono arrivata in ritardo.", "This morning I arrived late."]
      ],
      grammar: [
        {
          h: "Reflexive verbs in the present",
          body: "A reflexive verb describes something you do to yourself; its infinitive ends in **-si** (**alzarsi**, **mettersi**, **vestirsi**). Conjugate the verb as normal and put the matching pronoun **mi, ti, si, ci, vi, si** in front of it. Italian has many more reflexives than English: *I get up* is literally *I raise myself*.\n\nWith parts of the body and clothes, Italian uses the reflexive plus the article, not a possessive: **mi lavo le mani** (*I wash my hands*), **mi metto la giacca** (*I put on my jacket*).",
          table: [
            ["io", "mi alzo", "I get up"],
            ["tu", "ti alzi", "you get up"],
            ["lui / lei", "si alza", "he / she gets up"],
            ["noi", "ci alziamo", "we get up"],
            ["voi", "vi alzate", "you (all) get up"],
            ["loro", "si alzano", "they get up"]
          ],
          tcols: "sie",
          examples: [
            ["A che ora ti svegli?", "What time do you wake up?"],
            ["Mi lavo i denti dopo colazione.", "I brush my teeth after breakfast."],
            ["Non ci annoiamo mai insieme.", "We never get bored together."]
          ]
        },
        {
          h: "Reflexives with modal verbs and infinitives",
          body: "When a reflexive infinitive follows **dovere**, **potere** or **volere**, the pronoun still matches the subject. You can attach it to the end of the infinitive (dropping the final **-e**) or put it before the modal. Both are correct and equally common.\n\nAfter a preposition the pronoun is always attached: **prima di vestirmi**.",
          table: [
            ["Devo alzarmi presto.", "Mi devo alzare presto.", "I have to get up early."],
            ["Vuoi riposarti?", "Ti vuoi riposare?", "Do you want to rest?"],
            ["Possiamo prepararci qui.", "Ci possiamo preparare qui.", "We can get ready here."]
          ],
          tcols: "iie",
          examples: [
            ["Devo prepararmi in dieci minuti.", "I have to get ready in ten minutes."],
            ["Non vogliamo annoiarci.", "We don't want to get bored."],
            ["Faccio colazione prima di vestirmi.", "I have breakfast before getting dressed."]
          ]
        },
        {
          h: "Reflexives in the passato prossimo",
          body: "All reflexive verbs take **essere** in the passato prossimo, so the participle agrees with the subject. The pronoun goes before the auxiliary: **mi sono alzato**. In the negative, **non** comes first: **non mi sono alzato**.\n\nCompare: **ho lavato la macchina** (avere, I washed the car) but **mi sono lavato** (essere, I washed myself).",
          table: [
            ["io", "mi sono alzato / alzata", "I got up"],
            ["tu", "ti sei alzato / alzata", "you got up"],
            ["lui / lei", "si è alzato / alzata", "he / she got up"],
            ["noi", "ci siamo alzati / alzate", "we got up"],
            ["voi", "vi siete alzati / alzate", "you (all) got up"],
            ["loro", "si sono alzati / alzate", "they got up"]
          ],
          tcols: "sie",
          examples: [
            ["Stamattina mi sono svegliata tardi.", "This morning I woke up late."],
            ["Marco si è fatto la barba.", "Marco shaved."],
            ["Ci siamo divertiti molto.", "We had a lot of fun."],
            ["Le bambine non si sono ancora vestite.", "The girls haven't got dressed yet."]
          ]
        }
      ],
      phrases: [
        ["A che ora ti svegli di solito?", "What time do you usually wake up?"],
        ["Mi alzo sempre alle sette.", "I always get up at seven."],
        ["Stamattina mi sono svegliata tardi.", "This morning I woke up late."],
        ["Ci siamo divertiti molto ieri sera.", "We had a lot of fun last night."],
        ["Non mi trucco quasi mai.", "I hardly ever put on make-up."],
        ["Devo prepararmi in dieci minuti.", "I have to get ready in ten minutes."],
        ["Marco si è fatto la barba.", "Marco shaved."],
        ["Vi siete già vestiti, ragazzi?", "Have you already got dressed, boys?"],
        ["La sera mi addormento presto.", "In the evening I fall asleep early."],
        ["Mi lavo i denti dopo colazione.", "I brush my teeth after breakfast."]
      ],
      dialogue: {
        title: "Una mattina difficile",
        setting: "Davide arrives late at the café where his colleague Elena is waiting for him.",
        lines: [
          ["Elena", "Davide, finalmente! Sei in ritardo di mezz'ora.", "Davide, at last! You're half an hour late."],
          ["Davide", "Scusa! Stamattina la sveglia non ha suonato e mi sono svegliato alle otto.", "Sorry! This morning the alarm didn't go off and I woke up at eight."],
          ["Elena", "Alle otto? Ma di solito a che ora ti alzi?", "At eight? But what time do you usually get up?"],
          ["Davide", "Di solito mi alzo alle sei e mezza, mi faccio la doccia e faccio colazione con calma.", "I usually get up at half past six, take a shower and have a relaxed breakfast."],
          ["Elena", "E oggi?", "And today?"],
          ["Davide", "Oggi mi sono lavato e vestito in cinque minuti. Non mi sono fatto la barba!", "Today I washed and got dressed in five minutes. I didn't shave!"],
          ["Elena", "È vero! E hai fatto colazione?", "So I see! And did you have breakfast?"],
          ["Davide", "No, non ho avuto tempo. Ieri sera mi sono addormentato tardi.", "No, I didn't have time. Last night I fell asleep late."],
          ["Elena", "Perché? Sei uscito?", "Why? Did you go out?"],
          ["Davide", "Sì, sono andato a una festa con Paolo. Ci siamo divertiti molto, ma oggi sono stanco.", "Yes, I went to a party with Paolo. We had a great time, but today I'm tired."],
          ["Elena", "Allora stasera ti riposi. Adesso prendiamo un caffè?", "Then tonight you're resting. Shall we have a coffee now?"],
          ["Davide", "Sì, grazie. E domani mi metto due sveglie!", "Yes, thanks. And tomorrow I'm setting two alarms!"]
        ],
        questions: [
          { q: "Why is Davide late?", options: ["He missed the bus", "He had a long breakfast", "His alarm didn't go off"], a: 2 },
          { q: "What time does Davide usually get up?", options: ["At half past six", "At seven", "At eight"], a: 0 },
          { q: "What did Davide do last night?", options: ["He worked late", "He went to a party", "He watched a film at home"], a: 1 }
        ]
      },
      drills: [
        { q: "Io ___ alle sette.", a: "mi alzo", options: ["si alza", "mi alzo", "ti alzi"], en: "I get up at seven." },
        { q: "Giulia ___ davanti allo specchio.", a: "si trucca", options: ["si trucca", "ti trucchi", "mi trucco"], en: "Giulia puts on her make-up in front of the mirror." },
        { q: "Noi ___ sempre alle feste di Luca.", a: "ci divertiamo", options: ["vi divertite", "si divertono", "ci divertiamo"], en: "We always have fun at Luca's parties." },
        { q: "Ragazzi, a che ora ___ la domenica?", a: "vi svegliate", options: ["ci svegliamo", "vi svegliate", "si svegliano"], en: "Guys, what time do you wake up on Sundays?" },
        { q: "Ieri Anna ___ alle sei.", a: "si è svegliata", options: ["si è svegliato", "si ha svegliato", "si è svegliata"], en: "Yesterday Anna woke up at six." },
        { q: "I bambini ___ subito.", a: "si sono addormentati", options: ["si sono addormentati", "si hanno addormentato", "si è addormentato"], en: "The children fell asleep straight away." },
        { q: "Domani devo ___ presto.", a: "alzarmi", options: ["alzarsi", "alzarmi", "mi alzo"], en: "Tomorrow I have to get up early." },
        { q: "Marco, ___ le mani?", a: "ti sei lavato", options: ["ti hai lavato", "ti sei lavato", "si è lavato"], en: "Marco, have you washed your hands?" },
        { q: "Stamattina io non ___ la barba.", a: "mi sono fatto", options: ["mi ho fatto", "ti sei fatto", "mi sono fatto"], en: "This morning I didn't shave." },
        { q: "Le mie amiche ___ molto al concerto.", a: "si sono divertite", options: ["si sono divertiti", "si sono divertite", "si è divertita"], en: "My (female) friends had a lot of fun at the concert." },
        { q: "Loro ___ il cappotto quando fa freddo.", a: "si mettono", options: ["si mette", "ci mettiamo", "si mettono"], en: "They put on their coats when it's cold." },
        { q: "Non vogliamo ___ in vacanza.", a: "annoiarci", options: ["annoiarsi", "annoiarci", "annoiarvi"], en: "We don't want to get bored on holiday." },
        { q: "Tu ___ la doccia la mattina o la sera?", a: "ti fai", options: ["si fa", "ti fai", "ti fa"], en: "Do you take a shower in the morning or in the evening?" },
        { q: "Mio padre ___ la barba ogni giorno.", a: "si fa", options: ["si fa", "ci fa", "si fanno"], en: "My father shaves every day." },
        { q: "Noi ___ sempre tardi il sabato.", a: "ci alziamo", options: ["vi alzate", "si alzano", "ci alziamo"], en: "We always get up late on Saturdays." },
        { q: "Sara e Lucia ___ per la festa.", a: "si preparano", options: ["si prepara", "si preparano", "vi preparate"], en: "Sara and Lucia are getting ready for the party." },
        { q: "Ieri sera io ___ alle undici.", a: "mi sono addormentato", options: ["mi ho addormentato", "si è addormentato", "mi sono addormentato"], en: "Last night I fell asleep at eleven." },
        { q: "Ragazzi, voi ___ ieri alla festa?", a: "vi siete divertiti", options: ["vi avete divertito", "vi siete divertiti", "si sono divertiti"], en: "Guys, did you have fun at the party yesterday?" },
        { q: "Giulia non ___ oggi.", a: "si è truccata", options: ["si è truccata", "si è truccato", "si ha truccata"], en: "Giulia hasn't put on make-up today." },
        { q: "Puoi ___ in bagno, se vuoi.", a: "lavarti", options: ["lavarsi", "lavarti", "ti lavi"], en: "You can wash in the bathroom, if you like." },
        { q: "Dopo il lavoro noi ___ un po' sul divano.", a: "ci riposiamo", options: ["si riposano", "ci riposare", "ci riposiamo"], en: "After work we rest on the sofa for a while." },
        { q: "Paolo e Marta ___ alle sette stamattina.", a: "si sono svegliati", options: ["si sono svegliate", "si sono svegliati", "si è svegliato"], en: "Paolo and Marta woke up at seven this morning." }
      ],
      reading: {
        title: "La giornata di un'infermiera",
        text: "Mi chiamo Francesca, ho trentadue anni e faccio l'infermiera in un ospedale di Torino. La mia giornata comincia presto: mi sveglio alle cinque e mezza, mi alzo subito e mi faccio la doccia. Poi mi vesto, mi trucco un po' e faccio colazione con caffè e biscotti. Non ho molto tempo, quindi devo sbrigarmi: alle sei e mezza prendo l'autobus.\n\nIl pomeriggio torno a casa stanca e mi riposo sul divano. La sera ceno con mio marito e mi addormento prima delle dieci.\n\nIeri però è stata una giornata diversa. Non ho lavorato, così mi sono svegliata alle nove e mi sono preparata con calma. Poi io e mio marito siamo andati al lago con degli amici e ci siamo divertiti molto.",
        en: "My name is Francesca, I'm thirty-two and I work as a nurse in a hospital in Turin. My day starts early: I wake up at half past five, get up straight away and take a shower. Then I get dressed, put on a little make-up and have breakfast with coffee and biscuits. I don't have much time, so I have to hurry: at half past six I catch the bus.\n\nIn the afternoon I come home tired and rest on the sofa. In the evening I have dinner with my husband and fall asleep before ten.\n\nYesterday, however, was a different kind of day. I didn't work, so I woke up at nine and got ready without rushing. Then my husband and I went to the lake with some friends and had a great time.",
        questions: [
          { q: "What time does Francesca wake up on a working day?", options: ["At six thirty", "At five thirty", "At nine"], a: 1 },
          { q: "How does she get to work?", options: ["By bus", "By car", "On foot"], a: 0 },
          { q: "What does she do when she gets home in the afternoon?", options: ["She goes to the lake", "She cooks dinner", "She rests on the sofa"], a: 2 },
          { q: "Why was yesterday different?", options: ["She was ill", "She didn't work", "She worked at night"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write a message to your new Italian flatmate describing your weekday morning routine so that you can share the bathroom. Say when you get up, what you do and when you leave, and ask about their routine.",
        words: [50, 80],
        model: "Ciao Giorgia! Ti scrivo per organizzare la mattina. Di solito mi sveglio alle sette, ma mi alzo alle sette e un quarto. Mi faccio la doccia subito e resto in bagno circa quindici minuti. Poi mi vesto in camera, faccio colazione in cucina e mi lavo i denti. Esco di casa alle otto e dieci. E tu a che ora ti alzi? Se vuoi, posso farmi la doccia la sera. A dopo!"
      },
      speaking: {
        prompt: "Describe your typical weekday, then say what was different last Sunday.",
        points: ["When you wake up and get up", "How you get ready and have breakfast", "What you do in the evening", "What you did differently last Sunday"],
        model: "Di solito mi sveglio alle sei e mezza e mi alzo subito. Mi lavo, mi vesto e faccio colazione con un caffè e un po' di pane. Alle otto esco e vado al lavoro in bicicletta. La sera mi riposo, leggo un libro e mi addormento verso le undici. Domenica scorsa invece mi sono alzato tardi e mi sono preparato con calma. Poi sono uscito con gli amici e ci siamo divertiti molto."
      },
      roleplay: {
        scenario: "You are staying with an Italian host family. Describe your usual morning routine, then explain what was different this morning and why you were late for breakfast.",
        role: "a friendly Italian host who asks about your habits and tells you about theirs",
        starter: "Buongiorno! Oggi ti sei alzato tardi, eh? Di solito a che ora ti svegli?"
      },
      culture: "An Italian breakfast is small, sweet and quick: typically a cappuccino and a cornetto, often eaten standing at the counter of a bar on the way to work. Cappuccino is a morning drink; after a meal Italians order an espresso."
    },

    // ------------------------------------------------------------------ a2-03
    {
      id: "a2-03",
      title: "Quando ero piccolo",
      subtitle: "Childhood, descriptions and the imperfetto",
      goals: [
        "Talk about your childhood",
        "Describe people and places in the past",
        "Say what you used to do regularly"
      ],
      vocab: [
        ["l'infanzia", "childhood", "Ho passato l'infanzia in Sicilia.", "I spent my childhood in Sicily."],
        ["da piccolo", "as a child", "Da piccolo avevo paura del buio.", "As a child I was afraid of the dark."],
        ["crescere", "to grow up", "Sono cresciuta in una grande città.", "I grew up in a big city."],
        ["la campagna", "countryside", "I miei nonni abitavano in campagna.", "My grandparents lived in the countryside."],
        ["il paese", "village / small town", "Nel mio paese c'erano solo due negozi.", "In my village there were only two shops."],
        ["il cortile", "courtyard", "Giocavamo in cortile tutto il pomeriggio.", "We used to play in the courtyard all afternoon."],
        ["il giocattolo", "toy", "Il mio giocattolo preferito era un treno rosso.", "My favourite toy was a red train."],
        ["il cartone animato", "cartoon", "Dopo la scuola guardavo i cartoni animati.", "After school I used to watch cartoons."],
        ["il fumetto", "comic book", "Leggevo fumetti ogni sera.", "I used to read comics every evening."],
        ["le elementari", "primary school", "Alle elementari ero bravo in matematica.", "At primary school I was good at maths."],
        ["la maestra", "primary school teacher", "La nostra maestra si chiamava Rosa.", "Our teacher was called Rosa."],
        ["il compagno di classe", "classmate", "Marco era un mio compagno di classe.", "Marco was a classmate of mine."],
        ["il vicino di casa", "neighbour", "I vicini di casa avevano un cane grande.", "The neighbours had a big dog."],
        ["timido", "shy", "Da bambina ero molto timida.", "As a little girl I was very shy."],
        ["vivace", "lively", "Mio fratello era un bambino vivace.", "My brother was a lively child."],
        ["severo", "strict", "Mio nonno era severo ma gentile.", "My grandfather was strict but kind."],
        ["i capelli", "hair", "Avevo i capelli lunghi e biondi.", "I had long blond hair."],
        ["gli occhiali", "glasses", "Portavo gli occhiali già a sei anni.", "I already wore glasses at six."],
        ["litigare", "to argue / to quarrel", "Litigavo spesso con mia sorella.", "I often used to argue with my sister."],
        ["ricordarsi", "to remember", "Ti ricordi la nostra vecchia casa?", "Do you remember our old house?"],
        ["una volta", "once / in the past", "Una volta qui c'era un cinema.", "There used to be a cinema here once."],
        ["giocare a nascondino", "to play hide-and-seek", "D'estate giocavamo a nascondino fino a tardi.", "In summer we used to play hide-and-seek until late."]
      ],
      grammar: [
        {
          h: "The imperfetto: regular forms",
          body: "The imperfetto is the most regular tense in Italian. Remove **-re** from the infinitive and add **-vo, -vi, -va, -vamo, -vate, -vano**. The vowel before the ending stays the same as in the infinitive: parl**a**vo, prend**e**vo, dorm**i**vo.\n\nWatch the stress: in the **loro** form it falls early (**parlàvano**), while **noi** and **voi** stress the **-va-** (**parlavàmo**, **parlavàte**).",
          table: [
            ["io", "parlavo", "prendevo", "dormivo"],
            ["tu", "parlavi", "prendevi", "dormivi"],
            ["lui / lei", "parlava", "prendeva", "dormiva"],
            ["noi", "parlavamo", "prendevamo", "dormivamo"],
            ["voi", "parlavate", "prendevate", "dormivate"],
            ["loro", "parlavano", "prendevano", "dormivano"]
          ],
          tcols: "siii",
          examples: [
            ["Da piccolo abitavo in campagna.", "As a child I lived in the countryside."],
            ["Mia nonna cucinava sempre la domenica.", "My grandmother always cooked on Sundays."],
            ["Dormivamo tutti nella stessa camera.", "We all slept in the same room."]
          ]
        },
        {
          h: "Irregular imperfetto: essere, fare, bere, dire",
          body: "Only **essere** is truly irregular. **Fare**, **bere** and **dire** use a longer stem (**face-**, **beve-**, **dice-**) and then take the normal endings. **Avere** is completely regular: **avevo, avevi, aveva...**\n\n**C'era** (*there was*) and **c'erano** (*there were*) are the imperfetto of **c'è** and **ci sono**.",
          table: [
            ["io", "ero", "facevo", "bevevo / dicevo"],
            ["tu", "eri", "facevi", "bevevi / dicevi"],
            ["lui / lei", "era", "faceva", "beveva / diceva"],
            ["noi", "eravamo", "facevamo", "bevevamo / dicevamo"],
            ["voi", "eravate", "facevate", "bevevate / dicevate"],
            ["loro", "erano", "facevano", "bevevano / dicevano"]
          ],
          tcols: "siii",
          examples: [
            ["Ero un bambino timido.", "I was a shy child."],
            ["Che cosa facevate dopo la scuola?", "What did you use to do after school?"],
            ["Nel paese c'erano solo due negozi.", "In the village there were only two shops."]
          ]
        },
        {
          h: "When to use the imperfetto",
          body: "Use the imperfetto for the *background* of the past, not for single completed events. It covers three English patterns: *used to do*, *would do* (as a habit) and *was / were* in descriptions.\n\nTypical signals are **sempre**, **spesso**, **di solito**, **ogni giorno**, **ogni estate**, **da piccolo**, **una volta**.",
          table: [
            ["Habits and repeated actions", "Ogni estate andavamo al mare.", "Every summer we used to go to the seaside."],
            ["Descriptions of people and places", "La casa era grande e aveva un giardino.", "The house was big and had a garden."],
            ["Age, time and weather", "Avevo sette anni. Faceva caldo.", "I was seven. It was hot."],
            ["Feelings and states", "Ero felice e non avevo paura.", "I was happy and I wasn't afraid."]
          ],
          tcols: "eie",
          examples: [
            ["A scuola facevo sempre molte domande.", "At school I always used to ask lots of questions."],
            ["Mio padre lavorava anche il sabato.", "My father used to work on Saturdays too."],
            ["Avevamo un cane che si chiamava Lampo.", "We had a dog called Lampo."]
          ]
        }
      ],
      phrases: [
        ["Da piccolo abitavo in campagna.", "As a child I lived in the countryside."],
        ["Dove andavi in vacanza da bambina?", "Where did you go on holiday as a little girl?"],
        ["Avevamo un cane che si chiamava Lampo.", "We had a dog called Lampo."],
        ["Mia nonna cucinava sempre la domenica.", "My grandmother always cooked on Sundays."],
        ["Ero un bambino timido e tranquillo.", "I was a shy, quiet child."],
        ["Ogni estate andavamo al mare.", "Every summer we used to go to the seaside."],
        ["A scuola facevo sempre molte domande.", "At school I always asked lots of questions."],
        ["Una volta non c'erano i cellulari.", "Once upon a time there were no mobile phones."],
        ["Che cosa facevate dopo la scuola?", "What did you use to do after school?"],
        ["Mio padre lavorava anche il sabato.", "My father used to work on Saturdays too."]
      ],
      dialogue: {
        title: "Una vecchia foto",
        setting: "Tommaso finds an old photograph on Chiara's bookshelf and asks her about it.",
        lines: [
          ["Tommaso", "Chi è questa bambina con gli occhiali?", "Who is this little girl with glasses?"],
          ["Chiara", "Sono io! Avevo sette anni e facevo la seconda elementare.", "That's me! I was seven and in the second year of primary school."],
          ["Tommaso", "Davvero? Avevi i capelli corti! Dove abitavi?", "Really? You had short hair! Where did you live?"],
          ["Chiara", "Abitavamo in un piccolo paese vicino a Lecce. La casa aveva un cortile grande.", "We lived in a small village near Lecce. The house had a big courtyard."],
          ["Tommaso", "E com'eri da piccola? Tranquilla?", "And what were you like as a child? Quiet?"],
          ["Chiara", "Per niente! Ero molto vivace e litigavo sempre con mio fratello.", "Not at all! I was very lively and I was always arguing with my brother."],
          ["Tommaso", "Io invece ero timido. Stavo a casa e leggevo fumetti.", "I was shy, on the other hand. I used to stay at home and read comics."],
          ["Chiara", "Noi giocavamo fuori tutto il giorno. D'estate andavamo al mare con i nonni.", "We used to play outside all day. In summer we went to the seaside with our grandparents."],
          ["Tommaso", "Che bello. Io passavo le vacanze in città perché i miei genitori lavoravano.", "How lovely. I used to spend the holidays in the city because my parents were working."],
          ["Chiara", "E ti annoiavi?", "And did you get bored?"],
          ["Tommaso", "Un po'. Ma la sera andavo con mio padre a prendere il gelato.", "A bit. But in the evening I used to go for an ice cream with my father."],
          ["Chiara", "Vedi? Anche in città l'infanzia era bella!", "You see? Childhood was good in the city too!"]
        ],
        questions: [
          { q: "How old is Chiara in the photo?", options: ["Seven", "Six", "Ten"], a: 0 },
          { q: "What was Chiara like as a child?", options: ["Shy and quiet", "Strict", "Very lively"], a: 2 },
          { q: "Why did Tommaso spend his holidays in the city?", options: ["He didn't like the sea", "His parents were working", "His grandparents lived there"], a: 1 }
        ]
      },
      drills: [
        { q: "Da bambino io ___ sempre a calcio.", a: "giocavo", options: ["giocava", "giocavo", "giocavi"], en: "As a boy I always used to play football." },
        { q: "Mia nonna ___ una casa in campagna.", a: "aveva", options: ["avevo", "avevano", "aveva"], en: "My grandmother had a house in the countryside." },
        { q: "Noi ___ al mare ogni estate.", a: "andavamo", options: ["andavamo", "andavate", "andavano"], en: "We used to go to the seaside every summer." },
        { q: "Tu dove ___ da piccolo?", a: "abitavi", options: ["abitavo", "abitavi", "abitava"], en: "Where did you live as a child?" },
        { q: "I miei genitori ___ molto.", a: "lavoravano", options: ["lavorava", "lavoravamo", "lavoravano"], en: "My parents used to work a lot." },
        { q: "Da piccola Sara ___ molto timida.", a: "era", options: ["ero", "era", "erano"], en: "As a child Sara was very shy." },
        { q: "Che cosa ___ voi la domenica?", a: "facevate", options: ["facevate", "facevamo", "facevano"], en: "What did you (all) use to do on Sundays?" },
        { q: "Mio nonno ___ sempre un caffè dopo pranzo.", a: "beveva", options: ["bevevo", "beviva", "beveva"], en: "My grandfather always drank a coffee after lunch." },
        { q: "Io e mio fratello ___ nella stessa camera.", a: "dormivamo", options: ["dormivano", "dormivamo", "dormivate"], en: "My brother and I slept in the same room." },
        { q: "Mia madre ___ sempre la verità.", a: "diceva", options: ["diceva", "dicevo", "direva"], en: "My mother always told the truth." },
        { q: "A sei anni io ___ già gli occhiali.", a: "portavo", options: ["portavi", "portavo", "portavano"], en: "At six I already wore glasses." },
        { q: "Nel mio paese non ___ molti negozi.", a: "c'erano", options: ["c'era", "c'eravamo", "c'erano"], en: "In my village there weren't many shops." },
        { q: "Da bambini noi ___ molti cartoni animati.", a: "guardavamo", options: ["guardavano", "guardavamo", "guardavate"], en: "As children we used to watch a lot of cartoons." },
        { q: "Mio fratello ___ sempre fumetti.", a: "leggeva", options: ["leggevo", "leggevano", "leggeva"], en: "My brother was always reading comics." },
        { q: "Voi dove ___ quando eravate piccoli?", a: "abitavate", options: ["abitavate", "abitavamo", "abitavano"], en: "Where did you (all) live when you were little?" },
        { q: "La nostra maestra ___ molto severa.", a: "era", options: ["erano", "eri", "era"], en: "Our teacher was very strict." },
        { q: "Da piccolo io non ___ mai la verdura.", a: "mangiavo", options: ["mangiava", "mangiavo", "mangiavano"], en: "As a child I never ate vegetables." },
        { q: "I miei nonni ___ un grande giardino.", a: "avevano", options: ["aveva", "avevano", "avevate"], en: "My grandparents had a big garden." },
        { q: "D'inverno ___ molto freddo in montagna.", a: "faceva", options: ["faceva", "facevano", "facevo"], en: "In winter it was very cold in the mountains." },
        { q: "Tu ___ timido da bambino?", a: "eri", options: ["ero", "eri", "era"], en: "Were you shy as a child?" },
        { q: "Ogni sera mia madre ___ una storia.", a: "raccontava", options: ["raccontavo", "raccontavi", "raccontava"], en: "Every evening my mother used to tell a story." },
        { q: "Che cosa ___ tu a colazione?", a: "bevevi", options: ["bevevo", "bevevi", "bevevate"], en: "What did you use to drink at breakfast?" }
      ],
      reading: {
        title: "Le estati dai nonni",
        text: "Quando ero piccola, passavo ogni estate dai miei nonni, in un paese della Toscana. La loro casa era vecchia ma grande, e aveva un cortile con molti fiori. Mio nonno era alto e magro, portava sempre un cappello e non parlava molto, ma era molto dolce. Mia nonna invece era piccola e vivace, e cucinava tutto il giorno.\n\nLa mattina io e mio cugino andavamo in bicicletta fino al fiume. Il pomeriggio faceva troppo caldo, così restavamo in casa e leggevamo fumetti. La sera giocavamo a nascondino in cortile con i bambini dei vicini.\n\nNon c'era la televisione e non avevamo il telefono, ma non mi annoiavo mai. Mi ricordo ancora il profumo del pane di mia nonna.",
        en: "When I was little, I used to spend every summer at my grandparents', in a village in Tuscany. Their house was old but big, and it had a courtyard with lots of flowers. My grandfather was tall and thin, always wore a hat and didn't talk much, but he was very sweet. My grandmother, on the other hand, was small and lively, and cooked all day long.\n\nIn the morning my cousin and I used to cycle to the river. In the afternoon it was too hot, so we stayed indoors and read comics. In the evening we played hide-and-seek in the courtyard with the neighbours' children.\n\nThere was no television and we had no telephone, but I never got bored. I still remember the smell of my grandmother's bread.",
        questions: [
          { q: "Where did the writer spend her summers?", options: ["At the seaside", "In a city in Tuscany", "At her grandparents' in a village"], a: 2 },
          { q: "What was her grandfather like?", options: ["Tall, thin and quiet", "Small and lively", "Strict and talkative"], a: 0 },
          { q: "What did the children do in the afternoon?", options: ["They cycled to the river", "They stayed indoors and read comics", "They played hide-and-seek"], a: 1 },
          { q: "What does she still remember?", options: ["The smell of her grandmother's bread", "Her grandfather's hat", "The television programmes"], a: 0 }
        ]
      },
      writing: {
        prompt: "Write a short post for your language school's blog about your childhood. Say where you lived, what you were like and what you used to do in your free time.",
        words: [50, 80],
        model: "Da piccolo abitavo a Leeds, in una casa con un piccolo giardino. Ero un bambino timido e portavo gli occhiali. Avevo un cane che si chiamava Max e giocavo sempre con lui dopo la scuola. Il sabato andavo al parco con mio padre e giocavamo a calcio. D'estate passavamo due settimane al mare con i nonni. Non avevo molti giocattoli, ma leggevo molti fumetti ed ero felice."
      },
      speaking: {
        prompt: "Describe a person who was important to you when you were a child.",
        points: ["Who the person was", "What they looked like", "What their character was like", "What you used to do together"],
        model: "Quando ero piccola, una persona molto importante per me era mia nonna Rosa. Era piccola, aveva i capelli bianchi e portava gli occhiali. Era una donna vivace e gentile, e non era mai severa con me. Abitava vicino a casa nostra, così andavo da lei ogni pomeriggio dopo la scuola. Facevamo i dolci insieme e lei raccontava storie della sua infanzia. Mi ricordo ancora la sua cucina e il suo giardino."
      },
      roleplay: {
        scenario: "You are looking at old family photos with an Italian friend. Describe what you were like as a child, where you lived and what you used to do in the summer.",
        role: "an Italian friend who is curious about your childhood and shares memories of their own",
        starter: "Che bella foto! Questo sei tu? Com'eri da piccolo?"
      },
      culture: "Italian school summer holidays last about three months, so many Italians have childhood memories of long summers at the seaside or in the grandparents' village. Grandparents (i nonni) still play a big part in everyday childcare."
    },

    // ------------------------------------------------------------------ a2-04
    {
      id: "a2-04",
      title: "Che cosa è successo?",
      subtitle: "Telling a story: passato prossimo or imperfetto",
      goals: [
        "Tell a short story about something that happened",
        "Set the scene with the imperfetto and narrate events with the passato prossimo",
        "Link actions with mentre, quando and all'improvviso"
      ],
      vocab: [
        ["succedere", "to happen", "Che cosa è successo ieri sera?", "What happened last night?"],
        ["l'incidente", "accident", "Ho visto un incidente davanti alla stazione.", "I saw an accident in front of the station."],
        ["cadere", "to fall", "Sono caduta dalla bicicletta.", "I fell off my bike."],
        ["scivolare", "to slip", "Pioveva e sono scivolato sulle scale.", "It was raining and I slipped on the stairs."],
        ["farsi male", "to hurt oneself", "Sei caduto? Ti sei fatto male?", "Did you fall? Did you hurt yourself?"],
        ["rompere", "to break", "Ho rotto il telefono nuovo.", "I broke my new phone."],
        ["il rumore", "noise", "Dormivo quando ho sentito un rumore.", "I was sleeping when I heard a noise."],
        ["spaventarsi", "to get scared", "Mi sono spaventata quando è andata via la luce.", "I got scared when the lights went out."],
        ["gridare", "to shout", "Una signora gridava in mezzo alla strada.", "A lady was shouting in the middle of the street."],
        ["il ladro", "thief", "Il ladro è entrato dalla finestra.", "The thief got in through the window."],
        ["rubare", "to steal", "Hanno rubato la bicicletta di Marco.", "Someone stole Marco's bike."],
        ["il portafoglio", "wallet", "Ho lasciato il portafoglio sul tavolo del bar.", "I left my wallet on the table at the café."],
        ["accorgersi", "to notice / to realise", "Mi sono accorta che non avevo le chiavi.", "I realised that I didn't have my keys."],
        ["il temporale", "thunderstorm", "Mentre tornavamo a casa è arrivato un temporale.", "While we were coming home a thunderstorm arrived."],
        ["bagnato", "wet", "Eravamo tutti bagnati.", "We were all wet."],
        ["ridere", "to laugh", "Abbiamo riso tutta la sera.", "We laughed all evening."],
        ["la sorpresa", "surprise", "Che sorpresa! Non sapevo della festa.", "What a surprise! I didn't know about the party."],
        ["strano", "strange", "Era una serata strana.", "It was a strange evening."],
        ["mentre", "while", "Mentre cucinavo, ascoltavo la radio.", "While I was cooking, I was listening to the radio."],
        ["all'improvviso", "suddenly", "All'improvviso è andata via la luce.", "Suddenly the lights went out."],
        ["per fortuna", "luckily", "Per fortuna avevo un ombrello.", "Luckily I had an umbrella."],
        ["purtroppo", "unfortunately", "Purtroppo il negozio era chiuso.", "Unfortunately the shop was closed."]
      ],
      grammar: [
        {
          h: "Passato prossimo or imperfetto?",
          body: "A story needs both tenses. The **imperfetto** paints the scene: what was going on, what things were like, what people used to do. The **passato prossimo** moves the story forward: the things that happened, one after another, each seen as complete.\n\nA quick test: if English would say *was doing* or *used to do*, choose the imperfetto. If English uses a simple *did* for a single event, choose the passato prossimo. Note that **essere** and **avere** in descriptions are almost always imperfetto: **ero stanco**, **avevo fame**.",
          table: [
            ["Imperfetto", "background, description, ongoing action, habit", "Pioveva. Ero a casa. Guardavo un film."],
            ["Passato prossimo", "completed event, a step in the story", "È arrivato Paolo. Ho aperto la porta."],
            ["Imperfetto signals", "di solito, sempre, ogni giorno, mentre, da piccolo", "Di solito andavo a piedi."],
            ["Passato prossimo signals", "ieri, stamattina, una volta, all'improvviso, alla fine", "Ieri ho preso l'autobus."]
          ],
          tcols: ["iei", "iei", "eii", "eii"],
          examples: [
            ["Era tardi e avevamo fame.", "It was late and we were hungry."],
            ["Sono scivolato e sono caduto.", "I slipped and fell."],
            ["Non sono uscita perché ero stanca.", "I didn't go out because I was tired."],
            ["Di solito andavo a piedi, ma ieri ho preso l'autobus.", "I usually walked, but yesterday I took the bus."]
          ]
        },
        {
          h: "Mentre, quando, all'improvviso",
          body: "The classic story pattern is an ongoing action interrupted by an event. The ongoing action is in the imperfetto, often introduced by **mentre** (*while*); the interruption is in the passato prossimo, often introduced by **quando** (*when*) or **all'improvviso** (*suddenly*).\n\n**Mentre** is always followed by the imperfetto in a past story. Two actions going on at the same time are both imperfetto: **mentre cucinavo, ascoltavo la radio**.",
          table: [
            ["mentre + imperfetto, passato prossimo", "Mentre cucinavo, è arrivata mia madre.", "While I was cooking, my mother arrived."],
            ["imperfetto + quando + passato prossimo", "Dormivo quando ho sentito un rumore.", "I was sleeping when I heard a noise."],
            ["all'improvviso + passato prossimo", "All'improvviso ha cominciato a piovere.", "Suddenly it started to rain."],
            ["mentre + imperfetto, imperfetto", "Mentre io studiavo, lui dormiva.", "While I was studying, he was sleeping."]
          ],
          tcols: "iie",
          examples: [
            ["Mentre aspettavo l'autobus, ho incontrato Anna.", "While I was waiting for the bus, I met Anna."],
            ["Camminavamo in centro quando è arrivato il temporale.", "We were walking in the centre when the storm arrived."],
            ["All'improvviso ho sentito un rumore strano.", "Suddenly I heard a strange noise."]
          ]
        },
        {
          h: "Putting a story in order",
          body: "A few small words make a story easy to follow. Start with **prima** or **all'inizio**, continue with **poi** and **dopo**, mark the turning point with **a un certo punto**, and close with **alla fine**. Add **per fortuna** or **purtroppo** to show how you feel about what happened.",
          table: [
            ["prima / all'inizio", "first / at the beginning"],
            ["poi / dopo", "then / afterwards"],
            ["a un certo punto", "at a certain point"],
            ["alla fine", "in the end"]
          ],
          tcols: "ie",
          examples: [
            ["Prima ho chiamato Luca, poi sono uscita.", "First I called Luca, then I went out."],
            ["A un certo punto è andata via la luce.", "At a certain point the lights went out."],
            ["Alla fine abbiamo riso tutti.", "In the end we all laughed."]
          ]
        }
      ],
      phrases: [
        ["Che cosa è successo?", "What happened?"],
        ["Mentre cucinavo, è arrivata mia madre.", "While I was cooking, my mother arrived."],
        ["Pioveva e non avevo l'ombrello.", "It was raining and I didn't have my umbrella."],
        ["All'improvviso ho sentito un rumore strano.", "Suddenly I heard a strange noise."],
        ["Sono scivolato e sono caduto.", "I slipped and fell."],
        ["Dormivamo quando è arrivato il temporale.", "We were sleeping when the storm arrived."],
        ["Per fortuna non mi sono fatto male.", "Luckily I didn't hurt myself."],
        ["Ieri hanno rubato il portafoglio a Luca.", "Yesterday someone stole Luca's wallet."],
        ["Mentre aspettavo l'autobus, ho incontrato Anna.", "While I was waiting for the bus, I met Anna."],
        ["Alla fine abbiamo riso tutti.", "In the end we all laughed."]
      ],
      dialogue: {
        title: "Una serata strana",
        setting: "Marta tells her friend Fabio about a frightening moment at home the night before.",
        lines: [
          ["Fabio", "Marta, che faccia! Che cosa è successo?", "Marta, you look terrible! What happened?"],
          ["Marta", "Ieri ho avuto una serata molto strana. Ero a casa da sola e guardavo un film.", "Yesterday I had a very strange evening. I was at home alone, watching a film."],
          ["Fabio", "E poi?", "And then?"],
          ["Marta", "All'improvviso è andata via la luce. Fuori c'era un temporale.", "Suddenly the lights went out. There was a thunderstorm outside."],
          ["Fabio", "Hai avuto paura?", "Were you frightened?"],
          ["Marta", "Un po'. Mentre cercavo una candela, ho sentito un rumore in cucina.", "A bit. While I was looking for a candle, I heard a noise in the kitchen."],
          ["Fabio", "Un ladro?", "A burglar?"],
          ["Marta", "Così pensavo! Mi sono spaventata e ho gridato. Poi sono scivolata e sono caduta.", "That's what I thought! I got scared and screamed. Then I slipped and fell."],
          ["Fabio", "Oddio! Ti sei fatta male?", "Oh no! Did you hurt yourself?"],
          ["Marta", "No, per fortuna no. E sai chi era? Il gatto dei vicini! Era tutto bagnato.", "No, luckily not. And do you know who it was? The neighbours' cat! It was soaking wet."],
          ["Fabio", "Il gatto? E come è entrato?", "The cat? And how did it get in?"],
          ["Marta", "Dalla finestra: era aperta. Alla fine abbiamo guardato il film insieme!", "Through the window: it was open. In the end we watched the film together!"]
        ],
        questions: [
          { q: "What was Marta doing when the lights went out?", options: ["Cooking dinner", "Watching a film", "Sleeping"], a: 1 },
          { q: "What happened when Marta got scared?", options: ["She called the police", "She ran out of the house", "She screamed, slipped and fell"], a: 2 },
          { q: "Who made the noise in the kitchen?", options: ["The neighbours' cat", "A burglar", "Her friend Fabio"], a: 0 }
        ]
      },
      drills: [
        { q: "Mentre ___, è arrivato Paolo.", a: "mangiavamo", options: ["abbiamo mangiato", "mangiavamo", "mangiamo"], en: "While we were eating, Paolo arrived." },
        { q: "Ieri sera ___ un film e poi sono andato a letto.", a: "ho visto", options: ["vedevo", "vedo", "ho visto"], en: "Last night I watched a film and then went to bed." },
        { q: "Quando ero piccolo, ___ sempre in bicicletta.", a: "andavo", options: ["andavo", "sono andato", "vado"], en: "When I was little, I always went by bike." },
        { q: "Camminavo per strada quando ___ un vecchio amico.", a: "ho incontrato", options: ["incontravo", "ho incontrato", "incontro"], en: "I was walking down the street when I met an old friend." },
        { q: "All'improvviso ___ a piovere.", a: "ha cominciato", options: ["cominciava", "cominciare", "ha cominciato"], en: "Suddenly it started to rain." },
        { q: "Ieri non sono uscita perché ___ stanca.", a: "ero", options: ["sono stata", "ero", "eri"], en: "Yesterday I didn't go out because I was tired." },
        { q: "Mentre Luca dormiva, i ladri ___ in casa.", a: "sono entrati", options: ["entravano", "sono entrati", "hanno entrato"], en: "While Luca was sleeping, the thieves got into the house." },
        { q: "Da bambina Marta ___ i capelli lunghi.", a: "aveva", options: ["aveva", "ha avuto", "è avuta"], en: "As a little girl Marta had long hair." },
        { q: "Stamattina Sara ___ dalle scale.", a: "è caduta", options: ["cadeva", "ha caduto", "è caduta"], en: "This morning Sara fell down the stairs." },
        { q: "___ le otto quando siamo arrivati.", a: "Erano", options: ["Sono state", "Erano", "Era"], en: "It was eight o'clock when we arrived." },
        { q: "Ho aperto la porta, ___ e ho acceso la luce.", a: "sono entrato", options: ["entravo", "sono entrato", "entrare"], en: "I opened the door, went in and switched on the light." },
        { q: "Di solito ___ a piedi, ma ieri ho preso l'autobus.", a: "andavo", options: ["sono andato", "andare", "andavo"], en: "I usually walked, but yesterday I took the bus." },
        { q: "Mentre mi ___ la doccia, è arrivato un messaggio.", a: "facevo", options: ["ho fatto", "facevo", "faccio"], en: "While I was taking a shower, a message arrived." },
        { q: "Ieri Paolo ___ il portafoglio in treno.", a: "ha perso", options: ["perdeva", "è perso", "ha perso"], en: "Yesterday Paolo lost his wallet on the train." },
        { q: "Quando sono uscita, ___ e faceva freddo.", a: "pioveva", options: ["pioveva", "ha piovuto", "piove"], en: "When I went out, it was raining and it was cold." },
        { q: "Sabato scorso noi ___ a una festa.", a: "siamo andati", options: ["andavamo", "siamo andati", "abbiamo andato"], en: "Last Saturday we went to a party." },
        { q: "Il bambino gridava perché ___ fame.", a: "aveva", options: ["ha avuto", "avevo", "aveva"], en: "The child was shouting because he was hungry." },
        { q: "Guardavo la TV quando ___ un rumore strano.", a: "ho sentito", options: ["sentivo", "ho sentito", "sento"], en: "I was watching TV when I heard a strange noise." },
        { q: "Stamattina ___ alle sei e sono andato a correre.", a: "mi sono alzato", options: ["mi sono alzato", "mi alzavo", "mi alzo"], en: "This morning I got up at six and went running." },
        { q: "Quando ero bambino, mia nonna ___ la pasta ogni domenica.", a: "faceva", options: ["ha fatto", "faceva", "fare"], en: "When I was a child, my grandmother used to make pasta every Sunday." },
        { q: "Marta ___ mentre scendeva dall'autobus.", a: "è scivolata", options: ["scivolava", "ha scivolato", "è scivolata"], en: "Marta slipped while she was getting off the bus." },
        { q: "Non ho comprato il vestito perché ___ troppo.", a: "costava", options: ["è costato", "costava", "costare"], en: "I didn't buy the dress because it cost too much." }
      ],
      reading: {
        title: "Una giornata sfortunata",
        text: "Ieri è stata una giornata davvero strana. Erano le otto di mattina, pioveva forte e io ero in ritardo. Mentre correvo verso la fermata dell'autobus, sono scivolato e sono caduto. Per fortuna non mi sono fatto male, ma i miei pantaloni erano tutti bagnati.\n\nSull'autobus c'era molta gente. A un certo punto mi sono accorto che non avevo più il portafoglio. Ho pensato subito a un ladro e mi sono spaventato: dentro c'erano i documenti e cento euro!\n\nQuando sono arrivato in ufficio, ero stanco e arrabbiato. All'improvviso ha telefonato mia moglie: il portafoglio era a casa, sul tavolo della cucina. Alla fine ho riso anch'io. La sera siamo andati al ristorante, ma ha pagato lei!",
        en: "Yesterday was a really strange day. It was eight in the morning, it was raining hard and I was late. While I was running towards the bus stop, I slipped and fell. Luckily I didn't hurt myself, but my trousers were soaking wet.\n\nThere were a lot of people on the bus. At a certain point I realised that I no longer had my wallet. I immediately thought of a thief and got scared: my documents and a hundred euros were inside!\n\nWhen I got to the office, I was tired and angry. Suddenly my wife phoned: the wallet was at home, on the kitchen table. In the end I laughed too. In the evening we went to a restaurant, but she paid!",
        questions: [
          { q: "What was the weather like that morning?", options: ["It was raining hard", "It was sunny", "It was snowing"], a: 0 },
          { q: "What happened on the way to the bus stop?", options: ["He lost his keys", "He missed the bus", "He slipped and fell"], a: 2 },
          { q: "What did he think on the bus?", options: ["That he had left his wallet at the office", "That a thief had taken his wallet", "That he had forgotten his documents"], a: 1 },
          { q: "Where was the wallet in the end?", options: ["On the bus", "In his office", "At home on the kitchen table"], a: 2 }
        ]
      },
      writing: {
        prompt: "Write a message to an Italian friend about something unexpected that happened to you last week. Say where you were, what you were doing, what happened and how it ended.",
        words: [50, 80],
        model: "Ciao Elena! Sai che cosa è successo sabato? Ero al parco con il cane e faceva bel tempo. Mentre camminavo, parlavo al telefono con mia sorella. All'improvviso il cane ha visto un gatto e ha cominciato a correre. Io sono caduta e ho rotto il telefono! Per fortuna non mi sono fatta male. Un ragazzo gentile ha preso il cane. Alla fine abbiamo riso tutti e due."
      },
      speaking: {
        prompt: "Tell the story of a journey or a day when something went wrong.",
        points: ["Where you were and who with", "What the situation was like", "What happened", "How it ended"],
        model: "Due anni fa ero in vacanza in Sicilia con un amico. Era agosto, faceva molto caldo e noi aspettavamo il treno per Palermo. Mentre compravo una bottiglia d'acqua, il treno è partito con il mio amico e con la mia valigia. Io non avevo il telefono, perché era nella valigia, e mi sono spaventato. Per fortuna un signore gentile ha chiamato il mio amico con il suo telefono. Alla fine ho preso il treno successivo e la sera abbiamo riso molto."
      },
      roleplay: {
        scenario: "Something unexpected happened to you yesterday (a small accident, a surprise or a lost object). Tell your friend the story: set the scene, say what happened and how it ended.",
        role: "an Italian friend who reacts with surprise and keeps asking 'E poi?'",
        starter: "Ciao! Hai una faccia strana oggi. Che cosa ti è successo?"
      },
      culture: "When listening to a story Italians react out loud: Davvero? (Really?), Oddio! (Oh no!), Meno male! (Thank goodness!). In everyday speech the passato prossimo is the normal narrative past; the passato remoto you will see in novels is rare in conversation in most of northern and central Italy."
    },

    // ------------------------------------------------------------------ a2-05
    {
      id: "a2-05",
      title: "Lo prendo!",
      subtitle: "Clothes shopping and direct object pronouns",
      goals: [
        "Ask for sizes and try clothes on",
        "Replace nouns with lo, la, li, le",
        "Use mi, ti, ci, vi as direct objects",
        "Make the participle agree after lo, la, li, le"
      ],
      vocab: [
        ["il vestito", "dress", "Questo vestito è bello: lo provo.", "This dress is nice: I'll try it on."],
        ["la camicia", "shirt", "La camicia bianca? La metto domani.", "The white shirt? I'll wear it tomorrow."],
        ["la maglietta", "T-shirt", "Cerco una maglietta di cotone.", "I'm looking for a cotton T-shirt."],
        ["il maglione", "sweater / jumper", "Il maglione di lana è caldo.", "The wool sweater is warm."],
        ["i pantaloni", "trousers", "I pantaloni neri li ho comprati ieri.", "I bought the black trousers yesterday."],
        ["la gonna", "skirt", "Questa gonna è troppo corta.", "This skirt is too short."],
        ["la giacca", "jacket", "Ho visto una giacca in vetrina.", "I saw a jacket in the window."],
        ["le scarpe", "shoes", "Le scarpe nuove le porto stasera.", "I'm wearing the new shoes tonight."],
        ["gli stivali", "boots", "D'inverno porto sempre gli stivali.", "In winter I always wear boots."],
        ["la sciarpa", "scarf", "Hai una sciarpa? Fa freddo.", "Have you got a scarf? It's cold."],
        ["la taglia", "size (clothes)", "Che taglia porta, signora?", "What size do you take, madam?"],
        ["il numero", "size (shoes)", "Porto il numero trentanove.", "I take a size thirty-nine."],
        ["il camerino", "fitting room", "Il camerino è in fondo a destra.", "The fitting room is at the back on the right."],
        ["lo sconto", "discount", "C'è uno sconto del venti per cento.", "There is a twenty per cent discount."],
        ["i saldi", "sales", "A gennaio cominciano i saldi.", "The sales start in January."],
        ["la vetrina", "shop window", "Mi piace il cappotto in vetrina.", "I like the coat in the window."],
        ["lo scontrino", "receipt", "Lo scontrino? L'ho messo nella borsa.", "The receipt? I put it in my bag."],
        ["la cassa", "till / checkout", "Può pagare alla cassa.", "You can pay at the till."],
        ["provare", "to try on", "Posso provare questi pantaloni?", "Can I try these trousers on?"],
        ["cambiare", "to exchange / to change", "Vorrei cambiare questa camicia.", "I'd like to exchange this shirt."],
        ["stretto", "tight / narrow", "Questi pantaloni sono un po' stretti.", "These trousers are a bit tight."],
        ["largo", "loose / wide", "Il maglione è troppo largo.", "The sweater is too loose."]
      ],
      grammar: [
        {
          h: "Direct object pronouns: forms and position",
          body: "A direct object pronoun replaces a noun that receives the action directly, with no preposition: *I buy the jacket* becomes *I buy it*. Unlike English, the Italian pronoun goes **before** the conjugated verb: **la compro**. In the negative, **non** comes first: **non la compro**.\n\nWith an infinitive the pronoun attaches to its end (the final **-e** drops): **voglio provarla**. With a modal verb you may also put it before the modal: **la voglio provare**. The formal *you* is **La** for both men and women: **La aiuto, signore?**",
          table: [
            ["mi", "me", "Mi aspetti?"],
            ["ti", "you (informal)", "Ti chiamo dopo."],
            ["lo", "him / it (masculine)", "Il vestito? Lo prendo."],
            ["la / La", "her / it (feminine) / you (formal)", "La giacca? La prendo."],
            ["ci", "us", "Ci accompagni?"],
            ["vi", "you (plural)", "Vi aspetto fuori."],
            ["li", "them (masculine)", "I pantaloni? Li provo."],
            ["le", "them (feminine)", "Le scarpe? Le compro."]
          ],
          tcols: "iei",
          examples: [
            ["Bella questa gonna! La provo subito.", "This skirt is nice! I'll try it on right away."],
            ["Dov'è la sciarpa? Non la trovo.", "Where is the scarf? I can't find it."],
            ["Questi stivali sono cari: non li compro.", "These boots are expensive: I'm not buying them."],
            ["Posso provarlo? / Lo posso provare?", "Can I try it on?"]
          ]
        },
        {
          h: "Pronouns with the passato prossimo: l'ho comprata",
          body: "Before **avere**, **lo** and **la** shorten to **l'**: **l'ho**, **l'hai**, **l'ha**. **Li** and **le** never shorten.\n\nThis is the one case where a participle with **avere** changes: after **lo, la, li, le** it *must* agree with the pronoun. The ending tells you what **l'** stands for: **l'ho comprato** (it, masculine) but **l'ho comprata** (it, feminine). After **mi, ti, ci, vi** agreement is optional.",
          table: [
            ["il vestito", "L'ho comprato.", "-o"],
            ["la giacca", "L'ho comprata.", "-a"],
            ["i pantaloni", "Li ho comprati.", "-i"],
            ["le scarpe", "Le ho comprate.", "-e"]
          ],
          tcols: "ii-",
          examples: [
            ["Hai visto Anna? Sì, l'ho vista ieri.", "Have you seen Anna? Yes, I saw her yesterday."],
            ["I pantaloni li ho provati, ma sono stretti.", "I tried the trousers on, but they are tight."],
            ["Le scarpe le ho pagate cinquanta euro.", "I paid fifty euros for the shoes."],
            ["Il vestito rosso l'ho visto in vetrina.", "I saw the red dress in the window."]
          ]
        },
        {
          h: "Two handy uses: lo so and eccolo",
          body: "**Lo** can stand for a whole idea, like English *it* or *that*: **lo so** (*I know*), **non lo so** (*I don't know*). English often leaves this *it* out; Italian does not.\n\nPronouns also attach to **ecco** (*here is / here are*): **eccolo**, **eccola**, **eccoli**, **eccole**, **eccomi** (*here I am*).",
          examples: [
            ["Dov'è il camerino? Non lo so.", "Where is the fitting room? I don't know."],
            ["Cerca la cinquantadue? Eccola.", "Are you looking for the fifty-two? Here it is."],
            ["Dove sono i miei occhiali? Eccoli!", "Where are my glasses? Here they are!"]
          ]
        }
      ],
      phrases: [
        ["Posso provare questa giacca?", "Can I try this jacket on?"],
        ["La prendo, grazie.", "I'll take it, thanks."],
        ["Questi pantaloni non li compro.", "I'm not buying these trousers."],
        ["Li ho provati, ma sono stretti.", "I tried them on, but they are tight."],
        ["Dov'è la sciarpa? Non la trovo.", "Where is the scarf? I can't find it."],
        ["Le scarpe le ho pagate cinquanta euro.", "I paid fifty euros for the shoes."],
        ["Che taglia porta?", "What size do you take?"],
        ["Mi aspetti davanti al camerino?", "Will you wait for me outside the fitting room?"],
        ["Ti chiamo quando esco dal negozio.", "I'll call you when I leave the shop."],
        ["Il vestito rosso l'ho visto in vetrina.", "I saw the red dress in the window."]
      ],
      dialogue: {
        title: "In un negozio di abbigliamento",
        setting: "Giorgio goes into a clothes shop in Bologna to try on a jacket he saw in the window.",
        lines: [
          ["Commessa", "Buongiorno! Posso aiutarla?", "Good morning! Can I help you?"],
          ["Giorgio", "Buongiorno. Ho visto una giacca blu in vetrina. Posso provarla?", "Good morning. I saw a blue jacket in the window. Can I try it on?"],
          ["Commessa", "Certo. Che taglia porta?", "Of course. What size do you take?"],
          ["Giorgio", "Di solito la cinquanta.", "Usually a fifty."],
          ["Commessa", "Eccola. Il camerino è lì in fondo, a sinistra.", "Here it is. The fitting room is down there, on the left."],
          ["Giorgio", "Grazie... Mmm, è un po' stretta. Ha la cinquantadue?", "Thanks... Hmm, it's a bit tight. Do you have a fifty-two?"],
          ["Commessa", "La cerco subito... Sì, l'ho trovata. Eccola.", "I'll look for it right away... Yes, I've found it. Here it is."],
          ["Giorgio", "Questa va bene. Come sto?", "This one fits. How do I look?"],
          ["Commessa", "Sta molto bene! E oggi c'è uno sconto del trenta per cento.", "You look very good! And today there is a thirty per cent discount."],
          ["Giorgio", "Perfetto, la prendo. Avete anche dei pantaloni grigi?", "Perfect, I'll take it. Do you also have grey trousers?"],
          ["Commessa", "Sì, li abbiamo ricevuti ieri. Li vuole provare?", "Yes, we got them in yesterday. Would you like to try them on?"],
          ["Giorgio", "No, grazie, oggi no. Posso pagare la giacca con la carta?", "No, thanks, not today. Can I pay for the jacket by card?"]
        ],
        questions: [
          { q: "Where did Giorgio first see the jacket?", options: ["In the shop window", "On a website", "On a friend"], a: 0 },
          { q: "Why does he ask for a different size?", options: ["The first one is too loose", "The first one is a bit tight", "He doesn't like the colour"], a: 1 },
          { q: "What does he decide about the grey trousers?", options: ["He buys them too", "He tries them on", "He doesn't try them on today"], a: 2 }
        ]
      },
      drills: [
        { q: "Bella questa gonna! ___ compro.", a: "La", options: ["Lo", "La", "Le"], en: "This skirt is nice! I'll buy it." },
        { q: "I pantaloni? ___ provo subito.", a: "Li", options: ["Lo", "Le", "Li"], en: "The trousers? I'll try them on right away." },
        { q: "Dove sono le chiavi? Non ___ trovo.", a: "le", options: ["le", "li", "la"], en: "Where are the keys? I can't find them." },
        { q: "Il maglione è caro, non ___ prendo.", a: "lo", options: ["la", "lo", "li"], en: "The sweater is expensive, I'm not taking it." },
        { q: "Marco, ___ chiamo stasera, va bene?", a: "ti", options: ["mi", "si", "ti"], en: "Marco, I'll call you tonight, OK?" },
        { q: "Ragazzi, ___ aspetto davanti al negozio.", a: "vi", options: ["ci", "vi", "si"], en: "Guys, I'll wait for you in front of the shop." },
        { q: "Hai comprato le scarpe? Sì, ___ ho comprate.", a: "le", options: ["li", "le", "l'"], en: "Did you buy the shoes? Yes, I bought them." },
        { q: "Hai visto Anna? Sì, l'ho ___ ieri.", a: "vista", options: ["visto", "viste", "vista"], en: "Have you seen Anna? Yes, I saw her yesterday." },
        { q: "I biglietti? Li ho ___ a casa.", a: "lasciati", options: ["lasciato", "lasciati", "lasciate"], en: "The tickets? I left them at home." },
        { q: "Questa camicia è bella: voglio ___.", a: "provarla", options: ["provarlo", "provarla", "la provare"], en: "This shirt is nice: I want to try it on." },
        { q: "Il vestito rosso? ___ ho visto in vetrina.", a: "L'", options: ["L'", "Li", "Le"], en: "The red dress? I saw it in the window." },
        { q: "Mamma, ___ accompagni alla stazione? Siamo in ritardo.", a: "ci", options: ["si", "ci", "noi"], en: "Mum, will you take us to the station? We're late." },
        { q: "Queste scarpe sono comode: ___ compro.", a: "le", options: ["li", "le", "la"], en: "These shoes are comfortable: I'll buy them." },
        { q: "Signora, ___ aiuto io con le borse.", a: "La", options: ["Lo", "Li", "La"], en: "Madam, I'll help you with your bags." },
        { q: "Dov'è lo scontrino? Non ___ trovo.", a: "lo", options: ["lo", "la", "li"], en: "Where is the receipt? I can't find it." },
        { q: "La giacca? L'ho ___ ieri in centro.", a: "comprata", options: ["comprato", "comprata", "comprate"], en: "The jacket? I bought it yesterday in town." },
        { q: "Gli stivali neri? ___ ho provati, ma sono stretti.", a: "Li", options: ["Le", "L'", "Li"], en: "The black boots? I tried them on, but they're tight." },
        { q: "Mi piace questo maglione. Posso ___?", a: "provarlo", options: ["provarla", "provarlo", "lo provare"], en: "I like this sweater. Can I try it on?" },
        { q: "Le chiavi? Le ho ___ sul tavolo.", a: "messe", options: ["messo", "messi", "messe"], en: "The keys? I put them on the table." },
        { q: "Paolo, ___ senti? Sono qui!", a: "mi", options: ["mi", "io", "me"], en: "Paolo, can you hear me? I'm here!" },
        { q: "Cerco Giulia e Sara. ___ hai viste?", a: "Le", options: ["Li", "Le", "La"], en: "I'm looking for Giulia and Sara. Have you seen them?" },
        { q: "Ecco i pantaloni grigi. Vuole ___?", a: "provarli", options: ["provarle", "provarlo", "provarli"], en: "Here are the grey trousers. Would you like to try them on?" }
      ],
      reading: {
        title: "Un pomeriggio di saldi",
        text: "Ciao Laura!\n\nIeri sono andata in centro perché sono cominciati i saldi. In una vetrina ho visto un cappotto rosso molto elegante e l'ho provato subito. Purtroppo la mia taglia non c'era: la commessa l'ha cercata in magazzino, ma non l'ha trovata. Che peccato!\n\nPoi ho visto degli stivali neri con uno sconto del quaranta per cento. Li ho provati: erano comodi e non troppo stretti, così li ho comprati. Ho preso anche una sciarpa di lana per mia madre. La conosci, lei ha sempre freddo!\n\nA casa però ho avuto una brutta sorpresa: la sciarpa aveva un buco. Domani la porto al negozio e la cambio. Per fortuna ho ancora lo scontrino: l'ho messo nel portafoglio.\n\nMi chiami stasera?\nUn bacio,\nSilvia",
        en: "Hi Laura!\n\nYesterday I went into town because the sales have started. In a shop window I saw a very elegant red coat and tried it on straight away. Unfortunately they didn't have my size: the shop assistant looked for it in the stockroom, but she didn't find it. What a pity!\n\nThen I saw some black boots with a forty per cent discount. I tried them on: they were comfortable and not too tight, so I bought them. I also got a wool scarf for my mother. You know her, she's always cold!\n\nAt home, though, I had a nasty surprise: the scarf had a hole in it. Tomorrow I'm taking it back to the shop and exchanging it. Luckily I still have the receipt: I put it in my wallet.\n\nWill you call me tonight?\nLove,\nSilvia",
        questions: [
          { q: "Why did Silvia go into town?", options: ["To meet Laura", "Because the sales had started", "To exchange a coat"], a: 1 },
          { q: "Why didn't she buy the red coat?", options: ["Her size wasn't available", "It was too expensive", "She didn't like the colour"], a: 0 },
          { q: "What did she buy?", options: ["A coat and boots", "Boots and a wallet", "Boots and a scarf"], a: 2 },
          { q: "What will she do tomorrow?", options: ["Buy another scarf", "Exchange the scarf at the shop", "Look for the receipt"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write an email to an online clothes shop: you bought an item but it is the wrong size. Say what you bought and when, what the problem is, and what you would like to do.",
        words: [50, 80],
        model: "Buongiorno,\nla settimana scorsa ho comprato sul vostro sito una giacca blu, taglia 44. L'ho ricevuta ieri e l'ho provata subito, ma purtroppo è troppo stretta. La giacca mi piace molto e non voglio i soldi indietro: vorrei cambiarla con una taglia 46. La avete ancora? Posso mandarla domani. Ho ancora lo scontrino e lo mando con questa email.\nGrazie e cordiali saluti,\nAnna Brown"
      },
      speaking: {
        prompt: "Describe what you usually wear and talk about the last item of clothing you bought.",
        points: ["What you wear for work or study", "What you wear at the weekend", "The last thing you bought and where", "How much you paid and how often you wear it"],
        model: "Per andare al lavoro di solito porto pantaloni scuri e una camicia; la cravatta non la metto quasi mai. Nel fine settimana preferisco vestiti comodi, come una maglietta e un maglione largo. Il mese scorso ho comprato un paio di scarpe marroni. Le ho viste in vetrina, le ho provate e le ho prese subito perché c'era uno sconto. Le ho pagate sessanta euro. Adesso le porto quasi ogni giorno."
      },
      roleplay: {
        scenario: "You are in a clothes shop in Italy. Ask to try on an item you saw in the window, deal with a size that doesn't fit, ask about the price or discount and decide whether to buy it.",
        role: "a polite shop assistant in a clothes shop in Milan who uses the formal Lei",
        starter: "Buongiorno! Cerca qualcosa in particolare?"
      },
      culture: "Italian clothes sizes use their own numbers: a women's 42 is roughly a UK 10 or US 6, and shoes use European sizes (a 39 is about a UK 6). Sales (i saldi) happen twice a year, starting in early January and early July, on dates set by each region."
    },

    // ------------------------------------------------------------------ a2-06
    {
      id: "a2-06",
      title: "Un regalo per te",
      subtitle: "Gifts, celebrations and indirect object pronouns",
      goals: [
        "Talk about presents and celebrations",
        "Use mi, ti, gli, le, ci, vi for 'to someone'",
        "Use piacere, servire, mancare and sembrare",
        "Say what you liked in the past"
      ],
      vocab: [
        ["il regalo", "present / gift", "Ho comprato un regalo per te.", "I bought a present for you."],
        ["il compleanno", "birthday", "Domani è il compleanno di Silvia.", "Tomorrow is Silvia's birthday."],
        ["l'anniversario", "anniversary", "Oggi è il nostro anniversario di matrimonio.", "Today is our wedding anniversary."],
        ["gli auguri", "best wishes", "Tanti auguri di buon compleanno!", "Many happy returns!"],
        ["festeggiare", "to celebrate", "Festeggiamo il compleanno a casa.", "We're celebrating the birthday at home."],
        ["regalare", "to give (as a present)", "Che cosa gli regali per il compleanno?", "What are you giving him for his birthday?"],
        ["invitare", "to invite", "Ho invitato dieci amici alla festa.", "I invited ten friends to the party."],
        ["la torta", "cake", "La torta al cioccolato mi piace molto.", "I really like chocolate cake."],
        ["la candelina", "birthday candle", "Sulla torta ci sono trenta candeline.", "There are thirty candles on the cake."],
        ["il mazzo di fiori", "bunch of flowers", "Le ho portato un mazzo di fiori.", "I brought her a bunch of flowers."],
        ["il profumo", "perfume", "Questo profumo le piace molto.", "She really likes this perfume."],
        ["la collana", "necklace", "Le ho regalato una collana d'argento.", "I gave her a silver necklace."],
        ["l'orologio", "watch / clock", "Gli abbiamo regalato un orologio.", "We gave him a watch."],
        ["il biglietto di auguri", "greetings card", "Ti ho scritto un biglietto di auguri.", "I wrote you a card."],
        ["il pensiero", "small gift (literally: thought)", "È solo un pensiero per te.", "It's just a little something for you."],
        ["il brindisi", "toast (with drinks)", "Facciamo un brindisi per Paolo!", "Let's drink a toast to Paolo!"],
        ["prestare", "to lend", "Mi presti la macchina sabato?", "Will you lend me the car on Saturday?"],
        ["mandare", "to send", "Vi mando l'invito domani.", "I'll send you the invitation tomorrow."],
        ["servire", "to be needed", "Ti serve qualcosa per la festa?", "Do you need anything for the party?"],
        ["mancare", "to be missing / to be missed", "Mi manca molto la mia famiglia.", "I miss my family a lot."],
        ["sembrare", "to seem", "Questo regalo mi sembra perfetto.", "This present seems perfect to me."],
        ["il gusto", "taste", "Io e Sara abbiamo gli stessi gusti.", "Sara and I have the same tastes."]
      ],
      grammar: [
        {
          h: "Indirect object pronouns",
          body: "An indirect object answers *to whom?* or *for whom?* and replaces **a + person**: **scrivo a Maria** becomes **le scrivo**. The forms differ from the direct pronouns only in the third person: **gli** (*to him*), **le** (*to her*), **gli** (*to them*). The formal *to you* is **Le**. Position rules are the same as for direct pronouns: before the verb, or attached to an infinitive.\n\nSome verbs take an indirect object in Italian where English uses a direct one: **telefonare a** (**gli telefono**, *I phone him*), **chiedere a** (**le chiedo**, *I ask her*), **rispondere a**. The participle never agrees with an indirect pronoun: **le ho scritto**.",
          table: [
            ["mi", "to me", "Mi presti la macchina?"],
            ["ti", "to you", "Ti scrivo domani."],
            ["gli", "to him", "Gli regalo un libro."],
            ["le / Le", "to her / to you (formal)", "Le mando una foto."],
            ["ci", "to us", "Ci hanno regalato due biglietti."],
            ["vi", "to you (plural)", "Vi telefono stasera."],
            ["gli", "to them", "Gli spiego tutto."]
          ],
          tcols: "iei",
          examples: [
            ["È il compleanno di Marco: gli regalo un libro.", "It's Marco's birthday: I'm giving him a book."],
            ["Ho visto Anna e le ho dato il regalo.", "I saw Anna and gave her the present."],
            ["Telefono ai miei genitori e gli racconto tutto.", "I'll phone my parents and tell them everything."],
            ["Signora, Le serve una borsa?", "Madam, do you need a bag?"]
          ]
        },
        {
          h: "Piacere and verbs like it: servire, mancare, sembrare",
          body: "These verbs work backwards compared with English. The thing liked, needed or missed is the *subject*, and the person is an indirect object: **mi piace il vino** is literally *wine is pleasing to me*. So the verb is singular or plural according to the thing: **mi piace**, **mi piacciono**.\n\nWith a name or noun use **a**: **a Silvia piacciono i libri**. Do not double up: say **a me piace** or **mi piace**, never both together.",
          table: [
            ["Mi piace la musica.", "Mi piacciono i fiori.", "I like..."],
            ["Ti serve una penna?", "Ti servono due sedie?", "Do you need...?"],
            ["Gli manca la sua città.", "Gli mancano gli amici.", "He misses..."],
            ["Mi sembra caro.", "Mi sembrano cari.", "It seems / they seem ... to me"]
          ],
          tcols: "iie",
          examples: [
            ["Ti piacciono i fiori?", "Do you like flowers?"],
            ["Ci servono almeno cento euro.", "We need at least a hundred euros."],
            ["Mi manchi!", "I miss you!"],
            ["A mia madre questo profumo sembra troppo dolce.", "This perfume seems too sweet to my mother."]
          ]
        },
        {
          h: "Piacere in the past",
          body: "In the passato prossimo these verbs take **essere**, and the participle agrees with the *thing* liked, not with the person: **mi è piaciuto il film**, **mi è piaciuta la festa**. Use this form to give your opinion about one specific occasion.\n\nFor a general liking in the past, use the imperfetto: **da piccolo mi piacevano i fumetti**.",
          table: [
            ["il film", "Mi è piaciuto.", "-o"],
            ["la festa", "Mi è piaciuta.", "-a"],
            ["i regali", "Mi sono piaciuti.", "-i"],
            ["le canzoni", "Mi sono piaciute.", "-e"]
          ],
          tcols: "si-",
          examples: [
            ["La festa mi è piaciuta molto.", "I really liked the party."],
            ["Vi è piaciuta la torta?", "Did you like the cake?"],
            ["Gli spaghetti di ieri mi sono piaciuti molto.", "I really liked yesterday's spaghetti."]
          ]
        }
      ],
      phrases: [
        ["Che cosa le regali per il compleanno?", "What are you giving her for her birthday?"],
        ["Gli ho comprato un orologio.", "I bought him a watch."],
        ["Ti piacciono i fiori?", "Do you like flowers?"],
        ["Mi serve un'idea per un regalo.", "I need an idea for a present."],
        ["La festa mi è piaciuta molto.", "I really liked the party."],
        ["Mi mancano i miei amici.", "I miss my friends."],
        ["Questo profumo mi sembra troppo dolce.", "This perfume seems too sweet to me."],
        ["Le ho scritto un biglietto di auguri.", "I wrote her a card."],
        ["Vi è piaciuta la torta?", "Did you like the cake?"],
        ["Ci hanno regalato due biglietti per il concerto.", "They gave us two tickets for the concert."]
      ],
      dialogue: {
        title: "Un regalo per Silvia",
        setting: "Andrea and Bea are deciding what to give their friend Silvia for her birthday.",
        lines: [
          ["Andrea", "Sabato è il compleanno di Silvia. Che cosa le regaliamo?", "It's Silvia's birthday on Saturday. What shall we give her?"],
          ["Bea", "Non lo so. Le piacciono i libri, ma non conosco bene i suoi gusti.", "I don't know. She likes books, but I don't know her tastes well."],
          ["Andrea", "Un profumo? L'anno scorso le ho regalato un profumo e le è piaciuto molto.", "A perfume? Last year I gave her a perfume and she really liked it."],
          ["Bea", "Allora quest'anno cambiamo. Una collana?", "Then let's do something different this year. A necklace?"],
          ["Andrea", "Mm, mi sembra un regalo troppo caro. Ci servono almeno cento euro.", "Hmm, that seems too expensive a present to me. We'd need at least a hundred euros."],
          ["Bea", "Hai ragione. E due biglietti per un concerto? Le piace molto la musica dal vivo.", "You're right. What about two tickets for a concert? She loves live music."],
          ["Andrea", "Bella idea! Così può andare con suo marito.", "Great idea! That way she can go with her husband."],
          ["Bea", "Perfetto. Li compro io stasera su internet.", "Perfect. I'll buy them online tonight."],
          ["Andrea", "Grazie. Io le scrivo un biglietto di auguri e le prendo un mazzo di fiori.", "Thanks. I'll write her a card and get her a bunch of flowers."],
          ["Bea", "E a suo marito che cosa diciamo? È una sorpresa?", "And what do we tell her husband? Is it a surprise?"],
          ["Andrea", "Gli telefono domani e gli spiego tutto.", "I'll phone him tomorrow and explain everything to him."],
          ["Bea", "Ottimo! Silvia mi manca: non la vedo da mesi.", "Excellent! I miss Silvia: I haven't seen her for months."]
        ],
        questions: [
          { q: "Why do they decide against perfume?", options: ["Silvia doesn't like perfume", "It is too expensive", "Andrea gave her perfume last year"], a: 2 },
          { q: "What do they decide to give Silvia?", options: ["Two concert tickets", "A necklace", "A book"], a: 0 },
          { q: "What will Andrea do tomorrow?", options: ["Buy the tickets online", "Phone Silvia's husband", "Visit Silvia"], a: 1 }
        ]
      },
      drills: [
        { q: "È il compleanno di Marco: ___ regalo un libro.", a: "gli", options: ["le", "gli", "lo"], en: "It's Marco's birthday: I'm giving him a book." },
        { q: "Scrivo a Giulia e ___ mando una foto.", a: "le", options: ["gli", "la", "le"], en: "I'm writing to Giulia and sending her a photo." },
        { q: "Ragazzi, ___ piace la pizza?", a: "vi", options: ["vi", "si", "voi"], en: "Guys, do you like pizza?" },
        { q: "Mi ___ molto i tuoi regali.", a: "piacciono", options: ["piace", "piacciono", "piaccio"], en: "I really like your presents." },
        { q: "Signora, ___ serve una borsa?", a: "Le", options: ["La", "Lo", "Le"], en: "Madam, do you need a bag?" },
        { q: "Ti ___ la festa di ieri?", a: "è piaciuta", options: ["è piaciuto", "ha piaciuto", "è piaciuta"], en: "Did you like yesterday's party?" },
        { q: "Telefono ai miei genitori e ___ racconto tutto.", a: "gli", options: ["li", "gli", "le"], en: "I'll phone my parents and tell them everything." },
        { q: "Ci ___ due sedie per gli ospiti.", a: "servono", options: ["serve", "servono", "serviamo"], en: "We need two chairs for the guests." },
        { q: "Vivo a Londra e mi ___ la mia famiglia.", a: "manca", options: ["manca", "mancano", "manco"], en: "I live in London and I miss my family." },
        { q: "Gli spaghetti di ieri mi ___ molto.", a: "sono piaciuti", options: ["sono piaciuti", "hanno piaciuto", "è piaciuto"], en: "I really liked yesterday's spaghetti." },
        { q: "Ho visto Anna e ___ ho dato il regalo.", a: "le", options: ["l'", "le", "gli"], en: "I saw Anna and gave her the present." },
        { q: "Questi pantaloni mi ___ troppo cari.", a: "sembrano", options: ["sembra", "sembro", "sembrano"], en: "These trousers seem too expensive to me." },
        { q: "Ai bambini ___ i cartoni animati.", a: "piacciono", options: ["piace", "piacciono", "piacete"], en: "Children like cartoons." },
        { q: "Luca, ___ presti la tua bicicletta?", a: "mi", options: ["mi", "si", "io"], en: "Luca, will you lend me your bike?" },
        { q: "Ho scritto a Paolo, ma non ___ ha risposto.", a: "mi", options: ["lo", "la", "mi"], en: "I wrote to Paolo, but he hasn't replied to me." },
        { q: "Signor Rossi, ___ telefono domani mattina.", a: "Le", options: ["La", "Le", "Lo"], en: "Mr Rossi, I'll phone you tomorrow morning." },
        { q: "Mia sorella vive in Spagna e mi ___ molto.", a: "manca", options: ["manco", "mancano", "manca"], en: "My sister lives in Spain and I miss her a lot." },
        { q: "Le canzoni del concerto ci ___ molto.", a: "sono piaciute", options: ["sono piaciuti", "sono piaciute", "è piaciuta"], en: "We really liked the songs at the concert." },
        { q: "A Maria ___ un vestito nuovo per la festa.", a: "serve", options: ["serve", "servono", "servi"], en: "Maria needs a new dress for the party." },
        { q: "È il compleanno della mamma: che cosa ___ regaliamo?", a: "le", options: ["la", "le", "lo"], en: "It's Mum's birthday: what shall we give her?" },
        { q: "Ti ___ buona questa torta?", a: "sembra", options: ["sembri", "sembrano", "sembra"], en: "Does this cake seem good to you?" },
        { q: "Il film non ___ è piaciuto: era troppo lungo.", a: "mi", options: ["lo", "mi", "me"], en: "I didn't like the film: it was too long." }
      ],
      reading: {
        title: "Grazie per la festa!",
        text: "Cara Bea,\n\nti scrivo per ringraziarti della festa di sabato. Mi è piaciuta molto! Non sapevo niente: che sorpresa! Quando sono entrata e ho visto tutti gli amici, ero senza parole.\n\nAnche i regali mi sono piaciuti molto. I biglietti per il concerto sono un'idea perfetta: Marco è contento perché gli piace molto quel gruppo. I fiori di Andrea sono molto belli: li ho messi in salotto. E la torta al cioccolato? Buona davvero! Chi l'ha fatta?\n\nMia madre vi manda tanti saluti. Le ho mandato le foto e le sembrano tutte belle.\n\nMi mancate già! Sabato prossimo vi invito a cena a casa nostra: vi va bene alle otto? A Marco serve solo il tempo di fare la spesa.\n\nUn abbraccio,\nSilvia",
        en: "Dear Bea,\n\nI'm writing to thank you for the party on Saturday. I really enjoyed it! I knew nothing about it: what a surprise! When I walked in and saw all our friends, I was speechless.\n\nI really liked the presents too. The concert tickets are a perfect idea: Marco is pleased because he really likes that band. Andrea's flowers are lovely: I've put them in the living room. And the chocolate cake? Really good! Who made it?\n\nMy mother sends you all her best wishes. I sent her the photos and she thinks they are all lovely.\n\nI miss you already! Next Saturday I'm inviting you to dinner at our place: does eight o'clock suit you? Marco just needs time to do the shopping.\n\nA hug,\nSilvia",
        questions: [
          { q: "Why is Silvia writing to Bea?", options: ["To invite her to a concert", "To ask for a recipe", "To thank her for the party"], a: 2 },
          { q: "Who really likes the band?", options: ["Marco", "Andrea", "Silvia's mother"], a: 0 },
          { q: "Where did Silvia put the flowers?", options: ["In the kitchen", "In the living room", "On the balcony"], a: 1 },
          { q: "What does Silvia suggest for next Saturday?", options: ["Dinner at her home", "Another surprise party", "Going shopping together"], a: 0 }
        ]
      },
      writing: {
        prompt: "Write a thank-you message to an Italian friend who gave you a birthday present. Say what you like about it, how you have used it, and invite your friend to do something with you.",
        words: [50, 80],
        model: "Cara Giulia,\ngrazie mille per il regalo! Il libro di cucina italiana mi è piaciuto molto: mi serviva proprio. Ieri ho preparato le lasagne e ai miei amici sono piaciute tanto. Anche il biglietto di auguri è molto simpatico. Mi manchi! Ti telefono domenica, così ti racconto tutto. Vieni a trovarmi a Londra il mese prossimo? Ti offro una cena italiana!\nUn abbraccio,\nKate"
      },
      speaking: {
        prompt: "Talk about a present you gave to someone or received from someone.",
        points: ["Who the present was for and the occasion", "What it was and why you chose it", "How the person reacted", "Whether it was a good choice"],
        model: "L'anno scorso, per il compleanno di mio fratello, gli ho regalato una macchina fotografica. A lui piace molto viaggiare e gli serviva una macchina nuova. Mi sembrava un regalo utile, anche se un po' caro. Gli ho scritto anche un biglietto di auguri divertente. Il regalo gli è piaciuto molto e mi ha telefonato subito per ringraziarmi. Adesso mi manda le sue foto da ogni viaggio."
      },
      roleplay: {
        scenario: "You and an Italian friend need to choose a birthday present for a mutual friend. Suggest ideas, say what your friend likes and needs, react to the tutor's suggestions and agree on a gift.",
        role: "an Italian friend helping you choose a birthday present for a mutual friend called Paolo",
        starter: "Senti, domenica è il compleanno di Paolo. Che cosa gli regaliamo?"
      },
      culture: "In Italy you open a present straight away, in front of the person who gave it. On your birthday it is you, the festeggiato, who treats friends and colleagues to drinks or pastries, not the other way round."
    },

    // ------------------------------------------------------------------ a2-07
    {
      id: "a2-07",
      title: "L'anno prossimo",
      subtitle: "Plans, bookings, predictions and the future tense",
      goals: [
        "Talk about plans and intentions",
        "Book travel and accommodation",
        "Make predictions with the futuro semplice",
        "Use the future after quando and se"
      ],
      vocab: [
        ["il progetto", "plan / project", "Che progetti hai per l'estate?", "What plans do you have for the summer?"],
        ["prenotare", "to book", "Prenoterò l'albergo stasera.", "I'll book the hotel tonight."],
        ["la prenotazione", "booking / reservation", "Ho una prenotazione a nome Rossi.", "I have a booking in the name of Rossi."],
        ["il volo", "flight", "Il volo per Palermo partirà alle dieci.", "The flight to Palermo will leave at ten."],
        ["l'aeroporto", "airport", "Andremo all'aeroporto in taxi.", "We'll go to the airport by taxi."],
        ["il passaporto", "passport", "Per questo viaggio non servirà il passaporto.", "You won't need a passport for this trip."],
        ["il bagaglio a mano", "hand luggage", "Porterò solo il bagaglio a mano.", "I'll take hand luggage only."],
        ["l'andata e ritorno", "round trip / return", "Un biglietto di andata e ritorno per Napoli, per favore.", "A return ticket to Naples, please."],
        ["la partenza", "departure", "La partenza è alle sei di mattina.", "Departure is at six in the morning."],
        ["l'arrivo", "arrival", "Ti telefonerò al mio arrivo.", "I'll phone you when I arrive."],
        ["la coincidenza", "connection (transport)", "A Bologna avremo una coincidenza per Venezia.", "In Bologna we'll have a connection for Venice."],
        ["la camera doppia", "double room", "Vorrei prenotare una camera doppia per tre notti.", "I'd like to book a double room for three nights."],
        ["le previsioni del tempo", "weather forecast", "Secondo le previsioni del tempo, domani pioverà.", "According to the weather forecast, it will rain tomorrow."],
        ["prossimo", "next", "L'anno prossimo andremo in Giappone.", "Next year we'll go to Japan."],
        ["tra", "in (from now)", "Partiremo tra due settimane.", "We'll leave in two weeks."],
        ["dopodomani", "the day after tomorrow", "Dopodomani sarò a Torino per lavoro.", "The day after tomorrow I'll be in Turin for work."],
        ["sperare", "to hope", "Spero di trovare un volo diretto.", "I hope to find a direct flight."],
        ["risparmiare", "to save (money)", "Quest'anno risparmierò per le vacanze.", "This year I'll save up for the holidays."],
        ["trasferirsi", "to move (relocate)", "A settembre ci trasferiremo a Bologna.", "In September we'll move to Bologna."],
        ["all'estero", "abroad", "Mio figlio studierà all'estero.", "My son will study abroad."],
        ["probabilmente", "probably", "Probabilmente arriveremo tardi.", "We'll probably arrive late."],
        ["andare in pensione", "to retire", "Mio padre andrà in pensione tra un anno.", "My father will retire in a year."]
      ],
      grammar: [
        {
          h: "Futuro semplice: regular verbs",
          body: "Italian has a single-word future where English uses *will* or *going to*. Drop the final **-e** of the infinitive and add **-ò, -ai, -à, -emo, -ete, -anno**. One twist: **-are** verbs change the **a** to **e**, so **parlare** gives **parlerò**, not *parlarò*. The accent on **-ò** and **-à** is written and stressed.\n\nSpelling keeps the sound: verbs in **-care / -gare** add an **h** (**cercherò**, **pagherò**); verbs in **-ciare / -giare** drop the **i** (**comincerò**, **mangerò**).",
          table: [
            ["io", "parlerò", "prenderò", "partirò"],
            ["tu", "parlerai", "prenderai", "partirai"],
            ["lui / lei", "parlerà", "prenderà", "partirà"],
            ["noi", "parleremo", "prenderemo", "partiremo"],
            ["voi", "parlerete", "prenderete", "partirete"],
            ["loro", "parleranno", "prenderanno", "partiranno"]
          ],
          tcols: "siii",
          examples: [
            ["Prenoterò il volo stasera.", "I'll book the flight tonight."],
            ["Partiremo tra due settimane.", "We'll leave in two weeks."],
            ["Stasera Marco pagherà la cena.", "Tonight Marco will pay for dinner."]
          ]
        },
        {
          h: "Irregular future stems",
          body: "The endings never change; only the stem does. Some verbs simply lose a vowel (**andare** gives **andr-**), others double the **r** (**venire** gives **verr-**). **Essere** has its own stem, **sar-**. **Fare**, **dare** and **stare** keep their **a**: **farò**, **darò**, **starò**.",
          table: [
            ["essere", "sar-", "sarò, sarai, sarà..."],
            ["avere", "avr-", "avrò, avrai, avrà..."],
            ["andare", "andr-", "andrò"],
            ["dovere", "dovr-", "dovrò"],
            ["potere", "potr-", "potrò"],
            ["sapere", "sapr-", "saprò"],
            ["vedere", "vedr-", "vedrò"],
            ["vivere", "vivr-", "vivrò"],
            ["fare", "far-", "farò"],
            ["dare / stare", "dar- / star-", "darò / starò"],
            ["venire", "verr-", "verrò"],
            ["volere", "vorr-", "vorrò"],
            ["rimanere", "rimarr-", "rimarrò"],
            ["bere", "berr-", "berrò"]
          ],
          tcols: "i-i",
          examples: [
            ["Che cosa farai l'anno prossimo?", "What will you do next year?"],
            ["Verrai alla festa sabato?", "Will you come to the party on Saturday?"],
            ["Non potrò venire, purtroppo.", "I won't be able to come, unfortunately."],
            ["Saranno contenti di vederci.", "They'll be happy to see us."]
          ]
        },
        {
          h: "When to use the future",
          body: "Use the future for predictions, promises and plans that are still some way off. For fixed arrangements in the near future, Italians happily use the present with a time word: **domani parto alle otto**.\n\nOne real difference from English: after **quando**, **appena** (*as soon as*) and **se**, Italian uses the future in *both* halves of the sentence when both refer to the future. English says *when I arrive, I'll call you*; Italian says **quando arriverò, ti chiamerò**.",
          table: [
            ["Prediction", "Domani pioverà in tutta Italia.", "It will rain all over Italy tomorrow."],
            ["Plan", "Tra un anno vivrò all'estero.", "In a year I'll be living abroad."],
            ["quando + future", "Quando arriverò, ti chiamerò.", "When I arrive, I'll call you."],
            ["se + future", "Se avremo tempo, visiteremo Napoli.", "If we have time, we'll visit Naples."]
          ],
          tcols: "eie",
          examples: [
            ["Se pioverà, non andremo al mare.", "If it rains, we won't go to the seaside."],
            ["Appena saprò qualcosa, ti scriverò.", "As soon as I know something, I'll write to you."],
            ["Domani parto alle otto.", "I'm leaving at eight tomorrow."]
          ]
        }
      ],
      phrases: [
        ["Che cosa farai l'anno prossimo?", "What will you do next year?"],
        ["Partiremo tra due settimane.", "We'll leave in two weeks."],
        ["Domani pioverà in tutta Italia.", "Tomorrow it will rain all over Italy."],
        ["Quando arriverò, ti chiamerò.", "When I arrive, I'll call you."],
        ["Prenoterò il volo stasera.", "I'll book the flight tonight."],
        ["Se avremo tempo, visiteremo Napoli.", "If we have time, we'll visit Naples."],
        ["Verrai alla festa sabato?", "Will you come to the party on Saturday?"],
        ["Non potrò venire, purtroppo.", "I won't be able to come, unfortunately."],
        ["Saranno contenti di vederci.", "They'll be happy to see us."],
        ["Tra un anno vivrò all'estero.", "In a year I'll be living abroad."]
      ],
      dialogue: {
        title: "Progetti per l'estate",
        setting: "Two friends, Irene and Matteo, talk about their plans for the summer.",
        lines: [
          ["Irene", "Matteo, che cosa farai quest'estate?", "Matteo, what will you do this summer?"],
          ["Matteo", "Andrò in Sardegna con Laura. Partiremo il primo agosto.", "I'll go to Sardinia with Laura. We'll leave on the first of August."],
          ["Irene", "Che bello! Avete già prenotato?", "How lovely! Have you already booked?"],
          ["Matteo", "Il volo sì, l'albergo no. Lo prenoterò questo fine settimana.", "The flight yes, the hotel no. I'll book it this weekend."],
          ["Irene", "E quanto tempo rimarrete?", "And how long will you stay?"],
          ["Matteo", "Dieci giorni. Staremo una settimana al mare e poi visiteremo Cagliari.", "Ten days. We'll spend a week by the sea and then we'll visit Cagliari."],
          ["Irene", "Io invece non potrò partire ad agosto: dovrò lavorare.", "I, on the other hand, won't be able to go away in August: I'll have to work."],
          ["Matteo", "Che peccato! E a settembre?", "What a pity! And in September?"],
          ["Irene", "A settembre sarò libera. Forse andrò a trovare mia sorella a Berlino.", "In September I'll be free. Maybe I'll go and see my sister in Berlin."],
          ["Matteo", "Ottima idea. Farà ancora caldo e non ci saranno troppi turisti.", "Excellent idea. It will still be warm and there won't be too many tourists."],
          ["Irene", "Speriamo! Se troverò un buon volo, prenoterò subito.", "Let's hope so! If I find a good flight, I'll book straight away."],
          ["Matteo", "Quando tornerai, ci racconterai tutto!", "When you get back, you'll tell us all about it!"]
        ],
        questions: [
          { q: "When will Matteo and Laura leave?", options: ["On the first of August", "In September", "This weekend"], a: 0 },
          { q: "What has Matteo not booked yet?", options: ["The flight", "The car", "The hotel"], a: 2 },
          { q: "Why can't Irene go away in August?", options: ["She has no money", "She will have to work", "Her sister is visiting"], a: 1 }
        ]
      },
      drills: [
        { q: "Domani io ___ per Roma.", a: "partirò", options: ["partirà", "partirò", "partirai"], en: "Tomorrow I'll leave for Rome." },
        { q: "L'anno prossimo noi ___ una casa.", a: "compreremo", options: ["compreremo", "compraremo", "comprerete"], en: "Next year we'll buy a house." },
        { q: "Tu ___ alla festa di Anna?", a: "verrai", options: ["venirai", "verrà", "verrai"], en: "Will you come to Anna's party?" },
        { q: "Stasera Marco ___ la cena.", a: "pagherà", options: ["pagerà", "pagherà", "pagherò"], en: "Tonight Marco will pay for dinner." },
        { q: "I miei amici ___ in ritardo.", a: "saranno", options: ["sarà", "saremo", "saranno"], en: "My friends will be late." },
        { q: "Quando ___ tempo, ti scriverò.", a: "avrò", options: ["avrò", "averò", "avrei"], en: "When I have time, I'll write to you." },
        { q: "Voi che cosa ___ dopo l'università?", a: "farete", options: ["facerete", "farete", "faranno"], en: "What will you (all) do after university?" },
        { q: "Domani ___ bel tempo.", a: "farà", options: ["farà", "farò", "facerà"], en: "Tomorrow the weather will be nice." },
        { q: "Io non ___ venire: devo lavorare.", a: "potrò", options: ["poterò", "potrò", "potrai"], en: "I won't be able to come: I have to work." },
        { q: "Noi ___ a casa tutto il fine settimana.", a: "rimarremo", options: ["rimaneremo", "rimarrete", "rimarremo"], en: "We'll stay at home all weekend." },
        { q: "Se ___, non andremo al mare.", a: "pioverà", options: ["pioverà", "pioveranno", "pioverò"], en: "If it rains, we won't go to the seaside." },
        { q: "Tu e Luca ___ il nuovo film sabato?", a: "vedrete", options: ["vederete", "vedrete", "vedranno"], en: "Will you and Luca see the new film on Saturday?" },
        { q: "Domani noi ___ presto.", a: "ci alzeremo", options: ["ci alzaremo", "ci alzeremo", "si alzeranno"], en: "Tomorrow we'll get up early." },
        { q: "Chi ___ i biglietti del treno?", a: "comprerà", options: ["comprerà", "comprarà", "compreranno"], en: "Who will buy the train tickets?" },
        { q: "Tra un mese i miei genitori ___ in pensione.", a: "andranno", options: ["anderanno", "andrà", "andranno"], en: "In a month my parents will retire." },
        { q: "Io ___ un caffè e poi partirò.", a: "berrò", options: ["beverò", "berrò", "berrà"], en: "I'll have a coffee and then I'll leave." },
        { q: "Tu ___ a casa stasera?", a: "starai", options: ["starai", "sterai", "starà"], en: "Will you stay at home tonight?" },
        { q: "Quando ___ a Roma, vi telefoneremo.", a: "arriveremo", options: ["arrivaremo", "arrivavamo", "arriveremo"], en: "When we arrive in Rome, we'll phone you." },
        { q: "Domani io ___ un'email all'albergo.", a: "scriverò", options: ["scriverà", "scriverò", "scrivrò"], en: "Tomorrow I'll write an email to the hotel." },
        { q: "Voi ___ pagare con la carta.", a: "dovrete", options: ["doverete", "dovrete", "dovranno"], en: "You (all) will have to pay by card." },
        { q: "Marta ___ tutto a sua madre.", a: "dirà", options: ["dirà", "dicerà", "dirò"], en: "Marta will tell her mother everything." },
        { q: "Se studierai, ___ parlare bene italiano.", a: "saprai", options: ["saperai", "saprà", "saprai"], en: "If you study, you'll be able to speak Italian well." }
      ],
      reading: {
        title: "Tutto pronto per la Puglia",
        text: "Ciao Tom,\n\nfinalmente ho prenotato tutto per il nostro viaggio in Puglia! Partiremo sabato 12 luglio. Il volo da Milano parte alle 7:40, quindi dovremo essere all'aeroporto alle sei. Porteremo solo il bagaglio a mano, così non perderemo tempo all'arrivo.\n\nA Bari prenderemo una macchina e andremo subito a Polignano, dove resteremo quattro notti in un piccolo albergo sul mare. Ho prenotato una camera doppia con colazione. Poi ci sposteremo a Lecce e visiteremo il centro storico.\n\nSecondo le previsioni del tempo farà molto caldo, ma probabilmente non pioverà mai. Se avremo tempo, l'ultimo giorno andremo anche a Otranto.\n\nTorneremo domenica 20 con il treno della sera. Quando arriverai a Milano venerdì, ti verrò a prendere alla stazione.\n\nA presto,\nChiara",
        en: "Hi Tom,\n\nI've finally booked everything for our trip to Puglia! We'll leave on Saturday 12 July. The flight from Milan leaves at 7:40, so we'll have to be at the airport at six. We'll take hand luggage only, so we won't waste time on arrival.\n\nIn Bari we'll pick up a car and go straight to Polignano, where we'll stay four nights in a small hotel by the sea. I've booked a double room with breakfast. Then we'll move on to Lecce and visit the old town.\n\nAccording to the weather forecast it will be very hot, but it probably won't rain at all. If we have time, on the last day we'll go to Otranto as well.\n\nWe'll come back on Sunday 20th on the evening train. When you arrive in Milan on Friday, I'll come and pick you up at the station.\n\nSee you soon,\nChiara",
        questions: [
          { q: "What time do they have to be at the airport?", options: ["At 7:40", "At six", "At five"], a: 1 },
          { q: "What luggage will they take?", options: ["Hand luggage only", "One large suitcase each", "No luggage at all"], a: 0 },
          { q: "How long will they stay in Polignano?", options: ["Two nights", "A week", "Four nights"], a: 2 },
          { q: "How will they travel home?", options: ["By plane", "By evening train", "By car"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write an email to a hotel in Italy to book a room. Say when you will arrive and leave, what kind of room you need, and ask one or two questions.",
        words: [50, 80],
        model: "Buongiorno,\nvorrei prenotare una camera doppia per tre notti. Io e mio marito arriveremo venerdì 5 settembre nel pomeriggio e partiremo lunedì 8 di mattina. Verremo in macchina: sarà possibile usare il vostro parcheggio? Vorrei sapere anche se la colazione è compresa nel prezzo. Pagheremo con la carta di credito all'arrivo. Resto in attesa della vostra conferma.\nCordiali saluti,\nSarah Miller"
      },
      speaking: {
        prompt: "Talk about your plans for next year.",
        points: ["Study or work plans", "A trip you will take", "Something you will buy or change", "How you feel about the year ahead"],
        model: "L'anno prossimo cambierò molte cose nella mia vita. A gennaio comincerò un nuovo corso di italiano e studierò tre ore alla settimana. In primavera farò l'esame e spero di avere un buon risultato. Ad agosto andrò in Italia con la mia famiglia: staremo due settimane in Toscana. Se risparmierò abbastanza, comprerò anche una macchina nuova. Sarà un anno pieno di novità!"
      },
      roleplay: {
        scenario: "You are planning next summer's holiday with an Italian friend. Say where you will go, when you will leave, how you will travel and what you will do there, and ask about their plans too.",
        role: "an Italian friend who is planning a summer trip and wants to compare plans",
        starter: "Allora, hai già deciso? Dove andrai in vacanza l'estate prossima?"
      },
      culture: "Around Ferragosto (15 August) much of Italy is on holiday: many small shops and offices close, cities empty and the coast fills up, so flights and hotels need booking well ahead. High-speed train tickets are also much cheaper when bought in advance."
    },

    // ------------------------------------------------------------------ a2-08
    {
      id: "a2-08",
      title: "Più bello, meno caro",
      subtitle: "Comparing cities, homes and things",
      goals: [
        "Compare two places, homes or objects",
        "Choose between di and che in comparisons",
        "Say what is the best, the worst or the most",
        "Use -issimo, migliore, peggiore, meglio and peggio"
      ],
      vocab: [
        ["l'affitto", "rent", "A Milano l'affitto è più alto che a Torino.", "In Milan the rent is higher than in Turin."],
        ["il quartiere", "neighbourhood / district", "Questo è il quartiere più vivace della città.", "This is the liveliest neighbourhood in the city."],
        ["la periferia", "outskirts / suburbs", "In periferia le case costano meno che in centro.", "On the outskirts houses cost less than in the centre."],
        ["il traffico", "traffic", "A Roma c'è più traffico che a Bologna.", "There is more traffic in Rome than in Bologna."],
        ["il costo della vita", "cost of living", "Il costo della vita è più basso al Sud.", "The cost of living is lower in the South."],
        ["i mezzi pubblici", "public transport", "I mezzi pubblici di Milano sono ottimi.", "Milan's public transport is excellent."],
        ["l'abitante", "inhabitant", "Roma ha più abitanti di Milano.", "Rome has more inhabitants than Milan."],
        ["il piano", "floor / storey", "Abito al terzo piano senza ascensore.", "I live on the third floor with no lift."],
        ["il balcone", "balcony", "Il balcone è piccolissimo ma comodo.", "The balcony is tiny but handy."],
        ["la vista", "view (from a place)", "Dal salotto c'è una vista bellissima sul lago.", "From the living room there is a beautiful view of the lake."],
        ["rumoroso", "noisy", "La mia via è più rumorosa della tua.", "My street is noisier than yours."],
        ["tranquillo", "peaceful / quiet", "Cerco un quartiere tranquillo.", "I'm looking for a quiet neighbourhood."],
        ["luminoso", "bright / full of light", "La cucina è la stanza più luminosa della casa.", "The kitchen is the brightest room in the house."],
        ["spazioso", "spacious", "Il nuovo appartamento è meno spazioso del vecchio.", "The new flat is less spacious than the old one."],
        ["moderno", "modern", "Preferisco i mobili moderni.", "I prefer modern furniture."],
        ["antico", "ancient / very old", "Bologna ha l'università più antica d'Europa.", "Bologna has the oldest university in Europe."],
        ["economico", "cheap / inexpensive", "Il treno è più economico dell'aereo.", "The train is cheaper than the plane."],
        ["affollato", "crowded", "D'estate Venezia è affollatissima.", "In summer Venice is extremely crowded."],
        ["pulito", "clean", "Il parco è più pulito della piazza.", "The park is cleaner than the square."],
        ["sporco", "dirty", "Le strade del centro sono un po' sporche.", "The streets in the centre are a bit dirty."],
        ["sicuro", "safe", "È una zona sicura, anche di notte.", "It's a safe area, even at night."],
        ["inquinato", "polluted", "L'aria in città è più inquinata che in campagna.", "The air in the city is more polluted than in the countryside."]
      ],
      grammar: [
        {
          h: "Comparatives: più / meno ... di or che?",
          body: "Italian has no *-er* ending: put **più** (*more*) or **meno** (*less*) before the adjective. The hard part is *than*.\n\nUse **di** when you compare two different people or things for one quality: **Roma è più grande di Milano**. **Di** combines with the article as usual (**del, della, dell'...**). Use **che** when you compare two qualities, two verbs, two quantities, or two phrases beginning with a preposition, all referring to the same subject: **è più simpatico che intelligente**, **più turisti che abitanti**, **più in centro che in periferia**.\n\nFor equality use **come**: **alto come me**.",
          table: [
            ["più / meno + adjective + di", "two things, one quality", "Milano è più cara di Napoli."],
            ["di + pronoun", "than me, than you...", "Marta è più alta di me."],
            ["più / meno ... che", "two qualities, verbs or nouns", "Mi piace più leggere che scrivere."],
            ["che + preposition", "before in, a, con...", "Costa meno in periferia che in centro."],
            ["(così) ... come", "as ... as", "Il mio quartiere è tranquillo come il tuo."]
          ],
          tcols: ["eei", "eei", "iei", "eei", "iei"],
          examples: [
            ["Roma è più grande di Milano.", "Rome is bigger than Milan."],
            ["Questo appartamento è meno caro dell'altro.", "This flat is less expensive than the other one."],
            ["A Venezia ci sono più turisti che abitanti.", "In Venice there are more tourists than residents."],
            ["È più comodo vivere in centro che in periferia.", "It's more convenient to live in the centre than on the outskirts."]
          ]
        },
        {
          h: "Superlatives: il più ... and -issimo",
          body: "For *the most / the -est*, add the definite article: **il più**, **la più**, **i più**, **le più**. The group you are choosing from takes **di**, not *in*: **la città più bella d'Italia** (*the most beautiful city in Italy*). When a noun is present, the usual order is article + noun + **più** + adjective.\n\nTo say *very* or *extremely* with one word, drop the final vowel of the adjective and add **-issimo/a/i/e**. Adjectives in **-co** and **-go** usually add an **h**.",
          table: [
            ["bello", "bellissimo", "very beautiful"],
            ["caro", "carissimo", "very expensive"],
            ["grande", "grandissimo", "very big"],
            ["stanco", "stanchissimo", "very tired"],
            ["lungo", "lunghissimo", "very long"],
            ["bene (adverb)", "benissimo", "very well"]
          ],
          tcols: ["iie", "iie", "iie", "iie", "iie", "mie"],
          examples: [
            ["È la piazza più bella d'Italia.", "It's the most beautiful square in Italy."],
            ["Questo è il quartiere meno caro della città.", "This is the least expensive neighbourhood in the city."],
            ["La vista dal balcone è bellissima.", "The view from the balcony is gorgeous."]
          ]
        },
        {
          h: "Migliore, peggiore, meglio, peggio",
          body: "English *better* covers two different Italian words. **Migliore** is an adjective (*a better thing*) and goes with nouns; **meglio** is an adverb (*to do something better*) and goes with verbs. The same split applies to **peggiore** and **peggio** for *worse*.\n\nWith the article, **il migliore** and **il peggiore** mean *the best* and *the worst*. **Più buono** also exists, and is common when you talk about how food tastes.",
          table: [
            ["buono (adjective)", "migliore", "il / la migliore"],
            ["cattivo (adjective)", "peggiore", "il / la peggiore"],
            ["bene (adverb)", "meglio", "better"],
            ["male (adverb)", "peggio", "worse"]
          ],
          tcols: ["mii", "mii", "mie", "mie"],
          examples: [
            ["Questa è la soluzione migliore.", "This is the best solution."],
            ["In questo ristorante mangiamo meglio che a casa.", "In this restaurant we eat better than at home."],
            ["Oggi sto peggio di ieri.", "Today I feel worse than yesterday."],
            ["I mezzi pubblici sono migliori in centro.", "Public transport is better in the centre."]
          ]
        }
      ],
      phrases: [
        ["Roma è più grande di Milano.", "Rome is bigger than Milan."],
        ["Questo appartamento è meno caro dell'altro.", "This flat is less expensive than the other one."],
        ["È più comodo vivere in centro che in periferia.", "It's more convenient to live in the centre than on the outskirts."],
        ["È la piazza più bella d'Italia.", "It's the most beautiful square in Italy."],
        ["La vista dal balcone è bellissima.", "The view from the balcony is gorgeous."],
        ["In questo ristorante mangiamo meglio che a casa.", "In this restaurant we eat better than at home."],
        ["Il mio quartiere è tranquillo come il tuo.", "My neighbourhood is as quiet as yours."],
        ["Questa è la soluzione migliore.", "This is the best solution."],
        ["Canto peggio di mio fratello.", "I sing worse than my brother."],
        ["A Napoli la pizza è buonissima.", "In Naples the pizza is delicious."]
      ],
      dialogue: {
        title: "Quale appartamento?",
        setting: "Paola and Stefano have seen two flats to rent and are deciding which one to take.",
        lines: [
          ["Paola", "Allora, quale appartamento preferisci? Quello in centro o quello in periferia?", "So, which flat do you prefer? The one in the centre or the one on the outskirts?"],
          ["Stefano", "Quello in centro è più piccolo, ma è luminosissimo.", "The one in the centre is smaller, but it's really bright."],
          ["Paola", "Sì, però l'affitto è più alto: novecento euro invece di settecento.", "Yes, but the rent is higher: nine hundred euros instead of seven hundred."],
          ["Stefano", "È vero, ma in centro non ci serve la macchina. I mezzi pubblici sono migliori.", "True, but in the centre we don't need a car. Public transport is better."],
          ["Paola", "In periferia però c'è meno traffico e l'aria è più pulita.", "On the outskirts, though, there's less traffic and the air is cleaner."],
          ["Stefano", "E il quartiere è tranquillo come un paese. Forse troppo tranquillo!", "And the neighbourhood is as quiet as a village. Maybe too quiet!"],
          ["Paola", "A me piace. E poi la casa in periferia ha il balcone più grande.", "I like it. And besides, the place on the outskirts has the bigger balcony."],
          ["Stefano", "Ma la vista è peggiore: dal balcone vedi solo il parcheggio.", "But the view is worse: from the balcony you only see the car park."],
          ["Paola", "Hai ragione. Dall'altro invece vediamo il fiume.", "You're right. From the other one we can see the river."],
          ["Stefano", "Secondo me è meglio spendere un po' di più e vivere bene.", "In my opinion it's better to spend a bit more and live well."],
          ["Paola", "Va bene, mi hai convinta. Prendiamo quello in centro: è il più bello dei due.", "All right, you've convinced me. Let's take the one in the centre: it's the nicer of the two."],
          ["Stefano", "Benissimo! Chiamo subito l'agenzia.", "Great! I'll call the agency right away."]
        ],
        questions: [
          { q: "How much is the rent for the flat in the centre?", options: ["700 euros", "900 euros", "1,000 euros"], a: 1 },
          { q: "What is an advantage of the flat on the outskirts?", options: ["Better public transport", "A view of the river", "Less traffic and cleaner air"], a: 2 },
          { q: "Which flat do they choose in the end?", options: ["The one in the centre", "The one on the outskirts", "Neither"], a: 0 }
        ]
      },
      drills: [
        { q: "Milano è più grande ___ Bologna.", a: "di", options: ["che", "di", "come"], en: "Milan is bigger than Bologna." },
        { q: "Mi piace più leggere ___ guardare la TV.", a: "che", options: ["di", "come", "che"], en: "I like reading more than watching TV." },
        { q: "Questo è il ristorante ___ caro della città.", a: "più", options: ["più", "come", "che"], en: "This is the most expensive restaurant in the city." },
        { q: "Il treno è meno veloce ___ aereo.", a: "dell'", options: ["che", "dell'", "di"], en: "The train is slower than the plane." },
        { q: "La tua casa è bella ___ la mia.", a: "come", options: ["come", "di", "che"], en: "Your house is as nice as mine." },
        { q: "Questo è il ___ ristorante della città.", a: "migliore", options: ["meglio", "migliore", "benissimo"], en: "This is the best restaurant in the city." },
        { q: "Oggi sto ___ di ieri.", a: "meglio", options: ["migliore", "buono", "meglio"], en: "Today I feel better than yesterday." },
        { q: "A Venezia ci sono più turisti ___ abitanti.", a: "che", options: ["di", "che", "come"], en: "In Venice there are more tourists than residents." },
        { q: "Il film era bello? Sì, ___!", a: "bellissimo", options: ["bellissimo", "più bello", "benissimo"], en: "Was the film good? Yes, really good!" },
        { q: "Marta parla inglese ___ di me.", a: "peggio", options: ["peggiore", "peggio", "cattivo"], en: "Marta speaks English worse than I do." },
        { q: "È la città più bella ___ mondo.", a: "del", options: ["dal", "che", "del"], en: "It's the most beautiful city in the world." },
        { q: "Lui è più simpatico ___ intelligente.", a: "che", options: ["di", "che", "del"], en: "He is more likeable than intelligent." },
        { q: "Napoli è meno fredda ___ Torino.", a: "di", options: ["di", "che", "come"], en: "Naples is less cold than Turin." },
        { q: "In centro ci sono più negozi ___ in periferia.", a: "che", options: ["di", "che", "dei"], en: "There are more shops in the centre than on the outskirts." },
        { q: "Mia sorella è più alta ___ me.", a: "di", options: ["che", "come", "di"], en: "My sister is taller than me." },
        { q: "Questo è l'appartamento ___ luminoso del palazzo.", a: "più", options: ["molto", "più", "come"], en: "This is the brightest flat in the building." },
        { q: "La pizza di ieri era buona, ma questa è ___.", a: "buonissima", options: ["benissimo", "più bene", "buonissima"], en: "Yesterday's pizza was good, but this one is delicious." },
        { q: "Tu cucini ___ di me.", a: "meglio", options: ["migliore", "meglio", "più buono"], en: "You cook better than I do." },
        { q: "È il giorno ___ della mia vita: ho perso tutto!", a: "peggiore", options: ["peggio", "peggiore", "male"], en: "It's the worst day of my life: I've lost everything!" },
        { q: "Viaggiare in treno è più comodo ___ viaggiare in macchina.", a: "che", options: ["che", "di", "del"], en: "Travelling by train is more comfortable than travelling by car." },
        { q: "Ho più libri ___ te.", a: "di", options: ["che", "di", "come"], en: "I have more books than you." },
        { q: "Sono stanco, anzi ___!", a: "stanchissimo", options: ["stancissimo", "più stanco", "stanchissimo"], en: "I'm tired, in fact extremely tired!" }
      ],
      reading: {
        title: "Milano o Bologna?",
        text: "Vivo a Bologna da due anni, ma prima abitavo a Milano. Molti amici mi chiedono: quale città è migliore?\n\nMilano è più grande e più moderna di Bologna, e offre più lavoro. I mezzi pubblici sono ottimi: la metropolitana è la più veloce d'Italia. Però il costo della vita è altissimo e l'affitto di un piccolo appartamento è più caro che nelle altre città italiane. Inoltre l'aria è spesso inquinata.\n\nBologna è più piccola e meno rumorosa. Il centro storico è bellissimo e posso andare al lavoro a piedi. Secondo me qui mangiamo meglio che a Milano e la gente è più simpatica. D'estate però fa caldissimo, forse più che a Milano.\n\nPer me la scelta è facile: a Bologna vivo meglio e spendo meno.",
        en: "I've been living in Bologna for two years, but before that I lived in Milan. Lots of friends ask me: which city is better?\n\nMilan is bigger and more modern than Bologna, and offers more work. Public transport is excellent: the underground is the fastest in Italy. However, the cost of living is extremely high and the rent for a small flat is more expensive than in other Italian cities. What's more, the air is often polluted.\n\nBologna is smaller and less noisy. The old town is beautiful and I can walk to work. In my opinion we eat better here than in Milan and people are friendlier. In summer, though, it is extremely hot, perhaps more than in Milan.\n\nFor me the choice is easy: in Bologna I live better and spend less.",
        questions: [
          { q: "Where does the writer live now?", options: ["In Bologna", "In Milan", "In Rome"], a: 0 },
          { q: "What does the writer say about rent in Milan?", options: ["It is lower than in Bologna", "It is the same everywhere", "It is higher than in other Italian cities"], a: 2 },
          { q: "How does the writer get to work in Bologna?", options: ["By underground", "On foot", "By car"], a: 1 },
          { q: "What is a disadvantage of Bologna?", options: ["The food is worse", "The air is polluted", "It is extremely hot in summer"], a: 2 }
        ]
      },
      writing: {
        prompt: "Write a post for an online forum comparing the town where you live with another town you know. Mention size and cost, say what is better and worse, and say which one you prefer.",
        words: [50, 80],
        model: "Abito a Brighton, ma ho vissuto tre anni a Londra. Brighton è molto più piccola di Londra e molto meno cara: qui l'affitto è più basso e spendo meno per i mezzi pubblici. L'aria è più pulita e il mare è vicinissimo. A Londra però ci sono più musei che a Brighton e i ristoranti sono migliori. Secondo me Brighton è la città migliore per vivere, Londra per lavorare."
      },
      speaking: {
        prompt: "Compare the home you live in now with a place where you lived before.",
        points: ["Where each home is", "Size, light and noise", "Transport and cost", "Which one you prefer and why"],
        model: "Adesso abito in un appartamento al secondo piano, vicino al centro. Prima vivevo in una casa in periferia, più grande ma anche più vecchia. L'appartamento di adesso è meno spazioso della casa, però è molto più luminoso e ha un balcone con una bella vista. Il quartiere è più rumoroso, ma i mezzi pubblici sono migliori e arrivo al lavoro in dieci minuti. L'affitto purtroppo è più alto di prima. Secondo me, però, adesso vivo meglio."
      },
      roleplay: {
        scenario: "You are thinking of moving to Italy and cannot decide between two cities. Compare them with your Italian friend (size, cost, food, weather, transport) and say which one you think is best and why.",
        role: "an Italian friend from Bologna who has strong opinions about Italian cities",
        starter: "Allora, vuoi trasferirti in Italia! Preferisci una città grande come Milano o una più piccola?"
      },
      culture: "In Italian buildings the ground floor is the piano terra and the primo piano is one flight up, which is the second floor in American usage. Rents are quoted per month, and flat adverts give the size in square metres rather than the number of bedrooms."
    },

    // ------------------------------------------------------------------ a2-09
    {
      id: "a2-09",
      title: "Dal medico",
      subtitle: "Health, advice and the informal imperative",
      goals: [
        "Describe how you feel and where it hurts",
        "Give advice and instructions to friends",
        "Tell someone what not to do",
        "Attach pronouns to the imperative"
      ],
      vocab: [
        ["la testa", "head", "Mi fa male la testa da stamattina.", "My head has been hurting since this morning."],
        ["la gola", "throat", "Ho mal di gola: non posso parlare.", "I have a sore throat: I can't talk."],
        ["la bocca", "mouth", "Apri la bocca, per favore.", "Open your mouth, please."],
        ["lo stomaco", "stomach", "Non bere caffè a stomaco vuoto.", "Don't drink coffee on an empty stomach."],
        ["la schiena", "back", "Ho mal di schiena perché lavoro seduto.", "I have backache because I work sitting down."],
        ["il braccio", "arm (plural: le braccia)", "Alza il braccio destro, per favore.", "Raise your right arm, please."],
        ["la gamba", "leg", "Dopo la corsa mi fanno male le gambe.", "After my run my legs hurt."],
        ["la febbre", "fever / temperature", "Hai la febbre? Resta a letto!", "Have you got a temperature? Stay in bed!"],
        ["la tosse", "cough", "Per la tosse prendi questo sciroppo.", "For your cough, take this syrup."],
        ["il raffreddore", "cold (illness)", "Ho preso il raffreddore in treno.", "I caught a cold on the train."],
        ["il mal di testa", "headache", "Quando ho mal di testa, dormo un po'.", "When I have a headache, I sleep for a while."],
        ["fare male", "to hurt / to ache", "Dove ti fa male?", "Where does it hurt?"],
        ["sentirsi", "to feel", "Come ti senti oggi?", "How do you feel today?"],
        ["la medicina", "medicine", "Prendi la medicina dopo pranzo.", "Take the medicine after lunch."],
        ["la ricetta", "prescription / recipe", "Per questa medicina serve la ricetta.", "You need a prescription for this medicine."],
        ["la pastiglia", "tablet / pill", "Prendete una pastiglia la mattina e una la sera.", "Take one tablet in the morning and one in the evening."],
        ["lo sciroppo", "syrup / cough mixture", "Lo sciroppo è dolce: ai bambini piace.", "The syrup is sweet: children like it."],
        ["guarire", "to get better / to recover", "Riposati e guarirai presto.", "Rest and you'll soon get better."],
        ["preoccuparsi", "to worry", "Non preoccuparti, non è niente di grave.", "Don't worry, it's nothing serious."],
        ["respirare", "to breathe", "Respira piano e conta fino a dieci.", "Breathe slowly and count to ten."],
        ["aggiungere", "to add", "Aggiungi un po' di sale all'acqua.", "Add a little salt to the water."],
        ["mescolare", "to stir / to mix", "Mescolate bene la pasta con il sugo.", "Mix the pasta well with the sauce."]
      ],
      grammar: [
        {
          h: "The informal imperative: tu, noi, voi",
          body: "Use the imperative to give advice, instructions and orders to people you call **tu** or **voi**. The good news: the forms are the same as the present tense, with one exception. For **-are** verbs the **tu** form ends in **-a**: **parla!**, **aspetta!**, **mangia!**\n\nThe **noi** form means *let's...*: **andiamo!** A few very common verbs have short or irregular **tu** forms.",
          table: [
            ["parlare", "parla!", "parliamo! / parlate!"],
            ["prendere", "prendi!", "prendiamo! / prendete!"],
            ["dormire", "dormi!", "dormiamo! / dormite!"],
            ["finire", "finisci!", "finiamo! / finite!"],
            ["essere", "sii!", "siamo! / siate!"],
            ["avere", "abbi!", "abbiamo! / abbiate!"],
            ["andare", "va' / vai!", "andiamo! / andate!"],
            ["fare", "fa' / fai!", "facciamo! / fate!"],
            ["dare", "da' / dai!", "diamo! / date!"],
            ["stare", "sta' / stai!", "stiamo! / state!"],
            ["dire", "di'!", "diciamo! / dite!"]
          ],
          tcols: "iii",
          examples: [
            ["Prendi questa medicina due volte al giorno.", "Take this medicine twice a day."],
            ["Bevete molta acqua!", "Drink plenty of water!"],
            ["Andiamo subito in farmacia!", "Let's go to the chemist's right away!"],
            ["Sii gentile con tua sorella!", "Be nice to your sister!"]
          ]
        },
        {
          h: "The negative imperative",
          body: "To tell one person (**tu**) not to do something, use **non** + the *infinitive*: **non uscire!**, **non mangiare troppo!** This surprises English speakers, but it is the only form used.\n\nFor **noi** and **voi** nothing special happens: just put **non** before the normal imperative.",
          table: [
            ["tu", "Parla!", "Non parlare!"],
            ["noi", "Parliamo!", "Non parliamo!"],
            ["voi", "Parlate!", "Non parlate!"]
          ],
          tcols: "sii",
          examples: [
            ["Non uscire con la febbre!", "Don't go out with a temperature!"],
            ["Paolo, non bere troppo caffè!", "Paolo, don't drink too much coffee!"],
            ["Non mangiate troppo stasera.", "Don't eat too much tonight."]
          ]
        },
        {
          h: "Imperative with pronouns: prendilo, alzati, dimmi",
          body: "With the imperative, pronouns (direct, indirect and reflexive) go *after* the verb and are written as one word: **prendilo** (*take it*), **scrivimi** (*write to me*), **alzati** (*get up*), **riposatevi** (*rest*). The stress stays where it was on the verb.\n\nWith the short forms **da', di', fa', sta', va'** the first consonant of the pronoun doubles: **dimmi**, **dammi**, **fammi**, **dillo** (but **digli**). In the negative **tu** form the pronoun usually attaches to the infinitive: **non prenderlo**, **non preoccuparti**; you will also hear **non lo prendere**.",
          table: [
            ["prendere + lo", "Prendilo!", "Non prenderlo!"],
            ["alzarsi (tu)", "Alzati!", "Non alzarti!"],
            ["alzarsi (noi)", "Alziamoci!", "Non alziamoci!"],
            ["alzarsi (voi)", "Alzatevi!", "Non alzatevi!"],
            ["dire + mi", "Dimmi!", "Non dirmi!"],
            ["fare + mi", "Fammi vedere!", "Non farmi ridere!"]
          ],
          tcols: "iii",
          examples: [
            ["Ecco lo sciroppo: prendilo dopo cena.", "Here is the syrup: take it after dinner."],
            ["Dimmi dove ti fa male.", "Tell me where it hurts."],
            ["Non preoccuparti, guarirai presto.", "Don't worry, you'll get better soon."],
            ["Bevete molta acqua e riposatevi.", "Drink plenty of water and rest."]
          ]
        }
      ],
      phrases: [
        ["Prendi questa medicina due volte al giorno.", "Take this medicine twice a day."],
        ["Non uscire con la febbre!", "Don't go out with a temperature!"],
        ["Bevete molta acqua e riposatevi.", "Drink plenty of water and rest."],
        ["Dimmi dove ti fa male.", "Tell me where it hurts."],
        ["Non preoccuparti, guarirai presto.", "Don't worry, you'll get better soon."],
        ["Stai tranquillo e respira piano.", "Stay calm and breathe slowly."],
        ["Aggiungi il sale e mescola bene.", "Add the salt and stir well."],
        ["Andiamo subito in farmacia!", "Let's go to the chemist's right away!"],
        ["Fammi vedere la gola.", "Let me see your throat."],
        ["Prendila dopo pranzo, non prima.", "Take it after lunch, not before."]
      ],
      dialogue: {
        title: "Dal medico",
        setting: "Pietro, a university student, goes to see Elisa Conti, his doctor and an old family friend who calls him tu.",
        lines: [
          ["Dottoressa", "Ciao Pietro, entra! Dimmi, che cosa succede?", "Hi Pietro, come in! Tell me, what's the matter?"],
          ["Pietro", "Ciao, Elisa. Da tre giorni ho la tosse e mi fa male la gola.", "Hi, Elisa. I've had a cough for three days and my throat hurts."],
          ["Dottoressa", "Hai anche la febbre?", "Have you got a temperature as well?"],
          ["Pietro", "Ieri sera avevo trentotto. E mi sento molto stanco.", "Last night it was thirty-eight. And I feel very tired."],
          ["Dottoressa", "Vediamo... Apri la bocca. Adesso respira piano. Sì, è una brutta influenza.", "Let's see... Open your mouth. Now breathe slowly. Yes, it's a nasty flu."],
          ["Pietro", "Devo prendere degli antibiotici?", "Do I need to take antibiotics?"],
          ["Dottoressa", "No, non servono. Prendi questo sciroppo tre volte al giorno e bevi molta acqua.", "No, there's no need. Take this syrup three times a day and drink plenty of water."],
          ["Pietro", "E per la febbre?", "And for the temperature?"],
          ["Dottoressa", "Se sale, prendi una pastiglia, ma non prenderla a stomaco vuoto.", "If it goes up, take a tablet, but don't take it on an empty stomach."],
          ["Pietro", "Va bene. Però domani ho un esame all'università...", "All right. But I have an exam at university tomorrow..."],
          ["Dottoressa", "Non preoccuparti per l'esame e non uscire! Resta a letto almeno due giorni.", "Don't worry about the exam and don't go out! Stay in bed for at least two days."],
          ["Pietro", "D'accordo. Grazie, Elisa.", "OK. Thank you, Elisa."]
        ],
        questions: [
          { q: "How long has Pietro had a cough?", options: ["Since yesterday", "For three days", "For a week"], a: 1 },
          { q: "What does the doctor tell him to take three times a day?", options: ["A syrup", "Antibiotics", "A tablet"], a: 0 },
          { q: "What does she say about tomorrow's exam?", options: ["He should go if he feels better", "He should study in bed", "He should not go out and should stay in bed"], a: 2 }
        ]
      },
      drills: [
        { q: "Marco, ___ la finestra, per favore!", a: "apri", options: ["apre", "apri", "aprire"], en: "Marco, open the window, please!" },
        { q: "Luca, ___ questa medicina!", a: "prendi", options: ["prende", "prendere", "prendi"], en: "Luca, take this medicine!" },
        { q: "Sara, ___ più piano!", a: "parla", options: ["parla", "parlano", "parlare"], en: "Sara, speak more quietly!" },
        { q: "Ragazzi, ___ molta acqua!", a: "bevete", options: ["bevi", "bevete", "bere"], en: "Guys, drink plenty of water!" },
        { q: "Paolo, non ___ troppo caffè!", a: "bere", options: ["bevi", "bere", "bevete"], en: "Paolo, don't drink too much coffee!" },
        { q: "Bambini, non ___ in casa!", a: "correte", options: ["correre", "corri", "correte"], en: "Children, don't run in the house!" },
        { q: "Ecco lo sciroppo: ___ dopo cena.", a: "prendilo", options: ["prendilo", "prendila", "prendelo"], en: "Here is the syrup: take it after dinner." },
        { q: "È tardi, Giulia: ___!", a: "alzati", options: ["ti alza", "alzati", "alzarti"], en: "It's late, Giulia: get up!" },
        { q: "Non ___, Anna: non è niente.", a: "preoccuparti", options: ["preoccupati", "preoccuparsi", "preoccuparti"], en: "Don't worry, Anna: it's nothing." },
        { q: "Marco, ___ la verità!", a: "dimmi", options: ["dimi", "dimmi", "mi dire"], en: "Marco, tell me the truth!" },
        { q: "Siamo stanchi: ___ un po'!", a: "riposiamoci", options: ["riposiamoci", "ci riposare", "riposiamosi"], en: "We're tired: let's rest for a bit!" },
        { q: "Luca, ___ gentile con tua sorella!", a: "sii", options: ["essi", "sii", "essere"], en: "Luca, be nice to your sister!" },
        { q: "Anna, ___ a letto presto stasera!", a: "vai", options: ["vanno", "vai", "andare"], en: "Anna, go to bed early tonight!" },
        { q: "Ragazzi, ___ la porta, per favore!", a: "chiudete", options: ["chiudi", "chiudere", "chiudete"], en: "Guys, close the door, please!" },
        { q: "Marta, non ___ la medicina!", a: "dimenticare", options: ["dimentica", "dimenticare", "dimenticate"], en: "Marta, don't forget your medicine!" },
        { q: "Hai la febbre: ___ a casa!", a: "resta", options: ["resta", "restano", "restare"], en: "You have a temperature: stay at home!" },
        { q: "Ecco le pastiglie: ___ dopo pranzo.", a: "prendile", options: ["prendili", "prendile", "prendele"], en: "Here are the tablets: take them after lunch." },
        { q: "Bambini, ___ le mani prima di mangiare!", a: "lavatevi", options: ["lavati", "lavarsi", "lavatevi"], en: "Children, wash your hands before eating!" },
        { q: "Luca, ___ un favore: chiama il medico.", a: "fammi", options: ["fami", "fammi", "mi fare"], en: "Luca, do me a favour: call the doctor." },
        { q: "Non ___, ragazzi: l'esame è facile.", a: "preoccupatevi", options: ["preoccupatevi", "preoccuparvi", "preoccupati"], en: "Don't worry, guys: the exam is easy." },
        { q: "La torta è per domani: non ___ adesso, Paolo!", a: "mangiarla", options: ["mangiala", "mangiarlo", "mangiarla"], en: "The cake is for tomorrow: don't eat it now, Paolo!" },
        { q: "___ pazienza, Sara: il medico arriva subito.", a: "Abbi", options: ["Avi", "Abbi", "Avere"], en: "Be patient, Sara: the doctor is coming right away." }
      ],
      reading: {
        title: "Un biglietto dalla mamma",
        text: "Caro Matteo,\n\nio sono al lavoro fino alle sei. Tu hai ancora la febbre, quindi resta a letto e non uscire!\n\nLe medicine sono sul tavolo della cucina. Prendi una pastiglia dopo pranzo, ma non prenderla a stomaco vuoto. Lo sciroppo per la tosse è in frigo: prendilo due volte, alle due e alle sei.\n\nPer pranzo prepara un po' di riso: è facile. Metti l'acqua in una pentola, aggiungi un po' di sale e aspetta. Quando l'acqua bolle, aggiungi il riso e mescola ogni tanto. Dopo quindici minuti è pronto. Mangialo con un po' di olio e parmigiano.\n\nBevi molta acqua e non guardare il telefono tutto il giorno: ti fa male la testa! Se ti senti peggio, chiamami subito.\n\nNon preoccuparti, guarirai presto.\nUn bacio,\nMamma",
        en: "Dear Matteo,\n\nI'm at work until six. You still have a temperature, so stay in bed and don't go out!\n\nThe medicines are on the kitchen table. Take one tablet after lunch, but don't take it on an empty stomach. The cough syrup is in the fridge: take it twice, at two and at six.\n\nFor lunch, make a little rice: it's easy. Put the water in a pan, add a little salt and wait. When the water boils, add the rice and stir now and then. After fifteen minutes it's ready. Eat it with a little oil and Parmesan.\n\nDrink plenty of water and don't look at your phone all day: it gives you a headache! If you feel worse, call me straight away.\n\nDon't worry, you'll soon get better.\nLove,\nMum",
        questions: [
          { q: "When should Matteo take the tablet?", options: ["Before breakfast", "After lunch", "At six o'clock"], a: 1 },
          { q: "Where is the cough syrup?", options: ["On the kitchen table", "In the bathroom", "In the fridge"], a: 2 },
          { q: "What should he make for lunch?", options: ["Rice", "Pasta with sauce", "Soup"], a: 0 },
          { q: "What should he do if he feels worse?", options: ["Take another tablet", "Go to the chemist's", "Call his mother at once"], a: 2 }
        ]
      },
      writing: {
        prompt: "An Italian friend has written to say that he has a bad cold and an important job interview in two days. Write a message with advice: what to do, what not to do, and something encouraging.",
        words: [50, 80],
        model: "Ciao Marco, mi dispiace per il raffreddore! Resta a casa oggi e domani e riposati. Bevi molto tè caldo con il miele e prendi uno sciroppo per la tosse. Non uscire la sera e non andare in palestra! Se hai la febbre, chiama il medico. Per il colloquio non preoccuparti: preparati con calma e vai a letto presto. Sei bravo e andrà tutto bene. Scrivimi dopo il colloquio!"
      },
      speaking: {
        prompt: "A friend wants to live a healthier life. Give them your advice.",
        points: ["Food and drink", "Exercise", "Sleep", "What to avoid"],
        model: "Se vuoi stare meglio, comincia dalla colazione: mangia frutta e non bere troppo caffè. Cammina almeno mezz'ora ogni giorno e, se puoi, vai al lavoro a piedi. Bevi molta acqua e non mangiare troppi dolci. La sera non guardare il telefono a letto e addormentati prima di mezzanotte. Se ti fa male la schiena, non restare seduto tutto il giorno: alzati ogni ora. E soprattutto non preoccuparti troppo: riposati e divertiti con gli amici!"
      },
      roleplay: {
        scenario: "Your Italian flatmate is ill. Ask how they feel and where it hurts, then give them practical advice: what to take, what to drink, and what not to do.",
        role: "your Italian flatmate, who has a bad cold and a temperature and is reluctant to rest",
        starter: "Ciao... Oggi non mi sento per niente bene. Mi fa male la testa e ho la febbre."
      },
      culture: "Italian pharmacies, marked by a green cross, are the first stop for minor ailments: pharmacists give advice and can suggest remedies without a prescription. Outside opening hours, a notice on the door tells you which farmacia di turno is open nearby."
    },

    // ------------------------------------------------------------------ a2-10
    {
      id: "a2-10",
      title: "Ne vorrei un chilo",
      subtitle: "At the market: quantities, ci, ne and stare + gerund",
      goals: [
        "Buy food by weight and quantity at a market",
        "Use ne to talk about quantities",
        "Use ci to mean 'there'",
        "Say what is happening right now with stare + gerund"
      ],
      vocab: [
        ["la bancarella", "market stall", "Compro la frutta sempre alla stessa bancarella.", "I always buy fruit at the same stall."],
        ["il fruttivendolo", "greengrocer", "Il fruttivendolo sta pesando le mele.", "The greengrocer is weighing the apples."],
        ["il chilo", "kilo", "Le arance costano due euro al chilo.", "Oranges cost two euros a kilo."],
        ["l'etto", "100 grams", "Un etto di olive, per favore.", "A hundred grams of olives, please."],
        ["la fetta", "slice", "Ne prendo quattro fette.", "I'll take four slices (of it)."],
        ["il pezzo", "piece", "Mi dà un pezzo di parmigiano?", "Can I have a piece of Parmesan?"],
        ["il sacchetto", "bag (small, for shopping)", "Mi serve un sacchetto, per favore.", "I need a bag, please."],
        ["le fragole", "strawberries", "Le fragole sono dolcissime: ne prendo un chilo.", "The strawberries are really sweet: I'll take a kilo."],
        ["le pesche", "peaches", "D'estate mangio pesche ogni giorno.", "In summer I eat peaches every day."],
        ["l'uva", "grapes", "L'uva è buona a settembre.", "Grapes are good in September."],
        ["le ciliegie", "cherries", "Quante ciliegie vuole? Ne vorrei mezzo chilo.", "How many cherries would you like? I'd like half a kilo."],
        ["le zucchine", "courgettes / zucchini", "Sto cucinando le zucchine per cena.", "I'm cooking the courgettes for dinner."],
        ["le melanzane", "aubergines / eggplants", "Con le melanzane faccio la parmigiana.", "With the aubergines I make parmigiana."],
        ["i funghi", "mushrooms", "Non mangio funghi: non mi piacciono.", "I don't eat mushrooms: I don't like them."],
        ["l'aglio", "garlic", "Nel sugo metto sempre un po' d'aglio.", "I always put a little garlic in the sauce."],
        ["la cipolla", "onion", "Ho finito le cipolle: ne compro due.", "I've run out of onions: I'll buy two."],
        ["il prosciutto crudo", "cured ham", "Due etti di prosciutto crudo, per favore.", "Two hundred grams of cured ham, please."],
        ["maturo", "ripe", "Queste banane non sono mature.", "These bananas aren't ripe."],
        ["di stagione", "in season", "Compra frutta di stagione: costa meno.", "Buy fruit that's in season: it costs less."],
        ["assaggiare", "to taste / to try (food)", "Posso assaggiare un'oliva?", "Can I try an olive?"],
        ["pesare", "to weigh", "Puoi pesare questi pomodori?", "Can you weigh these tomatoes?"],
        ["bastare", "to be enough", "Un chilo basta per quattro persone.", "One kilo is enough for four people."]
      ],
      grammar: [
        {
          h: "Ne: of it, of them",
          body: "**Ne** replaces a noun when you mention a *quantity* of it: a number, a weight, **molto**, **poco**, **un po'**, **nessuno**. English simply drops the noun (*I'll take two*); Italian must fill the gap with **ne**: **ne prendo due**. Like other pronouns, **ne** goes before the verb or attaches to an infinitive.\n\nIn the passato prossimo the participle agrees with what **ne** stands for: **Quante pesche hai comprato? Ne ho comprate sei.** **Ne** can also mean *about it*: **ne parliamo dopo** (*we'll talk about it later*).",
          table: [
            ["Quante mele vuole?", "Ne vorrei quattro.", "I'd like four (of them)."],
            ["Hai dei fratelli?", "Sì, ne ho due.", "Yes, I have two."],
            ["Quanto zucchero vuoi?", "Ne voglio poco.", "I want only a little."],
            ["Vuoi ancora pasta?", "No, grazie, non ne voglio più.", "No thanks, I don't want any more."],
            ["Hai comprato le uova?", "Sì, ne ho comprate sei.", "Yes, I bought six."]
          ],
          tcols: "iie",
          examples: [
            ["Ne vorrei un chilo, per favore.", "I'd like a kilo (of them), please."],
            ["Di pane ne abbiamo ancora.", "We still have some bread."],
            ["Le ciliegie sono buone: ne vuole assaggiare una?", "The cherries are good: would you like to try one?"]
          ]
        },
        {
          h: "Ci: there",
          body: "You already know **ci** in **c'è** and **ci sono**. On its own, **ci** replaces a place you have just mentioned (**a Roma**, **in ufficio**, **al mercato**, **da Maria**) and means *there*. English often leaves *there* out; Italian keeps **ci**: **Vai al mercato? Sì, ci vado adesso.**\n\nIt follows the normal pronoun rules: before the verb, before the auxiliary in the past (**ci sono stato**), or attached to an infinitive (**voglio andarci**). A useful fixed phrase is **ci penso io** (*I'll take care of it*).",
          table: [
            ["Vai spesso al mercato?", "Ci vado ogni sabato.", "I go there every Saturday."],
            ["Sei mai stato a Parigi?", "No, non ci sono mai stato.", "No, I've never been there."],
            ["Abiti a Roma?", "Sì, ci abito da dieci anni.", "Yes, I've lived there for ten years."],
            ["Vieni da Marta stasera?", "Sì, voglio andarci.", "Yes, I want to go (there)."]
          ],
          tcols: "iie",
          examples: [
            ["A Napoli ci sono stata due volte.", "I've been to Naples twice."],
            ["Al mercato ci torno sabato.", "I'll come back to the market on Saturday."],
            ["Chi compra il pane? Ci penso io.", "Who's buying the bread? I'll take care of it."]
          ]
        },
        {
          h: "Stare + gerundio: what is happening right now",
          body: "To stress that something is in progress at this very moment, use the present of **stare** + the gerund. Form the gerund with **-ando** for **-are** verbs and **-endo** for **-ere** and **-ire** verbs. Three common verbs use a longer stem: **fare** gives **facendo**, **dire** gives **dicendo**, **bere** gives **bevendo**. Pronouns go before **stare**: **lo sto facendo**.\n\nThis is narrower than the English *-ing* form. It is only for actions happening *now*; the simple present can also express them (**che fai?**). Never use it for future plans: *I'm leaving tomorrow* is **parto domani**.",
          table: [
            ["io", "sto parlando", "I am speaking"],
            ["tu", "stai leggendo", "you are reading"],
            ["lui / lei", "sta dormendo", "he / she is sleeping"],
            ["noi", "stiamo facendo", "we are doing"],
            ["voi", "state dicendo", "you (all) are saying"],
            ["loro", "stanno bevendo", "they are drinking"]
          ],
          tcols: "sie",
          examples: [
            ["Che cosa stai facendo?", "What are you doing?"],
            ["Sto preparando la cena.", "I'm making dinner."],
            ["I bambini stanno dormendo.", "The children are sleeping."],
            ["Stiamo aspettando l'autobus.", "We're waiting for the bus."]
          ]
        }
      ],
      phrases: [
        ["Ne vorrei un chilo, per favore.", "I'd like a kilo, please."],
        ["Quante pesche vuole? Ne prendo sei.", "How many peaches would you like? I'll take six."],
        ["Che cosa stai facendo?", "What are you doing?"],
        ["Sto preparando la cena.", "I'm making dinner."],
        ["Al mercato ci vado ogni sabato.", "I go to the market every Saturday."],
        ["Non ne voglio più, grazie.", "I don't want any more, thanks."],
        ["Stiamo aspettando l'autobus.", "We're waiting for the bus."],
        ["Di pane ne abbiamo ancora.", "We still have some bread."],
        ["A Napoli ci sono stata due volte.", "I've been to Naples twice."],
        ["I bambini stanno dormendo.", "The children are sleeping."]
      ],
      dialogue: {
        title: "Al mercato",
        setting: "A regular customer is buying fruit at a greengrocer's stall in an open-air market.",
        lines: [
          ["Fruttivendolo", "Buongiorno, signora! Che cosa desidera oggi?", "Good morning, madam! What would you like today?"],
          ["Signora", "Buongiorno. Vorrei delle pesche. Sono mature?", "Good morning. I'd like some peaches. Are they ripe?"],
          ["Fruttivendolo", "Sono dolcissime, sono arrivate stamattina. Quante ne vuole?", "They're really sweet, they came in this morning. How many would you like?"],
          ["Signora", "Ne prendo un chilo. E le ciliegie quanto costano?", "I'll take a kilo. And how much are the cherries?"],
          ["Fruttivendolo", "Sei euro al chilo. Ne vuole assaggiare una?", "Six euros a kilo. Would you like to try one?"],
          ["Signora", "Grazie... Mmm, buonissime! Ne prendo mezzo chilo.", "Thank you... Mmm, delicious! I'll take half a kilo."],
          ["Fruttivendolo", "Ecco. Altro? Oggi ho delle zucchine freschissime.", "Here you are. Anything else? I've got some very fresh courgettes today."],
          ["Signora", "No, di zucchine ne ho ancora a casa. Ha del basilico?", "No, I still have some courgettes at home. Do you have any basil?"],
          ["Fruttivendolo", "L'ho finito, ma mio figlio ne sta portando ancora: arriva tra dieci minuti.", "I've run out, but my son is bringing some more: he'll be here in ten minutes."],
          ["Signora", "Non importa, al mercato ci torno sabato. Quant'è?", "It doesn't matter, I'm coming back to the market on Saturday. How much is it?"],
          ["Fruttivendolo", "Sei euro e cinquanta in tutto. Le serve un sacchetto?", "Six euros fifty altogether. Do you need a bag?"],
          ["Signora", "No, grazie, ne ho uno nella borsa. Ecco a Lei, buona giornata!", "No, thanks, I have one in my bag. Here you are, have a nice day!"]
        ],
        questions: [
          { q: "How many cherries does the customer buy?", options: ["A kilo", "Two kilos", "Half a kilo"], a: 2 },
          { q: "Why doesn't she buy courgettes?", options: ["She still has some at home", "They are too expensive", "They are not fresh"], a: 0 },
          { q: "What has the greengrocer run out of?", options: ["Peaches", "Basil", "Bags"], a: 1 }
        ]
      },
      drills: [
        { q: "Quante mele vuole? ___ vorrei quattro.", a: "Ne", options: ["Le", "Ne", "Ci"], en: "How many apples would you like? I'd like four." },
        { q: "Vai al mercato oggi? Sì, ___ vado adesso.", a: "ci", options: ["ne", "lo", "ci"], en: "Are you going to the market today? Yes, I'm going there now." },
        { q: "Che cosa ___ facendo, ragazzi?", a: "state", options: ["stai", "state", "siete"], en: "What are you doing, guys?" },
        { q: "Marta sta ___ un libro.", a: "leggendo", options: ["leggando", "leggendo", "letto"], en: "Marta is reading a book." },
        { q: "Hai dei fratelli? Sì, ___ ho due.", a: "ne", options: ["ne", "li", "ci"], en: "Do you have any brothers? Yes, I have two." },
        { q: "Sei mai stato a Parigi? No, non ___ sono mai stato.", a: "ci", options: ["ci", "ne", "la"], en: "Have you ever been to Paris? No, I've never been there." },
        { q: "Io ___ preparando il pranzo.", a: "sto", options: ["sono", "sta", "sto"], en: "I am making lunch." },
        { q: "I bambini stanno ___ in giardino.", a: "giocando", options: ["giocendo", "giocando", "giocare"], en: "The children are playing in the garden." },
        { q: "Quanto zucchero vuoi? ___ voglio poco.", a: "Ne", options: ["Lo", "Ne", "Ci"], en: "How much sugar do you want? I want only a little." },
        { q: "Che cosa stai ___?", a: "dicendo", options: ["dicendo", "direndo", "dicando"], en: "What are you saying?" },
        { q: "Abiti a Roma? Sì, ___ abito da dieci anni.", a: "ci", options: ["ne", "ci", "la"], en: "Do you live in Rome? Yes, I've lived there for ten years." },
        { q: "Non posso parlare adesso: sto ___.", a: "lavorando", options: ["lavorato", "lavorare", "lavorando"], en: "I can't talk now: I'm working." },
        { q: "Quanti etti di prosciutto vuole? ___ prendo due.", a: "Ne", options: ["Li", "Ne", "Ci"], en: "How many hundred grams of ham would you like? I'll take two." },
        { q: "Vieni in palestra? No, oggi non ___ vengo.", a: "ci", options: ["ne", "la", "ci"], en: "Are you coming to the gym? No, I'm not coming (there) today." },
        { q: "Loro ___ mangiando una pizza.", a: "stanno", options: ["stanno", "sono", "stiamo"], en: "They are eating a pizza." },
        { q: "Paolo sta ___ un caffè al bar.", a: "bevendo", options: ["bevando", "bevendo", "berendo"], en: "Paolo is drinking a coffee at the café." },
        { q: "Hai molti amici italiani? Sì, ___ ho molti.", a: "ne", options: ["li", "ne", "ci"], en: "Do you have many Italian friends? Yes, I have a lot." },
        { q: "Noi ___ andando al mercato.", a: "stiamo", options: ["siamo", "stanno", "stiamo"], en: "We are going to the market." },
        { q: "Quando vai dal medico? ___ vado domani.", a: "Ci", options: ["Ci", "Ne", "Lo"], en: "When are you going to the doctor's? I'm going (there) tomorrow." },
        { q: "Che cosa stai ___ per cena?", a: "facendo", options: ["fando", "facendo", "faccendo"], en: "What are you making for dinner?" },
        { q: "Il pane è finito: ___ compro un chilo.", a: "ne", options: ["lo", "ci", "ne"], en: "The bread has run out: I'll buy a kilo." },
        { q: "Mia madre ___ pesando la frutta.", a: "sta", options: ["è", "sta", "sto"], en: "My mother is weighing the fruit." }
      ],
      reading: {
        title: "Il mercato di Piazza Verdi",
        text: "Ogni sabato mattina, dalle 7 alle 13, in Piazza Verdi c'è il mercato dei contadini. Ci trovate più di trenta bancarelle con frutta e verdura di stagione, formaggi, prosciutto crudo, pane e miele.\n\nQuesta settimana sono arrivate le prime ciliegie: costano sei euro al chilo, ma se ne comprate due chili, pagate solo dieci euro. Le fragole sono dolcissime e mature: assaggiatele! Ci sono anche zucchine, melanzane e funghi freschi.\n\nStiamo organizzando una festa per i dieci anni del mercato: sabato 14 giugno ci saranno musica e assaggi gratis per tutti. Ne parleremo ancora la settimana prossima.\n\nRicordate: portate una borsa da casa! I sacchetti di plastica non ci sono più.\n\nVenite a trovarci: vi stiamo aspettando!",
        en: "Every Saturday morning, from 7 a.m. to 1 p.m., there is a farmers' market in Piazza Verdi. There you will find more than thirty stalls with seasonal fruit and vegetables, cheeses, cured ham, bread and honey.\n\nThis week the first cherries have arrived: they cost six euros a kilo, but if you buy two kilos, you pay only ten euros. The strawberries are really sweet and ripe: try them! There are also courgettes, aubergines and fresh mushrooms.\n\nWe are organising a party for the market's tenth anniversary: on Saturday 14 June there will be music and free tastings for everyone. We will tell you more about it next week.\n\nRemember: bring a bag from home! There are no more plastic bags.\n\nCome and see us: we are waiting for you!",
        questions: [
          { q: "When does the market take place?", options: ["Every Saturday morning", "Every day until 1 p.m.", "On Sunday mornings"], a: 0 },
          { q: "How much do two kilos of cherries cost?", options: ["Six euros", "Twelve euros", "Ten euros"], a: 2 },
          { q: "What is being organised for 14 June?", options: ["A cooking course", "A party for the market's tenth anniversary", "A new market in another square"], a: 1 },
          { q: "What are customers asked to bring?", options: ["Plastic bags", "Cash only", "A bag from home"], a: 2 }
        ]
      },
      writing: {
        prompt: "Your Italian flatmate is at the market and asks what you need for tonight's dinner with friends. Write a message: say what you are doing right now, what to buy and how much of each thing.",
        words: [50, 80],
        model: "Ciao Luca! Sto pulendo la cucina e poi comincio a cucinare. Per stasera mi servono dei pomodori: ne puoi comprare un chilo? Prendi anche due melanzane e mezzo chilo di ciliegie, se sono mature. Di cipolle ne abbiamo ancora, non comprarle. Se passi dalla bancarella dei formaggi, prendi tre etti di parmigiano. Il vino c'è già: ne ho comprate due bottiglie ieri. Grazie, a dopo!"
      },
      speaking: {
        prompt: "Describe where you usually do your food shopping and what you buy.",
        points: ["Where and how often you shop", "What you usually buy and how much", "What you buy somewhere else and why", "What you are cooking or learning to cook at the moment"],
        model: "Di solito faccio la spesa al mercato vicino a casa mia: ci vado ogni sabato mattina. Compro soprattutto frutta e verdura di stagione, perché sono più fresche che al supermercato. Mi piacciono molto le pesche e d'estate ne mangio due o tre al giorno. Dal mio fruttivendolo preferito prendo sempre anche un chilo di pomodori. Il formaggio invece lo compro al supermercato, perché costa meno. In questo periodo sto imparando a cucinare piatti italiani, quindi compro molto basilico e aglio."
      },
      roleplay: {
        scenario: "You are at an Italian street market buying ingredients for dinner. Ask for fruit, vegetables and cheese or ham by weight, check that things are fresh or ripe, and ask for the total.",
        role: "a cheerful market stallholder in Bologna who uses the formal Lei and likes to offer a taste",
        starter: "Buongiorno! Guardi che belle fragole oggi! Che cosa Le do?"
      },
      culture: "At a market stall you normally do not pick up the produce yourself: tell the stallholder what you want and they choose and weigh it for you. Cheese and cured meats are ordered by the etto (100 grams): due etti di prosciutto is 200 grams."
    }
  ]
});
