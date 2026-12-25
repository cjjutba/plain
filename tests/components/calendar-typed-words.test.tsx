import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { PastelCalendarScreen, type PastelEvent, type PastelTodo } from "@/components/screens/pastel-calendar-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

const type = (field: HTMLElement, value: string) => {
  act(() => field.focus());
  fireEvent.change(field, { target: { value } });
};

/* ------------------------------------------------------------ The steps of a todo */

function openTodo(steps?: PastelTodo["steps"]) {
  const onUpdateTodo = vi.fn();
  render(
    <PastelCalendarScreen now="2026-12-15T10:00" calendars={[{ id: "work", name: "Work", tone: "blue" }]} todos={[{ id: "shop", title: "Shopping", steps }]} defaultTodo="shop" onUpdateTodo={onUpdateTodo} />,
    { wrapper: TooltipProvider },
  );
  return onUpdateTodo;
}
const stepTexts = () => screen.queryAllByRole<HTMLInputElement>("textbox", { name: "Step" }).map((field) => field.value);

test("Enter in a step keeps its words and opens the next one", async () => {
  const onUpdateTodo = openTodo();
  fireEvent.click(screen.getByRole("button", { name: "Step" }));
  const first = screen.getByRole("textbox", { name: "Step" });
  type(first, "Buy milk");
  fireEvent.keyDown(first, { key: "Enter" });

  expect(stepTexts()).toEqual(["Buy milk", ""]);
  await waitFor(() => expect(document.activeElement).toBe(screen.getAllByRole("textbox", { name: "Step" })[1]));
  type(screen.getAllByRole("textbox", { name: "Step" })[1], "Buy eggs");
  fireEvent.keyDown(screen.getAllByRole("textbox", { name: "Step" })[1], { key: "Enter" });
  expect(stepTexts()).toEqual(["Buy milk", "Buy eggs", ""]);
  await waitFor(() => expect(onUpdateTodo.mock.lastCall![1].steps.map((step: { title: string }) => step.title)).toEqual(["Buy milk", "Buy eggs", ""]));
});

test("Enter in a changed step keeps the change and the other steps", async () => {
  const onUpdateTodo = openTodo([{ id: "a", title: "Milk" }, { id: "b", title: "Eggs", done: true }]);
  const first = screen.getAllByRole("textbox", { name: "Step" })[0];
  type(first, "Oat milk");
  fireEvent.keyDown(first, { key: "Enter" });
  expect(stepTexts()).toEqual(["Oat milk", "Eggs", ""]);
  await waitFor(() => expect(onUpdateTodo.mock.lastCall![1].steps).toEqual([{ id: "a", title: "Oat milk" }, { id: "b", title: "Eggs", done: true }, { id: expect.any(String), title: "" }]));
});

/* ------------------------------------------------------------ A new event */

const ways: [string, (field: HTMLElement) => void][] = [
  ["Ctrl Enter", (field) => fireEvent.keyDown(field, { key: "Enter", ctrlKey: true })],
  ["Escape", (field) => fireEvent.keyDown(field, { key: "Escape" })],
  ["a press outside", () => fireEvent.pointerDown(screen.getByRole("button", { name: "Hide the todos" }))],
];

function newEvent(events?: PastelEvent[]) {
  const onCreateEvent = vi.fn();
  render(<PastelCalendarScreen now="2026-12-15T10:00" calendars={[{ id: "work", name: "Work", tone: "blue" }]} events={events} onCreateEvent={onCreateEvent} />, { wrapper: TooltipProvider });
  fireEvent.keyDown(document.body, { key: "e" });
  type(screen.getByRole("textbox", { name: "Title" }), "Lunch");
  return onCreateEvent;
}

test.each(ways)("a new event keeps the note that is being typed on %s", async (_, leave) => {
  const onCreateEvent = newEvent();
  const note = screen.getByRole("textbox", { name: "Note" });
  type(note, "Bring the plans");
  leave(note);
  await waitFor(() => expect(onCreateEvent).toHaveBeenCalledOnce());
  expect(onCreateEvent.mock.calls[0][0]).toMatchObject({ title: "Lunch", note: "Bring the plans" });
  expect(screen.queryByRole("textbox", { name: "Note" })).toBeNull();
});

test.each(ways)("a new event keeps the place that is being typed on %s", async (_, leave) => {
  const onCreateEvent = newEvent();
  type(screen.getByRole("textbox", { name: "Note" }), "Bring the plans");
  const place = screen.getByRole("textbox", { name: "Place or the address of a call" });
  type(place, "Room 4");
  leave(place);
  await waitFor(() => expect(onCreateEvent).toHaveBeenCalledOnce());
  expect(onCreateEvent.mock.calls[0][0]).toMatchObject({ title: "Lunch", note: "Bring the plans", where: "Room 4" });
});

test("E on a button of the card of a new event saves that one before the next", async () => {
  const onCreateEvent = newEvent();
  fireEvent.keyDown(screen.getByRole("button", { name: "Private" }), { key: "e" });
  await waitFor(() => expect(onCreateEvent).toHaveBeenCalledOnce());
  expect(onCreateEvent.mock.calls[0][0]).toMatchObject({ title: "Lunch" });
  expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Title" }).value).toBe("");
});

test("opening another event from the search saves the new one", async () => {
  const onCreateEvent = newEvent([{ id: "call", title: "Call Ana", calendar: "work", start: "2026-12-16T09:00", end: "2026-12-16T10:00" }]);
  const note = screen.getByRole("textbox", { name: "Note" });
  type(note, "Bring the plans");
  fireEvent.keyDown(note, { key: "k", ctrlKey: true });
  await userEvent.click(await screen.findByRole("option", { name: /Call Ana/ }));
  await waitFor(() => expect(onCreateEvent).toHaveBeenCalledOnce());
  expect(onCreateEvent.mock.calls[0][0]).toMatchObject({ title: "Lunch", note: "Bring the plans" });
  expect(screen.getByRole("dialog", { name: "Call Ana" })).toBeTruthy();
});
