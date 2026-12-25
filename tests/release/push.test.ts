/* What a push releases, and the text of a note and a release. */
import { describe, expect, test } from "vitest";

import { formatRelease, parseNote, parseRelease } from "@/lib/releases";

import { commit, firstOut, git, note, release, write } from "./repo";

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
    firstOut();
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
