/* What scripts/cloudflare.ts writes for the server Cloudflare doesn't have. */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { expect, test } from "vitest";

import { FORWARDED, forwardedPath } from "@/lib/accounts";
import nextConfig from "@/next.config";
import { redirectLines, shareParts } from "@/scripts/cloudflare";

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

test("a part that every page of a kind has is kept once, and one that differs stays", () => {
  const out = mkdtempSync(join(tmpdir(), "plain-parts-"));
  for (let page = 0; page < 20; page++) {
    const folder = join(out, "products", "app", `page-${page}`);
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, "__next._index.txt"), "the frame");
    writeFileSync(join(folder, "__next.!KGRvY3Mp.txt"), page === 7 ? "another sidebar" : "the sidebar");
    writeFileSync(join(folder, "__next._tree.txt"), "the same by chance");
    writeFileSync(join(folder, "__next.!KGRvY3Mp.products.$d$product.$d$piece.__PAGE__.txt"), "the same by chance");
  }
  mkdirSync(join(out, "docs", "faq"), { recursive: true });
  writeFileSync(join(out, "docs", "faq", "__next._index.txt"), "few pages");
  const rules = shareParts(out);
  expect(rules).toHaveLength(1);
  const [, kept] = /^\/products\/:p0\/:p1\/__next\._index\.txt \/(parts\/\w+\.txt) 200$/.exec(rules[0])!;
  expect(readFileSync(join(out, kept), "utf8")).toBe("the frame");
  expect(readdirSync(join(out, "products", "app", "page-7"))).toHaveLength(3);
  expect(existsSync(join(out, "docs", "faq", "__next._index.txt"))).toBe(true);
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
