/*
 * Proposes, writes, checks and publishes a release. docs/RELEASING.md has the
 * routine, and the release skill runs it. It needs Node 24 and git, and no
 * install.
 *
 * node scripts/release.ts plan                       the notes, what changed in public/r and the next version. Writes nothing
 * node scripts/release.ts write <version> "<title>"  writes the release into the working tree
 * node scripts/release.ts check                      the rules for a pull request (release-note.yml)
 * node scripts/release.ts due                        prints the version this push has to release, if any (release.yml)
 * node scripts/release.ts live <version>             waits until the live site serves the version (release.yml)
 * node scripts/release.ts body <version>             the text of the GitHub release (release.yml)
 */
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import {
  NOTES_DIR,
  NOTE_TYPES,
  RELEASES_DIR,
  UNRELEASED,
  compareVersions,
  formatRelease,
  isVersion,
  parseRelease,
  published,
  readNotes,
  readReleases,
  type Items,
  type Note,
  type NoteType,
} from "../lib/releases.ts";
import { SITE_URL } from "../lib/site.ts";

const root = process.cwd();
const env = process.env;
const read = (file: string) => readFileSync(join(root, file), "utf8");
const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 }).trimEnd();
const works = (...args: string[]) => spawnSync("git", args, { cwd: root }).status === 0;
const lines = (text: string) => text.split("\n").filter(Boolean);
const versionAt = (ref: string): string => JSON.parse(git("show", `${ref}:package.json`)).version;
const releaseFile = (version: string) => `${RELEASES_DIR}/${version}.md`;
/* A fork can name its branch anything, so its name counts for nothing. */
const branchName = () => (env.FORK === "true" ? "" : (env.HEAD_REF ?? git("branch", "--show-current")));

/* ---------------------------------------------------------------- */
/* The next version                                                   */
/* ---------------------------------------------------------------- */

const BUMPS = ["patch", "minor", "major"] as const;
type Level = 0 | 1 | 2;
type Reason = { level: Level; text: string };

const NOTE_LEVEL: Record<NoteType, Level> = { breaking: 2, new: 1, improved: 0, fixed: 0, internal: 0 };

function bump(version: string, level: Level) {
  const [major, minor, patch] = version.split(".").map(Number);
  return [`${major}.${minor}.${patch + 1}`, `${major}.${minor + 1}.0`, `${major + 1}.0.0`][level];
}

/* A release that waits on main, or in an open pull request, has its number already. A hotfix made meanwhile takes the one after it. */
const claimed = (version: string) =>
  (branchName().startsWith("hotfix/") && works("rev-parse", "--verify", "--quiet", `refs/remotes/origin/release/${version}`)) ||
  (!existsSync(join(root, releaseFile(version))) && works("cat-file", "-e", `refs/remotes/origin/main:${releaseFile(version)}`));

function next(last: string, level: Level) {
  let version = bump(last, level);
  while (claimed(version)) version = bump(version, level);
  return version;
}

type Item = { files?: { path: string; target?: string; content?: string }[] } & Record<string, unknown>;

/* The parts of an item that reach a project. Its title and description don't. */
const shipped = (item: Item) => JSON.stringify({ ...item, title: undefined, description: undefined });
const paths = (item: Item) => (item.files ?? []).map((f) => f.target ?? f.path);

/* Each token with its values in file order: light, dark and so on. */
function tokensIn(item: Item) {
  const css = (item.files ?? []).map((f) => f.content ?? "").join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
  const tokens = new Map<string, string>();
  for (const [, name, value] of css.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g))
    tokens.set(name, `${tokens.get(name) ?? ""}${value.replace(/\s+/g, " ").trim()};`);
  return tokens;
}

