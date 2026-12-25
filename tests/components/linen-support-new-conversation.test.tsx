import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { LinenSupportScreen, type LinenSupportScreenProps, type SupportConversation } from "@/components/screens/linen-support-screen";

const box = () => document.querySelector<HTMLTextAreaElement>("textarea[placeholder^=Press]")!;
const type = (text: string) => act(async () => void fireEvent.change(box(), { target: { value: text } }));

/* The assistant is beside the conversation only in a wide window. */
const narrow = window.matchMedia;
afterEach(() => void (window.matchMedia = narrow));

/** Starts a conversation with Ada. The server gives it its own id when `answer` is called. */
async function start(more: Partial<LinenSupportScreenProps> = {}) {
  let answer!: (saved: { id: string } | { error: string }) => void;
  const onCreate = vi.fn(() => new Promise<{ id: string } | { error: string }>((done) => (answer = done)));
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
      {...more}
    />
  );
  const to = screen.getByRole("combobox", { name: "To" });
  fireEvent.change(to, { target: { value: "Ada" } });
  fireEvent.keyDown(to, { key: "Enter" });
  fireEvent.change(document.querySelector("textarea")!, { target: { value: "Your lamp is here" } });
  await act(async () => void fireEvent.click(screen.getByRole("button", { name: "Start it" })));
  await waitFor(() => expect(box()).toBeTruthy());
  return { onSend, answer: (saved: { id: string }) => act(async () => answer(saved)) };
}

test("what is being typed in a new conversation stays when the server gives it an id", async () => {
  const { onSend, answer } = await start();
  await type("One more thing");
  act(() => box().focus());
  const before = box();
  await answer({ id: "server-7" });
  expect(box().value).toBe("One more thing");
  expect(box()).toBe(before);
  expect(document.activeElement).toBe(before);

  await act(async () => void fireEvent.keyDown(box(), { key: "Enter", metaKey: true, ctrlKey: true }));
  expect(onSend).toHaveBeenCalledWith("server-7", expect.objectContaining({ part: expect.objectContaining({ text: "One more thing" }) }));
  expect(box().value).toBe("");
});

test("a draft that was left in a new conversation is there after it got its id", async () => {
  const { answer } = await start();
  await type("One more thing");
  /* The row says so once the draft is kept. */
  await screen.findByText("One more thing", { selector: ":not(textarea)" });
  await act(async () => void fireEvent.keyDown(document.body, { key: "j" }));
  await waitFor(() => expect(box().value).toBe(""));
  await answer({ id: "server-7" });
  expect(screen.getByText("One more thing", { selector: ":not(textarea)" })).toBeTruthy();
  await act(async () => void fireEvent.keyDown(document.body, { key: "k" }));
  await waitFor(() => expect(box().value).toBe("One more thing"));
});

test("what you asked the assistant about a new conversation stays when it got its id", async () => {
  window.matchMedia = ((query: string) => ({ matches: query.includes("min-width"), addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
  let tell!: (answer: { text: string }) => void;
  const { answer } = await start({ defaultTab: "assistant", onAsk: () => new Promise((done) => (tell = done)) });
  const field = screen.getByRole("textbox", { name: "Ask the assistant" });
  fireEvent.change(field, { target: { value: "What did Ada order?" } });
  await act(async () => void fireEvent.keyDown(field, { key: "Enter" }));
  await answer({ id: "server-7" });
  expect(screen.getByText("What did Ada order?")).toBeTruthy();
  await act(async () => tell({ text: "A lamp." }));
  expect(await screen.findByText("A lamp.")).toBeTruthy();
});
