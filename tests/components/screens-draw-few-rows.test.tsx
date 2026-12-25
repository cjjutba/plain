import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { ApricotTableScreen, type TableField } from "@/components/screens/apricot-table-screen";
import { CharcoalTimelineScreen } from "@/components/screens/charcoal-timeline-screen";
import { LinenSupportScreen, type SupportConversation } from "@/components/screens/linen-support-screen";
import { MeadowHomeScreen } from "@/components/screens/meadow-home-screen";
import { PaperDocsScreen, type DocPage } from "@/components/screens/paper-docs-screen";
import { StoneFilesScreen } from "@/components/screens/stone-files-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

/*
 * One change draws the rows it is about, not all of them. Every row has one of
 * these icons, so how often they are drawn says how many rows were.
 */
const { drawn, counted } = vi.hoisted(() => {
  const drawn = { icons: 0 };
  return { drawn, counted: () => (drawn.icons++, null) };
});
vi.mock("@/components/icons/more", () => ({ MoreIcon: counted }));
vi.mock("@/components/icons/grip-vertical", () => ({ GripVerticalIcon: counted }));

const NOW = "2026-12-24T10:00:00Z";
const ROWS = 60;
/* What is not a row, such as the bar at the top, has a few of these icons too. */
const FEW = 30;
const many = <T,>(one: (n: number) => T) => Array.from({ length: ROWS }, (_, n) => one(n));
const settle = () => act(async () => void (await vi.advanceTimersByTimeAsync(50)));

async function show(screenful: React.ReactNode) {
  drawn.icons = 0;
  render(screenful, { wrapper: TooltipProvider });
  await settle();
  expect(drawn.icons).toBeGreaterThanOrEqual(ROWS);
}
/** How many of the icons a change draws. */
async function draws(change: () => void) {
  await settle();
  drawn.icons = 0;
  await act(async () => change());
  await settle();
  return drawn.icons;
}

beforeEach(() => void vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "requestAnimationFrame", "cancelAnimationFrame"] }));
afterEach(() => void vi.useRealTimers());

test("linen support: the first tick and the first conversation that is opened", async () => {
  const conversation = (n: number): SupportConversation => ({ id: `c${n}`, number: `${n}`, customer: "ada", channel: "chat", title: `Parcel ${n}`, status: "open", parts: [{ id: `p${n}`, kind: "customer", at: "2026-12-24T09:00:00Z", text: `Where is parcel ${n}?` }] });
  await show(<LinenSupportScreen me={{ id: "jo", name: "Jo" }} people={[{ id: "jo", name: "Jo" }]} customers={[{ id: "ada", name: "Ada Reyes" }]} defaultConversations={many(conversation)} defaultPlace="all" now={NOW} timeZone="UTC" onUpdate={vi.fn()} onSend={vi.fn()} />);
  const row = (n: number) => document.querySelector(`[data-row=c${n}]`)!;
  const list = row(5).parentElement!;
  expect(await draws(() => fireEvent.click(row(5).querySelector("button")!))).toBeLessThan(FEW);
  expect(row(5).querySelector("[aria-current=true]")).toBeTruthy();

  expect(list.hasAttribute("data-picking")).toBe(false);
  const tick = row(7).querySelector("[role=checkbox]")!;
  expect(await draws(() => fireEvent.click(tick))).toBeLessThan(FEW);
  expect(tick.getAttribute("aria-checked")).toBe("true");
  expect(list.hasAttribute("data-picking")).toBe(true);
  await draws(() => fireEvent.click(tick));
  expect(list.hasAttribute("data-picking")).toBe(false);
});

test("stone files: the first pick", async () => {
  await show(<StoneFilesScreen items={many((n) => ({ id: `f${n}`, name: `Jar ${n}.jpg`, kind: "picture" as const, modified: NOW }))} now={NOW} onUpdate={vi.fn()} onDelete={vi.fn()} />);
  const pick = screen.getByRole("checkbox", { name: "Pick Jar 7.jpg" });
  expect(await draws(() => fireEvent.click(pick))).toBeLessThan(FEW);
  expect(pick.getAttribute("aria-checked")).toBe("true");
});

