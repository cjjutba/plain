import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { LinenSupportScreen, type LinenSupportScreenProps, type SupportConversation } from "@/components/screens/linen-support-screen";

const press = async (element: Element) => {
  await act(async () => void fireEvent.click(element));
  await act(async () => {});
};
const box = () => document.querySelector<HTMLTextAreaElement>("textarea[placeholder^=Press]")!;
const type = (text: string) => act(async () => void fireEvent.change(box(), { target: { value: text } }));
const next = (key: string) => act(async () => void fireEvent.keyDown(document.body, { key }));

const conversation = (id: string, title: string): SupportConversation => ({
  id,
  number: id,
  customer: "ada",
  channel: "chat",
  title,
  status: "open",
  parts: [{ id: `${id}-1`, kind: "customer", at: "2026-12-24T09:00:00Z", text: title }] as SupportConversation["parts"],
});

function open(more: Partial<LinenSupportScreenProps> = {}) {
  const onSend = vi.fn<NonNullable<LinenSupportScreenProps["onSend"]>>();
  const onUpdate = vi.fn<NonNullable<LinenSupportScreenProps["onUpdate"]>>();
  render(
    <LinenSupportScreen
      me={{ id: "jo", name: "Jo" }}
      people={[{ id: "jo", name: "Jo" }]}
      customers={[{ id: "ada", name: "Ada Reyes" }]}
      defaultConversations={[conversation("1", "Where is my parcel?"), conversation("2", "Can I get a refund?")]}
      defaultPlace="all"
      defaultOpenId="1"
      now="2026-12-24T10:00:00Z"
      timeZone="UTC"
      onSend={onSend}
      onUpdate={onUpdate}
      {...more}
    />
  );
  return { onSend, onUpdate };
}

/* The assistant is beside the conversation only in a wide window. */
const narrow = window.matchMedia;
afterEach(() => void (window.matchMedia = narrow));

test("sending an answer of the assistant keeps what you were writing", async () => {
  window.matchMedia = ((query: string) => ({ matches: query.includes("min-width"), addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
  const { onSend } = open({ defaultTab: "assistant", defaultQuestion: "What do I say?", onAsk: async () => ({ text: "Say this.", draft: "It is on its way." }) });
  await type("My own words");
  /* The row says so once the draft is kept. */
  await screen.findByText("My own words", { selector: ":not(textarea)" });
  await press(await screen.findByRole("button", { name: "Send to Ada" }));
  expect(onSend).toHaveBeenCalledWith("1", expect.objectContaining({ part: expect.objectContaining({ text: "It is on its way." }) }));
  expect(box().value).toBe("My own words");
  await next("j");
  await waitFor(() => expect(box().value).toBe(""));
  await next("k");
  await waitFor(() => expect(box().value).toBe("My own words"));
});

test("Undo after an answer that closed the conversation says that the answer stays sent", async () => {
  const { onSend, onUpdate } = open();
  await type("Here you go");
  await act(async () => void fireEvent.keyDown(box(), { key: "Enter", metaKey: true, ctrlKey: true, shiftKey: true }));
  await press(await screen.findByRole("button", { name: /^Undo/ }));
  expect(onSend).toHaveBeenCalledTimes(1);
  expect(onUpdate).toHaveBeenLastCalledWith(["1"], { status: "open", snoozedUntil: null }, undefined);
  expect(screen.getAllByText(/The answer stays sent/).length).toBeGreaterThan(0);
  expect(box().value).toBe("");
});

test("an answer that was sent is no draft any more", async () => {
  const { onSend } = open();
  await type("Here you go");
  await screen.findByText("Here you go", { selector: ":not(textarea)" });
  await act(async () => void fireEvent.keyDown(box(), { key: "Enter", metaKey: true, ctrlKey: true }));
  expect(onSend).toHaveBeenCalledTimes(1);
  await next("j");
  await next("k");
  expect(box().value).toBe("");
});
