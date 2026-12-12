ITALIANO.register({
  level: "B2",
  title: "Con disinvoltura",
  blurb: "You can follow and join complex discussions, narrate with nuance, read journalistic and literary Italian, and write formal emails with confidence.",
  units: [
    {
      id: "b2-01",
      title: "Credevo che fosse...",
      subtitle: "Misunderstandings, expectations and reality",
      goals: [
        "Explain what you thought, expected or feared had happened",
        "Clear up a misunderstanding politely",
        "Choose the right subjunctive tense after present and past main verbs"
      ],
      vocab: [
        ["il malinteso", "misunderstanding", "È stato solo un malinteso: nessuno voleva offenderti.", "It was just a misunderstanding: nobody meant to offend you."],
        ["l'equivoco", "mix-up", "Per evitare equivoci, mettiamo tutto per iscritto.", "To avoid mix-ups, let's put everything in writing."],
        ["l'aspettativa", "expectation", "Il film non ha soddisfatto le mie aspettative.", "The film didn't live up to my expectations."],
        ["la delusione", "disappointment", "Non riusciva a nascondere la delusione per il risultato.", "He couldn't hide his disappointment at the result."],
        ["deludere", "to disappoint", "Mi dispiace che la serata ti abbia deluso.", "I'm sorry the evening disappointed you."],
        ["dare per scontato", "to take for granted", "Davo per scontato che tu fossi già stato avvisato.", "I took it for granted that you had already been told."],
        ["rendersi conto", "to realise", "Solo dopo mi sono resa conto che avevo sbagliato indirizzo.", "Only afterwards did I realise I had got the address wrong."],
        ["fraintendere", "to misinterpret", "Temo che tu abbia frainteso le mie parole.", "I'm afraid you misinterpreted my words."],
        ["l'impressione", "impression", "Avevo l'impressione che si fossero già conosciuti.", "I had the impression that they had already met."],
        ["il pregiudizio", "prejudice", "Molti pregiudizi nascono dalla scarsa conoscenza degli altri.", "Many prejudices arise from knowing little about other people."],
        ["supporre", "to suppose", "Suppongo che abbiano perso il treno.", "I suppose they missed the train."],
        ["temere", "to fear", "Temevamo che il pacco fosse andato perso.", "We feared the parcel had got lost."],
        ["dubitare", "to doubt", "Dubito che abbia letto il contratto fino in fondo.", "I doubt he read the contract right through."],
        ["a quanto pare", "apparently", "A quanto pare, la riunione è stata rimandata.", "Apparently the meeting has been postponed."],
        ["smentire", "to deny (a report)", "Il ministro ha smentito la notizia in serata.", "The minister denied the report in the evening."],
        ["chiarire", "to clarify", "Vorrei chiarire subito la questione con lei.", "I'd like to clear the matter up with her straight away."],
        ["il presupposto", "assumption", "Siamo partiti da un presupposto sbagliato.", "We started from a wrong assumption."],
        ["illudersi", "to kid oneself", "Si illudeva che bastasse una telefonata per risolvere tutto.", "He kidded himself that one phone call would be enough to sort everything out."],
        ["essere all'altezza", "to be up to (a task)", "Avevo paura di non essere all'altezza del nuovo incarico.", "I was afraid I wouldn't be up to the new job."],
        ["la svista", "oversight", "Scusate, è stata una svista da parte mia.", "Sorry, it was an oversight on my part."],
        ["ricredersi", "to change one's mind (after being proved wrong)", "Pensavo che fosse antipatico, ma mi sono dovuta ricredere.", "I thought he was unpleasant, but I had to think again."]
      ],
      grammar: [
        {
          h: "Congiuntivo passato: abbia fatto, sia andato",
          body: "The **congiuntivo passato** is the subjunctive twin of the passato prossimo: present subjunctive of **avere** or **essere** + past participle, with the usual choice of auxiliary and the usual agreement. Use it after a main verb in the *present* (or future) when the action in the **che**-clause happened *earlier*: **Penso che abbia capito** = I think he understood / has understood.\n\nBecause the three singular forms are identical (**abbia**, **sia**), Italians add the subject pronoun whenever the context does not make it clear: **Credo che tu abbia ragione**.",
          table: [
            ["che io", "abbia capito", "sia partito/a"],
            ["che tu", "abbia capito", "sia partito/a"],
            ["che lui / lei", "abbia capito", "sia partito/a"],
            ["che noi", "abbiamo capito", "siamo partiti/e"],
            ["che voi", "abbiate capito", "siate partiti/e"],
            ["che loro", "abbiano capito", "siano partiti/e"]
          ],
          tcols: "sii",
          verb: ["capire", "partire"],
          examples: [
            ["Spero che non ti sia offesa.", "I hope you (f.) didn't take offence."],
            ["È possibile che abbiano cambiato idea.", "It's possible they have changed their minds."],
            ["Mi dispiace che tu non sia potuto venire.", "I'm sorry you couldn't come."]
          ]
        },
        {
          h: "Congiuntivo trapassato: avessi fatto, fossi andato",
          body: "The **congiuntivo trapassato** is the imperfect subjunctive of the auxiliary + past participle. It is the subjunctive twin of the trapassato prossimo and expresses something that had *already happened* before a past moment: **Credevo che fosse già partito** = I thought he had already left.\n\nYou also need it after **come se** (as if) and after **magari** for a wish about the past: **Magari me l'avessi detto!** = If only you had told me!",
          table: [
            ["che io", "avessi capito", "fossi partito/a"],
            ["che tu", "avessi capito", "fossi partito/a"],
            ["che lui / lei", "avesse capito", "fosse partito/a"],
            ["che noi", "avessimo capito", "fossimo partiti/e"],
            ["che voi", "aveste capito", "foste partiti/e"],
            ["che loro", "avessero capito", "fossero partiti/e"]
          ],
          tcols: "sii",
          verb: ["capire", "partire"],
          examples: [
            ["Non sapevo che vi foste già conosciuti.", "I didn't know you had already met."],
            ["Pensavamo che avessero prenotato loro.", "We thought they had booked."],
            ["Parlava come se avesse visto tutto.", "He was talking as if he had seen everything."]
          ]
        },
        {
          h: "Sequence of tenses with the subjunctive",
          body: "To pick the tense, ask two questions: is the main verb *present* or *past*? Is the action in the che-clause happening at the *same time* or *earlier*? The table gives the four basic answers. A main verb in the conditional (**vorrei**, **mi piacerebbe**) behaves like a past one and takes the imperfect subjunctive.\n\nTypical English-speaker mistakes: (1) using the indicative because English does: say **Credevo che fosse**, never 'credevo che era'; (2) keeping the present subjunctive after a past verb: **Pensavo che fosse**, not 'pensavo che sia'; (3) using che + subjunctive when both verbs have the same subject. In that case Italian wants **di** + infinitive, and for an earlier action **di** + **aver(e)** / **esser(e)** + participle: **Credevo di aver capito** = I thought I had understood.",
          table: [
            ["Main verb", "Che-clause is...", "Tense", "Example"],
            ["present: Penso che", "same time", "congiuntivo presente", "Penso che sia stanco."],
            ["present: Penso che", "earlier", "congiuntivo passato", "Penso che sia uscito."],
            ["past: Pensavo che", "same time", "congiuntivo imperfetto", "Pensavo che fosse stanco."],
            ["past: Pensavo che", "earlier", "congiuntivo trapassato", "Pensavo che fosse uscito."],
            ["conditional: Vorrei che", "same time / later", "congiuntivo imperfetto", "Vorrei che venisse anche lui."]
          ],
          thead: true,
          tcols: "eeii",
          examples: [
            ["Credo che abbia ragione lei.", "I think she is right."],
            ["Credevo che avesse ragione lei.", "I thought she was right."],
            ["Mi sembrava strano che non avesse ancora chiamato.", "It seemed odd to me that he hadn't called yet."],
            ["Temevo di aver detto qualcosa di sbagliato.", "I was afraid I had said something wrong."]
          ]
        }
      ],
      phrases: [
        ["Credevo che fosse già tutto risolto.", "I thought everything had already been sorted out."],
        ["Pensavo che tu avessi capito male.", "I thought you had misunderstood."],
        ["Temo che ci sia stato un malinteso.", "I'm afraid there has been a misunderstanding."],
        ["Non sapevo che avessero cambiato l'orario.", "I didn't know they had changed the timetable."],
        ["Davo per scontato che lo sapessi già.", "I took it for granted that you already knew."],
        ["Mi aspettavo che il film fosse più bello.", "I expected the film to be better."],
        ["Spero che non ti sia offesa.", "I hope you didn't take offence."],
        ["Sembrava che nessuno si fosse accorto di niente.", "It seemed that nobody had noticed anything."],
        ["Vorrei che tu me l'avessi detto prima.", "I wish you had told me earlier."],
        ["A quanto pare, mi ero illuso.", "Apparently I had been kidding myself."],
        ["Non volevo deludere nessuno.", "I didn't want to disappoint anyone."],
        ["Non bisogna dare niente per scontato.", "You shouldn't take anything for granted."],
        ["Temevo che mio padre fosse deluso da me.", "I was afraid my father was disappointed in me."],
        ["Ci siamo resi conto dell'equivoco troppo tardi.", "We realised the mix-up too late."],
        ["Non credo che si sia reso conto di niente.", "I don't think he realised anything."],
        ["È stata una grande delusione per tutti.", "It was a big disappointment for everyone."]
      ],
      dialogue: {
        title: "Ma non era stasera?",
        setting: "Davide rings Elena's doorbell on Friday evening with a bottle of wine, convinced that her dinner party is tonight.",
        lines: [
          ["Elena", "Davide! Che sorpresa... Non ti aspettavo stasera.", "Davide! What a surprise... I wasn't expecting you tonight."],
          ["Davide", "Come sarebbe? Credevo che la cena fosse oggi. Ho perfino portato il vino!", "What do you mean? I thought the dinner was today. I even brought the wine!"],
          ["Elena", "No, guarda, è domani. Pensavo che avessi letto il messaggio che ho mandato nel gruppo.", "No, look, it's tomorrow. I thought you had read the message I sent to the group."],
          ["Davide", "Quale messaggio? Ero convinto che avessimo deciso per venerdì quando ci siamo sentiti.", "What message? I was convinced we had settled on Friday when we spoke."],
          ["Elena", "All'inizio sì, ma poi Marta ha chiesto di spostare tutto a sabato. Davo per scontato che lo sapessero tutti.", "At first, yes, but then Marta asked to move everything to Saturday. I took it for granted that everyone knew."],
          ["Davide", "Che figura! Temo di aver silenziato il gruppo settimane fa.", "How embarrassing! I'm afraid I muted the group weeks ago."],
          ["Elena", "Ecco chiarito il mistero. E io che pensavo che tu fossi arrabbiato perché non rispondevi!", "So that's the mystery solved. And there I was thinking you were angry because you weren't replying!"],
          ["Davide", "Macché arrabbiato. Mi dispiace solo che tu abbia dovuto aprirmi in pigiama.", "Angry? Not at all. I'm just sorry you had to answer the door in your pyjamas."],
          ["Elena", "Figurati. Dai, ormai sei qui: entra, ti preparo almeno un piatto di pasta.", "Don't worry about it. Come on, you're here now: come in, I'll at least make you a plate of pasta."],
          ["Davide", "Volentieri, a patto che il vino lo apriamo domani con gli altri.", "Gladly, as long as we open the wine tomorrow with the others."],
          ["Elena", "Affare fatto. E stavolta riattiva le notifiche, mi raccomando!", "It's a deal. And this time turn your notifications back on, please!"]
        ],
        questions: [
          { q: "Why did Davide turn up on the wrong day?", options: ["Elena gave him the wrong date on the phone", "He had muted the group chat and missed the change", "Marta told him the dinner was on Friday"], a: 1 },
          { q: "What had Elena assumed about Davide's silence?", options: ["That he had lost his phone", "That he was away for work", "That he was angry"], a: 2 },
          { q: "How does the evening end?", options: ["Davide stays for pasta and they save the wine for tomorrow", "Davide goes home and comes back on Saturday", "They open the wine and call the others"], a: 0 },
          { q: "Who asked to move the dinner?", options: ["Davide", "Elena", "Marta"], a: 2 },
          { q: "What had Elena taken for granted?", options: ["That Davide would bring the wine", "That Marta would cook", "That everyone knew about the change"], a: 2 },
          { q: "When does Davide think he muted the group chat?", options: ["Earlier that day", "Weeks ago", "The night before"], a: 1 }
        ]
      },
      drills: [
        { q: "Penso che Marco ___ già a casa: la luce è accesa.", a: "sia tornato", options: ["fosse tornato", "sia tornato", "tornasse"], en: "I think Marco has already come home: the light is on.", g: 0 },
        { q: "Credevo che tu ___ italiano, invece sei svizzero!", a: "fossi", options: ["sia", "sei", "fossi"], en: "I thought you were Italian, but you're Swiss!", g: 2 },
        { q: "Non sapevo che Laura si ___ l'anno scorso.", a: "fosse sposata", options: ["sia sposata", "fosse sposata", "sposi"], en: "I didn't know Laura had got married last year.", g: 1 },
        { q: "Temo che i ragazzi ___ l'ultimo autobus.", a: "abbiano perso", options: ["abbiano perso", "avessero perso", "perdessero"], en: "I'm afraid the kids have missed the last bus.", g: 0 },
        { q: "Speravamo che il direttore ___ la nostra proposta, ma l'ha bocciata.", a: "accettasse", options: ["accetti", "abbia accettato", "accettasse"], en: "We were hoping the director would accept our proposal, but he rejected it.", g: 2 },
        { q: "Mi sembra che ieri tu ___ un po' troppo.", a: "abbia esagerato", options: ["avessi esagerato", "abbia esagerato", "esageri"], en: "It seems to me that you went a bit too far yesterday.", g: 0 },
        { q: "Pensavo di ___ le chiavi in macchina.", a: "aver lasciato", options: ["aver lasciato", "avessi lasciato", "abbia lasciato"], en: "I thought I had left the keys in the car.", g: 2 },
        { q: "Era strano che nessuno ___ i clienti del cambio di programma.", a: "avesse avvisato", options: ["abbia avvisato", "avvisi", "avesse avvisato"], en: "It was strange that nobody had informed the customers of the change of plan.", g: 1 },
        { q: "Vorrei che tu ___ più sincero con me.", a: "fossi", options: ["sia", "fossi", "sei"], en: "I wish you were more honest with me.", g: 2 },
        { q: "Parlava come se ___ tutto con i suoi occhi.", a: "avesse visto", options: ["abbia visto", "avesse visto", "ha visto"], en: "He was talking as if he had seen it all with his own eyes.", g: 1 },
        { q: "È probabile che il treno ___ in ritardo: non è ancora sul tabellone.", a: "sia partito", options: ["fosse partito", "partisse", "sia partito"], en: "The train probably left late: it isn't on the board yet.", g: 0 },
        { q: "Benché ___ tutta la notte, la mattina era ancora indietro con il lavoro.", a: "avesse lavorato", options: ["abbia lavorato", "avesse lavorato", "lavori"], en: "Although she had worked all night, in the morning she was still behind with her work.", g: 1 },
        { q: "Mi dispiace che ieri voi non ___ venire alla festa.", a: "siate potuti", options: ["foste potuti", "siate potuti", "potreste"], en: "I'm sorry you couldn't come to the party yesterday.", g: 0 },
        { q: "Non pensavo che il biglietto ___ così tanto.", a: "costasse", options: ["costi", "sia costato", "costasse"], en: "I didn't think the ticket cost so much.", g: 2 },
        { q: "Credo di ___ il portafoglio a casa.", a: "aver dimenticato", options: ["abbia dimenticato", "aver dimenticato", "avessi dimenticato"], en: "I think I've left my wallet at home.", g: 2 },
        { q: "Sembra che ieri sera qualcuno ___ in ufficio dopo la chiusura.", a: "sia entrato", options: ["sia entrato", "fosse entrato", "entri"], en: "It seems that someone got into the office after closing time last night.", g: 0 },
        { q: "Avevamo paura che vi ___ successo qualcosa.", a: "fosse", options: ["sia", "fosse", "sarebbe"], en: "We were afraid something had happened to you.", g: 1 },
        { q: "Magari ___ prima che il museo era chiuso!", a: "avessi saputo", options: ["abbia saputo", "saprei", "avessi saputo"], en: "If only I had known earlier that the museum was closed!", g: 1 },
        { q: "È un peccato che tu non ___ ancora mia sorella.", a: "abbia conosciuto", options: ["avessi conosciuto", "abbia conosciuto", "conoscessi"], en: "It's a pity you haven't met my sister yet.", g: 0 },
        { q: "Mi aspettavo che loro ___ almeno una telefonata.", a: "facessero", options: ["facciano", "abbiano fatto", "facessero"], en: "I expected them to make a phone call at least.", g: 2 },
        { q: "Pensavo che ___ già partiti, invece eravate ancora lì.", a: "foste", options: ["siate", "foste", "sareste"], en: "I thought you had already left, but you were still there.", g: 1 },
        { q: "Suppongo che Marta non ___ il mio messaggio: non ha ancora risposto.", a: "abbia letto", options: ["avesse letto", "legga", "abbia letto"], en: "I suppose Marta hasn't read my message: she hasn't replied yet.", g: 0 },
        { q: "Spero che non ___ i nostri genitori.", a: "abbiamo deluso", options: ["abbiamo deluso", "avessimo deluso", "deludessimo"], en: "I hope we haven't disappointed our parents.", g: 0 },
        { q: "Sono contento che ieri vi ___ alla festa.", a: "siate divertiti", options: ["foste divertiti", "siate divertiti", "divertiate"], en: "I'm glad you (plural) enjoyed yourselves at the party yesterday.", g: 0 },
        { q: "Suppongo che i tuoi genitori ___ in vacanza la settimana scorsa.", a: "siano andati", options: ["fossero andati", "vadano", "siano andati"], en: "I suppose your parents went on holiday last week.", g: 0 },
        { q: "Dubito che Francesca ___ voglia di uscire stasera.", a: "abbia", options: ["abbia", "abbia avuto", "avesse"], en: "I doubt Francesca will feel like going out tonight.", g: 0 },
        { q: "Davo per scontato che tu ___ il biglietto anche per me.", a: "avessi comprato", options: ["avessi comprato", "compri", "abbia comprato"], en: "I took it for granted that you had bought the ticket for me too.", g: 1 },
        { q: "Temevo che la nonna si ___ male: era caduta in giardino.", a: "fosse fatta", options: ["sia fatta", "facesse", "fosse fatta"], en: "I was afraid Grandma had hurt herself: she had fallen in the garden.", g: 1 },
        { q: "Mi salutava come se non ci ___ mai conosciuti.", a: "fossimo", options: ["saremmo", "fossimo", "siamo"], en: "He greeted me as if we had never met.", g: 1 },
        { q: "Magari ___ il volo un mese prima: adesso costa troppo!", a: "avessimo prenotato", options: ["prenoteremmo", "abbiamo prenotato", "avessimo prenotato"], en: "If only we had booked the flight a month earlier: now it costs too much!", g: 1 },
        { q: "Non sapevo che tuo fratello ___ sposato.", a: "fosse", options: ["sarebbe", "fosse stato", "fosse"], en: "I didn't know your brother was married.", g: 1 },
        { q: "Suppongo che a quest'ora tuo padre ___ ancora in ufficio.", a: "sia", options: ["sia stato", "fosse", "sia"], en: "I suppose your father is still at the office at this time.", g: 2 },
        { q: "Non credo che ieri sera i vicini si ___ del rumore.", a: "siano accorti", options: ["fossero accorti", "siano accorti", "accorgano"], en: "I don't think the neighbours noticed the noise last night.", g: 2 },
        { q: "Pensavamo che il museo ___ aperto anche il lunedì.", a: "fosse", options: ["fosse stato", "sia", "fosse"], en: "We thought the museum was open on Mondays too.", g: 2 },
        { q: "Ero sicura di ___ la camera, invece l'albergo non aveva la mia prenotazione.", a: "aver prenotato", options: ["abbia prenotato", "aver prenotato", "avessi prenotato"], en: "I was sure I had booked the room, but the hotel didn't have my reservation.", g: 2 },
        { q: "Mi fa piacere che il regalo ti ___.", a: "sia piaciuto", options: ["sia piaciuto", "piacesse", "fosse piaciuto"], en: "I'm pleased you liked the present.", g: 2 }
      ],
      roleplay: {
        scenario: "You arrive at a hotel in Florence and discover your booking was registered for the wrong dates. Explain what you thought had been agreed, find out how the mix-up happened and negotiate a solution.",
        role: "A polite but firm hotel receptionist in Florence",
        starter: "Buonasera. Mi dispiace, ma a quanto pare la sua prenotazione era per la settimana scorsa. Pensava che fosse per stasera?"
      },
      culture: "In casual speech many Italians say 'penso che è' or 'credevo che era', but in writing, at work and in exams the subjunctive is still expected, and getting it right is widely read as a sign of education. 'Che figura!' (short for 'che brutta figura') is what you say when you have embarrassed yourself.",
      reading: {
        title: "Quello che credevo dell'Italia",
        text: "Quando sono arrivata a Bologna per il mio anno all'estero, avevo la testa piena di aspettative. Credevo che gli italiani fossero sempre in ritardo, che si cenasse ogni sera con tutta la famiglia e che nessuno parlasse inglese. Davo per scontato, insomma, che i luoghi comuni fossero veri.\n\nMi sono dovuta ricredere quasi subito. Il primo giorno di lezione sono arrivata con dieci minuti di ritardo, convinta che il professore non avesse ancora cominciato: invece l'aula era piena e tutti prendevano appunti in silenzio. Che figura!\n\nAnche con la mia coinquilina, Francesca, c'è stato qualche malinteso. Una sera mi ha detto: «Ci sentiamo dopo». Io ho pensato che volesse uscire con me e l'ho aspettata sveglia fino a mezzanotte. Solo il giorno dopo mi sono resa conto che era semplicemente un modo di salutare. Lei, dal canto suo, temeva che io mi fossi offesa perché non le parlavo; in realtà ero soltanto stanca.\n\nLa sorpresa più grande, però, è stata un'altra. Pensavo che dopo tre anni di studio il mio italiano fosse abbastanza buono; a quanto pare mi illudevo. Capivo i libri, ma non le battute dei miei compagni. All'inizio è stata una delusione, poi ho capito che era normale e ho smesso di aver paura di sbagliare.\n\nOggi, dopo sei mesi, credo di aver imparato una cosa importante: i pregiudizi nascono quando si giudica senza conoscere. Non so se l'Italia sia migliore o peggiore di come la immaginavo. Di sicuro è diversa, e sono contenta che lo sia.",
        questions: [
          { q: "Che cosa pensava l'autrice prima di partire?", options: ["Che i luoghi comuni sugli italiani fossero veri", "Che l'università fosse molto facile", "Che Bologna fosse una città noiosa"], a: 0 },
          { q: "Che cosa è successo il primo giorno di lezione?", options: ["Il professore è arrivato in ritardo", "La lezione era già cominciata", "L'aula era vuota"], a: 1 },
          { q: "Perché ha aspettato Francesca fino a mezzanotte?", options: ["Perché aveva perso le chiavi", "Perché voleva chiarire un litigio", "Perché aveva frainteso un saluto"], a: 2 },
          { q: "Che cosa ha scoperto sul suo italiano?", options: ["Che capiva meglio i compagni dei libri", "Che non era buono come credeva", "Che era migliore di quello dei compagni"], a: 1 },
          { q: "Quanto ritardo aveva l'autrice il primo giorno di lezione?", options: ["Dieci minuti", "Cinque minuti", "Mezz'ora"], a: 0 },
          { q: "Che cosa temeva Francesca?", options: ["Che l'autrice volesse cambiare casa", "Che l'autrice fosse malata", "Che l'autrice si fosse offesa"], a: 2 },
          { q: "Perché in realtà l'autrice non parlava con Francesca?", options: ["Perché era arrabbiata con lei", "Perché aveva troppo da studiare", "Perché era soltanto stanca"], a: 2 },
          { q: "Che cosa ha fatto l'autrice dopo la delusione iniziale?", options: ["Ha cominciato a parlare solo inglese", "Ha smesso di aver paura di sbagliare", "Ha deciso di tornare a casa"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write an email to an Italian friend about a recent misunderstanding: explain what you thought had happened, what had really happened and how it was cleared up.",
        words: [140, 190],
        model: "Cara Giulia,\nscusa se ti scrivo solo adesso, ma devo raccontarti il malinteso di sabato scorso. Avevo appuntamento con Tom, un collega, per andare a una mostra. Credevo che ci fossimo dati appuntamento davanti al museo alle dieci, così sono arrivata puntuale e ho aspettato per quasi un'ora. Lui non rispondeva al telefono e io ero sempre più arrabbiata: pensavo che si fosse dimenticato di me o, peggio, che avesse cambiato programma senza avvisarmi.\n\nAlla fine sono entrata da sola. Solo nel pomeriggio ho scoperto che cosa era successo: Tom mi aveva aspettata alla stessa ora, ma davanti a un altro museo, dall'altra parte della città! A quanto pare, nel messaggio aveva scritto soltanto «al museo» e ognuno dei due aveva dato per scontato che l'altro avesse capito.\n\nPer fortuna abbiamo chiarito subito e ci siamo fatti una bella risata. Mi dispiace solo che lui abbia perso la mostra. La prossima volta gli chiederò l'indirizzo preciso!\n\nUn abbraccio,\nSara"
      },
      speaking: {
        prompt: "Talk for about a minute about a place, a person or an experience that turned out to be different from what you expected.",
        points: ["What you expected, and why", "What it was really like", "How you felt about it", "What you learnt"],
        model: "Vorrei parlare del mio primo lavoro, che è stato molto diverso da come me lo immaginavo. Prima di cominciare, credevo che lavorare in una casa editrice significasse leggere romanzi tutto il giorno. Pensavo anche che i colleghi fossero tutti intellettuali un po' freddi. In realtà passavo gran parte del tempo a rispondere alle mail e a correggere errori di stampa. All'inizio è stata una delusione, perché avevo delle aspettative troppo alte. Con il tempo, però, mi sono reso conto che quel lavoro mi stava insegnando a essere preciso. Anche sui colleghi mi sono dovuto ricredere: erano simpatici e mi hanno aiutato molto. Oggi sono contento che le cose siano andate così. Ho imparato che è meglio non dare niente per scontato prima di aver provato."
      }
    },
    {
      id: "b2-02",
      title: "Se l'avessi saputo",
      subtitle: "Regrets, missed chances and alternative histories",
      goals: [
        "Talk about regrets and what you should have done",
        "Imagine how the past or the present could have been different",
        "Report past promises and predictions (he said he would come)"
      ],
      vocab: [
        ["il rimpianto", "regret (for something not done)", "Non ho rimpianti: rifarei tutto quello che ho fatto.", "I have no regrets: I would do everything I did all over again."],
        ["il rimorso", "remorse", "Provava rimorso per come aveva trattato il fratello.", "He felt remorse for the way he had treated his brother."],
        ["pentirsi", "to regret (doing something)", "Mi sono pentito di non aver studiato all'estero.", "I regretted not having studied abroad."],
        ["rimpiangere", "to look back on with longing", "Rimpiango gli anni dell'università, quando avevo più tempo libero.", "I miss my university years, when I had more free time."],
        ["l'occasione", "opportunity", "Era un'occasione unica e l'ho persa per paura.", "It was a unique opportunity and I missed it out of fear."],
        ["sprecare", "to waste", "Se non avessi sprecato tanto tempo, avrei già finito.", "If I hadn't wasted so much time, I would have finished already."],
        ["lasciarsi sfuggire", "to let slip", "Non lasciarti sfuggire questa offerta: non capiterà più.", "Don't let this offer slip away: it won't come round again."],
        ["col senno di poi", "with hindsight", "Col senno di poi, avrei fatto meglio ad accettare.", "With hindsight, I would have done better to accept."],
        ["la svolta", "turning point", "Quel viaggio è stato una vera svolta nella sua vita.", "That trip was a real turning point in her life."],
        ["rinunciare", "to give up, to turn down", "Ha rinunciato alla borsa di studio per restare vicino ai suoi.", "He turned down the scholarship to stay close to his family."],
        ["il destino", "fate", "Forse era destino che ci incontrassimo proprio lì.", "Perhaps it was fate that we should meet right there."],
        ["la conseguenza", "consequence", "Non avevamo valutato le conseguenze di quella decisione.", "We hadn't weighed up the consequences of that decision."],
        ["prevedere", "to foresee", "Nessuno avrebbe potuto prevedere una crisi del genere.", "Nobody could have foreseen a crisis like that."],
        ["osare", "to dare", "Non ho mai osato dirle quello che provavo.", "I never dared tell her what I felt."],
        ["rimediare", "to make amends, to put right", "Ho sbagliato, ma vorrei rimediare all'errore.", "I got it wrong, but I'd like to put the mistake right."],
        ["tornare indietro", "to go back", "Se potessi tornare indietro, sceglierei un'altra facoltà.", "If I could go back, I would choose a different degree course."],
        ["il bivio", "crossroads", "A trent'anni mi sono trovata davanti a un bivio.", "At thirty I found myself at a crossroads."],
        ["accontentarsi", "to settle for", "Si è accontentato di un lavoro sicuro ma noioso.", "He settled for a secure but boring job."],
        ["andare a monte", "to fall through", "Il progetto è andato a monte per mancanza di fondi.", "The project fell through for lack of funds."],
        ["per un pelo", "by a whisker", "Abbiamo perso l'aereo per un pelo.", "We missed the plane by a whisker."],
        ["esitare", "to hesitate", "Se non avessi esitato, il posto sarebbe stato mio.", "If I hadn't hesitated, the job would have been mine."]
      ],
      grammar: [
        {
          h: "Condizionale passato: avrei fatto, sarei andato",
          body: "Form it with the present conditional of **avere** or **essere** + past participle. It means *would have done* and expresses something that did not happen. With the modal verbs it gives you the three great phrases of regret: **avrei dovuto** (I should have), **avrei potuto** (I could have), **avrei voluto** (I would have liked to), each followed by a plain infinitive: **Avrei dovuto chiamarti**, not 'avrei dovuto averti chiamato'.\n\nJournalists also use it for unconfirmed news: **Il ladro sarebbe entrato dalla finestra** = The burglar allegedly got in through the window.",
          table: [
            ["io", "avrei fatto", "sarei andato/a"],
            ["tu", "avresti fatto", "saresti andato/a"],
            ["lui / lei", "avrebbe fatto", "sarebbe andato/a"],
            ["noi", "avremmo fatto", "saremmo andati/e"],
            ["voi", "avreste fatto", "sareste andati/e"],
            ["loro", "avrebbero fatto", "sarebbero andati/e"]
          ],
          tcols: "sii",
          verb: ["fare", "andare"],
          examples: [
            ["Al posto tuo avrei fatto lo stesso.", "In your place I would have done the same."],
            ["Avresti potuto avvisarmi!", "You could have warned me!"],
            ["Mi sarebbe piaciuto conoscerlo.", "I would have liked to meet him."]
          ]
        },
        {
          h: "If-sentences about what never happened",
          body: "For a condition that can no longer come true, use **se** + congiuntivo trapassato, with the condizionale passato in the main clause. If a past condition has a result *now*, or a permanent condition had a result *then*, mix the types as in the table.\n\nThe big trap for English speakers: after **se** you never use the conditional. 'If I would have known' is **se avessi saputo**, never 'se avrei saputo'. In relaxed speech you will hear the imperfetto in both halves (**Se lo sapevo, venivo**); understand it, but do not write it.",
          table: [
            ["Type", "Se-clause", "Main clause", "Example"],
            ["past condition, past result", "congiuntivo trapassato", "condizionale passato", "Se avessi studiato, avrei passato l'esame."],
            ["past condition, present result", "congiuntivo trapassato", "condizionale presente", "Se avessi studiato medicina, ora sarei medico."],
            ["permanent condition, past result", "congiuntivo imperfetto", "condizionale passato", "Se fossi più coraggioso, le avrei parlato."],
            ["colloquial", "imperfetto", "imperfetto", "Se lo sapevo, venivo."]
          ],
          thead: true,
          tcols: "eiii",
          examples: [
            ["Se me l'avessi chiesto, ti avrei aiutato.", "If you had asked me, I would have helped you."],
            ["Se non fossimo partiti in ritardo, non avremmo perso il traghetto.", "If we hadn't left late, we wouldn't have missed the ferry."],
            ["Se avessi accettato quel lavoro, adesso vivrei a Berlino.", "If I had accepted that job, I would be living in Berlin now."]
          ]
        },
        {
          h: "The future seen from the past",
          body: "When a past verb of saying, thinking or promising introduces something that was *still to come*, English uses 'would + verb' but Italian uses the **condizionale passato**: **Ha detto che sarebbe venuto** = He said he would come. It makes no difference whether he came or not.\n\nSaying 'ha detto che verrebbe' is one of the most persistent English-speaker errors. The same rule applies after **pensavo che**, **speravo che**, **ero sicuro che**, **non immaginavo che**.",
          table: [
            ["Dice che verrà.", "He says he will come."],
            ["Ha detto che sarebbe venuto.", "He said he would come."],
            ["Penso che ce la farà.", "I think she will make it."],
            ["Pensavo che ce l'avrebbe fatta.", "I thought she would make it."]
          ],
          tcols: "ie",
          examples: [
            ["Mi aveva promesso che sarebbe tornata presto.", "She had promised me she would be back soon."],
            ["Sapevo che prima o poi avresti capito.", "I knew that sooner or later you would understand."],
            ["Non immaginavo che sarebbe stato così difficile.", "I didn't imagine it would be so hard."]
          ]
        }
      ],
      phrases: [
        ["Se l'avessi saputo, sarei venuto prima.", "If I had known, I would have come earlier."],
        ["Avrei dovuto ascoltare i tuoi consigli.", "I should have listened to your advice."],
        ["Al posto tuo avrei fatto lo stesso.", "In your place I would have done the same."],
        ["Mi aveva promesso che sarebbe tornata presto.", "She had promised me she would be back soon."],
        ["Se avessi accettato, ora vivrei a Berlino.", "If I had accepted, I would be living in Berlin now."],
        ["Col senno di poi, avrei scelto diversamente.", "With hindsight, I would have chosen differently."],
        ["Non avrei mai immaginato una cosa simile.", "I would never have imagined such a thing."],
        ["Sarebbe stato meglio dirglielo subito.", "It would have been better to tell him straight away."],
        ["Pensavo che avresti chiamato tu.", "I thought you would call."],
        ["Se non fosse piovuto, saremmo andati al mare.", "If it hadn't rained, we would have gone to the seaside."],
        ["Si è lasciato sfuggire un'occasione unica.", "He let a unique opportunity slip."],
        ["Purtroppo non si può tornare indietro.", "Unfortunately it is not possible to go back."],
        ["Ha detto che avrebbe rimediato al suo errore.", "He said he would make amends for his mistake."],
        ["Non avrei mai dovuto esitare così tanto.", "I should never have hesitated so much."],
        ["Ci siamo accontentati di una casa piccola.", "We settled for a small house."],
        ["Se avessi osato, la mia vita sarebbe diversa.", "If I had dared, my life would be different."]
      ],
      dialogue: {
        title: "Rimpianti e rimorsi",
        setting: "Chiara and Paolo, old university friends, meet at a class reunion after many years and talk about the roads not taken.",
        lines: [
          ["Chiara", "Paolo! Quanti anni sono passati? Non pensavo che saresti venuto alla rimpatriata.", "Paolo! How many years has it been? I didn't think you would come to the reunion."],
          ["Paolo", "Nemmeno io, sinceramente. Avevo detto a mia moglie che sarei rimasto a casa, poi ho cambiato idea.", "Neither did I, honestly. I had told my wife I would stay at home, then I changed my mind."],
          ["Chiara", "Hai fatto bene. Senti, ma è vero che avevi vinto una borsa di studio per Boston?", "You did the right thing. Listen, is it true that you had won a scholarship to Boston?"],
          ["Paolo", "Verissimo. Se l'avessi accettata, oggi probabilmente farei il ricercatore negli Stati Uniti.", "Absolutely true. If I had accepted it, today I would probably be a researcher in the United States."],
          ["Chiara", "E perché hai rinunciato? Era un'occasione d'oro.", "And why did you turn it down? It was a golden opportunity."],
          ["Paolo", "Mio padre stava male e non ho avuto il coraggio di partire. Col senno di poi, forse avrei dovuto provarci lo stesso.", "My father was ill and I didn't have the heart to leave. With hindsight, perhaps I should have tried anyway."],
          ["Chiara", "Non dire così. Se fossi partito, non avresti conosciuto Silvia e adesso non avresti i tuoi figli.", "Don't say that. If you had left, you wouldn't have met Silvia and you wouldn't have your children now."],
          ["Paolo", "Hai ragione. E tu? Eravamo tutti convinti che saresti diventata una grande giornalista.", "You're right. And you? We were all convinced you would become a great journalist."],
          ["Chiara", "Ci ho provato, ma il giornale ha chiuso dopo due anni. Se avessi saputo come sarebbe andata, avrei studiato informatica!", "I tried, but the paper closed after two years. If I had known how it would turn out, I would have studied computer science!"],
          ["Paolo", "Però adesso hai una libreria tutta tua, no? Non mi sembra che ti sia andata male.", "But now you have a bookshop of your own, don't you? It doesn't look to me as if things went badly for you."],
          ["Chiara", "No, anzi. Diciamo che ho qualche rimpianto, ma nessun rimorso.", "No, quite the opposite. Let's say I have a few regrets, but no remorse."],
          ["Paolo", "Bella questa. Me la segno.", "Nice one. I'll make a note of that."]
        ],
        questions: [
          { q: "Why didn't Paolo go to Boston?", options: ["He didn't win the scholarship", "His wife didn't want to move", "His father was ill"], a: 2 },
          { q: "What does Chiara do now?", options: ["She runs her own bookshop", "She is a journalist", "She works in IT"], a: 0 },
          { q: "What had Paolo told his wife about the reunion?", options: ["That he would bring her along", "That he would stay at home", "That he would be back late"], a: 1 },
          { q: "How does Chiara sum up her feelings about her past?", options: ["Some regrets but no remorse", "Some remorse but no regrets", "Neither regrets nor remorse"], a: 0 },
          { q: "How long after Chiara started working there did the newspaper close?", options: ["Ten years", "Two years", "Six months"], a: 1 },
          { q: "Looking back, what does Paolo think about the Boston scholarship?", options: ["Perhaps he should have tried anyway", "He has applied for it again", "He would turn it down again without a doubt"], a: 0 }
        ]
      },
      drills: [
        { q: "Se ___ prima, non avremmo perso il treno.", a: "fossimo usciti", options: ["saremmo usciti", "fossimo usciti", "siamo usciti"], en: "If we had left earlier, we wouldn't have missed the train.", g: 1 },
        { q: "Se mi avessi avvertito, ti ___ volentieri.", a: "avrei aiutato", options: ["avessi aiutato", "aiuterò", "avrei aiutato"], en: "If you had let me know, I would gladly have helped you.", g: 1 },
        { q: "Ha promesso che ___ entro le otto, ma non si è visto.", a: "sarebbe arrivato", options: ["arriverebbe", "sarebbe arrivato", "fosse arrivato"], en: "He promised he would arrive by eight, but he never showed up.", g: 2 },
        { q: "Se avessi studiato il tedesco da giovane, adesso lo ___ benissimo.", a: "parlerei", options: ["parlerei", "avessi parlato", "parlassi"], en: "If I had studied German when I was young, I would speak it very well now.", g: 1 },
        { q: "___ dirmelo prima: adesso è troppo tardi.", a: "Avresti dovuto", options: ["Avessi dovuto", "Dovrai", "Avresti dovuto"], en: "You should have told me earlier: now it's too late.", g: 0 },
        { q: "Se non ___ così testardo, ieri avrebbe chiesto scusa.", a: "fosse", options: ["sarebbe", "fosse", "è"], en: "If he weren't so stubborn, he would have apologised yesterday.", g: 1 },
        { q: "Eravamo sicuri che la squadra ___ la partita.", a: "avrebbe vinto", options: ["vincerebbe", "abbia vinto", "avrebbe vinto"], en: "We were sure the team would win the match.", g: 2 },
        { q: "Secondo i giornali, il ministro ___ le dimissioni ieri sera.", a: "avrebbe dato", options: ["avesse dato", "avrebbe dato", "darebbe"], en: "According to the papers, the minister reportedly resigned last night.", g: 0 },
        { q: "Se tu non ___ quella mail, non sarebbe successo niente.", a: "avessi mandato", options: ["avresti mandato", "avessi mandato", "mandi"], en: "If you hadn't sent that email, nothing would have happened.", g: 1 },
        { q: "Mi ___ venire al concerto, ma avevo la febbre.", a: "sarebbe piaciuto", options: ["piacerebbe", "fosse piaciuto", "sarebbe piaciuto"], en: "I would have liked to come to the concert, but I had a temperature.", g: 0 },
        { q: "Non immaginavo che il trasloco ___ così tanto.", a: "sarebbe costato", options: ["sarebbe costato", "costerebbe", "costerà"], en: "I didn't imagine the move would cost so much.", g: 2 },
        { q: "Se ieri sera fossi andato a letto presto, oggi non ___ così stanco.", a: "saresti", options: ["fossi", "sarai", "saresti"], en: "If you had gone to bed early last night, you wouldn't be so tired today.", g: 1 },
        { q: "Se ___ più attenzione, non avresti sbagliato strada.", a: "avessi fatto", options: ["avresti fatto", "avessi fatto", "abbia fatto"], en: "If you had paid more attention, you wouldn't have taken the wrong road.", g: 1 },
        { q: "Al tuo posto io non ___ quella proposta.", a: "avrei accettato", options: ["avessi accettato", "accetterò", "avrei accettato"], en: "In your place I wouldn't have accepted that proposal.", g: 0 },
        { q: "Ci avevano assicurato che i lavori ___ entro maggio.", a: "sarebbero finiti", options: ["finirebbero", "sarebbero finiti", "fossero finiti"], en: "They had assured us that the works would be finished by May.", g: 2 },
        { q: "Se i miei nonni non fossero emigrati, io ___ in Sicilia.", a: "sarei nato", options: ["sarei nato", "fossi nato", "nascerò"], en: "If my grandparents hadn't emigrated, I would have been born in Sicily.", g: 1 },
        { q: "___ potuto avvisarmi che arrivavi tardi!", a: "Avresti", options: ["Avessi", "Avresti", "Avrai"], en: "You could have warned me you were arriving late!", g: 0 },
        { q: "Se non ci ___ il traffico, saremmo arrivati in orario.", a: "fosse stato", options: ["sarebbe stato", "è stato", "fosse stato"], en: "If there hadn't been the traffic, we would have arrived on time.", g: 1 },
        { q: "Non credevo che ___ il coraggio di licenziarsi.", a: "avrebbe avuto", options: ["avrebbe avuto", "avrà", "abbia"], en: "I didn't think he would have the courage to resign.", g: 2 },
        { q: "Se mi piacesse il calcio, ieri ___ la partita con voi.", a: "avrei guardato", options: ["guardassi", "avessi guardato", "avrei guardato"], en: "If I liked football, I would have watched the match with you yesterday.", g: 1 },
        { q: "Avrei voluto ___ di più quando ero giovane.", a: "viaggiare", options: ["viaggiando", "viaggiare", "viaggiato"], en: "I would have liked to travel more when I was young.", g: 0 },
        { q: "Ieri sera ___ volentieri al cinema con voi, ma dovevo lavorare.", a: "sarei venuto", options: ["sarei venuto", "verrei", "avrei venuto"], en: "Last night I would gladly have come to the cinema with you (plural), but I had to work.", g: 0 },
        { q: "I miei genitori ___ per le vacanze già a luglio, ma il volo è stato cancellato.", a: "sarebbero partiti", options: ["partirebbero", "avrebbero partito", "sarebbero partiti"], en: "My parents would have left on holiday as early as July, but the flight was cancelled.", g: 0 },
        { q: "Senza il tuo aiuto, l'anno scorso mio fratello non ___ la tesi in tempo.", a: "avrebbe finito", options: ["finirebbe", "avrebbe finito", "sarebbe finito"], en: "Without your help, last year my brother would not have finished his thesis in time.", g: 0 },
        { q: "Adesso sono stanchissima: ___ volentieri al mare per una settimana.", a: "andrei", options: ["andrei", "andassi", "sarei andata"], en: "I'm exhausted now: I would gladly go to the seaside for a week.", g: 0 },
        { q: "Senza lo sciopero, ___ a Roma già ieri sera.", a: "saremmo arrivati", options: ["avremmo arrivato", "saremmo arrivati", "saremo arrivati"], en: "Without the strike, we would already have arrived in Rome last night.", g: 0 },
        { q: "Ragazzi, ___ chiamarmi: vi ho aspettato fino alle undici!", a: "avreste dovuto", options: ["aveste dovuto", "avreste dovuto", "dovreste"], en: "Guys, you (plural) should have called me: I waited for you until eleven!", g: 0 },
        { q: "Se ___ i biglietti una settimana prima, avremmo risparmiato cinquanta euro.", a: "avessimo comprato", options: ["avessimo comprato", "avremmo comprato", "abbiamo comprato"], en: "If we had bought the tickets a week earlier, we would have saved fifty euros.", g: 1 },
        { q: "Se non avessi rinunciato a quel contratto, oggi ___ un lavoro sicuro.", a: "avrei", options: ["avrei", "avessi", "avrò"], en: "If I hadn't turned down that contract, I would have a secure job today.", g: 1 },
        { q: "Il governo aveva detto che la legge ___ entro dicembre.", a: "sarebbe stata approvata", options: ["sarebbe approvata", "sarebbe stata approvata", "fosse stata approvata"], en: "The government had said that the law would be approved by December.", g: 2 },
        { q: "Le previsioni del tempo dicono che domani ___ tutto il giorno.", a: "pioverà", options: ["piovesse", "sarebbe piovuto", "pioverà"], en: "The weather forecast says it will rain all day tomorrow.", g: 2 },
        { q: "Te l'avevo detto che ti ___ di aver lasciato quel lavoro.", a: "saresti pentito", options: ["saresti pentito", "pentiresti", "fossi pentito"], en: "I had told you that you would regret leaving that job.", g: 2 },
        { q: "Allora non sapevo che quell'incontro ___ tutto.", a: "avrebbe cambiato", options: ["avrebbe cambiato", "cambierebbe", "abbia cambiato"], en: "At the time I didn't know that that meeting would change everything.", g: 2 },
        { q: "Mia sorella scrive che ___ da noi il mese prossimo.", a: "verrà", options: ["verrà", "venisse", "sarebbe venuta"], en: "My sister writes that she will come to our place next month.", g: 2 },
        { q: "Gli avevamo detto che ___ a prenderlo alla stazione.", a: "saremmo andati", options: ["fossimo andati", "andremmo", "saremmo andati"], en: "We had told him that we would go and pick him up at the station.", g: 2 },
        { q: "I medici non pensavano che il nonno ___, invece adesso sta benissimo.", a: "ce l'avrebbe fatta", options: ["ce l'avrebbe fatta", "ce la farà", "ce la farebbe"], en: "The doctors didn't think grandpa would make it, but now he is very well.", g: 2 }
      ],
      roleplay: {
        scenario: "Over coffee, an old friend asks about a big opportunity you turned down years ago. Explain what happened, say what you should have done differently and imagine what your life would be like now.",
        role: "An old friend you haven't seen for ten years, curious and a little nostalgic",
        starter: "Allora, raccontami: è vero che anni fa avevi ricevuto un'offerta di lavoro all'estero e hai detto di no? Che cosa è successo?"
      },
      culture: "The proverb 'Del senno di poi son piene le fosse' (roughly: the graves are full of hindsight) is the standard Italian reply to anyone who says what they should have done. In the news, a conditional such as 'avrebbe rubato' signals an unverified claim, much like English 'allegedly'.",
      reading: {
        title: "La scelta di quarant'anni fa",
        text: "Cara redazione,\n\nho sessantadue anni e scrivo alla vostra rubrica perché da qualche tempo penso spesso a una scelta fatta quarant'anni fa.\n\nNel 1985 avevo appena finito il conservatorio e mi avevano offerto un posto in un'orchestra di Vienna. Era l'occasione che aspettavo da sempre. Avevo già comprato il biglietto del treno quando mio padre mi ha chiesto di restare ancora un anno per aiutarlo in negozio: mi ha detto che poi sarei stata libera di partire. Io ho accettato, convinta che Vienna mi avrebbe aspettata. Naturalmente non è stato così: il posto è andato a un'altra violinista e l'anno è diventato una vita intera.\n\nCol senno di poi, so che avrei dovuto avere più coraggio. Se fossi partita, forse oggi suonerei nei teatri di mezza Europa. O forse no: magari non avrei avuto successo e sarei tornata dopo sei mesi. Non lo saprò mai, ed è proprio questo che mi pesa.\n\nEppure, quando guardo la mia vita, non riesco a pentirmi fino in fondo. Se avessi lasciato l'Italia, non avrei conosciuto mio marito, non avrei avuto i miei figli e non avrei insegnato musica a centinaia di bambini. Alcuni di loro oggi sono musicisti di professione: uno suona proprio a Vienna, e l'anno scorso mi ha invitata a un suo concerto.\n\nSeduta in platea, ho capito una cosa. Per anni ho pensato di aver sprecato la mia occasione; invece l'avevo soltanto trasformata. Ai giovani che si trovano davanti a un bivio vorrei dire: scegliete pure con il cuore, ma poi non passate la vita a guardare indietro.\n\nLucia, Cremona",
        questions: [
          { q: "Perché Lucia non è partita per Vienna?", options: ["Perché non aveva i soldi per il viaggio", "Perché il padre le ha chiesto di restare", "Perché l'orchestra ha ritirato l'offerta"], a: 1 },
          { q: "Che cosa pensa oggi di quella scelta?", options: ["Che avrebbe dovuto essere più coraggiosa", "Che il padre aveva ragione", "Che Vienna non le sarebbe piaciuta"], a: 0 },
          { q: "Che cosa non sarebbe successo se fosse partita?", options: ["Non avrebbe imparato a suonare il violino", "Non avrebbe lavorato in negozio", "Non avrebbe avuto la sua famiglia"], a: 2 },
          { q: "Che cosa ha capito durante il concerto a Vienna?", options: ["Che vuole ricominciare a suonare", "Che la sua occasione non era andata sprecata", "Che il suo ex allievo non è bravo"], a: 1 },
          { q: "Quanti anni ha Lucia?", options: ["Settantadue anni", "Sessantadue anni", "Cinquantadue anni"], a: 1 },
          { q: "Che cosa aveva già fatto Lucia quando il padre le ha chiesto di restare?", options: ["Aveva già comprato il biglietto del treno", "Aveva già trovato casa a Vienna", "Aveva già firmato il contratto con l'orchestra"], a: 0 },
          { q: "A chi è andato il posto nell'orchestra di Vienna?", options: ["A una sua allieva", "A un'altra violinista", "A un violinista viennese"], a: 1 },
          { q: "Che lavoro ha fatto Lucia in Italia?", options: ["Ha insegnato musica ai bambini", "Ha suonato in un'orchestra", "Ha diretto un conservatorio"], a: 0 }
        ]
      },
      writing: {
        prompt: "Write a post for an online forum under the title 'Se potessi tornare indietro': describe a decision you regret or a chance you missed, say what you should have done and imagine how your life would be different now.",
        words: [140, 190],
        model: "Se potessi tornare indietro\n\nA diciotto anni dovevo scegliere l'università e, invece di seguire la mia passione per l'architettura, mi sono iscritto a economia. I miei genitori dicevano che avrei trovato lavoro più facilmente, e io non ho osato contraddirli. Ero sicuro che con il tempo la materia mi sarebbe piaciuta; purtroppo non è andata così.\n\nCol senno di poi, avrei dovuto parlare con loro e spiegare che cosa volevo davvero. Se avessi insistito, probabilmente mi avrebbero capito. Avrei anche potuto chiedere consiglio a qualcuno che faceva già quel mestiere, invece di decidere da solo in pochi giorni.\n\nSe avessi studiato architettura, oggi forse progetterei case e non passerei le giornate davanti a tabelle e numeri. Magari guadagnerei meno, ma sarei più soddisfatto.\n\nNon voglio però vivere di rimpianti. L'anno scorso mi sono iscritto a un corso serale di disegno e ho scoperto che non è mai troppo tardi per rimediare, almeno in parte. A chi si trova oggi davanti a un bivio dico soltanto: non lasciate che siano gli altri a scegliere per voi."
      },
      speaking: {
        prompt: "Talk for about a minute about an important decision in your life and imagine what would have happened if you had chosen differently.",
        points: ["The decision and the circumstances", "Why you chose as you did", "What would be different now", "Whether you have any regrets"],
        model: "Una delle decisioni più importanti della mia vita è stata trasferirmi in un'altra città a venticinque anni. Avevo ricevuto un'offerta di lavoro interessante, ma accettarla significava lasciare la famiglia e gli amici. Ho esitato a lungo, perché temevo che mi sarei sentito solo. Alla fine sono partito, e oggi so che è stata una svolta. Se fossi rimasto, probabilmente avrei continuato a fare un lavoro che non mi piaceva. Non avrei conosciuto mia moglie e non avrei imparato a essere indipendente. Certo, avrei passato più tempo con i miei genitori, e questo è l'unico rimpianto che ho. Se potessi tornare indietro, li chiamerei più spesso. Tutto sommato, però, rifarei la stessa scelta."
      }
    },
    {
      id: "b2-03",
      title: "C'era una volta",
      subtitle: "History, biographies, fairy tales and literature",
      goals: [
        "Recognise the passato remoto in novels, fairy tales and history texts",
        "Understand a short biography of a historical figure",
        "Tell a simple story combining events and background"
      ],
      vocab: [
        ["il regno", "kingdom", "Il regno fu diviso tra i tre figli del re.", "The kingdom was divided among the king's three sons."],
        ["il sovrano", "sovereign, ruler", "Il sovrano concesse la libertà ai prigionieri.", "The sovereign granted the prisoners their freedom."],
        ["l'impero", "empire", "L'Impero romano d'Occidente cadde nel 476 dopo Cristo.", "The Western Roman Empire fell in 476 AD."],
        ["l'epoca", "era, period", "All'epoca pochi sapevano leggere e scrivere.", "At the time few people could read and write."],
        ["il Medioevo", "the Middle Ages", "Nel Medioevo Bologna ospitava già studenti da tutta Europa.", "In the Middle Ages Bologna was already hosting students from all over Europe."],
        ["il Rinascimento", "the Renaissance", "Firenze fu la culla del Rinascimento.", "Florence was the cradle of the Renaissance."],
        ["la fiaba", "fairy tale", "Da bambina adoravo le fiabe che mi raccontava la nonna.", "As a little girl I loved the fairy tales my grandmother used to tell me."],
        ["la strega", "witch", "La strega trasformò il principe in un ranocchio.", "The witch turned the prince into a frog."],
        ["l'incantesimo", "spell", "Solo un bacio poteva rompere l'incantesimo.", "Only a kiss could break the spell."],
        ["il capolavoro", "masterpiece", "La Divina Commedia è considerata il capolavoro di Dante.", "The Divine Comedy is considered Dante's masterpiece."],
        ["il mecenate", "patron of the arts", "Lorenzo de' Medici fu un grande mecenate.", "Lorenzo de' Medici was a great patron of the arts."],
        ["la battaglia", "battle", "I due eserciti si affrontarono in una battaglia decisiva.", "The two armies faced each other in a decisive battle."],
        ["sconfiggere", "to defeat", "Annibale sconfisse i Romani a Canne.", "Hannibal defeated the Romans at Cannae."],
        ["conquistare", "to conquer", "Cesare conquistò la Gallia in pochi anni.", "Caesar conquered Gaul in a few years."],
        ["fondare", "to found", "Secondo la tradizione, Romolo fondò Roma nel 753 avanti Cristo.", "According to tradition, Romulus founded Rome in 753 BC."],
        ["regnare", "to reign", "Vittorio Emanuele II regnò sull'Italia unita fino al 1878.", "Victor Emmanuel II reigned over united Italy until 1878."],
        ["l'unificazione", "unification", "L'unificazione del Paese avvenne nel 1861.", "The unification of the country took place in 1861."],
        ["l'esilio", "exile", "Dante morì in esilio a Ravenna nel 1321.", "Dante died in exile in Ravenna in 1321."],
        ["tramandare", "to hand down", "Queste storie sono state tramandate di generazione in generazione.", "These stories have been handed down from generation to generation."],
        ["la leggenda", "legend", "Una leggenda narra che nel lago viva un drago.", "A legend has it that a dragon lives in the lake."],
        ["l'erede", "heir", "Il re morì senza lasciare eredi.", "The king died without leaving any heirs."],
        ["risalire a", "to date back to", "Il castello risale al dodicesimo secolo.", "The castle dates back to the twelfth century."]
      ],
      grammar: [
        {
          h: "Passato remoto: regular forms",
          body: "The **passato remoto** is a one-word past tense for completed events felt to be cut off from the present. It is the tense of history books, biographies, fairy tales and novels, so you will meet it constantly in reading, above all in the third person (**parlò**, **parlarono**).\n\nYour goal at this level is *recognition*. In conversation the passato prossimo is always a safe choice, and talking about last weekend in the passato remoto would sound bookish in most of Italy. Note that many -ere verbs have two sets of forms, and that the **noi** form has a double **m** (**parlammo**), unlike the present (**parliamo**).",
          table: [
            ["", "parlare", "credere", "dormire"],
            ["io", "parlai", "credei / credetti", "dormii"],
            ["tu", "parlasti", "credesti", "dormisti"],
            ["lui / lei", "parlò", "credé / credette", "dormì"],
            ["noi", "parlammo", "credemmo", "dormimmo"],
            ["voi", "parlaste", "credeste", "dormiste"],
            ["loro", "parlarono", "crederono / credettero", "dormirono"]
          ],
          tcols: ["iiii", "siii", "siii", "siii", "siii", "siii", "siii"],
          verb: ["parlare", "credere", "dormire"],
          examples: [
            ["Garibaldi partì da Quarto con mille volontari.", "Garibaldi set out from Quarto with a thousand volunteers."],
            ["I Medici governarono Firenze per quasi tre secoli.", "The Medici ruled Florence for almost three centuries."],
            ["Il principe bussò tre volte, ma nessuno aprì.", "The prince knocked three times, but nobody opened."]
          ]
        },
        {
          h: "The key irregular verbs",
          body: "Most irregular verbs follow a 1-3-3 pattern: only **io**, **lui/lei** and **loro** are irregular and share a special stem (**ebbi**, **ebbe**, **ebbero**), while **tu**, **noi**, **voi** are regular (**avesti**, **avemmo**, **aveste**). So learning the **io** form gives you the other two: -i, -e, -ero. **Essere** is irregular throughout: **fui, fosti, fu, fummo, foste, furono**.\n\nSeveral forms look nothing like their infinitive, which is why learners fail to recognise them: **fu** is from *essere* (not *fare*), **ebbe** from *avere*, **vide** from *vedere*, **visse** from *vivere*, **venne** from *venire*.",
          table: [
            ["infinitive", "io", "lui / lei", "loro"],
            ["essere", "fui", "fu", "furono"],
            ["avere", "ebbi", "ebbe", "ebbero"],
            ["fare", "feci", "fece", "fecero"],
            ["dire", "dissi", "disse", "dissero"],
            ["venire", "venni", "venne", "vennero"],
            ["vedere", "vidi", "vide", "videro"],
            ["nascere", "nacqui", "nacque", "nacquero"],
            ["scrivere", "scrissi", "scrisse", "scrissero"],
            ["prendere", "presi", "prese", "presero"],
            ["mettere", "misi", "mise", "misero"],
            ["sapere", "seppi", "seppe", "seppero"],
            ["volere", "volli", "volle", "vollero"],
            ["dare", "diedi", "diede", "diedero"],
            ["conoscere", "conobbi", "conobbe", "conobbero"],
            ["vivere", "vissi", "visse", "vissero"],
            ["chiedere", "chiesi", "chiese", "chiesero"],
            ["rispondere", "risposi", "rispose", "risposero"],
            ["rimanere", "rimasi", "rimase", "rimasero"]
          ],
          thead: true,
          tcols: ["eiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii", "iiii"],
          examples: [
            ["Leonardo nacque a Vinci nel 1452 e visse a lungo a Milano.", "Leonardo was born in Vinci in 1452 and lived in Milan for a long time."],
            ["Il re chiese chi fosse lo straniero, ma nessuno rispose.", "The king asked who the stranger was, but nobody answered."],
            ["Quando videro il mare, non dissero una parola.", "When they saw the sea, they didn't say a word."]
          ]
        },
        {
          h: "Passato remoto, imperfetto and trapassato together",
          body: "In narrative the passato remoto simply takes the place of the passato prossimo; the other tenses keep their usual jobs. The **imperfetto** paints the background, describes and gives habits; the **trapassato prossimo** steps further back in time. That is why fairy tales open with **C'era una volta** (background) and then move into the passato remoto when things start happening.\n\nIn literary texts you may also see the **trapassato remoto** (**ebbe finito**, **fu partito**) after **dopo che**, **appena** or **quando**. Just recognise it as 'had done'.",
          table: [
            ["Tense", "Job in a story", "Example"],
            ["passato remoto", "the events, one after another", "Aprì la porta ed entrò."],
            ["imperfetto", "background, description, habit", "Fuori pioveva e la casa era buia."],
            ["trapassato prossimo", "what had happened before", "Qualcuno aveva spento tutte le luci."],
            ["trapassato remoto", "literary: as soon as he had...", "Appena ebbe letto la lettera, partì."]
          ],
          thead: true,
          tcols: "iei",
          examples: [
            ["C'era una volta un re che aveva tre figlie.", "Once upon a time there was a king who had three daughters."],
            ["Mentre il lupo dormiva, la bambina aprì la porta e scappò.", "While the wolf was sleeping, the little girl opened the door and ran away."],
            ["Quando Garibaldi sbarcò in Sicilia, aveva già combattuto in Sud America.", "When Garibaldi landed in Sicily, he had already fought in South America."]
          ]
        }
      ],
      phrases: [
        ["C'era una volta un re molto ricco.", "Once upon a time there was a very rich king."],
        ["Dante nacque a Firenze nel 1265.", "Dante was born in Florence in 1265."],
        ["Leonardo visse a lungo alla corte di Milano.", "Leonardo lived for a long time at the court of Milan."],
        ["Il principe vide la torre e si fermò.", "The prince saw the tower and stopped."],
        ["La regina disse che non aveva paura.", "The queen said she was not afraid."],
        ["Garibaldi partì con mille volontari.", "Garibaldi set out with a thousand volunteers."],
        ["E vissero tutti felici e contenti.", "And they all lived happily ever after."],
        ["Scrisse il suo capolavoro in esilio.", "He wrote his masterpiece in exile."],
        ["Quando arrivarono, la città era già caduta.", "When they arrived, the city had already fallen."],
        ["Nessuno seppe mai la verità.", "Nobody ever found out the truth."],
        ["La strega viveva sola in mezzo al bosco.", "The witch lived alone in the middle of the forest."],
        ["Il ponte fu costruito dai Romani.", "The bridge was built by the Romans."],
        ["Questa leggenda risale al Medioevo.", "This legend dates back to the Middle Ages."],
        ["All'improvviso qualcuno bussò alla porta.", "Suddenly someone knocked at the door."],
        ["L'esercito fu sconfitto dopo una lunga battaglia.", "The army was defeated after a long battle."],
        ["Da piccolo leggevo una fiaba ogni sera.", "As a child I used to read a fairy tale every evening."]
      ],
      dialogue: {
        title: "Sulle tracce di Dante",
        setting: "In Florence, a local guide tells a visitor about Dante's life outside the poet's house-museum.",
        lines: [
          ["Guida", "Eccoci davanti alla casa di Dante. Il poeta nacque proprio in questo quartiere, nel 1265.", "Here we are in front of Dante's house. The poet was born in this very neighbourhood, in 1265."],
          ["Sara", "E qui conobbe Beatrice, giusto? L'ho letto da qualche parte.", "And this is where he met Beatrice, isn't it? I read that somewhere."],
          ["Guida", "Esatto. La vide per la prima volta a nove anni e ne rimase folgorato, anche se si parlarono pochissimo.", "Exactly. He first saw her at the age of nine and was thunderstruck, even though they hardly ever spoke."],
          ["Sara", "Ma poi lei sposò un altro, se non sbaglio.", "But then she married someone else, if I'm not mistaken."],
          ["Guida", "Sì, e morì giovanissima, a ventiquattro anni. Dante le dedicò la Vita nuova e, più tardi, ne fece la sua guida in Paradiso.", "Yes, and she died very young, at twenty-four. Dante dedicated the Vita nuova to her and later made her his guide in Paradise."],
          ["Sara", "E come mai finì in esilio? Non aveva una carica importante in città?", "And how did he end up in exile? Didn't he hold an important office in the city?"],
          ["Guida", "Proprio per questo. Mentre si trovava a Roma come ambasciatore, i suoi avversari presero il potere e lo condannarono.", "Precisely because of that. While he was in Rome as an ambassador, his opponents seized power and sentenced him."],
          ["Sara", "Quindi non tornò mai più a Firenze?", "So he never came back to Florence?"],
          ["Guida", "Mai più. Visse tra Verona e Ravenna, dove scrisse gran parte della Commedia e dove morì nel 1321.", "Never again. He lived between Verona and Ravenna, where he wrote much of the Comedy and where he died in 1321."],
          ["Sara", "Che storia triste. E Firenze non ha mai chiesto indietro le sue spoglie?", "What a sad story. And has Florence never asked for his remains back?"],
          ["Guida", "Più volte, ma Ravenna rispose sempre di no. La tomba che vedrà in Santa Croce, infatti, è vuota.", "Several times, but Ravenna always said no. In fact, the tomb you will see in Santa Croce is empty."],
          ["Sara", "Incredibile. Non l'avrei mai detto!", "Incredible. I would never have guessed!"]
        ],
        questions: [
          { q: "Where was Dante when his opponents seized power?", options: ["In Verona", "In Rome", "In Ravenna"], a: 1 },
          { q: "Where did Dante die?", options: ["In Florence", "In Rome", "In Ravenna"], a: 2 },
          { q: "What is unusual about Dante's tomb in Santa Croce?", options: ["It is empty", "It has no name on it", "It was built before he died"], a: 0 },
          { q: "How old was Dante when he first saw Beatrice?", options: ["Twenty-four", "Twelve", "Nine"], a: 2 },
          { q: "How much did Dante and Beatrice talk to each other?", options: ["Very little", "Only by letter", "Every day"], a: 0 },
          { q: "How does Sara know that Dante met Beatrice here?", options: ["She read it somewhere", "She saw it in a film", "The guide told her earlier"], a: 0 }
        ]
      },
      drills: [
        { q: "Michelangelo ___ a Caprese nel 1475.", a: "nacque", options: ["nasceva", "nacque", "nacquero"], en: "Michelangelo was born in Caprese in 1475.", g: 1 },
        { q: "Nel 1492 Colombo ___ da Palos con tre navi.", a: "partì", options: ["partì", "partii", "partirono"], en: "In 1492 Columbus set sail from Palos with three ships.", g: 0 },
        { q: "I Romani ___ strade in tutta Europa.", a: "costruirono", options: ["costruì", "costruiste", "costruirono"], en: "The Romans built roads all over Europe.", g: 0 },
        { q: "La principessa ___ la mela e cadde in un sonno profondo.", a: "prese", options: ["presi", "prese", "presero"], en: "The princess took the apple and fell into a deep sleep.", g: 1 },
        { q: "Quando il re ___ la notizia, convocò subito i ministri.", a: "seppe", options: ["seppi", "seppero", "seppe"], en: "When the king learnt the news, he summoned his ministers at once.", g: 1 },
        { q: "Manzoni ___ I promessi sposi nella prima metà dell'Ottocento.", a: "scrisse", options: ["scrissero", "scrisse", "scrissi"], en: "Manzoni wrote The Betrothed in the first half of the nineteenth century.", g: 1 },
        { q: "C'___ una volta una bambina che viveva ai margini del bosco.", a: "era", options: ["fu", "era", "ebbe"], en: "Once upon a time there was a little girl who lived on the edge of the wood.", g: 2 },
        { q: "Mentre i soldati ___, il nemico attaccò l'accampamento.", a: "dormivano", options: ["dormirono", "avevano dormito", "dormivano"], en: "While the soldiers were sleeping, the enemy attacked the camp.", g: 2 },
        { q: "Il pittore tornò nella città che ___ vent'anni prima.", a: "aveva lasciato", options: ["lascia", "aveva lasciato", "lasciava"], en: "The painter returned to the city he had left twenty years earlier.", g: 2 },
        { q: "Garibaldi e i suoi uomini ___ in Sicilia nel maggio del 1860.", a: "sbarcarono", options: ["sbarcò", "sbarcarono", "sbarcammo"], en: "Garibaldi and his men landed in Sicily in May 1860.", g: 0 },
        { q: "Il lupo ___ alla bambina dove stesse andando.", a: "chiese", options: ["chiese", "chiesi", "chiesero"], en: "The wolf asked the little girl where she was going.", g: 1 },
        { q: "I due fratelli ___ un lungo viaggio e non tornarono più.", a: "fecero", options: ["fece", "feci", "fecero"], en: "The two brothers went on a long journey and never came back.", g: 1 },
        { q: "Dante e Beatrice si ___ a Firenze quando erano bambini.", a: "conobbero", options: ["conobbe", "conobbero", "conobbi"], en: "Dante and Beatrice met in Florence when they were children.", g: 1 },
        { q: "Il vecchio re ___ che la figlia sposasse il principe.", a: "volle", options: ["volle", "vollero", "volli"], en: "The old king wanted his daughter to marry the prince.", g: 1 },
        { q: "Cristoforo Colombo ___ quattro viaggi verso le Americhe.", a: "fece", options: ["feci", "fecero", "fece"], en: "Christopher Columbus made four voyages to the Americas.", g: 1 },
        { q: "Appena la regina ___ la notizia, scoppiò a piangere.", a: "ebbe sentito", options: ["ebbe sentito", "abbia sentito", "avrebbe sentito"], en: "As soon as the queen had heard the news, she burst into tears.", g: 2 },
        { q: "Galileo ___ gli ultimi anni della sua vita vicino a Firenze.", a: "visse", options: ["vide", "visse", "vinse"], en: "Galileo lived the last years of his life near Florence.", g: 1 },
        { q: "I soldati ___ davanti al re e non dissero una parola.", a: "vennero", options: ["venne", "veniste", "vennero"], en: "The soldiers came before the king and did not say a word.", g: 1 },
        { q: "La bambina ___ nel cestino il pane che la mamma aveva preparato.", a: "mise", options: ["mise", "misero", "mettesti"], en: "The little girl put the bread her mother had made into the basket.", g: 1 },
        { q: "Ogni sera, da bambino, il futuro poeta ___ le storie del nonno.", a: "ascoltava", options: ["ascoltò", "ascoltava", "ebbe ascoltato"], en: "Every evening, as a child, the future poet would listen to his grandfather's stories.", g: 2 },
        { q: "Le guardie gli ___ chi fosse, ma il cavaliere non rispose.", a: "chiesero", options: ["chiese", "chiedeste", "chiesero"], en: "The guards asked him who he was, but the knight did not answer.", g: 1 },
        { q: "Nel 1946 ___ a Roma e cominciai a lavorare in un albergo.", a: "arrivai", options: ["arrivò", "arrivai", "arrivarono"], en: "In 1946 I arrived in Rome and started working in a hotel.", g: 0 },
        { q: "Figlio mio, perché non mi ___ niente quella notte?", a: "raccontasti", options: ["raccontasti", "raccontammo", "raccontarono"], en: "My son, why didn't you tell me anything that night?", g: 0 },
        { q: "Il re ___ per quarant'anni e lasciò il regno al suo unico erede.", a: "regnò", options: ["regnai", "regnarono", "regnò"], en: "The king reigned for forty years and left the kingdom to his only heir.", g: 0 },
        { q: "I Normanni ___ la Sicilia nel Medioevo.", a: "conquistarono", options: ["conquistammo", "conquistò", "conquistarono"], en: "The Normans conquered Sicily in the Middle Ages.", g: 0 },
        { q: "Solo alla fine il principe ___ chi era davvero la ragazza.", a: "capì", options: ["capii", "capì", "capirono"], en: "Only at the end did the prince understand who the girl really was.", g: 0 },
        { q: "Il re non ___ a una sola parola del cavaliere.", a: "credette", options: ["credette", "credettero", "credemmo"], en: "The king did not believe a single word from the knight.", g: 0 },
        { q: "Per tutta la vita il sovrano ___ di perdere il trono.", a: "temette", options: ["temetti", "temette", "temettero"], en: "All his life the ruler feared losing the throne.", g: 0 },
        { q: "Ogni anno, a settembre, ___ la tomba di Dante a Ravenna.", a: "visitiamo", options: ["visitammo", "visitiamo", "visitarono"], en: "Every year, in September, we visit Dante's tomb in Ravenna.", g: 0 },
        { q: "Stasera, a cena, ___ del Rinascimento con i nostri amici.", a: "parliamo", options: ["parlammo", "parlarono", "parliamo"], en: "Tonight, at dinner, we are talking about the Renaissance with our friends.", g: 0 },
        { q: "Quando il principe arrivò al castello, la principessa ___ da cento anni.", a: "dormiva", options: ["dormiva", "ebbe dormito", "dormì"], en: "When the prince reached the castle, the princess had been sleeping for a hundred years.", g: 2 },
        { q: "Il re ascoltò il saggio, ___ i suoi cavalieri e partì per la battaglia.", a: "chiamò", options: ["aveva chiamato", "chiamò", "chiamava"], en: "The king listened to the wise man, called his knights and set off for the battle.", g: 2 },
        { q: "Di solito il vecchio re ___ dopo pranzo, e nessuno poteva disturbarlo.", a: "si riposava", options: ["si era riposato", "si riposò", "si riposava"], en: "The old king usually rested after lunch, and nobody could disturb him.", g: 2 },
        { q: "La strega ___ i capelli lunghissimi e un gatto nero.", a: "aveva", options: ["ebbe avuto", "ebbe", "aveva"], en: "The witch had very long hair and a black cat.", g: 2 },
        { q: "Il cavaliere era stanco perché ___ tutta la notte.", a: "aveva viaggiato", options: ["viaggiò", "aveva viaggiato", "avrebbe viaggiato"], en: "The knight was tired because he had travelled all night.", g: 2 },
        { q: "Dopo che i cavalieri ___, il re rimase solo nel castello.", a: "furono partiti", options: ["sarebbero partiti", "furono partiti", "partivano"], en: "After the knights had left, the king remained alone in the castle.", g: 2 },
        { q: "Il re cenava tranquillo quando all'improvviso la porta ___.", a: "si aprì", options: ["si aprì", "si apriva", "si era aperta"], en: "The king was having dinner peacefully when suddenly the door opened.", g: 2 }
      ],
      roleplay: {
        scenario: "You are visiting a medieval hill town in Umbria. Ask the guide about the history of the castle and the family who built it, then briefly tell the life story of a historical figure from your own country.",
        role: "An enthusiastic local guide in a medieval Umbrian hill town",
        starter: "Benvenuti! Questo castello fu costruito nel Duecento da una famiglia molto potente. Vuole sapere come andò a finire la loro storia?"
      },
      culture: "In Tuscany and across much of the South people use the passato remoto in everyday speech, even for fairly recent events, while in the North it is practically confined to writing. Centuries are often named by their hundreds: 'il Duecento' is the 1200s, 'il Novecento' the twentieth century.",
      reading: {
        title: "La camicia dell'uomo felice",
        text: "C'era una volta, in un regno lontano, un sovrano che possedeva tutto ma non era mai contento. Aveva conquistato terre e sconfitto nemici, eppure ogni sera si addormentava triste.\n\nUn giorno chiamò i saggi di corte e chiese loro come potesse diventare felice. Il più vecchio rispose: «Maestà, dovete indossare la camicia di un uomo davvero felice». Il re mandò subito i suoi cavalieri in ogni angolo dell'impero.\n\nI cavalieri viaggiarono per mesi. Incontrarono mercanti ricchissimi, che però temevano i ladri; conobbero poeti famosi, che invidiavano altri poeti; parlarono perfino con un principe, erede di un grande regno, che non vedeva l'ora che suo padre morisse. Nessuno era felice davvero.\n\nStavano per tornare indietro quando, una sera, sentirono qualcuno cantare in riva a un lago. Era un giovane pescatore che aveva appena finito di lavorare e cuoceva due pesci sul fuoco. Gli domandarono se fosse felice. «Certo», disse lui ridendo. «Ho lavorato, ho mangiato e stanotte dormirò bene. Che cosa potrei volere di più?»\n\nI cavalieri lo portarono di corsa al castello. Quando il re lo vide, gli offrì un sacco d'oro in cambio della sua camicia. Il pescatore lo guardò stupito, poi aprì la giacca: sotto non aveva niente. Era così povero che una camicia non l'aveva mai posseduta.\n\nIl re rimase a lungo in silenzio. Poi fece una cosa che nessuno si aspettava: scese dal trono, ringraziò il giovane e lo invitò a cena. Si dice che da quella sera abbia cominciato a dormire meglio. E la storia, tramandata di padre in figlio, è arrivata fino a noi.",
        questions: [
          { q: "Qual era il problema del re?", options: ["Aveva perso una guerra", "Non riusciva a essere felice", "Non aveva eredi"], a: 1 },
          { q: "Che cosa gli consigliò il saggio?", options: ["Di indossare la camicia di un uomo felice", "Di regalare il suo oro ai poveri", "Di lasciare il trono al figlio"], a: 0 },
          { q: "Perché il principe incontrato dai cavalieri non era felice?", options: ["Aveva paura dei ladri", "Invidiava i poeti", "Aspettava con impazienza la morte del padre"], a: 2 },
          { q: "Perché il re non ottenne la camicia?", options: ["Il pescatore non volle venderla", "Il pescatore non ne aveva una", "I cavalieri la persero durante il viaggio"], a: 1 },
          { q: "Per quanto tempo viaggiarono i cavalieri?", options: ["Per anni", "Per mesi", "Per una settimana"], a: 1 },
          { q: "Come trovarono i cavalieri il giovane pescatore?", options: ["Lo sentirono cantare", "Un saggio indicò loro la strada", "Lo videro al mercato"], a: 0 },
          { q: "Che cosa faceva il pescatore quando arrivarono i cavalieri?", options: ["Vendeva i pesci a un mercante", "Cuoceva due pesci sul fuoco", "Dormiva sulla riva"], a: 1 },
          { q: "Che cosa offrì il re al pescatore in cambio della camicia?", options: ["Un posto a corte", "Un sacco d'oro", "La mano di sua figlia"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write a short biography of a historical figure you admire for a school magazine, using narrative past tenses: origins, main achievements and why the person is still remembered.",
        words: [140, 190],
        model: "Galileo Galilei nacque a Pisa nel 1564. Il padre, musicista, voleva che diventasse medico, ma il giovane Galileo si appassionò presto alla matematica e abbandonò gli studi di medicina. A venticinque anni ottenne una cattedra all'università di Pisa; poi si trasferì a Padova, dove insegnò per diciotto anni, che più tardi definì i migliori della sua vita.\n\nNel 1609 seppe che in Olanda era stato inventato uno strumento per vedere gli oggetti lontani. Ne costruì uno più potente e lo puntò verso il cielo: vide le montagne della Luna e scoprì quattro satelliti di Giove. Queste osservazioni lo convinsero che Copernico aveva ragione e che la Terra girava intorno al Sole.\n\nLe sue idee, però, gli procurarono molti nemici. Nel 1633 fu processato a Roma e dovette rinnegare pubblicamente le proprie teorie. Visse gli ultimi anni in una villa vicino a Firenze, quasi cieco, e morì nel 1642.\n\nOggi è ricordato come il padre della scienza moderna, perché insegnò che la natura va studiata con gli esperimenti e non con l'autorità dei libri."
      },
      speaking: {
        prompt: "Tell a traditional story, a legend or a historical episode from your own country in about a minute.",
        points: ["When and where it takes place", "Who the main characters are", "What happened", "Why it is still told today"],
        model: "Vorrei raccontare la leggenda di Robin Hood, che nei Paesi di lingua inglese conoscono tutti. La storia si svolge nel Medioevo, all'epoca in cui il re Riccardo era lontano per le crociate. Il regno era governato da suo fratello Giovanni, che faceva pagare tasse altissime ai contadini. Robin era un nobile che aveva perso le sue terre e viveva nascosto nella foresta di Sherwood. Con un gruppo di compagni cominciò a rubare ai ricchi per dare ai poveri. Lo sceriffo di Nottingham cercò più volte di catturarlo, ma non ci riuscì mai. Quando il re tornò, perdonò Robin e gli restituì le terre. Non sappiamo se questo personaggio sia esistito davvero. Credo però che la leggenda venga ancora tramandata perché parla di giustizia, un tema che non passa mai di moda."
      }
    },
    {
      id: "b2-04",
      title: "Ha detto che...",
      subtitle: "Reporting conversations, news and interviews",
      goals: [
        "Report what someone said, asked or promised",
        "Shift tenses, pronouns and time expressions correctly",
        "Pass on instructions and requests with di + infinitive"
      ],
      vocab: [
        ["il comunicato stampa", "press release", "L'azienda ha diffuso un comunicato stampa in mattinata.", "The company issued a press release during the morning."],
        ["la dichiarazione", "statement", "La dichiarazione del sindaco ha suscitato molte polemiche.", "The mayor's statement caused a great deal of controversy."],
        ["dichiarare", "to state", "Il testimone ha dichiarato di non aver visto nulla.", "The witness stated that he had seen nothing."],
        ["affermare", "to claim, to assert", "L'autore afferma che il romanzo è in parte autobiografico.", "The author claims that the novel is partly autobiographical."],
        ["sostenere", "to maintain, to argue", "Gli esperti sostengono che i prezzi continueranno a salire.", "Experts maintain that prices will keep rising."],
        ["ribadire", "to reiterate", "Il presidente ha ribadito che non si sarebbe dimesso.", "The president reiterated that he would not resign."],
        ["precisare", "to specify, to point out", "Ha precisato che la decisione non era ancora definitiva.", "She pointed out that the decision was not yet final."],
        ["ammettere", "to admit", "Alla fine ha ammesso di aver commesso un errore.", "In the end he admitted he had made a mistake."],
        ["negare", "to deny", "L'imputato ha negato ogni accusa.", "The defendant denied every charge."],
        ["riferire", "to report, to pass on", "Mi hanno riferito che la riunione era stata annullata.", "I was told that the meeting had been cancelled."],
        ["il portavoce", "spokesperson", "Un portavoce del governo ha risposto alle domande dei giornalisti.", "A government spokesperson answered the journalists' questions."],
        ["la fonte", "source", "Il giornalista si è rifiutato di rivelare le sue fonti.", "The journalist refused to reveal his sources."],
        ["la testata", "newspaper, news outlet", "Lavora da anni per una delle principali testate nazionali.", "She has worked for years for one of the main national news outlets."],
        ["il titolo", "headline", "Il titolo in prima pagina era volutamente provocatorio.", "The front-page headline was deliberately provocative."],
        ["la conferenza stampa", "press conference", "L'allenatore ha comunicato il suo addio durante una conferenza stampa.", "The coach made his departure known during a press conference."],
        ["l'indiscrezione", "leak, unconfirmed report", "Secondo alcune indiscrezioni, i due gruppi starebbero per fondersi.", "According to some leaks, the two groups are about to merge."],
        ["attendibile", "reliable", "Prima di condividere una notizia, controlla che la fonte sia attendibile.", "Before sharing a news story, check that the source is reliable."],
        ["annunciare", "to announce", "La casa editrice ha annunciato che il libro sarebbe uscito a marzo.", "The publisher announced that the book would come out in March."],
        ["l'inviato", "correspondent", "Il nostro inviato a Bruxelles ci aggiorna sulla situazione.", "Our correspondent in Brussels brings us up to date on the situation."],
        ["citare", "to quote", "Nell'articolo viene citata una frase del ministro.", "A sentence by the minister is quoted in the article."],
        ["in diretta", "live (broadcast)", "La cerimonia sarà trasmessa in diretta su tutti i canali.", "The ceremony will be broadcast live on all channels."]
      ],
      grammar: [
        {
          h: "Tense shifts in reported speech",
          body: "If the reporting verb is in the present (**dice che**), or you are passing on something just said that is still valid, nothing changes: **Dice che è stanco**. When the reporting verb is in a *past* tense (**ha detto**, **diceva**, **disse**), the original tenses move one step back, as in the table.\n\nTwo rows deserve attention. The imperfetto does not change. And both the future *and* the present conditional become the **condizionale passato**: 'He said he would call' is **Ha detto che avrebbe chiamato**, never 'che chiamerebbe'.",
          table: [
            ["Original words", "Reported after a past verb", "Example"],
            ["presente", "imperfetto", "«Sono stanco.» → Ha detto che era stanco."],
            ["passato prossimo", "trapassato prossimo", "«Ho finito.» → Ha detto che aveva finito."],
            ["imperfetto", "imperfetto (no change)", "«Dormivo.» → Ha detto che dormiva."],
            ["futuro / condizionale", "condizionale passato", "«Verrò.» → Ha detto che sarebbe venuto."],
            ["congiuntivo presente", "congiuntivo imperfetto", "«Credo che sia tardi.» → Ha detto che credeva che fosse tardi."],
            ["imperativo", "di + infinito", "«Aspettami!» → Mi ha detto di aspettarlo."]
          ],
          thead: true,
          tcols: ["eee", "iii", "iii", "iei", "iii", "iii", "iii"],
          examples: [
            ["Ha detto che non aveva tempo e che mi avrebbe richiamato.", "He said he didn't have time and that he would call me back."],
            ["Hanno spiegato che avevano perso l'aereo.", "They explained that they had missed their plane."],
            ["Disse che da giovane viaggiava molto.", "She said that she used to travel a lot when she was young."]
          ]
        },
        {
          h: "Pronouns, time and place",
          body: "Everything that depended on the original speaker's point of view has to be re-anchored. First-person forms usually become third-person (**io** → **lui/lei**, **mio** → **suo**), and words meaning 'here and now' are replaced by words meaning 'there and then'.\n\nMake these changes only if the point of view really has changed: if someone said **Vengo domani** this morning and tomorrow is still tomorrow, **Ha detto che viene domani** is perfectly natural.",
          table: [
            ["Original", "Reported"],
            ["io, mio, mi", "lui / lei, suo, gli / le"],
            ["oggi", "quel giorno"],
            ["ieri", "il giorno prima"],
            ["domani", "il giorno dopo, l'indomani"],
            ["adesso, ora", "allora, in quel momento"],
            ["due anni fa", "due anni prima"],
            ["fra una settimana", "dopo una settimana, una settimana dopo"],
            ["la settimana scorsa", "la settimana prima"],
            ["il mese prossimo", "il mese dopo, il mese seguente"],
            ["qui, qua", "lì, là"],
            ["questo", "quello"]
          ],
          thead: true,
          tcols: "ii",
          examples: [
            ["«Parto domani con mio fratello.» → Disse che partiva il giorno dopo con suo fratello.", "'I'm leaving tomorrow with my brother.' → He said he was leaving the next day with his brother."],
            ["«Abito qui da due anni.» → Mi spiegò che abitava lì da due anni.", "'I've lived here for two years.' → She explained to me that she had lived there for two years."],
            ["«Ti ho visto ieri.» → Mi ha detto che mi aveva visto il giorno prima.", "'I saw you yesterday.' → He told me he had seen me the day before."]
          ]
        },
        {
          h: "Reported questions and commands",
          body: "A yes/no question is introduced by **se**; other questions keep their question word (**dove**, **quando**, **perché**, **che cosa**). There is no question mark and no change of word order. After a past verb the reported question takes the imperfetto or trapassato; in careful Italian these go into the *subjunctive* (**Mi ha chiesto se avessi fame**), while the indicative (**se avevo fame**) is normal in speech.\n\nCommands and requests become **di** + infinitive (negative: **di non** + infinitive), with pronouns attached to the infinitive: **Mi ha detto di chiamarlo**. English speakers tend to say 'mi ha detto a venire' or to forget the preposition: the pattern is **dire / chiedere / ordinare / consigliare a qualcuno di fare qualcosa**.",
          table: [
            ["«Hai fame?»", "Mi ha chiesto se avessi fame."],
            ["«Dove abiti?»", "Mi ha chiesto dove abitassi."],
            ["«Quando siete arrivati?»", "Ci ha chiesto quando fossimo arrivati."],
            ["«Siediti!»", "Mi ha detto di sedermi."],
            ["«Non dirlo a nessuno!»", "Mi ha pregato di non dirlo a nessuno."]
          ],
          tcols: "ii",
          examples: [
            ["La giornalista gli domandò perché avesse lasciato la politica.", "The journalist asked him why he had left politics."],
            ["Il medico mi ha consigliato di riposare qualche giorno.", "The doctor advised me to rest for a few days."],
            ["Ci hanno chiesto se potevamo aspettare fuori.", "They asked us whether we could wait outside."]
          ]
        }
      ],
      phrases: [
        ["Ha detto che sarebbe arrivata il giorno dopo.", "She said she would arrive the next day."],
        ["Mi ha chiesto se avessi già cenato.", "He asked me whether I had already had dinner."],
        ["Ci hanno detto di aspettare lì.", "They told us to wait there."],
        ["Ha ammesso di aver sbagliato tutto.", "He admitted he had got everything wrong."],
        ["Il portavoce ha negato che ci fossero problemi.", "The spokesperson denied that there were any problems."],
        ["Le ho chiesto dove avesse comprato quella borsa.", "I asked her where she had bought that bag."],
        ["Ha precisato che non era colpa sua.", "He pointed out that it wasn't his fault."],
        ["Mi ha pregato di non dirlo a nessuno.", "She begged me not to tell anyone."],
        ["Sostiene di non saperne niente.", "He maintains that he knows nothing about it."],
        ["Ha risposto che ci avrebbe pensato.", "She replied that she would think about it."],
        ["Secondo il portavoce, quella fonte non è attendibile.", "According to the spokesperson, that source is not reliable."],
        ["Ho chiesto al sindaco se fosse d'accordo.", "I asked the mayor whether he agreed."],
        ["Abbiamo guardato la conferenza stampa in diretta.", "We watched the press conference live."],
        ["Mi ha promesso che non l'avrebbe detto a nessuno.", "She promised me she wouldn't tell anyone."],
        ["Ha annunciato che si sarebbe trasferita all'estero.", "She announced that she would move abroad."],
        ["Ha ribadito che non avrebbe rinunciato al progetto.", "He reiterated that he would not give up the project."]
      ],
      dialogue: {
        title: "Che cosa ha detto la direttrice?",
        setting: "Martina missed an emergency staff meeting, so her colleague Luca tells her what the director said.",
        lines: [
          ["Martina", "Luca, ho saputo che c'è stata una riunione straordinaria. Che cosa ha detto la direttrice?", "Luca, I heard there was an emergency meeting. What did the director say?"],
          ["Luca", "Ha annunciato che la sede di Torino avrebbe chiuso entro l'anno e che ci avrebbero trasferiti tutti a Milano.", "She announced that the Turin office would close by the end of the year and that they would transfer us all to Milan."],
          ["Martina", "Stai scherzando? E nessuno le ha chiesto perché?", "Are you joking? And nobody asked her why?"],
          ["Luca", "Certo. Rossi le ha chiesto se la decisione fosse definitiva, e lei ha risposto che il consiglio l'aveva approvata il giorno prima.", "Of course. Rossi asked her whether the decision was final, and she replied that the board had approved it the day before."],
          ["Martina", "E chi non può trasferirsi? Io ho due bambini piccoli.", "And what about people who can't move? I have two small children."],
          ["Luca", "Ha precisato che chi aveva esigenze familiari avrebbe potuto lavorare da casa tre giorni alla settimana.", "She specified that anyone with family commitments would be able to work from home three days a week."],
          ["Martina", "Meno male. Ha parlato anche degli stipendi?", "Thank goodness. Did she talk about salaries too?"],
          ["Luca", "Ha ribadito che non sarebbero cambiati, ma ha ammesso di non poter garantire nulla sui premi.", "She reiterated that they wouldn't change, but admitted she couldn't guarantee anything about bonuses."],
          ["Martina", "Figuriamoci. E a noi che cosa ha chiesto di fare, nel frattempo?", "I can imagine. And what did she ask us to do in the meantime?"],
          ["Luca", "Ci ha detto di non parlarne con i clienti e di aspettare la comunicazione ufficiale, che sarebbe arrivata la settimana dopo.", "She told us not to discuss it with clients and to wait for the official announcement, which would arrive the following week."],
          ["Martina", "Quindi in teoria non avresti dovuto dirmelo...", "So in theory you shouldn't have told me..."],
          ["Luca", "A te sì: mi ha chiesto espressamente di informare gli assenti.", "You, yes: she specifically asked me to inform those who were absent."]
        ],
        questions: [
          { q: "What did the director announce?", options: ["A pay cut for everyone", "New hires in Turin", "The closure of the Turin office"], a: 2 },
          { q: "What is offered to staff with family commitments?", options: ["Working from home three days a week", "A transfer to Rome", "Early retirement"], a: 0 },
          { q: "What were the employees told not to do?", options: ["Ask about bonuses", "Discuss the news with clients", "Inform absent colleagues"], a: 1 },
          { q: "Who asked the director whether the decision was final?", options: ["Martina", "Rossi", "Luca"], a: 1 },
          { q: "According to the director, when had the board approved the decision?", options: ["A month earlier", "That same morning", "The day before"], a: 2 },
          { q: "What did the director say about salaries?", options: ["They would go up", "They would not change", "They would be cut"], a: 1 }
        ]
      },
      drills: [
        { q: "«Sono stanca.» → Anna ha detto che ___ stanca.", a: "era", options: ["è stata", "era", "sarebbe"], en: "'I'm tired.' → Anna said she was tired.", g: 0 },
        { q: "«Ti chiamerò domani.» → Mi ha promesso che mi ___ il giorno dopo.", a: "avrebbe chiamato", options: ["chiamerebbe", "aveva chiamato", "avrebbe chiamato"], en: "'I'll call you tomorrow.' → He promised he would call me the next day.", g: 0 },
        { q: "«Ho già mangiato.» → Rispose che ___ già mangiato.", a: "aveva", options: ["aveva", "ha", "avrebbe"], en: "'I've already eaten.' → She replied that she had already eaten.", g: 0 },
        { q: "«Aspettatemi qui!» → Ci ha detto di ___ lì.", a: "aspettarlo", options: ["aspettarmi", "aspettarlo", "aspettarci"], en: "'Wait for me here!' → He told us to wait for him there." },
        { q: "«Hai visto il mio telefono?» → Mi ha chiesto ___ avessi visto il suo telefono.", a: "se", options: ["che", "di", "se"], en: "'Have you seen my phone?' → She asked me whether I had seen her phone.", g: 2 },
        { q: "«Partiamo oggi.» → Dissero che partivano ___.", a: "quel giorno", options: ["oggi", "quel giorno", "il giorno prima"], en: "'We're leaving today.' → They said they were leaving that day.", g: 1 },
        { q: "«Non toccare niente!» → Mi ha ordinato di ___ niente.", a: "non toccare", options: ["non toccare", "non toccavo", "non toccassi"], en: "'Don't touch anything!' → He ordered me not to touch anything.", g: 2 },
        { q: "«Dove abiti?» → Mi domandò dove ___.", a: "abitassi", options: ["abiti", "abiterei", "abitassi"], en: "'Where do you live?' → He asked me where I lived.", g: 2 },
        { q: "«Sono arrivato ieri.» → Disse che era arrivato ___.", a: "il giorno prima", options: ["ieri", "il giorno prima", "il giorno dopo"], en: "'I arrived yesterday.' → He said he had arrived the day before.", g: 1 },
        { q: "«Questo è il mio posto.» → Sosteneva che quello fosse il ___ posto.", a: "suo", options: ["mio", "suo", "tuo"], en: "'This is my seat.' → He maintained that that was his seat.", g: 1, also: ["proprio"] },
        { q: "«Credo che sia troppo tardi.» → Disse che credeva che ___ troppo tardi.", a: "fosse", options: ["sia", "sarà", "fosse"], en: "'I think it's too late.' → She said she thought it was too late.", g: 0 },
        { q: "«Verremo volentieri.» → Hanno risposto che ___ volentieri.", a: "sarebbero venuti", options: ["verrebbero", "sarebbero venuti", "erano venuti"], en: "'We'll gladly come.' → They replied that they would gladly come.", g: 0 },
        { q: "«Non ho visto niente.» → Il testimone dichiarò di non ___ niente.", a: "aver visto", options: ["vedesse", "aver visto", "avesse visto"], en: "'I saw nothing.' → The witness stated that he had seen nothing." },
        { q: "«Chiamami stasera!» → Marco le ha chiesto di ___ quella sera.", a: "chiamarlo", options: ["chiamarmi", "chiamarla", "chiamarlo"], en: "'Call me tonight!' → Marco asked her to call him that evening." },
        { q: "«Ci siamo trasferiti due anni fa.» → Spiegarono che si erano trasferiti due anni ___.", a: "prima", options: ["fa", "prima", "dopo"], en: "'We moved two years ago.' → They explained that they had moved two years earlier.", g: 1 },
        { q: "«Verrò il mese prossimo.» → Scrisse che sarebbe venuto il mese ___.", a: "dopo", options: ["prossimo", "scorso", "dopo"], en: "'I'll come next month.' → He wrote that he would come the following month.", g: 1 },
        { q: "«Quanto costa?» → Ho chiesto al commesso ___ costasse.", a: "quanto", options: ["quanto", "di", "che"], en: "'How much does it cost?' → I asked the shop assistant how much it cost.", g: 2 },
        { q: "«Non siamo stati noi.» → I ragazzi hanno negato di ___ stati loro.", a: "essere", options: ["avere", "essere", "essersi"], en: "'It wasn't us.' → The boys denied that it had been them." },
        { q: "«Qui si mangia benissimo.» → Ci assicurò che ___ si mangiava benissimo.", a: "lì", options: ["qui", "ora", "lì"], en: "'The food is excellent here.' → He assured us that the food was excellent there.", g: 1 },
        { q: "«Non parcheggiate davanti al cancello!» → Il vigile ci ha detto di non ___ davanti al cancello.", a: "parcheggiare", options: ["parcheggiate", "parcheggiare", "parcheggiassimo"], en: "'Don't park in front of the gate!' → The officer told us not to park in front of the gate.", g: 2 },
        { q: "«Adesso non posso parlare.» → Rispose che ___ non poteva parlare.", a: "in quel momento", options: ["adesso", "in quel momento", "il giorno dopo"], en: "'I can't talk now.' → She replied that she couldn't talk at that moment.", g: 1 },
        { q: "Il portavoce ha precisato che il governo ___ un comunicato stampa due giorni prima.", a: "aveva diffuso", options: ["diffondeva", "avrebbe diffuso", "aveva diffuso"], en: "The spokesperson pointed out that the government had issued a press release two days before.", g: 0 },
        { q: "Molti cittadini sostengono che l'inquinamento ___ il problema più grande della città.", a: "è", options: ["è", "era", "sarebbe stato"], en: "Many citizens maintain that pollution is the city's biggest problem.", g: 0 },
        { q: "Il governo ha promesso che ___ la legge entro l'estate.", a: "avrebbe approvato", options: ["avrebbe approvato", "aveva approvato", "approverebbe"], en: "The government promised that it would approve the law by the summer.", g: 0 },
        { q: "Disse che dubitava che la fonte ___ attendibile.", a: "fosse", options: ["sia", "era", "fosse"], en: "He said he doubted that the source was reliable.", g: 0 },
        { q: "Mi ha spiegato che ___ ancora in ufficio quando l'avevo chiamato.", a: "era", options: ["sarebbe stato", "fosse", "era"], en: "He explained to me that he was still at the office when I called him.", g: 0 },
        { q: "Mi ha detto che una volta ___ tre quotidiani al giorno.", a: "leggeva", options: ["leggeva", "avrebbe letto", "aveva letto"], en: "She told me that she used to read three newspapers a day.", g: 0 },
        { q: "Mia sorella dice che ___ il libro in due giorni e che le è piaciuto molto.", a: "ha letto", options: ["aveva letto", "leggeva", "ha letto"], en: "My sister says she read the book in two days and that she liked it a lot.", g: 0 },
        { q: "Un'ora fa la portavoce ha annunciato che il sindaco incontrerà gli studenti ___.", a: "domani", options: ["il giorno dopo", "domani", "il giorno prima"], en: "An hour ago the spokesperson announced that the mayor will meet the students tomorrow.", g: 1 },
        { q: "«Mi manca molto la mia famiglia.» → Disse che ___ mancava molto la sua famiglia.", a: "le", options: ["le", "mi", "ti"], en: "'I miss my family a lot.' → She said she missed her family a lot.", g: 1 },
        { q: "«Tornerò fra una settimana.» → Ci scrisse che sarebbe tornato ___.", a: "una settimana dopo", options: ["una settimana fa", "una settimana dopo", "una settimana prima"], en: "'I'll be back in a week.' → He wrote to us that he would come back a week later.", g: 1 },
        { q: "«L'ho incontrata la settimana scorsa.» → Raccontò che l'aveva incontrata ___.", a: "la settimana prima", options: ["la settimana prossima", "la settimana prima", "la settimana dopo"], en: "'I met her last week.' → He said that he had met her the week before.", g: 1 },
        { q: "«Domani parlerò con il sindaco.» → L'inviato disse che avrebbe parlato con il sindaco ___.", a: "l'indomani", options: ["il giorno prima", "l'indomani", "domani"], en: "'Tomorrow I'll talk to the mayor.' → The correspondent said he would talk to the mayor the following day.", g: 1 },
        { q: "«Siete stanchi?» → La guida ci ha chiesto ___ fossimo stanchi.", a: "se", options: ["di", "perché", "se"], en: "'Are you tired?' → The guide asked us whether we were tired.", g: 2 },
        { q: "«Mandami il comunicato!» → La direttrice mi ha chiesto di ___ il comunicato.", a: "mandarle", options: ["mandarle", "mandarmi", "le mandare"], en: "'Send me the press release!' → The director asked me to send her the press release.", g: 2 },
        { q: "«Non citatemi nell'articolo!» → Il portavoce ci ha pregato di non ___ nell'articolo.", a: "citarlo", options: ["citarci", "citarlo", "citarmi"], en: "'Don't quote me in the article!' → The spokesperson begged us not to quote him in the article.", g: 2 },
        { q: "«Quando partirete?» → Ci hanno chiesto quando ___ per le vacanze.", a: "saremmo partiti", options: ["saremmo partiti", "partiremmo", "fossimo partiti"], en: "'When will you leave?' → They asked us when we would leave for the holidays.", g: 2 },
        { q: "«Perché sei arrivato in ritardo?» → La direttrice mi domandò perché ___ in ritardo.", a: "fossi arrivato", options: ["sia arrivato", "fossi arrivato", "arriverei"], en: "'Why did you arrive late?' → The director asked me why I had arrived late.", g: 2 },
        { q: "«Che cosa avete visto?» → L'inviata chiese ai cittadini ___ avessero visto.", a: "che cosa", options: ["di", "se", "che cosa"], en: "'What did you see?' → The correspondent asked the citizens what they had seen.", g: 2 },
        { q: "«Richiamami più tardi!» → Mi ha detto ___ richiamarlo più tardi.", a: "di", options: ["che", "di", "a"], en: "'Call me back later!' → He told me to call him back later.", g: 2 }
      ],
      roleplay: {
        scenario: "Your flatmate missed the residents' meeting for your building. Report what the building manager said, what the neighbours asked and what everyone was told to do.",
        role: "A curious flatmate who keeps asking for more details",
        starter: "Allora, com'è andata l'assemblea di condominio? Che cosa ha detto l'amministratore?"
      },
      culture: "When telling a story informally, Italians often skip reported speech altogether and quote directly with 'fare': 'E lei mi fa: ma sei matto?' is the equivalent of 'And she goes: are you crazy?'. Keep it for chatting with friends, not for writing.",
      reading: {
        title: "Biblioteca aperta fino a mezzanotte",
        text: "BOLOGNA – La biblioteca comunale resterà aperta fino a mezzanotte, almeno per sei mesi. Lo ha annunciato ieri il sindaco durante una conferenza stampa, dopo settimane di proteste da parte degli studenti.\n\nIl primo cittadino ha dichiarato che la sperimentazione sarebbe cominciata il mese seguente e ha precisato che il Comune aveva già trovato i fondi necessari. «Avevamo promesso che avremmo ascoltato i giovani, e lo abbiamo fatto», ha affermato. Ha poi ammesso di aver sottovalutato il problema: fino a poco tempo prima, infatti, sosteneva che le sale studio dell'università fossero sufficienti.\n\nSoddisfatta, ma prudente, la portavoce degli studenti. Intervistata dalla nostra inviata, ha detto che si trattava di un primo passo e che i ragazzi avrebbero controllato che le promesse venissero mantenute. Ha inoltre chiesto al Comune di garantire un autobus notturno, perché molti studenti abitano lontano dal centro. Alla domanda se la protesta sarebbe continuata, ha risposto che dipendeva dalle risposte dell'amministrazione.\n\nMeno entusiasti i dipendenti della biblioteca. Secondo alcune indiscrezioni, il personale non sarebbe stato consultato e avrebbe saputo della decisione dai giornali. Un bibliotecario, che ha chiesto di non essere citato per nome, ci ha riferito che nessuno aveva spiegato loro chi avrebbe lavorato di sera. Il sindaco ha negato che ci fossero tensioni e ha ribadito che i turni serali sarebbero stati volontari e pagati di più.\n\nL'assessore alla cultura ha infine invitato i cittadini a partecipare all'inaugurazione, che sarà trasmessa in diretta sul sito del Comune. Fonti attendibili riferiscono che, in caso di successo, l'orario prolungato potrebbe diventare definitivo.",
        questions: [
          { q: "Che cosa ha annunciato il sindaco?", options: ["La chiusura di una sala studio", "L'apertura serale della biblioteca per sei mesi", "La costruzione di una nuova biblioteca"], a: 1 },
          { q: "Che cosa ha ammesso il sindaco?", options: ["Di non avere i fondi necessari", "Di non aver mai incontrato gli studenti", "Di aver sottovalutato il problema"], a: 2 },
          { q: "Che cosa ha chiesto la portavoce degli studenti?", options: ["Un autobus notturno", "Turni pagati di più", "Una diretta sul sito del Comune"], a: 0 },
          { q: "Perché i dipendenti sono poco entusiasti?", options: ["Perché lo stipendio diminuirà", "Perché non sarebbero stati consultati", "Perché la biblioteca chiuderà prima"], a: 1 },
          { q: "In quale occasione il sindaco ha dato la notizia?", options: ["Durante una conferenza stampa", "In un comunicato stampa", "In un'intervista alla radio"], a: 0 },
          { q: "Che cosa ha precisato il sindaco sui soldi per la sperimentazione?", options: ["Che i fondi sarebbero arrivati dall'università", "Che il Comune aveva già trovato i fondi", "Che gli studenti avrebbero pagato una parte"], a: 1 },
          { q: "Che cosa ha detto la portavoce degli studenti della decisione?", options: ["Che era una vittoria definitiva", "Che era arrivata troppo tardi", "Che si trattava di un primo passo"], a: 2 },
          { q: "Secondo la portavoce, da che cosa dipende se la protesta continuerà?", options: ["Dalle risposte dell'amministrazione", "Dagli orari dell'università", "Dal numero degli studenti"], a: 0 }
        ]
      },
      writing: {
        prompt: "You went to a public event (a talk, a meeting, a book presentation) that a friend missed. Write him or her an email reporting what was said, what questions were asked and what the audience was told to do.",
        words: [140, 190],
        model: "Caro Matteo,\npeccato che ieri tu non sia potuto venire all'incontro con la scrittrice Marta Rinaldi in libreria: è stato davvero interessante, quindi ti riferisco tutto.\n\nAll'inizio ha raccontato che aveva cominciato a scrivere per caso, dopo aver perso il lavoro, e che nessun editore voleva pubblicare il suo primo romanzo. Ha ammesso di aver pensato più volte di rinunciare. Poi una giornalista le ha chiesto se la protagonista fosse ispirata a una persona reale; lei ha risposto che non lo avrebbe mai rivelato, ma ha precisato che in ogni personaggio c'era qualcosa di sua madre.\n\nUn ragazzo le ha domandato che cosa consigliasse a chi vuole scrivere. Ci ha detto di leggere moltissimo e di non avere fretta di pubblicare. Ha anche annunciato che il nuovo libro sarebbe uscito in primavera e che sarebbe tornata a presentarlo qui.\n\nAlla fine le ho chiesto di firmarmi una copia anche per te: te la porto sabato.\n\nA presto,\nAnna"
      },
      speaking: {
        prompt: "Report, in about a minute, an interview, a conversation or a piece of news that struck you recently.",
        points: ["Who was speaking and where you heard it", "What the person said", "What they were asked and how they answered", "Your reaction"],
        model: "Qualche giorno fa ho ascoltato alla radio un'intervista a un medico che mi ha colpito molto. Il giornalista gli ha chiesto perché avesse deciso di lasciare un grande ospedale per lavorare in un piccolo paese di montagna. Lui ha risposto che in città non aveva più tempo di parlare con i pazienti. Ha spiegato che in paese conosceva tutti per nome e che questo lo aiutava a curare meglio. Ha ammesso però di guadagnare meno e di sentirsi a volte un po' isolato. Il giornalista gli ha poi domandato se si fosse mai pentito della scelta. Il medico ha detto di no e ha aggiunto che non sarebbe tornato indietro per nessuna ragione. Alla fine ha consigliato ai giovani colleghi di provare almeno per un anno. Le sue parole mi hanno colpito, perché anch'io credevo che la carriera fosse la cosa più importante."
      }
    },
    {
      id: "b2-05",
      title: "Pur essendo stanco",
      subtitle: "Nuanced narration and formal writing",
      goals: [
        "Link actions compactly with gerunds, participles and infinitives",
        "Say what happened before, after or despite something else",
        "Understand the condensed style of reports and newspapers"
      ],
      vocab: [
        ["la relazione", "report", "Dopo aver letto la relazione, il consiglio ha approvato il progetto.", "After reading the report, the board approved the project."],
        ["il verbale", "minutes (of a meeting)", "Terminata la riunione, la segretaria ha inviato il verbale a tutti.", "Once the meeting was over, the secretary sent the minutes to everyone."],
        ["la trattativa", "negotiation", "Le trattative sono durate mesi senza portare a nulla.", "The negotiations lasted months without leading anywhere."],
        ["l'accordo", "agreement", "Pur avendo opinioni diverse, hanno trovato un accordo.", "Although they had different opinions, they reached an agreement."],
        ["la scadenza", "deadline", "Lavorando anche di sera, siamo riusciti a rispettare la scadenza.", "By working in the evenings as well, we managed to meet the deadline."],
        ["l'incarico", "assignment, post", "Ha accettato l'incarico senza pensarci due volte.", "She accepted the post without thinking twice."],
        ["il provvedimento", "measure", "Il governo ha adottato nuovi provvedimenti contro l'evasione fiscale.", "The government has adopted new measures against tax evasion."],
        ["svolgere", "to carry out", "Ha svolto l'intera ricerca senza chiedere aiuto a nessuno.", "He carried out the entire piece of research without asking anyone for help."],
        ["valutare", "to assess, to weigh up", "Prima di firmare, conviene valutare tutte le alternative.", "Before signing, it is wise to weigh up all the alternatives."],
        ["esaminare", "to examine", "Esaminati i documenti, il giudice ha rimandato l'udienza.", "Having examined the documents, the judge adjourned the hearing."],
        ["ottenere", "to obtain", "Avendo ottenuto il visto, è potuta partire subito.", "Having obtained her visa, she was able to leave at once."],
        ["raggiungere", "to reach, to achieve", "Raggiunto l'obiettivo, la squadra si è concessa una pausa.", "With the goal achieved, the team allowed itself a break."],
        ["affrontare", "to tackle", "Bisogna affrontare il problema invece di ignorarlo.", "We need to tackle the problem instead of ignoring it."],
        ["concludere", "to conclude", "Ha concluso il discorso ringraziando tutti i presenti.", "He concluded his speech by thanking everyone present."],
        ["l'ostacolo", "obstacle", "Pur avendo incontrato molti ostacoli, non si è arresa.", "Although she ran into many obstacles, she did not give up."],
        ["l'esito", "outcome", "Siamo ancora in attesa dell'esito del concorso.", "We are still waiting for the outcome of the competition."],
        ["consapevole", "aware", "Essendo consapevole dei rischi, ha deciso di procedere con cautela.", "Being aware of the risks, he decided to proceed with caution."],
        ["nel complesso", "on the whole", "Nel complesso, la serata è andata meglio del previsto.", "On the whole, the evening went better than expected."],
        ["stipulare", "to draw up and sign (a contract)", "Dopo aver stipulato il contratto, non si può più tornare indietro.", "After signing the contract, there is no going back."],
        ["tenere conto di", "to take into account", "Tenendo conto dei costi, la proposta non è realistica.", "Taking the costs into account, the proposal is not realistic."],
        ["il rinvio", "postponement", "Lo sciopero ha causato il rinvio del concerto.", "The strike caused the concert to be postponed."]
      ],
      grammar: [
        {
          h: "The gerund: present, past and with pur",
          body: "The **gerundio presente** (**-ando**, **-endo**) replaces a whole clause and can express *how*, *when*, *why* or *if*; the context decides. The **gerundio passato** (**avendo** / **essendo** + participle) marks an action completed earlier, usually a cause. **Pur** + gerund means *although*: **Pur essendo stanco, ha continuato**. Pronouns attach to the gerund: **vedendolo**, **essendosi alzata**.\n\nThe gerund normally shares its subject with the main verb. And it is far narrower than English *-ing*: it is never a noun (**Nuotare fa bene**, not 'nuotando fa bene'), never follows a preposition (**senza dire**, not 'senza dicendo'), and never describes a noun (**l'uomo che legge**, not 'l'uomo leggendo').",
          table: [
            ["Form", "Example", "Meaning"],
            ["gerundio presente", "Sbagliando si impara.", "how: by making mistakes"],
            ["gerundio presente", "Tornando a casa, ho incontrato Luca.", "when: on my way home"],
            ["gerundio presente", "Conoscendolo, non mi stupisce.", "why: knowing him"],
            ["gerundio passato", "Avendo finito, sono uscito.", "earlier cause: having finished"],
            ["gerundio passato", "Essendo arrivata tardi, ha perso l'inizio.", "with essere the participle agrees"],
            ["pur + gerundio", "Pur studiando molto, non supera l'esame.", "although he studies a lot"]
          ],
          thead: true,
          tcols: "iie",
          examples: [
            ["Volendo, potremmo partire anche stasera.", "If we wanted to, we could even leave tonight."],
            ["Non avendo ricevuto risposta, ho scritto di nuovo.", "Not having received a reply, I wrote again."],
            ["Pur non essendo d'accordo, ha votato a favore.", "Although she didn't agree, she voted in favour."]
          ]
        },
        {
          h: "Infinito passato: dopo aver..., senza..., prima di...",
          body: "The **infinito passato** is **avere** / **essere** + past participle, and the final -e of the auxiliary is usually dropped: **aver mangiato**, **esser(e) arrivati**. Pronouns attach to the auxiliary: **dopo averlo visto**, **dopo essersi alzata**.\n\n**Dopo** always takes the past infinitive: 'after eating' is **dopo aver mangiato**, never 'dopo mangiare' or 'dopo mangiando'. **Prima di** and **senza** take the simple infinitive (**prima di uscire**, **senza salutare**), or the past one when the action is already complete (**senza aver letto**). **Per** + past infinitive gives a reason: **multato per aver superato il limite**. All of these need the same subject in both halves; otherwise use **dopo che**, **prima che** + subjunctive, **senza che** + subjunctive.",
          table: [
            ["Pattern", "Example", "English"],
            ["dopo + infinito passato", "Dopo aver cenato, siamo usciti.", "After having dinner, we went out."],
            ["dopo + infinito passato (essere)", "Dopo essere tornata, ha chiamato.", "After getting back, she called."],
            ["prima di + infinito", "Prima di decidere, pensaci.", "Before deciding, think about it."],
            ["senza + infinito", "È uscito senza salutare.", "He left without saying goodbye."],
            ["senza + infinito passato", "Ha firmato senza aver letto nulla.", "He signed without having read anything."],
            ["per + infinito passato", "Grazie per essere venuti.", "Thank you for coming."]
          ],
          thead: true,
          tcols: "iie",
          examples: [
            ["Dopo essersi laureata, ha lavorato due anni all'estero.", "After graduating, she worked abroad for two years."],
            ["Mi scuso per non aver risposto prima.", "I apologise for not having replied sooner."],
            ["Non si può giudicare un libro senza averlo letto.", "You can't judge a book without having read it."]
          ]
        },
        {
          h: "The absolute past participle",
          body: "In narrative and formal writing a past participle on its own can stand for a whole 'after...' clause: **Finita la riunione, siamo usciti** = When the meeting was over, we left. With transitive verbs the participle agrees with its object (**Letti i documenti**); with verbs that take *essere* it agrees with the subject (**Arrivata in ufficio**). **Una volta** in front makes the meaning 'once...' explicit.\n\nYou will see this in newspapers, reports and novels. In speech it survives mainly in set phrases such as **detto questo** (that said), **tutto sommato** (all things considered) and **detto, fatto** (no sooner said than done).",
          table: [
            ["Finita la riunione, siamo usciti.", "= Dopo che la riunione è finita"],
            ["Letti i documenti, ha firmato.", "= Dopo aver letto i documenti"],
            ["Arrivata in ufficio, ha acceso il computer.", "= Dopo essere arrivata in ufficio"],
            ["Una volta presa la decisione, non cambia idea.", "= Once the decision has been made"]
          ],
          tcols: ["ii", "ii", "ii", "ie"],
          examples: [
            ["Chiusa la porta, si sedette e cominciò a leggere.", "Having closed the door, he sat down and began to read."],
            ["Passati i primi mesi, tutto è diventato più facile.", "Once the first few months had passed, everything became easier."],
            ["Detto questo, passerei al punto successivo.", "That said, I would move on to the next point."]
          ]
        }
      ],
      phrases: [
        ["Pur essendo stanco, ha continuato a lavorare.", "Although he was tired, he carried on working."],
        ["Dopo aver cenato, siamo usciti a fare due passi.", "After having dinner, we went out for a stroll."],
        ["Sbagliando si impara.", "You learn by making mistakes."],
        ["Finita la riunione, tutti sono tornati a casa.", "When the meeting was over, everyone went home."],
        ["È uscito senza dire una parola.", "He left without saying a word."],
        ["Prima di firmare, leggi bene il contratto.", "Before signing, read the contract carefully."],
        ["Avendo perso il treno, ho preso un taxi.", "Having missed the train, I took a taxi."],
        ["Grazie per essere venuti così numerosi.", "Thank you for coming in such numbers."],
        ["Arrivata in ufficio, ha acceso subito il computer.", "Once she got to the office, she turned on the computer straight away."],
        ["Pur non conoscendolo, mi sono fidata di lui.", "Although I didn't know him, I trusted him."],
        ["Pur conoscendo i rischi, ha accettato l'incarico.", "Although she knew the risks, she accepted the post."],
        ["Esaminata la richiesta, l'ufficio ci risponderà entro un mese.", "Once the request has been examined, the office will reply to us within a month."],
        ["Affrontando gli ostacoli, si diventa più forti.", "By tackling obstacles, you become stronger."],
        ["Tenendo conto della scadenza, dobbiamo sbrigarci.", "Bearing the deadline in mind, we need to hurry."],
        ["Concluse le trattative, il governo ha approvato il provvedimento.", "With the negotiations concluded, the government approved the measure."],
        ["Pur avendo poco tempo, ci ha aiutati.", "Although he had little time, he helped us."]
      ],
      dialogue: {
        title: "La relazione finale",
        setting: "Irene, a team leader, and her colleague Matteo go over a negotiation with suppliers in order to finish their final report.",
        lines: [
          ["Irene", "Matteo, dobbiamo chiudere la relazione entro stasera. Riassumendo, com'è andata la trattativa con i fornitori?", "Matteo, we need to finish the report by this evening. To sum up, how did the negotiation with the suppliers go?"],
          ["Matteo", "Bene, nel complesso. Dopo aver esaminato tre offerte, abbiamo scelto quella di Padova, pur sapendo che era la più cara.", "Well, on the whole. After examining three offers, we chose the one from Padua, even though we knew it was the most expensive."],
          ["Irene", "Come mai proprio quella?", "Why that one in particular?"],
          ["Matteo", "Essendo l'unica in grado di consegnare entro giugno, ci è sembrata la scelta più sicura. E poi, trattando, abbiamo ottenuto uno sconto del dieci per cento.", "Being the only one able to deliver by June, it seemed the safest choice to us. And besides, by negotiating we got a ten per cent discount."],
          ["Irene", "Ottimo. E il contratto? Non l'avrete firmato senza farlo vedere all'ufficio legale?", "Excellent. And the contract? You didn't sign it without showing it to the legal department, did you?"],
          ["Matteo", "No, figurati. Ricevuto il via libera dagli avvocati, l'abbiamo stipulato venerdì.", "No, of course not. Once we got the go-ahead from the lawyers, we signed it on Friday."],
          ["Irene", "Perfetto. Scriverei così: valutate le offerte e sentito l'ufficio legale, il gruppo ha stipulato il contratto.", "Perfect. I would put it like this: having assessed the offers and consulted the legal department, the team signed the contract."],
          ["Matteo", "Suona molto formale, ma funziona. Aggiungerei che, pur avendo incontrato qualche ostacolo, abbiamo rispettato le scadenze.", "It sounds very formal, but it works. I would add that, despite running into a few obstacles, we met the deadlines."],
          ["Irene", "Giusto. Prima di mandarla, però, rileggila con calma: l'ultima volta è partita con due errori.", "Right. Before sending it, though, read it through calmly: last time it went out with two mistakes in it."],
          ["Matteo", "Hai ragione, scusa. Avendo dormito quattro ore, non ero molto lucido.", "You're right, sorry. Having slept four hours, I wasn't thinking very clearly."],
          ["Irene", "Lo immagino. Una volta finita la relazione, prenditi un giorno libero: te lo sei meritato.", "I can imagine. Once the report is finished, take a day off: you've earned it."],
          ["Matteo", "Detto, fatto! Te la mando entro le sei.", "No sooner said than done! I'll send it to you by six."]
        ],
        questions: [
          { q: "Why did the team choose the supplier from Padua?", options: ["It was the cheapest", "It was the only one able to deliver by June", "The legal department recommended it"], a: 1 },
          { q: "What happened before the contract was signed?", options: ["The supplier raised the price", "Irene rewrote it herself", "The lawyers gave the go-ahead"], a: 2 },
          { q: "What does Irene tell Matteo to do once the report is finished?", options: ["Take a day off", "Call the supplier", "Start the next report"], a: 0 },
          { q: "By when do Irene and Matteo have to finish the report?", options: ["By this evening", "By June", "By Friday"], a: 0 },
          { q: "How many offers did the team examine?", options: ["Two", "Three", "Four"], a: 1 },
          { q: "What did the team get by negotiating?", options: ["Free delivery", "A ten per cent discount", "A twenty per cent discount"], a: 1 }
        ]
      },
      drills: [
        { q: "Dopo ___ la notizia, è scoppiata a piangere.", a: "aver sentito", options: ["sentire", "sentendo", "aver sentito"], en: "After hearing the news, she burst into tears.", g: 1 },
        { q: "Pur ___ ricchissimo, vive in un appartamento modesto.", a: "essendo", options: ["essere", "essendo", "stato"], en: "Although he is extremely rich, he lives in a modest flat.", g: 0 },
        { q: "___ i compiti, i bambini sono andati a giocare.", a: "Finiti", options: ["Finito", "Finiti", "Finire"], en: "Their homework finished, the children went off to play.", g: 2 },
        { q: "Se n'è andato senza ___ nessuno.", a: "salutare", options: ["salutare", "salutando", "salutato"], en: "He left without saying goodbye to anyone.", g: 1 },
        { q: "___ l'autobus, sono arrivata in ritardo al colloquio.", a: "Avendo perso", options: ["Aver perso", "Avendo perso", "Perdere"], en: "Having missed the bus, I arrived late for the interview.", g: 0 },
        { q: "Prima di ___, spegni tutte le luci.", a: "uscire", options: ["uscendo", "uscito", "uscire"], en: "Before going out, turn off all the lights.", g: 1 },
        { q: "L'hanno licenziato per ___ dati riservati.", a: "aver diffuso", options: ["diffondendo", "aver diffuso", "avendo diffuso"], en: "They fired him for having leaked confidential data.", g: 1 },
        { q: "___ a casa, Marta si è accorta di aver dimenticato le chiavi.", a: "Tornata", options: ["Tornato", "Tornata", "Tornate"], en: "Once back home, Marta realised she had forgotten her keys.", g: 2 },
        { q: "___ ogni giorno, migliorerai in fretta.", a: "Esercitandoti", options: ["Esercitandoti", "Esercitarti", "Esercitato"], en: "By practising every day, you'll improve quickly.", g: 0 },
        { q: "Dopo ___, si è subito messo al lavoro.", a: "essersi alzato", options: ["alzarsi", "alzandosi", "essersi alzato"], en: "After getting up, he got straight down to work.", g: 1 },
        { q: "Una volta ___ la decisione, non si torna indietro.", a: "presa", options: ["preso", "presa", "prendendo"], en: "Once the decision has been made, there's no going back.", g: 2 },
        { q: "Pur non ___ studiato molto, ha superato l'esame.", a: "avendo", options: ["avere", "essendo", "avendo"], en: "Although he hadn't studied much, he passed the exam.", g: 0 },
        { q: "___ il giornale, è uscito a fare una passeggiata.", a: "Letto", options: ["Leggere", "Letto", "Letta"], en: "Having read the paper, he went out for a walk.", g: 2 },
        { q: "Mi scuso per ___ in ritardo alla riunione.", a: "essere arrivato", options: ["arrivando", "avere arrivato", "essere arrivato"], en: "I apologise for arriving late at the meeting.", g: 1 },
        { q: "Pur ___ la verità, ha preferito tacere.", a: "sapendo", options: ["sapere", "saputo", "sapendo"], en: "Although she knew the truth, she preferred to say nothing.", g: 0 },
        { q: "Non ___ il suo numero, non ho potuto avvisarla.", a: "avendo", options: ["avere", "avendo", "avuto"], en: "Not having her number, I couldn't let her know.", g: 0 },
        { q: "Ha passato l'esame senza ___ nemmeno un libro.", a: "aver aperto", options: ["aver aperto", "aprendo", "avendo aperto"], en: "He passed the exam without having opened a single book.", g: 1 },
        { q: "Dopo ___ visti a Roma, non ci siamo più sentiti.", a: "esserci", options: ["averci", "esserci", "essendoci"], en: "After seeing each other in Rome, we never spoke again.", g: 1 },
        { q: "___ le valigie, abbiamo chiamato un taxi.", a: "Fatte", options: ["Fatto", "Fatta", "Fatte"], en: "With the suitcases packed, we called a taxi.", g: 2 },
        { q: "Una lingua si impara soprattutto ___ con la gente.", a: "parlando", options: ["parlare", "parlando", "parlato"], en: "You learn a language above all by talking to people.", g: 0 },
        { q: "Prima di ___ una decisione, vorrei sentire il parere di tutti.", a: "prendere", options: ["prendere", "prendendo", "presa"], en: "Before making a decision, I'd like to hear everyone's opinion.", g: 1 },
        { q: "___ il verbale, mi sono accorta che mancava un nome.", a: "Leggendo", options: ["Leggendo", "Letta", "Leggere"], en: "While reading the minutes, I noticed that a name was missing.", g: 0 },
        { q: "___ tardi, mia sorella ha perso la coincidenza.", a: "Essendo partita", options: ["Essendo partita", "Avendo partita", "Essendo partito"], en: "Having left late, my sister missed her connection.", g: 0 },
        { q: "Pur ___ tutte le alternative, il sindaco non riusciva a decidere.", a: "avendo valutato", options: ["valutato", "aver valutato", "avendo valutato"], en: "Although he had weighed up all the alternatives, the mayor couldn't decide.", g: 0 },
        { q: "___ una trattativa così lunga non è stato facile.", a: "Affrontare", options: ["Affrontare", "Affrontando", "Affrontato"], en: "Tackling such a long negotiation wasn't easy.", g: 0 },
        { q: "La signora che ___ allo sportello è molto gentile.", a: "lavora", options: ["lavora", "lavorando", "lavorare"], en: "The lady working at the counter is very kind.", g: 0 },
        { q: "Vorrei parlarti prima che tu ___ l'incarico.", a: "accetti", options: ["aver accettato", "accettare", "accetti"], en: "I'd like to talk to you before you accept the post. (informal)", g: 1 },
        { q: "Il sindaco ha approvato il provvedimento senza che i cittadini ne ___ nulla.", a: "sapessero", options: ["sapere", "aver saputo", "sapessero"], en: "The mayor approved the measure without the citizens knowing anything about it.", g: 1 },
        { q: "Dopo ___ la ricerca, ha presentato i risultati al consiglio.", a: "aver svolto", options: ["aver svolto", "svolgere", "svolgendo"], en: "After carrying out the research, she presented the results to the council.", g: 1 },
        { q: "___ il rimborso, mia sorella ha prenotato un altro volo.", a: "Ottenuto", options: ["Ottenuti", "Ottenuta", "Ottenuto"], en: "Having got the refund, my sister booked another flight.", g: 2 },
        { q: "___ le proposte, il consiglio ha scelto la più economica.", a: "Esaminate", options: ["Esaminato", "Esaminati", "Esaminate"], en: "Having examined the proposals, the council chose the cheapest.", g: 2 },
        { q: "___ a Milano, le mie sorelle hanno cercato subito un albergo.", a: "Arrivate", options: ["Arrivata", "Arrivate", "Arrivato"], en: "Once they got to Milan, my sisters immediately looked for a hotel.", g: 2 },
        { q: "Una volta ___ il contratto, dovrete pagare la caparra.", a: "firmato", options: ["firmata", "firmando", "firmato"], en: "Once the contract has been signed, you (plural) will have to pay the deposit.", g: 2 },
        { q: "Tutto ___, il viaggio è andato bene.", a: "sommato", options: ["sommato", "sommata", "sommando"], en: "All things considered, the trip went well.", g: 2 },
        { q: "___ le vacanze, i ragazzi sono tornati in città.", a: "Finite", options: ["Finiti", "Finito", "Finite"], en: "When the holidays were over, the kids went back to the city.", g: 2 },
        { q: "___ gli amici, Matteo è salito sul treno.", a: "Salutati", options: ["Salutato", "Salutati", "Salutate"], en: "Having said goodbye to his friends, Matteo got on the train.", g: 2 }
      ],
      roleplay: {
        scenario: "Your department head wants a concise oral account of a project you have just completed. Describe the steps in order, what you did before and after each stage and what difficulties you overcame.",
        role: "A demanding but fair department head in a Milan company",
        starter: "Buongiorno. Prima di leggere la sua relazione, vorrei sentire da lei come si è svolto il progetto, passo dopo passo."
      },
      culture: "Italian proverbs love these compact forms: 'Fatta la legge, trovato l'inganno' (as soon as a law is made, someone finds the loophole) and 'Sbagliando si impara'. Official documents typically open with strings of absolute participles such as 'Visto l'articolo 3...' and 'Considerato che...'.",
      reading: {
        title: "Dal garage al mercato europeo",
        text: "Pur essendo nata in un garage, oggi la Velobrenta vende biciclette elettriche in dodici Paesi. La sua storia comincia nel 2012, quando tre amici, dopo aver perso il lavoro nella stessa fabbrica, decidono di mettersi in proprio.\n\nNon avendo capitali, i tre cominciano riparando vecchie biciclette e rivendendole online. Raccolti i primi risparmi, progettano un modello pieghevole pensato per chi va al lavoro in treno. Prima di metterlo in vendita, lo danno in prova per sei mesi a cinquanta pendolari, tenendo conto di ogni critica.\n\nLa svolta arriva nel 2016. Presentato a una fiera di Milano, il prototipo attira l'attenzione di un gruppo tedesco. Le trattative durano quasi un anno: i fondatori, pur avendo bisogno di denaro, rifiutano di cedere la maggioranza dell'azienda. Raggiunto finalmente un accordo, ottengono i fondi per aprire un vero stabilimento senza rinunciare all'indipendenza.\n\nNon sono mancati gli ostacoli. Nel 2020, essendo ferme le consegne dall'Asia, la produzione si blocca per tre mesi. Invece di licenziare, i soci scelgono di ridursi lo stipendio. Superata la crisi, l'azienda riparte assumendo venti persone e spostando in Veneto la fabbricazione dei componenti principali.\n\n«Sbagliando si impara», racconta Laura Bortolin, una dei fondatori. «Dopo aver commesso tutti gli errori possibili, abbiamo capito che crescere lentamente non è un difetto». Valutati i risultati degli ultimi anni, è difficile darle torto: il fatturato è triplicato e, nel complesso, i clienti si dichiarano soddisfatti.\n\nIl prossimo obiettivo? Una bicicletta da carico per le consegne in città. Conoscendo i tre amici, ci riusciranno.",
        questions: [
          { q: "Come hanno cominciato i tre amici?", options: ["Riparando e rivendendo biciclette usate", "Lavorando per un gruppo tedesco", "Aprendo un negozio a Milano"], a: 0 },
          { q: "Che cosa hanno fatto prima di vendere il modello pieghevole?", options: ["L'hanno presentato in Asia", "L'hanno dato in prova a dei pendolari", "Hanno chiesto un prestito in banca"], a: 1 },
          { q: "Come si è conclusa la trattativa con il gruppo tedesco?", options: ["I fondatori hanno venduto l'azienda", "Non è stato trovato alcun accordo", "Hanno ottenuto i fondi restando indipendenti"], a: 2 },
          { q: "Come hanno affrontato la crisi del 2020?", options: ["Hanno licenziato venti persone", "Si sono ridotti lo stipendio", "Hanno chiuso lo stabilimento"], a: 1 },
          { q: "In che anno comincia la storia della Velobrenta?", options: ["Nel 2012", "Nel 2016", "Nel 2020"], a: 0 },
          { q: "In quanti Paesi vende oggi la Velobrenta?", options: ["In dodici", "In venti", "In tre"], a: 0 },
          { q: "Per quanto tempo si blocca la produzione nel 2020?", options: ["Per tre mesi", "Per quasi un anno", "Per sei mesi"], a: 0 },
          { q: "Dove spostano la fabbricazione dei componenti principali?", options: ["In Veneto", "A Milano", "In Asia"], a: 0 }
        ]
      },
      writing: {
        prompt: "Write a short formal report for your manager on a course, an event or a business trip you took part in: what was done and in what order, any difficulties, and the results.",
        words: [140, 190],
        model: "Oggetto: relazione sul corso di aggiornamento di Torino\n\nGentile dottoressa Ferri,\ncome richiesto, Le invio una breve relazione sul corso di comunicazione digitale svolto a Torino dal 4 al 6 marzo.\n\nArrivati in sede lunedì mattina, i dodici partecipanti sono stati divisi in tre gruppi. Dopo aver seguito due lezioni teoriche, ogni gruppo ha lavorato a un progetto concreto, analizzando il sito di un'azienda reale e proponendo dei miglioramenti. Terminata questa fase, i risultati sono stati presentati ai docenti.\n\nPur essendo ben organizzato, il corso ha avuto qualche difetto: non avendo ricevuto il materiale in anticipo, abbiamo perso parte della prima mattinata; inoltre, il collegamento a internet non era sempre affidabile.\n\nNel complesso, comunque, l'esito è stato positivo. Tenendo conto di quanto appreso, ritengo che potremmo rinnovare la nostra newsletter senza ricorrere a consulenti esterni. Prima di procedere, vorrei però discuterne con Lei.\n\nResto a disposizione per ulteriori chiarimenti.\n\nCordiali saluti,\nMarco Bianchi"
      },
      speaking: {
        prompt: "Describe, in about a minute, how you organised something (a trip, a move, an event) step by step.",
        points: ["What you had to organise", "The steps, in order", "A difficulty and how you solved it", "The result"],
        model: "L'anno scorso ho organizzato una festa a sorpresa per i quarant'anni di mia sorella. Dopo aver parlato con suo marito, ho scelto una data e ho prenotato un ristorante sul lago. Prima di invitare gli amici, ho controllato che lei non avesse altri impegni. Poi ho chiesto alla sua migliore amica i numeri dei colleghi. Pur avendo poco tempo, sono riuscito a contattare quasi trenta persone. Il problema più grande è arrivato due giorni prima, quando il ristorante ha annullato la prenotazione per un guasto. Non volendo rinunciare, ho chiamato tutti i locali della zona e alla fine ho trovato una sala libera. Arrivata davanti alla porta, mia sorella pensava di cenare soltanto con me. Vedendo tutti i suoi amici, è scoppiata a piangere dalla gioia. Finita la serata, mi ha detto che era stato il regalo più bello della sua vita."
      }
    },
    {
      id: "b2-06",
      title: "A dire il vero",
      subtitle: "Debating, arguing a point and writing an opinion piece",
      goals: [
        "Present and defend an opinion in a structured way",
        "Concede a point, object and set conditions",
        "Use connectives with the correct mood"
      ],
      vocab: [
        ["il dibattito", "debate", "Il dibattito sul lavoro da remoto è tutt'altro che chiuso.", "The debate on remote working is anything but over."],
        ["la tesi", "thesis, position", "La tesi dell'autore è chiara, sebbene non sia del tutto nuova.", "The author's position is clear, although it is not entirely new."],
        ["l'argomentazione", "line of argument", "La sua argomentazione era logica, eppure non mi ha convinto.", "His line of argument was logical, and yet it didn't convince me."],
        ["il punto di vista", "point of view", "Dal mio punto di vista, il problema è soprattutto culturale.", "From my point of view, the problem is above all cultural."],
        ["condividere", "to share (an opinion)", "Non condivido la tua opinione, tuttavia la rispetto.", "I don't share your opinion; however, I respect it."],
        ["obiettare", "to object", "Qualcuno potrebbe obiettare che i costi sono troppo alti.", "Someone might object that the costs are too high."],
        ["confutare", "to refute", "È difficile confutare un ragionamento così rigoroso.", "It is hard to refute such rigorous reasoning."],
        ["convincente", "convincing", "Non ha portato prove convincenti a sostegno della sua idea.", "He brought no convincing evidence in support of his idea."],
        ["il luogo comune", "cliché", "Che gli italiani mangino solo pasta è un luogo comune.", "That Italians eat nothing but pasta is a cliché."],
        ["la disuguaglianza", "inequality", "Le disuguaglianze sociali sono aumentate nonostante la crescita economica.", "Social inequalities have increased despite economic growth."],
        ["il divario", "gap", "Il divario tra Nord e Sud resta uno dei nodi irrisolti del Paese.", "The gap between North and South remains one of the country's unresolved issues."],
        ["sostenibile", "sustainable", "Serve uno sviluppo sostenibile, anziché una crescita a ogni costo.", "We need sustainable development rather than growth at any cost."],
        ["il calo", "drop, decline", "Si registra un forte calo delle nascite; pertanto la popolazione invecchia.", "There is a sharp drop in births; therefore the population is ageing."],
        ["il dato", "figure, piece of data", "I dati confermano che l'occupazione femminile è in aumento.", "The figures confirm that female employment is on the rise."],
        ["il sondaggio", "poll, survey", "Secondo un recente sondaggio, molti italiani leggono meno di un libro all'anno.", "According to a recent poll, many Italians read fewer than one book a year."],
        ["incidere", "to affect, to weigh on", "Il costo degli affitti incide molto sulle scelte dei giovani.", "The cost of rent weighs heavily on young people's choices."],
        ["a mio avviso", "in my view", "A mio avviso, la scuola dovrebbe insegnare a discutere.", "In my view, schools should teach people how to debate."],
        ["mettere in discussione", "to call into question", "Nessuno mette in discussione la sua buona fede.", "Nobody is calling his good faith into question."],
        ["controverso", "controversial", "È una legge controversa, benché sia stata approvata a larga maggioranza.", "It is a controversial law, although it was passed by a large majority."],
        ["d'altro canto", "on the other hand", "Il lavoro da casa fa risparmiare tempo; d'altro canto, può isolare.", "Working from home saves time; on the other hand, it can be isolating."],
        ["in fin dei conti", "when all is said and done", "In fin dei conti, ognuno è responsabile delle proprie scelte.", "When all is said and done, everyone is responsible for their own choices."],
        ["a dire il vero", "to tell the truth", "A dire il vero, non ho ancora un'opinione precisa.", "To tell the truth, I don't have a definite opinion yet."]
      ],
      grammar: [
        {
          h: "Connectives that take the indicative",
          body: "These words link sentences or clauses without affecting the mood of the verb. They are what makes an argument sound structured rather than a string of **ma** and **e**. Note the register: **pertanto** and **bensì** belong mostly to writing and formal speech, while **quindi**, **però** and **invece** are neutral.\n\nTwo traps. **Infatti** does *not* mean 'in fact / actually': it confirms what has just been said ('indeed', 'and sure enough'), whereas to correct or contradict you need **in realtà**. **Bensì** is used only after a negative, to replace what was denied: **non oggi, bensì domani**. **Anziché** is followed by an infinitive.",
          table: [
            ["Connective", "Meaning", "Example"],
            ["tuttavia", "however", "È caro; tuttavia ne vale la pena."],
            ["eppure", "and yet", "Lo sapeva, eppure non ha detto niente."],
            ["pertanto / dunque / quindi", "therefore, so", "Non ci sono fondi; pertanto il progetto è sospeso."],
            ["infatti", "indeed, sure enough", "Era stanco: infatti si è addormentato subito."],
            ["bensì", "but rather (after a negative)", "Non è un costo, bensì un investimento."],
            ["anziché + infinito", "rather than, instead of", "Anziché protestare, proponi qualcosa."],
            ["d'altra parte / d'altro canto", "on the other hand", "È rischioso; d'altra parte non abbiamo scelta."]
          ],
          thead: true,
          tcols: "iei",
          examples: [
            ["Penso, dunque sono.", "I think, therefore I am."],
            ["Tutti lo criticano, eppure continuano a votarlo.", "Everyone criticises him, and yet they keep voting for him."],
            ["Dicevano che avrebbe piovuto, e infatti sta piovendo.", "They said it would rain, and sure enough it is raining."]
          ]
        },
        {
          h: "Conjunctions that require the subjunctive",
          body: "These conjunctions always take the subjunctive, with the tense chosen by the usual sequence of tenses: **Sebbene sia tardi...** / **Sebbene fosse tardi...** The everyday **anche se** means the same as **sebbene** but takes the *indicative*, which is where English speakers get confused: **anche se è tardi**, but **sebbene sia tardi**.\n\nIn **a meno che non** the **non** has no negative meaning; it is simply part of the expression: **a meno che non piova** = unless it rains. **Nonostante** can also be followed directly by a noun, meaning 'despite': **nonostante la pioggia**. **Qualora** is the formal 'should...' of letters and notices, usually with the imperfect subjunctive.",
          table: [
            ["Conjunction", "Meaning", "Example"],
            ["sebbene / benché / nonostante", "although", "Sebbene sia giovane, ha molta esperienza."],
            ["purché / a patto che / a condizione che", "provided that", "Vengo, purché non si faccia tardi."],
            ["a meno che non", "unless", "Partiamo alle sei, a meno che non ci sia sciopero."],
            ["qualora / nel caso in cui", "should, in the event that", "Qualora cambiasse idea, mi chiami."],
            ["affinché", "so that", "Lo ripeto affinché sia chiaro a tutti."],
            ["senza che", "without (someone doing)", "È uscito senza che nessuno se ne accorgesse."]
          ],
          thead: true,
          tcols: "iei",
          examples: [
            ["Benché avesse ragione, nessuno gli ha dato retta.", "Although he was right, nobody paid any attention to him."],
            ["Accetto l'incarico, a patto che mi diate carta bianca.", "I accept the job, provided you give me a free hand."],
            ["Anche se non sono d'accordo, capisco il tuo punto di vista.", "Even though I don't agree, I understand your point of view."]
          ]
        },
        {
          h: "Building an argument",
          body: "An Italian opinion piece or a contribution to a debate follows a recognisable path: state your position, give your reasons in order, concede what is true in the opposite view, then conclude. Each step has its own signposts.\n\nRemember that verbs of opinion take the subjunctive (**Ritengo che sia necessario**), while statements of certainty do not (**È evidente che i dati sono chiari**). The classic concession is **È vero che...**, **tuttavia...**",
          table: [
            ["Stating a view", "a mio avviso, ritengo che, sono convinto che"],
            ["Ordering reasons", "innanzitutto, in primo luogo, inoltre, infine"],
            ["Conceding", "è vero che..., certo, senza dubbio"],
            ["Objecting", "tuttavia, eppure, d'altra parte, resta il fatto che"],
            ["Concluding", "in conclusione, in fin dei conti, pertanto"]
          ],
          tcols: "ei",
          examples: [
            ["Innanzitutto, bisogna distinguere i fatti dalle opinioni.", "First of all, we need to distinguish facts from opinions."],
            ["È vero che costa di più; resta il fatto che dura il doppio.", "It is true that it costs more; the fact remains that it lasts twice as long."],
            ["Ritengo che la proposta sia valida, purché venga finanziata.", "I believe the proposal is sound, provided that it is funded."]
          ]
        }
      ],
      phrases: [
        ["Sebbene sia tardi, vorrei aggiungere una cosa.", "Although it's late, I'd like to add one thing."],
        ["Vengo anch'io, purché non si parli di politica.", "I'll come too, as long as nobody talks about politics."],
        ["A meno che non piova, mangiamo fuori.", "Unless it rains, we'll eat outside."],
        ["Non è pigro, bensì stanco.", "He isn't lazy, but rather tired."],
        ["Ha studiato molto, eppure non ha passato l'esame.", "She studied a lot, and yet she didn't pass the exam."],
        ["Qualora ci fossero problemi, mi chiami pure.", "Should there be any problems, do call me."],
        ["Preferisco camminare anziché prendere la macchina.", "I prefer to walk rather than take the car."],
        ["I dati sono chiari; pertanto bisogna agire.", "The figures are clear; therefore we must act."],
        ["Nonostante la pioggia, il dibattito è proseguito.", "Despite the rain, the debate went on."],
        ["A dire il vero, non sono d'accordo.", "To tell the truth, I don't agree."],
        ["A mio avviso, il problema è un altro.", "In my view, the problem is something else."],
        ["Condivido in parte la tua tesi.", "I partly share your position."],
        ["Nessuno ha confutato i suoi dati.", "Nobody has refuted his figures."],
        ["Il sondaggio mette in discussione molti luoghi comuni.", "The poll calls many clichés into question."],
        ["La crisi incide soprattutto sulle famiglie.", "The crisis weighs above all on families."],
        ["Questo dato mi sembra poco convincente.", "This figure doesn't seem very convincing to me."]
      ],
      dialogue: {
        title: "Un centro senza auto?",
        setting: "At a neighbourhood meeting, Giorgia and Stefano, who owns a shop, argue about closing the town centre to traffic.",
        lines: [
          ["Giorgia", "A mio avviso, il centro andrebbe chiuso al traffico: l'aria è irrespirabile e i dati lo confermano.", "In my view, the centre should be closed to traffic: the air is unbreathable and the figures confirm it."],
          ["Stefano", "Capisco il tuo punto di vista, tuttavia chi ha un negozio come me rischia di perdere metà dei clienti.", "I understand your point of view; however, anyone with a shop like me risks losing half their customers."],
          ["Giorgia", "Eppure nelle città che l'hanno fatto le vendite sono aumentate, non diminuite. La gente passeggia più volentieri dove non ci sono macchine.", "And yet in the cities that have done it sales have gone up, not down. People are happier to stroll where there are no cars."],
          ["Stefano", "Può darsi, sebbene io abbia qualche dubbio. Non tutti abitano vicino a una fermata dell'autobus.", "Maybe, although I have my doubts. Not everyone lives near a bus stop."],
          ["Giorgia", "Certo, e infatti la chiusura avrebbe senso solo purché si potenziassero i mezzi pubblici.", "Of course, and indeed the closure would only make sense provided public transport were improved."],
          ["Stefano", "Ecco, su questo siamo d'accordo. Ma a meno che il Comune non trovi i fondi, resterà tutto sulla carta.", "There, on that we agree. But unless the council finds the funds, it will all stay on paper."],
          ["Giorgia", "I fondi ci sarebbero, qualora si decidesse di far pagare l'ingresso a chi viene da fuori, come a Milano.", "The funds would be there, should they decide to charge people coming in from outside, as in Milan."],
          ["Stefano", "Quindi, anziché aiutare i commercianti, mettiamo un'altra tassa? Non mi sembra una grande idea.", "So instead of helping shopkeepers, we bring in another tax? That doesn't strike me as a great idea."],
          ["Giorgia", "Non è una tassa, bensì un contributo a carico di chi inquina. E poi i residenti non pagherebbero.", "It isn't a tax, but rather a contribution paid by those who pollute. And besides, residents wouldn't pay."],
          ["Stefano", "D'accordo, ma nonostante le buone intenzioni, temo che a rimetterci saranno i piccoli negozi.", "All right, but despite the good intentions, I'm afraid it will be the small shops that lose out."],
          ["Giorgia", "Allora facciamo così: sei mesi di prova, dopodiché si valutano i risultati.", "Then let's do this: a six-month trial, after which the results are assessed."],
          ["Stefano", "In fin dei conti, mi sembra un compromesso ragionevole. Purché sia davvero una prova!", "When all is said and done, that seems a reasonable compromise to me. Provided it really is a trial!"]
        ],
        questions: [
          { q: "What is Stefano mainly worried about?", options: ["Losing customers", "Air pollution", "Higher rents"], a: 0 },
          { q: "Under what condition does Giorgia say the closure makes sense?", options: ["If shopkeepers are paid compensation", "If residents pay an entry fee", "If public transport is improved"], a: 2 },
          { q: "What compromise do they reach?", options: ["Closing the centre only at weekends", "A six-month trial followed by an assessment", "A new tax on shops"], a: 1 },
          { q: "According to Giorgia, what happened to sales in cities that closed their centre to traffic?", options: ["They went down", "They stayed the same", "They went up"], a: 2 },
          { q: "Which city does Giorgia mention as one that already charges people driving in from outside?", options: ["Milan", "Turin", "Rome"], a: 0 },
          { q: "How does Giorgia describe the entry charge?", options: ["A fee paid by shopkeepers", "A contribution paid by those who pollute", "A tax on all residents"], a: 1 }
        ]
      },
      drills: [
        { q: "___ fosse molto stanco, è rimasto fino alla fine.", a: "Sebbene", options: ["Anche se", "Sebbene", "Tuttavia"], en: "Although he was very tired, he stayed until the end.", g: 1 },
        { q: "Ti presto la macchina, ___ tu me la riporti entro sera.", a: "purché", options: ["bensì", "eppure", "purché"], en: "I'll lend you the car, provided you bring it back by this evening.", g: 1 },
        { q: "Non andremo in montagna, a meno che non ___ bel tempo.", a: "faccia", options: ["fa", "farà", "faccia"], en: "We won't go to the mountains unless the weather is good.", g: 1 },
        { q: "Non ha chiamato ieri, ___ stamattina.", a: "bensì", options: ["bensì", "eppure", "pertanto"], en: "He didn't call yesterday, but rather this morning.", g: 0 },
        { q: "Anche se ___ poco, è sempre generoso con tutti.", a: "guadagna", options: ["guadagni", "guadagna", "guadagnasse"], en: "Even though he earns little, he is always generous with everyone.", g: 1 },
        { q: "Il volo è stato cancellato; ___ dovremo partire domani.", a: "pertanto", options: ["eppure", "pertanto", "sebbene"], en: "The flight has been cancelled; therefore we will have to leave tomorrow.", g: 0 },
        { q: "___ avesse bisogno di ulteriori informazioni, non esiti a contattarci.", a: "Qualora", options: ["Purché", "Nonostante", "Qualora"], en: "Should you need any further information, do not hesitate to contact us.", g: 1 },
        { q: "Ha tutto ciò che desidera, ___ non è felice.", a: "eppure", options: ["dunque", "infatti", "eppure"], en: "He has everything he wants, and yet he isn't happy.", g: 0 },
        { q: "___ lamentarti, potresti darmi una mano.", a: "Anziché", options: ["Anziché", "Bensì", "Benché"], en: "Instead of complaining, you could give me a hand.", g: 0 },
        { q: "Nonostante ___ da ore, la manifestazione è continuata.", a: "piovesse", options: ["pioveva", "piovesse", "piova"], en: "Although it had been raining for hours, the demonstration went on.", g: 1 },
        { q: "Diceva di essere un esperto, e ___ ha risolto il problema in cinque minuti.", a: "infatti", options: ["tuttavia", "infatti", "anziché"], en: "He said he was an expert, and sure enough he solved the problem in five minutes.", g: 0 },
        { q: "Te lo spiego di nuovo affinché tutto ___ chiaro.", a: "sia", options: ["è", "sarebbe", "sia"], en: "I'll explain it to you again so that everything is clear.", g: 1 },
        { q: "Verrò alla riunione, a meno che non ___ un imprevisto.", a: "ci sia", options: ["c'è", "ci sia", "ci sarà"], en: "I'll come to the meeting, unless something unexpected comes up.", g: 1 },
        { q: "Non è un problema economico, ___ politico.", a: "bensì", options: ["anziché", "purché", "bensì"], en: "It isn't an economic problem, but rather a political one.", g: 0 },
        { q: "___ la crisi, l'azienda ha assunto dieci persone.", a: "Nonostante", options: ["Sebbene", "Nonostante", "Benché"], en: "Despite the crisis, the company has taken on ten people.", g: 1 },
        { q: "Parla più forte, ___ tutti possano sentirti.", a: "affinché", options: ["affinché", "sebbene", "anziché"], en: "Speak up, so that everyone can hear you.", g: 1 },
        { q: "Potete uscire, a patto che ___ prima di mezzanotte.", a: "torniate", options: ["tornate", "tornerete", "torniate"], en: "You can go out, provided you are back before midnight.", g: 1 },
        { q: "Aveva promesso di aiutarci; ___, non si è fatto vedere.", a: "tuttavia", options: ["infatti", "tuttavia", "pertanto"], en: "He had promised to help us; however, he didn't show up.", g: 0 },
        { q: "Benché ___ ragione, nessuno la ascoltava.", a: "avesse", options: ["aveva", "abbia", "avesse"], en: "Although she was right, nobody listened to her.", g: 1 },
        { q: "È uscito di casa senza che i genitori se ne ___.", a: "accorgessero", options: ["accorgevano", "accorgessero", "accorgono"], en: "He left the house without his parents noticing.", g: 1 },
        { q: "___ prendere l'aereo, quest'anno andremo in treno.", a: "Anziché", options: ["Bensì", "Qualora", "Anziché"], en: "Instead of flying, this year we'll go by train.", g: 0 },
        { q: "Tutti pensano che sia un problema nuovo; ___ se ne discute da anni.", a: "in realtà", options: ["infatti", "in realtà", "pertanto"], en: "Everyone thinks it is a new problem; actually, it has been discussed for years.", g: 0 },
        { q: "Questa macchina inquina poco; ___, costa molto.", a: "d'altra parte", options: ["infatti", "d'altra parte", "anziché"], en: "This car pollutes little; on the other hand, it costs a lot.", g: 0 },
        { q: "Il sondaggio è stato fatto su poche persone, ___ i dati non sono molto attendibili.", a: "quindi", options: ["anziché", "eppure", "quindi"], en: "Only a few people were polled, so the figures are not very reliable.", g: 0 },
        { q: "Sembrava sicuro di sé; ___ non aveva preparato niente.", a: "in realtà", options: ["anziché", "infatti", "in realtà"], en: "He seemed sure of himself; actually, he hadn't prepared anything.", g: 0 },
        { q: "Il sondaggio conferma che sempre più giovani ___ all'estero.", a: "si trasferiscono", options: ["si trasferiscono", "si trasferiscano", "trasferirsi"], en: "The poll confirms that more and more young people are moving abroad.", g: 2 },
        { q: "___, il governo dovrebbe ascoltare di più i cittadini.", a: "A mio avviso", options: ["Eppure", "Infine", "A mio avviso"], en: "In my view, the government should listen to citizens more.", g: 2 },
        { q: "___ che il governo debba fare di più contro le disuguaglianze.", a: "Ritengo", options: ["Ritengo", "È vero", "Resta il fatto"], en: "I believe the government must do more against inequality.", g: 2 },
        { q: "Sono ___ che servano più fondi per i mezzi pubblici.", a: "convinto", options: ["convinto", "vero", "evidente"], en: "I am convinced that more funds are needed for public transport.", g: 2 },
        { q: "___, vorrei chiarire che non sono contrario alla proposta.", a: "Innanzitutto", options: ["In conclusione", "Innanzitutto", "Eppure"], en: "First of all, I would like to make clear that I am not against the proposal.", g: 2 },
        { q: "Il progetto è troppo caro; ___, non tiene conto di chi abita in periferia.", a: "inoltre", options: ["bensì", "anziché", "inoltre"], en: "The project is too expensive; moreover, it doesn't take into account those who live on the outskirts.", g: 2 },
        { q: "Parlerò prima dei costi, poi dei vantaggi e, ___, delle possibili soluzioni.", a: "infine", options: ["infatti", "eppure", "infine"], en: "I will talk first about the costs, then about the advantages and, finally, about the possible solutions.", g: 2 },
        { q: "___ che le energie rinnovabili costano ancora molto; tuttavia, i vantaggi sono evidenti.", a: "È vero", options: ["È vero", "Ritengo", "A mio avviso"], en: "It is true that renewable energy still costs a lot; however, the advantages are obvious.", g: 2 },
        { q: "___, nessuno vuole pagare più tasse; ma senza fondi la città non può cambiare.", a: "Certo", options: ["Certo", "Infine", "Pertanto"], en: "Of course, nobody wants to pay more taxes; but without funds the city cannot change.", g: 2 },
        { q: "La tua argomentazione è ___ convincente, ma non risponde alla mia domanda.", a: "senza dubbio", options: ["anziché", "eppure", "senza dubbio"], en: "Your line of argument is undoubtedly convincing, but it doesn't answer my question.", g: 2 },
        { q: "Il ragionamento è rigoroso; ___, parte da un presupposto sbagliato.", a: "tuttavia", options: ["inoltre", "tuttavia", "infatti"], en: "The reasoning is rigorous; however, it starts from a wrong assumption.", g: 2 },
        { q: "Sarà anche una legge giusta; ___ che nessuno la rispetta.", a: "resta il fatto", options: ["innanzitutto", "a mio avviso", "resta il fatto"], en: "It may well be a fair law; the fact remains that nobody respects it.", g: 2 }
      ],
      roleplay: {
        scenario: "You are taking part in a debate evening at a cultural association. Defend your opinion on whether social media should be banned for under-sixteens, concede at least one point to your opponent and try to reach a compromise.",
        role: "A sharp but fair debating partner in Turin who takes the opposite view to yours",
        starter: "Stasera discutiamo di un tema controverso: secondo me i social andrebbero vietati ai minori di sedici anni. Lei che cosa ne pensa?"
      },
      culture: "Italian students are trained to write a 'testo argomentativo' with thesis, counter-thesis and conclusion, and varied connectives are considered a mark of good style: repeating 'ma' and 'però' in a formal text looks careless. Beware of 'infatti': it never introduces a correction, only a confirmation.",
      reading: {
        title: "La settimana corta: utopia o buon senso?",
        text: "Da qualche anno si discute della possibilità di lavorare quattro giorni anziché cinque, a parità di stipendio. A mio avviso, è una proposta che merita di essere presa sul serio, sebbene non sia priva di rischi.\n\nInnanzitutto, i dati. Nei Paesi in cui la settimana corta è stata sperimentata, la produttività non è diminuita; in molti casi, anzi, è aumentata. Chi riposa di più, infatti, sbaglia di meno e si ammala più raramente. Inoltre, un giorno libero in più permetterebbe a tante persone di occuparsi dei figli o dei genitori anziani senza rinunciare alla carriera, riducendo così il divario tra uomini e donne.\n\nQualcuno potrebbe obiettare che non tutti i lavori sono uguali. È vero: un ospedale o un ristorante non possono chiudere il venerdì. Tuttavia, nessuno sostiene che la riforma debba essere identica per tutti; si tratterebbe piuttosto di distribuire diversamente i turni, purché vengano assunte nuove persone. D'altro canto, proprio qui sta il punto debole: per le piccole imprese i costi potrebbero incidere molto, a meno che lo Stato non intervenga con degli incentivi.\n\nC'è poi un luogo comune da confutare, cioè che lavorare meno significhi impegnarsi meno. La storia dimostra il contrario: quando, un secolo fa, si passò alle otto ore al giorno, molti prevedevano un disastro; eppure l'economia continuò a crescere.\n\nIn conclusione, ritengo che la settimana corta non sia un regalo ai pigri, bensì un investimento sulla qualità della vita e del lavoro. Non risolverà ogni problema; pertanto andrebbe introdotta per gradi, valutandone i risultati. Ma, in fin dei conti, rifiutarla senza nemmeno provarla sarebbe l'errore più grande.",
        questions: [
          { q: "Qual è la posizione dell'autore?", options: ["È favorevole, pur riconoscendo dei rischi", "È del tutto contrario", "Non esprime un'opinione"], a: 0 },
          { q: "Che cosa è successo dove la settimana corta è stata sperimentata?", options: ["Gli stipendi sono diminuiti", "La produttività non è calata", "Molte aziende hanno chiuso"], a: 1 },
          { q: "Qual è il punto debole della proposta?", options: ["I lavoratori non la vogliono", "Gli ospedali dovrebbero chiudere il venerdì", "I costi per le piccole imprese"], a: 2 },
          { q: "Perché l'autore ricorda il passaggio alle otto ore?", options: ["Per mostrare che le previsioni negative erano sbagliate", "Per dire che un secolo fa si lavorava meglio", "Per criticare i sindacati"], a: 0 },
          { q: "Che cosa permetterebbe a tante persone un giorno libero in più?", options: ["Fare un secondo lavoro", "Occuparsi dei figli o dei genitori anziani", "Viaggiare più spesso"], a: 1 },
          { q: "Quale divario potrebbe ridursi, secondo l'autore?", options: ["Tra uomini e donne", "Tra giovani e anziani", "Tra Nord e Sud"], a: 0 },
          { q: "Come si potrebbe applicare la riforma dove non si può chiudere un giorno, per esempio in un ospedale?", options: ["Facendo lavorare solo i più giovani", "Distribuendo diversamente i turni", "Riducendo gli stipendi"], a: 1 },
          { q: "Quale luogo comune vuole confutare l'autore?", options: ["Che le piccole imprese non paghino le tasse", "Che lavorare meno significhi impegnarsi meno", "Che gli italiani lavorino troppo"], a: 1 }
        ]
      },
      writing: {
        prompt: "Write an opinion piece for a local newspaper on the statement 'Tourism does more harm than good to historic cities'. State your view, give your reasons, concede a counter-argument and conclude.",
        words: [140, 190],
        model: "Il turismo: risorsa o condanna?\n\nSi dice spesso che il turismo di massa stia distruggendo le città d'arte. A mio avviso, il problema non è il turismo in sé, bensì il modo in cui viene gestito.\n\nInnanzitutto, è innegabile che i visitatori portino ricchezza: senza di loro molti musei, alberghi e ristoranti chiuderebbero. Inoltre, il contatto con persone di altri Paesi arricchisce anche chi le accoglie.\n\nÈ vero, tuttavia, che in certi centri storici gli affitti sono diventati così alti che i residenti sono costretti a trasferirsi altrove. Le botteghe lasciano il posto ai negozi di souvenir, e la città rischia di trasformarsi in un parco divertimenti. Sebbene i sindaci lo sappiano da anni, poco è stato fatto.\n\nRitengo pertanto che servano regole chiare: un numero massimo di visitatori nei periodi più affollati e limiti agli affitti brevi, purché parte dei guadagni venga investita in case per i residenti.\n\nIn conclusione, il turismo può restare una risorsa, a meno che non si continui a considerarlo soltanto una fonte di denaro."
      },
      speaking: {
        prompt: "Give your opinion, in about a minute, on working from home: should people be free to work remotely whenever they like?",
        points: ["Your position", "Two reasons that support it", "A counter-argument you accept", "Your conclusion"],
        model: "A mio avviso, il lavoro da casa è una grande conquista, purché non diventi un obbligo. Innanzitutto, permette di risparmiare il tempo e il denaro che si spendono per gli spostamenti. Inoltre, chi ha figli piccoli riesce a organizzare meglio la giornata. D'altro canto, capisco chi sostiene che in ufficio nascono più idee. È vero che davanti a uno schermo è difficile conoscere davvero i colleghi. Sebbene io lavori bene da solo, ogni tanto sento la mancanza di una pausa caffè in compagnia. Ritengo pertanto che la soluzione migliore sia un sistema misto, con due o tre giorni in sede. Ogni azienda dovrebbe decidere insieme ai dipendenti, anziché imporre una regola uguale per tutti. In fin dei conti, quello che conta non è dove si lavora, bensì come si lavora."
      }
    },
    {
      id: "b2-07",
      title: "Ce la faccio!",
      subtitle: "Everyday idiomatic speech",
      goals: [
        "Say that you have something done or make / let someone do something",
        "Use idiomatic pronominal verbs such as farcela and andarsene",
        "Deal with household problems and tradespeople"
      ],
      vocab: [
        ["farcela", "to manage, to make it", "Non ti preoccupare, ce la faccio da solo.", "Don't worry, I can manage on my own."],
        ["andarsene", "to leave, to go away", "Me ne vado: qui non mi ascolta nessuno.", "I'm leaving: nobody listens to me here."],
        ["cavarsela", "to get by, to cope", "Con l'inglese me la cavo, ma il tedesco è un disastro.", "I get by in English, but my German is a disaster."],
        ["prendersela", "to take offence, to get upset", "Non te la prendere, stavo solo scherzando.", "Don't take offence, I was only joking."],
        ["fregarsene", "not to give a damn (colloquial)", "Dice che se ne frega del giudizio degli altri.", "He says he doesn't give a damn what other people think."],
        ["metterci", "to take (time, with a personal subject)", "Quanto ci metti ad arrivare in ufficio?", "How long does it take you to get to the office?"],
        ["volerci", "to be needed, to take (impersonal)", "Ci vogliono tre ore per arrivare a Napoli in macchina.", "It takes three hours to get to Naples by car."],
        ["tenerci", "to care about, to be keen", "Ci tengo molto a questa amicizia.", "This friendship matters a lot to me."],
        ["smetterla", "to cut it out", "Smettila di lamentarti e dammi una mano!", "Stop complaining and give me a hand!"],
        ["sentirsela", "to feel up to", "Non me la sento di guidare con questa nebbia.", "I don't feel up to driving in this fog."],
        ["avercela con", "to be angry with", "Perché ce l'hai con me? Che cosa ti ho fatto?", "Why are you angry with me? What have I done to you?"],
        ["rimetterci", "to lose out", "Se vendiamo adesso, ci rimettiamo un sacco di soldi.", "If we sell now, we'll lose a pile of money."],
        ["l'idraulico", "plumber", "Ho fatto venire l'idraulico perché perdeva il lavandino.", "I got the plumber to come because the sink was leaking."],
        ["il guasto", "fault, breakdown", "C'è stato un guasto alla linea e i treni sono fermi.", "There has been a fault on the line and the trains are at a standstill."],
        ["il preventivo", "quote, estimate", "Prima di decidere, fatti fare un preventivo scritto.", "Before deciding, get a written quote done."],
        ["la bolletta", "utility bill", "Questo mese la bolletta della luce è salatissima.", "This month's electricity bill is sky-high."],
        ["la caldaia", "boiler", "Bisogna far controllare la caldaia una volta all'anno.", "You need to have the boiler checked once a year."],
        ["la seccatura", "nuisance, hassle", "Rifare tutti i documenti è una bella seccatura.", "Having all the paperwork redone is a real hassle."],
        ["la faccenda", "matter, chore", "Ho un paio di faccende da sbrigare in centro.", "I have a couple of things to sort out in town."],
        ["arrangiarsi", "to make do", "Non c'era il forno, così ci siamo arrangiati con una padella.", "There was no oven, so we made do with a frying pan."],
        ["combinare", "to get done, to get up to", "Oggi non ho combinato niente: mi hanno interrotto di continuo.", "I got nothing done today: I was interrupted constantly."]
      ],
      grammar: [
        {
          h: "Causative fare + infinitive",
          body: "**Fare** + infinitive means *to have something done* or *to make someone do something*. The two verbs form a single block: nouns come *after* the infinitive, and pronouns go *before* fare (or attach to it when it is an infinitive, gerund or imperative: **Fammi vedere!**). English word order is the main trap: 'I had the car repaired' is **Ho fatto riparare la macchina**, never 'ho avuto la macchina riparata'.\n\nIf the infinitive has its own direct object, the person who does the action becomes an indirect object with **a**: **Faccio leggere la lettera a Marco** → **Gliela faccio leggere**. The person doing the work can also be introduced by **da**: **dal meccanico**. **Farsi** + infinitive (auxiliary *essere*) is used when you have something done for or to yourself: **Mi sono fatta tagliare i capelli**.",
          table: [
            ["Ho fatto riparare la macchina.", "I had the car repaired."],
            ["L'ho fatta riparare dal meccanico.", "I had it repaired by the mechanic."],
            ["Faccio studiare i ragazzi. → Li faccio studiare.", "I make the kids study. → I make them study."],
            ["Faccio scrivere la mail a Sara. → Gliela faccio scrivere.", "I get Sara to write the email. → I get her to write it."],
            ["Mi sono fatto fare un preventivo.", "I got a quote done (for myself)."],
            ["Fammi sapere! / Fammelo vedere!", "Let me know! / Show it to me!"]
          ],
          tcols: "ie",
          examples: [
            ["Questo film mi ha fatto piangere.", "This film made me cry."],
            ["Devo farmi rinnovare il passaporto.", "I need to get my passport renewed."],
            ["Non farmi aspettare, per favore.", "Don't keep me waiting, please."]
          ]
        },
        {
          h: "Lasciare + infinitive",
          body: "**Lasciare** + infinitive means *to let, to allow* and behaves exactly like causative fare: pronouns go before lasciare or attach to its imperative, infinitive or gerund. **Lasciami parlare!** = Let me speak! Useful fixed phrases are **lascia stare** and **lascia perdere** (leave it, forget it).\n\n**Lasciarsi** + infinitive means to let something happen to oneself: **lasciarsi convincere** (to let oneself be persuaded), **lasciarsi andare** (to let oneself go). You can also say **lasciare che** + subjunctive: **Lascia che ti spieghi**.",
          table: [
            ["Lasciami finire!", "Let me finish!"],
            ["I suoi non la lasciano uscire.", "Her parents don't let her go out."],
            ["Lascia perdere, non importa.", "Forget it, it doesn't matter."],
            ["Mi sono lasciato convincere.", "I let myself be talked into it."],
            ["Lascia che ti aiuti.", "Let me help you."]
          ],
          tcols: "ie",
          examples: [
            ["Non lo lasciano mai parlare.", "They never let him speak."],
            ["Lasciatemi pensare un attimo.", "Let me think for a moment."],
            ["Ha lasciato cadere il discorso.", "She let the subject drop."]
          ]
        },
        {
          h: "Idiomatic pronominal verbs",
          body: "These verbs carry built-in particles (**ci**, **la**, **ne**, **si**) that change the meaning of the base verb. Conjugate the verb as usual and keep the particles in front: **ci** becomes **ce** before **la**, and **si** follows the subject (**me ne vado, te ne vai, se ne va**). With **la** the past participle is feminine: **ce l'ho fatta**, **me la sono cavata**. Verbs containing **si** take *essere*; **farcela** takes *avere*.\n\nKeep **metterci** and **volerci** apart. **Metterci** has a personal subject: **Io ci metto un'ora**. **Volerci** is impersonal, agrees with the thing needed and takes *essere*: **Ci vuole un'ora**, **ci vogliono due ore**, **ci sono volute due ore**. Saying 'io ci voglio un'ora' is a classic mistake.",
          table: [
            ["Verb", "Meaning", "Present", "Passato prossimo"],
            ["farcela", "to manage", "ce la faccio", "ce l'ho fatta"],
            ["andarsene", "to leave", "me ne vado", "me ne sono andato/a"],
            ["cavarsela", "to get by", "me la cavo", "me la sono cavata"],
            ["prendersela", "to take offence", "me la prendo", "me la sono presa"],
            ["fregarsene", "not to care (colloquial)", "me ne frego", "me ne sono fregato/a"],
            ["metterci", "to take (time)", "ci metto un'ora", "ci ho messo un'ora"],
            ["volerci", "to be needed", "ci vuole / ci vogliono", "c'è voluto / ci sono voluti"],
            ["tenerci", "to care", "ci tengo", "ci ho tenuto"],
            ["smetterla", "to cut it out", "la smetto", "l'ho smessa"],
            ["avercela con", "to be angry with", "ce l'ho con te", "ce l'ho avuta con te"]
          ],
          thead: true,
          tcols: ["eeei", "ieii", "ieii", "ieii", "ieii", "ieii", "ieii", "ieii", "ieii", "ieii", "ieii"],
          examples: [
            ["Alla fine ce l'abbiamo fatta!", "We made it in the end!"],
            ["Se n'è andata senza dire niente.", "She left without saying anything."],
            ["Ci sono voluti sei mesi per avere il permesso.", "It took six months to get the permit."],
            ["Non prendertela: non ce l'ha con te.", "Don't take it personally: he isn't angry with you."]
          ]
        }
      ],
      phrases: [
        ["Non ce la faccio più!", "I can't take it any more!"],
        ["Me ne vado, ne ho abbastanza.", "I'm leaving, I've had enough."],
        ["Non te la prendere, non l'ha fatto apposta.", "Don't take offence, he didn't do it on purpose."],
        ["Ci ho messo tre ore a finire.", "It took me three hours to finish."],
        ["Ci vuole pazienza con i bambini.", "You need patience with children."],
        ["Smettila di farmi ridere!", "Stop making me laugh!"],
        ["Devo far riparare la lavatrice.", "I need to have the washing machine repaired."],
        ["Lasciami finire, per favore.", "Let me finish, please."],
        ["Me la sono cavata con poco.", "I got off lightly."],
        ["Fammi sapere se ce la fai.", "Let me know if you can make it."],
        ["Ho chiamato l'idraulico per un guasto in bagno.", "I called the plumber about a fault in the bathroom."],
        ["Per riparare la porta ci sono volute due settimane.", "It took two weeks to repair the door."],
        ["Stamattina ho sbrigato tutte le faccende di casa.", "This morning I got all the housework done."],
        ["Mia nonna ci tiene tanto al suo giardino.", "My grandmother really cares about her garden."],
        ["Con quell'affitto ci ho rimesso molti soldi.", "I lost a lot of money on that rent."],
        ["Senza macchina ci arrangiamo con l'autobus.", "Without a car, we make do with the bus."]
      ],
      dialogue: {
        title: "La caldaia rotta",
        setting: "Flatmates Sofia and Andrea are dealing with a broken boiler and an unhelpful landlord.",
        lines: [
          ["Sofia", "Andrea, la caldaia è di nuovo spenta. Io non ce la faccio più a fare la doccia fredda!", "Andrea, the boiler is off again. I can't stand having cold showers any more!"],
          ["Andrea", "Lo so, lo so. Ho già chiamato il padrone di casa: dice che la fa controllare lunedì.", "I know, I know. I've already called the landlord: he says he'll have it checked on Monday."],
          ["Sofia", "Lunedì? Ma allora se ne frega proprio! Fatti dare almeno il numero del tecnico.", "Monday? So he really doesn't give a damn! At least get him to give you the engineer's number."],
          ["Andrea", "Me lo sono fatto mandare stamattina. Il tecnico però dice che ci vogliono almeno tre giorni per il pezzo di ricambio.", "I got him to send it to me this morning. But the engineer says it takes at least three days for the spare part."],
          ["Sofia", "Tre giorni! E nel frattempo come ce la caviamo?", "Three days! And how do we cope in the meantime?"],
          ["Andrea", "Ci arrangiamo: ho chiesto a Paola e ci lascia usare il suo bagno.", "We'll make do: I asked Paola and she's letting us use her bathroom."],
          ["Sofia", "Meno male. Scusa se me la prendo con te, lo so che non è colpa tua.", "Thank goodness. Sorry for taking it out on you, I know it's not your fault."],
          ["Andrea", "Figurati, non me la prendo. Piuttosto, ci tengo che stavolta la riparazione la paghi lui.", "Don't worry, I'm not offended. More to the point, I'm determined that this time he pays for the repair."],
          ["Sofia", "Giusto. L'ultima volta ci abbiamo rimesso duecento euro. Faglielo presente quando lo senti.", "Right. Last time we were two hundred euros out of pocket. Point that out to him when you speak to him."],
          ["Andrea", "Tranquilla, gli faccio firmare un foglio. Adesso però smettila di preoccuparti e lasciami finire di cucinare.", "Relax, I'll get him to sign a piece of paper. But now stop worrying and let me finish cooking."],
          ["Sofia", "Va bene, me ne vado in camera. Quanto ci metti?", "All right, I'm off to my room. How long will you be?"],
          ["Andrea", "Dieci minuti. Ce la fai ad apparecchiare, intanto?", "Ten minutes. Can you manage to lay the table in the meantime?"]
        ],
        questions: [
          { q: "When does the landlord say he will have the boiler checked?", options: ["Tomorrow morning", "On Monday", "In three days"], a: 1 },
          { q: "How will Sofia and Andrea manage in the meantime?", options: ["They will use Paola's bathroom", "They will go to a hotel", "They will heat water on the stove"], a: 0 },
          { q: "What is Andrea determined about?", options: ["Moving to another flat", "Fixing the boiler himself", "Making the landlord pay for the repair"], a: 2 },
          { q: "What does Sofia tell Andrea to get from the landlord at least?", options: ["A new boiler", "A discount on the rent", "The technician's number"], a: 2 },
          { q: "How much money did they lose last time?", options: ["Two hundred euros", "Three hundred euros", "One hundred euros"], a: 0 },
          { q: "Why does Sofia apologise to Andrea?", options: ["For taking it out on him", "For forgetting to pay the bill", "For arriving late"], a: 0 }
        ]
      },
      drills: [
        { q: "Ho ___ riparare il computer da un tecnico.", a: "fatto", options: ["avuto", "fatto", "messo"], en: "I had the computer repaired by a technician.", g: 0 },
        { q: "La macchina è dal meccanico: ___ faccio controllare prima del viaggio.", a: "la", options: ["le", "lo", "la"], en: "The car is at the garage: I'm having it checked before the trip.", g: 0 },
        { q: "È un esame difficile, ma sono sicura che ce la ___.", a: "farai", options: ["farai", "andrai", "metterai"], en: "It's a hard exam, but I'm sure you'll make it.", g: 2 },
        { q: "Quanto tempo ci ___ per ottenere il passaporto?", a: "vuole", options: ["mette", "vuole", "vogliono"], en: "How long does it take to get a passport?", g: 2 },
        { q: "Di solito io ci ___ venti minuti per andare al lavoro.", a: "metto", options: ["voglio", "vuole", "metto"], en: "It usually takes me twenty minutes to get to work.", g: 2 },
        { q: "Era tardi, così ce ne ___ senza salutare.", a: "siamo andati", options: ["abbiamo andato", "siamo andati", "andiamo"], en: "It was late, so we left without saying goodbye.", g: 2 },
        { q: "Non ___ prendere: era solo una battuta.", a: "te la", options: ["te ne", "te la", "ce la"], en: "Don't take offence: it was only a joke.", g: 2 },
        { q: "Per favore, ___ parlare: non ho ancora finito.", a: "lasciami", options: ["lasciami", "tienimi", "mettimi"], en: "Please let me speak: I haven't finished yet.", g: 1 },
        { q: "Mi sono ___ tagliare i capelli da un nuovo parrucchiere.", a: "fatta", options: ["avuta", "stata", "fatta"], en: "I (f.) had my hair cut by a new hairdresser.", g: 0 },
        { q: "Con il francese me la ___ abbastanza bene.", a: "cavo", options: ["faccio", "cavo", "tengo"], en: "I get by fairly well in French.", g: 2 },
        { q: "___ di fare rumore: sto cercando di lavorare!", a: "Smettila", options: ["Smettilo", "Smettila", "Smettine"], en: "Stop making noise: I'm trying to work!", g: 2 },
        { q: "Ci ___ molto a fare bella figura con i tuoi genitori.", a: "tengo", options: ["faccio", "voglio", "tengo"], en: "I'm really keen to make a good impression on your parents.", g: 2 },
        { q: "Alla fine ce l'abbiamo ___: il progetto è stato approvato!", a: "fatta", options: ["fatto", "fatta", "fatti"], en: "We made it in the end: the project has been approved!", g: 2 },
        { q: "Ragazzi, ___ sapere a che ora arrivate.", a: "fatemi", options: ["fatemi", "fammi", "farmi"], en: "Guys, let me know what time you're arriving.", g: 0 },
        { q: "Per fare questo dolce ci ___ sei uova.", a: "vogliono", options: ["vuole", "vogliono", "mettono"], en: "You need six eggs to make this cake.", g: 2 },
        { q: "Non sopportavano più il rumore, così se ne ___.", a: "sono andati", options: ["hanno andato", "è andato", "sono andati"], en: "They couldn't stand the noise any longer, so they left.", g: 2 },
        { q: "I documenti? ___ ho fatti firmare ieri al direttore.", a: "Li", options: ["Gli", "Li", "Le"], en: "The documents? I had the director sign them yesterday.", g: 0 },
        { q: "Non so perché Giulia ce l'___ con me: non le ho fatto niente.", a: "ha", options: ["è", "ha", "fa"], en: "I don't know why Giulia is angry with me: I haven't done anything to her.", g: 2 },
        { q: "Non ti preoccupare per l'esame: te la ___ benissimo.", a: "caverai", options: ["terrai", "caverai", "vorrai"], en: "Don't worry about the exam: you'll cope just fine.", g: 2 },
        { q: "Abbiamo sbagliato strada e ci ___ il doppio del tempo.", a: "abbiamo messo", options: ["siamo voluti", "abbiamo voluto", "abbiamo messo"], en: "We took the wrong road and it took us twice as long.", g: 2 },
        { q: "Mia madre non mi ___ mai guidare la sua macchina.", a: "lascia", options: ["lascia", "mette", "tiene"], en: "My mother never lets me drive her car.", g: 1 },
        { q: "Prima dell'estate abbiamo fatto ___ il balcone.", a: "riparare", options: ["riparata", "riparare", "riparato"], en: "Before the summer we had the balcony repaired.", g: 0 },
        { q: "Hai ricevuto la bolletta? ___ vedere, per favore.", a: "Fammela", options: ["Fammela", "Famela", "Fallami"], en: "Have you received the bill? Show it to me, please.", g: 0 },
        { q: "La mail per il padrone di casa? ___ faccio scrivere ad Andrea, che è più gentile di me.", a: "La", options: ["La", "Lo", "Gli"], en: "The email for the landlord? I'll get Andrea to write it, he's nicer than me.", g: 0 },
        { q: "Mio padre non ha ancora visto la casa nuova: domani ___ faccio vedere.", a: "gliela", options: ["gliela", "glielo", "la"], en: "My father hasn't seen the new house yet: tomorrow I'll show it to him.", g: 0 },
        { q: "Prima di firmare il contratto, ___ fatto spiegare tutto dal proprietario.", a: "mi sono", options: ["mi ho", "mi sono", "si è"], en: "Before signing the contract, I had the owner explain everything to me.", g: 0 },
        { q: "Il frigorifero fa un rumore strano: è meglio ___ controllare subito.", a: "farlo", options: ["lo fare", "farlo", "farli"], en: "The fridge is making a strange noise: it's better to have it checked straight away.", g: 0 },
        { q: "Con i miei studenti sono severa: ___ faccio parlare solo in italiano.", a: "li", options: ["li", "ne", "gli"], en: "I'm strict with my students: I make them speak only Italian.", g: 0 },
        { q: "I genitori di Marta non ___ lasciano mai tornare a casa dopo mezzanotte.", a: "la", options: ["la", "gli", "le"], en: "Marta's parents never let her come home after midnight.", g: 1 },
        { q: "Andrea, ___ dormire ancora un po', ti prego!", a: "lasciami", options: ["mi lascia", "lasciarmi", "lasciami"], en: "Andrea, let me sleep a bit longer, please!", g: 1 },
        { q: "È una lunga storia: lascia ___, te la racconto un'altra volta.", a: "perdere", options: ["perso", "perdi", "perdere"], en: "It's a long story: forget it, I'll tell you another time.", g: 1 },
        { q: "Non volevo comprare quel divano, ma mi ___ lasciata convincere da mia sorella.", a: "sono", options: ["ho", "sono", "è"], en: "I didn't want to buy that sofa, but I let my sister talk me into it.", g: 1 },
        { q: "La bolletta? Lascia che la ___ io, tu hai già pagato l'affitto.", a: "paghi", options: ["paghi", "pagare", "pagassi"], en: "The bill? Let me pay it, you've already paid the rent.", g: 1 },
        { q: "Mio padre era severo: mi ___ studiare tutti i pomeriggi, anche d'estate.", a: "faceva", options: ["faceva", "teneva", "lasciava"], en: "My father was strict: he made me study every afternoon, even in the summer.", g: 1 },
        { q: "Dopo quella delusione, mia zia si è ___ andare e non esce più di casa.", a: "lasciata", options: ["lasciato", "fatta", "lasciata"], en: "After that disappointment, my aunt let herself go and doesn't leave the house any more.", g: 1 },
        { q: "Ragazzi, ___ lavorare: devo finire entro stasera.", a: "lasciatemi", options: ["lasciandomi", "lasciatemi", "lasciami"], en: "Guys, let me work: I have to finish by tonight.", g: 1 },
        { q: "La tua macchina? ___ lasci usare stasera?", a: "Me la", options: ["Me lo", "Me la", "Mi la"], en: "Your car? Will you let me use it tonight?", g: 1 },
        { q: "Bambini, Marco ha qualcosa da dire: ___ parlare!", a: "lasciatelo", options: ["lasciatelo", "lasciatela", "lasciategli"], en: "Children, Marco has something to say: let him speak!", g: 1 }
      ],
      roleplay: {
        scenario: "Your washing machine has flooded the bathroom. Phone a plumber, explain the problem, find out how long the repair will take, ask for a quote and get him to come as soon as possible.",
        role: "A busy but good-natured plumber in Bologna",
        starter: "Pronto, idraulico Ferri. Mi dica pure: che cosa le è successo?"
      },
      culture: "'Fregarsene' is very common but blunt; with people you don't know well, prefer 'non m'importa' or 'non mi interessa'. 'Ce la faccio' and 'non ce la faccio più' are among the most frequent phrases in spoken Italian, used for anything from carrying shopping to coping with life.",
      reading: {
        title: "Diario di un trasloco",
        text: "Ce l'ho fatta: da ieri abito nella casa nuova! Ve lo racconto perché, se state per traslocare, la mia esperienza può farvi risparmiare tempo, soldi e qualche arrabbiatura.\n\nTutto è cominciato un mese fa. Pensavo di cavarmela con due amici e un furgone a noleggio, ma mi sbagliavo. Per smontare l'armadio ci abbiamo messo un pomeriggio intero, e a metà lavoro Luca se n'è andato dicendo che aveva mal di schiena. Non me la sono presa: in fondo mi stava facendo un favore.\n\nA quel punto mi sono fatta fare tre preventivi da ditte di traslochi. Il primo era carissimo; il titolare della seconda ditta non mi ha nemmeno lasciata finire di parlare. Ho scelto la terza, e ho fatto bene: in quattro ore avevano già portato via tutto.\n\nI veri problemi sono arrivati dopo. Nella casa nuova la caldaia non partiva e ho dovuto far venire un tecnico; poi ho scoperto che per attivare internet ci vogliono tre settimane. Il padrone di casa, naturalmente, se ne frega: dice che non sono faccende sue. Così per ora mi arrangio con il telefono e faccio la doccia in palestra.\n\nChe cosa ho imparato? Primo: fatevi aiutare da chi lo fa di mestiere, perché a fare tutto da soli ci si rimette. Secondo: fate controllare l'appartamento prima di firmare. Terzo: non lasciatevi prendere dal panico. Ci sono stati momenti in cui non ce la facevo più e volevo mollare tutto, ma adesso che bevo il caffè sul mio balcone posso dirlo: rifarei tutto. E ci tengo a ringraziare chi mi ha dato una mano, Luca compreso.",
        questions: [
          { q: "Perché l'autrice ha chiamato una ditta di traslochi?", options: ["Perché con gli amici non riusciva a farcela", "Perché il furgone si era rotto", "Perché gliel'ha consigliato il padrone di casa"], a: 0 },
          { q: "Come ha reagito quando Luca se n'è andato?", options: ["Si è arrabbiata molto", "Non si è offesa", "Ha smesso di parlargli"], a: 1 },
          { q: "Quale problema ha trovato nella casa nuova?", options: ["L'armadio non entrava in camera", "Il balcone era troppo piccolo", "La caldaia non funzionava"], a: 2 },
          { q: "Che cosa consiglia ai lettori?", options: ["Di fare tutto da soli per risparmiare", "Di far controllare l'appartamento prima di firmare", "Di non chiedere mai aiuto agli amici"], a: 1 },
          { q: "Quanto tempo ci hanno messo a smontare l'armadio?", options: ["Una settimana", "Due giorni", "Un pomeriggio intero"], a: 2 },
          { q: "Perché Luca se n'è andato a metà lavoro?", options: ["Perché ha litigato con l'autrice", "Perché doveva andare a lavorare", "Perché aveva mal di schiena"], a: 2 },
          { q: "Che cosa ha fatto il titolare della seconda ditta?", options: ["Non l'ha lasciata finire di parlare", "Le ha fatto un preventivo gratuito", "Le ha chiesto una cifra altissima"], a: 0 },
          { q: "Perché l'autrice è contenta di aver scelto la terza ditta?", options: ["Perché in quattro ore avevano portato via tutto", "Perché era la più economica", "Perché il titolare era un suo amico"], a: 0 }
        ]
      },
      writing: {
        prompt: "Write an informal email to a friend about a practical problem you had at home (a breakdown, a repair, a move): what happened, who you got to fix it, how long it took and how you coped in the meantime.",
        words: [140, 190],
        model: "Ciao Davide,\nscusa se sono sparita, ma questa settimana è stata un incubo. Lunedì sera, mentre cucinavo, è saltata la corrente in tutta la casa. Pensavo di farcela da sola, ma dopo un'ora al buio ho lasciato perdere e ho chiamato un elettricista.\n\nÈ venuto solo mercoledì: ci ha messo dieci minuti a capire che il guasto era nel forno e mi ha detto che ci volevano almeno cinque giorni per il pezzo di ricambio. Nel frattempo mi sono arrangiata con il microonde e, lo confesso, con parecchie pizze. Mi sono anche fatta prestare un fornello da campeggio dalla vicina, che per fortuna ci tiene ad aiutare tutti.\n\nLa parte peggiore è stata il conto: centottanta euro! Ho provato a protestare, ma il tecnico mi ha fatto vedere il listino prezzi e non c'è stato niente da fare. Pazienza, me la sono cavata.\n\nAdesso funziona tutto, quindi smettila di rimandare e vieni a cena sabato: ti faccio assaggiare le mie lasagne.\n\nFammi sapere!\nMarta"
      },
      speaking: {
        prompt: "Talk for about a minute about a time when you managed to do something difficult that you thought was beyond you.",
        points: ["What it was and why it was hard", "How long it took", "Who helped or encouraged you", "How you felt in the end"],
        model: "Due anni fa ho deciso di correre una mezza maratona, anche se non avevo mai fatto sport. All'inizio non ce la facevo nemmeno a correre per dieci minuti. I miei amici mi prendevano in giro, ma io non me la sono presa. Mi sono fatto preparare un programma da un allenatore e l'ho seguito con costanza. Ci sono voluti sei mesi per arrivare a correre quindici chilometri. A un certo punto volevo lasciar perdere, perché mi faceva male un ginocchio. Mia moglie, però, non mi ha lasciato mollare, e ci teneva a venire con me agli allenamenti. Il giorno della gara ci ho messo più di due ore, ma sono arrivato fino in fondo. Quando ho tagliato il traguardo, ho pensato: ce l'ho fatta! Da allora so che con un po' di pazienza me la cavo in quasi tutto."
      }
    },
    {
      id: "b2-08",
      title: "Egregio Dottore",
      subtitle: "Formal emails, job applications, complaints and register",
      goals: [
        "Write a formal email with appropriate openings and closings",
        "Make polite requests and complaints with courtesy forms",
        "Switch between formal and colloquial register and use common idioms appropriately"
      ],
      vocab: [
        ["la candidatura", "application (for a job)", "Con la presente desidero presentare la mia candidatura per il posto di traduttore.", "I am writing to submit my application for the post of translator."],
        ["il colloquio", "job interview", "La ringrazio per avermi concesso un colloquio.", "Thank you for granting me an interview."],
        ["l'allegato", "attachment", "Non riesco ad aprire l'allegato: potrebbe rimandarmelo?", "I can't open the attachment: could you send it to me again?"],
        ["allegare", "to attach", "Allego alla presente una copia della ricevuta.", "I attach a copy of the receipt to this letter."],
        ["il reclamo", "complaint", "Ho presentato un reclamo per il ritardo nella consegna.", "I lodged a complaint about the delay in delivery."],
        ["il rimborso", "refund", "Chiedo pertanto il rimborso completo della somma versata.", "I therefore request a full refund of the amount paid."],
        ["il disguido", "hitch, slip-up", "A causa di un disguido, il pacco è stato spedito all'indirizzo sbagliato.", "Owing to a slip-up, the parcel was sent to the wrong address."],
        ["il disagio", "inconvenience", "Ci scusiamo per gli eventuali disagi causati dai lavori.", "We apologise for any inconvenience caused by the works."],
        ["il riscontro", "reply, feedback (formal)", "Resto in attesa di un Suo cortese riscontro.", "I look forward to your reply."],
        ["la disponibilità", "availability, willingness", "Le confermo la mia disponibilità a iniziare da settembre.", "I confirm that I am available to start from September."],
        ["sollecitare", "to chase up, to urge", "Mi permetto di sollecitare una risposta alla mia mail del 3 maggio.", "May I chase up a reply to my email of 3 May."],
        ["inoltrare", "to forward", "Le sarei grato se potesse inoltrare la richiesta all'ufficio competente.", "I would be grateful if you could forward the request to the relevant office."],
        ["la mansione", "duty, task (at work)", "Tra le mie mansioni rientrava la gestione dei rapporti con i clienti.", "My duties included managing relations with clients."],
        ["il requisito", "requirement", "Ritengo di possedere tutti i requisiti richiesti dall'annuncio.", "I believe I meet all the requirements listed in the advertisement."],
        ["in merito a", "regarding", "Le scrivo in merito all'ordine effettuato il mese scorso.", "I am writing regarding the order placed last month."],
        ["cordiali saluti", "kind regards", "La ringrazio per l'attenzione. Cordiali saluti, Laura Bianchi.", "Thank you for your attention. Kind regards, Laura Bianchi."],
        ["egregio", "Dear (very formal, mainly to men)", "Egregio Dottor Rossi, La contatto su suggerimento della professoressa Neri.", "Dear Dr Rossi, I am contacting you at Professor Neri's suggestion."],
        ["spettabile", "Dear (to a company or office)", "Spettabile Ufficio Clienti, desidero segnalare un problema con il mio abbonamento.", "Dear Customer Service, I wish to report a problem with my subscription."],
        ["porgere", "to offer, to extend (formal)", "Le porgo i miei più sinceri auguri.", "I offer you my most sincere good wishes."],
        ["la fattura", "invoice", "Vi prego di inviarmi la fattura corretta al più presto.", "Please send me the corrected invoice as soon as possible."],
        ["la cortesia", "courtesy, favour", "Avrebbe la cortesia di richiamarmi nel pomeriggio?", "Would you be so kind as to call me back in the afternoon?"]
      ],
      grammar: [
        {
          h: "Formal and colloquial register",
          body: "A formal email uses **Lei** throughout, with third-person verbs and pronouns (**La**, **Le**, **Suo**). In traditional business style these are capitalised, even when attached to a verb (**ringraziarLa**); today the capitals are optional, but be consistent. Open with **Gentile** + title (safe for everyone), **Egregio** (very formal, usually to a man) or **Spettabile** (to a company), put a comma after the name and start the next line with a small letter. **Caro/a** is for people you know well. Any university graduate may be addressed as **Dottore** / **Dottoressa**.\n\nFormal Italian also prefers *nouns* to verbs, the so-called nominal style: **al ricevimento del pagamento** rather than **quando riceveremo il pagamento**, **per mancanza di personale** rather than **perché manca il personale**. Learn to unpack these when you read, and use a few when you write.",
          table: [
            ["Colloquial", "Formal", "Function"],
            ["Ciao Marco,", "Gentile Dottor Rossi, / Egregio Dottore,", "opening"],
            ["Ti scrivo per...", "Le scrivo in merito a...", "stating the reason"],
            ["Ti mando...", "Le invio in allegato...", "attaching"],
            ["Scusa il ritardo.", "Mi scuso per il ritardo.", "apologising"],
            ["Fammi sapere.", "Resto in attesa di un Suo riscontro.", "asking for a reply"],
            ["Grazie mille!", "La ringrazio anticipatamente.", "thanking"],
            ["A presto!", "Cordiali saluti / Distinti saluti", "closing"],
            ["quando arriva il pacco", "alla consegna del pacco", "nominal style"],
            ["dopo che avremo controllato", "previa verifica", "nominal style"]
          ],
          thead: true,
          tcols: "iie",
          examples: [
            ["Gentile Dottoressa Conti, Le scrivo in merito al Suo annuncio.", "Dear Dr Conti, I am writing regarding your advertisement."],
            ["Il rimborso verrà effettuato al ricevimento della merce.", "The refund will be made on receipt of the goods."],
            ["In attesa di un Suo riscontro, porgo distinti saluti.", "I look forward to hearing from you. Yours faithfully."]
          ]
        },
        {
          h: "Courtesy conditional and subjunctive",
          body: "Polite Italian avoids direct statements of will. **Voglio** becomes **vorrei** or **desidererei**, and requests are phrased as questions in the conditional: **Potrebbe...?**, **Le dispiacerebbe...?**, **Sarebbe possibile...?** The imperfetto softens further: **Volevo chiederLe...**, **Mi chiedevo se fosse possibile...**\n\nThe formula **Le sarei grato / grata se** is followed by the *imperfect subjunctive*, never by the conditional: **Le sarei grato se potesse**, not 'se potrebbe'. This is the same rule as in if-sentences, and the same English-speaker mistake. **Qualora** + imperfect subjunctive is the formal 'should you...', and **La prego di** + infinitive is a polite instruction.",
          table: [
            ["Direct", "Courteous"],
            ["Voglio un rimborso.", "Desidererei ricevere un rimborso."],
            ["Mi mandi il modulo.", "Le sarei grato se mi inviasse il modulo."],
            ["Può richiamarmi?", "Avrebbe la cortesia di richiamarmi?"],
            ["Si può spostare l'appuntamento?", "Mi chiedevo se fosse possibile spostare l'appuntamento."],
            ["Se ha domande, mi chiami.", "Qualora avesse domande, non esiti a contattarmi."],
            ["Mi risponda presto.", "La prego di rispondermi al più presto."]
          ],
          thead: true,
          tcols: "ii",
          examples: [
            ["Le sarei grata se potesse fissarmi un appuntamento.", "I would be grateful if you could arrange an appointment for me."],
            ["Le dispiacerebbe ripetere il Suo nome?", "Would you mind repeating your name?"],
            ["Qualora fosse necessario, posso inviare altri documenti.", "Should it be necessary, I can send further documents."]
          ]
        },
        {
          h: "Idioms and proverbs: knowing when to use them",
          body: "Idioms and proverbs are the opposite pole from formal writing: they make spoken Italian warm and natural, but most of them would sound flippant in a complaint or an application. Use them with friends, colleagues you know and in informal messages.\n\nNever translate an English idiom word for word. 'It's raining cats and dogs' is **piove a catinelle**, 'break a leg' is **in bocca al lupo**, and the correct answer to that is **Crepi!**, not 'grazie'.",
          table: [
            ["Expression", "Literally", "Meaning"],
            ["In bocca al lupo! - Crepi!", "Into the wolf's mouth! - May it die!", "Good luck! - Thanks!"],
            ["Non vedo l'ora.", "I don't see the hour.", "I can't wait."],
            ["Acqua in bocca!", "Water in your mouth!", "Keep it to yourself!"],
            ["essere al verde", "to be at the green", "to be broke"],
            ["costare un occhio della testa", "to cost an eye from your head", "to cost a fortune"],
            ["Meglio tardi che mai.", "Better late than never.", "Better late than never."],
            ["Chi dorme non piglia pesci.", "He who sleeps catches no fish.", "You snooze, you lose."],
            ["Tra il dire e il fare c'è di mezzo il mare.", "Between saying and doing lies the sea.", "Easier said than done."],
            ["Non tutto il male viene per nuocere.", "Not every ill comes to do harm.", "Every cloud has a silver lining."]
          ],
          thead: true,
          tcols: "iee",
          examples: [
            ["Domani ho il colloquio. - In bocca al lupo! - Crepi!", "I have my interview tomorrow. - Good luck! - Thanks!"],
            ["Quella borsa costa un occhio della testa.", "That bag costs a fortune."],
            ["Vorrei cambiare lavoro, ma tra il dire e il fare c'è di mezzo il mare.", "I'd like to change jobs, but it's easier said than done."]
          ]
        }
      ],
      phrases: [
        ["Le scrivo in merito alla Sua offerta di lavoro.", "I am writing regarding your job offer."],
        ["Le sarei grata se potesse rispondermi entro venerdì.", "I would be grateful if you could reply by Friday."],
        ["In allegato troverà il mio curriculum.", "Please find my CV attached."],
        ["Resto in attesa di un Suo cortese riscontro.", "I look forward to your reply."],
        ["Desidero presentare un reclamo formale.", "I wish to make a formal complaint."],
        ["Qualora fosse necessario, sono disponibile per un colloquio.", "Should it be necessary, I am available for an interview."],
        ["Avrebbe la cortesia di inoltrare la mia richiesta?", "Would you be so kind as to forward my request?"],
        ["La ringrazio anticipatamente per la disponibilità.", "Thank you in advance for your help."],
        ["In bocca al lupo per il colloquio!", "Good luck with the interview!"],
        ["Meglio tardi che mai.", "Better late than never."],
        ["Ho inoltrato la mail all'ufficio del personale.", "I forwarded the email to the personnel office."],
        ["Purtroppo l'allegato non si apre.", "Unfortunately the attachment won't open."],
        ["Purtroppo non ho tutti i requisiti.", "Unfortunately I don't meet all the requirements."],
        ["È stato solo un piccolo disguido.", "It was just a small hitch."],
        ["Ho sollecitato una risposta due volte.", "I have chased up a reply twice."],
        ["Non vedo l'ora di cominciare il nuovo lavoro.", "I can't wait to start the new job."]
      ],
      dialogue: {
        title: "Il colloquio",
        setting: "Thomas Reed, a British candidate, has a job interview with Dr Conti, the head of human resources at a company in Verona.",
        lines: [
          ["Conti", "Buongiorno, dottor Reed, si accomodi. Ho letto con interesse la sua candidatura.", "Good morning, Dr Reed, please take a seat. I read your application with interest."],
          ["Reed", "Buongiorno, dottoressa. La ringrazio per avermi dato l'opportunità di questo colloquio.", "Good morning. Thank you for giving me the opportunity of this interview."],
          ["Conti", "Si figuri. Le dispiacerebbe illustrarmi brevemente le mansioni che svolgeva a Londra?", "Not at all. Would you mind briefly outlining the duties you carried out in London?"],
          ["Reed", "Volentieri. Mi occupavo della gestione dei clienti italiani e del coordinamento di un gruppo di cinque persone.", "Gladly. I was responsible for managing the Italian clients and coordinating a team of five people."],
          ["Conti", "Molto bene. E come mai vorrebbe trasferirsi a Verona?", "Very good. And why would you like to move to Verona?"],
          ["Reed", "Ritengo che la vostra azienda offra maggiori possibilità di crescita. E poi, a dire il vero, mi sono innamorato della città.", "I believe your company offers greater opportunities for growth. And besides, to tell the truth, I have fallen in love with the city."],
          ["Conti", "La capisco! Senta, il suo italiano è ottimo, ma se la sentirebbe di scrivere relazioni e mail formali ogni giorno?", "I understand! Now, your Italian is excellent, but would you feel up to writing reports and formal emails every day?"],
          ["Reed", "Credo di sì. Sbagliando si impara, e in questi mesi ho fatto molta pratica. Qualora servisse, sarei comunque disposto a seguire un corso.", "I think so. You learn from your mistakes, and I have had a lot of practice in recent months. Should it be useful, I would in any case be willing to take a course."],
          ["Conti", "Apprezzo la franchezza. Sarebbe disponibile a iniziare già dal mese prossimo?", "I appreciate your frankness. Would you be available to start as early as next month?"],
          ["Reed", "Avrei bisogno di un preavviso di tre settimane, se fosse possibile. Dopodiché sarei a sua completa disposizione.", "I would need three weeks' notice, if that were possible. After that I would be entirely at your disposal."],
          ["Conti", "Non dovrebbe essere un problema. Le faremo avere un riscontro entro venerdì. In bocca al lupo!", "That shouldn't be a problem. We will get back to you by Friday. Good luck!"],
          ["Reed", "Crepi! La ringrazio ancora e le auguro una buona giornata.", "Thank you! Thanks again, and I wish you a good day."]
        ],
        questions: [
          { q: "What did Reed do in his job in London?", options: ["He managed Italian clients and coordinated a team", "He translated legal documents", "He ran a language school"], a: 0 },
          { q: "What does Reed need before he can start?", options: ["A language course", "A higher salary", "Three weeks' notice"], a: 2 },
          { q: "When will the company get back to him?", options: ["Next month", "By Friday", "In three weeks"], a: 1 },
          { q: "How many people were in the team Reed coordinated in London?", options: ["Three", "Five", "Ten"], a: 1 },
          { q: "Apart from career prospects, why does Reed want to move to Verona?", options: ["Life there is cheaper", "His family lives there", "He has fallen in love with the city"], a: 2 },
          { q: "What does Dr Conti appreciate in Reed's answer?", options: ["His experience", "His frankness", "His punctuality"], a: 1 }
        ]
      },
      drills: [
        { q: "Le sarei grato se ___ inviarmi il modulo.", a: "potesse", options: ["potrebbe", "potesse", "può"], en: "I would be grateful if you could send me the form.", g: 1 },
        { q: "___ Dottoressa Bianchi, Le scrivo in merito al Suo annuncio.", a: "Gentile", options: ["Spettabile", "Ciao", "Gentile"], en: "Dear Dr Bianchi, I am writing regarding your advertisement.", g: 0 },
        { q: "Resto in ___ di un Suo cortese riscontro.", a: "attesa", options: ["aspetto", "attesa", "attenzione"], en: "I look forward to your reply.", g: 0 },
        { q: "___ avesse bisogno di ulteriori chiarimenti, non esiti a contattarmi.", a: "Qualora", options: ["Sebbene", "Qualora", "Purché"], en: "Should you need any further clarification, do not hesitate to contact me.", g: 1 },
        { q: "Mi ___ se fosse possibile anticipare l'appuntamento.", a: "chiedevo", options: ["chiederò", "chiedo", "chiedevo"], en: "I was wondering whether it would be possible to bring the appointment forward.", g: 1 },
        { q: "Le ___ spostare la riunione a giovedì?", a: "dispiacerebbe", options: ["dispiacesse", "dispiacerebbe", "dispiaccia"], en: "Would you mind moving the meeting to Thursday?", g: 1 },
        { q: "La prego ___ confermare la ricezione di questa mail.", a: "di", options: ["a", "di", "che"], en: "Please confirm receipt of this email.", g: 1 },
        { q: "In ___ troverà una copia del contratto firmato.", a: "allegato", options: ["allegato", "attaccato", "unito"], en: "Please find attached a copy of the signed contract.", g: 0 },
        { q: "Il volo è stato cancellato per ___ di personale.", a: "mancanza", options: ["mancare", "mancato", "mancanza"], en: "The flight was cancelled owing to a shortage of staff.", g: 0 },
        { q: "Domani hai l'esame? In bocca al ___!", a: "lupo", options: ["lupo", "leone", "cane"], en: "You have your exam tomorrow? Good luck!", g: 2 },
        { q: "Questo mese non posso uscire a cena: sono al ___.", a: "verde", options: ["rosso", "verde", "nero"], en: "I can't go out for dinner this month: I'm broke.", g: 2 },
        { q: "Hai finalmente consegnato la tesi? Meglio tardi che ___!", a: "mai", options: ["sempre", "niente", "mai"], en: "You've finally handed in your dissertation? Better late than never!", g: 2 },
        { q: "___ ricevere un rimborso per il biglietto non utilizzato.", a: "Desidererei", options: ["Voglio che", "Desidererei", "Desiderassi"], en: "I would like to receive a refund for the unused ticket.", g: 1 },
        { q: "Le scrivo in ___ alla Sua mail del 12 aprile.", a: "merito", options: ["merito", "proposito", "conto"], en: "I am writing regarding your email of 12 April.", g: 0 },
        { q: "___ Ditta Rossi, con la presente desidero segnalare un errore.", a: "Spettabile", options: ["Egregia", "Cara", "Spettabile"], en: "Dear Rossi and Co., I am writing to report an error.", g: 0 },
        { q: "Avrebbe la ___ di indicarmi l'ufficio del direttore?", a: "cortesia", options: ["cortesia", "gentile", "disponibile"], en: "Would you be so kind as to show me to the director's office?", g: 1 },
        { q: "La ___ anticipatamente per la Sua disponibilità.", a: "ringrazio", options: ["grazie", "ringrazio", "prego"], en: "Thank you in advance for your help.", g: 0 },
        { q: "Il rimborso verrà effettuato al ___ della merce.", a: "ricevimento", options: ["ricevere", "ricevuto", "ricevimento"], en: "The refund will be made on receipt of the goods.", g: 0 },
        { q: "Vorrei cambiare casa, ma tra il dire e il fare c'è di mezzo il ___.", a: "mare", options: ["fiume", "mare", "monte"], en: "I'd like to move house, but it's easier said than done.", g: 2 },
        { q: "Non dire niente a nessuno della festa: ___ in bocca!", a: "acqua", options: ["acqua", "lupo", "pane"], en: "Don't tell anyone about the party: keep it to yourself!", g: 2 },
        { q: "Quel ristorante è ottimo, ma costa un ___ della testa.", a: "occhio", options: ["orecchio", "occhio", "dente"], en: "That restaurant is excellent, but it costs a fortune.", g: 2 },
        { q: "___ Marco, ti mando le foto della festa di sabato.", a: "Ciao", options: ["Spettabile", "Egregio", "Ciao"], en: "Hi Marco, I'm sending you the photos from Saturday's party.", g: 0 },
        { q: "Gentile signora Ferri, ___ invio in allegato il preventivo richiesto.", a: "Le", options: ["La", "Le", "Ti"], en: "Dear Mrs Ferri, I am sending you the requested estimate as an attachment. (formal)", g: 0 },
        { q: "___ per il ritardo con cui rispondo alla Sua mail.", a: "Mi scuso", options: ["Mi scuso", "Scusami", "Scusa"], en: "I apologise for the delay in replying to your email.", g: 0 },
        { q: "Ciao Sara, appena sai qualcosa ___ sapere!", a: "fammi", options: ["fammi", "mi faccia", "Le faccia"], en: "Hi Sara, as soon as you know something, let me know!", g: 0 },
        { q: "Signora Bianchi, ___ spedirmi una copia del contratto?", a: "potrebbe", options: ["potesse", "potrebbe", "possa"], en: "Mrs Bianchi, could you send me a copy of the contract?", g: 1 },
        { q: "Sarebbe possibile ___ la consegna a sabato?", a: "spostare", options: ["spostasse", "spostare", "sposti"], en: "Would it be possible to move the delivery to Saturday?", g: 1 },
        { q: "Le saremmo grati se ci ___ entro la fine del mese.", a: "rispondesse", options: ["rispondesse", "risponderebbe", "risponda"], en: "We would be grateful if you replied to us by the end of the month.", g: 1 },
        { q: "___ chiederLe se ha ricevuto la mia candidatura.", a: "Volevo", options: ["Vorrò", "Volessi", "Volevo"], en: "I wanted to ask you whether you have received my application.", g: 1 },
        { q: "Venerdì discuto la tesi. - In bocca al lupo! - ___!", a: "Crepi", options: ["Salute", "Crepi", "Muoia"], en: "I'm defending my thesis on Friday. - Good luck! - Thanks!", g: 2 },
        { q: "Partiamo per il mare tra tre giorni: non vedo ___!", a: "l'ora", options: ["il tempo", "l'ora", "il giorno"], en: "We leave for the seaside in three days: I can't wait!", g: 2 },
        { q: "Ho risposto all'annuncio troppo tardi e hanno già assunto un altro: chi dorme non piglia ___.", a: "pesci", options: ["topi", "pane", "pesci"], en: "I answered the ad too late and they've already hired someone else: you snooze, you lose.", g: 2 },
        { q: "Ho perso il treno, ma alla stazione ho incontrato un vecchio amico: non tutto il male viene per ___.", a: "nuocere", options: ["nuocere", "finire", "piacere"], en: "I missed the train, but at the station I met an old friend: every cloud has a silver lining.", g: 2 },
        { q: "Non usciamo adesso: piove a ___.", a: "catinelle", options: ["cani", "gatti", "catinelle"], en: "Let's not go out now: it's raining cats and dogs.", g: 2 },
        { q: "Gentile Dottor Neri, La ringrazio per il colloquio e ___ un Suo riscontro.", a: "attendo con interesse", options: ["attendo con interesse", "non vedo l'ora di", "crepi"], en: "Dear Dr Neri, thank you for the interview; I look forward with interest to your reply.", g: 2 }
      ],
      roleplay: {
        scenario: "Your train was cancelled and you missed an important appointment. Phone the railway company's customer service, make a formal complaint and request a refund, using Lei and courtesy forms throughout.",
        role: "A formal, slightly bureaucratic customer-service agent for an Italian railway company",
        starter: "Servizio clienti, buongiorno. Sono la dottoressa Marini. In che cosa posso esserle utile?"
      },
      culture: "In Italy 'Dottore' and 'Dottoressa' are used for anyone with a university degree, not only for doctors, and professional titles such as 'Avvocato', 'Ingegnere' and 'Architetto' are commonly used in address. Never answer 'In bocca al lupo!' with 'grazie': tradition demands 'Crepi!' or 'Crepi il lupo!'.",
      reading: {
        title: "Reclamo per ritardo nella consegna",
        text: "Oggetto: reclamo e richiesta di rimborso (ordine n. 48213)\n\nSpettabile Servizio Clienti,\n\nVi scrivo in merito all'ordine indicato in oggetto, effettuato sul Vostro sito il 2 ottobre e relativo a una scrivania modello «Brera».\n\nAl momento dell'acquisto mi era stata garantita la consegna entro dieci giorni lavorativi. Trascorse tre settimane senza alcuna comunicazione, ho contattato il Vostro numero verde: un operatore mi ha assicurato che il pacco sarebbe arrivato entro pochi giorni. La scrivania è stata infine consegnata il 6 novembre, con tre settimane di ritardo.\n\nPurtroppo i disagi non sono finiti qui. Aperto l'imballaggio, ho constatato che il piano presentava un graffio evidente e che mancavano le viti necessarie al montaggio. Allego alla presente quattro fotografie e una copia della fattura.\n\nComprendo che possa verificarsi un disguido; ritengo tuttavia inaccettabile che, nonostante due solleciti scritti, nessuno mi abbia ancora dato un riscontro. Desidero pertanto presentare un reclamo formale e chiedere, in alternativa, la sostituzione del prodotto, con ritiro a Vostro carico di quello difettoso, oppure il rimborso completo della somma versata, pari a 289 euro.\n\nVi sarei grata se poteste comunicarmi la Vostra decisione entro quindici giorni dal ricevimento di questa mail. Qualora non ricevessi risposta, mi vedrei costretta a rivolgermi a un'associazione di consumatori.\n\nPreciso di essere Vostra cliente da anni e di non aver mai avuto problemi in passato: mi auguro quindi che la questione possa essere risolta rapidamente e con reciproca soddisfazione.\n\nResto a disposizione per ogni chiarimento e, in attesa di un cortese riscontro, porgo distinti saluti.\n\nGiulia Marchetti",
        questions: [
          { q: "Perché la cliente scrive all'azienda?", options: ["Per ordinare una scrivania", "Per presentare un reclamo", "Per ringraziare del servizio"], a: 1 },
          { q: "Che cosa ha scoperto aprendo il pacco?", options: ["Che il modello era sbagliato", "Che mancava la fattura", "Che il prodotto era danneggiato e incompleto"], a: 2 },
          { q: "Che cosa chiede all'azienda?", options: ["La sostituzione del prodotto o il rimborso", "Uno sconto sul prossimo acquisto", "Le scuse del direttore"], a: 0 },
          { q: "Che cosa farà se non riceverà risposta?", options: ["Scriverà una recensione negativa", "Si rivolgerà a un'associazione di consumatori", "Rimanderà indietro la scrivania"], a: 1 },
          { q: "Quando è stato effettuato l'ordine?", options: ["Il 6 novembre", "Il 15 ottobre", "Il 2 ottobre"], a: 2 },
          { q: "Entro quanto tempo le era stata garantita la consegna?", options: ["Entro dieci giorni lavorativi", "Entro tre settimane", "Entro quindici giorni"], a: 0 },
          { q: "Che cosa le ha detto l'operatore del numero verde?", options: ["Che l'ordine era stato annullato", "Che il pacco sarebbe arrivato entro pochi giorni", "Che la scrivania non era più disponibile"], a: 1 },
          { q: "Che cosa allega alla mail?", options: ["Due fotografie della scrivania", "Il contratto e la ricevuta", "Quattro fotografie e una copia della fattura"], a: 2 }
        ]
      },
      writing: {
        prompt: "Write a formal covering email applying for a job at an Italian company: say which post you are applying for, summarise your experience and skills, state your availability and close appropriately.",
        words: [140, 190],
        model: "Oggetto: candidatura per il posto di responsabile clienti estero\n\nGentile Dottoressa Conti,\nLe scrivo in merito all'annuncio pubblicato sul Vostro sito il 3 maggio, per presentare la mia candidatura al posto di responsabile clienti per l'estero.\n\nDopo la laurea in lingue ho lavorato per sei anni a Londra presso un'azienda di arredamento, dove mi occupavo dei rapporti con i clienti italiani e spagnoli. Tra le mie mansioni rientravano la gestione degli ordini, la risoluzione dei reclami e il coordinamento di un gruppo di quattro persone. Parlo correntemente inglese e spagnolo e ho una buona conoscenza dell'italiano, che sto continuando a perfezionare.\n\nRitengo di possedere i requisiti richiesti e sarei lieto di mettere la mia esperienza a disposizione della Vostra azienda. Sono disponibile a trasferirmi a Verona a partire da settembre.\n\nIn allegato troverà il mio curriculum. Qualora lo ritenesse opportuno, sarei felice di illustrarLe il mio percorso durante un colloquio.\n\nLa ringrazio anticipatamente per l'attenzione e, in attesa di un Suo cortese riscontro, porgo cordiali saluti.\n\nThomas Reed"
      },
      speaking: {
        prompt: "You are at a job interview in Italy. Introduce yourself formally in about a minute: your background, your strengths and why you want the job.",
        points: ["Who you are and what you have studied", "Your work experience and duties", "Your strengths", "Why you want this job"],
        model: "Buongiorno, e grazie per avermi invitato a questo colloquio. Mi chiamo Thomas Reed, ho trentaquattro anni e sono laureato in lingue. Negli ultimi sei anni ho lavorato a Londra, dove mi occupavo dei clienti stranieri di un'azienda di arredamento. Tra le mie mansioni c'erano la gestione degli ordini e la risoluzione dei reclami. Ritengo che il mio punto di forza sia la capacità di ascoltare e di mantenere la calma anche nelle situazioni difficili. Vorrei lavorare per la vostra azienda perché ne apprezzo la qualità e la presenza internazionale. Sarei inoltre felice di trasferirmi in Italia, un Paese a cui sono molto legato. So che il mio italiano non è ancora perfetto, ma, come si dice, sbagliando si impara. Qualora fosse necessario, sarei disposto a seguire un corso di aggiornamento. Resto naturalmente a disposizione per ogni domanda."
      }
    },
    {
      id: "b2-09",
      title: "È lui che l'ha detto",
      subtitle: "Emphasis and word order in spoken and written Italian",
      goals: [
        "Highlight who did what with cleft sentences",
        "Move a topic to the front or the end of a sentence with the right pronoun",
        "Use idiomatic ci and ne naturally when discussing the media"
      ],
      vocab: [
        ["l'opinione pubblica", "public opinion", "È l'opinione pubblica che decide il destino di un governo.", "It is public opinion that decides the fate of a government."],
        ["il telegiornale", "television news", "Il telegiornale delle otto lo guardo sempre con mio padre.", "The eight o'clock news I always watch with my father."],
        ["la trasmissione", "programme, broadcast", "Quella trasmissione la seguono soprattutto i giovani.", "That programme is followed mainly by young people."],
        ["il conduttore", "presenter, host", "Il conduttore ha invitato gli ospiti a non parlare tutti insieme.", "The host asked the guests not to talk all at once."],
        ["gli ascolti", "ratings, viewing figures", "Pur di fare ascolti, certi programmi sono disposti a tutto.", "Some programmes will do anything for the sake of ratings."],
        ["la polemica", "controversy, row", "Di questa polemica si parlerà ancora per settimane.", "People will be talking about this row for weeks to come."],
        ["la bufala", "hoax, fake news (colloquial)", "Non era una notizia, era una bufala, e ci hanno creduto in tanti.", "It wasn't news, it was a hoax, and lots of people believed it."],
        ["la censura", "censorship", "Di censura, in quel Paese, non si può nemmeno parlare.", "In that country you can't even talk about censorship."],
        ["la libertà di stampa", "freedom of the press", "Senza libertà di stampa non c'è democrazia.", "Without freedom of the press there is no democracy."],
        ["l'editoriale", "editorial", "L'editoriale di oggi l'ha scritto il direttore in persona.", "Today's editorial was written by the editor himself."],
        ["diffondere", "to spread", "Sono i social a diffondere più rapidamente le notizie false.", "It is social media that spread false news fastest."],
        ["influenzare", "to influence", "Non lasciarti influenzare da quello che leggi in rete.", "Don't let yourself be influenced by what you read online."],
        ["schierarsi", "to take sides", "Il giornale si è schierato apertamente contro la riforma.", "The newspaper has openly sided against the reform."],
        ["dare retta a", "to pay heed to", "Non dare retta a tutto quello che senti in televisione.", "Don't pay heed to everything you hear on television."],
        ["fare scalpore", "to cause a stir", "L'intervista ha fatto scalpore in tutto il Paese.", "The interview caused a stir throughout the country."],
        ["di parte", "biased, partisan", "Quel canale è troppo di parte: non lo guardo più.", "That channel is too biased: I don't watch it any more."],
        ["lo scandalo", "scandal", "Dello scandalo hanno parlato tutti i giornali.", "All the papers talked about the scandal."],
        ["approfondire", "to go into in depth", "È un tema complesso, che andrebbe approfondito con calma.", "It is a complex subject, which ought to be gone into calmly and in depth."],
        ["la cronaca", "news reporting (local and crime)", "La cronaca la leggo poco: mi mette ansia.", "I don't read much local and crime news: it makes me anxious."],
        ["valerne la pena", "to be worth it", "Leggi quell'inchiesta: ne vale davvero la pena.", "Read that investigation: it really is worth it."],
        ["non poterne più", "to be fed up", "Di talk show non ne posso più!", "I'm fed up with talk shows!"]
      ],
      grammar: [
        {
          h: "Dislocation: Il libro, l'ho già letto",
          body: "English marks the topic of a sentence with the voice; Italian moves it. In a **left dislocation** the topic comes first and is then picked up by a clitic pronoun: **Il libro, l'ho già letto**. With a direct object this pronoun is *obligatory* (without it the sentence sounds wrong or strongly contrastive), and the past participle agrees with it: **La pasta l'ho mangiata io**. Phrases with **di** are picked up by **ne**, places and phrases with **a** by **ci**: **Di politica non ne parlo**, **A Roma ci vado spesso**.\n\nIn a **right dislocation** the pronoun comes first and the noun is added at the end, as a reminder: **L'hai visto, il film?** Both patterns are everywhere in speech and informal writing. In formal writing prefer neutral order or the passive.",
          table: [
            ["Neutral order", "Left dislocation", "Right dislocation"],
            ["Ho già letto il libro.", "Il libro, l'ho già letto.", "L'ho già letto, il libro."],
            ["Non guardo mai la televisione.", "La televisione non la guardo mai.", "Non la guardo mai, la televisione."],
            ["Ho comprato io i biglietti.", "I biglietti li ho comprati io.", "Li ho comprati io, i biglietti."],
            ["Non parlo mai di politica.", "Di politica non ne parlo mai.", "Non ne parlo mai, di politica."],
            ["Vado spesso a Roma.", "A Roma ci vado spesso.", "Ci vado spesso, a Roma."]
          ],
          thead: true,
          tcols: "iii",
          examples: [
            ["Quell'articolo l'ho letto due volte.", "That article I've read twice."],
            ["Le notizie le ascolto alla radio.", "I listen to the news on the radio."],
            ["Lo sapevo, che sarebbe finita così.", "I knew it would end like this."]
          ]
        },
        {
          h: "Cleft sentences: È Marco che...",
          body: "To single out one element (it was X who..., it is for this reason that...), Italian splits the sentence in two: **essere** + the highlighted element + **che** + the rest. **Essere** agrees with the highlighted element, and when that element is a subject the second verb agrees with it too: **Sono io che pago** (never 'è me che paga'), **Siete voi che avete deciso**. The linking word is always **che**, never **chi**.\n\nWhen the highlighted element is the subject there is a second, slightly more elegant pattern: **essere** + subject + **a** + infinitive: **È stato Marco a chiamare**. In colloquial questions the same split is very common: **Chi è che ha telefonato?**, **Dov'è che abiti?**",
          table: [
            ["Plain sentence", "Cleft sentence"],
            ["Marco ha chiamato.", "È Marco che ha chiamato. / È stato Marco a chiamare."],
            ["Io pago.", "Sono io che pago. / Sono io a pagare."],
            ["I social diffondono le bufale.", "Sono i social che diffondono le bufale."],
            ["Parlo con te.", "È con te che parlo."],
            ["Non lo guardo per questo.", "È per questo che non lo guardo."],
            ["Chi ha telefonato?", "Chi è che ha telefonato?"]
          ],
          thead: true,
          tcols: "ii",
          examples: [
            ["È lui che l'ha detto, non io.", "He is the one who said it, not me."],
            ["Sono stati i lettori a segnalare l'errore.", "It was the readers who pointed out the mistake."],
            ["È domani che esce l'intervista.", "It's tomorrow that the interview comes out."]
          ]
        },
        {
          h: "Idiomatic ci and ne",
          body: "English simply drops 'it' or 'about it' where Italian needs a particle. **Ci** stands for **a** + something (**pensarci**, **crederci**, **tenerci**) and **ne** for **di** + something (**parlarne**, **approfittarne**). In many expressions the particle has become a fixed part of the verb and cannot be left out: **Non ne posso più** means 'I can't take any more', while 'non posso più' on its own is incomplete.\n\nCompare **Ci penso io** (I'll take care of it) with **Che ne pensi?** (What is your opinion of it?): **pensare a** is to have something on your mind, **pensare di** is to hold a view about it.",
          table: [
            ["Expression", "Meaning", "Example"],
            ["pensarci", "to think about it, to see to it", "Ci penso io."],
            ["tenerci", "to care about it", "Ci tengo molto."],
            ["contarci", "to count on it", "Ci puoi contare."],
            ["entrarci", "to have to do with it", "Che c'entra?"],
            ["farci caso", "to notice", "Non ci ho fatto caso."],
            ["non poterne più", "to be fed up", "Non ne posso più."],
            ["valerne la pena", "to be worth it", "Ne vale la pena."],
            ["farne a meno", "to do without it", "Non posso farne a meno."],
            ["pensarne", "to have an opinion of it", "Che ne pensi?"],
            ["approfittarne", "to take advantage of it", "Ne approfitto per salutarti."]
          ],
          thead: true,
          tcols: "iei",
          examples: [
            ["Io con questa storia non c'entro niente.", "I have nothing to do with this business."],
            ["Del telefono non riesco a fare a meno.", "I can't do without my phone."],
            ["Scusa, non ci avevo pensato.", "Sorry, I hadn't thought of that."]
          ]
        }
      ],
      phrases: [
        ["Il giornale lo leggo solo la domenica.", "I only read the paper on Sundays."],
        ["È lui che l'ha detto, non io.", "He is the one who said it, not me."],
        ["Sono stati i social a diffondere la notizia.", "It was social media that spread the news."],
        ["Di politica non ne voglio più parlare.", "I don't want to talk about politics any more."],
        ["L'hai sentita, l'ultima polemica?", "Have you heard the latest row?"],
        ["Non ne posso più di queste bufale.", "I'm fed up with these hoaxes."],
        ["Ne vale davvero la pena.", "It really is worth it."],
        ["È per questo che non guardo la televisione.", "That is why I don't watch television."],
        ["Che c'entra? Non ci capisco niente.", "What has that got to do with it? I can't make head or tail of it."],
        ["A queste cose non ci credo più.", "I no longer believe in these things."],
        ["Le polemiche sui social non le leggo più.", "I don't read the rows on social media any more."],
        ["È questo editoriale che ha fatto scalpore.", "It's this editorial that caused a stir."],
        ["Della libertà di stampa non si parla abbastanza.", "Freedom of the press isn't talked about enough."],
        ["Chi è che ha diffuso questa bufala?", "Who spread this hoax?"],
        ["Del sondaggio ne parleremo domani.", "We'll talk about the poll tomorrow."],
        ["Il sindaco l'ho incontrato ieri al bar.", "I met the mayor at the café yesterday."]
      ],
      dialogue: {
        title: "Chi l'ha detto?",
        setting: "Bianca and her brother Ivan argue about a news story that is going round on social media.",
        lines: [
          ["Bianca", "L'hai vista, la notizia sul ponte nuovo? Pare che lo chiudano di nuovo.", "Have you seen the news about the new bridge? Apparently they're closing it again."],
          ["Ivan", "Quella notizia l'ho letta anch'io, ma secondo me è una bufala. Chi è che l'ha pubblicata?", "I read that story too, but I think it's a hoax. Who was it that published it?"],
          ["Bianca", "Non lo so, me l'ha girata Sandra. È stata lei a dirmi che ne parlavano tutti.", "I don't know, Sandra forwarded it to me. She was the one who told me everyone was talking about it."],
          ["Ivan", "Appunto. A Sandra non darei troppo retta: alle bufale ci crede sempre.", "Exactly. I wouldn't pay too much attention to Sandra: she always believes hoaxes."],
          ["Bianca", "Che c'entra? Stavolta la fonte la cita: è un sito di cronaca locale.", "What has that got to do with it? This time she does quote the source: it's a local news site."],
          ["Ivan", "Di siti così ne nascono dieci al giorno. È per questo che io controllo sempre sul giornale.", "Ten sites like that spring up every day. That's why I always check in the newspaper."],
          ["Bianca", "Il giornale, però, non lo compri mai! Lo leggi al bar, il giornale.", "But you never buy the newspaper! You read it at the café, the newspaper."],
          ["Ivan", "Vero, ma l'abbonamento online ce l'ho. Aspetta, controllo subito... Ecco: è il sindaco che ha smentito tutto, stamattina.", "True, but I do have the online subscription. Wait, I'll check right now... Here: it's the mayor who denied the whole thing this morning."],
          ["Bianca", "Davvero? Allora sono io che devo delle scuse a tutti: l'ho già condivisa nel gruppo di famiglia.", "Really? Then I'm the one who owes everyone an apology: I've already shared it in the family group."],
          ["Ivan", "Ecco, vedi? Sono proprio i gruppi di famiglia a diffondere queste storie.", "There, you see? It's precisely family groups that spread these stories."],
          ["Bianca", "Va bene, ho capito, non ne posso più delle tue prediche. Il messaggio lo cancello subito.", "All right, I get it, I've had enough of your lectures. I'll delete the message right away."],
          ["Ivan", "Brava. E a Sandra diglielo tu, che io con lei non ci parlo da Natale!", "Good. And you tell Sandra, because I haven't spoken to her since Christmas!"]
        ],
        questions: [
          { q: "Who sent Bianca the news story?", options: ["Ivan", "Sandra", "The mayor"], a: 1 },
          { q: "What did the mayor do this morning?", options: ["He denied the story", "He closed the bridge", "He gave an interview on television"], a: 0 },
          { q: "What is Bianca going to do?", options: ["Buy the newspaper", "Call the local news site", "Delete the message she shared"], a: 2 },
          { q: "According to Ivan, how many sites like the one Sandra quotes spring up every day?", options: ["Two", "Ten", "A hundred"], a: 1 },
          { q: "Where does Bianca say Ivan reads the newspaper?", options: ["At work", "At the café", "At home"], a: 1 },
          { q: "Ivan never buys the newspaper: what does he say he has instead?", options: ["An account on the local news site", "An online subscription", "A paper delivered at home"], a: 1 }
        ]
      },
      drills: [
        { q: "Il caffè, ___ prendo sempre senza zucchero.", a: "lo", options: ["la", "lo", "ne"], en: "Coffee I always take without sugar.", g: 0 },
        { q: "Le chiavi ___ ho lasciate sul tavolo.", a: "le", options: ["le", "li", "gli"], en: "The keys I left on the table.", g: 0 },
        { q: "È Marta ___ ha organizzato tutto.", a: "che", options: ["chi", "cui", "che"], en: "It's Marta who organised everything.", g: 1 },
        { q: "Sono io che ___ sempre i piatti in questa casa!", a: "lavo", options: ["lava", "lavo", "lavi"], en: "I'm the one who always washes the dishes in this house!", g: 1 },
        { q: "È stato il direttore ___ prendere la decisione.", a: "a", options: ["che", "di", "a"], en: "It was the director who made the decision.", g: 1 },
        { q: "Di quel film ___ parlano tutti.", a: "ne", options: ["ci", "ne", "lo"], en: "Everyone is talking about that film.", g: 0 },
        { q: "A teatro non ___ vado da anni.", a: "ci", options: ["ne", "ci", "lo"], en: "I haven't been to the theatre for years.", g: 0 },
        { q: "Quella trasmissione l'ho ___ ieri sera.", a: "vista", options: ["visto", "visti", "vista"], en: "That programme I saw last night.", g: 0 },
        { q: "___ i giornalisti che hanno scoperto lo scandalo.", a: "Sono stati", options: ["È stato", "Sono stati", "È"], en: "It was the journalists who uncovered the scandal.", g: 1 },
        { q: "Basta, non ___ posso più di questa pubblicità!", a: "ne", options: ["ne", "ci", "la"], en: "Enough, I'm fed up with these adverts!", g: 2 },
        { q: "Hai ragione, non ___ avevo pensato.", a: "ci", options: ["ne", "la", "ci"], en: "You're right, I hadn't thought of that.", g: 2 },
        { q: "Il libro è lungo, ma leggilo: ___ vale la pena.", a: "ne", options: ["ci", "ne", "lo"], en: "The book is long, but read it: it's worth it.", g: 2 },
        { q: "È ___ questo che ho cambiato canale.", a: "per", options: ["per", "di", "che"], en: "That's why I changed channel.", g: 1 },
        { q: "Li hai comprati tu, ___?", a: "i biglietti", options: ["il biglietto", "i biglietti", "le riviste"], en: "Did you buy them, the tickets?", g: 0 },
        { q: "Che ___ pensi del nuovo telegiornale?", a: "ne", options: ["ci", "lo", "ne"], en: "What do you think of the new news programme?", g: 2 },
        { q: "Agli oroscopi io non ___ credo.", a: "ci", options: ["li", "ci", "ne"], en: "I don't believe in horoscopes." },
        { q: "Siete voi che ___ sbagliato, non noi.", a: "avete", options: ["hanno", "avete", "ha"], en: "You are the ones who got it wrong, not us.", g: 1 },
        { q: "I social, ___ uso soltanto per lavoro.", a: "li", options: ["lo", "gli", "li"], en: "Social media I use only for work.", g: 0 },
        { q: "Scusa, ma io che ___ con questa storia?", a: "c'entro", options: ["c'entro", "ne entro", "ci tengo"], en: "Excuse me, but what have I got to do with this business?", g: 2 },
        { q: "È domani ___ comincia la nuova trasmissione.", a: "che", options: ["quando", "che", "cui"], en: "It's tomorrow that the new programme starts.", g: 1 },
        { q: "Senza il telefono non so stare: non posso ___ a meno.", a: "farne", options: ["farci", "farlo", "farne"], en: "I can't be without my phone: I can't do without it.", g: 2 },
        { q: "Alla manifestazione di domani ___ vai anche tu?", a: "ci", options: ["la", "ci", "ne"], en: "Are you going to tomorrow's demonstration too? (informal)", g: 0 },
        { q: "Non ___ sopporto più, quel conduttore.", a: "lo", options: ["lo", "ne", "gli"], en: "I can't stand that presenter any more.", g: 0 },
        { q: "L'editoriale di ieri ___ leggo stasera con calma.", a: "lo", options: ["la", "lo", "ne"], en: "I'll read yesterday's editorial this evening, taking my time.", g: 0 },
        { q: "I sondaggi, io non ___ guardo mai.", a: "li", options: ["li", "le", "gli"], en: "I never look at the polls.", g: 0 },
        { q: "Di questo scandalo non ___ voglio sapere più niente.", a: "ne", options: ["ne", "lo", "ci"], en: "I don't want to know anything more about this scandal.", g: 0 },
        { q: "Dov'è ___ hai letto questa notizia?", a: "che", options: ["dove", "cui", "che"], en: "Where did you read this news? (informal)", g: 1 },
        { q: "Sono i lettori ___ devono decidere, non il giornale.", a: "che", options: ["quale", "chi", "che"], en: "It's the readers who have to decide, not the paper.", g: 1 },
        { q: "___ le polemiche che fanno ascolti, non le notizie.", a: "Sono", options: ["Ha", "Sono", "È"], en: "It's the rows that bring in the ratings, not the news.", g: 1 },
        { q: "Sei tu che ___ voluto vedere questa trasmissione!", a: "hai", options: ["hai", "ha", "sei"], en: "You're the one who wanted to watch this programme! (informal)", g: 1 },
        { q: "È ___ che deve chiedere scusa a tutti.", a: "lui", options: ["lui", "lo", "gli"], en: "He's the one who has to apologise to everyone.", g: 1 },
        { q: "Domani vengo alla festa, ___ puoi contare.", a: "ci", options: ["ci", "ne", "gli"], en: "I'll come to the party tomorrow, you can count on it. (informal)", g: 2 },
        { q: "Il calcio non ___ niente con la politica.", a: "c'entra", options: ["c'entra", "entra", "ne entra"], en: "Football has nothing to do with politics.", g: 2 },
        { q: "Non sono d'accordo, ma se ___ tieni tanto, vengo con te.", a: "ci", options: ["ci", "ne", "gli"], en: "I don't agree, but if it matters to you that much, I'll come with you. (informal)", g: 2 },
        { q: "Non preoccuparti per la cena: ___ penso io.", a: "ci", options: ["ne", "lo", "ci"], en: "Don't worry about dinner: I'll see to it.", g: 2 },
        { q: "Vieni alla mia festa? ___ tengo davvero.", a: "Ci", options: ["Ci", "La", "Ne"], en: "Are you coming to my party? It really matters to me.", g: 2 },
        { q: "La televisione? Io ___ farei volentieri a meno.", a: "ne", options: ["ci", "la", "ne"], en: "Television? I'd gladly do without it.", g: 2 }
      ],
      roleplay: {
        scenario: "A friend shows you a sensational news story from social media. Question the source, insist on who actually said what, and explain where you get your own news and why.",
        role: "A friend who believes everything that circulates in group chats",
        starter: "Hai visto? Dicono che dal mese prossimo i treni regionali saranno gratis per tutti! L'ho letto in un gruppo, quindi sarà vero, no?"
      },
      culture: "Dislocations are so natural in spoken Italian that avoiding them makes you sound like a textbook. The famous exception is 'a me mi piace': everyone says it, but generations of teachers have corrected it, so avoid it in writing and in exams.",
      reading: {
        title: "«Le notizie bisogna andarsele a cercare»",
        text: "Carla Fumagalli conduce da dieci anni una trasmissione radiofonica di approfondimento. L'abbiamo incontrata a Milano.\n\nDottoressa Fumagalli, oggi di informazione ce n'è tantissima. È un bene?\n\nIn teoria sì. Il problema è che le notizie non le scegliamo più noi: sono gli algoritmi a decidere che cosa vediamo. È per questo che finiamo per leggere soltanto chi la pensa come noi.\n\nMolti sostengono che i giornali siano tutti di parte. Che ne pensa?\n\nUn giornale che si schiera non mi scandalizza, purché lo dichiari. A preoccuparmi sono piuttosto i siti che si presentano come neutrali e poi diffondono bufale. Lì la responsabilità è anche nostra: prima di condividere un articolo, quanti lo leggono fino in fondo?\n\nLei i social li usa?\n\nLi uso per lavoro, ma il telefono la sera lo spengo. Ci ho messo anni a capirlo: delle polemiche quotidiane si può fare benissimo a meno. Quelle che contano davvero, dopo una settimana, sono ancora lì.\n\nChe cosa consiglia a un giovane che vuole fare il suo mestiere?\n\nDi non dare retta a chi dice che il giornalismo è morto. È cambiato il modo di farlo, non il bisogno di qualcuno che verifichi i fatti. E poi gli direi di uscire dalla redazione: le storie bisogna andarsele a cercare per strada.\n\nDopo dieci anni non ne ha abbastanza?\n\nCi sono mattine in cui non ne posso più, lo ammetto. Poi arriva la lettera di un ascoltatore che ha cambiato idea su qualcosa grazie a noi, e capisco che ne vale ancora la pena. A questo lavoro ci tengo troppo.",
        questions: [
          { q: "Secondo la giornalista, chi decide oggi quali notizie vediamo?", options: ["I direttori dei giornali", "Gli algoritmi", "I lettori"], a: 1 },
          { q: "Che cosa la preoccupa di più?", options: ["I giornali che si schierano apertamente", "La mancanza di notizie", "I siti che sembrano neutrali ma diffondono bufale"], a: 2 },
          { q: "Come usa i social?", options: ["Per lavoro, e la sera spegne il telefono", "Non li usa affatto", "Soprattutto la sera, per seguire le polemiche"], a: 0 },
          { q: "Perché continua a fare questo lavoro?", options: ["Perché guadagna bene", "Perché gli ascoltatori le dimostrano che è utile", "Perché non saprebbe fare altro"], a: 1 },
          { q: "Da quanto tempo Carla Fumagalli conduce la sua trasmissione?", options: ["Da dieci anni", "Da vent'anni", "Da due anni"], a: 0 },
          { q: "Dove è stata incontrata la giornalista?", options: ["A Torino", "A Milano", "A Roma"], a: 1 },
          { q: "Secondo la giornalista, che cosa fanno in pochi prima di condividere un articolo?", options: ["Controllare chi l'ha scritto", "Leggerlo fino in fondo", "Chiedere il parere di un amico"], a: 1 },
          { q: "Secondo la giornalista, che cosa è cambiato nel giornalismo?", options: ["Il bisogno di verificare i fatti", "Niente, è tutto come prima", "Il modo di farlo"], a: 2 }
        ]
      },
      writing: {
        prompt: "Write a comment for the readers' forum of an online newspaper answering the question 'Where do you get your news, and whom do you trust?'. Contrast different sources and say what you are fed up with.",
        words: [140, 190],
        model: "Dove mi informo? Dipende\n\nLa televisione, in casa mia, non la accende più nessuno. Il telegiornale lo guardavo da ragazzo con i miei genitori; oggi le notizie le leggo sul telefono, la mattina, mentre vado al lavoro. È lì che mi sono reso conto di un problema: sono quasi sempre i titoli più esagerati a comparire per primi.\n\nDei social, sinceramente, non ne posso più. Non sono le opinioni diverse dalla mia a darmi fastidio, ma le polemiche inutili e le bufale che tutti condividono senza controllare. È per questo che ho deciso di pagare un abbonamento a un quotidiano: costa poco e, secondo me, ne vale la pena.\n\nDi chi mi fido? Di chi cita le fonti e ammette gli errori. Un giornale schierato lo accetto, purché distingua i fatti dai commenti. Ai giornalisti che urlano nei talk show, invece, non do più retta da tempo.\n\nIn fondo, però, la responsabilità è anche nostra: siamo noi lettori che dobbiamo imparare a scegliere. A questo ci tengo molto, e cerco di insegnarlo anche ai miei figli."
      },
      speaking: {
        prompt: "Talk for about a minute about a programme, podcast or newspaper that you follow regularly (or cannot stand) and explain why.",
        points: ["What it is and how you discovered it", "What you like or dislike about it", "How it compares with other media", "Whether you would recommend it"],
        model: "Vorrei parlare di un podcast di attualità che ascolto ogni mattina. Me l'ha consigliato un collega, e all'inizio non ci credevo molto. I podcast, di solito, li trovo troppo lunghi. Questo, invece, dura solo venti minuti e spiega una notizia alla volta. È la conduttrice che fa la differenza: parla in modo chiaro e non si schiera mai. Le fonti le cita sempre, e quando sbaglia lo ammette. Dei talk show televisivi, al contrario, non ne posso più, perché gli ospiti urlano e non si capisce niente. È per questo che la sera preferisco leggere un libro. A questo podcast ci tengo così tanto che ho deciso di sostenerlo con un piccolo abbonamento. Secondo me ne vale la pena, perché l'informazione di qualità ha un costo."
      }
    },
    {
      id: "b2-10",
      title: "Chiunque tu sia",
      subtitle: "Fixed prepositions and indefinites with the subjunctive",
      goals: [
        "Use verbs and adjectives with the preposition they require",
        "Say whoever, whatever, wherever and however with the subjunctive",
        "Discuss work, relationships and society with precision"
      ],
      vocab: [
        ["riuscire a", "to manage to", "Nonostante gli sforzi, non sono riuscita a convincerlo.", "Despite my efforts, I didn't manage to convince him."],
        ["cercare di", "to try to", "Cerca di arrivare puntuale, qualunque cosa succeda.", "Try to arrive on time, whatever happens."],
        ["contare su", "to count on", "Su di lei puoi contare in qualsiasi momento.", "You can count on her at any time."],
        ["fidarsi di", "to trust", "Non mi fido di chi promette troppo.", "I don't trust people who promise too much."],
        ["affidarsi a", "to rely on, to turn to", "Per la ristrutturazione ci siamo affidati a un'impresa locale.", "For the renovation we turned to a local firm."],
        ["abituarsi a", "to get used to", "Non mi sono ancora abituato a lavorare di notte.", "I still haven't got used to working nights."],
        ["dipendere da", "to depend on", "Il rinnovo del contratto dipende dai risultati dell'azienda.", "The renewal of the contract depends on the company's results."],
        ["impegnarsi a", "to commit oneself to", "Il Comune si è impegnato a costruire nuovi asili.", "The council has committed itself to building new nurseries."],
        ["vergognarsi di", "to be ashamed of", "Non c'è niente di cui vergognarsi nel chiedere aiuto.", "There is nothing to be ashamed of in asking for help."],
        ["rassegnarsi a", "to resign oneself to", "Molti giovani si sono rassegnati a lavorare senza un contratto stabile.", "Many young people have resigned themselves to working without a stable contract."],
        ["capace di", "capable of", "È capace di lavorare dodici ore senza fermarsi.", "He is capable of working twelve hours without stopping."],
        ["disposto a", "willing to", "Sarei disposta a trasferirmi, ovunque sia la sede.", "I would be willing to move, wherever the office is."],
        ["soddisfatto di", "satisfied with", "Nel complesso siamo soddisfatti dei risultati ottenuti.", "On the whole we are satisfied with the results achieved."],
        ["portato per", "gifted at, cut out for", "Fin da piccola era portata per le lingue.", "Ever since she was little she has had a gift for languages."],
        ["responsabile di", "responsible for", "Chi è responsabile della sicurezza in questo reparto?", "Who is responsible for safety in this department?"],
        ["il precariato", "job insecurity", "Il precariato rende difficile fare progetti a lungo termine.", "Job insecurity makes it hard to plan for the long term."],
        ["il volontariato", "volunteering", "Fa volontariato in una mensa per i poveri.", "She volunteers in a soup kitchen."],
        ["la convivenza", "living together", "Dopo due anni di convivenza hanno deciso di sposarsi.", "After two years of living together they decided to get married."],
        ["la fiducia", "trust, confidence", "Senza fiducia reciproca nessun rapporto può durare.", "Without mutual trust no relationship can last."],
        ["la parità", "equality", "La parità di stipendio tra uomini e donne è ancora lontana.", "Equal pay for men and women is still a long way off."],
        ["conciliare", "to reconcile, to balance", "Non è facile conciliare il lavoro con la vita privata.", "It isn't easy to balance work and private life."]
      ],
      grammar: [
        {
          h: "Verbs with fixed prepositions",
          body: "In Italian the preposition is part of the verb and has to be learnt with it. It often differs from English: you depend *on* someone but **dipendi da** qualcuno, think *about* but **pensi a**, take part *in* but **partecipi a**, laugh *at* but **ridi di**, get married *to* but **ti sposi con**.\n\nBefore an infinitive there is a rough guide. Verbs of starting, continuing, succeeding and getting used take **a** (**cominciare a**, **continuare a**, **riuscire a**, **provare a**, **abituarsi a**). Verbs of trying, deciding, stopping, hoping and remembering take **di** (**cercare di**, **decidere di**, **smettere di**, **sperare di**, **ricordarsi di**). Modal verbs, **preferire** and **desiderare** take nothing. Remember that **a** + thing is replaced by **ci** and **di** + thing by **ne**: **Ci riesco**, **Me ne vergogno**. After **su** a personal pronoun needs **di**: **Conto su di te**.",
          table: [
            ["Pattern", "Verbs", "Example"],
            ["a + infinito", "riuscire, provare, abituarsi, imparare, impegnarsi", "Non riesco a concentrarmi."],
            ["di + infinito", "cercare, decidere, smettere, sperare, vergognarsi", "Cerco di capire."],
            ["a + nome", "pensare, credere, partecipare, tenere, affidarsi", "Partecipo alla riunione."],
            ["di + nome", "fidarsi, innamorarsi, occuparsi, lamentarsi", "Mi fido di lei."],
            ["su", "contare, puntare, riflettere", "Conto su di te."],
            ["da", "dipendere, difendersi, guarire", "Dipende dal tempo."],
            ["con", "sposarsi, congratularsi, arrabbiarsi, prendersela", "Si è sposata con un collega."]
          ],
          thead: true,
          tcols: "iii",
          examples: [
            ["Ho provato a chiamarlo, ma non sono riuscito a parlargli.", "I tried to call him, but I didn't manage to speak to him."],
            ["Ha deciso di smettere di lavorare il sabato.", "She has decided to stop working on Saturdays."],
            ["Tutto dipende da quanto siete disposti a investire.", "It all depends on how much you are willing to invest."]
          ]
        },
        {
          h: "Adjectives with fixed prepositions",
          body: "Adjectives have their own prepositions too, and English is a poor guide. The usual slips are: 'responsible *for*' is **responsabile di** (not 'per'); 'satisfied *with*' is **soddisfatto di** (not 'con'); 'good *at*' is **bravo in** + noun or **bravo a** + infinitive; 'different *from*' is **diverso da**; 'interested *in*' is **interessato a**.\n\nAfter the preposition Italian uses the infinitive, never the gerund: 'I'm used to getting up early' is **Sono abituato ad alzarmi presto**.",
          table: [
            ["Adjective", "Meaning", "Example"],
            ["capace di", "capable of", "È capace di tutto."],
            ["abituato a", "used to", "Sono abituata a svegliarmi presto."],
            ["disposto a", "willing to", "Siamo disposti a trattare."],
            ["pronto a", "ready to", "Sei pronto a partire?"],
            ["soddisfatto / contento di", "satisfied / happy with", "Sono soddisfatta del risultato."],
            ["responsabile di", "responsible for", "È responsabile del progetto."],
            ["bravo in / a", "good at", "È brava in matematica e a disegnare."],
            ["adatto a", "suitable for", "Non è adatto a questo ruolo."],
            ["stufo / stanco di", "fed up with / tired of", "Sono stufo di aspettare."],
            ["diverso da", "different from", "È diverso dagli altri."]
          ],
          thead: true,
          tcols: "iei",
          examples: [
            ["Non sono abituato a parlare in pubblico.", "I'm not used to speaking in public."],
            ["È una persona capace di ascoltare.", "She is someone who is capable of listening."],
            ["Sono stufa di fare gli straordinari.", "I'm fed up with doing overtime."]
          ]
        },
        {
          h: "Chiunque, qualunque, ovunque, comunque + subjunctive",
          body: "Indefinites in **-unque** and **qualsiasi** introduce a clause meaning 'no matter who / what / where / how', and that clause takes the *subjunctive*: **Chiunque tu sia**, **Qualunque cosa dica**, **Ovunque vada**, **Comunque vada**. After a past main verb use the imperfect or pluperfect subjunctive: **Qualunque cosa dicesse, nessuno gli credeva**.\n\n**Chiunque** is always singular (**chiunque venga**, not 'vengano'). **Qualunque** and **qualsiasi** never change and go with a singular noun. When these words do not introduce a clause of their own there is no subjunctive: **Chiunque può sbagliare** (anyone can make a mistake), **Va bene qualsiasi giorno** (any day is fine). **Comunque** on its own also means 'anyway'.",
          table: [
            ["Word", "Meaning", "Example"],
            ["chiunque", "whoever", "Chiunque venga, sarà benvenuto."],
            ["qualunque / qualsiasi + nome", "whatever, whichever", "Qualsiasi decisione tu prenda, ti sosterrò."],
            ["qualunque cosa / qualsiasi cosa", "whatever", "Qualunque cosa succeda, chiamami."],
            ["ovunque / dovunque", "wherever", "Ovunque tu vada, ti seguirò."],
            ["comunque", "however, no matter how", "Comunque vada, sarà un successo."]
          ],
          thead: true,
          tcols: "iei",
          examples: [
            ["Chiunque abbia bisogno di aiuto può rivolgersi a noi.", "Whoever needs help can come to us."],
            ["Qualunque cosa dicesse, nessuno gli credeva.", "Whatever he said, nobody believed him."],
            ["Comunque la pensiate, vi chiedo di ascoltare.", "Whatever your view, I ask you to listen."],
            ["Chiunque può sbagliare.", "Anyone can make a mistake."]
          ]
        }
      ],
      phrases: [
        ["Chiunque tu sia, sei il benvenuto.", "Whoever you are, you are welcome."],
        ["Qualunque cosa succeda, conta su di me.", "Whatever happens, count on me."],
        ["Non riesco ad abituarmi a questi orari.", "I can't get used to these hours."],
        ["Ovunque vada, trova subito degli amici.", "Wherever she goes, she makes friends straight away."],
        ["Comunque vada, sarà stata una bella esperienza.", "However it goes, it will have been a good experience."],
        ["Sono disposta a fare qualsiasi lavoro.", "I am willing to do any job."],
        ["Cerca di non prendertela con lui.", "Try not to take it out on him."],
        ["Dipende da quanto sei disposto a rischiare.", "It depends on how much you are willing to risk."],
        ["È capace di tutto pur di vincere.", "He is capable of anything in order to win."],
        ["Mi fido di chiunque mantenga le promesse.", "I trust anyone who keeps their promises."],
        ["Fa volontariato ogni sabato mattina.", "She volunteers every Saturday morning."],
        ["Chiunque si impegni davvero può farcela.", "Anyone who really puts in the effort can make it."],
        ["La convivenza non è sempre facile.", "Living together isn't always easy."],
        ["Siamo riusciti a conciliare lavoro e famiglia.", "We managed to balance work and family."],
        ["Puoi fidarti di lui, è una persona affidabile.", "You can trust him, he's a reliable person."],
        ["Mi vergogno di non averla chiamata.", "I'm ashamed of not having called her."]
      ],
      dialogue: {
        title: "Restare o partire?",
        setting: "Nadia tells her friend Enrico that she has been offered a permanent job in another city, far from her partner.",
        lines: [
          ["Enrico", "Allora, Nadia, è vero che ti hanno offerto un contratto a tempo indeterminato a Trieste?", "So, Nadia, is it true that you've been offered a permanent contract in Trieste?"],
          ["Nadia", "Sì, dopo sei anni di precariato non riesco ancora a crederci. Però non ho ancora deciso di accettare.", "Yes, after six years of insecure jobs I still can't believe it. But I haven't decided to accept yet."],
          ["Enrico", "Come sarebbe? Chiunque al tuo posto avrebbe già firmato!", "What do you mean? Anyone in your place would have signed already!"],
          ["Nadia", "Lo so, ma dipende anche da Fabio. Lui qui ha lo studio e non è disposto a trasferirsi.", "I know, but it depends on Fabio too. He has his practice here and isn't willing to move."],
          ["Enrico", "E tu saresti capace di rinunciare a un'occasione simile per lui?", "And would you be capable of giving up an opportunity like this for him?"],
          ["Nadia", "Non lo so. Ovunque io vada, vorrei che ci fosse anche lui. Ma sono stufa di dipendere dai rinnovi ogni sei mesi.", "I don't know. Wherever I go, I'd like him to be there too. But I'm fed up with depending on renewals every six months."],
          ["Enrico", "Avete provato a pensare a una soluzione intermedia? Tanta gente fa la spola nel fine settimana.", "Have you tried thinking of a halfway solution? Lots of people travel back and forth at weekends."],
          ["Nadia", "Ci abbiamo pensato. Lui dice che, qualunque cosa io decida, cercherà di sostenermi. Però ho paura che la distanza ci allontani.", "We have thought about it. He says that, whatever I decide, he'll try to support me. But I'm afraid the distance will drive us apart."],
          ["Enrico", "Senti, comunque vada, due persone che si fidano l'una dell'altra ce la fanno. E tu su Fabio puoi contare.", "Listen, however it goes, two people who trust each other make it. And you can count on Fabio."],
          ["Nadia", "Hai ragione. Forse devo solo abituarmi all'idea che non si può avere tutto subito.", "You're right. Perhaps I just need to get used to the idea that you can't have everything at once."],
          ["Enrico", "Ecco. Accetta e provaci per un anno: qualsiasi scelta si può sempre rivedere.", "Exactly. Accept and give it a go for a year: any choice can always be reconsidered."],
          ["Nadia", "Va bene, mi hai convinta a provarci. Ma se va male, me la prendo con te!", "All right, you've persuaded me to give it a go. But if it goes badly, I'm blaming you!"]
        ],
        questions: [
          { q: "What has Nadia been offered?", options: ["A six-month renewal", "A job in Fabio's practice", "A permanent contract in Trieste"], a: 2 },
          { q: "Why is she hesitating?", options: ["Her partner is not willing to move", "The salary is too low", "She doesn't like Trieste"], a: 0 },
          { q: "What does Enrico advise her to do?", options: ["Turn the job down", "Accept and try it for a year", "Ask Fabio to change career"], a: 1 },
          { q: "How long has Nadia been in insecure work?", options: ["Six years", "Six months", "One year"], a: 0 },
          { q: "What halfway solution does Enrico say many people choose?", options: ["Travel back and forth at weekends", "Change jobs every year", "Work from home"], a: 0 },
          { q: "What is Nadia afraid of?", options: ["That Fabio will lose his job", "That the distance will drive them apart", "That she won't like her new colleagues"], a: 1 }
        ]
      },
      drills: [
        { q: "Non riesco ___ capire che cosa vuole.", a: "a", options: ["di", "a", "da"], en: "I can't work out what he wants.", g: 0 },
        { q: "Cerca ___ non fare tardi stasera.", a: "di", options: ["a", "di", "per"], en: "Try not to be late tonight.", g: 0 },
        { q: "Tutto dipende ___ risultati del colloquio.", a: "dai", options: ["dai", "sui", "ai"], en: "Everything depends on the results of the interview.", g: 0 },
        { q: "Puoi contare ___ di me, qualunque cosa succeda.", a: "su", options: ["a", "con", "su"], en: "You can count on me, whatever happens.", g: 0 },
        { q: "Chiunque ___ entrare deve mostrare un documento.", a: "voglia", options: ["vogliano", "voglia", "volessero"], en: "Whoever wishes to enter must show an identity document.", g: 2 },
        { q: "Qualunque cosa tu ___, io sarò dalla tua parte.", a: "decida", options: ["decidi", "deciderai", "decida"], en: "Whatever you decide, I'll be on your side.", g: 2 },
        { q: "Ovunque ___, si lamentava del cibo.", a: "andasse", options: ["vada", "andasse", "andrà"], en: "Wherever he went, he complained about the food.", g: 2 },
        { q: "Sono abituata ___ in piedi tutto il giorno.", a: "a stare", options: ["a stare", "di stare", "stando"], en: "I'm used to being on my feet all day.", g: 1 },
        { q: "È una persona capace ___ ascoltare gli altri.", a: "di", options: ["a", "di", "per"], en: "She is someone capable of listening to others.", g: 1 },
        { q: "Chi è responsabile ___ questo ritardo?", a: "di", options: ["per", "a", "di"], en: "Who is responsible for this delay?", g: 1, typed: false },
        { q: "Non mi fido ___ sue promesse.", a: "delle", options: ["alle", "delle", "sulle"], en: "I don't trust his promises.", g: 0 },
        { q: "Comunque ___ le cose, non cambierò idea.", a: "vadano", options: ["vanno", "vadano", "andranno"], en: "However things go, I won't change my mind.", g: 2 },
        { q: "Sei disposto ___ lavorare anche il sabato?", a: "a", options: ["di", "per", "a"], en: "Are you willing to work on Saturdays too?", g: 1 },
        { q: "Ha smesso ___ fumare dopo la nascita del figlio.", a: "di", options: ["a", "da", "di"], en: "He stopped smoking after his son was born.", g: 0 },
        { q: "Qualsiasi lavoro ___, lo fa con impegno.", a: "faccia", options: ["fa", "faccia", "farebbe"], en: "Whatever job she does, she does it with commitment.", g: 2 },
        { q: "Si è innamorata ___ un collega di Torino.", a: "di", options: ["con", "di", "a"], en: "She fell in love with a colleague from Turin.", g: 0 },
        { q: "Non siamo soddisfatti ___ servizio ricevuto.", a: "del", options: ["con il", "al", "del"], en: "We are not satisfied with the service we received.", g: 1 },
        { q: "Mi sono abituato ___ clima in poche settimane.", a: "al", options: ["al", "del", "dal"], en: "I got used to the climate in a few weeks.", g: 0 },
        { q: "Chiunque ___ telefonato, non ha lasciato messaggi.", a: "abbia", options: ["ha", "abbiano", "abbia"], en: "Whoever phoned didn't leave a message.", g: 2 },
        { q: "Ha deciso ___ accettare il posto a Trieste.", a: "di", options: ["a", "di", "per"], en: "She has decided to accept the job in Trieste.", g: 0 },
        { q: "È molto diverso ___ come me lo immaginavo.", a: "da", options: ["di", "da", "che"], en: "It is very different from how I imagined it.", g: 1 },
        { q: "Pensa sempre ___ lavoro, anche in vacanza.", a: "al", options: ["al", "del", "sul"], en: "He is always thinking about work, even on holiday.", g: 0 },
        { q: "Si è arrabbiata ___ me perché non l'ho avvisata.", a: "con", options: ["di", "su", "con"], en: "She got angry with me because I didn't let her know.", g: 0 },
        { q: "Mi vergogno ___ quello che ho detto ieri sera.", a: "di", options: ["di", "a", "su"], en: "I'm ashamed of what I said last night.", g: 0 },
        { q: "Mio fratello è sempre stato bravo ___ matematica.", a: "in", options: ["su", "in", "di"], en: "My brother has always been good at maths.", g: 1, typed: false },
        { q: "La mia collega è molto brava ___ organizzare il lavoro degli altri.", a: "a", options: ["a", "in", "di"], en: "My colleague is very good at organising other people's work.", g: 1 },
        { q: "Non sono mai stato portato ___ lo sport.", a: "per", options: ["su", "per", "di"], en: "I've never been cut out for sport.", g: 1 },
        { q: "Sono stanca ___ sentire sempre le stesse scuse.", a: "di", options: ["da", "a", "di"], en: "I'm tired of always hearing the same excuses.", g: 1 },
        { q: "Siamo abituati ___ insieme ogni domenica.", a: "a pranzare", options: ["di pranzare", "pranzando", "a pranzare"], en: "We're used to having lunch together every Sunday.", g: 1 },
        { q: "Sono contento ___ come è andato il colloquio.", a: "di", options: ["da", "con", "di"], en: "I'm happy with how the interview went.", g: 1 },
        { q: "Chiunque ___ fare volontariato, anche chi lavora tutto il giorno.", a: "può", options: ["possa", "possano", "può"], en: "Anyone can volunteer, even people who work all day.", g: 2 },
        { q: "Qualunque scelta tu ___, ti starò vicino.", a: "faccia", options: ["facciano", "faccia", "facessi"], en: "Whatever choice you make, I'll stand by you.", g: 2 },
        { q: "Ovunque ___ in vacanza, mio padre si portava dietro il lavoro.", a: "andassimo", options: ["andiamo", "andassimo", "andremo"], en: "Wherever we went on holiday, my father took his work with him.", g: 2 },
        { q: "Non so se verrà tua sorella; io parto ___ domani.", a: "comunque", options: ["chiunque", "comunque", "ovunque"], en: "I don't know if your sister will come; I'm leaving tomorrow anyway.", g: 2 },
        { q: "Dovunque tu ___ di vivere, verrò a trovarti.", a: "decida", options: ["decida", "decidessi", "decidano"], en: "Wherever you decide to live, I'll come and visit you.", g: 2 },
        { q: "Puoi chiamarmi a ___ ora, anche di notte.", a: "qualsiasi", options: ["chiunque", "qualsiasi", "ovunque"], en: "You can call me at any time, even at night.", g: 2 }
      ],
      roleplay: {
        scenario: "A colleague has been offered a two-year transfer abroad and asks for your advice. Find out what they are willing to do and what the decision depends on, then give your opinion.",
        role: "An undecided colleague who keeps finding new objections",
        starter: "Mi hanno proposto di trasferirmi nella sede di Lisbona per due anni. Non riesco a decidere: tu al mio posto che cosa faresti?"
      },
      culture: "The 'posto fisso', a permanent job, has long been a national ideal in Italy and is still a key factor in decisions such as leaving the parental home or getting a mortgage. The two contract types you will hear about constantly are 'a tempo indeterminato' (permanent) and 'a tempo determinato' (fixed-term).",
      reading: {
        title: "Il ritorno ai piccoli paesi",
        text: "Fino a qualche anno fa, chiunque volesse fare carriera doveva rassegnarsi a lasciare il proprio paese per una grande città. Oggi, grazie al lavoro da remoto, qualcosa sta cambiando: sempre più giovani decidono di tornare, o di trasferirsi per la prima volta, nei piccoli centri dell'Appennino.\n\nMartina, trentun anni, programmatrice, è una di loro. «A Milano ero stufa di spendere metà dello stipendio per una stanza», racconta. «Qui, con la stessa cifra, ho una casa con il giardino. E riesco finalmente a conciliare il lavoro con il resto della vita».\n\nNon tutto, però, è semplice. Chi arriva deve abituarsi a fare a meno di molti servizi: l'ospedale più vicino è a quaranta minuti e la connessione, ovunque si abiti, dipende ancora dal tempo. «Bisogna essere disposti a cambiare abitudini», ammette Martina. «Qualunque cosa ti serva, devi organizzarti in anticipo».\n\nC'è poi il rapporto con gli abitanti. All'inizio i nuovi arrivati vengono guardati con una certa diffidenza: per conquistare la fiducia del paese non basta comprare casa. Molti scelgono perciò di impegnarsi nel volontariato o di partecipare alle feste locali. «Comunque la si pensi, qui nessuno è anonimo», dice il sindaco. «Su un vicino puoi sempre contare, ma devi essere capace di ricambiare».\n\nIl Comune, dal canto suo, cerca di aiutare chi arriva: offre case a prezzo ridotto a chiunque si impegni a restare almeno cinque anni e ha aperto uno spazio di lavoro condiviso nell'ex scuola elementare.\n\nI risultati? In tre anni gli abitanti sono passati da 640 a 702. Non è una rivoluzione, ma per un paese che temeva di scomparire è un segnale di cui essere soddisfatti.",
        questions: [
          { q: "Perché Martina ha lasciato Milano?", options: ["Perché aveva perso il lavoro", "Perché la vita costava troppo", "Perché voleva cambiare professione"], a: 1 },
          { q: "Quale difficoltà incontra chi si trasferisce in paese?", options: ["La mancanza di alcuni servizi", "Il costo delle case", "L'impossibilità di lavorare da remoto"], a: 0 },
          { q: "Come si conquista la fiducia degli abitanti?", options: ["Comprando una casa", "Lavorando in Comune", "Partecipando alla vita del paese"], a: 2 },
          { q: "Che cosa offre il Comune ai nuovi arrivati?", options: ["Un posto di lavoro fisso", "Case a prezzo ridotto per chi resta cinque anni", "Un collegamento veloce a internet"], a: 1 },
          { q: "Quanti anni ha Martina?", options: ["Quarant'anni", "Venticinque anni", "Trentun anni"], a: 2 },
          { q: "Che cosa ha Martina in paese, spendendo quanto spendeva a Milano?", options: ["Una casa con il giardino", "Un ufficio tutto suo", "Una stanza in centro"], a: 0 },
          { q: "Da che cosa dipende ancora la connessione?", options: ["Dal numero di abitanti", "Dal Comune", "Dal tempo"], a: 2 },
          { q: "Dove ha aperto il Comune lo spazio di lavoro condiviso?", options: ["Nell'ex scuola elementare", "Nella piazza del paese", "In una vecchia chiesa"], a: 0 }
        ]
      },
      writing: {
        prompt: "A younger friend has to choose between a secure job at home and an uncertain but exciting opportunity abroad. Write a letter giving your advice: what you would be willing to do in their place, what it depends on and what they can count on.",
        words: [140, 190],
        model: "Caro Luca,\nho letto la tua mail e capisco che tu non riesca a decidere: non capita tutti i giorni di dover scegliere tra un posto sicuro e un'avventura.\n\nQualunque cosa ti dicano gli altri, cerca prima di tutto di capire che cosa vuoi tu. Se resti solo per paura, tra dieci anni potresti pentirti di non aver provato. D'altra parte, non devi vergognarti di tenere alla stabilità: dipende dal tipo di vita a cui sei abituato.\n\nIo, al tuo posto, sarei disposta a rischiare. Sei giovane, sei portato per le lingue e sei capace di adattarti: ovunque tu vada, troverai degli amici in poche settimane. E poi un anno all'estero non è una scelta definitiva: comunque vada, avrai imparato qualcosa.\n\nTi consiglio però di informarti bene sul contratto e di non fidarti delle promesse fatte solo a voce.\n\nQualsiasi decisione tu prenda, sappi che puoi contare su di me e sulla tua famiglia. Chiunque ti voglia bene sarà dalla tua parte.\n\nFammi sapere!\nUn abbraccio,\nPaola"
      },
      speaking: {
        prompt: "Talk for about a minute about what makes a good friend or a good colleague, and say whether you are that kind of person yourself.",
        points: ["The qualities you value most", "An example from work or private life", "Your own strengths and weaknesses", "What you are trying to improve"],
        model: "Secondo me, un buon amico è prima di tutto una persona su cui si può contare. Non importa quante volte ci si vede: qualunque cosa succeda, sai che lui c'è. Deve essere capace di ascoltare senza giudicare e disposto a dire la verità, anche quando non fa piacere. Io mi fido soltanto di chi mantiene le promesse. Al lavoro, invece, apprezzo i colleghi che cercano di risolvere i problemi anziché lamentarsi. Chiunque abbia lavorato in un gruppo sa quanto dipende dall'atteggiamento delle persone. Per quanto mi riguarda, credo di essere un amico affidabile, ma non sempre riesco a trovare il tempo per tutti. Sono abituato a rimandare le telefonate, e di questo un po' mi vergogno. Sto cercando di migliorare, perché all'amicizia ci tengo molto. Comunque vada, spero che i miei amici sappiano di poter contare su di me."
      }
    }
  ]
});
