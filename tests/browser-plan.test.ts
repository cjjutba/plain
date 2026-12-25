/*
 * What a pull request opens in the browser, and in which ones. A mistake here
 * would let a broken page through without a word.
 */
import { afterEach, expect, test, vi } from "vitest";

let files: string[] = [];
vi.mock("node:child_process", async (original) => ({
  ...(await original<typeof import("node:child_process")>()),
  execFileSync: (_: string, [command]: string[]) => (command === "diff" ? files.join("\n") : ""),
}));

afterEach(() => vi.unstubAllEnvs());

async function plan(...changed: string[]) {
  files = changed;
  vi.stubEnv("E2E_STEPS", "changed");
  vi.resetModules();
  const { risks, visible } = await import("../e2e/changed");
  const { BLOCK_VIEWS, COMPONENT_PAGES, SCREEN_VIEWS, SITE } = await import("../e2e/pages");
  const names = (list: { path: string }[]) => list.map(({ path }) => path);
  return { risks, visible, site: names(SITE), blocks: names(BLOCK_VIEWS), screens: names(SCREEN_VIEWS), components: names(COMPONENT_PAGES) };
}

test("a change nobody can see opens nothing", async () => {
  const { visible, risks } = await plan("docs/TARGETS.md", "tests/site.test.ts", ".github/workflows/ci.yml", ".changes/unreleased/a.md", "README.md");
  expect(visible).toBe(false);
  expect(risks).toEqual([]);
});

test("a file in a folder nobody named is tested", async () => {
  expect((await plan("somewhere/new.ts")).visible).toBe(true);
});

test("a screen opens on every step, and nothing else opens", async () => {
  const { screens, blocks, components, risks } = await plan("components/screens/wave-auth-screen.tsx");
  expect(screens.length).toBeGreaterThan(3);
  expect(screens.every((path) => path.startsWith("/view/wave-auth-screen"))).toBe(true);
  expect([...blocks, ...components, ...risks]).toEqual([]);
});

test("a part under many screens opens each on its first step, and is risky", async () => {
  const { screens, components, risks } = await plan("components/ui/button.tsx");
  expect(screens.length).toBeGreaterThan(20);
  expect(new Set(screens.map((path) => path.split("?")[0])).size).toBe(screens.length);
  expect(components).toContain("/components/button");
  expect(risks).toHaveLength(1);
});

test("tokens and packages reach everything, and are risky", async () => {
  for (const file of ["registry/plain/tokens.css", "app/globals.css", "pnpm-lock.yaml"]) {
    const { site, screens, risks } = await plan(file);
    expect(site).toContain("/pricing");
    expect(screens.length).toBeGreaterThan(40);
    expect(risks).toHaveLength(1);
  }
});

test("signing in, paying and the bar at the top are risky, and a page of the docs is not", async () => {
  for (const file of ["components/site/account/api.ts", "app/(site)/(account)/signin/page.tsx", "lib/pricing.ts"]) expect((await plan(file)).risks).toHaveLength(1);
  expect((await plan("components/site/nav.tsx")).risks).toHaveLength(1);
  const { site, screens, risks } = await plan("app/(docs)/docs/theming/page.tsx");
  expect(site).toEqual(["/docs/theming"]);
  expect([...screens, ...risks]).toEqual([]);
});
