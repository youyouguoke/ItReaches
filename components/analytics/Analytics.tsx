"use client";

import { useEffect } from "react";
// Type-only import: erased at compile time, so no server code (fs) reaches the browser.
import type { AnalyticsTags } from "@/lib/analytics-config";

type EventSink = (...args: unknown[]) => void;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: EventSink;
  clarity?: EventSink & { q?: unknown[][] };
};

/**
 * Loads the site's analytics tags on production builds only.
 * Renders nothing; appends the vendor scripts to document.head.
 * The tags come from the server layout as a prop (the settings are read server-side).
 * Every vendor's bootstrap is ordinary code here, never script text.
 */
export function Analytics({ tags }: { tags: AnalyticsTags | null }) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;
    if (!tags) return;

    const w = window as AnalyticsWindow;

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

    try {
      const ga4 = typeof tags.ga4 === "string" ? tags.ga4.trim() : "";
      if (ga4) {
        // GA4 bootstrap as ordinary code
        w.dataLayer = w.dataLayer || [];
        w.gtag = function (...args: unknown[]) {
          w.dataLayer!.push(args);
        };
        const gtag = w.gtag;
        gtag("js", new Date());
        gtag("config", ga4);
        appendScript(`https://www.googletagmanager.com/gtag/js?id=${ga4}`);
      }

      const clarity = typeof tags.clarity === "string" ? tags.clarity.trim() : "";
      if (clarity) {
        // Clarity bootstrap as ordinary code
        w.clarity =
          w.clarity ||
          (() => {
            const stub = function (...args: unknown[]): void {
              stub.q!.push(args);
            } as EventSink & { q?: unknown[][] };
            stub.q = [];
            return stub;
          })();
        appendScript(`https://www.clarity.ms/tag/${clarity}`);
      }

      const gtm = typeof tags.gtm === "string" ? tags.gtm.trim() : "";
      if (gtm) {
        // GTM bootstrap as ordinary code
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        appendScript(`https://www.googletagmanager.com/gtm.js?id=${gtm}`);
      }

      const cloudflare =
        typeof tags.cloudflare === "string" ? tags.cloudflare.trim() : "";
      if (cloudflare) {
        appendScript("https://static.cloudflareinsights.com/beacon.min.js", {
          "data-cf-beacon": JSON.stringify({ token: cloudflare }),
        });
      }

      const plausible = tags.plausible;
      const plausibleSrc =
        plausible && typeof plausible.src === "string" ? plausible.src.trim() : "";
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
  }, [tags]);

  return null;
}
