/* Sign-in page for the self-hosted course. Stands alone: the course scripts are not served to signed-out visitors. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  // English unless the browser asks for Russian or Hebrew. (The course's own language setting belongs to the
  // account, which is not known yet on this page.)
  const TEXT = {
    en: {
      intro: "This course is open to invited learners. Sign in with your Google account; the first time, you will be asked for the invite code you were given.",
      google: "Continue with Google", code_label: "Invite code", join: "Join the course", other: "Use a different account", privacy: "Privacy", terms: "Terms",
      code: "One more step: enter the invite code you were given.",
      bad_code: "That is not the invite code. Check it and try again.",
      no_ticket: "That took too long or too many tries. Please sign in again.",
      slow_down: "Too many wrong codes are being tried right now. Wait a few minutes and try again.",
      blocked: "This account does not have access to the course.",
      closed: "The course is not taking new learners at the moment.",
      error: "Sign-in did not complete. Please try again.",
      none: "Sign-in is not set up on this server yet.",
      down: "The server cannot be reached. Try again in a moment.",
    },
    ru: {
      intro: "Курс открыт для приглашённых учащихся. Войдите через свою учётную запись Google; в первый раз нужно будет ввести полученный вами код приглашения.",
      google: "Продолжить с Google", code_label: "Код приглашения", join: "Присоединиться к курсу", other: "Войти под другой учётной записью", privacy: "Конфиденциальность", terms: "Условия",
      code: "Ещё один шаг: введите полученный вами код приглашения.",
      bad_code: "Это не код приглашения. Проверьте его и попробуйте ещё раз.",
      no_ticket: "Прошло слишком много времени или было слишком много попыток. Пожалуйста, войдите снова.",
      slow_down: "Сейчас вводится слишком много неверных кодов. Подождите несколько минут и попробуйте ещё раз.",
      blocked: "У этой учётной записи нет доступа к курсу.",
      closed: "Сейчас курс не принимает новых учащихся.",
      error: "Вход не завершён. Пожалуйста, попробуйте ещё раз.",
      none: "Вход на этом сервере ещё не настроен.",
      down: "Сервер недоступен. Попробуйте чуть позже.",
    },
    he: {
      intro: "הקורס פתוח ללומדים מוזמנים. היכנסו עם חשבון Google שלכם; בפעם הראשונה תתבקשו להזין את קוד ההזמנה שקיבלתם.",
      google: "המשך עם Google", code_label: "קוד הזמנה", join: "הצטרפות לקורס", other: "כניסה עם חשבון אחר", privacy: "פרטיות", terms: "תנאים",
      code: "עוד צעד אחד: הזינו את קוד ההזמנה שקיבלתם.",
      bad_code: "זה לא קוד ההזמנה. בדקו אותו ונסו שוב.",
      no_ticket: "עבר יותר מדי זמן או שהיו יותר מדי ניסיונות. היכנסו שוב.",
      slow_down: "כרגע מוזנים יותר מדי קודים שגויים. המתינו כמה דקות ונסו שוב.",
      blocked: "לחשבון הזה אין גישה לקורס.",
      closed: "הקורס אינו מקבל לומדים חדשים כרגע.",
      error: "הכניסה לא הושלמה. נסו שוב.",
      none: "הכניסה עדיין לא הוגדרה בשרת הזה.",
      down: "אין גישה לשרת. נסו שוב בעוד רגע.",
    },
  };
  const want = (navigator.languages || [navigator.language || "en"]).map((l) => String(l).slice(0, 2).toLowerCase().replace("iw", "he"));
  const lang = want.find((l) => TEXT[l]) || "en";
  const NOTES = TEXT[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = NOTES[el.dataset.t]; });
  const note = (key) => { const n = $("note"); n.textContent = NOTES[key] || NOTES.error; n.hidden = false; };
  const post = (path, body) => fetch("api/auth/" + path, {
    method: "POST", headers: { "Content-Type": "application/json", "X-Requested-With": "italiano" }, body: JSON.stringify(body),
  }).then((r) => r.json());
  let cfg = { google: false, dev: false };
  // step "start": choose how to sign in. step "code": signed in for the first time, the invite code is next.
  function show(step) {
    $("google").hidden = step !== "start" || !cfg.google;
    $("dev").hidden = step !== "start" || !cfg.dev;
    $("code").hidden = step !== "code";
    $("intro").hidden = step === "code";
    if (step === "code") $("code-value").focus();
  }
  const arrived = (status) => {
    if (status === "active") location.href = "./";
    else if (status === "code") { note("code"); show("code"); }
    else { note(status || "error"); show("start"); }
  };

  const s = new URLSearchParams(location.search).get("s");
  fetch("api/auth/config").then((r) => r.json()).then((c) => {
    cfg = c;
    if (!cfg.google && !cfg.dev) { show("start"); return note("none"); }
    if (s) arrived(s); else show("start");
  }).catch(() => note("down"));

  $("dev").addEventListener("submit", (e) => {
    e.preventDefault();
    post("dev", { email: $("dev-email").value }).then((out) => arrived(out.status)).catch(() => note("down"));
  });
  $("code").addEventListener("submit", (e) => {
    e.preventDefault();
    post("register", { code: $("code-value").value }).then((out) => {
      if (out.status === "active") return arrived("active");
      if (out.error === "bad_code" || out.error === "slow_down") { $("code-value").select(); return note(out.error); }
      arrived(out.error || "error");
    }).catch(() => note("down"));
  });
})();
