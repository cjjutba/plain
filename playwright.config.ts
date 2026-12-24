import { defineConfig, devices } from "@playwright/test";

/*
 * Opens the built site in the engines of Chrome, Safari and Firefox and uses
 * it the way a person would. pnpm build first, then pnpm test:browsers.
 * docs/BROWSER-TESTS.md has the options.
 *
 * There are no retries. A test that passes only sometimes has a bug in it or
 * found one, and a retry would hide which.
 */
const port = Number(process.env.E2E_PORT ?? 3210);

/** Tests a site that is already running somewhere, instead of the build here. */
const url = process.env.E2E_URL;

export default defineConfig({
  testDir: "e2e",
  outputDir: "test-results",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: process.env.CI ? 4 : undefined,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  reporter: process.env.CI ? [["github"], ["list"], ["html", { open: "never" }]] : [["list"]],
  use: {
    baseURL: url ?? `http://localhost:${port}`,
    screenshot: "only-on-failure",
    trace: "off",
  },
  projects: [
    /*
     * The accessibility scan reads the page and not the browser, so Chromium does it
     * for all three. Left out here, not skipped, so the parts CI splits a run into
     * stay the same size.
     */
    /* Chrome lets a page someone looks at copy. Without a window it has to be told. */
    { name: "chromium", use: { ...devices["Desktop Chrome"], permissions: ["clipboard-read", "clipboard-write"], launchOptions: { executablePath: process.env.E2E_CHROMIUM } } },
    { name: "webkit", testIgnore: "accessibility.spec.ts", use: { ...devices["Desktop Safari"], deviceScaleFactor: 1 } },
    { name: "firefox", testIgnore: "accessibility.spec.ts", use: { ...devices["Desktop Firefox"] } },
  ],
  webServer: url
    ? undefined
    : {
        command: `pnpm exec next start -p ${port}`,
        port,
        /* Never the server of another checkout, which would be other code. */
        reuseExistingServer: false,
        timeout: 60_000,
      },
});
