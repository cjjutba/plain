import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { Billing, type Invoice } from "@/components/blocks/billing";

const invoice = (status: string, date = "2026-12-14"): Invoice => ({ id: `INV-${status}`, date, amount: 4800, status });

test("with no data it says nothing about a plan, a card or invoices", () => {
  const { container } = render(<Billing />);
  expect(container.textContent).toBe("");
});

test("null and an empty list say there is none, with no dead buttons", () => {
  render(<Billing plan={null} card={null} invoices={[]} />);
  for (const text of ["No plan yet", "No card on file", "No invoices yet."]) expect(screen.getByText(text)).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
});

test("any status and any date can be shown", () => {
  render(<Billing invoices={[...["open", "void", "draft", "uncollectible", "past_due", "constructor", ""].map((s) => invoice(s)), invoice("paid", "soon")]} />);
  for (const text of ["Open", "Cancelled", "Draft", "Not paid", "Past due", "Constructor", "Unknown", "No date"]) expect(screen.getByText(text)).toBeTruthy();
});

test("amounts use the decimals of their currency", () => {
  render(<Billing currency="JPY" plan={{ name: "Team", price: 4800, per: "month", renews: "soon" }} usage={[{ label: "Files", used: 3 }]} />);
  expect(screen.getByText("¥4,800")).toBeTruthy();
  expect(screen.getByText("3, no limit")).toBeTruthy();
  expect(document.body.textContent).not.toContain("Renews");
});
