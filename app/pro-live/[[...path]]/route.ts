import type { NextRequest } from "next/server";

import { answeredHeaders, askedHeaders, isClosed, proOrigin } from "@/lib/pro-live";

/* The last answer for each address, so the door is not tried for every file of a page. */
const doors = new Map<string, { closed: boolean; until: number }>();

async function closed(host: string) {
  const known = doors.get(host);
  if (known && known.until > Date.now()) return known.closed;
  const now = await isClosed(host);
  doors.set(host, { closed: now, until: Date.now() + 10_000 });
  return now;
}

const nothing = () => new Response("Not found", { status: 404, headers: { "cache-control": "private, no-store" } });

/** Plain Pro, running, for whoever may open staging. lib/pro-live.ts says when it answers. */
export async function GET(request: NextRequest) {
  const origin = proOrigin();
  const token = request.headers.get("x-vercel-oidc-token");
  if (!origin || !token || !(await closed(request.nextUrl.host))) return nothing();

  const headers = askedHeaders(request.headers);
  headers.set("x-vercel-trusted-oidc-idp-token", token);
  const answer = await fetch(`${origin}${request.nextUrl.pathname}${request.nextUrl.search}`, { headers, redirect: "manual", cache: "no-store" });
  return new Response(answer.body, { status: answer.status, headers: answeredHeaders(answer.headers) });
}
