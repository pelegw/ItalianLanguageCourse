/* Recorded course audio (ElevenLabs voices, made ahead of time by tools/record.js and uploaded to a private S3 bucket),
   served in place of Azure's voice wherever a sentence has a recording. (Sentences with no recording may be made by
   ElevenLabs on the server, src/eleven.js, when it has a key; this file never calls ElevenLabs.)
   - What exists is known from the bucket's manifest.jsonl (one line per recording, its id first), read at start and
     then at most every ten minutes when a sentence is asked for; the last good copy is kept on disk, so a restart
     with S3 out of reach still knows what was recorded.
   - A recording is fetched from S3 once, kept under MEDIA_DIR/recorded/<2 hex>/<id>.mp3, and served from there.
   - Any failure (S3 down, a missing object, refused credentials) answers null: the caller goes on to Azure, and one
     line per kind of failure is logged at most every ten minutes.
   The id rule is server/src/voice-id.js, shared with tools/record.js. */
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const ID = require("./voice-id");
const S3 = require("./s3");

const TEN_MINUTES = 10 * 60 * 1000;

module.exports = function recorded({ env, LOCAL, media }) {
  const BUCKET = (env.AUDIO_BUCKET || "").trim();
  const off = { on: false, find: () => null, file: async () => null, count: () => 0, tag: () => null, ready: Promise.resolve() };
  if (!BUCKET) return off;
  const stop = (msg) => { console.error(msg + " Refusing to start."); process.exit(1); };
  // Bucket names without dots only: a dotted name does not match the certificate of the bucket's own address.
  if (!/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(BUCKET)) stop("AUDIO_BUCKET is not a valid bucket name (lower-case letters, digits and hyphens, 3 to 63 characters, no dots).");
  const PREFIX = env.AUDIO_PREFIX === undefined || env.AUDIO_PREFIX === null ? "elevenlabs/" : String(env.AUDIO_PREFIX).trim();
  if (PREFIX && !/^([A-Za-z0-9_-][A-Za-z0-9_.-]{0,100}\/){1,5}$/.test(PREFIX)) stop("AUDIO_PREFIX must be empty or folder names ending in / (for example elevenlabs/).");
  const REGION = (env.AUDIO_REGION || "eu-central-1").trim();
  if (!/^[a-z]{2}(-[a-z]+)+-\d{1,2}$/.test(REGION)) stop("AUDIO_REGION is not an AWS region (for example eu-central-1).");
  const ENDPOINT = (env.AUDIO_ENDPOINT || "").trim().replace(/\/+$/, "");
  if (ENDPOINT && !/^https?:\/\/[^\s/]+/.test(ENDPOINT)) stop("AUDIO_ENDPOINT is not an address.");
  if (ENDPOINT && !/^https:\/\//.test(ENDPOINT) && !LOCAL) stop("AUDIO_ENDPOINT must be an https:// address.");
  const SETTINGS = ID.elevenSettings((k) => env[k]);
  if (SETTINGS.bad.length) stop("Not valid: " + SETTINGS.bad.join(", ") + ".");
  const DIR = path.join(media, "recorded"), LIST = path.join(DIR, "manifest.jsonl");
  const bucket = S3.bucket({ bucket: BUCKET, region: REGION, endpoint: ENDPOINT, env,
    metadata: LOCAL && env.AWS_EC2_METADATA_SERVICE_ENDPOINT ? env.AWS_EC2_METADATA_SERVICE_ENDPOINT : "" });

  // One line per kind of trouble at most every ten minutes, saying how many more there were.
  const said = new Map();
  function warn(kind, msg) {
    const s = said.get(kind) || { at: 0, more: 0 };
    if (Date.now() - s.at < TEN_MINUTES) { s.more++; said.set(kind, s); return; }
    console.warn("recorded audio: " + msg + (s.more ? ` (${s.more} more like this since the last such line)` : "") + "; using Azure meanwhile.");
    said.set(kind, { at: Date.now(), more: 0 });
  }

  let ids = new Set(), tag = null, etag = "", lastTry = 0, loading = null;
  // The manifest's ids, and a short tag that changes with the list and the voices (the browser puts it in the audio
  // address, so a sentence it kept from Azure is fetched again once a recording exists).
  function adopt(text) {
    const next = new Set();
    for (const line of text.split("\n")) {
      if (!line.trim()) continue;
      try { const o = JSON.parse(line); if (o && /^[0-9a-f]{64}$/.test(o.id)) next.add(o.id); } catch (e) { /* a broken line is skipped */ }
    }
    if (!next.size) return false;
    ids = next;
    tag = crypto.createHash("sha256").update(JSON.stringify([SETTINGS.voices, SETTINGS.model, SETTINGS.speed]) + "\n" + text).digest("hex").slice(0, 12);
    return true;
  }
  try { if (fs.existsSync(LIST)) adopt(fs.readFileSync(LIST, "utf8")); } catch (e) { warn("disk", "the kept manifest could not be read (" + e.code + ")"); }
  const atomic = async (file, data) => {
    await fs.promises.mkdir(path.dirname(file), { recursive: true });
    const tmp = file + "." + crypto.randomBytes(4).toString("hex") + ".tmp";
    await fs.promises.writeFile(tmp, data);
    await fs.promises.rename(tmp, file);
  };
  function refresh() {
    lastTry = Date.now();
    if (!loading) loading = (async () => {
      try {
        const r = await bucket.get(PREFIX + "manifest.jsonl", etag ? { "If-None-Match": etag } : {}, 30000);
        if (r.status === 304) return;
        if (!r.ok) { if (r.status === 403) bucket.forget(); return warn("manifest", `s3://${BUCKET}/${PREFIX}manifest.jsonl: HTTP ${r.status}` + (r.status === 403 ? " (check the instance role's policy)" : "")); }
        const text = await r.text(), first = !ids.size;
        if (!adopt(text)) return warn("manifest", "the manifest in the bucket lists no recordings");
        etag = r.headers.get("etag") || "";
        await atomic(LIST, text).catch((e) => warn("disk", "the manifest could not be kept on disk (" + e.code + ")"));
        if (first) console.log(`recorded audio: ${ids.size} recordings listed in s3://${BUCKET}/${PREFIX}`);
      } catch (e) { warn("manifest", "the manifest could not be read: " + (e.message || e)); }
    })().finally(() => { loading = null; });
    return loading;
  }
  const ready = refresh();

  // The recording id for a sentence in a voice, when one exists.
  function find(raw, g, alt) {
    if (Date.now() - lastTry > TEN_MINUTES) refresh();
    const text = ID.tidy(raw);
    if (!text) return null;
    const id = ID.recordingId(SETTINGS, SETTINGS.voices[ID.slotOf(g, alt)], text);
    return ids.has(id) ? id : null;
  }

  const fetching = new Map(), missing = new Map();
  let downUntil = 0;
  // The file of recording `id` on disk, fetched from S3 the first time; null when it cannot be had now.
  async function file(id) {
    if (!/^[0-9a-f]{64}$/.test(id)) return null;
    const f = path.join(DIR, id.slice(0, 2), id + ".mp3");
    if (fs.existsSync(f)) return f;
    if (Date.now() < downUntil || Date.now() - (missing.get(id) || 0) < TEN_MINUTES) return null;
    if (!fetching.has(id)) {
      fetching.set(id, (async () => {
        let r;
        try { r = await bucket.get(PREFIX + id.slice(0, 2) + "/" + id + ".mp3"); }
        catch (e) { downUntil = Date.now() + 15000; warn("s3", "S3 could not be reached: " + (e.message || e)); return null; }
        if (r.status === 404 || r.status === 403) {
          // With s3:ListBucket a missing object is a 404; a 403 is refused credentials (or a policy without ListBucket).
          missing.set(id, Date.now()); if (r.status === 403) bucket.forget();
          warn("object", `a recording listed in the manifest was refused or is missing (HTTP ${r.status})`);
          return null;
        }
        if (!r.ok) { downUntil = Date.now() + 15000; warn("s3", "S3 answered HTTP " + r.status); return null; }
        const audio = Buffer.from(await r.arrayBuffer());
        if (audio.length < 100 || audio.length > 20 * 1024 * 1024) { missing.set(id, Date.now()); warn("object", "a recording of " + audio.length + " bytes was not accepted"); return null; }
        try { await atomic(f, audio); } catch (e) { warn("disk", "a recording could not be stored (" + e.code + ")"); return null; }
        return f;
      })().catch((e) => { warn("s3", "a recording could not be fetched: " + (e.message || e)); return null; }).finally(() => fetching.delete(id)));
    }
    return fetching.get(id);
  }

  return { on: true, find, file, count: () => ids.size, tag: () => tag, ready };
};
