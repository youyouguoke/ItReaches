"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
    clarity?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    __shipsiteEvents?: { name: string; path: string; at: string }[];
  }
}

function shortLabel(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  const v = value.toLowerCase();
  return /^[a-z0-9][a-z0-9_.-]{0,39}$/.test(v) ? v : undefined;
}

function pathOnly(): string {
  try {
    return window.location.pathname;
  } catch {
    return "/";
  }
}

/**
 * The site's one event helper (aggregate mode: no sid, nothing kept in the browser).
 * Posts {name, path, props} to the site's Worker at /api/_site/events.
 * Never call it on page load except for page_view itself.
 */
export function sendEvent(name: string, props?: Record<string, string | boolean | number>): void {
  try {
    const at = new Date().toISOString();
    window.__shipsiteEvents = window.__shipsiteEvents || [];
    window.__shipsiteEvents.push({ name, path: pathOnly(), at });

    // send to analytics platforms the page loads (production only)
    if (process.env.NEXT_PUBLIC_BUILD_ENV === "production") {
      try {
        if (typeof window.gtag === "function") window.gtag("event", name, props);
        window.plausible?.(name, { props: props as Record<string, string> });
        window.clarity?.("event", name);
        window.clarity?.("set", "funnel_step", name);
      } catch {
        /* analytics must never break the page */
      }
    }

    void fetch("/api/_site/events", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, path: pathOnly(), props: props ?? {}, sid: "" }),
      keepalive: true,
    }).catch(() => {
      /* never break the page */
    });
  } catch {
    // analytics must never break the page
  }
}

/**
 * Reports page_view once per mount, with entrance/utm props read from the page address.
 */
export function Track({ props }: { props?: Record<string, string> }) {
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const eventProps: Record<string, string> = {};
    const navEntry =
      typeof performance !== "undefined" && performance.getEntriesByType
        ? (performance.getEntriesByType("navigation")[0] as { type?: string } | undefined)
        : undefined;
    const referrer = typeof document !== "undefined" ? document.referrer : "";
    let referrerHost: string | undefined;
    if (referrer) {
      try {
        referrerHost = new URL(referrer).hostname;
      } catch {
        referrerHost = undefined;
      }
    }
    const sameOriginRef = referrerHost === window.location.hostname;
    if (!sameOriginRef && navEntry?.type !== "reload") {
      eventProps.entrance = "true";
      if (referrerHost) eventProps.referrer = referrerHost;
    }
    const utmSource = shortLabel(urlParams.get("utm_source"));
    if (utmSource) eventProps.utm_source = utmSource;
    const utmMedium = shortLabel(urlParams.get("utm_medium"));
    if (utmMedium) eventProps.utm_medium = utmMedium;
    const utmCampaign = shortLabel(urlParams.get("utm_campaign"));
    if (utmCampaign) eventProps.utm_campaign = utmCampaign;
    const utmContent = shortLabel(urlParams.get("utm_content"));
    if (utmContent) eventProps.utm_content = utmContent;
    Object.assign(eventProps, props ?? {});

    sendEvent("page_view", eventProps);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

export default Track;
