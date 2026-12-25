import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

import { ApricotTableScreen, type TableField, type TableValue } from "@/components/screens/apricot-table-screen";
import { CounterOrdersScreen, type Order } from "@/components/screens/counter-orders-screen";
import { PaperDocsScreen, type DocPage } from "@/components/screens/paper-docs-screen";
import { RainbowProjectsScreen } from "@/components/screens/rainbow-projects-screen";
import { RecordCrmScreen, type CrmField, type CrmValue } from "@/components/screens/record-crm-screen";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

afterEach(() => vi.restoreAllMocks());

const typed: [string, number][] = [
  ["12,50", 12.5],
  ["12.50", 12.5],
  [".50", 0.5],
  [",5", 0.5],
  ["1,250", 1250],
  ["1.250", 1250],
  ["1.250,00", 1250],
  ["1,250.00", 1250],
];
const enter = (field: HTMLElement, value: string) => {
  fireEvent.change(field, { target: { value } });
  fireEvent.keyDown(field, { key: "Enter" });
};

/* ------------------------------------------------------------ Orders */

const order: Order = { id: "o", number: "#1048", date: "2026-12-24T08:00:00", lines: [{ id: "l", title: "Lamp", price: 200_000, quantity: 1 }], payments: [{ id: "p", date: "2026-12-24T08:00:00", amount: 200_000, method: "Card" }] };
function refund(currency?: string, onUpdate = vi.fn()) {
  render(<CounterOrdersScreen now="2026-12-24T10:00:00" currency={currency} defaultOrders={[order]} defaultPlace={{ page: "refund", id: "o" }} onUpdate={onUpdate} />, { wrapper: TooltipProvider });
  return { onUpdate, field: screen.getByLabelText<HTMLInputElement>("Manual") };
}

test.each(typed)("a refund of %s sends that amount", async (text, amount) => {
  const { onUpdate, field } = refund();
  fireEvent.change(field, { target: { value: text } });
  await userEvent.click(screen.getByRole("button", { name: /^Refund \$/ }));
  await waitFor(() => expect(onUpdate).toHaveBeenCalledOnce());
  expect(JSON.stringify(onUpdate.mock.calls[0])).toContain(`"amount":${amount * 100},`);
});

test.each(["1,2,3", "12 50", "-5"])("a refund of %s is refused", (text) => {
  const { field } = refund();
  fireEvent.change(field, { target: { value: text } });
  expect(screen.getByText("Enter an amount, such as 12.50")).toBeTruthy();
  expect(screen.getByRole<HTMLButtonElement>("button", { name: /^Refund \$/ }).disabled).toBe(true);
});

test("money with three decimals is read as the field writes it", () => {
  const { field } = refund("KWD");
  fireEvent.change(field, { target: { value: "12.500" } });
  expect(screen.getByRole("button", { name: /^Refund KWD/ }).textContent).toMatch(/12\.500$/);
});

/* ------------------------------------------------------------ Records */

function crm(type: CrmField["type"], value: CrmValue) {
  const onUpdate = vi.fn();
  render(
    <>
      <RecordCrmScreen
        now="2026-12-24T10:00:00Z"
        fields={{ companies: [{ id: "it", name: "Detail", type }] }}
        views={[{ id: "all", name: "All", object: "companies", layout: "table", columns: [{ field: "it" }], sorts: [], filters: [] }]}
        companies={[{ id: "acme", name: "Acme", values: { it: value }, createdAt: "2026-12-01T10:00:00Z" }]}
        defaultPlace={{ page: "companies", view: "all" }}
        onUpdate={onUpdate}
      />
      <Toaster />
    </>,
    { wrapper: TooltipProvider }
  );
  const cell = document.querySelector<HTMLElement>('[data-row="acme"] > [data-col="1"]')!;
  fireEvent.click(cell);
  fireEvent.keyDown(cell, { key: "Enter" });
  return { onUpdate, field: screen.getByRole<HTMLInputElement>("textbox", { name: "Detail" }) };
}

test.each([...typed, ["$1.5k", 1500], ["-$6", -6]] as [string, number][])("%s in a money field of a record is that amount", async (text, amount) => {
  const { onUpdate, field } = crm("money", null);
  enter(field, text);
  await waitFor(() => expect(onUpdate.mock.calls).toEqual([["companies", ["acme"], { values: { it: amount * 100 } }]]));
});

test.each(["1,2,3", "10 - 12"])("%s in a money field is refused, also when the field is left", async (text) => {
  const { onUpdate, field } = crm("money", 700);
  enter(field, text);
  expect(await screen.findByText(`"${text}" does not fit in Detail.`)).toBeTruthy();
  expect(field.getAttribute("aria-invalid")).toBe("true");
  act(() => field.blur());
  expect(onUpdate).not.toHaveBeenCalled();
});

