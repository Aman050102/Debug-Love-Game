-- Heartlog · Postgres schema (the API creates these automatically on first request; kept here for reference / manual setup).
CREATE TABLE IF NOT EXISTS backups (
  id         integer PRIMARY KEY CHECK (id = 1),
  data       jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS photos (
  id         text PRIMARY KEY,
  data       text NOT NULL,            -- data URL (jpeg), ~100-500 KB each
  size       integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS shares (
  id         text PRIMARY KEY,         -- unguessable random token used in the public link
  title      text,
  size       integer NOT NULL DEFAULT 0,
  done       boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS share_parts (
  id   text NOT NULL REFERENCES shares(id) ON DELETE CASCADE,
  i    integer NOT NULL,
  part text NOT NULL,
  PRIMARY KEY (id, i)
);

-- Accounts (Google sign-in): every row belongs to a user. The API creates/migrates these automatically.
-- user_id is 'owner' for the first allowed e-mail (adopts older data) or 'g:<google sub>' for others.
CREATE TABLE IF NOT EXISTS user_backups (user_id text PRIMARY KEY, data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE photos ADD COLUMN IF NOT EXISTS user_id text NOT NULL DEFAULT 'owner';
ALTER TABLE shares ADD COLUMN IF NOT EXISTS user_id text NOT NULL DEFAULT 'owner';
CREATE TABLE IF NOT EXISTS users (email text PRIMARY KEY, name text, status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','denied')), requested_at timestamptz NOT NULL DEFAULT now(), decided_at timestamptz);
