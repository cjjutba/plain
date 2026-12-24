import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { DiffView, diffStats, diffTexts, parsePatch, splitPatch } from "@/components/ui/diff-view";

const before = Array.from({ length: 60 }, (_, i) => `line ${i + 1}`).join("\n") + "\n";
const after = before.replace("line 30\n", "line thirty\nline more\n");

const PATCH = `diff --git a/src/a.ts b/src/a.ts
index 1..2 100644
--- a/src/a.ts
+++ b/src/a.ts
@@ -1,3 +1,4 @@ function a() {
 one
-two
+two!
+--- not a header
 three
\\ No newline at end of file
diff --git a/old name.md b/new name.md
similarity index 100%
rename from old name.md
rename to new name.md
diff --git a/logo.png b/logo.png
new file mode 100644
Binary files /dev/null and b/logo.png differ
`;

describe("reading a patch", () => {
  it("cuts a patch into files and counts the lines of each", () => {
    const files = splitPatch(PATCH).map(parsePatch);
    expect(files.map((file) => [file.status, file.newPath, file.additions, file.deletions, file.binary])).toEqual([
      ["modified", "src/a.ts", 2, 1, false],
      ["renamed", "new name.md", 0, 0, false],
      ["added", "logo.png", 0, 0, true],
    ]);
    const [hunk] = files[0]!.hunks;
    expect(hunk!.section).toBe("function a() {");
    expect(hunk!.lines.map((line) => [line.type, line.oldNumber, line.newNumber])).toEqual([
      ["context", 1, 1],
      ["del", 2, undefined],
      ["add", undefined, 2],
      ["add", undefined, 3],
      ["context", 3, 4],
    ]);
    expect(hunk!.lines[4]!.noNewline).toBe(true);
  });

  /* Puts the new text together again from the old one and the diff. */
  function apply(oldText: string, newText: string) {
    const file = diffTexts(oldText, newText, { context: 2 });
    const old = oldText ? oldText.replace(/\n$/, "").split("\n") : [];
    const out: string[] = [];
    let at = 0;
    for (const hunk of file.hunks) {
      const start = hunk.oldLines ? hunk.oldStart - 1 : hunk.oldStart;
      out.push(...old.slice(at, start));
      at = start;
      for (const line of hunk.lines) {
        if (line.type !== "add") expect(old[at++]).toBe(line.text);
        if (line.type !== "del") out.push(line.text);
      }
    }
    return out.concat(old.slice(at)).join("\n");
  }

  it("leaves out what a commit has above its first file", () => {
    const mail = `From 1234 Mon Sep 17\nSubject: [PATCH] Two\n---\n src/a.ts | 2 +-\n\n${PATCH}`;
    expect(splitPatch(mail)).toEqual(splitPatch(PATCH));
    expect(splitPatch("Index: a.ts\n=====\n--- a.ts\n+++ a.ts\n@@ -1 +1 @@\n-a\n+b\n")).toHaveLength(1);
    expect(splitPatch("@@ -1 +1 @@\n-a\n+b\n")).toHaveLength(1);
  });

  it("shows a last line that lost its newline, and says so when only line endings changed", () => {
    const file = diffTexts("a\nb\n", "a\nb");
    expect(file.hunks[0]!.lines.map((line) => [line.type, line.text, !!line.noNewline])).toEqual([
      ["context", "a", false],
      ["del", "b", false],
      ["add", "b", true],
    ]);
    expect(diffTexts("a\nb", "a\nc").hunks[0]!.lines.map((line) => !!line.noNewline)).toEqual([false, true, true]);
    expect(diffTexts("a", "a").hunks).toEqual([]);
    render(<DiffView name="a.txt" oldText={"a\r\nb\r\n"} newText={"a\nb\n"} />);
    expect(screen.getByText("Only the line endings changed.")).toBeTruthy();
  });

  it("makes a diff that turns the old text into the new one", () => {
    let seed = 7;
    const next = (max: number) => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % max;
    for (let run = 0; run < 200; run++) {
      const old = Array.from({ length: next(12) }, () => "abcd"[next(4)]!);
      const fresh = old.filter(() => next(4)).flatMap((line) => (next(4) ? [line] : [line, "abcde"[next(5)]!]));
      expect(apply(old.join("\n"), fresh.join("\n"))).toBe(fresh.join("\n"));
    }
  });

  it("stays quick on two long and unlike files", () => {
    const text = (word: string) => Array.from({ length: 10_000 }, (_, i) => (i % 5 ? `${word} ${i}` : `same ${i}`)).join("\n");
    const start = performance.now();
    expect(diffStats({ oldText: text("old"), newText: text("new") })).toEqual({ additions: 8000, deletions: 8000 });
    expect(performance.now() - start).toBeLessThan(4000);
  });
});

