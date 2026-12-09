/* The privacy notice (/privacy) and the terms (/terms) of the self-hosted course, in English, Russian and Hebrew.
   Generic wording for a free, invite-only, volunteer-run course. If what the server keeps or who it talks to
   changes (see server/src), change these texts and UPDATED with it. */
(function () {
  "use strict";
  const UPDATED = "2026-12-09";
  const DOCS = {
    en: {
      name: "English", updated: "Last updated: {date}", back: "Back to the course", privacy_link: "Privacy", terms_link: "Terms",
      privacy: { title: "Privacy", parts: [
        ["Who runs this", ["Italiano A1–B2 is a free, non-commercial Italian course run by a volunteer for people who were personally invited. There is no company behind it. If you have a question about your data, ask the person who gave you the invite code."]],
        ["What is kept about you", [
          "When you sign in with Google, the course receives and keeps your name, your email address and the identifier Google uses for your account. It never sees your Google password and asks Google for nothing else.",
          "It keeps your course progress (lessons done, exercise results, review schedule, settings), when your account was created and when you last used it.",
          "If the course voice or the tutor is switched on, it keeps a daily count of how much voice, speaking check and tutor you used, so that no one can run up the bill.",
          "Like any web server, it writes technical logs: internet address, time and the page requested.",
          "It keeps a short record of sign-in attempts for 30 days: the time, whether it worked or why not, the kind of device and browser (for example “iPhone, Safari”), and your email address once Google has confirmed it. This also applies if you try to sign in and are not let in. It is there so the people who run the course can help when someone cannot get in."]],
        ["Your voice", ["If the speaking check is switched on and you press the microphone button, your recording is sent through the course server to Microsoft Azure Speech, which returns the words it heard and a pronunciation score. The course server does not store the recording. If you prefer not to send your voice, use the “I can't speak right now” button or type instead."]],
        ["The tutor", ["If the tutor is switched on, what you write or say to it (your chat messages, the answers you ask it to mark, and your questions) is sent through the course server to Anthropic, the company behind the Claude AI model, which writes the reply. Your name and email address are not sent with it. The course server does not keep your conversations or your texts; it keeps only a daily count of how much you used the tutor. Text from the tutor (its replies, your corrected answers and the listening texts it writes) that you have read aloud with the course voice is sent to Microsoft Azure Speech to make the audio, and that audio is not kept on the server. Anthropic may keep what it receives for a limited time under its own terms. Do not put private details about yourself or other people into tutor conversations. If you prefer not to use the tutor, the rest of the course works without it."]],
        ["What is not done", ["No advertising, no analytics, no tracking, and your data is not sold or handed to anyone for their own use. The people who run the course can see the list of learners (name, email, last visit) and the recent sign-in attempts in order to manage access."]],
        ["Other services involved", [
          "Google: sign-in, and the fonts on these pages, which your browser loads from Google.",
          "Microsoft Azure Speech: the Italian voices and the speaking check, when switched on.",
          "Anthropic: the tutor, when switched on.",
          "A hosting provider, and possibly a network provider in front of it, run the server and carry the traffic. They may be in another country than yours."]],
        ["Cookies and your browser", ["The course sets only the cookies needed to sign you in and keep you signed in. Your progress is also kept in your browser's storage so the course responds quickly; signing out removes it from that browser."]],
        ["Keeping and deleting", ["Your data is kept for as long as you have an account. To have your account and progress deleted, ask the person who invited you; deleting is immediate, though copies may stay in backups for a limited time."]],
        ["Changes", ["If this notice changes in a way that matters, the date at the top changes with it."]],
      ] },
      terms: { title: "Terms of use", parts: [
        ["What this is", ["Italiano A1–B2 is a free Italian course run by a volunteer, with no commercial purpose. By using it you agree to these few terms."]],
        ["Access", ["The course is for people who were invited. Your account is for you; please do not pass the invite code on without asking. Access can be withdrawn at any time, for example if the course is misused."]],
        ["No guarantees", [
          "The course is provided as it is. It may be unavailable, change or stop without notice, and saved progress may be lost.",
          "The Italian content and the translations were written with the help of AI and have not been fully reviewed by native speakers, so mistakes are possible. The voice and the pronunciation scores are automatic and can be wrong. The tutor's answers, corrections and marks are written by AI and can be wrong too.",
          "The course prepares for the CILS and CELI exams but is not connected to, or endorsed by, the bodies that run them, and it does not promise any exam result."]],
        ["Fair use", ["Use the course to learn. Do not try to break it, get around its limits, reach other learners' data, or load it automatically."]],
        ["Reusing the material", ["The course content is under the Creative Commons BY-NC-SA 4.0 licence and the code under the PolyForm Noncommercial 1.0.0 licence: you may share and adapt them for non-commercial purposes under those licences."]],
        ["Responsibility", ["As far as the law allows, the people who run the course are not liable for any loss arising from using it or from not being able to use it."]],
        ["Changes", ["These terms may change; the date at the top shows the latest version. Continuing to use the course means you accept them."]],
      ] },
    },
    ru: {
      name: "Русский", updated: "Обновлено: {date}", back: "Вернуться к курсу", privacy_link: "Конфиденциальность", terms_link: "Условия",
      privacy: { title: "Конфиденциальность", parts: [
        ["Кто ведёт курс", ["Italiano A1–B2 — бесплатный некоммерческий курс итальянского языка, который ведёт волонтёр для лично приглашённых людей. За ним не стоит никакая компания. Если у вас есть вопрос о ваших данных, обратитесь к тому, кто дал вам код приглашения."]],
        ["Что о вас хранится", [
          "Когда вы входите через Google, курс получает и хранит ваше имя, адрес электронной почты и идентификатор вашей учётной записи Google. Пароль от Google курс не видит и ничего больше у Google не запрашивает.",
          "Хранятся ваши успехи в курсе (пройденные уроки, результаты упражнений, расписание повторений, настройки), дата создания учётной записи и дата последнего посещения.",
          "Если включён голос курса или репетитор, ведётся ежедневный счёт того, сколько озвучивания, проверки речи и репетитора вы использовали, чтобы никто не мог чрезмерно увеличить расходы.",
          "Как и любой веб-сервер, он ведёт технические журналы: интернет-адрес, время и запрошенная страница.",
          "В течение 30 дней хранится краткая запись о попытках входа: время, удалась ли попытка или почему нет, тип устройства и браузера (например, «iPhone, Safari») и ваш адрес электронной почты, когда Google его подтвердил. Это касается и случаев, когда вы пытаетесь войти, но вас не пускают. Запись нужна, чтобы те, кто ведёт курс, могли помочь, если кто-то не может войти."]],
        ["Ваш голос", ["Если включена проверка речи и вы нажимаете кнопку микрофона, запись передаётся через сервер курса в Microsoft Azure Speech, который возвращает распознанные слова и оценку произношения. Сервер курса запись не хранит. Если вы не хотите отправлять свой голос, нажмите кнопку «Сейчас не могу говорить» или печатайте."]],
        ["Репетитор", ["Если репетитор включён, то, что вы ему пишете или говорите (сообщения в разговоре, ответы, которые вы просите проверить, и ваши вопросы), передаётся через сервер курса в Anthropic — компанию, создавшую ИИ-модель Claude, которая и пишет ответ. Ваше имя и адрес электронной почты при этом не передаются. Сервер курса не хранит ваши разговоры и тексты; он ведёт только ежедневный счёт того, сколько вы пользовались репетитором. Тексты репетитора (его ответы, ваши исправленные ответы и написанные им тексты для аудирования), которые вы прослушиваете голосом курса, передаются в Microsoft Azure Speech для создания звука, и этот звук на сервере не хранится. Anthropic может некоторое время хранить полученное на собственных условиях. Не сообщайте репетитору личные сведения о себе или о других людях. Если вы не хотите пользоваться репетитором, остальной курс работает и без него."]],
        ["Чего здесь нет", ["Нет рекламы, аналитики и отслеживания; ваши данные не продаются и не передаются никому для их собственных целей. Те, кто ведёт курс, видят список учащихся (имя, адрес почты, последнее посещение) и недавние попытки входа, чтобы управлять доступом."]],
        ["Какие ещё сервисы участвуют", [
          "Google: вход, а также шрифты на этих страницах, которые ваш браузер загружает с серверов Google.",
          "Microsoft Azure Speech: итальянские голоса и проверка речи, если они включены.",
          "Anthropic: репетитор, если он включён.",
          "Хостинг-провайдер и, возможно, сетевой провайдер перед ним обеспечивают работу сервера и передачу данных. Они могут находиться в другой стране."]],
        ["Файлы cookie и ваш браузер", ["Курс использует только те файлы cookie, которые нужны для входа и сохранения сеанса. Ваши успехи хранятся также в памяти браузера, чтобы курс работал быстро; при выходе они удаляются из этого браузера."]],
        ["Хранение и удаление", ["Данные хранятся, пока у вас есть учётная запись. Чтобы удалить учётную запись и успехи, обратитесь к тому, кто вас пригласил; удаление происходит сразу, но копии могут некоторое время оставаться в резервных копиях."]],
        ["Изменения", ["Если это уведомление существенно изменится, изменится и дата вверху страницы."]],
      ] },
      terms: { title: "Условия использования", parts: [
        ["Что это", ["Italiano A1–B2 — бесплатный курс итальянского языка, который ведёт волонтёр без коммерческих целей. Пользуясь им, вы соглашаетесь с этими краткими условиями."]],
        ["Доступ", ["Курс предназначен для приглашённых. Учётная запись — только для вас; пожалуйста, не передавайте код приглашения дальше без разрешения. Доступ может быть отозван в любое время, например при злоупотреблении."]],
        ["Без гарантий", [
          "Курс предоставляется как есть. Он может быть недоступен, измениться или прекратить работу без предупреждения, а сохранённые успехи могут быть потеряны.",
          "Итальянские материалы и переводы написаны с помощью ИИ и не проверены полностью носителями языка, поэтому возможны ошибки. Озвучивание и оценки произношения автоматические и могут быть неверными. Ответы, исправления и оценки репетитора тоже пишет ИИ, и они могут быть неверными.",
          "Курс готовит к экзаменам CILS и CELI, но не связан с организациями, которые их проводят, не одобрен ими и не обещает какого-либо результата на экзамене."]],
        ["Добросовестное использование", ["Используйте курс для учёбы. Не пытайтесь нарушить его работу, обойти ограничения, получить доступ к данным других учащихся или обращаться к нему автоматически."]],
        ["Использование материалов", ["Материалы курса распространяются по лицензии Creative Commons BY-NC-SA 4.0, а код — по лицензии PolyForm Noncommercial 1.0.0: их можно распространять и перерабатывать в некоммерческих целях на условиях этих лицензий."]],
        ["Ответственность", ["В пределах, допускаемых законом, те, кто ведёт курс, не несут ответственности за какие-либо потери, связанные с его использованием или невозможностью им пользоваться."]],
        ["Изменения", ["Условия могут меняться; дата вверху показывает актуальную версию. Продолжая пользоваться курсом, вы принимаете их."]],
      ] },
    },
    he: {
      name: "עברית", updated: "עודכן לאחרונה: {date}", back: "חזרה לקורס", privacy_link: "פרטיות", terms_link: "תנאים",
      privacy: { title: "פרטיות", parts: [
        ["מי מפעיל את הקורס", ["Italiano A1–B2 הוא קורס איטלקית חינמי וללא מטרות רווח, שמופעל בהתנדבות עבור אנשים שהוזמנו אישית. אין מאחוריו חברה. אם יש לכם שאלה על המידע שלכם, פנו למי שנתן לכם את קוד ההזמנה."]],
        ["מה נשמר עליכם", [
          "כשאתם נכנסים עם Google, הקורס מקבל ושומר את שמכם, את כתובת הדוא״ל שלכם ואת המזהה ש־Google משתמשת בו לחשבון שלכם. הקורס אינו רואה את סיסמת Google שלכם ואינו מבקש מ־Google דבר נוסף.",
          "נשמרת ההתקדמות שלכם בקורס (שיעורים שהושלמו, תוצאות תרגילים, לוח החזרות, הגדרות), מועד יצירת החשבון ומועד השימוש האחרון.",
          "אם קול הקורס או המורה מופעלים, נשמרת ספירה יומית של כמות ההקראה, בדיקת הדיבור והשימוש במורה, כדי שאף אחד לא יוכל לנפח את העלויות.",
          "כמו כל שרת אינטרנט, הוא כותב יומנים טכניים: כתובת אינטרנט, שעה והדף שהתבקש.",
          "נשמר רישום קצר של ניסיונות כניסה למשך 30 יום: השעה, אם הניסיון הצליח או למה לא, סוג המכשיר והדפדפן (למשל ״iPhone, Safari״), וכתובת הדוא״ל שלכם אחרי ש־Google אישרה אותה. זה חל גם אם אתם מנסים להיכנס ולא מקבלים גישה. הרישום קיים כדי שמפעילי הקורס יוכלו לעזור כשמישהו לא מצליח להיכנס."]],
        ["הקול שלכם", ["אם בדיקת הדיבור מופעלת ואתם לוחצים על כפתור המיקרופון, ההקלטה נשלחת דרך שרת הקורס אל Microsoft Azure Speech, שמחזיר את המילים שזוהו וציון הגייה. שרת הקורס אינו שומר את ההקלטה. אם אתם מעדיפים לא לשלוח את קולכם, השתמשו בכפתור ״אני לא יכול/ה לדבר עכשיו״ או הקלידו."]],
        ["המורה", ["אם המורה מופעל, מה שאתם כותבים או אומרים לו (ההודעות בשיחה, התשובות שאתם מבקשים לבדוק והשאלות שלכם) נשלח דרך שרת הקורס אל Anthropic, החברה שמאחורי מודל הבינה המלאכותית Claude, שכותב את התשובה. שמכם וכתובת הדוא״ל שלכם אינם נשלחים יחד עם זה. שרת הקורס אינו שומר את השיחות ואת הטקסטים שלכם; הוא שומר רק ספירה יומית של כמות השימוש שלכם במורה. טקסטים של המורה (התשובות שלו, התשובות המתוקנות שלכם וטקסטי ההאזנה שהוא כותב) שאתם משמיעים בקול הקורס נשלחים אל Microsoft Azure Speech כדי ליצור את השמע, והשמע הזה אינו נשמר בשרת. Anthropic עשויה לשמור את מה שהיא מקבלת לזמן מוגבל, לפי התנאים שלה. אל תכתבו בשיחות עם המורה פרטים אישיים עליכם או על אנשים אחרים. אם אתם מעדיפים לא להשתמש במורה, שאר הקורס פועל גם בלעדיו."]],
        ["מה לא נעשה", ["אין פרסום, אין ניתוח שימוש ואין מעקב, והמידע שלכם אינו נמכר ואינו נמסר לאיש לשימושו. מפעילי הקורס רואים את רשימת הלומדים (שם, דוא״ל, ביקור אחרון) ואת ניסיונות הכניסה האחרונים כדי לנהל את הגישה."]],
        ["שירותים נוספים שמעורבים", [
          "Google: הכניסה, וכן הגופנים בדפים האלה, שהדפדפן שלכם טוען מ־Google.",
          "Microsoft Azure Speech: הקולות האיטלקיים ובדיקת הדיבור, כשהם מופעלים.",
          "Anthropic: המורה, כשהוא מופעל.",
          "ספק אירוח, ואולי ספק רשת שלפניו, מפעילים את השרת ומעבירים את התעבורה. ייתכן שהם נמצאים במדינה אחרת משלכם."]],
        ["עוגיות והדפדפן שלכם", ["הקורס משתמש רק בעוגיות הדרושות לכניסה ולשמירה על החיבור. ההתקדמות שלכם נשמרת גם באחסון של הדפדפן כדי שהקורס יגיב מהר; יציאה מהחשבון מוחקת אותה מאותו דפדפן."]],
        ["שמירה ומחיקה", ["המידע נשמר כל עוד יש לכם חשבון. כדי למחוק את החשבון ואת ההתקדמות, פנו למי שהזמין אתכם; המחיקה מיידית, אך עותקים עשויים להישאר בגיבויים לזמן מוגבל."]],
        ["שינויים", ["אם ההודעה הזאת תשתנה באופן מהותי, התאריך שבראש הדף ישתנה איתה."]],
      ] },
      terms: { title: "תנאי שימוש", parts: [
        ["מה זה", ["Italiano A1–B2 הוא קורס איטלקית חינמי שמופעל בהתנדבות, ללא מטרה מסחרית. השימוש בו מהווה הסכמה לתנאים הקצרים האלה."]],
        ["גישה", ["הקורס מיועד למוזמנים. החשבון שלכם מיועד לכם בלבד; אנא אל תעבירו את קוד ההזמנה הלאה בלי לשאול. הגישה יכולה להישלל בכל עת, למשל במקרה של שימוש לרעה."]],
        ["ללא אחריות", [
          "הקורס ניתן כמות שהוא. הוא עשוי לא להיות זמין, להשתנות או להיפסק ללא הודעה, וההתקדמות השמורה עלולה ללכת לאיבוד.",
          "התוכן האיטלקי והתרגומים נכתבו בעזרת בינה מלאכותית ולא נבדקו במלואם בידי דוברים ילידיים, ולכן ייתכנו טעויות. ההקראה וציוני ההגייה אוטומטיים ועלולים לטעות. גם התשובות, התיקונים והציונים של המורה נכתבים בידי בינה מלאכותית ועלולים להיות שגויים.",
          "הקורס מכין לבחינות CILS ו־CELI, אך אינו קשור לגופים שעורכים אותן, אינו מאושר על ידיהם ואינו מבטיח תוצאה כלשהי בבחינה."]],
        ["שימוש הוגן", ["השתמשו בקורס כדי ללמוד. אל תנסו לשבש אותו, לעקוף את מגבלותיו, להגיע למידע של לומדים אחרים או לפנות אליו באופן אוטומטי."]],
        ["שימוש חוזר בחומרים", ["תוכן הקורס מופץ ברישיון Creative Commons BY-NC-SA 4.0 והקוד ברישיון PolyForm Noncommercial 1.0.0: מותר לשתף ולעבד אותם למטרות לא מסחריות בהתאם לרישיונות האלה."]],
        ["אחריות", ["ככל שהחוק מתיר, מפעילי הקורס אינם אחראים לכל נזק שנובע מהשימוש בקורס או מחוסר האפשרות להשתמש בו."]],
        ["שינויים", ["התנאים עשויים להשתנות; התאריך שבראש הדף מציין את הגרסה העדכנית. המשך השימוש בקורס פירושו שאתם מקבלים אותם."]],
      ] },
    },
  };
  const $ = (id) => document.getElementById(id);
  const which = /terms/.test(location.pathname) ? "terms" : "privacy";
  const asked = new URLSearchParams(location.search).get("lang");
  const want = (asked ? [asked] : []).concat(navigator.languages || [navigator.language || "en"]).map((l) => String(l).slice(0, 2).toLowerCase().replace("iw", "he"));
  const lang = want.find((l) => DOCS[l]) || "en", T = DOCS[lang], doc = T[which];
  const el = (tag, text) => { const x = document.createElement(tag); x.textContent = text; return x; };
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  document.title = doc.title + " · Italiano A1–B2";
  $("title").textContent = doc.title;
  $("updated").textContent = T.updated.replace("{date}", new Date(UPDATED + "T12:00:00Z").toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" }));
  doc.parts.forEach(([head, paras]) => { $("body").append(el("h2", head), ...paras.map((p) => el("p", p))); });
  for (const code in DOCS) {
    const a = el(code === lang ? "b" : "a", DOCS[code].name);
    if (code !== lang) { a.className = "link"; a.href = which + "?lang=" + code; }
    a.lang = code; $("langs").append(a);
  }
  const keep = asked ? "?lang=" + lang : "";
  $("other").textContent = which === "terms" ? T.privacy_link : T.terms_link;
  $("other").href = (which === "terms" ? "privacy" : "terms") + keep;
  $("back").textContent = T.back;
})();
