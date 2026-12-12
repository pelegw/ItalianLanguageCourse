/* Reading objects from a private S3 bucket with no SDK: AWS Signature Version 4 (node:crypto) and fetch.
   Credentials come from AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY (/ AWS_SESSION_TOKEN) when set, otherwise from
   the EC2 instance role through the instance metadata service, version 2 (a token first, then the role's
   temporary keys, fetched again a few minutes before they expire). Contract: AWS General Reference, "Signature
   Version 4 signing process", and the EC2 User Guide, "Use IMDSv2"; checked December 2026. */
"use strict";
const crypto = require("node:crypto");

const sha256 = (data) => crypto.createHash("sha256").update(data).digest("hex");
const hmac = (key, data) => crypto.createHmac("sha256", key).update(data).digest();
// RFC 3986 encoding, as SigV4 wants it: everything but A-Z a-z 0-9 - _ . ~ ; in a path, "/" is kept.
const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
const encPath = (p) => p.split("/").map(enc).join("/");

// The signing key for one day, region and service.
function signingKey(secret, day, region, service) {
  return hmac(hmac(hmac(hmac("AWS4" + secret, day), region), service), "aws4_request");
}

// Signs one request. r: { method, host, path (not yet encoded), query: {k: v}, headers: {name: value}, payloadHash,
// region, service, creds: {id, secret, token}, date (a Date) }. Returns the headers to send, Authorization included.
function sign(r) {
  const amzDate = r.date.toISOString().replace(/[:-]|\.\d{3}/g, ""), day = amzDate.slice(0, 8);
  const headers = Object.assign({}, r.headers, { host: r.host, "x-amz-date": amzDate, "x-amz-content-sha256": r.payloadHash });
  if (r.creds.token) headers["x-amz-security-token"] = r.creds.token;
  const names = Object.keys(headers).map((k) => k.toLowerCase()).sort();
  const lower = {}; for (const k in headers) lower[k.toLowerCase()] = String(headers[k]).trim().replace(/\s+/g, " ");
  const query = Object.keys(r.query || {}).sort().map((k) => enc(k) + "=" + enc(String(r.query[k]))).join("&");
  const canonical = [r.method, encPath(r.path), query, names.map((k) => k + ":" + lower[k] + "\n").join(""), names.join(";"), r.payloadHash].join("\n");
  const scope = `${day}/${r.region}/${r.service}/aws4_request`;
  const toSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256(canonical)].join("\n");
  const signature = crypto.createHmac("sha256", signingKey(r.creds.secret, day, r.region, r.service)).update(toSign).digest("hex");
  const out = {}; for (const k of names) if (k !== "host") out[k] = lower[k];
  out.authorization = `AWS4-HMAC-SHA256 Credential=${r.creds.id}/${scope}, SignedHeaders=${names.join(";")}, Signature=${signature}`;
  return { headers: out, signature, canonical };
}

/* A small reader of one bucket. opts: { bucket, region, endpoint ("" for AWS itself; otherwise path-style requests
   to that address, for the tests' stand-in), env, metadata (the instance metadata address) }. */
function bucket(opts) {
  const env = opts.env || {}, META = (opts.metadata || "http://169.254.169.254").replace(/\/+$/, "");
  const HOP = "the instance metadata service did not answer from inside the container: set the instance's metadata " +
    "hop limit to 2 (aws ec2 modify-instance-metadata-options --instance-id ID --http-tokens required " +
    "--http-put-response-hop-limit 2) and attach the instance role that may read the bucket";
  let cached = null, pending = null; // { id, secret, token, expires (ms) }; the fetch under way
  function credentials() {
    if (env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY) return Promise.resolve({ id: env.AWS_ACCESS_KEY_ID, secret: env.AWS_SECRET_ACCESS_KEY, token: env.AWS_SESSION_TOKEN || "" });
    if (cached && cached.expires - Date.now() > 5 * 60 * 1000) return Promise.resolve(cached);
    if (!pending) pending = fromInstance().finally(() => { pending = null; });
    return pending;
  }
  async function fromInstance() {
    const t = AbortSignal.timeout(3000);
    let r;
    try { r = await fetch(META + "/latest/api/token", { method: "PUT", headers: { "X-aws-ec2-metadata-token-ttl-seconds": "21600" }, signal: t }); }
    catch (e) { throw new Error(HOP); }
    if (!r.ok) throw new Error("instance metadata token: HTTP " + r.status + "; " + HOP);
    const token = await r.text(), h = { "X-aws-ec2-metadata-token": token };
    const roleRes = await fetch(META + "/latest/meta-data/iam/security-credentials/", { headers: h, signal: AbortSignal.timeout(3000) });
    if (!roleRes.ok) throw new Error("no instance role (HTTP " + roleRes.status + "): attach one that may read the bucket");
    const role = (await roleRes.text()).split("\n")[0].trim();
    if (!/^[\w+=,.@-]{1,128}$/.test(role)) throw new Error("no instance role: attach one that may read the bucket");
    const c = await fetch(META + "/latest/meta-data/iam/security-credentials/" + role, { headers: h, signal: AbortSignal.timeout(3000) });
    const j = c.ok ? await c.json().catch(() => null) : null;
    if (!j || !j.AccessKeyId || !j.SecretAccessKey) throw new Error("the instance role's credentials could not be read (HTTP " + c.status + ")");
    cached = { id: j.AccessKeyId, secret: j.SecretAccessKey, token: j.Token || "", expires: Date.parse(j.Expiration) || Date.now() + 15 * 60 * 1000 };
    return cached;
  }
  const custom = (opts.endpoint || "").replace(/\/+$/, "");
  // GET one object. Returns the fetch Response (any status); extra headers (If-None-Match) are sent unsigned.
  async function get(key, extra, timeoutMs) {
    const creds = await credentials();
    let url, host, p;
    if (custom) { const u = new URL(custom); host = u.host; p = (u.pathname.replace(/\/+$/, "") + "/" + opts.bucket + "/" + key); url = u.origin; }
    else { host = `${opts.bucket}.s3.${opts.region}.amazonaws.com`; p = "/" + key; url = "https://" + host; }
    const s = sign({ method: "GET", host, path: p, query: {}, headers: {}, payloadHash: sha256(""), region: opts.region, service: "s3", creds, date: new Date() });
    return fetch(url + encPath(p), { headers: Object.assign({}, extra || {}, s.headers), signal: AbortSignal.timeout(timeoutMs || 15000) });
  }
  // After S3 refused the keys (403): ask the instance for them again next time.
  const forget = () => { cached = null; };
  return { get, credentials, forget };
}

module.exports = { sign, signingKey, bucket, sha256 };
