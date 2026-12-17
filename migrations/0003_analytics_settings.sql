-- Complete the site's analytics settings without introducing another configuration file.
-- Additive and idempotent: replace only the analyticsTags settings row.

INSERT OR REPLACE INTO site_settings (key, value) VALUES
  ('analyticsTags', '{"ga4":"G-ST3BS5QF22","clarity":"ztgon9ra6j","gtm":"GTM-MJJZ9LRV","plausible":{"src":"https://plausible.shipsolo.io/js/script.js","domain":"itreachesguide.com"}}');
