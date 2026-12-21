CREATE TABLE IF NOT EXISTS auth_flows (
  flow_id_hash TEXT PRIMARY KEY,
  state_hash TEXT NOT NULL,
  verifier_ciphertext TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_auth_flows_expires_at ON auth_flows(expires_at);

CREATE TABLE IF NOT EXISTS auth_sessions (
  session_id_hash TEXT PRIMARY KEY,
  token_ciphertext TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  coral_access_token_ciphertext TEXT,
  coral_expires_at INTEGER,
  coral_user_id TEXT,
  nintendo_user_id TEXT,
  splatnet_bullet_token_ciphertext TEXT,
  splatnet_expires_at INTEGER,
  splatnet_version TEXT,
  splatnet_language TEXT,
  splatnet_country TEXT
);

CREATE INDEX IF NOT EXISTS idx_auth_sessions_expires_at ON auth_sessions(expires_at);
