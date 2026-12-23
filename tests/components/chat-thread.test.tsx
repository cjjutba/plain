import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { AgentSteps } from "@/components/blocks/agent-steps";
import { ChatThread } from "@/components/blocks/chat-thread";

test("with no messages it only says how to start", () => {
  render(<ChatThread />);
  expect(screen.getByRole("log").textContent).toBe("Ask something to start.");
});

test("agent steps with no steps draw nothing", () => {
  expect(render(<AgentSteps />).container.innerHTML).toBe("");
});

test("a reply that never came can be asked for again", async () => {
  const user = userEvent.setup();
  const onRetry = vi.fn();
  const messages = [{ id: "1", role: "user" as const, text: "Hello" }];
  const { rerender } = render(<ChatThread messages={messages} error="The model is busy." onRetry={onRetry} />);
  expect(screen.getByRole("alert").textContent).toBe("The model is busy.");
  await user.click(screen.getByRole("button", { name: "Try again" }));
  expect(onRetry).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(screen.getByRole("region", { name: "Conversation" }));
  /* While the next one is on its way there is nothing to retry. */
  rerender(<ChatThread messages={messages} busy error="The model is busy." onRetry={onRetry} />);
  expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
  expect(screen.queryByText("The model is busy.")).toBeNull();
  /* Stopped before a word came. */
  rerender(<ChatThread messages={messages} onRetry={onRetry} />);
  expect(screen.getAllByRole("button", { name: "Try again" })).toHaveLength(1);
});

test("a message with only a file has no empty bubble", () => {
  const { container } = render(<ChatThread messages={[{ id: "1", role: "user", text: "", files: [new File(["a"], "log.txt")] }]} />);
  expect(screen.getByRole("list", { name: "Attached files" }).textContent).toBe("log.txt");
  expect(container.querySelector("p")).toBeNull();
});

test("the hidden text of a message stays inside the part that scrolls", () => {
  render(<ChatThread messages={[{ id: "1", role: "user", text: "Hello" }]} />);
  expect(screen.getByText("You said").closest(".relative")).toBe(screen.getByRole("region", { name: "Conversation" }));
});
