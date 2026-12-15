-- shipsite_events: events written by the site's Worker (and evs_ rows by checkout/payment routes).
-- Additive only: table and indexes. No triggers, no deletion, no 90-day cleanup
-- (row deletion requires explicit owner authorization).

CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT,
  path TEXT,
  props TEXT,
  occurred_at TEXT,
  sid TEXT
);

CREATE INDEX IF NOT EXISTS idx_shipsite_events_occurred_at ON shipsite_events (occurred_at);
CREATE INDEX IF NOT EXISTS idx_shipsite_events_name ON shipsite_events (name);
