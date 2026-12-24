/*
 * Which screens a change can reach. On a pull request every screen opens on its
 * first step, and the ones that changed open on all of them.
 *
 * E2E_STEPS=first    only the first step of each screen
 * E2E_STEPS=changed  and every step of a screen whose code differs from main (the default)
 * E2E_STEPS=all      every step of every screen, at both sizes in both modes
 * E2E_BASE           the commit to compare with, origin/main by default
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";

const mode = process.env.E2E_STEPS ?? "changed";
if (!["first", "changed", "all"].includes(mode)) throw new Error(`E2E_STEPS is ${mode}. It can be first, changed or all`);

const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).trim();

/** The files that differ from the base, with the ones not committed yet. */
function changedFiles() {
  const base = git("merge-base", process.env.E2E_BASE ?? "origin/main", "HEAD");
  const lists = [git("diff", "--name-only", base), git("ls-files", "--others", "--exclude-standard")];
  return new Set(lists.join("\n").split("\n").filter(Boolean));
}

const parsed = new Map<string, string[]>();

/** The files of this repo that a file imports. */
function imports(file: string) {
  const known = parsed.get(file);
  if (known) return known;
  const found = [...readFileSync(file, "utf8").matchAll(/(?:from|import)\s*\(?\s*"((?:@\/|\.)[^"]+)"/g)].flatMap(([, path]) => {
    const at = path.startsWith("@/") ? path.slice(2) : normalize(join(dirname(file), path));
    return [at, `${at}.ts`, `${at}.tsx`, `${at}/index.ts`, `${at}/index.tsx`].filter((name) => /\.\w+$/.test(name) && existsSync(name)).slice(0, 1);
  });
  parsed.set(file, found);
  return found;
}

function reach(file: string, seen = new Set<string>()) {
  if (seen.has(file)) return seen;
  seen.add(file);
  if (/\.tsx?$/.test(file)) for (const next of imports(file)) reach(next, seen);
  return seen;
}

/* These are under every screen, and no import says so. */
const UNDER_ALL = /^(registry\/|app\/(globals|fonts)|next\.config|package\.json|pnpm-lock|e2e\/|playwright\.config)/;

/* Around every screen. The lists name them all, in imports or in the samples they print, so following those would say that each touches the others. */
const lists = ["components/docs/block-demos/index.tsx", "components/docs/screen-demos/index.tsx", "lib/blocks.ts", "lib/screens.ts"];
const around = new Set(lists);
for (const file of ["app/layout.tsx", "app/view/layout.tsx", "app/view/[name]/page.tsx"]) reach(file, around);
for (const file of lists) around.delete(file);

const changed = mode === "changed" ? changedFiles() : new Set<string>();
/** The nightly run: every step of every screen, at both sizes in both modes. */
export const everything = mode === "all";
const all = everything || [...changed].some((file) => UNDER_ALL.test(file) || around.has(file));

/** Does the change reach this file, or anything it imports? */
export function touched(file: string) {
  if (all) return true;
  if (!changed.size) return false;
  return [...reach(file)].some((file) => changed.has(file));
}
