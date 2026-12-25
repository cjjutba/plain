/*
 * The site URL and robots.txt per deployment. Install commands, the markdown
 * pages, llms.txt and the MCP server all build their URLs from lib/site.ts.
 */
import { readFileSync, readdirSync } from "node:fs";

import { afterEach, beforeEach, expect, test, vi } from "vitest";

const PRODUCTION = "https://plain.cjjutba.dev";
const BRANCH_HOST = "plain-git-preview-example.vercel.app";
const MAIN_HOST = "plain-git-main-christianjeraldjutbas-projects.vercel.app";
const STAGING = "https://plain-kit-staging.vercel.app";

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

test("staging uses its short address and keeps crawlers out", async () => {
  const site = await load({ NEXT_PUBLIC_VERCEL_ENV: "preview", NEXT_PUBLIC_VERCEL_BRANCH_URL: MAIN_HOST });
  expect(site.REGISTRY_URL).toBe(`${STAGING}/r/{name}.json`);
  expect(site.MCP_URL).toBe(`${STAGING}/mcp`);
  expect(site.llms).toContain(`${STAGING}/components/button.md`);
  expect(site.llms).not.toContain(MAIN_HOST);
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

test("the main part takes focus only for the skip link, and the page scrolls to below the bar", () => {
  for (const layout of ["app/(site)/layout.tsx", "components/docs/docs-frame.tsx"]) {
    const source = readFileSync(layout, "utf8");
    expect(source).toContain("<main id={CONTENT_ID} ");
    expect(source).not.toContain("tabIndex");
  }
  expect(readFileSync("app/globals.css", "utf8")).toMatch(/html:has\(\[data-site-bar\]\) \{\s+scroll-padding-top: 4rem;/);
  expect(readFileSync("components/site/nav.tsx", "utf8")).toContain("<header data-site-bar ");
});

/* app/site.css leaves out the classes of the screens and the blocks, so one drawn straight on a page of the site has no styles. The two lists and the guide in lib hold example code as text. */
test("only the demos draw a screen or a block, and only /view draws the demos", () => {
  const files = ["app", "components", "lib"].flatMap((folder) =>
    readdirSync(folder, { recursive: true, encoding: "utf8" })
      .map((file) => `${folder}/${file.replaceAll("\\", "/")}`)
      .filter((file) => /\.tsx?$/.test(file) && !/^(app\/view|components\/(screens|blocks|docs\/(samples|(screen|block)-demos)))\//.test(file) && !/^lib\/(screens|blocks|first-page)\.ts$/.test(file)),
  );
  expect(files.length).toBeGreaterThan(200);
  const inside = /(components|\.\.?)\/(screens|blocks|(docs\/)?(screen|block)-demos)(\/|$)/;
  /* The window to sign in is made of two blocks, and app/site.css keeps the classes of those two. */
  const kept = [...readFileSync("app/site.css", "utf8").matchAll(/components\/blocks\/!\(([\w|-]+)\)\.tsx/g)].flatMap(([, names]) => names.split("|"));
  expect(kept).toEqual(["provider-buttons", "verify-code"]);
  const draws = files.filter((file) => {
    const source = readFileSync(file, "utf8");
    /* Importing a type draws nothing. */
    const typesOnly = (names: string) => /^(type\s|\{(\s*type\s+\w+,?)+\s*\}$)/.test(names.trim());
    const fixed = [...source.matchAll(/^(?:import|export)\s+((?:(?!\sfrom\s)[^;"])*?)\s+from\s+"([^"]+)"/gm)].filter(([, names]) => !typesOnly(names)).map(([, , from]) => from);
    const later = [...source.matchAll(/\bimport\(\s*"([^"]+)"/g)].map(([, from]) => from);
    return [...fixed, ...later].some((from) => inside.test(from) && !kept.some((name) => from === `@/components/blocks/${name}`));
  });
  expect(draws).toEqual([]);
  expect(readFileSync("app/view/layout.tsx", "utf8")).toContain('import "@/app/globals.css";');
});

test("the README counts the shared files and the ones that leave out parts", async () => {
  const { DIFFERENT_API, MISSING_PARTS, SHARED_WITH_SHADCN } = await import("@/lib/install");
  const readme = readFileSync("README.md", "utf8").replace(/\s+/g, " ");
  const others = Object.keys(MISSING_PARTS).filter((name) => !DIFFERENT_API.some((c) => c.name === name)).length;
  const words: Record<number, string> = { 10: "ten", 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen" };
  expect(readme).toContain(`${SHARED_WITH_SHADCN.length} of its components`);
  expect(readme).toContain(`${words[others]} others`);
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

test("every usage example is code, because the site, the markdown and the MCP server print it as code", async () => {
  const [{ COMPONENTS }, { BLOCKS }, { SCREENS }] = await Promise.all([import("@/lib/catalog"), import("@/lib/blocks"), import("@/lib/screens")]);
  const prose = [...COMPONENTS, ...BLOCKS, ...SCREENS].filter((item) => !/^("use client"|import |\/[/*])/.test(item.usage));
  expect(prose.map((item) => item.name)).toEqual([]);
});
