import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { ThreadIssueScreen, type ThreadIssue } from "@/components/screens/thread-issue-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const issue = (id: string, number: number, title: string, subIssues?: string[]): ThreadIssue => ({ id, number, title, body: "", state: "open", author: "mei", at: "2026-12-01T09:00:00Z", subIssues });
const FAMILY = [issue("a", 1, "Oldest", ["b"]), issue("b", 2, "Middle", ["c"]), issue("c", 3, "Youngest"), issue("d", 4, "Stranger")];
const show = (items: ThreadIssue[], open: string, onUpdateIssue = vi.fn()) => {
  render(<ThreadIssueScreen issues={items} defaultIssue={open} me={{ id: "mei", login: "mei", name: "Mei" }} onUpdateIssue={onUpdateIssue} onCreateIssue={vi.fn()} now="2026-12-02T09:00:00Z" />, { wrapper: TooltipProvider });
  return onUpdateIssue;
};

test("an issue is not offered as a sub-issue of what is under it, however far down", async () => {
  const user = userEvent.setup();
  const saved = show(FAMILY, "c");
  await user.click(screen.getByRole("button", { name: "More ways to add a sub-issue" }));
  await user.click(await screen.findByRole("menuitem", { name: /existing issue/ }));
  const offered = (await screen.findAllByRole("option")).map((option) => option.textContent);
  expect(offered).toHaveLength(1);
  expect(offered[0]).toContain("Stranger");
  await user.click(screen.getByRole("option"));
  await user.keyboard("{Escape}");
  expect(saved).toHaveBeenCalledWith("c", { subIssues: ["d"] }, expect.anything());
});

test("a loop that was saved before still opens", () => {
  show([issue("a", 1, "Oldest", ["b"]), issue("b", 2, "Middle", ["c"]), issue("c", 3, "Youngest", ["a"])], "c");
  expect(screen.getByRole("heading", { level: 1, name: /Youngest/ })).toBeTruthy();
});
