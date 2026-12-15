"use client";

import { useEffect } from "react";
import { getAnalyticsTags } from "@/lib/analytics-config";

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
 */
export function Analytics() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;

    try {
      const tags = getAnalyticsTags();
      const clarityId = tags?.clarity;
      if (!clarityId) return;

      // Clarity bootstrap as ordinary code (never script text)
      window.clarity =
        window.clarity ||
        function () {
          (window.clarity!.q = window.clarity!.q || []).push(arguments);
        };

      const script = document.createElement("script");
      script.src = `https://www.clarity.ms/tag/${clarityId}`;
      script.async = true;
      document.head.appendChild(script);
    } catch {
      // analytics must never break the page
    }
  }, []);

  return null;
}