test("charcoal timeline: opening a task in the list", async () => {
  await show(<CharcoalTimelineScreen project={{ id: "p", name: "Site" }} today="2026-12-16" defaultView="list" defaultSections={[{ id: "s", title: "Now" }]} defaultTasks={many((n) => ({ id: `t${n}`, name: `Task ${n}`, sectionId: "s" }))} onTaskMove={vi.fn()} />);
  expect(await draws(() => fireEvent.click(document.querySelector("[data-row=t7] [data-open]")!))).toBeLessThan(FEW);
  expect(document.querySelector("[data-pane]")).toBeTruthy();
});

test("meadow home: a letter in the filter of the to-dos", async () => {
  await show(<MeadowHomeScreen me={{ id: "jo", name: "Jo" }} defaultProjects={[{ id: "p", name: "Bench", people: ["jo"] }]} defaultLists={[{ id: "l", projectId: "p", name: "Work" }]} defaultTodos={many((n) => ({ id: `t${n}`, listId: "l", title: `Task ${n}` }))} defaultPlace={{ page: "todos", id: "p" }} onUpdateTodo={vi.fn()} onDeleteTodo={vi.fn()} now={NOW} />);
  expect(await draws(() => fireEvent.change(screen.getByRole("textbox", { name: "Filter the to-dos" }), { target: { value: "t" } }))).toBeLessThan(FEW);
  expect(screen.getAllByRole("button", { name: /^Task / }).length).toBeGreaterThanOrEqual(ROWS);
});

test("apricot table: a search makes no number format for each number", async () => {
  const format = vi.spyOn(Intl, "NumberFormat");
  const local = vi.spyOn(Number.prototype, "toLocaleString");
  const fields: TableField[] = [
    { id: "name", name: "Name", type: "text" },
    { id: "size", name: "Size", type: "number" },
    { id: "price", name: "Price", type: "currency" },
    { id: "share", name: "Share", type: "percent", decimals: 1 },
  ];
  render(<ApricotTableScreen tables={[{ id: "t", name: "Pots", fields, records: many((n) => ({ id: `r${n}`, values: { name: `Pot ${n}`, size: -1234.56789, price: 1234.5, share: 12.34 } })), views: [{ id: "v", name: "All", kind: "grid" }] }]} />, { wrapper: TooltipProvider });
  await settle();
  for (const text of ["-1234.5679", "$1,234.50", "12.3%"]) expect(screen.getAllByText(text).length).toBeGreaterThan(0);
  format.mockClear();
  local.mockClear();
  await act(async () => void fireEvent.keyDown(document.body, { key: "f", ctrlKey: true }));
  await settle();
  await act(async () => void fireEvent.change(document.querySelector('input[aria-label="Find in this view"]')!, { target: { value: "1234" } }));
  await settle();
  expect(format.mock.calls.length + local.mock.calls.length).toBeLessThan(ROWS / 2);
  vi.restoreAllMocks();
});

test("paper docs: the list of headings reads the page once", async () => {
  const page: DocPage = { id: "home", title: "Home", space: "private", editedAt: NOW, blocks: many((n) => ({ id: `h${n}`, type: "h2", text: [{ text: `Part ${n}` }] })) };
  render(<PaperDocsScreen pages={[page]} defaultPage="home" now={NOW} />, { wrapper: TooltipProvider });
  await settle();
  const nav = screen.getByRole("navigation", { name: "On this page" });
  const pane = nav.closest("[data-pane]")!;
  /* Without layout every heading is at the top, so the last one is where you are. */
  expect(nav.querySelector("[aria-current]")!.textContent).toBe(`Part ${ROWS - 1}`);
  const one = vi.spyOn(pane, "querySelector");
  const all = vi.spyOn(pane, "querySelectorAll");
  await act(async () => void fireEvent.scroll(pane));
  await settle();
  expect(one.mock.calls.length + all.mock.calls.length).toBe(1);
});
