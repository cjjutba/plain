import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { ChatComposer } from "@/components/blocks/chat-composer";

const box = () => screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Message" });

test("with nothing but onSend there is no made-up model or prompt", () => {
  render(<ChatComposer onSend={() => {}} />);
  expect(screen.getAllByRole("button").map((button) => button.getAttribute("aria-label"))).toEqual(["Attach files", "Send"]);
});

test("a message that was not sent comes back with its files", async () => {
  const user = userEvent.setup();
  let fail: (error: Error) => void = () => {};
  const onSend = vi.fn(() => new Promise<void>((_, reject) => (fail = reject)));
  const { container } = render(<ChatComposer onSend={onSend} />);
  await user.upload(container.querySelector<HTMLInputElement>("input[type=file]")!, new File(["a"], "log.txt"));
  await user.type(box(), "What broke?");
  await user.click(screen.getByRole("button", { name: "Send" }));
  expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ text: "What broke?", files: [expect.objectContaining({ name: "log.txt" })] }));
  expect(box().value).toBe("");
  expect(screen.queryByText("log.txt")).toBeNull();
  await user.type(box(), "And why?");
  await act(async () => fail(new Error("500")));
  expect(box().value).toBe("What broke?\n\nAnd why?");
  expect(screen.getByText("log.txt")).toBeTruthy();
  expect(screen.getByRole("status").textContent).toMatch(/not sent/);
});

test("an answer with an error gives the message back too, but stopping it does not", async () => {
  const user = userEvent.setup();
  let answer: (value: { error: string }) => void = () => {};
  const onSend = () => new Promise<{ error: string }>((done) => (answer = done));
  const { rerender } = render(<ChatComposer onSend={onSend} onStop={() => {}} />);
  await user.type(box(), "Hello");
  await user.click(screen.getByRole("button", { name: "Send" }));
  await act(async () => answer({ error: "You have no credits left." }));
  expect(box().value).toBe("Hello");
  expect(screen.getByRole("status").textContent).toBe("You have no credits left.");
  await user.click(screen.getByRole("button", { name: "Send" }));
  rerender(<ChatComposer busy onSend={onSend} onStop={() => {}} />);
  await user.click(screen.getByRole("button", { name: "Stop" }));
  await act(async () => answer({ error: "Aborted" }));
  expect(box().value).toBe("");
});

test("models that load later still have one selected", async () => {
  const user = userEvent.setup();
  const onSend = vi.fn();
  const { rerender } = render(<ChatComposer onSend={onSend} />);
  rerender(<ChatComposer onSend={onSend} models={[{ id: "fast", name: "Fast", hint: "Right away" }]} />);
  expect(screen.getByRole("button", { name: /^Model:\s*Fast$/ })).toBeTruthy();
  await user.type(box(), "Hi");
  await user.click(screen.getByRole("button", { name: "Send" }));
  await waitFor(() => expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ model: "fast" })));
});

test("files that come back never make more than one message can have", async () => {
  const user = userEvent.setup();
  let fail: (error: Error) => void = () => {};
  const { container } = render(<ChatComposer onSend={() => new Promise<void>((_, reject) => (fail = reject))} />);
  const picker = container.querySelector<HTMLInputElement>("input[type=file]")!;
  const files = (name: string, count: number) => Array.from({ length: count }, (_, n) => new File(["a"], `${name}${n}.txt`));
  await user.upload(picker, files("first", 4));
  await user.click(screen.getByRole("button", { name: "Send" }));
  await user.upload(picker, files("later", 3));
  await act(async () => fail(new Error("500")));
  expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["first0.txt", "first1.txt", "first2.txt", "first3.txt", "later0.txt"]);
  expect(screen.getByRole("status").textContent).toMatch(/not sent.*up to 5 files, so the last 2 you added are not in it/);
});
