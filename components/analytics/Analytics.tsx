"use client";

import { useEffect } from "react";
// Type-only import: erased at compile time, so no server code (fs) reaches the browser.
import type { AnalyticsTags, SiteSettings } from "@/lib/analytics-config";

type EventSink = (...args: unknown[]) => void;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: EventSink;
  clarity?: EventSink & { q?: unknown[] };
};

let scriptsInjected = false;

/**
 * Public production ids. Used only when settings do not already supply a vendor.
 * Do not seed or overwrite site_settings from these values.
 */
const STATIC_PRODUCTION_TAGS: AnalyticsTags = {
  ga4: "G-ST3BS5QF22",
  gtm: "GTM-MJJZ9LRV",
  plausible: {
    src: "https://plausible.shipsolo.io/js/script.js",
    domain: "itreachesguide.com",
  },
};

function firstTagString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value !== "string") continue;
    const trimmed = value.trim();
    if (trimmed !== "") return trimmed;
  }
  return undefined;
}

/**
 * Prefer settings, then build-time tags. Fill only missing Plausible, GA4, and
 * GTM from static production ids. Never overwrite an existing value or invent
 * a Cloudflare beacon token.
 */
function resolveAnalyticsTags(
  remote: AnalyticsTags | null | undefined,
  buildTime: AnalyticsTags | null | undefined
): AnalyticsTags {
  const ga4 = firstTagString(
    remote?.ga4,
    buildTime?.ga4,
    STATIC_PRODUCTION_TAGS.ga4
  );
  const gtm = firstTagString(
    remote?.gtm,
    buildTime?.gtm,
    STATIC_PRODUCTION_TAGS.gtm
  );
  const clarity = firstTagString(remote?.clarity, buildTime?.clarity);
  const cloudflare = firstTagString(remote?.cloudflare, buildTime?.cloudflare);
  const plausibleSrc = firstTagString(
    remote?.plausible?.src,
    buildTime?.plausible?.src,
    STATIC_PRODUCTION_TAGS.plausible?.src
  );
  const plausibleDomain = firstTagString(
    remote?.plausible?.domain,
    buildTime?.plausible?.domain,
    STATIC_PRODUCTION_TAGS.plausible?.domain
  );

  const resolved: AnalyticsTags = {};
  if (ga4) resolved.ga4 = ga4;
  if (gtm) resolved.gtm = gtm;
  if (clarity) resolved.clarity = clarity;
  if (cloudflare) resolved.cloudflare = cloudflare;
  if (plausibleSrc || plausibleDomain) {
    resolved.plausible = {};
    if (plausibleSrc) resolved.plausible.src = plausibleSrc;
    if (plausibleDomain) resolved.plausible.domain = plausibleDomain;
  }
  return resolved;
}

/**
 * Loads the site's analytics tags on production builds only.
 * Renders nothing; appends the vendor scripts to document.head.
 * Reads the D1-backed settings from the Worker's /api/_site/settings route,
 * falling back to the build-time settings passed from the server layout.
 * Missing Plausible, GA4, and GTM ids come from static production constants
 * when settings are unavailable, without overwriting configured tags.
 * Every vendor's bootstrap is ordinary code here, never script text.
 */
export function Analytics({ tags }: { tags: AnalyticsTags | null }) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;
    if (scriptsInjected) return;

    let cancelled = false;

    const appendScript = (
      src: string,
      attributes?: Record<string, string>,
      async = true
    ) => {
      const script = document.createElement("script");
      script.src = src;
      if (async) script.async = true;
      else script.defer = true;
      if (attributes) {
        for (const [name, value] of Object.entries(attributes)) {
          script.setAttribute(name, value);
        }
      }
      document.head.appendChild(script);
    };

    const inject = (analyticsTags: AnalyticsTags | null | undefined) => {
      if (!analyticsTags || scriptsInjected) return;
      scriptsInjected = true;

      const w = window as AnalyticsWindow;

      try {
        const ga4 =
          typeof analyticsTags.ga4 === "string" ? analyticsTags.ga4.trim() : "";
        if (ga4) {
          // GA4 bootstrap as ordinary code
          w.dataLayer = w.dataLayer || [];
          w.gtag = function (...args: unknown[]) {
            w.dataLayer?.push(args);
          };
          w.gtag("js", new Date());
          w.gtag("config", ga4);
          appendScript(`https://www.googletagmanager.com/gtag/js?id=${ga4}`);
        }

        const clarity =
          typeof analyticsTags.clarity === "string"
            ? analyticsTags.clarity.trim()
            : "";
        if (clarity) {
          // Clarity bootstrap as ordinary code
          if (!w.clarity) {
            w.clarity = function (...args: unknown[]) {
              if (w.clarity) {
                (w.clarity.q = w.clarity.q || []).push(args);
              }
            };
          }
          appendScript(`https://www.clarity.ms/tag/${clarity}`);
        }

        const gtm =
          typeof analyticsTags.gtm === "string" ? analyticsTags.gtm.trim() : "";
        if (gtm) {
          // GTM bootstrap as ordinary code
          w.dataLayer = w.dataLayer || [];
          w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
          appendScript(`https://www.googletagmanager.com/gtm.js?id=${gtm}`);
        }

        const cloudflare =
          typeof analyticsTags.cloudflare === "string"
            ? analyticsTags.cloudflare.trim()
            : "";
        if (cloudflare) {
          appendScript("https://static.cloudflareinsights.com/beacon.min.js", {
            "data-cf-beacon": JSON.stringify({ token: cloudflare }),
          });
        }

        const plausible = analyticsTags.plausible;
        const plausibleSrc =
          plausible && typeof plausible.src === "string"
            ? plausible.src.trim()
            : "";
        if (plausibleSrc) {
          const domain =
            plausible && typeof plausible.domain === "string"
              ? plausible.domain.trim()
              : "";
          appendScript(
            plausibleSrc,
            domain ? { "data-domain": domain } : undefined,
            false
          );
        }
      } catch {
        // analytics must never break the page
      }
    };

    const load = async () => {
      // Settings are optional. A failed or empty response must not block tags
      // or initialize GA4 more than once.
      let remoteTags: AnalyticsTags | null | undefined;
      try {
        const response = await fetch("/api/_site/settings", {
          headers: { accept: "application/json" },
        });
        if (response.ok) {
          const remote = (await response.json()) as SiteSettings | null;
          if (remote && typeof remote === "object" && remote.analyticsTags) {
            remoteTags = remote.analyticsTags;
          }
        }
      } catch {
        // settings unavailable: keep build-time tags and static production ids
      }
      if (!cancelled) inject(resolveAnalyticsTags(remoteTags, tags));
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [tags]);

  return null;
}
