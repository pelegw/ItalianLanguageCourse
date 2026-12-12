/* Italiano server: who may come in (Google sign-in, plus an invite code the first time) and each
   learner's saved progress. It sits behind nginx, which asks /api/auth/check before serving the course. */
"use strict";
const http = require("node:http");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { Pool } = require("pg");

const env = process.env;
const PORT = Number(env.PORT || 3000);
const PUBLIC_URL = (env.PUBLIC_URL || "http://localhost:8080").replace(/\/+$/, "");
const SECURE = PUBLIC_URL.startsWith("https://");
const LOCAL = ["localhost", "127.0.0.1", "[::1]"].includes(new URL(PUBLIC_URL).hostname);
const DEV_LOGIN = env.DEV_LOGIN === "1";
const GOOGLE = env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET ? { id: env.GOOGLE_CLIENT_ID, secret: env.GOOGLE_CLIENT_SECRET } : null;
const SESSION_DAYS = 30, MAX_BODY = 1.5 * 1024 * 1024;
// The invite code itself is never stored: only its SHA-512, as 128 hex digits (make it with tools/invite-hash.js).
const INVITE_HASH = (env.INVITE_CODE_SHA512 || "").trim().toLowerCase();
const TICKET_MINUTES = 15, TICKET_TRIES = 5, WRONG_PER_WINDOW = 30, WRONG_WINDOW = 10 * 60000;
const normEmail = (s) => String(s || "").trim().toLowerCase();
const validEmail = (s) => s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const ADMINS = new Set((env.ADMIN_EMAILS || "").split(",").map(normEmail).filter(Boolean));

if (DEV_LOGIN && !LOCAL) {
  console.error("DEV_LOGIN=1 lets anyone sign in as any address, so it only runs when PUBLIC_URL is localhost. Refusing to start.");
  process.exit(1);
}
if (!GOOGLE && !DEV_LOGIN) console.warn("No sign-in method is configured: set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (or DEV_LOGIN=1 on localhost).");
if (INVITE_HASH && !/^[0-9a-f]{128}$/.test(INVITE_HASH)) {
  console.error("INVITE_CODE_SHA512 must be the SHA-512 of the invite code as 128 hex digits. Refusing to start.");
  process.exit(1);
}
if (!INVITE_HASH) console.warn("INVITE_CODE_SHA512 is empty: nobody new can register (the addresses in ADMIN_EMAILS can still sign in).");

const pool = new Pool({ connectionString: env.DATABASE_URL, max: 10 });
const q = (text, params) => pool.query(text, params);

/* ---------- small http helpers ---------- */
class Fail extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
const send = (res, status, body, headers) => {
  const text = body == null ? "" : JSON.stringify(body);
  res.writeHead(status, Object.assign({ "Cache-Control": "no-store" }, body == null ? {} : { "Content-Type": "application/json; charset=utf-8" }, headers));
  res.end(text);
};
const redirect = (res, to, headers) => { res.writeHead(302, Object.assign({ Location: to, "Cache-Control": "no-store" }, headers)); res.end(); };
const cookies = (req) => Object.fromEntries((req.headers.cookie || "").split(";").map((c) => { const i = c.indexOf("="); return i < 0 ? ["", ""] : [c.slice(0, i).trim(), c.slice(i + 1).trim()]; }));
const cookie = (name, value, maxAge, where) => `${name}=${value}; Path=${where || "/"}; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${SECURE ? "; Secure" : ""}`;
const rand = () => crypto.randomBytes(32).toString("base64url");
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const sha512 = (s) => crypto.createHash("sha512").update(String(s), "utf8").digest("hex");
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const events = require("./events")({ env, LOCAL, q, sha, TICKET_MINUTES });

