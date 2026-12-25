import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi, type Mock } from "vitest";

import { CharcoalTimelineScreen, type TimelineTask } from "@/components/screens/charcoal-timeline-screen";
import { MeadowHomeScreen, type HomeTodo } from "@/components/screens/meadow-home-screen";
import { OrchidMailScreen } from "@/components/screens/orchid-mail-screen";
import { PaperDocsScreen } from "@/components/screens/paper-docs-screen";
import { PastelCalendarScreen, type PastelTodo } from "@/components/screens/pastel-calendar-screen";
import { RainbowProjectsScreen } from "@/components/screens/rainbow-projects-screen";
import { StoneFilesScreen, type StoneFilesItem } from "@/components/screens/stone-files-screen";
import { ThreadIssueScreen } from "@/components/screens/thread-issue-screen";
import { VioletAnalyticsScreen } from "@/components/screens/violet-analytics-screen";
import { WallpaperBoardScreen, type BoardList, type WallpaperBoard, type WallpaperCard } from "@/components/screens/wallpaper-board-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

/* What a person takes away has to reach the server. JSON leaves out undefined, so it goes as null. */

const NOW = "2026-12-16T10:30:00Z";
/** The last values a callback got, as they arrive on a server. */
const arrived = (save: Mock, at = 1) => JSON.parse(JSON.stringify(save.mock.lastCall![at]));
const show = (ui: React.ReactElement) => {
  render(ui, { wrapper: TooltipProvider });
  return userEvent.setup();
};

const board: WallpaperBoard = { id: "b", title: "Shop" };
const list: BoardList = { id: "l", title: "Ideas" };
const card: WallpaperCard = { id: "c", listId: "l", title: "Lamp" };

test("wallpaper board: a cover is taken away", async () => {
  const onCardUpdate = vi.fn();
  const user = show(<WallpaperBoardScreen board={board} defaultLists={[list]} defaultCards={[{ ...card, cover: { color: "blue" } }]} defaultOpenId="c" onCardUpdate={onCardUpdate} now={NOW} />);
  await user.click(screen.getByRole("button", { name: "Cover" }));
  await user.click(await screen.findByRole("button", { name: "Remove cover" }));
  expect(arrived(onCardUpdate)).toEqual({ cover: null });
});

test("wallpaper board: the colour of a list is taken away", async () => {
  const onListUpdate = vi.fn();
  const user = show(<WallpaperBoardScreen board={board} defaultLists={[{ ...list, color: "green" }]} defaultCards={[card]} onListUpdate={onListUpdate} now={NOW} />);
  await user.click(screen.getByRole("button", { name: "Actions for the list Ideas" }));
  await user.click(await screen.findByRole("button", { name: "Remove colour" }));
  expect(arrived(onListUpdate)).toEqual({ color: null });
});

test("wallpaper board: undo of a first change takes it back on the server too", async () => {
  const onCardUpdate = vi.fn();
  const user = show(<WallpaperBoardScreen board={board} defaultLists={[list]} defaultCards={[card]} onCardUpdate={onCardUpdate} now={NOW} />);
  await user.click(screen.getByRole("checkbox", { name: /Lamp/ }));
  expect(arrived(onCardUpdate)).toMatchObject({ done: true });
  await user.keyboard("{Control>}z{/Control}");
  expect(arrived(onCardUpdate)).toMatchObject({ done: null });
});

test("charcoal timeline: a priority is taken off", async () => {
  const onTaskUpdate = vi.fn();
  const task: TimelineTask = { id: "t", sectionId: "s", name: "Draw", priority: "high" };
  const user = show(<CharcoalTimelineScreen project={{ id: "p", name: "Site" }} today="2026-12-16" defaultView="list" defaultSections={[{ id: "s", title: "To do" }]} defaultTasks={[task]} defaultOpenId="t" onTaskUpdate={onTaskUpdate} />);
  await user.click(within(screen.getByRole("complementary", { name: "Task: Draw" })).getByRole("button", { name: "Priority: High" }));
  await user.click(await screen.findByRole("menuitemradio", { name: "Not set" }));
  expect(arrived(onTaskUpdate)).toEqual({ priority: null });
});

test("meadow home: the notes of a task are wiped", async () => {
  const onUpdateTodo = vi.fn();
  const todo: HomeTodo = { id: "t", listId: "l", title: "Saw", notes: "Use oak" };
  const user = show(<MeadowHomeScreen me={{ id: "jo", name: "Jo" }} defaultProjects={[{ id: "p", name: "Bench", people: ["jo"] }]} defaultLists={[{ id: "l", projectId: "p", name: "Work" }]} defaultTodos={[todo]} defaultPlace={{ page: "todo", id: "t" }} onUpdateTodo={onUpdateTodo} now={NOW} />);
  await user.click(screen.getByRole("button", { name: "Change: Notes" }));
  await user.clear(screen.getByRole("textbox", { name: "Notes" }));
  await user.tab();
  expect(arrived(onUpdateTodo)).toEqual({ notes: null });
});