describe("DiffView", () => {
  const grid = () => screen.getByRole("grid");

  it("shows the change with its numbers, and says added and removed in words", () => {
    render(<DiffView name="a.txt" oldText={before} newText={after} />);
    expect(screen.getAllByRole("row").map((row) => row.textContent)).toEqual(expect.arrayContaining(["30-Removed line 30", "30+Added line thirty", "31+Added line more"]));
    expect(screen.queryByText("line 2")).toBeNull();
    expect(screen.getByText("2 additions, 1 deletion")).toBeTruthy();
  });

  it("opens folded lines a step at a time, then all of them", async () => {
    render(<DiffView name="a.txt" oldText={before} newText={after} expandStep={5} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Show lines above" })[0]!);
    expect(screen.getByText("line 22")).toBeTruthy();
    expect(screen.queryByText("line 21")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Show 21 unchanged lines/ }));
    expect(screen.getByText("line 1")).toBeTruthy();
  });

  it("picks a range with the keyboard and comments on it", async () => {
    const onComment = vi.fn();
    render(<DiffView name="a.txt" oldText={"a\nb\nc\n"} newText={"a\nB\nc\n"} onComment={onComment} />);
    grid().focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(onComment).toHaveBeenCalledOnce();
    expect(onComment.mock.calls[0]![0]).toMatchObject({ start: 2, end: 2 });
  });

  it("gives a comment every line of a range, also the folded ones", () => {
    const onComment = vi.fn();
    const old = Array.from({ length: 40 }, (_, i) => `line ${i + 1}`);
    const next = old.map((line, i) => (i === 4 || i === 34 ? `${line} new` : line));
    const text = (lines: string[]) => lines.join("\n") + "\n";
    const pick = () => {
      const at = (line: number) => [...document.querySelectorAll("[data-gutter=new]")].find((el) => el.textContent?.trim() === String(line))!;
      fireEvent.pointerDown(at(5), { button: 0, pointerType: "mouse" });
      fireEvent.pointerUp(window);
      fireEvent.pointerDown(at(35), { button: 0, pointerType: "mouse", shiftKey: true });
      fireEvent.pointerUp(window);
      return onComment.mock.lastCall![0];
    };
    const { unmount } = render(<DiffView name="a.txt" oldText={text(old)} newText={text(next)} onComment={onComment} />);
    expect(pick()).toEqual({ side: "new", start: 5, end: 35, lines: next.slice(4, 35) });
    unmount();
    /* The patch alone does not hold lines 9 to 31, so the range starts after them. */
    const hunk = (from: number) => `@@ -${from},7 +${from},7 @@\n` + old.slice(from - 1, from + 6).map((line, i) => (i === 3 ? `-${line}\n+${line} new` : ` ${line}`)).join("\n");
    render(<DiffView name="a.txt" patch={`--- a/a.txt\n+++ b/a.txt\n${hunk(2)}\n${hunk(32)}\n`} onComment={onComment} />);
    expect(pick()).toEqual({ side: "new", start: 32, end: 35, lines: next.slice(31, 35) });
  });

  it("draws a comment under its line, and on the file for line 0", () => {
    render(
      <DiffView
        name="a.txt"
        oldText={"a\nb\n"}
        newText={"a\nB\n"}
        annotations={[
          { id: "1", side: "new", line: 2, content: <p>About the line</p> },
          { id: "2", side: "new", line: 0, content: <p>About the file</p> },
        ]}
      />
    );
    const words = grid().textContent!;
    expect(words.indexOf("About the file")).toBeLessThan(words.indexOf("Removed"));
    expect(words.indexOf("About the line")).toBeGreaterThan(words.lastIndexOf("Added"));
  });

  it("marks matches and says how many lines have one", async () => {
    const onMatchesChange = vi.fn();
    render(<DiffView name="a.txt" oldText={before} newText={after} query="THIRTY" match={0} onMatchesChange={onMatchesChange} />);
    await waitFor(() => expect(onMatchesChange).toHaveBeenLastCalledWith(1));
    expect(document.querySelector("[data-match]")?.textContent).toBe("thirty");
  });

  it("holds a large diff back until asked, and has a note for the rest", () => {
    const { rerender } = render(<DiffView name="a.txt" oldText="" newText={before} maxLines={10} />);
    expect(screen.queryByRole("grid")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show diff" }));
    expect(screen.getByRole("grid")).toBeTruthy();
    rerender(<DiffView key="b" name="a.png" binary />);
    expect(screen.getByText("Binary file, not shown.")).toBeTruthy();
    rerender(<DiffView key="c" name="a.txt" oldText="a" newText="a" />);
    expect(screen.getByText("No changes.")).toBeTruthy();
  });

  it("runs the caller's handlers first and stops when they prevent the event", async () => {
    const seen: string[] = [];
    const { container } = render(<DiffView name="a.txt" oldText={before} newText={after} onClick={(event) => (seen.push("click"), event.preventDefault())} onKeyDown={(event) => (seen.push("key"), event.preventDefault())} />);
    const grid = screen.getByRole("grid");
    fireEvent.click(container.querySelector("[data-slot=diff-code]")!);
    expect(grid.getAttribute("aria-activedescendant")).toBeNull();
    fireEvent.keyDown(grid, { key: "ArrowDown" });
    expect(grid.getAttribute("aria-activedescendant")).toBeNull();
    expect(seen).toEqual(["click", "key"]);
  });

  it("folds the file", () => {
    const onCollapsedChange = vi.fn();
    render(<DiffView name="a.txt" oldText="a" newText="b" onCollapsedChange={onCollapsedChange} />);
    const fold = screen.getByRole("button", { name: /Fold file/ });
    expect(fold.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(fold);
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("grid")).toBeNull();
  });
});
