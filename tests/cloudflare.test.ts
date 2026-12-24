/* What scripts/cloudflare.ts writes for the server Cloudflare doesn't have. */
import { readFileSync } from "node:fs";

import { expect, test } from "vitest";

import { FORWARDED, forwardedPath } from "@/lib/accounts";
import nextConfig from "@/next.config";
import { redirectLines } from "@/scripts/cloudflare";

test("a choice in a redirect is one line each, and a rest of a path is a splat", () => {
  expect(
    redirectLines([
      { source: "/old/:name(a|b)", destination: "/new#x", permanent: true },
      { source: "/sets/:set(x|y)", destination: "/screens/:set", permanent: true },
      { source: "/apps/:path*", destination: "/products", permanent: false },
    ]),
  ).toEqual(["/old/a /new#x 308", "/old/b /new#x 308", "/sets/x /screens/x 308", "/sets/y /screens/y 308", "/apps/* /products 307"]);
});

test("a redirect Cloudflare can't say stops the build", () => {
  expect(() => redirectLines([{ source: "/a/:name", destination: "/b/:name", permanent: true }])).toThrow("/a/:name");
});

test("every redirect of the site can be said", async () => {
  expect(redirectLines(await nextConfig.redirects!()).length).toBeGreaterThan(0);
});

test("Cloudflare runs the Worker for the MCP server and for what is passed on, and for nothing else", () => {
  const settings = JSON.parse(readFileSync("wrangler.jsonc", "utf8").replace(/^\s*\/\/.*$/gm, ""));
  expect(settings.assets.run_worker_first).toEqual(["/mcp", ...FORWARDED]);
});

test("the account server gets its own addresses, and the site keeps the rest", () => {
  expect(forwardedPath("/api/account/saved/blocks/board")).toBe("/api/account/saved/blocks/board");
  expect(forwardedPath("/pro/r/some-app.json")).toBe("/r/some-app.json");
  for (const ours of ["/api/library", "/api/markdown/button", "/pro", "/pro/picture.avif", "/api/accounts"]) expect(forwardedPath(ours)).toBeUndefined();
});