/** What changed in public/r between a tag and HEAD, and the bump each change needs. */
function compareRegistry(tag: string) {
  const items: Items = { added: [], changed: [], removed: [] };
  const reasons: Reason[] = [];
  for (const row of lines(git("diff", "--name-status", "--no-renames", tag, "HEAD", "--", "public/r"))) {
    const [status, path] = row.split("\t");
    const name = path.replace(/^public\/r\//, "").replace(/\.json$/, "");
    if (name === "registry") continue;
    if (status === "A") {
      items.added.push(name);
      reasons.push({ level: 1, text: `the item ${name} was added` });
      continue;
    }
    if (status === "D") {
      items.removed.push(name);
      reasons.push({ level: 2, text: `the item ${name} was removed` });
      continue;
    }
    const was: Item = JSON.parse(git("show", `${tag}:${path}`));
    const now: Item = JSON.parse(git("show", `HEAD:${path}`));
    if (shipped(was) === shipped(now)) continue;
    items.changed.push(name);
    for (const file of paths(was)) if (!paths(now).includes(file)) reasons.push({ level: 2, text: `${name} no longer installs ${file}` });
    if (name !== "tokens") continue;
    const before = tokensIn(was);
    const after = tokensIn(now);
    for (const [token, value] of before) {
      if (!after.has(token)) reasons.push({ level: 2, text: `the token ${token} was removed` });
      else if (after.get(token) !== value) reasons.push({ level: 1, text: `the token ${token} has a new value` });
    }
    for (const token of after.keys()) if (!before.has(token)) reasons.push({ level: 1, text: `the token ${token} was added` });
  }
  return { items, reasons };
}

/* The pull request a note came with, from the squash commit that added it. The first one since the last release: withdrawing a release adds its notes again. */
function numberOf(path: string, last?: string) {
  const added = lines(git("log", "--diff-filter=A", "--format=%s", last ? `v${last}..HEAD` : "HEAD", "--", path));
  const pr = added.at(-1)?.match(/\(#(\d+)\)$/)?.[1];
  return pr ? Number(pr) : undefined;
}

function plan() {
  const tags = lines(git("tag", "--list", "v*"))
    .map((tag) => tag.slice(1))
    .filter(isVersion)
    .sort(compareVersions);
  const last = tags.at(-1);
  if (last && !works("merge-base", "--is-ancestor", `v${last}`, "HEAD"))
    throw new Error(`v${last} is not part of this branch. Merge production back into main first.`);

  /* A release that was merged and then turned down has a file but no tag. The next one takes it over. */
  const pending = readReleases(root).filter((r) => !tags.includes(r.version));
  if (pending.length > 1) throw new Error(`${pending.map((r) => r.version).join(" and ")} have no tag here. Run git fetch origin --tags.`);

  const notes: (Note & { path: string })[] = [
    ...pending.flatMap((r) => r.notes.map((note) => ({ ...note, path: releaseFile(r.version) }))),
    ...readNotes(root).map((note) => ({ ...note, pr: note.pr ?? numberOf(note.path, last) })),
  ];
  const registry = last ? compareRegistry(`v${last}`) : { items: { added: [], changed: [], removed: [] }, reasons: [] };
  const reasons: Reason[] = [...registry.reasons];
  for (const type of Object.keys(NOTE_TYPES) as NoteType[]) {
    const count = notes.filter((n) => n.type === type).length;
    if (count) reasons.push({ level: NOTE_LEVEL[type], text: `${count} ${type} ${count === 1 ? "note" : "notes"}` });
  }
  const level = Math.max(0, ...reasons.map((r) => r.level)) as Level;

  const problems: string[] = [];
  if (!published(notes, !last).length) problems.push("No note tells users about a change, so there is nothing to release.");
  if (registry.reasons.some((r) => r.level === 2) && !notes.some((n) => n.type === "breaking"))
    problems.push("Something was removed, but no breaking note says what to change.");

  return {
    last,
    pending: pending[0],
    notes,
    items: registry.items,
    level,
    reasons: reasons.filter((r) => r.level === level),
    /* The proposed version first, then the larger ones CJ may pick instead. */
    versions: last ? ([0, 1, 2] as const).filter((l) => l >= level).map((l) => next(last, l)) : ["1.0.0"],
    problems,
  };
}

function printPlan() {
  const { last, pending, notes, items, level, reasons, versions, problems } = plan();
  const out = [`Last release: ${last ?? "none"}`, ""];
  if (pending) out.push(`${pending.version} was merged but never released. This release takes over its notes and its file.`, "");
  for (const [type, heading] of Object.entries(NOTE_TYPES)) {
    const group = notes.filter((n) => n.type === type);
    if (!group.length) continue;
    out.push(!published(group, !last).length ? `${heading} (not published)` : heading);
    for (const n of group) out.push(`  - ${n.text}${n.pr ? ` (#${n.pr})` : ""}  [${n.path}]`);
    out.push("");
  }
  if (last) {
    out.push(`Registry items since ${last}`);
    for (const [key, names] of Object.entries(items)) out.push(`  ${key}: ${names.join(", ") || "none"}`);
    out.push("");
  }
  out.push(`Proposed version: ${versions[0]} (${last ? BUMPS[level] : "the first release"})`);
  if (last) for (const { text } of reasons) out.push(`  - ${text}`);
  if (versions.length > 1) out.push(`Also allowed: ${versions.slice(1).join(", ")}`);
  if (problems.length) out.push("", "Fix before releasing:", ...problems.map((p) => `  - ${p}`));
  console.log(out.join("\n"));
}

/* ---------------------------------------------------------------- */
/* Writing it                                                         */
/* ---------------------------------------------------------------- */

function replaceVersion(file: string, pattern: RegExp, version: string) {
  const source = read(file);
  if (!pattern.test(source)) throw new Error(`${file} has no version to change.`);
  writeFileSync(join(root, file), source.replace(pattern, `$1${version}"`));
}

function write(version: string | undefined, title: string | undefined) {
  if (!version || !title) throw new Error('Use: node scripts/release.ts write <version> "<title>"');
  if (git("status", "--porcelain")) throw new Error("The working tree has changes. Commit them first, in a worktree of its own.");
  const { last, pending, notes, items, versions, problems } = plan();
  if (problems.length) throw new Error(problems.join("\n"));
  if (!versions.includes(version)) throw new Error(`${version} can't be the next version. Use ${versions.join(" or ")}.`);

  /* en-CA prints 2026-12-31, on this computer's own calendar. */
  const date = new Date().toLocaleDateString("en-CA");
  const text = formatRelease({ version, date, from: git("rev-parse", "HEAD"), title, intro: pending?.intro, notes: published(notes, !last), items });
  parseRelease(text, version, releaseFile(version));
  if (pending) rmSync(join(root, releaseFile(pending.version)));
  mkdirSync(join(root, RELEASES_DIR), { recursive: true });
  writeFileSync(join(root, releaseFile(version)), text);
  for (const { path } of readNotes(root)) rmSync(join(root, path));
  replaceVersion("package.json", /("version": ")[^"]+"/, version);
  replaceVersion("lib/site.ts", /(KIT_VERSION = ")[^"]+"/, version);
  console.log(`Wrote ${version}:\n\n${git("status", "--short")}\n\n${text}`);
}

/* ---------------------------------------------------------------- */
/* Pull requests                                                      */
/* ---------------------------------------------------------------- */

/* What people get: the site, the registry and the MCP server. */
const SHIPPED = /^(app|components|lib|public|registry)\/|^(registry\.json|next\.config\.ts|proxy\.ts)$/;

/** The rules for a pull request, against the branch it goes into. */
function check() {
  const branch = branchName();
  const into = env.BASE_REF ?? "main";
  const base = git("merge-base", env.BASE_SHA ?? `origin/${into}`, "HEAD");
  const version = versionAt("HEAD");
  const before = versionAt(base);
  const notes = readNotes(root);
  readReleases(root);

  if (branch.startsWith("hotfix/") && into === "main") {
    if (compareVersions(version, before) < 0) throw new Error(`This takes main from ${before} back to ${version}. Keep ${before}.`);
    return `Hotfix going back into main: ${version}, with ${notes.length} notes waiting.`;
  }

  if (/^release\/.+-withdraw$/.test(branch)) return withdraw(branch, into, base);

  if (/^(release|hotfix)\//.test(branch)) {
    const kind = branch.split("/")[0];
    const target = kind === "release" ? "main" : "production";
    if (into !== target) throw new Error(`A ${kind} branch goes into ${target}, not ${into}.`);
    if (branch !== `${kind}/${version}`) throw new Error(`The branch is ${branch} but package.json has ${version}. The two have to match.`);
    if (!existsSync(join(root, releaseFile(version)))) throw new Error(`${releaseFile(version)} is missing. Run node scripts/release.ts write.`);
    if (notes.length) throw new Error(`These notes are not in the release: ${notes.map((n) => n.path).join(", ")}. Write the release again from the latest ${into}.`);
    const { versions, reasons, problems } = plan();
    if (problems.length) throw new Error(problems.join("\n"));
    if (!versions.includes(version))
      throw new Error([`${version} can't be the next version. Use ${versions.join(" or ")}:`, ...reasons.map((r) => `  - ${r.text}`)].join("\n"));
    return `Release ${version} is ready.`;
  }

  /* Until the first release there is no version to keep, only the one that says so. */
  const released = lines(git("ls-tree", "--name-only", base, `${RELEASES_DIR}/`)).length > 0;
  if (version !== before && (released || version !== UNRELEASED)) throw new Error(`The version went from ${before} to ${version}. Only a release/ or hotfix/ branch in this repo may change it.`);
  const added = lines(git("diff", "--name-only", "--diff-filter=A", base, "HEAD", "--", RELEASES_DIR));
  if (added.length) throw new Error(`Only a release may add ${added.join(", ")}.`);

  const changed = lines(git("diff", "--name-only", "--no-renames", base, "HEAD"));
  const ships = changed.find((file) => SHIPPED.test(file));
  if (!ships) return "Nothing here ships, so no note is needed.";
  if (!changed.some((file) => file.startsWith(`${NOTES_DIR}/`)))
    throw new Error(
      `This changes what people get (${ships}) and has no note. Add ${NOTES_DIR}/<name>.md, see .changes/README.md. If nobody would notice the change, its type is internal.`,
    );
  return "The note is there and valid.";
}

/** A release that was merged and never went out can be taken back: the version, the release files and the notes are as they were before it. */
function withdraw(branch: string, into: string, base: string) {
  const version = versionAt(base);
  const file = releaseFile(version);
  if (into !== "main" || branch !== `release/${version}-withdraw` || !works("cat-file", "-e", `${base}:${file}`))
    throw new Error(`There is no release to withdraw here. ${into} has ${version}, and the branch is ${branch}.`);
  const tagged = (v: string) => works("rev-parse", "--verify", "--quiet", `refs/tags/v${v}`);
  if (tagged(version) || works("cat-file", "-e", `refs/remotes/origin/production:${file}`))
    throw new Error(`${version} is out already. Fix it with a new release.`);

  const { from } = parseRelease(git("show", `${base}:${file}`), version, file);
  const older = versionAt(from);
  if (works("cat-file", "-e", `${from}:${releaseFile(older)}`) && !tagged(older))
    throw new Error(`${version} took over ${older}, which never went out either. Taking it back would start ${older} again.`);
  const wrong = [
    ...lines(git("diff", "--name-only", "--no-renames", from, "HEAD", "--", RELEASES_DIR)),
    ...[from, base].flatMap((ref) => lines(git("diff", "--name-only", "--no-renames", "--diff-filter=D", ref, "HEAD", "--", NOTES_DIR))),
    ...(versionAt("HEAD") === older ? [] : ["package.json"]),
  ];
  if (wrong.length) throw new Error(`Withdrawing ${version} has to keep every note and bring back what it changed. Not right yet: ${wrong.join(", ")}. Revert only the commit of the release.`);
  return `${version} is withdrawn. The version is ${older} again, and its notes wait for the next release.`;
}

/* ---------------------------------------------------------------- */
/* Publishing                                                         */
/* ---------------------------------------------------------------- */

/**
 * The version this push has to release. A push counts when it touched the
 * release file of the current version and that version has no tag. A hotfix
 * coming back into main touches it too, but production already has it.
 */
function due() {
  const version = versionAt("HEAD");
  const file = releaseFile(version);
  const before = env.BEFORE ?? "";
  if (!existsSync(join(root, file)) || !works("cat-file", "-e", `${before}^{commit}`)) return;
  if (works("diff", "--quiet", before, "HEAD", "--", file)) return;
  if (works("rev-parse", "--verify", "--quiet", `refs/tags/v${version}`)) return;
  const production = "refs/remotes/origin/production";
  const deployed =
    works("rev-parse", "--verify", "--quiet", production) &&
    git("rev-parse", production) !== git("rev-parse", "HEAD") &&
    works("diff", "--quiet", production, "HEAD", "--", file);
  if (deployed) return;
  const late = readNotes(root)
    .filter((n) => n.type !== "internal")
    .map((n) => n.path);
  if (late.length) throw new Error(`${version} is missing notes that reached main before it: ${late.join(", ")}. Prepare the release again, and it takes them in.`);
  return version;
}

async function live(version: string) {
  const { added, changed } = parseRelease(read(releaseFile(version)), version, releaseFile(version)).items;
  const files = ["registry", "tokens", ...added, ...changed].map((name) => `r/${name}.json`);
  const get = (path: string, init?: RequestInit) => fetch(`${SITE_URL}/${path}`, { ...init, cache: "no-store", signal: AbortSignal.timeout(15_000) });

  const problem = async () => {
    const answer = await get("mcp", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "plain-release", version } },
      }),
    });
    const serving = (await answer.text()).match(/"serverInfo":\{[^}]*"version":"([^"]+)"/)?.[1];
    if (serving !== version) return `/mcp answers ${answer.status} with version ${serving ?? "unknown"}`;
    for (const file of files) {
      const response = await get(file);
      if (!response.ok || (await response.text()) !== read(`public/${file}`)) return `/${file} does not match the release (${response.status})`;
    }
  };

  /* Vercel builds one deployment at a time, so previews can be ahead of this one. */
  const until = Date.now() + Number(env.LIVE_TIMEOUT_SECONDS ?? 1500) * 1000;
  for (;;) {
    const found = await problem().catch((error: Error) => `${SITE_URL} did not answer: ${error.message}`);
    if (!found) return console.log(`${SITE_URL} serves ${version}.`);
    console.log(found);
    if (Date.now() > until)
      throw new Error(
        `${version} is not live, so there is no tag and no GitHub release. Look at the production deployment in Vercel. After an Instant Rollback, new deployments stay off the domain until you undo the rollback there. Then run the failed job again.`,
      );
    await new Promise((resolve) => setTimeout(resolve, 10_000));
  }
}

/* The release file without its header. On GitHub, links to the site need its address. */
const body = (version: string) =>
  read(releaseFile(version))
    .replace(/^---\n[\s\S]*?\n---\n+/, "")
    .replaceAll("](/", `](${SITE_URL}/`)
    .trim();

const [command, ...args] = process.argv.slice(2);
try {
  if (command === "plan") printPlan();
  else if (command === "write") write(args[0], args[1]);
  else if (command === "check") console.log(check());
  else if (command === "due") console.log(due() ?? "");
  else if (command === "live") await live(args[0]);
  else if (command === "body") console.log(body(args[0]));
  else throw new Error("Use: node scripts/release.ts plan | write | check | due | live | body");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(env.GITHUB_ACTIONS ? `::error::${message.replaceAll("\n", "%0A")}` : message);
  process.exitCode = 1;
}
