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
 * Loads the site's analytics tags on production builds only.
 * Renders nothing; appends the vendor scripts to document.head.
 * Reads the D1-backed settings from the Worker's /api/_site/settings route,
 * falling back to the build-time settings passed from the server layout.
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
      let siteConfig: SiteSettings = { analyticsTags: tags };
      try {
        const response = await fetch("/api/_site/settings", {
          headers: { accept: "application/json" },
        });
        if (response.ok) {
          const remote = (await response.json()) as SiteSettings | null;
          if (remote && typeof remote === "object" && remote.analyticsTags) {
            siteConfig = { ...siteConfig, analyticsTags: remote.analyticsTags };
          }
        }
      } catch {
        // fall back to the build-time settings
      }
      if (!cancelled) inject(siteConfig.analyticsTags);
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [tags]);

  return null;
}
