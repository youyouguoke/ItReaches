import { readContentFile } from "@/lib/content";

export interface AnalyticsTags {
  ga4?: string;
  gtm?: string;
  clarity?: string;
  cloudflare?: string;
  plausible?: { domain?: string; src?: string };
}

export interface SiteSettings {
  analyticsTags?: AnalyticsTags | null;
}

/**
 * Returns the site's analytics tags from its own settings,
 * or null when none are configured.
 */
export function getAnalyticsTags(): AnalyticsTags | null {
  const { data } = readContentFile<SiteSettings>("config", "site.md");
  const tags = data.analyticsTags;
  if (!tags || typeof tags !== "object") return null;
  const hasValue = Object.values(tags).some(
    (value) =>
      (typeof value === "string" && value.trim() !== "") ||
      (value !== null && typeof value === "object")
  );
  return hasValue ? (tags as AnalyticsTags) : null;
}
