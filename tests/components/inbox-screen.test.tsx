import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, test, vi } from "vitest";

import { InboxScreen, type InboxItem } from "@/components/screens/inbox-screen";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

const item = (id: string, values: Partial<InboxItem> = {}): InboxItem => ({ id, who: "Ana Cruz", did: "mentioned you in", what: `Item ${id}`, href: `/issues/${id}`, time: "2h", ...values });

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <TooltipProvider>
    {children}
    <Toaster />
  </TooltipProvider>
);
const list = () => screen.getByRole("region", { name: "Inbox" });
const row = (id: string) => within(list()).queryByRole("button", { name: new RegExp(`Item ${id}`) });
const isUnread = (id: string) => !!row(id)?.textContent?.includes("Unread");

test("with no items the inbox is empty and nobody is made up", () => {
  render(<InboxScreen />, { wrapper });
  expect(screen.getByText("Your inbox is empty")).toBeTruthy();
  expect(document.body.textContent).not.toMatch(/Jo Rivera|Maya|Acme/);
});

test("a failed archive brings back that item and nothing else", async () => {
  const user = userEvent.setup();
  let fail: (error: Error) => void = () => {};
  const onArchive = vi.fn((ids: string[]) => (ids[0] === "1" ? new Promise<void>((_, reject) => (fail = reject)) : Promise.resolve()));
  const onChange = vi.fn();
  render(<InboxScreen defaultItems={[item("1", { read: true }), item("2", { read: true }), item("3", { read: true })]} {...{ onArchive, onChange }} />, { wrapper });
  await user.click(row("1")!);
  await user.click(screen.getByRole("button", { name: "Archive" }));
  expect(onArchive).toHaveBeenCalledWith(["1"], true);
  await user.click(row("2")!);
  await user.click(screen.getByRole("button", { name: "Archive" }));
  await waitFor(() => expect(onChange).toHaveBeenCalled());
  expect([row("1"), row("2")]).toEqual([null, null]);
  await act(async () => fail(new Error("500")));
  expect(row("1")).toBeTruthy();
  expect(row("2")).toBeNull();
  expect(await screen.findByText("It was not archived. Try again.")).toBeTruthy();
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange.mock.calls[0][0].map((i: InboxItem) => !!i.archived)).toEqual([false, true, false]);
});

test("opening one saves it as read, and it is unread again when that fails", async () => {
  const user = userEvent.setup();
  const onRead = vi.fn().mockResolvedValueOnce(undefined).mockResolvedValueOnce({ error: "You are offline." });
  render(<InboxScreen defaultItems={[item("1"), item("2")]} onRead={onRead} />, { wrapper });
  await user.click(row("1")!);
  expect(onRead).toHaveBeenCalledWith(["1"], true);
  await user.click(row("2")!);
  expect(await screen.findByText("You are offline.")).toBeTruthy();
  expect([isUnread("1"), isUnread("2")]).toEqual([false, true]);
});

test("moving an item back while another view shows opens nothing else", async () => {
  const user = userEvent.setup();
  const onRead = vi.fn();
  render(<InboxScreen defaultItems={[item("1"), item("2", { archived: true, read: true })]} defaultOpenId="2" onRead={onRead} onArchive={() => {}} />, { wrapper });
  await user.click(screen.getByRole("button", { name: "Move to inbox" }));
  expect(screen.getByText("Nothing is open")).toBeTruthy();
  expect(onRead).not.toHaveBeenCalled();
  expect(isUnread("1")).toBe(true);
});

test("new items show up, and a change that is still being saved stays", async () => {
  const user = userEvent.setup();
  let done = () => {};
  const onArchive = () => new Promise<void>((resolve) => (done = resolve));
  const { rerender } = render(<InboxScreen defaultItems={[item("1", { read: true })]} onArchive={onArchive} />, { wrapper });
  await user.click(row("1")!);
  await user.click(screen.getByRole("button", { name: "Archive" }));
  rerender(<InboxScreen defaultItems={[item("2"), item("1", { read: true })]} onArchive={onArchive} />);
  expect(row("2")).toBeTruthy();
  expect(row("1")).toBeNull();
  await act(async () => done());
  expect(row("1")).toBeNull();
});

test("a list the app keeps gets each change", async () => {
  const user = userEvent.setup();
  function App() {
    const [items, setItems] = useState([item("1"), item("2")]);
    return <InboxScreen items={items} onChange={setItems} />;
  }
  render(<App />, { wrapper });
  await user.click(screen.getByRole("button", { name: "Mark all as read" }));
  expect([isUnread("1"), isUnread("2")]).toEqual([false, false]);
});

test("a reply shows what the server saved of it", async () => {
  const user = userEvent.setup();
  const onReply = vi.fn().mockResolvedValue({ id: "c9", text: "On it, today." });
  render(<InboxScreen defaultItems={[item("1", { read: true })]} defaultOpenId="1" me="Ben Ito" onReply={onReply} />, { wrapper });
  await user.type(screen.getByRole("textbox", { name: "Write a reply" }), "On it");
  await user.click(screen.getByRole("button", { name: "Reply" }));
  expect(onReply).toHaveBeenCalledWith("1", "On it");
  expect(await screen.findByText("On it, today.")).toBeTruthy();
  expect(screen.getByText("Ben Ito")).toBeTruthy();
});

test("a row is read with its time last", () => {
  render(<InboxScreen defaultItems={[item("1", { read: true })]} />, { wrapper });
  expect(row("1")!.textContent).toMatch(/Ana Cruz mentioned you in\s*Item 1\s*2h$/);
});
