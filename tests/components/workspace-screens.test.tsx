import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { ApricotTableScreen } from "@/components/screens/apricot-table-screen";
import { CharcoalTimelineScreen, type TimelineTask } from "@/components/screens/charcoal-timeline-screen";
import { CounterOrdersScreen, type Order } from "@/components/screens/counter-orders-screen";
import { PaperDocsScreen } from "@/components/screens/paper-docs-screen";
import { PastelCalendarScreen } from "@/components/screens/pastel-calendar-screen";
import { PlumChatScreen } from "@/components/screens/plum-chat-screen";
import { RecordCrmScreen } from "@/components/screens/record-crm-screen";
import { StoneFilesScreen } from "@/components/screens/stone-files-screen";
import { ThreadIssueScreen } from "@/components/screens/thread-issue-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const soon = () => act(async () => void (await new Promise((yes) => setTimeout(yes, 20))));
/* jsdom has none, and the box of the chat calls it when it starts. */
document.execCommand ??= () => false;
document.queryCommandState ??= () => false;

const press = async (el: Element) => {
  await act(async () => void fireEvent.click(el));
  await soon();
};

/* ------------------------------------------------------------ Calendar */

async function typeEvent(words: string) {
  const onCreateEvent = vi.fn();
  render(<PastelCalendarScreen me={{ id: "jo", name: "Jo" }} people={[{ id: "jose", name: "José Lima" }, { id: "plus", name: "C++ guild" }]} now="2026-12-15T10:00" calendars={[{ id: "work", name: "Work", tone: "blue" }]} onCreateEvent={onCreateEvent} />, { wrapper: TooltipProvider });
  const box = screen.getByLabelText("Add an event or a todo in plain words");
  await act(async () => void fireEvent.change(box, { target: { value: words } }));
  await act(async () => void fireEvent.keyDown(box, { key: "Enter" }));
  await soon();
  return onCreateEvent.mock.calls[0]?.[0];
}

test.each([
  ["Party fri 10pm to 1am", "2026-12-18T22:00", "2026-12-19T01:00"],
  ["Party fri 10 to 1am", "2026-12-18T22:00", "2026-12-19T01:00"],
  ["Brunch fri 11 to 1pm", "2026-12-18T11:00", "2026-12-18T13:00"],
  ["Work fri 9 to 5pm", "2026-12-18T09:00", "2026-12-18T17:00"],
])("the calendar reads %s", async (words, start, end) => {
  expect(await typeEvent(words)).toMatchObject({ start, end });
});

test("a guest with an accent in the name is found, and signs in a name do no harm", async () => {
  expect(await typeEvent("Lunch with José fri 1pm")).toMatchObject({ guests: [expect.objectContaining({ who: "jose" })] });
});

/* ------------------------------------------------------------ Timeline */

test("a task that waits for two others is moved past the later one", async () => {
  const day = (n: number) => `2026-12-${String(n).padStart(2, "0")}`;
  const task = (id: string, start: number, due: number, after?: string[]): TimelineTask => ({ id, name: id, sectionId: "now", start: day(start), due: day(due), after });
  const onTaskUpdate = vi.fn();
  render(
    <CharcoalTimelineScreen
      project={{ id: "p", name: "Site" }}
      today={day(1)}
      defaultSections={[{ id: "now", title: "Now" }]}
      defaultTasks={[task("a", 1, 2), task("b", 2, 5, ["a"]), task("c", 2, 6, ["a"]), task("d", 6, 7, ["b", "c"])]}
      defaultSettings={{ shift: "clash" }}
      onTaskUpdate={onTaskUpdate}
    />,
    { wrapper: TooltipProvider },
  );
  const bar = document.querySelector('[data-open="a"]')!;
  await act(async () => void fireEvent.keyDown(bar, { key: "ArrowRight", altKey: true }));
  await soon();
  const last = Object.fromEntries(onTaskUpdate.mock.calls.map(([id, values]) => [id, values]));
  expect(last.d).toMatchObject({ start: day(9), due: day(10) });
});

/* ---------------------------------------------------------------- Chat */

const CHAT = {
  me: "jo",
  now: "2026-12-22T15:00:00Z",
  people: [{ id: "jo", name: "Jo Rivera" }, { id: "mara", name: "Mara Lind" }],
  channels: [{ id: "all", name: "all", kind: "channel" as const, people: ["jo", "mara"] }],
};

test("Send now sends nothing when the message could not be taken off the list", async () => {
  const onSend = vi.fn();
  render(<PlumChatScreen {...CHAT} defaultView="drafts" scheduled={[{ id: "s", channel: "all", text: "Later", at: "2026-12-23T09:00:00Z" }]} onSchedule={vi.fn()} onSend={onSend} onUnschedule={async () => ({ error: "No" })} />);
  const [, scheduled] = screen.getAllByRole("tab").filter((tab) => /drafts|scheduled/i.test(tab.textContent ?? ""));
  if (scheduled) await act(async () => void fireEvent.mouseDown(scheduled));
  await press(screen.getByRole("button", { name: "Send now" }));
  expect(onSend).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Send now" })).toBeTruthy();
});

