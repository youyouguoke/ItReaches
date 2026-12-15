"use client";

import { useEffect } from "react";
// Type-only import: erased at compile time, so no server code (fs) reaches the browser.
import type { AnalyticsTags } from "@/lib/analytics-config";

declare global {
  interface Window {
    clarity?: {
      q: unknown[][];
      (...args: unknown[]): void;
    };
  }
}

/**
 * Loads the site's Clarity tag on production builds only.
 * Renders nothing; appends the vendor script to document.head.
 * The tags come from the server layout as a prop (the settings file is read server-side).
 */
export function Analytics({ tags }: { tags: AnalyticsTags | null }) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;

    try {
      const clarityId = tags?.clarity;
      if (!clarityId) return;

      // Clarity bootstrap as ordinary code (never script text)
      type ClarityStub = { q: unknown[][]; (...args: unknown[]): void };
      const w = window as unknown as { clarity?: ClarityStub };
      w.clarity =
        w.clarity ||
        (() => {
          const stub = function (...args: unknown[]): void {
            stub.q.push(args);
          } as ClarityStub;
          stub.q = [];
          return stub;
        })();

      const script = document.createElement("script");
      script.src = `https://www.clarity.ms/tag/${clarityId}`;
      script.async = true;
      document.head.appendChild(script);
    } catch {
      // analytics must never break the page
    }
  }, [tags]);

  return null;
}