test("a number of a record with three decimals can be changed", async () => {
  const { onUpdate, field } = crm("number", 1.234);
  enter(field, field.value.replace("4", "5"));
  await waitFor(() => expect(onUpdate.mock.calls).toEqual([["companies", ["acme"], { values: { it: 1.235 } }]]));
});

/* ------------------------------------------------------------ Table */

function table(field: Partial<TableField>, value: TableValue = null, more: TableField[] = []) {
  const onUpdateRecords = vi.fn();
  render(
    <>
      <ApricotTableScreen
        tables={[{ id: "t", name: "Pots", fields: [{ id: "name", name: "Name", type: "text" }, { id: "size", name: "Size", type: "number", ...field }, ...more], records: [{ id: "a", values: { name: "Pot", size: value } }], views: [{ id: "v", name: "All", kind: "grid" }] }]}
        defaultRecord="a"
        onUpdateRecords={onUpdateRecords}
      />
      <Toaster />
    </>,
    { wrapper: TooltipProvider }
  );
  return { onUpdateRecords, field: within(screen.getByRole("dialog")).getByLabelText<HTMLInputElement>(/Size$/) };
}
const saved = (call: ReturnType<typeof vi.fn>) => JSON.stringify(call.mock.calls[0]);

test.each([...typed.map((one) => ["currency", ...one]), ...typed.map((one) => ["number", ...one]), ["currency", "$12,50", 12.5], ["percent", "12,5%", 12.5], ["number", "1.2e6", 1200000], ["currency", "1200 EUR", 1200]] as [TableField["type"], string, number][])("a %s of %s in a table is that number", async (type, text, number) => {
  const { onUpdateRecords, field } = table({ type });
  enter(field, text);
  await waitFor(() => expect(onUpdateRecords).toHaveBeenCalledOnce());
  expect(saved(onUpdateRecords)).toContain(`"size":${number}}`);
});

test.each(["1,2,3", "10 - 12", "5k"])("%s in a table is refused", (text) => {
  const { onUpdateRecords, field } = table({ type: "currency" }, 7);
  enter(field, text);
  expect(field.getAttribute("aria-invalid")).toBe("true");
  expect(document.getElementById(field.getAttribute("aria-describedby")!)?.textContent).toBeTruthy();
  expect(onUpdateRecords).not.toHaveBeenCalled();
});

test.each([[{}], [{ decimals: 3 }]])("a number of a table with three decimals can be changed, with %j", async (more) => {
  const { onUpdateRecords, field } = table(more, 1.234);
  enter(field, field.value.replace("4", "5"));
  await waitFor(() => expect(onUpdateRecords).toHaveBeenCalledOnce());
  expect(saved(onUpdateRecords)).toContain('"size":1.235}');
});

test("a number that is copied to a field of money stays that number", async () => {
  const onUpdateRecords = vi.fn();
  render(
    <ApricotTableScreen
      tables={[{ id: "t", name: "Pots", fields: [{ id: "name", name: "Name", type: "text" }, { id: "size", name: "Size", type: "number" }, { id: "price", name: "Price", type: "currency" }], records: [{ id: "a", values: { name: "Pot", size: 1.234 } }], views: [{ id: "v", name: "All", kind: "grid" }] }]}
      onUpdateRecords={onUpdateRecords}
    />,
    { wrapper: TooltipProvider }
  );
  const cell = (id: string) => document.querySelector(`[data-cell="${id}"]`)!;
  const press = (id: string) => (fireEvent.pointerDown(cell(id), { button: 0 }), fireEvent.pointerUp(cell(id), { button: 0 }));
  const grid = () => document.querySelector("[role=grid]")!;
  const clip: Record<string, string> = {};
  press("size");
  fireEvent.copy(grid(), { clipboardData: { setData: (type: string, text: string) => (clip[type] = text) } });
  press("price");
  fireEvent.paste(grid(), { clipboardData: { getData: (type: string) => clip[type] } });
  await waitFor(() => expect(onUpdateRecords).toHaveBeenCalledOnce());
  expect(saved(onUpdateRecords)).toContain('"price":1.234}');
});

/* ------------------------------------------------------------ Pages */

const page = (cost?: number): DocPage => ({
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
        columns: [{ id: "name", name: "Name", type: "title" }, { id: "cost", name: "Cost", type: "number" }],
        lines: [{ id: "one", cells: { name: "First", ...(cost !== undefined && { cost }) } }],
        views: [{ id: "table", name: "Table", type: "table" }],
        view: "table",
      },
    },
  ],
});
document.elementsFromPoint ??= () => [];
Range.prototype.getClientRects ??= () => [] as unknown as DOMRectList;
Range.prototype.getBoundingClientRect ??= () => new DOMRect();

