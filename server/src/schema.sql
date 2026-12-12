-- Applied at every start; every statement must be safe to repeat.
CREATE TABLE IF NOT EXISTS users (
  id           BIGSERIAL PRIMARY KEY,
  email        TEXT NOT NULL UNIQUE,
  name         TEXT NOT NULL DEFAULT '',
  google_sub   TEXT,
  role         TEXT NOT NULL DEFAULT 'learner' CHECK (role IN ('learner', 'admin')),
  status       TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'blocked')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id    BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id);

-- Someone who has signed in with Google for the first time and still has to enter the invite code.
CREATE TABLE IF NOT EXISTS signups (
  token_hash TEXT PRIMARY KEY,
  email      TEXT NOT NULL,
  name       TEXT NOT NULL DEFAULT '',
  google_sub TEXT,
  tries      INT NOT NULL DEFAULT 0,
  expires_at TIMESTAMPTZ NOT NULL
);

-- One row per learner per document: 'state' (progress and preferences) and 'srs' (flashcard schedule).
CREATE TABLE IF NOT EXISTS progress (
  user_id    BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  kind       TEXT NOT NULL CHECK (kind IN ('state', 'srs')),
  data       JSONB NOT NULL,
  t          BIGINT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, kind)
);

-- What each learner has used of the paid speech service today (new characters synthesised, speech checked).
CREATE TABLE IF NOT EXISTS speech_usage (
  user_id   BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  day       DATE NOT NULL,
  tts_chars INT NOT NULL DEFAULT 0,
  stt_ms    BIGINT NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);

-- One row per sign-in attempt, so an admin can see why someone could not get in (server/src/events.js). Kept 30 days,
-- at most 5,000 rows. No internet address and no raw user-agent. No CHECK on outcome: CREATE TABLE IF NOT EXISTS never
-- changes an existing table, so a later column must be added with ALTER TABLE ... ADD COLUMN IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS signin_events (
  id         BIGSERIAL PRIMARY KEY,
  at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  changed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  via        TEXT NOT NULL,
  outcome    TEXT NOT NULL DEFAULT 'started',
  email      TEXT,
  device     TEXT NOT NULL DEFAULT '',
  inapp      BOOLEAN NOT NULL DEFAULT false,
  detail     TEXT NOT NULL DEFAULT '',
  tries      INT NOT NULL DEFAULT 0,
  state_hash TEXT
);
CREATE INDEX IF NOT EXISTS signin_events_state ON signin_events (state_hash) WHERE state_hash IS NOT NULL;
CREATE INDEX IF NOT EXISTS signin_events_email ON signin_events (email);

-- What each learner has used of the paid tutor per day: calls, tokens, and the estimated cost in millionths of a
-- US dollar at the prices in server/src/tutor.js. Amounts only: no prompt and no answer is ever stored.
CREATE TABLE IF NOT EXISTS tutor_usage (
  user_id    BIGINT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  day        DATE NOT NULL,
  calls      INT NOT NULL DEFAULT 0,
  in_tokens  BIGINT NOT NULL DEFAULT 0,
  out_tokens BIGINT NOT NULL DEFAULT 0,
  micro_usd  BIGINT NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
CREATE INDEX IF NOT EXISTS tutor_usage_day ON tutor_usage (day);

-- Course sentences the server has had ElevenLabs make (server/src/eleven.js) per day, for the monthly ceiling of
-- credits (ELEVENLABS_MONTHLY_CREDITS): totals only, no learner and no text.
CREATE TABLE IF NOT EXISTS eleven_usage (
  day     DATE PRIMARY KEY,
  calls   INT NOT NULL DEFAULT 0,
  chars   BIGINT NOT NULL DEFAULT 0,
  credits BIGINT NOT NULL DEFAULT 0
);