test("stone files: a link is turned off", async () => {
  const onUpdate = vi.fn();
  const item: StoneFilesItem = { id: "f", name: "Jar.jpg", kind: "picture", modified: NOW, link: { for: "view", who: "anyone", downloads: true, expires: "never" } };
  const user = show(<StoneFilesScreen items={[item]} defaultSelected={["f"]} defaultOpen="settings" onUpdate={onUpdate} now={NOW} />);
  await user.click(await screen.findByRole("button", { name: "Delete link" }));
  expect(arrived(onUpdate)).toEqual({ link: null });
});

test("pastel calendar: the note of a todo is wiped", async () => {
  const onUpdateTodo = vi.fn();
  const todo: PastelTodo = { id: "t", title: "Call", note: "Ask for the key" };
  const user = show(<PastelCalendarScreen todos={[todo]} defaultTodo="t" onUpdateTodo={onUpdateTodo} now="2026-12-15T10:00" />);
  await user.clear(screen.getByDisplayValue("Ask for the key"));
  await user.tab();
  await vi.waitFor(() => expect(arrived(onUpdateTodo)).toEqual({ note: null }));
});

test("paper docs: an icon is taken off", async () => {
  const onPageChange = vi.fn();
  document.elementsFromPoint = () => [];
  const user = show(<PaperDocsScreen pages={[{ id: "d", title: "Plan", icon: "🌲", blocks: [], space: "private", editedAt: NOW }]} defaultPage="d" onPageChange={onPageChange} now={NOW} />);
  await user.click(within(screen.getByRole("main")).getAllByRole("button", { name: /icon/i })[0]);
  await user.click(await screen.findByRole("button", { name: "Remove" }));
  await vi.waitFor(() => expect(arrived(onPageChange)).toMatchObject({ icon: null }));
});

test("thread issue: opened again, it has no reason any more", async () => {
  const onUpdateIssue = vi.fn();
  const user = show(<ThreadIssueScreen me={{ id: "mei", login: "mei", name: "Mei" }} issues={[{ id: "a", number: 1, title: "Leak", body: "", state: "closed", reason: "completed", author: "mei", at: NOW }]} defaultIssue="a" onUpdateIssue={onUpdateIssue} onCreateComment={vi.fn()} now={NOW} />);
  await user.click(screen.getByRole("button", { name: "Reopen issue" }));
  expect(arrived(onUpdateIssue)).toMatchObject({ state: "open", reason: null });
});

test("violet analytics: the description of a board is wiped", async () => {
  const onUpdateBoard = vi.fn();
  const user = show(<VioletAnalyticsScreen defaultBoards={[{ id: "b", name: "Week", description: "For Monday", cards: [] }]} defaultPage={{ at: "board", id: "b" }} onUpdateBoard={onUpdateBoard} now="2026-12-23T15:20:00" />);
  await user.click(screen.getByRole("button", { name: "Description: For Monday" }));
  await user.clear(screen.getByRole("textbox", { name: "Description" }));
  await user.keyboard("{Enter}");
  expect(arrived(onUpdateBoard)).toMatchObject({ description: null });
});

test("rainbow projects: undo of a first summary takes it back", async () => {
  const onColumnUpdate = vi.fn();
  const user = show(<RainbowProjectsScreen groups={[{ id: "g", name: "Week", color: "blue", order: 1 }]} columns={[{ id: "n", name: "Cost", kind: "number", order: 1 }]} items={[{ id: "i", group: "g", name: "Tent", order: 1, values: { n: 4 } }]} onColumnUpdate={onColumnUpdate} now={NOW} />);
  await user.click(screen.getByRole("button", { name: /^Cost:/ }));
  await user.click(await screen.findByRole("menuitemradio", { name: /Average/ }));
  await user.keyboard("{Control>}z{/Control}");
  expect(arrived(onColumnUpdate)).toEqual({ summary: null });
});

test("orchid mail: undo of a move takes the tab back", async () => {
  const onUpdate = vi.fn();
  const user = show(<OrchidMailScreen me={{ name: "Jo", email: "jo@plain.dev" }} splits={[{ id: "important", name: "Important" }, { id: "other", name: "Other" }]} defaultSplit="other" defaultSelected={["m"]} defaultOpen="command" defaultThreads={[{ id: "m", subject: "Hello", messages: [{ id: "1", from: "al@plain.dev", to: ["jo@plain.dev"], date: NOW, body: "Hi" }] }]} onUpdate={onUpdate} now={NOW} />);
  await user.type(await screen.findByRole("combobox"), "move");
  await user.click((await screen.findAllByRole("option", { name: /^Move/ }))[0]);
  await user.click(await screen.findByRole("option", { name: /Inbox, Important/ }));
  expect(arrived(onUpdate)).toMatchObject({ split: "important" });
  await user.click(await screen.findByRole("button", { name: "Undo" }));
  expect(arrived(onUpdate)).toMatchObject({ split: null });
});
