/*
 * Runs scripts/release.ts the way a release does, in small git repos of its
 * own. Every step starts git or node and waits for it, so the tests are in a few
 * files that Vitest runs at the same time.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterAll, afterEach, beforeAll, beforeEach, vi } from "vitest";

/* Every step starts git or node, which is slow on Windows. */
vi.setConfig({ testTimeout: 60_000, hookTimeout: 60_000 });

const SCRIPT = join(process.cwd(), "scripts/release.ts");
export const TOKENS = ":root { --ink: #000; --line: #eee; } .dark { --ink: #fff; }";

export let root: string;

/* Making a repo takes many steps, so each file makes these once and every test gets a copy: nothing released yet, and the first release out. */
const made = mkdtempSync(join(tmpdir(), "plain-release-made-"));
const NOTHING_OUT = join(made, "nothing-out");
const FIRST_OUT = join(made, "first-out");

export const write = (file: string, text: string) => {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), text);
};
export const read = (file: string) => readFileSync(join(root, file), "utf8");
export const note = (name: string, type: string, text = `${name} changed.`) => write(`.changes/unreleased/${name}.md`, `---\ntype: ${type}\n---\n${text}\n`);
export const item = (name: string, content: string, target = `components/ui/${name}.tsx`, description = "") =>
  write(`public/r/${name}.json`, JSON.stringify({ name, description, files: [{ path: target, content }] }));

export function git(...args: string[]) {
  const { status, stdout, stderr } = spawnSync("git", args, { cwd: root, encoding: "utf8" });
  if (status !== 0) throw new Error(`git ${args.join(" ")}: ${stderr}`);
  return stdout.trim();
}
export const commit = (subject: string) => {
  git("add", "-A");
  git("commit", "-q", "-m", subject);
  return git("rev-parse", "HEAD");
};

/* This test run can be a pull request in GitHub Actions too, so its own values are cleared. */
export function release(args: string[], env: Record<string, string> = {}) {
  const clean = { ...process.env, NODE_COMPILE_CACHE: join(made, "cache"), GITHUB_ACTIONS: "", BASE_SHA: undefined, BASE_REF: undefined, HEAD_REF: undefined, FORK: undefined };
  const { status, stdout, stderr } = spawnSync(process.execPath, ["--no-warnings", SCRIPT, ...args], {
    cwd: root,
    encoding: "utf8",
    env: { ...clean, ...env } as NodeJS.ProcessEnv,
  });
  return { ok: status === 0, out: stdout.trim(), error: stderr.trim() };
}
export const proposed = () => release(["plan"]).out.match(/Proposed version: (\S+)/)?.[1];

/* A release as it goes on GitHub: write, squash merge, tag, production. */
export function ship(version: string) {
  const result = release(["write", version, "A title"]);
  if (!result.ok) throw new Error(result.error);
  commit(`Release ${version} (#99)`);
  git("tag", `v${version}`);
  git("branch", "-f", "production");
}

/** Goes on in a repo that has its first release, the same as after `ship("1.0.0")`. */
export function firstOut() {
  if (!existsSync(FIRST_OUT)) {
    ship("1.0.0");
    cpSync(root, FIRST_OUT, { recursive: true });
    return;
  }
  rmSync(root, { recursive: true, force: true, maxRetries: 5 });
  cpSync(FIRST_OUT, root, { recursive: true });
}

beforeAll(() => {
  root = NOTHING_OUT;
  mkdirSync(root);
  git("init", "-q", "-b", "main");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.com");
  git("config", "commit.gpgsign", "false");
  git("config", "core.autocrlf", "false");
  write("package.json", '{\n  "name": "plain",\n  "version": "0.0.0"\n}\n');
  write("lib/site.ts", 'export const KIT_VERSION = "0.0.0";\n');
  item("registry", "all");
  item("tokens", TOKENS, "~/styles/plain.css");
  item("button", "button 1");
  item("badge", "badge 1");
  note("first", "new");
  commit("Start (#1)");
});
afterAll(() => rmSync(made, { recursive: true, force: true, maxRetries: 5 }));

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "plain-release-"));
  cpSync(NOTHING_OUT, root, { recursive: true });
});
afterEach(() => rmSync(root, { recursive: true, force: true, maxRetries: 5 }));
