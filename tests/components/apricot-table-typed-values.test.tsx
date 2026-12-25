import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { ApricotTableScreen, type TableField, type TableRecord, type TableSummary } from "@/components/screens/apricot-table-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

function open(fields: TableField[], records: TableRecord[], more: { summary?: TableSummary; record?: string } = {}) {
  const onUpdateRecords = vi.fn();
  render(
    <ApricotTableScreen
      tables={[{ id: "t", name: "Pots", fields, records, views: [{ id: "v", name: "All", kind: "grid", ...(more.summary && { summaries: { size: more.summary } }) }] }]}
      defaultRecord={more.record}
      onUpdateRecords={onUpdateRecords}
    />,
    { wrapper: TooltipProvider },
  );
  return onUpdateRecords;
}
const name: TableField = { id: "name", name: "Name", type: "text" };

/* ------------------------------------------------------------ The sum under a column */

test.each<[TableSummary, string, Partial<TableField>, number[], string]>([
  ["sum", "Sum", { decimals: 2 }, [1.25, 1.26], "2.51"],
  ["max", "Max", { decimals: 2 }, [1.25, 1.26], "1.26"],
  ["average", "Average", { decimals: 2 }, [1.25, 1.27], "1.26"],
  ["sum", "Sum", { decimals: 2, type: "percent" }, [1.25, 1.26], "2.51%"],
  ["max", "Max", {}, [1.25, 1.26], "1.26"],
  ["average", "Average", {}, [1, 1, 2], "1.3"],
  ["average", "Average", { decimals: 0 }, [1, 2, 4], "2"],
])("the %s of a column has the decimals of its numbers", (summary, label, field, sizes, shown) => {
  open([name, { id: "size", name: "Size", type: "number", ...field }], sizes.map((size, n) => ({ id: `r${n}`, values: { name: `Pot ${n}`, size } })), { summary });
  expect(screen.getByRole("button", { name: `${label} of Size: ${shown}` })).toBeTruthy();
});

/* ------------------------------------------------------------ From record to record */

test.each([
  ["next", "Period", "b", "c"],
  ["previous", "Comma", "b", "a"],
])("the shortcut to the %s record saves what is being typed", async (_, code, from, to) => {
  const onUpdateRecords = open([name, { id: "glaze", name: "Glaze", type: "text" }], ["a", "b", "c"].map((id) => ({ id, values: { name: `Pot ${id}`, glaze: "red" } })), { record: from });
  const field = () => within(screen.getByRole("dialog")).getByLabelText<HTMLInputElement>("Glaze");
  act(() => field().focus());
  fireEvent.change(field(), { target: { value: "blue" } });
  fireEvent.keyDown(field(), { code, ctrlKey: true, shiftKey: true });

  expect(screen.getByRole("dialog", { name: `Pot ${to}` })).toBeTruthy();
  expect(field().value).toBe("red");
  await waitFor(() => expect(onUpdateRecords).toHaveBeenCalledOnce());
  expect(JSON.stringify(onUpdateRecords.mock.calls[0])).toContain('"glaze":"blue"');
  expect(JSON.stringify(onUpdateRecords.mock.calls[0])).toContain(`"id":"${from}"`);
  expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(true);
});
