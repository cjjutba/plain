import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { Comments } from "@/components/blocks/comments";

test("the focus goes back to the box after a comment is sent", async () => {
  const user = userEvent.setup();
  render(<Comments onSend={async () => {}} />);
  await user.type(screen.getByRole("textbox"), "Looks good");
  await user.click(screen.getByRole("button", { name: /comment/i }));
  await act(async () => {});
  expect(document.activeElement).toBe(screen.getByRole("textbox"));
});

test("a sent comment stays when someone else's comes in while it is sent", async () => {
  const user = userEvent.setup();
  let answer!: (saved: { id: string }) => void;
  const onSend = () => new Promise<{ id: string }>((done) => (answer = done));
  const { rerender } = render(<Comments onSend={onSend} />);
  await user.type(screen.getByRole("textbox"), "Mine");
  await user.click(screen.getByRole("button", { name: "Comment" }));
  rerender(<Comments defaultItems={[{ id: "x", who: "Ana Cruz", text: "Theirs", time: "Now" }]} onSend={onSend} />);
  await act(async () => answer({ id: "srv" }));
  expect(screen.getByText("Theirs")).toBeTruthy();
  expect(screen.getByText("Mine", { selector: "p" })).toBeTruthy();
});
