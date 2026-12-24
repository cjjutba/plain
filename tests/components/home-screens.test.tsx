import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { AskScreen } from "@/components/screens/ask-screen";
import { ChatScreen } from "@/components/screens/chat-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const wrapper = TooltipProvider;
const MADE_UP = /Jo Rivera|Maya|Acme|Northwind|PLN-|INV-/;

test("with no data the screens make nothing up", () => {
  for (const page of [<AskScreen key="1" onSend={() => {}} />, <ChatScreen key="2" onSend={() => {}} />]) {
    const { unmount } = render(page, { wrapper });
    expect(document.body.textContent).not.toMatch(MADE_UP);
    unmount();
  }
});

test("a refused approval stays open in a chat", async () => {
  const user = userEvent.setup();
  const onDecide = vi.fn().mockRejectedValue(new Error("403"));
  render(<ChatScreen onSend={() => {}} onDecide={onDecide} turns={[{ id: "t1", role: "assistant", text: "Ready.", approval: { title: "Send it?" } }]} />, { wrapper });
  await user.click(screen.getByRole("button", { name: "Allow" }));
  expect(onDecide).toHaveBeenCalledWith("t1", "allowed", false);
  expect((await screen.findByRole("alert")).textContent).toMatch(/not saved/);
  expect(screen.queryByText(/^Allowed/)).toBeNull();
});
