import { act, fireEvent, render as mount, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

import type { Issue } from "@/components/blocks/issue-table";
import { BoardScreen } from "@/components/screens/board-screen";
import { CalendarScreen, type TeamEvent } from "@/components/screens/calendar-screen";
import { IssueDetailScreen } from "@/components/screens/issue-detail-screen";
import { IssuesScreen } from "@/components/screens/issues-screen";
import { ProjectsScreen, type Project } from "@/components/screens/projects-screen";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { localDay } from "@/lib/block-utils";

const render = (ui: React.ReactNode) =>
  mount(ui, {
    wrapper: ({ children }) => (
      <TooltipProvider>
        {children}
        <Toaster />
      </TooltipProvider>
    ),
  });

const ISSUES: Issue[] = [
  { id: "T-1", title: "First", status: "open", assignee: "Ana Cruz", updated: "2026-01-02" },
  { id: "T-2", title: "Second", status: "open", assignee: "Ben Lim", updated: "2026-01-02" },
];
const PROJECT: Project = { id: "p1", name: "Site", status: "active", lead: "Ana Cruz", people: ["Ana Cruz"], done: 1, total: 2, href: "/projects/p1" };
const ISSUE = { id: "T-1", title: "First", fields: [{ id: "status", label: "Status", value: "open", options: [{ value: "open", label: "Open" }, { value: "done", label: "Done" }] }] };

const { crypto } = globalThis;
afterEach(() => void vi.stubGlobal("crypto", crypto));

/** The Undo of one message. The messages of other tests can still be there. */
const undo = async (message: string) => within((await screen.findByText(message)).closest<HTMLElement>("[data-sonner-toast]")!).getByRole("button", { name: "Undo" });

test.each([
  ["board", <BoardScreen key="b" />],
  ["calendar", <CalendarScreen key="c" />],
  ["issue", <IssueDetailScreen key="d" defaultIssue={{ id: "T-1", title: "First", fields: [] }} />],
  ["issues", <IssuesScreen key="i" />],
  ["projects", <ProjectsScreen key="p" />],
])("the %s screen with no data makes nothing up and offers nothing it can't save", async (_name, ui) => {
  render(ui);
  await act(async () => {});
  expect(document.body.textContent).not.toMatch(/Jo Rivera|Maya|PLN-|Planning|Billing exports|Website/);
  expect(screen.queryByRole("button", { name: /^(New|Add|Edit|Delete|Comment)/ })).toBeNull();
});

test("a new issue keeps the form open until it is saved, and opens with the server's id", async () => {
  vi.stubGlobal("crypto", {});
  const user = userEvent.setup();
  const onCreate = vi.fn().mockResolvedValueOnce({ error: "You have no seats left." }).mockResolvedValueOnce({ id: "T-9" });
  const onChange = vi.fn();
  render(<IssuesScreen defaultIssues={ISSUES} onCreate={onCreate} onChange={onChange} onComment={() => {}} />);
  await user.click(screen.getByRole("button", { name: "New issue" }));
  await user.type(screen.getByRole("textbox", { name: "Title" }), "Third");
  await user.click(screen.getByRole("button", { name: "Create issue" }));
  await screen.findByText("You have no seats left.");
  expect((screen.getByRole("textbox", { name: "Title" }) as HTMLInputElement).value).toBe("Third");
  await user.click(screen.getByRole("button", { name: "Create issue" }));
  await waitFor(() => expect(screen.queryByRole("textbox", { name: "Title" })).toBeNull());
  expect(onCreate).toHaveBeenCalledTimes(2);
  expect(onChange.mock.lastCall![0].map((i: Issue) => i.id)).toEqual(["T-9", "T-1", "T-2"]);
  expect(onChange.mock.lastCall![0][0].updated).toBe(localDay());
  expect(screen.getAllByText("T-9").length).toBeGreaterThan(1);
});

test("undoing a delete shows a restored issue once, also when it got a new id", async () => {
  const user = userEvent.setup();
  render(<IssuesScreen defaultIssues={ISSUES} onDelete={async () => {}} onRestore={async (gone) => gone.map((i) => ({ ...i, id: `${i.id}b` }))} />);
  await user.click(screen.getByRole("checkbox", { name: "Select First" }));
  await user.click(screen.getByRole("button", { name: "Delete" }));
  await waitFor(() => expect(screen.queryByText("First")).toBeNull());
  await user.click(await undo("1 issue deleted"));
  await screen.findByText("T-1b");
  await waitFor(() => expect(screen.getAllByText("First")).toHaveLength(1));
  expect(screen.getAllByRole("row")).toHaveLength(3);
});

test("a move that was not saved goes back on the board screen", async () => {
  const onMove = vi.fn(async () => {
    throw new Error("500");
  });
  render(<BoardScreen defaultIssues={ISSUES} onMove={onMove} />);
  fireEvent.keyDown(screen.getByRole("button", { name: "First" }), { key: "ArrowRight", altKey: true });
  expect(within(screen.getByRole("region", { name: "In progress" })).getByText("First")).toBeTruthy();
  await screen.findByText("First was not moved");
  expect(onMove).toHaveBeenCalledWith("T-1", "progress", null);
  expect(within(screen.getByRole("region", { name: "Open" })).getByText("First")).toBeTruthy();
});

test("a card added on the board screen shows once while it is saved, then has the server's id", async () => {
  const user = userEvent.setup();
  let save!: (value: { id: string }) => void;
  const onCreate = vi.fn(() => new Promise<{ id: string }>((yes) => (save = yes)));
  render(<BoardScreen defaultIssues={ISSUES} me="Ana Cruz" onCreate={onCreate} />);
  await user.click(screen.getByRole("button", { name: "Add to Open" }));
  await user.keyboard("Third{Enter}");
  expect(screen.getAllByText("Third")).toHaveLength(1);
  expect(onCreate).toHaveBeenCalledWith({ title: "Third", status: "open", assignee: "Ana Cruz" });
  await act(async () => save({ id: "T-9" }));
  expect(screen.getByText("T-9")).toBeTruthy();
  expect(screen.getAllByText("Third")).toHaveLength(1);
});

test("issues that load later show on the board screen", () => {
  const { rerender } = render(<BoardScreen defaultIssues={undefined} />);
  rerender(<BoardScreen defaultIssues={ISSUES} />);
  expect(screen.getByText("First")).toBeTruthy();
});

test("archiving the last project does not say there never was one", async () => {
  const user = userEvent.setup();
  const onUpdate = vi.fn(async () => {});
  render(<ProjectsScreen defaultProjects={[PROJECT]} onUpdate={onUpdate} />);
  await user.click(screen.getByRole("button", { name: "Actions for Site" }));
  await user.click(await screen.findByRole("menuitem", { name: "Archive" }));
  expect(await screen.findByText("Every project is archived.")).toBeTruthy();
  expect(screen.queryByText("No projects yet")).toBeNull();
  expect(onUpdate).toHaveBeenCalledWith("p1", { archived: true });
  await user.click(await undo("Site is archived"));
  expect(await screen.findByRole("link", { name: "Site" })).toBeTruthy();
});

test("a project status that was not saved goes back", async () => {
  const user = userEvent.setup();
  render(<ProjectsScreen defaultProjects={[PROJECT]} onUpdate={async () => ({ error: "Only the lead can do that." })} />);
  await user.click(screen.getByRole("button", { name: "Actions for Site" }));
  await user.click(await screen.findByRole("menuitem", { name: "Pause" }));
  await screen.findByText("Only the lead can do that.");
  expect(screen.queryByText("Paused", { selector: "[data-slot=badge]" })).toBeNull();
});

test("a deleted event comes back with Undo, and times with a zone read as the clock says", async () => {
  const user = userEvent.setup();
  const event: TeamEvent = { id: "e1", title: "Call", start: "2026-12-22T01:00:00Z", end: "2026-12-22T02:00:00Z", kind: "meeting" };
  const [onDelete, onRestore] = [vi.fn(async () => {}), vi.fn(async () => {})];
  render(<CalendarScreen defaultEvents={[event]} defaultDate="2026-12-22" defaultView="list" defaultOpenId="e1" timeZone="Asia/Manila" onDelete={onDelete} onRestore={onRestore} />);
  expect(screen.getByText("Tue, Dec 22, 9:00 AM to 10:00 AM")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Delete" }));
  expect(onDelete).toHaveBeenCalledWith("e1");
  await waitFor(() => expect(screen.queryByRole("button", { name: /^Call/ })).toBeNull());
  await user.click(await undo("Call is deleted"));
  expect(await screen.findByRole("button", { name: /^Call/ })).toBeTruthy();
  expect(onRestore).toHaveBeenCalledWith(event);
});

test("a tick that was not saved goes back and says so, and a new task gets the server's id", async () => {
  const user = userEvent.setup();
  const onTaskTick = vi.fn(async () => ({ error: "Try later." }));
  render(<IssueDetailScreen defaultIssue={ISSUE} defaultTasks={[{ id: "1", title: "Write it" }]} onTaskTick={onTaskTick} onTaskAdd={async () => ({ id: "srv" })} />);
  await user.click(screen.getByRole("checkbox", { name: "Write it" }));
  await screen.findByText("Write it was not saved. Try later.");
  expect(screen.getByRole("checkbox", { name: "Write it" }).getAttribute("aria-checked")).toBe("false");
  await user.type(screen.getByRole("textbox", { name: "Add a task" }), "Ship it{Enter}");
  await user.click(await screen.findByRole("checkbox", { name: "Ship it" }));
  await waitFor(() => expect(onTaskTick).toHaveBeenLastCalledWith("srv", true));
});

test("the delete dialog stays open until the issue is gone", async () => {
  const user = userEvent.setup();
  const onDelete = vi.fn().mockResolvedValueOnce({ error: "It is locked." }).mockResolvedValueOnce(undefined);
  render(<IssueDetailScreen defaultIssue={ISSUE} onDelete={onDelete} />);
  await user.click(screen.getByRole("button", { name: "More actions" }));
  await user.click(await screen.findByRole("menuitem", { name: "Delete" }));
  await user.click(await screen.findByRole("button", { name: "Delete issue" }));
  await screen.findByText("It is locked.");
  await user.click(screen.getByRole("button", { name: "Delete issue" }));
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
});

test.each(["grid", "list"] as const)("a project with a status this kit does not know shows it as it is (%s)", (view) => {
  render(<ProjectsScreen defaultProjects={[{ ...PROJECT, status: "blocked" as never }]} defaultView={view} onUpdate={() => {}} />);
  expect(screen.getByText("blocked")).toBeTruthy();
});

test("a field shows a value that is not one of its options", () => {
  const issue = { ...ISSUE, fields: [{ ...ISSUE.fields[0], value: "triage" }] };
  render(<IssueDetailScreen defaultIssue={issue} onFieldChange={() => {}} />);
  expect(screen.getByRole("combobox", { name: "Status" }).textContent).toBe("triage");
});

test("the focus stays on a new card when the server gives it its id", async () => {
  const user = userEvent.setup();
  let save!: (issue: { id: string }) => void;
  render(<BoardScreen defaultIssues={ISSUES} onCreate={() => new Promise<{ id: string }>((yes) => (save = yes))} onMove={() => {}} />);
  await user.click(screen.getByRole("button", { name: "Add to Open" }));
  await user.keyboard("Third{Enter}");
  act(() => screen.getByRole("button", { name: "Third" }).focus());
  await act(async () => save({ id: "T-9" }));
  expect(screen.getByText("T-9")).toBeTruthy();
  expect(document.activeElement?.textContent).toBe("Third");
});

test("cancelling the delete of an issue gives the focus back to the menu", async () => {
  const user = userEvent.setup();
  render(<IssueDetailScreen defaultIssue={ISSUE} onDelete={() => {}} />);
  await user.click(screen.getByRole("button", { name: "More actions" }));
  await user.click(await screen.findByRole("menuitem", { name: "Delete" }));
  await user.click(await screen.findByRole("button", { name: "Cancel" }));
  await waitFor(() => expect(document.activeElement?.getAttribute("aria-label")).toBe("More actions"));
});

test("a move above a card that was never made is saved without that card", async () => {
  const user = userEvent.setup();
  let fail!: (error: Error) => void;
  const onMove = vi.fn(async () => {});
  render(<BoardScreen defaultIssues={ISSUES} onMove={onMove} onCreate={() => new Promise<never>((_, no) => (fail = no))} />);
  await user.click(screen.getAllByRole("button", { name: /^Add to / })[0]);
  await user.keyboard("Fresh{Enter}");
  await screen.findByRole("button", { name: "Fresh" });
  const open = () => [...screen.getByRole("region", { name: "Open" }).querySelectorAll("[data-open]")].map((card) => card.textContent);
  expect(open()).toEqual(["Fresh", "First", "Second"]);
  fireEvent.keyDown(screen.getByRole("button", { name: "First" }), { key: "ArrowUp", altKey: true });
  expect(open()).toEqual(["First", "Fresh", "Second"]);
  await act(async () => fail(new Error("500")));
  await waitFor(() => expect(onMove).toHaveBeenCalledWith("T-1", "open", "T-2"));
  /* The board shows what was saved: still above the one that was under the new card. */
  expect(open()).toEqual(["First", "Second"]);
});

test("moving a second card while the first is saved keeps both in their place", async () => {
  const saves: (() => void)[] = [];
  const issues = ["A", "B", "C", "D"].map((title) => ({ ...ISSUES[0], id: title, title }));
  render(<BoardScreen defaultIssues={issues} onMove={() => new Promise<void>((yes) => saves.push(yes))} />);
  const open = () => [...screen.getByRole("region", { name: "Open" }).querySelectorAll("[data-open]")].map((card) => card.textContent).join("");
  fireEvent.keyDown(screen.getByRole("button", { name: "C" }), { key: "ArrowUp", altKey: true });
  await act(async () => {});
  fireEvent.keyDown(screen.getByRole("button", { name: "B" }), { key: "ArrowRight", altKey: true });
  expect(open()).toBe("ACD");
  for (const save of saves) {
    await act(async () => save());
    expect(open()).toBe("ACD");
  }
});

test("new data that already has a move in it does not play it twice on the board screen", async () => {
  const saves: (() => void)[] = [];
  const list = (titles: string) => [...titles].map((title) => ({ ...ISSUES[0], id: title, title }));
  const board = (titles: string) => <BoardScreen defaultIssues={list(titles)} onMove={() => new Promise<void>((yes) => saves.push(yes))} />;
  const { rerender } = render(board("ABCD"));
  const open = () => [...screen.getByRole("region", { name: "Open" }).querySelectorAll("[data-open]")].map((card) => card.textContent).join("");
  fireEvent.keyDown(screen.getByRole("button", { name: "C" }), { key: "ArrowUp", altKey: true });
  fireEvent.keyDown(screen.getByRole("button", { name: "B" }), { key: "ArrowDown", altKey: true });
  expect(open()).toBe("ACDB");
  /* The server has the first move, then both, each time before its answer is back. */
  for (const server of ["ACBD", "ACDB"]) {
    rerender(board(server));
    expect(open()).toBe("ACDB");
    await act(async () => saves.shift()!());
    expect(open()).toBe("ACDB");
  }
});

test("a new status from the panel is saved after the moves in that column", async () => {
  const user = userEvent.setup();
  const sent: string[] = [];
  let save!: () => void;
  const issues = ["A", "B", "C"].map((title) => ({ ...ISSUES[0], id: title, title }));
  render(
    <BoardScreen
      defaultIssues={issues}
      defaultOpenId="B"
      onMove={(id, status, before) => (sent.push(`${id} ${status} ${before}`), new Promise<void>((yes) => (save = yes)))}
      onUpdate={(id, values) => void sent.push(`${id} ${values.status}`)}
    />,
  );
  fireEvent.keyDown(screen.getByRole("button", { name: "C" }), { key: "ArrowUp", altKey: true });
  await user.click(screen.getByRole("combobox", { name: "Status" }));
  await user.click(await screen.findByRole("option", { name: "Done" }));
  expect(sent).toEqual(["C open B"]);
  await act(async () => save());
  expect(sent).toEqual(["C open B", "B done"]);
});
