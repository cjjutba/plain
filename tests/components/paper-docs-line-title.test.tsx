import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { PaperDocsScreen, type DocPage } from "@/components/screens/paper-docs-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

/* jsdom has no layout, and the page asks where the caret and the pointer are. */
document.elementsFromPoint ??= () => [];
Range.prototype.getClientRects ??= () => [] as unknown as DOMRectList;
Range.prototype.getBoundingClientRect ??= () => new DOMRect();

const page: DocPage = {
  id: "home",
  title: "Home",
  space: "private",
  editedAt: "2026-12-01T10:00:00Z",
  blocks: [
    {
      id: "db",
      type: "database",
      database: {
        name: "Plans",
        columns: [{ id: "name", name: "Name", type: "title" }],
        lines: [{ id: "one", cells: { name: "first second" }, blocks: [{ id: "body", type: "text", text: [{ text: "body" }] }] }],
        views: [{ id: "table", name: "Table", type: "table" }],
        view: "table",
      },
    },
  ],
};

async function openLine(name: string) {
  await userEvent.click(screen.getByRole("button", { name: `Menu of ${name}` }));
  await userEvent.click(await screen.findByRole("menuitem", { name: "Open" }));
  return screen.findByRole("dialog");
}
const words = (dialog: HTMLElement) => Array.from(dialog.querySelectorAll("[data-leaf]"), (leaf) => leaf.textContent);

/** Puts the caret in a line and asks for a change, as the browser does before it writes. */
function press(leaf: Element, at: number, inputType: string) {
  const text = document.createTreeWalker(leaf, NodeFilter.SHOW_TEXT).nextNode()!;
  act(() => document.getSelection()!.collapse(text, at));
  const event = new InputEvent("beforeinput", { inputType, bubbles: true, cancelable: true });
  Object.assign(event, { getTargetRanges: () => [] });
  fireEvent(leaf, event);
}

test("Enter in the title of a line saves the title and the words after the caret", async () => {
  const onPageChange = vi.fn();
  render(<PaperDocsScreen now="2026-12-15T10:00:00Z" pages={[page]} onPageChange={onPageChange} />, { wrapper: TooltipProvider });
  const dialog = await openLine("first second");
  press(dialog.querySelector("h1")!, "first".length, "insertParagraph");
  expect(words(dialog)).toEqual(["first", " second", "body"]);

  await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
  expect(words(await openLine("first"))).toEqual(["first", " second", "body"]);
  await waitFor(() => expect(onPageChange).toHaveBeenCalled(), { timeout: 3000 });
  const [line] = onPageChange.mock.lastCall![1].blocks[0].database.lines;
  expect(line.cells.name).toBe("first");
  expect(line.blocks.map((block: { text: { text: string }[] }) => block.text[0].text)).toEqual([" second", "body"]);
});

test("Backspace at the start of the text of a line joins it to the title", async () => {
  render(<PaperDocsScreen now="2026-12-15T10:00:00Z" pages={[page]} onPageChange={vi.fn()} />, { wrapper: TooltipProvider });
  const dialog = await openLine("first second");
  press(dialog.querySelectorAll("[data-leaf]")[1], 0, "deleteContentBackward");
  expect(words(dialog)).toEqual(["first secondbody"]);

  await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
  expect(words(await openLine("first secondbody"))).toEqual(["first secondbody"]);
});
