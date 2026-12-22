import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { expect, test, vi } from "vitest";

import { DataTable, type DataTableColumn } from "@/components/ui/data-table";

type Row = { id: string; kind: string };
const rows: Row[] = Array.from({ length: 50 }, (_, i) => ({ id: `INV-${i + 1}`, kind: i % 2 ? "odd" : "even" }));
const columns: DataTableColumn<Row>[] = [
  { id: "id", header: "Invoice", value: (row) => row.id, sortable: true },
  { id: "kind", header: "Kind", value: (row) => row.kind },
];

function Invoices(props: Partial<React.ComponentProps<typeof DataTable<Row>>>) {
  return <DataTable columns={columns} rows={rows} rowId={(row) => row.id} {...props} />;
}
const next = () => screen.getByRole("button", { name: "Next page" });
const live = () => document.querySelector("[aria-live]")!.textContent;

test("a new filter starts from the first page", async () => {
  const user = userEvent.setup();
  const { rerender } = render(<Invoices />);
  for (let i = 0; i < 4; i++) await user.click(next());
  expect(live()).toBe("41 to 50 of 50");
  rerender(<Invoices filter="odd" />);
  expect(live()).toBe("1 to 10 of 25");
  rerender(<Invoices filter="" />);
  expect(live()).toBe("1 to 10 of 50");
});

test("the page position stays while rows are selected", async () => {
  const user = userEvent.setup();
  render(<Invoices selectable />);
  await user.click(screen.getByRole("checkbox", { name: "Select INV-1" }));
  await user.click(next());
  expect(live()).toContain("11 to 20 of 50");
  expect(live()).toContain("1 selected");
});

test("the table and its checkboxes can be named, in any language", () => {
  render(
    <Invoices
      selectable
      aria-label="Rechnungen"
      rowLabel={(row) => `Rechnung ${row.id}`}
      labels={{ selectRow: (row) => `${row} wählen`, nextPage: "Nächste Seite", range: (from, to, total) => `${from} bis ${to} von ${total}` }}
    />,
  );
  const table = screen.getByRole("table", { name: "Rechnungen" });
  expect(within(table).getByRole("checkbox", { name: "Rechnung INV-3 wählen" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Nächste Seite" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Previous page" })).toBeTruthy();
  expect(live()).toBe("1 bis 10 von 50");
});

test("INV-2 sorts before INV-10", async () => {
  const user = userEvent.setup();
  render(<Invoices rows={[rows[9], rows[1], rows[0]]} />);
  await user.click(screen.getByRole("button", { name: "Invoice" }));
  expect(screen.getAllByRole("row").slice(1).map((row) => row.firstChild!.textContent)).toEqual(["INV-1", "INV-2", "INV-10"]);
});

test("the page buttons keep their focus at the end and never submit a form", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(<form onSubmit={onSubmit}><Invoices rows={rows.slice(0, 15)} /></form>);
  await user.click(next());
  expect(next().getAttribute("aria-disabled")).toBe("true");
  expect(document.activeElement).toBe(next());
  await user.keyboard("{Enter}");
  expect(live()).toBe("11 to 15 of 15");
  expect(onSubmit).not.toHaveBeenCalled();
});

test("no rows", () => {
  render(<Invoices rows={[]} />);
  expect(live()).toBe("0 rows");
  expect(screen.getByText("Nothing matches.")).toBeTruthy();
});
