/*
 * Runs scripts/release.ts the way a release does, in small git repos of its
 * own: the first release, each kind of bump, a hotfix, and the checks.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { formatRelease, parseNote, parseRelease } from "@/lib/releases";

/* Every step starts git or node, which is slow on Windows. */
vi.setConfig({ testTimeout: 60_000, hookTimeout: 60_000 });

const SCRIPT = join(process.cwd(), "scripts/release.ts");
const TOKENS = ":root { --ink: #000; --line: #eee; } .dark { --ink: #fff; }";

let root: string;

const write = (file: string, text: string) => {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), text);
};
const read = (file: string) => readFileSync(join(root, file), "utf8");
const note = (name: string, type: string, text = `${name} changed.`) => write(`.changes/unreleased/${name}.md`, `---\ntype: ${type}\n---\n${text}\n`);
const item = (name: string, content: string, target = `components/ui/${name}.tsx`, description = "") =>
  write(`public/r/${name}.json`, JSON.stringify({ name, description, files: [{ path: target, content }] }));

function git(...args: string[]) {
  const { status, stdout, stderr } = spawnSync("git", args, { cwd: root, encoding: "utf8" });
  if (status !== 0) throw new Error(`git ${args.join(" ")}: ${stderr}`);
  return stdout.trim();
}
const commit = (subject: string) => {
  git("add", "-A");
  git("commit", "-q", "-m", subject);
  return git("rev-parse", "HEAD");
};

/* This test run can be a pull request in GitHub Actions too, so its own values are cleared. */
function release(args: string[], env: Record<string, string> = {}) {
  const clean = { ...process.env, GITHUB_ACTIONS: "", BASE_SHA: undefined, BASE_REF: undefined, HEAD_REF: undefined, FORK: undefined };
  const { status, stdout, stderr } = spawnSync(process.execPath, ["--no-warnings", SCRIPT, ...args], {
    cwd: root,
    encoding: "utf8",
    env: { ...clean, ...env } as NodeJS.ProcessEnv,
  });
  return { ok: status === 0, out: stdout.trim(), error: stderr.trim() };
}
const proposed = () => release(["plan"]).out.match(/Proposed version: (\S+)/)?.[1];

/* A release as it goes on GitHub: write, squash merge, tag, production. */
function ship(version: string) {
  const result = release(["write", version, "A title"]);
  if (!result.ok) throw new Error(result.error);
  commit(`Release ${version} (#99)`);
  git("tag", `v${version}`);
  git("branch", "-f", "production");
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "plain-release-"));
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
afterEach(() => rmSync(root, { recursive: true, force: true, maxRetries: 5 }));

