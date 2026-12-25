import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { ApricotTableScreen, type ApricotTableScreenProps } from "@/components/screens/apricot-table-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

function open(more: Partial<ApricotTableScreenProps> = {}) {
  render(
    <ApricotTableScreen
      tables={[{ id: "t", name: "Pots", fields: [{ id: "name", name: "Name", type: "text" }], records: ["a", "b"].map((id) => ({ id, values: { name: `Pot ${id}` } })), views: [{ id: "v", name: "All", kind: "grid" }] }]}
      defaultRecord="a"
      onComment={vi.fn()}
      {...more}
    />,
    { wrapper: TooltipProvider },
  );
}
const box = () => within(screen.getByRole("dialog")).getByRole<HTMLTextAreaElement>("textbox", { name: "Leave a comment" });
const type = (value: string) => fireEvent.change(box(), { target: { value } });
const go = (name: "Next record" | "Previous record") => fireEvent.click(screen.getByRole("button", { name }));

test("a comment that is not sent stays with its record", () => {
  open();
  type("Glaze it twice");
  go("Next record");
  expect(box().value).toBe("");
  type("This one is cracked");
  go("Previous record");
  expect(box().value).toBe("Glaze it twice");
  go("Next record");
  expect(box().value).toBe("This one is cracked");
});

test("a comment that fails after you went on to another record is back in its own", async () => {
  let fail!: () => Promise<void>;
  open({ onComment: () => new Promise((done) => (fail = () => act(async () => done({ error: "No line." })))) });
  type("Glaze it twice");
  await act(async () => void fireEvent.keyDown(box(), { key: "Enter" }));
  go("Next record");
  await fail();
  expect(box().value).toBe("");
  go("Previous record");
  expect(box().value).toBe("Glaze it twice");
});