// max: a smaller limit than MAX_BODY. Past the limit the rest is read and dropped, so the 413 reaches the browser through
// nginx (cutting the connection would make nginx answer 502 instead).
function readJson(req, max) {
  return new Promise((resolve, reject) => {
    let size = 0, over = false; const parts = [];
    req.on("data", (c) => { if (over) return; size += c.length; if (size > (max || MAX_BODY)) { over = true; parts.length = 0; reject(new Fail(413, "too_large")); } else parts.push(c); });
    req.on("end", () => {
      if (over) return;
      try { const v = JSON.parse(Buffer.concat(parts).toString("utf8") || "null"); resolve(v); } catch (e) { reject(new Fail(400, "bad_json")); }
    });
    req.on("error", reject);
  });
}
// A request that changes something must come from our own pages: a header other sites cannot send
// without permission, and an Origin that matches the host it was sent to.
function sameSite(req) {
  if (req.headers["x-requested-with"] !== "italiano") throw new Fail(403, "forbidden");
  const origin = req.headers.origin;
  if (origin) { let host = ""; try { host = new URL(origin).host; } catch (e) { /* not a URL */ } if (host !== req.headers.host) throw new Fail(403, "forbidden"); }
}

/* ---------- sessions ---------- */
async function currentUser(req) {
  const sid = cookies(req).sid;
  if (!sid) return null;
  const r = await q(`SELECT u.id, u.email, u.name, u.role, u.last_seen_at FROM sessions s JOIN users u ON u.id = s.user_id
                     WHERE s.token_hash = $1 AND s.expires_at > now() AND u.status = 'active'`, [sha(sid)]);
  const u = r.rows[0];
  if (!u) return null;
  if (!u.last_seen_at || Date.now() - new Date(u.last_seen_at).getTime() > 5 * 60000) q("UPDATE users SET last_seen_at = now() WHERE id = $1", [u.id]).catch(() => {});
  return u;
}
const need = async (req) => { const u = await currentUser(req); if (!u) throw new Fail(401, "signed_out"); return u; };
const needAdmin = async (req) => { const u = await need(req); if (u.role !== "admin") throw new Fail(403, "forbidden"); return u; };

async function openSession(userId) {
  const token = rand();
  await q("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + make_interval(days => $3))", [sha(token), userId, SESSION_DAYS]);
  await q("UPDATE users SET last_seen_at = now() WHERE id = $1", [userId]);
  return cookie("sid", token, SESSION_DAYS * 86400);
}
// Someone has proved who they are (Google, or the dev sign-in). Returns {status, cookies}:
//   'active'  known learner, comes with a session      'code'    new here: a ticket to go and enter the invite code
//   'blocked' an admin shut this account out            'closed'  new here, and no invite code is set
async function signIn({ email, name, sub }) {
  email = normEmail(email); name = String(name || "").slice(0, 120);
  if (!validEmail(email)) throw new Fail(400, "bad_email");
  const boss = ADMINS.has(email);
  let u = (await q("SELECT * FROM users WHERE email = $1", [email])).rows[0];
  if (!u && boss) u = (await q("INSERT INTO users (email, name, google_sub, role) VALUES ($1, $2, $3, 'admin') ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email RETURNING *", [email, name, sub || null])).rows[0];
  if (!u) {
    if (!INVITE_HASH) return { status: "closed", cookies: [] };
    const ticket = rand();
    await q("DELETE FROM signups WHERE expires_at < now()");
    await q("INSERT INTO signups (token_hash, email, name, google_sub, expires_at) VALUES ($1, $2, $3, $4, now() + make_interval(mins => $5))", [sha(ticket), email, name, sub || null, TICKET_MINUTES]);
    return { status: "code", cookies: [cookie("reg", ticket, TICKET_MINUTES * 60, "/api/auth")] };
  }
  if (boss && (u.role !== "admin" || u.status !== "active")) u = (await q("UPDATE users SET role = 'admin', status = 'active' WHERE id = $1 RETURNING *", [u.id])).rows[0];
  if (u.status !== "active") return { status: "blocked", cookies: [] };
  await q("UPDATE users SET name = CASE WHEN $2 = '' THEN name ELSE $2 END, google_sub = COALESCE($3, google_sub) WHERE id = $1", [u.id, name, sub || null]);
  return { status: "active", cookies: [await openSession(u.id)] };
}
// Registration: the newcomer holds a ticket from signIn and types the invite code. Wrong guesses are counted
// per ticket and across everyone, so the code cannot be found by trying.
let wrong = [];
async function register(req, res) {
  const ticket = cookies(req).reg, body = (await readJson(req)) || {};
  const row = ticket ? (await q("SELECT * FROM signups WHERE token_hash = $1 AND expires_at > now()", [sha(ticket)])).rows[0] : null;
  const gone = { "Set-Cookie": cookie("reg", "", 0, "/api/auth") };
  if (!row || !INVITE_HASH) return send(res, 400, { error: "no_ticket" }, gone);
  wrong = wrong.filter((t) => t > Date.now() - WRONG_WINDOW);
  if (wrong.length >= WRONG_PER_WINDOW) return send(res, 429, { error: "slow_down" });
  if (!same(sha512(String(body.code == null ? "" : body.code).trim()), INVITE_HASH)) {
    wrong.push(Date.now());
    const tries = (await q("UPDATE signups SET tries = tries + 1 WHERE token_hash = $1 RETURNING tries", [row.token_hash])).rows[0].tries;
    if (tries < TICKET_TRIES) return send(res, 403, { error: "bad_code", left: TICKET_TRIES - tries });
    await q("DELETE FROM signups WHERE token_hash = $1", [row.token_hash]);
    return send(res, 400, { error: "no_ticket" }, gone);
  }
  const u = (await q(`INSERT INTO users (email, name, google_sub) VALUES ($1, $2, $3)
                      ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email RETURNING id, status`, [row.email, row.name, row.google_sub])).rows[0];
  await q("DELETE FROM signups WHERE email = $1", [row.email]);
  if (u.status !== "active") return send(res, 403, { error: "blocked" }, gone);
  send(res, 200, { status: "active" }, { "Set-Cookie": [await openSession(u.id), gone["Set-Cookie"]] });
}

