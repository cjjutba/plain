import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { Analytics, type Day, type Metric } from "@/components/blocks/analytics";

const metrics: Metric[] = [{ id: "visitors", label: "Visitors" }];
const money: Metric[] = [{ id: "revenue", label: "Revenue", format: "money" }];
const days = (values: number[], id = "visitors"): Day[] => values.map((value, n) => ({ date: `2026-12-${String(n + 1).padStart(2, "0")}`, values: { [id]: value } }));

test("a workspace with no days or no metrics gets an empty state", () => {
  const { rerender } = render(<Analytics />);
  expect(screen.getByText("No numbers yet")).toBeTruthy();
  rerender(<Analytics metrics={metrics} days={[]} />);
  expect(screen.getByText("No numbers yet")).toBeTruthy();
  rerender(<Analytics metrics={[]} days={days([1, 2])} />);
  expect(screen.getByText("No numbers yet")).toBeTruthy();
  /* The data arrives. */
  rerender(<Analytics metrics={metrics} days={days([1, 2])} />);
  expect(screen.getByRole("slider", { name: "Visitors by day" })).toBeTruthy();
});

test("yen has no cents", () => {
  render(<Analytics metrics={money} days={days([4800], "revenue")} currency="JPY" />);
  expect(within(screen.getByRole("group", { name: "Show in the chart" })).getByText("¥4,800")).toBeTruthy();
});

test("a value below zero stays inside the chart, and so does one day alone", () => {
  const { container, rerender } = render(<Analytics metrics={metrics} days={days([120, -80, 40])} />);
  const heights = () => [...container.querySelector("svg[viewBox='0 0 100 100'] path")!.getAttribute("d")!.matchAll(/[ML][\d.-]+ ([\d.-]+)/g)].map((m) => Number(m[1]));
  expect(heights()).toHaveLength(3);
  for (const y of heights()) expect(y >= 0 && y <= 100).toBe(true);
  rerender(<Analytics metrics={metrics} days={days([120])} />);
  expect(heights()).toHaveLength(2);
});

test("a day with a missing value or a date it cannot read does not break the chart or the table", async () => {
  const user = userEvent.setup();
  render(<Analytics metrics={metrics} days={[{ date: "someday", values: {} }, ...days([5])]} />);
  const chart = screen.getByRole("slider");
  fireEvent.keyDown(chart, { key: "Home" });
  expect(chart.getAttribute("aria-valuetext")).toBe("someday: 0");
  await user.click(screen.getByRole("button", { name: "Show table" }));
  expect(screen.getByRole("cell", { name: "someday" })).toBeTruthy();
});
