/*
 * Decides which browsers a pull request is tested in, and in how many parts, for
 * .github/workflows/browsers.yml. e2e/changed.ts says what a change reaches.
 *
 * Prints browsers=[...] and parts=[...], the way GitHub reads the answer of a step.
 * Without a browser there is nothing to test, and nothing to build.
 */
import { spawnSync } from "node:child_process";

import { everything, risks, visible } from "../e2e/changed";

/** About two minutes of tests on GitHub's machine. */
const TESTS_IN_A_PART = 180;
const MOST_PARTS = 6;

const browsers = !visible ? [] : everything || risks.length ? ["chromium", "webkit", "firefox"] : ["chromium"];

let tests = 0;
if (browsers.length) {
  const { stdout } = spawnSync("pnpm", ["exec", "playwright", "test", "--project=chromium", "--list"], { encoding: "utf8", maxBuffer: 1 << 26 });
  tests = Number(stdout.match(/^Total: (\d+) tests? in/m)?.[1]);
  if (!tests) throw new Error(`Playwright listed no tests:\n${stdout.slice(-2000)}`);
}
const count = Math.min(MOST_PARTS, Math.ceil(tests / TESTS_IN_A_PART));
const parts = Array.from({ length: count }, (_, at) => `${at + 1}/${count}`);

console.error(!visible ? "Nothing in this change can be seen in a browser" : `${tests} tests in ${browsers.join(", ")}`);
for (const risk of risks) console.error(`Risky: ${risk}`);
console.log(`browsers=${JSON.stringify(browsers)}`);
console.log(`parts=${JSON.stringify(parts)}`);
