/* The rules for a pull request. */
import { rmSync } from "node:fs";
import { join } from "node:path";

import { beforeEach, describe, expect, test } from "vitest";

import { commit, firstOut, git, item, note, read, release, root, write } from "./repo";

describe("a pull request", () => {
  const check = (branch: string, env: Record<string, string> = {}) => release(["check"], { BASE_SHA: "base", HEAD_REF: branch, ...env });
  beforeEach(() => {
    firstOut();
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
