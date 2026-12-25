/* The first release, and the size of the ones after it. */
import { existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, test } from "vitest";

import { parseRelease } from "@/lib/releases";

import { TOKENS, commit, git, item, note, proposed, read, release, root, ship, write } from "./repo";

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

  test("changes that are not committed stop it", () => {
    write("other.txt", "work in progress");
    expect(release(["write", "1.0.0", "A title"]).error).toContain("has changes");
    expect(read("package.json")).toContain("0.0.0");
  });
});
