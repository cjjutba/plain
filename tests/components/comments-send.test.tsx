import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { Comments } from "@/components/blocks/comments";
import { IssueDetailScreen } from "@/components/screens/issue-detail-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

test("the focus goes back to the box after a comment is sent", async () => {
  const user = userEvent.setup();
  render(<Comments onSend={async () => {}} />);
  await user.type(screen.getByRole("textbox"), "Looks good");
  await user.click(screen.getByRole("button", { name: /comment/i }));
  await act(async () => {});
  expect(document.activeElement).toBe(screen.getByRole("textbox"));
});

test("a comment shows once when fresh data brings it before the save answers", async () => {
  const user = userEvent.setup();
  let answer = () => {};
  const saved = { id: "c1", who: "Ana Cruz", text: "Looks good", time: "Just now" };
  const issue = { id: "T-1", title: "Export fails", fields: [] };
  const page = (history: (typeof saved)[]) => (
    <IssueDetailScreen issue={issue} defaultHistory={history} onComment={() => new Promise<typeof saved>((done) => (answer = () => done(saved)))} />
  );
  const { rerender } = render(page([]), { wrapper: TooltipProvider });
  await user.type(screen.getByRole("textbox", { name: /comment/i }), "Looks good");
  await user.click(screen.getByRole("button", { name: /^comment/i }));
  rerender(page([saved]));
  await act(async () => answer());
  expect(screen.getAllByText("Looks good")).toHaveLength(1);
});
