/*
 * The way from staging to a running copy of Plain Pro. That copy is a project of its own on
 * Vercel, closed to everyone. This site asks it for a page with the token Vercel gives this
 * deployment, and hands the answer on under /pro-live, so whoever may open staging sees Pro live.
 *
 * It is off unless PRO_LIVE_ORIGIN is set, which is for the main branch alone, and it is never on
 * in production. It also closes itself: when a visitor who is not signed in could open this site,
 * nothing is handed on.
 */

type Env = Record<string, string | undefined>;

/** Where the private copy runs, or null when this deployment may not show it. */
export function proOrigin(env: Env = process.env) {
  if (env.VERCEL_ENV !== "preview" || env.VERCEL_GIT_COMMIT_REF !== "main" || !env.PRO_LIVE_ORIGIN) return null;
  const origin = URL.parse(env.PRO_LIVE_ORIGIN);
  return origin?.protocol === "https:" ? origin.origin : null;
}

/** True when Vercel stops a stranger at the door of this address. Anything unclear counts as open. */
export async function isClosed(host: string, ask: typeof fetch = fetch) {
  try {
    /* No cookie and no token goes with it, like a first visit in a private window. */
    const answer = await ask(`https://${host}/robots.txt`, { redirect: "manual", cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(5000) });
    /* A firewall that stops this server may still let a browser in, so only the sign in counts: a 401, or the way to Vercel's page for it. */
    if (answer.headers.has("x-vercel-mitigated")) return false;
    if (answer.status === 401) return true;
    const to = URL.parse(answer.headers.get("location") ?? "");
    return answer.status >= 300 && answer.status < 400 && to?.origin === "https://vercel.com" && to.pathname.startsWith("/sso");
  } catch {
    return false;
  }
}

/* What the page needs from the browser. No cookie and no address of the visitor goes on. */
const ASKED = ["accept", "accept-language", "if-none-match", "next-router-prefetch", "next-router-segment-prefetch", "next-router-state-tree", "next-url", "range", "rsc"];
const ANSWERED = ["accept-ranges", "content-range", "content-security-policy", "content-type", "etag", "location", "permissions-policy", "referrer-policy", "vary", "x-content-type-options"];

export const pick = (from: Headers, names: string[]) => new Headers(names.flatMap((name) => (from.has(name) ? [[name, from.get(name)!] as [string, string]] : [])));

export const askedHeaders = (from: Headers) => pick(from, ASKED);

export function answeredHeaders(from: Headers) {
  const headers = pick(from, ANSWERED);
  /* Next's own files never change under one name. Nothing is kept outside the visitor's browser. */
  headers.set("cache-control", /immutable/.test(from.get("cache-control") ?? "") ? "private, max-age=31536000, immutable" : "private, no-store");
  headers.set("x-robots-tag", "noindex, nofollow");
  /* A redirect stays on this site. */
  const to = headers.get("location");
  if (to) {
    const url = URL.parse(to, "https://pro.invalid");
    headers.set("location", url ? url.pathname + url.search : "/");
  }
  return headers;
}
