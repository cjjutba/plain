import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { CodeEditor, highlightVariables } from "@/components/ui/code-editor";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { tokenize } from "@/lib/code-tokens";

/* jsdom has no layout, and no insert of its own. The editor asks for both. */
document.execCommand ??= () => false;
Range.prototype.getClientRects ??= () => [] as unknown as DOMRectList;

const field = () => screen.getByRole("textbox") as HTMLTextAreaElement;
const drawn = () => Array.from(document.querySelectorAll("[data-slot=code-editor-text]"), (line) => line.textContent).join("\n");

function open(value: string, props: Partial<React.ComponentProps<typeof CodeEditor>> = {}) {
  render(<CodeEditor defaultValue={value} language="js" {...props} />);
  field().focus();
  return field();
}

/* What typing one more letter at the end does. */
function type(area: HTMLTextAreaElement, value: string) {
  fireEvent.input(area, { target: { value }, inputType: "insertText" });
}

describe("CodeEditor", () => {
  it("draws the same text as the field holds", () => {
    const text = "const a = 1\n\n// note\n\treturn `x`";
    const area = open(text);
    expect(area.value).toBe(text);
    expect(drawn()).toBe(text);
  });

  it("colours what was typed as if it had read the whole text", () => {
    const area = open("const a = 1\nconst b = 2\nconst c = 3");
    const shown = () =>
      Array.from(document.querySelectorAll("[data-slot=code-editor-text]"), (line) =>
        Array.from(line.querySelectorAll<HTMLElement>("[data-kind]"), (part) => ({ text: part.textContent, kind: part.dataset.kind }))
      );
    for (const text of ["const a = 1\n/*const b = 2\nconst c = 3", "const a = 1\n/*const b*/ = 2\nconst c = 3", "const a = `1\nconst c = 3", "a\n\n\nconst b = 2\nconst c = 3", ""]) {
      type(area, text);
      expect(shown()).toEqual(tokenize(text, "js"));
    }
  });

  it("does not read a long text again with every key", () => {
    const lines = Array.from({ length: 2000 }, (_, i) => `const a${i} = go(${i})`);
    const area = open(lines.join("\n"));
    lines[1000] += "x";
    const exec = vi.spyOn(RegExp.prototype, "exec");
    type(area, lines.join("\n"));
    /* The patterns that colour are the sticky ones. */
    const tries = exec.mock.contexts.filter((pattern) => (pattern as RegExp).sticky).length;
    exec.mockRestore();
    expect(tries).toBeGreaterThan(0);
    expect(tries).toBeLessThan(500);
  });

  it("tells about each change and can be controlled", () => {
    const onValueChange = vi.fn();
    render(<CodeEditor value="one" onValueChange={onValueChange} label="Query" />);
    fireEvent.change(screen.getByRole("textbox", { name: "Query" }), { target: { value: "two" } });
    expect(onValueChange).toHaveBeenCalledWith("two");
    expect(field().value).toBe("one");
  });

  it("indents with Tab, goes back with Shift and Tab, and lets Tab leave after Escape", async () => {
    const area = open("a\nb");
    area.setSelectionRange(0, 3);
    await userEvent.keyboard("{Tab}");
    expect(area.value).toBe("  a\n  b");
    expect(document.activeElement).toBe(area);
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
    expect(area.value).toBe("a\nb");
    await userEvent.keyboard("{Escape}{Tab}");
    expect(document.activeElement).not.toBe(area);
  });

  function inDialog(props: Partial<React.ComponentProps<typeof CodeEditor>> = {}) {
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Edit</DialogTitle>
          <DialogDescription>The body.</DialogDescription>
          <CodeEditor defaultValue="a" {...props} />
        </DialogContent>
      </Dialog>,
    );
    field().focus();
  }

  it("takes the first Escape in a dialog, so Tab can leave, and the next one closes the dialog", async () => {
    inDialog();
    await userEvent.keyboard("{Escape}{Tab}");
    expect(screen.queryByRole("dialog")).not.toBeNull();
    expect(field().value).toBe("a");
    expect(document.activeElement).not.toBe(field());
    field().focus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeNull();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("closes its suggestions with Escape before the dialog around it", async () => {
    inDialog({ suggestions: () => [{ label: "alpha" }] });
    await userEvent.keyboard("{Control>} {/Control}");
    expect(await screen.findByRole("option", { name: /alpha/ })).toBeTruthy();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("option")).toBeNull();
    expect(screen.queryByRole("dialog")).not.toBeNull();
  });

  it.each([{ singleLine: true }, { readOnly: true }])("leaves Escape to the dialog when Tab is not taken: %o", async (props) => {
    inDialog(props);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("does not take Tab when it is read only or one line", async () => {
    const { unmount } = render(<CodeEditor defaultValue="a" readOnly />);
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).not.toBe(field());
    unmount();
    render(<CodeEditor defaultValue="a" singleLine />);
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).not.toBe(field());
  });

  it("comments the picked lines out and back in", async () => {
    const area = open("  a\n  b");
    area.setSelectionRange(0, 7);
    await userEvent.keyboard("{Control>}/{/Control}");
    expect(area.value).toBe("  // a\n  // b");
    await userEvent.keyboard("{Control>}/{/Control}");
    expect(area.value).toBe("  a\n  b");
  });

  it("runs with Control and Enter, and shows why it failed", async () => {
    const onRun = vi.fn(async () => ({ error: "No table called ordrs." }));
    const area = open("select 1", { onRun, language: "sql" });
    area.setSelectionRange(0, 6);
    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    expect(onRun).toHaveBeenCalledWith({ value: "select 1", selection: "select", start: 0, end: 6 });
    expect((await screen.findByRole("alert")).textContent).toBe("No table called ordrs.");
  });

  it("drops line breaks on one line, and Enter sends the form", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <CodeEditor singleLine label="Address" />
      </form>
    );
    fireEvent.change(field(), { target: { value: "https://\nexample.com" } });
    expect(field().value).toBe("https://example.com");
    field().focus();
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("lists what is wrong and jumps to it", async () => {
    const area = open("one\ntwo three", { marks: [{ from: 8, to: 13, message: "Not a number" }] });
    expect(area.getAttribute("aria-describedby")).toContain("problems");
    await userEvent.click(screen.getByRole("button", { name: /Not a number/ }));
    expect([area.selectionStart, area.selectionEnd]).toEqual([8, 13]);
    expect(screen.getByText("Line 2, column 5")).toBeTruthy();
  });

  it("lights variables and tells the unknown ones apart", () => {
    const light = highlightVariables((name) => name === "host");
    expect(light("{{host}}/{{nope}}")).toEqual([
      { from: 0, to: 8, tone: "variable" },
      { from: 9, to: 17, tone: "danger" },
    ]);
  });

  it("counts Windows line ends as one, in the text and in the marks", () => {
    open("ab\r\ncd", { marks: [{ from: 4, to: 6, message: "Bad" }] });
    expect(drawn()).toBe("ab\ncd");
    expect(document.querySelector("[data-slot=code-editor-text] .underline")?.textContent).toBe("cd");
  });

  it("keeps its name when it has an id too", () => {
    render(<CodeEditor id="query" label="Query" />);
    expect(screen.getByRole("textbox", { name: "Query" }).id).toBe("query");
  });

  it("puts a suggestion in place of the whole word, also when more was typed while it waited", async () => {
    let answer: (items: { label: string }[]) => void = () => {};
    let first = true;
    const area = open("", { language: "text", suggestions: () => (first ? ((first = false), [{ label: "select" }]) : new Promise((done) => (answer = done))) });
    type(area, "s");
    expect(screen.getByRole("listbox")).toBeTruthy();
    type(area, "se");
    await userEvent.keyboard("{Enter}");
    expect(area.value).toBe("select");
    answer([]);
  });

  it("closes the suggestions when the caret goes elsewhere", () => {
    const area = open("one ", { language: "text", suggestions: () => [{ label: "select" }] });
    type(area, "one s");
    expect(screen.getByRole("listbox")).toBeTruthy();
    area.setSelectionRange(1, 1);
    fireEvent.select(area);
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("draws only part of a long text", () => {
    open(Array.from({ length: 5000 }, (_, i) => `line ${i}`).join("\n"), { language: "text" });
    expect(document.querySelectorAll("[data-slot=code-editor-line]").length).toBeLessThan(300);
  });

  it("gives the field to a ref and keeps the caller's key handler", async () => {
    const ref = createRef<HTMLTextAreaElement>();
    const area = open("a", { ref, onKeyDown: (event) => event.key === "Tab" && event.preventDefault() });
    expect(ref.current).toBe(area);
    await userEvent.keyboard("{Tab}");
    expect(area.value).toBe("a");
  });
});

describe("tokenize", () => {
  it.each(["sql", "json", "js", "bash", "html", "css", "yaml", "python", "text"] as const)("gives back every letter of %s", (language) => {
    const text = `a "b\\"c" 'd /* e\nf */ -- g # h\n<i j="k">{{l}}</i> \`m\n\${n}\` 1.5e3 // o\n\n\t@p`;
    expect(tokenize(text, language).map((line) => line.map((token) => token.text).join("")).join("\n")).toBe(text);
  });

  it.each([
    ["keeps the bracket around it", "lower(no)", 8, { label: "now", insert: "now()" }, "lower(now())"],
    ["takes over closers that belong to typed openers", "{{na}}", 4, { label: "name", insert: "name}}" }, "{{name}}"],
    ["takes over the quote when it replaces the opening one", '"na"', 3, { label: "name", insert: '"name"', from: 0 }, '"name"'],
  ])("%s when a suggestion is picked", async (_, value, caret, suggestion, result) => {
    const onValueChange = vi.fn();
    render(<CodeEditor label="Code" defaultValue={value} onValueChange={onValueChange} suggestions={() => [suggestion]} />);
    const field = screen.getByLabelText<HTMLTextAreaElement>("Code");
    field.focus();
    field.setSelectionRange(caret, caret);
    await userEvent.keyboard("{Control>} {/Control}");
    await userEvent.click(await screen.findByRole("option"));
    expect(onValueChange).toHaveBeenLastCalledWith(result);
  });
});
