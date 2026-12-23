import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { EventCalendar, type CalendarEvent } from "@/components/blocks/event-calendar";

/* Every day is 100 wide in a row of seven, and an hour is 52 tall, so a pointer has somewhere to be. */
beforeEach(() => {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    const day = (this as HTMLElement).dataset?.day;
    if (!day) return new DOMRect(0, 0, 700, 1248);
    const column = (new Date(Number(day)).getUTCDay() + 6) % 7;
    return new DOMRect(column * 100, 0, 100, 1248);
  });
});
afterEach(() => vi.restoreAllMocks());

const WEEK = { defaultDate: "2026-12-22", defaultView: "week", timeZone: "Asia/Manila" } as const;
/** Tuesday is the second column. */
const TUESDAY = 150;
const y = (hour: number) => hour * 52;

async function drag(target: Element, from: [number, number], to: [number, number]) {
  fireEvent.pointerDown(target, { button: 0, pointerId: 1, clientX: from[0], clientY: from[1] });
  fireEvent.pointerMove(window, { pointerId: 1, clientX: to[0], clientY: to[1] });
  await act(async () => void fireEvent.pointerUp(window, { pointerId: 1, clientX: to[0], clientY: to[1] }));
}

test("with no data and no date it opens on today, empty", async () => {
  render(<EventCalendar />);
  const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(new Date());
  expect(await screen.findByRole("heading", { name: month })).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Planning|Add an event/ })).toBeNull();
  expect(screen.getByText("Nothing on this day.")).toBeTruthy();
});

test("a time with a zone shows in the zone of the calendar, and goes back in UTC", async () => {
  const onMove = vi.fn();
  render(<EventCalendar {...WEEK} events={[{ id: "1", title: "Call", start: "2026-12-22T01:00:00Z", end: "2026-12-22T02:00:00Z" }]} onMove={onMove} />);
  const call = screen.getByRole("button", { name: "Call, 9:00 AM to 10:00 AM" });
  await drag(call, [TUESDAY, y(9.5)], [TUESDAY, y(10.5)]);
  expect(onMove).toHaveBeenCalledWith("1", { start: "2026-12-22T02:00:00.000Z", end: "2026-12-22T03:00:00.000Z" });
});

test("pulling the end of an overnight event keeps both of its times", async () => {
  const onMove = vi.fn();
  render(<EventCalendar {...WEEK} defaultEvents={[{ id: "1", title: "Night", start: "2026-12-21T22:00", end: "2026-12-22T02:00" }]} onMove={onMove} />);
  const second = screen.getAllByRole("button", { name: /^Night/ })[1];
  await drag(second.querySelector("[data-edge]")!, [TUESDAY, y(2)], [TUESDAY, y(2.5)]);
  expect(onMove).toHaveBeenCalledWith("1", { start: "2026-12-21T22:00", end: "2026-12-22T02:30" });
});

test("a time it can't read is left out with a warning, not in silence", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  render(<EventCalendar {...WEEK} defaultEvents={[{ id: "1", title: "Lost", start: "tomorrow", end: "later" }]} />);
  expect(screen.queryByRole("button", { name: /Lost/ })).toBeNull();
  expect(warn).toHaveBeenCalledOnce();
  expect(warn.mock.calls[0][0]).toContain("Lost");
});

test("an event can be added from the keyboard", async () => {
  const user = userEvent.setup();
  const onPick = vi.fn();
  const { rerender } = render(<EventCalendar defaultDate="2026-12-22" onPick={onPick} />);
  screen.getByRole("button", { name: /^Tuesday, December 22/ }).focus();
  await user.keyboard("{ArrowRight}");
  /* The arrow moves focus to the new day on the next frame. Wait for it, or it lands after the add button is focused and takes the Enter. */
  const wednesday = screen.getByRole("button", { name: /^Wednesday, December 23/ });
  await waitFor(() => expect(document.activeElement).toBe(wednesday));
  screen.getByRole("button", { name: "Add an event on Wednesday, December 23" }).focus();
  await user.keyboard("{Enter}");
  expect(onPick).toHaveBeenCalledWith({ start: "2026-12-23", end: "2026-12-23" });
  rerender(<EventCalendar defaultDate="2026-12-22" onPick={onPick} addButton={false} />);
  expect(screen.queryByRole("button", { name: /^Add an event/ })).toBeNull();
});

test("an older move that fails leaves the newer one alone", async () => {
  let fail!: (why: Error) => void;
  const onMove = vi.fn().mockReturnValueOnce(new Promise((_, no) => (fail = no))).mockResolvedValue(undefined);
  render(<EventCalendar {...WEEK} defaultEvents={[{ id: "1", title: "Call", start: "2026-12-22T09:00", end: "2026-12-22T10:00" }]} onMove={onMove} />);
  await drag(screen.getByRole("button", { name: /^Call/ }), [TUESDAY, y(9.5)], [TUESDAY, y(10.5)]);
  await drag(screen.getByRole("button", { name: /^Call/ }), [TUESDAY, y(10.5)], [TUESDAY, y(12.5)]);
  await act(async () => fail(new Error("500")));
  await waitFor(() => expect(onMove).toHaveBeenCalledTimes(2));
  expect(screen.getByRole("button", { name: "Call, 12:00 PM to 1:00 PM" })).toBeTruthy();
});

test("without a way to save, an event does not move", async () => {
  render(<EventCalendar {...WEEK} defaultEvents={[{ id: "1", title: "Call", start: "2026-12-22T09:00", end: "2026-12-22T10:00" }]} />);
  await drag(screen.getByRole("button", { name: /^Call/ }), [TUESDAY, y(9.5)], [TUESDAY, y(12)]);
  expect(screen.getByRole("button", { name: "Call, 9:00 AM to 10:00 AM" })).toBeTruthy();
});

test("events that load later show", () => {
  const late: CalendarEvent[] = [{ id: "1", title: "Late", start: "2026-12-22", end: "2026-12-22" }];
  const { rerender } = render(<EventCalendar defaultDate="2026-12-22" />);
  rerender(<EventCalendar defaultDate="2026-12-22" defaultEvents={late} />);
  expect(screen.getAllByText("Late").length).toBeGreaterThan(0);
});
