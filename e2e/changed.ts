/*
 * What a change can reach. A pull request opens only that, in Chrome. When the
 * change is risky, it opens in the engines of Safari and Firefox too. The night
 * opens everything in all three.
 *
 * E2E_STEPS=changed  what differs from main, with every step of a screen whose own code changed (the default)
 * E2E_STEPS=first    every page, and the first step of each screen
 * E2E_STEPS=all      every step of every screen, at both sizes in both modes
 * E2E_BASE           the commit to compare with, origin/main by default
 */
import { execFileSync } from "node:child_process";
import { existsSync, globSync, readFileSync } from "node:fs";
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

/** These are under every page, and no import says so. */
const UNDER_ALL = /^(registry\/|public\/r\/index|app\/(globals\.css|site\.css|fonts)|next\.config|proxy\.ts|package\.json|pnpm-lock|tsconfig|playwright\.config|e2e\/(changed|open\.spec|accessibility\.spec|pages|test)\.ts)/;

/** No page is made from these. Anything that is not here counts, so a new folder is tested. */
const QUIET = /^(docs|tests|scripts|public\/r|\.claude|\.changes|\.github|\.vscode)\/|^[^/]+\.md$|^(LICENSE|\.gitignore|eslint\.config\.mjs|vitest\.config\.mts|wrangler\.jsonc|vercel\.json)$/;

/** Signing in, the account and buying. */
const DELICATE = /^(app\/\(site\)\/\(account\)\/|components\/site\/account\/|lib\/(accounts|pricing)|e2e\/accounts)/;

/*
 * These name every component, block, screen or icon. Following them would say that each
 * touches the others. One that is added or changed is found by its own files.
 */
const LISTS = /^(components\/docs\/((block-|screen-)?demos\/index|example|examples\/index|icon-drawings)|lib\/(blocks|screens|catalog|icons|library|examples|details\/index))\.tsx?$/;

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

/** A file and all it is made of. A list counts itself, but not what it names. */
function reach(file: string, seen = new Set<string>()) {
  if (seen.has(file)) return seen;
  seen.add(file);
  if (/\.tsx?$/.test(file) && existsSync(file) && !LISTS.test(file)) for (const next of imports(file)) reach(next, seen);
  return seen;
}

const reached = new Map<string, Set<string>>();
function madeOf(file: string) {
  if (!reached.has(file)) reached.set(file, reach(file));
  return reached.get(file)!;
}

/** The files behind an address: its page and the layouts around it. */
export function filesOf(address: string) {
  const parts = address.split("?")[0].split("/").filter(Boolean);
  const fits = (file: string) => {
    const folders = dirname(file).split("/").slice(1).filter((one) => !one.startsWith("("));
    return folders.length === parts.length && folders.every((one, at) => one.startsWith("[") || one === parts[at]);
  };
  const pages = globSync("app/**/page.tsx").filter(fits);
  /* A folder with a real name wins over one that takes any. */
  const page = pages.sort((one, other) => one.split("[").length - other.split("[").length)[0];
  if (!page) throw new Error(`No page.tsx answers ${address}`);
  const files = [page];
  for (let folder = dirname(page); folder !== "."; folder = dirname(folder)) if (existsSync(`${folder}/layout.tsx`)) files.push(`${folder}/layout.tsx`);
  /* The live part of a page comes from a list. */
  const demo = { components: "demos", blocks: "block-demos", screens: "screen-demos", view: "screen-demos", try: "screen-demos" }[parts[0]];
  if (demo && parts[1]) for (const folder of new Set([demo, "block-demos"])) if (existsSync(`components/docs/${folder}/${parts[1]}.tsx`)) files.push(`components/docs/${folder}/${parts[1]}.tsx`);
  if (parts[0] === "components" && existsSync(`components/docs/examples/${parts[1]}.tsx`)) files.push(`components/docs/examples/${parts[1]}.tsx`);
  return files;
}

const changed = mode === "changed" ? changedFiles() : new Set<string>();
/** The nightly run: every step of every screen, at both sizes in both modes. */
export const everything = mode === "all";
const all = mode !== "changed" || [...changed].some((file) => UNDER_ALL.test(file));

/** Does the change reach the demo or the examples of this component? */
export function touchedDemo(name: string) {
  if (all) return mode !== "first";
  const files = [`components/docs/demos/${name}.tsx`, `components/docs/examples/${name}.tsx`].filter((file) => existsSync(file));
  return files.some((file) => [...madeOf(file)].some((one) => changed.has(one)));
}

/** What the pages of the site read from disk or show as a picture, which no import says. */
const pictures = [...changed].some((file) => /^(content|public)\//.test(file) && !file.startsWith("public/r/"));

/** Does the change reach this address, or anything its page is made of? */
export function touched(address: string) {
  if (all || (pictures && !address.startsWith("/view/"))) return true;
  if (!changed.size) return false;
  return filesOf(address).some((file) => [...madeOf(file)].some((one) => changed.has(one)));
}

/** A changed file under this many screens and blocks is a shared one. */
const MANY = 12;

/** What is around every page of the site, such as the bar at the top. The words and lists it shows are in lib/ and content/, and are not a risk. */
const frame = new Set(["app/layout.tsx", "app/(site)/layout.tsx", "app/(docs)/layout.tsx"].flatMap((file) => [...madeOf(file)]).filter((file) => !/^(lib|content)\//.test(file)));

/** The changed files that many screens and blocks are made of. */
const shared = new Set<string>();
if (changed.size) {
  const demos = globSync("components/docs/{block,screen}-demos/*.tsx").filter((file) => !LISTS.test(file));
  for (const file of changed) if (demos.filter((demo) => madeOf(demo).has(file)).length >= MANY) shared.add(file);
}

/** Did the code of this screen itself change, and not only a part that many share? */
export function ownChange(name: string) {
  if (mode !== "changed") return everything;
  return [...madeOf(`components/docs/screen-demos/${name}.tsx`)].some((file) => changed.has(file) && !shared.has(file));
}

/** Can the change be seen in a browser at all? */
export const visible = mode !== "changed" || [...changed].some((file) => !QUIET.test(file));

/** Why the change has to pass in all three browsers before it is merged. Empty when Chrome is enough. */
export const risks = [...changed].flatMap((file) => {
  if (DELICATE.test(file)) return [`${file} is part of signing in or paying`];
  if (shared.has(file)) return [`${file} is under many screens`];
  if (frame.has(file)) return [`${file} is around every page`];
  if (UNDER_ALL.test(file) && !file.startsWith("e2e/")) return [`${file} is under every page`];
  return [];
});
