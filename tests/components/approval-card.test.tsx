import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { ApprovalCard } from "@/components/blocks/approval-card";

test("with a title alone nothing is made up, and there is nothing to press", () => {
  render(<ApprovalCard title="Run this?" />);
  expect(screen.getByRole("group", { name: "Run this?" }).textContent).toBe("Run this?");
  expect(screen.queryByRole("button")).toBeNull();
});

test("an answer that was not saved leaves the card open", async () => {
  const user = userEvent.setup();
  const onDecide = vi.fn().mockRejectedValueOnce(new Error("500")).mockResolvedValueOnce({ error: "The run has ended." }).mockResolvedValueOnce(undefined);
  render(<ApprovalCard title="Run this?" onDecide={onDecide} />);
  const allow = screen.getByRole("button", { name: "Allow" });
  await user.click(allow);
  expect((await screen.findByRole("alert")).textContent).toBe("Your answer was not saved. Try again.");
  await user.click(allow);
  expect(screen.getByRole("alert").textContent).toBe("The run has ended.");
  await user.click(allow);
  const line = await screen.findByRole("status");
  expect(line.textContent).toBe("Allowed: Run this");
  /* The button is gone, so its focus is on the answer. */
  expect(document.activeElement).toBe(line);
});

test("a long command has to be opened before it can be allowed", async () => {
  const user = userEvent.setup();
  const onDecide = vi.fn();
  render(<ApprovalCard title="Run this?" command={`echo hi${"\n".repeat(30)}rm -rf /`} onDecide={onDecide} />);
  expect(document.body.textContent).not.toContain("rm -rf");
  await user.click(screen.getByRole("button", { name: "Allow" }));
  expect(onDecide).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Show the rest, 19 lines more" }));
  expect(document.body.textContent).toContain("rm -rf /");
  await user.click(screen.getByRole("button", { name: "Allow" }));
  expect(onDecide).toHaveBeenCalledWith("allowed", false);
});

test("characters that do not show are marked", () => {
  const { rerender } = render(<ApprovalCard title="Send it?" command={"open safe\u202Etxt.exe\u00A0now"} details={[{ label: "To", value: "sam@north\u200Bwind.dev" }]} />);
  expect(screen.getAllByText(/^U\+/).map((mark) => mark.textContent)).toEqual(["U+200B", "U+202E", "U+00A0"]);
  expect(screen.getByText(/characters that do not show/)).toBeTruthy();
  /* Emoji, tabs and line breaks are ordinary. */
  rerender(<ApprovalCard title="Send it? 👩‍💻" command={"a\tb\r\nc"} />);
  expect(screen.queryByText(/^U\+/)).toBeNull();
});
