/* The door to Plain Pro on staging. It has to be shut unless everything says it may open. */
import { afterEach, expect, test, vi } from "vitest";
import { NextRequest } from "next/server";

import { GET } from "@/app/pro-live/[[...path]]/route";
import { answeredHeaders, askedHeaders, isClosed, proOrigin } from "@/lib/pro-live";

const STAGING = { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "main", PRO_LIVE_ORIGIN: "https://pro.example" };
const toLogin = () => new Response(null, { status: 302, headers: { location: "https://vercel.com/sso-api?url=x" } });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("only a preview of main with the setting has a way in", () => {
  expect(proOrigin(STAGING)).toBe("https://pro.example");
  for (const wrong of [{}, { VERCEL_ENV: "production" }, { VERCEL_GIT_COMMIT_REF: "claude/x" }, { PRO_LIVE_ORIGIN: undefined }, { PRO_LIVE_ORIGIN: "http://pro.example" }, { PRO_LIVE_ORIGIN: "nope" }])
    expect(proOrigin(Object.keys(wrong).length ? { ...STAGING, ...wrong } : {})).toBeNull();
});

test("an address counts as closed only when a stranger is sent to sign in or refused", async () => {
  const says = (answer: () => Response) => isClosed("staging.example", async () => answer());
  expect(await says(toLogin)).toBe(true);
  expect(await says(() => new Response("", { status: 401 }))).toBe(true);
  expect(await says(() => new Response("User-agent: *"))).toBe(false);
  /* A firewall, not the sign in. A browser may pass it. */
  expect(await says(() => new Response("", { status: 403 }))).toBe(false);
  expect(await says(() => new Response("", { status: 401, headers: { "x-vercel-mitigated": "challenge" } }))).toBe(false);
  expect(await says(() => new Response(null, { status: 302, headers: { location: "https://vercel.com/pricing" } }))).toBe(false);
  expect(await says(() => new Response("", { status: 404 }))).toBe(false);
  expect(await says(() => new Response("", { status: 500 }))).toBe(false);
  expect(await says(() => new Response(null, { status: 307, headers: { location: "https://staging.example/home" } }))).toBe(false);
  expect(await says(() => new Response(null, { status: 302, headers: { location: "https://vercel.com.evil.example/" } }))).toBe(false);
  expect(await isClosed("staging.example", () => Promise.reject(new Error("no answer")))).toBe(false);
});

test("no cookie or address of the visitor goes on, and no shared cache keeps the answer", () => {
  const asked = askedHeaders(new Headers({ cookie: "_vercel_jwt=x", authorization: "x", "x-forwarded-for": "1.2.3.4", "x-vercel-oidc-token": "x", rsc: "1" }));
  expect([...asked.keys()]).toEqual(["rsc"]);
  const answered = answeredHeaders(new Headers({ "set-cookie": "x=1", "cache-control": "public, max-age=31536000, immutable", "content-type": "text/css", location: "https://pro.example/pro-live/view/x?a=1" }));
  expect(answered.get("set-cookie")).toBeNull();
  expect(answered.get("cache-control")).toMatch(/^private/);
  expect(answered.get("location")).toBe("/pro-live/view/x?a=1");
  expect(answeredHeaders(new Headers({ "cache-control": "public, s-maxage=60" })).get("cache-control")).toBe("private, no-store");
});

test("the route answers 404, asks Pro for nothing when it is shut, and hands the page on when it is open", async () => {
  const visit = (host: string, token = "token") => GET(new NextRequest(`https://${host}/pro-live/view/x?mode=dark`, { headers: { "x-vercel-oidc-token": token, cookie: "a=b" } }));
  let door = () => new Response("User-agent: *");
  const net = vi.fn(async (url: string, init?: RequestInit) => {
    void init;
    return url.endsWith("/robots.txt") ? door() : new Response("a pro page", { headers: { "content-type": "text/html" } });
  });
  vi.stubGlobal("fetch", net);

  /* Off. */
  expect((await visit("one.example")).status).toBe(404);
  expect(net).not.toHaveBeenCalled();

  for (const [name, value] of Object.entries(STAGING)) vi.stubEnv(name, value);
  /* Without Vercel's token. */
  expect((await visit("one.example", "")).status).toBe(404);
  /* The site is open to strangers. */
  expect((await visit("two.example")).status).toBe(404);
  expect(net.mock.calls.every(([url]) => url.endsWith("/robots.txt"))).toBe(true);

  door = toLogin;
  const answer = await visit("three.example");
  expect(await answer.text()).toBe("a pro page");
  const [url, init] = net.mock.calls.at(-1)!;
  expect(url).toBe("https://pro.example/pro-live/view/x?mode=dark");
  expect([...(init!.headers as Headers).keys()]).toEqual(["x-vercel-trusted-oidc-idp-token"]);
});
