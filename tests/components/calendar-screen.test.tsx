import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { CalendarScreen, type TeamEvent } from "@/components/screens/calendar-screen";
import { TooltipProvider } from "@/components/ui/tooltip";
import { toMoments } from "@/lib/event-time";

const wrapper = TooltipProvider;

test("a new event keeps its time on a server that stores UTC", async () => {
  const user = userEvent.setup();
  const onCreate = vi.fn(async (event: Omit<TeamEvent, "id">, timeZone: string) => ({ ...toMoments(event, timeZone), id: "9" }));
  render(<CalendarScreen timeZone="Asia/Manila" defaultDate="2026-12-22" defaultView="list" onCreate={onCreate} />, { wrapper });
  await user.click(screen.getByRole("button", { name: "New event" }));
  await user.type(await screen.findByLabelText("Title"), "Standup");
  await user.click(screen.getByRole("button", { name: "Add event" }));
  await waitFor(() => expect(screen.queryByRole("button", { name: "Add event" })).toBeNull());
  expect(onCreate).toHaveBeenCalledWith(expect.objectContaining({ start: "2026-12-22T10:00" }), "Asia/Manila");
  expect(await onCreate.mock.results[0].value).toMatchObject({ start: "2026-12-22T02:00:00.000Z", end: "2026-12-22T03:00:00.000Z" });
  expect(screen.getByRole("button", { name: /^Standup/ }).textContent).toContain("10:00 AM to 11:00 AM");
});

test("a new title does not move an event in the hour the clock repeats", async () => {
  const user = userEvent.setup();
  const onUpdate = vi.fn();
  const event = { id: "1", title: "Job", start: "2026-11-01T06:15:00Z", end: "2026-11-01T06:45:00Z" };
  render(<CalendarScreen timeZone="America/New_York" defaultDate="2026-11-01" defaultView="list" defaultOpenId="1" defaultEvents={[event]} onUpdate={onUpdate} />, { wrapper });
  await user.click(screen.getByRole("button", { name: "Edit" }));
  await user.type(await screen.findByLabelText("Title"), "!");
  await user.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() => expect(onUpdate).toHaveBeenCalledOnce());
  expect(onUpdate).toHaveBeenCalledWith("1", expect.objectContaining({ title: "Job!", start: event.start, end: event.end }), "America/New_York");
});
