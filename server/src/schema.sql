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
