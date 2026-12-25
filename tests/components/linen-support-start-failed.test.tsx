import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { LinenSupportScreen, type SupportConversation } from "@/components/screens/linen-support-screen";

const to = () => screen.queryByRole("combobox", { name: "To" });
const message = () => screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Message" });
const box = () => document.querySelector<HTMLTextAreaElement>("textarea[placeholder^=Press]")!;

/** Starts an email to Ada. The save is still on its way until `fail` is called. */
async function start() {
  let fail!: () => Promise<void>;
  const onCreate = vi.fn(() => new Promise<{ error: string }>((done) => (fail = () => act(async () => done({ error: "No line." })))));
  const onSend = vi.fn();
  render(
    <LinenSupportScreen
      me={{ id: "jo", name: "Jo" }}
      people={[{ id: "jo", name: "Jo" }]}
      customers={[{ id: "ada", name: "Ada Reyes" }]}
      defaultConversations={[{ id: "1", number: "1", customer: "ada", channel: "chat", title: "Old", status: "open", assignee: "jo", createdBy: "jo", parts: [{ id: "p", kind: "customer", at: "2026-12-24T09:00:00Z", text: "Old" }] } as SupportConversation]}
      defaultPage="new"
      now="2026-12-24T10:00:00Z"
      timeZone="UTC"
      onCreate={onCreate}
      onSend={onSend}
    />,
  );
  fireEvent.change(to()!, { target: { value: "Ada" } });
  fireEvent.keyDown(to()!, { key: "Enter" });
  fireEvent.click(screen.getByRole("radio", { name: "Email" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Subject" }), { target: { value: "Your lamp" } });
  fireEvent.change(message(), { target: { value: "Your lamp is here" } });
  await act(async () => void fireEvent.click(screen.getByRole("button", { name: "Start it" })));
  await waitFor(() => expect(box()).toBeTruthy());
  return { onCreate, onSend, fail: () => fail() };
}

/** The form holds what was written, and Start it sends it again. */
async function expectForm(text: string, onCreate: ReturnType<typeof vi.fn>) {
  expect(message().value).toBe(text);
  expect(screen.getByRole("textbox", { name: "Subject" })).toHaveProperty("value", "Your lamp");
  expect(screen.getByRole("radio", { name: "Email" }).getAttribute("aria-checked")).toBe("true");
  expect(document.body.textContent).toContain("Ada Reyes");
  await act(async () => void fireEvent.click(screen.getByRole("button", { name: "Start it" })));
  expect(onCreate).toHaveBeenCalledTimes(2);
  expect(onCreate.mock.lastCall![0]).toMatchObject({ customer: "ada", channel: "email", subject: "Your lamp", parts: [{ text }] });
}

test("the form comes back with what was written when a new conversation fails to start", async () => {
  const { onCreate, fail } = await start();
  await fail();
  expect(screen.getByText("The conversation was not started. No line.", { exact: false })).toBeTruthy();
  await expectForm("Your lamp is here", onCreate);
});

test("an answer sent or typed while it was starting comes back with the first message", async () => {
  const { onCreate, onSend, fail } = await start();
  await act(async () => void fireEvent.change(box(), { target: { value: "It left today" } }));
  await act(async () => void fireEvent.keyDown(box(), { key: "Enter", metaKey: true, ctrlKey: true }));
  await act(async () => void fireEvent.change(box(), { target: { value: "Call me" } }));
  await fail();
  expect(onSend).not.toHaveBeenCalled();
  await waitFor(() => expect(to()).toBeNull());
  await waitFor(() => expect(message().value).toBe("Your lamp is here\n\nIt left today\n\nCall me"));
  await expectForm("Your lamp is here\n\nIt left today\n\nCall me", onCreate);
});

test("you are not pulled away from another page, and the words wait in the next new conversation", async () => {
  const { onCreate, fail } = await start();
  await act(async () => void fireEvent.keyDown(document.body, { key: "j" }));
  await waitFor(() => expect(box()).toBeTruthy());
  await fail();
  expect(to()).toBeNull();
  expect(screen.queryByRole("button", { name: "Start it" })).toBeNull();
  expect(screen.getByText("Your words are kept for a new conversation.", { exact: false })).toBeTruthy();
  await act(async () => void fireEvent.keyDown(document.body, { key: "c" }));
  await expectForm("Your lamp is here", onCreate);
});

test("leaving the form that came back lets the words go", async () => {
  const { fail } = await start();
  await fail();
  fireEvent.click(screen.getAllByRole("button", { name: "Leave it" })[0]);
  await act(async () => void fireEvent.keyDown(document.body, { key: "c" }));
  expect(message().value).toBe("");
  expect(to()).toBeTruthy();
});
