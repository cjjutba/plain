import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { PastelCalendarScreen, type PastelTodo } from "@/components/screens/pastel-calendar-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

/** Adds a todo and chooses it before the server has given it its id. */
async function choose() {
  let answer!: () => Promise<void>;
  render(
    <PastelCalendarScreen
      now="2026-12-15T10:00"
      calendars={[{ id: "work", name: "Work", tone: "blue" }]}
      onCreateTodo={(todo) => new Promise<PastelTodo>((done) => (answer = () => act(async () => done({ ...todo, id: "server-1" }))))}
      onUpdateTodo={vi.fn()}
    />,
    { wrapper: TooltipProvider },
  );
  const field = screen.getByRole("combobox", { name: "New todo" });
  fireEvent.change(field, { target: { value: "Water plants" } });
  await act(async () => void fireEvent.keyDown(field, { key: "Enter" }));
  return { answer: () => answer() };
}
const chosen = () => screen.queryAllByRole("button", { pressed: true }).filter((button) => button.closest("[data-todo]")).map((button) => button.closest<HTMLElement>("[data-todo]")!.dataset.todo);

test("a chosen todo stays chosen when the server gives it its id", async () => {
  const { answer } = await choose();
  fireEvent.click(screen.getByText("Water plants"), { metaKey: true, detail: 1 });
  expect(chosen()).toHaveLength(1);
  await answer();
  expect(chosen()).toEqual(["server-1"]);
  /* A second Cmd click lets it go, not choose it twice. */
  fireEvent.click(screen.getByText("Water plants"), { metaKey: true, detail: 1 });
  expect(chosen()).toEqual([]);
  expect(screen.queryByText(/selected$/)).toBeNull();
});
