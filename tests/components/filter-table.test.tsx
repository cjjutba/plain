import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { FilterTable, type Issue } from "@/components/blocks/filter-table";
import { Toaster } from "@/components/ui/toast";

const ISSUES: Issue[] = [1, 2, 3].map((n) => ({ id: `T-${n}`, title: `Issue ${n}`, status: "open", assignee: "Ana Cruz", updated: "2026-01-02" }));
const row = (title: string) => within(screen.getByRole("cell", { name: title }).closest("tr")!);
const titles = () => screen.queryAllByRole("cell", { name: /^Issue \d$/ }).map((cell) => cell.textContent);
const tick = (user: ReturnType<typeof userEvent.setup>, title: string) => user.click(row(title).getByRole("checkbox"));

test("an empty table says so and has nothing to tick", () => {
  render(<FilterTable />);
  expect(screen.getByText("No issues yet.")).toBeTruthy();
  expect(screen.queryByRole("checkbox")).toBeNull();
});

test("each ticked row is saved on its own, and only the one that fails goes back", async () => {
  const user = userEvent.setup();
  const onUpdate = vi.fn(async (id: string) => (id === "T-2" ? { error: "It is locked." } : undefined));
  render(
    <>
      <FilterTable defaultIssues={ISSUES} onUpdate={onUpdate} />
      <Toaster />
    </>,
  );
  await tick(user, "Issue 1");
  await tick(user, "Issue 2");
  await user.click(screen.getByRole("button", { name: "Mark as done" }));
  await screen.findByText("1 issue not changed");
  expect(onUpdate.mock.calls).toEqual([
    ["T-1", { status: "done" }],
    ["T-2", { status: "done" }],
  ]);
  expect(row("Issue 1").getByText("Done")).toBeTruthy();
  expect(row("Issue 2").getByText("Open")).toBeTruthy();
});

test("Undo brings deleted rows back where they were and tells the app", async () => {
  const user = userEvent.setup();
  const [onDelete, onRestore] = [vi.fn(async () => {}), vi.fn(async () => {})];
  render(
    <>
      <FilterTable defaultIssues={ISSUES} onDelete={onDelete} onRestore={onRestore} />
      <Toaster />
    </>,
  );
  await tick(user, "Issue 2");
  await user.click(screen.getByRole("button", { name: "Delete" }));
  expect(titles()).toEqual(["Issue 1", "Issue 3"]);
  expect(onDelete).toHaveBeenCalledWith(["T-2"]);
  await user.click(await screen.findByRole("button", { name: "Undo" }));
  expect(titles()).toEqual(["Issue 1", "Issue 2", "Issue 3"]);
  await waitFor(() => expect(onRestore).toHaveBeenCalledWith([ISSUES[1]]));
});

test("a delete that can't be undone asks first, and one that fails comes back", async () => {
  const user = userEvent.setup();
  let fail!: (why: Error) => void;
  const onDelete = vi.fn(() => new Promise<void>((_, no) => (fail = no)));
  render(<FilterTable defaultIssues={ISSUES} onDelete={onDelete} />);
  await tick(user, "Issue 2");
  await user.click(screen.getByRole("button", { name: "Delete" }));
  expect(onDelete).not.toHaveBeenCalled();
  await user.click(within(screen.getByRole("alertdialog", { name: "Delete 1 issue?" })).getByRole("button", { name: "Delete" }));
  await waitFor(() => expect(titles()).toEqual(["Issue 1", "Issue 3"]));
  await act(async () => fail(new Error("500")));
  expect(titles()).toEqual(["Issue 1", "Issue 2", "Issue 3"]);
});

test("with only onChange an action hands over the whole list once", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(<FilterTable defaultIssues={ISSUES} onChange={onChange} />);
  await tick(user, "Issue 1");
  await tick(user, "Issue 3");
  await user.click(screen.getByRole("button", { name: "Mark as done" }));
  await waitFor(() => expect(onChange).toHaveBeenCalledOnce());
  expect(onChange.mock.calls[0][0].map((i: Issue) => i.status)).toEqual(["done", "open", "done"]);
});

test("a ticked row that left the list is not counted", async () => {
  const user = userEvent.setup();
  const { rerender } = render(<FilterTable issues={ISSUES} onUpdate={() => {}} />);
  await tick(user, "Issue 1");
  await tick(user, "Issue 2");
  rerender(<FilterTable issues={ISSUES.slice(1)} onUpdate={() => {}} />);
  expect(screen.getByRole("group", { name: "Selected issues" }).textContent).toMatch(/^1 selected(?!, )/);
});

test("a status or a date it does not know does not take the page down", () => {
  render(<FilterTable defaultIssues={[{ ...ISSUES[0], status: "blocked" as never, updated: "" }]} />);
  expect(screen.getByText("blocked")).toBeTruthy();
});

test("rows that come back in another order are still themselves", async () => {
  const user = userEvent.setup();
  const onUpdate = vi.fn(async () => {});
  render(
    <>
      <FilterTable defaultIssues={ISSUES} onDelete={async () => {}} onRestore={async (gone) => [...gone].reverse()} onUpdate={onUpdate} />
      <Toaster />
    </>,
  );
  await tick(user, "Issue 1");
  await tick(user, "Issue 2");
  await user.click(screen.getByRole("button", { name: "Delete" }));
  const said = (await screen.findByText("2 issues deleted")).closest<HTMLElement>("[data-sonner-toast]")!;
  await user.click(within(said).getByRole("button", { name: "Undo" }));
  await screen.findByText("Issue 1");
  await act(async () => {});
  await tick(user, "Issue 1");
  expect(row("Issue 1").getByRole("checkbox").getAttribute("aria-checked")).toBe("true");
  expect(row("Issue 2").getByRole("checkbox").getAttribute("aria-checked")).toBe("false");
  await user.click(screen.getByRole("button", { name: "Mark as done" }));
  expect(onUpdate).toHaveBeenCalledWith("T-1", { status: "done" });
});
