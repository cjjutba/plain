import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { Calendar } from "@/components/ui/calendar";

const month = new Date(2026, 11, 1);

test("your own components join the arrows instead of replacing them", () => {
  render(<Calendar defaultMonth={month} components={{ Footer: (props) => <div {...props} data-testid="mine" /> }} footer="Pick one" />);
  expect(screen.getByTestId("mine").textContent).toBe("Pick one");
  /* The kit's icon, and not DayPicker's own. */
  expect(screen.getByRole("button", { name: /previous month/i }).querySelector("[data-slot=icon]")).toBeTruthy();
});

test("month and year can be chosen from lists", async () => {
  const user = userEvent.setup();
  render(<Calendar captionLayout="dropdown" defaultMonth={month} startMonth={new Date(2020, 0)} endMonth={new Date(2030, 11)} />);
  await user.selectOptions(screen.getByRole("combobox", { name: /year/i }), "2024");
  expect(screen.getByRole("grid", { name: "December 2024" })).toBeTruthy();
});

test("the arrow at the limit says so and does nothing", async () => {
  const user = userEvent.setup({ pointerEventsCheck: 0 });
  const onMonthChange = vi.fn();
  render(<Calendar defaultMonth={month} startMonth={month} onMonthChange={onMonthChange} />);
  const back = screen.getByRole("button", { name: /previous month/i });
  expect(back.getAttribute("aria-disabled")).toBe("true");
  expect(back.className).toContain("aria-disabled:opacity-40");
  await user.click(back);
  expect(onMonthChange).not.toHaveBeenCalled();
});
