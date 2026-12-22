import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { StatusScreen } from "@/components/screens/status-screen";

test("it renders with nothing passed and makes up no name", () => {
  render(<StatusScreen />);
  expect(screen.getByRole("heading", { name: "This page does not exist" })).toBeTruthy();
  expect(document.body.textContent).not.toContain("Acme");
});

test("asking for access says what came of it", async () => {
  const user = userEvent.setup();
  const onAsk = vi.fn().mockResolvedValueOnce({ error: "You asked already." }).mockResolvedValue(undefined);
  render(<StatusScreen kind="no-access" onAsk={onAsk} />);
  await user.click(screen.getByRole("button", { name: "Ask for access" }));
  await screen.findByText("You asked already.");
  await user.click(screen.getByRole("button", { name: "Ask for access" }));
  await waitFor(() => expect(document.activeElement?.textContent).toContain("We asked the owners."));
});
