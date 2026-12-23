import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { Comments } from "@/components/blocks/comments";
import { BoardScreen } from "@/components/screens/board-screen";
import { IssueDetailScreen } from "@/components/screens/issue-detail-screen";
import { IssuesScreen } from "@/components/screens/issues-screen";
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
    <IssueDetailScreen defaultIssue={issue} defaultHistory={history} onComment={() => new Promise<typeof saved>((done) => (answer = () => done(saved)))} />
  );
  const { rerender } = render(page([]), { wrapper: TooltipProvider });
  await user.type(screen.getByRole("textbox", { name: /comment/i }), "Looks good");
  await user.click(screen.getByRole("button", { name: /^comment/i }));
  rerender(page([saved]));
  await act(async () => answer());
  expect(screen.getAllByText("Looks good")).toHaveLength(1);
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

const ISSUE = { id: "T-1", title: "Export fails", status: "open" as const, assignee: "Ana Cruz", updated: "2026-01-02" };
type Sent = { id: string; issue: string; who: string; text: string; time: string };
const SCREENS: [string, (comments: Sent[], onComment: () => Promise<void>) => React.ReactNode][] = [
  ["issue", (comments, onComment) => <IssueDetailScreen defaultIssue={{ id: "T-1", title: "Export fails", fields: [] }} defaultHistory={comments} onComment={onComment} />],
  ["issues", (comments, onComment) => <IssuesScreen defaultIssues={[ISSUE]} defaultOpenId="T-1" defaultComments={comments} onComment={onComment} />],
  ["board", (comments, onComment) => <BoardScreen defaultIssues={[ISSUE]} defaultOpenId="T-1" defaultComments={comments} onComment={onComment} />],
];

test.each(SCREENS)("on the %s screen a comment shows once when the callback answers nothing", async (_, page) => {
  const user = userEvent.setup();
  let done = () => {};
  const onComment = () => new Promise<void>((yes) => (done = yes));
  const old = { id: "c0", issue: "T-1", who: "You", text: "Same words", time: "Yesterday" };
  const { rerender } = render(page([old], onComment), { wrapper: TooltipProvider });
  const send = async () => {
    await user.type(screen.getByRole("textbox", { name: "Write a comment" }), "Same words");
    await user.click(screen.getByRole("button", { name: "Comment" }));
  };
  /* The new list comes first. */
  await send();
  rerender(page([old, { ...old, id: "c1", time: "Now" }], onComment));
  await act(async () => done());
  expect(screen.getAllByText("Same words", { selector: "p" })).toHaveLength(2);
  /* No new list. */
  await send();
  await act(async () => done());
  expect(screen.getAllByText("Same words", { selector: "p" })).toHaveLength(3);
});

test("the same words sent twice show twice when the server tells them apart", async () => {
  const user = userEvent.setup();
  const answers: ((saved: { id: string }) => void)[] = [];
  const onComment = () => new Promise<{ id: string }>((done) => void answers.push(done));
  const second = { ...ISSUE, id: "T-2", title: "Import fails" };
  render(<IssuesScreen defaultIssues={[ISSUE, second]} defaultOpenId="T-1" onComment={onComment} />, { wrapper: TooltipProvider });
  const send = async () => {
    await user.type(screen.getByRole("textbox", { name: "Write a comment" }), "+1");
    await user.click(screen.getByRole("button", { name: "Comment" }));
  };
  await send();
  /* Another issue and back gives an empty box while the first is still being sent. */
  await user.click(screen.getByRole("button", { name: "Next" }));
  await user.click(screen.getByRole("button", { name: "Previous" }));
  await send();
  await act(async () => answers[0]({ id: "c1" }));
  await act(async () => answers[1]({ id: "c2" }));
  expect(screen.getAllByText("+1", { selector: "p" })).toHaveLength(2);
});

test("the count beside Activity is the comments and the changes, and is read apart from the title", () => {
  const history = [
    { id: "h1", who: "Ana Cruz", did: "closed it", time: "2h" },
    { id: "h2", who: "Ben Lim", text: "Thanks", time: "1h" },
  ];
  render(<IssueDetailScreen defaultIssue={{ id: "T-1", title: "Export fails", fields: [] }} defaultHistory={history} defaultTasks={[{ id: "t", title: "Write a test", done: true }]} />, { wrapper: TooltipProvider });
  expect(screen.getByRole("heading", { name: "Activity 2" }).textContent).toBe("Activity 2");
  expect(screen.getByRole("heading", { name: /^Tasks/ }).textContent).toBe("Tasks 1 of 1");
  expect(screen.getByText("closed it", { exact: false }).textContent).toBe("Ana Cruz closed it 2h");
});
