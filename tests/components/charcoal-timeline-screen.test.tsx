import { act, fireEvent, render } from "@testing-library/react";
import { expect, test } from "vitest";

import { CharcoalTimelineScreen, type TimelineTask } from "@/components/screens/charcoal-timeline-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const PROJECT = { id: "p", name: "Site" };
const SECTIONS = [{ id: "now", title: "Now" }];
const tasks = (names: string[]): TimelineTask[] => names.map((name) => ({ id: name, sectionId: "now", name }));
const rows = () => [...document.querySelectorAll<HTMLElement>("[role=table] [data-open]")];
const order = () => rows().map((row) => row.dataset.open);
const press = (name: string, key: string) => fireEvent.keyDown(rows().find((row) => row.dataset.open === name)!, { key, altKey: true });

test("two quick moves in one section stay where you put them when new data has them already", async () => {
  const saves: (() => void)[] = [];
  const at = (names: string[]) => (
    <CharcoalTimelineScreen project={PROJECT} defaultView="list" defaultSections={SECTIONS} defaultTasks={tasks(names)} onTaskMove={() => new Promise<void>((yes) => saves.push(yes))} />
  );
  const { rerender } = render(at(["One", "Two", "Three", "Four"]), { wrapper: TooltipProvider });
  expect(order()).toEqual(["One", "Two", "Three", "Four"]);
  press("Three", "ArrowUp");
  /* The task that Three was put above goes to the end. */
  press("Two", "ArrowDown");
  expect(order()).toEqual(["One", "Three", "Four", "Two"]);
  rerender(at(["One", "Three", "Four", "Two"]));
  expect(order()).toEqual(["One", "Three", "Four", "Two"]);
  while (saves.length) await act(async () => saves.shift()!());
  expect(order()).toEqual(["One", "Three", "Four", "Two"]);
});
