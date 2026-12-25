import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { OrchidMailScreen, type OrchidMailScreenProps } from "@/components/screens/orchid-mail-screen";

const settle = () => act(async () => void (await vi.advanceTimersByTimeAsync(20)));
const pass = (ms: number) => act(async () => void (await vi.advanceTimersByTimeAsync(ms)));
const press = async (name: string) => {
  await act(async () => void fireEvent.click(screen.getAllByRole("button", { name })[0]));
  await settle();
};
const key = async (name: string, at: Element = document.body) => {
  await act(async () => void fireEvent.keyDown(at, { key: name }));
  await settle();
};
const words = () => screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Message" });

/** A new message whose first draft save is still on its way. `fail` ends it with an error. */
async function writing() {
  let fail!: () => Promise<void>;
  const onCreate = vi.fn<NonNullable<OrchidMailScreenProps["onCreate"]>>(
    () => new Promise((done) => (fail = () => act(async () => done({ error: "The server is down." })))),
  );
  const onSend = vi.fn<NonNullable<OrchidMailScreenProps["onSend"]>>();
  render(
    <OrchidMailScreen me={{ name: "Me", email: "me@acme.example" }} defaultThreads={[]} defaultOpen="compose" now="2026-12-24T10:00:00Z" timeZone="UTC" onCreate={onCreate} onSend={onSend} />,
  );
  const to = screen.getByRole("combobox", { name: "To" });
  await act(async () => void fireEvent.change(to, { target: { value: "bo@site.example" } }));
  await key("Enter", to);
  await act(async () => void fireEvent.change(words(), { target: { value: "Hello Bo" } }));
  await pass(2000);
  expect(onCreate).toHaveBeenCalledTimes(1);
  return { onCreate, onSend, fail: () => fail() };
}
const sent = expect.objectContaining({ to: ["bo@site.example"], body: "Hello Bo", threadId: undefined });

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

test.each([
  ["before the time to take it back is over", 1000],
  ["after the time to take it back is over", 10_000],
])("a message sent while its draft is being saved goes out when that save fails %s", async (_, wait) => {
  const { onSend, fail } = await writing();
  await press("Send");
  await pass(wait);
  expect(onSend).not.toHaveBeenCalled();
  await fail();
  await pass(5000);
  expect(onSend).toHaveBeenCalledTimes(1);
  expect(onSend).toHaveBeenCalledWith(sent);
});

test("it can still be taken back after that save failed", async () => {
  const { onSend, onCreate, fail } = await writing();
  await press("Send");
  await pass(1000);
  await fail();
  await press("Undo");
  expect(words().value).toBe("Hello Bo");
  await key("Escape", words());
  await pass(10_000);
  expect(onSend).not.toHaveBeenCalled();
  expect(onCreate).toHaveBeenCalledTimes(2);
  expect(onCreate.mock.lastCall![0].draft).toMatchObject({ body: "Hello Bo" });
});

test("words taken back before that save failed are saved again when you leave", async () => {
  const { onCreate, fail } = await writing();
  await press("Send");
  await press("Undo");
  await pass(2000);
  await fail();
  await act(async () => void fireEvent.change(words(), { target: { value: "Hello again" } }));
  await key("Escape", words());
  await pass(2000);
  expect(onCreate).toHaveBeenCalledTimes(2);
  expect(onCreate.mock.lastCall![0].draft).toMatchObject({ body: "Hello again" });
});
