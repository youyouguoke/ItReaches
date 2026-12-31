// itreaches Worker: receives the site's own events at POST /api/_site/events.
// Stores them in the D1 binding (DB or any bound D1 database), table shipsite_events.
// Additive only: no deletion, no cleanup trigger (90-day cleanup needs owner consent).

export interface Env {
  [key: string]: unknown;
}

// Minimal local declarations of the Worker runtime types this file relies on.
// The site's Next build type-checks worker/ without @cloudflare/workers-types,
// so the ambient globals are not available here; these structural types match
// exactly what this code uses at runtime.
interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<unknown>;
}
interface D1Database {
  prepare(query: string): D1PreparedStatement;
  exec?(query: string): Promise<unknown>;
}
type ExportedHandler<E> = {
  fetch: (request: Request, env: E, ctx?: unknown) => Response | Promise<Response>;
};

// Production CSP: the site's own scripts plus Plausible, GA4, GTM, and Clarity script/reporting hosts.
const PRODUCTION_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://plausible.shipsolo.io https://static.cloudflareinsights.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://scripts.clarity.ms https://*.clarity.ms",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://www.clarity.ms https://c.clarity.ms https://plausible.shipsolo.io https://cloudflareinsights.com https://*.google-analytics.com https://*.analytics.google.com https://region1.analytics.google.com https://*.googletagmanager.com https://stats.g.doubleclick.net https://*.g.doubleclick.net https://www.google.com https://*.clarity.ms https://b.clarity.ms https://c.bing.com",
  "img-src 'self' data: blob: https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://www.clarity.ms https://c.clarity.ms https://plausible.shipsolo.io https://cloudflareinsights.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://stats.g.doubleclick.net https://*.g.doubleclick.net https://www.google.com https://*.clarity.ms https://c.bing.com",
].join("; ");

const RESERVED = new Set(["purchase", "refund", "checkout_started", "checkout_completed"]);
const NAME_RE = /^[a-z][a-z0-9_]{1,39}$/;
const LABEL_RE = /^[a-z0-9][a-z0-9_.-]{0,39}$/i;
const HEX = "0123456789abcdef";

function hexId(): string {
  let id = "evt_";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    id += HEX[b >> 4] + HEX[b & 15];
  }
  return id;
}

// Keep only short utm/placement labels and safe scalar tags; never raw URLs or identifiers.
function sanitizeProps(input: unknown, isProbe: boolean): string {
  const out: Record<string, string | number | boolean> = {};
  if (input && typeof input === "object") {
    const obj = input as Record<string, unknown>;
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "placement", "entrance", "referrer"]) {
      const v = obj[key];
      if (typeof v === "string" && LABEL_RE.test(v) && !v.includes("://")) {
        out[key] = v.toLowerCase();
      }
    }
    if (obj.probe === 1 || obj.probe === true || obj.probe === "1") out.probe = 1;
    if (typeof obj.retry === "boolean") out.retry = obj.retry;
    if (typeof obj.moment === "string" && LABEL_RE.test(obj.moment)) out.moment = obj.moment;
    if (typeof obj.reason === "string" && LABEL_RE.test(obj.reason)) out.reason = obj.reason;
    if (typeof obj.next === "string" && LABEL_RE.test(obj.next)) out.next = obj.next;
  }
  if (isProbe) out.probe = 1;
  return JSON.stringify(out);
}

function d1Binding(env: Env): D1Database | null {
  const direct = (env as Record<string, unknown>).DB;
  if (direct && typeof (direct as D1Database).prepare === "function") {
    return direct as D1Database;
  }
  // Otherwise use whichever D1 binding the Worker has.
  for (const value of Object.values(env)) {
    if (value && typeof value === "object" && typeof (value as D1Database).prepare === "function" && typeof (value as D1Database).exec === "function") {
      return value as D1Database;
    }
  }
  return null;
}

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "access-control-allow-origin": "*",
      "content-security-policy": PRODUCTION_CSP,
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Serve the stored site settings (analyticsTags) to the site.
    if (/\/api\/(?:_|%5f)site\/settings$/i.test(url.pathname)) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return json(405, { error: "method_not_allowed" });
      }
      const settingsDb = d1Binding(env);
      if (!settingsDb) {
        return json(500, { error: "no_d1_binding" });
      }
      try {
        const row = (await settingsDb
          .prepare("SELECT value FROM site_settings WHERE key = ?")
          .bind("analyticsTags")
          .run()) as { results?: Array<{ value: string }> };
        const raw = row?.results?.[0]?.value;
        if (!raw) {
          return json(200, { analyticsTags: null });
        }
        return json(200, { analyticsTags: JSON.parse(raw) });
      } catch {
        return json(500, { error: "settings_read_failed" });
      }
    }

    // Accept both /api/_site/events and the %5Fsite-encoded path.
    // Everything else is the static site: fall through to the assets binding
    // (dist/) so the root page and all content routes are served.
    if (!/\/api\/(?:_|%5f)site\/events$/i.test(url.pathname)) {
      const assets = (env as Record<string, unknown>).assets as
        | { fetch: (request: Request) => Promise<Response> }
        | undefined;
      if (assets && typeof assets.fetch === "function") {
        return assets.fetch(request);
      }
      return json(404, { error: "not_found" });
    }
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "POST, OPTIONS",
          "access-control-allow-headers": "content-type, x-shipsite-probe, x-shipsite-qa-visit",
        },
      });
    }
    if (request.method !== "POST") {
      return json(405, { error: "method_not_allowed" });
    }

    // Honour Do Not Track / Global Privacy Control: drop opted-out requests.
    if (request.headers.get("dnt") === "1" || /(?:^|,)\s*1\s*(?:,|$)/.test(request.headers.get("sec-gpc") || "")) {
      return json(204, { ok: true });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json(400, { error: "invalid_json" });
    }
    const obj = body as Record<string, unknown>;
    const name = typeof obj?.name === "string" ? obj.name : "";
    const path = typeof obj?.path === "string" ? obj.path : "";
    if (!NAME_RE.test(name)) {
      return json(400, { error: "invalid_name" });
    }
    // Only the Worker's own payment/checkout code may write these.
    if (RESERVED.has(name)) {
      return json(400, { error: "reserved_name" });
    }
    // path: the page only, never a query string.
    let pagePath = "/";
    try {
      const parsed = new URL(path, "https://site.invalid");
      if (parsed.pathname.startsWith("/")) pagePath = parsed.pathname.slice(0, 200);
    } catch {
      /* keep default */
    }

    const isProbe =
      request.headers.get("x-shipsite-probe") === "1" ||
      request.headers.get("x-shipsite-qa-visit") === "1";
    const props = sanitizeProps(obj.props, isProbe);

    // sid only as the page sent it; never derive one, never store in aggregate mode.
    const rawSid = typeof obj.sid === "string" ? obj.sid : "";
    const sid = /^[a-f0-9]{16}$/.test(rawSid) ? rawSid : "";

    const db = d1Binding(env);
    if (!db) {
      return json(500, { error: "no_d1_binding" });
    }

    const id = hexId();
    const occurredAt = new Date().toISOString();
    try {
      await db
        .prepare("INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(id, name, pagePath, props, occurredAt, sid)
        .run();
    } catch {
      return json(500, { error: "insert_failed" });
    }
    return json(201, { ok: true, id });
  },
} satisfies ExportedHandler<Env>;