test("a message in a new conversation waits for the id from the server", async () => {
  let made: (room: { id: string }) => void = () => {};
  const onSend = vi.fn();
  render(<PlumChatScreen {...CHAT} defaultView="new" onSend={onSend} onCreateChannel={() => new Promise((yes) => void (made = yes))} />);
  await act(async () => void fireEvent.change(screen.getByRole("combobox"), { target: { value: "Mara" } }));
  await press(screen.getByRole("option", { name: /Mara Lind/ }));
  const box = screen.getByRole("textbox", { name: /Message/ });
  box.textContent = "Hello";
  await act(async () => void fireEvent.input(box));
  await act(async () => void fireEvent.keyDown(box, { key: "Enter" }));
  await soon();
  expect(onSend).not.toHaveBeenCalled();
  expect(screen.getByText("Hello")).toBeTruthy();
  await act(async () => made({ id: "server-id" }));
  await soon();
  expect(onSend).toHaveBeenCalledWith(expect.objectContaining({ channel: "server-id", text: "Hello" }));
  expect(screen.getByText("Hello")).toBeTruthy();
});

/* -------------------------------------------------------------- Orders */

test("the words of an edited comment stay in the box when they could not be saved", async () => {
  const order: Order = { id: "o", number: "#1", date: "2026-12-24T09:00:00", lines: [], events: [{ id: "e", date: "2026-12-24T09:10:00", who: "jo", comment: "Old words" }] };
  render(<CounterOrdersScreen me={{ id: "jo", name: "Jo" }} staff={[{ id: "jo", name: "Jo" }]} now="2026-12-24T10:00:00" defaultOrders={[order]} defaultPlace={{ page: "order", id: "o" }} onUpdate={async () => ({ error: "No" })} />, { wrapper: TooltipProvider });
  await act(async () => void fireEvent.keyDown(screen.getByRole("button", { name: "More for this comment" }), { key: "Enter" }));
  await press(await screen.findByRole("menuitem", { name: "Edit" }));
  const box = screen.getByRole("textbox", { name: "Edit comment" });
  await act(async () => void fireEvent.change(box, { target: { value: "New words" } }));
  await press(within(box.closest("article")!).getByRole("button", { name: /save|post/i }));
  expect(screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Edit comment" }).value).toBe("New words");
});

/* --------------------------------------------------------------- Files */

test("Undo on the message is not run a second time by the keys", async () => {
  const onRestore = vi.fn();
  const items = ["a", "b"].map((id) => ({ id, name: `${id}.txt`, kind: "doc" as const, modified: "2026-12-20T10:00", by: "jo" }));
  render(<StoneFilesScreen items={items as never} people={[{ id: "jo", name: "Jo" }] as never} me="jo" now="2026-12-24T10:00" onDelete={vi.fn()} onRestore={onRestore} />, { wrapper: TooltipProvider });
  const row = document.querySelector('[data-id="a"]')!;
  for (const key of ["Home", "Delete", "Delete"]) {
    await act(async () => void fireEvent.keyDown(key === "Home" ? row : document.body, { key }));
    await soon();
  }
  await press(screen.getByRole("button", { name: "Undo" }));
  await act(async () => void fireEvent.keyDown(document.body, { key: "z", ctrlKey: true }));
  await soon();
  expect(onRestore.mock.calls).toEqual([[["b"]], [["a"]]]);
});

/* ----------------------------------------------------------------- CRM */

test("a task has no delete button without its callback, and undo opens it again", async () => {
  const onTaskSave = vi.fn();
  render(<RecordCrmScreen me={{ id: "jo", name: "Jo" } as never} members={[{ id: "jo", name: "Jo" }] as never} now="2026-12-24T10:00:00" defaultPlace={{ page: "tasks" } as never} tasks={[{ id: "t", text: "Call them", who: "jo" }] as never} onTaskSave={onTaskSave} />, { wrapper: TooltipProvider });
  expect(screen.queryByRole("button", { name: "Delete Call them" })).toBeNull();
  await press(screen.getByRole("checkbox", { name: "Done: Call them" }));
  await act(async () => void fireEvent.keyDown(document.body, { key: "z", ctrlKey: true }));
  await soon();
  expect(onTaskSave).toHaveBeenLastCalledWith(expect.objectContaining({ id: "t", done: false }));
});

/* ------------------------------------------------------------ Table */

test("two edits of one cell that both fail go back to what was saved", async () => {
  const answers: ((answer: { error: string }) => void)[] = [];
  const onUpdateRecords = vi.fn(() => new Promise<{ error: string }>((yes) => void answers.push(yes)));
  render(
    <ApricotTableScreen
      tables={[{ id: "t", name: "Pots", fields: [{ id: "n", name: "Name", type: "text" }, { id: "c", name: "Glaze", type: "text" }], views: [{ id: "v", name: "All", kind: "grid" }], records: [{ id: "r", values: { n: "Bowl", c: "red" } }] }]}
      defaultRecord="r"
      onUpdateRecords={onUpdateRecords}
    />,
    { wrapper: TooltipProvider },
  );
  await soon();
  const box = () => within(screen.getByRole("dialog")).getByLabelText<HTMLInputElement>("Glaze");
  for (const value of ["green", "blue"]) {
    await act(async () => void fireEvent.focus(box()));
    await act(async () => void fireEvent.change(box(), { target: { value } }));
    await act(async () => void fireEvent.blur(box()));
    await soon();
  }
  expect(box().value).toBe("blue");
  await act(async () => answers[0]({ error: "No" }));
  await soon();
  expect(box().value).toBe("blue");
  await act(async () => answers[1]({ error: "No" }));
  await soon();
  expect(onUpdateRecords).toHaveBeenCalledTimes(2);
  expect(box().value).toBe("red");
});

/* ------------------------------------------------------------ Pages */

test("the pages inside a page that is deleted for good go with it", async () => {
  const page = (id: string, more = {}) => ({ id, title: id, blocks: [], space: "private", editedAt: "2026-12-01T10:00:00Z", ...more });
  const onPageDelete = vi.fn();
  render(<PaperDocsScreen now="2026-12-15T10:00:00Z" pages={[page("Home"), page("Old", { trashed: true }), page("Child", { parent: "Old" })]} onPageChange={vi.fn()} onPageDelete={onPageDelete} />, { wrapper: TooltipProvider });
  await press(screen.getByRole("button", { name: "Trash" }));
  await press(screen.getByRole("button", { name: "Delete Old for good" }));
  await press(within(screen.getByRole("dialog", { name: "Delete this page for good?" })).getByRole("button", { name: "Delete page" }));
  expect(onPageDelete).toHaveBeenCalledWith("Old");
  expect(document.body.textContent).not.toContain("Child");
});

/* ------------------------------------------------------------ One of a repeating event */

async function moveOne(answers: { update?: () => unknown; create?: () => unknown }) {
  const onUpdateEvent = vi.fn(answers.update as () => void);
  const onCreateEvent = vi.fn(answers.create as () => void);
  render(
    <PastelCalendarScreen
      now="2026-12-15T10:00"
      calendars={[{ id: "work", name: "Work", tone: "blue" }]}
      events={[{ id: "e", title: "Standup", calendar: "work", start: "2026-12-14T09:00", end: "2026-12-14T10:00", repeat: "day" }]}
      onUpdateEvent={onUpdateEvent}
      onCreateEvent={onCreateEvent}
      onDeleteEvent={vi.fn()}
    />,
    { wrapper: TooltipProvider },
  );
  await soon();
  const shown = () => document.querySelectorAll("[data-entry]").length;
  const before = shown();
  const entry = document.querySelector<HTMLElement>('[data-entry*="2026-12-16"]')!;
  entry.focus();
  await act(async () => void fireEvent.keyDown(entry, { key: "ArrowDown", altKey: true }));
  await soon();
  return { onUpdateEvent, onCreateEvent, before, after: shown() };
}

test("a day of a repeating event comes back when its new time could not be saved", async () => {
  const { onUpdateEvent, before, after } = await moveOne({ create: () => ({ error: "No" }) });
  expect(onUpdateEvent.mock.calls).toEqual([["e", { skip: ["2026-12-16"] }], ["e", { skip: undefined }]]);
  expect(after).toBe(before);
});

test("nothing new is made when the day could not be taken out of a repeating event", async () => {
  const { onCreateEvent, before, after } = await moveOne({ update: () => ({ error: "No" }) });
  expect(onCreateEvent).not.toHaveBeenCalled();
  expect(after).toBe(before);
});

test("one day of a repeating event moves when both are saved", async () => {
  const { onUpdateEvent, onCreateEvent, before, after } = await moveOne({ create: () => ({ id: "server" }) });
  expect(onUpdateEvent).toHaveBeenCalledTimes(1);
  expect(onCreateEvent).toHaveBeenCalledTimes(1);
  expect(after).toBe(before);
});

/* ------------------------------------------------------------ Issues */

test("a new issue opens under the id from the server", async () => {
  render(<ThreadIssueScreen issues={[]} me={{ id: "jo", login: "jo", name: "Jo" }} defaultView="new" onCreateIssue={(issue) => ({ ...issue, id: "server" })} onUpdateIssue={vi.fn()} />, { wrapper: TooltipProvider });
  await act(async () => void fireEvent.change(screen.getByPlaceholderText("Title"), { target: { value: "Door sticks" } }));
  await press(screen.getAllByRole("button", { name: /^create/i })[0]);
  await soon();
  expect(document.body.textContent).not.toContain("This issue is not here");
  expect(screen.getByRole("heading", { name: /Door sticks/ })).toBeTruthy();
});
