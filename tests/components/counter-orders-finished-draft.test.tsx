import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { CounterOrdersScreen, type CounterOrdersScreenProps, type Order } from "@/components/screens/counter-orders-screen";

const press = async (element: Element) => {
  await act(async () => void fireEvent.click(element));
  await act(async () => {});
};
const button = (name: string | RegExp) => screen.getAllByRole("button", { name })[0];
const title = (name: string | RegExp) => screen.findByRole("heading", { level: 1, name });

const lines = [{ id: "l", title: "Lamp", price: 2000, quantity: 1 }];
const ORDERS: Order[] = [
  { id: "o", number: "#1048", date: "2026-12-24T08:00:00", lines },
  { id: "d2", number: "#D2", date: "2026-12-24T09:00:00", lines, draft: true },
];

function open(more: Partial<CounterOrdersScreenProps> = {}) {
  const onUpdate = vi.fn<NonNullable<CounterOrdersScreenProps["onUpdate"]>>();
  render(<CounterOrdersScreen now="2026-12-24T10:00:00" defaultOrders={ORDERS} defaultPlace={{ page: "drafts" }} onUpdate={onUpdate} onCreate={vi.fn()} onDeleteDraft={vi.fn()} {...more} />);
  return onUpdate;
}
async function finish() {
  await press(button("Mark as paid"));
  await press(within(await screen.findByRole("dialog")).getByRole("button", { name: "Create order" }));
  await title(/#1049/);
}

test("Back after finishing a draft goes to the drafts, and never opens the order as a draft", async () => {
  const onUpdate = open();
  await press(button("#D2"));
  await finish();
  expect(onUpdate).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("button", { name: "Back to Create order" })).toBeNull();
  await press(button("Back to Drafts"));
  await title("Drafts");
  expect(screen.queryByRole("button", { name: "#D2" })).toBeNull();
  expect(onUpdate).toHaveBeenCalledTimes(1);
});

test("a finished order opens as an order when the address still says to write on it", async () => {
  open({ defaultPlace: { page: "create", id: "o" } });
  await title(/#1048/);
  expect(screen.queryByText("Draft")).toBeNull();
});

test("Back still opens a draft that is not finished", async () => {
  open();
  await press(button("#D2"));
  await press(button(/^Orders/));
  await press(button("Back to Create order"));
  await title("#D2");
});

test("Back does not open a draft that was deleted since", async () => {
  open();
  await press(button("#D2"));
  await press(button("Drafts"));
  await press(button("Delete #D2"));
  await press(within(await screen.findByRole("dialog")).getByRole("button", { name: "Delete draft" }));
  expect(screen.queryByRole("button", { name: /^Back to/ })).toBeNull();
});
