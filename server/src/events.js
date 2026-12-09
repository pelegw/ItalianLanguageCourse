/* Sign-in attempts, kept so an admin can see why someone could not get in (GET /api/admin/access).
   One row per attempt: when, how it ended, a coarse device label ("iPhone, Safari") and the email once Google
   has confirmed it. Never an internet address, a raw user-agent, a token or a state value (only its SHA-256).
   Kept 30 days, at most 1,000 rows without an email and 5,000 in all. Recording never breaks or slows a sign-in:
   every function here catches its own errors, and the hooks in index.js wait for it at most two seconds. */
"use strict";

module.exports = function events({ env, LOCAL, q, sha, TICKET_MINUTES }) {
  const KEEP_DAYS = 30, MAX_ANON = 1000, MAX_ROWS = 5000, WINDOW = 10 * 60000, TAP_SECONDS = 5;
  // RETURN_S: seconds after which a round trip to Google that has not come back counts as "did not come back" (the
  // oauth cookie lives 600 s). ANON_PER_WINDOW: rows without an email per ten minutes. The tests change both; that is
  // only honoured on localhost.
  const local = (name, dflt) => {
    if (!env[name]) return dflt;
    if (LOCAL && Number(env[name]) > 0) return Number(env[name]);
    console.warn(name + " is ignored unless PUBLIC_URL is localhost."); return dflt;
  };
  const RETURN_S = local("EVENT_RETURN_SECONDS", 600), ANON_PER_WINDOW = local("EVENT_ANON_PER_WINDOW", 120);
  const quiet = (what) => (e) => { console.error("sign-in record (" + what + "):", String((e && e.message) || e)); };
  // Even the synchronous part of a recording call cannot throw into a sign-in.
  const safe = (what, fn) => (...args) => { try { return fn(...args); } catch (e) { quiet(what)(e); return Promise.resolve(); } };
  const within = (p, ms) => Promise.race([p, new Promise((ok) => setTimeout(ok, ms).unref())]);

  // A fixed vocabulary only, so nothing the browser sends is stored as it is.
  const OS = [["iPhone", /iPhone/], ["iPad", /iPad/], ["Android", /Android/], ["Windows", /Windows/], ["Mac", /Macintosh|Mac OS X/], ["Chromebook", /CrOS/], ["Linux", /Linux/]];
  const BROWSER = [["Edge", /Edg(e|A|iOS)?\//], ["Samsung Internet", /SamsungBrowser/], ["Opera", /OPR\/|OPiOS|Opera/], ["Yandex", /YaBrowser/], ["Firefox", /Firefox\/|FxiOS/], ["Chrome", /Chrome\/|CriOS/], ["Safari", /Safari\//]];
  function device(req) {
    const ua = String(req.headers["user-agent"] || "").slice(0, 1000); // the patterns below must not be fed an endless header
    const find = (list) => (list.find(([, re]) => re.test(ua)) || [""])[0];
    const label = [find(OS), find(BROWSER)].filter(Boolean).join(", ");
    return {
      label,
      inapp: /; wv\)|FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|TikTok|Snapchat/.test(ua) || (/iPhone|iPad/.test(ua) && !/Safari\//.test(ua)),
      // Not a browser: nothing we can name (link previews, HTTP libraries, scanners), or a robot's name outside the
      // Android device group, where a phone model such as "CUBOT" would otherwise match.
      bot: !label || /bot|crawl|spider|preview|curl|wget|python|^node|okhttp/i.test(ua.replace(/\(Linux;[^)]*\)/, "")),
    };
  }

  // Rows without an email (someone on their way to Google, or coming back without an account) per ten-minute window;
  // past the cap they are only counted, so a flood of requests costs no database work and cannot fill the table.
  let win = { at: 0, n: 0, skipped: 0 };
  const room = () => {
    if (Date.now() - win.at > WINDOW) win = { at: Date.now(), n: 0, skipped: 0 };
    if (win.n >= ANON_PER_WINDOW) { win.skipped++; return false; }
    win.n++; return true;
  };
  // Round trips this server has recorded and not yet seen come back (state hash -> time), so the callback that ends one
  // is not charged to the window, and a start whose row is written after its callback has already run removes it.
  const pending = new Map();
  const clean = (s) => String(s || "").toLowerCase().replace(/[^a-z_]/g, "").slice(0, 40);

  // Someone leaves for Google. oldState: the state of an earlier round trip from the same browser that never came back.
  const start = safe("start", (req, state, oldState) => {
    const d = device(req);
    if (d.bot || !room()) return Promise.resolve();
    const h = sha(state);
    for (const [k, t] of pending) if (t < Date.now() - 2 * WINDOW) pending.delete(k); else break; // oldest first
    pending.set(h, Date.now());
    return within((async () => {
      if (oldState) {
        const old = sha(oldState); pending.delete(old);
        await q(`DELETE FROM signin_events WHERE state_hash = $1 AND outcome = 'started' AND at > now() - make_interval(secs => $2)`, [old, TAP_SECONDS]); // a double tap
        await q(`UPDATE signin_events SET outcome = 'retried', changed_at = now(), state_hash = NULL WHERE state_hash = $1 AND outcome = 'started'`, [old]);
      }
      if (!pending.has(h)) return; // the callback has already been and gone
      await q("INSERT INTO signin_events (via, state_hash, device, inapp) VALUES ('google', $1, $2, $3)", [h, d.label, d.inapp]);
      // If the callback ran while this row was being written, it found nothing and wrote its own row: drop this one.
      if (!pending.has(h)) await q("DELETE FROM signin_events WHERE state_hash = $1 AND outcome = 'started'", [h]);
    })().catch(quiet("start")), 2000);
  });
  // How an attempt ended. key: the state of the Google round trip (null for the dev sign-in). patch: {outcome, email?, detail?}
  // With an email (Google or the dev sign-in vouched for it) it is always recorded; without one it takes a place in the
  // window unless it ends a round trip this server saw start.
  const end = safe("end", (req, via, key, patch) => {
    const email = patch.email || null, detail = clean(patch.detail), h = key ? sha(key) : null;
    const known = !!h && pending.delete(h), d = device(req);
    if (!email && !known && (d.bot || !room())) return Promise.resolve();
    return within((async () => {
      if (h) {
        const r = await q(`UPDATE signin_events SET outcome = $2, email = $3, detail = $4, changed_at = now(), state_hash = NULL
                           WHERE state_hash = $1 RETURNING id`, [h, patch.outcome, email, detail]);
        if (r.rows.length) return;
      }
      await q("INSERT INTO signin_events (via, outcome, email, device, inapp, detail) VALUES ($1, $2, $3, $4, $5, $6)", [via, patch.outcome, email, d.label, d.inapp, detail]);
    })().catch(quiet("end")), 2000);
  });
  const forget = (email) => q("DELETE FROM signin_events WHERE email = $1", [email]).then(() => {}, quiet("forget"));

  // What each row means now, by the database clock: 'started' is at_google, then no_return; 'code' is code_wait while
  // the ticket can still be used, joined once that person has an account, otherwise code_expired.
  const KINDS = `
    SELECT e.id, e.at, GREATEST(0, EXTRACT(EPOCH FROM now() - e.at))::int AS age_s, e.via, e.email, u.name, u.id AS user_id, u.status AS user_status,
           e.device, e.inapp, e.detail, e.tries,
           CASE WHEN e.outcome = 'started' THEN CASE WHEN e.at > now() - make_interval(secs => $1) THEN 'at_google' ELSE 'no_return' END
                WHEN e.outcome = 'code' THEN CASE
                  WHEN u.id IS NOT NULL AND u.created_at >= e.at AND NOT EXISTS (SELECT 1 FROM signin_events n WHERE n.email = e.email AND n.outcome = 'code' AND n.id > e.id AND n.at <= u.created_at) THEN 'joined'
                  WHEN u.id IS NULL AND e.changed_at > now() - make_interval(mins => $2) AND EXISTS (SELECT 1 FROM signups s WHERE s.email = e.email AND s.expires_at > now()) THEN 'code_wait'
                  ELSE 'code_expired' END
                ELSE e.outcome END AS kind
    FROM signin_events e LEFT JOIN users u ON u.email = e.email`;
  // Newest first. all: include those who got in; via: only that way of signing in.
  async function list({ before, limit, all, via }) {
    const r = await q(`SELECT * FROM (${KINDS}) k WHERE ($3::bigint IS NULL OR id < $3) AND ($4 OR kind NOT IN ('in', 'joined')) AND ($5::text IS NULL OR via = $5)
                       ORDER BY id DESC LIMIT $6`, [RETURN_S, TICKET_MINUTES, before || null, !!all, via || null, limit]);
    return r.rows;
  }
  // Google attempts in the last 24 hours that never came back, and those the server failed: three or more of either
  // is shown as a banner (an app still in "Testing", or a wrong client secret).
  async function lastDay() {
    const r = await q(`SELECT count(*) FILTER (WHERE kind IN ('no_return', 'retried'))::int AS no_return, count(*) FILTER (WHERE kind = 'failed')::int AS failed
                       FROM (${KINDS}) k WHERE via = 'google' AND at > now() - interval '24 hours'`, [RETURN_S, TICKET_MINUTES]);
    return r.rows[0];
  }
  async function summary() {
    const r = await q(`SELECT count(*) FILTER (WHERE kind IN ('in', 'joined'))::int AS ok, count(*) FILTER (WHERE kind IN ('no_return', 'retried'))::int AS no_return,
                              count(*) FILTER (WHERE kind NOT IN ('in', 'joined', 'no_return', 'retried', 'at_google', 'code_wait'))::int AS other
                       FROM (${KINDS}) k WHERE at > now() - interval '7 days'`, [RETURN_S, TICKET_MINUTES]);
    return Object.assign({ days: 7 }, r.rows[0]);
  }
  const unrecorded = () => (Date.now() - win.at > WINDOW ? 0 : win.skipped);
  function prune() {
    return [
      "DELETE FROM signin_events WHERE at < now() - interval '" + KEEP_DAYS + " days'",
      "DELETE FROM signin_events WHERE email IS NULL AND id <= (SELECT id FROM signin_events WHERE email IS NULL ORDER BY id DESC OFFSET " + MAX_ANON + " LIMIT 1)",
      "DELETE FROM signin_events WHERE id <= (SELECT id FROM signin_events ORDER BY id DESC OFFSET " + MAX_ROWS + " LIMIT 1)",
    ].reduce((p, sql) => p.then(() => q(sql)).catch(quiet("prune")), Promise.resolve());
  }
  return { device, start, end, forget, list, lastDay, summary, unrecorded, prune, KEEP_DAYS };
};
