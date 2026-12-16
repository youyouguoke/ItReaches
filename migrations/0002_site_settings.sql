-- site_settings: the site's own settings, keyed. Stores the analytics tags
-- (analyticsTags) exactly as the site's settings record them.
-- Additive only: table and one row. No triggers, no deletion.

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

INSERT OR REPLACE INTO site_settings (key, value) VALUES
  ('analyticsTags', '{"ga4":"G-ST3BS5QF22","clarity":"ztgon9ra6j","gtm":"GTM-MJJZ9LRV"}');