const OUTCOME = { active: "in", code: "code", blocked: "blocked", closed: "closed" }; // signIn's answer as a recorded outcome

/* ---------- Google sign-in (OpenID Connect, authorization-code flow) ---------- */
const CALLBACK = PUBLIC_URL + "/api/auth/google/callback";
// Google's own addresses. The tests point these at a stand-in; that is only honoured on localhost.
const G = { auth: "https://accounts.google.com/o/oauth2/v2/auth", token: "https://oauth2.googleapis.com/token", jwks: "https://www.googleapis.com/oauth2/v3/certs" };
for (const [k, name] of [["auth", "GOOGLE_AUTH_URL"], ["token", "GOOGLE_TOKEN_URL"], ["jwks", "GOOGLE_JWKS_URL"]]) {
  if (!env[name]) continue;
  if (LOCAL) G[k] = env[name]; else console.warn(name + " is ignored unless PUBLIC_URL is localhost.");
}
async function googleStart(req, res) {
  if (!GOOGLE) throw new Fail(404, "not_configured");
  const state = rand(), nonce = rand();
  await events.start(req, state, (cookies(req).oauth || "").split(".")[0]); // an earlier round trip from this browser that never came back
  const url = G.auth + "?" + new URLSearchParams({
    client_id: GOOGLE.id, redirect_uri: CALLBACK, response_type: "code", scope: "openid email profile", state, nonce, prompt: "select_account",
  });
  redirect(res, url, { "Set-Cookie": cookie("oauth", state + "." + nonce, 600, "/api/auth") });
}
// Google signs every ID token; its public keys change now and then, so they are fetched and kept for an hour.
let signing = { at: 0, keys: [] };
async function googleKeys(fresh) {
  if (!fresh && signing.keys.length && Date.now() - signing.at < 3600000) return signing.keys;
  const r = await fetch(G.jwks, { signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error("could not fetch Google's signing keys: " + r.status);
  signing = { at: Date.now(), keys: (await r.json()).keys || [] };
  return signing.keys;
}
async function verifiedClaims(idToken) {
  const [h, p, sig] = String(idToken).split(".");
  if (!h || !p || !sig) throw new Error("malformed ID token");
  const head = JSON.parse(Buffer.from(h, "base64url").toString("utf8"));
  if (head.alg !== "RS256") throw new Error("unexpected ID token algorithm " + head.alg);
  const find = (keys) => keys.find((k) => k.kid === head.kid && k.kty === "RSA");
  const jwk = find(await googleKeys()) || find(await googleKeys(true));
  if (!jwk) throw new Error("ID token signed with an unknown key");
  if (!crypto.verify("RSA-SHA256", Buffer.from(h + "." + p), crypto.createPublicKey({ key: jwk, format: "jwk" }), Buffer.from(sig, "base64url"))) throw new Error("ID token signature does not verify");
  return JSON.parse(Buffer.from(p, "base64url").toString("utf8"));
}
async function googleCallback(req, res, url) {
  if (!GOOGLE) throw new Fail(404, "not_configured");
  const done = (s, extra) => redirect(res, s === "active" ? PUBLIC_URL + "/" : PUBLIC_URL + "/login?s=" + s, { "Set-Cookie": [cookie("oauth", "", 0, "/api/auth")].concat(extra || []) });
  const [state, nonce] = (cookies(req).oauth || "").split(".");
  const code = url.searchParams.get("code"), back = url.searchParams.get("state") || "";
  const record = (outcome, detail, email) => events.end(req, "google", state || back, { outcome, detail, email });
  if (!state || !nonce || !same(state, back)) { await record("late", state ? "state" : "no_cookie"); return done("error"); }
  if (url.searchParams.get("error") || !code) { await record("cancelled", url.searchParams.get("error") || "no_code"); return done("error"); }
  let claims, stage = "token";
  try {
    const r = await fetch(G.token, {
      method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, signal: AbortSignal.timeout(10000),
      body: new URLSearchParams({ code, client_id: GOOGLE.id, client_secret: GOOGLE.secret, redirect_uri: CALLBACK, grant_type: "authorization_code" }),
    });
    const tok = await r.json();
    if (tok.error === "invalid_grant") stage = "code"; // a stale or made-up code: the visitor's side, not the server's
    if (!r.ok || !tok.id_token) throw new Error("token exchange failed: " + (tok.error_description || tok.error || r.status));
    stage = "signature";
    claims = await verifiedClaims(tok.id_token);
    const why = !["https://accounts.google.com", "accounts.google.com"].includes(claims.iss) ? "issuer" : claims.aud !== GOOGLE.id ? "audience"
      : !(Number(claims.exp) * 1000 > Date.now()) ? "expiry" : !same(claims.nonce || "", nonce) ? "nonce" : !claims.email || claims.email_verified !== true ? "unverified email" : "";
    if (why) { stage = why; throw new Error("ID token refused: " + why); }
  } catch (e) {
    console.error("google sign-in:", e.message);
    await (stage === "unverified email" ? record("unverified") : stage === "code" ? record("late", "code") : record("failed", stage));
    return done("error");
  }
  let out;
  try { out = await signIn({ email: claims.email, name: claims.name, sub: claims.sub }); } catch (e) { await record("failed", "server", normEmail(claims.email)); throw e; }
  await record(OUTCOME[out.status], "", normEmail(claims.email));
  done(out.status, out.cookies);
}

/* ---------- routes ---------- */
const speech = require("./speech")({ env, LOCAL, q, need, send, Fail, readJson });
const tutor = require("./tutor")({ env, LOCAL, q, need, send, Fail, readJson });
const USER_COLS = "id, email, name, role, status, created_at, last_seen_at";
const person = (u) => Object.assign({}, u, { id: String(u.id), fixed: ADMINS.has(u.email) });

async function route(req, res) {
  const url = new URL(req.url, "http://x");
  const p = url.pathname, m = req.method;
  if (m !== "GET" && m !== "HEAD") sameSite(req);
  let hit;

  if (m === "GET" && p === "/api/health") { await q("SELECT 1"); return send(res, 200, { ok: true }); }
  if (m === "GET" && p === "/api/auth/check") return send(res, (await currentUser(req)) ? 204 : 401);
  if (m === "GET" && p === "/api/auth/config") return send(res, 200, { google: !!GOOGLE, dev: DEV_LOGIN, open: !!INVITE_HASH });
  if (m === "GET" && p === "/api/auth/google") return googleStart(req, res);
  if (m === "GET" && p === "/api/auth/google/callback") return googleCallback(req, res, url);
  if (m === "POST" && p === "/api/auth/dev") {
    if (!DEV_LOGIN) throw new Fail(404, "not_found");
    const body = (await readJson(req)) || {};
    const out = await signIn({ email: body.email, name: body.name || "" });
    await events.end(req, "dev", null, { outcome: OUTCOME[out.status], email: normEmail(body.email) });
    return send(res, 200, { status: out.status }, { "Set-Cookie": out.cookies });
  }
  if (m === "POST" && p === "/api/auth/register") return register(req, res);
  if (m === "POST" && p === "/api/auth/logout") {
    const sid = cookies(req).sid;
    if (sid) await q("DELETE FROM sessions WHERE token_hash = $1", [sha(sid)]);
    return send(res, 200, { ok: true }, { "Set-Cookie": cookie("sid", "", 0) });
  }

  if (m === "GET" && p === "/api/me") { const u = await need(req); return send(res, 200, { email: u.email, name: u.name, role: u.role }); }

  if (p.startsWith("/api/speech/") && (await speech(req, res, url))) return;
  if (p.startsWith("/api/tutor/") && (await tutor(req, res, url))) return;

  if (m === "GET" && p === "/api/progress") {
    const u = await need(req);
    const out = { state: null, srs: null };
    (await q("SELECT kind, data FROM progress WHERE user_id = $1", [u.id])).rows.forEach((r) => { out[r.kind] = r.data; });
    return send(res, 200, out);
  }
  if (m === "PUT" && (hit = p.match(/^\/api\/progress\/(state|srs)$/))) {
    const u = await need(req), body = await readJson(req);
    const t = body && typeof body === "object" && !Array.isArray(body) ? Number(body.t) : NaN;
    if (!Number.isFinite(t) || t < 0) throw new Fail(400, "bad_document");
    // A device that has been offline must not overwrite newer progress saved from another one.
    const r = await q(`INSERT INTO progress (user_id, kind, data, t) VALUES ($1, $2, $3, $4)
                       ON CONFLICT (user_id, kind) DO UPDATE SET data = EXCLUDED.data, t = EXCLUDED.t, updated_at = now() WHERE progress.t <= EXCLUDED.t
                       RETURNING t`, [u.id, hit[1], JSON.stringify(body), Math.floor(t)]);
    if (r.rows.length) return send(res, 200, { ok: true });
    const cur = (await q("SELECT data FROM progress WHERE user_id = $1 AND kind = $2", [u.id, hit[1]])).rows[0];
    return send(res, 409, { error: "stale", current: cur ? cur.data : null });
  }

  if (m === "GET" && p === "/api/admin/users") {
    await needAdmin(req);
    const r = await q(`SELECT ${USER_COLS} FROM users ORDER BY created_at DESC`);
    return send(res, 200, { users: r.rows.map(person) });
  }
  // Sign-in problems: who cannot get in right now, and how recent attempts ended. Durations come from the server's clock.
  if (m === "GET" && p === "/api/admin/access") {
    await needAdmin(req);
    const sp = url.searchParams, before = /^\d{1,18}$/.test(sp.get("before") || "") ? sp.get("before") : null;
    const limit = Math.min(50, Math.max(1, Math.floor(Number(sp.get("limit")) || 20)));
    wrong = wrong.filter((t) => t > Date.now() - WRONG_WINDOW);
    const [rows, summary, lastDay, tickets, blocked] = await Promise.all([
      events.list({ before, limit: limit + 1, all: sp.get("all") === "1" }), events.summary(), events.lastDay(),
      q(`SELECT email, name, tries, GREATEST(0, EXTRACT(EPOCH FROM expires_at - now()))::int AS left_s FROM signups WHERE expires_at > now() ORDER BY expires_at DESC LIMIT 20`),
      q("SELECT id, email, name FROM users WHERE status = 'blocked' ORDER BY email LIMIT 50"),
    ]);
    return send(res, 200, {
      limits: { tries: TICKET_TRIES, ticket_min: TICKET_MINUTES, return_min: 10, keep_days: events.KEEP_DAYS },
      now: {
        google: !!GOOGLE, open: !!INVITE_HASH,
        slow: { count: wrong.length, limit: WRONG_PER_WINDOW, window_min: WRONG_WINDOW / 60000, wait_s: wrong.length >= WRONG_PER_WINDOW ? Math.max(0, Math.ceil((wrong[0] + WRONG_WINDOW - Date.now()) / 1000)) : 0 },
        tickets: tickets.rows.map((t) => ({ email: t.email, name: t.name, tries: t.tries, left: Math.max(0, TICKET_TRIES - t.tries), left_s: t.left_s })),
        blocked: blocked.rows.map((u) => ({ id: String(u.id), email: u.email, name: u.name })),
        last_day: lastDay, unrecorded: events.unrecorded(),
      },
      summary,
      events: rows.slice(0, limit).map((e) => ({ id: String(e.id), at: e.at, age_s: e.age_s, via: e.via, kind: e.kind, email: e.email, name: e.name, user_id: e.user_id == null ? null : String(e.user_id),
        user_status: e.user_status, device: e.device, inapp: e.inapp, detail: e.detail, tries: e.tries })),
      more: rows.length > limit,
    });
  }
  if ((m === "PATCH" || m === "DELETE") && (hit = p.match(/^\/api\/admin\/users\/(\d+)$/))) {
    const me = await needAdmin(req);
    const target = (await q(`SELECT ${USER_COLS} FROM users WHERE id = $1`, [hit[1]])).rows[0];
    if (!target) throw new Fail(404, "not_found");
    // Nobody locks themselves out, and the admins named in ADMIN_EMAILS are changed there, not here.
    if (String(target.id) === String(me.id) || ADMINS.has(target.email)) throw new Fail(409, "protected");
    if (m === "DELETE") { await q("DELETE FROM users WHERE id = $1", [target.id]); await events.forget(target.email); return send(res, 200, { ok: true }); }
    const body = (await readJson(req)) || {};
    const status = body.status === undefined ? target.status : body.status, role = body.role === undefined ? target.role : body.role;
    if (!["active", "blocked"].includes(status) || !["learner", "admin"].includes(role)) throw new Fail(400, "bad_value");
    const r = await q(`UPDATE users SET status = $2, role = $3 WHERE id = $1 RETURNING ${USER_COLS}`, [target.id, status, role]);
    if (status !== "active") await q("DELETE FROM sessions WHERE user_id = $1", [target.id]);
    return send(res, 200, { user: person(r.rows[0]) });
  }
  throw new Fail(404, "not_found");
}

const server = http.createServer((req, res) => {
  route(req, res).catch((e) => {
    // The path only: a query string can carry a sentence or a sign-in code.
    if (!(e instanceof Fail)) console.error(req.method, String(req.url).split("?")[0], e);
    if (res.headersSent) return res.end();
    send(res, e instanceof Fail ? e.status : 500, { error: e instanceof Fail ? e.code : "server_error" });
  });
});

async function start() {
  const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  for (let i = 0; ; i++) {
    try { await q(schema); break; } catch (e) { if (i >= 30) throw e; await new Promise((r) => setTimeout(r, 1000)); }
  }
  events.prune(); setInterval(() => events.prune(), 10 * 60000).unref();
  setInterval(() => q("DELETE FROM sessions WHERE expires_at < now(); DELETE FROM signups WHERE expires_at < now()").catch(() => {}), 6 * 3600 * 1000).unref();
  server.listen(PORT, () => console.log(`italiano server on :${PORT} for ${PUBLIC_URL} (google ${GOOGLE ? "on" : "off"}, registration ${INVITE_HASH ? "by invite code" : "closed"}, dev login ${DEV_LOGIN ? "ON" : "off"}, tutor ${tutor.on ? "on (" + tutor.models.join(", ") + ")" : "off"}, ${ADMINS.size} admin address(es))`));
  // the month's ElevenLabs credits and the ceiling (admins also see them in GET /api/speech/config)
  console.log(await speech.live.summary());
}
for (const sig of ["SIGTERM", "SIGINT"]) process.on(sig, () => { server.close(() => pool.end().finally(() => process.exit(0))); setTimeout(() => process.exit(0), 5000).unref(); });
start().catch((e) => { console.error("could not start:", e); process.exit(1); });
