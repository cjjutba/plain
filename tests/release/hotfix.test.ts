/* A hotfix, next to a release that waits. */
import { readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, test } from "vitest";

import { commit, firstOut, git, note, proposed, read, release, root, ship } from "./repo";

describe("the next version", () => {
  test("a hotfix is a patch, and has to be back on main before the next release", () => {
    firstOut();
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
    firstOut();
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
    firstOut();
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
});
