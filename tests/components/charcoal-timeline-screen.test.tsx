import { act, fireEvent, render } from "@testing-library/react";
import { expect, test } from "vitest";

import { CharcoalTimelineScreen, type TaskPlace, type TimelineTask } from "@/components/screens/charcoal-timeline-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const PROJECT = { id: "p", name: "Site" };
const SECTIONS = [{ id: "now", title: "Now" }];
const tasks = (ids: string): TimelineTask[] => [...ids].map((id) => ({ id, sectionId: "now", name: id }));
const rows = () => [...document.querySelectorAll<HTMLElement>("[role=table] [data-open]")];
const order = () => rows().map((row) => row.dataset.open).join("");
const press = (id: string, key: string) => act(async () => void fireEvent.keyDown(rows().find((row) => row.dataset.open === id)!, { key: `Arrow${key}`, altKey: true }));

/** Quick moves against a server that answers late. The save with the number in `fails` does not get through. */
async function play(fails?: number) {
  let server = [..."ABCDE"];
  let sent = 0;
  const saves: (() => void)[] = [];
  const save = (id: string, { before }: TaskPlace) =>
    new Promise<void | { error: string }>((yes) => {
      const failed = (sent += 1) === fails;
      saves.push(() => {
        if (failed) return yes({ error: "No" });
        const rest = server.filter((one) => one !== id);
        rest.splice(before ? rest.indexOf(before) : rest.length, 0, id);
        server = rest;
        yes();
      });
    });
  render(<CharcoalTimelineScreen project={PROJECT} defaultView="list" defaultSections={SECTIONS} defaultTasks={tasks("ABCDE")} onTaskMove={save} />, { wrapper: TooltipProvider });
  await press("B", "Down");
  await press("B", "Up");
  await press("A", "Down");
  expect(order()).toBe("BACDE");
  /* The newest that waits answers first, if more than one is on its way. */
  while (saves.length) await act(async () => saves.pop()!());
  expect(sent).toBe(3);
  return server.join("");
}

test("the server gets quick moves in one section in the order the list shows", async () => {
  expect(await play()).toBe("BACDE");
  expect(order()).toBe("BACDE");
});

test.each([1, 2, 3])("the list and the server agree when quick move %i fails", async (fails) => {
  expect(await play(fails)).toBe(order());
});
