import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { PlanPicker } from "@/components/blocks/plan-picker";
import { PlansScreen } from "@/components/screens/plans-screen";

const PLANS = [
  { id: "free", name: "Free", text: "", price: { month: 0, year: 0 }, features: [] },
  { id: "team", name: "Team", text: "", price: { month: 4800, year: 48000 }, features: [] },
  { id: "big", name: "Big", text: "", price: { month: 9600, year: 96000 }, features: [] },
];
const TEAM = { id: "team", per: "month" as const };

test("a workspace with no plan is not told that it has one", () => {
  render(<PlanPicker plans={PLANS} onChange={() => {}} />);
  expect(screen.queryByText("Your plan")).toBeNull();
  expect(screen.getByRole("button", { name: "Choose Team" })).toBeTruthy();
});

test("without onChange there is nothing to press", () => {
  render(<PlanPicker plans={PLANS} defaultCurrent={TEAM} />);
  expect(screen.queryByRole("button")).toBeNull();
});

test("a currency without cents is not divided", () => {
  render(<PlanPicker plans={PLANS} currency="JPY" />);
  expect(screen.getByText("¥4,800")).toBeTruthy();
});

test("a planned move shows after a reload and can be called off", async () => {
  const user = userEvent.setup();
  const [onChange, onCancelPlanned] = [vi.fn(), vi.fn().mockResolvedValueOnce({ error: "Too late." }).mockResolvedValue(undefined)];
  render(<PlanPicker plans={PLANS} defaultCurrent={TEAM} defaultPlanned={{ id: "free", per: "month" }} renews="2027-01-14" {...{ onChange, onCancelPlanned }} />);
  expect(screen.getByRole("button", { name: "Starts Jan 14, 2027" })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Keep Team" }));
  const dialog = await screen.findByRole("dialog");
  await user.click(within(dialog).getByRole("button", { name: "Keep Team" }));
  await within(dialog).findByText("Too late.");
  await user.click(within(dialog).getByRole("button", { name: "Keep Team" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Move to Free" })).toBeTruthy();
});

test("a free workspace is not promised an invoice", async () => {
  const user = userEvent.setup();
  render(<PlanPicker plans={PLANS} defaultCurrent={{ id: "free", per: "month" }} onChange={() => {}} />);
  await user.click(screen.getByRole("button", { name: "Upgrade to Team" }));
  expect((await screen.findByRole("dialog")).textContent).toContain("It starts now.");
  expect(screen.getByRole("dialog").textContent).not.toMatch(/invoice|20\d\d/);
  await user.click(screen.getByRole("button", { name: "Confirm" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement).not.toBe(document.body);
});

test("the current plan follows data that comes in late", () => {
  const { rerender } = render(<PlanPicker plans={PLANS} />);
  rerender(<PlanPicker plans={PLANS} defaultCurrent={{ id: "big", per: "year" }} />);
  expect(screen.getByText("Your plan")).toBeTruthy();
  expect(screen.getByRole("radio", { name: /Yearly/ }).getAttribute("aria-checked")).toBe("true");
});

test("the plans page makes up no table and no answers", () => {
  const { rerender } = render(<PlansScreen picker={{ plans: PLANS }} />);
  expect(screen.queryByRole("table")).toBeNull();
  expect(screen.getAllByRole("heading").map((h) => h.tagName)).toEqual(["H1", "H2", "H2", "H2"]);
  /* A plan the row leaves out is not a "No". */
  rerender(<PlansScreen picker={{ plans: PLANS }} compare={[{ label: "Audit log", values: { free: false, team: true } }]} />);
  expect(screen.getAllByRole("cell").map((c) => c.textContent)).toEqual(["No", "Yes", "Not listed"]);
});
