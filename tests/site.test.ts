/*
 * The site URL and robots.txt per deployment. Install commands, the markdown
 * pages, llms.txt and the MCP server all build their URLs from lib/site.ts.
 */
import { readFileSync } from "node:fs";

import { afterEach, beforeEach, expect, test, vi } from "vitest";

const PRODUCTION = "https://plain.cjjutba.dev";
const BRANCH_HOST = "plain-git-main-example.vercel.app";

async function load(env: Record<string, string>) {
  for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
  const site = await import("@/lib/site");
  const { default: robots } = await import("@/app/robots");
  const { llmsText } = await import("@/lib/agent");
  return { ...site, robots: robots(), llms: llmsText() };
}

beforeEach(() => {
  vi.resetModules();
  for (const name of ["NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_VERCEL_ENV", "NEXT_PUBLIC_VERCEL_BRANCH_URL"]) vi.stubEnv(name, undefined);
});
afterEach(() => vi.unstubAllEnvs());

test("a preview uses its own branch URL and keeps crawlers out", async () => {
  const site = await load({ NEXT_PUBLIC_VERCEL_ENV: "preview", NEXT_PUBLIC_VERCEL_BRANCH_URL: BRANCH_HOST });
  expect(site.REGISTRY_URL).toBe(`https://${BRANCH_HOST}/r/{name}.json`);
  expect(site.MCP_URL).toBe(`https://${BRANCH_HOST}/mcp`);
  expect(site.llms).toContain(`https://${BRANCH_HOST}/components/button.md`);
  expect(site.llms).not.toContain(PRODUCTION);
  expect(site.robots).toEqual({ rules: { userAgent: "*", disallow: "/" } });
});

test("production keeps the public URL, even though Vercel sets a branch URL there too", async () => {
  const site = await load({ NEXT_PUBLIC_VERCEL_ENV: "production", NEXT_PUBLIC_VERCEL_BRANCH_URL: "plain-git-production-example.vercel.app" });
  expect(site.SITE_URL).toBe(PRODUCTION);
  expect(site.robots).toEqual({ rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${PRODUCTION}/sitemap.xml` });
});

test("outside Vercel the public URL is the default", async () => {
  expect((await load({})).SITE_URL).toBe(PRODUCTION);
});

test("NEXT_PUBLIC_SITE_URL wins everywhere", async () => {
  const site = await load({ NEXT_PUBLIC_SITE_URL: "http://localhost:3000", NEXT_PUBLIC_VERCEL_ENV: "preview", NEXT_PUBLIC_VERCEL_BRANCH_URL: BRANCH_HOST });
  expect(site.SITE_URL).toBe("http://localhost:3000");
});

test("the names Plain shares with shadcn are components in the kit", async () => {
  const { DIFFERENT_API, SHARED_WITH_SHADCN } = await import("@/lib/install");
  const { COMPONENTS } = await import("@/lib/catalog");
  const kit = COMPONENTS.map((c) => c.name);
  for (const name of [...SHARED_WITH_SHADCN, ...DIFFERENT_API.map((c) => c.name)]) expect(kit).toContain(name);
  expect(new Set(SHARED_WITH_SHADCN).size).toBe(SHARED_WITH_SHADCN.length);
});

test("a part listed as missing is not in Plain's file, and the guides name it", async () => {
  const { MISSING_PARTS, SHARED_WITH_SHADCN } = await import("@/lib/install");
  const { setupMarkdown } = await import("@/lib/agent");
  const guide = setupMarkdown();
  for (const [name, parts] of Object.entries(MISSING_PARTS)) {
    expect(SHARED_WITH_SHADCN).toContain(name);
    const source = readFileSync(`components/ui/${name}.tsx`, "utf8");
    const exported = source.slice(source.lastIndexOf("export {"));
    for (const part of parts) {
      expect(exported, `${name} exports ${part}`).not.toMatch(new RegExp(`\\b${part}\\b`));
      expect(guide).toContain(`\`${part}\``);
    }
  }
});