describe("the next version", () => {
  test("the first release is 1.0.0", () => {
    const plan = release(["plan"]);
    expect(plan.out).toContain("Last release: none");
    expect(plan.out).toContain("first changed. (#1)");
    expect(proposed()).toBe("1.0.0");
    expect(release(["write", "0.8.0", "No"]).error).toContain("Use 1.0.0");
    expect(git("status", "--porcelain")).toBe("");

    ship("1.0.0");
    expect(JSON.parse(read("package.json")).version).toBe("1.0.0");
    expect(read("lib/site.ts")).toBe('export const KIT_VERSION = "1.0.0";\n');
    expect(read("content/releases/1.0.0.md")).toMatch(/^---\ndate: \d{4}-\d\d-\d\d\nfrom: [0-9a-f]{40}\ntitle: A title\n---\n\n## New\n\n- first changed\. \(#1\)\n$/);
    expect(existsSync(join(root, ".changes/unreleased/first.md"))).toBe(false);
  });

  test("the first release lists only what is new", () => {
    note("gone", "breaking");
    note("better", "improved");
    note("inside", "internal");
    commit("More (#2)");
    expect(release(["plan"]).out).toContain("Breaking (not published)");
    expect(proposed()).toBe("1.0.0");
    ship("1.0.0");
    expect(read("content/releases/1.0.0.md").match(/^(## .*|- .*)$/gm)).toEqual(["## New", "- first changed. (#1)"]);
    expect(existsSync(join(root, ".changes/unreleased/gone.md"))).toBe(false);
  });

  test("the notes decide it", () => {
    ship("1.0.0");
    expect(release(["plan"]).out).toContain("nothing to release");
    note("inside", "internal");
    commit("Inside (#2)");
    expect(release(["write", "1.0.1", "Nothing"]).error).toContain("nothing to release");
    note("a", "fixed");
    commit("A (#3)");
    expect(proposed()).toBe("1.0.1");
    note("b", "new");
    commit("B (#4)");
    expect(proposed()).toBe("1.1.0");
    note("c", "breaking");
    commit("C (#5)");
    expect(proposed()).toBe("2.0.0");
    expect(release(["write", "1.1.0", "Too small"]).error).toContain("Use 2.0.0");
    expect(release(["plan"]).out).toContain("- 1 breaking note");
    ship("2.0.0");
    expect(read("content/releases/2.0.0.md").match(/^(## .*|- .*)$/gm)).toEqual([
      "## Breaking",
      "- c changed. (#5)",
      "## New",
      "- b changed. (#4)",
      "## Fixed",
      "- a changed. (#3)",
    ]);
  });

  test("the registry can ask for more than the notes", () => {
    ship("1.0.0");
    note("a", "fixed");
    item("button", "button 2");
    item("badge", "badge 1", undefined, "Only the description changed");
    commit("Fix (#2)");
    expect(proposed()).toBe("1.0.1");
    expect(release(["plan"]).out).toContain("changed: button\n");

    item("rating", "rating 1");
    commit("Add (#3)");
    expect(proposed()).toBe("1.1.0");

    rmSync(join(root, "public/r/badge.json"));
    commit("Remove (#4)");
    expect(proposed()).toBe("2.0.0");
    expect(release(["write", "2.0.0", "No note"]).error).toContain("no breaking note");
    note("b", "breaking", "Badge is gone. Use rating.");
    commit("Say so (#5)");
    ship("2.0.0");
    expect(read("content/releases/2.0.0.md")).toContain("## Registry items\n\n- Added: `rating`\n- Changed: `button`\n- Removed: `badge`\n");
  });

  test("many breaking notes come out as one list", () => {
    ship("1.0.0");
    const names = Array.from({ length: 12 }, (_, n) => `rename-${String.fromCharCode(97 + n)}`);
    for (const name of names) note(name, "breaking", `\`${name}\` has a new name.\nUse \`new-${name}\`.`);
    commit("Rename (#2)");
    expect(release(["plan"]).out).toContain("- 12 breaking notes");
    ship("2.0.0");
    const { notes } = parseRelease(read("content/releases/2.0.0.md"), "2.0.0", "2.0.0.md");
    expect(notes).toEqual(names.map((name) => ({ type: "breaking", text: `\`${name}\` has a new name. Use \`new-${name}\`.`, pr: 2 })));
  });

  test("a moved file is a major", () => {
    ship("1.0.0");
    note("a", "improved");
    item("button", "button 1", "components/button.tsx");
    commit("Move (#2)");
    expect(proposed()).toBe("2.0.0");
  });

  test.each([
    ["a new value", TOKENS.replace("#fff", "#fafafa"), "1.1.0", "the token --ink has a new value"],
    ["an added token", TOKENS.replace("--line", "--fill: #f2f2f2; --line"), "1.1.0", "the token --fill was added"],
    ["a removed token", TOKENS.replace("--line: #eee;", ""), "2.0.0", "the token --line was removed"],
    ["a comment", `/* --old: 1px; */ ${TOKENS}`, "1.0.1", "1 improved note"],
  ])("tokens: %s", (_name, css, version, reason) => {
    ship("1.0.0");
    note("a", "improved");
    item("tokens", css, "~/styles/plain.css");
    commit("Tokens (#2)");
    expect(proposed()).toBe(version);
    expect(release(["plan"]).out).toContain(reason);
  });

  test("a release that was turned down is taken over", () => {
    ship("1.0.0");
    note("a", "new");
    commit("A (#2)");
    expect(release(["write", "1.1.0", "First try"]).ok).toBe(true);
    commit("Release 1.1.0 (#3)");
    note("b", "fixed");
    commit("B (#4)");
    expect(release(["plan"]).out).toContain("1.1.0 was merged but never released");
    expect(proposed()).toBe("1.1.0");
    ship("1.1.0");
    expect(readdirSync(join(root, "content/releases"))).toEqual(["1.0.0.md", "1.1.0.md"]);
    expect(read("content/releases/1.1.0.md")).toContain("- a changed. (#2)\n\n## Fixed\n\n- b changed. (#4)");
  });

  test("a hotfix is a patch, and has to be back on main before the next release", () => {
    ship("1.0.0");
    note("feature", "new");
    commit("Feature (#2)");

    git("switch", "-q", "-c", "hotfix/1.0.1", "production");
    note("urgent", "fixed");
    commit("Fix it");
    expect(proposed()).toBe("1.0.1");
    ship("1.0.1");
    expect(read("content/releases/1.0.1.md")).not.toContain("feature");

    git("switch", "-q", "main");
    expect(release(["plan"]).error).toContain("Merge production back into main first");
    git("merge", "-q", "--no-edit", "production");
    expect(proposed()).toBe("1.1.0");
    expect(release(["plan"]).out).not.toContain("urgent");
  });

  test("a hotfix leaves the number of a release that waits on main, and its notes", () => {
    ship("1.0.0");
    note("waiting", "fixed");
    commit("Waiting (#2)");
    release(["write", "1.0.1", "Waits for approval"]);
    git("update-ref", "refs/remotes/origin/main", commit("Release 1.0.1 (#3)"));

    git("switch", "-q", "-c", "hotfix/1.0.2", "production");
    note("urgent", "fixed");
    commit("Fix it");
    expect(proposed()).toBe("1.0.2");
    release(["write", "1.0.2", "A title"]);
    commit("Release 1.0.2 (#4)");
    expect(release(["check"], { BASE_SHA: "v1.0.0", BASE_REF: "production", HEAD_REF: "hotfix/1.0.2" }).out).toBe("Release 1.0.2 is ready.");
    git("tag", "v1.0.2");
    git("branch", "-f", "production");

    git("switch", "-q", "main");
    git("merge", "-q", "--no-edit", "-X", "theirs", "production");
    const plan = release(["plan"]).out;
    expect(plan).toContain("1.0.1 was merged but never released");
    expect(plan).toContain("waiting changed. (#2)");
    expect(plan).not.toContain("urgent");
    expect(proposed()).toBe("1.0.3");
    ship("1.0.3");
    expect(readdirSync(join(root, "content/releases"))).toEqual(["1.0.0.md", "1.0.2.md", "1.0.3.md"]);
  });

  test("a hotfix leaves the number of a release that is still a pull request", () => {
    ship("1.0.0");
    note("waiting", "fixed");
    commit("Waiting (#2)");
    git("switch", "-q", "-c", "release/1.0.1");
    release(["write", "1.0.1", "Still open"]);
    const open = commit("Release 1.0.1");

    git("switch", "-q", "-c", "hotfix/1.0.1", "production");
    note("urgent", "fixed");
    commit("Fix it");
    expect(proposed()).toBe("1.0.1");
    release(["write", "1.0.1", "A title"]);
    commit("Release 1.0.1");
    const check = (version: string) => release(["check"], { BASE_SHA: "v1.0.0", BASE_REF: "production", HEAD_REF: `hotfix/${version}` });
    expect(check("1.0.1").ok).toBe(true);
    git("update-ref", "refs/remotes/origin/release/1.0.1", open);
    expect(check("1.0.1").error).toContain("Use 1.0.2");

    git("switch", "-q", "-C", "hotfix/1.0.2", "HEAD~1");
    expect(proposed()).toBe("1.0.2");
    expect(release(["write", "1.0.1", "A title"]).error).toContain("Use 1.0.2");
    release(["write", "1.0.2", "A title"]);
    commit("Release 1.0.2");
    expect(check("1.0.2").out).toBe("Release 1.0.2 is ready.");

    git("switch", "-q", "main");
    expect(proposed(), "the release itself, prepared again").toBe("1.0.1");
  });

  test("changes that are not committed stop it", () => {
    write("other.txt", "work in progress");
    expect(release(["write", "1.0.0", "A title"]).error).toContain("has changes");
    expect(read("package.json")).toContain("0.0.0");
  });
});

describe("a pull request", () => {
  const check = (branch: string, env: Record<string, string> = {}) => release(["check"], { BASE_SHA: "base", HEAD_REF: branch, ...env });
  beforeEach(() => {
    ship("1.0.0");
    git("branch", "base");
  });

  test("needs a note when it changes what people get", () => {
    write("docs/a.md", "text");
    commit("Docs");
    expect(check("docs").ok).toBe(true);
    write("app/page.tsx", "page");
    commit("Page");
    expect(check("page").error).toContain("app/page.tsx");
    note("a", "internal");
    commit("Note");
    expect(check("page").ok).toBe(true);
    note("b", "feature");
    commit("Bad note");
    expect(check("page").error).toContain("type has to be");
  });

  test("only a release or a hotfix changes the version", () => {
    note("a", "fixed");
    commit("A (#2)");
    git("branch", "-f", "base");
    release(["write", "1.0.1", "A title"]);
    commit("Release 1.0.1");
    expect(check("release/1.0.1")).toMatchObject({ ok: true, out: "Release 1.0.1 is ready." });
    expect(check("hotfix/1.0.1", { BASE_REF: "production" }).ok).toBe(true);
    expect(check("hotfix/1.0.1-back").ok).toBe(true);
    expect(check("my-branch").error).toContain("from 1.0.0 to 1.0.1");
    expect(check("release/1.0.1", { FORK: "true" }).error).toContain("from 1.0.0 to 1.0.1");
    expect(check("release/1.1.0").error).toContain("have to match");
    expect(check("release/1.0.1", { BASE_REF: "production" }).error).toContain("goes into main");
    note("late", "fixed");
    commit("Late");
    expect(check("release/1.0.1").error).toContain("late.md");
  });

  test("before the first release the version can only say that there is none", () => {
    git("switch", "-q", "--orphan", "early");
    const at = (version: string) => {
      write("package.json", JSON.stringify({ version }));
      return commit(version);
    };
    git("branch", "-f", "base", at("0.3.0"));
    at("0.0.0");
    expect(check("reset").ok).toBe(true);
    at("0.4.0");
    expect(check("reset").error).toContain("from 0.3.0 to 0.4.0");
  });

  test("a release that never went out can be withdrawn, and its notes keep their numbers", () => {
    note("a", "fixed");
    commit("A (#2)");
    release(["write", "1.0.1", "A title"]);
    const before = commit("Release 1.0.1 (#3)");
    note("later", "new");
    git("branch", "-f", "base", commit("Later (#4)"));

    git("revert", "--no-edit", before);
    expect(check("take-it-back").error).toContain("from 1.0.1 to 1.0.0");
    expect(check("release/1.0.1-withdraw", { FORK: "true" }).error).toContain("from 1.0.1 to 1.0.0");
    expect(check("release/1.0.2-withdraw").error).toContain("no release to withdraw");
    expect(check("release/1.0.1-withdraw")).toMatchObject({ ok: true, out: expect.stringContaining("The version is 1.0.0 again") });
    const plan = release(["plan"]).out;
    expect(plan).toContain("a changed. (#2)");
    expect(plan).toContain("later changed. (#4)");
    expect(release(["due"], { BEFORE: "base" })).toMatchObject({ ok: true, out: "" });

    git("tag", "v1.0.1", before);
    expect(check("release/1.0.1-withdraw").error).toContain("is out already");
    git("tag", "-d", "v1.0.1");
    git("update-ref", "refs/remotes/origin/production", before);
    expect(check("release/1.0.1-withdraw").error).toContain("is out already");
    git("update-ref", "-d", "refs/remotes/origin/production");

    for (const lost of ["a", "later"]) {
      rmSync(join(root, `.changes/unreleased/${lost}.md`));
      commit("Lose a note");
      expect(check("release/1.0.1-withdraw").error).toContain(`${lost}.md`);
      git("reset", "-q", "--hard", "HEAD~1");
    }
  });

  test("a release can't be smaller than its changes", () => {
    note("a", "fixed");
    item("rating", "rating 1");
    commit("A (#2)");
    git("branch", "-f", "base");
    release(["write", "1.1.0", "A title"]);
    write("content/releases/1.0.1.md", read("content/releases/1.1.0.md"));
    rmSync(join(root, "content/releases/1.1.0.md"));
    write("package.json", read("package.json").replace("1.1.0", "1.0.1"));
    commit("Release 1.0.1");
    expect(check("release/1.0.1").error).toContain("the item rating was added");
  });
});

describe("a push", () => {
  const due = (before: string) => release(["due"], { BEFORE: before });
  /* What a fetch brings in: where production is on GitHub. */
  const production = (ref: string) => git("update-ref", "refs/remotes/origin/production", ref);

  test("releases a version once, and nothing else", () => {
    const start = git("rev-parse", "HEAD");
    write("app/page.tsx", "page");
    const ordinary = commit("Page (#2)");
    production(start);
    expect(due(start)).toMatchObject({ ok: true, out: "" });

    release(["write", "1.0.0", "A title"]);
    const released = commit("Release 1.0.0 (#3)");
    expect(due(ordinary).out).toBe("1.0.0");
    expect(due("0".repeat(40)).out).toBe("");
    production(released);
    expect(due(ordinary).out, "a second run after production moved").toBe("1.0.0");

    write("app/page.tsx", "page 2");
    commit("Page (#4)");
    expect(due(released).out, "a merge while the release waits").toBe("");

    git("checkout", "-q", released);
    git("tag", "v1.0.0");
    expect(due(ordinary).out, "after the tag").toBe("");
  });

  test("a hotfix is released from production, not again from main", () => {
    ship("1.0.0");
    note("feature", "new");
    const main = commit("Feature (#4)");
    git("switch", "-q", "production");
    const before = git("rev-parse", "HEAD");
    note("urgent", "fixed");
    commit("Fix it");
    release(["write", "1.0.1", "A title"]);
    const fixed = commit("Release 1.0.1 (#5)");
    production(fixed);
    expect(due(before).out).toBe("1.0.1");

    git("switch", "-q", "main");
    git("merge", "-q", "--no-edit", "production");
    expect(due(main)).toMatchObject({ ok: true, out: "" });
  });

  test("stops when a note arrived late", () => {
    const start = git("rev-parse", "HEAD");
    release(["write", "1.0.0", "A title"]);
    note("late", "fixed");
    commit("Release 1.0.0 (#3)");
    expect(due(start).error).toContain("late.md");
  });

  test("a release written again goes out, even when its text is the same", () => {
    const start = git("rev-parse", "HEAD");
    release(["write", "1.0.0", "A title"]);
    const first = commit("Release 1.0.0 (#3)");
    expect(due(start).out).toBe("1.0.0");
    const text = release(["body", "1.0.0"]).out;

    note("inside", "internal");
    const fixed = commit("Fix the build (#4)");
    expect(due(first).out).toBe("");
    expect(release(["write", "1.0.0", "A title"]).ok).toBe(true);
    commit("Release 1.0.0 (#5)");
    expect(release(["body", "1.0.0"]).out).toBe(text);
    expect(due(fixed).out).toBe("1.0.0");
    production(first);
    expect(due(fixed).out, "after the first one went live and failed its check").toBe("1.0.0");
  });

  test("an internal note that arrived late does not stop it", () => {
    const start = git("rev-parse", "HEAD");
    release(["write", "1.0.0", "A title"]);
    note("inside", "internal");
    commit("Release 1.0.0 (#3)");
    expect(due(start).out).toBe("1.0.0");
  });
});

describe("the files", () => {
  test("a note is checked", () => {
    const parse = (head: string, body = "Works.") => parseNote(`---\n${head}\n---\n${body}\n`, "a.md");
    expect(parse("type: fixed\npr: 8", "Two\nlines.")).toEqual({ type: "fixed", pr: 8, text: "Two lines." });
    expect(parseNote("---\r\ntype: new\r\n---\r\n\r\nWorks.\r\n", "a.md").type).toBe("new");
    expect(() => parse("type: feature")).toThrow("type has to be");
    expect(() => parse("type: fixed\narea: site")).toThrow('"area" is not a field');
    expect(() => parse("type: fixed", "No period")).toThrow("period");
    expect(() => parse("type: fixed", "A dash \u2014 here.")).toThrow("dashes");
    expect(() => parse("type: fixed", "[Here](docs).")).toThrow("has to start with /");
    expect(() => parseNote("Works.", "a.md")).toThrow("---");
  });

  test("a release reads back as it was written", () => {
    const written = {
      version: "1.2.0",
      date: "2026-12-31",
      from: "e53c9f1ab65ae45fff0cc262f7d35d23379fe873",
      title: "A title",
      intro: "One sentence.",
      notes: [
        { type: "breaking" as const, text: "`a` is gone.", pr: 7 },
        { type: "fixed" as const, text: "[B](/docs) works." },
      ],
      items: { added: ["c"], changed: ["d", "e"], removed: [] },
    };
    const text = formatRelease(written);
    expect(parseRelease(text, "1.2.0", "1.2.0.md")).toEqual(written);
    expect(() => parseRelease(text, "next", "next.md")).toThrow("has to be a version");
    expect(() => parseRelease(text.replace("## Fixed", "## Bugs"), "1.2.0", "1.2.0.md")).toThrow('"Bugs" is not a section');
  });
});
