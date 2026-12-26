import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { RecordCrmScreen } from "@/components/screens/record-crm-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

function open(count: number) {
  render(
    <RecordCrmScreen
      now="2026-12-24T10:00:00Z"
      fields={{ companies: [{ id: "it", name: "Detail", type: "text" }] }}
      views={[{ id: "all", name: "All", object: "companies", layout: "table", columns: [{ field: "it" }], sorts: [], filters: [] }]}
      companies={Array.from({ length: count }, (_, n) => ({ id: `c${n}`, name: `Company ${n}`, values: { it: `Detail ${n}` }, createdAt: "2026-12-01T10:00:00Z" }))}
      defaultPlace={{ page: "companies", view: "all" }}
      onUpdate={() => {}}
      onDelete={() => {}}
    />,
    { wrapper: TooltipProvider },
  );
}
const grid = () => screen.getByRole("grid");
const rows = () => [...grid().querySelectorAll<HTMLElement>('[data-row]:not([data-row="head"])')];
const cell = (n: number, col = 0) => grid().querySelector<HTMLElement>(`[data-row="c${n}"] > [data-col="${col}"]`)!;
const press = (key: string, more = {}) => fireEvent.keyDown(document.activeElement!, { key, ...more });
function scroll(row: number) {
  grid().scrollTop = row * 36;
  act(() => void fireEvent.scroll(grid()));
}
/** The rows a table this tall would have: the drawn ones, and the space left for the others. */
const room = () => [...rows(), rows().at(-1)!.nextElementSibling as HTMLElement].reduce((sum, el) => sum + Number(/\* (\d+)/.exec(el.style.marginTop || el.style.height)?.[1] ?? 0) / 9, rows().length);

test("a long table draws the rows around the ones that show and leaves space for the others", () => {
  open(1000);
  expect(rows().length).toBeLessThan(80);
  expect(room()).toBe(1000);
  expect(grid().getAttribute("aria-rowcount")).toBe("1002");

  scroll(500);
  expect(cell(500)).toBeTruthy();
  expect(cell(500).parentElement!.getAttribute("aria-rowindex")).toBe("502");
  expect(rows().length).toBeLessThan(80);
  expect(room()).toBe(1000);
  /* Tab still finds its way in. */
  expect(cell(0).getAttribute("tabindex")).toBe("0");
});

test("a short table is in the page whole", () => {
  open(60);
  expect(rows()).toHaveLength(60);
  expect(room()).toBe(60);
});

test("the keys reach rows that were not drawn, and the focus stays when its row scrolls away", () => {
  open(1000);
  fireEvent.click(cell(0));
  press("ArrowDown", { ctrlKey: true });
  expect(document.activeElement).toBe(cell(999));
  press("PageUp");
  expect(document.activeElement).toBe(cell(987));
  scroll(300);
  expect(document.activeElement).toBe(cell(987));
  press("ArrowUp");
  expect(document.activeElement).toBe(cell(986));
  expect(room()).toBe(1000);
});

test("a cell that is being edited keeps its words when it scrolls away", () => {
  open(1000);
  fireEvent.click(cell(3, 1));
  press("Enter");
  fireEvent.change(screen.getByRole("textbox", { name: "Detail" }), { target: { value: "Half a word" } });
  scroll(700);
  expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Detail" }).value).toBe("Half a word");
  expect(cell(3, 1).contains(document.activeElement)).toBe(true);
});

test("a checkbox keeps the focus when it scrolls away, and a selection covers rows that are not drawn", () => {
  open(1000);
  const box = cell(5).querySelector<HTMLElement>("[role=checkbox]")!;
  box.focus();
  fireEvent.click(box);
  scroll(800);
  expect(document.activeElement).toBe(box);
  fireEvent.click(cell(804).querySelector("[role=checkbox]")!, { shiftKey: true });
  expect(screen.getByText("800 selected")).toBeTruthy();
  press("Escape");
  expect(screen.queryByText("800 selected")).toBeNull();
  fireEvent.click(cell(804));
  press("a", { ctrlKey: true });
  expect(screen.getByText("1000 selected")).toBeTruthy();
});

test("the browser's own find gets every row, until the next press", () => {
  open(1000);
  fireEvent.keyDown(document.body, { key: "f", metaKey: true });
  expect(rows()).toHaveLength(1000);
  scroll(500);
  fireEvent.pointerDown(cell(500));
  expect(rows().length).toBeLessThan(80);
  expect(cell(500)).toBeTruthy();
});
