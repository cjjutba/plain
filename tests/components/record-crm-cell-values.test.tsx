import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

import { RecordCrmScreen, type CrmField, type CrmValue } from "@/components/screens/record-crm-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

afterEach(() => vi.restoreAllMocks());

function open(type: CrmField["type"], value: CrmValue) {
  const onUpdate = vi.fn();
  render(
    <RecordCrmScreen
      now="2026-12-24T10:00:00Z"
      fields={{ companies: [{ id: "it", name: "Detail", type }] }}
      views={[{ id: "all", name: "All", object: "companies", layout: "table", columns: [{ field: "it" }], sorts: [], filters: [] }]}
      companies={[{ id: "acme", name: "Acme", values: { it: value }, createdAt: "2026-12-01T10:00:00Z" }]}
      defaultPlace={{ page: "companies", view: "all" }}
      onUpdate={onUpdate}
    />,
    { wrapper: TooltipProvider },
  );
  const cell = document.querySelector<HTMLElement>('[data-row="acme"] > [data-col="1"]')!;
  /* The first press picks the cell. Enter or a second one opens it. */
  fireEvent.click(cell);
  return { onUpdate, cell };
}
const field = () => screen.getByRole<HTMLInputElement>("textbox", { name: "Detail" });

const kept: [CrmField["type"], CrmValue, string][] = [
  ["number", 12.75, "12.75"],
  ["number", 0.05, "0.05"],
  ["link", "http://www.acme.com/", "http://www.acme.com/"],
  ["text", " two spaces ", " two spaces "],
  ["money", -500, "-$5"],
];

test.each(kept)("a %s of %s is not saved when its cell is opened and left", async (type, value, words) => {
  const { onUpdate, cell } = open(type, value);
  fireEvent.keyDown(cell, { key: "Enter" });
  expect(field().value).toBe(words);
  fireEvent.keyDown(field(), { key: "Enter" });
  expect(screen.queryByRole("textbox", { name: "Detail" })).toBeNull();

  fireEvent.click(cell);
  fireEvent.keyDown(cell, { key: "Enter" });
  act(() => field().blur());
  expect(screen.queryByRole("textbox", { name: "Detail" })).toBeNull();
  /* A change that is made does come through, so the wait below is for the right one. */
  fireEvent.keyDown(cell, { key: "Delete" });
  await waitFor(() => expect(onUpdate.mock.calls).toEqual([["companies", ["acme"], { values: { it: null } }]]));
});

test("a change to a number starts from all its decimals", async () => {
  const { onUpdate, cell } = open("number", 1234.75);
  fireEvent.keyDown(cell, { key: "Enter" });
  fireEvent.change(field(), { target: { value: `${field().value}5` } });
  fireEvent.keyDown(field(), { key: "Enter" });
  await waitFor(() => expect(onUpdate.mock.calls).toEqual([["companies", ["acme"], { values: { it: 1234.755 } }]]));
});

test.each(kept.slice(0, 3))("a %s of %s is copied and exported whole", async (type, value, words) => {
  const { cell } = open(type, value);
  const setData = vi.fn();
  fireEvent.copy(cell, { clipboardData: { setData } });
  expect(setData).toHaveBeenCalledWith("text/plain", words);

  const made: Blob[] = [];
  URL.createObjectURL = vi.fn((file: Blob) => (made.push(file), "blob:it"));
  URL.revokeObjectURL = vi.fn();
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  await userEvent.click(screen.getByRole("button", { name: "Export" }));
  expect(await made[0].text()).toContain(`"Acme","${words}"`);
});
