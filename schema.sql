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