async function docs(where: "grid" | "window", cost?: number) {
  const onPageChange = vi.fn();
  render(
    <>
      <PaperDocsScreen now="2026-12-15T10:00:00Z" pages={[page(cost)]} onPageChange={onPageChange} />
      <Toaster />
    </>,
    { wrapper: TooltipProvider }
  );
  if (where === "grid") fireEvent.click(document.querySelector('[data-cell="0-1"]')!);
  else {
    await userEvent.click(screen.getByRole("button", { name: "Menu of First" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Open" }));
    await userEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: /^Cost/ }));
  }
  const costOf = () => onPageChange.mock.lastCall![1].blocks[0].database.lines[0].cells.cost;
  return { onPageChange, costOf, field: screen.getByRole<HTMLInputElement>("textbox", { name: "Cost" }) };
}

test.each((["grid", "window"] as const).flatMap((where) => [...typed, ["1,200", 1200] as [string, number]].map(([text, number]) => [where, text, number] as const)))("in the %s of a page %s is that number", async (where, text, number) => {
  const { onPageChange, costOf, field } = await docs(where, 7);
  enter(field, text);
  await waitFor(() => expect(onPageChange).toHaveBeenCalled(), { timeout: 3000 });
  expect(costOf()).toBe(number);
});

test.each(["grid", "window"] as const)("in the %s of a page a text that is no number leaves the cell as it was and says so", async (where) => {
  const { field } = await docs(where, 7);
  enter(field, "1,2,3");
  expect(await screen.findByText('"1,2,3" is not a number.')).toBeTruthy();
  expect(document.querySelector('[data-cell="0-1"]')!.textContent).toBe("7");
});

test.each(["grid", "window"] as const)("in the %s of a page a number with three decimals can be changed", async (where) => {
  const { onPageChange, costOf, field } = await docs(where, 1.234);
  enter(field, field.value.replace("4", "5"));
  await waitFor(() => expect(onPageChange).toHaveBeenCalled(), { timeout: 3000 });
  expect(costOf()).toBe(1.235);
});

test("a column of a page that turns into text and back keeps its numbers", async () => {
  const { onPageChange, costOf, field } = await docs("grid", 1.234);
  fireEvent.keyDown(field, { key: "Escape" });
  for (const type of ["Text", "Number"]) {
    await userEvent.click(within(document.querySelector<HTMLElement>("[role=grid]")!).getByRole("button", { name: "Cost" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: /^Type/ }));
    await userEvent.click(await screen.findByRole("menuitemradio", { name: type }));
  }
  await waitFor(() => expect(onPageChange).toHaveBeenCalled(), { timeout: 3000 });
  await waitFor(() => expect(costOf()).toBe(1.234), { timeout: 3000 });
});

/* ------------------------------------------------------------ Projects */

function board(value: number | null, unit?: { text: string; after?: boolean }) {
  const onUpdate = vi.fn();
  render(
    <>
      <RainbowProjectsScreen
        now="2026-12-24T10:00:00Z"
        columns={[{ id: "cost", name: "Cost", kind: "number", order: 1, unit }]}
        groups={[{ id: "g", name: "Now", color: "blue", order: 1 }]}
        items={[{ id: "a", name: "Pot", group: "g", order: 1, values: { cost: value } }]}
        onUpdate={onUpdate}
      />
      <Toaster />
    </>,
    { wrapper: TooltipProvider }
  );
  const cell = document.querySelector<HTMLElement>('[data-row="a"] [data-cell="cost"], [data-row="a"][data-cell="cost"]')!;
  return { onUpdate, cell };
}

test.each([...typed, ["$12,50", 12.5], ["5k", 5]] as [string, number][])("%s in a cell of a board is that number", async (text, number) => {
  const { onUpdate, cell } = board(null, text === "5k" ? { text: "k", after: true } : { text: "$" });
  fireEvent.click(cell);
  enter(await screen.findByRole("textbox", { name: "Cost of Pot" }), text);
  await waitFor(() => expect(onUpdate).toHaveBeenCalledOnce());
  expect(JSON.stringify(onUpdate.mock.calls[0])).toContain(`"cost":${number}}`);
});

test("a text that is no number is refused in a cell of a board, typed or pasted", async () => {
  const { onUpdate, cell } = board(7);
  fireEvent.click(cell);
  enter(await screen.findByRole("textbox", { name: "Cost of Pot" }), "10 - 12");
  expect(await screen.findByText('"10 - 12" is not a number.')).toBeTruthy();
  fireEvent.paste(document.querySelector('[data-row="a"] [data-cell="cost"]')!, { clipboardData: { getData: () => "1,2,3" } });
  expect(await screen.findByText('"1,2,3" does not fit in Cost.')).toBeTruthy();
  expect(onUpdate).not.toHaveBeenCalled();
});

test("a number of a board with three decimals can be changed", async () => {
  const { onUpdate, cell } = board(1.234);
  fireEvent.click(cell);
  const field = await screen.findByRole<HTMLInputElement>("textbox", { name: "Cost of Pot" });
  enter(field, field.value.replace("4", "5"));
  await waitFor(() => expect(onUpdate).toHaveBeenCalledOnce());
  expect(JSON.stringify(onUpdate.mock.calls[0])).toContain('"cost":1.235}');
});
